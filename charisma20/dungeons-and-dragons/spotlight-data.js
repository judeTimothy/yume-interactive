/* Charisma20 – player spotlight data. One entry per campaign; players show as a gallery under it.
   Campaign: id (folder + #link name), title, tag (short line), status ("Current" or "Past"), players:[...]
   Player:   character, player (optional), cls, species (both optional), origin (optional, shown on the home page scroller; defaults to the campaign title),
             img, blurb (optional), color (optional card glow), focus (optional crop for the home page, e.g. "50% 0%")
   Images:   images/spotlight/<campaign id>/<img>  (flat renders, PNG with transparent background looks best)
             or give a full URL / path starting with "/" or "http" to use it as is. */
const C20_SPOTLIGHT = [
   { id:"campaign-two", title:"Beyond Journey's End", tag:"The World of Ossyra", status:"Current",
    players:[
      { character:"Azarea Scarletshade", player:"Dale", cls:"Cleric", species:"Elf", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/azarea.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A cold and calculated high elf cleric.", color:"#b30000" },
      { character:"Zavari Derkesthia", player:"Juria", cls:"Barbarian", species:"Tiefling", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/zavari.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A hot-headed tiefling barbarian that isn't afraid of a good time.", color:"#ff0000" },
    ]},  
   { id:"campaign-one", title:"Eternal Night", tag:"Heroes of Faerun", status:"Concluded",
    players:[
      { character:"Azarea Scarletshade", player:"Dale", cls:"Cleric", species:"Elf", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/azarea.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A cold and calculated high elf cleric.", color:"#b30000" },
      { character:"Zavari Derkesthia", player:"Juria", cls:"Barbarian", species:"Tiefling", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/zavari.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A hot-headed tiefling barbarian that isn't afraid of a good time.", color:"#ff0000" },
      { character:"Cailean Frostblood", player:"Renson", cls:"Fighter", species:"Human", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/cailean.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A stoic northern warrior from the lands of Frosthaven. Cailean is a formiddable fighter.", color:"#458497" },
      { character:"Guirard Gustvane", player:"XV", cls:"Bard", species:"Elf", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/guirard.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A flamboyant half-elf bard.", color:"#152e24" },
      { character:"Hodran Runemaul", player:"Karlnito", cls:"Artificer", species:"Dwarf", origin:"Forgotten Realms", img:"/charisma20/dungeons-and-dragons/images/players/hodran.png",
       focus:"100% 0%", scale:1.75, cardFocus:"100% 100%", cardScale:2.15, 
       blurb:"A quick-witted spontaneous dwarf artificer.", color:"#ffd700" },
    ]},
   
];
