'use strict';
// BirdNET v4.1 scores rank seasonal encounter rates. They are not sighting probabilities.
const nearby=(()=>{
 const settingsKey='fieldmark.location.v1',cacheKey='fieldmark.scores.4.1.f0a2d36e';
 const miles=9,checkEvery=5*60*1000;
 const get=s=>document.querySelector(s);
 const button=get('#locationButton');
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
 function period(p=choice){
  const date=p?.mode==='fixed'&&p.date?new Date(p.date+'T12:00:00'):new Date();
  const month=date.getMonth(),part=Math.min(3,Math.floor((date.getDate()-1)/7));
  const week=month*4+part+1;
  const last=part===3?new Date(date.getFullYear(),month+1,0).getDate():7*(part+1);
  return {month:month+1,week,key:date.getFullYear()+'-'+week,
   label:date.toLocaleString('en-US',{month:'long'})+' '+(part*7+1)+'–'+last};
 }
 function distance(a,b){
  const rad=Math.PI/180;
  const d=Math.sin((a.lat-b.lat)*rad/2)**2+
   Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
  return 7917.6*Math.asin(Math.min(1,Math.sqrt(d)));
 }
 // BirdNET v4.1 rate-to-score curve. Anchor score 0.1 at 0.3% of checklists.
 const minimum=1/(1+9*Math.exp(-2.5*Math.log10(.0001/.003)));
 const includes=id=>!choice||!!scores&&scores[id]>=minimum;
 const band=percent=>percent<1?'red':percent<5?'yellow':'green';
 const descriptions={red:'Under 1%',yellow:'1% to under 5%',green:'5% or more'};
 const validScores=s=>s&&birds.every(b=>Number.isFinite(s[b.id])&&s[b.id]>=0&&s[b.id]<=1);
 let choice=preference(),point=null,scores=null,historyCache=cached();
 let changed,back,applying=false,month=null;
 let worker=null,timeout,serial=0,busy=false,lastCheck=0,lastPeriod='',zips;
 // Invert the published BirdNET 4.1 score curve to recover estimated
 // checklist frequency. A score itself is not a percentage.
 const percentForScore=score=>Math.min(100,.3*10**(Math.log(9*score/(1-score))/2.5));
 const rate=id=>scores&&Number.isFinite(scores[id])?band(percentForScore(scores[id])):'';
 const description=level=>level?' · '+descriptions[level]+' of local checklists':'';
 function frequency(id){
  if(!scores)return null;
  return {percent:percentForScore(scores[id]),place:choice.zip||locationLabel(),period:period().label};
 }
 function paint(next){
  const previous=scores;
  scores=next;
  month=scores?period().month:null;
  update();
  if(previous!==scores||!scores)changed();
 }
 function locationLabel(){
  if(choice?.zip)return choice.city+', CA '+choice.zip;
  return point?point.lat.toFixed(2)+', '+point.lon.toFixed(2):'';
 }
 function update(message=''){
  const fixed=choice?.mode==='fixed',live=choice?.mode==='device';
  const name=live?'Here & now':fixed?choice.zip||'Custom':'Settings';
  const location=locationLabel()||name;
  button.dataset.state=busy?'busy':scores?'on':choice?'error':'off';
  button.querySelector('span').textContent=busy?'Updating…':name;
  button.title=choice?'Settings · '+location+' · '+period().label:'Settings';
  button.setAttribute('aria-label',button.title);
  status.textContent=message||(scores?location+' · '+period().label:choice?'Local estimates unavailable.':'');
  if(volatile)status.textContent+=' Browser storage unavailable. Changes may not persist.';
  get('#allCalifornia').setAttribute('aria-pressed',String(!choice));
  get('#useDevice').setAttribute('aria-pressed',String(live));
  get('#usePlace').classList.toggle('active',fixed);
  get('#useDevice').disabled=get('#usePlace button').disabled=busy;
 }
 function openSettings(){
  const now=new Date(),pad=n=>String(n).padStart(2,'0');
  const fixed=choice?.mode==='fixed'?choice:null;
  place.value=fixed?fixed.zip||fixed.lat+', '+fixed.lon:'';
  get('#placeDate').value=fixed?.date||[now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
  get('#placeTime').value=fixed?.time||pad(now.getHours())+':'+pad(now.getMinutes());
  if(!busy)update();
 }
 function leaveSettings(){
  if(applying){cancel();update()}
  if(!choice||scores)error.textContent='';
 }
 function cancel(){
  ++serial;
  clearTimeout(timeout);
  worker?.terminate();
  worker=null;
  busy=applying=false;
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
 async function refresh(next=choice,manual=false){
  cancel();
  const request=serial;
  busy=true;
  applying=manual;
  error.textContent='';
  if(manual||!scores)update(next.mode==='device'?'Finding your location…':'Checking local birds…');
  let result;
  try{
   const here=next.mode==='device'?await devicePosition():next;
   if(request!==serial)return;
   const current=period(next);
   // Compare with the inference anchor, never the last GPS fix. Small steps accumulate.
   historyCache=historyCache.filter(p=>validPoint(p)&&validScores(p.scores));
   const hit=historyCache.find(p=>p.period===current.key&&distance(p,here)<miles);
   if(hit)result=hit.scores;
   else{
    update('Loading BirdNET and estimating local birds…');
    result=await runModel(here,current.week);
    if(request!==serial)return;
    historyCache.unshift({lat:here.lat,lon:here.lon,period:current.key,scores:result});
    historyCache.length=Math.min(historyCache.length,6);
    write(cacheKey,historyCache);
   }
   // Commit the setting only once we have usable results.
   choice=next;
   point=here;
   if(manual)write(settingsKey,choice);
  }catch(err){
   if(request!==serial)return;
   error.textContent=err.message;
  }finally{
   if(request===serial){
    clearTimeout(timeout);
    worker?.terminate();
    worker=null;
    busy=applying=false;
   }
  }
  lastCheck=Date.now();
  lastPeriod=period().key;
  if(result){
   paint(result);
   if(manual)back();
  }else if(manual)update();
  else paint(null);
 }
 async function applyPlace(event){
  event.preventDefault();
  const value=place.value.trim();
  error.textContent='';
  if(busy)return;
  const request=serial;
  const select=p=>refresh({...p,date:get('#placeDate').value,time:get('#placeTime').value},true);
  if(/^\d{5}$/.test(value)){
   try{
    if(!zips)zips=await (await fetch('geo/ca-zip.json')).json();
   }catch{error.textContent='Couldn’t load ZIP codes. Try coordinates.';return}
   if(request!==serial||get('#settings').hidden||busy||place.value.trim()!==value)return;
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
 function start(onChange,onBack){
  changed=()=>{}; // A cached fixed location can resolve before the initial route renders.
  back=onBack;
  get('#allCalifornia').onclick=()=>{disable();back()};
  get('#useDevice').onclick=()=>refresh({mode:'device'},true);
  get('#usePlace').onsubmit=applyPlace;
  document.addEventListener('visibilitychange',()=>check(true));
  window.addEventListener('pageshow',()=>check(true));
  window.addEventListener('storage',event=>{
   if(event.key===cacheKey){historyCache=cached();return}
   if(event.key!==settingsKey&&event.key!==null)return;
   choice=preference();
   historyCache=cached();
   cancel();
   point=null;
   paint(null);
   if(!get('#settings').hidden)openSettings();
   if(choice)refresh();
  });
  window.addEventListener('online',()=>{if(choice&&!busy&&!scores)refresh()});
  if(choice)refresh();else update();
  changed=onChange;
  setInterval(check,60000);
 }
 return {start,openSettings,leaveSettings,includes,rate,description,frequency,band,
  get activeLocation(){return choice&&scores?locationLabel():''},
  get month(){return month},get unavailable(){return !!choice&&!scores},get busy(){return busy}};
})();
