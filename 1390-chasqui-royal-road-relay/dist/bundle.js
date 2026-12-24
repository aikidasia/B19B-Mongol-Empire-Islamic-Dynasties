(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-32wkM9/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-32wkM9/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/education.ts
  var ALTITUDE_STAMINA_COST = {
    valley: 20,
    highland: 34,
    pass: 52
  };
  var CONCEPTS = {
    intro_qhapaq: {
      id: "intro_qhapaq",
      tag: "Welcome, Road Superintendent!",
      title: "The Qhapaq \xD1an & Khipu Relay",
      body: 'The Qhapaq \xD1an ("Royal Road") stretched 40,000 km across the Andes Mountains. Instead of horses or wheels, the Inca Empire relied on Chasqui \u2014 trained relay runners carrying Khipu (knotted wool cords that stored census numbers, harvests, and urgent messages).',
      realWorldTitle: "Real-World Logistics Connection",
      realWorldBody: "Just like modern fiber-optic cables or express courier hubs, a relay network moves information far faster than any single traveler could go alone.",
      buttonLabel: "Start Guided Delivery"
    },
    altitude_tambo: {
      id: "altitude_tambo",
      tag: "Mountain Engineering",
      title: "Tambos & Altitude Fatigue",
      body: "High in the Andes, thinner air and steep stone staircases tire runners much faster! A Tambo is a stocked waystation where a fresh Chasqui waits to grab the Khipu and sprint the next leg at 100% stamina.",
      realWorldTitle: "Real-World Civil Engineering",
      realWorldBody: "Inca engineers spaced Tambos closer together on steep climbs and farther apart in flat valleys \u2014 the exact same principle used today for highway rest areas, EV charging stations, and supply depots.",
      buttonLabel: "Got It!"
    },
    bridge_inspect: {
      id: "bridge_inspect",
      tag: "Infrastructure Maintenance",
      title: "Q'eswachaka Grass-Cable Bridges",
      body: "Deep Andean gorges were crossed using suspension bridges hand-woven from tough mountain grass (ichu). Over time, storms fray the ropes. Tap any damaged bridge to inspect it and dispatch builders with fresh grass cables from your nearest Tambo!",
      realWorldTitle: "Real-World Engineering",
      realWorldBody: "Placing a Tambo near key bridges lets repair crews arrive much faster. Modern transit agencies likewise stage emergency repair depots right beside critical bridges and tunnels.",
      buttonLabel: "Inspect & Repair"
    },
    storm_washout: {
      id: "storm_washout",
      tag: "Weather Alert!",
      title: "Mountain Storms & Landslides",
      body: "Sudden Andean storms can wash out highland roads or snap bridge cables mid-relay! When storm clouds strike a tile, tap the damaged spot right away to send builders and grass cables from the nearest Tambo.",
      realWorldTitle: "Real-World Resilience",
      realWorldBody: "Engineers protect vital roads with preventative maintenance and rapid-response crews so communities stay connected even during harsh weather.",
      buttonLabel: "Ready to Respond!"
    },
    network_redundancy: {
      id: "network_redundancy",
      tag: "Advanced Logistics",
      title: "Network Redundancy & Alternate Routes",
      body: "In Condor Gorge, multiple golden road paths link Cusco to the coast. If a landslide blocks one canyon bridge, you can either dispatch builders to repair it OR rotate junctions to route your Chasqui around the washout!",
      realWorldTitle: "Real-World Systems Design",
      realWorldBody: 'Having backup paths is called "redundancy." Both power grids and the internet use redundant loops so one broken link never shuts down the whole network.',
      buttonLabel: "Master the Network"
    }
  };
  var KHIPU_KNOTS = [
    {
      id: "knot_pisac",
      name: "Single Knot of Pisac",
      regionName: "Sacred Valley",
      meaning: "Represents the tens place in Inca harvest ledgers.",
      colorHex: "#f6c953"
    },
    {
      id: "knot_ollanta",
      name: "Long Knot of Ollanta",
      regionName: "Sacred Valley",
      meaning: "Coiled turns counting 2 through 9 grain storehouses.",
      colorHex: "#e06b42"
    },
    {
      id: "knot_machu",
      name: "Figure-Eight Sun Knot",
      regionName: "Sacred Valley",
      meaning: "Marks a single ceremonial calendar milestone.",
      colorHex: "#4fb87a"
    },
    {
      id: "knot_puno",
      name: "Indigo Lake Cord",
      regionName: "High Altiplano",
      meaning: "Records highland alpaca herds around Lake Titicaca.",
      colorHex: "#4f8be0"
    },
    {
      id: "knot_tiwanaku",
      name: "Altiplano Pass Marker",
      regionName: "High Altiplano",
      meaning: "Tracks stone masonry crews across high mountain passes.",
      colorHex: "#d4a64a"
    },
    {
      id: "knot_chucuito",
      name: "Storm-Watch Braid",
      regionName: "High Altiplano",
      meaning: "Urgent weather dispatch alerting regional governors.",
      colorHex: "#c95c7c"
    },
    {
      id: "knot_nazca",
      name: "Desert Weaver Cord",
      regionName: "Coastal Desert",
      meaning: "Cotton and coastal dye tribute ledger from the valleys.",
      colorHex: "#e6b873"
    },
    {
      id: "knot_paracas",
      name: "Ocean Tide Knot",
      regionName: "Coastal Desert",
      meaning: "Dried fish and sea-shell courier tally bound for Cusco.",
      colorHex: "#44b3c2"
    },
    {
      id: "knot_pachacamac",
      name: "Imperial Relay Seal",
      regionName: "Coastal Desert",
      meaning: "Master Superintendent seal completing the Qhapaq \xD1an!",
      colorHex: "#f6c953"
    }
  ];
  var GLOSSARY = [
    {
      term: "Qhapaq \xD1an",
      pronunciation: "KAH-pahk NYAHN",
      definition: 'The "Royal Road" \u2014 a 40,000-kilometer network of stone roads, stairways, and bridges uniting the Inca Empire.'
    },
    {
      term: "Chasqui",
      pronunciation: "CHAHS-kee",
      definition: "A swift, highly trained Inca relay runner who sprinted between waystations carrying messages and small parcels."
    },
    {
      term: "Tambo",
      pronunciation: "TAHM-boh",
      definition: "A roadside waystation stocked with food, fresh runners, and repair supplies, spaced closer together in steep mountains."
    },
    {
      term: "Khipu",
      pronunciation: "KEE-poo",
      definition: "A recording device made of colored wool or cotton cords with carefully spaced knots used to store numbers and reports."
    },
    {
      term: "Q'eswachaka",
      pronunciation: "kehs-wah-CHAH-kah",
      definition: "A hand-woven suspension bridge made from twisted mountain ichu grass cables, rebuilt by communities every year."
    },
    {
      term: "Relay Spacing",
      pronunciation: "Engineering Concept",
      definition: "Placing stations closer where terrain is harder (steep climbs, thin air) so runners or vehicles never run out of energy."
    },
    {
      term: "Redundancy",
      pronunciation: "Engineering Concept",
      definition: "Building backup routes so that if a storm washes out one road or bridge, messages can still get through safely."
    }
  ];

  // src/data/regions.ts
  var REGIONS = [
    {
      id: "sacred_valley",
      index: 0,
      name: "Sacred Valley",
      subtitle: "Urubamba Terraces \u2022 Learn road circuits, Tambos & bridges",
      backgroundKey: "bg_sacred_valley",
      cols: 7,
      rows: 5,
      startingSupplies: 3,
      unlockStarsRequired: 0,
      realWorldLesson: "You mastered Relay Spacing! Placing Tambos on steep passes keeps runners fresh, just like spacing highway service stations on mountain climbs.",
      tiles: [
        // Row 0 (decorative mountains / upper margin)
        { col: 0, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 1, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 2, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 3, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 4, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 5, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 6, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        // Row 1 (Upper bridge route to Ollantaytambo)
        { col: 0, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 1, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 2, row: 1, kind: "road", shape: "corner", initialRotation: 2, altitude: "highland" },
        // needs rot=1 (E,S)
        { col: 3, row: 1, kind: "road", shape: "straight", initialRotation: 1, altitude: "highland" },
        // needs rot=0 (W,E)
        { col: 4, row: 1, kind: "bridge", shape: "straight", initialRotation: 0, altitude: "valley", fixed: true, label: "Q'eswachaka" },
        { col: 5, row: 1, kind: "road", shape: "straight", initialRotation: 1, altitude: "valley" },
        // needs rot=0 (W,E)
        { col: 6, row: 1, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "ollanta", label: "Ollanta" },
        // Row 2 (Main Cusco -> Pisac tutorial trunk)
        { col: 0, row: 2, kind: "cusco", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, label: "Cusco" },
        { col: 1, row: 2, kind: "road", shape: "tee", initialRotation: 1, altitude: "highland" },
        // 1 click -> rot=2 (E,S,W)
        { col: 2, row: 2, kind: "road", shape: "tee", initialRotation: 0, altitude: "pass" },
        // connects W, N, E! Tutorial Tambo spot
        { col: 3, row: 2, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "highland", fixed: true, outpostId: "pisac", label: "Pisac" },
        { col: 4, row: 2, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 5, row: 2, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 6, row: 2, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        // Row 3 (Lower route to Machu Terrace)
        { col: 0, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 1, row: 3, kind: "road", shape: "corner", initialRotation: 3, altitude: "highland" },
        // needs rot=0 (N,E)
        { col: 2, row: 3, kind: "road", shape: "straight", initialRotation: 1, altitude: "valley" },
        // needs rot=0 (W,E)
        { col: 3, row: 3, kind: "road", shape: "tee", initialRotation: 2, altitude: "pass" },
        // rot=0 (W,N,E) links Pisac too
        { col: 4, row: 3, kind: "road", shape: "straight", initialRotation: 1, altitude: "highland" },
        // needs rot=0 (W,E)
        { col: 5, row: 3, kind: "road", shape: "straight", initialRotation: 0, altitude: "valley" },
        { col: 6, row: 3, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "machu", label: "Machu" },
        // Row 4 (decorative lower margin)
        { col: 0, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 1, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 2, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 3, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 4, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 5, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 6, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true }
      ],
      dispatches: [
        {
          id: "sv_1",
          khipuName: "Harvest Ledger",
          khipuType: "Single Knot Record",
          targetOutpostId: "pisac",
          targetName: "Pisac",
          timeLimitSec: 120,
          knotRewardId: "knot_pisac"
        },
        {
          id: "sv_2",
          khipuName: "Granary Census",
          khipuType: "Long Knot Record",
          targetOutpostId: "ollanta",
          targetName: "Ollanta",
          timeLimitSec: 105,
          knotRewardId: "knot_ollanta",
          preDamageCoord: { col: 4, row: 1 },
          introConceptId: "bridge_inspect"
        },
        {
          id: "sv_3",
          khipuName: "Solstice Calendar",
          khipuType: "Sun Knot Record",
          targetOutpostId: "machu",
          targetName: "Machu",
          timeLimitSec: 100,
          knotRewardId: "knot_machu",
          stormTriggerAtSec: 12,
          stormTargetCoord: { col: 4, row: 3 },
          introConceptId: "storm_washout"
        }
      ]
    },
    {
      id: "high_altiplano",
      index: 1,
      name: "High Altiplano",
      subtitle: "Lake Titicaca \u2022 Thin-air passes & sudden mountain storms",
      backgroundKey: "bg_altiplano",
      cols: 7,
      rows: 5,
      startingSupplies: 4,
      unlockStarsRequired: 1,
      realWorldLesson: "High-altitude passes drain stamina twice as fast! Positioning Tambos right before bridges also cuts emergency repair times in half.",
      tiles: [
        // Row 0
        { col: 0, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 1, row: 0, kind: "road", shape: "corner", initialRotation: 2, altitude: "pass" },
        // rot=1 (E,S)
        { col: 2, row: 0, kind: "road", shape: "straight", initialRotation: 1, altitude: "pass" },
        // rot=0 (W,E)
        { col: 3, row: 0, kind: "bridge", shape: "straight", initialRotation: 0, altitude: "highland", fixed: true, label: "North Bridge" },
        { col: 4, row: 0, kind: "road", shape: "straight", initialRotation: 1, altitude: "highland" },
        { col: 5, row: 0, kind: "road", shape: "straight", initialRotation: 0, altitude: "highland" },
        { col: 6, row: 0, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "puno", label: "Puno Pier" },
        // Row 1
        { col: 0, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 1, row: 1, kind: "road", shape: "straight", initialRotation: 0, altitude: "highland" },
        // rot=1 (N,S)
        { col: 2, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 3, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 4, row: 1, kind: "road", shape: "corner", initialRotation: 0, altitude: "pass" },
        // optional link
        { col: 5, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 6, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        // Row 2
        { col: 0, row: 2, kind: "cusco", shape: "cross", initialRotation: 0, altitude: "highland", fixed: true, label: "Cusco Gate" },
        { col: 1, row: 2, kind: "road", shape: "cross", initialRotation: 0, altitude: "highland" },
        { col: 2, row: 2, kind: "road", shape: "straight", initialRotation: 1, altitude: "pass" },
        // rot=0 (W,E)
        { col: 3, row: 2, kind: "road", shape: "tee", initialRotation: 3, altitude: "pass" },
        // rot=2 (E,S,W)
        { col: 4, row: 2, kind: "road", shape: "straight", initialRotation: 1, altitude: "pass" },
        { col: 5, row: 2, kind: "road", shape: "straight", initialRotation: 0, altitude: "highland" },
        { col: 6, row: 2, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "highland", fixed: true, outpostId: "tiwanaku", label: "Tiwanaku" },
        // Row 3
        { col: 0, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 1, row: 3, kind: "road", shape: "straight", initialRotation: 0, altitude: "highland" },
        // rot=1 (N,S)
        { col: 2, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 3, row: 3, kind: "road", shape: "straight", initialRotation: 0, altitude: "pass" },
        // rot=1 (N,S)
        { col: 4, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 5, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 6, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        // Row 4
        { col: 0, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 1, row: 4, kind: "road", shape: "corner", initialRotation: 2, altitude: "highland" },
        // rot=0 (N,E)
        { col: 2, row: 4, kind: "road", shape: "straight", initialRotation: 1, altitude: "highland" },
        { col: 3, row: 4, kind: "road", shape: "tee", initialRotation: 1, altitude: "highland" },
        // rot=0 (W,N,E)
        { col: 4, row: 4, kind: "bridge", shape: "straight", initialRotation: 0, altitude: "valley", fixed: true, label: "South Bridge" },
        { col: 5, row: 4, kind: "road", shape: "straight", initialRotation: 1, altitude: "valley" },
        { col: 6, row: 4, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "chucuito", label: "Chucuito" }
      ],
      dispatches: [
        {
          id: "ha_1",
          khipuName: "Alpaca Herd Tally",
          khipuType: "Indigo Lake Cord",
          targetOutpostId: "puno",
          targetName: "Puno Pier",
          timeLimitSec: 100,
          knotRewardId: "knot_puno",
          preDamageCoord: { col: 3, row: 0 }
        },
        {
          id: "ha_2",
          khipuName: "Masonry Decree",
          khipuType: "Altiplano Pass Marker",
          targetOutpostId: "tiwanaku",
          targetName: "Tiwanaku",
          timeLimitSec: 95,
          knotRewardId: "knot_tiwanaku",
          stormTriggerAtSec: 14,
          stormTargetCoord: { col: 4, row: 2 }
        },
        {
          id: "ha_3",
          khipuName: "Storm-Watch Alert",
          khipuType: "Storm-Watch Braid",
          targetOutpostId: "chucuito",
          targetName: "Chucuito",
          timeLimitSec: 95,
          knotRewardId: "knot_chucuito",
          stormTriggerAtSec: 10,
          stormTargetCoord: { col: 4, row: 4 }
        }
      ]
    },
    {
      id: "coastal_gorge",
      index: 2,
      name: "Coastal Desert",
      subtitle: "Condor Gorge \u2022 Redundant routes & master logistics",
      backgroundKey: "bg_coastal_gorge",
      cols: 7,
      rows: 5,
      startingSupplies: 4,
      unlockStarsRequired: 2,
      realWorldLesson: "Congratulations, Master Superintendent! You built a resilient, redundant road network capable of surviving storms and crossing every Andean climate.",
      tiles: [
        // Row 0 (Upper canyon loop)
        { col: 0, row: 0, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 1, row: 0, kind: "road", shape: "corner", initialRotation: 3, altitude: "highland" },
        // rot=1 (E,S)
        { col: 2, row: 0, kind: "road", shape: "straight", initialRotation: 1, altitude: "pass" },
        { col: 3, row: 0, kind: "bridge", shape: "straight", initialRotation: 0, altitude: "highland", fixed: true, label: "Condor Span" },
        { col: 4, row: 0, kind: "road", shape: "tee", initialRotation: 1, altitude: "highland" },
        // rot=2 (E,S,W)
        { col: 5, row: 0, kind: "road", shape: "straight", initialRotation: 1, altitude: "valley" },
        { col: 6, row: 0, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "nazca", label: "Nazca" },
        // Row 1
        { col: 0, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 1, row: 1, kind: "road", shape: "straight", initialRotation: 0, altitude: "highland" },
        // rot=1 (N,S)
        { col: 2, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 3, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "pass", fixed: true },
        { col: 4, row: 1, kind: "road", shape: "straight", initialRotation: 0, altitude: "highland" },
        // rot=1 (N,S)
        { col: 5, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 6, row: 1, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        // Row 2 (Central spine with redundant connections north & south)
        { col: 0, row: 2, kind: "cusco", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, label: "Cusco West" },
        { col: 1, row: 2, kind: "road", shape: "cross", initialRotation: 0, altitude: "highland" },
        { col: 2, row: 2, kind: "road", shape: "straight", initialRotation: 1, altitude: "pass" },
        { col: 3, row: 2, kind: "road", shape: "straight", initialRotation: 1, altitude: "pass" },
        { col: 4, row: 2, kind: "road", shape: "cross", initialRotation: 0, altitude: "highland" },
        { col: 5, row: 2, kind: "road", shape: "straight", initialRotation: 1, altitude: "valley" },
        { col: 6, row: 2, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "paracas", label: "Paracas" },
        // Row 3
        { col: 0, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 1, row: 3, kind: "road", shape: "straight", initialRotation: 0, altitude: "valley" },
        // rot=1 (N,S)
        { col: 2, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 3, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "highland", fixed: true },
        { col: 4, row: 3, kind: "road", shape: "straight", initialRotation: 0, altitude: "valley" },
        // rot=1 (N,S)
        { col: 5, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 6, row: 3, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        // Row 4 (Lower coastal bridge loop)
        { col: 0, row: 4, kind: "blocked", shape: "end", initialRotation: 0, altitude: "valley", fixed: true },
        { col: 1, row: 4, kind: "road", shape: "corner", initialRotation: 2, altitude: "valley" },
        // rot=0 (N,E)
        { col: 2, row: 4, kind: "road", shape: "straight", initialRotation: 1, altitude: "highland" },
        { col: 3, row: 4, kind: "bridge", shape: "straight", initialRotation: 0, altitude: "valley", fixed: true, label: "Oasis Span" },
        { col: 4, row: 4, kind: "road", shape: "tee", initialRotation: 2, altitude: "valley" },
        // rot=0 (W,N,E)
        { col: 5, row: 4, kind: "road", shape: "straight", initialRotation: 1, altitude: "valley" },
        { col: 6, row: 4, kind: "outpost", shape: "cross", initialRotation: 0, altitude: "valley", fixed: true, outpostId: "pachacamac", label: "Pachacamac" }
      ],
      dispatches: [
        {
          id: "cg_1",
          khipuName: "Coastal Dye Tribute",
          khipuType: "Desert Weaver Cord",
          targetOutpostId: "nazca",
          targetName: "Nazca",
          timeLimitSec: 95,
          knotRewardId: "knot_nazca",
          preDamageCoord: { col: 3, row: 0 },
          introConceptId: "network_redundancy"
        },
        {
          id: "cg_2",
          khipuName: "Harbor Tide Tally",
          khipuType: "Ocean Tide Knot",
          targetOutpostId: "paracas",
          targetName: "Paracas",
          timeLimitSec: 90,
          knotRewardId: "knot_paracas",
          stormTriggerAtSec: 12,
          stormTargetCoord: { col: 3, row: 2 }
        },
        {
          id: "cg_3",
          khipuName: "Imperial Royal Seal",
          khipuType: "Imperial Relay Seal",
          targetOutpostId: "pachacamac",
          targetName: "Pachacamac",
          timeLimitSec: 90,
          knotRewardId: "knot_pachacamac",
          stormTriggerAtSec: 10,
          stormTargetCoord: { col: 3, row: 4 }
        }
      ]
    }
  ];

  // src/systems/routing.ts
  var BASE_PORTS = {
    straight: ["W", "E"],
    corner: ["N", "E"],
    tee: ["W", "N", "E"],
    cross: ["N", "E", "S", "W"],
    end: ["E"]
  };
  var DIR_ORDER = ["N", "E", "S", "W"];
  var OPPOSITE = {
    N: "S",
    E: "W",
    S: "N",
    W: "E"
  };
  var DELTA = {
    N: { dc: 0, dr: -1 },
    E: { dc: 1, dr: 0 },
    S: { dc: 0, dr: 1 },
    W: { dc: -1, dr: 0 }
  };
  function rotateDir(dir, steps) {
    const idx = DIR_ORDER.indexOf(dir);
    return DIR_ORDER[(idx + (steps % 4 + 4)) % 4];
  }
  function getOpenDirections(tile) {
    if (tile.kind === "blocked") return [];
    const base = BASE_PORTS[tile.shape];
    return base.map((d) => rotateDir(d, tile.rotation));
  }
  function tileKey(col, row) {
    return `${col},${row}`;
  }
  function evaluateNetwork(grid, cols, rows, targetOutpostId) {
    let cusco = null;
    let target = null;
    for (const t of grid.values()) {
      t.powered = false;
      t.minStaminaRemaining = -1;
      if (t.kind === "cusco") cusco = t;
      if (t.outpostId === targetOutpostId) target = t;
    }
    if (!cusco || !target) {
      return {
        connectedToTarget: false,
        staminaSafe: false,
        damagedOnRoute: false,
        bestPath: [],
        safePath: [],
        firstWindedTile: null
      };
    }
    const getNeighbors = (tile, allowDamaged) => {
      if (!allowDamaged && tile.damaged) return [];
      const dirs = getOpenDirections(tile);
      const out = [];
      for (const d of dirs) {
        const nc = tile.col + DELTA[d].dc;
        const nr = tile.row + DELTA[d].dr;
        if (nc < 0 || nc >= cols || nr < 0 || nr >= rows) continue;
        const nb = grid.get(tileKey(nc, nr));
        if (!nb || nb.kind === "blocked") continue;
        if (!allowDamaged && nb.damaged) continue;
        if (getOpenDirections(nb).includes(OPPOSITE[d])) {
          out.push(nb);
        }
      }
      return out;
    };
    const visited = /* @__PURE__ */ new Set([tileKey(cusco.col, cusco.row)]);
    const parent = /* @__PURE__ */ new Map();
    const queue = [cusco];
    cusco.powered = true;
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const nb of getNeighbors(cur, false)) {
        const k = tileKey(nb.col, nb.row);
        if (!visited.has(k)) {
          visited.add(k);
          nb.powered = true;
          parent.set(k, tileKey(cur.col, cur.row));
          queue.push(nb);
        }
      }
    }
    let damagedOnRoute = false;
    const targetKey = tileKey(target.col, target.row);
    if (!visited.has(targetKey)) {
      const visDmg = /* @__PURE__ */ new Set([tileKey(cusco.col, cusco.row)]);
      const qDmg = [cusco];
      while (qDmg.length > 0) {
        const cur = qDmg.shift();
        if (cur === target) {
          damagedOnRoute = true;
          break;
        }
        for (const nb of getNeighbors(cur, true)) {
          const k = tileKey(nb.col, nb.row);
          if (!visDmg.has(k)) {
            visDmg.add(k);
            qDmg.push(nb);
          }
        }
      }
    }
    const bestArrival = /* @__PURE__ */ new Map();
    const bestDepart = /* @__PURE__ */ new Map();
    const safeParent = /* @__PURE__ */ new Map();
    const cuscoKey = tileKey(cusco.col, cusco.row);
    bestArrival.set(cuscoKey, 100);
    bestDepart.set(cuscoKey, 100);
    cusco.minStaminaRemaining = 100;
    const pq = [
      { key: cuscoKey, departStamina: 100 }
    ];
    while (pq.length > 0) {
      pq.sort((a, b) => b.departStamina - a.departStamina);
      const { key, departStamina } = pq.shift();
      if (departStamina < (bestDepart.get(key) ?? -1)) continue;
      const cur = grid.get(key);
      for (const nb of getNeighbors(cur, false)) {
        const nk = tileKey(nb.col, nb.row);
        const cost = ALTITUDE_STAMINA_COST[nb.altitude];
        const arrivalStamina = departStamina - cost;
        if (arrivalStamina < 0) continue;
        const prevArrival = bestArrival.get(nk) ?? -1;
        if (arrivalStamina > prevArrival) {
          bestArrival.set(nk, arrivalStamina);
          nb.minStaminaRemaining = arrivalStamina;
          safeParent.set(nk, key);
        }
        const nextDepart = nb.hasTambo || nb.kind === "cusco" ? 100 : arrivalStamina;
        if (nextDepart > (bestDepart.get(nk) ?? -1)) {
          bestDepart.set(nk, nextDepart);
          pq.push({ key: nk, departStamina: nextDepart });
        }
      }
    }
    const reconstruct = (pMap) => {
      if (!pMap.has(targetKey)) return [];
      const path = [];
      let curKey = targetKey;
      while (curKey) {
        const t = grid.get(curKey);
        if (t) path.unshift(t);
        if (curKey === cuscoKey) break;
        curKey = pMap.get(curKey);
      }
      return path;
    };
    const connectedToTarget = visited.has(targetKey);
    const bestPath = connectedToTarget ? reconstruct(parent) : [];
    const safePath = bestArrival.has(targetKey) ? reconstruct(safeParent) : [];
    const staminaSafe = safePath.length > 0;
    let firstWindedTile = null;
    if (connectedToTarget && !staminaSafe && bestPath.length > 1) {
      let stamina = 100;
      for (let i = 1; i < bestPath.length; i++) {
        const step = bestPath[i];
        stamina -= ALTITUDE_STAMINA_COST[step.altitude];
        if (stamina < 0) {
          firstWindedTile = step;
          break;
        }
        if (step.hasTambo) stamina = 100;
      }
    }
    return {
      connectedToTarget,
      staminaSafe,
      damagedOnRoute,
      bestPath,
      safePath,
      firstWindedTile
    };
  }
  function findNearestRepairOrigin(grid, target) {
    let best = null;
    let bestDist = Infinity;
    for (const t of grid.values()) {
      if (t.hasTambo || t.kind === "cusco") {
        const d = Math.abs(t.col - target.col) + Math.abs(t.row - target.row);
        if (d < bestDist) {
          bestDist = d;
          best = t;
        }
      }
    }
    return best ? { origin: best, distTiles: bestDist } : null;
  }

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // src/systems/storage.ts
  var SAVE_KEY = "chasqui_relay_save_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    unlockedRegionIndex: 0,
    regionStars: {},
    collectedKnots: [],
    seenConcepts: [],
    tutorialCompleted: false,
    totalDeliveries: 0
  };
  async function hydrateSave() {
    const raw = await loadState(SAVE_KEY, DEFAULT_SAVE);
    if (!raw || typeof raw !== "object") {
      return structuredClone(DEFAULT_SAVE);
    }
    return {
      schemaVersion: 1,
      unlockedRegionIndex: Number.isFinite(raw.unlockedRegionIndex) ? Math.max(0, Math.min(2, Number(raw.unlockedRegionIndex))) : 0,
      regionStars: raw.regionStars && typeof raw.regionStars === "object" ? { ...raw.regionStars } : {},
      collectedKnots: Array.isArray(raw.collectedKnots) ? [...raw.collectedKnots] : [],
      seenConcepts: Array.isArray(raw.seenConcepts) ? [...raw.seenConcepts] : [],
      tutorialCompleted: Boolean(raw.tutorialCompleted),
      totalDeliveries: Number.isFinite(raw.totalDeliveries) ? Number(raw.totalDeliveries) : 0
    };
  }
  async function persistSave(data) {
    try {
      await saveState(SAVE_KEY, data);
    } catch {
    }
  }
  function bindAutoSave(getSnapshot) {
    return registerAutoSave(() => ({ [SAVE_KEY]: getSnapshot() }), {
      intervalMs: 12e3
    });
  }
  function countTotalStars(data) {
    return Object.values(data.regionStars).reduce(
      (sum, s) => sum + (Number.isFinite(s) ? s : 0),
      0
    );
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    audio;
    hud;
    save;
    screenMode = "title";
    pausedByModal = false;
    regionIndex = 0;
    region;
    dispatchIndex = 0;
    supplies = 3;
    score = 0;
    lives = 3;
    toolMode = "rotate";
    tutorialStep = 0;
    // 0=rotate, 1=place tambo, 2=send runner, 3=done
    grid = /* @__PURE__ */ new Map();
    visuals = /* @__PURE__ */ new Map();
    lastEval = {
      connectedToTarget: false,
      staminaSafe: false,
      damagedOnRoute: false,
      bestPath: [],
      safePath: [],
      firstWindedTile: null
    };
    bgImage;
    boardContainer;
    fxContainer;
    pulseGfx;
    tileSize = 96;
    boardOriginX = 0;
    boardOriginY = 0;
    dispatchRemainingSec = 90;
    dispatchElapsedSec = 0;
    stormTriggeredForDispatch = false;
    regionTimeBonusAccum = 0;
    activeRunner = null;
    activeRepairs = [];
    titleDemoRunner;
    titleDemoPhase = 0;
    pulseTime = 0;
    runOrigin = [0.5, 0.92];
    cheerOrigin = [0.5, 0.92];
    hasRunAnim = false;
    hasCheerAnim = false;
    cursorCol = 1;
    cursorRow = 2;
    resizeHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      const reg = this.registry.get("services");
      this.audio = data?.audio ?? reg.audio;
      this.hud = data?.hud ?? reg.hud;
      this.save = data?.save ?? reg.save;
      this.screenMode = "title";
      this.pausedByModal = false;
      this.activeRunner = null;
      this.activeRepairs = [];
      this.bgImage = void 0;
      this.titleDemoRunner = void 0;
    }
    preload() {
      this.load.image("bg_sacred_valley", "assets/backgrounds/map_sacred_valley.png");
      this.load.image("bg_altiplano", "assets/backgrounds/map_altiplano.png");
      this.load.image("bg_coastal_gorge", "assets/backgrounds/map_coastal_gorge.png");
      this.load.image("cusco_hub", "assets/sprites/cusco_hub.png");
      this.load.image("tambo_station", "assets/sprites/tambo_station.png");
      this.load.image("outpost_city", "assets/sprites/outpost_city.png");
      this.load.image("khipu_knot", "assets/sprites/khipu_knot.png");
      this.load.image("chasqui_idle", "assets/chasqui_idle.png");
      this.load.spritesheet("bridge_states", "assets/sprites/bridge_states_2x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.pack("chasqui_run_pack", "assets/chasqui_run/pack.json");
      this.load.pack("chasqui_cheer_pack", "assets/chasqui_cheer/pack.json");
    }
    create() {
      this.parseAnimMetadata();
      this.boardContainer = this.add.container(0, 0).setDepth(10);
      this.pulseGfx = this.add.graphics().setDepth(15);
      this.fxContainer = this.add.container(0, 0).setDepth(25);
      this.loadRegion(0, true);
      this.layoutScene();
      this.spawnTitleDemoRunner();
      this.resizeHandler = () => this.layoutScene();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.input.keyboard?.on("keydown-SPACE", () => {
        if (this.screenMode !== "playing" || this.pausedByModal || this.hud.isModalOpen()) return;
        if (this.lastEval.staminaSafe) {
          this.trySendRunner();
        } else {
          const cur = this.grid.get(tileKey(this.cursorCol, this.cursorRow));
          if (cur) this.onTileTapped(cur);
        }
      });
      this.input.keyboard?.on("keydown-ENTER", () => {
        if (this.screenMode !== "playing" || this.pausedByModal || this.hud.isModalOpen()) return;
        if (this.lastEval.staminaSafe) {
          this.trySendRunner();
        } else {
          const cur = this.grid.get(tileKey(this.cursorCol, this.cursorRow));
          if (cur) this.onTileTapped(cur);
        }
      });
      const moveCursor = (dc, dr) => {
        if (this.screenMode !== "playing" || this.pausedByModal || this.hud.isModalOpen()) return;
        this.cursorCol = import_phaser.default.Math.Clamp(this.cursorCol + dc, 0, (this.region?.cols ?? 7) - 1);
        this.cursorRow = import_phaser.default.Math.Clamp(this.cursorRow + dr, 0, (this.region?.rows ?? 5) - 1);
        this.syncWindowHandle();
      };
      this.input.keyboard?.on("keydown-LEFT", () => moveCursor(-1, 0));
      this.input.keyboard?.on("keydown-RIGHT", () => moveCursor(1, 0));
      this.input.keyboard?.on("keydown-UP", () => moveCursor(0, -1));
      this.input.keyboard?.on("keydown-DOWN", () => moveCursor(0, 1));
      this.input.keyboard?.on("keydown-A", () => moveCursor(-1, 0));
      this.input.keyboard?.on("keydown-D", () => moveCursor(1, 0));
      this.input.keyboard?.on("keydown-W", () => moveCursor(0, -1));
      this.input.keyboard?.on("keydown-S", () => moveCursor(0, 1));
      this.input.keyboard?.on("keydown-T", () => {
        if (this.screenMode === "playing" && !this.pausedByModal && !this.hud.isModalOpen()) {
          this.setToolMode(this.toolMode === "tambo" ? "rotate" : "tambo");
        }
      });
      this.hud.markSceneReady();
      this.syncWindowHandle();
    }
    parseAnimMetadata() {
      const runMeta = this.cache.json.get("chasqui_run__anims");
      if (runMeta && this.anims.exists("chasqui_run")) {
        this.hasRunAnim = true;
        if (Array.isArray(runMeta.origin) && runMeta.origin.length === 2) {
          this.runOrigin = [runMeta.origin[0], runMeta.origin[1]];
        }
      }
      const cheerMeta = this.cache.json.get("chasqui_cheer__anims");
      if (cheerMeta && this.anims.exists("chasqui_cheer")) {
        this.hasCheerAnim = true;
        if (Array.isArray(cheerMeta.origin) && cheerMeta.origin.length === 2) {
          this.cheerOrigin = [cheerMeta.origin[0], cheerMeta.origin[1]];
        }
      }
    }
    spawnTitleDemoRunner() {
      if (this.titleDemoRunner) {
        this.titleDemoRunner.destroy();
        this.titleDemoRunner = void 0;
      }
      const tex = this.hasRunAnim ? "chasqui_run__f000" : "chasqui_idle";
      const runner = this.add.sprite(0, 0, tex).setDepth(22);
      if (this.hasRunAnim) {
        runner.setOrigin(this.runOrigin[0], this.runOrigin[1]);
        runner.play("chasqui_run");
      } else {
        runner.setOrigin(0.5, 0.85);
      }
      this.titleDemoRunner = runner;
    }
    startGameFromTitle() {
      void this.audio.initAndUnlock();
      this.audio.play("ui", 0.7);
      if (this.titleDemoRunner) {
        this.titleDemoRunner.destroy();
        this.titleDemoRunner = void 0;
      }
      this.screenMode = "playing";
      this.hud.showPlaying();
      this.loadRegion(0, false);
      this.syncWindowHandle();
    }
    selectRegion(idx) {
      void this.audio.initAndUnlock();
      this.screenMode = "playing";
      this.hud.showPlaying();
      this.loadRegion(Math.max(0, Math.min(REGIONS.length - 1, idx)), false);
      this.syncWindowHandle();
    }
    setToolMode(mode) {
      this.toolMode = mode;
      this.hud.updateToolMode(mode, this.supplies);
      this.redrawAllTiles();
      this.updateTutorialCoach();
      this.syncWindowHandle();
    }
    setModalPaused(paused) {
      this.pausedByModal = paused;
    }
    getCurrentSave() {
      return this.save;
    }
    loadRegion(idx, isTitlePreview) {
      this.regionIndex = idx;
      this.region = REGIONS[idx];
      this.dispatchIndex = 0;
      this.supplies = this.region.startingSupplies;
      this.toolMode = "rotate";
      this.regionTimeBonusAccum = 0;
      this.clearRunnerAndRepairs();
      this.tutorialStep = idx === 0 && !this.save.tutorialCompleted ? 0 : 3;
      if (this.bgImage) {
        this.bgImage.setTexture(this.region.backgroundKey);
      } else {
        this.bgImage = this.add.image(0, 0, this.region.backgroundKey).setOrigin(0.5, 0.5).setDepth(0);
      }
      this.grid.clear();
      this.boardContainer.removeAll(true);
      this.visuals.clear();
      for (const bp of this.region.tiles) {
        const state = {
          col: bp.col,
          row: bp.row,
          kind: bp.kind,
          shape: bp.shape,
          rotation: bp.initialRotation,
          altitude: bp.altitude,
          fixed: Boolean(bp.fixed),
          label: bp.label,
          outpostId: bp.outpostId,
          hasTambo: Boolean(bp.hasInitialTambo),
          damaged: Boolean(bp.startsDamaged),
          repairProgress: 0,
          isRepairing: false,
          powered: false,
          minStaminaRemaining: -1
        };
        this.grid.set(tileKey(bp.col, bp.row), state);
        this.createTileVisual(state);
      }
      this.layoutScene();
      this.setupDispatch(0, isTitlePreview);
    }
    createTileVisual(tile) {
      const container = this.add.container(0, 0);
      const plateGfx = this.add.graphics();
      const roadGfx = this.add.graphics();
      const overlayGfx = this.add.graphics();
      container.add([plateGfx, roadGfx, overlayGfx]);
      const vis = {
        container,
        plateGfx,
        roadGfx,
        overlayGfx
      };
      if (tile.kind === "bridge") {
        const sp = this.add.sprite(0, 0, "bridge_states", tile.damaged ? 1 : 0);
        sp.setOrigin(0.5, 0.5);
        container.add(sp);
        vis.bridgeSprite = sp;
      } else if (tile.kind === "cusco") {
        const img = this.add.image(0, -4, "cusco_hub").setOrigin(0.5, 0.5);
        container.add(img);
        vis.hubSprite = img;
      } else if (tile.kind === "outpost") {
        const img = this.add.image(0, -4, "outpost_city").setOrigin(0.5, 0.5);
        container.add(img);
        vis.hubSprite = img;
      }
      if (tile.kind === "road") {
        const tambo = this.add.image(0, -2, "tambo_station").setOrigin(0.5, 0.5).setVisible(tile.hasTambo);
        container.add(tambo);
        vis.tamboSprite = tambo;
      }
      if (tile.label) {
        const lbl = this.add.text(0, 34, tile.label, {
          fontFamily: "VarelaUI, sans-serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fff8ea",
          backgroundColor: "rgba(19, 29, 51, 0.84)",
          padding: { left: 5, right: 5, top: 2, bottom: 2 }
        }).setOrigin(0.5, 0.5);
        container.add(lbl);
        vis.labelText = lbl;
      }
      if (tile.kind !== "blocked") {
        const stam = this.add.text(0, -28, "", {
          fontFamily: "VarelaUI, sans-serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#f7eedb",
          backgroundColor: "rgba(19, 29, 51, 0.8)",
          padding: { left: 4, right: 4, top: 1, bottom: 1 }
        }).setOrigin(0.5, 0.5).setVisible(false);
        container.add(stam);
        vis.staminaText = stam;
        const alert = this.add.text(0, -32, "\u26A0 TAP REPAIR", {
          fontFamily: "VarelaUI, sans-serif",
          fontSize: "10.5px",
          fontStyle: "bold",
          color: "#fff7ed",
          backgroundColor: "#b91c1c",
          padding: { left: 5, right: 5, top: 2, bottom: 2 }
        }).setOrigin(0.5, 0.5).setVisible(false);
        container.add(alert);
        vis.alertText = alert;
        container.setSize(this.tileSize, this.tileSize);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerdown", () => this.onTileTapped(tile));
      }
      this.boardContainer.add(container);
      this.visuals.set(tileKey(tile.col, tile.row), vis);
    }
    setupDispatch(index, isTitlePreview) {
      this.dispatchIndex = index;
      const disp = this.currentDispatch();
      this.dispatchRemainingSec = disp.timeLimitSec;
      this.dispatchElapsedSec = 0;
      this.stormTriggeredForDispatch = false;
      if (disp.preDamageCoord) {
        const dt = this.grid.get(tileKey(disp.preDamageCoord.col, disp.preDamageCoord.row));
        if (dt) {
          dt.damaged = true;
          dt.isRepairing = false;
          dt.repairProgress = 0;
        }
      }
      this.recomputeNetwork(false);
      this.hud.updateTopStats(this.region, this.supplies, this.save);
      this.hud.updateToolMode(this.toolMode, this.supplies);
      this.hud.updateDispatch(
        disp,
        this.dispatchRemainingSec,
        this.dispatchIndex,
        this.region.dispatches.length
      );
      this.updateTutorialCoach();
      if (!isTitlePreview && disp.introConceptId) {
        this.maybeShowConcept(disp.introConceptId);
      }
    }
    maybeShowConcept(conceptId) {
      if (this.save.seenConcepts.includes(conceptId)) return;
      const concept = CONCEPTS[conceptId];
      if (!concept) return;
      this.save.seenConcepts.push(conceptId);
      void persistSave(this.save);
      this.pausedByModal = true;
      this.hud.openConceptModal(concept, () => {
        this.pausedByModal = false;
      });
    }
    currentDispatch() {
      return this.region.dispatches[Math.min(this.dispatchIndex, this.region.dispatches.length - 1)];
    }
    layoutScene() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.bgImage) {
        this.bgImage.setPosition(w / 2, h / 2);
        const texW = this.bgImage.width || 2048;
        const texH = this.bgImage.height || 1024;
        const scale = Math.max(w / texW, h / texH);
        this.bgImage.setScale(scale);
      }
      const isNarrow = w < 680;
      const isShortLandscape = h < 460;
      const topReserve = isShortLandscape ? 82 : isNarrow ? 155 : 112;
      const bottomReserve = isShortLandscape ? 54 : isNarrow ? 128 : 88;
      const sideReserve = isNarrow ? 14 : 28;
      const availW = Math.max(240, w - sideReserve * 2);
      const availH = Math.max(200, h - topReserve - bottomReserve);
      const cols = this.region?.cols ?? 7;
      const rows = this.region?.rows ?? 5;
      this.tileSize = Math.floor(Math.min(availW / cols, availH / rows, 118));
      const boardW = this.tileSize * cols;
      const boardH = this.tileSize * rows;
      this.boardOriginX = Math.floor((w - boardW) / 2);
      this.boardOriginY = Math.floor(topReserve + (availH - boardH) / 2);
      for (const tile of this.grid.values()) {
        const vis = this.visuals.get(tileKey(tile.col, tile.row));
        if (!vis) continue;
        const cx = this.tileCenterX(tile.col);
        const cy = this.tileCenterY(tile.row);
        vis.container.setPosition(cx, cy);
        if (tile.kind !== "blocked") {
          vis.container.setSize(this.tileSize, this.tileSize);
          const hitArea = vis.container.input?.hitArea;
          if (hitArea) {
            hitArea.setSize(this.tileSize, this.tileSize);
            hitArea.setPosition(-this.tileSize / 2, -this.tileSize / 2);
          }
        }
        const spriteScale = this.tileSize * 0.82 / 256;
        if (vis.hubSprite) {
          vis.hubSprite.setScale(spriteScale * 1.12);
        }
        if (vis.tamboSprite) {
          vis.tamboSprite.setScale(spriteScale * 0.88);
        }
        if (vis.bridgeSprite) {
          vis.bridgeSprite.setScale(this.tileSize * 0.96 / 256);
        }
        if (vis.labelText) {
          vis.labelText.setPosition(0, this.tileSize * 0.37);
          vis.labelText.setFontSize(this.tileSize < 64 ? "10px" : "12px");
        }
        if (vis.staminaText) {
          vis.staminaText.setPosition(0, -this.tileSize * 0.34);
        }
        if (vis.alertText) {
          vis.alertText.setPosition(0, -this.tileSize * 0.35);
        }
      }
      this.redrawAllTiles();
    }
    tileCenterX(col) {
      return this.boardOriginX + (col + 0.5) * this.tileSize;
    }
    tileCenterY(row) {
      return this.boardOriginY + (row + 0.5) * this.tileSize;
    }
    onTileTapped(tile) {
      if (this.screenMode !== "playing" || this.pausedByModal || this.hud.isModalOpen()) return;
      if (this.activeRunner) return;
      void this.audio.initAndUnlock();
      if (tile.damaged) {
        if (!tile.isRepairing) {
          this.startRepairCrew(tile);
        }
        return;
      }
      if (this.toolMode === "tambo") {
        if (tile.kind === "road" && !tile.hasTambo && this.supplies > 0) {
          tile.hasTambo = true;
          this.supplies -= 1;
          this.audio.play("tambo", 0.82);
          this.spawnBurst(this.tileCenterX(tile.col), this.tileCenterY(tile.row), 16173395, 12);
          this.spawnFloatingText(
            this.tileCenterX(tile.col),
            this.tileCenterY(tile.row) - 18,
            "Tambo Built!",
            "#f6c953"
          );
          this.toolMode = "rotate";
          this.hud.updateTopStats(this.region, this.supplies, this.save);
          this.hud.updateToolMode(this.toolMode, this.supplies);
          if (this.tutorialStep === 1) {
            this.tutorialStep = 2;
          }
          this.recomputeNetwork(true);
          this.updateTutorialCoach();
          this.syncWindowHandle();
        } else {
          this.audio.play("ui", 0.45);
          this.spawnFloatingText(
            this.tileCenterX(tile.col),
            this.tileCenterY(tile.row) - 14,
            tile.hasTambo ? "Already a Tambo" : "Place on Road Tile",
            "#fbbf24"
          );
        }
        return;
      }
      if (!tile.fixed && tile.kind === "road") {
        tile.rotation = (tile.rotation + 1) % 4;
        this.audio.play("rotate", 0.72);
        const vis = this.visuals.get(tileKey(tile.col, tile.row));
        if (vis) {
          this.tweens.add({
            targets: vis.roadGfx,
            scaleX: 1.09,
            scaleY: 1.09,
            duration: 75,
            yoyo: true,
            ease: "Sine.easeOut"
          });
        }
        this.recomputeNetwork(true);
        if (this.tutorialStep === 0 && this.lastEval.connectedToTarget) {
          this.tutorialStep = 1;
          this.maybeShowConcept("altitude_tambo");
        }
        this.updateTutorialCoach();
        this.syncWindowHandle();
      }
    }
    startRepairCrew(tile) {
      const nearest = findNearestRepairOrigin(this.grid, tile);
      if (!nearest) return;
      tile.isRepairing = true;
      tile.repairProgress = 0;
      const duration = Math.max(1.6, Math.min(4.6, 1.2 + nearest.distTiles * 0.75));
      const ox = this.tileCenterX(nearest.origin.col);
      const oy = this.tileCenterY(nearest.origin.row);
      const tx = this.tileCenterX(tile.col);
      const ty = this.tileCenterY(tile.row);
      const lineGfx = this.add.graphics();
      const crewDot = this.add.container(ox, oy);
      const badge = this.add.circle(0, 0, 11, 3107655).setStrokeStyle(2.5, 16173395);
      const icon = this.add.text(0, 0, "\u2692", { fontSize: "12px", color: "#fff8ea" }).setOrigin(0.5, 0.5);
      crewDot.add([badge, icon]);
      this.fxContainer.add([lineGfx, crewDot]);
      this.audio.play("ui", 0.8);
      this.spawnFloatingText(
        tx,
        ty - 20,
        `Builders sent (${duration.toFixed(1)}s)`,
        "#86efac"
      );
      this.activeRepairs.push({
        target: tile,
        originX: ox,
        originY: oy,
        targetX: tx,
        targetY: ty,
        duration,
        elapsed: 0,
        crewDot,
        lineGfx
      });
      this.redrawAllTiles();
    }
    recomputeNetwork(playChimeOnNewSafe) {
      const wasSafe = this.lastEval.staminaSafe;
      const disp = this.currentDispatch();
      this.lastEval = evaluateNetwork(
        this.grid,
        this.region.cols,
        this.region.rows,
        disp.targetOutpostId
      );
      if (playChimeOnNewSafe && !wasSafe && this.lastEval.staminaSafe) {
        this.audio.play("connect", 0.78);
      }
      if (this.activeRunner) {
        this.hud.updateRouteStatus("ok", "Chasqui runner sprinting along the Qhapaq \xD1an!", false);
      } else if (this.lastEval.staminaSafe) {
        this.hud.updateRouteStatus(
          "ok",
          `Golden circuit to ${disp.targetName} is ready! Tap Send Chasqui.`,
          true
        );
      } else if (this.lastEval.connectedToTarget && !this.lastEval.staminaSafe) {
        this.hud.updateRouteStatus(
          "warn",
          "Connected, but steep passes tire the runner! Place a Tambo along the path.",
          false
        );
      } else if (this.lastEval.damagedOnRoute) {
        this.hud.updateRouteStatus(
          "bad",
          "A bridge or road on this route is damaged! Tap it to dispatch repair builders.",
          false
        );
      } else {
        this.hud.updateRouteStatus(
          "idle",
          `Rotate golden road tiles to link Cusco to ${disp.targetName}.`,
          false
        );
      }
      this.redrawAllTiles();
    }
    updateTutorialCoach() {
      if (this.regionIndex !== 0 || this.dispatchIndex !== 0 || this.tutorialStep >= 3) {
        this.hud.setCoachMessage(null);
        return;
      }
      if (this.tutorialStep === 0) {
        this.hud.setCoachMessage(
          "<strong>Guided Step 1 of 3:</strong> Tap the glowing road tile next to <strong>Cusco</strong> to rotate it and complete the golden circuit to <strong>Pisac</strong>!"
        );
      } else if (this.tutorialStep === 1) {
        if (this.toolMode !== "tambo") {
          this.hud.setCoachMessage(
            "<strong>Guided Step 2 of 3:</strong> The steep High Pass drains stamina! Tap <strong>\u26FA Place Tambo</strong> below, then tap the glowing pass tile."
          );
        } else {
          this.hud.setCoachMessage(
            "<strong>Guided Step 2 of 3:</strong> Now tap the glowing <strong>High Pass (\u25B2\u25B2)</strong> tile between Cusco and Pisac to build your Tambo waystation!"
          );
        }
      } else if (this.tutorialStep === 2) {
        this.hud.setCoachMessage(
          "<strong>Guided Step 3 of 3:</strong> Your road is golden and stamina-safe! Tap <strong>\u25B6 Send Chasqui</strong> to dispatch the Khipu record!"
        );
      }
    }
    redrawAllTiles() {
      const disp = this.currentDispatch();
      const s = this.tileSize;
      const half = s / 2;
      for (const tile of this.grid.values()) {
        const vis = this.visuals.get(tileKey(tile.col, tile.row));
        if (!vis) continue;
        vis.plateGfx.clear();
        vis.roadGfx.clear();
        vis.overlayGfx.clear();
        if (tile.kind === "blocked") continue;
        const isTarget = tile.outpostId === disp.targetOutpostId;
        const plateFill = tile.altitude === "pass" ? 6043432 : tile.altitude === "highland" ? 4539951 : 2771512;
        const plateAlpha = tile.kind === "cusco" || tile.kind === "outpost" ? 0.52 : 0.64;
        vis.plateGfx.fillStyle(plateFill, plateAlpha);
        vis.plateGfx.fillRoundedRect(-half + 4, -half + 4, s - 8, s - 8, 10);
        const borderColor = tile.damaged ? 16281969 : isTarget ? 16173395 : tile.powered ? 14919483 : 15391680;
        const borderAlpha = tile.damaged || isTarget || tile.powered ? 0.9 : 0.35;
        vis.plateGfx.lineStyle(isTarget || tile.damaged ? 2.5 : 1.5, borderColor, borderAlpha);
        vis.plateGfx.strokeRoundedRect(-half + 4, -half + 4, s - 8, s - 8, 10);
        if (tile.kind === "road" && tile.altitude !== "valley") {
          const chevColor = tile.altitude === "pass" ? 16557477 : 16569165;
          vis.plateGfx.fillStyle(chevColor, 0.9);
          const cx = half - 14;
          const cy = -half + 15;
          vis.plateGfx.fillTriangle(cx, cy - 5, cx - 5, cy + 3, cx + 5, cy + 3);
          if (tile.altitude === "pass") {
            vis.plateGfx.fillTriangle(cx, cy + 2, cx - 5, cy + 10, cx + 5, cy + 10);
          }
        }
        let dirs = getOpenDirections(tile);
        if (tile.kind === "cusco" || tile.kind === "outpost") {
          dirs = dirs.filter((d) => {
            const nc = tile.col + (d === "E" ? 1 : d === "W" ? -1 : 0);
            const nr = tile.row + (d === "S" ? 1 : d === "N" ? -1 : 0);
            const nb = this.grid.get(tileKey(nc, nr));
            return Boolean(nb && nb.kind !== "blocked");
          });
        }
        const roadW = Math.max(12, Math.floor(s * 0.22));
        const curbW = roadW + 6;
        const isLit = tile.powered && !tile.damaged;
        const roadColor = tile.damaged ? 8138002 : isLit ? 16173395 : 12757112;
        const curbColor = isLit ? 9584654 : 3878692;
        const drawArms = (width, color, alpha) => {
          vis.roadGfx.lineStyle(width, color, alpha);
          vis.roadGfx.fillStyle(color, alpha);
          vis.roadGfx.fillCircle(0, 0, width * 0.5);
          for (const d of dirs) {
            const ex = d === "E" ? half - 3 : d === "W" ? -half + 3 : 0;
            const ey = d === "S" ? half - 3 : d === "N" ? -half + 3 : 0;
            vis.roadGfx.beginPath();
            vis.roadGfx.moveTo(0, 0);
            vis.roadGfx.lineTo(ex, ey);
            vis.roadGfx.strokePath();
          }
        };
        if (tile.kind !== "bridge") {
          drawArms(curbW, curbColor, 0.95);
          drawArms(roadW, roadColor, 1);
          if (isLit) {
            drawArms(Math.max(4, Math.floor(roadW * 0.34)), 16776171, 0.72);
          }
        }
        if (vis.bridgeSprite) {
          vis.bridgeSprite.setFrame(tile.damaged ? 1 : 0);
        }
        if (vis.tamboSprite) {
          vis.tamboSprite.setVisible(tile.hasTambo);
        }
        if (vis.staminaText) {
          const showStamina = (this.toolMode === "tambo" || this.lastEval.connectedToTarget && !this.lastEval.staminaSafe) && tile.powered && tile.kind !== "cusco";
          if (showStamina) {
            if (tile.hasTambo) {
              vis.staminaText.setText("\u26FA 100%");
              vis.staminaText.setColor("#86efac");
            } else if (tile.minStaminaRemaining >= 0) {
              vis.staminaText.setText(`\u26A1${tile.minStaminaRemaining}%`);
              vis.staminaText.setColor(
                tile.minStaminaRemaining >= 40 ? "#86efac" : "#fde047"
              );
            } else {
              vis.staminaText.setText("Winded!");
              vis.staminaText.setColor("#fca5a5");
            }
            vis.staminaText.setVisible(true);
          } else {
            vis.staminaText.setVisible(false);
          }
        }
        if (this.toolMode === "tambo" && tile.kind === "road" && !tile.hasTambo && !tile.damaged) {
          vis.overlayGfx.lineStyle(3, 4906624, 0.9);
          vis.overlayGfx.strokeCircle(0, 0, half * 0.62);
        }
        if (vis.alertText) {
          if (tile.damaged) {
            vis.alertText.setVisible(true);
            vis.alertText.setText(
              tile.isRepairing ? `\u2692 ${Math.round(tile.repairProgress * 100)}%` : "\u26A0 TAP REPAIR"
            );
            vis.alertText.setBackgroundColor(tile.isRepairing ? "#2f6b47" : "#b91c1c");
          } else {
            vis.alertText.setVisible(false);
          }
        }
      }
    }
    trySendRunner() {
      if (this.screenMode !== "playing" || this.pausedByModal || this.hud.isModalOpen()) return;
      if (this.activeRunner) return;
      void this.audio.initAndUnlock();
      if (!this.lastEval.staminaSafe || this.lastEval.safePath.length < 2) {
        this.audio.play("fail", 0.6);
        return;
      }
      const path = this.lastEval.safePath;
      const startTile = path[0];
      const sx = this.tileCenterX(startTile.col);
      const sy = this.tileCenterY(startTile.row);
      const tex = this.hasRunAnim ? "chasqui_run__f000" : "chasqui_idle";
      const sprite = this.add.sprite(sx, sy, tex);
      if (this.hasRunAnim) {
        sprite.setOrigin(this.runOrigin[0], this.runOrigin[1]);
        sprite.play("chasqui_run");
      } else {
        sprite.setOrigin(0.5, 0.85);
      }
      const staminaBg = this.add.graphics();
      const staminaBar = this.add.graphics();
      this.fxContainer.add([sprite, staminaBg, staminaBar]);
      this.activeRunner = {
        sprite,
        staminaBg,
        staminaBar,
        path,
        segIndex: 0,
        segProgress: 0,
        stamina: 100,
        state: "running",
        cheerTimer: 0
      };
      if (this.tutorialStep === 2) {
        this.tutorialStep = 3;
        this.save.tutorialCompleted = true;
        void persistSave(this.save);
        this.updateTutorialCoach();
      }
      this.audio.play("handoff", 0.78);
      this.recomputeNetwork(false);
      this.syncWindowHandle();
    }
    triggerStormWashout(coord) {
      const tile = this.grid.get(tileKey(coord.col, coord.row));
      if (!tile || tile.damaged) return;
      tile.damaged = true;
      tile.isRepairing = false;
      tile.repairProgress = 0;
      const tx = this.tileCenterX(tile.col);
      const ty = this.tileCenterY(tile.row);
      this.audio.play("storm", 0.85);
      this.cameras.main.shake(260, 5e-3);
      this.spawnBurst(tx, ty, 6333946, 18);
      this.spawnFloatingText(tx, ty - 24, "\u26F0 Mountain Storm!", "#93c5fd");
      this.recomputeNetwork(false);
      this.maybeShowConcept("storm_washout");
    }
    spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.PI * 2 * i / count + Math.random() * 0.4;
        const dist = 20 + Math.random() * 42;
        const dot = this.add.circle(x, y, 3.5 + Math.random() * 2.5, color);
        this.fxContainer.add(dot);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(ang) * dist,
          y: y + Math.sin(ang) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 420 + Math.random() * 240,
          ease: "Cubic.easeOut",
          onComplete: () => dot.destroy()
        });
      }
    }
    spawnFloatingText(x, y, msg, color) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: "VarelaUI, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        stroke: "#131d33",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);
      this.fxContainer.add(txt);
      this.tweens.add({
        targets: txt,
        y: y - 34,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    clearRunnerAndRepairs() {
      if (this.activeRunner) {
        this.activeRunner.sprite.destroy();
        this.activeRunner.staminaBg.destroy();
        this.activeRunner.staminaBar.destroy();
        this.activeRunner = null;
      }
      for (const rep of this.activeRepairs) {
        rep.crewDot.destroy();
        rep.lineGfx.destroy();
      }
      this.activeRepairs = [];
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.pulseTime += dt;
      if (this.screenMode === "title" && this.titleDemoRunner) {
        this.titleDemoPhase += dt * 0.45;
        const p0 = this.tileCenterX(0);
        const p1 = this.tileCenterX(3);
        const t = (Math.sin(this.titleDemoPhase) + 1) * 0.5;
        const x = import_phaser.default.Math.Linear(p0, p1, t);
        const y = this.tileCenterY(2) + 8;
        this.titleDemoRunner.setPosition(x, y);
        this.titleDemoRunner.setFlipX(Math.cos(this.titleDemoPhase) < 0);
        return;
      }
      if (this.screenMode !== "playing" || this.pausedByModal || this.hud.isModalOpen()) {
        return;
      }
      this.drawPulseHighlights();
      for (let i = this.activeRepairs.length - 1; i >= 0; i--) {
        const rep = this.activeRepairs[i];
        rep.elapsed += dt;
        const p = Math.min(1, rep.elapsed / rep.duration);
        rep.target.repairProgress = p;
        const cx = import_phaser.default.Math.Linear(rep.originX, rep.targetX, p);
        const cy = import_phaser.default.Math.Linear(rep.originY, rep.targetY, p);
        rep.crewDot.setPosition(cx, cy);
        rep.lineGfx.clear();
        rep.lineGfx.lineStyle(3, 8843180, 0.75);
        rep.lineGfx.lineBetween(rep.originX, rep.originY, cx, cy);
        if (p >= 1) {
          rep.target.damaged = false;
          rep.target.isRepairing = false;
          rep.target.repairProgress = 0;
          rep.crewDot.destroy();
          rep.lineGfx.destroy();
          this.activeRepairs.splice(i, 1);
          this.audio.play("repair", 0.85);
          this.spawnBurst(rep.targetX, rep.targetY, 4906624, 14);
          this.spawnFloatingText(rep.targetX, rep.targetY - 18, "Bridge Restored!", "#86efac");
          this.recomputeNetwork(true);
        } else {
          const vis = this.visuals.get(tileKey(rep.target.col, rep.target.row));
          if (vis?.alertText) {
            vis.alertText.setText(`\u2692 ${Math.round(p * 100)}%`);
          }
        }
      }
      const disp = this.currentDispatch();
      const tutorialHoldingTimer = this.regionIndex === 0 && this.dispatchIndex === 0 && this.tutorialStep < 3;
      if (!tutorialHoldingTimer && (!this.activeRunner || this.activeRunner.state === "running")) {
        this.dispatchElapsedSec += dt;
        this.dispatchRemainingSec = Math.max(0, this.dispatchRemainingSec - dt);
        this.hud.updateDispatch(
          disp,
          this.dispatchRemainingSec,
          this.dispatchIndex,
          this.region.dispatches.length
        );
        if (!this.stormTriggeredForDispatch && disp.stormTriggerAtSec !== void 0 && disp.stormTargetCoord && this.dispatchElapsedSec >= disp.stormTriggerAtSec) {
          this.stormTriggeredForDispatch = true;
          this.triggerStormWashout(disp.stormTargetCoord);
        }
        if (this.dispatchRemainingSec <= 0 && !this.activeRunner) {
          this.audio.play("fail", 0.65);
          this.dispatchRemainingSec = Math.round(disp.timeLimitSec * 0.6);
          this.spawnFloatingText(
            this.scale.width / 2,
            this.scale.height / 2,
            "Urgent Extension! Keep routing!",
            "#fbbf24"
          );
        }
      }
      if (this.activeRunner) {
        this.updateActiveRunner(dt);
      }
      this.syncWindowHandle();
    }
    updateActiveRunner(dt) {
      const r = this.activeRunner;
      if (r.state === "cheering") {
        r.cheerTimer -= dt;
        if (r.cheerTimer <= 0) {
          this.completeDispatchDelivery();
        }
        return;
      }
      const speedTilesPerSec = 2.15;
      r.segProgress += dt * speedTilesPerSec;
      if (r.segProgress >= 1) {
        r.segProgress -= 1;
        r.segIndex += 1;
        const arrived = r.path[r.segIndex];
        if (!arrived) {
          this.beginRunnerCheer();
          return;
        }
        if (arrived.damaged) {
          this.audio.play("fail", 0.7);
          this.spawnFloatingText(
            this.tileCenterX(arrived.col),
            this.tileCenterY(arrived.row) - 22,
            "Road Washed Out! Repair!",
            "#fca5a5"
          );
          this.clearRunnerAndRepairs();
          this.recomputeNetwork(false);
          return;
        }
        r.stamina = Math.max(0, r.stamina - ALTITUDE_STAMINA_COST[arrived.altitude]);
        if (arrived.hasTambo) {
          r.stamina = 100;
          this.audio.play("handoff", 0.85);
          const ax = this.tileCenterX(arrived.col);
          const ay = this.tileCenterY(arrived.row);
          this.spawnBurst(ax, ay, 16173395, 10);
          this.spawnFloatingText(ax, ay - 26, "Fresh Chasqui! 100%", "#86efac");
        }
        if (r.segIndex >= r.path.length - 1) {
          r.sprite.setPosition(
            this.tileCenterX(arrived.col),
            this.tileCenterY(arrived.row) + 6
          );
          this.beginRunnerCheer();
          return;
        }
      }
      const fromTile = r.path[r.segIndex];
      const toTile = r.path[r.segIndex + 1];
      if (!fromTile || !toTile) return;
      const fx = this.tileCenterX(fromTile.col);
      const fy = this.tileCenterY(fromTile.row) + 6;
      const tx = this.tileCenterX(toTile.col);
      const ty = this.tileCenterY(toTile.row) + 6;
      const x = import_phaser.default.Math.Linear(fx, tx, r.segProgress);
      const y = import_phaser.default.Math.Linear(fy, ty, r.segProgress);
      r.sprite.setPosition(x, y);
      if (Math.abs(tx - fx) > 2) {
        r.sprite.setFlipX(tx < fx);
      }
      const bw = 42;
      const bh = 6;
      const bx = x - bw / 2;
      const by = y - 62;
      r.staminaBg.clear();
      r.staminaBg.fillStyle(1252659, 0.85);
      r.staminaBg.fillRoundedRect(bx - 1, by - 1, bw + 2, bh + 2, 3);
      r.staminaBar.clear();
      const frac = Math.max(0, Math.min(1, r.stamina / 100));
      const col = frac > 0.45 ? 4906624 : frac > 0.2 ? 16498468 : 16281969;
      r.staminaBar.fillStyle(col, 1);
      r.staminaBar.fillRoundedRect(bx, by, bw * frac, bh, 2);
    }
    beginRunnerCheer() {
      const r = this.activeRunner;
      r.state = "cheering";
      r.cheerTimer = 1.35;
      r.staminaBg.clear();
      r.staminaBar.clear();
      if (this.hasCheerAnim) {
        r.sprite.setOrigin(this.cheerOrigin[0], this.cheerOrigin[1]);
        r.sprite.play("chasqui_cheer");
      } else {
        this.tweens.add({
          targets: r.sprite,
          y: r.sprite.y - 16,
          duration: 220,
          yoyo: true,
          repeat: 2
        });
      }
      this.audio.play("cheer", 0.88);
      const x = r.sprite.x;
      const y = r.sprite.y - 24;
      this.spawnBurst(x, y, 16173395, 12);
      this.spawnBurst(x, y, 12077613, 10);
      this.spawnBurst(x, y, 4906624, 10);
      this.spawnFloatingText(x, y - 22, "Khipu Delivered! \u2605", "#f6c953");
    }
    completeDispatchDelivery() {
      const disp = this.currentDispatch();
      this.clearRunnerAndRepairs();
      this.score += 100 + Math.round(this.dispatchRemainingSec * 2);
      this.supplies += 1;
      this.regionTimeBonusAccum += this.dispatchRemainingSec / disp.timeLimitSec;
      this.save.totalDeliveries += 1;
      if (!this.save.collectedKnots.includes(disp.knotRewardId)) {
        this.save.collectedKnots.push(disp.knotRewardId);
      }
      const knot = KHIPU_KNOTS.find((k) => k.id === disp.knotRewardId) ?? KHIPU_KNOTS[0];
      const isLastDispatch = this.dispatchIndex >= this.region.dispatches.length - 1;
      let starsEarned = 0;
      if (isLastDispatch) {
        const avgRatio = this.regionTimeBonusAccum / this.region.dispatches.length;
        starsEarned = avgRatio >= 0.45 ? 3 : avgRatio >= 0.25 ? 2 : 1;
        const prevStars = this.save.regionStars[this.region.id] ?? 0;
        this.save.regionStars[this.region.id] = Math.max(prevStars, starsEarned);
        if (this.regionIndex + 1 > this.save.unlockedRegionIndex && this.regionIndex + 1 < REGIONS.length) {
          this.save.unlockedRegionIndex = this.regionIndex + 1;
        }
      }
      void persistSave(this.save);
      this.hud.updateTopStats(this.region, this.supplies, this.save);
      this.pausedByModal = true;
      const hasNextRegion = this.regionIndex + 1 < REGIONS.length;
      this.hud.openDeliveryRewardModal(
        disp.khipuName,
        disp.targetName,
        knot.name,
        knot.meaning,
        isLastDispatch,
        starsEarned,
        this.region.realWorldLesson,
        hasNextRegion,
        () => {
          this.pausedByModal = false;
          if (isLastDispatch) {
            this.loadRegion(this.regionIndex, false);
          } else {
            this.setupDispatch(this.dispatchIndex + 1, false);
          }
        },
        hasNextRegion ? () => {
          this.pausedByModal = false;
          this.loadRegion(this.regionIndex + 1, false);
        } : void 0
      );
      this.syncWindowHandle();
    }
    drawPulseHighlights() {
      this.pulseGfx.clear();
      const pulse = (Math.sin(this.pulseTime * 5) + 1) * 0.5;
      const disp = this.currentDispatch();
      for (const tile of this.grid.values()) {
        if (tile.outpostId === disp.targetOutpostId) {
          const cx = this.tileCenterX(tile.col);
          const cy = this.tileCenterY(tile.row);
          this.pulseGfx.lineStyle(3.5, 16173395, 0.45 + pulse * 0.5);
          this.pulseGfx.strokeCircle(cx, cy, this.tileSize * (0.44 + pulse * 0.06));
        }
      }
      if (this.regionIndex === 0 && this.dispatchIndex === 0) {
        if (this.tutorialStep === 0) {
          const cx = this.tileCenterX(1);
          const cy = this.tileCenterY(2);
          this.pulseGfx.lineStyle(4, 4906624, 0.55 + pulse * 0.45);
          this.pulseGfx.strokeRoundedRect(
            cx - this.tileSize * 0.46,
            cy - this.tileSize * 0.46,
            this.tileSize * 0.92,
            this.tileSize * 0.92,
            12
          );
        } else if (this.tutorialStep === 1) {
          const cx = this.tileCenterX(2);
          const cy = this.tileCenterY(2);
          this.pulseGfx.lineStyle(4, 16173395, 0.55 + pulse * 0.45);
          this.pulseGfx.strokeRoundedRect(
            cx - this.tileSize * 0.46,
            cy - this.tileSize * 0.46,
            this.tileSize * 0.92,
            this.tileSize * 0.92,
            12
          );
        }
      }
    }
    syncWindowHandle() {
      const runnerX = this.activeRunner ? Math.round(this.activeRunner.sprite.x) : Math.round(this.tileCenterX(this.cursorCol));
      const runnerY = this.activeRunner ? Math.round(this.activeRunner.sprite.y) : Math.round(this.tileCenterY(this.cursorRow));
      window.game = {
        state: {
          screen: this.screenMode,
          score: this.score,
          lives: this.lives,
          stars: countTotalStars(this.save),
          regionId: this.region?.id ?? "sacred_valley",
          dispatchIndex: this.dispatchIndex,
          tutorialStep: this.tutorialStep,
          toolMode: this.toolMode,
          routeConnected: this.lastEval.connectedToTarget,
          routeSafe: this.lastEval.staminaSafe,
          runnerActive: Boolean(this.activeRunner),
          player: { x: runnerX, y: runnerY }
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.ceil(seconds / 0.05));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.stepSimulation(dt);
          }
        },
        pause: () => {
          this.pausedByModal = true;
        },
        resume: () => {
          this.pausedByModal = false;
        }
      };
    }
  };

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/systems/audio.ts
  var TRACKS = {
    bgm: "assets/audio/andean_bgm.mp3",
    rotate: "assets/audio/sfx_rotate.wav",
    connect: "assets/audio/sfx_connect.wav",
    tambo: "assets/audio/sfx_tambo.wav",
    handoff: "assets/audio/sfx_handoff.wav",
    repair: "assets/audio/sfx_repair.wav",
    storm: "assets/audio/sfx_storm.wav",
    cheer: "assets/audio/sfx_cheer.wav",
    ui: "assets/audio/sfx_ui.wav",
    fail: "assets/audio/sfx_fail.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "chasqui_mute_v1",
        defaultSfxMinGapMs: 45
      });
    }
    async initAndUnlock() {
      this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 500 });
      }
    }
    play(key, volume = 0.75, jitter = 0.04) {
      if (!this.loaded) return;
      this.mgr.playSfx(key, { volume, jitter });
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/ui/hud.ts
  var GameHud = class {
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start-game");
    btnTitleGlossary = document.getElementById("btn-title-glossary");
    uiLayer = document.getElementById("ui-layer");
    hudRegion = document.getElementById("hud-region");
    hudSupplies = document.getElementById("hud-supplies");
    hudStars = document.getElementById("hud-stars");
    dispatchBar = document.getElementById("dispatch-bar");
    dispatchTitle = document.getElementById("dispatch-title");
    dispatchMeta = document.getElementById("dispatch-meta");
    dispatchFill = document.getElementById("dispatch-timer-fill");
    coachBanner = document.getElementById("coach-banner");
    routeDot = document.getElementById("route-dot");
    routeText = document.getElementById("route-text");
    btnRotate = document.getElementById("btn-tool-rotate");
    btnTambo = document.getElementById("btn-tool-tambo");
    btnSend = document.getElementById("btn-send-runner");
    btnRegions = document.getElementById("btn-regions");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalCard = document.getElementById("modal-card");
    cb;
    getSave;
    modalOpen = false;
    modalDismissCallback = null;
    constructor(cb, getSave) {
      this.cb = cb;
      this.getSave = getSave;
      this.btnStart.addEventListener("click", () => {
        this.cb.onStartGame();
      });
      this.btnTitleGlossary.addEventListener("click", () => {
        this.cb.onUiClick();
        this.openGlossaryModal();
      });
      this.btnRotate.addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onSelectTool("rotate");
      });
      this.btnTambo.addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onSelectTool("tambo");
      });
      this.btnSend.addEventListener("click", () => {
        this.cb.onSendRunner();
      });
      this.btnRegions.addEventListener("click", () => {
        this.cb.onUiClick();
        this.openRegionModal();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.cb.onUiClick();
        this.openGlossaryModal();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.setMutedVisual(muted);
      });
    }
    markSceneReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Start Relay";
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.uiLayer.classList.add("hidden");
    }
    showPlaying() {
      this.titleOverlay.classList.add("hidden");
      this.uiLayer.classList.remove("hidden");
    }
    isModalOpen() {
      return this.modalOpen;
    }
    setMutedVisual(muted) {
      this.btnMute.textContent = muted ? "\u266A Off" : "\u266A On";
    }
    updateTopStats(region, supplies, save) {
      this.hudRegion.textContent = region.name;
      this.hudSupplies.textContent = `${supplies}`;
      this.hudStars.textContent = `\u2605 ${countTotalStars(save)}`;
      this.btnTambo.textContent = `\u26FA Place Tambo (${supplies})`;
    }
    updateToolMode(mode, supplies) {
      this.btnRotate.classList.toggle("btn-active", mode === "rotate");
      this.btnTambo.classList.toggle("btn-active", mode === "tambo");
      this.btnTambo.disabled = supplies <= 0 && mode !== "tambo";
    }
    updateDispatch(dispatch, remainingSec, index, total) {
      const pct = Math.max(0, Math.min(100, remainingSec / dispatch.timeLimitSec * 100));
      this.dispatchTitle.textContent = `${dispatch.khipuName} \u2192 ${dispatch.targetName} (${index + 1}/${total})`;
      this.dispatchMeta.textContent = `${dispatch.khipuType} \u2022 ${Math.ceil(remainingSec)}s left`;
      this.dispatchFill.style.width = `${pct}%`;
      const isUrgent = remainingSec <= 22;
      this.dispatchFill.classList.toggle("low", isUrgent);
      this.dispatchBar.classList.toggle("urgent", isUrgent);
    }
    updateRouteStatus(kind, message, canSend) {
      this.routeDot.className = "status-dot";
      if (kind !== "idle") this.routeDot.classList.add(kind);
      this.routeText.textContent = message;
      this.btnSend.disabled = !canSend;
    }
    setCoachMessage(html) {
      if (!html) {
        this.coachBanner.classList.add("hidden");
        this.coachBanner.innerHTML = "";
      } else {
        this.coachBanner.innerHTML = html;
        this.coachBanner.classList.remove("hidden");
      }
    }
    hudWasVisibleBeforeModal = false;
    showModalBackdrop() {
      this.hudWasVisibleBeforeModal = !this.uiLayer.classList.contains("hidden");
      if (this.hudWasVisibleBeforeModal) {
        this.uiLayer.classList.add("hidden");
      }
      this.modalBackdrop.classList.remove("hidden");
    }
    openConceptModal(concept, onClose) {
      this.modalOpen = true;
      this.modalDismissCallback = onClose ?? null;
      this.modalCard.innerHTML = `
      <div class="modal-tag">${concept.tag}</div>
      <h2 class="modal-title">${concept.title}</h2>
      <p class="modal-body">${concept.body}</p>
      <div class="modal-callout">
        <strong>${concept.realWorldTitle}:</strong> ${concept.realWorldBody}
      </div>
      <div class="modal-footer">
        <button id="modal-ok-btn" class="btn btn-gold">${concept.buttonLabel ?? "Continue"}</button>
      </div>
    `;
      this.showModalBackdrop();
      const okBtn = document.getElementById("modal-ok-btn");
      okBtn.addEventListener("click", () => {
        this.cb.onUiClick();
        this.closeModal();
      });
    }
    openDeliveryRewardModal(khipuName, targetName, knotName, knotMeaning, isRegionComplete, starsEarned, realWorldLesson, hasNextRegion, onContinue, onNextRegion) {
      this.modalOpen = true;
      this.modalDismissCallback = null;
      const starText = "\u2605".repeat(starsEarned) + "\u2606".repeat(3 - starsEarned);
      if (isRegionComplete) {
        this.modalCard.innerHTML = `
        <div class="modal-tag">Region Complete \u2022 ${starText}</div>
        <h2 class="modal-title">Royal Road United!</h2>
        <p class="modal-body">
          Your Chasqui delivered the <strong>${khipuName}</strong> to <strong>${targetName}</strong>
          and earned the collectible <strong>${knotName}</strong>!
        </p>
        <div class="modal-callout">
          <strong>Real-World Engineering Lesson:</strong> ${realWorldLesson}
        </div>
        <div class="modal-footer">
          <button id="modal-replay-btn" class="btn btn-indigo">Replay Region</button>
          ${hasNextRegion ? '<button id="modal-next-btn" class="btn btn-gold">Next Textile Region \u2192</button>' : '<button id="modal-map-btn" class="btn btn-gold">View Regions Map</button>'}
        </div>
      `;
        this.showModalBackdrop();
        document.getElementById("modal-replay-btn").addEventListener("click", () => {
          this.cb.onUiClick();
          this.closeModal(false);
          onContinue();
        });
        const nextBtn = document.getElementById("modal-next-btn");
        if (nextBtn && onNextRegion) {
          nextBtn.addEventListener("click", () => {
            this.cb.onUiClick();
            this.closeModal(false);
            onNextRegion();
          });
        }
        const mapBtn = document.getElementById("modal-map-btn");
        if (mapBtn) {
          mapBtn.addEventListener("click", () => {
            this.cb.onUiClick();
            this.closeModal(false);
            this.openRegionModal();
          });
        }
      } else {
        this.modalCard.innerHTML = `
        <div class="modal-tag">Dispatch Delivered!</div>
        <h2 class="modal-title">${khipuName} Reached ${targetName}!</h2>
        <p class="modal-body">
          The Chasqui runners completed the relay! You earned a new Khipu Knot Marker:
          <strong>${knotName}</strong> \u2014 <em>${knotMeaning}</em>
        </p>
        <div class="modal-callout">
          <strong>+1 Tambo Supply</strong> awarded for your swift relay!
        </div>
        <div class="modal-footer">
          <button id="modal-next-dispatch" class="btn btn-gold">Next Dispatch \u2192</button>
        </div>
      `;
        this.showModalBackdrop();
        document.getElementById("modal-next-dispatch").addEventListener("click", () => {
          this.cb.onUiClick();
          this.closeModal(false);
          onContinue();
        });
      }
    }
    openRegionModal() {
      const save = this.getSave();
      const totalStars = countTotalStars(save);
      this.modalOpen = true;
      this.modalDismissCallback = null;
      const itemsHtml = REGIONS.map((reg) => {
        const unlocked = reg.index <= save.unlockedRegionIndex || totalStars >= reg.unlockStarsRequired;
        const stars = save.regionStars[reg.id] ?? 0;
        const starStr = "\u2605".repeat(stars) + "\u2606".repeat(3 - stars);
        return `
        <div class="region-item ${unlocked ? "" : "locked"}">
          <div>
            <h4>${reg.name} <span style="font-size:14px;color:#f6c953">${starStr}</span></h4>
            <p>${reg.subtitle}</p>
          </div>
          ${unlocked ? `<button class="btn btn-gold region-play-btn" data-idx="${reg.index}">Play</button>` : `<span style="font-size:12.5px;color:#cbd5e1">Need \u2605 ${reg.unlockStarsRequired}</span>`}
        </div>
      `;
      }).join("");
      this.modalCard.innerHTML = `
      <div class="modal-tag">Woven Textile Empire Map \u2022 \u2605 ${totalStars} Total</div>
      <h2 class="modal-title">Choose a Qhapaq \xD1an Region</h2>
      <div class="region-grid">${itemsHtml}</div>
      <div class="modal-footer">
        <button id="modal-close-btn" class="btn btn-indigo">Close</button>
      </div>
    `;
      this.showModalBackdrop();
      this.modalCard.querySelectorAll(".region-play-btn").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.dataset.idx);
          this.cb.onUiClick();
          this.closeModal(false);
          this.cb.onSelectRegion(idx);
        });
      });
      document.getElementById("modal-close-btn").addEventListener("click", () => {
        this.cb.onUiClick();
        this.closeModal();
      });
    }
    openGlossaryModal() {
      const save = this.getSave();
      this.modalOpen = true;
      this.modalDismissCallback = null;
      const knotsHtml = KHIPU_KNOTS.map((k) => {
        const earned = save.collectedKnots.includes(k.id);
        return `
        <div class="khipu-chip ${earned ? "" : "unearned"}">
          <img src="assets/sprites/khipu_knot.png" alt="${k.name}" />
          <div class="khipu-chip-name">${earned ? k.name : "Locked Knot"}</div>
          <div class="khipu-chip-desc">${earned ? k.meaning : `Deliver in ${k.regionName}`}</div>
        </div>
      `;
      }).join("");
      const glossaryHtml = GLOSSARY.map(
        (g) => `
      <div class="glossary-entry">
        <strong>${g.term}</strong> <span style="font-size:12px;color:#c8bfa8">(${g.pronunciation})</span>
        <p>${g.definition}</p>
      </div>
    `
      ).join("");
      this.modalCard.innerHTML = `
      <div class="modal-tag">Collectible Khipu Knots (${save.collectedKnots.length}/${KHIPU_KNOTS.length})</div>
      <h2 class="modal-title">Khipu Archive &amp; Glossary</h2>
      <div class="khipu-grid">${knotsHtml}</div>
      <div class="modal-tag" style="margin-top:8px">Plain-Language Guide</div>
      <div class="region-grid">${glossaryHtml}</div>
      <div class="modal-footer">
        <button id="modal-close-btn" class="btn btn-gold">Close</button>
      </div>
    `;
      this.showModalBackdrop();
      document.getElementById("modal-close-btn").addEventListener("click", () => {
        this.cb.onUiClick();
        this.closeModal();
      });
    }
    closeModal(triggerCallback = true) {
      this.modalBackdrop.classList.add("hidden");
      if (this.hudWasVisibleBeforeModal) {
        this.uiLayer.classList.remove("hidden");
        this.hudWasVisibleBeforeModal = false;
      }
      this.modalOpen = false;
      const cb = this.modalDismissCallback;
      this.modalDismissCallback = null;
      if (triggerCallback) {
        if (cb) cb();
        this.cb.onModalClosed();
      }
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const save = await hydrateSave();
    const audio = new GameAudio();
    let activeScene = null;
    const hud = new GameHud(
      {
        onStartGame: () => {
          activeScene?.startGameFromTitle();
        },
        onSelectTool: (mode) => {
          activeScene?.setToolMode(mode);
        },
        onSendRunner: () => {
          activeScene?.trySendRunner();
        },
        onSelectRegion: (idx) => {
          activeScene?.selectRegion(idx);
        },
        onToggleMute: () => {
          void audio.initAndUnlock();
          return audio.toggleMute();
        },
        onModalClosed: () => {
          activeScene?.setModalPaused(false);
        },
        onUiClick: () => {
          void audio.initAndUnlock();
          audio.play("ui", 0.65);
        }
      },
      () => activeScene?.getCurrentSave() ?? save
    );
    hud.setMutedVisual(audio.isMuted());
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#131d33",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: []
    };
    const game = new import_phaser2.default.Game(config);
    const services = { audio, hud, save };
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      game.registry.set("services", services);
      const scene = game.scene.add("MapScene", MapScene, true, services);
      activeScene = scene;
    });
    bindAutoSave(() => activeScene?.getCurrentSave() ?? save);
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTMyd2tNOS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy9kYXRhL3JlZ2lvbnMudHMiLCAiLi4vc3JjL3N5c3RlbXMvcm91dGluZy50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL3N0b3JhZ2UudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9hdWRpby50cyIsICIuLi9zcmMvdWkvaHVkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IGJpbmRBdXRvU2F2ZSwgaHlkcmF0ZVNhdmUgfSBmcm9tICcuL3N5c3RlbXMvc3RvcmFnZSc7XG5pbXBvcnQgeyBHYW1lSHVkIH0gZnJvbSAnLi91aS9odWQnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBidW5kbGVkIG9mZmxpbmUgT0ZMIGZvbnRzIGJlZm9yZSByZW5kZXJpbmcgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBmb250cyBpZiBmb250IHByb21pc2UgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNhdmUgPSBhd2FpdCBoeWRyYXRlU2F2ZSgpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcblxuICBsZXQgYWN0aXZlU2NlbmU6IE1hcFNjZW5lIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgaHVkID0gbmV3IEdhbWVIdWQoXG4gICAge1xuICAgICAgb25TdGFydEdhbWU6ICgpID0+IHtcbiAgICAgICAgYWN0aXZlU2NlbmU/LnN0YXJ0R2FtZUZyb21UaXRsZSgpO1xuICAgICAgfSxcbiAgICAgIG9uU2VsZWN0VG9vbDogKG1vZGUpID0+IHtcbiAgICAgICAgYWN0aXZlU2NlbmU/LnNldFRvb2xNb2RlKG1vZGUpO1xuICAgICAgfSxcbiAgICAgIG9uU2VuZFJ1bm5lcjogKCkgPT4ge1xuICAgICAgICBhY3RpdmVTY2VuZT8udHJ5U2VuZFJ1bm5lcigpO1xuICAgICAgfSxcbiAgICAgIG9uU2VsZWN0UmVnaW9uOiAoaWR4KSA9PiB7XG4gICAgICAgIGFjdGl2ZVNjZW5lPy5zZWxlY3RSZWdpb24oaWR4KTtcbiAgICAgIH0sXG4gICAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgICAgdm9pZCBhdWRpby5pbml0QW5kVW5sb2NrKCk7XG4gICAgICAgIHJldHVybiBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB9LFxuICAgICAgb25Nb2RhbENsb3NlZDogKCkgPT4ge1xuICAgICAgICBhY3RpdmVTY2VuZT8uc2V0TW9kYWxQYXVzZWQoZmFsc2UpO1xuICAgICAgfSxcbiAgICAgIG9uVWlDbGljazogKCkgPT4ge1xuICAgICAgICB2b2lkIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICAgICAgYXVkaW8ucGxheSgndWknLCAwLjY1KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICAoKSA9PiBhY3RpdmVTY2VuZT8uZ2V0Q3VycmVudFNhdmUoKSA/PyBzYXZlXG4gICk7XG5cbiAgaHVkLnNldE11dGVkVmlzdWFsKGF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxMzFkMzMnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtdLFxuICB9O1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcbiAgY29uc3Qgc2VydmljZXMgPSB7IGF1ZGlvLCBodWQsIHNhdmUgfTtcblxuICBnYW1lLmV2ZW50cy5vbmNlKFBoYXNlci5Db3JlLkV2ZW50cy5SRUFEWSwgKCkgPT4ge1xuICAgIGdhbWUucmVnaXN0cnkuc2V0KCdzZXJ2aWNlcycsIHNlcnZpY2VzKTtcbiAgICBjb25zdCBzY2VuZSA9IGdhbWUuc2NlbmUuYWRkKCdNYXBTY2VuZScsIE1hcFNjZW5lLCB0cnVlLCBzZXJ2aWNlcykgYXMgTWFwU2NlbmU7XG4gICAgYWN0aXZlU2NlbmUgPSBzY2VuZTtcbiAgfSk7XG5cbiAgLy8gQXV0by1zYXZlIG9uIHRhYiBjbG9zZSAvIHBlcmlvZGljIGludGVydmFsXG4gIGJpbmRBdXRvU2F2ZSgoKSA9PiBhY3RpdmVTY2VuZT8uZ2V0Q3VycmVudFNhdmUoKSA/PyBzYXZlKTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQUxUSVRVREVfU1RBTUlOQV9DT1NULCBDT05DRVBUUywgS0hJUFVfS05PVFMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBSRUdJT05TIH0gZnJvbSAnLi4vZGF0YS9yZWdpb25zJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHtcbiAgZXZhbHVhdGVOZXR3b3JrLFxuICBmaW5kTmVhcmVzdFJlcGFpck9yaWdpbixcbiAgZ2V0T3BlbkRpcmVjdGlvbnMsXG4gIE5ldHdvcmtFdmFsdWF0aW9uLFxuICB0aWxlS2V5LFxufSBmcm9tICcuLi9zeXN0ZW1zL3JvdXRpbmcnO1xuaW1wb3J0IHsgY291bnRUb3RhbFN0YXJzLCBwZXJzaXN0U2F2ZSB9IGZyb20gJy4uL3N5c3RlbXMvc3RvcmFnZSc7XG5pbXBvcnQgeyBEaXNwYXRjaERlZiwgUmVnaW9uRGVmLCBTYXZlRGF0YSwgVGlsZVN0YXRlLCBUb29sTW9kZSB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEdhbWVIdWQgfSBmcm9tICcuLi91aS9odWQnO1xuXG5pbnRlcmZhY2UgVGlsZVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcGxhdGVHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcm9hZEdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBvdmVybGF5R2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGJyaWRnZVNwcml0ZT86IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGh1YlNwcml0ZT86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgdGFtYm9TcHJpdGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxhYmVsVGV4dD86IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGFtaW5hVGV4dD86IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBhbGVydFRleHQ/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIEFjdGl2ZVJ1bm5lciB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc3RhbWluYUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHN0YW1pbmFCYXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcGF0aDogVGlsZVN0YXRlW107XG4gIHNlZ0luZGV4OiBudW1iZXI7XG4gIHNlZ1Byb2dyZXNzOiBudW1iZXI7XG4gIHN0YW1pbmE6IG51bWJlcjtcbiAgc3RhdGU6ICdydW5uaW5nJyB8ICdjaGVlcmluZyc7XG4gIGNoZWVyVGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEFjdGl2ZVJlcGFpciB7XG4gIHRhcmdldDogVGlsZVN0YXRlO1xuICBvcmlnaW5YOiBudW1iZXI7XG4gIG9yaWdpblk6IG51bWJlcjtcbiAgdGFyZ2V0WDogbnVtYmVyO1xuICB0YXJnZXRZOiBudW1iZXI7XG4gIGR1cmF0aW9uOiBudW1iZXI7XG4gIGVsYXBzZWQ6IG51bWJlcjtcbiAgY3Jld0RvdDogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgbGluZUdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGF1ZGlvITogR2FtZUF1ZGlvO1xuICBwcml2YXRlIGh1ZCE6IEdhbWVIdWQ7XG4gIHByaXZhdGUgc2F2ZSE6IFNhdmVEYXRhO1xuXG4gIHByaXZhdGUgc2NyZWVuTW9kZTogJ3RpdGxlJyB8ICdwbGF5aW5nJyB8ICdnYW1lb3ZlcicgPSAndGl0bGUnO1xuICBwcml2YXRlIHBhdXNlZEJ5TW9kYWwgPSBmYWxzZTtcbiAgcHJpdmF0ZSByZWdpb25JbmRleCA9IDA7XG4gIHByaXZhdGUgcmVnaW9uITogUmVnaW9uRGVmO1xuICBwcml2YXRlIGRpc3BhdGNoSW5kZXggPSAwO1xuICBwcml2YXRlIHN1cHBsaWVzID0gMztcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgbGl2ZXMgPSAzO1xuICBwcml2YXRlIHRvb2xNb2RlOiBUb29sTW9kZSA9ICdyb3RhdGUnO1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcCA9IDA7IC8vIDA9cm90YXRlLCAxPXBsYWNlIHRhbWJvLCAyPXNlbmQgcnVubmVyLCAzPWRvbmVcblxuICBwcml2YXRlIGdyaWQgPSBuZXcgTWFwPHN0cmluZywgVGlsZVN0YXRlPigpO1xuICBwcml2YXRlIHZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgVGlsZVZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBsYXN0RXZhbDogTmV0d29ya0V2YWx1YXRpb24gPSB7XG4gICAgY29ubmVjdGVkVG9UYXJnZXQ6IGZhbHNlLFxuICAgIHN0YW1pbmFTYWZlOiBmYWxzZSxcbiAgICBkYW1hZ2VkT25Sb3V0ZTogZmFsc2UsXG4gICAgYmVzdFBhdGg6IFtdLFxuICAgIHNhZmVQYXRoOiBbXSxcbiAgICBmaXJzdFdpbmRlZFRpbGU6IG51bGwsXG4gIH07XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGJvYXJkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBmeENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgcHVsc2VHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSB0aWxlU2l6ZSA9IDk2O1xuICBwcml2YXRlIGJvYXJkT3JpZ2luWCA9IDA7XG4gIHByaXZhdGUgYm9hcmRPcmlnaW5ZID0gMDtcblxuICBwcml2YXRlIGRpc3BhdGNoUmVtYWluaW5nU2VjID0gOTA7XG4gIHByaXZhdGUgZGlzcGF0Y2hFbGFwc2VkU2VjID0gMDtcbiAgcHJpdmF0ZSBzdG9ybVRyaWdnZXJlZEZvckRpc3BhdGNoID0gZmFsc2U7XG4gIHByaXZhdGUgcmVnaW9uVGltZUJvbnVzQWNjdW0gPSAwO1xuXG4gIHByaXZhdGUgYWN0aXZlUnVubmVyOiBBY3RpdmVSdW5uZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3RpdmVSZXBhaXJzOiBBY3RpdmVSZXBhaXJbXSA9IFtdO1xuICBwcml2YXRlIHRpdGxlRGVtb1J1bm5lcj86IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgdGl0bGVEZW1vUGhhc2UgPSAwO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG5cbiAgcHJpdmF0ZSBydW5PcmlnaW46IFtudW1iZXIsIG51bWJlcl0gPSBbMC41LCAwLjkyXTtcbiAgcHJpdmF0ZSBjaGVlck9yaWdpbjogW251bWJlciwgbnVtYmVyXSA9IFswLjUsIDAuOTJdO1xuICBwcml2YXRlIGhhc1J1bkFuaW0gPSBmYWxzZTtcbiAgcHJpdmF0ZSBoYXNDaGVlckFuaW0gPSBmYWxzZTtcbiAgcHJpdmF0ZSBjdXJzb3JDb2wgPSAxO1xuICBwcml2YXRlIGN1cnNvclJvdyA9IDI7XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YT86IHsgYXVkaW8/OiBHYW1lQXVkaW87IGh1ZD86IEdhbWVIdWQ7IHNhdmU/OiBTYXZlRGF0YSB9KTogdm9pZCB7XG4gICAgY29uc3QgcmVnID0gdGhpcy5yZWdpc3RyeS5nZXQoJ3NlcnZpY2VzJykgYXNcbiAgICAgIHwgeyBhdWRpbzogR2FtZUF1ZGlvOyBodWQ6IEdhbWVIdWQ7IHNhdmU6IFNhdmVEYXRhIH1cbiAgICAgIHwgdW5kZWZpbmVkO1xuICAgIHRoaXMuYXVkaW8gPSBkYXRhPy5hdWRpbyA/PyByZWchLmF1ZGlvO1xuICAgIHRoaXMuaHVkID0gZGF0YT8uaHVkID8/IHJlZyEuaHVkO1xuICAgIHRoaXMuc2F2ZSA9IGRhdGE/LnNhdmUgPz8gcmVnIS5zYXZlO1xuICAgIHRoaXMuc2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gICAgdGhpcy5wYXVzZWRCeU1vZGFsID0gZmFsc2U7XG4gICAgdGhpcy5hY3RpdmVSdW5uZXIgPSBudWxsO1xuICAgIHRoaXMuYWN0aXZlUmVwYWlycyA9IFtdO1xuICAgIHRoaXMuYmdJbWFnZSA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLnRpdGxlRGVtb1J1bm5lciA9IHVuZGVmaW5lZDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19zYWNyZWRfdmFsbGV5JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9tYXBfc2FjcmVkX3ZhbGxleS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX2FsdGlwbGFubycsICdhc3NldHMvYmFja2dyb3VuZHMvbWFwX2FsdGlwbGFuby5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX2NvYXN0YWxfZ29yZ2UnLCAnYXNzZXRzL2JhY2tncm91bmRzL21hcF9jb2FzdGFsX2dvcmdlLnBuZycpO1xuXG4gICAgdGhpcy5sb2FkLmltYWdlKCdjdXNjb19odWInLCAnYXNzZXRzL3Nwcml0ZXMvY3VzY29faHViLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGFtYm9fc3RhdGlvbicsICdhc3NldHMvc3ByaXRlcy90YW1ib19zdGF0aW9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb3V0cG9zdF9jaXR5JywgJ2Fzc2V0cy9zcHJpdGVzL291dHBvc3RfY2l0eS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2toaXB1X2tub3QnLCAnYXNzZXRzL3Nwcml0ZXMva2hpcHVfa25vdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NoYXNxdWlfaWRsZScsICdhc3NldHMvY2hhc3F1aV9pZGxlLnBuZycpO1xuXG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdicmlkZ2Vfc3RhdGVzJywgJ2Fzc2V0cy9zcHJpdGVzL2JyaWRnZV9zdGF0ZXNfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG5cbiAgICAvLyBMb2FkIGFuaW1hdGVkIENoYXNxdWkgcGFja3MgaWYgcHJlc2VudFxuICAgIHRoaXMubG9hZC5wYWNrKCdjaGFzcXVpX3J1bl9wYWNrJywgJ2Fzc2V0cy9jaGFzcXVpX3J1bi9wYWNrLmpzb24nKTtcbiAgICB0aGlzLmxvYWQucGFjaygnY2hhc3F1aV9jaGVlcl9wYWNrJywgJ2Fzc2V0cy9jaGFzcXVpX2NoZWVyL3BhY2suanNvbicpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucGFyc2VBbmltTWV0YWRhdGEoKTtcblxuICAgIHRoaXMuYm9hcmRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMucHVsc2VHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE1KTtcbiAgICB0aGlzLmZ4Q29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDI1KTtcblxuICAgIHRoaXMubG9hZFJlZ2lvbigwLCB0cnVlKTtcbiAgICB0aGlzLmxheW91dFNjZW5lKCk7XG4gICAgdGhpcy5zcGF3blRpdGxlRGVtb1J1bm5lcigpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5sYXlvdXRTY2VuZSgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgY29udHJvbHMgZm9yIGRlc2t0b3AgYWNjZXNzaWJpbGl0eSAoQXJyb3cvV0FTRCBjdXJzb3IgKyBTcGFjZS9FbnRlciBhY3Rpb24pXG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tU1BBQ0UnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW5Nb2RlICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWRCeU1vZGFsIHx8IHRoaXMuaHVkLmlzTW9kYWxPcGVuKCkpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLmxhc3RFdmFsLnN0YW1pbmFTYWZlKSB7XG4gICAgICAgIHRoaXMudHJ5U2VuZFJ1bm5lcigpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgY3VyID0gdGhpcy5ncmlkLmdldCh0aWxlS2V5KHRoaXMuY3Vyc29yQ29sLCB0aGlzLmN1cnNvclJvdykpO1xuICAgICAgICBpZiAoY3VyKSB0aGlzLm9uVGlsZVRhcHBlZChjdXIpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUVOVEVSJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuTW9kZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkQnlNb2RhbCB8fCB0aGlzLmh1ZC5pc01vZGFsT3BlbigpKSByZXR1cm47XG4gICAgICBpZiAodGhpcy5sYXN0RXZhbC5zdGFtaW5hU2FmZSkge1xuICAgICAgICB0aGlzLnRyeVNlbmRSdW5uZXIoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGN1ciA9IHRoaXMuZ3JpZC5nZXQodGlsZUtleSh0aGlzLmN1cnNvckNvbCwgdGhpcy5jdXJzb3JSb3cpKTtcbiAgICAgICAgaWYgKGN1cikgdGhpcy5vblRpbGVUYXBwZWQoY3VyKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBjb25zdCBtb3ZlQ3Vyc29yID0gKGRjOiBudW1iZXIsIGRyOiBudW1iZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwgfHwgdGhpcy5odWQuaXNNb2RhbE9wZW4oKSkgcmV0dXJuO1xuICAgICAgdGhpcy5jdXJzb3JDb2wgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmN1cnNvckNvbCArIGRjLCAwLCAodGhpcy5yZWdpb24/LmNvbHMgPz8gNykgLSAxKTtcbiAgICAgIHRoaXMuY3Vyc29yUm93ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5jdXJzb3JSb3cgKyBkciwgMCwgKHRoaXMucmVnaW9uPy5yb3dzID8/IDUpIC0gMSk7XG4gICAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICB9O1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUxFRlQnLCAoKSA9PiBtb3ZlQ3Vyc29yKC0xLCAwKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tUklHSFQnLCAoKSA9PiBtb3ZlQ3Vyc29yKDEsIDApKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1VUCcsICgpID0+IG1vdmVDdXJzb3IoMCwgLTEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1ET1dOJywgKCkgPT4gbW92ZUN1cnNvcigwLCAxKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tQScsICgpID0+IG1vdmVDdXJzb3IoLTEsIDApKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1EJywgKCkgPT4gbW92ZUN1cnNvcigxLCAwKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tVycsICgpID0+IG1vdmVDdXJzb3IoMCwgLTEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TJywgKCkgPT4gbW92ZUN1cnNvcigwLCAxKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tVCcsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWRCeU1vZGFsICYmICF0aGlzLmh1ZC5pc01vZGFsT3BlbigpKSB7XG4gICAgICAgIHRoaXMuc2V0VG9vbE1vZGUodGhpcy50b29sTW9kZSA9PT0gJ3RhbWJvJyA/ICdyb3RhdGUnIDogJ3RhbWJvJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmh1ZC5tYXJrU2NlbmVSZWFkeSgpO1xuICAgIHRoaXMuc3luY1dpbmRvd0hhbmRsZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwYXJzZUFuaW1NZXRhZGF0YSgpOiB2b2lkIHtcbiAgICBjb25zdCBydW5NZXRhID0gdGhpcy5jYWNoZS5qc29uLmdldCgnY2hhc3F1aV9ydW5fX2FuaW1zJyk7XG4gICAgaWYgKHJ1bk1ldGEgJiYgdGhpcy5hbmltcy5leGlzdHMoJ2NoYXNxdWlfcnVuJykpIHtcbiAgICAgIHRoaXMuaGFzUnVuQW5pbSA9IHRydWU7XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShydW5NZXRhLm9yaWdpbikgJiYgcnVuTWV0YS5vcmlnaW4ubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIHRoaXMucnVuT3JpZ2luID0gW3J1bk1ldGEub3JpZ2luWzBdLCBydW5NZXRhLm9yaWdpblsxXV07XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGNoZWVyTWV0YSA9IHRoaXMuY2FjaGUuanNvbi5nZXQoJ2NoYXNxdWlfY2hlZXJfX2FuaW1zJyk7XG4gICAgaWYgKGNoZWVyTWV0YSAmJiB0aGlzLmFuaW1zLmV4aXN0cygnY2hhc3F1aV9jaGVlcicpKSB7XG4gICAgICB0aGlzLmhhc0NoZWVyQW5pbSA9IHRydWU7XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShjaGVlck1ldGEub3JpZ2luKSAmJiBjaGVlck1ldGEub3JpZ2luLmxlbmd0aCA9PT0gMikge1xuICAgICAgICB0aGlzLmNoZWVyT3JpZ2luID0gW2NoZWVyTWV0YS5vcmlnaW5bMF0sIGNoZWVyTWV0YS5vcmlnaW5bMV1dO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25UaXRsZURlbW9SdW5uZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudGl0bGVEZW1vUnVubmVyKSB7XG4gICAgICB0aGlzLnRpdGxlRGVtb1J1bm5lci5kZXN0cm95KCk7XG4gICAgICB0aGlzLnRpdGxlRGVtb1J1bm5lciA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgY29uc3QgdGV4ID0gdGhpcy5oYXNSdW5BbmltID8gJ2NoYXNxdWlfcnVuX19mMDAwJyA6ICdjaGFzcXVpX2lkbGUnO1xuICAgIGNvbnN0IHJ1bm5lciA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCB0ZXgpLnNldERlcHRoKDIyKTtcbiAgICBpZiAodGhpcy5oYXNSdW5BbmltKSB7XG4gICAgICBydW5uZXIuc2V0T3JpZ2luKHRoaXMucnVuT3JpZ2luWzBdLCB0aGlzLnJ1bk9yaWdpblsxXSk7XG4gICAgICBydW5uZXIucGxheSgnY2hhc3F1aV9ydW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcnVubmVyLnNldE9yaWdpbigwLjUsIDAuODUpO1xuICAgIH1cbiAgICB0aGlzLnRpdGxlRGVtb1J1bm5lciA9IHJ1bm5lcjtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWVGcm9tVGl0bGUoKTogdm9pZCB7XG4gICAgdm9pZCB0aGlzLmF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3VpJywgMC43KTtcbiAgICBpZiAodGhpcy50aXRsZURlbW9SdW5uZXIpIHtcbiAgICAgIHRoaXMudGl0bGVEZW1vUnVubmVyLmRlc3Ryb3koKTtcbiAgICAgIHRoaXMudGl0bGVEZW1vUnVubmVyID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICB0aGlzLnNjcmVlbk1vZGUgPSAncGxheWluZyc7XG4gICAgdGhpcy5odWQuc2hvd1BsYXlpbmcoKTtcbiAgICB0aGlzLmxvYWRSZWdpb24oMCwgZmFsc2UpO1xuICAgIHRoaXMuc3luY1dpbmRvd0hhbmRsZSgpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFJlZ2lvbihpZHg6IG51bWJlcik6IHZvaWQge1xuICAgIHZvaWQgdGhpcy5hdWRpby5pbml0QW5kVW5sb2NrKCk7XG4gICAgdGhpcy5zY3JlZW5Nb2RlID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuaHVkLnNob3dQbGF5aW5nKCk7XG4gICAgdGhpcy5sb2FkUmVnaW9uKE1hdGgubWF4KDAsIE1hdGgubWluKFJFR0lPTlMubGVuZ3RoIC0gMSwgaWR4KSksIGZhbHNlKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUb29sTW9kZShtb2RlOiBUb29sTW9kZSk6IHZvaWQge1xuICAgIHRoaXMudG9vbE1vZGUgPSBtb2RlO1xuICAgIHRoaXMuaHVkLnVwZGF0ZVRvb2xNb2RlKG1vZGUsIHRoaXMuc3VwcGxpZXMpO1xuICAgIHRoaXMucmVkcmF3QWxsVGlsZXMoKTtcbiAgICB0aGlzLnVwZGF0ZVR1dG9yaWFsQ29hY2goKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNb2RhbFBhdXNlZChwYXVzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSBwYXVzZWQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3VycmVudFNhdmUoKTogU2F2ZURhdGEge1xuICAgIHJldHVybiB0aGlzLnNhdmU7XG4gIH1cblxuICBwcml2YXRlIGxvYWRSZWdpb24oaWR4OiBudW1iZXIsIGlzVGl0bGVQcmV2aWV3OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5yZWdpb25JbmRleCA9IGlkeDtcbiAgICB0aGlzLnJlZ2lvbiA9IFJFR0lPTlNbaWR4XTtcbiAgICB0aGlzLmRpc3BhdGNoSW5kZXggPSAwO1xuICAgIHRoaXMuc3VwcGxpZXMgPSB0aGlzLnJlZ2lvbi5zdGFydGluZ1N1cHBsaWVzO1xuICAgIHRoaXMudG9vbE1vZGUgPSAncm90YXRlJztcbiAgICB0aGlzLnJlZ2lvblRpbWVCb251c0FjY3VtID0gMDtcbiAgICB0aGlzLmNsZWFyUnVubmVyQW5kUmVwYWlycygpO1xuXG4gICAgLy8gVHV0b3JpYWwgYWN0aXZlIG9ubHkgb24gUmVnaW9uIDAgaWYgbm90IGNvbXBsZXRlZCB5ZXRcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IGlkeCA9PT0gMCAmJiAhdGhpcy5zYXZlLnR1dG9yaWFsQ29tcGxldGVkID8gMCA6IDM7XG5cbiAgICAvLyBCYWNrZ3JvdW5kIHRhcGVzdHJ5XG4gICAgaWYgKHRoaXMuYmdJbWFnZSkge1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldFRleHR1cmUodGhpcy5yZWdpb24uYmFja2dyb3VuZEtleSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCB0aGlzLnJlZ2lvbi5iYWNrZ3JvdW5kS2V5KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0RGVwdGgoMCk7XG4gICAgfVxuXG4gICAgLy8gUmVidWlsZCBncmlkIHN0YXRlXG4gICAgdGhpcy5ncmlkLmNsZWFyKCk7XG4gICAgdGhpcy5ib2FyZENvbnRhaW5lci5yZW1vdmVBbGwodHJ1ZSk7XG4gICAgdGhpcy52aXN1YWxzLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGJwIG9mIHRoaXMucmVnaW9uLnRpbGVzKSB7XG4gICAgICBjb25zdCBzdGF0ZTogVGlsZVN0YXRlID0ge1xuICAgICAgICBjb2w6IGJwLmNvbCxcbiAgICAgICAgcm93OiBicC5yb3csXG4gICAgICAgIGtpbmQ6IGJwLmtpbmQsXG4gICAgICAgIHNoYXBlOiBicC5zaGFwZSxcbiAgICAgICAgcm90YXRpb246IGJwLmluaXRpYWxSb3RhdGlvbixcbiAgICAgICAgYWx0aXR1ZGU6IGJwLmFsdGl0dWRlLFxuICAgICAgICBmaXhlZDogQm9vbGVhbihicC5maXhlZCksXG4gICAgICAgIGxhYmVsOiBicC5sYWJlbCxcbiAgICAgICAgb3V0cG9zdElkOiBicC5vdXRwb3N0SWQsXG4gICAgICAgIGhhc1RhbWJvOiBCb29sZWFuKGJwLmhhc0luaXRpYWxUYW1ibyksXG4gICAgICAgIGRhbWFnZWQ6IEJvb2xlYW4oYnAuc3RhcnRzRGFtYWdlZCksXG4gICAgICAgIHJlcGFpclByb2dyZXNzOiAwLFxuICAgICAgICBpc1JlcGFpcmluZzogZmFsc2UsXG4gICAgICAgIHBvd2VyZWQ6IGZhbHNlLFxuICAgICAgICBtaW5TdGFtaW5hUmVtYWluaW5nOiAtMSxcbiAgICAgIH07XG4gICAgICB0aGlzLmdyaWQuc2V0KHRpbGVLZXkoYnAuY29sLCBicC5yb3cpLCBzdGF0ZSk7XG4gICAgICB0aGlzLmNyZWF0ZVRpbGVWaXN1YWwoc3RhdGUpO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0U2NlbmUoKTtcbiAgICB0aGlzLnNldHVwRGlzcGF0Y2goMCwgaXNUaXRsZVByZXZpZXcpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVUaWxlVmlzdWFsKHRpbGU6IFRpbGVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICBjb25zdCBwbGF0ZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3Qgcm9hZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3Qgb3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29udGFpbmVyLmFkZChbcGxhdGVHZngsIHJvYWRHZngsIG92ZXJsYXlHZnhdKTtcblxuICAgIGNvbnN0IHZpczogVGlsZVZpc3VhbCA9IHtcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHBsYXRlR2Z4LFxuICAgICAgcm9hZEdmeCxcbiAgICAgIG92ZXJsYXlHZngsXG4gICAgfTtcblxuICAgIGlmICh0aWxlLmtpbmQgPT09ICdicmlkZ2UnKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCAnYnJpZGdlX3N0YXRlcycsIHRpbGUuZGFtYWdlZCA/IDEgOiAwKTtcbiAgICAgIHNwLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICBjb250YWluZXIuYWRkKHNwKTtcbiAgICAgIHZpcy5icmlkZ2VTcHJpdGUgPSBzcDtcbiAgICB9IGVsc2UgaWYgKHRpbGUua2luZCA9PT0gJ2N1c2NvJykge1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTQsICdjdXNjb19odWInKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgY29udGFpbmVyLmFkZChpbWcpO1xuICAgICAgdmlzLmh1YlNwcml0ZSA9IGltZztcbiAgICB9IGVsc2UgaWYgKHRpbGUua2luZCA9PT0gJ291dHBvc3QnKSB7XG4gICAgICBjb25zdCBpbWcgPSB0aGlzLmFkZC5pbWFnZSgwLCAtNCwgJ291dHBvc3RfY2l0eScpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICBjb250YWluZXIuYWRkKGltZyk7XG4gICAgICB2aXMuaHViU3ByaXRlID0gaW1nO1xuICAgIH1cblxuICAgIGlmICh0aWxlLmtpbmQgPT09ICdyb2FkJykge1xuICAgICAgY29uc3QgdGFtYm8gPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMCwgLTIsICd0YW1ib19zdGF0aW9uJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldFZpc2libGUodGlsZS5oYXNUYW1ibyk7XG4gICAgICBjb250YWluZXIuYWRkKHRhbWJvKTtcbiAgICAgIHZpcy50YW1ib1Nwcml0ZSA9IHRhbWJvO1xuICAgIH1cblxuICAgIGlmICh0aWxlLmxhYmVsKSB7XG4gICAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAzNCwgdGlsZS5sYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFVSSwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY4ZWEnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTksIDI5LCA1MSwgMC44NCknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNSwgcmlnaHQ6IDUsIHRvcDogMiwgYm90dG9tOiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgY29udGFpbmVyLmFkZChsYmwpO1xuICAgICAgdmlzLmxhYmVsVGV4dCA9IGxibDtcbiAgICB9XG5cbiAgICBpZiAodGlsZS5raW5kICE9PSAnYmxvY2tlZCcpIHtcbiAgICAgIGNvbnN0IHN0YW0gPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAtMjgsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVVJLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y3ZWVkYicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxOSwgMjksIDUxLCAwLjgpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IGxlZnQ6IDQsIHJpZ2h0OiA0LCB0b3A6IDEsIGJvdHRvbTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb250YWluZXIuYWRkKHN0YW0pO1xuICAgICAgdmlzLnN0YW1pbmFUZXh0ID0gc3RhbTtcblxuICAgICAgY29uc3QgYWxlcnQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAtMzIsICdcdTI2QTAgVEFQIFJFUEFJUicsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhVUksIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTAuNXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY3ZWQnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNiOTFjMWMnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNSwgcmlnaHQ6IDUsIHRvcDogMiwgYm90dG9tOiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnRhaW5lci5hZGQoYWxlcnQpO1xuICAgICAgdmlzLmFsZXJ0VGV4dCA9IGFsZXJ0O1xuXG4gICAgICAvLyBJbnRlcmFjdGl2ZSBoaXQgem9uZVxuICAgICAgY29udGFpbmVyLnNldFNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25UaWxlVGFwcGVkKHRpbGUpKTtcbiAgICB9XG5cbiAgICB0aGlzLmJvYXJkQ29udGFpbmVyLmFkZChjb250YWluZXIpO1xuICAgIHRoaXMudmlzdWFscy5zZXQodGlsZUtleSh0aWxlLmNvbCwgdGlsZS5yb3cpLCB2aXMpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cERpc3BhdGNoKGluZGV4OiBudW1iZXIsIGlzVGl0bGVQcmV2aWV3OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5kaXNwYXRjaEluZGV4ID0gaW5kZXg7XG4gICAgY29uc3QgZGlzcCA9IHRoaXMuY3VycmVudERpc3BhdGNoKCk7XG4gICAgdGhpcy5kaXNwYXRjaFJlbWFpbmluZ1NlYyA9IGRpc3AudGltZUxpbWl0U2VjO1xuICAgIHRoaXMuZGlzcGF0Y2hFbGFwc2VkU2VjID0gMDtcbiAgICB0aGlzLnN0b3JtVHJpZ2dlcmVkRm9yRGlzcGF0Y2ggPSBmYWxzZTtcblxuICAgIGlmIChkaXNwLnByZURhbWFnZUNvb3JkKSB7XG4gICAgICBjb25zdCBkdCA9IHRoaXMuZ3JpZC5nZXQodGlsZUtleShkaXNwLnByZURhbWFnZUNvb3JkLmNvbCwgZGlzcC5wcmVEYW1hZ2VDb29yZC5yb3cpKTtcbiAgICAgIGlmIChkdCkge1xuICAgICAgICBkdC5kYW1hZ2VkID0gdHJ1ZTtcbiAgICAgICAgZHQuaXNSZXBhaXJpbmcgPSBmYWxzZTtcbiAgICAgICAgZHQucmVwYWlyUHJvZ3Jlc3MgPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlTmV0d29yayhmYWxzZSk7XG4gICAgdGhpcy5odWQudXBkYXRlVG9wU3RhdHModGhpcy5yZWdpb24sIHRoaXMuc3VwcGxpZXMsIHRoaXMuc2F2ZSk7XG4gICAgdGhpcy5odWQudXBkYXRlVG9vbE1vZGUodGhpcy50b29sTW9kZSwgdGhpcy5zdXBwbGllcyk7XG4gICAgdGhpcy5odWQudXBkYXRlRGlzcGF0Y2goXG4gICAgICBkaXNwLFxuICAgICAgdGhpcy5kaXNwYXRjaFJlbWFpbmluZ1NlYyxcbiAgICAgIHRoaXMuZGlzcGF0Y2hJbmRleCxcbiAgICAgIHRoaXMucmVnaW9uLmRpc3BhdGNoZXMubGVuZ3RoXG4gICAgKTtcbiAgICB0aGlzLnVwZGF0ZVR1dG9yaWFsQ29hY2goKTtcblxuICAgIC8vIEF1dG8tc2hvdyBlZHVjYXRpb25hbCBwb3AtdXAgaWYgdGhpcyBkaXNwYXRjaCBpbnRyb2R1Y2VzIGEgbmV3IGNvbmNlcHRcbiAgICBpZiAoIWlzVGl0bGVQcmV2aWV3ICYmIGRpc3AuaW50cm9Db25jZXB0SWQpIHtcbiAgICAgIHRoaXMubWF5YmVTaG93Q29uY2VwdChkaXNwLmludHJvQ29uY2VwdElkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG1heWJlU2hvd0NvbmNlcHQoY29uY2VwdElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zYXZlLnNlZW5Db25jZXB0cy5pbmNsdWRlcyhjb25jZXB0SWQpKSByZXR1cm47XG4gICAgY29uc3QgY29uY2VwdCA9IENPTkNFUFRTW2NvbmNlcHRJZF07XG4gICAgaWYgKCFjb25jZXB0KSByZXR1cm47XG4gICAgdGhpcy5zYXZlLnNlZW5Db25jZXB0cy5wdXNoKGNvbmNlcHRJZCk7XG4gICAgdm9pZCBwZXJzaXN0U2F2ZSh0aGlzLnNhdmUpO1xuICAgIHRoaXMucGF1c2VkQnlNb2RhbCA9IHRydWU7XG4gICAgdGhpcy5odWQub3BlbkNvbmNlcHRNb2RhbChjb25jZXB0LCAoKSA9PiB7XG4gICAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSBmYWxzZTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3VycmVudERpc3BhdGNoKCk6IERpc3BhdGNoRGVmIHtcbiAgICByZXR1cm4gdGhpcy5yZWdpb24uZGlzcGF0Y2hlc1tcbiAgICAgIE1hdGgubWluKHRoaXMuZGlzcGF0Y2hJbmRleCwgdGhpcy5yZWdpb24uZGlzcGF0Y2hlcy5sZW5ndGggLSAxKVxuICAgIF07XG4gIH1cblxuICBwcml2YXRlIGxheW91dFNjZW5lKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIENvdmVyIGJhY2tncm91bmQgdGFwZXN0cnkgc21vb3RobHkgd2l0aG91dCBkaXN0b3J0aW9uXG4gICAgaWYgKHRoaXMuYmdJbWFnZSkge1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMik7XG4gICAgICBjb25zdCB0ZXhXID0gdGhpcy5iZ0ltYWdlLndpZHRoIHx8IDIwNDg7XG4gICAgICBjb25zdCB0ZXhIID0gdGhpcy5iZ0ltYWdlLmhlaWdodCB8fCAxMDI0O1xuICAgICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCh3IC8gdGV4VywgaCAvIHRleEgpO1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldFNjYWxlKHNjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBSZXNlcnZlIHNhZmUgSFVEIG1hcmdpbnMgdG9wICYgYm90dG9tIHNvIHRpbGVzIG5ldmVyIGNvbGxpZGUgd2l0aCBIVUQgYmFyc1xuICAgIGNvbnN0IGlzTmFycm93ID0gdyA8IDY4MDtcbiAgICBjb25zdCBpc1Nob3J0TGFuZHNjYXBlID0gaCA8IDQ2MDtcbiAgICBjb25zdCB0b3BSZXNlcnZlID0gaXNTaG9ydExhbmRzY2FwZSA/IDgyIDogaXNOYXJyb3cgPyAxNTUgOiAxMTI7XG4gICAgY29uc3QgYm90dG9tUmVzZXJ2ZSA9IGlzU2hvcnRMYW5kc2NhcGUgPyA1NCA6IGlzTmFycm93ID8gMTI4IDogODg7XG4gICAgY29uc3Qgc2lkZVJlc2VydmUgPSBpc05hcnJvdyA/IDE0IDogMjg7XG5cbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyNDAsIHcgLSBzaWRlUmVzZXJ2ZSAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDIwMCwgaCAtIHRvcFJlc2VydmUgLSBib3R0b21SZXNlcnZlKTtcblxuICAgIGNvbnN0IGNvbHMgPSB0aGlzLnJlZ2lvbj8uY29scyA/PyA3O1xuICAgIGNvbnN0IHJvd3MgPSB0aGlzLnJlZ2lvbj8ucm93cyA/PyA1O1xuXG4gICAgdGhpcy50aWxlU2l6ZSA9IE1hdGguZmxvb3IoTWF0aC5taW4oYXZhaWxXIC8gY29scywgYXZhaWxIIC8gcm93cywgMTE4KSk7XG4gICAgY29uc3QgYm9hcmRXID0gdGhpcy50aWxlU2l6ZSAqIGNvbHM7XG4gICAgY29uc3QgYm9hcmRIID0gdGhpcy50aWxlU2l6ZSAqIHJvd3M7XG5cbiAgICB0aGlzLmJvYXJkT3JpZ2luWCA9IE1hdGguZmxvb3IoKHcgLSBib2FyZFcpIC8gMik7XG4gICAgdGhpcy5ib2FyZE9yaWdpblkgPSBNYXRoLmZsb29yKHRvcFJlc2VydmUgKyAoYXZhaWxIIC0gYm9hcmRIKSAvIDIpO1xuXG4gICAgLy8gUG9zaXRpb24gZXZlcnkgdGlsZSB2aXN1YWxcbiAgICBmb3IgKGNvbnN0IHRpbGUgb2YgdGhpcy5ncmlkLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnZpc3VhbHMuZ2V0KHRpbGVLZXkodGlsZS5jb2wsIHRpbGUucm93KSk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICBjb25zdCBjeCA9IHRoaXMudGlsZUNlbnRlclgodGlsZS5jb2wpO1xuICAgICAgY29uc3QgY3kgPSB0aGlzLnRpbGVDZW50ZXJZKHRpbGUucm93KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24oY3gsIGN5KTtcbiAgICAgIGlmICh0aWxlLmtpbmQgIT09ICdibG9ja2VkJykge1xuICAgICAgICB2aXMuY29udGFpbmVyLnNldFNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbnN0IGhpdEFyZWEgPSB2aXMuY29udGFpbmVyLmlucHV0Py5oaXRBcmVhIGFzIFBoYXNlci5HZW9tLlJlY3RhbmdsZSB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKGhpdEFyZWEpIHtcbiAgICAgICAgICBoaXRBcmVhLnNldFNpemUodGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgICAgaGl0QXJlYS5zZXRQb3NpdGlvbigtdGhpcy50aWxlU2l6ZSAvIDIsIC10aGlzLnRpbGVTaXplIC8gMik7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3Qgc3ByaXRlU2NhbGUgPSAodGhpcy50aWxlU2l6ZSAqIDAuODIpIC8gMjU2O1xuICAgICAgaWYgKHZpcy5odWJTcHJpdGUpIHtcbiAgICAgICAgdmlzLmh1YlNwcml0ZS5zZXRTY2FsZShzcHJpdGVTY2FsZSAqIDEuMTIpO1xuICAgICAgfVxuICAgICAgaWYgKHZpcy50YW1ib1Nwcml0ZSkge1xuICAgICAgICB2aXMudGFtYm9TcHJpdGUuc2V0U2NhbGUoc3ByaXRlU2NhbGUgKiAwLjg4KTtcbiAgICAgIH1cbiAgICAgIGlmICh2aXMuYnJpZGdlU3ByaXRlKSB7XG4gICAgICAgIHZpcy5icmlkZ2VTcHJpdGUuc2V0U2NhbGUoKHRoaXMudGlsZVNpemUgKiAwLjk2KSAvIDI1Nik7XG4gICAgICB9XG4gICAgICBpZiAodmlzLmxhYmVsVGV4dCkge1xuICAgICAgICB2aXMubGFiZWxUZXh0LnNldFBvc2l0aW9uKDAsIHRoaXMudGlsZVNpemUgKiAwLjM3KTtcbiAgICAgICAgdmlzLmxhYmVsVGV4dC5zZXRGb250U2l6ZSh0aGlzLnRpbGVTaXplIDwgNjQgPyAnMTBweCcgOiAnMTJweCcpO1xuICAgICAgfVxuICAgICAgaWYgKHZpcy5zdGFtaW5hVGV4dCkge1xuICAgICAgICB2aXMuc3RhbWluYVRleHQuc2V0UG9zaXRpb24oMCwgLXRoaXMudGlsZVNpemUgKiAwLjM0KTtcbiAgICAgIH1cbiAgICAgIGlmICh2aXMuYWxlcnRUZXh0KSB7XG4gICAgICAgIHZpcy5hbGVydFRleHQuc2V0UG9zaXRpb24oMCwgLXRoaXMudGlsZVNpemUgKiAwLjM1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlZHJhd0FsbFRpbGVzKCk7XG4gIH1cblxuICBwcml2YXRlIHRpbGVDZW50ZXJYKGNvbDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5ib2FyZE9yaWdpblggKyAoY29sICsgMC41KSAqIHRoaXMudGlsZVNpemU7XG4gIH1cblxuICBwcml2YXRlIHRpbGVDZW50ZXJZKHJvdzogbnVtYmVyKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5ib2FyZE9yaWdpblkgKyAocm93ICsgMC41KSAqIHRoaXMudGlsZVNpemU7XG4gIH1cblxuICBwcml2YXRlIG9uVGlsZVRhcHBlZCh0aWxlOiBUaWxlU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5Nb2RlICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWRCeU1vZGFsIHx8IHRoaXMuaHVkLmlzTW9kYWxPcGVuKCkpIHJldHVybjtcbiAgICBpZiAodGhpcy5hY3RpdmVSdW5uZXIpIHJldHVybjtcblxuICAgIHZvaWQgdGhpcy5hdWRpby5pbml0QW5kVW5sb2NrKCk7XG5cbiAgICAvLyAxLiBUYXBwaW5nIGEgZGFtYWdlZCB0aWxlIEFMV0FZUyBkaXNwYXRjaGVzIGEgcmVwYWlyIGNyZXcgZnJvbSBuZWFyZXN0IFRhbWJvL0N1c2NvXG4gICAgaWYgKHRpbGUuZGFtYWdlZCkge1xuICAgICAgaWYgKCF0aWxlLmlzUmVwYWlyaW5nKSB7XG4gICAgICAgIHRoaXMuc3RhcnRSZXBhaXJDcmV3KHRpbGUpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDIuIFRhbWJvIFBsYWNlbWVudCBNb2RlXG4gICAgaWYgKHRoaXMudG9vbE1vZGUgPT09ICd0YW1ibycpIHtcbiAgICAgIGlmICh0aWxlLmtpbmQgPT09ICdyb2FkJyAmJiAhdGlsZS5oYXNUYW1ibyAmJiB0aGlzLnN1cHBsaWVzID4gMCkge1xuICAgICAgICB0aWxlLmhhc1RhbWJvID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zdXBwbGllcyAtPSAxO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3RhbWJvJywgMC44Mik7XG4gICAgICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLnRpbGVDZW50ZXJYKHRpbGUuY29sKSwgdGhpcy50aWxlQ2VudGVyWSh0aWxlLnJvdyksIDB4ZjZjOTUzLCAxMik7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICAgICAgdGhpcy50aWxlQ2VudGVyWCh0aWxlLmNvbCksXG4gICAgICAgICAgdGhpcy50aWxlQ2VudGVyWSh0aWxlLnJvdykgLSAxOCxcbiAgICAgICAgICAnVGFtYm8gQnVpbHQhJyxcbiAgICAgICAgICAnI2Y2Yzk1MydcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy50b29sTW9kZSA9ICdyb3RhdGUnO1xuICAgICAgICB0aGlzLmh1ZC51cGRhdGVUb3BTdGF0cyh0aGlzLnJlZ2lvbiwgdGhpcy5zdXBwbGllcywgdGhpcy5zYXZlKTtcbiAgICAgICAgdGhpcy5odWQudXBkYXRlVG9vbE1vZGUodGhpcy50b29sTW9kZSwgdGhpcy5zdXBwbGllcyk7XG5cbiAgICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAyO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrKHRydWUpO1xuICAgICAgICB0aGlzLnVwZGF0ZVR1dG9yaWFsQ29hY2goKTtcbiAgICAgICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3VpJywgMC40NSk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICAgICAgdGhpcy50aWxlQ2VudGVyWCh0aWxlLmNvbCksXG4gICAgICAgICAgdGhpcy50aWxlQ2VudGVyWSh0aWxlLnJvdykgLSAxNCxcbiAgICAgICAgICB0aWxlLmhhc1RhbWJvID8gJ0FscmVhZHkgYSBUYW1ibycgOiAnUGxhY2Ugb24gUm9hZCBUaWxlJyxcbiAgICAgICAgICAnI2ZiYmYyNCdcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAzLiBSb3RhdGUgTW9kZTogcm90YXRlIG5vbi1maXhlZCByb2FkIHRpbGVzIDkwIGRlZyBjbG9ja3dpc2VcbiAgICBpZiAoIXRpbGUuZml4ZWQgJiYgdGlsZS5raW5kID09PSAncm9hZCcpIHtcbiAgICAgIHRpbGUucm90YXRpb24gPSAodGlsZS5yb3RhdGlvbiArIDEpICUgNDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgncm90YXRlJywgMC43Mik7XG5cbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMudmlzdWFscy5nZXQodGlsZUtleSh0aWxlLmNvbCwgdGlsZS5yb3cpKTtcbiAgICAgIGlmICh2aXMpIHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB2aXMucm9hZEdmeCxcbiAgICAgICAgICBzY2FsZVg6IDEuMDksXG4gICAgICAgICAgc2NhbGVZOiAxLjA5LFxuICAgICAgICAgIGR1cmF0aW9uOiA3NSxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrKHRydWUpO1xuXG4gICAgICAvLyBUdXRvcmlhbCBwcm9ncmVzc2lvbjogU3RlcCAwIC0+IFN0ZXAgMSB3aGVuIFBpc2FjIGNvbm5lY3RzIVxuICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwICYmIHRoaXMubGFzdEV2YWwuY29ubmVjdGVkVG9UYXJnZXQpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHQoJ2FsdGl0dWRlX3RhbWJvJyk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMudXBkYXRlVHV0b3JpYWxDb2FjaCgpO1xuICAgICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGFydFJlcGFpckNyZXcodGlsZTogVGlsZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgbmVhcmVzdCA9IGZpbmROZWFyZXN0UmVwYWlyT3JpZ2luKHRoaXMuZ3JpZCwgdGlsZSk7XG4gICAgaWYgKCFuZWFyZXN0KSByZXR1cm47XG5cbiAgICB0aWxlLmlzUmVwYWlyaW5nID0gdHJ1ZTtcbiAgICB0aWxlLnJlcGFpclByb2dyZXNzID0gMDtcblxuICAgIC8vIENsb3NlciBUYW1ib3MgcmVwYWlyIG11Y2ggZmFzdGVyIChyZWFsLXdvcmxkIGxvZ2lzdGljcyEpXG4gICAgY29uc3QgZHVyYXRpb24gPSBNYXRoLm1heCgxLjYsIE1hdGgubWluKDQuNiwgMS4yICsgbmVhcmVzdC5kaXN0VGlsZXMgKiAwLjc1KSk7XG5cbiAgICBjb25zdCBveCA9IHRoaXMudGlsZUNlbnRlclgobmVhcmVzdC5vcmlnaW4uY29sKTtcbiAgICBjb25zdCBveSA9IHRoaXMudGlsZUNlbnRlclkobmVhcmVzdC5vcmlnaW4ucm93KTtcbiAgICBjb25zdCB0eCA9IHRoaXMudGlsZUNlbnRlclgodGlsZS5jb2wpO1xuICAgIGNvbnN0IHR5ID0gdGhpcy50aWxlQ2VudGVyWSh0aWxlLnJvdyk7XG5cbiAgICBjb25zdCBsaW5lR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBjcmV3RG90ID0gdGhpcy5hZGQuY29udGFpbmVyKG94LCBveSk7XG4gICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMTEsIDB4MmY2YjQ3KS5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZjZjOTUzKTtcbiAgICBjb25zdCBpY29uID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTI2OTInLCB7IGZvbnRTaXplOiAnMTJweCcsIGNvbG9yOiAnI2ZmZjhlYScgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGNyZXdEb3QuYWRkKFtiYWRnZSwgaWNvbl0pO1xuICAgIHRoaXMuZnhDb250YWluZXIuYWRkKFtsaW5lR2Z4LCBjcmV3RG90XSk7XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3VpJywgMC44KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgdHgsXG4gICAgICB0eSAtIDIwLFxuICAgICAgYEJ1aWxkZXJzIHNlbnQgKCR7ZHVyYXRpb24udG9GaXhlZCgxKX1zKWAsXG4gICAgICAnIzg2ZWZhYydcbiAgICApO1xuXG4gICAgdGhpcy5hY3RpdmVSZXBhaXJzLnB1c2goe1xuICAgICAgdGFyZ2V0OiB0aWxlLFxuICAgICAgb3JpZ2luWDogb3gsXG4gICAgICBvcmlnaW5ZOiBveSxcbiAgICAgIHRhcmdldFg6IHR4LFxuICAgICAgdGFyZ2V0WTogdHksXG4gICAgICBkdXJhdGlvbixcbiAgICAgIGVsYXBzZWQ6IDAsXG4gICAgICBjcmV3RG90LFxuICAgICAgbGluZUdmeCxcbiAgICB9KTtcbiAgICB0aGlzLnJlZHJhd0FsbFRpbGVzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlY29tcHV0ZU5ldHdvcmsocGxheUNoaW1lT25OZXdTYWZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgd2FzU2FmZSA9IHRoaXMubGFzdEV2YWwuc3RhbWluYVNhZmU7XG4gICAgY29uc3QgZGlzcCA9IHRoaXMuY3VycmVudERpc3BhdGNoKCk7XG4gICAgdGhpcy5sYXN0RXZhbCA9IGV2YWx1YXRlTmV0d29yayhcbiAgICAgIHRoaXMuZ3JpZCxcbiAgICAgIHRoaXMucmVnaW9uLmNvbHMsXG4gICAgICB0aGlzLnJlZ2lvbi5yb3dzLFxuICAgICAgZGlzcC50YXJnZXRPdXRwb3N0SWRcbiAgICApO1xuXG4gICAgaWYgKHBsYXlDaGltZU9uTmV3U2FmZSAmJiAhd2FzU2FmZSAmJiB0aGlzLmxhc3RFdmFsLnN0YW1pbmFTYWZlKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Nvbm5lY3QnLCAwLjc4KTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgSFVEIHJvdXRlIHN0YXR1cyBwaWxsXG4gICAgaWYgKHRoaXMuYWN0aXZlUnVubmVyKSB7XG4gICAgICB0aGlzLmh1ZC51cGRhdGVSb3V0ZVN0YXR1cygnb2snLCAnQ2hhc3F1aSBydW5uZXIgc3ByaW50aW5nIGFsb25nIHRoZSBRaGFwYXEgXHUwMEQxYW4hJywgZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sYXN0RXZhbC5zdGFtaW5hU2FmZSkge1xuICAgICAgdGhpcy5odWQudXBkYXRlUm91dGVTdGF0dXMoXG4gICAgICAgICdvaycsXG4gICAgICAgIGBHb2xkZW4gY2lyY3VpdCB0byAke2Rpc3AudGFyZ2V0TmFtZX0gaXMgcmVhZHkhIFRhcCBTZW5kIENoYXNxdWkuYCxcbiAgICAgICAgdHJ1ZVxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubGFzdEV2YWwuY29ubmVjdGVkVG9UYXJnZXQgJiYgIXRoaXMubGFzdEV2YWwuc3RhbWluYVNhZmUpIHtcbiAgICAgIHRoaXMuaHVkLnVwZGF0ZVJvdXRlU3RhdHVzKFxuICAgICAgICAnd2FybicsXG4gICAgICAgICdDb25uZWN0ZWQsIGJ1dCBzdGVlcCBwYXNzZXMgdGlyZSB0aGUgcnVubmVyISBQbGFjZSBhIFRhbWJvIGFsb25nIHRoZSBwYXRoLicsXG4gICAgICAgIGZhbHNlXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sYXN0RXZhbC5kYW1hZ2VkT25Sb3V0ZSkge1xuICAgICAgdGhpcy5odWQudXBkYXRlUm91dGVTdGF0dXMoXG4gICAgICAgICdiYWQnLFxuICAgICAgICAnQSBicmlkZ2Ugb3Igcm9hZCBvbiB0aGlzIHJvdXRlIGlzIGRhbWFnZWQhIFRhcCBpdCB0byBkaXNwYXRjaCByZXBhaXIgYnVpbGRlcnMuJyxcbiAgICAgICAgZmFsc2VcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaHVkLnVwZGF0ZVJvdXRlU3RhdHVzKFxuICAgICAgICAnaWRsZScsXG4gICAgICAgIGBSb3RhdGUgZ29sZGVuIHJvYWQgdGlsZXMgdG8gbGluayBDdXNjbyB0byAke2Rpc3AudGFyZ2V0TmFtZX0uYCxcbiAgICAgICAgZmFsc2VcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWRyYXdBbGxUaWxlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVUdXRvcmlhbENvYWNoKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnJlZ2lvbkluZGV4ICE9PSAwIHx8IHRoaXMuZGlzcGF0Y2hJbmRleCAhPT0gMCB8fCB0aGlzLnR1dG9yaWFsU3RlcCA+PSAzKSB7XG4gICAgICB0aGlzLmh1ZC5zZXRDb2FjaE1lc3NhZ2UobnVsbCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSB7XG4gICAgICB0aGlzLmh1ZC5zZXRDb2FjaE1lc3NhZ2UoXG4gICAgICAgICc8c3Ryb25nPkd1aWRlZCBTdGVwIDEgb2YgMzo8L3N0cm9uZz4gVGFwIHRoZSBnbG93aW5nIHJvYWQgdGlsZSBuZXh0IHRvIDxzdHJvbmc+Q3VzY288L3N0cm9uZz4gdG8gcm90YXRlIGl0IGFuZCBjb21wbGV0ZSB0aGUgZ29sZGVuIGNpcmN1aXQgdG8gPHN0cm9uZz5QaXNhYzwvc3Ryb25nPiEnXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDEpIHtcbiAgICAgIGlmICh0aGlzLnRvb2xNb2RlICE9PSAndGFtYm8nKSB7XG4gICAgICAgIHRoaXMuaHVkLnNldENvYWNoTWVzc2FnZShcbiAgICAgICAgICAnPHN0cm9uZz5HdWlkZWQgU3RlcCAyIG9mIDM6PC9zdHJvbmc+IFRoZSBzdGVlcCBIaWdoIFBhc3MgZHJhaW5zIHN0YW1pbmEhIFRhcCA8c3Ryb25nPlx1MjZGQSBQbGFjZSBUYW1ibzwvc3Ryb25nPiBiZWxvdywgdGhlbiB0YXAgdGhlIGdsb3dpbmcgcGFzcyB0aWxlLidcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuaHVkLnNldENvYWNoTWVzc2FnZShcbiAgICAgICAgICAnPHN0cm9uZz5HdWlkZWQgU3RlcCAyIG9mIDM6PC9zdHJvbmc+IE5vdyB0YXAgdGhlIGdsb3dpbmcgPHN0cm9uZz5IaWdoIFBhc3MgKFx1MjVCMlx1MjVCMik8L3N0cm9uZz4gdGlsZSBiZXR3ZWVuIEN1c2NvIGFuZCBQaXNhYyB0byBidWlsZCB5b3VyIFRhbWJvIHdheXN0YXRpb24hJ1xuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIHRoaXMuaHVkLnNldENvYWNoTWVzc2FnZShcbiAgICAgICAgJzxzdHJvbmc+R3VpZGVkIFN0ZXAgMyBvZiAzOjwvc3Ryb25nPiBZb3VyIHJvYWQgaXMgZ29sZGVuIGFuZCBzdGFtaW5hLXNhZmUhIFRhcCA8c3Ryb25nPlx1MjVCNiBTZW5kIENoYXNxdWk8L3N0cm9uZz4gdG8gZGlzcGF0Y2ggdGhlIEtoaXB1IHJlY29yZCEnXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3QWxsVGlsZXMoKTogdm9pZCB7XG4gICAgY29uc3QgZGlzcCA9IHRoaXMuY3VycmVudERpc3BhdGNoKCk7XG4gICAgY29uc3QgcyA9IHRoaXMudGlsZVNpemU7XG4gICAgY29uc3QgaGFsZiA9IHMgLyAyO1xuXG4gICAgZm9yIChjb25zdCB0aWxlIG9mIHRoaXMuZ3JpZC52YWx1ZXMoKSkge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy52aXN1YWxzLmdldCh0aWxlS2V5KHRpbGUuY29sLCB0aWxlLnJvdykpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICB2aXMucGxhdGVHZnguY2xlYXIoKTtcbiAgICAgIHZpcy5yb2FkR2Z4LmNsZWFyKCk7XG4gICAgICB2aXMub3ZlcmxheUdmeC5jbGVhcigpO1xuXG4gICAgICBpZiAodGlsZS5raW5kID09PSAnYmxvY2tlZCcpIGNvbnRpbnVlO1xuXG4gICAgICAvLyAxLiBXb3ZlbiB0aWxlIGJhY2tpbmcgcGxhdGVcbiAgICAgIGNvbnN0IGlzVGFyZ2V0ID0gdGlsZS5vdXRwb3N0SWQgPT09IGRpc3AudGFyZ2V0T3V0cG9zdElkO1xuICAgICAgY29uc3QgcGxhdGVGaWxsID1cbiAgICAgICAgdGlsZS5hbHRpdHVkZSA9PT0gJ3Bhc3MnXG4gICAgICAgICAgPyAweDVjMzcyOFxuICAgICAgICAgIDogdGlsZS5hbHRpdHVkZSA9PT0gJ2hpZ2hsYW5kJ1xuICAgICAgICAgICAgPyAweDQ1NDYyZlxuICAgICAgICAgICAgOiAweDJhNGEzODtcbiAgICAgIGNvbnN0IHBsYXRlQWxwaGEgPSB0aWxlLmtpbmQgPT09ICdjdXNjbycgfHwgdGlsZS5raW5kID09PSAnb3V0cG9zdCcgPyAwLjUyIDogMC42NDtcblxuICAgICAgdmlzLnBsYXRlR2Z4LmZpbGxTdHlsZShwbGF0ZUZpbGwsIHBsYXRlQWxwaGEpO1xuICAgICAgdmlzLnBsYXRlR2Z4LmZpbGxSb3VuZGVkUmVjdCgtaGFsZiArIDQsIC1oYWxmICsgNCwgcyAtIDgsIHMgLSA4LCAxMCk7XG5cbiAgICAgIC8vIFN1YnRsZSBib3JkZXIgKGdvbGQgaWYgcG93ZXJlZCwgY3JpbXNvbiBpZiBkYW1hZ2VkLCBjcmVhbSBvdGhlcndpc2UpXG4gICAgICBjb25zdCBib3JkZXJDb2xvciA9IHRpbGUuZGFtYWdlZFxuICAgICAgICA/IDB4Zjg3MTcxXG4gICAgICAgIDogaXNUYXJnZXRcbiAgICAgICAgICA/IDB4ZjZjOTUzXG4gICAgICAgICAgOiB0aWxlLnBvd2VyZWRcbiAgICAgICAgICAgID8gMHhlM2E3M2JcbiAgICAgICAgICAgIDogMHhlYWRiYzA7XG4gICAgICBjb25zdCBib3JkZXJBbHBoYSA9IHRpbGUuZGFtYWdlZCB8fCBpc1RhcmdldCB8fCB0aWxlLnBvd2VyZWQgPyAwLjkgOiAwLjM1O1xuICAgICAgdmlzLnBsYXRlR2Z4LmxpbmVTdHlsZShpc1RhcmdldCB8fCB0aWxlLmRhbWFnZWQgPyAyLjUgOiAxLjUsIGJvcmRlckNvbG9yLCBib3JkZXJBbHBoYSk7XG4gICAgICB2aXMucGxhdGVHZnguc3Ryb2tlUm91bmRlZFJlY3QoLWhhbGYgKyA0LCAtaGFsZiArIDQsIHMgLSA4LCBzIC0gOCwgMTApO1xuXG4gICAgICAvLyAyLiBBbHRpdHVkZSBjaGV2cm9uIGluZGljYXRvciBpbiBjb3JuZXIgZm9yIHJvYWQgdGlsZXNcbiAgICAgIGlmICh0aWxlLmtpbmQgPT09ICdyb2FkJyAmJiB0aWxlLmFsdGl0dWRlICE9PSAndmFsbGV5Jykge1xuICAgICAgICBjb25zdCBjaGV2Q29sb3IgPSB0aWxlLmFsdGl0dWRlID09PSAncGFzcycgPyAweGZjYTVhNSA6IDB4ZmNkMzRkO1xuICAgICAgICB2aXMucGxhdGVHZnguZmlsbFN0eWxlKGNoZXZDb2xvciwgMC45KTtcbiAgICAgICAgY29uc3QgY3ggPSBoYWxmIC0gMTQ7XG4gICAgICAgIGNvbnN0IGN5ID0gLWhhbGYgKyAxNTtcbiAgICAgICAgdmlzLnBsYXRlR2Z4LmZpbGxUcmlhbmdsZShjeCwgY3kgLSA1LCBjeCAtIDUsIGN5ICsgMywgY3ggKyA1LCBjeSArIDMpO1xuICAgICAgICBpZiAodGlsZS5hbHRpdHVkZSA9PT0gJ3Bhc3MnKSB7XG4gICAgICAgICAgdmlzLnBsYXRlR2Z4LmZpbGxUcmlhbmdsZShjeCwgY3kgKyAyLCBjeCAtIDUsIGN5ICsgMTAsIGN4ICsgNSwgY3kgKyAxMCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gMy4gRHJhdyBHb2xkZW4gUm9hZCBDaXJjdWl0IGFybXNcbiAgICAgIGxldCBkaXJzID0gZ2V0T3BlbkRpcmVjdGlvbnModGlsZSk7XG4gICAgICBpZiAodGlsZS5raW5kID09PSAnY3VzY28nIHx8IHRpbGUua2luZCA9PT0gJ291dHBvc3QnKSB7XG4gICAgICAgIGRpcnMgPSBkaXJzLmZpbHRlcigoZCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG5jID0gdGlsZS5jb2wgKyAoZCA9PT0gJ0UnID8gMSA6IGQgPT09ICdXJyA/IC0xIDogMCk7XG4gICAgICAgICAgY29uc3QgbnIgPSB0aWxlLnJvdyArIChkID09PSAnUycgPyAxIDogZCA9PT0gJ04nID8gLTEgOiAwKTtcbiAgICAgICAgICBjb25zdCBuYiA9IHRoaXMuZ3JpZC5nZXQodGlsZUtleShuYywgbnIpKTtcbiAgICAgICAgICByZXR1cm4gQm9vbGVhbihuYiAmJiBuYi5raW5kICE9PSAnYmxvY2tlZCcpO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHJvYWRXID0gTWF0aC5tYXgoMTIsIE1hdGguZmxvb3IocyAqIDAuMjIpKTtcbiAgICAgIGNvbnN0IGN1cmJXID0gcm9hZFcgKyA2O1xuICAgICAgY29uc3QgaXNMaXQgPSB0aWxlLnBvd2VyZWQgJiYgIXRpbGUuZGFtYWdlZDtcbiAgICAgIGNvbnN0IHJvYWRDb2xvciA9IHRpbGUuZGFtYWdlZFxuICAgICAgICA/IDB4N2MyZDEyXG4gICAgICAgIDogaXNMaXRcbiAgICAgICAgICA/IDB4ZjZjOTUzXG4gICAgICAgICAgOiAweGMyYTg3ODtcbiAgICAgIGNvbnN0IGN1cmJDb2xvciA9IGlzTGl0ID8gMHg5MjQwMGUgOiAweDNiMmYyNDtcblxuICAgICAgY29uc3QgZHJhd0FybXMgPSAod2lkdGg6IG51bWJlciwgY29sb3I6IG51bWJlciwgYWxwaGE6IG51bWJlcikgPT4ge1xuICAgICAgICB2aXMucm9hZEdmeC5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICAgIHZpcy5yb2FkR2Z4LmZpbGxTdHlsZShjb2xvciwgYWxwaGEpO1xuICAgICAgICB2aXMucm9hZEdmeC5maWxsQ2lyY2xlKDAsIDAsIHdpZHRoICogMC41KTtcbiAgICAgICAgZm9yIChjb25zdCBkIG9mIGRpcnMpIHtcbiAgICAgICAgICBjb25zdCBleCA9IGQgPT09ICdFJyA/IGhhbGYgLSAzIDogZCA9PT0gJ1cnID8gLWhhbGYgKyAzIDogMDtcbiAgICAgICAgICBjb25zdCBleSA9IGQgPT09ICdTJyA/IGhhbGYgLSAzIDogZCA9PT0gJ04nID8gLWhhbGYgKyAzIDogMDtcbiAgICAgICAgICB2aXMucm9hZEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgICB2aXMucm9hZEdmeC5tb3ZlVG8oMCwgMCk7XG4gICAgICAgICAgdmlzLnJvYWRHZngubGluZVRvKGV4LCBleSk7XG4gICAgICAgICAgdmlzLnJvYWRHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9O1xuXG4gICAgICBpZiAodGlsZS5raW5kICE9PSAnYnJpZGdlJykge1xuICAgICAgICBkcmF3QXJtcyhjdXJiVywgY3VyYkNvbG9yLCAwLjk1KTtcbiAgICAgICAgZHJhd0FybXMocm9hZFcsIHJvYWRDb2xvciwgMSk7XG4gICAgICAgIGlmIChpc0xpdCkge1xuICAgICAgICAgIGRyYXdBcm1zKE1hdGgubWF4KDQsIE1hdGguZmxvb3Iocm9hZFcgKiAwLjM0KSksIDB4ZmZmYmViLCAwLjcyKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyA0LiBCcmlkZ2Ugc3RhdGUgZnJhbWVcbiAgICAgIGlmICh2aXMuYnJpZGdlU3ByaXRlKSB7XG4gICAgICAgIHZpcy5icmlkZ2VTcHJpdGUuc2V0RnJhbWUodGlsZS5kYW1hZ2VkID8gMSA6IDApO1xuICAgICAgfVxuXG4gICAgICAvLyA1LiBUYW1ibyB2aXNpYmlsaXR5XG4gICAgICBpZiAodmlzLnRhbWJvU3ByaXRlKSB7XG4gICAgICAgIHZpcy50YW1ib1Nwcml0ZS5zZXRWaXNpYmxlKHRpbGUuaGFzVGFtYm8pO1xuICAgICAgfVxuXG4gICAgICAvLyA2LiBTdGFtaW5hIC8gVGFtYm8gUGxhY2VtZW50IE92ZXJsYXlcbiAgICAgIGlmICh2aXMuc3RhbWluYVRleHQpIHtcbiAgICAgICAgY29uc3Qgc2hvd1N0YW1pbmEgPVxuICAgICAgICAgICh0aGlzLnRvb2xNb2RlID09PSAndGFtYm8nIHx8ICh0aGlzLmxhc3RFdmFsLmNvbm5lY3RlZFRvVGFyZ2V0ICYmICF0aGlzLmxhc3RFdmFsLnN0YW1pbmFTYWZlKSkgJiZcbiAgICAgICAgICB0aWxlLnBvd2VyZWQgJiZcbiAgICAgICAgICB0aWxlLmtpbmQgIT09ICdjdXNjbyc7XG4gICAgICAgIGlmIChzaG93U3RhbWluYSkge1xuICAgICAgICAgIGlmICh0aWxlLmhhc1RhbWJvKSB7XG4gICAgICAgICAgICB2aXMuc3RhbWluYVRleHQuc2V0VGV4dCgnXHUyNkZBIDEwMCUnKTtcbiAgICAgICAgICAgIHZpcy5zdGFtaW5hVGV4dC5zZXRDb2xvcignIzg2ZWZhYycpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodGlsZS5taW5TdGFtaW5hUmVtYWluaW5nID49IDApIHtcbiAgICAgICAgICAgIHZpcy5zdGFtaW5hVGV4dC5zZXRUZXh0KGBcdTI2QTEke3RpbGUubWluU3RhbWluYVJlbWFpbmluZ30lYCk7XG4gICAgICAgICAgICB2aXMuc3RhbWluYVRleHQuc2V0Q29sb3IoXG4gICAgICAgICAgICAgIHRpbGUubWluU3RhbWluYVJlbWFpbmluZyA+PSA0MCA/ICcjODZlZmFjJyA6ICcjZmRlMDQ3J1xuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlzLnN0YW1pbmFUZXh0LnNldFRleHQoJ1dpbmRlZCEnKTtcbiAgICAgICAgICAgIHZpcy5zdGFtaW5hVGV4dC5zZXRDb2xvcignI2ZjYTVhNScpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB2aXMuc3RhbWluYVRleHQuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2aXMuc3RhbWluYVRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSGlnaGxpZ2h0IHZhbGlkIFRhbWJvIHBsYWNlbWVudCB0aWxlcyB3aGVuIGluIFRhbWJvIG1vZGVcbiAgICAgIGlmICh0aGlzLnRvb2xNb2RlID09PSAndGFtYm8nICYmIHRpbGUua2luZCA9PT0gJ3JvYWQnICYmICF0aWxlLmhhc1RhbWJvICYmICF0aWxlLmRhbWFnZWQpIHtcbiAgICAgICAgdmlzLm92ZXJsYXlHZngubGluZVN0eWxlKDMsIDB4NGFkZTgwLCAwLjkpO1xuICAgICAgICB2aXMub3ZlcmxheUdmeC5zdHJva2VDaXJjbGUoMCwgMCwgaGFsZiAqIDAuNjIpO1xuICAgICAgfVxuXG4gICAgICAvLyA3LiBEYW1hZ2UgLyBSZXBhaXIgYWxlcnQgYmFkZ2VcbiAgICAgIGlmICh2aXMuYWxlcnRUZXh0KSB7XG4gICAgICAgIGlmICh0aWxlLmRhbWFnZWQpIHtcbiAgICAgICAgICB2aXMuYWxlcnRUZXh0LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgICAgdmlzLmFsZXJ0VGV4dC5zZXRUZXh0KFxuICAgICAgICAgICAgdGlsZS5pc1JlcGFpcmluZ1xuICAgICAgICAgICAgICA/IGBcdTI2OTIgJHtNYXRoLnJvdW5kKHRpbGUucmVwYWlyUHJvZ3Jlc3MgKiAxMDApfSVgXG4gICAgICAgICAgICAgIDogJ1x1MjZBMCBUQVAgUkVQQUlSJ1xuICAgICAgICAgICk7XG4gICAgICAgICAgdmlzLmFsZXJ0VGV4dC5zZXRCYWNrZ3JvdW5kQ29sb3IodGlsZS5pc1JlcGFpcmluZyA/ICcjMmY2YjQ3JyA6ICcjYjkxYzFjJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdmlzLmFsZXJ0VGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0cnlTZW5kUnVubmVyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwgfHwgdGhpcy5odWQuaXNNb2RhbE9wZW4oKSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmFjdGl2ZVJ1bm5lcikgcmV0dXJuO1xuXG4gICAgdm9pZCB0aGlzLmF1ZGlvLmluaXRBbmRVbmxvY2soKTtcblxuICAgIGlmICghdGhpcy5sYXN0RXZhbC5zdGFtaW5hU2FmZSB8fCB0aGlzLmxhc3RFdmFsLnNhZmVQYXRoLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnZmFpbCcsIDAuNik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcGF0aCA9IHRoaXMubGFzdEV2YWwuc2FmZVBhdGg7XG4gICAgY29uc3Qgc3RhcnRUaWxlID0gcGF0aFswXTtcbiAgICBjb25zdCBzeCA9IHRoaXMudGlsZUNlbnRlclgoc3RhcnRUaWxlLmNvbCk7XG4gICAgY29uc3Qgc3kgPSB0aGlzLnRpbGVDZW50ZXJZKHN0YXJ0VGlsZS5yb3cpO1xuXG4gICAgY29uc3QgdGV4ID0gdGhpcy5oYXNSdW5BbmltID8gJ2NoYXNxdWlfcnVuX19mMDAwJyA6ICdjaGFzcXVpX2lkbGUnO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZShzeCwgc3ksIHRleCk7XG4gICAgaWYgKHRoaXMuaGFzUnVuQW5pbSkge1xuICAgICAgc3ByaXRlLnNldE9yaWdpbih0aGlzLnJ1bk9yaWdpblswXSwgdGhpcy5ydW5PcmlnaW5bMV0pO1xuICAgICAgc3ByaXRlLnBsYXkoJ2NoYXNxdWlfcnVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNwcml0ZS5zZXRPcmlnaW4oMC41LCAwLjg1KTtcbiAgICB9XG5cbiAgICBjb25zdCBzdGFtaW5hQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGNvbnN0IHN0YW1pbmFCYXIgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuZnhDb250YWluZXIuYWRkKFtzcHJpdGUsIHN0YW1pbmFCZywgc3RhbWluYUJhcl0pO1xuXG4gICAgdGhpcy5hY3RpdmVSdW5uZXIgPSB7XG4gICAgICBzcHJpdGUsXG4gICAgICBzdGFtaW5hQmcsXG4gICAgICBzdGFtaW5hQmFyLFxuICAgICAgcGF0aCxcbiAgICAgIHNlZ0luZGV4OiAwLFxuICAgICAgc2VnUHJvZ3Jlc3M6IDAsXG4gICAgICBzdGFtaW5hOiAxMDAsXG4gICAgICBzdGF0ZTogJ3J1bm5pbmcnLFxuICAgICAgY2hlZXJUaW1lcjogMCxcbiAgICB9O1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgICB0aGlzLnNhdmUudHV0b3JpYWxDb21wbGV0ZWQgPSB0cnVlO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZSh0aGlzLnNhdmUpO1xuICAgICAgdGhpcy51cGRhdGVUdXRvcmlhbENvYWNoKCk7XG4gICAgfVxuXG4gICAgdGhpcy5hdWRpby5wbGF5KCdoYW5kb2ZmJywgMC43OCk7XG4gICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrKGZhbHNlKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclN0b3JtV2FzaG91dChjb29yZDogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdyaWQuZ2V0KHRpbGVLZXkoY29vcmQuY29sLCBjb29yZC5yb3cpKTtcbiAgICBpZiAoIXRpbGUgfHwgdGlsZS5kYW1hZ2VkKSByZXR1cm47XG5cbiAgICB0aWxlLmRhbWFnZWQgPSB0cnVlO1xuICAgIHRpbGUuaXNSZXBhaXJpbmcgPSBmYWxzZTtcbiAgICB0aWxlLnJlcGFpclByb2dyZXNzID0gMDtcblxuICAgIGNvbnN0IHR4ID0gdGhpcy50aWxlQ2VudGVyWCh0aWxlLmNvbCk7XG4gICAgY29uc3QgdHkgPSB0aGlzLnRpbGVDZW50ZXJZKHRpbGUucm93KTtcblxuICAgIHRoaXMuYXVkaW8ucGxheSgnc3Rvcm0nLCAwLjg1KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyNjAsIDAuMDA1KTtcbiAgICB0aGlzLnNwYXduQnVyc3QodHgsIHR5LCAweDYwYTVmYSwgMTgpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodHgsIHR5IC0gMjQsICdcdTI2RjAgTW91bnRhaW4gU3Rvcm0hJywgJyM5M2M1ZmQnKTtcblxuICAgIHRoaXMucmVjb21wdXRlTmV0d29yayhmYWxzZSk7XG4gICAgdGhpcy5tYXliZVNob3dDb25jZXB0KCdzdG9ybV93YXNob3V0Jyk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvbG9yOiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQgKyBNYXRoLnJhbmRvbSgpICogMC40O1xuICAgICAgY29uc3QgZGlzdCA9IDIwICsgTWF0aC5yYW5kb20oKSAqIDQyO1xuICAgICAgY29uc3QgZG90ID0gdGhpcy5hZGQuY2lyY2xlKHgsIHksIDMuNSArIE1hdGgucmFuZG9tKCkgKiAyLjUsIGNvbG9yKTtcbiAgICAgIHRoaXMuZnhDb250YWluZXIuYWRkKGRvdCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBkb3QsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmcpICogZGlzdCxcbiAgICAgICAgeTogeSArIE1hdGguc2luKGFuZykgKiBkaXN0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMixcbiAgICAgICAgZHVyYXRpb246IDQyMCArIE1hdGgucmFuZG9tKCkgKiAyNDAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gZG90LmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIG1zZzogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1zZywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhVUksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMxMzFkMzMnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy5meENvbnRhaW5lci5hZGQodHh0KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTE1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyUnVubmVyQW5kUmVwYWlycygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVSdW5uZXIpIHtcbiAgICAgIHRoaXMuYWN0aXZlUnVubmVyLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICB0aGlzLmFjdGl2ZVJ1bm5lci5zdGFtaW5hQmcuZGVzdHJveSgpO1xuICAgICAgdGhpcy5hY3RpdmVSdW5uZXIuc3RhbWluYUJhci5kZXN0cm95KCk7XG4gICAgICB0aGlzLmFjdGl2ZVJ1bm5lciA9IG51bGw7XG4gICAgfVxuICAgIGZvciAoY29uc3QgcmVwIG9mIHRoaXMuYWN0aXZlUmVwYWlycykge1xuICAgICAgcmVwLmNyZXdEb3QuZGVzdHJveSgpO1xuICAgICAgcmVwLmxpbmVHZnguZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmFjdGl2ZVJlcGFpcnMgPSBbXTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuXG4gICAgLy8gQW5pbWF0ZSB0aXRsZSBzY3JlZW4gYmFja2dyb3VuZCBDaGFzcXVpIHJ1bm5lciB0cm90dGluZyBhY3Jvc3MgdGhlIHZhbGxleVxuICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgPT09ICd0aXRsZScgJiYgdGhpcy50aXRsZURlbW9SdW5uZXIpIHtcbiAgICAgIHRoaXMudGl0bGVEZW1vUGhhc2UgKz0gZHQgKiAwLjQ1O1xuICAgICAgY29uc3QgcDAgPSB0aGlzLnRpbGVDZW50ZXJYKDApO1xuICAgICAgY29uc3QgcDEgPSB0aGlzLnRpbGVDZW50ZXJYKDMpO1xuICAgICAgY29uc3QgdCA9IChNYXRoLnNpbih0aGlzLnRpdGxlRGVtb1BoYXNlKSArIDEpICogMC41O1xuICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihwMCwgcDEsIHQpO1xuICAgICAgY29uc3QgeSA9IHRoaXMudGlsZUNlbnRlclkoMikgKyA4O1xuICAgICAgdGhpcy50aXRsZURlbW9SdW5uZXIuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgICB0aGlzLnRpdGxlRGVtb1J1bm5lci5zZXRGbGlwWChNYXRoLmNvcyh0aGlzLnRpdGxlRGVtb1BoYXNlKSA8IDApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwgfHwgdGhpcy5odWQuaXNNb2RhbE9wZW4oKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1B1bHNlSGlnaGxpZ2h0cygpO1xuXG4gICAgLy8gVXBkYXRlIGFjdGl2ZSByZXBhaXIgY3Jld3NcbiAgICBmb3IgKGxldCBpID0gdGhpcy5hY3RpdmVSZXBhaXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCByZXAgPSB0aGlzLmFjdGl2ZVJlcGFpcnNbaV07XG4gICAgICByZXAuZWxhcHNlZCArPSBkdDtcbiAgICAgIGNvbnN0IHAgPSBNYXRoLm1pbigxLCByZXAuZWxhcHNlZCAvIHJlcC5kdXJhdGlvbik7XG4gICAgICByZXAudGFyZ2V0LnJlcGFpclByb2dyZXNzID0gcDtcblxuICAgICAgY29uc3QgY3ggPSBQaGFzZXIuTWF0aC5MaW5lYXIocmVwLm9yaWdpblgsIHJlcC50YXJnZXRYLCBwKTtcbiAgICAgIGNvbnN0IGN5ID0gUGhhc2VyLk1hdGguTGluZWFyKHJlcC5vcmlnaW5ZLCByZXAudGFyZ2V0WSwgcCk7XG4gICAgICByZXAuY3Jld0RvdC5zZXRQb3NpdGlvbihjeCwgY3kpO1xuXG4gICAgICByZXAubGluZUdmeC5jbGVhcigpO1xuICAgICAgcmVwLmxpbmVHZngubGluZVN0eWxlKDMsIDB4ODZlZmFjLCAwLjc1KTtcbiAgICAgIHJlcC5saW5lR2Z4LmxpbmVCZXR3ZWVuKHJlcC5vcmlnaW5YLCByZXAub3JpZ2luWSwgY3gsIGN5KTtcblxuICAgICAgaWYgKHAgPj0gMSkge1xuICAgICAgICByZXAudGFyZ2V0LmRhbWFnZWQgPSBmYWxzZTtcbiAgICAgICAgcmVwLnRhcmdldC5pc1JlcGFpcmluZyA9IGZhbHNlO1xuICAgICAgICByZXAudGFyZ2V0LnJlcGFpclByb2dyZXNzID0gMDtcbiAgICAgICAgcmVwLmNyZXdEb3QuZGVzdHJveSgpO1xuICAgICAgICByZXAubGluZUdmeC5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuYWN0aXZlUmVwYWlycy5zcGxpY2UoaSwgMSk7XG5cbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdyZXBhaXInLCAwLjg1KTtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KHJlcC50YXJnZXRYLCByZXAudGFyZ2V0WSwgMHg0YWRlODAsIDE0KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChyZXAudGFyZ2V0WCwgcmVwLnRhcmdldFkgLSAxOCwgJ0JyaWRnZSBSZXN0b3JlZCEnLCAnIzg2ZWZhYycpO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCB2aXMgPSB0aGlzLnZpc3VhbHMuZ2V0KHRpbGVLZXkocmVwLnRhcmdldC5jb2wsIHJlcC50YXJnZXQucm93KSk7XG4gICAgICAgIGlmICh2aXM/LmFsZXJ0VGV4dCkge1xuICAgICAgICAgIHZpcy5hbGVydFRleHQuc2V0VGV4dChgXHUyNjkyICR7TWF0aC5yb3VuZChwICogMTAwKX0lYCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZGlzcGF0Y2ggdGltZXIgJiBzdG9ybXMgKHBhdXNlIHVyZ2VuY3kgdGltZXIgZHVyaW5nIHR1dG9yaWFsIFN0ZXAgMC0yIHNvIGtpZHMgbmV2ZXIgZmVlbCBydXNoZWQpXG4gICAgY29uc3QgZGlzcCA9IHRoaXMuY3VycmVudERpc3BhdGNoKCk7XG4gICAgY29uc3QgdHV0b3JpYWxIb2xkaW5nVGltZXIgPSB0aGlzLnJlZ2lvbkluZGV4ID09PSAwICYmIHRoaXMuZGlzcGF0Y2hJbmRleCA9PT0gMCAmJiB0aGlzLnR1dG9yaWFsU3RlcCA8IDM7XG5cbiAgICBpZiAoIXR1dG9yaWFsSG9sZGluZ1RpbWVyICYmICghdGhpcy5hY3RpdmVSdW5uZXIgfHwgdGhpcy5hY3RpdmVSdW5uZXIuc3RhdGUgPT09ICdydW5uaW5nJykpIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hFbGFwc2VkU2VjICs9IGR0O1xuICAgICAgdGhpcy5kaXNwYXRjaFJlbWFpbmluZ1NlYyA9IE1hdGgubWF4KDAsIHRoaXMuZGlzcGF0Y2hSZW1haW5pbmdTZWMgLSBkdCk7XG4gICAgICB0aGlzLmh1ZC51cGRhdGVEaXNwYXRjaChcbiAgICAgICAgZGlzcCxcbiAgICAgICAgdGhpcy5kaXNwYXRjaFJlbWFpbmluZ1NlYyxcbiAgICAgICAgdGhpcy5kaXNwYXRjaEluZGV4LFxuICAgICAgICB0aGlzLnJlZ2lvbi5kaXNwYXRjaGVzLmxlbmd0aFxuICAgICAgKTtcblxuICAgICAgLy8gU3Rvcm0gZXZlbnQgdHJpZ2dlclxuICAgICAgaWYgKFxuICAgICAgICAhdGhpcy5zdG9ybVRyaWdnZXJlZEZvckRpc3BhdGNoICYmXG4gICAgICAgIGRpc3Auc3Rvcm1UcmlnZ2VyQXRTZWMgIT09IHVuZGVmaW5lZCAmJlxuICAgICAgICBkaXNwLnN0b3JtVGFyZ2V0Q29vcmQgJiZcbiAgICAgICAgdGhpcy5kaXNwYXRjaEVsYXBzZWRTZWMgPj0gZGlzcC5zdG9ybVRyaWdnZXJBdFNlY1xuICAgICAgKSB7XG4gICAgICAgIHRoaXMuc3Rvcm1UcmlnZ2VyZWRGb3JEaXNwYXRjaCA9IHRydWU7XG4gICAgICAgIHRoaXMudHJpZ2dlclN0b3JtV2FzaG91dChkaXNwLnN0b3JtVGFyZ2V0Q29vcmQpO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5kaXNwYXRjaFJlbWFpbmluZ1NlYyA8PSAwICYmICF0aGlzLmFjdGl2ZVJ1bm5lcikge1xuICAgICAgICAvLyBHZW50bGUgZ3JhY2UgcmVmaWxsIHNvIHN0dWRlbnRzIGNhbiBrZWVwIGxlYXJuaW5nIGluc3RlYWQgb2YgaGl0dGluZyBhIGhhcnNoIHdhbGxcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdmYWlsJywgMC42NSk7XG4gICAgICAgIHRoaXMuZGlzcGF0Y2hSZW1haW5pbmdTZWMgPSBNYXRoLnJvdW5kKGRpc3AudGltZUxpbWl0U2VjICogMC42KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgICAgICB0aGlzLnNjYWxlLndpZHRoIC8gMixcbiAgICAgICAgICB0aGlzLnNjYWxlLmhlaWdodCAvIDIsXG4gICAgICAgICAgJ1VyZ2VudCBFeHRlbnNpb24hIEtlZXAgcm91dGluZyEnLFxuICAgICAgICAgICcjZmJiZjI0J1xuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBhY3RpdmUgQ2hhc3F1aSBydW5uZXJcbiAgICBpZiAodGhpcy5hY3RpdmVSdW5uZXIpIHtcbiAgICAgIHRoaXMudXBkYXRlQWN0aXZlUnVubmVyKGR0KTtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQWN0aXZlUnVubmVyKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByID0gdGhpcy5hY3RpdmVSdW5uZXIhO1xuICAgIGlmIChyLnN0YXRlID09PSAnY2hlZXJpbmcnKSB7XG4gICAgICByLmNoZWVyVGltZXIgLT0gZHQ7XG4gICAgICBpZiAoci5jaGVlclRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZURpc3BhdGNoRGVsaXZlcnkoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBNb3ZlIGFsb25nIHNlZ21lbnRzIGF0IGJyaXNrIHBhY2UgKDIuMSB0aWxlcy9zZWMpXG4gICAgY29uc3Qgc3BlZWRUaWxlc1BlclNlYyA9IDIuMTU7XG4gICAgci5zZWdQcm9ncmVzcyArPSBkdCAqIHNwZWVkVGlsZXNQZXJTZWM7XG5cbiAgICBpZiAoci5zZWdQcm9ncmVzcyA+PSAxKSB7XG4gICAgICByLnNlZ1Byb2dyZXNzIC09IDE7XG4gICAgICByLnNlZ0luZGV4ICs9IDE7XG5cbiAgICAgIGNvbnN0IGFycml2ZWQgPSByLnBhdGhbci5zZWdJbmRleF07XG4gICAgICBpZiAoIWFycml2ZWQpIHtcbiAgICAgICAgdGhpcy5iZWdpblJ1bm5lckNoZWVyKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgaWYgYSBzdG9ybSBqdXN0IGRhbWFnZWQgdGhlIHRpbGUgcmlnaHQgYWhlYWRcbiAgICAgIGlmIChhcnJpdmVkLmRhbWFnZWQpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdmYWlsJywgMC43KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgICAgICB0aGlzLnRpbGVDZW50ZXJYKGFycml2ZWQuY29sKSxcbiAgICAgICAgICB0aGlzLnRpbGVDZW50ZXJZKGFycml2ZWQucm93KSAtIDIyLFxuICAgICAgICAgICdSb2FkIFdhc2hlZCBPdXQhIFJlcGFpciEnLFxuICAgICAgICAgICcjZmNhNWE1J1xuICAgICAgICApO1xuICAgICAgICB0aGlzLmNsZWFyUnVubmVyQW5kUmVwYWlycygpO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsoZmFsc2UpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHIuc3RhbWluYSA9IE1hdGgubWF4KDAsIHIuc3RhbWluYSAtIEFMVElUVURFX1NUQU1JTkFfQ09TVFthcnJpdmVkLmFsdGl0dWRlXSk7XG5cbiAgICAgIGlmIChhcnJpdmVkLmhhc1RhbWJvKSB7XG4gICAgICAgIHIuc3RhbWluYSA9IDEwMDtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdoYW5kb2ZmJywgMC44NSk7XG4gICAgICAgIGNvbnN0IGF4ID0gdGhpcy50aWxlQ2VudGVyWChhcnJpdmVkLmNvbCk7XG4gICAgICAgIGNvbnN0IGF5ID0gdGhpcy50aWxlQ2VudGVyWShhcnJpdmVkLnJvdyk7XG4gICAgICAgIHRoaXMuc3Bhd25CdXJzdChheCwgYXksIDB4ZjZjOTUzLCAxMCk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYXgsIGF5IC0gMjYsICdGcmVzaCBDaGFzcXVpISAxMDAlJywgJyM4NmVmYWMnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHIuc2VnSW5kZXggPj0gci5wYXRoLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgci5zcHJpdGUuc2V0UG9zaXRpb24oXG4gICAgICAgICAgdGhpcy50aWxlQ2VudGVyWChhcnJpdmVkLmNvbCksXG4gICAgICAgICAgdGhpcy50aWxlQ2VudGVyWShhcnJpdmVkLnJvdykgKyA2XG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuYmVnaW5SdW5uZXJDaGVlcigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgZnJvbVRpbGUgPSByLnBhdGhbci5zZWdJbmRleF07XG4gICAgY29uc3QgdG9UaWxlID0gci5wYXRoW3Iuc2VnSW5kZXggKyAxXTtcbiAgICBpZiAoIWZyb21UaWxlIHx8ICF0b1RpbGUpIHJldHVybjtcblxuICAgIGNvbnN0IGZ4ID0gdGhpcy50aWxlQ2VudGVyWChmcm9tVGlsZS5jb2wpO1xuICAgIGNvbnN0IGZ5ID0gdGhpcy50aWxlQ2VudGVyWShmcm9tVGlsZS5yb3cpICsgNjtcbiAgICBjb25zdCB0eCA9IHRoaXMudGlsZUNlbnRlclgodG9UaWxlLmNvbCk7XG4gICAgY29uc3QgdHkgPSB0aGlzLnRpbGVDZW50ZXJZKHRvVGlsZS5yb3cpICsgNjtcblxuICAgIGNvbnN0IHggPSBQaGFzZXIuTWF0aC5MaW5lYXIoZngsIHR4LCByLnNlZ1Byb2dyZXNzKTtcbiAgICBjb25zdCB5ID0gUGhhc2VyLk1hdGguTGluZWFyKGZ5LCB0eSwgci5zZWdQcm9ncmVzcyk7XG5cbiAgICByLnNwcml0ZS5zZXRQb3NpdGlvbih4LCB5KTtcbiAgICBpZiAoTWF0aC5hYnModHggLSBmeCkgPiAyKSB7XG4gICAgICByLnNwcml0ZS5zZXRGbGlwWCh0eCA8IGZ4KTtcbiAgICB9XG5cbiAgICAvLyBEcmF3IGZsb2F0aW5nIHJ1bm5lciBzdGFtaW5hIGJhclxuICAgIGNvbnN0IGJ3ID0gNDI7XG4gICAgY29uc3QgYmggPSA2O1xuICAgIGNvbnN0IGJ4ID0geCAtIGJ3IC8gMjtcbiAgICBjb25zdCBieSA9IHkgLSA2MjtcbiAgICByLnN0YW1pbmFCZy5jbGVhcigpO1xuICAgIHIuc3RhbWluYUJnLmZpbGxTdHlsZSgweDEzMWQzMywgMC44NSk7XG4gICAgci5zdGFtaW5hQmcuZmlsbFJvdW5kZWRSZWN0KGJ4IC0gMSwgYnkgLSAxLCBidyArIDIsIGJoICsgMiwgMyk7XG5cbiAgICByLnN0YW1pbmFCYXIuY2xlYXIoKTtcbiAgICBjb25zdCBmcmFjID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgci5zdGFtaW5hIC8gMTAwKSk7XG4gICAgY29uc3QgY29sID0gZnJhYyA+IDAuNDUgPyAweDRhZGU4MCA6IGZyYWMgPiAwLjIgPyAweGZiYmYyNCA6IDB4Zjg3MTcxO1xuICAgIHIuc3RhbWluYUJhci5maWxsU3R5bGUoY29sLCAxKTtcbiAgICByLnN0YW1pbmFCYXIuZmlsbFJvdW5kZWRSZWN0KGJ4LCBieSwgYncgKiBmcmFjLCBiaCwgMik7XG4gIH1cblxuICBwcml2YXRlIGJlZ2luUnVubmVyQ2hlZXIoKTogdm9pZCB7XG4gICAgY29uc3QgciA9IHRoaXMuYWN0aXZlUnVubmVyITtcbiAgICByLnN0YXRlID0gJ2NoZWVyaW5nJztcbiAgICByLmNoZWVyVGltZXIgPSAxLjM1O1xuICAgIHIuc3RhbWluYUJnLmNsZWFyKCk7XG4gICAgci5zdGFtaW5hQmFyLmNsZWFyKCk7XG5cbiAgICBpZiAodGhpcy5oYXNDaGVlckFuaW0pIHtcbiAgICAgIHIuc3ByaXRlLnNldE9yaWdpbih0aGlzLmNoZWVyT3JpZ2luWzBdLCB0aGlzLmNoZWVyT3JpZ2luWzFdKTtcbiAgICAgIHIuc3ByaXRlLnBsYXkoJ2NoYXNxdWlfY2hlZXInKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogci5zcHJpdGUsXG4gICAgICAgIHk6IHIuc3ByaXRlLnkgLSAxNixcbiAgICAgICAgZHVyYXRpb246IDIyMCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgcmVwZWF0OiAyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5hdWRpby5wbGF5KCdjaGVlcicsIDAuODgpO1xuICAgIC8vIENlbGVicmF0b3J5IHdvdmVuLXRleHRpbGUgcmliYm9uIGJ1cnN0IVxuICAgIGNvbnN0IHggPSByLnNwcml0ZS54O1xuICAgIGNvbnN0IHkgPSByLnNwcml0ZS55IC0gMjQ7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHgsIHksIDB4ZjZjOTUzLCAxMik7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHgsIHksIDB4Yjg0YTJkLCAxMCk7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHgsIHksIDB4NGFkZTgwLCAxMCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh4LCB5IC0gMjIsICdLaGlwdSBEZWxpdmVyZWQhIFx1MjYwNScsICcjZjZjOTUzJyk7XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlRGlzcGF0Y2hEZWxpdmVyeSgpOiB2b2lkIHtcbiAgICBjb25zdCBkaXNwID0gdGhpcy5jdXJyZW50RGlzcGF0Y2goKTtcbiAgICB0aGlzLmNsZWFyUnVubmVyQW5kUmVwYWlycygpO1xuXG4gICAgLy8gUmV3YXJkcyAmIHByb2dyZXNzaW9uXG4gICAgdGhpcy5zY29yZSArPSAxMDAgKyBNYXRoLnJvdW5kKHRoaXMuZGlzcGF0Y2hSZW1haW5pbmdTZWMgKiAyKTtcbiAgICB0aGlzLnN1cHBsaWVzICs9IDE7XG4gICAgdGhpcy5yZWdpb25UaW1lQm9udXNBY2N1bSArPSB0aGlzLmRpc3BhdGNoUmVtYWluaW5nU2VjIC8gZGlzcC50aW1lTGltaXRTZWM7XG4gICAgdGhpcy5zYXZlLnRvdGFsRGVsaXZlcmllcyArPSAxO1xuXG4gICAgaWYgKCF0aGlzLnNhdmUuY29sbGVjdGVkS25vdHMuaW5jbHVkZXMoZGlzcC5rbm90UmV3YXJkSWQpKSB7XG4gICAgICB0aGlzLnNhdmUuY29sbGVjdGVkS25vdHMucHVzaChkaXNwLmtub3RSZXdhcmRJZCk7XG4gICAgfVxuXG4gICAgY29uc3Qga25vdCA9IEtISVBVX0tOT1RTLmZpbmQoKGspID0+IGsuaWQgPT09IGRpc3Aua25vdFJld2FyZElkKSA/PyBLSElQVV9LTk9UU1swXTtcbiAgICBjb25zdCBpc0xhc3REaXNwYXRjaCA9IHRoaXMuZGlzcGF0Y2hJbmRleCA+PSB0aGlzLnJlZ2lvbi5kaXNwYXRjaGVzLmxlbmd0aCAtIDE7XG5cbiAgICBsZXQgc3RhcnNFYXJuZWQgPSAwO1xuICAgIGlmIChpc0xhc3REaXNwYXRjaCkge1xuICAgICAgY29uc3QgYXZnUmF0aW8gPSB0aGlzLnJlZ2lvblRpbWVCb251c0FjY3VtIC8gdGhpcy5yZWdpb24uZGlzcGF0Y2hlcy5sZW5ndGg7XG4gICAgICBzdGFyc0Vhcm5lZCA9IGF2Z1JhdGlvID49IDAuNDUgPyAzIDogYXZnUmF0aW8gPj0gMC4yNSA/IDIgOiAxO1xuICAgICAgY29uc3QgcHJldlN0YXJzID0gdGhpcy5zYXZlLnJlZ2lvblN0YXJzW3RoaXMucmVnaW9uLmlkXSA/PyAwO1xuICAgICAgdGhpcy5zYXZlLnJlZ2lvblN0YXJzW3RoaXMucmVnaW9uLmlkXSA9IE1hdGgubWF4KHByZXZTdGFycywgc3RhcnNFYXJuZWQpO1xuICAgICAgaWYgKHRoaXMucmVnaW9uSW5kZXggKyAxID4gdGhpcy5zYXZlLnVubG9ja2VkUmVnaW9uSW5kZXggJiYgdGhpcy5yZWdpb25JbmRleCArIDEgPCBSRUdJT05TLmxlbmd0aCkge1xuICAgICAgICB0aGlzLnNhdmUudW5sb2NrZWRSZWdpb25JbmRleCA9IHRoaXMucmVnaW9uSW5kZXggKyAxO1xuICAgICAgfVxuICAgIH1cblxuICAgIHZvaWQgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICB0aGlzLmh1ZC51cGRhdGVUb3BTdGF0cyh0aGlzLnJlZ2lvbiwgdGhpcy5zdXBwbGllcywgdGhpcy5zYXZlKTtcbiAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSB0cnVlO1xuXG4gICAgY29uc3QgaGFzTmV4dFJlZ2lvbiA9IHRoaXMucmVnaW9uSW5kZXggKyAxIDwgUkVHSU9OUy5sZW5ndGg7XG4gICAgdGhpcy5odWQub3BlbkRlbGl2ZXJ5UmV3YXJkTW9kYWwoXG4gICAgICBkaXNwLmtoaXB1TmFtZSxcbiAgICAgIGRpc3AudGFyZ2V0TmFtZSxcbiAgICAgIGtub3QubmFtZSxcbiAgICAgIGtub3QubWVhbmluZyxcbiAgICAgIGlzTGFzdERpc3BhdGNoLFxuICAgICAgc3RhcnNFYXJuZWQsXG4gICAgICB0aGlzLnJlZ2lvbi5yZWFsV29ybGRMZXNzb24sXG4gICAgICBoYXNOZXh0UmVnaW9uLFxuICAgICAgKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSBmYWxzZTtcbiAgICAgICAgaWYgKGlzTGFzdERpc3BhdGNoKSB7XG4gICAgICAgICAgdGhpcy5sb2FkUmVnaW9uKHRoaXMucmVnaW9uSW5kZXgsIGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNldHVwRGlzcGF0Y2godGhpcy5kaXNwYXRjaEluZGV4ICsgMSwgZmFsc2UpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgaGFzTmV4dFJlZ2lvblxuICAgICAgICA/ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMucGF1c2VkQnlNb2RhbCA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5sb2FkUmVnaW9uKHRoaXMucmVnaW9uSW5kZXggKyAxLCBmYWxzZSk7XG4gICAgICAgICAgfVxuICAgICAgICA6IHVuZGVmaW5lZFxuICAgICk7XG4gICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdQdWxzZUhpZ2hsaWdodHMoKTogdm9pZCB7XG4gICAgdGhpcy5wdWxzZUdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHB1bHNlID0gKE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogNSkgKyAxKSAqIDAuNTtcblxuICAgIC8vIEhpZ2hsaWdodCBhY3RpdmUgdGFyZ2V0IG91dHBvc3RcbiAgICBjb25zdCBkaXNwID0gdGhpcy5jdXJyZW50RGlzcGF0Y2goKTtcbiAgICBmb3IgKGNvbnN0IHRpbGUgb2YgdGhpcy5ncmlkLnZhbHVlcygpKSB7XG4gICAgICBpZiAodGlsZS5vdXRwb3N0SWQgPT09IGRpc3AudGFyZ2V0T3V0cG9zdElkKSB7XG4gICAgICAgIGNvbnN0IGN4ID0gdGhpcy50aWxlQ2VudGVyWCh0aWxlLmNvbCk7XG4gICAgICAgIGNvbnN0IGN5ID0gdGhpcy50aWxlQ2VudGVyWSh0aWxlLnJvdyk7XG4gICAgICAgIHRoaXMucHVsc2VHZngubGluZVN0eWxlKDMuNSwgMHhmNmM5NTMsIDAuNDUgKyBwdWxzZSAqIDAuNSk7XG4gICAgICAgIHRoaXMucHVsc2VHZnguc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgdGhpcy50aWxlU2l6ZSAqICgwLjQ0ICsgcHVsc2UgKiAwLjA2KSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gR3VpZGVkIFR1dG9yaWFsIHB1bHNpbmcgcmluZ1xuICAgIGlmICh0aGlzLnJlZ2lvbkluZGV4ID09PSAwICYmIHRoaXMuZGlzcGF0Y2hJbmRleCA9PT0gMCkge1xuICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGN4ID0gdGhpcy50aWxlQ2VudGVyWCgxKTtcbiAgICAgICAgY29uc3QgY3kgPSB0aGlzLnRpbGVDZW50ZXJZKDIpO1xuICAgICAgICB0aGlzLnB1bHNlR2Z4LmxpbmVTdHlsZSg0LCAweDRhZGU4MCwgMC41NSArIHB1bHNlICogMC40NSk7XG4gICAgICAgIHRoaXMucHVsc2VHZnguc3Ryb2tlUm91bmRlZFJlY3QoXG4gICAgICAgICAgY3ggLSB0aGlzLnRpbGVTaXplICogMC40NixcbiAgICAgICAgICBjeSAtIHRoaXMudGlsZVNpemUgKiAwLjQ2LFxuICAgICAgICAgIHRoaXMudGlsZVNpemUgKiAwLjkyLFxuICAgICAgICAgIHRoaXMudGlsZVNpemUgKiAwLjkyLFxuICAgICAgICAgIDEyXG4gICAgICAgICk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAgIGNvbnN0IGN4ID0gdGhpcy50aWxlQ2VudGVyWCgyKTtcbiAgICAgICAgY29uc3QgY3kgPSB0aGlzLnRpbGVDZW50ZXJZKDIpO1xuICAgICAgICB0aGlzLnB1bHNlR2Z4LmxpbmVTdHlsZSg0LCAweGY2Yzk1MywgMC41NSArIHB1bHNlICogMC40NSk7XG4gICAgICAgIHRoaXMucHVsc2VHZnguc3Ryb2tlUm91bmRlZFJlY3QoXG4gICAgICAgICAgY3ggLSB0aGlzLnRpbGVTaXplICogMC40NixcbiAgICAgICAgICBjeSAtIHRoaXMudGlsZVNpemUgKiAwLjQ2LFxuICAgICAgICAgIHRoaXMudGlsZVNpemUgKiAwLjkyLFxuICAgICAgICAgIHRoaXMudGlsZVNpemUgKiAwLjkyLFxuICAgICAgICAgIDEyXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIGNvbnN0IHJ1bm5lclggPSB0aGlzLmFjdGl2ZVJ1bm5lclxuICAgICAgPyBNYXRoLnJvdW5kKHRoaXMuYWN0aXZlUnVubmVyLnNwcml0ZS54KVxuICAgICAgOiBNYXRoLnJvdW5kKHRoaXMudGlsZUNlbnRlclgodGhpcy5jdXJzb3JDb2wpKTtcbiAgICBjb25zdCBydW5uZXJZID0gdGhpcy5hY3RpdmVSdW5uZXJcbiAgICAgID8gTWF0aC5yb3VuZCh0aGlzLmFjdGl2ZVJ1bm5lci5zcHJpdGUueSlcbiAgICAgIDogTWF0aC5yb3VuZCh0aGlzLnRpbGVDZW50ZXJZKHRoaXMuY3Vyc29yUm93KSk7XG5cbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW5Nb2RlLFxuICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IHRoaXMubGl2ZXMsXG4gICAgICAgIHN0YXJzOiBjb3VudFRvdGFsU3RhcnModGhpcy5zYXZlKSxcbiAgICAgICAgcmVnaW9uSWQ6IHRoaXMucmVnaW9uPy5pZCA/PyAnc2FjcmVkX3ZhbGxleScsXG4gICAgICAgIGRpc3BhdGNoSW5kZXg6IHRoaXMuZGlzcGF0Y2hJbmRleCxcbiAgICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgICAgdG9vbE1vZGU6IHRoaXMudG9vbE1vZGUsXG4gICAgICAgIHJvdXRlQ29ubmVjdGVkOiB0aGlzLmxhc3RFdmFsLmNvbm5lY3RlZFRvVGFyZ2V0LFxuICAgICAgICByb3V0ZVNhZmU6IHRoaXMubGFzdEV2YWwuc3RhbWluYVNhZmUsXG4gICAgICAgIHJ1bm5lckFjdGl2ZTogQm9vbGVhbih0aGlzLmFjdGl2ZVJ1bm5lciksXG4gICAgICAgIHBsYXllcjogeyB4OiBydW5uZXJYLCB5OiBydW5uZXJZIH0sXG4gICAgICB9LFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkQnlNb2RhbCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkQnlNb2RhbCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ29uY2VwdFBvcHVwLCBHbG9zc2FyeUVudHJ5LCBLaGlwdUtub3REZWYgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBBTFRJVFVERV9TVEFNSU5BX0NPU1QgPSB7XG4gIHZhbGxleTogMjAsXG4gIGhpZ2hsYW5kOiAzNCxcbiAgcGFzczogNTIsXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgQUxUSVRVREVfTEFCRUxTID0ge1xuICB2YWxsZXk6ICdWYWxsZXkgKEVhc3kgXHUyMDIyIDIwIFN0YW1pbmEpJyxcbiAgaGlnaGxhbmQ6ICdIaWdobGFuZCBTbG9wZSAoU3RlZXAgXHUyMDIyIDM0IFN0YW1pbmEpJyxcbiAgcGFzczogJ0hpZ2ggUGFzcyAoVGhpbiBBaXIgXHUyMDIyIDUyIFN0YW1pbmEpJyxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUUzogUmVjb3JkPHN0cmluZywgQ29uY2VwdFBvcHVwPiA9IHtcbiAgaW50cm9fcWhhcGFxOiB7XG4gICAgaWQ6ICdpbnRyb19xaGFwYXEnLFxuICAgIHRhZzogJ1dlbGNvbWUsIFJvYWQgU3VwZXJpbnRlbmRlbnQhJyxcbiAgICB0aXRsZTogJ1RoZSBRaGFwYXEgXHUwMEQxYW4gJiBLaGlwdSBSZWxheScsXG4gICAgYm9keTogJ1RoZSBRaGFwYXEgXHUwMEQxYW4gKFwiUm95YWwgUm9hZFwiKSBzdHJldGNoZWQgNDAsMDAwIGttIGFjcm9zcyB0aGUgQW5kZXMgTW91bnRhaW5zLiBJbnN0ZWFkIG9mIGhvcnNlcyBvciB3aGVlbHMsIHRoZSBJbmNhIEVtcGlyZSByZWxpZWQgb24gQ2hhc3F1aSBcdTIwMTQgdHJhaW5lZCByZWxheSBydW5uZXJzIGNhcnJ5aW5nIEtoaXB1IChrbm90dGVkIHdvb2wgY29yZHMgdGhhdCBzdG9yZWQgY2Vuc3VzIG51bWJlcnMsIGhhcnZlc3RzLCBhbmQgdXJnZW50IG1lc3NhZ2VzKS4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBMb2dpc3RpY3MgQ29ubmVjdGlvbicsXG4gICAgcmVhbFdvcmxkQm9keTogJ0p1c3QgbGlrZSBtb2Rlcm4gZmliZXItb3B0aWMgY2FibGVzIG9yIGV4cHJlc3MgY291cmllciBodWJzLCBhIHJlbGF5IG5ldHdvcmsgbW92ZXMgaW5mb3JtYXRpb24gZmFyIGZhc3RlciB0aGFuIGFueSBzaW5nbGUgdHJhdmVsZXIgY291bGQgZ28gYWxvbmUuJyxcbiAgICBidXR0b25MYWJlbDogJ1N0YXJ0IEd1aWRlZCBEZWxpdmVyeScsXG4gIH0sXG4gIGFsdGl0dWRlX3RhbWJvOiB7XG4gICAgaWQ6ICdhbHRpdHVkZV90YW1ibycsXG4gICAgdGFnOiAnTW91bnRhaW4gRW5naW5lZXJpbmcnLFxuICAgIHRpdGxlOiAnVGFtYm9zICYgQWx0aXR1ZGUgRmF0aWd1ZScsXG4gICAgYm9keTogJ0hpZ2ggaW4gdGhlIEFuZGVzLCB0aGlubmVyIGFpciBhbmQgc3RlZXAgc3RvbmUgc3RhaXJjYXNlcyB0aXJlIHJ1bm5lcnMgbXVjaCBmYXN0ZXIhIEEgVGFtYm8gaXMgYSBzdG9ja2VkIHdheXN0YXRpb24gd2hlcmUgYSBmcmVzaCBDaGFzcXVpIHdhaXRzIHRvIGdyYWIgdGhlIEtoaXB1IGFuZCBzcHJpbnQgdGhlIG5leHQgbGVnIGF0IDEwMCUgc3RhbWluYS4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDaXZpbCBFbmdpbmVlcmluZycsXG4gICAgcmVhbFdvcmxkQm9keTogJ0luY2EgZW5naW5lZXJzIHNwYWNlZCBUYW1ib3MgY2xvc2VyIHRvZ2V0aGVyIG9uIHN0ZWVwIGNsaW1icyBhbmQgZmFydGhlciBhcGFydCBpbiBmbGF0IHZhbGxleXMgXHUyMDE0IHRoZSBleGFjdCBzYW1lIHByaW5jaXBsZSB1c2VkIHRvZGF5IGZvciBoaWdod2F5IHJlc3QgYXJlYXMsIEVWIGNoYXJnaW5nIHN0YXRpb25zLCBhbmQgc3VwcGx5IGRlcG90cy4nLFxuICAgIGJ1dHRvbkxhYmVsOiAnR290IEl0IScsXG4gIH0sXG4gIGJyaWRnZV9pbnNwZWN0OiB7XG4gICAgaWQ6ICdicmlkZ2VfaW5zcGVjdCcsXG4gICAgdGFnOiAnSW5mcmFzdHJ1Y3R1cmUgTWFpbnRlbmFuY2UnLFxuICAgIHRpdGxlOiBcIlEnZXN3YWNoYWthIEdyYXNzLUNhYmxlIEJyaWRnZXNcIixcbiAgICBib2R5OiBcIkRlZXAgQW5kZWFuIGdvcmdlcyB3ZXJlIGNyb3NzZWQgdXNpbmcgc3VzcGVuc2lvbiBicmlkZ2VzIGhhbmQtd292ZW4gZnJvbSB0b3VnaCBtb3VudGFpbiBncmFzcyAoaWNodSkuIE92ZXIgdGltZSwgc3Rvcm1zIGZyYXkgdGhlIHJvcGVzLiBUYXAgYW55IGRhbWFnZWQgYnJpZGdlIHRvIGluc3BlY3QgaXQgYW5kIGRpc3BhdGNoIGJ1aWxkZXJzIHdpdGggZnJlc2ggZ3Jhc3MgY2FibGVzIGZyb20geW91ciBuZWFyZXN0IFRhbWJvIVwiLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBFbmdpbmVlcmluZycsXG4gICAgcmVhbFdvcmxkQm9keTogJ1BsYWNpbmcgYSBUYW1ibyBuZWFyIGtleSBicmlkZ2VzIGxldHMgcmVwYWlyIGNyZXdzIGFycml2ZSBtdWNoIGZhc3Rlci4gTW9kZXJuIHRyYW5zaXQgYWdlbmNpZXMgbGlrZXdpc2Ugc3RhZ2UgZW1lcmdlbmN5IHJlcGFpciBkZXBvdHMgcmlnaHQgYmVzaWRlIGNyaXRpY2FsIGJyaWRnZXMgYW5kIHR1bm5lbHMuJyxcbiAgICBidXR0b25MYWJlbDogJ0luc3BlY3QgJiBSZXBhaXInLFxuICB9LFxuICBzdG9ybV93YXNob3V0OiB7XG4gICAgaWQ6ICdzdG9ybV93YXNob3V0JyxcbiAgICB0YWc6ICdXZWF0aGVyIEFsZXJ0IScsXG4gICAgdGl0bGU6ICdNb3VudGFpbiBTdG9ybXMgJiBMYW5kc2xpZGVzJyxcbiAgICBib2R5OiAnU3VkZGVuIEFuZGVhbiBzdG9ybXMgY2FuIHdhc2ggb3V0IGhpZ2hsYW5kIHJvYWRzIG9yIHNuYXAgYnJpZGdlIGNhYmxlcyBtaWQtcmVsYXkhIFdoZW4gc3Rvcm0gY2xvdWRzIHN0cmlrZSBhIHRpbGUsIHRhcCB0aGUgZGFtYWdlZCBzcG90IHJpZ2h0IGF3YXkgdG8gc2VuZCBidWlsZGVycyBhbmQgZ3Jhc3MgY2FibGVzIGZyb20gdGhlIG5lYXJlc3QgVGFtYm8uJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWwtV29ybGQgUmVzaWxpZW5jZScsXG4gICAgcmVhbFdvcmxkQm9keTogJ0VuZ2luZWVycyBwcm90ZWN0IHZpdGFsIHJvYWRzIHdpdGggcHJldmVudGF0aXZlIG1haW50ZW5hbmNlIGFuZCByYXBpZC1yZXNwb25zZSBjcmV3cyBzbyBjb21tdW5pdGllcyBzdGF5IGNvbm5lY3RlZCBldmVuIGR1cmluZyBoYXJzaCB3ZWF0aGVyLicsXG4gICAgYnV0dG9uTGFiZWw6ICdSZWFkeSB0byBSZXNwb25kIScsXG4gIH0sXG4gIG5ldHdvcmtfcmVkdW5kYW5jeToge1xuICAgIGlkOiAnbmV0d29ya19yZWR1bmRhbmN5JyxcbiAgICB0YWc6ICdBZHZhbmNlZCBMb2dpc3RpY3MnLFxuICAgIHRpdGxlOiAnTmV0d29yayBSZWR1bmRhbmN5ICYgQWx0ZXJuYXRlIFJvdXRlcycsXG4gICAgYm9keTogJ0luIENvbmRvciBHb3JnZSwgbXVsdGlwbGUgZ29sZGVuIHJvYWQgcGF0aHMgbGluayBDdXNjbyB0byB0aGUgY29hc3QuIElmIGEgbGFuZHNsaWRlIGJsb2NrcyBvbmUgY2FueW9uIGJyaWRnZSwgeW91IGNhbiBlaXRoZXIgZGlzcGF0Y2ggYnVpbGRlcnMgdG8gcmVwYWlyIGl0IE9SIHJvdGF0ZSBqdW5jdGlvbnMgdG8gcm91dGUgeW91ciBDaGFzcXVpIGFyb3VuZCB0aGUgd2FzaG91dCEnLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBTeXN0ZW1zIERlc2lnbicsXG4gICAgcmVhbFdvcmxkQm9keTogJ0hhdmluZyBiYWNrdXAgcGF0aHMgaXMgY2FsbGVkIFwicmVkdW5kYW5jeS5cIiBCb3RoIHBvd2VyIGdyaWRzIGFuZCB0aGUgaW50ZXJuZXQgdXNlIHJlZHVuZGFudCBsb29wcyBzbyBvbmUgYnJva2VuIGxpbmsgbmV2ZXIgc2h1dHMgZG93biB0aGUgd2hvbGUgbmV0d29yay4nLFxuICAgIGJ1dHRvbkxhYmVsOiAnTWFzdGVyIHRoZSBOZXR3b3JrJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBLSElQVV9LTk9UUzogS2hpcHVLbm90RGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2tub3RfcGlzYWMnLFxuICAgIG5hbWU6ICdTaW5nbGUgS25vdCBvZiBQaXNhYycsXG4gICAgcmVnaW9uTmFtZTogJ1NhY3JlZCBWYWxsZXknLFxuICAgIG1lYW5pbmc6ICdSZXByZXNlbnRzIHRoZSB0ZW5zIHBsYWNlIGluIEluY2EgaGFydmVzdCBsZWRnZXJzLicsXG4gICAgY29sb3JIZXg6ICcjZjZjOTUzJyxcbiAgfSxcbiAge1xuICAgIGlkOiAna25vdF9vbGxhbnRhJyxcbiAgICBuYW1lOiAnTG9uZyBLbm90IG9mIE9sbGFudGEnLFxuICAgIHJlZ2lvbk5hbWU6ICdTYWNyZWQgVmFsbGV5JyxcbiAgICBtZWFuaW5nOiAnQ29pbGVkIHR1cm5zIGNvdW50aW5nIDIgdGhyb3VnaCA5IGdyYWluIHN0b3JlaG91c2VzLicsXG4gICAgY29sb3JIZXg6ICcjZTA2YjQyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAna25vdF9tYWNodScsXG4gICAgbmFtZTogJ0ZpZ3VyZS1FaWdodCBTdW4gS25vdCcsXG4gICAgcmVnaW9uTmFtZTogJ1NhY3JlZCBWYWxsZXknLFxuICAgIG1lYW5pbmc6ICdNYXJrcyBhIHNpbmdsZSBjZXJlbW9uaWFsIGNhbGVuZGFyIG1pbGVzdG9uZS4nLFxuICAgIGNvbG9ySGV4OiAnIzRmYjg3YScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2tub3RfcHVubycsXG4gICAgbmFtZTogJ0luZGlnbyBMYWtlIENvcmQnLFxuICAgIHJlZ2lvbk5hbWU6ICdIaWdoIEFsdGlwbGFubycsXG4gICAgbWVhbmluZzogJ1JlY29yZHMgaGlnaGxhbmQgYWxwYWNhIGhlcmRzIGFyb3VuZCBMYWtlIFRpdGljYWNhLicsXG4gICAgY29sb3JIZXg6ICcjNGY4YmUwJyxcbiAgfSxcbiAge1xuICAgIGlkOiAna25vdF90aXdhbmFrdScsXG4gICAgbmFtZTogJ0FsdGlwbGFubyBQYXNzIE1hcmtlcicsXG4gICAgcmVnaW9uTmFtZTogJ0hpZ2ggQWx0aXBsYW5vJyxcbiAgICBtZWFuaW5nOiAnVHJhY2tzIHN0b25lIG1hc29ucnkgY3Jld3MgYWNyb3NzIGhpZ2ggbW91bnRhaW4gcGFzc2VzLicsXG4gICAgY29sb3JIZXg6ICcjZDRhNjRhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAna25vdF9jaHVjdWl0bycsXG4gICAgbmFtZTogJ1N0b3JtLVdhdGNoIEJyYWlkJyxcbiAgICByZWdpb25OYW1lOiAnSGlnaCBBbHRpcGxhbm8nLFxuICAgIG1lYW5pbmc6ICdVcmdlbnQgd2VhdGhlciBkaXNwYXRjaCBhbGVydGluZyByZWdpb25hbCBnb3Zlcm5vcnMuJyxcbiAgICBjb2xvckhleDogJyNjOTVjN2MnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdrbm90X25hemNhJyxcbiAgICBuYW1lOiAnRGVzZXJ0IFdlYXZlciBDb3JkJyxcbiAgICByZWdpb25OYW1lOiAnQ29hc3RhbCBEZXNlcnQnLFxuICAgIG1lYW5pbmc6ICdDb3R0b24gYW5kIGNvYXN0YWwgZHllIHRyaWJ1dGUgbGVkZ2VyIGZyb20gdGhlIHZhbGxleXMuJyxcbiAgICBjb2xvckhleDogJyNlNmI4NzMnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdrbm90X3BhcmFjYXMnLFxuICAgIG5hbWU6ICdPY2VhbiBUaWRlIEtub3QnLFxuICAgIHJlZ2lvbk5hbWU6ICdDb2FzdGFsIERlc2VydCcsXG4gICAgbWVhbmluZzogJ0RyaWVkIGZpc2ggYW5kIHNlYS1zaGVsbCBjb3VyaWVyIHRhbGx5IGJvdW5kIGZvciBDdXNjby4nLFxuICAgIGNvbG9ySGV4OiAnIzQ0YjNjMicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2tub3RfcGFjaGFjYW1hYycsXG4gICAgbmFtZTogJ0ltcGVyaWFsIFJlbGF5IFNlYWwnLFxuICAgIHJlZ2lvbk5hbWU6ICdDb2FzdGFsIERlc2VydCcsXG4gICAgbWVhbmluZzogJ01hc3RlciBTdXBlcmludGVuZGVudCBzZWFsIGNvbXBsZXRpbmcgdGhlIFFoYXBhcSBcdTAwRDFhbiEnLFxuICAgIGNvbG9ySGV4OiAnI2Y2Yzk1MycsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUlk6IEdsb3NzYXJ5RW50cnlbXSA9IFtcbiAge1xuICAgIHRlcm06ICdRaGFwYXEgXHUwMEQxYW4nLFxuICAgIHByb251bmNpYXRpb246ICdLQUgtcGFoayBOWUFITicsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBcIlJveWFsIFJvYWRcIiBcdTIwMTQgYSA0MCwwMDAta2lsb21ldGVyIG5ldHdvcmsgb2Ygc3RvbmUgcm9hZHMsIHN0YWlyd2F5cywgYW5kIGJyaWRnZXMgdW5pdGluZyB0aGUgSW5jYSBFbXBpcmUuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDaGFzcXVpJyxcbiAgICBwcm9udW5jaWF0aW9uOiAnQ0hBSFMta2VlJyxcbiAgICBkZWZpbml0aW9uOiAnQSBzd2lmdCwgaGlnaGx5IHRyYWluZWQgSW5jYSByZWxheSBydW5uZXIgd2hvIHNwcmludGVkIGJldHdlZW4gd2F5c3RhdGlvbnMgY2FycnlpbmcgbWVzc2FnZXMgYW5kIHNtYWxsIHBhcmNlbHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdUYW1ibycsXG4gICAgcHJvbnVuY2lhdGlvbjogJ1RBSE0tYm9oJyxcbiAgICBkZWZpbml0aW9uOiAnQSByb2Fkc2lkZSB3YXlzdGF0aW9uIHN0b2NrZWQgd2l0aCBmb29kLCBmcmVzaCBydW5uZXJzLCBhbmQgcmVwYWlyIHN1cHBsaWVzLCBzcGFjZWQgY2xvc2VyIHRvZ2V0aGVyIGluIHN0ZWVwIG1vdW50YWlucy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0toaXB1JyxcbiAgICBwcm9udW5jaWF0aW9uOiAnS0VFLXBvbycsXG4gICAgZGVmaW5pdGlvbjogJ0EgcmVjb3JkaW5nIGRldmljZSBtYWRlIG9mIGNvbG9yZWQgd29vbCBvciBjb3R0b24gY29yZHMgd2l0aCBjYXJlZnVsbHkgc3BhY2VkIGtub3RzIHVzZWQgdG8gc3RvcmUgbnVtYmVycyBhbmQgcmVwb3J0cy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogXCJRJ2Vzd2FjaGFrYVwiLFxuICAgIHByb251bmNpYXRpb246ICdrZWhzLXdhaC1DSEFILWthaCcsXG4gICAgZGVmaW5pdGlvbjogJ0EgaGFuZC13b3ZlbiBzdXNwZW5zaW9uIGJyaWRnZSBtYWRlIGZyb20gdHdpc3RlZCBtb3VudGFpbiBpY2h1IGdyYXNzIGNhYmxlcywgcmVidWlsdCBieSBjb21tdW5pdGllcyBldmVyeSB5ZWFyLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUmVsYXkgU3BhY2luZycsXG4gICAgcHJvbnVuY2lhdGlvbjogJ0VuZ2luZWVyaW5nIENvbmNlcHQnLFxuICAgIGRlZmluaXRpb246ICdQbGFjaW5nIHN0YXRpb25zIGNsb3NlciB3aGVyZSB0ZXJyYWluIGlzIGhhcmRlciAoc3RlZXAgY2xpbWJzLCB0aGluIGFpcikgc28gcnVubmVycyBvciB2ZWhpY2xlcyBuZXZlciBydW4gb3V0IG9mIGVuZXJneS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1JlZHVuZGFuY3knLFxuICAgIHByb251bmNpYXRpb246ICdFbmdpbmVlcmluZyBDb25jZXB0JyxcbiAgICBkZWZpbml0aW9uOiAnQnVpbGRpbmcgYmFja3VwIHJvdXRlcyBzbyB0aGF0IGlmIGEgc3Rvcm0gd2FzaGVzIG91dCBvbmUgcm9hZCBvciBicmlkZ2UsIG1lc3NhZ2VzIGNhbiBzdGlsbCBnZXQgdGhyb3VnaCBzYWZlbHkuJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgUmVnaW9uRGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUkVHSU9OUzogUmVnaW9uRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ3NhY3JlZF92YWxsZXknLFxuICAgIGluZGV4OiAwLFxuICAgIG5hbWU6ICdTYWNyZWQgVmFsbGV5JyxcbiAgICBzdWJ0aXRsZTogJ1VydWJhbWJhIFRlcnJhY2VzIFx1MjAyMiBMZWFybiByb2FkIGNpcmN1aXRzLCBUYW1ib3MgJiBicmlkZ2VzJyxcbiAgICBiYWNrZ3JvdW5kS2V5OiAnYmdfc2FjcmVkX3ZhbGxleScsXG4gICAgY29sczogNyxcbiAgICByb3dzOiA1LFxuICAgIHN0YXJ0aW5nU3VwcGxpZXM6IDMsXG4gICAgdW5sb2NrU3RhcnNSZXF1aXJlZDogMCxcbiAgICByZWFsV29ybGRMZXNzb246XG4gICAgICAnWW91IG1hc3RlcmVkIFJlbGF5IFNwYWNpbmchIFBsYWNpbmcgVGFtYm9zIG9uIHN0ZWVwIHBhc3NlcyBrZWVwcyBydW5uZXJzIGZyZXNoLCBqdXN0IGxpa2Ugc3BhY2luZyBoaWdod2F5IHNlcnZpY2Ugc3RhdGlvbnMgb24gbW91bnRhaW4gY2xpbWJzLicsXG4gICAgdGlsZXM6IFtcbiAgICAgIC8vIFJvdyAwIChkZWNvcmF0aXZlIG1vdW50YWlucyAvIHVwcGVyIG1hcmdpbilcbiAgICAgIHsgY29sOiAwLCByb3c6IDAsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMSwgcm93OiAwLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAyLCByb3c6IDAsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDMsIHJvdzogMCwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdwYXNzJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiA0LCByb3c6IDAsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogNSwgcm93OiAwLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiA2LCByb3c6IDAsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUgfSxcblxuICAgICAgLy8gUm93IDEgKFVwcGVyIGJyaWRnZSByb3V0ZSB0byBPbGxhbnRheXRhbWJvKVxuICAgICAgeyBjb2w6IDAsIHJvdzogMSwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMSwgcm93OiAxLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMiwgcm93OiAxLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnY29ybmVyJywgaW5pdGlhbFJvdGF0aW9uOiAyLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LCAvLyBuZWVkcyByb3Q9MSAoRSxTKVxuICAgICAgeyBjb2w6IDMsIHJvdzogMSwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LCAvLyBuZWVkcyByb3Q9MCAoVyxFKVxuICAgICAgeyBjb2w6IDQsIHJvdzogMSwga2luZDogJ2JyaWRnZScsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUsIGxhYmVsOiBcIlEnZXN3YWNoYWthXCIgfSxcbiAgICAgIHsgY29sOiA1LCByb3c6IDEsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMSwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sIC8vIG5lZWRzIHJvdD0wIChXLEUpXG4gICAgICB7IGNvbDogNiwgcm93OiAxLCBraW5kOiAnb3V0cG9zdCcsIHNoYXBlOiAnY3Jvc3MnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUsIG91dHBvc3RJZDogJ29sbGFudGEnLCBsYWJlbDogJ09sbGFudGEnIH0sXG5cbiAgICAgIC8vIFJvdyAyIChNYWluIEN1c2NvIC0+IFBpc2FjIHR1dG9yaWFsIHRydW5rKVxuICAgICAgeyBjb2w6IDAsIHJvdzogMiwga2luZDogJ2N1c2NvJywgc2hhcGU6ICdjcm9zcycsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSwgbGFiZWw6ICdDdXNjbycgfSxcbiAgICAgIHsgY29sOiAxLCByb3c6IDIsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICd0ZWUnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAnaGlnaGxhbmQnIH0sIC8vIDEgY2xpY2sgLT4gcm90PTIgKEUsUyxXKVxuICAgICAgeyBjb2w6IDIsIHJvdzogMiwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3RlZScsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdwYXNzJyB9LCAvLyBjb25uZWN0cyBXLCBOLCBFISBUdXRvcmlhbCBUYW1ibyBzcG90XG4gICAgICB7IGNvbDogMywgcm93OiAyLCBraW5kOiAnb3V0cG9zdCcsIHNoYXBlOiAnY3Jvc3MnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSwgb3V0cG9zdElkOiAncGlzYWMnLCBsYWJlbDogJ1Bpc2FjJyB9LFxuICAgICAgeyBjb2w6IDQsIHJvdzogMiwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdwYXNzJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiA1LCByb3c6IDIsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMiwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSB9LFxuXG4gICAgICAvLyBSb3cgMyAoTG93ZXIgcm91dGUgdG8gTWFjaHUgVGVycmFjZSlcbiAgICAgIHsgY29sOiAwLCByb3c6IDMsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDEsIHJvdzogMywga2luZDogJ3JvYWQnLCBzaGFwZTogJ2Nvcm5lcicsIGluaXRpYWxSb3RhdGlvbjogMywgYWx0aXR1ZGU6ICdoaWdobGFuZCcgfSwgLy8gbmVlZHMgcm90PTAgKE4sRSlcbiAgICAgIHsgY29sOiAyLCByb3c6IDMsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMSwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sIC8vIG5lZWRzIHJvdD0wIChXLEUpXG4gICAgICB7IGNvbDogMywgcm93OiAzLCBraW5kOiAncm9hZCcsIHNoYXBlOiAndGVlJywgaW5pdGlhbFJvdGF0aW9uOiAyLCBhbHRpdHVkZTogJ3Bhc3MnIH0sIC8vIHJvdD0wIChXLE4sRSkgbGlua3MgUGlzYWMgdG9vXG4gICAgICB7IGNvbDogNCwgcm93OiAzLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAnaGlnaGxhbmQnIH0sIC8vIG5lZWRzIHJvdD0wIChXLEUpXG4gICAgICB7IGNvbDogNSwgcm93OiAzLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JyB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMywga2luZDogJ291dHBvc3QnLCBzaGFwZTogJ2Nyb3NzJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlLCBvdXRwb3N0SWQ6ICdtYWNodScsIGxhYmVsOiAnTWFjaHUnIH0sXG5cbiAgICAgIC8vIFJvdyA0IChkZWNvcmF0aXZlIGxvd2VyIG1hcmdpbilcbiAgICAgIHsgY29sOiAwLCByb3c6IDQsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAxLCByb3c6IDQsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAyLCByb3c6IDQsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDMsIHJvdzogNCwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogNCwgcm93OiA0LCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3Bhc3MnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDUsIHJvdzogNCwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogNiwgcm93OiA0LCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlIH0sXG4gICAgXSxcbiAgICBkaXNwYXRjaGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3ZfMScsXG4gICAgICAgIGtoaXB1TmFtZTogJ0hhcnZlc3QgTGVkZ2VyJyxcbiAgICAgICAga2hpcHVUeXBlOiAnU2luZ2xlIEtub3QgUmVjb3JkJyxcbiAgICAgICAgdGFyZ2V0T3V0cG9zdElkOiAncGlzYWMnLFxuICAgICAgICB0YXJnZXROYW1lOiAnUGlzYWMnLFxuICAgICAgICB0aW1lTGltaXRTZWM6IDEyMCxcbiAgICAgICAga25vdFJld2FyZElkOiAna25vdF9waXNhYycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3N2XzInLFxuICAgICAgICBraGlwdU5hbWU6ICdHcmFuYXJ5IENlbnN1cycsXG4gICAgICAgIGtoaXB1VHlwZTogJ0xvbmcgS25vdCBSZWNvcmQnLFxuICAgICAgICB0YXJnZXRPdXRwb3N0SWQ6ICdvbGxhbnRhJyxcbiAgICAgICAgdGFyZ2V0TmFtZTogJ09sbGFudGEnLFxuICAgICAgICB0aW1lTGltaXRTZWM6IDEwNSxcbiAgICAgICAga25vdFJld2FyZElkOiAna25vdF9vbGxhbnRhJyxcbiAgICAgICAgcHJlRGFtYWdlQ29vcmQ6IHsgY29sOiA0LCByb3c6IDEgfSxcbiAgICAgICAgaW50cm9Db25jZXB0SWQ6ICdicmlkZ2VfaW5zcGVjdCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3N2XzMnLFxuICAgICAgICBraGlwdU5hbWU6ICdTb2xzdGljZSBDYWxlbmRhcicsXG4gICAgICAgIGtoaXB1VHlwZTogJ1N1biBLbm90IFJlY29yZCcsXG4gICAgICAgIHRhcmdldE91dHBvc3RJZDogJ21hY2h1JyxcbiAgICAgICAgdGFyZ2V0TmFtZTogJ01hY2h1JyxcbiAgICAgICAgdGltZUxpbWl0U2VjOiAxMDAsXG4gICAgICAgIGtub3RSZXdhcmRJZDogJ2tub3RfbWFjaHUnLFxuICAgICAgICBzdG9ybVRyaWdnZXJBdFNlYzogMTIsXG4gICAgICAgIHN0b3JtVGFyZ2V0Q29vcmQ6IHsgY29sOiA0LCByb3c6IDMgfSxcbiAgICAgICAgaW50cm9Db25jZXB0SWQ6ICdzdG9ybV93YXNob3V0JyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICB7XG4gICAgaWQ6ICdoaWdoX2FsdGlwbGFubycsXG4gICAgaW5kZXg6IDEsXG4gICAgbmFtZTogJ0hpZ2ggQWx0aXBsYW5vJyxcbiAgICBzdWJ0aXRsZTogJ0xha2UgVGl0aWNhY2EgXHUyMDIyIFRoaW4tYWlyIHBhc3NlcyAmIHN1ZGRlbiBtb3VudGFpbiBzdG9ybXMnLFxuICAgIGJhY2tncm91bmRLZXk6ICdiZ19hbHRpcGxhbm8nLFxuICAgIGNvbHM6IDcsXG4gICAgcm93czogNSxcbiAgICBzdGFydGluZ1N1cHBsaWVzOiA0LFxuICAgIHVubG9ja1N0YXJzUmVxdWlyZWQ6IDEsXG4gICAgcmVhbFdvcmxkTGVzc29uOlxuICAgICAgJ0hpZ2gtYWx0aXR1ZGUgcGFzc2VzIGRyYWluIHN0YW1pbmEgdHdpY2UgYXMgZmFzdCEgUG9zaXRpb25pbmcgVGFtYm9zIHJpZ2h0IGJlZm9yZSBicmlkZ2VzIGFsc28gY3V0cyBlbWVyZ2VuY3kgcmVwYWlyIHRpbWVzIGluIGhhbGYuJyxcbiAgICB0aWxlczogW1xuICAgICAgLy8gUm93IDBcbiAgICAgIHsgY29sOiAwLCByb3c6IDAsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMSwgcm93OiAwLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnY29ybmVyJywgaW5pdGlhbFJvdGF0aW9uOiAyLCBhbHRpdHVkZTogJ3Bhc3MnIH0sIC8vIHJvdD0xIChFLFMpXG4gICAgICB7IGNvbDogMiwgcm93OiAwLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAncGFzcycgfSwgLy8gcm90PTAgKFcsRSlcbiAgICAgIHsgY29sOiAzLCByb3c6IDAsIGtpbmQ6ICdicmlkZ2UnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUsIGxhYmVsOiAnTm9ydGggQnJpZGdlJyB9LFxuICAgICAgeyBjb2w6IDQsIHJvdzogMCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LFxuICAgICAgeyBjb2w6IDUsIHJvdzogMCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMCwga2luZDogJ291dHBvc3QnLCBzaGFwZTogJ2Nyb3NzJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlLCBvdXRwb3N0SWQ6ICdwdW5vJywgbGFiZWw6ICdQdW5vIFBpZXInIH0sXG5cbiAgICAgIC8vIFJvdyAxXG4gICAgICB7IGNvbDogMCwgcm93OiAxLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3Bhc3MnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDEsIHJvdzogMSwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LCAvLyByb3Q9MSAoTixTKVxuICAgICAgeyBjb2w6IDIsIHJvdzogMSwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdwYXNzJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAzLCByb3c6IDEsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogNCwgcm93OiAxLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnY29ybmVyJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3Bhc3MnIH0sIC8vIG9wdGlvbmFsIGxpbmtcbiAgICAgIHsgY29sOiA1LCByb3c6IDEsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMSwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSB9LFxuXG4gICAgICAvLyBSb3cgMlxuICAgICAgeyBjb2w6IDAsIHJvdzogMiwga2luZDogJ2N1c2NvJywgc2hhcGU6ICdjcm9zcycsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcsIGZpeGVkOiB0cnVlLCBsYWJlbDogJ0N1c2NvIEdhdGUnIH0sXG4gICAgICB7IGNvbDogMSwgcm93OiAyLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnY3Jvc3MnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnIH0sXG4gICAgICB7IGNvbDogMiwgcm93OiAyLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAncGFzcycgfSwgLy8gcm90PTAgKFcsRSlcbiAgICAgIHsgY29sOiAzLCByb3c6IDIsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICd0ZWUnLCBpbml0aWFsUm90YXRpb246IDMsIGFsdGl0dWRlOiAncGFzcycgfSwgLy8gcm90PTIgKEUsUyxXKVxuICAgICAgeyBjb2w6IDQsIHJvdzogMiwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ3Bhc3MnIH0sXG4gICAgICB7IGNvbDogNSwgcm93OiAyLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnIH0sXG4gICAgICB7IGNvbDogNiwgcm93OiAyLCBraW5kOiAnb3V0cG9zdCcsIHNoYXBlOiAnY3Jvc3MnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAnaGlnaGxhbmQnLCBmaXhlZDogdHJ1ZSwgb3V0cG9zdElkOiAndGl3YW5ha3UnLCBsYWJlbDogJ1Rpd2FuYWt1JyB9LFxuXG4gICAgICAvLyBSb3cgM1xuICAgICAgeyBjb2w6IDAsIHJvdzogMywga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdwYXNzJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAxLCByb3c6IDMsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcgfSwgLy8gcm90PTEgKE4sUylcbiAgICAgIHsgY29sOiAyLCByb3c6IDMsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMywgcm93OiAzLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycgfSwgLy8gcm90PTEgKE4sUylcbiAgICAgIHsgY29sOiA0LCByb3c6IDMsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogNSwgcm93OiAzLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiA2LCByb3c6IDMsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUgfSxcblxuICAgICAgLy8gUm93IDRcbiAgICAgIHsgY29sOiAwLCByb3c6IDQsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMSwgcm93OiA0LCBraW5kOiAncm9hZCcsIHNoYXBlOiAnY29ybmVyJywgaW5pdGlhbFJvdGF0aW9uOiAyLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LCAvLyByb3Q9MCAoTixFKVxuICAgICAgeyBjb2w6IDIsIHJvdzogNCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LFxuICAgICAgeyBjb2w6IDMsIHJvdzogNCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3RlZScsIGluaXRpYWxSb3RhdGlvbjogMSwgYWx0aXR1ZGU6ICdoaWdobGFuZCcgfSwgLy8gcm90PTAgKFcsTixFKVxuICAgICAgeyBjb2w6IDQsIHJvdzogNCwga2luZDogJ2JyaWRnZScsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUsIGxhYmVsOiAnU291dGggQnJpZGdlJyB9LFxuICAgICAgeyBjb2w6IDUsIHJvdzogNCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ3ZhbGxleScgfSxcbiAgICAgIHsgY29sOiA2LCByb3c6IDQsIGtpbmQ6ICdvdXRwb3N0Jywgc2hhcGU6ICdjcm9zcycsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSwgb3V0cG9zdElkOiAnY2h1Y3VpdG8nLCBsYWJlbDogJ0NodWN1aXRvJyB9LFxuICAgIF0sXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2hhXzEnLFxuICAgICAgICBraGlwdU5hbWU6ICdBbHBhY2EgSGVyZCBUYWxseScsXG4gICAgICAgIGtoaXB1VHlwZTogJ0luZGlnbyBMYWtlIENvcmQnLFxuICAgICAgICB0YXJnZXRPdXRwb3N0SWQ6ICdwdW5vJyxcbiAgICAgICAgdGFyZ2V0TmFtZTogJ1B1bm8gUGllcicsXG4gICAgICAgIHRpbWVMaW1pdFNlYzogMTAwLFxuICAgICAgICBrbm90UmV3YXJkSWQ6ICdrbm90X3B1bm8nLFxuICAgICAgICBwcmVEYW1hZ2VDb29yZDogeyBjb2w6IDMsIHJvdzogMCB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdoYV8yJyxcbiAgICAgICAga2hpcHVOYW1lOiAnTWFzb25yeSBEZWNyZWUnLFxuICAgICAgICBraGlwdVR5cGU6ICdBbHRpcGxhbm8gUGFzcyBNYXJrZXInLFxuICAgICAgICB0YXJnZXRPdXRwb3N0SWQ6ICd0aXdhbmFrdScsXG4gICAgICAgIHRhcmdldE5hbWU6ICdUaXdhbmFrdScsXG4gICAgICAgIHRpbWVMaW1pdFNlYzogOTUsXG4gICAgICAgIGtub3RSZXdhcmRJZDogJ2tub3RfdGl3YW5ha3UnLFxuICAgICAgICBzdG9ybVRyaWdnZXJBdFNlYzogMTQsXG4gICAgICAgIHN0b3JtVGFyZ2V0Q29vcmQ6IHsgY29sOiA0LCByb3c6IDIgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaGFfMycsXG4gICAgICAgIGtoaXB1TmFtZTogJ1N0b3JtLVdhdGNoIEFsZXJ0JyxcbiAgICAgICAga2hpcHVUeXBlOiAnU3Rvcm0tV2F0Y2ggQnJhaWQnLFxuICAgICAgICB0YXJnZXRPdXRwb3N0SWQ6ICdjaHVjdWl0bycsXG4gICAgICAgIHRhcmdldE5hbWU6ICdDaHVjdWl0bycsXG4gICAgICAgIHRpbWVMaW1pdFNlYzogOTUsXG4gICAgICAgIGtub3RSZXdhcmRJZDogJ2tub3RfY2h1Y3VpdG8nLFxuICAgICAgICBzdG9ybVRyaWdnZXJBdFNlYzogMTAsXG4gICAgICAgIHN0b3JtVGFyZ2V0Q29vcmQ6IHsgY29sOiA0LCByb3c6IDQgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICB7XG4gICAgaWQ6ICdjb2FzdGFsX2dvcmdlJyxcbiAgICBpbmRleDogMixcbiAgICBuYW1lOiAnQ29hc3RhbCBEZXNlcnQnLFxuICAgIHN1YnRpdGxlOiAnQ29uZG9yIEdvcmdlIFx1MjAyMiBSZWR1bmRhbnQgcm91dGVzICYgbWFzdGVyIGxvZ2lzdGljcycsXG4gICAgYmFja2dyb3VuZEtleTogJ2JnX2NvYXN0YWxfZ29yZ2UnLFxuICAgIGNvbHM6IDcsXG4gICAgcm93czogNSxcbiAgICBzdGFydGluZ1N1cHBsaWVzOiA0LFxuICAgIHVubG9ja1N0YXJzUmVxdWlyZWQ6IDIsXG4gICAgcmVhbFdvcmxkTGVzc29uOlxuICAgICAgJ0NvbmdyYXR1bGF0aW9ucywgTWFzdGVyIFN1cGVyaW50ZW5kZW50ISBZb3UgYnVpbHQgYSByZXNpbGllbnQsIHJlZHVuZGFudCByb2FkIG5ldHdvcmsgY2FwYWJsZSBvZiBzdXJ2aXZpbmcgc3Rvcm1zIGFuZCBjcm9zc2luZyBldmVyeSBBbmRlYW4gY2xpbWF0ZS4nLFxuICAgIHRpbGVzOiBbXG4gICAgICAvLyBSb3cgMCAoVXBwZXIgY2FueW9uIGxvb3ApXG4gICAgICB7IGNvbDogMCwgcm93OiAwLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAxLCByb3c6IDAsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdjb3JuZXInLCBpbml0aWFsUm90YXRpb246IDMsIGFsdGl0dWRlOiAnaGlnaGxhbmQnIH0sIC8vIHJvdD0xIChFLFMpXG4gICAgICB7IGNvbDogMiwgcm93OiAwLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAncGFzcycgfSxcbiAgICAgIHsgY29sOiAzLCByb3c6IDAsIGtpbmQ6ICdicmlkZ2UnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUsIGxhYmVsOiAnQ29uZG9yIFNwYW4nIH0sXG4gICAgICB7IGNvbDogNCwgcm93OiAwLCBraW5kOiAncm9hZCcsIHNoYXBlOiAndGVlJywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LCAvLyByb3Q9MiAoRSxTLFcpXG4gICAgICB7IGNvbDogNSwgcm93OiAwLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAndmFsbGV5JyB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMCwga2luZDogJ291dHBvc3QnLCBzaGFwZTogJ2Nyb3NzJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlLCBvdXRwb3N0SWQ6ICduYXpjYScsIGxhYmVsOiAnTmF6Y2EnIH0sXG5cbiAgICAgIC8vIFJvdyAxXG4gICAgICB7IGNvbDogMCwgcm93OiAxLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiAxLCByb3c6IDEsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcgfSwgLy8gcm90PTEgKE4sUylcbiAgICAgIHsgY29sOiAyLCByb3c6IDEsIGtpbmQ6ICdibG9ja2VkJywgc2hhcGU6ICdlbmQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAncGFzcycsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMywgcm93OiAxLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3Bhc3MnLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDQsIHJvdzogMSwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LCAvLyByb3Q9MSAoTixTKVxuICAgICAgeyBjb2w6IDUsIHJvdzogMSwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMSwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSB9LFxuXG4gICAgICAvLyBSb3cgMiAoQ2VudHJhbCBzcGluZSB3aXRoIHJlZHVuZGFudCBjb25uZWN0aW9ucyBub3J0aCAmIHNvdXRoKVxuICAgICAgeyBjb2w6IDAsIHJvdzogMiwga2luZDogJ2N1c2NvJywgc2hhcGU6ICdjcm9zcycsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSwgbGFiZWw6ICdDdXNjbyBXZXN0JyB9LFxuICAgICAgeyBjb2w6IDEsIHJvdzogMiwga2luZDogJ3JvYWQnLCBzaGFwZTogJ2Nyb3NzJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJyB9LFxuICAgICAgeyBjb2w6IDIsIHJvdzogMiwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3N0cmFpZ2h0JywgaW5pdGlhbFJvdGF0aW9uOiAxLCBhbHRpdHVkZTogJ3Bhc3MnIH0sXG4gICAgICB7IGNvbDogMywgcm93OiAyLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAncGFzcycgfSxcbiAgICAgIHsgY29sOiA0LCByb3c6IDIsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdjcm9zcycsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcgfSxcbiAgICAgIHsgY29sOiA1LCByb3c6IDIsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMSwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sXG4gICAgICB7IGNvbDogNiwgcm93OiAyLCBraW5kOiAnb3V0cG9zdCcsIHNoYXBlOiAnY3Jvc3MnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUsIG91dHBvc3RJZDogJ3BhcmFjYXMnLCBsYWJlbDogJ1BhcmFjYXMnIH0sXG5cbiAgICAgIC8vIFJvdyAzXG4gICAgICB7IGNvbDogMCwgcm93OiAzLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMSwgcm93OiAzLCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JyB9LCAvLyByb3Q9MSAoTixTKVxuICAgICAgeyBjb2w6IDIsIHJvdzogMywga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICdoaWdobGFuZCcsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogMywgcm93OiAzLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ2hpZ2hsYW5kJywgZml4ZWQ6IHRydWUgfSxcbiAgICAgIHsgY29sOiA0LCByb3c6IDMsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sIC8vIHJvdD0xIChOLFMpXG4gICAgICB7IGNvbDogNSwgcm93OiAzLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlIH0sXG4gICAgICB7IGNvbDogNiwgcm93OiAzLCBraW5kOiAnYmxvY2tlZCcsIHNoYXBlOiAnZW5kJywgaW5pdGlhbFJvdGF0aW9uOiAwLCBhbHRpdHVkZTogJ3ZhbGxleScsIGZpeGVkOiB0cnVlIH0sXG5cbiAgICAgIC8vIFJvdyA0IChMb3dlciBjb2FzdGFsIGJyaWRnZSBsb29wKVxuICAgICAgeyBjb2w6IDAsIHJvdzogNCwga2luZDogJ2Jsb2NrZWQnLCBzaGFwZTogJ2VuZCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSB9LFxuICAgICAgeyBjb2w6IDEsIHJvdzogNCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ2Nvcm5lcicsIGluaXRpYWxSb3RhdGlvbjogMiwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sIC8vIHJvdD0wIChOLEUpXG4gICAgICB7IGNvbDogMiwgcm93OiA0LCBraW5kOiAncm9hZCcsIHNoYXBlOiAnc3RyYWlnaHQnLCBpbml0aWFsUm90YXRpb246IDEsIGFsdGl0dWRlOiAnaGlnaGxhbmQnIH0sXG4gICAgICB7IGNvbDogMywgcm93OiA0LCBraW5kOiAnYnJpZGdlJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMCwgYWx0aXR1ZGU6ICd2YWxsZXknLCBmaXhlZDogdHJ1ZSwgbGFiZWw6ICdPYXNpcyBTcGFuJyB9LFxuICAgICAgeyBjb2w6IDQsIHJvdzogNCwga2luZDogJ3JvYWQnLCBzaGFwZTogJ3RlZScsIGluaXRpYWxSb3RhdGlvbjogMiwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sIC8vIHJvdD0wIChXLE4sRSlcbiAgICAgIHsgY29sOiA1LCByb3c6IDQsIGtpbmQ6ICdyb2FkJywgc2hhcGU6ICdzdHJhaWdodCcsIGluaXRpYWxSb3RhdGlvbjogMSwgYWx0aXR1ZGU6ICd2YWxsZXknIH0sXG4gICAgICB7IGNvbDogNiwgcm93OiA0LCBraW5kOiAnb3V0cG9zdCcsIHNoYXBlOiAnY3Jvc3MnLCBpbml0aWFsUm90YXRpb246IDAsIGFsdGl0dWRlOiAndmFsbGV5JywgZml4ZWQ6IHRydWUsIG91dHBvc3RJZDogJ3BhY2hhY2FtYWMnLCBsYWJlbDogJ1BhY2hhY2FtYWMnIH0sXG4gICAgXSxcbiAgICBkaXNwYXRjaGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2dfMScsXG4gICAgICAgIGtoaXB1TmFtZTogJ0NvYXN0YWwgRHllIFRyaWJ1dGUnLFxuICAgICAgICBraGlwdVR5cGU6ICdEZXNlcnQgV2VhdmVyIENvcmQnLFxuICAgICAgICB0YXJnZXRPdXRwb3N0SWQ6ICduYXpjYScsXG4gICAgICAgIHRhcmdldE5hbWU6ICdOYXpjYScsXG4gICAgICAgIHRpbWVMaW1pdFNlYzogOTUsXG4gICAgICAgIGtub3RSZXdhcmRJZDogJ2tub3RfbmF6Y2EnLFxuICAgICAgICBwcmVEYW1hZ2VDb29yZDogeyBjb2w6IDMsIHJvdzogMCB9LFxuICAgICAgICBpbnRyb0NvbmNlcHRJZDogJ25ldHdvcmtfcmVkdW5kYW5jeScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NnXzInLFxuICAgICAgICBraGlwdU5hbWU6ICdIYXJib3IgVGlkZSBUYWxseScsXG4gICAgICAgIGtoaXB1VHlwZTogJ09jZWFuIFRpZGUgS25vdCcsXG4gICAgICAgIHRhcmdldE91dHBvc3RJZDogJ3BhcmFjYXMnLFxuICAgICAgICB0YXJnZXROYW1lOiAnUGFyYWNhcycsXG4gICAgICAgIHRpbWVMaW1pdFNlYzogOTAsXG4gICAgICAgIGtub3RSZXdhcmRJZDogJ2tub3RfcGFyYWNhcycsXG4gICAgICAgIHN0b3JtVHJpZ2dlckF0U2VjOiAxMixcbiAgICAgICAgc3Rvcm1UYXJnZXRDb29yZDogeyBjb2w6IDMsIHJvdzogMiB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjZ18zJyxcbiAgICAgICAga2hpcHVOYW1lOiAnSW1wZXJpYWwgUm95YWwgU2VhbCcsXG4gICAgICAgIGtoaXB1VHlwZTogJ0ltcGVyaWFsIFJlbGF5IFNlYWwnLFxuICAgICAgICB0YXJnZXRPdXRwb3N0SWQ6ICdwYWNoYWNhbWFjJyxcbiAgICAgICAgdGFyZ2V0TmFtZTogJ1BhY2hhY2FtYWMnLFxuICAgICAgICB0aW1lTGltaXRTZWM6IDkwLFxuICAgICAgICBrbm90UmV3YXJkSWQ6ICdrbm90X3BhY2hhY2FtYWMnLFxuICAgICAgICBzdG9ybVRyaWdnZXJBdFNlYzogMTAsXG4gICAgICAgIHN0b3JtVGFyZ2V0Q29vcmQ6IHsgY29sOiAzLCByb3c6IDQgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgQUxUSVRVREVfU1RBTUlOQV9DT1NUIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHsgRGlyZWN0aW9uLCBQaXBlU2hhcGUsIFRpbGVTdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgQkFTRV9QT1JUUzogUmVjb3JkPFBpcGVTaGFwZSwgRGlyZWN0aW9uW10+ID0ge1xuICBzdHJhaWdodDogWydXJywgJ0UnXSxcbiAgY29ybmVyOiBbJ04nLCAnRSddLFxuICB0ZWU6IFsnVycsICdOJywgJ0UnXSxcbiAgY3Jvc3M6IFsnTicsICdFJywgJ1MnLCAnVyddLFxuICBlbmQ6IFsnRSddLFxufTtcblxuY29uc3QgRElSX09SREVSOiBEaXJlY3Rpb25bXSA9IFsnTicsICdFJywgJ1MnLCAnVyddO1xuXG5jb25zdCBPUFBPU0lURTogUmVjb3JkPERpcmVjdGlvbiwgRGlyZWN0aW9uPiA9IHtcbiAgTjogJ1MnLFxuICBFOiAnVycsXG4gIFM6ICdOJyxcbiAgVzogJ0UnLFxufTtcblxuY29uc3QgREVMVEE6IFJlY29yZDxEaXJlY3Rpb24sIHsgZGM6IG51bWJlcjsgZHI6IG51bWJlciB9PiA9IHtcbiAgTjogeyBkYzogMCwgZHI6IC0xIH0sXG4gIEU6IHsgZGM6IDEsIGRyOiAwIH0sXG4gIFM6IHsgZGM6IDAsIGRyOiAxIH0sXG4gIFc6IHsgZGM6IC0xLCBkcjogMCB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHJvdGF0ZURpcihkaXI6IERpcmVjdGlvbiwgc3RlcHM6IG51bWJlcik6IERpcmVjdGlvbiB7XG4gIGNvbnN0IGlkeCA9IERJUl9PUkRFUi5pbmRleE9mKGRpcik7XG4gIHJldHVybiBESVJfT1JERVJbKGlkeCArICgoc3RlcHMgJSA0KSArIDQpKSAlIDRdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0T3BlbkRpcmVjdGlvbnModGlsZTogVGlsZVN0YXRlKTogRGlyZWN0aW9uW10ge1xuICBpZiAodGlsZS5raW5kID09PSAnYmxvY2tlZCcpIHJldHVybiBbXTtcbiAgY29uc3QgYmFzZSA9IEJBU0VfUE9SVFNbdGlsZS5zaGFwZV07XG4gIHJldHVybiBiYXNlLm1hcCgoZCkgPT4gcm90YXRlRGlyKGQsIHRpbGUucm90YXRpb24pKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpbGVLZXkoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogc3RyaW5nIHtcbiAgcmV0dXJuIGAke2NvbH0sJHtyb3d9YDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBOZXR3b3JrRXZhbHVhdGlvbiB7XG4gIGNvbm5lY3RlZFRvVGFyZ2V0OiBib29sZWFuO1xuICBzdGFtaW5hU2FmZTogYm9vbGVhbjtcbiAgZGFtYWdlZE9uUm91dGU6IGJvb2xlYW47XG4gIGJlc3RQYXRoOiBUaWxlU3RhdGVbXTsgLy8gZnJvbSBDdXNjbyB0byB0YXJnZXQgaWYgY29ubmVjdGVkIChldmVuIGlmIHN0YW1pbmEtdW5zYWZlKVxuICBzYWZlUGF0aDogVGlsZVN0YXRlW107IC8vIGZyb20gQ3VzY28gdG8gdGFyZ2V0IHdpdGggc3RhbWluYSA+IDBcbiAgZmlyc3RXaW5kZWRUaWxlOiBUaWxlU3RhdGUgfCBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXZhbHVhdGVOZXR3b3JrKFxuICBncmlkOiBNYXA8c3RyaW5nLCBUaWxlU3RhdGU+LFxuICBjb2xzOiBudW1iZXIsXG4gIHJvd3M6IG51bWJlcixcbiAgdGFyZ2V0T3V0cG9zdElkOiBzdHJpbmdcbik6IE5ldHdvcmtFdmFsdWF0aW9uIHtcbiAgbGV0IGN1c2NvOiBUaWxlU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHRhcmdldDogVGlsZVN0YXRlIHwgbnVsbCA9IG51bGw7XG5cbiAgZm9yIChjb25zdCB0IG9mIGdyaWQudmFsdWVzKCkpIHtcbiAgICB0LnBvd2VyZWQgPSBmYWxzZTtcbiAgICB0Lm1pblN0YW1pbmFSZW1haW5pbmcgPSAtMTtcbiAgICBpZiAodC5raW5kID09PSAnY3VzY28nKSBjdXNjbyA9IHQ7XG4gICAgaWYgKHQub3V0cG9zdElkID09PSB0YXJnZXRPdXRwb3N0SWQpIHRhcmdldCA9IHQ7XG4gIH1cblxuICBpZiAoIWN1c2NvIHx8ICF0YXJnZXQpIHtcbiAgICByZXR1cm4ge1xuICAgICAgY29ubmVjdGVkVG9UYXJnZXQ6IGZhbHNlLFxuICAgICAgc3RhbWluYVNhZmU6IGZhbHNlLFxuICAgICAgZGFtYWdlZE9uUm91dGU6IGZhbHNlLFxuICAgICAgYmVzdFBhdGg6IFtdLFxuICAgICAgc2FmZVBhdGg6IFtdLFxuICAgICAgZmlyc3RXaW5kZWRUaWxlOiBudWxsLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBnZXROZWlnaGJvcnMgPSAodGlsZTogVGlsZVN0YXRlLCBhbGxvd0RhbWFnZWQ6IGJvb2xlYW4pOiBUaWxlU3RhdGVbXSA9PiB7XG4gICAgaWYgKCFhbGxvd0RhbWFnZWQgJiYgdGlsZS5kYW1hZ2VkKSByZXR1cm4gW107XG4gICAgY29uc3QgZGlycyA9IGdldE9wZW5EaXJlY3Rpb25zKHRpbGUpO1xuICAgIGNvbnN0IG91dDogVGlsZVN0YXRlW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGQgb2YgZGlycykge1xuICAgICAgY29uc3QgbmMgPSB0aWxlLmNvbCArIERFTFRBW2RdLmRjO1xuICAgICAgY29uc3QgbnIgPSB0aWxlLnJvdyArIERFTFRBW2RdLmRyO1xuICAgICAgaWYgKG5jIDwgMCB8fCBuYyA+PSBjb2xzIHx8IG5yIDwgMCB8fCBuciA+PSByb3dzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG5iID0gZ3JpZC5nZXQodGlsZUtleShuYywgbnIpKTtcbiAgICAgIGlmICghbmIgfHwgbmIua2luZCA9PT0gJ2Jsb2NrZWQnKSBjb250aW51ZTtcbiAgICAgIGlmICghYWxsb3dEYW1hZ2VkICYmIG5iLmRhbWFnZWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKGdldE9wZW5EaXJlY3Rpb25zKG5iKS5pbmNsdWRlcyhPUFBPU0lURVtkXSkpIHtcbiAgICAgICAgb3V0LnB1c2gobmIpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gb3V0O1xuICB9O1xuXG4gIC8vIDEuIEJGUyBmb3IgaW50YWN0IGNvbm5lY3RlZCAocG93ZXJlZCkgdGlsZXMgKyBzaG9ydGVzdCBpbnRhY3QgcGF0aCB0byB0YXJnZXRcbiAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPihbdGlsZUtleShjdXNjby5jb2wsIGN1c2NvLnJvdyldKTtcbiAgY29uc3QgcGFyZW50ID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbiAgY29uc3QgcXVldWU6IFRpbGVTdGF0ZVtdID0gW2N1c2NvXTtcbiAgY3VzY28ucG93ZXJlZCA9IHRydWU7XG5cbiAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICBjb25zdCBjdXIgPSBxdWV1ZS5zaGlmdCgpITtcbiAgICBmb3IgKGNvbnN0IG5iIG9mIGdldE5laWdoYm9ycyhjdXIsIGZhbHNlKSkge1xuICAgICAgY29uc3QgayA9IHRpbGVLZXkobmIuY29sLCBuYi5yb3cpO1xuICAgICAgaWYgKCF2aXNpdGVkLmhhcyhrKSkge1xuICAgICAgICB2aXNpdGVkLmFkZChrKTtcbiAgICAgICAgbmIucG93ZXJlZCA9IHRydWU7XG4gICAgICAgIHBhcmVudC5zZXQoaywgdGlsZUtleShjdXIuY29sLCBjdXIucm93KSk7XG4gICAgICAgIHF1ZXVlLnB1c2gobmIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIENoZWNrIGlmIHRhcmdldCBpcyByZWFjaGFibGUgT05MWSB0aHJvdWdoIGRhbWFnZWQgdGlsZShzKVxuICBsZXQgZGFtYWdlZE9uUm91dGUgPSBmYWxzZTtcbiAgY29uc3QgdGFyZ2V0S2V5ID0gdGlsZUtleSh0YXJnZXQuY29sLCB0YXJnZXQucm93KTtcbiAgaWYgKCF2aXNpdGVkLmhhcyh0YXJnZXRLZXkpKSB7XG4gICAgY29uc3QgdmlzRG1nID0gbmV3IFNldDxzdHJpbmc+KFt0aWxlS2V5KGN1c2NvLmNvbCwgY3VzY28ucm93KV0pO1xuICAgIGNvbnN0IHFEbWc6IFRpbGVTdGF0ZVtdID0gW2N1c2NvXTtcbiAgICB3aGlsZSAocURtZy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBjdXIgPSBxRG1nLnNoaWZ0KCkhO1xuICAgICAgaWYgKGN1ciA9PT0gdGFyZ2V0KSB7XG4gICAgICAgIGRhbWFnZWRPblJvdXRlID0gdHJ1ZTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IG5iIG9mIGdldE5laWdoYm9ycyhjdXIsIHRydWUpKSB7XG4gICAgICAgIGNvbnN0IGsgPSB0aWxlS2V5KG5iLmNvbCwgbmIucm93KTtcbiAgICAgICAgaWYgKCF2aXNEbWcuaGFzKGspKSB7XG4gICAgICAgICAgdmlzRG1nLmFkZChrKTtcbiAgICAgICAgICBxRG1nLnB1c2gobmIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gMi4gTWF4aW1pemUgcmVtYWluaW5nIHN0YW1pbmEgYXJyaXZpbmcgYXQgZWFjaCB0aWxlIChEaWprc3RyYS1saWtlKVxuICAvLyBTdGFtaW5hIHN0YXJ0cyBhdCAxMDAgYXQgQ3VzY287IGVudGVyaW5nIGEgdGlsZSBjb3N0cyBBTFRJVFVERV9TVEFNSU5BX0NPU1RbdGlsZS5hbHRpdHVkZV0uXG4gIC8vIElmIHN0YW1pbmEgPj0gMCB1cG9uIGFycml2YWwsIGFuZCB0aGUgdGlsZSBoYXMgYSBUYW1ibyAob3IgaXMgQ3VzY28pLCBzdGFtaW5hIHJlZmlsbHMgdG8gMTAwIGZvciBkZXBhcnRpbmchXG4gIGNvbnN0IGJlc3RBcnJpdmFsID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbiAgY29uc3QgYmVzdERlcGFydCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gIGNvbnN0IHNhZmVQYXJlbnQgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuXG4gIGNvbnN0IGN1c2NvS2V5ID0gdGlsZUtleShjdXNjby5jb2wsIGN1c2NvLnJvdyk7XG4gIGJlc3RBcnJpdmFsLnNldChjdXNjb0tleSwgMTAwKTtcbiAgYmVzdERlcGFydC5zZXQoY3VzY29LZXksIDEwMCk7XG4gIGN1c2NvLm1pblN0YW1pbmFSZW1haW5pbmcgPSAxMDA7XG5cbiAgLy8gUHJpb3JpdHkgcXVldWUgKHNtYWxsIGdyaWQgPD0gNDIgdGlsZXMsIHNpbXBsZSBhcnJheSBzb3J0IGlzIGluc3RhbnQpXG4gIGNvbnN0IHBxOiBBcnJheTx7IGtleTogc3RyaW5nOyBkZXBhcnRTdGFtaW5hOiBudW1iZXIgfT4gPSBbXG4gICAgeyBrZXk6IGN1c2NvS2V5LCBkZXBhcnRTdGFtaW5hOiAxMDAgfSxcbiAgXTtcblxuICB3aGlsZSAocHEubGVuZ3RoID4gMCkge1xuICAgIHBxLnNvcnQoKGEsIGIpID0+IGIuZGVwYXJ0U3RhbWluYSAtIGEuZGVwYXJ0U3RhbWluYSk7XG4gICAgY29uc3QgeyBrZXksIGRlcGFydFN0YW1pbmEgfSA9IHBxLnNoaWZ0KCkhO1xuICAgIGlmIChkZXBhcnRTdGFtaW5hIDwgKGJlc3REZXBhcnQuZ2V0KGtleSkgPz8gLTEpKSBjb250aW51ZTtcbiAgICBjb25zdCBjdXIgPSBncmlkLmdldChrZXkpITtcblxuICAgIGZvciAoY29uc3QgbmIgb2YgZ2V0TmVpZ2hib3JzKGN1ciwgZmFsc2UpKSB7XG4gICAgICBjb25zdCBuayA9IHRpbGVLZXkobmIuY29sLCBuYi5yb3cpO1xuICAgICAgY29uc3QgY29zdCA9IEFMVElUVURFX1NUQU1JTkFfQ09TVFtuYi5hbHRpdHVkZV07XG4gICAgICBjb25zdCBhcnJpdmFsU3RhbWluYSA9IGRlcGFydFN0YW1pbmEgLSBjb3N0O1xuICAgICAgaWYgKGFycml2YWxTdGFtaW5hIDwgMCkgY29udGludWU7IC8vIFJ1bm5lciB3b3VsZCBiZSB3aW5kZWQgYmVmb3JlIHJlYWNoaW5nIG5iIVxuXG4gICAgICBjb25zdCBwcmV2QXJyaXZhbCA9IGJlc3RBcnJpdmFsLmdldChuaykgPz8gLTE7XG4gICAgICBpZiAoYXJyaXZhbFN0YW1pbmEgPiBwcmV2QXJyaXZhbCkge1xuICAgICAgICBiZXN0QXJyaXZhbC5zZXQobmssIGFycml2YWxTdGFtaW5hKTtcbiAgICAgICAgbmIubWluU3RhbWluYVJlbWFpbmluZyA9IGFycml2YWxTdGFtaW5hO1xuICAgICAgICBzYWZlUGFyZW50LnNldChuaywga2V5KTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbmV4dERlcGFydCA9IG5iLmhhc1RhbWJvIHx8IG5iLmtpbmQgPT09ICdjdXNjbycgPyAxMDAgOiBhcnJpdmFsU3RhbWluYTtcbiAgICAgIGlmIChuZXh0RGVwYXJ0ID4gKGJlc3REZXBhcnQuZ2V0KG5rKSA/PyAtMSkpIHtcbiAgICAgICAgYmVzdERlcGFydC5zZXQobmssIG5leHREZXBhcnQpO1xuICAgICAgICBwcS5wdXNoKHsga2V5OiBuaywgZGVwYXJ0U3RhbWluYTogbmV4dERlcGFydCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCByZWNvbnN0cnVjdCA9IChwTWFwOiBNYXA8c3RyaW5nLCBzdHJpbmc+KTogVGlsZVN0YXRlW10gPT4ge1xuICAgIGlmICghcE1hcC5oYXModGFyZ2V0S2V5KSkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IHBhdGg6IFRpbGVTdGF0ZVtdID0gW107XG4gICAgbGV0IGN1cktleTogc3RyaW5nIHwgdW5kZWZpbmVkID0gdGFyZ2V0S2V5O1xuICAgIHdoaWxlIChjdXJLZXkpIHtcbiAgICAgIGNvbnN0IHQgPSBncmlkLmdldChjdXJLZXkpO1xuICAgICAgaWYgKHQpIHBhdGgudW5zaGlmdCh0KTtcbiAgICAgIGlmIChjdXJLZXkgPT09IGN1c2NvS2V5KSBicmVhaztcbiAgICAgIGN1cktleSA9IHBNYXAuZ2V0KGN1cktleSk7XG4gICAgfVxuICAgIHJldHVybiBwYXRoO1xuICB9O1xuXG4gIGNvbnN0IGNvbm5lY3RlZFRvVGFyZ2V0ID0gdmlzaXRlZC5oYXModGFyZ2V0S2V5KTtcbiAgY29uc3QgYmVzdFBhdGggPSBjb25uZWN0ZWRUb1RhcmdldCA/IHJlY29uc3RydWN0KHBhcmVudCkgOiBbXTtcbiAgY29uc3Qgc2FmZVBhdGggPSBiZXN0QXJyaXZhbC5oYXModGFyZ2V0S2V5KSA/IHJlY29uc3RydWN0KHNhZmVQYXJlbnQpIDogW107XG4gIGNvbnN0IHN0YW1pbmFTYWZlID0gc2FmZVBhdGgubGVuZ3RoID4gMDtcblxuICAvLyBJZiBjb25uZWN0ZWQgYnV0IG5vdCBzdGFtaW5hLXNhZmUsIGxvY2F0ZSB0aGUgZmlyc3QgdGlsZSBvbiBiZXN0UGF0aCB3aGVyZSBydW5uZXIgcnVucyBvdXQgb2Ygc3RhbWluYVxuICBsZXQgZmlyc3RXaW5kZWRUaWxlOiBUaWxlU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgaWYgKGNvbm5lY3RlZFRvVGFyZ2V0ICYmICFzdGFtaW5hU2FmZSAmJiBiZXN0UGF0aC5sZW5ndGggPiAxKSB7XG4gICAgbGV0IHN0YW1pbmEgPSAxMDA7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBiZXN0UGF0aC5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3Qgc3RlcCA9IGJlc3RQYXRoW2ldO1xuICAgICAgc3RhbWluYSAtPSBBTFRJVFVERV9TVEFNSU5BX0NPU1Rbc3RlcC5hbHRpdHVkZV07XG4gICAgICBpZiAoc3RhbWluYSA8IDApIHtcbiAgICAgICAgZmlyc3RXaW5kZWRUaWxlID0gc3RlcDtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBpZiAoc3RlcC5oYXNUYW1ibykgc3RhbWluYSA9IDEwMDtcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGNvbm5lY3RlZFRvVGFyZ2V0LFxuICAgIHN0YW1pbmFTYWZlLFxuICAgIGRhbWFnZWRPblJvdXRlLFxuICAgIGJlc3RQYXRoLFxuICAgIHNhZmVQYXRoLFxuICAgIGZpcnN0V2luZGVkVGlsZSxcbiAgfTtcbn1cblxuLyoqXG4gKiBGaW5kIHRoZSBuZWFyZXN0IFRhbWJvIG9yIEN1c2NvIGh1YiB0byBhIGRhbWFnZWQgdGlsZSBzbyBidWlsZGVycyBjYW4gaHVycnkgZnJvbSB0aGVyZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZpbmROZWFyZXN0UmVwYWlyT3JpZ2luKFxuICBncmlkOiBNYXA8c3RyaW5nLCBUaWxlU3RhdGU+LFxuICB0YXJnZXQ6IFRpbGVTdGF0ZVxuKTogeyBvcmlnaW46IFRpbGVTdGF0ZTsgZGlzdFRpbGVzOiBudW1iZXIgfSB8IG51bGwge1xuICBsZXQgYmVzdDogVGlsZVN0YXRlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuXG4gIGZvciAoY29uc3QgdCBvZiBncmlkLnZhbHVlcygpKSB7XG4gICAgaWYgKHQuaGFzVGFtYm8gfHwgdC5raW5kID09PSAnY3VzY28nKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5hYnModC5jb2wgLSB0YXJnZXQuY29sKSArIE1hdGguYWJzKHQucm93IC0gdGFyZ2V0LnJvdyk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgYmVzdCA9IHQ7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGJlc3QgPyB7IG9yaWdpbjogYmVzdCwgZGlzdFRpbGVzOiBiZXN0RGlzdCB9IDogbnVsbDtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgU2F2ZURhdGEgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ2NoYXNxdWlfcmVsYXlfc2F2ZV92MSc7XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICB1bmxvY2tlZFJlZ2lvbkluZGV4OiAwLFxuICByZWdpb25TdGFyczoge30sXG4gIGNvbGxlY3RlZEtub3RzOiBbXSxcbiAgc2VlbkNvbmNlcHRzOiBbXSxcbiAgdHV0b3JpYWxDb21wbGV0ZWQ6IGZhbHNlLFxuICB0b3RhbERlbGl2ZXJpZXM6IDAsXG59O1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaHlkcmF0ZVNhdmUoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlRGF0YT4+KFNBVkVfS0VZLCBERUZBVUxUX1NBVkUpO1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKTtcbiAgfVxuICByZXR1cm4ge1xuICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgdW5sb2NrZWRSZWdpb25JbmRleDogTnVtYmVyLmlzRmluaXRlKHJhdy51bmxvY2tlZFJlZ2lvbkluZGV4KVxuICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigyLCBOdW1iZXIocmF3LnVubG9ja2VkUmVnaW9uSW5kZXgpKSlcbiAgICAgIDogMCxcbiAgICByZWdpb25TdGFyczpcbiAgICAgIHJhdy5yZWdpb25TdGFycyAmJiB0eXBlb2YgcmF3LnJlZ2lvblN0YXJzID09PSAnb2JqZWN0J1xuICAgICAgICA/IHsgLi4ucmF3LnJlZ2lvblN0YXJzIH1cbiAgICAgICAgOiB7fSxcbiAgICBjb2xsZWN0ZWRLbm90czogQXJyYXkuaXNBcnJheShyYXcuY29sbGVjdGVkS25vdHMpXG4gICAgICA/IFsuLi5yYXcuY29sbGVjdGVkS25vdHNdXG4gICAgICA6IFtdLFxuICAgIHNlZW5Db25jZXB0czogQXJyYXkuaXNBcnJheShyYXcuc2VlbkNvbmNlcHRzKVxuICAgICAgPyBbLi4ucmF3LnNlZW5Db25jZXB0c11cbiAgICAgIDogW10sXG4gICAgdHV0b3JpYWxDb21wbGV0ZWQ6IEJvb2xlYW4ocmF3LnR1dG9yaWFsQ29tcGxldGVkKSxcbiAgICB0b3RhbERlbGl2ZXJpZXM6IE51bWJlci5pc0Zpbml0ZShyYXcudG90YWxEZWxpdmVyaWVzKVxuICAgICAgPyBOdW1iZXIocmF3LnRvdGFsRGVsaXZlcmllcylcbiAgICAgIDogMCxcbiAgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RTYXZlKGRhdGE6IFNhdmVEYXRhKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKFNBVkVfS0VZLCBkYXRhKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gUGxhdGZvcm0gZmFsbGJhY2sgaGFuZGxlcyBzaWxlbnRseVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQXV0b1NhdmUoZ2V0U25hcHNob3Q6ICgpID0+IFNhdmVEYXRhKTogKCkgPT4gdm9pZCB7XG4gIHJldHVybiByZWdpc3RlckF1dG9TYXZlKCgpID0+ICh7IFtTQVZFX0tFWV06IGdldFNuYXBzaG90KCkgfSksIHtcbiAgICBpbnRlcnZhbE1zOiAxMjAwMCxcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudFRvdGFsU3RhcnMoZGF0YTogU2F2ZURhdGEpOiBudW1iZXIge1xuICByZXR1cm4gT2JqZWN0LnZhbHVlcyhkYXRhLnJlZ2lvblN0YXJzKS5yZWR1Y2UoXG4gICAgKHN1bSwgcykgPT4gc3VtICsgKE51bWJlci5pc0Zpbml0ZShzKSA/IHMgOiAwKSxcbiAgICAwXG4gICk7XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9hbmRlYW5fYmdtLm1wMycsXG4gIHJvdGF0ZTogJ2Fzc2V0cy9hdWRpby9zZnhfcm90YXRlLndhdicsXG4gIGNvbm5lY3Q6ICdhc3NldHMvYXVkaW8vc2Z4X2Nvbm5lY3Qud2F2JyxcbiAgdGFtYm86ICdhc3NldHMvYXVkaW8vc2Z4X3RhbWJvLndhdicsXG4gIGhhbmRvZmY6ICdhc3NldHMvYXVkaW8vc2Z4X2hhbmRvZmYud2F2JyxcbiAgcmVwYWlyOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZXBhaXIud2F2JyxcbiAgc3Rvcm06ICdhc3NldHMvYXVkaW8vc2Z4X3N0b3JtLndhdicsXG4gIGNoZWVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGVlci53YXYnLFxuICB1aTogJ2Fzc2V0cy9hdWRpby9zZnhfdWkud2F2JyxcbiAgZmFpbDogJ2Fzc2V0cy9hdWRpby9zZnhfZmFpbC53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdjaGFzcXVpX211dGVfdjEnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXRBbmRVbmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tZ3IubG9hZChUUkFDS1MpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDUwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleToga2V5b2YgdHlwZW9mIFRSQUNLUywgdm9sdW1lID0gMC43NSwgaml0dGVyID0gMC4wNCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlciB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgR0xPU1NBUlksIEtISVBVX0tOT1RTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHsgUkVHSU9OUyB9IGZyb20gJy4uL2RhdGEvcmVnaW9ucyc7XG5pbXBvcnQgeyBjb3VudFRvdGFsU3RhcnMgfSBmcm9tICcuLi9zeXN0ZW1zL3N0b3JhZ2UnO1xuaW1wb3J0IHsgQ29uY2VwdFBvcHVwLCBEaXNwYXRjaERlZiwgUmVnaW9uRGVmLCBTYXZlRGF0YSwgVG9vbE1vZGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSHVkQ2FsbGJhY2tzIHtcbiAgb25TdGFydEdhbWU6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0VG9vbDogKG1vZGU6IFRvb2xNb2RlKSA9PiB2b2lkO1xuICBvblNlbmRSdW5uZXI6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0UmVnaW9uOiAocmVnaW9uSW5kZXg6IG51bWJlcikgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuICBvbk1vZGFsQ2xvc2VkOiAoKSA9PiB2b2lkO1xuICBvblVpQ2xpY2s6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lSHVkIHtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRpdGxlR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLWdsb3NzYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgdWlMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpITtcblxuICBwcml2YXRlIGh1ZFJlZ2lvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmVnaW9uJykhO1xuICBwcml2YXRlIGh1ZFN1cHBsaWVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdXBwbGllcycpITtcbiAgcHJpdmF0ZSBodWRTdGFycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhcnMnKSE7XG5cbiAgcHJpdmF0ZSBkaXNwYXRjaEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC1iYXInKSE7XG4gIHByaXZhdGUgZGlzcGF0Y2hUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC10aXRsZScpITtcbiAgcHJpdmF0ZSBkaXNwYXRjaE1ldGEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtbWV0YScpITtcbiAgcHJpdmF0ZSBkaXNwYXRjaEZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtdGltZXItZmlsbCcpITtcblxuICBwcml2YXRlIGNvYWNoQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvYWNoLWJhbm5lcicpITtcbiAgcHJpdmF0ZSByb3V0ZURvdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyb3V0ZS1kb3QnKSE7XG4gIHByaXZhdGUgcm91dGVUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JvdXRlLXRleHQnKSE7XG5cbiAgcHJpdmF0ZSBidG5Sb3RhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvb2wtcm90YXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVGFtYm8gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvb2wtdGFtYm8nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TZW5kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zZW5kLXJ1bm5lcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlZ2lvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlZ2lvbnMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBtb2RhbEJhY2tkcm9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJhY2tkcm9wJykhO1xuICBwcml2YXRlIG1vZGFsQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1jYXJkJykhO1xuXG4gIHByaXZhdGUgY2I6IEh1ZENhbGxiYWNrcztcbiAgcHJpdmF0ZSBnZXRTYXZlOiAoKSA9PiBTYXZlRGF0YTtcbiAgcHJpdmF0ZSBtb2RhbE9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBtb2RhbERpc21pc3NDYWxsYmFjazogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoY2I6IEh1ZENhbGxiYWNrcywgZ2V0U2F2ZTogKCkgPT4gU2F2ZURhdGEpIHtcbiAgICB0aGlzLmNiID0gY2I7XG4gICAgdGhpcy5nZXRTYXZlID0gZ2V0U2F2ZTtcblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uU3RhcnRHYW1lKCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5UaXRsZUdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5TW9kYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0blJvdGF0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uU2VsZWN0VG9vbCgncm90YXRlJyk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5UYW1iby5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uU2VsZWN0VG9vbCgndGFtYm8nKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0blNlbmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uU2VuZFJ1bm5lcigpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuUmVnaW9ucy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLm9wZW5SZWdpb25Nb2RhbCgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuR2xvc3NhcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnlNb2RhbCgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYi5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2V0TXV0ZWRWaXN1YWwobXV0ZWQpO1xuICAgIH0pO1xuICB9XG5cbiAgbWFya1NjZW5lUmVhZHkoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIHRoaXMuYnRuU3RhcnQudGV4dENvbnRlbnQgPSAnU3RhcnQgUmVsYXknO1xuICB9XG5cbiAgc2hvd1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHNob3dQbGF5aW5nKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIGlzTW9kYWxPcGVuKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1vZGFsT3BlbjtcbiAgfVxuXG4gIHNldE11dGVkVmlzdWFsKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHUyNjZBIE9mZicgOiAnXHUyNjZBIE9uJztcbiAgfVxuXG4gIHVwZGF0ZVRvcFN0YXRzKHJlZ2lvbjogUmVnaW9uRGVmLCBzdXBwbGllczogbnVtYmVyLCBzYXZlOiBTYXZlRGF0YSk6IHZvaWQge1xuICAgIHRoaXMuaHVkUmVnaW9uLnRleHRDb250ZW50ID0gcmVnaW9uLm5hbWU7XG4gICAgdGhpcy5odWRTdXBwbGllcy50ZXh0Q29udGVudCA9IGAke3N1cHBsaWVzfWA7XG4gICAgdGhpcy5odWRTdGFycy50ZXh0Q29udGVudCA9IGBcdTI2MDUgJHtjb3VudFRvdGFsU3RhcnMoc2F2ZSl9YDtcbiAgICB0aGlzLmJ0blRhbWJvLnRleHRDb250ZW50ID0gYFx1MjZGQSBQbGFjZSBUYW1ibyAoJHtzdXBwbGllc30pYDtcbiAgfVxuXG4gIHVwZGF0ZVRvb2xNb2RlKG1vZGU6IFRvb2xNb2RlLCBzdXBwbGllczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5idG5Sb3RhdGUuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIG1vZGUgPT09ICdyb3RhdGUnKTtcbiAgICB0aGlzLmJ0blRhbWJvLmNsYXNzTGlzdC50b2dnbGUoJ2J0bi1hY3RpdmUnLCBtb2RlID09PSAndGFtYm8nKTtcbiAgICB0aGlzLmJ0blRhbWJvLmRpc2FibGVkID0gc3VwcGxpZXMgPD0gMCAmJiBtb2RlICE9PSAndGFtYm8nO1xuICB9XG5cbiAgdXBkYXRlRGlzcGF0Y2goXG4gICAgZGlzcGF0Y2g6IERpc3BhdGNoRGVmLFxuICAgIHJlbWFpbmluZ1NlYzogbnVtYmVyLFxuICAgIGluZGV4OiBudW1iZXIsXG4gICAgdG90YWw6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBwY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChyZW1haW5pbmdTZWMgLyBkaXNwYXRjaC50aW1lTGltaXRTZWMpICogMTAwKSk7XG4gICAgdGhpcy5kaXNwYXRjaFRpdGxlLnRleHRDb250ZW50ID0gYCR7ZGlzcGF0Y2gua2hpcHVOYW1lfSBcdTIxOTIgJHtkaXNwYXRjaC50YXJnZXROYW1lfSAoJHtpbmRleCArIDF9LyR7dG90YWx9KWA7XG4gICAgdGhpcy5kaXNwYXRjaE1ldGEudGV4dENvbnRlbnQgPSBgJHtkaXNwYXRjaC5raGlwdVR5cGV9IFx1MjAyMiAke01hdGguY2VpbChyZW1haW5pbmdTZWMpfXMgbGVmdGA7XG4gICAgdGhpcy5kaXNwYXRjaEZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgY29uc3QgaXNVcmdlbnQgPSByZW1haW5pbmdTZWMgPD0gMjI7XG4gICAgdGhpcy5kaXNwYXRjaEZpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnbG93JywgaXNVcmdlbnQpO1xuICAgIHRoaXMuZGlzcGF0Y2hCYXIuY2xhc3NMaXN0LnRvZ2dsZSgndXJnZW50JywgaXNVcmdlbnQpO1xuICB9XG5cbiAgdXBkYXRlUm91dGVTdGF0dXMoXG4gICAga2luZDogJ2lkbGUnIHwgJ29rJyB8ICd3YXJuJyB8ICdiYWQnLFxuICAgIG1lc3NhZ2U6IHN0cmluZyxcbiAgICBjYW5TZW5kOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIHRoaXMucm91dGVEb3QuY2xhc3NOYW1lID0gJ3N0YXR1cy1kb3QnO1xuICAgIGlmIChraW5kICE9PSAnaWRsZScpIHRoaXMucm91dGVEb3QuY2xhc3NMaXN0LmFkZChraW5kKTtcbiAgICB0aGlzLnJvdXRlVGV4dC50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgdGhpcy5idG5TZW5kLmRpc2FibGVkID0gIWNhblNlbmQ7XG4gIH1cblxuICBzZXRDb2FjaE1lc3NhZ2UoaHRtbDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICghaHRtbCkge1xuICAgICAgdGhpcy5jb2FjaEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY29hY2hCYW5uZXIuaW5uZXJIVE1MID0gJyc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29hY2hCYW5uZXIuaW5uZXJIVE1MID0gaHRtbDtcbiAgICAgIHRoaXMuY29hY2hCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBodWRXYXNWaXNpYmxlQmVmb3JlTW9kYWwgPSBmYWxzZTtcblxuICBwcml2YXRlIHNob3dNb2RhbEJhY2tkcm9wKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkV2FzVmlzaWJsZUJlZm9yZU1vZGFsID0gIXRoaXMudWlMYXllci5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLmh1ZFdhc1Zpc2libGVCZWZvcmVNb2RhbCkge1xuICAgICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBvcGVuQ29uY2VwdE1vZGFsKGNvbmNlcHQ6IENvbmNlcHRQb3B1cCwgb25DbG9zZT86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsT3BlbiA9IHRydWU7XG4gICAgdGhpcy5tb2RhbERpc21pc3NDYWxsYmFjayA9IG9uQ2xvc2UgPz8gbnVsbDtcbiAgICB0aGlzLm1vZGFsQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtdGFnXCI+JHtjb25jZXB0LnRhZ308L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtjb25jZXB0LnRpdGxlfTwvaDI+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke2NvbmNlcHQuYm9keX08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FsbG91dFwiPlxuICAgICAgICA8c3Ryb25nPiR7Y29uY2VwdC5yZWFsV29ybGRUaXRsZX06PC9zdHJvbmc+ICR7Y29uY2VwdC5yZWFsV29ybGRCb2R5fVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgIDxidXR0b24gaWQ9XCJtb2RhbC1vay1idG5cIiBjbGFzcz1cImJ0biBidG4tZ29sZFwiPiR7Y29uY2VwdC5idXR0b25MYWJlbCA/PyAnQ29udGludWUnfTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLnNob3dNb2RhbEJhY2tkcm9wKCk7XG4gICAgY29uc3Qgb2tCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtb2stYnRuJykhO1xuICAgIG9rQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICB9XG5cbiAgb3BlbkRlbGl2ZXJ5UmV3YXJkTW9kYWwoXG4gICAga2hpcHVOYW1lOiBzdHJpbmcsXG4gICAgdGFyZ2V0TmFtZTogc3RyaW5nLFxuICAgIGtub3ROYW1lOiBzdHJpbmcsXG4gICAga25vdE1lYW5pbmc6IHN0cmluZyxcbiAgICBpc1JlZ2lvbkNvbXBsZXRlOiBib29sZWFuLFxuICAgIHN0YXJzRWFybmVkOiBudW1iZXIsXG4gICAgcmVhbFdvcmxkTGVzc29uOiBzdHJpbmcsXG4gICAgaGFzTmV4dFJlZ2lvbjogYm9vbGVhbixcbiAgICBvbkNvbnRpbnVlOiAoKSA9PiB2b2lkLFxuICAgIG9uTmV4dFJlZ2lvbj86ICgpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbE9wZW4gPSB0cnVlO1xuICAgIHRoaXMubW9kYWxEaXNtaXNzQ2FsbGJhY2sgPSBudWxsO1xuICAgIGNvbnN0IHN0YXJUZXh0ID0gJ1x1MjYwNScucmVwZWF0KHN0YXJzRWFybmVkKSArICdcdTI2MDYnLnJlcGVhdCgzIC0gc3RhcnNFYXJuZWQpO1xuICAgIGlmIChpc1JlZ2lvbkNvbXBsZXRlKSB7XG4gICAgICB0aGlzLm1vZGFsQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC10YWdcIj5SZWdpb24gQ29tcGxldGUgXHUyMDIyICR7c3RhclRleHR9PC9kaXY+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+Um95YWwgUm9hZCBVbml0ZWQhPC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+XG4gICAgICAgICAgWW91ciBDaGFzcXVpIGRlbGl2ZXJlZCB0aGUgPHN0cm9uZz4ke2toaXB1TmFtZX08L3N0cm9uZz4gdG8gPHN0cm9uZz4ke3RhcmdldE5hbWV9PC9zdHJvbmc+XG4gICAgICAgICAgYW5kIGVhcm5lZCB0aGUgY29sbGVjdGlibGUgPHN0cm9uZz4ke2tub3ROYW1lfTwvc3Ryb25nPiFcbiAgICAgICAgPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FsbG91dFwiPlxuICAgICAgICAgIDxzdHJvbmc+UmVhbC1Xb3JsZCBFbmdpbmVlcmluZyBMZXNzb246PC9zdHJvbmc+ICR7cmVhbFdvcmxkTGVzc29ufVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtb2RhbC1yZXBsYXktYnRuXCIgY2xhc3M9XCJidG4gYnRuLWluZGlnb1wiPlJlcGxheSBSZWdpb248L2J1dHRvbj5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgaGFzTmV4dFJlZ2lvblxuICAgICAgICAgICAgICA/ICc8YnV0dG9uIGlkPVwibW9kYWwtbmV4dC1idG5cIiBjbGFzcz1cImJ0biBidG4tZ29sZFwiPk5leHQgVGV4dGlsZSBSZWdpb24gXHUyMTkyPC9idXR0b24+J1xuICAgICAgICAgICAgICA6ICc8YnV0dG9uIGlkPVwibW9kYWwtbWFwLWJ0blwiIGNsYXNzPVwiYnRuIGJ0bi1nb2xkXCI+VmlldyBSZWdpb25zIE1hcDwvYnV0dG9uPidcbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuc2hvd01vZGFsQmFja2Ryb3AoKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1yZXBsYXktYnRuJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoZmFsc2UpO1xuICAgICAgICBvbkNvbnRpbnVlKCk7XG4gICAgICB9KTtcbiAgICAgIGNvbnN0IG5leHRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtbmV4dC1idG4nKTtcbiAgICAgIGlmIChuZXh0QnRuICYmIG9uTmV4dFJlZ2lvbikge1xuICAgICAgICBuZXh0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICAgICAgdGhpcy5jbG9zZU1vZGFsKGZhbHNlKTtcbiAgICAgICAgICBvbk5leHRSZWdpb24oKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICBjb25zdCBtYXBCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtbWFwLWJ0bicpO1xuICAgICAgaWYgKG1hcEJ0bikge1xuICAgICAgICBtYXBCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgICAgICB0aGlzLmNsb3NlTW9kYWwoZmFsc2UpO1xuICAgICAgICAgIHRoaXMub3BlblJlZ2lvbk1vZGFsKCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vZGFsQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC10YWdcIj5EaXNwYXRjaCBEZWxpdmVyZWQhPC9kaXY+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtraGlwdU5hbWV9IFJlYWNoZWQgJHt0YXJnZXROYW1lfSE8L2gyPlxuICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj5cbiAgICAgICAgICBUaGUgQ2hhc3F1aSBydW5uZXJzIGNvbXBsZXRlZCB0aGUgcmVsYXkhIFlvdSBlYXJuZWQgYSBuZXcgS2hpcHUgS25vdCBNYXJrZXI6XG4gICAgICAgICAgPHN0cm9uZz4ke2tub3ROYW1lfTwvc3Ryb25nPiBcdTIwMTQgPGVtPiR7a25vdE1lYW5pbmd9PC9lbT5cbiAgICAgICAgPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FsbG91dFwiPlxuICAgICAgICAgIDxzdHJvbmc+KzEgVGFtYm8gU3VwcGx5PC9zdHJvbmc+IGF3YXJkZWQgZm9yIHlvdXIgc3dpZnQgcmVsYXkhXG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm1vZGFsLW5leHQtZGlzcGF0Y2hcIiBjbGFzcz1cImJ0biBidG4tZ29sZFwiPk5leHQgRGlzcGF0Y2ggXHUyMTkyPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuc2hvd01vZGFsQmFja2Ryb3AoKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1uZXh0LWRpc3BhdGNoJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoZmFsc2UpO1xuICAgICAgICBvbkNvbnRpbnVlKCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBvcGVuUmVnaW9uTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3Qgc2F2ZSA9IHRoaXMuZ2V0U2F2ZSgpO1xuICAgIGNvbnN0IHRvdGFsU3RhcnMgPSBjb3VudFRvdGFsU3RhcnMoc2F2ZSk7XG4gICAgdGhpcy5tb2RhbE9wZW4gPSB0cnVlO1xuICAgIHRoaXMubW9kYWxEaXNtaXNzQ2FsbGJhY2sgPSBudWxsO1xuXG4gICAgY29uc3QgaXRlbXNIdG1sID0gUkVHSU9OUy5tYXAoKHJlZykgPT4ge1xuICAgICAgY29uc3QgdW5sb2NrZWQgPSByZWcuaW5kZXggPD0gc2F2ZS51bmxvY2tlZFJlZ2lvbkluZGV4IHx8IHRvdGFsU3RhcnMgPj0gcmVnLnVubG9ja1N0YXJzUmVxdWlyZWQ7XG4gICAgICBjb25zdCBzdGFycyA9IHNhdmUucmVnaW9uU3RhcnNbcmVnLmlkXSA/PyAwO1xuICAgICAgY29uc3Qgc3RhclN0ciA9ICdcdTI2MDUnLnJlcGVhdChzdGFycykgKyAnXHUyNjA2Jy5yZXBlYXQoMyAtIHN0YXJzKTtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZWdpb24taXRlbSAke3VubG9ja2VkID8gJycgOiAnbG9ja2VkJ31cIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGg0PiR7cmVnLm5hbWV9IDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjE0cHg7Y29sb3I6I2Y2Yzk1M1wiPiR7c3RhclN0cn08L3NwYW4+PC9oND5cbiAgICAgICAgICAgIDxwPiR7cmVnLnN1YnRpdGxlfTwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgdW5sb2NrZWRcbiAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ29sZCByZWdpb24tcGxheS1idG5cIiBkYXRhLWlkeD1cIiR7cmVnLmluZGV4fVwiPlBsYXk8L2J1dHRvbj5gXG4gICAgICAgICAgICAgIDogYDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEyLjVweDtjb2xvcjojY2JkNWUxXCI+TmVlZCBcdTI2MDUgJHtyZWcudW5sb2NrU3RhcnNSZXF1aXJlZH08L3NwYW4+YFxuICAgICAgICAgIH1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgdGhpcy5tb2RhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXRhZ1wiPldvdmVuIFRleHRpbGUgRW1waXJlIE1hcCBcdTIwMjIgXHUyNjA1ICR7dG90YWxTdGFyc30gVG90YWw8L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+Q2hvb3NlIGEgUWhhcGFxIFx1MDBEMWFuIFJlZ2lvbjwvaDI+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVnaW9uLWdyaWRcIj4ke2l0ZW1zSHRtbH08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cIm1vZGFsLWNsb3NlLWJ0blwiIGNsYXNzPVwiYnRuIGJ0bi1pbmRpZ29cIj5DbG9zZTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLnNob3dNb2RhbEJhY2tkcm9wKCk7XG5cbiAgICB0aGlzLm1vZGFsQ2FyZC5xdWVyeVNlbGVjdG9yQWxsKCcucmVnaW9uLXBsYXktYnRuJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIoKGVsIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LmlkeCk7XG4gICAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICAgIHRoaXMuY2xvc2VNb2RhbChmYWxzZSk7XG4gICAgICAgIHRoaXMuY2Iub25TZWxlY3RSZWdpb24oaWR4KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWNsb3NlLWJ0bicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICB9KTtcbiAgfVxuXG4gIG9wZW5HbG9zc2FyeU1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHNhdmUgPSB0aGlzLmdldFNhdmUoKTtcbiAgICB0aGlzLm1vZGFsT3BlbiA9IHRydWU7XG4gICAgdGhpcy5tb2RhbERpc21pc3NDYWxsYmFjayA9IG51bGw7XG5cbiAgICBjb25zdCBrbm90c0h0bWwgPSBLSElQVV9LTk9UUy5tYXAoKGspID0+IHtcbiAgICAgIGNvbnN0IGVhcm5lZCA9IHNhdmUuY29sbGVjdGVkS25vdHMuaW5jbHVkZXMoay5pZCk7XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwia2hpcHUtY2hpcCAke2Vhcm5lZCA/ICcnIDogJ3VuZWFybmVkJ31cIj5cbiAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2toaXB1X2tub3QucG5nXCIgYWx0PVwiJHtrLm5hbWV9XCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia2hpcHUtY2hpcC1uYW1lXCI+JHtlYXJuZWQgPyBrLm5hbWUgOiAnTG9ja2VkIEtub3QnfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJraGlwdS1jaGlwLWRlc2NcIj4ke2Vhcm5lZCA/IGsubWVhbmluZyA6IGBEZWxpdmVyIGluICR7ay5yZWdpb25OYW1lfWB9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIGNvbnN0IGdsb3NzYXJ5SHRtbCA9IEdMT1NTQVJZLm1hcChcbiAgICAgIChnKSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktZW50cnlcIj5cbiAgICAgICAgPHN0cm9uZz4ke2cudGVybX08L3N0cm9uZz4gPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtjb2xvcjojYzhiZmE4XCI+KCR7Zy5wcm9udW5jaWF0aW9ufSk8L3NwYW4+XG4gICAgICAgIDxwPiR7Zy5kZWZpbml0aW9ufTwvcD5cbiAgICAgIDwvZGl2PlxuICAgIGBcbiAgICApLmpvaW4oJycpO1xuXG4gICAgdGhpcy5tb2RhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXRhZ1wiPkNvbGxlY3RpYmxlIEtoaXB1IEtub3RzICgke3NhdmUuY29sbGVjdGVkS25vdHMubGVuZ3RofS8ke0tISVBVX0tOT1RTLmxlbmd0aH0pPC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPktoaXB1IEFyY2hpdmUgJmFtcDsgR2xvc3Nhcnk8L2gyPlxuICAgICAgPGRpdiBjbGFzcz1cImtoaXB1LWdyaWRcIj4ke2tub3RzSHRtbH08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC10YWdcIiBzdHlsZT1cIm1hcmdpbi10b3A6OHB4XCI+UGxhaW4tTGFuZ3VhZ2UgR3VpZGU8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJyZWdpb24tZ3JpZFwiPiR7Z2xvc3NhcnlIdG1sfTwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICA8YnV0dG9uIGlkPVwibW9kYWwtY2xvc2UtYnRuXCIgY2xhc3M9XCJidG4gYnRuLWdvbGRcIj5DbG9zZTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLnNob3dNb2RhbEJhY2tkcm9wKCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWNsb3NlLWJ0bicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICB9KTtcbiAgfVxuXG4gIGNsb3NlTW9kYWwodHJpZ2dlckNhbGxiYWNrID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy5odWRXYXNWaXNpYmxlQmVmb3JlTW9kYWwpIHtcbiAgICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkV2FzVmlzaWJsZUJlZm9yZU1vZGFsID0gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMubW9kYWxPcGVuID0gZmFsc2U7XG4gICAgY29uc3QgY2IgPSB0aGlzLm1vZGFsRGlzbWlzc0NhbGxiYWNrO1xuICAgIHRoaXMubW9kYWxEaXNtaXNzQ2FsbGJhY2sgPSBudWxsO1xuICAgIGlmICh0cmlnZ2VyQ2FsbGJhY2spIHtcbiAgICAgIGlmIChjYikgY2IoKTtcbiAgICAgIHRoaXMuY2Iub25Nb2RhbENsb3NlZCgpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUNBbkIsc0JBQW1COzs7QUNFWixNQUFNLHdCQUF3QjtBQUFBLElBQ25DLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLE1BQU07QUFBQSxFQUNSO0FBUU8sTUFBTSxXQUF5QztBQUFBLElBQ3BELGNBQWM7QUFBQSxNQUNaLElBQUk7QUFBQSxNQUNKLEtBQUs7QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQSxnQkFBZ0I7QUFBQSxNQUNkLElBQUk7QUFBQSxNQUNKLEtBQUs7QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQSxnQkFBZ0I7QUFBQSxNQUNkLElBQUk7QUFBQSxNQUNKLEtBQUs7QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQSxlQUFlO0FBQUEsTUFDYixJQUFJO0FBQUEsTUFDSixLQUFLO0FBQUEsTUFDTCxPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixnQkFBZ0I7QUFBQSxNQUNoQixlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0Esb0JBQW9CO0FBQUEsTUFDbEIsSUFBSTtBQUFBLE1BQ0osS0FBSztBQUFBLE1BQ0wsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sZ0JBQWdCO0FBQUEsTUFDaEIsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxFQUNGO0FBRU8sTUFBTSxjQUE4QjtBQUFBLElBQ3pDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsTUFDVCxVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxNQUNULFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLE1BQ1QsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsTUFDVCxVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxNQUNULFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLE1BQ1QsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsTUFDVCxVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxNQUNULFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLE1BQ1QsVUFBVTtBQUFBLElBQ1o7QUFBQSxFQUNGO0FBRU8sTUFBTSxXQUE0QjtBQUFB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
