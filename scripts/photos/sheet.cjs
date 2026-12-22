// Generate a contact sheet for one species, including the currently rejected photos.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const id = Number(process.argv[2]);
const matches = row => row.id===id;
const review = require('../../data/photo-review.json').find(matches);
if (!review) throw Error('Supply an iNaturalist ID from data/maps/roster.json');
const base = require('../../data/california.json').find(b=>matches(b)&&b.observations>=1000&&!b.status.includes('*')&&b.status!=='- E')
  || require('../../data/fieldmark.json').find(matches);
const extra = new Map(require('../../data/photo-bank.json')).get(id);
const out = path.join(root, 'build/photos', String(id));
fs.mkdirSync(out, {recursive:true});
const candidates = path.join(out, 'candidates.json');
const pending = fs.existsSync(candidates)?JSON.parse(fs.readFileSync(candidates,'utf8')):[];
const escape = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const title = escape(review.name);
const cards = base.photos.concat(extra,pending).map(([photo,author,license,url],i)=>{
  const local = fs.existsSync(path.join(out,String(photo)));
  const src = local?String(photo):url?.replace('/large.','/small.')||'../../../dist/photos/'+photo+'.webp';
  const status = i>=base.photos.length+extra.length?'candidate':
    ['reject','withhold','variation'].find(key=>review[key].includes(photo))||'standard';
  return '<figure><img loading="lazy" src="'+escape(src)+'" alt="'+photo+'"><figcaption>'+
    '<b>'+status+'</b> · '+photo+'<br>'+escape(author)+' · '+escape(license)+'</figcaption></figure>';
});
fs.writeFileSync(path.join(out,'index.html'),'<!doctype html><meta charset="utf-8"><title>'+title+
  '</title><style>body{font:16px system-ui}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr))}figure{margin:12px}img{width:100%;height:230px;object-fit:contain;background:#eee}</style><h1>'+
  title+'</h1><main>'+cards.join('')+'</main>');
console.log(path.join(out,'index.html'));
