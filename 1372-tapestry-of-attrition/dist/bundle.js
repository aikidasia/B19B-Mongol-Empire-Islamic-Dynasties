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

  // ../tmp/pf-build-phaser-shim-zloCfK/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-zloCfK/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/campaignData.ts
  var MAP_WIDTH = 2048;
  var MAP_HEIGHT = 1024;
  var MAP_NODES = [
    {
      id: "bourg_ouest",
      name: "Bourg-d'Ouest",
      type: "start",
      x: 210,
      y: 550,
      description: "Western staging town where your baggage wagons and cavalry assemble for the autumn campaign.",
      iconScale: 0.48
    },
    {
      id: "bois_vert",
      name: "Bois-Vert",
      type: "forest",
      x: 430,
      y: 350,
      description: "Sheltered oak woodland rich in dry firewood and tree-line cover against hilltop scouts.",
      harvestBonus: { fodder: 8, provisions: 6, firewood: 26 },
      iconScale: 0.48
    },
    {
      id: "val_dor",
      name: "Val-d'Or",
      type: "valley",
      x: 515,
      y: 625,
      description: "Unplundered riverside wheat valley. Diverting wagons here secures grain and sparks a Forage Sprint!",
      harvestBonus: { fodder: 36, provisions: 28, firewood: 12 },
      iconScale: 0.5
    },
    {
      id: "fort_gris",
      name: "Fort-le-Gris",
      type: "fortress",
      x: 650,
      y: 410,
      description: "Stronghold garrisoned by Constable Thibault de Valois. Surrounding farms are cleared\u2014foraging here is denied.",
      denialRadius: 175,
      iconScale: 0.52
    },
    {
      id: "pont_sud",
      name: "Pont-du-Sud",
      type: "bridge",
      x: 810,
      y: 625,
      description: "Lower stone arch bridge over the river, watched by a nearby ridge beacon.",
      iconScale: 0.44
    },
    {
      id: "bois_nord",
      name: "For\xEAt-du-Nord",
      type: "forest",
      x: 785,
      y: 220,
      description: "High northern timberline bypassing Fort-le-Gris. Longer trek, but abundant firewood and shelter.",
      harvestBonus: { fodder: 10, provisions: 6, firewood: 28 },
      iconScale: 0.48
    },
    {
      id: "val_bles",
      name: "Vaux-des-Bl\xE9s",
      type: "valley",
      x: 1060,
      y: 345,
      description: "Broad golden harvest basin tucked above the central river bend. Rich horse fodder and bread grain.",
      harvestBonus: { fodder: 38, provisions: 30, firewood: 12 },
      iconScale: 0.5
    },
    {
      id: "tour_guet",
      name: "Tour-du-Guet",
      type: "beacon",
      x: 1095,
      y: 685,
      description: "Hilltop stone watchtower overlooking the southern road. Smoke signals here warn of approaching patrols.",
      iconScale: 0.46
    },
    {
      id: "pont_nord",
      name: "Pont-sur-Loir",
      type: "bridge",
      x: 1225,
      y: 455,
      description: "Central stone bridge crossing the swift slate-blue river toward the eastern marches.",
      iconScale: 0.44
    },
    {
      id: "val_haut",
      name: "Mire-Vall\xE9e",
      type: "valley",
      x: 1380,
      y: 205,
      description: "Quiet upland valley untouched by scorched-earth raids. Ideal for a late-season Forage Sprint.",
      harvestBonus: { fodder: 36, provisions: 28, firewood: 14 },
      iconScale: 0.5
    },
    {
      id: "chateau_noir",
      name: "Ch\xE2teau-Noir",
      type: "fortress",
      x: 1365,
      y: 595,
      description: "Constable Thibault's main central bastion. Patrol riders sortie frequently across its crimson denial zone.",
      denialRadius: 230,
      iconScale: 0.54
    },
    {
      id: "bois_est",
      name: "Bois-d'Est",
      type: "forest",
      x: 1625,
      y: 350,
      description: "Dense eastern pine-and-oak grove providing quiet dusk staging before the final push to the coast.",
      harvestBonus: { fodder: 10, provisions: 8, firewood: 26 },
      iconScale: 0.48
    },
    {
      id: "tour_fer",
      name: "Tour-de-Fer",
      type: "fortress",
      x: 1585,
      y: 660,
      description: "Southern coastal guard fortress denying forage along the direct southern road to the harbor.",
      denialRadius: 200,
      iconScale: 0.5
    },
    {
      id: "port_mer",
      name: "Port-de-la-Mer",
      type: "port",
      x: 1840,
      y: 510,
      description: "Fortified coastal extraction port! Reach the harbor with your march column intact to complete the campaign.",
      iconScale: 0.58
    }
  ];
  var ROAD_EDGES = [
    // From Bourg-d'Ouest
    { from: "bourg_ouest", to: "bois_vert", days: 2, condition: "forest" },
    { from: "bourg_ouest", to: "val_dor", days: 2, condition: "valley" },
    { from: "bourg_ouest", to: "fort_gris", days: 2, condition: "cobble" },
    // Western sector
    { from: "bois_vert", to: "bois_nord", days: 2, condition: "forest" },
    { from: "bois_vert", to: "fort_gris", days: 2, condition: "cobble" },
    { from: "val_dor", to: "fort_gris", days: 2, condition: "cobble" },
    { from: "val_dor", to: "pont_sud", days: 2, condition: "bridge" },
    { from: "fort_gris", to: "pont_sud", days: 2, condition: "bridge" },
    { from: "fort_gris", to: "val_bles", days: 2, condition: "valley" },
    // Central sector
    { from: "bois_nord", to: "val_bles", days: 2, condition: "valley" },
    { from: "pont_sud", to: "tour_guet", days: 2, condition: "cobble" },
    { from: "pont_sud", to: "pont_nord", days: 2, condition: "bridge" },
    { from: "val_bles", to: "pont_nord", days: 2, condition: "bridge" },
    { from: "val_bles", to: "val_haut", days: 2, condition: "valley" },
    // Eastern crossings
    { from: "tour_guet", to: "chateau_noir", days: 2, condition: "cobble" },
    { from: "pont_nord", to: "chateau_noir", days: 2, condition: "cobble" },
    { from: "pont_nord", to: "val_haut", days: 2, condition: "valley" },
    { from: "pont_nord", to: "bois_est", days: 2, condition: "forest" },
    { from: "val_haut", to: "bois_est", days: 2, condition: "forest" },
    { from: "chateau_noir", to: "bois_est", days: 2, condition: "forest" },
    { from: "chateau_noir", to: "tour_fer", days: 2, condition: "cobble" },
    // Final approaches to Port-de-la-Mer
    { from: "bois_est", to: "port_mer", days: 2, condition: "cobble" },
    { from: "chateau_noir", to: "port_mer", days: 3, condition: "cobble" },
    { from: "tour_fer", to: "port_mer", days: 2, condition: "cobble" }
  ];
  var SEASONS = [
    {
      name: "Late Summer",
      weatherLabel: "Dry Roads",
      fodderMultiplier: 1,
      firewoodDrain: 4,
      speedMultiplier: 1,
      tintHex: 16775402
    },
    {
      name: "Early Autumn",
      weatherLabel: "Damp Ruts",
      fodderMultiplier: 1.15,
      firewoodDrain: 6,
      speedMultiplier: 0.92,
      tintHex: 16049096
    },
    {
      name: "Late Autumn",
      weatherLabel: "Muddy Tracks",
      fodderMultiplier: 1.28,
      firewoodDrain: 8,
      speedMultiplier: 0.84,
      tintHex: 14470066
    },
    {
      name: "Early Winter",
      weatherLabel: "Frost & Mire",
      fodderMultiplier: 1.4,
      firewoodDrain: 11,
      speedMultiplier: 0.76,
      tintHex: 12963030
    }
  ];
  function getSeasonForDay(day) {
    if (day <= 5) return SEASONS[0];
    if (day <= 10) return SEASONS[1];
    if (day <= 15) return SEASONS[2];
    return SEASONS[3];
  }
  var CONCEPTS = {
    chevauchee: {
      id: "chevauchee",
      title: "What Is a Chevauch\xE9e?",
      term: "Chevauch\xE9e (Long-Distance Raid)",
      plainDefinition: "A chevauch\xE9e (shev-oh-SHAY) was a fast, mounted military expedition across enemy countryside. Because medieval wagons could only carry a few days of grain, the column had to live off local farms as it marched.",
      historicalContext: "In the 1370s, raiding columns crossed hundreds of miles of French roads. Keeping horses fed and soldiers united\u2014called Cohesion\u2014was often harder than fighting a battle.",
      realWorldLink: "Modern long-haul logistics works the same way: a delivery fleet or expedition must budget fuel, food, and rest stops along its route, not just the straight-line distance."
    },
    foraging_radius: {
      id: "foraging_radius",
      title: "Daily Horse-Fodder Radius",
      term: "Foraging Radius",
      plainDefinition: "The golden-green circle around your wagon column shows how far outriders can ride in one day to gather hay, oats, and water for the horses. A cohesive, well-fed column has a wider foraging circle.",
      historicalContext: "Warhorses and draft oxen ate roughly 20 pounds of grain and grass every single day. If Fodder runs empty, wagons slow to a crawl and column Cohesion drops rapidly.",
      realWorldLink: "Think of this like an electric vehicle's charging range or a hiker's daily water reach: your operating radius shrinks whenever resources run low."
    },
    fabian_defense: {
      id: "fabian_defense",
      title: "Fabian Defense & Denial Zones",
      term: "Fabian Defense (Scorched-Earth Denial)",
      plainDefinition: "Instead of risking a huge open battle, Constable Thibault de Valois locks grain inside walled towns and clears nearby fields. Those red rings are Denial Zones: inside them, your foraging yields almost nothing and patrols harass your wagons.",
      historicalContext: "Named after an ancient Roman strategy of wearing down an invader through patience and supply denial, this approach turned distance and hunger into France's strongest weapons in the 1370s.",
      realWorldLink: "In project planning and risk management, avoiding high-friction bottlenecks\u2014even if a detour looks longer on paper\u2014often saves more time and resources than pushing straight through."
    },
    valley_forage: {
      id: "valley_forage",
      title: "Valley Detour & Forage Sprint",
      term: "Forage Sprint",
      plainDefinition: "When main roads are denied or fodder dips low, diverting into an unplundered golden valley lets your wagons load fresh hay and bread. Well-fed horses then surge ahead with a temporary Forage Sprint (+45% march speed for 2 legs)!",
      historicalContext: "Quartermasters constantly weighed whether a 1-day detour into a fertile river valley would pay for itself in faster marching over the next week.",
      realWorldLink: "This mirrors supply-chain hub stops: taking a short detour to a well-stocked warehouse or refueling depot can make the rest of your journey faster and safer."
    },
    beacon_halt: {
      id: "beacon_halt",
      title: "Beacon Smoke & Defensive Halt",
      term: "Defensive Halt (Tree-Line Concealment)",
      plainDefinition: "Hilltop watchtowers light signal braziers when enemy patrols ride out. Ordering a Defensive Halt pulls your wagons under nearby tree lines and lights small, sheltered campfires\u2014keeping morale warm and steady while patrols pass by!",
      historicalContext: "Early warning from scouts and hilltop smoke gave disciplined columns precious minutes to conceal baggage trains instead of losing wagons in a chaotic ambush.",
      realWorldLink: "Early-warning alerts\u2014like storm radar or traffic advisories\u2014let teams pause safely and shelter equipment rather than taking avoidable damage."
    },
    cold_provisions: {
      id: "cold_provisions",
      title: "Cold Provisions & Dusk March",
      term: "Cold Camp & Dusk March",
      plainDefinition: "When Firewood runs low (or when smoke would give away your camp), soldiers eat cold rations silently with zero firewood spent, then pack wagons quietly to slip along the road at dusk with far lower ambush risk!",
      historicalContext: "Smoke rising above treetops could be seen miles away by fortress lookouts. Cold camps traded a little comfort (Cohesion) for total stealth and fuel conservation.",
      realWorldLink: "Resource conservation under constraints: when fuel or power is scarce, switching to a low-energy mode lets you reach your destination safely."
    },
    seasonal_attrition: {
      id: "seasonal_attrition",
      title: "Seasonal Roads & Attrition",
      term: "Attrition",
      plainDefinition: "Attrition is the gradual wearing down of a group through mud, cold weather, hunger, and exhaustion rather than direct combat. As Summer turns to Autumn and Winter, roads grow muddier and campfires burn more firewood.",
      historicalContext: "In 1370s campaigns, autumn rains turned dirt roads into axle-deep mud, forcing commanders to finish their march before winter frost set in.",
      realWorldLink: "Seasonal planning matters in real life too\u2014from winter road maintenance and shipping schedules to packing for changing mountain weather."
    }
  };
  var TUTORIAL_STEPS = [
    {
      step: 1,
      title: "Your Mission: Reach Port-de-la-Mer",
      body: "You are the Campaign Quartermaster in 1372 France. Guide your supply column from Bourg-d'Ouest (left) to Port-de-la-Mer (far right) before Cohesion collapses or supplies run dry.",
      nextLabel: "Next: Supply Bars"
    },
    {
      step: 2,
      title: "Watch Your 4 Supply Bars",
      body: "Track Fodder (feeds horses), Provisions (feeds troops), Firewood (warms camps), and Cohesion (morale & unity). Keep Fodder and Provisions above zero so your column stays fast and united.",
      nextLabel: "Next: Rings & Zones"
    },
    {
      step: 3,
      title: "Foraging Ring vs. Red Denial Zones",
      body: "The golden circle around your wagons is your daily Horse-Fodder Radius. Red rings around Constable Thibault's fortresses are Fabian Denial Zones\u2014crops are cleared there and patrols roam!",
      nextLabel: "Next: Plan Your Route"
    },
    {
      step: 4,
      title: "Tap a Highlighted Town or Valley!",
      body: "Tap any glowing connected location\u2014like golden Val-d'Or or sheltered Bois-Vert\u2014to compare travel days, supply cost, and risk. Ready to chart your first march?",
      nextLabel: "Start Marching!"
    }
  ];

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    mapBg;
    roadGraphics;
    zoneGraphics;
    forageGraphics;
    duskOverlay;
    nodeVisuals = /* @__PURE__ */ new Map();
    columnContainer;
    columnSprite;
    columnShadow;
    campfireGlow;
    patrolSprite;
    smokePuffs = [];
    smokeTimer = 0;
    animTime = 0;
    // Camera pan/drag state
    isDragging = false;
    dragMoved = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    userZoomOffset = 0;
    onResizeBound;
    onStateChangedBound;
    onFloatTextBound;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("tapestry_map", "assets/backgrounds/tapestry_map.png");
      this.load.image("wagon_column", "assets/sprites/wagon_column.png");
      this.load.image("fortified_town", "assets/sprites/fortified_town.png");
      this.load.image("valley_farm", "assets/sprites/valley_farm.png");
      this.load.image("beacon_tower", "assets/sprites/beacon_tower.png");
      this.load.image("forest_camp", "assets/sprites/forest_camp.png");
      this.load.image("patrol_riders", "assets/sprites/patrol_riders.png");
      this.load.image("destination_port", "assets/sprites/destination_port.png");
    }
    create() {
      this.nodeVisuals.clear();
      this.smokePuffs = [];
      this.smokeTimer = 0;
      this.animTime = 0;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.userZoomOffset = 0;
      this.mapBg = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, "tapestry_map");
      this.mapBg.setDepth(0);
      this.zoneGraphics = this.add.graphics().setDepth(2);
      this.roadGraphics = this.add.graphics().setDepth(4);
      this.forageGraphics = this.add.graphics().setDepth(6);
      for (const node of MAP_NODES) {
        this.createNodeVisual(node);
      }
      this.patrolSprite = this.add.image(0, 0, "patrol_riders");
      this.patrolSprite.setScale(0.36).setDepth(14).setVisible(false);
      this.columnContainer = this.add.container(this.sim.column.x, this.sim.column.y).setDepth(16);
      this.columnShadow = this.add.ellipse(0, 22, 66, 22, 2496522, 0.34);
      this.campfireGlow = this.add.circle(-14, 16, 28, 16751150, 0.45).setVisible(false);
      this.columnSprite = this.add.image(0, -4, "wagon_column").setScale(0.42);
      this.columnContainer.add([this.columnShadow, this.campfireGlow, this.columnSprite]);
      this.duskOverlay = this.add.rectangle(MAP_WIDTH / 2, MAP_HEIGHT / 2, MAP_WIDTH + 400, MAP_HEIGHT + 400, 1450560, 0).setDepth(20);
      this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
      this.cameras.main.setBackgroundColor("#241a11");
      this.setupCameraInput();
      this.updateCameraLayout();
      this.centerCameraOnColumn(true);
      this.onResizeBound = () => this.updateCameraLayout();
      this.scale.on("resize", this.onResizeBound);
      this.onStateChangedBound = () => this.redrawStaticOverlays();
      this.sim.on("stateChanged", this.onStateChangedBound);
      this.onFloatTextBound = (x, y, text, color) => this.spawnFloatingText(x, y, text, color);
      this.sim.on("floatText", this.onFloatTextBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.onStateChangedBound) this.sim.off("stateChanged", this.onStateChangedBound);
        if (this.onFloatTextBound) this.sim.off("floatText", this.onFloatTextBound);
      });
      this.redrawStaticOverlays();
    }
    createNodeVisual(node) {
      const texKey = this.textureKeyForNode(node);
      const scale = node.iconScale ?? 0.48;
      const ring = this.add.circle(node.x, node.y + 8, 42, 15188072, 0).setDepth(8);
      ring.setStrokeStyle(3, 13145652, 0.8);
      const sprite = this.add.image(node.x, node.y, texKey).setScale(scale).setDepth(10);
      sprite.setInteractive({ useHandCursor: true });
      sprite.on("pointerup", () => {
        if (this.dragMoved) return;
        this.sim.selectNode(node.id);
      });
      const labelText = this.add.text(node.x, node.y + 48, node.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#2c1c0f"
      }).setOrigin(0.5, 0.5).setDepth(12);
      const padX = 12;
      const labelBg = this.add.rectangle(node.x, node.y + 48, labelText.width + padX * 2, 26, 16049863, 0.92).setStrokeStyle(1.5, 8018224, 0.95).setDepth(11);
      let harvestBadge;
      if (node.type === "valley") {
        harvestBadge = this.add.text(node.x, node.y - 46, "\u2605 Harvest", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#3a2204",
          backgroundColor: "#ebd07c",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0.5).setDepth(13);
      } else if (node.type === "port") {
        harvestBadge = this.add.text(node.x, node.y - 54, "\u2691 GOAL PORT", {
          fontFamily: "MedievalSharp, Georgia, serif",
          fontSize: "16px",
          color: "#fff6de",
          backgroundColor: "#8f2424",
          padding: { x: 8, y: 3 }
        }).setOrigin(0.5, 0.5).setDepth(13);
      }
      this.nodeVisuals.set(node.id, { node, sprite, ring, labelBg, labelText, harvestBadge });
    }
    textureKeyForNode(node) {
      switch (node.type) {
        case "fortress":
          return "fortified_town";
        case "valley":
          return "valley_farm";
        case "forest":
          return "forest_camp";
        case "beacon":
        case "bridge":
          return "beacon_tower";
        case "port":
          return "destination_port";
        case "start":
        default:
          return "fortified_town";
      }
    }
    setupCameraInput() {
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = this.cameras.main.scrollX;
        this.camStartY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          const zoom = this.cameras.main.zoom;
          this.cameras.main.scrollX = this.camStartX - dx / zoom;
          this.cameras.main.scrollY = this.camStartY - dy / zoom;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.input.on(
        "wheel",
        (_pointer, _gos, _dx, deltaY) => {
          const step = deltaY > 0 ? -0.08 : 0.08;
          this.userZoomOffset = import_phaser.default.Math.Clamp(this.userZoomOffset + step, -0.15, 0.45);
          this.updateCameraLayout();
        }
      );
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const fitX = vw / MAP_WIDTH;
      const fitY = vh / MAP_HEIGHT;
      const baseZoom = vw < 640 ? Math.max(fitY, 0.82) : Math.max(fitX, fitY * 0.88);
      cam.setZoom(import_phaser.default.Math.Clamp(baseZoom + this.userZoomOffset, 0.45, 1.35));
    }
    centerCameraOnColumn(instant = false) {
      const cam = this.cameras.main;
      if (!cam) return;
      if (instant) {
        cam.centerOn(this.sim.column.x + 180, this.sim.column.y);
      } else {
        cam.pan(this.sim.column.x + 110, this.sim.column.y, 420, "Sine.easeInOut");
      }
    }
    redrawStaticOverlays() {
      if (!this.zoneGraphics || !this.roadGraphics) return;
      this.zoneGraphics.clear();
      for (const node of MAP_NODES) {
        if (node.type === "fortress" && node.denialRadius) {
          const r = node.denialRadius;
          this.zoneGraphics.fillStyle(11019814, 0.14);
          this.zoneGraphics.fillCircle(node.x, node.y, r);
          this.zoneGraphics.lineStyle(3, 11019814, 0.62);
          this.zoneGraphics.strokeCircle(node.x, node.y, r);
          this.zoneGraphics.lineStyle(1.5, 14190646, 0.45);
          this.zoneGraphics.strokeCircle(node.x, node.y, r - 10);
        }
      }
      this.roadGraphics.clear();
      const currentId = this.sim.column.currentNodeId;
      const reachableIds = new Set(this.sim.getNeighbors(currentId).map((n) => n.node.id));
      const selectedId = this.sim.selectedNodeId;
      const targetId = this.sim.column.targetNodeId;
      for (const edge of ROAD_EDGES) {
        const a = this.sim.getNode(edge.from);
        const b = this.sim.getNode(edge.to);
        const isActivePath = edge.from === currentId && (edge.to === selectedId || edge.to === targetId) || edge.to === currentId && (edge.from === selectedId || edge.from === targetId);
        const isReachable = this.sim.column.mode === "idle" && (edge.from === currentId && reachableIds.has(edge.to) || edge.to === currentId && reachableIds.has(edge.from));
        const crossesDenial = this.sim.edgeCrossesDenialZone(a, b);
        if (isActivePath) {
          this.roadGraphics.lineStyle(7, crossesDenial ? 12858669 : 14459954, 0.92);
          this.roadGraphics.beginPath();
          this.roadGraphics.moveTo(a.x, a.y);
          this.roadGraphics.lineTo(b.x, b.y);
          this.roadGraphics.strokePath();
        } else if (isReachable) {
          this.roadGraphics.lineStyle(5, crossesDenial ? 11943220 : 6061120, 0.78);
          this.drawDashedLine(this.roadGraphics, a.x, a.y, b.x, b.y, 14, 8);
        } else {
          this.roadGraphics.lineStyle(3.5, 5915176, 0.45);
          this.drawDashedLine(this.roadGraphics, a.x, a.y, b.x, b.y, 10, 8);
        }
      }
      for (const [id, vis] of this.nodeVisuals.entries()) {
        const isCurrent = id === currentId;
        const isReachable = this.sim.column.mode === "idle" && reachableIds.has(id);
        const isSelected = id === selectedId;
        if (isSelected) {
          vis.ring.setFillStyle(15252562, 0.34);
          vis.ring.setStrokeStyle(4, 9380900, 1);
          vis.ring.setVisible(true);
        } else if (isReachable) {
          const isDanger = vis.node.type === "fortress";
          vis.ring.setFillStyle(isDanger ? 12729394 : 14460987, 0.2);
          vis.ring.setStrokeStyle(3, isDanger ? 10232354 : 13145652, 0.9);
          vis.ring.setVisible(true);
        } else if (isCurrent) {
          vis.ring.setFillStyle(5209413, 0.18);
          vis.ring.setStrokeStyle(2.5, 3893557, 0.85);
          vis.ring.setVisible(true);
        } else {
          vis.ring.setVisible(false);
        }
        if (vis.harvestBadge && vis.node.type === "valley") {
          const harvested = this.sim.harvestedNodes.has(id);
          vis.harvestBadge.setVisible(!harvested);
        }
      }
      const season = this.sim.getSeason();
      this.mapBg.setTint(season.tintHex);
    }
    drawDashedLine(g, x1, y1, x2, y2, dashLen, gapLen) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const steps = Math.floor(dist / (dashLen + gapLen));
      const dx = (x2 - x1) / dist;
      const dy = (y2 - y1) / dist;
      g.beginPath();
      for (let i = 0; i <= steps; i++) {
        const start = i * (dashLen + gapLen);
        const end = Math.min(start + dashLen, dist);
        g.moveTo(x1 + dx * start, y1 + dy * start);
        g.lineTo(x1 + dx * end, y1 + dy * end);
      }
      g.strokePath();
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.animTime += dt;
      this.sim.tick(dt);
      const col = this.sim.column;
      const isMoving = col.mode === "marching" || col.mode === "dusk_march";
      const bobY = isMoving ? Math.sin(this.animTime * (col.forageSprintLegs > 0 ? 15 : 10)) * 3.5 : 0;
      this.columnContainer.setPosition(col.x, col.y + bobY);
      this.columnSprite.setFlipX(!col.facingRight);
      if (col.mode === "defensive_halt") {
        this.campfireGlow.setVisible(true);
        this.campfireGlow.setScale(0.92 + Math.sin(this.animTime * 12) * 0.14);
        this.columnSprite.setAlpha(0.84);
      } else {
        this.campfireGlow.setVisible(false);
        this.columnSprite.setAlpha(col.duskActive ? 0.78 : 1);
      }
      const targetDuskAlpha = col.duskActive ? 0.34 : 0;
      const curAlpha = this.duskOverlay.fillAlpha;
      this.duskOverlay.setFillStyle(1450560, curAlpha + (targetDuskAlpha - curAlpha) * Math.min(1, dt * 4));
      this.drawForagingRadius();
      this.updatePatrolAndSmoke(dt);
      if (isMoving && !this.isDragging) {
        const cam = this.cameras.main;
        const targetScrollX = col.x - cam.width / (2 * cam.zoom);
        const targetScrollY = col.y - cam.height / (2 * cam.zoom);
        cam.scrollX += (targetScrollX - cam.scrollX) * Math.min(1, dt * 1.8);
        cam.scrollY += (targetScrollY - cam.scrollY) * Math.min(1, dt * 1.8);
      }
    }
    drawForagingRadius() {
      this.forageGraphics.clear();
      const col = this.sim.column;
      const pulse = Math.sin(this.animTime * 2.5) * 3;
      const r = col.foragingRadiusPx + pulse;
      let fillColor = 6067273;
      let strokeColor = 14067256;
      let fillAlpha = 0.13;
      if (col.duskActive) {
        fillColor = 4548259;
        strokeColor = 9417963;
        fillAlpha = 0.16;
      } else if (col.inDenialZone) {
        fillColor = 13195819;
        strokeColor = 13185576;
        fillAlpha = 0.14;
      } else if (col.forageSprintLegs > 0) {
        fillColor = 15053370;
        strokeColor = 16773288;
        fillAlpha = 0.18;
      }
      this.forageGraphics.fillStyle(fillColor, fillAlpha);
      this.forageGraphics.fillCircle(col.x, col.y, r);
      this.forageGraphics.lineStyle(3, strokeColor, 0.82);
      this.forageGraphics.strokeCircle(col.x, col.y, r);
    }
    updatePatrolAndSmoke(dt) {
      const patrol = this.sim.patrol;
      if (patrol.active) {
        const fort = this.sim.getNode(patrol.sourceFortId);
        const t = 1 - Math.max(0, patrol.etaSeconds / patrol.maxEtaSeconds);
        const px = fort.x + (this.sim.column.x - fort.x) * t;
        const py = fort.y + (this.sim.column.y - fort.y) * t;
        this.patrolSprite.setVisible(true);
        this.patrolSprite.setPosition(px, py + Math.sin(this.animTime * 14) * 2.5);
        this.patrolSprite.setFlipX(this.sim.column.x > fort.x);
        this.smokeTimer += dt;
        if (this.smokeTimer >= 0.18) {
          this.smokeTimer = 0;
          const beacon = this.sim.getNode(patrol.beaconNodeId);
          const puff = this.add.circle(beacon.x + import_phaser.default.Math.Between(-8, 8), beacon.y - 38, import_phaser.default.Math.Between(9, 15), 4932153, 0.72).setDepth(18);
          this.smokePuffs.push({
            circle: puff,
            vx: import_phaser.default.Math.FloatBetween(12, 24),
            vy: import_phaser.default.Math.FloatBetween(-36, -24),
            life: 0,
            maxLife: 1.9
          });
        }
      } else {
        this.patrolSprite.setVisible(false);
      }
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const p = this.smokePuffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.circle.destroy();
          this.smokePuffs.splice(i, 1);
        } else {
          p.circle.x += p.vx * dt;
          p.circle.y += p.vy * dt;
          const ratio = p.life / p.maxLife;
          p.circle.setScale(1 + ratio * 1.4);
          p.circle.setAlpha((1 - ratio) * 0.72);
        }
      }
    }
    spawnFloatingText(x, y, text, color) {
      const label = this.add.text(x, y, text, {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "20px",
        color,
        stroke: "#241406",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(24);
      this.tweens.add({
        targets: label,
        y: y - 48,
        alpha: 0,
        duration: 1500,
        ease: "Cubic.easeOut",
        onComplete: () => label.destroy()
      });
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
  var AUDIO_TRACKS = {
    bgm: "assets/audio/medieval_bgm.mp3",
    click: "assets/audio/sfx_click.wav",
    march: "assets/audio/sfx_march.wav",
    forage: "assets/audio/sfx_forage.wav",
    beacon: "assets/audio/sfx_beacon.wav",
    campfire: "assets/audio/sfx_campfire.wav",
    dusk: "assets/audio/sfx_dusk.wav",
    alert: "assets/audio/sfx_alert.wav",
    victory: "assets/audio/sfx_victory.wav",
    defeat: "assets/audio/sfx_defeat.wav"
  };
  var CampaignAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "tapestry_attrition_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load(AUDIO_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, volume = 0.7) {
      this.manager.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/simulation.ts
  var SECONDS_PER_TRAVEL_DAY = 1.65;
  var CampaignSimulation = class extends eventemitter3_default {
    screen = "title";
    paused = false;
    modalPaused = false;
    day = 1;
    dayFraction = 0;
    column;
    patrol;
    selectedNodeId = null;
    harvestedNodes = /* @__PURE__ */ new Set();
    visitedNodes = /* @__PURE__ */ new Set();
    unlockedConcepts = /* @__PURE__ */ new Set();
    pendingConceptQueue = [];
    activeConcept = null;
    stats;
    starvDays = 0;
    lastSeasonName = "";
    patrolCooldown = 0;
    activeEdge = null;
    nodeMap = /* @__PURE__ */ new Map();
    constructor() {
      super();
      for (const node of MAP_NODES) {
        this.nodeMap.set(node.id, node);
      }
      this.column = this.createInitialColumn();
      this.patrol = this.createEmptyPatrol();
      this.stats = this.createInitialStats();
    }
    createInitialColumn() {
      const start = this.getNode("bourg_ouest");
      return {
        currentNodeId: start.id,
        targetNodeId: null,
        progress: 0,
        x: start.x,
        y: start.y,
        facingRight: true,
        mode: "idle",
        fodder: 86,
        provisions: 86,
        firewood: 68,
        cohesion: 92,
        foragingRadiusPx: 168,
        inDenialZone: false,
        forageSprintLegs: 0,
        haltTimer: 0,
        duskActive: false
      };
    }
    createEmptyPatrol() {
      return {
        active: false,
        beaconNodeId: "tour_guet",
        sourceFortId: "fort_gris",
        etaSeconds: 0,
        maxEtaSeconds: 6.5,
        resolved: false
      };
    }
    createInitialStats() {
      return {
        daysElapsed: 1,
        nodesVisited: 1,
        valleysHarvested: 0,
        forageSprintsTriggered: 0,
        defensiveHaltsUsed: 0,
        duskMarchesUsed: 0,
        patrolsEvaded: 0,
        ambushesSuffered: 0,
        score: 0,
        grade: "B",
        victory: false,
        endReason: ""
      };
    }
    getNode(id) {
      const n = this.nodeMap.get(id);
      if (!n) throw new Error(`Unknown node ${id}`);
      return n;
    }
    getSeason() {
      return getSeasonForDay(this.day);
    }
    getNeighbors(nodeId) {
      const results = [];
      for (const edge of ROAD_EDGES) {
        if (edge.from === nodeId) {
          results.push({ node: this.getNode(edge.to), edge });
        } else if (edge.to === nodeId) {
          results.push({ node: this.getNode(edge.from), edge });
        }
      }
      return results;
    }
    findEdge(a, b) {
      for (const edge of ROAD_EDGES) {
        if (edge.from === a && edge.to === b || edge.from === b && edge.to === a) {
          return edge;
        }
      }
      return null;
    }
    startNewCampaign() {
      this.screen = "playing";
      this.paused = false;
      this.modalPaused = false;
      this.day = 1;
      this.dayFraction = 0;
      this.starvDays = 0;
      this.patrolCooldown = 1.5;
      this.activeEdge = null;
      this.selectedNodeId = null;
      this.harvestedNodes.clear();
      this.visitedNodes.clear();
      this.visitedNodes.add("bourg_ouest");
      this.pendingConceptQueue = [];
      this.activeConcept = null;
      this.column = this.createInitialColumn();
      this.patrol = this.createEmptyPatrol();
      this.stats = this.createInitialStats();
      this.lastSeasonName = this.getSeason().name;
      this.updateForagingRadiusAndDenial();
      this.unlockedConcepts.add("chevauchee");
      this.unlockedConcepts.add("foraging_radius");
      this.emit("stateChanged");
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged");
    }
    setModalPaused(p) {
      this.modalPaused = p;
      this.emit("stateChanged");
    }
    triggerConcept(id) {
      if (this.unlockedConcepts.has(id)) return;
      this.unlockedConcepts.add(id);
      if (this.activeConcept === null) {
        this.activeConcept = id;
        this.modalPaused = true;
        this.emit("conceptUnlocked", id);
      } else {
        this.pendingConceptQueue.push(id);
      }
    }
    dismissConcept() {
      this.activeConcept = null;
      if (this.pendingConceptQueue.length > 0) {
        const next = this.pendingConceptQueue.shift();
        this.activeConcept = next;
        this.modalPaused = true;
        this.emit("conceptUnlocked", next);
      } else {
        this.modalPaused = false;
      }
      this.emit("stateChanged");
    }
    isPointInDenialZone(x, y) {
      for (const node of MAP_NODES) {
        if (node.type === "fortress" && node.denialRadius) {
          const dx = x - node.x;
          const dy = y - node.y;
          if (dx * dx + dy * dy <= node.denialRadius * node.denialRadius) {
            return node;
          }
        }
      }
      return null;
    }
    edgeCrossesDenialZone(fromNode, toNode) {
      for (let i = 1; i <= 4; i++) {
        const t = i / 4;
        const sx = fromNode.x + (toNode.x - fromNode.x) * t;
        const sy = fromNode.y + (toNode.y - fromNode.y) * t;
        if (this.isPointInDenialZone(sx, sy)) return true;
      }
      return false;
    }
    previewRoute(destId) {
      if (this.column.mode !== "idle") return null;
      const edge = this.findEdge(this.column.currentNodeId, destId);
      if (!edge) return null;
      const fromNode = this.getNode(this.column.currentNodeId);
      const destNode = this.getNode(destId);
      const season = this.getSeason();
      const crossesDenialZone = this.edgeCrossesDenialZone(fromNode, destNode);
      const isForageSprint = this.column.forageSprintLegs > 0;
      const sprintDiscount = isForageSprint ? 0.78 : 1;
      const denialPenalty = crossesDenialZone ? 1.45 : 1;
      const estFodderCost = Math.round(edge.days * 8.5 * season.fodderMultiplier * denialPenalty * sprintDiscount);
      const estProvisionsCost = Math.round(edge.days * 7.5 * (crossesDenialZone ? 1.2 : 1));
      const estFirewoodCost = this.column.duskActive ? 0 : Math.round(edge.days * season.firewoodDrain);
      return {
        fromId: fromNode.id,
        toId: destNode.id,
        destNode,
        days: edge.days,
        condition: edge.condition,
        estFodderCost,
        estProvisionsCost,
        estFirewoodCost,
        crossesDenialZone,
        canHarvestValley: destNode.type === "valley" && !this.harvestedNodes.has(destNode.id),
        isForageSprint
      };
    }
    selectNode(nodeId) {
      if (this.screen !== "playing") return;
      if (nodeId === null) {
        this.selectedNodeId = null;
        this.emit("stateChanged");
        return;
      }
      if (this.column.mode !== "idle") return;
      const edge = this.findEdge(this.column.currentNodeId, nodeId);
      if (!edge) return;
      this.selectedNodeId = nodeId;
      this.emit("sfx", "click");
      const preview = this.previewRoute(nodeId);
      if (preview?.crossesDenialZone) {
        this.triggerConcept("fabian_defense");
      }
      this.emit("stateChanged");
    }
    confirmMarch() {
      if (this.screen !== "playing" || this.column.mode !== "idle" || !this.selectedNodeId) {
        return false;
      }
      const edge = this.findEdge(this.column.currentNodeId, this.selectedNodeId);
      if (!edge) return false;
      const fromNode = this.getNode(this.column.currentNodeId);
      const toNode = this.getNode(this.selectedNodeId);
      this.activeEdge = edge;
      this.column.targetNodeId = toNode.id;
      this.column.progress = 0;
      this.column.facingRight = toNode.x >= fromNode.x;
      this.column.mode = this.column.duskActive ? "dusk_march" : "marching";
      this.selectedNodeId = null;
      this.emit("sfx", this.column.duskActive ? "dusk" : "march");
      if (this.column.forageSprintLegs > 0) {
        this.emit(
          "statusMessage",
          `Forage Sprint active! Wagons surge toward ${toNode.name} at +45% speed.`,
          "sprint"
        );
      } else if (this.column.duskActive) {
        this.emit(
          "statusMessage",
          `Dusk March: Slipping quietly toward ${toNode.name} under twilight cover.`,
          "dusk"
        );
      } else {
        this.emit("statusMessage", `Marching along the road toward ${toNode.name}...`, "normal");
      }
      this.emit("stateChanged");
      return true;
    }
    harvestCurrentNode() {
      if (this.screen !== "playing" || this.column.mode !== "idle") return false;
      const node = this.getNode(this.column.currentNodeId);
      if (!node.harvestBonus || this.harvestedNodes.has(node.id)) return false;
      this.harvestedNodes.add(node.id);
      const b = node.harvestBonus;
      this.column.fodder = Math.min(100, this.column.fodder + b.fodder);
      this.column.provisions = Math.min(100, this.column.provisions + b.provisions);
      this.column.firewood = Math.min(100, this.column.firewood + b.firewood);
      this.column.cohesion = Math.min(100, this.column.cohesion + 6);
      if (node.type === "valley") {
        this.column.forageSprintLegs = 2;
        this.stats.valleysHarvested += 1;
        this.stats.forageSprintsTriggered += 1;
        this.emit("sfx", "forage");
        this.emit("floatText", this.column.x, this.column.y - 36, `+${b.fodder} Fodder \xB7 FORAGE SPRINT!`, "#d49a2a");
        this.emit(
          "statusMessage",
          `Valley harvest secured at ${node.name}! Forage Sprint (+45% speed for 2 marches).`,
          "sprint"
        );
        this.triggerConcept("valley_forage");
      } else {
        this.emit("sfx", "campfire");
        this.emit("floatText", this.column.x, this.column.y - 36, `+${b.firewood} Firewood`, "#4d8a59");
        this.emit("statusMessage", `Timber & sheltered stores gathered at ${node.name}.`, "normal");
      }
      this.updateForagingRadiusAndDenial();
      this.emit("stateChanged");
      return true;
    }
    triggerDefensiveHalt() {
      if (this.screen !== "playing") return false;
      if (this.column.mode === "defensive_halt") return false;
      if (this.column.firewood < 8) {
        this.emit(
          "statusMessage",
          "Firewood too low for campfires! Use Cold Camp & Dusk March to stay hidden without smoke.",
          "dusk"
        );
        this.triggerConcept("cold_provisions");
        return false;
      }
      this.column.firewood = Math.max(0, this.column.firewood - 8);
      this.column.cohesion = Math.min(100, this.column.cohesion + 9);
      this.column.mode = "defensive_halt";
      this.column.haltTimer = 2.8;
      this.column.duskActive = false;
      this.stats.defensiveHaltsUsed += 1;
      this.emit("sfx", "campfire");
      this.emit("floatText", this.column.x, this.column.y - 38, "Tree-Line Halt \xB7 +9 Cohesion", "#59a66b");
      if (this.patrol.active) {
        this.patrol.active = false;
        this.patrol.resolved = true;
        this.stats.patrolsEvaded += 1;
        this.patrolCooldown = 5;
        this.emit(
          "statusMessage",
          "Defensive Halt! Wagons concealed in the tree line\u2014sheltered campfires keep morale warm while the patrol passes.",
          "normal"
        );
      } else {
        this.emit(
          "statusMessage",
          "Defensive Halt: Sheltered tree-line campfires restore column morale and cohesion.",
          "normal"
        );
      }
      this.emit("stateChanged");
      return true;
    }
    triggerColdProvisionsDusk() {
      if (this.screen !== "playing") return false;
      if (this.column.duskActive && !this.patrol.active) return false;
      this.column.provisions = Math.max(0, this.column.provisions - 4);
      this.column.cohesion = Math.max(5, this.column.cohesion - 3);
      this.column.duskActive = true;
      this.stats.duskMarchesUsed += 1;
      if (this.column.mode === "marching") {
        this.column.mode = "dusk_march";
      } else if (this.column.mode === "defensive_halt") {
        this.column.haltTimer = 0;
        this.column.mode = this.column.targetNodeId ? "dusk_march" : "idle";
      }
      this.emit("sfx", "dusk");
      this.emit("floatText", this.column.x, this.column.y - 38, "Cold Rations \xB7 Dusk Stealth", "#7da2d9");
      this.triggerConcept("cold_provisions");
      if (this.patrol.active) {
        this.patrol.active = false;
        this.patrol.resolved = true;
        this.stats.patrolsEvaded += 1;
        this.patrolCooldown = 5.5;
        this.emit(
          "statusMessage",
          "Cold Provisions & Dusk March! Zero telltale smoke\u2014patrol rides past as your column slips away at twilight.",
          "dusk"
        );
      } else {
        this.emit(
          "statusMessage",
          "Cold Provisions & Dusk March armed: Zero firewood spent and stealth cover on your next road leg.",
          "dusk"
        );
      }
      this.emit("stateChanged");
      return true;
    }
    tick(dtSeconds) {
      if (this.screen !== "playing" || this.paused || this.modalPaused) return;
      const dt = Math.min(Math.max(dtSeconds, 0), 0.25);
      if (this.patrolCooldown > 0) {
        this.patrolCooldown = Math.max(0, this.patrolCooldown - dt);
      }
      if (this.column.mode === "defensive_halt") {
        this.column.haltTimer -= dt;
        if (this.column.haltTimer <= 0) {
          this.column.haltTimer = 0;
          if (this.column.targetNodeId) {
            this.column.mode = "marching";
            this.emit("statusMessage", "Camp packed\u2014resuming the supply wagon route.", "normal");
          } else {
            this.column.mode = "idle";
            this.emit("statusMessage", "Column rested and ready. Choose your next destination.", "normal");
          }
        }
        this.emit("stateChanged");
        return;
      }
      if (this.patrol.active) {
        this.patrol.etaSeconds -= dt;
        if (this.patrol.etaSeconds <= 0) {
          this.resolvePatrolAmbush();
        }
      }
      if ((this.column.mode === "marching" || this.column.mode === "dusk_march") && this.column.targetNodeId && this.activeEdge) {
        const fromNode = this.getNode(this.column.currentNodeId);
        const toNode = this.getNode(this.column.targetNodeId);
        const season = this.getSeason();
        let speedMult = season.speedMultiplier;
        if (this.column.forageSprintLegs > 0) speedMult *= 1.45;
        if (this.column.fodder <= 0) speedMult *= 0.52;
        if (this.column.mode === "dusk_march") speedMult *= 0.92;
        const totalEdgeSeconds = this.activeEdge.days * SECONDS_PER_TRAVEL_DAY;
        const deltaProgress = dt * speedMult / totalEdgeSeconds;
        this.column.progress = Math.min(1, this.column.progress + deltaProgress);
        this.column.x = fromNode.x + (toNode.x - fromNode.x) * this.column.progress;
        this.column.y = fromNode.y + (toNode.y - fromNode.y) * this.column.progress;
        const daysDelta = deltaProgress * this.activeEdge.days;
        this.dayFraction += daysDelta;
        while (this.dayFraction >= 1) {
          this.dayFraction -= 1;
          this.onDayElapsed();
        }
        this.updateForagingRadiusAndDenial();
        if (!this.patrol.active && this.patrolCooldown <= 0 && this.column.progress > 0.25 && this.column.progress < 0.78 && !this.column.duskActive) {
          const shouldWarn = this.column.inDenialZone || this.day >= 4 && (toNode.type === "bridge" || toNode.type === "beacon" || toNode.type === "fortress");
          if (shouldWarn) {
            this.spawnBeaconPatrolAlert();
          }
        }
        if (this.column.progress >= 1) {
          this.arriveAtNode(toNode);
        }
        this.emit("stateChanged");
      }
    }
    onDayElapsed() {
      this.day += 1;
      this.stats.daysElapsed = this.day;
      const season = this.getSeason();
      if (season.name !== this.lastSeasonName) {
        this.lastSeasonName = season.name;
        this.triggerConcept("seasonal_attrition");
        this.emit(
          "statusMessage",
          `${season.name} arrives (${season.weatherLabel}): road attrition and firewood use increase.`,
          "normal"
        );
      }
      const sprintFactor = this.column.forageSprintLegs > 0 ? 0.8 : 1;
      const denialFactor = this.column.inDenialZone ? 1.45 : 1;
      const baseFodderDrain = 8.2 * season.fodderMultiplier * denialFactor * sprintFactor;
      const passiveGraze = this.column.inDenialZone ? 0.8 : 2.6 * (this.column.foragingRadiusPx / 165);
      this.column.fodder = Math.max(0, Math.min(100, this.column.fodder - (baseFodderDrain - passiveGraze)));
      this.column.provisions = Math.max(0, this.column.provisions - 6.8);
      if (!this.column.duskActive) {
        this.column.firewood = Math.max(0, this.column.firewood - season.firewoodDrain);
      }
      if (this.column.firewood <= 28) {
        this.triggerConcept("cold_provisions");
      }
      let cohesionDelta = 0;
      if (this.column.fodder <= 0) cohesionDelta -= 10;
      if (this.column.provisions <= 0) cohesionDelta -= 13;
      if (this.column.firewood <= 0 && !this.column.duskActive) cohesionDelta -= 6;
      if (this.column.inDenialZone) cohesionDelta -= 3;
      if (cohesionDelta < 0) {
        this.column.cohesion = Math.max(0, this.column.cohesion + cohesionDelta);
        this.emit("sfx", "alert");
        this.emit("floatText", this.column.x, this.column.y - 34, `${cohesionDelta} Cohesion (Attrition)`, "#b6322d");
      }
      if (this.column.fodder <= 0 && this.column.provisions <= 0) {
        this.starvDays += 1;
      } else {
        this.starvDays = 0;
      }
      if (this.column.cohesion <= 0 || this.starvDays >= 2) {
        this.finishCampaign(
          false,
          this.column.cohesion <= 0 ? "March-column Cohesion collapsed under attrition and harassment." : "Draft horses and troops ran completely out of Fodder and Provisions."
        );
      }
    }
    spawnBeaconPatrolAlert() {
      let nearestFort = this.getNode("fort_gris");
      let bestDist = Infinity;
      for (const n of MAP_NODES) {
        if (n.type === "fortress") {
          const d = Math.hypot(n.x - this.column.x, n.y - this.column.y);
          if (d < bestDist) {
            bestDist = d;
            nearestFort = n;
          }
        }
      }
      this.patrol = {
        active: true,
        beaconNodeId: "tour_guet",
        sourceFortId: nearestFort.id,
        etaSeconds: 6.5,
        maxEtaSeconds: 6.5,
        resolved: false
      };
      this.emit("sfx", "beacon");
      this.emit(
        "statusMessage",
        `BEACON SMOKE SIGNAL! Patrol riders from ${nearestFort.name} approaching\u2014use Defensive Halt or Cold Camp & Dusk!`,
        "beacon"
      );
      this.triggerConcept("beacon_halt");
      this.emit("stateChanged");
    }
    resolvePatrolAmbush() {
      this.patrol.active = false;
      this.patrol.resolved = true;
      this.patrolCooldown = 5;
      if (this.column.duskActive) {
        this.stats.patrolsEvaded += 1;
        this.emit("statusMessage", "Patrol missed your column in the twilight gloom!", "dusk");
        return;
      }
      this.stats.ambushesSuffered += 1;
      this.column.cohesion = Math.max(0, this.column.cohesion - 16);
      this.column.provisions = Math.max(0, this.column.provisions - 10);
      this.column.fodder = Math.max(0, this.column.fodder - 8);
      this.emit("sfx", "alert");
      this.emit("floatText", this.column.x, this.column.y - 42, "PATROL HARASSMENT! -16 Cohesion", "#c42727");
      this.emit(
        "statusMessage",
        "Constable Thibault's patrol harassed the baggage train! Next time, halt in tree lines when beacons smoke.",
        "beacon"
      );
      if (this.column.cohesion <= 0) {
        this.finishCampaign(false, "Constable Thibault's patrol cavalry shattered your weakened march column.");
      }
    }
    arriveAtNode(node) {
      this.column.currentNodeId = node.id;
      this.column.targetNodeId = null;
      this.column.progress = 0;
      this.column.x = node.x;
      this.column.y = node.y;
      this.column.mode = "idle";
      this.column.duskActive = false;
      this.activeEdge = null;
      if (this.column.forageSprintLegs > 0) {
        this.column.forageSprintLegs -= 1;
      }
      if (!this.visitedNodes.has(node.id)) {
        this.visitedNodes.add(node.id);
        this.stats.nodesVisited = this.visitedNodes.size;
      }
      this.updateForagingRadiusAndDenial();
      if (node.type === "port") {
        this.finishCampaign(
          true,
          `Your supply column reached ${node.name} in ${this.day} days with ${Math.round(this.column.cohesion)}% Cohesion intact!`
        );
        return;
      }
      if (node.type === "valley" && !this.harvestedNodes.has(node.id)) {
        this.harvestCurrentNode();
        return;
      }
      if (node.type === "forest" && !this.harvestedNodes.has(node.id)) {
        this.harvestCurrentNode();
        return;
      }
      if (node.type === "fortress") {
        this.triggerConcept("fabian_defense");
        this.emit(
          "statusMessage",
          `Skirting ${node.name}'s walls: local granaries are locked inside. Move on quickly or detour to a valley!`,
          "normal"
        );
      } else {
        this.emit("statusMessage", `Arrived at ${node.name}. Select your next connected road node.`, "normal");
      }
    }
    updateForagingRadiusAndDenial() {
      const cohesionRatio = this.column.cohesion / 100;
      const fodderRatio = this.column.fodder / 100;
      this.column.foragingRadiusPx = Math.round(98 + cohesionRatio * 52 + fodderRatio * 34);
      this.column.inDenialZone = this.isPointInDenialZone(this.column.x, this.column.y) !== null;
    }
    finishCampaign(victory, reason) {
      this.screen = "gameover";
      this.column.mode = "idle";
      this.patrol.active = false;
      const supplyScore = Math.round(
        this.column.cohesion * 6 + this.column.fodder * 2 + this.column.provisions * 2 + this.column.firewood * 1.5
      );
      const tacticBonus = this.stats.valleysHarvested * 90 + this.stats.patrolsEvaded * 120 + this.stats.duskMarchesUsed * 60 - this.stats.ambushesSuffered * 110;
      const speedBonus = victory ? Math.max(0, (20 - this.day) * 45) : 0;
      const totalScore = Math.max(0, (victory ? 400 : 80) + supplyScore + tacticBonus + speedBonus);
      let grade = "D";
      if (victory) {
        if (totalScore >= 1450) grade = "S";
        else if (totalScore >= 1180) grade = "A";
        else if (totalScore >= 920) grade = "B";
        else grade = "C";
      }
      this.stats = {
        ...this.stats,
        daysElapsed: this.day,
        score: totalScore,
        grade,
        victory,
        endReason: reason
      };
      this.emit("sfx", victory ? "victory" : "defeat");
      this.emit("campaignEnded", this.stats);
      this.emit("stateChanged");
    }
    getConcept(id) {
      return CONCEPTS[id];
    }
  };

  // src/ui/HudController.ts
  function el(id) {
    const node = document.getElementById(id);
    if (!node) throw new Error(`Missing DOM element #${id}`);
    return node;
  }
  var HudController = class {
    sim;
    audio;
    onStartCampaign;
    tutorialIndex = -1;
    statusTimeout = null;
    // DOM Elements
    titleOverlay = el("title-overlay");
    titleBestRecord = el("title-best-record");
    uiLayer = el("ui-layer");
    hudDay = el("hud-day");
    hudSeason = el("hud-season");
    valFodder = el("val-fodder");
    fillFodder = el("fill-fodder");
    wrapFodder = el("bar-wrap-fodder");
    valProvisions = el("val-provisions");
    fillProvisions = el("fill-provisions");
    wrapProvisions = el("bar-wrap-provisions");
    valFirewood = el("val-firewood");
    fillFirewood = el("fill-firewood");
    wrapFirewood = el("bar-wrap-firewood");
    valCohesion = el("val-cohesion");
    fillCohesion = el("fill-cohesion");
    wrapCohesion = el("bar-wrap-cohesion");
    btnPause = el("btn-pause");
    btnMute = el("btn-mute");
    statusStrip = el("status-strip");
    statusText = el("status-text");
    routeCard = el("route-card");
    routeDestName = el("route-dest-name");
    routeDestTag = el("route-dest-tag");
    routeDestDesc = el("route-dest-desc");
    routeMeta = el("route-meta");
    locName = el("loc-name");
    locStatus = el("loc-status");
    btnForageValley = el("btn-forage-valley");
    btnDefensiveHalt = el("btn-defensive-halt");
    btnColdDusk = el("btn-cold-dusk");
    // Tutorial
    tutorialCard = el("tutorial-card");
    tutStepLabel = el("tut-step-label");
    tutTitle = el("tut-title");
    tutBody = el("tut-body");
    btnTutNext = el("btn-tut-next");
    // Concept Modal
    conceptModal = el("concept-modal");
    conceptTitle = el("concept-title");
    conceptPlain = el("concept-plain");
    conceptHistory = el("concept-history");
    conceptRealworld = el("concept-realworld");
    // Glossary Modal
    glossaryModal = el("glossary-modal");
    glossaryList = el("glossary-list");
    // Debrief Modal
    debriefModal = el("debrief-modal");
    debriefKicker = el("debrief-kicker");
    debriefTitle = el("debrief-title");
    debriefSummary = el("debrief-summary");
    debriefStats = el("debrief-stats");
    debriefLesson = el("debrief-lesson");
    constructor(sim, audio, onStartCampaign) {
      this.sim = sim;
      this.audio = audio;
      this.onStartCampaign = onStartCampaign;
      this.bindButtons();
      this.bindSimEvents();
      this.updateMuteButton();
    }
    setSavedRecords(records) {
      if (records.campaignsCompleted > 0 && records.bestDays !== null) {
        this.titleBestRecord.textContent = `Best Record: ${records.bestScore} pts \xB7 Reached Port in ${records.bestDays} days (${records.campaignsCompleted} completed)`;
      } else if (records.bestScore > 0) {
        this.titleBestRecord.textContent = `Highest Historian Score: ${records.bestScore} pts`;
      } else {
        this.titleBestRecord.textContent = "";
      }
    }
    bindButtons() {
      el("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.onStartCampaign(false);
      });
      el("btn-start-quick").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.onStartCampaign(true);
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.setPaused(!this.sim.paused);
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.updateMuteButton();
      });
      el("btn-glossary").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openGlossary();
      });
      el("btn-glossary-close").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.glossaryModal.classList.add("hidden");
        this.sim.setModalPaused(false);
      });
      el("btn-tutorial").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.startTutorial();
      });
      el("btn-tut-skip").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.endTutorial();
      });
      this.btnTutNext.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.advanceTutorial();
      });
      el("btn-cancel-route").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.selectNode(null);
      });
      el("btn-confirm-march").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.confirmMarch();
      });
      this.btnForageValley.addEventListener("click", () => {
        this.sim.harvestCurrentNode();
      });
      this.btnDefensiveHalt.addEventListener("click", () => {
        this.sim.triggerDefensiveHalt();
      });
      this.btnColdDusk.addEventListener("click", () => {
        this.sim.triggerColdProvisionsDusk();
      });
      el("btn-concept-close").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.conceptModal.classList.add("hidden");
        this.sim.dismissConcept();
      });
      el("btn-debrief-replay").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.debriefModal.classList.add("hidden");
        this.onStartCampaign(true);
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          this.sim.setPaused(!this.sim.paused);
        } else if (e.code === "KeyH") {
          this.sim.triggerDefensiveHalt();
        } else if (e.code === "KeyD") {
          this.sim.triggerColdProvisionsDusk();
        } else if (e.code === "Enter" && this.sim.selectedNodeId) {
          this.sim.confirmMarch();
        } else if (e.code === "Escape") {
          if (!this.glossaryModal.classList.contains("hidden")) {
            this.glossaryModal.classList.add("hidden");
            this.sim.setModalPaused(false);
          } else if (!this.conceptModal.classList.contains("hidden")) {
            this.conceptModal.classList.add("hidden");
            this.sim.dismissConcept();
          } else {
            this.sim.selectNode(null);
          }
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("sfx", (key) => {
        this.audio.playSfx(key);
      });
      this.sim.on("statusMessage", (msg, tone = "normal") => {
        this.showStatusBanner(msg, tone);
      });
      this.sim.on("conceptUnlocked", (id) => {
        this.showConceptModal(id);
      });
      this.sim.on("campaignEnded", (stats) => {
        this.showDebriefModal(stats);
      });
    }
    showGameplay(withTutorial) {
      this.titleOverlay.classList.add("hidden");
      this.debriefModal.classList.add("hidden");
      this.conceptModal.classList.add("hidden");
      this.glossaryModal.classList.add("hidden");
      this.uiLayer.classList.remove("hidden");
      if (withTutorial) {
        this.startTutorial();
      } else {
        this.endTutorial();
        this.showStatusBanner(
          "Tap any highlighted road node to compare supply costs and chart your march to Port-de-la-Mer.",
          "normal"
        );
      }
      this.render();
    }
    startTutorial() {
      this.tutorialIndex = 0;
      this.renderTutorialStep();
    }
    advanceTutorial() {
      this.tutorialIndex += 1;
      if (this.tutorialIndex >= TUTORIAL_STEPS.length) {
        this.endTutorial();
        this.showStatusBanner(
          "Tutorial complete! Tap Val-d'Or (golden valley) or Bois-Vert (forest) to begin your march.",
          "normal"
        );
        return;
      }
      this.renderTutorialStep();
    }
    endTutorial() {
      this.tutorialIndex = -1;
      this.tutorialCard.classList.add("hidden");
    }
    renderTutorialStep() {
      const step = TUTORIAL_STEPS[this.tutorialIndex];
      if (!step) {
        this.endTutorial();
        return;
      }
      this.tutStepLabel.textContent = `Step ${step.step} of ${TUTORIAL_STEPS.length} \xB7 Campaign Guide`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.btnTutNext.textContent = step.nextLabel;
      this.tutorialCard.classList.remove("hidden");
    }
    showConceptModal(id) {
      const entry = CONCEPTS[id];
      if (!entry) return;
      this.conceptTitle.textContent = entry.title;
      this.conceptPlain.textContent = entry.plainDefinition;
      this.conceptHistory.textContent = entry.historicalContext;
      this.conceptRealworld.textContent = entry.realWorldLink;
      this.conceptModal.classList.remove("hidden");
    }
    openGlossary() {
      this.sim.setModalPaused(true);
      this.glossaryList.innerHTML = "";
      const allIds = Object.keys(CONCEPTS);
      for (const id of allIds) {
        const c = CONCEPTS[id];
        const unlocked = this.sim.unlockedConcepts.has(id);
        const div = document.createElement("div");
        div.className = "glossary-entry";
        div.innerHTML = `
        <h4>${c.term} ${unlocked ? "" : '<span style="font-size:12px;color:#7a6042;">(Preview)</span>'}</h4>
        <p style="margin:0 0 6px;font-size:14px;">${c.plainDefinition}</p>
        <p style="margin:0;font-size:13px;color:#39556e;"><strong>Real-World Link:</strong> ${c.realWorldLink}</p>
      `;
        this.glossaryList.appendChild(div);
      }
      this.glossaryModal.classList.remove("hidden");
    }
    showDebriefModal(stats) {
      this.endTutorial();
      this.routeCard.classList.add("hidden");
      this.conceptModal.classList.add("hidden");
      this.debriefKicker.textContent = stats.victory ? `Campaign Victory \xB7 Grade ${stats.grade}` : "Campaign Collapse \xB7 Logistics Failure";
      this.debriefTitle.textContent = stats.victory ? "Port-de-la-Mer Reached!" : "The Column Scattered";
      this.debriefSummary.textContent = stats.endReason;
      this.debriefStats.innerHTML = `
      <div class="debrief-stat"><span>Historian Score</span><strong>${stats.score} pts (${stats.grade})</strong></div>
      <div class="debrief-stat"><span>Days on the Road</span><strong>${stats.daysElapsed} Days</strong></div>
      <div class="debrief-stat"><span>Valleys Harvested</span><strong>${stats.valleysHarvested} (${stats.forageSprintsTriggered} Sprints)</strong></div>
      <div class="debrief-stat"><span>Patrols Evaded</span><strong>${stats.patrolsEvaded} (${stats.ambushesSuffered} Ambushes)</strong></div>
      <div class="debrief-stat"><span>Defensive Halts</span><strong>${stats.defensiveHaltsUsed}</strong></div>
      <div class="debrief-stat"><span>Cold Dusk Marches</span><strong>${stats.duskMarchesUsed}</strong></div>
    `;
      this.debriefLesson.textContent = stats.victory ? "Your column overcame Constable Thibault de Valois's Fabian denial zones by budgeting fodder, diverting into unplundered valleys for Forage Sprints, and timing tree-line halts or cold dusk marches. In both 1372 and modern logistics, supply planning beats brute force." : "Constable Thibault's Fabian strategy succeeded without fighting a pitched battle: cleared granaries, muddy seasonal roads, and patrol harassment drained your column's supplies. Try detouring to golden valleys early and halting in tree lines when beacons smoke!";
      this.debriefModal.classList.remove("hidden");
    }
    showStatusBanner(msg, tone) {
      this.statusText.textContent = msg;
      this.statusStrip.classList.remove("hidden", "alert-beacon", "alert-sprint", "alert-dusk");
      if (tone === "beacon") this.statusStrip.classList.add("alert-beacon");
      else if (tone === "sprint") this.statusStrip.classList.add("alert-sprint");
      else if (tone === "dusk") this.statusStrip.classList.add("alert-dusk");
      if (this.statusTimeout !== null) {
        window.clearTimeout(this.statusTimeout);
      }
      if (tone !== "beacon") {
        this.statusTimeout = window.setTimeout(() => {
          if (!this.sim.patrol.active) {
            this.statusStrip.classList.add("hidden");
          }
        }, 6500);
      }
    }
    updateMuteButton() {
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
    }
    render() {
      if (this.sim.screen === "title") return;
      const col = this.sim.column;
      const season = this.sim.getSeason();
      const curNode = this.sim.getNode(col.currentNodeId);
      this.hudDay.textContent = `Day ${this.sim.day}`;
      this.hudSeason.textContent = `${season.name} \xB7 ${season.weatherLabel}`;
      this.updateBar(this.valFodder, this.fillFodder, this.wrapFodder, col.fodder, 25);
      this.updateBar(this.valProvisions, this.fillProvisions, this.wrapProvisions, col.provisions, 25);
      this.updateBar(this.valFirewood, this.fillFirewood, this.wrapFirewood, col.firewood, 22);
      this.updateBar(this.valCohesion, this.fillCohesion, this.wrapCohesion, col.cohesion, 30);
      this.btnPause.textContent = this.sim.paused ? "Resume" : "Pause";
      this.locName.textContent = curNode.name;
      if (this.sim.patrol.active) {
        this.locStatus.textContent = `\u26A0 Patrol inbound (${Math.ceil(this.sim.patrol.etaSeconds)}s)! Halt or Dusk!`;
      } else if (col.mode === "defensive_halt") {
        this.locStatus.textContent = `Tree-line halt (${Math.ceil(col.haltTimer)}s) \xB7 Morale warming`;
      } else if (col.mode === "dusk_march") {
        this.locStatus.textContent = `Dusk March \xB7 Zero smoke stealth`;
      } else if (col.mode === "marching") {
        this.locStatus.textContent = col.forageSprintLegs > 0 ? `Forage Sprint! (+45% speed)` : col.inDenialZone ? `In Denial Zone \xB7 Forage reduced` : `Marching \xB7 Foraging radius ${col.foragingRadiusPx}m`;
      } else {
        const sprintSuffix = col.forageSprintLegs > 0 ? ` \xB7 Sprint (${col.forageSprintLegs})` : "";
        this.locStatus.textContent = `Ready \xB7 Tap a glowing node${sprintSuffix}`;
      }
      const canHarvestHere = col.mode === "idle" && Boolean(curNode.harvestBonus) && !this.sim.harvestedNodes.has(curNode.id);
      this.btnForageValley.classList.toggle("hidden", !canHarvestHere);
      this.btnDefensiveHalt.disabled = col.mode === "defensive_halt" || col.firewood < 8;
      this.btnColdDusk.disabled = col.duskActive && !this.sim.patrol.active;
      if (this.sim.selectedNodeId && col.mode === "idle") {
        const preview = this.sim.previewRoute(this.sim.selectedNodeId);
        if (preview) {
          this.routeDestName.textContent = preview.destNode.name;
          this.routeDestDesc.textContent = preview.destNode.description;
          this.routeDestTag.className = "route-tag";
          if (preview.crossesDenialZone) {
            this.routeDestTag.textContent = "Denial Zone Risk";
            this.routeDestTag.classList.add("danger");
          } else if (preview.canHarvestValley) {
            this.routeDestTag.textContent = "Unplundered Valley";
            this.routeDestTag.classList.add("valley");
          } else if (preview.destNode.type === "port") {
            this.routeDestTag.textContent = "Objective Port";
            this.routeDestTag.classList.add("valley");
          } else {
            this.routeDestTag.textContent = preview.condition.toUpperCase() + " ROAD";
          }
          const bonusLine = preview.canHarvestValley ? `<div style="color:#2f5b3a;font-weight:700;">\u2605 +Harvest &amp; Sprint</div>` : preview.destNode.type === "forest" && !this.sim.harvestedNodes.has(preview.toId) ? `<div style="color:#2f5b3a;font-weight:700;">\u2605 +Firewood Shelter</div>` : `<div>Forage: ${preview.crossesDenialZone ? "Denied (-65%)" : "Normal"}</div>`;
          this.routeMeta.innerHTML = `
          <div><strong>Travel:</strong> ${preview.days} Days</div>
          <div><strong>Fodder Est:</strong> -${preview.estFodderCost}</div>
          <div><strong>Provisions:</strong> -${preview.estProvisionsCost}</div>
          <div><strong>Firewood:</strong> -${preview.estFirewoodCost}</div>
          ${bonusLine}
          <div><strong>Speed:</strong> ${preview.isForageSprint ? "+45% Sprint" : "Standard"}</div>
        `;
          this.routeCard.classList.remove("hidden");
        }
      } else {
        this.routeCard.classList.add("hidden");
      }
    }
    updateBar(valEl, fillEl, wrapEl, value, lowThreshold) {
      const rounded = Math.round(Math.max(0, Math.min(100, value)));
      valEl.textContent = `${rounded}`;
      fillEl.style.width = `${rounded}%`;
      wrapEl.classList.toggle("low", rounded <= lowThreshold);
    }
  };

  // src/main.ts
  var RECORDS_KEY = "tapestry_attrition_records_v1";
  var DEFAULT_RECORDS = {
    bestScore: 0,
    bestDays: null,
    campaignsCompleted: 0,
    tutorialCompleted: false
  };
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new CampaignAudio();
    void audio.preload();
    const sim = new CampaignSimulation();
    const mapScene = new MapScene();
    mapScene.bindSimulation(sim);
    let records = { ...DEFAULT_RECORDS };
    try {
      const loaded = await loadState(RECORDS_KEY, DEFAULT_RECORDS);
      if (loaded && typeof loaded === "object") {
        records = {
          ...DEFAULT_RECORDS,
          ...loaded,
          bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
          campaignsCompleted: Number.isFinite(loaded.campaignsCompleted) ? loaded.campaignsCompleted : 0
        };
      }
    } catch {
      records = { ...DEFAULT_RECORDS };
    }
    const startCampaign = (skipTutorial = false) => {
      sim.startNewCampaign();
      hud.showGameplay(!skipTutorial && !records.tutorialCompleted);
      mapScene.centerCameraOnColumn(false);
    };
    const hud = new HudController(sim, audio, startCampaign);
    hud.setSavedRecords(records);
    sim.on("campaignEnded", (stats) => {
      records.bestScore = Math.max(records.bestScore, stats.score);
      records.tutorialCompleted = true;
      if (stats.victory) {
        records.campaignsCompleted += 1;
        records.bestDays = records.bestDays === null ? stats.daysElapsed : Math.min(records.bestDays, stats.daysElapsed);
      }
      hud.setSavedRecords(records);
      void saveState(RECORDS_KEY, records);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#241a11",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          sim.setPaused(true);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.setPaused(false);
        });
      }
    });
    window.game = {
      get state() {
        return {
          screen: sim.screen,
          score: sim.stats.score,
          lives: Math.round(sim.column.cohesion),
          day: sim.day,
          paused: sim.paused || sim.modalPaused,
          player: {
            x: Math.round(sim.column.x),
            y: Math.round(sim.column.y),
            nodeId: sim.column.currentNodeId,
            mode: sim.column.mode,
            fodder: Math.round(sim.column.fodder),
            provisions: Math.round(sim.column.provisions),
            firewood: Math.round(sim.column.firewood),
            cohesion: Math.round(sim.column.cohesion)
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.tick(dt);
        }
        hud.render();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startCampaign(skipTutorial = true) {
        startCampaign(skipTutorial);
      },
      selectNode(nodeId) {
        sim.selectNode(nodeId);
      },
      confirmMarch() {
        sim.confirmMarch();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXpsb0NmSy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvY2FtcGFpZ25EYXRhLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc3lzdGVtcy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBDYW1wYWlnbkF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IENhbXBhaWduU2ltdWxhdGlvbiB9IGZyb20gJy4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgU2F2ZWRSZWNvcmRzIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuY29uc3QgUkVDT1JEU19LRVkgPSAndGFwZXN0cnlfYXR0cml0aW9uX3JlY29yZHNfdjEnO1xuXG5jb25zdCBERUZBVUxUX1JFQ09SRFM6IFNhdmVkUmVjb3JkcyA9IHtcbiAgYmVzdFNjb3JlOiAwLFxuICBiZXN0RGF5czogbnVsbCxcbiAgY2FtcGFpZ25zQ29tcGxldGVkOiAwLFxuICB0dXRvcmlhbENvbXBsZXRlZDogZmFsc2UsXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIEVuc3VyZSBvZmZsaW5lIG1lZGlldmFsIE9GTCBmb250cyBhcmUgcmVhZHkgYmVmb3JlIFBoYXNlciByZW5kZXJzIHRleHRcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gRmFsbGJhY2sgZ3JhY2VmdWxseVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQ2FtcGFpZ25BdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBzaW0gPSBuZXcgQ2FtcGFpZ25TaW11bGF0aW9uKCk7XG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRTaW11bGF0aW9uKHNpbSk7XG5cbiAgbGV0IHJlY29yZHM6IFNhdmVkUmVjb3JkcyA9IHsgLi4uREVGQVVMVF9SRUNPUkRTIH07XG4gIHRyeSB7XG4gICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVkUmVjb3Jkcz4oUkVDT1JEU19LRVksIERFRkFVTFRfUkVDT1JEUyk7XG4gICAgaWYgKGxvYWRlZCAmJiB0eXBlb2YgbG9hZGVkID09PSAnb2JqZWN0Jykge1xuICAgICAgcmVjb3JkcyA9IHtcbiAgICAgICAgLi4uREVGQVVMVF9SRUNPUkRTLFxuICAgICAgICAuLi5sb2FkZWQsXG4gICAgICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5iZXN0U2NvcmUpID8gbG9hZGVkLmJlc3RTY29yZSA6IDAsXG4gICAgICAgIGNhbXBhaWduc0NvbXBsZXRlZDogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5jYW1wYWlnbnNDb21wbGV0ZWQpXG4gICAgICAgICAgPyBsb2FkZWQuY2FtcGFpZ25zQ29tcGxldGVkXG4gICAgICAgICAgOiAwLFxuICAgICAgfTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIHJlY29yZHMgPSB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuICB9XG5cbiAgY29uc3Qgc3RhcnRDYW1wYWlnbiA9IChza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQgPT4ge1xuICAgIHNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgaHVkLnNob3dHYW1lcGxheSghc2tpcFR1dG9yaWFsICYmICFyZWNvcmRzLnR1dG9yaWFsQ29tcGxldGVkKTtcbiAgICBtYXBTY2VuZS5jZW50ZXJDYW1lcmFPbkNvbHVtbihmYWxzZSk7XG4gIH07XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbywgc3RhcnRDYW1wYWlnbik7XG4gIGh1ZC5zZXRTYXZlZFJlY29yZHMocmVjb3Jkcyk7XG5cbiAgc2ltLm9uKCdjYW1wYWlnbkVuZGVkJywgKHN0YXRzKSA9PiB7XG4gICAgcmVjb3Jkcy5iZXN0U2NvcmUgPSBNYXRoLm1heChyZWNvcmRzLmJlc3RTY29yZSwgc3RhdHMuc2NvcmUpO1xuICAgIHJlY29yZHMudHV0b3JpYWxDb21wbGV0ZWQgPSB0cnVlO1xuICAgIGlmIChzdGF0cy52aWN0b3J5KSB7XG4gICAgICByZWNvcmRzLmNhbXBhaWduc0NvbXBsZXRlZCArPSAxO1xuICAgICAgcmVjb3Jkcy5iZXN0RGF5cyA9XG4gICAgICAgIHJlY29yZHMuYmVzdERheXMgPT09IG51bGxcbiAgICAgICAgICA/IHN0YXRzLmRheXNFbGFwc2VkXG4gICAgICAgICAgOiBNYXRoLm1pbihyZWNvcmRzLmJlc3REYXlzLCBzdGF0cy5kYXlzRWxhcHNlZCk7XG4gICAgfVxuICAgIGh1ZC5zZXRTYXZlZFJlY29yZHMocmVjb3Jkcyk7XG4gICAgdm9pZCBzYXZlU3RhdGUoUkVDT1JEU19LRVksIHJlY29yZHMpO1xuICB9KTtcblxuICAvLyBCb290IFBoYXNlciA0IHdpdGggcmVzcG9uc2l2ZSBmdWxsLXZpZXdwb3J0IHNpemluZyBhbmQgdHJpbGluZWFyIG1pcG1hcHNcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjQxYTExJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB9KTtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2ltLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNpbS5zdGF0cy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgucm91bmQoc2ltLmNvbHVtbi5jb2hlc2lvbiksXG4gICAgICAgIGRheTogc2ltLmRheSxcbiAgICAgICAgcGF1c2VkOiBzaW0ucGF1c2VkIHx8IHNpbS5tb2RhbFBhdXNlZCxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgeDogTWF0aC5yb3VuZChzaW0uY29sdW1uLngpLFxuICAgICAgICAgIHk6IE1hdGgucm91bmQoc2ltLmNvbHVtbi55KSxcbiAgICAgICAgICBub2RlSWQ6IHNpbS5jb2x1bW4uY3VycmVudE5vZGVJZCxcbiAgICAgICAgICBtb2RlOiBzaW0uY29sdW1uLm1vZGUsXG4gICAgICAgICAgZm9kZGVyOiBNYXRoLnJvdW5kKHNpbS5jb2x1bW4uZm9kZGVyKSxcbiAgICAgICAgICBwcm92aXNpb25zOiBNYXRoLnJvdW5kKHNpbS5jb2x1bW4ucHJvdmlzaW9ucyksXG4gICAgICAgICAgZmlyZXdvb2Q6IE1hdGgucm91bmQoc2ltLmNvbHVtbi5maXJld29vZCksXG4gICAgICAgICAgY29oZXNpb246IE1hdGgucm91bmQoc2ltLmNvbHVtbi5jb2hlc2lvbiksXG4gICAgICAgIH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS50aWNrKGR0KTtcbiAgICAgIH1cbiAgICAgIGh1ZC5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRDYW1wYWlnbihza2lwVHV0b3JpYWwgPSB0cnVlKSB7XG4gICAgICBzdGFydENhbXBhaWduKHNraXBUdXRvcmlhbCk7XG4gICAgfSxcbiAgICBzZWxlY3ROb2RlKG5vZGVJZDogc3RyaW5nKSB7XG4gICAgICBzaW0uc2VsZWN0Tm9kZShub2RlSWQpO1xuICAgIH0sXG4gICAgY29uZmlybU1hcmNoKCkge1xuICAgICAgc2ltLmNvbmZpcm1NYXJjaCgpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgTUFQX0hFSUdIVCwgTUFQX05PREVTLCBNQVBfV0lEVEgsIFJPQURfRURHRVMgfSBmcm9tICcuLi9kYXRhL2NhbXBhaWduRGF0YSc7XG5pbXBvcnQgdHlwZSB7IENhbXBhaWduU2ltdWxhdGlvbiB9IGZyb20gJy4uL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IE1hcE5vZGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgbm9kZTogTWFwTm9kZTtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGhhcnZlc3RCYWRnZT86IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgU21va2VQdWZmIHtcbiAgY2lyY2xlOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBDYW1wYWlnblNpbXVsYXRpb247XG4gIHByaXZhdGUgbWFwQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcm9hZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHpvbmVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmb3JhZ2VHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBkdXNrT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG5cbiAgcHJpdmF0ZSBub2RlVmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBOb2RlVmlzdWFsPigpO1xuICBwcml2YXRlIGNvbHVtbkNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgY29sdW1uU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNvbHVtblNoYWRvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBwcml2YXRlIGNhbXBmaXJlR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgcGF0cm9sU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgc21va2VQdWZmczogU21va2VQdWZmW10gPSBbXTtcbiAgcHJpdmF0ZSBzbW9rZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG5cbiAgLy8gQ2FtZXJhIHBhbi9kcmFnIHN0YXRlXG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdNb3ZlZCA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSB1c2VyWm9vbU9mZnNldCA9IDA7XG5cbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblN0YXRlQ2hhbmdlZEJvdW5kPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbkZsb2F0VGV4dEJvdW5kPzogKHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZFNpbXVsYXRpb24oc2ltOiBDYW1wYWlnblNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGFwZXN0cnlfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy90YXBlc3RyeV9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YWdvbl9jb2x1bW4nLCAnYXNzZXRzL3Nwcml0ZXMvd2Fnb25fY29sdW1uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZm9ydGlmaWVkX3Rvd24nLCAnYXNzZXRzL3Nwcml0ZXMvZm9ydGlmaWVkX3Rvd24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd2YWxsZXlfZmFybScsICdhc3NldHMvc3ByaXRlcy92YWxsZXlfZmFybS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JlYWNvbl90b3dlcicsICdhc3NldHMvc3ByaXRlcy9iZWFjb25fdG93ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmb3Jlc3RfY2FtcCcsICdhc3NldHMvc3ByaXRlcy9mb3Jlc3RfY2FtcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BhdHJvbF9yaWRlcnMnLCAnYXNzZXRzL3Nwcml0ZXMvcGF0cm9sX3JpZGVycy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Rlc3RpbmF0aW9uX3BvcnQnLCAnYXNzZXRzL3Nwcml0ZXMvZGVzdGluYXRpb25fcG9ydC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuc21va2VQdWZmcyA9IFtdO1xuICAgIHRoaXMuc21va2VUaW1lciA9IDA7XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdTdGFydFggPSAwO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFggPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRZID0gMDtcbiAgICB0aGlzLnVzZXJab29tT2Zmc2V0ID0gMDtcblxuICAgIC8vIDEuIFRhcGVzdHJ5IHBhcmNobWVudCBtYXAgYmFja2Ryb3BcbiAgICB0aGlzLm1hcEJnID0gdGhpcy5hZGQuaW1hZ2UoTUFQX1dJRFRIIC8gMiwgTUFQX0hFSUdIVCAvIDIsICd0YXBlc3RyeV9tYXAnKTtcbiAgICB0aGlzLm1hcEJnLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gR3JhcGhpY3MgbGF5ZXJzOiBEZW5pYWwgWm9uZXMgLT4gUm9hZHMgLT4gRm9yYWdpbmcgUmluZ1xuICAgIHRoaXMuem9uZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnJvYWRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5mb3JhZ2VHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG5cbiAgICAvLyAzLiBNYXAgbm9kZXMgd2l0aCBnZW5lcmF0ZWQgcmFzdGVyIGljb25zICYgY3Jpc3AgbGFiZWxzXG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgdGhpcy5jcmVhdGVOb2RlVmlzdWFsKG5vZGUpO1xuICAgIH1cblxuICAgIC8vIDQuIFBhdHJvbCBDYXZhbHJ5IFNwcml0ZSAoaGlkZGVuIHVudGlsIEJlYWNvbiBBbGVydCB0cmlnZ2VycylcbiAgICB0aGlzLnBhdHJvbFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdwYXRyb2xfcmlkZXJzJyk7XG4gICAgdGhpcy5wYXRyb2xTcHJpdGUuc2V0U2NhbGUoMC4zNikuc2V0RGVwdGgoMTQpLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gNS4gTWFyY2ggQ29sdW1uIFRva2VuICh3YWdvbiArIHNoYWRvdyArIGNhbXBmaXJlIGdsb3cpXG4gICAgdGhpcy5jb2x1bW5Db250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIodGhpcy5zaW0uY29sdW1uLngsIHRoaXMuc2ltLmNvbHVtbi55KS5zZXREZXB0aCgxNik7XG4gICAgdGhpcy5jb2x1bW5TaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKDAsIDIyLCA2NiwgMjIsIDB4MjYxODBhLCAwLjM0KTtcbiAgICB0aGlzLmNhbXBmaXJlR2xvdyA9IHRoaXMuYWRkLmNpcmNsZSgtMTQsIDE2LCAyOCwgMHhmZjlhMmUsIDAuNDUpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMuY29sdW1uU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTQsICd3YWdvbl9jb2x1bW4nKS5zZXRTY2FsZSgwLjQyKTtcbiAgICB0aGlzLmNvbHVtbkNvbnRhaW5lci5hZGQoW3RoaXMuY29sdW1uU2hhZG93LCB0aGlzLmNhbXBmaXJlR2xvdywgdGhpcy5jb2x1bW5TcHJpdGVdKTtcblxuICAgIC8vIDYuIFNvZnQgRHVzayBUd2lsaWdodCBPdmVybGF5ICh3b3JsZC1zcGFjZSBjb3ZlcmluZyBtYXApXG4gICAgdGhpcy5kdXNrT3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKE1BUF9XSURUSCAvIDIsIE1BUF9IRUlHSFQgLyAyLCBNQVBfV0lEVEggKyA0MDAsIE1BUF9IRUlHSFQgKyA0MDAsIDB4MTYyMjQwLCAwKVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIC8vIDcuIENhbWVyYSBzZXR1cCAmIHNtb290aCBwYW4vem9vbSBjb250cm9sc1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBNQVBfV0lEVEgsIE1BUF9IRUlHSFQpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignIzI0MWExMScpO1xuXG4gICAgdGhpcy5zZXR1cENhbWVyYUlucHV0KCk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLmNlbnRlckNhbWVyYU9uQ29sdW1uKHRydWUpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kID0gKCkgPT4gdGhpcy5yZWRyYXdTdGF0aWNPdmVybGF5cygpO1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuXG4gICAgdGhpcy5vbkZsb2F0VGV4dEJvdW5kID0gKHgsIHksIHRleHQsIGNvbG9yKSA9PiB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHgsIHksIHRleHQsIGNvbG9yKTtcbiAgICB0aGlzLnNpbS5vbignZmxvYXRUZXh0JywgdGhpcy5vbkZsb2F0VGV4dEJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICBpZiAodGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kKSB0aGlzLnNpbS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCk7XG4gICAgICBpZiAodGhpcy5vbkZsb2F0VGV4dEJvdW5kKSB0aGlzLnNpbS5vZmYoJ2Zsb2F0VGV4dCcsIHRoaXMub25GbG9hdFRleHRCb3VuZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJlZHJhd1N0YXRpY092ZXJsYXlzKCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU5vZGVWaXN1YWwobm9kZTogTWFwTm9kZSk6IHZvaWQge1xuICAgIGNvbnN0IHRleEtleSA9IHRoaXMudGV4dHVyZUtleUZvck5vZGUobm9kZSk7XG4gICAgY29uc3Qgc2NhbGUgPSBub2RlLmljb25TY2FsZSA/PyAwLjQ4O1xuXG4gICAgLy8gU3VidGxlIHNlbGVjdGlvbi9yZWFjaGFibGUgcmluZyB1bmRlciBpY29uXG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZShub2RlLngsIG5vZGUueSArIDgsIDQyLCAweGU3YzA2OCwgMC4wKS5zZXREZXB0aCg4KTtcbiAgICByaW5nLnNldFN0cm9rZVN0eWxlKDMsIDB4Yzg5NjM0LCAwLjgpO1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2Uobm9kZS54LCBub2RlLnksIHRleEtleSkuc2V0U2NhbGUoc2NhbGUpLnNldERlcHRoKDEwKTtcbiAgICAvLyBHZW5lcm91cyBpbnRlcmFjdGl2ZSBoaXQgYXJlYSBmb3IgbW9iaWxlIHRodW1ic1xuICAgIHNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgc3ByaXRlLm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHJldHVybjtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdE5vZGUobm9kZS5pZCk7XG4gICAgfSk7XG5cbiAgICAvLyBDcmlzcCBtZWRpZXZhbCBwYXJjaG1lbnQgbmFtZXBsYXRlIGJlbG93IGVhY2ggbm9kZVxuICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChub2RlLngsIG5vZGUueSArIDQ4LCBub2RlLm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyYzFjMGYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTIpO1xuXG4gICAgY29uc3QgcGFkWCA9IDEyO1xuICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShub2RlLngsIG5vZGUueSArIDQ4LCBsYWJlbFRleHQud2lkdGggKyBwYWRYICogMiwgMjYsIDB4ZjRlNmM3LCAwLjkyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHg3YTU5MzAsIDAuOTUpXG4gICAgICAuc2V0RGVwdGgoMTEpO1xuXG4gICAgbGV0IGhhcnZlc3RCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQgfCB1bmRlZmluZWQ7XG4gICAgaWYgKG5vZGUudHlwZSA9PT0gJ3ZhbGxleScpIHtcbiAgICAgIGhhcnZlc3RCYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KG5vZGUueCwgbm9kZS55IC0gNDYsICdcdTI2MDUgSGFydmVzdCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzNhMjIwNCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2ViZDA3YycsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMyk7XG4gICAgfSBlbHNlIGlmIChub2RlLnR5cGUgPT09ICdwb3J0Jykge1xuICAgICAgaGFydmVzdEJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQobm9kZS54LCBub2RlLnkgLSA1NCwgJ1x1MjY5MSBHT0FMIFBPUlQnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ01lZGlldmFsU2hhcnAsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjZkZScsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzhmMjQyNCcsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAzIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMyk7XG4gICAgfVxuXG4gICAgdGhpcy5ub2RlVmlzdWFscy5zZXQobm9kZS5pZCwgeyBub2RlLCBzcHJpdGUsIHJpbmcsIGxhYmVsQmcsIGxhYmVsVGV4dCwgaGFydmVzdEJhZGdlIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB0ZXh0dXJlS2V5Rm9yTm9kZShub2RlOiBNYXBOb2RlKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKG5vZGUudHlwZSkge1xuICAgICAgY2FzZSAnZm9ydHJlc3MnOlxuICAgICAgICByZXR1cm4gJ2ZvcnRpZmllZF90b3duJztcbiAgICAgIGNhc2UgJ3ZhbGxleSc6XG4gICAgICAgIHJldHVybiAndmFsbGV5X2Zhcm0nO1xuICAgICAgY2FzZSAnZm9yZXN0JzpcbiAgICAgICAgcmV0dXJuICdmb3Jlc3RfY2FtcCc7XG4gICAgICBjYXNlICdiZWFjb24nOlxuICAgICAgY2FzZSAnYnJpZGdlJzpcbiAgICAgICAgcmV0dXJuICdiZWFjb25fdG93ZXInO1xuICAgICAgY2FzZSAncG9ydCc6XG4gICAgICAgIHJldHVybiAnZGVzdGluYXRpb25fcG9ydCc7XG4gICAgICBjYXNlICdzdGFydCc6XG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gJ2ZvcnRpZmllZF90b3duJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwQ2FtZXJhSW5wdXQoKTogdm9pZCB7XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFkgPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiA4KSB7XG4gICAgICAgIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRyYWdNb3ZlZCkge1xuICAgICAgICBjb25zdCB6b29tID0gdGhpcy5jYW1lcmFzLm1haW4uem9vbTtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IHRoaXMuY2FtU3RhcnRYIC0gZHggLyB6b29tO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZID0gdGhpcy5jYW1TdGFydFkgLSBkeSAvIHpvb207XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oXG4gICAgICAnd2hlZWwnLFxuICAgICAgKF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgX2dvczogdW5rbm93biwgX2R4OiBudW1iZXIsIGRlbHRhWTogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBkZWx0YVkgPiAwID8gLTAuMDggOiAwLjA4O1xuICAgICAgICB0aGlzLnVzZXJab29tT2Zmc2V0ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy51c2VyWm9vbU9mZnNldCArIHN0ZXAsIC0wLjE1LCAwLjQ1KTtcbiAgICAgICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICAgIH0sXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gRml0IGZ1bGwgbWFwIHdpZHRoIG9uIGxhbmRzY2FwZS9kZXNrdG9wIHNvIGJvdGggQm91cmctZCdPdWVzdCBhbmQgUG9ydC1kZS1sYS1NZXIgYXJlIHZpc2libGU7XG4gICAgLy8gem9vbSBjbG9zZXIgb24gcG9ydHJhaXQgcGhvbmVzIHNvIGljb25zIHJlbWFpbiBjb21mb3J0YWJseSB0aHVtYi10YXBwYWJsZVxuICAgIGNvbnN0IGZpdFggPSB2dyAvIE1BUF9XSURUSDtcbiAgICBjb25zdCBmaXRZID0gdmggLyBNQVBfSEVJR0hUO1xuICAgIGNvbnN0IGJhc2Vab29tID0gdncgPCA2NDAgPyBNYXRoLm1heChmaXRZLCAwLjgyKSA6IE1hdGgubWF4KGZpdFgsIGZpdFkgKiAwLjg4KTtcbiAgICBjYW0uc2V0Wm9vbShQaGFzZXIuTWF0aC5DbGFtcChiYXNlWm9vbSArIHRoaXMudXNlclpvb21PZmZzZXQsIDAuNDUsIDEuMzUpKTtcbiAgfVxuXG4gIHB1YmxpYyBjZW50ZXJDYW1lcmFPbkNvbHVtbihpbnN0YW50ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGlmIChpbnN0YW50KSB7XG4gICAgICBjYW0uY2VudGVyT24odGhpcy5zaW0uY29sdW1uLnggKyAxODAsIHRoaXMuc2ltLmNvbHVtbi55KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY2FtLnBhbih0aGlzLnNpbS5jb2x1bW4ueCArIDExMCwgdGhpcy5zaW0uY29sdW1uLnksIDQyMCwgJ1NpbmUuZWFzZUluT3V0Jyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdTdGF0aWNPdmVybGF5cygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuem9uZUdyYXBoaWNzIHx8ICF0aGlzLnJvYWRHcmFwaGljcykgcmV0dXJuO1xuXG4gICAgLy8gMS4gRm9ydGlmaWVkLVRvd24gRGVuaWFsIFpvbmVzIChjcmltc29uL2FtYmVyIHJpbmdzKVxuICAgIHRoaXMuem9uZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgaWYgKG5vZGUudHlwZSA9PT0gJ2ZvcnRyZXNzJyAmJiBub2RlLmRlbmlhbFJhZGl1cykge1xuICAgICAgICBjb25zdCByID0gbm9kZS5kZW5pYWxSYWRpdXM7XG4gICAgICAgIHRoaXMuem9uZUdyYXBoaWNzLmZpbGxTdHlsZSgweGE4MjYyNiwgMC4xNCk7XG4gICAgICAgIHRoaXMuem9uZUdyYXBoaWNzLmZpbGxDaXJjbGUobm9kZS54LCBub2RlLnksIHIpO1xuICAgICAgICB0aGlzLnpvbmVHcmFwaGljcy5saW5lU3R5bGUoMywgMHhhODI2MjYsIDAuNjIpO1xuICAgICAgICB0aGlzLnpvbmVHcmFwaGljcy5zdHJva2VDaXJjbGUobm9kZS54LCBub2RlLnksIHIpO1xuICAgICAgICB0aGlzLnpvbmVHcmFwaGljcy5saW5lU3R5bGUoMS41LCAweGQ4ODgzNiwgMC40NSk7XG4gICAgICAgIHRoaXMuem9uZUdyYXBoaWNzLnN0cm9rZUNpcmNsZShub2RlLngsIG5vZGUueSwgciAtIDEwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBSb2FkIEdyaWRcbiAgICB0aGlzLnJvYWRHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IGN1cnJlbnRJZCA9IHRoaXMuc2ltLmNvbHVtbi5jdXJyZW50Tm9kZUlkO1xuICAgIGNvbnN0IHJlYWNoYWJsZUlkcyA9IG5ldyBTZXQodGhpcy5zaW0uZ2V0TmVpZ2hib3JzKGN1cnJlbnRJZCkubWFwKChuKSA9PiBuLm5vZGUuaWQpKTtcbiAgICBjb25zdCBzZWxlY3RlZElkID0gdGhpcy5zaW0uc2VsZWN0ZWROb2RlSWQ7XG4gICAgY29uc3QgdGFyZ2V0SWQgPSB0aGlzLnNpbS5jb2x1bW4udGFyZ2V0Tm9kZUlkO1xuXG4gICAgZm9yIChjb25zdCBlZGdlIG9mIFJPQURfRURHRVMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5nZXROb2RlKGVkZ2UuZnJvbSk7XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uZ2V0Tm9kZShlZGdlLnRvKTtcbiAgICAgIGNvbnN0IGlzQWN0aXZlUGF0aCA9XG4gICAgICAgIChlZGdlLmZyb20gPT09IGN1cnJlbnRJZCAmJiAoZWRnZS50byA9PT0gc2VsZWN0ZWRJZCB8fCBlZGdlLnRvID09PSB0YXJnZXRJZCkpIHx8XG4gICAgICAgIChlZGdlLnRvID09PSBjdXJyZW50SWQgJiYgKGVkZ2UuZnJvbSA9PT0gc2VsZWN0ZWRJZCB8fCBlZGdlLmZyb20gPT09IHRhcmdldElkKSk7XG4gICAgICBjb25zdCBpc1JlYWNoYWJsZSA9XG4gICAgICAgIHRoaXMuc2ltLmNvbHVtbi5tb2RlID09PSAnaWRsZScgJiZcbiAgICAgICAgKChlZGdlLmZyb20gPT09IGN1cnJlbnRJZCAmJiByZWFjaGFibGVJZHMuaGFzKGVkZ2UudG8pKSB8fFxuICAgICAgICAgIChlZGdlLnRvID09PSBjdXJyZW50SWQgJiYgcmVhY2hhYmxlSWRzLmhhcyhlZGdlLmZyb20pKSk7XG5cbiAgICAgIGNvbnN0IGNyb3NzZXNEZW5pYWwgPSB0aGlzLnNpbS5lZGdlQ3Jvc3Nlc0RlbmlhbFpvbmUoYSwgYik7XG5cbiAgICAgIGlmIChpc0FjdGl2ZVBhdGgpIHtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVN0eWxlKDcsIGNyb3NzZXNEZW5pYWwgPyAweGM0MzUyZCA6IDB4ZGNhNDMyLCAwLjkyKTtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVUbyhiLngsIGIueSk7XG4gICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgIH0gZWxzZSBpZiAoaXNSZWFjaGFibGUpIHtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVN0eWxlKDUsIGNyb3NzZXNEZW5pYWwgPyAweGI2M2QzNCA6IDB4NWM3YzQwLCAwLjc4KTtcbiAgICAgICAgdGhpcy5kcmF3RGFzaGVkTGluZSh0aGlzLnJvYWRHcmFwaGljcywgYS54LCBhLnksIGIueCwgYi55LCAxNCwgOCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnJvYWRHcmFwaGljcy5saW5lU3R5bGUoMy41LCAweDVhNDIyOCwgMC40NSk7XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUodGhpcy5yb2FkR3JhcGhpY3MsIGEueCwgYS55LCBiLngsIGIueSwgMTAsIDgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFVwZGF0ZSBOb2RlIEhpZ2hsaWdodHMgJiBIYXJ2ZXN0IEJhZGdlc1xuICAgIGZvciAoY29uc3QgW2lkLCB2aXNdIG9mIHRoaXMubm9kZVZpc3VhbHMuZW50cmllcygpKSB7XG4gICAgICBjb25zdCBpc0N1cnJlbnQgPSBpZCA9PT0gY3VycmVudElkO1xuICAgICAgY29uc3QgaXNSZWFjaGFibGUgPSB0aGlzLnNpbS5jb2x1bW4ubW9kZSA9PT0gJ2lkbGUnICYmIHJlYWNoYWJsZUlkcy5oYXMoaWQpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGlkID09PSBzZWxlY3RlZElkO1xuXG4gICAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICB2aXMucmluZy5zZXRGaWxsU3R5bGUoMHhlOGJjNTIsIDAuMzQpO1xuICAgICAgICB2aXMucmluZy5zZXRTdHJva2VTdHlsZSg0LCAweDhmMjQyNCwgMSk7XG4gICAgICAgIHZpcy5yaW5nLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKGlzUmVhY2hhYmxlKSB7XG4gICAgICAgIGNvbnN0IGlzRGFuZ2VyID0gdmlzLm5vZGUudHlwZSA9PT0gJ2ZvcnRyZXNzJztcbiAgICAgICAgdmlzLnJpbmcuc2V0RmlsbFN0eWxlKGlzRGFuZ2VyID8gMHhjMjNjMzIgOiAweGRjYTgzYiwgMC4yKTtcbiAgICAgICAgdmlzLnJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgaXNEYW5nZXIgPyAweDljMjIyMiA6IDB4Yzg5NjM0LCAwLjkpO1xuICAgICAgICB2aXMucmluZy5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIGlmIChpc0N1cnJlbnQpIHtcbiAgICAgICAgdmlzLnJpbmcuc2V0RmlsbFN0eWxlKDB4NGY3ZDQ1LCAwLjE4KTtcbiAgICAgICAgdmlzLnJpbmcuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDNiNjkzNSwgMC44NSk7XG4gICAgICAgIHZpcy5yaW5nLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMucmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHZpcy5oYXJ2ZXN0QmFkZ2UgJiYgdmlzLm5vZGUudHlwZSA9PT0gJ3ZhbGxleScpIHtcbiAgICAgICAgY29uc3QgaGFydmVzdGVkID0gdGhpcy5zaW0uaGFydmVzdGVkTm9kZXMuaGFzKGlkKTtcbiAgICAgICAgdmlzLmhhcnZlc3RCYWRnZS5zZXRWaXNpYmxlKCFoYXJ2ZXN0ZWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFwcGx5IHN1YnRsZSBzZWFzb25hbCB0aW50IHRvIG1hcCBiYWNrZ3JvdW5kXG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5zaW0uZ2V0U2Vhc29uKCk7XG4gICAgdGhpcy5tYXBCZy5zZXRUaW50KHNlYXNvbi50aW50SGV4KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZExpbmUoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXIsXG4gICAgZGFzaExlbjogbnVtYmVyLFxuICAgIGdhcExlbjogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdCh4MiAtIHgxLCB5MiAtIHkxKTtcbiAgICBjb25zdCBzdGVwcyA9IE1hdGguZmxvb3IoZGlzdCAvIChkYXNoTGVuICsgZ2FwTGVuKSk7XG4gICAgY29uc3QgZHggPSAoeDIgLSB4MSkgLyBkaXN0O1xuICAgIGNvbnN0IGR5ID0gKHkyIC0geTEpIC8gZGlzdDtcblxuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgY29uc3Qgc3RhcnQgPSBpICogKGRhc2hMZW4gKyBnYXBMZW4pO1xuICAgICAgY29uc3QgZW5kID0gTWF0aC5taW4oc3RhcnQgKyBkYXNoTGVuLCBkaXN0KTtcbiAgICAgIGcubW92ZVRvKHgxICsgZHggKiBzdGFydCwgeTEgKyBkeSAqIHN0YXJ0KTtcbiAgICAgIGcubGluZVRvKHgxICsgZHggKiBlbmQsIHkxICsgZHkgKiBlbmQpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gZGVsdGEgLyAxMDAwO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBUaWNrIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS50aWNrKGR0KTtcblxuICAgIC8vIFVwZGF0ZSBXYWdvbiBDb2x1bW4gcG9zaXRpb24gJiBzdWJ0bGUgbWFyY2ggYW5pbWF0aW9uXG4gICAgY29uc3QgY29sID0gdGhpcy5zaW0uY29sdW1uO1xuICAgIGNvbnN0IGlzTW92aW5nID0gY29sLm1vZGUgPT09ICdtYXJjaGluZycgfHwgY29sLm1vZGUgPT09ICdkdXNrX21hcmNoJztcbiAgICBjb25zdCBib2JZID0gaXNNb3ZpbmcgPyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogKGNvbC5mb3JhZ2VTcHJpbnRMZWdzID4gMCA/IDE1IDogMTApKSAqIDMuNSA6IDA7XG4gICAgdGhpcy5jb2x1bW5Db250YWluZXIuc2V0UG9zaXRpb24oY29sLngsIGNvbC55ICsgYm9iWSk7XG4gICAgdGhpcy5jb2x1bW5TcHJpdGUuc2V0RmxpcFgoIWNvbC5mYWNpbmdSaWdodCk7XG5cbiAgICAvLyBDYW1wZmlyZSBnbG93IGR1cmluZyBEZWZlbnNpdmUgSGFsdFxuICAgIGlmIChjb2wubW9kZSA9PT0gJ2RlZmVuc2l2ZV9oYWx0Jykge1xuICAgICAgdGhpcy5jYW1wZmlyZUdsb3cuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMuY2FtcGZpcmVHbG93LnNldFNjYWxlKDAuOTIgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMTIpICogMC4xNCk7XG4gICAgICB0aGlzLmNvbHVtblNwcml0ZS5zZXRBbHBoYSgwLjg0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jYW1wZmlyZUdsb3cuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLmNvbHVtblNwcml0ZS5zZXRBbHBoYShjb2wuZHVza0FjdGl2ZSA/IDAuNzggOiAxLjApO1xuICAgIH1cblxuICAgIC8vIFNtb290aCB0d2lsaWdodCBkdXNrIHRpbnRcbiAgICBjb25zdCB0YXJnZXREdXNrQWxwaGEgPSBjb2wuZHVza0FjdGl2ZSA/IDAuMzQgOiAwO1xuICAgIGNvbnN0IGN1ckFscGhhID0gdGhpcy5kdXNrT3ZlcmxheS5maWxsQWxwaGE7XG4gICAgdGhpcy5kdXNrT3ZlcmxheS5zZXRGaWxsU3R5bGUoMHgxNjIyNDAsIGN1ckFscGhhICsgKHRhcmdldER1c2tBbHBoYSAtIGN1ckFscGhhKSAqIE1hdGgubWluKDEsIGR0ICogNCkpO1xuXG4gICAgLy8gUmVkcmF3IGR5bmFtaWMgSG9yc2UtRm9kZGVyIEZvcmFnaW5nIFJhZGl1cyBhcm91bmQgY29sdW1uXG4gICAgdGhpcy5kcmF3Rm9yYWdpbmdSYWRpdXMoKTtcblxuICAgIC8vIFVwZGF0ZSBQYXRyb2wgUmlkZXJzICYgSGlsbHRvcCBCZWFjb24gU21va2VcbiAgICB0aGlzLnVwZGF0ZVBhdHJvbEFuZFNtb2tlKGR0KTtcblxuICAgIC8vIEdlbnRseSBrZWVwIGNvbHVtbiBpbiB2aWV3IHdoaWxlIG1hcmNoaW5nXG4gICAgaWYgKGlzTW92aW5nICYmICF0aGlzLmlzRHJhZ2dpbmcpIHtcbiAgICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgICAgY29uc3QgdGFyZ2V0U2Nyb2xsWCA9IGNvbC54IC0gY2FtLndpZHRoIC8gKDIgKiBjYW0uem9vbSk7XG4gICAgICBjb25zdCB0YXJnZXRTY3JvbGxZID0gY29sLnkgLSBjYW0uaGVpZ2h0IC8gKDIgKiBjYW0uem9vbSk7XG4gICAgICBjYW0uc2Nyb2xsWCArPSAodGFyZ2V0U2Nyb2xsWCAtIGNhbS5zY3JvbGxYKSAqIE1hdGgubWluKDEsIGR0ICogMS44KTtcbiAgICAgIGNhbS5zY3JvbGxZICs9ICh0YXJnZXRTY3JvbGxZIC0gY2FtLnNjcm9sbFkpICogTWF0aC5taW4oMSwgZHQgKiAxLjgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0ZvcmFnaW5nUmFkaXVzKCk6IHZvaWQge1xuICAgIHRoaXMuZm9yYWdlR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBjb25zdCBjb2wgPSB0aGlzLnNpbS5jb2x1bW47XG4gICAgY29uc3QgcHVsc2UgPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMi41KSAqIDM7XG4gICAgY29uc3QgciA9IGNvbC5mb3JhZ2luZ1JhZGl1c1B4ICsgcHVsc2U7XG5cbiAgICBsZXQgZmlsbENvbG9yID0gMHg1Yzk0NDk7XG4gICAgbGV0IHN0cm9rZUNvbG9yID0gMHhkNmE2Mzg7XG4gICAgbGV0IGZpbGxBbHBoYSA9IDAuMTM7XG5cbiAgICBpZiAoY29sLmR1c2tBY3RpdmUpIHtcbiAgICAgIGZpbGxDb2xvciA9IDB4NDU2NmEzO1xuICAgICAgc3Ryb2tlQ29sb3IgPSAweDhmYjRlYjtcbiAgICAgIGZpbGxBbHBoYSA9IDAuMTY7XG4gICAgfSBlbHNlIGlmIChjb2wuaW5EZW5pYWxab25lKSB7XG4gICAgICBmaWxsQ29sb3IgPSAweGM5NWEyYjtcbiAgICAgIHN0cm9rZUNvbG9yID0gMHhjOTMyMjg7XG4gICAgICBmaWxsQWxwaGEgPSAwLjE0O1xuICAgIH0gZWxzZSBpZiAoY29sLmZvcmFnZVNwcmludExlZ3MgPiAwKSB7XG4gICAgICBmaWxsQ29sb3IgPSAweGU1YjIzYTtcbiAgICAgIHN0cm9rZUNvbG9yID0gMHhmZmYwYTg7XG4gICAgICBmaWxsQWxwaGEgPSAwLjE4O1xuICAgIH1cblxuICAgIHRoaXMuZm9yYWdlR3JhcGhpY3MuZmlsbFN0eWxlKGZpbGxDb2xvciwgZmlsbEFscGhhKTtcbiAgICB0aGlzLmZvcmFnZUdyYXBoaWNzLmZpbGxDaXJjbGUoY29sLngsIGNvbC55LCByKTtcbiAgICB0aGlzLmZvcmFnZUdyYXBoaWNzLmxpbmVTdHlsZSgzLCBzdHJva2VDb2xvciwgMC44Mik7XG4gICAgdGhpcy5mb3JhZ2VHcmFwaGljcy5zdHJva2VDaXJjbGUoY29sLngsIGNvbC55LCByKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGF0cm9sQW5kU21va2UoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHBhdHJvbCA9IHRoaXMuc2ltLnBhdHJvbDtcbiAgICBpZiAocGF0cm9sLmFjdGl2ZSkge1xuICAgICAgY29uc3QgZm9ydCA9IHRoaXMuc2ltLmdldE5vZGUocGF0cm9sLnNvdXJjZUZvcnRJZCk7XG4gICAgICBjb25zdCB0ID0gMSAtIE1hdGgubWF4KDAsIHBhdHJvbC5ldGFTZWNvbmRzIC8gcGF0cm9sLm1heEV0YVNlY29uZHMpO1xuICAgICAgY29uc3QgcHggPSBmb3J0LnggKyAodGhpcy5zaW0uY29sdW1uLnggLSBmb3J0LngpICogdDtcbiAgICAgIGNvbnN0IHB5ID0gZm9ydC55ICsgKHRoaXMuc2ltLmNvbHVtbi55IC0gZm9ydC55KSAqIHQ7XG4gICAgICB0aGlzLnBhdHJvbFNwcml0ZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5wYXRyb2xTcHJpdGUuc2V0UG9zaXRpb24ocHgsIHB5ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDE0KSAqIDIuNSk7XG4gICAgICB0aGlzLnBhdHJvbFNwcml0ZS5zZXRGbGlwWCh0aGlzLnNpbS5jb2x1bW4ueCA+IGZvcnQueCk7XG5cbiAgICAgIC8vIEVtaXQgcmlzaW5nIGhpbGx0b3AgYmVhY29uIHNtb2tlIHB1ZmZzXG4gICAgICB0aGlzLnNtb2tlVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5zbW9rZVRpbWVyID49IDAuMTgpIHtcbiAgICAgICAgdGhpcy5zbW9rZVRpbWVyID0gMDtcbiAgICAgICAgY29uc3QgYmVhY29uID0gdGhpcy5zaW0uZ2V0Tm9kZShwYXRyb2wuYmVhY29uTm9kZUlkKTtcbiAgICAgICAgY29uc3QgcHVmZiA9IHRoaXMuYWRkXG4gICAgICAgICAgLmNpcmNsZShiZWFjb24ueCArIFBoYXNlci5NYXRoLkJldHdlZW4oLTgsIDgpLCBiZWFjb24ueSAtIDM4LCBQaGFzZXIuTWF0aC5CZXR3ZWVuKDksIDE1KSwgMHg0YjQyMzksIDAuNzIpXG4gICAgICAgICAgLnNldERlcHRoKDE4KTtcbiAgICAgICAgdGhpcy5zbW9rZVB1ZmZzLnB1c2goe1xuICAgICAgICAgIGNpcmNsZTogcHVmZixcbiAgICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEyLCAyNCksXG4gICAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMzYsIC0yNCksXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAxLjksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBhdHJvbFNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZXhpc3Rpbmcgc21va2UgcHVmZnNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zbW9rZVB1ZmZzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5zbW9rZVB1ZmZzW2ldO1xuICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUpIHtcbiAgICAgICAgcC5jaXJjbGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnNtb2tlUHVmZnMuc3BsaWNlKGksIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcC5jaXJjbGUueCArPSBwLnZ4ICogZHQ7XG4gICAgICAgIHAuY2lyY2xlLnkgKz0gcC52eSAqIGR0O1xuICAgICAgICBjb25zdCByYXRpbyA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgICAgcC5jaXJjbGUuc2V0U2NhbGUoMSArIHJhdGlvICogMS40KTtcbiAgICAgICAgcC5jaXJjbGUuc2V0QWxwaGEoKDEgLSByYXRpbykgKiAwLjcyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdNZWRpZXZhbFNoYXJwLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMjQxNDA2JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMjQpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGxhYmVsLFxuICAgICAgeTogeSAtIDQ4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTUwMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGxhYmVsLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQ29uY2VwdEVudHJ5LCBDb25jZXB0SWQsIE1hcE5vZGUsIFJvYWRFZGdlLCBTZWFzb25JbmZvIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFQX1dJRFRIID0gMjA0ODtcbmV4cG9ydCBjb25zdCBNQVBfSEVJR0hUID0gMTAyNDtcblxuLyoqXG4gKiAxNCBoYW5kLXBsYWNlZCBjYW1wYWlnbiBub2RlcyBhbGlnbmVkIHRvIHRoZSBuYXR1cmFsIHRvcG9ncmFwaHkgb2YgdGFwZXN0cnlfbWFwLnBuZ1xuICogKHJpdmVycywgc3RvbmUgYnJpZGdlcywgZ29sZGVuIHdoZWF0IHZhbGxleXMsIHdvb2RsYW5kcywgaGlsbHMsIGFuZCBlYXN0ZXJuIHBvcnQpLlxuICogQWxsIHBsYWNlIGFuZCBjb21tYW5kZXIgbmFtZXMgYXJlIG9yaWdpbmFsIGZpY3Rpb25hbCAxMzcwcy1zdHlsZSBGcmVuY2ggbmFtZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBNQVBfTk9ERVM6IE1hcE5vZGVbXSA9IFtcbiAge1xuICAgIGlkOiAnYm91cmdfb3Vlc3QnLFxuICAgIG5hbWU6IFwiQm91cmctZCdPdWVzdFwiLFxuICAgIHR5cGU6ICdzdGFydCcsXG4gICAgeDogMjEwLFxuICAgIHk6IDU1MCxcbiAgICBkZXNjcmlwdGlvbjogJ1dlc3Rlcm4gc3RhZ2luZyB0b3duIHdoZXJlIHlvdXIgYmFnZ2FnZSB3YWdvbnMgYW5kIGNhdmFscnkgYXNzZW1ibGUgZm9yIHRoZSBhdXR1bW4gY2FtcGFpZ24uJyxcbiAgICBpY29uU2NhbGU6IDAuNDgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JvaXNfdmVydCcsXG4gICAgbmFtZTogJ0JvaXMtVmVydCcsXG4gICAgdHlwZTogJ2ZvcmVzdCcsXG4gICAgeDogNDMwLFxuICAgIHk6IDM1MCxcbiAgICBkZXNjcmlwdGlvbjogJ1NoZWx0ZXJlZCBvYWsgd29vZGxhbmQgcmljaCBpbiBkcnkgZmlyZXdvb2QgYW5kIHRyZWUtbGluZSBjb3ZlciBhZ2FpbnN0IGhpbGx0b3Agc2NvdXRzLicsXG4gICAgaGFydmVzdEJvbnVzOiB7IGZvZGRlcjogOCwgcHJvdmlzaW9uczogNiwgZmlyZXdvb2Q6IDI2IH0sXG4gICAgaWNvblNjYWxlOiAwLjQ4LFxuICB9LFxuICB7XG4gICAgaWQ6ICd2YWxfZG9yJyxcbiAgICBuYW1lOiBcIlZhbC1kJ09yXCIsXG4gICAgdHlwZTogJ3ZhbGxleScsXG4gICAgeDogNTE1LFxuICAgIHk6IDYyNSxcbiAgICBkZXNjcmlwdGlvbjogJ1VucGx1bmRlcmVkIHJpdmVyc2lkZSB3aGVhdCB2YWxsZXkuIERpdmVydGluZyB3YWdvbnMgaGVyZSBzZWN1cmVzIGdyYWluIGFuZCBzcGFya3MgYSBGb3JhZ2UgU3ByaW50IScsXG4gICAgaGFydmVzdEJvbnVzOiB7IGZvZGRlcjogMzYsIHByb3Zpc2lvbnM6IDI4LCBmaXJld29vZDogMTIgfSxcbiAgICBpY29uU2NhbGU6IDAuNTAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZvcnRfZ3JpcycsXG4gICAgbmFtZTogJ0ZvcnQtbGUtR3JpcycsXG4gICAgdHlwZTogJ2ZvcnRyZXNzJyxcbiAgICB4OiA2NTAsXG4gICAgeTogNDEwLFxuICAgIGRlc2NyaXB0aW9uOiBcIlN0cm9uZ2hvbGQgZ2Fycmlzb25lZCBieSBDb25zdGFibGUgVGhpYmF1bHQgZGUgVmFsb2lzLiBTdXJyb3VuZGluZyBmYXJtcyBhcmUgY2xlYXJlZFx1MjAxNGZvcmFnaW5nIGhlcmUgaXMgZGVuaWVkLlwiLFxuICAgIGRlbmlhbFJhZGl1czogMTc1LFxuICAgIGljb25TY2FsZTogMC41MixcbiAgfSxcbiAge1xuICAgIGlkOiAncG9udF9zdWQnLFxuICAgIG5hbWU6ICdQb250LWR1LVN1ZCcsXG4gICAgdHlwZTogJ2JyaWRnZScsXG4gICAgeDogODEwLFxuICAgIHk6IDYyNSxcbiAgICBkZXNjcmlwdGlvbjogJ0xvd2VyIHN0b25lIGFyY2ggYnJpZGdlIG92ZXIgdGhlIHJpdmVyLCB3YXRjaGVkIGJ5IGEgbmVhcmJ5IHJpZGdlIGJlYWNvbi4nLFxuICAgIGljb25TY2FsZTogMC40NCxcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9pc19ub3JkJyxcbiAgICBuYW1lOiAnRm9yXHUwMEVBdC1kdS1Ob3JkJyxcbiAgICB0eXBlOiAnZm9yZXN0JyxcbiAgICB4OiA3ODUsXG4gICAgeTogMjIwLFxuICAgIGRlc2NyaXB0aW9uOiAnSGlnaCBub3J0aGVybiB0aW1iZXJsaW5lIGJ5cGFzc2luZyBGb3J0LWxlLUdyaXMuIExvbmdlciB0cmVrLCBidXQgYWJ1bmRhbnQgZmlyZXdvb2QgYW5kIHNoZWx0ZXIuJyxcbiAgICBoYXJ2ZXN0Qm9udXM6IHsgZm9kZGVyOiAxMCwgcHJvdmlzaW9uczogNiwgZmlyZXdvb2Q6IDI4IH0sXG4gICAgaWNvblNjYWxlOiAwLjQ4LFxuICB9LFxuICB7XG4gICAgaWQ6ICd2YWxfYmxlcycsXG4gICAgbmFtZTogJ1ZhdXgtZGVzLUJsXHUwMEU5cycsXG4gICAgdHlwZTogJ3ZhbGxleScsXG4gICAgeDogMTA2MCxcbiAgICB5OiAzNDUsXG4gICAgZGVzY3JpcHRpb246ICdCcm9hZCBnb2xkZW4gaGFydmVzdCBiYXNpbiB0dWNrZWQgYWJvdmUgdGhlIGNlbnRyYWwgcml2ZXIgYmVuZC4gUmljaCBob3JzZSBmb2RkZXIgYW5kIGJyZWFkIGdyYWluLicsXG4gICAgaGFydmVzdEJvbnVzOiB7IGZvZGRlcjogMzgsIHByb3Zpc2lvbnM6IDMwLCBmaXJld29vZDogMTIgfSxcbiAgICBpY29uU2NhbGU6IDAuNTAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RvdXJfZ3VldCcsXG4gICAgbmFtZTogJ1RvdXItZHUtR3VldCcsXG4gICAgdHlwZTogJ2JlYWNvbicsXG4gICAgeDogMTA5NSxcbiAgICB5OiA2ODUsXG4gICAgZGVzY3JpcHRpb246ICdIaWxsdG9wIHN0b25lIHdhdGNodG93ZXIgb3Zlcmxvb2tpbmcgdGhlIHNvdXRoZXJuIHJvYWQuIFNtb2tlIHNpZ25hbHMgaGVyZSB3YXJuIG9mIGFwcHJvYWNoaW5nIHBhdHJvbHMuJyxcbiAgICBpY29uU2NhbGU6IDAuNDYsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BvbnRfbm9yZCcsXG4gICAgbmFtZTogJ1BvbnQtc3VyLUxvaXInLFxuICAgIHR5cGU6ICdicmlkZ2UnLFxuICAgIHg6IDEyMjUsXG4gICAgeTogNDU1LFxuICAgIGRlc2NyaXB0aW9uOiAnQ2VudHJhbCBzdG9uZSBicmlkZ2UgY3Jvc3NpbmcgdGhlIHN3aWZ0IHNsYXRlLWJsdWUgcml2ZXIgdG93YXJkIHRoZSBlYXN0ZXJuIG1hcmNoZXMuJyxcbiAgICBpY29uU2NhbGU6IDAuNDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3ZhbF9oYXV0JyxcbiAgICBuYW1lOiAnTWlyZS1WYWxsXHUwMEU5ZScsXG4gICAgdHlwZTogJ3ZhbGxleScsXG4gICAgeDogMTM4MCxcbiAgICB5OiAyMDUsXG4gICAgZGVzY3JpcHRpb246ICdRdWlldCB1cGxhbmQgdmFsbGV5IHVudG91Y2hlZCBieSBzY29yY2hlZC1lYXJ0aCByYWlkcy4gSWRlYWwgZm9yIGEgbGF0ZS1zZWFzb24gRm9yYWdlIFNwcmludC4nLFxuICAgIGhhcnZlc3RCb251czogeyBmb2RkZXI6IDM2LCBwcm92aXNpb25zOiAyOCwgZmlyZXdvb2Q6IDE0IH0sXG4gICAgaWNvblNjYWxlOiAwLjUwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaGF0ZWF1X25vaXInLFxuICAgIG5hbWU6ICdDaFx1MDBFMnRlYXUtTm9pcicsXG4gICAgdHlwZTogJ2ZvcnRyZXNzJyxcbiAgICB4OiAxMzY1LFxuICAgIHk6IDU5NSxcbiAgICBkZXNjcmlwdGlvbjogXCJDb25zdGFibGUgVGhpYmF1bHQncyBtYWluIGNlbnRyYWwgYmFzdGlvbi4gUGF0cm9sIHJpZGVycyBzb3J0aWUgZnJlcXVlbnRseSBhY3Jvc3MgaXRzIGNyaW1zb24gZGVuaWFsIHpvbmUuXCIsXG4gICAgZGVuaWFsUmFkaXVzOiAyMzAsXG4gICAgaWNvblNjYWxlOiAwLjU0LFxuICB9LFxuICB7XG4gICAgaWQ6ICdib2lzX2VzdCcsXG4gICAgbmFtZTogXCJCb2lzLWQnRXN0XCIsXG4gICAgdHlwZTogJ2ZvcmVzdCcsXG4gICAgeDogMTYyNSxcbiAgICB5OiAzNTAsXG4gICAgZGVzY3JpcHRpb246ICdEZW5zZSBlYXN0ZXJuIHBpbmUtYW5kLW9hayBncm92ZSBwcm92aWRpbmcgcXVpZXQgZHVzayBzdGFnaW5nIGJlZm9yZSB0aGUgZmluYWwgcHVzaCB0byB0aGUgY29hc3QuJyxcbiAgICBoYXJ2ZXN0Qm9udXM6IHsgZm9kZGVyOiAxMCwgcHJvdmlzaW9uczogOCwgZmlyZXdvb2Q6IDI2IH0sXG4gICAgaWNvblNjYWxlOiAwLjQ4LFxuICB9LFxuICB7XG4gICAgaWQ6ICd0b3VyX2ZlcicsXG4gICAgbmFtZTogJ1RvdXItZGUtRmVyJyxcbiAgICB0eXBlOiAnZm9ydHJlc3MnLFxuICAgIHg6IDE1ODUsXG4gICAgeTogNjYwLFxuICAgIGRlc2NyaXB0aW9uOiAnU291dGhlcm4gY29hc3RhbCBndWFyZCBmb3J0cmVzcyBkZW55aW5nIGZvcmFnZSBhbG9uZyB0aGUgZGlyZWN0IHNvdXRoZXJuIHJvYWQgdG8gdGhlIGhhcmJvci4nLFxuICAgIGRlbmlhbFJhZGl1czogMjAwLFxuICAgIGljb25TY2FsZTogMC41MCxcbiAgfSxcbiAge1xuICAgIGlkOiAncG9ydF9tZXInLFxuICAgIG5hbWU6ICdQb3J0LWRlLWxhLU1lcicsXG4gICAgdHlwZTogJ3BvcnQnLFxuICAgIHg6IDE4NDAsXG4gICAgeTogNTEwLFxuICAgIGRlc2NyaXB0aW9uOiAnRm9ydGlmaWVkIGNvYXN0YWwgZXh0cmFjdGlvbiBwb3J0ISBSZWFjaCB0aGUgaGFyYm9yIHdpdGggeW91ciBtYXJjaCBjb2x1bW4gaW50YWN0IHRvIGNvbXBsZXRlIHRoZSBjYW1wYWlnbi4nLFxuICAgIGljb25TY2FsZTogMC41OCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBST0FEX0VER0VTOiBSb2FkRWRnZVtdID0gW1xuICAvLyBGcm9tIEJvdXJnLWQnT3Vlc3RcbiAgeyBmcm9tOiAnYm91cmdfb3Vlc3QnLCB0bzogJ2JvaXNfdmVydCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2ZvcmVzdCcgfSxcbiAgeyBmcm9tOiAnYm91cmdfb3Vlc3QnLCB0bzogJ3ZhbF9kb3InLCBkYXlzOiAyLCBjb25kaXRpb246ICd2YWxsZXknIH0sXG4gIHsgZnJvbTogJ2JvdXJnX291ZXN0JywgdG86ICdmb3J0X2dyaXMnLCBkYXlzOiAyLCBjb25kaXRpb246ICdjb2JibGUnIH0sXG4gIC8vIFdlc3Rlcm4gc2VjdG9yXG4gIHsgZnJvbTogJ2JvaXNfdmVydCcsIHRvOiAnYm9pc19ub3JkJywgZGF5czogMiwgY29uZGl0aW9uOiAnZm9yZXN0JyB9LFxuICB7IGZyb206ICdib2lzX3ZlcnQnLCB0bzogJ2ZvcnRfZ3JpcycsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2NvYmJsZScgfSxcbiAgeyBmcm9tOiAndmFsX2RvcicsIHRvOiAnZm9ydF9ncmlzJywgZGF5czogMiwgY29uZGl0aW9uOiAnY29iYmxlJyB9LFxuICB7IGZyb206ICd2YWxfZG9yJywgdG86ICdwb250X3N1ZCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2JyaWRnZScgfSxcbiAgeyBmcm9tOiAnZm9ydF9ncmlzJywgdG86ICdwb250X3N1ZCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2JyaWRnZScgfSxcbiAgeyBmcm9tOiAnZm9ydF9ncmlzJywgdG86ICd2YWxfYmxlcycsIGRheXM6IDIsIGNvbmRpdGlvbjogJ3ZhbGxleScgfSxcbiAgLy8gQ2VudHJhbCBzZWN0b3JcbiAgeyBmcm9tOiAnYm9pc19ub3JkJywgdG86ICd2YWxfYmxlcycsIGRheXM6IDIsIGNvbmRpdGlvbjogJ3ZhbGxleScgfSxcbiAgeyBmcm9tOiAncG9udF9zdWQnLCB0bzogJ3RvdXJfZ3VldCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2NvYmJsZScgfSxcbiAgeyBmcm9tOiAncG9udF9zdWQnLCB0bzogJ3BvbnRfbm9yZCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2JyaWRnZScgfSxcbiAgeyBmcm9tOiAndmFsX2JsZXMnLCB0bzogJ3BvbnRfbm9yZCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2JyaWRnZScgfSxcbiAgeyBmcm9tOiAndmFsX2JsZXMnLCB0bzogJ3ZhbF9oYXV0JywgZGF5czogMiwgY29uZGl0aW9uOiAndmFsbGV5JyB9LFxuICAvLyBFYXN0ZXJuIGNyb3NzaW5nc1xuICB7IGZyb206ICd0b3VyX2d1ZXQnLCB0bzogJ2NoYXRlYXVfbm9pcicsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2NvYmJsZScgfSxcbiAgeyBmcm9tOiAncG9udF9ub3JkJywgdG86ICdjaGF0ZWF1X25vaXInLCBkYXlzOiAyLCBjb25kaXRpb246ICdjb2JibGUnIH0sXG4gIHsgZnJvbTogJ3BvbnRfbm9yZCcsIHRvOiAndmFsX2hhdXQnLCBkYXlzOiAyLCBjb25kaXRpb246ICd2YWxsZXknIH0sXG4gIHsgZnJvbTogJ3BvbnRfbm9yZCcsIHRvOiAnYm9pc19lc3QnLCBkYXlzOiAyLCBjb25kaXRpb246ICdmb3Jlc3QnIH0sXG4gIHsgZnJvbTogJ3ZhbF9oYXV0JywgdG86ICdib2lzX2VzdCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2ZvcmVzdCcgfSxcbiAgeyBmcm9tOiAnY2hhdGVhdV9ub2lyJywgdG86ICdib2lzX2VzdCcsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2ZvcmVzdCcgfSxcbiAgeyBmcm9tOiAnY2hhdGVhdV9ub2lyJywgdG86ICd0b3VyX2ZlcicsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2NvYmJsZScgfSxcbiAgLy8gRmluYWwgYXBwcm9hY2hlcyB0byBQb3J0LWRlLWxhLU1lclxuICB7IGZyb206ICdib2lzX2VzdCcsIHRvOiAncG9ydF9tZXInLCBkYXlzOiAyLCBjb25kaXRpb246ICdjb2JibGUnIH0sXG4gIHsgZnJvbTogJ2NoYXRlYXVfbm9pcicsIHRvOiAncG9ydF9tZXInLCBkYXlzOiAzLCBjb25kaXRpb246ICdjb2JibGUnIH0sXG4gIHsgZnJvbTogJ3RvdXJfZmVyJywgdG86ICdwb3J0X21lcicsIGRheXM6IDIsIGNvbmRpdGlvbjogJ2NvYmJsZScgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTRUFTT05TOiBTZWFzb25JbmZvW10gPSBbXG4gIHtcbiAgICBuYW1lOiAnTGF0ZSBTdW1tZXInLFxuICAgIHdlYXRoZXJMYWJlbDogJ0RyeSBSb2FkcycsXG4gICAgZm9kZGVyTXVsdGlwbGllcjogMS4wLFxuICAgIGZpcmV3b29kRHJhaW46IDQsXG4gICAgc3BlZWRNdWx0aXBsaWVyOiAxLjAsXG4gICAgdGludEhleDogMHhmZmY4ZWEsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnRWFybHkgQXV0dW1uJyxcbiAgICB3ZWF0aGVyTGFiZWw6ICdEYW1wIFJ1dHMnLFxuICAgIGZvZGRlck11bHRpcGxpZXI6IDEuMTUsXG4gICAgZmlyZXdvb2REcmFpbjogNixcbiAgICBzcGVlZE11bHRpcGxpZXI6IDAuOTIsXG4gICAgdGludEhleDogMHhmNGUzYzgsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnTGF0ZSBBdXR1bW4nLFxuICAgIHdlYXRoZXJMYWJlbDogJ011ZGR5IFRyYWNrcycsXG4gICAgZm9kZGVyTXVsdGlwbGllcjogMS4yOCxcbiAgICBmaXJld29vZERyYWluOiA4LFxuICAgIHNwZWVkTXVsdGlwbGllcjogMC44NCxcbiAgICB0aW50SGV4OiAweGRjY2JiMixcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdFYXJseSBXaW50ZXInLFxuICAgIHdlYXRoZXJMYWJlbDogJ0Zyb3N0ICYgTWlyZScsXG4gICAgZm9kZGVyTXVsdGlwbGllcjogMS40LFxuICAgIGZpcmV3b29kRHJhaW46IDExLFxuICAgIHNwZWVkTXVsdGlwbGllcjogMC43NixcbiAgICB0aW50SGV4OiAweGM1Y2NkNixcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTZWFzb25Gb3JEYXkoZGF5OiBudW1iZXIpOiBTZWFzb25JbmZvIHtcbiAgaWYgKGRheSA8PSA1KSByZXR1cm4gU0VBU09OU1swXTtcbiAgaWYgKGRheSA8PSAxMCkgcmV0dXJuIFNFQVNPTlNbMV07XG4gIGlmIChkYXkgPD0gMTUpIHJldHVybiBTRUFTT05TWzJdO1xuICByZXR1cm4gU0VBU09OU1szXTtcbn1cblxuZXhwb3J0IGNvbnN0IENPTkNFUFRTOiBSZWNvcmQ8Q29uY2VwdElkLCBDb25jZXB0RW50cnk+ID0ge1xuICBjaGV2YXVjaGVlOiB7XG4gICAgaWQ6ICdjaGV2YXVjaGVlJyxcbiAgICB0aXRsZTogJ1doYXQgSXMgYSBDaGV2YXVjaFx1MDBFOWU/JyxcbiAgICB0ZXJtOiAnQ2hldmF1Y2hcdTAwRTllIChMb25nLURpc3RhbmNlIFJhaWQpJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBjaGV2YXVjaFx1MDBFOWUgKHNoZXYtb2gtU0hBWSkgd2FzIGEgZmFzdCwgbW91bnRlZCBtaWxpdGFyeSBleHBlZGl0aW9uIGFjcm9zcyBlbmVteSBjb3VudHJ5c2lkZS4gQmVjYXVzZSBtZWRpZXZhbCB3YWdvbnMgY291bGQgb25seSBjYXJyeSBhIGZldyBkYXlzIG9mIGdyYWluLCB0aGUgY29sdW1uIGhhZCB0byBsaXZlIG9mZiBsb2NhbCBmYXJtcyBhcyBpdCBtYXJjaGVkLicsXG4gICAgaGlzdG9yaWNhbENvbnRleHQ6XG4gICAgICAnSW4gdGhlIDEzNzBzLCByYWlkaW5nIGNvbHVtbnMgY3Jvc3NlZCBodW5kcmVkcyBvZiBtaWxlcyBvZiBGcmVuY2ggcm9hZHMuIEtlZXBpbmcgaG9yc2VzIGZlZCBhbmQgc29sZGllcnMgdW5pdGVkXHUyMDE0Y2FsbGVkIENvaGVzaW9uXHUyMDE0d2FzIG9mdGVuIGhhcmRlciB0aGFuIGZpZ2h0aW5nIGEgYmF0dGxlLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdNb2Rlcm4gbG9uZy1oYXVsIGxvZ2lzdGljcyB3b3JrcyB0aGUgc2FtZSB3YXk6IGEgZGVsaXZlcnkgZmxlZXQgb3IgZXhwZWRpdGlvbiBtdXN0IGJ1ZGdldCBmdWVsLCBmb29kLCBhbmQgcmVzdCBzdG9wcyBhbG9uZyBpdHMgcm91dGUsIG5vdCBqdXN0IHRoZSBzdHJhaWdodC1saW5lIGRpc3RhbmNlLicsXG4gIH0sXG4gIGZvcmFnaW5nX3JhZGl1czoge1xuICAgIGlkOiAnZm9yYWdpbmdfcmFkaXVzJyxcbiAgICB0aXRsZTogJ0RhaWx5IEhvcnNlLUZvZGRlciBSYWRpdXMnLFxuICAgIHRlcm06ICdGb3JhZ2luZyBSYWRpdXMnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdUaGUgZ29sZGVuLWdyZWVuIGNpcmNsZSBhcm91bmQgeW91ciB3YWdvbiBjb2x1bW4gc2hvd3MgaG93IGZhciBvdXRyaWRlcnMgY2FuIHJpZGUgaW4gb25lIGRheSB0byBnYXRoZXIgaGF5LCBvYXRzLCBhbmQgd2F0ZXIgZm9yIHRoZSBob3JzZXMuIEEgY29oZXNpdmUsIHdlbGwtZmVkIGNvbHVtbiBoYXMgYSB3aWRlciBmb3JhZ2luZyBjaXJjbGUuJyxcbiAgICBoaXN0b3JpY2FsQ29udGV4dDpcbiAgICAgICdXYXJob3JzZXMgYW5kIGRyYWZ0IG94ZW4gYXRlIHJvdWdobHkgMjAgcG91bmRzIG9mIGdyYWluIGFuZCBncmFzcyBldmVyeSBzaW5nbGUgZGF5LiBJZiBGb2RkZXIgcnVucyBlbXB0eSwgd2Fnb25zIHNsb3cgdG8gYSBjcmF3bCBhbmQgY29sdW1uIENvaGVzaW9uIGRyb3BzIHJhcGlkbHkuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1RoaW5rIG9mIHRoaXMgbGlrZSBhbiBlbGVjdHJpYyB2ZWhpY2xlXFwncyBjaGFyZ2luZyByYW5nZSBvciBhIGhpa2VyXFwncyBkYWlseSB3YXRlciByZWFjaDogeW91ciBvcGVyYXRpbmcgcmFkaXVzIHNocmlua3Mgd2hlbmV2ZXIgcmVzb3VyY2VzIHJ1biBsb3cuJyxcbiAgfSxcbiAgZmFiaWFuX2RlZmVuc2U6IHtcbiAgICBpZDogJ2ZhYmlhbl9kZWZlbnNlJyxcbiAgICB0aXRsZTogJ0ZhYmlhbiBEZWZlbnNlICYgRGVuaWFsIFpvbmVzJyxcbiAgICB0ZXJtOiAnRmFiaWFuIERlZmVuc2UgKFNjb3JjaGVkLUVhcnRoIERlbmlhbCknLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdJbnN0ZWFkIG9mIHJpc2tpbmcgYSBodWdlIG9wZW4gYmF0dGxlLCBDb25zdGFibGUgVGhpYmF1bHQgZGUgVmFsb2lzIGxvY2tzIGdyYWluIGluc2lkZSB3YWxsZWQgdG93bnMgYW5kIGNsZWFycyBuZWFyYnkgZmllbGRzLiBUaG9zZSByZWQgcmluZ3MgYXJlIERlbmlhbCBab25lczogaW5zaWRlIHRoZW0sIHlvdXIgZm9yYWdpbmcgeWllbGRzIGFsbW9zdCBub3RoaW5nIGFuZCBwYXRyb2xzIGhhcmFzcyB5b3VyIHdhZ29ucy4nLFxuICAgIGhpc3RvcmljYWxDb250ZXh0OlxuICAgICAgJ05hbWVkIGFmdGVyIGFuIGFuY2llbnQgUm9tYW4gc3RyYXRlZ3kgb2Ygd2VhcmluZyBkb3duIGFuIGludmFkZXIgdGhyb3VnaCBwYXRpZW5jZSBhbmQgc3VwcGx5IGRlbmlhbCwgdGhpcyBhcHByb2FjaCB0dXJuZWQgZGlzdGFuY2UgYW5kIGh1bmdlciBpbnRvIEZyYW5jZVxcJ3Mgc3Ryb25nZXN0IHdlYXBvbnMgaW4gdGhlIDEzNzBzLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdJbiBwcm9qZWN0IHBsYW5uaW5nIGFuZCByaXNrIG1hbmFnZW1lbnQsIGF2b2lkaW5nIGhpZ2gtZnJpY3Rpb24gYm90dGxlbmVja3NcdTIwMTRldmVuIGlmIGEgZGV0b3VyIGxvb2tzIGxvbmdlciBvbiBwYXBlclx1MjAxNG9mdGVuIHNhdmVzIG1vcmUgdGltZSBhbmQgcmVzb3VyY2VzIHRoYW4gcHVzaGluZyBzdHJhaWdodCB0aHJvdWdoLicsXG4gIH0sXG4gIHZhbGxleV9mb3JhZ2U6IHtcbiAgICBpZDogJ3ZhbGxleV9mb3JhZ2UnLFxuICAgIHRpdGxlOiAnVmFsbGV5IERldG91ciAmIEZvcmFnZSBTcHJpbnQnLFxuICAgIHRlcm06ICdGb3JhZ2UgU3ByaW50JyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnV2hlbiBtYWluIHJvYWRzIGFyZSBkZW5pZWQgb3IgZm9kZGVyIGRpcHMgbG93LCBkaXZlcnRpbmcgaW50byBhbiB1bnBsdW5kZXJlZCBnb2xkZW4gdmFsbGV5IGxldHMgeW91ciB3YWdvbnMgbG9hZCBmcmVzaCBoYXkgYW5kIGJyZWFkLiBXZWxsLWZlZCBob3JzZXMgdGhlbiBzdXJnZSBhaGVhZCB3aXRoIGEgdGVtcG9yYXJ5IEZvcmFnZSBTcHJpbnQgKCs0NSUgbWFyY2ggc3BlZWQgZm9yIDIgbGVncykhJyxcbiAgICBoaXN0b3JpY2FsQ29udGV4dDpcbiAgICAgICdRdWFydGVybWFzdGVycyBjb25zdGFudGx5IHdlaWdoZWQgd2hldGhlciBhIDEtZGF5IGRldG91ciBpbnRvIGEgZmVydGlsZSByaXZlciB2YWxsZXkgd291bGQgcGF5IGZvciBpdHNlbGYgaW4gZmFzdGVyIG1hcmNoaW5nIG92ZXIgdGhlIG5leHQgd2Vlay4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnVGhpcyBtaXJyb3JzIHN1cHBseS1jaGFpbiBodWIgc3RvcHM6IHRha2luZyBhIHNob3J0IGRldG91ciB0byBhIHdlbGwtc3RvY2tlZCB3YXJlaG91c2Ugb3IgcmVmdWVsaW5nIGRlcG90IGNhbiBtYWtlIHRoZSByZXN0IG9mIHlvdXIgam91cm5leSBmYXN0ZXIgYW5kIHNhZmVyLicsXG4gIH0sXG4gIGJlYWNvbl9oYWx0OiB7XG4gICAgaWQ6ICdiZWFjb25faGFsdCcsXG4gICAgdGl0bGU6ICdCZWFjb24gU21va2UgJiBEZWZlbnNpdmUgSGFsdCcsXG4gICAgdGVybTogJ0RlZmVuc2l2ZSBIYWx0IChUcmVlLUxpbmUgQ29uY2VhbG1lbnQpJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnSGlsbHRvcCB3YXRjaHRvd2VycyBsaWdodCBzaWduYWwgYnJhemllcnMgd2hlbiBlbmVteSBwYXRyb2xzIHJpZGUgb3V0LiBPcmRlcmluZyBhIERlZmVuc2l2ZSBIYWx0IHB1bGxzIHlvdXIgd2Fnb25zIHVuZGVyIG5lYXJieSB0cmVlIGxpbmVzIGFuZCBsaWdodHMgc21hbGwsIHNoZWx0ZXJlZCBjYW1wZmlyZXNcdTIwMTRrZWVwaW5nIG1vcmFsZSB3YXJtIGFuZCBzdGVhZHkgd2hpbGUgcGF0cm9scyBwYXNzIGJ5IScsXG4gICAgaGlzdG9yaWNhbENvbnRleHQ6XG4gICAgICAnRWFybHkgd2FybmluZyBmcm9tIHNjb3V0cyBhbmQgaGlsbHRvcCBzbW9rZSBnYXZlIGRpc2NpcGxpbmVkIGNvbHVtbnMgcHJlY2lvdXMgbWludXRlcyB0byBjb25jZWFsIGJhZ2dhZ2UgdHJhaW5zIGluc3RlYWQgb2YgbG9zaW5nIHdhZ29ucyBpbiBhIGNoYW90aWMgYW1idXNoLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdFYXJseS13YXJuaW5nIGFsZXJ0c1x1MjAxNGxpa2Ugc3Rvcm0gcmFkYXIgb3IgdHJhZmZpYyBhZHZpc29yaWVzXHUyMDE0bGV0IHRlYW1zIHBhdXNlIHNhZmVseSBhbmQgc2hlbHRlciBlcXVpcG1lbnQgcmF0aGVyIHRoYW4gdGFraW5nIGF2b2lkYWJsZSBkYW1hZ2UuJyxcbiAgfSxcbiAgY29sZF9wcm92aXNpb25zOiB7XG4gICAgaWQ6ICdjb2xkX3Byb3Zpc2lvbnMnLFxuICAgIHRpdGxlOiAnQ29sZCBQcm92aXNpb25zICYgRHVzayBNYXJjaCcsXG4gICAgdGVybTogJ0NvbGQgQ2FtcCAmIER1c2sgTWFyY2gnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdXaGVuIEZpcmV3b29kIHJ1bnMgbG93IChvciB3aGVuIHNtb2tlIHdvdWxkIGdpdmUgYXdheSB5b3VyIGNhbXApLCBzb2xkaWVycyBlYXQgY29sZCByYXRpb25zIHNpbGVudGx5IHdpdGggemVybyBmaXJld29vZCBzcGVudCwgdGhlbiBwYWNrIHdhZ29ucyBxdWlldGx5IHRvIHNsaXAgYWxvbmcgdGhlIHJvYWQgYXQgZHVzayB3aXRoIGZhciBsb3dlciBhbWJ1c2ggcmlzayEnLFxuICAgIGhpc3RvcmljYWxDb250ZXh0OlxuICAgICAgJ1Ntb2tlIHJpc2luZyBhYm92ZSB0cmVldG9wcyBjb3VsZCBiZSBzZWVuIG1pbGVzIGF3YXkgYnkgZm9ydHJlc3MgbG9va291dHMuIENvbGQgY2FtcHMgdHJhZGVkIGEgbGl0dGxlIGNvbWZvcnQgKENvaGVzaW9uKSBmb3IgdG90YWwgc3RlYWx0aCBhbmQgZnVlbCBjb25zZXJ2YXRpb24uJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1Jlc291cmNlIGNvbnNlcnZhdGlvbiB1bmRlciBjb25zdHJhaW50czogd2hlbiBmdWVsIG9yIHBvd2VyIGlzIHNjYXJjZSwgc3dpdGNoaW5nIHRvIGEgbG93LWVuZXJneSBtb2RlIGxldHMgeW91IHJlYWNoIHlvdXIgZGVzdGluYXRpb24gc2FmZWx5LicsXG4gIH0sXG4gIHNlYXNvbmFsX2F0dHJpdGlvbjoge1xuICAgIGlkOiAnc2Vhc29uYWxfYXR0cml0aW9uJyxcbiAgICB0aXRsZTogJ1NlYXNvbmFsIFJvYWRzICYgQXR0cml0aW9uJyxcbiAgICB0ZXJtOiAnQXR0cml0aW9uJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQXR0cml0aW9uIGlzIHRoZSBncmFkdWFsIHdlYXJpbmcgZG93biBvZiBhIGdyb3VwIHRocm91Z2ggbXVkLCBjb2xkIHdlYXRoZXIsIGh1bmdlciwgYW5kIGV4aGF1c3Rpb24gcmF0aGVyIHRoYW4gZGlyZWN0IGNvbWJhdC4gQXMgU3VtbWVyIHR1cm5zIHRvIEF1dHVtbiBhbmQgV2ludGVyLCByb2FkcyBncm93IG11ZGRpZXIgYW5kIGNhbXBmaXJlcyBidXJuIG1vcmUgZmlyZXdvb2QuJyxcbiAgICBoaXN0b3JpY2FsQ29udGV4dDpcbiAgICAgICdJbiAxMzcwcyBjYW1wYWlnbnMsIGF1dHVtbiByYWlucyB0dXJuZWQgZGlydCByb2FkcyBpbnRvIGF4bGUtZGVlcCBtdWQsIGZvcmNpbmcgY29tbWFuZGVycyB0byBmaW5pc2ggdGhlaXIgbWFyY2ggYmVmb3JlIHdpbnRlciBmcm9zdCBzZXQgaW4uJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1NlYXNvbmFsIHBsYW5uaW5nIG1hdHRlcnMgaW4gcmVhbCBsaWZlIHRvb1x1MjAxNGZyb20gd2ludGVyIHJvYWQgbWFpbnRlbmFuY2UgYW5kIHNoaXBwaW5nIHNjaGVkdWxlcyB0byBwYWNraW5nIGZvciBjaGFuZ2luZyBtb3VudGFpbiB3ZWF0aGVyLicsXG4gIH0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFR1dG9yaWFsU3RlcCB7XG4gIHN0ZXA6IG51bWJlcjtcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICBuZXh0TGFiZWw6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHN0ZXA6IDEsXG4gICAgdGl0bGU6ICdZb3VyIE1pc3Npb246IFJlYWNoIFBvcnQtZGUtbGEtTWVyJyxcbiAgICBib2R5OiAnWW91IGFyZSB0aGUgQ2FtcGFpZ24gUXVhcnRlcm1hc3RlciBpbiAxMzcyIEZyYW5jZS4gR3VpZGUgeW91ciBzdXBwbHkgY29sdW1uIGZyb20gQm91cmctZFxcJ091ZXN0IChsZWZ0KSB0byBQb3J0LWRlLWxhLU1lciAoZmFyIHJpZ2h0KSBiZWZvcmUgQ29oZXNpb24gY29sbGFwc2VzIG9yIHN1cHBsaWVzIHJ1biBkcnkuJyxcbiAgICBuZXh0TGFiZWw6ICdOZXh0OiBTdXBwbHkgQmFycycsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAyLFxuICAgIHRpdGxlOiAnV2F0Y2ggWW91ciA0IFN1cHBseSBCYXJzJyxcbiAgICBib2R5OiAnVHJhY2sgRm9kZGVyIChmZWVkcyBob3JzZXMpLCBQcm92aXNpb25zIChmZWVkcyB0cm9vcHMpLCBGaXJld29vZCAod2FybXMgY2FtcHMpLCBhbmQgQ29oZXNpb24gKG1vcmFsZSAmIHVuaXR5KS4gS2VlcCBGb2RkZXIgYW5kIFByb3Zpc2lvbnMgYWJvdmUgemVybyBzbyB5b3VyIGNvbHVtbiBzdGF5cyBmYXN0IGFuZCB1bml0ZWQuJyxcbiAgICBuZXh0TGFiZWw6ICdOZXh0OiBSaW5ncyAmIFpvbmVzJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDMsXG4gICAgdGl0bGU6ICdGb3JhZ2luZyBSaW5nIHZzLiBSZWQgRGVuaWFsIFpvbmVzJyxcbiAgICBib2R5OiAnVGhlIGdvbGRlbiBjaXJjbGUgYXJvdW5kIHlvdXIgd2Fnb25zIGlzIHlvdXIgZGFpbHkgSG9yc2UtRm9kZGVyIFJhZGl1cy4gUmVkIHJpbmdzIGFyb3VuZCBDb25zdGFibGUgVGhpYmF1bHRcXCdzIGZvcnRyZXNzZXMgYXJlIEZhYmlhbiBEZW5pYWwgWm9uZXNcdTIwMTRjcm9wcyBhcmUgY2xlYXJlZCB0aGVyZSBhbmQgcGF0cm9scyByb2FtIScsXG4gICAgbmV4dExhYmVsOiAnTmV4dDogUGxhbiBZb3VyIFJvdXRlJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDQsXG4gICAgdGl0bGU6ICdUYXAgYSBIaWdobGlnaHRlZCBUb3duIG9yIFZhbGxleSEnLFxuICAgIGJvZHk6ICdUYXAgYW55IGdsb3dpbmcgY29ubmVjdGVkIGxvY2F0aW9uXHUyMDE0bGlrZSBnb2xkZW4gVmFsLWRcXCdPciBvciBzaGVsdGVyZWQgQm9pcy1WZXJ0XHUyMDE0dG8gY29tcGFyZSB0cmF2ZWwgZGF5cywgc3VwcGx5IGNvc3QsIGFuZCByaXNrLiBSZWFkeSB0byBjaGFydCB5b3VyIGZpcnN0IG1hcmNoPycsXG4gICAgbmV4dExhYmVsOiAnU3RhcnQgTWFyY2hpbmchJyxcbiAgfSxcbl07XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGljaydcbiAgfCAnbWFyY2gnXG4gIHwgJ2ZvcmFnZSdcbiAgfCAnYmVhY29uJ1xuICB8ICdjYW1wZmlyZSdcbiAgfCAnZHVzaydcbiAgfCAnYWxlcnQnXG4gIHwgJ3ZpY3RvcnknXG4gIHwgJ2RlZmVhdCc7XG5cbmNvbnN0IEFVRElPX1RSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL21lZGlldmFsX2JnbS5tcDMnLFxuICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgbWFyY2g6ICdhc3NldHMvYXVkaW8vc2Z4X21hcmNoLndhdicsXG4gIGZvcmFnZTogJ2Fzc2V0cy9hdWRpby9zZnhfZm9yYWdlLndhdicsXG4gIGJlYWNvbjogJ2Fzc2V0cy9hdWRpby9zZnhfYmVhY29uLndhdicsXG4gIGNhbXBmaXJlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYW1wZmlyZS53YXYnLFxuICBkdXNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9kdXNrLndhdicsXG4gIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gIGRlZmVhdDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVmZWF0LndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQ2FtcGFpZ25BdWRpbyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3RhcGVzdHJ5X2F0dHJpdGlvbl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZChBVURJT19UUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gTm9uLWZhdGFsIGluIGhlYWRsZXNzL29mZmxpbmUgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNyk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ09OQ0VQVFMsXG4gIE1BUF9OT0RFUyxcbiAgUk9BRF9FREdFUyxcbiAgZ2V0U2Vhc29uRm9yRGF5LFxufSBmcm9tICcuLi9kYXRhL2NhbXBhaWduRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIENhbXBhaWduU3RhdHMsXG4gIENvbHVtblN0YXRlLFxuICBDb25jZXB0SWQsXG4gIEdhbWVTY3JlZW4sXG4gIE1hcE5vZGUsXG4gIFBhdHJvbEFsZXJ0LFxuICBSb2FkRWRnZSxcbiAgUm91dGVQcmV2aWV3LFxuICBTZWFzb25JbmZvLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoKSA9PiB2b2lkO1xuICBjb25jZXB0VW5sb2NrZWQ6IChpZDogQ29uY2VwdElkKSA9PiB2b2lkO1xuICBzdGF0dXNNZXNzYWdlOiAobXNnOiBzdHJpbmcsIHRvbmU/OiAnbm9ybWFsJyB8ICdiZWFjb24nIHwgJ3NwcmludCcgfCAnZHVzaycpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogJ2NsaWNrJyB8ICdtYXJjaCcgfCAnZm9yYWdlJyB8ICdiZWFjb24nIHwgJ2NhbXBmaXJlJyB8ICdkdXNrJyB8ICdhbGVydCcgfCAndmljdG9yeScgfCAnZGVmZWF0JykgPT4gdm9pZDtcbiAgY2FtcGFpZ25FbmRlZDogKHN0YXRzOiBDYW1wYWlnblN0YXRzKSA9PiB2b2lkO1xuICBmbG9hdFRleHQ6ICh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKSA9PiB2b2lkO1xufVxuXG5jb25zdCBTRUNPTkRTX1BFUl9UUkFWRUxfREFZID0gMS42NTtcblxuZXhwb3J0IGNsYXNzIENhbXBhaWduU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHVibGljIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIG1vZGFsUGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyBkYXkgPSAxO1xuICBwdWJsaWMgZGF5RnJhY3Rpb24gPSAwO1xuXG4gIHB1YmxpYyBjb2x1bW46IENvbHVtblN0YXRlO1xuICBwdWJsaWMgcGF0cm9sOiBQYXRyb2xBbGVydDtcbiAgcHVibGljIHNlbGVjdGVkTm9kZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGhhcnZlc3RlZE5vZGVzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHB1YmxpYyB2aXNpdGVkTm9kZXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHVibGljIHVubG9ja2VkQ29uY2VwdHMgPSBuZXcgU2V0PENvbmNlcHRJZD4oKTtcbiAgcHVibGljIHBlbmRpbmdDb25jZXB0UXVldWU6IENvbmNlcHRJZFtdID0gW107XG4gIHB1YmxpYyBhY3RpdmVDb25jZXB0OiBDb25jZXB0SWQgfCBudWxsID0gbnVsbDtcblxuICBwdWJsaWMgc3RhdHM6IENhbXBhaWduU3RhdHM7XG4gIHByaXZhdGUgc3RhcnZEYXlzID0gMDtcbiAgcHJpdmF0ZSBsYXN0U2Vhc29uTmFtZSA9ICcnO1xuICBwcml2YXRlIHBhdHJvbENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBhY3RpdmVFZGdlOiBSb2FkRWRnZSB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgbm9kZU1hcCA9IG5ldyBNYXA8c3RyaW5nLCBNYXBOb2RlPigpO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgdGhpcy5ub2RlTWFwLnNldChub2RlLmlkLCBub2RlKTtcbiAgICB9XG4gICAgdGhpcy5jb2x1bW4gPSB0aGlzLmNyZWF0ZUluaXRpYWxDb2x1bW4oKTtcbiAgICB0aGlzLnBhdHJvbCA9IHRoaXMuY3JlYXRlRW1wdHlQYXRyb2woKTtcbiAgICB0aGlzLnN0YXRzID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbENvbHVtbigpOiBDb2x1bW5TdGF0ZSB7XG4gICAgY29uc3Qgc3RhcnQgPSB0aGlzLmdldE5vZGUoJ2JvdXJnX291ZXN0Jyk7XG4gICAgcmV0dXJuIHtcbiAgICAgIGN1cnJlbnROb2RlSWQ6IHN0YXJ0LmlkLFxuICAgICAgdGFyZ2V0Tm9kZUlkOiBudWxsLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICB4OiBzdGFydC54LFxuICAgICAgeTogc3RhcnQueSxcbiAgICAgIGZhY2luZ1JpZ2h0OiB0cnVlLFxuICAgICAgbW9kZTogJ2lkbGUnLFxuICAgICAgZm9kZGVyOiA4NixcbiAgICAgIHByb3Zpc2lvbnM6IDg2LFxuICAgICAgZmlyZXdvb2Q6IDY4LFxuICAgICAgY29oZXNpb246IDkyLFxuICAgICAgZm9yYWdpbmdSYWRpdXNQeDogMTY4LFxuICAgICAgaW5EZW5pYWxab25lOiBmYWxzZSxcbiAgICAgIGZvcmFnZVNwcmludExlZ3M6IDAsXG4gICAgICBoYWx0VGltZXI6IDAsXG4gICAgICBkdXNrQWN0aXZlOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVFbXB0eVBhdHJvbCgpOiBQYXRyb2xBbGVydCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgICBiZWFjb25Ob2RlSWQ6ICd0b3VyX2d1ZXQnLFxuICAgICAgc291cmNlRm9ydElkOiAnZm9ydF9ncmlzJyxcbiAgICAgIGV0YVNlY29uZHM6IDAsXG4gICAgICBtYXhFdGFTZWNvbmRzOiA2LjUsXG4gICAgICByZXNvbHZlZDogZmFsc2UsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRzKCk6IENhbXBhaWduU3RhdHMge1xuICAgIHJldHVybiB7XG4gICAgICBkYXlzRWxhcHNlZDogMSxcbiAgICAgIG5vZGVzVmlzaXRlZDogMSxcbiAgICAgIHZhbGxleXNIYXJ2ZXN0ZWQ6IDAsXG4gICAgICBmb3JhZ2VTcHJpbnRzVHJpZ2dlcmVkOiAwLFxuICAgICAgZGVmZW5zaXZlSGFsdHNVc2VkOiAwLFxuICAgICAgZHVza01hcmNoZXNVc2VkOiAwLFxuICAgICAgcGF0cm9sc0V2YWRlZDogMCxcbiAgICAgIGFtYnVzaGVzU3VmZmVyZWQ6IDAsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGdyYWRlOiAnQicsXG4gICAgICB2aWN0b3J5OiBmYWxzZSxcbiAgICAgIGVuZFJlYXNvbjogJycsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXROb2RlKGlkOiBzdHJpbmcpOiBNYXBOb2RlIHtcbiAgICBjb25zdCBuID0gdGhpcy5ub2RlTWFwLmdldChpZCk7XG4gICAgaWYgKCFuKSB0aHJvdyBuZXcgRXJyb3IoYFVua25vd24gbm9kZSAke2lkfWApO1xuICAgIHJldHVybiBuO1xuICB9XG5cbiAgcHVibGljIGdldFNlYXNvbigpOiBTZWFzb25JbmZvIHtcbiAgICByZXR1cm4gZ2V0U2Vhc29uRm9yRGF5KHRoaXMuZGF5KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXROZWlnaGJvcnMobm9kZUlkOiBzdHJpbmcpOiB7IG5vZGU6IE1hcE5vZGU7IGVkZ2U6IFJvYWRFZGdlIH1bXSB7XG4gICAgY29uc3QgcmVzdWx0czogeyBub2RlOiBNYXBOb2RlOyBlZGdlOiBSb2FkRWRnZSB9W10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgUk9BRF9FREdFUykge1xuICAgICAgaWYgKGVkZ2UuZnJvbSA9PT0gbm9kZUlkKSB7XG4gICAgICAgIHJlc3VsdHMucHVzaCh7IG5vZGU6IHRoaXMuZ2V0Tm9kZShlZGdlLnRvKSwgZWRnZSB9KTtcbiAgICAgIH0gZWxzZSBpZiAoZWRnZS50byA9PT0gbm9kZUlkKSB7XG4gICAgICAgIHJlc3VsdHMucHVzaCh7IG5vZGU6IHRoaXMuZ2V0Tm9kZShlZGdlLmZyb20pLCBlZGdlIH0pO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0cztcbiAgfVxuXG4gIHB1YmxpYyBmaW5kRWRnZShhOiBzdHJpbmcsIGI6IHN0cmluZyk6IFJvYWRFZGdlIHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBlZGdlIG9mIFJPQURfRURHRVMpIHtcbiAgICAgIGlmICgoZWRnZS5mcm9tID09PSBhICYmIGVkZ2UudG8gPT09IGIpIHx8IChlZGdlLmZyb20gPT09IGIgJiYgZWRnZS50byA9PT0gYSkpIHtcbiAgICAgICAgcmV0dXJuIGVkZ2U7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3Q2FtcGFpZ24oKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5kYXkgPSAxO1xuICAgIHRoaXMuZGF5RnJhY3Rpb24gPSAwO1xuICAgIHRoaXMuc3RhcnZEYXlzID0gMDtcbiAgICB0aGlzLnBhdHJvbENvb2xkb3duID0gMS41O1xuICAgIHRoaXMuYWN0aXZlRWRnZSA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5oYXJ2ZXN0ZWROb2Rlcy5jbGVhcigpO1xuICAgIHRoaXMudmlzaXRlZE5vZGVzLmNsZWFyKCk7XG4gICAgdGhpcy52aXNpdGVkTm9kZXMuYWRkKCdib3VyZ19vdWVzdCcpO1xuICAgIHRoaXMucGVuZGluZ0NvbmNlcHRRdWV1ZSA9IFtdO1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5jb2x1bW4gPSB0aGlzLmNyZWF0ZUluaXRpYWxDb2x1bW4oKTtcbiAgICB0aGlzLnBhdHJvbCA9IHRoaXMuY3JlYXRlRW1wdHlQYXRyb2woKTtcbiAgICB0aGlzLnN0YXRzID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdHMoKTtcbiAgICB0aGlzLmxhc3RTZWFzb25OYW1lID0gdGhpcy5nZXRTZWFzb24oKS5uYW1lO1xuICAgIHRoaXMudXBkYXRlRm9yYWdpbmdSYWRpdXNBbmREZW5pYWwoKTtcblxuICAgIC8vIFVubG9jayBpbml0aWFsIGNvcmUgY29uY2VwdHMgaW4gZ2xvc3Nhcnkgd2l0aG91dCBmbG9vZGluZyBwb3B1cHMgZHVyaW5nIHR1dG9yaWFsXG4gICAgdGhpcy51bmxvY2tlZENvbmNlcHRzLmFkZCgnY2hldmF1Y2hlZScpO1xuICAgIHRoaXMudW5sb2NrZWRDb25jZXB0cy5hZGQoJ2ZvcmFnaW5nX3JhZGl1cycpO1xuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNldE1vZGFsUGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bmxvY2tlZENvbmNlcHRzLmhhcyhpZCkpIHJldHVybjtcbiAgICB0aGlzLnVubG9ja2VkQ29uY2VwdHMuYWRkKGlkKTtcbiAgICBpZiAodGhpcy5hY3RpdmVDb25jZXB0ID09PSBudWxsKSB7XG4gICAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBpZDtcbiAgICAgIHRoaXMubW9kYWxQYXVzZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KCdjb25jZXB0VW5sb2NrZWQnLCBpZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGVuZGluZ0NvbmNlcHRRdWV1ZS5wdXNoKGlkKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGlzbWlzc0NvbmNlcHQoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gbnVsbDtcbiAgICBpZiAodGhpcy5wZW5kaW5nQ29uY2VwdFF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IG5leHQgPSB0aGlzLnBlbmRpbmdDb25jZXB0UXVldWUuc2hpZnQoKSE7XG4gICAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBuZXh0O1xuICAgICAgdGhpcy5tb2RhbFBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ2NvbmNlcHRVbmxvY2tlZCcsIG5leHQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vZGFsUGF1c2VkID0gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgaXNQb2ludEluRGVuaWFsWm9uZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IE1hcE5vZGUgfCBudWxsIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgTUFQX05PREVTKSB7XG4gICAgICBpZiAobm9kZS50eXBlID09PSAnZm9ydHJlc3MnICYmIG5vZGUuZGVuaWFsUmFkaXVzKSB7XG4gICAgICAgIGNvbnN0IGR4ID0geCAtIG5vZGUueDtcbiAgICAgICAgY29uc3QgZHkgPSB5IC0gbm9kZS55O1xuICAgICAgICBpZiAoZHggKiBkeCArIGR5ICogZHkgPD0gbm9kZS5kZW5pYWxSYWRpdXMgKiBub2RlLmRlbmlhbFJhZGl1cykge1xuICAgICAgICAgIHJldHVybiBub2RlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIGVkZ2VDcm9zc2VzRGVuaWFsWm9uZShmcm9tTm9kZTogTWFwTm9kZSwgdG9Ob2RlOiBNYXBOb2RlKTogYm9vbGVhbiB7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gNDsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIDQ7XG4gICAgICBjb25zdCBzeCA9IGZyb21Ob2RlLnggKyAodG9Ob2RlLnggLSBmcm9tTm9kZS54KSAqIHQ7XG4gICAgICBjb25zdCBzeSA9IGZyb21Ob2RlLnkgKyAodG9Ob2RlLnkgLSBmcm9tTm9kZS55KSAqIHQ7XG4gICAgICBpZiAodGhpcy5pc1BvaW50SW5EZW5pYWxab25lKHN4LCBzeSkpIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgcHJldmlld1JvdXRlKGRlc3RJZDogc3RyaW5nKTogUm91dGVQcmV2aWV3IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuY29sdW1uLm1vZGUgIT09ICdpZGxlJykgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgZWRnZSA9IHRoaXMuZmluZEVkZ2UodGhpcy5jb2x1bW4uY3VycmVudE5vZGVJZCwgZGVzdElkKTtcbiAgICBpZiAoIWVkZ2UpIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgZnJvbU5vZGUgPSB0aGlzLmdldE5vZGUodGhpcy5jb2x1bW4uY3VycmVudE5vZGVJZCk7XG4gICAgY29uc3QgZGVzdE5vZGUgPSB0aGlzLmdldE5vZGUoZGVzdElkKTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IGNyb3NzZXNEZW5pYWxab25lID0gdGhpcy5lZGdlQ3Jvc3Nlc0RlbmlhbFpvbmUoZnJvbU5vZGUsIGRlc3ROb2RlKTtcbiAgICBjb25zdCBpc0ZvcmFnZVNwcmludCA9IHRoaXMuY29sdW1uLmZvcmFnZVNwcmludExlZ3MgPiAwO1xuXG4gICAgY29uc3Qgc3ByaW50RGlzY291bnQgPSBpc0ZvcmFnZVNwcmludCA/IDAuNzggOiAxLjA7XG4gICAgY29uc3QgZGVuaWFsUGVuYWx0eSA9IGNyb3NzZXNEZW5pYWxab25lID8gMS40NSA6IDEuMDtcblxuICAgIGNvbnN0IGVzdEZvZGRlckNvc3QgPSBNYXRoLnJvdW5kKGVkZ2UuZGF5cyAqIDguNSAqIHNlYXNvbi5mb2RkZXJNdWx0aXBsaWVyICogZGVuaWFsUGVuYWx0eSAqIHNwcmludERpc2NvdW50KTtcbiAgICBjb25zdCBlc3RQcm92aXNpb25zQ29zdCA9IE1hdGgucm91bmQoZWRnZS5kYXlzICogNy41ICogKGNyb3NzZXNEZW5pYWxab25lID8gMS4yIDogMS4wKSk7XG4gICAgY29uc3QgZXN0RmlyZXdvb2RDb3N0ID0gdGhpcy5jb2x1bW4uZHVza0FjdGl2ZSA/IDAgOiBNYXRoLnJvdW5kKGVkZ2UuZGF5cyAqIHNlYXNvbi5maXJld29vZERyYWluKTtcblxuICAgIHJldHVybiB7XG4gICAgICBmcm9tSWQ6IGZyb21Ob2RlLmlkLFxuICAgICAgdG9JZDogZGVzdE5vZGUuaWQsXG4gICAgICBkZXN0Tm9kZSxcbiAgICAgIGRheXM6IGVkZ2UuZGF5cyxcbiAgICAgIGNvbmRpdGlvbjogZWRnZS5jb25kaXRpb24sXG4gICAgICBlc3RGb2RkZXJDb3N0LFxuICAgICAgZXN0UHJvdmlzaW9uc0Nvc3QsXG4gICAgICBlc3RGaXJld29vZENvc3QsXG4gICAgICBjcm9zc2VzRGVuaWFsWm9uZSxcbiAgICAgIGNhbkhhcnZlc3RWYWxsZXk6IGRlc3ROb2RlLnR5cGUgPT09ICd2YWxsZXknICYmICF0aGlzLmhhcnZlc3RlZE5vZGVzLmhhcyhkZXN0Tm9kZS5pZCksXG4gICAgICBpc0ZvcmFnZVNwcmludCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNlbGVjdE5vZGUobm9kZUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAobm9kZUlkID09PSBudWxsKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLmNvbHVtbi5tb2RlICE9PSAnaWRsZScpIHJldHVybjtcbiAgICBjb25zdCBlZGdlID0gdGhpcy5maW5kRWRnZSh0aGlzLmNvbHVtbi5jdXJyZW50Tm9kZUlkLCBub2RlSWQpO1xuICAgIGlmICghZWRnZSkgcmV0dXJuO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBub2RlSWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcblxuICAgIC8vIEV4cGxhaW4gRmFiaWFuIGRlZmVuc2Ugd2hlbiBwcmV2aWV3aW5nIGEgZGVuaWFsLXpvbmUgcm91dGUgZm9yIHRoZSBmaXJzdCB0aW1lXG4gICAgY29uc3QgcHJldmlldyA9IHRoaXMucHJldmlld1JvdXRlKG5vZGVJZCk7XG4gICAgaWYgKHByZXZpZXc/LmNyb3NzZXNEZW5pYWxab25lKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdmYWJpYW5fZGVmZW5zZScpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGNvbmZpcm1NYXJjaCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmNvbHVtbi5tb2RlICE9PSAnaWRsZScgfHwgIXRoaXMuc2VsZWN0ZWROb2RlSWQpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgZWRnZSA9IHRoaXMuZmluZEVkZ2UodGhpcy5jb2x1bW4uY3VycmVudE5vZGVJZCwgdGhpcy5zZWxlY3RlZE5vZGVJZCk7XG4gICAgaWYgKCFlZGdlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBmcm9tTm9kZSA9IHRoaXMuZ2V0Tm9kZSh0aGlzLmNvbHVtbi5jdXJyZW50Tm9kZUlkKTtcbiAgICBjb25zdCB0b05vZGUgPSB0aGlzLmdldE5vZGUodGhpcy5zZWxlY3RlZE5vZGVJZCk7XG4gICAgdGhpcy5hY3RpdmVFZGdlID0gZWRnZTtcbiAgICB0aGlzLmNvbHVtbi50YXJnZXROb2RlSWQgPSB0b05vZGUuaWQ7XG4gICAgdGhpcy5jb2x1bW4ucHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuY29sdW1uLmZhY2luZ1JpZ2h0ID0gdG9Ob2RlLnggPj0gZnJvbU5vZGUueDtcbiAgICB0aGlzLmNvbHVtbi5tb2RlID0gdGhpcy5jb2x1bW4uZHVza0FjdGl2ZSA/ICdkdXNrX21hcmNoJyA6ICdtYXJjaGluZyc7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsIHRoaXMuY29sdW1uLmR1c2tBY3RpdmUgPyAnZHVzaycgOiAnbWFyY2gnKTtcbiAgICBpZiAodGhpcy5jb2x1bW4uZm9yYWdlU3ByaW50TGVncyA+IDApIHtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3N0YXR1c01lc3NhZ2UnLFxuICAgICAgICBgRm9yYWdlIFNwcmludCBhY3RpdmUhIFdhZ29ucyBzdXJnZSB0b3dhcmQgJHt0b05vZGUubmFtZX0gYXQgKzQ1JSBzcGVlZC5gLFxuICAgICAgICAnc3ByaW50JyxcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNvbHVtbi5kdXNrQWN0aXZlKSB7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICdzdGF0dXNNZXNzYWdlJyxcbiAgICAgICAgYER1c2sgTWFyY2g6IFNsaXBwaW5nIHF1aWV0bHkgdG93YXJkICR7dG9Ob2RlLm5hbWV9IHVuZGVyIHR3aWxpZ2h0IGNvdmVyLmAsXG4gICAgICAgICdkdXNrJyxcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdHVzTWVzc2FnZScsIGBNYXJjaGluZyBhbG9uZyB0aGUgcm9hZCB0b3dhcmQgJHt0b05vZGUubmFtZX0uLi5gLCAnbm9ybWFsJyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBoYXJ2ZXN0Q3VycmVudE5vZGUoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5jb2x1bW4ubW9kZSAhPT0gJ2lkbGUnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgbm9kZSA9IHRoaXMuZ2V0Tm9kZSh0aGlzLmNvbHVtbi5jdXJyZW50Tm9kZUlkKTtcbiAgICBpZiAoIW5vZGUuaGFydmVzdEJvbnVzIHx8IHRoaXMuaGFydmVzdGVkTm9kZXMuaGFzKG5vZGUuaWQpKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmhhcnZlc3RlZE5vZGVzLmFkZChub2RlLmlkKTtcbiAgICBjb25zdCBiID0gbm9kZS5oYXJ2ZXN0Qm9udXM7XG4gICAgdGhpcy5jb2x1bW4uZm9kZGVyID0gTWF0aC5taW4oMTAwLCB0aGlzLmNvbHVtbi5mb2RkZXIgKyBiLmZvZGRlcik7XG4gICAgdGhpcy5jb2x1bW4ucHJvdmlzaW9ucyA9IE1hdGgubWluKDEwMCwgdGhpcy5jb2x1bW4ucHJvdmlzaW9ucyArIGIucHJvdmlzaW9ucyk7XG4gICAgdGhpcy5jb2x1bW4uZmlyZXdvb2QgPSBNYXRoLm1pbigxMDAsIHRoaXMuY29sdW1uLmZpcmV3b29kICsgYi5maXJld29vZCk7XG4gICAgdGhpcy5jb2x1bW4uY29oZXNpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuY29sdW1uLmNvaGVzaW9uICsgNik7XG5cbiAgICBpZiAobm9kZS50eXBlID09PSAndmFsbGV5Jykge1xuICAgICAgdGhpcy5jb2x1bW4uZm9yYWdlU3ByaW50TGVncyA9IDI7XG4gICAgICB0aGlzLnN0YXRzLnZhbGxleXNIYXJ2ZXN0ZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdHMuZm9yYWdlU3ByaW50c1RyaWdnZXJlZCArPSAxO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZm9yYWdlJyk7XG4gICAgICB0aGlzLmVtaXQoJ2Zsb2F0VGV4dCcsIHRoaXMuY29sdW1uLngsIHRoaXMuY29sdW1uLnkgLSAzNiwgYCske2IuZm9kZGVyfSBGb2RkZXIgXHUwMEI3IEZPUkFHRSBTUFJJTlQhYCwgJyNkNDlhMmEnKTtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3N0YXR1c01lc3NhZ2UnLFxuICAgICAgICBgVmFsbGV5IGhhcnZlc3Qgc2VjdXJlZCBhdCAke25vZGUubmFtZX0hIEZvcmFnZSBTcHJpbnQgKCs0NSUgc3BlZWQgZm9yIDIgbWFyY2hlcykuYCxcbiAgICAgICAgJ3NwcmludCcsXG4gICAgICApO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgndmFsbGV5X2ZvcmFnZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYW1wZmlyZScpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB0aGlzLmNvbHVtbi54LCB0aGlzLmNvbHVtbi55IC0gMzYsIGArJHtiLmZpcmV3b29kfSBGaXJld29vZGAsICcjNGQ4YTU5Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXR1c01lc3NhZ2UnLCBgVGltYmVyICYgc2hlbHRlcmVkIHN0b3JlcyBnYXRoZXJlZCBhdCAke25vZGUubmFtZX0uYCwgJ25vcm1hbCcpO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlRm9yYWdpbmdSYWRpdXNBbmREZW5pYWwoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJEZWZlbnNpdmVIYWx0KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuY29sdW1uLm1vZGUgPT09ICdkZWZlbnNpdmVfaGFsdCcpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0aGlzLmNvbHVtbi5maXJld29vZCA8IDgpIHtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3N0YXR1c01lc3NhZ2UnLFxuICAgICAgICAnRmlyZXdvb2QgdG9vIGxvdyBmb3IgY2FtcGZpcmVzISBVc2UgQ29sZCBDYW1wICYgRHVzayBNYXJjaCB0byBzdGF5IGhpZGRlbiB3aXRob3V0IHNtb2tlLicsXG4gICAgICAgICdkdXNrJyxcbiAgICAgICk7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdjb2xkX3Byb3Zpc2lvbnMnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmNvbHVtbi5maXJld29vZCA9IE1hdGgubWF4KDAsIHRoaXMuY29sdW1uLmZpcmV3b29kIC0gOCk7XG4gICAgdGhpcy5jb2x1bW4uY29oZXNpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuY29sdW1uLmNvaGVzaW9uICsgOSk7XG4gICAgdGhpcy5jb2x1bW4ubW9kZSA9ICdkZWZlbnNpdmVfaGFsdCc7XG4gICAgdGhpcy5jb2x1bW4uaGFsdFRpbWVyID0gMi44O1xuICAgIHRoaXMuY29sdW1uLmR1c2tBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRzLmRlZmVuc2l2ZUhhbHRzVXNlZCArPSAxO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2FtcGZpcmUnKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0VGV4dCcsIHRoaXMuY29sdW1uLngsIHRoaXMuY29sdW1uLnkgLSAzOCwgJ1RyZWUtTGluZSBIYWx0IFx1MDBCNyArOSBDb2hlc2lvbicsICcjNTlhNjZiJyk7XG5cbiAgICBpZiAodGhpcy5wYXRyb2wuYWN0aXZlKSB7XG4gICAgICB0aGlzLnBhdHJvbC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMucGF0cm9sLnJlc29sdmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhdHMucGF0cm9sc0V2YWRlZCArPSAxO1xuICAgICAgdGhpcy5wYXRyb2xDb29sZG93biA9IDUuMDtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3N0YXR1c01lc3NhZ2UnLFxuICAgICAgICAnRGVmZW5zaXZlIEhhbHQhIFdhZ29ucyBjb25jZWFsZWQgaW4gdGhlIHRyZWUgbGluZVx1MjAxNHNoZWx0ZXJlZCBjYW1wZmlyZXMga2VlcCBtb3JhbGUgd2FybSB3aGlsZSB0aGUgcGF0cm9sIHBhc3Nlcy4nLFxuICAgICAgICAnbm9ybWFsJyxcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3N0YXR1c01lc3NhZ2UnLFxuICAgICAgICAnRGVmZW5zaXZlIEhhbHQ6IFNoZWx0ZXJlZCB0cmVlLWxpbmUgY2FtcGZpcmVzIHJlc3RvcmUgY29sdW1uIG1vcmFsZSBhbmQgY29oZXNpb24uJyxcbiAgICAgICAgJ25vcm1hbCcsXG4gICAgICApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNvbGRQcm92aXNpb25zRHVzaygpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmNvbHVtbi5kdXNrQWN0aXZlICYmICF0aGlzLnBhdHJvbC5hY3RpdmUpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuY29sdW1uLnByb3Zpc2lvbnMgPSBNYXRoLm1heCgwLCB0aGlzLmNvbHVtbi5wcm92aXNpb25zIC0gNCk7XG4gICAgdGhpcy5jb2x1bW4uY29oZXNpb24gPSBNYXRoLm1heCg1LCB0aGlzLmNvbHVtbi5jb2hlc2lvbiAtIDMpO1xuICAgIHRoaXMuY29sdW1uLmR1c2tBY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMuc3RhdHMuZHVza01hcmNoZXNVc2VkICs9IDE7XG5cbiAgICBpZiAodGhpcy5jb2x1bW4ubW9kZSA9PT0gJ21hcmNoaW5nJykge1xuICAgICAgdGhpcy5jb2x1bW4ubW9kZSA9ICdkdXNrX21hcmNoJztcbiAgICB9IGVsc2UgaWYgKHRoaXMuY29sdW1uLm1vZGUgPT09ICdkZWZlbnNpdmVfaGFsdCcpIHtcbiAgICAgIHRoaXMuY29sdW1uLmhhbHRUaW1lciA9IDA7XG4gICAgICB0aGlzLmNvbHVtbi5tb2RlID0gdGhpcy5jb2x1bW4udGFyZ2V0Tm9kZUlkID8gJ2R1c2tfbWFyY2gnIDogJ2lkbGUnO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2R1c2snKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0VGV4dCcsIHRoaXMuY29sdW1uLngsIHRoaXMuY29sdW1uLnkgLSAzOCwgJ0NvbGQgUmF0aW9ucyBcdTAwQjcgRHVzayBTdGVhbHRoJywgJyM3ZGEyZDknKTtcbiAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdjb2xkX3Byb3Zpc2lvbnMnKTtcblxuICAgIGlmICh0aGlzLnBhdHJvbC5hY3RpdmUpIHtcbiAgICAgIHRoaXMucGF0cm9sLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgdGhpcy5wYXRyb2wucmVzb2x2ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0cy5wYXRyb2xzRXZhZGVkICs9IDE7XG4gICAgICB0aGlzLnBhdHJvbENvb2xkb3duID0gNS41O1xuICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAnc3RhdHVzTWVzc2FnZScsXG4gICAgICAgICdDb2xkIFByb3Zpc2lvbnMgJiBEdXNrIE1hcmNoISBaZXJvIHRlbGx0YWxlIHNtb2tlXHUyMDE0cGF0cm9sIHJpZGVzIHBhc3QgYXMgeW91ciBjb2x1bW4gc2xpcHMgYXdheSBhdCB0d2lsaWdodC4nLFxuICAgICAgICAnZHVzaycsXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICdzdGF0dXNNZXNzYWdlJyxcbiAgICAgICAgJ0NvbGQgUHJvdmlzaW9ucyAmIER1c2sgTWFyY2ggYXJtZWQ6IFplcm8gZmlyZXdvb2Qgc3BlbnQgYW5kIHN0ZWFsdGggY292ZXIgb24geW91ciBuZXh0IHJvYWQgbGVnLicsXG4gICAgICAgICdkdXNrJyxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0aWNrKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5tb2RhbFBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oTWF0aC5tYXgoZHRTZWNvbmRzLCAwKSwgMC4yNSk7XG5cbiAgICBpZiAodGhpcy5wYXRyb2xDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMucGF0cm9sQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnBhdHJvbENvb2xkb3duIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIEhhbmRsZSBEZWZlbnNpdmUgSGFsdCBjb3VudGRvd25cbiAgICBpZiAodGhpcy5jb2x1bW4ubW9kZSA9PT0gJ2RlZmVuc2l2ZV9oYWx0Jykge1xuICAgICAgdGhpcy5jb2x1bW4uaGFsdFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuY29sdW1uLmhhbHRUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuY29sdW1uLmhhbHRUaW1lciA9IDA7XG4gICAgICAgIGlmICh0aGlzLmNvbHVtbi50YXJnZXROb2RlSWQpIHtcbiAgICAgICAgICB0aGlzLmNvbHVtbi5tb2RlID0gJ21hcmNoaW5nJztcbiAgICAgICAgICB0aGlzLmVtaXQoJ3N0YXR1c01lc3NhZ2UnLCAnQ2FtcCBwYWNrZWRcdTIwMTRyZXN1bWluZyB0aGUgc3VwcGx5IHdhZ29uIHJvdXRlLicsICdub3JtYWwnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmNvbHVtbi5tb2RlID0gJ2lkbGUnO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc3RhdHVzTWVzc2FnZScsICdDb2x1bW4gcmVzdGVkIGFuZCByZWFkeS4gQ2hvb3NlIHlvdXIgbmV4dCBkZXN0aW5hdGlvbi4nLCAnbm9ybWFsJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gSGFuZGxlIFBhdHJvbCBBbGVydCBjb3VudGRvd24gaWYgYWN0aXZlXG4gICAgaWYgKHRoaXMucGF0cm9sLmFjdGl2ZSkge1xuICAgICAgdGhpcy5wYXRyb2wuZXRhU2Vjb25kcyAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnBhdHJvbC5ldGFTZWNvbmRzIDw9IDApIHtcbiAgICAgICAgdGhpcy5yZXNvbHZlUGF0cm9sQW1idXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSBjb2x1bW4gYWxvbmcgYWN0aXZlIHJvYWRcbiAgICBpZiAoKHRoaXMuY29sdW1uLm1vZGUgPT09ICdtYXJjaGluZycgfHwgdGhpcy5jb2x1bW4ubW9kZSA9PT0gJ2R1c2tfbWFyY2gnKSAmJiB0aGlzLmNvbHVtbi50YXJnZXROb2RlSWQgJiYgdGhpcy5hY3RpdmVFZGdlKSB7XG4gICAgICBjb25zdCBmcm9tTm9kZSA9IHRoaXMuZ2V0Tm9kZSh0aGlzLmNvbHVtbi5jdXJyZW50Tm9kZUlkKTtcbiAgICAgIGNvbnN0IHRvTm9kZSA9IHRoaXMuZ2V0Tm9kZSh0aGlzLmNvbHVtbi50YXJnZXROb2RlSWQpO1xuICAgICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcblxuICAgICAgbGV0IHNwZWVkTXVsdCA9IHNlYXNvbi5zcGVlZE11bHRpcGxpZXI7XG4gICAgICBpZiAodGhpcy5jb2x1bW4uZm9yYWdlU3ByaW50TGVncyA+IDApIHNwZWVkTXVsdCAqPSAxLjQ1O1xuICAgICAgaWYgKHRoaXMuY29sdW1uLmZvZGRlciA8PSAwKSBzcGVlZE11bHQgKj0gMC41MjtcbiAgICAgIGlmICh0aGlzLmNvbHVtbi5tb2RlID09PSAnZHVza19tYXJjaCcpIHNwZWVkTXVsdCAqPSAwLjkyO1xuXG4gICAgICBjb25zdCB0b3RhbEVkZ2VTZWNvbmRzID0gdGhpcy5hY3RpdmVFZGdlLmRheXMgKiBTRUNPTkRTX1BFUl9UUkFWRUxfREFZO1xuICAgICAgY29uc3QgZGVsdGFQcm9ncmVzcyA9IChkdCAqIHNwZWVkTXVsdCkgLyB0b3RhbEVkZ2VTZWNvbmRzO1xuICAgICAgdGhpcy5jb2x1bW4ucHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCB0aGlzLmNvbHVtbi5wcm9ncmVzcyArIGRlbHRhUHJvZ3Jlc3MpO1xuXG4gICAgICB0aGlzLmNvbHVtbi54ID0gZnJvbU5vZGUueCArICh0b05vZGUueCAtIGZyb21Ob2RlLngpICogdGhpcy5jb2x1bW4ucHJvZ3Jlc3M7XG4gICAgICB0aGlzLmNvbHVtbi55ID0gZnJvbU5vZGUueSArICh0b05vZGUueSAtIGZyb21Ob2RlLnkpICogdGhpcy5jb2x1bW4ucHJvZ3Jlc3M7XG5cbiAgICAgIC8vIEFkdmFuY2UgY2FtcGFpZ24gY2xvY2sgcHJvcG9ydGlvbmFsbHlcbiAgICAgIGNvbnN0IGRheXNEZWx0YSA9IGRlbHRhUHJvZ3Jlc3MgKiB0aGlzLmFjdGl2ZUVkZ2UuZGF5cztcbiAgICAgIHRoaXMuZGF5RnJhY3Rpb24gKz0gZGF5c0RlbHRhO1xuICAgICAgd2hpbGUgKHRoaXMuZGF5RnJhY3Rpb24gPj0gMSkge1xuICAgICAgICB0aGlzLmRheUZyYWN0aW9uIC09IDE7XG4gICAgICAgIHRoaXMub25EYXlFbGFwc2VkKCk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMudXBkYXRlRm9yYWdpbmdSYWRpdXNBbmREZW5pYWwoKTtcblxuICAgICAgLy8gQ2hlY2sgZm9yIEJlYWNvbiBTbW9rZSBQYXRyb2wgV2FybmluZyB3aGVuIG1hcmNoaW5nIG5lYXIgc3Ryb25naG9sZHMgb3IgcGFzdCBtaWQtbWFwXG4gICAgICBpZiAoXG4gICAgICAgICF0aGlzLnBhdHJvbC5hY3RpdmUgJiZcbiAgICAgICAgdGhpcy5wYXRyb2xDb29sZG93biA8PSAwICYmXG4gICAgICAgIHRoaXMuY29sdW1uLnByb2dyZXNzID4gMC4yNSAmJlxuICAgICAgICB0aGlzLmNvbHVtbi5wcm9ncmVzcyA8IDAuNzggJiZcbiAgICAgICAgIXRoaXMuY29sdW1uLmR1c2tBY3RpdmVcbiAgICAgICkge1xuICAgICAgICBjb25zdCBzaG91bGRXYXJuID1cbiAgICAgICAgICB0aGlzLmNvbHVtbi5pbkRlbmlhbFpvbmUgfHxcbiAgICAgICAgICAodGhpcy5kYXkgPj0gNCAmJiAodG9Ob2RlLnR5cGUgPT09ICdicmlkZ2UnIHx8IHRvTm9kZS50eXBlID09PSAnYmVhY29uJyB8fCB0b05vZGUudHlwZSA9PT0gJ2ZvcnRyZXNzJykpO1xuICAgICAgICBpZiAoc2hvdWxkV2Fybikge1xuICAgICAgICAgIHRoaXMuc3Bhd25CZWFjb25QYXRyb2xBbGVydCgpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLmNvbHVtbi5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHRoaXMuYXJyaXZlQXROb2RlKHRvTm9kZSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvbkRheUVsYXBzZWQoKTogdm9pZCB7XG4gICAgdGhpcy5kYXkgKz0gMTtcbiAgICB0aGlzLnN0YXRzLmRheXNFbGFwc2VkID0gdGhpcy5kYXk7XG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcblxuICAgIGlmIChzZWFzb24ubmFtZSAhPT0gdGhpcy5sYXN0U2Vhc29uTmFtZSkge1xuICAgICAgdGhpcy5sYXN0U2Vhc29uTmFtZSA9IHNlYXNvbi5uYW1lO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnc2Vhc29uYWxfYXR0cml0aW9uJyk7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICdzdGF0dXNNZXNzYWdlJyxcbiAgICAgICAgYCR7c2Vhc29uLm5hbWV9IGFycml2ZXMgKCR7c2Vhc29uLndlYXRoZXJMYWJlbH0pOiByb2FkIGF0dHJpdGlvbiBhbmQgZmlyZXdvb2QgdXNlIGluY3JlYXNlLmAsXG4gICAgICAgICdub3JtYWwnLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCBzcHJpbnRGYWN0b3IgPSB0aGlzLmNvbHVtbi5mb3JhZ2VTcHJpbnRMZWdzID4gMCA/IDAuOCA6IDEuMDtcbiAgICBjb25zdCBkZW5pYWxGYWN0b3IgPSB0aGlzLmNvbHVtbi5pbkRlbmlhbFpvbmUgPyAxLjQ1IDogMS4wO1xuXG4gICAgLy8gRGFpbHkgSG9yc2UgRm9kZGVyIGNvbnN1bXB0aW9uIG1pbnVzIHBhc3NpdmUgZ3JhemluZyBpbnNpZGUgRm9yYWdpbmcgUmFkaXVzXG4gICAgY29uc3QgYmFzZUZvZGRlckRyYWluID0gOC4yICogc2Vhc29uLmZvZGRlck11bHRpcGxpZXIgKiBkZW5pYWxGYWN0b3IgKiBzcHJpbnRGYWN0b3I7XG4gICAgY29uc3QgcGFzc2l2ZUdyYXplID0gdGhpcy5jb2x1bW4uaW5EZW5pYWxab25lID8gMC44IDogMi42ICogKHRoaXMuY29sdW1uLmZvcmFnaW5nUmFkaXVzUHggLyAxNjUpO1xuICAgIHRoaXMuY29sdW1uLmZvZGRlciA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5jb2x1bW4uZm9kZGVyIC0gKGJhc2VGb2RkZXJEcmFpbiAtIHBhc3NpdmVHcmF6ZSkpKTtcblxuICAgIC8vIERhaWx5IFByb3Zpc2lvbnNcbiAgICB0aGlzLmNvbHVtbi5wcm92aXNpb25zID0gTWF0aC5tYXgoMCwgdGhpcy5jb2x1bW4ucHJvdmlzaW9ucyAtIDYuOCk7XG5cbiAgICAvLyBEYWlseSBGaXJld29vZCAoemVybyBpZiBDb2xkIFByb3Zpc2lvbnMgLyBEdXNrIE1hcmNoIGlzIGFjdGl2ZSEpXG4gICAgaWYgKCF0aGlzLmNvbHVtbi5kdXNrQWN0aXZlKSB7XG4gICAgICB0aGlzLmNvbHVtbi5maXJld29vZCA9IE1hdGgubWF4KDAsIHRoaXMuY29sdW1uLmZpcmV3b29kIC0gc2Vhc29uLmZpcmV3b29kRHJhaW4pO1xuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgQ29sZCBQcm92aXNpb25zIGV4cGxhbmF0aW9uIG5hdHVyYWxseSB3aGVuIGZpcmV3b29kIGRpcHMgbG93XG4gICAgaWYgKHRoaXMuY29sdW1uLmZpcmV3b29kIDw9IDI4KSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdjb2xkX3Byb3Zpc2lvbnMnKTtcbiAgICB9XG5cbiAgICAvLyBDb2hlc2lvbiBlZmZlY3RzIGZyb20gYXR0cml0aW9uXG4gICAgbGV0IGNvaGVzaW9uRGVsdGEgPSAwO1xuICAgIGlmICh0aGlzLmNvbHVtbi5mb2RkZXIgPD0gMCkgY29oZXNpb25EZWx0YSAtPSAxMDtcbiAgICBpZiAodGhpcy5jb2x1bW4ucHJvdmlzaW9ucyA8PSAwKSBjb2hlc2lvbkRlbHRhIC09IDEzO1xuICAgIGlmICh0aGlzLmNvbHVtbi5maXJld29vZCA8PSAwICYmICF0aGlzLmNvbHVtbi5kdXNrQWN0aXZlKSBjb2hlc2lvbkRlbHRhIC09IDY7XG4gICAgaWYgKHRoaXMuY29sdW1uLmluRGVuaWFsWm9uZSkgY29oZXNpb25EZWx0YSAtPSAzO1xuXG4gICAgaWYgKGNvaGVzaW9uRGVsdGEgPCAwKSB7XG4gICAgICB0aGlzLmNvbHVtbi5jb2hlc2lvbiA9IE1hdGgubWF4KDAsIHRoaXMuY29sdW1uLmNvaGVzaW9uICsgY29oZXNpb25EZWx0YSk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB0aGlzLmNvbHVtbi54LCB0aGlzLmNvbHVtbi55IC0gMzQsIGAke2NvaGVzaW9uRGVsdGF9IENvaGVzaW9uIChBdHRyaXRpb24pYCwgJyNiNjMyMmQnKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jb2x1bW4uZm9kZGVyIDw9IDAgJiYgdGhpcy5jb2x1bW4ucHJvdmlzaW9ucyA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXJ2RGF5cyArPSAxO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXJ2RGF5cyA9IDA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuY29sdW1uLmNvaGVzaW9uIDw9IDAgfHwgdGhpcy5zdGFydkRheXMgPj0gMikge1xuICAgICAgdGhpcy5maW5pc2hDYW1wYWlnbihcbiAgICAgICAgZmFsc2UsXG4gICAgICAgIHRoaXMuY29sdW1uLmNvaGVzaW9uIDw9IDBcbiAgICAgICAgICA/ICdNYXJjaC1jb2x1bW4gQ29oZXNpb24gY29sbGFwc2VkIHVuZGVyIGF0dHJpdGlvbiBhbmQgaGFyYXNzbWVudC4nXG4gICAgICAgICAgOiAnRHJhZnQgaG9yc2VzIGFuZCB0cm9vcHMgcmFuIGNvbXBsZXRlbHkgb3V0IG9mIEZvZGRlciBhbmQgUHJvdmlzaW9ucy4nLFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQmVhY29uUGF0cm9sQWxlcnQoKTogdm9pZCB7XG4gICAgLy8gUGljayBuZWFyZXN0IGZvcnRyZXNzIGFzIHBhdHJvbCBvcmlnaW5cbiAgICBsZXQgbmVhcmVzdEZvcnQgPSB0aGlzLmdldE5vZGUoJ2ZvcnRfZ3JpcycpO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgbiBvZiBNQVBfTk9ERVMpIHtcbiAgICAgIGlmIChuLnR5cGUgPT09ICdmb3J0cmVzcycpIHtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3Qobi54IC0gdGhpcy5jb2x1bW4ueCwgbi55IC0gdGhpcy5jb2x1bW4ueSk7XG4gICAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgICAgbmVhcmVzdEZvcnQgPSBuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5wYXRyb2wgPSB7XG4gICAgICBhY3RpdmU6IHRydWUsXG4gICAgICBiZWFjb25Ob2RlSWQ6ICd0b3VyX2d1ZXQnLFxuICAgICAgc291cmNlRm9ydElkOiBuZWFyZXN0Rm9ydC5pZCxcbiAgICAgIGV0YVNlY29uZHM6IDYuNSxcbiAgICAgIG1heEV0YVNlY29uZHM6IDYuNSxcbiAgICAgIHJlc29sdmVkOiBmYWxzZSxcbiAgICB9O1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVhY29uJyk7XG4gICAgdGhpcy5lbWl0KFxuICAgICAgJ3N0YXR1c01lc3NhZ2UnLFxuICAgICAgYEJFQUNPTiBTTU9LRSBTSUdOQUwhIFBhdHJvbCByaWRlcnMgZnJvbSAke25lYXJlc3RGb3J0Lm5hbWV9IGFwcHJvYWNoaW5nXHUyMDE0dXNlIERlZmVuc2l2ZSBIYWx0IG9yIENvbGQgQ2FtcCAmIER1c2shYCxcbiAgICAgICdiZWFjb24nLFxuICAgICk7XG4gICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnYmVhY29uX2hhbHQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlUGF0cm9sQW1idXNoKCk6IHZvaWQge1xuICAgIHRoaXMucGF0cm9sLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMucGF0cm9sLnJlc29sdmVkID0gdHJ1ZTtcbiAgICB0aGlzLnBhdHJvbENvb2xkb3duID0gNS4wO1xuXG4gICAgaWYgKHRoaXMuY29sdW1uLmR1c2tBY3RpdmUpIHtcbiAgICAgIHRoaXMuc3RhdHMucGF0cm9sc0V2YWRlZCArPSAxO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0dXNNZXNzYWdlJywgJ1BhdHJvbCBtaXNzZWQgeW91ciBjb2x1bW4gaW4gdGhlIHR3aWxpZ2h0IGdsb29tIScsICdkdXNrJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0cy5hbWJ1c2hlc1N1ZmZlcmVkICs9IDE7XG4gICAgdGhpcy5jb2x1bW4uY29oZXNpb24gPSBNYXRoLm1heCgwLCB0aGlzLmNvbHVtbi5jb2hlc2lvbiAtIDE2KTtcbiAgICB0aGlzLmNvbHVtbi5wcm92aXNpb25zID0gTWF0aC5tYXgoMCwgdGhpcy5jb2x1bW4ucHJvdmlzaW9ucyAtIDEwKTtcbiAgICB0aGlzLmNvbHVtbi5mb2RkZXIgPSBNYXRoLm1heCgwLCB0aGlzLmNvbHVtbi5mb2RkZXIgLSA4KTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB0aGlzLmNvbHVtbi54LCB0aGlzLmNvbHVtbi55IC0gNDIsICdQQVRST0wgSEFSQVNTTUVOVCEgLTE2IENvaGVzaW9uJywgJyNjNDI3MjcnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAnc3RhdHVzTWVzc2FnZScsXG4gICAgICAnQ29uc3RhYmxlIFRoaWJhdWx0XFwncyBwYXRyb2wgaGFyYXNzZWQgdGhlIGJhZ2dhZ2UgdHJhaW4hIE5leHQgdGltZSwgaGFsdCBpbiB0cmVlIGxpbmVzIHdoZW4gYmVhY29ucyBzbW9rZS4nLFxuICAgICAgJ2JlYWNvbicsXG4gICAgKTtcblxuICAgIGlmICh0aGlzLmNvbHVtbi5jb2hlc2lvbiA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaENhbXBhaWduKGZhbHNlLCAnQ29uc3RhYmxlIFRoaWJhdWx0XFwncyBwYXRyb2wgY2F2YWxyeSBzaGF0dGVyZWQgeW91ciB3ZWFrZW5lZCBtYXJjaCBjb2x1bW4uJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhcnJpdmVBdE5vZGUobm9kZTogTWFwTm9kZSk6IHZvaWQge1xuICAgIHRoaXMuY29sdW1uLmN1cnJlbnROb2RlSWQgPSBub2RlLmlkO1xuICAgIHRoaXMuY29sdW1uLnRhcmdldE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5jb2x1bW4ucHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuY29sdW1uLnggPSBub2RlLng7XG4gICAgdGhpcy5jb2x1bW4ueSA9IG5vZGUueTtcbiAgICB0aGlzLmNvbHVtbi5tb2RlID0gJ2lkbGUnO1xuICAgIHRoaXMuY29sdW1uLmR1c2tBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmFjdGl2ZUVkZ2UgPSBudWxsO1xuXG4gICAgaWYgKHRoaXMuY29sdW1uLmZvcmFnZVNwcmludExlZ3MgPiAwKSB7XG4gICAgICB0aGlzLmNvbHVtbi5mb3JhZ2VTcHJpbnRMZWdzIC09IDE7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnZpc2l0ZWROb2Rlcy5oYXMobm9kZS5pZCkpIHtcbiAgICAgIHRoaXMudmlzaXRlZE5vZGVzLmFkZChub2RlLmlkKTtcbiAgICAgIHRoaXMuc3RhdHMubm9kZXNWaXNpdGVkID0gdGhpcy52aXNpdGVkTm9kZXMuc2l6ZTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZUZvcmFnaW5nUmFkaXVzQW5kRGVuaWFsKCk7XG5cbiAgICAvLyBDaGVjayBWaWN0b3J5IVxuICAgIGlmIChub2RlLnR5cGUgPT09ICdwb3J0Jykge1xuICAgICAgdGhpcy5maW5pc2hDYW1wYWlnbihcbiAgICAgICAgdHJ1ZSxcbiAgICAgICAgYFlvdXIgc3VwcGx5IGNvbHVtbiByZWFjaGVkICR7bm9kZS5uYW1lfSBpbiAke3RoaXMuZGF5fSBkYXlzIHdpdGggJHtNYXRoLnJvdW5kKHRoaXMuY29sdW1uLmNvaGVzaW9uKX0lIENvaGVzaW9uIGludGFjdCFgLFxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBdXRvLWhhcnZlc3QgdW5wbHVuZGVyZWQgdmFsbGV5IG9yIGZvcmVzdCBvbiBhcnJpdmFsIGZvciBzbW9vdGggZmxvdyFcbiAgICBpZiAobm9kZS50eXBlID09PSAndmFsbGV5JyAmJiAhdGhpcy5oYXJ2ZXN0ZWROb2Rlcy5oYXMobm9kZS5pZCkpIHtcbiAgICAgIHRoaXMuaGFydmVzdEN1cnJlbnROb2RlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG5vZGUudHlwZSA9PT0gJ2ZvcmVzdCcgJiYgIXRoaXMuaGFydmVzdGVkTm9kZXMuaGFzKG5vZGUuaWQpKSB7XG4gICAgICB0aGlzLmhhcnZlc3RDdXJyZW50Tm9kZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChub2RlLnR5cGUgPT09ICdmb3J0cmVzcycpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2ZhYmlhbl9kZWZlbnNlJyk7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICdzdGF0dXNNZXNzYWdlJyxcbiAgICAgICAgYFNraXJ0aW5nICR7bm9kZS5uYW1lfSdzIHdhbGxzOiBsb2NhbCBncmFuYXJpZXMgYXJlIGxvY2tlZCBpbnNpZGUuIE1vdmUgb24gcXVpY2tseSBvciBkZXRvdXIgdG8gYSB2YWxsZXkhYCxcbiAgICAgICAgJ25vcm1hbCcsXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXR1c01lc3NhZ2UnLCBgQXJyaXZlZCBhdCAke25vZGUubmFtZX0uIFNlbGVjdCB5b3VyIG5leHQgY29ubmVjdGVkIHJvYWQgbm9kZS5gLCAnbm9ybWFsJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVGb3JhZ2luZ1JhZGl1c0FuZERlbmlhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBjb2hlc2lvblJhdGlvID0gdGhpcy5jb2x1bW4uY29oZXNpb24gLyAxMDA7XG4gICAgY29uc3QgZm9kZGVyUmF0aW8gPSB0aGlzLmNvbHVtbi5mb2RkZXIgLyAxMDA7XG4gICAgdGhpcy5jb2x1bW4uZm9yYWdpbmdSYWRpdXNQeCA9IE1hdGgucm91bmQoOTggKyBjb2hlc2lvblJhdGlvICogNTIgKyBmb2RkZXJSYXRpbyAqIDM0KTtcbiAgICB0aGlzLmNvbHVtbi5pbkRlbmlhbFpvbmUgPSB0aGlzLmlzUG9pbnRJbkRlbmlhbFpvbmUodGhpcy5jb2x1bW4ueCwgdGhpcy5jb2x1bW4ueSkgIT09IG51bGw7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaENhbXBhaWduKHZpY3Rvcnk6IGJvb2xlYW4sIHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuY29sdW1uLm1vZGUgPSAnaWRsZSc7XG4gICAgdGhpcy5wYXRyb2wuYWN0aXZlID0gZmFsc2U7XG5cbiAgICBjb25zdCBzdXBwbHlTY29yZSA9IE1hdGgucm91bmQoXG4gICAgICB0aGlzLmNvbHVtbi5jb2hlc2lvbiAqIDYgK1xuICAgICAgICB0aGlzLmNvbHVtbi5mb2RkZXIgKiAyICtcbiAgICAgICAgdGhpcy5jb2x1bW4ucHJvdmlzaW9ucyAqIDIgK1xuICAgICAgICB0aGlzLmNvbHVtbi5maXJld29vZCAqIDEuNSxcbiAgICApO1xuICAgIGNvbnN0IHRhY3RpY0JvbnVzID1cbiAgICAgIHRoaXMuc3RhdHMudmFsbGV5c0hhcnZlc3RlZCAqIDkwICtcbiAgICAgIHRoaXMuc3RhdHMucGF0cm9sc0V2YWRlZCAqIDEyMCArXG4gICAgICB0aGlzLnN0YXRzLmR1c2tNYXJjaGVzVXNlZCAqIDYwIC1cbiAgICAgIHRoaXMuc3RhdHMuYW1idXNoZXNTdWZmZXJlZCAqIDExMDtcbiAgICBjb25zdCBzcGVlZEJvbnVzID0gdmljdG9yeSA/IE1hdGgubWF4KDAsICgyMCAtIHRoaXMuZGF5KSAqIDQ1KSA6IDA7XG4gICAgY29uc3QgdG90YWxTY29yZSA9IE1hdGgubWF4KDAsICh2aWN0b3J5ID8gNDAwIDogODApICsgc3VwcGx5U2NvcmUgKyB0YWN0aWNCb251cyArIHNwZWVkQm9udXMpO1xuXG4gICAgbGV0IGdyYWRlOiBDYW1wYWlnblN0YXRzWydncmFkZSddID0gJ0QnO1xuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICBpZiAodG90YWxTY29yZSA+PSAxNDUwKSBncmFkZSA9ICdTJztcbiAgICAgIGVsc2UgaWYgKHRvdGFsU2NvcmUgPj0gMTE4MCkgZ3JhZGUgPSAnQSc7XG4gICAgICBlbHNlIGlmICh0b3RhbFNjb3JlID49IDkyMCkgZ3JhZGUgPSAnQic7XG4gICAgICBlbHNlIGdyYWRlID0gJ0MnO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdHMgPSB7XG4gICAgICAuLi50aGlzLnN0YXRzLFxuICAgICAgZGF5c0VsYXBzZWQ6IHRoaXMuZGF5LFxuICAgICAgc2NvcmU6IHRvdGFsU2NvcmUsXG4gICAgICBncmFkZSxcbiAgICAgIHZpY3RvcnksXG4gICAgICBlbmRSZWFzb246IHJlYXNvbixcbiAgICB9O1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCB2aWN0b3J5ID8gJ3ZpY3RvcnknIDogJ2RlZmVhdCcpO1xuICAgIHRoaXMuZW1pdCgnY2FtcGFpZ25FbmRlZCcsIHRoaXMuc3RhdHMpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q29uY2VwdChpZDogQ29uY2VwdElkKSB7XG4gICAgcmV0dXJuIENPTkNFUFRTW2lkXTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENPTkNFUFRTLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB0eXBlIHsgQ2FtcGFpZ25BdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBDYW1wYWlnblNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDYW1wYWlnblN0YXRzLCBDb25jZXB0SWQsIFNhdmVkUmVjb3JkcyB9IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gZWw8VCBleHRlbmRzIEhUTUxFbGVtZW50PihpZDogc3RyaW5nKTogVCB7XG4gIGNvbnN0IG5vZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gIGlmICghbm9kZSkgdGhyb3cgbmV3IEVycm9yKGBNaXNzaW5nIERPTSBlbGVtZW50ICMke2lkfWApO1xuICByZXR1cm4gbm9kZSBhcyBUO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2ltOiBDYW1wYWlnblNpbXVsYXRpb247XG4gIHByaXZhdGUgcmVhZG9ubHkgYXVkaW86IENhbXBhaWduQXVkaW87XG4gIHByaXZhdGUgcmVhZG9ubHkgb25TdGFydENhbXBhaWduOiAoc2tpcFR1dG9yaWFsOiBib29sZWFuKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxJbmRleCA9IC0xO1xuICBwcml2YXRlIHN0YXR1c1RpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIERPTSBFbGVtZW50c1xuICBwcml2YXRlIHJlYWRvbmx5IHRpdGxlT3ZlcmxheSA9IGVsPEhUTUxEaXZFbGVtZW50PigndGl0bGUtb3ZlcmxheScpO1xuICBwcml2YXRlIHJlYWRvbmx5IHRpdGxlQmVzdFJlY29yZCA9IGVsPEhUTUxQYXJhZ3JhcGhFbGVtZW50PigndGl0bGUtYmVzdC1yZWNvcmQnKTtcbiAgcHJpdmF0ZSByZWFkb25seSB1aUxheWVyID0gZWw8SFRNTERpdkVsZW1lbnQ+KCd1aS1sYXllcicpO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkRGF5ID0gZWw8SFRNTFNwYW5FbGVtZW50PignaHVkLWRheScpO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFNlYXNvbiA9IGVsPEhUTUxTcGFuRWxlbWVudD4oJ2h1ZC1zZWFzb24nKTtcblxuICBwcml2YXRlIHJlYWRvbmx5IHZhbEZvZGRlciA9IGVsPEhUTUxTcGFuRWxlbWVudD4oJ3ZhbC1mb2RkZXInKTtcbiAgcHJpdmF0ZSByZWFkb25seSBmaWxsRm9kZGVyID0gZWw8SFRNTERpdkVsZW1lbnQ+KCdmaWxsLWZvZGRlcicpO1xuICBwcml2YXRlIHJlYWRvbmx5IHdyYXBGb2RkZXIgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ2Jhci13cmFwLWZvZGRlcicpO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgdmFsUHJvdmlzaW9ucyA9IGVsPEhUTUxTcGFuRWxlbWVudD4oJ3ZhbC1wcm92aXNpb25zJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgZmlsbFByb3Zpc2lvbnMgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ2ZpbGwtcHJvdmlzaW9ucycpO1xuICBwcml2YXRlIHJlYWRvbmx5IHdyYXBQcm92aXNpb25zID0gZWw8SFRNTERpdkVsZW1lbnQ+KCdiYXItd3JhcC1wcm92aXNpb25zJyk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSB2YWxGaXJld29vZCA9IGVsPEhUTUxTcGFuRWxlbWVudD4oJ3ZhbC1maXJld29vZCcpO1xuICBwcml2YXRlIHJlYWRvbmx5IGZpbGxGaXJld29vZCA9IGVsPEhUTUxEaXZFbGVtZW50PignZmlsbC1maXJld29vZCcpO1xuICBwcml2YXRlIHJlYWRvbmx5IHdyYXBGaXJld29vZCA9IGVsPEhUTUxEaXZFbGVtZW50PignYmFyLXdyYXAtZmlyZXdvb2QnKTtcblxuICBwcml2YXRlIHJlYWRvbmx5IHZhbENvaGVzaW9uID0gZWw8SFRNTFNwYW5FbGVtZW50PigndmFsLWNvaGVzaW9uJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgZmlsbENvaGVzaW9uID0gZWw8SFRNTERpdkVsZW1lbnQ+KCdmaWxsLWNvaGVzaW9uJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgd3JhcENvaGVzaW9uID0gZWw8SFRNTERpdkVsZW1lbnQ+KCdiYXItd3JhcC1jb2hlc2lvbicpO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuUGF1c2UgPSBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1wYXVzZScpO1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bk11dGUgPSBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1tdXRlJyk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBzdGF0dXNTdHJpcCA9IGVsPEhUTUxEaXZFbGVtZW50Pignc3RhdHVzLXN0cmlwJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3RhdHVzVGV4dCA9IGVsPEhUTUxTcGFuRWxlbWVudD4oJ3N0YXR1cy10ZXh0Jyk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSByb3V0ZUNhcmQgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ3JvdXRlLWNhcmQnKTtcbiAgcHJpdmF0ZSByZWFkb25seSByb3V0ZURlc3ROYW1lID0gZWw8SFRNTFNwYW5FbGVtZW50Pigncm91dGUtZGVzdC1uYW1lJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgcm91dGVEZXN0VGFnID0gZWw8SFRNTFNwYW5FbGVtZW50Pigncm91dGUtZGVzdC10YWcnKTtcbiAgcHJpdmF0ZSByZWFkb25seSByb3V0ZURlc3REZXNjID0gZWw8SFRNTFBhcmFncmFwaEVsZW1lbnQ+KCdyb3V0ZS1kZXN0LWRlc2MnKTtcbiAgcHJpdmF0ZSByZWFkb25seSByb3V0ZU1ldGEgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ3JvdXRlLW1ldGEnKTtcblxuICBwcml2YXRlIHJlYWRvbmx5IGxvY05hbWUgPSBlbDxIVE1MRWxlbWVudD4oJ2xvYy1uYW1lJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgbG9jU3RhdHVzID0gZWw8SFRNTFNwYW5FbGVtZW50PignbG9jLXN0YXR1cycpO1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bkZvcmFnZVZhbGxleSA9IGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWZvcmFnZS12YWxsZXknKTtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5EZWZlbnNpdmVIYWx0ID0gZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tZGVmZW5zaXZlLWhhbHQnKTtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5Db2xkRHVzayA9IGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWNvbGQtZHVzaycpO1xuXG4gIC8vIFR1dG9yaWFsXG4gIHByaXZhdGUgcmVhZG9ubHkgdHV0b3JpYWxDYXJkID0gZWw8SFRNTERpdkVsZW1lbnQ+KCd0dXRvcmlhbC1jYXJkJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgdHV0U3RlcExhYmVsID0gZWw8SFRNTERpdkVsZW1lbnQ+KCd0dXQtc3RlcC1sYWJlbCcpO1xuICBwcml2YXRlIHJlYWRvbmx5IHR1dFRpdGxlID0gZWw8SFRNTEhlYWRpbmdFbGVtZW50PigndHV0LXRpdGxlJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgdHV0Qm9keSA9IGVsPEhUTUxQYXJhZ3JhcGhFbGVtZW50PigndHV0LWJvZHknKTtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5UdXROZXh0ID0gZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tdHV0LW5leHQnKTtcblxuICAvLyBDb25jZXB0IE1vZGFsXG4gIHByaXZhdGUgcmVhZG9ubHkgY29uY2VwdE1vZGFsID0gZWw8SFRNTERpdkVsZW1lbnQ+KCdjb25jZXB0LW1vZGFsJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgY29uY2VwdFRpdGxlID0gZWw8SFRNTEhlYWRpbmdFbGVtZW50PignY29uY2VwdC10aXRsZScpO1xuICBwcml2YXRlIHJlYWRvbmx5IGNvbmNlcHRQbGFpbiA9IGVsPEhUTUxQYXJhZ3JhcGhFbGVtZW50PignY29uY2VwdC1wbGFpbicpO1xuICBwcml2YXRlIHJlYWRvbmx5IGNvbmNlcHRIaXN0b3J5ID0gZWw8SFRNTFBhcmFncmFwaEVsZW1lbnQ+KCdjb25jZXB0LWhpc3RvcnknKTtcbiAgcHJpdmF0ZSByZWFkb25seSBjb25jZXB0UmVhbHdvcmxkID0gZWw8SFRNTFNwYW5FbGVtZW50PignY29uY2VwdC1yZWFsd29ybGQnKTtcblxuICAvLyBHbG9zc2FyeSBNb2RhbFxuICBwcml2YXRlIHJlYWRvbmx5IGdsb3NzYXJ5TW9kYWwgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ2dsb3NzYXJ5LW1vZGFsJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ2xvc3NhcnlMaXN0ID0gZWw8SFRNTERpdkVsZW1lbnQ+KCdnbG9zc2FyeS1saXN0Jyk7XG5cbiAgLy8gRGVicmllZiBNb2RhbFxuICBwcml2YXRlIHJlYWRvbmx5IGRlYnJpZWZNb2RhbCA9IGVsPEhUTUxEaXZFbGVtZW50PignZGVicmllZi1tb2RhbCcpO1xuICBwcml2YXRlIHJlYWRvbmx5IGRlYnJpZWZLaWNrZXIgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ2RlYnJpZWYta2lja2VyJyk7XG4gIHByaXZhdGUgcmVhZG9ubHkgZGVicmllZlRpdGxlID0gZWw8SFRNTEhlYWRpbmdFbGVtZW50PignZGVicmllZi10aXRsZScpO1xuICBwcml2YXRlIHJlYWRvbmx5IGRlYnJpZWZTdW1tYXJ5ID0gZWw8SFRNTFBhcmFncmFwaEVsZW1lbnQ+KCdkZWJyaWVmLXN1bW1hcnknKTtcbiAgcHJpdmF0ZSByZWFkb25seSBkZWJyaWVmU3RhdHMgPSBlbDxIVE1MRGl2RWxlbWVudD4oJ2RlYnJpZWYtc3RhdHMnKTtcbiAgcHJpdmF0ZSByZWFkb25seSBkZWJyaWVmTGVzc29uID0gZWw8SFRNTFNwYW5FbGVtZW50PignZGVicmllZi1sZXNzb24nKTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBzaW06IENhbXBhaWduU2ltdWxhdGlvbixcbiAgICBhdWRpbzogQ2FtcGFpZ25BdWRpbyxcbiAgICBvblN0YXJ0Q2FtcGFpZ246IChza2lwVHV0b3JpYWw6IGJvb2xlYW4pID0+IHZvaWQsXG4gICkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uU3RhcnRDYW1wYWlnbiA9IG9uU3RhcnRDYW1wYWlnbjtcblxuICAgIHRoaXMuYmluZEJ1dHRvbnMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTYXZlZFJlY29yZHMocmVjb3JkczogU2F2ZWRSZWNvcmRzKTogdm9pZCB7XG4gICAgaWYgKHJlY29yZHMuY2FtcGFpZ25zQ29tcGxldGVkID4gMCAmJiByZWNvcmRzLmJlc3REYXlzICE9PSBudWxsKSB7XG4gICAgICB0aGlzLnRpdGxlQmVzdFJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IFJlY29yZDogJHtyZWNvcmRzLmJlc3RTY29yZX0gcHRzIFx1MDBCNyBSZWFjaGVkIFBvcnQgaW4gJHtyZWNvcmRzLmJlc3REYXlzfSBkYXlzICgke3JlY29yZHMuY2FtcGFpZ25zQ29tcGxldGVkfSBjb21wbGV0ZWQpYDtcbiAgICB9IGVsc2UgaWYgKHJlY29yZHMuYmVzdFNjb3JlID4gMCkge1xuICAgICAgdGhpcy50aXRsZUJlc3RSZWNvcmQudGV4dENvbnRlbnQgPSBgSGlnaGVzdCBIaXN0b3JpYW4gU2NvcmU6ICR7cmVjb3Jkcy5iZXN0U2NvcmV9IHB0c2A7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0UmVjb3JkLnRleHRDb250ZW50ID0gJyc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQnV0dG9ucygpOiB2b2lkIHtcbiAgICBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zdGFydC1nYW1lJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9uU3RhcnRDYW1wYWlnbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zdGFydC1xdWljaycpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vblN0YXJ0Q2FtcGFpZ24odHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKCF0aGlzLnNpbS5wYXVzZWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgICB9KTtcblxuICAgIGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWdsb3NzYXJ5JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgIH0pO1xuXG4gICAgZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tZ2xvc3NhcnktY2xvc2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnNldE1vZGFsUGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXR1dG9yaWFsJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnN0YXJ0VHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXR1dC1za2lwJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmVuZFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dE5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmFkdmFuY2VUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tY2FuY2VsLXJvdXRlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZWxlY3ROb2RlKG51bGwpO1xuICAgIH0pO1xuXG4gICAgZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tY29uZmlybS1tYXJjaCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uY29uZmlybU1hcmNoKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkZvcmFnZVZhbGxleS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmhhcnZlc3RDdXJyZW50Tm9kZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5EZWZlbnNpdmVIYWx0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0udHJpZ2dlckRlZmVuc2l2ZUhhbHQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ29sZER1c2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS50cmlnZ2VyQ29sZFByb3Zpc2lvbnNEdXNrKCk7XG4gICAgfSk7XG5cbiAgICBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1jb25jZXB0LWNsb3NlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgfSk7XG5cbiAgICBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1kZWJyaWVmLXJlcGxheScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5kZWJyaWVmTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLm9uU3RhcnRDYW1wYWlnbih0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBwbGF5ZXJzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKCF0aGlzLnNpbS5wYXVzZWQpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlIJykge1xuICAgICAgICB0aGlzLnNpbS50cmlnZ2VyRGVmZW5zaXZlSGFsdCgpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlEJykge1xuICAgICAgICB0aGlzLnNpbS50cmlnZ2VyQ29sZFByb3Zpc2lvbnNEdXNrKCk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0VudGVyJyAmJiB0aGlzLnNpbS5zZWxlY3RlZE5vZGVJZCkge1xuICAgICAgICB0aGlzLnNpbS5jb25maXJtTWFyY2goKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnRXNjYXBlJykge1xuICAgICAgICBpZiAoIXRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICAgIHRoaXMuc2ltLnNldE1vZGFsUGF1c2VkKGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIGlmICghdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICAgIHRoaXMuc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0Tm9kZShudWxsKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB0aGlzLnJlbmRlcigpKTtcblxuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAoa2V5KSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0dXNNZXNzYWdlJywgKG1zZywgdG9uZSA9ICdub3JtYWwnKSA9PiB7XG4gICAgICB0aGlzLnNob3dTdGF0dXNCYW5uZXIobXNnLCB0b25lKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdjb25jZXB0VW5sb2NrZWQnLCAoaWQpID0+IHtcbiAgICAgIHRoaXMuc2hvd0NvbmNlcHRNb2RhbChpZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignY2FtcGFpZ25FbmRlZCcsIChzdGF0cykgPT4ge1xuICAgICAgdGhpcy5zaG93RGVicmllZk1vZGFsKHN0YXRzKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93R2FtZXBsYXkod2l0aFR1dG9yaWFsOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5kZWJyaWVmTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIGlmICh3aXRoVHV0b3JpYWwpIHtcbiAgICAgIHRoaXMuc3RhcnRUdXRvcmlhbCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZFR1dG9yaWFsKCk7XG4gICAgICB0aGlzLnNob3dTdGF0dXNCYW5uZXIoXG4gICAgICAgICdUYXAgYW55IGhpZ2hsaWdodGVkIHJvYWQgbm9kZSB0byBjb21wYXJlIHN1cHBseSBjb3N0cyBhbmQgY2hhcnQgeW91ciBtYXJjaCB0byBQb3J0LWRlLWxhLU1lci4nLFxuICAgICAgICAnbm9ybWFsJyxcbiAgICAgICk7XG4gICAgfVxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAwO1xuICAgIHRoaXMucmVuZGVyVHV0b3JpYWxTdGVwKCk7XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsSW5kZXggKz0gMTtcbiAgICBpZiAodGhpcy50dXRvcmlhbEluZGV4ID49IFRVVE9SSUFMX1NURVBTLmxlbmd0aCkge1xuICAgICAgdGhpcy5lbmRUdXRvcmlhbCgpO1xuICAgICAgdGhpcy5zaG93U3RhdHVzQmFubmVyKFxuICAgICAgICAnVHV0b3JpYWwgY29tcGxldGUhIFRhcCBWYWwtZFxcJ09yIChnb2xkZW4gdmFsbGV5KSBvciBCb2lzLVZlcnQgKGZvcmVzdCkgdG8gYmVnaW4geW91ciBtYXJjaC4nLFxuICAgICAgICAnbm9ybWFsJyxcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMucmVuZGVyVHV0b3JpYWxTdGVwKCk7XG4gIH1cblxuICBwcml2YXRlIGVuZFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxJbmRleCA9IC0xO1xuICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbFN0ZXAoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxJbmRleF07XG4gICAgaWYgKCFzdGVwKSB7XG4gICAgICB0aGlzLmVuZFR1dG9yaWFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudHV0U3RlcExhYmVsLnRleHRDb250ZW50ID0gYFN0ZXAgJHtzdGVwLnN0ZXB9IG9mICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofSBcdTAwQjcgQ2FtcGFpZ24gR3VpZGVgO1xuICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgIHRoaXMudHV0Qm9keS50ZXh0Q29udGVudCA9IHN0ZXAuYm9keTtcbiAgICB0aGlzLmJ0blR1dE5leHQudGV4dENvbnRlbnQgPSBzdGVwLm5leHRMYWJlbDtcbiAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0NvbmNlcHRNb2RhbChpZDogQ29uY2VwdElkKTogdm9pZCB7XG4gICAgY29uc3QgZW50cnkgPSBDT05DRVBUU1tpZF07XG4gICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgIHRoaXMuY29uY2VwdFRpdGxlLnRleHRDb250ZW50ID0gZW50cnkudGl0bGU7XG4gICAgdGhpcy5jb25jZXB0UGxhaW4udGV4dENvbnRlbnQgPSBlbnRyeS5wbGFpbkRlZmluaXRpb247XG4gICAgdGhpcy5jb25jZXB0SGlzdG9yeS50ZXh0Q29udGVudCA9IGVudHJ5Lmhpc3RvcmljYWxDb250ZXh0O1xuICAgIHRoaXMuY29uY2VwdFJlYWx3b3JsZC50ZXh0Q29udGVudCA9IGVudHJ5LnJlYWxXb3JsZExpbms7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5HbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5zZXRNb2RhbFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLmdsb3NzYXJ5TGlzdC5pbm5lckhUTUwgPSAnJztcblxuICAgIGNvbnN0IGFsbElkcyA9IE9iamVjdC5rZXlzKENPTkNFUFRTKSBhcyBDb25jZXB0SWRbXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGFsbElkcykge1xuICAgICAgY29uc3QgYyA9IENPTkNFUFRTW2lkXTtcbiAgICAgIGNvbnN0IHVubG9ja2VkID0gdGhpcy5zaW0udW5sb2NrZWRDb25jZXB0cy5oYXMoaWQpO1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWVudHJ5JztcbiAgICAgIGRpdi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxoND4ke2MudGVybX0gJHt1bmxvY2tlZCA/ICcnIDogJzxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6IzdhNjA0MjtcIj4oUHJldmlldyk8L3NwYW4+J308L2g0PlxuICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowIDAgNnB4O2ZvbnQtc2l6ZToxNHB4O1wiPiR7Yy5wbGFpbkRlZmluaXRpb259PC9wPlxuICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowO2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiMzOTU1NmU7XCI+PHN0cm9uZz5SZWFsLVdvcmxkIExpbms6PC9zdHJvbmc+ICR7Yy5yZWFsV29ybGRMaW5rfTwvcD5cbiAgICAgIGA7XG4gICAgICB0aGlzLmdsb3NzYXJ5TGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cblxuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0RlYnJpZWZNb2RhbChzdGF0czogQ2FtcGFpZ25TdGF0cyk6IHZvaWQge1xuICAgIHRoaXMuZW5kVHV0b3JpYWwoKTtcbiAgICB0aGlzLnJvdXRlQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcblxuICAgIHRoaXMuZGVicmllZktpY2tlci50ZXh0Q29udGVudCA9IHN0YXRzLnZpY3RvcnlcbiAgICAgID8gYENhbXBhaWduIFZpY3RvcnkgXHUwMEI3IEdyYWRlICR7c3RhdHMuZ3JhZGV9YFxuICAgICAgOiAnQ2FtcGFpZ24gQ29sbGFwc2UgXHUwMEI3IExvZ2lzdGljcyBGYWlsdXJlJztcbiAgICB0aGlzLmRlYnJpZWZUaXRsZS50ZXh0Q29udGVudCA9IHN0YXRzLnZpY3RvcnlcbiAgICAgID8gJ1BvcnQtZGUtbGEtTWVyIFJlYWNoZWQhJ1xuICAgICAgOiAnVGhlIENvbHVtbiBTY2F0dGVyZWQnO1xuICAgIHRoaXMuZGVicmllZlN1bW1hcnkudGV4dENvbnRlbnQgPSBzdGF0cy5lbmRSZWFzb247XG5cbiAgICB0aGlzLmRlYnJpZWZTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+PHNwYW4+SGlzdG9yaWFuIFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzdGF0cy5zY29yZX0gcHRzICgke3N0YXRzLmdyYWRlfSk8L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj48c3Bhbj5EYXlzIG9uIHRoZSBSb2FkPC9zcGFuPjxzdHJvbmc+JHtzdGF0cy5kYXlzRWxhcHNlZH0gRGF5czwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdFwiPjxzcGFuPlZhbGxleXMgSGFydmVzdGVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0cy52YWxsZXlzSGFydmVzdGVkfSAoJHtzdGF0cy5mb3JhZ2VTcHJpbnRzVHJpZ2dlcmVkfSBTcHJpbnRzKTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdFwiPjxzcGFuPlBhdHJvbHMgRXZhZGVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0cy5wYXRyb2xzRXZhZGVkfSAoJHtzdGF0cy5hbWJ1c2hlc1N1ZmZlcmVkfSBBbWJ1c2hlcyk8L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj48c3Bhbj5EZWZlbnNpdmUgSGFsdHM8L3NwYW4+PHN0cm9uZz4ke3N0YXRzLmRlZmVuc2l2ZUhhbHRzVXNlZH08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj48c3Bhbj5Db2xkIER1c2sgTWFyY2hlczwvc3Bhbj48c3Ryb25nPiR7c3RhdHMuZHVza01hcmNoZXNVc2VkfTwvc3Ryb25nPjwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmRlYnJpZWZMZXNzb24udGV4dENvbnRlbnQgPSBzdGF0cy52aWN0b3J5XG4gICAgICA/ICdZb3VyIGNvbHVtbiBvdmVyY2FtZSBDb25zdGFibGUgVGhpYmF1bHQgZGUgVmFsb2lzXFwncyBGYWJpYW4gZGVuaWFsIHpvbmVzIGJ5IGJ1ZGdldGluZyBmb2RkZXIsIGRpdmVydGluZyBpbnRvIHVucGx1bmRlcmVkIHZhbGxleXMgZm9yIEZvcmFnZSBTcHJpbnRzLCBhbmQgdGltaW5nIHRyZWUtbGluZSBoYWx0cyBvciBjb2xkIGR1c2sgbWFyY2hlcy4gSW4gYm90aCAxMzcyIGFuZCBtb2Rlcm4gbG9naXN0aWNzLCBzdXBwbHkgcGxhbm5pbmcgYmVhdHMgYnJ1dGUgZm9yY2UuJ1xuICAgICAgOiAnQ29uc3RhYmxlIFRoaWJhdWx0XFwncyBGYWJpYW4gc3RyYXRlZ3kgc3VjY2VlZGVkIHdpdGhvdXQgZmlnaHRpbmcgYSBwaXRjaGVkIGJhdHRsZTogY2xlYXJlZCBncmFuYXJpZXMsIG11ZGR5IHNlYXNvbmFsIHJvYWRzLCBhbmQgcGF0cm9sIGhhcmFzc21lbnQgZHJhaW5lZCB5b3VyIGNvbHVtblxcJ3Mgc3VwcGxpZXMuIFRyeSBkZXRvdXJpbmcgdG8gZ29sZGVuIHZhbGxleXMgZWFybHkgYW5kIGhhbHRpbmcgaW4gdHJlZSBsaW5lcyB3aGVuIGJlYWNvbnMgc21va2UhJztcblxuICAgIHRoaXMuZGVicmllZk1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93U3RhdHVzQmFubmVyKG1zZzogc3RyaW5nLCB0b25lOiAnbm9ybWFsJyB8ICdiZWFjb24nIHwgJ3NwcmludCcgfCAnZHVzaycpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXR1c1RleHQudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy5zdGF0dXNTdHJpcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nLCAnYWxlcnQtYmVhY29uJywgJ2FsZXJ0LXNwcmludCcsICdhbGVydC1kdXNrJyk7XG4gICAgaWYgKHRvbmUgPT09ICdiZWFjb24nKSB0aGlzLnN0YXR1c1N0cmlwLmNsYXNzTGlzdC5hZGQoJ2FsZXJ0LWJlYWNvbicpO1xuICAgIGVsc2UgaWYgKHRvbmUgPT09ICdzcHJpbnQnKSB0aGlzLnN0YXR1c1N0cmlwLmNsYXNzTGlzdC5hZGQoJ2FsZXJ0LXNwcmludCcpO1xuICAgIGVsc2UgaWYgKHRvbmUgPT09ICdkdXNrJykgdGhpcy5zdGF0dXNTdHJpcC5jbGFzc0xpc3QuYWRkKCdhbGVydC1kdXNrJyk7XG5cbiAgICBpZiAodGhpcy5zdGF0dXNUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuc3RhdHVzVGltZW91dCk7XG4gICAgfVxuICAgIGlmICh0b25lICE9PSAnYmVhY29uJykge1xuICAgICAgdGhpcy5zdGF0dXNUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuc2ltLnBhdHJvbC5hY3RpdmUpIHtcbiAgICAgICAgICB0aGlzLnN0YXR1c1N0cmlwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB9XG4gICAgICB9LCA2NTAwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU11dGVCdXR0b24oKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJykgcmV0dXJuO1xuXG4gICAgY29uc3QgY29sID0gdGhpcy5zaW0uY29sdW1uO1xuICAgIGNvbnN0IHNlYXNvbiA9IHRoaXMuc2ltLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IGN1ck5vZGUgPSB0aGlzLnNpbS5nZXROb2RlKGNvbC5jdXJyZW50Tm9kZUlkKTtcblxuICAgIHRoaXMuaHVkRGF5LnRleHRDb250ZW50ID0gYERheSAke3RoaXMuc2ltLmRheX1gO1xuICAgIHRoaXMuaHVkU2Vhc29uLnRleHRDb250ZW50ID0gYCR7c2Vhc29uLm5hbWV9IFx1MDBCNyAke3NlYXNvbi53ZWF0aGVyTGFiZWx9YDtcblxuICAgIHRoaXMudXBkYXRlQmFyKHRoaXMudmFsRm9kZGVyLCB0aGlzLmZpbGxGb2RkZXIsIHRoaXMud3JhcEZvZGRlciwgY29sLmZvZGRlciwgMjUpO1xuICAgIHRoaXMudXBkYXRlQmFyKHRoaXMudmFsUHJvdmlzaW9ucywgdGhpcy5maWxsUHJvdmlzaW9ucywgdGhpcy53cmFwUHJvdmlzaW9ucywgY29sLnByb3Zpc2lvbnMsIDI1KTtcbiAgICB0aGlzLnVwZGF0ZUJhcih0aGlzLnZhbEZpcmV3b29kLCB0aGlzLmZpbGxGaXJld29vZCwgdGhpcy53cmFwRmlyZXdvb2QsIGNvbC5maXJld29vZCwgMjIpO1xuICAgIHRoaXMudXBkYXRlQmFyKHRoaXMudmFsQ29oZXNpb24sIHRoaXMuZmlsbENvaGVzaW9uLCB0aGlzLndyYXBDb2hlc2lvbiwgY29sLmNvaGVzaW9uLCAzMCk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gdGhpcy5zaW0ucGF1c2VkID8gJ1Jlc3VtZScgOiAnUGF1c2UnO1xuXG4gICAgLy8gTG9jYXRpb24gJiBUYWN0aWNhbCBCYXIgc3RhdHVzXG4gICAgdGhpcy5sb2NOYW1lLnRleHRDb250ZW50ID0gY3VyTm9kZS5uYW1lO1xuICAgIGlmICh0aGlzLnNpbS5wYXRyb2wuYWN0aXZlKSB7XG4gICAgICB0aGlzLmxvY1N0YXR1cy50ZXh0Q29udGVudCA9IGBcdTI2QTAgUGF0cm9sIGluYm91bmQgKCR7TWF0aC5jZWlsKHRoaXMuc2ltLnBhdHJvbC5ldGFTZWNvbmRzKX1zKSEgSGFsdCBvciBEdXNrIWA7XG4gICAgfSBlbHNlIGlmIChjb2wubW9kZSA9PT0gJ2RlZmVuc2l2ZV9oYWx0Jykge1xuICAgICAgdGhpcy5sb2NTdGF0dXMudGV4dENvbnRlbnQgPSBgVHJlZS1saW5lIGhhbHQgKCR7TWF0aC5jZWlsKGNvbC5oYWx0VGltZXIpfXMpIFx1MDBCNyBNb3JhbGUgd2FybWluZ2A7XG4gICAgfSBlbHNlIGlmIChjb2wubW9kZSA9PT0gJ2R1c2tfbWFyY2gnKSB7XG4gICAgICB0aGlzLmxvY1N0YXR1cy50ZXh0Q29udGVudCA9IGBEdXNrIE1hcmNoIFx1MDBCNyBaZXJvIHNtb2tlIHN0ZWFsdGhgO1xuICAgIH0gZWxzZSBpZiAoY29sLm1vZGUgPT09ICdtYXJjaGluZycpIHtcbiAgICAgIHRoaXMubG9jU3RhdHVzLnRleHRDb250ZW50ID1cbiAgICAgICAgY29sLmZvcmFnZVNwcmludExlZ3MgPiAwXG4gICAgICAgICAgPyBgRm9yYWdlIFNwcmludCEgKCs0NSUgc3BlZWQpYFxuICAgICAgICAgIDogY29sLmluRGVuaWFsWm9uZVxuICAgICAgICAgICAgPyBgSW4gRGVuaWFsIFpvbmUgXHUwMEI3IEZvcmFnZSByZWR1Y2VkYFxuICAgICAgICAgICAgOiBgTWFyY2hpbmcgXHUwMEI3IEZvcmFnaW5nIHJhZGl1cyAke2NvbC5mb3JhZ2luZ1JhZGl1c1B4fW1gO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzcHJpbnRTdWZmaXggPSBjb2wuZm9yYWdlU3ByaW50TGVncyA+IDAgPyBgIFx1MDBCNyBTcHJpbnQgKCR7Y29sLmZvcmFnZVNwcmludExlZ3N9KWAgOiAnJztcbiAgICAgIHRoaXMubG9jU3RhdHVzLnRleHRDb250ZW50ID0gYFJlYWR5IFx1MDBCNyBUYXAgYSBnbG93aW5nIG5vZGUke3NwcmludFN1ZmZpeH1gO1xuICAgIH1cblxuICAgIC8vIEhhcnZlc3QgYnV0dG9uIHZpc2liaWxpdHlcbiAgICBjb25zdCBjYW5IYXJ2ZXN0SGVyZSA9XG4gICAgICBjb2wubW9kZSA9PT0gJ2lkbGUnICYmXG4gICAgICBCb29sZWFuKGN1ck5vZGUuaGFydmVzdEJvbnVzKSAmJlxuICAgICAgIXRoaXMuc2ltLmhhcnZlc3RlZE5vZGVzLmhhcyhjdXJOb2RlLmlkKTtcbiAgICB0aGlzLmJ0bkZvcmFnZVZhbGxleS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhY2FuSGFydmVzdEhlcmUpO1xuXG4gICAgLy8gRGVmZW5zaXZlIEhhbHQgJiBDb2xkIER1c2sgYnV0dG9uIHN0YXRlXG4gICAgdGhpcy5idG5EZWZlbnNpdmVIYWx0LmRpc2FibGVkID0gY29sLm1vZGUgPT09ICdkZWZlbnNpdmVfaGFsdCcgfHwgY29sLmZpcmV3b29kIDwgODtcbiAgICB0aGlzLmJ0bkNvbGREdXNrLmRpc2FibGVkID0gY29sLmR1c2tBY3RpdmUgJiYgIXRoaXMuc2ltLnBhdHJvbC5hY3RpdmU7XG5cbiAgICAvLyBSb3V0ZSBQbGFubmluZyBDYXJkXG4gICAgaWYgKHRoaXMuc2ltLnNlbGVjdGVkTm9kZUlkICYmIGNvbC5tb2RlID09PSAnaWRsZScpIHtcbiAgICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLnNpbS5wcmV2aWV3Um91dGUodGhpcy5zaW0uc2VsZWN0ZWROb2RlSWQpO1xuICAgICAgaWYgKHByZXZpZXcpIHtcbiAgICAgICAgdGhpcy5yb3V0ZURlc3ROYW1lLnRleHRDb250ZW50ID0gcHJldmlldy5kZXN0Tm9kZS5uYW1lO1xuICAgICAgICB0aGlzLnJvdXRlRGVzdERlc2MudGV4dENvbnRlbnQgPSBwcmV2aWV3LmRlc3ROb2RlLmRlc2NyaXB0aW9uO1xuXG4gICAgICAgIHRoaXMucm91dGVEZXN0VGFnLmNsYXNzTmFtZSA9ICdyb3V0ZS10YWcnO1xuICAgICAgICBpZiAocHJldmlldy5jcm9zc2VzRGVuaWFsWm9uZSkge1xuICAgICAgICAgIHRoaXMucm91dGVEZXN0VGFnLnRleHRDb250ZW50ID0gJ0RlbmlhbCBab25lIFJpc2snO1xuICAgICAgICAgIHRoaXMucm91dGVEZXN0VGFnLmNsYXNzTGlzdC5hZGQoJ2RhbmdlcicpO1xuICAgICAgICB9IGVsc2UgaWYgKHByZXZpZXcuY2FuSGFydmVzdFZhbGxleSkge1xuICAgICAgICAgIHRoaXMucm91dGVEZXN0VGFnLnRleHRDb250ZW50ID0gJ1VucGx1bmRlcmVkIFZhbGxleSc7XG4gICAgICAgICAgdGhpcy5yb3V0ZURlc3RUYWcuY2xhc3NMaXN0LmFkZCgndmFsbGV5Jyk7XG4gICAgICAgIH0gZWxzZSBpZiAocHJldmlldy5kZXN0Tm9kZS50eXBlID09PSAncG9ydCcpIHtcbiAgICAgICAgICB0aGlzLnJvdXRlRGVzdFRhZy50ZXh0Q29udGVudCA9ICdPYmplY3RpdmUgUG9ydCc7XG4gICAgICAgICAgdGhpcy5yb3V0ZURlc3RUYWcuY2xhc3NMaXN0LmFkZCgndmFsbGV5Jyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5yb3V0ZURlc3RUYWcudGV4dENvbnRlbnQgPSBwcmV2aWV3LmNvbmRpdGlvbi50b1VwcGVyQ2FzZSgpICsgJyBST0FEJztcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGJvbnVzTGluZSA9IHByZXZpZXcuY2FuSGFydmVzdFZhbGxleVxuICAgICAgICAgID8gYDxkaXYgc3R5bGU9XCJjb2xvcjojMmY1YjNhO2ZvbnQtd2VpZ2h0OjcwMDtcIj5cdTI2MDUgK0hhcnZlc3QgJmFtcDsgU3ByaW50PC9kaXY+YFxuICAgICAgICAgIDogcHJldmlldy5kZXN0Tm9kZS50eXBlID09PSAnZm9yZXN0JyAmJiAhdGhpcy5zaW0uaGFydmVzdGVkTm9kZXMuaGFzKHByZXZpZXcudG9JZClcbiAgICAgICAgICAgID8gYDxkaXYgc3R5bGU9XCJjb2xvcjojMmY1YjNhO2ZvbnQtd2VpZ2h0OjcwMDtcIj5cdTI2MDUgK0ZpcmV3b29kIFNoZWx0ZXI8L2Rpdj5gXG4gICAgICAgICAgICA6IGA8ZGl2PkZvcmFnZTogJHtwcmV2aWV3LmNyb3NzZXNEZW5pYWxab25lID8gJ0RlbmllZCAoLTY1JSknIDogJ05vcm1hbCd9PC9kaXY+YDtcblxuICAgICAgICB0aGlzLnJvdXRlTWV0YS5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPGRpdj48c3Ryb25nPlRyYXZlbDo8L3N0cm9uZz4gJHtwcmV2aWV3LmRheXN9IERheXM8L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzdHJvbmc+Rm9kZGVyIEVzdDo8L3N0cm9uZz4gLSR7cHJldmlldy5lc3RGb2RkZXJDb3N0fTwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5Qcm92aXNpb25zOjwvc3Ryb25nPiAtJHtwcmV2aWV3LmVzdFByb3Zpc2lvbnNDb3N0fTwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5GaXJld29vZDo8L3N0cm9uZz4gLSR7cHJldmlldy5lc3RGaXJld29vZENvc3R9PC9kaXY+XG4gICAgICAgICAgJHtib251c0xpbmV9XG4gICAgICAgICAgPGRpdj48c3Ryb25nPlNwZWVkOjwvc3Ryb25nPiAke3ByZXZpZXcuaXNGb3JhZ2VTcHJpbnQgPyAnKzQ1JSBTcHJpbnQnIDogJ1N0YW5kYXJkJ308L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgICAgdGhpcy5yb3V0ZUNhcmQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucm91dGVDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQmFyKFxuICAgIHZhbEVsOiBIVE1MU3BhbkVsZW1lbnQsXG4gICAgZmlsbEVsOiBIVE1MRGl2RWxlbWVudCxcbiAgICB3cmFwRWw6IEhUTUxEaXZFbGVtZW50LFxuICAgIHZhbHVlOiBudW1iZXIsXG4gICAgbG93VGhyZXNob2xkOiBudW1iZXIsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHJvdW5kZWQgPSBNYXRoLnJvdW5kKE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdmFsdWUpKSk7XG4gICAgdmFsRWwudGV4dENvbnRlbnQgPSBgJHtyb3VuZGVkfWA7XG4gICAgZmlsbEVsLnN0eWxlLndpZHRoID0gYCR7cm91bmRlZH0lYDtcbiAgICB3cmFwRWwuY2xhc3NMaXN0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SyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQzlCLFlBQU0sU0FBUyxLQUFLO0FBQ3BCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsWUFBRSxlQUFlO0FBQ2pCLGNBQUksVUFBVSxJQUFJO0FBQUEsUUFDcEIsQ0FBQztBQUNELGVBQU8saUJBQWlCLHdCQUF3QixNQUFNO0FBQ3BELGNBQUksVUFBVSxLQUFLO0FBQUEsUUFDckIsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU87QUFBQSxVQUNMLFFBQVEsSUFBSTtBQUFBLFVBQ1osT0FBTyxJQUFJLE1BQU07QUFBQSxVQUNqQixPQUFPLEtBQUssTUFBTSxJQUFJLE9BQU8sUUFBUTtBQUFBLFVBQ3JDLEtBQUssSUFBSTtBQUFBLFVBQ1QsUUFBUSxJQUFJLFVBQVUsSUFBSTtBQUFBLFVBQzFCLFFBQVE7QUFBQSxZQUNOLEdBQUcsS0FBSyxNQUFNLElBQUksT0FBTyxDQUFDO0FBQUEsWUFDMUIsR0FBRyxLQUFLLE1BQU0sSUFBSSxPQUFPLENBQUM7QUFBQSxZQUMxQixRQUFRLElBQUksT0FBTztBQUFBLFlBQ25CLE1BQU0sSUFBSSxPQUFPO0FBQUEsWUFDakIsUUFBUSxLQUFLLE1BQU0sSUFBSSxPQUFPLE1BQU07QUFBQSxZQUNwQyxZQUFZLEtBQUssTUFBTSxJQUFJLE9BQU8sVUFBVTtBQUFBLFlBQzVDLFVBQVUsS0FBSyxNQUFNLElBQUksT0FBTyxRQUFRO0FBQUEsWUFDeEMsVUFBVSxLQUFLLE1BQU0sSUFBSSxPQUFPLFFBQVE7QUFBQSxVQUMxQztBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxJQUFJLENBQUM7QUFDbkQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUNBLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsY0FBYyxlQUFlLE1BQU07QUFDakMsc0JBQWMsWUFBWTtBQUFBLE1BQzVCO0FBQUEsTUFDQSxXQUFXLFFBQWdCO0FBQ3pCLFlBQUksV0FBVyxNQUFNO0FBQUEsTUFDdkI7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
