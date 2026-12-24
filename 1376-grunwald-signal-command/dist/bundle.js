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

  // ../tmp/pf-build-phaser-shim-PDlgWP/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-PDlgWP/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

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

  // src/scenes/BattleScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/campaignData.ts
  var COMMAND_TENT_POS = { x: 0.5, y: 0.82 };
  var TERRAIN_SPEED = {
    field: 1.25,
    woods: 0.95,
    marsh: 0.55
  };
  var TERRAIN_LABELS = {
    field: "Open Field (Fast)",
    woods: "Wooded Clearing (Normal)",
    marsh: "Marshy Flank (Slow Bottleneck)"
  };
  var BANNER_CONFIGS = [
    {
      id: "polish_left",
      name: "Polish Left Wing",
      shortName: "Polish Left",
      faction: "polish",
      emblemKey: "emblem_polish",
      position: { x: 0.16, y: 0.52 },
      terrain: "marsh",
      waypoints: [
        { x: 0.5, y: 0.82 },
        { x: 0.35, y: 0.78 },
        { x: 0.22, y: 0.69 },
        { x: 0.16, y: 0.52 }
      ],
      defaultOrder: "HOLD"
    },
    {
      id: "polish_center",
      name: "Polish Crown Center",
      shortName: "Crown Center",
      faction: "polish",
      emblemKey: "emblem_polish",
      position: { x: 0.34, y: 0.43 },
      terrain: "field",
      waypoints: [
        { x: 0.5, y: 0.82 },
        { x: 0.44, y: 0.67 },
        { x: 0.38, y: 0.54 },
        { x: 0.34, y: 0.43 }
      ],
      defaultOrder: "HOLD"
    },
    {
      id: "royal_reserve",
      name: "Royal Reserve Banner",
      shortName: "Royal Reserve",
      faction: "polish",
      emblemKey: "emblem_polish",
      position: { x: 0.5, y: 0.6 },
      terrain: "field",
      waypoints: [
        { x: 0.5, y: 0.82 },
        { x: 0.5, y: 0.71 },
        { x: 0.5, y: 0.6 }
      ],
      isReserve: true,
      defaultOrder: "HOLD"
    },
    {
      id: "allied_center",
      name: "Allied Coalition Center",
      shortName: "Allied Center",
      faction: "allied",
      emblemKey: "emblem_allied",
      position: { x: 0.66, y: 0.44 },
      terrain: "woods",
      waypoints: [
        { x: 0.5, y: 0.82 },
        { x: 0.58, y: 0.68 },
        { x: 0.64, y: 0.55 },
        { x: 0.66, y: 0.44 }
      ],
      defaultOrder: "HOLD"
    },
    {
      id: "lithuanian_right",
      name: "Lithuanian Right Wing",
      shortName: "Lithuanian Wing",
      faction: "lithuanian",
      emblemKey: "emblem_lithuanian",
      position: { x: 0.84, y: 0.52 },
      terrain: "marsh",
      waypoints: [
        { x: 0.5, y: 0.82 },
        { x: 0.67, y: 0.77 },
        { x: 0.79, y: 0.68 },
        { x: 0.84, y: 0.52 }
      ],
      defaultOrder: "HOLD"
    }
  ];
  var RIVAL_CONFIGS = [
    {
      id: "rival_west",
      name: "Order West Wing",
      targetBannerId: "polish_left",
      homePos: { x: 0.17, y: 0.25 }
    },
    {
      id: "rival_center_l",
      name: "Order Heavy Knights",
      targetBannerId: "polish_center",
      homePos: { x: 0.35, y: 0.21 }
    },
    {
      id: "rival_center_r",
      name: "Order Center Column",
      targetBannerId: "allied_center",
      homePos: { x: 0.65, y: 0.21 }
    },
    {
      id: "rival_east",
      name: "Order East Vanguard",
      targetBannerId: "lithuanian_right",
      homePos: { x: 0.83, y: 0.25 }
    }
  ];
  var PHASES = [
    {
      index: 0,
      title: "Phase 1: Dawn Reconnaissance",
      shortTitle: "P1: Dawn Contact",
      duration: 42,
      fogIntensity: 0.35,
      enemyPressure: 0.62,
      courierCount: 3,
      activeRivals: ["rival_center_l", "rival_east"]
    },
    {
      index: 1,
      title: "Phase 2: Lithuanian Flank Feint",
      shortTitle: "P2: Flank Feint",
      duration: 48,
      fogIntensity: 0.58,
      enemyPressure: 0.85,
      courierCount: 3,
      activeRivals: ["rival_west", "rival_center_l", "rival_east"]
    },
    {
      index: 2,
      title: "Phase 3: Reserve Commitment",
      shortTitle: "P3: Reserve Push",
      duration: 48,
      fogIntensity: 0.65,
      enemyPressure: 1.02,
      courierCount: 4,
      activeRivals: ["rival_west", "rival_center_l", "rival_center_r", "rival_east"]
    },
    {
      index: 3,
      title: "Phase 4: Coalition Encirclement",
      shortTitle: "P4: Final Victory",
      duration: 45,
      fogIntensity: 0.45,
      enemyPressure: 1.08,
      courierCount: 4,
      activeRivals: ["rival_west", "rival_center_l", "rival_center_r", "rival_east"]
    }
  ];
  var BRIEFING_TOPICS = {
    signal_intro: {
      id: "signal_intro",
      eyebrow: "Concept 1 \u2022 Command & Signals",
      title: "Welcome, Signal Officer!",
      body: "In 1410, armies had no radios. Commanders coordinated Polish, Lithuanian, and Allied banners by sending mounted couriers from the Royal Command Tent with written or horn orders.",
      tip: "Tap any Allied Banner on the map, then choose an order (ADVANCE, HOLD, FEINT, or RALLY) to dispatch a courier horse.",
      realWorld: "Just like modern emergency dispatchers or project coordinators, keeping every team updated prevents confusion when plans change."
    },
    supply_bottleneck: {
      id: "supply_bottleneck",
      eyebrow: "Concept 2 \u2022 Logistics & Bottlenecks",
      title: "Supply Lines & Marshy Bottlenecks",
      body: 'A "supply line" is the route that carries messages and help to a unit. You only have a few courier horses, and muddy marshes on the left and right flanks slow riders down to half speed!',
      tip: "Watch each banner's gold Signal bar. If a flank banner drops low, send a courier early because marsh trails take longer.",
      realWorld: 'In real-world delivery networks and traffic systems, a single narrow bridge or slow road creates a "bottleneck" that delays everything behind it.'
    },
    speed_dash: {
      id: "speed_dash",
      eyebrow: "Concept 3 \u2022 Urgency & Tradeoffs",
      title: "Speed Dash (Full Gallop)",
      body: "When a banner urgently needs new orders, you can command your riding couriers to Speed Dash at full gallop across the field! This uses Horse Stamina, which needs time to recover.",
      tip: "Tap SPEED DASH (or press SPACE) while a courier is riding to double their speed and clear nearby morning fog.",
      realWorld: "Using express shipping or overtime solves an urgent deadline, but overusing it drains your budget and energy\u2014so save it for key moments."
    },
    morning_fog: {
      id: "morning_fog",
      eyebrow: "Concept 4 \u2022 Incomplete Information",
      title: "Shifting Morning Fog",
      body: "Thick July mist drifts across the clearings at Grunwald, temporarily hiding rival knight blocks from view. When fog covers an area, you must rely on scouting couriers and banner status.",
      tip: "Couriers riding near fog reveal hidden rival blocks briefly. Keep vulnerable wings on HOLD or RALLY if you lose sight of the enemy.",
      realWorld: "Decision-makers rarely have 100% of the facts at once\u2014good planning uses check-ins and scouting to reduce uncertainty."
    },
    flank_feint: {
      id: "flank_feint",
      eyebrow: "Concept 5 \u2022 Tactical Maneuver",
      title: "Flank-Feint Recovery Window!",
      body: 'At Grunwald, the Lithuanian Right Wing pulled back in a tactical "feint" (a planned mock retreat) to draw rival knights out of formation, then rallied to trap them!',
      tip: "First send FEINT to the Lithuanian Right Wing, then send RALLY before the golden timer runs out to crush the overextended enemy.",
      realWorld: "In chess, sports, and negotiation, drawing an opponent out of position only works if your team regroups on schedule!"
    },
    reserve_window: {
      id: "reserve_window",
      eyebrow: "Concept 6 \u2022 Resource Timing",
      title: "Reserve Commitment Window!",
      body: 'A "reserve" is a fresh unit held back until the decisive moment. An extra 4th courier horse has joined your tent! Commit the Royal Reserve Banner now while the enemy center is stretched thin.',
      tip: "Select the Royal Reserve Banner (center-south) and dispatch ADVANCE before the golden window closes to turn the tide of battle!",
      realWorld: "Saving backup resources\u2014like a relief pitcher, emergency fund, or backup generator\u2014gives you the power to act when it matters most."
    }
  };

  // src/scenes/BattleScene.ts
  var FACTION_COLORS = {
    polish: { fill: 9379364, border: 15779678 },
    lithuanian: { fill: 10893854, border: 16241254 },
    allied: { fill: 2247808, border: 15122780 }
  };
  var BattleScene = class extends import_phaser.default.Scene {
    sim;
    onStateChanged;
    mapImage;
    routeGfx;
    fogGfx;
    fxGfx;
    tentSprite;
    tentLabel;
    bannerVisuals = /* @__PURE__ */ new Map();
    rivalVisuals = /* @__PURE__ */ new Map();
    courierSprites = /* @__PURE__ */ new Map();
    calloutTexts = /* @__PURE__ */ new Map();
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    mapScale = 1;
    pulseTime = 0;
    constructor() {
      super({ key: "BattleScene" });
    }
    init(data) {
      this.sim = data.sim;
      this.onStateChanged = data.onStateChanged;
      this.bannerVisuals.clear();
      this.rivalVisuals.clear();
      this.courierSprites.clear();
      this.calloutTexts.clear();
      this.pulseTime = 0;
    }
    preload() {
      this.load.image("grunwald_map", "assets/backgrounds/grunwald_map.png");
      this.load.image("command_tent", "assets/sprites/command_tent.png");
      this.load.image("courier_horse", "assets/sprites/courier_horse.png");
      this.load.image("emblem_polish", "assets/sprites/emblem_polish.png");
      this.load.image("emblem_lithuanian", "assets/sprites/emblem_lithuanian.png");
      this.load.image("emblem_allied", "assets/sprites/emblem_allied.png");
      this.load.image("emblem_rival", "assets/sprites/emblem_rival.png");
    }
    create() {
      this.mapImage = this.add.image(0, 0, "grunwald_map").setOrigin(0.5, 0.5).setDepth(0);
      this.routeGfx = this.add.graphics().setDepth(2);
      this.fxGfx = this.add.graphics().setDepth(4);
      this.tentSprite = this.add.image(0, 0, "command_tent").setDepth(6);
      this.tentLabel = this.add.text(0, 0, "ROYAL COMMAND", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#f5ebd6",
        backgroundColor: "rgba(24,30,27,0.84)",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5, 0).setDepth(7);
      for (const banner of this.sim.banners) {
        this.createBannerVisual(banner);
      }
      for (const rival of this.sim.rivals) {
        this.createRivalVisual(rival);
      }
      this.fogGfx = this.add.graphics().setDepth(18);
      this.layoutForViewport(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutForViewport(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
    }
    createBannerVisual(banner) {
      const palette = FACTION_COLORS[banner.faction] || FACTION_COLORS.polish;
      const container = this.add.container(0, 0).setDepth(10);
      const w = 148;
      const h = 58;
      const shadow = this.add.rectangle(3, 5, w, h, 0, 0.42);
      const windowRing = this.add.rectangle(0, 0, w + 14, h + 14, 16767083, 0).setStrokeStyle(3.5, 16767083, 1).setVisible(false);
      const selRing = this.add.rectangle(0, 0, w + 8, h + 8, 16777215, 0).setStrokeStyle(3, 16774604, 1).setVisible(false);
      const cardBg = this.add.rectangle(0, 0, w, h, palette.fill, 0.94).setStrokeStyle(2.5, palette.border, 1);
      const emblem = this.add.image(-w / 2 + 23, 0, banner.emblemKey).setDisplaySize(38, 42);
      const nameText = this.add.text(-w / 2 + 46, -21, banner.shortName, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#fff7e6"
      }).setOrigin(0, 0);
      const orderBadge = this.add.text(-w / 2 + 46, -5, banner.order, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "10px",
        color: "#ffe07d",
        backgroundColor: "rgba(18,22,19,0.72)",
        padding: { x: 4, y: 1 }
      }).setOrigin(0, 0);
      const barX = -w / 2 + 46;
      const barW = 90;
      const cohBg = this.add.rectangle(barX, 13, barW, 5, 1448472, 0.85).setOrigin(0, 0.5);
      const cohesionFill = this.add.rectangle(barX, 13, barW, 5, 7136126, 1).setOrigin(0, 0.5);
      const comBg = this.add.rectangle(barX, 21, barW, 4, 1448472, 0.85).setOrigin(0, 0.5);
      const commsFill = this.add.rectangle(barX, 21, barW, 4, 15911012, 1).setOrigin(0, 0.5);
      const warnIcon = this.add.text(w / 2 - 4, -h / 2 - 4, "!", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "14px",
        color: "#ffffff",
        backgroundColor: "#d92b2b",
        padding: { x: 5, y: 1 }
      }).setOrigin(0.5, 0.5).setVisible(false);
      container.add([shadow, windowRing, selRing, cardBg, emblem, nameText, orderBadge, cohBg, cohesionFill, comBg, commsFill, warnIcon]);
      container.setSize(w + 12, h + 12);
      container.setInteractive({ useHandCursor: true });
      container.on("pointerdown", () => {
        this.sim.selectBanner(banner.id);
        this.onStateChanged?.();
      });
      this.bannerVisuals.set(banner.id, {
        container,
        shadow,
        cardBg,
        selRing,
        windowRing,
        emblem,
        nameText,
        orderBadge,
        cohesionFill,
        commsFill,
        warnIcon
      });
    }
    createRivalVisual(rival) {
      const container = this.add.container(0, 0).setDepth(9);
      const w = 132;
      const h = 48;
      const shadow = this.add.rectangle(3, 4, w, h, 0, 0.42);
      const cardBg = this.add.rectangle(0, 0, w, h, 15394265, 0.95).setStrokeStyle(2.5, 2435114, 1);
      const emblem = this.add.image(-w / 2 + 20, 0, "emblem_rival").setDisplaySize(32, 36);
      const nameText = this.add.text(-w / 2 + 40, -14, rival.name.replace("Order ", ""), {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11.5px",
        fontStyle: "bold",
        color: "#1e1c1a"
      }).setOrigin(0, 0);
      const barX = -w / 2 + 40;
      const barW = 80;
      const bg = this.add.rectangle(barX, 10, barW, 5, 2829099, 0.65).setOrigin(0, 0.5);
      const strengthFill = this.add.rectangle(barX, 10, barW, 5, 2895925, 1).setOrigin(0, 0.5);
      container.add([shadow, cardBg, emblem, nameText, bg, strengthFill]);
      this.rivalVisuals.set(rival.id, {
        container,
        cardBg,
        emblem,
        nameText,
        strengthFill
      });
    }
    layoutForViewport(vw, vh) {
      const isPortrait = vh > vw;
      const topPad = isPortrait ? 154 : 108;
      const bottomPad = isPortrait ? 150 : 88;
      const availW = Math.max(320, vw);
      const availH = Math.max(240, vh - topPad - bottomPad);
      const coverScale = Math.max(vw / 2048, vh / 1024);
      this.mapImage.setPosition(vw / 2, vh / 2);
      this.mapImage.setDisplaySize(2048 * coverScale, 1024 * coverScale);
      const playW = isPortrait ? availW * 0.94 : Math.min(availW * 0.94, availH * 2.05);
      const playH = isPortrait ? Math.min(availH * 0.95, playW * 1.18) : Math.min(availH * 0.96, playW * 0.6);
      this.mapRect = {
        x: (vw - playW) / 2,
        y: topPad + (availH - playH) / 2,
        w: playW,
        h: playH
      };
      this.mapScale = isPortrait ? import_phaser.default.Math.Clamp(playW / 690, 0.5, 0.72) : import_phaser.default.Math.Clamp(Math.min(playW / 1120, playH / 540), 0.58, 1);
      const tentScreen = this.toScreen(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y);
      const tentSize = Math.round(76 * this.mapScale);
      this.tentSprite.setPosition(tentScreen.x, tentScreen.y).setDisplaySize(tentSize, tentSize);
      this.tentLabel.setPosition(tentScreen.x, tentScreen.y + tentSize * 0.44).setScale(Math.max(0.8, this.mapScale));
    }
    toScreen(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.pulseTime += dt;
      this.sim.step(dt);
      this.renderRoutesAndFx();
      this.renderBanners();
      this.renderRivals();
      this.renderCouriers();
      this.renderFog();
      this.renderCallouts();
      this.onStateChanged?.();
    }
    renderRoutesAndFx() {
      this.routeGfx.clear();
      this.fxGfx.clear();
      for (const banner of this.sim.banners) {
        if (banner.routed) continue;
        const isSelected = this.sim.selectedBannerId === banner.id;
        const lineColor = banner.terrain === "marsh" ? 5677978 : banner.terrain === "woods" ? 10142838 : 15783570;
        const alpha = isSelected ? 0.9 : 0.42;
        const width = isSelected ? 4 * this.mapScale : 2.5 * this.mapScale;
        this.routeGfx.lineStyle(width, lineColor, alpha);
        this.routeGfx.beginPath();
        banner.waypoints.forEach((wp, idx) => {
          const pt = this.toScreen(wp.x, wp.y);
          if (idx === 0) this.routeGfx.moveTo(pt.x, pt.y);
          else this.routeGfx.lineTo(pt.x, pt.y);
        });
        this.routeGfx.strokePath();
        if (banner.terrain === "marsh") {
          const mid = this.toScreen(banner.waypoints[2].x, banner.waypoints[2].y);
          this.routeGfx.fillStyle(2641224, 0.85);
          this.routeGfx.fillCircle(mid.x, mid.y, 7 * this.mapScale);
          this.routeGfx.lineStyle(1.5, 9098955, 0.9);
          this.routeGfx.strokeCircle(mid.x, mid.y, 7 * this.mapScale);
        }
      }
      for (const r of this.sim.rivals) {
        if (!r.active || r.routed || r.hiddenInFog) continue;
        const target = this.sim.banners.find((b) => b.id === r.targetBannerId && !b.routed);
        if (!target || !target.engaged) continue;
        const p1 = this.toScreen(r.pos.x, r.pos.y);
        const p2 = this.toScreen(target.position.x, target.position.y + target.offsetY);
        const pulse = 0.45 + 0.35 * Math.sin(this.pulseTime * 9);
        this.fxGfx.lineStyle(3 * this.mapScale, 15883348, pulse);
        this.fxGfx.beginPath();
        this.fxGfx.moveTo(p1.x, p1.y);
        this.fxGfx.lineTo(p2.x, p2.y);
        this.fxGfx.strokePath();
      }
      const tentPt = this.toScreen(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y);
      const avail = this.sim.getAvailableCouriers();
      const total = this.sim.maxCouriers;
      for (let i = 0; i < total; i++) {
        const ox = (i - (total - 1) / 2) * 16 * this.mapScale;
        const oy = -42 * this.mapScale;
        const ready = i < avail;
        this.fxGfx.fillStyle(ready ? 15911012 : 3881526, ready ? 1 : 0.65);
        this.fxGfx.fillCircle(tentPt.x + ox, tentPt.y + oy, 5.5 * this.mapScale);
        this.fxGfx.lineStyle(1.5, 1709844, 0.9);
        this.fxGfx.strokeCircle(tentPt.x + ox, tentPt.y + oy, 5.5 * this.mapScale);
      }
    }
    renderBanners() {
      const win = this.sim.activeWindow;
      const pulse = 0.65 + 0.35 * Math.sin(this.pulseTime * 6.5);
      for (const b of this.sim.banners) {
        const vis = this.bannerVisuals.get(b.id);
        if (!vis) continue;
        const pos = this.toScreen(b.position.x, b.position.y + b.offsetY);
        vis.container.setPosition(pos.x, pos.y);
        vis.container.setScale(this.mapScale);
        if (b.routed) {
          vis.container.setAlpha(0.35);
          vis.orderBadge.setText("ROUTED");
          vis.selRing.setVisible(false);
          vis.windowRing.setVisible(false);
          vis.warnIcon.setVisible(false);
          continue;
        }
        vis.container.setAlpha(1);
        vis.selRing.setVisible(this.sim.selectedBannerId === b.id);
        const isWindowTarget = Boolean(win && win.bannerId === b.id && !win.completed && !win.failed);
        vis.windowRing.setVisible(isWindowTarget);
        if (isWindowTarget) {
          vis.windowRing.setAlpha(pulse);
        }
        vis.orderBadge.setText(b.order);
        vis.cohesionFill.setDisplaySize(Math.max(1, 90 * (b.cohesion / 100)), 5);
        vis.cohesionFill.setFillStyle(b.cohesion > 45 ? 7136126 : b.cohesion > 24 ? 15911012 : 15751770);
        vis.commsFill.setDisplaySize(Math.max(1, 90 * (b.comms / 100)), 4);
        vis.commsFill.setFillStyle(b.comms > 30 ? 15911012 : 15751770);
        const lowCommsOrHp = b.comms < 28 || b.cohesion < 35;
        vis.warnIcon.setVisible(lowCommsOrHp);
        if (lowCommsOrHp) {
          vis.warnIcon.setScale(0.9 + 0.18 * pulse);
        }
        if (b.lastOrderFlash > 0) {
          vis.cardBg.setStrokeStyle(3.5, 16777215, 1);
        } else {
          const palette = FACTION_COLORS[b.faction] || FACTION_COLORS.polish;
          vis.cardBg.setStrokeStyle(2.5, palette.border, 1);
        }
      }
    }
    renderRivals() {
      for (const r of this.sim.rivals) {
        const vis = this.rivalVisuals.get(r.id);
        if (!vis) continue;
        if (!r.active || r.routed) {
          vis.container.setVisible(false);
          continue;
        }
        vis.container.setVisible(true);
        const pos = this.toScreen(r.pos.x, r.pos.y);
        vis.container.setPosition(pos.x, pos.y);
        vis.container.setScale(this.mapScale);
        vis.container.setAlpha(r.hiddenInFog ? 0.14 : 1);
        vis.strengthFill.setDisplaySize(Math.max(1, 80 * (r.strength / 100)), 5);
        vis.cardBg.setFillStyle(r.damageFlash > 0.2 ? 16102832 : 15394265, 0.95);
      }
    }
    renderCouriers() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const c of this.sim.couriers) {
        activeIds.add(c.id);
        let sprite = this.courierSprites.get(c.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "courier_horse").setDepth(14);
          this.courierSprites.set(c.id, sprite);
        }
        const pos = this.toScreen(c.pos.x, c.pos.y);
        const bob = Math.sin(this.pulseTime * (c.dashing ? 22 : 13) + c.id) * 3 * this.mapScale;
        const size = Math.round(54 * this.mapScale);
        sprite.setPosition(pos.x, pos.y + bob);
        sprite.setDisplaySize(size, size);
        sprite.setFlipX(!c.facingRight);
        if (c.dashing) {
          sprite.setTint(16771494);
          this.fxGfx.fillStyle(16767083, 0.55);
          this.fxGfx.fillCircle(pos.x + (c.facingRight ? -18 : 18) * this.mapScale, pos.y + 8 * this.mapScale, 7 * this.mapScale);
        } else {
          sprite.clearTint();
        }
      }
      for (const [id, sprite] of this.courierSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.courierSprites.delete(id);
        }
      }
    }
    renderFog() {
      this.fogGfx.clear();
      for (const fog of this.sim.fogBanks) {
        const c = this.toScreen(fog.x, fog.y);
        const rx = fog.rx * this.mapRect.w;
        const ry = fog.ry * this.mapRect.h;
        this.fogGfx.fillStyle(14477023, fog.alpha * 0.45);
        this.fogGfx.fillEllipse(c.x, c.y, rx * 2.1, ry * 2.1);
        this.fogGfx.fillStyle(15397612, fog.alpha * 0.65);
        this.fogGfx.fillEllipse(c.x - rx * 0.25, c.y - ry * 0.12, rx * 1.4, ry * 1.35);
        this.fogGfx.fillEllipse(c.x + rx * 0.28, c.y + ry * 0.1, rx * 1.35, ry * 1.25);
      }
    }
    renderCallouts() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const callout of this.sim.callouts) {
        activeIds.add(callout.id);
        let txt = this.calloutTexts.get(callout.id);
        if (!txt) {
          txt = this.add.text(0, 0, callout.text, {
            fontFamily: "SpaceMono, monospace",
            fontSize: "13px",
            color: callout.color,
            backgroundColor: "rgba(18,22,19,0.82)",
            padding: { x: 6, y: 3 }
          }).setOrigin(0.5, 0.5).setDepth(24);
          this.calloutTexts.set(callout.id, txt);
        }
        const pos = this.toScreen(callout.x, callout.y);
        const progress = callout.age / callout.maxAge;
        txt.setPosition(pos.x, pos.y - progress * 30 * this.mapScale);
        txt.setAlpha(1 - Math.pow(progress, 2));
        txt.setScale(Math.max(0.85, this.mapScale));
      }
      for (const [id, txt] of this.calloutTexts.entries()) {
        if (!activeIds.has(id)) {
          txt.destroy();
          this.calloutTexts.delete(id);
        }
      }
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

  // src/systems/audioManager.ts
  var TacticalAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.72,
        muteStorageKey: "grunwald_signal_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/grunwald_theme.mp3",
        click: "assets/audio/sfx_click.wav",
        gallop: "assets/audio/sfx_gallop.wav",
        dash: "assets/audio/sfx_dash.wav",
        horn: "assets/audio/sfx_horn.wav",
        fog: "assets/audio/sfx_fog.wav",
        clash: "assets/audio/sfx_clash.wav",
        victory: "assets/audio/sfx_victory.wav",
        defeat: "assets/audio/sfx_defeat.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.38, fadeMs: 600 });
      }
    }
    playClick() {
      this.audio.playSfx("click", { volume: 0.55, jitter: 0.08 });
    }
    playGallop() {
      this.audio.playSfx("gallop", { volume: 0.65, jitter: 0.06 });
    }
    playDash() {
      this.audio.playSfx("dash", { volume: 0.78 });
    }
    playHorn() {
      this.audio.playSfx("horn", { volume: 0.68, jitter: 0.04 });
    }
    playFog() {
      this.audio.playSfx("fog", { volume: 0.5 });
    }
    playClash() {
      this.audio.playSfx("clash", { volume: 0.35, minGapMs: 700, jitter: 0.12 });
    }
    playVictory() {
      this.audio.playSfx("victory", { volume: 0.85 });
    }
    playDefeat() {
      this.audio.playSfx("defeat", { volume: 0.8 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      if (!muted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/systems/simulation.ts
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function samplePath(waypoints, progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    const segCount = waypoints.length - 1;
    if (segCount <= 0) return { pos: { ...waypoints[0] }, dx: 1 };
    const scaled = clamped * segCount;
    const idx = Math.min(segCount - 1, Math.floor(scaled));
    const localT = scaled - idx;
    const p0 = waypoints[idx];
    const p1 = waypoints[idx + 1];
    return {
      pos: {
        x: lerp(p0.x, p1.x, localT),
        y: lerp(p0.y, p1.y, localT)
      },
      dx: p1.x - p0.x
    };
  }
  var TacticalSimulation = class {
    screen = "title";
    banners = [];
    rivals = [];
    couriers = [];
    fogBanks = [];
    callouts = [];
    score = 0;
    highScore = 0;
    phaseIndex = 0;
    phaseElapsed = 0;
    maxCouriers = 3;
    dashStamina = 100;
    selectedBannerId = "polish_center";
    paused = false;
    victory = false;
    tutorialStep = 0;
    // 0: select, 1: dispatch, 2: speed dash, 3: done
    tutorialSkipped = false;
    seenBriefings = /* @__PURE__ */ new Set();
    unlockedBriefings = [];
    activeBriefing = null;
    activeWindow = null;
    ordersDelivered = 0;
    dashesUsed = 0;
    windowsHit = 0;
    nextCourierId = 1;
    nextCalloutId = 1;
    elapsedTotal = 0;
    clashSoundCooldown = 0;
    fogBriefingTriggered = false;
    bottleneckBriefingTriggered = false;
    dashBriefingTriggered = false;
    feintWindowSpawned = false;
    reserveWindowSpawned = false;
    callbacks;
    constructor(callbacks = {}) {
      this.callbacks = callbacks;
      this.initEntities();
    }
    initEntities() {
      this.banners = BANNER_CONFIGS.map((cfg) => ({
        ...cfg,
        position: { ...cfg.position },
        waypoints: cfg.waypoints.map((w) => ({ ...w })),
        cohesion: 100,
        comms: cfg.isReserve ? 100 : 88,
        order: cfg.defaultOrder,
        routed: false,
        engaged: false,
        feintActive: false,
        feintTimer: 0,
        reserveCommitted: false,
        lastOrderFlash: 0,
        damageFlash: 0,
        offsetY: 0
      }));
      this.rivals = RIVAL_CONFIGS.map((cfg) => ({
        ...cfg,
        homePos: { ...cfg.homePos },
        pos: { ...cfg.homePos },
        strength: 100,
        pressure: 1,
        active: PHASES[0].activeRivals.includes(cfg.id),
        routed: false,
        luredByFeint: false,
        hiddenInFog: false,
        damageFlash: 0
      }));
      this.couriers = [];
      this.callouts = [];
      this.fogBanks = [
        { id: 1, x: 0.24, y: 0.3, rx: 0.19, ry: 0.14, vx: 0.015, vy: 4e-3, alpha: 0.28, targetAlpha: 0.32 },
        { id: 2, x: 0.68, y: 0.27, rx: 0.22, ry: 0.15, vx: -0.013, vy: 3e-3, alpha: 0.28, targetAlpha: 0.34 },
        { id: 3, x: 0.48, y: 0.38, rx: 0.18, ry: 0.12, vx: 0.01, vy: -3e-3, alpha: 0.18, targetAlpha: 0.25 }
      ];
    }
    startNewBattle() {
      this.initEntities();
      this.screen = "playing";
      this.score = 0;
      this.phaseIndex = 0;
      this.phaseElapsed = 0;
      this.maxCouriers = PHASES[0].courierCount;
      this.dashStamina = 100;
      this.selectedBannerId = "polish_center";
      this.paused = false;
      this.victory = false;
      this.ordersDelivered = 0;
      this.dashesUsed = 0;
      this.windowsHit = 0;
      this.elapsedTotal = 0;
      this.activeWindow = null;
      this.activeBriefing = null;
      this.tutorialStep = this.tutorialSkipped ? 3 : 0;
      this.fogBriefingTriggered = false;
      this.bottleneckBriefingTriggered = false;
      this.dashBriefingTriggered = false;
      this.feintWindowSpawned = false;
      this.reserveWindowSpawned = false;
      if (!this.tutorialSkipped && !this.seenBriefings.has("signal_intro")) {
        this.triggerBriefing("signal_intro");
      } else if (this.unlockedBriefings.length === 0) {
        this.unlockedBriefings.push(BRIEFING_TOPICS.signal_intro);
      }
    }
    skipTutorial() {
      this.tutorialSkipped = true;
      this.tutorialStep = 3;
      if (this.activeBriefing && this.activeBriefing.id === "signal_intro") {
        this.dismissBriefing();
      }
    }
    triggerBriefing(topicId) {
      const topic = BRIEFING_TOPICS[topicId];
      if (!topic) return;
      if (!this.unlockedBriefings.some((t) => t.id === topicId)) {
        this.unlockedBriefings.push(topic);
      }
      if (this.seenBriefings.has(topicId)) return;
      this.seenBriefings.add(topicId);
      this.activeBriefing = topic;
      this.paused = true;
      this.callbacks.onBriefing?.(topic);
    }
    dismissBriefing() {
      if (!this.activeBriefing) return;
      this.activeBriefing = null;
      this.paused = false;
      this.callbacks.onSfx?.("click");
    }
    getAvailableCouriers() {
      return Math.max(0, this.maxCouriers - this.couriers.length);
    }
    selectBanner(bannerId) {
      const b = this.banners.find((item) => item.id === bannerId);
      if (!b) return;
      this.selectedBannerId = b.id;
      this.callbacks.onSfx?.("click");
      if (this.screen === "playing" && this.tutorialStep === 0) {
        this.tutorialStep = 1;
      }
    }
    dispatchOrder(bannerId, order) {
      if (this.screen !== "playing" || this.paused) return false;
      const banner = this.banners.find((b) => b.id === bannerId);
      if (!banner || banner.routed) return false;
      if (this.getAvailableCouriers() <= 0) {
        this.addCallout(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y - 0.05, "No Couriers Ready!", "#f5847a");
        this.callbacks.onSfx?.("click");
        return false;
      }
      const courier = {
        id: this.nextCourierId++,
        targetBannerId: banner.id,
        order,
        waypoints: banner.waypoints.map((w) => ({ ...w })),
        progress: 0,
        returning: false,
        pos: { ...COMMAND_TENT_POS },
        facingRight: banner.position.x >= COMMAND_TENT_POS.x,
        dashing: false,
        dashTimer: 0,
        currentTerrain: "field"
      };
      this.couriers.push(courier);
      this.selectedBannerId = banner.id;
      this.callbacks.onSfx?.("gallop");
      this.addCallout(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y - 0.05, `Courier -> ${banner.shortName}`, "#f2c864");
      if (this.tutorialStep === 1) {
        this.tutorialStep = 2;
        if (!this.dashBriefingTriggered) {
          this.dashBriefingTriggered = true;
          this.triggerBriefing("speed_dash");
        }
      }
      if (banner.terrain === "marsh" && !this.bottleneckBriefingTriggered) {
        this.bottleneckBriefingTriggered = true;
        this.triggerBriefing("supply_bottleneck");
      }
      return true;
    }
    triggerSpeedDash() {
      if (this.screen !== "playing" || this.paused) return false;
      if (this.couriers.length === 0 || this.dashStamina < 32) {
        this.callbacks.onSfx?.("click");
        return false;
      }
      let boosted = false;
      for (const c of this.couriers) {
        if (!c.dashing) {
          c.dashing = true;
          c.dashTimer = 3.2;
          boosted = true;
        }
      }
      if (!boosted) return false;
      this.dashStamina = Math.max(0, this.dashStamina - 40);
      this.dashesUsed += 1;
      this.score += 25;
      this.callbacks.onSfx?.("dash");
      const first = this.couriers[0];
      this.addCallout(first.pos.x, first.pos.y - 0.05, "FULL GALLOP!", "#ffd973");
      if (this.tutorialStep === 2) {
        this.tutorialStep = 3;
      }
      return true;
    }
    addCallout(x, y, text, color) {
      this.callouts.push({
        id: this.nextCalloutId++,
        x,
        y,
        text,
        color,
        age: 0,
        maxAge: 1.85
      });
    }
    step(dt) {
      const safeDt = Math.min(Math.max(dt, 0), 0.1);
      this.elapsedTotal += safeDt;
      this.updateFog(safeDt);
      if (this.screen !== "playing" || this.paused) {
        return;
      }
      const phase = PHASES[this.phaseIndex];
      this.phaseElapsed += safeDt;
      this.clashSoundCooldown = Math.max(0, this.clashSoundCooldown - safeDt);
      const idleHorses = this.getAvailableCouriers();
      const regenRate = 8.5 + idleHorses * 3.2;
      this.dashStamina = Math.min(100, this.dashStamina + regenRate * safeDt);
      if (this.phaseIndex === 0 && this.phaseElapsed > 13 && !this.fogBriefingTriggered && this.tutorialStep >= 2) {
        this.fogBriefingTriggered = true;
        this.callbacks.onSfx?.("fog");
        this.triggerBriefing("morning_fog");
      }
      if (this.phaseIndex === 0 && this.phaseElapsed > 24 && !this.bottleneckBriefingTriggered) {
        this.bottleneckBriefingTriggered = true;
        this.triggerBriefing("supply_bottleneck");
      }
      if (this.phaseIndex === 1 && this.phaseElapsed > 7 && !this.feintWindowSpawned) {
        this.feintWindowSpawned = true;
        const lith = this.banners.find((b) => b.id === "lithuanian_right");
        if (lith && !lith.routed) {
          this.activeWindow = {
            id: "flank_feint",
            title: "Flank-Feint Recovery: Send FEINT to Lithuanian Wing!",
            bannerId: "lithuanian_right",
            requiredOrder: "FEINT",
            step: 1,
            timeRemaining: 26,
            duration: 26,
            completed: false,
            failed: false
          };
          this.callbacks.onSfx?.("horn");
          this.triggerBriefing("flank_feint");
        }
      }
      if (this.phaseIndex === 2 && this.phaseElapsed > 6 && !this.reserveWindowSpawned) {
        this.reserveWindowSpawned = true;
        const res = this.banners.find((b) => b.id === "royal_reserve");
        if (res && !res.routed) {
          this.activeWindow = {
            id: "reserve_commit",
            title: "Reserve Window: Send ADVANCE to Royal Reserve!",
            bannerId: "royal_reserve",
            requiredOrder: "ADVANCE",
            step: 1,
            timeRemaining: 24,
            duration: 24,
            completed: false,
            failed: false
          };
          this.callbacks.onSfx?.("horn");
          this.triggerBriefing("reserve_window");
        }
      }
      if (this.activeWindow && !this.activeWindow.completed && !this.activeWindow.failed) {
        this.activeWindow.timeRemaining -= safeDt;
        if (this.activeWindow.timeRemaining <= 0) {
          this.activeWindow.failed = true;
          this.addCallout(0.5, 0.34, "Tactical Window Missed!", "#f06e6e");
          this.activeWindow = null;
        }
      }
      this.updateCouriers(safeDt);
      this.updateCombat(safeDt, phase.enemyPressure);
      for (let i = this.callouts.length - 1; i >= 0; i--) {
        this.callouts[i].age += safeDt;
        if (this.callouts[i].age >= this.callouts[i].maxAge) {
          this.callouts.splice(i, 1);
        }
      }
      const standingCount = this.banners.filter((b) => !b.routed).length;
      if (standingCount <= 2) {
        this.finishBattle(false);
        return;
      }
      if (this.phaseElapsed >= phase.duration) {
        if (this.phaseIndex < PHASES.length - 1) {
          this.advancePhase();
        } else {
          this.finishBattle(true);
        }
      }
    }
    advancePhase() {
      this.phaseIndex += 1;
      this.phaseElapsed = 0;
      const nextPhase = PHASES[this.phaseIndex];
      this.maxCouriers = nextPhase.courierCount;
      this.score += 180;
      this.callbacks.onSfx?.("horn");
      this.addCallout(0.5, 0.24, `${nextPhase.title}`, "#ffe07d");
      for (const r of this.rivals) {
        if (nextPhase.activeRivals.includes(r.id)) {
          r.active = true;
          if (r.routed) {
            r.routed = false;
            r.strength = 72;
            r.pos = { ...r.homePos };
          }
        }
      }
    }
    finishBattle(victory) {
      this.screen = "gameover";
      this.victory = victory;
      const standingCount = this.banners.filter((b) => !b.routed).length;
      if (victory) {
        this.score += standingCount * 120 + this.windowsHit * 200;
        this.callbacks.onSfx?.("victory");
      } else {
        this.callbacks.onSfx?.("defeat");
      }
      this.highScore = Math.max(this.highScore, Math.round(this.score));
      this.callbacks.onGameOver?.(victory, Math.round(this.score));
    }
    updateCouriers(dt) {
      for (let i = this.couriers.length - 1; i >= 0; i--) {
        const c = this.couriers[i];
        const targetBanner = this.banners.find((b) => b.id === c.targetBannerId);
        const terrain = targetBanner ? targetBanner.terrain : "field";
        c.currentTerrain = c.progress > 0.35 ? terrain : "field";
        const terrainMult = TERRAIN_SPEED[c.currentTerrain];
        if (c.dashing) {
          c.dashTimer -= dt;
          if (c.dashTimer <= 0) c.dashing = false;
        }
        const dashMult = c.dashing ? c.currentTerrain === "field" ? 2.35 : 1.75 : 1;
        const baseSpeed = c.returning ? 0.36 : 0.28;
        const delta = baseSpeed * terrainMult * dashMult * dt;
        if (!c.returning) {
          c.progress += delta;
          if (c.progress >= 1) {
            c.progress = 1;
            c.returning = true;
            this.deliverOrder(c);
          }
        } else {
          c.progress -= delta;
          if (c.progress <= 0) {
            this.couriers.splice(i, 1);
            continue;
          }
        }
        const sampled = samplePath(c.waypoints, c.progress);
        c.pos = sampled.pos;
        const dirX = c.returning ? -sampled.dx : sampled.dx;
        if (Math.abs(dirX) > 2e-3) {
          c.facingRight = dirX >= 0;
        }
      }
    }
    deliverOrder(c) {
      const banner = this.banners.find((b) => b.id === c.targetBannerId);
      if (!banner || banner.routed) return;
      banner.order = c.order;
      banner.comms = 100;
      banner.lastOrderFlash = 1;
      this.ordersDelivered += 1;
      this.score += 55;
      this.callbacks.onSfx?.("horn");
      let label = `${c.order}!`;
      let color = "#ffe07d";
      if (c.order === "RALLY") {
        banner.cohesion = Math.min(100, banner.cohesion + 24);
        label = "RALLIED +24";
        color = "#8ff0a4";
      } else if (c.order === "FEINT") {
        banner.feintActive = true;
        banner.feintTimer = 14;
        label = "FEINT LURE!";
        color = "#ffd275";
      } else if (c.order === "ADVANCE" && banner.isReserve && !banner.reserveCommitted) {
        banner.reserveCommitted = true;
        banner.position.y = 0.43;
        label = "RESERVE COMMITTED!";
        color = "#ffe588";
      }
      this.addCallout(banner.position.x, banner.position.y - 0.06, label, color);
      if (this.activeWindow && !this.activeWindow.completed && !this.activeWindow.failed) {
        const win = this.activeWindow;
        if (win.id === "flank_feint" && banner.id === win.bannerId) {
          if (win.step === 1 && c.order === "FEINT") {
            win.step = 2;
            win.requiredOrder = "RALLY";
            win.timeRemaining = 20;
            win.duration = 20;
            win.title = "Enemy Lured! Send RALLY to Lithuanian Wing now!";
            const eastRival = this.rivals.find((r) => r.id === "rival_east");
            if (eastRival) eastRival.luredByFeint = true;
            this.score += 120;
            this.addCallout(banner.position.x, banner.position.y - 0.11, "Rival Lured! Now RALLY!", "#ffe07d");
          } else if (win.step === 2 && c.order === "RALLY") {
            win.completed = true;
            this.windowsHit += 1;
            this.score += 320;
            banner.feintActive = false;
            banner.cohesion = Math.min(100, banner.cohesion + 30);
            const eastRival = this.rivals.find((r) => r.id === "rival_east");
            if (eastRival) {
              eastRival.luredByFeint = false;
              eastRival.strength = Math.max(10, eastRival.strength - 55);
              eastRival.damageFlash = 1;
            }
            this.addCallout(banner.position.x, banner.position.y - 0.11, "FLANK-FEINT RECOVERY +320!", "#8ff0a4");
            this.activeWindow = null;
          }
        } else if (win.id === "reserve_commit" && banner.id === win.bannerId && c.order === "ADVANCE") {
          win.completed = true;
          this.windowsHit += 1;
          this.score += 350;
          for (const r of this.rivals) {
            if (r.id === "rival_center_l" || r.id === "rival_center_r") {
              r.strength = Math.max(12, r.strength - 42);
              r.damageFlash = 1;
            }
          }
          this.addCallout(banner.position.x, banner.position.y - 0.11, "DECISIVE RESERVE +350!", "#8ff0a4");
          this.activeWindow = null;
        }
      }
    }
    updateCombat(dt, phasePressure) {
      for (const b of this.banners) {
        if (b.routed) continue;
        b.lastOrderFlash = Math.max(0, b.lastOrderFlash - dt * 1.4);
        b.damageFlash = Math.max(0, b.damageFlash - dt * 2.2);
        const decayRate = b.isReserve && !b.reserveCommitted ? 1.5 : 3.4;
        b.comms = Math.max(0, b.comms - decayRate * dt);
        if (b.feintActive) {
          b.feintTimer -= dt;
          if (b.feintTimer <= 0) b.feintActive = false;
        }
        if (b.order === "RALLY" && b.comms > 20) {
          b.cohesion = Math.min(100, b.cohesion + 4.8 * dt);
        }
        const targetOffset = b.order === "ADVANCE" ? -0.035 : b.order === "FEINT" ? 0.045 : b.order === "RALLY" ? 0.015 : 0;
        b.offsetY = lerp(b.offsetY, targetOffset, Math.min(1, dt * 3));
        b.engaged = false;
      }
      const reserveBanner = this.banners.find((b) => b.id === "royal_reserve");
      const reserveBonus = reserveBanner && !reserveBanner.routed && reserveBanner.reserveCommitted ? 1.35 : 1;
      for (const r of this.rivals) {
        r.damageFlash = Math.max(0, r.damageFlash - dt * 2.5);
        if (!r.active || r.routed) continue;
        let target = this.banners.find((b) => b.id === r.targetBannerId);
        if (!target || target.routed) {
          target = this.banners.find((b) => !b.routed);
        }
        if (!target) continue;
        const engageY = r.luredByFeint ? target.position.y - 0.05 : target.position.y - 0.13;
        const targetX = lerp(r.homePos.x, target.position.x, 0.75);
        r.pos.x = lerp(r.pos.x, targetX, Math.min(1, dt * 0.9));
        r.pos.y = lerp(r.pos.y, engageY, Math.min(1, dt * (r.luredByFeint ? 1.4 : 0.75)));
        const dist = Math.hypot(r.pos.x - target.position.x, r.pos.y - target.position.y);
        if (dist < 0.22) {
          target.engaged = true;
          const isolatedPenalty = target.comms < 25 ? 1.65 : 1;
          const orderDefense = target.order === "HOLD" ? 0.58 : target.order === "RALLY" ? 0.72 : target.order === "FEINT" ? 0.85 : 1.05;
          const orderAttack = target.order === "ADVANCE" ? 1.55 : target.order === "HOLD" ? 0.75 : target.order === "RALLY" ? 0.5 : 0.45;
          const dmgToBanner = 3.2 * phasePressure * isolatedPenalty * orderDefense * dt;
          const dmgToRival = 3 * orderAttack * (target.comms >= 25 ? 1 : 0.55) * reserveBonus * dt;
          target.cohesion = Math.max(0, target.cohesion - dmgToBanner);
          r.strength = Math.max(0, r.strength - dmgToRival);
          if (dmgToBanner > 0.04) {
            target.damageFlash = Math.max(target.damageFlash, 0.35);
          }
          if (this.clashSoundCooldown <= 0) {
            this.clashSoundCooldown = 2.4;
            this.callbacks.onSfx?.("clash");
          }
          if (r.strength <= 0) {
            r.routed = true;
            this.score += 140;
            this.addCallout(r.pos.x, r.pos.y, `${r.name} Broken!`, "#8ff0a4");
          }
          if (target.cohesion <= 0) {
            target.routed = true;
            this.addCallout(target.position.x, target.position.y, `${target.shortName} Routed!`, "#f06e6e");
          }
        }
        let inFog = false;
        for (const fog of this.fogBanks) {
          if (fog.alpha < 0.22) continue;
          const nx = (r.pos.x - fog.x) / fog.rx;
          const ny = (r.pos.y - fog.y) / fog.ry;
          if (nx * nx + ny * ny <= 1) {
            inFog = true;
            break;
          }
        }
        if (inFog) {
          for (const c of this.couriers) {
            const cd = Math.hypot(c.pos.x - r.pos.x, c.pos.y - r.pos.y);
            if (cd < (c.dashing ? 0.26 : 0.16)) {
              inFog = false;
              break;
            }
          }
        }
        r.hiddenInFog = inFog;
      }
      const linkedBanners = this.banners.filter((b) => !b.routed && b.comms >= 25).length;
      this.score += linkedBanners * 1.4 * dt;
    }
    updateFog(dt) {
      const targetIntensity = this.screen === "playing" ? PHASES[this.phaseIndex].fogIntensity : 0.28;
      for (const fog of this.fogBanks) {
        fog.x += fog.vx * dt;
        fog.y += fog.vy * dt;
        if (fog.x < 0.12 || fog.x > 0.88) fog.vx *= -1;
        if (fog.y < 0.18 || fog.y > 0.48) fog.vy *= -1;
        let thinned = 1;
        for (const c of this.couriers) {
          if (c.dashing && Math.hypot(c.pos.x - fog.x, c.pos.y - fog.y) < 0.25) {
            thinned = 0.28;
          }
        }
        fog.targetAlpha = targetIntensity * thinned;
        fog.alpha = lerp(fog.alpha, fog.targetAlpha, Math.min(1, dt * 1.5));
      }
    }
    getSnapshot() {
      const phase = PHASES[this.phaseIndex];
      const standingCount = this.banners.filter((b) => !b.routed).length;
      return {
        screen: this.screen,
        score: Math.round(this.score),
        lives: standingCount,
        phaseIndex: this.phaseIndex,
        phaseTitle: phase.shortTitle,
        phaseProgress: Math.min(1, this.phaseElapsed / phase.duration),
        phaseTimeLeft: Math.max(0, Math.ceil(phase.duration - this.phaseElapsed)),
        availableCouriers: this.getAvailableCouriers(),
        maxCouriers: this.maxCouriers,
        dashStamina: Math.round(this.dashStamina),
        selectedBannerId: this.selectedBannerId,
        paused: this.paused,
        victory: this.victory,
        tutorialStep: this.tutorialStep,
        activeBriefing: this.activeBriefing,
        activeWindow: this.activeWindow ? { ...this.activeWindow } : null,
        ordersDelivered: this.ordersDelivered,
        dashesUsed: this.dashesUsed,
        windowsHit: this.windowsHit,
        highScore: this.highScore,
        player: {
          selectedBannerId: this.selectedBannerId,
          availableCouriers: this.getAvailableCouriers(),
          dashStamina: Math.round(this.dashStamina)
        }
      };
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    sim;
    audio;
    isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    topHud = document.getElementById("top-hud");
    bottomHud = document.getElementById("bottom-hud");
    alertBanner = document.getElementById("alert-banner");
    alertBadge = document.getElementById("alert-badge");
    alertText = document.getElementById("alert-text");
    btnSkipTutorial = document.getElementById("btn-skip-tutorial");
    phaseNameEl = document.getElementById("hud-phase-name");
    phaseTimerEl = document.getElementById("hud-phase-timer");
    phaseFillEl = document.getElementById("hud-phase-fill");
    couriersEl = document.getElementById("hud-couriers");
    scoreEl = document.getElementById("hud-score");
    selNameEl = document.getElementById("sel-banner-name");
    selMetaEl = document.getElementById("sel-banner-meta");
    orderBtns = Array.from(document.querySelectorAll(".order-btn"));
    dashBtn = document.getElementById("btn-speed-dash");
    dashSubLabel = document.getElementById("dash-sub-label");
    dashMeterFill = document.getElementById("dash-meter-fill");
    titleOverlay = document.getElementById("title-overlay");
    titleBestScore = document.getElementById("title-best-score");
    btnStart = document.getElementById("btn-start-battle");
    briefingOverlay = document.getElementById("briefing-overlay");
    briefingEyebrow = document.getElementById("briefing-eyebrow");
    briefingTitle = document.getElementById("briefing-title");
    briefingBody = document.getElementById("briefing-body");
    briefingTip = document.getElementById("briefing-tip");
    briefingRealWorld = document.getElementById("briefing-realworld");
    btnBriefingContinue = document.getElementById("btn-briefing-continue");
    glossaryOverlay = document.getElementById("glossary-overlay");
    glossaryList = document.getElementById("glossary-list");
    btnGlossary = document.getElementById("btn-glossary");
    btnGlossaryClose = document.getElementById("btn-glossary-close");
    btnMute = document.getElementById("btn-mute");
    gameoverOverlay = document.getElementById("gameover-overlay");
    aarEyebrow = document.getElementById("aar-eyebrow");
    aarTitle = document.getElementById("aar-title");
    aarSummary = document.getElementById("aar-summary");
    aarScore = document.getElementById("aar-score");
    aarGrade = document.getElementById("aar-grade");
    aarOrders = document.getElementById("aar-orders");
    aarWindows = document.getElementById("aar-windows");
    aarTakeaway = document.getElementById("aar-takeaway");
    btnPlayAgain = document.getElementById("btn-play-again");
    glossaryOpen = false;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.sync();
    }
    bindEvents() {
      const startAction = () => {
        this.audio.unlockAndStartBgm();
        this.audio.playHorn();
        this.sim.startNewBattle();
        this.sync();
      };
      this.btnStart.addEventListener("click", startAction);
      this.btnPlayAgain.addEventListener("click", startAction);
      this.btnBriefingContinue.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.dismissBriefing();
        this.sync();
      });
      this.btnSkipTutorial.addEventListener("click", () => {
        this.audio.playClick();
        this.sim.skipTutorial();
        this.sync();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.sync();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.playClick();
        this.openGlossary();
      });
      this.btnGlossaryClose.addEventListener("click", () => {
        this.audio.playClick();
        this.closeGlossary();
      });
      for (const btn of this.orderBtns) {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          const order = btn.dataset.order;
          if (this.sim.selectedBannerId && order) {
            this.sim.dispatchOrder(this.sim.selectedBannerId, order);
            this.sync();
          }
        });
      }
      this.dashBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.triggerSpeedDash();
        this.sync();
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.code === "Enter" || e.code === "Space")) {
          e.preventDefault();
          startAction();
          return;
        }
        if (this.sim.activeBriefing && (e.code === "Enter" || e.code === "Space" || e.code === "Escape")) {
          e.preventDefault();
          this.sim.dismissBriefing();
          this.sync();
          return;
        }
        if (this.glossaryOpen && e.code === "Escape") {
          this.closeGlossary();
          return;
        }
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        if (e.key >= "1" && e.key <= "5") {
          const idx = Number(e.key) - 1;
          const b = this.sim.banners[idx];
          if (b) {
            this.sim.selectBanner(b.id);
            this.sync();
          }
        } else if (e.code === "KeyQ" && this.sim.selectedBannerId) {
          this.sim.dispatchOrder(this.sim.selectedBannerId, "ADVANCE");
        } else if (e.code === "KeyW" && this.sim.selectedBannerId) {
          this.sim.dispatchOrder(this.sim.selectedBannerId, "HOLD");
        } else if (e.code === "KeyE" && this.sim.selectedBannerId) {
          this.sim.dispatchOrder(this.sim.selectedBannerId, "FEINT");
        } else if (e.code === "KeyR" && this.sim.selectedBannerId) {
          this.sim.dispatchOrder(this.sim.selectedBannerId, "RALLY");
        } else if (e.code === "Space") {
          e.preventDefault();
          this.sim.triggerSpeedDash();
        }
        this.sync();
      });
    }
    showBriefing(topic) {
      this.briefingEyebrow.textContent = topic.eyebrow;
      this.briefingTitle.textContent = topic.title;
      this.briefingBody.textContent = topic.body;
      this.briefingTip.textContent = topic.tip;
      this.briefingRealWorld.textContent = topic.realWorld;
      this.briefingOverlay.classList.remove("hidden");
    }
    openGlossary() {
      this.glossaryOpen = true;
      this.sim.paused = true;
      this.glossaryList.innerHTML = "";
      const list = this.sim.unlockedBriefings;
      if (list.length === 0) {
        this.glossaryList.innerHTML = '<p class="briefing-body">Field concepts unlock automatically as you command the battle.</p>';
      } else {
        for (const item of list) {
          const div = document.createElement("div");
          div.className = "glossary-item";
          div.innerHTML = `
          <div class="glossary-term">${item.title}</div>
          <div class="glossary-def">${item.body}</div>
          <div class="glossary-rw">Real World: ${item.realWorld}</div>
        `;
          this.glossaryList.appendChild(div);
        }
      }
      this.glossaryOverlay.classList.remove("hidden");
    }
    closeGlossary() {
      this.glossaryOpen = false;
      this.glossaryOverlay.classList.add("hidden");
      if (!this.sim.activeBriefing) {
        this.sim.paused = false;
      }
    }
    showGameOver(victory) {
      const snap = this.sim.getSnapshot();
      const standing = snap.lives;
      const grade = !victory ? "C" : snap.score >= 1500 ? "S" : snap.score >= 1100 ? "A" : "B";
      this.aarEyebrow.textContent = victory ? "Victory at Grunwald \u2022 1410" : "Coalition Line Broken \u2022 1410";
      this.aarTitle.textContent = victory ? "Allied Coalition Triumphant!" : "Signal Lines Overwhelmed";
      this.aarSummary.textContent = victory ? `You synchronized ${standing} of 5 Allied banners through shifting morning fog, marshy supply bottlenecks, and decisive tactical windows!` : `Too many banners lost cohesion before couriers could rally them. Watch the gold Signal bars and use Speed Dash when marsh flanks fall behind.`;
      this.aarScore.textContent = String(snap.score);
      this.aarGrade.textContent = grade;
      this.aarOrders.textContent = String(snap.ordersDelivered);
      this.aarWindows.textContent = `${snap.windowsHit}/2`;
      this.aarTakeaway.textContent = "Historical & Real-World Takeaway: Victory at Grunwald relied on coordinating multinational teams across slow terrain and fog\u2014just like real-world logistics, emergency response, and team leadership depend on timely communication and well-timed reserves.";
      this.gameoverOverlay.classList.remove("hidden");
    }
    sync() {
      const snap = this.sim.getSnapshot();
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.titleBestScore.textContent = snap.highScore > 0 ? `Best Command Score: ${snap.highScore}` : "";
      const showHud = snap.screen === "playing";
      this.topHud.classList.toggle("hidden", !showHud);
      this.bottomHud.classList.toggle("hidden", !showHud);
      if (snap.screen !== "gameover") {
        this.gameoverOverlay.classList.add("hidden");
      }
      if (snap.activeBriefing && snap.screen === "playing") {
        this.showBriefing(snap.activeBriefing);
      } else {
        this.briefingOverlay.classList.add("hidden");
      }
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound";
      if (!showHud) {
        this.alertBanner.classList.add("hidden");
        return;
      }
      this.phaseNameEl.textContent = snap.phaseTitle;
      const mins = Math.floor(snap.phaseTimeLeft / 60);
      const secs = snap.phaseTimeLeft % 60;
      this.phaseTimerEl.textContent = `${mins}:${secs < 10 ? "0" : ""}${secs}`;
      this.phaseFillEl.style.width = `${Math.round(snap.phaseProgress * 100)}%`;
      this.couriersEl.textContent = `${snap.availableCouriers}/${snap.maxCouriers}`;
      this.scoreEl.textContent = String(snap.score);
      this.alertBanner.classList.remove("urgent", "window-gold");
      this.btnSkipTutorial.classList.add("hidden");
      if (snap.activeWindow && !snap.activeWindow.completed && !snap.activeWindow.failed) {
        this.alertBanner.classList.remove("hidden");
        this.alertBanner.classList.add("window-gold");
        this.alertBadge.textContent = `WINDOW ${Math.ceil(snap.activeWindow.timeRemaining)}s`;
        this.alertText.textContent = snap.activeWindow.title;
      } else if (snap.tutorialStep < 3) {
        this.alertBanner.classList.remove("hidden");
        this.btnSkipTutorial.classList.remove("hidden");
        this.alertBadge.textContent = `GUIDE ${snap.tutorialStep + 1}/3`;
        const actionVerb = this.isCoarsePointer ? "Tap" : "Click";
        if (snap.tutorialStep === 0) {
          this.alertText.textContent = `${actionVerb} any Allied Banner block on the map to inspect its Signal & Terrain.`;
        } else if (snap.tutorialStep === 1) {
          this.alertText.textContent = `${actionVerb} an Order below (ADVANCE, HOLD, FEINT, or RALLY) to dispatch a courier horse.`;
        } else {
          this.alertText.textContent = `${actionVerb} SPEED DASH${this.isCoarsePointer ? "" : " (or press SPACE)"} while your courier is riding for Full Gallop!`;
        }
      } else {
        const lowBanner = this.sim.banners.find((b) => !b.routed && (b.comms < 25 || b.cohesion < 30));
        if (lowBanner) {
          this.alertBanner.classList.remove("hidden");
          this.alertBanner.classList.add("urgent");
          this.alertBadge.textContent = "ALERT";
          this.alertText.textContent = `${lowBanner.shortName} needs a courier! (${lowBanner.comms < 25 ? "Signal Isolated" : "Low Cohesion \u2014 Send RALLY"})`;
        } else {
          this.alertBanner.classList.add("hidden");
        }
      }
      const selected = this.sim.banners.find((b) => b.id === snap.selectedBannerId);
      const canDispatch = Boolean(selected && !selected.routed && snap.availableCouriers > 0);
      if (selected) {
        this.selNameEl.textContent = selected.name;
        this.selMetaEl.textContent = selected.routed ? "ROUTED" : `Sig ${Math.round(selected.comms)}% \u2022 ${TERRAIN_LABELS[selected.terrain].split(" ")[0]}`;
      } else {
        this.selNameEl.textContent = "Select a Banner";
        this.selMetaEl.textContent = this.isCoarsePointer ? "Tap any allied block" : "Click a block or press 1-5";
      }
      for (const btn of this.orderBtns) {
        const ord = btn.dataset.order;
        btn.disabled = !canDispatch;
        btn.classList.toggle("active-order", Boolean(selected && selected.order === ord && !selected.routed));
        const isRecommended = Boolean(
          snap.activeWindow && selected && snap.activeWindow.bannerId === selected.id && snap.activeWindow.requiredOrder === ord
        );
        btn.classList.toggle("recommended", isRecommended);
      }
      const canDash = this.sim.couriers.length > 0 && snap.dashStamina >= 32;
      this.dashBtn.disabled = !canDash;
      this.dashMeterFill.style.width = `${snap.dashStamina}%`;
      this.dashSubLabel.textContent = this.isCoarsePointer ? "Full Gallop" : "SPACE \u2022 Gallop";
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new TacticalAudio();
    void audio.preload();
    let hud = null;
    const sim = new TacticalSimulation({
      onSfx: (name) => {
        switch (name) {
          case "click":
            audio.playClick();
            break;
          case "gallop":
            audio.playGallop();
            break;
          case "dash":
            audio.playDash();
            break;
          case "horn":
            audio.playHorn();
            break;
          case "fog":
            audio.playFog();
            break;
          case "clash":
            audio.playClash();
            break;
          case "victory":
            audio.playVictory();
            break;
          case "defeat":
            audio.playDefeat();
            break;
        }
      },
      onBriefing: (topic) => {
        hud?.showBriefing(topic);
      },
      onGameOver: (victory, score) => {
        hud?.showGameOver(victory);
        void saveState("high_score", Math.max(sim.highScore, score));
      }
    });
    loadState("high_score", 0).then((saved) => {
      if (Number.isFinite(saved) && saved > sim.highScore) {
        sim.highScore = saved;
        hud?.sync();
      }
    }).catch(() => {
    });
    hud = new HudController(sim, audio);
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b241c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [BattleScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.scene.start("BattleScene", {
      sim,
      onStateChanged: () => {
        hud?.sync();
      }
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.paused = true;
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const stepSize = 1 / 60;
        const steps = Math.max(1, Math.round(seconds / stepSize));
        for (let i = 0; i < steps; i++) {
          sim.step(stepSize);
        }
        hud?.sync();
      },
      pause() {
        sim.paused = true;
        hud?.sync();
      },
      resume() {
        sim.paused = false;
        hud?.sync();
      },
      startBattle() {
        sim.startNewBattle();
        hud?.sync();
      },
      dismissBriefing() {
        sim.dismissBriefing();
        hud?.sync();
      },
      selectBanner(bannerId) {
        sim.selectBanner(bannerId);
        hud?.sync();
      },
      dispatchOrder(bannerId, order) {
        const ok = sim.dispatchOrder(bannerId, order);
        hud?.sync();
        return ok;
      },
      triggerSpeedDash() {
        const ok = sim.triggerSpeedDash();
        hud?.sync();
        return ok;
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVBEbGdXUC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3NjZW5lcy9CYXR0bGVTY2VuZS50cyIsICIuLi9zcmMvZGF0YS9jYW1wYWlnbkRhdGEudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9hdWRpb01hbmFnZXIudHMiLCAiLi4vc3JjL3N5c3RlbXMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvaHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgQmF0dGxlU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9CYXR0bGVTY2VuZSc7XG5pbXBvcnQgeyBUYWN0aWNhbEF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvTWFuYWdlcic7XG5pbXBvcnQgeyBUYWN0aWNhbFNpbXVsYXRpb24gfSBmcm9tICcuL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWRDb250cm9sbGVyJztcbmltcG9ydCB7IE9yZGVyVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgVGFjdGljYWxBdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBsZXQgaHVkOiBIdWRDb250cm9sbGVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3Qgc2ltID0gbmV3IFRhY3RpY2FsU2ltdWxhdGlvbih7XG4gICAgb25TZng6IChuYW1lKSA9PiB7XG4gICAgICBzd2l0Y2ggKG5hbWUpIHtcbiAgICAgICAgY2FzZSAnY2xpY2snOlxuICAgICAgICAgIGF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdnYWxsb3AnOlxuICAgICAgICAgIGF1ZGlvLnBsYXlHYWxsb3AoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnZGFzaCc6XG4gICAgICAgICAgYXVkaW8ucGxheURhc2goKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnaG9ybic6XG4gICAgICAgICAgYXVkaW8ucGxheUhvcm4oKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnZm9nJzpcbiAgICAgICAgICBhdWRpby5wbGF5Rm9nKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ2NsYXNoJzpcbiAgICAgICAgICBhdWRpby5wbGF5Q2xhc2goKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAndmljdG9yeSc6XG4gICAgICAgICAgYXVkaW8ucGxheVZpY3RvcnkoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnZGVmZWF0JzpcbiAgICAgICAgICBhdWRpby5wbGF5RGVmZWF0KCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfSxcbiAgICBvbkJyaWVmaW5nOiAodG9waWMpID0+IHtcbiAgICAgIGh1ZD8uc2hvd0JyaWVmaW5nKHRvcGljKTtcbiAgICB9LFxuICAgIG9uR2FtZU92ZXI6ICh2aWN0b3J5LCBzY29yZSkgPT4ge1xuICAgICAgaHVkPy5zaG93R2FtZU92ZXIodmljdG9yeSk7XG4gICAgICB2b2lkIHNhdmVTdGF0ZSgnaGlnaF9zY29yZScsIE1hdGgubWF4KHNpbS5oaWdoU2NvcmUsIHNjb3JlKSk7XG4gICAgfSxcbiAgfSk7XG5cbiAgLy8gTG9hZCBzYXZlZCBoaWdoIHNjb3JlIGFzeW5jaHJvbm91c2x5IHZpYSBwbGF0Zm9ybSBzdG9yYWdlXG4gIGxvYWRTdGF0ZTxudW1iZXI+KCdoaWdoX3Njb3JlJywgMClcbiAgICAudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmIChOdW1iZXIuaXNGaW5pdGUoc2F2ZWQpICYmIHNhdmVkID4gc2ltLmhpZ2hTY29yZSkge1xuICAgICAgICBzaW0uaGlnaFNjb3JlID0gc2F2ZWQ7XG4gICAgICAgIGh1ZD8uc3luYygpO1xuICAgICAgfVxuICAgIH0pXG4gICAgLmNhdGNoKCgpID0+IHtcbiAgICAgIC8vIElnbm9yZSBzdG9yYWdlIGVycm9yc1xuICAgIH0pO1xuXG4gIGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwgYXVkaW8pO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLXJvb3QnLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWIyNDFjJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbQmF0dGxlU2NlbmVdLFxuICB9O1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcbiAgZ2FtZS5zY2VuZS5zdGFydCgnQmF0dGxlU2NlbmUnLCB7XG4gICAgc2ltLFxuICAgIG9uU3RhdGVDaGFuZ2VkOiAoKSA9PiB7XG4gICAgICBodWQ/LnN5bmMoKTtcbiAgICB9LFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcFNpemUgPSAxIC8gNjA7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAvIHN0ZXBTaXplKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoc3RlcFNpemUpO1xuICAgICAgfVxuICAgICAgaHVkPy5zeW5jKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgICAgaHVkPy5zeW5jKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICBodWQ/LnN5bmMoKTtcbiAgICB9LFxuICAgIHN0YXJ0QmF0dGxlKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3QmF0dGxlKCk7XG4gICAgICBodWQ/LnN5bmMoKTtcbiAgICB9LFxuICAgIGRpc21pc3NCcmllZmluZygpIHtcbiAgICAgIHNpbS5kaXNtaXNzQnJpZWZpbmcoKTtcbiAgICAgIGh1ZD8uc3luYygpO1xuICAgIH0sXG4gICAgc2VsZWN0QmFubmVyKGJhbm5lcklkOiBzdHJpbmcpIHtcbiAgICAgIHNpbS5zZWxlY3RCYW5uZXIoYmFubmVySWQpO1xuICAgICAgaHVkPy5zeW5jKCk7XG4gICAgfSxcbiAgICBkaXNwYXRjaE9yZGVyKGJhbm5lcklkOiBzdHJpbmcsIG9yZGVyOiBPcmRlclR5cGUpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLmRpc3BhdGNoT3JkZXIoYmFubmVySWQsIG9yZGVyKTtcbiAgICAgIGh1ZD8uc3luYygpO1xuICAgICAgcmV0dXJuIG9rO1xuICAgIH0sXG4gICAgdHJpZ2dlclNwZWVkRGFzaCgpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLnRyaWdnZXJTcGVlZERhc2goKTtcbiAgICAgIGh1ZD8uc3luYygpO1xuICAgICAgcmV0dXJuIG9rO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ09NTUFORF9URU5UX1BPUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IFRhY3RpY2FsU2ltdWxhdGlvbiB9IGZyb20gJy4uL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBCYW5uZXJTdGF0ZSwgUml2YWxTdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEJhbm5lclZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBjYXJkQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHNlbFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHdpbmRvd1Jpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGVtYmxlbTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG9yZGVyQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBjb2hlc2lvbkZpbGw6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGNvbW1zRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgd2Fybkljb246IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgUml2YWxWaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGNhcmRCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgZW1ibGVtOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RyZW5ndGhGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xufVxuXG5jb25zdCBGQUNUSU9OX0NPTE9SUzogUmVjb3JkPHN0cmluZywgeyBmaWxsOiBudW1iZXI7IGJvcmRlcjogbnVtYmVyIH0+ID0ge1xuICBwb2xpc2g6IHsgZmlsbDogMHg4ZjFlMjQsIGJvcmRlcjogMHhmMGM3NWUgfSxcbiAgbGl0aHVhbmlhbjogeyBmaWxsOiAweGE2M2ExZSwgYm9yZGVyOiAweGY3ZDI2NiB9LFxuICBhbGxpZWQ6IHsgZmlsbDogMHgyMjRjODAsIGJvcmRlcjogMHhlNmMxNWMgfSxcbn07XG5cbmV4cG9ydCBjbGFzcyBCYXR0bGVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVGFjdGljYWxTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uU3RhdGVDaGFuZ2VkPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJvdXRlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZvZ0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0ZW50U3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRlbnRMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgYmFubmVyVmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBCYW5uZXJWaXN1YWw+KCk7XG4gIHByaXZhdGUgcml2YWxWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFJpdmFsVmlzdWFsPigpO1xuICBwcml2YXRlIGNvdXJpZXJTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjYWxsb3V0VGV4dHMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG5cbiAgcHJpdmF0ZSBtYXBSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA3MjAgfTtcbiAgcHJpdmF0ZSBtYXBTY2FsZSA9IDE7XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0JhdHRsZVNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YTogeyBzaW06IFRhY3RpY2FsU2ltdWxhdGlvbjsgb25TdGF0ZUNoYW5nZWQ/OiAoKSA9PiB2b2lkIH0pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQgPSBkYXRhLm9uU3RhdGVDaGFuZ2VkO1xuICAgIHRoaXMuYmFubmVyVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMucml2YWxWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5jb3VyaWVyU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuY2FsbG91dFRleHRzLmNsZWFyKCk7XG4gICAgdGhpcy5wdWxzZVRpbWUgPSAwO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dydW53YWxkX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvZ3J1bndhbGRfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY29tbWFuZF90ZW50JywgJ2Fzc2V0cy9zcHJpdGVzL2NvbW1hbmRfdGVudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvdXJpZXJfaG9yc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY291cmllcl9ob3JzZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VtYmxlbV9wb2xpc2gnLCAnYXNzZXRzL3Nwcml0ZXMvZW1ibGVtX3BvbGlzaC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VtYmxlbV9saXRodWFuaWFuJywgJ2Fzc2V0cy9zcHJpdGVzL2VtYmxlbV9saXRodWFuaWFuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW1ibGVtX2FsbGllZCcsICdhc3NldHMvc3ByaXRlcy9lbWJsZW1fYWxsaWVkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW1ibGVtX3JpdmFsJywgJ2Fzc2V0cy9zcHJpdGVzL2VtYmxlbV9yaXZhbC5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBCYWNrZ3JvdW5kIG1hcCBpbWFnZVxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZ3J1bndhbGRfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1cHBseSByb2FkIGdyYXBoaWNzIGxheWVyXG4gICAgdGhpcy5yb3V0ZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBGWCBncmFwaGljcyAoY2xhc2ggYXJyb3dzLCBob3JzZSBwaXBzLCBkYXNoIHRyYWlscylcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIFJveWFsIENvbW1hbmQgVGVudFxuICAgIHRoaXMudGVudFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjb21tYW5kX3RlbnQnKS5zZXREZXB0aCg2KTtcbiAgICB0aGlzLnRlbnRMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnUk9ZQUwgQ09NTUFORCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgY29sb3I6ICcjZjVlYmQ2JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNCwzMCwyNywwLjg0KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgLnNldERlcHRoKDcpO1xuXG4gICAgLy8gQ3JlYXRlIEFsbGllZCBCYW5uZXIgdW5pdCBibG9ja3NcbiAgICBmb3IgKGNvbnN0IGJhbm5lciBvZiB0aGlzLnNpbS5iYW5uZXJzKSB7XG4gICAgICB0aGlzLmNyZWF0ZUJhbm5lclZpc3VhbChiYW5uZXIpO1xuICAgIH1cblxuICAgIC8vIENyZWF0ZSBSaXZhbCBPcmRlciB1bml0IGJsb2Nrc1xuICAgIGZvciAoY29uc3Qgcml2YWwgb2YgdGhpcy5zaW0ucml2YWxzKSB7XG4gICAgICB0aGlzLmNyZWF0ZVJpdmFsVmlzdWFsKHJpdmFsKTtcbiAgICB9XG5cbiAgICAvLyBNb3JuaW5nIEZvZyBsYXllciBzaXRzIGFib3ZlIHVuaXRzIHNvIGZvZyBnZW51aW5lbHkgb2JzY3VyZXMgbm9ydGhlcm4gcml2YWxzXG4gICAgdGhpcy5mb2dHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE4KTtcblxuICAgIC8vIEluaXRpYWwgcmVzcG9uc2l2ZSBsYXlvdXRcbiAgICB0aGlzLmxheW91dEZvclZpZXdwb3J0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dEZvclZpZXdwb3J0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQmFubmVyVmlzdWFsKGJhbm5lcjogQmFubmVyU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBwYWxldHRlID0gRkFDVElPTl9DT0xPUlNbYmFubmVyLmZhY3Rpb25dIHx8IEZBQ1RJT05fQ09MT1JTLnBvbGlzaDtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3QgdyA9IDE0ODtcbiAgICBjb25zdCBoID0gNTg7XG5cbiAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMywgNSwgdywgaCwgMHgwMDAwMDAsIDAuNDIpO1xuICAgIGNvbnN0IHdpbmRvd1JpbmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB3ICsgMTQsIGggKyAxNCwgMHhmZmQ4NmIsIDApXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMy41LCAweGZmZDg2YiwgMSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBzZWxSaW5nID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgdyArIDgsIGggKyA4LCAweGZmZmZmZiwgMClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGZmZjVjYywgMSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBjYXJkQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB3LCBoLCBwYWxldHRlLmZpbGwsIDAuOTQpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMi41LCBwYWxldHRlLmJvcmRlciwgMSk7XG5cbiAgICBjb25zdCBlbWJsZW0gPSB0aGlzLmFkZC5pbWFnZSgtdyAvIDIgKyAyMywgMCwgYmFubmVyLmVtYmxlbUtleSkuc2V0RGlzcGxheVNpemUoMzgsIDQyKTtcblxuICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KC13IC8gMiArIDQ2LCAtMjEsIGJhbm5lci5zaG9ydE5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY3ZTYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMCk7XG5cbiAgICBjb25zdCBvcmRlckJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KC13IC8gMiArIDQ2LCAtNSwgYmFubmVyLm9yZGVyLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTA3ZCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTgsMjIsMTksMC43MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAsIDApO1xuXG4gICAgLy8gQ29oZXNpb24gYmFyIChncmVlbi9yZWQpXG4gICAgY29uc3QgYmFyWCA9IC13IC8gMiArIDQ2O1xuICAgIGNvbnN0IGJhclcgPSA5MDtcbiAgICBjb25zdCBjb2hCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZShiYXJYLCAxMywgYmFyVywgNSwgMHgxNjFhMTgsIDAuODUpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIGNvbnN0IGNvaGVzaW9uRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZShiYXJYLCAxMywgYmFyVywgNSwgMHg2Y2UzN2UsIDEpLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgLy8gQ29tbXMgLyBTaWduYWwgYmFyIChnb2xkKVxuICAgIGNvbnN0IGNvbUJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKGJhclgsIDIxLCBiYXJXLCA0LCAweDE2MWExOCwgMC44NSkuc2V0T3JpZ2luKDAsIDAuNSk7XG4gICAgY29uc3QgY29tbXNGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKGJhclgsIDIxLCBiYXJXLCA0LCAweGYyYzg2NCwgMSkuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICBjb25zdCB3YXJuSWNvbiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiAtIDQsIC1oIC8gMiAtIDQsICchJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZDkyYjJiJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAxIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3NoYWRvdywgd2luZG93UmluZywgc2VsUmluZywgY2FyZEJnLCBlbWJsZW0sIG5hbWVUZXh0LCBvcmRlckJhZGdlLCBjb2hCZywgY29oZXNpb25GaWxsLCBjb21CZywgY29tbXNGaWxsLCB3YXJuSWNvbl0pO1xuICAgIGNvbnRhaW5lci5zZXRTaXplKHcgKyAxMiwgaCArIDEyKTtcbiAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZWxlY3RCYW5uZXIoYmFubmVyLmlkKTtcbiAgICAgIHRoaXMub25TdGF0ZUNoYW5nZWQ/LigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5iYW5uZXJWaXN1YWxzLnNldChiYW5uZXIuaWQsIHtcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHNoYWRvdyxcbiAgICAgIGNhcmRCZyxcbiAgICAgIHNlbFJpbmcsXG4gICAgICB3aW5kb3dSaW5nLFxuICAgICAgZW1ibGVtLFxuICAgICAgbmFtZVRleHQsXG4gICAgICBvcmRlckJhZGdlLFxuICAgICAgY29oZXNpb25GaWxsLFxuICAgICAgY29tbXNGaWxsLFxuICAgICAgd2Fybkljb24sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVJpdmFsVmlzdWFsKHJpdmFsOiBSaXZhbFN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDkpO1xuICAgIGNvbnN0IHcgPSAxMzI7XG4gICAgY29uc3QgaCA9IDQ4O1xuXG4gICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQucmVjdGFuZ2xlKDMsIDQsIHcsIGgsIDB4MDAwMDAwLCAwLjQyKTtcbiAgICBjb25zdCBjYXJkQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB3LCBoLCAweGVhZTVkOSwgMC45NSlcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLjUsIDB4MjUyODJhLCAxKTtcblxuICAgIGNvbnN0IGVtYmxlbSA9IHRoaXMuYWRkLmltYWdlKC13IC8gMiArIDIwLCAwLCAnZW1ibGVtX3JpdmFsJykuc2V0RGlzcGxheVNpemUoMzIsIDM2KTtcbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgtdyAvIDIgKyA0MCwgLTE0LCByaXZhbC5uYW1lLnJlcGxhY2UoJ09yZGVyICcsICcnKSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMS41cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjMWUxYzFhJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAsIDApO1xuXG4gICAgY29uc3QgYmFyWCA9IC13IC8gMiArIDQwO1xuICAgIGNvbnN0IGJhclcgPSA4MDtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLnJlY3RhbmdsZShiYXJYLCAxMCwgYmFyVywgNSwgMHgyYjJiMmIsIDAuNjUpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIGNvbnN0IHN0cmVuZ3RoRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZShiYXJYLCAxMCwgYmFyVywgNSwgMHgyYzMwMzUsIDEpLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbc2hhZG93LCBjYXJkQmcsIGVtYmxlbSwgbmFtZVRleHQsIGJnLCBzdHJlbmd0aEZpbGxdKTtcbiAgICB0aGlzLnJpdmFsVmlzdWFscy5zZXQocml2YWwuaWQsIHtcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIGNhcmRCZyxcbiAgICAgIGVtYmxlbSxcbiAgICAgIG5hbWVUZXh0LFxuICAgICAgc3RyZW5ndGhGaWxsLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRGb3JWaWV3cG9ydCh2dzogbnVtYmVyLCB2aDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gS2VlcCB0b3AvYm90dG9tIHNhZmUgbWFyZ2lucyBzbyBET00gSFVEIGJhcnMgbmV2ZXIgY292ZXIgdGhlIGJhdHRsZWZpZWxkXG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IHZoID4gdnc7XG4gICAgY29uc3QgdG9wUGFkID0gaXNQb3J0cmFpdCA/IDE1NCA6IDEwODtcbiAgICBjb25zdCBib3R0b21QYWQgPSBpc1BvcnRyYWl0ID8gMTUwIDogODg7XG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMzIwLCB2dyk7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjQwLCB2aCAtIHRvcFBhZCAtIGJvdHRvbVBhZCk7XG5cbiAgICAvLyBNYXAgYmFja2dyb3VuZCBmaWxscyB0aGUgZW50aXJlIGNhbnZhcyBjbGVhbmx5IChjb3ZlcilcbiAgICBjb25zdCBjb3ZlclNjYWxlID0gTWF0aC5tYXgodncgLyAyMDQ4LCB2aCAvIDEwMjQpO1xuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24odncgLyAyLCB2aCAvIDIpO1xuICAgIHRoaXMubWFwSW1hZ2Uuc2V0RGlzcGxheVNpemUoMjA0OCAqIGNvdmVyU2NhbGUsIDEwMjQgKiBjb3ZlclNjYWxlKTtcblxuICAgIC8vIFRhY3RpY2FsIHBsYXlmaWVsZCBib3VuZHMgc3RheSBpbnNpZGUgdGhlIHNhZmUgYXJlYVxuICAgIGNvbnN0IHBsYXlXID0gaXNQb3J0cmFpdCA/IGF2YWlsVyAqIDAuOTQgOiBNYXRoLm1pbihhdmFpbFcgKiAwLjk0LCBhdmFpbEggKiAyLjA1KTtcbiAgICBjb25zdCBwbGF5SCA9IGlzUG9ydHJhaXQgPyBNYXRoLm1pbihhdmFpbEggKiAwLjk1LCBwbGF5VyAqIDEuMTgpIDogTWF0aC5taW4oYXZhaWxIICogMC45NiwgcGxheVcgKiAwLjYwKTtcbiAgICB0aGlzLm1hcFJlY3QgPSB7XG4gICAgICB4OiAodncgLSBwbGF5VykgLyAyLFxuICAgICAgeTogdG9wUGFkICsgKGF2YWlsSCAtIHBsYXlIKSAvIDIsXG4gICAgICB3OiBwbGF5VyxcbiAgICAgIGg6IHBsYXlILFxuICAgIH07XG5cbiAgICAvLyBTY2FsZSB1bml0IGJsb2NrcyBzbW9vdGhseSBmb3IgcGhvbmVzIHZzIGRlc2t0b3BcbiAgICB0aGlzLm1hcFNjYWxlID0gaXNQb3J0cmFpdFxuICAgICAgPyBQaGFzZXIuTWF0aC5DbGFtcChwbGF5VyAvIDY5MCwgMC41MCwgMC43MilcbiAgICAgIDogUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4ocGxheVcgLyAxMTIwLCBwbGF5SCAvIDU0MCksIDAuNTgsIDEuMCk7XG5cbiAgICBjb25zdCB0ZW50U2NyZWVuID0gdGhpcy50b1NjcmVlbihDT01NQU5EX1RFTlRfUE9TLngsIENPTU1BTkRfVEVOVF9QT1MueSk7XG4gICAgY29uc3QgdGVudFNpemUgPSBNYXRoLnJvdW5kKDc2ICogdGhpcy5tYXBTY2FsZSk7XG4gICAgdGhpcy50ZW50U3ByaXRlLnNldFBvc2l0aW9uKHRlbnRTY3JlZW4ueCwgdGVudFNjcmVlbi55KS5zZXREaXNwbGF5U2l6ZSh0ZW50U2l6ZSwgdGVudFNpemUpO1xuICAgIHRoaXMudGVudExhYmVsLnNldFBvc2l0aW9uKHRlbnRTY3JlZW4ueCwgdGVudFNjcmVlbi55ICsgdGVudFNpemUgKiAwLjQ0KS5zZXRTY2FsZShNYXRoLm1heCgwLjgsIHRoaXMubWFwU2NhbGUpKTtcbiAgfVxuXG4gIHByaXZhdGUgdG9TY3JlZW4obng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwUmVjdC54ICsgbnggKiB0aGlzLm1hcFJlY3QudyxcbiAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgbnkgKiB0aGlzLm1hcFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHQ7XG5cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcbiAgICB0aGlzLnJlbmRlclJvdXRlc0FuZEZ4KCk7XG4gICAgdGhpcy5yZW5kZXJCYW5uZXJzKCk7XG4gICAgdGhpcy5yZW5kZXJSaXZhbHMoKTtcbiAgICB0aGlzLnJlbmRlckNvdXJpZXJzKCk7XG4gICAgdGhpcy5yZW5kZXJGb2coKTtcbiAgICB0aGlzLnJlbmRlckNhbGxvdXRzKCk7XG5cbiAgICB0aGlzLm9uU3RhdGVDaGFuZ2VkPy4oKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUm91dGVzQW5kRngoKTogdm9pZCB7XG4gICAgdGhpcy5yb3V0ZUdmeC5jbGVhcigpO1xuICAgIHRoaXMuZnhHZnguY2xlYXIoKTtcblxuICAgIC8vIERyYXcgdGVycmFpbi1jb2RlZCBzdXBwbHkgbGluZXMgZnJvbSBDb21tYW5kIFRlbnQgdG8gZWFjaCBBbGxpZWQgQmFubmVyXG4gICAgZm9yIChjb25zdCBiYW5uZXIgb2YgdGhpcy5zaW0uYmFubmVycykge1xuICAgICAgaWYgKGJhbm5lci5yb3V0ZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc2ltLnNlbGVjdGVkQmFubmVySWQgPT09IGJhbm5lci5pZDtcbiAgICAgIGNvbnN0IGxpbmVDb2xvciA9XG4gICAgICAgIGJhbm5lci50ZXJyYWluID09PSAnbWFyc2gnID8gMHg1NmEzOWEgOiBiYW5uZXIudGVycmFpbiA9PT0gJ3dvb2RzJyA/IDB4OWFjNDc2IDogMHhmMGQ2OTI7XG4gICAgICBjb25zdCBhbHBoYSA9IGlzU2VsZWN0ZWQgPyAwLjkgOiAwLjQyO1xuICAgICAgY29uc3Qgd2lkdGggPSBpc1NlbGVjdGVkID8gNCAqIHRoaXMubWFwU2NhbGUgOiAyLjUgKiB0aGlzLm1hcFNjYWxlO1xuXG4gICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSh3aWR0aCwgbGluZUNvbG9yLCBhbHBoYSk7XG4gICAgICB0aGlzLnJvdXRlR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgYmFubmVyLndheXBvaW50cy5mb3JFYWNoKCh3cCwgaWR4KSA9PiB7XG4gICAgICAgIGNvbnN0IHB0ID0gdGhpcy50b1NjcmVlbih3cC54LCB3cC55KTtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgdGhpcy5yb3V0ZUdmeC5tb3ZlVG8ocHQueCwgcHQueSk7XG4gICAgICAgIGVsc2UgdGhpcy5yb3V0ZUdmeC5saW5lVG8ocHQueCwgcHQueSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMucm91dGVHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBNYXJzaCBib3R0bGVuZWNrIGluZGljYXRvciBkb3Qgb24gZmxhbmsgcm91dGVzXG4gICAgICBpZiAoYmFubmVyLnRlcnJhaW4gPT09ICdtYXJzaCcpIHtcbiAgICAgICAgY29uc3QgbWlkID0gdGhpcy50b1NjcmVlbihiYW5uZXIud2F5cG9pbnRzWzJdLngsIGJhbm5lci53YXlwb2ludHNbMl0ueSk7XG4gICAgICAgIHRoaXMucm91dGVHZnguZmlsbFN0eWxlKDB4Mjg0ZDQ4LCAwLjg1KTtcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5maWxsQ2lyY2xlKG1pZC54LCBtaWQueSwgNyAqIHRoaXMubWFwU2NhbGUpO1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSgxLjUsIDB4OGFkNmNiLCAwLjkpO1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LnN0cm9rZUNpcmNsZShtaWQueCwgbWlkLnksIDcgKiB0aGlzLm1hcFNjYWxlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEcmF3IGNvbWJhdCBlbmdhZ2VtZW50IGxpbmVzIGJldHdlZW4gYWN0aXZlIHJpdmFscyBhbmQgdGFyZ2V0IGJhbm5lcnNcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5zaW0ucml2YWxzKSB7XG4gICAgICBpZiAoIXIuYWN0aXZlIHx8IHIucm91dGVkIHx8IHIuaGlkZGVuSW5Gb2cpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5zaW0uYmFubmVycy5maW5kKChiKSA9PiBiLmlkID09PSByLnRhcmdldEJhbm5lcklkICYmICFiLnJvdXRlZCk7XG4gICAgICBpZiAoIXRhcmdldCB8fCAhdGFyZ2V0LmVuZ2FnZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcDEgPSB0aGlzLnRvU2NyZWVuKHIucG9zLngsIHIucG9zLnkpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLnRvU2NyZWVuKHRhcmdldC5wb3NpdGlvbi54LCB0YXJnZXQucG9zaXRpb24ueSArIHRhcmdldC5vZmZzZXRZKTtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC40NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDkpO1xuICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoMyAqIHRoaXMubWFwU2NhbGUsIDB4ZjI1YzU0LCBwdWxzZSk7XG4gICAgICB0aGlzLmZ4R2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5meEdmeC5tb3ZlVG8ocDEueCwgcDEueSk7XG4gICAgICB0aGlzLmZ4R2Z4LmxpbmVUbyhwMi54LCBwMi55KTtcbiAgICAgIHRoaXMuZnhHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIERyYXcgYXZhaWxhYmxlIGNvdXJpZXIgaG9yc2UgcGlwcyBiZXNpZGUgQ29tbWFuZCBUZW50XG4gICAgY29uc3QgdGVudFB0ID0gdGhpcy50b1NjcmVlbihDT01NQU5EX1RFTlRfUE9TLngsIENPTU1BTkRfVEVOVF9QT1MueSk7XG4gICAgY29uc3QgYXZhaWwgPSB0aGlzLnNpbS5nZXRBdmFpbGFibGVDb3VyaWVycygpO1xuICAgIGNvbnN0IHRvdGFsID0gdGhpcy5zaW0ubWF4Q291cmllcnM7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0b3RhbDsgaSsrKSB7XG4gICAgICBjb25zdCBveCA9IChpIC0gKHRvdGFsIC0gMSkgLyAyKSAqIDE2ICogdGhpcy5tYXBTY2FsZTtcbiAgICAgIGNvbnN0IG95ID0gLTQyICogdGhpcy5tYXBTY2FsZTtcbiAgICAgIGNvbnN0IHJlYWR5ID0gaSA8IGF2YWlsO1xuICAgICAgdGhpcy5meEdmeC5maWxsU3R5bGUocmVhZHkgPyAweGYyYzg2NCA6IDB4M2IzYTM2LCByZWFkeSA/IDEgOiAwLjY1KTtcbiAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZSh0ZW50UHQueCArIG94LCB0ZW50UHQueSArIG95LCA1LjUgKiB0aGlzLm1hcFNjYWxlKTtcbiAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDEuNSwgMHgxYTE3MTQsIDAuOSk7XG4gICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZSh0ZW50UHQueCArIG94LCB0ZW50UHQueSArIG95LCA1LjUgKiB0aGlzLm1hcFNjYWxlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckJhbm5lcnMoKTogdm9pZCB7XG4gICAgY29uc3Qgd2luID0gdGhpcy5zaW0uYWN0aXZlV2luZG93O1xuICAgIGNvbnN0IHB1bHNlID0gMC42NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDYuNSk7XG5cbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5zaW0uYmFubmVycykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5iYW5uZXJWaXN1YWxzLmdldChiLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMudG9TY3JlZW4oYi5wb3NpdGlvbi54LCBiLnBvc2l0aW9uLnkgKyBiLm9mZnNldFkpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRTY2FsZSh0aGlzLm1hcFNjYWxlKTtcblxuICAgICAgaWYgKGIucm91dGVkKSB7XG4gICAgICAgIHZpcy5jb250YWluZXIuc2V0QWxwaGEoMC4zNSk7XG4gICAgICAgIHZpcy5vcmRlckJhZGdlLnNldFRleHQoJ1JPVVRFRCcpO1xuICAgICAgICB2aXMuc2VsUmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgdmlzLndpbmRvd1Jpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHZpcy53YXJuSWNvbi5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIHZpcy5jb250YWluZXIuc2V0QWxwaGEoMSk7XG4gICAgICB2aXMuc2VsUmluZy5zZXRWaXNpYmxlKHRoaXMuc2ltLnNlbGVjdGVkQmFubmVySWQgPT09IGIuaWQpO1xuXG4gICAgICBjb25zdCBpc1dpbmRvd1RhcmdldCA9IEJvb2xlYW4od2luICYmIHdpbi5iYW5uZXJJZCA9PT0gYi5pZCAmJiAhd2luLmNvbXBsZXRlZCAmJiAhd2luLmZhaWxlZCk7XG4gICAgICB2aXMud2luZG93UmluZy5zZXRWaXNpYmxlKGlzV2luZG93VGFyZ2V0KTtcbiAgICAgIGlmIChpc1dpbmRvd1RhcmdldCkge1xuICAgICAgICB2aXMud2luZG93UmluZy5zZXRBbHBoYShwdWxzZSk7XG4gICAgICB9XG5cbiAgICAgIHZpcy5vcmRlckJhZGdlLnNldFRleHQoYi5vcmRlcik7XG4gICAgICB2aXMuY29oZXNpb25GaWxsLnNldERpc3BsYXlTaXplKE1hdGgubWF4KDEsIDkwICogKGIuY29oZXNpb24gLyAxMDApKSwgNSk7XG4gICAgICB2aXMuY29oZXNpb25GaWxsLnNldEZpbGxTdHlsZShiLmNvaGVzaW9uID4gNDUgPyAweDZjZTM3ZSA6IGIuY29oZXNpb24gPiAyNCA/IDB4ZjJjODY0IDogMHhmMDVhNWEpO1xuXG4gICAgICB2aXMuY29tbXNGaWxsLnNldERpc3BsYXlTaXplKE1hdGgubWF4KDEsIDkwICogKGIuY29tbXMgLyAxMDApKSwgNCk7XG4gICAgICB2aXMuY29tbXNGaWxsLnNldEZpbGxTdHlsZShiLmNvbW1zID4gMzAgPyAweGYyYzg2NCA6IDB4ZjA1YTVhKTtcblxuICAgICAgY29uc3QgbG93Q29tbXNPckhwID0gYi5jb21tcyA8IDI4IHx8IGIuY29oZXNpb24gPCAzNTtcbiAgICAgIHZpcy53YXJuSWNvbi5zZXRWaXNpYmxlKGxvd0NvbW1zT3JIcCk7XG4gICAgICBpZiAobG93Q29tbXNPckhwKSB7XG4gICAgICAgIHZpcy53YXJuSWNvbi5zZXRTY2FsZSgwLjkgKyAwLjE4ICogcHVsc2UpO1xuICAgICAgfVxuXG4gICAgICBpZiAoYi5sYXN0T3JkZXJGbGFzaCA+IDApIHtcbiAgICAgICAgdmlzLmNhcmRCZy5zZXRTdHJva2VTdHlsZSgzLjUsIDB4ZmZmZmZmLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHBhbGV0dGUgPSBGQUNUSU9OX0NPTE9SU1tiLmZhY3Rpb25dIHx8IEZBQ1RJT05fQ09MT1JTLnBvbGlzaDtcbiAgICAgICAgdmlzLmNhcmRCZy5zZXRTdHJva2VTdHlsZSgyLjUsIHBhbGV0dGUuYm9yZGVyLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJpdmFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5zaW0ucml2YWxzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnJpdmFsVmlzdWFscy5nZXQoci5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICBpZiAoIXIuYWN0aXZlIHx8IHIucm91dGVkKSB7XG4gICAgICAgIHZpcy5jb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdmlzLmNvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy50b1NjcmVlbihyLnBvcy54LCByLnBvcy55KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0U2NhbGUodGhpcy5tYXBTY2FsZSk7XG4gICAgICB2aXMuY29udGFpbmVyLnNldEFscGhhKHIuaGlkZGVuSW5Gb2cgPyAwLjE0IDogMSk7XG4gICAgICB2aXMuc3RyZW5ndGhGaWxsLnNldERpc3BsYXlTaXplKE1hdGgubWF4KDEsIDgwICogKHIuc3RyZW5ndGggLyAxMDApKSwgNSk7XG4gICAgICB2aXMuY2FyZEJnLnNldEZpbGxTdHlsZShyLmRhbWFnZUZsYXNoID4gMC4yID8gMHhmNWI1YjAgOiAweGVhZTVkOSwgMC45NSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb3VyaWVycygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5zaW0uY291cmllcnMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQoYy5pZCk7XG4gICAgICBsZXQgc3ByaXRlID0gdGhpcy5jb3VyaWVyU3ByaXRlcy5nZXQoYy5pZCk7XG4gICAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY291cmllcl9ob3JzZScpLnNldERlcHRoKDE0KTtcbiAgICAgICAgdGhpcy5jb3VyaWVyU3ByaXRlcy5zZXQoYy5pZCwgc3ByaXRlKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMudG9TY3JlZW4oYy5wb3MueCwgYy5wb3MueSk7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIChjLmRhc2hpbmcgPyAyMiA6IDEzKSArIGMuaWQpICogMyAqIHRoaXMubWFwU2NhbGU7XG4gICAgICBjb25zdCBzaXplID0gTWF0aC5yb3VuZCg1NCAqIHRoaXMubWFwU2NhbGUpO1xuICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSArIGJvYik7XG4gICAgICBzcHJpdGUuc2V0RGlzcGxheVNpemUoc2l6ZSwgc2l6ZSk7XG4gICAgICBzcHJpdGUuc2V0RmxpcFgoIWMuZmFjaW5nUmlnaHQpO1xuXG4gICAgICBpZiAoYy5kYXNoaW5nKSB7XG4gICAgICAgIHNwcml0ZS5zZXRUaW50KDB4ZmZlOWE2KTtcbiAgICAgICAgdGhpcy5meEdmeC5maWxsU3R5bGUoMHhmZmQ4NmIsIDAuNTUpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxDaXJjbGUocG9zLnggKyAoYy5mYWNpbmdSaWdodCA/IC0xOCA6IDE4KSAqIHRoaXMubWFwU2NhbGUsIHBvcy55ICsgOCAqIHRoaXMubWFwU2NhbGUsIDcgKiB0aGlzLm1hcFNjYWxlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLmNvdXJpZXJTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNvdXJpZXJTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJGb2coKTogdm9pZCB7XG4gICAgdGhpcy5mb2dHZnguY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGZvZyBvZiB0aGlzLnNpbS5mb2dCYW5rcykge1xuICAgICAgY29uc3QgYyA9IHRoaXMudG9TY3JlZW4oZm9nLngsIGZvZy55KTtcbiAgICAgIGNvbnN0IHJ4ID0gZm9nLnJ4ICogdGhpcy5tYXBSZWN0Lnc7XG4gICAgICBjb25zdCByeSA9IGZvZy5yeSAqIHRoaXMubWFwUmVjdC5oO1xuXG4gICAgICAvLyBTb2Z0IG11bHRpLWxheWVyZWQgbW9ybmluZyBtaXN0IGNsb3VkXG4gICAgICB0aGlzLmZvZ0dmeC5maWxsU3R5bGUoMHhkY2U2ZGYsIGZvZy5hbHBoYSAqIDAuNDUpO1xuICAgICAgdGhpcy5mb2dHZnguZmlsbEVsbGlwc2UoYy54LCBjLnksIHJ4ICogMi4xLCByeSAqIDIuMSk7XG4gICAgICB0aGlzLmZvZ0dmeC5maWxsU3R5bGUoMHhlYWYyZWMsIGZvZy5hbHBoYSAqIDAuNjUpO1xuICAgICAgdGhpcy5mb2dHZnguZmlsbEVsbGlwc2UoYy54IC0gcnggKiAwLjI1LCBjLnkgLSByeSAqIDAuMTIsIHJ4ICogMS40LCByeSAqIDEuMzUpO1xuICAgICAgdGhpcy5mb2dHZnguZmlsbEVsbGlwc2UoYy54ICsgcnggKiAwLjI4LCBjLnkgKyByeSAqIDAuMSwgcnggKiAxLjM1LCByeSAqIDEuMjUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2FsbG91dHMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBjYWxsb3V0IG9mIHRoaXMuc2ltLmNhbGxvdXRzKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGNhbGxvdXQuaWQpO1xuICAgICAgbGV0IHR4dCA9IHRoaXMuY2FsbG91dFRleHRzLmdldChjYWxsb3V0LmlkKTtcbiAgICAgIGlmICghdHh0KSB7XG4gICAgICAgIHR4dCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMCwgY2FsbG91dC50ZXh0LCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICAgIGNvbG9yOiBjYWxsb3V0LmNvbG9yLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxOCwyMiwxOSwwLjgyKScsXG4gICAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDMgfSxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgICAgLnNldERlcHRoKDI0KTtcbiAgICAgICAgdGhpcy5jYWxsb3V0VGV4dHMuc2V0KGNhbGxvdXQuaWQsIHR4dCk7XG4gICAgICB9XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLnRvU2NyZWVuKGNhbGxvdXQueCwgY2FsbG91dC55KTtcbiAgICAgIGNvbnN0IHByb2dyZXNzID0gY2FsbG91dC5hZ2UgLyBjYWxsb3V0Lm1heEFnZTtcbiAgICAgIHR4dC5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgLSBwcm9ncmVzcyAqIDMwICogdGhpcy5tYXBTY2FsZSk7XG4gICAgICB0eHQuc2V0QWxwaGEoMSAtIE1hdGgucG93KHByb2dyZXNzLCAyKSk7XG4gICAgICB0eHQuc2V0U2NhbGUoTWF0aC5tYXgoMC44NSwgdGhpcy5tYXBTY2FsZSkpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCB0eHRdIG9mIHRoaXMuY2FsbG91dFRleHRzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB0eHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNhbGxvdXRUZXh0cy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEJhbm5lckNvbmZpZywgQnJpZWZpbmdUb3BpYywgUGhhc2VDb25maWcsIFZlYzIgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDT01NQU5EX1RFTlRfUE9TOiBWZWMyID0geyB4OiAwLjUsIHk6IDAuODIgfTtcblxuZXhwb3J0IGNvbnN0IFRFUlJBSU5fU1BFRUQ6IFJlY29yZDwnZmllbGQnIHwgJ3dvb2RzJyB8ICdtYXJzaCcsIG51bWJlcj4gPSB7XG4gIGZpZWxkOiAxLjI1LFxuICB3b29kczogMC45NSxcbiAgbWFyc2g6IDAuNTUsXG59O1xuXG5leHBvcnQgY29uc3QgVEVSUkFJTl9MQUJFTFM6IFJlY29yZDwnZmllbGQnIHwgJ3dvb2RzJyB8ICdtYXJzaCcsIHN0cmluZz4gPSB7XG4gIGZpZWxkOiAnT3BlbiBGaWVsZCAoRmFzdCknLFxuICB3b29kczogJ1dvb2RlZCBDbGVhcmluZyAoTm9ybWFsKScsXG4gIG1hcnNoOiAnTWFyc2h5IEZsYW5rIChTbG93IEJvdHRsZW5lY2spJyxcbn07XG5cbmV4cG9ydCBjb25zdCBCQU5ORVJfQ09ORklHUzogQmFubmVyQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ3BvbGlzaF9sZWZ0JyxcbiAgICBuYW1lOiAnUG9saXNoIExlZnQgV2luZycsXG4gICAgc2hvcnROYW1lOiAnUG9saXNoIExlZnQnLFxuICAgIGZhY3Rpb246ICdwb2xpc2gnLFxuICAgIGVtYmxlbUtleTogJ2VtYmxlbV9wb2xpc2gnLFxuICAgIHBvc2l0aW9uOiB7IHg6IDAuMTYsIHk6IDAuNTIgfSxcbiAgICB0ZXJyYWluOiAnbWFyc2gnLFxuICAgIHdheXBvaW50czogW1xuICAgICAgeyB4OiAwLjUsIHk6IDAuODIgfSxcbiAgICAgIHsgeDogMC4zNSwgeTogMC43OCB9LFxuICAgICAgeyB4OiAwLjIyLCB5OiAwLjY5IH0sXG4gICAgICB7IHg6IDAuMTYsIHk6IDAuNTIgfSxcbiAgICBdLFxuICAgIGRlZmF1bHRPcmRlcjogJ0hPTEQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb2xpc2hfY2VudGVyJyxcbiAgICBuYW1lOiAnUG9saXNoIENyb3duIENlbnRlcicsXG4gICAgc2hvcnROYW1lOiAnQ3Jvd24gQ2VudGVyJyxcbiAgICBmYWN0aW9uOiAncG9saXNoJyxcbiAgICBlbWJsZW1LZXk6ICdlbWJsZW1fcG9saXNoJyxcbiAgICBwb3NpdGlvbjogeyB4OiAwLjM0LCB5OiAwLjQzIH0sXG4gICAgdGVycmFpbjogJ2ZpZWxkJyxcbiAgICB3YXlwb2ludHM6IFtcbiAgICAgIHsgeDogMC41LCB5OiAwLjgyIH0sXG4gICAgICB7IHg6IDAuNDQsIHk6IDAuNjcgfSxcbiAgICAgIHsgeDogMC4zOCwgeTogMC41NCB9LFxuICAgICAgeyB4OiAwLjM0LCB5OiAwLjQzIH0sXG4gICAgXSxcbiAgICBkZWZhdWx0T3JkZXI6ICdIT0xEJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncm95YWxfcmVzZXJ2ZScsXG4gICAgbmFtZTogJ1JveWFsIFJlc2VydmUgQmFubmVyJyxcbiAgICBzaG9ydE5hbWU6ICdSb3lhbCBSZXNlcnZlJyxcbiAgICBmYWN0aW9uOiAncG9saXNoJyxcbiAgICBlbWJsZW1LZXk6ICdlbWJsZW1fcG9saXNoJyxcbiAgICBwb3NpdGlvbjogeyB4OiAwLjUsIHk6IDAuNjAgfSxcbiAgICB0ZXJyYWluOiAnZmllbGQnLFxuICAgIHdheXBvaW50czogW1xuICAgICAgeyB4OiAwLjUsIHk6IDAuODIgfSxcbiAgICAgIHsgeDogMC41LCB5OiAwLjcxIH0sXG4gICAgICB7IHg6IDAuNSwgeTogMC42MCB9LFxuICAgIF0sXG4gICAgaXNSZXNlcnZlOiB0cnVlLFxuICAgIGRlZmF1bHRPcmRlcjogJ0hPTEQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbGxpZWRfY2VudGVyJyxcbiAgICBuYW1lOiAnQWxsaWVkIENvYWxpdGlvbiBDZW50ZXInLFxuICAgIHNob3J0TmFtZTogJ0FsbGllZCBDZW50ZXInLFxuICAgIGZhY3Rpb246ICdhbGxpZWQnLFxuICAgIGVtYmxlbUtleTogJ2VtYmxlbV9hbGxpZWQnLFxuICAgIHBvc2l0aW9uOiB7IHg6IDAuNjYsIHk6IDAuNDQgfSxcbiAgICB0ZXJyYWluOiAnd29vZHMnLFxuICAgIHdheXBvaW50czogW1xuICAgICAgeyB4OiAwLjUsIHk6IDAuODIgfSxcbiAgICAgIHsgeDogMC41OCwgeTogMC42OCB9LFxuICAgICAgeyB4OiAwLjY0LCB5OiAwLjU1IH0sXG4gICAgICB7IHg6IDAuNjYsIHk6IDAuNDQgfSxcbiAgICBdLFxuICAgIGRlZmF1bHRPcmRlcjogJ0hPTEQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsaXRodWFuaWFuX3JpZ2h0JyxcbiAgICBuYW1lOiAnTGl0aHVhbmlhbiBSaWdodCBXaW5nJyxcbiAgICBzaG9ydE5hbWU6ICdMaXRodWFuaWFuIFdpbmcnLFxuICAgIGZhY3Rpb246ICdsaXRodWFuaWFuJyxcbiAgICBlbWJsZW1LZXk6ICdlbWJsZW1fbGl0aHVhbmlhbicsXG4gICAgcG9zaXRpb246IHsgeDogMC44NCwgeTogMC41MiB9LFxuICAgIHRlcnJhaW46ICdtYXJzaCcsXG4gICAgd2F5cG9pbnRzOiBbXG4gICAgICB7IHg6IDAuNSwgeTogMC44MiB9LFxuICAgICAgeyB4OiAwLjY3LCB5OiAwLjc3IH0sXG4gICAgICB7IHg6IDAuNzksIHk6IDAuNjggfSxcbiAgICAgIHsgeDogMC44NCwgeTogMC41MiB9LFxuICAgIF0sXG4gICAgZGVmYXVsdE9yZGVyOiAnSE9MRCcsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUklWQUxfQ09ORklHUyA9IFtcbiAge1xuICAgIGlkOiAncml2YWxfd2VzdCcsXG4gICAgbmFtZTogJ09yZGVyIFdlc3QgV2luZycsXG4gICAgdGFyZ2V0QmFubmVySWQ6ICdwb2xpc2hfbGVmdCcsXG4gICAgaG9tZVBvczogeyB4OiAwLjE3LCB5OiAwLjI1IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JpdmFsX2NlbnRlcl9sJyxcbiAgICBuYW1lOiAnT3JkZXIgSGVhdnkgS25pZ2h0cycsXG4gICAgdGFyZ2V0QmFubmVySWQ6ICdwb2xpc2hfY2VudGVyJyxcbiAgICBob21lUG9zOiB7IHg6IDAuMzUsIHk6IDAuMjEgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAncml2YWxfY2VudGVyX3InLFxuICAgIG5hbWU6ICdPcmRlciBDZW50ZXIgQ29sdW1uJyxcbiAgICB0YXJnZXRCYW5uZXJJZDogJ2FsbGllZF9jZW50ZXInLFxuICAgIGhvbWVQb3M6IHsgeDogMC42NSwgeTogMC4yMSB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaXZhbF9lYXN0JyxcbiAgICBuYW1lOiAnT3JkZXIgRWFzdCBWYW5ndWFyZCcsXG4gICAgdGFyZ2V0QmFubmVySWQ6ICdsaXRodWFuaWFuX3JpZ2h0JyxcbiAgICBob21lUG9zOiB7IHg6IDAuODMsIHk6IDAuMjUgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQSEFTRVM6IFBoYXNlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpbmRleDogMCxcbiAgICB0aXRsZTogJ1BoYXNlIDE6IERhd24gUmVjb25uYWlzc2FuY2UnLFxuICAgIHNob3J0VGl0bGU6ICdQMTogRGF3biBDb250YWN0JyxcbiAgICBkdXJhdGlvbjogNDIsXG4gICAgZm9nSW50ZW5zaXR5OiAwLjM1LFxuICAgIGVuZW15UHJlc3N1cmU6IDAuNjIsXG4gICAgY291cmllckNvdW50OiAzLFxuICAgIGFjdGl2ZVJpdmFsczogWydyaXZhbF9jZW50ZXJfbCcsICdyaXZhbF9lYXN0J10sXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMSxcbiAgICB0aXRsZTogJ1BoYXNlIDI6IExpdGh1YW5pYW4gRmxhbmsgRmVpbnQnLFxuICAgIHNob3J0VGl0bGU6ICdQMjogRmxhbmsgRmVpbnQnLFxuICAgIGR1cmF0aW9uOiA0OCxcbiAgICBmb2dJbnRlbnNpdHk6IDAuNTgsXG4gICAgZW5lbXlQcmVzc3VyZTogMC44NSxcbiAgICBjb3VyaWVyQ291bnQ6IDMsXG4gICAgYWN0aXZlUml2YWxzOiBbJ3JpdmFsX3dlc3QnLCAncml2YWxfY2VudGVyX2wnLCAncml2YWxfZWFzdCddLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgdGl0bGU6ICdQaGFzZSAzOiBSZXNlcnZlIENvbW1pdG1lbnQnLFxuICAgIHNob3J0VGl0bGU6ICdQMzogUmVzZXJ2ZSBQdXNoJyxcbiAgICBkdXJhdGlvbjogNDgsXG4gICAgZm9nSW50ZW5zaXR5OiAwLjY1LFxuICAgIGVuZW15UHJlc3N1cmU6IDEuMDIsXG4gICAgY291cmllckNvdW50OiA0LFxuICAgIGFjdGl2ZVJpdmFsczogWydyaXZhbF93ZXN0JywgJ3JpdmFsX2NlbnRlcl9sJywgJ3JpdmFsX2NlbnRlcl9yJywgJ3JpdmFsX2Vhc3QnXSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAzLFxuICAgIHRpdGxlOiAnUGhhc2UgNDogQ29hbGl0aW9uIEVuY2lyY2xlbWVudCcsXG4gICAgc2hvcnRUaXRsZTogJ1A0OiBGaW5hbCBWaWN0b3J5JyxcbiAgICBkdXJhdGlvbjogNDUsXG4gICAgZm9nSW50ZW5zaXR5OiAwLjQ1LFxuICAgIGVuZW15UHJlc3N1cmU6IDEuMDgsXG4gICAgY291cmllckNvdW50OiA0LFxuICAgIGFjdGl2ZVJpdmFsczogWydyaXZhbF93ZXN0JywgJ3JpdmFsX2NlbnRlcl9sJywgJ3JpdmFsX2NlbnRlcl9yJywgJ3JpdmFsX2Vhc3QnXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBCUklFRklOR19UT1BJQ1M6IFJlY29yZDxzdHJpbmcsIEJyaWVmaW5nVG9waWM+ID0ge1xuICBzaWduYWxfaW50cm86IHtcbiAgICBpZDogJ3NpZ25hbF9pbnRybycsXG4gICAgZXllYnJvdzogJ0NvbmNlcHQgMSBcdTIwMjIgQ29tbWFuZCAmIFNpZ25hbHMnLFxuICAgIHRpdGxlOiAnV2VsY29tZSwgU2lnbmFsIE9mZmljZXIhJyxcbiAgICBib2R5OiAnSW4gMTQxMCwgYXJtaWVzIGhhZCBubyByYWRpb3MuIENvbW1hbmRlcnMgY29vcmRpbmF0ZWQgUG9saXNoLCBMaXRodWFuaWFuLCBhbmQgQWxsaWVkIGJhbm5lcnMgYnkgc2VuZGluZyBtb3VudGVkIGNvdXJpZXJzIGZyb20gdGhlIFJveWFsIENvbW1hbmQgVGVudCB3aXRoIHdyaXR0ZW4gb3IgaG9ybiBvcmRlcnMuJyxcbiAgICB0aXA6ICdUYXAgYW55IEFsbGllZCBCYW5uZXIgb24gdGhlIG1hcCwgdGhlbiBjaG9vc2UgYW4gb3JkZXIgKEFEVkFOQ0UsIEhPTEQsIEZFSU5ULCBvciBSQUxMWSkgdG8gZGlzcGF0Y2ggYSBjb3VyaWVyIGhvcnNlLicsXG4gICAgcmVhbFdvcmxkOiAnSnVzdCBsaWtlIG1vZGVybiBlbWVyZ2VuY3kgZGlzcGF0Y2hlcnMgb3IgcHJvamVjdCBjb29yZGluYXRvcnMsIGtlZXBpbmcgZXZlcnkgdGVhbSB1cGRhdGVkIHByZXZlbnRzIGNvbmZ1c2lvbiB3aGVuIHBsYW5zIGNoYW5nZS4nLFxuICB9LFxuICBzdXBwbHlfYm90dGxlbmVjazoge1xuICAgIGlkOiAnc3VwcGx5X2JvdHRsZW5lY2snLFxuICAgIGV5ZWJyb3c6ICdDb25jZXB0IDIgXHUyMDIyIExvZ2lzdGljcyAmIEJvdHRsZW5lY2tzJyxcbiAgICB0aXRsZTogJ1N1cHBseSBMaW5lcyAmIE1hcnNoeSBCb3R0bGVuZWNrcycsXG4gICAgYm9keTogJ0EgXCJzdXBwbHkgbGluZVwiIGlzIHRoZSByb3V0ZSB0aGF0IGNhcnJpZXMgbWVzc2FnZXMgYW5kIGhlbHAgdG8gYSB1bml0LiBZb3Ugb25seSBoYXZlIGEgZmV3IGNvdXJpZXIgaG9yc2VzLCBhbmQgbXVkZHkgbWFyc2hlcyBvbiB0aGUgbGVmdCBhbmQgcmlnaHQgZmxhbmtzIHNsb3cgcmlkZXJzIGRvd24gdG8gaGFsZiBzcGVlZCEnLFxuICAgIHRpcDogJ1dhdGNoIGVhY2ggYmFubmVyXFwncyBnb2xkIFNpZ25hbCBiYXIuIElmIGEgZmxhbmsgYmFubmVyIGRyb3BzIGxvdywgc2VuZCBhIGNvdXJpZXIgZWFybHkgYmVjYXVzZSBtYXJzaCB0cmFpbHMgdGFrZSBsb25nZXIuJyxcbiAgICByZWFsV29ybGQ6ICdJbiByZWFsLXdvcmxkIGRlbGl2ZXJ5IG5ldHdvcmtzIGFuZCB0cmFmZmljIHN5c3RlbXMsIGEgc2luZ2xlIG5hcnJvdyBicmlkZ2Ugb3Igc2xvdyByb2FkIGNyZWF0ZXMgYSBcImJvdHRsZW5lY2tcIiB0aGF0IGRlbGF5cyBldmVyeXRoaW5nIGJlaGluZCBpdC4nLFxuICB9LFxuICBzcGVlZF9kYXNoOiB7XG4gICAgaWQ6ICdzcGVlZF9kYXNoJyxcbiAgICBleWVicm93OiAnQ29uY2VwdCAzIFx1MjAyMiBVcmdlbmN5ICYgVHJhZGVvZmZzJyxcbiAgICB0aXRsZTogJ1NwZWVkIERhc2ggKEZ1bGwgR2FsbG9wKScsXG4gICAgYm9keTogJ1doZW4gYSBiYW5uZXIgdXJnZW50bHkgbmVlZHMgbmV3IG9yZGVycywgeW91IGNhbiBjb21tYW5kIHlvdXIgcmlkaW5nIGNvdXJpZXJzIHRvIFNwZWVkIERhc2ggYXQgZnVsbCBnYWxsb3AgYWNyb3NzIHRoZSBmaWVsZCEgVGhpcyB1c2VzIEhvcnNlIFN0YW1pbmEsIHdoaWNoIG5lZWRzIHRpbWUgdG8gcmVjb3Zlci4nLFxuICAgIHRpcDogJ1RhcCBTUEVFRCBEQVNIIChvciBwcmVzcyBTUEFDRSkgd2hpbGUgYSBjb3VyaWVyIGlzIHJpZGluZyB0byBkb3VibGUgdGhlaXIgc3BlZWQgYW5kIGNsZWFyIG5lYXJieSBtb3JuaW5nIGZvZy4nLFxuICAgIHJlYWxXb3JsZDogJ1VzaW5nIGV4cHJlc3Mgc2hpcHBpbmcgb3Igb3ZlcnRpbWUgc29sdmVzIGFuIHVyZ2VudCBkZWFkbGluZSwgYnV0IG92ZXJ1c2luZyBpdCBkcmFpbnMgeW91ciBidWRnZXQgYW5kIGVuZXJneVx1MjAxNHNvIHNhdmUgaXQgZm9yIGtleSBtb21lbnRzLicsXG4gIH0sXG4gIG1vcm5pbmdfZm9nOiB7XG4gICAgaWQ6ICdtb3JuaW5nX2ZvZycsXG4gICAgZXllYnJvdzogJ0NvbmNlcHQgNCBcdTIwMjIgSW5jb21wbGV0ZSBJbmZvcm1hdGlvbicsXG4gICAgdGl0bGU6ICdTaGlmdGluZyBNb3JuaW5nIEZvZycsXG4gICAgYm9keTogJ1RoaWNrIEp1bHkgbWlzdCBkcmlmdHMgYWNyb3NzIHRoZSBjbGVhcmluZ3MgYXQgR3J1bndhbGQsIHRlbXBvcmFyaWx5IGhpZGluZyByaXZhbCBrbmlnaHQgYmxvY2tzIGZyb20gdmlldy4gV2hlbiBmb2cgY292ZXJzIGFuIGFyZWEsIHlvdSBtdXN0IHJlbHkgb24gc2NvdXRpbmcgY291cmllcnMgYW5kIGJhbm5lciBzdGF0dXMuJyxcbiAgICB0aXA6ICdDb3VyaWVycyByaWRpbmcgbmVhciBmb2cgcmV2ZWFsIGhpZGRlbiByaXZhbCBibG9ja3MgYnJpZWZseS4gS2VlcCB2dWxuZXJhYmxlIHdpbmdzIG9uIEhPTEQgb3IgUkFMTFkgaWYgeW91IGxvc2Ugc2lnaHQgb2YgdGhlIGVuZW15LicsXG4gICAgcmVhbFdvcmxkOiAnRGVjaXNpb24tbWFrZXJzIHJhcmVseSBoYXZlIDEwMCUgb2YgdGhlIGZhY3RzIGF0IG9uY2VcdTIwMTRnb29kIHBsYW5uaW5nIHVzZXMgY2hlY2staW5zIGFuZCBzY291dGluZyB0byByZWR1Y2UgdW5jZXJ0YWludHkuJyxcbiAgfSxcbiAgZmxhbmtfZmVpbnQ6IHtcbiAgICBpZDogJ2ZsYW5rX2ZlaW50JyxcbiAgICBleWVicm93OiAnQ29uY2VwdCA1IFx1MjAyMiBUYWN0aWNhbCBNYW5ldXZlcicsXG4gICAgdGl0bGU6ICdGbGFuay1GZWludCBSZWNvdmVyeSBXaW5kb3chJyxcbiAgICBib2R5OiAnQXQgR3J1bndhbGQsIHRoZSBMaXRodWFuaWFuIFJpZ2h0IFdpbmcgcHVsbGVkIGJhY2sgaW4gYSB0YWN0aWNhbCBcImZlaW50XCIgKGEgcGxhbm5lZCBtb2NrIHJldHJlYXQpIHRvIGRyYXcgcml2YWwga25pZ2h0cyBvdXQgb2YgZm9ybWF0aW9uLCB0aGVuIHJhbGxpZWQgdG8gdHJhcCB0aGVtIScsXG4gICAgdGlwOiAnRmlyc3Qgc2VuZCBGRUlOVCB0byB0aGUgTGl0aHVhbmlhbiBSaWdodCBXaW5nLCB0aGVuIHNlbmQgUkFMTFkgYmVmb3JlIHRoZSBnb2xkZW4gdGltZXIgcnVucyBvdXQgdG8gY3J1c2ggdGhlIG92ZXJleHRlbmRlZCBlbmVteS4nLFxuICAgIHJlYWxXb3JsZDogJ0luIGNoZXNzLCBzcG9ydHMsIGFuZCBuZWdvdGlhdGlvbiwgZHJhd2luZyBhbiBvcHBvbmVudCBvdXQgb2YgcG9zaXRpb24gb25seSB3b3JrcyBpZiB5b3VyIHRlYW0gcmVncm91cHMgb24gc2NoZWR1bGUhJyxcbiAgfSxcbiAgcmVzZXJ2ZV93aW5kb3c6IHtcbiAgICBpZDogJ3Jlc2VydmVfd2luZG93JyxcbiAgICBleWVicm93OiAnQ29uY2VwdCA2IFx1MjAyMiBSZXNvdXJjZSBUaW1pbmcnLFxuICAgIHRpdGxlOiAnUmVzZXJ2ZSBDb21taXRtZW50IFdpbmRvdyEnLFxuICAgIGJvZHk6ICdBIFwicmVzZXJ2ZVwiIGlzIGEgZnJlc2ggdW5pdCBoZWxkIGJhY2sgdW50aWwgdGhlIGRlY2lzaXZlIG1vbWVudC4gQW4gZXh0cmEgNHRoIGNvdXJpZXIgaG9yc2UgaGFzIGpvaW5lZCB5b3VyIHRlbnQhIENvbW1pdCB0aGUgUm95YWwgUmVzZXJ2ZSBCYW5uZXIgbm93IHdoaWxlIHRoZSBlbmVteSBjZW50ZXIgaXMgc3RyZXRjaGVkIHRoaW4uJyxcbiAgICB0aXA6ICdTZWxlY3QgdGhlIFJveWFsIFJlc2VydmUgQmFubmVyIChjZW50ZXItc291dGgpIGFuZCBkaXNwYXRjaCBBRFZBTkNFIGJlZm9yZSB0aGUgZ29sZGVuIHdpbmRvdyBjbG9zZXMgdG8gdHVybiB0aGUgdGlkZSBvZiBiYXR0bGUhJyxcbiAgICByZWFsV29ybGQ6ICdTYXZpbmcgYmFja3VwIHJlc291cmNlc1x1MjAxNGxpa2UgYSByZWxpZWYgcGl0Y2hlciwgZW1lcmdlbmN5IGZ1bmQsIG9yIGJhY2t1cCBnZW5lcmF0b3JcdTIwMTRnaXZlcyB5b3UgdGhlIHBvd2VyIHRvIGFjdCB3aGVuIGl0IG1hdHRlcnMgbW9zdC4nLFxuICB9LFxufTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBUYWN0aWNhbEF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM4LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdncnVud2FsZF9zaWduYWxfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vZ3J1bndhbGRfdGhlbWUubXAzJyxcbiAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgZ2FsbG9wOiAnYXNzZXRzL2F1ZGlvL3NmeF9nYWxsb3Aud2F2JyxcbiAgICAgIGRhc2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Rhc2gud2F2JyxcbiAgICAgIGhvcm46ICdhc3NldHMvYXVkaW8vc2Z4X2hvcm4ud2F2JyxcbiAgICAgIGZvZzogJ2Fzc2V0cy9hdWRpby9zZnhfZm9nLndhdicsXG4gICAgICBjbGFzaDogJ2Fzc2V0cy9hdWRpby9zZnhfY2xhc2gud2F2JyxcbiAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgICAgIGRlZmVhdDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVmZWF0LndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zOCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snLCB7IHZvbHVtZTogMC41NSwgaml0dGVyOiAwLjA4IH0pO1xuICB9XG5cbiAgcGxheUdhbGxvcCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2dhbGxvcCcsIHsgdm9sdW1lOiAwLjY1LCBqaXR0ZXI6IDAuMDYgfSk7XG4gIH1cblxuICBwbGF5RGFzaCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Rhc2gnLCB7IHZvbHVtZTogMC43OCB9KTtcbiAgfVxuXG4gIHBsYXlIb3JuKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnaG9ybicsIHsgdm9sdW1lOiAwLjY4LCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwbGF5Rm9nKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZm9nJywgeyB2b2x1bWU6IDAuNSB9KTtcbiAgfVxuXG4gIHBsYXlDbGFzaCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsYXNoJywgeyB2b2x1bWU6IDAuMzUsIG1pbkdhcE1zOiA3MDAsIGppdHRlcjogMC4xMiB9KTtcbiAgfVxuXG4gIHBsYXlWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndmljdG9yeScsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICB9XG5cbiAgcGxheURlZmVhdCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RlZmVhdCcsIHsgdm9sdW1lOiAwLjggfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCkge1xuICAgICAgdGhpcy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEJBTk5FUl9DT05GSUdTLFxuICBCUklFRklOR19UT1BJQ1MsXG4gIENPTU1BTkRfVEVOVF9QT1MsXG4gIFBIQVNFUyxcbiAgUklWQUxfQ09ORklHUyxcbiAgVEVSUkFJTl9TUEVFRCxcbn0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHtcbiAgQmFubmVyU3RhdGUsXG4gIEJyaWVmaW5nVG9waWMsXG4gIENvdXJpZXJTdGF0ZSxcbiAgRmxvYXRpbmdDYWxsb3V0LFxuICBGb2dCYW5rLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgT3JkZXJUeXBlLFxuICBSaXZhbFN0YXRlLFxuICBTY3JlZW5Nb2RlLFxuICBUYWN0aWNhbFdpbmRvdyxcbiAgVmVjMixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUNhbGxiYWNrcyB7XG4gIG9uU2Z4PzogKHNmeDogJ2NsaWNrJyB8ICdnYWxsb3AnIHwgJ2Rhc2gnIHwgJ2hvcm4nIHwgJ2ZvZycgfCAnY2xhc2gnIHwgJ3ZpY3RvcnknIHwgJ2RlZmVhdCcpID0+IHZvaWQ7XG4gIG9uQnJpZWZpbmc/OiAodG9waWM6IEJyaWVmaW5nVG9waWMpID0+IHZvaWQ7XG4gIG9uR2FtZU92ZXI/OiAodmljdG9yeTogYm9vbGVhbiwgc2NvcmU6IG51bWJlcikgPT4gdm9pZDtcbn1cblxuZnVuY3Rpb24gbGVycChhOiBudW1iZXIsIGI6IG51bWJlciwgdDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIGEgKyAoYiAtIGEpICogdDtcbn1cblxuZnVuY3Rpb24gc2FtcGxlUGF0aCh3YXlwb2ludHM6IFZlYzJbXSwgcHJvZ3Jlc3M6IG51bWJlcik6IHsgcG9zOiBWZWMyOyBkeDogbnVtYmVyIH0ge1xuICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgcHJvZ3Jlc3MpKTtcbiAgY29uc3Qgc2VnQ291bnQgPSB3YXlwb2ludHMubGVuZ3RoIC0gMTtcbiAgaWYgKHNlZ0NvdW50IDw9IDApIHJldHVybiB7IHBvczogeyAuLi53YXlwb2ludHNbMF0gfSwgZHg6IDEgfTtcbiAgY29uc3Qgc2NhbGVkID0gY2xhbXBlZCAqIHNlZ0NvdW50O1xuICBjb25zdCBpZHggPSBNYXRoLm1pbihzZWdDb3VudCAtIDEsIE1hdGguZmxvb3Ioc2NhbGVkKSk7XG4gIGNvbnN0IGxvY2FsVCA9IHNjYWxlZCAtIGlkeDtcbiAgY29uc3QgcDAgPSB3YXlwb2ludHNbaWR4XTtcbiAgY29uc3QgcDEgPSB3YXlwb2ludHNbaWR4ICsgMV07XG4gIHJldHVybiB7XG4gICAgcG9zOiB7XG4gICAgICB4OiBsZXJwKHAwLngsIHAxLngsIGxvY2FsVCksXG4gICAgICB5OiBsZXJwKHAwLnksIHAxLnksIGxvY2FsVCksXG4gICAgfSxcbiAgICBkeDogcDEueCAtIHAwLngsXG4gIH07XG59XG5cbmV4cG9ydCBjbGFzcyBUYWN0aWNhbFNpbXVsYXRpb24ge1xuICBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBiYW5uZXJzOiBCYW5uZXJTdGF0ZVtdID0gW107XG4gIHJpdmFsczogUml2YWxTdGF0ZVtdID0gW107XG4gIGNvdXJpZXJzOiBDb3VyaWVyU3RhdGVbXSA9IFtdO1xuICBmb2dCYW5rczogRm9nQmFua1tdID0gW107XG4gIGNhbGxvdXRzOiBGbG9hdGluZ0NhbGxvdXRbXSA9IFtdO1xuXG4gIHNjb3JlID0gMDtcbiAgaGlnaFNjb3JlID0gMDtcbiAgcGhhc2VJbmRleCA9IDA7XG4gIHBoYXNlRWxhcHNlZCA9IDA7XG4gIG1heENvdXJpZXJzID0gMztcbiAgZGFzaFN0YW1pbmEgPSAxMDA7XG4gIHNlbGVjdGVkQmFubmVySWQ6IHN0cmluZyB8IG51bGwgPSAncG9saXNoX2NlbnRlcic7XG4gIHBhdXNlZCA9IGZhbHNlO1xuICB2aWN0b3J5ID0gZmFsc2U7XG5cbiAgdHV0b3JpYWxTdGVwID0gMDsgLy8gMDogc2VsZWN0LCAxOiBkaXNwYXRjaCwgMjogc3BlZWQgZGFzaCwgMzogZG9uZVxuICB0dXRvcmlhbFNraXBwZWQgPSBmYWxzZTtcbiAgc2VlbkJyaWVmaW5ncyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICB1bmxvY2tlZEJyaWVmaW5nczogQnJpZWZpbmdUb3BpY1tdID0gW107XG4gIGFjdGl2ZUJyaWVmaW5nOiBCcmllZmluZ1RvcGljIHwgbnVsbCA9IG51bGw7XG4gIGFjdGl2ZVdpbmRvdzogVGFjdGljYWxXaW5kb3cgfCBudWxsID0gbnVsbDtcblxuICBvcmRlcnNEZWxpdmVyZWQgPSAwO1xuICBkYXNoZXNVc2VkID0gMDtcbiAgd2luZG93c0hpdCA9IDA7XG5cbiAgcHJpdmF0ZSBuZXh0Q291cmllcklkID0gMTtcbiAgcHJpdmF0ZSBuZXh0Q2FsbG91dElkID0gMTtcbiAgcHJpdmF0ZSBlbGFwc2VkVG90YWwgPSAwO1xuICBwcml2YXRlIGNsYXNoU291bmRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgZm9nQnJpZWZpbmdUcmlnZ2VyZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBib3R0bGVuZWNrQnJpZWZpbmdUcmlnZ2VyZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkYXNoQnJpZWZpbmdUcmlnZ2VyZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBmZWludFdpbmRvd1NwYXduZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByZXNlcnZlV2luZG93U3Bhd25lZCA9IGZhbHNlO1xuICBwcml2YXRlIGNhbGxiYWNrczogU2ltQ2FsbGJhY2tzO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogU2ltQ2FsbGJhY2tzID0ge30pIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICB0aGlzLmluaXRFbnRpdGllcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBpbml0RW50aXRpZXMoKTogdm9pZCB7XG4gICAgdGhpcy5iYW5uZXJzID0gQkFOTkVSX0NPTkZJR1MubWFwKChjZmcpID0+ICh7XG4gICAgICAuLi5jZmcsXG4gICAgICBwb3NpdGlvbjogeyAuLi5jZmcucG9zaXRpb24gfSxcbiAgICAgIHdheXBvaW50czogY2ZnLndheXBvaW50cy5tYXAoKHcpID0+ICh7IC4uLncgfSkpLFxuICAgICAgY29oZXNpb246IDEwMCxcbiAgICAgIGNvbW1zOiBjZmcuaXNSZXNlcnZlID8gMTAwIDogODgsXG4gICAgICBvcmRlcjogY2ZnLmRlZmF1bHRPcmRlcixcbiAgICAgIHJvdXRlZDogZmFsc2UsXG4gICAgICBlbmdhZ2VkOiBmYWxzZSxcbiAgICAgIGZlaW50QWN0aXZlOiBmYWxzZSxcbiAgICAgIGZlaW50VGltZXI6IDAsXG4gICAgICByZXNlcnZlQ29tbWl0dGVkOiBmYWxzZSxcbiAgICAgIGxhc3RPcmRlckZsYXNoOiAwLFxuICAgICAgZGFtYWdlRmxhc2g6IDAsXG4gICAgICBvZmZzZXRZOiAwLFxuICAgIH0pKTtcblxuICAgIHRoaXMucml2YWxzID0gUklWQUxfQ09ORklHUy5tYXAoKGNmZykgPT4gKHtcbiAgICAgIC4uLmNmZyxcbiAgICAgIGhvbWVQb3M6IHsgLi4uY2ZnLmhvbWVQb3MgfSxcbiAgICAgIHBvczogeyAuLi5jZmcuaG9tZVBvcyB9LFxuICAgICAgc3RyZW5ndGg6IDEwMCxcbiAgICAgIHByZXNzdXJlOiAxLFxuICAgICAgYWN0aXZlOiBQSEFTRVNbMF0uYWN0aXZlUml2YWxzLmluY2x1ZGVzKGNmZy5pZCksXG4gICAgICByb3V0ZWQ6IGZhbHNlLFxuICAgICAgbHVyZWRCeUZlaW50OiBmYWxzZSxcbiAgICAgIGhpZGRlbkluRm9nOiBmYWxzZSxcbiAgICAgIGRhbWFnZUZsYXNoOiAwLFxuICAgIH0pKTtcblxuICAgIHRoaXMuY291cmllcnMgPSBbXTtcbiAgICB0aGlzLmNhbGxvdXRzID0gW107XG4gICAgdGhpcy5mb2dCYW5rcyA9IFtcbiAgICAgIHsgaWQ6IDEsIHg6IDAuMjQsIHk6IDAuMzAsIHJ4OiAwLjE5LCByeTogMC4xNCwgdng6IDAuMDE1LCB2eTogMC4wMDQsIGFscGhhOiAwLjI4LCB0YXJnZXRBbHBoYTogMC4zMiB9LFxuICAgICAgeyBpZDogMiwgeDogMC42OCwgeTogMC4yNywgcng6IDAuMjIsIHJ5OiAwLjE1LCB2eDogLTAuMDEzLCB2eTogMC4wMDMsIGFscGhhOiAwLjI4LCB0YXJnZXRBbHBoYTogMC4zNCB9LFxuICAgICAgeyBpZDogMywgeDogMC40OCwgeTogMC4zOCwgcng6IDAuMTgsIHJ5OiAwLjEyLCB2eDogMC4wMTAsIHZ5OiAtMC4wMDMsIGFscGhhOiAwLjE4LCB0YXJnZXRBbHBoYTogMC4yNSB9LFxuICAgIF07XG4gIH1cblxuICBzdGFydE5ld0JhdHRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLmluaXRFbnRpdGllcygpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMucGhhc2VJbmRleCA9IDA7XG4gICAgdGhpcy5waGFzZUVsYXBzZWQgPSAwO1xuICAgIHRoaXMubWF4Q291cmllcnMgPSBQSEFTRVNbMF0uY291cmllckNvdW50O1xuICAgIHRoaXMuZGFzaFN0YW1pbmEgPSAxMDA7XG4gICAgdGhpcy5zZWxlY3RlZEJhbm5lcklkID0gJ3BvbGlzaF9jZW50ZXInO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5vcmRlcnNEZWxpdmVyZWQgPSAwO1xuICAgIHRoaXMuZGFzaGVzVXNlZCA9IDA7XG4gICAgdGhpcy53aW5kb3dzSGl0ID0gMDtcbiAgICB0aGlzLmVsYXBzZWRUb3RhbCA9IDA7XG4gICAgdGhpcy5hY3RpdmVXaW5kb3cgPSBudWxsO1xuICAgIHRoaXMuYWN0aXZlQnJpZWZpbmcgPSBudWxsO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gdGhpcy50dXRvcmlhbFNraXBwZWQgPyAzIDogMDtcbiAgICB0aGlzLmZvZ0JyaWVmaW5nVHJpZ2dlcmVkID0gZmFsc2U7XG4gICAgdGhpcy5ib3R0bGVuZWNrQnJpZWZpbmdUcmlnZ2VyZWQgPSBmYWxzZTtcbiAgICB0aGlzLmRhc2hCcmllZmluZ1RyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMuZmVpbnRXaW5kb3dTcGF3bmVkID0gZmFsc2U7XG4gICAgdGhpcy5yZXNlcnZlV2luZG93U3Bhd25lZCA9IGZhbHNlO1xuXG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsU2tpcHBlZCAmJiAhdGhpcy5zZWVuQnJpZWZpbmdzLmhhcygnc2lnbmFsX2ludHJvJykpIHtcbiAgICAgIHRoaXMudHJpZ2dlckJyaWVmaW5nKCdzaWduYWxfaW50cm8nKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudW5sb2NrZWRCcmllZmluZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLnVubG9ja2VkQnJpZWZpbmdzLnB1c2goQlJJRUZJTkdfVE9QSUNTLnNpZ25hbF9pbnRybyk7XG4gICAgfVxuICB9XG5cbiAgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxTa2lwcGVkID0gdHJ1ZTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgaWYgKHRoaXMuYWN0aXZlQnJpZWZpbmcgJiYgdGhpcy5hY3RpdmVCcmllZmluZy5pZCA9PT0gJ3NpZ25hbF9pbnRybycpIHtcbiAgICAgIHRoaXMuZGlzbWlzc0JyaWVmaW5nKCk7XG4gICAgfVxuICB9XG5cbiAgdHJpZ2dlckJyaWVmaW5nKHRvcGljSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHRvcGljID0gQlJJRUZJTkdfVE9QSUNTW3RvcGljSWRdO1xuICAgIGlmICghdG9waWMpIHJldHVybjtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWRCcmllZmluZ3Muc29tZSgodCkgPT4gdC5pZCA9PT0gdG9waWNJZCkpIHtcbiAgICAgIHRoaXMudW5sb2NrZWRCcmllZmluZ3MucHVzaCh0b3BpYyk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNlZW5CcmllZmluZ3MuaGFzKHRvcGljSWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuQnJpZWZpbmdzLmFkZCh0b3BpY0lkKTtcbiAgICB0aGlzLmFjdGl2ZUJyaWVmaW5nID0gdG9waWM7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uQnJpZWZpbmc/Lih0b3BpYyk7XG4gIH1cblxuICBkaXNtaXNzQnJpZWZpbmcoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZUJyaWVmaW5nKSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVCcmllZmluZyA9IG51bGw7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdjbGljaycpO1xuICB9XG5cbiAgZ2V0QXZhaWxhYmxlQ291cmllcnMoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gTWF0aC5tYXgoMCwgdGhpcy5tYXhDb3VyaWVycyAtIHRoaXMuY291cmllcnMubGVuZ3RoKTtcbiAgfVxuXG4gIHNlbGVjdEJhbm5lcihiYW5uZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgYiA9IHRoaXMuYmFubmVycy5maW5kKChpdGVtKSA9PiBpdGVtLmlkID09PSBiYW5uZXJJZCk7XG4gICAgaWYgKCFiKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZEJhbm5lcklkID0gYi5pZDtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdjbGljaycpO1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDE7XG4gICAgfVxuICB9XG5cbiAgZGlzcGF0Y2hPcmRlcihiYW5uZXJJZDogc3RyaW5nLCBvcmRlcjogT3JkZXJUeXBlKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBiYW5uZXIgPSB0aGlzLmJhbm5lcnMuZmluZCgoYikgPT4gYi5pZCA9PT0gYmFubmVySWQpO1xuICAgIGlmICghYmFubmVyIHx8IGJhbm5lci5yb3V0ZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5nZXRBdmFpbGFibGVDb3VyaWVycygpIDw9IDApIHtcbiAgICAgIHRoaXMuYWRkQ2FsbG91dChDT01NQU5EX1RFTlRfUE9TLngsIENPTU1BTkRfVEVOVF9QT1MueSAtIDAuMDUsICdObyBDb3VyaWVycyBSZWFkeSEnLCAnI2Y1ODQ3YScpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignY2xpY2snKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCBjb3VyaWVyOiBDb3VyaWVyU3RhdGUgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0Q291cmllcklkKyssXG4gICAgICB0YXJnZXRCYW5uZXJJZDogYmFubmVyLmlkLFxuICAgICAgb3JkZXIsXG4gICAgICB3YXlwb2ludHM6IGJhbm5lci53YXlwb2ludHMubWFwKCh3KSA9PiAoeyAuLi53IH0pKSxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgIHBvczogeyAuLi5DT01NQU5EX1RFTlRfUE9TIH0sXG4gICAgICBmYWNpbmdSaWdodDogYmFubmVyLnBvc2l0aW9uLnggPj0gQ09NTUFORF9URU5UX1BPUy54LFxuICAgICAgZGFzaGluZzogZmFsc2UsXG4gICAgICBkYXNoVGltZXI6IDAsXG4gICAgICBjdXJyZW50VGVycmFpbjogJ2ZpZWxkJyxcbiAgICB9O1xuICAgIHRoaXMuY291cmllcnMucHVzaChjb3VyaWVyKTtcbiAgICB0aGlzLnNlbGVjdGVkQmFubmVySWQgPSBiYW5uZXIuaWQ7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignZ2FsbG9wJyk7XG4gICAgdGhpcy5hZGRDYWxsb3V0KENPTU1BTkRfVEVOVF9QT1MueCwgQ09NTUFORF9URU5UX1BPUy55IC0gMC4wNSwgYENvdXJpZXIgLT4gJHtiYW5uZXIuc2hvcnROYW1lfWAsICcjZjJjODY0Jyk7XG5cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDEpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMjtcbiAgICAgIGlmICghdGhpcy5kYXNoQnJpZWZpbmdUcmlnZ2VyZWQpIHtcbiAgICAgICAgdGhpcy5kYXNoQnJpZWZpbmdUcmlnZ2VyZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnRyaWdnZXJCcmllZmluZygnc3BlZWRfZGFzaCcpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChiYW5uZXIudGVycmFpbiA9PT0gJ21hcnNoJyAmJiAhdGhpcy5ib3R0bGVuZWNrQnJpZWZpbmdUcmlnZ2VyZWQpIHtcbiAgICAgIHRoaXMuYm90dGxlbmVja0JyaWVmaW5nVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMudHJpZ2dlckJyaWVmaW5nKCdzdXBwbHlfYm90dGxlbmVjaycpO1xuICAgIH1cblxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgdHJpZ2dlclNwZWVkRGFzaCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmNvdXJpZXJzLmxlbmd0aCA9PT0gMCB8fCB0aGlzLmRhc2hTdGFtaW5hIDwgMzIpIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2NsaWNrJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGxldCBib29zdGVkID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY291cmllcnMpIHtcbiAgICAgIGlmICghYy5kYXNoaW5nKSB7XG4gICAgICAgIGMuZGFzaGluZyA9IHRydWU7XG4gICAgICAgIGMuZGFzaFRpbWVyID0gMy4yO1xuICAgICAgICBib29zdGVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCFib29zdGVkKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5kYXNoU3RhbWluYSA9IE1hdGgubWF4KDAsIHRoaXMuZGFzaFN0YW1pbmEgLSA0MCk7XG4gICAgdGhpcy5kYXNoZXNVc2VkICs9IDE7XG4gICAgdGhpcy5zY29yZSArPSAyNTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdkYXNoJyk7XG5cbiAgICBjb25zdCBmaXJzdCA9IHRoaXMuY291cmllcnNbMF07XG4gICAgdGhpcy5hZGRDYWxsb3V0KGZpcnN0LnBvcy54LCBmaXJzdC5wb3MueSAtIDAuMDUsICdGVUxMIEdBTExPUCEnLCAnI2ZmZDk3MycpO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRDYWxsb3V0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmNhbGxvdXRzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dENhbGxvdXRJZCsrLFxuICAgICAgeCxcbiAgICAgIHksXG4gICAgICB0ZXh0LFxuICAgICAgY29sb3IsXG4gICAgICBhZ2U6IDAsXG4gICAgICBtYXhBZ2U6IDEuODUsXG4gICAgfSk7XG4gIH1cblxuICBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzYWZlRHQgPSBNYXRoLm1pbihNYXRoLm1heChkdCwgMCksIDAuMSk7XG4gICAgdGhpcy5lbGFwc2VkVG90YWwgKz0gc2FmZUR0O1xuXG4gICAgLy8gR2VudGxlIGFtYmllbnQgZm9nIGRyaWZ0IGV2ZW4gb24gdGl0bGUgc2NyZWVuXG4gICAgdGhpcy51cGRhdGVGb2coc2FmZUR0KTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcGhhc2UgPSBQSEFTRVNbdGhpcy5waGFzZUluZGV4XTtcbiAgICB0aGlzLnBoYXNlRWxhcHNlZCArPSBzYWZlRHQ7XG4gICAgdGhpcy5jbGFzaFNvdW5kQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmNsYXNoU291bmRDb29sZG93biAtIHNhZmVEdCk7XG5cbiAgICAvLyBTdGFtaW5hIHJlZ2VuIChmYXN0ZXIgd2hlbiBob3JzZXMgYXJlIHJlc3RpbmcgYXQgdGVudClcbiAgICBjb25zdCBpZGxlSG9yc2VzID0gdGhpcy5nZXRBdmFpbGFibGVDb3VyaWVycygpO1xuICAgIGNvbnN0IHJlZ2VuUmF0ZSA9IDguNSArIGlkbGVIb3JzZXMgKiAzLjI7XG4gICAgdGhpcy5kYXNoU3RhbWluYSA9IE1hdGgubWluKDEwMCwgdGhpcy5kYXNoU3RhbWluYSArIHJlZ2VuUmF0ZSAqIHNhZmVEdCk7XG5cbiAgICAvLyBFZHVjYXRpb25hbCBtaWxlc3RvbmUgdHJpZ2dlcnNcbiAgICBpZiAodGhpcy5waGFzZUluZGV4ID09PSAwICYmIHRoaXMucGhhc2VFbGFwc2VkID4gMTMgJiYgIXRoaXMuZm9nQnJpZWZpbmdUcmlnZ2VyZWQgJiYgdGhpcy50dXRvcmlhbFN0ZXAgPj0gMikge1xuICAgICAgdGhpcy5mb2dCcmllZmluZ1RyaWdnZXJlZCA9IHRydWU7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdmb2cnKTtcbiAgICAgIHRoaXMudHJpZ2dlckJyaWVmaW5nKCdtb3JuaW5nX2ZvZycpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnBoYXNlSW5kZXggPT09IDAgJiYgdGhpcy5waGFzZUVsYXBzZWQgPiAyNCAmJiAhdGhpcy5ib3R0bGVuZWNrQnJpZWZpbmdUcmlnZ2VyZWQpIHtcbiAgICAgIHRoaXMuYm90dGxlbmVja0JyaWVmaW5nVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMudHJpZ2dlckJyaWVmaW5nKCdzdXBwbHlfYm90dGxlbmVjaycpO1xuICAgIH1cblxuICAgIC8vIFBoYXNlIDI6IEZsYW5rLUZlaW50IFJlY292ZXJ5IFdpbmRvd1xuICAgIGlmICh0aGlzLnBoYXNlSW5kZXggPT09IDEgJiYgdGhpcy5waGFzZUVsYXBzZWQgPiA3ICYmICF0aGlzLmZlaW50V2luZG93U3Bhd25lZCkge1xuICAgICAgdGhpcy5mZWludFdpbmRvd1NwYXduZWQgPSB0cnVlO1xuICAgICAgY29uc3QgbGl0aCA9IHRoaXMuYmFubmVycy5maW5kKChiKSA9PiBiLmlkID09PSAnbGl0aHVhbmlhbl9yaWdodCcpO1xuICAgICAgaWYgKGxpdGggJiYgIWxpdGgucm91dGVkKSB7XG4gICAgICAgIHRoaXMuYWN0aXZlV2luZG93ID0ge1xuICAgICAgICAgIGlkOiAnZmxhbmtfZmVpbnQnLFxuICAgICAgICAgIHRpdGxlOiAnRmxhbmstRmVpbnQgUmVjb3Zlcnk6IFNlbmQgRkVJTlQgdG8gTGl0aHVhbmlhbiBXaW5nIScsXG4gICAgICAgICAgYmFubmVySWQ6ICdsaXRodWFuaWFuX3JpZ2h0JyxcbiAgICAgICAgICByZXF1aXJlZE9yZGVyOiAnRkVJTlQnLFxuICAgICAgICAgIHN0ZXA6IDEsXG4gICAgICAgICAgdGltZVJlbWFpbmluZzogMjYsXG4gICAgICAgICAgZHVyYXRpb246IDI2LFxuICAgICAgICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gICAgICAgICAgZmFpbGVkOiBmYWxzZSxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignaG9ybicpO1xuICAgICAgICB0aGlzLnRyaWdnZXJCcmllZmluZygnZmxhbmtfZmVpbnQnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQaGFzZSAzOiBSZXNlcnZlIENvbW1pdG1lbnQgV2luZG93XG4gICAgaWYgKHRoaXMucGhhc2VJbmRleCA9PT0gMiAmJiB0aGlzLnBoYXNlRWxhcHNlZCA+IDYgJiYgIXRoaXMucmVzZXJ2ZVdpbmRvd1NwYXduZWQpIHtcbiAgICAgIHRoaXMucmVzZXJ2ZVdpbmRvd1NwYXduZWQgPSB0cnVlO1xuICAgICAgY29uc3QgcmVzID0gdGhpcy5iYW5uZXJzLmZpbmQoKGIpID0+IGIuaWQgPT09ICdyb3lhbF9yZXNlcnZlJyk7XG4gICAgICBpZiAocmVzICYmICFyZXMucm91dGVkKSB7XG4gICAgICAgIHRoaXMuYWN0aXZlV2luZG93ID0ge1xuICAgICAgICAgIGlkOiAncmVzZXJ2ZV9jb21taXQnLFxuICAgICAgICAgIHRpdGxlOiAnUmVzZXJ2ZSBXaW5kb3c6IFNlbmQgQURWQU5DRSB0byBSb3lhbCBSZXNlcnZlIScsXG4gICAgICAgICAgYmFubmVySWQ6ICdyb3lhbF9yZXNlcnZlJyxcbiAgICAgICAgICByZXF1aXJlZE9yZGVyOiAnQURWQU5DRScsXG4gICAgICAgICAgc3RlcDogMSxcbiAgICAgICAgICB0aW1lUmVtYWluaW5nOiAyNCxcbiAgICAgICAgICBkdXJhdGlvbjogMjQsXG4gICAgICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICAgICAgICBmYWlsZWQ6IGZhbHNlLFxuICAgICAgICB9O1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdob3JuJyk7XG4gICAgICAgIHRoaXMudHJpZ2dlckJyaWVmaW5nKCdyZXNlcnZlX3dpbmRvdycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBhY3RpdmUgdGFjdGljYWwgd2luZG93IHRpbWVyXG4gICAgaWYgKHRoaXMuYWN0aXZlV2luZG93ICYmICF0aGlzLmFjdGl2ZVdpbmRvdy5jb21wbGV0ZWQgJiYgIXRoaXMuYWN0aXZlV2luZG93LmZhaWxlZCkge1xuICAgICAgdGhpcy5hY3RpdmVXaW5kb3cudGltZVJlbWFpbmluZyAtPSBzYWZlRHQ7XG4gICAgICBpZiAodGhpcy5hY3RpdmVXaW5kb3cudGltZVJlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgIHRoaXMuYWN0aXZlV2luZG93LmZhaWxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuYWRkQ2FsbG91dCgwLjUsIDAuMzQsICdUYWN0aWNhbCBXaW5kb3cgTWlzc2VkIScsICcjZjA2ZTZlJyk7XG4gICAgICAgIHRoaXMuYWN0aXZlV2luZG93ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgQ291cmllcnNcbiAgICB0aGlzLnVwZGF0ZUNvdXJpZXJzKHNhZmVEdCk7XG5cbiAgICAvLyBVcGRhdGUgQmFubmVycyAmIFJpdmFscyBjb21iYXRcbiAgICB0aGlzLnVwZGF0ZUNvbWJhdChzYWZlRHQsIHBoYXNlLmVuZW15UHJlc3N1cmUpO1xuXG4gICAgLy8gVXBkYXRlIGZsb2F0aW5nIGNhbGxvdXRzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY2FsbG91dHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMuY2FsbG91dHNbaV0uYWdlICs9IHNhZmVEdDtcbiAgICAgIGlmICh0aGlzLmNhbGxvdXRzW2ldLmFnZSA+PSB0aGlzLmNhbGxvdXRzW2ldLm1heEFnZSkge1xuICAgICAgICB0aGlzLmNhbGxvdXRzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayBEZWZlYXQgQ29uZGl0aW9uICgzKyBiYW5uZXJzIHJvdXRlZClcbiAgICBjb25zdCBzdGFuZGluZ0NvdW50ID0gdGhpcy5iYW5uZXJzLmZpbHRlcigoYikgPT4gIWIucm91dGVkKS5sZW5ndGg7XG4gICAgaWYgKHN0YW5kaW5nQ291bnQgPD0gMikge1xuICAgICAgdGhpcy5maW5pc2hCYXR0bGUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIFBoYXNlIFByb2dyZXNzaW9uXG4gICAgaWYgKHRoaXMucGhhc2VFbGFwc2VkID49IHBoYXNlLmR1cmF0aW9uKSB7XG4gICAgICBpZiAodGhpcy5waGFzZUluZGV4IDwgUEhBU0VTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy5hZHZhbmNlUGhhc2UoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZmluaXNoQmF0dGxlKHRydWUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVBoYXNlKCk6IHZvaWQge1xuICAgIHRoaXMucGhhc2VJbmRleCArPSAxO1xuICAgIHRoaXMucGhhc2VFbGFwc2VkID0gMDtcbiAgICBjb25zdCBuZXh0UGhhc2UgPSBQSEFTRVNbdGhpcy5waGFzZUluZGV4XTtcbiAgICB0aGlzLm1heENvdXJpZXJzID0gbmV4dFBoYXNlLmNvdXJpZXJDb3VudDtcbiAgICB0aGlzLnNjb3JlICs9IDE4MDtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdob3JuJyk7XG4gICAgdGhpcy5hZGRDYWxsb3V0KDAuNSwgMC4yNCwgYCR7bmV4dFBoYXNlLnRpdGxlfWAsICcjZmZlMDdkJyk7XG5cbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yaXZhbHMpIHtcbiAgICAgIGlmIChuZXh0UGhhc2UuYWN0aXZlUml2YWxzLmluY2x1ZGVzKHIuaWQpKSB7XG4gICAgICAgIHIuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgaWYgKHIucm91dGVkKSB7XG4gICAgICAgICAgLy8gRnJlc2ggcml2YWwgd2F2ZSByZWluZm9yY2VzXG4gICAgICAgICAgci5yb3V0ZWQgPSBmYWxzZTtcbiAgICAgICAgICByLnN0cmVuZ3RoID0gNzI7XG4gICAgICAgICAgci5wb3MgPSB7IC4uLnIuaG9tZVBvcyB9O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hCYXR0bGUodmljdG9yeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnZpY3RvcnkgPSB2aWN0b3J5O1xuICAgIGNvbnN0IHN0YW5kaW5nQ291bnQgPSB0aGlzLmJhbm5lcnMuZmlsdGVyKChiKSA9PiAhYi5yb3V0ZWQpLmxlbmd0aDtcbiAgICBpZiAodmljdG9yeSkge1xuICAgICAgdGhpcy5zY29yZSArPSBzdGFuZGluZ0NvdW50ICogMTIwICsgdGhpcy53aW5kb3dzSGl0ICogMjAwO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LigndmljdG9yeScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdkZWZlYXQnKTtcbiAgICB9XG4gICAgdGhpcy5oaWdoU2NvcmUgPSBNYXRoLm1heCh0aGlzLmhpZ2hTY29yZSwgTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25HYW1lT3Zlcj8uKHZpY3RvcnksIE1hdGgucm91bmQodGhpcy5zY29yZSkpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDb3VyaWVycyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY291cmllcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmNvdXJpZXJzW2ldO1xuICAgICAgY29uc3QgdGFyZ2V0QmFubmVyID0gdGhpcy5iYW5uZXJzLmZpbmQoKGIpID0+IGIuaWQgPT09IGMudGFyZ2V0QmFubmVySWQpO1xuICAgICAgY29uc3QgdGVycmFpbiA9IHRhcmdldEJhbm5lciA/IHRhcmdldEJhbm5lci50ZXJyYWluIDogJ2ZpZWxkJztcbiAgICAgIGMuY3VycmVudFRlcnJhaW4gPSBjLnByb2dyZXNzID4gMC4zNSA/IHRlcnJhaW4gOiAnZmllbGQnO1xuXG4gICAgICBjb25zdCB0ZXJyYWluTXVsdCA9IFRFUlJBSU5fU1BFRURbYy5jdXJyZW50VGVycmFpbl07XG4gICAgICBpZiAoYy5kYXNoaW5nKSB7XG4gICAgICAgIGMuZGFzaFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoYy5kYXNoVGltZXIgPD0gMCkgYy5kYXNoaW5nID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBjb25zdCBkYXNoTXVsdCA9IGMuZGFzaGluZyA/IChjLmN1cnJlbnRUZXJyYWluID09PSAnZmllbGQnID8gMi4zNSA6IDEuNzUpIDogMS4wO1xuICAgICAgY29uc3QgYmFzZVNwZWVkID0gYy5yZXR1cm5pbmcgPyAwLjM2IDogMC4yODtcbiAgICAgIGNvbnN0IGRlbHRhID0gYmFzZVNwZWVkICogdGVycmFpbk11bHQgKiBkYXNoTXVsdCAqIGR0O1xuXG4gICAgICBpZiAoIWMucmV0dXJuaW5nKSB7XG4gICAgICAgIGMucHJvZ3Jlc3MgKz0gZGVsdGE7XG4gICAgICAgIGlmIChjLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICBjLnByb2dyZXNzID0gMTtcbiAgICAgICAgICBjLnJldHVybmluZyA9IHRydWU7XG4gICAgICAgICAgdGhpcy5kZWxpdmVyT3JkZXIoYyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGMucHJvZ3Jlc3MgLT0gZGVsdGE7XG4gICAgICAgIGlmIChjLnByb2dyZXNzIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmNvdXJpZXJzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBzYW1wbGVkID0gc2FtcGxlUGF0aChjLndheXBvaW50cywgYy5wcm9ncmVzcyk7XG4gICAgICBjLnBvcyA9IHNhbXBsZWQucG9zO1xuICAgICAgY29uc3QgZGlyWCA9IGMucmV0dXJuaW5nID8gLXNhbXBsZWQuZHggOiBzYW1wbGVkLmR4O1xuICAgICAgaWYgKE1hdGguYWJzKGRpclgpID4gMC4wMDIpIHtcbiAgICAgICAgYy5mYWNpbmdSaWdodCA9IGRpclggPj0gMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRlbGl2ZXJPcmRlcihjOiBDb3VyaWVyU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBiYW5uZXIgPSB0aGlzLmJhbm5lcnMuZmluZCgoYikgPT4gYi5pZCA9PT0gYy50YXJnZXRCYW5uZXJJZCk7XG4gICAgaWYgKCFiYW5uZXIgfHwgYmFubmVyLnJvdXRlZCkgcmV0dXJuO1xuXG4gICAgYmFubmVyLm9yZGVyID0gYy5vcmRlcjtcbiAgICBiYW5uZXIuY29tbXMgPSAxMDA7XG4gICAgYmFubmVyLmxhc3RPcmRlckZsYXNoID0gMS4wO1xuICAgIHRoaXMub3JkZXJzRGVsaXZlcmVkICs9IDE7XG4gICAgdGhpcy5zY29yZSArPSA1NTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdob3JuJyk7XG5cbiAgICBsZXQgbGFiZWwgPSBgJHtjLm9yZGVyfSFgO1xuICAgIGxldCBjb2xvciA9ICcjZmZlMDdkJztcblxuICAgIGlmIChjLm9yZGVyID09PSAnUkFMTFknKSB7XG4gICAgICBiYW5uZXIuY29oZXNpb24gPSBNYXRoLm1pbigxMDAsIGJhbm5lci5jb2hlc2lvbiArIDI0KTtcbiAgICAgIGxhYmVsID0gJ1JBTExJRUQgKzI0JztcbiAgICAgIGNvbG9yID0gJyM4ZmYwYTQnO1xuICAgIH0gZWxzZSBpZiAoYy5vcmRlciA9PT0gJ0ZFSU5UJykge1xuICAgICAgYmFubmVyLmZlaW50QWN0aXZlID0gdHJ1ZTtcbiAgICAgIGJhbm5lci5mZWludFRpbWVyID0gMTQ7XG4gICAgICBsYWJlbCA9ICdGRUlOVCBMVVJFISc7XG4gICAgICBjb2xvciA9ICcjZmZkMjc1JztcbiAgICB9IGVsc2UgaWYgKGMub3JkZXIgPT09ICdBRFZBTkNFJyAmJiBiYW5uZXIuaXNSZXNlcnZlICYmICFiYW5uZXIucmVzZXJ2ZUNvbW1pdHRlZCkge1xuICAgICAgYmFubmVyLnJlc2VydmVDb21taXR0ZWQgPSB0cnVlO1xuICAgICAgYmFubmVyLnBvc2l0aW9uLnkgPSAwLjQzOyAvLyBQdXNoIHJlc2VydmUgaW50byB0aGUgbWFpbiBsaW5lIVxuICAgICAgbGFiZWwgPSAnUkVTRVJWRSBDT01NSVRURUQhJztcbiAgICAgIGNvbG9yID0gJyNmZmU1ODgnO1xuICAgIH1cblxuICAgIHRoaXMuYWRkQ2FsbG91dChiYW5uZXIucG9zaXRpb24ueCwgYmFubmVyLnBvc2l0aW9uLnkgLSAwLjA2LCBsYWJlbCwgY29sb3IpO1xuXG4gICAgLy8gQ2hlY2sgVGFjdGljYWwgV2luZG93cyFcbiAgICBpZiAodGhpcy5hY3RpdmVXaW5kb3cgJiYgIXRoaXMuYWN0aXZlV2luZG93LmNvbXBsZXRlZCAmJiAhdGhpcy5hY3RpdmVXaW5kb3cuZmFpbGVkKSB7XG4gICAgICBjb25zdCB3aW4gPSB0aGlzLmFjdGl2ZVdpbmRvdztcbiAgICAgIGlmICh3aW4uaWQgPT09ICdmbGFua19mZWludCcgJiYgYmFubmVyLmlkID09PSB3aW4uYmFubmVySWQpIHtcbiAgICAgICAgaWYgKHdpbi5zdGVwID09PSAxICYmIGMub3JkZXIgPT09ICdGRUlOVCcpIHtcbiAgICAgICAgICB3aW4uc3RlcCA9IDI7XG4gICAgICAgICAgd2luLnJlcXVpcmVkT3JkZXIgPSAnUkFMTFknO1xuICAgICAgICAgIHdpbi50aW1lUmVtYWluaW5nID0gMjA7XG4gICAgICAgICAgd2luLmR1cmF0aW9uID0gMjA7XG4gICAgICAgICAgd2luLnRpdGxlID0gJ0VuZW15IEx1cmVkISBTZW5kIFJBTExZIHRvIExpdGh1YW5pYW4gV2luZyBub3chJztcbiAgICAgICAgICBjb25zdCBlYXN0Uml2YWwgPSB0aGlzLnJpdmFscy5maW5kKChyKSA9PiByLmlkID09PSAncml2YWxfZWFzdCcpO1xuICAgICAgICAgIGlmIChlYXN0Uml2YWwpIGVhc3RSaXZhbC5sdXJlZEJ5RmVpbnQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTIwO1xuICAgICAgICAgIHRoaXMuYWRkQ2FsbG91dChiYW5uZXIucG9zaXRpb24ueCwgYmFubmVyLnBvc2l0aW9uLnkgLSAwLjExLCAnUml2YWwgTHVyZWQhIE5vdyBSQUxMWSEnLCAnI2ZmZTA3ZCcpO1xuICAgICAgICB9IGVsc2UgaWYgKHdpbi5zdGVwID09PSAyICYmIGMub3JkZXIgPT09ICdSQUxMWScpIHtcbiAgICAgICAgICB3aW4uY29tcGxldGVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLndpbmRvd3NIaXQgKz0gMTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDMyMDtcbiAgICAgICAgICBiYW5uZXIuZmVpbnRBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICBiYW5uZXIuY29oZXNpb24gPSBNYXRoLm1pbigxMDAsIGJhbm5lci5jb2hlc2lvbiArIDMwKTtcbiAgICAgICAgICBjb25zdCBlYXN0Uml2YWwgPSB0aGlzLnJpdmFscy5maW5kKChyKSA9PiByLmlkID09PSAncml2YWxfZWFzdCcpO1xuICAgICAgICAgIGlmIChlYXN0Uml2YWwpIHtcbiAgICAgICAgICAgIGVhc3RSaXZhbC5sdXJlZEJ5RmVpbnQgPSBmYWxzZTtcbiAgICAgICAgICAgIGVhc3RSaXZhbC5zdHJlbmd0aCA9IE1hdGgubWF4KDEwLCBlYXN0Uml2YWwuc3RyZW5ndGggLSA1NSk7XG4gICAgICAgICAgICBlYXN0Uml2YWwuZGFtYWdlRmxhc2ggPSAxLjA7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuYWRkQ2FsbG91dChiYW5uZXIucG9zaXRpb24ueCwgYmFubmVyLnBvc2l0aW9uLnkgLSAwLjExLCAnRkxBTkstRkVJTlQgUkVDT1ZFUlkgKzMyMCEnLCAnIzhmZjBhNCcpO1xuICAgICAgICAgIHRoaXMuYWN0aXZlV2luZG93ID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh3aW4uaWQgPT09ICdyZXNlcnZlX2NvbW1pdCcgJiYgYmFubmVyLmlkID09PSB3aW4uYmFubmVySWQgJiYgYy5vcmRlciA9PT0gJ0FEVkFOQ0UnKSB7XG4gICAgICAgIHdpbi5jb21wbGV0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLndpbmRvd3NIaXQgKz0gMTtcbiAgICAgICAgdGhpcy5zY29yZSArPSAzNTA7XG4gICAgICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJpdmFscykge1xuICAgICAgICAgIGlmIChyLmlkID09PSAncml2YWxfY2VudGVyX2wnIHx8IHIuaWQgPT09ICdyaXZhbF9jZW50ZXJfcicpIHtcbiAgICAgICAgICAgIHIuc3RyZW5ndGggPSBNYXRoLm1heCgxMiwgci5zdHJlbmd0aCAtIDQyKTtcbiAgICAgICAgICAgIHIuZGFtYWdlRmxhc2ggPSAxLjA7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuYWRkQ2FsbG91dChiYW5uZXIucG9zaXRpb24ueCwgYmFubmVyLnBvc2l0aW9uLnkgLSAwLjExLCAnREVDSVNJVkUgUkVTRVJWRSArMzUwIScsICcjOGZmMGE0Jyk7XG4gICAgICAgIHRoaXMuYWN0aXZlV2luZG93ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNvbWJhdChkdDogbnVtYmVyLCBwaGFzZVByZXNzdXJlOiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBEZWNheSBjb21tcyAmIHVwZGF0ZSBiYW5uZXIgdGltZXJzXG4gICAgZm9yIChjb25zdCBiIG9mIHRoaXMuYmFubmVycykge1xuICAgICAgaWYgKGIucm91dGVkKSBjb250aW51ZTtcbiAgICAgIGIubGFzdE9yZGVyRmxhc2ggPSBNYXRoLm1heCgwLCBiLmxhc3RPcmRlckZsYXNoIC0gZHQgKiAxLjQpO1xuICAgICAgYi5kYW1hZ2VGbGFzaCA9IE1hdGgubWF4KDAsIGIuZGFtYWdlRmxhc2ggLSBkdCAqIDIuMik7XG5cbiAgICAgIC8vIENvbW1zIGRlY2F5IHNsb3dlciBmb3IgcmVzZXJ2ZSB1bnRpbCBjb21taXR0ZWRcbiAgICAgIGNvbnN0IGRlY2F5UmF0ZSA9IGIuaXNSZXNlcnZlICYmICFiLnJlc2VydmVDb21taXR0ZWQgPyAxLjUgOiAzLjQ7XG4gICAgICBiLmNvbW1zID0gTWF0aC5tYXgoMCwgYi5jb21tcyAtIGRlY2F5UmF0ZSAqIGR0KTtcblxuICAgICAgaWYgKGIuZmVpbnRBY3RpdmUpIHtcbiAgICAgICAgYi5mZWludFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoYi5mZWludFRpbWVyIDw9IDApIGIuZmVpbnRBY3RpdmUgPSBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgLy8gUGFzc2l2ZSBjb2hlc2lvbiByZWNvdmVyeSBvbiBSQUxMWSB3aGVuIGluIGNvbW1zXG4gICAgICBpZiAoYi5vcmRlciA9PT0gJ1JBTExZJyAmJiBiLmNvbW1zID4gMjApIHtcbiAgICAgICAgYi5jb2hlc2lvbiA9IE1hdGgubWluKDEwMCwgYi5jb2hlc2lvbiArIDQuOCAqIGR0KTtcbiAgICAgIH1cblxuICAgICAgLy8gVmlzdWFsIGZvcndhcmQvYmFjayBzdGFuY2Ugb2Zmc2V0XG4gICAgICBjb25zdCB0YXJnZXRPZmZzZXQgPVxuICAgICAgICBiLm9yZGVyID09PSAnQURWQU5DRScgPyAtMC4wMzUgOiBiLm9yZGVyID09PSAnRkVJTlQnID8gMC4wNDUgOiBiLm9yZGVyID09PSAnUkFMTFknID8gMC4wMTUgOiAwO1xuICAgICAgYi5vZmZzZXRZID0gbGVycChiLm9mZnNldFksIHRhcmdldE9mZnNldCwgTWF0aC5taW4oMSwgZHQgKiAzKSk7XG4gICAgICBiLmVuZ2FnZWQgPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBSZXNlcnZlIGNvbW1pdHRlZCBoZWxwcyBib2xzdGVyIGJvdGggY2VudHJhbCBiYW5uZXJzXG4gICAgY29uc3QgcmVzZXJ2ZUJhbm5lciA9IHRoaXMuYmFubmVycy5maW5kKChiKSA9PiBiLmlkID09PSAncm95YWxfcmVzZXJ2ZScpO1xuICAgIGNvbnN0IHJlc2VydmVCb251cyA9IHJlc2VydmVCYW5uZXIgJiYgIXJlc2VydmVCYW5uZXIucm91dGVkICYmIHJlc2VydmVCYW5uZXIucmVzZXJ2ZUNvbW1pdHRlZCA/IDEuMzUgOiAxLjA7XG5cbiAgICAvLyBVcGRhdGUgUml2YWxzXG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMucml2YWxzKSB7XG4gICAgICByLmRhbWFnZUZsYXNoID0gTWF0aC5tYXgoMCwgci5kYW1hZ2VGbGFzaCAtIGR0ICogMi41KTtcbiAgICAgIGlmICghci5hY3RpdmUgfHwgci5yb3V0ZWQpIGNvbnRpbnVlO1xuXG4gICAgICBsZXQgdGFyZ2V0ID0gdGhpcy5iYW5uZXJzLmZpbmQoKGIpID0+IGIuaWQgPT09IHIudGFyZ2V0QmFubmVySWQpO1xuICAgICAgaWYgKCF0YXJnZXQgfHwgdGFyZ2V0LnJvdXRlZCkge1xuICAgICAgICB0YXJnZXQgPSB0aGlzLmJhbm5lcnMuZmluZCgoYikgPT4gIWIucm91dGVkKTtcbiAgICAgIH1cbiAgICAgIGlmICghdGFyZ2V0KSBjb250aW51ZTtcblxuICAgICAgLy8gTW92ZSByaXZhbCB0b3dhcmQgZW5nYWdlbWVudCBkaXN0YW5jZSBhYm92ZSB0YXJnZXQgYmFubmVyXG4gICAgICBjb25zdCBlbmdhZ2VZID0gci5sdXJlZEJ5RmVpbnQgPyB0YXJnZXQucG9zaXRpb24ueSAtIDAuMDUgOiB0YXJnZXQucG9zaXRpb24ueSAtIDAuMTM7XG4gICAgICBjb25zdCB0YXJnZXRYID0gbGVycChyLmhvbWVQb3MueCwgdGFyZ2V0LnBvc2l0aW9uLngsIDAuNzUpO1xuICAgICAgci5wb3MueCA9IGxlcnAoci5wb3MueCwgdGFyZ2V0WCwgTWF0aC5taW4oMSwgZHQgKiAwLjkpKTtcbiAgICAgIHIucG9zLnkgPSBsZXJwKHIucG9zLnksIGVuZ2FnZVksIE1hdGgubWluKDEsIGR0ICogKHIubHVyZWRCeUZlaW50ID8gMS40IDogMC43NSkpKTtcblxuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3Qoci5wb3MueCAtIHRhcmdldC5wb3NpdGlvbi54LCByLnBvcy55IC0gdGFyZ2V0LnBvc2l0aW9uLnkpO1xuICAgICAgaWYgKGRpc3QgPCAwLjIyKSB7XG4gICAgICAgIHRhcmdldC5lbmdhZ2VkID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgaXNvbGF0ZWRQZW5hbHR5ID0gdGFyZ2V0LmNvbW1zIDwgMjUgPyAxLjY1IDogMS4wO1xuICAgICAgICBjb25zdCBvcmRlckRlZmVuc2UgPVxuICAgICAgICAgIHRhcmdldC5vcmRlciA9PT0gJ0hPTEQnID8gMC41OCA6IHRhcmdldC5vcmRlciA9PT0gJ1JBTExZJyA/IDAuNzIgOiB0YXJnZXQub3JkZXIgPT09ICdGRUlOVCcgPyAwLjg1IDogMS4wNTtcbiAgICAgICAgY29uc3Qgb3JkZXJBdHRhY2sgPVxuICAgICAgICAgIHRhcmdldC5vcmRlciA9PT0gJ0FEVkFOQ0UnID8gMS41NSA6IHRhcmdldC5vcmRlciA9PT0gJ0hPTEQnID8gMC43NSA6IHRhcmdldC5vcmRlciA9PT0gJ1JBTExZJyA/IDAuNSA6IDAuNDU7XG5cbiAgICAgICAgY29uc3QgZG1nVG9CYW5uZXIgPSAzLjIgKiBwaGFzZVByZXNzdXJlICogaXNvbGF0ZWRQZW5hbHR5ICogb3JkZXJEZWZlbnNlICogZHQ7XG4gICAgICAgIGNvbnN0IGRtZ1RvUml2YWwgPSAzLjAgKiBvcmRlckF0dGFjayAqICh0YXJnZXQuY29tbXMgPj0gMjUgPyAxLjAgOiAwLjU1KSAqIHJlc2VydmVCb251cyAqIGR0O1xuXG4gICAgICAgIHRhcmdldC5jb2hlc2lvbiA9IE1hdGgubWF4KDAsIHRhcmdldC5jb2hlc2lvbiAtIGRtZ1RvQmFubmVyKTtcbiAgICAgICAgci5zdHJlbmd0aCA9IE1hdGgubWF4KDAsIHIuc3RyZW5ndGggLSBkbWdUb1JpdmFsKTtcblxuICAgICAgICBpZiAoZG1nVG9CYW5uZXIgPiAwLjA0KSB7XG4gICAgICAgICAgdGFyZ2V0LmRhbWFnZUZsYXNoID0gTWF0aC5tYXgodGFyZ2V0LmRhbWFnZUZsYXNoLCAwLjM1KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5jbGFzaFNvdW5kQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgIHRoaXMuY2xhc2hTb3VuZENvb2xkb3duID0gMi40O1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2NsYXNoJyk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoci5zdHJlbmd0aCA8PSAwKSB7XG4gICAgICAgICAgci5yb3V0ZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTQwO1xuICAgICAgICAgIHRoaXMuYWRkQ2FsbG91dChyLnBvcy54LCByLnBvcy55LCBgJHtyLm5hbWV9IEJyb2tlbiFgLCAnIzhmZjBhNCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0YXJnZXQuY29oZXNpb24gPD0gMCkge1xuICAgICAgICAgIHRhcmdldC5yb3V0ZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuYWRkQ2FsbG91dCh0YXJnZXQucG9zaXRpb24ueCwgdGFyZ2V0LnBvc2l0aW9uLnksIGAke3RhcmdldC5zaG9ydE5hbWV9IFJvdXRlZCFgLCAnI2YwNmU2ZScpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIGZvZyBjb25jZWFsbWVudCAodW5sZXNzIGEgY291cmllciBpcyBjbG9zZSBieSlcbiAgICAgIGxldCBpbkZvZyA9IGZhbHNlO1xuICAgICAgZm9yIChjb25zdCBmb2cgb2YgdGhpcy5mb2dCYW5rcykge1xuICAgICAgICBpZiAoZm9nLmFscGhhIDwgMC4yMikgY29udGludWU7XG4gICAgICAgIGNvbnN0IG54ID0gKHIucG9zLnggLSBmb2cueCkgLyBmb2cucng7XG4gICAgICAgIGNvbnN0IG55ID0gKHIucG9zLnkgLSBmb2cueSkgLyBmb2cucnk7XG4gICAgICAgIGlmIChueCAqIG54ICsgbnkgKiBueSA8PSAxLjApIHtcbiAgICAgICAgICBpbkZvZyA9IHRydWU7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChpbkZvZykge1xuICAgICAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb3VyaWVycykge1xuICAgICAgICAgIGNvbnN0IGNkID0gTWF0aC5oeXBvdChjLnBvcy54IC0gci5wb3MueCwgYy5wb3MueSAtIHIucG9zLnkpO1xuICAgICAgICAgIGlmIChjZCA8IChjLmRhc2hpbmcgPyAwLjI2IDogMC4xNikpIHtcbiAgICAgICAgICAgIGluRm9nID0gZmFsc2U7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHIuaGlkZGVuSW5Gb2cgPSBpbkZvZztcbiAgICB9XG5cbiAgICAvLyBTY29yZSB0aWNrcyB1cCBzdGVhZGlseSBmb3Iga2VlcGluZyBiYW5uZXJzIGluIGFjdGl2ZSBjb21tc1xuICAgIGNvbnN0IGxpbmtlZEJhbm5lcnMgPSB0aGlzLmJhbm5lcnMuZmlsdGVyKChiKSA9PiAhYi5yb3V0ZWQgJiYgYi5jb21tcyA+PSAyNSkubGVuZ3RoO1xuICAgIHRoaXMuc2NvcmUgKz0gbGlua2VkQmFubmVycyAqIDEuNCAqIGR0O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVGb2coZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRhcmdldEludGVuc2l0eSA9IHRoaXMuc2NyZWVuID09PSAncGxheWluZycgPyBQSEFTRVNbdGhpcy5waGFzZUluZGV4XS5mb2dJbnRlbnNpdHkgOiAwLjI4O1xuICAgIGZvciAoY29uc3QgZm9nIG9mIHRoaXMuZm9nQmFua3MpIHtcbiAgICAgIGZvZy54ICs9IGZvZy52eCAqIGR0O1xuICAgICAgZm9nLnkgKz0gZm9nLnZ5ICogZHQ7XG4gICAgICBpZiAoZm9nLnggPCAwLjEyIHx8IGZvZy54ID4gMC44OCkgZm9nLnZ4ICo9IC0xO1xuICAgICAgaWYgKGZvZy55IDwgMC4xOCB8fCBmb2cueSA+IDAuNDgpIGZvZy52eSAqPSAtMTtcblxuICAgICAgLy8gRGFzaGluZyBjb3VyaWVycyB0ZW1wb3JhcmlseSB0aGluIG5lYXJieSBmb2dcbiAgICAgIGxldCB0aGlubmVkID0gMS4wO1xuICAgICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY291cmllcnMpIHtcbiAgICAgICAgaWYgKGMuZGFzaGluZyAmJiBNYXRoLmh5cG90KGMucG9zLnggLSBmb2cueCwgYy5wb3MueSAtIGZvZy55KSA8IDAuMjUpIHtcbiAgICAgICAgICB0aGlubmVkID0gMC4yODtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgZm9nLnRhcmdldEFscGhhID0gdGFyZ2V0SW50ZW5zaXR5ICogdGhpbm5lZDtcbiAgICAgIGZvZy5hbHBoYSA9IGxlcnAoZm9nLmFscGhhLCBmb2cudGFyZ2V0QWxwaGEsIE1hdGgubWluKDEsIGR0ICogMS41KSk7XG4gICAgfVxuICB9XG5cbiAgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IHBoYXNlID0gUEhBU0VTW3RoaXMucGhhc2VJbmRleF07XG4gICAgY29uc3Qgc3RhbmRpbmdDb3VudCA9IHRoaXMuYmFubmVycy5maWx0ZXIoKGIpID0+ICFiLnJvdXRlZCkubGVuZ3RoO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogc3RhbmRpbmdDb3VudCxcbiAgICAgIHBoYXNlSW5kZXg6IHRoaXMucGhhc2VJbmRleCxcbiAgICAgIHBoYXNlVGl0bGU6IHBoYXNlLnNob3J0VGl0bGUsXG4gICAgICBwaGFzZVByb2dyZXNzOiBNYXRoLm1pbigxLCB0aGlzLnBoYXNlRWxhcHNlZCAvIHBoYXNlLmR1cmF0aW9uKSxcbiAgICAgIHBoYXNlVGltZUxlZnQ6IE1hdGgubWF4KDAsIE1hdGguY2VpbChwaGFzZS5kdXJhdGlvbiAtIHRoaXMucGhhc2VFbGFwc2VkKSksXG4gICAgICBhdmFpbGFibGVDb3VyaWVyczogdGhpcy5nZXRBdmFpbGFibGVDb3VyaWVycygpLFxuICAgICAgbWF4Q291cmllcnM6IHRoaXMubWF4Q291cmllcnMsXG4gICAgICBkYXNoU3RhbWluYTogTWF0aC5yb3VuZCh0aGlzLmRhc2hTdGFtaW5hKSxcbiAgICAgIHNlbGVjdGVkQmFubmVySWQ6IHRoaXMuc2VsZWN0ZWRCYW5uZXJJZCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICB2aWN0b3J5OiB0aGlzLnZpY3RvcnksXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgYWN0aXZlQnJpZWZpbmc6IHRoaXMuYWN0aXZlQnJpZWZpbmcsXG4gICAgICBhY3RpdmVXaW5kb3c6IHRoaXMuYWN0aXZlV2luZG93ID8geyAuLi50aGlzLmFjdGl2ZVdpbmRvdyB9IDogbnVsbCxcbiAgICAgIG9yZGVyc0RlbGl2ZXJlZDogdGhpcy5vcmRlcnNEZWxpdmVyZWQsXG4gICAgICBkYXNoZXNVc2VkOiB0aGlzLmRhc2hlc1VzZWQsXG4gICAgICB3aW5kb3dzSGl0OiB0aGlzLndpbmRvd3NIaXQsXG4gICAgICBoaWdoU2NvcmU6IHRoaXMuaGlnaFNjb3JlLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHNlbGVjdGVkQmFubmVySWQ6IHRoaXMuc2VsZWN0ZWRCYW5uZXJJZCxcbiAgICAgICAgYXZhaWxhYmxlQ291cmllcnM6IHRoaXMuZ2V0QXZhaWxhYmxlQ291cmllcnMoKSxcbiAgICAgICAgZGFzaFN0YW1pbmE6IE1hdGgucm91bmQodGhpcy5kYXNoU3RhbWluYSksXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBURVJSQUlOX0xBQkVMUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IFRhY3RpY2FsQXVkaW8gfSBmcm9tICcuLi9zeXN0ZW1zL2F1ZGlvTWFuYWdlcic7XG5pbXBvcnQgeyBUYWN0aWNhbFNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQnJpZWZpbmdUb3BpYywgT3JkZXJUeXBlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBUYWN0aWNhbFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IFRhY3RpY2FsQXVkaW87XG4gIHByaXZhdGUgaXNDb2Fyc2VQb2ludGVyID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzID8/IGZhbHNlO1xuXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgYm90dG9tSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1odWQnKSE7XG4gIHByaXZhdGUgYWxlcnRCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxlcnQtYmFubmVyJykhO1xuICBwcml2YXRlIGFsZXJ0QmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxlcnQtYmFkZ2UnKSE7XG4gIHByaXZhdGUgYWxlcnRUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LXRleHQnKSE7XG4gIHByaXZhdGUgYnRuU2tpcFR1dG9yaWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1za2lwLXR1dG9yaWFsJykhO1xuXG4gIHByaXZhdGUgcGhhc2VOYW1lRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBoYXNlLW5hbWUnKSE7XG4gIHByaXZhdGUgcGhhc2VUaW1lckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1waGFzZS10aW1lcicpITtcbiAgcHJpdmF0ZSBwaGFzZUZpbGxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGhhc2UtZmlsbCcpITtcbiAgcHJpdmF0ZSBjb3VyaWVyc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jb3VyaWVycycpITtcbiAgcHJpdmF0ZSBzY29yZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zY29yZScpITtcblxuICBwcml2YXRlIHNlbE5hbWVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtYmFubmVyLW5hbWUnKSE7XG4gIHByaXZhdGUgc2VsTWV0YUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1iYW5uZXItbWV0YScpITtcbiAgcHJpdmF0ZSBvcmRlckJ0bnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcub3JkZXItYnRuJykpO1xuICBwcml2YXRlIGRhc2hCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLWRhc2gnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBkYXNoU3ViTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFzaC1zdWItbGFiZWwnKSE7XG4gIHByaXZhdGUgZGFzaE1ldGVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYXNoLW1ldGVyLWZpbGwnKSE7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB0aXRsZUJlc3RTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1iZXN0LXNjb3JlJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1iYXR0bGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGJyaWVmaW5nT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicmllZmluZy1vdmVybGF5JykhO1xuICBwcml2YXRlIGJyaWVmaW5nRXllYnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicmllZmluZy1leWVicm93JykhO1xuICBwcml2YXRlIGJyaWVmaW5nVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWZpbmctdGl0bGUnKSE7XG4gIHByaXZhdGUgYnJpZWZpbmdCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JyaWVmaW5nLWJvZHknKSE7XG4gIHByaXZhdGUgYnJpZWZpbmdUaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWZpbmctdGlwJykhO1xuICBwcml2YXRlIGJyaWVmaW5nUmVhbFdvcmxkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JyaWVmaW5nLXJlYWx3b3JsZCcpITtcbiAgcHJpdmF0ZSBidG5CcmllZmluZ0NvbnRpbnVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1icmllZmluZy1jb250aW51ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZ2xvc3NhcnlPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnlDbG9zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnYW1lb3Zlck92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBhYXJFeWVicm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fhci1leWVicm93JykhO1xuICBwcml2YXRlIGFhclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fhci10aXRsZScpITtcbiAgcHJpdmF0ZSBhYXJTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fhci1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGFhclNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fhci1zY29yZScpITtcbiAgcHJpdmF0ZSBhYXJHcmFkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhYXItZ3JhZGUnKSE7XG4gIHByaXZhdGUgYWFyT3JkZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fhci1vcmRlcnMnKSE7XG4gIHByaXZhdGUgYWFyV2luZG93cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhYXItd2luZG93cycpITtcbiAgcHJpdmF0ZSBhYXJUYWtlYXdheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhYXItdGFrZWF3YXknKSE7XG4gIHByaXZhdGUgYnRuUGxheUFnYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnbG9zc2FyeU9wZW4gPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihzaW06IFRhY3RpY2FsU2ltdWxhdGlvbiwgYXVkaW86IFRhY3RpY2FsQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRBY3Rpb24gPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlIb3JuKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0JhdHRsZSgpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfTtcblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEFjdGlvbik7XG4gICAgdGhpcy5idG5QbGF5QWdhaW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEFjdGlvbik7XG5cbiAgICB0aGlzLmJ0bkJyaWVmaW5nQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5kaXNtaXNzQnJpZWZpbmcoKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Ta2lwVHV0b3JpYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5Q2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5jbG9zZUdsb3NzYXJ5KCk7XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLm9yZGVyQnRucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIGNvbnN0IG9yZGVyID0gYnRuLmRhdGFzZXQub3JkZXIgYXMgT3JkZXJUeXBlO1xuICAgICAgICBpZiAodGhpcy5zaW0uc2VsZWN0ZWRCYW5uZXJJZCAmJiBvcmRlcikge1xuICAgICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoT3JkZXIodGhpcy5zaW0uc2VsZWN0ZWRCYW5uZXJJZCwgb3JkZXIpO1xuICAgICAgICAgIHRoaXMuc3luYygpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmRhc2hCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50cmlnZ2VyU3BlZWREYXNoKCk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc3RhcnRBY3Rpb24oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2ltLmFjdGl2ZUJyaWVmaW5nICYmIChlLmNvZGUgPT09ICdFbnRlcicgfHwgZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VzY2FwZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uZGlzbWlzc0JyaWVmaW5nKCk7XG4gICAgICAgIHRoaXMuc3luYygpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5nbG9zc2FyeU9wZW4gJiYgZS5jb2RlID09PSAnRXNjYXBlJykge1xuICAgICAgICB0aGlzLmNsb3NlR2xvc3NhcnkoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLnBhdXNlZCkgcmV0dXJuO1xuXG4gICAgICBpZiAoZS5rZXkgPj0gJzEnICYmIGUua2V5IDw9ICc1Jykge1xuICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIoZS5rZXkpIC0gMTtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLmJhbm5lcnNbaWR4XTtcbiAgICAgICAgaWYgKGIpIHtcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RCYW5uZXIoYi5pZCk7XG4gICAgICAgICAgdGhpcy5zeW5jKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5UScgJiYgdGhpcy5zaW0uc2VsZWN0ZWRCYW5uZXJJZCkge1xuICAgICAgICB0aGlzLnNpbS5kaXNwYXRjaE9yZGVyKHRoaXMuc2ltLnNlbGVjdGVkQmFubmVySWQsICdBRFZBTkNFJyk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0tleVcnICYmIHRoaXMuc2ltLnNlbGVjdGVkQmFubmVySWQpIHtcbiAgICAgICAgdGhpcy5zaW0uZGlzcGF0Y2hPcmRlcih0aGlzLnNpbS5zZWxlY3RlZEJhbm5lcklkLCAnSE9MRCcpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlFJyAmJiB0aGlzLnNpbS5zZWxlY3RlZEJhbm5lcklkKSB7XG4gICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoT3JkZXIodGhpcy5zaW0uc2VsZWN0ZWRCYW5uZXJJZCwgJ0ZFSU5UJyk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0tleVInICYmIHRoaXMuc2ltLnNlbGVjdGVkQmFubmVySWQpIHtcbiAgICAgICAgdGhpcy5zaW0uZGlzcGF0Y2hPcmRlcih0aGlzLnNpbS5zZWxlY3RlZEJhbm5lcklkLCAnUkFMTFknKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0udHJpZ2dlclNwZWVkRGFzaCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG4gIH1cblxuICBzaG93QnJpZWZpbmcodG9waWM6IEJyaWVmaW5nVG9waWMpOiB2b2lkIHtcbiAgICB0aGlzLmJyaWVmaW5nRXllYnJvdy50ZXh0Q29udGVudCA9IHRvcGljLmV5ZWJyb3c7XG4gICAgdGhpcy5icmllZmluZ1RpdGxlLnRleHRDb250ZW50ID0gdG9waWMudGl0bGU7XG4gICAgdGhpcy5icmllZmluZ0JvZHkudGV4dENvbnRlbnQgPSB0b3BpYy5ib2R5O1xuICAgIHRoaXMuYnJpZWZpbmdUaXAudGV4dENvbnRlbnQgPSB0b3BpYy50aXA7XG4gICAgdGhpcy5icmllZmluZ1JlYWxXb3JsZC50ZXh0Q29udGVudCA9IHRvcGljLnJlYWxXb3JsZDtcbiAgICB0aGlzLmJyaWVmaW5nT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbkdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnNpbS5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IGxpc3QgPSB0aGlzLnNpbS51bmxvY2tlZEJyaWVmaW5ncztcbiAgICBpZiAobGlzdC5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9ICc8cCBjbGFzcz1cImJyaWVmaW5nLWJvZHlcIj5GaWVsZCBjb25jZXB0cyB1bmxvY2sgYXV0b21hdGljYWxseSBhcyB5b3UgY29tbWFuZCB0aGUgYmF0dGxlLjwvcD4nO1xuICAgIH0gZWxzZSB7XG4gICAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgbGlzdCkge1xuICAgICAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgZGl2LmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1pdGVtJztcbiAgICAgICAgZGl2LmlubmVySFRNTCA9IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktdGVybVwiPiR7aXRlbS50aXRsZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktZGVmXCI+JHtpdGVtLmJvZHl9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXJ3XCI+UmVhbCBXb3JsZDogJHtpdGVtLnJlYWxXb3JsZH08L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgICAgdGhpcy5nbG9zc2FyeUxpc3QuYXBwZW5kQ2hpbGQoZGl2KTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5nbG9zc2FyeU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmdsb3NzYXJ5T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAoIXRoaXMuc2ltLmFjdGl2ZUJyaWVmaW5nKSB7XG4gICAgICB0aGlzLnNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBzaG93R2FtZU92ZXIodmljdG9yeTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHN0YW5kaW5nID0gc25hcC5saXZlcztcbiAgICBjb25zdCBncmFkZSA9ICF2aWN0b3J5ID8gJ0MnIDogc25hcC5zY29yZSA+PSAxNTAwID8gJ1MnIDogc25hcC5zY29yZSA+PSAxMTAwID8gJ0EnIDogJ0InO1xuXG4gICAgdGhpcy5hYXJFeWVicm93LnRleHRDb250ZW50ID0gdmljdG9yeSA/ICdWaWN0b3J5IGF0IEdydW53YWxkIFx1MjAyMiAxNDEwJyA6ICdDb2FsaXRpb24gTGluZSBCcm9rZW4gXHUyMDIyIDE0MTAnO1xuICAgIHRoaXMuYWFyVGl0bGUudGV4dENvbnRlbnQgPSB2aWN0b3J5ID8gJ0FsbGllZCBDb2FsaXRpb24gVHJpdW1waGFudCEnIDogJ1NpZ25hbCBMaW5lcyBPdmVyd2hlbG1lZCc7XG4gICAgdGhpcy5hYXJTdW1tYXJ5LnRleHRDb250ZW50ID0gdmljdG9yeVxuICAgICAgPyBgWW91IHN5bmNocm9uaXplZCAke3N0YW5kaW5nfSBvZiA1IEFsbGllZCBiYW5uZXJzIHRocm91Z2ggc2hpZnRpbmcgbW9ybmluZyBmb2csIG1hcnNoeSBzdXBwbHkgYm90dGxlbmVja3MsIGFuZCBkZWNpc2l2ZSB0YWN0aWNhbCB3aW5kb3dzIWBcbiAgICAgIDogYFRvbyBtYW55IGJhbm5lcnMgbG9zdCBjb2hlc2lvbiBiZWZvcmUgY291cmllcnMgY291bGQgcmFsbHkgdGhlbS4gV2F0Y2ggdGhlIGdvbGQgU2lnbmFsIGJhcnMgYW5kIHVzZSBTcGVlZCBEYXNoIHdoZW4gbWFyc2ggZmxhbmtzIGZhbGwgYmVoaW5kLmA7XG4gICAgdGhpcy5hYXJTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnNjb3JlKTtcbiAgICB0aGlzLmFhckdyYWRlLnRleHRDb250ZW50ID0gZ3JhZGU7XG4gICAgdGhpcy5hYXJPcmRlcnMudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5vcmRlcnNEZWxpdmVyZWQpO1xuICAgIHRoaXMuYWFyV2luZG93cy50ZXh0Q29udGVudCA9IGAke3NuYXAud2luZG93c0hpdH0vMmA7XG4gICAgdGhpcy5hYXJUYWtlYXdheS50ZXh0Q29udGVudCA9XG4gICAgICAnSGlzdG9yaWNhbCAmIFJlYWwtV29ybGQgVGFrZWF3YXk6IFZpY3RvcnkgYXQgR3J1bndhbGQgcmVsaWVkIG9uIGNvb3JkaW5hdGluZyBtdWx0aW5hdGlvbmFsIHRlYW1zIGFjcm9zcyBzbG93IHRlcnJhaW4gYW5kIGZvZ1x1MjAxNGp1c3QgbGlrZSByZWFsLXdvcmxkIGxvZ2lzdGljcywgZW1lcmdlbmN5IHJlc3BvbnNlLCBhbmQgdGVhbSBsZWFkZXJzaGlwIGRlcGVuZCBvbiB0aW1lbHkgY29tbXVuaWNhdGlvbiBhbmQgd2VsbC10aW1lZCByZXNlcnZlcy4nO1xuXG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBzeW5jKCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgLy8gVGl0bGUgb3ZlcmxheSB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMudGl0bGVCZXN0U2NvcmUudGV4dENvbnRlbnQgPSBzbmFwLmhpZ2hTY29yZSA+IDAgPyBgQmVzdCBDb21tYW5kIFNjb3JlOiAke3NuYXAuaGlnaFNjb3JlfWAgOiAnJztcblxuICAgIC8vIFBsYXlpbmcgSFVEIHZpc2liaWxpdHlcbiAgICBjb25zdCBzaG93SHVkID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc2hvd0h1ZCk7XG4gICAgdGhpcy5ib3R0b21IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNob3dIdWQpO1xuXG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBCcmllZmluZyBtb2RhbCBzeW5jXG4gICAgaWYgKHNuYXAuYWN0aXZlQnJpZWZpbmcgJiYgc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zaG93QnJpZWZpbmcoc25hcC5hY3RpdmVCcmllZmluZyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnJpZWZpbmdPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIE11dGUgbGFiZWxcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnU291bmQnO1xuXG4gICAgaWYgKCFzaG93SHVkKSB7XG4gICAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRvcCBIVUQgdmFsdWVzXG4gICAgdGhpcy5waGFzZU5hbWVFbC50ZXh0Q29udGVudCA9IHNuYXAucGhhc2VUaXRsZTtcbiAgICBjb25zdCBtaW5zID0gTWF0aC5mbG9vcihzbmFwLnBoYXNlVGltZUxlZnQgLyA2MCk7XG4gICAgY29uc3Qgc2VjcyA9IHNuYXAucGhhc2VUaW1lTGVmdCAlIDYwO1xuICAgIHRoaXMucGhhc2VUaW1lckVsLnRleHRDb250ZW50ID0gYCR7bWluc306JHtzZWNzIDwgMTAgPyAnMCcgOiAnJ30ke3NlY3N9YDtcbiAgICB0aGlzLnBoYXNlRmlsbEVsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZChzbmFwLnBoYXNlUHJvZ3Jlc3MgKiAxMDApfSVgO1xuICAgIHRoaXMuY291cmllcnNFbC50ZXh0Q29udGVudCA9IGAke3NuYXAuYXZhaWxhYmxlQ291cmllcnN9LyR7c25hcC5tYXhDb3VyaWVyc31gO1xuICAgIHRoaXMuc2NvcmVFbC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnNjb3JlKTtcblxuICAgIC8vIEFsZXJ0IC8gVHV0b3JpYWwgQmFubmVyXG4gICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd1cmdlbnQnLCAnd2luZG93LWdvbGQnKTtcbiAgICB0aGlzLmJ0blNraXBUdXRvcmlhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcblxuICAgIGlmIChzbmFwLmFjdGl2ZVdpbmRvdyAmJiAhc25hcC5hY3RpdmVXaW5kb3cuY29tcGxldGVkICYmICFzbmFwLmFjdGl2ZVdpbmRvdy5mYWlsZWQpIHtcbiAgICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3dpbmRvdy1nb2xkJyk7XG4gICAgICB0aGlzLmFsZXJ0QmFkZ2UudGV4dENvbnRlbnQgPSBgV0lORE9XICR7TWF0aC5jZWlsKHNuYXAuYWN0aXZlV2luZG93LnRpbWVSZW1haW5pbmcpfXNgO1xuICAgICAgdGhpcy5hbGVydFRleHQudGV4dENvbnRlbnQgPSBzbmFwLmFjdGl2ZVdpbmRvdy50aXRsZTtcbiAgICB9IGVsc2UgaWYgKHNuYXAudHV0b3JpYWxTdGVwIDwgMykge1xuICAgICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYnRuU2tpcFR1dG9yaWFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5hbGVydEJhZGdlLnRleHRDb250ZW50ID0gYEdVSURFICR7c25hcC50dXRvcmlhbFN0ZXAgKyAxfS8zYDtcbiAgICAgIGNvbnN0IGFjdGlvblZlcmIgPSB0aGlzLmlzQ29hcnNlUG9pbnRlciA/ICdUYXAnIDogJ0NsaWNrJztcbiAgICAgIGlmIChzbmFwLnR1dG9yaWFsU3RlcCA9PT0gMCkge1xuICAgICAgICB0aGlzLmFsZXJ0VGV4dC50ZXh0Q29udGVudCA9IGAke2FjdGlvblZlcmJ9IGFueSBBbGxpZWQgQmFubmVyIGJsb2NrIG9uIHRoZSBtYXAgdG8gaW5zcGVjdCBpdHMgU2lnbmFsICYgVGVycmFpbi5gO1xuICAgICAgfSBlbHNlIGlmIChzbmFwLnR1dG9yaWFsU3RlcCA9PT0gMSkge1xuICAgICAgICB0aGlzLmFsZXJ0VGV4dC50ZXh0Q29udGVudCA9IGAke2FjdGlvblZlcmJ9IGFuIE9yZGVyIGJlbG93IChBRFZBTkNFLCBIT0xELCBGRUlOVCwgb3IgUkFMTFkpIHRvIGRpc3BhdGNoIGEgY291cmllciBob3JzZS5gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hbGVydFRleHQudGV4dENvbnRlbnQgPSBgJHthY3Rpb25WZXJifSBTUEVFRCBEQVNIJHt0aGlzLmlzQ29hcnNlUG9pbnRlciA/ICcnIDogJyAob3IgcHJlc3MgU1BBQ0UpJ30gd2hpbGUgeW91ciBjb3VyaWVyIGlzIHJpZGluZyBmb3IgRnVsbCBHYWxsb3AhYDtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbG93QmFubmVyID0gdGhpcy5zaW0uYmFubmVycy5maW5kKChiKSA9PiAhYi5yb3V0ZWQgJiYgKGIuY29tbXMgPCAyNSB8fCBiLmNvaGVzaW9uIDwgMzApKTtcbiAgICAgIGlmIChsb3dCYW5uZXIpIHtcbiAgICAgICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QuYWRkKCd1cmdlbnQnKTtcbiAgICAgICAgdGhpcy5hbGVydEJhZGdlLnRleHRDb250ZW50ID0gJ0FMRVJUJztcbiAgICAgICAgdGhpcy5hbGVydFRleHQudGV4dENvbnRlbnQgPSBgJHtsb3dCYW5uZXIuc2hvcnROYW1lfSBuZWVkcyBhIGNvdXJpZXIhICgke1xuICAgICAgICAgIGxvd0Jhbm5lci5jb21tcyA8IDI1ID8gJ1NpZ25hbCBJc29sYXRlZCcgOiAnTG93IENvaGVzaW9uIFx1MjAxNCBTZW5kIFJBTExZJ1xuICAgICAgICB9KWA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNlbGVjdGVkIEJhbm5lciBEb2NrXG4gICAgY29uc3Qgc2VsZWN0ZWQgPSB0aGlzLnNpbS5iYW5uZXJzLmZpbmQoKGIpID0+IGIuaWQgPT09IHNuYXAuc2VsZWN0ZWRCYW5uZXJJZCk7XG4gICAgY29uc3QgY2FuRGlzcGF0Y2ggPSBCb29sZWFuKHNlbGVjdGVkICYmICFzZWxlY3RlZC5yb3V0ZWQgJiYgc25hcC5hdmFpbGFibGVDb3VyaWVycyA+IDApO1xuICAgIGlmIChzZWxlY3RlZCkge1xuICAgICAgdGhpcy5zZWxOYW1lRWwudGV4dENvbnRlbnQgPSBzZWxlY3RlZC5uYW1lO1xuICAgICAgdGhpcy5zZWxNZXRhRWwudGV4dENvbnRlbnQgPSBzZWxlY3RlZC5yb3V0ZWRcbiAgICAgICAgPyAnUk9VVEVEJ1xuICAgICAgICA6IGBTaWcgJHtNYXRoLnJvdW5kKHNlbGVjdGVkLmNvbW1zKX0lIFx1MjAyMiAke1RFUlJBSU5fTEFCRUxTW3NlbGVjdGVkLnRlcnJhaW5dLnNwbGl0KCcgJylbMF19YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZWxOYW1lRWwudGV4dENvbnRlbnQgPSAnU2VsZWN0IGEgQmFubmVyJztcbiAgICAgIHRoaXMuc2VsTWV0YUVsLnRleHRDb250ZW50ID0gdGhpcy5pc0NvYXJzZVBvaW50ZXIgPyAnVGFwIGFueSBhbGxpZWQgYmxvY2snIDogJ0NsaWNrIGEgYmxvY2sgb3IgcHJlc3MgMS01JztcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLm9yZGVyQnRucykge1xuICAgICAgY29uc3Qgb3JkID0gYnRuLmRhdGFzZXQub3JkZXIgYXMgT3JkZXJUeXBlO1xuICAgICAgYnRuLmRpc2FibGVkID0gIWNhbkRpc3BhdGNoO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZS1vcmRlcicsIEJvb2xlYW4oc2VsZWN0ZWQgJiYgc2VsZWN0ZWQub3JkZXIgPT09IG9yZCAmJiAhc2VsZWN0ZWQucm91dGVkKSk7XG4gICAgICBjb25zdCBpc1JlY29tbWVuZGVkID0gQm9vbGVhbihcbiAgICAgICAgc25hcC5hY3RpdmVXaW5kb3cgJiZcbiAgICAgICAgICBzZWxlY3RlZCAmJlxuICAgICAgICAgIHNuYXAuYWN0aXZlV2luZG93LmJhbm5lcklkID09PSBzZWxlY3RlZC5pZCAmJlxuICAgICAgICAgIHNuYXAuYWN0aXZlV2luZG93LnJlcXVpcmVkT3JkZXIgPT09IG9yZFxuICAgICAgKTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdyZWNvbW1lbmRlZCcsIGlzUmVjb21tZW5kZWQpO1xuICAgIH1cblxuICAgIGNvbnN0IGNhbkRhc2ggPSB0aGlzLnNpbS5jb3VyaWVycy5sZW5ndGggPiAwICYmIHNuYXAuZGFzaFN0YW1pbmEgPj0gMzI7XG4gICAgdGhpcy5kYXNoQnRuLmRpc2FibGVkID0gIWNhbkRhc2g7XG4gICAgdGhpcy5kYXNoTWV0ZXJGaWxsLnN0eWxlLndpZHRoID0gYCR7c25hcC5kYXNoU3RhbWluYX0lYDtcbiAgICB0aGlzLmRhc2hTdWJMYWJlbC50ZXh0Q29udGVudCA9IHRoaXMuaXNDb2Fyc2VQb2ludGVyID8gJ0Z1bGwgR2FsbG9wJyA6ICdTUEFDRSBcdTIwMjIgR2FsbG9wJztcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUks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SztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxVQUFVLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQzdCLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxRQUNULEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxVQUFVLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSztBQUFBLE1BQzVCLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxRQUNULEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxXQUFXO0FBQUEsTUFDWCxjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxVQUFVLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQzdCLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxRQUNULEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FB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QUEsTUFDQSxjQUFjO0FBQ1osWUFBSSxlQUFlO0FBQ25CLGFBQUssS0FBSztBQUFBLE1BQ1o7QUFBQSxNQUNBLGtCQUFrQjtBQUNoQixZQUFJLGdCQUFnQjtBQUNwQixhQUFLLEtBQUs7QUFBQSxNQUNaO0FBQUEsTUFDQSxhQUFhLFVBQWtCO0FBQzdCLFlBQUksYUFBYSxRQUFRO0FBQ3pCLGFBQUssS0FBSztBQUFBLE1BQ1o7QUFBQSxNQUNBLGNBQWMsVUFBa0IsT0FBa0I7QUFDaEQsY0FBTSxLQUFLLElBQUksY0FBYyxVQUFVLEtBQUs7QUFDNUMsYUFBSyxLQUFLO0FBQ1YsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLG1CQUFtQjtBQUNqQixjQUFNLEtBQUssSUFBSSxpQkFBaUI7QUFDaEMsYUFBSyxLQUFLO0FBQ1YsZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
