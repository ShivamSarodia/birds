// Merge observation evidence and visually reviewed plumages, keyed by photo ID.
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname,'../..');
const read = name => JSON.parse(fs.readFileSync(path.join(root,'data',name+'.json')));
const photos = new Map(read('fieldmark').flatMap(b => b.photos.map(([id]) => [String(id),b.id])));
const art = vm.runInNewContext(fs.readFileSync(path.join(root,'dist/fieldmark/variants.js'),'utf8')+'\nguideArt');
const records = read('fieldmark-observations');
const reviews = read('fieldmark-plumages');
const details = {};
for(const id of new Set([...Object.keys(records),...Object.keys(reviews)])){
 assert(photos.has(id),id);
 const {obs, ...tags} = records[id] || {};
 if(records[id])assert(Number.isInteger(obs)&&obs>0);
 const review = reviews[id];
 for(const [key,value] of Object.entries(review||{})){
  if(key in tags&&tags[key]!==value)throw new Error('Conflicting '+key+' on '+id);
  tags[key]=value;
 }
 assert(tags.month===undefined||(Number.isInteger(tags.month)&&tags.month>=1&&tags.month<=12));
 assert(tags.breeding===undefined||typeof tags.breeding==='boolean');
 assert(!tags.sex||['Female','Male'].includes(tags.sex));
 assert(!tags.age||['Adult','Juvenile','Eggs'].includes(tags.age));
 // Transfer dates only from an unambiguous, visually identified plumage.
 // An observation date or sex by itself cannot establish a season.
 if(review&&(review.breeding!==undefined||review.age==='Juvenile')){
  const views=(art[photos.get(id)]||[]).filter(v=>!v.view&&v.months&&
   (!tags.sex||!v.sex||tags.sex.toLowerCase()===v.sex)&&
   (review.age==='Juvenile'?v.age==='juvenile':v.breeding===review.breeding&&tags.age!=='Juvenile'));
  const range=views[0]?.months;
  // Individuals can be early or late. Keep their observed dates in that case.
  if(range&&views.every(v=>String(v.months)===String(range))&&
     (!tags.month||range.includes(tags.month)))tags.months=range;
 }
 details[id]=tags;
}
const out = path.join(root,'dist/fieldmark/photo-details.js');
const body = '// Photo ID to observed month and verified appearance tags. See scripts/photos/fieldmark.cjs.\nconst photoDetails={\n'+
 Object.entries(details).map(([id,meta])=>' '+id+':'+JSON.stringify(meta)).join(',\n')+'\n};\n';
if(process.argv.includes('--check'))assert(fs.readFileSync(out,'utf8')===body,'Stale photo metadata');
else fs.writeFileSync(out,body);
console.log('Photo coverage',Object.keys(details).length,Object.fromEntries(['sex','age','breeding','months','month'].map(k=>[k,Object.values(details).filter(d=>d[k]!==undefined).length])));
