const taxonLessons=[
 ['Vireonidae','Regulidae','Watch the feeding pace, then the bill','Kinglets often flick their wings and hover or hang under twigs. Vireos usually move more deliberately, pausing to inspect leaves with a thicker, slightly hooked bill. Both may feed upside down, so posture alone is weak evidence.'],
 ['Vireonidae','Parulidae','Look past the eye ring','Most vireos have a deeper bill with a tiny hook at the tip and pause over individual leaves. Most wood-warblers have a finer, more pointed bill and move quickly through several branches. Check calls when the pattern overlaps.'],
 ['Vireonidae','Tyrannidae','Watch what happens after a pause','Vireos usually keep working along the branch. Many flycatchers dart out after an insect and return to a lookout. Check for a wide bill base on a flycatcher and a small hooked tip on a vireo.'],
 ['Regulidae','Parulidae','Look for a short tail and constant motion','Kinglets look round and very short-tailed, often hovering at twig tips. Many wood-warblers have a longer, more defined body and tail. Both can flick their wings, so also check the face and call.'],
 ['Urile','Nannopterum','Check the bare skin around the bill','In California, orange or yellow skin on the face or throat points toward Nannopterum. Look for a dark, fine bill or a pale chin patch with a blue breeding pouch in Urile. Urile favors rocky coasts, but both genera use salt water.'],
 ['Accipitriformes','Falconiformes','Compare wing shape through several beats','Most falcons show long pointed wings in fast, direct flight. Many hawks and eagles spread finger-like tips when soaring. Forest hawks have shorter, rounded wings. A diving hawk can pull its wings into a point.'],
 ['Cathartiformes','Accipitriformes','Watch the soaring posture','New World vultures have small, bare heads and often glide a long time between flaps. Turkey Vultures rock in a shallow V. Check the head and underside as some hawks mimic that flight.'],
 ['Hirundinidae','Apodidae','Watch turns and landing sites','Swifts sweep back long, curved wings with very little bend at the wrist and cling to vertical surfaces. Swallows bend the wings more, often spread a forked tail and readily perch on wires.'],
 ['Fringillidae','Passerellidae','Look at how the bird handles seeds','Finches often clip seeds directly from plants with a deep bill. Many New World sparrows forage on the ground and scratch leaf litter with both feet. Some of each do both, so look at the head pattern too.'],
 ['Scolopacidae','Charadriidae','Watch the feet between pecks','Plovers often run, stop and pick a visible item using a short bill. Many sandpipers keep stepping while probing. Some sandpipers also pick from the surface, so compare eye size and bill length.'],
 ['Numenius','Limosa','Trace the bill from base to tip','Curlew bills bend downward. Godwit bills tend to be straighter or slightly upturned and often have a pink base. Use a side view because foreshortening can hide the curve.'],
 ['Ardeidae','Gruidae','Follow the neck in sustained flight','Herons usually fold the neck into an S, while cranes fly with the neck extended. Both have long trailing legs. Wait until the bird is clear of its takeoff or landing.'],
 ['Podicipediformes','Gaviiformes','Watch the bill and the waterline','Loons usually look long and low with a spear-like bill and heavy neck. Most grebes look shorter and higher in the stern with a tiny, fluffy tail. Western and Clark’s Grebes also have long necks and pointed bills.'],
 ['Anseriformes','Podicipediformes','Check the tail and the bill','Most ducks have a broad, flattened bill and a distinct tail. Grebes have almost no visible tail and a narrower bill. Mergansers complicate the bill test, so check the rear profile.'],
 ['Picidae','Sittidae','Watch the direction of travel on the trunk','Nuthatches readily walk headfirst down bark without bracing a tail. Woodpeckers usually hitch upward, often resting stiff tail feathers against the trunk.'],
 ['Empidonax','Contopus','Check how far the wingtips reach','Pewees often have long primary feathers extending well beyond the folded inner wing and a subdued eye ring. Many Empidonax look shorter-winged with a brighter eye ring. Voice is especially useful where these features overlap.'],
 ['Buteo','Astur','Compare the wings with the tail','Buteos tend to have broad wings and a comparatively short tail. Astur hawks show a long steering tail behind shorter rounded wings and often alternate quick flaps with glides.'],
 ['Calypte','Selasphorus','Look at the base of the spread tail','Rust at the base of the tail favors Selasphorus. Calypte usually shows a greener or darker tail. Females and young birds are easier to judge in a clear view of a fanned tail.'],
 ['Larus','Sterna','Watch the wingbeats over water','Sterna terns often hover and plunge on narrow pointed wings, with forked tails and straight bills. Larus gulls usually have broader wings, heavier bills and a more even glide.'],
 ['Anas','Aythya','Check how the bird gets underwater','Anas ducks often tip forward to reach below the surface, while Aythya usually dive completely. Watch repeated feeding attempts because either group can occasionally change tactics.'],
 ['Ardea','Egretta','Compare bulk and hunting movements','Ardea generally look long-necked and heavy-billed, often waiting motionless before striking. Egretta tend to look finer and often chase prey or stir it with their feet. White plumage occurs in both.']
];
function differential(group){
 const ids=t=>new Set((t.members||[t]).map(b=>b.i));
 const sets=group.map(ids);
 for(let a=0;a<group.length;a++)for(let b=a+1;b<group.length;b++){
  const [i,j]=sets[a].size<=sets[b].size?[a,b]:[b,a];
  if(![...sets[i]].every(id=>sets[j].has(id)))continue;
  if(sets[i].size===sets[j].size)return ['The same California species',group[i].name+' and '+group[j].name+' cover exactly the same birds on this checklist. There is no field mark that separates those labels here. Browse their members to compare individual species.'];
  return ['One selection includes the other',group[i].name+' belongs within '+group[j].name+'. They share traits by definition. Look for the narrower selection’s distinctive marks, or browse the larger group to compare its members.'];
 }
 const belongs=(t,key)=>(t.members||[t]).every(b=>b.genus===key||b.family===key||b.order===key);
 for(const [left,right,title,tip] of taxonLessons){
  if(group.some(t=>belongs(t,left))&&group.some(t=>belongs(t,right)))return [title,tip];
 }
 const pattern=habitatKey(group);
 if(pattern)return pattern;
 if(group.every(t=>!t.rank||t.members.length===1)){
  const [title,tip]=groupKey(group.map(t=>t.members?.[0]||t));
  return [title,tip];
 }
 // Use a measurement only when the selected species means clearly separate.
 const candidates=[];
 for(const k of [1,2,4,0]){
  const ranges=group.map(t=>{
   const members=t.members||[t];
   if(!members.every(b=>b.size))return null;
   const values=members.map(b=>b.size[k]);
   return {name:t.name,min:Math.min(...values),max:Math.max(...values)};
  });
  if(ranges.includes(null))continue;
  ranges.sort((a,b)=>a.max-b.max);
  const low=ranges[0],high=ranges.reduce((x,y)=>x.min>y.min?x:y);
  const gap=(high.min/low.max)**(k===0?1/3:1);
  if(gap>1.22)candidates.push({gap,k,low,high});
 }
 if(candidates.length){
  const {low,high,k}=candidates.sort((a,b)=>b.gap-a.gap)[0];
  const unit=k?' mm':' g';
  return ['Compare '+metrics[k].toLowerCase(),'Among these California birds, species averages for '+low.name+' reach '+low.max+unit+', while those for '+high.name+' start at '+high.min+unit+'. Individuals vary. Check shape and behavior too, since photos use different scales.'];
 }
 return ['First clues','Confirm these clues with body shape and feeding movements. Broad groups can contain very different birds.',group.length<=8?group.map(t=>[t.name,t.notes[0]]):null];
}
// A global habitat or feeding habit is a clue, never a requirement for an individual.
const patterns=[
 {title:'Compare habitats',words:{Forest:'Closed forest',Woodland:'Woodland or forest edges',Shrubland:'Shrubby cover',Wetland:'Freshwater wetlands',Marine:'Ocean and nearshore waters',Coastal:'Beaches, estuaries or tidal flats',Grassland:'Open grassland',Rock:'Rocky ground or cliffs',Desert:'Dry, open country',Riverine:'Rivers and streams','Human Modified':'Towns, gardens or farmland'}},
 {title:'Watch what they eat',words:{Invertivore:'Insects or other land invertebrates',Granivore:'Seeds and nuts',Frugivore:'Fruit',Omnivore:'A varied diet',Nectarivore:'Flower nectar',Vertivore:'Land vertebrates','Aquatic predator':'Aquatic prey','Herbivore terrestrial':'Leaves and other plant matter','Herbivore aquatic':'Aquatic plants',Scavenger:'Carrion or scraps'}},
 {title:'Watch where they feed',words:{Terrestrial:'Walking, hopping or wading',Insessorial:'Perching above ground',Aquatic:'Floating or diving',Aerial:'Foraging on the wing'}}
];
function habitatKey(group){
 if(group.length>8)return;
 let best=0,answer;
 patterns.forEach(({title,words},k)=>{
  const rows=[],distinct=new Set();
  let strength=1;
  for(const t of group){
   const members=t.members||[t],freq=new Map();
   for(const b of members){
    const value=ecology[b.id]?.[k];
    if(words[value])freq.set(value,(freq.get(value)||0)+1);
   }
   const common=[...freq].sort((a,b)=>b[1]-a[1])[0];
   if(!common||common[1]/members.length<2/3)return;
   const [value,n]=common;
   strength=Math.min(strength,n/members.length);
   distinct.add(value);
   rows.push([t.name,words[value],t.rank?n+' of '+count(members.length):'']);
  }
  if(distinct.size<2)return;
  const score=strength*distinct.size;
  if(score<=best)return;
  best=score;
  answer=[title,'These habits are typical across each species’ global range. Season and local conditions can change what you see.',rows];
 });
 return answer;
}
