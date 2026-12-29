const {JSDOM,VirtualConsole}=require('jsdom');
const fs=require('node:fs'),assert=require('node:assert/strict');
const src='dist/fieldmark/';
const read=p=>fs.readFileSync(src+p.split('?')[0],'utf8');
const home='https://shivamsarodia.github.io/birds/fieldmark/';
function setup(url){
 const vc=new VirtualConsole();let errors=[];
 vc.on('jsdomError',err=>{errors.push(err);console.log(err.message)});
 const dom=new JSDOM(read('index.html'),{url,virtualConsole:vc,runScripts:'dangerously'});
 const w=dom.window,d=w.document;
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 w.HTMLDialogElement.prototype.close=function(){this.open=false};
 w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};
 const add=(tag,text)=>{const n=d.createElement(tag);n.textContent=text;d.head.appendChild(n)};
 add('style',read('style.css'));
 for(const s of Array.from(d.scripts))add('script',read(s.getAttribute('src')));
 assert(!errors.length);
 return {w,d,errors}
}
const {w,d,errors}=setup(home+'#compare/6930,3845');
const $=s=>d.querySelector(s),all=s=>Array.from(d.querySelectorAll(s)),act=(a,scope='')=>{$(scope+'[data-act="'+a+'"]').click()},click=s=>{assert($(s),s);$(s).click()};
const type=(s,t)=>{$(s).value=t;$(s).dispatchEvent(new w.Event('input'))};
const birds=w.eval('birds');
const artIds=w.eval('guideIds'),lengths=w.eval('lengths');
const art=w.eval('guideArt');
assert.equal(artIds.size,630);
const views=Object.values(art).flat();
assert.equal(views.length,3761);
for(const v of views){
 assert([true,false,null].includes(v.breeding));
 assert([null,'adult','juvenile','immature','subadult','fledgling','downy','chick'].includes(v.age));
 assert(v.months===null||(v.months.length>=1&&v.months.length<=12&&v.months.every((m,i)=>Number.isInteger(m)&&m>=1&&m<=12&&(!i||m===1+v.months[i-1]%12))));
 assert(fs.statSync(src+'guide/'+v.file).size>100);
}
assert.equal(lengths.length,birds.length);
const previewPhotos=w.eval('examplePhotos');
const previews=new Set();
for(const bird of birds){
 const photo=bird.photos[previewPhotos[bird.i]||0];
 const images=art[bird.id]||[{file:photo[0]+'.webp'}];
 for(const [i,v] of images.entries()){
  const key=(art[bird.id]?'guide/':'photos/')+v.file;
  for(const edge of i===0||v.months&&!v.view?[160,320,480]:[160,320]){
   const path=edge+'/'+key;
   previews.add(path);
   assert(fs.statSync(src+'thumbs/'+path).size>0,path);
  }
 }
}
assert.deepEqual(fs.readdirSync(src+'thumbs',{recursive:true}).filter(f=>f.endsWith('.webp')).sort(),[...previews].sort());
console.log('PASS',previews.size,'responsive preview assets including seasonal covers.');
assert.deepEqual(fs.readdirSync(src+'guide',{recursive:true}).filter(f=>f.endsWith('.webp')).sort(),views.map(v=>v.file).sort());
for(const bird of birds){
 assert(lengths[bird.i]>=3&&lengths[bird.i]<=70,bird.name);
 const html=w.cover(bird);
 if(artIds.has(bird.id))assert(html.includes('guide/'+art[bird.id][0].file));
 else assert(html.includes('/photos/'));
 assert(!/blob:|vireos.png|data:image/.test(html));
}
console.log('PASS',views.length,'guide views across',artIds.size,'species and remaining photo covers.');
assert.equal(w.location.hash,'');
const clean=()=>assert.equal(all('#compare,#comparison,#tray,.plus,[data-act=groups],[data-act=toggle],[data-act=selectAll],.taxonAdd,[data-act=compare],#detailActions').length,0);
clean();
assert.equal(all('header #query').length,1);
assert.equal(all('.hero,[data-act="about"],[href="coast.webp"]').length,0);
assert($('footer a[href="licenses.html"]'));
d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'/'}));
assert.equal(d.activeElement,$('#query'));
function verifySize(badge){
 const bird=birds.find(b=>b.id===Number(badge.dataset.birdId));
 assert.equal(badge.textContent,lengths[bird.i]+'″');
 assert.equal(badge.childElementCount,0);
}
function verifyBranches(rank,items){
 const keys=[...new Set(items.map(b=>b[rank]))].sort((a,b)=>a.localeCompare(b));
 assert.deepEqual(all('.branch').map(a=>a.dataset.key),keys);
 assert.equal(all('.cardMain').length,0);
 const unit=keys.length===1?rank:rank==='family'?'families':'orders';
 assert.equal($('#total').textContent,keys.length+' '+unit);
 for(const row of all('.branch')){
  const key=row.dataset.key;
  const group=items.filter(b=>b[rank]===key);
  assert.equal(row.querySelector('.branchCount').textContent,group.length+' species');
  const ids=Array.from(row.querySelectorAll('.sample img'),img=>{
   const b=birds[+img.dataset.bird];
   assert(group.includes(b));
   assert.equal(img.closest('a').getAttribute('href'),'#bird/'+b.id);
   assert.equal(img.closest('a').dataset.act,'detail');
   assert.equal(img.closest('a').querySelector('.sampleName')?.textContent,rank==='family'||$('#query').value.trim()?b.name:undefined);
   assert(img.src.includes(artIds.has(b.id)?'/guide/':'/photos/'));
   verifySize(img.closest('.plate').querySelector('.sizeBadge'));
   return b.i;
  });
  assert.equal(ids.length,group.length);
  assert.equal(new Set(ids).size,group.length);
  assert.deepEqual(ids,Array.from(group).sort(byGenusThenName).map(b=>b.i));
  assert(!row.textContent.includes('undefined'));
  assert.equal(row.querySelector('.branchTitle').getAttribute('href'),'#'+rank+'/'+key);
 }
}
const byGenusThenName=(a,b)=>a.genus.localeCompare(b.genus)||a.name.localeCompare(b.name);
const enter=key=>click('.branch[data-key="'+key+'"] .branchTitle');
assert.equal(all('.switch,#filters,#group,[data-act=grid],[data-act=list]').length,0);
assert.equal($('#total').textContent,'23 orders');
assert.equal($('#levelTitle').textContent,'Aves');
assert.equal($('#levelName').textContent,'Birds');
assert.equal($('#levelRank').textContent,'Class');
verifyBranches('order',birds);
for(const order of new Set(birds.map(b=>b.order))){
 enter(order);
 assert.equal($('#levelTitle').textContent,order);
 assert.equal($('#levelRank').textContent,'Order');
 assert($('#levelName').textContent);
 const subset=birds.filter(b=>b.order===order);
 verifyBranches('family',subset);
 for(const family of new Set(subset.map(b=>b.family))){
  enter(family);
  const members=subset.filter(b=>b.family===family).sort(byGenusThenName);
  assert.equal(w.location.hash,'#family/'+family);
  assert.equal($('#levelTitle').textContent,family);
  assert.equal($('#levelRank').textContent,'Family');
  assert($('#levelName').textContent);
  assert.deepEqual(all('.list .cardMain').map(el=>+el.dataset.i),Array.from(members,b=>b.i));
  click('#trail a[href="#order/'+order+'"]');
 }
 click('#trail a[href="#orders"]');
}
const plovers=birds.filter(b=>b.name.includes('Plover'));
assert.equal(plovers.length,11);
type('#query','plover');
verifyBranches('order',plovers);
enter('Charadriiformes');
verifyBranches('family',plovers);
type('#query','Snowy Plover');
verifyBranches('family',plovers.filter(b=>b.name==='Snowy Plover'));
type('#query','plovers');
verifyBranches('family',plovers);
type('#query','Hutton');
assert.equal($('#levelTitle').textContent,'Aves');
assert.equal(w.location.hash,'#order/Charadriiformes');
verifyBranches('order',birds.filter(b=>b.name.includes('Hutton')));
type('#query','Charadriidae');
assert.equal($('#levelTitle').textContent,'Charadriiformes');
verifyBranches('family',birds.filter(b=>b.family==='Charadriidae'));
type('#query','');
verifyBranches('family',birds.filter(b=>b.order==='Charadriiformes'));
click('#trail a[href="#orders"]');
type('#query','Hutton');
verifyBranches('order',birds.filter(b=>b.name.includes('Hutton')));
enter('Passeriformes');
assert.equal(all('.branch').length,1);
enter('Vireonidae');
assert.equal(all('.cardMain').length,12);
type('#query','Hutton');
assert.equal(all('.cardMain').length,1);
act('detail');clean();
assert(!$('#species').hidden && $('#catalog').hidden);
assert(w.location.hash.startsWith('#bird/'));
assert($('#viewer .art img[src$="guide/17375.webp"]'));
verifySize($('.detailBar .sizeBadge'));
assert.equal(all('#species .sizeBadge').length,1);
assert(!$('#viewer .sizeBadge'));
act('photos');
verifySize($('.detailBar .sizeBadge'));
assert.equal(all('#species .sizeBadge').length,1);
assert(!$('#viewer .sizeBadge'));
assert.equal($('.profile .cue').textContent,$('.card .extra').textContent);
assert.equal($('#birdName').textContent,$('.speciesName').textContent);
assert.equal(all('.tile').length,4);
act('expand');assert($('#zoom').open);
assert(!$('#zoom .sizeBadge'));
const firstPhotoNumber=Number($('.num').textContent.split(' ')[0]);
act('next');assert.equal(Number($('.num').textContent.split(' ')[0]),firstPhotoNumber+1);
act('prev');assert.equal(Number($('.num').textContent.split(' ')[0]),firstPhotoNumber);
act('collapse');assert(!$('#zoom').open);
assert.equal(all('.profile .taxon').length,4);
click('.taxon[data-key="family"]');
assert($('#species').hidden);
assert.equal(all('.cardMain').length,12);
type('#query','plover');
verifyBranches('order',plovers);
assert.equal($('#levelTitle').textContent,'Aves');
assert.equal($('#groupStar').childElementCount,0);
assert.equal(w.location.hash,'#family/Vireonidae');
type('#query','nonexistent bird xyz');
assert($('.empty'));
assert.equal(all('[data-act=reset]').length,1);
act('reset');
assert.equal($('#levelTitle').textContent,'Vireonidae');
assert.equal(all('.cardMain').length,12);
click('#trail a[href="#order/Passeriformes"]');
click('#trail a[href="#orders"]');
type('#query','cormorant');
verifyBranches('order',birds.filter(b=>b.family==='Phalacrocoracidae'));
assert(!errors.length);
console.log('PASS list navigation, species counts, photos, search, profiles and all 696 species across 79 families.');
w.close();

for(const [url,target] of [[home,'.sample img'],[home+'#order/Charadriiformes','.sample > span:last-child']]){
 const preview=setup(url);
 const link=preview.d.querySelector('.sample[data-i="139"]');
 link.querySelector(target).click();
 assert.equal(preview.w.location.hash,'#bird/1505663');
 assert.equal(preview.d.querySelector('#birdName').textContent,'Snowy Plover');
 assert(!preview.errors.length);
 preview.w.close();
}
const legacy=setup(home+'#grid');
assert.equal(legacy.w.location.hash,'');
assert.equal(legacy.d.querySelectorAll('.branch').length,23);
assert(!legacy.errors.length);
legacy.w.close();

const guide=setup(home+'#bird/558426');
assert(!guide.d.querySelector('#species').hidden && guide.d.querySelector('#catalog').hidden);
guide.d.querySelector('[data-act=photos]').click();
assert(guide.d.querySelector('#viewer .photo'));
assert.equal(guide.d.querySelector('#birdName').textContent,'Snow Goose');
assert.equal(guide.d.querySelector('#viewer img[src$="467051457.webp"]').src,'https://shivamsarodia.github.io/birds/photos/467051457.webp');
assert.equal(guide.d.querySelectorAll('.tile').length,4);
guide.d.querySelector('[data-act=close]').click();
assert.equal(guide.w.location.hash,'#family/Anatidae');
assert.equal(guide.d.querySelector('footer a').href,'https://shivamsarodia.github.io/birds/');
assert(!guide.errors.length);
guide.w.close();
console.log('PASS Fieldmark profile deep link, shared photo directory and Baybird link.');

const plover=setup(home+'#bird/1505663');
const view=s=>plover.d.querySelector(s);
assert(view('#viewer').textContent.includes('Feb–Aug'));
assert.equal(art[1505663][0].breeding,true);
assert.equal(art[1505663][1].breeding,false);
assert.deepEqual([...art[1505663][1].months],[9,10,11,12,1,2]);
assert.equal(plover.d.querySelectorAll('.tile').length,3);
view('[data-act=flight]').click();
assert.equal(plover.d.querySelectorAll('.tile').length,2);
view('.tile:last-child').click();
assert(view('#caption').textContent.includes('White edges'));
assert.equal(view('#zoom .num').textContent,'5 / 9');
view('#slides').dispatchEvent(new plover.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
assert.equal(view('#zoom .num').textContent,'6 / 9');
view('[data-act=collapse]').click();
assert.equal(view('[data-act=photos]').getAttribute('aria-pressed'),'true');
assert.equal(plover.d.querySelectorAll('.tile').length,4);
view('[data-act=art]').click();
assert.equal(view('[data-act=art]').getAttribute('aria-pressed'),'true');
const allCounts=plover.w.eval(`birds.map(b=>[galleryItems(b,6).length,b.photos.length+(guideArt[b.id]?.length||0)])`);
for(const [actual,expected] of allCounts)assert.equal(actual,expected);
const summaries=plover.w.eval('birds.map(b=>fieldProfile(b).summary)');
assert.equal(new Set(summaries).size,birds.length);
for(const b of birds){
 const summary=summaries[b.i];
 // A quoted call can contain punctuation, as in the Barred Owl’s “Who cooks for you?”
 assert.match(summary.replace(/“[^”]*”/g,'call'),/^[A-Z][^.!?]+[.]$/,b.name);
 assert.notEqual(summary,b.notes[0],b.name);
}
assert.match(summaries[126],/limpets/);
assert.match(summaries[211],/burrows/);
assert(plover.w.eval(`birds.every(b=>{
 const p=fieldProfile(b);
 return [p.summary,p.habitat,p.where,p.action,p.social,p.active,genusNames[b.genus],orderNames[b.order],b.group].every(Boolean)
  && p.marks.length===3 && p.marks.every(([rank,title,text])=>confidence[rank]&&title&&text)
  && p.similar.length===2 && new Set([b.i,...p.similar.map(([j])=>j)]).size===3
  && p.similar.every(([j,text])=>birds[j]&&text)
  && !taxonomy(b).includes('undefined');
})`));
console.log('PASS gallery, profile, taxonomy and lookalike coverage for all 696 species.');
const reviewedPair=plover.w.eval(`[
 fieldProfile(birds[329]).similar.find(([i])=>i===332)[1],
 fieldProfile(birds[332]).similar.find(([i])=>i===329)[1]
]`);
assert.equal(reviewedPair[0],reviewedPair[1]);
assert.match(reviewedPair[0],/bill shape, feet and hunting posture/);
assert.match(plover.w.eval('fieldProfile(birds[402]).marks[0][2]'),/adults and juveniles/i);
assert(art[4793].find(v=>v.age==='juvenile').caption.includes('Two dark bands unique'));
assert(!plover.errors.length);
plover.w.close();
const fallback=setup(home+'#bird/'+birds.find(b=>!art[b.id]).id);
assert(fallback.d.querySelector('#viewer .photo'));
assert(!fallback.d.querySelector('[data-act=art]'));
assert(!fallback.errors.length);
fallback.w.close();
const sample=setup(home+'#sibley');
assert.equal(sample.d.querySelectorAll('.cardMain .art').length,artIds.size);
assert.equal(sample.d.querySelectorAll('.snapshot').length,0);
assert.deepEqual(Array.from(sample.d.querySelectorAll('.cardMain'),el=>+el.dataset.i),
 Array.from(birds).filter(b=>artIds.has(b.id)).sort(byGenusThenName).map(b=>b.i));
assert(!sample.errors.length);
sample.w.close();

const saved=setup(home+'#orders');
const getSaved=s=>saved.d.querySelector(s);
const starAt=key=>getSaved('.star[data-key="'+key+'"]');
const rankKeys=['#order/Charadriiformes','#family/Charadriidae','#bird/1505663'];
for(const key of rankKeys){
 const btn=starAt(key),url=saved.w.location.href;
 assert.equal(btn.getAttribute('aria-pressed'),'false');
 btn.click();
 assert.equal(saved.w.location.href,url);
 assert.equal(btn.getAttribute('aria-pressed'),'true');
 if(!key.startsWith('#bird/')){
  getSaved('.branchTitle[href="'+key+'"]').click();
  assert.equal(starAt(key).getAttribute('aria-pressed'),'true');
 }
}
getSaved('#favoritesLink').click();
const savedRows=()=>Array.from(saved.d.querySelectorAll('.favorites .cardMain'),a=>a.hash);
assert.deepEqual(savedRows(),rankKeys.slice().reverse());
assert.equal(getSaved('#total').textContent,'3');
assert(!getSaved('.favorites .star'));
for(const key of rankKeys){
 getSaved('.remove[data-key="'+key+'"]').click();
 assert.deepEqual(savedRows(),rankKeys.filter(other=>other!==key).reverse());
 assert.equal(getSaved('#total').textContent,'2');
 assert(!getSaved('#removal').hidden);
 getSaved('#removal button').click();
 assert.deepEqual(savedRows(),rankKeys.slice().reverse());
 assert(getSaved('#removal').hidden);
}
getSaved('.favorites .cardMain').click();
assert.equal(getSaved('#birdName').textContent,'Snowy Plover');
const profileStar=getSaved('.detailBar .star');
assert.equal(profileStar.getAttribute('aria-pressed'),'true');
profileStar.click();
assert.equal(profileStar.getAttribute('aria-pressed'),'false');
saved.w.navigate('#favorites');
assert.deepEqual(savedRows(),[rankKeys[1],rankKeys[0]]);
assert(!getSaved('#clearFavorites'));
saved.w.localStorage.setItem('other','keep');
getSaved('.favorites .remove').click();
assert.deepEqual(savedRows(),[rankKeys[0]]);
getSaved('.favorites .remove').click();
assert.equal(saved.w.localStorage.getItem('other'),'keep');
assert(getSaved('.favorites .empty'));
saved.w.navigate('#orders');
assert.equal(starAt(rankKeys[0]).getAttribute('aria-pressed'),'false');
assert(!saved.errors.length);
saved.w.close();
console.log('PASS flat order, family and species favorites, profile toggling, individual removal and undo.');
