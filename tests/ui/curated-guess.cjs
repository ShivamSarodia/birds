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
  `\nwindow.api={referencePhotos,localBirds,birds,force(id,guesses=[],slot='practice'){
     state.practiceCollection=slot;state[slot]={...newGame(id),guesses};changeMode('practice')
  },get game(){return game},get bird(){return bird}};`);
 }
 const state=()=>JSON.parse(w.localStorage.getItem(key));
 const type=s=>{const input=$('#bird');input.focus();input.value=s;input.dispatchEvent(new w.Event('input'));};
 const press=key=>$('#bird').dispatchEvent(new w.KeyboardEvent('keydown',{key,cancelable:true}));
 const submit=s=>{type(s);$('form').dispatchEvent(new w.Event('submit',{cancelable:true}))};
 const flush=()=>new Promise(r=>setImmediate(r));
 const keyboard=k=>d.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
 const path=p=>p[3]||'photos/'+p[0]+'.webp';
 async function inspect(b,byRow=false){
  const saved=state(),src=$('#photo').src,button=$('[data-guess="'+b.id+'"]');assert(button,b.name);
  assert.equal(button.querySelector('img').getAttribute('src'),path(w.api.referencePhotos(b)[0]));
  (byRow?button.closest('.row').lastElementChild:button).click();await flush();
  assert($('dialog').open);assert.equal($('#modalTitle').textContent,b.name);assert.equal($('.guessProfile em').textContent,b.latin);
  assert.equal($('.guessProfile a').href,'https://shivamsarodia.github.io/birds/fieldmark/#bird/'+b.id);
  assert.equal(d.querySelectorAll('.guessNotes p').length,4);
  assert(!$('.guessNotes').textContent.includes('undefined'));
  const check=i=>{
   assert.equal($('.guessPhoto img').getAttribute('src'),path(w.api.referencePhotos(b)[i]));
   assert.equal($('.guessPhoto .counter').textContent,(i+1)+' / 4');
   assert.equal($('#photo').src,src);assert.deepEqual(state(),saved)
  };
  check(0);$('.guessPhoto .prev').click();check(3);
  keyboard('ArrowLeft');check(2);keyboard('ArrowRight');check(3);$('.guessPhoto .next').click();check(0);
  for(const [type,x] of [['touchstart',130],['touchend',40]]){
   const event=new w.Event(type,{bubbles:true});
   event.touches=event.changedTouches=[{clientX:x,clientY:20}];$('.guessPhoto img').dispatchEvent(event)
  }
  check(1);$('.guessProfile .dismiss').click();assert(!$('dialog').open);assert.deepEqual(state(),saved);
 }
 start();
 try{
 const {birds,localBirds}=w.api;
 const target=w.api.bird;
 const wrong=birds.find(b=>b.id!==target.id);
 $('#viewer .next').click();submit(wrong.name);await inspect(wrong,true);
 assert($('#guideHint').hidden);assert.equal(w.api.game.guesses.length,1);
 start(state());await inspect(wrong);submit(target.latin);await inspect(wrong);
 assert.equal(d.querySelectorAll('.guessDetails').length,1);
 console.log('PASS Daily, saved progress, solved rounds and independent photo controls');
 for(const [pool,slot] of [[birds,'practice'],[localBirds,'shorePractice']]){
  for(let i=0;i<(phone?pool.length:3);i++){
   const target=pool[(i+1)%pool.length],b=pool[i];
   w.api.force(target.id,[b.id],slot);await inspect(b,i%2);
  }
  console.log('PASS',slot,phone?pool.length:3,'wrong guesses including clicks, keyboard, swipes and notes');
 }
 start();w.fetch=async()=>({ok:false});w.api.force(birds[0].id,[birds[1].id]);$('.guessDetails').click();await flush();assert.match($('.guessNotes').textContent,/unavailable/);$('.guessPhoto .next').click();assert.equal($('.guessPhoto .counter').textContent,'2 / 4');$('#close').click();
 w.fetch=async path=>({ok:true,json:async()=>JSON.parse(read(path))});
 $('.guessDetails').click();await flush();assert($('.guessNotes h3'));$('#close').click();await $('#guideHint').onclick();assert($('.guideNotes'));$('#close').click();$('#viewer .next').click();assert.equal(w.api.game.photo,1);
 console.log('PASS',phone?'mobile':'desktop','failed notes request, retry, practice hint, return to puzzle');
 }finally{w.close()}
}
run(true).then(()=>run(false)).catch(e=>{console.error(e);process.exitCode=1});
