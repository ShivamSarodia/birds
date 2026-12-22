const { JSDOM } = require('jsdom');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = f => fs.readFileSync('dist/'+f,'utf8');
const html=read('index.html');
const script=['birds.js','worldwide.js','game.js'].map(read).join('\n');
function session(t, oldState){
  const dom=new JSDOM(html,{url:'https://shivamsarodia.github.io/birds/',runScripts:'outside-only'});
  const w=dom.window;
  let now=Date.parse(t);
  w.Date=class extends Date{constructor(...args){super(...(args.length?args:[now]))} static now(){return now}};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.matchMedia=()=>({matches:false});
  w.HTMLElement.prototype.scrollIntoView=()=>{};
  const key='baybird.v1';
  if(oldState)w.localStorage.setItem(key,JSON.stringify(oldState));
  w.eval(script+'\nwindow.pickDay=d=>birdForDay(d).id;');
  return {dom,w,state:()=>JSON.parse(w.localStorage.getItem(key)),time:(t)=>{now=Date.parse(t);w.dispatchEvent(new w.Event('focus'))}};
}
const first=session('2026-12-15T23:00:00Z');
const initial=first.state();
const legacy={...initial,start:initial.daily.day-40,daily:{...initial.daily,guesses:[12345],id:12345},scores:{[initial.daily.day-1]:3},practiceStats:{...initial.practiceStats,played:22}};
const migrated=session('2026-12-16T07:59:59Z',legacy);
assert.deepEqual(migrated.state().daily,initial.daily);
assert.deepEqual(migrated.state().scores,legacy.scores);assert.equal(migrated.state().practiceStats.played,22);
const resumed=session('2026-12-16T07:59:59Z',{...initial,start:initial.daily.day,daily:{...initial.daily,hint:1,photo:2}});
assert.equal(resumed.state().daily.hint,1);assert.equal(resumed.state().daily.photo,2);
for(const t of ['2026-12-16T08:00:00Z','2026-12-16T11:59:59.999Z']){
 first.time(t);resumed.time(t);
 assert.deepEqual(first.state().daily,initial.daily);
 assert.equal(resumed.state().daily.hint,1);assert.equal(resumed.state().daily.photo,2);
}
first.time('2026-12-16T12:00:00Z');
const next=session('2026-12-16T20:00:00Z');
assert.notEqual(first.state().daily.id,initial.daily.id);assert.deepEqual(next.state().daily,first.state().daily);
for(const [date,hour] of [['2027-01-01',12],['2027-03-14',11],['2027-03-15',11],['2027-07-08',11],['2027-11-07',12],['2027-11-08',12],['2028-03-01',12]]){
 const boundary=Date.parse(date+'T'+hour+':00:00Z');
 const day=Date.parse(date)/86400000;
 for(let ms of [-6*3600000,-4*3600000,-3*3600000,-2*3600000,-3600000,-1,0,1,12*3600000]){
   first.time(new Date(boundary+ms).toISOString());
   assert.equal(first.state().daily.day,ms<0?day-1:day);
   assert.equal(first.state().daily.id,first.w.pickDay(ms<0?day-1:day));
 }
}
const fresh=session('2026-12-16T11:59:59.999Z',resumed.state());
assert.deepEqual(fresh.state().daily,resumed.state().daily);
fresh.w.document.querySelector('#practice').click();
const practice=fresh.state().practice;
fresh.time('2026-12-16T12:00:00Z');
assert.deepEqual(fresh.state().practice,practice);
fresh.w.document.querySelector('#daily').click();
assert.deepEqual(fresh.state().daily,next.state().daily);
fresh.w.close();
const sequence=Array.from({length:286},(_,i)=>first.w.pickDay(initial.daily.day+i));
assert.equal(new Set(sequence).size,286);
assert.equal(first.w.pickDay(initial.daily.day+286),sequence[0]);
console.log('PASS shared Pacific day, new and returning players, migration, scores, midnight continuity, 4 a.m. reset, practice, both clock changes and complete cycle',process.env.TZ);
for(let s of [first,migrated,resumed,next])s.w.close();
