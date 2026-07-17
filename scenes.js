window.ARTIFICERS_CAVE_SCENES = {
  entrance: {
    title: "Cave Entrance",
    image: "assets/scenes/basin-overlook.png",
    mood: "Mist gathers at the cave mouth. Below, the forest folds over old stone like a secret trying to heal.",
    view: "overlook",
    suggestions: [
      "Keep the cave mouth readable at a glance.",
      "Let the opening scene feel like a place you arrive in, not a menu.",
      "Keep hidden interactions rare and optional."
    ],
    exits: {
      forward: "mountainFoot"
    },
    secrets: {
      runes: "The marks are not a spell. They look more like a warning made by someone who ran out of time.",
      satchel: "A snapped awl, a strip of green-black metal, and a note too water-soft to open."
    },
    events: ["ravens", "distantChime"]
  },
  forestPath: {
    title: "Lower Path",
    image: "assets/scenes/basin-overlook.png",
    mood: "The trees drink the cave shadow behind you. Somewhere ahead, water moves under roots.",
    view: "forest",
    suggestions: [
      "Make the path feel wider and more walkable.",
      "Use small movement in the canopy and fog.",
      "Add one clearer landmark for orientation."
    ],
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
    suggestions: [
      "Keep the runes subtle and ancient, not game-like.",
      "Let the wall reward slow inspection.",
      "Use one strong light source instead of many UI tricks."
    ],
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
    suggestions: [
      "Make the tools feel left behind rather than placed.",
      "Keep the bench scene legible at a medium distance.",
      "Use one or two artifact details as story anchors."
    ],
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
    suggestions: [
      "Make the bridge feel like a real route through the Basin.",
      "Let the water and moss animate quietly.",
      "Use the mountain cloud as the scene's distant anchor."
    ],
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
    suggestions: [
      "Keep the peddler foregrounded like a real person in the scene.",
      "Preserve the cave as a separate readable destination.",
      "Let the table and cave compete gently for attention."
    ],
    exits: {
      back: "entrance"
    },
    choices: {
      shop: { target: "peddlerShop", label: "Peddler Wares" },
      cave: { target: "artistCorner", label: "Cave Link" }
    },
    secrets: {
      runes: "Small stones edge the path at uneven intervals. None are carved, but each one is turned toward the summit.",
      satchel: "The peddler's pack smells faintly of dried apples, rain canvas, and something copper-bright.",
      note: "The peddler seems to know exactly how long the shadow will linger before it reaches the cave mouth.",
      trace: "There is always one cup on the table that has not cooled yet.",
      path: "Boots leave the same soft mark in the dust every few days, as if the same visitor keeps forgetting something.",
      whisper: "The peddler never looks at the mountain first. He looks at the road.",
      road: "The road bends here as if it, too, is deciding whether to stop."
    },
    events: ["stoneDust", "distantChime", "hiddenEyes"]
  },
  peddlerShop: {
    title: "The Peddler's Table",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "The peddler's table is crowded with useful little impossibilities: folded maps, capped jars, dull charms, and one lantern that glows without heat.",
    view: "shop",
    items: [
      { name: "Lantern Glass", rarity: "Rare", stock: 2, image: "assets/scenes/basin-overlook.png", note: "A warm pane that holds light longer than it should." },
      { name: "Moss Thread", rarity: "Common", stock: 18, image: "assets/scenes/basin-overlook.png", note: "Green cord for tying bundles, hems, or promises." },
      { name: "Moon Salt", rarity: "Rare", stock: 3, image: "assets/scenes/basin-overlook.png", note: "A pinch of pale grains that never quite falls the same way twice." },
      { name: "Folded Map", rarity: "Common", stock: 12, image: "assets/scenes/basin-overlook.png", note: "The edges are soft from years of being opened in rain." },
      { name: "Rune Pin", rarity: "Rare", stock: 1, image: "assets/scenes/basin-overlook.png", note: "A brass clasp that hums when it faces the mountain." },
      { name: "Tin Cup", rarity: "Common", stock: 20, image: "assets/scenes/basin-overlook.png", note: "Scratched on the bottom, but always warm to the touch." },
      { name: "Cloud Pebble", rarity: "Uncommon", stock: 8, image: "assets/scenes/basin-overlook.png", note: "Light enough to roll uphill if left alone." },
      { name: "Dried Ivy", rarity: "Common", stock: 15, image: "assets/scenes/basin-overlook.png", note: "Bound with twine for pressing into old books and old wounds." },
      { name: "Bottle of Ash", rarity: "Uncommon", stock: 6, image: "assets/scenes/basin-overlook.png", note: "Grey powder that clings to glass and never settles flat." },
      { name: "Copper Needle", rarity: "Rare", stock: 4, image: "assets/scenes/basin-overlook.png", note: "Fine enough to stitch cloth, maps, or invisible seams." },
      { name: "Hearth Charm", rarity: "Uncommon", stock: 10, image: "assets/scenes/basin-overlook.png", note: "A small token that keeps one corner of a room feeling occupied." },
      { name: "Fog Glass", rarity: "Rare", stock: 2, image: "assets/scenes/basin-overlook.png", note: "The pane blurs when the mountain cloud passes overhead." },
      { name: "Seed Pouch", rarity: "Common", stock: 13, image: "assets/scenes/basin-overlook.png", note: "Dry seeds from plants that only bloom in stone shade." },
      { name: "Brass Hook", rarity: "Common", stock: 9, image: "assets/scenes/basin-overlook.png", note: "Used for hanging anything that should not touch the ground." },
      { name: "Whisper Flute", rarity: "Legendary", stock: 1, image: "assets/scenes/basin-overlook.png", note: "Its note arrives before the breath that makes it." },
      { name: "River Ink", rarity: "Uncommon", stock: 7, image: "assets/scenes/basin-overlook.png", note: "Blue-black ink that stains paper like cool water." },
      { name: "Glass Locket", rarity: "Rare", stock: 3, image: "assets/scenes/basin-overlook.png", note: "Tiny enough to hide a pressed flower, a secret, or a star." },
      { name: "Wicker Coil", rarity: "Common", stock: 16, image: "assets/scenes/basin-overlook.png", note: "Soft basket ring for carrying berries, bulbs, or bread." },
      { name: "Ash Compass", rarity: "Uncommon", stock: 5, image: "assets/scenes/basin-overlook.png", note: "The needle leans toward the nearest fire that remembers you." },
      { name: "Star Key", rarity: "Legendary", stock: 1, image: "assets/scenes/basin-overlook.png", note: "The teeth are worn smooth from opening doors that are no longer there." }
    ],
    suggestions: [
      "Make the shop feel collected over years, not staged.",
      "Keep the item density high but organized.",
      "Use a few readable objects instead of a crowded inventory UI."
    ],
    exits: {
      back: "mountainFoot"
    },
    secrets: {
      satchel: "A tiny drawer under the table is labeled with no words, only a thumb-worn brass moon."
    },
    events: ["toolGlimmer", "scrollRustle", "distantChime"]
  },
  artistCorner: {
    title: "Entering the Cave",
    image: "assets/scenes/entering-cave.png",
    mood: "The worked floor begins here, laid flat just long enough for the peddler's keepsakes to breathe. Rough walls close in around a chair, a stone recess packed with glowing crystals, and a bright scatter of art, jewelry, cloth, and little recorded remnants left by artists who passed through the Basin. Beyond the lit floor, the cave turns dark and uncertain.",
    view: "caveInterior",
    items: [
      { name: "Charcoal Cliff Folio", rarity: "Rare", stock: 2, image: "assets/scenes/basin-overlook.png", note: "A stitched sketchbook of charcoal ridges, ember notes, and weather marks." },
      { name: "Riverglass Pendant", rarity: "Uncommon", stock: 7, image: "assets/scenes/basin-overlook.png", note: "A small glass charm that catches light like deep water." },
      { name: "Cave-Song Poster", rarity: "Rare", stock: 3, image: "assets/scenes/basin-overlook.png", note: "A folded print from a sound artist who recorded the Basin at dusk." },
      { name: "Lantern Wash Print", rarity: "Common", stock: 16, image: "assets/scenes/basin-overlook.png", note: "Weathered prints of the cave mouth in changing fog." },
      { name: "Fern Stitch Shawl", rarity: "Uncommon", stock: 8, image: "assets/scenes/basin-overlook.png", note: "A soft wrap dyed with plant wash and mountain ash." },
      { name: "Vellum Trace Notes", rarity: "Rare", stock: 2, image: "assets/scenes/basin-overlook.png", note: "Marginalia about the mountain cloud, folded into a neat packet." },
      { name: "Ash-Glaze Earrings", rarity: "Rare", stock: 1, image: "assets/scenes/basin-overlook.png", note: "A pair of earrings that glow faintly around the edges." },
      { name: "Moss Thread Bundle", rarity: "Common", stock: 19, image: "assets/scenes/basin-overlook.png", note: "Green cord for hems, bundles, and hanging charms." },
      { name: "Stoneframe Brooch", rarity: "Uncommon", stock: 6, image: "assets/scenes/basin-overlook.png", note: "A brass clasp shaped like a cave arch." },
      { name: "Herbal Ink Cards", rarity: "Common", stock: 14, image: "assets/scenes/basin-overlook.png", note: "Tiny illustrated cards with handwritten notes on the back." },
      { name: "Moon Salt Jar", rarity: "Rare", stock: 3, image: "assets/scenes/basin-overlook.png", note: "A small jar of pale grains that never settle quite flat." },
      { name: "Basin Loom Scarf", rarity: "Common", stock: 12, image: "assets/scenes/basin-overlook.png", note: "A long woven strip in moss, dusk, and cloud colors." },
      { name: "Glass Coil Ring", rarity: "Legendary", stock: 1, image: "assets/scenes/basin-overlook.png", note: "A ring that reflects the cave light a breath before it moves." },
      { name: "Travel Notebook", rarity: "Common", stock: 11, image: "assets/scenes/basin-overlook.png", note: "A plain notebook with basin names, artist handles, and little arrows." },
      { name: "Threaded Tassel Wrap", rarity: "Uncommon", stock: 5, image: "assets/scenes/basin-overlook.png", note: "Cloth made to rest over shoulders or wrapped bundles." },
      { name: "Cloudline Print", rarity: "Rare", stock: 2, image: "assets/scenes/basin-overlook.png", note: "A strong print of the mountain cloud circling the peak." },
      { name: "Hearth Token", rarity: "Common", stock: 15, image: "assets/scenes/basin-overlook.png", note: "A small token of brass and wood, warm to the touch." },
      { name: "Waterglass Charm", rarity: "Uncommon", stock: 4, image: "assets/scenes/basin-overlook.png", note: "A hanging charm with a blue-green eye at the center." },
      { name: "Old-World Sketch", rarity: "Rare", stock: 2, image: "assets/scenes/basin-overlook.png", note: "A piece copied from a much older hand, nearly worn to the page." },
      { name: "Lantern Fringe Cloth", rarity: "Common", stock: 18, image: "assets/scenes/basin-overlook.png", note: "A decorative cloth for shelves, tables, or the edge of a chair." }
    ],
    suggestions: [
      "Let this feel like the first worked space inside the cave, not a room.",
      "Keep the lit floor readable and the dark cave beyond clearly separate.",
      "Use the goods pile, shelf, and wall paper as future anchors for artists, blog, and about pages."
    ],
    exits: {
      back: "mountainFoot"
    },
    secrets: {
      note: "The peddler keeps everything sorted by memory, then by material, then by the names of the artists who left it behind.",
      satchel: "The chair is not for customers. It is where the peddler sorts what was left in trust."
    },
    events: ["torchFlicker", "scrollRustle", "distantChime"]
  },
  artistLog: {
    title: "Blog Archive",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "Pinned entries are arranged by date so the newest field notes, journals, and updates rise to the top like pages laid out to dry.",
    view: "caveChoice",
    items: [
      {
        name: "Candlelit Chronicles",
        rarity: "Legendary",
        stock: 1,
        date: "2026-07-14",
        image: "assets/scenes/basin-overlook.png",
        note: "A WordPress journal of lantern-lit notes and field stories from the road.",
        url: "https://candlelitchronicles.wordpress.com/"
      },
      {
        name: "Basin Field Notes",
        rarity: "Rare",
        stock: 1,
        date: "2026-06-18",
        image: "assets/scenes/basin-overlook.png",
        note: "A short entry about weather at the cave mouth and the quiet road below.",
        target: "blogAbout"
      },
      {
        name: "Workshop Ledger",
        rarity: "Uncommon",
        stock: 1,
        date: "2026-05-22",
        image: "assets/scenes/basin-overlook.png",
        note: "A maker's log of repairs, material notes, and small discoveries from the bench.",
        target: "artificerWorkshop"
      }
    ],
    suggestions: [
      "Keep the dated posts easy to scan at a glance.",
      "Let newer entries sit at the top of the archive.",
      "Leave room for future posts without changing the layout."
    ],
    exits: {
      back: "artistCorner"
    },
    secrets: {
      note: "The peddler writes dates in the same hand for every artist, as if the Basin insists on its own calendar."
    },
    events: ["scrollRustle", "torchFlicker", "distantChime"]
  },
  blogAbout: {
    title: "About Me",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "The aged page on the wall holds the story of the person behind the work: why the Artificer stays in the Basin, how he keeps notes, and why the cave shelf matters to whoever comes after.",
    view: "caveChoice",
    suggestions: [
      "Use this page for the personal origin story and maker's notes.",
      "Keep the tone warm, factual, and slightly mysterious.",
      "Let the page feel like a journal page pinned to stone."
    ],
    exits: {
      back: "artistCorner"
    },
    secrets: {
      note: "The Artificer did not make the Basin; he only learned its weather by staying long enough to be changed by it."
    },
    events: ["scrollRustle", "stoneDust", "distantChime"]
  },
  artificerWorkshop: {
    title: "Artificer's Workshop",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "Inside the workshop, careful tools and repaired oddities sit in small constellations. Nothing here feels magical on purpose; it feels made by someone who respects materials.",
    view: "caveChoice",
    suggestions: [
      "Make the workshop feel functional and lived-in.",
      "Use it to show the Artificer's craft without turning him into a wizard.",
      "Keep the objects practical, worn, and labeled for easy expansion later."
    ],
    exits: {
      back: "artistCorner"
    },
    secrets: {
      satchel: "A ledger of repairs sits under a cloth with dates, materials, and a few names crossed out."
    },
    events: ["toolGlimmer", "torchFlicker", "scrollRustle"]
  },
  caveMouth: {
    title: "Dare to Delve Deeper??",
    image: "assets/scenes/entering-cave.png",
    mood: "The wooden floor ends here and the worked light falls away. Beyond it, the cave becomes a dark old system under the mountain, shaped long ago by a magical war and the downpour that followed. To go deeper feels less like a path and more like a hazard.",
    view: "caveChoice",
    suggestions: [
      "Keep this threshold uneasy but readable.",
      "Let the floor end clearly here so the deeper cave feels dangerous.",
      "Use the dark distance as a promise and a warning.",
      "Make the cave feel ancient, water-worn, and still carrying old magic."
    ],
    exits: {
      back: "artistCorner"
    },
    secrets: {
      runes: "A few old scratches hide at the cave's edge. They may be tool marks, or tally marks, or both.",
      note: "The dark inside does not swallow the sound right away. It waits for it.",
      satchel: "Someone once left a coil of lamp cord and never came back for the lantern it belonged to.",
      trace: "The stone around the opening is smoother where hands have brushed it over many seasons.",
      road: "The path narrows here, as if the mountain expects visitors to choose their pace."
    },
    events: ["stoneDust", "hiddenEyes", "distantChime"]
  },
  shadowHall: {
    title: "Shadow Hall",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "Beyond the mouth, the cave opens into a narrow hall of cool air and old soot. The walls hold a thin sheen where water once ran, and the floor remembers every step.",
    view: "caveChoice",
    suggestions: [
      "Make the hall feel close, narrow, and quiet.",
      "Use the cave wall to guide the eye deeper into the Basin.",
      "Keep the lighting sparse so each lantern or glow matters."
    ],
    exits: {
      back: "artistCorner"
    },
    secrets: {
      note: "The first wall in the cave carries the names of makers who never signed their work anywhere else.",
      satchel: "A soot-black hook still holds the memory of a lantern that was moved too quickly."
    },
    events: ["torchFlicker", "stoneDust", "distantChime"]
  },
  stoneArchive: {
    title: "Stone Archive",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "Shallow shelves cut into the cave wall hold ledgers, sketches, spare labels, and a few wrapped works too fragile for the open air.",
    view: "caveChoice",
    suggestions: [
      "Use this as the cave's storage and record room.",
      "Let the archive feel practical, not mystical.",
      "Keep room for future notes, pages, or artist entries."
    ],
    exits: {
      back: "shadowHall"
    },
    secrets: {
      note: "Some pages record visitors, others record repairs, and a few only list weather.",
      trace: "The shelf edges are worn smooth from countless fingers turning pages in the dark."
    },
    events: ["scrollRustle", "toolGlimmer", "stoneDust"]
  },
  deepChamber: {
    title: "Deep Chamber",
    image: "assets/scenes/mountain-foot-peddler.png",
    mood: "The chamber beyond the archive is wider and still. The mountain seems to listen here, as if the cave has found one of the Basin's oldest rooms.",
    view: "caveChoice",
    suggestions: [
      "Reserve this space for the deepest cave moments.",
      "Let the scale expand after the narrow hall.",
      "Make it feel like a destination instead of a dead end."
    ],
    exits: {
      back: "stoneArchive"
    },
    secrets: {
      runes: "A ring of scratched marks follows the chamber floor, like a circle made by repeated waiting.",
      note: "The sound of your steps arrives a breath later than your feet do."
    },
    events: ["distantChime", "hiddenEyes", "stoneDust"]
  }
};
