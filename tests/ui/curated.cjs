const {JSDOM}=require('jsdom'),assert=require('node:assert/strict'),fs=require('fs');
const read=f=>fs.readFileSync('dist/'+f.split('?')[0],'utf8');
const html=read('index.html'),key='baybird.v1';
let w,d,$;
function open(saved,now=Date.parse('2026-12-21T13:00:00Z')){
 if(w)w.close();
 w=new JSDOM(html,{url:'https://shivamsarodia.github.io/birds/',runScripts:'outside-only'}).window;
 d=w.document;$=s=>d.querySelector(s);
 w.Date=class extends Date{constructor(...args){super(...(args.length?args:[now]))}static now(){return now}};
 w.matchMedia=()=>({matches:true});w.HTMLElement.prototype.scrollIntoView=()=>{};w.scrollTo=()=>{};
 w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 w.fetch=async path=>({ok:true,json:async()=>JSON.parse(read(path))});
 if(saved)w.localStorage.setItem(key,JSON.stringify(saved));
 w.eval([...d.scripts].map(e=>read(e.getAttribute('src'))).join('\n')+
 `\nwindow.api={birds,photoReview,referencePhotos,collections,nextPractice,all:birds.concat(emeryvilleExtras),photoPool,photoPath,birdForDay,dayNumber,practicePhotos,dailyPhotos,get clues(){return clues},get bird(){return bird}};`);
}
function state(){return JSON.parse(w.localStorage.getItem(key))}
const picks=()=>Array.from(w.api.clues,p=>p[0]);
function checkPhotos(){
 const expected=picks(),seen=new Set(),start=$('#photo').src;
 for(let i=0;i<4;i++){
  assert.equal($('#photo').getAttribute('src'),w.api.photoPath(w.api.clues[i]));
  seen.add($('#photo').src);assert.equal($('#position').textContent,(i+1)+' / 4');
  $('#photo').click();assert.equal($('dialog img').src,$('#photo').src);
  assert.equal($('#modalTitle').textContent,'Photo '+(i+1)+' of 4');$('#close').click();
  $('#viewer .next').click()
 }
 assert.equal(seen.size,4);assert.equal($('#photo').src,start);assert.deepEqual(picks(),expected)
}
open();
checkPhotos();const saved=state();open();assert.deepEqual(state().daily,saved.daily);
const {all,photoPool,photoReview,practicePhotos,dailyPhotos,birdForDay,dayNumber,referencePhotos}=w.api;
const daily=new Set(Array.from({length:286},(_,i)=>birdForDay(dayNumber()+i).id));
assert.equal(daily.size,286);
let total=0,nVar=0,counts={},unique=new Set();
for(const b of all){
 const pool=photoPool(b),allIds=new Set(pool.map(p=>p[0]));
 const {exclude=[],variation=[]}=photoReview[b.id]||{};
 assert(allIds.size>=4 && allIds.size===pool.length,b.name);counts[pool.length]=(counts[pool.length]||0)+1;
 total+=pool.length;
 nVar+=Number(variation.length>0);
 for(const [id,author,license,url] of pool){
   assert(!unique.has(id)&&!exclude.includes(id),b.name);unique.add(id);assert(author&&license);
   if(url)assert(url.startsWith('https://inaturalist-open-data.s3.amazonaws.com/photos/'+id+'/'),url);
   else assert(fs.existsSync('dist/photos/'+id+'.webp'));
 }
 const checked=ids=>{
   assert.equal(ids.length,4,b.name);assert.equal(new Set(ids).size,4,b.name);
   assert(ids.every(id=>allIds.has(id)),b.name);
   assert(ids.filter(id=>variation.includes(id)).length>=Math.min(2,variation.length),b.name);
 };
 checked(referencePhotos(b).map(p=>p[0]));
 let practice=new Set(),dailyPics=new Set();
 for(let i=0;i<15;i++){
   const day=dayNumber()+286*i,dp=dailyPhotos(b,day),pp=practicePhotos(b);
   checked(pp);checked(dp); assert.deepEqual(dp,dailyPhotos(b,day));
   for(const id of pp)practice.add(id);
   for(const id of dp)dailyPics.add(id);
 }
 assert.deepEqual(practice,allIds,b.name);assert.deepEqual(dailyPics,allIds,b.name)
}
console.log('PASS 290 pools, 286-day calendar, 4 distinct clues, complete photo rotation',total,nVar,counts);
open();$('#practice').click();checkPhotos();
for(const {slot,pool} of w.api.collections){
 if(slot==='shorePractice'){$('#area').click();$('[data-collection="shorePractice"]').click()}
 const valid=new Set(pool.map(b=>b.id));valid.delete(state().daily.id);
 let seen=new Set();
 for(let i=0;i<valid.size;i++){
   if(i===15){const prev=state();open(prev);$('#practice').click();assert.deepEqual(state()[slot],prev[slot])}
   const id=state()[slot].id;
   assert(!seen.has(id)&&valid.has(id),id);seen.add(id);
   w.api.nextPractice();
 }
 assert.deepEqual(seen,valid);
 console.log('PASS without repeats, across reload',slot,seen.size,pool.filter(b=>seen.has(b.id)&&b.order==='Psittaciformes').map(b=>b.name))
}
const legacy=state(),b=all[0],valid=photoPool(b).map(p=>p[0]);
legacy.practiceCollection='practice';delete legacy.practiceSeen;
legacy.practice={id:b.id,guesses:[all[1].id],photoIds:b.photos.map(p=>p[0]),photo:1};
open(legacy);$('#practice').click();assert.equal($('#photo').getAttribute('src'),w.api.photoPath(w.api.clues[1]));
assert.equal(state().practice.photo,1);assert.deepEqual(state().practice.guesses,[all[1].id]);
assert(picks().every(id=>valid.includes(id)));
for(let i=0;i<4;i++)if(valid.includes(b.photos[i][0]))assert.equal(picks()[i],b.photos[i][0]);
const before=picks();const fail=()=>$('#photo').dispatchEvent(new w.Event('error'));
if($('#photo').src.includes('/large.'))fail();fail();assert(!picks().includes(before[1]));assert.equal(new Set(picks()).size,4);
const repaired=state();open(repaired);$('#practice').click();assert.deepEqual(picks(),repaired.practice.photoIds);
w.api.nextPractice();assert(state().practiceSeen.practice.includes(b.id));
console.log('PASS withdrawn photo migration, loading fallback, saving progress');
w.close()
