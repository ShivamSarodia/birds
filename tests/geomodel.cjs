const fs=require('node:fs'),assert=require('node:assert/strict');
const prefix='dist/fieldmark/geo/';
const {predict,unpack}=new Function('self',fs.readFileSync(prefix+'worker.js','utf8')+'\nreturn {predict,unpack}')({});
const model=unpack(fs.readFileSync(prefix+'birdnet-4.1-ca.bin').buffer);
const [inputs,expected]=JSON.parse(fs.readFileSync('build/geo/reference.json'));
let count=0,maximum=0,total=0,flips=0;
const minimum=1/(1+9*Math.exp(-2.5*Math.log10(.0001/.003)));
const band=s=>s<minimum?0:s<=Math.fround(.10)?1:2;
for(const [i,row] of inputs.entries()){
 const scores=predict(model,...row);
 assert.equal(scores.length,expected[i].length);
 scores.forEach((s,j)=>{
  const ref=expected[i][j],error=Math.abs(s-ref);
  count++;total+=error;maximum=Math.max(maximum,error);
  flips+=band(s)!==band(ref);
 });
}
console.log({count,maximum,mean:total/count,flips});
assert(maximum<.02 && flips/count<.001);
