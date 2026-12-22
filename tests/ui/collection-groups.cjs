const {JSDOM}=require('jsdom'),assert=require('node:assert/strict'),fs=require('fs');
const read=f=>fs.readFileSync('dist/'+f.split('?')[0],'utf8');
const key='baybird.v1', html=read('index.html'), comparisons=JSON.parse(read('emeryville-guide.json'));
const {species}=JSON.parse(fs.readFileSync('scripts/emeryville.json','utf8'));
const ids=species.map(row=>row[0]);
async function run(phone){
 let w,d,$;
 function start(saved){
  if(w)w.close();
  w=new JSDOM(html,{url:'https://shivamsarodia.github.io/birds/',runScripts:'outside-only'}).window;
  d=w.document;$=s=>d.querySelector(s);
  w.matchMedia=()=>({matches:phone});
  w.HTMLElement.prototype.scrollIntoView=()=>{};w.scrollTo=()=>{};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.fetch=async path=>({ok:true,json:async()=>JSON.parse(read(path))});
  if(saved)w.localStorage.setItem(key,JSON.stringify(saved));
  w.eval([...d.scripts].map(e=>read(e.getAttribute('src'))).join('\n')+
  '\nwindow.api={localBirds, birds, ranges, commonNames, nextPractice, force(id,guesses=[]){state[selectedCollection().slot]={...newGame(id),guesses};changeMode("practice")}};');
 }
 const state=()=>JSON.parse(w.localStorage.getItem(key));
 const type=s=>{const input=$('#bird');input.focus();input.value=s;input.dispatchEvent(new w.Event('input'));return Array.from(d.querySelectorAll('.option'),el=>el.firstChild.textContent).sort()};
 const submit=s=>{type(s);$('form').dispatchEvent(new w.Event('submit',{cancelable:true}))};
 const toggle=()=>{
   $('#area .icon:last-child').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
   assert.equal($('#area').getAttribute('aria-expanded'),'true');
   assert.equal(d.querySelectorAll('[data-collection]').length,2);
   assert.equal(d.querySelectorAll('[data-collection][aria-pressed=true]').length,1);
   $('#collectionOptions [aria-pressed=false] small').click();
   assert($('#collectionMenu').hidden);
   assert.equal($('#area').getAttribute('aria-expanded'),'false');
 };
 start();
 try{
  const {localBirds, birds, ranges, commonNames}=w.api, byName=name=>localBirds.find(b=>b.name===name);
  assert.equal(localBirds.length,117);
  assert.deepEqual(Array.from(localBirds,b=>b.id).sort(),ids.slice().sort());
  assert.equal(birds.length,286);assert(!$('#shoreToggle'));assert($('#collectionMenu').hidden);assert(!$('#area').hasAttribute('aria-expanded'));
  const today=state().daily;
  $('#practice').click();
  assert.equal($('#areaName').textContent,'All of California');
  const keypress=k=>d.activeElement.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
  $('#area').focus();keypress('ArrowDown');
  assert.equal(d.activeElement.dataset.collection,'practice');
  keypress('ArrowDown');assert.equal(d.activeElement.dataset.collection,'shorePractice');
  keypress('Escape');assert($('#collectionMenu').hidden);assert.equal(d.activeElement,$('#area'));
  $('#poolSize').click();assert(!$('#collectionMenu').hidden);$('#heading').click();assert($('#collectionMenu').hidden);
  $('#area').click();$('#aboutCollection').click();assert.equal($('#modalTitle').textContent,'Birds of California');$('#close').click();
  $('#area').click();$('#collectionOptions [aria-pressed=true]').click();assert($('#collectionMenu').hidden);
  assert.equal($('#poolSize').textContent,'286 birds');
  const standard=state().practice;
  toggle();
  assert(ids.includes(state().shorePractice.id));
  assert.equal(state().practiceCollection,'shorePractice');
  assert.equal($('#poolSize').textContent,'117 birds');
  assert.equal($('#areaName').textContent,'Emeryville at low tide');
  $('#area').click();$('#aboutCollection').click();assert.match($('#content').textContent,/2:08 p.m./);$('#close').click();
  assert.deepEqual(type(''),Array.from(localBirds,b=>b.name).sort());
  assert.equal(type('Western Tanager').length,0);
  submit('Western Tanager');assert.equal(state().shorePractice.guesses.length,0);
  assert.deepEqual(type('red knot'),['Red Knot']);
  for(const b of localBirds){
   assert.equal(b.photos.length,4);
   for(const p of b.photos)assert(p[3]||fs.existsSync('dist/photos/'+p[0]+'.webp'));
   assert(ranges[b.id]&&fs.existsSync('dist/seasonal/'+b.id+'.svg'));
   for(const rank of ['order','family','genus'])assert(commonNames[b[rank]]);
  }
  const knot=byName('Red Knot');
  w.api.force(knot.id);
  submit('Dunlin');
  assert(type('').includes('Red Knot'));
  await $('#guideHint').onclick();
  assert($('.guideNotes').textContent.includes('Red Knot'));
  $('#close').click();
  const local=state().shorePractice;
  toggle();assert.deepEqual(state().practice,standard);assert.equal(type('').length,286);
  assert.equal(type('red knot').length,0);toggle();assert.deepEqual(state().shorePractice,local);
  assert.equal(state().practiceStats.played,0);
  start(state());assert(!$('#shoreToggle'));assert($('#collectionMenu').hidden);assert(!$('#area').hasAttribute('aria-expanded'));assert.deepEqual(state().daily,today);assert.equal(type('').length,286);
  $('#practice').click();assert.equal(state().practiceCollection,'shorePractice');assert.deepEqual(state().shorePractice,local);
  submit('Calidris canutus');assert.equal($('#result a').textContent,'Red Knot');
  $('#again').click();assert(ids.includes(state().shorePractice.id));assert.notEqual(state().shorePractice.id,knot.id);
  $('#skip').click();$('#confirmSkip').click();assert.equal(state().practiceStats.played,2);
  $('#again').click();assert.equal(type('').length,117);
  for(let i=0;i<50;i++){
   const old=state().shorePractice.id;
   w.api.nextPractice();
   const id=state().shorePractice.id;
   assert(ids.includes(id)&&id!==today.id&&id!==old);
  }
  for(const [k,v] of Object.entries(comparisons)){
   const [rank,name]=k.split(':'),child={order:'family',family:'genus',genus:'name'}[rank];
   const members=Array.from(localBirds).filter(b=>b[rank]===name);
   const a=members[0],b=members.find(b=>b[child]!==a[child]);
   const expected=Array.from(new Set(members.map(b=>b[child]))).sort();
   if(!b){assert.equal(v.items.length,1);continue;}
   assert.deepEqual(v.items.map(t=>t.name).sort(),expected);
   if(phone){
    w.api.force(a.id,[b.id]);
    await $('#guideHint').onclick();assert.equal(d.querySelectorAll('.guideNotes article,.fieldGroups li').length,expected.length);
    $('#close').click();
   }
  }
  $('#daily').click();assert(!$('#shoreToggle'));assert($('#collectionMenu').hidden);assert(!$('#area').hasAttribute('aria-expanded'));assert($('#guideHint').hidden);assert.deepEqual(state().daily,today);
  $('#area').click();assert.equal($('#modalTitle').textContent,'Birds of California');$('#close').click();
  const legacy=state();delete legacy.practiceCollection;legacy.shoreMode=true;start(legacy);
  $('#practice').click();assert.equal($('#poolSize').textContent,'117 birds');assert.deepEqual(state().shorePractice,legacy.shorePractice);
  toggle();assert.deepEqual(state().practice,standard);
  $('#area').click();$('#bird').focus();assert($('#collectionMenu').hidden);
  console.log('PASS migration, counts, info links, keyboard, selection, dismissal, reload');
  console.log('PASS',phone?'mobile':'desktop','117 birds, saved rounds, 44 guides, exact guesses, skip, next bird, stats, photos and maps, Daily unchanged.');
 }finally{w.close()}
}
run(true).then(()=>run(false)).catch(e=>{console.error(e);process.exitCode=1});
