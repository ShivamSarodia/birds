const {JSDOM}=require('jsdom'),assert=require('node:assert/strict'),fs=require('fs');
const read=f=>fs.readFileSync('dist/'+f.split('?')[0],'utf8');
const key='baybird.v1';
async function run(phone){
 const start=saved=>{
  const w=new JSDOM(read('index.html'),{runScripts:'outside-only',url:'https://shivamsarodia.github.io/birds/'}).window;
  w.matchMedia=()=>({matches:phone});w.HTMLElement.prototype.scrollIntoView=()=>{};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.fetch=async path=>({ok:true,json:async()=>JSON.parse(read(path))});
  if(saved)w.localStorage.setItem(key,JSON.stringify(saved));
  w.eval([...w.document.scripts].map(e=>read(e.getAttribute('src'))).join('\n')+'\nwindow.listBirds=birds;');
  return w;
 };
 let w=start();
 const state=()=>JSON.parse(w.localStorage.getItem(key)), $=s=>w.document.querySelector(s);
 const verify=()=>{
  assert(!$('#hint')&&!$('#hintBox'));
  assert.deepEqual([...w.document.querySelectorAll('.clues button:not([hidden])')].map(el=>el.id),['map']);
  $('#guideHint').click();assert(!$('dialog').open);
 };
 try{
  verify();
  const initial=state(),ds=w.listBirds,find=name=>ds.find(b=>b.name===name).id;
  initial.daily.guesses=[ds.find(b=>b.id!==initial.daily.id).id];initial.daily.hint=3;initial.daily.photo=2;
  initial.practice={id:find("Hutton's Vireo"),guesses:[find("Bell's Vireo")],photo:0};
  w.close();w=start(initial);
  verify();assert.deepEqual(state().daily,initial.daily);assert.equal($('#attempt').textContent,'Guess 2 of 6');
  assert(!w.document.body.textContent.includes('Family group:'));
  $('#practice').click();assert(!$('#guideHint').hidden);
  await $('#guideHint').onclick();assert.equal($('.guideNotes article h3').textContent,"Bell's Vireo");
  $('#close').click();$('#daily').click();verify();assert.deepEqual(state().daily,initial.daily);
  console.log('PASS',phone?'mobile':'desktop','Daily only shows map, saved guesses and photo preserved, Practice guide opens, no hints after mode change');
 }finally{w.close()}
}
run(true).then(()=>run(false)).catch(e=>{console.error(e);process.exitCode=1});
