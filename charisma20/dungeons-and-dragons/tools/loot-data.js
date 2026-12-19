
/* Charisma20 Loot Generator — Ossyra Edition

   Loot represents possessions, carried valuables, guarded treasure,
   and accumulated wealth. Harvesting is handled separately.

   HOW A ROLL WORKS:
   The roll is converted into a 1–100 score.
   Low scores give the low end of quantity ranges.
   High scores give the high end and qualify for rarer drops.

   rarities: Colour and sort order.
   tiers: CR bands and currency multipliers.
   items: Loot item definitions.
   types: Creature type loot tables.
   creatures: Sample creature database.

   Drop properties:
   item: Item ID.
   from/to: Roll range.
   qty: Fixed quantity or [minimum, maximum].
   minCR/maxCR: Optional CR restrictions.
   unique: Does not multiply with creature count.

   All magic items are official D&D items.
   Item values are reference values, not fixed official resale prices.

   Rot is an affliction, NOT a creature type.
*/

const C20_LOOT = {

  rarities: {
    "Currency": {color:"#d8a94a",order:0},
    "Common": {color:"#9b918a",order:1},
    "Uncommon": {color:"#5fa86a",order:2},
    "Rare": {color:"#4a90d9",order:3},
    "Very Rare": {color:"#a855f7",order:4},
    "Legendary": {color:"#f59e0b",order:5}
  },

  tiers: [
    {name:"Tier 1 (CR 0–4)",maxCR:4,mult:1},
    {name:"Tier 2 (CR 5–10)",maxCR:10,mult:3},
    {name:"Tier 3 (CR 11–16)",maxCR:16,mult:10},
    {name:"Tier 4 (CR 17+)",maxCR:99,mult:30}
  ],

  items: {

    // CURRENCY AND VALUABLES

    silver: {
      name:"Silver Jewelry",
      rarity:"Common",
      value:25,
      kind:"Valuable"
    },

    gemstone10: {
      name:"Gemstone (10 gp)",
      rarity:"Common",
      value:10,
      kind:"Gemstone"
    },

    gemstone50: {
      name:"Gemstone (50 gp)",
      rarity:"Common",
      value:50,
      kind:"Gemstone"
    },

    gemstone100: {
      name:"Gemstone (100 gp)",
      rarity:"Uncommon",
      value:100,
      kind:"Gemstone"
    },

    gemstone500: {
      name:"Gemstone (500 gp)",
      rarity:"Uncommon",
      value:500,
      kind:"Gemstone"
    },

    gemstone1000: {
      name:"Gemstone (1,000 gp)",
      rarity:"Rare",
      value:1000,
      kind:"Gemstone"
    },

    gemstone5000: {
      name:"Gemstone (5,000 gp)",
      rarity:"Very Rare",
      value:5000,
      kind:"Gemstone"
    },

    art25: {
      name:"Art Object (25 gp)",
      rarity:"Common",
      value:25,
      kind:"Art object"
    },

    art250: {
      name:"Art Object (250 gp)",
      rarity:"Uncommon",
      value:250,
      kind:"Art object"
    },

    art750: {
      name:"Art Object (750 gp)",
      rarity:"Rare",
      value:750,
      kind:"Art object"
    },

    art2500: {
      name:"Art Object (2,500 gp)",
      rarity:"Very Rare",
      value:2500,
      kind:"Art object"
    },

    art7500: {
      name:"Art Object (7,500 gp)",
      rarity:"Very Rare",
      value:7500,
      kind:"Art object"
    },

    // MUNDANE POSSESSIONS

    weapon: {
      name:"Mundane Weapon",
      rarity:"Common",
      value:15,
      kind:"Equipment"
    },

    armor: {
      name:"Mundane Armor",
      rarity:"Common",
      value:45,
      kind:"Equipment"
    },

    thieves: {
      name:"Thieves' Tools",
      rarity:"Common",
      value:25,
      kind:"Equipment"
    },

    healerkit: {
      name:"Healer's Kit",
      rarity:"Common",
      value:5,
      kind:"Equipment"
    },

    spellbook: {
      name:"Spellbook",
      rarity:"Uncommon",
      value:50,
      kind:"Equipment"
    },

    // CONSUMABLES

    healing: {
      name:"Potion of Healing",
      rarity:"Common",
      value:50,
      kind:"Potion",
      stat:"You regain <b>2d4 + 2 hit points</b> when you drink this potion."
    },

    greaterhealing: {
      name:"Potion of Greater Healing",
      rarity:"Uncommon",
      value:200,
      kind:"Potion",
      stat:"You regain <b>4d4 + 4 hit points</b> when you drink this potion."
    },

    superiorhealing: {
      name:"Potion of Superior Healing",
      rarity:"Rare",
      value:2000,
      kind:"Potion",
      stat:"You regain <b>8d4 + 8 hit points</b> when you drink this potion."
    },

    supremehealing: {
      name:"Potion of Supreme Healing",
      rarity:"Very Rare",
      value:20000,
      kind:"Potion",
      stat:"You regain <b>10d4 + 20 hit points</b> when you drink this potion."
    },

    antitoxin: {
      name:"Antitoxin",
      rarity:"Common",
      value:50,
      kind:"Consumable"
    },

    holywater: {
      name:"Holy Water",
      rarity:"Common",
      value:25,
      kind:"Consumable"
    },

    alchemistfire: {
      name:"Alchemist's Fire",
      rarity:"Common",
      value:50,
      kind:"Consumable"
    },

    acid: {
      name:"Acid",
      rarity:"Common",
      value:25,
      kind:"Consumable"
    },

    // OFFICIAL MAGIC ITEMS — UNCOMMON

    driftglobe: {
      name:"Driftglobe",
      rarity:"Uncommon",
      value:400,
      kind:"Wondrous item",
      stat:"A magical sphere that sheds light, can cast <b>Daylight</b> once per day, and can hover and follow its owner."
    },

    bagholding: {
      name:"Bag of Holding",
      rarity:"Uncommon",
      value:400,
      kind:"Wondrous item",
      stat:"An extradimensional container that can hold up to <b>500 pounds</b> of material, within its volume limit."
    },

    cloakprotection: {
      name:"Cloak of Protection",
      rarity:"Uncommon",
      value:500,
      kind:"Wondrous item, requires attunement",
      stat:"You gain a <b>+1 bonus to AC and saving throws</b> while wearing this cloak."
    },

    bootselvenkind: {
      name:"Boots of Elvenkind",
      rarity:"Uncommon",
      value:500,
      kind:"Wondrous item",
      stat:"Your steps make no sound. You have advantage on Dexterity (Stealth) checks that rely on moving silently."
    },

    ringwarmth: {
      name:"Ring of Warmth",
      rarity:"Uncommon",
      value:500,
      kind:"Ring, requires attunement",
      stat:"You have <b>resistance to cold damage</b> and can endure extreme cold."
    },

    weaponplus1: {
      name:"+1 Weapon",
      rarity:"Uncommon",
      value:500,
      kind:"Magic weapon",
      stat:"You gain a <b>+1 bonus to attack and damage rolls</b> made with this magic weapon."
    },

    shieldplus1: {
      name:"+1 Shield",
      rarity:"Uncommon",
      value:500,
      kind:"Armor (shield)",
      stat:"You gain a <b>+1 bonus to AC</b> in addition to the shield's normal bonus."
    },

    bagtricks: {
      name:"Bag of Tricks",
      rarity:"Uncommon",
      value:400,
      kind:"Wondrous item",
      stat:"This magical bag can produce creatures when its contents are drawn and thrown."
    },

    // OFFICIAL MAGIC ITEMS — RARE

    ringprotection: {
      name:"Ring of Protection",
      rarity:"Rare",
      value:3500,
      kind:"Ring, requires attunement",
      stat:"You gain a <b>+1 bonus to AC and saving throws</b> while wearing this ring."
    },

    cloakbat: {
      name:"Cloak of the Bat",
      rarity:"Rare",
      value:4000,
      kind:"Wondrous item, requires attunement",
      stat:"Grants magical benefits to Stealth in dim light or darkness and allows flight under its specified conditions."
    },

    ringresistance: {
      name:"Ring of Resistance",
      rarity:"Rare",
      value:3500,
      kind:"Ring, requires attunement",
      stat:"You have <b>resistance to one damage type</b> determined by the ring."
    },

    weaponplus2: {
      name:"+2 Weapon",
      rarity:"Rare",
      value:5000,
      kind:"Magic weapon",
      stat:"You gain a <b>+2 bonus to attack and damage rolls</b> made with this magic weapon."
    },

    staffhealing: {
      name:"Staff of Healing",
      rarity:"Rare",
      value:5000,
      kind:"Staff, requires attunement by a bard, cleric, or druid",
      stat:"This staff has charges that can be expended to cast healing spells."
    },

    // OFFICIAL MAGIC ITEMS — VERY RARE

    shieldplus2: {
      name:"+2 Shield",
      rarity:"Very Rare",
      value:10000,
      kind:"Armor (shield)",
      stat:"You gain a <b>+2 bonus to AC</b> in addition to the shield's normal bonus."
    },

    weaponplus3: {
      name:"+3 Weapon",
      rarity:"Very Rare",
      value:20000,
      kind:"Magic weapon",
      stat:"You gain a <b>+3 bonus to attack and damage rolls</b> made with this magic weapon."
    },

    staffpower: {
      name:"Staff of Power",
      rarity:"Very Rare",
      value:25000,
      kind:"Staff, requires attunement by a sorcerer, warlock, or wizard",
      stat:"A powerful magical staff granting bonuses to AC, saving throws, and spell attacks, with charges for spellcasting."
    },

    // OFFICIAL MAGIC ITEMS — LEGENDARY

    holyavenger: {
      name:"Holy Avenger",
      rarity:"Legendary",
      value:50000,
      kind:"Weapon (longsword), requires attunement by a paladin",
      stat:"You gain a <b>+3 bonus to attack and damage rolls</b>. The weapon also has powerful effects against fiends and undead."
    },

    ringthreewishes: {
      name:"Ring of Three Wishes",
      rarity:"Legendary",
      value:100000,
      kind:"Ring",
      stat:"This ring has <b>three charges</b>. Each charge allows its wearer to cast Wish."
    },

    vorpal: {
      name:"Vorpal Sword",
      rarity:"Legendary",
      value:50000,
      kind:"Weapon (longsword)",
      stat:"You gain a <b>+3 bonus to attack and damage rolls</b>. The sword can also decapitate a creature under the conditions specified in its description."
    },

    // SPELL SCROLLS

    scroll1: {
      name:"Spell Scroll (Cantrip–1st Level)",
      rarity:"Common",
      value:50,
      kind:"Spell scroll"
    },

    scroll2: {
      name:"Spell Scroll (2nd–3rd Level)",
      rarity:"Uncommon",
      value:250,
      kind:"Spell scroll"
    },

    scroll3: {
      name:"Spell Scroll (4th–5th Level)",
      rarity:"Rare",
      value:2500,
      kind:"Spell scroll"
    },

    scroll4: {
      name:"Spell Scroll (6th–8th Level)",
      rarity:"Very Rare",
      value:15000,
      kind:"Spell scroll"
    },

    scroll5: {
      name:"Spell Scroll (9th Level)",
      rarity:"Legendary",
      value:50000,
      kind:"Spell scroll"
    }
  },

  types: {

    // CREATURES THAT GENERALLY DO NOT CARRY LOOT

    "Default": {
      coin:{},
      drops:[]
    },

    "Beast": {
      coin:{},
      drops:[]
    },

    "Ooze": {
      coin:{},
      drops:[]
    },

    "Elemental": {
      coin:{},
      drops:[]
    },

    "Plant": {
      coin:{},
      drops:[]
    },

    "Construct": {
      coin:{},
      drops:[]
    },

    // HUMANOIDS
    // Includes ordinary humanoid peoples, Tzitzi, Mahdi,
    // Tatari, Bikmi, Lumi, and Orlun.
    // Their actual possessions depend on their occupation and status.

    "Humanoid": {
      coin:{
        gp:[0,10],
        sp:[2,30],
        cp:[0,50]
      },
      drops:[
        {item:"weapon",from:1,to:35,qty:1},
        {item:"armor",from:20,to:50,qty:1},
        {item:"silver",from:30,to:100,qty:[1,2]},
        {item:"gemstone10",from:55,to:85,qty:1},
        {item:"art25",from:70,to:100,qty:1},
        {item:"healerkit",from:45,to:75,qty:1},
        {item:"thieves",from:85,to:100,qty:1},
        {item:"healing",from:88,to:96,qty:1,minCR:1},
        {item:"scroll1",from:93,to:100,qty:1,minCR:1},
        {item:"gemstone100",from:98,to:100,qty:1,minCR:5},
        {item:"bagholding",from:100,to:100,qty:1,minCR:5}
      ]
    },

    // UNDEAD
    // Possessions and burial offerings are possible.
    // Mindless undead do not automatically carry treasure.

    "Undead": {
      coin:{
        gp:[0,10],
        sp:[0,10]
      },
      drops:[
        {item:"silver",from:50,to:90,qty:1},
        {item:"gemstone10",from:75,to:100,qty:1},
        {item:"art25",from:85,to:100,qty:1},
        {item:"holywater",from:90,to:100,qty:1,minCR:1},
        {item:"scroll1",from:96,to:100,qty:1,minCR:3},
        {item:"gemstone500",from:100,to:100,qty:1,minCR:8}
      ]
    },

    // MONSTROSITIES
    // Only creatures with a reason to collect or guard possessions
    // should use this table. Most wild monstrosities have no loot.

    "Monstrosity": {
      coin:{
        gp:[0,10],
        sp:[0,10]
      },
      drops:[
        {item:"gemstone10",from:75,to:100,qty:1,minCR:2},
        {item:"silver",from:85,to:100,qty:1,minCR:2},
        {item:"gemstone50",from:95,to:100,qty:1,minCR:5},
        {item:"art250",from:99,to:100,qty:1,minCR:8}
      ]
    },

    // DRAGONS
    // Includes Ossyra's Omega Dragons and standard D&D dragons.
    // This table represents their accumulated treasure, not body parts.
    // Individual dragon hoards should be adjusted to their history,
    // age, personality, and circumstances.

    "Dragon": {
      coin:{
        gp:[50,300],
        sp:[0,100]
      },
      drops:[
        {item:"gemstone50",from:1,to:100,qty:[2,6]},
        {item:"art250",from:45,to:100,qty:[1,2],minCR:5},
        {item:"gemstone500",from:65,to:100,qty:[1,3],minCR:8},
        {item:"art750",from:80,to:100,qty:1,minCR:10},
        {item:"gemstone1000",from:90,to:100,qty:[1,2],minCR:12},
        {item:"weaponplus1",from:95,to:100,qty:1,minCR:10},
        {item:"ringresistance",from:97,to:100,qty:1,minCR:12},
        {item:"weaponplus2",from:98,to:100,qty:1,minCR:15},
        {item:"gemstone5000",from:99,to:100,qty:1,minCR:17},
        {item:"weaponplus3",from:100,to:100,qty:1,minCR:20}
      ]
    },

    // FEY
    // Fey may possess valuables, trinkets, and magic items.
    // Not every fey creature carries material wealth.

    "Fey": {
      coin:{
        gp:[0,15],
        sp:[0,20]
      },
      drops:[
        {item:"gemstone10",from:40,to:85,qty:1},
        {item:"art25",from:65,to:100,qty:1},
        {item:"scroll1",from:85,to:100,qty:1,minCR:2},
        {item:"driftglobe",from:98,to:100,qty:1,minCR:5},
        {item:"cloakprotection",from:100,to:100,qty:1,minCR:8}
      ]
    },

    // FIENDS
    // Includes devils and Abyssal Daemons.
    // Daemon remains are not automatically treasure.

    "Fiend": {
      coin:{
        gp:[0,50],
        sp:[0,30]
      },
      drops:[
        {item:"gemstone50",from:55,to:100,qty:1},
        {item:"art25",from:70,to:100,qty:1},
        {item:"holywater",from:85,to:100,qty:1},
        {item:"scroll2",from:95,to:100,qty:1,minCR:5},
        {item:"ringresistance",from:99,to:100,qty:1,minCR:10}
      ]
    },

    // CELESTIALS
    // Their possessions are generally tied to their duties
    // or to treasures entrusted to them.

    "Celestial": {
      coin:{
        gp:[0,30]
      },
      drops:[
        {item:"gemstone50",from:60,to:100,qty:1},
        {item:"art250",from:80,to:100,qty:1},
        {item:"holywater",from:85,to:100,qty:[1,2]},
        {item:"scroll3",from:98,to:100,qty:1,minCR:10}
      ]
    },

    // GIANTS
    // Their possessions reflect their culture and accumulated wealth.

    "Giant": {
      coin:{
        gp:[5,50],
        sp:[0,50]
      },
      drops:[
        {item:"weapon",from:1,to:50,qty:1},
        {item:"gemstone50",from:50,to:100,qty:[1,2]},
        {item:"art250",from:75,to:100,qty:1},
        {item:"gemstone500",from:95,to:100,qty:1,minCR:10}
      ]
    },

    // ABERRATIONS
    // Intelligent aberrations may possess spellbooks and valuables.
    // Mindless aberrations generally have no possessions.

    "Aberration": {
      coin:{
        gp:[0,30]
      },
      drops:[
        {item:"gemstone50",from:60,to:100,qty:1},
        {item:"art25",from:70,to:100,qty:1},
        {item:"scroll2",from:90,to:100,qty:1,minCR:5},
        {item:"spellbook",from:95,to:100,qty:1,minCR:5},
        {item:"gemstone1000",from:99,to:100,qty:1,minCR:12}
      ]
    }
  },

  creatures: [

    // BEASTS

    {name:"Wolf",type:"Beast",cr:"1/4"},
    {name:"Brown Bear",type:"Beast",cr:1},
    {name:"Giant Spider",type:"Beast",cr:1},
    {name:"Giant Eagle",type:"Beast",cr:1},
    {name:"Giant Crocodile",type:"Beast",cr:5},

    // HUMANOIDS

    {name:"Goblin",type:"Humanoid",cr:"1/4"},
    {name:"Bandit",type:"Humanoid",cr:"1/8"},
    {name:"Cultist",type:"Humanoid",cr:"1/8"},
    {name:"Orc",type:"Humanoid",cr:"1/2"},
    {name:"Goblin Boss",type:"Humanoid",cr:1},
    {name:"Bandit Captain",type:"Humanoid",cr:2,coinMult:2},
    {name:"Knight",type:"Humanoid",cr:3},
    {name:"Mage",type:"Humanoid",cr:6},
    {name:"Archmage",type:"Humanoid",cr:12},

    // UNDEAD

    {name:"Skeleton",type:"Undead",cr:"1/4"},
    {name:"Zombie",type:"Undead",cr:"1/4"},
    {name:"Ghoul",type:"Undead",cr:1},
    {name:"Wight",type:"Undead",cr:3},
    {name:"Vampire Spawn",type:"Undead",cr:5},
    {name:"Lich",type:"Undead",cr:21},

    // MONSTROSITIES

    {name:"Owlbear",type:"Monstrosity",cr:3},
    {name:"Manticore",type:"Monstrosity",cr:3},
    {name:"Chimera",type:"Monstrosity",cr:6},
    {name:"Roc",type:"Monstrosity",cr:11},

    // OOZES

    {name:"Gelatinous Cube",type:"Ooze",cr:2},
    {name:"Black Pudding",type:"Ooze",cr:4},

    // DRAGONS

    {name:"Young Red Dragon",type:"Dragon",cr:10},
    {name:"Adult Red Dragon",type:"Dragon",cr:17},
    {name:"Ancient Red Dragon",type:"Dragon",cr:24},

    // FEY

    {name:"Dryad",type:"Fey",cr:1},
    {name:"Satyr",type:"Fey",cr:"1/2"},
    {name:"Green Hag",type:"Fey",cr:3},

    // FIENDS

    {name:"Imp",type:"Fiend",cr:1},
    {name:"Quasit",type:"Fiend",cr:1},
    {name:"Barbed Devil",type:"Fiend",cr:5},
    {name:"Glabrezu",type:"Fiend",cr:9},
    {name:"Balor",type:"Fiend",cr:19},

    // CELESTIALS

    {name:"Deva",type:"Celestial",cr:10},
    {name:"Planetar",type:"Celestial",cr:16},
    {name:"Solar",type:"Celestial",cr:21},

    // ELEMENTALS

    {name:"Fire Elemental",type:"Elemental",cr:5},
    {name:"Air Elemental",type:"Elemental",cr:5},
    {name:"Earth Elemental",type:"Elemental",cr:5},
    {name:"Water Elemental",type:"Elemental",cr:5},

    // CONSTRUCTS

    {name:"Animated Armor",type:"Construct",cr:1},
    {name:"Helmed Horror",type:"Construct",cr:4},
    {name:"Stone Golem",type:"Construct",cr:10},

    // GIANTS

    {name:"Ogre",type:"Giant",cr:2},
    {name:"Hill Giant",type:"Giant",cr:5},
    {name:"Frost Giant",type:"Giant",cr:8},
    {name:"Storm Giant",type:"Giant",cr:13},

    // PLANTS

    {name:"Awakened Tree",type:"Plant",cr:2},
    {name:"Shambling Mound",type:"Plant",cr:5},
    {name:"Treant",type:"Plant",cr:9},

    // ABERRATIONS

    {name:"Gibbering Mouther",type:"Aberration",cr:2},
    {name:"Mind Flayer",type:"Aberration",cr:7},
    {name:"Aboleth",type:"Aberration",cr:10},
    {name:"Beholder",type:"Aberration",cr:13}
  ]
};
