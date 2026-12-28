'use strict';
// Fieldmark plates. The drawing plane follows the bird's back, with the head
// kept level. Each image is a self-contained SVG, so paint IDs are local.
const plates=(()=>{
const colors={
 K:'#252932',D:'#514137',B:'#886449',T:'#b89770',F:'#e6cb9a',W:'#fffdf4',
 S:'#536170',G:'#90979a',P:'#d6dad6',R:'#ac512c',O:'#f18a1f',Y:'#f8cf27',
 L:'#ebe484',V:'#8e9349',H:'#41764c',U:'#3876b5',A:'#74b5d7',I:'#28477d',
 M:'#cf4764',C:'#cc3228',J:'#68418a',N:'#16686c',E:'#de9c2b'
};
const cache=new Map();
const length=b=>parseInt(plumage[b.i],10);
function draw(b){
 const i=b.i, code=plumage[i].replace(/^\d+/,'');
 const [head,back,chest,belly]=code;
 const m={};
 for(let j=4;j<code.length;j+=2)m[code[j]]=code[j+1];
 const is=(a,z)=>i>=a&&i<=z,one=(...ids)=>ids.includes(i);
 const duck=i<53,goose=is(2,9),swan=is(10,12),grebe=is(64,70),loon=is(256,260);
 const hen=is(53,63),dove=is(71,80),hummer=is(99,112),swift=is(93,98);
 const crane=is(113,114),rail=is(115,122),shore=is(123,190),gull=is(212,252);
 const auk=is(195,211),ocean=is(261,305),heron=is(327,338),ibis=is(321,324),
 pelican=is(325,326),corm=is(316,320),booby=is(310,315),wader=crane||heron||ibis||i===306;
 const raptor=is(339,362)||is(396,402),owl=is(363,376),wood=is(378,395),parrot=is(403,408);
 const swim=duck||grebe||loon||ocean, fly=hummer||swift||is(307,309)||is(270,281);
 const wren=is(506,514),swallow=is(477,484),finch=is(559,615)||is(682,695)||is(547,549);
 const conic=finch||parrot||hen||dove||is(616,634);
 const billRatio=b.size?b.size[1]/b.size[3]:.155, tailRatio=b.size?b.size[2]/b.size[3]:.7;
 const clamp=(v,a,z)=>Math.max(a,Math.min(z,v));
 const angle=swim?0:wader?9:shore||gull||rail||hen?6:owl?51:auk?48:wood?50:corm||parrot||raptor?36:fly? (hummer?24:6):wren?8:one(499,500,501,502)?33:18+(i%5)*2;
 const rad=angle*Math.PI/180, sin=Math.sin(rad),cos=Math.cos(rad);
 const X=(x,y)=>Math.round(x*cos-y*sin), Y=(x,y)=>Math.round(x*sin+y*cos);
 const neck=swan?144:goose?(i===9?73:i===8?43:i===4?41:56):grebe||loon?38:duck?18:crane||i===306?158:heron?is(333,335)?48:111:ibis?84:corm?82:pelican?54:booby?44:shore||gull||rail?(i===132?24:20):0;
 const r=owl?59:hen||wader||shore?32:duck||corm||loon||gull||booby||ocean?36:raptor?40:parrot?49:swallow||hummer?38:45;
 const hx=X(29,-8)-(neck?17:0)-(raptor||owl?23:0),hy=Y(29,-8)-neck-(raptor||owl?13:0);
 const longtail=one(62,422,423,464,465,547,253,254,255);
 const tail=longtail?191:hen?45:swim||auk||wader||rail?25:clamp(Math.round((tailRatio-.27)*214),38,146);
 const legHeight=wader?142:shore?one(123,124,181,185,187)?100:65:rail||gull||booby||hen?51:32;
 const feet=Y(97,112)+legHeight;
 const bill=i===444?28:pelican?186:ibis?124:heron||crane||i===306?97:hummer?90:duck?(i===4?41:63):parrot||owl?23:raptor?31:
   one(141,142,143,144,145,146,147,170,171,172,173,174,175)?clamp(395*billRatio,88,164):
   shore||corm||booby||gull||i===377?clamp(245*billRatio,38,86):
   swift||swallow||is(86,92)?13:conic?28:wood?(i===388?28:i===391?55:46):clamp(Math.round(billRatio*216),24,59);
 const beak=m.p||(duck?(goose?'O':'K'):raptor?'E':parrot?'F':finch?'T':one(125,126)?'O':'K');
 const foot=m.l||(raptor||owl?'E':dove||gull||auk?'M':shore||wader?'S':'B');
 const tx=X(182+tail,69),ty=Y(182+tail,69);
 const left=Math.min(hx-r-bill-6,X(77,108)-(swallow?86:46)), top=Math.min(hy-r-7-(one(53,54,55,458,395,491,686,687)?34:owl?10:0),fly?-131:-8,wren?-95:0);
 const right=Math.max(tx+15,X(217,0),fly?247:0,wren?267:0);
 const bottom=Math.max(wren?0:ty+16,swim?133:fly?Y(190,94)+38:feet+20);
 let defs='',art='';
 const ink='#23302e',white='#fffdf1';
 defs='<linearGradient id="tone" x2=".24" y2="1"><stop stop-color="#fff9dc" stop-opacity=".24"/><stop offset=".43" stop-color="#fff9dc" stop-opacity="0"/><stop offset="1" stop-color="#101e29" stop-opacity=".35"/></linearGradient>'+
 '<linearGradient id="breast" x2="0" y2="1"><stop offset=".24" stop-color="'+colors[chest]+'"/><stop offset=".78" stop-color="'+colors[belly]+'"/></linearGradient>';
 const paint=k=>colors[k]||k;
 const path=(d,k,alpha=1,attrs='')=>{art+='<path d="'+d+'" fill="'+paint(k)+'" opacity="'+alpha+'" '+attrs+'/>'};
 const line=(d,k=ink,width=1,alpha=1)=>path(d,'none',alpha,'stroke="'+paint(k)+'" stroke-width="'+width+'"');
 const oval=(x,y,rx,ry,k,alpha=1)=>{art+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+paint(k)+'" opacity="'+alpha+'"/>'};
 const plane=(d,k)=>{path(d,k);path(d,'url(#tone)');line(d,ink,.95,.5)};
 const group=(s)=>{art+='<g '+s+'>'},end=()=>{art+='</g>'};
 const translate=(x,y)=>'transform="translate('+x+' '+y+')"';
 const clip=(id,d)=>{defs+='<clipPath id="'+id+'"><path d="'+d+'"/></clipPath>';group('clip-path="url(#'+id+')"')};
 const rotate=a=>group('transform="rotate('+a+')"');
 const eye=(x,y,tint,sz=1)=>{
  group('transform="translate('+x+' '+y+') scale('+sz+')"');
  oval(0,0,6.8,6.6,ink);oval(0,0,5.8,5.8,tint||'#785839');
  oval(-.6,0,tint?3.8:4.9,tint?4:5,'#11181b');oval(-2,-2.3,1.65,1.5,'#fff',.96);oval(2.3,2,1,.75,white,.42);
  line('M-7 -2 Q-1 -10 8 -3',ink,1.1,.8);end();
 };
 // Contact shadows and legs. Wading birds stand in a shallow wash.
 if(!fly){
  const floor=swim?117:feet;
  const cx=X(100,80);
  oval(cx,floor+4,swim?136:91,6,'#77836a',.12);
  if(swim||shore||wader||rail){
   for(let j=0;j<6;j++)oval(cx+(j%3-1)*54,floor+(j*7%17),40+j*4,1.1,'#628987',.3);
  }else if(!hen&&!gull&&!auk&&!booby){
   group(translate(cx,floor));
   plane('M-79 9Q-65 5 -43 5L-66 -10L-38 2Q-4 -5 43 0L91 -5L75 4L36 9Q0 6 -42 12Z','#a79470');
   line('M-64 8Q-21 3 0 3T78 0',white,1,.65);end();
  }
  if(!swim)for(const side of [-1,1]){
   const knee=X(100,98)+side*14,ankle=knee+7,tip=knee-8+side*6;
   const d='M'+knee+' '+(Y(100,79))+' L'+ankle+' '+(feet-legHeight*.55)+' L'+tip+' '+feet;
   const thick=raptor||owl?8:hen||parrot?6:3.6;
   line(d,ink,thick+1.3,.92);line(d,foot,thick,side<0?.65:1);
   group(translate(tip,feet));
   for(const off of [-20,-13,10]){
    const toe='M0 -2 Q'+off+' -7 '+off+' 3l-2 2';
    line(toe,ink,thick*.69+1.6);line(toe,foot,thick*.65);
   }end();
  }
 }
 rotate(angle);
 group(translate(147,52));rotate(wren?-57:7);
 const tailColor=m.u||back;
 const L=tail+33;
 for(let j=0;j<4;j++){
  const l=Math.round(L-j*(longtail?14:4));
  const d='M0 '+(j*5)+' L'+l+' '+(j*6-1)+'q4 7 -1 11Q62 '+(j*5+18)+' 0 31Z';
  plane(d,tailColor);
  if(one(346,347,348,398,399,400,401,402,365,370,373,376))for(let h=0;h<3;h++)line('M'+(l-9-h*18)+' '+(j*6)+'l-2 9','K',6,.86);
  if(one(421,496,497,352,353,354,359))line('M'+(l-2)+' '+(j*6)+'l-2 9',m.u||'W',5);
 }
 end();end();
 const body='M10 0C39 -20 87 4 115 17Q166 41 204 54C172 71 155 110 109 119C48 131 -9 93 -10 46Q-10 20 10 0Z';
 plane(body,'url(#breast)');
 clip('body',body);
 if(one(54,55))oval(79,91,27,19,i===54?'R':'K');
 if(i===23)path('M22 65Q108 62 209 51L170 123L67 126Z','P');
 if(m.o)oval(110,96,42,19,m.o);
 if(m.n)path('M-8 34Q36 65 74 34L69 51Q38 80 -9 48Z',m.n);
 if(m.q)path('M-10 55Q24 85 66 56L65 64Q32 99 -10 64Z',m.q);
 let marks='',streaks='';
 for(let j=0;j<8;j++)for(let h=0;h<7;h++){
  const x=1+h*18+(j%2)*8,y=24+j*13+(h*7+j*3)%6;
  marks+='M'+x+' '+y+'q3 7 11 6q-8 4 -11 -6';
  if(x<64||y>67)streaks+='M'+x+' '+y+(m.d?'a3 2.6 0 1 0 6 3a3 2.6 0 1 0 -6 -3':m.h?'q8 3 18 -4q-9 11 -18 4':'q12 7 9 11q-5 3 -9 -11');
 }
 path(marks,ink,.14);
 if(i===360)clip('band','M0 69H152V95H0Z');
 if(m.s||m.d||m.h)path(streaks,m.s||m.d||m.h,.89);
 if(i===360)end();
 path('M-6 4Q7 83 49 102Q-14 72 -6 4',white,.32);
 end();end();
 // The neck joins the tilted body to a level head.
 const bx=X(7,74),by=Y(7,74),dx=X(89,11),dy=Y(89,11);
 const curve=heron||swan||corm?24:0;
 if(neck>0){
  const wide=duck&&!swan&&!goose?30:grebe||corm||wader||swan?15:21;
  const neckColor=goose||corm||swan||loon?head:chest;
  const mid=(hy+dy)/2;
  const d='M'+bx+' '+by+
   ' C'+(hx-36)+' '+(by-26)+' '+(hx-wide+curve)+' '+mid+' '+(hx-wide)+' '+hy+
   ' L'+(hx+wide)+' '+hy+' C'+(hx+wide+curve)+' '+mid+' '+(dx-43)+' '+(dy-7)+' '+dx+' '+dy+
   ' Q'+(bx+19)+' '+(by-38)+' '+bx+' '+by+'Z';
  path(d,neckColor);path(d,'url(#tone)',.64);
  if(neck>70)line('M'+(hx-wide+7)+' '+(hy+24)+'Q'+(hx+curve-wide+14)+' '+mid+' '+(bx+1)+' '+(by-28),white,2,.38);
  if(m.n)line('M'+(hx-16)+' '+(hy+35)+'q17 14 48 1',m.n,6);
 }
 // Flight feathers, secondaries and overlapping coverts
 function wing(){
  const shape='M35 27C47 -4 95 1 137 21Q168 36 211 45Q205 57 158 68C129 79 79 78 50 60Q28 46 35 27Z';
  plane(shape,back);clip('wing',shape);
  path('M94 31L213 40L210 75L96 80Q123 63 94 31',ink,.36);
  let shafts='';
  for(let j=0;j<7;j++){
   shafts+='M85 '+(27+j*5)+'Q132 '+(44+j*5)+' 213 '+(42+j*2);
  }
  line(shafts,white,1.4,.32);
  for(let row=0;row<3;row++)for(let j=0;j<6;j++){
   const x=42+j*14-row*4,y=46-row*14+Math.round(j*1.8),l=23+j*3;
   const d='M'+x+' '+y+'q12 -5 '+l+' 6q-7 12 -21 6Z';
   path(d,back,.94);path(d,ink,.12-row*.04);line('M'+(x+l)+' '+(y+6)+'q-7 12 -21 6',white,1.1,.43);
  }
  if(m.d||m.s||one(33,34,127,128,129,259,260,346,347,356,381,388,389,390,391,612)){
   let scallops='';
   for(let j=0;j<4;j++)for(let h=0;h<6;h++)scallops+='M'+(48+h*19+j%2*8)+' '+(16+j*12+h*2)+'q7 3 10 0q-3 8 -10 0';
   path(scallops,m.d==='W'||wood||loon?'W':'F',.8);
  }
  if(i===391||i===388)path('M55 12Q83 9 150 33L142 39L77 29Z','W');
  if(m.w)for(const x of [67,93])path('M'+x+' 18q7 31 41 42l-20 1q-22 -11 -21 -43',m.w,.96);
  if(i===668)path('M152 41L209 43L180 50L154 49Z','Y');
  if(m.a)path('M37 21Q59 2 98 13Q81 37 46 36Z',m.a);
  if(i===23){path('M87 42l66 2l-20 12l-49 -6Z','I');line('M88 50l47 7','W',3)}
  if(one(627,628))path('M46 33Q75 36 95 15L94 24Q74 41 46 39Z',i===627?'Y':'C');
  path('M33 30Q71 -4 131 22Q59 4 44 46',white,.15);end();
 }
 if(fly){
  group('transform="translate(25 32) rotate(-48) scale(1.09 .96) translate(-40 -24)"');wing();end();
 }else{
  rotate(angle);
  if(swim)group('transform="translate(5 9) scale(.95 1.03)"');
  wing();if(swim)end();end();
 }
 // Head, face and species marks. Coordinates here are in head radii of 44 units.
 group('transform="translate('+hx+' '+hy+') scale('+(r/44)+')"');
 const blade=Math.round(44*bill/r)+44;
 const hook=raptor||parrot||is(453,455),curved=ibis&&i!==324||is(141,144)||one(516,519,520,521);
 const depth=i===444?10:duck?14:parrot?26:raptor||one(210,211)?21:conic?14:hummer||shore||curved?5:9;
 const tip=curved?32:one(124,176)?-12:7;
 if(!owl){
  const billShape=is(441,452)?'M-31 -4Q-'+(blade+4)+' 1 -'+blade+' 10L-'+(blade-5)+' 7L-29 14Z':hook?'M-25 -16Q-'+(blade+9)+' -16 -'+blade+' 21Q-'+(blade-4)+' 11 -'+(blade-16)+' 12L-27 18Z':
    duck?'M-34 -11Q-63 2 -'+blade+' 5q-4 8 8 9Q-54 17 -31 12Z':
    'M-28 '+(5-depth)+'Q-'+(blade*.77)+' '+(curved?-6:5-depth/2)+' -'+blade+' '+tip+'Q-'+(blade*.7)+' '+(curved?7:7+depth*.6)+' -29 '+(7+depth)+'Z';
  plane(billShape,beak);
  if(i===324)plane('M-125 -1Q-210 -13 -183 17Q-171 26 -125 6Z','#9f9980');
  if(one(210,211))path('M-63 -9L-49 -14L-44 13L-56 13Z','E');
  if(i===241)line('M-75 -1L-75 14','K',5);
  if(pelican)plane('M-34 7L-'+blade+' 7Q-32 70 -30 38Z','E');
  if(!hook)line('M-29 6Q-'+(blade*.75)+' '+(curved?1:6)+' -'+(blade-3)+' '+tip,ink,1,.75);
  oval(-46,0,2.7,1.3,ink,.85);
 }
 const face='M-39 13C-47 -7 -34 -38 -5 -42C19 -46 40 -30 43 -4Q44 13 50 26Q35 24 21 34Q-18 53 -39 13Z';
 if(one(13,32,49,51,54,55,57,377,395,410,411,413,414,458,459,472,473,491,496,497,498,686,687)){
  const crest=one(458,491,395,686,687)?'M-14 -34Q14 -43 45 -76L37 -48L47 -52L31 -21Z':'M-17 -29Q26 -59 66 -31L46 -30L57 -22L22 -14Z';
  plane(crest,i===395?'C':head);
 }
 if(one(53,54,55)){
  line('M-5 -27Q-6 -75 -31 -60','K',4);
  plane('M-24 -62Q-56 -67 -40 -41Q-23 -47 -24 -62Z','K');
 }
 if(owl){
  plane('M-43 -8Q-37 -44 0 -41Q44 -43 44 1Q42 44 0 46Q-47 43 -43 -8',head);
  if(one(364,365,366,374))for(const sign of [-1,1]){
   group('transform="scale('+sign+' 1)"');plane('M8 -28L43 -52L39 -20L24 -15Z',back);end()
  }
  for(const sign of [-1,1]){
   group('transform="scale('+sign+' 1)"');
   plane('M-2 -14C9 -37 38 -29 39 0Q37 24 0 34Z',i===363?'W':i===366?'T':belly);
   for(let j=0;j<4;j++)line('M5 '+(14+j*4)+'Q39 6 '+(28+j*2)+' -15',back,.95,.54);
   eye(16,-1,one(363,371,372,376)?'K':'Y',1.5);
   line('M0 -4L30 -17',head,4);end();
  }
  plane('M-6 8Q0 2 6 8L0 24Z',i===363?'F':'K');
 }else{
  plane(face,head);clip('head',face);
  path('M-41 16Q-16 37 51 6L60 43L-11 52Z',chest,.28);
  if(m.c)path('M-48 -7Q-27 -23 10 -16L58 -3L40 -51L-46 -48Z',m.c);
  if(m.g)path(goose?'M-32 31Q-22 14 18 6Q9 40 -8 47Z':'M-33 8Q-12 5 31 3Q21 23 -2 26Q-22 24 -33 8Z',m.g);
  if(m.t)path('M-42 5Q-24 26 2 23L24 45L-28 49Z',m.t);
  if(m.f)path('M-44 7Q-32 1 -15 -43L-43 -37Z',m.f);
  if(m.m)path('M-47 -8Q-12 -18 10 -7L49 -3Q28 7 3 3Q-13 0 -40 6Z',m.m);
  if(m.b)path('M-42 -9Q-17 -33 19 -18L40 -9Q-6 -21 -42 -9Z',m.b);
  if(m.j)path('M-32 8Q-17 5 4 33L-6 34Z',m.j);
  if(i===13){line('M-27 22Q9 23 25 -9L50 -7','W',3);line('M-4 -9L46 0','W',2)}
  if(one(45,46,47,49))oval(i===49?20:i===45?18:-30,i===49?-9:6,i===49?18:10,i===45?28:10,'W');
  if(i===381){path('M-34 4Q-4 -2 5 11L-2 19L-24 15','K');path('M-21 21L9 29L-2 42L-19 35','F')}
  if(i===668){
   path('M-45 -12Q-15 -36 32 -20L27 -4L-9 5Z','S');
   path('M-40 -9Q-12 -16 14 -6Q18 7 -24 10Z','K');
   path('M-24 -36Q-9 -44 20 -34L7 -28L-21 -30Z','Y');
  }
  if(i===537)line('M-25 -10Q-23 -17 -16 -17M-23 -1Q-17 6 -10 -1','W',2.4);
  if(i===350)path('M-44 5L-11 11L20 22L17 29L3 27L3 42L-11 36L-22 46L-29 33L-37 28Z','W');
  if(one(54,55))path('M-40 -4Q-8 -23 12 -8L24 9L-9 40Q-36 36 -40 -4Z','K');
  if(one(104,105))path('M-31 -27Q-20 -49 28 -25L-2 -14L19 9L40 38L-10 26L-33 11Z',head);
  if(one(494,495)){path('M-30 -27Q-7 -51 30 -29L17 -20L-9 -27Z','K');line('M-21 -33Q0 -39 22 -30',i===494?'C':'Y',5)}
  if(one(404,405,407))oval(-17,-20,i===405?31:21,i===405?39:16,'C');
  if(one(395,381,380,386))path('M-34 -24Q-10 -55 37 -29L48 -6Q2 -30 -34 -14','C');
  if(one(316,317,318,319,320))path('M-43 2L-4 3L-25 24Z',m.t||'K');
  if(i===686)path('M-38 -15Q-8 -20 -6 -5L-20 33L-42 23Z','K');
  if(i===445)line('M-31 -8L-39 -8','Y',3);
  if(i===342)path('M-26 -8L53 3L47 19L-12 1','D');
  for(let j=0;j<5;j++)line('M'+(5+j*3)+' '+(8+j*3)+'q9 -1 16 -5',white,1.1,.25);
  end();
  if(i===444){
   line('M-20 -16Q-29 -12 -26 -3T-9 0Q0 -8 -11 -16M-27 -8L-40 -7','P',3.5);
  }else if(m.v||m.r){
   line('M-27 -7a11 10 0 1 0 22 0a11 10 0 1 0 -22 0'+(m.v?'M-27 -8L-40 -7':''),m.v||m.r,m.v?4.6:3.1);
  }
  eye(-16,-7,m.i||(raptor?'E':i===319?'N':null),raptor?1.04:.96);
  if(raptor)line('M-31 -10L-6 -16',head,4);
 }
 end();
 const height=bottom-top+14,width=right-left+13;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[left-6,top-4,width,height].join(' ')+'" stroke-linejoin="round" stroke-linecap="round"><defs>'+defs+'</defs>'+art+'</svg>';
}
function src(b){
 if(!cache.has(b.i)){
  const svg=draw(b);
  cache.set(b.i,typeof URL.createObjectURL==='function'?URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})):'data:image/svg+xml,'+encodeURIComponent(svg));
 }
 return cache.get(b.i);
}
return {src,length,draw};
})();
