'use strict';
// A photo's observation month is one sighting. Only verified plumage ranges
// describe when the bird is likely to look this way.
const monthNames='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function monthRange(months){
 if(months.length===12)return 'All year';
 const start=monthNames[months[0]-1];
 return months.length===1?start:start+'–'+monthNames[months.at(-1)-1];
}
function galleryItems(b,month){
 const art=viewsFor(b).map((view,i)=>({
  ...view,alt:view.label||'Illustration '+(i+1),src:'guide/'+view.file,
  label:view.view==='flight'?view.label.split(' · ').filter(part=>part!=='Flight').join(' · '):view.label,
  category:view.view==='flight'||/wing detail/i.test(view.label)?'flight':'art'
 }));
 // Dates can overlap. Keep the source order within each group of matches.
 const score=v=>v.months?.includes(month)?0:v.month===month?1:v.months?2:3;
 const photos=b.photos.map((p,i)=>{
  const info=photoDetails[p[0]]||{};
  const plumage=info.breeding===true?'Breeding':info.breeding===false?'Nonbreeding':'';
  const label=[plumage,info.age,info.sex].filter(Boolean).join(' ');
  return {...info,category:'photos',photo:i,src:imageSrc(p),
   label:label?label[0]+label.slice(1).toLowerCase():'',alt:label||'Photo '+(i+1)};
 });
 const result=[];
 for(const category of ['art','flight','photos']){
  const items=category==='photos'?photos:art.filter(v=>v.category===category);
  if(items.some(v=>score(v)<2))items.sort((a,b)=>score(a)-score(b));
  result.push(...items);
 }
 return result;
}
function timing(item,month){
 const tags=[];
 if(item.months){
  const match=item.months.includes(month);
  tags.push(`<span class="season" data-match="${match}">${match?'In season':'Off season'} · ${monthRange(item.months)}</span>`);
 }
 else if(item.month){
  const same=item.month===month;
  tags.push(`<span class="season observed" data-match="${same}">${same?icon('check'):''}Seen in ${monthNames[item.month-1]}</span>`);
 }
 return tags.join('');
}
function imageLabels(item,month,expanded=false){
 const title=item.label?`<strong>${esc(item.label)}</strong>`:'';
 const tags=timing(item,month);
 return title+(expanded&&tags?'<div>'+tags+'</div>':tags);
}
function monthStrip(item,month){
 if(!item.months&&!item.month)return '';
 return '<div class="months" aria-label="'+(item.months?'Plumage months':'Observation month')+'">'+monthNames.map((name,i)=>{
  const n=i+1,match=item.months?item.months.includes(n):n===item.month;
  const state=item.months?(match?'yes':'no'):match?(n===month?'yes':'observed'):'';
  const hint=item.months?(match?'in season':'off season'):match?'observed':'';
  return `<span data-state="${state}" aria-current="${n===month}" title="${name} ${hint}">${name}</span>`;
 }).join('')+'</div>';
}
function galleryImage(b,item,eager){
 const photo=item.category==='photos',src=item.src;
 const preview=!photo||(!guideIds.has(b.id)&&item.photo===0);
 const alt=esc(b.name+' · '+item.alt+(photo?'':' · David Allen Sibley'));
 return `<span class="frame ${photo?'snapshot':'art'}"><img class="${photo?'photo':'illustration'}" src="${esc(src)}" ${preview?'data-preview="thumbs/320/'+esc(src.replace(/^\.\.\//,''))+'"':''} ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} alt="${alt}">${sizeBadge(b)}</span>`;
}
function prepareGalleryImages(root){
 for(const img of root.querySelectorAll('img[data-preview]')){
  if(img.complete||img.loading==='lazy')continue;
  const timer=setTimeout(()=>{
   if(img.isConnected&&!img.complete&&img.dataset.preview){
    img.style.background='url("'+img.dataset.preview+'") center / contain no-repeat content-box';
   }
  },350);
  img.addEventListener('load',()=>{
   clearTimeout(timer);
   img.style.removeProperty('background');
  },{once:true});
 }
}
function mountGallery(b){
 const month=nearby.month||new Date().getMonth()+1;
 const items=galleryItems(b,month);
 const labels={art:'Plumages',flight:'In flight',photos:'Photos'};
 const groups=[...new Set(items.map(item=>item.category))];
 const media=$('.media');
 media.innerHTML=`<div class="modes" role="group" aria-label="Views">${groups.map(g=>`<button data-act="${g}">${labels[g]}</button>`).join('')}</div>
 <div id="viewer"></div>
 <dialog id="zoom" aria-label="${esc(b.name)} gallery">
  <div class="zoomHead"><button data-act="collapse" aria-label="Close gallery">${icon('close')}</button><strong>${esc(b.name)}</strong><span class="num"></span></div>
  <div id="slides" tabindex="0" aria-label="Swipe or use arrow keys to change images"></div>
  <div class="imageNav"><button data-act="prev" aria-label="Previous image">${icon('left')}</button>
   <div id="caption" aria-live="polite"></div>
   <button data-act="next" aria-label="Next image">${icon('right')}</button></div>
 </dialog>`;
 const viewer=$('#viewer'),zoom=$('#zoom'),track=$('#slides'),modes=$('.modes');
 let current,position=0;
 function select(group){
  current=group;
  for(const tab of modes.children)tab.setAttribute('aria-pressed',String(tab.dataset.act===group));
  const first=items.findIndex(item=>item.category===group);
  viewer.innerHTML=items.map((item,i)=>item.category===group?
   `<button class="tile" data-act="expand" data-index="${i}">${galleryImage(b,item,i===first)}
     ${imageLabels(item,month)}</button>`:'').join('');
  prepareGalleryImages(viewer);
 }
 function caption(i){
  const item=items[i];
  position=i;
  $('.zoomHead .num').textContent=(i+1)+' / '+items.length;
  const note=item.caption;
  $('#caption').innerHTML=`${imageLabels(item,month,true)}${monthStrip(item,month)}${note?'<p>'+esc(note)+'</p>':''}`;
  // Limit large images to the active slide and its two immediate neighbors.
  for(const slide of track.children){
   const j=Number(slide.dataset.index);
   if(Math.abs(i-j)>1){if(slide.firstChild)slide.replaceChildren();continue}
   if(!slide.firstChild){
    slide.innerHTML=galleryImage(b,items[j],true);
    prepareGalleryImages(slide);
   }
  }
 }
 function go(i){
  i=(i+items.length)%items.length;
  caption(i);
  track.scrollLeft=i*track.clientWidth;
 }
 function expand(i){
  track.innerHTML=items.map((_,j)=>`<div class="slide" data-index="${j}"></div>`).join('');
  zoom.showModal();
  go(i);
 }
 function collapse(){
  zoom.close();
  track.replaceChildren();
  if(current!==items[position].category)select(items[position].category);
  const tile=viewer.querySelector('[data-index="'+position+'"]');
  tile.focus({preventScroll:true});
  tile.scrollIntoView({block:'nearest'});
 }
 track.onscroll=()=>{
  if(!zoom.open||!track.clientWidth)return;
  const i=Math.max(0,Math.min(items.length-1,Math.round(track.scrollLeft/track.clientWidth)));
  if(i!==position)caption(i);
 };
 zoom.oncancel=e=>{e.preventDefault();collapse()};
 media.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.metaKey||e.ctrlKey||e.altKey)return;
  e.preventDefault();
  const delta=e.key==='ArrowRight'?1:-1;
  if(zoom.open)go(position+delta);
  else if(modes.contains(e.target)){
   select(groups[(groups.indexOf(current)+delta+groups.length)%groups.length]);
   modes.querySelector('[aria-pressed=true]').focus();
  }else if(e.target.matches('.tile'))expand(Number(e.target.dataset.index)+delta);
 };
 let start;
 viewer.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 viewer.ontouchcancel=()=>{start=null};
 viewer.ontouchend=e=>{
  if(!start||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  start=null;
  if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.3)return;
  const next=groups[groups.indexOf(current)+(dx<0?1:-1)];
  if(next)select(next);
 };
 media.onclick=e=>{
  const btn=e.target.closest('[data-act]');
  if(!btn)return;
  const act=btn.dataset.act;
  if(groups.includes(act))select(act);
  if(act==='expand')expand(+btn.dataset.index);
  if(act==='collapse')collapse();
  if(act==='prev'||act==='next')go(position+(act==='next'?1:-1));
  if(act==='retry'){
   const holder=btn.closest('.frame');
   const item=items[+holder.closest('[data-index]').dataset.index];
   holder.outerHTML=galleryImage(b,item,true);
  }
 };
 media.addEventListener('error',e=>{
  const img=e.target;
  if(!img.matches('.frame img'))return;
  if(img.dataset.preview){
   img.src=img.dataset.preview;
   delete img.dataset.preview;
  }else if(img.src.includes('/large.'))img.src=img.src.replace('/large.','/medium.');
  else img.outerHTML='<span class="retry" data-act="retry">Image unavailable · Retry</span>';
 },true);
 select(groups[0]);
}
