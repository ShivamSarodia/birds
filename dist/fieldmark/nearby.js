'use strict';
// BirdNET v4.1 scores rank seasonal encounter rates. They are not sighting probabilities.
const nearby=(()=>{
 const settingsKey='fieldmark.location.v1',cacheKey='fieldmark.scores.4.1.f0a2d36e';
 const miles=9,checkEvery=5*60*1000;
 const get=s=>document.querySelector(s);
 const dialog=get('#locationDialog'),button=get('#locationButton');
 const status=get('#geoStatus'),error=get('#geoError'),place=get('#place');
 const read=key=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 let volatile=false;
 function write(key,value){
  try{
   if(value===null)localStorage.removeItem(key);
   else localStorage.setItem(key,JSON.stringify(value));
  }catch{volatile=true}
 }
 const cached=()=>{const entries=read(cacheKey);return Array.isArray(entries)?entries:[]};
 const validPoint=p=>Number.isFinite(p?.lat)&&Number.isFinite(p?.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;
 function preference(){
  const p=read(settingsKey);
  return p?.mode==='device'||(p?.mode==='fixed'&&validPoint(p))?p:null;
 }
 // BirdNET uses 1–7, 8–14, 15–21 and 22–end of each local calendar month.
 function period(date=new Date()){
  const month=date.getMonth(),part=Math.min(3,Math.floor((date.getDate()-1)/7));
  const week=month*4+part+1;
  const last=part===3?new Date(date.getFullYear(),month+1,0).getDate():7*(part+1);
  return {week,key:date.getFullYear()+'-'+week,
   label:date.toLocaleString('en-US',{month:'long'})+' '+(part*7+1)+'–'+last};
 }
 function distance(a,b){
  const rad=Math.PI/180;
  const d=Math.sin((a.lat-b.lat)*rad/2)**2+
   Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
  return 7917.6*Math.asin(Math.min(1,Math.sqrt(d)));
 }
 const band=score=>score<.10?'unlikely':score<.29?'rare':'regular';
 const descriptions={unlikely:'Unlikely here',rare:'Rare here',regular:'Regular here'};
 const validScores=s=>s&&birds.every(b=>Number.isFinite(s[b.id])&&s[b.id]>=0&&s[b.id]<=1);
 let choice=preference(),point=null,scores=null,historyCache=cached();
 let worker=null,timeout,serial=0,busy=false,lastCheck=0,lastPeriod='',zips;
 const rate=id=>scores&&Number.isFinite(scores[id])?band(scores[id]):'';
 const description=level=>level?' · '+descriptions[level]:'';
 function profile(){
  const chip=get('.localRate');
  if(!chip)return;
  const level=rate(chip.dataset.id);
  chip.hidden=false;
  chip.dataset.rate=level;
  chip.querySelector('span').textContent=descriptions[level]||'Location';
 }
 function paint(next){
  if(scores===next)return;
  scores=next;
  for(const badge of document.querySelectorAll('.sizeBadge[data-bird-id]')){
   const level=rate(badge.dataset.birdId);
   badge.dataset.rate=level;
   badge.title=badge.title.split(' · ')[0]+description(level);
   badge.setAttribute('aria-label',badge.title);
  }
  profile();
 }
 function update(message=''){
  const current=period();
  get('#period').textContent='Size colors · '+current.label;
  get('#disableLocation').hidden=!choice&&!busy;
  button.dataset.state=busy?'busy':scores?'on':choice?'error':'off';
  const name=choice?.zip|| (choice?.mode==='device'?'Nearby':'Location');
  button.querySelector('span').textContent=busy?'Updating…':name;
  const location=choice?.zip?choice.city+' '+choice.zip:point?point.lat.toFixed(2)+', '+point.lon.toFixed(2):'';
  button.title=choice?'Location settings · '+(location||name):'Set location';
  button.setAttribute('aria-label',button.title);
  status.textContent=message||(scores?location:'Set a location to color the size badges.');
  if(volatile)status.textContent+=' Browser storage unavailable. Changes may not persist.';
  get('#useDevice').disabled=busy;
  get('#usePlace button').disabled=busy;
  profile();
 }
 function cancel(){
  ++serial;
  clearTimeout(timeout);
  worker?.terminate();
  worker=null;
  busy=false;
 }
 function select(next){
  choice=next;
  write(settingsKey,next);
  refresh(true);
 }
 function disable(){
  cancel();
  choice=point=null;
  historyCache=[];
  write(settingsKey,null);
  write(cacheKey,null);
  place.value='';
  error.textContent='';
  paint(null);
  update();
 }
 function devicePosition(){
  return new Promise((resolve,reject)=>{
   if(!navigator.geolocation)return reject(Error('Device location is unavailable. Try a ZIP code.'));
   navigator.geolocation.getCurrentPosition(({coords})=>{
    // No precise position is sent or persisted.
    resolve({lat:Math.round(coords.latitude*100)/100,lon:Math.round(coords.longitude*100)/100});
   },reason=>reject(Error(reason.code===1?'Location access is blocked. Allow it in browser settings or enter a ZIP code.':
    'Couldn’t locate you. Try again or enter a ZIP code.')),
   {enableHighAccuracy:false,maximumAge:60000,timeout:15000});
  });
 }
 function runModel(point,week){
  return new Promise((resolve,reject)=>{
   worker=new Worker('geo/worker.js?v=f0a2d36e');
   const fail=()=>reject(Error('Couldn’t load BirdNET. Check your connection and try again.'));
   timeout=setTimeout(fail,90000);
   worker.onerror=fail;
   worker.onmessage=({data})=>validScores(data.scores)?resolve(data.scores):fail();
   worker.postMessage({lat:point.lat,lon:point.lon,week});
  });
 }
 async function refresh(manual=false){
  cancel();
  const request=serial;
  if(!choice){paint(null);update();return}
  busy=true;
  error.textContent='';
  if(manual||lastPeriod!==period().key){paint(null);point=null}
  if(manual||!scores)update(choice.mode==='device'?'Finding your location…':'Checking local birds…');
  try{
   const here=choice.mode==='device'?await devicePosition():choice;
   if(request!==serial)return;
   point=here;
   lastCheck=Date.now();
   const current=period();
   lastPeriod=current.key;
   // Compare with the inference anchor, never the last GPS fix. Small steps accumulate.
   historyCache=historyCache.filter(p=>p?.period===current.key&&validPoint(p)&&validScores(p.scores));
   const hit=historyCache.find(p=>distance(p,here)<miles);
   if(hit)paint(hit.scores);
   else{
    paint(null);
    update('Loading BirdNET and estimating local birds…');
    const results=await runModel(here,current.week);
    if(request!==serial)return;
    historyCache.unshift({lat:here.lat,lon:here.lon,period:current.key,scores:results});
    historyCache.length=Math.min(historyCache.length,6);
    write(cacheKey,historyCache);
    paint(results);
   }
   if(manual&&dialog.open)dialog.close();
  }catch(err){
   if(request!==serial)return;
   paint(null);
   error.textContent=err.message;
   lastCheck=Date.now();
   lastPeriod=period().key;
  }finally{
   if(request===serial){
    clearTimeout(timeout);
    worker?.terminate();
    worker=null;
    busy=false;
    update(scores?'':'Local estimates unavailable.');
   }
  }
 }
 async function applyPlace(event){
  event.preventDefault();
  const value=place.value.trim();
  error.textContent='';
  if(busy)return;
  const request=serial;
  if(/^\d{5}$/.test(value)){
   try{
    if(!zips)zips=await (await fetch('geo/ca-zip.json')).json();
   }catch{error.textContent='Couldn’t load ZIP codes. Try coordinates.';return}
   if(request!==serial||!dialog.open||place.value.trim()!==value)return;
   const entry=zips[value];
   if(!entry){error.textContent='Enter a California ZIP code or latitude and longitude.';return}
   const [city,lat,lon]=entry;
   select({mode:'fixed',lat,lon,city,zip:value});
   return;
  }
  const pair=value.match(/^([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)$/);
  const p=pair&&{mode:'fixed',lat:Number(pair[1]),lon:Number(pair[2])};
  if(!validPoint(p)){error.textContent='Enter a California ZIP code or coordinates like 37.76, -122.43.';return}
  p.lat=Math.round(p.lat*1000)/1000;
  p.lon=Math.round(p.lon*1000)/1000;
  select(p);
 }
 function check(returned=false){
  if(!choice||busy||document.hidden)return;
  const due=Date.now()-lastCheck;
  if(lastPeriod!==period().key||(choice.mode==='device'&&due>=(returned?60000:checkEvery)))refresh();
 }
 function start(){
  document.addEventListener('click',event=>{
   if(!event.target.closest('[data-location]'))return;
   place.value=choice?.mode==='fixed'?choice.zip||choice.lat+', '+choice.lon:'';
   if(!busy)update();
   dialog.showModal();
  });
  get('#closeLocation').onclick=()=>dialog.close();
  get('#disableLocation').onclick=disable;
  get('#useDevice').onclick=()=>select({mode:'device'});
  get('#usePlace').onsubmit=applyPlace;
  document.addEventListener('visibilitychange',()=>check(true));
  window.addEventListener('pageshow',()=>check(true));
  window.addEventListener('storage',event=>{
   if(event.key===cacheKey){historyCache=cached();return}
   if(event.key!==settingsKey&&event.key!==null)return;
   choice=preference();
   historyCache=cached();
   if(!choice)disable();
   else refresh();
  });
  window.addEventListener('online',()=>{if(choice&&!busy&&!scores)refresh()});
  if(choice)refresh();
  setInterval(check,60000);
 }
 return {start,rate,description,profile};
})();
