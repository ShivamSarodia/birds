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
 w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 w.HTMLDialogElement.prototype.close=function(){this.open=false};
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
const ranks=['order','family','genus'];
const group=()=>$('#group span').textContent;
function verify(rank,items){
 assert.equal(group(),'Group by '+rank);
 const keys=[...new Set(items.map(b=>b[rank]))].sort((a,b)=>a.localeCompare(b));
 assert.deepEqual(all('.taxon').map(s=>s.dataset.group),keys);
 assert.equal($('#total').textContent,items.length+' species');
 assert.equal($('#more').innerHTML,'');
 for(const section of all('.taxon')){
   const name=section.dataset.group;
   const inside=items.filter(b=>b[rank]===name);
   assert.equal(section.querySelector('.groupCount').textContent,inside.length+' species');
   assert(!section.querySelector('summary').textContent.includes('undefined'));
   section.querySelector('.groupMore')?.click();
   const ids=Array.from(section.querySelectorAll('.cardMain'),el=>+el.dataset.i);
   assert.deepEqual(ids.sort((a,b)=>a-b),Array.from(inside,b=>b.i).sort((a,b)=>a-b));
 }
 assert.equal(all('.cardMain').length,items.length);
}
assert.equal(w.location.hash,'');
const clean=()=>assert.equal(all('#compare,#comparison,#tray,.plus,[data-act=groups],[data-act=toggle],[data-act=selectAll],.taxonAdd,[data-act=compare],#detailActions').length,0);
clean();
assert.equal(all('header #query').length,1);
assert.equal(all('.hero,[data-act="about"],[href="coast.webp"]').length,0);
assert($('footer a[href="licenses.html"]'));
d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'/'}));
assert.equal(d.activeElement,$('#query'));
function verifyBranches(rank,items){
 const keys=[...new Set(items.map(b=>b[rank]))].sort((a,b)=>a.localeCompare(b));
 assert.deepEqual(all('.branch').map(a=>a.dataset.key),keys);
 assert.equal(all('.cardMain').length,0);
 for(const row of all('.branch')){
  const key=row.dataset.key;
  const group=items.filter(b=>b[rank]===key);
  const ids=Array.from(row.querySelectorAll('.sample img'),img=>{
   const b=birds[+img.dataset.bird];
   assert(group.includes(b));
   assert.equal(img.nextElementSibling.textContent,b.name);
   return b.i;
  });
  assert.equal(new Set(ids).size,Math.min(4,group.length));
  assert(!row.textContent.includes('undefined'));
  assert.equal(row.getAttribute('href'),'#'+rank+'/'+key);
 }
}
const enter=key=>click('.branch[data-key="'+key+'"]');
assert($('#group').hidden && $('#filters').hidden);
verifyBranches('order',birds);
for(const order of new Set(birds.map(b=>b.order))){
 enter(order);
 const subset=birds.filter(b=>b.order===order);
 verifyBranches('family',subset);
 for(const family of new Set(subset.map(b=>b.family))){
  enter(family);
  const members=subset.filter(b=>b.family===family).sort((a,b)=>a.name.localeCompare(b.name));
  assert.equal(w.location.hash,'#family/'+family);
  assert.deepEqual(all('.list .cardMain').map(el=>+el.dataset.i),Array.from(members,b=>b.i));
  click('#trail a[href="#order/'+order+'"]');
 }
 click('#trail a[href="#orders"]');
}
type('#query','Hutton');
verifyBranches('order',birds.filter(b=>b.name.includes('Hutton')));
enter('Passeriformes');
assert.equal(all('.branch').length,1);
enter('Vireonidae');
assert.equal(all('.cardMain').length,12);
act('detail');assert($('#modal').open);act('close');
act('grid');act('list');assert.equal(w.location.hash,'#family/Vireonidae');
click('#trail a[href="#orders"]');
console.log('PASS order and family examples, all 696 species across 79 families, search, breadcrumbs and list navigation.');
act('grid');
assert.equal($('#group').getAttribute('aria-pressed'),'false');
act('group');assert.equal(w.localStorage.getItem('fieldmark.group'),'true');
verify('order',birds);assert.equal(all('.taxon').length,23);
clean();act('fold');assert.equal(all('.taxon[open]').length,0);
act('fold');assert.equal(all('.taxon[open]').length,23);
click('.taxon summary');assert.equal(all('.taxon[open]').length,22);
act('list');verifyBranches('order',birds);act('grid');verify('order',birds);
click('.filter[data-key="order"]');click('[data-value="Passeriformes"]');
verify('family',birds.filter(b=>b.order==='Passeriformes'));
click('.filter[data-key="family"]');click('[data-value="Fringillidae"]');
verify('genus',birds.filter(b=>b.family==='Fringillidae'));
act('grid');
click('.filter[data-key="genus"]');click('[data-value="Haemorhous"]');
assert.equal(all('.taxon').length,0);assert.equal(all('.card').length,3);assert($('.singleGenus').textContent.includes('Haemorhous'));
act('reset');type('#query','cormorant');verify('genus',birds.filter(b=>b.family==='Phalacrocoracidae'));
type('#query','Vireo');assert.equal(all('.taxon').length,0);assert.equal(all('.card').length,12);
assert($('#group').getAttribute('aria-pressed')==='true');clean();
act('detail');clean();assert($('#modal').open);assert($('.profile .cue'));act('next');assert.equal($('.num').textContent,'2 / 4');act('prev');assert.equal($('.num').textContent,'1 / 4');act('expand');assert($('#modal').classList.contains('big'));act('expand');act('narrow');assert(!$('#modal').open);act('reset');
type('#query','Hutton');assert.equal(all('.card').length,1);
type('#query','nonexistent bird xyz');assert($('.empty'));
type('#query','');assert.equal(all('.taxon').length,23);
act('group');assert.equal(all('.card').length,36);act('more');assert.equal(all('.card').length,72);
assert.equal(w.localStorage.getItem('fieldmark.group'),'false');
for(const k of ranks){
 for(const v of new Set(birds.map(b=>b[k]))){
 const subset=birds.filter(b=>b[k]===v);
 const expected=ranks.find(rank=>new Set(subset.map(b=>b[rank])).size>1);
 assert.equal(w.differingRank(subset),expected);
 }
}
assert(!errors.length);
console.log('PASS ranks across 420 taxonomic filters, complete coverage and counts, fold/unfold, expanded grid/list, removal of comparison controls, profile photos, search and single-genus fallbacks.');
w.close()

const guide=setup(home+'#bird/558426');
const detail=guide.d.querySelector('dialog');
assert(detail.open);
assert.equal(guide.d.querySelector('#modalTitle').textContent,'Snow Goose');
assert.equal(guide.d.querySelector('#viewer img').src,'https://shivamsarodia.github.io/birds/photos/467051457.webp');
assert.equal(guide.d.querySelector('footer a').href,'https://shivamsarodia.github.io/birds/');
assert(!guide.errors.length);
guide.w.close();
console.log('PASS Fieldmark profile deep link, shared photo directory and Baybird link.');
