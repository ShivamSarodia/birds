// December 2026 review of the v21 roster. Each row holds the checklist index,
// rejected views, withheld views and contrasting plumage. A-D are the original
// four, E-L are additions. Appearance does not verify sex or age.
const photoReview=(()=>{
  if(typeof extraPhotos==='undefined'||typeof emeryvilleExtras==='undefined')return {};
  const roster=birds.concat(emeryvilleExtras);
  const rows=[
// INSERT REVIEW ROWS
  ];
  // Refuse to apply positional marks to a differently ordered checklist.
  if(roster.length!==rows.length||roster[7].name!=='Wood Duck'||
     roster[160].name!=='Nanday Parakeet'||roster[282].name!=='Western Tanager'||
     roster[286].name!=="Barrow's Goldeneye"||roster[289].name!=='Lesser Black-backed Gull')return {};
  const review={};
  for(const [index,reject,hold,variation] of rows){
    const b=roster[index],pool=b.photos.concat(extraPhotos[b.id]||[]);
    const ids=letters=>[...letters].map(c=>pool[c.charCodeAt(0)-65]?.[0]).filter(id=>id!=null);
    if(reject||hold||variation)review[b.id]={exclude:ids(reject+hold),variation:ids(variation)};
  }
  return review;
})();
