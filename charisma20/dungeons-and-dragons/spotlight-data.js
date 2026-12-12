/* Charisma20 – player spotlight data. One entry per campaign; players show as a gallery under it.
   Campaign: id (folder + #link name), title, tag (short line), status ("Current" or "Past"), players:[...]
   Player:   character, player (optional), cls, species (both optional), origin (optional, shown on the home page scroller; defaults to the campaign title),
             img, blurb (optional), color (optional card glow), focus (optional crop for the home page, e.g. "50% 0%")
   Images:   images/spotlight/<campaign id>/<img>  (flat renders, PNG with transparent background looks best)
             or give a full URL / path starting with "/" or "http" to use it as is. */
const C20_SPOTLIGHT = [
  { id:"campaign-one", title:"Campaign One", tag:"The current table", status:"Current",
    players:[
      { character:"Character Name", player:"Player Name", cls:"Fighter", species:"Human", origin:"Pearl Isles", img:"character-one.png",
        blurb:"A short line or two about the character.", color:"#a5865c" },
      { character:"Another Character", player:"Another Player", cls:"Cleric", species:"Aasimar", origin:"Ossyra", img:"character-two.png",
        blurb:"Optional. Shown when the card is opened.", color:"#c9b26a" }
    ]},
  { id:"campaign-zero", title:"Campaign Zero", tag:"Where it started", status:"Past",
    players:[
      { character:"Past Character", player:"Past Player", cls:"Rogue", species:"Elf", img:"past-character.png", color:"#4a8fa8" }
    ]}
];
