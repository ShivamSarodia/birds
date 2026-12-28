'use strict';
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const paths={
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
const featured=[54,104,461,685,360,381,13,338,458,575,614,526,444,446,450,494,317,318,319,320,346,347,565,566];
const byName=(a,b)=>a.name.localeCompare(b.name);
const byGenus=(a,b)=>a.genus.localeCompare(b.genus)||byName(a,b);
const sorted=birds.slice().sort(byName);
const initial=featured.map(i=>birds[i]).concat(sorted.filter(b=>!featured.includes(b.i)));
const imageSrc=p=>p[3]||'../photos/'+p[0]+'.webp';
const img=(b,j)=>`<img class="photo" src="${esc(imageSrc(b.photos[j]))}" data-bird="${b.i}" alt="${esc(b.name)}">`;
function sizeBadge(b){
 const inches=lengths[b.i];
 const level=1+[4,7,12,22].filter(n=>inches>n).length;
 const label='Approximate adult length, bill to tail: '+inches+' inches';
 return `<span class="sizeBadge" title="${label}" aria-label="${label}"><span class="bars" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i class="${n<=level?'filled':''}" style="height:${2+n*1.7}px"></i>`).join('')}</span>${inches}″</span>`;
}
function cover(b,index=0){
 const art=guideArt[b.id]?.[index];
 const src=art?'guide/'+art.file:imageSrc(b.photos[examplePhotos[b.i]||0]);
 return `<span class="plate ${art?'art':'snapshot'}"><img src="${esc(src)}" data-bird="${b.i}" alt="${esc(b.name)}${art?' · '+esc(art.label||'Illustration')+' · David Allen Sibley':''}" loading="lazy">${sizeBadge(b)}</span>`;
}
const name=b=>`<span class="speciesName">${esc(b.name)}</span><span class="latin">${esc(b.latin)}</span>`;
const count=n=>n.toLocaleString('en-US')+' species';
const searchData=birds.map(b=>[normalize(b.name),normalize([b.latin,...b.other].join(' ')),normalize([b.order,b.family,b.group,b.genus].join(' '))]);
function findBirds(){
 const q=normalize(query.value), terms=q.split(' ');
 if(!q&&!order&&!sample)return initial;
 const within=sample?[...guideIds].map(id=>byID.get(id)):sorted.filter(b=>(!order||b.order===order)&&(!family||b.family===family));
 if(family||sample)within.sort(byGenus);
 if(!q)return within;
 const ranks=b=>{
  const [common,aliases,tax]=searchData[b.i];
  if(common===q)return 0;
  if(common.includes(q))return 1;
  if(aliases.includes(q))return 2;
  const s=[common,aliases,tax].join(' ');
  return terms.every(t=>s.includes(t)||t.endsWith('s')&&s.includes(t.slice(0,-1)))?3:4;
 };
 const matches=within.filter(b=>ranks(b)<4).sort((a,b)=>ranks(a)-ranks(b));
 // Broad order descriptions should never add unrelated families to a species search.
 if(matches.length)return matches;
 return within.filter(b=>normalize(orderNames[b.order]).includes(q));
}
function card(b){
 return `<article class="card"><button class="cardMain" data-act="detail" data-i="${b.i}" aria-label="View ${esc(b.name)}">${cover(b)}<span class="cardText">${name(b)}</span><span class="extra">${esc(b.notes[0])}</span></button></article>`;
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
function examples(key,items){
 const ids=exampleChoices[key]||exampleChoices[items[0].family]||[];
 const preferred=ids.map(i=>birds[i]).filter(b=>items.includes(b));
 return [...new Set([...preferred,...items])];
}
function branchRow(rank,key,items){
 const isOrder=rank==='order';
 const common=isOrder?orderNames[key]:items[0].group;
 const samples=examples(key,items);
 return `<a href="#${rank}/${esc(key)}" class="branch" aria-label="${esc(key)} · ${esc(common)}" data-act="branch" data-key="${esc(key)}">
   <span class="branchTitle"><strong>${esc(key)}</strong><span>${esc(common)}</span></span>
   <span class="samples">${samples.map(b=>`<span class="sample">${cover(b)}<span>${esc(b.name)}</span></span>`).join('')}</span>
   ${icon('right')}
  </a>`;
}
function renderResults(){
 const results=findBirds();
 const rank=sample?'':!order?'order':!family?'family':'';
 const trail=[['#orders','Orders']];
 if(sample)trail.push(['#sibley','Sibley']);
 if(order)trail.push(['#order/'+order,order]);
 if(family)trail.push(['#family/'+family,family]);
 $('#trail').innerHTML=trail.map(([href,label],i)=>i===trail.length-1
    ?`<strong aria-current="page">${esc(label)}</strong>`
    :`<a data-act="branch" href="${href}">${esc(label)}</a>${icon('right')}`).join('');
 const sections=new Map();
 if(rank)for(const b of results){
  if(!sections.has(b[rank]))sections.set(b[rank],[]);
  sections.get(b[rank]).push(b);
 }
 $('#total').textContent=count(results.length);
 collection.className=rank?'branches':'list';
 const rows=rank?[...sections].sort(([a],[b])=>a.localeCompare(b)).map(([k,items])=>branchRow(rank,k,items))
   :results.map(card);
 const description=family?birds.find(b=>b.family===family).group:orderNames[order];
 $('#levelName').textContent=description||'';
 $('#levelName').hidden=!description;
 collection.innerHTML=rows.join('')||'<div class="empty"><h2>No matches</h2><button class="outline" data-act="reset">Clear search</button></div>';
}

let showPhotos=false,artIndex=0;
const calendar='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function variants(views){
 const strip=$('#variants'),caption=$('#caption');
 strip.hidden=showPhotos||views.length<2;
 caption.hidden=showPhotos;
 if(showPhotos)return;
 const current=views[artIndex];
 const months=current.months;
 const dates=months?calendar[months[0]-1]+(months.length>1?'–'+calendar[months.at(-1)-1]:''):'';
 const kind=current.label||'View '+(artIndex+1);
 caption.innerHTML='<div><strong>'+esc(kind)+'</strong>'+(dates?'<span>'+dates+'</span>':'')+'</div>'+
  (current.caption?'<p>'+esc(current.caption)+'</p>':'');
 if(strip.hidden)return;
 if(!strip.childElementCount){
  strip.innerHTML=views.map((v,i)=>{
   const label=v.label||'View '+(i+1);
   return `<button data-act="variant" data-i="${i}" aria-label="${esc(label)}, ${i+1} of ${views.length}"><img loading="lazy" src="guide/${esc(v.file)}" alt=""><span>${esc(label)}</span></button>`;
  }).join('');
 }
 for(const [i,button] of [...strip.children].entries())button.setAttribute('aria-pressed',String(i===artIndex));
 const selected=strip.children[artIndex];
 strip.scrollLeft=selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2;
}
function picture(){
 const b=activeBird,viewer=$('#viewer'),views=guideArt[b.id]||[];
 for(const button of all('.modes button'))button.setAttribute('aria-pressed',String((button.dataset.act==='photos')===showPhotos));
 viewer.classList.toggle('photos',showPhotos);
 const media=showPhotos?img(b,photoIndex)+sizeBadge(b):cover(b,artIndex);
 const total=showPhotos?b.photos.length:views.length;
 const type=showPhotos?'photo':'illustration';
 const step=total>1?`<button data-act="prev" class="round prev" aria-label="Previous ${type}">${icon('left')}</button><button data-act="next" class="round next" aria-label="Next ${type}">${icon('right')}</button><span class="num" aria-live="polite">${(showPhotos?photoIndex:artIndex)+1} / ${total}</span>`:'';
 viewer.innerHTML=`<button data-act="expand" class="largePhoto" aria-label="Toggle full image" aria-pressed="${page.classList.contains('big')}">${media}</button>${step}`;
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
 <div class="profile"><h1 id="birdName" tabindex="-1">${esc(b.name)}</h1><span class="latin">${esc(b.latin)}</span>
 <div class="chips">${Object.keys(labels).map(k=>`<button class="chip" data-act="narrow" title="Browse this ${k}" data-key="${k}" data-i="${b.i}">${labels[k]} <b>${esc(b[k])}</b></button>`).join('')}</div>
 <div class="cue">${icon('eye')}<strong>${esc(b.notes[0])}</strong></div>
 ${['Head & bill','Body & wings','Behavior & voice','ID tips'].map((title,k)=>`<section><h4>${title}</h4><p>${esc(b.notes[k+1])}</p></section>`).join('')}
 <section><h4>Measurements</h4><dl><div><dt>Bill to tail</dt><dd>≈ ${lengths[b.i]} in</dd></div>${b.size?metrics.map((title,k)=>`<div><dt>${title}</dt><dd>${measure(b,k)}</dd></div>`).join(''):''}</dl></section>
 </div></div>`;
 picture();
 window.scrollTo(0,0);
 $('#birdName').focus({preventScroll:true});
}
function route(){
 const hash=location.hash;
 const match=hash.match(/^#bird\/(\d+)$/);
 const bird=match&&byID.get(Number(match[1]));
 for(const el of all('header,#catalog,footer'))el.hidden=!!bird;
 page.hidden=!bird;
 if(bird){detail(bird);return}
 page.replaceChildren();
 activeBird=null;
 document.title=siteTitle;
 sample=hash==='#sibley';
 const branch=hash.match(/^#(family|order)\/([A-Za-z]+)$/);
 const selected=branch&&birds.find(b=>b[branch[1]]===branch[2]);
 order=selected?.order||'';
 family=branch?.[1]==='family' ? selected?.family||'' : '';
 if(hash&&!sample&&!selected&&hash!=='#orders')history.replaceState(null,'',location.pathname+location.search);
 query.value=history.state?.search||'';
 renderResults();
}
function navigate(hash,search=''){
 if(!activeBird)history.replaceState({search:query.value},'',location.href);
 history.pushState({search,fromList:hash.startsWith('#bird/')},'',hash);
 route();
 if(activeBird)return;
 const toolbar=$('.toolbar');
 toolbar.focus({preventScroll:true});
 if(toolbar.parentElement.getBoundingClientRect().top<0)toolbar.parentElement.scrollIntoView({block:'start'});
}
function closePage(){
 if(history.state?.fromList){history.back();return}
 history.replaceState(null,'','#family/'+activeBird.family);
 route();
 window.scrollTo(0,0);
}
function expand(){
 const big=page.classList.toggle('big');
 const control=$('.detailBar [data-act="expand"]');
 control.innerHTML=icon(big?'close':'expand');
 control.setAttribute('aria-label',big?'Fit image':'Expand image');
 $('.largePhoto').setAttribute('aria-pressed',String(big));
 if(!big&&!showPhotos)variants(guideArt[activeBird.id]);
 window.scrollTo(0,0);
}
// Touch and trackpad scrolling are native. Only mouse drags need a gesture
// threshold so that a normal click anywhere on the row still opens the group.
const collection=$('#collection');
collection.addEventListener('scroll',event=>{
 if(event.target.matches('.samples'))event.target.classList.toggle('scrolled',event.target.scrollLeft>0);
},true);
let drag=null;
collection.addEventListener('pointerdown',event=>{
 drag=null;
 const strip=event.target.closest('.samples');
 if(!strip||event.pointerType!=='mouse'||event.button!==0||strip.scrollWidth<=strip.clientWidth)return;
 drag={strip,id:event.pointerId,x:event.clientX,left:strip.scrollLeft};
});
collection.addEventListener('dragstart',event=>{
 if(drag)event.preventDefault();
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
collection.addEventListener('keydown',event=>{
 const strip=event.target.closest('.branch')?.querySelector('.samples');
 if(!strip||!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.metaKey||event.ctrlKey)return;
 if(strip.scrollWidth<=strip.clientWidth)return;
 event.preventDefault();
 const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
 strip.scrollBy({left:event.key==='ArrowRight'?step:-step});
});
document.addEventListener('click',event=>{
 const dragged=drag?.moved&&event.detail&&event.target.closest('.branch')===drag.strip.closest('.branch');
 drag=null;
 if(dragged){event.preventDefault();return}
 const e=event.target.closest('[data-act]');
 if(!e)return;
 const {act,key}=e.dataset,i=Number(e.dataset.i);
 switch(act){
 case 'detail':navigate('#bird/'+birds[i].id);break;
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
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const destination=e.getAttribute('href');
  navigate(destination,destination.startsWith('#order/')&&!order?query.value:'');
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
 if(node.tagName!=='IMG'||node.dataset.bird===undefined)return;
 const b=birds[node.dataset.bird];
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
 if(activeBird){
  if(e.key==='Escape'){if(page.classList.contains('big'))expand();else closePage()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();cycle(e.key==='ArrowRight'?1:-1)}
 }
 if(e.key==='/'&&!activeBird&&document.activeElement!==query&&!e.ctrlKey&&!e.metaKey){e.preventDefault();query.focus()}
});
query.oninput=()=>renderResults();
query.onkeydown=e=>{if(e.key==='Enter'){query.blur();$('.toolbar').parentElement.scrollIntoView({block:'start'})}};
window.addEventListener('popstate',route);
route();
