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
// Fieldmark introductions use stable taxon IDs. Baybird keeps its short clue headings.
const fieldSummaries={
 6893:"A long-legged duck that perches upright in trees and whistles to its flock on flights between ponds and fields.", // Black-bellied Whistling-Duck
 6899:"A tawny, long-necked duck that feeds shoulder to shoulder with its flock in flooded rice fields, often after dark.", // Fulvous Whistling-Duck
 558425:"A stocky Arctic goose that feeds on shellfish along rocky shores and often stains its white head rusty orange while grubbing in mud.", // Emperor Goose
 558426:"A noisy grazer that can turn a whole field white, then fill the sky with black-tipped wings when the flock rises.", // Snow Goose
 558427:"A small goose with a stubby bill and round head that grazes among much larger Snow Geese.", // Ross's Goose
 7019:"A goose whose laughing calls carry over winter fields as family groups fly out from their wetland roosts.", // Greater White-fronted Goose
 144423:"A dark-necked goose from Eurasia that grazes in open fields, its short bill usually crossed by an orange band.", // Tundra Bean-Goose
 7087:"A small coastal goose that follows the tide across eelgrass beds, plucking blades as the water recedes.", // Brant
 59220:"A compact, short-necked goose whose high yelps stand out among the deeper honks of larger Canada Geese.", // Cackling Goose
 7089:"A long-necked goose that leads its goslings out of the water to graze on lawns and grassy banks.", // Canada Goose
 6915:"A massive swan that reaches deep into ponds for roots, its low brassy calls carrying across the water.", // Trumpeter Swan
 6917:"A swan whose soft, high calls often announce a flock commuting between winter marshes and harvested rice fields.", // Tundra Swan
 6916:"A Eurasian swan that gives loud, ringing calls and tips forward to pull plants from the lake bottom.", // Whooper Swan
 7107:"A duck that threads through flooded woods, perches on branches and raises its young in tree cavities.", // Wood Duck
 558428:"A small Asian duck that gathers in dense flocks on winter lakes and flies out at dusk to feed in rice fields.", // Baikal Teal
 558429:"A long-winged migrant duck that sweeps its bill sideways through shallow water, often along a grassy margin.", // Garganey
 558433:"A small dabbling duck that works the edges of flooded fields and flashes sky-blue patches as it takes off.", // Blue-winged Teal
 558434:"A western duck that often feeds in pairs, straining food from shallow marsh water through a broad bill.", // Cinnamon Teal
 558438:"A duck that sweeps its enormous spoon-shaped bill through the water, sometimes circling with others to stir up food.", // Northern Shoveler
 558439:"A quiet dabbling duck that often trails diving coots to snatch the pondweed they bring to the surface.", // Gadwall
 558440:"An East Asian duck that grazes beside lakes, the male’s curved wing feathers hanging like sickles over his tail.", // Falcated Duck
 558441:"A grazing duck from Eurasia that often joins American Wigeons on winter lawns, the male’s chestnut head standing out in the flock.", // Eurasian Wigeon
 485176:"A short-billed duck that grazes on lawns like a goose and gives a squeaky three-part whistle.", // American Wigeon
 6930:"A familiar pond duck that tips tail-up to reach submerged plants, often with a loud quack from the female.", // Mallard
 827372:"A southwestern duck that dabbles along marshy banks in pairs, both sexes resembling a female Mallard.", // Mexican Duck
 6924:"A dark duck of eastern marshes that flashes dazzling white wing linings when it springs from the water.", // American Black Duck
 6933:"A slender duck that reaches deep into flooded fields with its long neck, often leaving just a pointed tail above water.", // Northern Pintail
 6937:"A tiny duck that sifts seeds from wet mud and takes flight in fast, tightly turning flocks.", // Green-winged Teal
 7057:"A diving duck whose forehead slopes straight into its bill, built to dig up tubers from the lake bottom.", // Canvasback
 7056:"A round-headed diving duck that gathers in rafts on open water and often dips just below the surface for plants.", // Redhead
 7045:"A diving duck of Eurasian lakes that searches the bottom for seeds and roots, often feeding at night.", // Common Pochard
 7044:"A diving duck that often stays close to lily pads and reeds, a peak at the back of its head visible between dives.", // Ring-necked Duck
 7046:"A compact Eurasian duck that dives for shellfish, its dangling crest sometimes slicked flat against its head.", // Tufted Duck
 7047:"A broad, round-headed diving duck that forms dense winter rafts over shellfish beds in sheltered bays.", // Greater Scaup
 7054:"A diving duck common on inland lakes, with a small peak toward the back of the head when resting.", // Lesser Scaup
 7164:"A small Arctic sea duck that often dives in unison with its flock in sheltered coastal shallows.", // Steller's Eider
 7030:"An Arctic sea duck that dives deep for bottom-dwelling animals, the male carrying a vivid orange shield above his bill.", // King Eider
 7024:"A heavy sea duck that dives for mussels along rocky coasts and swallows them whole.", // Common Eider
 7111:"A compact duck that rides breaking surf among rocks and heads up fast mountain streams to breed.", // Harlequin Duck
 7036:"A heavy-billed sea duck that dives through breaking waves for mussels, often disappearing with a whole row of neighbors.", // Surf Scoter
 144222:"A large sea duck that flies low over the waves, flashing broad white wing panels with every beat.", // White-winged Scoter
 144233:"A sea duck of the North Pacific that dives for shellfish, the male sporting a steep knob above his bill.", // Stejneger's Scoter
 144221:"A dark sea duck from Eurasia that gathers in offshore flocks to dive for clams over sandy bottoms.", // Common Scoter
 144220:"A sea duck often heard giving soft, mournful whistles from flocks bobbing just beyond the breakers.", // Black Scoter
 7170:"A deep-diving sea duck that flies low in twisting flocks, the male’s long tail streaming behind him.", // Long-tailed Duck
 6993:"A tiny, buoyant duck that vanishes in a quick dive and pops back up like a cork, often beside a waiting flockmate.", // Bufflehead
 6990:"A diving duck whose wings whistle loudly overhead as small groups fly between lakes and rivers.", // Common Goldeneye
 6994:"A steep-fronted diving duck often found feeding along rocky shores, where it pries mussels from the bottom.", // Barrow's Goldeneye
 7192:"A small Eurasian diving duck that pursues fish in sheltered water, the white male crisscrossed with fine black lines.", // Smew
 7109:"A small fish hunter of wooded ponds that fans its crest into a broad disk during courtship.", // Hooded Merganser
 7004:"A large duck that swims with its face underwater, scanning clear rivers for fish before diving after them.", // Common Merganser
 6996:"A shaggy-crested duck that chases small fish through coastal shallows, sometimes driving them toward shore in a group.", // Red-breasted Merganser
 850859:"A compact diving duck that often holds its stiff tail upright and blows bubbles against its chest during courtship.", // Ruddy Duck
 1399:"A shy quail with two straight head plumes that usually slips uphill on foot through dense mountain brush.", // Mountain Quail
 1409:"A sociable quail that scurries across trails in family groups, its curled topknot bobbing with every step.", // California Quail
 1406:"A desert quail that runs between thorny shrubs in noisy coveys and often calls from a conspicuous perch.", // Gambel's Quail
 906:"A large woodland bird that scratches through fallen leaves in flocks and flies up into trees to sleep.", // Wild Turkey
 890:"A forest grouse whose males beat their wings in an accelerating drumroll from a fallen log.", // Ruffed Grouse
 974:"A grouse that walks among alpine rocks above treeline, trading mottled summer feathers for white winter camouflage.", // White-tailed Ptarmigan
 1264:"A bird of open sagebrush whose males gather at dawn to strut and pop the air sacs on their chests.", // Greater Sage-Grouse
 72797:"A mountain grouse whose deep hoots can seem to come from the ground even when the male is high in a fir.", // Sooty Grouse
 1070:"A prairie grouse whose males stamp their feet and rattle their pointed tails on communal dancing grounds.", // Sharp-tailed Grouse
 981:"A long-tailed game bird that walks field margins and bursts from cover with a clatter of wings.", // Ring-necked Pheasant
 846:"A partridge of dry, rocky slopes that runs uphill when disturbed and often glides downhill to escape.", // Chukar
 4239:"A tiny diver that hugs the weedy margins of warm ponds and sometimes surfaces with only its head showing.", // Least Grebe
 4246:"A stout-billed little diver that can sink quietly out of sight among the reeds without making a splash.", // Pied-billed Grebe
 4209:"A compact diver that often fishes alone on sheltered bays, its winter face sharply divided into black and white.", // Horned Grebe
 4224:"A sturdy grebe that dives for fish in coastal waters and gives loud, rolling calls on its breeding lakes.", // Red-necked Grebe
 4205:"A small diver that gathers by the thousands on salty western lakes to feast on brine shrimp.", // Eared Grebe
 4235:"A long-necked diver that spears fish on open lakes and races across the surface beside its mate in courtship.", // Western Grebe
 4234:"A long-necked grebe that often fishes farther offshore than Western Grebes, its orange-yellow bill bright against the water.", // Clark's Grebe
 3544:"A small, scaly-looking dove that walks dusty yards and flashes chestnut under its wings as it flies.", // Inca Dove
 3545:"A sparrow-sized dove that picks seeds from bare ground and often flies only a few yards when flushed.", // Common Ground Dove
 3580:"A small tropical dove that feeds along roadsides and farmyards, often mingling with other ground doves.", // Ruddy Ground Dove
 3460:"A broad-winged dove that visits flowering cacti for nectar and flashes white crescents as it flies away.", // White-winged Dove
 3454:"A slender dove that picks up seeds on open ground and takes off with a sharp whistle of wings.", // Mourning Dove
 3108:"A large forest pigeon that descends on fruiting trees in flocks and often travels far to visit mineral springs.", // Band-tailed Pigeon
 1455918:"A long-tailed dove of leafy neighborhoods that gives a rolling coo from trees and walks below them for seeds.", // Spotted Dove
 2927:"A large migratory dove of Asian woods that feeds on fallen seeds along clearings and cultivated fields.", // Oriental Turtle-Dove
 2969:"A pale dove that calls in three measured beats from rooftops and gathers around spilled grain.", // Eurasian Collared-Dove
 3017:"A familiar city pigeon that feeds in tight flocks on pavement and nests on ledges that mimic cliff faces.", // Rock Pigeon
 1972:"A long-tailed cuckoo that follows grazing cattle through scrub to catch the insects they flush.", // Groove-billed Ani
 1986:"A ground-hunting cuckoo that sprints across desert roads and stops with its long tail cocked to watch for lizards.", // Greater Roadrunner
 1907:"A migratory cuckoo whose familiar two-note call carries across Eurasian woodlands where it lays eggs in other birds’ nests.", // Common Cuckoo
 1965:"A slim cuckoo that slips through riverside treetops hunting caterpillars, often giving itself away with a series of hollow knocks.", // Yellow-billed Cuckoo
 1960:"A secretive cuckoo that sits still in leafy tangles before making short hops to pluck hairy caterpillars.", // Black-billed Cuckoo
 19587:"A desert insect hunter that glides low over washes at dusk with brief flurries of shallow wingbeats.", // Lesser Nighthawk
 19577:"A long-winged insect hunter that twists high above open country at dusk, flashing white bars across its wings.", // Common Nighthawk
 19609:"A small nightjar that waits on bare ground after dark and flutters up to snatch passing insects.", // Common Poorwill
 199833:"A large nightjar that hunts from low perches along woodland edges and repeats its name on warm nights.", // Chuck-will's-widow
 199835:"A nightjar of brushy desert canyons whose accelerating call often reveals it before dusk has fully faded.", // Buff-collared Nightjar
 199837:"A woodland nightjar that repeats its rhythmic call for minutes on end and hunts flying insects along forest openings.", // Eastern Whip-poor-will
 199831:"A nightjar of mountain pine and oak woods that calls insistently from shaded slopes after sunset.", // Mexican Whip-poor-will
 6667:"A big, dark swift that glides high over mountain ridges and nests on wet cliffs behind waterfalls.", // Black Swift
 6597:"A powerful tropical swift that wheels in flocks above mountains, its white neck band visible as it banks.", // White-collared Swift
 6571:"A cigar-shaped swift that beats its wings in quick bursts and funnels into chimneys to roost at dusk.", // Chimney Swift
 6557:"A tiny swift that skims forest canopies for insects and spirals into hollow trees or chimneys in large evening flocks.", // Vaux's Swift
 6638:"A Eurasian swift that scythes through the air on long curved wings, often screaming as it races past rooftops.", // Common Swift
 6553:"A fast, agile swift that hurtles along cliffs in chattering groups and slips into narrow cracks to nest.", // White-throated Swift
 508366:"A mountain hummingbird that delivers a relentless series of sharp chips from a perch above flowering trees.", // Mexican Violetear
 559084:"A large hummingbird that often feeds in the shade of mountain forests, the male flashing a brilliant green throat as he turns.", // Rivoli's Hummingbird
 5827:"A large hummingbird of wooded mountain streams that announces its feeding territory with loud, repeated squeaks.", // Blue-throated Mountain-gem
 6432:"A small migrant of eastern woodlands that hovers at tubular flowers and can cross the Gulf of Mexico in one flight.", // Ruby-throated Hummingbird
 6433:"A hummingbird of streamside woods that repeatedly dips and spreads its tail while hovering at flowers.", // Black-chinned Hummingbird
 6317:"A familiar garden hummingbird whose male climbs high above his perch and dives with a sharp, explosive chirp.", // Anna's Hummingbird
 6316:"A desert hummingbird that feeds low among flowering shrubs, the male’s purple throat feathers flaring out like a mustache.", // Costa's Hummingbird
 199914:"A tiny migrant that feeds close to the ground in mountain meadows, the male flashing streaks of magenta at the throat.", // Calliope Hummingbird
 6363:"A feisty migrant that guards flower patches along its long journey between Mexico and the northern Pacific coast.", // Rufous Hummingbird
 6359:"A hummingbird of coastal scrub that courts with sideways shuttles and steep dives above the same small patch of brush.", // Allen's Hummingbird
 6369:"A mountain hummingbird whose males make a high metallic trill with their wings as they visit wildflowers.", // Broad-tailed Hummingbird
 6141:"A hummingbird that works flowering shrubs along desert streams, often flicking its tail as it hovers.", // Broad-billed Hummingbird
 1289673:"A hummingbird of Baja California that visits flowering trees in desert oases, a bold white stripe behind each eye.", // Xantus's Hummingbird
 1506026:"A white-breasted hummingbird that often feeds high in flowering trees along streams, its red bill tipped in black.", // Violet-crowned Hummingbird
 508048:"A tall crane that forages in winter fields and flies to shallow roosts in long, bugling lines at dusk.", // Sandhill Crane
 41:"A Eurasian crane that sometimes joins Sandhill Cranes in winter fields, its bold white neck stripe visible above the flock.", // Common Crane
 367475:"A large rail that steps out of salt marsh grass to hunt crabs along muddy tidal channels.", // Ridgway's Rail
 243:"A slim rail that threads through dense cattails and probes soft mud with a long, slightly curved bill.", // Virginia Rail
 162:"A short-billed rail that walks on floating marsh plants, flicking its tail to expose a white patch.", // Sora
 144479:"A marsh bird that swims with a jerky nod of the head and steps onto lily pads with long green toes.", // Common Gallinule
 473:"A dark waterbird that dives for pondweed and runs splashing across the surface on lobed toes to take off.", // American Coot
 519:"A marsh bird that spreads its enormous toes across lily pads and climbs reed stems to reach seeds.", // Purple Gallinule
 542:"A tiny rail that hides in wet sedge meadows, where its nighttime clicks sound like two pebbles tapped together.", // Yellow Rail
 316:"A mouse-sized rail that slips under dense marsh grass and may call repeatedly from just a few feet away.", // Black Rail
 4836:"A black-and-white wader that steps high on thin pink legs, picking insects from the surface of shallow ponds.", // Black-necked Stilt
 4885:"A black-and-white wader that walks through the shallows with its upturned bill skimming the water.", // American Avocet
 4840:"A coastal wader that slips its orange bill between the shells of open oysters and cuts the muscle holding them shut.", // American Oystercatcher
 4838:"A stocky shorebird that patrols wave-washed rocks, using its long orange bill to pry limpets loose between waves.", // Black Oystercatcher
 4892:"A watchful plover that runs and pauses on tidal flats, flashing black armpits when it flies in any season.", // Black-bellied Plover
 4893:"A long-winged plover that stops on short grass during migration, its wingtips reaching well past the tail at rest.", // American Golden-Plover
 4896:"A tundra plover that hunts by running and stopping on winter lawns, golf courses and coastal flats around the Pacific.", // Pacific Golden-Plover
 4788:"A remarkably approachable plover that picks insects off short turf and stony ground, often high above the treeline.", // Eurasian Dotterel
 4793:"A noisy plover that runs across gravel lots and lawns, sometimes dragging a wing to lure intruders away from its nest.", // Killdeer
 4801:"A stocky plover that pauses on tidal mud and sometimes vibrates one foot to draw prey to the surface.", // Common Ringed Plover
 4817:"A small plover that runs in short bursts among feeding sandpipers, stopping upright to watch for movement in the sand.", // Semipalmated Plover
 4798:"A pale plover that blends into sandy beaches as it darts between patches of washed-up seaweed to catch insects.", // Piping Plover
 1505781:"A compact migratory plover that runs across broad tidal flats, stopping to pull worms and small crustaceans from the mud.", // Siberian Sand-Plover
 1505629:"A long-legged plover that chases crabs across tidal sand and seizes them with a stout, pointed bill.", // Greater Sand-Plover
 1505633:"A beach plover that uses its unusually thick black bill to catch and break apart fiddler crabs.", // Wilson's Plover
 1505648:"A plover of dry plains that hunts on nearly bare ground, often miles from water despite its shorebird relatives.", // Mountain Plover
 1505663:"A sand-colored plover that darts after insects along the high-tide line and nearly disappears when it crouches beside driftwood.", // Snowy Plover
 3962:"A long-necked sandpiper of open grassland that often lands on fence posts and raises both wings before folding them.", // Upland Sandpiper
 3909:"A Pacific island migrant that hunts crabs on reefs and sometimes uses stones to crack open seabird eggs.", // Bristle-thighed Curlew
 1188213:"A striped-headed shorebird that probes crab burrows with a downcurved bill and gives a rippling whistle in flight.", // Hudsonian Whimbrel
 3900:"A small curlew that walks through short grass picking up insects, its gently curved bill barely longer than its head.", // Little Curlew
 3906:"A grassland breeder that spends winter probing coastal mud for crabs with a bill that curves down for several inches.", // Long-billed Curlew
 3951:"A long-distance migrant that probes tidal flats for worms and can fly nonstop across much of the Pacific.", // Bar-tailed Godwit
 3950:"A long-legged migrant that wades belly-deep to probe for food and flashes dark wing linings and a white rump on takeoff.", // Hudsonian Godwit
 3954:"A large wader that strides into bay shallows and plunges its long, two-toned bill deep into the mud.", // Marbled Godwit
 3938:"A sturdy shorebird that wedges its bill under shells, stones and seaweed to flip them over for hidden prey.", // Ruddy Turnstone
 3941:"A Pacific coast shorebird that works in noisy groups, tossing aside seaweed and small stones on rocky shores.", // Black Turnstone
 3845:"A sturdy sandpiper that packs into tight flocks on tidal flats and swallows small clams whole.", // Red Knot
 339592:"A chunky shorebird that braces itself on wave-battered rocks to pluck barnacles and mussels with its short bill.", // Surfbird
 339593:"A long-legged sandpiper of wet meadows whose males gather to display ruffled collars in an extraordinary variety of colors.", // Ruff
 3844:"A Siberian migrant that feeds among marsh grasses, the rusty cap and peach-colored breast of young birds standing out in fall.", // Sharp-tailed Sandpiper
 3850:"A long-legged sandpiper that often wades into deep pools and probes with its head completely submerged.", // Stilt Sandpiper
 3863:"A slender sandpiper that wades deep into tidal pools, flashing a white rump as it lifts off on migration.", // Curlew Sandpiper
 3848:"A tiny Asian shorebird that steps through wet vegetation on unusually long toes, often well back from open mud.", // Long-toed Stint
 3854:"A small migrant that scurries across coastal mudflats in eastern Asia, its throat turning brick red for breeding.", // Red-necked Stint
 3849:"A pale sandpiper that races down the beach behind each retreating wave and sprints back ahead of the next.", // Sanderling
 3857:"A sandpiper that probes mud with a drooping bill and gathers in flocks that flash white as they turn in unison.", // Dunlin
 3839:"A hardy northern sandpiper that picks food from seaweed on slippery rocks, often alongside turnstones in winter.", // Rock Sandpiper
 3856:"A stocky sandpiper of North Atlantic coasts that feeds so close to the surf that waves often wash over its feet.", // Purple Sandpiper
 3851:"A long-winged sandpiper that often feeds on the dry upper edge of a mudflat, crouching low as it walks.", // Baird's Sandpiper
 3838:"A tiny Eurasian migrant that picks briskly at the surface of wet mud with a fine, straight black bill.", // Little Stint
 3864:"A tiny sandpiper that creeps along grassy mud margins on yellowish legs, often apart from the main flock.", // Least Sandpiper
 3866:"A long-winged migrant that probes wet mud and reveals a bright white patch above the tail when it takes flight.", // White-rumped Sandpiper
 339596:"A dove-faced sandpiper that strolls across short, dry grass in search of insects, often far from the waterline.", // Buff-breasted Sandpiper
 3865:"A migrant of grassy marsh edges that stretches up to scan its surroundings, revealing a sharp cutoff to its streaked breast.", // Pectoral Sandpiper
 3862:"A small, compact sandpiper that feeds in crowded flocks on tidal mud, often picking with a short, blunt-tipped bill.", // Semipalmated Sandpiper
 3855:"A tiny migrant that gathers in vast flocks on Pacific mudflats to skim a thin film of food from the surface.", // Western Sandpiper
 3869:"A coastal sandpiper that pumps its bill into tidal mud like a sewing needle and gives a quick series of soft notes in flight.", // Short-billed Dowitcher
 3873:"A deep-probing shorebird that often gathers in freshwater pools, giving sharp, high calls as the flock feeds.", // Long-billed Dowitcher
 3911:"A tiny, secretive snipe that bounces its whole body as it feeds and sits tight until nearly stepped on.", // Jack Snipe
 3936:"A woodland shorebird that rocks back and forth as it walks, probing damp leaf litter for earthworms.", // American Woodcock
 318836:"A Eurasian marsh bird that crouches in wet grass until flushed, then shoots away in a zigzag flight.", // Common Snipe
 144496:"A well-camouflaged shorebird that probes soft ground at marsh edges and explodes into a zigzag flight with a raspy call.", // Wilson's Snipe
 3969:"A short-legged sandpiper that races after crabs on tidal flats and scoops them up with a strikingly upturned bill.", // Terek Sandpiper
 72458:"A shorebird that teeters almost constantly as it walks along streambanks, even in winter when its spots disappear.", // Spotted Sandpiper
 3875:"A pond-edge sandpiper often found alone, bobbing its head and walking carefully around logs and muddy puddles.", // Solitary Sandpiper
 144489:"An Asian shorebird that bobs on coastal rocks and tidal flats, giving a clear two-note whistle when it flies.", // Gray-tailed Tattler
 144490:"A gray shorebird that teeters on wave-swept rocks and gives a rippling whistle as it flies along the shoreline.", // Wandering Tattler
 3893:"A slender wader that steps quickly through shallow pools, picking insects from the surface with a fine, straight bill.", // Lesser Yellowlegs
 512290:"A sturdy wader that walks open beaches and mudflats, revealing a startling black-and-white wing pattern when it takes flight.", // Prairie Willet
 3882:"A lanky Eurasian wader that often swims in deep pools and sweeps its fine bill sideways to catch prey.", // Spotted Redshank
 3878:"A large Eurasian shorebird that dashes through shallows after small fish, its long bill tilting slightly upward.", // Common Greenshank
 3892:"A long-legged shorebird that often runs through the shallows sweeping its slightly upturned bill after small fish.", // Greater Yellowlegs
 3888:"A lightly built sandpiper that steps among tufts of grass in freshwater marshes, bobbing when it stops.", // Wood Sandpiper
 3881:"A delicate Eurasian wader that walks on extraordinarily long legs, picking insects from the water with a needle-fine bill.", // Marsh Sandpiper
 144497:"A slender shorebird that spins on inland ponds to bring food to the surface and gathers in huge flocks on salty lakes.", // Wilson's Phalarope
 3959:"A tiny swimming shorebird that spins to stir up prey and gathers in flocks where ocean currents concentrate plankton.", // Red-necked Phalarope
 73203:"A stocky swimming shorebird that spends much of the year far offshore, picking tiny animals from the surface of rough seas.", // Red Phalarope
 144296:"A powerful seabird from Antarctica that pursues other birds over the open Pacific until they drop their catch.", // South Polar Skua
 4491:"A heavy seabird that chases gulls for food, the adult’s twisted central tail feathers trailing like two spoons.", // Pomarine Jaeger
 4489:"A swift seabird that singles out a tern and matches its every turn until it gives up a fish.", // Parasitic Jaeger
 4481:"A buoyant seabird that hunts lemmings on the tundra in summer and glides over open ocean on migration.", // Long-tailed Jaeger
 4519:"A cliff-nesting seabird that flies in low, fast lines and uses its wings to chase fish underwater.", // Common Murre
 4516:"An Arctic cliff nester that dives deep beneath cold seas, a fine white line marking the edge of its stout bill.", // Thick-billed Murre
 4415:"A nearshore diver that nests in rocky crevices and flashes red feet as it splashes down beside a cliff.", // Pigeon Guillemot
 4530:"A small diving bird of the northwest Pacific that flies inland to nest in old forests and occasionally strays to inland lakes.", // Long-billed Murrelet
 4531:"A robin-sized seabird that dives just beyond the surf and flies inland at dawn to nest on mossy old-growth branches.", // Marbled Murrelet
 4533:"A small, pale seabird that dives in cloudy water below glaciers and nests on bare mountain slopes.", // Kittlitz's Murrelet
 199915:"A little black-and-white diver often seen in pairs off Southern California, its chicks swimming out to sea within days of hatching.", // Scripps's Murrelet
 201284:"A small diver that often travels in pairs off Baja California, the white of its face wrapping up around the eye.", // Guadalupe Murrelet
 4562:"A small diver of warm Mexican waters that flies low over the waves in pairs, showing dusky wing linings.", // Craveri's Murrelet
 4561:"A small North Pacific seabird that often dives in groups and leads its chicks out to sea before they can fly.", // Ancient Murrelet
 4547:"A compact seabird that dives for krill in cold Pacific currents and returns to its nesting burrow after dark.", // Cassin's Auklet
 4543:"A small northern seabird that dives for drifting prey and has a short, strongly curled bill like a parrot’s.", // Parakeet Auklet
 4544:"A sparrow-sized seabird that dives for plankton in vast Bering Sea flocks and nests among loose rocks.", // Least Auklet
 4542:"A seabird that gathers in noisy colonies on rocky islands in the Bering Sea, shaking a forward-curving crest during courtship.", // Crested Auklet
 4553:"A burrow-nesting diver that returns to coastal islands at dusk carrying a row of small fish beneath its horned bill.", // Rhinoceros Auklet
 4508:"A northern puffin that nests in rock crevices and flies back from fishing with several fish clamped crosswise in its bill.", // Horned Puffin
 4509:"A stocky seabird that digs burrows on grassy sea cliffs and dives for fish, trailing golden head plumes in summer.", // Tufted Puffin
 144525:"An oceanic tern that spends months on the wing, dipping to snatch small fish driven up by tuna.", // Sooty Tern
 144527:"A tropical tern that often follows drifting seaweed or rests on floating debris between fishing flights.", // Bridled Tern
 144530:"A tiny tern that hovers with rapid wingbeats before plunging for fish just off sandy beaches.", // Least Tern
 144536:"A stout-billed tern that hawks insects over fields and swoops down to grab crabs and lizards from the ground.", // Gull-billed Tern
 144537:"A gull-sized tern that patrols lakes and bays with a deep, raspy call before plunging bill-first after fish.", // Caspian Tern
 4512:"A small marsh tern that flutters low over reeds and open water, dipping to pick insects from the surface.", // Black Tern
 4514:"A Eurasian marsh tern that dances over flooded fields catching insects, flashing white wings against a black body in breeding plumage.", // White-winged Tern
 4450:"A graceful migrant that hovers over coastal waters before diving and often gathers on sandbars with other terns.", // Common Tern
 4449:"A long-tailed tern that follows summer from pole to pole, floating on springy wingbeats as it searches for fish.", // Arctic Tern
 4457:"A marsh-nesting tern that hovers over channels and ponds, often resting on posts where its long tail projects beyond the wings.", // Forster's Tern
 144539:"A large coastal tern that plunges offshore for fish and rests shoulder to shoulder with others on sandy spits.", // Royal Tern
 144541:"A slim crested tern that dives for fish close to shore, a yellow tip catching the light on its black bill.", // Sandwich Tern
 144542:"A slender tern that follows anchovy schools along the California coast, pointing its long curved orange bill down as it searches.", // Elegant Tern
 4496:"A low-flying seabird that trails its longer lower bill through calm water and snaps it shut on contact with a fish.", // Black Skimmer
 4564:"A nocturnal gull of the Galápagos that uses unusually large eyes to hunt squid at the ocean surface after dark.", // Swallow-tailed Gull
 4494:"A small cliff-nesting gull that spends winter far offshore, dipping lightly to take food from the waves.", // Black-legged Kittiwake
 4493:"A Bering Sea gull that nests on narrow cliff ledges and often catches lanternfish near the surface at night.", // Red-legged Kittiwake
 4555:"A snow-white Arctic gull that follows drifting pack ice, scavenging scraps from seal carcasses left by polar bears.", // Ivory Gull
 4571:"A small ocean-going gull that feeds deftly like a tern, flashing bold triangles of black, gray and white as it turns.", // Sabine's Gull
 144502:"A delicate gull that plucks insects from the air over lakes and sometimes nests in spruce trees far inland.", // Bonaparte's Gull
 144510:"A Eurasian gull that often feeds behind plows, showing a bright white leading edge to the wing in flight.", // Black-headed Gull
 144512:"A tiny gull that flutters over open water to pick off insects, the adults flashing dark underwings with each stroke.", // Little Gull
 4557:"A small Arctic gull that forages along the edges of sea ice, its wedge-shaped tail especially clear as it banks.", // Ross's Gull
 144514:"A coastal gull whose loud, laughing calls carry over beaches as it scavenges and steals fish from other birds.", // Laughing Gull
 144515:"A prairie gull that nests in freshwater marshes and circles high over fields to catch swarms of flying insects.", // Franklin's Gull
 4371:"A gull of the cold Humboldt Current that searches rocky South American shores for crabs and other tidal prey.", // Belcher's Gull
 4370:"An East Asian coastal gull that follows fishing boats and shows a broad black tail band even as an adult.", // Black-tailed Gull
 4353:"A smoky gray gull that shadows Brown Pelicans and tries to steal fish as they drain their pouches.", // Heermann's Gull
 1286964:"A small, round-headed gull that picks food from wet pastures and tidal flats, often gathering along the coast in winter.", // Short-billed Gull
 4364:"A familiar gull that gathers in parking lots and follows tractors across fields to pick up exposed worms.", // Ring-billed Gull
 4345:"A heavy-billed gull of the Pacific coast that patrols beaches and fishing docks and nests on offshore rocks.", // Western Gull
 4354:"A large gull of the Gulf of California that wanders north to scavenge along the shores of the Salton Sea.", // Yellow-footed Gull
 4385:"A gull that breeds on islands in western lakes and travels to the coast, often catching insects on the wing en route.", // California Gull
 1578489:"A large northern gull that scavenges on beaches and sometimes drops shellfish onto hard surfaces to break them open.", // American Herring Gull
 4361:"A northern gull that forages around harbors in winter, its wingtips ranging from nearly white to dark gray.", // Iceland Gull
 4381:"A long-winged gull from across the Atlantic that often joins mixed flocks around lakes, beaches and fishing harbors.", // Lesser Black-backed Gull
 4366:"A heavy gull of the northwest Pacific that scavenges in fishing ports, adults flashing a row of white spots across dark wingtips.", // Slaty-backed Gull
 4399:"A North Pacific gull that patrols rocky shores, the adult’s gray wingtips blending into the rest of the wing.", // Glaucous-winged Gull
 4349:"A massive Arctic gull that scavenges along winter shorelines and stands out in mixed flocks by its pale, unmarked wingtips.", // Glaucous Gull
 4368:"A formidable North Atlantic gull that robs other seabirds of fish and sometimes hunts waterbirds as large as ducks.", // Great Black-backed Gull
 4388:"A dark-backed gull of southern coasts that patrols the tideline and drops shellfish onto rocks to crack them.", // Kelp Gull
 4314:"A tropical seabird that hovers high before diving for fish, two white tail streamers curling behind it as it turns.", // White-tailed Tropicbird
 4317:"A long-tailed tropical seabird that searches for flying fish over warm seas and plunges after them with wings folded.", // Red-billed Tropicbird
 4320:"A tropical seabird that courts above island cliffs by flying backward in loops, red tail streamers trailing in the air.", // Red-tailed Tropicbird
 4627:"A slender diver that often holds its bill tilted upward and can take off from ponds too small for other loons.", // Red-throated Loon
 4623:"A northern diver that fishes sheltered coasts in winter, often showing a patch of white above the waterline on its flank.", // Arctic Loon
 4621:"A slim loon that passes California headlands in long, low streams on its way between Arctic lakes and winter fishing grounds.", // Pacific Loon
 4626:"A powerful diver that peers underwater before pursuing fish and needs a long, splashing runway to get airborne.", // Common Loon
 4622:"A massive Arctic diver that fishes in cold coastal waters, often holding its pale, dagger-like bill above horizontal.", // Yellow-billed Loon
 4088:"A broad-winged albatross from New Zealand that follows trawlers, gliding just above the swells on wings edged with narrow black lines.", // White-capped Albatross
 73480:"An albatross that nests on a single rocky islet in the Chathams and ranges across the South Pacific in search of food.", // Chatham Albatross
 73481:"A gray-headed albatross that follows fishing boats across southern waters, showing a small black thumbprint where each wing meets the body.", // Salvin's Albatross
 4191:"A slender Southern Ocean albatross that sails along steep island slopes, often matching its mate turn for turn in flight.", // Light-mantled Albatross
 1528569:"An immense ocean traveler that rides the wind for hours, banking on wings that can span more than eleven feet.", // Wandering Albatross
 4144:"A North Pacific glider that searches for squid far offshore, its dark eye patches standing out against a white face.", // Laysan Albatross
 4141:"A dark albatross that often follows boats off California, sweeping low over the water before banking high above the swells.", // Black-footed Albatross
 4143:"A tropical albatross that breeds almost entirely on one Galápagos island and commutes to rich fishing grounds off South America.", // Waved Albatross
 4142:"A rare North Pacific albatross that feeds along the continental shelf, its enormous pink bill conspicuous even on dark young birds.", // Short-tailed Albatross
 4146:"A tiny ocean traveler that patters on the water as it feeds, its long legs trailing well beyond its tail.", // Wilson's Storm-Petrel
 1289624:"A pale gray seabird that flutters low over cold North Pacific waters, dipping to pick tiny prey from the surface.", // Fork-tailed Storm-Petrel
 1289623:"A small seabird of the eastern Pacific that flutters over the waves, a dark breast band dividing its white underside.", // Ringed Storm-Petrel
 1289622:"A wandering seabird that bounds over waves in erratic turns, flashing a white rump as it changes direction.", // Leach's Storm-Petrel
 1289621:"A small seabird that breeds in summer on rocks off Guadalupe Island and bounds over the Pacific on sharply angled wings.", // Townsend's Storm-Petrel
 1289620:"A close relative of Townsend’s Storm-Petrel that returns to the same Mexican island group to breed in winter.", // Ainley's Storm-Petrel
 1289618:"A smoky little seabird that flutters low over California’s offshore canyons, often gathering in large rafts by day.", // Ashy Storm-Petrel
 1289617:"A small ocean wanderer that alternates quick wingbeats with long, steady glides, showing a clean white band above a square tail.", // Band-rumped Storm-Petrel
 1289614:"A tropical seabird that zigzags over the eastern Pacific, its broad white rump patch narrowing to a point up the back.", // Wedge-rumped Storm-Petrel
 1289613:"A large storm-petrel that rows over warm Pacific waters with deep, deliberate wingbeats and long glides.", // Black Storm-Petrel
 1289610:"A dark seabird that ranges across the subtropical Pacific and returns to island burrows at night during the cooler months.", // Tristram's Storm-Petrel
 1289609:"A sparrow-sized seabird that flutters close to the water in quick, batlike flights, sometimes gathering in dense flocks off Baja California.", // Least Storm-Petrel
 4180:"A stocky seabird that cruises past fishing boats with stiff, straight wings and can vary from snowy white to sooty gray.", // Northern Fulmar
 509032:"A dark petrel that wheels high over the South Pacific on long wings and returns to New Zealand nesting burrows after dark.", // Gray-faced Petrel
 4046:"A strong-flying petrel that sometimes chases other seabirds to steal food, flashing pale shafts in the outer wings as it banks.", // Kermadec Petrel
 4048:"A dark Pacific petrel that sweeps up in high arcs far offshore, its pale chin sometimes catching the light.", // Murphy's Petrel
 4037:"A swift migrant between New Zealand and the North Pacific that flashes a dark belly patch each time it banks.", // Mottled Petrel
 4061:"A long-winged seabird that forages across the North Pacific and flies inland after dark to burrows high on Hawaiian volcanoes.", // Hawaiian Petrel
 4027:"A small petrel from New Zealand that races over the Pacific, showing a dark M across its pale back as it banks.", // Cook's Petrel
 4062:"A small, dark-capped petrel that travels from a single Chilean breeding island to feed in the North Pacific.", // Stejneger's Petrel
 4134:"A slender tropical seabird that weaves just above the waves on long wings, steering with a long wedge-shaped tail.", // Bulwer's Petrel
 4132:"A heavy-billed petrel of the Arabian Sea that glides low on narrow wings, only rarely wandering into the Pacific.", // Jouanin's Petrel
 4136:"A large Southern Ocean petrel that plunges and dives for food around fishing boats, its namesake white chin often hard to see.", // White-chinned Petrel
 4137:"A dark, pale-billed petrel that follows boats for scraps on its travels between New Zealand and the eastern tropical Pacific.", // Parkinson's Petrel
 4189:"A shearwater from East Asia that sails on bowed wings above schools of fish, its pale streaked head visible as it turns.", // Streaked Shearwater
 320711:"A large Atlantic shearwater that follows the contours of the swells with slow wingbeats and long, unhurried glides.", // Cory's Shearwater
 475125:"A tropical shearwater that banks low on bowed wings, fanning a pointed tail as it changes course.", // Wedge-tailed Shearwater
 475121:"A graceful visitor from New Zealand that tilts over the waves, alternating a bold M across the back with a white underside.", // Buller's Shearwater
 475116:"A compact migrant from Australia that gathers in huge feeding flocks in northern seas, diving after krill and small fish.", // Short-tailed Shearwater
 502899:"A dark shearwater that streams past California headlands by the thousands, flashing silvery wing linings with each bank.", // Sooty Shearwater
 475120:"An Atlantic wanderer that dives for fish around feeding whales, a white collar separating its dark cap and back.", // Great Shearwater
 475115:"A large shearwater from Chile that joins feeding flocks off California, gliding on broad wings with a pale belly visible below.", // Pink-footed Shearwater
 475119:"A large, dark shearwater that follows fishing vessels for scraps, its stout pale bill often visible at close range.", // Flesh-footed Shearwater
 4093:"A small Atlantic shearwater that skims the waves on rapid wingbeats, flipping between a dark back and brilliant white underside.", // Manx Shearwater
 111266:"A Hawaiian shearwater that feeds far offshore by day and climbs inland at night to nest on steep forested slopes.", // Newell's Shearwater
 4105:"A small coastal shearwater that streams past Southern California beaches with bursts of fast, shallow wingbeats between short glides.", // Black-vented Shearwater
 4742:"A large wader that walks through shrinking pools with its bill partly open, snapping it shut when a fish brushes past.", // Wood Stork
 4634:"A small frigatebird that snatches food in flight above tropical seas, often showing white spurs extending into the dark underwings.", // Lesser Frigatebird
 4631:"A huge, fork-tailed seabird that hangs almost motionless over the coast before chasing other birds to steal their catch.", // Magnificent Frigatebird
 4636:"A tropical seabird that soars far from land on angular wings and swoops down to catch flying fish in midair.", // Great Frigatebird
 3788:"A large tropical seabird that climbs high over schools of fish before folding its black-tipped wings into a steep plunge.", // Masked Booby
 56768:"An orange-billed plunge diver that nests on eastern Pacific islands and sometimes follows warm water north to California.", // Nazca Booby
 3786:"A coastal seabird that plunges for fish in coordinated groups and courts on land by lifting each bright blue foot in turn.", // Blue-footed Booby
 1578501:"A tropical Pacific booby that dives at a slant for fish near shore, its brown breast ending sharply at a white belly.", // Cocos Booby
 3793:"A tree-nesting booby that flies far out to sea to catch flying fish and grips branches with red webbed feet.", // Red-footed Booby
 3802:"A large North Atlantic seabird that folds its wings back like an arrowhead and plunges from great heights after fish.", // Northern Gannet
 5063:"A fish hunter that often swims with only its snakelike neck above water before spearing prey with a straight bill.", // Anhinga
 1289607:"A coastal diver that fishes in groups and flies in long lines just above the waves, often between rocky headlands.", // Brandt's Cormorant
 1289605:"A slender cormorant that often fishes alone beneath steep coastal cliffs, flashing white flank patches in breeding plumage.", // Pelagic Cormorant
 1454382:"A hefty fish diver equally at home on bays and inland lakes, often perched with wings spread on a post.", // Double-crested Cormorant
 1289601:"A small, long-tailed cormorant that dives in shallow ponds and sometimes plunges after fish from just above the water.", // Neotropic Cormorant
 3751:"A sociable wader that sweeps its curved bill through mud for crayfish and flies between wetlands in wavering lines.", // White Ibis
 3756:"A dark, iridescent wader that probes soft mud in flocks, the breeding adult showing thin blue lines around the face.", // Glossy Ibis
 3759:"A long-billed wader that probes flooded fields in flocks, its wings flashing copper and green as it turns in sunlight.", // White-faced Ibis
 62529:"A pink wader that sweeps its spoon-shaped bill from side to side, snapping up small animals that brush the tip.", // Roseate Spoonbill
 4334:"A huge white waterbird that often fishes cooperatively, swimming in an arc to herd fish into shallow water.", // American White Pelican
 4328:"A coastal glider that skims just above breaking waves, then climbs and plunges headfirst into a school of fish.", // Brown Pelican
 1578960:"A tiny heron that straddles reed stems above the water and reaches down between them to catch fish.", // Least Bittern
 5034:"A marsh heron that freezes with its bill pointed skyward, sometimes swaying with the reeds that hide its streaked neck.", // American Bittern
 4937:"A patient heron that stalks prey with its bill angled down, changing from white to slate blue as it matures.", // Little Blue Heron
 4938:"A slim coastal heron that darts and pivots after fish, often flashing its white belly as it spreads a wing.", // Tricolored Heron
 4948:"An energetic hunter of saltwater flats that runs, spins and throws its wings overhead to shade the water as it fishes.", // Reddish Egret
 4940:"A small white heron that stirs the shallows with bright yellow feet and dashes after whatever moves.", // Snowy Egret
 4999:"A stocky heron that watches crab holes along tidal creeks and shakes the legs off large crabs before swallowing them.", // Yellow-crowned Night Heron
 4981:"A hunched heron that spends the day tucked into shady trees and flies out at dusk with a hoarse quack.", // Black-crowned Night Heron
 5020:"A compact heron that crouches on branches inches above the water and suddenly shoots its neck out to grab prey.", // Green Heron
 236942:"A tall white heron that often stands motionless in the shallows for minutes before striking with its long yellow bill.", // American Egret
 411086:"A small white heron that walks among cattle or behind tractors, snapping up grasshoppers disturbed by their passage.", // Western Cattle-Egret
 4956:"A towering heron that stalks fish in the shallows and sometimes stands just as patiently over a gopher hole.", // Great Blue Heron
 4778:"An enormous scavenger that rides rising air along mountain ridges, holding its broad wings flat for long stretches without flapping.", // California Condor
 4765:"A compact vulture that alternates hurried flaps with short glides, often following Turkey Vultures to a carcass.", // Black Vulture
 4756:"A scavenger that rocks from side to side on wings held in a shallow V as it searches by scent.", // Turkey Vulture
 116999:"A fish hunter that hovers above open water before plunging feet first and carrying its catch headfirst into the wind.", // Osprey
 5277:"A pale raptor that hangs almost stationary over grassland, beating its raised wings before dropping onto a mouse.", // White-tailed Kite
 5301:"A graceful raptor that steers with a deeply forked tail, plucking insects and small animals from treetops without landing.", // Swallow-tailed Kite
 5074:"A powerful eagle that cruises ridgelines and sweeps low over open hills to surprise rabbits and ground squirrels.", // Golden Eagle
 5097:"A small woodland hawk that darts through cover after songbirds, alternating quick wingbeats with short glides.", // Sharp-shinned Hawk
 1579017:"A long-tailed hawk that uses hedges and backyard fences as cover to ambush doves and other birds.", // Cooper's Hawk
 1579016:"A powerful forest hawk that swings its long tail through tight turns while chasing squirrels and birds between trunks.", // American Goshawk
 558446:"A low-flying hawk that quarters marshes and grasslands on raised wings, flashing a white rump as it turns.", // Northern Harrier
 5305:"A large eagle that watches from waterside trees and swoops down to pluck fish from the surface with its talons.", // Bald Eagle
 5309:"A massive Eurasian eagle that patrols coastlines for fish and waterbirds, soaring on remarkably broad, rectangular wings.", // White-tailed Eagle
 5416:"A slender raptor that circles above trees catching dragonflies and often eats them in midair.", // Mississippi Kite
 5233:"A broad-winged hawk that hunts along wooded streams, dropping from low branches to grab crabs and other aquatic prey.", // Common Black Hawk
 5355:"A desert hawk that often hunts in family groups, taking turns to flush rabbits from thorny cover.", // Harris's Hawk
 199913:"A small tropical hawk that watches from riverside trees and darts into neighboring branches to catch lizards.", // Gray Hawk
 5206:"A noisy hawk of wooded streams and neighborhoods that calls repeatedly while circling and hunts from low perches.", // Red-shouldered Hawk
 5227:"A woodland hawk that migrates in great spiraling flocks, rising together on warm air before gliding to the next updraft.", // Broad-winged Hawk
 5196:"A long-winged hawk that follows farm machinery on foot for grasshoppers and migrates in flocks to South America.", // Swainson's Hawk
 5180:"A dark hawk that rocks along among Turkey Vultures, then breaks away to drop on unsuspecting prey.", // Zone-tailed Hawk
 5212:"A broad-winged hawk that circles above open country or watches roadsides from utility poles for a moving rodent.", // Red-tailed Hawk
 5200:"An Arctic hawk that winters in open fields, often hovering into the wind with dark wrist patches visible below.", // Rough-legged Hawk
 5181:"A big hawk of open plains that often waits on the ground near rodent burrows, its pale wings conspicuous in flight.", // Ferruginous Hawk
 1578502:"A pale, heart-faced owl that floats low over fields after dark, listening for mice beneath the grass.", // American Barn Owl
 339605:"A tiny migratory owl that catches moths in mountain forests, its surprisingly deep hoot making it sound much farther away.", // Flammulated Owl
 19743:"A small owl that hides in tree cavities by day and gives a series of whistles that speed up like a bouncing ball.", // Western Screech-Owl
 20044:"A powerful owl that watches clearings from high perches at dusk, often answering its mate with deep, measured hoots.", // Great Horned Owl
 144594:"A tundra owl that hunts in daylight and often chooses a low rise in wide-open country as a lookout.", // Snowy Owl
 19812:"A tiny daytime hunter that perches atop conifers, often betrayed by a crowd of scolding songbirds.", // Northern Pygmy-Owl
 20379:"A sparrow-sized desert owl that spends the day in old woodpecker holes and sallies out at night for insects.", // Elf Owl
 19975:"A long-legged owl that stands beside ground squirrel burrows in open country, bobbing up and down when alarmed.", // Burrowing Owl
 19959:"A forest owl that roosts under dense cover and drops from low branches at night to catch woodrats and flying squirrels.", // Spotted Owl
 19893:"A woodland owl whose rhythmic “Who cooks for you?” carries through damp forests, often near streams.", // Barred Owl
 19890:"A huge, round-faced owl that listens from the edge of a forest meadow and plunges through snow to catch voles.", // Great Gray Owl
 20307:"A slim owl that often roosts with others in dense trees by day and hunts the adjoining fields at night.", // Long-eared Owl
 20315:"An owl that sweeps low over open grassland at dusk, rocking on long wings and sometimes hovering before it strikes.", // Short-eared Owl
 20356:"A tiny owl that hides in dense evergreens by day and gives a long series of evenly spaced toots after dark.", // Northern Saw-whet Owl
 2548:"A shaggy-crested bird that rattles loudly as it patrols a shoreline and plunges headfirst from a perch or hover.", // Belted Kingfisher
 18448:"A migratory Eurasian woodpecker that hunts ants on the ground and twists its neck like a snake when threatened.", // Eurasian Wryneck
 18160:"A dark woodpecker that often feeds like a flycatcher, sailing from a dead limb to catch insects in midair.", // Lewis's Woodpecker
 18204:"A woodpecker that flies out from bare snags to catch insects and wedges nuts into bark for later.", // Red-headed Woodpecker
 18209:"A noisy, sociable woodpecker that works with its family to store thousands of acorns in individually drilled holes.", // Acorn Woodpecker
 18161:"A desert woodpecker that hollows out nest cavities in giant saguaros and calls loudly from the cactus tops.", // Gila Woodpecker
 18460:"A mountain woodpecker that drills neat rows of sap wells in conifers and gathers ants to feed its young.", // Williamson's Sapsucker
 18463:"A migratory woodpecker that drills rows of shallow holes in living trees and returns to drink the sap.", // Yellow-bellied Sapsucker
 18467:"A western woodpecker that works vertical bands of sap wells on aspens and willows, often attracting hummingbirds to the flow.", // Red-naped Sapsucker
 18464:"A red-headed woodpecker of Pacific forests that tends rows of sap wells and often visits flowering trees in winter.", // Red-breasted Sapsucker
 17694:"A specialist of recently burned forests that flakes bark from charred trunks to reach beetle larvae.", // Black-backed Woodpecker
 792988:"A tiny woodpecker that taps along slender twigs and weed stalks too light to support its larger relatives.", // Downy Woodpecker
 792987:"A California oak woodland woodpecker that rattles as it moves between trees, often working sideways along small branches.", // Nuttall's Woodpecker
 792986:"A small woodpecker of arid scrub that probes cactus stems, yuccas and thorny branches for insect larvae.", // Ladder-backed Woodpecker
 1651487:"A sturdy woodpecker that hammers into tree trunks with a bill nearly as long as its head, scattering chips as it works.", // Hairy Woodpecker
 1651488:"A woodpecker of western pine forests that pries scales off large cones for seeds, often hanging beneath the cone.", // White-headed Woodpecker
 18236:"A woodpecker that spends much of its time digging for ants on the ground, flashing a white rump as it flies up.", // Northern Flicker
 18256:"A desert woodpecker that digs for ants on the ground and flashes golden wing linings as it flies toward tall cacti.", // Gilded Flicker
 17855:"A crow-sized woodpecker that chisels deep rectangular holes in dead wood, leaving piles of fresh chips below.", // Pileated Woodpecker
 4715:"A long-legged falcon that strides around open pastures scavenging with vultures and turning over debris for live prey.", // Crested Caracara
 472766:"A Eurasian falcon that hangs facing the wind above fields, spreading its long tail as it searches for rodents.", // Eurasian Kestrel
 4665:"A small falcon that watches grassy roadsides from wires or hovers in place before dropping onto insects and mice.", // American Kestrel
 4672:"A compact falcon that powers low and fast into flocks of small birds, often sending them scattering in panic.", // Merlin
 4657:"A formidable Arctic falcon that often pursues ptarmigan in long, low flights across open tundra.", // Gyrfalcon
 4647:"A fast falcon that hunts over bays and city skylines, folding its wings into a steep dive at passing birds.", // Peregrine Falcon
 4644:"A falcon that rockets low over dry grassland after ground squirrels and larks, showing dark patches beneath the wing bases.", // Prairie Falcon
 367562:"A noisy parakeet that travels between palms and fruiting trees in tight flocks, its black hood visible even in flight.", // Nanday Parakeet
 367571:"A large, long-tailed parakeet that gathers in noisy urban flocks, adults often showing scattered red feathers down the neck.", // Mitred Parakeet
 367572:"A screeching parakeet that sweeps between city hillsides in flocks, adults showing a solid red mask around the eyes.", // Red-masked Parakeet
 19215:"A small parakeet that chatters through flowering city trees, flashing yellow bends in its wings as it clambers between blossoms.", // Yellow-chevroned Parakeet
 18976:"A short-tailed parrot that gathers in city trees at dusk, calling raucously as pairs fly in to roost.", // Red-crowned Amazon
 18993:"A stocky parrot that joins mixed urban roosts, its muted red forehead giving way to lilac across the crown.", // Lilac-crowned Amazon
 16733:"A small South American flycatcher that picks berries and insects from leafy treetops, occasionally raising a short, uneven crest.", // Small-billed Elaenia
 15990:"A shy flycatcher of wooded canyons whose soft, mournful whistle often gives away its perch beneath the canopy.", // Dusky-capped Flycatcher
 16010:"A flycatcher of dry, open woods that drops from low branches after insects, flashing rusty tail feathers as it turns.", // Ash-throated Flycatcher
 16035:"A flycatcher of thorny Mexican scrub that often reveals itself with a sharp, squeaky call from inside a bush.", // Nutting's Flycatcher
 16028:"A loud flycatcher that hunts high in eastern woodlands and sometimes weaves shed snakeskin into its nest inside a tree cavity.", // Great Crested Flycatcher
 16016:"A large-billed flycatcher that calls loudly from desert streamside trees and nests in old woodpecker holes in giant cacti.", // Brown-crested Flycatcher
 16071:"A streaked flycatcher that hunts from high branches above mountain streams and gives squeals like a squeaky toy.", // Sulphur-bellied Flycatcher
 16787:"A yellow-bellied flycatcher that makes long flights from exposed perches after large insects, often giving a rapid, high chatter.", // Tropical Kingbird
 16770:"A noisy flycatcher of woodland edges in Mexico and Texas whose rough, rising calls distinguish it from the nearly identical Tropical Kingbird.", // Couch's Kingbird
 16779:"A dark-chested flycatcher that launches from tall trees after insects, often announcing itself at dawn with a loud, raspy call.", // Cassin's Kingbird
 16784:"A big flycatcher that watches from tall sycamores along desert streams and snaps up large insects with an exceptionally heavy bill.", // Thick-billed Kingbird
 16791:"An open-country flycatcher that patrols from roadside wires, flashing white edges to its black tail as it chases insects.", // Western Kingbird
 16782:"A bold flycatcher that drives much larger birds from its territory, fanning a black tail tipped with white.", // Eastern Kingbird
 16783:"A flycatcher of open fields that steers sharp turns with two long tail streamers, flashing salmon under its wings.", // Scissor-tailed Flycatcher
 16793:"A tropical flycatcher that swoops from wires over pastures, its extraordinarily long black tail opening and closing like scissors.", // Fork-tailed Flycatcher
 16110:"A stout flycatcher that whistles “quick, three beers” from a treetop snag and returns to it between insect chases.", // Olive-sided Flycatcher
 16106:"A large flycatcher that sits upright high in open mountain pines and whistles a lilting phrase between insect chases.", // Greater Pewee
 16079:"A dusky flycatcher that darts out from bare branches in western woods, often returning to the same perch with a plaintive whistle.", // Western Wood-Pewee
 16100:"An eastern woodland flycatcher that sings a clear, drawn-out “pee-a-wee” from midway up a tree between flights for insects.", // Eastern Wood-Pewee
 16603:"A small flycatcher that works low in shaded northern bogs, hovering briefly to pick insects off leaves.", // Yellow-bellied Flycatcher
 16620:"A flycatcher of wet northern thickets whose rough, rising “fee-bee-o” helps separate it from the nearly identical Willow Flycatcher.", // Alder Flycatcher
 16611:"A small flycatcher that calls a sharp “fitz-bew” from willow thickets and launches out over streamside clearings for insects.", // Willow Flycatcher
 16602:"A tiny flycatcher that snaps out repeated “che-bek” calls, often with several neighbors calling from the same patch of woods.", // Least Flycatcher
 16624:"A short-billed flycatcher that tends to hunt high among the branches of tall western conifers.", // Hammond's Flycatcher
 16622:"A flycatcher of sagebrush and open juniper woods that slowly dips its tail downward each time it settles on a perch.", // Gray Flycatcher
 16621:"A mountain flycatcher that hunts from low perches in brushy clearings, flicking its tail upward between short flights.", // Dusky Flycatcher
 16598:"A small flycatcher that flits through shaded ravines, often nesting on damp ledges beside streams.", // Western Flycatcher
 16604:"A tiny flycatcher that hunts from low, exposed branches in open pine woods, its warm buff breast visible as it turns.", // Buff-breasted Flycatcher
 17013:"A tail-pumping flycatcher that darts out low over water after insects and builds a mud nest beneath a sheltered ledge.", // Black Phoebe
 17008:"A flycatcher that bobs its tail from a low branch and rasps its name near bridges and old buildings.", // Eastern Phoebe
 17009:"A flycatcher of dry, open country that hovers low over bare ground before dropping onto prey and returning to a fence post.", // Say's Phoebe
 16447:"A flycatcher that hunts from low, open perches, the scarlet male fluttering high overhead in a slow courtship flight.", // Vermilion Flycatcher
 17408:"A secretive vireo that delivers a jumble of sharp whistles and scolding notes from deep inside tangled shrubs.", // White-eyed Vireo
 17356:"A small vireo that works through dense riverside brush, often repeating a scratchy question followed by a brisk answer.", // Bell's Vireo
 17363:"A plain, long-tailed vireo that flicks its tail as it picks insects from junipers and dry desert scrub.", // Gray Vireo
 17375:"A small olive bird that works methodically through oak leaves, often pausing to inspect a single twig for insects.", // Hutton's Vireo
 17365:"A sturdy vireo that moves deliberately through tall deciduous trees, giving a series of slow, raspy phrases from the canopy.", // Yellow-throated Vireo
 17382:"A vireo of western mixed forests that pauses between short, rising and falling phrases as it searches the outer branches.", // Cassin's Vireo
 17402:"A vireo of cool northern woods that sings clear, spaced phrases while methodically searching leaves, white spectacles framing a blue-gray head.", // Blue-headed Vireo
 17362:"A vireo of dry pine and oak woods that picks caterpillars from branches, its white spectacles standing out against nearly uniform gray.", // Plumbeous Vireo
 17364:"A compact migrant that searches leafy treetops for caterpillars, often showing its strongest yellow in the center of the throat.", // Philadelphia Vireo
 1652206:"A busy singer that weaves through cottonwoods beside western streams, pouring out a tumbling warble while it hunts for insects.", // Western Warbling-Vireo
 891704:"A tireless singer that repeats short, conversational phrases through the heat of the day while searching the leafy canopy.", // Red-eyed Vireo
 17367:"A tropical vireo that moves high through fruiting trees, often stretching to reveal bright yellow along its flanks and beneath its tail.", // Yellow-green Vireo
 12021:"An Asian migrant that scans open ground from the tops of bushes and drops onto large insects, swinging its rusty tail.", // Brown Shrike
 12024:"A masked songbird that watches from fence wires and impales insects and small vertebrates on thorns or barbed wire.", // Loggerhead Shrike
 558512:"A northern songbird that hunts mice and small birds from treetops in winter, sometimes hovering before dropping onto prey.", // Northern Shrike
 8335:"A curious jay of northern conifers that approaches campsites and sticks food to bark with its saliva for later.", // Canada Jay
 8618:"A nomadic jay that sweeps over dry hillsides in great, noisy flocks searching for ripe pinyon cones.", // Pinyon Jay
 8234:"A crested jay that scolds intruders from mountain evergreens and sometimes imitates a hawk so well that other birds scatter.", // Steller's Jay
 8229:"A noisy jay of eastern woods that carries several acorns at once and buries them beyond the parent oak.", // Blue Jay
 7845:"A large jay found only on Santa Cruz Island, where it buries acorns across oak woodland and chaparral.", // Island Scrub-Jay
 506118:"An assertive jay of neighborhoods and oak scrub that hides acorns one at a time, often checking for watching rivals.", // California Scrub-Jay
 506117:"An interior western jay that works through pinyon and juniper woods, extracting pine seeds with a slender pointed bill.", // Woodhouse's Scrub-Jay
 8520:"A mountain bird that carries pine seeds in a pouch under its tongue and buries them in thousands of scattered caches.", // Clark's Nutcracker
 143853:"A long-tailed relative of crows that walks among grazing livestock, sometimes hopping onto their backs to pick off ticks.", // Black-billed Magpie
 8319:"A California magpie that travels noisily between open pasture and valley oaks, its long tail streaming behind it in flight.", // Yellow-billed Magpie
 8021:"A sociable bird that forages in family groups and gathers by the thousands at communal night roosts.", // American Crow
 8010:"A deep-voiced scavenger that soars on long wings, often rolling upside down in flight and spreading a wedge-shaped tail.", // Common Raven
 7603:"A tiny desert bird that probes thorny twigs for insects and builds round stick shelters to sleep in.", // Verdin
 144815:"A curious woodland bird that leads noisy winter flocks, often hanging upside down to inspect the tips of twigs.", // Black-capped Chickadee
 144816:"A chickadee of mountain conifers that hangs beneath needle clusters, a crisp white eyebrow cutting through its black cap.", // Mountain Chickadee
 144820:"A small bird of damp Pacific forests that chatters in mixed flocks as it searches the outermost evergreen branches.", // Chestnut-backed Chickadee
 13633:"A plain crested bird that calls from California oaks and pins acorns against branches to hammer them open.", // Oak Titmouse
 13634:"A small crested bird of dry interior woodlands that pries seeds from pinyon cones and stores them in bark crevices.", // Juniper Titmouse
 7347:"A ground-dwelling bird of open fields whose males rise high into the sky singing almost continuously as they climb.", // Eurasian Skylark
 7294:"A ground bird that runs over bare soil in fields and deserts, often crouching until the flock takes off together.", // Horned Lark
 116939:"A secretive Asian migrant that creeps through dense, damp grass like a mouse, showing fine streaks even on the breast.", // Lanceolated Warbler
 11941:"A small swallow that skims rivers in flocks and tunnels into steep earthen banks to nest in crowded colonies.", // Bank Swallow
 11935:"A streamlined swallow that sweeps low over ponds and can switch from flying insects to berries in cold weather.", // Tree Swallow
 11931:"A western swallow that twists above cliffs and treetops, flashing white patches that nearly meet across the rump.", // Violet-green Swallow
 11970:"A plain brown swallow that cruises low over streams in small groups and often nests in existing holes in banks.", // Northern Rough-winged Swallow
 11867:"A large swallow that glides high above open spaces on long wings and gathers in swirling evening roosts.", // Purple Martin
 11901:"A graceful swallow that swoops just above fields and water, steering tight turns with its deeply forked tail.", // Barn Swallow
 11858:"A colonial swallow that gathers mud by the mouthful to build rows of gourd-shaped nests under bridges and eaves.", // Cliff Swallow
 11855:"A warm-country swallow that hawks insects around bridges and caves, often returning to an open cup of mud beneath the roof.", // Cave Swallow
 7266:"A tiny, long-tailed bird that sweeps through shrubs in twittering flocks, hanging upside down to search the undersides of leaves.", // Bushtit
 117055:"A small Eurasian migrant that flits among leafy twigs and sings a sweet series of notes that tumbles down the scale.", // Willow Warbler
 117048:"A European woodland singer that shivers its wings as its song accelerates into a trill like a spinning coin.", // Wood Warbler
 117022:"A skulking Asian warbler that moves close to the ground in damp thickets, often revealed by a sharp, dry call.", // Dusky Warbler
 117028:"A tiny Asian migrant that flits through treetops with quick, restless movements and gives a piercing rising whistle.", // Yellow-browed Warbler
 117008:"A long-distance migrant from northern forests that searches leafy branches for insects and often gives a short, buzzy call.", // Arctic/Kamchatka Leaf Warbler
 14591:"A crested songbird that gathers in fruiting garden trees, its bubbling calls often carrying across Southern California neighborhoods.", // Red-whiskered Bulbul
 15256:"A secretive chaparral bird that rarely leaves dense cover but gives itself away with whistles that speed up like a bouncing ball.", // Wrentit
 980257:"A tiny flocking bird that chatters through flowering trees in Southern California, poking its fine bill into blossoms for nectar.", // Swinhoe's White-eye
 1289388:"A tiny olive bird that constantly flicks its wings and hovers at leaf tips, usually keeping its red crown hidden.", // Ruby-crowned Kinglet
 117100:"A tiny bird that gives high, thin calls as it hangs upside down at the tips of conifer branches searching for insect eggs.", // Golden-crowned Kinglet
 7429:"A northern wanderer that descends on winter berry trees in flocks, flashing rusty feathers beneath the tail.", // Bohemian Waxwing
 7428:"A sleek, crested bird that descends on ripe fruit in whistling flocks, sometimes passing a berry along a row of neighbors.", // Cedar Waxwing
 117002:"A crested bird of desert washes that guards clumps of mistletoe and flies out from exposed twigs to catch insects.", // Phainopepla
 14801:"A bark forager that walks headfirst down broad trunks and wedges seeds into crevices to hammer them open.", // White-breasted Nuthatch
 14816:"A tiny nuthatch that chatters through the tops of ponderosa pines in family groups and crowds into tree cavities to sleep.", // Pygmy Nuthatch
 14823:"A compact climber that explores conifer trunks headfirst, giving nasal calls that sound like a tiny tin horn.", // Red-breasted Nuthatch
 7458:"A bark-colored bird that spirals up a trunk, probing cracks with a curved bill before flying to the base of another tree.", // Brown Creeper
 7493:"A tiny insect hunter that flicks a long, white-edged tail as it flits among the outer leaves of trees and shrubs.", // Blue-gray Gnatcatcher
 7498:"A desert songbird that slips between thorny shrubs with its long tail cocked, showing mostly black beneath it.", // Black-tailed Gnatcatcher
 7497:"A tiny resident of coastal sage scrub that flicks its long tail while giving a soft, kittenlike mew.", // California Gnatcatcher
 7486:"A wren of dry, stony slopes that bounces on bent legs and lays a little path of pebbles to its nest.", // Rock Wren
 7464:"A cliff-dwelling wren that probes deep cracks with a long bill, its cascading whistles echoing off canyon walls.", // Canyon Wren
 7576:"A bold little singer that pops out of brush piles with a long tail cocked and swishes it from side to side.", // Bewick's Wren
 7470:"A large desert wren that scolds from cactus tops and builds football-shaped nests among the spines of chollas.", // Cactus Wren
 1720021:"A tiny, round wren that slips beneath mossy logs in Pacific forests and pours out an astonishingly long, intricate song.", // Pacific Wren
 1720022:"A tiny eastern wren that bobs and ducks through roots and fallen branches with its stubby tail almost vertical.", // Winter Wren
 1721810:"A noisy wren that clings sideways to cattails and rattles out a rapid, bubbling song from deep in the marsh.", // Western Marsh-Wren
 1286843:"A wandering wren that slips through damp grass and sedges, often singing from a stem just above the surrounding meadow.", // Sedge Wren
 7562:"A backyard wren that sings in bubbling bursts and packs tree holes and nest boxes with a jumble of twigs.", // Northern House Wren
 14995:"A long-tailed mimic that skulks in fruiting thickets, often giving a raspy catlike mew before showing itself.", // Gray Catbird
 14912:"A desert bird that digs beneath cacti with a curved bill and announces itself with a loud, two-part whistle.", // Curve-billed Thrasher
 14898:"A long-tailed singer that tosses leaves aside with a sweep of its bill and usually sings each phrase twice.", // Brown Thrasher
 14891:"A desert thrasher that runs across open ground between scattered shrubs, picking up insects with a relatively straight bill.", // Bendire's Thrasher
 14906:"A chaparral singer that sweeps leaf litter aside with a long sickle-shaped bill and sings from the tallest shrub around.", // California Thrasher
 14892:"A pale desert runner that races across bare sand with its tail raised, often leaving tracks between widely spaced shrubs.", // LeConte's Thrasher
 14890:"A secretive desert bird that digs beneath dense mesquite with a deeply curved bill, exposing rusty feathers under its tail.", // Crissal Thrasher
 15045:"A small thrasher that runs between sagebrush clumps and sings long, varied phrases from their tops in spring.", // Sage Thrasher
 14886:"A bold neighborhood mimic that repeats borrowed phrases several times and flashes white wing patches as it runs across lawns.", // Northern Mockingbird
 14850:"A short-tailed bird that walks across lawns probing for grubs and forms enormous, shape-shifting flocks before roosting.", // European Starling
 7643:"A mountain stream songbird that bobs on wet rocks before walking underwater or swimming against the current to catch insects.", // American Dipper
 12937:"A thrush of open oak woods that watches from low branches and drops onto insects in the grass.", // Western Bluebird
 12936:"A bluebird of open mountain country that often hovers in one spot above a meadow before dropping onto prey.", // Mountain Bluebird
 12951:"A slim mountain thrush that defends fruiting junipers all winter, calling from the very top of a tree.", // Townsend's Solitaire
 12901:"A thrush of damp eastern woods whose flute-like song seems to spiral downward through the understory at dusk.", // Veery
 12883:"A shy northern thrush that pauses upright between hops on the forest floor, often revealing little more than a plain gray face.", // Gray-cheeked Thrush
 12878:"A woodland thrush that feeds in deep shade and sings a series of fluting notes that seem to spiral upward.", // Swainson's Thrush
 12890:"A forest thrush that often flicks its wings and slowly lowers its rusty tail after hopping to a stop.", // Hermit Thrush
 13270:"A spotted thrush that rummages through damp leaf litter, its clear, ringing song carrying through eastern hardwood forests.", // Wood Thrush
 12776:"An Asian thrush that moves between the forest floor and fruiting trees, often pausing to show a bold white eyebrow.", // Eyebrowed Thrush
 12748:"A Eurasian thrush that cracks snails against a favorite stone, leaving a pile of shattered shells nearby.", // Song Thrush
 12714:"A Mexican thrush that turns leaves beneath shady trees and visits fruiting palms and garden trees in winter.", // Rufous-backed Robin
 12727:"A familiar thrush that runs across lawns, stops with its head tilted and tugs earthworms from the soil.", // American Robin
 145088:"A thrush of damp Pacific forests that kicks through leaf litter and gives long, haunting whistles separated by silences.", // Varied Thrush
 12987:"An Asian flycatcher that sits upright on an exposed twig, making short flights after insects before returning to the same lookout.", // Dark-sided Flycatcher
 13071:"A secretive northern songbird that hops along wet thickets and fans its tail to reveal rusty patches at the base.", // Bluethroat
 145064:"An Asian songbird that skulks in low, tangled vegetation, the male sometimes singing in the open with his ruby throat exposed.", // Siberian Rubythroat
 210941:"A small Asian forest bird that drops from low branches to catch insects on the ground, flicking its blue tail on landing.", // Red-flanked Bluetail
 68519:"A small Asian flycatcher that hunts beneath the canopy, often cocking its tail to reveal white patches at the base.", // Taiga Flycatcher
 13141:"A thrush of rocky slopes that sings from cliff ledges and uses buildings as substitute cliffs in parts of Asia.", // Blue Rock-thrush
 201193:"A small migrant that perches upright on tall weed stems, dropping into the grass for insects and flashing a pale rump.", // Asian Stonechat
 12822:"A ground-hunting migrant that runs between rocks on open ground, flashing a white rump and black tail pattern as it flies.", // Northern Wheatear
 14011:"A small seed eater whose male hovers over females in courtship, four long black tail feathers waving beneath him.", // Pin-tailed Whydah
 13893:"A compact finch that grips tall grass stems in chattering groups, bending seed heads under its weight as it feeds.", // Scaly-breasted Munia
 13858:"A sociable sparrow that nests in building crevices and hops beneath café tables or around livestock in search of scraps.", // House Sparrow
 145207:"A migrant that walks among grazing livestock and along wet field edges, wagging its long tail as it picks off insects.", // Eastern Yellow Wagtail
 13687:"A Eurasian migrant that wades into shallow pools after insects, pumping its tail and flashing two broad white wing bars.", // Citrine Wagtail
 13688:"A streamside bird that teeters on rocks in fast water, continually pumping an exceptionally long tail above yellow undertail feathers.", // Gray Wagtail
 13695:"A lanky bird that trots along shorelines and across pavement, dipping its head and wagging its long tail with each stop.", // White Wagtail
 13724:"A woodland pipit that walks beneath trees bobbing its tail and often flies up into the branches when disturbed.", // Olive-backed Pipit
 13721:"A tundra migrant that creeps through wet, short grass and gives a thin, piercing call as it rises into flight.", // Red-throated Pipit
 1580267:"A northeast Asian migrant that walks along muddy margins, often showing bold dark streaks across a pale breast.", // Siberian Pipit
 13732:"A slender bird that walks across plowed fields and exposed mud, pumping its tail and giving a sharp “pip-it” as it rises.", // American Pipit
 13710:"A secretive prairie bird that walks beneath grass stems, the male singing high overhead for long stretches almost out of sight.", // Sprague's Pipit
 10069:"A northern Eurasian finch that gathers in enormous winter flocks beneath beech trees, flashing a white rump when it flies.", // Brambling
 1650411:"A noisy forest finch that arrives unpredictably at winter feeders and cracks open large seeds with a massive pale bill.", // Evening Grosbeak
 9639:"A Eurasian finch that feeds on buds and seeds in brushy clearings, the male often whistling from a high perch.", // Common Rosefinch
 9771:"A large, often approachable finch that nips buds from conifers and quietly crushes winter fruits to extract the seeds.", // Pine Grosbeak
 9617:"A mountain finch that gathers along melting snowfields to pick up windblown insects, often just below steep nesting cliffs.", // Gray-crowned Rosy-Finch
 9611:"A dark finch of high western peaks that feeds among rocks at the edge of snow and descends in winter flocks.", // Black Rosy-Finch
 199840:"A sociable finch that sings a long, tumbling warble from rooftops and gathers at backyard feeders to crack seeds.", // House Finch
 199841:"A woodland finch that snips buds and sings from treetops, the male looking as if dipped headfirst in raspberry juice.", // Purple Finch
 199839:"A mountain finch that feeds high in western conifers, the male often launching into a floating song flight above the trees.", // Cassin's Finch
 145361:"An East Asian finch that feeds in weedy fields and flashes yellow panels in the wings as the flock takes off.", // Oriental Greenfinch
 145300:"A tiny northern finch that hangs from birch and alder twigs in restless flocks, shaking seeds from winter catkins.", // Redpoll
 10411:"A nomadic finch that wedges its crossed bill between cone scales and twists them apart to reach the seeds.", // Red Crossbill
 10423:"A wandering northern finch that hangs beneath spruce cones to pry out seeds, flashing two broad white wing bars in flight.", // White-winged Crossbill
 145304:"A streaky finch that swarms alder trees and feeders in chattering flocks, often giving a rising, zipperlike buzz.", // Pine Siskin
 145308:"A tiny goldfinch that bends sunflower heads to reach seeds and mixes snatches of other birds’ calls into its song.", // Lesser Goldfinch
 145309:"A wandering California finch that visits patches of fiddleneck for seeds and often gathers near water in dry foothills.", // Lawrence's Goldfinch
 145310:"A bouncing flier that calls with each dip and waits until thistles go to seed before nesting in summer.", // American Goldfinch
 116840:"A tundra bird that walks among winter flocks of larks in stubble fields, often giving a dry rattle overhead.", // Lapland Longspur
 117153:"A shortgrass prairie bird that sings in a fluttering flight and spreads a mostly white tail with a dark center.", // Chestnut-collared Longspur
 116841:"A northern migrant that sneaks through grassy fields, flushing with a dry rattle and a flash of white outer tail feathers.", // Smith's Longspur
 117223:"A bird of sparse, dry prairie that runs over bare ground and sings while parachuting down on outstretched wings.", // Thick-billed Longspur
 117059:"A hardy Arctic songbird that gathers on windswept winter fields, flashing broad patches of white as the flock swirls away.", // Snow Bunting
 1720550:"A tiny Eurasian migrant that feeds low in damp, weedy cover, often raising a rusty face with a finely outlined cheek.", // Little Bunting
 1081583:"A northern Eurasian bunting that searches damp woodland edges for seeds, sometimes lifting the feathers of its crown into a peak.", // Rustic Bunting
 73175:"A secretive grassland sparrow whose male rises above the scrub and floats back down singing with wings spread.", // Cassin's Sparrow
 10139:"A short-tailed sparrow that slips through thick grass and gives a thin, insectlike buzz from a low stem.", // Grasshopper Sparrow
 9943:"A desert sparrow that runs between widely spaced shrubs and sings from their tips, showing a sharply outlined black bib.", // Black-throated Sparrow
 10479:"A strikingly patterned sparrow that walks across open ground near scattered trees and fans a long, white-cornered tail in flight.", // Lark Sparrow
 10585:"A prairie sparrow that travels in large flocks, breeding males fluttering above the grass with white wing patches against black bodies.", // Lark Bunting
 9135:"A small sparrow that feeds on the ground beneath scattered trees and delivers a long, dry trill from an exposed branch.", // Chipping Sparrow
 9148:"A migrant of brushy prairie that gives a series of flat insectlike buzzes from low shrubs and feeds among grasses.", // Clay-colored Sparrow
 9139:"A slender sparrow of chaparral slopes whose song starts with spaced whistles and speeds into a bouncing trill.", // Black-chinned Sparrow
 9152:"A pink-billed sparrow of overgrown eastern fields that sings a series of clear whistles ending in a rapid trill.", // Field Sparrow
 9144:"A small, finely streaked sparrow that perches atop sagebrush to deliver a remarkably long series of varied trills.", // Brewer's Sparrow
 9156:"A chunky sparrow that jumps forward and rakes both feet backward, sending leaves flying as it uncovers seeds beneath shrubs.", // Fox Sparrow
 474210:"A northern sparrow that shakes seeds from weeds above the snow, often showing a single dark spot on a plain breast.", // American Tree Sparrow
 10094:"A ground-feeding sparrow that hops beneath trees in winter flocks, flashing white outer tail feathers as it retreats to cover.", // Dark-eyed Junco
 9176:"A sparrow of brushy edges that feeds in the open near cover and begins its song with a clear, sustained whistle.", // White-crowned Sparrow
 9185:"A western winter visitor that scratches beneath shrubs in loose flocks and sings three descending, rather mournful whistles.", // Golden-crowned Sparrow
 9182:"A large sparrow that scratches below hedges in winter, often towering over smaller sparrows with a pink bill above a dark bib.", // Harris's Sparrow
 9184:"A woodland sparrow that scratches in fallen leaves and whistles a slow, clear tune that ends in repeated groups of notes.", // White-throated Sparrow
 344926:"A secretive sparrow that runs between patches of California scrub, often holding its long tail high as it crosses bare ground.", // Bell's Sparrow
 338752:"A sparrow of open sage flats that runs with its tail raised and pauses on shrub tops to sing.", // Sagebrush Sparrow
 10168:"A grassland sparrow that sings late into the evening from fence posts and flashes white outer tail feathers when flushed.", // Vesper Sparrow
 437602:"A tiny, buff-faced sparrow that creeps through dense, damp grass and often drops back into cover after flying only a few feet.", // LeConte's Sparrow
 793286:"A secretive sparrow that moves through wet marsh grass, sometimes climbing into view when a rising tide floods its cover.", // Nelson's Sparrow
 793284:"A prairie sparrow that stays hidden among grass clumps until the male climbs a stem to sing a short, musical trill.", // Baird's Sparrow
 9981:"A streaky sparrow that runs through low grass and often lands on a fence wire to sing a thin, buzzy song.", // Savannah Sparrow
 9100:"A familiar sparrow that scratches near dense cover and sings a few emphatic opening notes followed by a jumble of trills.", // Song Sparrow
 9092:"A shy sparrow that slips along damp brushy edges, sometimes pausing to reveal fine dark streaks across a buff breast band.", // Lincoln's Sparrow
 9096:"A rusty-winged sparrow that wades at the base of reeds and sometimes puts its head underwater to catch insects.", // Swamp Sparrow
 73041:"A large desert sparrow that scratches beneath streamside mesquite, often keeping in touch with its mate through sharp calls.", // Abert's Towhee
 73044:"A plain brown backyard bird that hops backward on both feet to scrape aside leaves and gives a loud metallic chip.", // California Towhee
 9958:"A sparrow of rocky hillsides that often runs uphill through grass and boulders instead of flying when disturbed.", // Rufous-crowned Sparrow
 9419:"A mountain sparrow that scratches under dense brush and occasionally raises a bright rusty crest as it peeks out.", // Green-tailed Towhee
 9420:"A noisy forager that kicks leaves backward with both feet, flashing white tail corners as it dives into dense brush.", // Spotted Towhee
 10243:"A thicket-dwelling singer that strings together whistles, grunts and rattles, sometimes dangling its legs in a looping display flight.", // Yellow-breasted Chat
 10470:"A marsh blackbird that nests over deep water, the male throwing back his golden head to deliver a rusty, grating call.", // Yellow-headed Blackbird
 10487:"A grassland migrant whose male bubbles over hayfields in flight, showing a pale back above a black belly in spring.", // Bobolink
 1456513:"A meadowlark of arid southwestern grasslands that sings from fence posts and flashes extensive white in the tail as it flies low.", // Chihuahuan Meadowlark
 9528:"A ground-nesting bird of eastern pastures that walks through tall grass and whistles a clear, slurred phrase from fence posts.", // Eastern Meadowlark
 9535:"A grassland bird that probes the soil for insects and delivers a rich, fluting song from roadside fences.", // Western Meadowlark
 9325:"A small oriole that often nests in loose groups beside open fields, weaving a hanging cup from long blades of grass.", // Orchard Oriole
 9319:"A slender oriole that searches flowering trees for nectar and stitches its hanging nest to the underside of a palm frond.", // Hooded Oriole
 9336:"A Mexican oriole of open woodland that hangs among flowers and fruit, exposing dark streaks across an orange back.", // Streak-backed Oriole
 9357:"An agile oriole that often hangs upside down in cottonwoods and weaves a deep pouch near the tips of branches.", // Bullock's Oriole
 9346:"An eastern oriole that whistles from high in leafy trees and pierces ripe fruit to sip the juice inside.", // Baltimore Oriole
 9318:"A desert oriole closely tied to yuccas, where it feeds among blossoms and strips fibers from leaves for its nest.", // Scott's Oriole
 9744:"A marsh bird whose males sing from cattail tops, leaning forward and flaring bright red shoulder patches to defend territory.", // Red-winged Blackbird
 9743:"A California blackbird that nests in dense, synchronized colonies, the males flashing white borders below their red shoulder patches.", // Tricolored Blackbird
 10369:"A red-eyed blackbird whose male puffs out a thick neck ruff and hovers over the female during courtship.", // Bronzed Cowbird
 10373:"A stocky blackbird that follows grazing animals to catch insects and lays its eggs in the nests of other songbirds.", // Brown-headed Cowbird
 10322:"A northern blackbird that flips wet leaves in wooded pools, often showing rusty feather edges in winter.", // Rusty Blackbird
 10325:"A long-legged blackbird that walks across lawns and parking lots in flocks, often inspecting the ground around parked cars.", // Brewer's Blackbird
 9602:"A glossy blackbird that strides across eastern lawns and folds its long tail into a keel as it flies.", // Common Grackle
 9607:"A loud, long-legged blackbird that whistles and clacks from palms, the male trailing an enormous folded tail in flight.", // Great-tailed Grackle
 62550:"A forest warbler that walks deliberately through leaf litter with its tail raised and belts out a rising series of “teacher” notes.", // Ovenbird
 72912:"A woodland warbler that probes curled clusters of dead leaves still hanging from branches, often dangling upside down to reach inside.", // Worm-eating Warbler
 73148:"A streamside warbler that walks along rushing creeks, swinging its rear in slow circles as it searches between stones.", // Louisiana Waterthrush
 73149:"A warbler that walks along muddy pond edges and beneath overhanging roots, constantly bobbing its tail as it feeds.", // Northern Waterthrush
 9807:"A warbler of young, brushy woods that probes rolled leaves for caterpillars, often hanging head down to reach them.", // Golden-winged Warbler
 73553:"A warbler of overgrown fields that works through tangled vines and gives a distinctive two-part song ending in a raspy buzz.", // Blue-winged Warbler
 10286:"A striped warbler that creeps along trunks and branches like a nuthatch, probing bark crevices in every direction.", // Black-and-white Warbler
 10729:"A golden warbler that feeds low over wooded swamps and nests in tree cavities, often just above standing water.", // Prothonotary Warbler
 979756:"A small migrant that searches outer branches for caterpillars and often pierces the bases of tropical flowers to reach nectar.", // Tennessee Warbler
 979757:"A quiet warbler that pokes through low shrubs and flowering trees, rarely revealing the orange patch hidden in its crown.", // Orange-crowned Warbler
 979755:"A tiny warbler that sings from mesquite trees along desert washes and nests in cavities or behind loose bark.", // Lucy's Warbler
 979753:"A small, white-ringed warbler that works through low leafy growth and often flicks its tail while picking insects off branches.", // Nashville Warbler
 979752:"A warbler of dry mountain slopes that searches oak scrub close to the ground, flashing a yellow rump as it flits away.", // Virginia's Warbler
 10431:"A famously hard-to-see warbler that walks through dense ground cover, sometimes pausing upright to show a complete white eye ring.", // Connecticut Warbler
 145223:"A western warbler that hops through dense streamside thickets, often peering out through two white crescents around each eye.", // MacGillivray's Warbler
 145224:"A secretive eastern warbler that works through low regrowth in forest openings, often keeping its gray hood just below the leaves.", // Mourning Warbler
 145225:"A ground-loving warbler that walks through shady tangles in eastern woods, its rolling song often coming from well above its feeding spot.", // Kentucky Warbler
 9721:"A small warbler that darts between cattails and low shrubs, often calling a repeated “witchity” from just inside cover.", // Common Yellowthroat
 145229:"A forest warbler that flicks its tail open in the understory, flashing white panels as it flushes insects from leaves.", // Hooded Warbler
 10247:"A restless warbler that fans its tail and flicks its wings to startle insects, flashing orange or yellow as it turns.", // American Redstart
 145231:"A warbler that feasts on budworms high in northern spruce trees and uses a curled tongue to sip nectar in winter.", // Cape May Warbler
 145232:"A small warbler that sings from high in mature hardwoods, often showing only its pale underside as it searches the canopy.", // Cerulean Warbler
 145233:"A tiny warbler that sings a rising, buzzy trill from treetops and often nests inside dangling clumps of moss or lichen.", // Northern Parula
 145234:"A tropical warbler that searches high in riverside trees, often working along branches draped in moss.", // Tropical Parula
 145235:"A warbler that forages low in young conifers, often spreading its tail to show a broad white band across the underside.", // Magnolia Warbler
 145236:"A warbler of northern spruce forests that moves steadily along branches picking off caterpillars, thriving when spruce budworms are abundant.", // Bay-breasted Warbler
 145237:"A treetop warbler that searches high conifer branches, the breeding male’s fiery orange throat often the first thing visible from below.", // Blackburnian Warbler
 1188207:"A bright warbler that sings from streamside willows and sometimes builds a new nest floor over a cowbird egg.", // Yellow Warbler
 145239:"A warbler of young forest clearings that searches the undersides of broad leaves, often with its tail cocked above its back.", // Chestnut-sided Warbler
 145240:"A long-distance migrant that feeds in northern evergreens before making an extraordinary nonstop autumn flight over the Atlantic.", // Blackpoll Warbler
 199916:"A warbler that searches the shady shrub layer of eastern woods, both sexes usually showing a small white patch on the folded wing.", // Black-throated Blue Warbler
 145242:"A ground-feeding warbler that walks across weedy fields and lawns, constantly dipping its tail to flash yellow underneath.", // Palm Warbler
 145244:"A warbler that searches high pine branches for insects and readily switches to seeds, even visiting feeders in winter.", // Pine Warbler
 145245:"A warbler that darts out for flying insects and gathers at winter berry bushes, flashing a bright yellow rump as it turns.", // Yellow-rumped Warbler
 145246:"A warbler that creeps along heavy limbs and probes bark and hanging moss, often stretching out to expose its yellow throat.", // Yellow-throated Warbler
 145249:"A warbler of scrubby clearings that pumps its tail while foraging and sings a rising series of buzzy notes.", // Prairie Warbler
 145253:"A mountain warbler that stays high in western pines, searching at the very ends of branches among clusters of needles.", // Grace's Warbler
 145254:"A western warbler that picks deliberately through oak and juniper branches, often joining mixed flocks of chickadees and bushtits.", // Black-throated Gray Warbler
 145255:"A boldly masked warbler that works through dense conifers and often joins winter flocks in coastal California trees.", // Townsend's Warbler
 145256:"A warbler of tall Pacific forests that often stays so high in the conifers that only its yellow face catches the light.", // Hermit Warbler
 145257:"A warbler that breeds only in central Texas, stripping bark from mature junipers to weave into its nest.", // Golden-cheeked Warbler
 145258:"A warbler that repeats a buzzy, rhythmic song while searching the outer twigs of eastern conifers.", // Black-throated Green Warbler
 145275:"A lively warbler that darts after insects in damp, tangled understory, often pausing to show a necklace of dark streaks.", // Canada Warbler
 145276:"A small warbler that flits through low willows and darts into the air after insects, often twisting its tail as it lands.", // Wilson's Warbler
 10118:"A mountain warbler that flits through pines and firs along shady canyons, turning its tail sideways as it feeds.", // Red-faced Warbler
 9458:"A mountain warbler that hops along shady branches, spreading bold white patches in its wings and tail to flush insects.", // Painted Whitestart
 9457:"A tropical mountain warbler that pivots on low branches and fans its white-edged tail to startle insects into flight.", // Slate-throated Whitestart
 9924:"A sturdy tanager of open pine and oak woods that moves slowly through the canopy, often traveling in pairs.", // Hepatic Tanager
 9915:"A tanager that catches bees and wasps in flight and rubs them against a branch to remove the stinger.", // Summer Tanager
 9921:"A treetop singer of eastern hardwood forests that picks caterpillars from leafy branches and gives a distinctive raspy “chick-burr” call.", // Scarlet Tanager
 9919:"A colorful migrant that picks insects from western conifers and pauses in flowering and fruiting trees on its way north.", // Western Tanager
 9083:"A crested songbird that cracks seeds beneath shrubs, with both males and females whistling clear phrases from dense cover.", // Northern Cardinal
 9081:"A desert songbird that feeds beneath thorny shrubs and uses a deep, curved yellow bill to crack hard seeds.", // Pyrrhuloxia
 10271:"A stout-billed songbird that sings rich, robinlike phrases from leafy trees, flashing pink or yellow under its wings in flight.", // Rose-breasted Grosbeak
 10274:"A western woodland singer that cracks seeds and catches insects, the male pouring out a rolling song from leafy treetops.", // Black-headed Grosbeak
 73155:"A heavy-billed bird of brushy field edges that feeds on grass seeds and often flicks its tail sideways on a wire.", // Blue Grosbeak
 10234:"A western songbird that feeds low in weedy clearings, the turquoise-headed male often singing from the tallest twig nearby.", // Lazuli Bunting
 10227:"A small seed eater of brushy openings whose males sing paired notes from wires and treetops through the heat of the day.", // Indigo Bunting
 10228:"A secretive bunting that stays low in thorny desert brush, the male’s purple and red colors often hidden in shade.", // Varied Bunting
 10224:"A shy seed eater that slips through dense brush, the brilliantly colored male often easiest to spot when singing from an exposed perch.", // Painted Bunting
 10676:"A grassland songbird that spells out its name in a scratchy song from the tops of tall weeds and fence posts.", // Dickcissel
};
const fullProfiles={
 "123": {
  "marks": [
   [
    0,
    "Face and legs",
    "A white spot above the eye cuts into the black cap. Pair it with the very long pink legs and needle-straight bill."
   ],
   [
    1,
    "Wings",
    "From above, dark wings frame a white V running up from the rump. Females and young birds can be browner above."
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
  "marks": [
   [
    0,
    "Wings",
    "Look for a broad white wedge between black panels on each spread wing, paired with a thin, upturned bill."
   ],
   [
    1,
    "Legs and neck",
    "Long blue-gray legs trail well beyond the tail in flight. The head and neck are rusty in breeding plumage and pale gray outside it."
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
  "marks": [
   [
    0,
    "Breast",
    "Two black bands cross the breast of feathered birds. Small downy chicks can show just one band."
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
  "marks": [
   [
    0,
    "Chest and bill",
    "Look for a fine black bill and dark gray legs on a pale plover. Adults often have separate dark marks at the sides of the breast, strongest in breeding plumage."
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
  "marks": [
   [
    0,
    "Face",
    "On an adult, look for orange skin that rises above the base of the bill just in front of the eye, plus a broad orange throat patch."
   ],
   [
    1,
    "Young birds",
    "Young birds often have a pale throat and chest over browner underparts. Check for orange facial skin and a heavy head even on a pale bird."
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
  "marks": [
   [
    0,
    "Feet and bill",
    "Look for a slender dark bill and yellow feet. The feet can be duller or greenish on young birds, and pale color can run up the backs of their legs."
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
  "marks": [
   [
    0,
    "Crown",
    "On a male, a narrow scarlet patch in an otherwise plain olive crown is decisive. Females lack the patch."
   ],
   [
    1,
    "Wing",
    "Look for a broken white eye ring and a dark band just below the broad pale wing bar. These marks are useful while the crown feathers are flat."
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

// Shared identification comparisons keyed by the two checklist indices.
const pairTips={
 "441/445": "Yellow-throated has a yellow throat and upper breast. White-eyed has a white throat with yellow on the flanks. Young White-eyed Vireos can have dark eyes.",
 "447/448": "Blue-headed usually has a green back behind a blue-gray hood. Plumbeous looks much more uniformly gray from the head to the back.",
 "317/319": "Double-crested shows orange facial skin, often extending above the bill base. Brandt’s shows a buff chin patch and a blue throat pouch in breeding plumage. Compare several details on young birds.",
 "318/319": "Pelagic is slimmer with a thin bill, small head and long tail. Double-crested has a bulky neck, hooked heavy bill and orange throat skin. Breeding Pelagic can show a conspicuous white patch on each flank.",
 "573/575": "American usually has white under the tail and two distinct pale wing bars. Lesser often shows yellowish undertail coverts, a short tail and a white flash at the bases of the outer flight feathers.",
 "566/567": "Cassin’s usually has a sharper crown peak, a straighter pointed bill and finer dark marks under the tail. Purple is rounder-headed with a more patterned face in female-type plumage. Use the full combination.",
 "565/567": "House has more of an outward curve. Cassin’s often looks longer and straighter billed, and shows finer streaks toward the tail.",
 "104/105": "Male Anna’s has a broad rose-red crown and throat. Male Costa’s has long violet throat points. Female Costa’s usually has a shorter tail and cleaner white underparts. Female plumages can overlap.",
 "356/360": "Look for the pale outer-wing crescents of Red-shouldered at any age. Red-tailed often shows a dark bar across the inner leading edge of the wing and adults usually have a reddish tail.",
 "596/597": "Adult White-crowned has black-and-white crown stripes. Breeding Golden-crowned has yellow framed in black. First-winter White-crowned usually shows paired tan stripes, while Golden-crowned often has a dull yellow center and a darker upper bill.",
 "46/47": "Drake Common has a round white face spot. Drake Barrow’s has a crescent and a black shoulder spur. In females look for Barrow’s steep forehead and smaller, often yellow bill. Bill color varies with age and season.",
 "242/244": "Western usually shows pink legs, a heavy bill and a dark back. California typically has yellowish legs and both black and red near the bill tip. Immatures need a different set of clues.",
 "219/221": "Nonbreeding Forster’s often has an isolated black eye patch on a white head. Common usually has dark feathering linking the eye area to the nape. Adult Forster’s has silvery outer wings, while Common often shows a dark wedge there.",
 "444/494": "Below the lower pale wing bar, Ruby-crowned Kinglet usually has a dark band and Hutton’s usually shows olive feathers. Hutton’s has a heavier hooked bill and moves more deliberately. A hidden crown patch is common on kinglets.",
 "494/495": "Ruby-crowned has a broken eye ring, a dark band below the white wing bar and a relatively plain face. Golden-crowned has a long white eyebrow and bold dark borders to the gold crown stripe. The red patch is often hidden on male Ruby-crowned.",
 "446/447": "Blue-headed tends to have a crisper white throat against a darker cheek. Cassin’s usually shows a softer transition to the back. Dull individuals can be inseparable from a single photo.",
 "446/448": "Olive on the back and yellow-green feather edges favor Cassin’s. Even gray from head through back favors Plumbeous. Wear can erase the color on Cassin’s.",
 "442/443": "Gray Vireo often shows a longer raised tail and a thin pale eye ring that looks fairly complete. Bell’s usually has a less defined eye ring and a brighter lower wing bar. Western birds overlap in color, so listen for song.",
 "449/450": "Philadelphia usually has dark lores and shows its strongest yellow at the center of the throat or upper breast. Western Warbling-Vireo usually has paler lores and any strong yellow is toward the flanks. Wear changes the color.",
 "451/452": "Red-eyed usually has a sharply outlined cap and little yellow below. Yellow-green often shows extensive yellow on the sides and under the tail, with a softer cap border.",
 "317/318": "Pelagic has a tiny head and fine bill above a narrow neck. Brandt’s looks heavier through the head and neck. A white flank patch is especially useful for breeding Pelagic.",
 "319/320": "Neotropic usually has a proportionately longer tail, smaller bill and limited orange skin. Breeding adults can show a white V behind the pouch. Double-crested has orange rising above the bill base toward the eye and looks bulkier.",
 "565/566": "Male House usually has red concentrated on the forehead and chest with brown flank streaks. Purple often has a broader rosy wash over the head and back, with cleaner flanks. Female Purple has a stronger eyebrow and cheek border.",
 "346/347": "Cooper’s projects its head well beyond the leading edge of the wings and usually has a graduated, rounder folded tail. Sharp-shinned often looks small-headed with its wrists pushed forward and tail feathers more even in length. Spread and wear can change tail shape.",
 "164/169": "Least usually has yellowish legs and a fine-tipped bill. Western has black legs and often a longer, drooping bill. Mud and glare can disguise the legs.",
 "170/171": "Short-billed often gives a quick, soft series. Long-billed often gives a high single keek. On juveniles check the folded inner wing feathers for rusty internal markings on Short-billed and plainer dark centers on Long-billed.",
 "181/185": "Greater usually has a heavier bill longer than the head and gives three or four loud ringing notes. Lesser’s fine straight bill is around head length, and its flight call is usually one or two softer notes.",
 "33/34": "Check the outer wing in flight. Greater’s white wing stripe carries onto the outer flight feathers, while Lesser’s outer feathers are grayer. With birds at rest, Greater usually has a broader rounded head and Lesser a peak toward the back.",
 "107/108": "A solid rufous back strongly favors adult male Rufous. Green-backed males and many brown birds overlap. A crisp view of the spread tail can reveal Rufous’s notch on the second feather out from the center or Allen’s very narrow outer feathers.",
 "332/336": "American Egret is much taller with a largely yellow bill, dark legs and dark feet. Snowy has a narrow dark bill and yellow to greenish feet. Young Snowies can have pale color extending up the legs.",
 "3/4": "Snow Goose usually has a longer bill with a prominent dark grin. Ross’s has a stubby bill with a straighter boundary at the face. Gray young Snow Geese are generally darker than young Ross’s. Hybrids can fall between.",
 "8/9": "Cackling tends to have a tiny bill, a steep forehead and a short neck. Canada usually has a longer face, bill and neck. Size overlaps. Listen for higher calls from Pacific Cackling and deeper honks from Canada.",
 "526/527": "Male Western usually shows blue on the throat and chestnut lower down. Male Mountain is blue all the way down to a paler belly. Female Mountain can have a warm wash but is often slimmer and more blue-tailed than female Western.",
 "429/430": "The plumages overlap closely. Alder gives a burry three-part song and a flat pip call. Willow often gives a crisp fitz-bew and a sharper rising call. Leave silent birds unidentified when the clues overlap.",
 "399/401": "Merlin is much smaller, with a weaker cheek stripe and a tail that looks long for its body. Peregrine has longer wings and usually a bolder dark cheek stripe.",
 "400/402": "Gyrfalcon is much larger and heavier, with broad wings and a long tail. Prairie is slimmer, with a pale eyebrow and dark patches at the bases of otherwise pale underwings.",
 "401/402": "Get a clear view from below. Prairie Falcon shows a blackish patch at each wing base against pale flight feathers. Peregrine Falcon has a more evenly barred or spotted underwing. On a perched bird, Prairie usually has a paler eyebrow and a narrower dark cheek stripe.",
 "0/1": "Look at the open wing. Black-bellied has a large white wing patch. Fulvous has dark wings and a white crescent across the base of the tail. Adults also differ in coral versus slate bill color.",
 "2/3": "Adult Emperor has a dark throat against a white head, scaled blue-gray sides and orange legs. Adult dark-morph Snow Goose has a white throat, a dark grin on the bill and a less patterned body.",
 "5/6": "Both can have orange legs. Adult White-fronted usually has a pale bill, a white forehead and black patches on the belly. Tundra Bean-Goose has a mostly black bill, dark face and plain belly. Young White-fronted lack the usual white and black markings.",
 "7/8": "Brant has a small white patch on the neck as an adult and a black cheek at any age. Cackling usually has a large white chinstrap. Brant also shows a conspicuous white rear.",
 "7/9": "The cheek is dark on Brant. Canada Goose wears a broad white chinstrap, and its neck and bill usually look much longer.",
 "10/11": "Trumpeter usually has a long straight bill ridge and a broad black connection between bill and eye. Tundra has a shorter bill, often with a small yellow spot. A low nasal trumpet favors Trumpeter, while Tundra calls are higher and more lilting.",
 "10/12": "Whooper has a large wedge of yellow reaching forward on the bill. Trumpeter has an entirely dark bill as an adult, with a long straight ridge.",
 "11/12": "Whooper usually has a long wedge of yellow reaching past the nostril. Bewick’s Tundra Swan can also have a lot of yellow, usually ending in a blunter edge before the nostril. North American Tundra typically shows a small spot.",
 "13/49": "A female Wood Duck has a broad pale ring trailing behind the eye and a short duck bill. A female Hooded Merganser has a longer, narrow bill and a taller shaggy crest.",
 "14/27": "A female Baikal often shows a round pale spot at the base of the bill. Female Green-winged is smaller-billed and often has a pale stripe beside the tail. Breeding males have very different face patterns.",
 "15/16": "A male Garganey has a long white eyebrow. A male Blue-winged has a white crescent in front of the eye. On females, look for Garganey’s stronger dark eye line and second dark stripe along the cheek.",
 "15/27": "Female Garganey usually has a longer bill and a second dark stripe along the cheek. Female Green-winged has a short bill and a pale streak along the side near the tail.",
 "16/17": "The blue forewing is shared. A breeding male Blue-winged has a white face crescent, while Cinnamon is rich chestnut with a red eye. Female Cinnamon usually has a longer bill and a warmer, plainer face.",
 "17/18": "Northern Shoveler has a wide spoon-shaped bill in both sexes. Cinnamon Teal is smaller with a much less expanded bill. Both can show a powder-blue forewing.",
 "18/23": "Check the bill first. Shoveler’s widens dramatically toward the tip. Watch for a white patch on the inner wing of Shoveler and a white-bordered blue panel on Mallard.",
 "19/22": "Gadwall often shows a small white mark at the back of the folded wing. The white on a wigeon’s open upperwing lies farther forward, and a wigeon typically has a short blue-gray bill.",
 "19/23": "Female Gadwall usually shows a small white triangle in the inner wing and has a relatively small bill. Female Mallard is larger-billed and flashes a blue-violet wing panel bordered in white.",
 "21/22": "Breeding males differ in the head. Eurasian is rusty with a creamy forehead, and American has a white crown and green eye stripe. On brown birds a gray wingpit favors Eurasian and a white one favors American. Check several features for hybrids.",
 "23/24": "Male and female Mexican Ducks are brown with a darker tail and usually little white edging on the wing panel. Female Mallard often has a whitish tail and bold white wing borders. Hybrids can show a mixture.",
 "23/25": "American Black Duck is darker-bodied than a brown Mallard, with a contrasting pale head and bright white wing linings. Its violet wing panel typically lacks the Mallard’s bold white borders.",
 "28/29": "Canvasback has a long wedge-shaped face and tapered black bill. Redhead has a rounder head and shorter blue-gray bill. Breeding males also differ in pale versus medium-gray backs and red versus yellow eyes.",
 "28/30": "Canvasback has a longer, straighter wedge to the face, a dark bill and a paler back on the drake. Common Pochard has a shorter face and the drake has a pale band across a dark bill.",
 "29/30": "Adult male Redhead has a yellow eye, rounded crown and pale bill with a dark tip. Common Pochard has a red eye and a more wedge-shaped head, with a pale bill band between a dark base and tip. Brown birds require several clues.",
 "31/32": "Male Ring-necked has a peaked crown, a ring near the bill tip and a white spur at the shoulder. Male Tufted has a more rounded crown, a trailing tuft and white flanks. In flight the wing stripe is gray on Ring-necked and white on Tufted.",
 "31/34": "Ring-necked shows a pale ring near the bill tip and a sharp peak at the back of the crown. Male Lesser Scaup has a gray back. Check the open wing for Lesser’s white inner stripe and Ring-necked’s grayer stripe.",
 "32/34": "An adult drake Tufted usually has a crest and black back. Lesser Scaup has a peaked hindcrown and a gray back. Watch the wing in flight. The white stripe extends farther toward the tip on Tufted.",
 "36/37": "Adult male King has a prominent orange forehead shield and a blue-gray crown. Adult male Common has a long wedge-shaped head and contrasting white back. Female Common usually has the heavier, longer wedge to the bill.",
 "39/40": "White-winged Scoter flashes a white inner-wing patch even as a juvenile. Surf Scoter has dark wings. Adult male Surf shows white on the forehead and nape and a bold multicolored bill.",
 "39/43": "Black Scoter is rounder-headed with a smaller bill. Female Black generally has a broad pale cheek below a dark cap. Female Surf usually has separate pale patches on the face and a heavier sloping bill.",
 "40/41": "Compare adult males in side view. Stejneger’s has a high, abrupt black knob at the base of the bill. White-winged usually has a lower swelling. Both have white on the open wing, and brown birds can be very difficult.",
 "42/43": "On adult males look where the color sits. Black Scoter has a conspicuous orange-yellow swelling at the bill base. Common Scoter has more black at the base and a smaller yellow mark along the top of the bill. Females overlap strongly.",
 "44/45": "Female Bufflehead has a small oval white cheek patch on a dark head. Long-tailed has a more variable head pattern and consistently dark wings, with a white belly behind the dark breast.",
 "45/49": "Female Bufflehead shows an isolated white cheek oval and a short bill. Female Hooded Merganser has a brown crest and a long, narrow sawbill. Breeding males differ in the shape of their white head patches.",
 "48/49": "Female Smew has a clean white cheek beneath a chestnut cap. Female Hooded Merganser has a longer sawbill and a shaggy cinnamon crest. Male Smew looks mainly white with a dark eye patch.",
 "50/51": "Female Common has a white chin and a crisp line between its rusty head and pale neck. Red-breasted usually has a thinner upturned bill and a softer color boundary. Adult male Common has a white breast and Red-breasted a rusty streaked one.",
 "53/54": "Mountain Quail has long straight plumes, a chestnut throat and broad white flank bars. California Quail has a forward-curving topknot and a finely scaled belly.",
 "54/55": "Look low on the belly. California shows a scaly pattern in both sexes. Gambel’s has a plainer belly and adult males have a black belly patch and a rusty crown. Hybrids can combine the marks.",
 "57/60": "Ruffed has a broad dark band near the tail tip and bold flank bars. Sooty usually has a pale tail tip and is bulkier. In spring listen for Ruffed’s accelerating drum or Sooty’s low series of hoots.",
 "58/60": "White-tailed Ptarmigan flashes white wings and a white tail even in mottled summer plumage. Sooty Grouse is larger and has a dark tail with a narrow pale band across the tip.",
 "59/61": "Greater Sage-Grouse is larger, with a black belly and long pointed tail. Sharp-tailed has a pale belly with V-shaped marks above it and a much shorter tail with pale sides.",
 "64/65": "Least has a yellow eye and a slim dark bill. Pied-billed is bigger and browner, with a stout bill that often carries a black ring in breeding plumage.",
 "66/68": "In nonbreeding plumage look for Horned’s clean white cheek and relatively straight bill. Eared generally has a pointed crown, dusky cheek and thin upturned bill. In breeding plumage check for a chestnut neck on Horned and a black neck on Eared.",
 "66/67": "Red-necked is larger and has a heavier bill with a yellowish base. Horned has a smaller mostly dark bill and a usually cleaner white cheek in nonbreeding plumage.",
 "69/70": "Compare the eye and the bill together. Western usually has dark feathering around the eye and a greener bill with a dark ridge. Clark’s usually has white around the eye and a brighter orange-yellow bill. Western typically calls in two parts, Clark’s in one long note.",
 "71/72": "Inca is scaly over much of the body with a long, white-edged tail. Common Ground Dove is stockier with a short dark tail, a pinkish bill base and scaling concentrated near the head and breast.",
 "72/73": "Common Ground Dove has a pinkish bill base and a scaly breast. Ruddy has a darker bill and a smoother breast, with dark spots on the shoulder feathers. Both can flash rufous wings.",
 "74/75": "White-winged has a bold white strip on the folded wing and a rounded tail. Mourning has dark wing spots and a long pointed tail.",
 "74/79": "White-winged has a white stripe along the folded wing and a rounder tail. Eurasian Collared-Dove has a long squared tail and usually a black nape collar as an adult.",
 "76/80": "Band-tailed has a pale gray tail band, yellow bill and feet, and usually a white nape crescent as an adult. Rock Pigeon usually shows a pale cere, pink feet and, in typical gray birds, two dark wing bars.",
 "77/78": "Adult Spotted Dove has white spots in a black neck patch. Oriental Turtle-Dove has bars on the neck patch and bold rusty edging on the upperwing. Young birds may lack the adult neck pattern.",
 "77/79": "Adult Spotted Dove has a black neck patch dotted with white. Eurasian Collared-Dove has a thin, plain black nape bar and a squarer tail. Check the tail and wing pattern on collarless young birds.",
 "84/85": "Yellow-billed usually has a yellow lower bill, rusty flight feathers and large white undertail spots. Black-billed usually has a dark bill and small undertail spots. Young birds can overlap in bill and wing color, so use several marks.",
 "86/87": "Check the pale bar on the open wing. It sits closer to the tip on Lesser and farther in on Common. Listen for Common’s nasal flight call or Lesser’s trill when they are calling.",
 "88/91": "Common Poorwill is smaller and shorter-tailed. Its soft two-part nighttime whistle differs from the emphatic three-part song of Eastern Whip-poor-will. Brief views at dusk can be inconclusive.",
 "89/91": "Chuck-will’s-widow is larger and warmer brown. On males the tail white is mostly on the inner webs. Eastern Whip-poor-will shows broader white corners on the spread tail. A recording is usually the clearest evidence.",
 "91/92": "These whip-poor-wills overlap in appearance. Listen for the crisp, three-part Eastern song or the raspier, rolling Mexican song. A silent bird can defy identification from a brief view.",
 "93/96": "Black Swift is substantially larger with a broad tail and slower flight. Vaux’s has a tiny body and short tail with quick, shallow wingbeats.",
 "93/98": "White-throated flashes a white throat, middle of the breast and flanks when it banks. Black Swift is much more evenly dark and often shows a broad, squarer tail.",
 "95/96": "Listen as they fly. Chimney gives a dry rapid chatter. Vaux’s gives higher chips and short twittering series. Chimney averages darker and more long-winged, but lighting and viewing angle can erase those differences.",
 "100/101": "Blue-throated Mountain-gem has bold pale face stripes, broad white tail corners and a blue throat on males. Rivoli’s is slimmer, with a longer bill, a smaller tail and a green throat on males.",
 "102/103": "A male Ruby-throated has a red throat, while a male Black-chinned has a black chin above a violet band. On females, tail pumping favors Black-chinned and fine details of the outer wing feathers can help. Color in shade is unreliable.",
 "103/104": "Adult male Anna’s has rose-red on crown and throat. Male Black-chinned has a dark crown and chin with a narrow violet band. Female Anna’s is stockier and may show a small bright patch at the center of the throat.",
 "106/109": "Calliope has a shorter bill and a tail that barely clears the folded wings. Adult male Calliope has streaks of magenta on the throat. Broad-tailed has a longer, broader tail and the adult male often gives a sharp wing trill.",
 "107/109": "Broad-tailed tends to have a longer and broader tail and adult males often give a metallic wing trill. Rufous has more extensive rusty color in the tail and flanks. On females compare the entire spread tail where possible.",
 "110/111": "Both can show a pale stripe behind the eye. Xantus’s has rich buff underparts and substantial rusty color in the tail. Female Broad-billed has gray underparts and a darker tail.",
 "110/112": "Violet-crowned has clean white from the throat through the belly. Broad-billed has grayer underparts in females and a bright blue throat in adult males. Both may show red on the bill.",
 "113/114": "Adult Common Crane has a dark front to the neck and a broad white stripe down its side. Sandhill has a more uniformly gray neck and usually shows white mainly on the cheek. Young birds are harder to separate.",
 "113/338": "A crane flies with a straight extended neck and stiff wingbeats. A Great Blue Heron usually folds its neck into an S and flies with more deeply bowed wings.",
 "115/116": "Ridgway’s is bigger, with a heavier and longer bill. Virginia has a sharper gray cheek and a smaller build. Calls and a clear view of the full bird help in dense cover.",
 "116/117": "Virginia has a long reddish bill that droops a little. Sora has a short deep bill, bright yellow on adults. Juveniles are duller but the bill shapes still differ.",
 "117/121": "Sora is larger and more often ventures into the open. Yellow Rail has a very short bill, white lines on the back and a distinctive white inner-wing patch in flight.",
 "118/119": "Adult Common Gallinule has a red forehead and a yellow-tipped red bill. Coot has a mostly white bill and lobed toes. On brown young birds, look for the gallinule’s white flank stripe or the coot’s divided white undertail.",
 "118/120": "Adult Purple has a pale blue forehead shield, blue-purple body and yellow legs. Common has a red shield and a bold white flank stripe. Young Purple tends to be buff with greenish upperwings.",
 "121/122": "Yellow Rail flashes a white patch on the open inner wing and often gives a regular clicking pattern. Black Rail is smaller and darker, with fine white speckles on the back and a very different three-part call.",
 "123/124": "Stilt has a straight needle bill, very long pink legs and dark wings. Avocet has an upturned bill, blue-gray legs and a broad white wedge on each spread wing.",
 "125/126": "American Oystercatcher shows a white belly and a conspicuous white upperwing stripe. Black Oystercatcher is almost all dark with dark wings. Hybrids can show partial white, so check the belly and both wings.",
 "127/128": "Look under the wings. Black-bellied has black wingpits against white linings and shows a white wing stripe. American Golden-Plover has gray-brown linings, a darker rump and a slimmer bill.",
 "127/129": "Black-bellied has a heavier bill and jet-dark patches at the wing bases in every plumage. Pacific Golden-Plover has more evenly gray-brown wing linings and often looks warmer on the head and back.",
 "128/129": "Check the folded wing and tail. American generally shows four or more primary tips beyond the tertials and projects farther past the tail. Pacific usually shows about three and barely clears the tail. Molt, wear and age can obscure the count.",
 "131/133": "Feathered Killdeer normally have two breast bands and a long tail with a rusty rump. Semipalmated has one band and a rounder build. Downy Killdeer chicks can show a single band.",
 "132/133": "Listen first. Common Ringed gives a clear, softer, often slightly descending whistle. Semipalmated usually gives a rising, husky two-part call. Eye ring, face pattern and breast bands can overlap.",
 "133/139": "Snowy is much paler, with dark gray legs, a thin all-dark bill and isolated marks at the sides of the breast. Semipalmated usually shows orange legs and a more complete breast band.",
 "134/139": "Piping has yellow to orange legs, a short stout bill and a pale face. Snowy has dark gray legs, a slimmer dark bill and often a dark patch behind the eye.",
 "135/136": "Greater Sand-Plover usually has longer legs and a heavier, longer, more pointed bill. Siberian usually looks rounder and shorter-billed. Use several views because bill size and posture overlap.",
 "137/139": "Wilson’s has a notably thick all-black bill and usually shows a connected breast band. Snowy is smaller, with a finer bill, dark legs and isolated breast-side marks.",
 "140/166": "Upland stands taller with a longer neck and tail and more pattern on the breast and sides. Buff-breasted has a plainer buff face and breast, plus pale wing linings.",
 "141/142": "Bristle-thighed shows a plain buff rump and usually gives a clear humanlike whistle. Hudsonian Whimbrel has bars on the rump and a rippling call. Head stripes and long curved bills are shared.",
 "142/144": "Hudsonian Whimbrel has bold dark head stripes and barred rump feathers. Long-billed Curlew has a plainer crown, warmer cinnamon wings and usually a much longer bill. Young curlews can be shorter-billed.",
 "144/147": "Long-billed Curlew has a downward curve to the bill. Marbled Godwit has an upswept bill, often pinkish at the base. Both show warm cinnamon when they open the wings.",
 "145/146": "Hudsonian shows dark wing linings and a white rump above a mostly dark tail. Bar-tailed has paler or barred linings and narrower bars across the tail. Rump color alone varies among Bar-tailed populations.",
 "145/147": "Marbled is warmer cinnamon in flight, including the wing linings, and has a longer, more strongly upswept bill. Bar-tailed has pale or barred linings and a finely barred tail.",
 "146/147": "Hudsonian has a dark underwing, white upperwing stripe and a sharply contrasting white rump. Marbled is cinnamon across the wing and rump, with a larger build.",
 "148/149": "Both flash a bold white wing and back pattern. Ruddy has orange legs in normal views and warmer plumage. Black is darker and typically has duller legs. In breeding plumage Ruddy shows a strong black-and-white face and a chestnut back.",
 "149/151": "Surfbird has yellowish legs and a white-based tail ending in a dark band. Black Turnstone has a dark chest and more intricate black-and-white patches across the wing, rump and back.",
 "154/155": "Stilt Sandpiper has longer yellow-green legs and usually little wing stripe. Curlew Sandpiper has black legs and a visible pale line across the open upperwing. Both can show a white rump.",
 "155/159": "Curlew Sandpiper is usually slimmer with longer legs and shows a white rump. Dunlin has a darker band through the center of its rump and a stockier build. Summer Dunlin usually has a black belly patch.",
 "156/164": "Both have pale legs. Long-toed typically shows a distinct eyebrow, a darker forecrown and a more upright stance. Least often crouches and has a finer bill tip. Compare several close views and listen for calls.",
 "157/163": "In breeding plumage Red-necked shows rusty color on the throat. Little typically has a pale throat and rust mixed with marks on the upper breast. On young birds compare structure and the pattern of the inner wing feathers.",
 "162/165": "Both have long folded wings. In flight, White-rumped shows a broad white band across the rump and gives a high squeaky call. Baird’s has a dark center to the rump and a warmer wash across the upper breast.",
 "153/167": "Pectoral’s dense chest streaks stop sharply at the white belly. Juvenile Sharp-tailed often shows a warmer, mostly unstreaked buff breast, a rusty cap and a thin pale eye ring.",
 "164/168": "Least usually has yellowish legs, a brown cast, and a short fine bill. Semipalmated has dark legs and an often blunt bill tip. Check the leg color in clean light because mud can make it look darker.",
 "168/169": "Western usually has a tapered bill that droops at the tip. Semipalmated generally has a short, blunter bill. Breeding Western often has rusty patches and dark flank chevrons. Short-billed winter Westerns can be difficult.",
 "172/175": "Jack is smaller and shorter-billed, with a plain dark center to the crown and broad golden stripes down the back. Wilson’s has a pale center stripe on the crown and a very long bill.",
 "174/175": "Common typically shows paler underwing coverts and more white along the trailing edge of the inner wing. Wilson’s is more heavily barred below the wing with a narrower white edge. Photograph the spread wings and tail.",
 "177/178": "Spotted usually teeters and shows a white wedge ahead of the folded wing. Solitary looks longer-legged with a round white eye ring and barred outer tail feathers. Adult Spotted shows belly spots in breeding plumage.",
 "178/186": "Wood has a bold eyebrow behind the eye and a bright white rump in flight. Solitary has a more complete eye ring, a dark central rump and conspicuously barred white tail sides.",
 "179/180": "Listen for one or two separated rising whistles from Gray-tailed or a fast piping series from Wandering. Gray-tailed often has a longer eyebrow and paler flanks. The plumages overlap.",
 "182/185": "Willet is stockier, with blue-gray legs and bold black-and-white wings. Greater Yellowlegs has yellow legs and mostly plain upperwings, with a more slender bill.",
 "184/185": "Greenshank has dull greenish legs and a white wedge extending up the back in flight. Greater Yellowlegs has vivid yellow legs and the pale rump patch stays lower.",
 "184/187": "Marsh Sandpiper is smaller and more delicate, with a straight needle-like bill. Greenshank’s bill is heavier and usually slightly upturned. Both can show a white wedge up the back.",
 "188/189": "Wilson’s is longer-legged and longer-billed, with plain wings and a white rump in flight. Red-necked shows a thin white wing stripe, short dark legs and usually a darker patch behind the eye in nonbreeding plumage.",
 "189/190": "Red has a thicker, broader bill and a more uniform pale gray back in nonbreeding plumage. Red-necked has a needle bill and a dark back broken by pale streaks. Breeding Red is rusty below and Red-necked mostly white below.",
 "191/192": "South Polar looks blockier, with broader wings, a shorter tail and conspicuous white flashes on both surfaces of the outer wing. Pomarine is more pointed-winged and breeding adults can show twisted spoons beyond the tail.",
 "192/193": "Pomarine is barrel-bodied with a deeper bill and rounded twists to the central tail feathers on breeding adults. Parasitic is slimmer and fast-winged, and breeding adults have pointed central feathers. Use combinations on young birds.",
 "193/194": "Long-tailed is lighter and often has a short stout bill and only two obvious white outer primary shafts. Parasitic has a longer-looking bill and usually a more extensive white wing flash. Adult tail streamers differ, but young birds lack them.",
 "195/196": "Common Murre has a longer, finer bill and usually more flank markings. In winter it has white cheeks crossed by a dark line behind the eye. Thick-billed has a shorter, deeper bill, often with a pale gape stripe, and more black on the winter face.",
 "198/199": "In nonbreeding plumage compare the nape. Marbled often has a pale collar wrapping onto the sides of the neck. Long-billed usually has a dark nape and shows little of that collar. Bill length overlaps in field views.",
 "199/200": "Kittlitz’s usually has a shorter bill and more white around the eye in nonbreeding plumage. Its outer tail feathers are white. Marbled usually keeps more of the dark cap around the eye and has a darker tail.",
 "201/202": "Scripps’s normally has dark feathering around the eye and gives a series of peeps. Guadalupe shows more white in front of and often above the eye and gives a rattling call. Check more than one angle.",
 "201/203": "Craveri’s usually has dusky wing linings, a dark spur at the side of the chest and a rattling call. Scripps’s has whiter lining and usually gives a series of peeps. Shadows can make a single wing view deceptive.",
 "205/206": "Cassin’s is mostly gray with a small dark bill and in adults a pale eye. Parakeet has a bright white belly and a short upturned bill, especially colorful on breeding birds.",
 "205/207": "Least is very small with a pale shoulder stripe and a tiny bill. Cassin’s is stockier, with plainer gray upperparts and a pale iris in adults. Size is easiest to judge alongside other birds.",
 "206/208": "Parakeet has a clean white belly and an upturned almost round bill. Crested is darker throughout and breeding adults wear a forward-curling crest. Both can have orange bills and fine white head plumes.",
 "209/211": "Rhinoceros has a shallower bill and usually a visibly paler belly. Tufted Puffin has a very deep bill and orange feet, with the blond tufts obvious on breeding adults. Young puffins may have pale bellies.",
 "210/211": "Adult Horned has bright white underparts and a tiny dark horn above the eye in breeding plumage. Adult Tufted is dark below and grows long pale head tufts. Compare bill shape as well when the head ornaments are missing.",
 "212/213": "Bridled has a white brow extending behind the eye and a pale collar between the cap and brownish back. Sooty’s forehead patch stops near the eye, and its back is blacker. Check the head pattern in even light.",
 "214/219": "Least is much smaller and adult birds in breeding plumage show a white forehead and mostly yellow bill. Common is longer-tailed, with an unbroken black cap and a red bill with a dark tip in breeding plumage.",
 "215/216": "Gull-billed has a thick black bill and shorter shallow-forked tail. Caspian is bigger with a heavy red bill and dark outer feathers under the wings.",
 "216/222": "Caspian has a thick red bill and a dark patch at the outer underwing. Royal has a thinner orange bill, much whiter wing linings and a more forked tail.",
 "217/218": "Breeding Black Tern has gray wings and pale underwing linings. White-winged reverses that contrast with a pale upperwing, white tail and black linings. In nonbreeding plumage Black often shows a dark shoulder-side patch.",
 "219/220": "Arctic has shorter legs and bill, and its translucent outer underwing ends in a thin black edge. Common often shows a broader dark wedge in the outer wing. Breeding bill color helps, though some Common Terns have little black at the tip.",
 "222/224": "Royal is larger with a heavier, straighter orange bill. Elegant has a slender drooping bill and longer shaggy crest, and usually retains more dark around the eye outside breeding plumage.",
 "223/224": "An adult Sandwich has a slender black bill with a small yellow tip. Elegant has a mostly orange, often downcurved bill. Bill color can be less clear on young birds.",
 "227/228": "Adult Black-legged has a longer bill, a paler gray back and generally dark legs. Adult Red-legged has a short bill, darker gray upperparts and red legs. Compare the wing linings if the legs are hidden.",
 "226/230": "Both show large pale wing triangles. Swallow-tailed is long-bodied with an unusually deep fork in the tail and large eyes. Sabine’s is smaller with a shallower tail notch and a tiny bill.",
 "231/232": "Both flash white in the outer upperwing. Adult Bonaparte’s has a fine black bill and much paler outer underwings. Black-headed is larger with a heavier reddish bill as an adult and dark feathers under the outer wing.",
 "231/233": "Adult Little Gull has rounded wings with dark linings and a white trailing edge. Bonaparte’s has paler linings and a white wedge on the outer upperwing. Young Little Gulls lack the adult dark linings, so check wing shape and pattern together.",
 "233/234": "Ross’s has a wedge-shaped tail and lighter wing linings. Adult Little Gull has a rounded tail and dark underwings with a pale trailing edge. Pink suffusion is variable and can be hard to see.",
 "235/236": "Franklin’s is smaller with a shorter bill and bold white eye crescents. An adult usually shows a white band between the gray wing and black tip. Laughing looks longer-winged with a longer bill and more uninterrupted black on the outer wing.",
 "240/241": "Adult Short-billed usually has a dark eye, a small bill with little dark marking, and a grayer back. Ring-billed is longer-billed with a bold black ring and a paler eye. Confirm with structure on young birds.",
 "241/244": "Adult Ring-billed has a pale eye, a complete black bill ring and a paler back. Adult California has a dark eye, a darker gray mantle and usually red and black near the bill tip.",
 "242/243": "Adult Yellow-footed usually has bright yellow legs, a longer neck and a particularly heavy bill. Western typically has pink legs, though yellowish Westerns occur. Use age and structure with leg color.",
 "242/248": "Adult Slaty-backed usually has a pale eye, winter head streaks and a row of white spots near the black wingtip. Western tends to have a heavier drooping bill and lacks the full row. Look at a spread wing.",
 "242/249": "Adult Western has black outer flight feathers contrasting with dark gray upperparts. Glaucous-winged usually has gray tips close to the back color. Hybrids can bridge the extremes.",
 "245/246": "In flight, Iceland usually looks smaller-billed and rounder-headed. A dark-winged Thayer’s can look blackish above but tends to show pale inner webs below. American Herring often has a stronger dark outer-wing contrast.",
 "246/250": "Glaucous is bulkier with a deep bill. Young Glaucous often has a sharply divided pink-and-black bill. Iceland usually has more slender proportions, with the wingtips projecting well past the tail.",
 "247/251": "Adult Great Black-backed is huge and broad-winged with pink legs. Lesser Black-backed has a slimmer build, longer-looking wings and yellow legs as an adult. Compare equal ages when possible.",
 "249/250": "Adult Glaucous has white wingtips, while Glaucous-winged usually has gray tips close to the back color. A sharp pink-and-black bill on a very pale and heavy juvenile supports Glaucous.",
 "253/254": "White-tailed has a diagonal black bar across the upperwing and generally a yellowish adult bill. Red-billed has an extensively barred back and a red bill as an adult. Their long adult tail streamers are white.",
 "254/255": "Red-billed adults show black barring across the back and white tail streamers. Red-tailed adults look almost plain white above with red streamers. Check wing and back pattern if the streamers are missing.",
 "256/258": "Red-throated has an especially slim upward-pointed bill and more white on the winter face. Pacific usually holds a straight bill level and has a dark face around the eye with a crisp dark-to-white neck boundary.",
 "257/258": "At rest, Arctic usually shows a white patch coming high onto the rear flank. On Pacific the flank usually stays dark above the waterline, though a rolling bird can expose white briefly. Check relaxed posture.",
 "259/260": "Yellow-billed has an ivory bill with a straight top and rising lower edge, often appearing tilted up. Common can have a pale bill in winter, but it usually stays darker along the upper ridge toward the tip.",
 "266/269": "Adult Short-tailed has a largely white back, a yellowish nape and a massive pink bill. Laysan keeps a dark back and has a dark eye smudge and smaller bill. Young Short-tailed starts mainly brown.",
 "267/269": "A brown Short-tailed shows a massive bright pink bill. A Black-footed has a darker bill, often surrounded by pale feathers. Body color alone can overlap.",
 "270/273": "Wilson’s has a short, squarer tail, projecting feet and a broad white band wrapping onto the rump sides. Leach’s has a deeper fork and more bounding flight. The pale rump can show a darker middle.",
 "273/274": "Townsend’s tends to be smaller and shorter-winged. The white-rumped form can show more extensive white than northern Leach’s, while dark-rumped birds overlap. Get several views of structure and the full rump.",
 "274/275": "Townsend’s can have an extensively white or dark rump. Ainley’s generally shows a white rump patch curved around a dusky center. White-rumped birds can overlap, so use multiple photographs and treat date and place as supporting information.",
 "276/279": "Ashy is smaller with shallow wingbeats and often shows a pale cast on the rump sides and wing linings. Black has longer wings and slower, deeper strokes. Compare several passes in the same light.",
 "277/278": "Band-rumped usually has a clean transverse white band and a squarish tail. Wedge-rumped usually has a larger white patch tapering onto the center of the tail base. Check both the tail shape and where the white ends.",
 "276/281": "Least is very small and nearly square-tailed with deep strokes. Ashy is longer-winged with a forked tail and typically a shallower, flutterier flight.",
 "286/287": "Mottled has a gray belly patch and a heavy diagonal bar across the pale underwing. Hawaiian has a white belly, a darker hood and a mostly pale underwing with a dark bar near its front edge.",
 "286/288": "Mottled is larger and shows a dark belly patch and broad diagonal underwing bars. Cook’s is smaller with white underparts, much paler wing linings and a gray upperwing pattern.",
 "288/289": "Stejneger’s usually has a darker, better-defined cap and a dark tail tip. Cook’s generally looks paler-headed with more pale on the sides of the tail. Use several well-lit views of the upperparts.",
 "290/291": "Jouanin’s is bulkier through the head and bill and has broader wings. Bulwer’s looks slimmer, with a notably long tapered tail and often a more visible pale upperwing bar. Size without a reference can be deceptive.",
 "292/293": "Both can look uniformly dark. White-chinned usually has a mostly pale bill, with any pale chin patch a bonus. Parkinson’s has an obvious dark mark at the end of the bill and usually a dark chin.",
 "294/295": "Streaked has a pale streaked head, a slender bill and a dark wrist patch under the wing. Cory’s has a heavier yellowish bill and a more uniform brown-gray head.",
 "296/297": "Buller’s has a bold dark M across gray wings and back and crisp white underparts. Wedge-tailed can also have a white belly and a long pointed tail, but its upperparts lack that strong M.",
 "297/300": "Buller’s has a strong upperwing M, mostly clean white below and a wedge-shaped tail. Great has a dark cap, a whitish band above the tail, and usually a dusky belly patch.",
 "298/299": "Short-tailed tends to have a rounder head, shorter bill and more evenly smoky underwing. Sooty generally has a longer face and stronger silver underwing flashes. Brightness alone overlaps.",
 "299/302": "Flesh-footed has a pinkish black-tipped bill, dark wing linings and heavier structure. Sooty has a dark bill and often flashes silver under the wing.",
 "301/302": "Both have a pale pinkish dark-tipped bill. Pink-footed has a largely white belly and pale areas beneath the wing. Flesh-footed is brown below with much darker wing linings.",
 "303/305": "Manx has a crisp dark-and-white face and white feathers under the tail. Black-vented has a more gradual brown-and-white face boundary and a dark vent.",
 "308/309": "Adult female Magnificent has a dark throat above a white breast. Female Great generally has a paler throat. Adult males are very similar and immature head color changes with age, so document several views.",
 "310/311": "An adult Nazca usually shows a warmer pink, orange or reddish bill. Adult Masked usually has a yellow or greenish-yellow bill. The black-and-white wings are similar. Document bill color in neutral light and use caution with young birds.",
 "310/315": "Adult Gannet has black concentrated at the wingtip and a pale head with a golden wash. Adult Masked has a black tail and black along most of the trailing wing. Patchy young birds need a close look at bill and wing pattern.",
 "312/313": "Blue-footed shows a pale lower back or rump and streaked pale head on many adults. Cocos usually has a solid brown back and a sharp line between the dark chest and white belly. Adult blue feet are helpful where visible.",
 "313/314": "Cocos generally has a dark chest and white belly with a dark back and tail. Red-footed varies widely in body color, but adults have red feet and often show a pale tail or different underwing pattern.",
 "316/319": "Anhinga has a pointed bill without an obvious hook, a long tail and silvery markings on the upperwing. Double-crested has a hooked bill and a shorter tail, often with orange facial skin.",
 "322/323": "In good light an adult White-faced usually shows a red iris and reddish facial skin, with a white feather border in breeding plumage. Glossy has a dark iris and pale lines along dark facial skin. Many young birds cannot be separated with confidence.",
 "327/328": "Least is tiny and has a big buff patch on the open upperwing. American is larger and more heavily streaked, with dark flight feathers. Listen for Least’s soft coos or American’s booming calls from cover.",
 "328/334": "American Bittern has a long neck, a dark whisker mark and plain dark flight feathers. A young Black-crowned Night Heron is stockier and shows large pale spots on the upperwings.",
 "329/332": "For white birds, check the bill shape, feet and hunting posture together. Young Little Blue has a thicker pale-based bill, dull greenish feet and often stalks with its neck extended. Snowy has a finer darker bill and often feeds with the neck more tightly coiled. Young Snowies can also have greenish legs.",
 "329/330": "Tricolored has a white belly and white wing linings at all ages. Adult Little Blue is slate-colored below. Young Little Blue starts white and often has a thicker pale-based bill than Tricolored.",
 "332/337": "Cattle-Egret has a thicker neck, shorter legs and a short stout bill. Snowy has a slimmer dark bill and longer legs, with yellow or greenish feet. Young Cattle-Egrets can have dark bills.",
 "333/334": "Yellow-crowned is longer-legged and heavier-billed, with a thinner neck. Young birds have finer pale spots and a usually darker bill. Young Black-crowned are stockier and tend to have larger pale spots and a paler lower bill.",
 "339/341": "Condor has exceptionally broad wings and a short tail. Adults show white along the front of the wing linings. Turkey Vulture has pale flight feathers along the trailing edge, raised wings and a rocking glide.",
 "340/341": "Black Vulture has a short square tail, pale patches at the outer tips and fast wingbeats with level glides. Turkey Vulture has a longer tail and pale flight feathers along the trailing edge, with a rocking V-shaped glide.",
 "341/359": "Both can rock on raised wings. Zone-tailed has barred flight feathers, a feathered head and a conspicuous pale tail band on adults. Turkey Vulture has a bare head and an essentially plain tail.",
 "345/350": "Golden has a smaller head and bill, a golden nape and a longer tail. Young Golden can show neat white panels at the wing and tail bases. Young Bald tends to show more irregular white in the wing linings and on the body.",
 "347/348": "American Goshawk has broader wings, a heavier build and a conspicuous pale eyebrow in adults. Juveniles are often coarsely streaked farther down the body. Cooper’s is more slender and young birds usually show finer breast streaks.",
 "353/359": "Adult Common Black Hawk has very broad wings, a short tail with a broad central white band and more yellow at the bill base. Zone-tailed has a longer tail, narrower wings and distinctly barred paler flight feathers.",
 "356/357": "Red-shouldered shows a translucent crescent near each wingtip at all ages. Broad-winged generally has a more even pale underwing bordered in dark and adults show a broad pale tail band.",
 "358/360": "Swainson’s usually has long tapered wings, with darker flight feathers behind pale linings on light birds. Red-tailed has a stockier build and often a dark inner leading-edge bar. Adults usually show a red tail.",
 "360/362": "Light Ferruginous usually has clean white underparts, a long gape and often rusty leg feathers. Red-tailed usually shows a dark bar along the inner leading edge of the wing. Check structure and pale outer-wing panels on darker birds.",
 "361/362": "Light Rough-legged usually shows dark wrist patches and a dark band near the tip of a pale tail. Light Ferruginous often shows rusty feathering on the legs and a paler tail with less of a terminal band. Both have feathered legs.",
 "364/365": "Flammulated has dark eyes, a tiny build and often a low single hoot. Western Screech-Owl is larger with yellow eyes and a song that accelerates into a bouncing series.",
 "371/372": "Look at the belly. Spotted usually has round pale spots against dark brown. Barred shows vertical dark belly streaks below its crossbarred chest. Hybrids can show a mixture.",
 "374/375": "Short-eared has dark eye patches in a pale face and a cleaner belly, with streaking mostly higher on the chest. Long-eared often has warmer facial discs and streaks extending farther down the belly. Hidden tufts can make both look round-headed.",
 "388/391": "Check a side view of the bill. Downy has a very short slender bill and usually shows dark marks on the white outer tail. Hairy has a stout bill near head length and usually plain white outer tail feathers.",
 "383/385": "Male Williamson’s has a black back and bold white shoulder patch and the female has a brown head with zebra bars. Red-naped has a striped head and spotted dark back in both sexes and adults usually show a red nape.",
 "384/385": "Adult Red-naped often shows red on the nape and a break in the black throat border. Yellow-bellied usually has a broader continuous dark border and more white mottling on the back. Some Red-naped show little nape red.",
 "385/386": "Red-breasted usually shows extensive red on the head and chest. Red-naped usually retains conspicuous dark and white stripes around smaller areas of red. Hybrids and some southern Red-breasted can look intermediate.",
 "389/390": "Nuttall’s usually has a black upper back above the barring and narrower pale face stripes. Ladder-backed is barred farther up the back and often has more white on the face. Check a side and back view together.",
 "393/394": "Gilded combines a cinnamon crown, gray cheeks and yellow wing linings. Most local Northern Flickers show red wing linings and a less cinnamon crown. Yellow-shafted Northern and intergrades require checking the full head pattern and tail.",
 "397/398": "American Kestrel shows two dark vertical lines on the side of the face and adult males have blue-gray wings. Eurasian usually shows only the forward cheek stripe, warm spotted upperwings and gray tail on adult males.",
 "398/399": "Kestrel has two strong dark facial bars and a rusty back or tail. Merlin has a weaker face stripe, heavier streaking below and a dark, banded tail. In flight Merlin often looks more powerful and compact.",
 "404/405": "Adult Red-masked usually has a more continuous red face and more red at the bend and under edge of the wing. Mitred often has irregular patches of red around the eyes. Age, mixed flocks and captive ancestry can complicate either mark.",
 "407/408": "Red-crowned usually has a broader bright red cap. Lilac-crowned has a narrower maroon forehead and more lavender over the head and nape. A young Red-crowned can show much less red.",
 "410/411": "Dusky-capped is smaller and darker-headed with less rust in the tail, and often gives a long mournful whistle. Ash-throated has a paler belly and more rusty tail feathers, with flatter two-part calls.",
 "411/412": "Adult Ash-throated often has dark curving across the tips of its rusty outer tail feathers. Nutting’s often has rust carried nearer the tips. Age and wear complicate the tail, and the rising whistle of Nutting’s is stronger evidence.",
 "411/414": "Brown-crested is bulkier with a much deeper bill and usually yellower belly. Ash-throated is paler, with a smaller bill. Their calls are especially helpful when the tail is hidden.",
 "413/414": "Great Crested typically has darker gray on the breast, brighter yellow below and bolder pale edging on the folded inner wing feathers. Brown-crested is often paler with a deeper bill. Listen for their distinct calls.",
 "416/417": "These kingbirds overlap closely in structure and plumage. Tropical usually gives a rapid, wiry twitter. Couch’s gives more separated, nasal notes and a slower varied dawn song. Record more than one call if possible.",
 "416/420": "Tropical usually has a longer bill, yellow reaching higher onto the chest and a brownish notched tail. Western has a smaller bill and white edges on a darker tail.",
 "418/420": "Cassin’s has a more obvious white chin against a dark gray chest, with pale tips to the tail when fresh. Western has a paler chest and white edges along the outside of the black tail.",
 "421/423": "Eastern has a white band across the end of a squared tail. Fork-tailed has a long dark forked tail even when the streamers are short, and usually a paler back contrasting with the black cap.",
 "422/423": "Scissor-tailed has a pale head, pale outer tail markings and salmon wing linings or flanks. Fork-tailed has a black cap, white flanks and dark elongated tail feathers. Young birds may have much shorter streamers.",
 "424/426": "Olive-sided has a large head, heavier bill and short tail, with a dark vest around a bright white center. Western Wood-Pewee is slimmer and its breast is less contrasting. Their songs are very different.",
 "426/427": "Western’s song is a rough, burry whistle. Eastern’s has clearer slurred whistles, often phrased pee-a-wee. The amount of orange below the bill overlaps, and a silent bird may be unidentifiable.",
 "428/435": "Both can show a yellow throat. Western often has a more tapered eye ring behind the eye. Yellow-bellied usually shows a rounder ring and a different burry song. The regional calls of Western also vary.",
 "431/432": "Least usually has a bold complete eye ring, short primary projection and a short broad-based bill. Hammond’s has longer folded wingtips and a smaller, narrower bill. A call or song can confirm the comparison.",
 "432/434": "Hammond’s has a smaller, darker lower bill and longer projection of the folded wingtips. Dusky tends to show a longer tail and shorter-looking wings. Use voice when posture makes proportions unclear.",
 "433/434": "Gray often slowly dips its tail down first, then returns it upward. Dusky tends to flick upward more quickly. Gray also usually has a longer bill with a pale lower base and a dark tip.",
 "437/438": "Black has a dark throat and breast sharply set off from the white belly. Eastern has a pale throat and lacks that strong dark bib. Both can dip the tail and young birds can show wing edging.",
 "438/439": "Say’s has a warm peach belly and a blackish tail contrasting with the back. Eastern has a paler belly and a dark head that contrasts more strongly with its back.",
 "439/440": "Female and young Vermilion often show a darker face stripe and breast streaks above the colored lower belly. Say’s has a plainer gray-brown chest and typically a more evenly warm belly. Adult male Vermilion is bright red.",
 "453/455": "Brown Shrike has a brown tail and wings close in color to the back. Young Northern can look brown but usually has darker wings, some white at the bases of the outer flight feathers and a longer hooked bill.",
 "454/455": "Loggerhead usually has a broad mask that crosses the bill base, and a short heavy bill. Northern has a longer hook, often more white immediately above the mask and fine barring below. Young birds can make any one mark ambiguous.",
 "458/459": "Steller’s has a dark head and crest and predominantly blue underparts. Blue Jay has a white face and belly, black necklace, and prominent white marks on the wings and tail.",
 "461/462": "California usually shows a stout hooked bill, whiter throat and a stronger blue necklace. Woodhouse’s tends to have a straighter bill and grayer underparts with a weaker necklace. Check several marks near the range boundary.",
 "464/465": "Yellow-billed has yellow on the bill and bare skin below the eye. Black-billed has a dark bill. Use good light because the body and wing pattern are very similar.",
 "466/467": "Common Raven has a heavier bill, shaggy throat and a longer wedge-shaped tail in a glide. American Crow has a slimmer bill, a fan-shaped spread tail and a familiar caw. A partly closed crow tail can look pointed.",
 "469/470": "Mountain usually has a white eyebrow interrupting the cap. Black-capped has a solid black cap, warmer flanks and often more pale wing edging. The songs and the rest of the face help in poor views.",
 "472/473": "The plain crest and gray body overlap. Juniper averages cooler gray and often gives lower, quicker phrases. Oak tends to look browner and gives more strongly whistled phrases. Use location, habitat and voice together.",
 "477/478": "Bank has a sharply defined breast band and a smaller brown body. Young Tree Swallow can show a dusky smudge across the chest, but the boundary is usually less crisp and the back and rump look more uniform.",
 "477/480": "Bank has a sharply defined dark band below a clean white throat. Rough-winged usually has a diffusely smoky throat and upper chest, with a paler lower belly.",
 "478/479": "Violet-green usually shows white wrapping onto both sides of the rump. Adult Tree has the dark cheek continuing to the eye and a solid dark rump. On young birds the rump pattern is often more useful than the face.",
 "483/484": "Cliff typically has a dark throat and a pale forehead. Cave has pale buff cheeks and throat, with a chestnut forehead under a dark cap. Forehead color varies in Cliff and young birds can overlap, so look at the whole face.",
 "486/487": "Wood Warbler typically has a broad yellow eyebrow, yellow throat and a clean white lower belly. Willow varies from pale to yellow below with a softer transition and a more subtle face pattern. Record calls if possible.",
 "488/490": "Dusky usually has warmer brown plumage, plain wings and a sharper hard contact call. Arctic-type birds tend to have a more substantial bill, longer primary projection and a pale wing bar. Take several views of a worn or molting bird.",
 "489/490": "Yellow-browed has two strong pale wing bars, a persistent eyebrow and smaller, rounder proportions. Arctic-type birds usually look longer-winged, with a more substantial bill and one clearer wing bar. Listen for calls.",
 "496/497": "Look under the tail. Bohemian shows rusty undertail coverts, prominent white in the wing and a gray belly. Cedar has pale undertail coverts, relatively plain wings and often a warm yellow belly. Both can have red wax tips.",
 "497/498": "Cedar Waxwing has a black face mask and a conspicuous yellow tail tip. Phainopepla lacks that tail band, and adult males flash large white wing patches in flight.",
 "499/500": "White-breasted has a larger bill and a broad clean white face. Pygmy is smaller with a shorter bill and a brownish cap reaching the eye; a pale patch may show on the back of the head.",
 "499/501": "Red-breasted has a dark stripe through the eye beneath a white eyebrow, and usually a rusty wash below. White-breasted has a plain white face and a longer bill. Face pattern is useful on very pale birds.",
 "503/504": "Viewed from below, Blue-gray usually shows broad white along the outer tail. Black-tailed shows a mostly dark underside with smaller white edges or tips. A male Black-tailed can have a full black cap in breeding plumage.",
 "504/505": "California generally looks darker below and shows less white in the tail. Its mewing call helps where both species could occur. Lighting, season and tail wear can obscure the visual differences.",
 "506/507": "Canyon has a white bib against a deep rusty belly and often gives a descending string of whistles. Rock is much paler and shows a buff tail band and rusty rump. Both have narrow curved bills.",
 "508/514": "Bewick’s has a bold white eyebrow, longer tail and white corners when it fans the tail. Northern House has a plainer face and a more compact build.",
 "510/511": "Use voice first. Pacific usually gives higher, sharper doubled calls and more mechanical trills. Winter gives lower hard notes and a more musical song. Plumage overlap makes quiet birds difficult.",
 "512/513": "Western Marsh-Wren has a bold pale eyebrow, a plainer dark cap and a long bill. Sedge shows a streaked crown, buff flanks and a smaller bill. A recording is useful when the face is hidden.",
 "516/518": "Adult Curve-billed usually has a longer, deeper curve to the bill, an orange eye and diffuse rounded spots. Bendire’s has a shorter bill with a paler lower base and often sharp triangular spots. Young Curve-billed can approach Bendire’s proportions.",
 "519/521": "California has a warmer buff belly and less contrast below the tail. Crissal usually has a sharply defined chestnut crissum against grayer underparts. Both have long curved bills and can be difficult to see in brush.",
 "520/521": "LeConte’s is pale sandy with a strongly contrasting dark tail and a light buff area beneath it. Crissal is darker and grayer with rich chestnut undertail feathers.",
 "522/523": "Sage Thrasher has a short bill, a strongly streaked breast and narrow wing bars. Mockingbird has large white wing patches and more extensive white outer tail feathers. Young Mockingbirds can show breast streaks.",
 "529/530": "Veery often has warm cinnamon upperparts and faint spots mostly high on the breast. Gray-cheeked typically has grayer cheeks, darker flanks and stronger spots. Color varies, so use the whole bird and voice.",
 "530/531": "Swainson’s usually has broad buff spectacles joining the eye ring to the lores, often with buff on the chest. Gray-cheeked has a cooler plain face with a weaker or broken eye ring and more dusky flanks.",
 "531/532": "Swainson’s typically shows broad buff spectacles and a tail similar in color to the back. Hermit has a narrow white eye ring and a more contrasting rusty tail. Coastal Swainson’s can look quite warm overall.",
 "532/533": "Wood Thrush is bulkier with a warmer head and large round dark spots extending down the breast and sides. Hermit often has smaller spots and a distinctly rusty tail contrasting with the back.",
 "534/537": "Eyebrowed Thrush usually has a strong white eyebrow, rust concentrated along the sides and a broad white belly. American Robin typically has white eye arcs and more continuous orange across the breast. Some pale robins can show a faint eyebrow.",
 "536/537": "Rufous-backed has a rusty mantle and less white around the eye. American Robin usually has a gray or brown-gray mantle with more obvious white eye arcs. Check the back in even light.",
 "537/538": "Varied Thrush has an orange eyebrow, orange wing bars and a contrasting band across the chest. American Robin has white eye arcs and a plainer orange breast. The band is softer on female Varied.",
 "540/541": "Bluethroat flashes rusty bases to the sides of the tail, even without the male’s blue throat. Siberian Rubythroat has a plainer brown tail and adult males show a scarlet throat bordered by white and dark lines.",
 "550/551": "Check a side view of the head. Citrine often has pale lores and an eyebrow that wraps around the rear of a dark cheek. In Eastern Yellow the pale border generally breaks behind the cheek. Voice and wing pattern help on young birds.",
 "550/552": "Gray Wagtail has a longer tail, a grayer back and bright yellow around the vent or on the rump. Eastern Yellow usually has shorter-looking tail proportions and more olive above. Plumage and posture vary.",
 "554/557": "Olive-backed Pipit usually shows a pale spot above a dark patch at the rear of the cheek and often has a more patterned back. American’s cheek usually looks plainer. Listen for calls as well as checking the face.",
 "555/557": "Red-throated often has bold pale back stripes and dark streaks on the rump and flanks, even with no red on the throat. American is usually plainer above. A recording of Red-throated’s long thin call helps.",
 "556/557": "Siberian often has a colder, whiter belly, bold wing bars and heavier dark flank streaks. American is often buffier with more diffuse marks. Some birds overlap, so record the flight call and photograph the full pattern.",
 "557/558": "Sprague’s has a plain wide-eyed face, boldly streaked back and finer breast marks. American usually looks less sharply striped above and frequently pumps its tail while walking.",
 "560/562": "Evening has a much larger pale bill, a shorter tail and a conspicuous black-and-white wing pattern. Pine has a stubby dark bill, a long tail and two narrower wing bars.",
 "563/564": "Adult Black Rosy-Finch has a blackish breast and back, with a sharply contrasting gray hindcrown. Gray-crowned has a warmer brown body. Drab winter birds should be compared in the same light.",
 "570/571": "Both crossbills show crossed bill tips. White-winged normally has two bold white wing bars and white tips on the inner wing feathers. Red usually has plain wings, though some have faint bars.",
 "572/575": "Siskin has a long fine bill, streaked underparts and yellow flashes in the wing and tail. American Goldfinch has a shorter conical bill, white under the tail and much plainer underparts.",
 "573/574": "Lawrence’s looks grayer with a conspicuous yellow panel across the wing. Lesser typically has more olive or yellow in the body, a white flash at the bases of the outer flight feathers and yellowish undertail coverts.",
 "576/577": "Chestnut-collared shows a dark central triangle in a largely white spread tail. Lapland has narrower white tail sides and often a rusty panel in the folded wing with heavier flank streaks.",
 "577/579": "From above, Chestnut-collared shows a dark triangle in the middle of a mostly white tail. Thick-billed shows a dark band across the tip and a much heavier bill.",
 "581/582": "Little has a small pointed bill, a pale eye ring and often a rusty cheek bounded by darker stripes. Rustic often shows a pale spot at the back of the cheek, a pinker bill and rusty rather than dark brown flank streaks.",
 "584/605": "Adult Grasshopper has a mostly unmarked buff breast and a short pointed tail. Baird’s has a band of fine dark breast streaks and an ocher crown stripe. Young Grasshopper can show streaks, so check the face and tail too.",
 "584/606": "Grasshopper usually has a flat head, a very short tail and a plain buff breast as an adult. Savannah has a more striped face and usually heavier breast and flank streaks. Both can show yellow near the bill.",
 "585/586": "Adult Black-throated has a black bib and simple black-and-white face stripes. Lark has a chestnut cheek patch in a more intricate head pattern and usually a dark central breast spot. Both have white tail corners.",
 "588/589": "Chipping typically has dark feathers between the eye and bill and a gray rump. Clay-colored has pale lores, a sharply outlined cheek, a gray nape and a browner rump. These are useful when the caps are dull.",
 "589/592": "Clay-colored usually has a sharper dark cheek border and a more contrasting gray nape and pale crown stripe. Brewer’s looks softer-faced. Clay-colored sings a few evenly pitched buzzes, while Brewer’s has a longer varied series.",
 "588/591": "Field usually has a pink bill, pale eye ring and a relatively plain face. Chipping has a stronger dark line through the eye and typically a gray rump. Breeding crown color can be rusty on both.",
 "590/592": "Black-chinned has a pink bill and plain gray head and breast. Breeding males show black around the bill and chin. Brewer’s has a browner, more finely striped head and a paler breast.",
 "593/607": "Fox is usually bigger-billed with bold triangular spots that can merge across the chest. Song often has a more striped face and longer-looking rounded tail. Fox colors range from red-gray to very dark brown.",
 "588/594": "American Tree has a dark upper bill and yellowish lower bill, two pale wing bars and often a small chest spot. Chipping usually shows a darker stripe through the eye and a plainer chest.",
 "590/595": "Junco flashes white outer tail feathers. Black-chinned has a long dark tail with little white, a streaked brown back and a pink bill. Both can have a plain gray head outside breeding plumage.",
 "596/599": "White-throated usually has a defined white throat and a yellow spot ahead of the eye. White-crowned has a plainer throat and a more uniform gray face. Compare young or tan-striped birds in good light.",
 "600/601": "Bell’s generally has a stronger dark whisker and plainer back. Sagebrush usually has a weaker whisker and clearer back streaks. Interior Bell’s can overlap, so use several views and, where available, voice.",
 "602/606": "Vesper flashes white outer tail feathers and often shows a distinct pale eye ring. Savannah has a shorter notched tail and often yellow near the bill. Vesper’s rusty shoulder patch can be hidden.",
 "603/604": "LeConte’s usually has a white central crown stripe and a lilac-gray nape streaked with chestnut. Nelson’s generally has a grayer crown stripe and a plainer nape. Compare those areas as well as the orange face.",
 "606/607": "Savannah has a shorter notched tail and often yellow on the lores. Song usually has a longer rounded tail, a stronger whisker and coarser breast streaks. Yellow can be faint on coastal Savannah.",
 "607/608": "Lincoln’s has fine sharp streaks on a buff breast band, often with buff along the lower cheek. Song usually has coarser streaks and a heavier whisker. A single chest spot is shared.",
 "608/609": "Lincoln’s has a buff breast band with fine streaks. Swamp usually has plainer gray below and rufous wing feathers, even when its cap is dull. Listen for the simpler trill of a singing Swamp Sparrow.",
 "610/611": "Abert’s has dark feathers around the base of a pale bill. California has a plainer face, often with rusty throat feathers. Both can show warm color beneath the tail.",
 "618/619": "Chihuahuan generally has a paler back and more white in the tail. Eastern is usually darker-backed with less white on the spread tail. Both have pale cheeks beside the throat. Record the song because plumage can overlap.",
 "619/620": "In breeding plumage, look for yellow extending into Western’s lower cheek and a whiter malar area on Eastern. Western’s song ends in a flowing gurgle. Eastern usually gives clearer, slurred whistles with fewer notes.",
 "618/620": "Chihuahuan generally has a whitish lower cheek and more white in the tail. Western often has yellow extending onto the lower cheek in breeding plumage, and a richer gurgling song. Record several phrases if possible.",
 "621/622": "Female Hooded usually has a longer tail and a longer, more downcurved bill than female Orchard. Adult male Hooded has a bright crown and yellow-orange underparts. Adult male Orchard has a black hood and deep chestnut below.",
 "624/625": "An adult male Bullock’s has an orange cheek and eyebrow divided by a black eye line. Adult male Baltimore has a solid black head. Female Baltimore averages warmer below, while female Bullock’s often shows a paler grayish belly. Hybrids and young birds can be difficult.",
 "627/628": "Male Tricolored usually shows deep red bordered below by white. Red-winged usually has a yellowish lower edge, but some California birds lack it and occasional birds show pale edging. Female Tricolored averages darker and less conspicuously striped. Listen for voice.",
 "629/630": "Adult Bronzed has a red eye, a larger bill and a bulky neck. Brown-headed has a short triangular bill, darker eye and, on adult males, a distinctly brown head. Immatures can be harder to separate.",
 "630/632": "Female Brown-headed has a short, thick triangular bill and a compact shape. Female Brewer’s has a longer, finer bill and longer tail. Male Brewer’s usually has a pale eye and purple gloss; male Brown-headed has a brown head.",
 "631/632": "Adult female Rusty has a pale eye, whereas female Brewer’s usually has a dark eye. Fall Rusty often shows pale brows and rusty feather margins. In spring compare the bill, overall gloss and voice.",
 "633/634": "Great-tailed males have a much longer tail and a heavier bill. Female Great-tailed usually has a warmer, paler throat and body than female Common. Tail shape is most useful when the feathers are fully grown.",
 "637/638": "Louisiana usually shows a broad white eyebrow that widens behind the eye, a heavier bill and a mostly clean throat. Northern has a narrower eyebrow, often throat spots and a finer bill. Both can look quite white below.",
 "639/640": "Golden-winged shows a yellow panel on a gray wing and a broad dark face and throat pattern on males. Blue-winged has a yellow body, a thin dark eye line and two pale wing bars. Hybrids can combine these features.",
 "502/641": "Black-and-white is striped black and white on the head and back. Brown Creeper has mottled brown upperparts, a longer curved bill and a stiff tail that props it against the trunk.",
 "642/662": "Prothonotary has a large bill, plain gray wings and white under the tail. Yellow Warbler generally has yellow edging on the wings and yellow patches in the spread tail. Females of either can be duller.",
 "643/644": "Tennessee usually shows a straighter pale eyebrow and pale or white undertail coverts. Orange-crowned often has broken pale eye arcs, more colored undertail coverts and faint breast streaks. Western Orange-crowned can be strikingly bright.",
 "645/647": "Lucy’s has a rusty rump and generally gray-white underparts. Virginia’s normally has a yellow rump and undertail and a stronger white eye ring. The crown patch can be hidden on either.",
 "646/647": "Nashville has a more olive back and brighter yellow throat. Virginia’s is grayer, with a whitish throat and yellow concentrated on the breast, rump and undertail. Both have a complete eye ring.",
 "648/649": "Connecticut usually has a complete bold white eye ring, long wings and long undertail coverts, and often walks. MacGillivray’s usually shows two eye arcs and a longer exposed tail. Check behavior and proportions as well as the ring.",
 "648/650": "Connecticut tends to have a heavier body, bold complete eye ring and short-looking tail with long undertail coverts. It often walks. Mourning usually hops and has weaker eye markings, but young birds sometimes show a near-complete ring.",
 "649/650": "MacGillivray’s usually shows stronger upper and lower eye arcs and more tail projecting beyond the undertail coverts. Young Mourning can show eye arcs too. A pale whitish throat favors female or immature MacGillivray’s; many young Mourning show yellow there.",
 "652/653": "Male Hooded has black all around an open yellow face. Male Common Yellowthroat has a black mask across the face with a pale upper border. In dull birds, white outer-tail patches favor Hooded.",
 "654/680": "Adult Painted Whitestart shows large white wing patches, white outer tail feathers and a red belly. American Redstart has yellow or orange concentrated in the wings, sides and bases of the tail feathers. Young Painted can lack the red belly.",
 "657/658": "Northern usually shows broken white arcs around the eye and a whiter lower belly. Tropical generally has a dark face without obvious white arcs and more yellow on the lower belly. Breast colors vary with age and sex.",
 "659/668": "Magnolia often has yellow across the belly and a broad band of white across the middle of the tail when viewed from below. Yellow-rumped usually has a whiter belly and distinct yellow flank patches. Both may show yellow on the rump.",
 "660/664": "In fall, Bay-breasted often has buff undertail coverts, dusky feet and a relatively plain breast. Blackpoll usually shows a white undertail, yellow-orange toes and finer dark streaks on the upper breast. Young birds can overlap.",
 "662/678": "Yellow Warbler is usually larger-billed and shows yellow on the inner webs of the tail feathers. Wilson’s is smaller, with a thin bill and plain wings. A black cap marks many male Wilson’s but is variable in other birds.",
 "666/670": "Both often pump the tail. Palm usually has a straighter pale eyebrow, warmer brown upperparts and bright yellow undertail coverts. Prairie usually has a greener back and dark curves around the cheek with clearer yellow on the face.",
 "667/668": "Pine has a heavier bill and often a yellow or buff breast, two pale bars and less contrast across the back. Yellow-rumped has a bright yellow rump and usually sharper flank patches. Look from above for the rump.",
 "669/671": "Grace’s usually has a shorter bill and yellow around the front and lower edge of the eye. Yellow-throated has a longer bill and a broad white neck stripe. Both show a yellow throat, gray back and dark flank streaks.",
 "672/673": "Black-throated Gray has a black-and-white face with a small yellow spot in front of the eye. Townsend’s has much more yellow around the cheek and usually an olive back. Females can show weaker throat patterns.",
 "673/674": "Townsend’s usually has a defined dark cheek, an olive-streaked back and heavier flank streaking. Hermit mostly has a plain yellow face in adults, a grayer back and nearly plain lower sides. Hybrids can combine the marks.",
 "673/676": "Townsend’s usually shows a sharply outlined dark cheek, more yellow on the upper breast and a more streaked back. Black-throated Green usually has a softer olive cheek and more yellow around the vent.",
 "675/676": "Adult male Golden-cheeked has a black back and a strong dark line through its otherwise bright yellow face. Black-throated Green has an olive back and usually a softer face pattern. Dull plumages overlap in individual marks.",
 "653/677": "Canada shows a pale eye ring, plain blue-gray upperparts and often a dark necklace. Hooded has a brighter yellow face, olive back and conspicuous white tail corners. Young Canada can show little of the necklace.",
 "680/681": "Painted has large white panels on the open upperwings and usually a brighter red belly. Slate-throated keeps the wings plain dark and concentrates white at the outer tail corners. Young Painted can lack red.",
 "682/683": "Hepatic has a dark bill, dusky cheek and grayish flanks. Summer usually has a paler heavier bill and more uniform color on the cheek and back. These distinctions apply to both sexes.",
 "683/684": "Male Scarlet keeps black wings and tail even as it molts out of red body plumage. Male Summer is more uniformly red and females usually have a larger pale bill and less contrast between wings and body.",
 "684/685": "Western usually has two obvious pale wing bars, even on many dull birds. Scarlet has plainer dark wings and a different body-to-wing contrast. Young Scarlet can show faint wing bars.",
 "686/687": "Cardinal has a deep triangular reddish adult bill and a fuller crest. Pyrrhuloxia has a sharply curved yellowish bill and a narrower crest. Young cardinals can have a dark bill, so compare shape too.",
 "688/689": "Female Rose-breasted usually has a more evenly pale bill and coarse streaks across a white breast. Female Black-headed often has a darker upper bill and buffier breast with finer streaks toward the sides. Male wing linings are pink in Rose-breasted and yellow in Black-headed.",
 "690/691": "Blue Grosbeak has a deep heavy bill and usually two warm brown wing bars. Lazuli is smaller-billed, with paler wing bars and an adult male’s cinnamon chest and white belly.",
 "690/692": "Blue Grosbeak has a massive bill and rusty wing bars. Indigo is smaller-billed with plainer wings and usually fainter bars. Both males can look partly brown when molting.",
 "691/692": "Breeding male Lazuli has a cinnamon breast, white belly and two pale wing bars. Male Indigo is blue below. Female Lazuli usually shows clearer bars and a plainer buff chest. Hybrids and dull birds can overlap.",
 "692/693": "Adult male Varied is wine-colored and blue with red at the back of the head. Adult male Indigo is more evenly blue. Female Varied is usually plain below with a more curved bill ridge. Female Indigo often has faint breast streaks.",
 "261/262": "Adult White-capped has a white crown and a pale gray bill with a yellow tip. Adult Chatham has a dark gray head and throat and a much yellower bill. Both can show a dark thumbprint at the underwing base.",
 "261/263": "Adult White-capped usually has a whiter cap and pale bill sides with yellow near the tip. Salvin’s usually has a grayer head with a yellow upper ridge and a dark mark on the lower bill tip. Seek good light and views of the bill.",
 "262/263": "Adult Chatham usually has a darker hood and a much brighter yellow bill. Salvin’s has more gray on the bill sides with yellow mostly along the ridge and tip. Immature birds are harder than adults.",
 "191/284": "Kermadec has a short squared tail and pale shafts in the outer wing above. South Polar Skua also flashes white in the wing but is heavier-headed and typically has more direct, powerful flight. Use the whole shape and both wing surfaces.",
 "303/304": "In a bank, Newell’s often shows a bright white patch climbing behind each wing, a longer tail and dark in the undertail coverts. Manx usually has a shorter-looking tail and plainer white feathers below the tail.",
 "585/600": "Adult Black-throated usually has a black bib in a bold striped face. Bell’s has a pale throat bordered by dark whiskers and often a small center breast spot. Young Black-throated lacks the bib, so check the white tail corners."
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
 121:[2,'White wing patch'],
 126:[2,'Plumage','The combination of a heavy red-orange bill and a wholly dark body with no white wing stripe separates it from American Oystercatcher.'],
 127:[2,'Dark wingpits'],
 182:[2,'Open wings','Look for a striking white band across the black outer wing of an otherwise plain gray shorebird with a heavy, straight bill.'],
 209:[1,'Breeding adult','Look for a pale horn sticking up from the base of the orange bill, with two white plumes on each side of the head.'],
 225:[1,'Bill','The long lower half of the red-and-black bill projects well beyond the upper half in adults.'],
 325:[2,'In flight','A huge pouched bill and white body with contrasting black flight feathers identify this pelican.'],
 342:[2,'In flight','On a white-bellied raptor, check for angled wings with black wrist patches and a dark eye stripe across a white head.'],
 343:[2,'Adult','Black shoulder patches and a long white tail stand out on a pale gray raptor with red eyes.'],
 350:[1,'Adult','A pure white head and tail frame a dark eagle with a massive yellow bill. Young birds lack this pattern.'],
 356:[2,'Wingtip crescents'],
 377:[1,'Head & bill','Look for a shaggy blue-gray crest, a large straight bill and a broad blue breast band under a white collar.'],
 381:[1,'Adult face','The combination of a red cap, creamy forehead, black mask and very pale eye is distinctive.'],
 395:[1,'Head & bill','Look for a tall swept-back red crest, bold white stripes down the neck and a massive bill on a black woodpecker.'],
 402:[2,'Dark wingpits'],
 465:[1,'Bill and eye','On a black-and-white magpie, the bright yellow bill and yellow bare skin around the eye are decisive.'],
 470:[1,'Face','A white eyebrow cuts across the black cap of this gray-backed chickadee.'],
 482:[2,'Adult tail','A glossy blue swallow with a rusty throat and two needle-like streamers extending from a deeply forked tail.'],
 597:[1,'Breeding adult','A gold crown between broad black stripes contrasts with a plain gray face. Young birds have a much duller crown.'],
 616:[1,'Adult male','A yellow head and breast, dark mask and white wing flashes stand out against the otherwise black body.'],
 668:[2,'Rump and sides','On a streaked warbler, look for a bright yellow rump together with yellow patches at the sides of the breast.'],
 685:[2,'Breeding male','A yellow body, red-orange face and black wings with a yellow upper bar and a white lower bar identify the male.']
};
