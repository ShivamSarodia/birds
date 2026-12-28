'use strict';
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const paths={
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v5m0-9v.4',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M4 5h.4M4 12h.4M4 19h.4M9 5h12M9 12h12M9 19h12',
 down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
 check:'M4 12l5 5L20 6',close:'M6 6l12 12M18 6 6 18',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 eye:'M2 12Q6 5 12 5T22 12Q18 19 12 19T2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
};
const icon=id=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
all('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon));
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const modal=$('#modal'),query=$('#query');
const labels={order:'Order',family:'Family',genus:'Genus'};
const emptyFilters={order:'',family:'',genus:''};
let filters={...emptyFilters},layout='list',limit=36,results=[];
let activeBird,photoIndex=0;
const byID=new Map(birds.map(b=>[b.id,b]));
const featured=[54,104,461,685,360,381,13,338,458,575,614,526,444,446,450,494,317,318,319,320,346,347,565,566];
const sorted=birds.slice().sort((a,b)=>a.name.localeCompare(b.name));
const initial=featured.map(i=>birds[i]).concat(sorted.filter(b=>!featured.includes(b.i)));
const imageSrc=p=>p[3]||'../photos/'+p[0]+'.webp';
const img=(b,j=0,cls='photo',lazy=true)=>`<img class="${cls}" src="${esc(imageSrc(b.photos[j]))}" data-bird="${b.i}" alt="${esc(b.name)}" ${lazy?'loading="lazy"':''} decoding="async">`;
const name=b=>`<span class="speciesName">${esc(b.name)}</span><span class="latin">${esc(b.latin)}</span>`;
const count=n=>n.toLocaleString('en-US')+' species';
const plural={order:'orders',family:'families',genus:'genera'};
const searchData=birds.map(b=>[normalize(b.name),normalize([b.latin,...b.other].join(' ')),normalize([b.order,b.family,b.group,b.genus].join(' '))]);
function fits(b,skip=''){
 return Object.keys(filters).every(k=>k===skip||!filters[k]||filters[k]===b[k]);
}
function findBirds(){
 const q=normalize(query.value), terms=q.split(' ');
 const filtered=Object.values(filters).some(Boolean);
 if(!q)return filtered?sorted.filter(b=>fits(b)):initial;
 const ranks=b=>{
  const [common,aliases,tax]=searchData[b.i];
  if(common===q)return 0;
  if(common.includes(q))return 1;
  if(aliases.includes(q))return 2;
  const s=[common,aliases,tax].join(' ');
  return terms.every(t=>s.includes(t)||t.endsWith('s')&&s.includes(t.slice(0,-1)))?3:4;
 };
 const matches=sorted.filter(b=>fits(b)&&ranks(b)<4).sort((a,b)=>ranks(a)-ranks(b));
 // Broad order descriptions should never add unrelated families to a species search.
 if(matches.length||layout==='grid')return matches;
 return sorted.filter(b=>fits(b)&&normalize(orderNames[b.order]).includes(q));
}
function filterButtons(){
 $('#filters').innerHTML=Object.keys(labels).map(k=>`<button class="filter ${filters[k]?'on':''}" data-act="pick" data-key="${k}" aria-haspopup="dialog" aria-label="${labels[k]} filter, ${esc(filters[k]||'all')}"><span>${esc(filters[k]||'All '+plural[k])}</span>${icon('down')}</button>`).join('');
}
function card(b){
 return `<article class="card"><button class="cardMain" data-act="detail" data-i="${b.i}" aria-label="View ${esc(b.name)}">${img(b,layout==='list'?examplePhotos[b.i]:0)}<span class="cardText">${name(b)}</span>${layout==='list'?'<span class="extra">'+esc(b.notes[0])+'</span>':''}</button></article>`;
}
function describeFilters(){
 const filtered=!!query.value||(layout==='grid'&&Object.values(filters).some(Boolean));
 $('#applied').innerHTML=filtered?`<button data-act="reset" class="link">${icon('close')}${layout==='list'?'Clear search':'Clear filters'}</button>`:'';
}
// The rank is a property of the entire search result, independent of pagination.
function differingRank(list){
 return Object.keys(labels).find(k=>list.some(b=>b[k]!==list[0][k]));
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
// The guide uses stable checklist indices for hand-picked examples. Pick across
// families for orders and across different field marks within larger families.
const exampleChoices={
 Accipitriformes:[360,342,350,343], Apodiformes:[104,98,108,96],
 Charadriiformes:[123,242,211,147], Galliformes:[54,56,62,60],
 Gruiformes:[113,119,115,118], Passeriformes:[461,565,668,437],
 Pelecaniformes:[326,338,323,332], Procellariiformes:[267,299,276,282],
 Strigiformes:[366,363,370,365], Suliformes:[319,312,308,316],
 Anatidae:[23,9,45,13], Phasianidae:[56,60,62,63],
 Podicipedidae:[65,69,68,70], Columbidae:[75,80,76,79],
 Cuculidae:[82,84,81,83], Caprimulgidae:[88,86,92,87],
 Apodidae:[98,96,93,95], Trochilidae:[104,108,105,103],
 Rallidae:[119,118,115,117], Charadriidae:[131,127,139,133],
 Scolopacidae:[144,164,182,147], Alcidae:[195,211,209,197],
 Laridae:[242,221,225,239], Gaviidae:[259,256,258,260],
 Diomedeidae:[267,266,269,261], Hydrobatidae:[276,279,271,281],
 Procellariidae:[299,282,305,301], Sulidae:[312,315,314,311],
 Ardeidae:[338,332,334,335], Accipitridae:[360,350,347,343],
 Strigidae:[366,370,365,374], Picidae:[381,393,389,386],
 Falconidae:[398,401,396,399], Psittacidae:[407,403,405,406],
 Tyrannidae:[437,439,418,411], Vireonidae:[444,450,442,446],
 Corvidae:[461,466,458,465], Paridae:[472,471,470,469],
 Hirundinidae:[482,478,483,479], Phylloscopidae:[488,487,486,489],
 Troglodytidae:[508,514,506,512], Mimidae:[523,519,522,520],
 Turdidae:[526,537,532,527], Muscicapidae:[542,539,546,544],
 Motacillidae:[557,553,555,554], Fringillidae:[565,573,575,566],
 Calcariidae:[576,580,577,579], Passerellidae:[596,611,595,607],
 Icteridae:[627,632,622,634], Parulidae:[668,644,673,652],
 Cardinalidae:[689,685,691,690]
};
// Use alternate guide photos where the cover is a nest, a distant flock,
// or a less recognizable plumage. Each value indexes the species' own photos.
const examplePhotos={
 9:2,23:2,45:3,53:1,65:2,80:1,82:2,92:1,93:2,98:2,113:1,115:1,119:3,
 127:3,139:2,239:3,242:1,260:2,279:3,281:1,299:2,301:3,305:3,312:1,
 319:1,320:3,332:1,338:2,339:1,342:1,350:2,363:3,366:1,398:1,403:1,
 406:2,407:1,439:2,474:3,483:3,499:2,505:1,512:2,524:1,537:2,549:1,
 555:2,565:3,575:1,582:3,607:2,627:3,634:2
};
function examples(key,items){
 const ids=exampleChoices[key]||exampleChoices[items[0].family]||[];
 const preferred=ids.map(i=>birds[i]).filter(b=>items.includes(b));
 return [...new Set([...preferred,...items])].slice(0,4);
}
const numberOf=(n,rank)=>n+' '+(n===1?rank:plural[rank]);
function branchRow(rank,key,items){
 const isOrder=rank==='order';
 const common=isOrder?orderNames[key]:items[0].group;
 const familyCount=new Set(items.map(b=>b.family)).size;
 const info=isOrder?numberOf(familyCount,'family')+' · '+count(items.length):count(items.length);
 const samples=examples(key,items);
 return `<a href="#${rank}/${esc(key)}" class="branch" data-act="branch" data-key="${esc(key)}">
   <span class="branchTitle"><strong>${esc(key)}</strong><span>${esc(common)}</span><small>${info}</small></span>
   <span class="samples">${samples.map(b=>`<span class="sample">${img(b,examplePhotos[b.i])}<span>${esc(b.name)}</span></span>`).join('')}</span>
   ${icon('right')}
  </a>`;
}
function renderHierarchy(){
 const {order,family}=filters;
 const rank=!order?'order':!family?'family':'';
 const trail=[['#orders','All orders']];
 if(order)trail.push(['#order/'+order,order]);
 if(family)trail.push(['#family/'+family,family]);
 $('#trail').innerHTML=trail.map(([href,label],i)=>i===trail.length-1
    ?`<strong aria-current="page">${i?esc(label):'Orders'}</strong>`
    :`<a data-act="branch" href="${href}">${esc(label)}</a>${icon('right')}`).join('');
 const sections=new Map();
 if(rank)for(const b of results){
  if(!sections.has(b[rank]))sections.set(b[rank],[]);
  sections.get(b[rank]).push(b);
 }
 $('#total').textContent=(rank?numberOf(sections.size,rank)+' · ':'')+count(results.length);
 const collection=$('#collection');
 collection.className=rank?'branches':'list';
 const rows=rank?[...sections].sort(([a],[b])=>a.localeCompare(b)).map(([k,items])=>branchRow(rank,k,items))
   :results.map(card);
 const description=family?birds.find(b=>b.family===family).group:orderNames[order];
 $('#levelName').textContent=description||'';
 $('#levelName').hidden=!description;
 collection.innerHTML=rows.join('')||'<div class="empty"><h2>No birds found</h2><p>Try another name within this group.</p><button class="outline" data-act="reset">Clear search</button></div>';
 $('#more').replaceChildren();
}

let grouped=false;
try{grouped=localStorage.getItem('fieldmark.group')==='true'}catch{}
let groups=new Map();
function updateGroupButton(rank){
 const btn=$('#group');
 btn.setAttribute('aria-pressed',grouped);
 btn.querySelector('span').textContent=rank?'Group by '+rank:'Auto-group';
 btn.title=grouped?'Turn off automatic grouping':'Group by the highest taxonomic rank that differs among these birds';
}
function groupSection(key,items,rank){
 const label=rank==='order'?orderNames[key]:rank==='family'?items[0].group:items[0].family;
 const shown=results.length<=36?items.length:Math.min(items.length,4);
 return `<details class="taxon" data-group="${esc(key)}" open>
   <summary>${icon('down')}<span class="taxonName"><strong>${esc(key)}</strong><span>${esc(label)}</span></span>
    <span class="groupCount">${count(items.length)}</span>
   </summary>
   <div class="${layout}">${items.slice(0,shown).map(card).join('')}</div>
   ${shown<items.length?`<button class="groupMore outline" data-act="groupMore" aria-label="Show all ${items.length} species in ${esc(key)}">Show all ${items.length} ${icon('down')}</button>`:''}
  </details>`;
}
function renderGroups(rank,keep){
 const container=$('#collection');
 const wasOpen=new Set(),fullyShown=new Set();
 if(keep){
  for(const section of all('.taxon')){
   if(section.open)wasOpen.add(section.dataset.group);
   if(!section.querySelector('.groupMore'))fullyShown.add(section.dataset.group);
  }
 }
 const buckets=new Map();
 for(const b of results){
  const key=b[rank];
  if(!buckets.has(key))buckets.set(key,[]);
  buckets.get(key).push(b);
 }
 groups=new Map([...buckets].sort(([a],[b])=>a.localeCompare(b)));
 container.className='grouped';
 container.innerHTML=`<div class="groupBar"><span>${groups.size} ${plural[rank]}</span><button class="link" data-act="fold">Collapse all</button></div>`+
  [...groups].map(([key,items])=>groupSection(key,items,rank)).join('');
 if(keep)for(const section of all('.taxon')){
  section.open=wasOpen.has(section.dataset.group);
  if(fullyShown.has(section.dataset.group))expandGroup(section);
 }
 updateFold();
}
function expandGroup(section){
 const more=section.querySelector('.groupMore');
 if(!more)return;
 const cards=section.querySelector('.grid,.list');
 const start=cards.childElementCount;
 cards.insertAdjacentHTML('beforeend',groups.get(section.dataset.group).slice(start).map(card).join(''));
 if(document.activeElement===more)cards.children[start].querySelector('.cardMain').focus({preventScroll:true});
 more.remove();
}
function updateFold(){
 const fold=$('[data-act="fold"]');
 if(fold)fold.textContent=$('.taxon[open]')?'Collapse all':'Expand all';
}
$('#collection').addEventListener('toggle',updateFold,true);
function renderResults(keep=false){
 if(!keep)limit=36;
 results=findBirds();
 describeFilters();
 $('#total').textContent=count(results.length);
 for(const type of ['grid','list'])$('[data-act="'+type+'"]').setAttribute('aria-pressed',layout===type);
 const list=layout==='list';
 $('.toolbar').classList.toggle('hierarchy',list);
 $('#trail').hidden=!list;
 $('#filters').hidden=list;
 $('#group').hidden=list;
 $('#levelName').hidden=true;
 if(list){renderHierarchy();return}
 const rank=differingRank(results);
 updateGroupButton(rank);
 if(grouped&&rank){
  renderGroups(rank,keep);
  $('#more').replaceChildren();
  return;
 }
 groups.clear();
 $('#collection').className=layout;
 $('#collection').innerHTML=results.slice(0,limit).map(card).join('')||`<div class="empty"><h2>No birds found</h2><p>Try another name or clear the current filters.</p><button data-act="reset" class="outline">Show all birds</button></div>`;
 if(grouped&&results.length>1){
  $('#collection').insertAdjacentHTML('afterbegin',`<div class="singleGenus">All ${results.length} species share the genus <i>${esc(results[0].genus)}</i>.</div>`);
 }
 renderMore();
}
function renderMore(){
 $('#more').innerHTML=limit<results.length?`<button class="outline" data-act="more">Show ${Math.min(36,results.length-limit)} more ${icon('down')}</button>`:'';
}
function openModal(cls,content){
 modal.className=cls;
 modal.innerHTML=`<button class="round close" data-act="close" aria-label="Close">${icon('close')}</button>`+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function pick(k){
 const options=new Map();
 for(const b of birds.filter(b=>fits(b,k))){
  if(!options.has(b[k]))options.set(b[k],{n:0,sub:k==='family'?b.group:'',id:b.i});
  options.get(b[k]).n++;
 }
 const vals=[...options.keys()].sort();
 openModal('picker',`<div class="pickHead"><h2 id="modalTitle">Filter by ${k}</h2></div><label class="search">${icon('search')}<input id="find" type="search" placeholder="Search ${plural[k]}" aria-label="Search ${plural[k]}" autocomplete="off" autocorrect="off" spellcheck="false"></label><div id="options"></div>`);
 const input=$('#find');
 function fill(){
  const q=normalize(input.value);
  const show=vals.filter(v=>normalize(v+' '+options.get(v).sub).includes(q));
  $('#options').innerHTML=(q?show:['',...show]).map(v=>{
   const o=options.get(v);
   return `<button class="option" data-act="choose" data-key="${k}" data-value="${esc(v)}" aria-pressed="${v===filters[k]}"><span>${esc(v||'All '+plural[k])}${o?.sub?'<small>'+esc(o.sub)+'</small>':''}</span>${v===filters[k]?icon('check'):o?'<span class="sub">'+o.n+'</span>':''}</button>`;
  }).join('')||'<p class="sub">No matches within the selected filters.</p>';
  $('#options').scrollTop=0;
 }
 input.oninput=fill;input.onkeydown=e=>{if(e.key==='Enter')$('#options button')?.click()};
 fitPicker();
 fill();input.focus();
}
function fitPicker(){
 // Keep the options in the usable part of the screen above a phone keyboard.
 const viewport=window.visualViewport;
 if(viewport){
  const position=()=>{
   modal.style.setProperty('--vh',viewport.height+'px');
   modal.style.setProperty('--top',viewport.offsetTop+'px');
  };
  position();
  viewport.addEventListener('resize',position);
  viewport.addEventListener('scroll',position);
  modal.addEventListener('close',()=>{
   viewport.removeEventListener('resize',position);
   viewport.removeEventListener('scroll',position);
  },{once:true});
 }
}
function picture(){
 const b=activeBird;
 $('#viewer').innerHTML=`<button data-act="expand" class="largePhoto" aria-label="Toggle full photo">${img(b,photoIndex,'photo',false)}${icon('expand')}</button><button data-act="prev" class="round prev" aria-label="Previous photo">${icon('left')}</button><button data-act="next" class="round next" aria-label="Next photo">${icon('right')}</button><span class="num">${photoIndex+1} / 4</span>`;
 $('#photoStatus').textContent='';
 let start;
 $('#viewer').ontouchstart=e=>{start=e.touches[0].clientX};
 $('#viewer').ontouchend=e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>45)cycle(d<0?1:-1)};
}
function cycle(delta){photoIndex=(photoIndex+delta+4)%4;picture()}
const metrics=['Body mass','Bill length','Tail length','Wing length','Bill depth'];
const measure=(b,k)=>b.size?b.size[k]+(k?' mm':' g'):'—';
function detail(b,position=0){
 activeBird=b;photoIndex=position;
 openModal('detail',`<div id="viewer"></div><div role="status" id="photoStatus"></div>
 <div class="profile"><h2 id="modalTitle">${esc(b.name)}</h2><span class="latin">${esc(b.latin)}</span>
 <div class="chips">${Object.keys(labels).map(k=>`<button class="chip" data-act="narrow" title="Browse this ${k}" data-key="${k}" data-i="${b.i}">${labels[k]} <b>${esc(b[k])}</b></button>`).join('')}</div>
 <div class="cue">${icon('eye')}<strong>${esc(b.notes[0])}</strong></div>
 ${['Head & bill','Body & wings','Behavior & voice','Watch out'].map((title,k)=>`<section><h4>${title}</h4><p>${esc(b.notes[k+1])}</p></section>`).join('')}
 ${b.size?`<section><h4>Average measurements</h4><dl>${metrics.slice(0,4).map((title,k)=>`<div><dt>${title}</dt><dd>${measure(b,k)}</dd></div>`).join('')}</dl><small>Wing length measures one folded wing.</small></section>`:''}
 <div class="tools"><button data-act="narrow" data-key="family" data-i="${b.i}" class="link">Browse ${esc(b.family)}</button></div></div>`);
 picture();
}
function about(){
 openModal('aboutModal',`<h2 id="modalTitle">About Fieldmark</h2><p>Explore the 696 species on California’s October 2026 checklist. It includes established introductions and rare visitors. Some birds have only a handful of state records.</p>
 <h3>Browsing birds</h3><p>In list view, choose an order and then a family to see its species. Select a name in the path above the list to go back.</p>
 <p>In grid view, turn on grouping to organize all matches by order. If every bird shares an order, the guide groups by family, then by genus. Birds in the same genus stay together in one list. Tap a group heading to fold or reopen it.</p>
 <p>Use several clues together. Age, sex, season, wear and lighting can all change what you see. Field notes describe tendencies, and some birds can’t be separated from a photo alone.</p>
 <p><a href="licenses.html" target="_blank" rel="noopener">Licenses</a></p>`);
}
// List navigation has one level per URL. Never infer a selection just because
// one result remains. Grid filters stay separate from the current list path.
let gridFilters={...emptyFilters},listHash='#orders';
function route(){
 if(modal.open)modal.close();
 const hash=location.hash;
 const match=hash.match(/^#bird\/(\d+)$/);
 const bird=match&&byID.get(Number(match[1]));
 const branch=hash.match(/^#(family|order)\/([A-Za-z]+)$/);
 const selected=bird||(branch&&birds.find(b=>b[branch[1]]===branch[2]));
 if(layout==='grid')gridFilters=filters;
 layout=hash==='#grid'?'grid':'list';
 if(layout==='list'){
  filters={...emptyFilters};
  if(selected){
   filters.order=selected.order;
   if(bird||branch[1]==='family')filters.family=selected.family;
  }
  listHash=filters.family?'#family/'+filters.family:filters.order?'#order/'+filters.order:'#orders';
  if(hash&&!selected&&hash!=='#orders')history.replaceState(null,'',location.pathname+location.search);
 }else filters=gridFilters;
 query.value=history.state?.search||'';
 filterButtons();
 renderResults();
 if(bird)detail(bird);
}
function navigate(hash,search=''){
 history.replaceState({search:query.value},'',location.href);
 history.pushState({search},'',hash);
 route();
 const toolbar=$('.toolbar');
 toolbar.focus({preventScroll:true});
 if(toolbar.parentElement.getBoundingClientRect().top<0)toolbar.parentElement.scrollIntoView({block:'start'});
}
modal.addEventListener('close',()=>{
 if(!modal.open && location.hash.startsWith('#bird/')){
  history.replaceState(null,'',listHash);
 }
});
function reset(k,b){
 if(layout==='list'){
  if(k)navigate(k==='order'?'#order/'+b.order:'#family/'+b.family,k==='genus'?b.genus:'');
  else {query.value='';renderResults()}
  return;
 }
 filters={...emptyFilters};
 if(k)filters[k]=b[k];
 query.value='';
 filterButtons();renderResults();
}
document.addEventListener('click',event=>{
 const e=event.target.closest('[data-act]');
 if(!e)return;
 const {act,key,value}=e.dataset,i=Number(e.dataset.i);
 switch(act){
 case 'about':about();break;
 case 'detail':detail(birds[i]);break;
 case 'close':modal.close();break;
 case 'pick':pick(key);break;
 case 'narrow':modal.close();reset(key,birds[i]);break;
 case 'choose':filters[key]=value;modal.close();filterButtons();renderResults();break;
 case 'reset':reset();break;
 case 'branch':{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const destination=e.getAttribute('href');
  navigate(destination,destination.startsWith('#order/')&&!filters.order?query.value:'');
  break;
 }
 case 'grid':case 'list':
  if(layout!==act)navigate(act==='grid'?'#grid':listHash,query.value);
  break;
 case 'group':
  grouped=!grouped;
  try{localStorage.setItem('fieldmark.group',String(grouped))}catch{}
  renderResults();break;
 case 'groupMore':expandGroup(e.closest('.taxon'));break;
 case 'fold':{
  const open=!$('.taxon[open]');
  for(const section of all('.taxon'))section.open=open;
  updateFold();break;
 }
 case 'more':
  $('#collection').insertAdjacentHTML('beforeend',results.slice(limit,limit+36).map(card).join(''));
  limit+=36;renderMore();break;
 case 'prev':cycle(-1);break;
 case 'next':cycle(1);break;
 case 'expand':modal.classList.toggle('big');modal.scrollTop=0;break;
 }
});
document.addEventListener('error',e=>{
 const node=e.target;
 if(node.tagName!=='IMG'||node.dataset.bird===undefined)return;
 const b=birds[node.dataset.bird];
 if(node.src.includes('/large.')){node.src=node.src.replace('/large.','/medium.');return}
 if(node.closest('.branches,.list')&&node.src!==new URL(imageSrc(b.photos[0]),document.baseURI).href){
  node.src=imageSrc(b.photos[0]);return;
 }
 if(node.closest('#viewer')&&photoIndex!==0){
  photoIndex=0;picture();$('#photoStatus').textContent='Photo unavailable. Showing the first photo.';return;
 }
 node.alt='Photo unavailable · '+b.name;
},true);
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
document.addEventListener('keydown',e=>{
 if(modal.open&&modal.classList.contains('detail')){
  if(e.key==='ArrowRight')cycle(1);
  if(e.key==='ArrowLeft')cycle(-1);
 }
 if(e.key==='/'&&!modal.open&&document.activeElement!==query&&!e.ctrlKey&&!e.metaKey){e.preventDefault();query.focus()}
});
query.oninput=()=>renderResults();
query.onkeydown=e=>{if(e.key==='Enter'){query.blur();$('.toolbar').parentElement.scrollIntoView({block:'start'})}};
window.addEventListener('popstate',route);
route();
