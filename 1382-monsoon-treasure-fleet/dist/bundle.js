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

  // ../tmp/pf-build-phaser-shim-B6vxJa/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-B6vxJa/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/ChartScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/ports.ts
  var WORLD_WIDTH = 2600;
  var WORLD_HEIGHT = 1300;
  var LANDMASSES = [
    {
      name: "MING EMPIRE",
      labelPos: { x: 2210, y: 210 },
      points: [
        [1545, 0],
        [2600, 0],
        [2600, 420],
        [2480, 415],
        [2445, 365],
        [2395, 425],
        [2340, 495],
        [2265, 535],
        [2185, 555],
        [2105, 565],
        [2050, 520],
        [2025, 565],
        [2045, 650],
        [1995, 725],
        [1915, 745],
        [1865, 705],
        [1815, 685],
        [1765, 745],
        [1785, 835],
        [1825, 900],
        [1785, 935],
        [1735, 870],
        [1695, 765],
        [1660, 645],
        [1605, 545],
        [1565, 410],
        [1535, 220]
      ]
    },
    {
      name: "SUMATRA",
      labelPos: { x: 1685, y: 975 },
      points: [
        [1585, 855],
        [1645, 875],
        [1725, 945],
        [1795, 1020],
        [1815, 1075],
        [1760, 1085],
        [1685, 1025],
        [1605, 945],
        [1565, 885]
      ]
    },
    {
      name: "JAVA",
      labelPos: { x: 1965, y: 1155 },
      points: [
        [1825, 1110],
        [1925, 1118],
        [2050, 1130],
        [2130, 1150],
        [2110, 1185],
        [1990, 1180],
        [1865, 1162],
        [1810, 1140]
      ]
    },
    {
      name: "BORNEO",
      labelPos: { x: 2085, y: 890 },
      points: [
        [2015, 825],
        [2105, 795],
        [2185, 845],
        [2175, 945],
        [2095, 995],
        [2005, 965],
        [1985, 895]
      ]
    },
    {
      name: "HINDUSTAN",
      labelPos: { x: 1185, y: 400 },
      points: [
        [885, 0],
        [1545, 0],
        [1535, 220],
        [1565, 410],
        [1485, 455],
        [1420, 480],
        [1375, 535],
        [1310, 625],
        [1255, 725],
        [1195, 815],
        [1155, 825],
        [1115, 735],
        [1075, 625],
        [1035, 515],
        [975, 455],
        [905, 415],
        [845, 365],
        [855, 180]
      ]
    },
    {
      name: "CEYLON",
      labelPos: { x: 1255, y: 862 },
      points: [
        [1235, 818],
        [1272, 835],
        [1276, 875],
        [1248, 895],
        [1222, 872]
      ]
    },
    {
      name: "PERSIA & ARABIA",
      labelPos: { x: 640, y: 310 },
      points: [
        [245, 0],
        [885, 0],
        [855, 180],
        [845, 365],
        [765, 375],
        [710, 345],
        [665, 395],
        [725, 445],
        [785, 475],
        [755, 545],
        [675, 605],
        [575, 650],
        [495, 675],
        [455, 630],
        [415, 530],
        [350, 415],
        [295, 325],
        [250, 215]
      ]
    },
    {
      name: "EAST AFRICA",
      labelPos: { x: 205, y: 840 },
      points: [
        [0, 315],
        [220, 365],
        [315, 465],
        [385, 585],
        [425, 685],
        [485, 720],
        [445, 785],
        [380, 865],
        [320, 965],
        [275, 1075],
        [245, 1185],
        [225, 1300],
        [0, 1300]
      ]
    }
  ];
  var PORTS = [
    // === REGION 1: MING CHINA COAST (5 ports) ===
    {
      id: "nanjing",
      name: "Nanjing",
      region: "china",
      regionLabel: "Ming China",
      x: 2425,
      y: 350,
      water: "abundant",
      isHome: true,
      isMajorHub: true,
      specialty: "Imperial Shipyard, Porcelain & Silk",
      historicalNote: "Capital shipyard along the Yangtze River where colossal nine-masted Treasure Ships were built and provisioned.",
      trades: [
        {
          id: "nanjing_restock_porcelain",
          label: "Load Imperial Porcelain",
          giveResource: "spices",
          giveAmount: 4,
          receiveResource: "porcelain",
          receiveAmount: 10,
          bonusGoldScore: 45,
          note: "Exchange foreign spices for fresh blue-and-white Ming porcelain."
        },
        {
          id: "nanjing_restock_silk",
          label: "Load Imperial Silk",
          giveResource: "spices",
          giveAmount: 4,
          receiveResource: "silk",
          receiveAmount: 10,
          bonusGoldScore: 45,
          note: "Exchange exotic spices for woven Nanjing silk."
        }
      ]
    },
    {
      id: "taicang",
      name: "Taicang",
      region: "china",
      regionLabel: "Ming China",
      x: 2450,
      y: 415,
      water: "abundant",
      specialty: "Fleet Assembly & Rations",
      historicalNote: "Liujiagang harbor at Taicang was the gathering anchorage where fleets checked freshwater tankers before entering open sea.",
      trades: [
        {
          id: "taicang_rations",
          label: "Provision Dried Rations",
          giveResource: "porcelain",
          giveAmount: 2,
          receiveResource: "rations",
          receiveAmount: 12,
          bonusGoldScore: 15,
          note: "Stock emergency dried grains and salted provisions."
        }
      ]
    },
    {
      id: "fuzhou",
      name: "Fuzhou",
      region: "china",
      regionLabel: "Ming China",
      x: 2370,
      y: 485,
      water: "abundant",
      specialty: "Tea, Lacquerware & Timber",
      historicalNote: "At the mouth of the Min River, fleets waited here for the winter Northeast Monsoon winds to fill their sails.",
      trades: [
        {
          id: "fuzhou_rations",
          label: "Buy Voyage Rations",
          giveResource: "porcelain",
          giveAmount: 2,
          receiveResource: "rations",
          receiveAmount: 10,
          bonusGoldScore: 15,
          note: "Pack tea cakes and emergency rations."
        },
        {
          id: "fuzhou_spices",
          label: "Trade Porcelain for Tea & Spices",
          giveResource: "porcelain",
          giveAmount: 4,
          receiveResource: "spices",
          receiveAmount: 6,
          bonusGoldScore: 30,
          note: "Coastal merchants eagerly trade regional spices."
        }
      ]
    },
    {
      id: "quanzhou",
      name: "Quanzhou",
      region: "china",
      regionLabel: "Ming China",
      x: 2305,
      y: 530,
      water: "abundant",
      specialty: "Maritime Silk Hub",
      historicalNote: "Known across Asia as Zaytun, Quanzhou hosted Arab, Persian, and Indian merchants for centuries.",
      trades: [
        {
          id: "quanzhou_silk",
          label: "Trade Spices for Silk Bolts",
          giveResource: "spices",
          giveAmount: 5,
          receiveResource: "silk",
          receiveAmount: 9,
          bonusGoldScore: 35,
          note: "Restock silk for western diplomatic parleys."
        },
        {
          id: "quanzhou_spice",
          label: "Trade Porcelain for Spices",
          giveResource: "porcelain",
          giveAmount: 4,
          receiveResource: "spices",
          receiveAmount: 7,
          bonusGoldScore: 35,
          note: "Swap blue-and-white ceramics for fragrant spices."
        }
      ]
    },
    {
      id: "guangzhou",
      name: "Guangzhou",
      region: "china",
      regionLabel: "Ming China",
      x: 2170,
      y: 565,
      water: "abundant",
      isMajorHub: true,
      specialty: "Canton Ceramics & Provisioning",
      historicalNote: "Southern gateway of the Maritime Silk Road with deep anchorages and abundant river freshwater.",
      trades: [
        {
          id: "guangzhou_porcelain",
          label: "Restock Export Porcelain",
          giveResource: "spices",
          giveAmount: 5,
          receiveResource: "porcelain",
          receiveAmount: 11,
          bonusGoldScore: 40,
          note: "Refill porcelain holds for the Indian Ocean."
        },
        {
          id: "guangzhou_rations",
          label: "Buy Emergency Rations",
          giveResource: "silk",
          giveAmount: 2,
          receiveResource: "rations",
          receiveAmount: 12,
          bonusGoldScore: 15,
          note: "Load preserved rations for storm crossings."
        }
      ]
    },
    // === REGION 2: SOUTH CHINA SEA & SOUTHEAST ASIA (9 ports) ===
    {
      id: "champa",
      name: "Champa",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 2048,
      y: 675,
      water: "abundant",
      hasTributeSeal: true,
      tributeCost: { resource: "silk", amount: 5 },
      tributeRewardSpices: 8,
      specialty: "Aloeswood & Fragrant Resins",
      historicalNote: "First foreign kingdom visited by the Ming fleets, famed for fragrant aloeswood and fast-ripening rice.",
      trades: [
        {
          id: "champa_spices",
          label: "Porcelain for Aloeswood",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 9,
          bonusGoldScore: 45,
          note: "Aloeswood and incense command high value."
        },
        {
          id: "champa_rations",
          label: "Silk for Champa Rice Rations",
          giveResource: "silk",
          giveAmount: 2,
          receiveResource: "rations",
          receiveAmount: 12,
          bonusGoldScore: 20,
          note: "Fast-ripening Champa rice feeds the whole fleet."
        }
      ]
    },
    {
      id: "ayutthaya",
      name: "Ayutthaya",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 1865,
      y: 695,
      water: "abundant",
      specialty: "Siam Rice, Sappanwood & Tin",
      historicalNote: "Prosperous river capital of Siam that exported rice, red sappanwood dye, and elephants.",
      trades: [
        {
          id: "ayutthaya_rations",
          label: "Porcelain for Fleet Rations",
          giveResource: "porcelain",
          giveAmount: 3,
          receiveResource: "rations",
          receiveAmount: 15,
          bonusGoldScore: 25,
          note: "Abundant Siamese grain stocks."
        },
        {
          id: "ayutthaya_spice",
          label: "Silk for Sappanwood & Spices",
          giveResource: "silk",
          giveAmount: 4,
          receiveResource: "spices",
          receiveAmount: 8,
          bonusGoldScore: 40,
          note: "Prized red dye wood and cardamom."
        }
      ]
    },
    {
      id: "brunei",
      name: "Brunei",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 2050,
      y: 825,
      water: "moderate",
      specialty: "Camphor & Borneo Pearls",
      historicalNote: "Maritime sultanate on Borneo whose merchants traded rare camphor crystals and river pearls.",
      trades: [
        {
          id: "brunei_camphor",
          label: "Porcelain for Camphor Spices",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 10,
          bonusGoldScore: 55,
          note: "High-grade camphor used in medicine and perfumery."
        }
      ]
    },
    {
      id: "malacca",
      name: "Malacca",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 1765,
      y: 905,
      water: "abundant",
      isMajorHub: true,
      hasTributeSeal: true,
      tributeCost: { resource: "porcelain", amount: 6 },
      tributeRewardSpices: 10,
      specialty: "Grand Strait Warehouse & Water Hub",
      historicalNote: "Strategic chokepoint between the South China Sea and Indian Ocean; Ming fleets built walled storehouses and freshwater wells here.",
      trades: [
        {
          id: "malacca_spice",
          label: "Porcelain for Cloves & Pepper",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 10,
          bonusGoldScore: 55,
          note: "Malacca connects spice islands to the whole world."
        },
        {
          id: "malacca_rations",
          label: "Silk for Provision Crates",
          giveResource: "silk",
          giveAmount: 3,
          receiveResource: "rations",
          receiveAmount: 14,
          bonusGoldScore: 25,
          note: "Resupply emergency rations before crossing the Bay of Bengal."
        }
      ]
    },
    {
      id: "palembang",
      name: "Palembang",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 1790,
      y: 1025,
      water: "abundant",
      specialty: "Sumatran Pepper & River Watch",
      historicalNote: "Historic river port in southern Sumatra that Ming fleets cleared of pirate lords to protect merchant lanes.",
      trades: [
        {
          id: "palembang_pepper",
          label: "Porcelain for Black Pepper",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 10,
          bonusGoldScore: 50,
          note: "Sumatran black pepper is prized in every port."
        }
      ]
    },
    {
      id: "tuban",
      name: "Tuban",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 1935,
      y: 1118,
      water: "moderate",
      specialty: "Javanese Cloves & Nutmeg",
      historicalNote: "Bustling Majapahit harbor on northern Java linking the Spice Islands (Maluku) to China.",
      trades: [
        {
          id: "tuban_cloves",
          label: "Silk for Cloves & Nutmeg",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 12,
          bonusGoldScore: 60,
          note: "Direct access to rare island cloves."
        }
      ]
    },
    {
      id: "surabaya",
      name: "Surabaya",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 2055,
      y: 1135,
      water: "abundant",
      specialty: "East Java Spice Market",
      historicalNote: "Thriving trading town in eastern Java with freshwater rivers and abundant nutmeg.",
      trades: [
        {
          id: "surabaya_nutmeg",
          label: "Porcelain for Nutmeg",
          giveResource: "porcelain",
          giveAmount: 6,
          receiveResource: "spices",
          receiveAmount: 13,
          bonusGoldScore: 65,
          note: "Rich spice haul for enterprising quartermasters."
        }
      ]
    },
    {
      id: "samudra",
      name: "Samudra-Pasai",
      region: "southeast_asia",
      regionLabel: "Southeast Asia",
      x: 1615,
      y: 865,
      water: "abundant",
      hasTributeSeal: true,
      tributeCost: { resource: "silk", amount: 6 },
      tributeRewardSpices: 10,
      specialty: "Pepper, Gold & Open-Ocean Staging",
      historicalNote: "Northern Sumatran sultanate where fleets topped off freshwater tankers before the open-sea crossing to Ceylon.",
      trades: [
        {
          id: "samudra_pepper",
          label: "Porcelain for Sumatran Pepper",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 11,
          bonusGoldScore: 55,
          note: "Last major Southeast Asian spice stop before India."
        }
      ]
    },
    {
      id: "nicobar",
      name: "Nicobar Isles",
      region: "southeast_asia",
      regionLabel: "Bay of Bengal",
      x: 1520,
      y: 815,
      water: "abundant",
      specialty: "Freshwater Springs & Coconuts",
      historicalNote: "Lush island chain used by Indian Ocean sailors as a vital freshwater and coconut resupply point.",
      trades: [
        {
          id: "nicobar_rations",
          label: "Porcelain for Coconuts & Rations",
          giveResource: "porcelain",
          giveAmount: 2,
          receiveResource: "rations",
          receiveAmount: 10,
          bonusGoldScore: 20,
          note: "Fresh island provisions keep morale high."
        }
      ]
    },
    // === REGION 3: BAY OF BENGAL & INDIAN SUBCONTINENT (8 ports) ===
    {
      id: "chittagong",
      name: "Chittagong",
      region: "india",
      regionLabel: "Bengal & India",
      x: 1495,
      y: 455,
      water: "abundant",
      specialty: "Bengal Fine Muslin & Cotton",
      historicalNote: "Busy delta port of the Bengal Sultanate famous for gossamer-fine woven cloth.",
      trades: [
        {
          id: "chittagong_silk",
          label: "Porcelain for Fine Cloth & Spices",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 10,
          bonusGoldScore: 55,
          note: "High demand for Chinese ceramics in Bengal."
        }
      ]
    },
    {
      id: "sonargaon",
      name: "Sonargaon",
      region: "india",
      regionLabel: "Bengal & India",
      x: 1425,
      y: 485,
      water: "abundant",
      hasTributeSeal: true,
      tributeCost: { resource: "porcelain", amount: 6 },
      tributeRewardSpices: 11,
      specialty: "Bengal Diplomatic Court",
      historicalNote: "River capital of Bengal that sent royal embassies\u2014and even an African giraffe gift\u2014to the Ming court.",
      trades: [
        {
          id: "sonargaon_trade",
          label: "Silk for Bengal Spices & Gems",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 12,
          bonusGoldScore: 65,
          note: "Generous court exchange."
        }
      ]
    },
    {
      id: "nagapattinam",
      name: "Nagapattinam",
      region: "india",
      regionLabel: "India",
      x: 1270,
      y: 730,
      water: "moderate",
      specialty: "Coromandel Textiles & Gems",
      historicalNote: "Historic harbor on India's southeastern Coromandel Coast linking Bengal to Ceylon.",
      trades: [
        {
          id: "nagapattinam_trade",
          label: "Porcelain for Coromandel Spices",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 10,
          bonusGoldScore: 55,
          note: "Steady coastal exchange."
        }
      ]
    },
    {
      id: "galle",
      name: "Galle",
      region: "india",
      regionLabel: "Ceylon (Sri Lanka)",
      x: 1245,
      y: 880,
      water: "abundant",
      hasTributeSeal: true,
      tributeCost: { resource: "silk", amount: 6 },
      tributeRewardSpices: 12,
      specialty: "Cinnamon, Sapphires & Trilingual Stele",
      historicalNote: "Ming diplomats erected a famous stone tablet here carved in Chinese, Tamil, and Persian celebrating peaceful trade.",
      trades: [
        {
          id: "galle_cinnamon",
          label: "Porcelain for Ceylon Cinnamon",
          giveResource: "porcelain",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 12,
          bonusGoldScore: 65,
          note: "Ceylon cinnamon is among the rarest spices on Earth."
        }
      ]
    },
    {
      id: "quilon",
      name: "Quilon",
      region: "india",
      regionLabel: "Malabar Coast",
      x: 1150,
      y: 805,
      water: "abundant",
      specialty: "Malabar Pepper & Ginger",
      historicalNote: "Ancient spice port at the southern tip of India with sheltered lagoons and freshwater wells.",
      trades: [
        {
          id: "quilon_pepper",
          label: "Silk for Malabar Ginger & Pepper",
          giveResource: "silk",
          giveAmount: 4,
          receiveResource: "spices",
          receiveAmount: 10,
          bonusGoldScore: 55,
          note: "Fresh harvest straight from the Malabar hills."
        }
      ]
    },
    {
      id: "cochin",
      name: "Cochin",
      region: "india",
      regionLabel: "Malabar Coast",
      x: 1125,
      y: 745,
      water: "abundant",
      specialty: "Cardamom & Safe Monsoon Harbor",
      historicalNote: "Deep natural lagoon famous for cantilevered fishing nets and safe shelter during rough monsoon squalls.",
      trades: [
        {
          id: "cochin_rations",
          label: "Porcelain for Harbor Rations",
          giveResource: "porcelain",
          giveAmount: 3,
          receiveResource: "rations",
          receiveAmount: 14,
          bonusGoldScore: 25,
          note: "Stock emergency rations before crossing the Arabian Sea."
        },
        {
          id: "cochin_cardamom",
          label: "Silk for Cardamom",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 11,
          bonusGoldScore: 60,
          note: "Aromatic green cardamom pods."
        }
      ]
    },
    {
      id: "calicut",
      name: "Calicut",
      region: "india",
      regionLabel: "Malabar Coast",
      x: 1098,
      y: 675,
      water: "abundant",
      isMajorHub: true,
      hasTributeSeal: true,
      tributeCost: { resource: "porcelain", amount: 7 },
      tributeRewardSpices: 14,
      specialty: "Grand Spice Emporium of India",
      historicalNote: 'The "City of Spices" ruled by the Zamorin\u2014primary western destination of early Ming voyages and hub for Arabian Sea navigation.',
      trades: [
        {
          id: "calicut_pepper",
          label: "Porcelain for Royal Pepper Lot",
          giveResource: "porcelain",
          giveAmount: 6,
          receiveResource: "spices",
          receiveAmount: 15,
          bonusGoldScore: 80,
          note: "Best spice rates on the Indian coast."
        },
        {
          id: "calicut_silk_swap",
          label: "Spices for Export Porcelain",
          giveResource: "spices",
          giveAmount: 6,
          receiveResource: "porcelain",
          receiveAmount: 9,
          bonusGoldScore: 35,
          note: "Trade spices with visiting merchants to replenish diplomatic porcelain."
        }
      ]
    },
    {
      id: "cambay",
      name: "Cambay",
      region: "india",
      regionLabel: "Gujarat, India",
      x: 990,
      y: 475,
      water: "moderate",
      specialty: "Indigo, Agate & Gujarati Cloth",
      historicalNote: "Wealthy northwestern Indian port whose ships sailed regularly to Hormuz, Aden, and Malacca.",
      trades: [
        {
          id: "cambay_trade",
          label: "Silk for Indigo & Spices",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 12,
          bonusGoldScore: 65,
          note: "Rich northern Indian trade cargo."
        }
      ]
    },
    // === REGION 4: PERSIAN GULF & ARABIAN SEA (5 ports) ===
    {
      id: "hormuz",
      name: "Hormuz",
      region: "arabia_persia",
      regionLabel: "Persian Gulf",
      x: 730,
      y: 380,
      water: "scarce",
      waterCostRations: 4,
      isMajorHub: true,
      hasTributeSeal: true,
      tributeCost: { resource: "porcelain", amount: 7 },
      tributeRewardSpices: 16,
      specialty: "Pearls, Rubies & Arabian Horses",
      historicalNote: "Wealthy island emporium at the mouth of the Persian Gulf. Fresh water was so scarce it had to be ferried by boat from the mainland!",
      trades: [
        {
          id: "hormuz_pearls",
          label: "Porcelain for Pearls & Spices",
          giveResource: "porcelain",
          giveAmount: 6,
          receiveResource: "spices",
          receiveAmount: 16,
          bonusGoldScore: 95,
          note: "Persian Gulf pearls and saffron fetch extraordinary value."
        },
        {
          id: "hormuz_silk",
          label: "Spices for Persian Silk",
          giveResource: "spices",
          giveAmount: 6,
          receiveResource: "silk",
          receiveAmount: 10,
          bonusGoldScore: 45,
          note: "Replenish silk for East African diplomacy."
        }
      ]
    },
    {
      id: "muscat",
      name: "Muscat",
      region: "arabia_persia",
      regionLabel: "Arabian Sea",
      x: 778,
      y: 485,
      water: "moderate",
      specialty: "Omani Dates & Stone Cisterns",
      historicalNote: "Protected cove in Oman where sailors refilled water casks from desert cisterns and bought dried dates.",
      trades: [
        {
          id: "muscat_rations",
          label: "Porcelain for Omani Dates",
          giveResource: "porcelain",
          giveAmount: 3,
          receiveResource: "rations",
          receiveAmount: 14,
          bonusGoldScore: 30,
          note: "Sweet dried dates keep for months at sea."
        }
      ]
    },
    {
      id: "dhofar",
      name: "Dhofar",
      region: "arabia_persia",
      regionLabel: "Southern Arabia",
      x: 682,
      y: 605,
      water: "scarce",
      waterCostRations: 3,
      specialty: "Sacred Frankincense & Myrrh",
      historicalNote: "Famous along the southern Arabian coast for white frankincense resin harvested from desert trees.",
      trades: [
        {
          id: "dhofar_incense",
          label: "Silk for Royal Frankincense",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 14,
          bonusGoldScore: 80,
          note: "Prized aromatic resin."
        }
      ]
    },
    {
      id: "aden",
      name: "Aden",
      region: "arabia_persia",
      regionLabel: "Red Sea Gate",
      x: 525,
      y: 668,
      water: "scarce",
      waterCostRations: 3,
      isMajorHub: true,
      hasTributeSeal: true,
      tributeCost: { resource: "silk", amount: 7 },
      tributeRewardSpices: 16,
      specialty: "Red Sea Crossroads & Rain Cisterns",
      historicalNote: "Volcanic crater harbor guarding the Red Sea, supplied by ancient hillside rainwater reservoirs.",
      trades: [
        {
          id: "aden_gems",
          label: "Porcelain for Myrrh & Red Sea Spices",
          giveResource: "porcelain",
          giveAmount: 6,
          receiveResource: "spices",
          receiveAmount: 16,
          bonusGoldScore: 95,
          note: "Gateway between Africa, Arabia, and India."
        },
        {
          id: "aden_rations",
          label: "Silk for Caravan Rations",
          giveResource: "silk",
          giveAmount: 3,
          receiveResource: "rations",
          receiveAmount: 14,
          bonusGoldScore: 30,
          note: "Provision for the East African coast."
        }
      ]
    },
    {
      id: "socotra",
      name: "Socotra",
      region: "arabia_persia",
      regionLabel: "Arabian Sea",
      x: 560,
      y: 745,
      water: "moderate",
      specialty: "Dragon's Blood Resin & Waystation",
      historicalNote: "Unique island off the Horn of Africa known for crimson dragon-tree resin and emergency anchorage.",
      trades: [
        {
          id: "socotra_resin",
          label: "Porcelain for Dragon Resin",
          giveResource: "porcelain",
          giveAmount: 4,
          receiveResource: "spices",
          receiveAmount: 11,
          bonusGoldScore: 65,
          note: "Rare medicinal resin found nowhere else."
        }
      ]
    },
    // === REGION 5: SWAHILI COAST / EAST AFRICA (5 ports) ===
    {
      id: "zeila",
      name: "Zeila",
      region: "east_africa",
      regionLabel: "Horn of Africa",
      x: 455,
      y: 705,
      water: "moderate",
      isEastAfricaGoal: true,
      specialty: "Horn of Africa Myrrh & Ivory",
      historicalNote: "Ancient maritime gateway on the Somali coast linking highland trade caravans to the Indian Ocean.",
      trades: [
        {
          id: "zeila_trade",
          label: "Silk for Horn Spices & Ambergris",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 14,
          bonusGoldScore: 85,
          note: "Rich East African coastal exchange."
        }
      ]
    },
    {
      id: "mogadishu",
      name: "Mogadishu",
      region: "east_africa",
      regionLabel: "East Africa",
      x: 412,
      y: 845,
      water: "moderate",
      isEastAfricaGoal: true,
      hasTributeSeal: true,
      tributeCost: { resource: "porcelain", amount: 7 },
      tributeRewardSpices: 18,
      specialty: "Swahili Stone City & Fine Textiles",
      historicalNote: "Coral-stone trading city of tall houses and skilled weavers that welcomed Ming diplomatic voyages.",
      trades: [
        {
          id: "mogadishu_trade",
          label: "Porcelain for Ambergris & Spices",
          giveResource: "porcelain",
          giveAmount: 6,
          receiveResource: "spices",
          receiveAmount: 17,
          bonusGoldScore: 105,
          note: "Prestigious East African tribute cargo."
        }
      ]
    },
    {
      id: "barawa",
      name: "Barawa",
      region: "east_africa",
      regionLabel: "East Africa",
      x: 365,
      y: 920,
      water: "abundant",
      isEastAfricaGoal: true,
      specialty: "Fresh Coastal Wells & Gold Dust",
      historicalNote: "Coastal Swahili town with freshwater wells where passing ships refilled casks before the monsoon return.",
      trades: [
        {
          id: "barawa_rations",
          label: "Silk for Coastal Provisions",
          giveResource: "silk",
          giveAmount: 3,
          receiveResource: "rations",
          receiveAmount: 15,
          bonusGoldScore: 35,
          note: "Essential provisions for the return across the Indian Ocean."
        }
      ]
    },
    {
      id: "malindi",
      name: "Malindi",
      region: "east_africa",
      regionLabel: "East Africa",
      x: 315,
      y: 1015,
      water: "abundant",
      isMajorHub: true,
      isEastAfricaGoal: true,
      hasTributeSeal: true,
      tributeCost: { resource: "silk", amount: 7 },
      tributeRewardSpices: 20,
      specialty: "Royal Swahili Court & Giraffe Tribute",
      historicalNote: "Famous Swahili kingdom that gifted a live giraffe to the Ming court\u2014a symbol of peaceful diplomacy across two oceans!",
      trades: [
        {
          id: "malindi_royal",
          label: "Porcelain for Royal Swahili Tribute",
          giveResource: "porcelain",
          giveAmount: 6,
          receiveResource: "spices",
          receiveAmount: 20,
          bonusGoldScore: 130,
          note: "Farthest diplomatic milestone of the expedition!"
        }
      ]
    },
    {
      id: "mombasa",
      name: "Mombasa",
      region: "east_africa",
      regionLabel: "East Africa",
      x: 288,
      y: 1095,
      water: "abundant",
      isEastAfricaGoal: true,
      specialty: "Coral Harbor, Timber & Spices",
      historicalNote: "Deep coral-island harbor on the Swahili Coast with abundant freshwater and skilled shipwrights.",
      trades: [
        {
          id: "mombasa_trade",
          label: "Silk for Ivory & Coastal Spices",
          giveResource: "silk",
          giveAmount: 5,
          receiveResource: "spices",
          receiveAmount: 16,
          bonusGoldScore: 95,
          note: "Southernmost stop on the silk scroll chart."
        }
      ]
    }
  ];
  var PORT_MAP = Object.fromEntries(
    PORTS.map((p) => [p.id, p])
  );
  var SEA_LANES = [
    // China Coast
    { from: "nanjing", to: "taicang", curveOffset: 15 },
    { from: "nanjing", to: "fuzhou", curveOffset: 38 },
    { from: "taicang", to: "fuzhou", curveOffset: 22 },
    { from: "fuzhou", to: "quanzhou", curveOffset: 18 },
    { from: "quanzhou", to: "guangzhou", curveOffset: 28 },
    { from: "quanzhou", to: "champa", curveOffset: 55, piracyRisk: 0.12 },
    { from: "guangzhou", to: "champa", curveOffset: 28, piracyRisk: 0.14 },
    // South China Sea & SE Asia
    { from: "champa", to: "ayutthaya", curveOffset: -30 },
    { from: "champa", to: "brunei", curveOffset: 30, piracyRisk: 0.15 },
    { from: "champa", to: "malacca", curveOffset: 45, piracyRisk: 0.22 },
    { from: "ayutthaya", to: "malacca", curveOffset: -35, piracyRisk: 0.18 },
    { from: "brunei", to: "malacca", curveOffset: 20, piracyRisk: 0.2 },
    { from: "brunei", to: "surabaya", curveOffset: 45, piracyRisk: 0.16 },
    { from: "malacca", to: "palembang", curveOffset: 18, piracyRisk: 0.26 },
    { from: "malacca", to: "samudra", curveOffset: -18, piracyRisk: 0.24 },
    { from: "palembang", to: "tuban", curveOffset: 24, piracyRisk: 0.18 },
    { from: "tuban", to: "surabaya", curveOffset: -14 },
    { from: "samudra", to: "nicobar", curveOffset: -18, piracyRisk: 0.14 },
    { from: "samudra", to: "galle", curveOffset: 75, piracyRisk: 0.1 },
    // Bay of Bengal & India
    { from: "nicobar", to: "chittagong", curveOffset: 35, piracyRisk: 0.12 },
    { from: "nicobar", to: "nagapattinam", curveOffset: -20, piracyRisk: 0.1 },
    { from: "nicobar", to: "galle", curveOffset: 28, piracyRisk: 0.1 },
    { from: "chittagong", to: "sonargaon", curveOffset: -14 },
    { from: "sonargaon", to: "nagapattinam", curveOffset: 40, piracyRisk: 0.12 },
    { from: "nagapattinam", to: "galle", curveOffset: 22 },
    { from: "galle", to: "quilon", curveOffset: 20 },
    { from: "quilon", to: "cochin", curveOffset: -14 },
    { from: "cochin", to: "calicut", curveOffset: -14 },
    { from: "calicut", to: "cambay", curveOffset: -30, piracyRisk: 0.15 },
    // Arabian Sea & Persian Gulf
    { from: "cambay", to: "hormuz", curveOffset: -32, piracyRisk: 0.2 },
    { from: "cambay", to: "muscat", curveOffset: 24, piracyRisk: 0.18 },
    { from: "calicut", to: "muscat", curveOffset: -45, piracyRisk: 0.15 },
    { from: "calicut", to: "dhofar", curveOffset: 22, piracyRisk: 0.14 },
    { from: "calicut", to: "socotra", curveOffset: 55, piracyRisk: 0.16 },
    { from: "hormuz", to: "muscat", curveOffset: 24, piracyRisk: 0.22 },
    { from: "muscat", to: "dhofar", curveOffset: 24, piracyRisk: 0.18 },
    { from: "dhofar", to: "aden", curveOffset: 20, piracyRisk: 0.2 },
    { from: "dhofar", to: "socotra", curveOffset: 24, piracyRisk: 0.15 },
    { from: "aden", to: "socotra", curveOffset: 18, piracyRisk: 0.22 },
    { from: "aden", to: "zeila", curveOffset: -14, piracyRisk: 0.18 },
    // Swahili Coast / East Africa
    { from: "socotra", to: "zeila", curveOffset: -18, piracyRisk: 0.16 },
    { from: "socotra", to: "mogadishu", curveOffset: 38, piracyRisk: 0.18 },
    { from: "zeila", to: "mogadishu", curveOffset: 42, piracyRisk: 0.16 },
    { from: "mogadishu", to: "barawa", curveOffset: 16 },
    { from: "barawa", to: "malindi", curveOffset: 18 },
    { from: "malindi", to: "mombasa", curveOffset: 14 },
    { from: "malindi", to: "calicut", curveOffset: 115, piracyRisk: 0.12 }
  ];
  function getConnectedPortIds(portId) {
    const out = [];
    for (const lane of SEA_LANES) {
      if (lane.from === portId) out.push(lane.to);
      else if (lane.to === portId) out.push(lane.from);
    }
    return out;
  }
  function findSeaLane(a, b) {
    return SEA_LANES.find(
      (l) => l.from === a && l.to === b || l.from === b && l.to === a
    );
  }

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/education.ts
  var SCHOLARS = [
    {
      id: "navigator",
      name: "Master Lin",
      title: "Imperial Navigator & Cartographer",
      summary: "Reads star charts and monsoon shifts to cut headwind penalties by 25% and evade hostile raiders.",
      realWorldLink: "Historical Ming fleets carried astronomical compasses and star-altitude boards (qianxingban) to calculate latitude across open ocean.",
      perks: [
        "-25% extra days & water when sailing against headwinds",
        "Forecasts storms early & unlocks clean Tactical Evasion"
      ]
    },
    {
      id: "botanist",
      name: "Dr. Mei",
      title: "Fleet Botanist & Physician",
      summary: "Preserves drinking water and cures scurvy, cutting daily freshwater consumption by 20% and boosting spice harvests.",
      realWorldLink: "Long ocean voyages required herbalists and physicians to keep thousands of sailors healthy and identify valuable medicinal spices.",
      perks: [
        "-20% daily freshwater consumption at sea",
        "+2 bonus Spices on every spice trade exchange"
      ]
    },
    {
      id: "diplomat",
      name: "Envoy Chen",
      title: "Royal Diplomat & Translator",
      summary: "Speaks Arabic, Persian, Malay, and Swahili\u2014improving trade yields by 35% and halving Diplomatic Parley costs.",
      realWorldLink: "Multilingual translators turned sea voyages into peaceful diplomatic missions, building trade alliances across 30+ kingdoms.",
      perks: [
        "+35% goods gained on Porcelain & Silk trades",
        "Halves Porcelain/Silk cost during Diplomatic Parley"
      ]
    }
  ];
  var CONCEPT_MODALS = {
    monsoon_calendar: {
      id: "monsoon_calendar",
      kicker: "Maritime Science \u2022 Monsoon Winds",
      title: "Sailing With the Monsoon Calendar",
      body: "Indian Ocean winds reverse direction twice a year. From November to March, the Northeast Monsoon blows southwest\u2014pushing your fleet smoothly from China toward India and East Africa. From May to September, the Southwest Monsoon reverses to carry you home!",
      realWorldConnection: "Real-world logistics still depend on seasonal timing: just like ancient fleets waited for monsoon windows, modern shipping plans around seasonal currents, ice-free passages, and weather windows to save fuel and stay safe."
    },
    freshwater_tankers: {
      id: "freshwater_tankers",
      kicker: "Supply Chain Logistics \u2022 Freshwater Tankers",
      title: "Syncing Freshwater Tanker Ships",
      body: `A grand treasure fleet carried thousands of sailors who needed fresh drinking water every single day. Special water-tanker ships ("shuichuan") sailed alongside the fleet. Always check a port's water rating\u2014Abundant, Moderate, or Scarce\u2014before crossing dry coastlines like Arabia!`,
      realWorldConnection: 'This is the core of supply-chain management: matching daily consumption ("burn rate") with storage capacity and scheduled resupply stops so a mission never runs dry.'
    },
    scholar_assignment: {
      id: "scholar_assignment",
      kicker: "Team Specialization \u2022 Fleet Scholars",
      title: "Assigning Specialized Scholars",
      body: "You can switch your active Lead Scholar at any time! Assign Master Lin (Navigator) for tough headwinds, Dr. Mei (Botanist) to stretch freshwater across long ocean crossings, or Envoy Chen (Diplomat) when arriving at rich trading hubs.",
      realWorldConnection: "Complex projects succeed by matching specialists to the right phase of an operation\u2014engineers for transit, medical officers for endurance, and negotiators for partnerships."
    },
    weather_event: {
      id: "weather_event",
      kicker: "Risk Management \u2022 Weather Events",
      title: "Squalls, Doldrums & Safe Harbor",
      body: "When fierce winds or windless doldrums strike at sea, a Quartermaster must weigh two choices: spend Emergency Rations to keep the crew strong and push through, or alter course back to a safe harbor to protect the fleet's morale.",
      realWorldConnection: 'Real logistics planners carry "buffer stock" (like Emergency Rations) specifically to absorb unexpected disruptions without canceling the entire journey.'
    },
    diplomatic_parley: {
      id: "diplomatic_parley",
      kicker: "Diplomacy & Negotiation \u2022 Parley",
      title: "Peaceful Parley Over Hostile Seas",
      body: "Narrow shipping chokepoints like the Strait of Malacca and Arabian Sea attracted raiders. Instead of risking ships and crew, you can open a Diplomatic Parley\u2014gifting Porcelain or Silk to secure safe passage and build regional goodwill.",
      realWorldConnection: "Negotiation and fair exchange often cost far less than conflict. Historically, tribute gifts opened safe trade lanes across the entire Indian Ocean."
    },
    monsoon_shift: {
      id: "monsoon_shift",
      kicker: "Seasonal Shift \u2022 Wind Reversal",
      title: "The Monsoon Winds Have Shifted!",
      body: "Check the compass arrow in the top bar! The seasonal Indian Ocean winds have changed direction. Routes that used to be fast tailwinds may now be slow headwinds\u2014or it might be the ideal season to begin your return voyage to Nanjing!",
      realWorldConnection: "Merchants in Calicut, Malacca, and Hormuz timed their entire business calendar around these exact wind reversals."
    }
  };
  var TUTORIAL_STEPS = [
    {
      step: 0,
      title: "1. Read the Monsoon Calendar",
      body: "Welcome, Grand Fleet Quartermaster! Look at the top bar: it is November (Northeast Monsoon), so winds blow Southwest\u2014perfect for sailing out from Nanjing toward Malacca, India, and East Africa.",
      actionHint: 'Click "Next" to check your Freshwater Tankers.'
    },
    {
      step: 1,
      title: "2. Check Freshwater & Goal",
      body: "Your fleet uses Freshwater every day at sea. Your mission: collect at least 5 Diplomatic Tribute Seals, reach East Africa (Mogadishu or Malindi), and return safely to Nanjing!",
      actionHint: "Now click Fuzhou or Quanzhou (pulsing south of Nanjing) on the chart."
    },
    {
      step: 2,
      title: "3. Plot Your First Voyage",
      body: 'Look at the Port Panel on the right: it shows Travel Days, Wind Alignment (Tailwind!), and Freshwater Cost. Click "Set Sail" to launch your Treasure Fleet!',
      actionHint: 'Click "Set Sail" in the Port Panel.'
    },
    {
      step: 3,
      title: "4. Trade Porcelain & Refill Water",
      body: "Well sailed! At every port, you can refill Freshwater, trade Porcelain or Silk for valuable Spices, and stamp Tribute Seals at major diplomatic hubs. Assign Scholars anytime from the top bar!",
      actionHint: 'Complete a trade or click "Finish Tutorial" to command freely.'
    }
  ];
  var GLOSSARY_TERMS = [
    {
      term: "Monsoon",
      plainDefinition: "A seasonal ocean wind that blows steadily in one direction for months, then reverses in the opposite direction.",
      inGameUse: "Sail Southwest during the Northeast Monsoon (Nov\u2013Mar) and Northeast during the Southwest Monsoon (May\u2013Sep) for fast, low-water voyages."
    },
    {
      term: "Freshwater Tanker (Shuichuan)",
      plainDefinition: "A specialized supply ship whose hull carried sealed tanks of fresh drinking water for thousands of sailors.",
      inGameUse: "Upgrading Tankers at major hubs increases your max Freshwater so you can cross the dry Arabian Sea safely."
    },
    {
      term: "Tribute & Red Seal (Chop)",
      plainDefinition: "A formal diplomatic gift exchange between kingdoms, sealed with a carved vermilion red stamp to record friendship and safe trade.",
      inGameUse: "Exchange Porcelain or Silk at key hubs to earn 5+ Tribute Seals and fulfill the Imperial Expedition."
    },
    {
      term: "Diplomatic Parley",
      plainDefinition: "A peaceful discussion between rival ships or harbor leaders to negotiate safe passage instead of fighting.",
      inGameUse: "Offer Porcelain or Silk during raider encounters to pass safely. Envoy Chen halves the cost!"
    },
    {
      term: "Doldrums",
      plainDefinition: "Calm ocean zones where the wind suddenly stops blowing, leaving sailing ships drifting in place.",
      inGameUse: "Common during April and October wind transitions. Keep Emergency Rations ready!"
    },
    {
      term: "Draft & Tonnage",
      plainDefinition: "Draft is how deep a ship sits in the water; Tonnage measures how much cargo and water weight a fleet can carry.",
      inGameUse: "Balanced cargo (Porcelain, Silk, Spices) and Tanker upgrades let your fleet haul rich tribute across 30+ ports."
    },
    {
      term: "Rhumb Lines & Compass Rose",
      plainDefinition: "Crisscrossing direction lines on old nautical charts that helped navigators keep a steady compass heading across open water.",
      inGameUse: "Look at the compass rose and animated wind streams on your silk scroll to judge tailwinds at a glance."
    },
    {
      term: "Quartermaster",
      plainDefinition: "The chief logistics officer responsible for food, freshwater, cargo, and crew well-being across an entire fleet.",
      inGameUse: "That's you! Balance timing, water reserves, scholars, and diplomacy to complete the multi-year voyage."
    }
  ];

  // src/systems/simulation.ts
  var MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  var VICTORY_SEALS_REQUIRED = 5;
  function getMonsoonInfo(month) {
    if (month >= 11 || month <= 3) {
      return {
        type: "NE_MONSOON",
        label: "Northeast Monsoon",
        shortLabel: "NE Monsoon (Blows SW)",
        vx: -0.82,
        vy: 0.57,
        arrowDeg: 145,
        advice: "Ideal for sailing West & South from China toward India and East Africa."
      };
    }
    if (month >= 5 && month <= 9) {
      return {
        type: "SW_MONSOON",
        label: "Southwest Monsoon",
        shortLabel: "SW Monsoon (Blows NE)",
        vx: 0.82,
        vy: -0.57,
        arrowDeg: -35,
        advice: "Ideal for sailing East & North from East Africa & India back to Nanjing!"
      };
    }
    return {
      type: "TRANSITION",
      label: "Monsoon Shift (Calm)",
      shortLabel: "Wind Shift (Variable)",
      vx: 0,
      vy: 0,
      arrowDeg: 0,
      advice: "Winds are reversing. Watch out for calm doldrums and shifting squalls."
    };
  }
  var GameSimulation = class extends eventemitter3_default {
    state;
    dayAccumulator = 0;
    secondsPerVoyageDay = 0.22;
    // Crisp, lively sailing pace
    paused = false;
    rngSeed = 1405;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    nextRand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    createInitialState(screen = "playing") {
      return {
        screen,
        year: 1,
        month: 11,
        // November: peak Northeast Monsoon!
        day: 1,
        totalDays: 0,
        currentPortId: "nanjing",
        selectedPortId: "fuzhou",
        water: 100,
        maxWater: 100,
        tankerLevel: 1,
        rations: 30,
        maxRations: 45,
        morale: 95,
        porcelain: 42,
        silk: 36,
        spices: 6,
        tributeSeals: [],
        visitedPorts: ["nanjing"],
        reachedEastAfrica: false,
        activeScholar: "navigator",
        score: 0,
        tutorialStep: 0,
        seenConcepts: [],
        pendingConcept: null,
        activeVoyage: null,
        activeEvent: null,
        lastToast: "",
        gameOverReason: "",
        muted: false
      };
    }
    startNewExpedition() {
      const muted = this.state.muted;
      this.rngSeed = 1405;
      this.dayAccumulator = 0;
      this.paused = false;
      this.state = this.createInitialState("playing");
      this.state.muted = muted;
      this.emit("stateChanged", this.state);
      this.emit("sfx", "scroll");
    }
    pause() {
      this.paused = true;
    }
    resume() {
      this.paused = false;
    }
    setMuted(muted) {
      this.state.muted = muted;
      this.emit("stateChanged", this.state);
    }
    advanceTutorial() {
      if (this.state.tutorialStep < 4) {
        this.state.tutorialStep += 1;
        this.emit("sfx", "scroll");
        this.emit("stateChanged", this.state);
      }
    }
    skipTutorial() {
      this.state.tutorialStep = 4;
      this.emit("stateChanged", this.state);
    }
    triggerConcept(id) {
      if (this.state.seenConcepts.includes(id)) return;
      if (this.state.pendingConcept) return;
      this.state.seenConcepts.push(id);
      this.state.pendingConcept = CONCEPT_MODALS[id];
      this.emit("sfx", "scroll");
      this.emit("stateChanged", this.state);
    }
    dismissConcept() {
      if (!this.state.pendingConcept) return;
      this.state.pendingConcept = null;
      this.emit("stateChanged", this.state);
    }
    selectPort(portId) {
      if (!PORT_MAP[portId]) return;
      this.state.selectedPortId = portId;
      if (this.state.tutorialStep === 1 && portId !== this.state.currentPortId) {
        this.state.tutorialStep = 2;
      }
      this.emit("sfx", "scroll");
      this.emit("stateChanged", this.state);
    }
    setScholar(scholarId) {
      if (this.state.activeScholar === scholarId) return;
      this.state.activeScholar = scholarId;
      const scholar = SCHOLARS.find((s) => s.id === scholarId);
      this.setToast(`Assigned ${scholar?.name ?? scholarId} as Lead Scholar.`);
      this.emit("sfx", "seal");
      this.emit("stateChanged", this.state);
    }
    computeVoyagePlan(toPortId) {
      const fromPort = PORT_MAP[this.state.currentPortId];
      const toPort = PORT_MAP[toPortId];
      if (!fromPort || !toPort || fromPort.id === toPort.id) return null;
      const lane = findSeaLane(fromPort.id, toPort.id);
      if (!lane) return null;
      const dx = toPort.x - fromPort.x;
      const dy = toPort.y - fromPort.y;
      const distPx = Math.hypot(dx, dy);
      const distanceNm = Math.round(distPx * 3.1);
      const monsoon = getMonsoonInfo(this.state.month);
      let alignment = "calm";
      let speedMult = 1;
      let waterMult = 1;
      let stormBase = 0.14;
      if (monsoon.type === "TRANSITION") {
        alignment = "calm";
        speedMult = 0.92;
        waterMult = 1.1;
        stormBase = 0.22;
      } else {
        const len = Math.max(1, distPx);
        const dot = dx / len * monsoon.vx + dy / len * monsoon.vy;
        if (dot > 0.3) {
          alignment = "tailwind";
          speedMult = 1.35;
          waterMult = 0.82;
          stormBase = 0.09;
        } else if (dot < -0.3) {
          alignment = "headwind";
          speedMult = 0.65;
          waterMult = 1.42;
          stormBase = 0.3;
        } else {
          alignment = "crosswind";
          speedMult = 1;
          waterMult = 1;
          stormBase = 0.16;
        }
      }
      if (this.state.activeScholar === "navigator" && alignment === "headwind") {
        speedMult = 0.82;
        waterMult *= 0.78;
        stormBase *= 0.72;
      }
      if (this.state.activeScholar === "botanist") {
        waterMult *= 0.8;
      }
      const baseDays = Math.max(4, Math.round(distPx / 26));
      const estimatedDays = Math.max(3, Math.round(baseDays / speedMult));
      const waterPerDay = 2 * waterMult;
      const waterCost = Math.max(4, Math.round(estimatedDays * waterPerDay));
      const boarderChance = lane.piracyRisk ?? 0.08;
      return {
        fromId: fromPort.id,
        toId: toPort.id,
        distanceNm,
        estimatedDays,
        waterCost,
        alignment,
        stormChance: Math.min(0.45, stormBase),
        boarderChance,
        canAffordWater: this.state.water >= waterCost
      };
    }
    startVoyage(toPortId) {
      if (this.state.screen !== "playing" || this.state.activeVoyage || this.state.activeEvent) {
        return false;
      }
      const plan = this.computeVoyagePlan(toPortId);
      if (!plan) return false;
      const voyage = {
        fromId: plan.fromId,
        toId: plan.toId,
        totalDays: plan.estimatedDays,
        elapsedDays: 0,
        progress: 0,
        waterPerDay: plan.waterCost / plan.estimatedDays,
        alignment: plan.alignment,
        stormChance: plan.stormChance,
        boarderChance: plan.boarderChance,
        eventTriggered: false,
        pausedForEvent: false,
        divertingBack: false
      };
      this.state.activeVoyage = voyage;
      this.dayAccumulator = 0;
      if (this.state.tutorialStep === 2) {
        this.state.tutorialStep = 3;
      }
      this.emit("sfx", "bell");
      this.emit("voyageStarted", voyage);
      this.emit("stateChanged", this.state);
      return true;
    }
    update(dtSeconds) {
      if (this.paused || this.state.screen !== "playing") return;
      if (this.state.pendingConcept || this.state.activeEvent) return;
      const v = this.state.activeVoyage;
      if (!v || v.pausedForEvent) return;
      this.dayAccumulator += dtSeconds;
      while (this.dayAccumulator >= this.secondsPerVoyageDay) {
        this.dayAccumulator -= this.secondsPerVoyageDay;
        this.tickOneVoyageDay();
        if (!this.state.activeVoyage || this.state.activeEvent || this.state.screen !== "playing") {
          break;
        }
      }
      if (this.state.activeVoyage) {
        const sub = Math.min(1, this.dayAccumulator / this.secondsPerVoyageDay);
        this.state.activeVoyage.progress = Math.min(
          1,
          (this.state.activeVoyage.elapsedDays + sub) / Math.max(1, this.state.activeVoyage.totalDays)
        );
        this.emit("voyageTick", this.state.activeVoyage);
      }
    }
    tickOneVoyageDay() {
      const v = this.state.activeVoyage;
      if (!v) return;
      v.elapsedDays += 1;
      this.advanceCalendar(1);
      this.state.water = Math.max(0, Number((this.state.water - v.waterPerDay).toFixed(1)));
      if (this.state.water <= 0) {
        this.triggerGameOver("Your Freshwater Tankers ran completely dry at sea. Always sync water resupply stops and sail with the monsoon tailwind!");
        return;
      }
      const isFirstHop = this.state.visitedPorts.length <= 1;
      if (!v.eventTriggered && !isFirstHop && v.elapsedDays >= Math.floor(v.totalDays * 0.45)) {
        const roll = this.nextRand();
        if (roll < v.stormChance) {
          v.eventTriggered = true;
          v.pausedForEvent = true;
          this.spawnWeatherEvent(v);
          return;
        } else if (roll < v.stormChance + v.boarderChance) {
          v.eventTriggered = true;
          v.pausedForEvent = true;
          this.spawnBoarderEvent();
          return;
        }
      }
      if (v.elapsedDays >= v.totalDays) {
        this.completeVoyage();
      } else {
        this.emit("stateChanged", this.state);
      }
    }
    advanceCalendar(days) {
      const prevMonsoon = getMonsoonInfo(this.state.month).type;
      this.state.totalDays += days;
      this.state.day += days;
      while (this.state.day > 30) {
        this.state.day -= 30;
        this.state.month += 1;
        if (this.state.month > 12) {
          this.state.month = 1;
          this.state.year += 1;
        }
      }
      const nextMonsoon = getMonsoonInfo(this.state.month).type;
      if (prevMonsoon !== nextMonsoon && this.state.totalDays > 25) {
        this.triggerConcept("monsoon_shift");
      }
    }
    spawnWeatherEvent(v) {
      const monsoon = getMonsoonInfo(this.state.month);
      const isDoldrums = monsoon.type === "TRANSITION";
      const rationsNeeded = this.state.activeScholar === "navigator" ? 4 : 6;
      const canSpendRations = this.state.rations >= rationsNeeded;
      this.state.activeEvent = {
        type: "weather",
        title: isDoldrums ? "Doldrums Dead Calm!" : "Monsoon Squall Ahead!",
        description: isDoldrums ? "The ocean turns to glass as the shifting winds die out completely. Sails hang limp under the hot sun." : "Dark thunderheads race across the horizon with lashing rain and steep swells threatening the Treasure Ships.",
        scholarTip: this.state.activeScholar === "navigator" ? "Master Lin charts a safer wind edge, reducing Emergency Rations needed to 4!" : "Tip: Assigning Master Lin (Navigator) lowers storm rations and speeds up headwind crossings.",
        choices: [
          {
            id: "push_through",
            label: `Spend ${rationsNeeded} Emergency Rations & Push Through`,
            detail: canSpendRations ? `Keep your heading to ${PORT_MAP[v.toId].name} safely (+5 Morale).` : `Not enough rations! (Need ${rationsNeeded}, have ${this.state.rations})`,
            disabled: !canSpendRations
          },
          {
            id: "safe_harbor",
            label: `Alter Course to Safe Harbor (${PORT_MAP[v.fromId].name})`,
            detail: "Return safely to your departure port (+4 days, -5 Morale, saves rations)."
          },
          {
            id: "weather_it",
            label: "Brace the Hull Without Rations",
            detail: "Press on under reduced sails (-14 Morale, -8 extra Freshwater)."
          }
        ]
      };
      this.emit("sfx", "weather");
      if (!this.state.seenConcepts.includes("weather_event")) {
        this.state.seenConcepts.push("weather_event");
        this.state.pendingConcept = CONCEPT_MODALS.weather_event;
      }
      this.emit("stateChanged", this.state);
    }
    spawnBoarderEvent() {
      const diplomatActive = this.state.activeScholar === "diplomat";
      const navActive = this.state.activeScholar === "navigator";
      const giftCost = diplomatActive ? 2 : 4;
      const canGiftPorcelain = this.state.porcelain >= giftCost;
      const canGiftSilk = this.state.silk >= giftCost;
      this.state.activeEvent = {
        type: "boarders",
        title: "Hostile Raiders Sighted!",
        description: "Fast armed vessels emerge from a coastal cove, demanding passage fees along this narrow shipping lane.",
        scholarTip: diplomatActive ? "Envoy Chen speaks their dialect\u2014cutting Diplomatic Parley gift cost in half!" : navActive ? "Master Lin spots a hidden wind channel for clean Tactical Evasion!" : "Tip: Envoy Chen halves Parley costs; Master Lin enables clean Evasion.",
        choices: [
          {
            id: "parley_porcelain",
            label: `Diplomatic Parley: Gift ${giftCost} Porcelain`,
            detail: canGiftPorcelain ? "Secure peaceful passage and regional respect (+8 Morale, +35 Score)." : `Need ${giftCost} Porcelain (have ${this.state.porcelain}).`,
            disabled: !canGiftPorcelain
          },
          {
            id: "parley_silk",
            label: `Diplomatic Parley: Gift ${giftCost} Silk`,
            detail: canGiftSilk ? "Present woven silk banners for safe escort (+8 Morale, +35 Score)." : `Need ${giftCost} Silk (have ${this.state.silk}).`,
            disabled: !canGiftSilk
          },
          {
            id: "evade",
            label: navActive ? "Master Lin Tactical Evasion" : "Outrun Through Open Swell",
            detail: navActive ? "Slip past cleanly with zero damage (+2 days, +4 Morale)!" : "Hard sail maneuver (-12 Morale, -4 Rations)."
          }
        ]
      };
      this.emit("sfx", "parley");
      if (!this.state.seenConcepts.includes("diplomatic_parley")) {
        this.state.seenConcepts.push("diplomatic_parley");
        this.state.pendingConcept = CONCEPT_MODALS.diplomatic_parley;
      }
      this.emit("stateChanged", this.state);
    }
    resolveEventChoice(choiceId) {
      const ev = this.state.activeEvent;
      const v = this.state.activeVoyage;
      if (!ev || !v) return;
      if (ev.type === "weather") {
        const rationsNeeded = this.state.activeScholar === "navigator" ? 4 : 6;
        if (choiceId === "push_through" && this.state.rations >= rationsNeeded) {
          this.state.rations -= rationsNeeded;
          this.state.morale = Math.min(100, this.state.morale + 5);
          this.state.score += 25;
          this.setToast("Crew rallied with Emergency Rations and sailed cleanly through!");
          this.emit("sfx", "bell");
        } else if (choiceId === "safe_harbor") {
          this.state.morale = Math.max(0, this.state.morale - 5);
          this.advanceCalendar(4);
          this.state.activeVoyage = null;
          this.state.activeEvent = null;
          this.setToast(`Diverted safely back to ${PORT_MAP[v.fromId].name}.`);
          this.emit("sfx", "bell");
          this.emit("stateChanged", this.state);
          return;
        } else {
          this.state.morale = Math.max(0, this.state.morale - 14);
          this.state.water = Math.max(0, Number((this.state.water - 8).toFixed(1)));
          this.setToast("Weathered the storm with battered rigging (-14 Morale, -8 Water).");
        }
      } else if (ev.type === "boarders") {
        const giftCost = this.state.activeScholar === "diplomat" ? 2 : 4;
        if (choiceId === "parley_porcelain" && this.state.porcelain >= giftCost) {
          this.state.porcelain -= giftCost;
          this.state.morale = Math.min(100, this.state.morale + 8);
          this.state.score += 35;
          this.setToast("Diplomatic Parley succeeded! Raiders saluted and cleared the lane.");
          this.emit("sfx", "trade");
        } else if (choiceId === "parley_silk" && this.state.silk >= giftCost) {
          this.state.silk -= giftCost;
          this.state.morale = Math.min(100, this.state.morale + 8);
          this.state.score += 35;
          this.setToast("Silk parley won safe passage across the strait!");
          this.emit("sfx", "trade");
        } else {
          if (this.state.activeScholar === "navigator") {
            this.advanceCalendar(2);
            this.state.morale = Math.min(100, this.state.morale + 4);
            this.state.score += 20;
            this.setToast("Master Lin outmaneuvered the raiders using a coastal current!");
            this.emit("sfx", "bell");
          } else {
            this.state.morale = Math.max(0, this.state.morale - 12);
            this.state.rations = Math.max(0, this.state.rations - 4);
            this.setToast("Escaped the raiders after a tense chase (-12 Morale, -4 Rations).");
          }
        }
      }
      this.state.activeEvent = null;
      v.pausedForEvent = false;
      if (this.state.water <= 0) {
        this.triggerGameOver("Freshwater reserves depleted during the crisis at sea.");
        return;
      }
      if (this.state.morale <= 0) {
        this.triggerGameOver("Fleet Morale collapsed after repeated hardships without rations or safe harbor.");
        return;
      }
      this.emit("stateChanged", this.state);
    }
    completeVoyage() {
      const v = this.state.activeVoyage;
      if (!v) return;
      const dest = PORT_MAP[v.toId];
      this.state.currentPortId = dest.id;
      this.state.selectedPortId = dest.id;
      this.state.activeVoyage = null;
      if (!this.state.visitedPorts.includes(dest.id)) {
        this.state.visitedPorts.push(dest.id);
        this.state.score += 30;
      }
      if (dest.isEastAfricaGoal && !this.state.reachedEastAfrica) {
        this.state.reachedEastAfrica = true;
        this.state.score += 250;
        this.setToast(`Milestone! Reached East Africa at ${dest.name}! Now sail home to Nanjing with the SW Monsoon.`);
        this.emit("sfx", "victory");
      } else {
        this.setToast(`Arrived at ${dest.name} (${dest.regionLabel}).`);
        this.emit("sfx", "bell");
      }
      this.state.morale = Math.min(100, this.state.morale + 4);
      if (dest.water === "scarce" && !this.state.seenConcepts.includes("freshwater_tankers")) {
        this.triggerConcept("freshwater_tankers");
      } else if (this.state.visitedPorts.length === 3 && !this.state.seenConcepts.includes("scholar_assignment")) {
        this.triggerConcept("scholar_assignment");
      }
      if (dest.isHome && this.state.reachedEastAfrica && this.state.tributeSeals.length >= VICTORY_SEALS_REQUIRED) {
        this.state.screen = "victory";
        this.state.score += 500 + this.state.spices * 5 + Math.round(this.state.morale * 2);
        this.emit("sfx", "victory");
      }
      this.emit("portArrived", dest);
      this.emit("stateChanged", this.state);
    }
    refillFreshwater() {
      const port = PORT_MAP[this.state.currentPortId];
      if (!port || this.state.activeVoyage) return false;
      if (this.state.water >= this.state.maxWater) {
        this.setToast("Freshwater Tankers are already full!");
        return false;
      }
      if (port.water === "scarce") {
        const cost = port.waterCostRations ?? 3;
        if (this.state.rations < cost) {
          this.setToast(`Water is scarce here! Need ${cost} Rations to barter for cistern water.`);
          return false;
        }
        this.state.rations -= cost;
        this.state.water = Math.min(this.state.maxWater, this.state.water + Math.round(this.state.maxWater * 0.65));
        this.setToast(`Bartered ${cost} Rations for desert cistern water at ${port.name}.`);
      } else if (port.water === "moderate") {
        this.state.water = Math.min(this.state.maxWater, this.state.water + Math.round(this.state.maxWater * 0.75));
        this.advanceCalendar(1);
        this.setToast(`Refilled Freshwater Tankers from ${port.name} wells (+1 day).`);
      } else {
        this.state.water = this.state.maxWater;
        this.setToast(`Freshwater Tankers filled to ${this.state.maxWater} at ${port.name}!`);
      }
      this.emit("sfx", "trade");
      this.emit("stateChanged", this.state);
      return true;
    }
    upgradeTankers() {
      const port = PORT_MAP[this.state.currentPortId];
      if (!port || !port.isMajorHub || this.state.activeVoyage) return false;
      if (this.state.tankerLevel >= 3) return false;
      const spiceCost = this.state.tankerLevel === 1 ? 10 : 18;
      if (this.state.spices < spiceCost) {
        this.setToast(`Need ${spiceCost} Spices to outfit an extra Freshwater Tanker.`);
        return false;
      }
      this.state.spices -= spiceCost;
      this.state.tankerLevel += 1;
      this.state.maxWater += 35;
      this.state.water = this.state.maxWater;
      this.state.score += 120;
      this.setToast(`Tanker Fleet upgraded to Tier ${this.state.tankerLevel}! Max Freshwater is now ${this.state.maxWater}.`);
      this.emit("sfx", "seal");
      this.emit("stateChanged", this.state);
      return true;
    }
    executeTrade(offerId) {
      const port = PORT_MAP[this.state.currentPortId];
      if (!port || this.state.activeVoyage) return false;
      const offer = port.trades.find((t) => t.id === offerId);
      if (!offer) return false;
      if (this.state[offer.giveResource] < offer.giveAmount) {
        this.setToast(`Not enough ${offer.giveResource} for this exchange.`);
        return false;
      }
      this.state[offer.giveResource] -= offer.giveAmount;
      let gained = offer.receiveAmount;
      if (this.state.activeScholar === "diplomat") {
        gained = Math.round(gained * 1.35);
      }
      if (this.state.activeScholar === "botanist" && offer.receiveResource === "spices") {
        gained += 2;
      }
      if (offer.receiveResource === "rations") {
        this.state.rations = Math.min(this.state.maxRations, this.state.rations + gained);
      } else {
        this.state[offer.receiveResource] += gained;
      }
      this.state.score += offer.bonusGoldScore;
      if (this.state.tutorialStep === 3) {
        this.state.tutorialStep = 4;
      }
      this.setToast(`Traded ${offer.giveAmount} ${offer.giveResource} for +${gained} ${offer.receiveResource}!`);
      this.emit("sfx", "trade");
      this.emit("stateChanged", this.state);
      return true;
    }
    collectTributeSeal() {
      const port = PORT_MAP[this.state.currentPortId];
      if (!port || !port.hasTributeSeal || !port.tributeCost || this.state.activeVoyage) return false;
      if (this.state.tributeSeals.includes(port.id)) return false;
      const costAmt = this.state.activeScholar === "diplomat" ? Math.max(3, port.tributeCost.amount - 2) : port.tributeCost.amount;
      if (this.state[port.tributeCost.resource] < costAmt) {
        this.setToast(`Need ${costAmt} ${port.tributeCost.resource} to exchange Imperial Tribute at ${port.name}.`);
        return false;
      }
      this.state[port.tributeCost.resource] -= costAmt;
      const bonusSpices = (port.tributeRewardSpices ?? 10) + (this.state.activeScholar === "diplomat" ? 4 : 0);
      this.state.spices += bonusSpices;
      this.state.morale = Math.min(100, this.state.morale + 10);
      this.state.tributeSeals.push(port.id);
      this.state.score += 180;
      if (this.state.tutorialStep === 3) {
        this.state.tutorialStep = 4;
      }
      this.setToast(`Red Tribute Seal stamped at ${port.name}! (+${bonusSpices} Spices, +10 Morale)`);
      this.emit("sfx", "seal");
      this.emit("sealStamped", port);
      this.emit("stateChanged", this.state);
      return true;
    }
    waitForMonsoon() {
      if (this.state.activeVoyage || this.state.screen !== "playing") return;
      this.advanceCalendar(30);
      this.state.morale = Math.min(100, this.state.morale + 2);
      const m = getMonsoonInfo(this.state.month);
      this.setToast(`Waited 1 month in harbor. Now ${MONTH_NAMES[this.state.month - 1]} Year ${this.state.year} \u2014 ${m.shortLabel}.`);
      this.emit("sfx", "scroll");
      this.emit("stateChanged", this.state);
    }
    triggerGameOver(reason) {
      this.state.activeVoyage = null;
      this.state.activeEvent = null;
      this.state.screen = "gameover";
      this.state.gameOverReason = reason;
      this.emit("sfx", "weather");
      this.emit("stateChanged", this.state);
    }
    setToast(msg) {
      this.state.lastToast = msg;
      this.emit("toast", msg);
    }
  };

  // src/scenes/ChartScene.ts
  var ChartScene = class extends import_phaser.default.Scene {
    sim;
    portNodes = /* @__PURE__ */ new Map();
    lanesGraphics;
    windGraphics;
    wakeGraphics;
    shipSprite;
    shipMarker;
    windParticles = [];
    wakeTrail = [];
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    dragMoved = false;
    bobTime = 0;
    stateListener;
    resizeListener;
    constructor() {
      super({ key: "ChartScene" });
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("silk_chart_bg", "assets/backgrounds/silk_chart_bg.png");
      this.load.image("treasure_ship", "assets/sprites/treasure_ship.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
      this.load.image("vermilion_seal", "assets/sprites/vermilion_seal.png");
    }
    create() {
      this.portNodes.clear();
      this.wakeTrail = [];
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.bobTime = 0;
      const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "silk_chart_bg");
      bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      bg.setDepth(0);
      const seaTint = this.add.rectangle(
        WORLD_WIDTH / 2,
        WORLD_HEIGHT / 2,
        WORLD_WIDTH,
        WORLD_HEIGHT,
        5145724,
        0.27
      );
      seaTint.setDepth(1);
      this.drawRhumbLinesAndCompasses();
      this.drawLandmasses();
      this.windGraphics = this.add.graphics().setDepth(5);
      this.lanesGraphics = this.add.graphics().setDepth(6);
      this.wakeGraphics = this.add.graphics().setDepth(8);
      this.windParticles = [];
      for (let i = 0; i < 64; i++) {
        this.windParticles.push({
          x: Math.random() * WORLD_WIDTH,
          y: 520 + Math.random() * (WORLD_HEIGHT - 580),
          len: 36 + Math.random() * 44,
          speed: 38 + Math.random() * 34,
          alpha: 0.18 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2
        });
      }
      this.createPortNodes();
      const startPort = PORT_MAP[this.sim.state.currentPortId] ?? PORTS[0];
      this.shipMarker = this.add.circle(startPort.x, startPort.y + 8, 22, 12070436, 0.22).setStrokeStyle(2, 12070436, 0.85).setDepth(13);
      this.shipSprite = this.add.image(startPort.x, startPort.y - 10, "treasure_ship").setScale(0.36).setFlipX(true).setDepth(15);
      const cam = this.cameras.main;
      cam.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      this.applyResponsiveZoom(this.scale.width, this.scale.height);
      this.centerOnPort("fuzhou", true);
      this.setupCameraInput();
      this.stateListener = () => this.refreshChartVisuals();
      this.sim.on("stateChanged", this.stateListener);
      this.resizeListener = (gameSize) => {
        this.applyResponsiveZoom(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeListener);
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        if (this.stateListener) this.sim.off("stateChanged", this.stateListener);
        if (this.resizeListener) this.scale.off("resize", this.resizeListener);
      });
      this.refreshChartVisuals();
    }
    drawRhumbLinesAndCompasses() {
      const g = this.add.graphics().setDepth(2);
      const centers = [
        { x: 1475, y: 1030, r: 95 },
        { x: 850, y: 890, r: 105 }
      ];
      g.lineStyle(1, 6046510, 0.14);
      for (const c of centers) {
        for (let i = 0; i < 16; i++) {
          const angle = i / 16 * Math.PI * 2;
          g.beginPath();
          g.moveTo(c.x, c.y);
          g.lineTo(c.x + Math.cos(angle) * 1800, c.y + Math.sin(angle) * 1800);
          g.strokePath();
        }
        const rose = this.add.image(c.x, c.y, "compass_rose").setDepth(3);
        rose.setDisplaySize(c.r * 2, c.r * 2);
        rose.setAlpha(0.68);
      }
      g.lineStyle(1, 6046510, 0.08);
      for (let x = 200; x < WORLD_WIDTH; x += 260) {
        g.lineBetween(x, 0, x, WORLD_HEIGHT);
      }
      for (let y = 200; y < WORLD_HEIGHT; y += 220) {
        g.lineBetween(0, y, WORLD_WIDTH, y);
      }
    }
    drawLandmasses() {
      const g = this.add.graphics().setDepth(4);
      for (const land of LANDMASSES) {
        const pts = land.points.map(([x, y]) => new import_phaser.default.Math.Vector2(x, y));
        g.lineStyle(14, 4945776, 0.14);
        g.strokePoints(pts, true);
        g.fillStyle(15259053, 0.96);
        g.fillPoints(pts, true);
        g.lineStyle(2.5, 4402977, 0.82);
        g.strokePoints(pts, true);
        g.lineStyle(1, 9399111, 0.34);
        g.strokePoints(pts, true);
        if (land.labelPos) {
          this.add.text(land.labelPos.x, land.labelPos.y, land.name, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "20px",
            fontStyle: "bold",
            color: "#5a402c",
            letterSpacing: 4
          }).setOrigin(0.5).setAlpha(0.72).setDepth(5);
        }
      }
      this.add.text(1845, 535, "INDOCHINA & SIAM", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#5a402c",
        letterSpacing: 3
      }).setOrigin(0.5).setAlpha(0.68).setDepth(5);
      const mountainClusters = [
        [2160, 290],
        [2280, 260],
        [1820, 410],
        [1220, 290],
        [1160, 500],
        [620, 220],
        [540, 430],
        [190, 680],
        [160, 940]
      ];
      g.lineStyle(1.6, 7032888, 0.34);
      for (const [mx, my] of mountainClusters) {
        g.beginPath();
        g.moveTo(mx - 36, my + 12);
        g.lineTo(mx - 14, my - 12);
        g.lineTo(mx + 4, my + 6);
        g.lineTo(mx + 22, my - 16);
        g.lineTo(mx + 44, my + 12);
        g.strokePath();
      }
      const seas = [
        { x: 2150, y: 740, text: "SOUTH CHINA SEA" },
        { x: 1410, y: 675, text: "BAY OF BENGAL" },
        { x: 875, y: 660, text: "ARABIAN SEA" },
        { x: 1050, y: 1120, text: "WESTERN INDIAN OCEAN" }
      ];
      for (const s of seas) {
        this.add.text(s.x, s.y, s.text, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "18px",
          fontStyle: "italic",
          color: "#254a44"
        }).setOrigin(0.5).setAlpha(0.66).setDepth(5);
      }
    }
    createPortNodes() {
      for (const port of PORTS) {
        const container = this.add.container(port.x, port.y).setDepth(10);
        const pulseRing = this.add.circle(0, 0, 18, 12070436, 0.16).setStrokeStyle(2, 12070436, 0.85).setVisible(false);
        const waterColor = port.water === "abundant" ? 2648674 : port.water === "moderate" ? 12092456 : 12070436;
        const radius = port.isHome || port.isMajorHub || port.hasTributeSeal ? 10 : 7.5;
        const outerRing = this.add.circle(0, 0, radius, 16247762, 1).setStrokeStyle(2.8, waterColor, 1);
        const innerDot = this.add.circle(0, 0, radius * 0.48, waterColor, 1);
        const sealIcon = this.add.image(15, -14, "vermilion_seal").setDisplaySize(22, 22).setVisible(false);
        const labelY = port.y > 1050 ? -22 : 20;
        const labelText = this.add.text(0, labelY, port.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: port.isMajorHub || port.isHome || port.isEastAfricaGoal ? "14px" : "12.5px",
          fontStyle: port.isMajorHub || port.isHome ? "bold" : "normal",
          color: "#2b1d14"
        }).setOrigin(0.5);
        const labelBg = this.add.rectangle(0, labelY, labelText.width + 10, labelText.height + 3, 16182228, 0.88).setStrokeStyle(1, 6046510, 0.34);
        container.add([pulseRing, outerRing, innerDot, sealIcon, labelBg, labelText]);
        const hitZone = this.add.circle(0, 0, 24, 16777215, 1e-3).setInteractive({ useHandCursor: true });
        container.add(hitZone);
        hitZone.on("pointerup", () => {
          if (this.dragMoved) return;
          this.sim.selectPort(port.id);
        });
        this.portNodes.set(port.id, {
          port,
          container,
          outerRing,
          innerDot,
          sealIcon,
          pulseRing,
          labelBg,
          labelText
        });
      }
    }
    setupCameraInput() {
      const cam = this.cameras.main;
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = cam.scrollX;
        this.camStartY = cam.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          cam.scrollX = this.camStartX - dx / cam.zoom;
          cam.scrollY = this.camStartY - dy / cam.zoom;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.input.on(
        "wheel",
        (_pointer, _gos, _dx, deltaY) => {
          const step = deltaY > 0 ? -0.1 : 0.1;
          this.zoomBy(step);
        }
      );
    }
    applyResponsiveZoom(width, height) {
      const cam = this.cameras.main;
      if (!cam) return;
      const minFit = Math.max(width / WORLD_WIDTH, height / WORLD_HEIGHT);
      const defaultZoom = width < 760 ? Math.max(minFit, 0.65) : Math.max(minFit, 0.72);
      cam.setZoom(import_phaser.default.Math.Clamp(defaultZoom, Math.max(0.45, minFit), 1.55));
    }
    zoomBy(delta) {
      const cam = this.cameras.main;
      if (!cam) return;
      const minFit = Math.max(this.scale.width / WORLD_WIDTH, this.scale.height / WORLD_HEIGHT);
      const next = import_phaser.default.Math.Clamp(cam.zoom + delta, Math.max(0.45, minFit), 1.6);
      cam.zoomTo(next, 180, "Sine.easeOut");
    }
    centerOnPort(portId, instant = false) {
      const port = PORT_MAP[portId];
      const cam = this.cameras.main;
      if (!port || !cam) return;
      const offsetX = this.scale.width >= 760 ? 180 : 0;
      const offsetY = 120;
      if (instant) {
        cam.centerOn(port.x + offsetX, port.y + offsetY);
      } else {
        cam.pan(port.x + offsetX, port.y + offsetY, 420, "Sine.easeInOut");
      }
    }
    centerOnFleet() {
      const cam = this.cameras.main;
      if (!cam || !this.shipSprite) return;
      cam.pan(this.shipSprite.x, this.shipSprite.y, 380, "Sine.easeInOut");
    }
    getShipPosition() {
      return {
        x: Math.round(this.shipSprite?.x ?? 0),
        y: Math.round(this.shipSprite?.y ?? 0)
      };
    }
    getCurvePoints(lane) {
      const a = PORT_MAP[lane.from];
      const b = PORT_MAP[lane.to];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      const offset = lane.curveOffset ?? 20;
      const cx = mx - dy / len * offset;
      const cy = my + dx / len * offset;
      return new import_phaser.default.Curves.QuadraticBezier(
        new import_phaser.default.Math.Vector2(a.x, a.y),
        new import_phaser.default.Math.Vector2(cx, cy),
        new import_phaser.default.Math.Vector2(b.x, b.y)
      );
    }
    refreshChartVisuals() {
      if (!this.lanesGraphics || !this.sim) return;
      const st = this.sim.state;
      const connected = new Set(getConnectedPortIds(st.currentPortId));
      this.lanesGraphics.clear();
      for (const lane of SEA_LANES) {
        const curve = this.getCurvePoints(lane);
        const isReachable = lane.from === st.currentPortId || lane.to === st.currentPortId;
        const isSelectedPreview = isReachable && (lane.from === st.selectedPortId || lane.to === st.selectedPortId);
        const isActiveVoyage = st.activeVoyage && (lane.from === st.activeVoyage.fromId && lane.to === st.activeVoyage.toId || lane.to === st.activeVoyage.fromId && lane.from === st.activeVoyage.toId);
        if (isActiveVoyage || isSelectedPreview) {
          this.lanesGraphics.lineStyle(3.6, 12070436, 0.85);
        } else if (isReachable) {
          this.lanesGraphics.lineStyle(2.4, 2648674, 0.62);
        } else {
          this.lanesGraphics.lineStyle(1.4, 6046510, 0.28);
        }
        const pts = curve.getPoints(22);
        for (let i = 0; i < pts.length - 1; i++) {
          if (!isActiveVoyage && !isSelectedPreview && i % 2 === 1) continue;
          this.lanesGraphics.lineBetween(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
        }
      }
      for (const [id, node] of this.portNodes) {
        const isSelected = id === st.selectedPortId;
        const isCurrent = id === st.currentPortId;
        const isSealed = st.tributeSeals.includes(id);
        const isTutorialTarget = st.tutorialStep === 1 && (id === "fuzhou" || id === "taicang");
        node.sealIcon.setVisible(isSealed);
        node.pulseRing.setVisible(isSelected || isTutorialTarget);
        node.outerRing.setFillStyle(
          isCurrent ? 16373900 : isSelected ? 16574433 : 16247762,
          1
        );
        if (isSelected || isCurrent || connected.has(id)) {
          node.labelBg.setAlpha(0.95);
          node.labelText.setAlpha(1);
        } else {
          node.labelBg.setAlpha(0.76);
          node.labelText.setAlpha(0.84);
        }
      }
      if (!st.activeVoyage) {
        const p = PORT_MAP[st.currentPortId];
        if (p) {
          this.shipSprite.setPosition(p.x, p.y - 10);
          this.shipMarker.setPosition(p.x, p.y + 6);
        }
      }
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.bobTime += dt;
      this.sim.update(dt);
      this.updateWindParticles(dt);
      const v = this.sim.state.activeVoyage;
      if (v) {
        const lane = findSeaLane(v.fromId, v.toId);
        if (lane) {
          const curve = this.getCurvePoints(lane);
          const t = lane.from === v.fromId ? v.progress : 1 - v.progress;
          const pos = curve.getPoint(import_phaser.default.Math.Clamp(t, 0, 1));
          const prevX = this.shipSprite.x;
          const bob = Math.sin(this.bobTime * 5.2) * 2.5;
          this.shipSprite.setPosition(pos.x, pos.y - 10 + bob);
          this.shipMarker.setPosition(pos.x, pos.y + 6);
          if (Math.abs(pos.x - prevX) > 0.05) {
            this.shipSprite.setFlipX(pos.x < prevX);
          }
          if (Math.random() < 0.45) {
            this.wakeTrail.push({ x: pos.x, y: pos.y + 4, alpha: 0.55 });
          }
        }
      } else {
        const p = PORT_MAP[this.sim.state.currentPortId];
        if (p) {
          const bob = Math.sin(this.bobTime * 2.6) * 2.2;
          this.shipSprite.setPosition(p.x, p.y - 10 + bob);
          this.shipMarker.setPosition(p.x, p.y + 6);
        }
      }
      const pulseScale = 1 + Math.sin(this.bobTime * 4.2) * 0.16;
      const selNode = this.portNodes.get(this.sim.state.selectedPortId);
      if (selNode) {
        selNode.pulseRing.setScale(pulseScale);
      }
      this.wakeGraphics.clear();
      for (let i = this.wakeTrail.length - 1; i >= 0; i--) {
        const w = this.wakeTrail[i];
        w.alpha -= dt * 0.55;
        if (w.alpha <= 0) {
          this.wakeTrail.splice(i, 1);
        } else {
          this.wakeGraphics.fillStyle(16777215, w.alpha * 0.65);
          this.wakeGraphics.fillCircle(w.x, w.y, 3.2);
        }
      }
    }
    updateWindParticles(dt) {
      const monsoon = getMonsoonInfo(this.sim.state.month);
      const color = monsoon.type === "NE_MONSOON" ? 2518118 : monsoon.type === "SW_MONSOON" ? 12090404 : 8088150;
      this.windGraphics.clear();
      for (const p of this.windParticles) {
        const vx = monsoon.type === "TRANSITION" ? Math.cos(this.bobTime + p.phase) * 14 : monsoon.vx * p.speed;
        const vy = monsoon.type === "TRANSITION" ? Math.sin(this.bobTime + p.phase) * 14 : monsoon.vy * p.speed;
        p.x += vx * dt;
        p.y += vy * dt;
        if (p.x < 80) p.x = WORLD_WIDTH - 80;
        if (p.x > WORLD_WIDTH - 80) p.x = 80;
        if (p.y < 500) p.y = WORLD_HEIGHT - 60;
        if (p.y > WORLD_HEIGHT - 60) p.y = 500;
        const tailX = p.x - (monsoon.type === "TRANSITION" ? 14 : monsoon.vx * p.len);
        const tailY = p.y - (monsoon.type === "TRANSITION" ? 8 : monsoon.vy * p.len);
        this.windGraphics.lineStyle(2, color, p.alpha);
        this.windGraphics.lineBetween(tailX, tailY, p.x, p.y);
        this.windGraphics.fillStyle(color, p.alpha * 1.2);
        this.windGraphics.fillCircle(p.x, p.y, 2.1);
      }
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
  var TRACKS = {
    bgm: "assets/audio/bgm_voyage.mp3",
    scroll: "assets/audio/scroll_unroll.wav",
    seal: "assets/audio/seal_stamp.wav",
    bell: "assets/audio/ship_bell.wav",
    trade: "assets/audio/trade_chime.wav",
    weather: "assets/audio/weather_alert.wav",
    parley: "assets/audio/parley_gong.wav",
    victory: "assets/audio/victory_fanfare.wav"
  };
  var GameAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "mtf_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async unlockAndStart() {
      try {
        await this.audio.unlock();
        if (!this.loaded) {
          this.loaded = true;
          await this.audio.load(TRACKS);
        }
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        }
      } catch {
      }
    }
    play(key) {
      if (!this.loaded) return;
      try {
        this.audio.playSfx(key, { jitter: 0.04 });
      } catch {
      }
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    root;
    sim;
    audio;
    scene;
    openModal = "none";
    toastTimer = null;
    toastMessage = "";
    isTouchDevice;
    constructor(root, sim, audio, scene) {
      this.root = root;
      this.sim = sim;
      this.audio = audio;
      this.scene = scene;
      this.isTouchDevice = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches === true;
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("sfx", (key) => {
        this.audio.play(key);
      });
      this.render();
    }
    showToast(msg) {
      this.toastMessage = msg;
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastMessage = "";
        this.render();
      }, 3400);
      this.render();
    }
    render() {
      const st = this.sim.state;
      if (st.screen === "title") {
        this.root.innerHTML = this.renderTitleOverlay();
        this.bindTitleEvents();
        return;
      }
      const parts = [];
      parts.push(this.renderTopHud(st));
      if (st.activeVoyage) {
        parts.push(this.renderVoyageBanner(st));
      }
      if (this.toastMessage) {
        parts.push(`<div class="toast">${this.escapeHtml(this.toastMessage)}</div>`);
      }
      parts.push(this.renderBottomHud(st));
      if (st.screen === "victory") {
        parts.push(this.renderVictoryModal(st));
      } else if (st.screen === "gameover") {
        parts.push(this.renderGameOverModal(st));
      } else if (st.pendingConcept) {
        parts.push(this.renderConceptModal(st));
      } else if (st.activeEvent) {
        parts.push(this.renderEventModal(st));
      } else if (this.openModal === "scholars") {
        parts.push(this.renderScholarsModal(st));
      } else if (this.openModal === "glossary") {
        parts.push(this.renderGlossaryModal());
      }
      this.root.innerHTML = parts.join("");
      this.bindHudEvents(st);
    }
    renderTitleOverlay() {
      const controlsHint = this.isTouchDevice ? "Drag to pan the silk chart \u2022 Tap ports to plot voyages" : "Drag to pan \u2022 Scroll to zoom \u2022 Click ports to plot voyages";
      return `
      <div class="title-backdrop" data-testid="title-overlay">
        <div class="title-scroll">
          <div class="title-seal-row">
            <img class="title-seal-img" src="assets/sprites/vermilion_seal.png" alt="Imperial Seal" />
            <img class="title-seal-img" src="assets/sprites/compass_rose.png" alt="Compass Rose" />
          </div>
          <div class="modal-kicker">Ming Dynasty Silk Scroll Nautical Logistics</div>
          <h1 class="title-main">Monsoon Treasure Fleet</h1>
          <p class="title-sub">
            Command the Grand Fleet Quartermaster's chart across <strong>32 Indian Ocean ports</strong>\u2014from Nanjing through Malacca, Calicut, and Hormuz to East Africa.
          </p>
          <div class="title-pillars">
            <div class="pillar">
              <strong>Monsoon Calendar</strong>
              Sail West with the NE Monsoon (Nov\u2013Mar) and return East with the SW Monsoon (May\u2013Sep).
            </div>
            <div class="pillar">
              <strong>Freshwater Tankers</strong>
              Sync water resupply stops and upgrade tanker ships before crossing dry Arabian coasts.
            </div>
            <div class="pillar">
              <strong>Diplomacy & Scholars</strong>
              Exchange porcelain for spices, stamp 5+ Tribute Seals, and parley safely across hostile straits.
            </div>
          </div>
          <button id="btn-start-expedition" class="start-cta" type="button">
            Begin Expedition
          </button>
          <div style="margin-top:10px; font-size:13px; color:var(--ink-soft);">
            ${controlsHint}
          </div>
        </div>
      </div>
    `;
    }
    renderTopHud(st) {
      const monsoon = getMonsoonInfo(st.month);
      const pillClass = monsoon.type === "NE_MONSOON" ? "monsoon-pill" : monsoon.type === "SW_MONSOON" ? "monsoon-pill sw" : "monsoon-pill calm";
      const waterWarn = st.water <= 28 ? "warn" : "good";
      const moraleWarn = st.morale <= 35 ? "warn" : "";
      const scholar = SCHOLARS.find((s) => s.id === st.activeScholar);
      return `
      <div class="hud-top">
        <div class="hud-cluster pointer-auto">
          <button id="btn-monsoon-info" class="${pillClass}" type="button" title="Click for Monsoon guide">
            <span class="wind-arrow" style="transform: rotate(${monsoon.arrowDeg}deg);">\u2794</span>
            <span><strong>${MONTH_NAMES[st.month - 1]} Yr ${st.year}</strong> \u2022 ${monsoon.shortLabel}</span>
          </button>
          <div class="hud-stat ${waterWarn}" title="Freshwater Tankers (Tier ${st.tankerLevel})">
            \u{1F4A7} <strong>${Math.ceil(st.water)}/${st.maxWater}</strong>
          </div>
          <div class="hud-stat" title="Emergency Rations for storms">
            \u{1F33E} <strong>${st.rations}</strong>
          </div>
          <div class="hud-stat ${moraleWarn}" title="Fleet Morale">
            \u2693 <strong>${st.morale}%</strong>
          </div>
        </div>

        <div class="hud-cluster pointer-auto">
          <div class="hud-stat" title="Imperial Porcelain">\u{1F3FA} <strong>${st.porcelain}</strong></div>
          <div class="hud-stat" title="Woven Silk">\u{1F9F5} <strong>${st.silk}</strong></div>
          <div class="hud-stat" title="Regional Spices & Tribute Goods">\u{1F33F} <strong>${st.spices}</strong></div>
          <div class="hud-stat ${st.tributeSeals.length >= VICTORY_SEALS_REQUIRED ? "good" : ""}" title="Collect 5+ Tribute Seals and reach East Africa, then return to Nanjing">
            \u{1F3EE} Seals <strong>${st.tributeSeals.length}/${VICTORY_SEALS_REQUIRED}</strong>${st.reachedEastAfrica ? " \u2022 Africa \u2713" : ""}
          </div>
        </div>

        <div class="hud-cluster pointer-auto">
          <button id="btn-scholars" class="hud-btn" type="button">
            \u{1F4DC} ${scholar ? scholar.name : "Scholars"}
          </button>
          <button id="btn-glossary" class="hud-btn" type="button">
            \u{1F4D6} Glossary
          </button>
          <button id="btn-mute" class="hud-btn" type="button" aria-label="Toggle Audio">
            ${st.muted ? "\u{1F507}" : "\u{1F50A}"}
          </button>
        </div>
      </div>
    `;
    }
    renderVoyageBanner(st) {
      const v = st.activeVoyage;
      const dest = PORT_MAP[v.toId];
      const pct = Math.round(v.progress * 100);
      return `
      <div class="voyage-banner">
        <span>\u26F5 Sailing to <strong>${dest.name}</strong></span>
        <span>Day ${v.elapsedDays}/${v.totalDays} (${pct}%)</span>
      </div>
    `;
    }
    renderBottomHud(st) {
      const showTutorial = st.tutorialStep < 4 && !st.activeEvent && !st.pendingConcept;
      const tutStep = TUTORIAL_STEPS[st.tutorialStep];
      const selectedPort = PORT_MAP[st.selectedPortId] ?? PORT_MAP[st.currentPortId];
      return `
      <div class="hud-bottom">
        <div class="left-stack">
          ${showTutorial && tutStep ? `
                <div class="tutorial-card pointer-auto">
                  <div class="tutorial-head">
                    <span class="tutorial-badge">Quartermaster Guide \u2022 Step ${st.tutorialStep + 1}/4</span>
                    <button id="btn-tut-skip" class="hud-btn" style="min-height:28px; padding:2px 8px; font-size:12px;" type="button">Skip</button>
                  </div>
                  <h3 class="tutorial-title">${tutStep.title}</h3>
                  <p class="tutorial-body">${tutStep.body}</p>
                  <div class="tutorial-actions">
                    <span style="font-size:12.5px; color:var(--vermilion-dark); margin-right:auto; align-self:center;">
                      ${tutStep.actionHint}
                    </span>
                    ${st.tutorialStep === 0 || st.tutorialStep === 3 ? `<button id="btn-tut-next" class="hud-btn primary" type="button">${st.tutorialStep === 3 ? "Finish" : "Next"}</button>` : ""}
                  </div>
                </div>
              ` : ""}
          <div class="map-controls pointer-auto">
            <button id="btn-zoom-in" class="icon-btn" type="button" title="Zoom In">+</button>
            <button id="btn-zoom-out" class="icon-btn" type="button" title="Zoom Out">\u2212</button>
            <button id="btn-center-fleet" class="hud-btn" type="button" title="Center on Treasure Fleet">
              \u{1F9ED} Fleet
            </button>
          </div>
        </div>

        ${this.renderPortDrawer(st, selectedPort)}
      </div>
    `;
    }
    renderPortDrawer(st, port) {
      const isHere = port.id === st.currentPortId;
      const plan = !isHere ? this.sim.computeVoyagePlan(port.id) : null;
      const isSealed = st.tributeSeals.includes(port.id);
      const waterLabel = port.water === "abundant" ? "\u{1F4A7} Abundant Water" : port.water === "moderate" ? "\u{1F4A7} Moderate Water" : "\u26A0\uFE0F Scarce Water";
      let bodyHtml = "";
      if (isHere) {
        const canUpgrade = port.isMajorHub && st.tankerLevel < 3;
        const upgradeCost = st.tankerLevel === 1 ? 10 : 18;
        const sealCost = port.tributeCost ? st.activeScholar === "diplomat" ? Math.max(3, port.tributeCost.amount - 2) : port.tributeCost.amount : 0;
        bodyHtml = `
        <div class="action-list">
          <div class="action-row">
            <div class="action-row-info">
              <strong>Refill Freshwater Tankers</strong>
              <span class="action-row-sub">${port.water === "scarce" ? `Costs ${port.waterCostRations ?? 3} Rations for desert cistern water` : port.water === "moderate" ? "Takes 1 day to fill from coastal wells" : "Free river resupply to full capacity"}</span>
            </div>
            <button id="btn-refill-water" class="hud-btn jade" type="button" ${st.water >= st.maxWater || st.activeVoyage ? "disabled" : ""}>Refill</button>
          </div>

          ${port.hasTributeSeal && port.tributeCost && !isSealed ? `
                <div class="action-row" style="border-color: var(--vermilion); background: #fff5f2;">
                  <div class="action-row-info">
                    <strong>\u{1F3EE} Stamp Imperial Tribute Seal</strong>
                    <span class="action-row-sub">Gift ${sealCost} ${port.tributeCost.resource} \u2192 +${port.tributeRewardSpices ?? 10} Spices & Seal</span>
                  </div>
                  <button id="btn-tribute-seal" class="hud-btn primary" type="button" ${st.activeVoyage ? "disabled" : ""}>Stamp Seal</button>
                </div>
              ` : ""}

          ${canUpgrade ? `
                <div class="action-row">
                  <div class="action-row-info">
                    <strong>Upgrade Water Tankers (Tier ${st.tankerLevel + 1})</strong>
                    <span class="action-row-sub">Cost: ${upgradeCost} Spices \u2192 +35 Max Freshwater</span>
                  </div>
                  <button id="btn-upgrade-tanker" class="hud-btn" type="button" ${st.spices < upgradeCost || st.activeVoyage ? "disabled" : ""}>Upgrade</button>
                </div>
              ` : ""}

          ${port.trades.map(
          (t) => `
              <div class="action-row">
                <div class="action-row-info">
                  <strong>${this.escapeHtml(t.label)}</strong>
                  <span class="action-row-sub">Give ${t.giveAmount} ${t.giveResource} \u2192 Gain ${t.receiveAmount}${st.activeScholar === "diplomat" ? "+" : ""} ${t.receiveResource}</span>
                </div>
                <button class="hud-btn btn-trade" data-offer="${t.id}" type="button" ${st[t.giveResource] < t.giveAmount || st.activeVoyage ? "disabled" : ""}>Trade</button>
              </div>
            `
        ).join("")}

          <div class="action-row">
            <div class="action-row-info">
              <strong>Wait 1 Month in Harbor</strong>
              <span class="action-row-sub">Advance calendar to catch a better Monsoon window</span>
            </div>
            <button id="btn-wait-month" class="hud-btn" type="button" ${st.activeVoyage ? "disabled" : ""}>Wait 30d</button>
          </div>
        </div>
      `;
      } else if (plan) {
        const windBadge = plan.alignment === "tailwind" ? "\u{1F7E2} Tailwind (+35% speed)" : plan.alignment === "headwind" ? "\u{1F534} Headwind (slow, high water)" : plan.alignment === "calm" ? "\u{1F7E1} Shifting Winds" : "\u{1F535} Crosswind";
        bodyHtml = `
        <div class="voyage-box">
          <div class="voyage-grid">
            <div><strong>Distance:</strong> ${plan.distanceNm} nm</div>
            <div><strong>Est. Time:</strong> ${plan.estimatedDays} days</div>
            <div><strong>Freshwater:</strong> ${plan.waterCost} units</div>
            <div><strong>Wind:</strong> ${windBadge}</div>
          </div>
          <button id="btn-set-sail" class="hud-btn primary" style="width:100%; justify-content:center;" type="button" ${st.activeVoyage ? "disabled" : ""}>
            \u26F5 Set Sail to ${this.escapeHtml(port.name)}
          </button>
          ${!plan.canAffordWater ? `<div style="margin-top:6px; font-size:12.5px; color:var(--vermilion-dark);">
                  \u26A0\uFE0F Warning: Projected water (${plan.waterCost}) exceeds current reserves (${Math.ceil(st.water)}). Refill or upgrade tankers first!
                </div>` : ""}
        </div>
      `;
      } else {
        bodyHtml = `
        <div class="voyage-box">
          <div style="font-size:13.5px; color:var(--ink-soft);">
            Not directly connected to <strong>${PORT_MAP[st.currentPortId].name}</strong>. Follow the highlighted green sea lanes to sail here port-by-port!
          </div>
        </div>
      `;
      }
      return `
      <aside class="port-drawer pointer-auto">
        <div class="port-header">
          <div>
            <h2 class="port-title">${this.escapeHtml(port.name)} ${isHere ? "\u2693" : ""}</h2>
            <div class="port-region">${this.escapeHtml(port.regionLabel)} \u2022 ${this.escapeHtml(port.specialty)}</div>
          </div>
          ${isSealed ? '<span class="tag seal">Sealed \u2713</span>' : ""}
        </div>
        <div class="port-tags">
          <span class="tag water-${port.water}">${waterLabel}</span>
          ${port.hasTributeSeal ? '<span class="tag seal">\u{1F3EE} Tribute Hub</span>' : ""}
          ${port.isEastAfricaGoal ? '<span class="tag">\u{1F30D} East Africa Goal</span>' : ""}
          ${port.isHome ? '<span class="tag">\u{1F3EF} Home Shipyard</span>' : ""}
        </div>
        <p class="port-note">${this.escapeHtml(port.historicalNote)}</p>
        ${bodyHtml}
      </aside>
    `;
    }
    renderConceptModal(st) {
      const c = st.pendingConcept;
      return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">${this.escapeHtml(c.kicker)}</div>
          <h2 class="modal-title">${this.escapeHtml(c.title)}</h2>
          <p class="modal-body">${this.escapeHtml(c.body)}</p>
          <div class="realworld-box">
            <strong>Real-World Logistics Connection:</strong> ${this.escapeHtml(c.realWorldConnection)}
          </div>
          <button id="btn-dismiss-concept" class="hud-btn primary" style="width:100%; justify-content:center;" type="button">
            Understood \u2014 Return to Chart
          </button>
        </div>
      </div>
    `;
    }
    renderEventModal(st) {
      const ev = st.activeEvent;
      const kicker = ev.type === "weather" ? "\u26C8\uFE0F Maritime Weather Event" : "\u{1F3F4}\u200D\u2620\uFE0F Sea Lane Encounter \u2022 Parley";
      return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">${kicker}</div>
          <h2 class="modal-title">${this.escapeHtml(ev.title)}</h2>
          <p class="modal-body">${this.escapeHtml(ev.description)}</p>
          ${ev.scholarTip ? `<div class="realworld-box">${this.escapeHtml(ev.scholarTip)}</div>` : ""}
          <div class="modal-choices">
            ${ev.choices.map(
        (ch) => `
                <button class="choice-btn btn-event-choice" data-choice="${ch.id}" type="button" ${ch.disabled ? "disabled" : ""}>
                  <strong>${this.escapeHtml(ch.label)}</strong>
                  <span>${this.escapeHtml(ch.detail)}</span>
                </button>
              `
      ).join("")}
          </div>
        </div>
      </div>
    `;
    }
    renderScholarsModal(st) {
      return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">Fleet Command \u2022 Specialized Scholars</div>
          <h2 class="modal-title">Assign Lead Scholar</h2>
          <p class="modal-body">
            Switch your Lead Scholar anytime to match the challenge ahead\u2014navigation against headwinds, water conservation across long seas, or diplomacy at trade hubs.
          </p>
          <div class="scholar-grid">
            ${SCHOLARS.map((sc) => {
        const active = st.activeScholar === sc.id;
        return `
                <div class="scholar-card ${active ? "active" : ""}">
                  <div>
                    <strong>${this.escapeHtml(sc.name)}</strong> \u2014 <span style="color:var(--ink-soft); font-size:13.5px;">${this.escapeHtml(sc.title)}</span>
                    <div style="font-size:13.5px; margin-top:4px;">${this.escapeHtml(sc.summary)}</div>
                    <div style="font-size:12.5px; color:var(--jade); margin-top:4px;">\u2022 ${sc.perks.join(" \u2022 ")}</div>
                  </div>
                  <button class="hud-btn ${active ? "jade" : "primary"} btn-assign-scholar" data-scholar="${sc.id}" type="button">
                    ${active ? "Active \u2713" : "Assign"}
                  </button>
                </div>
              `;
      }).join("")}
          </div>
          <button id="btn-close-modal" class="hud-btn" style="width:100%; justify-content:center;" type="button">
            Close
          </button>
        </div>
      </div>
    `;
    }
    renderGlossaryModal() {
      return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">K\u201312 Maritime & Logistics Reference</div>
          <h2 class="modal-title">Quartermaster's Glossary</h2>
          <div class="glossary-list">
            ${GLOSSARY_TERMS.map(
        (g) => `
              <div class="glossary-item">
                <strong>${this.escapeHtml(g.term)}</strong>
                <p>${this.escapeHtml(g.plainDefinition)}</p>
                <p style="color:var(--jade); margin-top:3px;"><em>In this game:</em> ${this.escapeHtml(g.inGameUse)}</p>
              </div>
            `
      ).join("")}
          </div>
          <button id="btn-close-modal" class="hud-btn primary" style="width:100%; justify-content:center;" type="button">
            Close Glossary
          </button>
        </div>
      </div>
    `;
    }
    renderVictoryModal(st) {
      return `
      <div class="modal-backdrop">
        <div class="scroll-modal" style="text-align:center;">
          <img class="title-seal-img" src="assets/sprites/vermilion_seal.png" alt="Imperial Seal" style="width:64px; height:64px; margin-bottom:6px;" />
          <div class="modal-kicker">Imperial Expedition Complete!</div>
          <h2 class="modal-title">Returned Triumphant to Nanjing</h2>
          <p class="modal-body">
            Grand Fleet Quartermaster, you mastered the Indian Ocean monsoons, synced your freshwater tankers, reached East Africa, and returned home with diplomatic tribute!
          </p>
          <div class="voyage-box" style="text-align:left;">
            <div class="voyage-grid">
              <div><strong>Expedition Score:</strong> ${st.score}</div>
              <div><strong>Voyage Length:</strong> ${st.year} yr, ${st.totalDays} days</div>
              <div><strong>Tribute Seals:</strong> ${st.tributeSeals.length}</div>
              <div><strong>Ports Visited:</strong> ${st.visitedPorts.length} / 32</div>
              <div><strong>Spices Brought Home:</strong> ${st.spices}</div>
              <div><strong>Final Morale:</strong> ${st.morale}%</div>
            </div>
          </div>
          <button id="btn-restart" class="start-cta" type="button">Sail Another Expedition</button>
        </div>
      </div>
    `;
    }
    renderGameOverModal(st) {
      return `
      <div class="modal-backdrop">
        <div class="scroll-modal" style="text-align:center;">
          <div class="modal-kicker">Expedition Halted</div>
          <h2 class="modal-title">Fleet Unable to Continue</h2>
          <p class="modal-body">${this.escapeHtml(st.gameOverReason)}</p>
          <div class="realworld-box" style="text-align:left;">
            <strong>Quartermaster Tip:</strong> Refill Freshwater at every Abundant port, upgrade your Tankers at Nanjing/Malacca/Calicut, and wait for the Northeast or Southwest Monsoon tailwind before crossing open ocean!
          </div>
          <button id="btn-restart" class="start-cta" type="button">Restart Expedition</button>
        </div>
      </div>
    `;
    }
    bindTitleEvents() {
      const startBtn = this.root.querySelector("#btn-start-expedition");
      startBtn?.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.startNewExpedition();
        this.scene.centerOnPort("fuzhou", false);
      });
    }
    bindHudEvents(st) {
      const unlockAudio = () => {
        void this.audio.unlockAndStart();
      };
      this.root.querySelector("#btn-monsoon-info")?.addEventListener("click", () => {
        unlockAudio();
        if (!st.seenConcepts.includes("monsoon_calendar")) {
          this.sim.triggerConcept("monsoon_calendar");
        } else {
          this.openModal = "glossary";
          this.render();
        }
      });
      this.root.querySelector("#btn-scholars")?.addEventListener("click", () => {
        unlockAudio();
        this.openModal = "scholars";
        this.render();
      });
      this.root.querySelector("#btn-glossary")?.addEventListener("click", () => {
        unlockAudio();
        this.openModal = "glossary";
        this.render();
      });
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        unlockAudio();
        const muted = this.audio.toggleMute();
        this.sim.setMuted(muted);
      });
      this.root.querySelector("#btn-zoom-in")?.addEventListener("click", () => {
        this.scene.zoomBy(0.18);
      });
      this.root.querySelector("#btn-zoom-out")?.addEventListener("click", () => {
        this.scene.zoomBy(-0.18);
      });
      this.root.querySelector("#btn-center-fleet")?.addEventListener("click", () => {
        this.scene.centerOnFleet();
      });
      this.root.querySelector("#btn-tut-next")?.addEventListener("click", () => {
        unlockAudio();
        this.sim.advanceTutorial();
      });
      this.root.querySelector("#btn-tut-skip")?.addEventListener("click", () => {
        this.sim.skipTutorial();
      });
      this.root.querySelector("#btn-refill-water")?.addEventListener("click", () => {
        unlockAudio();
        this.sim.refillFreshwater();
      });
      this.root.querySelector("#btn-tribute-seal")?.addEventListener("click", () => {
        unlockAudio();
        this.sim.collectTributeSeal();
      });
      this.root.querySelector("#btn-upgrade-tanker")?.addEventListener("click", () => {
        unlockAudio();
        this.sim.upgradeTankers();
      });
      this.root.querySelector("#btn-wait-month")?.addEventListener("click", () => {
        unlockAudio();
        this.sim.waitForMonsoon();
      });
      this.root.querySelector("#btn-set-sail")?.addEventListener("click", () => {
        unlockAudio();
        this.sim.startVoyage(st.selectedPortId);
      });
      this.root.querySelectorAll(".btn-trade").forEach((btn) => {
        btn.addEventListener("click", () => {
          unlockAudio();
          const offerId = btn.getAttribute("data-offer");
          if (offerId) this.sim.executeTrade(offerId);
        });
      });
      this.root.querySelector("#btn-dismiss-concept")?.addEventListener("click", () => {
        this.sim.dismissConcept();
      });
      this.root.querySelectorAll(".btn-event-choice").forEach((btn) => {
        btn.addEventListener("click", () => {
          const choiceId = btn.getAttribute("data-choice");
          if (choiceId) this.sim.resolveEventChoice(choiceId);
        });
      });
      this.root.querySelectorAll(".btn-assign-scholar").forEach((btn) => {
        btn.addEventListener("click", () => {
          const scId = btn.getAttribute("data-scholar");
          if (scId) {
            this.sim.setScholar(scId);
            this.openModal = "none";
            this.render();
          }
        });
      });
      this.root.querySelector("#btn-close-modal")?.addEventListener("click", () => {
        this.openModal = "none";
        this.render();
      });
      this.root.querySelector("#btn-restart")?.addEventListener("click", () => {
        unlockAudio();
        this.openModal = "none";
        this.sim.startNewExpedition();
        this.scene.centerOnPort("nanjing", false);
      });
    }
    escapeHtml(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
    const container = document.getElementById("game-container");
    const uiRoot = document.getElementById("ui-root");
    if (!container || !uiRoot) return;
    const sim = new GameSimulation();
    const audio = new GameAudio();
    const chartScene = new ChartScene();
    chartScene.bindSimulation(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      backgroundColor: "#dfd0b0",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [chartScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const hud = new HudController(uiRoot, sim, audio, chartScene);
    window.game = {
      get state() {
        const st = sim.state;
        const pos = chartScene.getShipPosition();
        return {
          screen: st.screen,
          score: st.score,
          lives: Math.max(0, Math.ceil(st.morale / 20)),
          player: { x: pos.x, y: pos.y, portId: st.currentPortId },
          water: st.water,
          rations: st.rations,
          morale: st.morale,
          tributeSeals: st.tributeSeals.length,
          reachedEastAfrica: st.reachedEastAfrica,
          month: st.month,
          year: st.year,
          tutorialStep: st.tutorialStep,
          isSailing: st.activeVoyage !== null
        };
      },
      sim(seconds) {
        const step = 1 / 30;
        let remaining = Math.max(0, seconds);
        while (remaining > 0) {
          const dt = Math.min(step, remaining);
          sim.update(dt);
          remaining -= dt;
        }
        hud.render();
      },
      pause() {
        sim.pause();
      },
      resume() {
        sim.resume();
      },
      startGame() {
        sim.startNewExpedition();
        chartScene.centerOnPort("nanjing", true);
      },
      selectPort(portId) {
        sim.selectPort(portId);
      },
      sailTo(portId) {
        return sim.startVoyage(portId);
      },
      getFleetState() {
        return sim.state;
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUI2dnhKYS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0NoYXJ0U2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvcG9ydHMudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9lZHVjYXRpb24udHMiLCAiLi4vc3JjL3N5c3RlbXMvc2ltdWxhdGlvbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENoYXJ0U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9DaGFydFNjZW5lJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBHYW1lU2ltdWxhdGlvbiB9IGZyb20gJy4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIHdpdGggZmFsbGJhY2sgc2VyaWYgaWYgZm9udCBsb2FkaW5nIGlzIGludGVycnVwdGVkXG4gICAgfVxuICB9XG5cbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY29udGFpbmVyJyk7XG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gIGlmICghY29udGFpbmVyIHx8ICF1aVJvb3QpIHJldHVybjtcblxuICBjb25zdCBzaW0gPSBuZXcgR2FtZVNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4gIGNvbnN0IGNoYXJ0U2NlbmUgPSBuZXcgQ2hhcnRTY2VuZSgpO1xuICBjaGFydFNjZW5lLmJpbmRTaW11bGF0aW9uKHNpbSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2RmZDBiMCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtjaGFydFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHVpUm9vdCwgc2ltLCBhdWRpbywgY2hhcnRTY2VuZSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdHMgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHN0ID0gc2ltLnN0YXRlO1xuICAgICAgY29uc3QgcG9zID0gY2hhcnRTY2VuZS5nZXRTaGlwUG9zaXRpb24oKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc3Quc2NyZWVuLFxuICAgICAgICBzY29yZTogc3Quc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwoc3QubW9yYWxlIC8gMjApKSxcbiAgICAgICAgcGxheWVyOiB7IHg6IHBvcy54LCB5OiBwb3MueSwgcG9ydElkOiBzdC5jdXJyZW50UG9ydElkIH0sXG4gICAgICAgIHdhdGVyOiBzdC53YXRlcixcbiAgICAgICAgcmF0aW9uczogc3QucmF0aW9ucyxcbiAgICAgICAgbW9yYWxlOiBzdC5tb3JhbGUsXG4gICAgICAgIHRyaWJ1dGVTZWFsczogc3QudHJpYnV0ZVNlYWxzLmxlbmd0aCxcbiAgICAgICAgcmVhY2hlZEVhc3RBZnJpY2E6IHN0LnJlYWNoZWRFYXN0QWZyaWNhLFxuICAgICAgICBtb250aDogc3QubW9udGgsXG4gICAgICAgIHllYXI6IHN0LnllYXIsXG4gICAgICAgIHR1dG9yaWFsU3RlcDogc3QudHV0b3JpYWxTdGVwLFxuICAgICAgICBpc1NhaWxpbmc6IHN0LmFjdGl2ZVZveWFnZSAhPT0gbnVsbCxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwID0gMSAvIDMwO1xuICAgICAgbGV0IHJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgICAgd2hpbGUgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbihzdGVwLCByZW1haW5pbmcpO1xuICAgICAgICBzaW0udXBkYXRlKGR0KTtcbiAgICAgICAgcmVtYWluaW5nIC09IGR0O1xuICAgICAgfVxuICAgICAgaHVkLnJlbmRlcigpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2UoKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5yZXN1bWUoKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0V4cGVkaXRpb24oKTtcbiAgICAgIGNoYXJ0U2NlbmUuY2VudGVyT25Qb3J0KCduYW5qaW5nJywgdHJ1ZSk7XG4gICAgfSxcbiAgICBzZWxlY3RQb3J0KHBvcnRJZDogc3RyaW5nKSB7XG4gICAgICBzaW0uc2VsZWN0UG9ydChwb3J0SWQpO1xuICAgIH0sXG4gICAgc2FpbFRvKHBvcnRJZDogc3RyaW5nKSB7XG4gICAgICByZXR1cm4gc2ltLnN0YXJ0Vm95YWdlKHBvcnRJZCk7XG4gICAgfSxcbiAgICBnZXRGbGVldFN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5zdGF0ZTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBmaW5kU2VhTGFuZSxcbiAgZ2V0Q29ubmVjdGVkUG9ydElkcyxcbiAgTEFORE1BU1NFUyxcbiAgUE9SVF9NQVAsXG4gIFBPUlRTLFxuICBTRUFfTEFORVMsXG4gIFdPUkxEX0hFSUdIVCxcbiAgV09STERfV0lEVEgsXG59IGZyb20gJy4uL2RhdGEvcG9ydHMnO1xuaW1wb3J0IHsgR2FtZVNpbXVsYXRpb24sIGdldE1vbnNvb25JbmZvIH0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IFBvcnREYXRhLCBTZWFMYW5lIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgV2luZFBhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxlbjogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUG9ydE5vZGVWaXN1YWwge1xuICBwb3J0OiBQb3J0RGF0YTtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBvdXRlclJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGlubmVyRG90OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzZWFsSWNvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwdWxzZVJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBDaGFydFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBHYW1lU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBwb3J0Tm9kZXMgPSBuZXcgTWFwPHN0cmluZywgUG9ydE5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgbGFuZXNHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3aW5kR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2FrZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNoaXBTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc2hpcE1hcmtlciE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgd2luZFBhcnRpY2xlczogV2luZFBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSB3YWtlVHJhaWw6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGFscGhhOiBudW1iZXIgfT4gPSBbXTtcblxuICBwcml2YXRlIGlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFggPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WSA9IDA7XG4gIHByaXZhdGUgZHJhZ01vdmVkID0gZmFsc2U7XG4gIHByaXZhdGUgYm9iVGltZSA9IDA7XG4gIHByaXZhdGUgc3RhdGVMaXN0ZW5lcj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgcmVzaXplTGlzdGVuZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdDaGFydFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltdWxhdGlvbihzaW06IEdhbWVTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NpbGtfY2hhcnRfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL3NpbGtfY2hhcnRfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmVhc3VyZV9zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL3RyZWFzdXJlX3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndmVybWlsaW9uX3NlYWwnLCAnYXNzZXRzL3Nwcml0ZXMvdmVybWlsaW9uX3NlYWwucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucG9ydE5vZGVzLmNsZWFyKCk7XG4gICAgdGhpcy53YWtlVHJhaWwgPSBbXTtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IDA7XG4gICAgdGhpcy5kcmFnU3RhcnRZID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WCA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFkgPSAwO1xuICAgIHRoaXMuYm9iVGltZSA9IDA7XG5cbiAgICAvLyAxLiBBZ2VkIHNpbGsgcGFyY2htZW50IGNoYXJ0IGJhc2VcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMiwgJ3NpbGtfY2hhcnRfYmcnKTtcbiAgICBiZy5zZXREaXNwbGF5U2l6ZShXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICBiZy5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSBNaW5nIGNlbGFkb24tdGVhbCBvY2VhbiB3YXRlcmNvbG9yIHdhc2ggc28gc2VhIHZzLiBwYXJjaG1lbnQgbGFuZCByZWFkcyBjcmlzcGx5XG4gICAgY29uc3Qgc2VhVGludCA9IHRoaXMuYWRkLnJlY3RhbmdsZShcbiAgICAgIFdPUkxEX1dJRFRIIC8gMixcbiAgICAgIFdPUkxEX0hFSUdIVCAvIDIsXG4gICAgICBXT1JMRF9XSURUSCxcbiAgICAgIFdPUkxEX0hFSUdIVCxcbiAgICAgIDB4NGU4NDdjLFxuICAgICAgMC4yNyxcbiAgICApO1xuICAgIHNlYVRpbnQuc2V0RGVwdGgoMSk7XG5cbiAgICAvLyAyLiBEZWNvcmF0aXZlIHJodW1iIGxpbmVzICYgTWluZyBjb21wYXNzIHJvc2VzXG4gICAgdGhpcy5kcmF3Umh1bWJMaW5lc0FuZENvbXBhc3NlcygpO1xuXG4gICAgLy8gMy4gSW5rLXdhc2ggbGFuZG1hc3NlcyAmIHJlZ2lvbiBjYWxsaWdyYXBoeVxuICAgIHRoaXMuZHJhd0xhbmRtYXNzZXMoKTtcblxuICAgIC8vIDQuIER5bmFtaWMgZ3JhcGhpY3MgbGF5ZXJzXG4gICAgdGhpcy53aW5kR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuICAgIHRoaXMubGFuZXNHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG4gICAgdGhpcy53YWtlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuXG4gICAgLy8gU2VlZCBhbmltYXRlZCBtb25zb29uIHdpbmQgc3RyZWFtbGluZXMgYWNyb3NzIHRoZSBvY2VhbiBsYXRpdHVkZXNcbiAgICB0aGlzLndpbmRQYXJ0aWNsZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIHRoaXMud2luZFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIFdPUkxEX1dJRFRILFxuICAgICAgICB5OiA1MjAgKyBNYXRoLnJhbmRvbSgpICogKFdPUkxEX0hFSUdIVCAtIDU4MCksXG4gICAgICAgIGxlbjogMzYgKyBNYXRoLnJhbmRvbSgpICogNDQsXG4gICAgICAgIHNwZWVkOiAzOCArIE1hdGgucmFuZG9tKCkgKiAzNCxcbiAgICAgICAgYWxwaGE6IDAuMTggKyBNYXRoLnJhbmRvbSgpICogMC4yNCxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDUuIEFsbCAzMiBpbnRlcmFjdGl2ZSBwb3J0IG5vZGVzXG4gICAgdGhpcy5jcmVhdGVQb3J0Tm9kZXMoKTtcblxuICAgIC8vIDYuIEFuaW1hdGVkIFRyZWFzdXJlIEZsZWV0IHRva2VuXG4gICAgY29uc3Qgc3RhcnRQb3J0ID0gUE9SVF9NQVBbdGhpcy5zaW0uc3RhdGUuY3VycmVudFBvcnRJZF0gPz8gUE9SVFNbMF07XG4gICAgdGhpcy5zaGlwTWFya2VyID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoc3RhcnRQb3J0LngsIHN0YXJ0UG9ydC55ICsgOCwgMjIsIDB4YjgyZTI0LCAwLjIyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4YjgyZTI0LCAwLjg1KVxuICAgICAgLnNldERlcHRoKDEzKTtcblxuICAgIHRoaXMuc2hpcFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3RhcnRQb3J0LngsIHN0YXJ0UG9ydC55IC0gMTAsICd0cmVhc3VyZV9zaGlwJylcbiAgICAgIC5zZXRTY2FsZSgwLjM2KVxuICAgICAgLnNldEZsaXBYKHRydWUpIC8vIEluaXRpYWxseSBmYWNpbmcgV2VzdCBmcm9tIE5hbmppbmcgdG93YXJkIEluZGlhbiBPY2VhblxuICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgIC8vIDcuIENhbWVyYSBzZXR1cCAmIHNtb290aCBwYW4vem9vbSBjb250cm9sc1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNhbS5zZXRCb3VuZHMoMCwgMCwgV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgdGhpcy5hcHBseVJlc3BvbnNpdmVab29tKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLmNlbnRlck9uUG9ydCgnZnV6aG91JywgdHJ1ZSk7XG5cbiAgICB0aGlzLnNldHVwQ2FtZXJhSW5wdXQoKTtcblxuICAgIC8vIDguIFN5bmMgbGlzdGVuZXJzXG4gICAgdGhpcy5zdGF0ZUxpc3RlbmVyID0gKCkgPT4gdGhpcy5yZWZyZXNoQ2hhcnRWaXN1YWxzKCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGVMaXN0ZW5lcik7XG5cbiAgICB0aGlzLnJlc2l6ZUxpc3RlbmVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZVpvb20oZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUxpc3RlbmVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoUGhhc2VyLlNjZW5lcy5FdmVudHMuU0hVVERPV04sICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnN0YXRlTGlzdGVuZXIpIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZUxpc3RlbmVyKTtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUxpc3RlbmVyKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVMaXN0ZW5lcik7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJlZnJlc2hDaGFydFZpc3VhbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JodW1iTGluZXNBbmRDb21wYXNzZXMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgY29uc3QgY2VudGVycyA9IFtcbiAgICAgIHsgeDogMTQ3NSwgeTogMTAzMCwgcjogOTUgfSxcbiAgICAgIHsgeDogODUwLCB5OiA4OTAsIHI6IDEwNSB9LFxuICAgIF07XG5cbiAgICBnLmxpbmVTdHlsZSgxLCAweDVjNDMyZSwgMC4xNCk7XG4gICAgZm9yIChjb25zdCBjIG9mIGNlbnRlcnMpIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xuICAgICAgICBjb25zdCBhbmdsZSA9IChpIC8gMTYpICogTWF0aC5QSSAqIDI7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKGMueCwgYy55KTtcbiAgICAgICAgZy5saW5lVG8oYy54ICsgTWF0aC5jb3MoYW5nbGUpICogMTgwMCwgYy55ICsgTWF0aC5zaW4oYW5nbGUpICogMTgwMCk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgICAgY29uc3Qgcm9zZSA9IHRoaXMuYWRkLmltYWdlKGMueCwgYy55LCAnY29tcGFzc19yb3NlJykuc2V0RGVwdGgoMyk7XG4gICAgICByb3NlLnNldERpc3BsYXlTaXplKGMuciAqIDIsIGMuciAqIDIpO1xuICAgICAgcm9zZS5zZXRBbHBoYSgwLjY4KTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgbG9uZ2l0dWRlL2xhdGl0dWRlIGdyaWQgaGFpcmxpbmVzXG4gICAgZy5saW5lU3R5bGUoMSwgMHg1YzQzMmUsIDAuMDgpO1xuICAgIGZvciAobGV0IHggPSAyMDA7IHggPCBXT1JMRF9XSURUSDsgeCArPSAyNjApIHtcbiAgICAgIGcubGluZUJldHdlZW4oeCwgMCwgeCwgV09STERfSEVJR0hUKTtcbiAgICB9XG4gICAgZm9yIChsZXQgeSA9IDIwMDsgeSA8IFdPUkxEX0hFSUdIVDsgeSArPSAyMjApIHtcbiAgICAgIGcubGluZUJldHdlZW4oMCwgeSwgV09STERfV0lEVEgsIHkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0xhbmRtYXNzZXMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG5cbiAgICBmb3IgKGNvbnN0IGxhbmQgb2YgTEFORE1BU1NFUykge1xuICAgICAgY29uc3QgcHRzID0gbGFuZC5wb2ludHMubWFwKChbeCwgeV0pID0+IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHgsIHkpKTtcblxuICAgICAgLy8gU29mdCBjb2FzdGFsIHdhdGVyY29sb3IgaGFsb1xuICAgICAgZy5saW5lU3R5bGUoMTQsIDB4NGI3NzcwLCAwLjE0KTtcbiAgICAgIGcuc3Ryb2tlUG9pbnRzKHB0cywgdHJ1ZSk7XG5cbiAgICAgIC8vIEFnZWQgd2FybSBwYXJjaG1lbnQtb2NocmUgbGFuZG1hc3MgZmlsbFxuICAgICAgZy5maWxsU3R5bGUoMHhlOGQ1YWQsIDAuOTYpO1xuICAgICAgZy5maWxsUG9pbnRzKHB0cywgdHJ1ZSk7XG5cbiAgICAgIC8vIENyaXNwIE1pbmcgaW5rLXdhc2ggY29hc3RsaW5lIG91dGxpbmVcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgMHg0MzJmMjEsIDAuODIpO1xuICAgICAgZy5zdHJva2VQb2ludHMocHRzLCB0cnVlKTtcblxuICAgICAgLy8gU3VidGxlIGlubmVyIGluayBoaWdobGlnaHRcbiAgICAgIGcubGluZVN0eWxlKDEsIDB4OGY2YjQ3LCAwLjM0KTtcbiAgICAgIGcuc3Ryb2tlUG9pbnRzKHB0cywgdHJ1ZSk7XG5cbiAgICAgIGlmIChsYW5kLmxhYmVsUG9zKSB7XG4gICAgICAgIHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQobGFuZC5sYWJlbFBvcy54LCBsYW5kLmxhYmVsUG9zLnksIGxhbmQubmFtZSwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyM1YTQwMmMnLFxuICAgICAgICAgICAgbGV0dGVyU3BhY2luZzogNCxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAgIC5zZXRBbHBoYSgwLjcyKVxuICAgICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZGQgSW5kb2NoaW5hIGxhYmVsICYgc3VidGxlIGluay13YXNoIG1vdW50YWluIGFyY3Mgb24gY29udGluZW50c1xuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCgxODQ1LCA1MzUsICdJTkRPQ0hJTkEgJiBTSUFNJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzVhNDAyYycsXG4gICAgICAgIGxldHRlclNwYWNpbmc6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0QWxwaGEoMC42OClcbiAgICAgIC5zZXREZXB0aCg1KTtcblxuICAgIGNvbnN0IG1vdW50YWluQ2x1c3RlcnM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgICAgWzIxNjAsIDI5MF0sIFsyMjgwLCAyNjBdLCBbMTgyMCwgNDEwXSwgWzEyMjAsIDI5MF0sIFsxMTYwLCA1MDBdLFxuICAgICAgWzYyMCwgMjIwXSwgWzU0MCwgNDMwXSwgWzE5MCwgNjgwXSwgWzE2MCwgOTQwXSxcbiAgICBdO1xuICAgIGcubGluZVN0eWxlKDEuNiwgMHg2YjUwMzgsIDAuMzQpO1xuICAgIGZvciAoY29uc3QgW214LCBteV0gb2YgbW91bnRhaW5DbHVzdGVycykge1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKG14IC0gMzYsIG15ICsgMTIpO1xuICAgICAgZy5saW5lVG8obXggLSAxNCwgbXkgLSAxMik7XG4gICAgICBnLmxpbmVUbyhteCArIDQsIG15ICsgNik7XG4gICAgICBnLmxpbmVUbyhteCArIDIyLCBteSAtIDE2KTtcbiAgICAgIGcubGluZVRvKG14ICsgNDQsIG15ICsgMTIpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gT2NlYW4gY2FsbGlncmFwaHkgbGFiZWxzXG4gICAgY29uc3Qgc2VhcyA9IFtcbiAgICAgIHsgeDogMjE1MCwgeTogNzQwLCB0ZXh0OiAnU09VVEggQ0hJTkEgU0VBJyB9LFxuICAgICAgeyB4OiAxNDEwLCB5OiA2NzUsIHRleHQ6ICdCQVkgT0YgQkVOR0FMJyB9LFxuICAgICAgeyB4OiA4NzUsIHk6IDY2MCwgdGV4dDogJ0FSQUJJQU4gU0VBJyB9LFxuICAgICAgeyB4OiAxMDUwLCB5OiAxMTIwLCB0ZXh0OiAnV0VTVEVSTiBJTkRJQU4gT0NFQU4nIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHMgb2Ygc2Vhcykge1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQocy54LCBzLnksIHMudGV4dCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnaXRhbGljJyxcbiAgICAgICAgICBjb2xvcjogJyMyNTRhNDQnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldEFscGhhKDAuNjYpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBvcnROb2RlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHBvcnQgb2YgUE9SVFMpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihwb3J0LngsIHBvcnQueSkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCBwdWxzZVJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDE4LCAweGI4MmUyNCwgMC4xNilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4YjgyZTI0LCAwLjg1KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnN0IHdhdGVyQ29sb3IgPVxuICAgICAgICBwb3J0LndhdGVyID09PSAnYWJ1bmRhbnQnXG4gICAgICAgICAgPyAweDI4NmE2MlxuICAgICAgICAgIDogcG9ydC53YXRlciA9PT0gJ21vZGVyYXRlJ1xuICAgICAgICAgICAgPyAweGI4ODQyOFxuICAgICAgICAgICAgOiAweGI4MmUyNDtcblxuICAgICAgY29uc3QgcmFkaXVzID0gcG9ydC5pc0hvbWUgfHwgcG9ydC5pc01ham9ySHViIHx8IHBvcnQuaGFzVHJpYnV0ZVNlYWwgPyAxMCA6IDcuNTtcbiAgICAgIGNvbnN0IG91dGVyUmluZyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgMCwgcmFkaXVzLCAweGY3ZWJkMiwgMSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIuOCwgd2F0ZXJDb2xvciwgMSk7XG5cbiAgICAgIGNvbnN0IGlubmVyRG90ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIHJhZGl1cyAqIDAuNDgsIHdhdGVyQ29sb3IsIDEpO1xuXG4gICAgICAvLyBWZXJtaWxpb24gY2hvcCBzZWFsIHN0YW1wICh2aXNpYmxlIHdoZW4gdHJpYnV0ZSBzZWFsIGlzIGNvbGxlY3RlZCEpXG4gICAgICBjb25zdCBzZWFsSWNvbiA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgxNSwgLTE0LCAndmVybWlsaW9uX3NlYWwnKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoMjIsIDIyKVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIC8vIExlZ2libGUgaW5rIG5hbWVwbGF0ZVxuICAgICAgY29uc3QgbGFiZWxZID0gcG9ydC55ID4gMTA1MCA/IC0yMiA6IDIwO1xuICAgICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgbGFiZWxZLCBwb3J0Lm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogcG9ydC5pc01ham9ySHViIHx8IHBvcnQuaXNIb21lIHx8IHBvcnQuaXNFYXN0QWZyaWNhR29hbCA/ICcxNHB4JyA6ICcxMi41cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogcG9ydC5pc01ham9ySHViIHx8IHBvcnQuaXNIb21lID8gJ2JvbGQnIDogJ25vcm1hbCcsXG4gICAgICAgICAgY29sb3I6ICcjMmIxZDE0JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCBsYWJlbFksIGxhYmVsVGV4dC53aWR0aCArIDEwLCBsYWJlbFRleHQuaGVpZ2h0ICsgMywgMHhmNmViZDQsIDAuODgpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLCAweDVjNDMyZSwgMC4zNCk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3B1bHNlUmluZywgb3V0ZXJSaW5nLCBpbm5lckRvdCwgc2VhbEljb24sIGxhYmVsQmcsIGxhYmVsVGV4dF0pO1xuXG4gICAgICAvLyBHZW5lcm91cyBpbnRlcmFjdGl2ZSBoaXQgYXJlYSBmb3IgdG91Y2ggYW5kIG1vdXNlXG4gICAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAwLCAyNCwgMHhmZmZmZmYsIDAuMDAxKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgY29udGFpbmVyLmFkZChoaXRab25lKTtcblxuICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHJldHVybjtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0UG9ydChwb3J0LmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnBvcnROb2Rlcy5zZXQocG9ydC5pZCwge1xuICAgICAgICBwb3J0LFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIG91dGVyUmluZyxcbiAgICAgICAgaW5uZXJEb3QsXG4gICAgICAgIHNlYWxJY29uLFxuICAgICAgICBwdWxzZVJpbmcsXG4gICAgICAgIGxhYmVsQmcsXG4gICAgICAgIGxhYmVsVGV4dCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBDYW1lcmFJbnB1dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuY2FtU3RhcnRYID0gY2FtLnNjcm9sbFg7XG4gICAgICB0aGlzLmNhbVN0YXJ0WSA9IGNhbS5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiA4KSB7XG4gICAgICAgIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRyYWdNb3ZlZCkge1xuICAgICAgICBjYW0uc2Nyb2xsWCA9IHRoaXMuY2FtU3RhcnRYIC0gZHggLyBjYW0uem9vbTtcbiAgICAgICAgY2FtLnNjcm9sbFkgPSB0aGlzLmNhbVN0YXJ0WSAtIGR5IC8gY2FtLnpvb207XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oXG4gICAgICAnd2hlZWwnLFxuICAgICAgKF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgX2dvczogdW5rbm93biwgX2R4OiBudW1iZXIsIGRlbHRhWTogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBkZWx0YVkgPiAwID8gLTAuMSA6IDAuMTtcbiAgICAgICAgdGhpcy56b29tQnkoc3RlcCk7XG4gICAgICB9LFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5UmVzcG9uc2l2ZVpvb20od2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IG1pbkZpdCA9IE1hdGgubWF4KHdpZHRoIC8gV09STERfV0lEVEgsIGhlaWdodCAvIFdPUkxEX0hFSUdIVCk7XG4gICAgY29uc3QgZGVmYXVsdFpvb20gPSB3aWR0aCA8IDc2MCA/IE1hdGgubWF4KG1pbkZpdCwgMC42NSkgOiBNYXRoLm1heChtaW5GaXQsIDAuNzIpO1xuICAgIGNhbS5zZXRab29tKFBoYXNlci5NYXRoLkNsYW1wKGRlZmF1bHRab29tLCBNYXRoLm1heCgwLjQ1LCBtaW5GaXQpLCAxLjU1KSk7XG4gIH1cblxuICBwdWJsaWMgem9vbUJ5KGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IG1pbkZpdCA9IE1hdGgubWF4KHRoaXMuc2NhbGUud2lkdGggLyBXT1JMRF9XSURUSCwgdGhpcy5zY2FsZS5oZWlnaHQgLyBXT1JMRF9IRUlHSFQpO1xuICAgIGNvbnN0IG5leHQgPSBQaGFzZXIuTWF0aC5DbGFtcChjYW0uem9vbSArIGRlbHRhLCBNYXRoLm1heCgwLjQ1LCBtaW5GaXQpLCAxLjYpO1xuICAgIGNhbS56b29tVG8obmV4dCwgMTgwLCAnU2luZS5lYXNlT3V0Jyk7XG4gIH1cblxuICBwdWJsaWMgY2VudGVyT25Qb3J0KHBvcnRJZDogc3RyaW5nLCBpbnN0YW50ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBwb3J0ID0gUE9SVF9NQVBbcG9ydElkXTtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIXBvcnQgfHwgIWNhbSkgcmV0dXJuO1xuICAgIC8vIFNsaWdodCByaWdodHdhcmQgdGFyZ2V0IG9mZnNldCBzaGlmdHMgdGhlIHBvcnQgbGVmdCBvZiB0aGUgcmlnaHQtaGFuZCBQb3J0IERyYXdlclxuICAgIGNvbnN0IG9mZnNldFggPSB0aGlzLnNjYWxlLndpZHRoID49IDc2MCA/IDE4MCA6IDA7XG4gICAgY29uc3Qgb2Zmc2V0WSA9IDEyMDtcbiAgICBpZiAoaW5zdGFudCkge1xuICAgICAgY2FtLmNlbnRlck9uKHBvcnQueCArIG9mZnNldFgsIHBvcnQueSArIG9mZnNldFkpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjYW0ucGFuKHBvcnQueCArIG9mZnNldFgsIHBvcnQueSArIG9mZnNldFksIDQyMCwgJ1NpbmUuZWFzZUluT3V0Jyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNlbnRlck9uRmxlZXQoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0gfHwgIXRoaXMuc2hpcFNwcml0ZSkgcmV0dXJuO1xuICAgIGNhbS5wYW4odGhpcy5zaGlwU3ByaXRlLngsIHRoaXMuc2hpcFNwcml0ZS55LCAzODAsICdTaW5lLmVhc2VJbk91dCcpO1xuICB9XG5cbiAgcHVibGljIGdldFNoaXBQb3NpdGlvbigpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiBNYXRoLnJvdW5kKHRoaXMuc2hpcFNwcml0ZT8ueCA/PyAwKSxcbiAgICAgIHk6IE1hdGgucm91bmQodGhpcy5zaGlwU3ByaXRlPy55ID8/IDApLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnZlUG9pbnRzKGxhbmU6IFNlYUxhbmUpOiBQaGFzZXIuQ3VydmVzLlF1YWRyYXRpY0JlemllciB7XG4gICAgY29uc3QgYSA9IFBPUlRfTUFQW2xhbmUuZnJvbV07XG4gICAgY29uc3QgYiA9IFBPUlRfTUFQW2xhbmUudG9dO1xuICAgIGNvbnN0IG14ID0gKGEueCArIGIueCkgLyAyO1xuICAgIGNvbnN0IG15ID0gKGEueSArIGIueSkgLyAyO1xuICAgIGNvbnN0IGR4ID0gYi54IC0gYS54O1xuICAgIGNvbnN0IGR5ID0gYi55IC0gYS55O1xuICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEsIE1hdGguaHlwb3QoZHgsIGR5KSk7XG4gICAgY29uc3Qgb2Zmc2V0ID0gbGFuZS5jdXJ2ZU9mZnNldCA/PyAyMDtcbiAgICBjb25zdCBjeCA9IG14IC0gKGR5IC8gbGVuKSAqIG9mZnNldDtcbiAgICBjb25zdCBjeSA9IG15ICsgKGR4IC8gbGVuKSAqIG9mZnNldDtcbiAgICByZXR1cm4gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoYS54LCBhLnkpLFxuICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoY3gsIGN5KSxcbiAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGIueCwgYi55KSxcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHJlZnJlc2hDaGFydFZpc3VhbHMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxhbmVzR3JhcGhpY3MgfHwgIXRoaXMuc2ltKSByZXR1cm47XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCBjb25uZWN0ZWQgPSBuZXcgU2V0KGdldENvbm5lY3RlZFBvcnRJZHMoc3QuY3VycmVudFBvcnRJZCkpO1xuXG4gICAgLy8gUmVkcmF3IHNlYSBsYW5lc1xuICAgIHRoaXMubGFuZXNHcmFwaGljcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgbGFuZSBvZiBTRUFfTEFORVMpIHtcbiAgICAgIGNvbnN0IGN1cnZlID0gdGhpcy5nZXRDdXJ2ZVBvaW50cyhsYW5lKTtcbiAgICAgIGNvbnN0IGlzUmVhY2hhYmxlID1cbiAgICAgICAgbGFuZS5mcm9tID09PSBzdC5jdXJyZW50UG9ydElkIHx8IGxhbmUudG8gPT09IHN0LmN1cnJlbnRQb3J0SWQ7XG4gICAgICBjb25zdCBpc1NlbGVjdGVkUHJldmlldyA9XG4gICAgICAgIGlzUmVhY2hhYmxlICYmXG4gICAgICAgIChsYW5lLmZyb20gPT09IHN0LnNlbGVjdGVkUG9ydElkIHx8IGxhbmUudG8gPT09IHN0LnNlbGVjdGVkUG9ydElkKTtcbiAgICAgIGNvbnN0IGlzQWN0aXZlVm95YWdlID1cbiAgICAgICAgc3QuYWN0aXZlVm95YWdlICYmXG4gICAgICAgICgobGFuZS5mcm9tID09PSBzdC5hY3RpdmVWb3lhZ2UuZnJvbUlkICYmIGxhbmUudG8gPT09IHN0LmFjdGl2ZVZveWFnZS50b0lkKSB8fFxuICAgICAgICAgIChsYW5lLnRvID09PSBzdC5hY3RpdmVWb3lhZ2UuZnJvbUlkICYmIGxhbmUuZnJvbSA9PT0gc3QuYWN0aXZlVm95YWdlLnRvSWQpKTtcblxuICAgICAgaWYgKGlzQWN0aXZlVm95YWdlIHx8IGlzU2VsZWN0ZWRQcmV2aWV3KSB7XG4gICAgICAgIHRoaXMubGFuZXNHcmFwaGljcy5saW5lU3R5bGUoMy42LCAweGI4MmUyNCwgMC44NSk7XG4gICAgICB9IGVsc2UgaWYgKGlzUmVhY2hhYmxlKSB7XG4gICAgICAgIHRoaXMubGFuZXNHcmFwaGljcy5saW5lU3R5bGUoMi40LCAweDI4NmE2MiwgMC42Mik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmxhbmVzR3JhcGhpY3MubGluZVN0eWxlKDEuNCwgMHg1YzQzMmUsIDAuMjgpO1xuICAgICAgfVxuXG4gICAgICAvLyBEcmF3IGRvdHRlZC9kYXNoZWQgbmF1dGljYWwgbGluZSBhbG9uZyBjdXJ2ZVxuICAgICAgY29uc3QgcHRzID0gY3VydmUuZ2V0UG9pbnRzKDIyKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBpZiAoIWlzQWN0aXZlVm95YWdlICYmICFpc1NlbGVjdGVkUHJldmlldyAmJiBpICUgMiA9PT0gMSkgY29udGludWU7XG4gICAgICAgIHRoaXMubGFuZXNHcmFwaGljcy5saW5lQmV0d2VlbihwdHNbaV0ueCwgcHRzW2ldLnksIHB0c1tpICsgMV0ueCwgcHRzW2kgKyAxXS55KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcG9ydCBub2RlIHN0YXRlc1xuICAgIGZvciAoY29uc3QgW2lkLCBub2RlXSBvZiB0aGlzLnBvcnROb2Rlcykge1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGlkID09PSBzdC5zZWxlY3RlZFBvcnRJZDtcbiAgICAgIGNvbnN0IGlzQ3VycmVudCA9IGlkID09PSBzdC5jdXJyZW50UG9ydElkO1xuICAgICAgY29uc3QgaXNTZWFsZWQgPSBzdC50cmlidXRlU2VhbHMuaW5jbHVkZXMoaWQpO1xuICAgICAgY29uc3QgaXNUdXRvcmlhbFRhcmdldCA9XG4gICAgICAgIHN0LnR1dG9yaWFsU3RlcCA9PT0gMSAmJiAoaWQgPT09ICdmdXpob3UnIHx8IGlkID09PSAndGFpY2FuZycpO1xuXG4gICAgICBub2RlLnNlYWxJY29uLnNldFZpc2libGUoaXNTZWFsZWQpO1xuICAgICAgbm9kZS5wdWxzZVJpbmcuc2V0VmlzaWJsZShpc1NlbGVjdGVkIHx8IGlzVHV0b3JpYWxUYXJnZXQpO1xuICAgICAgbm9kZS5vdXRlclJpbmcuc2V0RmlsbFN0eWxlKFxuICAgICAgICBpc0N1cnJlbnQgPyAweGY5ZDg4YyA6IGlzU2VsZWN0ZWQgPyAweGZjZTdlMSA6IDB4ZjdlYmQyLFxuICAgICAgICAxLFxuICAgICAgKTtcblxuICAgICAgaWYgKGlzU2VsZWN0ZWQgfHwgaXNDdXJyZW50IHx8IGNvbm5lY3RlZC5oYXMoaWQpKSB7XG4gICAgICAgIG5vZGUubGFiZWxCZy5zZXRBbHBoYSgwLjk1KTtcbiAgICAgICAgbm9kZS5sYWJlbFRleHQuc2V0QWxwaGEoMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBub2RlLmxhYmVsQmcuc2V0QWxwaGEoMC43Nik7XG4gICAgICAgIG5vZGUubGFiZWxUZXh0LnNldEFscGhhKDAuODQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFN5bmMgc2hpcCBwb3NpdGlvbiB3aGVuIGRvY2tlZFxuICAgIGlmICghc3QuYWN0aXZlVm95YWdlKSB7XG4gICAgICBjb25zdCBwID0gUE9SVF9NQVBbc3QuY3VycmVudFBvcnRJZF07XG4gICAgICBpZiAocCkge1xuICAgICAgICB0aGlzLnNoaXBTcHJpdGUuc2V0UG9zaXRpb24ocC54LCBwLnkgLSAxMCk7XG4gICAgICAgIHRoaXMuc2hpcE1hcmtlci5zZXRQb3NpdGlvbihwLngsIHAueSArIDYpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGEgLyAxMDAwKTtcbiAgICB0aGlzLmJvYlRpbWUgKz0gZHQ7XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb24gY2xvY2tcbiAgICB0aGlzLnNpbS51cGRhdGUoZHQpO1xuXG4gICAgLy8gVXBkYXRlIGFuaW1hdGVkIG1vbnNvb24gd2luZCBzdHJlYW1zXG4gICAgdGhpcy51cGRhdGVXaW5kUGFydGljbGVzKGR0KTtcblxuICAgIC8vIEFuaW1hdGUgVHJlYXN1cmUgU2hpcCBhbG9uZyBhY3RpdmUgc2VhIGxhbmUgb3IgZ2VudGxlIGhhcmJvciBib2JcbiAgICBjb25zdCB2ID0gdGhpcy5zaW0uc3RhdGUuYWN0aXZlVm95YWdlO1xuICAgIGlmICh2KSB7XG4gICAgICBjb25zdCBsYW5lID0gZmluZFNlYUxhbmUodi5mcm9tSWQsIHYudG9JZCk7XG4gICAgICBpZiAobGFuZSkge1xuICAgICAgICBjb25zdCBjdXJ2ZSA9IHRoaXMuZ2V0Q3VydmVQb2ludHMobGFuZSk7XG4gICAgICAgIGNvbnN0IHQgPSBsYW5lLmZyb20gPT09IHYuZnJvbUlkID8gdi5wcm9ncmVzcyA6IDEgLSB2LnByb2dyZXNzO1xuICAgICAgICBjb25zdCBwb3MgPSBjdXJ2ZS5nZXRQb2ludChQaGFzZXIuTWF0aC5DbGFtcCh0LCAwLCAxKSk7XG4gICAgICAgIGNvbnN0IHByZXZYID0gdGhpcy5zaGlwU3ByaXRlLng7XG4gICAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuYm9iVGltZSAqIDUuMikgKiAyLjU7XG4gICAgICAgIHRoaXMuc2hpcFNwcml0ZS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgLSAxMCArIGJvYik7XG4gICAgICAgIHRoaXMuc2hpcE1hcmtlci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgKyA2KTtcblxuICAgICAgICBpZiAoTWF0aC5hYnMocG9zLnggLSBwcmV2WCkgPiAwLjA1KSB7XG4gICAgICAgICAgdGhpcy5zaGlwU3ByaXRlLnNldEZsaXBYKHBvcy54IDwgcHJldlgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQWRkIHdha2UgdHJhaWwgZG90XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC40NSkge1xuICAgICAgICAgIHRoaXMud2FrZVRyYWlsLnB1c2goeyB4OiBwb3MueCwgeTogcG9zLnkgKyA0LCBhbHBoYTogMC41NSB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBwID0gUE9SVF9NQVBbdGhpcy5zaW0uc3RhdGUuY3VycmVudFBvcnRJZF07XG4gICAgICBpZiAocCkge1xuICAgICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLmJvYlRpbWUgKiAyLjYpICogMi4yO1xuICAgICAgICB0aGlzLnNoaXBTcHJpdGUuc2V0UG9zaXRpb24ocC54LCBwLnkgLSAxMCArIGJvYik7XG4gICAgICAgIHRoaXMuc2hpcE1hcmtlci5zZXRQb3NpdGlvbihwLngsIHAueSArIDYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFB1bHNlIHNlbGVjdGVkIHBvcnQgcmluZ1xuICAgIGNvbnN0IHB1bHNlU2NhbGUgPSAxICsgTWF0aC5zaW4odGhpcy5ib2JUaW1lICogNC4yKSAqIDAuMTY7XG4gICAgY29uc3Qgc2VsTm9kZSA9IHRoaXMucG9ydE5vZGVzLmdldCh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFBvcnRJZCk7XG4gICAgaWYgKHNlbE5vZGUpIHtcbiAgICAgIHNlbE5vZGUucHVsc2VSaW5nLnNldFNjYWxlKHB1bHNlU2NhbGUpO1xuICAgIH1cblxuICAgIC8vIFJlbmRlciB3YWtlIHJpcHBsZXNcbiAgICB0aGlzLndha2VHcmFwaGljcy5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLndha2VUcmFpbC5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgdyA9IHRoaXMud2FrZVRyYWlsW2ldO1xuICAgICAgdy5hbHBoYSAtPSBkdCAqIDAuNTU7XG4gICAgICBpZiAody5hbHBoYSA8PSAwKSB7XG4gICAgICAgIHRoaXMud2FrZVRyYWlsLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMud2FrZUdyYXBoaWNzLmZpbGxTdHlsZSgweGZmZmZmZiwgdy5hbHBoYSAqIDAuNjUpO1xuICAgICAgICB0aGlzLndha2VHcmFwaGljcy5maWxsQ2lyY2xlKHcueCwgdy55LCAzLjIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlV2luZFBhcnRpY2xlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbW9uc29vbiA9IGdldE1vbnNvb25JbmZvKHRoaXMuc2ltLnN0YXRlLm1vbnRoKTtcbiAgICBjb25zdCBjb2xvciA9XG4gICAgICBtb25zb29uLnR5cGUgPT09ICdORV9NT05TT09OJ1xuICAgICAgICA/IDB4MjY2YzY2XG4gICAgICAgIDogbW9uc29vbi50eXBlID09PSAnU1dfTU9OU09PTidcbiAgICAgICAgICA/IDB4Yjg3YzI0XG4gICAgICAgICAgOiAweDdiNmE1NjtcblxuICAgIHRoaXMud2luZEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMud2luZFBhcnRpY2xlcykge1xuICAgICAgY29uc3QgdnggPSBtb25zb29uLnR5cGUgPT09ICdUUkFOU0lUSU9OJyA/IE1hdGguY29zKHRoaXMuYm9iVGltZSArIHAucGhhc2UpICogMTQgOiBtb25zb29uLnZ4ICogcC5zcGVlZDtcbiAgICAgIGNvbnN0IHZ5ID0gbW9uc29vbi50eXBlID09PSAnVFJBTlNJVElPTicgPyBNYXRoLnNpbih0aGlzLmJvYlRpbWUgKyBwLnBoYXNlKSAqIDE0IDogbW9uc29vbi52eSAqIHAuc3BlZWQ7XG5cbiAgICAgIHAueCArPSB2eCAqIGR0O1xuICAgICAgcC55ICs9IHZ5ICogZHQ7XG5cbiAgICAgIGlmIChwLnggPCA4MCkgcC54ID0gV09STERfV0lEVEggLSA4MDtcbiAgICAgIGlmIChwLnggPiBXT1JMRF9XSURUSCAtIDgwKSBwLnggPSA4MDtcbiAgICAgIGlmIChwLnkgPCA1MDApIHAueSA9IFdPUkxEX0hFSUdIVCAtIDYwO1xuICAgICAgaWYgKHAueSA+IFdPUkxEX0hFSUdIVCAtIDYwKSBwLnkgPSA1MDA7XG5cbiAgICAgIGNvbnN0IHRhaWxYID0gcC54IC0gKG1vbnNvb24udHlwZSA9PT0gJ1RSQU5TSVRJT04nID8gMTQgOiBtb25zb29uLnZ4ICogcC5sZW4pO1xuICAgICAgY29uc3QgdGFpbFkgPSBwLnkgLSAobW9uc29vbi50eXBlID09PSAnVFJBTlNJVElPTicgPyA4IDogbW9uc29vbi52eSAqIHAubGVuKTtcblxuICAgICAgdGhpcy53aW5kR3JhcGhpY3MubGluZVN0eWxlKDIsIGNvbG9yLCBwLmFscGhhKTtcbiAgICAgIHRoaXMud2luZEdyYXBoaWNzLmxpbmVCZXR3ZWVuKHRhaWxYLCB0YWlsWSwgcC54LCBwLnkpO1xuICAgICAgLy8gU21hbGwgZGlyZWN0aW9uYWwgYXJyb3doZWFkIHRpcFxuICAgICAgdGhpcy53aW5kR3JhcGhpY3MuZmlsbFN0eWxlKGNvbG9yLCBwLmFscGhhICogMS4yKTtcbiAgICAgIHRoaXMud2luZEdyYXBoaWNzLmZpbGxDaXJjbGUocC54LCBwLnksIDIuMSk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgUG9ydERhdGEsIFNlYUxhbmUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XSURUSCA9IDI2MDA7XG5leHBvcnQgY29uc3QgV09STERfSEVJR0hUID0gMTMwMDtcblxuZXhwb3J0IGludGVyZmFjZSBMYW5kbWFzc1BvbHlnb24ge1xuICBuYW1lOiBzdHJpbmc7XG4gIGxhYmVsUG9zPzogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICBwb2ludHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+O1xufVxuXG4vKipcbiAqIFN0eWxpemVkIE1pbmcgc2lsay1zY3JvbGwgbGFuZG1hc3NlcyBmcmFtaW5nIHRoZSBJbmRpYW4gT2NlYW4gJiBTb3V0aCBDaGluYSBTZWEuXG4gKiBDb29yZGluYXRlcyBhcmUgaW4gMjYwMCB4IDEzMDAgd29ybGQgc3BhY2UgKEVhc3QgPSByaWdodCwgV2VzdCA9IGxlZnQpLlxuICovXG5leHBvcnQgY29uc3QgTEFORE1BU1NFUzogTGFuZG1hc3NQb2x5Z29uW10gPSBbXG4gIHtcbiAgICBuYW1lOiAnTUlORyBFTVBJUkUnLFxuICAgIGxhYmVsUG9zOiB7IHg6IDIyMTAsIHk6IDIxMCB9LFxuICAgIHBvaW50czogW1xuICAgICAgWzE1NDUsIDBdLCBbMjYwMCwgMF0sIFsyNjAwLCA0MjBdLCBbMjQ4MCwgNDE1XSwgWzI0NDUsIDM2NV0sXG4gICAgICBbMjM5NSwgNDI1XSwgWzIzNDAsIDQ5NV0sIFsyMjY1LCA1MzVdLCBbMjE4NSwgNTU1XSwgWzIxMDUsIDU2NV0sXG4gICAgICBbMjA1MCwgNTIwXSwgWzIwMjUsIDU2NV0sIFsyMDQ1LCA2NTBdLCBbMTk5NSwgNzI1XSwgWzE5MTUsIDc0NV0sXG4gICAgICBbMTg2NSwgNzA1XSwgWzE4MTUsIDY4NV0sIFsxNzY1LCA3NDVdLCBbMTc4NSwgODM1XSwgWzE4MjUsIDkwMF0sXG4gICAgICBbMTc4NSwgOTM1XSwgWzE3MzUsIDg3MF0sIFsxNjk1LCA3NjVdLCBbMTY2MCwgNjQ1XSwgWzE2MDUsIDU0NV0sXG4gICAgICBbMTU2NSwgNDEwXSwgWzE1MzUsIDIyMF0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdTVU1BVFJBJyxcbiAgICBsYWJlbFBvczogeyB4OiAxNjg1LCB5OiA5NzUgfSxcbiAgICBwb2ludHM6IFtcbiAgICAgIFsxNTg1LCA4NTVdLCBbMTY0NSwgODc1XSwgWzE3MjUsIDk0NV0sIFsxNzk1LCAxMDIwXSwgWzE4MTUsIDEwNzVdLFxuICAgICAgWzE3NjAsIDEwODVdLCBbMTY4NSwgMTAyNV0sIFsxNjA1LCA5NDVdLCBbMTU2NSwgODg1XSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0pBVkEnLFxuICAgIGxhYmVsUG9zOiB7IHg6IDE5NjUsIHk6IDExNTUgfSxcbiAgICBwb2ludHM6IFtcbiAgICAgIFsxODI1LCAxMTEwXSwgWzE5MjUsIDExMThdLCBbMjA1MCwgMTEzMF0sIFsyMTMwLCAxMTUwXSxcbiAgICAgIFsyMTEwLCAxMTg1XSwgWzE5OTAsIDExODBdLCBbMTg2NSwgMTE2Ml0sIFsxODEwLCAxMTQwXSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0JPUk5FTycsXG4gICAgbGFiZWxQb3M6IHsgeDogMjA4NSwgeTogODkwIH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICBbMjAxNSwgODI1XSwgWzIxMDUsIDc5NV0sIFsyMTg1LCA4NDVdLCBbMjE3NSwgOTQ1XSxcbiAgICAgIFsyMDk1LCA5OTVdLCBbMjAwNSwgOTY1XSwgWzE5ODUsIDg5NV0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdISU5EVVNUQU4nLFxuICAgIGxhYmVsUG9zOiB7IHg6IDExODUsIHk6IDQwMCB9LFxuICAgIHBvaW50czogW1xuICAgICAgWzg4NSwgMF0sIFsxNTQ1LCAwXSwgWzE1MzUsIDIyMF0sIFsxNTY1LCA0MTBdLCBbMTQ4NSwgNDU1XSxcbiAgICAgIFsxNDIwLCA0ODBdLCBbMTM3NSwgNTM1XSwgWzEzMTAsIDYyNV0sIFsxMjU1LCA3MjVdLCBbMTE5NSwgODE1XSxcbiAgICAgIFsxMTU1LCA4MjVdLCBbMTExNSwgNzM1XSwgWzEwNzUsIDYyNV0sIFsxMDM1LCA1MTVdLCBbOTc1LCA0NTVdLFxuICAgICAgWzkwNSwgNDE1XSwgWzg0NSwgMzY1XSwgWzg1NSwgMTgwXSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0NFWUxPTicsXG4gICAgbGFiZWxQb3M6IHsgeDogMTI1NSwgeTogODYyIH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICBbMTIzNSwgODE4XSwgWzEyNzIsIDgzNV0sIFsxMjc2LCA4NzVdLCBbMTI0OCwgODk1XSwgWzEyMjIsIDg3Ml0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdQRVJTSUEgJiBBUkFCSUEnLFxuICAgIGxhYmVsUG9zOiB7IHg6IDY0MCwgeTogMzEwIH0sXG4gICAgcG9pbnRzOiBbXG4gICAgICBbMjQ1LCAwXSwgWzg4NSwgMF0sIFs4NTUsIDE4MF0sIFs4NDUsIDM2NV0sIFs3NjUsIDM3NV0sXG4gICAgICBbNzEwLCAzNDVdLCBbNjY1LCAzOTVdLCBbNzI1LCA0NDVdLCBbNzg1LCA0NzVdLCBbNzU1LCA1NDVdLFxuICAgICAgWzY3NSwgNjA1XSwgWzU3NSwgNjUwXSwgWzQ5NSwgNjc1XSwgWzQ1NSwgNjMwXSwgWzQxNSwgNTMwXSxcbiAgICAgIFszNTAsIDQxNV0sIFsyOTUsIDMyNV0sIFsyNTAsIDIxNV0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdFQVNUIEFGUklDQScsXG4gICAgbGFiZWxQb3M6IHsgeDogMjA1LCB5OiA4NDAgfSxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLCAzMTVdLCBbMjIwLCAzNjVdLCBbMzE1LCA0NjVdLCBbMzg1LCA1ODVdLCBbNDI1LCA2ODVdLFxuICAgICAgWzQ4NSwgNzIwXSwgWzQ0NSwgNzg1XSwgWzM4MCwgODY1XSwgWzMyMCwgOTY1XSwgWzI3NSwgMTA3NV0sXG4gICAgICBbMjQ1LCAxMTg1XSwgWzIyNSwgMTMwMF0sIFswLCAxMzAwXSxcbiAgICBdLFxuICB9LFxuXTtcblxuLyoqXG4gKiAzMiBoaXN0b3JpY2FsbHkgaW5zcGlyZWQgcG9ydHMgYWNyb3NzIDUgSW5kaWFuIE9jZWFuIHJlZ2lvbnMuXG4gKi9cbmV4cG9ydCBjb25zdCBQT1JUUzogUG9ydERhdGFbXSA9IFtcbiAgLy8gPT09IFJFR0lPTiAxOiBNSU5HIENISU5BIENPQVNUICg1IHBvcnRzKSA9PT1cbiAge1xuICAgIGlkOiAnbmFuamluZycsXG4gICAgbmFtZTogJ05hbmppbmcnLFxuICAgIHJlZ2lvbjogJ2NoaW5hJyxcbiAgICByZWdpb25MYWJlbDogJ01pbmcgQ2hpbmEnLFxuICAgIHg6IDI0MjUsXG4gICAgeTogMzUwLFxuICAgIHdhdGVyOiAnYWJ1bmRhbnQnLFxuICAgIGlzSG9tZTogdHJ1ZSxcbiAgICBpc01ham9ySHViOiB0cnVlLFxuICAgIHNwZWNpYWx0eTogJ0ltcGVyaWFsIFNoaXB5YXJkLCBQb3JjZWxhaW4gJiBTaWxrJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0NhcGl0YWwgc2hpcHlhcmQgYWxvbmcgdGhlIFlhbmd0emUgUml2ZXIgd2hlcmUgY29sb3NzYWwgbmluZS1tYXN0ZWQgVHJlYXN1cmUgU2hpcHMgd2VyZSBidWlsdCBhbmQgcHJvdmlzaW9uZWQuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICduYW5qaW5nX3Jlc3RvY2tfcG9yY2VsYWluJyxcbiAgICAgICAgbGFiZWw6ICdMb2FkIEltcGVyaWFsIFBvcmNlbGFpbicsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDQsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3BvcmNlbGFpbicsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDEwLFxuICAgICAgICBib251c0dvbGRTY29yZTogNDUsXG4gICAgICAgIG5vdGU6ICdFeGNoYW5nZSBmb3JlaWduIHNwaWNlcyBmb3IgZnJlc2ggYmx1ZS1hbmQtd2hpdGUgTWluZyBwb3JjZWxhaW4uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbmFuamluZ19yZXN0b2NrX3NpbGsnLFxuICAgICAgICBsYWJlbDogJ0xvYWQgSW1wZXJpYWwgU2lsaycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDQsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMCxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDQ1LFxuICAgICAgICBub3RlOiAnRXhjaGFuZ2UgZXhvdGljIHNwaWNlcyBmb3Igd292ZW4gTmFuamluZyBzaWxrLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RhaWNhbmcnLFxuICAgIG5hbWU6ICdUYWljYW5nJyxcbiAgICByZWdpb246ICdjaGluYScsXG4gICAgcmVnaW9uTGFiZWw6ICdNaW5nIENoaW5hJyxcbiAgICB4OiAyNDUwLFxuICAgIHk6IDQxNSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBzcGVjaWFsdHk6ICdGbGVldCBBc3NlbWJseSAmIFJhdGlvbnMnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnTGl1amlhZ2FuZyBoYXJib3IgYXQgVGFpY2FuZyB3YXMgdGhlIGdhdGhlcmluZyBhbmNob3JhZ2Ugd2hlcmUgZmxlZXRzIGNoZWNrZWQgZnJlc2h3YXRlciB0YW5rZXJzIGJlZm9yZSBlbnRlcmluZyBvcGVuIHNlYS4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3RhaWNhbmdfcmF0aW9ucycsXG4gICAgICAgIGxhYmVsOiAnUHJvdmlzaW9uIERyaWVkIFJhdGlvbnMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiAyLFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdyYXRpb25zJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTIsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAxNSxcbiAgICAgICAgbm90ZTogJ1N0b2NrIGVtZXJnZW5jeSBkcmllZCBncmFpbnMgYW5kIHNhbHRlZCBwcm92aXNpb25zLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Z1emhvdScsXG4gICAgbmFtZTogJ0Z1emhvdScsXG4gICAgcmVnaW9uOiAnY2hpbmEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnTWluZyBDaGluYScsXG4gICAgeDogMjM3MCxcbiAgICB5OiA0ODUsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgc3BlY2lhbHR5OiAnVGVhLCBMYWNxdWVyd2FyZSAmIFRpbWJlcicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdBdCB0aGUgbW91dGggb2YgdGhlIE1pbiBSaXZlciwgZmxlZXRzIHdhaXRlZCBoZXJlIGZvciB0aGUgd2ludGVyIE5vcnRoZWFzdCBNb25zb29uIHdpbmRzIHRvIGZpbGwgdGhlaXIgc2FpbHMuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmdXpob3VfcmF0aW9ucycsXG4gICAgICAgIGxhYmVsOiAnQnV5IFZveWFnZSBSYXRpb25zJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogMixcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAncmF0aW9ucycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDEwLFxuICAgICAgICBib251c0dvbGRTY29yZTogMTUsXG4gICAgICAgIG5vdGU6ICdQYWNrIHRlYSBjYWtlcyBhbmQgZW1lcmdlbmN5IHJhdGlvbnMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZnV6aG91X3NwaWNlcycsXG4gICAgICAgIGxhYmVsOiAnVHJhZGUgUG9yY2VsYWluIGZvciBUZWEgJiBTcGljZXMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA0LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiA2LFxuICAgICAgICBib251c0dvbGRTY29yZTogMzAsXG4gICAgICAgIG5vdGU6ICdDb2FzdGFsIG1lcmNoYW50cyBlYWdlcmx5IHRyYWRlIHJlZ2lvbmFsIHNwaWNlcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdxdWFuemhvdScsXG4gICAgbmFtZTogJ1F1YW56aG91JyxcbiAgICByZWdpb246ICdjaGluYScsXG4gICAgcmVnaW9uTGFiZWw6ICdNaW5nIENoaW5hJyxcbiAgICB4OiAyMzA1LFxuICAgIHk6IDUzMCxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBzcGVjaWFsdHk6ICdNYXJpdGltZSBTaWxrIEh1YicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdLbm93biBhY3Jvc3MgQXNpYSBhcyBaYXl0dW4sIFF1YW56aG91IGhvc3RlZCBBcmFiLCBQZXJzaWFuLCBhbmQgSW5kaWFuIG1lcmNoYW50cyBmb3IgY2VudHVyaWVzLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncXVhbnpob3Vfc2lsaycsXG4gICAgICAgIGxhYmVsOiAnVHJhZGUgU3BpY2VzIGZvciBTaWxrIEJvbHRzJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNSxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAnc2lsaycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDksXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAzNSxcbiAgICAgICAgbm90ZTogJ1Jlc3RvY2sgc2lsayBmb3Igd2VzdGVybiBkaXBsb21hdGljIHBhcmxleXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncXVhbnpob3Vfc3BpY2UnLFxuICAgICAgICBsYWJlbDogJ1RyYWRlIFBvcmNlbGFpbiBmb3IgU3BpY2VzJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNCxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogNyxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDM1LFxuICAgICAgICBub3RlOiAnU3dhcCBibHVlLWFuZC13aGl0ZSBjZXJhbWljcyBmb3IgZnJhZ3JhbnQgc3BpY2VzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2d1YW5nemhvdScsXG4gICAgbmFtZTogJ0d1YW5nemhvdScsXG4gICAgcmVnaW9uOiAnY2hpbmEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnTWluZyBDaGluYScsXG4gICAgeDogMjE3MCxcbiAgICB5OiA1NjUsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgaXNNYWpvckh1YjogdHJ1ZSxcbiAgICBzcGVjaWFsdHk6ICdDYW50b24gQ2VyYW1pY3MgJiBQcm92aXNpb25pbmcnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnU291dGhlcm4gZ2F0ZXdheSBvZiB0aGUgTWFyaXRpbWUgU2lsayBSb2FkIHdpdGggZGVlcCBhbmNob3JhZ2VzIGFuZCBhYnVuZGFudCByaXZlciBmcmVzaHdhdGVyLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ3Vhbmd6aG91X3BvcmNlbGFpbicsXG4gICAgICAgIGxhYmVsOiAnUmVzdG9jayBFeHBvcnQgUG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNSxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTEsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiA0MCxcbiAgICAgICAgbm90ZTogJ1JlZmlsbCBwb3JjZWxhaW4gaG9sZHMgZm9yIHRoZSBJbmRpYW4gT2NlYW4uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ3Vhbmd6aG91X3JhdGlvbnMnLFxuICAgICAgICBsYWJlbDogJ0J1eSBFbWVyZ2VuY3kgUmF0aW9ucycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiAyLFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdyYXRpb25zJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTIsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAxNSxcbiAgICAgICAgbm90ZTogJ0xvYWQgcHJlc2VydmVkIHJhdGlvbnMgZm9yIHN0b3JtIGNyb3NzaW5ncy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vID09PSBSRUdJT04gMjogU09VVEggQ0hJTkEgU0VBICYgU09VVEhFQVNUIEFTSUEgKDkgcG9ydHMpID09PVxuICB7XG4gICAgaWQ6ICdjaGFtcGEnLFxuICAgIG5hbWU6ICdDaGFtcGEnLFxuICAgIHJlZ2lvbjogJ3NvdXRoZWFzdF9hc2lhJyxcbiAgICByZWdpb25MYWJlbDogJ1NvdXRoZWFzdCBBc2lhJyxcbiAgICB4OiAyMDQ4LFxuICAgIHk6IDY3NSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBoYXNUcmlidXRlU2VhbDogdHJ1ZSxcbiAgICB0cmlidXRlQ29zdDogeyByZXNvdXJjZTogJ3NpbGsnLCBhbW91bnQ6IDUgfSxcbiAgICB0cmlidXRlUmV3YXJkU3BpY2VzOiA4LFxuICAgIHNwZWNpYWx0eTogJ0Fsb2Vzd29vZCAmIEZyYWdyYW50IFJlc2lucycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdGaXJzdCBmb3JlaWduIGtpbmdkb20gdmlzaXRlZCBieSB0aGUgTWluZyBmbGVldHMsIGZhbWVkIGZvciBmcmFncmFudCBhbG9lc3dvb2QgYW5kIGZhc3QtcmlwZW5pbmcgcmljZS4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NoYW1wYV9zcGljZXMnLFxuICAgICAgICBsYWJlbDogJ1BvcmNlbGFpbiBmb3IgQWxvZXN3b29kJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNSxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogOSxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDQ1LFxuICAgICAgICBub3RlOiAnQWxvZXN3b29kIGFuZCBpbmNlbnNlIGNvbW1hbmQgaGlnaCB2YWx1ZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjaGFtcGFfcmF0aW9ucycsXG4gICAgICAgIGxhYmVsOiAnU2lsayBmb3IgQ2hhbXBhIFJpY2UgUmF0aW9ucycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiAyLFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdyYXRpb25zJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTIsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAyMCxcbiAgICAgICAgbm90ZTogJ0Zhc3QtcmlwZW5pbmcgQ2hhbXBhIHJpY2UgZmVlZHMgdGhlIHdob2xlIGZsZWV0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2F5dXR0aGF5YScsXG4gICAgbmFtZTogJ0F5dXR0aGF5YScsXG4gICAgcmVnaW9uOiAnc291dGhlYXN0X2FzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnU291dGhlYXN0IEFzaWEnLFxuICAgIHg6IDE4NjUsXG4gICAgeTogNjk1LFxuICAgIHdhdGVyOiAnYWJ1bmRhbnQnLFxuICAgIHNwZWNpYWx0eTogJ1NpYW0gUmljZSwgU2FwcGFud29vZCAmIFRpbicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdQcm9zcGVyb3VzIHJpdmVyIGNhcGl0YWwgb2YgU2lhbSB0aGF0IGV4cG9ydGVkIHJpY2UsIHJlZCBzYXBwYW53b29kIGR5ZSwgYW5kIGVsZXBoYW50cy4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2F5dXR0aGF5YV9yYXRpb25zJyxcbiAgICAgICAgbGFiZWw6ICdQb3JjZWxhaW4gZm9yIEZsZWV0IFJhdGlvbnMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiAzLFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdyYXRpb25zJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTUsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAyNSxcbiAgICAgICAgbm90ZTogJ0FidW5kYW50IFNpYW1lc2UgZ3JhaW4gc3RvY2tzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2F5dXR0aGF5YV9zcGljZScsXG4gICAgICAgIGxhYmVsOiAnU2lsayBmb3IgU2FwcGFud29vZCAmIFNwaWNlcycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiA0LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiA4LFxuICAgICAgICBib251c0dvbGRTY29yZTogNDAsXG4gICAgICAgIG5vdGU6ICdQcml6ZWQgcmVkIGR5ZSB3b29kIGFuZCBjYXJkYW1vbS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdicnVuZWknLFxuICAgIG5hbWU6ICdCcnVuZWknLFxuICAgIHJlZ2lvbjogJ3NvdXRoZWFzdF9hc2lhJyxcbiAgICByZWdpb25MYWJlbDogJ1NvdXRoZWFzdCBBc2lhJyxcbiAgICB4OiAyMDUwLFxuICAgIHk6IDgyNSxcbiAgICB3YXRlcjogJ21vZGVyYXRlJyxcbiAgICBzcGVjaWFsdHk6ICdDYW1waG9yICYgQm9ybmVvIFBlYXJscycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdNYXJpdGltZSBzdWx0YW5hdGUgb24gQm9ybmVvIHdob3NlIG1lcmNoYW50cyB0cmFkZWQgcmFyZSBjYW1waG9yIGNyeXN0YWxzIGFuZCByaXZlciBwZWFybHMuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdicnVuZWlfY2FtcGhvcicsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBDYW1waG9yIFNwaWNlcycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3BvcmNlbGFpbicsXG4gICAgICAgIGdpdmVBbW91bnQ6IDUsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDEwLFxuICAgICAgICBib251c0dvbGRTY29yZTogNTUsXG4gICAgICAgIG5vdGU6ICdIaWdoLWdyYWRlIGNhbXBob3IgdXNlZCBpbiBtZWRpY2luZSBhbmQgcGVyZnVtZXJ5LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hbGFjY2EnLFxuICAgIG5hbWU6ICdNYWxhY2NhJyxcbiAgICByZWdpb246ICdzb3V0aGVhc3RfYXNpYScsXG4gICAgcmVnaW9uTGFiZWw6ICdTb3V0aGVhc3QgQXNpYScsXG4gICAgeDogMTc2NSxcbiAgICB5OiA5MDUsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgaXNNYWpvckh1YjogdHJ1ZSxcbiAgICBoYXNUcmlidXRlU2VhbDogdHJ1ZSxcbiAgICB0cmlidXRlQ29zdDogeyByZXNvdXJjZTogJ3BvcmNlbGFpbicsIGFtb3VudDogNiB9LFxuICAgIHRyaWJ1dGVSZXdhcmRTcGljZXM6IDEwLFxuICAgIHNwZWNpYWx0eTogJ0dyYW5kIFN0cmFpdCBXYXJlaG91c2UgJiBXYXRlciBIdWInLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnU3RyYXRlZ2ljIGNob2tlcG9pbnQgYmV0d2VlbiB0aGUgU291dGggQ2hpbmEgU2VhIGFuZCBJbmRpYW4gT2NlYW47IE1pbmcgZmxlZXRzIGJ1aWx0IHdhbGxlZCBzdG9yZWhvdXNlcyBhbmQgZnJlc2h3YXRlciB3ZWxscyBoZXJlLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFsYWNjYV9zcGljZScsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBDbG92ZXMgJiBQZXBwZXInLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMCxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDU1LFxuICAgICAgICBub3RlOiAnTWFsYWNjYSBjb25uZWN0cyBzcGljZSBpc2xhbmRzIHRvIHRoZSB3aG9sZSB3b3JsZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYWxhY2NhX3JhdGlvbnMnLFxuICAgICAgICBsYWJlbDogJ1NpbGsgZm9yIFByb3Zpc2lvbiBDcmF0ZXMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdzaWxrJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogMyxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAncmF0aW9ucycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDE0LFxuICAgICAgICBib251c0dvbGRTY29yZTogMjUsXG4gICAgICAgIG5vdGU6ICdSZXN1cHBseSBlbWVyZ2VuY3kgcmF0aW9ucyBiZWZvcmUgY3Jvc3NpbmcgdGhlIEJheSBvZiBCZW5nYWwuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFsZW1iYW5nJyxcbiAgICBuYW1lOiAnUGFsZW1iYW5nJyxcbiAgICByZWdpb246ICdzb3V0aGVhc3RfYXNpYScsXG4gICAgcmVnaW9uTGFiZWw6ICdTb3V0aGVhc3QgQXNpYScsXG4gICAgeDogMTc5MCxcbiAgICB5OiAxMDI1LFxuICAgIHdhdGVyOiAnYWJ1bmRhbnQnLFxuICAgIHNwZWNpYWx0eTogJ1N1bWF0cmFuIFBlcHBlciAmIFJpdmVyIFdhdGNoJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0hpc3RvcmljIHJpdmVyIHBvcnQgaW4gc291dGhlcm4gU3VtYXRyYSB0aGF0IE1pbmcgZmxlZXRzIGNsZWFyZWQgb2YgcGlyYXRlIGxvcmRzIHRvIHByb3RlY3QgbWVyY2hhbnQgbGFuZXMuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwYWxlbWJhbmdfcGVwcGVyJyxcbiAgICAgICAgbGFiZWw6ICdQb3JjZWxhaW4gZm9yIEJsYWNrIFBlcHBlcicsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3BvcmNlbGFpbicsXG4gICAgICAgIGdpdmVBbW91bnQ6IDUsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDEwLFxuICAgICAgICBib251c0dvbGRTY29yZTogNTAsXG4gICAgICAgIG5vdGU6ICdTdW1hdHJhbiBibGFjayBwZXBwZXIgaXMgcHJpemVkIGluIGV2ZXJ5IHBvcnQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAndHViYW4nLFxuICAgIG5hbWU6ICdUdWJhbicsXG4gICAgcmVnaW9uOiAnc291dGhlYXN0X2FzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnU291dGhlYXN0IEFzaWEnLFxuICAgIHg6IDE5MzUsXG4gICAgeTogMTExOCxcbiAgICB3YXRlcjogJ21vZGVyYXRlJyxcbiAgICBzcGVjaWFsdHk6ICdKYXZhbmVzZSBDbG92ZXMgJiBOdXRtZWcnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQnVzdGxpbmcgTWFqYXBhaGl0IGhhcmJvciBvbiBub3J0aGVybiBKYXZhIGxpbmtpbmcgdGhlIFNwaWNlIElzbGFuZHMgKE1hbHVrdSkgdG8gQ2hpbmEuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0dWJhbl9jbG92ZXMnLFxuICAgICAgICBsYWJlbDogJ1NpbGsgZm9yIENsb3ZlcyAmIE51dG1lZycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDYwLFxuICAgICAgICBub3RlOiAnRGlyZWN0IGFjY2VzcyB0byByYXJlIGlzbGFuZCBjbG92ZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3VyYWJheWEnLFxuICAgIG5hbWU6ICdTdXJhYmF5YScsXG4gICAgcmVnaW9uOiAnc291dGhlYXN0X2FzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnU291dGhlYXN0IEFzaWEnLFxuICAgIHg6IDIwNTUsXG4gICAgeTogMTEzNSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBzcGVjaWFsdHk6ICdFYXN0IEphdmEgU3BpY2UgTWFya2V0JyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1Rocml2aW5nIHRyYWRpbmcgdG93biBpbiBlYXN0ZXJuIEphdmEgd2l0aCBmcmVzaHdhdGVyIHJpdmVycyBhbmQgYWJ1bmRhbnQgbnV0bWVnLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3VyYWJheWFfbnV0bWVnJyxcbiAgICAgICAgbGFiZWw6ICdQb3JjZWxhaW4gZm9yIE51dG1lZycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3BvcmNlbGFpbicsXG4gICAgICAgIGdpdmVBbW91bnQ6IDYsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDEzLFxuICAgICAgICBib251c0dvbGRTY29yZTogNjUsXG4gICAgICAgIG5vdGU6ICdSaWNoIHNwaWNlIGhhdWwgZm9yIGVudGVycHJpc2luZyBxdWFydGVybWFzdGVycy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYW11ZHJhJyxcbiAgICBuYW1lOiAnU2FtdWRyYS1QYXNhaScsXG4gICAgcmVnaW9uOiAnc291dGhlYXN0X2FzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnU291dGhlYXN0IEFzaWEnLFxuICAgIHg6IDE2MTUsXG4gICAgeTogODY1LFxuICAgIHdhdGVyOiAnYWJ1bmRhbnQnLFxuICAgIGhhc1RyaWJ1dGVTZWFsOiB0cnVlLFxuICAgIHRyaWJ1dGVDb3N0OiB7IHJlc291cmNlOiAnc2lsaycsIGFtb3VudDogNiB9LFxuICAgIHRyaWJ1dGVSZXdhcmRTcGljZXM6IDEwLFxuICAgIHNwZWNpYWx0eTogJ1BlcHBlciwgR29sZCAmIE9wZW4tT2NlYW4gU3RhZ2luZycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdOb3J0aGVybiBTdW1hdHJhbiBzdWx0YW5hdGUgd2hlcmUgZmxlZXRzIHRvcHBlZCBvZmYgZnJlc2h3YXRlciB0YW5rZXJzIGJlZm9yZSB0aGUgb3Blbi1zZWEgY3Jvc3NpbmcgdG8gQ2V5bG9uLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2FtdWRyYV9wZXBwZXInLFxuICAgICAgICBsYWJlbDogJ1BvcmNlbGFpbiBmb3IgU3VtYXRyYW4gUGVwcGVyJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNSxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTEsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiA1NSxcbiAgICAgICAgbm90ZTogJ0xhc3QgbWFqb3IgU291dGhlYXN0IEFzaWFuIHNwaWNlIHN0b3AgYmVmb3JlIEluZGlhLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ25pY29iYXInLFxuICAgIG5hbWU6ICdOaWNvYmFyIElzbGVzJyxcbiAgICByZWdpb246ICdzb3V0aGVhc3RfYXNpYScsXG4gICAgcmVnaW9uTGFiZWw6ICdCYXkgb2YgQmVuZ2FsJyxcbiAgICB4OiAxNTIwLFxuICAgIHk6IDgxNSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBzcGVjaWFsdHk6ICdGcmVzaHdhdGVyIFNwcmluZ3MgJiBDb2NvbnV0cycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdMdXNoIGlzbGFuZCBjaGFpbiB1c2VkIGJ5IEluZGlhbiBPY2VhbiBzYWlsb3JzIGFzIGEgdml0YWwgZnJlc2h3YXRlciBhbmQgY29jb251dCByZXN1cHBseSBwb2ludC4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ25pY29iYXJfcmF0aW9ucycsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBDb2NvbnV0cyAmIFJhdGlvbnMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiAyLFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdyYXRpb25zJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTAsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAyMCxcbiAgICAgICAgbm90ZTogJ0ZyZXNoIGlzbGFuZCBwcm92aXNpb25zIGtlZXAgbW9yYWxlIGhpZ2guJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAvLyA9PT0gUkVHSU9OIDM6IEJBWSBPRiBCRU5HQUwgJiBJTkRJQU4gU1VCQ09OVElORU5UICg4IHBvcnRzKSA9PT1cbiAge1xuICAgIGlkOiAnY2hpdHRhZ29uZycsXG4gICAgbmFtZTogJ0NoaXR0YWdvbmcnLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICByZWdpb25MYWJlbDogJ0JlbmdhbCAmIEluZGlhJyxcbiAgICB4OiAxNDk1LFxuICAgIHk6IDQ1NSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBzcGVjaWFsdHk6ICdCZW5nYWwgRmluZSBNdXNsaW4gJiBDb3R0b24nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQnVzeSBkZWx0YSBwb3J0IG9mIHRoZSBCZW5nYWwgU3VsdGFuYXRlIGZhbW91cyBmb3IgZ29zc2FtZXItZmluZSB3b3ZlbiBjbG90aC4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NoaXR0YWdvbmdfc2lsaycsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBGaW5lIENsb3RoICYgU3BpY2VzJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNSxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTAsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiA1NSxcbiAgICAgICAgbm90ZTogJ0hpZ2ggZGVtYW5kIGZvciBDaGluZXNlIGNlcmFtaWNzIGluIEJlbmdhbC4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzb25hcmdhb24nLFxuICAgIG5hbWU6ICdTb25hcmdhb24nLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICByZWdpb25MYWJlbDogJ0JlbmdhbCAmIEluZGlhJyxcbiAgICB4OiAxNDI1LFxuICAgIHk6IDQ4NSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBoYXNUcmlidXRlU2VhbDogdHJ1ZSxcbiAgICB0cmlidXRlQ29zdDogeyByZXNvdXJjZTogJ3BvcmNlbGFpbicsIGFtb3VudDogNiB9LFxuICAgIHRyaWJ1dGVSZXdhcmRTcGljZXM6IDExLFxuICAgIHNwZWNpYWx0eTogJ0JlbmdhbCBEaXBsb21hdGljIENvdXJ0JyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1JpdmVyIGNhcGl0YWwgb2YgQmVuZ2FsIHRoYXQgc2VudCByb3lhbCBlbWJhc3NpZXNcdTIwMTRhbmQgZXZlbiBhbiBBZnJpY2FuIGdpcmFmZmUgZ2lmdFx1MjAxNHRvIHRoZSBNaW5nIGNvdXJ0LicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc29uYXJnYW9uX3RyYWRlJyxcbiAgICAgICAgbGFiZWw6ICdTaWxrIGZvciBCZW5nYWwgU3BpY2VzICYgR2VtcycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDY1LFxuICAgICAgICBub3RlOiAnR2VuZXJvdXMgY291cnQgZXhjaGFuZ2UuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmFnYXBhdHRpbmFtJyxcbiAgICBuYW1lOiAnTmFnYXBhdHRpbmFtJyxcbiAgICByZWdpb246ICdpbmRpYScsXG4gICAgcmVnaW9uTGFiZWw6ICdJbmRpYScsXG4gICAgeDogMTI3MCxcbiAgICB5OiA3MzAsXG4gICAgd2F0ZXI6ICdtb2RlcmF0ZScsXG4gICAgc3BlY2lhbHR5OiAnQ29yb21hbmRlbCBUZXh0aWxlcyAmIEdlbXMnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnSGlzdG9yaWMgaGFyYm9yIG9uIEluZGlhXFwncyBzb3V0aGVhc3Rlcm4gQ29yb21hbmRlbCBDb2FzdCBsaW5raW5nIEJlbmdhbCB0byBDZXlsb24uJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICduYWdhcGF0dGluYW1fdHJhZGUnLFxuICAgICAgICBsYWJlbDogJ1BvcmNlbGFpbiBmb3IgQ29yb21hbmRlbCBTcGljZXMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMCxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDU1LFxuICAgICAgICBub3RlOiAnU3RlYWR5IGNvYXN0YWwgZXhjaGFuZ2UuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ2FsbGUnLFxuICAgIG5hbWU6ICdHYWxsZScsXG4gICAgcmVnaW9uOiAnaW5kaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnQ2V5bG9uIChTcmkgTGFua2EpJyxcbiAgICB4OiAxMjQ1LFxuICAgIHk6IDg4MCxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBoYXNUcmlidXRlU2VhbDogdHJ1ZSxcbiAgICB0cmlidXRlQ29zdDogeyByZXNvdXJjZTogJ3NpbGsnLCBhbW91bnQ6IDYgfSxcbiAgICB0cmlidXRlUmV3YXJkU3BpY2VzOiAxMixcbiAgICBzcGVjaWFsdHk6ICdDaW5uYW1vbiwgU2FwcGhpcmVzICYgVHJpbGluZ3VhbCBTdGVsZScsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdNaW5nIGRpcGxvbWF0cyBlcmVjdGVkIGEgZmFtb3VzIHN0b25lIHRhYmxldCBoZXJlIGNhcnZlZCBpbiBDaGluZXNlLCBUYW1pbCwgYW5kIFBlcnNpYW4gY2VsZWJyYXRpbmcgcGVhY2VmdWwgdHJhZGUuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdnYWxsZV9jaW5uYW1vbicsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBDZXlsb24gQ2lubmFtb24nLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDY1LFxuICAgICAgICBub3RlOiAnQ2V5bG9uIGNpbm5hbW9uIGlzIGFtb25nIHRoZSByYXJlc3Qgc3BpY2VzIG9uIEVhcnRoLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3F1aWxvbicsXG4gICAgbmFtZTogJ1F1aWxvbicsXG4gICAgcmVnaW9uOiAnaW5kaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnTWFsYWJhciBDb2FzdCcsXG4gICAgeDogMTE1MCxcbiAgICB5OiA4MDUsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgc3BlY2lhbHR5OiAnTWFsYWJhciBQZXBwZXIgJiBHaW5nZXInLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQW5jaWVudCBzcGljZSBwb3J0IGF0IHRoZSBzb3V0aGVybiB0aXAgb2YgSW5kaWEgd2l0aCBzaGVsdGVyZWQgbGFnb29ucyBhbmQgZnJlc2h3YXRlciB3ZWxscy4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3F1aWxvbl9wZXBwZXInLFxuICAgICAgICBsYWJlbDogJ1NpbGsgZm9yIE1hbGFiYXIgR2luZ2VyICYgUGVwcGVyJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc2lsaycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDQsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDEwLFxuICAgICAgICBib251c0dvbGRTY29yZTogNTUsXG4gICAgICAgIG5vdGU6ICdGcmVzaCBoYXJ2ZXN0IHN0cmFpZ2h0IGZyb20gdGhlIE1hbGFiYXIgaGlsbHMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29jaGluJyxcbiAgICBuYW1lOiAnQ29jaGluJyxcbiAgICByZWdpb246ICdpbmRpYScsXG4gICAgcmVnaW9uTGFiZWw6ICdNYWxhYmFyIENvYXN0JyxcbiAgICB4OiAxMTI1LFxuICAgIHk6IDc0NSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBzcGVjaWFsdHk6ICdDYXJkYW1vbSAmIFNhZmUgTW9uc29vbiBIYXJib3InLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnRGVlcCBuYXR1cmFsIGxhZ29vbiBmYW1vdXMgZm9yIGNhbnRpbGV2ZXJlZCBmaXNoaW5nIG5ldHMgYW5kIHNhZmUgc2hlbHRlciBkdXJpbmcgcm91Z2ggbW9uc29vbiBzcXVhbGxzLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29jaGluX3JhdGlvbnMnLFxuICAgICAgICBsYWJlbDogJ1BvcmNlbGFpbiBmb3IgSGFyYm9yIFJhdGlvbnMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiAzLFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdyYXRpb25zJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTQsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiAyNSxcbiAgICAgICAgbm90ZTogJ1N0b2NrIGVtZXJnZW5jeSByYXRpb25zIGJlZm9yZSBjcm9zc2luZyB0aGUgQXJhYmlhbiBTZWEuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29jaGluX2NhcmRhbW9tJyxcbiAgICAgICAgbGFiZWw6ICdTaWxrIGZvciBDYXJkYW1vbScsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMSxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDYwLFxuICAgICAgICBub3RlOiAnQXJvbWF0aWMgZ3JlZW4gY2FyZGFtb20gcG9kcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYWxpY3V0JyxcbiAgICBuYW1lOiAnQ2FsaWN1dCcsXG4gICAgcmVnaW9uOiAnaW5kaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnTWFsYWJhciBDb2FzdCcsXG4gICAgeDogMTA5OCxcbiAgICB5OiA2NzUsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgaXNNYWpvckh1YjogdHJ1ZSxcbiAgICBoYXNUcmlidXRlU2VhbDogdHJ1ZSxcbiAgICB0cmlidXRlQ29zdDogeyByZXNvdXJjZTogJ3BvcmNlbGFpbicsIGFtb3VudDogNyB9LFxuICAgIHRyaWJ1dGVSZXdhcmRTcGljZXM6IDE0LFxuICAgIHNwZWNpYWx0eTogJ0dyYW5kIFNwaWNlIEVtcG9yaXVtIG9mIEluZGlhJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1RoZSBcIkNpdHkgb2YgU3BpY2VzXCIgcnVsZWQgYnkgdGhlIFphbW9yaW5cdTIwMTRwcmltYXJ5IHdlc3Rlcm4gZGVzdGluYXRpb24gb2YgZWFybHkgTWluZyB2b3lhZ2VzIGFuZCBodWIgZm9yIEFyYWJpYW4gU2VhIG5hdmlnYXRpb24uJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjYWxpY3V0X3BlcHBlcicsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBSb3lhbCBQZXBwZXIgTG90JyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNixcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogMTUsXG4gICAgICAgIGJvbnVzR29sZFNjb3JlOiA4MCxcbiAgICAgICAgbm90ZTogJ0Jlc3Qgc3BpY2UgcmF0ZXMgb24gdGhlIEluZGlhbiBjb2FzdC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjYWxpY3V0X3NpbGtfc3dhcCcsXG4gICAgICAgIGxhYmVsOiAnU3BpY2VzIGZvciBFeHBvcnQgUG9yY2VsYWluJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc3BpY2VzJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogNixcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAncG9yY2VsYWluJyxcbiAgICAgICAgcmVjZWl2ZUFtb3VudDogOSxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDM1LFxuICAgICAgICBub3RlOiAnVHJhZGUgc3BpY2VzIHdpdGggdmlzaXRpbmcgbWVyY2hhbnRzIHRvIHJlcGxlbmlzaCBkaXBsb21hdGljIHBvcmNlbGFpbi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYW1iYXknLFxuICAgIG5hbWU6ICdDYW1iYXknLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICByZWdpb25MYWJlbDogJ0d1amFyYXQsIEluZGlhJyxcbiAgICB4OiA5OTAsXG4gICAgeTogNDc1LFxuICAgIHdhdGVyOiAnbW9kZXJhdGUnLFxuICAgIHNwZWNpYWx0eTogJ0luZGlnbywgQWdhdGUgJiBHdWphcmF0aSBDbG90aCcsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXZWFsdGh5IG5vcnRod2VzdGVybiBJbmRpYW4gcG9ydCB3aG9zZSBzaGlwcyBzYWlsZWQgcmVndWxhcmx5IHRvIEhvcm11eiwgQWRlbiwgYW5kIE1hbGFjY2EuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjYW1iYXlfdHJhZGUnLFxuICAgICAgICBsYWJlbDogJ1NpbGsgZm9yIEluZGlnbyAmIFNwaWNlcycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDY1LFxuICAgICAgICBub3RlOiAnUmljaCBub3J0aGVybiBJbmRpYW4gdHJhZGUgY2FyZ28uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAvLyA9PT0gUkVHSU9OIDQ6IFBFUlNJQU4gR1VMRiAmIEFSQUJJQU4gU0VBICg1IHBvcnRzKSA9PT1cbiAge1xuICAgIGlkOiAnaG9ybXV6JyxcbiAgICBuYW1lOiAnSG9ybXV6JyxcbiAgICByZWdpb246ICdhcmFiaWFfcGVyc2lhJyxcbiAgICByZWdpb25MYWJlbDogJ1BlcnNpYW4gR3VsZicsXG4gICAgeDogNzMwLFxuICAgIHk6IDM4MCxcbiAgICB3YXRlcjogJ3NjYXJjZScsXG4gICAgd2F0ZXJDb3N0UmF0aW9uczogNCxcbiAgICBpc01ham9ySHViOiB0cnVlLFxuICAgIGhhc1RyaWJ1dGVTZWFsOiB0cnVlLFxuICAgIHRyaWJ1dGVDb3N0OiB7IHJlc291cmNlOiAncG9yY2VsYWluJywgYW1vdW50OiA3IH0sXG4gICAgdHJpYnV0ZVJld2FyZFNwaWNlczogMTYsXG4gICAgc3BlY2lhbHR5OiAnUGVhcmxzLCBSdWJpZXMgJiBBcmFiaWFuIEhvcnNlcycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXZWFsdGh5IGlzbGFuZCBlbXBvcml1bSBhdCB0aGUgbW91dGggb2YgdGhlIFBlcnNpYW4gR3VsZi4gRnJlc2ggd2F0ZXIgd2FzIHNvIHNjYXJjZSBpdCBoYWQgdG8gYmUgZmVycmllZCBieSBib2F0IGZyb20gdGhlIG1haW5sYW5kIScsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaG9ybXV6X3BlYXJscycsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBQZWFybHMgJiBTcGljZXMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA2LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxNixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDk1LFxuICAgICAgICBub3RlOiAnUGVyc2lhbiBHdWxmIHBlYXJscyBhbmQgc2FmZnJvbiBmZXRjaCBleHRyYW9yZGluYXJ5IHZhbHVlLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2hvcm11el9zaWxrJyxcbiAgICAgICAgbGFiZWw6ICdTcGljZXMgZm9yIFBlcnNpYW4gU2lsaycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDYsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMCxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDQ1LFxuICAgICAgICBub3RlOiAnUmVwbGVuaXNoIHNpbGsgZm9yIEVhc3QgQWZyaWNhbiBkaXBsb21hY3kuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbXVzY2F0JyxcbiAgICBuYW1lOiAnTXVzY2F0JyxcbiAgICByZWdpb246ICdhcmFiaWFfcGVyc2lhJyxcbiAgICByZWdpb25MYWJlbDogJ0FyYWJpYW4gU2VhJyxcbiAgICB4OiA3NzgsXG4gICAgeTogNDg1LFxuICAgIHdhdGVyOiAnbW9kZXJhdGUnLFxuICAgIHNwZWNpYWx0eTogJ09tYW5pIERhdGVzICYgU3RvbmUgQ2lzdGVybnMnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUHJvdGVjdGVkIGNvdmUgaW4gT21hbiB3aGVyZSBzYWlsb3JzIHJlZmlsbGVkIHdhdGVyIGNhc2tzIGZyb20gZGVzZXJ0IGNpc3Rlcm5zIGFuZCBib3VnaHQgZHJpZWQgZGF0ZXMuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtdXNjYXRfcmF0aW9ucycsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBPbWFuaSBEYXRlcycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3BvcmNlbGFpbicsXG4gICAgICAgIGdpdmVBbW91bnQ6IDMsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3JhdGlvbnMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxNCxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDMwLFxuICAgICAgICBub3RlOiAnU3dlZXQgZHJpZWQgZGF0ZXMga2VlcCBmb3IgbW9udGhzIGF0IHNlYS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkaG9mYXInLFxuICAgIG5hbWU6ICdEaG9mYXInLFxuICAgIHJlZ2lvbjogJ2FyYWJpYV9wZXJzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnU291dGhlcm4gQXJhYmlhJyxcbiAgICB4OiA2ODIsXG4gICAgeTogNjA1LFxuICAgIHdhdGVyOiAnc2NhcmNlJyxcbiAgICB3YXRlckNvc3RSYXRpb25zOiAzLFxuICAgIHNwZWNpYWx0eTogJ1NhY3JlZCBGcmFua2luY2Vuc2UgJiBNeXJyaCcsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdGYW1vdXMgYWxvbmcgdGhlIHNvdXRoZXJuIEFyYWJpYW4gY29hc3QgZm9yIHdoaXRlIGZyYW5raW5jZW5zZSByZXNpbiBoYXJ2ZXN0ZWQgZnJvbSBkZXNlcnQgdHJlZXMuJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkaG9mYXJfaW5jZW5zZScsXG4gICAgICAgIGxhYmVsOiAnU2lsayBmb3IgUm95YWwgRnJhbmtpbmNlbnNlJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc2lsaycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDUsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDE0LFxuICAgICAgICBib251c0dvbGRTY29yZTogODAsXG4gICAgICAgIG5vdGU6ICdQcml6ZWQgYXJvbWF0aWMgcmVzaW4uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYWRlbicsXG4gICAgbmFtZTogJ0FkZW4nLFxuICAgIHJlZ2lvbjogJ2FyYWJpYV9wZXJzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnUmVkIFNlYSBHYXRlJyxcbiAgICB4OiA1MjUsXG4gICAgeTogNjY4LFxuICAgIHdhdGVyOiAnc2NhcmNlJyxcbiAgICB3YXRlckNvc3RSYXRpb25zOiAzLFxuICAgIGlzTWFqb3JIdWI6IHRydWUsXG4gICAgaGFzVHJpYnV0ZVNlYWw6IHRydWUsXG4gICAgdHJpYnV0ZUNvc3Q6IHsgcmVzb3VyY2U6ICdzaWxrJywgYW1vdW50OiA3IH0sXG4gICAgdHJpYnV0ZVJld2FyZFNwaWNlczogMTYsXG4gICAgc3BlY2lhbHR5OiAnUmVkIFNlYSBDcm9zc3JvYWRzICYgUmFpbiBDaXN0ZXJucycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdWb2xjYW5pYyBjcmF0ZXIgaGFyYm9yIGd1YXJkaW5nIHRoZSBSZWQgU2VhLCBzdXBwbGllZCBieSBhbmNpZW50IGhpbGxzaWRlIHJhaW53YXRlciByZXNlcnZvaXJzLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWRlbl9nZW1zJyxcbiAgICAgICAgbGFiZWw6ICdQb3JjZWxhaW4gZm9yIE15cnJoICYgUmVkIFNlYSBTcGljZXMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA2LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxNixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDk1LFxuICAgICAgICBub3RlOiAnR2F0ZXdheSBiZXR3ZWVuIEFmcmljYSwgQXJhYmlhLCBhbmQgSW5kaWEuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWRlbl9yYXRpb25zJyxcbiAgICAgICAgbGFiZWw6ICdTaWxrIGZvciBDYXJhdmFuIFJhdGlvbnMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdzaWxrJyxcbiAgICAgICAgZ2l2ZUFtb3VudDogMyxcbiAgICAgICAgcmVjZWl2ZVJlc291cmNlOiAncmF0aW9ucycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDE0LFxuICAgICAgICBib251c0dvbGRTY29yZTogMzAsXG4gICAgICAgIG5vdGU6ICdQcm92aXNpb24gZm9yIHRoZSBFYXN0IEFmcmljYW4gY29hc3QuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc29jb3RyYScsXG4gICAgbmFtZTogJ1NvY290cmEnLFxuICAgIHJlZ2lvbjogJ2FyYWJpYV9wZXJzaWEnLFxuICAgIHJlZ2lvbkxhYmVsOiAnQXJhYmlhbiBTZWEnLFxuICAgIHg6IDU2MCxcbiAgICB5OiA3NDUsXG4gICAgd2F0ZXI6ICdtb2RlcmF0ZScsXG4gICAgc3BlY2lhbHR5OiBcIkRyYWdvbidzIEJsb29kIFJlc2luICYgV2F5c3RhdGlvblwiLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnVW5pcXVlIGlzbGFuZCBvZmYgdGhlIEhvcm4gb2YgQWZyaWNhIGtub3duIGZvciBjcmltc29uIGRyYWdvbi10cmVlIHJlc2luIGFuZCBlbWVyZ2VuY3kgYW5jaG9yYWdlLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc29jb3RyYV9yZXNpbicsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBEcmFnb24gUmVzaW4nLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA0LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxMSxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDY1LFxuICAgICAgICBub3RlOiAnUmFyZSBtZWRpY2luYWwgcmVzaW4gZm91bmQgbm93aGVyZSBlbHNlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgLy8gPT09IFJFR0lPTiA1OiBTV0FISUxJIENPQVNUIC8gRUFTVCBBRlJJQ0EgKDUgcG9ydHMpID09PVxuICB7XG4gICAgaWQ6ICd6ZWlsYScsXG4gICAgbmFtZTogJ1plaWxhJyxcbiAgICByZWdpb246ICdlYXN0X2FmcmljYScsXG4gICAgcmVnaW9uTGFiZWw6ICdIb3JuIG9mIEFmcmljYScsXG4gICAgeDogNDU1LFxuICAgIHk6IDcwNSxcbiAgICB3YXRlcjogJ21vZGVyYXRlJyxcbiAgICBpc0Vhc3RBZnJpY2FHb2FsOiB0cnVlLFxuICAgIHNwZWNpYWx0eTogJ0hvcm4gb2YgQWZyaWNhIE15cnJoICYgSXZvcnknLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQW5jaWVudCBtYXJpdGltZSBnYXRld2F5IG9uIHRoZSBTb21hbGkgY29hc3QgbGlua2luZyBoaWdobGFuZCB0cmFkZSBjYXJhdmFucyB0byB0aGUgSW5kaWFuIE9jZWFuLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnemVpbGFfdHJhZGUnLFxuICAgICAgICBsYWJlbDogJ1NpbGsgZm9yIEhvcm4gU3BpY2VzICYgQW1iZXJncmlzJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc2lsaycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDUsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3NwaWNlcycsXG4gICAgICAgIHJlY2VpdmVBbW91bnQ6IDE0LFxuICAgICAgICBib251c0dvbGRTY29yZTogODUsXG4gICAgICAgIG5vdGU6ICdSaWNoIEVhc3QgQWZyaWNhbiBjb2FzdGFsIGV4Y2hhbmdlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21vZ2FkaXNodScsXG4gICAgbmFtZTogJ01vZ2FkaXNodScsXG4gICAgcmVnaW9uOiAnZWFzdF9hZnJpY2EnLFxuICAgIHJlZ2lvbkxhYmVsOiAnRWFzdCBBZnJpY2EnLFxuICAgIHg6IDQxMixcbiAgICB5OiA4NDUsXG4gICAgd2F0ZXI6ICdtb2RlcmF0ZScsXG4gICAgaXNFYXN0QWZyaWNhR29hbDogdHJ1ZSxcbiAgICBoYXNUcmlidXRlU2VhbDogdHJ1ZSxcbiAgICB0cmlidXRlQ29zdDogeyByZXNvdXJjZTogJ3BvcmNlbGFpbicsIGFtb3VudDogNyB9LFxuICAgIHRyaWJ1dGVSZXdhcmRTcGljZXM6IDE4LFxuICAgIHNwZWNpYWx0eTogJ1N3YWhpbGkgU3RvbmUgQ2l0eSAmIEZpbmUgVGV4dGlsZXMnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQ29yYWwtc3RvbmUgdHJhZGluZyBjaXR5IG9mIHRhbGwgaG91c2VzIGFuZCBza2lsbGVkIHdlYXZlcnMgdGhhdCB3ZWxjb21lZCBNaW5nIGRpcGxvbWF0aWMgdm95YWdlcy4nLFxuICAgIHRyYWRlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ21vZ2FkaXNodV90cmFkZScsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBBbWJlcmdyaXMgJiBTcGljZXMnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA2LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxNyxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDEwNSxcbiAgICAgICAgbm90ZTogJ1ByZXN0aWdpb3VzIEVhc3QgQWZyaWNhbiB0cmlidXRlIGNhcmdvLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JhcmF3YScsXG4gICAgbmFtZTogJ0JhcmF3YScsXG4gICAgcmVnaW9uOiAnZWFzdF9hZnJpY2EnLFxuICAgIHJlZ2lvbkxhYmVsOiAnRWFzdCBBZnJpY2EnLFxuICAgIHg6IDM2NSxcbiAgICB5OiA5MjAsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgaXNFYXN0QWZyaWNhR29hbDogdHJ1ZSxcbiAgICBzcGVjaWFsdHk6ICdGcmVzaCBDb2FzdGFsIFdlbGxzICYgR29sZCBEdXN0JyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0NvYXN0YWwgU3dhaGlsaSB0b3duIHdpdGggZnJlc2h3YXRlciB3ZWxscyB3aGVyZSBwYXNzaW5nIHNoaXBzIHJlZmlsbGVkIGNhc2tzIGJlZm9yZSB0aGUgbW9uc29vbiByZXR1cm4uJyxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdiYXJhd2FfcmF0aW9ucycsXG4gICAgICAgIGxhYmVsOiAnU2lsayBmb3IgQ29hc3RhbCBQcm92aXNpb25zJyxcbiAgICAgICAgZ2l2ZVJlc291cmNlOiAnc2lsaycsXG4gICAgICAgIGdpdmVBbW91bnQ6IDMsXG4gICAgICAgIHJlY2VpdmVSZXNvdXJjZTogJ3JhdGlvbnMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxNSxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDM1LFxuICAgICAgICBub3RlOiAnRXNzZW50aWFsIHByb3Zpc2lvbnMgZm9yIHRoZSByZXR1cm4gYWNyb3NzIHRoZSBJbmRpYW4gT2NlYW4uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFsaW5kaScsXG4gICAgbmFtZTogJ01hbGluZGknLFxuICAgIHJlZ2lvbjogJ2Vhc3RfYWZyaWNhJyxcbiAgICByZWdpb25MYWJlbDogJ0Vhc3QgQWZyaWNhJyxcbiAgICB4OiAzMTUsXG4gICAgeTogMTAxNSxcbiAgICB3YXRlcjogJ2FidW5kYW50JyxcbiAgICBpc01ham9ySHViOiB0cnVlLFxuICAgIGlzRWFzdEFmcmljYUdvYWw6IHRydWUsXG4gICAgaGFzVHJpYnV0ZVNlYWw6IHRydWUsXG4gICAgdHJpYnV0ZUNvc3Q6IHsgcmVzb3VyY2U6ICdzaWxrJywgYW1vdW50OiA3IH0sXG4gICAgdHJpYnV0ZVJld2FyZFNwaWNlczogMjAsXG4gICAgc3BlY2lhbHR5OiAnUm95YWwgU3dhaGlsaSBDb3VydCAmIEdpcmFmZmUgVHJpYnV0ZScsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdGYW1vdXMgU3dhaGlsaSBraW5nZG9tIHRoYXQgZ2lmdGVkIGEgbGl2ZSBnaXJhZmZlIHRvIHRoZSBNaW5nIGNvdXJ0XHUyMDE0YSBzeW1ib2wgb2YgcGVhY2VmdWwgZGlwbG9tYWN5IGFjcm9zcyB0d28gb2NlYW5zIScsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFsaW5kaV9yb3lhbCcsXG4gICAgICAgIGxhYmVsOiAnUG9yY2VsYWluIGZvciBSb3lhbCBTd2FoaWxpIFRyaWJ1dGUnLFxuICAgICAgICBnaXZlUmVzb3VyY2U6ICdwb3JjZWxhaW4nLFxuICAgICAgICBnaXZlQW1vdW50OiA2LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAyMCxcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDEzMCxcbiAgICAgICAgbm90ZTogJ0ZhcnRoZXN0IGRpcGxvbWF0aWMgbWlsZXN0b25lIG9mIHRoZSBleHBlZGl0aW9uIScsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21vbWJhc2EnLFxuICAgIG5hbWU6ICdNb21iYXNhJyxcbiAgICByZWdpb246ICdlYXN0X2FmcmljYScsXG4gICAgcmVnaW9uTGFiZWw6ICdFYXN0IEFmcmljYScsXG4gICAgeDogMjg4LFxuICAgIHk6IDEwOTUsXG4gICAgd2F0ZXI6ICdhYnVuZGFudCcsXG4gICAgaXNFYXN0QWZyaWNhR29hbDogdHJ1ZSxcbiAgICBzcGVjaWFsdHk6ICdDb3JhbCBIYXJib3IsIFRpbWJlciAmIFNwaWNlcycsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdEZWVwIGNvcmFsLWlzbGFuZCBoYXJib3Igb24gdGhlIFN3YWhpbGkgQ29hc3Qgd2l0aCBhYnVuZGFudCBmcmVzaHdhdGVyIGFuZCBza2lsbGVkIHNoaXB3cmlnaHRzLicsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbW9tYmFzYV90cmFkZScsXG4gICAgICAgIGxhYmVsOiAnU2lsayBmb3IgSXZvcnkgJiBDb2FzdGFsIFNwaWNlcycsXG4gICAgICAgIGdpdmVSZXNvdXJjZTogJ3NpbGsnLFxuICAgICAgICBnaXZlQW1vdW50OiA1LFxuICAgICAgICByZWNlaXZlUmVzb3VyY2U6ICdzcGljZXMnLFxuICAgICAgICByZWNlaXZlQW1vdW50OiAxNixcbiAgICAgICAgYm9udXNHb2xkU2NvcmU6IDk1LFxuICAgICAgICBub3RlOiAnU291dGhlcm5tb3N0IHN0b3Agb24gdGhlIHNpbGsgc2Nyb2xsIGNoYXJ0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUE9SVF9NQVA6IFJlY29yZDxzdHJpbmcsIFBvcnREYXRhPiA9IE9iamVjdC5mcm9tRW50cmllcyhcbiAgUE9SVFMubWFwKChwKSA9PiBbcC5pZCwgcF0pLFxuKTtcblxuLyoqXG4gKiBCaWRpcmVjdGlvbmFsIHNoaXBwaW5nIGxhbmVzIGNvbm5lY3RpbmcgYWxsIDMyIHBvcnRzIGFjcm9zcyB0aGUgSW5kaWFuIE9jZWFuLlxuICovXG5leHBvcnQgY29uc3QgU0VBX0xBTkVTOiBTZWFMYW5lW10gPSBbXG4gIC8vIENoaW5hIENvYXN0XG4gIHsgZnJvbTogJ25hbmppbmcnLCB0bzogJ3RhaWNhbmcnLCBjdXJ2ZU9mZnNldDogMTUgfSxcbiAgeyBmcm9tOiAnbmFuamluZycsIHRvOiAnZnV6aG91JywgY3VydmVPZmZzZXQ6IDM4IH0sXG4gIHsgZnJvbTogJ3RhaWNhbmcnLCB0bzogJ2Z1emhvdScsIGN1cnZlT2Zmc2V0OiAyMiB9LFxuICB7IGZyb206ICdmdXpob3UnLCB0bzogJ3F1YW56aG91JywgY3VydmVPZmZzZXQ6IDE4IH0sXG4gIHsgZnJvbTogJ3F1YW56aG91JywgdG86ICdndWFuZ3pob3UnLCBjdXJ2ZU9mZnNldDogMjggfSxcbiAgeyBmcm9tOiAncXVhbnpob3UnLCB0bzogJ2NoYW1wYScsIGN1cnZlT2Zmc2V0OiA1NSwgcGlyYWN5UmlzazogMC4xMiB9LFxuICB7IGZyb206ICdndWFuZ3pob3UnLCB0bzogJ2NoYW1wYScsIGN1cnZlT2Zmc2V0OiAyOCwgcGlyYWN5UmlzazogMC4xNCB9LFxuXG4gIC8vIFNvdXRoIENoaW5hIFNlYSAmIFNFIEFzaWFcbiAgeyBmcm9tOiAnY2hhbXBhJywgdG86ICdheXV0dGhheWEnLCBjdXJ2ZU9mZnNldDogLTMwIH0sXG4gIHsgZnJvbTogJ2NoYW1wYScsIHRvOiAnYnJ1bmVpJywgY3VydmVPZmZzZXQ6IDMwLCBwaXJhY3lSaXNrOiAwLjE1IH0sXG4gIHsgZnJvbTogJ2NoYW1wYScsIHRvOiAnbWFsYWNjYScsIGN1cnZlT2Zmc2V0OiA0NSwgcGlyYWN5UmlzazogMC4yMiB9LFxuICB7IGZyb206ICdheXV0dGhheWEnLCB0bzogJ21hbGFjY2EnLCBjdXJ2ZU9mZnNldDogLTM1LCBwaXJhY3lSaXNrOiAwLjE4IH0sXG4gIHsgZnJvbTogJ2JydW5laScsIHRvOiAnbWFsYWNjYScsIGN1cnZlT2Zmc2V0OiAyMCwgcGlyYWN5UmlzazogMC4yIH0sXG4gIHsgZnJvbTogJ2JydW5laScsIHRvOiAnc3VyYWJheWEnLCBjdXJ2ZU9mZnNldDogNDUsIHBpcmFjeVJpc2s6IDAuMTYgfSxcbiAgeyBmcm9tOiAnbWFsYWNjYScsIHRvOiAncGFsZW1iYW5nJywgY3VydmVPZmZzZXQ6IDE4LCBwaXJhY3lSaXNrOiAwLjI2IH0sXG4gIHsgZnJvbTogJ21hbGFjY2EnLCB0bzogJ3NhbXVkcmEnLCBjdXJ2ZU9mZnNldDogLTE4LCBwaXJhY3lSaXNrOiAwLjI0IH0sXG4gIHsgZnJvbTogJ3BhbGVtYmFuZycsIHRvOiAndHViYW4nLCBjdXJ2ZU9mZnNldDogMjQsIHBpcmFjeVJpc2s6IDAuMTggfSxcbiAgeyBmcm9tOiAndHViYW4nLCB0bzogJ3N1cmFiYXlhJywgY3VydmVPZmZzZXQ6IC0xNCB9LFxuICB7IGZyb206ICdzYW11ZHJhJywgdG86ICduaWNvYmFyJywgY3VydmVPZmZzZXQ6IC0xOCwgcGlyYWN5UmlzazogMC4xNCB9LFxuICB7IGZyb206ICdzYW11ZHJhJywgdG86ICdnYWxsZScsIGN1cnZlT2Zmc2V0OiA3NSwgcGlyYWN5UmlzazogMC4xIH0sXG5cbiAgLy8gQmF5IG9mIEJlbmdhbCAmIEluZGlhXG4gIHsgZnJvbTogJ25pY29iYXInLCB0bzogJ2NoaXR0YWdvbmcnLCBjdXJ2ZU9mZnNldDogMzUsIHBpcmFjeVJpc2s6IDAuMTIgfSxcbiAgeyBmcm9tOiAnbmljb2JhcicsIHRvOiAnbmFnYXBhdHRpbmFtJywgY3VydmVPZmZzZXQ6IC0yMCwgcGlyYWN5UmlzazogMC4xIH0sXG4gIHsgZnJvbTogJ25pY29iYXInLCB0bzogJ2dhbGxlJywgY3VydmVPZmZzZXQ6IDI4LCBwaXJhY3lSaXNrOiAwLjEgfSxcbiAgeyBmcm9tOiAnY2hpdHRhZ29uZycsIHRvOiAnc29uYXJnYW9uJywgY3VydmVPZmZzZXQ6IC0xNCB9LFxuICB7IGZyb206ICdzb25hcmdhb24nLCB0bzogJ25hZ2FwYXR0aW5hbScsIGN1cnZlT2Zmc2V0OiA0MCwgcGlyYWN5UmlzazogMC4xMiB9LFxuICB7IGZyb206ICduYWdhcGF0dGluYW0nLCB0bzogJ2dhbGxlJywgY3VydmVPZmZzZXQ6IDIyIH0sXG4gIHsgZnJvbTogJ2dhbGxlJywgdG86ICdxdWlsb24nLCBjdXJ2ZU9mZnNldDogMjAgfSxcbiAgeyBmcm9tOiAncXVpbG9uJywgdG86ICdjb2NoaW4nLCBjdXJ2ZU9mZnNldDogLTE0IH0sXG4gIHsgZnJvbTogJ2NvY2hpbicsIHRvOiAnY2FsaWN1dCcsIGN1cnZlT2Zmc2V0OiAtMTQgfSxcbiAgeyBmcm9tOiAnY2FsaWN1dCcsIHRvOiAnY2FtYmF5JywgY3VydmVPZmZzZXQ6IC0zMCwgcGlyYWN5UmlzazogMC4xNSB9LFxuXG4gIC8vIEFyYWJpYW4gU2VhICYgUGVyc2lhbiBHdWxmXG4gIHsgZnJvbTogJ2NhbWJheScsIHRvOiAnaG9ybXV6JywgY3VydmVPZmZzZXQ6IC0zMiwgcGlyYWN5UmlzazogMC4yIH0sXG4gIHsgZnJvbTogJ2NhbWJheScsIHRvOiAnbXVzY2F0JywgY3VydmVPZmZzZXQ6IDI0LCBwaXJhY3lSaXNrOiAwLjE4IH0sXG4gIHsgZnJvbTogJ2NhbGljdXQnLCB0bzogJ211c2NhdCcsIGN1cnZlT2Zmc2V0OiAtNDUsIHBpcmFjeVJpc2s6IDAuMTUgfSxcbiAgeyBmcm9tOiAnY2FsaWN1dCcsIHRvOiAnZGhvZmFyJywgY3VydmVPZmZzZXQ6IDIyLCBwaXJhY3lSaXNrOiAwLjE0IH0sXG4gIHsgZnJvbTogJ2NhbGljdXQnLCB0bzogJ3NvY290cmEnLCBjdXJ2ZU9mZnNldDogNTUsIHBpcmFjeVJpc2s6IDAuMTYgfSxcbiAgeyBmcm9tOiAnaG9ybXV6JywgdG86ICdtdXNjYXQnLCBjdXJ2ZU9mZnNldDogMjQsIHBpcmFjeVJpc2s6IDAuMjIgfSxcbiAgeyBmcm9tOiAnbXVzY2F0JywgdG86ICdkaG9mYXInLCBjdXJ2ZU9mZnNldDogMjQsIHBpcmFjeVJpc2s6IDAuMTggfSxcbiAgeyBmcm9tOiAnZGhvZmFyJywgdG86ICdhZGVuJywgY3VydmVPZmZzZXQ6IDIwLCBwaXJhY3lSaXNrOiAwLjIgfSxcbiAgeyBmcm9tOiAnZGhvZmFyJywgdG86ICdzb2NvdHJhJywgY3VydmVPZmZzZXQ6IDI0LCBwaXJhY3lSaXNrOiAwLjE1IH0sXG4gIHsgZnJvbTogJ2FkZW4nLCB0bzogJ3NvY290cmEnLCBjdXJ2ZU9mZnNldDogMTgsIHBpcmFjeVJpc2s6IDAuMjIgfSxcbiAgeyBmcm9tOiAnYWRlbicsIHRvOiAnemVpbGEnLCBjdXJ2ZU9mZnNldDogLTE0LCBwaXJhY3lSaXNrOiAwLjE4IH0sXG5cbiAgLy8gU3dhaGlsaSBDb2FzdCAvIEVhc3QgQWZyaWNhXG4gIHsgZnJvbTogJ3NvY290cmEnLCB0bzogJ3plaWxhJywgY3VydmVPZmZzZXQ6IC0xOCwgcGlyYWN5UmlzazogMC4xNiB9LFxuICB7IGZyb206ICdzb2NvdHJhJywgdG86ICdtb2dhZGlzaHUnLCBjdXJ2ZU9mZnNldDogMzgsIHBpcmFjeVJpc2s6IDAuMTggfSxcbiAgeyBmcm9tOiAnemVpbGEnLCB0bzogJ21vZ2FkaXNodScsIGN1cnZlT2Zmc2V0OiA0MiwgcGlyYWN5UmlzazogMC4xNiB9LFxuICB7IGZyb206ICdtb2dhZGlzaHUnLCB0bzogJ2JhcmF3YScsIGN1cnZlT2Zmc2V0OiAxNiB9LFxuICB7IGZyb206ICdiYXJhd2EnLCB0bzogJ21hbGluZGknLCBjdXJ2ZU9mZnNldDogMTggfSxcbiAgeyBmcm9tOiAnbWFsaW5kaScsIHRvOiAnbW9tYmFzYScsIGN1cnZlT2Zmc2V0OiAxNCB9LFxuICB7IGZyb206ICdtYWxpbmRpJywgdG86ICdjYWxpY3V0JywgY3VydmVPZmZzZXQ6IDExNSwgcGlyYWN5UmlzazogMC4xMiB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldENvbm5lY3RlZFBvcnRJZHMocG9ydElkOiBzdHJpbmcpOiBzdHJpbmdbXSB7XG4gIGNvbnN0IG91dDogc3RyaW5nW10gPSBbXTtcbiAgZm9yIChjb25zdCBsYW5lIG9mIFNFQV9MQU5FUykge1xuICAgIGlmIChsYW5lLmZyb20gPT09IHBvcnRJZCkgb3V0LnB1c2gobGFuZS50byk7XG4gICAgZWxzZSBpZiAobGFuZS50byA9PT0gcG9ydElkKSBvdXQucHVzaChsYW5lLmZyb20pO1xuICB9XG4gIHJldHVybiBvdXQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaW5kU2VhTGFuZShhOiBzdHJpbmcsIGI6IHN0cmluZyk6IFNlYUxhbmUgfCB1bmRlZmluZWQge1xuICByZXR1cm4gU0VBX0xBTkVTLmZpbmQoXG4gICAgKGwpID0+IChsLmZyb20gPT09IGEgJiYgbC50byA9PT0gYikgfHwgKGwuZnJvbSA9PT0gYiAmJiBsLnRvID09PSBhKSxcbiAgKTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgeyBDb25jZXB0SWQsIENvbmNlcHRNb2RhbERhdGEsIEdsb3NzYXJ5RW50cnksIFNjaG9sYXJEYXRhLCBUdXRvcmlhbFN0ZXBEYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU0NIT0xBUlM6IFNjaG9sYXJEYXRhW10gPSBbXG4gIHtcbiAgICBpZDogJ25hdmlnYXRvcicsXG4gICAgbmFtZTogJ01hc3RlciBMaW4nLFxuICAgIHRpdGxlOiAnSW1wZXJpYWwgTmF2aWdhdG9yICYgQ2FydG9ncmFwaGVyJyxcbiAgICBzdW1tYXJ5OiAnUmVhZHMgc3RhciBjaGFydHMgYW5kIG1vbnNvb24gc2hpZnRzIHRvIGN1dCBoZWFkd2luZCBwZW5hbHRpZXMgYnkgMjUlIGFuZCBldmFkZSBob3N0aWxlIHJhaWRlcnMuJyxcbiAgICByZWFsV29ybGRMaW5rOiAnSGlzdG9yaWNhbCBNaW5nIGZsZWV0cyBjYXJyaWVkIGFzdHJvbm9taWNhbCBjb21wYXNzZXMgYW5kIHN0YXItYWx0aXR1ZGUgYm9hcmRzIChxaWFueGluZ2JhbikgdG8gY2FsY3VsYXRlIGxhdGl0dWRlIGFjcm9zcyBvcGVuIG9jZWFuLicsXG4gICAgcGVya3M6IFtcbiAgICAgICctMjUlIGV4dHJhIGRheXMgJiB3YXRlciB3aGVuIHNhaWxpbmcgYWdhaW5zdCBoZWFkd2luZHMnLFxuICAgICAgJ0ZvcmVjYXN0cyBzdG9ybXMgZWFybHkgJiB1bmxvY2tzIGNsZWFuIFRhY3RpY2FsIEV2YXNpb24nLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JvdGFuaXN0JyxcbiAgICBuYW1lOiAnRHIuIE1laScsXG4gICAgdGl0bGU6ICdGbGVldCBCb3RhbmlzdCAmIFBoeXNpY2lhbicsXG4gICAgc3VtbWFyeTogJ1ByZXNlcnZlcyBkcmlua2luZyB3YXRlciBhbmQgY3VyZXMgc2N1cnZ5LCBjdXR0aW5nIGRhaWx5IGZyZXNod2F0ZXIgY29uc3VtcHRpb24gYnkgMjAlIGFuZCBib29zdGluZyBzcGljZSBoYXJ2ZXN0cy4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdMb25nIG9jZWFuIHZveWFnZXMgcmVxdWlyZWQgaGVyYmFsaXN0cyBhbmQgcGh5c2ljaWFucyB0byBrZWVwIHRob3VzYW5kcyBvZiBzYWlsb3JzIGhlYWx0aHkgYW5kIGlkZW50aWZ5IHZhbHVhYmxlIG1lZGljaW5hbCBzcGljZXMuJyxcbiAgICBwZXJrczogW1xuICAgICAgJy0yMCUgZGFpbHkgZnJlc2h3YXRlciBjb25zdW1wdGlvbiBhdCBzZWEnLFxuICAgICAgJysyIGJvbnVzIFNwaWNlcyBvbiBldmVyeSBzcGljZSB0cmFkZSBleGNoYW5nZScsXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGlwbG9tYXQnLFxuICAgIG5hbWU6ICdFbnZveSBDaGVuJyxcbiAgICB0aXRsZTogJ1JveWFsIERpcGxvbWF0ICYgVHJhbnNsYXRvcicsXG4gICAgc3VtbWFyeTogJ1NwZWFrcyBBcmFiaWMsIFBlcnNpYW4sIE1hbGF5LCBhbmQgU3dhaGlsaVx1MjAxNGltcHJvdmluZyB0cmFkZSB5aWVsZHMgYnkgMzUlIGFuZCBoYWx2aW5nIERpcGxvbWF0aWMgUGFybGV5IGNvc3RzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ011bHRpbGluZ3VhbCB0cmFuc2xhdG9ycyB0dXJuZWQgc2VhIHZveWFnZXMgaW50byBwZWFjZWZ1bCBkaXBsb21hdGljIG1pc3Npb25zLCBidWlsZGluZyB0cmFkZSBhbGxpYW5jZXMgYWNyb3NzIDMwKyBraW5nZG9tcy4nLFxuICAgIHBlcmtzOiBbXG4gICAgICAnKzM1JSBnb29kcyBnYWluZWQgb24gUG9yY2VsYWluICYgU2lsayB0cmFkZXMnLFxuICAgICAgJ0hhbHZlcyBQb3JjZWxhaW4vU2lsayBjb3N0IGR1cmluZyBEaXBsb21hdGljIFBhcmxleScsXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX01PREFMUzogUmVjb3JkPENvbmNlcHRJZCwgQ29uY2VwdE1vZGFsRGF0YT4gPSB7XG4gIG1vbnNvb25fY2FsZW5kYXI6IHtcbiAgICBpZDogJ21vbnNvb25fY2FsZW5kYXInLFxuICAgIGtpY2tlcjogJ01hcml0aW1lIFNjaWVuY2UgXHUyMDIyIE1vbnNvb24gV2luZHMnLFxuICAgIHRpdGxlOiAnU2FpbGluZyBXaXRoIHRoZSBNb25zb29uIENhbGVuZGFyJyxcbiAgICBib2R5OiAnSW5kaWFuIE9jZWFuIHdpbmRzIHJldmVyc2UgZGlyZWN0aW9uIHR3aWNlIGEgeWVhci4gRnJvbSBOb3ZlbWJlciB0byBNYXJjaCwgdGhlIE5vcnRoZWFzdCBNb25zb29uIGJsb3dzIHNvdXRod2VzdFx1MjAxNHB1c2hpbmcgeW91ciBmbGVldCBzbW9vdGhseSBmcm9tIENoaW5hIHRvd2FyZCBJbmRpYSBhbmQgRWFzdCBBZnJpY2EuIEZyb20gTWF5IHRvIFNlcHRlbWJlciwgdGhlIFNvdXRod2VzdCBNb25zb29uIHJldmVyc2VzIHRvIGNhcnJ5IHlvdSBob21lIScsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjogJ1JlYWwtd29ybGQgbG9naXN0aWNzIHN0aWxsIGRlcGVuZCBvbiBzZWFzb25hbCB0aW1pbmc6IGp1c3QgbGlrZSBhbmNpZW50IGZsZWV0cyB3YWl0ZWQgZm9yIG1vbnNvb24gd2luZG93cywgbW9kZXJuIHNoaXBwaW5nIHBsYW5zIGFyb3VuZCBzZWFzb25hbCBjdXJyZW50cywgaWNlLWZyZWUgcGFzc2FnZXMsIGFuZCB3ZWF0aGVyIHdpbmRvd3MgdG8gc2F2ZSBmdWVsIGFuZCBzdGF5IHNhZmUuJyxcbiAgfSxcbiAgZnJlc2h3YXRlcl90YW5rZXJzOiB7XG4gICAgaWQ6ICdmcmVzaHdhdGVyX3RhbmtlcnMnLFxuICAgIGtpY2tlcjogJ1N1cHBseSBDaGFpbiBMb2dpc3RpY3MgXHUyMDIyIEZyZXNod2F0ZXIgVGFua2VycycsXG4gICAgdGl0bGU6ICdTeW5jaW5nIEZyZXNod2F0ZXIgVGFua2VyIFNoaXBzJyxcbiAgICBib2R5OiAnQSBncmFuZCB0cmVhc3VyZSBmbGVldCBjYXJyaWVkIHRob3VzYW5kcyBvZiBzYWlsb3JzIHdobyBuZWVkZWQgZnJlc2ggZHJpbmtpbmcgd2F0ZXIgZXZlcnkgc2luZ2xlIGRheS4gU3BlY2lhbCB3YXRlci10YW5rZXIgc2hpcHMgKFwic2h1aWNodWFuXCIpIHNhaWxlZCBhbG9uZ3NpZGUgdGhlIGZsZWV0LiBBbHdheXMgY2hlY2sgYSBwb3J0XFwncyB3YXRlciByYXRpbmdcdTIwMTRBYnVuZGFudCwgTW9kZXJhdGUsIG9yIFNjYXJjZVx1MjAxNGJlZm9yZSBjcm9zc2luZyBkcnkgY29hc3RsaW5lcyBsaWtlIEFyYWJpYSEnLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdUaGlzIGlzIHRoZSBjb3JlIG9mIHN1cHBseS1jaGFpbiBtYW5hZ2VtZW50OiBtYXRjaGluZyBkYWlseSBjb25zdW1wdGlvbiAoXCJidXJuIHJhdGVcIikgd2l0aCBzdG9yYWdlIGNhcGFjaXR5IGFuZCBzY2hlZHVsZWQgcmVzdXBwbHkgc3RvcHMgc28gYSBtaXNzaW9uIG5ldmVyIHJ1bnMgZHJ5LicsXG4gIH0sXG4gIHNjaG9sYXJfYXNzaWdubWVudDoge1xuICAgIGlkOiAnc2Nob2xhcl9hc3NpZ25tZW50JyxcbiAgICBraWNrZXI6ICdUZWFtIFNwZWNpYWxpemF0aW9uIFx1MjAyMiBGbGVldCBTY2hvbGFycycsXG4gICAgdGl0bGU6ICdBc3NpZ25pbmcgU3BlY2lhbGl6ZWQgU2Nob2xhcnMnLFxuICAgIGJvZHk6ICdZb3UgY2FuIHN3aXRjaCB5b3VyIGFjdGl2ZSBMZWFkIFNjaG9sYXIgYXQgYW55IHRpbWUhIEFzc2lnbiBNYXN0ZXIgTGluIChOYXZpZ2F0b3IpIGZvciB0b3VnaCBoZWFkd2luZHMsIERyLiBNZWkgKEJvdGFuaXN0KSB0byBzdHJldGNoIGZyZXNod2F0ZXIgYWNyb3NzIGxvbmcgb2NlYW4gY3Jvc3NpbmdzLCBvciBFbnZveSBDaGVuIChEaXBsb21hdCkgd2hlbiBhcnJpdmluZyBhdCByaWNoIHRyYWRpbmcgaHVicy4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdDb21wbGV4IHByb2plY3RzIHN1Y2NlZWQgYnkgbWF0Y2hpbmcgc3BlY2lhbGlzdHMgdG8gdGhlIHJpZ2h0IHBoYXNlIG9mIGFuIG9wZXJhdGlvblx1MjAxNGVuZ2luZWVycyBmb3IgdHJhbnNpdCwgbWVkaWNhbCBvZmZpY2VycyBmb3IgZW5kdXJhbmNlLCBhbmQgbmVnb3RpYXRvcnMgZm9yIHBhcnRuZXJzaGlwcy4nLFxuICB9LFxuICB3ZWF0aGVyX2V2ZW50OiB7XG4gICAgaWQ6ICd3ZWF0aGVyX2V2ZW50JyxcbiAgICBraWNrZXI6ICdSaXNrIE1hbmFnZW1lbnQgXHUyMDIyIFdlYXRoZXIgRXZlbnRzJyxcbiAgICB0aXRsZTogJ1NxdWFsbHMsIERvbGRydW1zICYgU2FmZSBIYXJib3InLFxuICAgIGJvZHk6ICdXaGVuIGZpZXJjZSB3aW5kcyBvciB3aW5kbGVzcyBkb2xkcnVtcyBzdHJpa2UgYXQgc2VhLCBhIFF1YXJ0ZXJtYXN0ZXIgbXVzdCB3ZWlnaCB0d28gY2hvaWNlczogc3BlbmQgRW1lcmdlbmN5IFJhdGlvbnMgdG8ga2VlcCB0aGUgY3JldyBzdHJvbmcgYW5kIHB1c2ggdGhyb3VnaCwgb3IgYWx0ZXIgY291cnNlIGJhY2sgdG8gYSBzYWZlIGhhcmJvciB0byBwcm90ZWN0IHRoZSBmbGVldFxcJ3MgbW9yYWxlLicsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjogJ1JlYWwgbG9naXN0aWNzIHBsYW5uZXJzIGNhcnJ5IFwiYnVmZmVyIHN0b2NrXCIgKGxpa2UgRW1lcmdlbmN5IFJhdGlvbnMpIHNwZWNpZmljYWxseSB0byBhYnNvcmIgdW5leHBlY3RlZCBkaXNydXB0aW9ucyB3aXRob3V0IGNhbmNlbGluZyB0aGUgZW50aXJlIGpvdXJuZXkuJyxcbiAgfSxcbiAgZGlwbG9tYXRpY19wYXJsZXk6IHtcbiAgICBpZDogJ2RpcGxvbWF0aWNfcGFybGV5JyxcbiAgICBraWNrZXI6ICdEaXBsb21hY3kgJiBOZWdvdGlhdGlvbiBcdTIwMjIgUGFybGV5JyxcbiAgICB0aXRsZTogJ1BlYWNlZnVsIFBhcmxleSBPdmVyIEhvc3RpbGUgU2VhcycsXG4gICAgYm9keTogJ05hcnJvdyBzaGlwcGluZyBjaG9rZXBvaW50cyBsaWtlIHRoZSBTdHJhaXQgb2YgTWFsYWNjYSBhbmQgQXJhYmlhbiBTZWEgYXR0cmFjdGVkIHJhaWRlcnMuIEluc3RlYWQgb2Ygcmlza2luZyBzaGlwcyBhbmQgY3JldywgeW91IGNhbiBvcGVuIGEgRGlwbG9tYXRpYyBQYXJsZXlcdTIwMTRnaWZ0aW5nIFBvcmNlbGFpbiBvciBTaWxrIHRvIHNlY3VyZSBzYWZlIHBhc3NhZ2UgYW5kIGJ1aWxkIHJlZ2lvbmFsIGdvb2R3aWxsLicsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjogJ05lZ290aWF0aW9uIGFuZCBmYWlyIGV4Y2hhbmdlIG9mdGVuIGNvc3QgZmFyIGxlc3MgdGhhbiBjb25mbGljdC4gSGlzdG9yaWNhbGx5LCB0cmlidXRlIGdpZnRzIG9wZW5lZCBzYWZlIHRyYWRlIGxhbmVzIGFjcm9zcyB0aGUgZW50aXJlIEluZGlhbiBPY2Vhbi4nLFxuICB9LFxuICBtb25zb29uX3NoaWZ0OiB7XG4gICAgaWQ6ICdtb25zb29uX3NoaWZ0JyxcbiAgICBraWNrZXI6ICdTZWFzb25hbCBTaGlmdCBcdTIwMjIgV2luZCBSZXZlcnNhbCcsXG4gICAgdGl0bGU6ICdUaGUgTW9uc29vbiBXaW5kcyBIYXZlIFNoaWZ0ZWQhJyxcbiAgICBib2R5OiAnQ2hlY2sgdGhlIGNvbXBhc3MgYXJyb3cgaW4gdGhlIHRvcCBiYXIhIFRoZSBzZWFzb25hbCBJbmRpYW4gT2NlYW4gd2luZHMgaGF2ZSBjaGFuZ2VkIGRpcmVjdGlvbi4gUm91dGVzIHRoYXQgdXNlZCB0byBiZSBmYXN0IHRhaWx3aW5kcyBtYXkgbm93IGJlIHNsb3cgaGVhZHdpbmRzXHUyMDE0b3IgaXQgbWlnaHQgYmUgdGhlIGlkZWFsIHNlYXNvbiB0byBiZWdpbiB5b3VyIHJldHVybiB2b3lhZ2UgdG8gTmFuamluZyEnLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdNZXJjaGFudHMgaW4gQ2FsaWN1dCwgTWFsYWNjYSwgYW5kIEhvcm11eiB0aW1lZCB0aGVpciBlbnRpcmUgYnVzaW5lc3MgY2FsZW5kYXIgYXJvdW5kIHRoZXNlIGV4YWN0IHdpbmQgcmV2ZXJzYWxzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcERhdGFbXSA9IFtcbiAge1xuICAgIHN0ZXA6IDAsXG4gICAgdGl0bGU6ICcxLiBSZWFkIHRoZSBNb25zb29uIENhbGVuZGFyJyxcbiAgICBib2R5OiAnV2VsY29tZSwgR3JhbmQgRmxlZXQgUXVhcnRlcm1hc3RlciEgTG9vayBhdCB0aGUgdG9wIGJhcjogaXQgaXMgTm92ZW1iZXIgKE5vcnRoZWFzdCBNb25zb29uKSwgc28gd2luZHMgYmxvdyBTb3V0aHdlc3RcdTIwMTRwZXJmZWN0IGZvciBzYWlsaW5nIG91dCBmcm9tIE5hbmppbmcgdG93YXJkIE1hbGFjY2EsIEluZGlhLCBhbmQgRWFzdCBBZnJpY2EuJyxcbiAgICBhY3Rpb25IaW50OiAnQ2xpY2sgXCJOZXh0XCIgdG8gY2hlY2sgeW91ciBGcmVzaHdhdGVyIFRhbmtlcnMuJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDEsXG4gICAgdGl0bGU6ICcyLiBDaGVjayBGcmVzaHdhdGVyICYgR29hbCcsXG4gICAgYm9keTogJ1lvdXIgZmxlZXQgdXNlcyBGcmVzaHdhdGVyIGV2ZXJ5IGRheSBhdCBzZWEuIFlvdXIgbWlzc2lvbjogY29sbGVjdCBhdCBsZWFzdCA1IERpcGxvbWF0aWMgVHJpYnV0ZSBTZWFscywgcmVhY2ggRWFzdCBBZnJpY2EgKE1vZ2FkaXNodSBvciBNYWxpbmRpKSwgYW5kIHJldHVybiBzYWZlbHkgdG8gTmFuamluZyEnLFxuICAgIGFjdGlvbkhpbnQ6ICdOb3cgY2xpY2sgRnV6aG91IG9yIFF1YW56aG91IChwdWxzaW5nIHNvdXRoIG9mIE5hbmppbmcpIG9uIHRoZSBjaGFydC4nLFxuICB9LFxuICB7XG4gICAgc3RlcDogMixcbiAgICB0aXRsZTogJzMuIFBsb3QgWW91ciBGaXJzdCBWb3lhZ2UnLFxuICAgIGJvZHk6ICdMb29rIGF0IHRoZSBQb3J0IFBhbmVsIG9uIHRoZSByaWdodDogaXQgc2hvd3MgVHJhdmVsIERheXMsIFdpbmQgQWxpZ25tZW50IChUYWlsd2luZCEpLCBhbmQgRnJlc2h3YXRlciBDb3N0LiBDbGljayBcIlNldCBTYWlsXCIgdG8gbGF1bmNoIHlvdXIgVHJlYXN1cmUgRmxlZXQhJyxcbiAgICBhY3Rpb25IaW50OiAnQ2xpY2sgXCJTZXQgU2FpbFwiIGluIHRoZSBQb3J0IFBhbmVsLicsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAzLFxuICAgIHRpdGxlOiAnNC4gVHJhZGUgUG9yY2VsYWluICYgUmVmaWxsIFdhdGVyJyxcbiAgICBib2R5OiAnV2VsbCBzYWlsZWQhIEF0IGV2ZXJ5IHBvcnQsIHlvdSBjYW4gcmVmaWxsIEZyZXNod2F0ZXIsIHRyYWRlIFBvcmNlbGFpbiBvciBTaWxrIGZvciB2YWx1YWJsZSBTcGljZXMsIGFuZCBzdGFtcCBUcmlidXRlIFNlYWxzIGF0IG1ham9yIGRpcGxvbWF0aWMgaHVicy4gQXNzaWduIFNjaG9sYXJzIGFueXRpbWUgZnJvbSB0aGUgdG9wIGJhciEnLFxuICAgIGFjdGlvbkhpbnQ6ICdDb21wbGV0ZSBhIHRyYWRlIG9yIGNsaWNrIFwiRmluaXNoIFR1dG9yaWFsXCIgdG8gY29tbWFuZCBmcmVlbHkuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgdGVybTogJ01vbnNvb24nLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0Egc2Vhc29uYWwgb2NlYW4gd2luZCB0aGF0IGJsb3dzIHN0ZWFkaWx5IGluIG9uZSBkaXJlY3Rpb24gZm9yIG1vbnRocywgdGhlbiByZXZlcnNlcyBpbiB0aGUgb3Bwb3NpdGUgZGlyZWN0aW9uLicsXG4gICAgaW5HYW1lVXNlOiAnU2FpbCBTb3V0aHdlc3QgZHVyaW5nIHRoZSBOb3J0aGVhc3QgTW9uc29vbiAoTm92XHUyMDEzTWFyKSBhbmQgTm9ydGhlYXN0IGR1cmluZyB0aGUgU291dGh3ZXN0IE1vbnNvb24gKE1heVx1MjAxM1NlcCkgZm9yIGZhc3QsIGxvdy13YXRlciB2b3lhZ2VzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRnJlc2h3YXRlciBUYW5rZXIgKFNodWljaHVhbiknLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0Egc3BlY2lhbGl6ZWQgc3VwcGx5IHNoaXAgd2hvc2UgaHVsbCBjYXJyaWVkIHNlYWxlZCB0YW5rcyBvZiBmcmVzaCBkcmlua2luZyB3YXRlciBmb3IgdGhvdXNhbmRzIG9mIHNhaWxvcnMuJyxcbiAgICBpbkdhbWVVc2U6ICdVcGdyYWRpbmcgVGFua2VycyBhdCBtYWpvciBodWJzIGluY3JlYXNlcyB5b3VyIG1heCBGcmVzaHdhdGVyIHNvIHlvdSBjYW4gY3Jvc3MgdGhlIGRyeSBBcmFiaWFuIFNlYSBzYWZlbHkuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdUcmlidXRlICYgUmVkIFNlYWwgKENob3ApJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdBIGZvcm1hbCBkaXBsb21hdGljIGdpZnQgZXhjaGFuZ2UgYmV0d2VlbiBraW5nZG9tcywgc2VhbGVkIHdpdGggYSBjYXJ2ZWQgdmVybWlsaW9uIHJlZCBzdGFtcCB0byByZWNvcmQgZnJpZW5kc2hpcCBhbmQgc2FmZSB0cmFkZS4nLFxuICAgIGluR2FtZVVzZTogJ0V4Y2hhbmdlIFBvcmNlbGFpbiBvciBTaWxrIGF0IGtleSBodWJzIHRvIGVhcm4gNSsgVHJpYnV0ZSBTZWFscyBhbmQgZnVsZmlsbCB0aGUgSW1wZXJpYWwgRXhwZWRpdGlvbi4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0RpcGxvbWF0aWMgUGFybGV5JyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdBIHBlYWNlZnVsIGRpc2N1c3Npb24gYmV0d2VlbiByaXZhbCBzaGlwcyBvciBoYXJib3IgbGVhZGVycyB0byBuZWdvdGlhdGUgc2FmZSBwYXNzYWdlIGluc3RlYWQgb2YgZmlnaHRpbmcuJyxcbiAgICBpbkdhbWVVc2U6ICdPZmZlciBQb3JjZWxhaW4gb3IgU2lsayBkdXJpbmcgcmFpZGVyIGVuY291bnRlcnMgdG8gcGFzcyBzYWZlbHkuIEVudm95IENoZW4gaGFsdmVzIHRoZSBjb3N0IScsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRG9sZHJ1bXMnLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0NhbG0gb2NlYW4gem9uZXMgd2hlcmUgdGhlIHdpbmQgc3VkZGVubHkgc3RvcHMgYmxvd2luZywgbGVhdmluZyBzYWlsaW5nIHNoaXBzIGRyaWZ0aW5nIGluIHBsYWNlLicsXG4gICAgaW5HYW1lVXNlOiAnQ29tbW9uIGR1cmluZyBBcHJpbCBhbmQgT2N0b2JlciB3aW5kIHRyYW5zaXRpb25zLiBLZWVwIEVtZXJnZW5jeSBSYXRpb25zIHJlYWR5IScsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRHJhZnQgJiBUb25uYWdlJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdEcmFmdCBpcyBob3cgZGVlcCBhIHNoaXAgc2l0cyBpbiB0aGUgd2F0ZXI7IFRvbm5hZ2UgbWVhc3VyZXMgaG93IG11Y2ggY2FyZ28gYW5kIHdhdGVyIHdlaWdodCBhIGZsZWV0IGNhbiBjYXJyeS4nLFxuICAgIGluR2FtZVVzZTogJ0JhbGFuY2VkIGNhcmdvIChQb3JjZWxhaW4sIFNpbGssIFNwaWNlcykgYW5kIFRhbmtlciB1cGdyYWRlcyBsZXQgeW91ciBmbGVldCBoYXVsIHJpY2ggdHJpYnV0ZSBhY3Jvc3MgMzArIHBvcnRzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUmh1bWIgTGluZXMgJiBDb21wYXNzIFJvc2UnLFxuICAgIHBsYWluRGVmaW5pdGlvbjogJ0NyaXNzY3Jvc3NpbmcgZGlyZWN0aW9uIGxpbmVzIG9uIG9sZCBuYXV0aWNhbCBjaGFydHMgdGhhdCBoZWxwZWQgbmF2aWdhdG9ycyBrZWVwIGEgc3RlYWR5IGNvbXBhc3MgaGVhZGluZyBhY3Jvc3Mgb3BlbiB3YXRlci4nLFxuICAgIGluR2FtZVVzZTogJ0xvb2sgYXQgdGhlIGNvbXBhc3Mgcm9zZSBhbmQgYW5pbWF0ZWQgd2luZCBzdHJlYW1zIG9uIHlvdXIgc2lsayBzY3JvbGwgdG8ganVkZ2UgdGFpbHdpbmRzIGF0IGEgZ2xhbmNlLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUXVhcnRlcm1hc3RlcicsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnVGhlIGNoaWVmIGxvZ2lzdGljcyBvZmZpY2VyIHJlc3BvbnNpYmxlIGZvciBmb29kLCBmcmVzaHdhdGVyLCBjYXJnbywgYW5kIGNyZXcgd2VsbC1iZWluZyBhY3Jvc3MgYW4gZW50aXJlIGZsZWV0LicsXG4gICAgaW5HYW1lVXNlOiAnVGhhdFxcJ3MgeW91ISBCYWxhbmNlIHRpbWluZywgd2F0ZXIgcmVzZXJ2ZXMsIHNjaG9sYXJzLCBhbmQgZGlwbG9tYWN5IHRvIGNvbXBsZXRlIHRoZSBtdWx0aS15ZWFyIHZveWFnZS4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQ09OQ0VQVF9NT0RBTFMsIFNDSE9MQVJTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHsgZmluZFNlYUxhbmUsIFBPUlRfTUFQIH0gZnJvbSAnLi4vZGF0YS9wb3J0cyc7XG5pbXBvcnQge1xuICBBY3RpdmVWb3lhZ2UsXG4gIENvbmNlcHRJZCxcbiAgRmxlZXRTdGF0ZSxcbiAgTW9uc29vblR5cGUsXG4gIFBvcnREYXRhLFxuICBTY2hvbGFySWQsXG4gIFRyYWRlT2ZmZXIsXG4gIFZveWFnZUV2ZW50LFxuICBWb3lhZ2VQbGFuLFxuICBXaW5kQWxpZ25tZW50LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBNT05USF9OQU1FUyA9IFtcbiAgJ0phbicsICdGZWInLCAnTWFyJywgJ0FwcicsICdNYXknLCAnSnVuJyxcbiAgJ0p1bCcsICdBdWcnLCAnU2VwJywgJ09jdCcsICdOb3YnLCAnRGVjJyxcbl07XG5cbmV4cG9ydCBjb25zdCBWSUNUT1JZX1NFQUxTX1JFUVVJUkVEID0gNTtcblxuZXhwb3J0IGludGVyZmFjZSBNb25zb29uSW5mbyB7XG4gIHR5cGU6IE1vbnNvb25UeXBlO1xuICBsYWJlbDogc3RyaW5nO1xuICBzaG9ydExhYmVsOiBzdHJpbmc7XG4gIC8qKiBOb3JtYWxpemVkIHdpbmQgZGlyZWN0aW9uIHZlY3RvciBpbiB3b3JsZCBjb29yZHMgKEVhc3QgPSArWCwgU291dGggPSArWSkgKi9cbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgYXJyb3dEZWc6IG51bWJlcjtcbiAgYWR2aWNlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRNb25zb29uSW5mbyhtb250aDogbnVtYmVyKTogTW9uc29vbkluZm8ge1xuICAvLyBOb3YgKDExKSwgRGVjICgxMiksIEphbiAoMSksIEZlYiAoMiksIE1hciAoMyk6IE5vcnRoZWFzdCBNb25zb29uIC0+IGJsb3dzIFNvdXRod2VzdCAoLVgsICtZKVxuICBpZiAobW9udGggPj0gMTEgfHwgbW9udGggPD0gMykge1xuICAgIHJldHVybiB7XG4gICAgICB0eXBlOiAnTkVfTU9OU09PTicsXG4gICAgICBsYWJlbDogJ05vcnRoZWFzdCBNb25zb29uJyxcbiAgICAgIHNob3J0TGFiZWw6ICdORSBNb25zb29uIChCbG93cyBTVyknLFxuICAgICAgdng6IC0wLjgyLFxuICAgICAgdnk6IDAuNTcsXG4gICAgICBhcnJvd0RlZzogMTQ1LFxuICAgICAgYWR2aWNlOiAnSWRlYWwgZm9yIHNhaWxpbmcgV2VzdCAmIFNvdXRoIGZyb20gQ2hpbmEgdG93YXJkIEluZGlhIGFuZCBFYXN0IEFmcmljYS4nLFxuICAgIH07XG4gIH1cbiAgLy8gTWF5ICg1KSwgSnVuICg2KSwgSnVsICg3KSwgQXVnICg4KSwgU2VwICg5KTogU291dGh3ZXN0IE1vbnNvb24gLT4gYmxvd3MgTm9ydGhlYXN0ICgrWCwgLVkpXG4gIGlmIChtb250aCA+PSA1ICYmIG1vbnRoIDw9IDkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgdHlwZTogJ1NXX01PTlNPT04nLFxuICAgICAgbGFiZWw6ICdTb3V0aHdlc3QgTW9uc29vbicsXG4gICAgICBzaG9ydExhYmVsOiAnU1cgTW9uc29vbiAoQmxvd3MgTkUpJyxcbiAgICAgIHZ4OiAwLjgyLFxuICAgICAgdnk6IC0wLjU3LFxuICAgICAgYXJyb3dEZWc6IC0zNSxcbiAgICAgIGFkdmljZTogJ0lkZWFsIGZvciBzYWlsaW5nIEVhc3QgJiBOb3J0aCBmcm9tIEVhc3QgQWZyaWNhICYgSW5kaWEgYmFjayB0byBOYW5qaW5nIScsXG4gICAgfTtcbiAgfVxuICAvLyBBcHIgKDQpICYgT2N0ICgxMCk6IFRyYW5zaXRpb24gLyBEb2xkcnVtc1xuICByZXR1cm4ge1xuICAgIHR5cGU6ICdUUkFOU0lUSU9OJyxcbiAgICBsYWJlbDogJ01vbnNvb24gU2hpZnQgKENhbG0pJyxcbiAgICBzaG9ydExhYmVsOiAnV2luZCBTaGlmdCAoVmFyaWFibGUpJyxcbiAgICB2eDogMCxcbiAgICB2eTogMCxcbiAgICBhcnJvd0RlZzogMCxcbiAgICBhZHZpY2U6ICdXaW5kcyBhcmUgcmV2ZXJzaW5nLiBXYXRjaCBvdXQgZm9yIGNhbG0gZG9sZHJ1bXMgYW5kIHNoaWZ0aW5nIHNxdWFsbHMuJyxcbiAgfTtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHN0YXRlOiBGbGVldFN0YXRlO1xuICBwcml2YXRlIGRheUFjY3VtdWxhdG9yID0gMDtcbiAgcHJpdmF0ZSBzZWNvbmRzUGVyVm95YWdlRGF5ID0gMC4yMjsgLy8gQ3Jpc3AsIGxpdmVseSBzYWlsaW5nIHBhY2VcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBybmdTZWVkID0gMTQwNTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgbmV4dFJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBzbyBwbGF5dGVzdHMgJiByZXBsYXlzIGJlaGF2ZSBjbGVhbmx5XG4gICAgdGhpcy5ybmdTZWVkID0gKHRoaXMucm5nU2VlZCAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTZWVkIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGVJbml0aWFsU3RhdGUoc2NyZWVuOiBGbGVldFN0YXRlWydzY3JlZW4nXSA9ICdwbGF5aW5nJyk6IEZsZWV0U3RhdGUge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW4sXG4gICAgICB5ZWFyOiAxLFxuICAgICAgbW9udGg6IDExLCAvLyBOb3ZlbWJlcjogcGVhayBOb3J0aGVhc3QgTW9uc29vbiFcbiAgICAgIGRheTogMSxcbiAgICAgIHRvdGFsRGF5czogMCxcbiAgICAgIGN1cnJlbnRQb3J0SWQ6ICduYW5qaW5nJyxcbiAgICAgIHNlbGVjdGVkUG9ydElkOiAnZnV6aG91JyxcbiAgICAgIHdhdGVyOiAxMDAsXG4gICAgICBtYXhXYXRlcjogMTAwLFxuICAgICAgdGFua2VyTGV2ZWw6IDEsXG4gICAgICByYXRpb25zOiAzMCxcbiAgICAgIG1heFJhdGlvbnM6IDQ1LFxuICAgICAgbW9yYWxlOiA5NSxcbiAgICAgIHBvcmNlbGFpbjogNDIsXG4gICAgICBzaWxrOiAzNixcbiAgICAgIHNwaWNlczogNixcbiAgICAgIHRyaWJ1dGVTZWFsczogW10sXG4gICAgICB2aXNpdGVkUG9ydHM6IFsnbmFuamluZyddLFxuICAgICAgcmVhY2hlZEVhc3RBZnJpY2E6IGZhbHNlLFxuICAgICAgYWN0aXZlU2Nob2xhcjogJ25hdmlnYXRvcicsXG4gICAgICBzY29yZTogMCxcbiAgICAgIHR1dG9yaWFsU3RlcDogMCxcbiAgICAgIHNlZW5Db25jZXB0czogW10sXG4gICAgICBwZW5kaW5nQ29uY2VwdDogbnVsbCxcbiAgICAgIGFjdGl2ZVZveWFnZTogbnVsbCxcbiAgICAgIGFjdGl2ZUV2ZW50OiBudWxsLFxuICAgICAgbGFzdFRvYXN0OiAnJyxcbiAgICAgIGdhbWVPdmVyUmVhc29uOiAnJyxcbiAgICAgIG11dGVkOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3RXhwZWRpdGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuc3RhdGUubXV0ZWQ7XG4gICAgdGhpcy5ybmdTZWVkID0gMTQwNTtcbiAgICB0aGlzLmRheUFjY3VtdWxhdG9yID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIHRoaXMuc3RhdGUubXV0ZWQgPSBtdXRlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3Njcm9sbCcpO1xuICB9XG5cbiAgcHVibGljIHBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXN1bWUoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUubXV0ZWQgPSBtdXRlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPCA0KSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCArPSAxO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc2Nyb2xsJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSA0O1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNvbmNlcHQoaWQ6IENvbmNlcHRJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNlZW5Db25jZXB0cy5pbmNsdWRlcyhpZCkpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5wZW5kaW5nQ29uY2VwdCkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzLnB1c2goaWQpO1xuICAgIHRoaXMuc3RhdGUucGVuZGluZ0NvbmNlcHQgPSBDT05DRVBUX01PREFMU1tpZF07XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2Nyb2xsJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNtaXNzQ29uY2VwdCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUucGVuZGluZ0NvbmNlcHQpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBlbmRpbmdDb25jZXB0ID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFBvcnQocG9ydElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIVBPUlRfTUFQW3BvcnRJZF0pIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUG9ydElkID0gcG9ydElkO1xuICAgIGlmICh0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9PT0gMSAmJiBwb3J0SWQgIT09IHRoaXMuc3RhdGUuY3VycmVudFBvcnRJZCkge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSAyO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzY3JvbGwnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNldFNjaG9sYXIoc2Nob2xhcklkOiBTY2hvbGFySWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVTY2hvbGFyID09PSBzY2hvbGFySWQpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPSBzY2hvbGFySWQ7XG4gICAgY29uc3Qgc2Nob2xhciA9IFNDSE9MQVJTLmZpbmQoKHMpID0+IHMuaWQgPT09IHNjaG9sYXJJZCk7XG4gICAgdGhpcy5zZXRUb2FzdChgQXNzaWduZWQgJHtzY2hvbGFyPy5uYW1lID8/IHNjaG9sYXJJZH0gYXMgTGVhZCBTY2hvbGFyLmApO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NlYWwnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGNvbXB1dGVWb3lhZ2VQbGFuKHRvUG9ydElkOiBzdHJpbmcpOiBWb3lhZ2VQbGFuIHwgbnVsbCB7XG4gICAgY29uc3QgZnJvbVBvcnQgPSBQT1JUX01BUFt0aGlzLnN0YXRlLmN1cnJlbnRQb3J0SWRdO1xuICAgIGNvbnN0IHRvUG9ydCA9IFBPUlRfTUFQW3RvUG9ydElkXTtcbiAgICBpZiAoIWZyb21Qb3J0IHx8ICF0b1BvcnQgfHwgZnJvbVBvcnQuaWQgPT09IHRvUG9ydC5pZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgbGFuZSA9IGZpbmRTZWFMYW5lKGZyb21Qb3J0LmlkLCB0b1BvcnQuaWQpO1xuICAgIGlmICghbGFuZSkgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBkeCA9IHRvUG9ydC54IC0gZnJvbVBvcnQueDtcbiAgICBjb25zdCBkeSA9IHRvUG9ydC55IC0gZnJvbVBvcnQueTtcbiAgICBjb25zdCBkaXN0UHggPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgY29uc3QgZGlzdGFuY2VObSA9IE1hdGgucm91bmQoZGlzdFB4ICogMy4xKTtcblxuICAgIGNvbnN0IG1vbnNvb24gPSBnZXRNb25zb29uSW5mbyh0aGlzLnN0YXRlLm1vbnRoKTtcbiAgICBsZXQgYWxpZ25tZW50OiBXaW5kQWxpZ25tZW50ID0gJ2NhbG0nO1xuICAgIGxldCBzcGVlZE11bHQgPSAxLjA7XG4gICAgbGV0IHdhdGVyTXVsdCA9IDEuMDtcbiAgICBsZXQgc3Rvcm1CYXNlID0gMC4xNDtcblxuICAgIGlmIChtb25zb29uLnR5cGUgPT09ICdUUkFOU0lUSU9OJykge1xuICAgICAgYWxpZ25tZW50ID0gJ2NhbG0nO1xuICAgICAgc3BlZWRNdWx0ID0gMC45MjtcbiAgICAgIHdhdGVyTXVsdCA9IDEuMTtcbiAgICAgIHN0b3JtQmFzZSA9IDAuMjI7IC8vIERvbGRydW1zIG9yIHNoaWZ0aW5nIHNxdWFsbHNcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5tYXgoMSwgZGlzdFB4KTtcbiAgICAgIGNvbnN0IGRvdCA9IChkeCAvIGxlbikgKiBtb25zb29uLnZ4ICsgKGR5IC8gbGVuKSAqIG1vbnNvb24udnk7XG4gICAgICBpZiAoZG90ID4gMC4zKSB7XG4gICAgICAgIGFsaWdubWVudCA9ICd0YWlsd2luZCc7XG4gICAgICAgIHNwZWVkTXVsdCA9IDEuMzU7XG4gICAgICAgIHdhdGVyTXVsdCA9IDAuODI7XG4gICAgICAgIHN0b3JtQmFzZSA9IDAuMDk7XG4gICAgICB9IGVsc2UgaWYgKGRvdCA8IC0wLjMpIHtcbiAgICAgICAgYWxpZ25tZW50ID0gJ2hlYWR3aW5kJztcbiAgICAgICAgc3BlZWRNdWx0ID0gMC42NTtcbiAgICAgICAgd2F0ZXJNdWx0ID0gMS40MjtcbiAgICAgICAgc3Rvcm1CYXNlID0gMC4zMDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFsaWdubWVudCA9ICdjcm9zc3dpbmQnO1xuICAgICAgICBzcGVlZE11bHQgPSAxLjA7XG4gICAgICAgIHdhdGVyTXVsdCA9IDEuMDtcbiAgICAgICAgc3Rvcm1CYXNlID0gMC4xNjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTY2hvbGFyIHBlcmtzXG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlU2Nob2xhciA9PT0gJ25hdmlnYXRvcicgJiYgYWxpZ25tZW50ID09PSAnaGVhZHdpbmQnKSB7XG4gICAgICBzcGVlZE11bHQgPSAwLjgyO1xuICAgICAgd2F0ZXJNdWx0ICo9IDAuNzg7XG4gICAgICBzdG9ybUJhc2UgKj0gMC43MjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlU2Nob2xhciA9PT0gJ2JvdGFuaXN0Jykge1xuICAgICAgd2F0ZXJNdWx0ICo9IDAuODA7XG4gICAgfVxuXG4gICAgY29uc3QgYmFzZURheXMgPSBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKGRpc3RQeCAvIDI2KSk7XG4gICAgY29uc3QgZXN0aW1hdGVkRGF5cyA9IE1hdGgubWF4KDMsIE1hdGgucm91bmQoYmFzZURheXMgLyBzcGVlZE11bHQpKTtcbiAgICBjb25zdCB3YXRlclBlckRheSA9IDIuMCAqIHdhdGVyTXVsdDtcbiAgICBjb25zdCB3YXRlckNvc3QgPSBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKGVzdGltYXRlZERheXMgKiB3YXRlclBlckRheSkpO1xuICAgIGNvbnN0IGJvYXJkZXJDaGFuY2UgPSBsYW5lLnBpcmFjeVJpc2sgPz8gMC4wODtcblxuICAgIHJldHVybiB7XG4gICAgICBmcm9tSWQ6IGZyb21Qb3J0LmlkLFxuICAgICAgdG9JZDogdG9Qb3J0LmlkLFxuICAgICAgZGlzdGFuY2VObSxcbiAgICAgIGVzdGltYXRlZERheXMsXG4gICAgICB3YXRlckNvc3QsXG4gICAgICBhbGlnbm1lbnQsXG4gICAgICBzdG9ybUNoYW5jZTogTWF0aC5taW4oMC40NSwgc3Rvcm1CYXNlKSxcbiAgICAgIGJvYXJkZXJDaGFuY2UsXG4gICAgICBjYW5BZmZvcmRXYXRlcjogdGhpcy5zdGF0ZS53YXRlciA+PSB3YXRlckNvc3QsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydFZveWFnZSh0b1BvcnRJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBwbGFuID0gdGhpcy5jb21wdXRlVm95YWdlUGxhbih0b1BvcnRJZCk7XG4gICAgaWYgKCFwbGFuKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCB2b3lhZ2U6IEFjdGl2ZVZveWFnZSA9IHtcbiAgICAgIGZyb21JZDogcGxhbi5mcm9tSWQsXG4gICAgICB0b0lkOiBwbGFuLnRvSWQsXG4gICAgICB0b3RhbERheXM6IHBsYW4uZXN0aW1hdGVkRGF5cyxcbiAgICAgIGVsYXBzZWREYXlzOiAwLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICB3YXRlclBlckRheTogcGxhbi53YXRlckNvc3QgLyBwbGFuLmVzdGltYXRlZERheXMsXG4gICAgICBhbGlnbm1lbnQ6IHBsYW4uYWxpZ25tZW50LFxuICAgICAgc3Rvcm1DaGFuY2U6IHBsYW4uc3Rvcm1DaGFuY2UsXG4gICAgICBib2FyZGVyQ2hhbmNlOiBwbGFuLmJvYXJkZXJDaGFuY2UsXG4gICAgICBldmVudFRyaWdnZXJlZDogZmFsc2UsXG4gICAgICBwYXVzZWRGb3JFdmVudDogZmFsc2UsXG4gICAgICBkaXZlcnRpbmdCYWNrOiBmYWxzZSxcbiAgICB9O1xuXG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UgPSB2b3lhZ2U7XG4gICAgdGhpcy5kYXlBY2N1bXVsYXRvciA9IDA7XG4gICAgaWYgKHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID09PSAyKSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB0aGlzLmVtaXQoJ3ZveWFnZVN0YXJ0ZWQnLCB2b3lhZ2UpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkIHx8IHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5wZW5kaW5nQ29uY2VwdCB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgY29uc3QgdiA9IHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlO1xuICAgIGlmICghdiB8fCB2LnBhdXNlZEZvckV2ZW50KSByZXR1cm47XG5cbiAgICB0aGlzLmRheUFjY3VtdWxhdG9yICs9IGR0U2Vjb25kcztcbiAgICB3aGlsZSAodGhpcy5kYXlBY2N1bXVsYXRvciA+PSB0aGlzLnNlY29uZHNQZXJWb3lhZ2VEYXkpIHtcbiAgICAgIHRoaXMuZGF5QWNjdW11bGF0b3IgLT0gdGhpcy5zZWNvbmRzUGVyVm95YWdlRGF5O1xuICAgICAgdGhpcy50aWNrT25lVm95YWdlRGF5KCk7XG4gICAgICBpZiAoIXRoaXMuc3RhdGUuYWN0aXZlVm95YWdlIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgfHwgdGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTbW9vdGggc3ViLWRheSBpbnRlcnBvbGF0aW9uIGZvciB2aXN1YWwgc2hpcCBtb3Rpb25cbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UpIHtcbiAgICAgIGNvbnN0IHN1YiA9IE1hdGgubWluKDEsIHRoaXMuZGF5QWNjdW11bGF0b3IgLyB0aGlzLnNlY29uZHNQZXJWb3lhZ2VEYXkpO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UucHJvZ3Jlc3MgPSBNYXRoLm1pbihcbiAgICAgICAgMSxcbiAgICAgICAgKHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlLmVsYXBzZWREYXlzICsgc3ViKSAvIE1hdGgubWF4KDEsIHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlLnRvdGFsRGF5cyksXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0KCd2b3lhZ2VUaWNrJywgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdGlja09uZVZveWFnZURheSgpOiB2b2lkIHtcbiAgICBjb25zdCB2ID0gdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2U7XG4gICAgaWYgKCF2KSByZXR1cm47XG5cbiAgICB2LmVsYXBzZWREYXlzICs9IDE7XG4gICAgdGhpcy5hZHZhbmNlQ2FsZW5kYXIoMSk7XG5cbiAgICAvLyBDb25zdW1lIGRhaWx5IGZyZXNod2F0ZXJcbiAgICB0aGlzLnN0YXRlLndhdGVyID0gTWF0aC5tYXgoMCwgTnVtYmVyKCh0aGlzLnN0YXRlLndhdGVyIC0gdi53YXRlclBlckRheSkudG9GaXhlZCgxKSkpO1xuICAgIGlmICh0aGlzLnN0YXRlLndhdGVyIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKCdZb3VyIEZyZXNod2F0ZXIgVGFua2VycyByYW4gY29tcGxldGVseSBkcnkgYXQgc2VhLiBBbHdheXMgc3luYyB3YXRlciByZXN1cHBseSBzdG9wcyBhbmQgc2FpbCB3aXRoIHRoZSBtb25zb29uIHRhaWx3aW5kIScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIE1pZC12b3lhZ2UgZXZlbnQgcm9sbCAoc2tpcCBvbiB2ZXJ5IGZpcnN0IHR1dG9yaWFsIHZveWFnZSBmcm9tIE5hbmppbmcgdG8gRnV6aG91L1RhaWNhbmcpXG4gICAgY29uc3QgaXNGaXJzdEhvcCA9IHRoaXMuc3RhdGUudmlzaXRlZFBvcnRzLmxlbmd0aCA8PSAxO1xuICAgIGlmICghdi5ldmVudFRyaWdnZXJlZCAmJiAhaXNGaXJzdEhvcCAmJiB2LmVsYXBzZWREYXlzID49IE1hdGguZmxvb3Iodi50b3RhbERheXMgKiAwLjQ1KSkge1xuICAgICAgY29uc3Qgcm9sbCA9IHRoaXMubmV4dFJhbmQoKTtcbiAgICAgIGlmIChyb2xsIDwgdi5zdG9ybUNoYW5jZSkge1xuICAgICAgICB2LmV2ZW50VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgdi5wYXVzZWRGb3JFdmVudCA9IHRydWU7XG4gICAgICAgIHRoaXMuc3Bhd25XZWF0aGVyRXZlbnQodik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH0gZWxzZSBpZiAocm9sbCA8IHYuc3Rvcm1DaGFuY2UgKyB2LmJvYXJkZXJDaGFuY2UpIHtcbiAgICAgICAgdi5ldmVudFRyaWdnZXJlZCA9IHRydWU7XG4gICAgICAgIHYucGF1c2VkRm9yRXZlbnQgPSB0cnVlO1xuICAgICAgICB0aGlzLnNwYXduQm9hcmRlckV2ZW50KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodi5lbGFwc2VkRGF5cyA+PSB2LnRvdGFsRGF5cykge1xuICAgICAgdGhpcy5jb21wbGV0ZVZveWFnZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZUNhbGVuZGFyKGRheXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHByZXZNb25zb29uID0gZ2V0TW9uc29vbkluZm8odGhpcy5zdGF0ZS5tb250aCkudHlwZTtcbiAgICB0aGlzLnN0YXRlLnRvdGFsRGF5cyArPSBkYXlzO1xuICAgIHRoaXMuc3RhdGUuZGF5ICs9IGRheXM7XG4gICAgd2hpbGUgKHRoaXMuc3RhdGUuZGF5ID4gMzApIHtcbiAgICAgIHRoaXMuc3RhdGUuZGF5IC09IDMwO1xuICAgICAgdGhpcy5zdGF0ZS5tb250aCArPSAxO1xuICAgICAgaWYgKHRoaXMuc3RhdGUubW9udGggPiAxMikge1xuICAgICAgICB0aGlzLnN0YXRlLm1vbnRoID0gMTtcbiAgICAgICAgdGhpcy5zdGF0ZS55ZWFyICs9IDE7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IG5leHRNb25zb29uID0gZ2V0TW9uc29vbkluZm8odGhpcy5zdGF0ZS5tb250aCkudHlwZTtcbiAgICBpZiAocHJldk1vbnNvb24gIT09IG5leHRNb25zb29uICYmIHRoaXMuc3RhdGUudG90YWxEYXlzID4gMjUpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ21vbnNvb25fc2hpZnQnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduV2VhdGhlckV2ZW50KHY6IEFjdGl2ZVZveWFnZSk6IHZvaWQge1xuICAgIGNvbnN0IG1vbnNvb24gPSBnZXRNb25zb29uSW5mbyh0aGlzLnN0YXRlLm1vbnRoKTtcbiAgICBjb25zdCBpc0RvbGRydW1zID0gbW9uc29vbi50eXBlID09PSAnVFJBTlNJVElPTic7XG4gICAgY29uc3QgcmF0aW9uc05lZWRlZCA9IHRoaXMuc3RhdGUuYWN0aXZlU2Nob2xhciA9PT0gJ25hdmlnYXRvcicgPyA0IDogNjtcbiAgICBjb25zdCBjYW5TcGVuZFJhdGlvbnMgPSB0aGlzLnN0YXRlLnJhdGlvbnMgPj0gcmF0aW9uc05lZWRlZDtcblxuICAgIHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPSB7XG4gICAgICB0eXBlOiAnd2VhdGhlcicsXG4gICAgICB0aXRsZTogaXNEb2xkcnVtcyA/ICdEb2xkcnVtcyBEZWFkIENhbG0hJyA6ICdNb25zb29uIFNxdWFsbCBBaGVhZCEnLFxuICAgICAgZGVzY3JpcHRpb246IGlzRG9sZHJ1bXNcbiAgICAgICAgPyAnVGhlIG9jZWFuIHR1cm5zIHRvIGdsYXNzIGFzIHRoZSBzaGlmdGluZyB3aW5kcyBkaWUgb3V0IGNvbXBsZXRlbHkuIFNhaWxzIGhhbmcgbGltcCB1bmRlciB0aGUgaG90IHN1bi4nXG4gICAgICAgIDogJ0RhcmsgdGh1bmRlcmhlYWRzIHJhY2UgYWNyb3NzIHRoZSBob3Jpem9uIHdpdGggbGFzaGluZyByYWluIGFuZCBzdGVlcCBzd2VsbHMgdGhyZWF0ZW5pbmcgdGhlIFRyZWFzdXJlIFNoaXBzLicsXG4gICAgICBzY2hvbGFyVGlwOlxuICAgICAgICB0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICduYXZpZ2F0b3InXG4gICAgICAgICAgPyAnTWFzdGVyIExpbiBjaGFydHMgYSBzYWZlciB3aW5kIGVkZ2UsIHJlZHVjaW5nIEVtZXJnZW5jeSBSYXRpb25zIG5lZWRlZCB0byA0ISdcbiAgICAgICAgICA6ICdUaXA6IEFzc2lnbmluZyBNYXN0ZXIgTGluIChOYXZpZ2F0b3IpIGxvd2VycyBzdG9ybSByYXRpb25zIGFuZCBzcGVlZHMgdXAgaGVhZHdpbmQgY3Jvc3NpbmdzLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3B1c2hfdGhyb3VnaCcsXG4gICAgICAgICAgbGFiZWw6IGBTcGVuZCAke3JhdGlvbnNOZWVkZWR9IEVtZXJnZW5jeSBSYXRpb25zICYgUHVzaCBUaHJvdWdoYCxcbiAgICAgICAgICBkZXRhaWw6IGNhblNwZW5kUmF0aW9uc1xuICAgICAgICAgICAgPyBgS2VlcCB5b3VyIGhlYWRpbmcgdG8gJHtQT1JUX01BUFt2LnRvSWRdLm5hbWV9IHNhZmVseSAoKzUgTW9yYWxlKS5gXG4gICAgICAgICAgICA6IGBOb3QgZW5vdWdoIHJhdGlvbnMhIChOZWVkICR7cmF0aW9uc05lZWRlZH0sIGhhdmUgJHt0aGlzLnN0YXRlLnJhdGlvbnN9KWAsXG4gICAgICAgICAgZGlzYWJsZWQ6ICFjYW5TcGVuZFJhdGlvbnMsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3NhZmVfaGFyYm9yJyxcbiAgICAgICAgICBsYWJlbDogYEFsdGVyIENvdXJzZSB0byBTYWZlIEhhcmJvciAoJHtQT1JUX01BUFt2LmZyb21JZF0ubmFtZX0pYCxcbiAgICAgICAgICBkZXRhaWw6ICdSZXR1cm4gc2FmZWx5IHRvIHlvdXIgZGVwYXJ0dXJlIHBvcnQgKCs0IGRheXMsIC01IE1vcmFsZSwgc2F2ZXMgcmF0aW9ucykuJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnd2VhdGhlcl9pdCcsXG4gICAgICAgICAgbGFiZWw6ICdCcmFjZSB0aGUgSHVsbCBXaXRob3V0IFJhdGlvbnMnLFxuICAgICAgICAgIGRldGFpbDogJ1ByZXNzIG9uIHVuZGVyIHJlZHVjZWQgc2FpbHMgKC0xNCBNb3JhbGUsIC04IGV4dHJhIEZyZXNod2F0ZXIpLicsXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH07XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3ZWF0aGVyJyk7XG4gICAgaWYgKCF0aGlzLnN0YXRlLnNlZW5Db25jZXB0cy5pbmNsdWRlcygnd2VhdGhlcl9ldmVudCcpKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlZW5Db25jZXB0cy5wdXNoKCd3ZWF0aGVyX2V2ZW50Jyk7XG4gICAgICB0aGlzLnN0YXRlLnBlbmRpbmdDb25jZXB0ID0gQ09OQ0VQVF9NT0RBTFMud2VhdGhlcl9ldmVudDtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Cb2FyZGVyRXZlbnQoKTogdm9pZCB7XG4gICAgY29uc3QgZGlwbG9tYXRBY3RpdmUgPSB0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICdkaXBsb21hdCc7XG4gICAgY29uc3QgbmF2QWN0aXZlID0gdGhpcy5zdGF0ZS5hY3RpdmVTY2hvbGFyID09PSAnbmF2aWdhdG9yJztcbiAgICBjb25zdCBnaWZ0Q29zdCA9IGRpcGxvbWF0QWN0aXZlID8gMiA6IDQ7XG4gICAgY29uc3QgY2FuR2lmdFBvcmNlbGFpbiA9IHRoaXMuc3RhdGUucG9yY2VsYWluID49IGdpZnRDb3N0O1xuICAgIGNvbnN0IGNhbkdpZnRTaWxrID0gdGhpcy5zdGF0ZS5zaWxrID49IGdpZnRDb3N0O1xuXG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9IHtcbiAgICAgIHR5cGU6ICdib2FyZGVycycsXG4gICAgICB0aXRsZTogJ0hvc3RpbGUgUmFpZGVycyBTaWdodGVkIScsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ0Zhc3QgYXJtZWQgdmVzc2VscyBlbWVyZ2UgZnJvbSBhIGNvYXN0YWwgY292ZSwgZGVtYW5kaW5nIHBhc3NhZ2UgZmVlcyBhbG9uZyB0aGlzIG5hcnJvdyBzaGlwcGluZyBsYW5lLicsXG4gICAgICBzY2hvbGFyVGlwOiBkaXBsb21hdEFjdGl2ZVxuICAgICAgICA/ICdFbnZveSBDaGVuIHNwZWFrcyB0aGVpciBkaWFsZWN0XHUyMDE0Y3V0dGluZyBEaXBsb21hdGljIFBhcmxleSBnaWZ0IGNvc3QgaW4gaGFsZiEnXG4gICAgICAgIDogbmF2QWN0aXZlXG4gICAgICAgICAgPyAnTWFzdGVyIExpbiBzcG90cyBhIGhpZGRlbiB3aW5kIGNoYW5uZWwgZm9yIGNsZWFuIFRhY3RpY2FsIEV2YXNpb24hJ1xuICAgICAgICAgIDogJ1RpcDogRW52b3kgQ2hlbiBoYWx2ZXMgUGFybGV5IGNvc3RzOyBNYXN0ZXIgTGluIGVuYWJsZXMgY2xlYW4gRXZhc2lvbi4nLFxuICAgICAgY2hvaWNlczogW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdwYXJsZXlfcG9yY2VsYWluJyxcbiAgICAgICAgICBsYWJlbDogYERpcGxvbWF0aWMgUGFybGV5OiBHaWZ0ICR7Z2lmdENvc3R9IFBvcmNlbGFpbmAsXG4gICAgICAgICAgZGV0YWlsOiBjYW5HaWZ0UG9yY2VsYWluXG4gICAgICAgICAgICA/ICdTZWN1cmUgcGVhY2VmdWwgcGFzc2FnZSBhbmQgcmVnaW9uYWwgcmVzcGVjdCAoKzggTW9yYWxlLCArMzUgU2NvcmUpLidcbiAgICAgICAgICAgIDogYE5lZWQgJHtnaWZ0Q29zdH0gUG9yY2VsYWluIChoYXZlICR7dGhpcy5zdGF0ZS5wb3JjZWxhaW59KS5gLFxuICAgICAgICAgIGRpc2FibGVkOiAhY2FuR2lmdFBvcmNlbGFpbixcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAncGFybGV5X3NpbGsnLFxuICAgICAgICAgIGxhYmVsOiBgRGlwbG9tYXRpYyBQYXJsZXk6IEdpZnQgJHtnaWZ0Q29zdH0gU2lsa2AsXG4gICAgICAgICAgZGV0YWlsOiBjYW5HaWZ0U2lsa1xuICAgICAgICAgICAgPyAnUHJlc2VudCB3b3ZlbiBzaWxrIGJhbm5lcnMgZm9yIHNhZmUgZXNjb3J0ICgrOCBNb3JhbGUsICszNSBTY29yZSkuJ1xuICAgICAgICAgICAgOiBgTmVlZCAke2dpZnRDb3N0fSBTaWxrIChoYXZlICR7dGhpcy5zdGF0ZS5zaWxrfSkuYCxcbiAgICAgICAgICBkaXNhYmxlZDogIWNhbkdpZnRTaWxrLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdldmFkZScsXG4gICAgICAgICAgbGFiZWw6IG5hdkFjdGl2ZSA/ICdNYXN0ZXIgTGluIFRhY3RpY2FsIEV2YXNpb24nIDogJ091dHJ1biBUaHJvdWdoIE9wZW4gU3dlbGwnLFxuICAgICAgICAgIGRldGFpbDogbmF2QWN0aXZlXG4gICAgICAgICAgICA/ICdTbGlwIHBhc3QgY2xlYW5seSB3aXRoIHplcm8gZGFtYWdlICgrMiBkYXlzLCArNCBNb3JhbGUpISdcbiAgICAgICAgICAgIDogJ0hhcmQgc2FpbCBtYW5ldXZlciAoLTEyIE1vcmFsZSwgLTQgUmF0aW9ucykuJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmxleScpO1xuICAgIGlmICghdGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoJ2RpcGxvbWF0aWNfcGFybGV5JykpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzLnB1c2goJ2RpcGxvbWF0aWNfcGFybGV5Jyk7XG4gICAgICB0aGlzLnN0YXRlLnBlbmRpbmdDb25jZXB0ID0gQ09OQ0VQVF9NT0RBTFMuZGlwbG9tYXRpY19wYXJsZXk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBldiA9IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQ7XG4gICAgY29uc3QgdiA9IHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlO1xuICAgIGlmICghZXYgfHwgIXYpIHJldHVybjtcblxuICAgIGlmIChldi50eXBlID09PSAnd2VhdGhlcicpIHtcbiAgICAgIGNvbnN0IHJhdGlvbnNOZWVkZWQgPSB0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICduYXZpZ2F0b3InID8gNCA6IDY7XG4gICAgICBpZiAoY2hvaWNlSWQgPT09ICdwdXNoX3Rocm91Z2gnICYmIHRoaXMuc3RhdGUucmF0aW9ucyA+PSByYXRpb25zTmVlZGVkKSB7XG4gICAgICAgIHRoaXMuc3RhdGUucmF0aW9ucyAtPSByYXRpb25zTmVlZGVkO1xuICAgICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA1KTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAyNTtcbiAgICAgICAgdGhpcy5zZXRUb2FzdCgnQ3JldyByYWxsaWVkIHdpdGggRW1lcmdlbmN5IFJhdGlvbnMgYW5kIHNhaWxlZCBjbGVhbmx5IHRocm91Z2ghJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICAgIH0gZWxzZSBpZiAoY2hvaWNlSWQgPT09ICdzYWZlX2hhcmJvcicpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLm1vcmFsZSAtIDUpO1xuICAgICAgICB0aGlzLmFkdmFuY2VDYWxlbmRhcig0KTtcbiAgICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UgPSBudWxsO1xuICAgICAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICAgICAgdGhpcy5zZXRUb2FzdChgRGl2ZXJ0ZWQgc2FmZWx5IGJhY2sgdG8gJHtQT1JUX01BUFt2LmZyb21JZF0ubmFtZX0uYCk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLm1vcmFsZSAtIDE0KTtcbiAgICAgICAgdGhpcy5zdGF0ZS53YXRlciA9IE1hdGgubWF4KDAsIE51bWJlcigodGhpcy5zdGF0ZS53YXRlciAtIDgpLnRvRml4ZWQoMSkpKTtcbiAgICAgICAgdGhpcy5zZXRUb2FzdCgnV2VhdGhlcmVkIHRoZSBzdG9ybSB3aXRoIGJhdHRlcmVkIHJpZ2dpbmcgKC0xNCBNb3JhbGUsIC04IFdhdGVyKS4nKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdib2FyZGVycycpIHtcbiAgICAgIGNvbnN0IGdpZnRDb3N0ID0gdGhpcy5zdGF0ZS5hY3RpdmVTY2hvbGFyID09PSAnZGlwbG9tYXQnID8gMiA6IDQ7XG4gICAgICBpZiAoY2hvaWNlSWQgPT09ICdwYXJsZXlfcG9yY2VsYWluJyAmJiB0aGlzLnN0YXRlLnBvcmNlbGFpbiA+PSBnaWZ0Q29zdCkge1xuICAgICAgICB0aGlzLnN0YXRlLnBvcmNlbGFpbiAtPSBnaWZ0Q29zdDtcbiAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgOCk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMzU7XG4gICAgICAgIHRoaXMuc2V0VG9hc3QoJ0RpcGxvbWF0aWMgUGFybGV5IHN1Y2NlZWRlZCEgUmFpZGVycyBzYWx1dGVkIGFuZCBjbGVhcmVkIHRoZSBsYW5lLicpO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd0cmFkZScpO1xuICAgICAgfSBlbHNlIGlmIChjaG9pY2VJZCA9PT0gJ3BhcmxleV9zaWxrJyAmJiB0aGlzLnN0YXRlLnNpbGsgPj0gZ2lmdENvc3QpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5zaWxrIC09IGdpZnRDb3N0O1xuICAgICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA4KTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAzNTtcbiAgICAgICAgdGhpcy5zZXRUb2FzdCgnU2lsayBwYXJsZXkgd29uIHNhZmUgcGFzc2FnZSBhY3Jvc3MgdGhlIHN0cmFpdCEnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndHJhZGUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICduYXZpZ2F0b3InKSB7XG4gICAgICAgICAgdGhpcy5hZHZhbmNlQ2FsZW5kYXIoMik7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgNCk7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAyMDtcbiAgICAgICAgICB0aGlzLnNldFRvYXN0KCdNYXN0ZXIgTGluIG91dG1hbmV1dmVyZWQgdGhlIHJhaWRlcnMgdXNpbmcgYSBjb2FzdGFsIGN1cnJlbnQhJyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5tb3JhbGUgLSAxMik7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5yYXRpb25zID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5yYXRpb25zIC0gNCk7XG4gICAgICAgICAgdGhpcy5zZXRUb2FzdCgnRXNjYXBlZCB0aGUgcmFpZGVycyBhZnRlciBhIHRlbnNlIGNoYXNlICgtMTIgTW9yYWxlLCAtNCBSYXRpb25zKS4nKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHYucGF1c2VkRm9yRXZlbnQgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLnN0YXRlLndhdGVyIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKCdGcmVzaHdhdGVyIHJlc2VydmVzIGRlcGxldGVkIGR1cmluZyB0aGUgY3Jpc2lzIGF0IHNlYS4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUubW9yYWxlIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKCdGbGVldCBNb3JhbGUgY29sbGFwc2VkIGFmdGVyIHJlcGVhdGVkIGhhcmRzaGlwcyB3aXRob3V0IHJhdGlvbnMgb3Igc2FmZSBoYXJib3IuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlVm95YWdlKCk6IHZvaWQge1xuICAgIGNvbnN0IHYgPSB0aGlzLnN0YXRlLmFjdGl2ZVZveWFnZTtcbiAgICBpZiAoIXYpIHJldHVybjtcbiAgICBjb25zdCBkZXN0ID0gUE9SVF9NQVBbdi50b0lkXTtcbiAgICB0aGlzLnN0YXRlLmN1cnJlbnRQb3J0SWQgPSBkZXN0LmlkO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRQb3J0SWQgPSBkZXN0LmlkO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlID0gbnVsbDtcblxuICAgIGlmICghdGhpcy5zdGF0ZS52aXNpdGVkUG9ydHMuaW5jbHVkZXMoZGVzdC5pZCkpIHtcbiAgICAgIHRoaXMuc3RhdGUudmlzaXRlZFBvcnRzLnB1c2goZGVzdC5pZCk7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDMwO1xuICAgIH1cblxuICAgIGlmIChkZXN0LmlzRWFzdEFmcmljYUdvYWwgJiYgIXRoaXMuc3RhdGUucmVhY2hlZEVhc3RBZnJpY2EpIHtcbiAgICAgIHRoaXMuc3RhdGUucmVhY2hlZEVhc3RBZnJpY2EgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAyNTA7XG4gICAgICB0aGlzLnNldFRvYXN0KGBNaWxlc3RvbmUhIFJlYWNoZWQgRWFzdCBBZnJpY2EgYXQgJHtkZXN0Lm5hbWV9ISBOb3cgc2FpbCBob21lIHRvIE5hbmppbmcgd2l0aCB0aGUgU1cgTW9uc29vbi5gKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3ZpY3RvcnknKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZXRUb2FzdChgQXJyaXZlZCBhdCAke2Rlc3QubmFtZX0gKCR7ZGVzdC5yZWdpb25MYWJlbH0pLmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIH1cblxuICAgIC8vIEdlbnRsZSBtb3JhbGUgcmVjb3Zlcnkgb24gcmVhY2hpbmcgcG9ydFxuICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLm1vcmFsZSArIDQpO1xuXG4gICAgLy8gRWR1Y2F0aW9uYWwgcG9wLXVwIHRyaWdnZXJzIGF0IG5hdHVyYWwgZmlyc3QgbW9tZW50c1xuICAgIGlmIChkZXN0LndhdGVyID09PSAnc2NhcmNlJyAmJiAhdGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoJ2ZyZXNod2F0ZXJfdGFua2VycycpKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdmcmVzaHdhdGVyX3RhbmtlcnMnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUudmlzaXRlZFBvcnRzLmxlbmd0aCA9PT0gMyAmJiAhdGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoJ3NjaG9sYXJfYXNzaWdubWVudCcpKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdzY2hvbGFyX2Fzc2lnbm1lbnQnKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBWaWN0b3J5IENvbmRpdGlvbjogcmV0dXJuZWQgdG8gTmFuamluZyBhZnRlciByZWFjaGluZyBFYXN0IEFmcmljYSAmIGNvbGxlY3RpbmcgNSsgc2VhbHNcbiAgICBpZiAoXG4gICAgICBkZXN0LmlzSG9tZSAmJlxuICAgICAgdGhpcy5zdGF0ZS5yZWFjaGVkRWFzdEFmcmljYSAmJlxuICAgICAgdGhpcy5zdGF0ZS50cmlidXRlU2VhbHMubGVuZ3RoID49IFZJQ1RPUllfU0VBTFNfUkVRVUlSRURcbiAgICApIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA1MDAgKyB0aGlzLnN0YXRlLnNwaWNlcyAqIDUgKyBNYXRoLnJvdW5kKHRoaXMuc3RhdGUubW9yYWxlICogMik7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdwb3J0QXJyaXZlZCcsIGRlc3QpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVmaWxsRnJlc2h3YXRlcigpOiBib29sZWFuIHtcbiAgICBjb25zdCBwb3J0ID0gUE9SVF9NQVBbdGhpcy5zdGF0ZS5jdXJyZW50UG9ydElkXTtcbiAgICBpZiAoIXBvcnQgfHwgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS53YXRlciA+PSB0aGlzLnN0YXRlLm1heFdhdGVyKSB7XG4gICAgICB0aGlzLnNldFRvYXN0KCdGcmVzaHdhdGVyIFRhbmtlcnMgYXJlIGFscmVhZHkgZnVsbCEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAocG9ydC53YXRlciA9PT0gJ3NjYXJjZScpIHtcbiAgICAgIGNvbnN0IGNvc3QgPSBwb3J0LndhdGVyQ29zdFJhdGlvbnMgPz8gMztcbiAgICAgIGlmICh0aGlzLnN0YXRlLnJhdGlvbnMgPCBjb3N0KSB7XG4gICAgICAgIHRoaXMuc2V0VG9hc3QoYFdhdGVyIGlzIHNjYXJjZSBoZXJlISBOZWVkICR7Y29zdH0gUmF0aW9ucyB0byBiYXJ0ZXIgZm9yIGNpc3Rlcm4gd2F0ZXIuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUucmF0aW9ucyAtPSBjb3N0O1xuICAgICAgdGhpcy5zdGF0ZS53YXRlciA9IE1hdGgubWluKHRoaXMuc3RhdGUubWF4V2F0ZXIsIHRoaXMuc3RhdGUud2F0ZXIgKyBNYXRoLnJvdW5kKHRoaXMuc3RhdGUubWF4V2F0ZXIgKiAwLjY1KSk7XG4gICAgICB0aGlzLnNldFRvYXN0KGBCYXJ0ZXJlZCAke2Nvc3R9IFJhdGlvbnMgZm9yIGRlc2VydCBjaXN0ZXJuIHdhdGVyIGF0ICR7cG9ydC5uYW1lfS5gKTtcbiAgICB9IGVsc2UgaWYgKHBvcnQud2F0ZXIgPT09ICdtb2RlcmF0ZScpIHtcbiAgICAgIHRoaXMuc3RhdGUud2F0ZXIgPSBNYXRoLm1pbih0aGlzLnN0YXRlLm1heFdhdGVyLCB0aGlzLnN0YXRlLndhdGVyICsgTWF0aC5yb3VuZCh0aGlzLnN0YXRlLm1heFdhdGVyICogMC43NSkpO1xuICAgICAgdGhpcy5hZHZhbmNlQ2FsZW5kYXIoMSk7XG4gICAgICB0aGlzLnNldFRvYXN0KGBSZWZpbGxlZCBGcmVzaHdhdGVyIFRhbmtlcnMgZnJvbSAke3BvcnQubmFtZX0gd2VsbHMgKCsxIGRheSkuYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUud2F0ZXIgPSB0aGlzLnN0YXRlLm1heFdhdGVyO1xuICAgICAgdGhpcy5zZXRUb2FzdChgRnJlc2h3YXRlciBUYW5rZXJzIGZpbGxlZCB0byAke3RoaXMuc3RhdGUubWF4V2F0ZXJ9IGF0ICR7cG9ydC5uYW1lfSFgKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd0cmFkZScpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdXBncmFkZVRhbmtlcnMoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcG9ydCA9IFBPUlRfTUFQW3RoaXMuc3RhdGUuY3VycmVudFBvcnRJZF07XG4gICAgaWYgKCFwb3J0IHx8ICFwb3J0LmlzTWFqb3JIdWIgfHwgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS50YW5rZXJMZXZlbCA+PSAzKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc3BpY2VDb3N0ID0gdGhpcy5zdGF0ZS50YW5rZXJMZXZlbCA9PT0gMSA/IDEwIDogMTg7XG4gICAgaWYgKHRoaXMuc3RhdGUuc3BpY2VzIDwgc3BpY2VDb3N0KSB7XG4gICAgICB0aGlzLnNldFRvYXN0KGBOZWVkICR7c3BpY2VDb3N0fSBTcGljZXMgdG8gb3V0Zml0IGFuIGV4dHJhIEZyZXNod2F0ZXIgVGFua2VyLmApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnNwaWNlcyAtPSBzcGljZUNvc3Q7XG4gICAgdGhpcy5zdGF0ZS50YW5rZXJMZXZlbCArPSAxO1xuICAgIHRoaXMuc3RhdGUubWF4V2F0ZXIgKz0gMzU7XG4gICAgdGhpcy5zdGF0ZS53YXRlciA9IHRoaXMuc3RhdGUubWF4V2F0ZXI7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxMjA7XG4gICAgdGhpcy5zZXRUb2FzdChgVGFua2VyIEZsZWV0IHVwZ3JhZGVkIHRvIFRpZXIgJHt0aGlzLnN0YXRlLnRhbmtlckxldmVsfSEgTWF4IEZyZXNod2F0ZXIgaXMgbm93ICR7dGhpcy5zdGF0ZS5tYXhXYXRlcn0uYCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2VhbCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZXhlY3V0ZVRyYWRlKG9mZmVySWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBvcnQgPSBQT1JUX01BUFt0aGlzLnN0YXRlLmN1cnJlbnRQb3J0SWRdO1xuICAgIGlmICghcG9ydCB8fCB0aGlzLnN0YXRlLmFjdGl2ZVZveWFnZSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG9mZmVyOiBUcmFkZU9mZmVyIHwgdW5kZWZpbmVkID0gcG9ydC50cmFkZXMuZmluZCgodCkgPT4gdC5pZCA9PT0gb2ZmZXJJZCk7XG4gICAgaWYgKCFvZmZlcikgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMuc3RhdGVbb2ZmZXIuZ2l2ZVJlc291cmNlXSA8IG9mZmVyLmdpdmVBbW91bnQpIHtcbiAgICAgIHRoaXMuc2V0VG9hc3QoYE5vdCBlbm91Z2ggJHtvZmZlci5naXZlUmVzb3VyY2V9IGZvciB0aGlzIGV4Y2hhbmdlLmApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGVbb2ZmZXIuZ2l2ZVJlc291cmNlXSAtPSBvZmZlci5naXZlQW1vdW50O1xuICAgIGxldCBnYWluZWQgPSBvZmZlci5yZWNlaXZlQW1vdW50O1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICdkaXBsb21hdCcpIHtcbiAgICAgIGdhaW5lZCA9IE1hdGgucm91bmQoZ2FpbmVkICogMS4zNSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICdib3RhbmlzdCcgJiYgb2ZmZXIucmVjZWl2ZVJlc291cmNlID09PSAnc3BpY2VzJykge1xuICAgICAgZ2FpbmVkICs9IDI7XG4gICAgfVxuXG4gICAgaWYgKG9mZmVyLnJlY2VpdmVSZXNvdXJjZSA9PT0gJ3JhdGlvbnMnKSB7XG4gICAgICB0aGlzLnN0YXRlLnJhdGlvbnMgPSBNYXRoLm1pbih0aGlzLnN0YXRlLm1heFJhdGlvbnMsIHRoaXMuc3RhdGUucmF0aW9ucyArIGdhaW5lZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGVbb2ZmZXIucmVjZWl2ZVJlc291cmNlXSArPSBnYWluZWQ7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSBvZmZlci5ib251c0dvbGRTY29yZTtcbiAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID0gNDtcbiAgICB9XG4gICAgdGhpcy5zZXRUb2FzdChgVHJhZGVkICR7b2ZmZXIuZ2l2ZUFtb3VudH0gJHtvZmZlci5naXZlUmVzb3VyY2V9IGZvciArJHtnYWluZWR9ICR7b2ZmZXIucmVjZWl2ZVJlc291cmNlfSFgKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd0cmFkZScpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgY29sbGVjdFRyaWJ1dGVTZWFsKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBvcnQ6IFBvcnREYXRhIHwgdW5kZWZpbmVkID0gUE9SVF9NQVBbdGhpcy5zdGF0ZS5jdXJyZW50UG9ydElkXTtcbiAgICBpZiAoIXBvcnQgfHwgIXBvcnQuaGFzVHJpYnV0ZVNlYWwgfHwgIXBvcnQudHJpYnV0ZUNvc3QgfHwgdGhpcy5zdGF0ZS5hY3RpdmVWb3lhZ2UpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmlidXRlU2VhbHMuaW5jbHVkZXMocG9ydC5pZCkpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNvc3RBbXQgPVxuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVTY2hvbGFyID09PSAnZGlwbG9tYXQnXG4gICAgICAgID8gTWF0aC5tYXgoMywgcG9ydC50cmlidXRlQ29zdC5hbW91bnQgLSAyKVxuICAgICAgICA6IHBvcnQudHJpYnV0ZUNvc3QuYW1vdW50O1xuXG4gICAgaWYgKHRoaXMuc3RhdGVbcG9ydC50cmlidXRlQ29zdC5yZXNvdXJjZV0gPCBjb3N0QW10KSB7XG4gICAgICB0aGlzLnNldFRvYXN0KGBOZWVkICR7Y29zdEFtdH0gJHtwb3J0LnRyaWJ1dGVDb3N0LnJlc291cmNlfSB0byBleGNoYW5nZSBJbXBlcmlhbCBUcmlidXRlIGF0ICR7cG9ydC5uYW1lfS5gKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlW3BvcnQudHJpYnV0ZUNvc3QucmVzb3VyY2VdIC09IGNvc3RBbXQ7XG4gICAgY29uc3QgYm9udXNTcGljZXMgPSAocG9ydC50cmlidXRlUmV3YXJkU3BpY2VzID8/IDEwKSArICh0aGlzLnN0YXRlLmFjdGl2ZVNjaG9sYXIgPT09ICdkaXBsb21hdCcgPyA0IDogMCk7XG4gICAgdGhpcy5zdGF0ZS5zcGljZXMgKz0gYm9udXNTcGljZXM7XG4gICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgMTApO1xuICAgIHRoaXMuc3RhdGUudHJpYnV0ZVNlYWxzLnB1c2gocG9ydC5pZCk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxODA7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID0gNDtcbiAgICB9XG5cbiAgICB0aGlzLnNldFRvYXN0KGBSZWQgVHJpYnV0ZSBTZWFsIHN0YW1wZWQgYXQgJHtwb3J0Lm5hbWV9ISAoKyR7Ym9udXNTcGljZXN9IFNwaWNlcywgKzEwIE1vcmFsZSlgKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzZWFsJyk7XG4gICAgdGhpcy5lbWl0KCdzZWFsU3RhbXBlZCcsIHBvcnQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgd2FpdEZvck1vbnNvb24oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlIHx8IHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLmFkdmFuY2VDYWxlbmRhcigzMCk7XG4gICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgMik7XG4gICAgY29uc3QgbSA9IGdldE1vbnNvb25JbmZvKHRoaXMuc3RhdGUubW9udGgpO1xuICAgIHRoaXMuc2V0VG9hc3QoYFdhaXRlZCAxIG1vbnRoIGluIGhhcmJvci4gTm93ICR7TU9OVEhfTkFNRVNbdGhpcy5zdGF0ZS5tb250aCAtIDFdfSBZZWFyICR7dGhpcy5zdGF0ZS55ZWFyfSBcdTIwMTQgJHttLnNob3J0TGFiZWx9LmApO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3Njcm9sbCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJHYW1lT3ZlcihyZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlVm95YWdlID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS5nYW1lT3ZlclJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3ZWF0aGVyJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmxhc3RUb2FzdCA9IG1zZztcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgbXNnKTtcbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnc2Nyb2xsJ1xuICB8ICdzZWFsJ1xuICB8ICdiZWxsJ1xuICB8ICd0cmFkZSdcbiAgfCAnd2VhdGhlcidcbiAgfCAncGFybGV5J1xuICB8ICd2aWN0b3J5JztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3ZveWFnZS5tcDMnLFxuICBzY3JvbGw6ICdhc3NldHMvYXVkaW8vc2Nyb2xsX3Vucm9sbC53YXYnLFxuICBzZWFsOiAnYXNzZXRzL2F1ZGlvL3NlYWxfc3RhbXAud2F2JyxcbiAgYmVsbDogJ2Fzc2V0cy9hdWRpby9zaGlwX2JlbGwud2F2JyxcbiAgdHJhZGU6ICdhc3NldHMvYXVkaW8vdHJhZGVfY2hpbWUud2F2JyxcbiAgd2VhdGhlcjogJ2Fzc2V0cy9hdWRpby93ZWF0aGVyX2FsZXJ0LndhdicsXG4gIHBhcmxleTogJ2Fzc2V0cy9hdWRpby9wYXJsZXlfZ29uZy53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3ZpY3RvcnlfZmFuZmFyZS53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnbXRmX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdW5sb2NrQW5kU3RhcnQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKFRSQUNLUyk7XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1mYXRhbCBpbiBoZWFkbGVzcyBvciBhdWRpby1yZXN0cmljdGVkIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7IGppdHRlcjogMC4wNCB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBpZiBhdWRpbyBjb250ZXh0IG5vdCB5ZXQgdW5sb2NrZWRcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEdMT1NTQVJZX1RFUk1TLCBTQ0hPTEFSUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBQT1JUX01BUCB9IGZyb20gJy4uL2RhdGEvcG9ydHMnO1xuaW1wb3J0IHsgQ2hhcnRTY2VuZSB9IGZyb20gJy4uL3NjZW5lcy9DaGFydFNjZW5lJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHtcbiAgR2FtZVNpbXVsYXRpb24sXG4gIGdldE1vbnNvb25JbmZvLFxuICBNT05USF9OQU1FUyxcbiAgVklDVE9SWV9TRUFMU19SRVFVSVJFRCxcbn0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IEZsZWV0U3RhdGUsIFBvcnREYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2ltOiBHYW1lU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogR2FtZUF1ZGlvO1xuICBwcml2YXRlIHNjZW5lOiBDaGFydFNjZW5lO1xuXG4gIHByaXZhdGUgb3Blbk1vZGFsOiAnbm9uZScgfCAnc2Nob2xhcnMnIHwgJ2dsb3NzYXJ5JyA9ICdub25lJztcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0b2FzdE1lc3NhZ2UgPSAnJztcbiAgcHJpdmF0ZSBpc1RvdWNoRGV2aWNlOiBib29sZWFuO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHJvb3Q6IEhUTUxFbGVtZW50LFxuICAgIHNpbTogR2FtZVNpbXVsYXRpb24sXG4gICAgYXVkaW86IEdhbWVBdWRpbyxcbiAgICBzY2VuZTogQ2hhcnRTY2VuZSxcbiAgKSB7XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMuaXNUb3VjaERldmljZSA9XG4gICAgICB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzID09PSB0cnVlO1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyKCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2c6IHN0cmluZykgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NmeCcsIChrZXk6IFBhcmFtZXRlcnM8R2FtZUF1ZGlvWydwbGF5J10+WzBdKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoa2V5KTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RNZXNzYWdlID0gbXNnO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdE1lc3NhZ2UgPSAnJztcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSwgMzQwMCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcblxuICAgIGlmIChzdC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSB0aGlzLnJlbmRlclRpdGxlT3ZlcmxheSgpO1xuICAgICAgdGhpcy5iaW5kVGl0bGVFdmVudHMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBwYXJ0czogc3RyaW5nW10gPSBbXTtcbiAgICBwYXJ0cy5wdXNoKHRoaXMucmVuZGVyVG9wSHVkKHN0KSk7XG5cbiAgICBpZiAoc3QuYWN0aXZlVm95YWdlKSB7XG4gICAgICBwYXJ0cy5wdXNoKHRoaXMucmVuZGVyVm95YWdlQmFubmVyKHN0KSk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudG9hc3RNZXNzYWdlKSB7XG4gICAgICBwYXJ0cy5wdXNoKGA8ZGl2IGNsYXNzPVwidG9hc3RcIj4ke3RoaXMuZXNjYXBlSHRtbCh0aGlzLnRvYXN0TWVzc2FnZSl9PC9kaXY+YCk7XG4gICAgfVxuXG4gICAgcGFydHMucHVzaCh0aGlzLnJlbmRlckJvdHRvbUh1ZChzdCkpO1xuXG4gICAgLy8gTW9kYWxzIHByaW9yaXR5OiBWaWN0b3J5L0dhbWVPdmVyID4gUGVuZGluZyBFZHVjYXRpb25hbCBDb25jZXB0ID4gQWN0aXZlIEV2ZW50ID4gU2Nob2xhcnMvR2xvc3NhcnlcbiAgICBpZiAoc3Quc2NyZWVuID09PSAndmljdG9yeScpIHtcbiAgICAgIHBhcnRzLnB1c2godGhpcy5yZW5kZXJWaWN0b3J5TW9kYWwoc3QpKTtcbiAgICB9IGVsc2UgaWYgKHN0LnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgcGFydHMucHVzaCh0aGlzLnJlbmRlckdhbWVPdmVyTW9kYWwoc3QpKTtcbiAgICB9IGVsc2UgaWYgKHN0LnBlbmRpbmdDb25jZXB0KSB7XG4gICAgICBwYXJ0cy5wdXNoKHRoaXMucmVuZGVyQ29uY2VwdE1vZGFsKHN0KSk7XG4gICAgfSBlbHNlIGlmIChzdC5hY3RpdmVFdmVudCkge1xuICAgICAgcGFydHMucHVzaCh0aGlzLnJlbmRlckV2ZW50TW9kYWwoc3QpKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMub3Blbk1vZGFsID09PSAnc2Nob2xhcnMnKSB7XG4gICAgICBwYXJ0cy5wdXNoKHRoaXMucmVuZGVyU2Nob2xhcnNNb2RhbChzdCkpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5vcGVuTW9kYWwgPT09ICdnbG9zc2FyeScpIHtcbiAgICAgIHBhcnRzLnB1c2godGhpcy5yZW5kZXJHbG9zc2FyeU1vZGFsKCkpO1xuICAgIH1cblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBwYXJ0cy5qb2luKCcnKTtcbiAgICB0aGlzLmJpbmRIdWRFdmVudHMoc3QpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUaXRsZU92ZXJsYXkoKTogc3RyaW5nIHtcbiAgICBjb25zdCBjb250cm9sc0hpbnQgPSB0aGlzLmlzVG91Y2hEZXZpY2VcbiAgICAgID8gJ0RyYWcgdG8gcGFuIHRoZSBzaWxrIGNoYXJ0IFx1MjAyMiBUYXAgcG9ydHMgdG8gcGxvdCB2b3lhZ2VzJ1xuICAgICAgOiAnRHJhZyB0byBwYW4gXHUyMDIyIFNjcm9sbCB0byB6b29tIFx1MjAyMiBDbGljayBwb3J0cyB0byBwbG90IHZveWFnZXMnO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1iYWNrZHJvcFwiIGRhdGEtdGVzdGlkPVwidGl0bGUtb3ZlcmxheVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtc2Nyb2xsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXNlYWwtcm93XCI+XG4gICAgICAgICAgICA8aW1nIGNsYXNzPVwidGl0bGUtc2VhbC1pbWdcIiBzcmM9XCJhc3NldHMvc3ByaXRlcy92ZXJtaWxpb25fc2VhbC5wbmdcIiBhbHQ9XCJJbXBlcmlhbCBTZWFsXCIgLz5cbiAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJ0aXRsZS1zZWFsLWltZ1wiIHNyYz1cImFzc2V0cy9zcHJpdGVzL2NvbXBhc3Nfcm9zZS5wbmdcIiBhbHQ9XCJDb21wYXNzIFJvc2VcIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIj5NaW5nIER5bmFzdHkgU2lsayBTY3JvbGwgTmF1dGljYWwgTG9naXN0aWNzPC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtbWFpblwiPk1vbnNvb24gVHJlYXN1cmUgRmxlZXQ8L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3ViXCI+XG4gICAgICAgICAgICBDb21tYW5kIHRoZSBHcmFuZCBGbGVldCBRdWFydGVybWFzdGVyJ3MgY2hhcnQgYWNyb3NzIDxzdHJvbmc+MzIgSW5kaWFuIE9jZWFuIHBvcnRzPC9zdHJvbmc+XHUyMDE0ZnJvbSBOYW5qaW5nIHRocm91Z2ggTWFsYWNjYSwgQ2FsaWN1dCwgYW5kIEhvcm11eiB0byBFYXN0IEFmcmljYS5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXBpbGxhcnNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5Nb25zb29uIENhbGVuZGFyPC9zdHJvbmc+XG4gICAgICAgICAgICAgIFNhaWwgV2VzdCB3aXRoIHRoZSBORSBNb25zb29uIChOb3ZcdTIwMTNNYXIpIGFuZCByZXR1cm4gRWFzdCB3aXRoIHRoZSBTVyBNb25zb29uIChNYXlcdTIwMTNTZXApLlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+RnJlc2h3YXRlciBUYW5rZXJzPC9zdHJvbmc+XG4gICAgICAgICAgICAgIFN5bmMgd2F0ZXIgcmVzdXBwbHkgc3RvcHMgYW5kIHVwZ3JhZGUgdGFua2VyIHNoaXBzIGJlZm9yZSBjcm9zc2luZyBkcnkgQXJhYmlhbiBjb2FzdHMuXG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5EaXBsb21hY3kgJiBTY2hvbGFyczwvc3Ryb25nPlxuICAgICAgICAgICAgICBFeGNoYW5nZSBwb3JjZWxhaW4gZm9yIHNwaWNlcywgc3RhbXAgNSsgVHJpYnV0ZSBTZWFscywgYW5kIHBhcmxleSBzYWZlbHkgYWNyb3NzIGhvc3RpbGUgc3RyYWl0cy5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tc3RhcnQtZXhwZWRpdGlvblwiIGNsYXNzPVwic3RhcnQtY3RhXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgQmVnaW4gRXhwZWRpdGlvblxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJtYXJnaW4tdG9wOjEwcHg7IGZvbnQtc2l6ZToxM3B4OyBjb2xvcjp2YXIoLS1pbmstc29mdCk7XCI+XG4gICAgICAgICAgICAke2NvbnRyb2xzSGludH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUb3BIdWQoc3Q6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIGNvbnN0IG1vbnNvb24gPSBnZXRNb25zb29uSW5mbyhzdC5tb250aCk7XG4gICAgY29uc3QgcGlsbENsYXNzID1cbiAgICAgIG1vbnNvb24udHlwZSA9PT0gJ05FX01PTlNPT04nXG4gICAgICAgID8gJ21vbnNvb24tcGlsbCdcbiAgICAgICAgOiBtb25zb29uLnR5cGUgPT09ICdTV19NT05TT09OJ1xuICAgICAgICAgID8gJ21vbnNvb24tcGlsbCBzdydcbiAgICAgICAgICA6ICdtb25zb29uLXBpbGwgY2FsbSc7XG4gICAgY29uc3Qgd2F0ZXJXYXJuID0gc3Qud2F0ZXIgPD0gMjggPyAnd2FybicgOiAnZ29vZCc7XG4gICAgY29uc3QgbW9yYWxlV2FybiA9IHN0Lm1vcmFsZSA8PSAzNSA/ICd3YXJuJyA6ICcnO1xuICAgIGNvbnN0IHNjaG9sYXIgPSBTQ0hPTEFSUy5maW5kKChzKSA9PiBzLmlkID09PSBzdC5hY3RpdmVTY2hvbGFyKTtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaHVkLXRvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWNsdXN0ZXIgcG9pbnRlci1hdXRvXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1tb25zb29uLWluZm9cIiBjbGFzcz1cIiR7cGlsbENsYXNzfVwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIkNsaWNrIGZvciBNb25zb29uIGd1aWRlXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cIndpbmQtYXJyb3dcIiBzdHlsZT1cInRyYW5zZm9ybTogcm90YXRlKCR7bW9uc29vbi5hcnJvd0RlZ31kZWcpO1wiPlx1Mjc5NDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuPjxzdHJvbmc+JHtNT05USF9OQU1FU1tzdC5tb250aCAtIDFdfSBZciAke3N0LnllYXJ9PC9zdHJvbmc+IFx1MjAyMiAke21vbnNvb24uc2hvcnRMYWJlbH08L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1zdGF0ICR7d2F0ZXJXYXJufVwiIHRpdGxlPVwiRnJlc2h3YXRlciBUYW5rZXJzIChUaWVyICR7c3QudGFua2VyTGV2ZWx9KVwiPlxuICAgICAgICAgICAgXHVEODNEXHVEQ0E3IDxzdHJvbmc+JHtNYXRoLmNlaWwoc3Qud2F0ZXIpfS8ke3N0Lm1heFdhdGVyfTwvc3Ryb25nPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdFwiIHRpdGxlPVwiRW1lcmdlbmN5IFJhdGlvbnMgZm9yIHN0b3Jtc1wiPlxuICAgICAgICAgICAgXHVEODNDXHVERjNFIDxzdHJvbmc+JHtzdC5yYXRpb25zfTwvc3Ryb25nPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdCAke21vcmFsZVdhcm59XCIgdGl0bGU9XCJGbGVldCBNb3JhbGVcIj5cbiAgICAgICAgICAgIFx1MjY5MyA8c3Ryb25nPiR7c3QubW9yYWxlfSU8L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1jbHVzdGVyIHBvaW50ZXItYXV0b1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdFwiIHRpdGxlPVwiSW1wZXJpYWwgUG9yY2VsYWluXCI+XHVEODNDXHVERkZBIDxzdHJvbmc+JHtzdC5wb3JjZWxhaW59PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1zdGF0XCIgdGl0bGU9XCJXb3ZlbiBTaWxrXCI+XHVEODNFXHVEREY1IDxzdHJvbmc+JHtzdC5zaWxrfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdFwiIHRpdGxlPVwiUmVnaW9uYWwgU3BpY2VzICYgVHJpYnV0ZSBHb29kc1wiPlx1RDgzQ1x1REYzRiA8c3Ryb25nPiR7c3Quc3BpY2VzfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdCAke3N0LnRyaWJ1dGVTZWFscy5sZW5ndGggPj0gVklDVE9SWV9TRUFMU19SRVFVSVJFRCA/ICdnb29kJyA6ICcnfVwiIHRpdGxlPVwiQ29sbGVjdCA1KyBUcmlidXRlIFNlYWxzIGFuZCByZWFjaCBFYXN0IEFmcmljYSwgdGhlbiByZXR1cm4gdG8gTmFuamluZ1wiPlxuICAgICAgICAgICAgXHVEODNDXHVERkVFIFNlYWxzIDxzdHJvbmc+JHtzdC50cmlidXRlU2VhbHMubGVuZ3RofS8ke1ZJQ1RPUllfU0VBTFNfUkVRVUlSRUR9PC9zdHJvbmc+JHtzdC5yZWFjaGVkRWFzdEFmcmljYSA/ICcgXHUyMDIyIEFmcmljYSBcdTI3MTMnIDogJyd9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtY2x1c3RlciBwb2ludGVyLWF1dG9cIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXNjaG9sYXJzXCIgY2xhc3M9XCJodWQtYnRuXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgXHVEODNEXHVEQ0RDICR7c2Nob2xhciA/IHNjaG9sYXIubmFtZSA6ICdTY2hvbGFycyd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1nbG9zc2FyeVwiIGNsYXNzPVwiaHVkLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgIFx1RDgzRFx1RENENiBHbG9zc2FyeVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbXV0ZVwiIGNsYXNzPVwiaHVkLWJ0blwiIHR5cGU9XCJidXR0b25cIiBhcmlhLWxhYmVsPVwiVG9nZ2xlIEF1ZGlvXCI+XG4gICAgICAgICAgICAke3N0Lm11dGVkID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJ31cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJWb3lhZ2VCYW5uZXIoc3Q6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIGNvbnN0IHYgPSBzdC5hY3RpdmVWb3lhZ2UhO1xuICAgIGNvbnN0IGRlc3QgPSBQT1JUX01BUFt2LnRvSWRdO1xuICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQodi5wcm9ncmVzcyAqIDEwMCk7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ2b3lhZ2UtYmFubmVyXCI+XG4gICAgICAgIDxzcGFuPlx1MjZGNSBTYWlsaW5nIHRvIDxzdHJvbmc+JHtkZXN0Lm5hbWV9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICA8c3Bhbj5EYXkgJHt2LmVsYXBzZWREYXlzfS8ke3YudG90YWxEYXlzfSAoJHtwY3R9JSk8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCb3R0b21IdWQoc3Q6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIGNvbnN0IHNob3dUdXRvcmlhbCA9IHN0LnR1dG9yaWFsU3RlcCA8IDQgJiYgIXN0LmFjdGl2ZUV2ZW50ICYmICFzdC5wZW5kaW5nQ29uY2VwdDtcbiAgICBjb25zdCB0dXRTdGVwID0gVFVUT1JJQUxfU1RFUFNbc3QudHV0b3JpYWxTdGVwXTtcbiAgICBjb25zdCBzZWxlY3RlZFBvcnQgPSBQT1JUX01BUFtzdC5zZWxlY3RlZFBvcnRJZF0gPz8gUE9SVF9NQVBbc3QuY3VycmVudFBvcnRJZF07XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ib3R0b21cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImxlZnQtc3RhY2tcIj5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgc2hvd1R1dG9yaWFsICYmIHR1dFN0ZXBcbiAgICAgICAgICAgICAgPyBgXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWNhcmQgcG9pbnRlci1hdXRvXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtaGVhZFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInR1dG9yaWFsLWJhZGdlXCI+UXVhcnRlcm1hc3RlciBHdWlkZSBcdTIwMjIgU3RlcCAke3N0LnR1dG9yaWFsU3RlcCArIDF9LzQ8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tdHV0LXNraXBcIiBjbGFzcz1cImh1ZC1idG5cIiBzdHlsZT1cIm1pbi1oZWlnaHQ6MjhweDsgcGFkZGluZzoycHggOHB4OyBmb250LXNpemU6MTJweDtcIiB0eXBlPVwiYnV0dG9uXCI+U2tpcDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8aDMgY2xhc3M9XCJ0dXRvcmlhbC10aXRsZVwiPiR7dHV0U3RlcC50aXRsZX08L2gzPlxuICAgICAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ0dXRvcmlhbC1ib2R5XCI+JHt0dXRTdGVwLmJvZHl9PC9wPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTIuNXB4OyBjb2xvcjp2YXIoLS12ZXJtaWxpb24tZGFyayk7IG1hcmdpbi1yaWdodDphdXRvOyBhbGlnbi1zZWxmOmNlbnRlcjtcIj5cbiAgICAgICAgICAgICAgICAgICAgICAke3R1dFN0ZXAuYWN0aW9uSGludH1cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAke1xuICAgICAgICAgICAgICAgICAgICAgIHN0LnR1dG9yaWFsU3RlcCA9PT0gMCB8fCBzdC50dXRvcmlhbFN0ZXAgPT09IDNcbiAgICAgICAgICAgICAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJidG4tdHV0LW5leHRcIiBjbGFzcz1cImh1ZC1idG4gcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj4ke3N0LnR1dG9yaWFsU3RlcCA9PT0gMyA/ICdGaW5pc2gnIDogJ05leHQnfTwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgICAgICAgICAgIDogJydcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIGBcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIH1cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFwLWNvbnRyb2xzIHBvaW50ZXItYXV0b1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi16b29tLWluXCIgY2xhc3M9XCJpY29uLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIlpvb20gSW5cIj4rPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXpvb20tb3V0XCIgY2xhc3M9XCJpY29uLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIlpvb20gT3V0XCI+XHUyMjEyPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNlbnRlci1mbGVldFwiIGNsYXNzPVwiaHVkLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIkNlbnRlciBvbiBUcmVhc3VyZSBGbGVldFwiPlxuICAgICAgICAgICAgICBcdUQ4M0VcdURERUQgRmxlZXRcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICAke3RoaXMucmVuZGVyUG9ydERyYXdlcihzdCwgc2VsZWN0ZWRQb3J0KX1cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBvcnREcmF3ZXIoc3Q6IEZsZWV0U3RhdGUsIHBvcnQ6IFBvcnREYXRhKTogc3RyaW5nIHtcbiAgICBjb25zdCBpc0hlcmUgPSBwb3J0LmlkID09PSBzdC5jdXJyZW50UG9ydElkO1xuICAgIGNvbnN0IHBsYW4gPSAhaXNIZXJlID8gdGhpcy5zaW0uY29tcHV0ZVZveWFnZVBsYW4ocG9ydC5pZCkgOiBudWxsO1xuICAgIGNvbnN0IGlzU2VhbGVkID0gc3QudHJpYnV0ZVNlYWxzLmluY2x1ZGVzKHBvcnQuaWQpO1xuICAgIGNvbnN0IHdhdGVyTGFiZWwgPVxuICAgICAgcG9ydC53YXRlciA9PT0gJ2FidW5kYW50J1xuICAgICAgICA/ICdcdUQ4M0RcdURDQTcgQWJ1bmRhbnQgV2F0ZXInXG4gICAgICAgIDogcG9ydC53YXRlciA9PT0gJ21vZGVyYXRlJ1xuICAgICAgICAgID8gJ1x1RDgzRFx1RENBNyBNb2RlcmF0ZSBXYXRlcidcbiAgICAgICAgICA6ICdcdTI2QTBcdUZFMEYgU2NhcmNlIFdhdGVyJztcblxuICAgIGxldCBib2R5SHRtbCA9ICcnO1xuXG4gICAgaWYgKGlzSGVyZSkge1xuICAgICAgY29uc3QgY2FuVXBncmFkZSA9IHBvcnQuaXNNYWpvckh1YiAmJiBzdC50YW5rZXJMZXZlbCA8IDM7XG4gICAgICBjb25zdCB1cGdyYWRlQ29zdCA9IHN0LnRhbmtlckxldmVsID09PSAxID8gMTAgOiAxODtcbiAgICAgIGNvbnN0IHNlYWxDb3N0ID0gcG9ydC50cmlidXRlQ29zdFxuICAgICAgICA/IHN0LmFjdGl2ZVNjaG9sYXIgPT09ICdkaXBsb21hdCdcbiAgICAgICAgICA/IE1hdGgubWF4KDMsIHBvcnQudHJpYnV0ZUNvc3QuYW1vdW50IC0gMilcbiAgICAgICAgICA6IHBvcnQudHJpYnV0ZUNvc3QuYW1vdW50XG4gICAgICAgIDogMDtcblxuICAgICAgYm9keUh0bWwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tbGlzdFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXJvdy1pbmZvXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+UmVmaWxsIEZyZXNod2F0ZXIgVGFua2Vyczwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImFjdGlvbi1yb3ctc3ViXCI+JHtcbiAgICAgICAgICAgICAgICBwb3J0LndhdGVyID09PSAnc2NhcmNlJ1xuICAgICAgICAgICAgICAgICAgPyBgQ29zdHMgJHtwb3J0LndhdGVyQ29zdFJhdGlvbnMgPz8gM30gUmF0aW9ucyBmb3IgZGVzZXJ0IGNpc3Rlcm4gd2F0ZXJgXG4gICAgICAgICAgICAgICAgICA6IHBvcnQud2F0ZXIgPT09ICdtb2RlcmF0ZSdcbiAgICAgICAgICAgICAgICAgICAgPyAnVGFrZXMgMSBkYXkgdG8gZmlsbCBmcm9tIGNvYXN0YWwgd2VsbHMnXG4gICAgICAgICAgICAgICAgICAgIDogJ0ZyZWUgcml2ZXIgcmVzdXBwbHkgdG8gZnVsbCBjYXBhY2l0eSdcbiAgICAgICAgICAgICAgfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1yZWZpbGwtd2F0ZXJcIiBjbGFzcz1cImh1ZC1idG4gamFkZVwiIHR5cGU9XCJidXR0b25cIiAke1xuICAgICAgICAgICAgICBzdC53YXRlciA+PSBzdC5tYXhXYXRlciB8fCBzdC5hY3RpdmVWb3lhZ2UgPyAnZGlzYWJsZWQnIDogJydcbiAgICAgICAgICAgIH0+UmVmaWxsPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgcG9ydC5oYXNUcmlidXRlU2VhbCAmJiBwb3J0LnRyaWJ1dGVDb3N0ICYmICFpc1NlYWxlZFxuICAgICAgICAgICAgICA/IGBcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXJvd1wiIHN0eWxlPVwiYm9yZGVyLWNvbG9yOiB2YXIoLS12ZXJtaWxpb24pOyBiYWNrZ3JvdW5kOiAjZmZmNWYyO1wiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1yb3ctaW5mb1wiPlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPlx1RDgzQ1x1REZFRSBTdGFtcCBJbXBlcmlhbCBUcmlidXRlIFNlYWw8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tcm93LXN1YlwiPkdpZnQgJHtzZWFsQ29zdH0gJHtwb3J0LnRyaWJ1dGVDb3N0LnJlc291cmNlfSBcdTIxOTIgKyR7cG9ydC50cmlidXRlUmV3YXJkU3BpY2VzID8/IDEwfSBTcGljZXMgJiBTZWFsPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXRyaWJ1dGUtc2VhbFwiIGNsYXNzPVwiaHVkLWJ0biBwcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiICR7XG4gICAgICAgICAgICAgICAgICAgIHN0LmFjdGl2ZVZveWFnZSA/ICdkaXNhYmxlZCcgOiAnJ1xuICAgICAgICAgICAgICAgICAgfT5TdGFtcCBTZWFsPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIGBcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIH1cblxuICAgICAgICAgICR7XG4gICAgICAgICAgICBjYW5VcGdyYWRlXG4gICAgICAgICAgICAgID8gYFxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tcm93XCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXJvdy1pbmZvXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzdHJvbmc+VXBncmFkZSBXYXRlciBUYW5rZXJzIChUaWVyICR7c3QudGFua2VyTGV2ZWwgKyAxfSk8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tcm93LXN1YlwiPkNvc3Q6ICR7dXBncmFkZUNvc3R9IFNwaWNlcyBcdTIxOTIgKzM1IE1heCBGcmVzaHdhdGVyPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXVwZ3JhZGUtdGFua2VyXCIgY2xhc3M9XCJodWQtYnRuXCIgdHlwZT1cImJ1dHRvblwiICR7XG4gICAgICAgICAgICAgICAgICAgIHN0LnNwaWNlcyA8IHVwZ3JhZGVDb3N0IHx8IHN0LmFjdGl2ZVZveWFnZSA/ICdkaXNhYmxlZCcgOiAnJ1xuICAgICAgICAgICAgICAgICAgfT5VcGdyYWRlPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIGBcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIH1cblxuICAgICAgICAgICR7cG9ydC50cmFkZXNcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgICh0KSA9PiBgXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tcm93XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1yb3ctaW5mb1wiPlxuICAgICAgICAgICAgICAgICAgPHN0cm9uZz4ke3RoaXMuZXNjYXBlSHRtbCh0LmxhYmVsKX08L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWN0aW9uLXJvdy1zdWJcIj5HaXZlICR7dC5naXZlQW1vdW50fSAke3QuZ2l2ZVJlc291cmNlfSBcdTIxOTIgR2FpbiAke3QucmVjZWl2ZUFtb3VudH0ke1xuICAgICAgICAgICAgICAgICAgICBzdC5hY3RpdmVTY2hvbGFyID09PSAnZGlwbG9tYXQnID8gJysnIDogJydcbiAgICAgICAgICAgICAgICAgIH0gJHt0LnJlY2VpdmVSZXNvdXJjZX08L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImh1ZC1idG4gYnRuLXRyYWRlXCIgZGF0YS1vZmZlcj1cIiR7dC5pZH1cIiB0eXBlPVwiYnV0dG9uXCIgJHtcbiAgICAgICAgICAgICAgICAgIHN0W3QuZ2l2ZVJlc291cmNlXSA8IHQuZ2l2ZUFtb3VudCB8fCBzdC5hY3RpdmVWb3lhZ2UgPyAnZGlzYWJsZWQnIDogJydcbiAgICAgICAgICAgICAgICB9PlRyYWRlPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgYCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXJvdy1pbmZvXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+V2FpdCAxIE1vbnRoIGluIEhhcmJvcjwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImFjdGlvbi1yb3ctc3ViXCI+QWR2YW5jZSBjYWxlbmRhciB0byBjYXRjaCBhIGJldHRlciBNb25zb29uIHdpbmRvdzwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi13YWl0LW1vbnRoXCIgY2xhc3M9XCJodWQtYnRuXCIgdHlwZT1cImJ1dHRvblwiICR7XG4gICAgICAgICAgICAgIHN0LmFjdGl2ZVZveWFnZSA/ICdkaXNhYmxlZCcgOiAnJ1xuICAgICAgICAgICAgfT5XYWl0IDMwZDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfSBlbHNlIGlmIChwbGFuKSB7XG4gICAgICBjb25zdCB3aW5kQmFkZ2UgPVxuICAgICAgICBwbGFuLmFsaWdubWVudCA9PT0gJ3RhaWx3aW5kJ1xuICAgICAgICAgID8gJ1x1RDgzRFx1REZFMiBUYWlsd2luZCAoKzM1JSBzcGVlZCknXG4gICAgICAgICAgOiBwbGFuLmFsaWdubWVudCA9PT0gJ2hlYWR3aW5kJ1xuICAgICAgICAgICAgPyAnXHVEODNEXHVERDM0IEhlYWR3aW5kIChzbG93LCBoaWdoIHdhdGVyKSdcbiAgICAgICAgICAgIDogcGxhbi5hbGlnbm1lbnQgPT09ICdjYWxtJ1xuICAgICAgICAgICAgICA/ICdcdUQ4M0RcdURGRTEgU2hpZnRpbmcgV2luZHMnXG4gICAgICAgICAgICAgIDogJ1x1RDgzRFx1REQzNSBDcm9zc3dpbmQnO1xuXG4gICAgICBib2R5SHRtbCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInZveWFnZS1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidm95YWdlLWdyaWRcIj5cbiAgICAgICAgICAgIDxkaXY+PHN0cm9uZz5EaXN0YW5jZTo8L3N0cm9uZz4gJHtwbGFuLmRpc3RhbmNlTm19IG5tPC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzdHJvbmc+RXN0LiBUaW1lOjwvc3Ryb25nPiAke3BsYW4uZXN0aW1hdGVkRGF5c30gZGF5czwvZGl2PlxuICAgICAgICAgICAgPGRpdj48c3Ryb25nPkZyZXNod2F0ZXI6PC9zdHJvbmc+ICR7cGxhbi53YXRlckNvc3R9IHVuaXRzPC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzdHJvbmc+V2luZDo8L3N0cm9uZz4gJHt3aW5kQmFkZ2V9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1zZXQtc2FpbFwiIGNsYXNzPVwiaHVkLWJ0biBwcmltYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlOyBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO1wiIHR5cGU9XCJidXR0b25cIiAke1xuICAgICAgICAgICAgc3QuYWN0aXZlVm95YWdlID8gJ2Rpc2FibGVkJyA6ICcnXG4gICAgICAgICAgfT5cbiAgICAgICAgICAgIFx1MjZGNSBTZXQgU2FpbCB0byAke3RoaXMuZXNjYXBlSHRtbChwb3J0Lm5hbWUpfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICR7XG4gICAgICAgICAgICAhcGxhbi5jYW5BZmZvcmRXYXRlclxuICAgICAgICAgICAgICA/IGA8ZGl2IHN0eWxlPVwibWFyZ2luLXRvcDo2cHg7IGZvbnQtc2l6ZToxMi41cHg7IGNvbG9yOnZhcigtLXZlcm1pbGlvbi1kYXJrKTtcIj5cbiAgICAgICAgICAgICAgICAgIFx1MjZBMFx1RkUwRiBXYXJuaW5nOiBQcm9qZWN0ZWQgd2F0ZXIgKCR7cGxhbi53YXRlckNvc3R9KSBleGNlZWRzIGN1cnJlbnQgcmVzZXJ2ZXMgKCR7TWF0aC5jZWlsKHN0LndhdGVyKX0pLiBSZWZpbGwgb3IgdXBncmFkZSB0YW5rZXJzIGZpcnN0IVxuICAgICAgICAgICAgICAgIDwvZGl2PmBcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIH1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0gZWxzZSB7XG4gICAgICBib2R5SHRtbCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInZveWFnZS1ib3hcIj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzLjVweDsgY29sb3I6dmFyKC0taW5rLXNvZnQpO1wiPlxuICAgICAgICAgICAgTm90IGRpcmVjdGx5IGNvbm5lY3RlZCB0byA8c3Ryb25nPiR7UE9SVF9NQVBbc3QuY3VycmVudFBvcnRJZF0ubmFtZX08L3N0cm9uZz4uIEZvbGxvdyB0aGUgaGlnaGxpZ2h0ZWQgZ3JlZW4gc2VhIGxhbmVzIHRvIHNhaWwgaGVyZSBwb3J0LWJ5LXBvcnQhXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGFzaWRlIGNsYXNzPVwicG9ydC1kcmF3ZXIgcG9pbnRlci1hdXRvXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwb3J0LWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8aDIgY2xhc3M9XCJwb3J0LXRpdGxlXCI+JHt0aGlzLmVzY2FwZUh0bWwocG9ydC5uYW1lKX0gJHtpc0hlcmUgPyAnXHUyNjkzJyA6ICcnfTwvaDI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9ydC1yZWdpb25cIj4ke3RoaXMuZXNjYXBlSHRtbChwb3J0LnJlZ2lvbkxhYmVsKX0gXHUyMDIyICR7dGhpcy5lc2NhcGVIdG1sKHBvcnQuc3BlY2lhbHR5KX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAke2lzU2VhbGVkID8gJzxzcGFuIGNsYXNzPVwidGFnIHNlYWxcIj5TZWFsZWQgXHUyNzEzPC9zcGFuPicgOiAnJ31cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwb3J0LXRhZ3NcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZyB3YXRlci0ke3BvcnQud2F0ZXJ9XCI+JHt3YXRlckxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAke3BvcnQuaGFzVHJpYnV0ZVNlYWwgPyAnPHNwYW4gY2xhc3M9XCJ0YWcgc2VhbFwiPlx1RDgzQ1x1REZFRSBUcmlidXRlIEh1Yjwvc3Bhbj4nIDogJyd9XG4gICAgICAgICAgJHtwb3J0LmlzRWFzdEFmcmljYUdvYWwgPyAnPHNwYW4gY2xhc3M9XCJ0YWdcIj5cdUQ4M0NcdURGMEQgRWFzdCBBZnJpY2EgR29hbDwvc3Bhbj4nIDogJyd9XG4gICAgICAgICAgJHtwb3J0LmlzSG9tZSA/ICc8c3BhbiBjbGFzcz1cInRhZ1wiPlx1RDgzQ1x1REZFRiBIb21lIFNoaXB5YXJkPC9zcGFuPicgOiAnJ31cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwicG9ydC1ub3RlXCI+JHt0aGlzLmVzY2FwZUh0bWwocG9ydC5oaXN0b3JpY2FsTm90ZSl9PC9wPlxuICAgICAgICAke2JvZHlIdG1sfVxuICAgICAgPC9hc2lkZT5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb25jZXB0TW9kYWwoc3Q6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIGNvbnN0IGMgPSBzdC5wZW5kaW5nQ29uY2VwdCE7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2Nyb2xsLW1vZGFsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPiR7dGhpcy5lc2NhcGVIdG1sKGMua2lja2VyKX08L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7dGhpcy5lc2NhcGVIdG1sKGMudGl0bGUpfTwvaDI+XG4gICAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+JHt0aGlzLmVzY2FwZUh0bWwoYy5ib2R5KX08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlYWx3b3JsZC1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+UmVhbC1Xb3JsZCBMb2dpc3RpY3MgQ29ubmVjdGlvbjo8L3N0cm9uZz4gJHt0aGlzLmVzY2FwZUh0bWwoYy5yZWFsV29ybGRDb25uZWN0aW9uKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWRpc21pc3MtY29uY2VwdFwiIGNsYXNzPVwiaHVkLWJ0biBwcmltYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlOyBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO1wiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgIFVuZGVyc3Rvb2QgXHUyMDE0IFJldHVybiB0byBDaGFydFxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV2ZW50TW9kYWwoc3Q6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIGNvbnN0IGV2ID0gc3QuYWN0aXZlRXZlbnQhO1xuICAgIGNvbnN0IGtpY2tlciA9XG4gICAgICBldi50eXBlID09PSAnd2VhdGhlcidcbiAgICAgICAgPyAnXHUyNkM4XHVGRTBGIE1hcml0aW1lIFdlYXRoZXIgRXZlbnQnXG4gICAgICAgIDogJ1x1RDgzQ1x1REZGNFx1MjAwRFx1MjYyMFx1RkUwRiBTZWEgTGFuZSBFbmNvdW50ZXIgXHUyMDIyIFBhcmxleSc7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzY3JvbGwtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+JHtraWNrZXJ9PC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3RoaXMuZXNjYXBlSHRtbChldi50aXRsZSl9PC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke3RoaXMuZXNjYXBlSHRtbChldi5kZXNjcmlwdGlvbil9PC9wPlxuICAgICAgICAgICR7XG4gICAgICAgICAgICBldi5zY2hvbGFyVGlwXG4gICAgICAgICAgICAgID8gYDxkaXYgY2xhc3M9XCJyZWFsd29ybGQtYm94XCI+JHt0aGlzLmVzY2FwZUh0bWwoZXYuc2Nob2xhclRpcCl9PC9kaXY+YFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jaG9pY2VzXCI+XG4gICAgICAgICAgICAke2V2LmNob2ljZXNcbiAgICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgICAoY2gpID0+IGBcbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWJ0biBidG4tZXZlbnQtY2hvaWNlXCIgZGF0YS1jaG9pY2U9XCIke2NoLmlkfVwiIHR5cGU9XCJidXR0b25cIiAke1xuICAgICAgICAgICAgICAgICAgY2guZGlzYWJsZWQgPyAnZGlzYWJsZWQnIDogJydcbiAgICAgICAgICAgICAgICB9PlxuICAgICAgICAgICAgICAgICAgPHN0cm9uZz4ke3RoaXMuZXNjYXBlSHRtbChjaC5sYWJlbCl9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgICA8c3Bhbj4ke3RoaXMuZXNjYXBlSHRtbChjaC5kZXRhaWwpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgYCxcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU2Nob2xhcnNNb2RhbChzdDogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2Nyb2xsLW1vZGFsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPkZsZWV0IENvbW1hbmQgXHUyMDIyIFNwZWNpYWxpemVkIFNjaG9sYXJzPC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5Bc3NpZ24gTGVhZCBTY2hvbGFyPC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj5cbiAgICAgICAgICAgIFN3aXRjaCB5b3VyIExlYWQgU2Nob2xhciBhbnl0aW1lIHRvIG1hdGNoIHRoZSBjaGFsbGVuZ2UgYWhlYWRcdTIwMTRuYXZpZ2F0aW9uIGFnYWluc3QgaGVhZHdpbmRzLCB3YXRlciBjb25zZXJ2YXRpb24gYWNyb3NzIGxvbmcgc2Vhcywgb3IgZGlwbG9tYWN5IGF0IHRyYWRlIGh1YnMuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2hvbGFyLWdyaWRcIj5cbiAgICAgICAgICAgICR7U0NIT0xBUlMubWFwKChzYykgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBhY3RpdmUgPSBzdC5hY3RpdmVTY2hvbGFyID09PSBzYy5pZDtcbiAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Nob2xhci1jYXJkICR7YWN0aXZlID8gJ2FjdGl2ZScgOiAnJ31cIj5cbiAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgIDxzdHJvbmc+JHt0aGlzLmVzY2FwZUh0bWwoc2MubmFtZSl9PC9zdHJvbmc+IFx1MjAxNCA8c3BhbiBzdHlsZT1cImNvbG9yOnZhcigtLWluay1zb2Z0KTsgZm9udC1zaXplOjEzLjVweDtcIj4ke3RoaXMuZXNjYXBlSHRtbChzYy50aXRsZSl9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzLjVweDsgbWFyZ2luLXRvcDo0cHg7XCI+JHt0aGlzLmVzY2FwZUh0bWwoc2Muc3VtbWFyeSl9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTIuNXB4OyBjb2xvcjp2YXIoLS1qYWRlKTsgbWFyZ2luLXRvcDo0cHg7XCI+XHUyMDIyICR7c2MucGVya3Muam9pbignIFx1MjAyMiAnKX08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImh1ZC1idG4gJHthY3RpdmUgPyAnamFkZScgOiAncHJpbWFyeSd9IGJ0bi1hc3NpZ24tc2Nob2xhclwiIGRhdGEtc2Nob2xhcj1cIiR7c2MuaWR9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgICAgICAke2FjdGl2ZSA/ICdBY3RpdmUgXHUyNzEzJyA6ICdBc3NpZ24nfVxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICB9KS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLW1vZGFsXCIgY2xhc3M9XCJodWQtYnRuXCIgc3R5bGU9XCJ3aWR0aDoxMDAlOyBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO1wiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgIENsb3NlXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyR2xvc3NhcnlNb2RhbCgpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNjcm9sbC1tb2RhbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIj5LXHUyMDEzMTIgTWFyaXRpbWUgJiBMb2dpc3RpY3MgUmVmZXJlbmNlPC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5RdWFydGVybWFzdGVyJ3MgR2xvc3Nhcnk8L2gyPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1saXN0XCI+XG4gICAgICAgICAgICAke0dMT1NTQVJZX1RFUk1TLm1hcChcbiAgICAgICAgICAgICAgKGcpID0+IGBcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPiR7dGhpcy5lc2NhcGVIdG1sKGcudGVybSl9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHA+JHt0aGlzLmVzY2FwZUh0bWwoZy5wbGFpbkRlZmluaXRpb24pfTwvcD5cbiAgICAgICAgICAgICAgICA8cCBzdHlsZT1cImNvbG9yOnZhcigtLWphZGUpOyBtYXJnaW4tdG9wOjNweDtcIj48ZW0+SW4gdGhpcyBnYW1lOjwvZW0+ICR7dGhpcy5lc2NhcGVIdG1sKGcuaW5HYW1lVXNlKX08L3A+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgYCxcbiAgICAgICAgICAgICkuam9pbignJyl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jbG9zZS1tb2RhbFwiIGNsYXNzPVwiaHVkLWJ0biBwcmltYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlOyBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO1wiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgIENsb3NlIEdsb3NzYXJ5XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVmljdG9yeU1vZGFsKHN0OiBGbGVldFN0YXRlKTogc3RyaW5nIHtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzY3JvbGwtbW9kYWxcIiBzdHlsZT1cInRleHQtYWxpZ246Y2VudGVyO1wiPlxuICAgICAgICAgIDxpbWcgY2xhc3M9XCJ0aXRsZS1zZWFsLWltZ1wiIHNyYz1cImFzc2V0cy9zcHJpdGVzL3Zlcm1pbGlvbl9zZWFsLnBuZ1wiIGFsdD1cIkltcGVyaWFsIFNlYWxcIiBzdHlsZT1cIndpZHRoOjY0cHg7IGhlaWdodDo2NHB4OyBtYXJnaW4tYm90dG9tOjZweDtcIiAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIj5JbXBlcmlhbCBFeHBlZGl0aW9uIENvbXBsZXRlITwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+UmV0dXJuZWQgVHJpdW1waGFudCB0byBOYW5qaW5nPC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj5cbiAgICAgICAgICAgIEdyYW5kIEZsZWV0IFF1YXJ0ZXJtYXN0ZXIsIHlvdSBtYXN0ZXJlZCB0aGUgSW5kaWFuIE9jZWFuIG1vbnNvb25zLCBzeW5jZWQgeW91ciBmcmVzaHdhdGVyIHRhbmtlcnMsIHJlYWNoZWQgRWFzdCBBZnJpY2EsIGFuZCByZXR1cm5lZCBob21lIHdpdGggZGlwbG9tYXRpYyB0cmlidXRlIVxuICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidm95YWdlLWJveFwiIHN0eWxlPVwidGV4dC1hbGlnbjpsZWZ0O1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZveWFnZS1ncmlkXCI+XG4gICAgICAgICAgICAgIDxkaXY+PHN0cm9uZz5FeHBlZGl0aW9uIFNjb3JlOjwvc3Ryb25nPiAke3N0LnNjb3JlfTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2PjxzdHJvbmc+Vm95YWdlIExlbmd0aDo8L3N0cm9uZz4gJHtzdC55ZWFyfSB5ciwgJHtzdC50b3RhbERheXN9IGRheXM8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdj48c3Ryb25nPlRyaWJ1dGUgU2VhbHM6PC9zdHJvbmc+ICR7c3QudHJpYnV0ZVNlYWxzLmxlbmd0aH08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdj48c3Ryb25nPlBvcnRzIFZpc2l0ZWQ6PC9zdHJvbmc+ICR7c3QudmlzaXRlZFBvcnRzLmxlbmd0aH0gLyAzMjwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2PjxzdHJvbmc+U3BpY2VzIEJyb3VnaHQgSG9tZTo8L3N0cm9uZz4gJHtzdC5zcGljZXN9PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXY+PHN0cm9uZz5GaW5hbCBNb3JhbGU6PC9zdHJvbmc+ICR7c3QubW9yYWxlfSU8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmVzdGFydFwiIGNsYXNzPVwic3RhcnQtY3RhXCIgdHlwZT1cImJ1dHRvblwiPlNhaWwgQW5vdGhlciBFeHBlZGl0aW9uPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyR2FtZU92ZXJNb2RhbChzdDogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2Nyb2xsLW1vZGFsXCIgc3R5bGU9XCJ0ZXh0LWFsaWduOmNlbnRlcjtcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+RXhwZWRpdGlvbiBIYWx0ZWQ8L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPkZsZWV0IFVuYWJsZSB0byBDb250aW51ZTwvaDI+XG4gICAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+JHt0aGlzLmVzY2FwZUh0bWwoc3QuZ2FtZU92ZXJSZWFzb24pfTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicmVhbHdvcmxkLWJveFwiIHN0eWxlPVwidGV4dC1hbGlnbjpsZWZ0O1wiPlxuICAgICAgICAgICAgPHN0cm9uZz5RdWFydGVybWFzdGVyIFRpcDo8L3N0cm9uZz4gUmVmaWxsIEZyZXNod2F0ZXIgYXQgZXZlcnkgQWJ1bmRhbnQgcG9ydCwgdXBncmFkZSB5b3VyIFRhbmtlcnMgYXQgTmFuamluZy9NYWxhY2NhL0NhbGljdXQsIGFuZCB3YWl0IGZvciB0aGUgTm9ydGhlYXN0IG9yIFNvdXRod2VzdCBNb25zb29uIHRhaWx3aW5kIGJlZm9yZSBjcm9zc2luZyBvcGVuIG9jZWFuIVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmVzdGFydFwiIGNsYXNzPVwic3RhcnQtY3RhXCIgdHlwZT1cImJ1dHRvblwiPlJlc3RhcnQgRXhwZWRpdGlvbjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJpbmRUaXRsZUV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXN0YXJ0LWV4cGVkaXRpb24nKTtcbiAgICBzdGFydEJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3RXhwZWRpdGlvbigpO1xuICAgICAgdGhpcy5zY2VuZS5jZW50ZXJPblBvcnQoJ2Z1emhvdScsIGZhbHNlKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEh1ZEV2ZW50cyhzdDogRmxlZXRTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHVubG9ja0F1ZGlvID0gKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgfTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLW1vbnNvb24taW5mbycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICBpZiAoIXN0LnNlZW5Db25jZXB0cy5pbmNsdWRlcygnbW9uc29vbl9jYWxlbmRhcicpKSB7XG4gICAgICAgIHRoaXMuc2ltLnRyaWdnZXJDb25jZXB0KCdtb25zb29uX2NhbGVuZGFyJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLm9wZW5Nb2RhbCA9ICdnbG9zc2FyeSc7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1zY2hvbGFycycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLm9wZW5Nb2RhbCA9ICdzY2hvbGFycyc7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tZ2xvc3NhcnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5vcGVuTW9kYWwgPSAnZ2xvc3NhcnknO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2ltLnNldE11dGVkKG11dGVkKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXpvb20taW4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnpvb21CeSgwLjE4KTtcbiAgICB9KTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi16b29tLW91dCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuem9vbUJ5KC0wLjE4KTtcbiAgICB9KTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1jZW50ZXItZmxlZXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmNlbnRlck9uRmxlZXQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXR1dC1uZXh0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLmFkdmFuY2VUdXRvcmlhbCgpO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXR1dC1za2lwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1yZWZpbGwtd2F0ZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0ucmVmaWxsRnJlc2h3YXRlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tdHJpYnV0ZS1zZWFsJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLmNvbGxlY3RUcmlidXRlU2VhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tdXBncmFkZS10YW5rZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0udXBncmFkZVRhbmtlcnMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXdhaXQtbW9udGgnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0ud2FpdEZvck1vbnNvb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXNldC1zYWlsJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0Vm95YWdlKHN0LnNlbGVjdGVkUG9ydElkKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsKCcuYnRuLXRyYWRlJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICAgIGNvbnN0IG9mZmVySWQgPSBidG4uZ2V0QXR0cmlidXRlKCdkYXRhLW9mZmVyJyk7XG4gICAgICAgIGlmIChvZmZlcklkKSB0aGlzLnNpbS5leGVjdXRlVHJhZGUob2ZmZXJJZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWRpc21pc3MtY29uY2VwdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbCgnLmJ0bi1ldmVudC1jaG9pY2UnKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY2hvaWNlSWQgPSBidG4uZ2V0QXR0cmlidXRlKCdkYXRhLWNob2ljZScpO1xuICAgICAgICBpZiAoY2hvaWNlSWQpIHRoaXMuc2ltLnJlc29sdmVFdmVudENob2ljZShjaG9pY2VJZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsKCcuYnRuLWFzc2lnbi1zY2hvbGFyJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHNjSWQgPSBidG4uZ2V0QXR0cmlidXRlKCdkYXRhLXNjaG9sYXInKSBhcyBGbGVldFN0YXRlWydhY3RpdmVTY2hvbGFyJ107XG4gICAgICAgIGlmIChzY0lkKSB7XG4gICAgICAgICAgdGhpcy5zaW0uc2V0U2Nob2xhcihzY0lkKTtcbiAgICAgICAgICB0aGlzLm9wZW5Nb2RhbCA9ICdub25lJztcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWNsb3NlLW1vZGFsJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5vcGVuTW9kYWwgPSAnbm9uZSc7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcmVzdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLm9wZW5Nb2RhbCA9ICdub25lJztcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3RXhwZWRpdGlvbigpO1xuICAgICAgdGhpcy5zY2VuZS5jZW50ZXJPblBvcnQoJ25hbmppbmcnLCBmYWxzZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGVzY2FwZUh0bWwoc3RyOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiBzdHJcbiAgICAgIC5yZXBsYWNlKC8mL2csICcmYW1wOycpXG4gICAgICAucmVwbGFjZSgvPC9nLCAnJmx0OycpXG4gICAgICAucmVwbGFjZSgvPi9nLCAnJmd0OycpXG4gICAgICAucmVwbGFjZSgvXCIvZywgJyZxdW90OycpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFFM0QsZUFBTztBQUFBLE1BQ1Q7QUFTQSxlQUFTLFdBQVcsU0FBUyxLQUFLO0FBQ2hDLFlBQUksRUFBRSxRQUFRLGlCQUFpQixFQUFHLFNBQVEsVUFBVSxJQUFJLE9BQU87QUFBQSxZQUMxRCxRQUFPLFFBQVEsUUFBUSxHQUFHO0FBQUEsTUFDakM7QUFTQSxlQUFTQSxnQkFBZTtBQUN0QixhQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGFBQUssZUFBZTtBQUFBLE1BQ3RCO0FBU0EsTUFBQUEsY0FBYSxVQUFVLGFBQWEsU0FBUyxhQUFhO0FBQ3hELFlBQUksUUFBUSxDQUFDLEdBQ1QsUUFDQTtBQUVKLFlBQUksS0FBSyxpQkFBaUIsRUFBRyxRQUFPO0FBRXBDLGFBQUssUUFBUyxTQUFTLEtBQUssU0FBVTtBQUNwQyxjQUFJLElBQUksS0FBSyxRQUFRLElBQUksRUFBRyxPQUFNLEtBQUssU0FBUyxLQUFLLE1BQU0sQ0FBQyxJQUFJLElBQUk7QUFBQSxRQUN0RTtBQUVBLFlBQUksT0FBTyx1QkFBdUI7QUFDaEMsaUJBQU8sTUFBTSxPQUFPLE9BQU8sc0JBQXNCLE1BQU0sQ0FBQztBQUFBLFFBQzFEO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUsWUFBWSxTQUFTLFVBQVUsT0FBTztBQUMzRCxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsV0FBVyxLQUFLLFFBQVEsR0FBRztBQUUvQixZQUFJLENBQUMsU0FBVSxRQUFPLENBQUM7QUFDdkIsWUFBSSxTQUFTLEdBQUksUUFBTyxDQUFDLFNBQVMsRUFBRTtBQUVwQyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxTQUFTLFFBQVEsS0FBSyxJQUFJLE1BQU0sQ0FBQyxHQUFHLElBQUksR0FBRyxLQUFLO0FBQ2xFLGFBQUcsQ0FBQyxJQUFJLFNBQVMsQ0FBQyxFQUFFO0FBQUEsUUFDdEI7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxnQkFBZ0IsU0FBUyxjQUFjLE9BQU87QUFDbkUsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRLE9BQ2hDLFlBQVksS0FBSyxRQUFRLEdBQUc7QUFFaEMsWUFBSSxDQUFDLFVBQVcsUUFBTztBQUN2QixZQUFJLFVBQVUsR0FBSSxRQUFPO0FBQ3pCLGVBQU8sVUFBVTtBQUFBLE1BQ25CO0FBU0EsTUFBQUEsY0FBYSxVQUFVLE9BQU8sU0FBUyxLQUFLLE9BQU8sSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO0FBQ3JFLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsS0FBSyxRQUFRLEdBQUcsRUFBRyxRQUFPO0FBRS9CLFlBQUksWUFBWSxLQUFLLFFBQVEsR0FBRyxHQUM1QixNQUFNLFVBQVUsUUFDaEIsTUFDQTtBQUVKLFlBQUksVUFBVSxJQUFJO0FBQ2hCLGNBQUksVUFBVSxLQUFNLE1BQUssZUFBZSxPQUFPLFVBQVUsSUFBSSxRQUFXLElBQUk7QUFFNUUsa0JBQVEsS0FBSztBQUFBLFlBQ1gsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsT0FBTyxHQUFHO0FBQUEsWUFDckQsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxFQUFFLEdBQUc7QUFBQSxZQUN6RCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDN0QsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDakUsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUNyRSxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsVUFDM0U7QUFFQSxlQUFLLElBQUksR0FBRyxPQUFPLElBQUksTUFBTSxNQUFLLENBQUMsR0FBRyxJQUFJLEtBQUssS0FBSztBQUNsRCxpQkFBSyxJQUFJLENBQUMsSUFBSSxVQUFVLENBQUM7QUFBQSxVQUMzQjtBQUVBLG9CQUFVLEdBQUcsTUFBTSxVQUFVLFNBQVMsSUFBSTtBQUFBLFFBQzVDLE9BQU87QUFDTCxjQUFJLFNBQVMsVUFBVSxRQUNuQjtBQUVKLGVBQUssSUFBSSxHQUFHLElBQUksUUFBUSxLQUFLO0FBQzNCLGdCQUFJLFVBQVUsQ0FBQyxFQUFFLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxDQUFDLEVBQUUsSUFBSSxRQUFXLElBQUk7QUFFbEYsb0JBQVEsS0FBSztBQUFBLGNBQ1gsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsT0FBTztBQUFHO0FBQUEsY0FDcEQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQUc7QUFBQSxjQUN4RCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUksRUFBRTtBQUFHO0FBQUEsY0FDNUQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLElBQUksRUFBRTtBQUFHO0FBQUEsY0FDaEU7QUFDRSxvQkFBSSxDQUFDLEtBQU0sTUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDN0QsdUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsZ0JBQzNCO0FBRUEsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsTUFBTSxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUk7QUFBQSxZQUNwRDtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFXQSxNQUFBQSxjQUFhLFVBQVUsS0FBSyxTQUFTLEdBQUcsT0FBTyxJQUFJLFNBQVM7QUFDMUQsZUFBTyxZQUFZLE1BQU0sT0FBTyxJQUFJLFNBQVMsS0FBSztBQUFBLE1BQ3BEO0FBV0EsTUFBQUEsY0FBYSxVQUFVLE9BQU8sU0FBUyxLQUFLLE9BQU8sSUFBSSxTQUFTO0FBQzlELGVBQU8sWUFBWSxNQUFNLE9BQU8sSUFBSSxTQUFTLElBQUk7QUFBQSxNQUNuRDtBQVlBLE1BQUFBLGNBQWEsVUFBVSxpQkFBaUIsU0FBUyxlQUFlLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDeEYsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxLQUFLLFFBQVEsR0FBRyxFQUFHLFFBQU87QUFDL0IsWUFBSSxDQUFDLElBQUk7QUFDUCxxQkFBVyxNQUFNLEdBQUc7QUFDcEIsaUJBQU87QUFBQSxRQUNUO0FBRUEsWUFBSSxZQUFZLEtBQUssUUFBUSxHQUFHO0FBRWhDLFlBQUksVUFBVSxJQUFJO0FBQ2hCLGNBQ0UsVUFBVSxPQUFPLE9BQ2hCLENBQUMsUUFBUSxVQUFVLFVBQ25CLENBQUMsV0FBVyxVQUFVLFlBQVksVUFDbkM7QUFDQSx1QkFBVyxNQUFNLEdBQUc7QUFBQSxVQUN0QjtBQUFBLFFBQ0YsT0FBTztBQUNMLG1CQUFTLElBQUksR0FBRyxTQUFTLENBQUMsR0FBRyxTQUFTLFVBQVUsUUFBUSxJQUFJLFFBQVEsS0FBSztBQUN2RSxnQkFDRSxVQUFVLENBQUMsRUFBRSxPQUFPLE1BQ25CLFFBQVEsQ0FBQyxVQUFVLENBQUMsRUFBRSxRQUN0QixXQUFXLFVBQVUsQ0FBQyxFQUFFLFlBQVksU0FDckM7QUFDQSxxQkFBTyxLQUFLLFVBQVUsQ0FBQyxDQUFDO0FBQUEsWUFDMUI7QUFBQSxVQUNGO0FBS0EsY0FBSSxPQUFPLE9BQVEsTUFBSyxRQUFRLEdBQUcsSUFBSSxPQUFPLFdBQVcsSUFBSSxPQUFPLENBQUMsSUFBSTtBQUFBLGNBQ3BFLFlBQVcsTUFBTSxHQUFHO0FBQUEsUUFDM0I7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxxQkFBcUIsU0FBUyxtQkFBbUIsT0FBTztBQUM3RSxZQUFJO0FBRUosWUFBSSxPQUFPO0FBQ1QsZ0JBQU0sU0FBUyxTQUFTLFFBQVE7QUFDaEMsY0FBSSxLQUFLLFFBQVEsR0FBRyxFQUFHLFlBQVcsTUFBTSxHQUFHO0FBQUEsUUFDN0MsT0FBTztBQUNMLGVBQUssVUFBVSxJQUFJLE9BQU87QUFDMUIsZUFBSyxlQUFlO0FBQUEsUUFDdEI7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQUtBLE1BQUFBLGNBQWEsVUFBVSxNQUFNQSxjQUFhLFVBQVU7QUFDcEQsTUFBQUEsY0FBYSxVQUFVLGNBQWNBLGNBQWEsVUFBVTtBQUs1RCxNQUFBQSxjQUFhLFdBQVc7QUFLeEIsTUFBQUEsY0FBYSxlQUFlQTtBQUs1QixVQUFJLGdCQUFnQixPQUFPLFFBQVE7QUFDakMsZUFBTyxVQUFVQTtBQUFBLE1BQ25CO0FBQUE7QUFBQTs7O0FDL1VBLE1BQUFDLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjs7O0FDRVosTUFBTSxjQUFjO0FBQ3BCLE1BQU0sZUFBZTtBQVlyQixNQUFNLGFBQWdDO0FBQUEsSUFDM0M7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVUsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDNUIsUUFBUTtBQUFBLFFBQ04sQ0FBQyxNQUFNLENBQUM7QUFBQSxRQUFHLENBQUMsTUFBTSxDQUFDO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDMUQsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDOUQsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDOUQsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDOUQsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDOUQsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sVUFBVSxFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxNQUM1QixRQUFRO0FBQUEsUUFDTixDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sSUFBSTtBQUFBLFFBQUcsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUNoRSxDQUFDLE1BQU0sSUFBSTtBQUFBLFFBQUcsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLE1BQ3JEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVUsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDN0IsUUFBUTtBQUFBLFFBQ04sQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUFHLENBQUMsTUFBTSxJQUFJO0FBQUEsUUFBRyxDQUFDLE1BQU0sSUFBSTtBQUFBLFFBQUcsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUNyRCxDQUFDLE1BQU0sSUFBSTtBQUFBLFFBQUcsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUFHLENBQUMsTUFBTSxJQUFJO0FBQUEsUUFBRyxDQUFDLE1BQU0sSUFBSTtBQUFBLE1BQ3ZEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVUsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDNUIsUUFBUTtBQUFBLFFBQ04sQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUNqRCxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsTUFDdEM7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sVUFBVSxFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxNQUM1QixRQUFRO0FBQUEsUUFDTixDQUFDLEtBQUssQ0FBQztBQUFBLFFBQUcsQ0FBQyxNQUFNLENBQUM7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUN6RCxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUM5RCxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUM3RCxDQUFDLEtBQUssR0FBRztBQUFBLFFBQUcsQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUFHLENBQUMsS0FBSyxHQUFHO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sVUFBVSxFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxNQUM1QixRQUFRO0FBQUEsUUFDTixDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUFHLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFBRyxDQUFDLE1BQU0sR0FBRztBQUFBLFFBQUcsQ0FBQyxNQUFNLEdBQUc7QUFBQSxNQUNoRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixVQUFVLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLE1BQzNCLFFBQVE7QUFBQSxRQUNOLENBQUMsS0FBSyxDQUFDO0FBQUEsUUFBRyxDQUFDLEtBQUssQ0FBQztBQUFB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QUksYUFBYSxhQUFhLEdBQUc7QUFBQSxJQUNyRCxFQUFFLE1BQU0sWUFBWSxJQUFJLFVBQVUsYUFBYSxJQUFJLFlBQVksS0FBSztBQUFBLElBQ3BFLEVBQUUsTUFBTSxhQUFhLElBQUksVUFBVSxhQUFhLElBQUksWUFBWSxLQUFLO0FBQUE7QUFBQSxJQUdyRSxFQUFFLE1BQU0sVUFBVSxJQUFJLGFBQWEsYUFBYSxJQUFJO0FBQUEsSUFDcEQsRUFBRSxNQUFNLFVBQVUsSUFBSSxVQUFVLGFBQWEsSUFBSSxZQUFZLEtBQUs7QUFBQSxJQUNsRSxFQUFFLE1BQU0sVUFBVSxJQUFJLFdBQVcsYUFBYSxJQUFJLFlBQVksS0FBSztBQUFBLElBQ25FLEVBQUUsTUFBTSxhQUFhLElBQUksV0FBVyxhQUFhLEtBQUssWUFBWSxLQUFLO0FBQUEsSUFDdkUsRUFBRSxNQUFNLFVBQVUsSUFBSSxXQUFXLGFBQWEsSUFBSSxZQUFZLElBQUk7QUFBQSxJQUNsRSxFQUFFLE1BQU0sVUFBVSxJQUFJLFlBQVksYUFBYSxJQUFJLFlBQVksS0FBSztBQUFBLElBQ3BFLEVBQUUsTUFBTSxXQUFXLElBQUksYUFBYSxhQUFhLElBQUksWUFBWSxLQUFLO0FBQUEsSUFDdEUsRUFBRSxNQUFNLFdBQVcsSUFBSSxXQUFXLGFBQWEsS0FBSyxZQUFZLEtBQUs7QUFBQSxJQUNyRSxFQUFFLE1BQU0sYUFBYSxJQUFJLFNBQVMsYUFBYSxJQUFJLFlBQVksS0FBSztBQUFBLElBQ3BFLEVBQUUsTUFBTSxTQUFTLElBQUksWUFBWSxhQUFhLElBQUk7QUFBQSxJQUNsRCxFQUFFLE1BQU0sV0FBVyxJQUFJLFdBQVcsYUFBYSxLQUFLLFlBQVksS0FBSztBQUFBLElBQ3JFLEVBQUUsTUFBTSxXQUFXLElBQUksU0FBUyxhQUFhLElBQUksWUFBWSxJQUFJO0FBQUE7QUFBQSxJQUdqRSxFQUFFLE1BQU0sV0FBVyxJQUFJLGNBQWMsYUFBYSxJQUFJLFlBQVksS0FBSztBQUFBLElBQ3ZFLEVBQUUsTUFBTSxXQUFXLElBQUksZ0JBQWdCLGFBQWEsS0FBSyxZQUFZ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Q25CLENBQUM7QUFFRCxVQUFNLE1BQU0sSUFBSSxjQUFjLFFBQVEsS0FBSyxPQUFPLFVBQVU7QUFHNUQsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixjQUFNLEtBQUssSUFBSTtBQUNmLGNBQU0sTUFBTSxXQUFXLGdCQUFnQjtBQUN2QyxlQUFPO0FBQUEsVUFDTCxRQUFRLEdBQUc7QUFBQSxVQUNYLE9BQU8sR0FBRztBQUFBLFVBQ1YsT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssR0FBRyxTQUFTLEVBQUUsQ0FBQztBQUFBLFVBQzVDLFFBQVEsRUFBRSxHQUFHLElBQUksR0FBRyxHQUFHLElBQUksR0FBRyxRQUFRLEdBQUcsY0FBYztBQUFBLFVBQ3ZELE9BQU8sR0FBRztBQUFBLFVBQ1YsU0FBUyxHQUFHO0FBQUEsVUFDWixRQUFRLEdBQUc7QUFBQSxVQUNYLGNBQWMsR0FBRyxhQUFhO0FBQUEsVUFDOUIsbUJBQW1CLEdBQUc7QUFBQSxVQUN0QixPQUFPLEdBQUc7QUFBQSxVQUNWLE1BQU0sR0FBRztBQUFBLFVBQ1QsY0FBYyxHQUFHO0FBQUEsVUFDakIsV0FBVyxHQUFHLGlCQUFpQjtBQUFBLFFBQ2pDO0FBQUEsTUFDRjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLE9BQU8sSUFBSTtBQUNqQixZQUFJLFlBQVksS0FBSyxJQUFJLEdBQUcsT0FBTztBQUNuQyxlQUFPLFlBQVksR0FBRztBQUNwQixnQkFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLFNBQVM7QUFDbkMsY0FBSSxPQUFPLEVBQUU7QUFDYix1QkFBYTtBQUFBLFFBQ2Y7QUFDQSxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxNQUFNO0FBQUEsTUFDWjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLG1CQUFtQjtBQUN2QixtQkFBVyxhQUFhLFdBQVcsSUFBSTtBQUFBLE1BQ3pDO0FBQUEsTUFDQSxXQUFXLFFBQWdCO0FBQ3pCLFlBQUksV0FBVyxNQUFNO0FBQUEsTUFDdkI7QUFBQSxNQUNBLE9BQU8sUUFBZ0I7QUFDckIsZUFBTyxJQUFJLFlBQVksTUFBTTtBQUFBLE1BQy9CO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxlQUFPLElBQUk7QUFBQSxNQUNiO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
