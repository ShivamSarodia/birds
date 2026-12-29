'use strict';
// Keep the checklist in memory. Mount just the previews around each viewport.
const previews=(()=>{
 const enabled='IntersectionObserver' in window&&'ResizeObserver' in window;
 const strips=new WeakMap(),pages=new WeakMap();
 const pageLength=10;
 const range={rootMargin:'240px 0px'};

 function source(src,full=false){
  return full||!enabled?'src="'+esc(src)+'"':'data-original="'+esc(src)+'" decoding="async"';
 }
 function resizeImage(img,width,height){
  const src=img.dataset.original;
  if(!src||!width||!height)return;
  const pixels=Math.max(width,height)*window.devicePixelRatio;
  const sizes=img.closest('#variants')?[160,320]:[160,320,480];
  const edge=sizes.find(size=>size>=pixels);
  // Keep an already decoded larger version if the layout shrinks.
  if(Number(img.dataset.edge)>=(edge||Infinity))return;
  img.dataset.edge=edge||Infinity;
  img.src=edge?'thumbs/'+edge+'/'+src.replace(/^\.\.\//,''):src;
 }
 const imageSize=enabled&&new ResizeObserver(entries=>{
  for(const {target,contentRect:r} of entries)resizeImage(target,r.width,r.height);
 });
 function watch(root){
  if(enabled)for(const img of root.querySelectorAll('img[data-original]'))imageSize.observe(img);
 }
 function release(root){
  for(const img of root.querySelectorAll('img[data-original]'))imageSize.unobserve(img);
 }
 function fallback(img){
  if(!img.dataset.original||img.getAttribute('src')===img.dataset.original)return false;
  imageSize.unobserve(img);
  img.src=img.dataset.original;
  delete img.dataset.original;
  return true;
 }

 // CSS owns the column widths and gaps. Empty tracks maintain the native scroll
 // extent while links enter and leave the window. Reuse focused and visible links.
 function fill(strip,focusIndex){
  const state=strips.get(strip);
  if(!state||!state.step)return;
  const {count,render,step,columns}=state;
  const first=Math.min(count-1,Math.max(0,Math.floor(strip.scrollLeft/step)));
  const start=Math.max(first-2,0),end=Math.min(first+columns+1,count-1);
  if(start===state.start&&end===state.end&&focusIndex===undefined)return;
  state.start=start;state.end=end;
  const keep=new Set();
  for(let i=start;i<=end;i++)keep.add(i);
  const current=document.activeElement;
  const focused=current?.parentNode===strip?Number(current.dataset.index):undefined;
  if(focused!==undefined)keep.add(focused);
  if(focusIndex!==undefined)keep.add(focusIndex);
  const tab=focusIndex??focused??Math.min(count-1,Math.max(0,Math.round(strip.scrollLeft/step)));
  for(const child of [...strip.children]){
   if(!keep.has(+child.dataset.index)){release(child);child.remove()}
  }
  let next=strip.firstElementChild;
  for(const index of [...keep].sort((a,b)=>a-b)){
   if(!next||+next.dataset.index!==index){
    if(next)next.insertAdjacentHTML('beforebegin',render(index));
    else strip.insertAdjacentHTML('beforeend',render(index));
    next=next?next.previousElementSibling:strip.lastElementChild;
   }
   next.tabIndex=index===tab?0:-1;
   watch(next);
   next=next.nextElementSibling;
  }
 }
 function measure(strip){
  const state=strips.get(strip);
  if(!state||!strip.clientWidth)return;
  const gap=parseFloat(getComputedStyle(strip).columnGap)||0;
  const step=strip.firstElementChild.getBoundingClientRect().width+gap;
  if(!step)return;
  const columns=Math.max(1,Math.round((strip.getBoundingClientRect().width+gap)/step));
  const position=state.step?strip.scrollLeft/state.step:state.position;
  if(step!==state.step||columns!==state.columns){
   state.step=step;state.columns=columns;state.start=null;
   if(position)strip.scrollLeft=position*step;
  }
  fill(strip);
 }
 const stripSize=enabled&&new ResizeObserver(entries=>{
  for(const {target} of entries)measure(target);
 });
 const visibleStrips=enabled&&new IntersectionObserver(entries=>{
  for(const {target:strip,isIntersecting} of entries){
   if(!strip.isConnected)continue;
   if(isIntersecting){measure(strip);stripSize.observe(strip)}
   else{
    stripSize.unobserve(strip);
    if(strip.contains(document.activeElement))continue;
    const state=strips.get(strip);
    if(!state)continue;
    state.start=null;
    for(const child of [...strip.children]){
     if(child.tabIndex!==0){release(child);child.remove()}
    }
   }
  }
 },range);
 function mount(strip,count,render,position,selected){
  if(!enabled)return;
  strips.set(strip,{count,render,position});
  if(position||selected>=0){
   measure(strip);
   if(selected>=0){
    fill(strip,selected);
    strip.querySelector('[data-index="'+selected+'"]')?.focus({preventScroll:true});
   }
  }
  visibleStrips.observe(strip);
 }
 function step(strip){
  return strips.get(strip)?.step||strip.firstElementChild.getBoundingClientRect().width+
   (parseFloat(getComputedStyle(strip).columnGap)||0);
 }
 function move(link,delta){
  const strip=link.parentNode,index=Number(link.dataset.index)+delta;
  if(index<0||index>=Number(strip.dataset.count))return;
  fill(strip,index);
  strip.querySelector('[data-index="'+index+'"]')?.focus();
 }

 // Long species and favorites lists use measured blocks instead of a fixed
 // card height. Keep the space of a block after its contents are released.
 const visiblePages=enabled&&new IntersectionObserver(entries=>{
  for(const {target:block,isIntersecting} of entries){
   if(!block.isConnected||!pages.has(block))continue;
   if(isIntersecting)showBlock(block);
   else if(block.childElementCount&&!block.contains(document.activeElement)){
    const height=block.getBoundingClientRect().height;
    if(!height)continue;
    block.style.height=height+'px';
    release(block);
    block.replaceChildren();
   }
  }
 },range);
 function showBlock(block){
  if(block.childElementCount)return;
  block.innerHTML=pages.get(block)();
  block.style.height='';
  watch(block);
 }
 function list(root,items,render){
  if(!enabled||items.length<=pageLength*2){
   root.innerHTML=items.map(render).join('');
   watch(root);
   return;
  }
  root.replaceChildren();
  for(let i=0;i<items.length;i+=pageLength){
   const group=items.slice(i,i+pageLength);
   const block=document.createElement('div');
   block.className='listBlock';
   pages.set(block,()=>group.map(render).join(''));
   root.append(block);
   if(!i){
    showBlock(block);
    root.style.setProperty('--page-height',block.getBoundingClientRect().height+'px');
   }else block.style.height='calc(var(--page-height) * '+group.length/pageLength+')';
   visiblePages.observe(block);
  }
 }
 function reset(){
  if(!enabled)return;
  imageSize.disconnect();visibleStrips.disconnect();stripSize.disconnect();visiblePages.disconnect();
 }
 return {enabled,source,watch,fallback,reset,mount,measure,fill,step,move,list};
})();
