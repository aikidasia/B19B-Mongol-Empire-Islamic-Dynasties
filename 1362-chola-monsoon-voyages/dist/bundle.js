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

  // ../tmp/pf-build-phaser-shim-913B5y/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-913B5y/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/VoyageScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/bayOfBengal.ts
  var WORLD_W = 2e3;
  var WORLD_H = 1280;
  var LANDMASSES = [
    // South India & Coromandel Coast (West)
    {
      id: "coromandel",
      name: "COROMANDEL COAST",
      labelPos: { x: 175, y: 690 },
      points: [
        { x: 0, y: 0 },
        { x: 470, y: 0 },
        { x: 430, y: 185 },
        { x: 380, y: 370 },
        { x: 350, y: 550 },
        { x: 345, y: 740 },
        { x: 325, y: 890 },
        { x: 255, y: 1030 },
        { x: 180, y: 1120 },
        { x: 0, y: 1140 }
      ]
    },
    // Sri Lanka / Ilam (Southwest)
    {
      id: "sri_lanka",
      name: "ILAM",
      labelPos: { x: 412, y: 1075 },
      points: [
        { x: 385, y: 975 },
        { x: 435, y: 995 },
        { x: 465, y: 1065 },
        { x: 448, y: 1155 },
        { x: 392, y: 1175 },
        { x: 355, y: 1110 },
        { x: 360, y: 1025 }
      ]
    },
    // Northern Bay / Bengal & Arakan Coast (North)
    {
      id: "arakan",
      name: "ARAKAN & IRRAWADDY",
      labelPos: { x: 1160, y: 110 },
      points: [
        { x: 470, y: 0 },
        { x: 2e3, y: 0 },
        { x: 2e3, y: 240 },
        { x: 1620, y: 250 },
        { x: 1470, y: 210 },
        { x: 1320, y: 245 },
        { x: 1140, y: 205 },
        { x: 960, y: 180 },
        { x: 760, y: 145 },
        { x: 560, y: 120 }
      ]
    },
    // Malay Peninsula / Kedah & Malacca Strait (East)
    {
      id: "malay",
      name: "MALAY PENINSULA",
      labelPos: { x: 1805, y: 600 },
      points: [
        { x: 1620, y: 245 },
        { x: 2e3, y: 235 },
        { x: 2e3, y: 1070 },
        { x: 1850, y: 1045 },
        { x: 1750, y: 920 },
        { x: 1690, y: 780 },
        { x: 1640, y: 640 },
        { x: 1615, y: 470 },
        { x: 1580, y: 340 }
      ]
    },
    // Sumatra / Srivijaya (Southeast)
    {
      id: "sumatra",
      name: "SRIVIJAYA (SUMATRA)",
      labelPos: { x: 1515, y: 1160 },
      points: [
        { x: 1245, y: 945 },
        { x: 1370, y: 965 },
        { x: 1520, y: 1035 },
        { x: 1680, y: 1135 },
        { x: 1770, y: 1280 },
        { x: 1320, y: 1280 },
        { x: 1235, y: 1110 },
        { x: 1205, y: 1015 }
      ]
    },
    // North Andaman Island
    {
      id: "andaman_north",
      name: "ANDAMAN",
      labelPos: { x: 1085, y: 425 },
      points: [
        { x: 1045, y: 445 },
        { x: 1095, y: 460 },
        { x: 1105, y: 545 },
        { x: 1068, y: 585 },
        { x: 1035, y: 540 }
      ]
    },
    // Little Andaman Island
    {
      id: "andaman_south",
      name: "",
      points: [
        { x: 1065, y: 635 },
        { x: 1108, y: 650 },
        { x: 1100, y: 710 },
        { x: 1058, y: 695 }
      ]
    },
    // Great Nicobar Island
    {
      id: "nicobar",
      name: "NICOBAR",
      labelPos: { x: 1130, y: 902 },
      points: [
        { x: 1105, y: 785 },
        { x: 1152, y: 798 },
        { x: 1162, y: 868 },
        { x: 1115, y: 878 },
        { x: 1095, y: 832 }
      ]
    }
  ];
  var PORTS = [
    {
      id: "nagapattinam",
      name: "Nagapattinam",
      subtitle: "Chola Royal Harbor",
      kind: "coromandel",
      x: 372,
      y: 830,
      dockRadius: 64
    },
    {
      id: "kaveripattinam",
      name: "Kaveripattinam",
      subtitle: "Coromandel Spice Port",
      kind: "coromandel",
      x: 378,
      y: 660,
      dockRadius: 62
    },
    {
      id: "mamallapuram",
      name: "Mamallapuram",
      subtitle: "Northern Chola Port",
      kind: "coromandel",
      x: 392,
      y: 485,
      dockRadius: 62
    },
    {
      id: "kedah",
      name: "Kedah (Kadaram)",
      subtitle: "Malacca Trade Guild",
      kind: "srivijaya",
      x: 1620,
      y: 675,
      dockRadius: 68
    },
    {
      id: "palembang",
      name: "Srivijaya Port",
      subtitle: "Sumatra Spice Guild",
      kind: "srivijaya",
      x: 1585,
      y: 1045,
      dockRadius: 68
    },
    {
      id: "temasek",
      name: "Malacca Strait Guild",
      subtitle: "Eastern Sea Crossroads",
      kind: "srivijaya",
      x: 1768,
      y: 968,
      dockRadius: 68
    }
  ];
  var RIVERS = [
    {
      id: "north_andaman_cove",
      name: "Andaman River Mouth",
      x: 1018,
      y: 520,
      refillRadius: 68
    },
    {
      id: "little_andaman_spring",
      name: "Little Andaman Spring",
      x: 1126,
      y: 675,
      refillRadius: 66
    },
    {
      id: "great_nicobar_river",
      name: "Great Nicobar River",
      x: 1178,
      y: 830,
      refillRadius: 68
    },
    {
      id: "aceh_river",
      name: "North Sumatra Delta",
      x: 1320,
      y: 938,
      refillRadius: 66
    },
    {
      id: "irrawaddy_delta",
      name: "Irrawaddy River Mouth",
      x: 1295,
      y: 265,
      refillRadius: 68
    }
  ];
  var SHOALS = [
    { id: "palk_shoal", x: 358, y: 942, baseRadius: 56, label: "Palk Shoals" },
    { id: "lanka_east_reef", x: 492, y: 1035, baseRadius: 46 },
    { id: "coromandel_bar", x: 404, y: 745, baseRadius: 40 },
    { id: "andaman_west_reef", x: 968, y: 585, baseRadius: 48, label: "Coral Reef" },
    { id: "andaman_channel", x: 1138, y: 590, baseRadius: 42 },
    { id: "nicobar_shoal", x: 1058, y: 810, baseRadius: 46 },
    { id: "sumatra_north_bar", x: 1225, y: 905, baseRadius: 50, label: "Sumatra Shoals" },
    { id: "strait_sandbank", x: 1545, y: 825, baseRadius: 52, label: "Strait Sandbank" },
    { id: "kedah_outer_bar", x: 1558, y: 575, baseRadius: 44 },
    { id: "irrawaddy_silt", x: 1190, y: 245, baseRadius: 50 }
  ];
  var VOYAGE_CONTRACTS = [
    {
      id: 1,
      fromPortId: "nagapattinam",
      toPortId: "kedah",
      title: "Voyage 1: Nagapattinam to Kedah Guild",
      cargo: "Fine Chola Cotton & Bronze Lamps",
      idealPhase: "sw_monsoon",
      rewardGold: 250,
      hint: "Ride the Southwest Monsoon northeast across the bay. Stop at an Andaman river mouth for fresh water!"
    },
    {
      id: 2,
      fromPortId: "kedah",
      toPortId: "nagapattinam",
      title: "Voyage 2: Return to Nagapattinam",
      cargo: "Srivijaya Camphor, Cloves & Tin",
      idealPhase: "ne_monsoon",
      rewardGold: 350,
      hint: "Use the Northeast Monsoon reversal blowing southwest to carry spices swiftly home to Coromandel!"
    },
    {
      id: 3,
      fromPortId: "nagapattinam",
      toPortId: "palembang",
      title: "Voyage 3: Grand Srivijaya Expedition",
      cargo: "Royal Guild Charter & Silk",
      idealPhase: "sw_monsoon",
      rewardGold: 500,
      hint: "Chart a southern route via Great Nicobar River, avoiding Sumatra shoals at Low Tide to reach Srivijaya Port."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Chola Master Navigator",
      body: "Your fleet is anchored at Nagapattinam on India's Coromandel Coast. Your first mission is to sail northeast across the Bay of Bengal to the Kedah Trade Guild.",
      vocab: "Monsoon: A seasonal wind that reverses direction twice a year, allowing ancient sailors to sail out in one season and return in the next.",
      focusPos: { x: 430, y: 810 }
    },
    {
      title: "Read the Wind Arrows & Set Course",
      body: "Watch the bronze wind streamlines drifting northeast. Click or tap anywhere on the sea to plot waypoints (or steer directly with WASD / Arrow keys). Sailing WITH the wind gives a major speed boost!",
      vocab: "Tailwind vs. Headwind: A tailwind pushes from behind for fast sailing; a headwind blows against your bow, slowing your ship and burning extra water.",
      focusPos: { x: 760, y: 690 }
    },
    {
      title: "Refill Fresh Water at River Mouths",
      body: "Your crew drinks fresh water every league. Stop by emerald Tropical River Mouths along the Andaman & Nicobar Islands to refill your barrels before crossing open water.",
      vocab: "River Mouth: Where a freshwater river meets the sea\u2014essential watering stops for wooden fleets on long ocean voyages.",
      focusPos: { x: 1018, y: 520 }
    },
    {
      title: "Watch the Bronze Depth Rings",
      body: "Concentric bronze rings mark shallow reefs and sandbanks. During Low Tide, those rings shift to a bright pale-gold shade and expand\u2014steer around them to protect your wooden hull!",
      vocab: "Draft: How deep a ship's hull sits below the waterline. Shallow water at Low Tide can scrape a ship's keel.",
      focusPos: { x: 968, y: 585 }
    }
  ];
  var EDU_POPUPS = {
    calm: {
      id: "calm",
      kicker: "Weather Event \u2022 Doldrums",
      title: "Sudden Calm \u2014 The Wind Has Dropped!",
      body: "The breeze across the Bay of Bengal has vanished, leaving your sails limp. Your crew can row slowly with oars, but fresh water will keep draining while you wait for the wind.",
      termLabel: "Doldrums (Calm) & Water Rationing",
      termDef: 'Equatorial ocean zones sometimes experience sudden windless spells called calms. Tap "Ration: Off" in the bottom bar to turn on Water Rationing\u2014cutting water use in half until the winds return!',
      ctaLabel: "Understood"
    },
    low_tide: {
      id: "low_tide",
      kicker: "Coastal Hazard \u2022 Tides & Draft",
      title: "Shallow Draft Warning at Low Tide!",
      body: "Your hull scraped a submerged sandbank! Notice how the bronze depth rings around reefs and river mouths turn bright pale-gold during Low Tide, signaling dangerous shallow water.",
      termLabel: "Draft & Tidal Depth",
      termDef: 'A loaded trading ship has a deep "draft" (the depth of hull underwater). Wait for High Tide or steer wider around pale bronze rings to keep your keel safe.',
      ctaLabel: "Steer Clear"
    },
    monsoon_reversal: {
      id: "monsoon_reversal",
      kicker: "Seasonal Shift \u2022 Wind Reversal",
      title: "The Monsoon Winds Have Reversed!",
      body: "As the seasons change, unequal heating between Asian land and the Indian Ocean flips the prevailing winds by 180\xB0. Check the Wind Dial in the top-left to see your new sailing window!",
      termLabel: "Seasonal Monsoon Reversal",
      termDef: "From May to September, the Southwest Monsoon blows northeast toward Southeast Asia. From November to March, the Northeast Monsoon blows southwest back toward India!",
      ctaLabel: "Chart New Course"
    },
    trade_guild: {
      id: "trade_guild",
      kicker: "Historical Trade Link",
      title: "Welcome to the Southeast Asian Trade Guild!",
      body: "Medieval Chola navigators linked Tamil merchant guilds with Srivijaya and Malay ports\u2014trading cotton textiles, pearls, and bronze for camphor, cloves, sandalwood, and tin.",
      termLabel: "Maritime Trade Winds",
      termDef: "By timing departures to seasonal monsoons, merchants turned a vast ocean into a reliable two-way highway connecting India, Southeast Asia, and China.",
      ctaLabel: "Next Voyage"
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Monsoon",
      definition: "A seasonal wind system over the Indian Ocean that reverses direction twice a year\u2014blowing northeast in summer (SW Monsoon) and southwest in winter (NE Monsoon)."
    },
    {
      term: "Trade Winds & Wind Alignment",
      definition: "Steady winds used by sailing ships. Sailing with a tailwind boosts speed and saves water; sailing into a headwind slows your fleet and drains supplies faster."
    },
    {
      term: "Doldrums / Sudden Calm",
      definition: "A temporary drop in wind over tropical seas. Turn on Water Rationing during calms so your crew does not run dry while rowing."
    },
    {
      term: "Draft (Ship Hull Depth)",
      definition: "The vertical distance from the waterline to the bottom of a ship's keel. Ships with deeper draft must avoid shallow coastlines and coral reefs."
    },
    {
      term: "Tides & Bronze Depth Rings",
      definition: "Ocean water rises (High Tide) and falls (Low Tide) rhythmically. On your chart, bronze depth rings turn bright pale-gold at Low Tide to warn of shallow draft hazards."
    },
    {
      term: "Tropical River Mouth",
      definition: "Where a freshwater river flows into the bay (such as on the Andaman & Nicobar Islands). Sailing into the sheltered cove refills your fleet's fresh-water barrels."
    }
  ];

  // src/systems/weather.ts
  var MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  var SECONDS_PER_MONTH = 11.5;
  var TIDE_PERIOD_SECONDS = 26;
  var WeatherSystem = class {
    state;
    elapsedSeconds = 0;
    nextCalmCooldown = 28;
    // First sudden calm arrives ~28s into active sailing
    lastPhase = "sw_monsoon";
    constructor(startMonthIndex = 4) {
      this.elapsedSeconds = startMonthIndex * SECONDS_PER_MONTH + 1.5;
      this.state = this.computeState(0);
      this.lastPhase = this.state.phase;
    }
    reset(startMonthIndex = 4) {
      this.elapsedSeconds = startMonthIndex * SECONDS_PER_MONTH + 1.5;
      this.nextCalmCooldown = 28;
      this.state = this.computeState(0);
      this.lastPhase = this.state.phase;
    }
    /**
     * Advances weather simulation. Returns events triggered this step.
     */
    update(dt, allowCalmTrigger) {
      let calmStarted = false;
      let calmEnded = false;
      let monsoonReversed = false;
      this.elapsedSeconds += dt;
      if (this.state.isCalm) {
        this.state.calmTimer -= dt;
        if (this.state.calmTimer <= 0) {
          this.state.isCalm = false;
          this.state.calmTimer = 0;
          this.nextCalmCooldown = 36 + Math.random() * 18;
          calmEnded = true;
        }
      } else if (allowCalmTrigger) {
        this.nextCalmCooldown -= dt;
        if (this.nextCalmCooldown <= 0) {
          this.state.isCalm = true;
          this.state.calmTimer = 10.5;
          calmStarted = true;
        }
      }
      const prevPhase = this.lastPhase;
      const next = this.computeState(this.state.calmTimer);
      next.isCalm = this.state.isCalm;
      next.calmTimer = this.state.calmTimer;
      if (next.isCalm) {
        next.windSpeed = 0.08;
        next.windDirectionText = "Dead Calm";
      }
      if (prevPhase !== "ne_monsoon" && next.phase === "ne_monsoon" || prevPhase !== "sw_monsoon" && next.phase === "sw_monsoon") {
        monsoonReversed = true;
      }
      this.lastPhase = next.phase;
      this.state = next;
      return { calmStarted, calmEnded, monsoonReversed };
    }
    forceSuddenCalm(duration = 10.5) {
      this.state.isCalm = true;
      this.state.calmTimer = duration;
      this.state.windSpeed = 0.08;
      this.state.windDirectionText = "Dead Calm";
    }
    computeState(calmTimer) {
      const totalMonths = this.elapsedSeconds / SECONDS_PER_MONTH;
      const wrapped = (totalMonths % 12 + 12) % 12;
      const monthIndex = Math.floor(wrapped);
      const monthProgress = wrapped - monthIndex;
      const monthName = MONTHS[monthIndex];
      let phase;
      let phaseLabel;
      let targetAngle;
      let windStrength;
      let windDirectionText;
      if (monthIndex >= 4 && monthIndex <= 8) {
        phase = "sw_monsoon";
        phaseLabel = "SW Monsoon";
        targetAngle = -0.34;
        windStrength = 0.92;
        windDirectionText = "Blowing NE";
      } else if (monthIndex === 9) {
        phase = "autumn_calm";
        phaseLabel = "Monsoon Shift";
        targetAngle = -0.34 + monthProgress * Math.PI;
        windStrength = 0.55;
        windDirectionText = "Shifting";
      } else if (monthIndex >= 10 || monthIndex <= 2) {
        phase = "ne_monsoon";
        phaseLabel = "NE Monsoon";
        targetAngle = 2.8;
        windStrength = 0.92;
        windDirectionText = "Blowing SW";
      } else {
        phase = "spring_calm";
        phaseLabel = "Monsoon Shift";
        targetAngle = 2.8 + monthProgress * Math.PI;
        windStrength = 0.55;
        windDirectionText = "Shifting";
      }
      const windDirX = Math.cos(targetAngle);
      const windDirY = Math.sin(targetAngle);
      const tideLevel = 0.5 + 0.5 * Math.cos(this.elapsedSeconds / TIDE_PERIOD_SECONDS * Math.PI * 2);
      const isLowTide = tideLevel < 0.42;
      return {
        monthIndex,
        monthProgress,
        monthName,
        phase,
        phaseLabel,
        windDirX,
        windDirY,
        windSpeed: windStrength,
        windDirectionText,
        isCalm: false,
        calmTimer,
        tideLevel,
        isLowTide
      };
    }
  };

  // src/scenes/VoyageScene.ts
  var VoyageScene = class extends import_phaser.default.Scene {
    audio;
    hud;
    weather;
    oceanTile;
    depthRingsGfx;
    windGfx;
    routeGfx;
    wakeGfx;
    beaconGfx;
    shipSprite;
    screenState = "title";
    paused = false;
    modalPaused = false;
    simSpeed = 1;
    tutorialActive = false;
    tutorialStep = 0;
    voyageIndex = 0;
    voyagesCompleted = 0;
    gold = 0;
    reputation = 0;
    activeContract = VOYAGE_CONTRACTS[0];
    fleet = {
      x: 410,
      y: 825,
      heading: -0.34,
      speed: 0,
      water: 100,
      hull: 100,
      rationing: false,
      windAlignment: "tailwind",
      refilling: false,
      inShallow: false
    };
    waypoints = [];
    isDraggingRoute = false;
    lastDragPt = null;
    windParticles = [];
    wakeDots = [];
    wakeSpawnAcc = 0;
    animTime = 0;
    shallowDamageCooldown = 0;
    refillSfxCooldown = 0;
    hudSyncAcc = 0;
    seenPopups = /* @__PURE__ */ new Set();
    keys;
    resizeHandler;
    constructor() {
      super({ key: "VoyageScene" });
    }
    bindExternalSystems(audio, hud) {
      this.audio = audio;
      this.hud = hud;
    }
    preload() {
      this.load.image("ocean_chart", "assets/backgrounds/ocean_chart_tile.png");
      this.load.image("chola_ship", "assets/sprites/chola_ship.png");
      this.load.image("port_coromandel", "assets/sprites/port_coromandel.png");
      this.load.image("port_srivijaya", "assets/sprites/port_srivijaya.png");
      this.load.image("river_mouth", "assets/sprites/river_mouth.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
    }
    create() {
      this.weather = new WeatherSystem(4);
      this.waypoints = [];
      this.wakeDots = [];
      this.windParticles = [];
      this.seenPopups.clear();
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.oceanTile = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, "ocean_chart").setDepth(0);
      this.add.image(740, 955, "compass_rose").setScale(0.72).setAlpha(0.52).setDepth(2);
      this.depthRingsGfx = this.add.graphics().setDepth(3);
      this.drawLandmasses();
      this.windGfx = this.add.graphics().setDepth(6);
      this.initWindParticles();
      this.placeChartMarkers();
      this.beaconGfx = this.add.graphics().setDepth(9);
      this.routeGfx = this.add.graphics().setDepth(10);
      this.wakeGfx = this.add.graphics().setDepth(11);
      this.shipSprite = this.add.image(this.fleet.x, this.fleet.y, "chola_ship").setScale(0.29).setDepth(15);
      this.setupInput();
      this.applyResponsiveZoom();
      this.resizeHandler = () => this.applyResponsiveZoom();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.cameras.main.centerOn(920, 720);
      this.hud.setStartReady(true);
      this.syncHudImmediate();
    }
    drawLandmasses() {
      const gfx = this.add.graphics().setDepth(5);
      for (const land of LANDMASSES) {
        gfx.fillStyle(1459275, 0.32);
        gfx.beginPath();
        land.points.forEach((p, idx) => {
          if (idx === 0) gfx.moveTo(p.x + 5, p.y + 6);
          else gfx.lineTo(p.x + 5, p.y + 6);
        });
        gfx.closePath();
        gfx.fillPath();
        gfx.fillStyle(12954236, 0.94);
        gfx.beginPath();
        land.points.forEach((p, idx) => {
          if (idx === 0) gfx.moveTo(p.x, p.y);
          else gfx.lineTo(p.x, p.y);
        });
        gfx.closePath();
        gfx.fillPath();
        gfx.lineStyle(9, 9411179, 0.32);
        gfx.strokePath();
        gfx.lineStyle(3.2, 7030560, 0.95);
        gfx.strokePath();
        gfx.lineStyle(1.2, 15253108, 0.55);
        gfx.strokePath();
        if (land.name && land.labelPos) {
          this.add.text(land.labelPos.x, land.labelPos.y, land.name, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "18px",
            fontStyle: "bold",
            color: "#422c14",
            stroke: "#e8d7b7",
            strokeThickness: 3
          }).setOrigin(0.5).setDepth(7).setAlpha(0.88);
        }
      }
      this.add.text(775, 420, "B A Y   O F   B E N G A L", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#e6c586",
        stroke: "#0d2a30",
        strokeThickness: 4
      }).setOrigin(0.5).setAlpha(0.52).setDepth(4);
    }
    placeChartMarkers() {
      for (const port of PORTS) {
        const texKey = port.kind === "coromandel" ? "port_coromandel" : "port_srivijaya";
        this.add.image(port.x, port.y, texKey).setScale(0.32).setDepth(8);
        const labelOffsetY = port.kind === "coromandel" ? 46 : 48;
        this.add.text(port.x, port.y + labelOffsetY, port.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#f8edd8",
          backgroundColor: "rgba(13, 38, 44, 0.84)",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5).setDepth(12);
      }
      for (const river of RIVERS) {
        this.add.image(river.x, river.y, "river_mouth").setScale(0.28).setDepth(8);
        this.add.text(river.x, river.y + 40, river.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#aaf2fa",
          backgroundColor: "rgba(12, 42, 48, 0.82)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5).setDepth(12);
      }
      for (const shoal of SHOALS) {
        if (shoal.label) {
          this.add.text(shoal.x, shoal.y + shoal.baseRadius + 14, shoal.label, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "12px",
            fontStyle: "italic",
            color: "#f2d08e",
            stroke: "#0c2329",
            strokeThickness: 3
          }).setOrigin(0.5).setAlpha(0.85).setDepth(7);
        }
      }
    }
    initWindParticles() {
      this.windParticles = [];
      for (let i = 0; i < 88; i++) {
        this.windParticles.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * WORLD_H,
          age: Math.random() * 3,
          maxAge: 2.2 + Math.random() * 1.8,
          speedScale: 0.8 + Math.random() * 0.45,
          length: 26 + Math.random() * 24
        });
      }
    }
    setupInput() {
      if (this.input.keyboard) {
        this.keys = {
          W: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          UP: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
          DOWN: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
          LEFT: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
          RIGHT: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT),
          SPACE: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE)
        };
        this.keys.SPACE.on("down", () => {
          if (this.screenState === "playing" && !this.modalPaused) {
            this.togglePause();
          }
        });
      }
      this.input.on("pointerdown", (pointer) => {
        if (this.screenState !== "playing" || this.modalPaused) return;
        this.audio.unlockAndLoad();
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const clampedX = import_phaser.default.Math.Clamp(worldPt.x, 40, WORLD_W - 40);
        const clampedY = import_phaser.default.Math.Clamp(worldPt.y, 40, WORLD_H - 40);
        const snapped = this.snapToLandmark(clampedX, clampedY);
        this.waypoints = [snapped];
        this.isDraggingRoute = true;
        this.lastDragPt = snapped;
        this.audio.playSailUnfurl();
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDraggingRoute || !pointer.isDown || this.screenState !== "playing") return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const clampedX = import_phaser.default.Math.Clamp(worldPt.x, 40, WORLD_W - 40);
        const clampedY = import_phaser.default.Math.Clamp(worldPt.y, 40, WORLD_H - 40);
        if (this.lastDragPt && import_phaser.default.Math.Distance.Between(this.lastDragPt.x, this.lastDragPt.y, clampedX, clampedY) > 75 && this.waypoints.length < 10) {
          const pt = { x: clampedX, y: clampedY };
          this.waypoints.push(pt);
          this.lastDragPt = pt;
        }
      });
      this.input.on("pointerup", () => {
        this.isDraggingRoute = false;
        this.lastDragPt = null;
      });
    }
    snapToLandmark(x, y) {
      for (const p of PORTS) {
        if (import_phaser.default.Math.Distance.Between(x, y, p.x, p.y) < 72) {
          return { x: p.x, y: p.y };
        }
      }
      for (const r of RIVERS) {
        if (import_phaser.default.Math.Distance.Between(x, y, r.x, r.y) < 68) {
          return { x: r.x, y: r.y };
        }
      }
      return { x, y };
    }
    applyResponsiveZoom() {
      const w = this.scale.width || window.innerWidth;
      const h = this.scale.height || window.innerHeight;
      const minFillZoom = Math.max(w / WORLD_W, h / WORLD_H);
      const desiredZoom = Math.min(w / 1380, h / 820);
      const zoom = import_phaser.default.Math.Clamp(Math.max(desiredZoom, minFillZoom), 0.48, 1.05);
      this.cameras.main.setZoom(zoom);
    }
    // ---------- PUBLIC ACTIONS ----------
    startNewGame(showTutorial = true) {
      this.audio.unlockAndLoad();
      this.audio.playSailUnfurl();
      this.screenState = "playing";
      this.paused = false;
      this.modalPaused = false;
      this.simSpeed = 1;
      this.voyageIndex = 0;
      this.voyagesCompleted = 0;
      this.gold = 0;
      this.reputation = 0;
      this.activeContract = VOYAGE_CONTRACTS[0];
      this.seenPopups.clear();
      this.weather.reset(4);
      const startPort = PORTS.find((p) => p.id === this.activeContract.fromPortId) || PORTS[0];
      this.fleet = {
        x: startPort.x + 48,
        y: startPort.y - 6,
        heading: -0.34,
        speed: 0,
        water: 100,
        hull: 100,
        rationing: false,
        windAlignment: "tailwind",
        refilling: false,
        inShallow: false
      };
      this.waypoints = [];
      this.wakeDots = [];
      this.shallowDamageCooldown = 0;
      this.hud.showPlayingHud();
      if (showTutorial) {
        this.tutorialActive = true;
        this.tutorialStep = 0;
        this.hud.showTutorialStep(0);
        this.focusTutorialCamera(0);
      } else {
        this.tutorialActive = false;
        this.hud.hideTutorial();
        this.cameras.main.startFollow(this.shipSprite, true, 0.08, 0.08);
      }
      this.syncHudImmediate();
    }
    advanceTutorial() {
      this.audio.playUiClick();
      this.tutorialStep += 1;
      if (this.tutorialStep >= TUTORIAL_STEPS.length) {
        this.finishTutorial();
      } else {
        this.hud.showTutorialStep(this.tutorialStep);
        this.focusTutorialCamera(this.tutorialStep);
      }
    }
    finishTutorial() {
      this.audio.playSailUnfurl();
      this.tutorialActive = false;
      this.hud.hideTutorial();
      this.cameras.main.startFollow(this.shipSprite, true, 0.08, 0.08);
      this.hud.showToast("Fair winds! Chart a course northeast toward Kedah Guild.");
    }
    focusTutorialCamera(stepIdx) {
      const step = TUTORIAL_STEPS[stepIdx];
      this.cameras.main.stopFollow();
      if (step?.focusPos) {
        this.cameras.main.pan(step.focusPos.x, step.focusPos.y, 550, "Sine.easeInOut");
      } else {
        this.cameras.main.pan(this.fleet.x, this.fleet.y, 450, "Sine.easeInOut");
      }
    }
    toggleRation() {
      this.audio.playUiClick();
      this.fleet.rationing = !this.fleet.rationing;
      this.hud.showToast(
        this.fleet.rationing ? "Water Rationing ON \u2014 water use halved, rowing slower." : "Water Rationing OFF \u2014 full crew rations restored."
      );
      this.syncHudImmediate();
    }
    toggleSpeed() {
      this.audio.playUiClick();
      this.simSpeed = this.simSpeed === 1 ? 2 : 1;
      this.syncHudImmediate();
    }
    togglePause() {
      this.audio.playUiClick();
      this.paused = !this.paused;
      this.syncHudImmediate();
    }
    setPaused(p) {
      this.paused = p;
      this.syncHudImmediate();
    }
    openGlossary() {
      this.audio.playUiClick();
      this.modalPaused = true;
      this.hud.showGlossary();
    }
    closeModal() {
      this.audio.playUiClick();
      this.modalPaused = false;
    }
    triggerCalmForTest() {
      this.weather.forceSuddenCalm(10.5);
      this.triggerEduPopupOnce("calm");
      this.syncHudImmediate();
    }
    // ---------- MAIN LOOP ----------
    update(_time, delta) {
      const rawDt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(rawDt);
    }
    stepSimulation(rawDt) {
      this.animTime += rawDt;
      if (this.screenState !== "playing") {
        this.weather.update(rawDt * 0.5, false);
        this.updateWindParticles(rawDt);
        this.renderDynamicLayers();
        return;
      }
      const simActive = !this.paused && !this.modalPaused && !this.tutorialActive;
      const dt = simActive ? rawDt * this.simSpeed : 0;
      if (dt > 0) {
        const weatherEvents = this.weather.update(dt, true);
        if (weatherEvents.calmStarted) {
          this.audio.playAlertChime();
          this.hud.showToast("Sudden Calm! Wind has dropped \u2014 consider Water Rationing.");
          this.triggerEduPopupOnce("calm");
        } else if (weatherEvents.calmEnded) {
          this.audio.playWindGust();
          this.hud.showToast("The monsoon breeze has returned! Sails filling.");
        }
        if (weatherEvents.monsoonReversed) {
          this.audio.playWindGust();
          this.hud.showToast(`Seasonal Shift: ${this.weather.state.phaseLabel} (${this.weather.state.windDirectionText})`);
          this.triggerEduPopupOnce("monsoon_reversal");
        }
        this.updateFleet(dt);
        this.checkWorldInteractions(dt);
      }
      this.updateWindParticles(simActive ? rawDt * this.simSpeed : rawDt * 0.25);
      this.updateWake(simActive ? dt : 0);
      this.renderDynamicLayers();
      const bob = Math.sin(this.animTime * 3.1) * 1.4;
      this.shipSprite.setPosition(this.fleet.x, this.fleet.y + bob);
      this.shipSprite.setRotation(this.fleet.heading + Math.PI / 2);
      if (this.fleet.inShallow) {
        this.shipSprite.setTint(16755336);
      } else if (this.fleet.refilling) {
        this.shipSprite.setTint(11073023);
      } else {
        this.shipSprite.clearTint();
      }
      this.hudSyncAcc += rawDt;
      if (this.hudSyncAcc >= 0.12) {
        this.hudSyncAcc = 0;
        this.syncHudImmediate();
      }
    }
    updateFleet(dt) {
      let keyX = 0;
      let keyY = 0;
      if (this.keys) {
        if (this.keys.A.isDown || this.keys.LEFT.isDown) keyX -= 1;
        if (this.keys.D.isDown || this.keys.RIGHT.isDown) keyX += 1;
        if (this.keys.W.isDown || this.keys.UP.isDown) keyY -= 1;
        if (this.keys.S.isDown || this.keys.DOWN.isDown) keyY += 1;
      }
      let wantsMove = false;
      let targetAngle = this.fleet.heading;
      if (keyX !== 0 || keyY !== 0) {
        this.waypoints = [];
        targetAngle = Math.atan2(keyY, keyX);
        wantsMove = true;
      } else if (this.waypoints.length > 0) {
        const wp = this.waypoints[0];
        const dist = import_phaser.default.Math.Distance.Between(this.fleet.x, this.fleet.y, wp.x, wp.y);
        if (dist < 22) {
          this.waypoints.shift();
        }
        if (this.waypoints.length > 0) {
          const nextWp = this.waypoints[0];
          targetAngle = Math.atan2(nextWp.y - this.fleet.y, nextWp.x - this.fleet.x);
          wantsMove = true;
        }
      }
      if (wantsMove) {
        const diff = import_phaser.default.Math.Angle.Wrap(targetAngle - this.fleet.heading);
        const turnRate = 3.2 * dt;
        this.fleet.heading += import_phaser.default.Math.Clamp(diff, -turnRate, turnRate);
      }
      const hx = Math.cos(this.fleet.heading);
      const hy = Math.sin(this.fleet.heading);
      const w = this.weather.state;
      const dot = hx * w.windDirX + hy * w.windDirY;
      let windMultiplier = 1;
      let waterDrainMult = 1;
      if (w.isCalm) {
        this.fleet.windAlignment = "calm";
        windMultiplier = this.fleet.rationing ? 0.24 : 0.36;
        waterDrainMult = 1.15;
      } else if (dot > 0.35) {
        this.fleet.windAlignment = "tailwind";
        windMultiplier = 1.52;
        waterDrainMult = 0.85;
      } else if (dot < -0.35) {
        this.fleet.windAlignment = "headwind";
        windMultiplier = 0.48;
        waterDrainMult = 1.55;
      } else {
        this.fleet.windAlignment = "crosswind";
        windMultiplier = 1.02;
        waterDrainMult = 1;
      }
      if (this.fleet.rationing) {
        waterDrainMult *= 0.5;
        if (!w.isCalm) {
          windMultiplier *= 0.85;
        }
      }
      if (this.fleet.inShallow) {
        windMultiplier *= 0.55;
      }
      const baseSpeed = 88;
      const targetSpeed = wantsMove ? baseSpeed * windMultiplier : 0;
      this.fleet.speed = import_phaser.default.Math.Linear(this.fleet.speed, targetSpeed, Math.min(1, dt * 4.5));
      const nextX = import_phaser.default.Math.Clamp(this.fleet.x + hx * this.fleet.speed * dt, 30, WORLD_W - 30);
      const nextY = import_phaser.default.Math.Clamp(this.fleet.y + hy * this.fleet.speed * dt, 30, WORLD_H - 30);
      if (!this.isPointOnLand(nextX, nextY)) {
        this.fleet.x = nextX;
        this.fleet.y = nextY;
      } else {
        if (!this.isPointOnLand(nextX, this.fleet.y)) {
          this.fleet.x = nextX;
        } else if (!this.isPointOnLand(this.fleet.x, nextY)) {
          this.fleet.y = nextY;
        } else {
          this.fleet.speed *= 0.2;
        }
      }
      const baseWaterDrain = wantsMove ? 2.15 : 0.75;
      if (!this.fleet.refilling) {
        this.fleet.water = Math.max(0, this.fleet.water - baseWaterDrain * waterDrainMult * dt);
      }
      if (this.fleet.water <= 0) {
        this.triggerGameOver("water");
      }
    }
    checkWorldInteractions(dt) {
      let nearRiver = false;
      for (const river of RIVERS) {
        const dist = import_phaser.default.Math.Distance.Between(this.fleet.x, this.fleet.y, river.x, river.y);
        if (dist <= river.refillRadius) {
          nearRiver = true;
          if (this.fleet.water < 100) {
            this.fleet.water = Math.min(100, this.fleet.water + 34 * dt);
            this.refillSfxCooldown -= dt;
            if (this.refillSfxCooldown <= 0) {
              this.refillSfxCooldown = 1.1;
              this.audio.playWaterRefill();
              this.hud.showToast(`Refilling fresh water at ${river.name}!`, 2e3);
            }
          }
          break;
        }
      }
      this.fleet.refilling = nearRiver;
      const tideFactor = 1 - this.weather.state.tideLevel;
      let hitShallow = false;
      for (const shoal of SHOALS) {
        const activeRadius = shoal.baseRadius * (0.78 + tideFactor * 0.34);
        const dist = import_phaser.default.Math.Distance.Between(this.fleet.x, this.fleet.y, shoal.x, shoal.y);
        if (dist <= activeRadius) {
          if (this.weather.state.isLowTide || dist <= shoal.baseRadius * 0.62) {
            hitShallow = true;
            break;
          }
        }
      }
      this.fleet.inShallow = hitShallow;
      if (this.shallowDamageCooldown > 0) {
        this.shallowDamageCooldown -= dt;
      }
      if (hitShallow && this.shallowDamageCooldown <= 0) {
        this.shallowDamageCooldown = 1.15;
        const dmg = this.weather.state.isLowTide ? 14 : 7;
        this.fleet.hull = Math.max(0, this.fleet.hull - dmg);
        this.audio.playHullScrape();
        this.cameras.main.shake(160, 5e-3);
        this.hud.showToast("Shallow reef scraped your hull! Avoid pale bronze rings at Low Tide.", 2800);
        this.triggerEduPopupOnce("low_tide");
        if (this.fleet.hull <= 0) {
          this.triggerGameOver("hull");
          return;
        }
      }
      const targetPort = PORTS.find((p) => p.id === this.activeContract.toPortId);
      if (targetPort) {
        const dist = import_phaser.default.Math.Distance.Between(this.fleet.x, this.fleet.y, targetPort.x, targetPort.y);
        if (dist <= targetPort.dockRadius) {
          this.completeCurrentVoyage(targetPort.name);
        }
      }
    }
    completeCurrentVoyage(portName) {
      this.audio.playPortFanfare();
      this.voyagesCompleted += 1;
      this.gold += this.activeContract.rewardGold;
      this.reputation += 100;
      this.fleet.water = 100;
      this.fleet.hull = Math.min(100, this.fleet.hull + 45);
      this.waypoints = [];
      const justFinishedId = this.activeContract.id;
      if (this.voyageIndex < VOYAGE_CONTRACTS.length - 1) {
        this.voyageIndex += 1;
        this.activeContract = VOYAGE_CONTRACTS[this.voyageIndex];
      } else {
        const atEast = this.activeContract.toPortId === "kedah" || this.activeContract.toPortId === "palembang" || this.activeContract.toPortId === "temasek";
        const nextFrom = this.activeContract.toPortId;
        const nextTo = atEast ? "kaveripattinam" : "temasek";
        this.activeContract = {
          id: this.voyagesCompleted + 1,
          fromPortId: nextFrom,
          toPortId: nextTo,
          title: atEast ? `Voyage ${this.voyagesCompleted + 1}: Return to Kaveripattinam` : `Voyage ${this.voyagesCompleted + 1}: Malacca Strait Guild Run`,
          cargo: atEast ? "Sandalwood, Cloves & Silk" : "Chola Textiles & Pearls",
          idealPhase: atEast ? "ne_monsoon" : "sw_monsoon",
          rewardGold: 400,
          hint: atEast ? "Ride the Northeast Monsoon southwest across the Bay of Bengal!" : "Ride the Southwest Monsoon northeast toward the Malacca Strait!"
        };
      }
      if (justFinishedId === 1 && !this.seenPopups.has("trade_guild")) {
        this.triggerEduPopupOnce("trade_guild");
      } else if (justFinishedId === 3 && this.voyagesCompleted === 3) {
        this.modalPaused = true;
        this.hud.showVictory(this.gold, this.voyagesCompleted);
      } else {
        this.hud.showToast(
          `Arrived at ${portName}! +${this.activeContract.rewardGold} Gold. Water & hull resupplied!`,
          3800
        );
      }
      this.syncHudImmediate();
    }
    triggerGameOver(reason) {
      this.screenState = "gameover";
      this.paused = true;
      this.audio.playAlertChime();
      this.hud.showGameOver(reason, this.gold, this.voyagesCompleted);
      this.syncHudImmediate();
    }
    triggerEduPopupOnce(key) {
      if (this.seenPopups.has(key)) return;
      const spec = EDU_POPUPS[key];
      if (!spec) return;
      this.seenPopups.add(key);
      this.modalPaused = true;
      this.hud.showEduPopup(spec);
    }
    // ---------- DYNAMIC RENDERING ----------
    updateWindParticles(dt) {
      const w = this.weather.state;
      const speed = w.isCalm ? 12 : 120 * w.windSpeed;
      for (const p of this.windParticles) {
        p.age += dt;
        p.x += w.windDirX * speed * p.speedScale * dt;
        p.y += w.windDirY * speed * p.speedScale * dt;
        if (p.age >= p.maxAge || p.x < -60 || p.x > WORLD_W + 60 || p.y < -60 || p.y > WORLD_H + 60) {
          p.x = Math.random() * WORLD_W;
          p.y = Math.random() * WORLD_H;
          p.age = 0;
          p.maxAge = 2 + Math.random() * 1.8;
        }
      }
    }
    updateWake(dt) {
      if (dt > 0 && this.fleet.speed > 18) {
        this.wakeSpawnAcc += dt;
        if (this.wakeSpawnAcc >= 0.08) {
          this.wakeSpawnAcc = 0;
          const backX = this.fleet.x - Math.cos(this.fleet.heading) * 26;
          const backY = this.fleet.y - Math.sin(this.fleet.heading) * 26;
          this.wakeDots.push({
            x: backX + (Math.random() - 0.5) * 6,
            y: backY + (Math.random() - 0.5) * 6,
            alpha: 0.65,
            radius: 4.5
          });
        }
      }
      for (let i = this.wakeDots.length - 1; i >= 0; i--) {
        const dot = this.wakeDots[i];
        dot.alpha -= dt * 0.42;
        dot.radius += dt * 4.5;
        if (dot.alpha <= 0) {
          this.wakeDots.splice(i, 1);
        }
      }
    }
    renderDynamicLayers() {
      const w = this.weather.state;
      this.depthRingsGfx.clear();
      const tideFactor = 1 - w.tideLevel;
      const ringColor = import_phaser.default.Display.Color.Interpolate.ColorWithColor(
        import_phaser.default.Display.Color.ValueToColor(9067817),
        import_phaser.default.Display.Color.ValueToColor(16177294),
        100,
        Math.round(tideFactor * 100)
      );
      const ringHex = import_phaser.default.Display.Color.GetColor(ringColor.r, ringColor.g, ringColor.b);
      const ringAlpha = 0.46 + tideFactor * 0.44;
      for (const shoal of SHOALS) {
        const outerR = shoal.baseRadius * (0.78 + tideFactor * 0.34);
        const midR = outerR * 0.68;
        const innerR = outerR * 0.38;
        this.depthRingsGfx.fillStyle(ringHex, 0.1 + tideFactor * 0.18);
        this.depthRingsGfx.fillCircle(shoal.x, shoal.y, outerR);
        this.depthRingsGfx.lineStyle(2.8, ringHex, ringAlpha);
        this.depthRingsGfx.strokeCircle(shoal.x, shoal.y, outerR);
        this.depthRingsGfx.lineStyle(2, ringHex, ringAlpha * 0.88);
        this.depthRingsGfx.strokeCircle(shoal.x, shoal.y, midR);
        this.depthRingsGfx.lineStyle(1.5, ringHex, ringAlpha * 0.72);
        this.depthRingsGfx.strokeCircle(shoal.x, shoal.y, innerR);
      }
      for (const river of RIVERS) {
        this.depthRingsGfx.lineStyle(1.8, 7135467, 0.35 + 0.15 * Math.sin(this.animTime * 2.5));
        this.depthRingsGfx.strokeCircle(river.x, river.y, river.refillRadius * 0.78);
      }
      this.windGfx.clear();
      const windAlphaBase = w.isCalm ? 0.16 : 0.64;
      const windColor = w.phase === "sw_monsoon" ? 16111246 : w.phase === "ne_monsoon" ? 10743541 : 15060903;
      for (const p of this.windParticles) {
        const lifeRatio = Math.sin(p.age / p.maxAge * Math.PI);
        const alpha = windAlphaBase * lifeRatio;
        if (alpha <= 0.03) continue;
        const tailX = p.x - w.windDirX * p.length;
        const tailY = p.y - w.windDirY * p.length;
        this.windGfx.lineStyle(2.4, windColor, alpha);
        this.windGfx.beginPath();
        this.windGfx.moveTo(tailX, tailY);
        this.windGfx.lineTo(p.x, p.y);
        this.windGfx.strokePath();
        if (!w.isCalm) {
          const ang = Math.atan2(w.windDirY, w.windDirX);
          const headLen = 7.5;
          this.windGfx.beginPath();
          this.windGfx.moveTo(p.x, p.y);
          this.windGfx.lineTo(p.x - Math.cos(ang - 0.5) * headLen, p.y - Math.sin(ang - 0.5) * headLen);
          this.windGfx.moveTo(p.x, p.y);
          this.windGfx.lineTo(p.x - Math.cos(ang + 0.5) * headLen, p.y - Math.sin(ang + 0.5) * headLen);
          this.windGfx.strokePath();
        }
      }
      this.beaconGfx.clear();
      const targetPort = PORTS.find((p) => p.id === this.activeContract.toPortId);
      if (targetPort) {
        const pulse = this.animTime * 0.85 % 1;
        const r = 34 + pulse * 38;
        this.beaconGfx.lineStyle(3, 16242307, (1 - pulse) * 0.85);
        this.beaconGfx.strokeCircle(targetPort.x, targetPort.y, r);
        this.beaconGfx.lineStyle(2, 16242307, 0.7);
        this.beaconGfx.strokeCircle(targetPort.x, targetPort.y, 44);
      }
      this.routeGfx.clear();
      if (this.waypoints.length > 0) {
        this.routeGfx.lineStyle(2.5, 16044676, 0.8);
        this.routeGfx.beginPath();
        this.routeGfx.moveTo(this.fleet.x, this.fleet.y);
        for (const wp of this.waypoints) {
          this.routeGfx.lineTo(wp.x, wp.y);
        }
        this.routeGfx.strokePath();
        for (const wp of this.waypoints) {
          this.routeGfx.fillStyle(16044676, 0.9);
          this.routeGfx.fillCircle(wp.x, wp.y, 5.5);
          this.routeGfx.lineStyle(1.5, 1970951, 0.85);
          this.routeGfx.strokeCircle(wp.x, wp.y, 5.5);
        }
      }
      this.wakeGfx.clear();
      const wakeColor = this.fleet.windAlignment === "tailwind" ? 16179885 : 13825271;
      for (const dot of this.wakeDots) {
        this.wakeGfx.lineStyle(1.6, wakeColor, dot.alpha);
        this.wakeGfx.strokeCircle(dot.x, dot.y, dot.radius);
      }
    }
    isPointOnLand(x, y) {
      for (const land of LANDMASSES) {
        if (this.pointInPolygon(x, y, land.points)) {
          return true;
        }
      }
      return false;
    }
    pointInPolygon(x, y, poly) {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i].x;
        const yi = poly[i].y;
        const xj = poly[j].x;
        const yj = poly[j].y;
        const intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi + 1e-5) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    }
    syncHudImmediate() {
      if (!this.hud || !this.weather) return;
      this.hud.updateHud(
        this.weather.state,
        this.fleet,
        this.activeContract,
        this.gold,
        this.voyagesCompleted,
        this.paused,
        this.simSpeed
      );
    }
    getStateSnapshot() {
      return {
        screen: this.screenState,
        score: this.gold,
        lives: this.fleet.hull > 0 && this.fleet.water > 0 ? 1 : 0,
        voyageIndex: this.voyageIndex,
        voyagesCompleted: this.voyagesCompleted,
        reputation: this.reputation,
        paused: this.paused || this.modalPaused,
        simSpeed: this.simSpeed,
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        player: {
          x: Math.round(this.fleet.x),
          y: Math.round(this.fleet.y),
          water: Math.round(this.fleet.water),
          hull: Math.round(this.fleet.hull),
          rationing: this.fleet.rationing,
          windAlignment: this.fleet.windAlignment
        },
        weather: {
          month: this.weather ? this.weather.state.monthName : "May",
          phase: this.weather ? this.weather.state.phase : "sw_monsoon",
          isCalm: this.weather ? this.weather.state.isCalm : false,
          isLowTide: this.weather ? this.weather.state.isLowTide : false
        },
        targetPortId: this.activeContract.toPortId
      };
    }
  };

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
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.72,
        muteStorageKey: "chola_monsoon_muted",
        defaultSfxMinGapMs: 80
      });
    }
    async unlockAndLoad() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/monsoon_bgm.mp3",
          sail_unfurl: "assets/audio/sail_unfurl.wav",
          water_refill: "assets/audio/water_refill.wav",
          wind_gust: "assets/audio/wind_gust.wav",
          alert_chime: "assets/audio/alert_chime.wav",
          hull_scrape: "assets/audio/hull_scrape.wav",
          port_fanfare: "assets/audio/port_fanfare.wav",
          ui_click: "assets/audio/ui_click.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
      }
    }
    playSailUnfurl() {
      this.audio.playSfx("sail_unfurl", { volume: 0.65, jitter: 0.06, minGapMs: 180 });
    }
    playWaterRefill() {
      this.audio.playSfx("water_refill", { volume: 0.65, jitter: 0.05, minGapMs: 700 });
    }
    playWindGust() {
      this.audio.playSfx("wind_gust", { volume: 0.5, jitter: 0.08, minGapMs: 900 });
    }
    playAlertChime() {
      this.audio.playSfx("alert_chime", { volume: 0.7, minGapMs: 600 });
    }
    playHullScrape() {
      this.audio.playSfx("hull_scrape", { volume: 0.72, jitter: 0.07, minGapMs: 450 });
    }
    playPortFanfare() {
      this.audio.playSfx("port_fanfare", { volume: 0.78, minGapMs: 500 });
    }
    playUiClick() {
      this.audio.playSfx("ui_click", { volume: 0.5, jitter: 0.04, minGapMs: 60 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    titleOverlay;
    uiLayer;
    btnStart;
    windArrowSvg;
    seasonText;
    windLabel;
    tideBadge;
    calmBadge;
    waterPct;
    waterBar;
    hullPct;
    hullBar;
    goldVal;
    voyageTag;
    voyageTitle;
    voyageHint;
    btnRation;
    btnSpeed;
    btnPause;
    btnGlossary;
    btnMute;
    tutorialCard;
    tutStepLabel;
    tutTitle;
    tutBody;
    tutVocab;
    btnTutNext;
    btnTutSkip;
    modalBackdrop;
    modalKicker;
    modalTitle;
    modalBody;
    modalTermBox;
    modalGlossaryList;
    btnModalPrimary;
    toastBanner;
    toastTimer = null;
    modalMode = "edu";
    callbacks;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.titleOverlay = document.getElementById("title-overlay");
      this.uiLayer = document.getElementById("ui-layer");
      this.btnStart = document.getElementById("btn-start-game");
      this.windArrowSvg = document.getElementById("wind-arrow-svg");
      this.seasonText = document.getElementById("hud-season-text");
      this.windLabel = document.getElementById("hud-wind-label");
      this.tideBadge = document.getElementById("hud-tide-badge");
      this.calmBadge = document.getElementById("hud-calm-badge");
      this.waterPct = document.getElementById("hud-water-pct");
      this.waterBar = document.getElementById("hud-water-bar");
      this.hullPct = document.getElementById("hud-hull-pct");
      this.hullBar = document.getElementById("hud-hull-bar");
      this.goldVal = document.getElementById("hud-gold-val");
      this.voyageTag = document.getElementById("hud-voyage-tag");
      this.voyageTitle = document.getElementById("hud-voyage-title");
      this.voyageHint = document.getElementById("hud-voyage-hint");
      this.btnRation = document.getElementById("btn-ration");
      this.btnSpeed = document.getElementById("btn-speed");
      this.btnPause = document.getElementById("btn-pause");
      this.btnGlossary = document.getElementById("btn-glossary");
      this.btnMute = document.getElementById("btn-mute");
      this.tutorialCard = document.getElementById("tutorial-card");
      this.tutStepLabel = document.getElementById("tut-step-label");
      this.tutTitle = document.getElementById("tut-title");
      this.tutBody = document.getElementById("tut-body");
      this.tutVocab = document.getElementById("tut-vocab");
      this.btnTutNext = document.getElementById("btn-tut-next");
      this.btnTutSkip = document.getElementById("btn-tut-skip");
      this.modalBackdrop = document.getElementById("modal-backdrop");
      this.modalKicker = document.getElementById("modal-kicker");
      this.modalTitle = document.getElementById("modal-title");
      this.modalBody = document.getElementById("modal-body");
      this.modalTermBox = document.getElementById("modal-term-box");
      this.modalGlossaryList = document.getElementById("modal-glossary-list");
      this.btnModalPrimary = document.getElementById("btn-modal-primary");
      this.toastBanner = document.getElementById("toast-banner");
      this.bindEvents();
    }
    bindEvents() {
      const startHandler = () => {
        if (!this.btnStart.disabled) {
          this.callbacks.onStartGame();
        }
      };
      this.btnStart.addEventListener("click", (e) => {
        e.stopPropagation();
        startHandler();
      });
      this.titleOverlay.addEventListener("click", startHandler);
      this.btnRation.addEventListener("click", () => this.callbacks.onToggleRation());
      this.btnSpeed.addEventListener("click", () => this.callbacks.onToggleSpeed());
      this.btnPause.addEventListener("click", () => this.callbacks.onTogglePause());
      this.btnGlossary.addEventListener("click", () => this.callbacks.onOpenGlossary());
      this.btnMute.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.setMuteLabel(muted);
      });
      this.btnTutNext.addEventListener("click", () => this.callbacks.onTutorialNext());
      this.btnTutSkip.addEventListener("click", () => this.callbacks.onTutorialSkip());
      this.btnModalPrimary.addEventListener("click", () => {
        if (this.modalMode === "gameover") {
          this.hideModal();
          this.callbacks.onRestartVoyage();
        } else {
          this.hideModal();
          this.callbacks.onModalClose();
        }
      });
    }
    setStartReady(ready) {
      this.btnStart.disabled = !ready;
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.uiLayer.classList.add("hidden");
      this.hideTutorial();
      this.hideModal();
    }
    showPlayingHud() {
      this.titleOverlay.classList.add("hidden");
      this.uiLayer.classList.remove("hidden");
    }
    updateHud(weather, fleet, contract, gold, voyagesCompleted, paused, simSpeed) {
      const angleDeg = Math.atan2(weather.windDirY, weather.windDirX) * 180 / Math.PI + 90;
      this.windArrowSvg.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
      this.windArrowSvg.style.opacity = weather.isCalm ? "0.32" : "1";
      this.seasonText.textContent = `${weather.monthName} \u2022 ${weather.phaseLabel}`;
      this.windLabel.textContent = weather.isCalm ? "Wind: Calm" : `Wind: ${weather.windDirectionText}`;
      if (weather.isLowTide) {
        this.tideBadge.textContent = "Low Tide";
        this.tideBadge.className = "tide-badge low";
      } else {
        this.tideBadge.textContent = "High Tide";
        this.tideBadge.className = "tide-badge high";
      }
      if (weather.isCalm) {
        this.calmBadge.classList.remove("hidden");
      } else {
        this.calmBadge.classList.add("hidden");
      }
      const w = Math.max(0, Math.min(100, Math.round(fleet.water)));
      const h = Math.max(0, Math.min(100, Math.round(fleet.hull)));
      this.waterPct.textContent = `${w}%`;
      this.waterBar.style.width = `${w}%`;
      this.waterBar.className = w <= 25 ? "gauge-fill low-warn" : "gauge-fill water";
      this.hullPct.textContent = `${h}%`;
      this.hullBar.style.width = `${h}%`;
      this.hullBar.className = h <= 30 ? "gauge-fill low-warn" : "gauge-fill hull";
      this.goldVal.textContent = `${gold}`;
      const total = Math.max(3, voyagesCompleted + 1);
      this.voyageTag.textContent = `Voyage ${voyagesCompleted + 1} of ${total} \u2022 ${contract.cargo}`;
      this.voyageTitle.textContent = contract.title;
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      if (fleet.refilling) {
        this.voyageHint.textContent = "Refilling fresh water barrels at tropical river mouth...";
      } else if (fleet.inShallow) {
        this.voyageHint.textContent = "Shallow reef! Steer away from pale bronze depth rings!";
      } else if (weather.isCalm) {
        this.voyageHint.textContent = "Sudden Calm! Toggle Ration: On to save water while rowing.";
      } else {
        this.voyageHint.textContent = isCoarse ? "Tap or drag sea to plot course. Ride tailwinds for speed!" : contract.hint;
      }
      this.btnRation.textContent = fleet.rationing ? "Ration: On" : "Ration: Off";
      this.btnRation.classList.toggle("ration-on", fleet.rationing);
      this.btnSpeed.textContent = `${simSpeed}x`;
      this.btnSpeed.classList.toggle("active", simSpeed === 2);
      this.btnPause.textContent = paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", paused);
    }
    setMuteLabel(muted) {
      this.btnMute.textContent = muted ? "Muted" : "Sound";
      this.btnMute.classList.toggle("active", muted);
    }
    showTutorialStep(stepIndex) {
      const step = TUTORIAL_STEPS[stepIndex];
      if (!step) {
        this.hideTutorial();
        return;
      }
      this.tutStepLabel.textContent = `Navigator Briefing ${stepIndex + 1} / ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutVocab.textContent = step.vocab;
      this.btnTutNext.textContent = stepIndex === TUTORIAL_STEPS.length - 1 ? "Start Sailing!" : "Next";
      this.tutorialCard.classList.remove("hidden");
    }
    hideTutorial() {
      this.tutorialCard.classList.add("hidden");
    }
    showEduPopup(spec) {
      this.modalMode = "edu";
      this.modalKicker.textContent = spec.kicker;
      this.modalTitle.textContent = spec.title;
      this.modalBody.textContent = spec.body;
      if (spec.termLabel && spec.termDef) {
        this.modalTermBox.innerHTML = `<strong>${spec.termLabel}:</strong> ${spec.termDef}`;
        this.modalTermBox.classList.remove("hidden");
      } else {
        this.modalTermBox.classList.add("hidden");
      }
      this.modalGlossaryList.classList.add("hidden");
      this.btnModalPrimary.textContent = spec.ctaLabel || "Continue";
      this.modalBackdrop.classList.remove("hidden");
    }
    showGlossary() {
      this.modalMode = "glossary";
      this.modalKicker.textContent = "Chola Navigator's Handbook";
      this.modalTitle.textContent = "Maritime & Weather Glossary";
      this.modalBody.textContent = "Key geography and weather concepts used by medieval Indian Ocean navigators:";
      this.modalTermBox.classList.add("hidden");
      this.modalGlossaryList.innerHTML = GLOSSARY_ENTRIES.map(
        (g) => `<div class="glossary-item"><strong>${g.term}</strong>${g.definition}</div>`
      ).join("");
      this.modalGlossaryList.classList.remove("hidden");
      this.btnModalPrimary.textContent = "Back to Chart";
      this.modalBackdrop.classList.remove("hidden");
    }
    showGameOver(reason, gold, voyagesCompleted) {
      this.modalMode = "gameover";
      this.modalKicker.textContent = "Voyage Lost at Sea";
      this.modalTitle.textContent = reason === "water" ? "Fresh Water Exhausted" : "Hull Damaged by Shallow Reefs";
      this.modalBody.textContent = reason === "water" ? "Your fleet ran out of drinking water in the Bay of Bengal. Next time, stop at emerald Tropical River Mouths along the Andaman & Nicobar Islands and use Water Rationing during Sudden Calms!" : "Shallow reefs scraped through your wooden keel during Low Tide. Watch the bronze depth rings\u2014when they brighten to pale gold, steer wider around coastlines!";
      this.modalTermBox.innerHTML = `<strong>Voyage Summary:</strong> ${voyagesCompleted} trade route${voyagesCompleted === 1 ? "" : "s"} completed &bull; ${gold} Guild Gold earned.`;
      this.modalTermBox.classList.remove("hidden");
      this.modalGlossaryList.classList.add("hidden");
      this.btnModalPrimary.textContent = "Sail Again";
      this.modalBackdrop.classList.remove("hidden");
    }
    showVictory(gold, voyagesCompleted) {
      this.modalMode = "victory";
      this.modalKicker.textContent = "Master Navigator Rank Earned!";
      this.modalTitle.textContent = "Coromandel & Srivijaya Linked!";
      this.modalBody.textContent = "You mastered the seasonal monsoon wind reversals, managed fresh water across the island chains, and navigated tidal shallows to unite India's Coromandel ports with Southeast Asian trade guilds!";
      this.modalTermBox.innerHTML = `<strong>Expedition Record:</strong> ${voyagesCompleted} trade voyages completed &bull; ${gold} Guild Gold earned. You can continue sailing open trade routes across the Bay of Bengal!`;
      this.modalTermBox.classList.remove("hidden");
      this.modalGlossaryList.classList.add("hidden");
      this.btnModalPrimary.textContent = "Continue Free Sailing";
      this.modalBackdrop.classList.remove("hidden");
    }
    hideModal() {
      this.modalBackdrop.classList.add("hidden");
    }
    isModalOpen() {
      return !this.modalBackdrop.classList.contains("hidden");
    }
    showToast(message, durationMs = 3400) {
      this.toastBanner.textContent = message;
      this.toastBanner.classList.remove("hidden");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.add("hidden");
        this.toastTimer = null;
      }, durationMs);
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new AudioController();
    const scene = new VoyageScene();
    const hud = new HudController({
      onStartGame: () => scene.startNewGame(true),
      onToggleRation: () => scene.toggleRation(),
      onToggleSpeed: () => scene.toggleSpeed(),
      onTogglePause: () => scene.togglePause(),
      onToggleMute: () => audio.toggleMute(),
      onTutorialNext: () => scene.advanceTutorial(),
      onTutorialSkip: () => scene.finishTutorial(),
      onModalClose: () => scene.closeModal(),
      onRestartVoyage: () => scene.startNewGame(false),
      onOpenGlossary: () => scene.openGlossary()
    });
    hud.setStartReady(false);
    hud.setMuteLabel(audio.isMuted());
    scene.bindExternalSystems(audio, hud);
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#17454c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene],
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      }
    };
    const game = new import_phaser2.default.Game(config);
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      scene.setPaused(true);
    });
    window.game = {
      get state() {
        return scene.getStateSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      },
      pause() {
        scene.setPaused(true);
      },
      resume() {
        scene.setPaused(false);
      },
      startVoyage() {
        scene.startNewGame(false);
      },
      triggerCalmForTest() {
        scene.triggerCalmForTest();
      }
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTkxM0I1eS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvVm95YWdlU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvYmF5T2ZCZW5nYWwudHMiLCAiLi4vc3JjL3N5c3RlbXMvd2VhdGhlci50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL2h1ZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBWb3lhZ2VTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1ZveWFnZVNjZW5lJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWQnO1xuXG4vLyBQaGFzZXIgNCBzYWZlZ3VhcmQ6IHByZXZlbnQgMS0ycHggbWlwbWFwIFVWIHNlYW1zIG9uIGhhcmR3YXJlLXJlcGVhdGVkIFRpbGVTcHJpdGVzXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyBhbnkpPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgY2xlYW5seSBpZiBGb250RmFjZVNldCBBUEkgaXMgdW5hdmFpbGFibGVcbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvQ29udHJvbGxlcigpO1xuICBjb25zdCBzY2VuZSA9IG5ldyBWb3lhZ2VTY2VuZSgpO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0R2FtZTogKCkgPT4gc2NlbmUuc3RhcnROZXdHYW1lKHRydWUpLFxuICAgIG9uVG9nZ2xlUmF0aW9uOiAoKSA9PiBzY2VuZS50b2dnbGVSYXRpb24oKSxcbiAgICBvblRvZ2dsZVNwZWVkOiAoKSA9PiBzY2VuZS50b2dnbGVTcGVlZCgpLFxuICAgIG9uVG9nZ2xlUGF1c2U6ICgpID0+IHNjZW5lLnRvZ2dsZVBhdXNlKCksXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiBhdWRpby50b2dnbGVNdXRlKCksXG4gICAgb25UdXRvcmlhbE5leHQ6ICgpID0+IHNjZW5lLmFkdmFuY2VUdXRvcmlhbCgpLFxuICAgIG9uVHV0b3JpYWxTa2lwOiAoKSA9PiBzY2VuZS5maW5pc2hUdXRvcmlhbCgpLFxuICAgIG9uTW9kYWxDbG9zZTogKCkgPT4gc2NlbmUuY2xvc2VNb2RhbCgpLFxuICAgIG9uUmVzdGFydFZveWFnZTogKCkgPT4gc2NlbmUuc3RhcnROZXdHYW1lKGZhbHNlKSxcbiAgICBvbk9wZW5HbG9zc2FyeTogKCkgPT4gc2NlbmUub3Blbkdsb3NzYXJ5KCksXG4gIH0pO1xuXG4gIGh1ZC5zZXRTdGFydFJlYWR5KGZhbHNlKTtcbiAgaHVkLnNldE11dGVMYWJlbChhdWRpby5pc011dGVkKCkpO1xuICBzY2VuZS5iaW5kRXh0ZXJuYWxTeXN0ZW1zKGF1ZGlvLCBodWQpO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzE3NDU0YycsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0LFxuICAgIH0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgfSk7XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNjZW5lLmdldFN0YXRlU25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydFZveWFnZSgpIHtcbiAgICAgIHNjZW5lLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgfSxcbiAgICB0cmlnZ2VyQ2FsbUZvclRlc3QoKSB7XG4gICAgICBzY2VuZS50cmlnZ2VyQ2FsbUZvclRlc3QoKTtcbiAgICB9LFxuICB9O1xufVxuXG5ib290c3RyYXAoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBFRFVfUE9QVVBTLFxuICBMQU5ETUFTU0VTLFxuICBQT1JUUyxcbiAgUklWRVJTLFxuICBTSE9BTFMsXG4gIFRVVE9SSUFMX1NURVBTLFxuICBWT1lBR0VfQ09OVFJBQ1RTLFxuICBXT1JMRF9ILFxuICBXT1JMRF9XLFxufSBmcm9tICcuLi9kYXRhL2JheU9mQmVuZ2FsJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgV2VhdGhlclN5c3RlbSB9IGZyb20gJy4uL3N5c3RlbXMvd2VhdGhlcic7XG5pbXBvcnQgeyBGbGVldFN0YXRlLCBHYW1lU3RhdGVTbmFwc2hvdCwgVmVjMiwgVm95YWdlQ29udHJhY3QgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi4vdWkvaHVkJztcblxuaW50ZXJmYWNlIFdpbmRTdHJlYW1QYXJ0aWNsZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBhZ2U6IG51bWJlcjtcbiAgbWF4QWdlOiBudW1iZXI7XG4gIHNwZWVkU2NhbGU6IG51bWJlcjtcbiAgbGVuZ3RoOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBXYWtlRG90IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgVm95YWdlU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGF1ZGlvITogQXVkaW9Db250cm9sbGVyO1xuICBwcml2YXRlIGh1ZCE6IEh1ZENvbnRyb2xsZXI7XG4gIHByaXZhdGUgd2VhdGhlciE6IFdlYXRoZXJTeXN0ZW07XG5cbiAgcHJpdmF0ZSBvY2VhblRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBkZXB0aFJpbmdzR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdpbmRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcm91dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2FrZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBiZWFjb25HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2hpcFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcblxuICBwcml2YXRlIHNjcmVlblN0YXRlOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ2dhbWVvdmVyJyA9ICd0aXRsZSc7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzaW1TcGVlZDogMSB8IDIgPSAxO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXAgPSAwO1xuXG4gIHByaXZhdGUgdm95YWdlSW5kZXggPSAwO1xuICBwcml2YXRlIHZveWFnZXNDb21wbGV0ZWQgPSAwO1xuICBwcml2YXRlIGdvbGQgPSAwO1xuICBwcml2YXRlIHJlcHV0YXRpb24gPSAwO1xuICBwcml2YXRlIGFjdGl2ZUNvbnRyYWN0OiBWb3lhZ2VDb250cmFjdCA9IFZPWUFHRV9DT05UUkFDVFNbMF07XG5cbiAgcHJpdmF0ZSBmbGVldDogRmxlZXRTdGF0ZSA9IHtcbiAgICB4OiA0MTAsXG4gICAgeTogODI1LFxuICAgIGhlYWRpbmc6IC0wLjM0LFxuICAgIHNwZWVkOiAwLFxuICAgIHdhdGVyOiAxMDAsXG4gICAgaHVsbDogMTAwLFxuICAgIHJhdGlvbmluZzogZmFsc2UsXG4gICAgd2luZEFsaWdubWVudDogJ3RhaWx3aW5kJyxcbiAgICByZWZpbGxpbmc6IGZhbHNlLFxuICAgIGluU2hhbGxvdzogZmFsc2UsXG4gIH07XG5cbiAgcHJpdmF0ZSB3YXlwb2ludHM6IFZlYzJbXSA9IFtdO1xuICBwcml2YXRlIGlzRHJhZ2dpbmdSb3V0ZSA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3REcmFnUHQ6IFZlYzIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3aW5kUGFydGljbGVzOiBXaW5kU3RyZWFtUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIHdha2VEb3RzOiBXYWtlRG90W10gPSBbXTtcbiAgcHJpdmF0ZSB3YWtlU3Bhd25BY2MgPSAwO1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBzaGFsbG93RGFtYWdlQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHJlZmlsbFNmeENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBodWRTeW5jQWNjID0gMDtcblxuICBwcml2YXRlIHNlZW5Qb3B1cHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBrZXlzIToge1xuICAgIFc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgQTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBTOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgVVA6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRE9XTjogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBMRUZUOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIFJJR0hUOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIFNQQUNFOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdWb3lhZ2VTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZEV4dGVybmFsU3lzdGVtcyhhdWRpbzogQXVkaW9Db250cm9sbGVyLCBodWQ6IEh1ZENvbnRyb2xsZXIpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5odWQgPSBodWQ7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ29jZWFuX2NoYXJ0JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9vY2Vhbl9jaGFydF90aWxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2hvbGFfc2hpcCcsICdhc3NldHMvc3ByaXRlcy9jaG9sYV9zaGlwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydF9jb3JvbWFuZGVsJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfY29yb21hbmRlbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfc3JpdmlqYXlhJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfc3JpdmlqYXlhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncml2ZXJfbW91dGgnLCAnYXNzZXRzL3Nwcml0ZXMvcml2ZXJfbW91dGgucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXIgPSBuZXcgV2VhdGhlclN5c3RlbSg0KTsgLy8gU3RhcnQgaW4gTWF5IChTVyBNb25zb29uKVxuICAgIHRoaXMud2F5cG9pbnRzID0gW107XG4gICAgdGhpcy53YWtlRG90cyA9IFtdO1xuICAgIHRoaXMud2luZFBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMuc2VlblBvcHVwcy5jbGVhcigpO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIFdPUkxEX1csIFdPUkxEX0gpO1xuXG4gICAgLy8gMS4gU2VhbWxlc3MgdGlsaW5nIG9jZWFuIGNoYXJ0IGJhY2tkcm9wXG4gICAgdGhpcy5vY2VhblRpbGUgPSB0aGlzLmFkZFxuICAgICAgLnRpbGVTcHJpdGUoV09STERfVyAvIDIsIFdPUkxEX0ggLyAyLCBXT1JMRF9XLCBXT1JMRF9ILCAnb2NlYW5fY2hhcnQnKVxuICAgICAgLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gT3JuYXRlIGNvbXBhc3Mgcm9zZSB3YXRlcm1hcmsgaW4gY2VudHJhbC1zb3V0aCBiYXlcbiAgICB0aGlzLmFkZFxuICAgICAgLmltYWdlKDc0MCwgOTU1LCAnY29tcGFzc19yb3NlJylcbiAgICAgIC5zZXRTY2FsZSgwLjcyKVxuICAgICAgLnNldEFscGhhKDAuNTIpXG4gICAgICAuc2V0RGVwdGgoMik7XG5cbiAgICAvLyAzLiBEeW5hbWljIGJyb256ZSBkZXB0aCByaW5ncyBsYXllciAodW5kZXIgY29hc3RsaW5lcyAmIHNwcml0ZXMpXG4gICAgdGhpcy5kZXB0aFJpbmdzR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcblxuICAgIC8vIDQuIFN0YXRpYyBCYXkgb2YgQmVuZ2FsIGxhbmRtYXNzZXMgJiBjYXJ0b2dyYXBoaWMgbGFiZWxzXG4gICAgdGhpcy5kcmF3TGFuZG1hc3NlcygpO1xuXG4gICAgLy8gNS4gQW5pbWF0ZWQgd2luZCBzdHJlYW1saW5lcyBsYXllclxuICAgIHRoaXMud2luZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG4gICAgdGhpcy5pbml0V2luZFBhcnRpY2xlcygpO1xuXG4gICAgLy8gNi4gUG9ydHMgJiBSaXZlciBNb3V0aCBtYXJrZXJzXG4gICAgdGhpcy5wbGFjZUNoYXJ0TWFya2VycygpO1xuXG4gICAgLy8gNy4gUHVsc2luZyBkZXN0aW5hdGlvbiBiZWFjb24gKyB3YXlwb2ludCByb3V0ZSArIHdha2VcbiAgICB0aGlzLmJlYWNvbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOSk7XG4gICAgdGhpcy5yb3V0ZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMud2FrZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTEpO1xuXG4gICAgLy8gOC4gUGxheWVyIENob2xhIHRyYWRpbmcgc2hpcCBzcHJpdGUgKDI1NngyNTYsIGZhY2VzIG5vcnRoID0+IHJvdGF0aW9uID0gaGVhZGluZyArIFBJLzIpXG4gICAgdGhpcy5zaGlwU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLmZsZWV0LngsIHRoaXMuZmxlZXQueSwgJ2Nob2xhX3NoaXAnKVxuICAgICAgLnNldFNjYWxlKDAuMjkpXG4gICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgLy8gSW5wdXQgc2V0dXBcbiAgICB0aGlzLnNldHVwSW5wdXQoKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgY2FtZXJhIGZyYW1pbmdcbiAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZVpvb20oKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLmFwcGx5UmVzcG9uc2l2ZVpvb20oKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENlbnRlciBjYW1lcmEgb24gdGhlIEJheSBvZiBCZW5nYWwgZm9yIHRoZSBsaXZlIGFuaW1hdGVkIHRpdGxlIHNjcmVlblxuICAgIHRoaXMuY2FtZXJhcy5tYWluLmNlbnRlck9uKDkyMCwgNzIwKTtcblxuICAgIC8vIE5vdGlmeSBIVUQgdGhhdCBzY2VuZSBpcyByZWFkeVxuICAgIHRoaXMuaHVkLnNldFN0YXJ0UmVhZHkodHJ1ZSk7XG4gICAgdGhpcy5zeW5jSHVkSW1tZWRpYXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdMYW5kbWFzc2VzKCk6IHZvaWQge1xuICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG5cbiAgICBmb3IgKGNvbnN0IGxhbmQgb2YgTEFORE1BU1NFUykge1xuICAgICAgLy8gU29mdCBvdXRlciBjb2FzdGFsIGRyb3AgdGludFxuICAgICAgZ2Z4LmZpbGxTdHlsZSgweDE2NDQ0YiwgMC4zMik7XG4gICAgICBnZnguYmVnaW5QYXRoKCk7XG4gICAgICBsYW5kLnBvaW50cy5mb3JFYWNoKChwLCBpZHgpID0+IHtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgZ2Z4Lm1vdmVUbyhwLnggKyA1LCBwLnkgKyA2KTtcbiAgICAgICAgZWxzZSBnZngubGluZVRvKHAueCArIDUsIHAueSArIDYpO1xuICAgICAgfSk7XG4gICAgICBnZnguY2xvc2VQYXRoKCk7XG4gICAgICBnZnguZmlsbFBhdGgoKTtcblxuICAgICAgLy8gV2FybSBwYXJjaG1lbnQtb2NocmUgbGFuZCBmaWxsXG4gICAgICBnZnguZmlsbFN0eWxlKDB4YzVhYTdjLCAwLjk0KTtcbiAgICAgIGdmeC5iZWdpblBhdGgoKTtcbiAgICAgIGxhbmQucG9pbnRzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgICBpZiAoaWR4ID09PSAwKSBnZngubW92ZVRvKHAueCwgcC55KTtcbiAgICAgICAgZWxzZSBnZngubGluZVRvKHAueCwgcC55KTtcbiAgICAgIH0pO1xuICAgICAgZ2Z4LmNsb3NlUGF0aCgpO1xuICAgICAgZ2Z4LmZpbGxQYXRoKCk7XG5cbiAgICAgIC8vIFN1YnRsZSBpbm5lciBzYWdlLWdyZWVuIGhpZ2hsYW5kIHRpbnRcbiAgICAgIGdmeC5saW5lU3R5bGUoOSwgMHg4ZjlhNmIsIDAuMzIpO1xuICAgICAgZ2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gQ3Jpc3AgYnVybmlzaGVkIGJyb256ZSAmIGRhcmsgaW5rIGNvYXN0bGluZVxuICAgICAgZ2Z4LmxpbmVTdHlsZSgzLjIsIDB4NmI0NzIwLCAwLjk1KTtcbiAgICAgIGdmeC5zdHJva2VQYXRoKCk7XG4gICAgICBnZngubGluZVN0eWxlKDEuMiwgMHhlOGJlNzQsIDAuNTUpO1xuICAgICAgZ2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgaWYgKGxhbmQubmFtZSAmJiBsYW5kLmxhYmVsUG9zKSB7XG4gICAgICAgIHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQobGFuZC5sYWJlbFBvcy54LCBsYW5kLmxhYmVsUG9zLnksIGxhbmQubmFtZSwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyM0MjJjMTQnLFxuICAgICAgICAgICAgc3Ryb2tlOiAnI2U4ZDdiNycsXG4gICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoNylcbiAgICAgICAgICAuc2V0QWxwaGEoMC44OCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRW5ncmF2ZWQgc2VhIHRpdGxlIGFjcm9zcyB0aGUgb3BlbiBjZW50cmFsIGJheVxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCg3NzUsIDQyMCwgJ0IgQSBZICAgTyBGICAgQiBFIE4gRyBBIEwnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZTZjNTg2JyxcbiAgICAgICAgc3Ryb2tlOiAnIzBkMmEzMCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRBbHBoYSgwLjUyKVxuICAgICAgLnNldERlcHRoKDQpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGFjZUNoYXJ0TWFya2VycygpOiB2b2lkIHtcbiAgICAvLyBQb3J0c1xuICAgIGZvciAoY29uc3QgcG9ydCBvZiBQT1JUUykge1xuICAgICAgY29uc3QgdGV4S2V5ID0gcG9ydC5raW5kID09PSAnY29yb21hbmRlbCcgPyAncG9ydF9jb3JvbWFuZGVsJyA6ICdwb3J0X3NyaXZpamF5YSc7XG4gICAgICB0aGlzLmFkZC5pbWFnZShwb3J0LngsIHBvcnQueSwgdGV4S2V5KS5zZXRTY2FsZSgwLjMyKS5zZXREZXB0aCg4KTtcblxuICAgICAgY29uc3QgbGFiZWxPZmZzZXRZID0gcG9ydC5raW5kID09PSAnY29yb21hbmRlbCcgPyA0NiA6IDQ4O1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQocG9ydC54LCBwb3J0LnkgKyBsYWJlbE9mZnNldFksIHBvcnQubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZjhlZGQ4JyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDEzLCAzOCwgNDQsIDAuODQpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgfVxuXG4gICAgLy8gVHJvcGljYWwgUml2ZXIgTW91dGhzIChGcmVzaC1XYXRlciBTdG9wcylcbiAgICBmb3IgKGNvbnN0IHJpdmVyIG9mIFJJVkVSUykge1xuICAgICAgdGhpcy5hZGQuaW1hZ2Uocml2ZXIueCwgcml2ZXIueSwgJ3JpdmVyX21vdXRoJykuc2V0U2NhbGUoMC4yOCkuc2V0RGVwdGgoOCk7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChyaXZlci54LCByaXZlci55ICsgNDAsIHJpdmVyLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2FhZjJmYScsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxMiwgNDIsIDQ4LCAwLjgyKScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoMTIpO1xuICAgIH1cblxuICAgIC8vIE9wdGlvbmFsIGxhYmVscyBvbiBtYWpvciBzaG9hbHNcbiAgICBmb3IgKGNvbnN0IHNob2FsIG9mIFNIT0FMUykge1xuICAgICAgaWYgKHNob2FsLmxhYmVsKSB7XG4gICAgICAgIHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoc2hvYWwueCwgc2hvYWwueSArIHNob2FsLmJhc2VSYWRpdXMgKyAxNCwgc2hvYWwubGFiZWwsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICAgIGZvbnRTdHlsZTogJ2l0YWxpYycsXG4gICAgICAgICAgICBjb2xvcjogJyNmMmQwOGUnLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzBjMjMyOScsXG4gICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0QWxwaGEoMC44NSlcbiAgICAgICAgICAuc2V0RGVwdGgoNyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0V2luZFBhcnRpY2xlcygpOiB2b2lkIHtcbiAgICB0aGlzLndpbmRQYXJ0aWNsZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDg4OyBpKyspIHtcbiAgICAgIHRoaXMud2luZFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIFdPUkxEX1csXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9ILFxuICAgICAgICBhZ2U6IE1hdGgucmFuZG9tKCkgKiAzLjAsXG4gICAgICAgIG1heEFnZTogMi4yICsgTWF0aC5yYW5kb20oKSAqIDEuOCxcbiAgICAgICAgc3BlZWRTY2FsZTogMC44ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUsXG4gICAgICAgIGxlbmd0aDogMjYgKyBNYXRoLnJhbmRvbSgpICogMjQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwSW5wdXQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaW5wdXQua2V5Ym9hcmQpIHtcbiAgICAgIHRoaXMua2V5cyA9IHtcbiAgICAgICAgVzogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpLFxuICAgICAgICBBOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICAgIFM6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKSxcbiAgICAgICAgRDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpLFxuICAgICAgICBVUDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlVQKSxcbiAgICAgICAgRE9XTjogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkRPV04pLFxuICAgICAgICBMRUZUOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTEVGVCksXG4gICAgICAgIFJJR0hUOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUklHSFQpLFxuICAgICAgICBTUEFDRTogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgIH07XG4gICAgICB0aGlzLmtleXMuU1BBQ0Uub24oJ2Rvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlblN0YXRlID09PSAncGxheWluZycgJiYgIXRoaXMubW9kYWxQYXVzZWQpIHtcbiAgICAgICAgICB0aGlzLnRvZ2dsZVBhdXNlKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFBvaW50ZXIgY2xpY2sgLyB0YXAgLyBkcmFnIHRvIHBsb3QgY291cnNlIHdheXBvaW50c1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWxQYXVzZWQpIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kTG9hZCgpO1xuXG4gICAgICBjb25zdCB3b3JsZFB0ID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBjb25zdCBjbGFtcGVkWCA9IFBoYXNlci5NYXRoLkNsYW1wKHdvcmxkUHQueCwgNDAsIFdPUkxEX1cgLSA0MCk7XG4gICAgICBjb25zdCBjbGFtcGVkWSA9IFBoYXNlci5NYXRoLkNsYW1wKHdvcmxkUHQueSwgNDAsIFdPUkxEX0ggLSA0MCk7XG5cbiAgICAgIC8vIFNuYXAgdG8gcG9ydCBvciByaXZlciBpZiB0YXBwZWQgbmVhciBvbmVcbiAgICAgIGNvbnN0IHNuYXBwZWQgPSB0aGlzLnNuYXBUb0xhbmRtYXJrKGNsYW1wZWRYLCBjbGFtcGVkWSk7XG4gICAgICB0aGlzLndheXBvaW50cyA9IFtzbmFwcGVkXTtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZ1JvdXRlID0gdHJ1ZTtcbiAgICAgIHRoaXMubGFzdERyYWdQdCA9IHNuYXBwZWQ7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTYWlsVW5mdXJsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmdSb3V0ZSB8fCAhcG9pbnRlci5pc0Rvd24gfHwgdGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBjb25zdCB3b3JsZFB0ID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBjb25zdCBjbGFtcGVkWCA9IFBoYXNlci5NYXRoLkNsYW1wKHdvcmxkUHQueCwgNDAsIFdPUkxEX1cgLSA0MCk7XG4gICAgICBjb25zdCBjbGFtcGVkWSA9IFBoYXNlci5NYXRoLkNsYW1wKHdvcmxkUHQueSwgNDAsIFdPUkxEX0ggLSA0MCk7XG5cbiAgICAgIGlmIChcbiAgICAgICAgdGhpcy5sYXN0RHJhZ1B0ICYmXG4gICAgICAgIFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5sYXN0RHJhZ1B0LngsIHRoaXMubGFzdERyYWdQdC55LCBjbGFtcGVkWCwgY2xhbXBlZFkpID4gNzUgJiZcbiAgICAgICAgdGhpcy53YXlwb2ludHMubGVuZ3RoIDwgMTBcbiAgICAgICkge1xuICAgICAgICBjb25zdCBwdCA9IHsgeDogY2xhbXBlZFgsIHk6IGNsYW1wZWRZIH07XG4gICAgICAgIHRoaXMud2F5cG9pbnRzLnB1c2gocHQpO1xuICAgICAgICB0aGlzLmxhc3REcmFnUHQgPSBwdDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZ1JvdXRlID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3REcmFnUHQgPSBudWxsO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzbmFwVG9MYW5kbWFyayh4OiBudW1iZXIsIHk6IG51bWJlcik6IFZlYzIge1xuICAgIGZvciAoY29uc3QgcCBvZiBQT1JUUykge1xuICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgcC54LCBwLnkpIDwgNzIpIHtcbiAgICAgICAgcmV0dXJuIHsgeDogcC54LCB5OiBwLnkgfTtcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCByIG9mIFJJVkVSUykge1xuICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgci54LCByLnkpIDwgNjgpIHtcbiAgICAgICAgcmV0dXJuIHsgeDogci54LCB5OiByLnkgfTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHsgeCwgeSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVJlc3BvbnNpdmVab29tKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoIHx8IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodCB8fCB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgLy8gU2hvdyBhIGNvbWZvcnRhYmxlIHNwYW4gb2YgdGhlIEJheSBvZiBCZW5nYWwgd2hpbGUgYWx3YXlzIGZpbGxpbmcgMTAwJSBvZiB0aGUgdmlld3BvcnQgKG5vIGxldHRlcmJveCBiYXJzIG9uIHBvcnRyYWl0IHBob25lcylcbiAgICBjb25zdCBtaW5GaWxsWm9vbSA9IE1hdGgubWF4KHcgLyBXT1JMRF9XLCBoIC8gV09STERfSCk7XG4gICAgY29uc3QgZGVzaXJlZFpvb20gPSBNYXRoLm1pbih3IC8gMTM4MCwgaCAvIDgyMCk7XG4gICAgY29uc3Qgem9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWF4KGRlc2lyZWRab29tLCBtaW5GaWxsWm9vbSksIDAuNDgsIDEuMDUpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20oem9vbSk7XG4gIH1cblxuICAvLyAtLS0tLS0tLS0tIFBVQkxJQyBBQ1RJT05TIC0tLS0tLS0tLS1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKHNob3dUdXRvcmlhbCA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZExvYWQoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTYWlsVW5mdXJsKCk7XG5cbiAgICB0aGlzLnNjcmVlblN0YXRlID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5tb2RhbFBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2ltU3BlZWQgPSAxO1xuICAgIHRoaXMudm95YWdlSW5kZXggPSAwO1xuICAgIHRoaXMudm95YWdlc0NvbXBsZXRlZCA9IDA7XG4gICAgdGhpcy5nb2xkID0gMDtcbiAgICB0aGlzLnJlcHV0YXRpb24gPSAwO1xuICAgIHRoaXMuYWN0aXZlQ29udHJhY3QgPSBWT1lBR0VfQ09OVFJBQ1RTWzBdO1xuICAgIHRoaXMuc2VlblBvcHVwcy5jbGVhcigpO1xuICAgIHRoaXMud2VhdGhlci5yZXNldCg0KTsgLy8gTWF5IFx1MjAxNCBTVyBNb25zb29uIGJsb3dpbmcgTkVcblxuICAgIGNvbnN0IHN0YXJ0UG9ydCA9IFBPUlRTLmZpbmQoKHApID0+IHAuaWQgPT09IHRoaXMuYWN0aXZlQ29udHJhY3QuZnJvbVBvcnRJZCkgfHwgUE9SVFNbMF07XG4gICAgdGhpcy5mbGVldCA9IHtcbiAgICAgIHg6IHN0YXJ0UG9ydC54ICsgNDgsXG4gICAgICB5OiBzdGFydFBvcnQueSAtIDYsXG4gICAgICBoZWFkaW5nOiAtMC4zNCxcbiAgICAgIHNwZWVkOiAwLFxuICAgICAgd2F0ZXI6IDEwMCxcbiAgICAgIGh1bGw6IDEwMCxcbiAgICAgIHJhdGlvbmluZzogZmFsc2UsXG4gICAgICB3aW5kQWxpZ25tZW50OiAndGFpbHdpbmQnLFxuICAgICAgcmVmaWxsaW5nOiBmYWxzZSxcbiAgICAgIGluU2hhbGxvdzogZmFsc2UsXG4gICAgfTtcbiAgICB0aGlzLndheXBvaW50cyA9IFtdO1xuICAgIHRoaXMud2FrZURvdHMgPSBbXTtcbiAgICB0aGlzLnNoYWxsb3dEYW1hZ2VDb29sZG93biA9IDA7XG5cbiAgICB0aGlzLmh1ZC5zaG93UGxheWluZ0h1ZCgpO1xuXG4gICAgaWYgKHNob3dUdXRvcmlhbCkge1xuICAgICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgICB0aGlzLmh1ZC5zaG93VHV0b3JpYWxTdGVwKDApO1xuICAgICAgdGhpcy5mb2N1c1R1dG9yaWFsQ2FtZXJhKDApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLmh1ZC5oaWRlVHV0b3JpYWwoKTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnN0YXJ0Rm9sbG93KHRoaXMuc2hpcFNwcml0ZSwgdHJ1ZSwgMC4wOCwgMC4wOCk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jSHVkSW1tZWRpYXRlKCk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCArPSAxO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWQuc2hvd1R1dG9yaWFsU3RlcCh0aGlzLnR1dG9yaWFsU3RlcCk7XG4gICAgICB0aGlzLmZvY3VzVHV0b3JpYWxDYW1lcmEodGhpcy50dXRvcmlhbFN0ZXApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBmaW5pc2hUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTYWlsVW5mdXJsKCk7XG4gICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuaHVkLmhpZGVUdXRvcmlhbCgpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnN0YXJ0Rm9sbG93KHRoaXMuc2hpcFNwcml0ZSwgdHJ1ZSwgMC4wOCwgMC4wOCk7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KCdGYWlyIHdpbmRzISBDaGFydCBhIGNvdXJzZSBub3J0aGVhc3QgdG93YXJkIEtlZGFoIEd1aWxkLicpO1xuICB9XG5cbiAgcHJpdmF0ZSBmb2N1c1R1dG9yaWFsQ2FtZXJhKHN0ZXBJZHg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzdGVwSWR4XTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zdG9wRm9sbG93KCk7XG4gICAgaWYgKHN0ZXA/LmZvY3VzUG9zKSB7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5wYW4oc3RlcC5mb2N1c1Bvcy54LCBzdGVwLmZvY3VzUG9zLnksIDU1MCwgJ1NpbmUuZWFzZUluT3V0Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnBhbih0aGlzLmZsZWV0LngsIHRoaXMuZmxlZXQueSwgNDUwLCAnU2luZS5lYXNlSW5PdXQnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUmF0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICB0aGlzLmZsZWV0LnJhdGlvbmluZyA9ICF0aGlzLmZsZWV0LnJhdGlvbmluZztcbiAgICB0aGlzLmh1ZC5zaG93VG9hc3QoXG4gICAgICB0aGlzLmZsZWV0LnJhdGlvbmluZ1xuICAgICAgICA/ICdXYXRlciBSYXRpb25pbmcgT04gXHUyMDE0IHdhdGVyIHVzZSBoYWx2ZWQsIHJvd2luZyBzbG93ZXIuJ1xuICAgICAgICA6ICdXYXRlciBSYXRpb25pbmcgT0ZGIFx1MjAxNCBmdWxsIGNyZXcgcmF0aW9ucyByZXN0b3JlZC4nXG4gICAgKTtcbiAgICB0aGlzLnN5bmNIdWRJbW1lZGlhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTcGVlZCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgdGhpcy5zaW1TcGVlZCA9IHRoaXMuc2ltU3BlZWQgPT09IDEgPyAyIDogMTtcbiAgICB0aGlzLnN5bmNIdWRJbW1lZGlhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5zeW5jSHVkSW1tZWRpYXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gICAgdGhpcy5zeW5jSHVkSW1tZWRpYXRlKCk7XG4gIH1cblxuICBwdWJsaWMgb3Blbkdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gdHJ1ZTtcbiAgICB0aGlzLmh1ZC5zaG93R2xvc3NhcnkoKTtcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNhbG1Gb3JUZXN0KCk6IHZvaWQge1xuICAgIHRoaXMud2VhdGhlci5mb3JjZVN1ZGRlbkNhbG0oMTAuNSk7XG4gICAgdGhpcy50cmlnZ2VyRWR1UG9wdXBPbmNlKCdjYWxtJyk7XG4gICAgdGhpcy5zeW5jSHVkSW1tZWRpYXRlKCk7XG4gIH1cblxuICAvLyAtLS0tLS0tLS0tIE1BSU4gTE9PUCAtLS0tLS0tLS0tXG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcmF3RHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24ocmF3RHQpO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKHJhd0R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmFuaW1UaW1lICs9IHJhd0R0O1xuXG4gICAgLy8gRXZlbiBvbiB0aXRsZSBzY3JlZW4sIGFuaW1hdGUgb2NlYW4gd2luZCBzdHJlYW1saW5lcyBhbmQgZGVwdGggcmluZ3Mgc28gdGhlIGNoYXJ0IGlzIGFsaXZlIVxuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMud2VhdGhlci51cGRhdGUocmF3RHQgKiAwLjUsIGZhbHNlKTtcbiAgICAgIHRoaXMudXBkYXRlV2luZFBhcnRpY2xlcyhyYXdEdCk7XG4gICAgICB0aGlzLnJlbmRlckR5bmFtaWNMYXllcnMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzaW1BY3RpdmUgPSAhdGhpcy5wYXVzZWQgJiYgIXRoaXMubW9kYWxQYXVzZWQgJiYgIXRoaXMudHV0b3JpYWxBY3RpdmU7XG4gICAgY29uc3QgZHQgPSBzaW1BY3RpdmUgPyByYXdEdCAqIHRoaXMuc2ltU3BlZWQgOiAwO1xuXG4gICAgaWYgKGR0ID4gMCkge1xuICAgICAgLy8gMS4gVXBkYXRlIHNlYXNvbmFsIHdlYXRoZXIsIGNhbG1zLCBhbmQgdGlkZXNcbiAgICAgIGNvbnN0IHdlYXRoZXJFdmVudHMgPSB0aGlzLndlYXRoZXIudXBkYXRlKGR0LCB0cnVlKTtcbiAgICAgIGlmICh3ZWF0aGVyRXZlbnRzLmNhbG1TdGFydGVkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUFsZXJ0Q2hpbWUoKTtcbiAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdTdWRkZW4gQ2FsbSEgV2luZCBoYXMgZHJvcHBlZCBcdTIwMTQgY29uc2lkZXIgV2F0ZXIgUmF0aW9uaW5nLicpO1xuICAgICAgICB0aGlzLnRyaWdnZXJFZHVQb3B1cE9uY2UoJ2NhbG0nKTtcbiAgICAgIH0gZWxzZSBpZiAod2VhdGhlckV2ZW50cy5jYWxtRW5kZWQpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5V2luZEd1c3QoKTtcbiAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdUaGUgbW9uc29vbiBicmVlemUgaGFzIHJldHVybmVkISBTYWlscyBmaWxsaW5nLicpO1xuICAgICAgfVxuICAgICAgaWYgKHdlYXRoZXJFdmVudHMubW9uc29vblJldmVyc2VkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVdpbmRHdXN0KCk7XG4gICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChgU2Vhc29uYWwgU2hpZnQ6ICR7dGhpcy53ZWF0aGVyLnN0YXRlLnBoYXNlTGFiZWx9ICgke3RoaXMud2VhdGhlci5zdGF0ZS53aW5kRGlyZWN0aW9uVGV4dH0pYCk7XG4gICAgICAgIHRoaXMudHJpZ2dlckVkdVBvcHVwT25jZSgnbW9uc29vbl9yZXZlcnNhbCcpO1xuICAgICAgfVxuXG4gICAgICAvLyAyLiBVcGRhdGUgZmxlZXQgbmF2aWdhdGlvbiAmIHBoeXNpY3NcbiAgICAgIHRoaXMudXBkYXRlRmxlZXQoZHQpO1xuXG4gICAgICAvLyAzLiBDaGVjayByaXZlciBtb3V0aHMsIHNoYWxsb3cgZHJhZnQgaGF6YXJkcywgYW5kIHRhcmdldCBwb3J0IGRvY2tpbmdcbiAgICAgIHRoaXMuY2hlY2tXb3JsZEludGVyYWN0aW9ucyhkdCk7XG4gICAgfVxuXG4gICAgLy8gVmlzdWFsIGFuaW1hdGlvbnMgKHdpbmQgc3RyZWFtbGluZXMgJiB3YWtlKVxuICAgIHRoaXMudXBkYXRlV2luZFBhcnRpY2xlcyhzaW1BY3RpdmUgPyByYXdEdCAqIHRoaXMuc2ltU3BlZWQgOiByYXdEdCAqIDAuMjUpO1xuICAgIHRoaXMudXBkYXRlV2FrZShzaW1BY3RpdmUgPyBkdCA6IDApO1xuICAgIHRoaXMucmVuZGVyRHluYW1pY0xheWVycygpO1xuXG4gICAgLy8gU3luYyBzaGlwIHNwcml0ZSB0cmFuc2Zvcm0gKyBzdWJ0bGUgYm9iYmluZ1xuICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAzLjEpICogMS40O1xuICAgIHRoaXMuc2hpcFNwcml0ZS5zZXRQb3NpdGlvbih0aGlzLmZsZWV0LngsIHRoaXMuZmxlZXQueSArIGJvYik7XG4gICAgdGhpcy5zaGlwU3ByaXRlLnNldFJvdGF0aW9uKHRoaXMuZmxlZXQuaGVhZGluZyArIE1hdGguUEkgLyAyKTtcblxuICAgIC8vIFN1YnRsZSB2aXN1YWwgdGludCBvbiB0YWlsd2luZCAvIHNoYWxsb3cgaGl0XG4gICAgaWYgKHRoaXMuZmxlZXQuaW5TaGFsbG93KSB7XG4gICAgICB0aGlzLnNoaXBTcHJpdGUuc2V0VGludCgweGZmYWE4OCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZsZWV0LnJlZmlsbGluZykge1xuICAgICAgdGhpcy5zaGlwU3ByaXRlLnNldFRpbnQoMHhhOGY1ZmYpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNoaXBTcHJpdGUuY2xlYXJUaW50KCk7XG4gICAgfVxuXG4gICAgdGhpcy5odWRTeW5jQWNjICs9IHJhd0R0O1xuICAgIGlmICh0aGlzLmh1ZFN5bmNBY2MgPj0gMC4xMikge1xuICAgICAgdGhpcy5odWRTeW5jQWNjID0gMDtcbiAgICAgIHRoaXMuc3luY0h1ZEltbWVkaWF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRmxlZXQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIENoZWNrIGtleWJvYXJkIGhlbG0gb3ZlcnJpZGVcbiAgICBsZXQga2V5WCA9IDA7XG4gICAgbGV0IGtleVkgPSAwO1xuICAgIGlmICh0aGlzLmtleXMpIHtcbiAgICAgIGlmICh0aGlzLmtleXMuQS5pc0Rvd24gfHwgdGhpcy5rZXlzLkxFRlQuaXNEb3duKSBrZXlYIC09IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLkQuaXNEb3duIHx8IHRoaXMua2V5cy5SSUdIVC5pc0Rvd24pIGtleVggKz0gMTtcbiAgICAgIGlmICh0aGlzLmtleXMuVy5pc0Rvd24gfHwgdGhpcy5rZXlzLlVQLmlzRG93bikga2V5WSAtPSAxO1xuICAgICAgaWYgKHRoaXMua2V5cy5TLmlzRG93biB8fCB0aGlzLmtleXMuRE9XTi5pc0Rvd24pIGtleVkgKz0gMTtcbiAgICB9XG5cbiAgICBsZXQgd2FudHNNb3ZlID0gZmFsc2U7XG4gICAgbGV0IHRhcmdldEFuZ2xlID0gdGhpcy5mbGVldC5oZWFkaW5nO1xuXG4gICAgaWYgKGtleVggIT09IDAgfHwga2V5WSAhPT0gMCkge1xuICAgICAgLy8gRGlyZWN0IGhlbG0gY2FuY2VscyB3YXlwb2ludCByb3V0ZVxuICAgICAgdGhpcy53YXlwb2ludHMgPSBbXTtcbiAgICAgIHRhcmdldEFuZ2xlID0gTWF0aC5hdGFuMihrZXlZLCBrZXlYKTtcbiAgICAgIHdhbnRzTW92ZSA9IHRydWU7XG4gICAgfSBlbHNlIGlmICh0aGlzLndheXBvaW50cy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCB3cCA9IHRoaXMud2F5cG9pbnRzWzBdO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5mbGVldC54LCB0aGlzLmZsZWV0LnksIHdwLngsIHdwLnkpO1xuICAgICAgaWYgKGRpc3QgPCAyMikge1xuICAgICAgICB0aGlzLndheXBvaW50cy5zaGlmdCgpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMud2F5cG9pbnRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgbmV4dFdwID0gdGhpcy53YXlwb2ludHNbMF07XG4gICAgICAgIHRhcmdldEFuZ2xlID0gTWF0aC5hdGFuMihuZXh0V3AueSAtIHRoaXMuZmxlZXQueSwgbmV4dFdwLnggLSB0aGlzLmZsZWV0LngpO1xuICAgICAgICB3YW50c01vdmUgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh3YW50c01vdmUpIHtcbiAgICAgIC8vIFNtb290aGx5IHR1cm4gcnVkZGVyIHRvd2FyZCBkZXNpcmVkIGhlYWRpbmdcbiAgICAgIGNvbnN0IGRpZmYgPSBQaGFzZXIuTWF0aC5BbmdsZS5XcmFwKHRhcmdldEFuZ2xlIC0gdGhpcy5mbGVldC5oZWFkaW5nKTtcbiAgICAgIGNvbnN0IHR1cm5SYXRlID0gMy4yICogZHQ7XG4gICAgICB0aGlzLmZsZWV0LmhlYWRpbmcgKz0gUGhhc2VyLk1hdGguQ2xhbXAoZGlmZiwgLXR1cm5SYXRlLCB0dXJuUmF0ZSk7XG4gICAgfVxuXG4gICAgLy8gV2luZCBhbGlnbm1lbnQgZG90IHByb2R1Y3RcbiAgICBjb25zdCBoeCA9IE1hdGguY29zKHRoaXMuZmxlZXQuaGVhZGluZyk7XG4gICAgY29uc3QgaHkgPSBNYXRoLnNpbih0aGlzLmZsZWV0LmhlYWRpbmcpO1xuICAgIGNvbnN0IHcgPSB0aGlzLndlYXRoZXIuc3RhdGU7XG4gICAgY29uc3QgZG90ID0gaHggKiB3LndpbmREaXJYICsgaHkgKiB3LndpbmREaXJZO1xuXG4gICAgbGV0IHdpbmRNdWx0aXBsaWVyID0gMS4wO1xuICAgIGxldCB3YXRlckRyYWluTXVsdCA9IDEuMDtcblxuICAgIGlmICh3LmlzQ2FsbSkge1xuICAgICAgdGhpcy5mbGVldC53aW5kQWxpZ25tZW50ID0gJ2NhbG0nO1xuICAgICAgd2luZE11bHRpcGxpZXIgPSB0aGlzLmZsZWV0LnJhdGlvbmluZyA/IDAuMjQgOiAwLjM2OyAvLyBTbG93IG9hciByb3dpbmcgZHVyaW5nIGNhbG1cbiAgICAgIHdhdGVyRHJhaW5NdWx0ID0gMS4xNTtcbiAgICB9IGVsc2UgaWYgKGRvdCA+IDAuMzUpIHtcbiAgICAgIHRoaXMuZmxlZXQud2luZEFsaWdubWVudCA9ICd0YWlsd2luZCc7XG4gICAgICB3aW5kTXVsdGlwbGllciA9IDEuNTI7XG4gICAgICB3YXRlckRyYWluTXVsdCA9IDAuODU7XG4gICAgfSBlbHNlIGlmIChkb3QgPCAtMC4zNSkge1xuICAgICAgdGhpcy5mbGVldC53aW5kQWxpZ25tZW50ID0gJ2hlYWR3aW5kJztcbiAgICAgIHdpbmRNdWx0aXBsaWVyID0gMC40ODtcbiAgICAgIHdhdGVyRHJhaW5NdWx0ID0gMS41NTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mbGVldC53aW5kQWxpZ25tZW50ID0gJ2Nyb3Nzd2luZCc7XG4gICAgICB3aW5kTXVsdGlwbGllciA9IDEuMDI7XG4gICAgICB3YXRlckRyYWluTXVsdCA9IDEuMDtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5mbGVldC5yYXRpb25pbmcpIHtcbiAgICAgIHdhdGVyRHJhaW5NdWx0ICo9IDAuNTtcbiAgICAgIGlmICghdy5pc0NhbG0pIHtcbiAgICAgICAgd2luZE11bHRpcGxpZXIgKj0gMC44NTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5mbGVldC5pblNoYWxsb3cpIHtcbiAgICAgIHdpbmRNdWx0aXBsaWVyICo9IDAuNTU7XG4gICAgfVxuXG4gICAgY29uc3QgYmFzZVNwZWVkID0gODg7IC8vIHdvcmxkIHVuaXRzIHBlciBzZWNvbmRcbiAgICBjb25zdCB0YXJnZXRTcGVlZCA9IHdhbnRzTW92ZSA/IGJhc2VTcGVlZCAqIHdpbmRNdWx0aXBsaWVyIDogMDtcbiAgICB0aGlzLmZsZWV0LnNwZWVkID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuZmxlZXQuc3BlZWQsIHRhcmdldFNwZWVkLCBNYXRoLm1pbigxLCBkdCAqIDQuNSkpO1xuXG4gICAgY29uc3QgbmV4dFggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmZsZWV0LnggKyBoeCAqIHRoaXMuZmxlZXQuc3BlZWQgKiBkdCwgMzAsIFdPUkxEX1cgLSAzMCk7XG4gICAgY29uc3QgbmV4dFkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmZsZWV0LnkgKyBoeSAqIHRoaXMuZmxlZXQuc3BlZWQgKiBkdCwgMzAsIFdPUkxEX0ggLSAzMCk7XG5cbiAgICAvLyBLZWVwIHNoaXAgb2ZmIHNvbGlkIGxhbmQgcG9seWdvbnNcbiAgICBpZiAoIXRoaXMuaXNQb2ludE9uTGFuZChuZXh0WCwgbmV4dFkpKSB7XG4gICAgICB0aGlzLmZsZWV0LnggPSBuZXh0WDtcbiAgICAgIHRoaXMuZmxlZXQueSA9IG5leHRZO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBUcnkgc2xpZGluZyBhbG9uZyBYIG9yIFkgc2VwYXJhdGVseVxuICAgICAgaWYgKCF0aGlzLmlzUG9pbnRPbkxhbmQobmV4dFgsIHRoaXMuZmxlZXQueSkpIHtcbiAgICAgICAgdGhpcy5mbGVldC54ID0gbmV4dFg7XG4gICAgICB9IGVsc2UgaWYgKCF0aGlzLmlzUG9pbnRPbkxhbmQodGhpcy5mbGVldC54LCBuZXh0WSkpIHtcbiAgICAgICAgdGhpcy5mbGVldC55ID0gbmV4dFk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmZsZWV0LnNwZWVkICo9IDAuMjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEcmFpbiBmcmVzaCB3YXRlciBvdmVyIHRpbWUgKGZhc3RlciB3aGVuIG1vdmluZyBvciBmaWdodGluZyBoZWFkd2luZHMpXG4gICAgY29uc3QgYmFzZVdhdGVyRHJhaW4gPSB3YW50c01vdmUgPyAyLjE1IDogMC43NTtcbiAgICBpZiAoIXRoaXMuZmxlZXQucmVmaWxsaW5nKSB7XG4gICAgICB0aGlzLmZsZWV0LndhdGVyID0gTWF0aC5tYXgoMCwgdGhpcy5mbGVldC53YXRlciAtIGJhc2VXYXRlckRyYWluICogd2F0ZXJEcmFpbk11bHQgKiBkdCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZmxlZXQud2F0ZXIgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoJ3dhdGVyJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1dvcmxkSW50ZXJhY3Rpb25zKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyAxLiBGcmVzaC1XYXRlciBSaXZlciBNb3V0aHNcbiAgICBsZXQgbmVhclJpdmVyID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCByaXZlciBvZiBSSVZFUlMpIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuZmxlZXQueCwgdGhpcy5mbGVldC55LCByaXZlci54LCByaXZlci55KTtcbiAgICAgIGlmIChkaXN0IDw9IHJpdmVyLnJlZmlsbFJhZGl1cykge1xuICAgICAgICBuZWFyUml2ZXIgPSB0cnVlO1xuICAgICAgICBpZiAodGhpcy5mbGVldC53YXRlciA8IDEwMCkge1xuICAgICAgICAgIHRoaXMuZmxlZXQud2F0ZXIgPSBNYXRoLm1pbigxMDAsIHRoaXMuZmxlZXQud2F0ZXIgKyAzNCAqIGR0KTtcbiAgICAgICAgICB0aGlzLnJlZmlsbFNmeENvb2xkb3duIC09IGR0O1xuICAgICAgICAgIGlmICh0aGlzLnJlZmlsbFNmeENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMucmVmaWxsU2Z4Q29vbGRvd24gPSAxLjE7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlXYXRlclJlZmlsbCgpO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KGBSZWZpbGxpbmcgZnJlc2ggd2F0ZXIgYXQgJHtyaXZlci5uYW1lfSFgLCAyMDAwKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuZmxlZXQucmVmaWxsaW5nID0gbmVhclJpdmVyO1xuXG4gICAgLy8gMi4gU2hhbGxvdyBEcmFmdCBIYXphcmRzIChCcm9uemUgRGVwdGggUmluZ3MgXHUyMDE0IHdpZGVyICYgZGFuZ2Vyb3VzIGF0IExvdyBUaWRlISlcbiAgICBjb25zdCB0aWRlRmFjdG9yID0gMSAtIHRoaXMud2VhdGhlci5zdGF0ZS50aWRlTGV2ZWw7IC8vIDEuMCBhdCBsb3dlc3QgdGlkZSwgMC4wIGF0IGhpZ2ggdGlkZVxuICAgIGxldCBoaXRTaGFsbG93ID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCBzaG9hbCBvZiBTSE9BTFMpIHtcbiAgICAgIGNvbnN0IGFjdGl2ZVJhZGl1cyA9IHNob2FsLmJhc2VSYWRpdXMgKiAoMC43OCArIHRpZGVGYWN0b3IgKiAwLjM0KTtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuZmxlZXQueCwgdGhpcy5mbGVldC55LCBzaG9hbC54LCBzaG9hbC55KTtcbiAgICAgIGlmIChkaXN0IDw9IGFjdGl2ZVJhZGl1cykge1xuICAgICAgICAvLyBBdCBIaWdoIFRpZGUsIG91dGVyIGVkZ2UgaXMgc2FmZTsgaW5uZXIgY29yZSBvciBMb3cgVGlkZSBzY3JhcGVzIHRoZSBodWxsXG4gICAgICAgIGlmICh0aGlzLndlYXRoZXIuc3RhdGUuaXNMb3dUaWRlIHx8IGRpc3QgPD0gc2hvYWwuYmFzZVJhZGl1cyAqIDAuNjIpIHtcbiAgICAgICAgICBoaXRTaGFsbG93ID0gdHJ1ZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmZsZWV0LmluU2hhbGxvdyA9IGhpdFNoYWxsb3c7XG5cbiAgICBpZiAodGhpcy5zaGFsbG93RGFtYWdlQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLnNoYWxsb3dEYW1hZ2VDb29sZG93biAtPSBkdDtcbiAgICB9XG5cbiAgICBpZiAoaGl0U2hhbGxvdyAmJiB0aGlzLnNoYWxsb3dEYW1hZ2VDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLnNoYWxsb3dEYW1hZ2VDb29sZG93biA9IDEuMTU7XG4gICAgICBjb25zdCBkbWcgPSB0aGlzLndlYXRoZXIuc3RhdGUuaXNMb3dUaWRlID8gMTQgOiA3O1xuICAgICAgdGhpcy5mbGVldC5odWxsID0gTWF0aC5tYXgoMCwgdGhpcy5mbGVldC5odWxsIC0gZG1nKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUh1bGxTY3JhcGUoKTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE2MCwgMC4wMDUpO1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdTaGFsbG93IHJlZWYgc2NyYXBlZCB5b3VyIGh1bGwhIEF2b2lkIHBhbGUgYnJvbnplIHJpbmdzIGF0IExvdyBUaWRlLicsIDI4MDApO1xuICAgICAgdGhpcy50cmlnZ2VyRWR1UG9wdXBPbmNlKCdsb3dfdGlkZScpO1xuXG4gICAgICBpZiAodGhpcy5mbGVldC5odWxsIDw9IDApIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoJ2h1bGwnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFRhcmdldCBQb3J0IERvY2tpbmdcbiAgICBjb25zdCB0YXJnZXRQb3J0ID0gUE9SVFMuZmluZCgocCkgPT4gcC5pZCA9PT0gdGhpcy5hY3RpdmVDb250cmFjdC50b1BvcnRJZCk7XG4gICAgaWYgKHRhcmdldFBvcnQpIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuZmxlZXQueCwgdGhpcy5mbGVldC55LCB0YXJnZXRQb3J0LngsIHRhcmdldFBvcnQueSk7XG4gICAgICBpZiAoZGlzdCA8PSB0YXJnZXRQb3J0LmRvY2tSYWRpdXMpIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZUN1cnJlbnRWb3lhZ2UodGFyZ2V0UG9ydC5uYW1lKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlQ3VycmVudFZveWFnZShwb3J0TmFtZTogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5UG9ydEZhbmZhcmUoKTtcbiAgICB0aGlzLnZveWFnZXNDb21wbGV0ZWQgKz0gMTtcbiAgICB0aGlzLmdvbGQgKz0gdGhpcy5hY3RpdmVDb250cmFjdC5yZXdhcmRHb2xkO1xuICAgIHRoaXMucmVwdXRhdGlvbiArPSAxMDA7XG5cbiAgICAvLyBSZXN1cHBseSB3YXRlciAmIHJlcGFpciBodWxsIGluIGhhcmJvclxuICAgIHRoaXMuZmxlZXQud2F0ZXIgPSAxMDA7XG4gICAgdGhpcy5mbGVldC5odWxsID0gTWF0aC5taW4oMTAwLCB0aGlzLmZsZWV0Lmh1bGwgKyA0NSk7XG4gICAgdGhpcy53YXlwb2ludHMgPSBbXTtcblxuICAgIGNvbnN0IGp1c3RGaW5pc2hlZElkID0gdGhpcy5hY3RpdmVDb250cmFjdC5pZDtcblxuICAgIC8vIEFkdmFuY2UgdG8gbmV4dCBjb250cmFjdCAob3IgbG9vcCBuZXcgc2Vhc29uYWwgdHJhZGUgY29udHJhY3RzIGFmdGVyIFZveWFnZSAzKVxuICAgIGlmICh0aGlzLnZveWFnZUluZGV4IDwgVk9ZQUdFX0NPTlRSQUNUUy5sZW5ndGggLSAxKSB7XG4gICAgICB0aGlzLnZveWFnZUluZGV4ICs9IDE7XG4gICAgICB0aGlzLmFjdGl2ZUNvbnRyYWN0ID0gVk9ZQUdFX0NPTlRSQUNUU1t0aGlzLnZveWFnZUluZGV4XTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gQWx0ZXJuYXRlIENvcm9tYW5kZWwgPC0+IFNyaXZpamF5YSBlbmRsZXNzIHRyYWRlIGNvbnRyYWN0c1xuICAgICAgY29uc3QgYXRFYXN0ID0gdGhpcy5hY3RpdmVDb250cmFjdC50b1BvcnRJZCA9PT0gJ2tlZGFoJyB8fCB0aGlzLmFjdGl2ZUNvbnRyYWN0LnRvUG9ydElkID09PSAncGFsZW1iYW5nJyB8fCB0aGlzLmFjdGl2ZUNvbnRyYWN0LnRvUG9ydElkID09PSAndGVtYXNlayc7XG4gICAgICBjb25zdCBuZXh0RnJvbSA9IHRoaXMuYWN0aXZlQ29udHJhY3QudG9Qb3J0SWQ7XG4gICAgICBjb25zdCBuZXh0VG8gPSBhdEVhc3QgPyAna2F2ZXJpcGF0dGluYW0nIDogJ3RlbWFzZWsnO1xuICAgICAgdGhpcy5hY3RpdmVDb250cmFjdCA9IHtcbiAgICAgICAgaWQ6IHRoaXMudm95YWdlc0NvbXBsZXRlZCArIDEsXG4gICAgICAgIGZyb21Qb3J0SWQ6IG5leHRGcm9tLFxuICAgICAgICB0b1BvcnRJZDogbmV4dFRvLFxuICAgICAgICB0aXRsZTogYXRFYXN0XG4gICAgICAgICAgPyBgVm95YWdlICR7dGhpcy52b3lhZ2VzQ29tcGxldGVkICsgMX06IFJldHVybiB0byBLYXZlcmlwYXR0aW5hbWBcbiAgICAgICAgICA6IGBWb3lhZ2UgJHt0aGlzLnZveWFnZXNDb21wbGV0ZWQgKyAxfTogTWFsYWNjYSBTdHJhaXQgR3VpbGQgUnVuYCxcbiAgICAgICAgY2FyZ286IGF0RWFzdCA/ICdTYW5kYWx3b29kLCBDbG92ZXMgJiBTaWxrJyA6ICdDaG9sYSBUZXh0aWxlcyAmIFBlYXJscycsXG4gICAgICAgIGlkZWFsUGhhc2U6IGF0RWFzdCA/ICduZV9tb25zb29uJyA6ICdzd19tb25zb29uJyxcbiAgICAgICAgcmV3YXJkR29sZDogNDAwLFxuICAgICAgICBoaW50OiBhdEVhc3RcbiAgICAgICAgICA/ICdSaWRlIHRoZSBOb3J0aGVhc3QgTW9uc29vbiBzb3V0aHdlc3QgYWNyb3NzIHRoZSBCYXkgb2YgQmVuZ2FsISdcbiAgICAgICAgICA6ICdSaWRlIHRoZSBTb3V0aHdlc3QgTW9uc29vbiBub3J0aGVhc3QgdG93YXJkIHRoZSBNYWxhY2NhIFN0cmFpdCEnLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBQb3AgdXAgZWR1Y2F0aW9uYWwgbWlsZXN0b25lIG9yIEdyYW5kIEV4cGVkaXRpb24gdmljdG9yeVxuICAgIGlmIChqdXN0RmluaXNoZWRJZCA9PT0gMSAmJiAhdGhpcy5zZWVuUG9wdXBzLmhhcygndHJhZGVfZ3VpbGQnKSkge1xuICAgICAgdGhpcy50cmlnZ2VyRWR1UG9wdXBPbmNlKCd0cmFkZV9ndWlsZCcpO1xuICAgIH0gZWxzZSBpZiAoanVzdEZpbmlzaGVkSWQgPT09IDMgJiYgdGhpcy52b3lhZ2VzQ29tcGxldGVkID09PSAzKSB7XG4gICAgICB0aGlzLm1vZGFsUGF1c2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuaHVkLnNob3dWaWN0b3J5KHRoaXMuZ29sZCwgdGhpcy52b3lhZ2VzQ29tcGxldGVkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KFxuICAgICAgICBgQXJyaXZlZCBhdCAke3BvcnROYW1lfSEgKyR7dGhpcy5hY3RpdmVDb250cmFjdC5yZXdhcmRHb2xkfSBHb2xkLiBXYXRlciAmIGh1bGwgcmVzdXBwbGllZCFgLFxuICAgICAgICAzODAwXG4gICAgICApO1xuICAgIH1cblxuICAgIHRoaXMuc3luY0h1ZEltbWVkaWF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyR2FtZU92ZXIocmVhc29uOiAnd2F0ZXInIHwgJ2h1bGwnKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuYXVkaW8ucGxheUFsZXJ0Q2hpbWUoKTtcbiAgICB0aGlzLmh1ZC5zaG93R2FtZU92ZXIocmVhc29uLCB0aGlzLmdvbGQsIHRoaXMudm95YWdlc0NvbXBsZXRlZCk7XG4gICAgdGhpcy5zeW5jSHVkSW1tZWRpYXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJFZHVQb3B1cE9uY2Uoa2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuUG9wdXBzLmhhcyhrZXkpKSByZXR1cm47XG4gICAgY29uc3Qgc3BlYyA9IEVEVV9QT1BVUFNba2V5XTtcbiAgICBpZiAoIXNwZWMpIHJldHVybjtcbiAgICB0aGlzLnNlZW5Qb3B1cHMuYWRkKGtleSk7XG4gICAgdGhpcy5tb2RhbFBhdXNlZCA9IHRydWU7XG4gICAgdGhpcy5odWQuc2hvd0VkdVBvcHVwKHNwZWMpO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLSBEWU5BTUlDIFJFTkRFUklORyAtLS0tLS0tLS0tXG5cbiAgcHJpdmF0ZSB1cGRhdGVXaW5kUGFydGljbGVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy53ZWF0aGVyLnN0YXRlO1xuICAgIGNvbnN0IHNwZWVkID0gdy5pc0NhbG0gPyAxMiA6IDEyMCAqIHcud2luZFNwZWVkO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLndpbmRQYXJ0aWNsZXMpIHtcbiAgICAgIHAuYWdlICs9IGR0O1xuICAgICAgcC54ICs9IHcud2luZERpclggKiBzcGVlZCAqIHAuc3BlZWRTY2FsZSAqIGR0O1xuICAgICAgcC55ICs9IHcud2luZERpclkgKiBzcGVlZCAqIHAuc3BlZWRTY2FsZSAqIGR0O1xuXG4gICAgICBpZiAocC5hZ2UgPj0gcC5tYXhBZ2UgfHwgcC54IDwgLTYwIHx8IHAueCA+IFdPUkxEX1cgKyA2MCB8fCBwLnkgPCAtNjAgfHwgcC55ID4gV09STERfSCArIDYwKSB7XG4gICAgICAgIHAueCA9IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XO1xuICAgICAgICBwLnkgPSBNYXRoLnJhbmRvbSgpICogV09STERfSDtcbiAgICAgICAgcC5hZ2UgPSAwO1xuICAgICAgICBwLm1heEFnZSA9IDIuMCArIE1hdGgucmFuZG9tKCkgKiAxLjg7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXYWtlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoZHQgPiAwICYmIHRoaXMuZmxlZXQuc3BlZWQgPiAxOCkge1xuICAgICAgdGhpcy53YWtlU3Bhd25BY2MgKz0gZHQ7XG4gICAgICBpZiAodGhpcy53YWtlU3Bhd25BY2MgPj0gMC4wOCkge1xuICAgICAgICB0aGlzLndha2VTcGF3bkFjYyA9IDA7XG4gICAgICAgIGNvbnN0IGJhY2tYID0gdGhpcy5mbGVldC54IC0gTWF0aC5jb3ModGhpcy5mbGVldC5oZWFkaW5nKSAqIDI2O1xuICAgICAgICBjb25zdCBiYWNrWSA9IHRoaXMuZmxlZXQueSAtIE1hdGguc2luKHRoaXMuZmxlZXQuaGVhZGluZykgKiAyNjtcbiAgICAgICAgdGhpcy53YWtlRG90cy5wdXNoKHtcbiAgICAgICAgICB4OiBiYWNrWCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDYsXG4gICAgICAgICAgeTogYmFja1kgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA2LFxuICAgICAgICAgIGFscGhhOiAwLjY1LFxuICAgICAgICAgIHJhZGl1czogNC41LFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IHRoaXMud2FrZURvdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMud2FrZURvdHNbaV07XG4gICAgICBkb3QuYWxwaGEgLT0gZHQgKiAwLjQyO1xuICAgICAgZG90LnJhZGl1cyArPSBkdCAqIDQuNTtcbiAgICAgIGlmIChkb3QuYWxwaGEgPD0gMCkge1xuICAgICAgICB0aGlzLndha2VEb3RzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckR5bmFtaWNMYXllcnMoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMud2VhdGhlci5zdGF0ZTtcblxuICAgIC8vIDEuIEJyb256ZSBEZXB0aCBSaW5ncyAoc2hpZnQgdG8gYSBsaWdodGVyIHBhbGUtZ29sZCBzaGFkZSBhdCBMb3cgVGlkZSEpXG4gICAgdGhpcy5kZXB0aFJpbmdzR2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgdGlkZUZhY3RvciA9IDEgLSB3LnRpZGVMZXZlbDsgLy8gMSA9IExvdyBUaWRlLCAwID0gSGlnaCBUaWRlXG4gICAgLy8gSW50ZXJwb2xhdGUgcmluZyBjb2xvciBmcm9tIGRlZXAgYnVybmlzaGVkIGJyb256ZSAoSGlnaCBUaWRlKSB0byBicmlnaHQgcGFsZSBnb2xkIChMb3cgVGlkZSlcbiAgICBjb25zdCByaW5nQ29sb3IgPSBQaGFzZXIuRGlzcGxheS5Db2xvci5JbnRlcnBvbGF0ZS5Db2xvcldpdGhDb2xvcihcbiAgICAgIFBoYXNlci5EaXNwbGF5LkNvbG9yLlZhbHVlVG9Db2xvcigweDhhNWQyOSksXG4gICAgICBQaGFzZXIuRGlzcGxheS5Db2xvci5WYWx1ZVRvQ29sb3IoMHhmNmQ4OGUpLFxuICAgICAgMTAwLFxuICAgICAgTWF0aC5yb3VuZCh0aWRlRmFjdG9yICogMTAwKVxuICAgICk7XG4gICAgY29uc3QgcmluZ0hleCA9IFBoYXNlci5EaXNwbGF5LkNvbG9yLkdldENvbG9yKHJpbmdDb2xvci5yLCByaW5nQ29sb3IuZywgcmluZ0NvbG9yLmIpO1xuICAgIGNvbnN0IHJpbmdBbHBoYSA9IDAuNDYgKyB0aWRlRmFjdG9yICogMC40NDtcblxuICAgIGZvciAoY29uc3Qgc2hvYWwgb2YgU0hPQUxTKSB7XG4gICAgICBjb25zdCBvdXRlclIgPSBzaG9hbC5iYXNlUmFkaXVzICogKDAuNzggKyB0aWRlRmFjdG9yICogMC4zNCk7XG4gICAgICBjb25zdCBtaWRSID0gb3V0ZXJSICogMC42ODtcbiAgICAgIGNvbnN0IGlubmVyUiA9IG91dGVyUiAqIDAuMzg7XG5cbiAgICAgIC8vIFN1YnRsZSBzaGFsbG93IHNhbmQgZ2xvdyBmaWxsIGR1cmluZyBMb3cgVGlkZVxuICAgICAgdGhpcy5kZXB0aFJpbmdzR2Z4LmZpbGxTdHlsZShyaW5nSGV4LCAwLjEgKyB0aWRlRmFjdG9yICogMC4xOCk7XG4gICAgICB0aGlzLmRlcHRoUmluZ3NHZnguZmlsbENpcmNsZShzaG9hbC54LCBzaG9hbC55LCBvdXRlclIpO1xuXG4gICAgICAvLyBDb25jZW50cmljIGJyb256ZSBkZXB0aCByaW5nc1xuICAgICAgdGhpcy5kZXB0aFJpbmdzR2Z4LmxpbmVTdHlsZSgyLjgsIHJpbmdIZXgsIHJpbmdBbHBoYSk7XG4gICAgICB0aGlzLmRlcHRoUmluZ3NHZnguc3Ryb2tlQ2lyY2xlKHNob2FsLngsIHNob2FsLnksIG91dGVyUik7XG4gICAgICB0aGlzLmRlcHRoUmluZ3NHZngubGluZVN0eWxlKDIuMCwgcmluZ0hleCwgcmluZ0FscGhhICogMC44OCk7XG4gICAgICB0aGlzLmRlcHRoUmluZ3NHZnguc3Ryb2tlQ2lyY2xlKHNob2FsLngsIHNob2FsLnksIG1pZFIpO1xuICAgICAgdGhpcy5kZXB0aFJpbmdzR2Z4LmxpbmVTdHlsZSgxLjUsIHJpbmdIZXgsIHJpbmdBbHBoYSAqIDAuNzIpO1xuICAgICAgdGhpcy5kZXB0aFJpbmdzR2Z4LnN0cm9rZUNpcmNsZShzaG9hbC54LCBzaG9hbC55LCBpbm5lclIpO1xuICAgIH1cblxuICAgIC8vIEFsc28gZHJhdyBzdWJ0bGUgY29hc3RhbCBicm9uemUgZGVwdGggY29udG91ciBoYWxvIGFyb3VuZCByaXZlciBtb3V0aHNcbiAgICBmb3IgKGNvbnN0IHJpdmVyIG9mIFJJVkVSUykge1xuICAgICAgdGhpcy5kZXB0aFJpbmdzR2Z4LmxpbmVTdHlsZSgxLjgsIDB4NmNlMGViLCAwLjM1ICsgMC4xNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyLjUpKTtcbiAgICAgIHRoaXMuZGVwdGhSaW5nc0dmeC5zdHJva2VDaXJjbGUocml2ZXIueCwgcml2ZXIueSwgcml2ZXIucmVmaWxsUmFkaXVzICogMC43OCk7XG4gICAgfVxuXG4gICAgLy8gMi4gQW5pbWF0ZWQgU2Vhc29uYWwgV2luZCBTdHJlYW1saW5lcyAmIEFycm93aGVhZHNcbiAgICB0aGlzLndpbmRHZnguY2xlYXIoKTtcbiAgICBjb25zdCB3aW5kQWxwaGFCYXNlID0gdy5pc0NhbG0gPyAwLjE2IDogMC42NDtcbiAgICBjb25zdCB3aW5kQ29sb3IgPSB3LnBoYXNlID09PSAnc3dfbW9uc29vbicgPyAweGY1ZDY4ZSA6IHcucGhhc2UgPT09ICduZV9tb25zb29uJyA/IDB4YTNlZWY1IDogMHhlNWNmYTc7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy53aW5kUGFydGljbGVzKSB7XG4gICAgICBjb25zdCBsaWZlUmF0aW8gPSBNYXRoLnNpbigocC5hZ2UgLyBwLm1heEFnZSkgKiBNYXRoLlBJKTtcbiAgICAgIGNvbnN0IGFscGhhID0gd2luZEFscGhhQmFzZSAqIGxpZmVSYXRpbztcbiAgICAgIGlmIChhbHBoYSA8PSAwLjAzKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgdGFpbFggPSBwLnggLSB3LndpbmREaXJYICogcC5sZW5ndGg7XG4gICAgICBjb25zdCB0YWlsWSA9IHAueSAtIHcud2luZERpclkgKiBwLmxlbmd0aDtcblxuICAgICAgdGhpcy53aW5kR2Z4LmxpbmVTdHlsZSgyLjQsIHdpbmRDb2xvciwgYWxwaGEpO1xuICAgICAgdGhpcy53aW5kR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy53aW5kR2Z4Lm1vdmVUbyh0YWlsWCwgdGFpbFkpO1xuICAgICAgdGhpcy53aW5kR2Z4LmxpbmVUbyhwLngsIHAueSk7XG4gICAgICB0aGlzLndpbmRHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBUaW55IGFycm93aGVhZCBhdCB0aXBcbiAgICAgIGlmICghdy5pc0NhbG0pIHtcbiAgICAgICAgY29uc3QgYW5nID0gTWF0aC5hdGFuMih3LndpbmREaXJZLCB3LndpbmREaXJYKTtcbiAgICAgICAgY29uc3QgaGVhZExlbiA9IDcuNTtcbiAgICAgICAgdGhpcy53aW5kR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLndpbmRHZngubW92ZVRvKHAueCwgcC55KTtcbiAgICAgICAgdGhpcy53aW5kR2Z4LmxpbmVUbyhwLnggLSBNYXRoLmNvcyhhbmcgLSAwLjUpICogaGVhZExlbiwgcC55IC0gTWF0aC5zaW4oYW5nIC0gMC41KSAqIGhlYWRMZW4pO1xuICAgICAgICB0aGlzLndpbmRHZngubW92ZVRvKHAueCwgcC55KTtcbiAgICAgICAgdGhpcy53aW5kR2Z4LmxpbmVUbyhwLnggLSBNYXRoLmNvcyhhbmcgKyAwLjUpICogaGVhZExlbiwgcC55IC0gTWF0aC5zaW4oYW5nICsgMC41KSAqIGhlYWRMZW4pO1xuICAgICAgICB0aGlzLndpbmRHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIERlc3RpbmF0aW9uIFBvcnQgUHVsc2luZyBCZWFjb25cbiAgICB0aGlzLmJlYWNvbkdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHRhcmdldFBvcnQgPSBQT1JUUy5maW5kKChwKSA9PiBwLmlkID09PSB0aGlzLmFjdGl2ZUNvbnRyYWN0LnRvUG9ydElkKTtcbiAgICBpZiAodGFyZ2V0UG9ydCkge1xuICAgICAgY29uc3QgcHVsc2UgPSAodGhpcy5hbmltVGltZSAqIDAuODUpICUgMTtcbiAgICAgIGNvbnN0IHIgPSAzNCArIHB1bHNlICogMzg7XG4gICAgICB0aGlzLmJlYWNvbkdmeC5saW5lU3R5bGUoMywgMHhmN2Q2ODMsICgxIC0gcHVsc2UpICogMC44NSk7XG4gICAgICB0aGlzLmJlYWNvbkdmeC5zdHJva2VDaXJjbGUodGFyZ2V0UG9ydC54LCB0YXJnZXRQb3J0LnksIHIpO1xuICAgICAgdGhpcy5iZWFjb25HZngubGluZVN0eWxlKDIsIDB4ZjdkNjgzLCAwLjcpO1xuICAgICAgdGhpcy5iZWFjb25HZnguc3Ryb2tlQ2lyY2xlKHRhcmdldFBvcnQueCwgdGFyZ2V0UG9ydC55LCA0NCk7XG4gICAgfVxuXG4gICAgLy8gNC4gUGxvdHRlZCBXYXlwb2ludCBSb3V0ZSBMaW5lXG4gICAgdGhpcy5yb3V0ZUdmeC5jbGVhcigpO1xuICAgIGlmICh0aGlzLndheXBvaW50cy5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZjRkMjg0LCAwLjgpO1xuICAgICAgdGhpcy5yb3V0ZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMucm91dGVHZngubW92ZVRvKHRoaXMuZmxlZXQueCwgdGhpcy5mbGVldC55KTtcbiAgICAgIGZvciAoY29uc3Qgd3Agb2YgdGhpcy53YXlwb2ludHMpIHtcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5saW5lVG8od3AueCwgd3AueSk7XG4gICAgICB9XG4gICAgICB0aGlzLnJvdXRlR2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgZm9yIChjb25zdCB3cCBvZiB0aGlzLndheXBvaW50cykge1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LmZpbGxTdHlsZSgweGY0ZDI4NCwgMC45KTtcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5maWxsQ2lyY2xlKHdwLngsIHdwLnksIDUuNSk7XG4gICAgICAgIHRoaXMucm91dGVHZngubGluZVN0eWxlKDEuNSwgMHgxZTEzMDcsIDAuODUpO1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LnN0cm9rZUNpcmNsZSh3cC54LCB3cC55LCA1LjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFNoaXAgV2FrZSBGb2FtXG4gICAgdGhpcy53YWtlR2Z4LmNsZWFyKCk7XG4gICAgY29uc3Qgd2FrZUNvbG9yID0gdGhpcy5mbGVldC53aW5kQWxpZ25tZW50ID09PSAndGFpbHdpbmQnID8gMHhmNmUyYWQgOiAweGQyZjRmNztcbiAgICBmb3IgKGNvbnN0IGRvdCBvZiB0aGlzLndha2VEb3RzKSB7XG4gICAgICB0aGlzLndha2VHZngubGluZVN0eWxlKDEuNiwgd2FrZUNvbG9yLCBkb3QuYWxwaGEpO1xuICAgICAgdGhpcy53YWtlR2Z4LnN0cm9rZUNpcmNsZShkb3QueCwgZG90LnksIGRvdC5yYWRpdXMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaXNQb2ludE9uTGFuZCh4OiBudW1iZXIsIHk6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGZvciAoY29uc3QgbGFuZCBvZiBMQU5ETUFTU0VTKSB7XG4gICAgICBpZiAodGhpcy5wb2ludEluUG9seWdvbih4LCB5LCBsYW5kLnBvaW50cykpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgcG9pbnRJblBvbHlnb24oeDogbnVtYmVyLCB5OiBudW1iZXIsIHBvbHk6IFZlYzJbXSk6IGJvb2xlYW4ge1xuICAgIGxldCBpbnNpZGUgPSBmYWxzZTtcbiAgICBmb3IgKGxldCBpID0gMCwgaiA9IHBvbHkubGVuZ3RoIC0gMTsgaSA8IHBvbHkubGVuZ3RoOyBqID0gaSsrKSB7XG4gICAgICBjb25zdCB4aSA9IHBvbHlbaV0ueDtcbiAgICAgIGNvbnN0IHlpID0gcG9seVtpXS55O1xuICAgICAgY29uc3QgeGogPSBwb2x5W2pdLng7XG4gICAgICBjb25zdCB5aiA9IHBvbHlbal0ueTtcbiAgICAgIGNvbnN0IGludGVyc2VjdCA9XG4gICAgICAgIHlpID4geSAhPT0geWogPiB5ICYmIHggPCAoKHhqIC0geGkpICogKHkgLSB5aSkpIC8gKHlqIC0geWkgKyAwLjAwMDAxKSArIHhpO1xuICAgICAgaWYgKGludGVyc2VjdCkgaW5zaWRlID0gIWluc2lkZTtcbiAgICB9XG4gICAgcmV0dXJuIGluc2lkZTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0h1ZEltbWVkaWF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaHVkIHx8ICF0aGlzLndlYXRoZXIpIHJldHVybjtcbiAgICB0aGlzLmh1ZC51cGRhdGVIdWQoXG4gICAgICB0aGlzLndlYXRoZXIuc3RhdGUsXG4gICAgICB0aGlzLmZsZWV0LFxuICAgICAgdGhpcy5hY3RpdmVDb250cmFjdCxcbiAgICAgIHRoaXMuZ29sZCxcbiAgICAgIHRoaXMudm95YWdlc0NvbXBsZXRlZCxcbiAgICAgIHRoaXMucGF1c2VkLFxuICAgICAgdGhpcy5zaW1TcGVlZFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhdGVTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW5TdGF0ZSxcbiAgICAgIHNjb3JlOiB0aGlzLmdvbGQsXG4gICAgICBsaXZlczogdGhpcy5mbGVldC5odWxsID4gMCAmJiB0aGlzLmZsZWV0LndhdGVyID4gMCA/IDEgOiAwLFxuICAgICAgdm95YWdlSW5kZXg6IHRoaXMudm95YWdlSW5kZXgsXG4gICAgICB2b3lhZ2VzQ29tcGxldGVkOiB0aGlzLnZveWFnZXNDb21wbGV0ZWQsXG4gICAgICByZXB1dGF0aW9uOiB0aGlzLnJlcHV0YXRpb24sXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkIHx8IHRoaXMubW9kYWxQYXVzZWQsXG4gICAgICBzaW1TcGVlZDogdGhpcy5zaW1TcGVlZCxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHRoaXMuZmxlZXQueCksXG4gICAgICAgIHk6IE1hdGgucm91bmQodGhpcy5mbGVldC55KSxcbiAgICAgICAgd2F0ZXI6IE1hdGgucm91bmQodGhpcy5mbGVldC53YXRlciksXG4gICAgICAgIGh1bGw6IE1hdGgucm91bmQodGhpcy5mbGVldC5odWxsKSxcbiAgICAgICAgcmF0aW9uaW5nOiB0aGlzLmZsZWV0LnJhdGlvbmluZyxcbiAgICAgICAgd2luZEFsaWdubWVudDogdGhpcy5mbGVldC53aW5kQWxpZ25tZW50LFxuICAgICAgfSxcbiAgICAgIHdlYXRoZXI6IHtcbiAgICAgICAgbW9udGg6IHRoaXMud2VhdGhlciA/IHRoaXMud2VhdGhlci5zdGF0ZS5tb250aE5hbWUgOiAnTWF5JyxcbiAgICAgICAgcGhhc2U6IHRoaXMud2VhdGhlciA/IHRoaXMud2VhdGhlci5zdGF0ZS5waGFzZSA6ICdzd19tb25zb29uJyxcbiAgICAgICAgaXNDYWxtOiB0aGlzLndlYXRoZXIgPyB0aGlzLndlYXRoZXIuc3RhdGUuaXNDYWxtIDogZmFsc2UsXG4gICAgICAgIGlzTG93VGlkZTogdGhpcy53ZWF0aGVyID8gdGhpcy53ZWF0aGVyLnN0YXRlLmlzTG93VGlkZSA6IGZhbHNlLFxuICAgICAgfSxcbiAgICAgIHRhcmdldFBvcnRJZDogdGhpcy5hY3RpdmVDb250cmFjdC50b1BvcnRJZCxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgRWR1UG9wdXBTcGVjLFxuICBHbG9zc2FyeUVudHJ5LFxuICBMYW5kbWFzc1BvbHlnb24sXG4gIFBvcnROb2RlLFxuICBSaXZlck5vZGUsXG4gIFNob2FsWm9uZSxcbiAgVHV0b3JpYWxTdGVwLFxuICBWb3lhZ2VDb250cmFjdCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfVyA9IDIwMDA7XG5leHBvcnQgY29uc3QgV09STERfSCA9IDEyODA7XG5cbmV4cG9ydCBjb25zdCBMQU5ETUFTU0VTOiBMYW5kbWFzc1BvbHlnb25bXSA9IFtcbiAgLy8gU291dGggSW5kaWEgJiBDb3JvbWFuZGVsIENvYXN0IChXZXN0KVxuICB7XG4gICAgaWQ6ICdjb3JvbWFuZGVsJyxcbiAgICBuYW1lOiAnQ09ST01BTkRFTCBDT0FTVCcsXG4gICAgbGFiZWxQb3M6IHsgeDogMTc1LCB5OiA2OTAgfSxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogMCwgeTogMCB9LFxuICAgICAgeyB4OiA0NzAsIHk6IDAgfSxcbiAgICAgIHsgeDogNDMwLCB5OiAxODUgfSxcbiAgICAgIHsgeDogMzgwLCB5OiAzNzAgfSxcbiAgICAgIHsgeDogMzUwLCB5OiA1NTAgfSxcbiAgICAgIHsgeDogMzQ1LCB5OiA3NDAgfSxcbiAgICAgIHsgeDogMzI1LCB5OiA4OTAgfSxcbiAgICAgIHsgeDogMjU1LCB5OiAxMDMwIH0sXG4gICAgICB7IHg6IDE4MCwgeTogMTEyMCB9LFxuICAgICAgeyB4OiAwLCB5OiAxMTQwIH0sXG4gICAgXSxcbiAgfSxcbiAgLy8gU3JpIExhbmthIC8gSWxhbSAoU291dGh3ZXN0KVxuICB7XG4gICAgaWQ6ICdzcmlfbGFua2EnLFxuICAgIG5hbWU6ICdJTEFNJyxcbiAgICBsYWJlbFBvczogeyB4OiA0MTIsIHk6IDEwNzUgfSxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogMzg1LCB5OiA5NzUgfSxcbiAgICAgIHsgeDogNDM1LCB5OiA5OTUgfSxcbiAgICAgIHsgeDogNDY1LCB5OiAxMDY1IH0sXG4gICAgICB7IHg6IDQ0OCwgeTogMTE1NSB9LFxuICAgICAgeyB4OiAzOTIsIHk6IDExNzUgfSxcbiAgICAgIHsgeDogMzU1LCB5OiAxMTEwIH0sXG4gICAgICB7IHg6IDM2MCwgeTogMTAyNSB9LFxuICAgIF0sXG4gIH0sXG4gIC8vIE5vcnRoZXJuIEJheSAvIEJlbmdhbCAmIEFyYWthbiBDb2FzdCAoTm9ydGgpXG4gIHtcbiAgICBpZDogJ2FyYWthbicsXG4gICAgbmFtZTogJ0FSQUtBTiAmIElSUkFXQUREWScsXG4gICAgbGFiZWxQb3M6IHsgeDogMTE2MCwgeTogMTEwIH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDQ3MCwgeTogMCB9LFxuICAgICAgeyB4OiAyMDAwLCB5OiAwIH0sXG4gICAgICB7IHg6IDIwMDAsIHk6IDI0MCB9LFxuICAgICAgeyB4OiAxNjIwLCB5OiAyNTAgfSxcbiAgICAgIHsgeDogMTQ3MCwgeTogMjEwIH0sXG4gICAgICB7IHg6IDEzMjAsIHk6IDI0NSB9LFxuICAgICAgeyB4OiAxMTQwLCB5OiAyMDUgfSxcbiAgICAgIHsgeDogOTYwLCB5OiAxODAgfSxcbiAgICAgIHsgeDogNzYwLCB5OiAxNDUgfSxcbiAgICAgIHsgeDogNTYwLCB5OiAxMjAgfSxcbiAgICBdLFxuICB9LFxuICAvLyBNYWxheSBQZW5pbnN1bGEgLyBLZWRhaCAmIE1hbGFjY2EgU3RyYWl0IChFYXN0KVxuICB7XG4gICAgaWQ6ICdtYWxheScsXG4gICAgbmFtZTogJ01BTEFZIFBFTklOU1VMQScsXG4gICAgbGFiZWxQb3M6IHsgeDogMTgwNSwgeTogNjAwIH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDE2MjAsIHk6IDI0NSB9LFxuICAgICAgeyB4OiAyMDAwLCB5OiAyMzUgfSxcbiAgICAgIHsgeDogMjAwMCwgeTogMTA3MCB9LFxuICAgICAgeyB4OiAxODUwLCB5OiAxMDQ1IH0sXG4gICAgICB7IHg6IDE3NTAsIHk6IDkyMCB9LFxuICAgICAgeyB4OiAxNjkwLCB5OiA3ODAgfSxcbiAgICAgIHsgeDogMTY0MCwgeTogNjQwIH0sXG4gICAgICB7IHg6IDE2MTUsIHk6IDQ3MCB9LFxuICAgICAgeyB4OiAxNTgwLCB5OiAzNDAgfSxcbiAgICBdLFxuICB9LFxuICAvLyBTdW1hdHJhIC8gU3JpdmlqYXlhIChTb3V0aGVhc3QpXG4gIHtcbiAgICBpZDogJ3N1bWF0cmEnLFxuICAgIG5hbWU6ICdTUklWSUpBWUEgKFNVTUFUUkEpJyxcbiAgICBsYWJlbFBvczogeyB4OiAxNTE1LCB5OiAxMTYwIH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDEyNDUsIHk6IDk0NSB9LFxuICAgICAgeyB4OiAxMzcwLCB5OiA5NjUgfSxcbiAgICAgIHsgeDogMTUyMCwgeTogMTAzNSB9LFxuICAgICAgeyB4OiAxNjgwLCB5OiAxMTM1IH0sXG4gICAgICB7IHg6IDE3NzAsIHk6IDEyODAgfSxcbiAgICAgIHsgeDogMTMyMCwgeTogMTI4MCB9LFxuICAgICAgeyB4OiAxMjM1LCB5OiAxMTEwIH0sXG4gICAgICB7IHg6IDEyMDUsIHk6IDEwMTUgfSxcbiAgICBdLFxuICB9LFxuICAvLyBOb3J0aCBBbmRhbWFuIElzbGFuZFxuICB7XG4gICAgaWQ6ICdhbmRhbWFuX25vcnRoJyxcbiAgICBuYW1lOiAnQU5EQU1BTicsXG4gICAgbGFiZWxQb3M6IHsgeDogMTA4NSwgeTogNDI1IH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDEwNDUsIHk6IDQ0NSB9LFxuICAgICAgeyB4OiAxMDk1LCB5OiA0NjAgfSxcbiAgICAgIHsgeDogMTEwNSwgeTogNTQ1IH0sXG4gICAgICB7IHg6IDEwNjgsIHk6IDU4NSB9LFxuICAgICAgeyB4OiAxMDM1LCB5OiA1NDAgfSxcbiAgICBdLFxuICB9LFxuICAvLyBMaXR0bGUgQW5kYW1hbiBJc2xhbmRcbiAge1xuICAgIGlkOiAnYW5kYW1hbl9zb3V0aCcsXG4gICAgbmFtZTogJycsXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDEwNjUsIHk6IDYzNSB9LFxuICAgICAgeyB4OiAxMTA4LCB5OiA2NTAgfSxcbiAgICAgIHsgeDogMTEwMCwgeTogNzEwIH0sXG4gICAgICB7IHg6IDEwNTgsIHk6IDY5NSB9LFxuICAgIF0sXG4gIH0sXG4gIC8vIEdyZWF0IE5pY29iYXIgSXNsYW5kXG4gIHtcbiAgICBpZDogJ25pY29iYXInLFxuICAgIG5hbWU6ICdOSUNPQkFSJyxcbiAgICBsYWJlbFBvczogeyB4OiAxMTMwLCB5OiA5MDIgfSxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogMTEwNSwgeTogNzg1IH0sXG4gICAgICB7IHg6IDExNTIsIHk6IDc5OCB9LFxuICAgICAgeyB4OiAxMTYyLCB5OiA4NjggfSxcbiAgICAgIHsgeDogMTExNSwgeTogODc4IH0sXG4gICAgICB7IHg6IDEwOTUsIHk6IDgzMiB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUE9SVFM6IFBvcnROb2RlW10gPSBbXG4gIHtcbiAgICBpZDogJ25hZ2FwYXR0aW5hbScsXG4gICAgbmFtZTogJ05hZ2FwYXR0aW5hbScsXG4gICAgc3VidGl0bGU6ICdDaG9sYSBSb3lhbCBIYXJib3InLFxuICAgIGtpbmQ6ICdjb3JvbWFuZGVsJyxcbiAgICB4OiAzNzIsXG4gICAgeTogODMwLFxuICAgIGRvY2tSYWRpdXM6IDY0LFxuICB9LFxuICB7XG4gICAgaWQ6ICdrYXZlcmlwYXR0aW5hbScsXG4gICAgbmFtZTogJ0thdmVyaXBhdHRpbmFtJyxcbiAgICBzdWJ0aXRsZTogJ0Nvcm9tYW5kZWwgU3BpY2UgUG9ydCcsXG4gICAga2luZDogJ2Nvcm9tYW5kZWwnLFxuICAgIHg6IDM3OCxcbiAgICB5OiA2NjAsXG4gICAgZG9ja1JhZGl1czogNjIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hbWFsbGFwdXJhbScsXG4gICAgbmFtZTogJ01hbWFsbGFwdXJhbScsXG4gICAgc3VidGl0bGU6ICdOb3J0aGVybiBDaG9sYSBQb3J0JyxcbiAgICBraW5kOiAnY29yb21hbmRlbCcsXG4gICAgeDogMzkyLFxuICAgIHk6IDQ4NSxcbiAgICBkb2NrUmFkaXVzOiA2MixcbiAgfSxcbiAge1xuICAgIGlkOiAna2VkYWgnLFxuICAgIG5hbWU6ICdLZWRhaCAoS2FkYXJhbSknLFxuICAgIHN1YnRpdGxlOiAnTWFsYWNjYSBUcmFkZSBHdWlsZCcsXG4gICAga2luZDogJ3NyaXZpamF5YScsXG4gICAgeDogMTYyMCxcbiAgICB5OiA2NzUsXG4gICAgZG9ja1JhZGl1czogNjgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BhbGVtYmFuZycsXG4gICAgbmFtZTogJ1NyaXZpamF5YSBQb3J0JyxcbiAgICBzdWJ0aXRsZTogJ1N1bWF0cmEgU3BpY2UgR3VpbGQnLFxuICAgIGtpbmQ6ICdzcml2aWpheWEnLFxuICAgIHg6IDE1ODUsXG4gICAgeTogMTA0NSxcbiAgICBkb2NrUmFkaXVzOiA2OCxcbiAgfSxcbiAge1xuICAgIGlkOiAndGVtYXNlaycsXG4gICAgbmFtZTogJ01hbGFjY2EgU3RyYWl0IEd1aWxkJyxcbiAgICBzdWJ0aXRsZTogJ0Vhc3Rlcm4gU2VhIENyb3Nzcm9hZHMnLFxuICAgIGtpbmQ6ICdzcml2aWpheWEnLFxuICAgIHg6IDE3NjgsXG4gICAgeTogOTY4LFxuICAgIGRvY2tSYWRpdXM6IDY4LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFJJVkVSUzogUml2ZXJOb2RlW10gPSBbXG4gIHtcbiAgICBpZDogJ25vcnRoX2FuZGFtYW5fY292ZScsXG4gICAgbmFtZTogJ0FuZGFtYW4gUml2ZXIgTW91dGgnLFxuICAgIHg6IDEwMTgsXG4gICAgeTogNTIwLFxuICAgIHJlZmlsbFJhZGl1czogNjgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xpdHRsZV9hbmRhbWFuX3NwcmluZycsXG4gICAgbmFtZTogJ0xpdHRsZSBBbmRhbWFuIFNwcmluZycsXG4gICAgeDogMTEyNixcbiAgICB5OiA2NzUsXG4gICAgcmVmaWxsUmFkaXVzOiA2NixcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JlYXRfbmljb2Jhcl9yaXZlcicsXG4gICAgbmFtZTogJ0dyZWF0IE5pY29iYXIgUml2ZXInLFxuICAgIHg6IDExNzgsXG4gICAgeTogODMwLFxuICAgIHJlZmlsbFJhZGl1czogNjgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FjZWhfcml2ZXInLFxuICAgIG5hbWU6ICdOb3J0aCBTdW1hdHJhIERlbHRhJyxcbiAgICB4OiAxMzIwLFxuICAgIHk6IDkzOCxcbiAgICByZWZpbGxSYWRpdXM6IDY2LFxuICB9LFxuICB7XG4gICAgaWQ6ICdpcnJhd2FkZHlfZGVsdGEnLFxuICAgIG5hbWU6ICdJcnJhd2FkZHkgUml2ZXIgTW91dGgnLFxuICAgIHg6IDEyOTUsXG4gICAgeTogMjY1LFxuICAgIHJlZmlsbFJhZGl1czogNjgsXG4gIH0sXG5dO1xuXG4vLyBTaGFsbG93IGRyYWZ0IGhhemFyZHMgd2l0aCBicm9uemUgZGVwdGggcmluZ3MgdGhhdCBsaWdodGVuICYgZXhwYW5kIGF0IGxvdyB0aWRlXG5leHBvcnQgY29uc3QgU0hPQUxTOiBTaG9hbFpvbmVbXSA9IFtcbiAgeyBpZDogJ3BhbGtfc2hvYWwnLCB4OiAzNTgsIHk6IDk0MiwgYmFzZVJhZGl1czogNTYsIGxhYmVsOiAnUGFsayBTaG9hbHMnIH0sXG4gIHsgaWQ6ICdsYW5rYV9lYXN0X3JlZWYnLCB4OiA0OTIsIHk6IDEwMzUsIGJhc2VSYWRpdXM6IDQ2IH0sXG4gIHsgaWQ6ICdjb3JvbWFuZGVsX2JhcicsIHg6IDQwNCwgeTogNzQ1LCBiYXNlUmFkaXVzOiA0MCB9LFxuICB7IGlkOiAnYW5kYW1hbl93ZXN0X3JlZWYnLCB4OiA5NjgsIHk6IDU4NSwgYmFzZVJhZGl1czogNDgsIGxhYmVsOiAnQ29yYWwgUmVlZicgfSxcbiAgeyBpZDogJ2FuZGFtYW5fY2hhbm5lbCcsIHg6IDExMzgsIHk6IDU5MCwgYmFzZVJhZGl1czogNDIgfSxcbiAgeyBpZDogJ25pY29iYXJfc2hvYWwnLCB4OiAxMDU4LCB5OiA4MTAsIGJhc2VSYWRpdXM6IDQ2IH0sXG4gIHsgaWQ6ICdzdW1hdHJhX25vcnRoX2JhcicsIHg6IDEyMjUsIHk6IDkwNSwgYmFzZVJhZGl1czogNTAsIGxhYmVsOiAnU3VtYXRyYSBTaG9hbHMnIH0sXG4gIHsgaWQ6ICdzdHJhaXRfc2FuZGJhbmsnLCB4OiAxNTQ1LCB5OiA4MjUsIGJhc2VSYWRpdXM6IDUyLCBsYWJlbDogJ1N0cmFpdCBTYW5kYmFuaycgfSxcbiAgeyBpZDogJ2tlZGFoX291dGVyX2JhcicsIHg6IDE1NTgsIHk6IDU3NSwgYmFzZVJhZGl1czogNDQgfSxcbiAgeyBpZDogJ2lycmF3YWRkeV9zaWx0JywgeDogMTE5MCwgeTogMjQ1LCBiYXNlUmFkaXVzOiA1MCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFZPWUFHRV9DT05UUkFDVFM6IFZveWFnZUNvbnRyYWN0W10gPSBbXG4gIHtcbiAgICBpZDogMSxcbiAgICBmcm9tUG9ydElkOiAnbmFnYXBhdHRpbmFtJyxcbiAgICB0b1BvcnRJZDogJ2tlZGFoJyxcbiAgICB0aXRsZTogJ1ZveWFnZSAxOiBOYWdhcGF0dGluYW0gdG8gS2VkYWggR3VpbGQnLFxuICAgIGNhcmdvOiAnRmluZSBDaG9sYSBDb3R0b24gJiBCcm9uemUgTGFtcHMnLFxuICAgIGlkZWFsUGhhc2U6ICdzd19tb25zb29uJyxcbiAgICByZXdhcmRHb2xkOiAyNTAsXG4gICAgaGludDogJ1JpZGUgdGhlIFNvdXRod2VzdCBNb25zb29uIG5vcnRoZWFzdCBhY3Jvc3MgdGhlIGJheS4gU3RvcCBhdCBhbiBBbmRhbWFuIHJpdmVyIG1vdXRoIGZvciBmcmVzaCB3YXRlciEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgZnJvbVBvcnRJZDogJ2tlZGFoJyxcbiAgICB0b1BvcnRJZDogJ25hZ2FwYXR0aW5hbScsXG4gICAgdGl0bGU6ICdWb3lhZ2UgMjogUmV0dXJuIHRvIE5hZ2FwYXR0aW5hbScsXG4gICAgY2FyZ286ICdTcml2aWpheWEgQ2FtcGhvciwgQ2xvdmVzICYgVGluJyxcbiAgICBpZGVhbFBoYXNlOiAnbmVfbW9uc29vbicsXG4gICAgcmV3YXJkR29sZDogMzUwLFxuICAgIGhpbnQ6ICdVc2UgdGhlIE5vcnRoZWFzdCBNb25zb29uIHJldmVyc2FsIGJsb3dpbmcgc291dGh3ZXN0IHRvIGNhcnJ5IHNwaWNlcyBzd2lmdGx5IGhvbWUgdG8gQ29yb21hbmRlbCEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgZnJvbVBvcnRJZDogJ25hZ2FwYXR0aW5hbScsXG4gICAgdG9Qb3J0SWQ6ICdwYWxlbWJhbmcnLFxuICAgIHRpdGxlOiAnVm95YWdlIDM6IEdyYW5kIFNyaXZpamF5YSBFeHBlZGl0aW9uJyxcbiAgICBjYXJnbzogJ1JveWFsIEd1aWxkIENoYXJ0ZXIgJiBTaWxrJyxcbiAgICBpZGVhbFBoYXNlOiAnc3dfbW9uc29vbicsXG4gICAgcmV3YXJkR29sZDogNTAwLFxuICAgIGhpbnQ6ICdDaGFydCBhIHNvdXRoZXJuIHJvdXRlIHZpYSBHcmVhdCBOaWNvYmFyIFJpdmVyLCBhdm9pZGluZyBTdW1hdHJhIHNob2FscyBhdCBMb3cgVGlkZSB0byByZWFjaCBTcml2aWpheWEgUG9ydC4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnV2VsY29tZSwgQ2hvbGEgTWFzdGVyIE5hdmlnYXRvcicsXG4gICAgYm9keTogJ1lvdXIgZmxlZXQgaXMgYW5jaG9yZWQgYXQgTmFnYXBhdHRpbmFtIG9uIEluZGlhXFwncyBDb3JvbWFuZGVsIENvYXN0LiBZb3VyIGZpcnN0IG1pc3Npb24gaXMgdG8gc2FpbCBub3J0aGVhc3QgYWNyb3NzIHRoZSBCYXkgb2YgQmVuZ2FsIHRvIHRoZSBLZWRhaCBUcmFkZSBHdWlsZC4nLFxuICAgIHZvY2FiOiAnTW9uc29vbjogQSBzZWFzb25hbCB3aW5kIHRoYXQgcmV2ZXJzZXMgZGlyZWN0aW9uIHR3aWNlIGEgeWVhciwgYWxsb3dpbmcgYW5jaWVudCBzYWlsb3JzIHRvIHNhaWwgb3V0IGluIG9uZSBzZWFzb24gYW5kIHJldHVybiBpbiB0aGUgbmV4dC4nLFxuICAgIGZvY3VzUG9zOiB7IHg6IDQzMCwgeTogODEwIH0sXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1JlYWQgdGhlIFdpbmQgQXJyb3dzICYgU2V0IENvdXJzZScsXG4gICAgYm9keTogJ1dhdGNoIHRoZSBicm9uemUgd2luZCBzdHJlYW1saW5lcyBkcmlmdGluZyBub3J0aGVhc3QuIENsaWNrIG9yIHRhcCBhbnl3aGVyZSBvbiB0aGUgc2VhIHRvIHBsb3Qgd2F5cG9pbnRzIChvciBzdGVlciBkaXJlY3RseSB3aXRoIFdBU0QgLyBBcnJvdyBrZXlzKS4gU2FpbGluZyBXSVRIIHRoZSB3aW5kIGdpdmVzIGEgbWFqb3Igc3BlZWQgYm9vc3QhJyxcbiAgICB2b2NhYjogJ1RhaWx3aW5kIHZzLiBIZWFkd2luZDogQSB0YWlsd2luZCBwdXNoZXMgZnJvbSBiZWhpbmQgZm9yIGZhc3Qgc2FpbGluZzsgYSBoZWFkd2luZCBibG93cyBhZ2FpbnN0IHlvdXIgYm93LCBzbG93aW5nIHlvdXIgc2hpcCBhbmQgYnVybmluZyBleHRyYSB3YXRlci4nLFxuICAgIGZvY3VzUG9zOiB7IHg6IDc2MCwgeTogNjkwIH0sXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1JlZmlsbCBGcmVzaCBXYXRlciBhdCBSaXZlciBNb3V0aHMnLFxuICAgIGJvZHk6ICdZb3VyIGNyZXcgZHJpbmtzIGZyZXNoIHdhdGVyIGV2ZXJ5IGxlYWd1ZS4gU3RvcCBieSBlbWVyYWxkIFRyb3BpY2FsIFJpdmVyIE1vdXRocyBhbG9uZyB0aGUgQW5kYW1hbiAmIE5pY29iYXIgSXNsYW5kcyB0byByZWZpbGwgeW91ciBiYXJyZWxzIGJlZm9yZSBjcm9zc2luZyBvcGVuIHdhdGVyLicsXG4gICAgdm9jYWI6ICdSaXZlciBNb3V0aDogV2hlcmUgYSBmcmVzaHdhdGVyIHJpdmVyIG1lZXRzIHRoZSBzZWFcdTIwMTRlc3NlbnRpYWwgd2F0ZXJpbmcgc3RvcHMgZm9yIHdvb2RlbiBmbGVldHMgb24gbG9uZyBvY2VhbiB2b3lhZ2VzLicsXG4gICAgZm9jdXNQb3M6IHsgeDogMTAxOCwgeTogNTIwIH0sXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1dhdGNoIHRoZSBCcm9uemUgRGVwdGggUmluZ3MnLFxuICAgIGJvZHk6ICdDb25jZW50cmljIGJyb256ZSByaW5ncyBtYXJrIHNoYWxsb3cgcmVlZnMgYW5kIHNhbmRiYW5rcy4gRHVyaW5nIExvdyBUaWRlLCB0aG9zZSByaW5ncyBzaGlmdCB0byBhIGJyaWdodCBwYWxlLWdvbGQgc2hhZGUgYW5kIGV4cGFuZFx1MjAxNHN0ZWVyIGFyb3VuZCB0aGVtIHRvIHByb3RlY3QgeW91ciB3b29kZW4gaHVsbCEnLFxuICAgIHZvY2FiOiAnRHJhZnQ6IEhvdyBkZWVwIGEgc2hpcFxcJ3MgaHVsbCBzaXRzIGJlbG93IHRoZSB3YXRlcmxpbmUuIFNoYWxsb3cgd2F0ZXIgYXQgTG93IFRpZGUgY2FuIHNjcmFwZSBhIHNoaXBcXCdzIGtlZWwuJyxcbiAgICBmb2N1c1BvczogeyB4OiA5NjgsIHk6IDU4NSB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEVEVV9QT1BVUFM6IFJlY29yZDxzdHJpbmcsIEVkdVBvcHVwU3BlYz4gPSB7XG4gIGNhbG06IHtcbiAgICBpZDogJ2NhbG0nLFxuICAgIGtpY2tlcjogJ1dlYXRoZXIgRXZlbnQgXHUyMDIyIERvbGRydW1zJyxcbiAgICB0aXRsZTogJ1N1ZGRlbiBDYWxtIFx1MjAxNCBUaGUgV2luZCBIYXMgRHJvcHBlZCEnLFxuICAgIGJvZHk6ICdUaGUgYnJlZXplIGFjcm9zcyB0aGUgQmF5IG9mIEJlbmdhbCBoYXMgdmFuaXNoZWQsIGxlYXZpbmcgeW91ciBzYWlscyBsaW1wLiBZb3VyIGNyZXcgY2FuIHJvdyBzbG93bHkgd2l0aCBvYXJzLCBidXQgZnJlc2ggd2F0ZXIgd2lsbCBrZWVwIGRyYWluaW5nIHdoaWxlIHlvdSB3YWl0IGZvciB0aGUgd2luZC4nLFxuICAgIHRlcm1MYWJlbDogJ0RvbGRydW1zIChDYWxtKSAmIFdhdGVyIFJhdGlvbmluZycsXG4gICAgdGVybURlZjogJ0VxdWF0b3JpYWwgb2NlYW4gem9uZXMgc29tZXRpbWVzIGV4cGVyaWVuY2Ugc3VkZGVuIHdpbmRsZXNzIHNwZWxscyBjYWxsZWQgY2FsbXMuIFRhcCBcIlJhdGlvbjogT2ZmXCIgaW4gdGhlIGJvdHRvbSBiYXIgdG8gdHVybiBvbiBXYXRlciBSYXRpb25pbmdcdTIwMTRjdXR0aW5nIHdhdGVyIHVzZSBpbiBoYWxmIHVudGlsIHRoZSB3aW5kcyByZXR1cm4hJyxcbiAgICBjdGFMYWJlbDogJ1VuZGVyc3Rvb2QnLFxuICB9LFxuICBsb3dfdGlkZToge1xuICAgIGlkOiAnbG93X3RpZGUnLFxuICAgIGtpY2tlcjogJ0NvYXN0YWwgSGF6YXJkIFx1MjAyMiBUaWRlcyAmIERyYWZ0JyxcbiAgICB0aXRsZTogJ1NoYWxsb3cgRHJhZnQgV2FybmluZyBhdCBMb3cgVGlkZSEnLFxuICAgIGJvZHk6ICdZb3VyIGh1bGwgc2NyYXBlZCBhIHN1Ym1lcmdlZCBzYW5kYmFuayEgTm90aWNlIGhvdyB0aGUgYnJvbnplIGRlcHRoIHJpbmdzIGFyb3VuZCByZWVmcyBhbmQgcml2ZXIgbW91dGhzIHR1cm4gYnJpZ2h0IHBhbGUtZ29sZCBkdXJpbmcgTG93IFRpZGUsIHNpZ25hbGluZyBkYW5nZXJvdXMgc2hhbGxvdyB3YXRlci4nLFxuICAgIHRlcm1MYWJlbDogJ0RyYWZ0ICYgVGlkYWwgRGVwdGgnLFxuICAgIHRlcm1EZWY6ICdBIGxvYWRlZCB0cmFkaW5nIHNoaXAgaGFzIGEgZGVlcCBcImRyYWZ0XCIgKHRoZSBkZXB0aCBvZiBodWxsIHVuZGVyd2F0ZXIpLiBXYWl0IGZvciBIaWdoIFRpZGUgb3Igc3RlZXIgd2lkZXIgYXJvdW5kIHBhbGUgYnJvbnplIHJpbmdzIHRvIGtlZXAgeW91ciBrZWVsIHNhZmUuJyxcbiAgICBjdGFMYWJlbDogJ1N0ZWVyIENsZWFyJyxcbiAgfSxcbiAgbW9uc29vbl9yZXZlcnNhbDoge1xuICAgIGlkOiAnbW9uc29vbl9yZXZlcnNhbCcsXG4gICAga2lja2VyOiAnU2Vhc29uYWwgU2hpZnQgXHUyMDIyIFdpbmQgUmV2ZXJzYWwnLFxuICAgIHRpdGxlOiAnVGhlIE1vbnNvb24gV2luZHMgSGF2ZSBSZXZlcnNlZCEnLFxuICAgIGJvZHk6ICdBcyB0aGUgc2Vhc29ucyBjaGFuZ2UsIHVuZXF1YWwgaGVhdGluZyBiZXR3ZWVuIEFzaWFuIGxhbmQgYW5kIHRoZSBJbmRpYW4gT2NlYW4gZmxpcHMgdGhlIHByZXZhaWxpbmcgd2luZHMgYnkgMTgwXHUwMEIwLiBDaGVjayB0aGUgV2luZCBEaWFsIGluIHRoZSB0b3AtbGVmdCB0byBzZWUgeW91ciBuZXcgc2FpbGluZyB3aW5kb3chJyxcbiAgICB0ZXJtTGFiZWw6ICdTZWFzb25hbCBNb25zb29uIFJldmVyc2FsJyxcbiAgICB0ZXJtRGVmOiAnRnJvbSBNYXkgdG8gU2VwdGVtYmVyLCB0aGUgU291dGh3ZXN0IE1vbnNvb24gYmxvd3Mgbm9ydGhlYXN0IHRvd2FyZCBTb3V0aGVhc3QgQXNpYS4gRnJvbSBOb3ZlbWJlciB0byBNYXJjaCwgdGhlIE5vcnRoZWFzdCBNb25zb29uIGJsb3dzIHNvdXRod2VzdCBiYWNrIHRvd2FyZCBJbmRpYSEnLFxuICAgIGN0YUxhYmVsOiAnQ2hhcnQgTmV3IENvdXJzZScsXG4gIH0sXG4gIHRyYWRlX2d1aWxkOiB7XG4gICAgaWQ6ICd0cmFkZV9ndWlsZCcsXG4gICAga2lja2VyOiAnSGlzdG9yaWNhbCBUcmFkZSBMaW5rJyxcbiAgICB0aXRsZTogJ1dlbGNvbWUgdG8gdGhlIFNvdXRoZWFzdCBBc2lhbiBUcmFkZSBHdWlsZCEnLFxuICAgIGJvZHk6ICdNZWRpZXZhbCBDaG9sYSBuYXZpZ2F0b3JzIGxpbmtlZCBUYW1pbCBtZXJjaGFudCBndWlsZHMgd2l0aCBTcml2aWpheWEgYW5kIE1hbGF5IHBvcnRzXHUyMDE0dHJhZGluZyBjb3R0b24gdGV4dGlsZXMsIHBlYXJscywgYW5kIGJyb256ZSBmb3IgY2FtcGhvciwgY2xvdmVzLCBzYW5kYWx3b29kLCBhbmQgdGluLicsXG4gICAgdGVybUxhYmVsOiAnTWFyaXRpbWUgVHJhZGUgV2luZHMnLFxuICAgIHRlcm1EZWY6ICdCeSB0aW1pbmcgZGVwYXJ0dXJlcyB0byBzZWFzb25hbCBtb25zb29ucywgbWVyY2hhbnRzIHR1cm5lZCBhIHZhc3Qgb2NlYW4gaW50byBhIHJlbGlhYmxlIHR3by13YXkgaGlnaHdheSBjb25uZWN0aW5nIEluZGlhLCBTb3V0aGVhc3QgQXNpYSwgYW5kIENoaW5hLicsXG4gICAgY3RhTGFiZWw6ICdOZXh0IFZveWFnZScsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfRU5UUklFUzogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgdGVybTogJ01vbnNvb24nLFxuICAgIGRlZmluaXRpb246ICdBIHNlYXNvbmFsIHdpbmQgc3lzdGVtIG92ZXIgdGhlIEluZGlhbiBPY2VhbiB0aGF0IHJldmVyc2VzIGRpcmVjdGlvbiB0d2ljZSBhIHllYXJcdTIwMTRibG93aW5nIG5vcnRoZWFzdCBpbiBzdW1tZXIgKFNXIE1vbnNvb24pIGFuZCBzb3V0aHdlc3QgaW4gd2ludGVyIChORSBNb25zb29uKS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1RyYWRlIFdpbmRzICYgV2luZCBBbGlnbm1lbnQnLFxuICAgIGRlZmluaXRpb246ICdTdGVhZHkgd2luZHMgdXNlZCBieSBzYWlsaW5nIHNoaXBzLiBTYWlsaW5nIHdpdGggYSB0YWlsd2luZCBib29zdHMgc3BlZWQgYW5kIHNhdmVzIHdhdGVyOyBzYWlsaW5nIGludG8gYSBoZWFkd2luZCBzbG93cyB5b3VyIGZsZWV0IGFuZCBkcmFpbnMgc3VwcGxpZXMgZmFzdGVyLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRG9sZHJ1bXMgLyBTdWRkZW4gQ2FsbScsXG4gICAgZGVmaW5pdGlvbjogJ0EgdGVtcG9yYXJ5IGRyb3AgaW4gd2luZCBvdmVyIHRyb3BpY2FsIHNlYXMuIFR1cm4gb24gV2F0ZXIgUmF0aW9uaW5nIGR1cmluZyBjYWxtcyBzbyB5b3VyIGNyZXcgZG9lcyBub3QgcnVuIGRyeSB3aGlsZSByb3dpbmcuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdEcmFmdCAoU2hpcCBIdWxsIERlcHRoKScsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSB2ZXJ0aWNhbCBkaXN0YW5jZSBmcm9tIHRoZSB3YXRlcmxpbmUgdG8gdGhlIGJvdHRvbSBvZiBhIHNoaXBcXCdzIGtlZWwuIFNoaXBzIHdpdGggZGVlcGVyIGRyYWZ0IG11c3QgYXZvaWQgc2hhbGxvdyBjb2FzdGxpbmVzIGFuZCBjb3JhbCByZWVmcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1RpZGVzICYgQnJvbnplIERlcHRoIFJpbmdzJyxcbiAgICBkZWZpbml0aW9uOiAnT2NlYW4gd2F0ZXIgcmlzZXMgKEhpZ2ggVGlkZSkgYW5kIGZhbGxzIChMb3cgVGlkZSkgcmh5dGhtaWNhbGx5LiBPbiB5b3VyIGNoYXJ0LCBicm9uemUgZGVwdGggcmluZ3MgdHVybiBicmlnaHQgcGFsZS1nb2xkIGF0IExvdyBUaWRlIHRvIHdhcm4gb2Ygc2hhbGxvdyBkcmFmdCBoYXphcmRzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVHJvcGljYWwgUml2ZXIgTW91dGgnLFxuICAgIGRlZmluaXRpb246ICdXaGVyZSBhIGZyZXNod2F0ZXIgcml2ZXIgZmxvd3MgaW50byB0aGUgYmF5IChzdWNoIGFzIG9uIHRoZSBBbmRhbWFuICYgTmljb2JhciBJc2xhbmRzKS4gU2FpbGluZyBpbnRvIHRoZSBzaGVsdGVyZWQgY292ZSByZWZpbGxzIHlvdXIgZmxlZXRcXCdzIGZyZXNoLXdhdGVyIGJhcnJlbHMuJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgTW9uc29vblBoYXNlLCBXZWF0aGVyU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IE1PTlRIUyA9IFtcbiAgJ0phbnVhcnknLCAnRmVicnVhcnknLCAnTWFyY2gnLCAnQXByaWwnLCAnTWF5JywgJ0p1bmUnLFxuICAnSnVseScsICdBdWd1c3QnLCAnU2VwdGVtYmVyJywgJ09jdG9iZXInLCAnTm92ZW1iZXInLCAnRGVjZW1iZXInLFxuXTtcblxuY29uc3QgU0VDT05EU19QRVJfTU9OVEggPSAxMS41OyAvLyB+MTM4cyBmdWxsIHllYXI7IHNlYXNvbmFsIHNoaWZ0IGV2ZXJ5IH41NXNcbmNvbnN0IFRJREVfUEVSSU9EX1NFQ09ORFMgPSAyNi4wO1xuXG5leHBvcnQgY2xhc3MgV2VhdGhlclN5c3RlbSB7XG4gIHB1YmxpYyBzdGF0ZTogV2VhdGhlclN0YXRlO1xuICBwcml2YXRlIGVsYXBzZWRTZWNvbmRzID0gMDtcbiAgcHJpdmF0ZSBuZXh0Q2FsbUNvb2xkb3duID0gMjg7IC8vIEZpcnN0IHN1ZGRlbiBjYWxtIGFycml2ZXMgfjI4cyBpbnRvIGFjdGl2ZSBzYWlsaW5nXG4gIHByaXZhdGUgbGFzdFBoYXNlOiBNb25zb29uUGhhc2UgPSAnc3dfbW9uc29vbic7XG5cbiAgY29uc3RydWN0b3Ioc3RhcnRNb250aEluZGV4ID0gNCkge1xuICAgIC8vIFN0YXJ0IGluIE1heSAoaW5kZXggNCkgXHUyMDE0IHBlYWsgU291dGh3ZXN0IE1vbnNvb24gYmxvd2luZyBORSB0b3dhcmQgS2VkYWghXG4gICAgdGhpcy5lbGFwc2VkU2Vjb25kcyA9IHN0YXJ0TW9udGhJbmRleCAqIFNFQ09ORFNfUEVSX01PTlRIICsgMS41O1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNvbXB1dGVTdGF0ZSgwKTtcbiAgICB0aGlzLmxhc3RQaGFzZSA9IHRoaXMuc3RhdGUucGhhc2U7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoc3RhcnRNb250aEluZGV4ID0gNCk6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZFNlY29uZHMgPSBzdGFydE1vbnRoSW5kZXggKiBTRUNPTkRTX1BFUl9NT05USCArIDEuNTtcbiAgICB0aGlzLm5leHRDYWxtQ29vbGRvd24gPSAyODtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jb21wdXRlU3RhdGUoMCk7XG4gICAgdGhpcy5sYXN0UGhhc2UgPSB0aGlzLnN0YXRlLnBoYXNlO1xuICB9XG5cbiAgLyoqXG4gICAqIEFkdmFuY2VzIHdlYXRoZXIgc2ltdWxhdGlvbi4gUmV0dXJucyBldmVudHMgdHJpZ2dlcmVkIHRoaXMgc3RlcC5cbiAgICovXG4gIHB1YmxpYyB1cGRhdGUoXG4gICAgZHQ6IG51bWJlcixcbiAgICBhbGxvd0NhbG1UcmlnZ2VyOiBib29sZWFuXG4gICk6IHsgY2FsbVN0YXJ0ZWQ6IGJvb2xlYW47IGNhbG1FbmRlZDogYm9vbGVhbjsgbW9uc29vblJldmVyc2VkOiBib29sZWFuIH0ge1xuICAgIGxldCBjYWxtU3RhcnRlZCA9IGZhbHNlO1xuICAgIGxldCBjYWxtRW5kZWQgPSBmYWxzZTtcbiAgICBsZXQgbW9uc29vblJldmVyc2VkID0gZmFsc2U7XG5cbiAgICB0aGlzLmVsYXBzZWRTZWNvbmRzICs9IGR0O1xuXG4gICAgLy8gTWFuYWdlIFN1ZGRlbiBDYWxtIHRpbWVyXG4gICAgaWYgKHRoaXMuc3RhdGUuaXNDYWxtKSB7XG4gICAgICB0aGlzLnN0YXRlLmNhbG1UaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmNhbG1UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuaXNDYWxtID0gZmFsc2U7XG4gICAgICAgIHRoaXMuc3RhdGUuY2FsbVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5uZXh0Q2FsbUNvb2xkb3duID0gMzYgKyBNYXRoLnJhbmRvbSgpICogMTg7XG4gICAgICAgIGNhbG1FbmRlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChhbGxvd0NhbG1UcmlnZ2VyKSB7XG4gICAgICB0aGlzLm5leHRDYWxtQ29vbGRvd24gLT0gZHQ7XG4gICAgICBpZiAodGhpcy5uZXh0Q2FsbUNvb2xkb3duIDw9IDApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5pc0NhbG0gPSB0cnVlO1xuICAgICAgICB0aGlzLnN0YXRlLmNhbG1UaW1lciA9IDEwLjU7XG4gICAgICAgIGNhbG1TdGFydGVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBwcmV2UGhhc2UgPSB0aGlzLmxhc3RQaGFzZTtcbiAgICBjb25zdCBuZXh0ID0gdGhpcy5jb21wdXRlU3RhdGUodGhpcy5zdGF0ZS5jYWxtVGltZXIpO1xuICAgIG5leHQuaXNDYWxtID0gdGhpcy5zdGF0ZS5pc0NhbG07XG4gICAgbmV4dC5jYWxtVGltZXIgPSB0aGlzLnN0YXRlLmNhbG1UaW1lcjtcbiAgICBpZiAobmV4dC5pc0NhbG0pIHtcbiAgICAgIG5leHQud2luZFNwZWVkID0gMC4wODtcbiAgICAgIG5leHQud2luZERpcmVjdGlvblRleHQgPSAnRGVhZCBDYWxtJztcbiAgICB9XG5cbiAgICAvLyBEZXRlY3QgbWFqb3IgbW9uc29vbiByZXZlcnNhbCAoU1cgPC0+IE5FKVxuICAgIGlmIChcbiAgICAgIChwcmV2UGhhc2UgIT09ICduZV9tb25zb29uJyAmJiBuZXh0LnBoYXNlID09PSAnbmVfbW9uc29vbicpIHx8XG4gICAgICAocHJldlBoYXNlICE9PSAnc3dfbW9uc29vbicgJiYgbmV4dC5waGFzZSA9PT0gJ3N3X21vbnNvb24nKVxuICAgICkge1xuICAgICAgbW9uc29vblJldmVyc2VkID0gdHJ1ZTtcbiAgICB9XG5cbiAgICB0aGlzLmxhc3RQaGFzZSA9IG5leHQucGhhc2U7XG4gICAgdGhpcy5zdGF0ZSA9IG5leHQ7XG4gICAgcmV0dXJuIHsgY2FsbVN0YXJ0ZWQsIGNhbG1FbmRlZCwgbW9uc29vblJldmVyc2VkIH07XG4gIH1cblxuICBwdWJsaWMgZm9yY2VTdWRkZW5DYWxtKGR1cmF0aW9uID0gMTAuNSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuaXNDYWxtID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLmNhbG1UaW1lciA9IGR1cmF0aW9uO1xuICAgIHRoaXMuc3RhdGUud2luZFNwZWVkID0gMC4wODtcbiAgICB0aGlzLnN0YXRlLndpbmREaXJlY3Rpb25UZXh0ID0gJ0RlYWQgQ2FsbSc7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVTdGF0ZShjYWxtVGltZXI6IG51bWJlcik6IFdlYXRoZXJTdGF0ZSB7XG4gICAgY29uc3QgdG90YWxNb250aHMgPSB0aGlzLmVsYXBzZWRTZWNvbmRzIC8gU0VDT05EU19QRVJfTU9OVEg7XG4gICAgY29uc3Qgd3JhcHBlZCA9ICgodG90YWxNb250aHMgJSAxMikgKyAxMikgJSAxMjtcbiAgICBjb25zdCBtb250aEluZGV4ID0gTWF0aC5mbG9vcih3cmFwcGVkKTtcbiAgICBjb25zdCBtb250aFByb2dyZXNzID0gd3JhcHBlZCAtIG1vbnRoSW5kZXg7XG4gICAgY29uc3QgbW9udGhOYW1lID0gTU9OVEhTW21vbnRoSW5kZXhdO1xuXG4gICAgLy8gU21vb3RoIHNlYXNvbmFsIG1vbnNvb24gYW5nbGU6XG4gICAgLy8gTWF5KDQpLi5TZXAoOCkgPT4gU1cgTW9uc29vbiBibG93aW5nIE5FIChhbmdsZSB+IC0wLjQ1IHJhZCwgaS5lLiwgK3gsIC15KVxuICAgIC8vIE5vdigxMCkuLk1hcigyKSA9PiBORSBNb25zb29uIGJsb3dpbmcgU1cgKGFuZ2xlIH4gKzIuNjggcmFkLCBpLmUuLCAteCwgK3kpXG4gICAgLy8gQXByKDMpIGFuZCBPY3QoOSkgPT4gVHJhbnNpdGlvbiBtb250aHNcbiAgICBsZXQgcGhhc2U6IE1vbnNvb25QaGFzZTtcbiAgICBsZXQgcGhhc2VMYWJlbDogc3RyaW5nO1xuICAgIGxldCB0YXJnZXRBbmdsZTogbnVtYmVyO1xuICAgIGxldCB3aW5kU3RyZW5ndGg6IG51bWJlcjtcbiAgICBsZXQgd2luZERpcmVjdGlvblRleHQ6IHN0cmluZztcblxuICAgIGlmIChtb250aEluZGV4ID49IDQgJiYgbW9udGhJbmRleCA8PSA4KSB7XG4gICAgICBwaGFzZSA9ICdzd19tb25zb29uJztcbiAgICAgIHBoYXNlTGFiZWwgPSAnU1cgTW9uc29vbic7XG4gICAgICB0YXJnZXRBbmdsZSA9IC0wLjM0OyAvLyBCbG93aW5nIEVhc3QtTm9ydGhlYXN0IGFjcm9zcyB0aGUgYmF5XG4gICAgICB3aW5kU3RyZW5ndGggPSAwLjkyO1xuICAgICAgd2luZERpcmVjdGlvblRleHQgPSAnQmxvd2luZyBORSc7XG4gICAgfSBlbHNlIGlmIChtb250aEluZGV4ID09PSA5KSB7XG4gICAgICBwaGFzZSA9ICdhdXR1bW5fY2FsbSc7XG4gICAgICBwaGFzZUxhYmVsID0gJ01vbnNvb24gU2hpZnQnO1xuICAgICAgLy8gU21vb3RobHkgcm90YXRlIGZyb20gTkUgKC0wLjM0KSB0b3dhcmQgU1cgKDIuODApXG4gICAgICB0YXJnZXRBbmdsZSA9IC0wLjM0ICsgbW9udGhQcm9ncmVzcyAqIE1hdGguUEk7XG4gICAgICB3aW5kU3RyZW5ndGggPSAwLjU1O1xuICAgICAgd2luZERpcmVjdGlvblRleHQgPSAnU2hpZnRpbmcnO1xuICAgIH0gZWxzZSBpZiAobW9udGhJbmRleCA+PSAxMCB8fCBtb250aEluZGV4IDw9IDIpIHtcbiAgICAgIHBoYXNlID0gJ25lX21vbnNvb24nO1xuICAgICAgcGhhc2VMYWJlbCA9ICdORSBNb25zb29uJztcbiAgICAgIHRhcmdldEFuZ2xlID0gMi44MDsgLy8gQmxvd2luZyBXZXN0LVNvdXRod2VzdCBiYWNrIHRvd2FyZCBDb3JvbWFuZGVsXG4gICAgICB3aW5kU3RyZW5ndGggPSAwLjkyO1xuICAgICAgd2luZERpcmVjdGlvblRleHQgPSAnQmxvd2luZyBTVyc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBoYXNlID0gJ3NwcmluZ19jYWxtJztcbiAgICAgIHBoYXNlTGFiZWwgPSAnTW9uc29vbiBTaGlmdCc7XG4gICAgICB0YXJnZXRBbmdsZSA9IDIuODAgKyBtb250aFByb2dyZXNzICogTWF0aC5QSTtcbiAgICAgIHdpbmRTdHJlbmd0aCA9IDAuNTU7XG4gICAgICB3aW5kRGlyZWN0aW9uVGV4dCA9ICdTaGlmdGluZyc7XG4gICAgfVxuXG4gICAgY29uc3Qgd2luZERpclggPSBNYXRoLmNvcyh0YXJnZXRBbmdsZSk7XG4gICAgY29uc3Qgd2luZERpclkgPSBNYXRoLnNpbih0YXJnZXRBbmdsZSk7XG5cbiAgICAvLyBDb250aW51b3VzIHNpbnVzb2lkYWwgdGlkZSBjeWNsZSAoMCA9IExvdyBUaWRlLCAxID0gSGlnaCBUaWRlKVxuICAgIGNvbnN0IHRpZGVMZXZlbCA9IDAuNSArIDAuNSAqIE1hdGguY29zKCh0aGlzLmVsYXBzZWRTZWNvbmRzIC8gVElERV9QRVJJT0RfU0VDT05EUykgKiBNYXRoLlBJICogMik7XG4gICAgY29uc3QgaXNMb3dUaWRlID0gdGlkZUxldmVsIDwgMC40MjtcblxuICAgIHJldHVybiB7XG4gICAgICBtb250aEluZGV4LFxuICAgICAgbW9udGhQcm9ncmVzcyxcbiAgICAgIG1vbnRoTmFtZSxcbiAgICAgIHBoYXNlLFxuICAgICAgcGhhc2VMYWJlbCxcbiAgICAgIHdpbmREaXJYLFxuICAgICAgd2luZERpclksXG4gICAgICB3aW5kU3BlZWQ6IHdpbmRTdHJlbmd0aCxcbiAgICAgIHdpbmREaXJlY3Rpb25UZXh0LFxuICAgICAgaXNDYWxtOiBmYWxzZSxcbiAgICAgIGNhbG1UaW1lcixcbiAgICAgIHRpZGVMZXZlbCxcbiAgICAgIGlzTG93VGlkZSxcbiAgICB9O1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC40MixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY2hvbGFfbW9uc29vbl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDgwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHVubG9ja0FuZExvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vbW9uc29vbl9iZ20ubXAzJyxcbiAgICAgICAgc2FpbF91bmZ1cmw6ICdhc3NldHMvYXVkaW8vc2FpbF91bmZ1cmwud2F2JyxcbiAgICAgICAgd2F0ZXJfcmVmaWxsOiAnYXNzZXRzL2F1ZGlvL3dhdGVyX3JlZmlsbC53YXYnLFxuICAgICAgICB3aW5kX2d1c3Q6ICdhc3NldHMvYXVkaW8vd2luZF9ndXN0LndhdicsXG4gICAgICAgIGFsZXJ0X2NoaW1lOiAnYXNzZXRzL2F1ZGlvL2FsZXJ0X2NoaW1lLndhdicsXG4gICAgICAgIGh1bGxfc2NyYXBlOiAnYXNzZXRzL2F1ZGlvL2h1bGxfc2NyYXBlLndhdicsXG4gICAgICAgIHBvcnRfZmFuZmFyZTogJ2Fzc2V0cy9hdWRpby9wb3J0X2ZhbmZhcmUud2F2JyxcbiAgICAgICAgdWlfY2xpY2s6ICdhc3NldHMvYXVkaW8vdWlfY2xpY2sud2F2JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuNDIsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2FpbFVuZnVybCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NhaWxfdW5mdXJsJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wNiwgbWluR2FwTXM6IDE4MCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5V2F0ZXJSZWZpbGwoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3YXRlcl9yZWZpbGwnLCB7IHZvbHVtZTogMC42NSwgaml0dGVyOiAwLjA1LCBtaW5HYXBNczogNzAwIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlXaW5kR3VzdCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3dpbmRfZ3VzdCcsIHsgdm9sdW1lOiAwLjUsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDkwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5QWxlcnRDaGltZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2FsZXJ0X2NoaW1lJywgeyB2b2x1bWU6IDAuNywgbWluR2FwTXM6IDYwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SHVsbFNjcmFwZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2h1bGxfc2NyYXBlJywgeyB2b2x1bWU6IDAuNzIsIGppdHRlcjogMC4wNywgbWluR2FwTXM6IDQ1MCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UG9ydEZhbmZhcmUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwb3J0X2ZhbmZhcmUnLCB7IHZvbHVtZTogMC43OCwgbWluR2FwTXM6IDUwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VWlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgeyB2b2x1bWU6IDAuNSwgaml0dGVyOiAwLjA0LCBtaW5HYXBNczogNjAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEdMT1NTQVJZX0VOVFJJRVMsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9iYXlPZkJlbmdhbCc7XG5pbXBvcnQgeyBFZHVQb3B1cFNwZWMsIEZsZWV0U3RhdGUsIFZveWFnZUNvbnRyYWN0LCBXZWF0aGVyU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSHVkQ2FsbGJhY2tzIHtcbiAgb25TdGFydEdhbWU6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlUmF0aW9uOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVNwZWVkOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVBhdXNlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IGJvb2xlYW47XG4gIG9uVHV0b3JpYWxOZXh0OiAoKSA9PiB2b2lkO1xuICBvblR1dG9yaWFsU2tpcDogKCkgPT4gdm9pZDtcbiAgb25Nb2RhbENsb3NlOiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnRWb3lhZ2U6ICgpID0+IHZvaWQ7XG4gIG9uT3Blbkdsb3NzYXJ5OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB1aUxheWVyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TdGFydDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB3aW5kQXJyb3dTdmc6IFNWR0VsZW1lbnQ7XG4gIHByaXZhdGUgc2Vhc29uVGV4dDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgd2luZExhYmVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0aWRlQmFkZ2U6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNhbG1CYWRnZTogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB3YXRlclBjdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgd2F0ZXJCYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1bGxQY3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1bGxCYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdvbGRWYWw6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgdm95YWdlVGFnOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2b3lhZ2VUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdm95YWdlSGludDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5SYXRpb246IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3Nhcnk6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGU6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdHV0b3JpYWxDYXJkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0dXRTdGVwTGFiZWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHR1dFRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0dXRCb2R5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0dXRWb2NhYjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVHV0TmV4dDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVHV0U2tpcDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBtb2RhbEJhY2tkcm9wOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbEtpY2tlcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxCb2R5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbFRlcm1Cb3g6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsR2xvc3NhcnlMaXN0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Nb2RhbFByaW1hcnk6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdG9hc3RCYW5uZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1vZGFsTW9kZTogJ2VkdScgfCAnZ2xvc3NhcnknIHwgJ2dhbWVvdmVyJyB8ICd2aWN0b3J5JyA9ICdlZHUnO1xuICBwcml2YXRlIGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICAgIHRoaXMudWlMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpITtcbiAgICB0aGlzLmJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLndpbmRBcnJvd1N2ZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW5kLWFycm93LXN2ZycpIGFzIHVua25vd24gYXMgU1ZHRWxlbWVudDtcbiAgICB0aGlzLnNlYXNvblRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi10ZXh0JykhO1xuICAgIHRoaXMud2luZExhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13aW5kLWxhYmVsJykhO1xuICAgIHRoaXMudGlkZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aWRlLWJhZGdlJykhO1xuICAgIHRoaXMuY2FsbUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jYWxtLWJhZGdlJykhO1xuXG4gICAgdGhpcy53YXRlclBjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2F0ZXItcGN0JykhO1xuICAgIHRoaXMud2F0ZXJCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXdhdGVyLWJhcicpITtcbiAgICB0aGlzLmh1bGxQY3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWh1bGwtcGN0JykhO1xuICAgIHRoaXMuaHVsbEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaHVsbC1iYXInKSE7XG4gICAgdGhpcy5nb2xkVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1nb2xkLXZhbCcpITtcblxuICAgIHRoaXMudm95YWdlVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC12b3lhZ2UtdGFnJykhO1xuICAgIHRoaXMudm95YWdlVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXZveWFnZS10aXRsZScpITtcbiAgICB0aGlzLnZveWFnZUhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXZveWFnZS1oaW50JykhO1xuXG4gICAgdGhpcy5idG5SYXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJhdGlvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuU3BlZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy50dXRvcmlhbENhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtY2FyZCcpITtcbiAgICB0aGlzLnR1dFN0ZXBMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC1sYWJlbCcpITtcbiAgICB0aGlzLnR1dFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10aXRsZScpITtcbiAgICB0aGlzLnR1dEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWJvZHknKSE7XG4gICAgdGhpcy50dXRWb2NhYiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdm9jYWInKSE7XG4gICAgdGhpcy5idG5UdXROZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtbmV4dCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuVHV0U2tpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LXNraXAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMubW9kYWxCYWNrZHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1iYWNrZHJvcCcpITtcbiAgICB0aGlzLm1vZGFsS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWtpY2tlcicpITtcbiAgICB0aGlzLm1vZGFsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtdGl0bGUnKSE7XG4gICAgdGhpcy5tb2RhbEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtYm9keScpITtcbiAgICB0aGlzLm1vZGFsVGVybUJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC10ZXJtLWJveCcpITtcbiAgICB0aGlzLm1vZGFsR2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWdsb3NzYXJ5LWxpc3QnKSE7XG4gICAgdGhpcy5idG5Nb2RhbFByaW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1vZGFsLXByaW1hcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMudG9hc3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFubmVyJykhO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmJ0blN0YXJ0LmRpc2FibGVkKSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhcnRHYW1lKCk7XG4gICAgICB9XG4gICAgfTtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBzdGFydEhhbmRsZXIoKTtcbiAgICB9KTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHN0YXJ0SGFuZGxlcik7XG5cbiAgICB0aGlzLmJ0blJhdGlvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlUmF0aW9uKCkpO1xuICAgIHRoaXMuYnRuU3BlZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZVNwZWVkKCkpO1xuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZVBhdXNlKCkpO1xuICAgIHRoaXMuYnRuR2xvc3NhcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbk9wZW5HbG9zc2FyeSgpKTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zZXRNdXRlTGFiZWwobXV0ZWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UdXROZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25UdXRvcmlhbE5leHQoKSk7XG4gICAgdGhpcy5idG5UdXRTa2lwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25UdXRvcmlhbFNraXAoKSk7XG5cbiAgICB0aGlzLmJ0bk1vZGFsUHJpbWFyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLm1vZGFsTW9kZSA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgICB0aGlzLmhpZGVNb2RhbCgpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3RhcnRWb3lhZ2UoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuaGlkZU1vZGFsKCk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uTW9kYWxDbG9zZSgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFN0YXJ0UmVhZHkocmVhZHk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gIXJlYWR5O1xuICB9XG5cbiAgcHVibGljIHNob3dUaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5oaWRlVHV0b3JpYWwoKTtcbiAgICB0aGlzLmhpZGVNb2RhbCgpO1xuICB9XG5cbiAgcHVibGljIHNob3dQbGF5aW5nSHVkKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVIdWQoXG4gICAgd2VhdGhlcjogV2VhdGhlclN0YXRlLFxuICAgIGZsZWV0OiBGbGVldFN0YXRlLFxuICAgIGNvbnRyYWN0OiBWb3lhZ2VDb250cmFjdCxcbiAgICBnb2xkOiBudW1iZXIsXG4gICAgdm95YWdlc0NvbXBsZXRlZDogbnVtYmVyLFxuICAgIHBhdXNlZDogYm9vbGVhbixcbiAgICBzaW1TcGVlZDogMSB8IDJcbiAgKTogdm9pZCB7XG4gICAgLy8gV2luZCBhcnJvdyByb3RhdGlvbiAoU1ZHIGFycm93IHBvaW50cyBVUCA9IC05MGRlZyBpbiBzY3JlZW4gY29vcmRzLCBzbyBhZGQgOTBkZWcpXG4gICAgY29uc3QgYW5nbGVEZWcgPSAoTWF0aC5hdGFuMih3ZWF0aGVyLndpbmREaXJZLCB3ZWF0aGVyLndpbmREaXJYKSAqIDE4MCkgLyBNYXRoLlBJICsgOTA7XG4gICAgdGhpcy53aW5kQXJyb3dTdmcuc3R5bGUudHJhbnNmb3JtID0gYHJvdGF0ZSgke2FuZ2xlRGVnLnRvRml4ZWQoMSl9ZGVnKWA7XG4gICAgdGhpcy53aW5kQXJyb3dTdmcuc3R5bGUub3BhY2l0eSA9IHdlYXRoZXIuaXNDYWxtID8gJzAuMzInIDogJzEnO1xuXG4gICAgdGhpcy5zZWFzb25UZXh0LnRleHRDb250ZW50ID0gYCR7d2VhdGhlci5tb250aE5hbWV9IFxcdTIwMjIgJHt3ZWF0aGVyLnBoYXNlTGFiZWx9YDtcbiAgICB0aGlzLndpbmRMYWJlbC50ZXh0Q29udGVudCA9IHdlYXRoZXIuaXNDYWxtID8gJ1dpbmQ6IENhbG0nIDogYFdpbmQ6ICR7d2VhdGhlci53aW5kRGlyZWN0aW9uVGV4dH1gO1xuXG4gICAgaWYgKHdlYXRoZXIuaXNMb3dUaWRlKSB7XG4gICAgICB0aGlzLnRpZGVCYWRnZS50ZXh0Q29udGVudCA9ICdMb3cgVGlkZSc7XG4gICAgICB0aGlzLnRpZGVCYWRnZS5jbGFzc05hbWUgPSAndGlkZS1iYWRnZSBsb3cnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpZGVCYWRnZS50ZXh0Q29udGVudCA9ICdIaWdoIFRpZGUnO1xuICAgICAgdGhpcy50aWRlQmFkZ2UuY2xhc3NOYW1lID0gJ3RpZGUtYmFkZ2UgaGlnaCc7XG4gICAgfVxuXG4gICAgaWYgKHdlYXRoZXIuaXNDYWxtKSB7XG4gICAgICB0aGlzLmNhbG1CYWRnZS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jYWxtQmFkZ2UuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgY29uc3QgdyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChmbGVldC53YXRlcikpKTtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKGZsZWV0Lmh1bGwpKSk7XG4gICAgdGhpcy53YXRlclBjdC50ZXh0Q29udGVudCA9IGAke3d9JWA7XG4gICAgdGhpcy53YXRlckJhci5zdHlsZS53aWR0aCA9IGAke3d9JWA7XG4gICAgdGhpcy53YXRlckJhci5jbGFzc05hbWUgPSB3IDw9IDI1ID8gJ2dhdWdlLWZpbGwgbG93LXdhcm4nIDogJ2dhdWdlLWZpbGwgd2F0ZXInO1xuXG4gICAgdGhpcy5odWxsUGN0LnRleHRDb250ZW50ID0gYCR7aH0lYDtcbiAgICB0aGlzLmh1bGxCYXIuc3R5bGUud2lkdGggPSBgJHtofSVgO1xuICAgIHRoaXMuaHVsbEJhci5jbGFzc05hbWUgPSBoIDw9IDMwID8gJ2dhdWdlLWZpbGwgbG93LXdhcm4nIDogJ2dhdWdlLWZpbGwgaHVsbCc7XG5cbiAgICB0aGlzLmdvbGRWYWwudGV4dENvbnRlbnQgPSBgJHtnb2xkfWA7XG5cbiAgICBjb25zdCB0b3RhbCA9IE1hdGgubWF4KDMsIHZveWFnZXNDb21wbGV0ZWQgKyAxKTtcbiAgICB0aGlzLnZveWFnZVRhZy50ZXh0Q29udGVudCA9IGBWb3lhZ2UgJHt2b3lhZ2VzQ29tcGxldGVkICsgMX0gb2YgJHt0b3RhbH0gXFx1MjAyMiAke2NvbnRyYWN0LmNhcmdvfWA7XG4gICAgdGhpcy52b3lhZ2VUaXRsZS50ZXh0Q29udGVudCA9IGNvbnRyYWN0LnRpdGxlO1xuICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIGlmIChmbGVldC5yZWZpbGxpbmcpIHtcbiAgICAgIHRoaXMudm95YWdlSGludC50ZXh0Q29udGVudCA9ICdSZWZpbGxpbmcgZnJlc2ggd2F0ZXIgYmFycmVscyBhdCB0cm9waWNhbCByaXZlciBtb3V0aC4uLic7XG4gICAgfSBlbHNlIGlmIChmbGVldC5pblNoYWxsb3cpIHtcbiAgICAgIHRoaXMudm95YWdlSGludC50ZXh0Q29udGVudCA9ICdTaGFsbG93IHJlZWYhIFN0ZWVyIGF3YXkgZnJvbSBwYWxlIGJyb256ZSBkZXB0aCByaW5ncyEnO1xuICAgIH0gZWxzZSBpZiAod2VhdGhlci5pc0NhbG0pIHtcbiAgICAgIHRoaXMudm95YWdlSGludC50ZXh0Q29udGVudCA9ICdTdWRkZW4gQ2FsbSEgVG9nZ2xlIFJhdGlvbjogT24gdG8gc2F2ZSB3YXRlciB3aGlsZSByb3dpbmcuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy52b3lhZ2VIaW50LnRleHRDb250ZW50ID0gaXNDb2Fyc2VcbiAgICAgICAgPyAnVGFwIG9yIGRyYWcgc2VhIHRvIHBsb3QgY291cnNlLiBSaWRlIHRhaWx3aW5kcyBmb3Igc3BlZWQhJ1xuICAgICAgICA6IGNvbnRyYWN0LmhpbnQ7XG4gICAgfVxuXG4gICAgdGhpcy5idG5SYXRpb24udGV4dENvbnRlbnQgPSBmbGVldC5yYXRpb25pbmcgPyAnUmF0aW9uOiBPbicgOiAnUmF0aW9uOiBPZmYnO1xuICAgIHRoaXMuYnRuUmF0aW9uLmNsYXNzTGlzdC50b2dnbGUoJ3JhdGlvbi1vbicsIGZsZWV0LnJhdGlvbmluZyk7XG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NpbVNwZWVkfXhgO1xuICAgIHRoaXMuYnRuU3BlZWQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc2ltU3BlZWQgPT09IDIpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBwYXVzZWQgPyAnUmVzdW1lJyA6ICdQYXVzZSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBwYXVzZWQpO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVMYWJlbChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIG11dGVkKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VHV0b3JpYWxTdGVwKHN0ZXBJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3N0ZXBJbmRleF07XG4gICAgaWYgKCFzdGVwKSB7XG4gICAgICB0aGlzLmhpZGVUdXRvcmlhbCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnR1dFN0ZXBMYWJlbC50ZXh0Q29udGVudCA9IGBOYXZpZ2F0b3IgQnJpZWZpbmcgJHtzdGVwSW5kZXggKyAxfSAvICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofWA7XG4gICAgdGhpcy50dXRUaXRsZS50ZXh0Q29udGVudCA9IHN0ZXAudGl0bGU7XG4gICAgdGhpcy50dXRCb2R5LnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgIHRoaXMudHV0Vm9jYWIudGV4dENvbnRlbnQgPSBzdGVwLnZvY2FiO1xuICAgIHRoaXMuYnRuVHV0TmV4dC50ZXh0Q29udGVudCA9XG4gICAgICBzdGVwSW5kZXggPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnU3RhcnQgU2FpbGluZyEnIDogJ05leHQnO1xuICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIGhpZGVUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93RWR1UG9wdXAoc3BlYzogRWR1UG9wdXBTcGVjKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbE1vZGUgPSAnZWR1JztcbiAgICB0aGlzLm1vZGFsS2lja2VyLnRleHRDb250ZW50ID0gc3BlYy5raWNrZXI7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gc3BlYy50aXRsZTtcbiAgICB0aGlzLm1vZGFsQm9keS50ZXh0Q29udGVudCA9IHNwZWMuYm9keTtcblxuICAgIGlmIChzcGVjLnRlcm1MYWJlbCAmJiBzcGVjLnRlcm1EZWYpIHtcbiAgICAgIHRoaXMubW9kYWxUZXJtQm94LmlubmVySFRNTCA9IGA8c3Ryb25nPiR7c3BlYy50ZXJtTGFiZWx9Ojwvc3Ryb25nPiAke3NwZWMudGVybURlZn1gO1xuICAgICAgdGhpcy5tb2RhbFRlcm1Cb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubW9kYWxUZXJtQm94LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIHRoaXMubW9kYWxHbG9zc2FyeUxpc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5idG5Nb2RhbFByaW1hcnkudGV4dENvbnRlbnQgPSBzcGVjLmN0YUxhYmVsIHx8ICdDb250aW51ZSc7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNob3dHbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsTW9kZSA9ICdnbG9zc2FyeSc7XG4gICAgdGhpcy5tb2RhbEtpY2tlci50ZXh0Q29udGVudCA9ICdDaG9sYSBOYXZpZ2F0b3JcXCdzIEhhbmRib29rJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnTWFyaXRpbWUgJiBXZWF0aGVyIEdsb3NzYXJ5JztcbiAgICB0aGlzLm1vZGFsQm9keS50ZXh0Q29udGVudCA9XG4gICAgICAnS2V5IGdlb2dyYXBoeSBhbmQgd2VhdGhlciBjb25jZXB0cyB1c2VkIGJ5IG1lZGlldmFsIEluZGlhbiBPY2VhbiBuYXZpZ2F0b3JzOic7XG4gICAgdGhpcy5tb2RhbFRlcm1Cb3guY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLm1vZGFsR2xvc3NhcnlMaXN0LmlubmVySFRNTCA9IEdMT1NTQVJZX0VOVFJJRVMubWFwKFxuICAgICAgKGcpID0+IGA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPjxzdHJvbmc+JHtnLnRlcm19PC9zdHJvbmc+JHtnLmRlZmluaXRpb259PC9kaXY+YFxuICAgICkuam9pbignJyk7XG4gICAgdGhpcy5tb2RhbEdsb3NzYXJ5TGlzdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmJ0bk1vZGFsUHJpbWFyeS50ZXh0Q29udGVudCA9ICdCYWNrIHRvIENoYXJ0JztcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0dhbWVPdmVyKHJlYXNvbjogJ3dhdGVyJyB8ICdodWxsJywgZ29sZDogbnVtYmVyLCB2b3lhZ2VzQ29tcGxldGVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsTW9kZSA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5tb2RhbEtpY2tlci50ZXh0Q29udGVudCA9ICdWb3lhZ2UgTG9zdCBhdCBTZWEnO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9XG4gICAgICByZWFzb24gPT09ICd3YXRlcicgPyAnRnJlc2ggV2F0ZXIgRXhoYXVzdGVkJyA6ICdIdWxsIERhbWFnZWQgYnkgU2hhbGxvdyBSZWVmcyc7XG4gICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgcmVhc29uID09PSAnd2F0ZXInXG4gICAgICAgID8gJ1lvdXIgZmxlZXQgcmFuIG91dCBvZiBkcmlua2luZyB3YXRlciBpbiB0aGUgQmF5IG9mIEJlbmdhbC4gTmV4dCB0aW1lLCBzdG9wIGF0IGVtZXJhbGQgVHJvcGljYWwgUml2ZXIgTW91dGhzIGFsb25nIHRoZSBBbmRhbWFuICYgTmljb2JhciBJc2xhbmRzIGFuZCB1c2UgV2F0ZXIgUmF0aW9uaW5nIGR1cmluZyBTdWRkZW4gQ2FsbXMhJ1xuICAgICAgICA6ICdTaGFsbG93IHJlZWZzIHNjcmFwZWQgdGhyb3VnaCB5b3VyIHdvb2RlbiBrZWVsIGR1cmluZyBMb3cgVGlkZS4gV2F0Y2ggdGhlIGJyb256ZSBkZXB0aCByaW5nc1x1MjAxNHdoZW4gdGhleSBicmlnaHRlbiB0byBwYWxlIGdvbGQsIHN0ZWVyIHdpZGVyIGFyb3VuZCBjb2FzdGxpbmVzISc7XG4gICAgdGhpcy5tb2RhbFRlcm1Cb3guaW5uZXJIVE1MID0gYDxzdHJvbmc+Vm95YWdlIFN1bW1hcnk6PC9zdHJvbmc+ICR7dm95YWdlc0NvbXBsZXRlZH0gdHJhZGUgcm91dGUke3ZveWFnZXNDb21wbGV0ZWQgPT09IDEgPyAnJyA6ICdzJ30gY29tcGxldGVkICZidWxsOyAke2dvbGR9IEd1aWxkIEdvbGQgZWFybmVkLmA7XG4gICAgdGhpcy5tb2RhbFRlcm1Cb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbEdsb3NzYXJ5TGlzdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmJ0bk1vZGFsUHJpbWFyeS50ZXh0Q29udGVudCA9ICdTYWlsIEFnYWluJztcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1ZpY3RvcnkoZ29sZDogbnVtYmVyLCB2b3lhZ2VzQ29tcGxldGVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsTW9kZSA9ICd2aWN0b3J5JztcbiAgICB0aGlzLm1vZGFsS2lja2VyLnRleHRDb250ZW50ID0gJ01hc3RlciBOYXZpZ2F0b3IgUmFuayBFYXJuZWQhJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnQ29yb21hbmRlbCAmIFNyaXZpamF5YSBMaW5rZWQhJztcbiAgICB0aGlzLm1vZGFsQm9keS50ZXh0Q29udGVudCA9XG4gICAgICAnWW91IG1hc3RlcmVkIHRoZSBzZWFzb25hbCBtb25zb29uIHdpbmQgcmV2ZXJzYWxzLCBtYW5hZ2VkIGZyZXNoIHdhdGVyIGFjcm9zcyB0aGUgaXNsYW5kIGNoYWlucywgYW5kIG5hdmlnYXRlZCB0aWRhbCBzaGFsbG93cyB0byB1bml0ZSBJbmRpYVxcJ3MgQ29yb21hbmRlbCBwb3J0cyB3aXRoIFNvdXRoZWFzdCBBc2lhbiB0cmFkZSBndWlsZHMhJztcbiAgICB0aGlzLm1vZGFsVGVybUJveC5pbm5lckhUTUwgPSBgPHN0cm9uZz5FeHBlZGl0aW9uIFJlY29yZDo8L3N0cm9uZz4gJHt2b3lhZ2VzQ29tcGxldGVkfSB0cmFkZSB2b3lhZ2VzIGNvbXBsZXRlZCAmYnVsbDsgJHtnb2xkfSBHdWlsZCBHb2xkIGVhcm5lZC4gWW91IGNhbiBjb250aW51ZSBzYWlsaW5nIG9wZW4gdHJhZGUgcm91dGVzIGFjcm9zcyB0aGUgQmF5IG9mIEJlbmdhbCFgO1xuICAgIHRoaXMubW9kYWxUZXJtQm94LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMubW9kYWxHbG9zc2FyeUxpc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5idG5Nb2RhbFByaW1hcnkudGV4dENvbnRlbnQgPSAnQ29udGludWUgRnJlZSBTYWlsaW5nJztcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgaGlkZU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBpc01vZGFsT3BlbigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gIXRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcsIGR1cmF0aW9uTXMgPSAzNDAwKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEJhbm5lci50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZXIgPSBudWxsO1xuICAgIH0sIGR1cmF0aW9uTXMpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0FuQixzQkFBbUI7OztBQ1daLE1BQU0sVUFBVTtBQUNoQixNQUFNLFVBQVU7QUFFaEIsTUFBTSxhQUFnQztBQUFBO0FBQUEsSUFFM0M7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVUsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsTUFDM0IsUUFBUTtBQUFBLFFBQ04sRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsS0FBSyxHQUFHLEVBQUU7QUFBQSxRQUNmLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxHQUFHLEdBQUcsS0FBSztBQUFBLE1BQ2xCO0FBQUEsSUFDRjtBQUFBO0FBQUEsSUFFQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVSxFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFBQSxNQUM1QixRQUFRO0FBQUEsUUFDTixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFBQSxRQUNsQixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFBQSxRQUNsQixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFBQSxRQUNsQixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFBQSxRQUNsQixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFBQSxNQUNwQjtBQUFBLElBQ0Y7QUFBQTtBQUFBLElBRUE7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVUsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDNUIsUUFBUTtBQUFBLFFBQ04sRUFBRSxHQUFHLEtBQUssR0FBRyxFQUFFO0FBQUEsUUFDZixFQUFFLEdBQUcsS0FBTSxHQUFHLEVBQUU7QUFBQSxRQUNoQixFQUFFLEdBQUcsS0FBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxNQUNuQjtBQUFBLElBQ0Y7QUFBQTtBQUFBLElBRUE7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVUsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDNUIsUUFBUTtBQUFBLFFBQ04sRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLEtBQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLEtBQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBQUE7QUFBQSxJQUVBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQzdCLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUFBO0FBQUEsSUFFQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVSxFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxNQUM1QixRQUFRO0FBQUEsUUFDTixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxNQUNwQjtBQUFBLElBQ0Y7QUFBQTtBQUFBLElBRUE7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBO0FBQUEsSUFFQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVSxFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxNQUM1QixRQUFRO0FBQUEsUUFDTixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNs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O0FBQ3ZELFFBQUUsZUFBZTtBQUNqQixZQUFNLFVBQVUsSUFBSTtBQUFBLElBQ3RCLENBQUM7QUFFRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sTUFBTSxpQkFBaUI7QUFBQSxNQUNoQztBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsSUFBSSxDQUFDO0FBQ25ELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixnQkFBTSxlQUFlLEVBQUU7QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixjQUFNLFVBQVUsSUFBSTtBQUFBLE1BQ3RCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsY0FBTSxVQUFVLEtBQUs7QUFBQSxNQUN2QjtBQUFBLE1BQ0EsY0FBYztBQUNaLGNBQU0sYUFBYSxLQUFLO0FBQUEsTUFDMUI7QUFBQSxNQUNBLHFCQUFxQjtBQUNuQixjQUFNLG1CQUFtQjtBQUFBLE1BQzNCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxZQUFVOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
