const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('dist/'+f.split('?')[0],'utf8');
const dom=new JSDOM(read('index.html'),{url:'https://shivamsarodia.github.io/birds/',runScripts:'outside-only'});
const w=dom.window,d=w.document,$=q=>d.querySelector(q);
w.matchMedia=()=>({matches:true});
w.HTMLElement.prototype.scrollIntoView=()=>{};
w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
let viewport=330;
Object.defineProperties(w.HTMLElement.prototype,{
 clientWidth:{get(){return this.classList.contains('mapSurface')?viewport*parseFloat(this.style.width||100)/100:viewport;}},
 clientHeight:{get(){return this.classList.contains('mapWindow')&&viewport<550&&!this.classList.contains('world')?viewport/1.35:this.clientWidth/2;}}
});
w.eval(Array.from(d.scripts).map(s=>read(s.getAttribute('src'))).join('\n')+'\nwindow.testSpecies=b=>{bird=b};window.pool=birds.concat(emeryvilleExtras);window.info=ranges;');
const labels=['','Year-round','Breeding','Migration','Nonbreeding'];
const colors=['','#8653ae','#ec7332','#f7cc39','#347fc4'];
const script=$('#map'),key='baybird.v1';
const saved=w.localStorage.getItem(key);
assert.equal(Object.keys(w.info).length,290);
for(const b of w.pool){
 const [x,y,dx,dy,l]=w.info[b.id];
 assert([x,y,dx,dy].every(z=>z>0&&z<1));
 const svg=read('seasonal/'+b.id+'.svg');
 assert.deepEqual([...svg.matchAll(/path fill="(#[a-f\d]+)"/g)].map(m=>colors.indexOf(m[1])),[...l]);
 assert(l.length>0&&l.length<=4);
 w.testSpecies(b);script.click();
 assert.equal($('#modalTitle').textContent,'Seasonal range');
 assert.equal($('#rangeLayer').getAttribute('src'),'seasonal/'+b.id+'.svg');
 assert(!$('#content').textContent.includes(b.name));
 assert(!$('#rangeLayer').alt.includes(b.name));
 assert.deepEqual([...d.querySelectorAll('.rangeKey li')].map(n=>n.textContent),[...l].map(n=>labels[n]));
 const frame=$('.mapWindow'),sf=$('.mapSurface');
 const size=sf.clientWidth;
 assert(size>viewport&&Number.isFinite(frame.scrollLeft)&&Number.isFinite(frame.scrollTop));
 $('#more').click();assert(sf.clientWidth>size);
 $('#less').click();$('#zoomRange').click();assert.equal(sf.clientWidth,viewport);assert($('#less').disabled);
 $('#zoomRange').click();assert.equal(sf.clientWidth,size);
 $('#close').click();viewport=viewport===330?764:330;
}
assert.equal(w.localStorage.getItem(key),saved);
$('#practice').click();script.click();assert.equal($('#rangeLayer').getAttribute('src'),'seasonal/'+JSON.parse(w.localStorage.getItem(key)).practice.id+'.svg');
console.log('PASS',w.pool.length,'seasonal map dialogs, matching legends, zoom and world controls, no spoilers, preserved progress and practice map');
w.close();
