'use strict';
const profileIcons={
 habitat:'M2 18l6-12 4 8 4-10 6 14H2zm3-6h6m2-1h6',
 where:'M3 10a9 9 0 0 1 18 0q0 5-9 12Q3 15 3 10zm6 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 action:'M2 15q8-14 18-10-5 9-12 11M2 20q4-7 13-11M11 11V6m-3 8h4',
 social:'M2 6q4 0 6 4 2-4 6-4m-4 8q4 0 6 4 2-4 6-4',
 active:'M2 17h20M5 20h14M6 17a6 6 0 1 1 12 0M12 7V3M5 10L2 7m17 3 3-3',
 info:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 11v5m0-9v.2'
};
const fieldLabels={habitat:'Habitat',where:'Where to look',action:'Behavior',social:'Social habits',active:'When to watch'};
const confidence=['Diagnostic','Strong clue','Note this'];
function clueRank(level){
 return `<span class="rank l${level}"><i></i><i></i><i></i>${confidence[level]}</span>`;
}
const percentFormat=new Intl.NumberFormat('en-US',{minimumSignificantDigits:2,maximumSignificantDigits:2});
function frequencyPill({percent,place,period}){
 const band=nearby.band(percent);
 let value=percentFormat.format(percent);
 // Keep rounding from suggesting that a lower-band estimate reached the cutoff.
 if(percent<.01)value='<0.01';
 else if(percent<1&&value==='1.0'||percent<5&&value==='5.0')value='<'+value;
 const label=esc(`${value}% of local checklists · BirdNET estimate · ${place} · ${period} · Location settings`);
 return `<button class="localRate" data-act="settings" data-band="${band}" title="${label}" aria-label="${label}"><span class="percent">${esc(value)}%</span></button>`;
}
function taxonomy(b){
 const names={order:orderNames[b.order],family:b.family==='Vireonidae'?'Vireos':b.group,genus:genusNames[b.genus],species:b.name};
 return Object.entries(names).map(([key,common])=>
  `<button class="taxon" data-act="narrow" data-key="${key}" data-i="${b.i}">
   <span>${labels[key]||'Species'}</span><span><strong>${esc(key==='species'?b.latin:b[key])}</strong>${esc(common)}</span>${icon('right')}</button>`).join('');
}
function comparisonKey(i,j){
 return i<j?i+'/'+j:j+'/'+i;
}
function fieldProfile(b){
 const summary=fieldSummaries[b.id];
 const custom=fullProfiles[b.i];
 const alternatives=custom?.similar??lookalikes[b.i].map(j=>[j,birds[j].notes[1]]);
 const similar=alternatives.map(([j,text])=>[j,pairTips[comparisonKey(b.i,j)]??text]);
 if(custom)return {...custom,summary,similar};
 const [,head,body,action,tip]=b.notes;
 const marks=[[1,'Head & bill',head],[1,'Body & wings',body],[2,'ID tip',tip]];
 const diagnostic=diagnosticMarks[b.i];
 if(diagnostic){
  const [part,label,text]=diagnostic;
  const [mark]=marks.splice(part-1,1);
  marks.unshift([0,label,text??mark[2]]);
 }
 return {...fieldSettings.get(b.i),summary,marks,action:visibleActions[b.i]||action,similar};
}
function comparisonImage(b,other,large=false){
 const views=viewsFor(b);
 const juvenile=b.i===329&&other.i===332&&views.find(v=>v.age==='juvenile');
 const v=juvenile||views[0];
 const src=v?'guide/'+v.file:imageSrc(b.photos[0]);
 const link=large?src:'thumbs/320/'+src.replace(/^\.\.\//,'');
 return `<span class="plate ${v?'art':'snapshot'}"><img src="${esc(link)}" data-original="${esc(src)}" data-bird="${b.i}" alt="${esc(b.name)}" loading="${large?'eager':'lazy'}"></span>`;
}
function mountProfile(b,frequency){
 Object.assign(paths,profileIcons);
 const root=$('.profile'),n=fieldProfile(b);
 root.innerHTML=`<div class="introduction">
  <p class="cue">${esc(n.summary)}</p>
  ${frequency?'':`<button class="localRate score" data-act="settings">${icon('pin')}Set location for local frequency${icon('right')}</button>`}
 </div>
 <section class="field"><h2>In the field</h2>
 ${Object.entries(fieldLabels).map(([k,title])=>`<div class="row">${icon(k)}<p><b>${title}</b> ${esc(n[k])}</p></div>`).join('')}</section>
 <section class="marks"><h2>Field marks<button class="help" aria-label="About field marks">${icon('info')}</button></h2>
 ${n.marks.map(([l,name,text])=>`<div class="markrow"><h3>${esc(name)}${clueRank(l)}</h3><p>${esc(text)}</p></div>`).join('')}</section>
 <section class="confusion"><h2>Commonly confused with</h2>
 ${n.similar.map(([j,text])=>`<button data-pair="${j}" class="other">${comparisonImage(birds[j],b)}<span><strong>${esc(birds[j].name)} ${icon('right')}</strong>${esc(text)}</span></button>`).join('')}</section>
 <section class="tax"><h2>Taxonomy</h2>${taxonomy(b)}</section>
 <dialog id="pair" aria-labelledby="dialogHeading"></dialog>`;
 const d=$('#pair');
 function show(title,body){
  d.innerHTML=`<button class="dismiss" aria-label="Close">${icon('close')}</button><h2 id="dialogHeading">${title}</h2>${body}`;
  d.showModal();
  d.scrollTop=0;
 }
 root.querySelector('.help').onclick=()=>show('Reading field marks',
  '<p>Use the complete clue, including any limits on age, plumage or viewing angle.</p>'+
  ['Enough to distinguish this bird from its usual California lookalikes when seen clearly.','A useful distinction. Confirm it with another mark.','A supporting detail that other birds may share.'].map((s,i)=>'<p class="definition">'+clueRank(i)+s+'</p>').join(''));
 d.onclick=e=>{if(e.target.closest('.dismiss'))d.close()};
 for(const el of root.querySelectorAll('[data-pair]'))el.onclick=()=>{
  const j=+el.dataset.pair,other=birds[j];
  const pairText=n.similar.find(([index])=>index===j)[1];
  const custom=!!fullProfiles[b.i];
  const tip=pairTips[comparisonKey(b.i,j)];
  const traits=bird=>{
   const marks=bird===b?n.marks:fieldProfile(bird).marks;
   const text=custom?(bird===b?marks[0][2]:pairText):marks.slice(0,2).map(mark=>mark[2]).join(' ');
   return `<p><b>${esc(bird.name)}</b> · ${esc(text)}</p>`;
  };
  show('Tell them apart',`<div class="side">
   ${[b,other].map(x=>`<div>${comparisonImage(x,x===b?other:b,true)}<b>${esc(x.name)}</b></div>`).join('')}</div>
   ${tip?'<p>'+esc(tip)+'</p>':traits(b)+traits(other)}
   <div class="pairActions">
    <button class="viewBird">View ${esc(other.name)} ${icon('right')}</button>
    <button class="askPair" title="Compare in ChatGPT" aria-label="Compare these two birds in ChatGPT">${icon('sparkle')}</button>
   </div>`);
  d.querySelector('.viewBird').onclick=()=>{
   d.close();
   navigate('#bird/'+other.id,'',undefined,other.id);
  };
  d.querySelector('.askPair').onclick=()=>askIdentification([b,other].map(x=>'#bird/'+x.id));
 };
}
