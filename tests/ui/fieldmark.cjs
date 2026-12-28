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
 assert.equal($('#total').textContent,items.length+' species');
 assert.equal(all('.branchTitle small').length,0);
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
assert.equal(all('.switch,#filters,#group,[data-act=grid],[data-act=list]').length,0);
assert.equal($('#total').textContent,'696 species');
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
type('#query','Hutton');
assert.equal(all('.cardMain').length,1);
act('detail');clean();
assert($('#modal').open);
assert($('.profile .cue'));
assert.equal($('#modalTitle').textContent,$('.speciesName').textContent);
act('next');assert.equal($('.num').textContent,'2 / 4');
act('prev');assert.equal($('.num').textContent,'1 / 4');
act('expand');assert($('#modal').classList.contains('big'));act('expand');
click('.chip[data-key="family"]');
assert(!$('#modal').open);
assert.equal(all('.cardMain').length,12);
type('#query','nonexistent bird xyz');
assert($('.empty'));
assert.equal(all('[data-act=reset]').length,1);
act('reset');
assert.equal(all('.cardMain').length,12);
click('#trail a[href="#orders"]');
type('#query','cormorant');
verifyBranches('order',birds.filter(b=>b.family==='Phalacrocoracidae'));
assert(!errors.length);
console.log('PASS list navigation, species counts, photos, search, profiles and all 696 species across 79 families.');
w.close();

const legacy=setup(home+'#grid');
assert.equal(legacy.w.location.hash,'');
assert.equal(legacy.d.querySelectorAll('.branch').length,23);
assert(!legacy.errors.length);
legacy.w.close();

const guide=setup(home+'#bird/558426');
const detail=guide.d.querySelector('dialog');
assert(detail.open);
assert.equal(guide.d.querySelector('#modalTitle').textContent,'Snow Goose');
assert.equal(guide.d.querySelector('#viewer img').src,'https://shivamsarodia.github.io/birds/photos/467051457.webp');
assert.equal(guide.d.querySelector('footer a').href,'https://shivamsarodia.github.io/birds/');
assert(!guide.errors.length);
guide.w.close();
console.log('PASS Fieldmark profile deep link, shared photo directory and Baybird link.');
