// Ordered by field usefulness. Keep only distinctions represented in the selection.
const vireoKey=[
  ['Start with the face',[
    ['Yellow spectacles',[441,445]],['Bold white spectacles',[446,447,448]],['Pale, broken eye ring',[444,494]],['Subtle eye ring or short brow',[442,443]],['Long pale eyebrow',[449,450,451,452]],['Striped crown and strong eyebrow',[495]]
  ]],
  ['Count the wing bars',[
    ['Two noticeable bars',[441,444,445,446,447,448]],['One stands out',[442,443]],['Plain wings',[449,450,451,452]],['Pale bars on a tiny, thin-billed bird',[494,495]]
  ]],
  ['Check the throat and sides',[
    ['White throat, yellow sides',[441]],['Bright yellow throat and breast',[445]],['Soft yellow on the flanks',[446]],['White throat against a dark cheek',[447]],['Gray sides with little yellow',[448]],['Yellow strongest on the throat',[449]],['Pale throat and subtle contrast',[450]],['Mostly white below',[451]],['Strong yellow on flanks and under the tail',[452]]
  ]]
];
const cormorantKey=[
 ['Check the skin around the bill',[
  ['Buff chin, blue pouch in breeding adults',[317]],['Very thin bill, small red face in breeding adults',[318]],['Orange skin above the bill base',[319]],['Pointed rear edge to the throat patch',[320]]
 ]],
 ['Compare silhouettes',[
  ['Heavy neck and short tail',[317]],['Slim neck and narrow head',[318]],['Broad wings and often a kinked neck',[319]],['Slender body and long tail',[320]]
 ]]
];
const lessons=[
 [[441,445],'Follow the yellow down from the eye','Yellow-throated has a yellow throat and upper breast. White-eyed has a white throat with yellow on the flanks. Young White-eyed Vireos can have dark eyes.'],
 [[447,448],'Look for a change in color at the nape','Blue-headed usually has a green back behind a blue-gray hood. Plumbeous looks much more uniformly gray from the head to the back.'],
 [[317,319],'Compare the throat patches','Orange skin near the eye points to Double-crested. A buff chin and, in breeding season, a blue throat pouch point to Brandt’s. Location alone can mislead on the coast.'],
 [[318,319],'Follow the neck up to the face','Pelagic has a thin, nearly straight neck with a tiny head and no orange at the bill base. Double-crested is bulkier with a pronounced kink and orange facial skin.'],
 [[573,575],'Look beneath the tail','American typically has white undertail coverts. Lesser tends to show yellow there, plus a short tail and a flash of white in the primaries.'],
 [[566,567],'Compare the crown and bill shape','Cassin’s tends to show a peak toward the back of the crown and a long, straight-edged bill. Purple usually has a rounder head and a bolder face in female-type plumage.'],
 [[565,567],'Compare the upper bill edge','House has more of an outward curve. Cassin’s often looks longer and straighter billed, and shows finer streaks toward the tail.'],
 [[104,105],'Check the gorget and tail','Male Costa’s has long, violet throat streamers. Male Anna’s has a broader rose-red hood. In females, the shorter tail of Costa’s barely projects past the folded wings.'],
 [[104,107,108],'Look for rust in the tail','Rufous and Allen’s both show rusty color near the base of the tail. Anna’s generally lacks that orange. To separate the two rusty-tailed birds, check the shape of the individual tail feathers.'],
 [[356,360],'Watch the outer wings as the bird soars','Red-shouldered often has translucent crescents near the wingtips. Look for a dark patagial bar on the leading edge of a Red-tailed Hawk’s inner wing.'],
 [[596,597],'Check the center of the crown','Golden-crowned usually has yellow on the forehead between dark borders. Adult White-crowned shows sharp black and white stripes. Look for tan and brown striping on young White-crowned.'],
 [[46,47],'Use head shape when the face spot is hidden','Barrow’s has a steep forehead and a bill that looks small. Common usually has a longer sloping forehead. On adult males compare a white crescent with a rounded white spot, respectively.'],
 [[242,244],'Check the legs on adults','Western usually shows pink legs, a heavy bill and a dark back. California typically has yellowish legs and both black and red near the bill tip. Immatures need a different set of clues.'],
 [[219,221],'Check the head in nonbreeding plumage','Forster’s often shows an isolated dark eye patch. On Common, a dark patch extends toward the back of the head. In breeding plumage, compare the longer tail and paler outer wings of Forster’s.'],
 [[20,21,22],'Look at the forehead and sides of the head','In breeding males, American Wigeon has a pale forehead and green behind the eye. Eurasian has a chestnut head and cream crown. Falcated Duck shows a shaggy green head and curved inner wing feathers.'],
 [[444,494],'Check the lower wing bar','Ruby-crowned Kinglet has a dark band immediately below it and repeatedly flicks its wings. Hutton’s Vireo usually shows a pale area there, a heavier bill and slower movements.'],
 [[494,495],'Follow the pale line around the eye','Ruby-crowned shows a broken white eye ring. Golden-crowned has a long white eyebrow below a dark crown stripe. A hidden red patch does not rule out Ruby-crowned.'],
 [[446,447,448],'Compare the cheek, back and sides together','A sharp boundary between a blue-gray cheek and white throat favors Blue-headed. Softer contrast and an olive back favor Cassin’s. A gray back with very little yellow favors Plumbeous.'],
 [[446,447],'Check the cheek in neutral light','Blue-headed tends to have a crisper white throat against a darker cheek. Cassin’s usually shows a softer transition to the back. Dull individuals can be inseparable from a single photo.'],
 [[446,448],'Check the back and flight feathers','Olive on the back and yellow-green feather edges favor Cassin’s. Even gray from head through back favors Plumbeous. Wear can erase the color on Cassin’s.'],
 [[442,443],'Watch the tail','Gray Vireo often lifts a noticeably long tail in dry scrub. Bell’s usually shows more contrast between its wing bars and tends to stay lower in dense cover.'],
 [[449,450],'Find where the yellow is strongest','On Philadelphia, check the middle of the throat and the dark line between eye and bill. Western Warbling usually has a paler throat with any yellow strongest along the sides.'],
 [[451,452],'Compare the eyebrow and undertail','Red-eyed usually has a sharply outlined cap and little yellow below. Yellow-green often shows extensive yellow on the sides and under the tail, with a softer cap border.'],
 [[317,318],'Compare head width to neck width','Pelagic has a tiny head and fine bill above a narrow neck. Brandt’s looks heavier through the head and neck. A white flank patch is especially useful for breeding Pelagic.'],
 [[319,320],'Look just behind the bill','Double-crested has more orange skin, extending up in front of the eye. Neotropic often has a sharp, white-edged V at the back of the throat patch and a proportionally longer tail.'],
 [[565,566,567],'Compare the face and the streaks','On female-type birds, start with the eyebrow. House usually looks plain, Purple has a bold cheek border, and Cassin’s often shows finer streaks continuing under the tail.'],
 [[565,566],'Check the flanks before the red','Male House Finches keep strong brown flank streaks. Purple usually looks cleaner below, with a broader wash of color above. On females compare the much stronger face pattern of Purple.'],
 [[346,347],'Watch the head in flight','Cooper’s projects its head well beyond the leading edge of the wings. Sharp-shinned often looks small-headed with wrists pushed forward. Tail shape can change with posture.'],
 [[164,169],'Look at clean legs, then the bill','Least usually has yellowish legs and a fine-tipped bill. Western has black legs and often a longer, drooping bill. Mud and glare can disguise the legs.'],
 [[170,171],'Listen before estimating bill length','Long-billed often gives a sharp single keek. Short-billed often gives a quick series of softer notes. Bill lengths overlap, especially across sexes.'],
 [[181,185],'Compare the bill with the head','Greater usually has a bill much longer than the head, often tilted slightly upward. Lesser usually has a fine, straight bill about as long as the head.'],
 [[33,34],'Wait for a resting profile','Greater Scaup often has a broad, rounded head. Lesser usually peaks farther back. Diving flattens the feathers, so compare several relaxed views.'],
 [[107,108],'Check the back, then the spread tail','A solid orange back strongly favors an adult male Rufous, but some are green. Female and immature birds often need a detailed view of individual tail feathers.'],
 [[332,336],'Compare the bill and feet','Adult Snowy Egrets have a thin black bill and bright yellow feet. American Egrets are much larger, typically with a yellow bill and all-dark feet.'],
 [[3,4],'Compare the bill base','Ross’s has a short, steep-sided bill with a straighter base. Snow usually shows a larger bill with an obvious dark grin line. Hybrids can fall between.'],
 [[8,9],'Look at proportions rather than apparent distance','Cackling tends to have a tiny bill and compact head on a short neck. Small Canada Geese can overlap, so compare birds in the same flock.'],
 [[526,527],'Check the chest','Rust across the breast points to Western, especially on males. Mountain often looks longer-winged and paler below, and frequently hovers over open ground.'],
 [[429,430],'Listen for the song','Alder gives a rough rising fee-bee-o. Willow gives an emphatic fitz-bew. Silent birds can defy identification even with excellent photos.']
];
const familyTips={
 Anatidae:'Look at the outline of the head and the bill before relying on body color. Females and molting males can look very different from breeding males.',
 Laridae:'Compare birds of similar ages. Look at bill proportions, wingtips and leg color together. Immatures can take several years to acquire adult markings.',
 Scolopacidae:'Compare bill length to the bird’s own head. Check leg color in good light, then watch whether it picks, probes or sweeps.',
 Trochilidae:'Check the tail shape and where color appears on the head. A bright throat can look black until the bird turns toward the light.',
 Accipitridae:'Follow the outline from wingtip to tail and watch several wingbeats. Age and molt can change the plumage dramatically.',
 Tyrannidae:'Watch tail motion when the bird lands, then listen. Calls can be more reliable than plumage for nearly identical flycatchers.',
 Parulidae:'Trace the eyebrow and eye ring, then check where the yellow stops. Look under the tail when the bird moves overhead.',
 Passerellidae:'Follow the lines above and below the eye, then check the breast and flanks separately for streaking.',
 Fringillidae:'Compare bill profile, face pattern and flank streaks. The intensity of red or yellow depends on age, sex and diet.',
 Picidae:'Check the pattern on the back, then the shape and placement of red on the head. Look for differences between sexes.',
 Hirundinidae:'Watch the tail in a turn, then look at the rump, throat and breast as the bird banks.',
 Corvidae:'Start with the silhouette, crest and bill shape. Listen to repeated calls and look at the tail when it fans.',
 Alcidae:'Look at bill depth and the border between dark and pale areas on the face. Winter plumage can obscure breeding marks.',
 Podicipedidae:'Check the bill angle and where the dark cap ends relative to the eye. Wait for the head feathers to settle after a dive.',
 Ardeidae:'Check the legs and feet as well as bill color. Watch whether the bird waits, stalks or actively stirs prey.',
 Columbidae:'Look for wing spots and the pattern of the spread tail. Count the notes in repeated calls.',
 Strigidae:'Compare facial disks, eye color and streaking. The shape of the head changes when ear tufts lie flat.'
};
function relativeClue(group){
 if(!group.every(b=>b.size))return '';
 const names=['body mass','bill length','tail length','wing length','bill depth'];
 const choices=[1,2,4,0].map(k=>{
  const sorted=group.slice().sort((a,b)=>a.size[k]-b.size[k]);
  const lo=sorted[0],hi=sorted.at(-1);
  const ratio=hi.size[k]/lo.size[k];
  return {k,lo,hi,ratio,rank:ratio**(k===0?1/3:1)};
 }).sort((a,b)=>b.rank-a.rank);
 const {k,lo,hi,rank}=choices[0];
 if(rank<1.17)return 'These birds are close in overall measurements. Prioritize plumage and behavior over apparent size.';
 const unit=k?' mm':' g';
 return 'Average '+names[k]+' ranges from '+lo.size[k]+unit+' in '+lo.name+' to '+hi.size[k]+unit+' in '+hi.name+'. Use the proportions as a guide. Photos are shown at different scales.';
}
function groupKey(group){
 const ids=group.map(b=>b.i);
 const all=values=>ids.every(i=>values.includes(i));
 const exact=lessons.find(([values])=>values.length===ids.length&&all(values));
 if(exact)return [exact[1],exact[2]];
 if(ids.some(i=>i===494||i===495)&&ids.some(i=>birds[i].genus==='Vireo')&&group.every(b=>['Regulidae','Vireonidae'].includes(b.family))){
  return ['Watch the pace, then check the bill','Kinglets often hover, hang upside down and flick through the tips of branches. Vireos usually move more deliberately and have thicker, slightly hooked bills. Both can hang upside down, so confirm with the face and wing pattern.'];
 }
 const sameFamily=group.every(b=>b.family===group[0].family);
 const family=group[0].family;
 if(sameFamily&&['Vireonidae','Phalacrocoracidae'].includes(family)){
  const axes=family==='Vireonidae'?vireoKey:cormorantKey;
  const matched=axes.map(([title,rows])=>[title,rows.map(([trait,values])=>[trait,group.filter(b=>values.includes(b.i)).map(b=>b.name)]).filter(r=>r[1].length)]);
  const valid=matched.filter(([,rows])=>rows.length>1&&rows.flatMap(r=>r[1]).length===group.length);
  if(valid.length){
   const [title,rows]=valid[0];
   return [title,family==='Vireonidae'?'Check the wing bars next. Light, feather wear and age can soften these differences.':'Facial colors are strongest in breeding adults. Use neck shape and tail length as a second check.',rows];
  }
 }
 const relative=relativeClue(group);
 if(sameFamily&&familyTips[family])return ['Where to start',familyTips[family]+(relative&&group.length<5?' '+relative:'')];
 if(relative)return ['Compare proportions',relative];
 return ['Where to start','Check the bill in profile and trace the pattern around the eye. Use movement and calls to test your first impression.'];
}
