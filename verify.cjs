// Run from the site checkout after applying the patch, or pass its path.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(process.argv[2]||'.','dist');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const game=read('game.js');
const deal=game.slice(game.indexOf('const clueCount='),game.indexOf('function newGame('));
const api=vm.runInNewContext([
  ...['birds.js','emeryville.js','photo-bank.js','photo-review.js'].map(read),
  'const roster=birds.concat(emeryvilleExtras),state={},launchDay=20802;',
  deal,
  '({roster,photoReview,photoPool,referencePhotos,dailyPhotos,practicePhotos})'
].join('\n'),{},{timeout:5000});
const verify=(api)=>{
const {roster,photoReview,photoPool,referencePhotos,dailyPhotos,practicePhotos}=api;
const assert=(ok,msg)=>{if(!ok)throw new Error(msg)};
let tagged=0,marked=0,total=0,removed=0;
const hist={};
for(const b of roster){
 const {variation=[],exclude=[]}=photoReview[b.id]||{};
 const pool=photoPool(b), ids=new Set(pool.map(p=>p[0]));
 assert(ids.size>=4&&pool.length===ids.size,b.name);
 hist[pool.length]=(hist[pool.length]||0)+1;
 total+=pool.length;removed+=exclude.length;
 tagged+=Number(variation.length>0);marked+=variation.length;
 for(const id of exclude)assert(!ids.has(id),'Excluded photo '+id);
 const check=draw=>{
  assert(draw.length===4&&new Set(draw).size===4&&draw.every(id=>ids.has(id)),b.name+' invalid clues');
  assert(draw.filter(id=>variation.includes(id)).length>=Math.min(2,variation.length),b.name+' missing variation');
 };
 check(referencePhotos(b).map(p=>p[0]));
 const d=new Set(),p=new Set();
 for(let n=0;n<15;n++){
   const day=20802+n*286;
   const dp=dailyPhotos(b,day),pp=practicePhotos(b);
   assert(dp.join()===dailyPhotos(b,day).join(),'Daily disagreement');
   check(dp);check(pp);
   dp.forEach(x=>d.add(x));pp.forEach(x=>p.add(x));
 }
 assert(p.size===ids.size&&d.size===ids.size,b.name+' unreachable photos');
}
assert(roster.length===290&&tagged===93&&marked===169&&removed===1003&&total===2469,'Review counts differ');
return {total,removed,tagged,marked,hist};
};
console.log(verify(api));
