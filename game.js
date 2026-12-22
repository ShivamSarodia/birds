'use strict';
const $ = selector => document.querySelector(selector);
const paths = {
  check:'M4 12l5 5L20 6',
  book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
  calendar: 'M7 2v4m10-4v4M4 10h16M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Z M8 14h.1M12 14h.1M16 14h.1M8 17h.1M12 17h.1',
  shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3.5M14 9c1-2 3-3 4-3h3m-3-3 3 3-3 3',
  chart:'M4 19V9h4v10zm6 0V4h4v15zm6 0v-7h4v7z',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.2c-1.4 1.2-2 1.2-2 2.8m0 3h.01',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
  camera:'M3 7h4l2-3h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  expand:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5',
  map:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  close:'M6 6l12 12M18 6 6 18', arrow:'M4 12h16m-6-6 6 6-6 6',
  skip:'M5 5v14l11-7zM19 5v14',
  share:'M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const escapeText = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const input = $('#bird'), choices = $('#choices'), dialog = $('dialog'), content = $('#content');
const byId = new Map(birds.map(b=>[b.id,b]));
const localBirds = typeof emeryvilleExtras==='undefined' ? [] :
  [...birds,...emeryvilleExtras].filter(b=>emeryvilleIds.has(b.id));
// Each collection owns a persistent round slot, search pool and comparison guide.
const statewide={slot:'practice',label:'All of California',pool:birds,catalog:byId,
  guide:'fieldmark.json?v=4',about:californiaInfo,share:'Practice'};
const collections=[statewide];
if(localBirds.length)collections.push({
  slot:'shorePractice',label:'Emeryville at low tide',pool:localBirds,
  catalog:new Map(localBirds.map(b=>[b.id,b])),guide:'emeryville-guide.json?v=4',
  about:shoreInfo,share:'Emeryville practice'
});
const area=$('#area'),collectionMenu=$('#collectionMenu'),collectionPicker=$('#collectionPicker');
const pacificClock = new Intl.DateTimeFormat('en-US',{
  timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric',
  hour:'2-digit',hourCycle:'h23'
});
function dayNumber(){
  // Compare the Pacific wall clock so both daylight saving transitions reset at 4 a.m.
  const parts=Object.fromEntries(pacificClock.formatToParts(new Date()).map(p=>[p.type,p.value]));
  const day=Number(parts.day)-(Number(parts.hour)<4?1:0);
  return Date.UTC(Number(parts.year),Number(parts.month)-1,day)/86400000;
}
const dayLabel = d => new Date(d*86400000).toLocaleDateString('en-US',{dateStyle:'long',timeZone:'UTC'});
const key = 'baybird.v1';
let state, persistent = true;
try { state = JSON.parse(localStorage.getItem(key)); } catch { persistent = false; }
state ??= {scores:{},practiceStats:{played:0,won:0,distribution:[0,0,0,0,0,0]}};
function save(){
  try {localStorage.setItem(key,JSON.stringify(state));} catch {persistent=false;}
}
// Keep scores when migrating older sessions to the state checklist.
function upgradeGames(){
  const renames={144455:236942,144491:512290};
  const current=id=>renames[id]??id;
  state.practiceCollection??=state.shoreMode?'shorePractice':'practice';
  delete state.shoreMode;
  for(const {slot,catalog} of [{slot:'daily',catalog:byId},...collections]){
    const round=state[slot];
    if(!round)continue;
    round.id=current(round.id);
    if(!catalog.has(round.id)){
      delete state[slot];
      continue;
    }
    round.guesses=round.guesses.map(current).filter(id=>catalog.has(id));
  }
}
upgradeGames();
// Anchor the shared calendar to launch day, keeping that day's puzzle intact.
// Both dates are Pacific calendar labels encoded as UTC days, independent of DST.
const launchDay = Date.UTC(2026,11,15)/86400000;
const first = birds.findIndex(b=>b.latin==='Piranga ludoviciana');
function birdForDay(day){
  // Step 73 is coprime to 286, so each species appears once in the cycle.
  const index = first+(day-launchDay)*73;
  return birds[((index%birds.length)+birds.length)%birds.length];
}
const clueCount=4;
const reviewFor=b=>typeof photoReview==='undefined'?undefined:photoReview[b.id];
function photoPool(b){
  const all=b.photos.concat(typeof extraPhotos==='undefined'?[]:extraPhotos[b.id]||[]);
  const keep=all.filter(p=>!reviewFor(b)?.exclude.includes(p[0]));
  return keep.length>=clueCount?keep:b.photos;
}
function shuffle(ids,random){
  for(let i=ids.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [ids[i],ids[j]]=[ids[j],ids[i]];
  }
  return ids;
}
// Draw from separate groups so a single contrasting view can make the set
// even if most available photos show the same conspicuous adult plumage.
function dealPhotos(b,draw,random){
  const variation=reviewFor(b)?.variation||[];
  const usual=[],other=[];
  for(const [id] of photoPool(b))(variation.includes(id)?other:usual).push(id);
  const n=Math.max(clueCount-usual.length,Math.min(2,other.length));
  const picks=draw(usual,clueCount-n,'usual').concat(draw(other,n,'other'));
  return random?shuffle(picks,random):picks;
}
function referencePhotos(b){
  const pool=photoPool(b);
  return dealPhotos(b,(ids,n)=>ids.slice(0,n)).map(id=>pool.find(p=>p[0]===id));
}
function dailyPhotos(b,day){
  // Stable per-species shuffles. Rotate through each group independently on
  // return visits, including groups whose size does not divide evenly.
  const visit=Math.floor((day-launchDay)/birds.length);
  let seed=b.id;
  const random=()=>{
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/4294967296;
  };
  const picks=dealPhotos(b,(ids,n)=>{
    shuffle(ids,random);
    return Array.from({length:n},(_,i)=>ids[((visit*n+i)%ids.length+ids.length)%ids.length]);
  });
  seed+=visit*1000003;
  return shuffle(picks,random);
}
function practicePhotos(b){
  // Keep an independent queue for each plumage group across both collections.
  const bags=state.photoBags??={};
  const previous=bags[b.id]||{};
  const next={};
  const picks=dealPhotos(b,(ids,n,group)=>{
    const pending=(previous[group]||previous.left||[]).filter(id=>ids.includes(id));
    const fresh=ids.filter(id=>!pending.includes(id)&&!previous.last?.includes(id));
    const last=ids.filter(id=>!pending.includes(id)&&previous.last?.includes(id));
    const queue=pending.concat(shuffle(fresh,Math.random),shuffle(last,Math.random));
    const chosen=queue.splice(0,n);
    next[group]=queue.concat(shuffle(chosen.slice(),Math.random));
    return chosen;
  },Math.random);
  bags[b.id]=next;
  return picks;
}
function newGame(id,day){
  const b=(day===undefined?selectedCollection().catalog:byId).get(id);
  const photoIds=day===undefined?practicePhotos(b):dailyPhotos(b,day);
  return {day,id,guesses:[],photo:0,photoIds};
}
function replacementPhotos(b,kept,blocked){
  const variation=reviewFor(b)?.variation||[];
  const contrasting=p=>variation.includes(p[0]);
  const missing=Math.max(0,2-kept.filter(contrasting).length);
  const spares=photoPool(b).filter(p=>!kept.includes(p)&&!blocked?.has(p[0]));
  const other=spares.filter(contrasting);
  return other.slice(0,missing).concat(spares.filter(p=>!contrasting(p)),other.slice(missing));
}
function roundPhotos(b,round){
  // Repair only withdrawn slots in a saved round. Leave its guesses, current
  // photo position and every surviving clue in place.
  const ids=round.photoIds||b.photos.map(p=>p[0]);
  const pool=photoPool(b);
  const saved=Array.from({length:clueCount},(_,i)=>
    ids.indexOf(ids[i])===i?pool.find(p=>p[0]===ids[i]):undefined);
  const spares=replacementPhotos(b,saved.filter(Boolean));
  const picks=saved.map(p=>p||spares.shift());
  round.photoIds=picks.map(p=>p[0]);
  return picks;
}
function daily(){
  const day = dayNumber();
  const target = birdForDay(day);
  // A stored round from the old personal schedule may belong to a different bird.
  if(state.daily?.day!==day || state.daily.id!==target.id){
    state.daily = newGame(target.id,day);
  }
  return state.daily;
}
const selectedCollection=()=>collections.find(c=>c.slot===state.practiceCollection) || statewide;
function nextPractice(){
  const today=daily().id;
  const {slot,pool}=selectedCollection();
  const history=state.practiceSeen??={};
  const seen=new Set(history[slot]);
  const current=state[slot]?.id;
  if(current)seen.add(current);
  const eligible=pool.filter(b=>b.id!==today && b.id!==current);
  let remaining=eligible.filter(b=>!seen.has(b.id));
  if(!remaining.length){
    seen.clear();
    remaining=eligible;
  }
  const pick=remaining[Math.floor(Math.random()*remaining.length)];
  history[slot]=[...seen,pick.id];
  state[slot]=newGame(pick.id);
  changeMode('practice');
}
let mode, game, bird, catalog, names, activeCollection, clues;
const won = () => game.guesses.includes(game.id);
const ended = () => won() || game.guesses.length>=6 || game.skipped;
function changeMode(next){
  mode = next;
  activeCollection=mode==='daily'?statewide:selectedCollection();
  if(mode==='practice' && !state[activeCollection.slot])return nextPractice();
  game=mode==='daily'?daily():state[activeCollection.slot];
  catalog=activeCollection.catalog;
  names=activeCollection.names;
  bird=catalog.get(game.id);
  clues=roundPhotos(bird,game);
  closeCollections();
  $('#areaName').textContent=mode==='daily'?'California':activeCollection.label;
  $('#poolSize').textContent=catalog.size+' birds';
  $('#daily').setAttribute('aria-pressed',mode==='daily');
  $('#practice').setAttribute('aria-pressed',mode==='practice');
  $('#heading').textContent = mode==='daily' ? 'Bird of the Day' : 'Practice';
  clearSearch(); showPhoto(); render(); save();
}
$('#daily').onclick = ()=>changeMode('daily');
$('#practice').onclick = ()=>changeMode('practice');
function closeCollections(){
  collectionMenu.hidden=true;
  if(mode==='practice'){
    area.setAttribute('aria-expanded','false');
    area.setAttribute('aria-controls','collectionMenu');
    area.title='Choose a practice collection';
  }else{
    area.removeAttribute('aria-expanded');
    area.removeAttribute('aria-controls');
    area.title='About the California birds';
  }
}
function openCollections(){
  $('#collectionOptions').innerHTML=collections.map(c=>
    `<button data-collection="${escapeText(c.slot)}" aria-pressed="${c===activeCollection}">
       <span>${escapeText(c.label)}<small>${c.pool.length} birds</small></span>
       ${c===activeCollection?icon('check'):''}
     </button>`).join('');
  collectionMenu.hidden=false;
  area.setAttribute('aria-expanded','true');
}
area.onclick=()=>{
  if(mode==='daily')return californiaInfo();
  if(collectionMenu.hidden)openCollections();
  else closeCollections();
};
collectionMenu.onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  closeCollections();
  area.focus({preventScroll:true});
  if(button.id==='aboutCollection')return activeCollection.about();
  const slot=button.dataset.collection;
  if(mode==='practice' && slot!==activeCollection.slot){
    state.practiceCollection=slot;
    changeMode('practice');
  }
};
collectionPicker.addEventListener('keydown',e=>{
  if(mode!=='practice')return;
  if(e.key==='Escape' && !collectionMenu.hidden){
    closeCollections();area.focus();return;
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  if(collectionMenu.hidden)openCollections();
  const options=[...collectionMenu.querySelectorAll('button')];
  const i=options.indexOf(document.activeElement);
  const step=e.key==='ArrowDown'?1:-1;
  options[i<0?(step===1?0:options.length-1):(i+step+options.length)%options.length].focus();
});
function dismissCollections(e){
  if(!collectionMenu.hidden && !collectionPicker.contains(e.target))closeCollections();
}
document.addEventListener('click',dismissCollections);
document.addEventListener('focusin',dismissCollections);
function rollover(){
  if(mode==='daily' && game.day!==dayNumber()){
    dialog.close();
    changeMode('daily');
    return true;
  }
}
window.addEventListener('focus',rollover);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover()});
// Check at each minute boundary, including exactly 4:00 on an active tab.
function scheduleRollover(){
  setTimeout(()=>{
    rollover();
    scheduleRollover();
  },60000-Date.now()%60000);
}
scheduleRollover();
window.addEventListener('storage',event=>{
  if(event.key===key && event.newValue){
    state=JSON.parse(event.newValue);upgradeGames();
    dialog.close();changeMode(mode);
  }
});

function modal(title,html,large=false){
  dialog.classList.remove('rangeDialog','guideDialog');
  dialog.classList.toggle('large',large);
  $('#modalTitle').textContent=title;
  content.innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{content.innerHTML='';dialog.classList.remove('large','guideDialog')});
const photoPath = p => p[3] || 'photos/'+p[0]+'.webp';
const unavailable=new Set();
// Some checklist photos come directly from iNaturalist. Retry the smaller size
// when an original URL has moved or a connection fails during loading.
document.addEventListener('error',event=>{
  const image=event.target;
  if(!(image instanceof HTMLImageElement) || !image.closest('.viewer,.guessDetails'))return;
  if(image.src.includes('/large.')){
    image.src=image.src.replace('/large.', '/medium.');
    return;
  }
  if(image.closest('.guessDetails')){image.hidden=true;return}
  if(image.id==='photo'){
    const failed=clues[game.photo];
    unavailable.add(failed[0]);
    const [spare]=replacementPhotos(bird,clues.filter(p=>p!==failed),unavailable);
    if(spare){
      clues=clues.slice();
      clues[game.photo]=spare;
      game.photoIds=clues.map(p=>p[0]);
      save();showPhoto();
      return;
    }
  }
  image.alt='Photo unavailable. Try another view.';
},true);
function showPhoto(){
  const photo=clues[game.photo];
  $('#photo').src=photoPath(photo);
  $('#photo').alt=(ended()?bird.name:'Mystery bird')+', view '+(game.photo+1);
  $('#position').textContent=(game.photo+1)+' / '+clues.length;
  if(dialog.open && dialog.classList.contains('guideDialog'))updateGuidePhoto();
  if(dialog.open && dialog.classList.contains('large')) expandedView();
}
function turnPage(step){
  // A guess preview owns its own photo index and never changes the puzzle.
  const preview=dialog.open && $('.guessPhoto');
  if(preview){
    preview.changePhoto(step);
    return;
  }
  game.photo=(game.photo+step+clues.length)%clues.length;
  showPhoto();save();
}
function expandedView(){
  modal('Photo '+(game.photo+1)+' of '+clues.length,`
  <div class="viewer">
   <img src="${escapeText(photoPath(clues[game.photo]))}" alt="${ended()?escapeText(bird.name):'Mystery bird'}">
   <button class="prev" aria-label="Previous photo">${icon('left')}</button>
   <button class="next" aria-label="Next photo">${icon('right')}</button>
  </div>`,true);
}
document.addEventListener('click',e=>{
  if(e.target.closest('.next'))turnPage(1);
  if(e.target.closest('.prev'))turnPage(-1);
  if(e.target.closest('.enlarge,#photo'))expandedView();
});
document.addEventListener('keydown',e=>{
  if(document.activeElement===input || dialog.open && !dialog.classList.contains('large') && !$('.guessPhoto'))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();turnPage(e.key==='ArrowLeft'?-1:1);
  }
});
let swipe;
document.addEventListener('touchstart',e=>{
  swipe=e.target.closest('.viewer') && e.touches.length===1?e.touches[0]:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!swipe)return;
  const t=e.changedTouches[0], dx=t.clientX-swipe.clientX;
  if(Math.abs(dx)>54 && Math.abs(dx)>Math.abs(t.clientY-swipe.clientY)*1.5)turnPage(dx>0?-1:1);
  swipe=null;
},{passive:true});

// Index each pool separately. Normalize punctuation for names such as Steller’s Jay.
const normalize=s=>s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases={'American Barn Owl':['barn owl'],'Northern Yellow Warbler':['yellow warbler'],'Hudsonian Whimbrel':['whimbrel'],'Northern House Wren':['house wren'],'Rock Pigeon':['rock dove'],'Western Flycatcher':['pacific slope flycatcher'],'American Herring Gull':['herring gull'],'Canada Goose':['canadian goose']};
const searchIndex=pool=>pool.map(b=>({b,terms:[b.name,b.latin,...b.other,...(aliases[b.name]||[])].map(normalize)}));
for(const collection of collections)collection.names=searchIndex(collection.pool);
const ranks=['name','order','family','genus'];
// English names from iNaturalist, with descriptive labels where the genus
// has no separate English name. Family names already live on the checklist.
const commonNames={
  Accipitriformes:"Hawks, Eagles, Kites, and Allies",
  Anseriformes:"Waterfowl",
  Apodiformes:"Swifts and Hummingbirds",
  Caprimulgiformes:"Nightjars and Allies",
  Cathartiformes:"New World Vultures",
  Charadriiformes:"Shorebirds and Allies",
  Columbiformes:"Pigeons and Doves",
  Coraciiformes:"Rollers, Kingfishers, and Allies",
  Cuculiformes:"Cuckoos",
  Falconiformes:"Falcons and Caracaras",
  Galliformes:"Landfowl",
  Gaviiformes:"Loons",
  Gruiformes:"Cranes, Rails, and Allies",
  Passeriformes:"Perching Birds",
  Pelecaniformes:"Pelicans, Herons, Ibises, and Allies",
  Piciformes:"Woodpeckers and Allies",
  Podicipediformes:"Grebes",
  Procellariiformes:"Tubenoses",
  Psittaciformes:"Parrots",
  Strigiformes:"Owls",
  Suliformes:"Gannets, Cormorants, and Allies",
  Accipiter:"True Accipiters",
  Actitis:"Common and Spotted Sandpipers",
  Aechmophorus:"Western and Clark's Grebes",
  Aeronautes:"Aeronautes Swifts",
  Agelaius:"Agelaius Blackbirds",
  Aimophila:"Thicket Sparrows",
  Aix:"Wood and Mandarin Ducks",
  Amazona:"Amazon Parrots",
  Ammodramus:"Grass Sparrows",
  Amphispiza:"Black-throated Sparrow",
  Anarhynchus:"Sand Plovers and Allies",
  Anas:"Mallards, Pintails, and Allies",
  Anser:"Grey Geese",
  Anthus:"Pipits",
  Antigone:"Antigone Cranes",
  Aphelocoma:"Scrub-Jays and Allies",
  Aquila:"True Eagles",
  Aratinga:"Aratinga Parakeets",
  Archilochus:"Ruby-throated and Black-chinned Hummingbirds",
  Ardea:"Great Herons and Egrets",
  Ardenna:"Southern Shearwaters",
  Arenaria:"Turnstones",
  Artemisiospiza:"Sage Sparrows",
  Astur:"True Goshawks and Allies",
  Athene:"Little Owls and Allies",
  Auriparus:"Verdin",
  Aythya:"Scaups, Pochards, and Allies",
  Baeolophus:"Titmice",
  Bombycilla:"Waxwings",
  Botaurus:"Bitterns",
  Branta:"Black Geese",
  Bubo:"Typical Eagle-Owls and Horned Owls",
  Bucephala:"Goldeneyes and Bufflehead",
  Buteo:"Buteos",
  Butorides:"Green-backed Herons",
  Calidris:"Calidris Sandpipers",
  Callipepla:"Crested Quails",
  Calypte:"Anna's and Costa's Hummingbirds",
  Campylorhynchus:"Large Wrens",
  Cardellina:"Wilson’s Warbler and Allies",
  Cathartes:"Turkey and Yellow-headed Vultures",
  Catharus:"Brown Thrushes and Nightingale-Thrushes",
  Catherpes:"Canyon Wren",
  Cepphus:"True Guillemots",
  Certhia:"Typical Treecreepers",
  Chamaea:"Wrentit",
  Charadrius:"Holarctic Ringed Plovers and Allies",
  Chondestes:"Lark Sparrow",
  Chroicocephalus:"Masked Gulls and Allies",
  Cinclus:"Dippers",
  Circus:"Harriers",
  Cistothorus:"Marsh Wrens and Allies",
  Colaptes:"Flickers and Allies",
  Columba:"Typical Old World Pigeons",
  Columbina:"Small Ground Doves",
  Contopus:"Pewees",
  Corthylio:"Ruby-crowned Kinglets",
  Corvus:"Crows and Ravens",
  Cyanocitta:"Blue and Steller's Jays",
  Cygnus:"True Swans",
  Dendragapus:"Blue Grouse",
  Dryobates:"Dryobates Woodpeckers",
  Dryocopus:"Black Woodpeckers",
  Egretta:"Small Egrets and Herons",
  Elanus:"Elanus Kites",
  Empidonax:"Empidonax Flycatchers",
  Eremophila:"Horned Larks",
  Euphagus:"Rusty and Brewer's Blackbirds",
  Falco:"Typical Falcons",
  Fulica:"Coots",
  Fulmarus:"Fulmars",
  Gallinago:"Typical Snipes",
  Gallinula:"Typical Moorhens",
  Gavia:"Loons",
  Geococcyx:"Roadrunners",
  Geothlypis:"Yellowthroats and Allies",
  Gymnogyps:"North American Condors",
  Haematopus:"Oystercatchers",
  Haemorhous:"American Rosefinches",
  Haliaeetus:"Northern Sea-Eagles and Fish-Eagles",
  Himantopus:"Typical Stilts",
  Hirundo:"Typical Swallows",
  Hydroprogne:"Caspian Terns",
  Icteria:"Yellow-breasted Chats",
  Icterus:"New World Orioles",
  Ixoreus:"Varied Thrush",
  Junco:"Juncos",
  Lanius:"Typical Shrikes",
  Larus:"Large White-headed Gulls",
  Leiothlypis:"Leiothlypis Warblers",
  Limnodromus:"Dowitchers",
  Limosa:"Godwits",
  Lonchura:"Typical Munias and Mannikins",
  Lophodytes:"Hooded Merganser",
  Loxia:"Crossbills",
  Mareca:"Wigeons and Allies",
  Megaceryle:"Large Crested Kingfishers",
  Megascops:"Screech-Owls",
  Melanerpes:"Melanerpes Woodpeckers",
  Melanitta:"Scoters",
  Meleagris:"Turkeys",
  Melospiza:"Melospiza Sparrows",
  Melozone:"Ground-Sparrows and Brown Towhees",
  Mergus:"Typical Mergansers",
  Mimus:"Typical Mockingbirds",
  Molothrus:"Cowbirds",
  Myadestes:"Typical Solitaires and Hawaiian Thrushes",
  Myiarchus:"Myiarchus Flycatchers",
  Nannopterum:"American Cormorants",
  Nannus:"Holarctic Wrens",
  Nucifraga:"Nutcrackers",
  Numenius:"Curlews",
  Nyctanassa:"Yellow-crowned and Bermuda Night Herons",
  Nycticorax:"Typical Night Herons",
  Oreortyx:"Mountain Quail",
  Oreoscoptes:"Sage Thrasher",
  Oxyura:"Stiff-tailed Ducks",
  Pandion:"Ospreys",
  Passer:"True Sparrows",
  Passerculus:"Savannah Sparrows",
  Passerella:"Fox Sparrows",
  Passerina:"North American Buntings",
  Patagioenas:"New World Pigeons",
  Pelecanus:"Pelicans",
  Petrochelidon:"Cliff Swallows and Allies",
  Phainopepla:"Phainopepla",
  Phalaenoptilus:"Common Poorwill",
  Phalaropus:"Phalaropes",
  Phasianus:"Typical Pheasants",
  Pheucticus:"Pheucticus Grosbeaks",
  Pica:"True Magpies",
  Pipilo:"Typical Towhees",
  Piranga:"Piranga Tanagers",
  Plegadis:"Plegadis Ibises",
  Pluvialis:"Golden Plovers and Grey Plover",
  Podiceps:"Typical Grebes",
  Podilymbus:"Pied-billed and Atitlán Grebes",
  Poecile:"Chickadees and Allies",
  Polioptila:"Gnatcatchers",
  Pooecetes:"Vesper Sparrow",
  Porzana:"Spotted Crakes and Allies",
  Psaltriparus:"Bushtits",
  Psittacara:"Psittacara Parakeets",
  Puffinus:"Small Shearwaters",
  Pycnonotus:"Typical Bulbuls",
  Pyrocephalus:"Vermilion Flycatchers",
  Quiscalus:"Typical Grackles",
  Rallus:"Typical Rails",
  Recurvirostra:"Avocets",
  Rynchops:"Skimmers",
  Salpinctes:"Rock Wren",
  Sayornis:"Phoebes",
  Selasphorus:"Rufous, Allen's, and Allied Hummingbirds",
  Setophaga:"Setophaga Warblers",
  Sialia:"Bluebirds",
  Sitta:"Nuthatches",
  Spatula:"Shovelers and Allies",
  Sphyrapicus:"Sapsuckers",
  Spinus:"Siskins and New World Goldfinches",
  Spizella:"Spizella Sparrows",
  Stelgidopteryx:"Rough-winged Swallows",
  Sterna:"Typical Terns",
  Sternula:"Small Terns",
  Streptopelia:"Turtle-Doves and Collared-Doves",
  Sturnella:"Yellow-breasted Meadowlarks",
  Sturnus:"European and Spotless Starlings",
  Tachycineta:"Tachycineta Swallows",
  Thalasseus:"Crested Terns",
  Thryomanes:"Bewick's Wren",
  Toxostoma:"Typical Thrashers",
  Tringa:"Shanks, Tattlers, and Allies",
  Troglodytes:"Troglodytes Wrens",
  Turdus:"Typical Thrushes",
  Tyrannus:"Kingbirds",
  Tyto:"Barn, Masked, Grass, and Sooty Owls",
  Uria:"Murres",
  Urile:"North Pacific Cormorants",
  Vidua:"Indigobirds and Whydahs",
  Vireo:"Vireos",
  Xanthocephalus:"Yellow-headed Blackbirds",
  Zenaida:"Zenaida Doves",
  Zonotrichia:"Zonotrichia Sparrows",
  Zosterops:"Typical White-eyes",
};
for(const b of birds)commonNames[b.family]=b.group;
function taxonLabel(name){
  return escapeText(name)+'<span class="commonName">'+escapeText(commonNames[name])+'</span>';
}

// Rebuild from the active round's green cells on every render, including saved games.
function confirmedRanks(){
  const guesses=game.guesses.map(id=>catalog.get(id));
  return ranks.slice(1).filter(k=>guesses.some(g=>g[k]===bird[k]));
}
const picker=$('#picker'), shade=$('#shade');
const phoneSearch=window.matchMedia('(max-width: 760px), (pointer: coarse)');
let candidates=[],matches=[],active=-1;
// Only use negative clues from actual guesses. A wrong species can still
// confirm its genus, so a green genus must leave its other members playable.
function updateCandidates(confirmed){
  const guesses=game.guesses.map(id=>catalog.get(id));
  const excluded=ranks.slice(1).filter(k=>!confirmed.includes(k));
  candidates=names.filter(({b})=>confirmed.every(k=>b[k]===bird[k])).map(row=>{
    const reason=excluded.find(k=>guesses.some(g=>g[k]===row.b[k]));
    return {...row,disabled:game.guesses.includes(row.b.id)?'Already guessed':
      reason?reason[0].toUpperCase()+reason.slice(1)+' ruled out':''};
  });
}
function hideList(){
  picker.classList.remove('mobile');shade.hidden=true;
  $('#searchError').textContent='';
  choices.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1;
}
function closePicker(){
  if(picker.contains(document.activeElement))document.activeElement.blur();
  hideList();
}
function clearSearch(){
  input.value='';$('#clear').hidden=true;$('#error').textContent='';hideList();
}
function fitChoices(){
  if(choices.hidden)return;
  const view=window.visualViewport;
  const mobile=phoneSearch.matches;
  shade.hidden=!mobile;
  picker.classList.toggle('mobile',mobile);
  if(mobile){
    // Safari can pan the visual viewport independently of the layout viewport.
    const width=view?.width ?? innerWidth;
    picker.style.setProperty('--view-top',(view?.offsetTop ?? 0)+'px');
    picker.style.setProperty('--view-center',((view?.offsetLeft ?? 0)+width/2)+'px');
    picker.style.setProperty('--view-width',width+'px');
    picker.style.setProperty('--view-height',(view?.height ?? innerHeight)+'px');
    choices.style.removeProperty('max-height');
    return;
  }
  const rect=input.getBoundingClientRect();
  const below=(view?view.height+view.offsetTop:innerHeight)-rect.bottom-15,above=rect.top-(view?.offsetTop||0)-15;
  const up=below<230 && above>below;
  choices.style.top=up?'auto':'calc(100% + 6px)';
  choices.style.bottom=up?'calc(100% + 6px)':'auto';
  choices.style.maxHeight=Math.max(90,Math.min(up?above:below,280))+'px';
}
function scientificDetails(b){
  return `<em class="scientific-name">${escapeText(b.latin)}</em>
    <span class="taxonomy">
      <span><b>Order</b> ${taxonLabel(b.order)}</span>
      <span><b>Family</b> ${taxonLabel(b.family)}</span>
      <span><b>Genus</b> ${taxonLabel(b.genus)}</span>
    </span>`;
}
function list(){
  $('#error').textContent='';
  $('#searchError').textContent='';
  $('#clear').hidden=!input.value;
  const value=normalize(input.value);
  matches=candidates.filter(({terms})=>terms.some(t=>t.includes(value)))
    .sort((a,b)=>Number(!a.terms.some(t=>t.startsWith(value)))-Number(!b.terms.some(t=>t.startsWith(value)))||a.b.name.localeCompare(b.b.name));
  active=-1;input.removeAttribute('aria-activedescendant');
  choices.innerHTML=matches.map(({b,disabled},i)=>`<div role="option" id="opt${i}" class="option" data-index="${i}" aria-selected="false" aria-disabled="${!!disabled}">${escapeText(b.name)}${disabled?'<span class="reason">'+disabled+'</span>':''}<small>${scientificDetails(b)}</small></div>`).join('')||'<div class="empty">No birds match that name.</div>';
  choices.scrollTop=0;choices.hidden=false;input.setAttribute('aria-expanded','true');fitChoices();
}
function selectBird(i){
  if(!matches[i]||matches[i].disabled)return;
  input.value=matches[i].b.name;$('#clear').hidden=false;
  if(picker.classList.contains('mobile')){
    closePicker();
    $('form').scrollIntoView({block:'nearest'});
  }else hideList();
}
input.addEventListener('focus',()=>{if(phoneSearch.matches)list()});
input.addEventListener('input',list);
input.addEventListener('click',()=>{if(choices.hidden)list()});
// Touch keyboards can dismiss on blur before the option receives its click.
input.addEventListener('blur',()=>{if(!picker.classList.contains('mobile'))hideList()});
picker.addEventListener('focusout',e=>{
  if(e.relatedTarget && !picker.contains(e.relatedTarget))hideList();
});
shade.addEventListener('click',closePicker);
$('#cancelSearch').onclick=closePicker;
input.addEventListener('keydown',e=>{
  if(e.key==='Escape'){picker.classList.contains('mobile')?closePicker():hideList();return}
  if(e.key==='Enter' && !choices.hidden && active!==-1){
    e.preventDefault();selectBird(active);return;
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  if(choices.hidden)list();
  if(!matches.some(row=>!row.disabled))return;
  if(active!==-1)choices.children[active].setAttribute('aria-selected','false');
  const step=e.key==='ArrowDown'?1:-1;
  if(active===-1 && step<0)active=0;
  do{active=(active+matches.length+step)%matches.length}while(matches[active].disabled);
  const item=choices.children[active];
  item.setAttribute('aria-selected','true');input.setAttribute('aria-activedescendant',item.id);
  item.scrollIntoView({block:'nearest'});
});
choices.onmousedown=e=>e.preventDefault();
choices.onclick=e=>{
  const row=e.target.closest('.option');
  if(row)selectBird(Number(row.dataset.index));
};
window.visualViewport?.addEventListener('resize',fitChoices);
window.visualViewport?.addEventListener('scroll',fitChoices);
window.addEventListener('resize',fitChoices);
window.addEventListener('scroll',fitChoices,{passive:true});
$('#clear').onmousedown=e=>e.preventDefault();
$('#clear').onclick=()=>{
  if(phoneSearch.matches){input.value='';input.focus();list()}
  else{clearSearch();input.focus()}
};
$('form').onsubmit=e=>{
  e.preventDefault();
  if(rollover() || ended())return;
  const value=normalize(input.value);
  const exact=row=>row.terms.includes(value);
  const guess=candidates.find(row=>!row.disabled&&exact(row))?.b;
  if(!guess){
    const blocked=candidates.find(exact);
    const known=blocked?.b||names.find(exact)?.b;
    input.focus();list();
    $(phoneSearch.matches?'#searchError':'#error').textContent=!known?'Choose a bird from the list.':
      game.guesses.includes(known.id)?'You already tried that bird.':
      blocked?'An earlier guess ruled out that bird.':'That bird doesn’t match your green clues.';
    return;
  }
  input.blur();clearSearch();
  game.guesses.push(guess.id);
  if(ended())record();
  save();render();
  const focus=ended()?$('#result'):$('#history .labels+.row');
  focus.scrollIntoView({behavior:'smooth',block:'nearest'});
};
function record(){
  const n=won()?game.guesses.length:0;
  if(mode==='daily'){state.scores[game.day]=n;return}
  const s=state.practiceStats;
  s.played++;
  if(n){s.won++;s.distribution[n-1]++}
}
$('#skip').onclick=()=>modal('Skip this bird?',`<p>Reveal the answer and finish this practice round. A skipped bird counts as an unsolved round in practice.</p><button id="confirmSkip" class="primary">Reveal bird</button>`);
content.addEventListener('click',e=>{
  if(e.target.closest('#confirmSkip')){
    game.skipped=true;record();save();render();dialog.close();
    $('#result').scrollIntoView({block:'nearest'});
  }
  if(e.target.closest('.dismiss'))dialog.close();
});
// During play, only the green cells determine the comparison. After the
// reveal, put the answer first without changing the cached comparison.
const compareLevel={order:'families',family:'genera',genus:'species'};
const guideTraits=['Key clues','Field marks','Behavior','Pitfalls'];
const guides=new Map();
async function loadGuide(file){
  if(!guides.has(file)){
    const response=await fetch(file);
    if(!response.ok)throw new Error('Guide unavailable');
    guides.set(file,await response.json());
  }
  return guides.get(file);
}
const fieldmarkUrl=id=>'https://fieldmark-ca.ssarodia.chatgpt.site/#bird/'+id;
async function openGuess(g){
  const photos=referencePhotos(g);
  modal(g.name,`
    <div class="guessProfile">
      <em>${escapeText(g.latin)}</em>
      <div class="viewer guessPhoto">
        <img alt="">
        <button class="prev" aria-label="Previous photo">${icon('left')}</button>
        <button class="next" aria-label="Next photo">${icon('right')}</button>
        <span class="counter" aria-live="polite"></span>
      </div>
      <div class="guessNotes" aria-live="polite">Loading field marks…</div>
      <div class="actions"><a href="${fieldmarkUrl(g.id)}" target="_blank" rel="noopener">View in Fieldmark</a>
        <button class="secondary dismiss">Back to game</button></div>
    </div>`);
  const viewer=$('.guessPhoto'), image=viewer.querySelector('img'), panel=$('.guessNotes');
  let index=0;
  viewer.changePhoto=step=>{
    index=(index+step+photos.length)%photos.length;
    image.alt=g.name+', view '+(index+1);
    image.src=photoPath(photos[index]);
    viewer.querySelector('.counter').textContent=(index+1)+' / '+photos.length;
  };
  viewer.changePhoto(0);
  try{
    const guide=await loadGuide(activeCollection.guide);
    if(!panel.isConnected)return;
    const {notes}=guide['genus:'+g.genus].items.find(item=>item.name===g.name);
    panel.innerHTML=`<h3>${escapeText(notes[0])}</h3>`+
      ['Head &amp; bill','Body &amp; wings','Behavior','Pitfalls'].map((label,i)=>
        `<p><b>${label}</b> ${escapeText(notes[i+1])}</p>`).join('');
  }catch{
    panel.textContent='Field notes are unavailable. You can still browse the photos.';
  }
}
$('#history').addEventListener('click',e=>{
  const button=e.target.closest('.row')?.querySelector('.guessDetails');
  if(!button||rollover())return;
  const id=Number(button.dataset.guess);
  if(game.guesses.includes(id)&&id!==game.id)openGuess(catalog.get(id));
});
function updateGuidePhoto(){
  const image=$('.guidePhoto img');
  image.src=$('#photo').src;
  image.alt=$('#photo').alt;
  $('.guidePhoto .counter').textContent=$('#position').textContent;
}
function guideComparison(comparison,trait){
  const {title,tip,rows,items,example}=comparison;
  const key=trait===0&&title?`<section class="guideKey">
    ${example?'<div class="guideExample">One example from this group</div>':''}
    <h3>${escapeText(title)}</h3>
    ${rows?`<dl>${rows.map(([label,value,n])=>`<div><dt>${escapeText(label)}</dt><dd>${escapeText(Array.isArray(value)?value.join(', '):value)}${n?' · '+escapeText(n):''}</dd></div>`).join('')}</dl>`:''}
    <p>${escapeText(tip)}</p></section>`:'';
  return key+items.map(({name,caption,notes})=>{
    const text=trait===1?`<p><b>Head &amp; bill</b> ${escapeText(notes[1])}</p><p><b>Body &amp; wings</b> ${escapeText(notes[2])}</p>`:
      `<p>${escapeText(notes[trait===0?0:trait+1])}</p>`;
    const common=commonNames[name];
    const subtitle=common && common!==caption?common+' · '+caption:caption;
    return `<article><h3>${escapeText(name)}</h3><span>${escapeText(subtitle)}</span>${text}</article>`;
  }).join('')+`<small>Field marks vary with age, season and lighting.</small>`;
}
function groupedHint({items,groups},rank,scope){
  const byName=new Map(items.map(item=>[item.name,item]));
  const singular={order:'family',family:'genus',genus:'species'};
  const heading=scope==='Larus'?'Start with adult plumage. Young gulls and hybrids can look very different.':
    'Choose the closest match to see which '+compareLevel[rank]+' to check.';
  return `<div class="groupIntro"><strong>${items.length} ${compareLevel[rank]} in five groups</strong>${heading}</div>
    <div class="guideNotes fieldGroups" tabindex="0" role="region" aria-label="Five field clues">
    ${groups.map(({title,clue,members})=>`
      <details>
        <summary>
          <span class="groupTitle">${escapeText(title)}</span>
          <span class="groupClue">${escapeText(clue)}</span>
          <span class="groupCount">${members.length} ${members.length===1?singular[rank]:compareLevel[rank]}${icon('down')}</span>
        </summary>
        <ul>${members.map(name=>{
          const {caption,notes}=byName.get(name);
          const common=rank==='genus'?name:caption;
          const latin=rank==='genus'?caption:name;
          return `<li><b>${escapeText(common)}</b> <em>${escapeText(latin)}</em><div>${escapeText(notes[0])}</div></li>`;
        }).join('')}</ul>
      </details>`).join('')}
    </div>`;
}
async function openGuide(){
  if(mode!=='practice')return;
  const review=!!ended();
  const rank=review?'genus':confirmedRanks().at(-1);
  if(!rank){
    modal('Field guide hint',`<p>Make a guess that turns the order, family or genus green. Then tap <b>Hint</b> to compare birds in that group.</p>
      <button class="primary dismiss">Back to practice</button>`);
    return;
  }
  const scope=bird[rank];
  modal(review?'Field guide':'Compare '+compareLevel[rank],`
    <div class="guideLayout">
      <div class="guideReference">
        <div class="viewer guidePhoto">
          <img alt="Mystery bird">
          <button class="prev" aria-label="Previous photo">${icon('left')}</button>
          <button class="next" aria-label="Next photo">${icon('right')}</button>
          <span class="counter" aria-live="polite"></span>
        </div>
        <div class="guideScope">${icon('book')}${review?escapeText(bird.name):`<div>${taxonLabel(scope)}</div><span>· ${rank} matched</span>`}</div>
      </div>
      <div class="guidePanel"><p role="status">Loading field notes…</p></div>
    </div>`);
  dialog.classList.add('guideDialog');
  updateGuidePhoto();
  const panel=$('.guidePanel');
  try{
    const guide=await loadGuide(activeCollection.guide);
    if(!panel.isConnected)return;
    const comparison=guide[rank+':'+scope];
    if(!comparison)throw new Error('Missing comparison');
    if(!review&&comparison.groups){
      panel.innerHTML=groupedHint(comparison,rank,scope);
      return;
    }
    const items=review?[...comparison.items].sort((a,b)=>Number(b.name===bird.name)-Number(a.name===bird.name)):comparison.items;
    const jump=items.length>6?`<select class="guideJump" aria-label="Jump to a comparison entry">
      <option value="">All ${items.length} ${compareLevel[rank]} · Jump to…</option>
      ${items.map(({name,caption},i)=>`<option value="${i}">${escapeText(name)}${rank==='order'?' — '+escapeText(caption):''}</option>`).join('')}
    </select>`:'';
    panel.innerHTML=`<div class="guideTraits" role="group" aria-label="Compare by">${guideTraits.map((label,i)=>
      `<button data-trait="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
      ${jump}
      <div class="guideNotes" tabindex="0" role="region" aria-label="Comparison notes"></div>`;
    const notes=panel.querySelector('.guideNotes');
    const menu=panel.querySelector('.guideJump');
    function positionNotes(){
      const item=menu?.value?notes.querySelectorAll('article')[Number(menu.value)]:null;
      notes.scrollTop=item?item.offsetTop:0;
    }
    if(menu)menu.onchange=positionNotes;
    function showTrait(index){
      panel.querySelectorAll('[data-trait]').forEach((button,i)=>button.setAttribute('aria-pressed',i===index));
      notes.innerHTML=guideComparison({...comparison,items},index);
      positionNotes();
    }
    panel.onclick=e=>{
      const button=e.target.closest('[data-trait]');
      if(button)showTrait(Number(button.dataset.trait));
    };
    showTrait(review?1:0);
  }catch{
    panel.innerHTML='<p role="alert">Couldn’t load the field notes.</p><button class="secondary">Try again</button>';
    panel.querySelector('button').onclick=openGuide;
  }
}
$('#guideHint').onclick=openGuide;

function frequencySummary(){
  if(activeCollection===statewide){
    const rank=1+birds.filter(b=>b.observations>bird.observations).length;
    return `<div class="frequency"><strong>#${rank} of ${birds.length} by California observations</strong>
      ${bird.observations.toLocaleString('en-US')} research-grade observations statewide</div>`;
  }
  const {reports,nearLow,all}=emeryvilleReports;
  const [lowCount,total]=reports[bird.id];
  const rate=(lowCount/nearLow).toLocaleString('en-US',{style:'percent',maximumFractionDigits:1});
  return `<div class="frequency"><strong>${rate} of Emeryville low-tide checklists</strong>
    ${lowCount} of ${nearLow} near low tide · December 2020–2025
    ${lowCount===0?`<br>Reported on ${total} of ${all} lists across all tides`:''}</div>`;
}

function render(){
  const done=!!ended();
  const attempt=game.guesses.length;
  $('#attempt').textContent=done?(won()?'Solved in '+attempt+' of 6':game.skipped?'Skipped':'6 of 6 guesses'):'Guess '+(attempt+1)+' of 6';
  $('.dots').innerHTML=Array.from({length:6},(_,i)=>`<span class="${won()&&i===attempt-1?'won':i<attempt?'used':i===attempt&&!done?'current':''}"></span>`).join('');
  const practice=mode==='practice';
  $('form').hidden=done;
  $('#guideHint').hidden=!practice;
  $('#skip').hidden=done||!practice;
  $('#photo').alt=(done?bird.name:'Mystery bird')+', view '+(game.photo+1);
  $('#result').hidden=!done;
  if(done){
    $('#result').innerHTML=`
     <b>${won()?'You got it!':'The mystery bird was'}</b>
     <div class="answer"><a href="${fieldmarkUrl(bird.id)}" rel="noopener" target="_blank" title="View in Fieldmark">${escapeText(bird.name)}</a></div>
     ${scientificDetails(bird)}
     ${frequencySummary()}
     <div class="actions"><button class="secondary" id="share">${icon('share')}Share result</button>
      <button class="primary" id="again">${mode==='daily'?'Practice':'Next bird'}${icon('arrow')}</button></div>
     ${mode==='daily'?'<small>Next bird at 4 a.m. Pacific time</small>':''}`;
    $('#again').onclick=()=>{nextPractice();window.scrollTo({top:0,behavior:'smooth'})};
    $('#share').onclick=share;
  }else $('#result').replaceChildren();
  const confirmed=confirmedRanks();
  updateCandidates(confirmed);
  const remaining=candidates.filter(row=>!row.disabled).length;
  const rank=confirmed.at(-1);
  $('#guideHint').title=practice&&done?'Review field marks':practice&&rank?`Compare ${compareLevel[rank]} in ${bird[rank]}`:'Field guide hint';
  input.placeholder=attempt ? `Search ${remaining} ${remaining===1?'bird':'birds'}…` : 'Search for a bird...';
  $('#history').innerHTML=attempt?`<div class="row labels"><span>Bird</span><span>Order</span><span>Family</span><span>Genus</span></div>`+
    [...game.guesses].reverse().map(id=>{
      const g=catalog.get(id);
      return '<div class="row">'+ranks.map(k=>{
        const match=g[k]===bird[k];
        if(k==='name'&&!match){
          return `<span class="guessCell"><button class="guessDetails" data-guess="${g.id}" aria-haspopup="dialog"
            aria-label="${escapeText(g.name)}, incorrect. View photos and field marks">
            <img src="${escapeText(photoPath(referencePhotos(g)[0]))}" alt="">${escapeText(g.name)}</button></span>`;
        }
        const label=k==='name'?escapeText(g.name):taxonLabel(g[k]);
        const spoken=k==='name'?g.name:k+' '+g[k]+', '+commonNames[g[k]];
        return `<span class="${match?'match':''}" aria-label="${escapeText(spoken)}, ${match?'matches':'different'}">${label}</span>`;
      }).join('')+'</div>';
    }).join(''):'';
}
async function share(){
  const lines=game.guesses.map(id=>ranks.map(k=>catalog.get(id)[k]===bird[k]?'🟩':'⬜').join(''));
  const title='Baybird · '+(mode==='daily'?dayLabel(game.day):activeCollection.share)+' · '+(won()?game.guesses.length:'X')+'/6';
  const msg=[title,...lines,'',new URL('./',location.href).href].join('\n');
  try{
    await navigator.clipboard.writeText(msg);
    $('#share').textContent='Copied!';
  }catch{
    modal('Share result','<p>Copy your result below.</p><pre></pre>');
    $('pre').textContent=msg;
  }
}

function shoreInfo(){
  modal('Emeryville at low tide',`
    <p>Practice with <b>${localBirds.length} birds</b> recorded around Emeryville Crescent, the marina and the nearby lakeshore in December.</p>
    <p>For Saturday, December 19, 2026, the predicted low tide near Berkeley is 0.47 ft at <b>2:08 p.m. Pacific</b>. Local timing can vary.</p>
    <h3>How the list was chosen</h3>
    <p>We checked 431 local bird checklists from December 2020–2025. Of those, 116 started within two hours of low tide, including 50 near lows of 1.5 ft or less.</p>
    <p>Birds qualify at 1% or more in any of those three samples. We also included birds that reached 1% at an individual site with at least 40 lists and two reports of that bird.</p>
    <p>Reporting rates can differ from your chances of seeing a bird on a single visit. Even occasional visitors get equal time in Practice. This December set stays the same after the trip.</p>`);
}
function californiaInfo(){
  modal('Birds of California',`
  <p>Daily and statewide Practice use <b>${birds.length} California birds</b>. Each has at least <b>1,000 research-grade observations</b> statewide as of December 2026.</p>
  <p>The result ranks the birds in this collection by statewide observations. Repeat sightings count, and some birds are easier to photograph than others. The rank doesn’t predict your chances on a single trip.</p>
  <p>You can search by older names too, including Great Egret and Willet.</p>`);
}
$('#map').onclick=()=>{
  const [cx,cy,width,height,seasons]=ranges[bird.id];
  const labels=['','Year-round','Breeding','Migration','Nonbreeding'];
  const subject=ended()?escapeText(bird.name):'the mystery bird';
  modal('Seasonal range',`
    <div class="mapWindow" tabindex="0" aria-label="Scrollable range map. Use the arrow keys to pan.">
      <div class="mapSurface">
        <img src="world.svg" alt="" draggable="false">
        <img id="rangeLayer" src="seasonal/${bird.id}.svg" alt="Estimated seasonal range of ${subject}" draggable="false">
        <img src="boundaries.svg" alt="" draggable="false">
      </div>
    </div>
    <div id="mapStatus" role="status" hidden>Map unavailable. <button type="button">Try again</button></div>
    <div class="mapControls">
      <button type="button" class="secondary" id="zoomRange">World view</button>
      <div class="magnify">
        <button type="button" aria-label="Zoom out" id="less">−</button>
        <button type="button" aria-label="Zoom in" id="more">+</button>
      </div>
    </div>
    <ul class="rangeKey" aria-label="Seasons shown">
      ${seasons.map(n=>`<li class="season${n}">${labels[n]}</li>`).join('')}
    </ul>
    <small>Colors show estimated seasonal ranges. ${seasons.includes(3)?'Yellow marks likely stopovers during migration. ':''}Areas with few sightings may have gaps.</small>`);
  dialog.classList.add('rangeDialog');
  const frame=$('.mapWindow'), surface=$('.mapSurface'), toggle=$('#zoomRange');
  const less=$('#less'), more=$('#more'), status=$('#mapStatus');
  const images=[...surface.querySelectorAll('img')];
  for(const image of images)image.onerror=()=>{status.hidden=false};
  status.querySelector('button').onclick=()=>{
    status.hidden=true;
    for(const img of images)if(!img.naturalWidth)img.src=img.src;
  };
  // Spans are fractions of the 2:1 world. The mobile viewport is taller.
  const fit=()=>Math.min(12,1/width,2*frame.clientHeight/(height*frame.clientWidth));
  let zoom=1;
  function setZoom(next,x,y){
    zoom=next<1.5?1:Math.min(16,next);
    frame.classList.toggle('world',zoom===1);
    surface.style.width=zoom*100+'%';
    frame.scrollLeft=x*surface.clientWidth-frame.clientWidth/2;
    frame.scrollTop=y*surface.clientHeight-frame.clientHeight/2;
    toggle.textContent=zoom===1?'Regional view':'World view';
    less.disabled=zoom===1;
    more.disabled=zoom===16;
  }
  function focusRange(){
    frame.classList.remove('world');
    setZoom(Math.max(1.8,fit()),cx,cy);
  }
  function magnify(factor){
    if(zoom===1)return focusRange();
    const x=(frame.scrollLeft+frame.clientWidth/2)/surface.clientWidth;
    const y=(frame.scrollTop+frame.clientHeight/2)/surface.clientHeight;
    setZoom(zoom*factor,x,y);
  }
  toggle.onclick=()=>zoom===1?focusRange():setZoom(1,.5,.5);
  less.onclick=()=>magnify(1/1.6);
  more.onclick=()=>magnify(1.6);
  let drag;
  frame.onpointerdown=e=>{
    if(e.pointerType!=='mouse'||e.button!==0||zoom===1)return;
    drag=[e.clientX+frame.scrollLeft,e.clientY+frame.scrollTop];
    frame.setPointerCapture(e.pointerId);
  };
  frame.onpointermove=e=>{
    if(!drag)return;
    frame.scrollLeft=drag[0]-e.clientX;
    frame.scrollTop=drag[1]-e.clientY;
  };
  frame.onlostpointercapture=()=>{drag=null};
  if(window.ResizeObserver){
    let lastWidth=frame.clientWidth;
    const observer=new ResizeObserver(()=>{
      if(!frame.isConnected){observer.disconnect();return}
      if(frame.clientWidth===lastWidth)return;
      lastWidth=frame.clientWidth;
      if(zoom!==1)focusRange();
    });
    observer.observe(frame);
    dialog.addEventListener('close',()=>observer.disconnect(),{once:true});
  }
  focusRange();
};
$('#help').onclick=()=>modal('How to play',`
  <p>Identify the California bird in <b>six guesses</b>. Swipe or use the arrows to see four photos. Enlarge a photo to see it in full. Everyone gets the same four Daily photos. Practice rotates through the photo collection each time a bird returns.</p>
  <p>Type part of a common or scientific name, select a bird, then press <b>Guess</b>. Use the arrow keys and Enter to select with a keyboard.</p>
  <h3>Read the clues</h3>
  <div class="row labels"><span>Bird</span><span>Order</span><span>Family</span><span>Genus</span></div>
  <div class="row"><span>Mallard</span><span class="match">${taxonLabel('Anseriformes')}</span><span class="match">${taxonLabel('Anatidae')}</span><span>${taxonLabel('Anas')}</span></div>
  <p>Green means a match. The list narrows to birds that share every green order, family or genus. Birds ruled out by earlier guesses stay gray and can’t be selected. Here, you can choose another bird in the Mallard’s family outside the genus <i>Anas</i>.</p>
  <p>Tap a wrong guess to see that bird’s photos and field marks. You can do this in either mode without using another guess.</p>
  <p><b>Range map</b> uses color to show where the bird breeds, migrates, spends the nonbreeding season or lives year-round. Drag to pan or choose World view to see the full range.</p>
  <p>In Practice, <b>Hint</b> opens the field guide after a green match. Match the order to compare families, the family to compare genera, or the genus to compare species. For more than five options, tap one of five groups based on appearance and behavior to see likely matches. Hints never use a guess. After the round, tap <b>Hint</b> to review the bird’s field marks.</p>
  <p>Everyone gets the same daily bird at 4 a.m. Pacific time. Progress and scores stay in this browser.</p>
  <p>In Practice, tap the bird count below the heading to choose a collection. Each collection remembers your round and works through the available birds in random order before repeating. Today’s Daily bird is set aside.</p>
  <small><a href="licenses.html" target="_blank" rel="noopener">Licenses</a></small>
  <button class="primary dismiss">Got it</button>`);
$('#stats').onclick=()=>{
  const scores=Object.values(state.scores);
  const dailyMode=mode==='daily';
  const dist=dailyMode?Array.from({length:6},(_,i)=>scores.filter(s=>s===i+1).length):state.practiceStats.distribution;
  const played=dailyMode?scores.length:state.practiceStats.played;
  const victories=dist.reduce((n,v)=>n+v,0);
  let last=dayNumber(),streak=0;
  if(state.scores[last]===undefined)last--;
  while(state.scores[last--]>0)streak++;
  modal((dailyMode?'Daily':'Practice')+' stats',`
   <div class="summary"><div><b>${played}</b>Played</div><div><b>${played?Math.round(victories/played*100):0}%</b>Win rate</div>
   <div><b>${dailyMode?streak:victories}</b>${dailyMode?'Day streak':'Solved'}</div></div>
   <h3>Guess distribution</h3>
   <div class="bars">${dist.map((n,i)=>`<span>${i+1}</span><b class="${won()&&game.guesses.length===i+1?'match':''}" style="width:${100*n/Math.max(...dist,1)}%">${n}</b>`).join('')}</div>
   <p>${played?(dailyMode?'A new daily bird arrives at 4 a.m. Pacific time.':'Practice games don’t affect your daily streak.'):'Finish your first '+mode+' game to see your results.'}</p>
   <small>${persistent?'Progress and stats are stored in this browser.':'Storage is unavailable. Progress will reset when the page reloads.'}</small>
   <button class="primary dismiss">Back to game</button>`);
};
changeMode('daily');
