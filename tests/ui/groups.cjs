const {JSDOM}=require('jsdom'),assert=require('node:assert/strict'),fs=require('fs');
const read=f=>fs.readFileSync('dist/'+f.split('?')[0],'utf8');
const key='baybird.v1',html=read('index.html'),local=JSON.parse(fs.readFileSync('scripts/emeryville.json','utf8'));
async function run(phone){
 let w,$,d;
 function start(saved){
  if(w)w.close();
  w=new JSDOM(html,{url:'https://shivamsarodia.github.io/birds/',runScripts:'outside-only'}).window;
  d=w.document;$=s=>d.querySelector(s);
  w.matchMedia=()=>({matches:phone});w.HTMLElement.prototype.scrollIntoView=()=>{};w.scrollTo=()=>{};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.fetch=async path=>({ok:true,json:async()=>JSON.parse(read(path))});
  if(saved)w.localStorage.setItem(key,JSON.stringify(saved));
  w.eval([...d.scripts].map(e=>read(e.getAttribute('src'))).join('\n')+
  `\nwindow.api={localBirds,birds,force(id,guesses=[],slot='practice'){
     state.practiceCollection=slot;state[slot]={...newGame(id),guesses};changeMode('practice')
  },get game(){return game},get bird(){return bird}};`);
 }
 const state=()=>JSON.parse(w.localStorage.getItem(key));
 start();
 try{
 const {birds,localBirds}=w.api;let large=0,small=0;
 for(const [pool,slot,file] of [[birds,'practice','fieldmark.json'],[localBirds,'shorePractice','emeryville-guide.json']]){
   const data=JSON.parse(read(file));
   for(const [key,comparison] of Object.entries(data)){
    const [rank,name]=key.split(':'),child={order:'family',family:'genus',genus:'name'}[rank];
    const poolHere=pool.filter(b=>b[rank]===name),[a,b,c]=comparison.items.map(item=>poolHere.find(b=>b[child]===item.name));
    if(!b)continue;
    w.api.force(a.id,[b.id],slot);
    const before=state();
    await $('#guideHint').onclick();
    assert(!$('.guidePanel [role=alert]'),key);
    const n=comparison.items.length,html=$('.guidePanel').innerHTML;
    if(n<=5){
      assert(!$('.fieldGroups'),key);assert($('.guideTraits'));assert.equal(d.querySelectorAll('.guideNotes article').length,n,key);small++;
    }else{
      large++;
      assert(!$('.guideTraits')&&!$('.guideJump')&&!$('.guideNotes article'));
      assert($('.groupIntro').textContent.includes(n+' '));assert(!/undefined|null/.test(html));
      const groups=Array.from(d.querySelectorAll('.fieldGroups details'));assert.equal(groups.length,5,key);
      const names=[];
      for(const el of groups){
        assert(!el.open);el.querySelector('summary').click();assert(el.open);
        const rows=Array.from(el.querySelectorAll('li'));assert(rows.length);
        names.push(...rows.map(r=>r.querySelector(rank==='genus'?'b':'em').textContent));
        el.querySelector('summary').click();assert(!el.open);
      }
      assert.deepEqual(names.sort(),comparison.items.map(x=>x.name).sort(),key);
      assert.deepEqual(state(),before);
      $('#close').click();
      w.api.force(c.id,[b.id],slot);await $('#guideHint').onclick();assert.equal($('.guidePanel').innerHTML,html,'same clues for different answer '+key);
      if(key==='order:Passeriformes'){
        $('#close').click();start(state());$('#practice').click();await $('#guideHint').onclick();assert.equal($('.guidePanel').innerHTML,html);
        $('.guidePhoto .next').click();assert.equal($('.guidePhoto img').src,$('#photo').src);
      }
    }
    $('#close').click();
   }
 }
 $('#daily').click();assert($('#guideHint').hidden);assert.equal(large,18);
 console.log('PASS',phone?'mobile':'desktop',large,'grouped comparisons',small,'small comparisons, 5 nonempty groups with exact coverage, same hints across answers, saved games, photos, no Daily hints');
 }finally{w.close()}
}
run(true).then(()=>run(false)).catch(e=>{console.error(e);process.exitCode=1});
