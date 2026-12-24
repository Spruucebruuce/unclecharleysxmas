// Public data. Song matches are from fingerprints; not all checked by ear.
window.INTRO = [
 "Uncle Charley was a passionate music lover, a lifelong carpenter, and a jokester who was unashamedly himself... and the world was better for it. Walk in the door and he'd make you feel like the party'd been waiting on you all night. These CDs? They feel like that party.",
 "If you knew him, he probably handed you one of these. Maybe two. He'd pick the songs, burn the discs, scribble a note, and hand ’em out to the people he loved. That’s you, by the way. Jazz, bluegrass, blues, a comedy bit or three, love songs “both good and bad (I know of no medium).” Nothing matches. Everything belongs. Nobody's on the naughty list when Charley's playin' DJ Santa!",
 "Somewhere in all that burning and scribbling, he got a little of his soul onto every one of these discs. Now it's here for all of us to share, from here on out. So this one's for you too. Hit Press Play and he'll shuffle every album for ya... or pick a year and go CD by CD like a respectable person. Turn it up, say a cheers, pour one out for Charley. Then pour one for yourself. He'd want that."
];
window.GOAT = "unclecharley"; // GoatCounter site code; empty = no counting
// One color set per album; gold and lights stay the same everywhere.
window.THEMES = {"home": {"pine": "#12352b", "pine2": "#1b4538", "deep": "#0b211b", "mat": "#0d2a22", "berry": "#b3263a"}, "1": {"pine": "#16264b", "pine2": "#1d3263", "deep": "#0e182f", "mat": "#101c37", "berry": "#b3263a"}, "2": {"pine": "#491318", "pine2": "#611a20", "deep": "#2c0c0e", "mat": "#340e11", "berry": "#b0521c"}, "3": {"pine": "#433514", "pine2": "#5b481a", "deep": "#281f0b", "mat": "#2f250e", "berry": "#b3263a"}, "4": {"pine": "#3f183c", "pine2": "#552051", "deep": "#250e23", "mat": "#2c112a", "berry": "#c2185b"}, "5": {"pine": "#62320e", "pine2": "#7d4012", "deep": "#3e2009", "mat": "#47250a", "berry": "#e8a33a"}, "6": {"pine": "#323715", "pine2": "#464e1d", "deep": "#1b1e0b", "mat": "#21250e", "berry": "#c8502a"}, "100": {"pine": "#701a3f", "pine2": "#88204d", "deep": "#53132f", "mat": "#5b1533", "berry": "#ffb3c8"}, "7": {"pine": "#12383f", "pine2": "#194d57", "deep": "#0a1f24", "mat": "#0d262b", "berry": "#d0452c"}, "8": {"pine": "#1f4f73", "pine2": "#2a6690", "deep": "#12324a", "mat": "#163b57", "berry": "#c62f38"}};
window.MESSAGE_URL = "https://script.google.com/macros/s/AKfycby0cuN7WvfB-zAb_heNeDB3S11SzXD1eVvmgOvYWggtxFU6bMBSrAdg40SmNCCyKnVf/exec"; // Apps Script web app address
window.ALBUMS = [
 {
  "id": "A01-CD1",
  "album": 1,
  "disc": 1,
  "cover": "A01.webp",
  "sleeve": "A01-sleeve.webp",
  "artOk": true,
  "albumTitle": "Another Charley's Christmas",
  "title": "Another Charley's Christmas, Front",
  "year": "2003",
  "spotify": "https://open.spotify.com/playlist/6Msumfg8hWrzwOI4TMKfny",
  "youtube": "https://www.youtube.com/playlist?list=PLOM1927Smv2c",
  "photo": "",
  "tracks": [
   {
    "n": 1,
    "title": "Feliz Navidad",
    "artist": "Asleep at the Wheel feat. Tish Hinojosa and Ray Benson",
    "sec": 243,
    "yt": "tBzH-J0x95s",
    "frames": 18240
   },
   {
    "n": 2,
    "title": "Xmas in Jail",
    "artist": "Asleep at the Wheel",
    "sec": 158,
    "yt": "KpAteIqeT40",
    "frames": 11866
   },
   {
    "n": 3,
    "title": "Rock in My Shoe",
    "artist": "Tim O'Brien",
    "sec": 175,
    "yt": "1UjjcnXD4tA",
    "frames": 13095
   },
   {
    "n": 4,
    "title": "Let the Sun Fall Down",
    "artist": "Kim Richey",
    "sec": 248,
    "yt": "L0UTuUav3-g",
    "frames": 18571
   },
   {
    "n": 5,
    "title": "Kelly Joe's Shoes",
    "artist": "Tim O'Brien",
    "sec": 212,
    "yt": "mssTuf4EMkc",
    "frames": 15923
   },
   {
    "n": 6,
    "title": "Restless Spirit Wandering",
    "artist": "Tim O'Brien",
    "sec": 302,
    "yt": "U_Zt5GhULWk",
    "frames": 22680
   },
   {
    "n": 7,
    "title": "White Trash Christmas",
    "artist": "Bob Rivers",
    "sec": 169,
    "yt": "YJXJmDwryeE",
    "frames": 12646
   },
   {
    "n": 8,
    "title": "Is You Is or Is You Ain't My Baby",
    "artist": "Louis Jordan and His Tympany Five",
    "sec": 163,
    "yt": "GBW0ZEvFCos",
    "frames": 12245
   },
   {
    "n": 9,
    "title": "Santa Bring My Baby Back (To Me)",
    "artist": "Ranch Romance",
    "sec": 146,
    "yt": "jgCJBfbplVA",
    "frames": 10960
   },
   {
    "n": 10,
    "title": "Melancholy Moon (Not)",
    "artist": "Tim O'Brien",
    "sec": 233,
    "yt": "b9epvUFFrNo",
    "frames": 17453
   },
   {
    "n": 11,
    "title": "Mad Mission",
    "artist": "Patty Griffin",
    "sec": 163,
    "yt": "FSnXfsUjiN0",
    "frames": 12225
   },
   {
    "n": 12,
    "title": "Christmas in New Orleans",
    "artist": "Louis Armstrong & The Benny Carter Orchestra",
    "sec": 172,
    "yt": "vWw9AEe0i38",
    "frames": 12939
   },
   {
    "n": 13,
    "title": "Wondering Where the Lions Are",
    "artist": "Bruce Cockburn",
    "sec": 224,
    "yt": "v6dClMP_yBI",
    "frames": 16777
   },
   {
    "n": 14,
    "title": "Follow",
    "artist": "Jerry Jeff Walker",
    "sec": 408,
    "yt": "yD9YbdPlV7Q",
    "frames": 30594
   },
   {
    "n": 15,
    "title": "Me and Mrs. Claus",
    "artist": "Bob Rivers",
    "sec": 141,
    "yt": "2sliTQq5PBY",
    "frames": 10591
   },
   {
    "n": 16,
    "title": "River",
    "artist": "Joni Mitchell",
    "sec": 243,
    "yt": "F8MqF7xEGhs",
    "frames": 18254
   },
   {
    "n": 17,
    "title": "He Was a Friend of Mine",
    "artist": "Bill Morrissey & Greg Brown",
    "sec": 168,
    "yt": "vv1vAyIJ_QQ",
    "frames": 12573
   },
   {
    "n": 18,
    "title": "Song for a Winter's Night",
    "artist": "Quartette",
    "sec": 248,
    "yt": "hhlyyB_stuI",
    "frames": 18560
   },
   {
    "n": 19,
    "title": "Making Plans",
    "artist": "Tim O'Brien",
    "sec": 233,
    "yt": "QdG2xu8UIPY",
    "frames": 17449
   }
  ]
 },
 {
  "id": "A01-CD2",
  "album": 1,
  "disc": 2,
  "cover": "A01.webp",
  "sleeve": "A01-sleeve.webp",
  "artOk": true,
  "albumTitle": "Another Charley's Christmas",
  "title": "Another Charley's Christmas, Back",
  "year": "2003",
  "spotify": "https://open.spotify.com/playlist/6Msumfg8hWrzwOI4TMKfny",
  "youtube": "https://www.youtube.com/playlist?list=PLOM1927Smv2c",
  "photo": "",
  "tracks": [
   {
    "n": 1,
    "title": "That White Christmas Song",
    "artist": "Red Knuckles & the Trailblazers",
    "sec": 176,
    "yt": "PkCxpRPGcRM",
    "frames": 13217
   },
   {
    "n": 2,
    "title": "I've Got My Love to Keep Me Warm",
    "artist": "Red Norvo & Mildred Bailey",
    "sec": 175,
    "yt": "L_VqBQSFB8k",
    "frames": 13144
   },
   {
    "n": 3,
    "title": "Like You Used To",
    "artist": "J.J. Cale",
    "sec": 182,
    "yt": "TklxTDx1xmo",
    "frames": 13650
   },
   {
    "n": 4,
    "title": "Kick Me When I'm Down",
    "artist": "Tim O'Brien",
    "sec": 190,
    "yt": "kBtIHLH3ORM",
    "frames": 14227
   },
   {
    "n": 5,
    "title": "Christmas Swing",
    "artist": "Chesapeake",
    "sec": 219,
    "yt": "7Wye92LJxwQ",
    "frames": 16435
   },
   {
    "n": 6,
    "title": "Forever Lovin' You",
    "artist": "Pat Alger",
    "sec": 184,
    "yt": "Y4B6AH7Q_zY",
    "frames": 13764
   },
   {
    "n": 7,
    "title": "Appropriate Dipstick",
    "artist": "Natalie MacMaster",
    "sec": 209,
    "yt": "9RoRJDWIzpE",
    "frames": 15686
   },
   {
    "n": 8,
    "title": "Saturday Night Fish Fry",
    "artist": "Louis Jordan and His Tympany Five",
    "sec": 331,
    "yt": "Nhkq_3ZKFkI",
    "frames": 24860
   },
   {
    "n": 9,
    "title": "Everybody Knows but Me",
    "artist": "Jesse Winchester",
    "sec": 173,
    "yt": "g6EkqYwlxLE",
    "frames": 12941
   },
   {
    "n": 10,
    "title": "Merry Christmas Allah",
    "artist": "Bob Rivers",
    "sec": 161,
    "yt": "IXBnhaJqGAo",
    "frames": 12081
   },
   {
    "n": 11,
    "title": "The Coldest Night of the Year",
    "artist": "Bruce Cockburn",
    "sec": 259,
    "yt": "iBFvviT5t0I",
    "frames": 19425
   },
   {
    "n": 12,
    "title": "Winter Wonderland",
    "artist": "Pat Green",
    "sec": 154,
    "yt": "vChU7DzNtlk",
    "frames": 11524
   },
   {
    "n": 13,
    "title": "Sleigh Ride",
    "artist": "Sam Bush",
    "sec": 227,
    "yt": "x2s1hIYx-70",
    "frames": 17051
   },
   {
    "n": 14,
    "title": "All the Best",
    "artist": "John Prine",
    "sec": 274,
    "yt": "tn4A6N2lrPo",
    "frames": 20513
   },
   {
    "n": 15,
    "title": "Bring a Torch, Jeanette Isabella",
    "artist": "Chris Thile",
    "sec": 262,
    "yt": "IbvOPWqMrqQ",
    "frames": 19650
   },
   {
    "n": 16,
    "title": "Shoppin' Around for a Christmas Tree",
    "artist": "Bob Rivers",
    "sec": 110,
    "yt": "OBi6QynmYPs",
    "frames": 8271
   },
   {
    "n": 17,
    "title": "Travis",
    "artist": "Edgar Meyer with Béla Fleck and Mike Marshall",
    "sec": 173,
    "yt": "M6IkBwjcrkY",
    "frames": 13009
   },
   {
    "n": 18,
    "title": "Spin on a Red Brick Floor",
    "artist": "Nanci Griffith",
    "sec": 174,
    "yt": "ua4TKWG_3Fs",
    "frames": 13061
   },
   {
    "n": 19,
    "title": "Fall Apart at the Seams",
    "artist": "Darden Smith",
    "sec": 212,
    "yt": "1eoIA3zliy4",
    "frames": 15887
   },
   {
    "n": 20,
    "title": "Peace",
    "artist": "Norah Jones",
    "sec": 227,
    "yt": "8klhAj74PqA",
    "frames": 17049
   }
  ]
 },
 {
  "id": "A02-CD1",
  "album": 2,
  "disc": 1,
  "cover": "A02.webp",
  "sleeve": "A02-sleeve.webp",
  "artOk": true,
  "albumTitle": "Charley's Christmas Companion",
  "title": "Charley's Christmas Companion, Front",
  "year": "2004",
  "spotify": "https://open.spotify.com/playlist/2zrHosIwpZnFmGpE9b0WDu",
  "youtube": "https://www.youtube.com/playlist?list=PLSeT5yWT3dv0",
  "photo": "",
  "tracks": [
   {
    "n": 1,
    "title": "Adeste Fidelis (O Come, All Ye Faithful)",
    "artist": "Bruce Cockburn",
    "sec": 55,
    "yt": "J0txXRzCiAM",
    "frames": 4130
   },
   {
    "n": 2,
    "title": "Twilight",
    "artist": "Rick Danko Band",
    "sec": 319,
    "yt": "iuoDIO5IRRc",
    "frames": 23889
   },
   {
    "n": 3,
    "title": "Christmas Passing Through",
    "artist": "The Roches",
    "sec": 222,
    "yt": "ptQ4e1jvk2A",
    "frames": 16683
   },
   {
    "n": 4,
    "title": "Telephone",
    "artist": "Shelby Lynne",
    "sec": 232,
    "yt": "XDBlpVO3-9o",
    "frames": 17414
   },
   {
    "n": 5,
    "title": "Fat Daddy",
    "artist": "Fat Daddy",
    "sec": 159,
    "yt": "YG03Yw4su5M",
    "frames": 11928
   },
   {
    "n": 6,
    "title": "Chipmunks Roasting on an Open Fire",
    "artist": "Bob Rivers",
    "sec": 201,
    "yt": "IOJl6BoFI6w",
    "frames": 15105
   },
   {
    "n": 7,
    "title": "Devlin'",
    "artist": "David Grisman",
    "sec": 310,
    "yt": "LRR-500slFs",
    "frames": 23287
   },
   {
    "n": 8,
    "title": "Hey Babe",
    "artist": "Neil Young",
    "sec": 220,
    "yt": "QDHBkxT8F6Q",
    "frames": 16481
   },
   {
    "n": 9,
    "title": "It's Morning",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 234,
    "yt": "nDlwffC41Kk",
    "frames": 17567
   },
   {
    "n": 10,
    "title": "Port Tobacco",
    "artist": "Tony Rice",
    "sec": 290,
    "yt": "ouJAdU2Ks48",
    "frames": 21723
   },
   {
    "n": 11,
    "title": "Decorations",
    "artist": "Bob Rivers",
    "sec": 140,
    "yt": "X8Lk4U9oqYc",
    "frames": 10518
   },
   {
    "n": 12,
    "title": "Souvenirs",
    "artist": "John Prine",
    "sec": 214,
    "yt": "vzO5UY9Zjng",
    "frames": 16031
   },
   {
    "n": 13,
    "title": "She",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 328,
    "yt": "5-kNIpI4O-0",
    "frames": 24627
   },
   {
    "n": 14,
    "title": "Carol of the Bartenders",
    "artist": "Bob Rivers",
    "sec": 101,
    "yt": "LNYTFXOpkb4",
    "frames": 7564
   },
   {
    "n": 15,
    "title": "She Said It Was Destiny",
    "artist": "Richard Thompson",
    "sec": 265,
    "yt": "8qVlJ_0-LSY",
    "frames": 19894
   },
   {
    "n": 16,
    "title": "Ain't Nothin' Like a Family",
    "artist": "The Rowan Brothers",
    "sec": 246,
    "yt": "94rdF2c5Vr0",
    "frames": 18483
   },
   {
    "n": 17,
    "title": "Where's the Party?",
    "artist": "Steve Goodman",
    "sec": 149,
    "yt": "mhXn88d8AL0",
    "frames": 11183
   }
  ]
 },
 {
  "id": "A02-CD2",
  "album": 2,
  "disc": 2,
  "cover": "A02.webp",
  "sleeve": "A02-sleeve.webp",
  "artOk": true,
  "albumTitle": "Charley's Christmas Companion",
  "title": "Charley's Christmas Companion, Back",
  "year": "2004",
  "spotify": "https://open.spotify.com/playlist/2zrHosIwpZnFmGpE9b0WDu",
  "youtube": "https://www.youtube.com/playlist?list=PLSeT5yWT3dv0",
  "photo": "",
  "tracks": [
   {
    "n": 1,
    "title": "Christmas Time Is Coming (A Street Carol)",
    "artist": "Stormy Weather",
    "sec": 161,
    "yt": "-xHtwsiZqws",
    "frames": 12078
   },
   {
    "n": 2,
    "title": "Zip-A-Dee-Doo-Dah",
    "artist": "Steve Miller",
    "sec": 256,
    "yt": "ERLmGvhuLZA",
    "frames": 19173
   },
   {
    "n": 3,
    "title": "Neon Rainbow",
    "artist": "The Box Tops",
    "sec": 185,
    "yt": "d12VIKU5rOw",
    "frames": 13903
   },
   {
    "n": 4,
    "title": "Homeless on the Holidays",
    "artist": "Bob Rivers",
    "sec": 174,
    "yt": "QMQYev16oG4",
    "frames": 13081
   },
   {
    "n": 5,
    "title": "Georgia on My Mind",
    "artist": "The Band",
    "sec": 191,
    "yt": "_lZ-p81FLRs",
    "frames": 14360
   },
   {
    "n": 6,
    "title": "Christmas Must Be Tonight",
    "artist": "The Band",
    "sec": 222,
    "yt": "_ooIlz-sC94",
    "frames": 16665
   },
   {
    "n": 7,
    "title": "Drunk as Cooter Brown",
    "artist": "Cassandra Wilson",
    "sec": 300,
    "yt": "y2I2SmAFyKI",
    "frames": 22506
   },
   {
    "n": 8,
    "title": "Hot Tamales (They're Red Hot)",
    "artist": "Cassandra Wilson",
    "sec": 106,
    "yt": "NfSLUyQj2rs",
    "frames": 7937
   },
   {
    "n": 9,
    "title": "God Rest Ye Merry Gentlemen",
    "artist": "Bruce Cockburn",
    "sec": 176,
    "yt": "FRp7g6SYGHI",
    "frames": 13182
   },
   {
    "n": 10,
    "title": "Mary Had a Baby",
    "artist": "Bruce Cockburn",
    "sec": 284,
    "yt": "vxvL3tyTe2A",
    "frames": 21333
   },
   {
    "n": 11,
    "title": "Flu Ride",
    "artist": "Bob Rivers",
    "sec": 169,
    "yt": "6okcRgjSQFo",
    "frames": 12653
   },
   {
    "n": 12,
    "title": "Bend",
    "artist": "Shelby Lynne",
    "sec": 247,
    "yt": "",
    "frames": 18557
   },
   {
    "n": 13,
    "title": "Santa Claus Is a Black Man",
    "artist": "Akim & The Teddy Vann Production Company",
    "sec": 212,
    "yt": "0_fbeCVWkjQ",
    "frames": 15903
   },
   {
    "n": 14,
    "title": "Stumpmaster Remix",
    "artist": "Bob Rivers",
    "sec": 180,
    "yt": "Skzysk_bqDU",
    "frames": 13492
   },
   {
    "n": 15,
    "title": "Delia",
    "artist": "Martin Simpson",
    "sec": 246,
    "yt": "",
    "frames": 18463
   },
   {
    "n": 16,
    "title": "Gone Fishing",
    "artist": "Martin Simpson",
    "sec": 126,
    "yt": "",
    "frames": 9480
   },
   {
    "n": 17,
    "title": "One for My Baby (And One More for the Road)",
    "artist": "Frank Sinatra",
    "sec": 267,
    "yt": "3omQ0Xua5b8",
    "frames": 19995
   }
  ]
 },
 {
  "id": "A03-CD1",
  "album": 3,
  "disc": 1,
  "cover": "A03.webp",
  "sleeve": "A03-sleeve.webp",
  "artOk": true,
  "albumTitle": "The Christmas Album",
  "title": "The Christmas Album, Front",
  "year": "2001",
  "spotify": "https://open.spotify.com/playlist/3sQqzlLtX1uA9QAHMncXvE",
  "youtube": "https://www.youtube.com/playlist?list=PLIuwgadujdk0",
  "photo": "",
  "extras": [
   [
    "A03-photo.webp",
    "Charley and David Grisman, with Charley's handwritten wishes"
   ],
   [
    "A03-thanks.webp",
    "Charley's thanks and dedications",
    "w"
   ]
  ],
  "tracks": [
   {
    "n": 1,
    "title": "We Three Kings",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 181,
    "yt": "OB7XTgnjPK8",
    "frames": 13547
   },
   {
    "n": 2,
    "title": "The Christmas Song",
    "artist": "The King Cole Trio",
    "sec": 222,
    "yt": "Ws1H82S7d1Q",
    "frames": 16644
   },
   {
    "n": 3,
    "title": "(What's So Funny 'Bout) Peace, Love and Understanding",
    "artist": "Lucy Kaplansky",
    "sec": 197,
    "yt": "bKmfquw-iM4",
    "frames": 14748
   },
   {
    "n": 4,
    "title": "Peel Me a Grape",
    "artist": "Diana Krall",
    "sec": 349,
    "yt": "_Jm7YAATqoM",
    "frames": 26151
   },
   {
    "n": 5,
    "title": "The Christmas Song",
    "artist": "David Grisman",
    "sec": 242,
    "yt": "wCcGNONA7KM",
    "frames": 18178
   },
   {
    "n": 6,
    "title": "Midnight Moonlight",
    "artist": "Tish Hinojosa",
    "sec": 223,
    "yt": "XxlEvToad2U",
    "frames": 16708
   },
   {
    "n": 7,
    "title": "Mandoharp Fantasy",
    "artist": "David Grisman & Bryan Bowers",
    "sec": 214,
    "yt": "7-nRWQH_NqY",
    "frames": 16085
   },
   {
    "n": 8,
    "title": "O Come All Ye Grateful Dead-Heads",
    "artist": "Bob Rivers",
    "sec": 86,
    "yt": "1egUOtFn7Do",
    "frames": 6430
   },
   {
    "n": 9,
    "title": "I'm Dressin' Up Like Santa (When I Get Out on Parole)",
    "artist": "Bob Rivers",
    "sec": 189,
    "yt": "lXcbZDzb8f8",
    "frames": 14140
   },
   {
    "n": 10,
    "title": "Shadow of Time",
    "artist": "Nightnoise",
    "sec": 205,
    "yt": "YPi5ie06Iso",
    "frames": 15374
   },
   {
    "n": 11,
    "title": "New Waltz",
    "artist": "Malcolm Dalglish",
    "sec": 156,
    "yt": "d4fR41l-50Y",
    "frames": 11709
   },
   {
    "n": 12,
    "title": "This Christmas Morning",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 218,
    "yt": "5p1oXDYzQp0",
    "frames": 16339
   },
   {
    "n": 13,
    "title": "The Restroom Door Said \"Gentlemen\"",
    "artist": "Bob Rivers",
    "sec": 95,
    "yt": "yzu_nIqQtps",
    "frames": 7093
   },
   {
    "n": 14,
    "title": "Boogie Woogie Santa Claus",
    "artist": "Charles Brown",
    "sec": 192,
    "yt": "onot5X7MkMQ",
    "frames": 14418
   },
   {
    "n": 15,
    "title": "A Message From the King",
    "artist": "Bob Rivers",
    "sec": 139,
    "yt": "IA5KFUOvOog",
    "frames": 10420
   },
   {
    "n": 16,
    "title": "Mele Kalikimaka",
    "artist": "Jimmy Buffett",
    "sec": 177,
    "yt": "CCrJB3pnbaI",
    "frames": 13297
   },
   {
    "n": 17,
    "title": "Fields of Gold",
    "artist": "Eva Cassidy",
    "sec": 300,
    "yt": "R2KMjxhRijs",
    "frames": 22503
   },
   {
    "n": 18,
    "title": "Elvis Presley Blues",
    "artist": "Gillian Welch",
    "sec": 292,
    "yt": "QXLTVVAup68",
    "frames": 21927
   },
   {
    "n": 19,
    "title": "Slumber, My Darling",
    "artist": "Yo-Yo Ma, Edgar Meyer & Mark O'Connor with Alison Krauss",
    "sec": 288,
    "yt": "jjYcB60cBmM",
    "frames": 21588
   }
  ]
 },
 {
  "id": "A03-CD2",
  "album": 3,
  "disc": 2,
  "cover": "A03.webp",
  "sleeve": "A03-sleeve.webp",
  "artOk": true,
  "albumTitle": "The Christmas Album",
  "title": "The Christmas Album, Back",
  "year": "2001",
  "spotify": "https://open.spotify.com/playlist/3sQqzlLtX1uA9QAHMncXvE",
  "youtube": "https://www.youtube.com/playlist?list=PLIuwgadujdk0",
  "photo": "",
  "extras": [
   [
    "A03-photo.webp",
    "Charley and David Grisman, with Charley's handwritten wishes"
   ],
   [
    "A03-thanks.webp",
    "Charley's thanks and dedications",
    "w"
   ]
  ],
  "tracks": [
   {
    "n": 1,
    "title": "The Christmas Song",
    "artist": "David Grisman",
    "sec": 243,
    "yt": "wCcGNONA7KM",
    "frames": 18259
   },
   {
    "n": 2,
    "title": "Merry Christmas From the Family",
    "artist": "Robert Earl Keen",
    "sec": 284,
    "yt": "bE_TF9EXb7s",
    "frames": 21269
   },
   {
    "n": 3,
    "title": "Wandering",
    "artist": "Tim O'Brien",
    "sec": 275,
    "yt": "G0cnqcSQDb4",
    "frames": 20637
   },
   {
    "n": 4,
    "title": "Police Stop My Car",
    "artist": "Bob Rivers",
    "sec": 117,
    "yt": "syeRa5Bh80E",
    "frames": 8776
   },
   {
    "n": 5,
    "title": "Yellow Snow! Yellow Snow! Yellow Snow!",
    "artist": "Bob Rivers",
    "sec": 148,
    "yt": "Zw1p1am8D84",
    "frames": 11109
   },
   {
    "n": 6,
    "title": "Christmas Must Be Tonight",
    "artist": "The Band",
    "sec": 216,
    "yt": "vBlLN5HQJhY",
    "frames": 16170
   },
   {
    "n": 7,
    "title": "This Side of Heaven",
    "artist": "Kate Campbell",
    "sec": 197,
    "yt": "FXHtFp99O2w",
    "frames": 14767
   },
   {
    "n": 8,
    "title": "God Rest Ye Merry Gentlemen",
    "artist": "David Grisman",
    "sec": 307,
    "yt": "0maRQjyaWgU",
    "frames": 23015
   },
   {
    "n": 9,
    "title": "Blue Motel Room",
    "artist": "Joni Mitchell",
    "sec": 299,
    "yt": "q-Jkv02sTps",
    "frames": 22388
   },
   {
    "n": 10,
    "title": "Song for a Winter's Night",
    "artist": "Gordon Lightfoot",
    "sec": 176,
    "yt": "JRIlTvYp0ok",
    "frames": 13211
   },
   {
    "n": 11,
    "title": "Beneath the Surface",
    "artist": "Mike Marshall & Darol Anger",
    "sec": 164,
    "yt": "_34Go9NxVzM",
    "frames": 12300
   },
   {
    "n": 12,
    "title": "Rexroth's Daughter",
    "artist": "Greg Brown",
    "sec": 299,
    "yt": "yz0MoB55x4U",
    "frames": 22421
   },
   {
    "n": 13,
    "title": "What Month Was Jesus Born In",
    "artist": "Odetta",
    "sec": 389,
    "yt": "",
    "frames": 29157
   },
   {
    "n": 14,
    "title": "Cat on a Windowsill",
    "artist": "David Benoit",
    "sec": 274,
    "yt": "MUkHh5iBJjU",
    "frames": 20547
   },
   {
    "n": 15,
    "title": "In Tall Buildings",
    "artist": "John Hartford",
    "sec": 205,
    "yt": "msDVDn2iAIA",
    "frames": 15396
   },
   {
    "n": 16,
    "title": "Jingle Bells",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 177,
    "yt": "48zg0t2KefY",
    "frames": 13311
   },
   {
    "n": 17,
    "title": "Grow Old With Me",
    "artist": "Mary Chapin Carpenter",
    "sec": 195,
    "yt": "5FeNz9UHjAs",
    "frames": 14602
   }
  ]
 },
 {
  "id": "A04-CD1",
  "album": 4,
  "disc": 1,
  "cover": "A04.webp",
  "sleeve": "A04-sleeve.webp",
  "artOk": true,
  "albumTitle": "Charley's Merry Christmas",
  "title": "Charley's Merry Christmas",
  "year": "2002",
  "spotify": "https://open.spotify.com/playlist/4eGWKJAj96IEt2f1cugoz2",
  "youtube": "https://www.youtube.com/playlist?list=PLc7dME_XIMqo",
  "photo": "",
  "tracks": [
   {
    "n": 1,
    "title": "Blue Christmas / Let It Snow",
    "artist": "The Gypsy Hombres",
    "sec": 214,
    "yt": "BltfCJBdWQ8",
    "frames": 16026
   },
   {
    "n": 2,
    "title": "Colorado Christmas",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 219,
    "yt": "N9Tu_qia9HY",
    "frames": 16398
   },
   {
    "n": 3,
    "title": "Absent Minded Santa",
    "artist": "Jerry McCain",
    "sec": 231,
    "yt": "",
    "frames": 17331
   },
   {
    "n": 4,
    "title": "Nothing but a Breeze",
    "artist": "Jesse Winchester",
    "sec": 253,
    "yt": "vSxfY3IgR8U",
    "frames": 18988
   },
   {
    "n": 5,
    "title": "Let's Make a Baby King",
    "artist": "Jesse Winchester",
    "sec": 292,
    "yt": "r8wazYdesJI",
    "frames": 21937
   },
   {
    "n": 6,
    "title": "Introduction to \"Downtown\" (live)",
    "artist": "Greg Brown",
    "sec": 134,
    "yt": "S-zwk1hqIKQ",
    "frames": 10038
   },
   {
    "n": 7,
    "title": "Downtown (live)",
    "artist": "Greg Brown",
    "sec": 376,
    "yt": "",
    "frames": 28174
   },
   {
    "n": 8,
    "title": "You Tickle Me",
    "artist": "Jesse Winchester",
    "sec": 216,
    "yt": "LrrNp6ouG3k",
    "frames": 16229
   },
   {
    "n": 9,
    "title": "Christmas Dinner",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 133,
    "yt": "1z9OVygWWj4",
    "frames": 9994
   },
   {
    "n": 10,
    "title": "Santa Claus Is Back in Town",
    "artist": "Nappy Brown",
    "sec": 168,
    "yt": "Mrqs-SeyHpM",
    "frames": 12574
   },
   {
    "n": 11,
    "title": "My Favorite Things",
    "artist": "Tony Rice Unit",
    "sec": 318,
    "yt": "hRmLMDkzNq4",
    "frames": 23850
   },
   {
    "n": 12,
    "title": "Citizens of Dawgnation",
    "artist": "David Grisman Quintet",
    "sec": 24,
    "yt": "5Ns7yS7JG2o",
    "frames": 1792
   },
   {
    "n": 13,
    "title": "Slade",
    "artist": "David Grisman Quintet",
    "sec": 412,
    "yt": "zzflo3Mlk84",
    "frames": 30882
   },
   {
    "n": 14,
    "title": "Green Christmas",
    "artist": "Barenaked Ladies",
    "sec": 156,
    "yt": "mvuIsNvH7i8",
    "frames": 11664
   },
   {
    "n": 15,
    "title": "Sled Zeppelin",
    "artist": "Bob Rivers",
    "sec": 158,
    "yt": "_hygCTzS3N4",
    "frames": 11885
   },
   {
    "n": 16,
    "title": "Whispering Grass",
    "artist": "The Ink Spots",
    "sec": 165,
    "yt": "PVA2pzsKjhs",
    "frames": 12388
   },
   {
    "n": 17,
    "title": "Christmas of Love",
    "artist": "Little Isidore and the Inquisitors",
    "sec": 140,
    "yt": "okVmoAUU09A",
    "frames": 10495
   },
   {
    "n": 18,
    "title": "Rummy Rocker Boy",
    "artist": "Bob Rivers",
    "sec": 247,
    "yt": "42bf-8gut34",
    "frames": 18514
   },
   {
    "n": 19,
    "title": "Whoville Medley",
    "artist": "Trans-Siberian Orchestra",
    "sec": 300,
    "yt": "xYR-DrvMaDA",
    "frames": 22491
   },
   {
    "n": 20,
    "title": "A Child Is Born",
    "artist": "Tony Rice Unit",
    "sec": 216,
    "yt": "LefyANkaoNs",
    "frames": 16178
   },
   {
    "n": 21,
    "title": "Have Yourself a Merry Little Christmas",
    "artist": "James Taylor",
    "sec": 231,
    "yt": "-6FJZ1dlbFU",
    "frames": 17299
   }
  ]
 },
 {
  "album": 5,
  "cover": "A05.webp",
  "sleeve": "A05-sleeve.webp",
  "artOk": true,
  "albumTitle": "Xmas in Storyville",
  "year": "2005",
  "spotify": "https://open.spotify.com/playlist/7liNodgYITvtXA1uD29pcf",
  "youtube": "https://www.youtube.com/playlist?list=PLK5Vo2XYBidI",
  "photo": "",
  "id": "A05-CD1",
  "disc": 1,
  "title": "Xmas in Storyville, Front",
  "tracks": [
   {
    "n": 1,
    "title": "Dixie Flyer",
    "artist": "Randy Newman",
    "sec": 250,
    "yt": "Z3D44KEOJpM",
    "frames": 18766
   },
   {
    "n": 2,
    "title": "New Orleans Wins the War",
    "artist": "Randy Newman",
    "sec": 214,
    "yt": "i6kQFSHCtZI",
    "frames": 16070
   },
   {
    "n": 3,
    "title": "Roses in the Snow",
    "artist": "Emmylou Harris",
    "sec": 159,
    "yt": "i2C4RHgYcYw",
    "frames": 11960
   },
   {
    "n": 4,
    "title": "The Day It Snows on Christmas",
    "artist": "Allen Toussaint with Irene Sage",
    "sec": 198,
    "yt": "Q-ypwabmrTE",
    "frames": 14886
   },
   {
    "n": 5,
    "title": "It's Raining",
    "artist": "Irma Thomas",
    "sec": 130,
    "yt": "yr0a-taO5gc",
    "frames": 9779
   },
   {
    "n": 6,
    "title": "Witness",
    "artist": "The Neville Brothers",
    "sec": 246,
    "yt": "P_X3b9-1geQ",
    "frames": 18480
   },
   {
    "n": 7,
    "title": "The Carpenter",
    "artist": "Guy Clark",
    "sec": 196,
    "yt": "F5gCEVHxidg",
    "frames": 14666
   },
   {
    "n": 8,
    "title": "Nobody Loves Me but My Mother",
    "artist": "B.B. King",
    "sec": 89,
    "yt": "oeA6AqB2T0Y",
    "frames": 6659
   },
   {
    "n": 9,
    "title": "You're Still My Woman",
    "artist": "B.B. King",
    "sec": 367,
    "yt": "JycTlfcxHss",
    "frames": 27522
   },
   {
    "n": 10,
    "title": "Ooh Poo Pah Doo",
    "artist": "Taj Mahal",
    "sec": 244,
    "yt": "eAbZOsVAmEM",
    "frames": 18295
   },
   {
    "n": 11,
    "title": "No Better Time",
    "artist": "Jeremy Davenport",
    "sec": 212,
    "yt": "d5if8a_HJQQ",
    "frames": 15903
   },
   {
    "n": 12,
    "title": "Amnesia",
    "artist": "Pousette-Dart Band",
    "sec": 191,
    "yt": "gMC0Jv50Un0",
    "frames": 14307
   },
   {
    "n": 13,
    "title": "The Train I'm On",
    "artist": "Tony Joe White",
    "sec": 192,
    "yt": "aDis1tfcIKs",
    "frames": 14367
   },
   {
    "n": 14,
    "title": "Pimp My Sleigh",
    "artist": "Houseman",
    "sec": 209,
    "yt": "7VYfr1zRAPk",
    "frames": 15669
   },
   {
    "n": 15,
    "title": "Shelter From the Storm",
    "artist": "Cassandra Wilson",
    "sec": 320,
    "yt": "h25MdxPh2Qc",
    "frames": 23973
   },
   {
    "n": 16,
    "title": "He's So Jolly",
    "artist": "Bob Rivers",
    "sec": 127,
    "yt": "eg2yQqMq4fI",
    "frames": 9501
   },
   {
    "n": 17,
    "title": "Homeless for the Holidays",
    "artist": "Bob Rivers",
    "sec": 172,
    "yt": "QMQYev16oG4",
    "frames": 12931
   }
  ]
 },
 {
  "album": 5,
  "cover": "A05.webp",
  "sleeve": "A05-sleeve.webp",
  "artOk": true,
  "albumTitle": "Xmas in Storyville",
  "year": "2005",
  "spotify": "https://open.spotify.com/playlist/7liNodgYITvtXA1uD29pcf",
  "youtube": "https://www.youtube.com/playlist?list=PLK5Vo2XYBidI",
  "photo": "",
  "id": "A05-CD2",
  "disc": 2,
  "title": "Xmas in Storyville, Back",
  "tracks": [
   {
    "n": 1,
    "title": "Ain't Gwine to Whistle Dixie (Any Mo')",
    "artist": "Taj Mahal",
    "sec": 508,
    "yt": "_ek1kwY_Vzs",
    "frames": 38096
   },
   {
    "n": 2,
    "title": "Louisiana Women",
    "artist": "J.J. Cale",
    "sec": 179,
    "yt": "hx895RO6Pu4",
    "frames": 13391
   },
   {
    "n": 3,
    "title": "Bayou Breeze",
    "artist": "Tab Benoit",
    "sec": 272,
    "yt": "O84HLmE6aOI",
    "frames": 20368
   },
   {
    "n": 4,
    "title": "Crescent City",
    "artist": "Emmylou Harris",
    "sec": 215,
    "yt": "_GoE-k3_oLo",
    "frames": 16119
   },
   {
    "n": 5,
    "title": "Tribute to the Beatnuts",
    "artist": "J. Rawls",
    "sec": 87,
    "yt": "-QM9ymDWMXo",
    "frames": 6547
   },
   {
    "n": 6,
    "title": "I'll Be Glad (When They Run Out of Gas)",
    "artist": "John McEuen",
    "sec": 166,
    "yt": "3GpoK7__2OE",
    "frames": 12430
   },
   {
    "n": 7,
    "title": "Merry Christmas From the Family",
    "artist": "Robert Earl Keen",
    "sec": 290,
    "yt": "bE_TF9EXb7s",
    "frames": 21764
   },
   {
    "n": 8,
    "title": "Rags and Bones",
    "artist": "The Band",
    "sec": 287,
    "yt": "7cHma7Q3Pww",
    "frames": 21535
   },
   {
    "n": 9,
    "title": "One Parent Christmas",
    "artist": "Saffire, The Uppity Blues Women",
    "sec": 215,
    "yt": "3HpLtSP6oBo",
    "frames": 16112
   },
   {
    "n": 10,
    "title": "Nothing but a Breeze (live)",
    "artist": "Jesse Winchester",
    "sec": 263,
    "yt": "Zo2w0pKnju0",
    "frames": 19741
   },
   {
    "n": 11,
    "title": "If I Had Known",
    "artist": "Greg Brown",
    "sec": 207,
    "yt": "zmtHqC1ksbY",
    "frames": 15530
   },
   {
    "n": 12,
    "title": "Pipe Dreams",
    "artist": "Asleep at the Wheel",
    "sec": 188,
    "yt": "GlnroBoWQh8",
    "frames": 14084
   },
   {
    "n": 13,
    "title": "Song for a Winter's Night",
    "artist": "Gordon Lightfoot",
    "sec": 184,
    "yt": "JRIlTvYp0ok",
    "frames": 13827
   },
   {
    "n": 14,
    "title": "Christmas Prayer",
    "artist": "Aaron Neville",
    "sec": 233,
    "yt": "sukdVFg26RI",
    "frames": 17470
   },
   {
    "n": 15,
    "title": "Merry Christmas Allah",
    "artist": "Bob Rivers",
    "sec": 164,
    "yt": "IXBnhaJqGAo",
    "frames": 12277
   },
   {
    "n": 16,
    "title": "Taking a Walk",
    "artist": "John Prine",
    "sec": 372,
    "yt": "OHIsfMEwGYM",
    "frames": 27877
   },
   {
    "n": 17,
    "title": "Last Night I Had the Strangest Dream",
    "artist": "Arlo Guthrie",
    "sec": 170,
    "yt": "cRuzCgaDL4I",
    "frames": 12747
   }
  ]
 },
 {
  "album": 6,
  "cover": "A06.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "South by Southwest",
  "year": "2007",
  "spotify": "https://open.spotify.com/playlist/6wSjZB1VG0qy7QMuHCmiaG",
  "youtube": "https://www.youtube.com/playlist?list=PLJo1K0VL_Lso",
  "photo": "",
  "id": "A06-CD1",
  "disc": 1,
  "title": "South by Southwest, Front",
  "tracks": [
   {
    "n": 1,
    "title": "When Dixie Stars Are Playing Peek-a-Boo",
    "artist": "Leon Redbone",
    "sec": 190,
    "yt": "nuUdhDwh_m8",
    "frames": 14214
   },
   {
    "n": 2,
    "title": "Lazybones",
    "artist": "Hoagy Carmichael",
    "sec": 189,
    "yt": "ewuCgzAG85c",
    "frames": 14140
   },
   {
    "n": 3,
    "title": "Riffin' at the Bar-B-Q",
    "artist": "Nat King Cole",
    "sec": 129,
    "yt": "9qzzFajturs",
    "frames": 9682
   },
   {
    "n": 4,
    "title": "How Far to the Horizon?",
    "artist": "Jesse Winchester",
    "sec": 142,
    "yt": "UmYYbyzcYbw",
    "frames": 10619
   },
   {
    "n": 5,
    "title": "I Can't Dance (I've Got Ants in My Pants)",
    "artist": "Roy Newman",
    "sec": 180,
    "yt": "_hEgzWrrp7g",
    "frames": 13482
   },
   {
    "n": 6,
    "title": "This Ol' Cowboy",
    "artist": "Asleep at the Wheel",
    "sec": 324,
    "yt": "f1ddezsfv2g",
    "frames": 24293
   },
   {
    "n": 7,
    "title": "Manger 6",
    "artist": "Bob Rivers",
    "sec": 51,
    "yt": "8Hbwq2IUams",
    "frames": 3806
   },
   {
    "n": 8,
    "title": "Christmas Wish",
    "artist": "NRBQ",
    "sec": 177,
    "yt": "iBct8i71d40",
    "frames": 13256
   },
   {
    "n": 9,
    "title": "How Come My Dog Don't Bark When You Come 'Round",
    "artist": "Dr. John",
    "sec": 256,
    "yt": "z0U_UxoFPOQ",
    "frames": 19191
   },
   {
    "n": 10,
    "title": "Minglewood Blues",
    "artist": "John Sebastian and the J Band with Geoff Muldaur",
    "sec": 232,
    "yt": "D_nQS3XurlE",
    "frames": 17373
   },
   {
    "n": 11,
    "title": "The Ragpicker's Dream",
    "artist": "Mark Knopfler",
    "sec": 267,
    "yt": "TWJjRGZUDOQ",
    "frames": 20006
   },
   {
    "n": 12,
    "title": "Joy",
    "artist": "Harry Nilsson",
    "sec": 231,
    "yt": "d6dNOtt0oEg",
    "frames": 17303
   },
   {
    "n": 13,
    "title": "Blowin' Like a Bandit",
    "artist": "Guy Clark",
    "sec": 166,
    "yt": "dV-2YI3L9q0",
    "frames": 12455
   },
   {
    "n": 14,
    "title": "The Magical Kingdom of Claus",
    "artist": "Bob Rivers",
    "sec": 359,
    "yt": "-PmzzmphyXY",
    "frames": 26937
   },
   {
    "n": 15,
    "title": "If I Only Had a Brain (Take 6)",
    "artist": "Uncle Charley",
    "sec": 129,
    "yt": "",
    "frames": 9689
   },
   {
    "n": 16,
    "title": "Feliz Navidad",
    "artist": "Asleep at the Wheel featuring Tish Hinojosa and Ray Benson",
    "sec": 247,
    "yt": "tBzH-J0x95s",
    "frames": 18529
   },
   {
    "n": 17,
    "title": "Hold On",
    "artist": "J.J. Cale",
    "sec": 119,
    "yt": "My1_VxhMUl4",
    "frames": 8940
   }
  ]
 },
 {
  "album": 6,
  "cover": "A06.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "South by Southwest",
  "year": "2007",
  "spotify": "https://open.spotify.com/playlist/6wSjZB1VG0qy7QMuHCmiaG",
  "youtube": "https://www.youtube.com/playlist?list=PLJo1K0VL_Lso",
  "photo": "",
  "id": "A06-CD2",
  "disc": 2,
  "title": "South by Southwest, Back",
  "tracks": [
   {
    "n": 1,
    "title": "At the Chocolate Bon Bon Ball",
    "artist": "Leon Redbone",
    "sec": 163,
    "yt": "GiXRh748vGI",
    "frames": 12262
   },
   {
    "n": 2,
    "title": "That Blue Eyed Baby From Memphis",
    "artist": "Don Redman",
    "sec": 176,
    "yt": "MhYViH9LSmc",
    "frames": 13227
   },
   {
    "n": 3,
    "title": "Pork Chops",
    "artist": "The Dorsets",
    "sec": 195,
    "yt": "rWcL2uTzp68",
    "frames": 14620
   },
   {
    "n": 4,
    "title": "Talk Memphis",
    "artist": "Toni Price",
    "sec": 230,
    "yt": "itXdnIIlHsw",
    "frames": 17227
   },
   {
    "n": 5,
    "title": "I Still Write Your Name in the Snow",
    "artist": "Chet Atkins",
    "sec": 185,
    "yt": "sRQQE8720zY",
    "frames": 13850
   },
   {
    "n": 6,
    "title": "How Long Do I Have to Wait for You? (radio edit)",
    "artist": "Sharon Jones & the Dap-Kings",
    "sec": 190,
    "yt": "",
    "frames": 14217
   },
   {
    "n": 7,
    "title": "Mercy Mercy Me (The Ecology)",
    "artist": "Ottmar Liebert & Luna Negra",
    "sec": 252,
    "yt": "OaIDcloHSXc",
    "frames": 18880
   },
   {
    "n": 8,
    "title": "Fish and Whistle",
    "artist": "John Prine",
    "sec": 199,
    "yt": "QYxlxYSCvFg",
    "frames": 14903
   },
   {
    "n": 9,
    "title": "Alligator Wine",
    "artist": "Screamin' Jay Hawkins",
    "sec": 227,
    "yt": "l_mMPB4Bgig",
    "frames": 17000
   },
   {
    "n": 10,
    "title": "I Remember You",
    "artist": "Slim Whitman",
    "sec": 128,
    "yt": "UXYMAWn1YKs",
    "frames": 9580
   },
   {
    "n": 11,
    "title": "Ain't No Grave",
    "artist": "Crooked Still",
    "sec": 208,
    "yt": "py_mHp1g0Bo",
    "frames": 15563
   },
   {
    "n": 12,
    "title": "Banjo Players in Heaven",
    "artist": "Austin Lounge Lizards",
    "sec": 158,
    "yt": "QXeotccjEHc",
    "frames": 11869
   },
   {
    "n": 13,
    "title": "Chill Out (Things Gonna Change)",
    "artist": "John Lee Hooker",
    "sec": 294,
    "yt": "E5u-_-3_DM4",
    "frames": 22079
   },
   {
    "n": 14,
    "title": "Meet Me in Memphis",
    "artist": "Jimmy Buffett",
    "sec": 296,
    "yt": "vB01Cz3rATo",
    "frames": 22215
   },
   {
    "n": 15,
    "title": "Save the Bones for Henry Jones",
    "artist": "Nat King Cole",
    "sec": 167,
    "yt": "d4gGbEEokzc",
    "frames": 12558
   },
   {
    "n": 16,
    "title": "At the Christmas Ball",
    "artist": "Geoff Muldaur",
    "sec": 203,
    "yt": "lBnwj5AJLu0",
    "frames": 15190
   },
   {
    "n": 17,
    "title": "Between the Devil and the Deep Blue Sea",
    "artist": "George Harrison",
    "sec": 155,
    "yt": "33IN05TTJqI",
    "frames": 11615
   }
  ]
 },
 {
  "album": 7,
  "cover": "A07.webp",
  "sleeve": "A07-sleeve.webp",
  "artOk": true,
  "albumTitle": "",
  "year": "2006",
  "spotify": "https://open.spotify.com/playlist/4TzNGnZiEf3n5KhN20okKC",
  "youtube": "https://www.youtube.com/playlist?list=PLZJzTUweBE-I",
  "photo": "",
  "id": "A07-CD1",
  "disc": 1,
  "title": "Christmas 2006, Disc 1",
  "tracks": [
   {
    "n": 1,
    "title": "Winterwhite",
    "artist": "The Nitty Gritty Dirt Band",
    "sec": 83,
    "yt": "r79QI_cyZk8",
    "frames": 6214
   },
   {
    "n": 2,
    "title": "Raleigh-Durham Reel",
    "artist": "The Nitty Gritty Dirt Band",
    "sec": 131,
    "yt": "DDoUWOtV-Fo",
    "frames": 9839
   },
   {
    "n": 3,
    "title": "Barnyard Dance",
    "artist": "Steve Goodman",
    "sec": 154,
    "yt": "",
    "frames": 11542
   },
   {
    "n": 4,
    "title": "Sliding Down",
    "artist": "Edgar Meyer with Béla Fleck and Mike Marshall",
    "sec": 283,
    "yt": "3ee4ZnZaEi4",
    "frames": 21239
   },
   {
    "n": 5,
    "title": "It’s a Beautiful Life",
    "artist": "Jerry Douglas",
    "sec": 237,
    "yt": "buUnzTXuHow",
    "frames": 17749
   },
   {
    "n": 6,
    "title": "Rain on Oliviatown",
    "artist": "Jerry Douglas",
    "sec": 128,
    "yt": "WY7Isio2Sf8",
    "frames": 9602
   },
   {
    "n": 7,
    "title": "Santa Baby",
    "artist": "Eartha Kitt",
    "sec": 207,
    "yt": "ayd9AOwZJvg",
    "frames": 15523
   },
   {
    "n": 8,
    "title": "I Miss Everyone",
    "artist": "John Gorka",
    "sec": 256,
    "yt": "GPFraQZkI-A",
    "frames": 19222
   },
   {
    "n": 9,
    "title": "Whispering Grass",
    "artist": "Sandy Denny",
    "sec": 242,
    "yt": "pBgixw5o4ZY",
    "frames": 18128
   },
   {
    "n": 10,
    "title": "That Old Christmas Moon",
    "artist": "Leon Redbone",
    "sec": 221,
    "yt": "",
    "frames": 16568
   },
   {
    "n": 11,
    "title": "Daddy Was A Sailor",
    "artist": "The Nitty Gritty Dirt Band",
    "sec": 176,
    "yt": "RZoJIOK_PnE",
    "frames": 13228
   },
   {
    "n": 12,
    "title": "Ukulele Lady",
    "artist": "Arlo Guthrie",
    "sec": 206,
    "yt": "5qo8G7oCVgY",
    "frames": 15453
   },
   {
    "n": 13,
    "title": "Talk Backwards",
    "artist": "Steve Goodman",
    "sec": 154,
    "yt": "eew457owkzo",
    "frames": 11531
   },
   {
    "n": 14,
    "title": "Memphis Women",
    "artist": "Bastard Sons of Johnny Cash",
    "sec": 305,
    "yt": "_QAyKIm0Dag",
    "frames": 22883
   },
   {
    "n": 15,
    "title": "Hillbillies in a Haunted House",
    "artist": "Austin Lounge Lizards",
    "sec": 278,
    "yt": "XqtVktSTRp8",
    "frames": 20821
   },
   {
    "n": 16,
    "title": "Talk Memphis",
    "artist": "Jesse Winchester",
    "sec": 198,
    "yt": "GD9aWhgb714",
    "frames": 14826
   },
   {
    "n": 17,
    "title": "Sleep Walk",
    "artist": "Santo & Johnny",
    "sec": 140,
    "yt": "",
    "frames": 10480
   },
   {
    "n": 18,
    "title": "Lemon Chimes",
    "artist": "The Dillards",
    "sec": 201,
    "yt": "MiFTnag-YmA",
    "frames": 15094
   }
  ]
 },
 {
  "album": 7,
  "cover": "A07.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "",
  "year": "2006",
  "spotify": "https://open.spotify.com/playlist/4TzNGnZiEf3n5KhN20okKC",
  "youtube": "https://www.youtube.com/playlist?list=PLZJzTUweBE-I",
  "photo": "",
  "id": "A07-CD2",
  "disc": 2,
  "title": "Christmas 2006, Disc 2",
  "tracks": [
   {
    "n": 1,
    "title": "Chim-Chim-Cher-ee",
    "artist": "The Seldom Scene",
    "sec": 85,
    "yt": "SMToHW9M57E",
    "frames": 6363
   },
   {
    "n": 2,
    "title": "Out of the Snow",
    "artist": "The Amazing Rhythm Aces",
    "sec": 222,
    "yt": "TaJfo7gncvA",
    "frames": 16617
   },
   {
    "n": 3,
    "title": "Chicken Cordon Blues",
    "artist": "Steve Goodman",
    "sec": 182,
    "yt": "",
    "frames": 13663
   },
   {
    "n": 4,
    "title": "Saint Genevieve",
    "artist": "Alison Brown",
    "sec": 244,
    "yt": "yKBHZsizBCQ",
    "frames": 18337
   },
   {
    "n": 5,
    "title": "Forty Years Old and I'm Livin' in My Mom's Garage",
    "artist": "Austin Lounge Lizards",
    "sec": 205,
    "yt": "JYAtjl-dmMk",
    "frames": 15387
   },
   {
    "n": 6,
    "title": "Mississippi Serenade",
    "artist": "Greg Brown",
    "sec": 223,
    "yt": "jIpZqS2gviw",
    "frames": 16704
   },
   {
    "n": 7,
    "title": "Light of the Stable",
    "artist": "Emmylou Harris",
    "sec": 153,
    "yt": "yw0IFPs1Umw",
    "frames": 11483
   },
   {
    "n": 8,
    "title": "Single Saddle",
    "artist": "The Dillards",
    "sec": 80,
    "yt": "WaonCm9navk",
    "frames": 6014
   },
   {
    "n": 9,
    "title": "I Will Walk With You",
    "artist": "John Fogerty",
    "sec": 185,
    "yt": "eCn4SbU7k0g",
    "frames": 13841
   },
   {
    "n": 10,
    "title": "Resign Yourself to Me",
    "artist": "The Nitty Gritty Dirt Band",
    "sec": 170,
    "yt": "1DHgRUhpHqg",
    "frames": 12740
   },
   {
    "n": 11,
    "title": "Nothin' for Christmas",
    "artist": "Eartha Kitt",
    "sec": 158,
    "yt": "",
    "frames": 11862
   },
   {
    "n": 12,
    "title": "Yellow Snow! Yellow Snow! Yellow Snow!",
    "artist": "Bob Rivers",
    "sec": 152,
    "yt": "Zw1p1am8D84",
    "frames": 11392
   },
   {
    "n": 13,
    "title": "Find Out in Time",
    "artist": "Poco",
    "sec": 201,
    "yt": "dN_IGbvXIEQ",
    "frames": 15077
   },
   {
    "n": 14,
    "title": "Buffalo Nickel",
    "artist": "Béla Fleck",
    "sec": 281,
    "yt": "pcU2NjizOVU",
    "frames": 21043
   },
   {
    "n": 15,
    "title": "Rio Grande",
    "artist": "Dave Alvin",
    "sec": 266,
    "yt": "YrWWHWTXU5U",
    "frames": 19932
   }
  ]
 },
 {
  "album": 7,
  "cover": "A07.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "",
  "year": "2006",
  "spotify": "https://open.spotify.com/playlist/4TzNGnZiEf3n5KhN20okKC",
  "youtube": "https://www.youtube.com/playlist?list=PLZJzTUweBE-I",
  "photo": "",
  "id": "A07-CD3",
  "disc": 3,
  "title": "Christmas 2006, Disc 3",
  "tracks": [
   {
    "n": 1,
    "title": "Dark Eyes",
    "artist": "Judy Collins",
    "sec": 268,
    "yt": "N5WIdaDTvE4",
    "frames": 20065
   },
   {
    "n": 2,
    "title": "That White Christmas Song",
    "artist": "Red Knuckles & the Trailblazers",
    "sec": 182,
    "yt": "PkCxpRPGcRM",
    "frames": 13632
   },
   {
    "n": 3,
    "title": "Dantes' Paradise",
    "artist": "Alison Brown Quartet",
    "sec": 220,
    "yt": "FGN0fy5ElrQ",
    "frames": 16467
   },
   {
    "n": 4,
    "title": "Station Break",
    "artist": "John Hartford",
    "sec": 16,
    "yt": "q7F--c5AsE4",
    "frames": 1201
   },
   {
    "n": 5,
    "title": "Fly Trouble",
    "artist": "John McEuen",
    "sec": 152,
    "yt": "",
    "frames": 11375
   },
   {
    "n": 6,
    "title": "Jesus and Jones",
    "artist": "Mack Geiger",
    "sec": 206,
    "yt": "",
    "frames": 15415
   },
   {
    "n": 7,
    "title": "Ashgrove",
    "artist": "Dave Alvin",
    "sec": 377,
    "yt": "62xJM6gGC44",
    "frames": 28292
   },
   {
    "n": 8,
    "title": "Christmas Card From a Hooker in Minneapolis",
    "artist": "Tom Waits",
    "sec": 275,
    "yt": "LRHPExyUxcQ",
    "frames": 20643
   },
   {
    "n": 9,
    "title": "On a Quiet Night",
    "artist": "Psychograss",
    "sec": 226,
    "yt": "fEVMf7xiZp8",
    "frames": 16972
   },
   {
    "n": 10,
    "title": "Crazy ’Bout an Automobile (Every Woman I Know)",
    "artist": "Ry Cooder",
    "sec": 309,
    "yt": "sXt0qoywqpI",
    "frames": 23179
   },
   {
    "n": 11,
    "title": "Hard to Thrill",
    "artist": "J.J. Cale & Eric Clapton",
    "sec": 314,
    "yt": "zMKNAT6z-Ow",
    "frames": 23544
   },
   {
    "n": 12,
    "title": "Carrowkeel",
    "artist": "Alison Brown & Séamus Egan",
    "sec": 242,
    "yt": "ZXqpVnoGw60",
    "frames": 18132
   },
   {
    "n": 13,
    "title": "We Three Kings",
    "artist": "Nitty Gritty Dirt Band",
    "sec": 183,
    "yt": "OB7XTgnjPK8",
    "frames": 13750
   },
   {
    "n": 14,
    "title": "Jesus Loves Me (But He Can't Stand You)",
    "artist": "Austin Lounge Lizards",
    "sec": 181,
    "yt": "Yw7iAo4ZLMM",
    "frames": 13583
   },
   {
    "n": 15,
    "title": "Pour Brel",
    "artist": "Tony Trischka",
    "sec": 224,
    "yt": "Y1pKhE_ChXE",
    "frames": 16819
   },
   {
    "n": 16,
    "title": "Avondale",
    "artist": "Tony Trischka",
    "sec": 46,
    "yt": "fKAzAWMCIMc",
    "frames": 3430
   },
   {
    "n": 17,
    "title": "Remembering (Strawbs medley)",
    "artist": "Strawbs",
    "sec": 515,
    "yt": "",
    "frames": 38611
   }
  ]
 },
 {
  "album": 8,
  "cover": "A08.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "Charley's 2008 Holiday Tunes & Assorted Fish Stories",
  "year": "2008",
  "spotify": "https://open.spotify.com/playlist/0Z1ReFBJh1LkYnUkcK7DWR",
  "youtube": "https://www.youtube.com/playlist?list=PLDktteC8A-4s",
  "photo": "",
  "id": "A08-CD1",
  "disc": 1,
  "title": "Charley's 2008 Holiday Tunes & Assorted Fish Stories, Front",
  "tracks": [
   {
    "n": 1,
    "title": "Carol and the Kings",
    "artist": "Alison Brown Quartet with Joe Craven",
    "sec": 311,
    "yt": "zTtgXUorpiA"
   },
   {
    "n": 2,
    "title": "Champagne Charlie",
    "artist": "Leon Redbone",
    "sec": 176,
    "yt": "pnNEXcLNUxo"
   },
   {
    "n": 3,
    "title": "Boom Boom",
    "artist": "John Lee Hooker",
    "sec": 161,
    "yt": "5udUHX48774"
   },
   {
    "n": 4,
    "title": "Second Hand Store",
    "artist": "Joe Walsh",
    "sec": 216,
    "yt": "9uzCuP4_72U"
   },
   {
    "n": 5,
    "title": "Hot Chili",
    "artist": "Steve Miller Band",
    "sec": 207,
    "yt": "28sjf7-_WK4"
   },
   {
    "n": 6,
    "title": "You're a Mean One, Mr. Grinch",
    "artist": "Aimee Mann with Grant-Lee Phillips",
    "sec": 208,
    "yt": "j-GxZ7Akl_U"
   },
   {
    "n": 7,
    "title": "Santa Stole My Baby",
    "artist": "Leroy Bocchieri of JoyWire",
    "sec": 167,
    "yt": "llSerEsb5BA"
   },
   {
    "n": 8,
    "title": "It's Dangerous Out There",
    "artist": "Bill Morrissey",
    "sec": 180,
    "yt": "4i6GO-OR5Zs"
   },
   {
    "n": 9,
    "title": "Hey Ho",
    "artist": "Tracy Grammer",
    "sec": 230,
    "yt": "9JKYl71t464"
   },
   {
    "n": 10,
    "title": "While My Guitar Gently Weeps",
    "artist": "Jake Shimabukuro",
    "sec": 246,
    "yt": "76xP-Mx5TkE"
   },
   {
    "n": 11,
    "title": "Christmas Must Be Tonight",
    "artist": "The Band",
    "sec": 215,
    "yt": "vBlLN5HQJhY"
   },
   {
    "n": 12,
    "title": "I Like to Sleep Late in the Morning",
    "artist": "David Bromberg",
    "sec": 206,
    "yt": "Ixaebnjj3fw"
   },
   {
    "n": 13,
    "title": "I'm Just Living for Me",
    "artist": "Artist not known yet",
    "sec": 0,
    "yt": ""
   }
  ]
 },
 {
  "album": 8,
  "cover": "A08.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "Charley's 2008 Holiday Tunes & Assorted Fish Stories",
  "year": "2008",
  "spotify": "https://open.spotify.com/playlist/0Z1ReFBJh1LkYnUkcK7DWR",
  "youtube": "https://www.youtube.com/playlist?list=PLDktteC8A-4s",
  "photo": "",
  "id": "A08-CD2",
  "disc": 2,
  "title": "Charley's 2008 Holiday Tunes & Assorted Fish Stories, Back",
  "tracks": [
   {
    "n": 1,
    "title": "Christmas Don't Be Late",
    "artist": "Alison Brown Quartet with Joe Craven",
    "sec": 215,
    "yt": "IjH5fA-lxBo"
   },
   {
    "n": 2,
    "title": "Hillbilly Hula Gal",
    "artist": "Junior Brown",
    "sec": 149,
    "yt": "SWauu9xkUdM"
   },
   {
    "n": 3,
    "title": "Need Your Love So Bad",
    "artist": "Little Willie John",
    "sec": 136,
    "yt": "nkIz-pf2uqc"
   },
   {
    "n": 4,
    "title": "In a Perfect World",
    "artist": "Hans Olson",
    "sec": 180,
    "yt": "MNWwE6MSo_E"
   },
   {
    "n": 5,
    "title": "The Rhythm of the Saints",
    "artist": "Paul Simon",
    "sec": 253,
    "yt": "-0MuckJUILs"
   },
   {
    "n": 6,
    "title": "Such a Night",
    "artist": "David Bromberg",
    "sec": 283,
    "yt": "IpltPoJ1PS4"
   },
   {
    "n": 7,
    "title": "Five Kinds of Snow",
    "artist": "Joel Mabus",
    "sec": 192,
    "yt": "3-novbDeKG4"
   },
   {
    "n": 8,
    "title": "Is This Love",
    "artist": "Sam Bush",
    "sec": 319,
    "yt": "tt4NPBpgehg"
   },
   {
    "n": 9,
    "title": "The End Is Not in Sight",
    "artist": "Jesse Winchester",
    "sec": 159,
    "yt": "nU3h6YANwo4"
   },
   {
    "n": 10,
    "title": "Girl",
    "artist": "Doyle Dykes",
    "sec": 229,
    "yt": "8zZ6Da4ho6k"
   },
   {
    "n": 11,
    "title": "Between the Devil and the Deep Blue Sea",
    "artist": "Ella Fitzgerald",
    "sec": 144,
    "yt": "5d1QYTgZNqo"
   },
   {
    "n": 12,
    "title": "Chipmunks Roasting on an Open Fire",
    "artist": "Bob Rivers",
    "sec": 200,
    "yt": "IOJl6BoFI6w"
   },
   {
    "n": 13,
    "title": "Brave New World",
    "artist": "Steve Miller Band",
    "sec": 211,
    "yt": "IOf4i-Ymxho"
   },
   {
    "n": 14,
    "title": "Good Year",
    "artist": "Chris Hillman & Herb Pedersen",
    "sec": 191,
    "yt": "HnwG4IImB_Q"
   },
   {
    "n": 15,
    "title": "On Christmas Eve",
    "artist": "John Hartford",
    "sec": 194,
    "yt": "vcjDKCT7zC4"
   },
   {
    "n": 16,
    "title": "Ice Fishing",
    "artist": "Bill Morrissey",
    "sec": 192,
    "yt": "WviZtOXlup0"
   },
   {
    "n": 17,
    "title": "Let It Snow! Let It Snow! Let It Snow!",
    "artist": "Sam Bush",
    "sec": 251,
    "yt": "Lff9Vaut67Q"
   }
  ]
 },
 {
  "album": 100,
  "collection": "valentine",
  "cover": "VAL.webp",
  "sleeve": "",
  "artOk": true,
  "albumTitle": "Charley's Valentine's Special",
  "year": "",
  "spotify": "https://open.spotify.com/playlist/1YrxNu0mbRGejspFjUqBZ5",
  "youtube": "https://www.youtube.com/playlist?list=PLIMZwqNNyNcY",
  "photo": "",
  "id": "VAL-CD1",
  "disc": 1,
  "title": "Charley's Valentine's Special",
  "tracks": [
   {
    "n": 1,
    "title": "Breakin' the Rules",
    "artist": "Robbie Robertson",
    "sec": 354,
    "yt": "wfAr3U8D-DY",
    "frames": 26585
   },
   {
    "n": 2,
    "title": "Please Be With Me",
    "artist": "Tish Hinojosa",
    "sec": 173,
    "yt": "IjCwLpX_YJg",
    "frames": 12966
   },
   {
    "n": 3,
    "title": "I Don’t Think You Love Me Anymore",
    "artist": "Jesse Winchester",
    "sec": 175,
    "yt": "nYLtcdg843w",
    "frames": 13092
   },
   {
    "n": 4,
    "title": "When I Hold You in My Arms",
    "artist": "Neil Young",
    "sec": 287,
    "yt": "jUMF-vwSa_I",
    "frames": 21521
   },
   {
    "n": 5,
    "title": "Train in the Distance",
    "artist": "Paul Simon",
    "sec": 315,
    "yt": "0YUEziX25DQ",
    "frames": 23590
   },
   {
    "n": 6,
    "title": "Why Should I Love You?",
    "artist": "Kate Bush",
    "sec": 304,
    "yt": "I3QkkFpTggY",
    "frames": 22834
   },
   {
    "n": 7,
    "title": "It Don't Bring You",
    "artist": "Maura O’Connell",
    "sec": 277,
    "yt": "qUdrtBObYmw",
    "frames": 20772
   },
   {
    "n": 8,
    "title": "I Don’t Want to Hear It Anymore",
    "artist": "Dusty Springfield",
    "sec": 194,
    "yt": "u_faUPlenKg",
    "frames": 14565
   },
   {
    "n": 9,
    "title": "More Love",
    "artist": "Tim O’Brien",
    "sec": 276,
    "yt": "kHMb_fndb7k",
    "frames": 20716
   },
   {
    "n": 10,
    "title": "If You Were the Woman and I Was the Man",
    "artist": "John Prine",
    "sec": 278,
    "yt": "kKsKjiG4I0g",
    "frames": 20883
   },
   {
    "n": 11,
    "title": "Real Good Friend",
    "artist": "Greg Brown",
    "sec": 237,
    "yt": "w9v3pPVz2t8",
    "frames": 17811
   },
   {
    "n": 12,
    "title": "That’s All",
    "artist": "Eliane Elias",
    "sec": 344,
    "yt": "0Ej0zAdZDKo",
    "frames": 25770
   },
   {
    "n": 13,
    "title": "Cry Me a River",
    "artist": "Diana Krall",
    "sec": 306,
    "yt": "DIXAJM0Uc7o",
    "frames": 22938
   },
   {
    "n": 14,
    "title": "Rene and Georgette Magritte With Their Dog After the War",
    "artist": "Paul Simon",
    "sec": 227,
    "yt": "nQ7sL9rdl58",
    "frames": 17048
   }
  ]
 }
];
