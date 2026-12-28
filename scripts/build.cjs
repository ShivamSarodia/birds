// Offline rebuild. Always stage output so editing a generator can't publish a change.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'build/generated');
fs.mkdirSync(out, {recursive:true});
const input = name => require(path.join(root, 'data', name + '.json'));
const write = (file, body) => fs.writeFileSync(path.join(out, file), body);
const read = file => fs.readFileSync(path.join(out, file), 'utf8');

// Keep CBRC order. The Daily schedule steps through this array by 73.
const california = input('california')
  .filter(b => b.observations >= 1000 && !b.status.includes('*') && b.status !== '- E')
  .map(({status,queryName,...b}) => b);
assert.equal(new Set(california.map(b=>b.id)).size, 286, 'Review the Daily schedule if changing membership');
assert.equal(california.length, 286);
write('birds.js', 'const birds=[\n' + california.map(b=>JSON.stringify(b)).join(',\n') + '\n];\n');

// The last eligibility rule is only for sites with at least 40 checklists.
const {species,totals} = require('./emeryville.json');
const selected = input('emeryville-counts').filter(r=>
  r.all / totals.all >= .01 || r.nearLow / totals.nearLow >= .01 ||
  r.nearLowerLow / totals.nearLowerLow >= .01 ||
  r.sites.some((n,i)=>totals.sites[i]>=40 && n>=2 && n/totals.sites[i]>=.01)
).map(r=>[r.id,r.name,r.nearLow,r.all,r.nearLowerLow,Math.max(...r.sites)]);
assert.deepEqual(selected, species, 'Emeryville membership differs from scripts/emeryville.json');
require('./build-fieldmark.cjs');

const extras = vm.runInNewContext(read('emeryville.js')+'\nemeryvilleExtras;');
const roster = california.concat(extras);
const bank = new Map(input('photo-bank'));
const marks = new Map(input('photo-review').map(r=>[r.id,r]));
assert.equal(bank.size, roster.length);
assert.equal(marks.size, roster.length);
assert.deepEqual(roster.map(({id,name})=>({id,name})),input('maps/roster'),
  'Range grid indices must follow the original species order');
const parts = [], rows = [], seen = new Set();
for (const [i,b] of roster.entries()) {
  const extra = bank.get(b.id), review = marks.get(b.id);
  assert.equal(review.name,b.name);
  assert.equal(b.photos.length,4);
  const photos = b.photos.concat(extra);
  assert(photos.length<=12,b.name+' needs more review columns');
  for (const [id,author,license,url] of photos) {
    assert(id && author && license && !seen.has(id), 'Duplicate or incomplete photo '+id);
    seen.add(id);
    if (url) assert(url.startsWith('https://inaturalist-open-data.s3.amazonaws.com/photos/'+id+'/'),url);
    else assert(fs.existsSync(path.join(root,'dist/photos',id+'.webp')), 'Missing photo '+id);
  }
  const decisions = [review.reject,review.withhold,review.variation];
  const all = decisions.flat();
  assert.equal(all.length,new Set(all).size,b.name+' conflicting photo decisions');
  assert(photos.length-review.reject.length-review.withhold.length>=4,b.name+' needs four clues');
  // Store edits by ID and derive the column codes required by the deployed client.
  const codes = decisions.map(list=>list.map(id=>{
    const n = photos.findIndex(p=>p[0]===id);
    assert(n>=0, b.name+' references missing photo '+id);
    return String.fromCharCode(65+n);
  }).sort().join(''));
  rows.push("    ["+i+",'"+codes.join("','")+"'],");
  parts.push('"'+b.id+'":'+JSON.stringify(extra));
}
write('photo-bank.js','// Additional licensed iNaturalist photos by taxon ID. The original four stay in the checklist.\nconst extraPhotos={'+parts.join(',\n')+'};\n');
const template = fs.readFileSync(path.join(__dirname,'photos/review.template.js'),'utf8');
write('photo-review.js',template.replace('// INSERT REVIEW ROWS',rows.join('\n')));
// The guide and Practice lessons share the same notes and stable checklist indices.
const guide = input('fieldmark');
assert.equal(guide.length,696);
const guideIds = new Set(guide.map(b=>b.id));
assert.equal(guideIds.size,guide.length);
for (const bird of roster) assert(guideIds.has(bird.id),bird.name+' missing in Fieldmark');
for (const [i,b] of guide.entries()) {
  assert.equal(b.i,i,b.name);
  assert.equal(b.notes.length,5,b.name);
  assert.equal(b.photos.length,4,b.name);
  for (const [id,author,license,url] of b.photos) {
    assert(id && author && license,'Missing photo metadata for '+b.name);
    if (url) assert(url.startsWith('https://inaturalist-open-data.s3.amazonaws.com/photos/'+id+'/'),url);
    else assert(fs.existsSync(path.join(root,'dist/photos',id+'.webp')),b.name+' missing local photo '+id);
  }
}
fs.mkdirSync(path.join(out,'fieldmark'),{recursive:true});
write('fieldmark/birds.js','const birds=[\n'+guide.map(b=>JSON.stringify(b)).join(',\n')+'\n];\n');
const files=['fieldmark/birds.js','birds.js','emeryville.js','fieldmark.json','emeryville-guide.json','photo-bank.js','photo-review.js'];
const changed = files.filter(file=>read(file)!==fs.readFileSync(path.join(root,'dist',file),'utf8'));
console.log('Staged',files.length,'files in build/generated for',roster.length,'species and',seen.size,'photos.');
if (changed.length) {
  console.log('Differences from dist:',changed.join(', '));
  if (process.argv.includes('--check')) process.exitCode=1;
} else console.log('All generated files match dist.');
