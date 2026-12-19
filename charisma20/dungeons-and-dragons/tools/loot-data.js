/* Charisma20 loot generator data. Edit this file only; the page reads it, no rebuild needed.
   HOW A ROLL WORKS: the number rolled is turned into a 1-100 score. A low score gives the low end of every range
   and only the drops whose band includes it; a high score gives the high end and the rarer drops.

   rarities  colour + sort order of each rarity (Currency is used for coins).
   tiers     CR bands. `mult` multiplies coin amounts (first tier whose maxCR is >= the creature's CR is used).
   items     id -> {name, rarity, value (gp each), kind (optional line under the name), stat (optional, HTML ok; shown on hover)}
   types     creature type -> {coin:{gp:[min,max], sp:[min,max], cp:[..], pp:[..]}, drops:[...]}
             drop: {item:"id", from:1, to:100, qty:3 or [min,max], minCR, maxCR, unique:true}
               - it appears when the score is between from and to; qty slides from the first to the second number across the band
               - minCR / maxCR keep a drop out of low or high CR creatures; unique:true means it is not multiplied by the creature count
   creatures name, type, cr ("1/4" or a number), optional coinMult (default 1), optional extra:[drops] added to the type's drops, optional note.
   The items below are invented examples: replace them with your own. */
const C20_LOOT = {
  rarities:{
    "Currency":{color:"#d8a94a",order:0}, "Common":{color:"#9b918a",order:1}, "Uncommon":{color:"#5fa86a",order:2},
    "Rare":{color:"#4a90d9",order:3}, "Very Rare":{color:"#a855f7",order:4}, "Legendary":{color:"#f59e0b",order:5}
  },
  tiers:[
    {name:"Tier 1 (CR 0–4)", maxCR:4, mult:1},
    {name:"Tier 2 (CR 5–10)", maxCR:10, mult:8},
    {name:"Tier 3 (CR 11–16)", maxCR:16, mult:40},
    {name:"Tier 4 (CR 17+)", maxCR:99, mult:200}
  ],
  items:{
    hide:   {name:"Cured Hide", rarity:"Common", value:8},
    fang:   {name:"Beast Fang", rarity:"Common", value:5},
    ichor:  {name:"Vial of Ichor", rarity:"Common", value:15, kind:"Alchemical reagent"},
    ring:   {name:"Silver Ring", rarity:"Common", value:25},
    gem:    {name:"Cut Gemstone", rarity:"Common", value:50},
    salve:  {name:"Healing Salve", rarity:"Common", value:50, kind:"Consumable",
             stat:"As an action, apply to a creature within reach to restore <b>2d4 + 2</b> hit points. The jar holds one use."},
    relic:  {name:"Ancient Relic", rarity:"Uncommon", value:150, kind:"Trinket"},
    map:    {name:"Weathered Map", rarity:"Uncommon", value:100, kind:"Quest item",
             stat:"Marks a location the Game Master chooses. Worth more to the right buyer."},
    charm:  {name:"Emberglass Charm", rarity:"Uncommon", value:250, kind:"Wondrous item",
             stat:"While worn, you have <b>resistance to fire damage</b> for 1 hour. Once used, it is inert until dawn."},
    cloak:  {name:"Windward Cloak", rarity:"Rare", value:1500, kind:"Wondrous item, requires attunement",
             stat:"Once per day, as a bonus action, gain a <b>fly speed of 20 feet</b> for 10 minutes. Falling creatures wearing it take no damage."},
    shield: {name:"Dragonscale Shield", rarity:"Very Rare", value:8000, kind:"Armor (shield), requires attunement",
             stat:"+2 bonus to AC. You have <b>resistance to one damage type</b> chosen when you attune (the type matching the dragon it came from)."},
    crown:  {name:"Crown of Ash", rarity:"Legendary", value:60000, kind:"Wondrous item, requires attunement",
             stat:"Once per long rest, you can cast a 5th-level fire spell of your choice from a list the Game Master provides. While worn, you cannot be surprised."}
  },
  types:{
    "Default":{ coin:{gp:[0,5]}, drops:[ {item:"ring",from:60,to:100,qty:1} ] },
    "Beast":{ coin:{}, drops:[ {item:"hide",from:1,to:100,qty:[1,2]}, {item:"fang",from:30,to:100,qty:[1,3]} ] },
    "Humanoid":{ coin:{gp:[1,10], sp:[2,30]}, drops:[
      {item:"ring",from:25,to:100,qty:1}, {item:"gem",from:60,to:100,qty:[1,2]}, {item:"salve",from:45,to:100,qty:1},
      {item:"map",from:80,to:100,qty:1,unique:true}, {item:"charm",from:90,to:100,qty:1,minCR:1}, {item:"cloak",from:97,to:100,qty:1,minCR:5} ] },
    "Undead":{ coin:{gp:[1,15]}, drops:[ {item:"relic",from:30,to:100,qty:[1,2]}, {item:"ring",from:50,to:100,qty:1}, {item:"charm",from:92,to:100,qty:1,minCR:3} ] },
    "Monstrosity":{ coin:{gp:[0,20]}, drops:[ {item:"hide",from:20,to:100,qty:[1,2]}, {item:"fang",from:40,to:100,qty:[1,3]}, {item:"gem",from:80,to:100,qty:1} ] },
    "Ooze":{ coin:{}, drops:[ {item:"ichor",from:20,to:100,qty:[1,3]} ] },
    "Dragon":{ coin:{gp:[50,300]}, drops:[
      {item:"gem",from:1,to:100,qty:[2,6]}, {item:"charm",from:50,to:100,qty:1}, {item:"shield",from:96,to:100,qty:1,minCR:5},
      {item:"crown",from:100,to:100,qty:1,minCR:17,unique:true} ] }
  },
  creatures:[
    {name:"Wolf", type:"Beast", cr:"1/4"}, {name:"Brown Bear", type:"Beast", cr:1}, {name:"Giant Spider", type:"Beast", cr:1},
    {name:"Goblin", type:"Humanoid", cr:"1/4"}, {name:"Bandit", type:"Humanoid", cr:"1/8"}, {name:"Cultist", type:"Humanoid", cr:"1/8"},
    {name:"Orc", type:"Humanoid", cr:"1/2"}, {name:"Goblin Boss", type:"Humanoid", cr:1, extra:[{item:"map",from:40,to:100,qty:1,unique:true}]},
    {name:"Bandit Captain", type:"Humanoid", cr:2, coinMult:2},
    {name:"Skeleton", type:"Undead", cr:"1/4"}, {name:"Ghoul", type:"Undead", cr:1}, {name:"Wight", type:"Undead", cr:3},
    {name:"Gelatinous Cube", type:"Ooze", cr:2}, {name:"Owlbear", type:"Monstrosity", cr:3},
    {name:"Young Red Dragon", type:"Dragon", cr:10}, {name:"Adult Red Dragon", type:"Dragon", cr:17}
  ]
};
