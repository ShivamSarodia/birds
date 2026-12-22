'use strict';
// Run from the repository root with node tests/rounds.cjs.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync('dist/' + name, 'utf8');
const data = ['birds.js','emeryville.js','photo-bank.js','photo-review.js'].map(read).join('\n');
const game = read('game.js');
const logic = game.slice(game.indexOf('const byId ='),game.indexOf('let mode, game,'));
function session(saved, time) {
  const storage = {
    saved,
    getItem(key) { assert.equal(key,'baybird.v1'); return this.saved },
    setItem(key,value) { assert.equal(key,'baybird.v1'); this.saved=value }
  };
  const context = { localStorage:storage,
    Date:class extends Date {constructor(...args){ super(...(args.length ? args : [time])) }}
  };
  return vm.runInNewContext([data,
    'function $(){} function californiaInfo(){} function shoreInfo(){} function changeMode(){save()}',
    logic,
    '({state,collections,dayNumber,birdForDay,daily,nextPractice,roundPhotos,photoPool,localStorage})'
  ].join('\n'),context,{timeout:4000});
}

const launch = Date.UTC(2026,11,15)/86400000;
const base = session(null,launch*86400000);
const [california,shore] = base.collections;
assert.equal(california.pool.length,286);
assert.equal(shore.pool.length,117);
const first = california.pool.findIndex(b=>b.latin==='Piranga ludoviciana');
const roster = new Map([...california.catalog,...shore.catalog]);
assert.equal(roster.size,290);
for(let i=0;i<2860;i++){
  assert.equal(base.birdForDay(launch+i).id,california.pool[(first+i*73)%286].id);
}
for(const iso of ['2027-03-14T11:00Z','2027-07-04T11:00Z','2027-11-07T12:00Z','2027-12-22T12:00Z']){
  const t=Date.parse(iso);
  assert.equal(session(null,t-1).dayNumber()+1,session(null,t).dayNumber());
}

for(const b of roster.values()){
  assert(fs.existsSync('dist/seasonal/'+b.id+'.svg'),b.name);
  const pool=base.photoPool(b);
  for(const [id,,,url] of pool){
    if(!url)assert(fs.existsSync('dist/photos/'+id+'.webp'),b.name);
  }
  const good=new Set(pool.map(p=>p[0]));
  const original=b.photos.map(p=>p[0]);
  for(const ids of [original,[original[0],-1,original[2],-2],undefined]){
    const round={id:b.id,photo:2,photoIds:ids,guesses:[123]};
    base.roundPhotos(b,round);
    const result=round.photoIds;
    assert.equal(new Set(result).size,4);
    assert(result.every(id=>good.has(id)));
    (ids||original).forEach((id,i)=>{if(good.has(id))assert.equal(id,result[i])});
    assert.equal(round.photo,2);
    assert.deepEqual(round.guesses,[123]);
    base.roundPhotos(b,round);
    assert.equal(round.photoIds.join(),result.join());
  }
}
for(const inShore of [false,true]){
  const offset=california.pool.findIndex((_,i)=>shore.catalog.has(base.birdForDay(launch+i).id)===inShore);
  const time=(launch+offset+.75)*86400000;
  let app=session(null,time);
  const today=app.daily().id;
  const seen=[new Set(),new Set()],cycles=[0,0],last=[];
  for(let n=0;cycles.some(c=>c<3);n++){
    const i=n%2;
    if(cycles[i]===3)continue;
    const {slot,catalog}=app.collections[i];
    const other=app.collections[1-i].slot;
    const before=JSON.stringify(app.state.practiceSeen?.[other]);
    app.state.practiceCollection=slot;
    app.nextPractice();
    const id=app.state[slot].id;
    assert.equal(JSON.stringify(app.state.practiceSeen[other]),before);
    assert(catalog.has(id)&&id!==today&&id!==last[i]&&!seen[i].has(id));
    seen[i].add(id);
    last[i]=id;
    if(seen[i].size===catalog.size-Number(catalog.has(today))){
      for(const key of catalog.keys())if(key!==today)assert(seen[i].has(key));
      seen[i].clear();
      cycles[i]++;
    }
    if(n%83===0)app=session(app.localStorage.saved,time);
  }
}
console.log('Passed Daily schedule, Pacific resets, asset checks, saved clues and six cycles per collection with reloads.');
