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

  // ../tmp/pf-build-phaser-shim-hoUHQf/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-hoUHQf/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/HighlandScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/education.ts
  var CROPS = {
    coffee: {
      id: "coffee",
      name: "Highland Coffee",
      idealZone: "valley",
      seedCost: 8,
      growSeconds: 18,
      basePrice: 22,
      granaryValue: 0,
      spriteFrame: 1,
      summary: "High trade value in amole! Thrives on warm Lower Valley slopes.",
      monsoonNote: "Sensitive to heavy Kiremt flooding in low valleys."
    },
    teff: {
      id: "teff",
      name: "Golden Teff",
      idealZone: "terrace",
      seedCost: 5,
      growSeconds: 14,
      basePrice: 13,
      granaryValue: 18,
      spriteFrame: 2,
      summary: "Nutritious highland staple grain. Feeds the Granary or sells well.",
      monsoonNote: "Grows steadily on Mid-Terraces with good drainage."
    },
    barley: {
      id: "barley",
      name: "Highland Barley",
      idealZone: "plateau",
      seedCost: 5,
      growSeconds: 13,
      basePrice: 11,
      granaryValue: 16,
      spriteFrame: 3,
      summary: "Hardy cool-climate grain. Flourishes on the High Plateau even in storms.",
      monsoonNote: "Loves cool Kiremt monsoon moisture (+25% bonus!)."
    }
  };
  var ZONE_INFO = {
    valley: {
      name: "Lower Valley",
      altitude: "1,600m \u2013 1,900m",
      idealCrop: "coffee",
      climate: "Warm, river-fed slopes ideal for Coffee."
    },
    terrace: {
      name: "Mid-Terrace",
      altitude: "1,900m \u2013 2,400m",
      idealCrop: "teff",
      climate: "Mild sunlit stone terraces ideal for Golden Teff."
    },
    plateau: {
      name: "High Plateau",
      altitude: "2,400m \u2013 3,000m",
      idealCrop: "barley",
      climate: "Cool, breezy tableland ideal for hardy Barley."
    }
  };
  var SEASONS = [
    {
      id: "bega",
      name: "Bega (Dry Harvest)",
      shortName: "Bega",
      weather: "Warm dry skies & busy caravan roads.",
      cropEffects: "Normal growth; steady caravan traffic.",
      priceMultiplier: { coffee: 1, teff: 1, barley: 1 }
    },
    {
      id: "belg",
      name: "Belg (Spring Rains)",
      shortName: "Belg",
      weather: "Gentle showers nourish terraced soil.",
      cropEffects: "+15% growth speed across all terraces.",
      priceMultiplier: { coffee: 1.15, teff: 1, barley: 0.95 }
    },
    {
      id: "kiremt",
      name: "Kiremt (Monsoon)",
      shortName: "Kiremt",
      weather: "Heavy highland rains & mist.",
      cropEffects: "Barley thrives (+25%); Lower Valley Coffee slows unless Archive Lv.3.",
      priceMultiplier: { coffee: 1.25, teff: 1.15, barley: 0.9 }
    },
    {
      id: "tseday",
      name: "Tseday (Blossom)",
      shortName: "Tseday",
      weather: "Bright skies & lively Market Jubilees.",
      cropEffects: "High caravan demand & Market Jubilee bonuses!",
      priceMultiplier: { coffee: 1.1, teff: 1.2, barley: 1.15 }
    }
  ];
  var TOLL_CONFIG = {
    low: {
      label: "Low Toll (4 Amole)",
      fee: 4,
      caravanInterval: 10.5,
      stabilityDelta: 1,
      desc: "Attracts frequent caravans & boosts merchant goodwill."
    },
    fair: {
      label: "Fair Toll (8 Amole)",
      fee: 8,
      caravanInterval: 14,
      stabilityDelta: 0,
      desc: "Balanced pass revenue and steady trade flow."
    },
    high: {
      label: "High Toll (14 Amole)",
      fee: 14,
      caravanInterval: 20,
      stabilityDelta: -2,
      desc: "High fee per caravan, but fewer merchants choose this pass."
    }
  };
  var ARCHIVE_TIERS = [
    {
      tier: 0,
      name: "Carved Sanctuary (Base)",
      cost: 0,
      benefit: "Preserves basic provincial records."
    },
    {
      tier: 1,
      name: "Weather Scriptorium",
      cost: 35,
      benefit: "Unlocks Seasonal Weather & Monsoon Forecast in the top bar."
    },
    {
      tier: 2,
      name: "Trade Ledger Vault",
      cost: 65,
      benefit: "Unlocks Market Price Trends & raises Province Stability (+12%)."
    },
    {
      tier: 3,
      name: "Royal Highland Almanac",
      cost: 100,
      benefit: "Cuts monsoon crop damage by 50%, expands Granary (+40), & +250 Score!"
    }
  ];
  var TUTORIAL_STEPS = [
    {
      index: 0,
      title: "Welcome, Highland Steward!",
      body: "Your highland province spans three elevation zones: Lower Valley (Coffee), Mid-Terrace (Teff), and High Plateau (Barley). Tap any stone terrace plot on the map to plant a crop that matches its elevation!",
      actionHint: "Tap a terrace plot and plant a crop (or click Next).",
      highlightTarget: "plot"
    },
    {
      index: 1,
      title: "Protect Your Granary Reserve",
      body: "Every season, your settlement eats grain from the circular Granary Storehouse. Keeping at least 30% in reserve (your Reserve Ratio) protects families during sudden monsoons or trade delays.",
      actionHint: "Tap the Granary button or building to inspect reserves.",
      highlightTarget: "granary"
    },
    {
      index: 2,
      title: "Amole Currency & Pass Tolls",
      body: "Caravans cross your Stone-Arch Pass carrying rectangular salt bars called amole\u2014historical Ethiopian highland currency. Set fair pass tolls and sell surplus Coffee, Teff, or Barley for amole!",
      actionHint: "Tap the Stone-Arch Pass or Trade & Tolls to set tolls.",
      highlightTarget: "pass"
    },
    {
      index: 3,
      title: "Preserve the Monastic Archive",
      body: "Invest amole at the red Rock-Hewn Archive on the High Plateau to copy manuscripts. Higher Archive tiers unlock real weather forecasts and market price trends. Thrive across 3 full years to win!",
      actionHint: "You are ready! Click Finish to steward freely.",
      highlightTarget: "archive"
    }
  ];
  var CONCEPT_WIZARDS = {
    first_caravan: {
      id: "first_caravan",
      eyebrow: "New System: Highland Trade",
      title: "First Caravan at the Stone-Arch Pass!",
      body: "A highland merchant caravan has crossed your Stone-Arch Pass and paid a toll in amole (salt bars). You can adjust your pass toll rate anytime\u2014lower tolls bring more caravans, while high tolls earn more per trip but discourage traffic.",
      vocabTerm: "Amole (Salt-Bar Currency)",
      vocabDef: "Standardized bars of rock salt mined in the Danakil lowlands and used across the Ethiopian highlands as reliable money for centuries.",
      realWorldTip: "Real-world economics: Tolls and taxes balance revenue per customer against how many customers choose to visit!"
    },
    first_monsoon: {
      id: "first_monsoon",
      eyebrow: "Weather Shift: Kiremt Monsoon",
      title: "The Highland Monsoon Has Arrived!",
      body: "Kiremt brings heavy rains and cool mist. High Plateau Barley loves the extra moisture (+25% yield), while Lower Valley Coffee can slow down in waterlogged soil. Make sure your Granary has enough grain stored!",
      vocabTerm: "Elevation Microclimate",
      vocabDef: "A local weather zone shaped by altitude. In mountains, valleys stay warm while high plateaus stay cool, letting farmers grow different crops just miles apart.",
      realWorldTip: "Real-world farming: Diversifying crops across elevations reduces the risk of losing an entire harvest to one storm."
    },
    first_archive: {
      id: "first_archive",
      eyebrow: "Knowledge Unlocked",
      title: "Monastic Archive Preserved!",
      body: "Scribes at your rock-hewn archive have preserved agricultural almanacs and trade records. You can now see upcoming seasonal forecasts and plan planting before weather or market prices shift!",
      vocabTerm: "Monastic Archive",
      vocabDef: "Stone-carved highland sanctuaries where scholars carefully copied manuscripts on history, astronomy, calendars, and farming wisdom.",
      realWorldTip: "Real-world planning: Keeping organized records and forecasts helps communities prepare before emergencies happen."
    },
    first_jubilee: {
      id: "first_jubilee",
      eyebrow: "Special Event: Celebration",
      title: "Market Jubilee in the Highlands!",
      body: "Music and banners fill the mountain pass! Merchants from distant plateaus are celebrating and paying +50% more amole for all Coffee, Teff, and Barley. Open Trade & Tolls to sell your surplus!",
      vocabTerm: "Market Jubilee",
      vocabDef: "A seasonal festival and trade fair where high buyer demand temporarily raises market prices for local farmers and artisans.",
      realWorldTip: "Real-world budgeting: Saving surplus goods until peak demand lets a business earn more without working extra hours."
    },
    first_shortage: {
      id: "first_shortage",
      eyebrow: "Emergency Workflow",
      title: "Low Granary Reserve Alert!",
      body: "Your Granary has fallen below the 30% safe Reserve Ratio! Open the Granary Planner right away to store harvested Teff/Barley, distribute emergency rations, or buy relief grain with amole.",
      vocabTerm: "Reserve Ratio",
      vocabDef: "The percentage of your storage kept set aside as a safety cushion for emergencies instead of being spent or sold right away.",
      realWorldTip: "Real-world finance: Families, cities, and banks all keep emergency reserves so one tough season does not cause a crisis."
    },
    first_disruption: {
      id: "first_disruption",
      eyebrow: "Logistics Disruption",
      title: "Highland Pass Rockslide!",
      body: "Loose sandstone has partially blocked the caravan pass, slowing trade and toll income. You can spend 15 amole at the Stone-Arch Pass (or Trade & Tolls) to clear the trail immediately, or wait for crews to clear it.",
      vocabTerm: "Supply Chain Bottleneck",
      vocabDef: "A single narrow point\u2014like a mountain pass or bridge\u2014where a blockage slows down deliveries for an entire region.",
      realWorldTip: "Real-world logistics: Investing a small amount in infrastructure repairs quickly pays back through restored trade."
    }
  };
  var GLOSSARY_TERMS = [
    {
      term: "Amole (Salt-Bar Currency)",
      plainDefinition: "Cut rectangular bars of rock salt used as everyday currency in the Ethiopian highlands.",
      realWorldLink: "Like modern coins or digital currency, amole worked because everyone agreed on its value and could easily carry it."
    },
    {
      term: "Terrace Farming",
      plainDefinition: "Carving flat, stone-walled steps into steep mountainsides so rainwater soaks in instead of washing soil away.",
      realWorldLink: "Used across the Ethiopian highlands, Andes, and Asia to prevent erosion and farm steep hills sustainably."
    },
    {
      term: "Teff",
      plainDefinition: "A tiny, nutrient-rich ancient grain native to the Ethiopian highlands, used to make injera flatbread.",
      realWorldLink: "Teff thrives in mid-elevation climates and stores well in granaries for months without spoiling."
    },
    {
      term: "Elevation Microclimate",
      plainDefinition: "How height above sea level changes temperature and rainfall\u2014warm valleys grow Coffee while cool high plateaus grow Barley.",
      realWorldLink: "Geographers study elevation zones to understand why mountain regions have diverse ecosystems and farms."
    },
    {
      term: "Monastic Archive",
      plainDefinition: "Rock-hewn highland sanctuaries that preserved parchment manuscripts, calendars, and regional history.",
      realWorldLink: "Similar to modern libraries and weather bureaus, preserving data helps future generations make smarter choices."
    },
    {
      term: "Reserve Ratio",
      plainDefinition: "The share of grain or savings kept safely in storage (target: 30%+) to handle unexpected shortages.",
      realWorldLink: "A core practical life skill for household emergency funds, food banks, and community resilience."
    },
    {
      term: "Highland Pass Toll",
      plainDefinition: "A small fee paid by passing caravans to maintain safe mountain roads and stone-arch checkpoints.",
      realWorldLink: "Similar to highway or bridge tolls that fund road upkeep\u2014set too high, travelers look for another route!"
    },
    {
      term: "Kiremt Monsoon",
      plainDefinition: "The major summer rainy season in the Ethiopian highlands that fills rivers and nourishes high-elevation grains.",
      realWorldLink: "Understanding seasonal weather cycles helps farmers decide what to plant and when to harvest."
    },
    {
      term: "Provincial Ledger",
      plainDefinition: "An organized written record of every amole earned (income) and spent (expenses) to track net balance.",
      realWorldLink: "The foundation of personal budgeting and accounting\u2014knowing where money comes from and where it goes."
    }
  ];

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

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
  async function deleteState(key) {
    const storage = getPillowfort()?.storage;
    if (storage?.delete) {
      try {
        await callHostStorage(storage, () => storage.delete(key));
        return;
      } catch {
      }
    }
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
    }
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

  // src/systems/simulation.ts
  var SAVE_KEY = "amole_highlands_save_v1";
  var HIGH_SCORE_KEY = "amole_highlands_high_score";
  var INITIAL_PLOTS = [
    // Lower Valley (Warm, river-fed, ideal for Coffee)
    { id: 0, name: "Riverbend Slope", zone: "valley", x: 255, y: 735 },
    { id: 1, name: "Emerald Meadow", zone: "valley", x: 445, y: 845 },
    { id: 2, name: "West Creek Terrace", zone: "valley", x: 350, y: 465 },
    // Mid-Terrace (Sunlit stone terraces, ideal for Teff)
    { id: 3, name: "Upper Step Terrace", zone: "terrace", x: 840, y: 295 },
    { id: 4, name: "Heartland Terrace", zone: "terrace", x: 985, y: 455 },
    { id: 5, name: "South Ridge Terrace", zone: "terrace", x: 1140, y: 775 },
    // High Plateau (Cool sandstone mesa, ideal for Barley)
    { id: 6, name: "North Mesa Field", zone: "plateau", x: 1355, y: 185 },
    { id: 7, name: "East Highland Ridge", zone: "plateau", x: 1755, y: 365 },
    { id: 8, name: "Sunstone Tableland", zone: "plateau", x: 1815, y: 665 }
  ];
  var LANDMARKS = {
    granary: { x: 605, y: 575, label: "Granary Storehouse" },
    pass: { x: 1475, y: 485, label: "Stone-Arch Pass" },
    archive: { x: 1625, y: 175, label: "Rock-Hewn Archive" }
  };
  var CARAVAN_NAMES = [
    "Afar Salt Train",
    "Lasta Highland Merchants",
    "Tana Spice Caravan",
    "Shoa Weaver Guild",
    "Simien Grain Traders"
  ];
  var HighlandSim = class extends eventemitter3_default {
    state;
    highScore = 0;
    hasSavedRun = false;
    nextCaravanId = 1;
    nextLedgerId = 1;
    caravanSpawnTimer = 4.5;
    consumptionTimer = 0;
    rngState = 1389;
    unsubAutoSave = null;
    modalPauseDepth = 0;
    constructor() {
      super();
      this.state = this.createFreshState();
    }
    createFreshState() {
      const plots = INITIAL_PLOTS.map((p) => ({
        ...p,
        crop: null,
        progress: 0,
        ready: false,
        waterStress: false
      }));
      plots[3].crop = "teff";
      plots[3].progress = 0.55;
      plots[0].crop = "coffee";
      plots[0].progress = 0.35;
      return {
        screen: "title",
        paused: false,
        speedMultiplier: 1,
        year: 1,
        maxYears: 3,
        seasonIndex: 0,
        season: "bega",
        seasonTimer: 0,
        seasonDuration: 30,
        amole: 65,
        granary: 88,
        granaryCapacity: 120,
        reserveRatioTarget: 0.3,
        stability: 84,
        score: 0,
        archiveTier: 0,
        tollLevel: "fair",
        starvationTicks: 0,
        stockpile: { coffee: 1, teff: 1, barley: 0 },
        plots,
        caravans: [],
        ledger: [
          {
            id: 0,
            year: 1,
            season: "bega",
            label: "Provincial Charter Treasury",
            amount: 65,
            category: "trade"
          }
        ],
        totalIncome: 65,
        totalExpense: 0,
        activeEvent: "none",
        eventTimer: 0,
        eventLabel: "",
        passBlocked: false,
        tutorialActive: true,
        tutorialStep: 0,
        seenConcepts: [],
        harvestCount: 0,
        caravansPassed: 0,
        totalTollsCollected: 0
      };
    }
    async initStorage() {
      this.highScore = await loadState(HIGH_SCORE_KEY, 0);
      const saved = await loadState(SAVE_KEY, null);
      this.hasSavedRun = Boolean(saved && typeof saved === "object" && Number.isFinite(saved.year));
      this.unsubAutoSave = registerAutoSave(
        () => {
          if (this.state.screen === "playing") {
            return {
              [HIGH_SCORE_KEY]: Math.max(this.highScore, Math.floor(this.state.score)),
              [SAVE_KEY]: this.buildSaveSnapshot()
            };
          }
          return {
            [HIGH_SCORE_KEY]: Math.max(this.highScore, Math.floor(this.state.score))
          };
        },
        { intervalMs: 12e3 }
      );
    }
    buildSaveSnapshot() {
      const s = this.state;
      return {
        schemaVersion: 1,
        year: s.year,
        seasonIndex: s.seasonIndex,
        seasonTimer: Math.round(s.seasonTimer * 10) / 10,
        amole: Math.round(s.amole),
        granary: Math.round(s.granary),
        granaryCapacity: s.granaryCapacity,
        stability: Math.round(s.stability),
        score: Math.round(s.score),
        archiveTier: s.archiveTier,
        tollLevel: s.tollLevel,
        stockpile: { ...s.stockpile },
        plots: s.plots.map((p) => ({
          id: p.id,
          crop: p.crop,
          progress: Math.round(p.progress * 100) / 100,
          ready: p.ready
        })),
        tutorialActive: s.tutorialActive,
        tutorialStep: s.tutorialStep,
        seenConcepts: [...s.seenConcepts],
        harvestCount: s.harvestCount,
        caravansPassed: s.caravansPassed,
        totalTollsCollected: s.totalTollsCollected,
        totalIncome: s.totalIncome,
        totalExpense: s.totalExpense
      };
    }
    async continueSavedGame() {
      const raw = await loadState(SAVE_KEY, null);
      if (!raw || typeof raw !== "object") return false;
      const fresh = this.createFreshState();
      fresh.screen = "playing";
      fresh.year = Number.isFinite(raw.year) ? Math.max(1, Math.min(fresh.maxYears, raw.year)) : 1;
      fresh.seasonIndex = Number.isFinite(raw.seasonIndex) ? Math.max(0, Math.min(3, raw.seasonIndex)) : 0;
      fresh.season = SEASONS[fresh.seasonIndex].id;
      fresh.seasonTimer = Number.isFinite(raw.seasonTimer) ? raw.seasonTimer : 0;
      fresh.amole = Number.isFinite(raw.amole) ? Math.max(0, raw.amole) : fresh.amole;
      fresh.granary = Number.isFinite(raw.granary) ? Math.max(0, raw.granary) : fresh.granary;
      fresh.granaryCapacity = Number.isFinite(raw.granaryCapacity) ? raw.granaryCapacity : fresh.granaryCapacity;
      fresh.stability = Number.isFinite(raw.stability) ? Math.max(0, Math.min(100, raw.stability)) : fresh.stability;
      fresh.score = Number.isFinite(raw.score) ? raw.score : 0;
      fresh.archiveTier = Number.isFinite(raw.archiveTier) ? Math.max(0, Math.min(3, raw.archiveTier)) : 0;
      fresh.tollLevel = raw.tollLevel === "low" || raw.tollLevel === "high" ? raw.tollLevel : "fair";
      if (raw.stockpile) {
        fresh.stockpile = {
          coffee: Number.isFinite(raw.stockpile.coffee) ? raw.stockpile.coffee : 0,
          teff: Number.isFinite(raw.stockpile.teff) ? raw.stockpile.teff : 0,
          barley: Number.isFinite(raw.stockpile.barley) ? raw.stockpile.barley : 0
        };
      }
      if (Array.isArray(raw.plots)) {
        for (const savedPlot of raw.plots) {
          const target = fresh.plots.find((p) => p.id === savedPlot.id);
          if (target) {
            target.crop = savedPlot.crop ?? null;
            target.progress = Number.isFinite(savedPlot.progress) ? savedPlot.progress : 0;
            target.ready = Boolean(savedPlot.ready);
          }
        }
      }
      fresh.tutorialActive = Boolean(raw.tutorialActive);
      fresh.tutorialStep = Number.isFinite(raw.tutorialStep) ? raw.tutorialStep : 0;
      fresh.seenConcepts = Array.isArray(raw.seenConcepts) ? [...raw.seenConcepts] : [];
      fresh.harvestCount = Number.isFinite(raw.harvestCount) ? raw.harvestCount : 0;
      fresh.caravansPassed = Number.isFinite(raw.caravansPassed) ? raw.caravansPassed : 0;
      fresh.totalTollsCollected = Number.isFinite(raw.totalTollsCollected) ? raw.totalTollsCollected : 0;
      fresh.totalIncome = Number.isFinite(raw.totalIncome) ? raw.totalIncome : fresh.amole;
      fresh.totalExpense = Number.isFinite(raw.totalExpense) ? raw.totalExpense : 0;
      this.state = fresh;
      this.caravanSpawnTimer = 3.5;
      this.consumptionTimer = 0;
      this.modalPauseDepth = 0;
      this.emit("stateChanged", this.state);
      return true;
    }
    startNewGame(skipTutorial = false) {
      this.state = this.createFreshState();
      this.state.screen = "playing";
      this.state.tutorialActive = !skipTutorial;
      this.state.tutorialStep = 0;
      this.caravanSpawnTimer = 4;
      this.consumptionTimer = 0;
      this.modalPauseDepth = 0;
      this.nextCaravanId = 1;
      this.nextLedgerId = 1;
      void deleteState(SAVE_KEY);
      this.emit("stateChanged", this.state);
    }
    rand() {
      this.rngState = (this.rngState * 1664525 + 1013904223) % 4294967296;
      return this.rngState / 4294967296;
    }
    setModalPaused(isPaused) {
      this.modalPauseDepth = Math.max(0, this.modalPauseDepth + (isPaused ? 1 : -1));
      this.emit("stateChanged", this.state);
    }
    togglePause() {
      if (this.state.screen !== "playing") return;
      this.state.paused = !this.state.paused;
      this.emit("stateChanged", this.state);
    }
    toggleSpeed() {
      this.state.speedMultiplier = this.state.speedMultiplier === 1 ? 2 : 1;
      this.emit("stateChanged", this.state);
    }
    advanceTutorial() {
      if (!this.state.tutorialActive) return;
      if (this.state.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.state.tutorialStep += 1;
      } else {
        this.state.tutorialActive = false;
      }
      this.emit("stateChanged", this.state);
    }
    skipTutorial() {
      this.state.tutorialActive = false;
      this.emit("stateChanged", this.state);
    }
    maybeShowConcept(conceptId) {
      if (this.state.seenConcepts.includes(conceptId)) return;
      const wizard = CONCEPT_WIZARDS[conceptId];
      if (!wizard) return;
      this.state.seenConcepts.push(conceptId);
      this.emit("conceptWizard", wizard);
    }
    addLedger(label, amount, category) {
      const entry = {
        id: this.nextLedgerId++,
        year: this.state.year,
        season: this.state.season,
        label,
        amount,
        category
      };
      this.state.ledger.unshift(entry);
      if (this.state.ledger.length > 28) {
        this.state.ledger.pop();
      }
      if (amount >= 0) this.state.totalIncome += amount;
      else this.state.totalExpense += Math.abs(amount);
    }
    getCropMarketPrice(crop) {
      const seasonInfo = SEASONS[this.state.seasonIndex];
      let price = CROPS[crop].basePrice * seasonInfo.priceMultiplier[crop];
      if (this.state.activeEvent === "jubilee") {
        price *= 1.5;
      }
      return Math.round(price);
    }
    getZoneYieldMultiplier(zone, crop) {
      if (CROPS[crop].idealZone === zone) return 1.4;
      if (crop === "coffee" && zone === "plateau") return 0.65;
      if (crop === "barley" && zone === "valley") return 0.8;
      return 1;
    }
    plantPlot(plotId, crop) {
      const plot = this.state.plots.find((p) => p.id === plotId);
      if (!plot || plot.crop !== null) return false;
      const info = CROPS[crop];
      if (this.state.amole < info.seedCost) {
        this.emit("sfx", "alert");
        return false;
      }
      this.state.amole -= info.seedCost;
      plot.crop = crop;
      plot.progress = 0;
      plot.ready = false;
      plot.waterStress = false;
      this.addLedger(`Planted ${info.name} (${plot.name})`, -info.seedCost, "farm");
      this.emit("sfx", "plant");
      this.emit("floatingText", {
        x: plot.x,
        y: plot.y - 36,
        text: `-${info.seedCost} Amole`,
        color: "#ffe3a3"
      });
      if (this.state.tutorialActive && this.state.tutorialStep === 0) {
        this.state.tutorialStep = 1;
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    harvestPlot(plotId) {
      const plot = this.state.plots.find((p) => p.id === plotId);
      if (!plot || !plot.crop || !plot.ready) return false;
      const crop = plot.crop;
      const info = CROPS[crop];
      const zoneMult = this.getZoneYieldMultiplier(plot.zone, crop);
      const monsoonBonus = this.state.season === "kiremt" && crop === "barley" ? 1.25 : 1;
      const yieldUnits = Math.max(1, Math.round(2 * zoneMult * monsoonBonus));
      this.state.stockpile[crop] += yieldUnits;
      this.state.harvestCount += 1;
      let granaryAdded = 0;
      if (info.granaryValue > 0 && this.state.granary < this.state.granaryCapacity * 0.85) {
        granaryAdded = Math.min(
          this.state.granaryCapacity - this.state.granary,
          Math.round(info.granaryValue * 0.65)
        );
        this.state.granary += granaryAdded;
      }
      this.state.score += 18 * yieldUnits + (CROPS[crop].idealZone === plot.zone ? 12 : 0);
      plot.crop = null;
      plot.progress = 0;
      plot.ready = false;
      plot.waterStress = false;
      this.emit("sfx", "harvest");
      this.emit("floatingText", {
        x: plot.x,
        y: plot.y - 40,
        text: granaryAdded > 0 ? `+${yieldUnits} ${info.name.split(" ")[1] || info.name} (+${granaryAdded} Food)` : `+${yieldUnits} ${info.name}`,
        color: "#d9ffba"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    harvestAll() {
      let count = 0;
      for (const p of this.state.plots) {
        if (p.ready && this.harvestPlot(p.id)) {
          count++;
        }
      }
      return count;
    }
    sellCrop(crop, amount) {
      const available = this.state.stockpile[crop];
      const qty = Math.min(available, Math.max(0, amount));
      if (qty <= 0) return false;
      const unitPrice = this.getCropMarketPrice(crop);
      const total = unitPrice * qty;
      this.state.stockpile[crop] -= qty;
      this.state.amole += total;
      this.state.score += total;
      const isJubilee = this.state.activeEvent === "jubilee";
      this.addLedger(
        `Sold ${qty} ${CROPS[crop].name}${isJubilee ? " (Jubilee +50%)" : ""}`,
        total,
        isJubilee ? "jubilee" : "trade"
      );
      this.emit("sfx", "amole");
      this.emit("floatingText", {
        x: LANDMARKS.pass.x,
        y: LANDMARKS.pass.y - 55,
        text: `+${total} Amole`,
        color: "#ffe07d"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    storeGrainInGranary(crop) {
      if (this.state.stockpile[crop] <= 0) return false;
      if (this.state.granary >= this.state.granaryCapacity) return false;
      this.state.stockpile[crop] -= 1;
      const food = CROPS[crop].granaryValue;
      this.state.granary = Math.min(this.state.granaryCapacity, this.state.granary + food);
      this.state.stability = Math.min(100, this.state.stability + 3);
      this.state.score += 15;
      this.emit("sfx", "harvest");
      this.emit("floatingText", {
        x: LANDMARKS.granary.x,
        y: LANDMARKS.granary.y - 50,
        text: `+${food} Granary Food`,
        color: "#d9ffba"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    buyEmergencyGrain() {
      const cost = 18;
      const food = 28;
      if (this.state.amole < cost) {
        this.emit("sfx", "alert");
        return false;
      }
      this.state.amole -= cost;
      this.state.granary = Math.min(this.state.granaryCapacity, this.state.granary + food);
      this.state.stability = Math.min(100, this.state.stability + 6);
      this.state.starvationTicks = 0;
      this.addLedger("Emergency Relief Grain Purchase", -cost, "relief");
      this.emit("sfx", "amole");
      this.emit("floatingText", {
        x: LANDMARKS.granary.x,
        y: LANDMARKS.granary.y - 50,
        text: `+${food} Relief Food`,
        color: "#b8f7ff"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    distributeEmergencyRations() {
      if (this.state.granary < 15) return false;
      this.state.granary = Math.max(0, this.state.granary - 15);
      this.state.stability = Math.min(100, this.state.stability + 14);
      this.state.score += 25;
      this.emit("sfx", "archive");
      this.emit("floatingText", {
        x: LANDMARKS.granary.x,
        y: LANDMARKS.granary.y - 55,
        text: "Rations Distributed (+14% Stability)",
        color: "#d9ffba"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    setTollLevel(level) {
      this.state.tollLevel = level;
      if (this.state.tutorialActive && this.state.tutorialStep === 2) {
        this.state.tutorialStep = 3;
      }
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    clearPassDisruption() {
      if (!this.state.passBlocked) return false;
      const cost = 15;
      if (this.state.amole < cost) {
        this.emit("sfx", "alert");
        return false;
      }
      this.state.amole -= cost;
      this.state.passBlocked = false;
      if (this.state.activeEvent === "disruption") {
        this.state.activeEvent = "none";
        this.state.eventTimer = 0;
        this.state.eventLabel = "";
      }
      this.state.stability = Math.min(100, this.state.stability + 5);
      this.state.score += 35;
      this.addLedger("Cleared Highland Pass Rockslide", -cost, "relief");
      this.emit("sfx", "amole");
      this.emit("floatingText", {
        x: LANDMARKS.pass.x,
        y: LANDMARKS.pass.y - 55,
        text: "Pass Cleared!",
        color: "#d9ffba"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    upgradeArchive() {
      const nextTier = this.state.archiveTier + 1;
      if (nextTier >= ARCHIVE_TIERS.length) return false;
      const tierInfo = ARCHIVE_TIERS[nextTier];
      if (this.state.amole < tierInfo.cost) {
        this.emit("sfx", "alert");
        return false;
      }
      this.state.amole -= tierInfo.cost;
      this.state.archiveTier = nextTier;
      this.addLedger(`Archive: ${tierInfo.name}`, -tierInfo.cost, "archive");
      if (nextTier === 1) {
        this.state.score += 80;
        this.state.stability = Math.min(100, this.state.stability + 5);
      } else if (nextTier === 2) {
        this.state.score += 140;
        this.state.stability = Math.min(100, this.state.stability + 12);
      } else if (nextTier === 3) {
        this.state.score += 250;
        this.state.granaryCapacity += 40;
        this.state.stability = Math.min(100, this.state.stability + 10);
      }
      this.emit("sfx", "archive");
      this.emit("floatingText", {
        x: LANDMARKS.archive.x,
        y: LANDMARKS.archive.y - 50,
        text: `Archive Tier ${nextTier}!`,
        color: "#ffe07d"
      });
      this.maybeShowConcept("first_archive");
      this.saveCheckpoint();
      this.emit("stateChanged", this.state);
      return true;
    }
    triggerEvent(ev) {
      this.state.activeEvent = ev;
      if (ev === "monsoon") {
        this.state.eventTimer = 24;
        this.state.eventLabel = "Kiremt Monsoon Downpour: High Plateau Barley +25%, Valley Coffee slowed!";
        this.emit("sfx", "monsoon");
        this.maybeShowConcept("first_monsoon");
      } else if (ev === "jubilee") {
        this.state.eventTimer = 22;
        this.state.eventLabel = "Market Jubilee! All crop sale prices +50% amole!";
        this.emit("sfx", "jubilee");
        this.maybeShowConcept("first_jubilee");
      } else if (ev === "disruption") {
        this.state.eventTimer = 25;
        this.state.passBlocked = true;
        this.state.eventLabel = "Pass Rockslide! Caravans slowed \u2014 spend 15 Amole at Pass to clear.";
        this.emit("sfx", "alert");
        this.maybeShowConcept("first_disruption");
      } else if (ev === "shortage") {
        this.state.eventTimer = 18;
        this.state.eventLabel = "Low Granary Reserve (<30%)! Store grain or buy relief food.";
        this.emit("sfx", "alert");
        this.maybeShowConcept("first_shortage");
      } else {
        this.state.eventTimer = 0;
        this.state.eventLabel = "";
        this.state.passBlocked = false;
      }
      this.emit("stateChanged", this.state);
    }
    spawnCaravan() {
      const name = CARAVAN_NAMES[Math.floor(this.rand() * CARAVAN_NAMES.length)];
      const caravan = {
        id: this.nextCaravanId++,
        t: 0,
        speed: 0.055 + this.rand() * 0.015,
        tollPaid: false,
        carriesGrain: this.rand() > 0.4,
        name
      };
      this.state.caravans.push(caravan);
      this.emit("sfx", "caravan");
    }
    advanceSeason() {
      this.state.seasonIndex += 1;
      if (this.state.seasonIndex >= SEASONS.length) {
        this.state.seasonIndex = 0;
        this.state.year += 1;
        this.state.score += 120 + Math.round(this.state.stability);
        this.saveCheckpoint();
        if (this.state.year > this.state.maxYears) {
          this.state.year = this.state.maxYears;
          this.state.screen = "victory";
          this.state.score += Math.round(this.state.amole * 2 + this.state.granary * 2 + this.state.archiveTier * 100);
          this.highScore = Math.max(this.highScore, Math.round(this.state.score));
          void saveState(HIGH_SCORE_KEY, this.highScore);
          void deleteState(SAVE_KEY);
          this.emit("sfx", "jubilee");
          this.emit("stateChanged", this.state);
          return;
        }
      }
      this.state.season = SEASONS[this.state.seasonIndex].id;
      this.state.seasonTimer = 0;
      if (this.state.season === "kiremt") {
        this.triggerEvent("monsoon");
      } else if (this.state.season === "tseday") {
        this.triggerEvent("jubilee");
      } else if (this.state.season === "bega" && this.state.year >= 2 && this.rand() < 0.65) {
        this.triggerEvent("disruption");
      } else if (this.state.activeEvent === "monsoon" || this.state.activeEvent === "jubilee") {
        this.triggerEvent("none");
      }
      this.saveCheckpoint();
      this.emit("stateChanged", this.state);
    }
    saveCheckpoint() {
      this.highScore = Math.max(this.highScore, Math.round(this.state.score));
      void saveState(HIGH_SCORE_KEY, this.highScore);
      if (this.state.screen === "playing") {
        void saveState(SAVE_KEY, this.buildSaveSnapshot());
      }
    }
    step(rawDt, ignoreModalPause = false) {
      if (this.state.screen === "title") {
        this.stepAmbientCaravans(rawDt);
        return;
      }
      if (this.state.screen !== "playing") return;
      if (this.state.paused) return;
      if (!ignoreModalPause && this.modalPauseDepth > 0) return;
      const dt = Math.min(rawDt, 0.25) * this.state.speedMultiplier;
      this.state.seasonTimer += dt;
      if (this.state.seasonTimer >= this.state.seasonDuration) {
        this.advanceSeason();
        if (this.state.screen !== "playing") return;
      }
      if (this.state.activeEvent !== "none" && this.state.eventTimer > 0) {
        this.state.eventTimer -= dt;
        if (this.state.eventTimer <= 0) {
          this.state.activeEvent = "none";
          this.state.passBlocked = false;
          this.state.eventLabel = "";
        }
      }
      const isBelg = this.state.season === "belg";
      const isKiremt = this.state.season === "kiremt" || this.state.activeEvent === "monsoon";
      for (const plot of this.state.plots) {
        if (!plot.crop || plot.ready) continue;
        const info = CROPS[plot.crop];
        let rate = 1 / info.growSeconds;
        if (info.idealZone === plot.zone) rate *= 1.18;
        if (isBelg) rate *= 1.15;
        plot.waterStress = false;
        if (isKiremt) {
          if (plot.crop === "coffee" && plot.zone === "valley") {
            const penalty = this.state.archiveTier >= 3 ? 0.8 : 0.6;
            rate *= penalty;
            plot.waterStress = true;
          } else if (plot.crop === "barley" && plot.zone === "plateau") {
            rate *= 1.25;
          }
        }
        plot.progress = Math.min(1, plot.progress + dt * rate);
        if (plot.progress >= 1) {
          plot.ready = true;
        }
      }
      const tollCfg = TOLL_CONFIG[this.state.tollLevel];
      const spawnRateFactor = this.state.passBlocked ? 1.85 : 1;
      this.caravanSpawnTimer -= dt;
      if (this.caravanSpawnTimer <= 0 && this.state.caravans.length < 3) {
        this.spawnCaravan();
        this.caravanSpawnTimer = tollCfg.caravanInterval * spawnRateFactor;
      }
      const speedMult = this.state.passBlocked ? 0.45 : 1;
      for (let i = this.state.caravans.length - 1; i >= 0; i--) {
        const c = this.state.caravans[i];
        c.t += dt * c.speed * speedMult;
        if (!c.tollPaid && c.t >= 0.63) {
          c.tollPaid = true;
          const fee = tollCfg.fee;
          this.state.amole += fee;
          this.state.totalTollsCollected += fee;
          this.state.caravansPassed += 1;
          this.state.score += fee * 2;
          this.state.stability = Math.max(
            0,
            Math.min(100, this.state.stability + tollCfg.stabilityDelta)
          );
          this.addLedger(`Pass Toll: ${c.name}`, fee, "toll");
          this.emit("sfx", "amole");
          this.emit("floatingText", {
            x: LANDMARKS.pass.x,
            y: LANDMARKS.pass.y - 48,
            text: `+${fee} Amole Toll`,
            color: "#ffe07d"
          });
          this.maybeShowConcept("first_caravan");
        }
        if (c.t >= 1.02) {
          this.state.caravans.splice(i, 1);
        }
      }
      this.consumptionTimer += dt;
      if (this.consumptionTimer >= 10) {
        this.consumptionTimer -= 10;
        const demand = 10 + (this.state.year - 1) * 2;
        this.state.granary = Math.max(0, this.state.granary - demand);
        const ratio = this.state.granary / this.state.granaryCapacity;
        if (ratio < this.state.reserveRatioTarget && this.state.granary > 0) {
          this.state.stability = Math.max(0, this.state.stability - 4);
          if (this.state.activeEvent === "none") {
            this.triggerEvent("shortage");
          } else {
            this.maybeShowConcept("first_shortage");
          }
        } else if (this.state.granary <= 0) {
          this.state.starvationTicks += 1;
          this.state.stability = Math.max(0, this.state.stability - 15);
          this.emit("sfx", "alert");
          this.emit("floatingText", {
            x: LANDMARKS.granary.x,
            y: LANDMARKS.granary.y - 52,
            text: "Granary Empty!",
            color: "#ff9b91"
          });
          if (this.state.starvationTicks >= 3 || this.state.stability <= 0) {
            this.state.screen = "gameover";
            void deleteState(SAVE_KEY);
            this.emit("stateChanged", this.state);
            return;
          }
        } else {
          this.state.starvationTicks = 0;
          this.state.stability = Math.min(100, this.state.stability + 1.5);
          this.state.score += 10;
        }
      }
      this.emit("tick", this.state);
    }
    stepAmbientCaravans(dt) {
      this.caravanSpawnTimer -= dt;
      if (this.caravanSpawnTimer <= 0 && this.state.caravans.length < 2) {
        this.state.caravans.push({
          id: this.nextCaravanId++,
          t: 0,
          speed: 0.05,
          tollPaid: true,
          carriesGrain: true,
          name: "Highland Traders"
        });
        this.caravanSpawnTimer = 9;
      }
      for (let i = this.state.caravans.length - 1; i >= 0; i--) {
        this.state.caravans[i].t += dt * this.state.caravans[i].speed;
        if (this.state.caravans[i].t >= 1.02) {
          this.state.caravans.splice(i, 1);
        }
      }
    }
    dispose() {
      if (this.unsubAutoSave) {
        this.unsubAutoSave();
        this.unsubAutoSave = null;
      }
    }
  };

  // src/scenes/HighlandScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var ROAD_POINTS = [
    [-40, 330],
    [185, 352],
    [465, 305],
    [635, 355],
    [720, 480],
    [845, 565],
    [1105, 558],
    [1365, 622],
    [1510, 575],
    [1482, 475],
    // Passes directly under the Stone-Arch Pass!
    [1535, 325],
    [1755, 218],
    [1965, 95],
    [2100, 40]
  ];
  var HighlandScene = class extends import_phaser.default.Scene {
    sim;
    onSelectTarget;
    roadCurve;
    plotVisuals = /* @__PURE__ */ new Map();
    caravanSprites = /* @__PURE__ */ new Map();
    granarySprite;
    passSprite;
    archiveSprite;
    pulseRing;
    monsoonOverlay;
    rainDrops = [];
    rainGfx;
    jubileeParticles = [];
    jubileeGfx;
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    dragMoved = false;
    resizeHandler;
    feedbackHandler;
    stateChangeHandler;
    constructor() {
      super({ key: "HighlandScene" });
    }
    init(data) {
      this.sim = data.sim;
      this.onSelectTarget = data.onSelectTarget;
      this.plotVisuals.clear();
      this.caravanSprites.clear();
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
    }
    preload() {
      this.load.image("highland_map", "assets/backgrounds/highland_map.png");
      this.load.image("archive", "assets/sprites/archive.png");
      this.load.image("granary", "assets/sprites/granary.png");
      this.load.image("pass_arch", "assets/sprites/pass_arch.png");
      this.load.image("caravan", "assets/sprites/caravan.png");
      this.load.spritesheet("crops_sheet", "assets/sprites/crops_sheet_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      const bg = this.add.image(MAP_W / 2, MAP_H / 2, "highland_map");
      bg.setDepth(0);
      const flatPts = [];
      for (const [rx, ry] of ROAD_POINTS) {
        flatPts.push(rx, ry);
      }
      this.roadCurve = new import_phaser.default.Curves.Spline(flatPts);
      this.createZoneLabel(295, 625, "LOWER VALLEY\nIdeal: Coffee", "#18472e");
      this.createZoneLabel(985, 360, "MID-TERRACE\nIdeal: Teff", "#6e4512");
      this.createZoneLabel(1690, 515, "HIGH PLATEAU\nIdeal: Barley", "#783c18");
      for (const plot of this.sim.state.plots) {
        this.createPlotVisual(plot);
      }
      this.granarySprite = this.createBuilding(
        LANDMARKS.granary.x,
        LANDMARKS.granary.y,
        "granary",
        0.32,
        "Granary Storehouse",
        () => this.onSelectTarget({ type: "granary" })
      );
      this.passSprite = this.createBuilding(
        LANDMARKS.pass.x,
        LANDMARKS.pass.y,
        "pass_arch",
        0.34,
        "Stone-Arch Pass",
        () => this.onSelectTarget({ type: "pass" })
      );
      this.archiveSprite = this.createBuilding(
        LANDMARKS.archive.x,
        LANDMARKS.archive.y,
        "archive",
        0.56,
        "Rock-Hewn Archive",
        () => this.onSelectTarget({ type: "archive" })
      );
      this.pulseRing = this.add.circle(0, 0, 74, 16108380, 0.08);
      this.pulseRing.setStrokeStyle(5, 16108380, 0.95);
      this.pulseRing.setDepth(25);
      this.pulseRing.setVisible(false);
      this.monsoonOverlay = this.add.rectangle(MAP_W / 2, MAP_H / 2, MAP_W, MAP_H, 1456212, 0);
      this.monsoonOverlay.setDepth(50);
      this.rainGfx = this.add.graphics();
      this.rainGfx.setDepth(52);
      this.rainDrops = [];
      for (let i = 0; i < 85; i++) {
        this.rainDrops.push({
          x: Math.random() * MAP_W,
          y: Math.random() * MAP_H,
          speed: 480 + Math.random() * 260,
          len: 18 + Math.random() * 14
        });
      }
      this.jubileeGfx = this.add.graphics();
      this.jubileeGfx.setDepth(53);
      this.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
      this.applyResponsiveCamera();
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
        if (Math.hypot(dx, dy) > 10) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          const z = this.cameras.main.zoom;
          this.cameras.main.scrollX = this.camStartX - dx / z;
          this.cameras.main.scrollY = this.camStartY - dy / z;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.resizeHandler = () => this.applyResponsiveCamera();
      this.scale.on("resize", this.resizeHandler);
      this.feedbackHandler = (fb) => this.spawnFloatingText(fb);
      this.sim.on("floatingText", this.feedbackHandler);
      this.stateChangeHandler = () => this.syncVisuals();
      this.sim.on("stateChanged", this.stateChangeHandler);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.resizeHandler);
        this.sim.off("floatingText", this.feedbackHandler);
        this.sim.off("stateChanged", this.stateChangeHandler);
      });
      this.syncVisuals();
      this.game.events.emit("scene-ready");
    }
    createZoneLabel(x, y, text, bgColor) {
      const label = this.add.text(x, y, text, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "18px",
        color: "#fdf6e7",
        align: "center",
        backgroundColor: bgColor,
        padding: { x: 10, y: 5 }
      });
      label.setOrigin(0.5);
      label.setAlpha(0.86);
      label.setDepth(5);
    }
    createPlotVisual(plot) {
      const container = this.add.container(plot.x, plot.y);
      container.setDepth(10);
      const highlightRing = this.add.circle(0, 8, 66, 16108380, 0);
      highlightRing.setStrokeStyle(4, 16108380, 0);
      container.add(highlightRing);
      const sprite = this.add.sprite(0, 0, "crops_sheet", 0);
      sprite.setScale(0.52);
      container.add(sprite);
      const ring = this.add.graphics();
      container.add(ring);
      const badge = this.add.text(0, -52, "", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#26160a",
        backgroundColor: "#f6ead4",
        padding: { x: 7, y: 3 }
      });
      badge.setOrigin(0.5);
      badge.setVisible(false);
      container.add(badge);
      sprite.setInteractive({ useHandCursor: true });
      sprite.on("pointerup", () => {
        if (this.dragMoved) return;
        const currentPlot = this.sim.state.plots.find((p) => p.id === plot.id);
        if (currentPlot?.ready) {
          this.sim.harvestPlot(plot.id);
        } else {
          this.onSelectTarget({ type: "plot", id: plot.id });
        }
      });
      this.plotVisuals.set(plot.id, {
        plotId: plot.id,
        container,
        sprite,
        ring,
        badge,
        highlightRing
      });
    }
    createBuilding(x, y, key, scale, caption, onClick) {
      const img = this.add.image(x, y, key);
      img.setScale(scale);
      img.setDepth(18);
      img.setInteractive({ useHandCursor: true });
      const label = this.add.text(x, y + 66, caption, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#fff8e8",
        backgroundColor: "#2b1d12",
        padding: { x: 9, y: 4 }
      });
      label.setOrigin(0.5);
      label.setDepth(20);
      img.on("pointerup", () => {
        if (this.dragMoved) return;
        onClick();
      });
      img.on("pointerover", () => {
        img.setScale(scale * 1.05);
      });
      img.on("pointerout", () => {
        img.setScale(scale);
      });
      return img;
    }
    applyResponsiveCamera() {
      const cam = this.cameras?.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const coverZoom = Math.max(vw / MAP_W, vh / MAP_H);
      const zoom = vw < vh ? Math.max(coverZoom * 0.85, vh / MAP_H) : coverZoom;
      cam.setZoom(zoom);
      cam.centerOn(MAP_W * 0.5, MAP_H * 0.5);
    }
    spawnFloatingText(fb) {
      const txt = this.add.text(fb.x, fb.y, fb.text, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: fb.color,
        stroke: "#241407",
        strokeThickness: 5
      });
      txt.setOrigin(0.5);
      txt.setDepth(60);
      this.tweens.add({
        targets: txt,
        y: fb.y - 54,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    syncVisuals() {
      const s = this.sim.state;
      for (const plot of s.plots) {
        const vis = this.plotVisuals.get(plot.id);
        if (!vis) continue;
        vis.ring.clear();
        if (!plot.crop) {
          vis.sprite.setFrame(0);
          vis.badge.setVisible(false);
          vis.highlightRing.setStrokeStyle(3, 16181972, 0.45);
        } else {
          const info = CROPS[plot.crop];
          vis.sprite.setFrame(info.spriteFrame);
          if (plot.ready) {
            vis.badge.setText(`Harvest ${info.name.split(" ")[1] || info.name}!`);
            vis.badge.setStyle({ backgroundColor: "#f5cb5c", color: "#241407" });
            vis.badge.setVisible(true);
            vis.highlightRing.setStrokeStyle(5, 16108380, 0.95);
          } else {
            vis.highlightRing.setStrokeStyle(2, 2984545, 0.5);
            vis.ring.lineStyle(6, 2825490, 0.65);
            vis.ring.strokeCircle(0, 48, 16);
            vis.ring.lineStyle(5, plot.waterStress ? 6469365 : 5428874, 1);
            vis.ring.beginPath();
            vis.ring.arc(
              0,
              48,
              16,
              import_phaser.default.Math.DegToRad(-90),
              import_phaser.default.Math.DegToRad(-90 + plot.progress * 360),
              false
            );
            vis.ring.strokePath();
            if (plot.waterStress) {
              vis.badge.setText("Flooded");
              vis.badge.setStyle({ backgroundColor: "#2b628c", color: "#ffffff" });
              vis.badge.setVisible(true);
            } else {
              vis.badge.setVisible(false);
            }
          }
        }
      }
      if (s.screen === "playing" && s.tutorialActive) {
        this.pulseRing.setVisible(true);
        if (s.tutorialStep === 0) {
          this.pulseRing.setPosition(s.plots[4].x, s.plots[4].y);
        } else if (s.tutorialStep === 1) {
          this.pulseRing.setPosition(LANDMARKS.granary.x, LANDMARKS.granary.y);
        } else if (s.tutorialStep === 2) {
          this.pulseRing.setPosition(LANDMARKS.pass.x, LANDMARKS.pass.y);
        } else {
          this.pulseRing.setPosition(LANDMARKS.archive.x, LANDMARKS.archive.y);
        }
      } else {
        this.pulseRing.setVisible(false);
      }
      if (s.passBlocked) {
        this.passSprite.setTint(14261094);
      } else {
        this.passSprite.clearTint();
      }
      if (s.archiveTier >= 3) {
        this.archiveSprite.setTint(16773577);
      } else {
        this.archiveSprite.clearTint();
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.sim.step(dt);
      const s = this.sim.state;
      if (this.pulseRing.visible) {
        const p = 1 + Math.sin(_time * 6e-3) * 0.12;
        this.pulseRing.setScale(p);
      }
      this.syncVisuals();
      const activeIds = /* @__PURE__ */ new Set();
      for (const c of s.caravans) {
        activeIds.add(c.id);
        let sp = this.caravanSprites.get(c.id);
        if (!sp) {
          sp = this.add.sprite(0, 0, "caravan");
          sp.setScale(0.32);
          sp.setDepth(22);
          sp.setInteractive({ useHandCursor: true });
          sp.on("pointerup", () => {
            if (this.dragMoved) return;
            this.onSelectTarget({ type: "pass" });
          });
          this.caravanSprites.set(c.id, sp);
        }
        const clampedT = import_phaser.default.Math.Clamp(c.t, 0, 1);
        const pt = this.roadCurve.getPoint(clampedT);
        const bob = Math.sin(_time * 0.012 + c.id) * 3;
        sp.setPosition(pt.x, pt.y - 14 + bob);
      }
      for (const [id, sp] of this.caravanSprites.entries()) {
        if (!activeIds.has(id)) {
          sp.destroy();
          this.caravanSprites.delete(id);
        }
      }
      const isMonsoon = s.season === "kiremt" || s.activeEvent === "monsoon";
      const targetAlpha = isMonsoon ? 0.24 : 0;
      this.monsoonOverlay.alpha = import_phaser.default.Math.Linear(this.monsoonOverlay.alpha, targetAlpha, dt * 3);
      this.rainGfx.clear();
      if (this.monsoonOverlay.alpha > 0.03) {
        this.rainGfx.lineStyle(2, 13101567, this.monsoonOverlay.alpha * 2.4);
        for (const drop of this.rainDrops) {
          drop.x -= drop.speed * 0.22 * dt;
          drop.y += drop.speed * dt;
          if (drop.y > MAP_H) {
            drop.y = -20;
            drop.x = Math.random() * (MAP_W + 250);
          }
          this.rainGfx.lineBetween(drop.x, drop.y, drop.x - drop.len * 0.22, drop.y + drop.len);
        }
      }
      this.jubileeGfx.clear();
      if (s.activeEvent === "jubilee") {
        if (this.jubileeParticles.length < 36 && Math.random() < 0.45) {
          this.jubileeParticles.push({
            x: LANDMARKS.pass.x + (Math.random() - 0.5) * 420,
            y: LANDMARKS.pass.y + (Math.random() - 0.5) * 260,
            vx: (Math.random() - 0.5) * 26,
            vy: -35 - Math.random() * 45,
            life: 1.4 + Math.random() * 0.9,
            color: Math.random() > 0.4 ? 16108380 : 5428874
          });
        }
      }
      for (let i = this.jubileeParticles.length - 1; i >= 0; i--) {
        const p = this.jubileeParticles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          this.jubileeParticles.splice(i, 1);
        } else {
          this.jubileeGfx.fillStyle(p.color, Math.min(1, p.life));
          this.jubileeGfx.fillCircle(p.x, p.y, 4.5);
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

  // src/systems/audio.ts
  var HighlandAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "amole_highlands_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/highland_bgm.mp3",
        click: "assets/audio/click.wav",
        plant: "assets/audio/plant.wav",
        harvest: "assets/audio/harvest.wav",
        amole: "assets/audio/amole.wav",
        caravan: "assets/audio/caravan.wav",
        monsoon: "assets/audio/monsoon.wav",
        archive: "assets/audio/archive.wav",
        jubilee: "assets/audio/jubilee.wav",
        alert: "assets/audio/alert.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, rate = 1) {
      this.audio.playSfx(key, { rate, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/ui/OverlayUI.ts
  var OverlayUI = class {
    sim;
    audio;
    selected = null;
    activeModal = "none";
    activeWizard = null;
    hudThrottle = 0;
    // Cached DOM references
    titleOverlay = document.getElementById("title-overlay");
    uiLayer = document.getElementById("ui-layer");
    btnStart = document.getElementById("btn-start-game");
    btnContinue = document.getElementById("btn-continue-game");
    valAmole = document.getElementById("val-amole");
    valGranary = document.getElementById("val-granary");
    statGranary = document.getElementById("stat-granary");
    valStability = document.getElementById("val-stability");
    valSurplus = document.getElementById("val-surplus");
    valYear = document.getElementById("val-year");
    valSeason = document.getElementById("val-season");
    valForecast = document.getElementById("val-forecast");
    valScore = document.getElementById("val-score");
    valReadyCount = document.getElementById("val-ready-count");
    eventBanner = document.getElementById("event-banner");
    inspectorCard = document.getElementById("inspector-card");
    tutorialCard = document.getElementById("tutorial-card");
    btnHarvestAll = document.getElementById("btn-harvest-all");
    btnMarket = document.getElementById("btn-market");
    btnGranary = document.getElementById("btn-granary");
    btnLedger = document.getElementById("btn-ledger");
    btnGlossary = document.getElementById("btn-glossary");
    btnSpeed = document.getElementById("btn-speed");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalTitle = document.getElementById("modal-title");
    modalBody = document.getElementById("modal-body");
    modalFooter = document.getElementById("modal-footer");
    modalClose = document.getElementById("modal-close");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.sim.on("stateChanged", () => this.renderAll());
      this.sim.on("tick", () => {
        this.hudThrottle++;
        if (this.hudThrottle % 8 === 0) {
          this.renderHud();
          if (this.selected?.type === "plot") {
            this.renderInspector();
          }
        }
      });
      this.sim.on("conceptWizard", (wizard) => {
        this.openConceptWizard(wizard);
      });
    }
    markSceneReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Start Stewardship";
      if (this.sim.hasSavedRun) {
        this.btnContinue.classList.remove("hidden");
      }
      this.updateMuteButton();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.sim.startNewGame(false);
      });
      this.btnContinue.addEventListener("click", async () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        const ok = await this.sim.continueSavedGame();
        if (!ok) {
          this.sim.startNewGame(false);
        }
      });
      this.btnHarvestAll.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const count = this.sim.harvestAll();
        if (count === 0) this.audio.play("click");
      });
      this.btnMarket.addEventListener("click", () => {
        this.audio.play("click");
        this.openModal("market");
      });
      this.btnGranary.addEventListener("click", () => {
        this.audio.play("click");
        if (this.sim.state.tutorialActive && this.sim.state.tutorialStep === 1) {
          this.sim.advanceTutorial();
        }
        this.openModal("granary");
      });
      this.btnLedger.addEventListener("click", () => {
        this.audio.play("click");
        this.openModal("ledger");
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.play("click");
        this.openModal("glossary");
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.toggleSpeed();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.togglePause();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.updateMuteButton();
      });
      this.modalClose.addEventListener("click", () => {
        this.audio.play("click");
        this.closeModal();
      });
      this.modalBackdrop.addEventListener("click", (e) => {
        if (e.target === this.modalBackdrop && this.activeModal !== "end") {
          this.closeModal();
        }
      });
    }
    updateMuteButton() {
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
    }
    selectTarget(target) {
      this.audio.unlockAndStartBgm();
      this.audio.play("click");
      if (target.type === "plot" && typeof target.id === "number") {
        this.selected = { type: "plot", id: target.id };
        this.renderInspector();
      } else if (target.type === "granary") {
        if (this.sim.state.tutorialActive && this.sim.state.tutorialStep === 1) {
          this.sim.advanceTutorial();
        }
        this.openModal("granary");
      } else if (target.type === "pass") {
        if (this.sim.state.tutorialActive && this.sim.state.tutorialStep === 2) {
          this.sim.advanceTutorial();
        }
        this.openModal("market");
      } else if (target.type === "archive") {
        this.selected = { type: "archive" };
        this.renderInspector();
      }
    }
    openConceptWizard(wizard) {
      if (this.activeModal === "end") return;
      this.activeWizard = wizard;
      this.openModal("concept");
    }
    openModal(type) {
      const wasOpen = this.activeModal !== "none";
      this.activeModal = type;
      if (!wasOpen) {
        this.sim.setModalPaused(true);
      }
      this.modalBackdrop.classList.remove("hidden");
      this.renderModal();
    }
    closeModal() {
      if (this.activeModal === "none") return;
      if (this.activeModal === "end") return;
      this.activeModal = "none";
      this.activeWizard = null;
      this.modalBackdrop.classList.add("hidden");
      this.sim.setModalPaused(false);
      this.renderAll();
    }
    renderAll() {
      const s = this.sim.state;
      if (s.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.uiLayer.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.uiLayer.classList.remove("hidden");
      this.renderHud();
      this.renderTutorial();
      this.renderInspector();
      if (s.screen === "victory" || s.screen === "gameover") {
        this.activeModal = "end";
        this.modalBackdrop.classList.remove("hidden");
        this.renderModal();
      } else if (this.activeModal !== "none") {
        this.renderModal();
      }
    }
    renderHud() {
      const s = this.sim.state;
      const seasonInfo = SEASONS[s.seasonIndex];
      const nextSeason = SEASONS[(s.seasonIndex + 1) % SEASONS.length];
      this.valAmole.textContent = `${Math.floor(s.amole)}`;
      this.valGranary.textContent = `${Math.floor(s.granary)}/${s.granaryCapacity}`;
      const ratio = s.granary / s.granaryCapacity;
      this.statGranary.classList.toggle("warn", ratio < s.reserveRatioTarget);
      this.valStability.textContent = `${Math.round(s.stability)}%`;
      const totalSurplus = s.stockpile.coffee + s.stockpile.teff + s.stockpile.barley;
      this.valSurplus.textContent = `${totalSurplus}`;
      this.valYear.textContent = `Yr ${s.year}/${s.maxYears}`;
      this.valSeason.textContent = seasonInfo.shortName;
      if (s.archiveTier >= 1) {
        this.valForecast.textContent = `Next: ${nextSeason.shortName}`;
      } else {
        this.valForecast.textContent = "Need Archive Lv.1";
      }
      this.valScore.textContent = `${Math.floor(s.score)}`;
      const readyCount = s.plots.filter((p) => p.ready).length;
      this.valReadyCount.textContent = `${readyCount}`;
      this.btnHarvestAll.disabled = readyCount === 0;
      this.btnSpeed.textContent = `${s.speedMultiplier}x`;
      this.btnPause.textContent = s.paused ? "Resume" : "Pause";
      if (s.activeEvent !== "none" && s.eventLabel) {
        this.eventBanner.textContent = s.eventLabel;
        this.eventBanner.className = `interactive ${s.activeEvent}`;
      } else {
        this.eventBanner.className = "hidden interactive";
      }
    }
    renderTutorial() {
      const s = this.sim.state;
      if (!s.tutorialActive || s.screen !== "playing") {
        this.tutorialCard.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[s.tutorialStep] || TUTORIAL_STEPS[0];
      this.tutorialCard.classList.remove("hidden");
      const isLast = s.tutorialStep >= TUTORIAL_STEPS.length - 1;
      this.tutorialCard.innerHTML = `
      <div class="tut-step">Steward Guide \u2022 Step ${step.index + 1} of ${TUTORIAL_STEPS.length}</div>
      <h4>${step.title}</h4>
      <p>${step.body}</p>
      <div class="tut-footer">
        <button class="btn" id="tut-skip">Skip Guide</button>
        <button class="btn btn-primary" id="tut-next">${isLast ? "Finish Guide" : "Next Tip"}</button>
      </div>
    `;
      this.tutorialCard.querySelector("#tut-skip")?.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.skipTutorial();
      });
      this.tutorialCard.querySelector("#tut-next")?.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.advanceTutorial();
      });
    }
    renderInspector() {
      if (!this.selected || this.sim.state.screen !== "playing") {
        this.inspectorCard.classList.add("hidden");
        return;
      }
      const s = this.sim.state;
      if (this.selected.type === "plot") {
        const selectedPlotId = this.selected.id;
        const plot = s.plots.find((p) => p.id === selectedPlotId);
        if (!plot) {
          this.inspectorCard.classList.add("hidden");
          return;
        }
        const zone = ZONE_INFO[plot.zone];
        this.inspectorCard.classList.remove("hidden");
        if (plot.crop) {
          const info = CROPS[plot.crop];
          const pct = Math.round(plot.progress * 100);
          this.inspectorCard.innerHTML = `
          <h3>${plot.name} <button class="btn" id="insp-close" style="min-height:32px;padding:4px 9px;">\u2715</button></h3>
          <div class="inspector-meta"><strong>${zone.name}</strong> (${zone.altitude}) \u2022 Growing ${info.name}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="margin-top:8px;font-size:13px;color:var(--ink-muted);">
            ${plot.ready ? "Ready for harvest!" : `Growth: ${pct}%${plot.waterStress ? " (Slowed by Kiremt flood)" : ""}`}
          </div>
          ${plot.ready ? `<button class="btn btn-primary" id="insp-harvest" style="margin-top:10px;width:100%;">Harvest ${info.name}</button>` : ""}
        `;
          this.inspectorCard.querySelector("#insp-close")?.addEventListener("click", () => {
            this.selected = null;
            this.inspectorCard.classList.add("hidden");
          });
          this.inspectorCard.querySelector("#insp-harvest")?.addEventListener("click", () => {
            this.sim.harvestPlot(plot.id);
          });
        } else {
          const cropOrder = ["coffee", "teff", "barley"];
          const buttonsHtml = cropOrder.map((c) => {
            const info = CROPS[c];
            const isIdeal = info.idealZone === plot.zone;
            const affordable = s.amole >= info.seedCost;
            return `
              <button class="crop-choice ${isIdeal ? "ideal" : ""}" data-plant="${c}" ${affordable ? "" : "disabled"}>
                <div>
                  <div class="crop-name">${info.name} ${isIdeal ? '<span class="badge">Ideal +40%</span>' : ""}</div>
                  <div class="crop-desc">${info.granaryValue > 0 ? `+${info.granaryValue} Granary \u2022 ` : ""}Sells ~${this.sim.getCropMarketPrice(c)} Amole</div>
                </div>
                <strong>${info.seedCost} Amole</strong>
              </button>
            `;
          }).join("");
          this.inspectorCard.innerHTML = `
          <h3>${plot.name} <button class="btn" id="insp-close" style="min-height:32px;padding:4px 9px;">\u2715</button></h3>
          <div class="inspector-meta"><strong>${zone.name}</strong> (${zone.altitude}) \u2014 ${zone.climate}</div>
          <div class="inspector-actions">${buttonsHtml}</div>
        `;
          this.inspectorCard.querySelector("#insp-close")?.addEventListener("click", () => {
            this.selected = null;
            this.inspectorCard.classList.add("hidden");
          });
          this.inspectorCard.querySelectorAll("[data-plant]").forEach((el) => {
            el.addEventListener("click", () => {
              const crop = el.getAttribute("data-plant");
              this.sim.plantPlot(plot.id, crop);
            });
          });
        }
        return;
      }
      if (this.selected.type === "archive") {
        const current = ARCHIVE_TIERS[s.archiveTier];
        const next = ARCHIVE_TIERS[s.archiveTier + 1];
        this.inspectorCard.classList.remove("hidden");
        this.inspectorCard.innerHTML = `
        <h3>Rock-Hewn Archive <button class="btn" id="insp-close" style="min-height:32px;padding:4px 9px;">\u2715</button></h3>
        <div class="inspector-meta">
          <strong>Tier ${s.archiveTier}/3: ${current.name}</strong><br/>
          ${current.benefit}
        </div>
        ${next ? `<div class="vocab-callout" style="margin-bottom:10px;">
                 <strong>Next Upgrade: ${next.name} (${next.cost} Amole)</strong><br/>
                 ${next.benefit}
               </div>
               <button class="btn btn-primary" id="insp-upgrade" style="width:100%;" ${s.amole >= next.cost ? "" : "disabled"}>
                 Preserve Manuscripts (${next.cost} Amole)
               </button>` : `<div class="vocab-callout">All Royal Highland Almanac manuscripts are preserved!</div>`}
      `;
        this.inspectorCard.querySelector("#insp-close")?.addEventListener("click", () => {
          this.selected = null;
          this.inspectorCard.classList.add("hidden");
        });
        this.inspectorCard.querySelector("#insp-upgrade")?.addEventListener("click", () => {
          this.sim.upgradeArchive();
        });
      }
    }
    renderModal() {
      const s = this.sim.state;
      this.modalClose.classList.toggle("hidden", this.activeModal === "end");
      if (this.activeModal === "concept" && this.activeWizard) {
        const w = this.activeWizard;
        this.modalTitle.textContent = w.title;
        this.modalBody.innerHTML = `
        <div class="title-eyebrow" style="margin-bottom:8px;">${w.eyebrow}</div>
        <p style="margin-top:0;">${w.body}</p>
        <div class="vocab-callout">
          <strong>Key Term \u2014 ${w.vocabTerm}:</strong> ${w.vocabDef}
        </div>
        <p style="margin-top:12px;font-size:13.5px;color:var(--ink-muted);"><em>${w.realWorldTip}</em></p>
      `;
        this.modalFooter.innerHTML = `<button class="btn btn-primary" id="wiz-ok">Got It \u2014 Continue</button>`;
        this.modalFooter.querySelector("#wiz-ok")?.addEventListener("click", () => {
          this.audio.play("click");
          this.closeModal();
        });
        return;
      }
      if (this.activeModal === "market") {
        const nextSeason = SEASONS[(s.seasonIndex + 1) % SEASONS.length];
        const tollBtns = ["low", "fair", "high"].map((lvl) => {
          const cfg = TOLL_CONFIG[lvl];
          const active = s.tollLevel === lvl;
          return `
            <button class="btn ${active ? "btn-primary" : ""}" data-toll="${lvl}" style="flex:1;flex-direction:column;height:auto;padding:8px;">
              <span>${cfg.label}</span>
              <span style="font-size:11px;font-weight:400;opacity:0.9;">${lvl === "low" ? "More caravans" : lvl === "fair" ? "Balanced" : "Fewer caravans"}</span>
            </button>
          `;
        }).join("");
        const cropRows = ["coffee", "teff", "barley"].map((c) => {
          const info = CROPS[c];
          const qty = s.stockpile[c];
          const price = this.sim.getCropMarketPrice(c);
          const nextPrice = Math.round(info.basePrice * nextSeason.priceMultiplier[c]);
          const trendHtml = s.archiveTier >= 2 ? `<span style="font-size:12px;color:var(--emerald-dark);">Next season: ~${nextPrice} Amole</span>` : `<span style="font-size:12px;color:var(--ink-muted);">Archive Lv.2 unlocks trend</span>`;
          return `
            <div class="glossary-item" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div>
                <strong>${info.name} (Stock: ${qty})</strong>
                <div>Current Price: <strong>${price} Amole</strong> ${s.activeEvent === "jubilee" ? '<span class="badge">Jubilee +50%</span>' : ""}</div>
                ${trendHtml}
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-gold" data-sell="${c}" data-qty="1" ${qty >= 1 ? "" : "disabled"}>Sell 1</button>
                <button class="btn btn-primary" data-sell="${c}" data-qty="${qty}" ${qty >= 1 ? "" : "disabled"}>Sell All</button>
              </div>
            </div>
          `;
        }).join("");
        this.modalTitle.textContent = "Caravan Trade & Pass Tolls";
        this.modalBody.innerHTML = `
        ${s.passBlocked ? `<div class="vocab-callout" style="border-left-color:var(--crimson);background:#fde8e4;margin-bottom:12px;">
                 <strong>Pass Rockslide Active!</strong> Caravans are slowed by 55%.
                 <div style="margin-top:8px;">
                   <button class="btn btn-danger" id="btn-clear-pass" ${s.amole >= 15 ? "" : "disabled"}>Clear Pass (15 Amole)</button>
                 </div>
               </div>` : ""}
        <h3 style="font-family:var(--font-display);margin:0 0 6px 0;">Stone-Arch Pass Toll Rate</h3>
        <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">${tollBtns}</div>
        <h3 style="font-family:var(--font-display);margin:0 0 8px 0;">Sell Surplus Crops for Amole</h3>
        ${cropRows}
      `;
        this.modalFooter.innerHTML = `<button class="btn" id="m-done">Done</button>`;
        this.modalBody.querySelector("#btn-clear-pass")?.addEventListener("click", () => {
          this.sim.clearPassDisruption();
        });
        this.modalBody.querySelectorAll("[data-toll]").forEach((el) => {
          el.addEventListener("click", () => {
            this.sim.setTollLevel(el.getAttribute("data-toll"));
          });
        });
        this.modalBody.querySelectorAll("[data-sell]").forEach((el) => {
          el.addEventListener("click", () => {
            const crop = el.getAttribute("data-sell");
            const qty = Number(el.getAttribute("data-qty") || 1);
            this.sim.sellCrop(crop, qty);
          });
        });
        this.modalFooter.querySelector("#m-done")?.addEventListener("click", () => this.closeModal());
        return;
      }
      if (this.activeModal === "granary") {
        const pct = Math.round(s.granary / s.granaryCapacity * 100);
        const isLow = pct < Math.round(s.reserveRatioTarget * 100);
        this.modalTitle.textContent = "Granary Reserve Planner";
        this.modalBody.innerHTML = `
        <p style="margin-top:0;">
          Keep your <strong>Reserve Ratio</strong> at or above <strong>30%</strong> to protect highland families during monsoons and caravan delays.
        </p>
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-weight:700;">
            <span>Current Grain Reserve: ${Math.floor(s.granary)} / ${s.granaryCapacity}</span>
            <span style="color:${isLow ? "var(--crimson)" : "var(--emerald-dark)"}">${pct}% (${isLow ? "Below Safe Ratio!" : "Healthy"})</span>
          </div>
          <div class="progress-bar"><div class="progress-fill ${isLow ? "warn" : ""}" style="width:${pct}%"></div></div>
        </div>

        <div class="glossary-item">
          <strong>Store Harvested Grain</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <button class="btn btn-primary" id="gr-store-teff" ${s.stockpile.teff > 0 && s.granary < s.granaryCapacity ? "" : "disabled"}>
              Store 1 Teff (+18 Food) \u2022 Have ${s.stockpile.teff}
            </button>
            <button class="btn btn-primary" id="gr-store-barley" ${s.stockpile.barley > 0 && s.granary < s.granaryCapacity ? "" : "disabled"}>
              Store 1 Barley (+16 Food) \u2022 Have ${s.stockpile.barley}
            </button>
          </div>
        </div>

        <div class="glossary-item">
          <strong>Emergency Workflows</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <button class="btn btn-gold" id="gr-buy-relief" ${s.amole >= 18 && s.granary < s.granaryCapacity ? "" : "disabled"}>
              Buy Relief Grain (+28 Food for 18 Amole)
            </button>
            <button class="btn" id="gr-distribute" ${s.granary >= 15 ? "" : "disabled"}>
              Distribute Emergency Rations (-15 Food, +14% Stability)
            </button>
          </div>
        </div>
      `;
        this.modalFooter.innerHTML = `<button class="btn" id="m-done">Done</button>`;
        this.modalBody.querySelector("#gr-store-teff")?.addEventListener("click", () => {
          this.sim.storeGrainInGranary("teff");
        });
        this.modalBody.querySelector("#gr-store-barley")?.addEventListener("click", () => {
          this.sim.storeGrainInGranary("barley");
        });
        this.modalBody.querySelector("#gr-buy-relief")?.addEventListener("click", () => {
          this.sim.buyEmergencyGrain();
        });
        this.modalBody.querySelector("#gr-distribute")?.addEventListener("click", () => {
          this.sim.distributeEmergencyRations();
        });
        this.modalFooter.querySelector("#m-done")?.addEventListener("click", () => this.closeModal());
        return;
      }
      if (this.activeModal === "ledger") {
        const net = s.totalIncome - s.totalExpense;
        const rows = s.ledger.slice(0, 14).map(
          (e) => `
          <tr>
            <td>Yr ${e.year} ${e.season.toUpperCase()}</td>
            <td>${e.label}</td>
            <td class="${e.amount >= 0 ? "ledger-pos" : "ledger-neg"}">${e.amount >= 0 ? "+" : ""}${e.amount} Amole</td>
          </tr>
        `
        ).join("");
        this.modalTitle.textContent = "Provincial Amole Ledger";
        this.modalBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">
          <div class="glossary-item" style="margin:0;text-align:center;">
            <div style="font-size:12px;color:var(--ink-muted);">Total Income</div>
            <div class="ledger-pos" style="font-size:18px;">+${s.totalIncome}</div>
          </div>
          <div class="glossary-item" style="margin:0;text-align:center;">
            <div style="font-size:12px;color:var(--ink-muted);">Total Expenses</div>
            <div class="ledger-neg" style="font-size:18px;">-${s.totalExpense}</div>
          </div>
          <div class="glossary-item" style="margin:0;text-align:center;">
            <div style="font-size:12px;color:var(--ink-muted);">Net Treasury</div>
            <div style="font-size:18px;font-weight:700;">${net} Amole</div>
          </div>
        </div>
        <table class="ledger-table">
          <thead><tr><th>Date</th><th>Transaction</th><th>Amole</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
        this.modalFooter.innerHTML = `<button class="btn" id="m-done">Done</button>`;
        this.modalFooter.querySelector("#m-done")?.addEventListener("click", () => this.closeModal());
        return;
      }
      if (this.activeModal === "glossary") {
        const items = GLOSSARY_TERMS.map(
          (g) => `
        <div class="glossary-item">
          <strong>${g.term}</strong>
          <div>${g.plainDefinition}</div>
          <div class="real-world"><em>Real-world connection:</em> ${g.realWorldLink}</div>
        </div>
      `
        ).join("");
        this.modalTitle.textContent = "Highland Steward Glossary (K\u201312 Guide)";
        this.modalBody.innerHTML = items;
        this.modalFooter.innerHTML = `<button class="btn btn-primary" id="m-done">Close Glossary</button>`;
        this.modalFooter.querySelector("#m-done")?.addEventListener("click", () => this.closeModal());
        return;
      }
      if (this.activeModal === "end") {
        const won = s.screen === "victory";
        const seal = s.score >= 1200 ? "Gold Royal Seal" : s.score >= 750 ? "Silver Steward Seal" : "Bronze Highland Seal";
        this.modalTitle.textContent = won ? "Highland Province Thrived!" : "Granary Depleted \u2014 Recovery Needed";
        this.modalBody.innerHTML = won ? `
          <div class="title-eyebrow" style="margin-bottom:8px;">3 Years Completed \u2022 ${seal}</div>
          <p>Congratulations, Steward! You guided your Ethiopian highland province across three full years of monsoons, harvests, and caravan trade.</p>
          <div class="vocab-callout">
            <strong>Final Score:</strong> ${Math.floor(s.score)} (Best: ${Math.floor(this.sim.highScore)})<br/>
            <strong>Amole Treasury:</strong> ${Math.floor(s.amole)} \u2022 <strong>Archive Tier:</strong> ${s.archiveTier}/3 \u2022 <strong>Caravans Hosted:</strong> ${s.caravansPassed}
          </div>
        ` : `
          <div class="title-eyebrow" style="margin-bottom:8px;color:var(--crimson);">Famine Crisis</div>
          <p>Your Granary ran empty and families faced a food shortage. Real highland stewards prevent this by planting hardy <strong>Teff</strong> and <strong>Barley</strong> on Mid-Terraces and High Plateaus, keeping the <strong>Reserve Ratio</strong> above 30%, and buying emergency grain with amole.</p>
          <div class="vocab-callout">
            <strong>Progress Reached:</strong> Year ${s.year}, ${SEASONS[s.seasonIndex].name} \u2022 <strong>Score:</strong> ${Math.floor(s.score)}
          </div>
        `;
        this.modalFooter.innerHTML = `<button class="btn btn-primary" id="end-restart">Play New Province</button>`;
        this.modalFooter.querySelector("#end-restart")?.addEventListener("click", () => {
          this.audio.play("click");
          this.activeModal = "none";
          this.modalBackdrop.classList.add("hidden");
          this.sim.startNewGame(true);
        });
      }
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new HighlandSim();
    const audio = new HighlandAudio();
    const ui = new OverlayUI(sim, audio);
    await Promise.all([sim.initStorage(), audio.preload()]);
    sim.on("sfx", (key) => {
      audio.play(key);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1f2b1e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        roundPixels: false
      },
      scene: [HighlandScene]
    });
    game.scene.start("HighlandScene", {
      sim,
      onSelectTarget: (target) => {
        ui.selectTarget(target);
      }
    });
    game.events.once("scene-ready", () => {
      ui.markSceneReady();
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const getExposedState = () => ({
      screen: sim.state.screen,
      score: Math.floor(sim.state.score),
      lives: Math.max(0, Math.ceil(sim.state.stability / 34)),
      player: { x: 1024, y: 512 },
      amole: Math.floor(sim.state.amole),
      granary: Math.floor(sim.state.granary),
      year: sim.state.year,
      season: sim.state.season,
      archiveTier: sim.state.archiveTier,
      stability: Math.round(sim.state.stability)
    });
    window.game = {
      get state() {
        return getExposedState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt, true);
        }
        ui.renderAll();
      },
      pause() {
        sim.state.paused = true;
        ui.renderAll();
      },
      resume() {
        sim.state.paused = false;
        ui.renderAll();
      },
      startGame(skipTutorial = false) {
        sim.startNewGame(skipTutorial);
      },
      plantPlot(plotId, crop) {
        return sim.plantPlot(plotId, crop);
      },
      harvestAll() {
        return sim.harvestAll();
      },
      upgradeArchive() {
        return sim.upgradeArchive();
      },
      triggerEvent(ev) {
        sim.triggerEvent(ev);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWhvVUhRZi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0hpZ2hsYW5kU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvZWR1Y2F0aW9uLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi9zcmMvc3lzdGVtcy9zaW11bGF0aW9uLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL092ZXJsYXlVSS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgSGlnaGxhbmRTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0hpZ2hsYW5kU2NlbmUnO1xuaW1wb3J0IHsgSGlnaGxhbmRBdWRpbyB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBIaWdobGFuZFNpbSB9IGZyb20gJy4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IE92ZXJsYXlVSSB9IGZyb20gJy4vdWkvT3ZlcmxheVVJJztcbmltcG9ydCB0eXBlIHsgQWN0aXZlRXZlbnRUeXBlLCBDcm9wVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIG9mZmxpbmUgQGZvbnQtZmFjZSB0eXBvZ3JhcGh5IGJlZm9yZSBkcmF3aW5nIFBoYXNlciBjYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgY2xlYW5seSBpZiBmb250IEFQSSB1bmF2YWlsYWJsZVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBIaWdobGFuZFNpbSgpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBIaWdobGFuZEF1ZGlvKCk7XG4gIGNvbnN0IHVpID0gbmV3IE92ZXJsYXlVSShzaW0sIGF1ZGlvKTtcblxuICBhd2FpdCBQcm9taXNlLmFsbChbc2ltLmluaXRTdG9yYWdlKCksIGF1ZGlvLnByZWxvYWQoKV0pO1xuXG4gIHNpbS5vbignc2Z4JywgKGtleSkgPT4ge1xuICAgIGF1ZGlvLnBsYXkoa2V5KTtcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFmMmIxZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICByb3VuZFBpeGVsczogZmFsc2UsXG4gICAgfSxcbiAgICBzY2VuZTogW0hpZ2hsYW5kU2NlbmVdLFxuICB9KTtcblxuICAvLyBTdGFydCBzY2VuZSB3aXRoIGluamVjdGVkIHNpbSAmIHNlbGVjdGlvbiBjYWxsYmFja1xuICBnYW1lLnNjZW5lLnN0YXJ0KCdIaWdobGFuZFNjZW5lJywge1xuICAgIHNpbSxcbiAgICBvblNlbGVjdFRhcmdldDogKHRhcmdldDogeyB0eXBlOiAncGxvdCcgfCAnZ3JhbmFyeScgfCAncGFzcycgfCAnYXJjaGl2ZSc7IGlkPzogbnVtYmVyIH0pID0+IHtcbiAgICAgIHVpLnNlbGVjdFRhcmdldCh0YXJnZXQpO1xuICAgIH0sXG4gIH0pO1xuXG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3NjZW5lLXJlYWR5JywgKCkgPT4ge1xuICAgIHVpLm1hcmtTY2VuZVJlYWR5KCk7XG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgZGVidWdnaW5nXG4gIGNvbnN0IGdldEV4cG9zZWRTdGF0ZSA9ICgpID0+ICh7XG4gICAgc2NyZWVuOiBzaW0uc3RhdGUuc2NyZWVuLFxuICAgIHNjb3JlOiBNYXRoLmZsb29yKHNpbS5zdGF0ZS5zY29yZSksXG4gICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzaW0uc3RhdGUuc3RhYmlsaXR5IC8gMzQpKSxcbiAgICBwbGF5ZXI6IHsgeDogMTAyNCwgeTogNTEyIH0sXG4gICAgYW1vbGU6IE1hdGguZmxvb3Ioc2ltLnN0YXRlLmFtb2xlKSxcbiAgICBncmFuYXJ5OiBNYXRoLmZsb29yKHNpbS5zdGF0ZS5ncmFuYXJ5KSxcbiAgICB5ZWFyOiBzaW0uc3RhdGUueWVhcixcbiAgICBzZWFzb246IHNpbS5zdGF0ZS5zZWFzb24sXG4gICAgYXJjaGl2ZVRpZXI6IHNpbS5zdGF0ZS5hcmNoaXZlVGllcixcbiAgICBzdGFiaWxpdHk6IE1hdGgucm91bmQoc2ltLnN0YXRlLnN0YWJpbGl0eSksXG4gIH0pO1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBnZXRFeHBvc2VkU3RhdGUoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0LCB0cnVlKTtcbiAgICAgIH1cbiAgICAgIHVpLnJlbmRlckFsbCgpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgICAgIHVpLnJlbmRlckFsbCgpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgdWkucmVuZGVyQWxsKCk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoc2tpcFR1dG9yaWFsID0gZmFsc2UpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoc2tpcFR1dG9yaWFsKTtcbiAgICB9LFxuICAgIHBsYW50UGxvdChwbG90SWQ6IG51bWJlciwgY3JvcDogQ3JvcFR5cGUpIHtcbiAgICAgIHJldHVybiBzaW0ucGxhbnRQbG90KHBsb3RJZCwgY3JvcCk7XG4gICAgfSxcbiAgICBoYXJ2ZXN0QWxsKCkge1xuICAgICAgcmV0dXJuIHNpbS5oYXJ2ZXN0QWxsKCk7XG4gICAgfSxcbiAgICB1cGdyYWRlQXJjaGl2ZSgpIHtcbiAgICAgIHJldHVybiBzaW0udXBncmFkZUFyY2hpdmUoKTtcbiAgICB9LFxuICAgIHRyaWdnZXJFdmVudChldjogQWN0aXZlRXZlbnRUeXBlKSB7XG4gICAgICBzaW0udHJpZ2dlckV2ZW50KGV2KTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENST1BTLCBaT05FX0lORk8gfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBIaWdobGFuZFNpbSwgTEFORE1BUktTLCB0eXBlIEZsb2F0aW5nRmVlZGJhY2sgfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBQbG90U3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IE1BUF9XID0gMjA0ODtcbmNvbnN0IE1BUF9IID0gMTAyNDtcblxuLy8gV2luZGluZyBoaWdobGFuZCBjYXJhdmFuIHJvYWQgdHJhY2VkIGRpcmVjdGx5IG9udG8gYXNzZXRzL2JhY2tncm91bmRzL2hpZ2hsYW5kX21hcC5wbmdcbmNvbnN0IFJPQURfUE9JTlRTOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgWy00MCwgMzMwXSxcbiAgWzE4NSwgMzUyXSxcbiAgWzQ2NSwgMzA1XSxcbiAgWzYzNSwgMzU1XSxcbiAgWzcyMCwgNDgwXSxcbiAgWzg0NSwgNTY1XSxcbiAgWzExMDUsIDU1OF0sXG4gIFsxMzY1LCA2MjJdLFxuICBbMTUxMCwgNTc1XSxcbiAgWzE0ODIsIDQ3NV0sIC8vIFBhc3NlcyBkaXJlY3RseSB1bmRlciB0aGUgU3RvbmUtQXJjaCBQYXNzIVxuICBbMTUzNSwgMzI1XSxcbiAgWzE3NTUsIDIxOF0sXG4gIFsxOTY1LCA5NV0sXG4gIFsyMTAwLCA0MF0sXG5dO1xuXG5pbnRlcmZhY2UgUGxvdFZpc3VhbCB7XG4gIHBsb3RJZDogbnVtYmVyO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBiYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGhpZ2hsaWdodFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG59XG5cbmV4cG9ydCBjbGFzcyBIaWdobGFuZFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBIaWdobGFuZFNpbTtcbiAgcHJpdmF0ZSBvblNlbGVjdFRhcmdldCE6ICh0YXJnZXQ6IHsgdHlwZTogJ3Bsb3QnIHwgJ2dyYW5hcnknIHwgJ3Bhc3MnIHwgJ2FyY2hpdmUnOyBpZD86IG51bWJlciB9KSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgcm9hZEN1cnZlITogUGhhc2VyLkN1cnZlcy5TcGxpbmU7XG4gIHByaXZhdGUgcGxvdFZpc3VhbHMgPSBuZXcgTWFwPG51bWJlciwgUGxvdFZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBjYXJhdmFuU3ByaXRlcyA9IG5ldyBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlPigpO1xuXG4gIHByaXZhdGUgZ3JhbmFyeVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBwYXNzU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGFyY2hpdmVTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcHVsc2VSaW5nITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcblxuICBwcml2YXRlIG1vbnNvb25PdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSByYWluRHJvcHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHNwZWVkOiBudW1iZXI7IGxlbjogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgcmFpbkdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBqdWJpbGVlUGFydGljbGVzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBsaWZlOiBudW1iZXI7IGNvbG9yOiBudW1iZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBqdWJpbGVlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBkcmFnTW92ZWQgPSBmYWxzZTtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXIhOiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIGZlZWRiYWNrSGFuZGxlciE6IChmYjogRmxvYXRpbmdGZWVkYmFjaykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBzdGF0ZUNoYW5nZUhhbmRsZXIhOiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnSGlnaGxhbmRTY2VuZScgfSk7XG4gIH1cblxuICBpbml0KGRhdGE6IHtcbiAgICBzaW06IEhpZ2hsYW5kU2ltO1xuICAgIG9uU2VsZWN0VGFyZ2V0OiAodGFyZ2V0OiB7IHR5cGU6ICdwbG90JyB8ICdncmFuYXJ5JyB8ICdwYXNzJyB8ICdhcmNoaXZlJzsgaWQ/OiBudW1iZXIgfSkgPT4gdm9pZDtcbiAgfSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgdGhpcy5vblNlbGVjdFRhcmdldCA9IGRhdGEub25TZWxlY3RUYXJnZXQ7XG4gICAgdGhpcy5wbG90VmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuY2FyYXZhblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IDA7XG4gICAgdGhpcy5kcmFnU3RhcnRZID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WCA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFkgPSAwO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hpZ2hsYW5kX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvaGlnaGxhbmRfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXJjaGl2ZScsICdhc3NldHMvc3ByaXRlcy9hcmNoaXZlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ3JhbmFyeScsICdhc3NldHMvc3ByaXRlcy9ncmFuYXJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGFzc19hcmNoJywgJ2Fzc2V0cy9zcHJpdGVzL3Bhc3NfYXJjaC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcmF2YW4nLCAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2Nyb3BzX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL2Nyb3BzX3NoZWV0XzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIDEuIEhpZ2hsYW5kIFBsYXRlYXUgTWFwIEJhY2tkcm9wXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShNQVBfVyAvIDIsIE1BUF9IIC8gMiwgJ2hpZ2hsYW5kX21hcCcpO1xuICAgIGJnLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gQ2FyYXZhbiBSb2FkIFNwbGluZVxuICAgIGNvbnN0IGZsYXRQdHM6IG51bWJlcltdID0gW107XG4gICAgZm9yIChjb25zdCBbcngsIHJ5XSBvZiBST0FEX1BPSU5UUykge1xuICAgICAgZmxhdFB0cy5wdXNoKHJ4LCByeSk7XG4gICAgfVxuICAgIHRoaXMucm9hZEN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuU3BsaW5lKGZsYXRQdHMpO1xuXG4gICAgLy8gU3VidGxlIGNhcnRvZ3JhcGhpYyBlbGV2YXRpb24gem9uZSBsYWJlbHMgcGFpbnRlZCBjbGVhbmx5IG9udG8gdGhlIG1hcFxuICAgIHRoaXMuY3JlYXRlWm9uZUxhYmVsKDI5NSwgNjI1LCAnTE9XRVIgVkFMTEVZXFxuSWRlYWw6IENvZmZlZScsICcjMTg0NzJlJyk7XG4gICAgdGhpcy5jcmVhdGVab25lTGFiZWwoOTg1LCAzNjAsICdNSUQtVEVSUkFDRVxcbklkZWFsOiBUZWZmJywgJyM2ZTQ1MTInKTtcbiAgICB0aGlzLmNyZWF0ZVpvbmVMYWJlbCgxNjkwLCA1MTUsICdISUdIIFBMQVRFQVVcXG5JZGVhbDogQmFybGV5JywgJyM3ODNjMTgnKTtcblxuICAgIC8vIDMuIEludGVyYWN0aXZlIENyb3AgUGxvdHMgKDkgYWNyb3NzIHRoZSAzIGVsZXZhdGlvbiB6b25lcylcbiAgICBmb3IgKGNvbnN0IHBsb3Qgb2YgdGhpcy5zaW0uc3RhdGUucGxvdHMpIHtcbiAgICAgIHRoaXMuY3JlYXRlUGxvdFZpc3VhbChwbG90KTtcbiAgICB9XG5cbiAgICAvLyA0LiBJbnRlcmFjdGl2ZSBMYW5kbWFyayBCdWlsZGluZ3MgKEdyYW5hcnksIFN0b25lLUFyY2ggUGFzcywgUm9jay1IZXduIEFyY2hpdmUpXG4gICAgdGhpcy5ncmFuYXJ5U3ByaXRlID0gdGhpcy5jcmVhdGVCdWlsZGluZyhcbiAgICAgIExBTkRNQVJLUy5ncmFuYXJ5LngsXG4gICAgICBMQU5ETUFSS1MuZ3JhbmFyeS55LFxuICAgICAgJ2dyYW5hcnknLFxuICAgICAgMC4zMixcbiAgICAgICdHcmFuYXJ5IFN0b3JlaG91c2UnLFxuICAgICAgKCkgPT4gdGhpcy5vblNlbGVjdFRhcmdldCh7IHR5cGU6ICdncmFuYXJ5JyB9KSxcbiAgICApO1xuXG4gICAgdGhpcy5wYXNzU3ByaXRlID0gdGhpcy5jcmVhdGVCdWlsZGluZyhcbiAgICAgIExBTkRNQVJLUy5wYXNzLngsXG4gICAgICBMQU5ETUFSS1MucGFzcy55LFxuICAgICAgJ3Bhc3NfYXJjaCcsXG4gICAgICAwLjM0LFxuICAgICAgJ1N0b25lLUFyY2ggUGFzcycsXG4gICAgICAoKSA9PiB0aGlzLm9uU2VsZWN0VGFyZ2V0KHsgdHlwZTogJ3Bhc3MnIH0pLFxuICAgICk7XG5cbiAgICB0aGlzLmFyY2hpdmVTcHJpdGUgPSB0aGlzLmNyZWF0ZUJ1aWxkaW5nKFxuICAgICAgTEFORE1BUktTLmFyY2hpdmUueCxcbiAgICAgIExBTkRNQVJLUy5hcmNoaXZlLnksXG4gICAgICAnYXJjaGl2ZScsXG4gICAgICAwLjU2LFxuICAgICAgJ1JvY2stSGV3biBBcmNoaXZlJyxcbiAgICAgICgpID0+IHRoaXMub25TZWxlY3RUYXJnZXQoeyB0eXBlOiAnYXJjaGl2ZScgfSksXG4gICAgKTtcblxuICAgIC8vIFR1dG9yaWFsIC8gU2VsZWN0aW9uIHB1bHNlIHJpbmdcbiAgICB0aGlzLnB1bHNlUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA3NCwgMHhmNWNiNWMsIDAuMDgpO1xuICAgIHRoaXMucHVsc2VSaW5nLnNldFN0cm9rZVN0eWxlKDUsIDB4ZjVjYjVjLCAwLjk1KTtcbiAgICB0aGlzLnB1bHNlUmluZy5zZXREZXB0aCgyNSk7XG4gICAgdGhpcy5wdWxzZVJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyA1LiBXZWF0aGVyICYgSnViaWxlZSBWRlggTGF5ZXJzXG4gICAgdGhpcy5tb25zb29uT3ZlcmxheSA9IHRoaXMuYWRkLnJlY3RhbmdsZShNQVBfVyAvIDIsIE1BUF9IIC8gMiwgTUFQX1csIE1BUF9ILCAweDE2Mzg1NCwgMCk7XG4gICAgdGhpcy5tb25zb29uT3ZlcmxheS5zZXREZXB0aCg1MCk7XG5cbiAgICB0aGlzLnJhaW5HZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMucmFpbkdmeC5zZXREZXB0aCg1Mik7XG4gICAgdGhpcy5yYWluRHJvcHMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDg1OyBpKyspIHtcbiAgICAgIHRoaXMucmFpbkRyb3BzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogTUFQX1csXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBNQVBfSCxcbiAgICAgICAgc3BlZWQ6IDQ4MCArIE1hdGgucmFuZG9tKCkgKiAyNjAsXG4gICAgICAgIGxlbjogMTggKyBNYXRoLnJhbmRvbSgpICogMTQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmp1YmlsZWVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuanViaWxlZUdmeC5zZXREZXB0aCg1Myk7XG5cbiAgICAvLyA2LiBDYW1lcmEgRnJhbWluZyAmIFRvdWNoL01vdXNlIFBhbm5pbmdcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCb3VuZHMoMCwgMCwgTUFQX1csIE1BUF9IKTtcbiAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZUNhbWVyYSgpO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFkgPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiAxMCkge1xuICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHtcbiAgICAgICAgY29uc3QgeiA9IHRoaXMuY2FtZXJhcy5tYWluLnpvb207XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFggPSB0aGlzLmNhbVN0YXJ0WCAtIGR4IC8gejtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWSA9IHRoaXMuY2FtU3RhcnRZIC0gZHkgLyB6O1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICAvLyA3LiBTdWJzY3JpYmUgdG8gUmVzaXplICYgU2ltdWxhdGlvbiBFdmVudHMgKHdpdGggY2xlYW4gc2h1dGRvd24gdGVhcmRvd24pXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5hcHBseVJlc3BvbnNpdmVDYW1lcmEoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5mZWVkYmFja0hhbmRsZXIgPSAoZmI6IEZsb2F0aW5nRmVlZGJhY2spID0+IHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZmIpO1xuICAgIHRoaXMuc2ltLm9uKCdmbG9hdGluZ1RleHQnLCB0aGlzLmZlZWRiYWNrSGFuZGxlcik7XG5cbiAgICB0aGlzLnN0YXRlQ2hhbmdlSGFuZGxlciA9ICgpID0+IHRoaXMuc3luY1Zpc3VhbHMoKTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZUNoYW5nZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIHRoaXMuc2ltLm9mZignZmxvYXRpbmdUZXh0JywgdGhpcy5mZWVkYmFja0hhbmRsZXIpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlQ2hhbmdlSGFuZGxlcik7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNWaXN1YWxzKCk7XG4gICAgdGhpcy5nYW1lLmV2ZW50cy5lbWl0KCdzY2VuZS1yZWFkeScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVab25lTGFiZWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgYmdDb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgY29sb3I6ICcjZmRmNmU3JyxcbiAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogYmdDb2xvcixcbiAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDUgfSxcbiAgICB9KTtcbiAgICBsYWJlbC5zZXRPcmlnaW4oMC41KTtcbiAgICBsYWJlbC5zZXRBbHBoYSgwLjg2KTtcbiAgICBsYWJlbC5zZXREZXB0aCg1KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUGxvdFZpc3VhbChwbG90OiBQbG90U3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIocGxvdC54LCBwbG90LnkpO1xuICAgIGNvbnRhaW5lci5zZXREZXB0aCgxMCk7XG5cbiAgICBjb25zdCBoaWdobGlnaHRSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDgsIDY2LCAweGY1Y2I1YywgMCk7XG4gICAgaGlnaGxpZ2h0UmluZy5zZXRTdHJva2VTdHlsZSg0LCAweGY1Y2I1YywgMCk7XG4gICAgY29udGFpbmVyLmFkZChoaWdobGlnaHRSaW5nKTtcblxuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCAnY3JvcHNfc2hlZXQnLCAwKTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoMC41Mik7XG4gICAgY29udGFpbmVyLmFkZChzcHJpdGUpO1xuXG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29udGFpbmVyLmFkZChyaW5nKTtcblxuICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGQudGV4dCgwLCAtNTIsICcnLCB7XG4gICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjMjYxNjBhJyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyNmNmVhZDQnLFxuICAgICAgcGFkZGluZzogeyB4OiA3LCB5OiAzIH0sXG4gICAgfSk7XG4gICAgYmFkZ2Uuc2V0T3JpZ2luKDAuNSk7XG4gICAgYmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29udGFpbmVyLmFkZChiYWRnZSk7XG5cbiAgICAvLyBJbnRlcmFjdGl2ZSBoaXQgY2lyY2xlIHNpemVkIGdlbmVyb3VzbHkgZm9yIGRlc2t0b3AgJiBtb2JpbGUgdGh1bWJzXG4gICAgc3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBzcHJpdGUub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmRyYWdNb3ZlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgY3VycmVudFBsb3QgPSB0aGlzLnNpbS5zdGF0ZS5wbG90cy5maW5kKChwKSA9PiBwLmlkID09PSBwbG90LmlkKTtcbiAgICAgIGlmIChjdXJyZW50UGxvdD8ucmVhZHkpIHtcbiAgICAgICAgdGhpcy5zaW0uaGFydmVzdFBsb3QocGxvdC5pZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLm9uU2VsZWN0VGFyZ2V0KHsgdHlwZTogJ3Bsb3QnLCBpZDogcGxvdC5pZCB9KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMucGxvdFZpc3VhbHMuc2V0KHBsb3QuaWQsIHtcbiAgICAgIHBsb3RJZDogcGxvdC5pZCxcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHNwcml0ZSxcbiAgICAgIHJpbmcsXG4gICAgICBiYWRnZSxcbiAgICAgIGhpZ2hsaWdodFJpbmcsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUJ1aWxkaW5nKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAga2V5OiBzdHJpbmcsXG4gICAgc2NhbGU6IG51bWJlcixcbiAgICBjYXB0aW9uOiBzdHJpbmcsXG4gICAgb25DbGljazogKCkgPT4gdm9pZCxcbiAgKTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHtcbiAgICBjb25zdCBpbWcgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCBrZXkpO1xuICAgIGltZy5zZXRTY2FsZShzY2FsZSk7XG4gICAgaW1nLnNldERlcHRoKDE4KTtcbiAgICBpbWcuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZC50ZXh0KHgsIHkgKyA2NiwgY2FwdGlvbiwge1xuICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICBjb2xvcjogJyNmZmY4ZTgnLFxuICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzJiMWQxMicsXG4gICAgICBwYWRkaW5nOiB7IHg6IDksIHk6IDQgfSxcbiAgICB9KTtcbiAgICBsYWJlbC5zZXRPcmlnaW4oMC41KTtcbiAgICBsYWJlbC5zZXREZXB0aCgyMCk7XG5cbiAgICBpbWcub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmRyYWdNb3ZlZCkgcmV0dXJuO1xuICAgICAgb25DbGljaygpO1xuICAgIH0pO1xuXG4gICAgaW1nLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIGltZy5zZXRTY2FsZShzY2FsZSAqIDEuMDUpO1xuICAgIH0pO1xuICAgIGltZy5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIGltZy5zZXRTY2FsZShzY2FsZSk7XG4gICAgfSk7XG5cbiAgICByZXR1cm4gaW1nO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVJlc3BvbnNpdmVDYW1lcmEoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzPy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgdncgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICAvLyBDb3ZlciB2aWV3cG9ydCB3aXRoIHplcm8gYmxhY2sgYmFyczsgYWxsb3cgZ2VudGxlIHBhbiBvbiBwb3J0cmFpdCBwaG9uZXNcbiAgICBjb25zdCBjb3Zlclpvb20gPSBNYXRoLm1heCh2dyAvIE1BUF9XLCB2aCAvIE1BUF9IKTtcbiAgICBjb25zdCB6b29tID0gdncgPCB2aCA/IE1hdGgubWF4KGNvdmVyWm9vbSAqIDAuODUsIHZoIC8gTUFQX0gpIDogY292ZXJab29tO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIGNhbS5jZW50ZXJPbihNQVBfVyAqIDAuNSwgTUFQX0ggKiAwLjUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dChmYjogRmxvYXRpbmdGZWVkYmFjayk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkLnRleHQoZmIueCwgZmIueSwgZmIudGV4dCwge1xuICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIGNvbG9yOiBmYi5jb2xvcixcbiAgICAgIHN0cm9rZTogJyMyNDE0MDcnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgIH0pO1xuICAgIHR4dC5zZXRPcmlnaW4oMC41KTtcbiAgICB0eHQuc2V0RGVwdGgoNjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IGZiLnkgLSA1NCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE0NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICAvLyAxLiBVcGRhdGUgY3JvcCBwbG90c1xuICAgIGZvciAoY29uc3QgcGxvdCBvZiBzLnBsb3RzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnBsb3RWaXN1YWxzLmdldChwbG90LmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgdmlzLnJpbmcuY2xlYXIoKTtcblxuICAgICAgaWYgKCFwbG90LmNyb3ApIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRGcmFtZSgwKTtcbiAgICAgICAgdmlzLmJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB2aXMuaGlnaGxpZ2h0UmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGY2ZWFkNCwgMC40NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBpbmZvID0gQ1JPUFNbcGxvdC5jcm9wXTtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRGcmFtZShpbmZvLnNwcml0ZUZyYW1lKTtcblxuICAgICAgICBpZiAocGxvdC5yZWFkeSkge1xuICAgICAgICAgIHZpcy5iYWRnZS5zZXRUZXh0KGBIYXJ2ZXN0ICR7aW5mby5uYW1lLnNwbGl0KCcgJylbMV0gfHwgaW5mby5uYW1lfSFgKTtcbiAgICAgICAgICB2aXMuYmFkZ2Uuc2V0U3R5bGUoeyBiYWNrZ3JvdW5kQ29sb3I6ICcjZjVjYjVjJywgY29sb3I6ICcjMjQxNDA3JyB9KTtcbiAgICAgICAgICB2aXMuYmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICB2aXMuaGlnaGxpZ2h0UmluZy5zZXRTdHJva2VTdHlsZSg1LCAweGY1Y2I1YywgMC45NSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gRHJhdyBjcmlzcCBjaXJjdWxhciBwcm9ncmVzcyBhcmNcbiAgICAgICAgICB2aXMuaGlnaGxpZ2h0UmluZy5zZXRTdHJva2VTdHlsZSgyLCAweDJkOGE2MSwgMC41KTtcbiAgICAgICAgICB2aXMucmluZy5saW5lU3R5bGUoNiwgMHgyYjFkMTIsIDAuNjUpO1xuICAgICAgICAgIHZpcy5yaW5nLnN0cm9rZUNpcmNsZSgwLCA0OCwgMTYpO1xuICAgICAgICAgIHZpcy5yaW5nLmxpbmVTdHlsZSg1LCBwbG90LndhdGVyU3RyZXNzID8gMHg2MmI2ZjUgOiAweDUyZDY4YSwgMSk7XG4gICAgICAgICAgdmlzLnJpbmcuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdmlzLnJpbmcuYXJjKFxuICAgICAgICAgICAgMCxcbiAgICAgICAgICAgIDQ4LFxuICAgICAgICAgICAgMTYsXG4gICAgICAgICAgICBQaGFzZXIuTWF0aC5EZWdUb1JhZCgtOTApLFxuICAgICAgICAgICAgUGhhc2VyLk1hdGguRGVnVG9SYWQoLTkwICsgcGxvdC5wcm9ncmVzcyAqIDM2MCksXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICApO1xuICAgICAgICAgIHZpcy5yaW5nLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAgIGlmIChwbG90LndhdGVyU3RyZXNzKSB7XG4gICAgICAgICAgICB2aXMuYmFkZ2Uuc2V0VGV4dCgnRmxvb2RlZCcpO1xuICAgICAgICAgICAgdmlzLmJhZGdlLnNldFN0eWxlKHsgYmFja2dyb3VuZENvbG9yOiAnIzJiNjI4YycsIGNvbG9yOiAnI2ZmZmZmZicgfSk7XG4gICAgICAgICAgICB2aXMuYmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlzLmJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFR1dG9yaWFsIHB1bHNlIGhpZ2hsaWdodFxuICAgIGlmIChzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHMudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgIHRoaXMucHVsc2VSaW5nLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBpZiAocy50dXRvcmlhbFN0ZXAgPT09IDApIHtcbiAgICAgICAgdGhpcy5wdWxzZVJpbmcuc2V0UG9zaXRpb24ocy5wbG90c1s0XS54LCBzLnBsb3RzWzRdLnkpO1xuICAgICAgfSBlbHNlIGlmIChzLnR1dG9yaWFsU3RlcCA9PT0gMSkge1xuICAgICAgICB0aGlzLnB1bHNlUmluZy5zZXRQb3NpdGlvbihMQU5ETUFSS1MuZ3JhbmFyeS54LCBMQU5ETUFSS1MuZ3JhbmFyeS55KTtcbiAgICAgIH0gZWxzZSBpZiAocy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgICAgdGhpcy5wdWxzZVJpbmcuc2V0UG9zaXRpb24oTEFORE1BUktTLnBhc3MueCwgTEFORE1BUktTLnBhc3MueSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnB1bHNlUmluZy5zZXRQb3NpdGlvbihMQU5ETUFSS1MuYXJjaGl2ZS54LCBMQU5ETUFSS1MuYXJjaGl2ZS55KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wdWxzZVJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gMy4gUGFzcyBibG9ja2FnZSB2aXN1YWwgdGludFxuICAgIGlmIChzLnBhc3NCbG9ja2VkKSB7XG4gICAgICB0aGlzLnBhc3NTcHJpdGUuc2V0VGludCgweGQ5OWI2Nik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGFzc1Nwcml0ZS5jbGVhclRpbnQoKTtcbiAgICB9XG5cbiAgICAvLyA0LiBBcmNoaXZlIHRpZXIgZ2xvd1xuICAgIGlmIChzLmFyY2hpdmVUaWVyID49IDMpIHtcbiAgICAgIHRoaXMuYXJjaGl2ZVNwcml0ZS5zZXRUaW50KDB4ZmZmMWM5KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hcmNoaXZlU3ByaXRlLmNsZWFyVGludCgpO1xuICAgIH1cbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICAvLyBQdWxzZSB0dXRvcmlhbCByaW5nIGdlbnRseVxuICAgIGlmICh0aGlzLnB1bHNlUmluZy52aXNpYmxlKSB7XG4gICAgICBjb25zdCBwID0gMSArIE1hdGguc2luKF90aW1lICogMC4wMDYpICogMC4xMjtcbiAgICAgIHRoaXMucHVsc2VSaW5nLnNldFNjYWxlKHApO1xuICAgIH1cblxuICAgIC8vIFN5bmMgcGxvdCByaW5ncyBldmVyeSBmcmFtZSB3aGlsZSBncm93aW5nXG4gICAgdGhpcy5zeW5jVmlzdWFscygpO1xuXG4gICAgLy8gVXBkYXRlIGFuaW1hdGVkIGNhcmF2YW5zIGFsb25nIHRoZSBoaWdobGFuZCByb2FkIHNwbGluZVxuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgYyBvZiBzLmNhcmF2YW5zKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGMuaWQpO1xuICAgICAgbGV0IHNwID0gdGhpcy5jYXJhdmFuU3ByaXRlcy5nZXQoYy5pZCk7XG4gICAgICBpZiAoIXNwKSB7XG4gICAgICAgIHNwID0gdGhpcy5hZGQuc3ByaXRlKDAsIDAsICdjYXJhdmFuJyk7XG4gICAgICAgIHNwLnNldFNjYWxlKDAuMzIpO1xuICAgICAgICBzcC5zZXREZXB0aCgyMik7XG4gICAgICAgIHNwLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgICAgc3Aub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHJldHVybjtcbiAgICAgICAgICB0aGlzLm9uU2VsZWN0VGFyZ2V0KHsgdHlwZTogJ3Bhc3MnIH0pO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlcy5zZXQoYy5pZCwgc3ApO1xuICAgICAgfVxuICAgICAgY29uc3QgY2xhbXBlZFQgPSBQaGFzZXIuTWF0aC5DbGFtcChjLnQsIDAsIDEpO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnJvYWRDdXJ2ZS5nZXRQb2ludChjbGFtcGVkVCk7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbihfdGltZSAqIDAuMDEyICsgYy5pZCkgKiAzO1xuICAgICAgc3Auc2V0UG9zaXRpb24ocHQueCwgcHQueSAtIDE0ICsgYm9iKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3BdIG9mIHRoaXMuY2FyYXZhblNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE1vbnNvb24gcmFpbiBWRlhcbiAgICBjb25zdCBpc01vbnNvb24gPSBzLnNlYXNvbiA9PT0gJ2tpcmVtdCcgfHwgcy5hY3RpdmVFdmVudCA9PT0gJ21vbnNvb24nO1xuICAgIGNvbnN0IHRhcmdldEFscGhhID0gaXNNb25zb29uID8gMC4yNCA6IDA7XG4gICAgdGhpcy5tb25zb29uT3ZlcmxheS5hbHBoYSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLm1vbnNvb25PdmVybGF5LmFscGhhLCB0YXJnZXRBbHBoYSwgZHQgKiAzKTtcblxuICAgIHRoaXMucmFpbkdmeC5jbGVhcigpO1xuICAgIGlmICh0aGlzLm1vbnNvb25PdmVybGF5LmFscGhhID4gMC4wMykge1xuICAgICAgdGhpcy5yYWluR2Z4LmxpbmVTdHlsZSgyLCAweGM3ZTlmZiwgdGhpcy5tb25zb29uT3ZlcmxheS5hbHBoYSAqIDIuNCk7XG4gICAgICBmb3IgKGNvbnN0IGRyb3Agb2YgdGhpcy5yYWluRHJvcHMpIHtcbiAgICAgICAgZHJvcC54IC09IGRyb3Auc3BlZWQgKiAwLjIyICogZHQ7XG4gICAgICAgIGRyb3AueSArPSBkcm9wLnNwZWVkICogZHQ7XG4gICAgICAgIGlmIChkcm9wLnkgPiBNQVBfSCkge1xuICAgICAgICAgIGRyb3AueSA9IC0yMDtcbiAgICAgICAgICBkcm9wLnggPSBNYXRoLnJhbmRvbSgpICogKE1BUF9XICsgMjUwKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJhaW5HZngubGluZUJldHdlZW4oZHJvcC54LCBkcm9wLnksIGRyb3AueCAtIGRyb3AubGVuICogMC4yMiwgZHJvcC55ICsgZHJvcC5sZW4pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEp1YmlsZWUgZmVzdGl2ZSBnb2xkZW4gbGFudGVybiBzcGFya2xlc1xuICAgIHRoaXMuanViaWxlZUdmeC5jbGVhcigpO1xuICAgIGlmIChzLmFjdGl2ZUV2ZW50ID09PSAnanViaWxlZScpIHtcbiAgICAgIGlmICh0aGlzLmp1YmlsZWVQYXJ0aWNsZXMubGVuZ3RoIDwgMzYgJiYgTWF0aC5yYW5kb20oKSA8IDAuNDUpIHtcbiAgICAgICAgdGhpcy5qdWJpbGVlUGFydGljbGVzLnB1c2goe1xuICAgICAgICAgIHg6IExBTkRNQVJLUy5wYXNzLnggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0MjAsXG4gICAgICAgICAgeTogTEFORE1BUktTLnBhc3MueSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI2MCxcbiAgICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjYsXG4gICAgICAgICAgdnk6IC0zNSAtIE1hdGgucmFuZG9tKCkgKiA0NSxcbiAgICAgICAgICBsaWZlOiAxLjQgKyBNYXRoLnJhbmRvbSgpICogMC45LFxuICAgICAgICAgIGNvbG9yOiBNYXRoLnJhbmRvbSgpID4gMC40ID8gMHhmNWNiNWMgOiAweDUyZDY4YSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuanViaWxlZVBhcnRpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMuanViaWxlZVBhcnRpY2xlc1tpXTtcbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgcC5saWZlIC09IGR0O1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSB7XG4gICAgICAgIHRoaXMuanViaWxlZVBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmp1YmlsZWVHZnguZmlsbFN0eWxlKHAuY29sb3IsIE1hdGgubWluKDEsIHAubGlmZSkpO1xuICAgICAgICB0aGlzLmp1YmlsZWVHZnguZmlsbENpcmNsZShwLngsIHAueSwgNC41KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7XG4gIENvbmNlcHRXaXphcmQsXG4gIENyb3BUeXBlLFxuICBFbGV2YXRpb25ab25lLFxuICBHbG9zc2FyeUVudHJ5LFxuICBTZWFzb25JZCxcbiAgVG9sbExldmVsLFxuICBUdXRvcmlhbFN0ZXAsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBDcm9wSW5mbyB7XG4gIGlkOiBDcm9wVHlwZTtcbiAgbmFtZTogc3RyaW5nO1xuICBpZGVhbFpvbmU6IEVsZXZhdGlvblpvbmU7XG4gIHNlZWRDb3N0OiBudW1iZXI7XG4gIGdyb3dTZWNvbmRzOiBudW1iZXI7XG4gIGJhc2VQcmljZTogbnVtYmVyO1xuICBncmFuYXJ5VmFsdWU6IG51bWJlcjsgLy8gZm9vZCB1bml0cyBpZiBzdG9yZWQgaW4gZ3JhbmFyeVxuICBzcHJpdGVGcmFtZTogbnVtYmVyOyAvLyAxPWNvZmZlZSwgMj10ZWZmLCAzPWJhcmxleVxuICBzdW1tYXJ5OiBzdHJpbmc7XG4gIG1vbnNvb25Ob3RlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBDUk9QUzogUmVjb3JkPENyb3BUeXBlLCBDcm9wSW5mbz4gPSB7XG4gIGNvZmZlZToge1xuICAgIGlkOiAnY29mZmVlJyxcbiAgICBuYW1lOiAnSGlnaGxhbmQgQ29mZmVlJyxcbiAgICBpZGVhbFpvbmU6ICd2YWxsZXknLFxuICAgIHNlZWRDb3N0OiA4LFxuICAgIGdyb3dTZWNvbmRzOiAxOCxcbiAgICBiYXNlUHJpY2U6IDIyLFxuICAgIGdyYW5hcnlWYWx1ZTogMCxcbiAgICBzcHJpdGVGcmFtZTogMSxcbiAgICBzdW1tYXJ5OiAnSGlnaCB0cmFkZSB2YWx1ZSBpbiBhbW9sZSEgVGhyaXZlcyBvbiB3YXJtIExvd2VyIFZhbGxleSBzbG9wZXMuJyxcbiAgICBtb25zb29uTm90ZTogJ1NlbnNpdGl2ZSB0byBoZWF2eSBLaXJlbXQgZmxvb2RpbmcgaW4gbG93IHZhbGxleXMuJyxcbiAgfSxcbiAgdGVmZjoge1xuICAgIGlkOiAndGVmZicsXG4gICAgbmFtZTogJ0dvbGRlbiBUZWZmJyxcbiAgICBpZGVhbFpvbmU6ICd0ZXJyYWNlJyxcbiAgICBzZWVkQ29zdDogNSxcbiAgICBncm93U2Vjb25kczogMTQsXG4gICAgYmFzZVByaWNlOiAxMyxcbiAgICBncmFuYXJ5VmFsdWU6IDE4LFxuICAgIHNwcml0ZUZyYW1lOiAyLFxuICAgIHN1bW1hcnk6ICdOdXRyaXRpb3VzIGhpZ2hsYW5kIHN0YXBsZSBncmFpbi4gRmVlZHMgdGhlIEdyYW5hcnkgb3Igc2VsbHMgd2VsbC4nLFxuICAgIG1vbnNvb25Ob3RlOiAnR3Jvd3Mgc3RlYWRpbHkgb24gTWlkLVRlcnJhY2VzIHdpdGggZ29vZCBkcmFpbmFnZS4nLFxuICB9LFxuICBiYXJsZXk6IHtcbiAgICBpZDogJ2JhcmxleScsXG4gICAgbmFtZTogJ0hpZ2hsYW5kIEJhcmxleScsXG4gICAgaWRlYWxab25lOiAncGxhdGVhdScsXG4gICAgc2VlZENvc3Q6IDUsXG4gICAgZ3Jvd1NlY29uZHM6IDEzLFxuICAgIGJhc2VQcmljZTogMTEsXG4gICAgZ3JhbmFyeVZhbHVlOiAxNixcbiAgICBzcHJpdGVGcmFtZTogMyxcbiAgICBzdW1tYXJ5OiAnSGFyZHkgY29vbC1jbGltYXRlIGdyYWluLiBGbG91cmlzaGVzIG9uIHRoZSBIaWdoIFBsYXRlYXUgZXZlbiBpbiBzdG9ybXMuJyxcbiAgICBtb25zb29uTm90ZTogJ0xvdmVzIGNvb2wgS2lyZW10IG1vbnNvb24gbW9pc3R1cmUgKCsyNSUgYm9udXMhKS4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFpPTkVfSU5GTzogUmVjb3JkPFxuICBFbGV2YXRpb25ab25lLFxuICB7IG5hbWU6IHN0cmluZzsgYWx0aXR1ZGU6IHN0cmluZzsgaWRlYWxDcm9wOiBDcm9wVHlwZTsgY2xpbWF0ZTogc3RyaW5nIH1cbj4gPSB7XG4gIHZhbGxleToge1xuICAgIG5hbWU6ICdMb3dlciBWYWxsZXknLFxuICAgIGFsdGl0dWRlOiAnMSw2MDBtIFx1MjAxMyAxLDkwMG0nLFxuICAgIGlkZWFsQ3JvcDogJ2NvZmZlZScsXG4gICAgY2xpbWF0ZTogJ1dhcm0sIHJpdmVyLWZlZCBzbG9wZXMgaWRlYWwgZm9yIENvZmZlZS4nLFxuICB9LFxuICB0ZXJyYWNlOiB7XG4gICAgbmFtZTogJ01pZC1UZXJyYWNlJyxcbiAgICBhbHRpdHVkZTogJzEsOTAwbSBcdTIwMTMgMiw0MDBtJyxcbiAgICBpZGVhbENyb3A6ICd0ZWZmJyxcbiAgICBjbGltYXRlOiAnTWlsZCBzdW5saXQgc3RvbmUgdGVycmFjZXMgaWRlYWwgZm9yIEdvbGRlbiBUZWZmLicsXG4gIH0sXG4gIHBsYXRlYXU6IHtcbiAgICBuYW1lOiAnSGlnaCBQbGF0ZWF1JyxcbiAgICBhbHRpdHVkZTogJzIsNDAwbSBcdTIwMTMgMywwMDBtJyxcbiAgICBpZGVhbENyb3A6ICdiYXJsZXknLFxuICAgIGNsaW1hdGU6ICdDb29sLCBicmVlenkgdGFibGVsYW5kIGlkZWFsIGZvciBoYXJkeSBCYXJsZXkuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2Vhc29uSW5mbyB7XG4gIGlkOiBTZWFzb25JZDtcbiAgbmFtZTogc3RyaW5nO1xuICBzaG9ydE5hbWU6IHN0cmluZztcbiAgd2VhdGhlcjogc3RyaW5nO1xuICBjcm9wRWZmZWN0czogc3RyaW5nO1xuICBwcmljZU11bHRpcGxpZXI6IFJlY29yZDxDcm9wVHlwZSwgbnVtYmVyPjtcbn1cblxuZXhwb3J0IGNvbnN0IFNFQVNPTlM6IFNlYXNvbkluZm9bXSA9IFtcbiAge1xuICAgIGlkOiAnYmVnYScsXG4gICAgbmFtZTogJ0JlZ2EgKERyeSBIYXJ2ZXN0KScsXG4gICAgc2hvcnROYW1lOiAnQmVnYScsXG4gICAgd2VhdGhlcjogJ1dhcm0gZHJ5IHNraWVzICYgYnVzeSBjYXJhdmFuIHJvYWRzLicsXG4gICAgY3JvcEVmZmVjdHM6ICdOb3JtYWwgZ3Jvd3RoOyBzdGVhZHkgY2FyYXZhbiB0cmFmZmljLicsXG4gICAgcHJpY2VNdWx0aXBsaWVyOiB7IGNvZmZlZTogMS4wLCB0ZWZmOiAxLjAsIGJhcmxleTogMS4wIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JlbGcnLFxuICAgIG5hbWU6ICdCZWxnIChTcHJpbmcgUmFpbnMpJyxcbiAgICBzaG9ydE5hbWU6ICdCZWxnJyxcbiAgICB3ZWF0aGVyOiAnR2VudGxlIHNob3dlcnMgbm91cmlzaCB0ZXJyYWNlZCBzb2lsLicsXG4gICAgY3JvcEVmZmVjdHM6ICcrMTUlIGdyb3d0aCBzcGVlZCBhY3Jvc3MgYWxsIHRlcnJhY2VzLicsXG4gICAgcHJpY2VNdWx0aXBsaWVyOiB7IGNvZmZlZTogMS4xNSwgdGVmZjogMS4wLCBiYXJsZXk6IDAuOTUgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAna2lyZW10JyxcbiAgICBuYW1lOiAnS2lyZW10IChNb25zb29uKScsXG4gICAgc2hvcnROYW1lOiAnS2lyZW10JyxcbiAgICB3ZWF0aGVyOiAnSGVhdnkgaGlnaGxhbmQgcmFpbnMgJiBtaXN0LicsXG4gICAgY3JvcEVmZmVjdHM6ICdCYXJsZXkgdGhyaXZlcyAoKzI1JSk7IExvd2VyIFZhbGxleSBDb2ZmZWUgc2xvd3MgdW5sZXNzIEFyY2hpdmUgTHYuMy4nLFxuICAgIHByaWNlTXVsdGlwbGllcjogeyBjb2ZmZWU6IDEuMjUsIHRlZmY6IDEuMTUsIGJhcmxleTogMC45IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RzZWRheScsXG4gICAgbmFtZTogJ1RzZWRheSAoQmxvc3NvbSknLFxuICAgIHNob3J0TmFtZTogJ1RzZWRheScsXG4gICAgd2VhdGhlcjogJ0JyaWdodCBza2llcyAmIGxpdmVseSBNYXJrZXQgSnViaWxlZXMuJyxcbiAgICBjcm9wRWZmZWN0czogJ0hpZ2ggY2FyYXZhbiBkZW1hbmQgJiBNYXJrZXQgSnViaWxlZSBib251c2VzIScsXG4gICAgcHJpY2VNdWx0aXBsaWVyOiB7IGNvZmZlZTogMS4xLCB0ZWZmOiAxLjIsIGJhcmxleTogMS4xNSB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRPTExfQ09ORklHOiBSZWNvcmQ8XG4gIFRvbGxMZXZlbCxcbiAgeyBsYWJlbDogc3RyaW5nOyBmZWU6IG51bWJlcjsgY2FyYXZhbkludGVydmFsOiBudW1iZXI7IHN0YWJpbGl0eURlbHRhOiBudW1iZXI7IGRlc2M6IHN0cmluZyB9XG4+ID0ge1xuICBsb3c6IHtcbiAgICBsYWJlbDogJ0xvdyBUb2xsICg0IEFtb2xlKScsXG4gICAgZmVlOiA0LFxuICAgIGNhcmF2YW5JbnRlcnZhbDogMTAuNSxcbiAgICBzdGFiaWxpdHlEZWx0YTogMSxcbiAgICBkZXNjOiAnQXR0cmFjdHMgZnJlcXVlbnQgY2FyYXZhbnMgJiBib29zdHMgbWVyY2hhbnQgZ29vZHdpbGwuJyxcbiAgfSxcbiAgZmFpcjoge1xuICAgIGxhYmVsOiAnRmFpciBUb2xsICg4IEFtb2xlKScsXG4gICAgZmVlOiA4LFxuICAgIGNhcmF2YW5JbnRlcnZhbDogMTQsXG4gICAgc3RhYmlsaXR5RGVsdGE6IDAsXG4gICAgZGVzYzogJ0JhbGFuY2VkIHBhc3MgcmV2ZW51ZSBhbmQgc3RlYWR5IHRyYWRlIGZsb3cuJyxcbiAgfSxcbiAgaGlnaDoge1xuICAgIGxhYmVsOiAnSGlnaCBUb2xsICgxNCBBbW9sZSknLFxuICAgIGZlZTogMTQsXG4gICAgY2FyYXZhbkludGVydmFsOiAyMCxcbiAgICBzdGFiaWxpdHlEZWx0YTogLTIsXG4gICAgZGVzYzogJ0hpZ2ggZmVlIHBlciBjYXJhdmFuLCBidXQgZmV3ZXIgbWVyY2hhbnRzIGNob29zZSB0aGlzIHBhc3MuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBBUkNISVZFX1RJRVJTID0gW1xuICB7XG4gICAgdGllcjogMCxcbiAgICBuYW1lOiAnQ2FydmVkIFNhbmN0dWFyeSAoQmFzZSknLFxuICAgIGNvc3Q6IDAsXG4gICAgYmVuZWZpdDogJ1ByZXNlcnZlcyBiYXNpYyBwcm92aW5jaWFsIHJlY29yZHMuJyxcbiAgfSxcbiAge1xuICAgIHRpZXI6IDEsXG4gICAgbmFtZTogJ1dlYXRoZXIgU2NyaXB0b3JpdW0nLFxuICAgIGNvc3Q6IDM1LFxuICAgIGJlbmVmaXQ6ICdVbmxvY2tzIFNlYXNvbmFsIFdlYXRoZXIgJiBNb25zb29uIEZvcmVjYXN0IGluIHRoZSB0b3AgYmFyLicsXG4gIH0sXG4gIHtcbiAgICB0aWVyOiAyLFxuICAgIG5hbWU6ICdUcmFkZSBMZWRnZXIgVmF1bHQnLFxuICAgIGNvc3Q6IDY1LFxuICAgIGJlbmVmaXQ6ICdVbmxvY2tzIE1hcmtldCBQcmljZSBUcmVuZHMgJiByYWlzZXMgUHJvdmluY2UgU3RhYmlsaXR5ICgrMTIlKS4nLFxuICB9LFxuICB7XG4gICAgdGllcjogMyxcbiAgICBuYW1lOiAnUm95YWwgSGlnaGxhbmQgQWxtYW5hYycsXG4gICAgY29zdDogMTAwLFxuICAgIGJlbmVmaXQ6ICdDdXRzIG1vbnNvb24gY3JvcCBkYW1hZ2UgYnkgNTAlLCBleHBhbmRzIEdyYW5hcnkgKCs0MCksICYgKzI1MCBTY29yZSEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGluZGV4OiAwLFxuICAgIHRpdGxlOiAnV2VsY29tZSwgSGlnaGxhbmQgU3Rld2FyZCEnLFxuICAgIGJvZHk6ICdZb3VyIGhpZ2hsYW5kIHByb3ZpbmNlIHNwYW5zIHRocmVlIGVsZXZhdGlvbiB6b25lczogTG93ZXIgVmFsbGV5IChDb2ZmZWUpLCBNaWQtVGVycmFjZSAoVGVmZiksIGFuZCBIaWdoIFBsYXRlYXUgKEJhcmxleSkuIFRhcCBhbnkgc3RvbmUgdGVycmFjZSBwbG90IG9uIHRoZSBtYXAgdG8gcGxhbnQgYSBjcm9wIHRoYXQgbWF0Y2hlcyBpdHMgZWxldmF0aW9uIScsXG4gICAgYWN0aW9uSGludDogJ1RhcCBhIHRlcnJhY2UgcGxvdCBhbmQgcGxhbnQgYSBjcm9wIChvciBjbGljayBOZXh0KS4nLFxuICAgIGhpZ2hsaWdodFRhcmdldDogJ3Bsb3QnLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgdGl0bGU6ICdQcm90ZWN0IFlvdXIgR3JhbmFyeSBSZXNlcnZlJyxcbiAgICBib2R5OiAnRXZlcnkgc2Vhc29uLCB5b3VyIHNldHRsZW1lbnQgZWF0cyBncmFpbiBmcm9tIHRoZSBjaXJjdWxhciBHcmFuYXJ5IFN0b3JlaG91c2UuIEtlZXBpbmcgYXQgbGVhc3QgMzAlIGluIHJlc2VydmUgKHlvdXIgUmVzZXJ2ZSBSYXRpbykgcHJvdGVjdHMgZmFtaWxpZXMgZHVyaW5nIHN1ZGRlbiBtb25zb29ucyBvciB0cmFkZSBkZWxheXMuJyxcbiAgICBhY3Rpb25IaW50OiAnVGFwIHRoZSBHcmFuYXJ5IGJ1dHRvbiBvciBidWlsZGluZyB0byBpbnNwZWN0IHJlc2VydmVzLicsXG4gICAgaGlnaGxpZ2h0VGFyZ2V0OiAnZ3JhbmFyeScsXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMixcbiAgICB0aXRsZTogJ0Ftb2xlIEN1cnJlbmN5ICYgUGFzcyBUb2xscycsXG4gICAgYm9keTogJ0NhcmF2YW5zIGNyb3NzIHlvdXIgU3RvbmUtQXJjaCBQYXNzIGNhcnJ5aW5nIHJlY3Rhbmd1bGFyIHNhbHQgYmFycyBjYWxsZWQgYW1vbGVcdTIwMTRoaXN0b3JpY2FsIEV0aGlvcGlhbiBoaWdobGFuZCBjdXJyZW5jeS4gU2V0IGZhaXIgcGFzcyB0b2xscyBhbmQgc2VsbCBzdXJwbHVzIENvZmZlZSwgVGVmZiwgb3IgQmFybGV5IGZvciBhbW9sZSEnLFxuICAgIGFjdGlvbkhpbnQ6ICdUYXAgdGhlIFN0b25lLUFyY2ggUGFzcyBvciBUcmFkZSAmIFRvbGxzIHRvIHNldCB0b2xscy4nLFxuICAgIGhpZ2hsaWdodFRhcmdldDogJ3Bhc3MnLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDMsXG4gICAgdGl0bGU6ICdQcmVzZXJ2ZSB0aGUgTW9uYXN0aWMgQXJjaGl2ZScsXG4gICAgYm9keTogJ0ludmVzdCBhbW9sZSBhdCB0aGUgcmVkIFJvY2stSGV3biBBcmNoaXZlIG9uIHRoZSBIaWdoIFBsYXRlYXUgdG8gY29weSBtYW51c2NyaXB0cy4gSGlnaGVyIEFyY2hpdmUgdGllcnMgdW5sb2NrIHJlYWwgd2VhdGhlciBmb3JlY2FzdHMgYW5kIG1hcmtldCBwcmljZSB0cmVuZHMuIFRocml2ZSBhY3Jvc3MgMyBmdWxsIHllYXJzIHRvIHdpbiEnLFxuICAgIGFjdGlvbkhpbnQ6ICdZb3UgYXJlIHJlYWR5ISBDbGljayBGaW5pc2ggdG8gc3Rld2FyZCBmcmVlbHkuJyxcbiAgICBoaWdobGlnaHRUYXJnZXQ6ICdhcmNoaXZlJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX1dJWkFSRFM6IFJlY29yZDxzdHJpbmcsIENvbmNlcHRXaXphcmQ+ID0ge1xuICBmaXJzdF9jYXJhdmFuOiB7XG4gICAgaWQ6ICdmaXJzdF9jYXJhdmFuJyxcbiAgICBleWVicm93OiAnTmV3IFN5c3RlbTogSGlnaGxhbmQgVHJhZGUnLFxuICAgIHRpdGxlOiAnRmlyc3QgQ2FyYXZhbiBhdCB0aGUgU3RvbmUtQXJjaCBQYXNzIScsXG4gICAgYm9keTogJ0EgaGlnaGxhbmQgbWVyY2hhbnQgY2FyYXZhbiBoYXMgY3Jvc3NlZCB5b3VyIFN0b25lLUFyY2ggUGFzcyBhbmQgcGFpZCBhIHRvbGwgaW4gYW1vbGUgKHNhbHQgYmFycykuIFlvdSBjYW4gYWRqdXN0IHlvdXIgcGFzcyB0b2xsIHJhdGUgYW55dGltZVx1MjAxNGxvd2VyIHRvbGxzIGJyaW5nIG1vcmUgY2FyYXZhbnMsIHdoaWxlIGhpZ2ggdG9sbHMgZWFybiBtb3JlIHBlciB0cmlwIGJ1dCBkaXNjb3VyYWdlIHRyYWZmaWMuJyxcbiAgICB2b2NhYlRlcm06ICdBbW9sZSAoU2FsdC1CYXIgQ3VycmVuY3kpJyxcbiAgICB2b2NhYkRlZjogJ1N0YW5kYXJkaXplZCBiYXJzIG9mIHJvY2sgc2FsdCBtaW5lZCBpbiB0aGUgRGFuYWtpbCBsb3dsYW5kcyBhbmQgdXNlZCBhY3Jvc3MgdGhlIEV0aGlvcGlhbiBoaWdobGFuZHMgYXMgcmVsaWFibGUgbW9uZXkgZm9yIGNlbnR1cmllcy4nLFxuICAgIHJlYWxXb3JsZFRpcDogJ1JlYWwtd29ybGQgZWNvbm9taWNzOiBUb2xscyBhbmQgdGF4ZXMgYmFsYW5jZSByZXZlbnVlIHBlciBjdXN0b21lciBhZ2FpbnN0IGhvdyBtYW55IGN1c3RvbWVycyBjaG9vc2UgdG8gdmlzaXQhJyxcbiAgfSxcbiAgZmlyc3RfbW9uc29vbjoge1xuICAgIGlkOiAnZmlyc3RfbW9uc29vbicsXG4gICAgZXllYnJvdzogJ1dlYXRoZXIgU2hpZnQ6IEtpcmVtdCBNb25zb29uJyxcbiAgICB0aXRsZTogJ1RoZSBIaWdobGFuZCBNb25zb29uIEhhcyBBcnJpdmVkIScsXG4gICAgYm9keTogJ0tpcmVtdCBicmluZ3MgaGVhdnkgcmFpbnMgYW5kIGNvb2wgbWlzdC4gSGlnaCBQbGF0ZWF1IEJhcmxleSBsb3ZlcyB0aGUgZXh0cmEgbW9pc3R1cmUgKCsyNSUgeWllbGQpLCB3aGlsZSBMb3dlciBWYWxsZXkgQ29mZmVlIGNhbiBzbG93IGRvd24gaW4gd2F0ZXJsb2dnZWQgc29pbC4gTWFrZSBzdXJlIHlvdXIgR3JhbmFyeSBoYXMgZW5vdWdoIGdyYWluIHN0b3JlZCEnLFxuICAgIHZvY2FiVGVybTogJ0VsZXZhdGlvbiBNaWNyb2NsaW1hdGUnLFxuICAgIHZvY2FiRGVmOiAnQSBsb2NhbCB3ZWF0aGVyIHpvbmUgc2hhcGVkIGJ5IGFsdGl0dWRlLiBJbiBtb3VudGFpbnMsIHZhbGxleXMgc3RheSB3YXJtIHdoaWxlIGhpZ2ggcGxhdGVhdXMgc3RheSBjb29sLCBsZXR0aW5nIGZhcm1lcnMgZ3JvdyBkaWZmZXJlbnQgY3JvcHMganVzdCBtaWxlcyBhcGFydC4nLFxuICAgIHJlYWxXb3JsZFRpcDogJ1JlYWwtd29ybGQgZmFybWluZzogRGl2ZXJzaWZ5aW5nIGNyb3BzIGFjcm9zcyBlbGV2YXRpb25zIHJlZHVjZXMgdGhlIHJpc2sgb2YgbG9zaW5nIGFuIGVudGlyZSBoYXJ2ZXN0IHRvIG9uZSBzdG9ybS4nLFxuICB9LFxuICBmaXJzdF9hcmNoaXZlOiB7XG4gICAgaWQ6ICdmaXJzdF9hcmNoaXZlJyxcbiAgICBleWVicm93OiAnS25vd2xlZGdlIFVubG9ja2VkJyxcbiAgICB0aXRsZTogJ01vbmFzdGljIEFyY2hpdmUgUHJlc2VydmVkIScsXG4gICAgYm9keTogJ1NjcmliZXMgYXQgeW91ciByb2NrLWhld24gYXJjaGl2ZSBoYXZlIHByZXNlcnZlZCBhZ3JpY3VsdHVyYWwgYWxtYW5hY3MgYW5kIHRyYWRlIHJlY29yZHMuIFlvdSBjYW4gbm93IHNlZSB1cGNvbWluZyBzZWFzb25hbCBmb3JlY2FzdHMgYW5kIHBsYW4gcGxhbnRpbmcgYmVmb3JlIHdlYXRoZXIgb3IgbWFya2V0IHByaWNlcyBzaGlmdCEnLFxuICAgIHZvY2FiVGVybTogJ01vbmFzdGljIEFyY2hpdmUnLFxuICAgIHZvY2FiRGVmOiAnU3RvbmUtY2FydmVkIGhpZ2hsYW5kIHNhbmN0dWFyaWVzIHdoZXJlIHNjaG9sYXJzIGNhcmVmdWxseSBjb3BpZWQgbWFudXNjcmlwdHMgb24gaGlzdG9yeSwgYXN0cm9ub215LCBjYWxlbmRhcnMsIGFuZCBmYXJtaW5nIHdpc2RvbS4nLFxuICAgIHJlYWxXb3JsZFRpcDogJ1JlYWwtd29ybGQgcGxhbm5pbmc6IEtlZXBpbmcgb3JnYW5pemVkIHJlY29yZHMgYW5kIGZvcmVjYXN0cyBoZWxwcyBjb21tdW5pdGllcyBwcmVwYXJlIGJlZm9yZSBlbWVyZ2VuY2llcyBoYXBwZW4uJyxcbiAgfSxcbiAgZmlyc3RfanViaWxlZToge1xuICAgIGlkOiAnZmlyc3RfanViaWxlZScsXG4gICAgZXllYnJvdzogJ1NwZWNpYWwgRXZlbnQ6IENlbGVicmF0aW9uJyxcbiAgICB0aXRsZTogJ01hcmtldCBKdWJpbGVlIGluIHRoZSBIaWdobGFuZHMhJyxcbiAgICBib2R5OiAnTXVzaWMgYW5kIGJhbm5lcnMgZmlsbCB0aGUgbW91bnRhaW4gcGFzcyEgTWVyY2hhbnRzIGZyb20gZGlzdGFudCBwbGF0ZWF1cyBhcmUgY2VsZWJyYXRpbmcgYW5kIHBheWluZyArNTAlIG1vcmUgYW1vbGUgZm9yIGFsbCBDb2ZmZWUsIFRlZmYsIGFuZCBCYXJsZXkuIE9wZW4gVHJhZGUgJiBUb2xscyB0byBzZWxsIHlvdXIgc3VycGx1cyEnLFxuICAgIHZvY2FiVGVybTogJ01hcmtldCBKdWJpbGVlJyxcbiAgICB2b2NhYkRlZjogJ0Egc2Vhc29uYWwgZmVzdGl2YWwgYW5kIHRyYWRlIGZhaXIgd2hlcmUgaGlnaCBidXllciBkZW1hbmQgdGVtcG9yYXJpbHkgcmFpc2VzIG1hcmtldCBwcmljZXMgZm9yIGxvY2FsIGZhcm1lcnMgYW5kIGFydGlzYW5zLicsXG4gICAgcmVhbFdvcmxkVGlwOiAnUmVhbC13b3JsZCBidWRnZXRpbmc6IFNhdmluZyBzdXJwbHVzIGdvb2RzIHVudGlsIHBlYWsgZGVtYW5kIGxldHMgYSBidXNpbmVzcyBlYXJuIG1vcmUgd2l0aG91dCB3b3JraW5nIGV4dHJhIGhvdXJzLicsXG4gIH0sXG4gIGZpcnN0X3Nob3J0YWdlOiB7XG4gICAgaWQ6ICdmaXJzdF9zaG9ydGFnZScsXG4gICAgZXllYnJvdzogJ0VtZXJnZW5jeSBXb3JrZmxvdycsXG4gICAgdGl0bGU6ICdMb3cgR3JhbmFyeSBSZXNlcnZlIEFsZXJ0IScsXG4gICAgYm9keTogJ1lvdXIgR3JhbmFyeSBoYXMgZmFsbGVuIGJlbG93IHRoZSAzMCUgc2FmZSBSZXNlcnZlIFJhdGlvISBPcGVuIHRoZSBHcmFuYXJ5IFBsYW5uZXIgcmlnaHQgYXdheSB0byBzdG9yZSBoYXJ2ZXN0ZWQgVGVmZi9CYXJsZXksIGRpc3RyaWJ1dGUgZW1lcmdlbmN5IHJhdGlvbnMsIG9yIGJ1eSByZWxpZWYgZ3JhaW4gd2l0aCBhbW9sZS4nLFxuICAgIHZvY2FiVGVybTogJ1Jlc2VydmUgUmF0aW8nLFxuICAgIHZvY2FiRGVmOiAnVGhlIHBlcmNlbnRhZ2Ugb2YgeW91ciBzdG9yYWdlIGtlcHQgc2V0IGFzaWRlIGFzIGEgc2FmZXR5IGN1c2hpb24gZm9yIGVtZXJnZW5jaWVzIGluc3RlYWQgb2YgYmVpbmcgc3BlbnQgb3Igc29sZCByaWdodCBhd2F5LicsXG4gICAgcmVhbFdvcmxkVGlwOiAnUmVhbC13b3JsZCBmaW5hbmNlOiBGYW1pbGllcywgY2l0aWVzLCBhbmQgYmFua3MgYWxsIGtlZXAgZW1lcmdlbmN5IHJlc2VydmVzIHNvIG9uZSB0b3VnaCBzZWFzb24gZG9lcyBub3QgY2F1c2UgYSBjcmlzaXMuJyxcbiAgfSxcbiAgZmlyc3RfZGlzcnVwdGlvbjoge1xuICAgIGlkOiAnZmlyc3RfZGlzcnVwdGlvbicsXG4gICAgZXllYnJvdzogJ0xvZ2lzdGljcyBEaXNydXB0aW9uJyxcbiAgICB0aXRsZTogJ0hpZ2hsYW5kIFBhc3MgUm9ja3NsaWRlIScsXG4gICAgYm9keTogJ0xvb3NlIHNhbmRzdG9uZSBoYXMgcGFydGlhbGx5IGJsb2NrZWQgdGhlIGNhcmF2YW4gcGFzcywgc2xvd2luZyB0cmFkZSBhbmQgdG9sbCBpbmNvbWUuIFlvdSBjYW4gc3BlbmQgMTUgYW1vbGUgYXQgdGhlIFN0b25lLUFyY2ggUGFzcyAob3IgVHJhZGUgJiBUb2xscykgdG8gY2xlYXIgdGhlIHRyYWlsIGltbWVkaWF0ZWx5LCBvciB3YWl0IGZvciBjcmV3cyB0byBjbGVhciBpdC4nLFxuICAgIHZvY2FiVGVybTogJ1N1cHBseSBDaGFpbiBCb3R0bGVuZWNrJyxcbiAgICB2b2NhYkRlZjogJ0Egc2luZ2xlIG5hcnJvdyBwb2ludFx1MjAxNGxpa2UgYSBtb3VudGFpbiBwYXNzIG9yIGJyaWRnZVx1MjAxNHdoZXJlIGEgYmxvY2thZ2Ugc2xvd3MgZG93biBkZWxpdmVyaWVzIGZvciBhbiBlbnRpcmUgcmVnaW9uLicsXG4gICAgcmVhbFdvcmxkVGlwOiAnUmVhbC13b3JsZCBsb2dpc3RpY3M6IEludmVzdGluZyBhIHNtYWxsIGFtb3VudCBpbiBpbmZyYXN0cnVjdHVyZSByZXBhaXJzIHF1aWNrbHkgcGF5cyBiYWNrIHRocm91Z2ggcmVzdG9yZWQgdHJhZGUuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgdGVybTogJ0Ftb2xlIChTYWx0LUJhciBDdXJyZW5jeSknLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0N1dCByZWN0YW5ndWxhciBiYXJzIG9mIHJvY2sgc2FsdCB1c2VkIGFzIGV2ZXJ5ZGF5IGN1cnJlbmN5IGluIHRoZSBFdGhpb3BpYW4gaGlnaGxhbmRzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ0xpa2UgbW9kZXJuIGNvaW5zIG9yIGRpZ2l0YWwgY3VycmVuY3ksIGFtb2xlIHdvcmtlZCBiZWNhdXNlIGV2ZXJ5b25lIGFncmVlZCBvbiBpdHMgdmFsdWUgYW5kIGNvdWxkIGVhc2lseSBjYXJyeSBpdC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1RlcnJhY2UgRmFybWluZycsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnQ2FydmluZyBmbGF0LCBzdG9uZS13YWxsZWQgc3RlcHMgaW50byBzdGVlcCBtb3VudGFpbnNpZGVzIHNvIHJhaW53YXRlciBzb2FrcyBpbiBpbnN0ZWFkIG9mIHdhc2hpbmcgc29pbCBhd2F5LicsXG4gICAgcmVhbFdvcmxkTGluazogJ1VzZWQgYWNyb3NzIHRoZSBFdGhpb3BpYW4gaGlnaGxhbmRzLCBBbmRlcywgYW5kIEFzaWEgdG8gcHJldmVudCBlcm9zaW9uIGFuZCBmYXJtIHN0ZWVwIGhpbGxzIHN1c3RhaW5hYmx5LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVGVmZicsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnQSB0aW55LCBudXRyaWVudC1yaWNoIGFuY2llbnQgZ3JhaW4gbmF0aXZlIHRvIHRoZSBFdGhpb3BpYW4gaGlnaGxhbmRzLCB1c2VkIHRvIG1ha2UgaW5qZXJhIGZsYXRicmVhZC4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdUZWZmIHRocml2ZXMgaW4gbWlkLWVsZXZhdGlvbiBjbGltYXRlcyBhbmQgc3RvcmVzIHdlbGwgaW4gZ3JhbmFyaWVzIGZvciBtb250aHMgd2l0aG91dCBzcG9pbGluZy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0VsZXZhdGlvbiBNaWNyb2NsaW1hdGUnLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0hvdyBoZWlnaHQgYWJvdmUgc2VhIGxldmVsIGNoYW5nZXMgdGVtcGVyYXR1cmUgYW5kIHJhaW5mYWxsXHUyMDE0d2FybSB2YWxsZXlzIGdyb3cgQ29mZmVlIHdoaWxlIGNvb2wgaGlnaCBwbGF0ZWF1cyBncm93IEJhcmxleS4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdHZW9ncmFwaGVycyBzdHVkeSBlbGV2YXRpb24gem9uZXMgdG8gdW5kZXJzdGFuZCB3aHkgbW91bnRhaW4gcmVnaW9ucyBoYXZlIGRpdmVyc2UgZWNvc3lzdGVtcyBhbmQgZmFybXMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdNb25hc3RpYyBBcmNoaXZlJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdSb2NrLWhld24gaGlnaGxhbmQgc2FuY3R1YXJpZXMgdGhhdCBwcmVzZXJ2ZWQgcGFyY2htZW50IG1hbnVzY3JpcHRzLCBjYWxlbmRhcnMsIGFuZCByZWdpb25hbCBoaXN0b3J5LicsXG4gICAgcmVhbFdvcmxkTGluazogJ1NpbWlsYXIgdG8gbW9kZXJuIGxpYnJhcmllcyBhbmQgd2VhdGhlciBidXJlYXVzLCBwcmVzZXJ2aW5nIGRhdGEgaGVscHMgZnV0dXJlIGdlbmVyYXRpb25zIG1ha2Ugc21hcnRlciBjaG9pY2VzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUmVzZXJ2ZSBSYXRpbycsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnVGhlIHNoYXJlIG9mIGdyYWluIG9yIHNhdmluZ3Mga2VwdCBzYWZlbHkgaW4gc3RvcmFnZSAodGFyZ2V0OiAzMCUrKSB0byBoYW5kbGUgdW5leHBlY3RlZCBzaG9ydGFnZXMuJyxcbiAgICByZWFsV29ybGRMaW5rOiAnQSBjb3JlIHByYWN0aWNhbCBsaWZlIHNraWxsIGZvciBob3VzZWhvbGQgZW1lcmdlbmN5IGZ1bmRzLCBmb29kIGJhbmtzLCBhbmQgY29tbXVuaXR5IHJlc2lsaWVuY2UuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdIaWdobGFuZCBQYXNzIFRvbGwnLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0Egc21hbGwgZmVlIHBhaWQgYnkgcGFzc2luZyBjYXJhdmFucyB0byBtYWludGFpbiBzYWZlIG1vdW50YWluIHJvYWRzIGFuZCBzdG9uZS1hcmNoIGNoZWNrcG9pbnRzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1NpbWlsYXIgdG8gaGlnaHdheSBvciBicmlkZ2UgdG9sbHMgdGhhdCBmdW5kIHJvYWQgdXBrZWVwXHUyMDE0c2V0IHRvbyBoaWdoLCB0cmF2ZWxlcnMgbG9vayBmb3IgYW5vdGhlciByb3V0ZSEnLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0tpcmVtdCBNb25zb29uJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdUaGUgbWFqb3Igc3VtbWVyIHJhaW55IHNlYXNvbiBpbiB0aGUgRXRoaW9waWFuIGhpZ2hsYW5kcyB0aGF0IGZpbGxzIHJpdmVycyBhbmQgbm91cmlzaGVzIGhpZ2gtZWxldmF0aW9uIGdyYWlucy4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdVbmRlcnN0YW5kaW5nIHNlYXNvbmFsIHdlYXRoZXIgY3ljbGVzIGhlbHBzIGZhcm1lcnMgZGVjaWRlIHdoYXQgdG8gcGxhbnQgYW5kIHdoZW4gdG8gaGFydmVzdC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1Byb3ZpbmNpYWwgTGVkZ2VyJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdBbiBvcmdhbml6ZWQgd3JpdHRlbiByZWNvcmQgb2YgZXZlcnkgYW1vbGUgZWFybmVkIChpbmNvbWUpIGFuZCBzcGVudCAoZXhwZW5zZXMpIHRvIHRyYWNrIG5ldCBiYWxhbmNlLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1RoZSBmb3VuZGF0aW9uIG9mIHBlcnNvbmFsIGJ1ZGdldGluZyBhbmQgYWNjb3VudGluZ1x1MjAxNGtub3dpbmcgd2hlcmUgbW9uZXkgY29tZXMgZnJvbSBhbmQgd2hlcmUgaXQgZ29lcy4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgZGVsZXRlU3RhdGUsXG4gIGxvYWRTdGF0ZSxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbiAgc2F2ZVN0YXRlLFxufSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7XG4gIEFSQ0hJVkVfVElFUlMsXG4gIENPTkNFUFRfV0laQVJEUyxcbiAgQ1JPUFMsXG4gIFNFQVNPTlMsXG4gIFRPTExfQ09ORklHLFxuICBUVVRPUklBTF9TVEVQUyxcbn0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVFdmVudFR5cGUsXG4gIENhcmF2YW5TdGF0ZSxcbiAgQ29uY2VwdFdpemFyZCxcbiAgQ3JvcFR5cGUsXG4gIEVsZXZhdGlvblpvbmUsXG4gIExlZGdlckVudHJ5LFxuICBQbG90U3RhdGUsXG4gIFNhdmVTbmFwc2hvdCxcbiAgU2Vhc29uSWQsXG4gIFNpbXVsYXRpb25TdGF0ZSxcbiAgVG9sbExldmVsLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRmxvYXRpbmdGZWVkYmFjayB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB0ZXh0OiBzdHJpbmc7XG4gIGNvbG9yOiBzdHJpbmc7XG59XG5cbmNvbnN0IFNBVkVfS0VZID0gJ2Ftb2xlX2hpZ2hsYW5kc19zYXZlX3YxJztcbmNvbnN0IEhJR0hfU0NPUkVfS0VZID0gJ2Ftb2xlX2hpZ2hsYW5kc19oaWdoX3Njb3JlJztcblxuY29uc3QgSU5JVElBTF9QTE9UUzogQXJyYXk8eyBpZDogbnVtYmVyOyBuYW1lOiBzdHJpbmc7IHpvbmU6IEVsZXZhdGlvblpvbmU7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+ID0gW1xuICAvLyBMb3dlciBWYWxsZXkgKFdhcm0sIHJpdmVyLWZlZCwgaWRlYWwgZm9yIENvZmZlZSlcbiAgeyBpZDogMCwgbmFtZTogJ1JpdmVyYmVuZCBTbG9wZScsIHpvbmU6ICd2YWxsZXknLCB4OiAyNTUsIHk6IDczNSB9LFxuICB7IGlkOiAxLCBuYW1lOiAnRW1lcmFsZCBNZWFkb3cnLCB6b25lOiAndmFsbGV5JywgeDogNDQ1LCB5OiA4NDUgfSxcbiAgeyBpZDogMiwgbmFtZTogJ1dlc3QgQ3JlZWsgVGVycmFjZScsIHpvbmU6ICd2YWxsZXknLCB4OiAzNTAsIHk6IDQ2NSB9LFxuICAvLyBNaWQtVGVycmFjZSAoU3VubGl0IHN0b25lIHRlcnJhY2VzLCBpZGVhbCBmb3IgVGVmZilcbiAgeyBpZDogMywgbmFtZTogJ1VwcGVyIFN0ZXAgVGVycmFjZScsIHpvbmU6ICd0ZXJyYWNlJywgeDogODQwLCB5OiAyOTUgfSxcbiAgeyBpZDogNCwgbmFtZTogJ0hlYXJ0bGFuZCBUZXJyYWNlJywgem9uZTogJ3RlcnJhY2UnLCB4OiA5ODUsIHk6IDQ1NSB9LFxuICB7IGlkOiA1LCBuYW1lOiAnU291dGggUmlkZ2UgVGVycmFjZScsIHpvbmU6ICd0ZXJyYWNlJywgeDogMTE0MCwgeTogNzc1IH0sXG4gIC8vIEhpZ2ggUGxhdGVhdSAoQ29vbCBzYW5kc3RvbmUgbWVzYSwgaWRlYWwgZm9yIEJhcmxleSlcbiAgeyBpZDogNiwgbmFtZTogJ05vcnRoIE1lc2EgRmllbGQnLCB6b25lOiAncGxhdGVhdScsIHg6IDEzNTUsIHk6IDE4NSB9LFxuICB7IGlkOiA3LCBuYW1lOiAnRWFzdCBIaWdobGFuZCBSaWRnZScsIHpvbmU6ICdwbGF0ZWF1JywgeDogMTc1NSwgeTogMzY1IH0sXG4gIHsgaWQ6IDgsIG5hbWU6ICdTdW5zdG9uZSBUYWJsZWxhbmQnLCB6b25lOiAncGxhdGVhdScsIHg6IDE4MTUsIHk6IDY2NSB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IExBTkRNQVJLUyA9IHtcbiAgZ3JhbmFyeTogeyB4OiA2MDUsIHk6IDU3NSwgbGFiZWw6ICdHcmFuYXJ5IFN0b3JlaG91c2UnIH0sXG4gIHBhc3M6IHsgeDogMTQ3NSwgeTogNDg1LCBsYWJlbDogJ1N0b25lLUFyY2ggUGFzcycgfSxcbiAgYXJjaGl2ZTogeyB4OiAxNjI1LCB5OiAxNzUsIGxhYmVsOiAnUm9jay1IZXduIEFyY2hpdmUnIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQ0FSQVZBTl9OQU1FUyA9IFtcbiAgJ0FmYXIgU2FsdCBUcmFpbicsXG4gICdMYXN0YSBIaWdobGFuZCBNZXJjaGFudHMnLFxuICAnVGFuYSBTcGljZSBDYXJhdmFuJyxcbiAgJ1Nob2EgV2VhdmVyIEd1aWxkJyxcbiAgJ1NpbWllbiBHcmFpbiBUcmFkZXJzJyxcbl07XG5cbmV4cG9ydCBjbGFzcyBIaWdobGFuZFNpbSBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzdGF0ZTogU2ltdWxhdGlvblN0YXRlO1xuICBwdWJsaWMgaGlnaFNjb3JlID0gMDtcbiAgcHVibGljIGhhc1NhdmVkUnVuID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBuZXh0Q2FyYXZhbklkID0gMTtcbiAgcHJpdmF0ZSBuZXh0TGVkZ2VySWQgPSAxO1xuICBwcml2YXRlIGNhcmF2YW5TcGF3blRpbWVyID0gNC41O1xuICBwcml2YXRlIGNvbnN1bXB0aW9uVGltZXIgPSAwO1xuICBwcml2YXRlIHJuZ1N0YXRlID0gMTM4OTtcbiAgcHJpdmF0ZSB1bnN1YkF1dG9TYXZlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtb2RhbFBhdXNlRGVwdGggPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlRnJlc2hTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVGcmVzaFN0YXRlKCk6IFNpbXVsYXRpb25TdGF0ZSB7XG4gICAgY29uc3QgcGxvdHM6IFBsb3RTdGF0ZVtdID0gSU5JVElBTF9QTE9UUy5tYXAoKHApID0+ICh7XG4gICAgICAuLi5wLFxuICAgICAgY3JvcDogbnVsbCxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgcmVhZHk6IGZhbHNlLFxuICAgICAgd2F0ZXJTdHJlc3M6IGZhbHNlLFxuICAgIH0pKTtcblxuICAgIC8vIFByZS1wbGFudCB0d28gc3RhcnRlciBjcm9wcyBzbyB0aGUgcGxhdGVhdSBsb29rcyBhbGl2ZSBhbmQgcGxheWVycyBjYW4gaGFydmVzdCBzb29uIVxuICAgIHBsb3RzWzNdLmNyb3AgPSAndGVmZic7XG4gICAgcGxvdHNbM10ucHJvZ3Jlc3MgPSAwLjU1O1xuICAgIHBsb3RzWzBdLmNyb3AgPSAnY29mZmVlJztcbiAgICBwbG90c1swXS5wcm9ncmVzcyA9IDAuMzU7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgcGF1c2VkOiBmYWxzZSxcbiAgICAgIHNwZWVkTXVsdGlwbGllcjogMSxcbiAgICAgIHllYXI6IDEsXG4gICAgICBtYXhZZWFyczogMyxcbiAgICAgIHNlYXNvbkluZGV4OiAwLFxuICAgICAgc2Vhc29uOiAnYmVnYScsXG4gICAgICBzZWFzb25UaW1lcjogMCxcbiAgICAgIHNlYXNvbkR1cmF0aW9uOiAzMCxcblxuICAgICAgYW1vbGU6IDY1LFxuICAgICAgZ3JhbmFyeTogODgsXG4gICAgICBncmFuYXJ5Q2FwYWNpdHk6IDEyMCxcbiAgICAgIHJlc2VydmVSYXRpb1RhcmdldDogMC4zLFxuICAgICAgc3RhYmlsaXR5OiA4NCxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgYXJjaGl2ZVRpZXI6IDAsXG4gICAgICB0b2xsTGV2ZWw6ICdmYWlyJyxcbiAgICAgIHN0YXJ2YXRpb25UaWNrczogMCxcblxuICAgICAgc3RvY2twaWxlOiB7IGNvZmZlZTogMSwgdGVmZjogMSwgYmFybGV5OiAwIH0sXG4gICAgICBwbG90cyxcbiAgICAgIGNhcmF2YW5zOiBbXSxcbiAgICAgIGxlZGdlcjogW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6IDAsXG4gICAgICAgICAgeWVhcjogMSxcbiAgICAgICAgICBzZWFzb246ICdiZWdhJyxcbiAgICAgICAgICBsYWJlbDogJ1Byb3ZpbmNpYWwgQ2hhcnRlciBUcmVhc3VyeScsXG4gICAgICAgICAgYW1vdW50OiA2NSxcbiAgICAgICAgICBjYXRlZ29yeTogJ3RyYWRlJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgICB0b3RhbEluY29tZTogNjUsXG4gICAgICB0b3RhbEV4cGVuc2U6IDAsXG5cbiAgICAgIGFjdGl2ZUV2ZW50OiAnbm9uZScsXG4gICAgICBldmVudFRpbWVyOiAwLFxuICAgICAgZXZlbnRMYWJlbDogJycsXG4gICAgICBwYXNzQmxvY2tlZDogZmFsc2UsXG5cbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0cnVlLFxuICAgICAgdHV0b3JpYWxTdGVwOiAwLFxuICAgICAgc2VlbkNvbmNlcHRzOiBbXSxcbiAgICAgIGhhcnZlc3RDb3VudDogMCxcbiAgICAgIGNhcmF2YW5zUGFzc2VkOiAwLFxuICAgICAgdG90YWxUb2xsc0NvbGxlY3RlZDogMCxcbiAgICB9O1xuICB9XG5cbiAgYXN5bmMgaW5pdFN0b3JhZ2UoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5oaWdoU2NvcmUgPSBhd2FpdCBsb2FkU3RhdGU8bnVtYmVyPihISUdIX1NDT1JFX0tFWSwgMCk7XG4gICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZVNuYXBzaG90IHwgbnVsbD4oU0FWRV9LRVksIG51bGwpO1xuICAgIHRoaXMuaGFzU2F2ZWRSdW4gPSBCb29sZWFuKHNhdmVkICYmIHR5cGVvZiBzYXZlZCA9PT0gJ29iamVjdCcgJiYgTnVtYmVyLmlzRmluaXRlKHNhdmVkLnllYXIpKTtcblxuICAgIHRoaXMudW5zdWJBdXRvU2F2ZSA9IHJlZ2lzdGVyQXV0b1NhdmUoXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIFtISUdIX1NDT1JFX0tFWV06IE1hdGgubWF4KHRoaXMuaGlnaFNjb3JlLCBNYXRoLmZsb29yKHRoaXMuc3RhdGUuc2NvcmUpKSxcbiAgICAgICAgICAgIFtTQVZFX0tFWV06IHRoaXMuYnVpbGRTYXZlU25hcHNob3QoKSxcbiAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgW0hJR0hfU0NPUkVfS0VZXTogTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIE1hdGguZmxvb3IodGhpcy5zdGF0ZS5zY29yZSkpLFxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIHsgaW50ZXJ2YWxNczogMTIwMDAgfSxcbiAgICApO1xuICB9XG5cbiAgYnVpbGRTYXZlU25hcHNob3QoKTogU2F2ZVNuYXBzaG90IHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIHllYXI6IHMueWVhcixcbiAgICAgIHNlYXNvbkluZGV4OiBzLnNlYXNvbkluZGV4LFxuICAgICAgc2Vhc29uVGltZXI6IE1hdGgucm91bmQocy5zZWFzb25UaW1lciAqIDEwKSAvIDEwLFxuICAgICAgYW1vbGU6IE1hdGgucm91bmQocy5hbW9sZSksXG4gICAgICBncmFuYXJ5OiBNYXRoLnJvdW5kKHMuZ3JhbmFyeSksXG4gICAgICBncmFuYXJ5Q2FwYWNpdHk6IHMuZ3JhbmFyeUNhcGFjaXR5LFxuICAgICAgc3RhYmlsaXR5OiBNYXRoLnJvdW5kKHMuc3RhYmlsaXR5KSxcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHMuc2NvcmUpLFxuICAgICAgYXJjaGl2ZVRpZXI6IHMuYXJjaGl2ZVRpZXIsXG4gICAgICB0b2xsTGV2ZWw6IHMudG9sbExldmVsLFxuICAgICAgc3RvY2twaWxlOiB7IC4uLnMuc3RvY2twaWxlIH0sXG4gICAgICBwbG90czogcy5wbG90cy5tYXAoKHApID0+ICh7XG4gICAgICAgIGlkOiBwLmlkLFxuICAgICAgICBjcm9wOiBwLmNyb3AsXG4gICAgICAgIHByb2dyZXNzOiBNYXRoLnJvdW5kKHAucHJvZ3Jlc3MgKiAxMDApIC8gMTAwLFxuICAgICAgICByZWFkeTogcC5yZWFkeSxcbiAgICAgIH0pKSxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiBzLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgdHV0b3JpYWxTdGVwOiBzLnR1dG9yaWFsU3RlcCxcbiAgICAgIHNlZW5Db25jZXB0czogWy4uLnMuc2VlbkNvbmNlcHRzXSxcbiAgICAgIGhhcnZlc3RDb3VudDogcy5oYXJ2ZXN0Q291bnQsXG4gICAgICBjYXJhdmFuc1Bhc3NlZDogcy5jYXJhdmFuc1Bhc3NlZCxcbiAgICAgIHRvdGFsVG9sbHNDb2xsZWN0ZWQ6IHMudG90YWxUb2xsc0NvbGxlY3RlZCxcbiAgICAgIHRvdGFsSW5jb21lOiBzLnRvdGFsSW5jb21lLFxuICAgICAgdG90YWxFeHBlbnNlOiBzLnRvdGFsRXhwZW5zZSxcbiAgICB9O1xuICB9XG5cbiAgYXN5bmMgY29udGludWVTYXZlZEdhbWUoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgY29uc3QgcmF3ID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVTbmFwc2hvdCB8IG51bGw+KFNBVkVfS0VZLCBudWxsKTtcbiAgICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0JykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgZnJlc2ggPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoKTtcbiAgICBmcmVzaC5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgZnJlc2gueWVhciA9IE51bWJlci5pc0Zpbml0ZShyYXcueWVhcikgPyBNYXRoLm1heCgxLCBNYXRoLm1pbihmcmVzaC5tYXhZZWFycywgcmF3LnllYXIpKSA6IDE7XG4gICAgZnJlc2guc2Vhc29uSW5kZXggPSBOdW1iZXIuaXNGaW5pdGUocmF3LnNlYXNvbkluZGV4KSA/IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIHJhdy5zZWFzb25JbmRleCkpIDogMDtcbiAgICBmcmVzaC5zZWFzb24gPSBTRUFTT05TW2ZyZXNoLnNlYXNvbkluZGV4XS5pZDtcbiAgICBmcmVzaC5zZWFzb25UaW1lciA9IE51bWJlci5pc0Zpbml0ZShyYXcuc2Vhc29uVGltZXIpID8gcmF3LnNlYXNvblRpbWVyIDogMDtcbiAgICBmcmVzaC5hbW9sZSA9IE51bWJlci5pc0Zpbml0ZShyYXcuYW1vbGUpID8gTWF0aC5tYXgoMCwgcmF3LmFtb2xlKSA6IGZyZXNoLmFtb2xlO1xuICAgIGZyZXNoLmdyYW5hcnkgPSBOdW1iZXIuaXNGaW5pdGUocmF3LmdyYW5hcnkpID8gTWF0aC5tYXgoMCwgcmF3LmdyYW5hcnkpIDogZnJlc2guZ3JhbmFyeTtcbiAgICBmcmVzaC5ncmFuYXJ5Q2FwYWNpdHkgPSBOdW1iZXIuaXNGaW5pdGUocmF3LmdyYW5hcnlDYXBhY2l0eSkgPyByYXcuZ3JhbmFyeUNhcGFjaXR5IDogZnJlc2guZ3JhbmFyeUNhcGFjaXR5O1xuICAgIGZyZXNoLnN0YWJpbGl0eSA9IE51bWJlci5pc0Zpbml0ZShyYXcuc3RhYmlsaXR5KSA/IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcmF3LnN0YWJpbGl0eSkpIDogZnJlc2guc3RhYmlsaXR5O1xuICAgIGZyZXNoLnNjb3JlID0gTnVtYmVyLmlzRmluaXRlKHJhdy5zY29yZSkgPyByYXcuc2NvcmUgOiAwO1xuICAgIGZyZXNoLmFyY2hpdmVUaWVyID0gTnVtYmVyLmlzRmluaXRlKHJhdy5hcmNoaXZlVGllcikgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCByYXcuYXJjaGl2ZVRpZXIpKSA6IDA7XG4gICAgZnJlc2gudG9sbExldmVsID0gcmF3LnRvbGxMZXZlbCA9PT0gJ2xvdycgfHwgcmF3LnRvbGxMZXZlbCA9PT0gJ2hpZ2gnID8gcmF3LnRvbGxMZXZlbCA6ICdmYWlyJztcbiAgICBpZiAocmF3LnN0b2NrcGlsZSkge1xuICAgICAgZnJlc2guc3RvY2twaWxlID0ge1xuICAgICAgICBjb2ZmZWU6IE51bWJlci5pc0Zpbml0ZShyYXcuc3RvY2twaWxlLmNvZmZlZSkgPyByYXcuc3RvY2twaWxlLmNvZmZlZSA6IDAsXG4gICAgICAgIHRlZmY6IE51bWJlci5pc0Zpbml0ZShyYXcuc3RvY2twaWxlLnRlZmYpID8gcmF3LnN0b2NrcGlsZS50ZWZmIDogMCxcbiAgICAgICAgYmFybGV5OiBOdW1iZXIuaXNGaW5pdGUocmF3LnN0b2NrcGlsZS5iYXJsZXkpID8gcmF3LnN0b2NrcGlsZS5iYXJsZXkgOiAwLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKEFycmF5LmlzQXJyYXkocmF3LnBsb3RzKSkge1xuICAgICAgZm9yIChjb25zdCBzYXZlZFBsb3Qgb2YgcmF3LnBsb3RzKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IGZyZXNoLnBsb3RzLmZpbmQoKHApID0+IHAuaWQgPT09IHNhdmVkUGxvdC5pZCk7XG4gICAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgICB0YXJnZXQuY3JvcCA9IHNhdmVkUGxvdC5jcm9wID8/IG51bGw7XG4gICAgICAgICAgdGFyZ2V0LnByb2dyZXNzID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkUGxvdC5wcm9ncmVzcykgPyBzYXZlZFBsb3QucHJvZ3Jlc3MgOiAwO1xuICAgICAgICAgIHRhcmdldC5yZWFkeSA9IEJvb2xlYW4oc2F2ZWRQbG90LnJlYWR5KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmcmVzaC50dXRvcmlhbEFjdGl2ZSA9IEJvb2xlYW4ocmF3LnR1dG9yaWFsQWN0aXZlKTtcbiAgICBmcmVzaC50dXRvcmlhbFN0ZXAgPSBOdW1iZXIuaXNGaW5pdGUocmF3LnR1dG9yaWFsU3RlcCkgPyByYXcudHV0b3JpYWxTdGVwIDogMDtcbiAgICBmcmVzaC5zZWVuQ29uY2VwdHMgPSBBcnJheS5pc0FycmF5KHJhdy5zZWVuQ29uY2VwdHMpID8gWy4uLnJhdy5zZWVuQ29uY2VwdHNdIDogW107XG4gICAgZnJlc2guaGFydmVzdENvdW50ID0gTnVtYmVyLmlzRmluaXRlKHJhdy5oYXJ2ZXN0Q291bnQpID8gcmF3LmhhcnZlc3RDb3VudCA6IDA7XG4gICAgZnJlc2guY2FyYXZhbnNQYXNzZWQgPSBOdW1iZXIuaXNGaW5pdGUocmF3LmNhcmF2YW5zUGFzc2VkKSA/IHJhdy5jYXJhdmFuc1Bhc3NlZCA6IDA7XG4gICAgZnJlc2gudG90YWxUb2xsc0NvbGxlY3RlZCA9IE51bWJlci5pc0Zpbml0ZShyYXcudG90YWxUb2xsc0NvbGxlY3RlZCkgPyByYXcudG90YWxUb2xsc0NvbGxlY3RlZCA6IDA7XG4gICAgZnJlc2gudG90YWxJbmNvbWUgPSBOdW1iZXIuaXNGaW5pdGUocmF3LnRvdGFsSW5jb21lKSA/IHJhdy50b3RhbEluY29tZSA6IGZyZXNoLmFtb2xlO1xuICAgIGZyZXNoLnRvdGFsRXhwZW5zZSA9IE51bWJlci5pc0Zpbml0ZShyYXcudG90YWxFeHBlbnNlKSA/IHJhdy50b3RhbEV4cGVuc2UgOiAwO1xuXG4gICAgdGhpcy5zdGF0ZSA9IGZyZXNoO1xuICAgIHRoaXMuY2FyYXZhblNwYXduVGltZXIgPSAzLjU7XG4gICAgdGhpcy5jb25zdW1wdGlvblRpbWVyID0gMDtcbiAgICB0aGlzLm1vZGFsUGF1c2VEZXB0aCA9IDA7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHN0YXJ0TmV3R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gIXNraXBUdXRvcmlhbDtcbiAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgdGhpcy5jYXJhdmFuU3Bhd25UaW1lciA9IDQuMDtcbiAgICB0aGlzLmNvbnN1bXB0aW9uVGltZXIgPSAwO1xuICAgIHRoaXMubW9kYWxQYXVzZURlcHRoID0gMDtcbiAgICB0aGlzLm5leHRDYXJhdmFuSWQgPSAxO1xuICAgIHRoaXMubmV4dExlZGdlcklkID0gMTtcbiAgICB2b2lkIGRlbGV0ZVN0YXRlKFNBVkVfS0VZKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpICUgNDI5NDk2NzI5NjtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBzZXRNb2RhbFBhdXNlZChpc1BhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubW9kYWxQYXVzZURlcHRoID0gTWF0aC5tYXgoMCwgdGhpcy5tb2RhbFBhdXNlRGVwdGggKyAoaXNQYXVzZWQgPyAxIDogLTEpKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9ICF0aGlzLnN0YXRlLnBhdXNlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgdG9nZ2xlU3BlZWQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zcGVlZE11bHRpcGxpZXIgPSB0aGlzLnN0YXRlLnNwZWVkTXVsdGlwbGllciA9PT0gMSA/IDIgOiAxO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBhZHZhbmNlVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwIDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSkge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgKz0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBtYXliZVNob3dDb25jZXB0KGNvbmNlcHRJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzLmluY2x1ZGVzKGNvbmNlcHRJZCkpIHJldHVybjtcbiAgICBjb25zdCB3aXphcmQ6IENvbmNlcHRXaXphcmQgfCB1bmRlZmluZWQgPSBDT05DRVBUX1dJWkFSRFNbY29uY2VwdElkXTtcbiAgICBpZiAoIXdpemFyZCkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzLnB1c2goY29uY2VwdElkKTtcbiAgICB0aGlzLmVtaXQoJ2NvbmNlcHRXaXphcmQnLCB3aXphcmQpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRMZWRnZXIoXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICBhbW91bnQ6IG51bWJlcixcbiAgICBjYXRlZ29yeTogTGVkZ2VyRW50cnlbJ2NhdGVnb3J5J10sXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGVudHJ5OiBMZWRnZXJFbnRyeSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRMZWRnZXJJZCsrLFxuICAgICAgeWVhcjogdGhpcy5zdGF0ZS55ZWFyLFxuICAgICAgc2Vhc29uOiB0aGlzLnN0YXRlLnNlYXNvbixcbiAgICAgIGxhYmVsLFxuICAgICAgYW1vdW50LFxuICAgICAgY2F0ZWdvcnksXG4gICAgfTtcbiAgICB0aGlzLnN0YXRlLmxlZGdlci51bnNoaWZ0KGVudHJ5KTtcbiAgICBpZiAodGhpcy5zdGF0ZS5sZWRnZXIubGVuZ3RoID4gMjgpIHtcbiAgICAgIHRoaXMuc3RhdGUubGVkZ2VyLnBvcCgpO1xuICAgIH1cbiAgICBpZiAoYW1vdW50ID49IDApIHRoaXMuc3RhdGUudG90YWxJbmNvbWUgKz0gYW1vdW50O1xuICAgIGVsc2UgdGhpcy5zdGF0ZS50b3RhbEV4cGVuc2UgKz0gTWF0aC5hYnMoYW1vdW50KTtcbiAgfVxuXG4gIGdldENyb3BNYXJrZXRQcmljZShjcm9wOiBDcm9wVHlwZSk6IG51bWJlciB7XG4gICAgY29uc3Qgc2Vhc29uSW5mbyA9IFNFQVNPTlNbdGhpcy5zdGF0ZS5zZWFzb25JbmRleF07XG4gICAgbGV0IHByaWNlID0gQ1JPUFNbY3JvcF0uYmFzZVByaWNlICogc2Vhc29uSW5mby5wcmljZU11bHRpcGxpZXJbY3JvcF07XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPT09ICdqdWJpbGVlJykge1xuICAgICAgcHJpY2UgKj0gMS41O1xuICAgIH1cbiAgICByZXR1cm4gTWF0aC5yb3VuZChwcmljZSk7XG4gIH1cblxuICBnZXRab25lWWllbGRNdWx0aXBsaWVyKHpvbmU6IEVsZXZhdGlvblpvbmUsIGNyb3A6IENyb3BUeXBlKTogbnVtYmVyIHtcbiAgICBpZiAoQ1JPUFNbY3JvcF0uaWRlYWxab25lID09PSB6b25lKSByZXR1cm4gMS40O1xuICAgIGlmIChjcm9wID09PSAnY29mZmVlJyAmJiB6b25lID09PSAncGxhdGVhdScpIHJldHVybiAwLjY1O1xuICAgIGlmIChjcm9wID09PSAnYmFybGV5JyAmJiB6b25lID09PSAndmFsbGV5JykgcmV0dXJuIDAuODtcbiAgICByZXR1cm4gMS4wO1xuICB9XG5cbiAgcGxhbnRQbG90KHBsb3RJZDogbnVtYmVyLCBjcm9wOiBDcm9wVHlwZSk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBsb3QgPSB0aGlzLnN0YXRlLnBsb3RzLmZpbmQoKHApID0+IHAuaWQgPT09IHBsb3RJZCk7XG4gICAgaWYgKCFwbG90IHx8IHBsb3QuY3JvcCAhPT0gbnVsbCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGluZm8gPSBDUk9QU1tjcm9wXTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hbW9sZSA8IGluZm8uc2VlZENvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5hbW9sZSAtPSBpbmZvLnNlZWRDb3N0O1xuICAgIHBsb3QuY3JvcCA9IGNyb3A7XG4gICAgcGxvdC5wcm9ncmVzcyA9IDA7XG4gICAgcGxvdC5yZWFkeSA9IGZhbHNlO1xuICAgIHBsb3Qud2F0ZXJTdHJlc3MgPSBmYWxzZTtcbiAgICB0aGlzLmFkZExlZGdlcihgUGxhbnRlZCAke2luZm8ubmFtZX0gKCR7cGxvdC5uYW1lfSlgLCAtaW5mby5zZWVkQ29zdCwgJ2Zhcm0nKTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BsYW50Jyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICB4OiBwbG90LngsXG4gICAgICB5OiBwbG90LnkgLSAzNixcbiAgICAgIHRleHQ6IGAtJHtpbmZvLnNlZWRDb3N0fSBBbW9sZWAsXG4gICAgICBjb2xvcjogJyNmZmUzYTMnLFxuICAgIH0gYXMgRmxvYXRpbmdGZWVkYmFjayk7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9PT0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSAxO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBoYXJ2ZXN0UGxvdChwbG90SWQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBsb3QgPSB0aGlzLnN0YXRlLnBsb3RzLmZpbmQoKHApID0+IHAuaWQgPT09IHBsb3RJZCk7XG4gICAgaWYgKCFwbG90IHx8ICFwbG90LmNyb3AgfHwgIXBsb3QucmVhZHkpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNyb3AgPSBwbG90LmNyb3A7XG4gICAgY29uc3QgaW5mbyA9IENST1BTW2Nyb3BdO1xuICAgIGNvbnN0IHpvbmVNdWx0ID0gdGhpcy5nZXRab25lWWllbGRNdWx0aXBsaWVyKHBsb3Quem9uZSwgY3JvcCk7XG4gICAgY29uc3QgbW9uc29vbkJvbnVzID0gdGhpcy5zdGF0ZS5zZWFzb24gPT09ICdraXJlbXQnICYmIGNyb3AgPT09ICdiYXJsZXknID8gMS4yNSA6IDEuMDtcbiAgICBjb25zdCB5aWVsZFVuaXRzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZCgyICogem9uZU11bHQgKiBtb25zb29uQm9udXMpKTtcblxuICAgIHRoaXMuc3RhdGUuc3RvY2twaWxlW2Nyb3BdICs9IHlpZWxkVW5pdHM7XG4gICAgdGhpcy5zdGF0ZS5oYXJ2ZXN0Q291bnQgKz0gMTtcblxuICAgIC8vIEF1dG8tcm91dGUgYSBzbWFsbCBncmFpbiB0aXRoZSB0byB0aGUgR3JhbmFyeSB3aGVuIGhhcnZlc3RpbmcgVGVmZi9CYXJsZXkgaWYgR3JhbmFyeSA8IDg1JVxuICAgIGxldCBncmFuYXJ5QWRkZWQgPSAwO1xuICAgIGlmIChpbmZvLmdyYW5hcnlWYWx1ZSA+IDAgJiYgdGhpcy5zdGF0ZS5ncmFuYXJ5IDwgdGhpcy5zdGF0ZS5ncmFuYXJ5Q2FwYWNpdHkgKiAwLjg1KSB7XG4gICAgICBncmFuYXJ5QWRkZWQgPSBNYXRoLm1pbihcbiAgICAgICAgdGhpcy5zdGF0ZS5ncmFuYXJ5Q2FwYWNpdHkgLSB0aGlzLnN0YXRlLmdyYW5hcnksXG4gICAgICAgIE1hdGgucm91bmQoaW5mby5ncmFuYXJ5VmFsdWUgKiAwLjY1KSxcbiAgICAgICk7XG4gICAgICB0aGlzLnN0YXRlLmdyYW5hcnkgKz0gZ3JhbmFyeUFkZGVkO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTggKiB5aWVsZFVuaXRzICsgKENST1BTW2Nyb3BdLmlkZWFsWm9uZSA9PT0gcGxvdC56b25lID8gMTIgOiAwKTtcbiAgICBwbG90LmNyb3AgPSBudWxsO1xuICAgIHBsb3QucHJvZ3Jlc3MgPSAwO1xuICAgIHBsb3QucmVhZHkgPSBmYWxzZTtcbiAgICBwbG90LndhdGVyU3RyZXNzID0gZmFsc2U7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdoYXJ2ZXN0Jyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICB4OiBwbG90LngsXG4gICAgICB5OiBwbG90LnkgLSA0MCxcbiAgICAgIHRleHQ6IGdyYW5hcnlBZGRlZCA+IDAgPyBgKyR7eWllbGRVbml0c30gJHtpbmZvLm5hbWUuc3BsaXQoJyAnKVsxXSB8fCBpbmZvLm5hbWV9ICgrJHtncmFuYXJ5QWRkZWR9IEZvb2QpYCA6IGArJHt5aWVsZFVuaXRzfSAke2luZm8ubmFtZX1gLFxuICAgICAgY29sb3I6ICcjZDlmZmJhJyxcbiAgICB9IGFzIEZsb2F0aW5nRmVlZGJhY2spO1xuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGhhcnZlc3RBbGwoKTogbnVtYmVyIHtcbiAgICBsZXQgY291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnN0YXRlLnBsb3RzKSB7XG4gICAgICBpZiAocC5yZWFkeSAmJiB0aGlzLmhhcnZlc3RQbG90KHAuaWQpKSB7XG4gICAgICAgIGNvdW50Kys7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBjb3VudDtcbiAgfVxuXG4gIHNlbGxDcm9wKGNyb3A6IENyb3BUeXBlLCBhbW91bnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGF2YWlsYWJsZSA9IHRoaXMuc3RhdGUuc3RvY2twaWxlW2Nyb3BdO1xuICAgIGNvbnN0IHF0eSA9IE1hdGgubWluKGF2YWlsYWJsZSwgTWF0aC5tYXgoMCwgYW1vdW50KSk7XG4gICAgaWYgKHF0eSA8PSAwKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCB1bml0UHJpY2UgPSB0aGlzLmdldENyb3BNYXJrZXRQcmljZShjcm9wKTtcbiAgICBjb25zdCB0b3RhbCA9IHVuaXRQcmljZSAqIHF0eTtcbiAgICB0aGlzLnN0YXRlLnN0b2NrcGlsZVtjcm9wXSAtPSBxdHk7XG4gICAgdGhpcy5zdGF0ZS5hbW9sZSArPSB0b3RhbDtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IHRvdGFsO1xuXG4gICAgY29uc3QgaXNKdWJpbGVlID0gdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9PT0gJ2p1YmlsZWUnO1xuICAgIHRoaXMuYWRkTGVkZ2VyKFxuICAgICAgYFNvbGQgJHtxdHl9ICR7Q1JPUFNbY3JvcF0ubmFtZX0ke2lzSnViaWxlZSA/ICcgKEp1YmlsZWUgKzUwJSknIDogJyd9YCxcbiAgICAgIHRvdGFsLFxuICAgICAgaXNKdWJpbGVlID8gJ2p1YmlsZWUnIDogJ3RyYWRlJyxcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Ftb2xlJyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICB4OiBMQU5ETUFSS1MucGFzcy54LFxuICAgICAgeTogTEFORE1BUktTLnBhc3MueSAtIDU1LFxuICAgICAgdGV4dDogYCske3RvdGFsfSBBbW9sZWAsXG4gICAgICBjb2xvcjogJyNmZmUwN2QnLFxuICAgIH0gYXMgRmxvYXRpbmdGZWVkYmFjayk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHN0b3JlR3JhaW5JbkdyYW5hcnkoY3JvcDogJ3RlZmYnIHwgJ2JhcmxleScpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zdG9ja3BpbGVbY3JvcF0gPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLmdyYW5hcnkgPj0gdGhpcy5zdGF0ZS5ncmFuYXJ5Q2FwYWNpdHkpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3RhdGUuc3RvY2twaWxlW2Nyb3BdIC09IDE7XG4gICAgY29uc3QgZm9vZCA9IENST1BTW2Nyb3BdLmdyYW5hcnlWYWx1ZTtcbiAgICB0aGlzLnN0YXRlLmdyYW5hcnkgPSBNYXRoLm1pbih0aGlzLnN0YXRlLmdyYW5hcnlDYXBhY2l0eSwgdGhpcy5zdGF0ZS5ncmFuYXJ5ICsgZm9vZCk7XG4gICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgMyk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hhcnZlc3QnKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHtcbiAgICAgIHg6IExBTkRNQVJLUy5ncmFuYXJ5LngsXG4gICAgICB5OiBMQU5ETUFSS1MuZ3JhbmFyeS55IC0gNTAsXG4gICAgICB0ZXh0OiBgKyR7Zm9vZH0gR3JhbmFyeSBGb29kYCxcbiAgICAgIGNvbG9yOiAnI2Q5ZmZiYScsXG4gICAgfSBhcyBGbG9hdGluZ0ZlZWRiYWNrKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgYnV5RW1lcmdlbmN5R3JhaW4oKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY29zdCA9IDE4O1xuICAgIGNvbnN0IGZvb2QgPSAyODtcbiAgICBpZiAodGhpcy5zdGF0ZS5hbW9sZSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuYW1vbGUgLT0gY29zdDtcbiAgICB0aGlzLnN0YXRlLmdyYW5hcnkgPSBNYXRoLm1pbih0aGlzLnN0YXRlLmdyYW5hcnlDYXBhY2l0eSwgdGhpcy5zdGF0ZS5ncmFuYXJ5ICsgZm9vZCk7XG4gICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgNik7XG4gICAgdGhpcy5zdGF0ZS5zdGFydmF0aW9uVGlja3MgPSAwO1xuICAgIHRoaXMuYWRkTGVkZ2VyKCdFbWVyZ2VuY3kgUmVsaWVmIEdyYWluIFB1cmNoYXNlJywgLWNvc3QsICdyZWxpZWYnKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbW9sZScpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgeDogTEFORE1BUktTLmdyYW5hcnkueCxcbiAgICAgIHk6IExBTkRNQVJLUy5ncmFuYXJ5LnkgLSA1MCxcbiAgICAgIHRleHQ6IGArJHtmb29kfSBSZWxpZWYgRm9vZGAsXG4gICAgICBjb2xvcjogJyNiOGY3ZmYnLFxuICAgIH0gYXMgRmxvYXRpbmdGZWVkYmFjayk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGRpc3RyaWJ1dGVFbWVyZ2VuY3lSYXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLmdyYW5hcnkgPCAxNSkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc3RhdGUuZ3JhbmFyeSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuZ3JhbmFyeSAtIDE1KTtcbiAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgKyAxNCk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAyNTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdhcmNoaXZlJyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICB4OiBMQU5ETUFSS1MuZ3JhbmFyeS54LFxuICAgICAgeTogTEFORE1BUktTLmdyYW5hcnkueSAtIDU1LFxuICAgICAgdGV4dDogJ1JhdGlvbnMgRGlzdHJpYnV0ZWQgKCsxNCUgU3RhYmlsaXR5KScsXG4gICAgICBjb2xvcjogJyNkOWZmYmEnLFxuICAgIH0gYXMgRmxvYXRpbmdGZWVkYmFjayk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHNldFRvbGxMZXZlbChsZXZlbDogVG9sbExldmVsKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS50b2xsTGV2ZWwgPSBsZXZlbDtcbiAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9PT0gMikge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSAzO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBjbGVhclBhc3NEaXNydXB0aW9uKCk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5zdGF0ZS5wYXNzQmxvY2tlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSAxNTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hbW9sZSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuYW1vbGUgLT0gY29zdDtcbiAgICB0aGlzLnN0YXRlLnBhc3NCbG9ja2VkID0gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPT09ICdkaXNydXB0aW9uJykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9ICdub25lJztcbiAgICAgIHRoaXMuc3RhdGUuZXZlbnRUaW1lciA9IDA7XG4gICAgICB0aGlzLnN0YXRlLmV2ZW50TGFiZWwgPSAnJztcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgNSk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAzNTtcbiAgICB0aGlzLmFkZExlZGdlcignQ2xlYXJlZCBIaWdobGFuZCBQYXNzIFJvY2tzbGlkZScsIC1jb3N0LCAncmVsaWVmJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYW1vbGUnKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHtcbiAgICAgIHg6IExBTkRNQVJLUy5wYXNzLngsXG4gICAgICB5OiBMQU5ETUFSS1MucGFzcy55IC0gNTUsXG4gICAgICB0ZXh0OiAnUGFzcyBDbGVhcmVkIScsXG4gICAgICBjb2xvcjogJyNkOWZmYmEnLFxuICAgIH0gYXMgRmxvYXRpbmdGZWVkYmFjayk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHVwZ3JhZGVBcmNoaXZlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHRUaWVyID0gdGhpcy5zdGF0ZS5hcmNoaXZlVGllciArIDE7XG4gICAgaWYgKG5leHRUaWVyID49IEFSQ0hJVkVfVElFUlMubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgdGllckluZm8gPSBBUkNISVZFX1RJRVJTW25leHRUaWVyXTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hbW9sZSA8IHRpZXJJbmZvLmNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuYW1vbGUgLT0gdGllckluZm8uY29zdDtcbiAgICB0aGlzLnN0YXRlLmFyY2hpdmVUaWVyID0gbmV4dFRpZXI7XG4gICAgdGhpcy5hZGRMZWRnZXIoYEFyY2hpdmU6ICR7dGllckluZm8ubmFtZX1gLCAtdGllckluZm8uY29zdCwgJ2FyY2hpdmUnKTtcblxuICAgIGlmIChuZXh0VGllciA9PT0gMSkge1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA4MDtcbiAgICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnN0YWJpbGl0eSArIDUpO1xuICAgIH0gZWxzZSBpZiAobmV4dFRpZXIgPT09IDIpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTQwO1xuICAgICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgMTIpO1xuICAgIH0gZWxzZSBpZiAobmV4dFRpZXIgPT09IDMpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjUwO1xuICAgICAgdGhpcy5zdGF0ZS5ncmFuYXJ5Q2FwYWNpdHkgKz0gNDA7XG4gICAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgKyAxMCk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYXJjaGl2ZScpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgeDogTEFORE1BUktTLmFyY2hpdmUueCxcbiAgICAgIHk6IExBTkRNQVJLUy5hcmNoaXZlLnkgLSA1MCxcbiAgICAgIHRleHQ6IGBBcmNoaXZlIFRpZXIgJHtuZXh0VGllcn0hYCxcbiAgICAgIGNvbG9yOiAnI2ZmZTA3ZCcsXG4gICAgfSBhcyBGbG9hdGluZ0ZlZWRiYWNrKTtcblxuICAgIHRoaXMubWF5YmVTaG93Q29uY2VwdCgnZmlyc3RfYXJjaGl2ZScpO1xuICAgIHRoaXMuc2F2ZUNoZWNrcG9pbnQoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgdHJpZ2dlckV2ZW50KGV2OiBBY3RpdmVFdmVudFR5cGUpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gZXY7XG4gICAgaWYgKGV2ID09PSAnbW9uc29vbicpIHtcbiAgICAgIHRoaXMuc3RhdGUuZXZlbnRUaW1lciA9IDI0O1xuICAgICAgdGhpcy5zdGF0ZS5ldmVudExhYmVsID0gJ0tpcmVtdCBNb25zb29uIERvd25wb3VyOiBIaWdoIFBsYXRlYXUgQmFybGV5ICsyNSUsIFZhbGxleSBDb2ZmZWUgc2xvd2VkISc7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdtb25zb29uJyk7XG4gICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHQoJ2ZpcnN0X21vbnNvb24nKTtcbiAgICB9IGVsc2UgaWYgKGV2ID09PSAnanViaWxlZScpIHtcbiAgICAgIHRoaXMuc3RhdGUuZXZlbnRUaW1lciA9IDIyO1xuICAgICAgdGhpcy5zdGF0ZS5ldmVudExhYmVsID0gJ01hcmtldCBKdWJpbGVlISBBbGwgY3JvcCBzYWxlIHByaWNlcyArNTAlIGFtb2xlISc7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdqdWJpbGVlJyk7XG4gICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHQoJ2ZpcnN0X2p1YmlsZWUnKTtcbiAgICB9IGVsc2UgaWYgKGV2ID09PSAnZGlzcnVwdGlvbicpIHtcbiAgICAgIHRoaXMuc3RhdGUuZXZlbnRUaW1lciA9IDI1O1xuICAgICAgdGhpcy5zdGF0ZS5wYXNzQmxvY2tlZCA9IHRydWU7XG4gICAgICB0aGlzLnN0YXRlLmV2ZW50TGFiZWwgPSAnUGFzcyBSb2Nrc2xpZGUhIENhcmF2YW5zIHNsb3dlZCBcdTIwMTQgc3BlbmQgMTUgQW1vbGUgYXQgUGFzcyB0byBjbGVhci4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMubWF5YmVTaG93Q29uY2VwdCgnZmlyc3RfZGlzcnVwdGlvbicpO1xuICAgIH0gZWxzZSBpZiAoZXYgPT09ICdzaG9ydGFnZScpIHtcbiAgICAgIHRoaXMuc3RhdGUuZXZlbnRUaW1lciA9IDE4O1xuICAgICAgdGhpcy5zdGF0ZS5ldmVudExhYmVsID0gJ0xvdyBHcmFuYXJ5IFJlc2VydmUgKDwzMCUpISBTdG9yZSBncmFpbiBvciBidXkgcmVsaWVmIGZvb2QuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHQoJ2ZpcnN0X3Nob3J0YWdlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUuZXZlbnRUaW1lciA9IDA7XG4gICAgICB0aGlzLnN0YXRlLmV2ZW50TGFiZWwgPSAnJztcbiAgICAgIHRoaXMuc3RhdGUucGFzc0Jsb2NrZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DYXJhdmFuKCk6IHZvaWQge1xuICAgIGNvbnN0IG5hbWUgPSBDQVJBVkFOX05BTUVTW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBDQVJBVkFOX05BTUVTLmxlbmd0aCldO1xuICAgIGNvbnN0IGNhcmF2YW46IENhcmF2YW5TdGF0ZSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRDYXJhdmFuSWQrKyxcbiAgICAgIHQ6IDAsXG4gICAgICBzcGVlZDogMC4wNTUgKyB0aGlzLnJhbmQoKSAqIDAuMDE1LFxuICAgICAgdG9sbFBhaWQ6IGZhbHNlLFxuICAgICAgY2Fycmllc0dyYWluOiB0aGlzLnJhbmQoKSA+IDAuNCxcbiAgICAgIG5hbWUsXG4gICAgfTtcbiAgICB0aGlzLnN0YXRlLmNhcmF2YW5zLnB1c2goY2FyYXZhbik7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2FyYXZhbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggKz0gMTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWFzb25JbmRleCA+PSBTRUFTT05TLmxlbmd0aCkge1xuICAgICAgdGhpcy5zdGF0ZS5zZWFzb25JbmRleCA9IDA7XG4gICAgICB0aGlzLnN0YXRlLnllYXIgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTIwICsgTWF0aC5yb3VuZCh0aGlzLnN0YXRlLnN0YWJpbGl0eSk7XG4gICAgICB0aGlzLnNhdmVDaGVja3BvaW50KCk7XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlLnllYXIgPiB0aGlzLnN0YXRlLm1heFllYXJzKSB7XG4gICAgICAgIHRoaXMuc3RhdGUueWVhciA9IHRoaXMuc3RhdGUubWF4WWVhcnM7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IE1hdGgucm91bmQodGhpcy5zdGF0ZS5hbW9sZSAqIDIgKyB0aGlzLnN0YXRlLmdyYW5hcnkgKiAyICsgdGhpcy5zdGF0ZS5hcmNoaXZlVGllciAqIDEwMCk7XG4gICAgICAgIHRoaXMuaGlnaFNjb3JlID0gTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIE1hdGgucm91bmQodGhpcy5zdGF0ZS5zY29yZSkpO1xuICAgICAgICB2b2lkIHNhdmVTdGF0ZShISUdIX1NDT1JFX0tFWSwgdGhpcy5oaWdoU2NvcmUpO1xuICAgICAgICB2b2lkIGRlbGV0ZVN0YXRlKFNBVkVfS0VZKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnanViaWxlZScpO1xuICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5zZWFzb24gPSBTRUFTT05TW3RoaXMuc3RhdGUuc2Vhc29uSW5kZXhdLmlkO1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uVGltZXIgPSAwO1xuXG4gICAgLy8gVHJpZ2dlciBzaWduYXR1cmUgc2Vhc29uYWwgZXZlbnRzXG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAna2lyZW10Jykge1xuICAgICAgdGhpcy50cmlnZ2VyRXZlbnQoJ21vbnNvb24nKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAndHNlZGF5Jykge1xuICAgICAgdGhpcy50cmlnZ2VyRXZlbnQoJ2p1YmlsZWUnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAnYmVnYScgJiYgdGhpcy5zdGF0ZS55ZWFyID49IDIgJiYgdGhpcy5yYW5kKCkgPCAwLjY1KSB7XG4gICAgICB0aGlzLnRyaWdnZXJFdmVudCgnZGlzcnVwdGlvbicpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9PT0gJ21vbnNvb24nIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPT09ICdqdWJpbGVlJykge1xuICAgICAgdGhpcy50cmlnZ2VyRXZlbnQoJ25vbmUnKTtcbiAgICB9XG5cbiAgICB0aGlzLnNhdmVDaGVja3BvaW50KCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc2F2ZUNoZWNrcG9pbnQoKTogdm9pZCB7XG4gICAgdGhpcy5oaWdoU2NvcmUgPSBNYXRoLm1heCh0aGlzLmhpZ2hTY29yZSwgTWF0aC5yb3VuZCh0aGlzLnN0YXRlLnNjb3JlKSk7XG4gICAgdm9pZCBzYXZlU3RhdGUoSElHSF9TQ09SRV9LRVksIHRoaXMuaGlnaFNjb3JlKTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdm9pZCBzYXZlU3RhdGUoU0FWRV9LRVksIHRoaXMuYnVpbGRTYXZlU25hcHNob3QoKSk7XG4gICAgfVxuICB9XG5cbiAgc3RlcChyYXdEdDogbnVtYmVyLCBpZ25vcmVNb2RhbFBhdXNlID0gZmFsc2UpOiB2b2lkIHtcbiAgICAvLyBFdmVuIG9uIHRpdGxlIHNjcmVlbiwga2VlcCBkZWNvcmF0aXZlIGNhcmF2YW5zIG1vdmluZyBnZW50bHkgYWNyb3NzIHRoZSBwbGF0ZWF1XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnN0ZXBBbWJpZW50Q2FyYXZhbnMocmF3RHQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUucGF1c2VkKSByZXR1cm47XG4gICAgaWYgKCFpZ25vcmVNb2RhbFBhdXNlICYmIHRoaXMubW9kYWxQYXVzZURlcHRoID4gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihyYXdEdCwgMC4yNSkgKiB0aGlzLnN0YXRlLnNwZWVkTXVsdGlwbGllcjtcblxuICAgIC8vIDEuIFNlYXNvbiBjbG9ja1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uVGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uVGltZXIgPj0gdGhpcy5zdGF0ZS5zZWFzb25EdXJhdGlvbikge1xuICAgICAgdGhpcy5hZHZhbmNlU2Vhc29uKCk7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDIuIEFjdGl2ZSBldmVudCB0aW1lclxuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ICE9PSAnbm9uZScgJiYgdGhpcy5zdGF0ZS5ldmVudFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5ldmVudFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3RhdGUuZXZlbnRUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPSAnbm9uZSc7XG4gICAgICAgIHRoaXMuc3RhdGUucGFzc0Jsb2NrZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdGF0ZS5ldmVudExhYmVsID0gJyc7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gQ3JvcCBncm93dGggYWNyb3NzIGVsZXZhdGlvbiB6b25lc1xuICAgIGNvbnN0IGlzQmVsZyA9IHRoaXMuc3RhdGUuc2Vhc29uID09PSAnYmVsZyc7XG4gICAgY29uc3QgaXNLaXJlbXQgPSB0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ2tpcmVtdCcgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9PT0gJ21vbnNvb24nO1xuICAgIGZvciAoY29uc3QgcGxvdCBvZiB0aGlzLnN0YXRlLnBsb3RzKSB7XG4gICAgICBpZiAoIXBsb3QuY3JvcCB8fCBwbG90LnJlYWR5KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGluZm8gPSBDUk9QU1twbG90LmNyb3BdO1xuICAgICAgbGV0IHJhdGUgPSAxIC8gaW5mby5ncm93U2Vjb25kcztcblxuICAgICAgLy8gRWxldmF0aW9uIG1hdGNoIHNwZWVkcyBncm93dGhcbiAgICAgIGlmIChpbmZvLmlkZWFsWm9uZSA9PT0gcGxvdC56b25lKSByYXRlICo9IDEuMTg7XG4gICAgICBpZiAoaXNCZWxnKSByYXRlICo9IDEuMTU7XG5cbiAgICAgIC8vIE1vbnNvb24gbWljcm9jbGltYXRlIGVmZmVjdHNcbiAgICAgIHBsb3Qud2F0ZXJTdHJlc3MgPSBmYWxzZTtcbiAgICAgIGlmIChpc0tpcmVtdCkge1xuICAgICAgICBpZiAocGxvdC5jcm9wID09PSAnY29mZmVlJyAmJiBwbG90LnpvbmUgPT09ICd2YWxsZXknKSB7XG4gICAgICAgICAgY29uc3QgcGVuYWx0eSA9IHRoaXMuc3RhdGUuYXJjaGl2ZVRpZXIgPj0gMyA/IDAuOCA6IDAuNjtcbiAgICAgICAgICByYXRlICo9IHBlbmFsdHk7XG4gICAgICAgICAgcGxvdC53YXRlclN0cmVzcyA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAocGxvdC5jcm9wID09PSAnYmFybGV5JyAmJiBwbG90LnpvbmUgPT09ICdwbGF0ZWF1Jykge1xuICAgICAgICAgIHJhdGUgKj0gMS4yNTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBwbG90LnByb2dyZXNzID0gTWF0aC5taW4oMSwgcGxvdC5wcm9ncmVzcyArIGR0ICogcmF0ZSk7XG4gICAgICBpZiAocGxvdC5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHBsb3QucmVhZHkgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIENhcmF2YW4gc3Bhd25pbmcgYW5kIG1vdmVtZW50IGFjcm9zcyBTdG9uZS1BcmNoIFBhc3MgKHQgfiAwLjY1KVxuICAgIGNvbnN0IHRvbGxDZmcgPSBUT0xMX0NPTkZJR1t0aGlzLnN0YXRlLnRvbGxMZXZlbF07XG4gICAgY29uc3Qgc3Bhd25SYXRlRmFjdG9yID0gdGhpcy5zdGF0ZS5wYXNzQmxvY2tlZCA/IDEuODUgOiAxLjA7XG4gICAgdGhpcy5jYXJhdmFuU3Bhd25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5jYXJhdmFuU3Bhd25UaW1lciA8PSAwICYmIHRoaXMuc3RhdGUuY2FyYXZhbnMubGVuZ3RoIDwgMykge1xuICAgICAgdGhpcy5zcGF3bkNhcmF2YW4oKTtcbiAgICAgIHRoaXMuY2FyYXZhblNwYXduVGltZXIgPSB0b2xsQ2ZnLmNhcmF2YW5JbnRlcnZhbCAqIHNwYXduUmF0ZUZhY3RvcjtcbiAgICB9XG5cbiAgICBjb25zdCBzcGVlZE11bHQgPSB0aGlzLnN0YXRlLnBhc3NCbG9ja2VkID8gMC40NSA6IDEuMDtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zdGF0ZS5jYXJhdmFucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuc3RhdGUuY2FyYXZhbnNbaV07XG4gICAgICBjLnQgKz0gZHQgKiBjLnNwZWVkICogc3BlZWRNdWx0O1xuXG4gICAgICAvLyBDb2xsZWN0IHRvbGwgYXQgU3RvbmUtQXJjaCBQYXNzICh0ID49IDAuNjMpXG4gICAgICBpZiAoIWMudG9sbFBhaWQgJiYgYy50ID49IDAuNjMpIHtcbiAgICAgICAgYy50b2xsUGFpZCA9IHRydWU7XG4gICAgICAgIGNvbnN0IGZlZSA9IHRvbGxDZmcuZmVlO1xuICAgICAgICB0aGlzLnN0YXRlLmFtb2xlICs9IGZlZTtcbiAgICAgICAgdGhpcy5zdGF0ZS50b3RhbFRvbGxzQ29sbGVjdGVkICs9IGZlZTtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJhdmFuc1Bhc3NlZCArPSAxO1xuICAgICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IGZlZSAqIDI7XG4gICAgICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5ID0gTWF0aC5tYXgoXG4gICAgICAgICAgMCxcbiAgICAgICAgICBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgdG9sbENmZy5zdGFiaWxpdHlEZWx0YSksXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuYWRkTGVkZ2VyKGBQYXNzIFRvbGw6ICR7Yy5uYW1lfWAsIGZlZSwgJ3RvbGwnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYW1vbGUnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICAgICAgeDogTEFORE1BUktTLnBhc3MueCxcbiAgICAgICAgICB5OiBMQU5ETUFSS1MucGFzcy55IC0gNDgsXG4gICAgICAgICAgdGV4dDogYCske2ZlZX0gQW1vbGUgVG9sbGAsXG4gICAgICAgICAgY29sb3I6ICcjZmZlMDdkJyxcbiAgICAgICAgfSBhcyBGbG9hdGluZ0ZlZWRiYWNrKTtcblxuICAgICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHQoJ2ZpcnN0X2NhcmF2YW4nKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGMudCA+PSAxLjAyKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuY2FyYXZhbnMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIEdyYW5hcnkgY29uc3VtcHRpb24gZXZlcnkgMTAgc2Vjb25kcyAoMyB0aW1lcyBwZXIgc2Vhc29uKVxuICAgIHRoaXMuY29uc3VtcHRpb25UaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5jb25zdW1wdGlvblRpbWVyID49IDEwKSB7XG4gICAgICB0aGlzLmNvbnN1bXB0aW9uVGltZXIgLT0gMTA7XG4gICAgICBjb25zdCBkZW1hbmQgPSAxMCArICh0aGlzLnN0YXRlLnllYXIgLSAxKSAqIDI7XG4gICAgICB0aGlzLnN0YXRlLmdyYW5hcnkgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmdyYW5hcnkgLSBkZW1hbmQpO1xuXG4gICAgICBjb25zdCByYXRpbyA9IHRoaXMuc3RhdGUuZ3JhbmFyeSAvIHRoaXMuc3RhdGUuZ3JhbmFyeUNhcGFjaXR5O1xuICAgICAgaWYgKHJhdGlvIDwgdGhpcy5zdGF0ZS5yZXNlcnZlUmF0aW9UYXJnZXQgJiYgdGhpcy5zdGF0ZS5ncmFuYXJ5ID4gMCkge1xuICAgICAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5IC0gNCk7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID09PSAnbm9uZScpIHtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJFdmVudCgnc2hvcnRhZ2UnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHQoJ2ZpcnN0X3Nob3J0YWdlJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5ncmFuYXJ5IDw9IDApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5zdGFydmF0aW9uVGlja3MgKz0gMTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnN0YWJpbGl0eSAtIDE1KTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICAgICAgeDogTEFORE1BUktTLmdyYW5hcnkueCxcbiAgICAgICAgICB5OiBMQU5ETUFSS1MuZ3JhbmFyeS55IC0gNTIsXG4gICAgICAgICAgdGV4dDogJ0dyYW5hcnkgRW1wdHkhJyxcbiAgICAgICAgICBjb2xvcjogJyNmZjliOTEnLFxuICAgICAgICB9IGFzIEZsb2F0aW5nRmVlZGJhY2spO1xuXG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnN0YXJ2YXRpb25UaWNrcyA+PSAzIHx8IHRoaXMuc3RhdGUuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RhdGUuc3RhcnZhdGlvblRpY2tzID0gMDtcbiAgICAgICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgMS41KTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3RpY2snLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcEFtYmllbnRDYXJhdmFucyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5jYXJhdmFuU3Bhd25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5jYXJhdmFuU3Bhd25UaW1lciA8PSAwICYmIHRoaXMuc3RhdGUuY2FyYXZhbnMubGVuZ3RoIDwgMikge1xuICAgICAgdGhpcy5zdGF0ZS5jYXJhdmFucy5wdXNoKHtcbiAgICAgICAgaWQ6IHRoaXMubmV4dENhcmF2YW5JZCsrLFxuICAgICAgICB0OiAwLFxuICAgICAgICBzcGVlZDogMC4wNSxcbiAgICAgICAgdG9sbFBhaWQ6IHRydWUsXG4gICAgICAgIGNhcnJpZXNHcmFpbjogdHJ1ZSxcbiAgICAgICAgbmFtZTogJ0hpZ2hsYW5kIFRyYWRlcnMnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmNhcmF2YW5TcGF3blRpbWVyID0gOTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3RhdGUuY2FyYXZhbnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMuc3RhdGUuY2FyYXZhbnNbaV0udCArPSBkdCAqIHRoaXMuc3RhdGUuY2FyYXZhbnNbaV0uc3BlZWQ7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5jYXJhdmFuc1tpXS50ID49IDEuMDIpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJhdmFucy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bnN1YkF1dG9TYXZlKSB7XG4gICAgICB0aGlzLnVuc3ViQXV0b1NhdmUoKTtcbiAgICAgIHRoaXMudW5zdWJBdXRvU2F2ZSA9IG51bGw7XG4gICAgfVxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGljaydcbiAgfCAncGxhbnQnXG4gIHwgJ2hhcnZlc3QnXG4gIHwgJ2Ftb2xlJ1xuICB8ICdjYXJhdmFuJ1xuICB8ICdtb25zb29uJ1xuICB8ICdhcmNoaXZlJ1xuICB8ICdqdWJpbGVlJ1xuICB8ICdhbGVydCc7XG5cbmV4cG9ydCBjbGFzcyBIaWdobGFuZEF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdhbW9sZV9oaWdobGFuZHNfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vaGlnaGxhbmRfYmdtLm1wMycsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9jbGljay53YXYnLFxuICAgICAgcGxhbnQ6ICdhc3NldHMvYXVkaW8vcGxhbnQud2F2JyxcbiAgICAgIGhhcnZlc3Q6ICdhc3NldHMvYXVkaW8vaGFydmVzdC53YXYnLFxuICAgICAgYW1vbGU6ICdhc3NldHMvYXVkaW8vYW1vbGUud2F2JyxcbiAgICAgIGNhcmF2YW46ICdhc3NldHMvYXVkaW8vY2FyYXZhbi53YXYnLFxuICAgICAgbW9uc29vbjogJ2Fzc2V0cy9hdWRpby9tb25zb29uLndhdicsXG4gICAgICBhcmNoaXZlOiAnYXNzZXRzL2F1ZGlvL2FyY2hpdmUud2F2JyxcbiAgICAgIGp1YmlsZWU6ICdhc3NldHMvYXVkaW8vanViaWxlZS53YXYnLFxuICAgICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vYWxlcnQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCByYXRlID0gMS4wKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyByYXRlLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEFSQ0hJVkVfVElFUlMsXG4gIENST1BTLFxuICBHTE9TU0FSWV9URVJNUyxcbiAgU0VBU09OUyxcbiAgVE9MTF9DT05GSUcsXG4gIFRVVE9SSUFMX1NURVBTLFxuICBaT05FX0lORk8sXG59IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB0eXBlIHsgSGlnaGxhbmRBdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBIaWdobGFuZFNpbSB9IGZyb20gJy4uL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IENvbmNlcHRXaXphcmQsIENyb3BUeXBlLCBUb2xsTGV2ZWwgfSBmcm9tICcuLi90eXBlcyc7XG5cbnR5cGUgU2VsZWN0ZWRUYXJnZXQgPVxuICB8IHsgdHlwZTogJ3Bsb3QnOyBpZDogbnVtYmVyIH1cbiAgfCB7IHR5cGU6ICdncmFuYXJ5JyB9XG4gIHwgeyB0eXBlOiAncGFzcycgfVxuICB8IHsgdHlwZTogJ2FyY2hpdmUnIH1cbiAgfCBudWxsO1xuXG50eXBlIE1vZGFsVHlwZSA9ICdub25lJyB8ICdtYXJrZXQnIHwgJ2dyYW5hcnknIHwgJ2xlZGdlcicgfCAnZ2xvc3NhcnknIHwgJ2NvbmNlcHQnIHwgJ2VuZCc7XG5cbmV4cG9ydCBjbGFzcyBPdmVybGF5VUkge1xuICBwcml2YXRlIHNpbTogSGlnaGxhbmRTaW07XG4gIHByaXZhdGUgYXVkaW86IEhpZ2hsYW5kQXVkaW87XG4gIHByaXZhdGUgc2VsZWN0ZWQ6IFNlbGVjdGVkVGFyZ2V0ID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3RpdmVNb2RhbDogTW9kYWxUeXBlID0gJ25vbmUnO1xuICBwcml2YXRlIGFjdGl2ZVdpemFyZDogQ29uY2VwdFdpemFyZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGh1ZFRocm90dGxlID0gMDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB1aUxheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLWxheWVyJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ29udGludWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlLWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHZhbEFtb2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1hbW9sZScpITtcbiAgcHJpdmF0ZSB2YWxHcmFuYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1ncmFuYXJ5JykhO1xuICBwcml2YXRlIHN0YXRHcmFuYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtZ3JhbmFyeScpITtcbiAgcHJpdmF0ZSB2YWxTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXN0YWJpbGl0eScpITtcbiAgcHJpdmF0ZSB2YWxTdXJwbHVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zdXJwbHVzJykhO1xuICBwcml2YXRlIHZhbFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXllYXInKSE7XG4gIHByaXZhdGUgdmFsU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zZWFzb24nKSE7XG4gIHByaXZhdGUgdmFsRm9yZWNhc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWZvcmVjYXN0JykhO1xuICBwcml2YXRlIHZhbFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zY29yZScpITtcbiAgcHJpdmF0ZSB2YWxSZWFkeUNvdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1yZWFkeS1jb3VudCcpITtcblxuICBwcml2YXRlIGV2ZW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcbiAgcHJpdmF0ZSBpbnNwZWN0b3JDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3BlY3Rvci1jYXJkJykhO1xuICBwcml2YXRlIHR1dG9yaWFsQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1jYXJkJykhO1xuXG4gIHByaXZhdGUgYnRuSGFydmVzdEFsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGFydmVzdC1hbGwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NYXJrZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1hcmtldCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkdyYW5hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdyYW5hcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5MZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlZGdlcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIG1vZGFsQmFja2Ryb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtYmFja2Ryb3AnKSE7XG4gIHByaXZhdGUgbW9kYWxUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC10aXRsZScpITtcbiAgcHJpdmF0ZSBtb2RhbEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtYm9keScpITtcbiAgcHJpdmF0ZSBtb2RhbEZvb3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1mb290ZXInKSE7XG4gIHByaXZhdGUgbW9kYWxDbG9zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogSGlnaGxhbmRTaW0sIGF1ZGlvOiBIaWdobGFuZEF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyQWxsKCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0aWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5odWRUaHJvdHRsZSsrO1xuICAgICAgaWYgKHRoaXMuaHVkVGhyb3R0bGUgJSA4ID09PSAwKSB7XG4gICAgICAgIHRoaXMucmVuZGVySHVkKCk7XG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkPy50eXBlID09PSAncGxvdCcpIHtcbiAgICAgICAgICB0aGlzLnJlbmRlckluc3BlY3RvcigpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2NvbmNlcHRXaXphcmQnLCAod2l6YXJkOiBDb25jZXB0V2l6YXJkKSA9PiB7XG4gICAgICB0aGlzLm9wZW5Db25jZXB0V2l6YXJkKHdpemFyZCk7XG4gICAgfSk7XG4gIH1cblxuICBtYXJrU2NlbmVSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdTdGFydCBTdGV3YXJkc2hpcCc7XG4gICAgaWYgKHRoaXMuc2ltLmhhc1NhdmVkUnVuKSB7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICBjb25zdCBvayA9IGF3YWl0IHRoaXMuc2ltLmNvbnRpbnVlU2F2ZWRHYW1lKCk7XG4gICAgICBpZiAoIW9rKSB7XG4gICAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkhhcnZlc3RBbGwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBjb3VudCA9IHRoaXMuc2ltLmhhcnZlc3RBbGwoKTtcbiAgICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NYXJrZXQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5Nb2RhbCgnbWFya2V0Jyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdyYW5hcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICBpZiAodGhpcy5zaW0uc3RhdGUudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAgIHRoaXMuc2ltLmFkdmFuY2VUdXRvcmlhbCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5vcGVuTW9kYWwoJ2dyYW5hcnknKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTGVkZ2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuTW9kYWwoJ2xlZGdlcicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5HbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMub3Blbk1vZGFsKCdnbG9zc2FyeScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm1vZGFsQ2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMubW9kYWxCYWNrZHJvcCAmJiB0aGlzLmFjdGl2ZU1vZGFsICE9PSAnZW5kJykge1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTXV0ZUJ1dHRvbigpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICB9XG5cbiAgc2VsZWN0VGFyZ2V0KHRhcmdldDogeyB0eXBlOiAncGxvdCcgfCAnZ3JhbmFyeScgfCAncGFzcycgfCAnYXJjaGl2ZSc7IGlkPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgIGlmICh0YXJnZXQudHlwZSA9PT0gJ3Bsb3QnICYmIHR5cGVvZiB0YXJnZXQuaWQgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkID0geyB0eXBlOiAncGxvdCcsIGlkOiB0YXJnZXQuaWQgfTtcbiAgICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKCk7XG4gICAgfSBlbHNlIGlmICh0YXJnZXQudHlwZSA9PT0gJ2dyYW5hcnknKSB7XG4gICAgICBpZiAodGhpcy5zaW0uc3RhdGUudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAgIHRoaXMuc2ltLmFkdmFuY2VUdXRvcmlhbCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5vcGVuTW9kYWwoJ2dyYW5hcnknKTtcbiAgICB9IGVsc2UgaWYgKHRhcmdldC50eXBlID09PSAncGFzcycpIHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnNpbS5zdGF0ZS50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgICAgdGhpcy5zaW0uYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgICB9XG4gICAgICB0aGlzLm9wZW5Nb2RhbCgnbWFya2V0Jyk7XG4gICAgfSBlbHNlIGlmICh0YXJnZXQudHlwZSA9PT0gJ2FyY2hpdmUnKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkID0geyB0eXBlOiAnYXJjaGl2ZScgfTtcbiAgICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuQ29uY2VwdFdpemFyZCh3aXphcmQ6IENvbmNlcHRXaXphcmQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVNb2RhbCA9PT0gJ2VuZCcpIHJldHVybjtcbiAgICB0aGlzLmFjdGl2ZVdpemFyZCA9IHdpemFyZDtcbiAgICB0aGlzLm9wZW5Nb2RhbCgnY29uY2VwdCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuTW9kYWwodHlwZTogTW9kYWxUeXBlKTogdm9pZCB7XG4gICAgY29uc3Qgd2FzT3BlbiA9IHRoaXMuYWN0aXZlTW9kYWwgIT09ICdub25lJztcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gdHlwZTtcbiAgICBpZiAoIXdhc09wZW4pIHtcbiAgICAgIHRoaXMuc2ltLnNldE1vZGFsUGF1c2VkKHRydWUpO1xuICAgIH1cbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5yZW5kZXJNb2RhbCgpO1xuICB9XG5cbiAgY2xvc2VNb2RhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVNb2RhbCA9PT0gJ25vbmUnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdlbmQnKSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdub25lJztcbiAgICB0aGlzLmFjdGl2ZVdpemFyZCA9IG51bGw7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2ltLnNldE1vZGFsUGF1c2VkKGZhbHNlKTtcbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgcmVuZGVyQWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcblxuICAgIGlmIChzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgdGhpcy5yZW5kZXJIdWQoKTtcbiAgICB0aGlzLnJlbmRlclR1dG9yaWFsKCk7XG4gICAgdGhpcy5yZW5kZXJJbnNwZWN0b3IoKTtcblxuICAgIGlmIChzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHMuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ2VuZCc7XG4gICAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZU1vZGFsICE9PSAnbm9uZScpIHtcbiAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckh1ZCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3Qgc2Vhc29uSW5mbyA9IFNFQVNPTlNbcy5zZWFzb25JbmRleF07XG4gICAgY29uc3QgbmV4dFNlYXNvbiA9IFNFQVNPTlNbKHMuc2Vhc29uSW5kZXggKyAxKSAlIFNFQVNPTlMubGVuZ3RoXTtcblxuICAgIHRoaXMudmFsQW1vbGUudGV4dENvbnRlbnQgPSBgJHtNYXRoLmZsb29yKHMuYW1vbGUpfWA7XG4gICAgdGhpcy52YWxHcmFuYXJ5LnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihzLmdyYW5hcnkpfS8ke3MuZ3JhbmFyeUNhcGFjaXR5fWA7XG4gICAgY29uc3QgcmF0aW8gPSBzLmdyYW5hcnkgLyBzLmdyYW5hcnlDYXBhY2l0eTtcbiAgICB0aGlzLnN0YXRHcmFuYXJ5LmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCByYXRpbyA8IHMucmVzZXJ2ZVJhdGlvVGFyZ2V0KTtcblxuICAgIHRoaXMudmFsU3RhYmlsaXR5LnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzLnN0YWJpbGl0eSl9JWA7XG4gICAgY29uc3QgdG90YWxTdXJwbHVzID0gcy5zdG9ja3BpbGUuY29mZmVlICsgcy5zdG9ja3BpbGUudGVmZiArIHMuc3RvY2twaWxlLmJhcmxleTtcbiAgICB0aGlzLnZhbFN1cnBsdXMudGV4dENvbnRlbnQgPSBgJHt0b3RhbFN1cnBsdXN9YDtcblxuICAgIHRoaXMudmFsWWVhci50ZXh0Q29udGVudCA9IGBZciAke3MueWVhcn0vJHtzLm1heFllYXJzfWA7XG4gICAgdGhpcy52YWxTZWFzb24udGV4dENvbnRlbnQgPSBzZWFzb25JbmZvLnNob3J0TmFtZTtcblxuICAgIGlmIChzLmFyY2hpdmVUaWVyID49IDEpIHtcbiAgICAgIHRoaXMudmFsRm9yZWNhc3QudGV4dENvbnRlbnQgPSBgTmV4dDogJHtuZXh0U2Vhc29uLnNob3J0TmFtZX1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnZhbEZvcmVjYXN0LnRleHRDb250ZW50ID0gJ05lZWQgQXJjaGl2ZSBMdi4xJztcbiAgICB9XG5cbiAgICB0aGlzLnZhbFNjb3JlLnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihzLnNjb3JlKX1gO1xuXG4gICAgY29uc3QgcmVhZHlDb3VudCA9IHMucGxvdHMuZmlsdGVyKChwKSA9PiBwLnJlYWR5KS5sZW5ndGg7XG4gICAgdGhpcy52YWxSZWFkeUNvdW50LnRleHRDb250ZW50ID0gYCR7cmVhZHlDb3VudH1gO1xuICAgIHRoaXMuYnRuSGFydmVzdEFsbC5kaXNhYmxlZCA9IHJlYWR5Q291bnQgPT09IDA7XG5cbiAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gYCR7cy5zcGVlZE11bHRpcGxpZXJ9eGA7XG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHMucGF1c2VkID8gJ1Jlc3VtZScgOiAnUGF1c2UnO1xuXG4gICAgaWYgKHMuYWN0aXZlRXZlbnQgIT09ICdub25lJyAmJiBzLmV2ZW50TGFiZWwpIHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIudGV4dENvbnRlbnQgPSBzLmV2ZW50TGFiZWw7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTmFtZSA9IGBpbnRlcmFjdGl2ZSAke3MuYWN0aXZlRXZlbnR9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc05hbWUgPSAnaGlkZGVuIGludGVyYWN0aXZlJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBpZiAoIXMudHV0b3JpYWxBY3RpdmUgfHwgcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy50dXRvcmlhbENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3MudHV0b3JpYWxTdGVwXSB8fCBUVVRPUklBTF9TVEVQU1swXTtcbiAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBjb25zdCBpc0xhc3QgPSBzLnR1dG9yaWFsU3RlcCA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxO1xuXG4gICAgdGhpcy50dXRvcmlhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInR1dC1zdGVwXCI+U3Rld2FyZCBHdWlkZSBcdTIwMjIgU3RlcCAke3N0ZXAuaW5kZXggKyAxfSBvZiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH08L2Rpdj5cbiAgICAgIDxoND4ke3N0ZXAudGl0bGV9PC9oND5cbiAgICAgIDxwPiR7c3RlcC5ib2R5fTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dXQtZm9vdGVyXCI+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJidG5cIiBpZD1cInR1dC1za2lwXCI+U2tpcCBHdWlkZTwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJ0dXQtbmV4dFwiPiR7aXNMYXN0ID8gJ0ZpbmlzaCBHdWlkZScgOiAnTmV4dCBUaXAnfTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMudHV0b3JpYWxDYXJkLnF1ZXJ5U2VsZWN0b3IoJyN0dXQtc2tpcCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy50dXRvcmlhbENhcmQucXVlcnlTZWxlY3RvcignI3R1dC1uZXh0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckluc3BlY3RvcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2VsZWN0ZWQgfHwgdGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICBpZiAodGhpcy5zZWxlY3RlZC50eXBlID09PSAncGxvdCcpIHtcbiAgICAgIGNvbnN0IHNlbGVjdGVkUGxvdElkID0gdGhpcy5zZWxlY3RlZC5pZDtcbiAgICAgIGNvbnN0IHBsb3QgPSBzLnBsb3RzLmZpbmQoKHApID0+IHAuaWQgPT09IHNlbGVjdGVkUGxvdElkKTtcbiAgICAgIGlmICghcGxvdCkge1xuICAgICAgICB0aGlzLmluc3BlY3RvckNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgem9uZSA9IFpPTkVfSU5GT1twbG90LnpvbmVdO1xuICAgICAgdGhpcy5pbnNwZWN0b3JDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgICBpZiAocGxvdC5jcm9wKSB7XG4gICAgICAgIGNvbnN0IGluZm8gPSBDUk9QU1twbG90LmNyb3BdO1xuICAgICAgICBjb25zdCBwY3QgPSBNYXRoLnJvdW5kKHBsb3QucHJvZ3Jlc3MgKiAxMDApO1xuICAgICAgICB0aGlzLmluc3BlY3RvckNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxoMz4ke3Bsb3QubmFtZX0gPGJ1dHRvbiBjbGFzcz1cImJ0blwiIGlkPVwiaW5zcC1jbG9zZVwiIHN0eWxlPVwibWluLWhlaWdodDozMnB4O3BhZGRpbmc6NHB4IDlweDtcIj5cdTI3MTU8L2J1dHRvbj48L2gzPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0b3ItbWV0YVwiPjxzdHJvbmc+JHt6b25lLm5hbWV9PC9zdHJvbmc+ICgke3pvbmUuYWx0aXR1ZGV9KSBcdTIwMjIgR3Jvd2luZyAke2luZm8ubmFtZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZ3Jlc3MtYmFyXCI+PGRpdiBjbGFzcz1cInByb2dyZXNzLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cGN0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLXRvcDo4cHg7Zm9udC1zaXplOjEzcHg7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5cbiAgICAgICAgICAgICR7cGxvdC5yZWFkeSA/ICdSZWFkeSBmb3IgaGFydmVzdCEnIDogYEdyb3d0aDogJHtwY3R9JSR7cGxvdC53YXRlclN0cmVzcyA/ICcgKFNsb3dlZCBieSBLaXJlbXQgZmxvb2QpJyA6ICcnfWB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgJHtwbG90LnJlYWR5ID8gYDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImluc3AtaGFydmVzdFwiIHN0eWxlPVwibWFyZ2luLXRvcDoxMHB4O3dpZHRoOjEwMCU7XCI+SGFydmVzdCAke2luZm8ubmFtZX08L2J1dHRvbj5gIDogJyd9XG4gICAgICAgIGA7XG5cbiAgICAgICAgdGhpcy5pbnNwZWN0b3JDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNpbnNwLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWQgPSBudWxsO1xuICAgICAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5xdWVyeVNlbGVjdG9yKCcjaW5zcC1oYXJ2ZXN0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2ltLmhhcnZlc3RQbG90KHBsb3QuaWQpO1xuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGNyb3BPcmRlcjogQ3JvcFR5cGVbXSA9IFsnY29mZmVlJywgJ3RlZmYnLCAnYmFybGV5J107XG4gICAgICAgIGNvbnN0IGJ1dHRvbnNIdG1sID0gY3JvcE9yZGVyXG4gICAgICAgICAgLm1hcCgoYykgPT4ge1xuICAgICAgICAgICAgY29uc3QgaW5mbyA9IENST1BTW2NdO1xuICAgICAgICAgICAgY29uc3QgaXNJZGVhbCA9IGluZm8uaWRlYWxab25lID09PSBwbG90LnpvbmU7XG4gICAgICAgICAgICBjb25zdCBhZmZvcmRhYmxlID0gcy5hbW9sZSA+PSBpbmZvLnNlZWRDb3N0O1xuICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNyb3AtY2hvaWNlICR7aXNJZGVhbCA/ICdpZGVhbCcgOiAnJ31cIiBkYXRhLXBsYW50PVwiJHtjfVwiICR7YWZmb3JkYWJsZSA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcm9wLW5hbWVcIj4ke2luZm8ubmFtZX0gJHtpc0lkZWFsID8gJzxzcGFuIGNsYXNzPVwiYmFkZ2VcIj5JZGVhbCArNDAlPC9zcGFuPicgOiAnJ308L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcm9wLWRlc2NcIj4ke2luZm8uZ3JhbmFyeVZhbHVlID4gMCA/IGArJHtpbmZvLmdyYW5hcnlWYWx1ZX0gR3JhbmFyeSBcdTIwMjIgYCA6ICcnfVNlbGxzIH4ke3RoaXMuc2ltLmdldENyb3BNYXJrZXRQcmljZShjKX0gQW1vbGU8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPiR7aW5mby5zZWVkQ29zdH0gQW1vbGU8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICBgO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgLmpvaW4oJycpO1xuXG4gICAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPGgzPiR7cGxvdC5uYW1lfSA8YnV0dG9uIGNsYXNzPVwiYnRuXCIgaWQ9XCJpbnNwLWNsb3NlXCIgc3R5bGU9XCJtaW4taGVpZ2h0OjMycHg7cGFkZGluZzo0cHggOXB4O1wiPlx1MjcxNTwvYnV0dG9uPjwvaDM+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3Rvci1tZXRhXCI+PHN0cm9uZz4ke3pvbmUubmFtZX08L3N0cm9uZz4gKCR7em9uZS5hbHRpdHVkZX0pIFx1MjAxNCAke3pvbmUuY2xpbWF0ZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdG9yLWFjdGlvbnNcIj4ke2J1dHRvbnNIdG1sfTwvZGl2PlxuICAgICAgICBgO1xuXG4gICAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5xdWVyeVNlbGVjdG9yKCcjaW5zcC1jbG9zZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkID0gbnVsbDtcbiAgICAgICAgICB0aGlzLmluc3BlY3RvckNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmluc3BlY3RvckNhcmQucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtcGxhbnRdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGNyb3AgPSBlbC5nZXRBdHRyaWJ1dGUoJ2RhdGEtcGxhbnQnKSBhcyBDcm9wVHlwZTtcbiAgICAgICAgICAgIHRoaXMuc2ltLnBsYW50UGxvdChwbG90LmlkLCBjcm9wKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWQudHlwZSA9PT0gJ2FyY2hpdmUnKSB7XG4gICAgICBjb25zdCBjdXJyZW50ID0gQVJDSElWRV9USUVSU1tzLmFyY2hpdmVUaWVyXTtcbiAgICAgIGNvbnN0IG5leHQgPSBBUkNISVZFX1RJRVJTW3MuYXJjaGl2ZVRpZXIgKyAxXTtcbiAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgICAgdGhpcy5pbnNwZWN0b3JDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGgzPlJvY2stSGV3biBBcmNoaXZlIDxidXR0b24gY2xhc3M9XCJidG5cIiBpZD1cImluc3AtY2xvc2VcIiBzdHlsZT1cIm1pbi1oZWlnaHQ6MzJweDtwYWRkaW5nOjRweCA5cHg7XCI+XHUyNzE1PC9idXR0b24+PC9oMz5cbiAgICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3Rvci1tZXRhXCI+XG4gICAgICAgICAgPHN0cm9uZz5UaWVyICR7cy5hcmNoaXZlVGllcn0vMzogJHtjdXJyZW50Lm5hbWV9PC9zdHJvbmc+PGJyLz5cbiAgICAgICAgICAke2N1cnJlbnQuYmVuZWZpdH1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICR7XG4gICAgICAgICAgbmV4dFxuICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cInZvY2FiLWNhbGxvdXRcIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206MTBweDtcIj5cbiAgICAgICAgICAgICAgICAgPHN0cm9uZz5OZXh0IFVwZ3JhZGU6ICR7bmV4dC5uYW1lfSAoJHtuZXh0LmNvc3R9IEFtb2xlKTwvc3Ryb25nPjxici8+XG4gICAgICAgICAgICAgICAgICR7bmV4dC5iZW5lZml0fVxuICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJpbnNwLXVwZ3JhZGVcIiBzdHlsZT1cIndpZHRoOjEwMCU7XCIgJHtzLmFtb2xlID49IG5leHQuY29zdCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgICAgIFByZXNlcnZlIE1hbnVzY3JpcHRzICgke25leHQuY29zdH0gQW1vbGUpXG4gICAgICAgICAgICAgICA8L2J1dHRvbj5gXG4gICAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwidm9jYWItY2FsbG91dFwiPkFsbCBSb3lhbCBIaWdobGFuZCBBbG1hbmFjIG1hbnVzY3JpcHRzIGFyZSBwcmVzZXJ2ZWQhPC9kaXY+YFxuICAgICAgICB9XG4gICAgICBgO1xuXG4gICAgICB0aGlzLmluc3BlY3RvckNhcmQucXVlcnlTZWxlY3RvcignI2luc3AtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWQgPSBudWxsO1xuICAgICAgICB0aGlzLmluc3BlY3RvckNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5xdWVyeVNlbGVjdG9yKCcjaW5zcC11cGdyYWRlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS51cGdyYWRlQXJjaGl2ZSgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgdGhpcy5tb2RhbENsb3NlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHRoaXMuYWN0aXZlTW9kYWwgPT09ICdlbmQnKTtcblxuICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsID09PSAnY29uY2VwdCcgJiYgdGhpcy5hY3RpdmVXaXphcmQpIHtcbiAgICAgIGNvbnN0IHcgPSB0aGlzLmFjdGl2ZVdpemFyZDtcbiAgICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IHcudGl0bGU7XG4gICAgICB0aGlzLm1vZGFsQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1leWVicm93XCIgc3R5bGU9XCJtYXJnaW4tYm90dG9tOjhweDtcIj4ke3cuZXllYnJvd308L2Rpdj5cbiAgICAgICAgPHAgc3R5bGU9XCJtYXJnaW4tdG9wOjA7XCI+JHt3LmJvZHl9PC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidm9jYWItY2FsbG91dFwiPlxuICAgICAgICAgIDxzdHJvbmc+S2V5IFRlcm0gXHUyMDE0ICR7dy52b2NhYlRlcm19Ojwvc3Ryb25nPiAke3cudm9jYWJEZWZ9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbi10b3A6MTJweDtmb250LXNpemU6MTMuNXB4O2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+PGVtPiR7dy5yZWFsV29ybGRUaXB9PC9lbT48L3A+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwid2l6LW9rXCI+R290IEl0IFx1MjAxNCBDb250aW51ZTwvYnV0dG9uPmA7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLnF1ZXJ5U2VsZWN0b3IoJyN3aXotb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5hY3RpdmVNb2RhbCA9PT0gJ21hcmtldCcpIHtcbiAgICAgIGNvbnN0IG5leHRTZWFzb24gPSBTRUFTT05TWyhzLnNlYXNvbkluZGV4ICsgMSkgJSBTRUFTT05TLmxlbmd0aF07XG4gICAgICBjb25zdCB0b2xsQnRucyA9IChbJ2xvdycsICdmYWlyJywgJ2hpZ2gnXSBhcyBUb2xsTGV2ZWxbXSlcbiAgICAgICAgLm1hcCgobHZsKSA9PiB7XG4gICAgICAgICAgY29uc3QgY2ZnID0gVE9MTF9DT05GSUdbbHZsXTtcbiAgICAgICAgICBjb25zdCBhY3RpdmUgPSBzLnRvbGxMZXZlbCA9PT0gbHZsO1xuICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuICR7YWN0aXZlID8gJ2J0bi1wcmltYXJ5JyA6ICcnfVwiIGRhdGEtdG9sbD1cIiR7bHZsfVwiIHN0eWxlPVwiZmxleDoxO2ZsZXgtZGlyZWN0aW9uOmNvbHVtbjtoZWlnaHQ6YXV0bztwYWRkaW5nOjhweDtcIj5cbiAgICAgICAgICAgICAgPHNwYW4+JHtjZmcubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4O2ZvbnQtd2VpZ2h0OjQwMDtvcGFjaXR5OjAuOTtcIj4ke2x2bCA9PT0gJ2xvdycgPyAnTW9yZSBjYXJhdmFucycgOiBsdmwgPT09ICdmYWlyJyA/ICdCYWxhbmNlZCcgOiAnRmV3ZXIgY2FyYXZhbnMnfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIGA7XG4gICAgICAgIH0pXG4gICAgICAgIC5qb2luKCcnKTtcblxuICAgICAgY29uc3QgY3JvcFJvd3MgPSAoWydjb2ZmZWUnLCAndGVmZicsICdiYXJsZXknXSBhcyBDcm9wVHlwZVtdKVxuICAgICAgICAubWFwKChjKSA9PiB7XG4gICAgICAgICAgY29uc3QgaW5mbyA9IENST1BTW2NdO1xuICAgICAgICAgIGNvbnN0IHF0eSA9IHMuc3RvY2twaWxlW2NdO1xuICAgICAgICAgIGNvbnN0IHByaWNlID0gdGhpcy5zaW0uZ2V0Q3JvcE1hcmtldFByaWNlKGMpO1xuICAgICAgICAgIGNvbnN0IG5leHRQcmljZSA9IE1hdGgucm91bmQoaW5mby5iYXNlUHJpY2UgKiBuZXh0U2Vhc29uLnByaWNlTXVsdGlwbGllcltjXSk7XG4gICAgICAgICAgY29uc3QgdHJlbmRIdG1sID1cbiAgICAgICAgICAgIHMuYXJjaGl2ZVRpZXIgPj0gMlxuICAgICAgICAgICAgICA/IGA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2NvbG9yOnZhcigtLWVtZXJhbGQtZGFyayk7XCI+TmV4dCBzZWFzb246IH4ke25leHRQcmljZX0gQW1vbGU8L3NwYW4+YFxuICAgICAgICAgICAgICA6IGA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+QXJjaGl2ZSBMdi4yIHVubG9ja3MgdHJlbmQ8L3NwYW4+YDtcbiAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIiBzdHlsZT1cImRpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47Z2FwOjEwcHg7ZmxleC13cmFwOndyYXA7XCI+XG4gICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgPHN0cm9uZz4ke2luZm8ubmFtZX0gKFN0b2NrOiAke3F0eX0pPC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPGRpdj5DdXJyZW50IFByaWNlOiA8c3Ryb25nPiR7cHJpY2V9IEFtb2xlPC9zdHJvbmc+ICR7cy5hY3RpdmVFdmVudCA9PT0gJ2p1YmlsZWUnID8gJzxzcGFuIGNsYXNzPVwiYmFkZ2VcIj5KdWJpbGVlICs1MCU8L3NwYW4+JyA6ICcnfTwvZGl2PlxuICAgICAgICAgICAgICAgICR7dHJlbmRIdG1sfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6NnB4O1wiPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdvbGRcIiBkYXRhLXNlbGw9XCIke2N9XCIgZGF0YS1xdHk9XCIxXCIgJHtxdHkgPj0gMSA/ICcnIDogJ2Rpc2FibGVkJ30+U2VsbCAxPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtc2VsbD1cIiR7Y31cIiBkYXRhLXF0eT1cIiR7cXR5fVwiICR7cXR5ID49IDEgPyAnJyA6ICdkaXNhYmxlZCd9PlNlbGwgQWxsPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgYDtcbiAgICAgICAgfSlcbiAgICAgICAgLmpvaW4oJycpO1xuXG4gICAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnQ2FyYXZhbiBUcmFkZSAmIFBhc3MgVG9sbHMnO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgICAke1xuICAgICAgICAgIHMucGFzc0Jsb2NrZWRcbiAgICAgICAgICAgID8gYDxkaXYgY2xhc3M9XCJ2b2NhYi1jYWxsb3V0XCIgc3R5bGU9XCJib3JkZXItbGVmdC1jb2xvcjp2YXIoLS1jcmltc29uKTtiYWNrZ3JvdW5kOiNmZGU4ZTQ7bWFyZ2luLWJvdHRvbToxMnB4O1wiPlxuICAgICAgICAgICAgICAgICA8c3Ryb25nPlBhc3MgUm9ja3NsaWRlIEFjdGl2ZSE8L3N0cm9uZz4gQ2FyYXZhbnMgYXJlIHNsb3dlZCBieSA1NSUuXG4gICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJtYXJnaW4tdG9wOjhweDtcIj5cbiAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1kYW5nZXJcIiBpZD1cImJ0bi1jbGVhci1wYXNzXCIgJHtzLmFtb2xlID49IDE1ID8gJycgOiAnZGlzYWJsZWQnfT5DbGVhciBQYXNzICgxNSBBbW9sZSk8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgPGgzIHN0eWxlPVwiZm9udC1mYW1pbHk6dmFyKC0tZm9udC1kaXNwbGF5KTttYXJnaW46MCAwIDZweCAwO1wiPlN0b25lLUFyY2ggUGFzcyBUb2xsIFJhdGU8L2gzPlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2dhcDo4cHg7bWFyZ2luLWJvdHRvbToxNHB4O2ZsZXgtd3JhcDp3cmFwO1wiPiR7dG9sbEJ0bnN9PC9kaXY+XG4gICAgICAgIDxoMyBzdHlsZT1cImZvbnQtZmFtaWx5OnZhcigtLWZvbnQtZGlzcGxheSk7bWFyZ2luOjAgMCA4cHggMDtcIj5TZWxsIFN1cnBsdXMgQ3JvcHMgZm9yIEFtb2xlPC9oMz5cbiAgICAgICAgJHtjcm9wUm93c31cbiAgICAgIGA7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLmlubmVySFRNTCA9IGA8YnV0dG9uIGNsYXNzPVwiYnRuXCIgaWQ9XCJtLWRvbmVcIj5Eb25lPC9idXR0b24+YDtcblxuICAgICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1jbGVhci1wYXNzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5jbGVhclBhc3NEaXNydXB0aW9uKCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXRvbGxdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zaW0uc2V0VG9sbExldmVsKGVsLmdldEF0dHJpYnV0ZSgnZGF0YS10b2xsJykgYXMgVG9sbExldmVsKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXNlbGxdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgY3JvcCA9IGVsLmdldEF0dHJpYnV0ZSgnZGF0YS1zZWxsJykgYXMgQ3JvcFR5cGU7XG4gICAgICAgICAgY29uc3QgcXR5ID0gTnVtYmVyKGVsLmdldEF0dHJpYnV0ZSgnZGF0YS1xdHknKSB8fCAxKTtcbiAgICAgICAgICB0aGlzLnNpbS5zZWxsQ3JvcChjcm9wLCBxdHkpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5tb2RhbEZvb3Rlci5xdWVyeVNlbGVjdG9yKCcjbS1kb25lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZU1vZGFsKCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsID09PSAnZ3JhbmFyeScpIHtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQoKHMuZ3JhbmFyeSAvIHMuZ3JhbmFyeUNhcGFjaXR5KSAqIDEwMCk7XG4gICAgICBjb25zdCBpc0xvdyA9IHBjdCA8IE1hdGgucm91bmQocy5yZXNlcnZlUmF0aW9UYXJnZXQgKiAxMDApO1xuXG4gICAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnR3JhbmFyeSBSZXNlcnZlIFBsYW5uZXInO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbi10b3A6MDtcIj5cbiAgICAgICAgICBLZWVwIHlvdXIgPHN0cm9uZz5SZXNlcnZlIFJhdGlvPC9zdHJvbmc+IGF0IG9yIGFib3ZlIDxzdHJvbmc+MzAlPC9zdHJvbmc+IHRvIHByb3RlY3QgaGlnaGxhbmQgZmFtaWxpZXMgZHVyaW5nIG1vbnNvb25zIGFuZCBjYXJhdmFuIGRlbGF5cy5cbiAgICAgICAgPC9wPlxuICAgICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLWJvdHRvbToxMnB4O1wiPlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47bWFyZ2luLWJvdHRvbTo1cHg7Zm9udC13ZWlnaHQ6NzAwO1wiPlxuICAgICAgICAgICAgPHNwYW4+Q3VycmVudCBHcmFpbiBSZXNlcnZlOiAke01hdGguZmxvb3Iocy5ncmFuYXJ5KX0gLyAke3MuZ3JhbmFyeUNhcGFjaXR5fTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiY29sb3I6JHtpc0xvdyA/ICd2YXIoLS1jcmltc29uKScgOiAndmFyKC0tZW1lcmFsZC1kYXJrKSd9XCI+JHtwY3R9JSAoJHtpc0xvdyA/ICdCZWxvdyBTYWZlIFJhdGlvIScgOiAnSGVhbHRoeSd9KTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZ3Jlc3MtYmFyXCI+PGRpdiBjbGFzcz1cInByb2dyZXNzLWZpbGwgJHtpc0xvdyA/ICd3YXJuJyA6ICcnfVwiIHN0eWxlPVwid2lkdGg6JHtwY3R9JVwiPjwvZGl2PjwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICAgIDxzdHJvbmc+U3RvcmUgSGFydmVzdGVkIEdyYWluPC9zdHJvbmc+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwO21hcmdpbi10b3A6NnB4O1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiZ3Itc3RvcmUtdGVmZlwiICR7cy5zdG9ja3BpbGUudGVmZiA+IDAgJiYgcy5ncmFuYXJ5IDwgcy5ncmFuYXJ5Q2FwYWNpdHkgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgICBTdG9yZSAxIFRlZmYgKCsxOCBGb29kKSBcdTIwMjIgSGF2ZSAke3Muc3RvY2twaWxlLnRlZmZ9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImdyLXN0b3JlLWJhcmxleVwiICR7cy5zdG9ja3BpbGUuYmFybGV5ID4gMCAmJiBzLmdyYW5hcnkgPCBzLmdyYW5hcnlDYXBhY2l0eSA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgIFN0b3JlIDEgQmFybGV5ICgrMTYgRm9vZCkgXHUyMDIyIEhhdmUgJHtzLnN0b2NrcGlsZS5iYXJsZXl9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgICA8c3Ryb25nPkVtZXJnZW5jeSBXb3JrZmxvd3M8L3N0cm9uZz5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2dhcDo4cHg7ZmxleC13cmFwOndyYXA7bWFyZ2luLXRvcDo2cHg7XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1nb2xkXCIgaWQ9XCJnci1idXktcmVsaWVmXCIgJHtzLmFtb2xlID49IDE4ICYmIHMuZ3JhbmFyeSA8IHMuZ3JhbmFyeUNhcGFjaXR5ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICAgQnV5IFJlbGllZiBHcmFpbiAoKzI4IEZvb2QgZm9yIDE4IEFtb2xlKVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuXCIgaWQ9XCJnci1kaXN0cmlidXRlXCIgJHtzLmdyYW5hcnkgPj0gMTUgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgICBEaXN0cmlidXRlIEVtZXJnZW5jeSBSYXRpb25zICgtMTUgRm9vZCwgKzE0JSBTdGFiaWxpdHkpXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSBgPGJ1dHRvbiBjbGFzcz1cImJ0blwiIGlkPVwibS1kb25lXCI+RG9uZTwvYnV0dG9uPmA7XG5cbiAgICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3IoJyNnci1zdG9yZS10ZWZmJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5zdG9yZUdyYWluSW5HcmFuYXJ5KCd0ZWZmJyk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3IoJyNnci1zdG9yZS1iYXJsZXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnN0b3JlR3JhaW5JbkdyYW5hcnkoJ2JhcmxleScpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLm1vZGFsQm9keS5xdWVyeVNlbGVjdG9yKCcjZ3ItYnV5LXJlbGllZicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uYnV5RW1lcmdlbmN5R3JhaW4oKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvcignI2dyLWRpc3RyaWJ1dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLmRpc3RyaWJ1dGVFbWVyZ2VuY3lSYXRpb25zKCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubW9kYWxGb290ZXIucXVlcnlTZWxlY3RvcignI20tZG9uZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VNb2RhbCgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5hY3RpdmVNb2RhbCA9PT0gJ2xlZGdlcicpIHtcbiAgICAgIGNvbnN0IG5ldCA9IHMudG90YWxJbmNvbWUgLSBzLnRvdGFsRXhwZW5zZTtcbiAgICAgIGNvbnN0IHJvd3MgPSBzLmxlZGdlclxuICAgICAgICAuc2xpY2UoMCwgMTQpXG4gICAgICAgIC5tYXAoXG4gICAgICAgICAgKGUpID0+IGBcbiAgICAgICAgICA8dHI+XG4gICAgICAgICAgICA8dGQ+WXIgJHtlLnllYXJ9ICR7ZS5zZWFzb24udG9VcHBlckNhc2UoKX08L3RkPlxuICAgICAgICAgICAgPHRkPiR7ZS5sYWJlbH08L3RkPlxuICAgICAgICAgICAgPHRkIGNsYXNzPVwiJHtlLmFtb3VudCA+PSAwID8gJ2xlZGdlci1wb3MnIDogJ2xlZGdlci1uZWcnfVwiPiR7ZS5hbW91bnQgPj0gMCA/ICcrJyA6ICcnfSR7ZS5hbW91bnR9IEFtb2xlPC90ZD5cbiAgICAgICAgICA8L3RyPlxuICAgICAgICBgLFxuICAgICAgICApXG4gICAgICAgIC5qb2luKCcnKTtcblxuICAgICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gJ1Byb3ZpbmNpYWwgQW1vbGUgTGVkZ2VyJztcbiAgICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDMsMWZyKTtnYXA6OHB4O21hcmdpbi1ib3R0b206MTJweDtcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiIHN0eWxlPVwibWFyZ2luOjA7dGV4dC1hbGlnbjpjZW50ZXI7XCI+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5Ub3RhbCBJbmNvbWU8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWRnZXItcG9zXCIgc3R5bGU9XCJmb250LXNpemU6MThweDtcIj4rJHtzLnRvdGFsSW5jb21lfTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtXCIgc3R5bGU9XCJtYXJnaW46MDt0ZXh0LWFsaWduOmNlbnRlcjtcIj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTJweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO1wiPlRvdGFsIEV4cGVuc2VzPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLW5lZ1wiIHN0eWxlPVwiZm9udC1zaXplOjE4cHg7XCI+LSR7cy50b3RhbEV4cGVuc2V9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIiBzdHlsZT1cIm1hcmdpbjowO3RleHQtYWxpZ246Y2VudGVyO1wiPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+TmV0IFRyZWFzdXJ5PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjE4cHg7Zm9udC13ZWlnaHQ6NzAwO1wiPiR7bmV0fSBBbW9sZTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHRhYmxlIGNsYXNzPVwibGVkZ2VyLXRhYmxlXCI+XG4gICAgICAgICAgPHRoZWFkPjx0cj48dGg+RGF0ZTwvdGg+PHRoPlRyYW5zYWN0aW9uPC90aD48dGg+QW1vbGU8L3RoPjwvdHI+PC90aGVhZD5cbiAgICAgICAgICA8dGJvZHk+JHtyb3dzfTwvdGJvZHk+XG4gICAgICAgIDwvdGFibGU+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSBgPGJ1dHRvbiBjbGFzcz1cImJ0blwiIGlkPVwibS1kb25lXCI+RG9uZTwvYnV0dG9uPmA7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLnF1ZXJ5U2VsZWN0b3IoJyNtLWRvbmUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNsb3NlTW9kYWwoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdnbG9zc2FyeScpIHtcbiAgICAgIGNvbnN0IGl0ZW1zID0gR0xPU1NBUllfVEVSTVMubWFwKFxuICAgICAgICAoZykgPT4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICAgIDxzdHJvbmc+JHtnLnRlcm19PC9zdHJvbmc+XG4gICAgICAgICAgPGRpdj4ke2cucGxhaW5EZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsLXdvcmxkXCI+PGVtPlJlYWwtd29ybGQgY29ubmVjdGlvbjo8L2VtPiAke2cucmVhbFdvcmxkTGlua308L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgLFxuICAgICAgKS5qb2luKCcnKTtcblxuICAgICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gJ0hpZ2hsYW5kIFN0ZXdhcmQgR2xvc3NhcnkgKEtcdTIwMTMxMiBHdWlkZSknO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gaXRlbXM7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLmlubmVySFRNTCA9IGA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJtLWRvbmVcIj5DbG9zZSBHbG9zc2FyeTwvYnV0dG9uPmA7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLnF1ZXJ5U2VsZWN0b3IoJyNtLWRvbmUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNsb3NlTW9kYWwoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdlbmQnKSB7XG4gICAgICBjb25zdCB3b24gPSBzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknO1xuICAgICAgY29uc3Qgc2VhbCA9IHMuc2NvcmUgPj0gMTIwMCA/ICdHb2xkIFJveWFsIFNlYWwnIDogcy5zY29yZSA+PSA3NTAgPyAnU2lsdmVyIFN0ZXdhcmQgU2VhbCcgOiAnQnJvbnplIEhpZ2hsYW5kIFNlYWwnO1xuICAgICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gd29uID8gJ0hpZ2hsYW5kIFByb3ZpbmNlIFRocml2ZWQhJyA6ICdHcmFuYXJ5IERlcGxldGVkIFx1MjAxNCBSZWNvdmVyeSBOZWVkZWQnO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gd29uXG4gICAgICAgID8gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1leWVicm93XCIgc3R5bGU9XCJtYXJnaW4tYm90dG9tOjhweDtcIj4zIFllYXJzIENvbXBsZXRlZCBcdTIwMjIgJHtzZWFsfTwvZGl2PlxuICAgICAgICAgIDxwPkNvbmdyYXR1bGF0aW9ucywgU3Rld2FyZCEgWW91IGd1aWRlZCB5b3VyIEV0aGlvcGlhbiBoaWdobGFuZCBwcm92aW5jZSBhY3Jvc3MgdGhyZWUgZnVsbCB5ZWFycyBvZiBtb25zb29ucywgaGFydmVzdHMsIGFuZCBjYXJhdmFuIHRyYWRlLjwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidm9jYWItY2FsbG91dFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5GaW5hbCBTY29yZTo8L3N0cm9uZz4gJHtNYXRoLmZsb29yKHMuc2NvcmUpfSAoQmVzdDogJHtNYXRoLmZsb29yKHRoaXMuc2ltLmhpZ2hTY29yZSl9KTxici8+XG4gICAgICAgICAgICA8c3Ryb25nPkFtb2xlIFRyZWFzdXJ5Ojwvc3Ryb25nPiAke01hdGguZmxvb3Iocy5hbW9sZSl9IFx1MjAyMiA8c3Ryb25nPkFyY2hpdmUgVGllcjo8L3N0cm9uZz4gJHtzLmFyY2hpdmVUaWVyfS8zIFx1MjAyMiA8c3Ryb25nPkNhcmF2YW5zIEhvc3RlZDo8L3N0cm9uZz4gJHtzLmNhcmF2YW5zUGFzc2VkfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgXG4gICAgICAgIDogYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1leWVicm93XCIgc3R5bGU9XCJtYXJnaW4tYm90dG9tOjhweDtjb2xvcjp2YXIoLS1jcmltc29uKTtcIj5GYW1pbmUgQ3Jpc2lzPC9kaXY+XG4gICAgICAgICAgPHA+WW91ciBHcmFuYXJ5IHJhbiBlbXB0eSBhbmQgZmFtaWxpZXMgZmFjZWQgYSBmb29kIHNob3J0YWdlLiBSZWFsIGhpZ2hsYW5kIHN0ZXdhcmRzIHByZXZlbnQgdGhpcyBieSBwbGFudGluZyBoYXJkeSA8c3Ryb25nPlRlZmY8L3N0cm9uZz4gYW5kIDxzdHJvbmc+QmFybGV5PC9zdHJvbmc+IG9uIE1pZC1UZXJyYWNlcyBhbmQgSGlnaCBQbGF0ZWF1cywga2VlcGluZyB0aGUgPHN0cm9uZz5SZXNlcnZlIFJhdGlvPC9zdHJvbmc+IGFib3ZlIDMwJSwgYW5kIGJ1eWluZyBlbWVyZ2VuY3kgZ3JhaW4gd2l0aCBhbW9sZS48L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLWNhbGxvdXRcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+UHJvZ3Jlc3MgUmVhY2hlZDo8L3N0cm9uZz4gWWVhciAke3MueWVhcn0sICR7U0VBU09OU1tzLnNlYXNvbkluZGV4XS5uYW1lfSBcdTIwMjIgPHN0cm9uZz5TY29yZTo8L3N0cm9uZz4gJHtNYXRoLmZsb29yKHMuc2NvcmUpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiZW5kLXJlc3RhcnRcIj5QbGF5IE5ldyBQcm92aW5jZTwvYnV0dG9uPmA7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLnF1ZXJ5U2VsZWN0b3IoJyNlbmQtcmVzdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ25vbmUnO1xuICAgICAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSh0cnVlKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFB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LFFBQVEsSUFBSSxNQUFNO0FBQUEsTUFDbEIsT0FBTyxLQUFLLE1BQU0sSUFBSSxNQUFNLEtBQUs7QUFBQSxNQUNqQyxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxJQUFJLE1BQU0sWUFBWSxFQUFFLENBQUM7QUFBQSxNQUN0RCxRQUFRLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQzFCLE9BQU8sS0FBSyxNQUFNLElBQUksTUFBTSxLQUFLO0FBQUEsTUFDakMsU0FBUyxLQUFLLE1BQU0sSUFBSSxNQUFNLE9BQU87QUFBQSxNQUNyQyxNQUFNLElBQUksTUFBTTtBQUFBLE1BQ2hCLFFBQVEsSUFBSSxNQUFNO0FBQUEsTUFDbEIsYUFBYSxJQUFJLE1BQU07QUFBQSxNQUN2QixXQUFXLEtBQUssTUFBTSxJQUFJLE1BQU0sU0FBUztBQUFBLElBQzNDO0FBRUEsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLGdCQUFnQjtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxJQUFJLElBQUk7QUFBQSxRQUNuQjtBQUNBLFdBQUcsVUFBVTtBQUFBLE1BQ2Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLE1BQU0sU0FBUztBQUNuQixXQUFHLFVBQVU7QUFBQSxNQUNmO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxNQUFNLFNBQVM7QUFDbkIsV0FBRyxVQUFVO0FBQUEsTUFDZjtBQUFBLE1BQ0EsVUFBVSxlQUFlLE9BQU87QUFDOUIsWUFBSSxhQUFhLFlBQVk7QUFBQSxNQUMvQjtBQUFBLE1BQ0EsVUFBVSxRQUFnQixNQUFnQjtBQUN4QyxlQUFPLElBQUksVUFBVSxRQUFRLElBQUk7QUFBQSxNQUNuQztBQUFBLE1BQ0EsYUFBYTtBQUNYLGVBQU8sSUFBSSxXQUFXO0FBQUEsTUFDeEI7QUFBQSxNQUNBLGlCQUFpQjtBQUNmLGVBQU8sSUFBSSxlQUFlO0FBQUEsTUFDNUI7QUFBQSxNQUNBLGFBQWEsSUFBcUI7QUFDaEMsWUFBSSxhQUFhLEVBQUU7QUFBQSxNQUNyQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
