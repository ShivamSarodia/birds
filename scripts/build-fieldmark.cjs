// Called by build.cjs with a staging directory. Fieldmark indices are stable lesson keys.
// The public game only needs dist/. The answer is never an input to a comparison.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const fieldGroups = require('./practice/field-groups.cjs');
const guide = path.resolve(__dirname, '../data/fieldmark.json');
const dist = path.resolve(__dirname, '../build/generated');
const read = file => fs.readFileSync(file, 'utf8');
const pool = vm.runInNewContext(read(path.join(dist,'birds.js'))+'\nbirds;');
// Only the species data comes from Fieldmark. Practice lessons belong to Baybird.
const source = ['const birds='+read(guide)+';',
  ...['taxon-notes.js','compare.js','groups.js'].map(file=>read(path.join(__dirname,'practice',file)))
].join('\n');
const {birds, taxonNotes, taxonLessons, differential, groupKey} = vm.runInNewContext(
  source+'\n;({birds, taxonNotes, taxonLessons, differential, groupKey})', {
    metrics:['Body mass','Bill length','Tail length','Wing length','Bill depth'],
    count:n=>n+' species'
  }
);
const guideBirds = new Map(birds.map(b=>[b.id,b]));
// Match by iNaturalist ID. Keep Baybird's family assignments for the Wrentit
// and Yellow-breasted Chat, and Fieldmark's indices for its comparison keys.
const entries = Array.from(pool,b=>{
  const guideBird = guideBirds.get(b.id);
  assert.equal(guideBird?.latin,b.latin,b.name);
  return {...guideBird, ...b};
});
function partition(list,rank){
  const parts=new Map();
  for(const b of list){
    if(!parts.has(b[rank]))parts.set(b[rank],[]);
    parts.get(b[rank]).push(b);
  }
  return parts;
}

function buildComparisons(entries,filename){
const comparisons={};
for(const [parent,child] of [['order','family'],['family','genus'],['genus','name']]){
  for(const [name,group] of partition(entries,parent)){
    const parts=partition(group,child);
    // After a reveal, every bird needs a profile, even the sole member of a genus.
    if(parts.size<2 && parent!=='genus')continue;
    const taxa=Array.from(parts,([label,members])=>{
      const id=child+':'+label;
      const notes=members.length===1?members[0].notes:taxonNotes[id];
      assert.equal(notes?.length,5,id);
      return {id,name:label,rank:child,members,notes};
    });
    const items=taxa.map(({name,members,notes})=>{
      const caption=child==='family'?(members.length===1?members[0].name:members[0].group):
        child==='genus'?members.map(b=>b.name).join(', '):members[0].latin;
      return {name,caption,notes};
    });
    if(items.length===1){
      comparisons[parent+':'+name]={items};
      continue;
    }
    const [title,tip,rows]=child==='name'?groupKey(group):differential(taxa);
    // Some opening lessons single out two examples in a much larger group.
    // Label these so the learner doesn't take them for the final two choices.
    const example=items.length>2 && taxonLessons.some(lesson=>lesson[3]===tip);
    comparisons[parent+':'+name]={
      groups:fieldGroups(parent+':'+name,items,filename==='emeryville-guide.json'),
      title,tip,example:example||undefined,rows:title==='First clues'?undefined:rows,items
    };
  }
}
fs.writeFileSync(path.join(dist,filename),JSON.stringify(comparisons,null,1)+'\n');
console.log('Generated',Object.keys(comparisons).length,'comparisons for',entries.length,'birds');
}
buildComparisons(entries,'fieldmark.json');

// Keep local additions separate so they cannot change the Daily rotation.
const {species,totals}=require('./emeryville.json');
const reports=Object.fromEntries(species.map(([id,,nearLow,all])=>[id,[nearLow,all]]));
const ids=species.map(([id])=>id).sort((a,b)=>a-b);
const statewide=new Map(entries.map(b=>[b.id,b]));
const local=ids.map(id=>statewide.get(id)||guideBirds.get(id)).sort((a,b)=>a.i-b.i);
assert.equal(new Set(ids).size,local.length);
const extras=local.filter(b=>!statewide.has(b.id)).map(({id,name,latin,order,family,genus,group,other,photos})=>
  ({id,name,latin,order,family,genus,group,other,photos}));
fs.writeFileSync(path.join(dist,'emeryville.js'),
  '// Generated from scripts/emeryville.json and Fieldmark.\n'+
  'const emeryvilleIds=new Set('+JSON.stringify(ids)+');\n'+
  'const emeryvilleReports='+JSON.stringify({nearLow:totals.nearLow,all:totals.all,reports})+';\n'+
  'const emeryvilleExtras='+JSON.stringify(extras)+';\n');
buildComparisons(local,'emeryville-guide.json');
