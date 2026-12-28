'use strict';
// Fieldmark's single-location implementation of BirdNET Geomodel v4.1.
// Adapted from birdnet-team/geomodel (MIT, see LICENSE). The model is
// separately licensed under Apache 2.0. See scripts/build-geomodel.py.
const digest='f0a2d36ee776a9533f1a715d314d1c2a1e4c9c77847336c9fb38c4629c3809b4';
const modelURL='birdnet-4.1-ca.bin?v='+digest.slice(0,12);
async function valid(data){
 const hash=await crypto.subtle.digest('SHA-256',data);
 return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')===digest;
}
async function loadModel(){
 let cache;
 try{
  cache=await caches.open('fieldmark-geomodel');
  const hit=await cache.match(modelURL);
  if(hit){
   const data=await hit.arrayBuffer();
   if(await valid(data))return data;
   await cache.delete(modelURL);
  }
 }catch{/* Private browsing may disable Cache Storage. */}
 const response=await fetch(modelURL);
 if(!response.ok)throw Error('Model download failed');
 const data=await response.arrayBuffer();
 if(!await valid(data))throw Error('Invalid model');
 if(cache)try{
  await cache.put(modelURL,new Response(data));
  for(const key of await cache.keys())if(key.url!==new URL(modelURL,self.location).href)await cache.delete(key);
 }catch{/* Inference still works when storage is full. */}
 return data;
}

function unpack(data){
 const length=new DataView(data).getUint32(0,true);
 const {ids,params}=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,length)));
 // Decode half precision weights on browsers without Float16Array.
 const table=new Float32Array(65536);
 for(let i=0;i<table.length;i++){
  const exp=(i>>10)&31, fraction=i&1023;
  table[i]=(i>>15?-1:1)*(exp?(1024+fraction)*2**(exp-25):fraction*2**-24);
 }
 const weights={};
 for(const [name,[start,n,half]] of Object.entries(params)){
  const offset=4+length+start;
  if(!half){weights[name]=new Float32Array(data,offset,n);continue}
  const values=new Uint16Array(data,offset,n),matrix=new Float32Array(n);
  for(let j=0;j<n;j++)matrix[j]=table[values[j]];
  weights[name]=matrix;
 }
 return {ids,weights};
}

// Exact GELU formula with the Abramowitz–Stegun 7.1.26 erf approximation.
function gelu(x){
 const a=Math.abs(x)/Math.SQRT2,t=1/(1+.3275911*a);
 const tail=t*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429))))*Math.exp(-a*a);
 return .5*x*(x<0?tail:2-tail);
}

function predict({weights:w},lat,lon,week){
 function linear(key,x){
  const matrix=w[key+'.weight'],bias=w[key+'.bias'];
  const out=new Float32Array(bias.length);
  for(let i=0,j=0;i<out.length;i++){
   let sum=bias[i];
   for(let k=0;k<x.length;k++)sum+=matrix[j++]*x[k];
   out[i]=sum;
  }
  return out;
 }
 function norm(key,x){
  const scale=w[key+'.weight'],bias=w[key+'.bias'];
  let mean=0,variance=0;
  for(const v of x)mean+=v;
  mean/=x.length;
  for(const v of x)variance+=(v-mean)**2;
  const divisor=Math.sqrt(variance/x.length+1e-4);
  return x.map((v,i)=>(v-mean)/divisor*scale[i]+bias[i]);
 }
 function block(key,x){
  const first=linear(key+'.2',norm(key+'.0',x).map(gelu));
  const second=linear(key+'.6',norm(key+'.3',first).map(gelu));
  return second.map((v,i)=>v+x[i]);
 }
 function encode(angle,harmonics){
  const phase=harmonics.map(h=>angle*h);
  return [...phase.map(Math.sin),...phase.map(Math.cos)];
 }
 const coords=w['encoder.lat_enc.harmonics'];
 const time=encode((week-1)*Math.PI/24,w['encoder.week_enc.harmonics']);
 let x=linear('encoder.input_proj',[...encode(lat*Math.PI/180,coords),...encode(lon*Math.PI/180,coords)]);
 for(let i=0;i<4;i++){
  const film='encoder.film_generators.'+i;
  const factors=linear(film+'.2',linear(film+'.0',time).map(gelu));
  const residual=block('encoder.blocks.'+i+'.block',x);
  x=residual.map((v,j)=>v*(1+Math.tanh(factors[j]))+factors[j+x.length]);
 }
 x=norm('encoder.norm',x);
 for(let i=0;i<2;i++)x=block('species_head.blocks.'+i+'.block',x);
 x=linear('species_head.head.1',norm('species_head.head.0',x)).map(gelu);
 const logits=linear('species_head.head.3',x);
 return logits.map((value,i)=>{
  const adjusted=w.curve_offset_species[i]-1.0857362*Math.log1p(Math.exp(-value));
  return 1/(1+Math.exp(-Math.max(w.floor_logit[i],Math.min(w.cap_logit[i],adjusted))));
 });
}
self.onmessage=async ({data:{lat,lon,week}})=>{
 try{
  const model=unpack(await loadModel());
  const outputs=predict(model,lat,lon,week),scores={};
  // Fieldmark groups Arctic and Kamchatka Leaf Warblers in one entry.
  model.ids.forEach((id,i)=>{scores[id]=Math.max(scores[id]||0,outputs[i])});
  self.postMessage({scores});
 }catch(error){self.postMessage({error:error.message})}
};
