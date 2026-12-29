'use strict';
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const paths={
 trash:'M3.5 6h17M9 6V3h6v3M5.5 6l1 13a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7',
 question:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9.3 9a2.8 2.8 0 1 1 4.2 2.5Q12 12.3 12 14m0 3v.1',
 settings:'M3 6h4m4 0h10M3 18h10m4 0h4M9 4a2 2 0 1 0 0 4 2 2 0 1 0 0-4M15 16a2 2 0 1 0 0 4 2 2 0 1 0 0-4M3 12h10m4 0h4m-6-2a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 check:'M5 12l5 5L20 7',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 star:'M12 2.5l3 6.1 6.7 1-4.85 4.72L18 21l-6-3.16L6 21l1.15-6.68L2.3 9.6l6.7-1z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
 close:'M6 6l12 12M18 6 6 18',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 eye:'M2 12Q6 5 12 5T22 12Q18 19 12 19T2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
};
const icon=id=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
all('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon));
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const page=$('#species'),query=$('#query');
const labels={order:'Order',family:'Family',genus:'Genus'};
let order='',family='',sample=false;
let activeBird,photoIndex=0;
const byID=new Map(birds.map(b=>[b.id,b]));
const byName=(a,b)=>a.name.localeCompare(b.name);
const byGenus=(a,b)=>a.genus.localeCompare(b.genus)||byName(a,b);
const sorted=birds.slice().sort(byGenus);
const imageSrc=p=>p[3]||'../photos/'+p[0]+'.webp';
const img=(b,j)=>`<img class="photo" fetchpriority="high" src="${esc(imageSrc(b.photos[j]))}" data-bird="${b.i}" alt="${esc(b.name)}">`;
function sizeBadge(b){
 const inches=lengths[b.i];
 const rate=nearby.rate(b.id);
 const label='Approximate adult length, bill to tail: '+inches+' inches'+nearby.description(rate);
 return `<span class="sizeBadge" data-bird-id="${b.id}" data-rate="${rate}" title="${label}" aria-label="${label}">${inches}″</span>`;
}
const inSeason=view=>nearby.month&&view.months?.includes(nearby.month);
function viewsFor(b){
 const views=guideArt[b.id]||[];
 if(!nearby.month)return views;
 // Prefer a whole adult over young birds, and never use a wing detail as a seasonal cover.
 const matches=views.filter(v=>!v.view&&inSeason(v));
 const best=matches.find(v=>v.age==='adult')||matches[0];
 return !best||best===views[0]?views:[best,...views.filter(v=>v!==best)];
}
function cover(b,index=0,full=false){
 const art=viewsFor(b)[index];
 const src=art?'guide/'+art.file:imageSrc(b.photos[examplePhotos[b.i]||0]);
 return `<span class="plate ${art?'art':'snapshot'}"><img ${previews.source(src,full)} data-bird="${b.i}" alt="${esc(b.name)}${art?' · '+esc(art.label||'Illustration')+' · David Allen Sibley':''}" ${full?'loading="eager" fetchpriority="high"':'loading="lazy"'}>${sizeBadge(b)}</span>`;
}
const name=b=>`<span class="speciesName">${esc(b.name)}</span><span class="latin">${esc(b.latin)}</span>`;
const count=n=>n.toLocaleString('en-US')+' species';
const searchData=birds.map(b=>({
 common:normalize(b.name),
 names:normalize([b.name,b.latin,b.genus,...b.other].join(' ')),
 group:normalize([b.order,b.family,b.group].join(' '))
}));
function findBirds(scope={order,family}){
 const within=sorted.filter(b=>nearby.includes(b.id)&&(sample?guideIds.has(b.id):(!scope.order||b.order===scope.order)&&(!scope.family||b.family===scope.family)));
 const q=normalize(query.value);
 if(!q)return within;
 const terms=q.split(' ');
 const matches=text=>terms.every(t=>text.includes(t)||(t.length>2&&t.endsWith('s')&&text.includes(t.slice(0,-1))));
 // A common family label such as "Plovers and Lapwings" also describes
 // species whose names do not contain "plover". Prefer individual matches.
 const species=within.filter(b=>matches(searchData[b.i].names));
 if(species.length){
  if(!scope.family&&!sample)return species;
  const rank=({i})=>{
   const {common,names}=searchData[i];
   return common===q?0:common.includes(q)?1:names.includes(q)?2:3;
  };
  return species.sort((a,b)=>rank(a)-rank(b));
 }
 const groups=within.filter(({i})=>matches(searchData[i].names+' '+searchData[i].group));
 return groups.length?groups:within.filter(b=>normalize(orderNames[b.order]).includes(q));
}
function card(b){
 return `<article class="card"><button class="cardMain" data-act="detail" data-i="${b.i}" aria-label="View ${esc(b.name)}">${cover(b)}<span class="cardText">${name(b)}</span><span class="extra">${esc(b.notes[0])}</span></button>${star('#bird/'+b.id)}</article>`;
}
const orderNames={
 Accipitriformes:'Hawks, eagles, kites and ospreys',Anseriformes:'Ducks, geese and swans',
 Apodiformes:'Swifts and hummingbirds',Caprimulgiformes:'Nightjars and allies',
 Cathartiformes:'New World vultures',Charadriiformes:'Shorebirds, gulls, terns and auks',
 Ciconiiformes:'Storks',Columbiformes:'Pigeons and doves',Coraciiformes:'Kingfishers',
 Cuculiformes:'Cuckoos and roadrunners',Falconiformes:'Falcons and caracaras',
 Galliformes:'Quail, grouse, pheasants and turkeys',Gaviiformes:'Loons',
 Gruiformes:'Cranes, rails and coots',Passeriformes:'Perching birds',
 Pelecaniformes:'Pelicans, herons and ibises',Phaethontiformes:'Tropicbirds',
 Piciformes:'Woodpeckers',Podicipediformes:'Grebes',Procellariiformes:'Albatrosses, shearwaters and petrels',
 Psittaciformes:'Parrots',Strigiformes:'Owls',Suliformes:'Cormorants, boobies, frigatebirds and allies'
};
// Save only canonical guide routes, so changes to row order or previews
// do not change a favorite or turn a saved group into multiple entries.
const favoritesKey='fieldmark.favorites.v1';
const entries=new Map();
for(const b of sorted){
 entries.set('#bird/'+b.id,{rank:'Species',title:b.name,bird:b});
 for(const rank of ['order','family']){
  const key='#'+rank+'/'+b[rank];
  if(!entries.has(key))entries.set(key,{rank:labels[rank],title:b[rank],bird:b,common:rank==='order'?orderNames[b.order]:b.group});
 }
}
function storageWarning(){
 $('#storageWarning').textContent='Favorites can only be kept in this tab for now.';
}
function readFavorites(){
 try{
  const keys=JSON.parse(localStorage.getItem(favoritesKey)||'[]');
  if(Array.isArray(keys))return new Set(keys.filter(key=>entries.has(key)));
 }catch{storageWarning()}
 return new Set();
}
let favorites=readFavorites();
const inFavorites=()=>location.hash==='#favorites';
function star(key){
 const title=esc(entries.get(key).title);
 return `<button class="star" data-act="favorite" data-key="${esc(key)}" aria-label="Favorite ${title}" aria-pressed="${favorites.has(key)}" title="${favorites.has(key)?'Remove from':'Add to'} favorites">${icon('star')}</button>`;
}
function syncStars(){
 for(const button of all('.star')){
  const saved=favorites.has(button.dataset.key);
  button.setAttribute('aria-pressed',String(saved));
  button.title=(saved?'Remove from':'Add to')+' favorites';
 }
}
function saveFavorites(){
 try{
  localStorage.setItem(favoritesKey,JSON.stringify([...favorites]));
  $('#storageWarning').textContent='';
 }catch{storageWarning()}
 syncStars();
 if(inFavorites())renderFavorites();
}
window.addEventListener('storage',event=>{
 if(event.key!==favoritesKey&&event.key!==null)return;
 dismissRemoval();
 favorites=readFavorites();
 syncStars();
 if(inFavorites())renderFavorites();
});
function favoriteRow(key,bird){
 const {rank,title,common}=entries.get(key);
 const label=common?`<span class="speciesName">${esc(title)}</span><span class="common">${esc(common)}</span>`:name(bird);
 return `<article class="card"><a class="cardMain" draggable="false" href="${esc(key)}" data-act="branch">${cover(bird)}<span class="cardText">${label}</span><span class="rank">${rank}</span></a><button class="remove" data-act="removeFavorite" data-key="${esc(key)}" aria-label="Remove ${esc(title)} from favorites">${icon('trash')}</button></article>`;
}
let removed,undoTimer;
function dismissRemoval(){
 clearTimeout(undoTimer);
 removed=null;
 $('#removal').hidden=true;
}
function removeFavorite(key){
 if(!inFavorites()||!favorites.has(key))return;
 dismissRemoval();
 removed={key,index:[...favorites].indexOf(key)};
 favorites.delete(key);
 saveFavorites();
 $('#removal').hidden=false;
 $('#removal span').textContent=entries.get(key).title+' removed';
 undoTimer=setTimeout(dismissRemoval,7000);
}
function undoRemoval(){
 if(!removed)return;
 const keys=[...favorites];
 keys.splice(removed.index,0,removed.key);
 favorites=new Set(keys);
 dismissRemoval();
 saveFavorites();
}
// Mobile browsers may suppress the next click after a fast drag. Accept a
// single touch ending on the same control, and cancel its synthetic click.
document.addEventListener('touchend',event=>{
 const button=event.target.closest('#askFavorites,#removal button');
 if(!button||event.touches.length||event.changedTouches.length!==1)return;
 const {clientX,clientY}=event.changedTouches[0];
 if(!button.contains(document.elementFromPoint(clientX,clientY)))return;
 event.preventDefault();
 button.click();
},{passive:false});
function filteredEmpty(message,detail=false){
 if(nearby.unavailable)message=nearby.busy?'Checking local birds…':'Local estimates unavailable';
 return `<div class="empty"><h2${detail?' id="birdName"':''}>${message}</h2><button class="outline" data-act="settings">Settings</button></div>`;
}
function favoritesPrompt(){
 let text='I’m trying to identify a bird. I’m considering the possibilities listed below.';
 const place=nearby.activeLocation;
 if(place)text+=' I’m near '+place+' right now.';
 text+='\n\nHow can I tell them apart in the field? Which specific markings, calls, or behaviors would make the identification unmistakable? If no single clue is conclusive, what combination of clues should I look for?';
 text+='\n\nWhat other species, if any, should I consider, and how can I rule them in or out?';
 // The saved set includes filtered and offscreen rows. A saved group represents
 // the taxon itself, not its example bird or all of its descendants.
 const items=[...favorites].reverse().map(key=>{
  const {rank,title,bird,common}=entries.get(key);
  return '- '+rank+': '+title+' ('+(common||bird.latin)+')';
 });
 return text+'\n\n'+items.join('\n');
}
function askFavorites(){
 if(!inFavorites()||!favorites.size)return;
 const url=new URL('https://chatgpt.com/');
 url.searchParams.set('q',favoritesPrompt());
 window.open(url.href,'_blank','noopener,noreferrer');
}
function renderFavorites(){
 previews.reset();
 const visible=new Map();
 for(const b of sorted){
  if(!nearby.includes(b.id))continue;
  for(const key of ['#bird/'+b.id,'#order/'+b.order,'#family/'+b.family]){
   if(favorites.has(key)&&!visible.has(key))visible.set(key,b);
  }
 }
 const keys=[...favorites].filter(k=>visible.has(k));
 document.title='Favorites · Fieldmark';
 $('#total').textContent=keys.length;
 $('#clearFavorites').hidden=!keys.length;
 $('#askFavorites').disabled=!favorites.size||(nearby.unavailable&&nearby.busy);
 collection.className='list favorites';
 if(keys.length)return previews.list(collection,keys.reverse(),k=>favoriteRow(k,visible.get(k)));
 collection.innerHTML=favorites.size?filteredEmpty('No favorites for this place and date'):
  `<div class="empty">${icon('star')}<h2>No favorites yet</h2><p>Tap the star beside an order, family, or species to save it here.</p></div>`;
}
function sampleLink(b,j,showNames){
 return `<a class="sample" href="#bird/${b.id}" data-act="detail" data-i="${b.i}" data-index="${j}" style="--column:${j+1}" aria-label="${esc(b.name)}" tabindex="${j?-1:0}">${cover(b)}${showNames?`<span class="sampleName">${esc(b.name)}</span>`:''}</a>`;
}
function branchRow(rank,key,items,showNames){
 const isOrder=rank==='order';
 const common=isOrder?orderNames[key]:items[0].group;
 return `<div class="branch" data-key="${esc(key)}">
   <a href="#${rank}/${esc(key)}" class="branchTitle" data-act="branch"><strong${key.length>=15?' class="longName"':''}>${esc(key)}</strong><span>${esc(common)}</span></a>
   <span class="branchCount">${count(items.length)}</span>
   <span class="samples" data-count="${items.length}" style="--count:${items.length}">${(previews.enabled?items.slice(0,1):items).map((b,j)=>sampleLink(b,j,showNames)).join('')}</span>
   ${star('#'+rank+'/'+key)}
  </div>`;
}
function setSearch(open){
 $('#searchRow').hidden=!open;
 $('#searchButton').setAttribute('aria-expanded',String(open));
}
function openSearch(){
 setSearch(true);
 query.focus();
}
function closeSearch(){
 setSearch(false);
 if(query.value){
  query.value='';
  renderResults();
  window.scrollTo(0,0);
 }
 $('#searchButton').focus({preventScroll:true});
}
function renderHeading({order,family}){
 const saved=inFavorites();
 const title=saved?'Favorites':sample?'Sibley':family||order||'Aves';
 const key=family?'#family/'+family:order?'#order/'+order:'';
 const rank=family?'Family':order?'Order':'Class';
 const common=family==='Vireonidae'?'Vireos':key?entries.get(key).common:'Birds';
 $('#levelTitle').textContent=title;
 $('#levelTitle').classList.toggle('long',title.length>14);
 $('#groupStar').innerHTML=key?star(key):'';
 $('#levelName').textContent=saved||sample?'':common;
 $('#levelRank').textContent=saved||sample?'':rank;
 $('#searchButton').hidden=$('#favoritesLink').hidden=$('#trail').hidden=saved;
 $('#askFavorites').hidden=$('#browseLink').hidden=!saved;
 const parent=family?'#order/'+order:'#orders';
 $('#trail').innerHTML=key||sample?
  `<a href="${parent}" data-act="branch" aria-label="Back to ${family?esc(order):'Aves'}">${icon('left')}</a>`:
  '<a class="brand" href="#orders" data-act="branch" aria-label="Fieldmark home"><img src="mark.svg" alt=""></a>';
}
function renderResults(restore){
 if(inFavorites()){renderHeading({});renderFavorites();return}
 previews.reset();
 $('#clearFavorites').hidden=true;
 const searching=!!normalize(query.value);
 let scope={order,family};
 let results=findBirds(scope);
 // Broaden only this result set. Clearing the query restores the current route.
 if(order&&searching&&!results.length){
  scope={};
  results=findBirds(scope);
 }
 renderHeading(scope);
 const rank=sample?'':!scope.order?'order':!scope.family?'family':'';
 const showNames=rank==='family'||searching;
 const sections=new Map();
 if(rank)for(const b of results){
  if(!sections.has(b[rank]))sections.set(b[rank],[]);
  sections.get(b[rank]).push(b);
 }
 const unit=sections.size===1?rank:rank==='order'?'orders':'families';
 $('#total').textContent=rank?sections.size+' '+unit:count(results.length);
 collection.className=rank?'branches':'list';
 if(!rank&&results.length)return previews.list(collection,results,card);
 if(sections.size){
  const rows=[...sections].sort(([a],[b])=>a.localeCompare(b));
  collection.innerHTML=rows.map(([key,items])=>branchRow(rank,key,items,showNames)).join('');
  for(const [j,strip] of all('.samples').entries()){
   const [key,items]=rows[j];
   const selected=Number.isInteger(restore?.preview)?items.findIndex(b=>b.i===restore.preview):-1;
   previews.mount(strip,items.length,i=>sampleLink(items[i],i,showNames),restore?.positions?.[key],selected);
  }
  return;
 }
 collection.innerHTML=(searching&&!nearby.unavailable?
  '<div class="empty"><h2>No matches</h2><button class="outline" data-act="reset">Clear search</button></div>':
  filteredEmpty('No birds for this place and date'));
}

let showPhotos=false,artIndex=0;
const calendar='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function seasonTag(view){
 return inSeason(view)?'<span class="season">In season · '+calendar[nearby.month-1]+'</span>':'';
}
function variants(views){
 const strip=$('#variants'),caption=$('#caption');
 strip.hidden=showPhotos||views.length<2;
 caption.hidden=showPhotos;
 if(showPhotos)return;
 const current=views[artIndex];
 const months=current.months;
 const dates=months?calendar[months[0]-1]+(months.length>1?'–'+calendar[months.at(-1)-1]:''):'';
 const kind=current.label||'View '+(artIndex+1);
 caption.innerHTML='<div><strong>'+esc(kind)+'</strong>'+seasonTag(current)+(dates?'<span>'+dates+'</span>':'')+'</div>'+
  (current.caption?'<p>'+esc(current.caption)+'</p>':'');
 if(strip.hidden)return;
 if(!strip.childElementCount){
  strip.innerHTML=views.map((v,i)=>{
   const label=v.label||'View '+(i+1);
   return `<button data-act="variant" data-i="${i}" aria-label="${esc(label)}, ${i+1} of ${views.length}"><img loading="lazy" ${previews.source("guide/"+v.file)} alt=""><span>${esc(label)}</span>${seasonTag(v)}</button>`;
  }).join('');
  previews.watch(strip);
 }
 for(const [i,button] of [...strip.children].entries())button.setAttribute('aria-pressed',String(i===artIndex));
 const selected=strip.children[artIndex];
 strip.scrollLeft=selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2;
}
// All illustrations and the first photo of each photo-only species have
// a matching 320px preview. Only request it if the full image is slow or fails.
function prepareDetailImage(image){
 const src=image.getAttribute('src');
 image.dataset.preview='thumbs/320/'+src.replace(/^\.\.\//,'');
 const timer=setTimeout(()=>{
  if(image.isConnected&&!image.complete&&image.dataset.preview){
   image.style.background='url("'+image.dataset.preview+'") center / contain no-repeat content-box';
  }
 },350);
 image.addEventListener('load',()=>{
  clearTimeout(timer);
  image.style.removeProperty('background');
  delete image.dataset.preview;
 },{once:true});
}
function picture(){
 const b=activeBird,viewer=$('#viewer'),views=viewsFor(b);
 for(const button of all('.modes button'))button.setAttribute('aria-pressed',String((button.dataset.act==='photos')===showPhotos));
 viewer.classList.toggle('photos',showPhotos);
 const media=showPhotos?img(b,photoIndex)+sizeBadge(b):cover(b,artIndex,true);
 const total=showPhotos?b.photos.length:views.length;
 const type=showPhotos?'photo':'illustration';
 const step=total>1?`<button data-act="prev" class="round prev" aria-label="Previous ${type}">${icon('left')}</button><button data-act="next" class="round next" aria-label="Next ${type}">${icon('right')}</button><span class="num" aria-live="polite">${(showPhotos?photoIndex:artIndex)+1} / ${total}</span>`:'';
 viewer.innerHTML=`<button data-act="expand" class="largePhoto" aria-label="Toggle full image" aria-pressed="${page.classList.contains('big')}">${media}</button>${step}`;
 if(!showPhotos||(!views.length&&photoIndex===0))prepareDetailImage(viewer.querySelector('img'));
 variants(views);
 $('#photoStatus').textContent='';
 let start;
 viewer.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 viewer.ontouchend=e=>{
  if(!start||e.touches.length)return;
  const d=e.changedTouches[0].clientX-start.clientX;
  if(Math.abs(d)>45&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-start.clientY))cycle(d<0?1:-1);
 };
}
function cycle(delta){
 const n=showPhotos?activeBird.photos.length:guideArt[activeBird.id].length;
 if(n<2)return;
 if(showPhotos)photoIndex=(photoIndex+delta+n)%n;
 else artIndex=(artIndex+delta+n)%n;
 const action=document.activeElement?.dataset.act;
 picture();
 if(action==='variant')$('#variants').children[artIndex].focus({preventScroll:true});
 if(['prev','next'].includes(action))$('#viewer [data-act="'+action+'"]').focus({preventScroll:true});
}
const siteTitle=document.title;
const metrics=['Body mass','Bill length','Tail length','Folded wing'];
const measure=(b,k)=>b.size?b.size[k]+(k?' mm':' g'):'—';
function detail(b){
 activeBird=b;photoIndex=0;artIndex=0;showPhotos=!guideIds.has(b.id);
 document.title=b.name+' · Fieldmark';
 page.className='';
 page.innerHTML=`<div class="detailBar">
 <button data-act="close" aria-label="Back">${icon('left')}</button>
 ${showPhotos?'<span></span>':'<div class="modes" role="group" aria-label="View"><button data-act="art">Illustration</button><button data-act="photos">Photos</button></div>'}
 <button data-act="expand" aria-label="Expand image">${icon('expand')}</button>
 </div>
 <div class="spread"><div class="media"><div id="viewer"></div><div id="caption" aria-live="polite"></div><div id="variants" role="group" aria-label="Illustration views"></div><div role="status" id="photoStatus"></div></div>
 <div class="profile"><div class="profileHeading"><div><h1 id="birdName" tabindex="-1">${esc(b.name)}</h1><span class="latin">${esc(b.latin)}</span></div>${star('#bird/'+b.id)}</div>
 <div class="chips">${Object.keys(labels).map(k=>`<button class="chip" data-act="narrow" title="Browse this ${k}" data-key="${k}" data-i="${b.i}">${labels[k]} <b>${esc(b[k])}</b></button>`).join('')}<button class="chip localRate" data-act="settings" data-id="${b.id}" title="Settings" hidden>${icon('pin')}<span></span></button></div>
 <div class="cue">${icon('eye')}<strong>${esc(b.notes[0])}</strong></div>
 ${['Head & bill','Body & wings','Behavior & voice','ID tips'].map((title,k)=>`<section><h4>${title}</h4><p>${esc(b.notes[k+1])}</p></section>`).join('')}
 <section><h4>Measurements</h4><dl><div><dt>Bill to tail</dt><dd>≈ ${lengths[b.i]} in</dd></div>${b.size?metrics.map((title,k)=>`<div><dt>${title}</dt><dd>${measure(b,k)}</dd></div>`).join(''):''}</dl></section>
 </div></div>`;
 picture();
 nearby.profile();
 window.scrollTo(0,0);
 $('#birdName').focus({preventScroll:true});
}
function route(){
 previews.reset();
 dismissRemoval();
 const hash=location.hash;
 const match=hash.match(/^#bird\/(\d+)$/);
 const bird=match&&byID.get(Number(match[1]));
 const settings=hash==='#settings';
 for(const el of all('header,#catalog,footer'))el.hidden=!!bird||settings;
 page.hidden=!bird;
 if(!settings&&!$('#settings').hidden)nearby.leaveSettings();
 $('#settings').hidden=!settings;
 page.replaceChildren();
 activeBird=null;
 if(settings){
  document.title='Settings · Fieldmark';
  nearby.openSettings();
  window.scrollTo(0,0);
  $('#settingsTitle').focus({preventScroll:true});
  return;
 }
 if(bird){
  if(nearby.includes(bird.id))detail(bird);
  else{
   document.title=siteTitle;
   page.className='';
   page.innerHTML=`<div class="detailBar"><button data-act="close" aria-label="Back">${icon('left')}</button></div>`+
     filteredEmpty('Outside this place and date',true);
  }
  return;
 }
 document.title=siteTitle;
 sample=hash==='#sibley';
 const branch=hash.match(/^#(family|order)\/([A-Za-z]+)$/);
 const selected=branch&&birds.find(b=>b[branch[1]]===branch[2]);
 order=selected?.order||'';
 family=branch?.[1]==='family' ? selected?.family||'' : '';
 if(hash&&!sample&&!selected&&!inFavorites()&&hash!=='#orders')history.replaceState(null,'',location.pathname+location.search);
 query.value=history.state?.search||'';
 setSearch(!inFavorites()&&!!query.value);
 renderResults(history.state);
}
function navigate(hash,search='',preview){
 if(page.hidden){
  const positions={};
  for(const strip of all('.samples'))if(strip.scrollLeft)positions[strip.parentElement.dataset.key]=strip.scrollLeft/previews.step(strip);
  history.replaceState({...history.state,search:query.value,positions,preview},'',location.href);
 }
 history.pushState({search,fromGuide:hash==='#settings',fromList:hash.startsWith('#bird/'),fromCatalog:hash==='#favorites'},'',hash);
 route();
 if(!page.hidden||hash==='#settings')return;
 $('.toolbar').focus({preventScroll:true});
 window.scrollTo(0,0);
}
function settingsBack(){
 if(history.state?.fromGuide){history.back();return}
 history.replaceState(null,'','#orders');
 route();
 window.scrollTo(0,0);
}
function closePage(){
 if(history.state?.fromList){history.back();return}
 history.replaceState(null,'',activeBird?'#family/'+activeBird.family:'#orders');
 route();
 window.scrollTo(0,0);
}
function expand(){
 const big=page.classList.toggle('big');
 const control=$('.detailBar [data-act="expand"]');
 control.innerHTML=icon(big?'close':'expand');
 control.setAttribute('aria-label',big?'Fit image':'Expand image');
 $('.largePhoto').setAttribute('aria-pressed',String(big));
 if(!big&&!showPhotos)variants(viewsFor(activeBird));
 window.scrollTo(0,0);
}
const collection=$('#collection');

// Touch and mouse share the drag physics, but use separate event streams.
// A browser can cancel pointer events while the finger is still on the row.
let swipe=null,swiped=false;
function closeRevealed(){
 collection.querySelector('.revealed')?.classList.remove('revealed');
}
function beginSwipe(target,x,y,id,touch){
 swiped=false;
 const row=target.closest('.favorites .card');
 if(!row?.classList.contains('revealed'))closeRevealed();
 if(!row)return;
 const button=row.querySelector('.remove');
 const action=parseFloat(getComputedStyle(row).getPropertyValue('--action'));
 swipe={row,x,y,id,touch,action,key:button.dataset.key,button,
  start:row.classList.contains('revealed')?action:0,
  threshold:Math.min(120,Math.max(90,row.clientWidth*.27))};
}
function moveSwipe(clientX,clientY){
 const {row,x,y,start,threshold,action}=swipe;
 const dx=x-clientX,dy=Math.abs(y-clientY);
 if(!swipe.moving){
  if(Math.max(Math.abs(dx),dy)<6)return;
  if(Math.abs(dx)<=dy){swipe=null;return}
  swiped=swipe.moving=true;
  row.classList.add('swiping');
 }
 // Slow the row after exposing the action. Release resistance at the
 // threshold and tolerate a little recoil as the finger lifts.
 const distance=swipe.distance=Math.max(0,start+dx);
 swipe.armed=distance>=threshold-(swipe.armed?22:0);
 const offset=swipe.armed||distance<=action?distance:action+(distance-action)*.32;
 row.style.setProperty('--slide',Math.min(offset,row.clientWidth)+'px');
 row.classList.toggle('armed',swipe.armed);
}
function finishSwipe(cancelled=false){
 const gesture=swipe;
 swipe=null;
 if(!gesture?.moving)return;
 const {row,distance,armed,key}=gesture;
 if(!cancelled&&armed){
  removeFavorite(key);
  return;
 }
 row.classList.remove('swiping','armed');
 row.style.removeProperty('--slide');
 if(!cancelled)row.classList.toggle('revealed',distance>=24);
}

document.addEventListener('touchstart',event=>{
 if(event.touches.length!==1){finishSwipe(true);return}
 const t=event.touches[0];
 beginSwipe(event.target,t.clientX,t.clientY,t.identifier,true);
},{passive:true});
collection.addEventListener('touchmove',event=>{
 if(!swipe?.touch)return;
 const t=event.touches[0];
 if(event.touches.length!==1||t.identifier!==swipe.id){finishSwipe(true);return}
 moveSwipe(t.clientX,t.clientY);
 if(swipe?.moving&&event.cancelable)event.preventDefault();
},{passive:false});
collection.addEventListener('touchend',event=>{
 if(!swipe?.touch)return;
 const t=event.changedTouches[0];
 if(!t||t.identifier!==swipe.id||event.touches.length){finishSwipe(true);return}
 // Allow a quick flick to finish on release, but don't let a stale lift
 // coordinate undo the last drag. Moving back before release still cancels.
 if(!swipe.moving||swipe.start+swipe.x-t.clientX>swipe.distance)moveSwipe(t.clientX,t.clientY);
 if(!swipe)return;
 const {moving,button,key}=swipe;
 const tapped=!moving&&button.contains(event.target)&&button.contains(document.elementFromPoint(t.clientX,t.clientY));
 if((moving||tapped)&&event.cancelable)event.preventDefault();
 finishSwipe();
 if(tapped)removeFavorite(key);
},{passive:false});
collection.addEventListener('touchcancel',()=>finishSwipe(true));

document.addEventListener('pointerdown',event=>{
 if(!event.isPrimary||event.button!==0||event.pointerType==='touch'&&'ontouchstart' in window)return;
 beginSwipe(event.target,event.clientX,event.clientY,event.pointerId,false);
});
document.addEventListener('pointermove',event=>{
 if(!swipe||swipe.touch||event.pointerId!==swipe.id)return;
 const moving=swipe.moving;
 moveSwipe(event.clientX,event.clientY);
 if(!moving&&swipe?.moving)swipe.row.setPointerCapture(event.pointerId);
});
document.addEventListener('pointerup',event=>{
 if(!swipe||swipe.touch||event.pointerId!==swipe.id)return;
 moveSwipe(event.clientX,event.clientY);
 finishSwipe();
});
document.addEventListener('pointercancel',event=>{
 if(swipe&&!swipe.touch&&event.pointerId===swipe.id)finishSwipe(true);
});
collection.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&event.target.closest('.favorites')){
  const link=event.target.closest('.remove')?.previousElementSibling||collection.querySelector('.revealed .cardMain');
  closeRevealed();
  link?.focus();
 }
});

collection.addEventListener('scroll',event=>{
 if(event.target.matches('.samples'))previews.fill(event.target);
},true);
// Bird preview strips scroll natively on touch. Handle mouse drags separately.
let drag=null;
collection.addEventListener('pointerdown',event=>{
 drag=null;
 const strip=event.target.closest('.samples');
 if(!strip||event.pointerType!=='mouse'||event.button!==0||strip.scrollWidth<=strip.clientWidth)return;
 drag={strip,id:event.pointerId,x:event.clientX,left:strip.scrollLeft};
});
collection.addEventListener('dragstart',event=>{
 if(drag||event.target.closest('.favorites .cardMain'))event.preventDefault();
});
collection.addEventListener('pointermove',event=>{
 if(!drag||event.pointerId!==drag.id||!event.buttons)return;
 const dx=event.clientX-drag.x;
 if(!drag.moved){
  if(Math.abs(dx)<5)return;
  drag.moved=true;
  drag.strip.setPointerCapture(drag.id);
  drag.strip.classList.add('dragging');
 }
 drag.strip.scrollLeft=drag.left-dx;
});
collection.addEventListener('lostpointercapture',event=>{
 if(drag?.id===event.pointerId)drag.strip.classList.remove('dragging');
});
// Keep one tab stop per strip, including when returning from a profile.
collection.addEventListener('focusin',event=>{
 const link=event.target.closest('.sample');
 if(!link)return;
 previews.measure(link.parentElement);
 if(link.tabIndex===0)return;
 link.parentElement.querySelector('[tabindex="0"]').tabIndex=-1;
 link.tabIndex=0;
});
collection.addEventListener('keydown',event=>{
 const strip=event.target.closest('.branch')?.querySelector('.samples');
 if(!strip||!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.metaKey||event.ctrlKey)return;
 const link=event.target.closest('.sample');
 if(link){
  event.preventDefault();
  previews.move(link,event.key==='ArrowRight'?1:-1);
  return;
 }
 if(strip.scrollWidth<=strip.clientWidth)return;
 event.preventDefault();
 const step=previews.step(strip);
 strip.scrollBy({left:event.key==='ArrowRight'?step:-step});
});
document.addEventListener('click',event=>{
 // Some touch browsers synthesize a link click after a horizontal drag.
 if(swiped&&event.detail&&event.target.closest('.favorites')){event.preventDefault();return}
 const dragged=drag?.moved&&event.detail&&event.target.closest('.branch')===drag.strip.closest('.branch');
 drag=null;
 if(dragged){event.preventDefault();return}
 const e=event.target.closest('[data-act]');
 if(!e)return;
 const {act,key}=e.dataset,i=Number(e.dataset.i);
 switch(act){
 case 'search':if($('#searchRow').hidden)openSearch();else closeSearch();break;
 case 'closeSearch':closeSearch();break;
 case 'settings':navigate('#settings');break;
 case 'settingsBack':settingsBack();break;
 case 'favorite':
  if(favorites.has(key))favorites.delete(key);
  else favorites.add(key);
  saveFavorites();
  break;
 case 'removeFavorite':
  removeFavorite(key);
  if(!event.detail)$('#removal button').focus({preventScroll:true});
  break;
 case 'undoRemoval':undoRemoval();break;
 case 'askFavorites':askFavorites();break;
 case 'clearFavorites':
  if(favorites.size&&window.confirm(nearby.month?'Clear all favorites, including hidden ones? This cannot be undone.':'Clear all favorites? This cannot be undone.')){
   dismissRemoval();
   favorites.clear();
   saveFavorites();
   $('.toolbar').focus();
  }
  break;
 case 'browse':
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(history.state?.fromCatalog)history.back();
  else navigate('#orders');
  break;
 case 'detail':
  if(e.matches('a')&&(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
  event.preventDefault();
  navigate('#bird/'+birds[i].id,'',e.matches('.sample')?i:undefined);
  break;
 case 'close':closePage();break;
 case 'photos':case 'art':
  showPhotos=act==='photos';picture();window.scrollTo(0,0);break;
 case 'narrow':{
  const b=birds[i];
  navigate(key==='order'?'#order/'+b.order:'#family/'+b.family,key==='genus'?b.genus:'');
  break;
 }
 case 'reset':query.value='';renderResults();break;
 case 'branch':{
  if(e.closest('.revealed')){
   event.preventDefault();
   closeRevealed();
   return;
  }
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const destination=e.getAttribute('href');
  navigate(destination,destination.startsWith('#order/')&&e.matches('.branchTitle')?query.value:'');
  break;
 }
 case 'variant':artIndex=i;picture();break;
 case 'prev':cycle(-1);break;
 case 'next':cycle(1);break;
 case 'expand':expand();break;
 }
});
document.addEventListener('error',e=>{
 const node=e.target;
 if(node.tagName!=='IMG'||previews.fallback(node)||node.dataset.bird===undefined)return;
 const b=birds[node.dataset.bird];
 if(node.dataset.preview){
  node.src=node.dataset.preview;
  delete node.dataset.preview;
  return;
 }
 if(node.src.includes('/large.')){node.src=node.src.replace('/large.','/medium.');return}
 if(node.closest('.plate')){
  if(node.closest('#viewer')){
   showPhotos=true;
   $('.modes')?.setAttribute('hidden','');
   picture();
   return;
  }
  if(node.dataset.fallback)return;
  node.dataset.fallback='true';
  node.closest('.plate').className='plate snapshot';
  node.alt=b.name;
  node.src=imageSrc(b.photos[0]);
  return;
 }
 if(!node.matches('.photo'))return;
 if(node.closest('#viewer')&&photoIndex!==0){
  photoIndex=0;picture();$('#photoStatus').textContent='Photo unavailable. Showing the first photo.';return;
 }
 node.alt='Photo unavailable · '+b.name;
},true);
document.addEventListener('keydown',e=>{
 if(!$('#settings').hidden){if(e.key==='Escape')settingsBack();return}
 if(!page.hidden&&!activeBird){if(e.key==='Escape')closePage();return}
 if(activeBird){
  if(e.key==='Escape'){if(page.classList.contains('big'))expand();else closePage()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();cycle(e.key==='ArrowRight'?1:-1)}
 }
 if(activeBird||inFavorites())return;
 if(e.key==='Escape'&&!$('#searchRow').hidden){e.preventDefault();closeSearch()}
 if(e.key==='/'&&document.activeElement!==query&&!e.ctrlKey&&!e.metaKey){e.preventDefault();openSearch()}
});
query.oninput=()=>{renderResults();window.scrollTo(0,0)};
query.onkeydown=e=>{if(e.key==='Enter'){query.blur();window.scrollTo(0,0)}};
window.addEventListener('popstate',route);
nearby.start(()=>{
 if(location.hash==='#settings')return;
 if(!page.hidden)route();
 else renderResults();
},settingsBack);
route();
