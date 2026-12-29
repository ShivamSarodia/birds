'use strict';
// Habitat, search location, social habits and activity cues. Indices refer to
// data/fieldmark.json. Species sharing a field setting share these search tips.
const fieldSettings=new Map();
function setting(ids,habitat,where,social,active){
 for(const i of ids){
  if(fieldSettings.has(i))throw Error('Duplicate field setting '+i);
  fieldSettings.set(i,{habitat,where,social,active});
 }
}
setting([0,1],'Freshwater marshes and flooded fields.','Check the open water alongside tall reeds and rice stubble.','Often gathers in noisy flocks.','Watch for flights between feeding fields and marshes around dusk.');
setting([2,7],'Sheltered bays, coastal lagoons and tidal flats.','Scan the tideline and eelgrass beds beyond the mud.','Look through flocks of coastal geese.','A falling tide brings submerged food within reach.');
setting([3,4,5,6,8,9],'Wetlands, pasture and agricultural land.','Scan resting geese on open water and feeding birds in stubble.','Family groups often stay together within large flocks.','Watch for birds leaving roosts in the morning and returning late in the day.');
setting([10,11,12],'Shallow lakes, flooded fields and marshes.','Scan the far side of open water and nearby harvested fields.','Often seen in pairs or family groups among other swans.','Early flights to feeding areas offer good views of the wings.');
setting([13,49],'Wooded ponds, slow streams and quiet backwaters.','Check the shade under overhanging branches and around fallen logs.','Often in pairs or small groups.','Search quiet water early, before boat traffic disturbs the edges.');
setting([14,15,16,17,18,27],'Shallow marshes, flooded cropland and pond margins.','Work along the boundary between open water and emergent plants.','Check small groups within mixed flocks of dabbling ducks.','Feeding birds often come out from cover toward evening.');
setting([19,20,21,22,23,24,25,26],'Ponds, sheltered estuaries and freshwater wetlands.','Scan shallow bays and grassy margins, including birds asleep on banks.','Often mixes with other ducks outside the breeding season.','When resting ducks start feeding, look again for bill and head markings.');
setting([28,29,30,31,32,33,34,45,46,47,48,52],'Lakes, reservoirs and sheltered bays.','Glass the deeper open water beyond the dabbling ducks.','Check rafts of diving ducks for a bird with a different head shape.','Calm mornings make it easier to follow a bird between dives.');
setting([35,36,37,38],'Rocky coasts, bays and nearshore reefs.','Watch for diving birds beside kelp and exposed rocks.','Often in small groups or among other sea ducks.','Look during lulls between sets of waves, when birds become visible again.');
setting([39,40,41,42,43,44],'Coastal waters, bays and estuaries.','Scan the sea just beyond the breakers, then farther out for dark rafts.','Look through groups of scoters and other diving ducks.','Flat seas and low glare make distant birds much easier to separate.');
setting([50,51],'Open lakes, rivers and sheltered coastal waters.','Check long stretches of water where fish collect along edges or in currents.','Often swims in loose lines or small groups.','Follow birds as they surface from a series of fishing dives.');
setting([53,54,55],'Brushy hillsides, scrub and woodland edges.','Search bare ground beside dense brush, especially near water.','Family groups join larger coveys outside the nesting season.','Watch for birds crossing tracks in the cool of morning or evening.');
setting([56,57,60],'Forest openings, woodland and shrubby slopes.','Scan the ground just inside cover and check low branches overhead.','Hens may lead groups of young. Males often advertise from cover in spring.','Walk quietly along forest edges soon after sunrise.');
setting([58],'Open alpine tundra and rocky slopes above treeline.','Check low plants, snow margins and boulders for a rounded outline.','Often in pairs or small groups.','Watch for feeding movements early or late in the day.');
setting([59,61],'Open country with native grasses and low shrubs.','Scan broad clearings bordered by cover from a distance.','Males gather on traditional display grounds in spring.','Dawn is the best time to observe displays without approaching.');
setting([62,63],'Open hillsides, fields and patches of low cover.','Check the margins of tracks and open feeding areas.','Look for groups on the ground, especially after nesting.','Try the first hours of daylight before birds retreat to cover.');
setting([64,65],'Freshwater ponds, sloughs and marshes.','Search gaps in the reeds and pockets of still water.','Often alone or with a mate or young.','Wait quietly after a dive. The bird may resurface tight against cover.');
setting([66,67,68,69,70],'Open lakes, protected bays and nearshore waters.','Watch for low profiles beyond the shallows. Check the far side of a raft.','Often rests or feeds near other grebes.','Pick calm water to track the head as the bird surfaces.');
setting([71,72,73],'Dry open ground, weedy lots and scrub near gardens.','Look below shrubs and along dusty paths where seeds collect.','Often in pairs or small feeding groups.','Check sunlit ground early, before people disturb paths.');
setting([74,75,76,77,78,79,80],'Woodland edges, gardens and settled areas with open feeding sites.','Check treetops and wires, then scan the ground below.','May gather in flocks at food or water.','Look for repeated flights between feeding and resting sites in the morning.');
setting([81,82],'Dry scrub, thorny thickets and open country.','Watch clearings, fence lines and gaps under bushes.','Check nearby cover for companions or a mate.','Watch sunny openings while the ground warms in the morning.');
setting([83,84,85],'Woodland edges, stream corridors and leafy thickets.','Check long horizontal branches inside dense foliage.','Usually encountered singly.','Watch for a quiet change of perch when caterpillars are active.');
setting([86,87],'Open country, river valleys and clearings.','Scan the sky over water and open fields against a bright horizon.','May feed in loose groups where insects gather.','Try dusk or the first light of morning.');
setting([88,89,90,91,92],'Open woods, brush and clearings.','Watch low over paths or gaps in cover from a stationary position.','Usually alone or in pairs.','Start at twilight and watch for short flights after dark.');
setting([93,94,95,96,97,98],'Open skies above ridges, water and towns.','Scan against clouds over slopes and above concentrations of swallows.','Often joins loose aerial feeding flocks.','Watch when insects rise in warming air or gather low before rain.');
setting([99,100,101,102,103,104,105,106,107,108,109,110,111,112],'Flowering gardens, open woodland and patches of native blooms.','Check flower clusters, feeders and exposed twigs nearby.','Individuals often defend a patch of flowers against other hummingbirds.','Watch a productive plant for several minutes. Birds often return along the same route.');
setting([113,114],'Open fields, grassland and shallow wetlands.','Check harvested fields near wetland roosts and look overhead for long lines.','Pairs and families travel in flocks.','Watch flights out of shallow roost water at dawn and back at dusk.');
setting([115,122],'Tidal marshes and dense wetland vegetation.','Watch openings along channels from a trail. Leave birds a clear route into cover.','Usually concealed alone or in pairs.','A rising tide can reveal movement along the vegetation edge.');
setting([116,117,121],'Marshes, wet meadows and shallow pools with dense cover.','Scan the bases of sedges and reeds where stems meet open mud.','Often a single bird slips out of cover.','Stay still at dawn or dusk and watch the same opening for several minutes.');
setting([118,119,120],'Vegetated ponds, marshes and slow waterways.','Look along reed edges, floating plants and open lanes in aquatic vegetation.','Often near other waterbirds. Adults may lead young along the edge.','Check sheltered margins early, while birds feed in the open.');
setting([125,126],'Tidal shores, exposed reefs and shellfish beds.','Search rocks and shell banks just above the wash.','Often in pairs or small shoreline groups.','Falling water exposes fresh feeding surfaces.');
setting([127,132,133,134,135,136,137],'Estuaries, sandy beaches and tidal flats.','Scan open sand and mud for birds that stop abruptly between short runs.','Often feeds among other plovers or small sandpipers.','Follow the waterline as the tide falls. At high tide scan dry roosts from a distance.');
setting([128,129,130,138,140,143,166],'Short grass, bare fields and open flats.','Check closely cropped patches, furrows and low rises for birds standing upright.','Look for loose groups or a single bird among other shorebirds.','Scan early before heat shimmer hides distant markings.');
setting([141,142,144,145,146,147,150,176,182],'Broad mudflats, estuaries and shallow lagoons.','Search exposed flats and the edge of deeper channels.','Often feeds in loose groups and rests among other large shorebirds.','Check newly exposed mud on the ebb tide and gathering flocks on the flood.');
setting([148,149,151,160,161,179,180],'Rocky shores, jetties and coastal reefs.','Scan wet rock ledges and crevices near breaking waves.','Often among mixed groups of rock-loving shorebirds.','Watch between waves as the falling tide exposes new feeding areas.');
setting([152,153,154,156,162,167,170,171,181,183,184,185,186,187],'Shallow wetlands, flooded fields and muddy pond edges.','Check shallow water and damp vegetation beyond the smallest sandpipers.','Often feeds alongside other waders.','Watch as water recedes and small pools form along muddy margins.');
setting([155,157,159,163,164,165,168,169],'Tidal mud, shallow ponds and exposed lake margins.','Scan the nearest edge of feeding flocks for differences in bills and legs.','Often one of many small sandpipers feeding close together.','A rising tide can bring distant flocks nearer without disturbing them.');
setting([158],'Sandy beaches, tidal flats and open lake margins.','Follow the advancing line of foam. Check piles of washed-up seaweed.','Often runs in small coordinated flocks.','Watch through several waves as birds follow the backwash.');
setting([172,174,175],'Soggy pasture, marsh margins and shallow ditches.','Check clumps of damp grass for a striped back or a straight bill.','Often alone, though several birds may hide in the same patch.','Watch feeding edges near dawn or dusk without walking birds out of cover.');
setting([173],'Damp woods and brush beside clearings.','Scan leaf litter under shrubs and the edge of nearby openings.','Usually solitary.','Males may display over open ground at twilight.');
setting([177,178],'Stream banks, pond edges and shallow backwaters.','Check small mud shelves, stones and logs near the bank.','Often alone along a short stretch of shoreline.','Watch a quiet bank as the bird walks between feeding stops.');
setting([188,189,190],'Open water, productive lakes and shallow pools.','Search the surface for small, buoyant birds picking at tiny prey.','May gather into dense feeding flocks.','Scan sheltered water and lines of floating debris when glare is low.');
setting([191,192,193,194],'Open ocean and coastal waters near feeding seabirds.','Watch the edges of tern and gull flocks for a rapidly approaching pursuer.','Often travels singly or in small numbers.','Follow sudden chases when seabirds are carrying fish.');
setting([195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211],'Marine waters, from coastal bays to offshore feeding grounds.','Scan wave troughs for low-floating birds and check fast flights close to the surface.','Often in pairs or small groups at sea. Several groups may gather over prey.','Use calm conditions to track successive dives.');
setting([212,213,220,226,227,228,230,234],'Open ocean and productive coastal waters.','Check distant feeding flocks and the surface along current lines.','Often associated with other seabirds at food sources.','Watch birds turning into the light for a view of the upperwing.');
setting([214,215,216,217,218,219,221,222,223,224],'Bays, lagoons and open water near sandbars.','Scan above feeding fish and check low islands where birds rest.','Often feeds and roosts with other terns.','Watch for flocks gathering over prey or returning to a roost.');
setting([225],'Sheltered bays, coastal lagoons and estuaries.','Watch smooth stretches of water beside flat sandy roosts.','Often rests in close groups among terns.','Check calm water at dusk for low skimming passes.');
setting([229,231,232,233,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252],'Open water, shorelines and exposed roost sites.','Scan loafing gulls on bars, beaches and open banks. Compare birds of similar age.','Look through mixed gull flocks, including birds at the edge.','On the coast try high tide, when resting gulls concentrate.');
setting([253,254,255,307,308,309,310,311,312,313,314,315],'Marine waters near islands and along coastlines.','Check the horizon and scan above feeding seabirds.','May appear alone or join birds over schooling fish.','Follow activity over baitfish, especially when smaller birds suddenly gather.');
setting([256,257,258,259,260],'Bays, nearshore waters and large lakes.','Scan beyond the surf and along open channels. Watch for a long bill held above the water.','Often feeds alone, though several birds may use the same area.','A calm morning helps you follow dives and spot low profiles.');
setting([261,262,263,264,265,266,267,268,269],'Open ocean, especially productive offshore waters.','From a boat, scan long wave crests and the horizon for extended glides.','Usually widely spaced, sometimes gathering around fishing vessels.','In steady wind, follow the long arcs as birds bank above the swell.');
setting([270,271,272,273,274,275,276,277,278,279,280,281],'Open ocean and offshore current boundaries.','Scan just above the water along slicks, where small prey concentrates.','Loose feeding groups may include several storm-petrel species.','Watch in low glare and moderate swell to keep small birds in view.');
setting([282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305],'Open ocean, shelf waters and offshore upwellings.','Scan parallel to the waves and check both sides of a bird as it banks.','Look for single birds passing through feeding concentrations of seabirds.','Wind helps reveal a repeated pattern of glides, turns and wingbeats.');
setting([306,321,322,323,324],'Marshes, flooded fields and shallow lagoons.','Check receding pools and the soft margins of channels.','Often feeds near other long-legged waders.','Watch early flights from communal roosts and gatherings at shrinking pools.');
setting([316,320],'Warm lakes, slow rivers and sheltered backwaters.','Check submerged branches, low perches and open water along the banks.','May rest alongside other fish-eating birds.','After fishing, birds often climb out onto a favorite perch.');
setting([318],'Rocky coasts, sea cliffs and inshore waters.','Scan narrow ledges on steep cliffs and water near rocky headlands.','May perch apart from a larger gathering of other cormorants.','Check cliff faces when birds return from fishing trips.');
setting([325,326],'Bays, estuaries and broad stretches of open water.','Check quiet sandbars and follow concentrations of schooling fish.','Often in groups, sometimes traveling in long lines.','Scan roost sites early and watch for returning groups late in the day.');
setting([327,328],'Freshwater marshes and dense reed beds.','Search gaps in the stems at water level for a bill pointing upward.','Often feeds alone and stays concealed.','Wait quietly at a marsh edge at first or last light.');
setting([329,330,331,335,338],'Ponds, marshes and shallow waterways.','Scan the transition between cover and open water, including shaded banks.','Often hunts alone but may gather with other herons at rich feeding spots.','Check shallows when prey is concentrated by falling water.');
setting([333,334],'Wooded wetlands, marshes and sheltered shorelines.','Check shaded branches over water by day and exposed banks at dusk.','Often roosts communally and spreads out to feed.','Watch the roost around sunset for departing birds.');
setting([337],'Pastures, farmland and grassy roadsides.','Scan around the feet of grazing animals and behind farm equipment.','Often feeds in small groups and shares roosts with other herons.','Follow moving livestock that flush insects from the grass.');
setting([339,340,341],'Open landscapes near hills, cliffs or tall trees.','Search the skyline above slopes and circle back to bare roost branches.','May gather in communal roosts or circle with other soaring birds.','Look up as warming ground creates rising air later in the morning.');
setting([342,350,351],'Large lakes, rivers, estuaries and coasts.','Check tall snags, poles and treetops overlooking open water.','Usually alone or in pairs, sometimes several around a good food source.','Watch fishing areas early and check overhead as rising air develops.');
setting([343,349,358,360,361,362,397,398,402],'Open fields, grassland and scrub.','Scan fence lines and prominent perches, then sweep over the fields for hunting birds.','Often hunts alone. Several may gather where prey is plentiful.','Try early morning for hunting passes and later morning for soaring.');
setting([344,352,357],'Open woodland, forest edges and river corridors.','Scan above the treetops for circling or gliding birds.','Watch for groups in transit, particularly during migration.','Warming air from midmorning onward can bring birds overhead.');
setting([345,396,400],'Broad open terrain, hills and sparsely wooded country.','Scan distant ridges and prominent perches with a clear view of the ground.','Usually encountered singly or in pairs.','Check perches early and the skyline when wind lifts over slopes.');
setting([346,347,348,353,354,355,356,359],'Wooded edges, canyons and patches of trees near open ground.','Scan exposed limbs and watch for low flights between stands of trees.','Often alone or paired. Check for additional birds if one is calling repeatedly.','Watch from a clear viewpoint as the morning warms.');
setting([363,374,375],'Grassland, marshes and open farmland with nearby cover.','Scan low over grass and along field margins. Keep clear of roosts.','Usually hunts alone, sometimes near others in prey-rich fields.','Try the last hour of daylight into dusk.');
setting([364,365,366,369,371,372,376],'Woodland and forest with mature trees and sheltered roosts.','Look for a still outline at a trunk fork or near a tree cavity. Keep your distance.','Usually solitary or paired.','Listen at dusk and watch clearings as birds begin to move.');
setting([367,370],'Open, low vegetation and bare ground.','Scan small rises, posts and open patches from a distance.','Individuals may sit well apart even when several use one area.','Check low perches early and late in the day.');
setting([368,373],'Forest margins, openings and wooded slopes.','Check branches overlooking open hunting areas. Follow the attention of scolding songbirds.','Usually seen singly.','Try the hours around sunrise or sunset while there is still light.');
setting([377],'Rivers, ponds, harbors and sheltered coastlines.','Follow banks to a bare branch or wire directly over water.','Usually patrols a stretch of water alone.','Watch clear water when glare is low enough to see diving attempts.');
setting([378,393,394],'Open woods, sparse trees and patches of bare ground.','Check soil beneath trees as well as trunks, posts and dead branches.','Often alone or in pairs.','Search open ground in the morning for birds feeding on ants.');
setting([379,380,381],'Open woodland with scattered mature trees and snags.','Scan bare upper branches and holes in dead limbs.','Look for more birds in nearby trees around a productive feeding site.','Check exposed perches as flying insects become active.');
setting([382,390],'Desert scrub, washes and dry woodland.','Scan tall cacti, mesquites and bare limbs along washes.','Often seen singly or in pairs.','Try the cooler hours of early morning.');
setting([383,384,385,386],'Forests, streamside trees and wooded parks.','Look for rows of small sap holes, then watch the trunks nearby.','Often feeds alone. Other species may visit the same sap wells.','Return to a tree with fresh sap. Birds revisit active wells throughout the day.');
setting([387,392,395],'Mature forest with large trunks, dead wood and snags.','Check flaking bark and freshly exposed wood, including the back of each trunk.','Often encountered singly, in pairs or with recently fledged young.','Still mornings make it easier to locate tapping or falling bark.');
setting([388,389,391],'Deciduous woods, stream corridors and wooded parks.','Scan from the main trunk out along smaller limbs and check branch undersides.','Often joins loose flocks of small woodland birds.','Follow tapping and short flights between trees early in the day.');
setting([399,401],'Open shorelines, wetlands and urban areas rich in birds.','Check high perches around flocks of shorebirds, pigeons or other potential prey.','Usually hunts alone.','A flock taking off abruptly can reveal a passing falcon.');
setting([403,404,405,406,407,408],'Urban neighborhoods, parks and gardens with tall trees.','Check fruiting trees and treetops along regular flight paths.','Often travels in conspicuous flocks. Scan for other parrot species among them.','Watch around dawn and dusk for flights to and from roosts.');
setting([409,410,411,412,413,414,415,424,425,426,427],'Open woodland, leafy edges and gaps in forest.','Scan bare twigs and snags that overlook open air between trees.','Often hunts alone from a small set of perches.','Watch when insects are flying. A bird may return to the same branch after each chase.');
setting([416,417,418,419,420,421,422,423,439,440,539,543,545,546],'Open country, scattered trees and edges of clearings.','Check exposed twigs, low posts, fences and wires.','Often hunts singly or in pairs.','Watch perches in morning sun for short hunting flights.');
setting([428,429,430,431,432,433,434,435,436,438],'Woodland openings, scrub and leafy edges.','Look into gaps between branches for an upright bird pausing between short flights.','Usually hunts alone. Nearby flycatchers may belong to different species.','Watch a perch as insects become active in the morning.');
setting([437],'Ponds, streams, coastal parks and irrigated lawns.','Check low branches, rails and rocks close to water.','Typically alone or with a mate.','Watch for repeated short flights from a favored perch during daylight.');
setting([441,442,443,450,476,488,492,515,540,541,542,615,648,649,650,651,652,653,677,678],'Shrub tangles, dense low vegetation and woodland margins.','Watch small openings in the outer leaves for movement, then follow the moving stems.','Often a single bird works through one patch of cover.','Quiet mornings are good for watching birds emerge at the edge of shade.');
setting([445,446,447,448,449,451,452,486,487,489,490,636,639,640,643,644,645,646,647,654,655,656,657,658,659,660,661,662,663,664,665,667,668,669,670,671,672,673,674,675,676,679,680,681],'Wooded patches, forest edges and leafy trees.','Follow movement from branch tips to the undersides of leaves. Check the canopy from the side on slopes.','Check mixed insect-eating flocks, especially during migration.','Try sunlit edges early, then shaded foliage as the day warms.');
setting([453,454,455],'Open scrub, fields and grassland with scattered perches.','Scan the tops of bushes, fences and wires overlooking bare ground.','Usually perches alone.','Watch for short descents to the ground in morning light.');
setting([456,457,458,459,460,461,462,463],'Woodland, tree-lined edges and clearings with accessible seeds or nuts.','Scan both treetops and the ground underneath feeding trees.','Watch for pairs, family parties or a flock following the first bird.','Look for flights between feeding trees and places where food can be hidden.');
setting([464,465,466,467],'Open farmland, woodland edges and settled areas.','Check conspicuous trees, poles, roadsides and open feeding areas.','Pairs and family groups may gather where food is abundant.','Scan high perches early and watch the direction of travel late in the day.');
setting([468,504,505,509,516,518,519,520,521,522,585,600,601,610,611,686,687],'Scrub, dry thickets and brushy washes.','Scan from bare ground beneath bushes to the highest exposed twigs.','Often alone, paired or in a family group.','Check sunny openings early before birds retreat to shade.');
setting([469,470,471,472,473,485,495,499,500,501,502,641],'Woodland and mature trees in parks or forest.','Follow moving foliage, then check trunks and the undersides of limbs.','Often travels in mixed woodland flocks outside the nesting season.','On cool mornings follow active flocks along the sunlit side of trees.');
setting([474,475,550,555,556,557,558,576,577,578,579,580,584,586,587,602,605,606,617,618,619,620,695],'Open fields, grasslands and patches of low vegetation.','Scan short grass, furrows and bare ground. Watch where birds settle after a flight.','Look through loose flocks outside the nesting season.','Early light helps separate small moving birds from grass and soil.');
setting([477,478,479,480,481,482,483,484],'Open air over water, fields and clearings.','Scan low over water, then check wires and bare branches for perched birds.','Frequently feeds or rests with other swallows.','Look when insects gather above water or fly low in overcast weather.');
setting([491,493,496,497,498,523,524,536,537],'Gardens, open woodland and fruiting trees or shrubs.','Check berry clusters and exposed branches overlooking fruit.','A productive tree can bring several birds together.','Watch the first sunlit branches for feeding visits in the morning.');
setting([503,508,514,517,590,613,614,688,689,690,691,692,693,694],'Brushy edges, woodland openings and thickets.','Search low in cover, then check projecting stems and nearby treetops.','Often alone or paired in breeding habitat.','Check edge vegetation in the morning before activity moves into deeper cover.');
setting([506,507,544],'Rock outcrops, steep slopes and canyons.','Check ledges, cracks and the tops of boulders.','Often encountered singly.','Scan as the first sunlight reaches the rocks.');
setting([510,511,529,530,531,532,533,534,535,635],'Shaded woodland with dense understory and leaf litter.','Scan the ground beneath low branches and the dark edges of trails.','Often feeds alone, partly hidden.','Try quiet paths early and watch for movement in gaps between shrubs.');
setting([512,513,603,604,608,609,616,627,628],'Wet grass, marshes or dense vegetation beside water.','Look through gaps at the bases of reeds, then check exposed stems.','Scan neighboring patches for more birds feeding or resting nearby.','Try early morning when movement along the vegetation edge is easiest to follow.');
setting([525,552,553,637,638],'Stream margins and wet shoreline edges.','Check exposed stones and the boundary between running water and dry banks.','Usually seen singly along a stretch of bank.','Walk quietly upstream in good light and check rocks behind you.');
setting([526,527,528],'Open hillsides, woodland clearings and scattered trees.','Scan the highest bare twigs and low perches overlooking open ground.','Look for additional birds near a productive fruiting tree.','Morning light helps with color on distant perched birds.');
setting([547,548,549,565,568,573,574,575,629,630,632,633,634],'Open gardens, parks, weedy ground and cultivated areas.','Check seed heads, lawns and exposed perches near feeding sites.','Often gathers with other seed eaters.','Search busy feeding patches during the first hours of daylight.');
setting([554,559,560,561,562,566,567,569,570,571,572],'Woodland, forest edges and groves of seed-bearing trees.','Scan cones, catkins and bare twigs high in trees, then check the ground beneath.','Watch for groups moving between feeding trees.','Try still mornings when feeding movements stand out against the branches.');
setting([563,564],'High rocky slopes, snow margins and exposed alpine ground.','Scan gravel beside snowfields and nearby ledges.','Flocks may contain more than one rosy-finch species.','Watch snow edges during the morning thaw.');
setting([581,582,583,588,589,591,592,593,594,595,596,597,598,599,607,612],'Grassy openings, scrub margins and low vegetation.','Scan bare ground near the base of cover and watch the first low branches above it.','Check small feeding groups and mixed sparrow flocks.','Try early morning when birds come out to feed along paths.');
setting([621,622,623,624,625,626,682,683,684,685],'Open woodland, groves and tree-lined gardens.','Follow movement near outer branches, especially around blossoms and ripe fruit.','May feed near other birds drawn to the same tree.','Watch the sunlit canopy in the morning before glare builds.');
setting([631],'Wooded wetlands, damp ground and shallow pools.','Check wet leaf litter and the margins of muddy pools.','Look among other blackbirds.','Watch feeding areas near first light.');
setting([538],'Cool conifer forest and wooded parks.','Check damp leaf litter just inside the forest edge.','Often alone or in loose winter groups.','Try shaded trails early, before foot traffic increases.');
setting([551],'Wet pasture, shallow pools and marsh edges.','Look on exposed mud near short vegetation.','Check groups of pipits and other wagtails.','Watch for insects along the waterline in the morning.');
setting([642],'Wooded wetlands, river margins and swamps.','Scan low branches and vines directly over still water.','Often alone or with a mate.','Check sunlit openings above water early in the day.');
setting([666],'Low scrub, weedy edges and open lawns.','Search the ground and low branches for a pumping tail.','Often loosely associated with other warblers.','Try sunny stretches of ground in the morning.');

// Two comparison species per checklist index. Longer profiles below override the defaults.
const lookalikes=[
 // 0–9
 [1,13],[0,26],[3,7],[4,2],[3,8],[6,8],[5,9],[8,9],[9,7],[8,7],
 // 10–19
 [11,12],[10,12],[11,10],[49,23],[27,15],[16,27],[17,15],[16,18],[17,23],[23,22],
 // 20–29
 [21,22],[22,20],[21,19],[24,25],[23,25],[23,24],[23,19],[14,15],[29,30],[28,30],
 // 30–39
 [29,28],[34,32],[31,34],[34,32],[33,31],[36,38],[37,35],[36,35],[35,44],[40,43],
 // 40–49
 [41,39],[40,39],[43,39],[42,39],[38,45],[46,49],[47,45],[46,45],[49,45],[45,48],
 // 50–59
 [51,49],[50,49],[45,31],[54,55],[55,53],[54,53],[60,62],[60,53],[60,57],[61,60],
 // 60–69
 [57,56],[59,62],[56,61],[53,54],[65,68],[64,52],[68,67],[66,259],[66,64],[70,67],
 // 70–79
 [69,67],[72,75],[73,71],[72,71],[75,79],[74,71],[80,79],[78,79],[77,75],[77,74],
 // 80–89
 [76,79],[82,634],[81,85],[84,347],[85,83],[84,83],[87,88],[86,88],[91,86],[91,92],
 // 90–99
 [92,88],[92,89],[91,90],[96,97],[93,98],[96,93],[95,93],[93,96],[93,96],[100,110],
 // 100–109
 [101,99],[100,103],[103,109],[102,104],[105,103],[104,103],[109,107],[108,109],[107,109],[107,106],
 // 110–119
 [111,112],[110,112],[111,110],[114,338],[113,338],[116,118],[115,117],[116,121],[119,120],[118,52],
 // 120–129
 [118,119],[122,117],[121,117],[124,185],[123,147],[126,131],[125,149],[129,128],[129,127],[128,127],
 // 130–139
 [138,128],[133,139],[133,137],[132,139],[139,133],[136,137],[135,137],[139,133],[127,130],[133,131],
 // 140–149
 [166,143],[142,144],[144,141],[142,140],[142,147],[146,147],[145,147],[145,144],[149,151],[148,151],
 // 150–159
 [159,155],[149,150],[167,154],[167,156],[155,171],[159,154],[164,153],[163,168],[169,159],[155,169],
 // 160–169
 [161,159],[160,151],[165,167],[157,164],[169,168],[162,169],[140,152],[153,162],[169,164],[168,164],
 // 170–179
 [171,159],[170,175],[175,174],[175,172],[175,172],[174,172],[180,185],[178,180],[177,186],[180,177],
 // 180–189
 [179,177],[185,186],[185,180],[185,181],[185,187],[181,182],[178,181],[181,184],[189,190],[190,188],
 // 190–199
 [189,188],[192,193],[193,191],[192,194],[193,192],[196,197],[195,197],[195,198],[199,200],[198,200],
 // 200–209
 [199,198],[202,203],[201,203],[201,202],[199,201],[207,204],[208,205],[205,206],[206,209],[211,205],
 // 210–219
 [211,209],[210,209],[213,217],[212,217],[219,221],[216,221],[222,224],[218,231],[217,219],[220,221],
 // 220–229
 [219,221],[219,220],[224,216],[224,222],[222,223],[216,217],[230,227],[228,240],[227,231],[250,246],
 // 230–239
 [231,226],[232,233],[231,235],[231,234],[233,231],[236,239],[235,231],[239,238],[237,244],[235,237],
 // 240–249
 [241,244],[244,240],[244,249],[242,247],[241,242],[244,246],[249,245],[242,245],[242,245],[250,242],
 // 250–259
 [249,246],[247,242],[242,251],[254,255],[253,255],[254,253],[258,259],[258,259],[257,256],[260,258],
 // 260–269
 [259,257],[263,262],[263,261],[261,262],[267,266],[269,266],[269,267],[266,269],[266,267],[266,267],
 // 270–279
 [273,278],[276,273],[278,273],[274,275],[273,275],[273,274],[279,271],[273,278],[270,273],[276,280],
 // 280–289
 [279,276],[276,279],[299,227],[285,284],[283,191],[283,286],[288,287],[286,288],[289,287],[288,287],
 // 290–299
 [291,279],[290,285],[293,302],[292,302],[295,297],[301,294],[297,301],[296,300],[299,305],[298,302],
 // 300–309
 [301,297],[295,302],[299,301],[304,305],[303,305],[303,304],[325,321],[308,309],[309,307],[308,307],
 // 310–319
 [311,315],[310,315],[313,311],[312,314],[313,312],[310,311],[319,320],[319,318],[317,319],[317,320],
 // 320–329
 [319,316],[323,306],[323,321],[322,321],[321,336],[326,306],[325,313],[328,335],[327,334],[332,330],
 // 330–339
 [329,331],[330,332],[336,329],[334,335],[333,335],[334,327],[332,337],[332,336],[113,336],[341,345],
 // 340–349
 [341,339],[340,359],[350,343],[398,349],[352,343],[350,360],[347,399],[346,348],[347,346],[361,343],
 // 350–359
 [345,351],[350,345],[344,399],[354,359],[353,360],[356,357],[357,360],[356,358],[360,362],[341,360],
 // 360–369
 [356,362],[362,360],[360,361],[375,374],[365,376],[364,376],[374,371],[373,363],[376,365],[364,376],
 // 370–379
 [368,376],[372,366],[371,366],[372,371],[375,366],[374,363],[365,368],[335,437],[393,387],[380,381],
 // 380–389
 [379,381],[380,386],[390,389],[385,387],[385,386],[384,386],[385,384],[391,392],[391,389],[390,388],
 // 390–399
 [389,388],[388,387],[387,391],[394,382],[393,382],[381,466],[341,360],[398,399],[397,399],[398,401],
 // 400–409
 [402,401],[402,399],[401,400],[405,406],[405,407],[404,407],[403,405],[408,405],[407,405],[435,438],
 // 410–419
 [411,412],[412,414],[411,410],[414,411],[413,411],[419,416],[417,420],[416,420],[420,419],[418,416],
 // 420–429
 [418,416],[418,423],[423,420],[422,421],[426,425],[426,424],[427,424],[426,425],[435,431],[430,431],
 // 430–439
 [429,431],[432,434],[434,435],[434,432],[432,433],[428,432],[435,434],[438,439],[437,439],[438,440],
 // 440–449
 [439,438],[445,442],[443,444],[442,448],[494,446],[441,446],[447,448],[446,448],[446,447],[450,451],
 // 450–459
 [449,451],[452,450],[451,449],[455,454],[455,453],[454,453],[463,461],[461,462],[459,461],[458,461],
 // 460–469
 [461,462],[462,460],[461,460],[456,457],[465,467],[464,466],[467,634],[466,341],[485,644],[470,471],
 // 470–479
 [469,471],[469,470],[473,485],[472,485],[475,557],[474,557],[608,488],[480,478],[479,480],[478,483],
 // 480–489
 [477,478],[478,482],[483,484],[484,482],[483,482],[468,471],[490,487],[486,490],[490,644],[490,494],
 // 490–499
 [489,486],[498,523],[485,611],[494,644],[444,495],[494,470],[497,538],[496,498],[497,524],[501,500],
 // 500–509
 [501,499],[500,499],[499,641],[504,505],[505,503],[504,503],[507,514],[506,508],[514,506],[508,518],
 // 510–519
 [511,514],[510,514],[513,508],[512,514],[508,510],[523,615],[518,521],[522,523],[516,520],[521,516],
 // 520–529
 [521,518],[519,520],[517,523],[515,522],[632,630],[510,515],[527,528],[526,528],[527,523],[531,530],
 // 530–539
 [531,529],[532,530],[531,529],[532,531],[537,538],[533,532],[537,538],[538,536],[537,536],[426,543],
 // 540–549
 [541,542],[540,542],[540,526],[438,539],[528,545],[546,439],[545,527],[548,549],[547,549],[548,565],
 // 550–559
 [551,552],[550,552],[550,553],[552,550],[557,555],[557,556],[557,555],[556,555],[557,475],[565,560],
 // 560–569
 [562,559],[565,566],[560,566],[564,565],[563,565],[566,567],[565,567],[566,565],[573,572],[572,565],
 // 570–579
 [571,567],[570,572],[575,573],[575,574],[573,575],[573,574],[579,577],[579,576],[576,577],[577,576],
 // 580–589
 [576,475],[582,588],[581,596],[592,584],[605,606],[586,600],[585,602],[576,586],[589,592],[588,592],
 // 590–599
 [592,595],[588,589],[589,588],[607,608],[588,592],[590,596],[597,599],[596,598],[597,596],[596,597],
 // 600–609
 [601,585],[600,602],[606,586],[604,608],[603,606],[584,606],[607,608],[608,606],[607,609],[608,607],
 // 610–619
 [611,613],[610,612],[611,608],[614,611],[613,611],[445,652],[627,628],[616,587],[619,620],[620,618],
 // 620–629
 [619,618],[622,625],[621,624],[624,622],[625,622],[624,621],[622,624],[628,630],[627,630],[630,632],
 // 630–639
 [629,632],[632,630],[631,634],[634,632],[633,632],[533,531],[641,644],[638,635],[637,635],[640,644],
 // 640–649
 [639,662],[502,636],[662,653],[644,646],[643,646],[647,644],[647,644],[646,645],[649,650],[650,648],
 // 650–659
 [649,648],[653,649],[649,653],[652,677],[681,680],[668,659],[657,664],[658,656],[657,656],[668,663],
 // 660–669
 [664,663],[674,673],[644,678],[660,659],[660,643],[657,659],[668,670],[644,668],[659,666],[671,672],
 // 670–679
 [666,659],[669,674],[673,676],[674,676],[673,676],[676,672],[673,674],[653,649],[662,644],[680,681],
 // 680–689
 [681,654],[680,654],[683,684],[684,685],[683,685],[683,689],[687,561],[686,561],[689,690],[688,685],
 // 690–695
 [692,691],[692,690],[691,690],[692,690],[691,693],[586,617]
];
const genusNames={
 "Dendrocygna": "Whistling-Ducks",
 "Anser": "Grey Geese",
 "Branta": "Black Geese",
 "Cygnus": "True Swans",
 "Aix": "Wood and Mandarin Ducks",
 "Sibirionetta": "Baikal Teal",
 "Spatula": "Shovelers and Allies",
 "Mareca": "Wigeons and Allies",
 "Anas": "Mallards, Pintails, and Allies",
 "Aythya": "Scaups, Pochards, and Allies",
 "Polysticta": "Steller’s Eiders",
 "Somateria": "Eiders",
 "Histrionicus": "Harlequin Ducks",
 "Melanitta": "Scoters",
 "Clangula": "Long-tailed Ducks",
 "Bucephala": "Goldeneyes and Bufflehead",
 "Mergellus": "Smew",
 "Lophodytes": "Hooded Merganser",
 "Mergus": "Typical Mergansers",
 "Oxyura": "Stiff-tailed Ducks",
 "Oreortyx": "Mountain Quail",
 "Callipepla": "Crested Quails",
 "Meleagris": "Turkeys",
 "Bonasa": "Ruffed Grouse",
 "Lagopus": "Ptarmigans",
 "Centrocercus": "Sage-Grouse",
 "Dendragapus": "Blue Grouse",
 "Tympanuchus": "Prairie-Chickens and Sharp-tailed Grouse",
 "Phasianus": "Typical Pheasants",
 "Alectoris": "Rock Partridges",
 "Tachybaptus": "Small Grebes",
 "Podilymbus": "Pied-billed and Atitlán Grebes",
 "Podiceps": "Typical Grebes",
 "Aechmophorus": "Western and Clark's Grebes",
 "Columbina": "Small Ground Doves",
 "Zenaida": "Zenaida Doves",
 "Patagioenas": "New World Pigeons",
 "Spilopelia": "Spotted and Laughing Doves",
 "Streptopelia": "Turtle-Doves and Collared-Doves",
 "Columba": "Typical Old World Pigeons",
 "Crotophaga": "Anis",
 "Geococcyx": "Roadrunners",
 "Cuculus": "Typical Cuckoos",
 "Coccyzus": "New World Cuckoos",
 "Chordeiles": "Nighthawks",
 "Phalaenoptilus": "Common Poorwill",
 "Antrostomus": "New World Nightjars",
 "Cypseloides": "Black Swifts and allies",
 "Streptoprocne": "Collared Swifts",
 "Chaetura": "Spine-tailed Swifts",
 "Apus": "Typical Swifts",
 "Aeronautes": "Aeronautes Swifts",
 "Colibri": "Violetears",
 "Eugenes": "Magnificent Hummingbirds",
 "Lampornis": "Mountain-gems",
 "Archilochus": "Ruby-throated and Black-chinned Hummingbirds",
 "Calypte": "Anna's and Costa's Hummingbirds",
 "Selasphorus": "Rufous, Allen's, and Allied Hummingbirds",
 "Cynanthus": "Emerald Hummingbirds",
 "Basilinna": "White-eared and Xantus’s Hummingbirds",
 "Ramosomyia": "Crowned Hummingbirds",
 "Antigone": "Antigone Cranes",
 "Grus": "Typical Cranes",
 "Rallus": "Typical Rails",
 "Porzana": "Spotted Crakes and Allies",
 "Gallinula": "Typical Moorhens",
 "Fulica": "Coots",
 "Porphyrio": "Swamphens and Purple Gallinules",
 "Coturnicops": "Yellow Rails",
 "Laterallus": "Small Crakes",
 "Himantopus": "Typical Stilts",
 "Recurvirostra": "Avocets",
 "Haematopus": "Oystercatchers",
 "Pluvialis": "Golden Plovers and Grey Plover",
 "Eudromias": "Eurasian Dotterels",
 "Charadrius": "Holarctic Ringed Plovers and Allies",
 "Anarhynchus": "Sand Plovers and Allies",
 "Bartramia": "Upland Sandpipers",
 "Numenius": "Curlews",
 "Limosa": "Godwits",
 "Arenaria": "Turnstones",
 "Calidris": "Calidris Sandpipers",
 "Limnodromus": "Dowitchers",
 "Lymnocryptes": "Jack Snipes",
 "Scolopax": "Woodcocks",
 "Gallinago": "Typical Snipes",
 "Xenus": "Terek Sandpipers",
 "Actitis": "Common and Spotted Sandpipers",
 "Tringa": "Shanks, Tattlers, and Allies",
 "Phalaropus": "Phalaropes",
 "Stercorarius": "Skuas and Jaegers",
 "Uria": "Murres",
 "Cepphus": "True Guillemots",
 "Brachyramphus": "North Pacific Murrelets",
 "Synthliboramphus": "Black-and-white Murrelets",
 "Ptychoramphus": "Cassin’s Auklets",
 "Aethia": "Small Auklets",
 "Cerorhinca": "Rhinoceros Auklets",
 "Fratercula": "Puffins",
 "Onychoprion": "Tropical Terns",
 "Sternula": "Small Terns",
 "Gelochelidon": "Gull-billed Terns",
 "Hydroprogne": "Caspian Terns",
 "Chlidonias": "Marsh Terns",
 "Sterna": "Typical Terns",
 "Thalasseus": "Crested Terns",
 "Rynchops": "Skimmers",
 "Creagrus": "Swallow-tailed Gulls",
 "Rissa": "Kittiwakes",
 "Pagophila": "Ivory Gulls",
 "Xema": "Sabine’s Gulls",
 "Chroicocephalus": "Masked Gulls and Allies",
 "Hydrocoloeus": "Little Gulls",
 "Rhodostethia": "Ross’s Gulls",
 "Leucophaeus": "Hooded Gulls",
 "Larus": "Large White-headed Gulls",
 "Phaethon": "Tropicbirds",
 "Gavia": "Loons",
 "Thalassarche": "Mollymawks",
 "Phoebetria": "Sooty Albatrosses",
 "Diomedea": "Great Albatrosses",
 "Phoebastria": "North Pacific Albatrosses",
 "Oceanites": "Southern Storm-Petrels",
 "Hydrobates": "Northern Storm-Petrels",
 "Fulmarus": "Fulmars",
 "Pterodroma": "Gadfly Petrels",
 "Bulweria": "Bulwer’s and Jouanin’s Petrels",
 "Procellaria": "Large Petrels",
 "Calonectris": "Large Shearwaters",
 "Ardenna": "Southern Shearwaters",
 "Puffinus": "Small Shearwaters",
 "Mycteria": "Wood Storks",
 "Fregata": "Frigatebirds",
 "Sula": "Boobies",
 "Morus": "Gannets",
 "Anhinga": "Darters",
 "Urile": "North Pacific Cormorants",
 "Nannopterum": "American Cormorants",
 "Eudocimus": "White and Scarlet Ibises",
 "Plegadis": "Plegadis Ibises",
 "Platalea": "Spoonbills",
 "Pelecanus": "Pelicans",
 "Botaurus": "Bitterns",
 "Egretta": "Small Egrets and Herons",
 "Nyctanassa": "Yellow-crowned and Bermuda Night Herons",
 "Nycticorax": "Typical Night Herons",
 "Butorides": "Green-backed Herons",
 "Ardea": "Great Herons and Egrets",
 "Gymnogyps": "North American Condors",
 "Coragyps": "Black Vultures",
 "Cathartes": "Turkey and Yellow-headed Vultures",
 "Pandion": "Ospreys",
 "Elanus": "Elanus Kites",
 "Elanoides": "Swallow-tailed Kites",
 "Aquila": "True Eagles",
 "Accipiter": "True Accipiters",
 "Astur": "True Goshawks and Allies",
 "Circus": "Harriers",
 "Haliaeetus": "Northern Sea-Eagles and Fish-Eagles",
 "Ictinia": "Mississippi and Plumbeous Kites",
 "Buteogallus": "Black Hawks and allies",
 "Parabuteo": "Harris’s Hawks and allies",
 "Buteo": "Buteos",
 "Tyto": "Barn, Masked, Grass, and Sooty Owls",
 "Psiloscops": "Flammulated Owls",
 "Megascops": "Screech-Owls",
 "Bubo": "Typical Eagle-Owls and Horned Owls",
 "Glaucidium": "Pygmy-Owls",
 "Micrathene": "Elf Owls",
 "Athene": "Little Owls and Allies",
 "Strix": "Wood Owls",
 "Asio": "Eared Owls",
 "Aegolius": "Small Forest Owls",
 "Megaceryle": "Large Crested Kingfishers",
 "Jynx": "Wrynecks",
 "Melanerpes": "Melanerpes Woodpeckers",
 "Sphyrapicus": "Sapsuckers",
 "Picoides": "Three-toed Woodpeckers",
 "Dryobates": "Dryobates Woodpeckers",
 "Colaptes": "Flickers and Allies",
 "Dryocopus": "Black Woodpeckers",
 "Caracara": "Crested Caracaras",
 "Falco": "Typical Falcons",
 "Aratinga": "Aratinga Parakeets",
 "Psittacara": "Psittacara Parakeets",
 "Brotogeris": "Small Parakeets",
 "Amazona": "Amazon Parrots",
 "Elaenia": "Elaenias",
 "Myiarchus": "Myiarchus Flycatchers",
 "Myiodynastes": "Streaked Flycatchers",
 "Tyrannus": "Kingbirds",
 "Contopus": "Pewees",
 "Empidonax": "Empidonax Flycatchers",
 "Sayornis": "Phoebes",
 "Pyrocephalus": "Vermilion Flycatchers",
 "Vireo": "Vireos",
 "Lanius": "Typical Shrikes",
 "Perisoreus": "Gray Jays",
 "Gymnorhinus": "Pinyon Jays",
 "Cyanocitta": "Blue and Steller's Jays",
 "Aphelocoma": "Scrub-Jays and Allies",
 "Nucifraga": "Nutcrackers",
 "Pica": "True Magpies",
 "Corvus": "Crows and Ravens",
 "Auriparus": "Verdin",
 "Poecile": "Chickadees and Allies",
 "Baeolophus": "Titmice",
 "Alauda": "Skylarks",
 "Eremophila": "Horned Larks",
 "Locustella": "Grasshopper Warblers",
 "Riparia": "Sand Martins",
 "Tachycineta": "Tachycineta Swallows",
 "Stelgidopteryx": "Rough-winged Swallows",
 "Progne": "Martins",
 "Hirundo": "Typical Swallows",
 "Petrochelidon": "Cliff Swallows and Allies",
 "Psaltriparus": "Bushtits",
 "Phylloscopus": "Leaf Warblers",
 "Pycnonotus": "Typical Bulbuls",
 "Chamaea": "Wrentit",
 "Zosterops": "Typical White-eyes",
 "Corthylio": "Ruby-crowned Kinglets",
 "Regulus": "Crested Kinglets",
 "Bombycilla": "Waxwings",
 "Phainopepla": "Phainopepla",
 "Sitta": "Nuthatches",
 "Certhia": "Typical Treecreepers",
 "Polioptila": "Gnatcatchers",
 "Salpinctes": "Rock Wren",
 "Catherpes": "Canyon Wren",
 "Thryomanes": "Bewick's Wren",
 "Campylorhynchus": "Large Wrens",
 "Nannus": "Holarctic Wrens",
 "Cistothorus": "Marsh Wrens and Allies",
 "Troglodytes": "Troglodytes Wrens",
 "Dumetella": "Gray Catbirds",
 "Toxostoma": "Typical Thrashers",
 "Oreoscoptes": "Sage Thrasher",
 "Mimus": "Typical Mockingbirds",
 "Sturnus": "European and Spotless Starlings",
 "Cinclus": "Dippers",
 "Sialia": "Bluebirds",
 "Myadestes": "Typical Solitaires and Hawaiian Thrushes",
 "Catharus": "Brown Thrushes and Nightingale-Thrushes",
 "Hylocichla": "Wood Thrushes",
 "Turdus": "Typical Thrushes",
 "Ixoreus": "Varied Thrush",
 "Muscicapa": "Old World Flycatchers",
 "Luscinia": "Bluethroats and Nightingales",
 "Calliope": "Rubythroats",
 "Tarsiger": "Bluetails",
 "Ficedula": "Pied Flycatchers",
 "Monticola": "Rock-Thrushes",
 "Saxicola": "Stonechats",
 "Oenanthe": "Wheatears",
 "Vidua": "Indigobirds and Whydahs",
 "Lonchura": "Typical Munias and Mannikins",
 "Passer": "True Sparrows",
 "Motacilla": "Wagtails",
 "Anthus": "Pipits",
 "Fringilla": "Chaffinches and Bramblings",
 "Coccothraustes": "Hawfinches",
 "Carpodacus": "Rosefinches",
 "Pinicola": "Pine Grosbeaks",
 "Leucosticte": "Rosy-Finches",
 "Haemorhous": "American Rosefinches",
 "Chloris": "Greenfinches",
 "Acanthis": "Redpolls",
 "Loxia": "Crossbills",
 "Spinus": "Siskins and New World Goldfinches",
 "Calcarius": "Longspurs",
 "Rhynchophanes": "Thick-billed Longspurs",
 "Plectrophenax": "Snow Buntings",
 "Emberiza": "Old World Buntings",
 "Peucaea": "Grassland Sparrows",
 "Ammodramus": "Grass Sparrows",
 "Amphispiza": "Black-throated Sparrow",
 "Chondestes": "Lark Sparrow",
 "Calamospiza": "Lark Buntings",
 "Spizella": "Spizella Sparrows",
 "Passerella": "Fox Sparrows",
 "Spizelloides": "American Tree Sparrows",
 "Junco": "Juncos",
 "Zonotrichia": "Zonotrichia Sparrows",
 "Artemisiospiza": "Sage Sparrows",
 "Pooecetes": "Vesper Sparrow",
 "Ammospiza": "Marsh Sparrows",
 "Centronyx": "Grassland Sparrows",
 "Passerculus": "Savannah Sparrows",
 "Melospiza": "Melospiza Sparrows",
 "Melozone": "Ground-Sparrows and Brown Towhees",
 "Aimophila": "Thicket Sparrows",
 "Pipilo": "Typical Towhees",
 "Icteria": "Yellow-breasted Chats",
 "Xanthocephalus": "Yellow-headed Blackbirds",
 "Dolichonyx": "Bobolinks",
 "Sturnella": "Yellow-breasted Meadowlarks",
 "Icterus": "New World Orioles",
 "Agelaius": "Agelaius Blackbirds",
 "Molothrus": "Cowbirds",
 "Euphagus": "Rusty and Brewer's Blackbirds",
 "Quiscalus": "Typical Grackles",
 "Seiurus": "Ovenbirds",
 "Helmitheros": "Worm-eating Warblers",
 "Parkesia": "Waterthrushes",
 "Vermivora": "Golden-winged and Blue-winged Warblers",
 "Mniotilta": "Black-and-white Warblers",
 "Protonotaria": "Prothonotary Warblers",
 "Leiothlypis": "Leiothlypis Warblers",
 "Oporornis": "Connecticut Warblers",
 "Geothlypis": "Yellowthroats and Allies",
 "Setophaga": "Setophaga Warblers",
 "Cardellina": "Wilson’s Warbler and Allies",
 "Myioborus": "Whitestarts",
 "Piranga": "Piranga Tanagers",
 "Cardinalis": "Red Cardinals",
 "Pheucticus": "Pheucticus Grosbeaks",
 "Passerina": "North American Buntings",
 "Spiza": "Dickcissels"
};
const fullProfiles={
 "123": {
  "summary": "A black-and-white shorebird that takes long, high steps on improbably thin pink legs.",
  "marks": [
   [
    0,
    "Face and legs",
    "A white spot above the eye cuts into the black cap. Pair it with the very long pink legs and needle-straight bill."
   ],
   [
    1,
    "Wings",
    "From above, look for solid black wings framing a white V that extends up the back from the rump."
   ],
   [
    2,
    "Gait",
    "Each step lifts the foot well clear of the water before the toes spread out again."
   ]
  ],
  "similar": [
   [
    124,
    "An avocet’s bill curves upward, its legs are blue-gray and its black wings have broad white stripes."
   ],
   [
    185,
    "Yellow legs and a mottled gray back give it away. Its bill is thicker at the base and often tilts slightly up."
   ]
  ],
  "habitat": "Marsh pools, salt ponds and flooded fields.",
  "where": "Check thin sheets of water along muddy banks, especially near low islands.",
  "action": "A stilt leans forward to pluck prey from the surface, often taking several quick steps between pecks.",
  "social": "Pairs defend nest sites. Feeding groups often spread out among avocets.",
  "active": "As mudflats drain, watch the edges of the last shallow pools."
 },
 "124": {
  "summary": "A black-and-white wader that walks through the shallows with its upturned bill skimming the water.",
  "marks": [
   [
    0,
    "Wings",
    "Look for a broad white wedge between black panels on each spread wing, paired with a thin, upturned bill."
   ],
   [
    1,
    "Legs",
    "Long, pale blue-gray legs trail well beyond the tail in flight."
   ],
   [
    2,
    "Feeding",
    "Watch the head swing side to side as the bird walks. Several birds may sweep in step."
   ]
  ],
  "similar": [
   [
    123,
    "Look at the bill and legs. A stilt has a straight black bill and pink legs. Its open wings are solid black above."
   ],
   [
    147,
    "Also has an upturned bill, but the base is pink and the wings flash cinnamon when it takes off."
   ]
  ],
  "habitat": "Salt ponds, tidal flats and shallow lagoons.",
  "where": "Scan the water just beyond the exposed mud. Avocets often wade belly-deep.",
  "action": "They sweep for tiny crustaceans, then pause to pick individual prey off the surface.",
  "social": "Often in tight flocks, sometimes alongside stilts.",
  "active": "Follow the retreating tide. At high water, check low islands for resting flocks."
 },
 "131": {
  "summary": "A brown-backed plover as likely to turn up on a gravel lot or short lawn as at the water’s edge.",
  "marks": [
   [
    0,
    "Breast",
    "Two complete black bands cross the white breast of an adult. Count them when the bird turns toward you."
   ],
   [
    1,
    "Rump",
    "A rusty orange patch above the tail flashes as the bird lifts off or fans its tail."
   ],
   [
    2,
    "Eye",
    "At close range, look for a fine red ring around the dark eye."
   ]
  ],
  "similar": [
   [
    133,
    "A Semipalmated Plover has a single band, a short blunt bill and orange legs. A very young Killdeer can also have one band."
   ],
   [
    139,
    "A Snowy Plover has a much paler back and separate dark patches at the sides of an otherwise white chest."
   ]
  ],
  "habitat": "Gravel lots, short grass, bare fields and pond edges.",
  "where": "Look over flat, open ground with scattered pebbles. Scan the edges of paths and sports fields.",
  "action": "It runs several steps, pauses upright, then tips forward to pick up an insect or worm.",
  "social": "Pairs defend nesting areas. Small flocks gather on open ground outside the nesting season.",
  "active": "Check damp lawns after rain. Killdeer also forage under lights after dark."
 },
 "139": {
  "summary": "A sand-colored plover that can disappear against a beach the moment it stops moving.",
  "marks": [
   [
    0,
    "Chest and bill",
    "Look for two isolated side patches with white between them, a fine all-black bill and dark gray legs on a pale adult."
   ],
   [
    1,
    "Face",
    "A white eyebrow extends beyond a narrow dark stripe behind the eye. The markings can be faint."
   ],
   [
    2,
    "Movement",
    "Watch for a short run, a full stop and a quick peck at the sand."
   ]
  ],
  "similar": [
   [
    133,
    "Look for a more complete breast band and orange or yellowish legs. Its bill is shorter and thicker."
   ],
   [
    131,
    "An adult Killdeer has two full breast bands. In flight, look for a bright rusty rump."
   ]
  ],
  "habitat": "Wide sandy beaches, salt flats and dry pond margins.",
  "where": "Scan the wrack line and shallow footprints from a distance. Resting birds tuck into depressions.",
  "action": "It picks tiny invertebrates from dry sand and the wet edge left by a wave.",
  "social": "Small groups often rest together above the tide line, spaced just a few feet apart.",
  "active": "At high tide, search above the wet sand from outside any fenced areas."
 },
 "317": {
  "summary": "A dark marine diver often seen flying in low lines just above the ocean, with a pale patch tucked under its bill.",
  "marks": [
   [
    0,
    "Throat",
    "A breeding adult shows a vivid blue throat pouch edged with buff and fine white plumes on the head and neck."
   ],
   [
    1,
    "Chin",
    "Outside breeding plumage, look for a pale buff patch under the bill against a dark face. A side view helps."
   ],
   [
    2,
    "Flight",
    "Watch for a line of birds skimming low over the waves with their necks stretched out."
   ]
  ],
  "similar": [
   [
    319,
    "Double-crested shows orange skin at the bill base that rises in front of the eye. Check the face in good light."
   ],
   [
    318,
    "Pelagic has a very slim bill, a small head and a thin neck. Breeding birds show conspicuous white patches on the flanks."
   ]
  ],
  "habitat": "Coastal waters, rocky headlands and the mouths of large bays.",
  "where": "Scan low rocks, offshore ledges and the water beyond breaking waves. Look closely at birds facing sideways.",
  "action": "It dives for fish, often disappearing with a small forward leap and resurfacing well away from the starting point.",
  "social": "Often packs tightly onto rocks. Feeding groups may gather around the same school of fish.",
  "active": "Watch low flights between feeding areas and roost rocks in the late afternoon."
 },
 "319": {
  "summary": "A dark diving bird with a heavy hooked bill and an orange face, equally at home on the bay and at inland lakes.",
  "marks": [
   [
    0,
    "Face",
    "On an adult, look for orange skin that rises above the base of the bill just in front of the eye, plus a broad orange throat patch."
   ],
   [
    1,
    "Young birds",
    "The neck and chest are often distinctly paler than the belly. Check for the orange face even on a brown bird."
   ],
   [
    2,
    "Resting",
    "Often stands upright on a post with wings spread. Other cormorants do this too."
   ]
  ],
  "similar": [
   [
    317,
    "Brandt’s has a buff patch under the bill and a dark face. Breeding adults show blue throat skin instead of orange."
   ],
   [
    320,
    "A Neotropic has a longer tail relative to its body. Its throat patch comes to a point behind the bill and often has a white edge."
   ]
  ],
  "habitat": "Lakes, reservoirs, estuaries and sheltered coastal waters.",
  "where": "Check pilings, floating barriers and bare branches above water. Scan for low swimmers with only the neck and head visible.",
  "action": "It dives from the surface, propels itself with its feet and sometimes brings a fish up to turn it headfirst.",
  "social": "Often fishes in groups and gathers at communal roosts, sometimes sharing nesting trees with herons.",
  "active": "Near sunset, watch for lines or loose V formations moving toward roost sites."
 },
 "332": {
  "summary": "A white egret that often gives itself away by sprinting through the shallows after a fish.",
  "marks": [
   [
    0,
    "Feet and bill",
    "On an adult, look for bright yellow feet below black legs, a slim black bill and a white body."
   ],
   [
    1,
    "Face",
    "A yellow patch usually fills the space between the bill and the eye. It can flush reddish in courtship."
   ],
   [
    2,
    "Footwork",
    "One foot may tremble underwater as the bird tries to flush prey. Watch for a sudden jab."
   ]
  ],
  "similar": [
   [
    336,
    "Check both ends. The larger egret usually has a yellow bill and black feet. A Snowy has the reverse."
   ],
   [
    329,
    "A young Little Blue is white, but has greenish legs and a pale, dark-tipped bill. A molting bird may have blue patches."
   ]
  ],
  "habitat": "Tidal channels, shallow ponds and marshes.",
  "where": "Look along narrow creeks where water spills off a mudflat. Check the feet when a bird steps onto a bank.",
  "action": "It darts, turns and flares its wings to chase small fish into reach.",
  "social": "Often feeds in loose groups and roosts with other herons.",
  "active": "An outgoing tide concentrates prey at creek mouths. Watch these bottlenecks as the water falls."
 },
 "336": {
  "summary": "Often called the Great Egret, this tall white heron can stand motionless for minutes before striking.",
  "marks": [
   [
    0,
    "Bill and feet",
    "On a tall, all-white California heron, look for a long yellow dagger of a bill with black legs and black feet."
   ],
   [
    1,
    "Neck",
    "The neck forms a pronounced kink as the bird draws its head back before a strike."
   ],
   [
    2,
    "Hunting",
    "Look for a slow forward lean. The body may barely move while the neck extends toward prey."
   ]
  ],
  "similar": [
   [
    332,
    "Look for the Snowy’s slim black bill and yellow feet. Young Snowies may also show yellow-green up the legs."
   ],
   [
    337,
    "A cattle-egret has a much shorter, stouter bill and a compact neck. Check for pale legs and a habit of following livestock."
   ]
  ],
  "habitat": "Marshes, estuaries, lakeshores and grassy fields.",
  "where": "Scan deeper channels next to reeds and isolated white shapes in wet pastures.",
  "action": "It stalks fish with deliberate steps, then thrusts its neck forward. On land it also hunts rodents.",
  "social": "Often hunts alone, then joins other herons at communal roosts.",
  "active": "Near dusk, watch for white birds flying toward a stand of tall trees."
 },
 "444": {
  "summary": "A quietly methodical olive bird that works through oak leaves, often pausing to inspect a single twig.",
  "marks": [
   [
    1,
    "Bill",
    "Look from the side for a thick base and a slight hook at the tip. The bill is much deeper than a kinglet’s."
   ],
   [
    1,
    "Wing bars",
    "Two pale bars cross the folded wing. Look just below the lower bar for olive feathers. A black patch here points to a kinglet."
   ],
   [
    2,
    "Pace",
    "Watch for a pause and a deliberate turn of the head before it reaches into a cluster of leaves."
   ]
  ],
  "similar": [
   [
    494,
    "The kinglet has a needle-fine bill and a black patch below the lower wing bar. It flicks its wings almost constantly."
   ],
   [
    446,
    "Cassin’s has cleaner white spectacles that usually encircle the eye and contrast with a grayer head. Hutton’s eye ring often breaks at the top."
   ]
  ],
  "habitat": "Evergreen oak woodland, wooded slopes and parks with mature live oaks.",
  "where": "Scan inside the oak canopy. Check the undersides of leaves high in the tree.",
  "action": "It peers under leaves, reaches sideways for caterpillars and sometimes hangs upside down.",
  "social": "Often in pairs. In winter, check flocks of chickadees and other small woodland birds.",
  "active": "Follow a moving flock in the morning. A slower vireo may linger after the busiest birds move on."
 },
 "494": {
  "summary": "A restless olive bird that flicks its wings as it searches foliage. The red crown is usually hidden.",
  "marks": [
   [
    0,
    "Crown",
    "On a male, a narrow scarlet patch in an otherwise plain olive crown is decisive. Females lack the patch."
   ],
   [
    1,
    "Wing",
    "Find the brightest white wing bar. A sharply contrasting dark patch lies just below it, toward the wingtip."
   ],
   [
    2,
    "Movement",
    "Watch for repeated little wing flicks between hops, even when the bird stays on one branch."
   ]
  ],
  "similar": [
   [
    444,
    "Hutton’s has a stout bill with a hooked tip. The area below its lower wing bar looks olive rather than black."
   ],
   [
    495,
    "A Golden-crowned Kinglet has a bold white eyebrow and dark stripes framing a yellow or orange crown. The Ruby-crowned has a much plainer face."
   ]
  ],
  "habitat": "Wooded parks, streamside thickets, gardens and forest edges.",
  "where": "Start at the outer tips of leafy branches. Watch for a twig shaking after a tiny bird moves on.",
  "action": "It hovers briefly to pick prey from leaves, then darts to another branch.",
  "social": "Often alone among mixed flocks of chickadees, warblers and other small birds.",
  "active": "During cool mornings, watch the first sunlit patches along the edge of a thicket."
 }
};

// Shared two-species lessons from scripts/practice/compare.js.
const pairTips={
 "441/445": "Yellow-throated has a yellow throat and upper breast. White-eyed has a white throat with yellow on the flanks. Young White-eyed Vireos can have dark eyes.",
 "447/448": "Blue-headed usually has a green back behind a blue-gray hood. Plumbeous looks much more uniformly gray from the head to the back.",
 "317/319": "Orange skin near the eye points to Double-crested. A buff chin and, in breeding season, a blue throat pouch point to Brandt’s. Location alone can mislead on the coast.",
 "318/319": "Pelagic has a thin, nearly straight neck with a tiny head and no orange at the bill base. Double-crested is bulkier with a pronounced kink and orange facial skin.",
 "573/575": "American typically has white undertail coverts. Lesser tends to show yellow there, plus a short tail and a flash of white in the primaries.",
 "566/567": "Cassin’s tends to show a peak toward the back of the crown and a long, straight-edged bill. Purple usually has a rounder head and a bolder face in female-type plumage.",
 "565/567": "House has more of an outward curve. Cassin’s often looks longer and straighter billed, and shows finer streaks toward the tail.",
 "104/105": "Male Costa’s has long, violet throat streamers. Male Anna’s has a broader rose-red hood. In females, the shorter tail of Costa’s barely projects past the folded wings.",
 "356/360": "Red-shouldered often has translucent crescents near the wingtips. Look for a dark patagial bar on the leading edge of a Red-tailed Hawk’s inner wing.",
 "596/597": "Golden-crowned usually has yellow on the forehead between dark borders. Adult White-crowned shows sharp black and white stripes. Look for tan and brown striping on young White-crowned.",
 "46/47": "Barrow’s has a steep forehead and a bill that looks small. Common usually has a longer sloping forehead. On adult males compare a white crescent with a rounded white spot, respectively.",
 "242/244": "Western usually shows pink legs, a heavy bill and a dark back. California typically has yellowish legs and both black and red near the bill tip. Immatures need a different set of clues.",
 "219/221": "Forster’s often shows an isolated dark eye patch. On Common, a dark patch extends toward the back of the head. In breeding plumage, compare the longer tail and paler outer wings of Forster’s.",
 "444/494": "Ruby-crowned Kinglet has a dark band immediately below it and repeatedly flicks its wings. Hutton’s Vireo usually shows a pale area there, a heavier bill and slower movements.",
 "494/495": "Ruby-crowned shows a broken white eye ring. Golden-crowned has a long white eyebrow below a dark crown stripe. A hidden red patch does not rule out Ruby-crowned.",
 "446/447": "Blue-headed tends to have a crisper white throat against a darker cheek. Cassin’s usually shows a softer transition to the back. Dull individuals can be inseparable from a single photo.",
 "446/448": "Olive on the back and yellow-green feather edges favor Cassin’s. Even gray from head through back favors Plumbeous. Wear can erase the color on Cassin’s.",
 "442/443": "Gray Vireo often lifts a noticeably long tail in dry scrub. Bell’s usually shows more contrast between its wing bars and tends to stay lower in dense cover.",
 "449/450": "On Philadelphia, check the middle of the throat and the dark line between eye and bill. Western Warbling usually has a paler throat with any yellow strongest along the sides.",
 "451/452": "Red-eyed usually has a sharply outlined cap and little yellow below. Yellow-green often shows extensive yellow on the sides and under the tail, with a softer cap border.",
 "317/318": "Pelagic has a tiny head and fine bill above a narrow neck. Brandt’s looks heavier through the head and neck. A white flank patch is especially useful for breeding Pelagic.",
 "319/320": "Double-crested has more orange skin, extending up in front of the eye. Neotropic often has a sharp, white-edged V at the back of the throat patch and a proportionally longer tail.",
 "565/566": "Male House Finches keep strong brown flank streaks. Purple usually looks cleaner below, with a broader wash of color above. On females compare the much stronger face pattern of Purple.",
 "346/347": "Cooper’s projects its head well beyond the leading edge of the wings. Sharp-shinned often looks small-headed with wrists pushed forward. Tail shape can change with posture.",
 "164/169": "Least usually has yellowish legs and a fine-tipped bill. Western has black legs and often a longer, drooping bill. Mud and glare can disguise the legs.",
 "170/171": "Long-billed often gives a sharp single keek. Short-billed often gives a quick series of softer notes. Bill lengths overlap, especially across sexes.",
 "181/185": "Greater usually has a bill much longer than the head, often tilted slightly upward. Lesser usually has a fine, straight bill about as long as the head.",
 "33/34": "Greater Scaup often has a broad, rounded head. Lesser usually peaks farther back. Diving flattens the feathers, so compare several relaxed views.",
 "107/108": "A solid orange back strongly favors an adult male Rufous, but some are green. Female and immature birds often need a detailed view of individual tail feathers.",
 "332/336": "Adult Snowy Egrets have a thin black bill and bright yellow feet. American Egrets are much larger, typically with a yellow bill and all-dark feet.",
 "3/4": "Ross’s has a short, steep-sided bill with a straighter base. Snow usually shows a larger bill with an obvious dark grin line. Hybrids can fall between.",
 "8/9": "Cackling tends to have a tiny bill and compact head on a short neck. Small Canada Geese can overlap, so compare birds in the same flock.",
 "526/527": "Rust across the breast points to Western, especially on males. Mountain often looks longer-winged and paler below, and frequently hovers over open ground.",
 "429/430": "Alder gives a rough rising fee-bee-o. Willow gives an emphatic fitz-bew. Silent birds can defy identification even with excellent photos."
};

// Visible behaviors for profiles whose original third note focuses on voice.
const visibleActions={
 3:'Large flocks lower their heads together to graze. Birds landing in a field can tumble almost vertically before leveling off.',
 5:'Family parties walk through fields picking grain and tearing off shoots, frequently lifting their heads to scan.',
 8:'Watch small, compact birds beating their wings quickly to keep pace with larger geese in flight.',
 10:'A feeding swan stretches its neck underwater and may tip up with both feet paddling at the surface.',
 21:'It grazes short grass beside ponds and nips at floating leaves alongside American Wigeons.',
 22:'Watch for it taking plants brought to the surface by diving coots or ducks.',
 23:'It tips forward to reach underwater plants, often leaving just the tail and paddling feet above water.',
 42:'A feeding bird folds forward and disappears below the surface to search the bottom for shellfish.',
 43:'Watch several ducks dive in succession, then reappear in a loose group a short distance away.',
 44:'It dives repeatedly for food, using its wings to propel itself underwater.',
 46:'A courting male throws his head so far back that it rests against his back, then snaps it forward.',
 53:'A covey often walks uphill through dense brush, with one bird after another briefly crossing a gap.',
 57:'A displaying male stands on a log and beats his wings in an accelerating series of strokes.',
 59:'A displaying male fans his pointed tail, spreads his white breast feathers and inflates two yellow air sacs.',
 60:'Check both the ground and the canopy. A displaying male can sit almost motionless high in a conifer.',
 62:'It usually runs for cover through vegetation before taking off in a sudden burst of wingbeats.',
 63:'A covey often runs uphill among rocks and glides downslope when it takes flight.',
 69:'A fishing bird sinks into a dive. Courting pairs may rise together and run side by side across the surface.',
 70:'Watch pairs mirror each other’s movements. During courtship both birds may suddenly race across the water.',
 71:'It walks in short, bobbing steps as it picks seeds from bare ground. Rusty wings flash at takeoff.',
 75:'A feeding dove walks over open ground picking up seeds, then flies directly to a wire or branch.',
 77:'It walks slowly under shrubs or garden trees, dipping its head to collect fallen seed.',
 79:'Watch a displaying bird climb above the rooftops and glide down with wings and tail spread.',
 84:'It moves deliberately along leafy branches, pausing to reach into clusters of leaves for caterpillars.',
 87:'Look for abrupt turns and changes of speed as it catches flying insects high over open ground.',
 88:'It waits on the ground, makes a short flight after an insect and often settles back on the same patch.',
 89:'It launches from a low perch or the ground to catch large flying insects, then settles again.',
 90:'Watch for short flights from low branches along the edges of brushy washes after sunset.',
 92:'It makes brief flights from low branches or the ground to catch insects in gaps between trees.',
 98:'It races along cliffs and around bridges, switching abruptly between rapid wingbeats and long sweeping turns.',
 99:'It visits a sequence of flowers and may aggressively chase other hummingbirds out of a flowering tree.',
 101:'It hovers at flowers and often chases smaller hummingbirds from feeding sites.',
 104:'A male may climb high above a perch, then dive steeply and pull up just above the vegetation.',
 105:'Watch a male turn toward the light, spreading the elongated purple feathers at the sides of his throat.',
 113:'It strides through fields probing the soil. Watch for sudden jumps, bows and wing spreading during a dance.',
 115:'It walks along muddy banks beneath overhanging stems, probing the mud and picking up small crabs.',
 116:'It threads between reed stems, flicking its short tail upward as it probes the mud.',
 121:'It often walks beneath a roof of bent grasses and sedges. Watch the edge of a flattened patch from a distance.',
 122:'It moves through narrow tunnels in marsh vegetation, occasionally darting across an open patch of mud.',
 141:'It probes for prey in soft ground and picks food from the surface, sometimes alongside whimbrels.',
 165:'It works slowly across wet mud, frequently probing with the bill nearly vertical.',
 216:'Look for a high patrol over water followed by a steep plunge and a heavy climb back into the air.',
 219:'It hovers briefly over fish, then drops headfirst into the water and quickly rises again.',
 223:'It patrols above the surf with its bill pointed down, then folds its wings into a steep dive.',
 238:'It searches along the coast for fish and scraps, often following feeding flocks or boats.',
 356:'It waits on a branch overlooking the ground, then drops onto prey. Pairs may circle above the trees.',
 365:'It waits on a low branch near a clearing and makes short flights to capture insects or small animals.',
 366:'It surveys open ground from a high perch, then glides down on broad wings to seize prey.',
 371:'It watches from a branch inside the forest and drops onto prey beneath the canopy.',
 372:'It hunts from a perch and may walk along a stream bank looking for crayfish.',
 382:'It searches cactus stems and tree bark for insects and visits ripe cactus fruit.',
 418:'It returns to an exposed perch between aerial chases and may defend the treetop against much larger birds.',
 441:'It works slowly through dense shrubs, pausing to inspect the undersides of leaves for insects.',
 450:'Follow its steady progress along leafy branches. It often reaches up from below to take caterpillars.',
 458:'It hops along stout branches, drops to the forest floor and carries seeds away to hide.',
 473:'It clings to the outer ends of juniper branches and may hold a seed under one foot while opening it.',
 511:'Watch it creep around fallen logs and vanish beneath exposed roots with its short tail held up.',
 566:'It works along branches for buds and fruit, crushing seeds with its heavy bill.',
 573:'It balances on fine seed stems, often hanging upside down as it pulls seeds from flower heads.',
 575:'It clings to seed heads. In flight, bursts of flapping alternate with dips on closed wings.',
 593:'It jumps forward and kicks back with both feet, sending a spray of leaves behind it.',
 611:'It kicks leaf litter backward with both feet, then pauses to inspect the ground it has uncovered.',
 616:'Males display from reed tops, leaning forward and spreading their tails. Feeding flocks often move into nearby fields.',
 619:'It walks through grass probing the ground, sometimes opening its bill in the soil to uncover insects.',
 620:'It walks between grass clumps and probes for prey. White tail edges flash as it flies to a fence post.',
 686:'It hops through low cover and drops to the ground to crack seeds, often staying near the shelter of shrubs.',
 689:'It moves deliberately through the canopy for insects and fruit and may visit a feeder for sunflower seeds.'
};

// Only elevate a mark when the complete description is distinctive among
// California lookalikes. The other clues remain supporting evidence.
const diagnosticMarks={
 18:[1,'Bill','A dabbling duck with a long, flat bill that widens into a conspicuous spoon at the tip.'],
 23:[2,'Breeding male','Look for a green head, white neck ring, chestnut breast and curled black feathers above the tail. Hybrids can complicate an ID.'],
 39:[1,'Adult male','On a black sea duck, look for a swollen multicolored bill and white patches on the forehead and nape.'],
 45:[1,'Adult male','On a compact diving duck, a broad white wedge wraps around the back of the dark, rounded head.'],
 49:[1,'Adult male','A fan-shaped white crest outlined in black above a slender sawbill is distinctive.'],
 52:[1,'Breeding male','A sky-blue bill, white cheeks, a dark cap and a stiff, often raised tail identify the male.'],
 126:[2,'Plumage','The combination of a heavy red-orange bill and a wholly dark body with no white wing stripe separates it from American Oystercatcher.'],
 182:[2,'Open wings','Look for a striking white band across the black outer wing of an otherwise plain gray shorebird with a heavy, straight bill.'],
 209:[1,'Breeding adult','Look for a pale horn sticking up from the base of the orange bill, with two white plumes on each side of the head.'],
 225:[1,'Bill','The long lower half of the red-and-black bill projects well beyond the upper half in adults.'],
 325:[2,'In flight','A huge pouched bill and white body with contrasting black flight feathers identify this pelican.'],
 342:[2,'In flight','On a white-bellied raptor, check for angled wings with black wrist patches and a dark eye stripe across a white head.'],
 343:[2,'Adult','Black shoulder patches and a long white tail stand out on a pale gray raptor with red eyes.'],
 350:[1,'Adult','A pure white head and tail frame a dark eagle with a massive yellow bill. Young birds lack this pattern.'],
 377:[1,'Head & bill','Look for a shaggy blue-gray crest, a large straight bill and a broad blue breast band under a white collar.'],
 381:[1,'Adult face','The combination of a red cap, creamy forehead, black mask and very pale eye is distinctive.'],
 395:[1,'Head & bill','Look for a tall swept-back red crest, bold white stripes down the neck and a massive bill on a black woodpecker.'],
 465:[1,'Bill and eye','On a black-and-white magpie, the bright yellow bill and yellow bare skin around the eye are decisive.'],
 470:[1,'Face','A white eyebrow cuts across the black cap of this gray-backed chickadee.'],
 482:[2,'Adult tail','A glossy blue swallow with a rusty throat and two needle-like streamers extending from a deeply forked tail.'],
 597:[1,'Breeding adult','A gold crown between broad black stripes contrasts with a plain gray face. Young birds have a much duller crown.'],
 616:[1,'Adult male','A yellow head and breast, dark mask and white wing flashes stand out against the otherwise black body.'],
 668:[2,'Rump and sides','On a streaked warbler, look for a bright yellow rump together with yellow patches at the sides of the breast.'],
 685:[2,'Breeding male','A yellow body, red-orange face and black wings with a yellow upper bar and a white lower bar identify the male.']
};
