window.ARTIFICERS_CAVE_SCENES = {
  entrance: {
    title: "Cave Entrance",
    image: "assets/scenes/basin-overlook.png",
    mood: "Mist gathers at the cave mouth. Below, the forest folds over old stone like a secret trying to heal.",
    view: "overlook",
    exits: {
      forward: "mountainFoot",
      right: "workbench",
      left: "runeWall"
    },
    secrets: {
      runes: "The marks are not a spell. They look more like a warning made by someone who ran out of time.",
      satchel: "A snapped awl, a strip of green-black metal, and a note too water-soft to open."
    },
    events: ["ravens", "glowMotes", "distantChime"]
  },
  forestPath: {
    title: "Lower Path",
    image: "assets/scenes/basin-overlook.png",
    mood: "The trees drink the cave shadow behind you. Somewhere ahead, water moves under roots.",
    view: "forest",
    exits: {
      back: "entrance",
      forward: "mossBridge",
      right: "runeWall"
    },
    secrets: {
      satchel: "Tiny paired footprints vanish beside the tool marks. Whatever found this place did not hurry."
    },
    events: ["hiddenEyes", "glowMushrooms", "leaves", "distantChime"]
  },
  runeWall: {
    title: "Weathered Wall",
    image: "assets/scenes/basin-overlook.png",
    mood: "The stone here holds a dull warmth, as if daylight passed through it years ago and never left.",
    view: "wall",
    exits: {
      right: "entrance",
      forward: "workbench"
    },
    secrets: {
      runes: "One groove brightens under your attention, then pretends it did nothing."
    },
    events: ["runePulse", "torchFlicker", "stoneDust"]
  },
  workbench: {
    title: "Abandoned Bench",
    image: "assets/scenes/basin-overlook.png",
    mood: "A half-sheltered bench leans under brass tools, scraped lenses, and a bowl of rainwater gone silver.",
    view: "bench",
    exits: {
      left: "entrance",
      forward: "mossBridge"
    },
    secrets: {
      satchel: "The Artificer's mark is burned into the strap, plain and practical, without ceremony."
    },
    events: ["torchFlicker", "toolGlimmer", "scrollRustle"]
  },
  mossBridge: {
    title: "Moss Bridge",
    image: "assets/scenes/basin-overlook.png",
    mood: "A natural arch crosses a narrow stream. The mountain cloud hangs still, ignoring the wind.",
    view: "bridge",
    exits: {
      back: "forestPath",
      left: "workbench",
      forward: "mountainFoot"
    },
    secrets: {
      runes: "Three old cuts in the bridge stone line up with the mountain peak."
    },
    events: ["waterGleam", "ravens", "hiddenEyes"]
  },
  mountainFoot: {
    title: "The Lone Peddler",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "At the mountain wall, the lone peddler waits at his table as he does every day. His shop sits close in the left foreground; the cave waits a few steps behind him to the right.",
    view: "peddler",
    exits: {
      back: "entrance",
      left: "forestPath"
    },
    choices: {
      shop: { target: "peddlerShop" },
      cave: { target: "caveMouth" }
    },
    secrets: {
      runes: "Small stones edge the path at uneven intervals. None are carved, but each one is turned toward the summit.",
      satchel: "The peddler's pack smells faintly of dried apples, rain canvas, and something copper-bright."
    },
    events: ["stoneDust", "distantChime", "hiddenEyes"]
  },
  peddlerShop: {
    title: "The Peddler's Table",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "The peddler's table is crowded with useful little impossibilities: folded maps, capped jars, dull charms, and one lantern that glows without heat.",
    view: "shop",
    exits: {
      back: "mountainFoot"
    },
    secrets: {
      satchel: "A tiny drawer under the table is labeled with no words, only a thumb-worn brass moon."
    },
    events: ["toolGlimmer", "scrollRustle", "distantChime"]
  },
  caveMouth: {
    title: "Cave Mouth",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "The cave is easy to see now: a cool dark opening in the mountain wall, close enough that the peddler's lantern cannot quite reach the back of it.",
    view: "caveChoice",
    exits: {
      back: "mountainFoot"
    },
    secrets: {
      runes: "A few old scratches hide at the cave's edge. They may be tool marks, or tally marks, or both."
    },
    events: ["stoneDust", "hiddenEyes", "distantChime"]
  }
};
