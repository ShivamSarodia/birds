const {JSDOM}=require('jsdom'),assert=require('node:assert/strict'),fs=require('fs');
const read=f=>fs.readFileSync('dist/'+f.split('?')[0],'utf8');
const key='baybird.v1',html=read('index.html'),local=JSON.parse(fs.readFileSync('scripts/emeryville.json','utf8'));
async function run(phone){
 let w,$,d;
 function start(saved){
  if(w)w.close();
  w=new JSDOM(html,{url:'https://shivamsarodia.github.io/birds/',runScripts:'outside-only'}).window;
  d=w.document;$=s=>d.querySelector(s);
  w.matchMedia=()=>({matches:phone});w.HTMLElement.prototype.scrollIntoView=()=>{};w.scrollTo=()=>{};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.fetch=async path=>({ok:true,json:async()=>JSON.parse(read(path))});
  if(saved)w.localStorage.setItem(key,JSON.stringify(saved));
  w.eval([...d.scripts].map(e=>read(e.getAttribute('src'))).join('\n')+
  `\nwindow.api={localBirds,birds,force(id,guesses=[],slot='practice'){
     state.practiceCollection=slot;state[slot]={...newGame(id),guesses};changeMode('practice')
  },get game(){return game},get bird(){return bird}};`);
 }
 const state=()=>JSON.parse(w.localStorage.getItem(key));
 const type=s=>{const input=$('#bird');input.focus();input.value=s;input.dispatchEvent(new w.Event('input'));};
 const press=key=>$('#bird').dispatchEvent(new w.KeyboardEvent('keydown',{key,cancelable:true}));
 const submit=s=>{type(s);$('form').dispatchEvent(new w.Event('submit',{cancelable:true}))};
 const options=()=>Array.from(d.querySelectorAll('.option'));
 const row=name=>options().find(el=>el.firstChild.nodeValue===name);
 const assertBlocked=(name,reason)=>{
  const n=w.api.game.guesses.length;type(name);let r=row(name);
  assert.equal(r.getAttribute('aria-disabled'),'true',name);assert.equal(r.querySelector('.reason').textContent,reason);
  r.querySelector('small').click();assert(!$('#choices').hidden);
  press('ArrowDown');press('ArrowUp');assert(!$('#bird').hasAttribute('aria-activedescendant'));
  submit(name);assert.equal(w.api.game.guesses.length,n);assert($(phone?'#searchError':'#error').textContent);
 };
 start();
 try{
 let {birds,localBirds}=w.api;
 const id=name=>birds.find(b=>b.name===name).id;
 assert($('#guideHint').hidden);assert(!$('.frequency'));
 const target=w.api.bird;
 const wrong=birds.find(b=>b.order!==target.order);
 submit(wrong.name);assertBlocked(birds.find(b=>b.order===wrong.order&&b.id!==wrong.id).name,'Order ruled out');
 submit(target.latin);assert($('#guideHint').hidden);assert($('.frequency').textContent.includes(target.observations.toLocaleString('en-US')));
 const score=state().scores;
 w.api.force(id('American Wigeon'));
 submit('Mallard');assertBlocked('Northern Pintail','Genus ruled out');assertBlocked('Mallard','Already guessed');
 submit('Anas crecca');assert.equal(w.api.game.guesses.length,1);
 type('');assert(!row('Western Tanager'));assert.equal(row('Gadwall').getAttribute('aria-disabled'),'false');
 const available=options().filter(el=>el.getAttribute('aria-disabled')==='false');
 assert($('#bird').placeholder.includes(available.length));
 for(let i=0;i<available.length+2;i++){
   press('ArrowDown');assert.equal($('#bird').getAttribute('aria-activedescendant'),available[i%available.length].id);
 }
 press('ArrowUp');press('Enter');assert.equal($('#bird').value,available[0].firstChild.nodeValue);
 start(state());$('#practice').click();assertBlocked('Northern Pintail','Genus ruled out');
 submit('Gadwall');type('');assert.equal(row('American Wigeon').getAttribute('aria-disabled'),'false');assert(!row('Mallard'));
 await $('#guideHint').onclick();assert.equal($('#modalTitle').textContent,'Compare species');assert.equal($('.guideTraits [aria-pressed=true]').textContent,'Key clues');$('#close').click();
 submit('American Wigeon');assert(!$('#guideHint').hidden);assert($('#skip').hidden);assert($('.frequency'));
 start(state());$('#practice').click();assert(!$('#guideHint').hidden);await $('#guideHint').onclick();
 assert.equal($('.guideNotes article h3').textContent,'American Wigeon');assert.equal($('.guideTraits [aria-pressed=true]').textContent,'Field marks');
 assert.match($('.guideNotes').textContent,/Head & bill/);$('.guidePhoto .next').click();assert.equal($('.guidePhoto img').src,$('#photo').src);
 for(const i of [0,2,3,1]){$('[data-trait="'+i+'"]').click();assert(!$('.guideNotes').textContent.includes('undefined'))}
 $('#close').click();$('#again').click();assert(!$('.frequency'));assert.equal(w.api.game.guesses.length,0);
 w.api.force(id('Western Tanager'));submit('California Scrub-Jay');assertBlocked('American Crow','Family ruled out');
 $('#skip').click();$('#confirmSkip').click();await $('#guideHint').onclick();assert.equal($('.guideNotes article h3').textContent,'Western Tanager');$('#close').click();
 assert.deepEqual(state().scores,score);
 if(phone)for(const [pool,slot] of [[birds,'practice'],[localBirds,'shorePractice']]){
   for(const b of pool){
     w.api.force(b.id,[b.id],slot);assert.equal($('.answer').textContent,b.name);assert(!$('#guideHint').hidden);
     let text=$('.frequency').textContent;
     if(slot==='practice'){
      assert(text.includes('#'+(1+birds.filter(o=>o.observations>b.observations).length)+' of 286'));assert(text.includes(b.observations.toLocaleString('en-US')));
     }else{
      const [,,count,total]=local.species.find(r=>r[0]===b.id);assert(text.includes(count+' of 116'));if(!count)assert(text.includes(total+' of 431'));
     }
     await $('#guideHint').onclick();assert.equal($('.guideNotes article h3').textContent,b.name);assert.match($('.guideNotes').textContent,/Body & wings/);assert(!$('.guideNotes').textContent.includes('undefined'));$('#close').click();
   }
   console.log('PASS',pool.length,slot,'post-round field marks and frequency');
 }
 console.log('PASS',phone?'mobile':'desktop','daily, saved practice, hints, wrong order/family/genus, confirmed genus, typed, click and keyboard guards, skip and reset');
 }finally{w.close()}
}
run(true).then(()=>run(false)).catch(e=>{console.error(e);process.exitCode=1});
