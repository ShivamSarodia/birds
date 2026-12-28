# Component ordinals in panel order, sorted by vertical center. Entries with '-' use photos.
picks = {}


def row(start, choices):
    for j, c in enumerate(choices.split()):
        picks[start + j] = int(c) if c != "-" else None


row(0, "3 4 4 4 5 4 0 13 2 0")
row(10, "6 6 1 6 2 6 6 6 6 6")
row(20, "2 5 6 6 - 4 6 6 6 6")
row(30, "2 6 6 6 6 6 6 6 6 8")
row(40, "8 - - 8 6 6 6 6 3 6")
row(50, "6 6 6 2 3 3 1 5 2 4")
row(60, "4 3 6 2 5 4 4 4 4 4")
row(70, "4 2 3 3 3 5 3 3 2 3")
row(80, "6 6 1 4 3 2 6 5 3 -")
row(90, "3 - 4 6 - 5 3 - 3 -")
row(100, "3 3 2 3 3 2 3 3 3 3")
row(110, "3 - 3 3 - 3 3 3 6 5")
row(120, "6 3 3 4 5 3 4 2 5 5")
row(130, "1 4 1 4 4 5 - 4 3 4")
row(140, "5 3 5 - 3 4 5 4 4 4")
row(150, "4 3 4 5 5 5 1 1 2 6")
row(160, "12 - 4 1 4 4 3 4 4 4")
row(170, "5 3 2 3 2 5 1 6 4 1")
row(180, "3 4 4 3 1 4 1 - 5 7")
row(190, "5 6 7 9 8 5 3 7 5 4")
row(200, "4 4 6 3 3 5 6 6 6 6")
row(210, "6 6 - - 4 4 4 5 - 8")
row(220, "8 8 4 0 4 5 - 6 6 6")
row(230, "6 7 6 6 6 8 8 - 3 8")
row(240, "6 8 8 7 7 7 8 7 6 7")
row(250, "6 6 - - 5 6 5 4 4 4")
row(260, "4 - - - - - 2 2 - 4")
row(270, "1 3 - 2 - - 1 - - 1")
row(280, "- 0 7 - - 0 2 4 3 -")
row(290, "- - - - 0 - - 2 3 4")
row(300, "0 2 2 3 - 3 5 - 7 -")
row(310, "5 - 5 6 5")
row(315, "- - 5 5 7")
row(320, "6 5 0 5 5 4 6 4 2 6")
row(330, "5 7 4 5 5 4 3 6 3 8")
row(340, "5 6 8 7 - 6 5 5 6 10")
row(350, "12 - 8 7 9 7 7 13 14 10")
row(360, "18 15 14 4 4 3 0 3 5 2")
row(370, "4 4 3 2 4 3 2 3 - 5")
row(380, "5 3 4 5 4 3 4 2 7 4")
row(390, "4 4 3 3 2 4 8 3 8 9")
row(400, "10 7 7 2 3 3 0 3 0 -")
row(410, "2 2 1 2 2 3 3 3 3 3")
row(420, "4 4 3 3 3 3 3 0 4 3")
row(430, "3 3 3 3 3 3 3 3 3 3")
row(440, "6 2 2 2 3 2 2 2 2 3")
row(450, "3 3 3 5 7 5 6 5 3 3")
row(460, "2 1 6 4 4 1 5 7 3 3")
row(470, "3 3 2 2 3 7 - 4 6 6")
row(480, "6 8 7 7 6 3 - - 2 2")
row(490, "2 2 4 - 4 3 4 4 5 6")
row(500, "3 3 2 4 5 4 3 2 3 5")
row(510, "3 2 3 2 4 3 5 3 3 3")
row(520, "3 4 3 4 16 4 3 3 3 3")
row(530, "3 3 3 3 2 - 3 8 3 -")
row(540, "5 - 3 - - 1 5 3 5 6")
row(550, "3 - - 6 -")
row(555, "3 - 1 3 3")
row(560, "7 1 8 5 2 5 6 5 0 6")
row(570, "6 6 5 5 5 6 5 5 5 5")
row(580, "7 3 3 3 4 4 4 6 5 4")
row(590, "3 4 4 3 4 6 6 3 4 5")
row(600, "4 4 4 4 4 4 6 8 3 4")
row(610, "5 3 4 3 2 3 5 5 - 3")
row(620, "3 6 6 6 6 6 5 9 5 5")
row(630, "5 4 3 4 5 3 2 2 3 1")
row(640, "1 4 2 4 3 4 4 4 4 4")
row(650, "4 3 6 4 6 3 4 4 - 4")
row(660, "4 6 9 4 4 6 4 1 4 4")
row(670, "1 4 3 3 3 - 3 4 3 3")
row(680, "4 2 5 2 7 6 6 3 6 6")
row(690, "7 5 6 5 6 3")
picks[62] = 7
skip = {
    5: [6, 8, 9],
    6: [1],
    8: [5, 10, 12, 14, 15, 16],
    12: [0],
    21: [6, 7],
    23: [7, 9, 10, 11, 12],
    62: [8],
    64: [4],
    68: [5],
    70: [2],
    121: [4],
    127: [8],
    132: [0],
    133: [5, 6],
    135: [6],
    142: [0, 3],
    155: [3],
    159: [4],
    178: [5],
    181: [5],
    189: [6],
    191: [7],
    202: [3, 4],
    240: [8, 9],
    245: [9, 10],
    270: [6, 7],
    297: [3],
    301: [3],
    308: [3, 13],
    313: [0, 1, 2, 3, 4, 5],
    379: [0],
    382: [3],
    392: [4, 5],
    395: [1, 5],
    457: [3],
    461: [2, 3, 4, 5, 6],
    462: [0, 1],
    485: [5],
    492: [3],
    494: [2],
    511: [1],
    513: [3, 5, 6],
    519: [4],
    521: [3],
    525: [6],
}
picks.update({9: 6, 98: 2, 113: 4, 195: 4, 388: 5, 391: 6, 512: 2, 623: 5, 621: 6})
skip.update({27: [12], 189: [4, 6], 372: [4], 512: [3], 580: [9]})
# Explicit labels for ambiguous or overlapping callouts, keyed to the original artwork.
labels = {
    0: {4: ""},
    7: {13: "Adult"},
    9: {5: "", 6: ""},
    11: {5: "1st summer (Dec-Jul)", 6: "Adult"},
    23: {1: "Adult ♀", 2: "Adult ♂", 3: "Adult ♀", 9: "Adult ♀"},
    27: {4: "Juvenile (Aug-Sep)", 5: "Adult ♀"},
    63: {2: "Adult ♂", 3: "Adult ♀"},
    81: {6: "Adult"},
    98: {1: "Adult"},
    113: {3: "Juvenile"},
    118: {4: "Juvenile (Jul-Feb)", 5: "Adult nonbreeding (Sep-Feb)", 6: "Adult breeding (Feb-Sep)"},
    121: {2: "Juvenile (Aug-Feb)", 3: "Adult breeding (Mar-Aug)"},
    131: {0: "Adult", 1: "Adult"},
    139: {0: "Juvenile (Jul-Oct)", 1: "Juvenile (Jul-Oct)"},
    160: {4: "Juvenile (Jul-Oct)", 5: "Adult nonbreeding (Sep-Apr)"},
    173: {1: ""},
    195: {4: "Adult breeding (Oct-Aug)"},
    202: {6: "Adult"},
    220: {5: "Worn juvenile (Aug-Dec)", 6: "1st year"},
    236: {1: ""},
    245: {4: "1st summer (Apr-Aug)"},
    313: {6: "Adult ♂"},
    323: {4: "Adult nonbreeding (Sep-Feb)"},
    329: {5: "1st spring (Apr-Jun)", 6: "Adult"},
    372: {2: "Fledgling (May-Sep)", 3: "Adult"},
    398: {4: "", 6: ""},
    424: {4: ""},
    447: {2: "1st fall (Aug-Mar)"},
    472: {2: "Adult", 3: "Juvenile"},
    473: {2: "Adult", 3: "Juvenile"},
    484: {5: "Juvenile (Jun-Dec)"},
    485: {1: "Adult ♂"},
    498: {4: "Adult ♀"},
    504: {3: "Adult ♂ nonbreeding (Aug-Jan)"},
    514: {2: "Rufous juvenile (May-Aug)"},
    515: {2: "Adult"},
    516: {3: "Juvenile (Mar-Aug)"},
    553: {5: "Adult ♀ nonbreeding (Aug-Mar)"},
    557: {3: "", 4: "Darker adult nonbreeding (Aug-Mar)", 5: "Darker adult breeding (Mar-Jul)"},
    567: {4: "Adult ♀ / 1st year ♂", 5: "Adult ♂"},
    571: {5: "Adult ♀", 6: "Adult ♂"},
    595: {29: "Red-backed adult"},
    629: {4: "Adult ♀", 5: "Adult ♂"},
    630: {4: "Adult ♀", 5: "Adult ♂"},
    639: {1: "Adult ♂"},
    653: {4: "Adult ♂"},
    686: {7: "Adult ♂ Eastern"},
    691: {4: "Adult ♀", 5: "1st spring ♂ (Mar-Jul)"},
    692: {5: "1st spring ♂ (Mar-Jul)", 6: "Adult ♂ breeding (Apr-Sep)"},
    694: {4: "1st fall ♂ (Aug-Oct)", 5: "Adult ♀"},
    695: {0: "1st winter ♀", 2: "1st winter ♀ (Aug-Mar)"},
}
caps = {
    (0, 4): ["White wing coverts", "Pink bill"],
    (9, 6): ["Small bill", "Pale breast"],
    (11, 5): ["Whiter than Trumpeter", "Grayish head and neck"],
    (11, 6): [],
    (131, 1): ["Flight leisurely, buoyant", "Long wings with broad wingstripe", "Long tail, orange rump"],
    (131, 3): ["Two dark bands unique", "Pinkish legs", "Long tail"],
    (139, 1): ["White edges"],
    (139, 4): ["Black side patches", "Female slightly drabber"],
    (160, 5): ["Paler gray"],
    (173, 1): ["Male performs aerial display in twilight with extended twittering of wings"],
    (313, 6): ["Adult males of eastern Pacific population have very pale, frosty gray head"],
    (447, 2): ["Gray head", "Green back", "Strong contrast", "Bright greenish"],
    (448, 2): ["Gray overall", "Faint yellow wash", "Gray edges on secondaries"],
    (485, 1): ["Juvenile similar but dark-eyed"],
    (504, 3): ["Mostly black undertail"],
    (595, 29): ["Bicolored bill"],
    (692, 6): ["Bright blue, darker on head", "Adult male nonbreeding similar (Sep–Apr)"],
}
separate = {
    57: ("Gray adult", "Rufous adult", ["Dark neck ruff"], ["Crested", "Dark tail band", "Dark bars"]),
    113: ("Summer adult (May-Aug)", "Winter adult (Sep-Apr)", [], []),
    171: (
        "Adult nonbreeding (Sep-Apr)",
        "Adult breeding (Apr-Aug)",
        [],
        [
            "Dark, barred flanks unlike other sandpipers",
            "Rufous neck streaked dark (plain rufous when worn)",
            "Entirely rufous belly",
        ],
    ),
    382: (
        "Adult ♀",
        "Adult ♂",
        ["All-brown head"],
        ["Red crown", "Brown nape", "Barred rump", "Barred central tail feathers"],
    ),
    383: ("Juvenile ♀ (Jul-Aug)", "Adult ♀", ["Brown head"], ["Black breast", "Finely barred overall"]),
    385: (
        "Adult ♀",
        "Adult ♂",
        ["Nape usually red, sometimes white"],
        ["Extensive red with incomplete black border", "White markings in two rows"],
    ),
    388: ("Adult ♀ Eastern", "Adult ♂ Eastern", [], ["Conspicuous tuft", "Small bill", "Dark bars"]),
    391: (
        "Adult ♀ Eastern",
        "Adult ♂ Eastern",
        [],
        ["Inconspicuous tuft", "Long bill", "All-white outer tail feathers"],
    ),
    512: (
        "Juvenile (May-Aug)",
        "Adult Western",
        ["Brown crown, obvious supercilium"],
        ["Tail usually raised high over back", "Reddish rump and scapulars", "Whitish"],
    ),
    623: (
        "Adult ♀",
        "Adult ♂",
        ["Streaked", "Dark orange malar"],
        ["Reddish", "Orange with distinct streaks", "Extensive white on wings"],
    ),
    655: (
        "Adult ♀ breeding (Mar-Aug)",
        "Adult ♂ breeding (Mar-Aug)",
        [],
        ["Yellow neck", "Rufous auriculars", "White greater coverts", "Black streaks converge on throat"],
    ),
}
skip[514] = [5]
labels[231] = {4: "Juvenile", 6: "Adult nonbreeding (Aug-Apr)"}
labels[273] = {5: "Adult", 7: "Adult Chapman's"}
labels[462] = {2: "Adult", 3: "Adult", 4: "Adult"}
caps[623, 4] = [
    "Dark-tipped lower mandible",
    "Faint streaks",
    "Brightest on malar",
    "Fairly uniform yellowish",
]
labels[15] = {4: "Juvenile (Aug-Nov)"}
caps[15, 4] = ["White edges", "Warm reddish", "Gray legs"]
labels[75] = {3: "Juvenile (any month, mainly Feb-Nov)"}
caps[75, 3] = ["Patterned face", "Faintly spotted breast"]
labels[76] = {2: "Juvenile (any month, mainly Jun-Nov)"}
caps[76, 2] = ["Yellow bill", "Uniform pale brownish-gray"]
labels[207] = {5: "Adult nonbreeding (Oct-Apr)"}
caps[207, 4] = ["Blackish above with white scapular stripe", "White throat", "Bright white below"]
caps[207, 5] = ["Extensive white on foreneck", "White flanks"]
caps[207, 6] = ["Dark bill with reddish tip", "Dark-speckled with well-defined white throat"]
caps[211, 4] = ["Large bill", "All-dark"]
caps[394, 2] = ["Brighter cinnamon forehead", "All-brown crown and nape"]
for i, j in [(565, 4), (566, 5), (566, 8)]:
    labels.setdefault(i, {})[j] = "Adult ♀ / 1st year ♂"
repairs = {
    "whitish anks": "whitish flanks",
    "scaly attern": "scaly pattern",
    "Scrippsss": "Scripps’s",
    "whit undertal": "white undertail",
    "wh primary": "white primary",
    "orbital rin": "orbital ring",
    "onall pirmaries": "on all primaries",
    "mostl white": "mostly white",
    "great istance": "great distance",
    "sslate-gray": "slate-gray",
    "Sslate-gray": "slate-gray",
    "albinc": "albino",
    "rominent hite": "prominent white",
    "black-streake": "black-streaked",
    "with omplete": "with complete",
    "black reast": "black breast",
    "redon head": "red on head",
    "bluis nape": "bluish nape",
    "sho primary": "short primary",
    "sOar, CTOWS": "soar, crows",
    "destinct": "distinct",
    "tetial": "tertial",
    "ciulmen": "culmen",
    "ingy brown": "dingy brown",
    "usuall all-dark": "usually all-dark",
    "simil species": "similar species",
    "emon-yellow": "lemon-yellow",
    "white flan 5": "white flanks",
    "cove rts": "coverts",
    "weak carpal -.... bar": "weak carpal bar",
    "...... barred": "barred",
    ", ointed": ", pointed",
    "uupperwing": "upperwing",
}
repairs.update({"ointed bill": "pointed bill", "pale rayish": "pale grayish"})
