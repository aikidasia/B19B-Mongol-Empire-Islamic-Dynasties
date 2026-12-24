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

  // ../tmp/pf-build-phaser-shim-7vyfuT/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-7vyfuT/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/mapData.ts
  var BEACON_LINES = [
    {
      id: "crimson",
      name: "Line 1 \u2022 Crimson",
      region: "Hamgyeong (Northeast)",
      colorHex: "#c83e37",
      colorNum: 13123127,
      originNodeId: "o_crimson"
    },
    {
      id: "azure",
      name: "Line 2 \u2022 Azure",
      region: "Gyeongsang (Southeast)",
      colorHex: "#28629e",
      colorNum: 2646686,
      originNodeId: "o_azure"
    },
    {
      id: "gold",
      name: "Line 3 \u2022 Gold",
      region: "Pyeongan Inland (North)",
      colorHex: "#c98a18",
      colorNum: 13208088,
      originNodeId: "o_gold"
    },
    {
      id: "jade",
      name: "Line 4 \u2022 Jade",
      region: "Yellow Sea Coast (Northwest)",
      colorHex: "#248264",
      colorNum: 2392676,
      originNodeId: "o_jade"
    },
    {
      id: "violet",
      name: "Line 5 \u2022 Violet",
      region: "Jeolla (Southwest)",
      colorHex: "#793f99",
      colorNum: 7946137,
      originNodeId: "o_violet"
    }
  ];
  var BEACON_LINE_MAP = Object.fromEntries(
    BEACON_LINES.map((l) => [l.id, l])
  );
  var GRAPH_NODES = [
    // Capital
    {
      id: "namsan",
      name: "Namsan (Hanyang)",
      kind: "capital",
      u: 0.475,
      v: 0.535,
      neighbors: ["r_ne2", "r_n2", "r_nw2", "r_se2", "r_sw2"],
      provinceId: "g_hanyang"
    },
    // 5 Border/Coastal Origin Stations
    {
      id: "o_crimson",
      name: "Gyeongheung Frontier",
      kind: "origin",
      lineId: "crimson",
      u: 0.618,
      v: 0.11,
      neighbors: ["r_ne1"],
      provinceId: "g_hamgyeong"
    },
    {
      id: "o_gold",
      name: "Ganggye Border",
      kind: "origin",
      lineId: "gold",
      u: 0.488,
      v: 0.165,
      neighbors: ["r_n1"],
      provinceId: "g_pyeongan"
    },
    {
      id: "o_jade",
      name: "Uiju Coast",
      kind: "origin",
      lineId: "jade",
      u: 0.376,
      v: 0.285,
      neighbors: ["r_nw1"],
      provinceId: "g_pyeongan"
    },
    {
      id: "o_azure",
      name: "Dongnae Port",
      kind: "origin",
      lineId: "azure",
      u: 0.595,
      v: 0.798,
      neighbors: ["r_se1"],
      provinceId: "g_gyeongsang"
    },
    {
      id: "o_violet",
      name: "Suncheon Coast",
      kind: "origin",
      lineId: "violet",
      u: 0.458,
      v: 0.862,
      neighbors: ["r_sw1"],
      provinceId: "g_jeolla"
    },
    // 10 Mountain Relay Nodes
    {
      id: "r_ne1",
      name: "Hamheung Ridge",
      kind: "relay",
      u: 0.556,
      v: 0.258,
      neighbors: ["o_crimson", "r_ne2", "r_n1"],
      // 2-arm relay: [0,1]=south to r_ne2, [0,2]=west to r_n1, [1,2]=bridge
      rotations: [
        [0, 1],
        [0, 2],
        [1, 2]
      ],
      defaultRotation: 0,
      provinceId: "g_hamgyeong"
    },
    {
      id: "r_ne2",
      name: "Cheorwon Pass",
      kind: "relay",
      u: 0.542,
      v: 0.432,
      neighbors: ["r_ne1", "r_n2", "r_se1", "namsan"],
      // 3-arm T-junction: connects 3 of 4 neighbors
      rotations: [
        [0, 2, 3],
        // r_ne1 + r_se1 -> namsan (default primary)
        [0, 1, 3],
        // r_ne1 + r_n2 -> namsan
        [1, 2, 3],
        // r_n2 + r_se1 -> namsan
        [0, 1, 2]
        // bypasses namsan (disconnected!)
      ],
      defaultRotation: 0,
      provinceId: "g_hanyang"
    },
    {
      id: "r_n1",
      name: "Myohyang Peak",
      kind: "relay",
      u: 0.478,
      v: 0.302,
      neighbors: ["o_gold", "r_ne1", "r_nw1", "r_n2"],
      rotations: [
        [0, 1, 3],
        // o_gold + r_ne1 -> r_n2
        [0, 2, 3],
        // o_gold + r_nw1 -> r_n2
        [1, 2, 3],
        // r_ne1 + r_nw1 -> r_n2
        [0, 1, 2]
        // north ring only (off south!)
      ],
      defaultRotation: 0,
      provinceId: "g_pyeongan"
    },
    {
      id: "r_n2",
      name: "Gaeseong Gate",
      kind: "relay",
      u: 0.46,
      v: 0.415,
      neighbors: ["r_n1", "r_ne2", "r_nw1", "namsan"],
      rotations: [
        [0, 2, 3],
        // r_n1 + r_nw1 -> namsan
        [0, 1, 3],
        // r_n1 + r_ne2 -> namsan
        [1, 2, 3],
        // r_ne2 + r_nw1 -> namsan
        [0, 1, 2]
        // off namsan
      ],
      defaultRotation: 0,
      provinceId: "g_hanyang"
    },
    {
      id: "r_nw1",
      name: "Pyeongyang Bluff",
      kind: "relay",
      u: 0.404,
      v: 0.392,
      neighbors: ["o_jade", "r_n1", "r_n2", "r_nw2"],
      rotations: [
        [0, 2, 3],
        // o_jade + r_n2 -> r_nw2
        [0, 1, 3],
        // o_jade + r_n1 -> r_nw2
        [0, 1, 2],
        // o_jade -> r_n2 (bypass r_nw2)
        [1, 2, 3]
        // off o_jade
      ],
      defaultRotation: 0,
      provinceId: "g_pyeongan"
    },
    {
      id: "r_nw2",
      name: "Haeju Point",
      kind: "relay",
      u: 0.398,
      v: 0.528,
      neighbors: ["r_nw1", "r_sw2", "namsan"],
      rotations: [
        [0, 2],
        // r_nw1 -> namsan
        [1, 2],
        // r_sw2 -> namsan
        [0, 1]
        // off namsan
      ],
      defaultRotation: 0,
      provinceId: "g_pyeongan"
    },
    {
      id: "r_se1",
      name: "Andong Peak",
      kind: "relay",
      u: 0.576,
      v: 0.652,
      neighbors: ["o_azure", "r_se2", "r_ne2"],
      rotations: [
        [0, 1],
        // o_azure -> r_se2
        [0, 2],
        // o_azure -> r_ne2 (fog bypass!)
        [1, 2]
        // off o_azure
      ],
      defaultRotation: 0,
      provinceId: "g_gyeongsang"
    },
    {
      id: "r_se2",
      name: "Joryeong Pass",
      kind: "relay",
      u: 0.522,
      v: 0.642,
      neighbors: ["r_se1", "r_sw1", "r_sw2", "namsan"],
      rotations: [
        [0, 1, 3],
        // r_se1 + r_sw1 -> namsan
        [0, 2, 3],
        // r_se1 + r_sw2 -> namsan
        [1, 2, 3],
        // r_sw1 + r_sw2 -> namsan
        [0, 1, 2]
        // off namsan
      ],
      defaultRotation: 0,
      provinceId: "g_gyeongsang"
    },
    {
      id: "r_sw1",
      name: "Jeonju Ridge",
      kind: "relay",
      u: 0.464,
      v: 0.748,
      neighbors: ["o_violet", "r_sw2", "r_se2"],
      rotations: [
        [0, 1],
        // o_violet -> r_sw2
        [0, 2],
        // o_violet -> r_se2 (bypass r_sw2!)
        [1, 2]
        // off o_violet
      ],
      defaultRotation: 0,
      provinceId: "g_jeolla"
    },
    {
      id: "r_sw2",
      name: "Gongju Hill",
      kind: "relay",
      u: 0.428,
      v: 0.635,
      neighbors: ["r_sw1", "r_nw2", "r_se2", "namsan"],
      rotations: [
        [0, 2, 3],
        // r_sw1 + r_se2 -> namsan
        [0, 1, 3],
        // r_sw1 + r_nw2 -> namsan
        [1, 2, 3],
        // r_nw2 + r_se2 -> namsan
        [0, 1, 2]
        // off namsan
      ],
      defaultRotation: 0,
      provinceId: "g_jeolla"
    }
  ];
  var GRAPH_NODE_MAP = Object.fromEntries(
    GRAPH_NODES.map((n) => [n.id, n])
  );
  var GRANARIES = [
    {
      id: "g_hamgyeong",
      name: "Hamgyeong Uichang",
      province: "Hamgyeong (NE)",
      u: 0.632,
      v: 0.258,
      maxGrain: 120,
      startGrain: 38,
      baseDemand: 18,
      connectedGranaries: ["g_hanyang", "g_pyeongan"],
      isCoastalPort: false
    },
    {
      id: "g_pyeongan",
      name: "Pyeongan Uichang",
      province: "Pyeongan (NW)",
      u: 0.335,
      v: 0.398,
      maxGrain: 120,
      startGrain: 58,
      baseDemand: 18,
      connectedGranaries: ["g_hanyang", "g_hamgyeong"],
      isCoastalPort: false
    },
    {
      id: "g_hanyang",
      name: "Hanyang Central",
      province: "Gyeonggi (Capital)",
      u: 0.588,
      v: 0.53,
      maxGrain: 150,
      startGrain: 78,
      baseDemand: 20,
      connectedGranaries: ["g_hamgyeong", "g_pyeongan", "g_gyeongsang", "g_jeolla"],
      isCoastalPort: false
    },
    {
      id: "g_gyeongsang",
      name: "Gyeongsang Uichang",
      province: "Gyeongsang (SE)",
      u: 0.642,
      v: 0.722,
      maxGrain: 140,
      startGrain: 86,
      baseDemand: 16,
      connectedGranaries: ["g_hanyang", "g_jeolla"],
      isCoastalPort: true
    },
    {
      id: "g_jeolla",
      name: "Jeolla Uichang",
      province: "Jeolla (SW)",
      u: 0.388,
      v: 0.798,
      maxGrain: 140,
      startGrain: 90,
      baseDemand: 16,
      connectedGranaries: ["g_hanyang", "g_gyeongsang"],
      isCoastalPort: true
    }
  ];
  var GRANARY_MAP = Object.fromEntries(
    GRANARIES.map((g) => [g.id, g])
  );
  var MONTHS = [
    {
      month: 1,
      seasonName: "Late Winter",
      lunarLabel: "Month 1 \u2022 First Watch",
      isHarvest: false,
      nightDurationSec: 120,
      fogNodes: [],
      raidNodes: [],
      // Gentle onboarding: 3 lines already close, 3 quick rotations complete all 5!
      scrambleRotations: {
        r_ne1: 2,
        // 1 click to align Crimson! (Tutorial target)
        r_se1: 2,
        // 1 click to align Azure
        r_sw1: 2
        // 1 click to align Violet
      },
      introPopupId: "intro_bongsu"
    },
    {
      month: 2,
      seasonName: "Early Spring",
      lunarLabel: "Month 2 \u2022 Lean Spring Begins",
      isHarvest: false,
      nightDurationSec: 105,
      fogNodes: [],
      raidNodes: [],
      scrambleRotations: {
        r_ne2: 3,
        r_n1: 3,
        r_nw1: 3,
        r_se2: 3,
        r_sw2: 3
      },
      introPopupId: "intro_rations"
    },
    {
      month: 3,
      seasonName: "Mid Spring (Boritgogae)",
      lunarLabel: "Month 3 \u2022 Mountain Fog",
      isHarvest: false,
      nightDurationSec: 110,
      fogNodes: ["r_ne2"],
      // Forces Crimson to reroute west via r_ne1 -> r_n1 -> r_n2 -> namsan!
      raidNodes: [],
      scrambleRotations: {
        r_ne1: 0,
        // needs 1 click to point west to r_n1
        r_n1: 1,
        // needs click to include r_ne1 + o_gold -> r_n2
        r_n2: 3,
        r_se1: 2,
        r_sw1: 2
      },
      introPopupId: "intro_fog"
    },
    {
      month: 4,
      seasonName: "Late Spring",
      lunarLabel: "Month 4 \u2022 Coastal Trade",
      isHarvest: false,
      nightDurationSec: 105,
      fogNodes: ["r_se2"],
      // Forces Azure to reroute north via r_se1 -> r_ne2 -> namsan!
      raidNodes: [],
      scrambleRotations: {
        r_se1: 0,
        // needs 1 click to route north to r_ne2
        r_ne2: 1,
        // needs click to connect r_ne1 + r_se1 -> namsan
        r_nw2: 2,
        r_sw2: 3,
        r_n2: 3
      },
      tradeOffer: {
        id: "trade_m4",
        title: "Dongnae Maritime Grain Convoy",
        fromProvinceName: "Coastal Merchants",
        toGranaryId: "g_hamgyeong",
        grainGain: 40,
        costLabel: "20 Grain from Jeolla",
        grainCostFromId: "g_jeolla",
        grainCostAmount: 20
      },
      introPopupId: "intro_trade"
    },
    {
      month: 5,
      seasonName: "Early Summer",
      lunarLabel: "Month 5 \u2022 Bandit Raids",
      isHarvest: false,
      nightDurationSec: 115,
      fogNodes: [],
      raidNodes: ["r_sw2"],
      // Bandits attack Gongju Hill — player can dispatch guards OR reroute via r_sw1 -> r_se2 -> namsan!
      scrambleRotations: {
        r_sw1: 0,
        r_se2: 3,
        r_n1: 3,
        r_nw1: 3,
        r_ne1: 2
      },
      tradeOffer: {
        id: "trade_m5",
        title: "Southern River Barge Relief",
        fromProvinceName: "Gyeongsang Guild",
        toGranaryId: "g_pyeongan",
        grainGain: 35,
        costLabel: "6 Stability (Royal Voucher)",
        stabilityCost: 6
      },
      introPopupId: "intro_raids"
    },
    {
      month: 6,
      seasonName: "Summer Harvest",
      lunarLabel: "Month 6 \u2022 Final Watch & Harvest",
      isHarvest: true,
      nightDurationSec: 120,
      fogNodes: ["r_nw2"],
      // Jade reroutes via r_nw1 -> r_n2 -> namsan
      raidNodes: ["r_ne2"],
      // Crimson reroutes via r_ne1 -> r_n1 -> r_n2 -> namsan (or player clears raid!)
      scrambleRotations: {
        r_nw1: 3,
        r_ne1: 0,
        r_n1: 3,
        r_n2: 3,
        r_se1: 2,
        r_sw1: 2
      },
      harvestBonusPerGranary: 35,
      introPopupId: "intro_harvest"
    }
  ];
  var EDU_POPUPS = {
    intro_bongsu: {
      id: "intro_bongsu",
      tag: "Royal Secretariat Briefing \u2022 Month 1",
      title: "Bongsu \u2014 The Five-Line Beacon System",
      body: "Welcome, Royal Secretariat Officer! Each night, five signal fire lines carry an all-clear message from Korea\u2019s borders to Namsan in Hanyang (the capital). Tap or click any stone relay tower to rotate its signal arms until all 5 colored lines connect to Namsan.",
      vocab: "Bongsu (\uBD09\uC218) = Signal Fire Towers. Hanyang (\uD55C\uC591) = The Joseon capital city (modern-day Seoul), crowned by Mount Namsan.",
      realWorld: "Just like modern fiber-optic networks and emergency alert towers, Bongsu relay chains could send a message across the entire peninsula in just a few hours."
    },
    intro_rations: {
      id: "intro_rations",
      tag: "Resource Management \u2022 Month 2",
      title: "Uichang Granaries & Daily Ration Caps",
      body: "Winter rice stores are shrinking! Each month, every province consumes grain from its Uichang relief granary. Use the Ration Cap bar at the bottom to balance food supply and public morale: Strict saves grain (-30% use) but lowers Stability; Generous boosts Stability but uses more grain.",
      vocab: 'Uichang (\uC758\uCC3D) = State Relief Granaries that lent grain to families in spring and refilled at harvest. Boritgogae = "Barley Hump," the lean spring weeks before new crops ripen.',
      realWorld: "Setting ration caps is just like household budgeting or city water conservation\u2014adjusting daily usage early prevents an emergency shortage later."
    },
    intro_fog: {
      id: "intro_fog",
      tag: "Weather Hazard \u2022 Month 3",
      title: "Heavy Mountain Fog Blocks Signals!",
      body: "Dense spring mist has blanketed Cheorwon Pass! Signals cannot pass through a fogged tower. Rotate neighboring mountain relays to reroute the Crimson beacon west through the northern ridge so it still reaches Namsan.",
      vocab: "Alternate Relay Path = A backup route connecting two stations when the main mountain pass is blocked by weather.",
      realWorld: "Internet routers and airline dispatchers do this every second: when a storm or outage blocks one hub, traffic automatically reroutes through backup nodes."
    },
    intro_trade: {
      id: "intro_trade",
      tag: "Supply Chain Logistics \u2022 Month 4",
      title: "Trade Negotiations & Emergency Rations",
      body: "Coastal provinces like Jeolla and Gyeongsang hold larger rice surpluses than the northern mountains. Click the golden Trade Offer button at the bottom to ship grain north, or click any Uichang granary to transfer sacks and release Emergency Rations if a province runs dangerously low.",
      vocab: "Pre-Positioning = Moving emergency supplies to vulnerable regions BEFORE a shortage hits, rather than waiting for a crisis.",
      realWorld: "Modern disaster relief agencies (like FEMA and food banks) pre-position food and supplies ahead of seasonal storms and use regional trade hubs to balance surpluses."
    },
    intro_raids: {
      id: "intro_raids",
      tag: "Infrastructure Security \u2022 Month 5",
      title: "Bandit Raids Threaten Mountain Relays!",
      body: "Bandits have raided Gongju Hill! A raided station blocks beacon signals and drains nearby granary stores at month\u2019s end. You can either click the raided tower to Dispatch Guards (costs 10 grain from the local granary to restore it) OR reroute the Violet beacon east through Joryeong Pass.",
      vocab: "Infrastructure Resilience = Choosing whether to repair a damaged link directly or route around it to keep critical services running.",
      realWorld: "Power grid engineers and cybersecurity teams face this exact trade-off: isolate and route around a compromised station while dispatching repair crews."
    },
    intro_harvest: {
      id: "intro_harvest",
      tag: "Final Watch \u2022 Month 6",
      title: "Summer Harvest Approaches!",
      body: "The early barley and rice harvest is ready! Survive this final watch by lighting all 5 beacon chains through both coastal fog and a mountain raid while keeping every province fed. Verify the night to celebrate a prosperous harvest!",
      vocab: "Seasonal Cycle = Balancing lean months (high conservation) with harvest months (replenishing reserves for the year ahead).",
      realWorld: "Agriculture, renewable energy grids, and public budgets all plan around seasonal cycles\u2014saving during surplus seasons to stay resilient through lean ones."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Bongsu (Signal Fires)",
      def: "Korea\u2019s historic network of hilltop beacon towers that relayed smoke by day and fire by night across five main lines to Namsan.",
      link: "Real-World Link: Early long-distance telecommunications & redundant network routing."
    },
    {
      term: "Hanyang & Mount Namsan",
      def: "The capital city of Joseon (modern Seoul). Five stone braziers atop Namsan received nightly all-clear signals from all five frontiers.",
      link: "Real-World Link: Central command centers that monitor nationwide infrastructure."
    },
    {
      term: "Uichang (Relief Granaries)",
      def: "State-run grain storehouses built in each province to lend rice during lean spring months and protect communities from famine.",
      link: "Real-World Link: Public food banks, emergency reserves, and disaster preparedness."
    },
    {
      term: "Boritgogae (Lean Spring)",
      def: 'Literally "Barley Hump"\u2014the spring months when winter grain ran low before the summer barley crop could be harvested.',
      link: "Real-World Link: Seasonal budgeting and planning savings ahead of lean periods."
    },
    {
      term: "Daily Consumption Cap",
      def: "A realm-wide policy setting how much grain each province uses per month, trading off food longevity against public morale.",
      link: "Real-World Link: Resource conservation and balancing short-term comfort with long-term security."
    }
  ];

  // src/systems/networkSolver.ts
  function makeEdgeKey(a, b) {
    return a < b ? `${a}|${b}` : `${b}|${a}`;
  }
  function getActivePorts(nodeId, relays) {
    const def = GRAPH_NODE_MAP[nodeId];
    if (!def) return [];
    if (def.kind === "origin" || def.kind === "capital") {
      return def.neighbors;
    }
    const st = relays[nodeId];
    if (!st || st.fogged || st.raided) return [];
    const rotList = def.rotations;
    if (!rotList || rotList.length === 0) return def.neighbors;
    const indices = rotList[st.rotationIndex % rotList.length];
    return indices.map((i) => def.neighbors[i]).filter(Boolean);
  }
  function areMutuallyConnected(a, b, relays) {
    const portsA = getActivePorts(a, relays);
    if (!portsA.includes(b)) return false;
    const portsB = getActivePorts(b, relays);
    return portsB.includes(a);
  }
  function solveSignalNetwork(relays) {
    const litLines = [];
    const edgeLines = {};
    const nodeLines = {};
    for (const line of BEACON_LINES) {
      const start = line.originNodeId;
      const visited = /* @__PURE__ */ new Set([start]);
      const queue = [start];
      if (!nodeLines[start]) nodeLines[start] = [];
      nodeLines[start].push(line.id);
      while (queue.length > 0) {
        const curr = queue.shift();
        if (curr === "namsan") continue;
        const ports = getActivePorts(curr, relays);
        for (const next of ports) {
          if (!areMutuallyConnected(curr, next, relays)) continue;
          const key = makeEdgeKey(curr, next);
          if (!edgeLines[key]) edgeLines[key] = [];
          if (!edgeLines[key].includes(line.id)) {
            edgeLines[key].push(line.id);
          }
          if (!visited.has(next)) {
            visited.add(next);
            if (!nodeLines[next]) nodeLines[next] = [];
            if (!nodeLines[next].includes(line.id)) {
              nodeLines[next].push(line.id);
            }
            queue.push(next);
          }
        }
      }
      if (visited.has("namsan")) {
        litLines.push(line.id);
      }
    }
    return { litLines, edgeLines, nodeLines };
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    controller;
    mapImg;
    routesGfx;
    glowGfx;
    brazierGfx;
    nodeVisuals = {};
    granaryVisuals = {};
    mapTx = { x: 0, y: 0, w: 1280, h: 720, scale: 1 };
    emberParticles = [];
    particleGfx;
    animTime = 0;
    brushFlashTimer = 0;
    lastLitLines = [];
    onResizeBound;
    onStateChangedBound;
    onChainLitBound;
    constructor() {
      super({ key: "MapScene" });
    }
    setController(controller) {
      this.controller = controller;
    }
    preload() {
      this.load.image("korea_map", "assets/backgrounds/korea_map.png");
      this.load.image("namsan_beacon", "assets/sprites/namsan_beacon.png");
      this.load.image("relay_tower", "assets/sprites/relay_tower.png");
      this.load.image("granary", "assets/sprites/granary.png");
      this.load.image("fog_cloud", "assets/sprites/fog_cloud.png");
      this.load.image("bandit_raid", "assets/sprites/bandit_raid.png");
    }
    create() {
      this.nodeVisuals = {};
      this.granaryVisuals = {};
      this.emberParticles = [];
      this.animTime = 0;
      this.cameras.main.setBackgroundColor("#dfd1b4");
      this.mapImg = this.add.image(0, 0, "korea_map").setOrigin(0.5, 0.5).setDepth(0);
      this.routesGfx = this.add.graphics().setDepth(2);
      this.glowGfx = this.add.graphics().setDepth(3);
      for (const def of GRAPH_NODES) {
        const container = this.add.container(0, 0).setDepth(def.kind === "capital" ? 7 : 5);
        const arms = this.add.graphics();
        const ring = this.add.graphics();
        const texKey = def.kind === "capital" ? "namsan_beacon" : "relay_tower";
        const sprite = this.add.image(0, 0, texKey).setOrigin(0.5, 0.55);
        const labelBg = def.kind === "capital" ? "#2c1f16" : "rgba(247, 239, 222, 0.88)";
        const labelColor = def.kind === "capital" ? "#fff7e5" : "#261d16";
        const label = this.add.text(0, 26, def.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: def.kind === "capital" ? "13px" : "11px",
          fontStyle: "bold",
          color: labelColor,
          backgroundColor: labelBg,
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0);
        container.add([arms, ring, sprite, label]);
        if (def.kind === "relay") {
          const hitZone = this.add.circle(0, 0, 30, 16777215, 1e-3).setInteractive({ useHandCursor: true });
          hitZone.on("pointerdown", () => {
            this.controller.rotateNode(def.id);
            this.tweens.add({
              targets: sprite,
              scaleX: sprite.scaleX * 1.15,
              scaleY: sprite.scaleY * 1.15,
              duration: 90,
              yoyo: true,
              ease: "Quad.easeOut"
            });
          });
          container.add(hitZone);
        }
        this.nodeVisuals[def.id] = { container, sprite, ring, arms, label };
      }
      this.brazierGfx = this.add.graphics().setDepth(8);
      for (const def of GRANARIES) {
        const container = this.add.container(0, 0).setDepth(6);
        const sprite = this.add.image(0, 0, "granary").setOrigin(0.5, 0.55);
        const barGfx = this.add.graphics();
        const label = this.add.text(0, 22, def.province.split(" ")[0], {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#261d16",
          backgroundColor: "rgba(248, 241, 224, 0.92)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0);
        const valueText = this.add.text(0, -24, `${def.startGrain}`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#fff9eb",
          backgroundColor: "rgba(54, 40, 28, 0.85)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0.5);
        const hitZone = this.add.circle(0, 0, 32, 16777215, 1e-3).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          this.controller.selectGranary(def.id);
          this.tweens.add({
            targets: sprite,
            scaleX: sprite.scaleX * 1.12,
            scaleY: sprite.scaleY * 1.12,
            duration: 90,
            yoyo: true
          });
        });
        container.add([sprite, barGfx, label, valueText, hitZone]);
        this.granaryVisuals[def.id] = { container, sprite, barGfx, label, valueText };
      }
      this.particleGfx = this.add.graphics().setDepth(9);
      this.onStateChangedBound = () => this.redrawAll();
      this.onChainLitBound = (lines) => {
        this.brushFlashTimer = 1;
        this.lastLitLines = lines;
        this.spawnCelebrationEmbers(lines);
      };
      this.controller.on("stateChanged", this.onStateChangedBound);
      this.controller.on("chainLit", this.onChainLitBound);
      this.onResizeBound = () => this.layoutMap();
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.onStateChangedBound) this.controller.off("stateChanged", this.onStateChangedBound);
        if (this.onChainLitBound) this.controller.off("chainLit", this.onChainLitBound);
      });
      this.layoutMap();
      this.redrawAll();
    }
    uvToWorld(u, v) {
      return {
        x: this.mapTx.x - this.mapTx.w / 2 + u * this.mapTx.w,
        y: this.mapTx.y - this.mapTx.h / 2 + v * this.mapTx.h
      };
    }
    layoutMap() {
      const vw = this.scale.width;
      const vh = this.scale.height;
      const isPortrait = vh > vw;
      const padTop = isPortrait ? 92 : 68;
      const padBottom = isPortrait ? 86 : 64;
      const availH = Math.max(240, vh - padTop - padBottom);
      const texW = 2048;
      const texH = 1024;
      let scale = availH / (texH * 0.9);
      if (isPortrait) {
        const maxPortraitScale = vw * 0.94 / (texW * 0.42);
        scale = Math.min(scale, maxPortraitScale);
      } else {
        const coverScale = Math.max(vw / texW, vh / texH);
        scale = Math.max(scale, coverScale * 0.96);
      }
      const drawW = texW * scale;
      const drawH = texH * scale;
      const centerX = vw * 0.5;
      const centerY = padTop + availH * 0.5;
      this.mapTx = { x: centerX, y: centerY, w: drawW, h: drawH, scale };
      this.mapImg.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);
      const iconScale = import_phaser.default.Math.Clamp(scale * 0.27, 0.12, 0.2);
      const capitalScale = import_phaser.default.Math.Clamp(scale * 0.48, 0.2, 0.34);
      const granaryScale = import_phaser.default.Math.Clamp(scale * 0.3, 0.13, 0.21);
      for (const def of GRAPH_NODES) {
        const vis = this.nodeVisuals[def.id];
        if (!vis) continue;
        const pt = this.uvToWorld(def.u, def.v);
        vis.container.setPosition(pt.x, pt.y);
        vis.sprite.setScale(def.kind === "capital" ? capitalScale : iconScale);
        vis.label.setY(def.kind === "capital" ? 28 : 17);
        if (vis.hazardSprite) {
          vis.hazardSprite.setScale(iconScale * 1.25);
        }
      }
      for (const def of GRANARIES) {
        const vis = this.granaryVisuals[def.id];
        if (!vis) continue;
        const pt = this.uvToWorld(def.u, def.v);
        vis.container.setPosition(pt.x, pt.y);
        vis.sprite.setScale(granaryScale);
      }
      this.redrawAll();
    }
    spawnCelebrationEmbers(lines) {
      const sol = this.controller.solution;
      for (const lineId of lines) {
        const lineDef = BEACON_LINE_MAP[lineId];
        if (!lineDef) continue;
        for (const node of GRAPH_NODES) {
          if (sol.nodeLines[node.id]?.includes(lineId)) {
            const pt = this.uvToWorld(node.u, node.v);
            for (let i = 0; i < 10; i++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 24 + Math.random() * 68;
              this.emberParticles.push({
                x: pt.x,
                y: pt.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 22,
                life: 0.9 + Math.random() * 0.6,
                maxLife: 1.5,
                color: i % 2 === 0 ? lineDef.colorNum : 16765801,
                size: 2.5 + Math.random() * 2.5
              });
            }
          }
        }
      }
    }
    redrawAll() {
      if (!this.routesGfx || !this.controller) return;
      const sol = this.controller.solution;
      const relays = this.controller.relays;
      this.routesGfx.clear();
      this.glowGfx.clear();
      const drawnEdges = /* @__PURE__ */ new Set();
      for (const def of GRAPH_NODES) {
        const p1 = this.uvToWorld(def.u, def.v);
        for (const nId of def.neighbors) {
          const key = makeEdgeKey(def.id, nId);
          if (drawnEdges.has(key)) continue;
          drawnEdges.add(key);
          const nb = GRAPH_NODE_MAP[nId];
          if (!nb) continue;
          const p2 = this.uvToWorld(nb.u, nb.v);
          this.routesGfx.lineStyle(2.5, 4930604, 0.34);
          this.routesGfx.beginPath();
          this.routesGfx.moveTo(p1.x, p1.y);
          this.routesGfx.lineTo(p2.x, p2.y);
          this.routesGfx.strokePath();
          const activeLines = sol.edgeLines[key];
          if (activeLines && activeLines.length > 0) {
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;
            activeLines.forEach((lineId, idx) => {
              const lineDef = BEACON_LINE_MAP[lineId];
              if (!lineDef) return;
              const isVerified = sol.litLines.includes(lineId);
              const offset = activeLines.length === 1 ? 0 : (idx - (activeLines.length - 1) / 2) * 5.5;
              const ox = nx * offset;
              const oy = ny * offset;
              if (isVerified) {
                const pulse = 0.25 + 0.14 * Math.sin(this.animTime * 4 + idx);
                this.glowGfx.lineStyle(11, lineDef.colorNum, pulse);
                this.glowGfx.beginPath();
                this.glowGfx.moveTo(p1.x + ox, p1.y + oy);
                this.glowGfx.lineTo(p2.x + ox, p2.y + oy);
                this.glowGfx.strokePath();
              }
              this.glowGfx.lineStyle(isVerified ? 5.2 : 3.2, lineDef.colorNum, isVerified ? 0.96 : 0.65);
              this.glowGfx.beginPath();
              this.glowGfx.moveTo(p1.x + ox, p1.y + oy);
              this.glowGfx.lineTo(p2.x + ox, p2.y + oy);
              this.glowGfx.strokePath();
            });
          }
        }
      }
      for (const def of GRAPH_NODES) {
        const vis = this.nodeVisuals[def.id];
        if (!vis) continue;
        vis.arms.clear();
        vis.ring.clear();
        const p1 = this.uvToWorld(def.u, def.v);
        const nodeColors = sol.nodeLines[def.id] ?? [];
        const primaryColor = nodeColors.length > 0 ? BEACON_LINE_MAP[nodeColors[0]]?.colorNum ?? 14248743 : def.lineId ? BEACON_LINE_MAP[def.lineId].colorNum : 6047282;
        if (def.kind === "origin" && def.lineId) {
          const c = BEACON_LINE_MAP[def.lineId].colorNum;
          vis.ring.fillStyle(c, 0.25);
          vis.ring.fillCircle(0, 0, 24);
          vis.ring.lineStyle(3, c, 0.95);
          vis.ring.strokeCircle(0, 0, 21);
        } else if (def.kind === "relay") {
          const st = relays[def.id];
          const activePorts = getActivePorts(def.id, relays);
          const armLen = 28;
          for (const nbId of activePorts) {
            const nb = GRAPH_NODE_MAP[nbId];
            if (!nb) continue;
            const p2 = this.uvToWorld(nb.u, nb.v);
            const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
            const ax = Math.cos(ang) * armLen;
            const ay = Math.sin(ang) * armLen;
            vis.arms.lineStyle(8, 2497556, 0.85);
            vis.arms.beginPath();
            vis.arms.moveTo(0, 0);
            vis.arms.lineTo(ax, ay);
            vis.arms.strokePath();
            vis.arms.lineStyle(4.5, nodeColors.length > 0 ? primaryColor : 15055196, 1);
            vis.arms.beginPath();
            vis.arms.moveTo(0, 0);
            vis.arms.lineTo(ax, ay);
            vis.arms.strokePath();
            vis.arms.fillStyle(nodeColors.length > 0 ? 16774084 : 16049080, 1);
            vis.arms.fillCircle(ax, ay, 3.5);
          }
          const isLit = nodeColors.some((l) => sol.litLines.includes(l));
          vis.ring.lineStyle(2.5, isLit ? primaryColor : 6047282, isLit ? 0.95 : 0.45);
          vis.ring.strokeCircle(0, 0, 19);
          if (st?.fogged || st?.raided) {
            const hKey = st.fogged ? "fog_cloud" : "bandit_raid";
            if (!vis.hazardSprite) {
              vis.hazardSprite = this.add.image(0, -4, hKey).setOrigin(0.5, 0.5);
              vis.container.add(vis.hazardSprite);
            } else if (vis.hazardSprite.texture.key !== hKey) {
              vis.hazardSprite.setTexture(hKey);
            }
            const iconScale = import_phaser.default.Math.Clamp(this.mapTx.scale * 0.38, 0.16, 0.28);
            vis.hazardSprite.setVisible(true).setScale(iconScale);
          } else if (vis.hazardSprite) {
            vis.hazardSprite.setVisible(false);
          }
        }
        if (this.controller.tutorialStep === 1 && def.id === "r_ne1") {
          const r = 28 + 5 * Math.sin(this.animTime * 6);
          vis.ring.lineStyle(4, 14240319, 0.95);
          vis.ring.strokeCircle(0, 0, r);
        }
      }
      this.brazierGfx.clear();
      const namsanPt = this.uvToWorld(0.475, 0.535);
      BEACON_LINES.forEach((line, idx) => {
        const bx = namsanPt.x + (idx - 2) * 11;
        const by = namsanPt.y - 26;
        const lit = sol.litLines.includes(line.id);
        this.brazierGfx.fillStyle(2760471, 0.9);
        this.brazierGfx.fillCircle(bx, by, 5.5);
        if (lit) {
          this.brazierGfx.fillStyle(line.colorNum, 1);
          this.brazierGfx.fillCircle(bx, by, 4.2);
          this.brazierGfx.fillStyle(16774338, 0.9);
          this.brazierGfx.fillCircle(bx, by - 1, 1.8);
        } else {
          this.brazierGfx.fillStyle(7234135, 0.65);
          this.brazierGfx.fillCircle(bx, by, 3.2);
        }
      });
      for (const def of GRANARIES) {
        const vis = this.granaryVisuals[def.id];
        const st = this.controller.granaries[def.id];
        if (!vis || !st) continue;
        const pct = import_phaser.default.Math.Clamp(st.grain / def.maxGrain, 0, 1);
        vis.barGfx.clear();
        const isTutTarget = this.controller.tutorialStep === 2 && def.id === "g_hamgyeong";
        const isSelected = this.controller.selectedGranaryId === def.id;
        if (isTutTarget || isSelected || st.starving) {
          const col = st.starving ? 13123127 : isTutTarget ? 14195241 : 2390109;
          const rad = 26 + (isTutTarget || st.starving ? 4 * Math.sin(this.animTime * 6) : 0);
          vis.barGfx.lineStyle(3.5, col, 0.95);
          vis.barGfx.strokeCircle(0, 0, rad);
        }
        const bw = 42;
        const bh = 7;
        const bx = -bw / 2;
        const by = 13;
        vis.barGfx.fillStyle(2826262, 0.85);
        vis.barGfx.fillRoundedRect(bx - 1, by - 1, bw + 2, bh + 2, 3);
        const barCol = pct < 0.25 ? 14240319 : pct < 0.5 ? 14195241 : 5939530;
        vis.barGfx.fillStyle(barCol, 1);
        vis.barGfx.fillRoundedRect(bx, by, Math.max(2, bw * pct), bh, 2);
        vis.valueText.setText(`${Math.round(st.grain)}`);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      this.controller.sim(dt);
      if (this.brushFlashTimer > 0) {
        this.brushFlashTimer = Math.max(0, this.brushFlashTimer - dt);
      }
      if (this.controller.solution.litLines.length > 0 && Math.random() < dt * 8) {
        const lineId = this.controller.solution.litLines[Math.floor(Math.random() * this.controller.solution.litLines.length)];
        const pt = this.uvToWorld(0.475, 0.535);
        this.emberParticles.push({
          x: pt.x + (Math.random() - 0.5) * 34,
          y: pt.y - 24,
          vx: (Math.random() - 0.5) * 14,
          vy: -18 - Math.random() * 24,
          life: 0.9,
          maxLife: 0.9,
          color: BEACON_LINE_MAP[lineId]?.colorNum ?? 16762967,
          size: 2.2
        });
      }
      this.particleGfx.clear();
      for (let i = this.emberParticles.length - 1; i >= 0; i--) {
        const p = this.emberParticles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.emberParticles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const alpha = import_phaser.default.Math.Clamp(p.life / p.maxLife, 0, 1);
        this.particleGfx.fillStyle(p.color, alpha);
        this.particleGfx.fillCircle(p.x, p.y, p.size * (0.6 + 0.4 * alpha));
      }
      if (Math.floor(this.animTime * 20) !== Math.floor((this.animTime - dt) * 20)) {
        this.redrawAll();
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

  // src/systems/audioSystem.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_joseon.mp3",
    rotate: "assets/audio/sfx_rotate.wav",
    ignite: "assets/audio/sfx_ignite.wav",
    chime: "assets/audio/sfx_chime.wav",
    grain: "assets/audio/sfx_grain.wav",
    fog: "assets/audio/sfx_fog.wav",
    raid: "assets/audio/sfx_raid.wav",
    ui: "assets/audio/sfx_ui.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var AudioSystem = class {
    mgr;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.62,
        muteStorageKey: "beacons_of_joseon_muted",
        defaultSfxMinGapMs: 45
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.mgr.load(TRACKS).then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
          }
        });
      } else if (this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    toggleMute() {
      this.mgr.unlock();
      const muted = this.mgr.toggleMute();
      if (!muted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    playRotate() {
      if (this.loaded) this.mgr.playSfx("rotate", { volume: 0.65, jitter: 0.08 });
    }
    playIgnite() {
      if (this.loaded) this.mgr.playSfx("ignite", { volume: 0.55, jitter: 0.06 });
    }
    playChime() {
      if (this.loaded) this.mgr.playSfx("chime", { volume: 0.72, jitter: 0.03 });
    }
    playGrain() {
      if (this.loaded) this.mgr.playSfx("grain", { volume: 0.65, jitter: 0.05 });
    }
    playFog() {
      if (this.loaded) this.mgr.playSfx("fog", { volume: 0.55 });
    }
    playRaid() {
      if (this.loaded) this.mgr.playSfx("raid", { volume: 0.65 });
    }
    playUi() {
      if (this.loaded) this.mgr.playSfx("ui", { volume: 0.45, jitter: 0.05 });
    }
    playVictory() {
      if (this.loaded) this.mgr.playSfx("victory", { volume: 0.75 });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/gameController.ts
  var GameController = class extends eventemitter3_default {
    screen = "title";
    won = false;
    lossReason = "";
    score = 0;
    monthIndex = 0;
    // 0..5 -> Month 1..6
    stability = 82;
    rationPolicy = "balanced";
    timeRemaining = 120;
    nightDuration = 120;
    paused = false;
    relays = {};
    granaries = {};
    solution = { litLines: [], edgeLines: {}, nodeLines: {} };
    activeTrade = null;
    tutorialStep = 0;
    // 0 = inactive/complete, 1..3 = active
    activePopupId = null;
    seenPopups = /* @__PURE__ */ new Set();
    selectedGranaryId = null;
    selectedRaidNodeId = null;
    audio;
    prevLitLines = /* @__PURE__ */ new Set();
    constructor(audio) {
      super();
      this.audio = audio;
      this.initFreshState(false);
    }
    get currentMonthConfig() {
      return MONTHS[Math.min(this.monthIndex, MONTHS.length - 1)];
    }
    get totalGrain() {
      let sum = 0;
      for (const g of Object.values(this.granaries)) sum += Math.max(0, Math.round(g.grain));
      return sum;
    }
    initFreshState(startPlaying) {
      this.screen = startPlaying ? "playing" : "title";
      this.won = false;
      this.lossReason = "";
      this.score = 0;
      this.monthIndex = 0;
      this.stability = 82;
      this.rationPolicy = "balanced";
      this.paused = false;
      this.selectedGranaryId = null;
      this.selectedRaidNodeId = null;
      this.seenPopups.clear();
      this.activePopupId = null;
      this.prevLitLines.clear();
      this.granaries = {};
      for (const def of GRANARIES) {
        this.granaries[def.id] = {
          id: def.id,
          grain: def.startGrain,
          starving: false,
          emergencyUsedThisMonth: false
        };
      }
      this.relays = {};
      for (const def of GRAPH_NODES) {
        if (def.kind === "relay") {
          this.relays[def.id] = {
            nodeId: def.id,
            rotationIndex: def.defaultRotation ?? 0,
            fogged: false,
            raided: false
          };
        }
      }
      this.applyMonthSetup(0, startPlaying);
      this.tutorialStep = startPlaying ? 1 : 0;
      this.emit("stateChanged", this.getSnapshot());
    }
    startGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playUi();
      this.initFreshState(true);
      this.emit("started");
    }
    applyMonthSetup(idx, triggerPopup) {
      const cfg = MONTHS[idx];
      this.monthIndex = idx;
      this.nightDuration = cfg.nightDurationSec;
      this.timeRemaining = cfg.nightDurationSec;
      this.selectedGranaryId = null;
      this.selectedRaidNodeId = null;
      for (const g of Object.values(this.granaries)) {
        g.emergencyUsedThisMonth = false;
        if (cfg.harvestBonusPerGranary) {
          const def = GRANARY_MAP[g.id];
          g.grain = Math.min(def.maxGrain, g.grain + cfg.harvestBonusPerGranary);
        }
        g.starving = g.grain <= 15;
      }
      for (const def of GRAPH_NODES) {
        if (def.kind === "relay") {
          const st = this.relays[def.id];
          st.rotationIndex = def.defaultRotation ?? 0;
          st.fogged = cfg.fogNodes.includes(def.id);
          st.raided = cfg.raidNodes.includes(def.id);
          if (cfg.scrambleRotations[def.id] !== void 0) {
            st.rotationIndex = cfg.scrambleRotations[def.id];
          }
        }
      }
      this.activeTrade = cfg.tradeOffer ? { ...cfg.tradeOffer, accepted: false } : null;
      this.solution = solveSignalNetwork(this.relays);
      this.prevLitLines = new Set(this.solution.litLines);
      if (triggerPopup && idx > 0 && cfg.introPopupId && !this.seenPopups.has(cfg.introPopupId)) {
        this.openPopup(cfg.introPopupId);
        if (cfg.fogNodes.length > 0) this.audio.playFog();
        if (cfg.raidNodes.length > 0) this.audio.playRaid();
      }
    }
    openPopup(popupId) {
      if (!EDU_POPUPS[popupId]) return;
      this.seenPopups.add(popupId);
      this.activePopupId = popupId;
      this.emit("popupChanged", EDU_POPUPS[popupId]);
      this.emit("stateChanged", this.getSnapshot());
    }
    closePopup() {
      this.audio.playUi();
      this.activePopupId = null;
      this.emit("popupChanged", null);
      this.emit("stateChanged", this.getSnapshot());
    }
    skipTutorial() {
      this.audio.playUi();
      this.tutorialStep = 0;
      this.emit("stateChanged", this.getSnapshot());
    }
    rotateNode(nodeId) {
      if (this.screen !== "playing" || this.activePopupId) return;
      const def = GRAPH_NODE_MAP[nodeId];
      const st = this.relays[nodeId];
      if (!def || !st || def.kind !== "relay") return;
      this.audio.unlockAndStartBgm();
      if (st.raided) {
        this.selectedGranaryId = null;
        this.selectedRaidNodeId = nodeId;
        this.audio.playRaid();
        this.emit("toast", `${def.name} is raided! Dispatch guards or reroute around it.`);
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      if (st.fogged) {
        this.audio.playFog();
        this.emit("toast", `${def.name} is blanketed in heavy fog! Route around it.`);
        return;
      }
      const rotCount = def.rotations?.length ?? 1;
      st.rotationIndex = (st.rotationIndex + 1) % rotCount;
      this.audio.playRotate();
      this.recomputeNetwork(nodeId);
    }
    recomputeNetwork(rotatedNodeId) {
      const newSol = solveSignalNetwork(this.relays);
      const newlyLit = [];
      for (const lineId of newSol.litLines) {
        if (!this.prevLitLines.has(lineId)) {
          newlyLit.push(lineId);
        }
      }
      this.solution = newSol;
      this.prevLitLines = new Set(newSol.litLines);
      if (newlyLit.length > 0) {
        this.audio.playChime();
        this.score += newlyLit.length * 100;
        const names = newlyLit.map((id) => BEACON_LINE_MAP[id]?.name ?? id).join(", ");
        this.emit("chainLit", newlyLit);
        this.emit("toast", `Signal Verified! ${names} reached Namsan!`);
      } else if (rotatedNodeId) {
        this.audio.playIgnite();
      }
      if (this.tutorialStep === 1 && newSol.litLines.includes("crimson")) {
        this.tutorialStep = 2;
        this.emit("toast", "Great! Now click the glowing Hamgyeong Uichang granary to check its grain.");
      }
      this.emit("networkUpdated", { rotatedNodeId, newlyLit });
      this.emit("stateChanged", this.getSnapshot());
    }
    selectGranary(granaryId) {
      if (this.screen !== "playing" || this.activePopupId) return;
      this.audio.unlockAndStartBgm();
      this.audio.playUi();
      this.selectedRaidNodeId = null;
      this.selectedGranaryId = granaryId;
      this.emit("stateChanged", this.getSnapshot());
    }
    closeDrawer() {
      this.audio.playUi();
      this.selectedGranaryId = null;
      this.selectedRaidNodeId = null;
      this.emit("stateChanged", this.getSnapshot());
    }
    transferGrain(fromId, toId, amount = 20) {
      const fromG = this.granaries[fromId];
      const toG = this.granaries[toId];
      const toDef = GRANARY_MAP[toId];
      if (!fromG || !toG || !toDef) return false;
      const actual = Math.min(amount, Math.floor(fromG.grain), toDef.maxGrain - toG.grain);
      if (actual <= 0) {
        this.emit("toast", "Cannot transfer grain (source empty or destination full).");
        return false;
      }
      fromG.grain -= actual;
      toG.grain += actual;
      fromG.starving = fromG.grain <= 15;
      toG.starving = toG.grain <= 15;
      this.audio.playGrain();
      this.score += 25;
      this.emit(
        "toast",
        `Moved ${actual} grain sacks from ${GRANARY_MAP[fromId].province} to ${toDef.province}.`
      );
      if (this.tutorialStep === 2) {
        this.tutorialStep = 3;
        this.selectedGranaryId = null;
        this.emit("toast", "Well done! Light the remaining beacons and click Verify Night.");
      }
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    releaseEmergencyRations(granaryId) {
      const g = this.granaries[granaryId];
      if (!g || g.emergencyUsedThisMonth || g.grain < 15) return false;
      g.grain -= 15;
      g.emergencyUsedThisMonth = true;
      g.starving = g.grain <= 15;
      this.stability = Math.min(100, this.stability + 12);
      this.score += 50;
      this.audio.playGrain();
      this.emit("toast", `Emergency Rations released at ${GRANARY_MAP[granaryId].name}! Stability +12%.`);
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    setRationPolicy(policy) {
      if (this.screen !== "playing") return;
      this.audio.unlockAndStartBgm();
      this.audio.playUi();
      this.rationPolicy = policy;
      const msg = policy === "strict" ? "Strict Ration Cap: -30% grain use, -5 Stability/month." : policy === "generous" ? "Generous Rations: +30% grain use, +7 Stability/month." : "Balanced Rations: Normal grain use, +2 Stability/month.";
      this.emit("toast", msg);
      this.emit("stateChanged", this.getSnapshot());
    }
    acceptTradeOffer() {
      const offer = this.activeTrade;
      if (!offer || offer.accepted) return false;
      if (offer.grainCostFromId && offer.grainCostAmount) {
        const src = this.granaries[offer.grainCostFromId];
        if (!src || src.grain < offer.grainCostAmount) {
          this.emit("toast", `Not enough grain in ${GRANARY_MAP[offer.grainCostFromId].province} for this trade.`);
          return false;
        }
        src.grain -= offer.grainCostAmount;
        src.starving = src.grain <= 15;
      }
      if (offer.stabilityCost) {
        if (this.stability <= offer.stabilityCost + 10) {
          this.emit("toast", "Stability is too low to issue a Royal Trade Voucher.");
          return false;
        }
        this.stability -= offer.stabilityCost;
      }
      const dest = this.granaries[offer.toGranaryId];
      const destDef = GRANARY_MAP[offer.toGranaryId];
      dest.grain = Math.min(destDef.maxGrain, dest.grain + offer.grainGain);
      dest.starving = dest.grain <= 15;
      offer.accepted = true;
      this.score += 80;
      this.audio.playGrain();
      this.emit("toast", `Trade complete! +${offer.grainGain} grain delivered to ${destDef.name}.`);
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    dispatchGuardsToRaid(nodeId) {
      const st = this.relays[nodeId];
      const def = GRAPH_NODE_MAP[nodeId];
      if (!st || !def || !st.raided) return false;
      const provId = def.provinceId ?? "g_hanyang";
      const g = this.granaries[provId];
      const cost = 10;
      if (!g || g.grain < cost) {
        this.emit("toast", `Need ${cost} grain in ${GRANARY_MAP[provId].name} to provision guards!`);
        return false;
      }
      g.grain -= cost;
      g.starving = g.grain <= 15;
      st.raided = false;
      this.selectedRaidNodeId = null;
      this.score += 120;
      this.audio.playChime();
      this.emit("toast", `Guards secured ${def.name}! The relay tower is operational again.`);
      this.recomputeNetwork(nodeId);
      return true;
    }
    advanceMonth() {
      if (this.screen !== "playing" || this.activePopupId) return;
      this.audio.unlockAndStartBgm();
      const litCount = this.solution.litLines.length;
      const missingLines = 5 - litCount;
      if (missingLines === 0) {
        this.score += 250 + Math.round(this.timeRemaining * 2);
        this.stability = Math.min(100, this.stability + 4);
      } else {
        const penalty = missingLines * 11;
        this.stability = Math.max(0, this.stability - penalty);
        this.emit(
          "toast",
          `${missingLines} beacon line(s) missed nightfall! Stability -${penalty}%.`
        );
      }
      const mult = this.rationPolicy === "strict" ? 0.7 : this.rationPolicy === "generous" ? 1.3 : 1;
      if (this.rationPolicy === "strict") this.stability = Math.max(0, this.stability - 5);
      else if (this.rationPolicy === "balanced") this.stability = Math.min(100, this.stability + 2);
      else this.stability = Math.min(100, this.stability + 7);
      let famineCount = 0;
      for (const def of GRANARIES) {
        const g = this.granaries[def.id];
        const demand = Math.round(def.baseDemand * mult);
        if (g.grain < demand) {
          g.grain = 0;
          g.starving = true;
          famineCount++;
        } else {
          g.grain -= demand;
          g.starving = g.grain <= 15;
        }
      }
      for (const st of Object.values(this.relays)) {
        if (st.raided) {
          const provId = GRAPH_NODE_MAP[st.nodeId]?.provinceId;
          if (provId && this.granaries[provId]) {
            this.granaries[provId].grain = Math.max(0, this.granaries[provId].grain - 12);
            this.stability = Math.max(0, this.stability - 6);
          }
        }
      }
      if (famineCount > 0) {
        const faminePenalty = famineCount * 14;
        this.stability = Math.max(0, this.stability - faminePenalty);
        this.emit("toast", `Famine in ${famineCount} province(s)! Stability -${faminePenalty}%.`);
      }
      if (this.tutorialStep > 0) {
        this.tutorialStep = 0;
      }
      if (this.stability <= 0 || this.totalGrain <= 0) {
        this.screen = "gameover";
        this.won = false;
        this.lossReason = this.totalGrain <= 0 ? "The realm\u2019s Uichang granaries ran completely dry during the lean spring." : "Public stability collapsed after missed signal watches and grain shortages.";
        this.audio.playRaid();
        this.emit("gameOver", this.getSnapshot());
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      if (this.monthIndex >= MONTHS.length - 1) {
        this.screen = "gameover";
        this.won = true;
        this.score += this.stability * 10 + this.totalGrain * 2;
        this.lossReason = "";
        this.audio.playVictory();
        this.emit("gameOver", this.getSnapshot());
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      this.audio.playChime();
      this.applyMonthSetup(this.monthIndex + 1, true);
      this.emit("monthAdvanced", this.monthIndex + 1);
      this.emit("stateChanged", this.getSnapshot());
    }
    sim(dtSeconds) {
      if (this.screen !== "playing" || this.paused || this.activePopupId !== null || this.selectedGranaryId !== null || this.selectedRaidNodeId !== null || this.tutorialStep === 1 || this.tutorialStep === 2) {
        return;
      }
      this.timeRemaining = Math.max(0, this.timeRemaining - dtSeconds);
      if (this.timeRemaining <= 0) {
        this.advanceMonth();
        return;
      }
      this.emit("tick", this.timeRemaining);
    }
    getSnapshot() {
      const cfg = this.currentMonthConfig;
      return {
        screen: this.screen,
        won: this.won,
        lossReason: this.lossReason,
        score: this.score,
        lives: Math.max(0, Math.ceil(this.stability / 20)),
        month: cfg.month,
        maxMonths: MONTHS.length,
        seasonName: cfg.seasonName,
        stability: Math.round(this.stability),
        totalGrain: this.totalGrain,
        litChainsCount: this.solution.litLines.length,
        litLines: [...this.solution.litLines],
        rationPolicy: this.rationPolicy,
        timeRemaining: Math.ceil(this.timeRemaining),
        nightDuration: this.nightDuration,
        tutorialStep: this.tutorialStep,
        activePopupId: this.activePopupId,
        selectedGranaryId: this.selectedGranaryId,
        selectedRaidNodeId: this.selectedRaidNodeId,
        paused: this.paused,
        player: {
          x: 0.475,
          y: 0.535,
          chainsLit: this.solution.litLines.length,
          month: cfg.month
        }
      };
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    controller;
    audio;
    toastTimeout = null;
    // DOM refs
    topHud = document.getElementById("top-hud");
    bottomHud = document.getElementById("bottom-hud");
    titleModal = document.getElementById("title-modal");
    eduModal = document.getElementById("edu-modal");
    glossaryModal = document.getElementById("glossary-modal");
    endModal = document.getElementById("end-modal");
    sideDrawer = document.getElementById("side-drawer");
    tutorialBanner = document.getElementById("tutorial-banner");
    toastEl = document.getElementById("toast");
    seasonLabel = document.getElementById("hud-season-label");
    monthVal = document.getElementById("hud-month-val");
    chainsVal = document.getElementById("hud-chains-val");
    beadsWrap = document.getElementById("hud-beads");
    stabilityVal = document.getElementById("hud-stability-val");
    grainVal = document.getElementById("hud-grain-val");
    timerLabel = document.getElementById("hud-timer-label");
    timerFill = document.getElementById("hud-timer-fill");
    btnMute = document.getElementById("btn-mute");
    btnTrade = document.getElementById("btn-trade-offer");
    btnAdvance = document.getElementById("btn-advance-month");
    tutStepLabel = document.getElementById("tut-step-label");
    tutStepMsg = document.getElementById("tut-step-msg");
    controlHint = document.getElementById("control-hint");
    constructor(controller, audio) {
      this.controller = controller;
      this.audio = audio;
      this.initBeads();
      this.initGlossary();
      this.bindEvents();
      if (window.matchMedia("(pointer: coarse)").matches) {
        this.controlHint.textContent = "Tap relays to rotate signals \u2022 Tap granaries to move grain";
      }
      this.controller.on("stateChanged", (snap) => this.render(snap));
      this.controller.on("tick", () => this.renderTimerOnly());
      this.controller.on("popupChanged", (popup) => this.renderPopup(popup));
      this.controller.on("toast", (msg) => this.showToast(msg));
      this.controller.on("gameOver", (snap) => this.renderEndModal(snap));
      this.render(this.controller.getSnapshot());
    }
    initBeads() {
      this.beadsWrap.innerHTML = "";
      for (const line of BEACON_LINES) {
        const span = document.createElement("span");
        span.className = "bead";
        span.dataset.line = line.id;
        span.title = `${line.name} (${line.region})`;
        this.beadsWrap.appendChild(span);
      }
    }
    initGlossary() {
      const list = document.getElementById("glossary-list");
      list.innerHTML = "";
      for (const entry of GLOSSARY_ENTRIES) {
        const div = document.createElement("div");
        div.className = "callout-box callout-vocab";
        div.innerHTML = `
        <span class="callout-label">${entry.term}</span>
        <div>${entry.def}</div>
        <div style="margin-top:4px;font-size:13px;color:#1e624c;font-weight:700;">${entry.link}</div>
      `;
        list.appendChild(div);
      }
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.controller.startGame();
      });
      document.getElementById("btn-restart-game").addEventListener("click", () => {
        this.endModal.classList.add("hidden");
        this.controller.startGame();
      });
      document.getElementById("btn-edu-ok").addEventListener("click", () => {
        this.controller.closePopup();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.audio.playUi();
        this.glossaryModal.classList.remove("hidden");
        this.updateModalHudVisibility();
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.audio.playUi();
        this.glossaryModal.classList.add("hidden");
        this.updateModalHudVisibility();
      });
      window.addEventListener("keydown", (e) => {
        const snap = this.controller.getSnapshot();
        if (snap.screen !== "playing") return;
        if (snap.activePopupId) {
          if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
            this.controller.closePopup();
          }
          return;
        }
        if (!this.glossaryModal.classList.contains("hidden")) {
          if (e.key === "Escape" || e.key === "Enter") {
            this.glossaryModal.classList.add("hidden");
            this.updateModalHudVisibility();
          }
          return;
        }
        if (e.key === "1") this.controller.setRationPolicy("strict");
        else if (e.key === "2") this.controller.setRationPolicy("balanced");
        else if (e.key === "3") this.controller.setRationPolicy("generous");
        else if (e.key === " " || e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          const target = snap.tutorialStep === 1 ? "r_ne1" : !snap.litLines.includes("crimson") ? "r_ne1" : !snap.litLines.includes("azure") ? "r_se1" : !snap.litLines.includes("violet") ? "r_sw1" : "r_n1";
          this.controller.rotateNode(target);
        }
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      document.getElementById("btn-skip-tutorial").addEventListener("click", () => {
        this.controller.skipTutorial();
      });
      document.querySelectorAll(".policy-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const policy = btn.dataset.policy;
          this.controller.setRationPolicy(policy);
        });
      });
      this.btnTrade.addEventListener("click", () => {
        const offer = this.controller.activeTrade;
        if (!offer || offer.accepted) return;
        this.controller.acceptTradeOffer();
      });
      this.btnAdvance.addEventListener("click", () => {
        this.controller.advanceMonth();
      });
    }
    renderTimerOnly() {
      const snap = this.controller.getSnapshot();
      const pct = Math.max(0, Math.min(100, snap.timeRemaining / snap.nightDuration * 100));
      this.timerLabel.textContent = `Nightfall ${snap.timeRemaining}s`;
      this.timerFill.style.width = `${pct}%`;
    }
    updateModalHudVisibility() {
      const snap = this.controller.getSnapshot();
      const isPlaying = snap.screen === "playing";
      const anyModalOpen = !this.eduModal.classList.contains("hidden") || !this.glossaryModal.classList.contains("hidden") || !this.endModal.classList.contains("hidden") || !this.titleModal.classList.contains("hidden");
      const showHud = isPlaying && !anyModalOpen;
      this.topHud.classList.toggle("hidden", !showHud);
      this.bottomHud.classList.toggle("hidden", !showHud);
      if (!showHud) {
        this.sideDrawer.classList.add("hidden");
        this.tutorialBanner.classList.add("hidden");
      } else if (snap.tutorialStep > 0 && !snap.activePopupId) {
        this.tutorialBanner.classList.remove("hidden");
      }
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      const isPlaying = snap.screen === "playing";
      this.titleModal.classList.toggle("hidden", !isTitle);
      const modalBlocking = Boolean(snap.activePopupId) || !this.glossaryModal.classList.contains("hidden") || !this.endModal.classList.contains("hidden");
      this.topHud.classList.toggle("hidden", !isPlaying || modalBlocking);
      this.bottomHud.classList.toggle("hidden", !isPlaying || modalBlocking);
      if (!isPlaying || modalBlocking) {
        this.sideDrawer.classList.add("hidden");
        this.tutorialBanner.classList.add("hidden");
        return;
      }
      this.seasonLabel.textContent = snap.seasonName;
      this.monthVal.textContent = `Month ${snap.month} / ${snap.maxMonths}`;
      this.chainsVal.textContent = `${snap.litChainsCount}/5`;
      this.stabilityVal.textContent = `${snap.stability}%`;
      this.stabilityVal.style.color = snap.stability < 35 ? "#b8362e" : snap.stability < 60 ? "#b37412" : "#241d17";
      this.grainVal.textContent = `${snap.totalGrain}`;
      this.btnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      this.beadsWrap.querySelectorAll(".bead").forEach((el) => {
        const id = el.dataset.line;
        const lit = snap.litLines.includes(id);
        const lineDef = BEACON_LINES.find((l) => l.id === id);
        el.classList.toggle("lit", lit);
        el.style.background = lit && lineDef ? lineDef.colorHex : "rgba(120, 105, 90, 0.25)";
        el.style.boxShadow = lit && lineDef ? `0 0 8px ${lineDef.colorHex}` : "none";
      });
      this.renderTimerOnly();
      document.querySelectorAll(".policy-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.policy === snap.rationPolicy);
      });
      const offer = this.controller.activeTrade;
      if (offer && !offer.accepted) {
        this.btnTrade.classList.remove("hidden");
        const destName = GRANARY_MAP[offer.toGranaryId]?.province.split(" ")[0] ?? "North";
        this.btnTrade.textContent = `\u2693 Trade: +${offer.grainGain} Grain \u2192 ${destName} (${offer.costLabel})`;
      } else {
        this.btnTrade.classList.add("hidden");
      }
      if (snap.litChainsCount === 5) {
        this.btnAdvance.textContent = snap.month === snap.maxMonths ? "\u2713 Complete Harvest Watch!" : "\u2713 Verify Night & Next Month";
        this.btnAdvance.className = "btn btn-jade";
      } else {
        this.btnAdvance.textContent = `Verify Night (${snap.litChainsCount}/5)`;
        this.btnAdvance.className = "btn btn-primary";
      }
      if (snap.tutorialStep > 0 && !snap.activePopupId) {
        this.tutorialBanner.classList.remove("hidden");
        this.tutStepLabel.textContent = `Interactive Tutorial \u2022 Step ${snap.tutorialStep} of 3`;
        if (snap.tutorialStep === 1) {
          this.tutStepMsg.textContent = "Click the flashing stone relay tower (Hamheung Ridge) to rotate its signal arm and link the Crimson Beacon Line to Namsan!";
        } else if (snap.tutorialStep === 2) {
          this.tutStepMsg.textContent = "Hamgyeong\u2019s grain is low! Click the glowing Hamgyeong Uichang granary (or Hanyang Central) and transfer 20 sacks of grain.";
        } else {
          this.tutStepMsg.textContent = 'Rotate the remaining unlit relay towers until all 5 beacon chains glow (5/5), then click "Verify Night & Next Month"!';
        }
      } else {
        this.tutorialBanner.classList.add("hidden");
      }
      this.renderSideDrawer(snap);
    }
    renderSideDrawer(snap) {
      if (snap.selectedGranaryId) {
        const def = GRANARY_MAP[snap.selectedGranaryId];
        const st = this.controller.granaries[snap.selectedGranaryId];
        if (!def || !st) {
          this.sideDrawer.classList.add("hidden");
          return;
        }
        const pct = Math.round(st.grain / def.maxGrain * 100);
        const mult = snap.rationPolicy === "strict" ? 0.7 : snap.rationPolicy === "generous" ? 1.3 : 1;
        const monthlyNeed = Math.round(def.baseDemand * mult);
        let transferHtml = "";
        for (const connId of def.connectedGranaries) {
          const nbDef = GRANARY_MAP[connId];
          const nbSt = this.controller.granaries[connId];
          if (!nbDef || !nbSt) continue;
          transferHtml += `
          <div class="transfer-row">
            <div>
              <strong>${nbDef.province.split(" ")[0]}</strong>
              <div style="font-size:12px;color:#5a4a3c;">Stock: ${Math.round(nbSt.grain)} / ${nbDef.maxGrain}</div>
            </div>
            <div style="display:flex;gap:5px;">
              <button class="btn" data-send="${connId}" ${st.grain < 5 ? "disabled" : ""}>Send 20</button>
              <button class="btn" data-pull="${connId}" ${nbSt.grain < 5 ? "disabled" : ""}>Pull 20</button>
            </div>
          </div>
        `;
        }
        this.sideDrawer.innerHTML = `
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title">${def.name}</h3>
            <div class="drawer-sub">${def.province} \u2022 Uichang Relief Storehouse</div>
          </div>
          <button class="btn btn-icon" id="btn-close-drawer">\u2715</button>
        </div>
        <div class="grain-meter-box">
          <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;">
            <span>Grain Reserves: ${Math.round(st.grain)} / ${def.maxGrain}</span>
            <span>Need: ${monthlyNeed}/mo</span>
          </div>
          <div class="grain-bar-track">
            <div class="grain-bar-fill" style="width:${pct}%"></div>
          </div>
          <div style="font-size:12.5px;color:${st.grain < monthlyNeed ? "#b8362e" : "#24785d"};font-weight:700;">
            ${st.grain < monthlyNeed ? "\u26A0 Warning: Not enough grain for this month!" : "\u2713 Sufficient reserves for this month."}
          </div>
        </div>
        <div class="drawer-section">
          <span class="drawer-section-title">Pre-Position Grain (Connected Provinces)</span>
          ${transferHtml}
        </div>
        <div class="drawer-section">
          <span class="drawer-section-title">Emergency Relief</span>
          <button class="btn btn-gold" id="btn-emergency-ration" ${st.emergencyUsedThisMonth || st.grain < 15 ? "disabled" : ""}>
            ${st.emergencyUsedThisMonth ? "Emergency Rations Already Issued" : "Release Emergency Rations (-15 Grain, +12% Stability)"}
          </button>
        </div>
      `;
        this.sideDrawer.classList.remove("hidden");
        this.sideDrawer.querySelector("#btn-close-drawer")?.addEventListener("click", () => {
          this.controller.closeDrawer();
        });
        this.sideDrawer.querySelector("#btn-emergency-ration")?.addEventListener("click", () => {
          this.controller.releaseEmergencyRations(def.id);
        });
        this.sideDrawer.querySelectorAll("[data-send]").forEach((b) => {
          b.addEventListener("click", () => {
            this.controller.transferGrain(def.id, b.dataset.send, 20);
          });
        });
        this.sideDrawer.querySelectorAll("[data-pull]").forEach((b) => {
          b.addEventListener("click", () => {
            this.controller.transferGrain(b.dataset.pull, def.id, 20);
          });
        });
        return;
      }
      if (snap.selectedRaidNodeId) {
        const def = GRAPH_NODE_MAP[snap.selectedRaidNodeId];
        const provId = def?.provinceId ?? "g_hanyang";
        const provDef = GRANARY_MAP[provId];
        const provSt = this.controller.granaries[provId];
        if (!def || !provDef || !provSt) {
          this.sideDrawer.classList.add("hidden");
          return;
        }
        this.sideDrawer.innerHTML = `
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title">\u2694 ${def.name}</h3>
            <div class="drawer-sub">Under Mountain Bandit Raid!</div>
          </div>
          <button class="btn btn-icon" id="btn-close-drawer">\u2715</button>
        </div>
        <p style="margin:0;font-size:15px;line-height:1.45;">
          Bandits are blocking beacon signals here and will raid <strong>12 grain</strong> from ${provDef.name} if left unchecked at month's end.
        </p>
        <button class="btn btn-primary" id="btn-dispatch-guards" ${provSt.grain < 10 ? "disabled" : ""}>
          Dispatch Royal Guards (-10 Grain from ${provDef.province.split(" ")[0]})
        </button>
        <div style="font-size:13px;color:#4e4237;">
          Or close this panel and rotate nearby relay towers to reroute the signal around this peak.
        </div>
      `;
        this.sideDrawer.classList.remove("hidden");
        this.sideDrawer.querySelector("#btn-close-drawer")?.addEventListener("click", () => {
          this.controller.closeDrawer();
        });
        this.sideDrawer.querySelector("#btn-dispatch-guards")?.addEventListener("click", () => {
          this.controller.dispatchGuardsToRaid(def.id);
        });
        return;
      }
      this.sideDrawer.classList.add("hidden");
    }
    renderPopup(popup) {
      if (!popup) {
        this.eduModal.classList.add("hidden");
        this.updateModalHudVisibility();
        return;
      }
      document.getElementById("edu-tag").textContent = popup.tag;
      document.getElementById("edu-title").textContent = popup.title;
      document.getElementById("edu-body").textContent = popup.body;
      document.getElementById("edu-vocab").textContent = popup.vocab;
      document.getElementById("edu-realworld").textContent = popup.realWorld;
      this.eduModal.classList.remove("hidden");
      this.updateModalHudVisibility();
    }
    renderEndModal(snap) {
      document.getElementById("end-seal").textContent = snap.won ? "Royal Commendation \u2022 Harvest Secured" : "Secretariat Report \u2022 Lean Spring Crisis";
      document.getElementById("end-title").textContent = snap.won ? "The Five Beacons Shine Over Harvest!" : "The Watch Has Fallen";
      document.getElementById("end-summary").textContent = snap.won ? "You guided Joseon through the lean spring months, keeping all five Bongsu signal lines lit and every province fed until the summer harvest!" : snap.lossReason;
      document.getElementById("end-stats").innerHTML = `
      <div class="pillar"><strong>Score</strong>${snap.score} pts</div>
      <div class="pillar"><strong>Final Stability</strong>${snap.stability}%</div>
      <div class="pillar"><strong>Grain Left</strong>${snap.totalGrain} sacks</div>
    `;
      this.endModal.classList.remove("hidden");
    }
    showToast(msg) {
      this.toastEl.textContent = msg;
      this.toastEl.classList.remove("hidden");
      if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
      this.toastTimeout = window.setTimeout(() => {
        this.toastEl.classList.add("hidden");
      }, 3200);
    }
  };

  // src/main.ts
  function bootstrap() {
    const audio = new AudioSystem();
    const controller = new GameController(audio);
    const mapScene = new MapScene();
    mapScene.setController(controller);
    new HudController(controller, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#dfd1b4",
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
        });
      }
    });
    window.game = {
      get state() {
        return controller.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          controller.sim(dt);
        }
        mapScene.redrawAll();
      },
      pause() {
        controller.paused = true;
      },
      resume() {
        controller.paused = false;
      },
      start() {
        controller.startGame();
      },
      rotateNode(nodeId) {
        controller.rotateNode(nodeId);
      },
      advanceMonth() {
        controller.advanceMonth();
      }
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTd2eWZ1VC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL21hcERhdGEudHMiLCAiLi4vc3JjL3N5c3RlbXMvbmV0d29ya1NvbHZlci50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW9TeXN0ZW0udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc3lzdGVtcy9nYW1lQ29udHJvbGxlci50cyIsICIuLi9zcmMvdWkvaHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBBdWRpb1N5c3RlbSB9IGZyb20gJy4vc3lzdGVtcy9hdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBHYW1lQ29udHJvbGxlciB9IGZyb20gJy4vc3lzdGVtcy9nYW1lQ29udHJvbGxlcic7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWRDb250cm9sbGVyJztcblxuZnVuY3Rpb24gYm9vdHN0cmFwKCk6IHZvaWQge1xuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb1N5c3RlbSgpO1xuICBjb25zdCBjb250cm9sbGVyID0gbmV3IEdhbWVDb250cm9sbGVyKGF1ZGlvKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuc2V0Q29udHJvbGxlcihjb250cm9sbGVyKTtcblxuICBuZXcgSHVkQ29udHJvbGxlcihjb250cm9sbGVyLCBhdWRpbyk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZGZkMWI0JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgYXV0b21hdGVkIHBsYXl0ZXN0aW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBjb250cm9sbGVyLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBjb250cm9sbGVyLnNpbShkdCk7XG4gICAgICB9XG4gICAgICBtYXBTY2VuZS5yZWRyYXdBbGwoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgY29udHJvbGxlci5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgY29udHJvbGxlci5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgY29udHJvbGxlci5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHJvdGF0ZU5vZGUobm9kZUlkOiBzdHJpbmcpIHtcbiAgICAgIGNvbnRyb2xsZXIucm90YXRlTm9kZShub2RlSWQpO1xuICAgIH0sXG4gICAgYWR2YW5jZU1vbnRoKCkge1xuICAgICAgY29udHJvbGxlci5hZHZhbmNlTW9udGgoKTtcbiAgICB9LFxuICB9O1xufVxuXG5pZiAoZG9jdW1lbnQucmVhZHlTdGF0ZSA9PT0gJ2xvYWRpbmcnKSB7XG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLCBib290c3RyYXApO1xufSBlbHNlIHtcbiAgYm9vdHN0cmFwKCk7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQkVBQ09OX0xJTkVTLFxuICBCRUFDT05fTElORV9NQVAsXG4gIEdSQU5BUklFUyxcbiAgR1JBUEhfTk9ERVMsXG4gIEdSQVBIX05PREVfTUFQLFxufSBmcm9tICcuLi9kYXRhL21hcERhdGEnO1xuaW1wb3J0IHsgR2FtZUNvbnRyb2xsZXIgfSBmcm9tICcuLi9zeXN0ZW1zL2dhbWVDb250cm9sbGVyJztcbmltcG9ydCB7IGdldEFjdGl2ZVBvcnRzLCBtYWtlRWRnZUtleSB9IGZyb20gJy4uL3N5c3RlbXMvbmV0d29ya1NvbHZlcic7XG5pbXBvcnQgeyBCZWFjb25MaW5lSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBNYXBUcmFuc2Zvcm0ge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIHNjYWxlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBhcm1zOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGhhemFyZFNwcml0ZT86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgR3JhbmFyeVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhckdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHZhbHVlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgY29udHJvbGxlciE6IEdhbWVDb250cm9sbGVyO1xuICBwcml2YXRlIG1hcEltZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZXNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZ2xvd0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBicmF6aWVyR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG5vZGVWaXN1YWxzOiBSZWNvcmQ8c3RyaW5nLCBOb2RlVmlzdWFsPiA9IHt9O1xuICBwcml2YXRlIGdyYW5hcnlWaXN1YWxzOiBSZWNvcmQ8c3RyaW5nLCBHcmFuYXJ5VmlzdWFsPiA9IHt9O1xuICBwcml2YXRlIG1hcFR4OiBNYXBUcmFuc2Zvcm0gPSB7IHg6IDAsIHk6IDAsIHc6IDEyODAsIGg6IDcyMCwgc2NhbGU6IDEgfTtcbiAgcHJpdmF0ZSBlbWJlclBhcnRpY2xlczogQXJyYXk8e1xuICAgIHg6IG51bWJlcjtcbiAgICB5OiBudW1iZXI7XG4gICAgdng6IG51bWJlcjtcbiAgICB2eTogbnVtYmVyO1xuICAgIGxpZmU6IG51bWJlcjtcbiAgICBtYXhMaWZlOiBudW1iZXI7XG4gICAgY29sb3I6IG51bWJlcjtcbiAgICBzaXplOiBudW1iZXI7XG4gIH0+ID0gW107XG4gIHByaXZhdGUgcGFydGljbGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIGJydXNoRmxhc2hUaW1lciA9IDA7XG4gIHByaXZhdGUgbGFzdExpdExpbmVzOiBCZWFjb25MaW5lSWRbXSA9IFtdO1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uU3RhdGVDaGFuZ2VkQm91bmQ/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQ2hhaW5MaXRCb3VuZD86IChsaW5lczogQmVhY29uTGluZUlkW10pID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0Q29udHJvbGxlcihjb250cm9sbGVyOiBHYW1lQ29udHJvbGxlcik6IHZvaWQge1xuICAgIHRoaXMuY29udHJvbGxlciA9IGNvbnRyb2xsZXI7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2tvcmVhX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMva29yZWFfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbmFtc2FuX2JlYWNvbicsICdhc3NldHMvc3ByaXRlcy9uYW1zYW5fYmVhY29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmVsYXlfdG93ZXInLCAnYXNzZXRzL3Nwcml0ZXMvcmVsYXlfdG93ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdncmFuYXJ5JywgJ2Fzc2V0cy9zcHJpdGVzL2dyYW5hcnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmb2dfY2xvdWQnLCAnYXNzZXRzL3Nwcml0ZXMvZm9nX2Nsb3VkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmFuZGl0X3JhaWQnLCAnYXNzZXRzL3Nwcml0ZXMvYmFuZGl0X3JhaWQucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMubm9kZVZpc3VhbHMgPSB7fTtcbiAgICB0aGlzLmdyYW5hcnlWaXN1YWxzID0ge307XG4gICAgdGhpcy5lbWJlclBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuXG4gICAgLy8gQmFja2dyb3VuZCBoYW5qaSBwYXJjaG1lbnQgZmlsbFxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignI2RmZDFiNCcpO1xuXG4gICAgLy8gTWFpbiBLb3JlYW4gUGVuaW5zdWxhIHJlbGllZiBtYXBcbiAgICB0aGlzLm1hcEltZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdrb3JlYV9tYXAnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gTGF5ZXIgZm9yIHN0b25lIHJvdXRlIGxpbmVzIGFuZCB2aWJyYW50IGNhbGxpZ3JhcGhpYyBpbmstYnJ1c2ggYmVhY29uIHN0cm9rZXNcbiAgICB0aGlzLnJvdXRlc0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5nbG93R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcblxuICAgIC8vIEJ1aWxkIGFsbCAxNiBCb25nc3UgR3JhcGggTm9kZXNcbiAgICBmb3IgKGNvbnN0IGRlZiBvZiBHUkFQSF9OT0RFUykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKGRlZi5raW5kID09PSAnY2FwaXRhbCcgPyA3IDogNSk7XG4gICAgICBjb25zdCBhcm1zID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgICBjb25zdCB0ZXhLZXkgPSBkZWYua2luZCA9PT0gJ2NhcGl0YWwnID8gJ25hbXNhbl9iZWFjb24nIDogJ3JlbGF5X3Rvd2VyJztcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHRleEtleSkuc2V0T3JpZ2luKDAuNSwgMC41NSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsQmcgPSBkZWYua2luZCA9PT0gJ2NhcGl0YWwnID8gJyMyYzFmMTYnIDogJ3JnYmEoMjQ3LCAyMzksIDIyMiwgMC44OCknO1xuICAgICAgY29uc3QgbGFiZWxDb2xvciA9IGRlZi5raW5kID09PSAnY2FwaXRhbCcgPyAnI2ZmZjdlNScgOiAnIzI2MWQxNic7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDI2LCBkZWYubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBkZWYua2luZCA9PT0gJ2NhcGl0YWwnID8gJzEzcHgnIDogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBsYWJlbENvbG9yLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogbGFiZWxCZyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuXG4gICAgICBjb250YWluZXIuYWRkKFthcm1zLCByaW5nLCBzcHJpdGUsIGxhYmVsXSk7XG5cbiAgICAgIGlmIChkZWYua2luZCA9PT0gJ3JlbGF5Jykge1xuICAgICAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGRcbiAgICAgICAgICAuY2lyY2xlKDAsIDAsIDMwLCAweGZmZmZmZiwgMC4wMDEpXG4gICAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLnJvdGF0ZU5vZGUoZGVmLmlkKTtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGVYOiBzcHJpdGUuc2NhbGVYICogMS4xNSxcbiAgICAgICAgICAgIHNjYWxlWTogc3ByaXRlLnNjYWxlWSAqIDEuMTUsXG4gICAgICAgICAgICBkdXJhdGlvbjogOTAsXG4gICAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgICAgICBjb250YWluZXIuYWRkKGhpdFpvbmUpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLm5vZGVWaXN1YWxzW2RlZi5pZF0gPSB7IGNvbnRhaW5lciwgc3ByaXRlLCByaW5nLCBhcm1zLCBsYWJlbCB9O1xuICAgIH1cblxuICAgIC8vIEZpdmUgY29sb3JlZCBmaXJlIGJyYXppZXJzIG9uIE5hbXNhblxuICAgIHRoaXMuYnJhemllckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOCk7XG5cbiAgICAvLyBCdWlsZCA1IFVpY2hhbmcgR3JhbmFyaWVzXG4gICAgZm9yIChjb25zdCBkZWYgb2YgR1JBTkFSSUVTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNik7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZ3JhbmFyeScpLnNldE9yaWdpbigwLjUsIDAuNTUpO1xuICAgICAgY29uc3QgYmFyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjIsIGRlZi5wcm92aW5jZS5zcGxpdCgnICcpWzBdLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyNjFkMTYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ4LCAyNDEsIDIyNCwgMC45MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG5cbiAgICAgIGNvbnN0IHZhbHVlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC0yNCwgYCR7ZGVmLnN0YXJ0R3JhaW59YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmOWViJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDU0LCA0MCwgMjgsIDAuODUpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDMyLCAweGZmZmZmZiwgMC4wMDEpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5jb250cm9sbGVyLnNlbGVjdEdyYW5hcnkoZGVmLmlkKTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBzcHJpdGUsXG4gICAgICAgICAgc2NhbGVYOiBzcHJpdGUuc2NhbGVYICogMS4xMixcbiAgICAgICAgICBzY2FsZVk6IHNwcml0ZS5zY2FsZVkgKiAxLjEyLFxuICAgICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtzcHJpdGUsIGJhckdmeCwgbGFiZWwsIHZhbHVlVGV4dCwgaGl0Wm9uZV0pO1xuICAgICAgdGhpcy5ncmFuYXJ5VmlzdWFsc1tkZWYuaWRdID0geyBjb250YWluZXIsIHNwcml0ZSwgYmFyR2Z4LCBsYWJlbCwgdmFsdWVUZXh0IH07XG4gICAgfVxuXG4gICAgLy8gRW1iZXIgcGFydGljbGUgbGF5ZXJcbiAgICB0aGlzLnBhcnRpY2xlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg5KTtcblxuICAgIC8vIFN1YnNjcmliZSB0byBjb250cm9sbGVyIGV2ZW50c1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCA9ICgpID0+IHRoaXMucmVkcmF3QWxsKCk7XG4gICAgdGhpcy5vbkNoYWluTGl0Qm91bmQgPSAobGluZXM6IEJlYWNvbkxpbmVJZFtdKSA9PiB7XG4gICAgICB0aGlzLmJydXNoRmxhc2hUaW1lciA9IDEuMDtcbiAgICAgIHRoaXMubGFzdExpdExpbmVzID0gbGluZXM7XG4gICAgICB0aGlzLnNwYXduQ2VsZWJyYXRpb25FbWJlcnMobGluZXMpO1xuICAgIH07XG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgIHRoaXMuY29udHJvbGxlci5vbignY2hhaW5MaXQnLCB0aGlzLm9uQ2hhaW5MaXRCb3VuZCk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGxheW91dFxuICAgIHRoaXMub25SZXNpemVCb3VuZCA9ICgpID0+IHRoaXMubGF5b3V0TWFwKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLm9uUmVzaXplQm91bmQpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgICAgaWYgKHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCkgdGhpcy5jb250cm9sbGVyLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uQ2hhaW5MaXRCb3VuZCkgdGhpcy5jb250cm9sbGVyLm9mZignY2hhaW5MaXQnLCB0aGlzLm9uQ2hhaW5MaXRCb3VuZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dE1hcCgpO1xuICAgIHRoaXMucmVkcmF3QWxsKCk7XG4gIH1cblxuICBwcml2YXRlIHV2VG9Xb3JsZCh1OiBudW1iZXIsIHY6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwVHgueCAtIHRoaXMubWFwVHgudyAvIDIgKyB1ICogdGhpcy5tYXBUeC53LFxuICAgICAgeTogdGhpcy5tYXBUeC55IC0gdGhpcy5tYXBUeC5oIC8gMiArIHYgKiB0aGlzLm1hcFR4LmgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0TWFwKCk6IHZvaWQge1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gUmVzZXJ2ZSBnZW50bGUgYnJlYXRoaW5nIHJvb20gZm9yIHRvcC9ib3R0b20gSFVEIHdoaWxlIGtlZXBpbmcgdGhlIEtvcmVhbiBwZW5pbnN1bGEgaHVnZSAmIGNlbnRlcmVkXG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IHZoID4gdnc7XG4gICAgY29uc3QgcGFkVG9wID0gaXNQb3J0cmFpdCA/IDkyIDogNjg7XG4gICAgY29uc3QgcGFkQm90dG9tID0gaXNQb3J0cmFpdCA/IDg2IDogNjQ7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjQwLCB2aCAtIHBhZFRvcCAtIHBhZEJvdHRvbSk7XG5cbiAgICAvLyBUaGUgS29yZWFuIHBlbmluc3VsYSBvY2N1cGllcyB1IGluIFswLjMwLCAwLjcwXSBhbmQgdiBpbiBbMC4wNiwgMC45NF0gb2YgdGhlIDIwNDh4MTAyNCBtYXAuXG4gICAgLy8gRml0IHZlcnRpY2FsbHkgc28gdGhlIHdob2xlIHBlbmluc3VsYSBpcyBjcmlzcCBhbmQgcHJvbWluZW50OyBvbiBwb3J0cmFpdCBwaG9uZXMsIHpvb20gaW50byB0aGUgcGVuaW5zdWxhIHdpZHRoIVxuICAgIGNvbnN0IHRleFcgPSAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSAxMDI0O1xuICAgIGxldCBzY2FsZSA9IGF2YWlsSCAvICh0ZXhIICogMC45MCk7XG4gICAgaWYgKGlzUG9ydHJhaXQpIHtcbiAgICAgIC8vIEVuc3VyZSBwZW5pbnN1bGEgaG9yaXpvbnRhbCBzcGFuICh+NDIlIG9mIHRleFcpIGZpdHMgaW5zaWRlIHZ3IHdpdGggbWFyZ2luc1xuICAgICAgY29uc3QgbWF4UG9ydHJhaXRTY2FsZSA9ICh2dyAqIDAuOTQpIC8gKHRleFcgKiAwLjQyKTtcbiAgICAgIHNjYWxlID0gTWF0aC5taW4oc2NhbGUsIG1heFBvcnRyYWl0U2NhbGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBPbiBkZXNrdG9wL2xhbmRzY2FwZSwgYWxzbyBlbnN1cmUgZnVsbCBoZWlnaHQgZmlsbHMgbmljZWx5XG4gICAgICBjb25zdCBjb3ZlclNjYWxlID0gTWF0aC5tYXgodncgLyB0ZXhXLCB2aCAvIHRleEgpO1xuICAgICAgc2NhbGUgPSBNYXRoLm1heChzY2FsZSwgY292ZXJTY2FsZSAqIDAuOTYpO1xuICAgIH1cblxuICAgIGNvbnN0IGRyYXdXID0gdGV4VyAqIHNjYWxlO1xuICAgIGNvbnN0IGRyYXdIID0gdGV4SCAqIHNjYWxlO1xuICAgIGNvbnN0IGNlbnRlclggPSB2dyAqIDAuNTtcbiAgICBjb25zdCBjZW50ZXJZID0gcGFkVG9wICsgYXZhaWxIICogMC41O1xuXG4gICAgdGhpcy5tYXBUeCA9IHsgeDogY2VudGVyWCwgeTogY2VudGVyWSwgdzogZHJhd1csIGg6IGRyYXdILCBzY2FsZSB9O1xuICAgIHRoaXMubWFwSW1nLnNldFBvc2l0aW9uKGNlbnRlclgsIGNlbnRlclkpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIGFsbCBub2Rlc1xuICAgIGNvbnN0IGljb25TY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHNjYWxlICogMC4yNywgMC4xMiwgMC4yMCk7XG4gICAgY29uc3QgY2FwaXRhbFNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoc2NhbGUgKiAwLjQ4LCAwLjIwLCAwLjM0KTtcbiAgICBjb25zdCBncmFuYXJ5U2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChzY2FsZSAqIDAuMzAsIDAuMTMsIDAuMjEpO1xuXG4gICAgZm9yIChjb25zdCBkZWYgb2YgR1JBUEhfTk9ERVMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMubm9kZVZpc3VhbHNbZGVmLmlkXTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy51dlRvV29ybGQoZGVmLnUsIGRlZi52KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocHQueCwgcHQueSk7XG4gICAgICB2aXMuc3ByaXRlLnNldFNjYWxlKGRlZi5raW5kID09PSAnY2FwaXRhbCcgPyBjYXBpdGFsU2NhbGUgOiBpY29uU2NhbGUpO1xuICAgICAgdmlzLmxhYmVsLnNldFkoZGVmLmtpbmQgPT09ICdjYXBpdGFsJyA/IDI4IDogMTcpO1xuICAgICAgaWYgKHZpcy5oYXphcmRTcHJpdGUpIHtcbiAgICAgICAgdmlzLmhhemFyZFNwcml0ZS5zZXRTY2FsZShpY29uU2NhbGUgKiAxLjI1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGRlZiBvZiBHUkFOQVJJRVMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuZ3JhbmFyeVZpc3VhbHNbZGVmLmlkXTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy51dlRvV29ybGQoZGVmLnUsIGRlZi52KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocHQueCwgcHQueSk7XG4gICAgICB2aXMuc3ByaXRlLnNldFNjYWxlKGdyYW5hcnlTY2FsZSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWRyYXdBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DZWxlYnJhdGlvbkVtYmVycyhsaW5lczogQmVhY29uTGluZUlkW10pOiB2b2lkIHtcbiAgICBjb25zdCBzb2wgPSB0aGlzLmNvbnRyb2xsZXIuc29sdXRpb247XG4gICAgZm9yIChjb25zdCBsaW5lSWQgb2YgbGluZXMpIHtcbiAgICAgIGNvbnN0IGxpbmVEZWYgPSBCRUFDT05fTElORV9NQVBbbGluZUlkXTtcbiAgICAgIGlmICghbGluZURlZikgY29udGludWU7XG4gICAgICBmb3IgKGNvbnN0IG5vZGUgb2YgR1JBUEhfTk9ERVMpIHtcbiAgICAgICAgaWYgKHNvbC5ub2RlTGluZXNbbm9kZS5pZF0/LmluY2x1ZGVzKGxpbmVJZCkpIHtcbiAgICAgICAgICBjb25zdCBwdCA9IHRoaXMudXZUb1dvcmxkKG5vZGUudSwgbm9kZS52KTtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGFuZyA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgICAgICAgIGNvbnN0IHNwZCA9IDI0ICsgTWF0aC5yYW5kb20oKSAqIDY4O1xuICAgICAgICAgICAgdGhpcy5lbWJlclBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICAgICAgeDogcHQueCxcbiAgICAgICAgICAgICAgeTogcHQueSxcbiAgICAgICAgICAgICAgdng6IE1hdGguY29zKGFuZykgKiBzcGQsXG4gICAgICAgICAgICAgIHZ5OiBNYXRoLnNpbihhbmcpICogc3BkIC0gMjIsXG4gICAgICAgICAgICAgIGxpZmU6IDAuOSArIE1hdGgucmFuZG9tKCkgKiAwLjYsXG4gICAgICAgICAgICAgIG1heExpZmU6IDEuNSxcbiAgICAgICAgICAgICAgY29sb3I6IGkgJSAyID09PSAwID8gbGluZURlZi5jb2xvck51bSA6IDB4ZmZkMzY5LFxuICAgICAgICAgICAgICBzaXplOiAyLjUgKyBNYXRoLnJhbmRvbSgpICogMi41LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlZHJhd0FsbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucm91dGVzR2Z4IHx8ICF0aGlzLmNvbnRyb2xsZXIpIHJldHVybjtcbiAgICBjb25zdCBzb2wgPSB0aGlzLmNvbnRyb2xsZXIuc29sdXRpb247XG4gICAgY29uc3QgcmVsYXlzID0gdGhpcy5jb250cm9sbGVyLnJlbGF5cztcblxuICAgIHRoaXMucm91dGVzR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5nbG93R2Z4LmNsZWFyKCk7XG5cbiAgICAvLyAxLiBEcmF3IGFsbCBncmFwaCBjb3JyaWRvciBlZGdlcyAoc3VidGxlIGRhc2hlZCBpbmsgdHJhaWxzKSArIGFjdGl2ZSBjYWxsaWdyYXBoaWMgaW5rLWJydXNoIHN0cm9rZXNcbiAgICBjb25zdCBkcmF3bkVkZ2VzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChjb25zdCBkZWYgb2YgR1JBUEhfTk9ERVMpIHtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy51dlRvV29ybGQoZGVmLnUsIGRlZi52KTtcbiAgICAgIGZvciAoY29uc3QgbklkIG9mIGRlZi5uZWlnaGJvcnMpIHtcbiAgICAgICAgY29uc3Qga2V5ID0gbWFrZUVkZ2VLZXkoZGVmLmlkLCBuSWQpO1xuICAgICAgICBpZiAoZHJhd25FZGdlcy5oYXMoa2V5KSkgY29udGludWU7XG4gICAgICAgIGRyYXduRWRnZXMuYWRkKGtleSk7XG5cbiAgICAgICAgY29uc3QgbmIgPSBHUkFQSF9OT0RFX01BUFtuSWRdO1xuICAgICAgICBpZiAoIW5iKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgcDIgPSB0aGlzLnV2VG9Xb3JsZChuYi51LCBuYi52KTtcblxuICAgICAgICAvLyBCYXNlIGNhcnRvZ3JhcGhpYyBpbmsgcm91dGUgbGluZVxuICAgICAgICB0aGlzLnJvdXRlc0dmeC5saW5lU3R5bGUoMi41LCAweDRiM2MyYywgMC4zNCk7XG4gICAgICAgIHRoaXMucm91dGVzR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLnJvdXRlc0dmeC5tb3ZlVG8ocDEueCwgcDEueSk7XG4gICAgICAgIHRoaXMucm91dGVzR2Z4LmxpbmVUbyhwMi54LCBwMi55KTtcbiAgICAgICAgdGhpcy5yb3V0ZXNHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIEFjdGl2ZSBjb2xvcmVkIHNpZ25hbCBicnVzaCBzdHJva2VzXG4gICAgICAgIGNvbnN0IGFjdGl2ZUxpbmVzID0gc29sLmVkZ2VMaW5lc1trZXldO1xuICAgICAgICBpZiAoYWN0aXZlTGluZXMgJiYgYWN0aXZlTGluZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gcDIueCAtIHAxLng7XG4gICAgICAgICAgY29uc3QgZHkgPSBwMi55IC0gcDEueTtcbiAgICAgICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSkgfHwgMTtcbiAgICAgICAgICBjb25zdCBueCA9IC1keSAvIGxlbjtcbiAgICAgICAgICBjb25zdCBueSA9IGR4IC8gbGVuO1xuXG4gICAgICAgICAgYWN0aXZlTGluZXMuZm9yRWFjaCgobGluZUlkLCBpZHgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGxpbmVEZWYgPSBCRUFDT05fTElORV9NQVBbbGluZUlkXTtcbiAgICAgICAgICAgIGlmICghbGluZURlZikgcmV0dXJuO1xuICAgICAgICAgICAgY29uc3QgaXNWZXJpZmllZCA9IHNvbC5saXRMaW5lcy5pbmNsdWRlcyhsaW5lSWQpO1xuICAgICAgICAgICAgY29uc3Qgb2Zmc2V0ID1cbiAgICAgICAgICAgICAgYWN0aXZlTGluZXMubGVuZ3RoID09PSAxXG4gICAgICAgICAgICAgICAgPyAwXG4gICAgICAgICAgICAgICAgOiAoaWR4IC0gKGFjdGl2ZUxpbmVzLmxlbmd0aCAtIDEpIC8gMikgKiA1LjU7XG5cbiAgICAgICAgICAgIGNvbnN0IG94ID0gbnggKiBvZmZzZXQ7XG4gICAgICAgICAgICBjb25zdCBveSA9IG55ICogb2Zmc2V0O1xuXG4gICAgICAgICAgICAvLyBXYXJtIG91dGVyIGdsb3cgaWYgdmVyaWZpZWQgdG8gTmFtc2FuXG4gICAgICAgICAgICBpZiAoaXNWZXJpZmllZCkge1xuICAgICAgICAgICAgICBjb25zdCBwdWxzZSA9IDAuMjUgKyAwLjE0ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQgKyBpZHgpO1xuICAgICAgICAgICAgICB0aGlzLmdsb3dHZngubGluZVN0eWxlKDExLCBsaW5lRGVmLmNvbG9yTnVtLCBwdWxzZSk7XG4gICAgICAgICAgICAgIHRoaXMuZ2xvd0dmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgICAgICAgdGhpcy5nbG93R2Z4Lm1vdmVUbyhwMS54ICsgb3gsIHAxLnkgKyBveSk7XG4gICAgICAgICAgICAgIHRoaXMuZ2xvd0dmeC5saW5lVG8ocDIueCArIG94LCBwMi55ICsgb3kpO1xuICAgICAgICAgICAgICB0aGlzLmdsb3dHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBDcmlzcCB0cmFkaXRpb25hbCBpbmstYnJ1c2ggc3Ryb2tlXG4gICAgICAgICAgICB0aGlzLmdsb3dHZngubGluZVN0eWxlKGlzVmVyaWZpZWQgPyA1LjIgOiAzLjIsIGxpbmVEZWYuY29sb3JOdW0sIGlzVmVyaWZpZWQgPyAwLjk2IDogMC42NSk7XG4gICAgICAgICAgICB0aGlzLmdsb3dHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgICB0aGlzLmdsb3dHZngubW92ZVRvKHAxLnggKyBveCwgcDEueSArIG95KTtcbiAgICAgICAgICAgIHRoaXMuZ2xvd0dmeC5saW5lVG8ocDIueCArIG94LCBwMi55ICsgb3kpO1xuICAgICAgICAgICAgdGhpcy5nbG93R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIERyYXcgZWFjaCBub2RlJ3MgYWN0aXZlIGRpcmVjdGlvbmFsIGNvbm5lY3RvciBhcm1zLCByaW5ncywgYW5kIGhhemFyZHNcbiAgICBmb3IgKGNvbnN0IGRlZiBvZiBHUkFQSF9OT0RFUykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5ub2RlVmlzdWFsc1tkZWYuaWRdO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICB2aXMuYXJtcy5jbGVhcigpO1xuICAgICAgdmlzLnJpbmcuY2xlYXIoKTtcblxuICAgICAgY29uc3QgcDEgPSB0aGlzLnV2VG9Xb3JsZChkZWYudSwgZGVmLnYpO1xuICAgICAgY29uc3Qgbm9kZUNvbG9ycyA9IHNvbC5ub2RlTGluZXNbZGVmLmlkXSA/PyBbXTtcbiAgICAgIGNvbnN0IHByaW1hcnlDb2xvciA9XG4gICAgICAgIG5vZGVDb2xvcnMubGVuZ3RoID4gMFxuICAgICAgICAgID8gQkVBQ09OX0xJTkVfTUFQW25vZGVDb2xvcnNbMF1dPy5jb2xvck51bSA/PyAweGQ5NmIyN1xuICAgICAgICAgIDogZGVmLmxpbmVJZFxuICAgICAgICAgID8gQkVBQ09OX0xJTkVfTUFQW2RlZi5saW5lSWRdLmNvbG9yTnVtXG4gICAgICAgICAgOiAweDVjNDYzMjtcblxuICAgICAgaWYgKGRlZi5raW5kID09PSAnb3JpZ2luJyAmJiBkZWYubGluZUlkKSB7XG4gICAgICAgIGNvbnN0IGMgPSBCRUFDT05fTElORV9NQVBbZGVmLmxpbmVJZF0uY29sb3JOdW07XG4gICAgICAgIHZpcy5yaW5nLmZpbGxTdHlsZShjLCAwLjI1KTtcbiAgICAgICAgdmlzLnJpbmcuZmlsbENpcmNsZSgwLCAwLCAyNCk7XG4gICAgICAgIHZpcy5yaW5nLmxpbmVTdHlsZSgzLCBjLCAwLjk1KTtcbiAgICAgICAgdmlzLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDIxKTtcbiAgICAgIH0gZWxzZSBpZiAoZGVmLmtpbmQgPT09ICdyZWxheScpIHtcbiAgICAgICAgY29uc3Qgc3QgPSByZWxheXNbZGVmLmlkXTtcbiAgICAgICAgY29uc3QgYWN0aXZlUG9ydHMgPSBnZXRBY3RpdmVQb3J0cyhkZWYuaWQsIHJlbGF5cyk7XG5cbiAgICAgICAgLy8gRHJhdyBjbGVhciBkaXJlY3Rpb25hbCBjb25uZWN0b3IgYXJtcyBwb2ludGluZyB0b3dhcmQgYWN0aXZlIG5laWdoYm9ycyFcbiAgICAgICAgY29uc3QgYXJtTGVuID0gMjg7XG4gICAgICAgIGZvciAoY29uc3QgbmJJZCBvZiBhY3RpdmVQb3J0cykge1xuICAgICAgICAgIGNvbnN0IG5iID0gR1JBUEhfTk9ERV9NQVBbbmJJZF07XG4gICAgICAgICAgaWYgKCFuYikgY29udGludWU7XG4gICAgICAgICAgY29uc3QgcDIgPSB0aGlzLnV2VG9Xb3JsZChuYi51LCBuYi52KTtcbiAgICAgICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHAyLnkgLSBwMS55LCBwMi54IC0gcDEueCk7XG4gICAgICAgICAgY29uc3QgYXggPSBNYXRoLmNvcyhhbmcpICogYXJtTGVuO1xuICAgICAgICAgIGNvbnN0IGF5ID0gTWF0aC5zaW4oYW5nKSAqIGFybUxlbjtcblxuICAgICAgICAgIC8vIERhcmsgb3V0bGluZSBmb3IgaGlnaCBjb250cmFzdCBvbiBwYXJjaG1lbnRcbiAgICAgICAgICB2aXMuYXJtcy5saW5lU3R5bGUoOCwgMHgyNjFjMTQsIDAuODUpO1xuICAgICAgICAgIHZpcy5hcm1zLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHZpcy5hcm1zLm1vdmVUbygwLCAwKTtcbiAgICAgICAgICB2aXMuYXJtcy5saW5lVG8oYXgsIGF5KTtcbiAgICAgICAgICB2aXMuYXJtcy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgICAvLyBDb2xvcmVkIGJyYXNzL2ZpcmUgaW5uZXIgYXJtXG4gICAgICAgICAgdmlzLmFybXMubGluZVN0eWxlKDQuNSwgbm9kZUNvbG9ycy5sZW5ndGggPiAwID8gcHJpbWFyeUNvbG9yIDogMHhlNWI5NWMsIDEpO1xuICAgICAgICAgIHZpcy5hcm1zLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHZpcy5hcm1zLm1vdmVUbygwLCAwKTtcbiAgICAgICAgICB2aXMuYXJtcy5saW5lVG8oYXgsIGF5KTtcbiAgICAgICAgICB2aXMuYXJtcy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgICAvLyBTbWFsbCBnbG93aW5nIGFycm93aGVhZCBkb3QgYXQgYXJtIHRpcFxuICAgICAgICAgIHZpcy5hcm1zLmZpbGxTdHlsZShub2RlQ29sb3JzLmxlbmd0aCA+IDAgPyAweGZmZjNjNCA6IDB4ZjRlM2I4LCAxKTtcbiAgICAgICAgICB2aXMuYXJtcy5maWxsQ2lyY2xlKGF4LCBheSwgMy41KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFN1YnRsZSBzdG9uZS1iYXNlIHJpbmdcbiAgICAgICAgY29uc3QgaXNMaXQgPSBub2RlQ29sb3JzLnNvbWUoKGwpID0+IHNvbC5saXRMaW5lcy5pbmNsdWRlcyhsKSk7XG4gICAgICAgIHZpcy5yaW5nLmxpbmVTdHlsZSgyLjUsIGlzTGl0ID8gcHJpbWFyeUNvbG9yIDogMHg1YzQ2MzIsIGlzTGl0ID8gMC45NSA6IDAuNDUpO1xuICAgICAgICB2aXMucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgMTkpO1xuXG4gICAgICAgIC8vIEhhemFyZCBvdmVybGF5IChGb2cgb3IgQmFuZGl0IFJhaWQpXG4gICAgICAgIGlmIChzdD8uZm9nZ2VkIHx8IHN0Py5yYWlkZWQpIHtcbiAgICAgICAgICBjb25zdCBoS2V5ID0gc3QuZm9nZ2VkID8gJ2ZvZ19jbG91ZCcgOiAnYmFuZGl0X3JhaWQnO1xuICAgICAgICAgIGlmICghdmlzLmhhemFyZFNwcml0ZSkge1xuICAgICAgICAgICAgdmlzLmhhemFyZFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIC00LCBoS2V5KS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgICAgICAgdmlzLmNvbnRhaW5lci5hZGQodmlzLmhhemFyZFNwcml0ZSk7XG4gICAgICAgICAgfSBlbHNlIGlmICh2aXMuaGF6YXJkU3ByaXRlLnRleHR1cmUua2V5ICE9PSBoS2V5KSB7XG4gICAgICAgICAgICB2aXMuaGF6YXJkU3ByaXRlLnNldFRleHR1cmUoaEtleSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IGljb25TY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWFwVHguc2NhbGUgKiAwLjM4LCAwLjE2LCAwLjI4KTtcbiAgICAgICAgICB2aXMuaGF6YXJkU3ByaXRlLnNldFZpc2libGUodHJ1ZSkuc2V0U2NhbGUoaWNvblNjYWxlKTtcbiAgICAgICAgfSBlbHNlIGlmICh2aXMuaGF6YXJkU3ByaXRlKSB7XG4gICAgICAgICAgdmlzLmhhemFyZFNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBUdXRvcmlhbCBoaWdobGlnaHQgcmluZyBvbiByX25lMSBkdXJpbmcgU3RlcCAxXG4gICAgICBpZiAodGhpcy5jb250cm9sbGVyLnR1dG9yaWFsU3RlcCA9PT0gMSAmJiBkZWYuaWQgPT09ICdyX25lMScpIHtcbiAgICAgICAgY29uc3QgciA9IDI4ICsgNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2KTtcbiAgICAgICAgdmlzLnJpbmcubGluZVN0eWxlKDQsIDB4ZDk0YTNmLCAwLjk1KTtcbiAgICAgICAgdmlzLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIHIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIERyYXcgTmFtc2FuJ3MgNSBjb2xvcmVkIGZpcmUgYnJhemllcnNcbiAgICB0aGlzLmJyYXppZXJHZnguY2xlYXIoKTtcbiAgICBjb25zdCBuYW1zYW5QdCA9IHRoaXMudXZUb1dvcmxkKDAuNDc1LCAwLjUzNSk7XG4gICAgQkVBQ09OX0xJTkVTLmZvckVhY2goKGxpbmUsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgYnggPSBuYW1zYW5QdC54ICsgKGlkeCAtIDIpICogMTE7XG4gICAgICBjb25zdCBieSA9IG5hbXNhblB0LnkgLSAyNjtcbiAgICAgIGNvbnN0IGxpdCA9IHNvbC5saXRMaW5lcy5pbmNsdWRlcyhsaW5lLmlkKTtcbiAgICAgIHRoaXMuYnJhemllckdmeC5maWxsU3R5bGUoMHgyYTFmMTcsIDAuOSk7XG4gICAgICB0aGlzLmJyYXppZXJHZnguZmlsbENpcmNsZShieCwgYnksIDUuNSk7XG4gICAgICBpZiAobGl0KSB7XG4gICAgICAgIHRoaXMuYnJhemllckdmeC5maWxsU3R5bGUobGluZS5jb2xvck51bSwgMSk7XG4gICAgICAgIHRoaXMuYnJhemllckdmeC5maWxsQ2lyY2xlKGJ4LCBieSwgNC4yKTtcbiAgICAgICAgdGhpcy5icmF6aWVyR2Z4LmZpbGxTdHlsZSgweGZmZjRjMiwgMC45KTtcbiAgICAgICAgdGhpcy5icmF6aWVyR2Z4LmZpbGxDaXJjbGUoYngsIGJ5IC0gMSwgMS44KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYnJhemllckdmeC5maWxsU3R5bGUoMHg2ZTYyNTcsIDAuNjUpO1xuICAgICAgICB0aGlzLmJyYXppZXJHZnguZmlsbENpcmNsZShieCwgYnksIDMuMik7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyA0LiBEcmF3IFVpY2hhbmcgR3JhbmFyaWVzICYgbGl2ZSBncmFpbiBsZXZlbCBiYXJzXG4gICAgZm9yIChjb25zdCBkZWYgb2YgR1JBTkFSSUVTKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLmdyYW5hcnlWaXN1YWxzW2RlZi5pZF07XG4gICAgICBjb25zdCBzdCA9IHRoaXMuY29udHJvbGxlci5ncmFuYXJpZXNbZGVmLmlkXTtcbiAgICAgIGlmICghdmlzIHx8ICFzdCkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHBjdCA9IFBoYXNlci5NYXRoLkNsYW1wKHN0LmdyYWluIC8gZGVmLm1heEdyYWluLCAwLCAxKTtcbiAgICAgIHZpcy5iYXJHZnguY2xlYXIoKTtcblxuICAgICAgLy8gSGlnaGxpZ2h0IHJpbmcgaWYgc2VsZWN0ZWQgb3IgdHV0b3JpYWwgU3RlcCAyIHRhcmdldCAoSGFtZ3llb25nKVxuICAgICAgY29uc3QgaXNUdXRUYXJnZXQgPSB0aGlzLmNvbnRyb2xsZXIudHV0b3JpYWxTdGVwID09PSAyICYmIGRlZi5pZCA9PT0gJ2dfaGFtZ3llb25nJztcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLmNvbnRyb2xsZXIuc2VsZWN0ZWRHcmFuYXJ5SWQgPT09IGRlZi5pZDtcbiAgICAgIGlmIChpc1R1dFRhcmdldCB8fCBpc1NlbGVjdGVkIHx8IHN0LnN0YXJ2aW5nKSB7XG4gICAgICAgIGNvbnN0IGNvbCA9IHN0LnN0YXJ2aW5nID8gMHhjODNlMzcgOiBpc1R1dFRhcmdldCA/IDB4ZDg5YTI5IDogMHgyNDc4NWQ7XG4gICAgICAgIGNvbnN0IHJhZCA9IDI2ICsgKGlzVHV0VGFyZ2V0IHx8IHN0LnN0YXJ2aW5nID8gNCAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2KSA6IDApO1xuICAgICAgICB2aXMuYmFyR2Z4LmxpbmVTdHlsZSgzLjUsIGNvbCwgMC45NSk7XG4gICAgICAgIHZpcy5iYXJHZnguc3Ryb2tlQ2lyY2xlKDAsIDAsIHJhZCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEdyYWluIGJhciByaWdodCBiZW5lYXRoIHNwcml0ZVxuICAgICAgY29uc3QgYncgPSA0MjtcbiAgICAgIGNvbnN0IGJoID0gNztcbiAgICAgIGNvbnN0IGJ4ID0gLWJ3IC8gMjtcbiAgICAgIGNvbnN0IGJ5ID0gMTM7XG4gICAgICB2aXMuYmFyR2Z4LmZpbGxTdHlsZSgweDJiMjAxNiwgMC44NSk7XG4gICAgICB2aXMuYmFyR2Z4LmZpbGxSb3VuZGVkUmVjdChieCAtIDEsIGJ5IC0gMSwgYncgKyAyLCBiaCArIDIsIDMpO1xuICAgICAgY29uc3QgYmFyQ29sID0gcGN0IDwgMC4yNSA/IDB4ZDk0YTNmIDogcGN0IDwgMC41ID8gMHhkODlhMjkgOiAweDVhYTE0YTtcbiAgICAgIHZpcy5iYXJHZnguZmlsbFN0eWxlKGJhckNvbCwgMSk7XG4gICAgICB2aXMuYmFyR2Z4LmZpbGxSb3VuZGVkUmVjdChieCwgYnksIE1hdGgubWF4KDIsIGJ3ICogcGN0KSwgYmgsIDIpO1xuXG4gICAgICB2aXMudmFsdWVUZXh0LnNldFRleHQoYCR7TWF0aC5yb3VuZChzdC5ncmFpbil9YCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIFN0ZXAgc2ltdWxhdGlvbiB0aW1lclxuICAgIHRoaXMuY29udHJvbGxlci5zaW0oZHQpO1xuXG4gICAgLy8gU3VidGxlIGFtYmllbnQgcHVsc2UgZm9yIGdsb3dpbmcgY2hhaW5zLCB0dXRvcmlhbCByaW5ncywgYW5kIGVtYmVyc1xuICAgIGlmICh0aGlzLmJydXNoRmxhc2hUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYnJ1c2hGbGFzaFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5icnVzaEZsYXNoVGltZXIgLSBkdCk7XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gb2NjYXNpb25hbCB3YXJtIGVtYmVycyBvbiBsaXQgTmFtc2FuICYgYWN0aXZlIG9yaWdpbnNcbiAgICBpZiAodGhpcy5jb250cm9sbGVyLnNvbHV0aW9uLmxpdExpbmVzLmxlbmd0aCA+IDAgJiYgTWF0aC5yYW5kb20oKSA8IGR0ICogOCkge1xuICAgICAgY29uc3QgbGluZUlkID1cbiAgICAgICAgdGhpcy5jb250cm9sbGVyLnNvbHV0aW9uLmxpdExpbmVzW1xuICAgICAgICAgIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHRoaXMuY29udHJvbGxlci5zb2x1dGlvbi5saXRMaW5lcy5sZW5ndGgpXG4gICAgICAgIF07XG4gICAgICBjb25zdCBwdCA9IHRoaXMudXZUb1dvcmxkKDAuNDc1LCAwLjUzNSk7XG4gICAgICB0aGlzLmVtYmVyUGFydGljbGVzLnB1c2goe1xuICAgICAgICB4OiBwdC54ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMzQsXG4gICAgICAgIHk6IHB0LnkgLSAyNCxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE0LFxuICAgICAgICB2eTogLTE4IC0gTWF0aC5yYW5kb20oKSAqIDI0LFxuICAgICAgICBsaWZlOiAwLjksXG4gICAgICAgIG1heExpZmU6IDAuOSxcbiAgICAgICAgY29sb3I6IEJFQUNPTl9MSU5FX01BUFtsaW5lSWRdPy5jb2xvck51bSA/PyAweGZmYzg1NyxcbiAgICAgICAgc2l6ZTogMi4yLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlICYgcmVuZGVyIGVtYmVyIHBhcnRpY2xlc1xuICAgIHRoaXMucGFydGljbGVHZnguY2xlYXIoKTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5lbWJlclBhcnRpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMuZW1iZXJQYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAocC5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5lbWJlclBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC54ICs9IHAudnggKiBkdDtcbiAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICBjb25zdCBhbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKHAubGlmZSAvIHAubWF4TGlmZSwgMCwgMSk7XG4gICAgICB0aGlzLnBhcnRpY2xlR2Z4LmZpbGxTdHlsZShwLmNvbG9yLCBhbHBoYSk7XG4gICAgICB0aGlzLnBhcnRpY2xlR2Z4LmZpbGxDaXJjbGUocC54LCBwLnksIHAuc2l6ZSAqICgwLjYgKyAwLjQgKiBhbHBoYSkpO1xuICAgIH1cblxuICAgIC8vIFBlcmlvZGljYWxseSByZWZyZXNoIHN1YnRsZSBhbmltYXRpb25zIChnbG93IHB1bHNlICYgdHV0b3JpYWwgcmluZ3MpIGF0IH4yMEh6XG4gICAgaWYgKE1hdGguZmxvb3IodGhpcy5hbmltVGltZSAqIDIwKSAhPT0gTWF0aC5mbG9vcigodGhpcy5hbmltVGltZSAtIGR0KSAqIDIwKSkge1xuICAgICAgdGhpcy5yZWRyYXdBbGwoKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBCZWFjb25MaW5lRGVmLFxuICBFZHVQb3B1cCxcbiAgR3JhbmFyeURlZixcbiAgR3JhcGhOb2RlRGVmLFxuICBNb250aENvbmZpZyxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgQkVBQ09OX0xJTkVTOiBCZWFjb25MaW5lRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2NyaW1zb24nLFxuICAgIG5hbWU6ICdMaW5lIDEgXHUyMDIyIENyaW1zb24nLFxuICAgIHJlZ2lvbjogJ0hhbWd5ZW9uZyAoTm9ydGhlYXN0KScsXG4gICAgY29sb3JIZXg6ICcjYzgzZTM3JyxcbiAgICBjb2xvck51bTogMHhjODNlMzcsXG4gICAgb3JpZ2luTm9kZUlkOiAnb19jcmltc29uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXp1cmUnLFxuICAgIG5hbWU6ICdMaW5lIDIgXHUyMDIyIEF6dXJlJyxcbiAgICByZWdpb246ICdHeWVvbmdzYW5nIChTb3V0aGVhc3QpJyxcbiAgICBjb2xvckhleDogJyMyODYyOWUnLFxuICAgIGNvbG9yTnVtOiAweDI4NjI5ZSxcbiAgICBvcmlnaW5Ob2RlSWQ6ICdvX2F6dXJlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ29sZCcsXG4gICAgbmFtZTogJ0xpbmUgMyBcdTIwMjIgR29sZCcsXG4gICAgcmVnaW9uOiAnUHllb25nYW4gSW5sYW5kIChOb3J0aCknLFxuICAgIGNvbG9ySGV4OiAnI2M5OGExOCcsXG4gICAgY29sb3JOdW06IDB4Yzk4YTE4LFxuICAgIG9yaWdpbk5vZGVJZDogJ29fZ29sZCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2phZGUnLFxuICAgIG5hbWU6ICdMaW5lIDQgXHUyMDIyIEphZGUnLFxuICAgIHJlZ2lvbjogJ1llbGxvdyBTZWEgQ29hc3QgKE5vcnRod2VzdCknLFxuICAgIGNvbG9ySGV4OiAnIzI0ODI2NCcsXG4gICAgY29sb3JOdW06IDB4MjQ4MjY0LFxuICAgIG9yaWdpbk5vZGVJZDogJ29famFkZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Zpb2xldCcsXG4gICAgbmFtZTogJ0xpbmUgNSBcdTIwMjIgVmlvbGV0JyxcbiAgICByZWdpb246ICdKZW9sbGEgKFNvdXRod2VzdCknLFxuICAgIGNvbG9ySGV4OiAnIzc5M2Y5OScsXG4gICAgY29sb3JOdW06IDB4NzkzZjk5LFxuICAgIG9yaWdpbk5vZGVJZDogJ29fdmlvbGV0JyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBCRUFDT05fTElORV9NQVA6IFJlY29yZDxzdHJpbmcsIEJlYWNvbkxpbmVEZWY+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBCRUFDT05fTElORVMubWFwKChsKSA9PiBbbC5pZCwgbF0pXG4pO1xuXG4vKipcbiAqIDE2LW5vZGUgS29yZWFuIFBlbmluc3VsYSBCb25nc3UgR3JhcGggcG9zaXRpb25lZCBhY2N1cmF0ZWx5IG92ZXIgYXNzZXRzL2JhY2tncm91bmRzL2tvcmVhX21hcC5wbmcuXG4gKiBFdmVyeSByZWxheSBub2RlIGhhcyAzIG9yIDQgbmVpZ2hib3JzIHdpdGggZWxib3cgKDItcG9ydCkgb3IgVC1qdW5jdGlvbiAoMy1wb3J0KSByb3RhdGlvbnMsXG4gKiBndWFyYW50ZWVpbmcgYWx0ZXJuYXRlIGJ5cGFzcyByb3V0ZXMgYXJvdW5kIEZvZyBhbmQgQmFuZGl0IFJhaWRzLlxuICovXG5leHBvcnQgY29uc3QgR1JBUEhfTk9ERVM6IEdyYXBoTm9kZURlZltdID0gW1xuICAvLyBDYXBpdGFsXG4gIHtcbiAgICBpZDogJ25hbXNhbicsXG4gICAgbmFtZTogJ05hbXNhbiAoSGFueWFuZyknLFxuICAgIGtpbmQ6ICdjYXBpdGFsJyxcbiAgICB1OiAwLjQ3NSxcbiAgICB2OiAwLjUzNSxcbiAgICBuZWlnaGJvcnM6IFsncl9uZTInLCAncl9uMicsICdyX253MicsICdyX3NlMicsICdyX3N3MiddLFxuICAgIHByb3ZpbmNlSWQ6ICdnX2hhbnlhbmcnLFxuICB9LFxuXG4gIC8vIDUgQm9yZGVyL0NvYXN0YWwgT3JpZ2luIFN0YXRpb25zXG4gIHtcbiAgICBpZDogJ29fY3JpbXNvbicsXG4gICAgbmFtZTogJ0d5ZW9uZ2hldW5nIEZyb250aWVyJyxcbiAgICBraW5kOiAnb3JpZ2luJyxcbiAgICBsaW5lSWQ6ICdjcmltc29uJyxcbiAgICB1OiAwLjYxOCxcbiAgICB2OiAwLjExMCxcbiAgICBuZWlnaGJvcnM6IFsncl9uZTEnXSxcbiAgICBwcm92aW5jZUlkOiAnZ19oYW1neWVvbmcnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvX2dvbGQnLFxuICAgIG5hbWU6ICdHYW5nZ3llIEJvcmRlcicsXG4gICAga2luZDogJ29yaWdpbicsXG4gICAgbGluZUlkOiAnZ29sZCcsXG4gICAgdTogMC40ODgsXG4gICAgdjogMC4xNjUsXG4gICAgbmVpZ2hib3JzOiBbJ3JfbjEnXSxcbiAgICBwcm92aW5jZUlkOiAnZ19weWVvbmdhbicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ29famFkZScsXG4gICAgbmFtZTogJ1VpanUgQ29hc3QnLFxuICAgIGtpbmQ6ICdvcmlnaW4nLFxuICAgIGxpbmVJZDogJ2phZGUnLFxuICAgIHU6IDAuMzc2LFxuICAgIHY6IDAuMjg1LFxuICAgIG5laWdoYm9yczogWydyX253MSddLFxuICAgIHByb3ZpbmNlSWQ6ICdnX3B5ZW9uZ2FuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnb19henVyZScsXG4gICAgbmFtZTogJ0RvbmduYWUgUG9ydCcsXG4gICAga2luZDogJ29yaWdpbicsXG4gICAgbGluZUlkOiAnYXp1cmUnLFxuICAgIHU6IDAuNTk1LFxuICAgIHY6IDAuNzk4LFxuICAgIG5laWdoYm9yczogWydyX3NlMSddLFxuICAgIHByb3ZpbmNlSWQ6ICdnX2d5ZW9uZ3NhbmcnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvX3Zpb2xldCcsXG4gICAgbmFtZTogJ1N1bmNoZW9uIENvYXN0JyxcbiAgICBraW5kOiAnb3JpZ2luJyxcbiAgICBsaW5lSWQ6ICd2aW9sZXQnLFxuICAgIHU6IDAuNDU4LFxuICAgIHY6IDAuODYyLFxuICAgIG5laWdoYm9yczogWydyX3N3MSddLFxuICAgIHByb3ZpbmNlSWQ6ICdnX2plb2xsYScsXG4gIH0sXG5cbiAgLy8gMTAgTW91bnRhaW4gUmVsYXkgTm9kZXNcbiAge1xuICAgIGlkOiAncl9uZTEnLFxuICAgIG5hbWU6ICdIYW1oZXVuZyBSaWRnZScsXG4gICAga2luZDogJ3JlbGF5JyxcbiAgICB1OiAwLjU1NixcbiAgICB2OiAwLjI1OCxcbiAgICBuZWlnaGJvcnM6IFsnb19jcmltc29uJywgJ3JfbmUyJywgJ3JfbjEnXSxcbiAgICAvLyAyLWFybSByZWxheTogWzAsMV09c291dGggdG8gcl9uZTIsIFswLDJdPXdlc3QgdG8gcl9uMSwgWzEsMl09YnJpZGdlXG4gICAgcm90YXRpb25zOiBbXG4gICAgICBbMCwgMV0sXG4gICAgICBbMCwgMl0sXG4gICAgICBbMSwgMl0sXG4gICAgXSxcbiAgICBkZWZhdWx0Um90YXRpb246IDAsXG4gICAgcHJvdmluY2VJZDogJ2dfaGFtZ3llb25nJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncl9uZTInLFxuICAgIG5hbWU6ICdDaGVvcndvbiBQYXNzJyxcbiAgICBraW5kOiAncmVsYXknLFxuICAgIHU6IDAuNTQyLFxuICAgIHY6IDAuNDMyLFxuICAgIG5laWdoYm9yczogWydyX25lMScsICdyX24yJywgJ3Jfc2UxJywgJ25hbXNhbiddLFxuICAgIC8vIDMtYXJtIFQtanVuY3Rpb246IGNvbm5lY3RzIDMgb2YgNCBuZWlnaGJvcnNcbiAgICByb3RhdGlvbnM6IFtcbiAgICAgIFswLCAyLCAzXSwgLy8gcl9uZTEgKyByX3NlMSAtPiBuYW1zYW4gKGRlZmF1bHQgcHJpbWFyeSlcbiAgICAgIFswLCAxLCAzXSwgLy8gcl9uZTEgKyByX24yIC0+IG5hbXNhblxuICAgICAgWzEsIDIsIDNdLCAvLyByX24yICsgcl9zZTEgLT4gbmFtc2FuXG4gICAgICBbMCwgMSwgMl0sIC8vIGJ5cGFzc2VzIG5hbXNhbiAoZGlzY29ubmVjdGVkISlcbiAgICBdLFxuICAgIGRlZmF1bHRSb3RhdGlvbjogMCxcbiAgICBwcm92aW5jZUlkOiAnZ19oYW55YW5nJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncl9uMScsXG4gICAgbmFtZTogJ015b2h5YW5nIFBlYWsnLFxuICAgIGtpbmQ6ICdyZWxheScsXG4gICAgdTogMC40NzgsXG4gICAgdjogMC4zMDIsXG4gICAgbmVpZ2hib3JzOiBbJ29fZ29sZCcsICdyX25lMScsICdyX253MScsICdyX24yJ10sXG4gICAgcm90YXRpb25zOiBbXG4gICAgICBbMCwgMSwgM10sIC8vIG9fZ29sZCArIHJfbmUxIC0+IHJfbjJcbiAgICAgIFswLCAyLCAzXSwgLy8gb19nb2xkICsgcl9udzEgLT4gcl9uMlxuICAgICAgWzEsIDIsIDNdLCAvLyByX25lMSArIHJfbncxIC0+IHJfbjJcbiAgICAgIFswLCAxLCAyXSwgLy8gbm9ydGggcmluZyBvbmx5IChvZmYgc291dGghKVxuICAgIF0sXG4gICAgZGVmYXVsdFJvdGF0aW9uOiAwLFxuICAgIHByb3ZpbmNlSWQ6ICdnX3B5ZW9uZ2FuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncl9uMicsXG4gICAgbmFtZTogJ0dhZXNlb25nIEdhdGUnLFxuICAgIGtpbmQ6ICdyZWxheScsXG4gICAgdTogMC40NjAsXG4gICAgdjogMC40MTUsXG4gICAgbmVpZ2hib3JzOiBbJ3JfbjEnLCAncl9uZTInLCAncl9udzEnLCAnbmFtc2FuJ10sXG4gICAgcm90YXRpb25zOiBbXG4gICAgICBbMCwgMiwgM10sIC8vIHJfbjEgKyByX253MSAtPiBuYW1zYW5cbiAgICAgIFswLCAxLCAzXSwgLy8gcl9uMSArIHJfbmUyIC0+IG5hbXNhblxuICAgICAgWzEsIDIsIDNdLCAvLyByX25lMiArIHJfbncxIC0+IG5hbXNhblxuICAgICAgWzAsIDEsIDJdLCAvLyBvZmYgbmFtc2FuXG4gICAgXSxcbiAgICBkZWZhdWx0Um90YXRpb246IDAsXG4gICAgcHJvdmluY2VJZDogJ2dfaGFueWFuZycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JfbncxJyxcbiAgICBuYW1lOiAnUHllb25neWFuZyBCbHVmZicsXG4gICAga2luZDogJ3JlbGF5JyxcbiAgICB1OiAwLjQwNCxcbiAgICB2OiAwLjM5MixcbiAgICBuZWlnaGJvcnM6IFsnb19qYWRlJywgJ3JfbjEnLCAncl9uMicsICdyX253MiddLFxuICAgIHJvdGF0aW9uczogW1xuICAgICAgWzAsIDIsIDNdLCAvLyBvX2phZGUgKyByX24yIC0+IHJfbncyXG4gICAgICBbMCwgMSwgM10sIC8vIG9famFkZSArIHJfbjEgLT4gcl9udzJcbiAgICAgIFswLCAxLCAyXSwgLy8gb19qYWRlIC0+IHJfbjIgKGJ5cGFzcyByX253MilcbiAgICAgIFsxLCAyLCAzXSwgLy8gb2ZmIG9famFkZVxuICAgIF0sXG4gICAgZGVmYXVsdFJvdGF0aW9uOiAwLFxuICAgIHByb3ZpbmNlSWQ6ICdnX3B5ZW9uZ2FuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncl9udzInLFxuICAgIG5hbWU6ICdIYWVqdSBQb2ludCcsXG4gICAga2luZDogJ3JlbGF5JyxcbiAgICB1OiAwLjM5OCxcbiAgICB2OiAwLjUyOCxcbiAgICBuZWlnaGJvcnM6IFsncl9udzEnLCAncl9zdzInLCAnbmFtc2FuJ10sXG4gICAgcm90YXRpb25zOiBbXG4gICAgICBbMCwgMl0sIC8vIHJfbncxIC0+IG5hbXNhblxuICAgICAgWzEsIDJdLCAvLyByX3N3MiAtPiBuYW1zYW5cbiAgICAgIFswLCAxXSwgLy8gb2ZmIG5hbXNhblxuICAgIF0sXG4gICAgZGVmYXVsdFJvdGF0aW9uOiAwLFxuICAgIHByb3ZpbmNlSWQ6ICdnX3B5ZW9uZ2FuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncl9zZTEnLFxuICAgIG5hbWU6ICdBbmRvbmcgUGVhaycsXG4gICAga2luZDogJ3JlbGF5JyxcbiAgICB1OiAwLjU3NixcbiAgICB2OiAwLjY1MixcbiAgICBuZWlnaGJvcnM6IFsnb19henVyZScsICdyX3NlMicsICdyX25lMiddLFxuICAgIHJvdGF0aW9uczogW1xuICAgICAgWzAsIDFdLCAvLyBvX2F6dXJlIC0+IHJfc2UyXG4gICAgICBbMCwgMl0sIC8vIG9fYXp1cmUgLT4gcl9uZTIgKGZvZyBieXBhc3MhKVxuICAgICAgWzEsIDJdLCAvLyBvZmYgb19henVyZVxuICAgIF0sXG4gICAgZGVmYXVsdFJvdGF0aW9uOiAwLFxuICAgIHByb3ZpbmNlSWQ6ICdnX2d5ZW9uZ3NhbmcnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyX3NlMicsXG4gICAgbmFtZTogJ0pvcnllb25nIFBhc3MnLFxuICAgIGtpbmQ6ICdyZWxheScsXG4gICAgdTogMC41MjIsXG4gICAgdjogMC42NDIsXG4gICAgbmVpZ2hib3JzOiBbJ3Jfc2UxJywgJ3Jfc3cxJywgJ3Jfc3cyJywgJ25hbXNhbiddLFxuICAgIHJvdGF0aW9uczogW1xuICAgICAgWzAsIDEsIDNdLCAvLyByX3NlMSArIHJfc3cxIC0+IG5hbXNhblxuICAgICAgWzAsIDIsIDNdLCAvLyByX3NlMSArIHJfc3cyIC0+IG5hbXNhblxuICAgICAgWzEsIDIsIDNdLCAvLyByX3N3MSArIHJfc3cyIC0+IG5hbXNhblxuICAgICAgWzAsIDEsIDJdLCAvLyBvZmYgbmFtc2FuXG4gICAgXSxcbiAgICBkZWZhdWx0Um90YXRpb246IDAsXG4gICAgcHJvdmluY2VJZDogJ2dfZ3llb25nc2FuZycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Jfc3cxJyxcbiAgICBuYW1lOiAnSmVvbmp1IFJpZGdlJyxcbiAgICBraW5kOiAncmVsYXknLFxuICAgIHU6IDAuNDY0LFxuICAgIHY6IDAuNzQ4LFxuICAgIG5laWdoYm9yczogWydvX3Zpb2xldCcsICdyX3N3MicsICdyX3NlMiddLFxuICAgIHJvdGF0aW9uczogW1xuICAgICAgWzAsIDFdLCAvLyBvX3Zpb2xldCAtPiByX3N3MlxuICAgICAgWzAsIDJdLCAvLyBvX3Zpb2xldCAtPiByX3NlMiAoYnlwYXNzIHJfc3cyISlcbiAgICAgIFsxLCAyXSwgLy8gb2ZmIG9fdmlvbGV0XG4gICAgXSxcbiAgICBkZWZhdWx0Um90YXRpb246IDAsXG4gICAgcHJvdmluY2VJZDogJ2dfamVvbGxhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncl9zdzInLFxuICAgIG5hbWU6ICdHb25nanUgSGlsbCcsXG4gICAga2luZDogJ3JlbGF5JyxcbiAgICB1OiAwLjQyOCxcbiAgICB2OiAwLjYzNSxcbiAgICBuZWlnaGJvcnM6IFsncl9zdzEnLCAncl9udzInLCAncl9zZTInLCAnbmFtc2FuJ10sXG4gICAgcm90YXRpb25zOiBbXG4gICAgICBbMCwgMiwgM10sIC8vIHJfc3cxICsgcl9zZTIgLT4gbmFtc2FuXG4gICAgICBbMCwgMSwgM10sIC8vIHJfc3cxICsgcl9udzIgLT4gbmFtc2FuXG4gICAgICBbMSwgMiwgM10sIC8vIHJfbncyICsgcl9zZTIgLT4gbmFtc2FuXG4gICAgICBbMCwgMSwgMl0sIC8vIG9mZiBuYW1zYW5cbiAgICBdLFxuICAgIGRlZmF1bHRSb3RhdGlvbjogMCxcbiAgICBwcm92aW5jZUlkOiAnZ19qZW9sbGEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdSQVBIX05PREVfTUFQOiBSZWNvcmQ8c3RyaW5nLCBHcmFwaE5vZGVEZWY+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBHUkFQSF9OT0RFUy5tYXAoKG4pID0+IFtuLmlkLCBuXSlcbik7XG5cbmV4cG9ydCBjb25zdCBHUkFOQVJJRVM6IEdyYW5hcnlEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZ19oYW1neWVvbmcnLFxuICAgIG5hbWU6ICdIYW1neWVvbmcgVWljaGFuZycsXG4gICAgcHJvdmluY2U6ICdIYW1neWVvbmcgKE5FKScsXG4gICAgdTogMC42MzIsXG4gICAgdjogMC4yNTgsXG4gICAgbWF4R3JhaW46IDEyMCxcbiAgICBzdGFydEdyYWluOiAzOCxcbiAgICBiYXNlRGVtYW5kOiAxOCxcbiAgICBjb25uZWN0ZWRHcmFuYXJpZXM6IFsnZ19oYW55YW5nJywgJ2dfcHllb25nYW4nXSxcbiAgICBpc0NvYXN0YWxQb3J0OiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ19weWVvbmdhbicsXG4gICAgbmFtZTogJ1B5ZW9uZ2FuIFVpY2hhbmcnLFxuICAgIHByb3ZpbmNlOiAnUHllb25nYW4gKE5XKScsXG4gICAgdTogMC4zMzUsXG4gICAgdjogMC4zOTgsXG4gICAgbWF4R3JhaW46IDEyMCxcbiAgICBzdGFydEdyYWluOiA1OCxcbiAgICBiYXNlRGVtYW5kOiAxOCxcbiAgICBjb25uZWN0ZWRHcmFuYXJpZXM6IFsnZ19oYW55YW5nJywgJ2dfaGFtZ3llb25nJ10sXG4gICAgaXNDb2FzdGFsUG9ydDogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dfaGFueWFuZycsXG4gICAgbmFtZTogJ0hhbnlhbmcgQ2VudHJhbCcsXG4gICAgcHJvdmluY2U6ICdHeWVvbmdnaSAoQ2FwaXRhbCknLFxuICAgIHU6IDAuNTg4LFxuICAgIHY6IDAuNTMwLFxuICAgIG1heEdyYWluOiAxNTAsXG4gICAgc3RhcnRHcmFpbjogNzgsXG4gICAgYmFzZURlbWFuZDogMjAsXG4gICAgY29ubmVjdGVkR3JhbmFyaWVzOiBbJ2dfaGFtZ3llb25nJywgJ2dfcHllb25nYW4nLCAnZ19neWVvbmdzYW5nJywgJ2dfamVvbGxhJ10sXG4gICAgaXNDb2FzdGFsUG9ydDogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dfZ3llb25nc2FuZycsXG4gICAgbmFtZTogJ0d5ZW9uZ3NhbmcgVWljaGFuZycsXG4gICAgcHJvdmluY2U6ICdHeWVvbmdzYW5nIChTRSknLFxuICAgIHU6IDAuNjQyLFxuICAgIHY6IDAuNzIyLFxuICAgIG1heEdyYWluOiAxNDAsXG4gICAgc3RhcnRHcmFpbjogODYsXG4gICAgYmFzZURlbWFuZDogMTYsXG4gICAgY29ubmVjdGVkR3JhbmFyaWVzOiBbJ2dfaGFueWFuZycsICdnX2plb2xsYSddLFxuICAgIGlzQ29hc3RhbFBvcnQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dfamVvbGxhJyxcbiAgICBuYW1lOiAnSmVvbGxhIFVpY2hhbmcnLFxuICAgIHByb3ZpbmNlOiAnSmVvbGxhIChTVyknLFxuICAgIHU6IDAuMzg4LFxuICAgIHY6IDAuNzk4LFxuICAgIG1heEdyYWluOiAxNDAsXG4gICAgc3RhcnRHcmFpbjogOTAsXG4gICAgYmFzZURlbWFuZDogMTYsXG4gICAgY29ubmVjdGVkR3JhbmFyaWVzOiBbJ2dfaGFueWFuZycsICdnX2d5ZW9uZ3NhbmcnXSxcbiAgICBpc0NvYXN0YWxQb3J0OiB0cnVlLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdSQU5BUllfTUFQOiBSZWNvcmQ8c3RyaW5nLCBHcmFuYXJ5RGVmPiA9IE9iamVjdC5mcm9tRW50cmllcyhcbiAgR1JBTkFSSUVTLm1hcCgoZykgPT4gW2cuaWQsIGddKVxuKTtcblxuZXhwb3J0IGNvbnN0IE1PTlRIUzogTW9udGhDb25maWdbXSA9IFtcbiAge1xuICAgIG1vbnRoOiAxLFxuICAgIHNlYXNvbk5hbWU6ICdMYXRlIFdpbnRlcicsXG4gICAgbHVuYXJMYWJlbDogJ01vbnRoIDEgXHUyMDIyIEZpcnN0IFdhdGNoJyxcbiAgICBpc0hhcnZlc3Q6IGZhbHNlLFxuICAgIG5pZ2h0RHVyYXRpb25TZWM6IDEyMCxcbiAgICBmb2dOb2RlczogW10sXG4gICAgcmFpZE5vZGVzOiBbXSxcbiAgICAvLyBHZW50bGUgb25ib2FyZGluZzogMyBsaW5lcyBhbHJlYWR5IGNsb3NlLCAzIHF1aWNrIHJvdGF0aW9ucyBjb21wbGV0ZSBhbGwgNSFcbiAgICBzY3JhbWJsZVJvdGF0aW9uczoge1xuICAgICAgcl9uZTE6IDIsIC8vIDEgY2xpY2sgdG8gYWxpZ24gQ3JpbXNvbiEgKFR1dG9yaWFsIHRhcmdldClcbiAgICAgIHJfc2UxOiAyLCAvLyAxIGNsaWNrIHRvIGFsaWduIEF6dXJlXG4gICAgICByX3N3MTogMiwgLy8gMSBjbGljayB0byBhbGlnbiBWaW9sZXRcbiAgICB9LFxuICAgIGludHJvUG9wdXBJZDogJ2ludHJvX2JvbmdzdScsXG4gIH0sXG4gIHtcbiAgICBtb250aDogMixcbiAgICBzZWFzb25OYW1lOiAnRWFybHkgU3ByaW5nJyxcbiAgICBsdW5hckxhYmVsOiAnTW9udGggMiBcdTIwMjIgTGVhbiBTcHJpbmcgQmVnaW5zJyxcbiAgICBpc0hhcnZlc3Q6IGZhbHNlLFxuICAgIG5pZ2h0RHVyYXRpb25TZWM6IDEwNSxcbiAgICBmb2dOb2RlczogW10sXG4gICAgcmFpZE5vZGVzOiBbXSxcbiAgICBzY3JhbWJsZVJvdGF0aW9uczoge1xuICAgICAgcl9uZTI6IDMsXG4gICAgICByX24xOiAzLFxuICAgICAgcl9udzE6IDMsXG4gICAgICByX3NlMjogMyxcbiAgICAgIHJfc3cyOiAzLFxuICAgIH0sXG4gICAgaW50cm9Qb3B1cElkOiAnaW50cm9fcmF0aW9ucycsXG4gIH0sXG4gIHtcbiAgICBtb250aDogMyxcbiAgICBzZWFzb25OYW1lOiAnTWlkIFNwcmluZyAoQm9yaXRnb2dhZSknLFxuICAgIGx1bmFyTGFiZWw6ICdNb250aCAzIFx1MjAyMiBNb3VudGFpbiBGb2cnLFxuICAgIGlzSGFydmVzdDogZmFsc2UsXG4gICAgbmlnaHREdXJhdGlvblNlYzogMTEwLFxuICAgIGZvZ05vZGVzOiBbJ3JfbmUyJ10sIC8vIEZvcmNlcyBDcmltc29uIHRvIHJlcm91dGUgd2VzdCB2aWEgcl9uZTEgLT4gcl9uMSAtPiByX24yIC0+IG5hbXNhbiFcbiAgICByYWlkTm9kZXM6IFtdLFxuICAgIHNjcmFtYmxlUm90YXRpb25zOiB7XG4gICAgICByX25lMTogMCwgLy8gbmVlZHMgMSBjbGljayB0byBwb2ludCB3ZXN0IHRvIHJfbjFcbiAgICAgIHJfbjE6IDEsICAvLyBuZWVkcyBjbGljayB0byBpbmNsdWRlIHJfbmUxICsgb19nb2xkIC0+IHJfbjJcbiAgICAgIHJfbjI6IDMsXG4gICAgICByX3NlMTogMixcbiAgICAgIHJfc3cxOiAyLFxuICAgIH0sXG4gICAgaW50cm9Qb3B1cElkOiAnaW50cm9fZm9nJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoOiA0LFxuICAgIHNlYXNvbk5hbWU6ICdMYXRlIFNwcmluZycsXG4gICAgbHVuYXJMYWJlbDogJ01vbnRoIDQgXHUyMDIyIENvYXN0YWwgVHJhZGUnLFxuICAgIGlzSGFydmVzdDogZmFsc2UsXG4gICAgbmlnaHREdXJhdGlvblNlYzogMTA1LFxuICAgIGZvZ05vZGVzOiBbJ3Jfc2UyJ10sIC8vIEZvcmNlcyBBenVyZSB0byByZXJvdXRlIG5vcnRoIHZpYSByX3NlMSAtPiByX25lMiAtPiBuYW1zYW4hXG4gICAgcmFpZE5vZGVzOiBbXSxcbiAgICBzY3JhbWJsZVJvdGF0aW9uczoge1xuICAgICAgcl9zZTE6IDAsIC8vIG5lZWRzIDEgY2xpY2sgdG8gcm91dGUgbm9ydGggdG8gcl9uZTJcbiAgICAgIHJfbmUyOiAxLCAvLyBuZWVkcyBjbGljayB0byBjb25uZWN0IHJfbmUxICsgcl9zZTEgLT4gbmFtc2FuXG4gICAgICByX253MjogMixcbiAgICAgIHJfc3cyOiAzLFxuICAgICAgcl9uMjogMyxcbiAgICB9LFxuICAgIHRyYWRlT2ZmZXI6IHtcbiAgICAgIGlkOiAndHJhZGVfbTQnLFxuICAgICAgdGl0bGU6ICdEb25nbmFlIE1hcml0aW1lIEdyYWluIENvbnZveScsXG4gICAgICBmcm9tUHJvdmluY2VOYW1lOiAnQ29hc3RhbCBNZXJjaGFudHMnLFxuICAgICAgdG9HcmFuYXJ5SWQ6ICdnX2hhbWd5ZW9uZycsXG4gICAgICBncmFpbkdhaW46IDQwLFxuICAgICAgY29zdExhYmVsOiAnMjAgR3JhaW4gZnJvbSBKZW9sbGEnLFxuICAgICAgZ3JhaW5Db3N0RnJvbUlkOiAnZ19qZW9sbGEnLFxuICAgICAgZ3JhaW5Db3N0QW1vdW50OiAyMCxcbiAgICB9LFxuICAgIGludHJvUG9wdXBJZDogJ2ludHJvX3RyYWRlJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoOiA1LFxuICAgIHNlYXNvbk5hbWU6ICdFYXJseSBTdW1tZXInLFxuICAgIGx1bmFyTGFiZWw6ICdNb250aCA1IFx1MjAyMiBCYW5kaXQgUmFpZHMnLFxuICAgIGlzSGFydmVzdDogZmFsc2UsXG4gICAgbmlnaHREdXJhdGlvblNlYzogMTE1LFxuICAgIGZvZ05vZGVzOiBbXSxcbiAgICByYWlkTm9kZXM6IFsncl9zdzInXSwgLy8gQmFuZGl0cyBhdHRhY2sgR29uZ2p1IEhpbGwgXHUyMDE0IHBsYXllciBjYW4gZGlzcGF0Y2ggZ3VhcmRzIE9SIHJlcm91dGUgdmlhIHJfc3cxIC0+IHJfc2UyIC0+IG5hbXNhbiFcbiAgICBzY3JhbWJsZVJvdGF0aW9uczoge1xuICAgICAgcl9zdzE6IDAsXG4gICAgICByX3NlMjogMyxcbiAgICAgIHJfbjE6IDMsXG4gICAgICByX253MTogMyxcbiAgICAgIHJfbmUxOiAyLFxuICAgIH0sXG4gICAgdHJhZGVPZmZlcjoge1xuICAgICAgaWQ6ICd0cmFkZV9tNScsXG4gICAgICB0aXRsZTogJ1NvdXRoZXJuIFJpdmVyIEJhcmdlIFJlbGllZicsXG4gICAgICBmcm9tUHJvdmluY2VOYW1lOiAnR3llb25nc2FuZyBHdWlsZCcsXG4gICAgICB0b0dyYW5hcnlJZDogJ2dfcHllb25nYW4nLFxuICAgICAgZ3JhaW5HYWluOiAzNSxcbiAgICAgIGNvc3RMYWJlbDogJzYgU3RhYmlsaXR5IChSb3lhbCBWb3VjaGVyKScsXG4gICAgICBzdGFiaWxpdHlDb3N0OiA2LFxuICAgIH0sXG4gICAgaW50cm9Qb3B1cElkOiAnaW50cm9fcmFpZHMnLFxuICB9LFxuICB7XG4gICAgbW9udGg6IDYsXG4gICAgc2Vhc29uTmFtZTogJ1N1bW1lciBIYXJ2ZXN0JyxcbiAgICBsdW5hckxhYmVsOiAnTW9udGggNiBcdTIwMjIgRmluYWwgV2F0Y2ggJiBIYXJ2ZXN0JyxcbiAgICBpc0hhcnZlc3Q6IHRydWUsXG4gICAgbmlnaHREdXJhdGlvblNlYzogMTIwLFxuICAgIGZvZ05vZGVzOiBbJ3JfbncyJ10sIC8vIEphZGUgcmVyb3V0ZXMgdmlhIHJfbncxIC0+IHJfbjIgLT4gbmFtc2FuXG4gICAgcmFpZE5vZGVzOiBbJ3JfbmUyJ10sIC8vIENyaW1zb24gcmVyb3V0ZXMgdmlhIHJfbmUxIC0+IHJfbjEgLT4gcl9uMiAtPiBuYW1zYW4gKG9yIHBsYXllciBjbGVhcnMgcmFpZCEpXG4gICAgc2NyYW1ibGVSb3RhdGlvbnM6IHtcbiAgICAgIHJfbncxOiAzLFxuICAgICAgcl9uZTE6IDAsXG4gICAgICByX24xOiAzLFxuICAgICAgcl9uMjogMyxcbiAgICAgIHJfc2UxOiAyLFxuICAgICAgcl9zdzE6IDIsXG4gICAgfSxcbiAgICBoYXJ2ZXN0Qm9udXNQZXJHcmFuYXJ5OiAzNSxcbiAgICBpbnRyb1BvcHVwSWQ6ICdpbnRyb19oYXJ2ZXN0JyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFRFVfUE9QVVBTOiBSZWNvcmQ8c3RyaW5nLCBFZHVQb3B1cD4gPSB7XG4gIGludHJvX2JvbmdzdToge1xuICAgIGlkOiAnaW50cm9fYm9uZ3N1JyxcbiAgICB0YWc6ICdSb3lhbCBTZWNyZXRhcmlhdCBCcmllZmluZyBcdTIwMjIgTW9udGggMScsXG4gICAgdGl0bGU6ICdCb25nc3UgXHUyMDE0IFRoZSBGaXZlLUxpbmUgQmVhY29uIFN5c3RlbScsXG4gICAgYm9keTogJ1dlbGNvbWUsIFJveWFsIFNlY3JldGFyaWF0IE9mZmljZXIhIEVhY2ggbmlnaHQsIGZpdmUgc2lnbmFsIGZpcmUgbGluZXMgY2FycnkgYW4gYWxsLWNsZWFyIG1lc3NhZ2UgZnJvbSBLb3JlYVx1MjAxOXMgYm9yZGVycyB0byBOYW1zYW4gaW4gSGFueWFuZyAodGhlIGNhcGl0YWwpLiBUYXAgb3IgY2xpY2sgYW55IHN0b25lIHJlbGF5IHRvd2VyIHRvIHJvdGF0ZSBpdHMgc2lnbmFsIGFybXMgdW50aWwgYWxsIDUgY29sb3JlZCBsaW5lcyBjb25uZWN0IHRvIE5hbXNhbi4nLFxuICAgIHZvY2FiOiAnQm9uZ3N1IChcdUJEMDlcdUMyMTgpID0gU2lnbmFsIEZpcmUgVG93ZXJzLiBIYW55YW5nIChcdUQ1NUNcdUM1OTEpID0gVGhlIEpvc2VvbiBjYXBpdGFsIGNpdHkgKG1vZGVybi1kYXkgU2VvdWwpLCBjcm93bmVkIGJ5IE1vdW50IE5hbXNhbi4nLFxuICAgIHJlYWxXb3JsZDogJ0p1c3QgbGlrZSBtb2Rlcm4gZmliZXItb3B0aWMgbmV0d29ya3MgYW5kIGVtZXJnZW5jeSBhbGVydCB0b3dlcnMsIEJvbmdzdSByZWxheSBjaGFpbnMgY291bGQgc2VuZCBhIG1lc3NhZ2UgYWNyb3NzIHRoZSBlbnRpcmUgcGVuaW5zdWxhIGluIGp1c3QgYSBmZXcgaG91cnMuJyxcbiAgfSxcbiAgaW50cm9fcmF0aW9uczoge1xuICAgIGlkOiAnaW50cm9fcmF0aW9ucycsXG4gICAgdGFnOiAnUmVzb3VyY2UgTWFuYWdlbWVudCBcdTIwMjIgTW9udGggMicsXG4gICAgdGl0bGU6ICdVaWNoYW5nIEdyYW5hcmllcyAmIERhaWx5IFJhdGlvbiBDYXBzJyxcbiAgICBib2R5OiAnV2ludGVyIHJpY2Ugc3RvcmVzIGFyZSBzaHJpbmtpbmchIEVhY2ggbW9udGgsIGV2ZXJ5IHByb3ZpbmNlIGNvbnN1bWVzIGdyYWluIGZyb20gaXRzIFVpY2hhbmcgcmVsaWVmIGdyYW5hcnkuIFVzZSB0aGUgUmF0aW9uIENhcCBiYXIgYXQgdGhlIGJvdHRvbSB0byBiYWxhbmNlIGZvb2Qgc3VwcGx5IGFuZCBwdWJsaWMgbW9yYWxlOiBTdHJpY3Qgc2F2ZXMgZ3JhaW4gKC0zMCUgdXNlKSBidXQgbG93ZXJzIFN0YWJpbGl0eTsgR2VuZXJvdXMgYm9vc3RzIFN0YWJpbGl0eSBidXQgdXNlcyBtb3JlIGdyYWluLicsXG4gICAgdm9jYWI6ICdVaWNoYW5nIChcdUM3NThcdUNDM0QpID0gU3RhdGUgUmVsaWVmIEdyYW5hcmllcyB0aGF0IGxlbnQgZ3JhaW4gdG8gZmFtaWxpZXMgaW4gc3ByaW5nIGFuZCByZWZpbGxlZCBhdCBoYXJ2ZXN0LiBCb3JpdGdvZ2FlID0gXCJCYXJsZXkgSHVtcCxcIiB0aGUgbGVhbiBzcHJpbmcgd2Vla3MgYmVmb3JlIG5ldyBjcm9wcyByaXBlbi4nLFxuICAgIHJlYWxXb3JsZDogJ1NldHRpbmcgcmF0aW9uIGNhcHMgaXMganVzdCBsaWtlIGhvdXNlaG9sZCBidWRnZXRpbmcgb3IgY2l0eSB3YXRlciBjb25zZXJ2YXRpb25cdTIwMTRhZGp1c3RpbmcgZGFpbHkgdXNhZ2UgZWFybHkgcHJldmVudHMgYW4gZW1lcmdlbmN5IHNob3J0YWdlIGxhdGVyLicsXG4gIH0sXG4gIGludHJvX2ZvZzoge1xuICAgIGlkOiAnaW50cm9fZm9nJyxcbiAgICB0YWc6ICdXZWF0aGVyIEhhemFyZCBcdTIwMjIgTW9udGggMycsXG4gICAgdGl0bGU6ICdIZWF2eSBNb3VudGFpbiBGb2cgQmxvY2tzIFNpZ25hbHMhJyxcbiAgICBib2R5OiAnRGVuc2Ugc3ByaW5nIG1pc3QgaGFzIGJsYW5rZXRlZCBDaGVvcndvbiBQYXNzISBTaWduYWxzIGNhbm5vdCBwYXNzIHRocm91Z2ggYSBmb2dnZWQgdG93ZXIuIFJvdGF0ZSBuZWlnaGJvcmluZyBtb3VudGFpbiByZWxheXMgdG8gcmVyb3V0ZSB0aGUgQ3JpbXNvbiBiZWFjb24gd2VzdCB0aHJvdWdoIHRoZSBub3J0aGVybiByaWRnZSBzbyBpdCBzdGlsbCByZWFjaGVzIE5hbXNhbi4nLFxuICAgIHZvY2FiOiAnQWx0ZXJuYXRlIFJlbGF5IFBhdGggPSBBIGJhY2t1cCByb3V0ZSBjb25uZWN0aW5nIHR3byBzdGF0aW9ucyB3aGVuIHRoZSBtYWluIG1vdW50YWluIHBhc3MgaXMgYmxvY2tlZCBieSB3ZWF0aGVyLicsXG4gICAgcmVhbFdvcmxkOiAnSW50ZXJuZXQgcm91dGVycyBhbmQgYWlybGluZSBkaXNwYXRjaGVycyBkbyB0aGlzIGV2ZXJ5IHNlY29uZDogd2hlbiBhIHN0b3JtIG9yIG91dGFnZSBibG9ja3Mgb25lIGh1YiwgdHJhZmZpYyBhdXRvbWF0aWNhbGx5IHJlcm91dGVzIHRocm91Z2ggYmFja3VwIG5vZGVzLicsXG4gIH0sXG4gIGludHJvX3RyYWRlOiB7XG4gICAgaWQ6ICdpbnRyb190cmFkZScsXG4gICAgdGFnOiAnU3VwcGx5IENoYWluIExvZ2lzdGljcyBcdTIwMjIgTW9udGggNCcsXG4gICAgdGl0bGU6ICdUcmFkZSBOZWdvdGlhdGlvbnMgJiBFbWVyZ2VuY3kgUmF0aW9ucycsXG4gICAgYm9keTogJ0NvYXN0YWwgcHJvdmluY2VzIGxpa2UgSmVvbGxhIGFuZCBHeWVvbmdzYW5nIGhvbGQgbGFyZ2VyIHJpY2Ugc3VycGx1c2VzIHRoYW4gdGhlIG5vcnRoZXJuIG1vdW50YWlucy4gQ2xpY2sgdGhlIGdvbGRlbiBUcmFkZSBPZmZlciBidXR0b24gYXQgdGhlIGJvdHRvbSB0byBzaGlwIGdyYWluIG5vcnRoLCBvciBjbGljayBhbnkgVWljaGFuZyBncmFuYXJ5IHRvIHRyYW5zZmVyIHNhY2tzIGFuZCByZWxlYXNlIEVtZXJnZW5jeSBSYXRpb25zIGlmIGEgcHJvdmluY2UgcnVucyBkYW5nZXJvdXNseSBsb3cuJyxcbiAgICB2b2NhYjogJ1ByZS1Qb3NpdGlvbmluZyA9IE1vdmluZyBlbWVyZ2VuY3kgc3VwcGxpZXMgdG8gdnVsbmVyYWJsZSByZWdpb25zIEJFRk9SRSBhIHNob3J0YWdlIGhpdHMsIHJhdGhlciB0aGFuIHdhaXRpbmcgZm9yIGEgY3Jpc2lzLicsXG4gICAgcmVhbFdvcmxkOiAnTW9kZXJuIGRpc2FzdGVyIHJlbGllZiBhZ2VuY2llcyAobGlrZSBGRU1BIGFuZCBmb29kIGJhbmtzKSBwcmUtcG9zaXRpb24gZm9vZCBhbmQgc3VwcGxpZXMgYWhlYWQgb2Ygc2Vhc29uYWwgc3Rvcm1zIGFuZCB1c2UgcmVnaW9uYWwgdHJhZGUgaHVicyB0byBiYWxhbmNlIHN1cnBsdXNlcy4nLFxuICB9LFxuICBpbnRyb19yYWlkczoge1xuICAgIGlkOiAnaW50cm9fcmFpZHMnLFxuICAgIHRhZzogJ0luZnJhc3RydWN0dXJlIFNlY3VyaXR5IFx1MjAyMiBNb250aCA1JyxcbiAgICB0aXRsZTogJ0JhbmRpdCBSYWlkcyBUaHJlYXRlbiBNb3VudGFpbiBSZWxheXMhJyxcbiAgICBib2R5OiAnQmFuZGl0cyBoYXZlIHJhaWRlZCBHb25nanUgSGlsbCEgQSByYWlkZWQgc3RhdGlvbiBibG9ja3MgYmVhY29uIHNpZ25hbHMgYW5kIGRyYWlucyBuZWFyYnkgZ3JhbmFyeSBzdG9yZXMgYXQgbW9udGhcdTIwMTlzIGVuZC4gWW91IGNhbiBlaXRoZXIgY2xpY2sgdGhlIHJhaWRlZCB0b3dlciB0byBEaXNwYXRjaCBHdWFyZHMgKGNvc3RzIDEwIGdyYWluIGZyb20gdGhlIGxvY2FsIGdyYW5hcnkgdG8gcmVzdG9yZSBpdCkgT1IgcmVyb3V0ZSB0aGUgVmlvbGV0IGJlYWNvbiBlYXN0IHRocm91Z2ggSm9yeWVvbmcgUGFzcy4nLFxuICAgIHZvY2FiOiAnSW5mcmFzdHJ1Y3R1cmUgUmVzaWxpZW5jZSA9IENob29zaW5nIHdoZXRoZXIgdG8gcmVwYWlyIGEgZGFtYWdlZCBsaW5rIGRpcmVjdGx5IG9yIHJvdXRlIGFyb3VuZCBpdCB0byBrZWVwIGNyaXRpY2FsIHNlcnZpY2VzIHJ1bm5pbmcuJyxcbiAgICByZWFsV29ybGQ6ICdQb3dlciBncmlkIGVuZ2luZWVycyBhbmQgY3liZXJzZWN1cml0eSB0ZWFtcyBmYWNlIHRoaXMgZXhhY3QgdHJhZGUtb2ZmOiBpc29sYXRlIGFuZCByb3V0ZSBhcm91bmQgYSBjb21wcm9taXNlZCBzdGF0aW9uIHdoaWxlIGRpc3BhdGNoaW5nIHJlcGFpciBjcmV3cy4nLFxuICB9LFxuICBpbnRyb19oYXJ2ZXN0OiB7XG4gICAgaWQ6ICdpbnRyb19oYXJ2ZXN0JyxcbiAgICB0YWc6ICdGaW5hbCBXYXRjaCBcdTIwMjIgTW9udGggNicsXG4gICAgdGl0bGU6ICdTdW1tZXIgSGFydmVzdCBBcHByb2FjaGVzIScsXG4gICAgYm9keTogJ1RoZSBlYXJseSBiYXJsZXkgYW5kIHJpY2UgaGFydmVzdCBpcyByZWFkeSEgU3Vydml2ZSB0aGlzIGZpbmFsIHdhdGNoIGJ5IGxpZ2h0aW5nIGFsbCA1IGJlYWNvbiBjaGFpbnMgdGhyb3VnaCBib3RoIGNvYXN0YWwgZm9nIGFuZCBhIG1vdW50YWluIHJhaWQgd2hpbGUga2VlcGluZyBldmVyeSBwcm92aW5jZSBmZWQuIFZlcmlmeSB0aGUgbmlnaHQgdG8gY2VsZWJyYXRlIGEgcHJvc3Blcm91cyBoYXJ2ZXN0IScsXG4gICAgdm9jYWI6ICdTZWFzb25hbCBDeWNsZSA9IEJhbGFuY2luZyBsZWFuIG1vbnRocyAoaGlnaCBjb25zZXJ2YXRpb24pIHdpdGggaGFydmVzdCBtb250aHMgKHJlcGxlbmlzaGluZyByZXNlcnZlcyBmb3IgdGhlIHllYXIgYWhlYWQpLicsXG4gICAgcmVhbFdvcmxkOiAnQWdyaWN1bHR1cmUsIHJlbmV3YWJsZSBlbmVyZ3kgZ3JpZHMsIGFuZCBwdWJsaWMgYnVkZ2V0cyBhbGwgcGxhbiBhcm91bmQgc2Vhc29uYWwgY3ljbGVzXHUyMDE0c2F2aW5nIGR1cmluZyBzdXJwbHVzIHNlYXNvbnMgdG8gc3RheSByZXNpbGllbnQgdGhyb3VnaCBsZWFuIG9uZXMuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9FTlRSSUVTOiBBcnJheTx7IHRlcm06IHN0cmluZzsgZGVmOiBzdHJpbmc7IGxpbms6IHN0cmluZyB9PiA9IFtcbiAge1xuICAgIHRlcm06ICdCb25nc3UgKFNpZ25hbCBGaXJlcyknLFxuICAgIGRlZjogJ0tvcmVhXHUyMDE5cyBoaXN0b3JpYyBuZXR3b3JrIG9mIGhpbGx0b3AgYmVhY29uIHRvd2VycyB0aGF0IHJlbGF5ZWQgc21va2UgYnkgZGF5IGFuZCBmaXJlIGJ5IG5pZ2h0IGFjcm9zcyBmaXZlIG1haW4gbGluZXMgdG8gTmFtc2FuLicsXG4gICAgbGluazogJ1JlYWwtV29ybGQgTGluazogRWFybHkgbG9uZy1kaXN0YW5jZSB0ZWxlY29tbXVuaWNhdGlvbnMgJiByZWR1bmRhbnQgbmV0d29yayByb3V0aW5nLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnSGFueWFuZyAmIE1vdW50IE5hbXNhbicsXG4gICAgZGVmOiAnVGhlIGNhcGl0YWwgY2l0eSBvZiBKb3Nlb24gKG1vZGVybiBTZW91bCkuIEZpdmUgc3RvbmUgYnJhemllcnMgYXRvcCBOYW1zYW4gcmVjZWl2ZWQgbmlnaHRseSBhbGwtY2xlYXIgc2lnbmFscyBmcm9tIGFsbCBmaXZlIGZyb250aWVycy4nLFxuICAgIGxpbms6ICdSZWFsLVdvcmxkIExpbms6IENlbnRyYWwgY29tbWFuZCBjZW50ZXJzIHRoYXQgbW9uaXRvciBuYXRpb253aWRlIGluZnJhc3RydWN0dXJlLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVWljaGFuZyAoUmVsaWVmIEdyYW5hcmllcyknLFxuICAgIGRlZjogJ1N0YXRlLXJ1biBncmFpbiBzdG9yZWhvdXNlcyBidWlsdCBpbiBlYWNoIHByb3ZpbmNlIHRvIGxlbmQgcmljZSBkdXJpbmcgbGVhbiBzcHJpbmcgbW9udGhzIGFuZCBwcm90ZWN0IGNvbW11bml0aWVzIGZyb20gZmFtaW5lLicsXG4gICAgbGluazogJ1JlYWwtV29ybGQgTGluazogUHVibGljIGZvb2QgYmFua3MsIGVtZXJnZW5jeSByZXNlcnZlcywgYW5kIGRpc2FzdGVyIHByZXBhcmVkbmVzcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0Jvcml0Z29nYWUgKExlYW4gU3ByaW5nKScsXG4gICAgZGVmOiAnTGl0ZXJhbGx5IFwiQmFybGV5IEh1bXBcIlx1MjAxNHRoZSBzcHJpbmcgbW9udGhzIHdoZW4gd2ludGVyIGdyYWluIHJhbiBsb3cgYmVmb3JlIHRoZSBzdW1tZXIgYmFybGV5IGNyb3AgY291bGQgYmUgaGFydmVzdGVkLicsXG4gICAgbGluazogJ1JlYWwtV29ybGQgTGluazogU2Vhc29uYWwgYnVkZ2V0aW5nIGFuZCBwbGFubmluZyBzYXZpbmdzIGFoZWFkIG9mIGxlYW4gcGVyaW9kcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0RhaWx5IENvbnN1bXB0aW9uIENhcCcsXG4gICAgZGVmOiAnQSByZWFsbS13aWRlIHBvbGljeSBzZXR0aW5nIGhvdyBtdWNoIGdyYWluIGVhY2ggcHJvdmluY2UgdXNlcyBwZXIgbW9udGgsIHRyYWRpbmcgb2ZmIGZvb2QgbG9uZ2V2aXR5IGFnYWluc3QgcHVibGljIG1vcmFsZS4nLFxuICAgIGxpbms6ICdSZWFsLVdvcmxkIExpbms6IFJlc291cmNlIGNvbnNlcnZhdGlvbiBhbmQgYmFsYW5jaW5nIHNob3J0LXRlcm0gY29tZm9ydCB3aXRoIGxvbmctdGVybSBzZWN1cml0eS4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgeyBCRUFDT05fTElORVMsIEdSQVBIX05PREVfTUFQIH0gZnJvbSAnLi4vZGF0YS9tYXBEYXRhJztcbmltcG9ydCB7IEJlYWNvbkxpbmVJZCwgUmVsYXlTdGF0ZSwgU2lnbmFsU29sdXRpb24gfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBtYWtlRWRnZUtleShhOiBzdHJpbmcsIGI6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBhIDwgYiA/IGAke2F9fCR7Yn1gIDogYCR7Yn18JHthfWA7XG59XG5cbi8qKlxuICogUmV0dXJucyB0aGUgbGlzdCBvZiBuZWlnaGJvciBJRHMgdGhhdCBhIG5vZGUgY3VycmVudGx5IGV4cG9zZXMgYXMgYWN0aXZlIHBvcnRzLlxuICogT3JpZ2lucyBhbmQgQ2FwaXRhbCBleHBvc2UgYWxsIG9mIHRoZWlyIG5laWdoYm9ycy5cbiAqIFJlbGF5cyBleHBvc2Ugb25seSB0aGUgbmVpZ2hib3JzIGluIHRoZWlyIGN1cnJlbnQgcm90YXRpb24sIHVubGVzcyBibG9ja2VkIGJ5IEZvZyBvciBSYWlkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0QWN0aXZlUG9ydHMoXG4gIG5vZGVJZDogc3RyaW5nLFxuICByZWxheXM6IFJlY29yZDxzdHJpbmcsIFJlbGF5U3RhdGU+XG4pOiBzdHJpbmdbXSB7XG4gIGNvbnN0IGRlZiA9IEdSQVBIX05PREVfTUFQW25vZGVJZF07XG4gIGlmICghZGVmKSByZXR1cm4gW107XG4gIGlmIChkZWYua2luZCA9PT0gJ29yaWdpbicgfHwgZGVmLmtpbmQgPT09ICdjYXBpdGFsJykge1xuICAgIHJldHVybiBkZWYubmVpZ2hib3JzO1xuICB9XG4gIGNvbnN0IHN0ID0gcmVsYXlzW25vZGVJZF07XG4gIGlmICghc3QgfHwgc3QuZm9nZ2VkIHx8IHN0LnJhaWRlZCkgcmV0dXJuIFtdO1xuICBjb25zdCByb3RMaXN0ID0gZGVmLnJvdGF0aW9ucztcbiAgaWYgKCFyb3RMaXN0IHx8IHJvdExpc3QubGVuZ3RoID09PSAwKSByZXR1cm4gZGVmLm5laWdoYm9ycztcbiAgY29uc3QgaW5kaWNlcyA9IHJvdExpc3Rbc3Qucm90YXRpb25JbmRleCAlIHJvdExpc3QubGVuZ3RoXTtcbiAgcmV0dXJuIGluZGljZXMubWFwKChpKSA9PiBkZWYubmVpZ2hib3JzW2ldKS5maWx0ZXIoQm9vbGVhbik7XG59XG5cbi8qKlxuICogQ2hlY2tzIHdoZXRoZXIgdHdvIGFkamFjZW50IG5vZGVzIG11dHVhbGx5IHBvaW50IGFjdGl2ZSBjb25uZWN0b3IgYXJtcyBhdCBlYWNoIG90aGVyLlxuICovXG5leHBvcnQgZnVuY3Rpb24gYXJlTXV0dWFsbHlDb25uZWN0ZWQoXG4gIGE6IHN0cmluZyxcbiAgYjogc3RyaW5nLFxuICByZWxheXM6IFJlY29yZDxzdHJpbmcsIFJlbGF5U3RhdGU+XG4pOiBib29sZWFuIHtcbiAgY29uc3QgcG9ydHNBID0gZ2V0QWN0aXZlUG9ydHMoYSwgcmVsYXlzKTtcbiAgaWYgKCFwb3J0c0EuaW5jbHVkZXMoYikpIHJldHVybiBmYWxzZTtcbiAgY29uc3QgcG9ydHNCID0gZ2V0QWN0aXZlUG9ydHMoYiwgcmVsYXlzKTtcbiAgcmV0dXJuIHBvcnRzQi5pbmNsdWRlcyhhKTtcbn1cblxuLyoqXG4gKiBTb2x2ZXMgYWxsIDUgQm9uZ3N1IHNpZ25hbCBjaGFpbnMgZnJvbSB0aGVpciBib3JkZXIgb3JpZ2lucyB0b3dhcmQgTmFtc2FuLlxuICogRm9yIGVhY2ggbGluZSwgcGVyZm9ybXMgQkZTIG92ZXIgbXV0dWFsbHkgY29ubmVjdGVkIGFjdGl2ZSBlZGdlczpcbiAqIC0gUmVjb3JkcyBldmVyeSByZWFjaGFibGUgbm9kZSBhbmQgZWRnZSBjYXJyeWluZyB0aGF0IGxpbmUncyBzaWduYWwgKGZvciBsaXZlIHZpc3VhbCBmZWVkYmFjaykuXG4gKiAtIE1hcmtzIHRoZSBsaW5lIGFzIFwibGl0XCIgaWYgTmFtc2FuIGlzIHJlYWNoZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzb2x2ZVNpZ25hbE5ldHdvcmsoXG4gIHJlbGF5czogUmVjb3JkPHN0cmluZywgUmVsYXlTdGF0ZT5cbik6IFNpZ25hbFNvbHV0aW9uIHtcbiAgY29uc3QgbGl0TGluZXM6IEJlYWNvbkxpbmVJZFtdID0gW107XG4gIGNvbnN0IGVkZ2VMaW5lczogUmVjb3JkPHN0cmluZywgQmVhY29uTGluZUlkW10+ID0ge307XG4gIGNvbnN0IG5vZGVMaW5lczogUmVjb3JkPHN0cmluZywgQmVhY29uTGluZUlkW10+ID0ge307XG5cbiAgZm9yIChjb25zdCBsaW5lIG9mIEJFQUNPTl9MSU5FUykge1xuICAgIGNvbnN0IHN0YXJ0ID0gbGluZS5vcmlnaW5Ob2RlSWQ7XG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPihbc3RhcnRdKTtcbiAgICBjb25zdCBxdWV1ZTogc3RyaW5nW10gPSBbc3RhcnRdO1xuXG4gICAgaWYgKCFub2RlTGluZXNbc3RhcnRdKSBub2RlTGluZXNbc3RhcnRdID0gW107XG4gICAgbm9kZUxpbmVzW3N0YXJ0XS5wdXNoKGxpbmUuaWQpO1xuXG4gICAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1cnIgPSBxdWV1ZS5zaGlmdCgpITtcbiAgICAgIC8vIERvIG5vdCBwcm9wYWdhdGUgT1VUIG9mIE5hbXNhbiBpbnRvIG90aGVyIGxpbmVzXG4gICAgICBpZiAoY3VyciA9PT0gJ25hbXNhbicpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBwb3J0cyA9IGdldEFjdGl2ZVBvcnRzKGN1cnIsIHJlbGF5cyk7XG4gICAgICBmb3IgKGNvbnN0IG5leHQgb2YgcG9ydHMpIHtcbiAgICAgICAgaWYgKCFhcmVNdXR1YWxseUNvbm5lY3RlZChjdXJyLCBuZXh0LCByZWxheXMpKSBjb250aW51ZTtcblxuICAgICAgICBjb25zdCBrZXkgPSBtYWtlRWRnZUtleShjdXJyLCBuZXh0KTtcbiAgICAgICAgaWYgKCFlZGdlTGluZXNba2V5XSkgZWRnZUxpbmVzW2tleV0gPSBbXTtcbiAgICAgICAgaWYgKCFlZGdlTGluZXNba2V5XS5pbmNsdWRlcyhsaW5lLmlkKSkge1xuICAgICAgICAgIGVkZ2VMaW5lc1trZXldLnB1c2gobGluZS5pZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIXZpc2l0ZWQuaGFzKG5leHQpKSB7XG4gICAgICAgICAgdmlzaXRlZC5hZGQobmV4dCk7XG4gICAgICAgICAgaWYgKCFub2RlTGluZXNbbmV4dF0pIG5vZGVMaW5lc1tuZXh0XSA9IFtdO1xuICAgICAgICAgIGlmICghbm9kZUxpbmVzW25leHRdLmluY2x1ZGVzKGxpbmUuaWQpKSB7XG4gICAgICAgICAgICBub2RlTGluZXNbbmV4dF0ucHVzaChsaW5lLmlkKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcXVldWUucHVzaChuZXh0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh2aXNpdGVkLmhhcygnbmFtc2FuJykpIHtcbiAgICAgIGxpdExpbmVzLnB1c2gobGluZS5pZCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHsgbGl0TGluZXMsIGVkZ2VMaW5lcywgbm9kZUxpbmVzIH07XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fam9zZW9uLm1wMycsXG4gIHJvdGF0ZTogJ2Fzc2V0cy9hdWRpby9zZnhfcm90YXRlLndhdicsXG4gIGlnbml0ZTogJ2Fzc2V0cy9hdWRpby9zZnhfaWduaXRlLndhdicsXG4gIGNoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGltZS53YXYnLFxuICBncmFpbjogJ2Fzc2V0cy9hdWRpby9zZnhfZ3JhaW4ud2F2JyxcbiAgZm9nOiAnYXNzZXRzL2F1ZGlvL3NmeF9mb2cud2F2JyxcbiAgcmFpZDogJ2Fzc2V0cy9hdWRpby9zZnhfcmFpZC53YXYnLFxuICB1aTogJ2Fzc2V0cy9hdWRpby9zZnhfdWkud2F2JyxcbiAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEF1ZGlvU3lzdGVtIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYmVhY29uc19vZl9qb3Nlb25fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLm1nci5sb2FkKFRSQUNLUykudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghbXV0ZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB9XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Um90YXRlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgdGhpcy5tZ3IucGxheVNmeCgncm90YXRlJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wOCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SWduaXRlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgdGhpcy5tZ3IucGxheVNmeCgnaWduaXRlJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2hpbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSB0aGlzLm1nci5wbGF5U2Z4KCdjaGltZScsIHsgdm9sdW1lOiAwLjcyLCBqaXR0ZXI6IDAuMDMgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUdyYWluKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgdGhpcy5tZ3IucGxheVNmeCgnZ3JhaW4nLCB7IHZvbHVtZTogMC42NSwgaml0dGVyOiAwLjA1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlGb2coKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSB0aGlzLm1nci5wbGF5U2Z4KCdmb2cnLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UmFpZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHRoaXMubWdyLnBsYXlTZngoJ3JhaWQnLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VWkoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSB0aGlzLm1nci5wbGF5U2Z4KCd1aScsIHsgdm9sdW1lOiAwLjQ1LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVZpY3RvcnkoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSB0aGlzLm1nci5wbGF5U2Z4KCd2aWN0b3J5JywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQkVBQ09OX0xJTkVfTUFQLFxuICBFRFVfUE9QVVBTLFxuICBHUkFOQVJJRVMsXG4gIEdSQU5BUllfTUFQLFxuICBHUkFQSF9OT0RFUyxcbiAgR1JBUEhfTk9ERV9NQVAsXG4gIE1PTlRIUyxcbn0gZnJvbSAnLi4vZGF0YS9tYXBEYXRhJztcbmltcG9ydCB7XG4gIEJlYWNvbkxpbmVJZCxcbiAgRWR1UG9wdXAsXG4gIEdhbWVTbmFwc2hvdCxcbiAgR3JhbmFyeVN0YXRlLFxuICBNb250aENvbmZpZyxcbiAgUmF0aW9uUG9saWN5LFxuICBSZWxheVN0YXRlLFxuICBTY3JlZW5TdGF0ZSxcbiAgU2lnbmFsU29sdXRpb24sXG4gIFRyYWRlT2ZmZXIsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtIH0gZnJvbSAnLi9hdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBzb2x2ZVNpZ25hbE5ldHdvcmsgfSBmcm9tICcuL25ldHdvcmtTb2x2ZXInO1xuXG5leHBvcnQgY2xhc3MgR2FtZUNvbnRyb2xsZXIgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyB3b24gPSBmYWxzZTtcbiAgcHVibGljIGxvc3NSZWFzb24gPSAnJztcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIG1vbnRoSW5kZXggPSAwOyAvLyAwLi41IC0+IE1vbnRoIDEuLjZcbiAgcHVibGljIHN0YWJpbGl0eSA9IDgyO1xuICBwdWJsaWMgcmF0aW9uUG9saWN5OiBSYXRpb25Qb2xpY3kgPSAnYmFsYW5jZWQnO1xuICBwdWJsaWMgdGltZVJlbWFpbmluZyA9IDEyMDtcbiAgcHVibGljIG5pZ2h0RHVyYXRpb24gPSAxMjA7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgcmVsYXlzOiBSZWNvcmQ8c3RyaW5nLCBSZWxheVN0YXRlPiA9IHt9O1xuICBwdWJsaWMgZ3JhbmFyaWVzOiBSZWNvcmQ8c3RyaW5nLCBHcmFuYXJ5U3RhdGU+ID0ge307XG4gIHB1YmxpYyBzb2x1dGlvbjogU2lnbmFsU29sdXRpb24gPSB7IGxpdExpbmVzOiBbXSwgZWRnZUxpbmVzOiB7fSwgbm9kZUxpbmVzOiB7fSB9O1xuICBwdWJsaWMgYWN0aXZlVHJhZGU6IFRyYWRlT2ZmZXIgfCBudWxsID0gbnVsbDtcblxuICBwdWJsaWMgdHV0b3JpYWxTdGVwID0gMDsgLy8gMCA9IGluYWN0aXZlL2NvbXBsZXRlLCAxLi4zID0gYWN0aXZlXG4gIHB1YmxpYyBhY3RpdmVQb3B1cElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHNlZW5Qb3B1cHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHVibGljIHNlbGVjdGVkR3JhbmFyeUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHNlbGVjdGVkUmFpZE5vZGVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9TeXN0ZW07XG4gIHByaXZhdGUgcHJldkxpdExpbmVzID0gbmV3IFNldDxCZWFjb25MaW5lSWQ+KCk7XG5cbiAgY29uc3RydWN0b3IoYXVkaW86IEF1ZGlvU3lzdGVtKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5pbml0RnJlc2hTdGF0ZShmYWxzZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0IGN1cnJlbnRNb250aENvbmZpZygpOiBNb250aENvbmZpZyB7XG4gICAgcmV0dXJuIE1PTlRIU1tNYXRoLm1pbih0aGlzLm1vbnRoSW5kZXgsIE1PTlRIUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwdWJsaWMgZ2V0IHRvdGFsR3JhaW4oKTogbnVtYmVyIHtcbiAgICBsZXQgc3VtID0gMDtcbiAgICBmb3IgKGNvbnN0IGcgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLmdyYW5hcmllcykpIHN1bSArPSBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKGcuZ3JhaW4pKTtcbiAgICByZXR1cm4gc3VtO1xuICB9XG5cbiAgcHVibGljIGluaXRGcmVzaFN0YXRlKHN0YXJ0UGxheWluZzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gc3RhcnRQbGF5aW5nID8gJ3BsYXlpbmcnIDogJ3RpdGxlJztcbiAgICB0aGlzLndvbiA9IGZhbHNlO1xuICAgIHRoaXMubG9zc1JlYXNvbiA9ICcnO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMubW9udGhJbmRleCA9IDA7XG4gICAgdGhpcy5zdGFiaWxpdHkgPSA4MjtcbiAgICB0aGlzLnJhdGlvblBvbGljeSA9ICdiYWxhbmNlZCc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNlbGVjdGVkR3JhbmFyeUlkID0gbnVsbDtcbiAgICB0aGlzLnNlbGVjdGVkUmFpZE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5zZWVuUG9wdXBzLmNsZWFyKCk7XG4gICAgdGhpcy5hY3RpdmVQb3B1cElkID0gbnVsbDtcbiAgICB0aGlzLnByZXZMaXRMaW5lcy5jbGVhcigpO1xuXG4gICAgLy8gSW5pdGlhbGl6ZSBncmFuYXJpZXNcbiAgICB0aGlzLmdyYW5hcmllcyA9IHt9O1xuICAgIGZvciAoY29uc3QgZGVmIG9mIEdSQU5BUklFUykge1xuICAgICAgdGhpcy5ncmFuYXJpZXNbZGVmLmlkXSA9IHtcbiAgICAgICAgaWQ6IGRlZi5pZCxcbiAgICAgICAgZ3JhaW46IGRlZi5zdGFydEdyYWluLFxuICAgICAgICBzdGFydmluZzogZmFsc2UsXG4gICAgICAgIGVtZXJnZW5jeVVzZWRUaGlzTW9udGg6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBJbml0aWFsaXplIHJlbGF5c1xuICAgIHRoaXMucmVsYXlzID0ge307XG4gICAgZm9yIChjb25zdCBkZWYgb2YgR1JBUEhfTk9ERVMpIHtcbiAgICAgIGlmIChkZWYua2luZCA9PT0gJ3JlbGF5Jykge1xuICAgICAgICB0aGlzLnJlbGF5c1tkZWYuaWRdID0ge1xuICAgICAgICAgIG5vZGVJZDogZGVmLmlkLFxuICAgICAgICAgIHJvdGF0aW9uSW5kZXg6IGRlZi5kZWZhdWx0Um90YXRpb24gPz8gMCxcbiAgICAgICAgICBmb2dnZWQ6IGZhbHNlLFxuICAgICAgICAgIHJhaWRlZDogZmFsc2UsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5hcHBseU1vbnRoU2V0dXAoMCwgc3RhcnRQbGF5aW5nKTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IHN0YXJ0UGxheWluZyA/IDEgOiAwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheVVpKCk7XG4gICAgdGhpcy5pbml0RnJlc2hTdGF0ZSh0cnVlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXJ0ZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlNb250aFNldHVwKGlkeDogbnVtYmVyLCB0cmlnZ2VyUG9wdXA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBNT05USFNbaWR4XTtcbiAgICB0aGlzLm1vbnRoSW5kZXggPSBpZHg7XG4gICAgdGhpcy5uaWdodER1cmF0aW9uID0gY2ZnLm5pZ2h0RHVyYXRpb25TZWM7XG4gICAgdGhpcy50aW1lUmVtYWluaW5nID0gY2ZnLm5pZ2h0RHVyYXRpb25TZWM7XG4gICAgdGhpcy5zZWxlY3RlZEdyYW5hcnlJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFJhaWROb2RlSWQgPSBudWxsO1xuXG4gICAgLy8gUmVzZXQgZ3JhbmFyeSBwZXItbW9udGggZmxhZ3MgYW5kIGFwcGx5IGhhcnZlc3QgYm9udXMgaWYgYXBwbGljYWJsZVxuICAgIGZvciAoY29uc3QgZyBvZiBPYmplY3QudmFsdWVzKHRoaXMuZ3JhbmFyaWVzKSkge1xuICAgICAgZy5lbWVyZ2VuY3lVc2VkVGhpc01vbnRoID0gZmFsc2U7XG4gICAgICBpZiAoY2ZnLmhhcnZlc3RCb251c1BlckdyYW5hcnkpIHtcbiAgICAgICAgY29uc3QgZGVmID0gR1JBTkFSWV9NQVBbZy5pZF07XG4gICAgICAgIGcuZ3JhaW4gPSBNYXRoLm1pbihkZWYubWF4R3JhaW4sIGcuZ3JhaW4gKyBjZmcuaGFydmVzdEJvbnVzUGVyR3JhbmFyeSk7XG4gICAgICB9XG4gICAgICBnLnN0YXJ2aW5nID0gZy5ncmFpbiA8PSAxNTtcbiAgICB9XG5cbiAgICAvLyBSZXNldCByZWxheXMgdG8gZGVmYXVsdCwgdGhlbiBhcHBseSBtb250aCdzIGZvZywgcmFpZHMsIGFuZCBzY3JhbWJsZXNcbiAgICBmb3IgKGNvbnN0IGRlZiBvZiBHUkFQSF9OT0RFUykge1xuICAgICAgaWYgKGRlZi5raW5kID09PSAncmVsYXknKSB7XG4gICAgICAgIGNvbnN0IHN0ID0gdGhpcy5yZWxheXNbZGVmLmlkXTtcbiAgICAgICAgc3Qucm90YXRpb25JbmRleCA9IGRlZi5kZWZhdWx0Um90YXRpb24gPz8gMDtcbiAgICAgICAgc3QuZm9nZ2VkID0gY2ZnLmZvZ05vZGVzLmluY2x1ZGVzKGRlZi5pZCk7XG4gICAgICAgIHN0LnJhaWRlZCA9IGNmZy5yYWlkTm9kZXMuaW5jbHVkZXMoZGVmLmlkKTtcbiAgICAgICAgaWYgKGNmZy5zY3JhbWJsZVJvdGF0aW9uc1tkZWYuaWRdICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBzdC5yb3RhdGlvbkluZGV4ID0gY2ZnLnNjcmFtYmxlUm90YXRpb25zW2RlZi5pZF07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2ZVRyYWRlID0gY2ZnLnRyYWRlT2ZmZXIgPyB7IC4uLmNmZy50cmFkZU9mZmVyLCBhY2NlcHRlZDogZmFsc2UgfSA6IG51bGw7XG5cbiAgICB0aGlzLnNvbHV0aW9uID0gc29sdmVTaWduYWxOZXR3b3JrKHRoaXMucmVsYXlzKTtcbiAgICB0aGlzLnByZXZMaXRMaW5lcyA9IG5ldyBTZXQodGhpcy5zb2x1dGlvbi5saXRMaW5lcyk7XG5cbiAgICBpZiAodHJpZ2dlclBvcHVwICYmIGlkeCA+IDAgJiYgY2ZnLmludHJvUG9wdXBJZCAmJiAhdGhpcy5zZWVuUG9wdXBzLmhhcyhjZmcuaW50cm9Qb3B1cElkKSkge1xuICAgICAgdGhpcy5vcGVuUG9wdXAoY2ZnLmludHJvUG9wdXBJZCk7XG4gICAgICBpZiAoY2ZnLmZvZ05vZGVzLmxlbmd0aCA+IDApIHRoaXMuYXVkaW8ucGxheUZvZygpO1xuICAgICAgaWYgKGNmZy5yYWlkTm9kZXMubGVuZ3RoID4gMCkgdGhpcy5hdWRpby5wbGF5UmFpZCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBvcGVuUG9wdXAocG9wdXBJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCFFRFVfUE9QVVBTW3BvcHVwSWRdKSByZXR1cm47XG4gICAgdGhpcy5zZWVuUG9wdXBzLmFkZChwb3B1cElkKTtcbiAgICB0aGlzLmFjdGl2ZVBvcHVwSWQgPSBwb3B1cElkO1xuICAgIHRoaXMuZW1pdCgncG9wdXBDaGFuZ2VkJywgRURVX1BPUFVQU1twb3B1cElkXSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGNsb3NlUG9wdXAoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5VWkoKTtcbiAgICB0aGlzLmFjdGl2ZVBvcHVwSWQgPSBudWxsO1xuICAgIHRoaXMuZW1pdCgncG9wdXBDaGFuZ2VkJywgbnVsbCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlVaSgpO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgcm90YXRlTm9kZShub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlUG9wdXBJZCkgcmV0dXJuO1xuICAgIGNvbnN0IGRlZiA9IEdSQVBIX05PREVfTUFQW25vZGVJZF07XG4gICAgY29uc3Qgc3QgPSB0aGlzLnJlbGF5c1tub2RlSWRdO1xuICAgIGlmICghZGVmIHx8ICFzdCB8fCBkZWYua2luZCAhPT0gJ3JlbGF5JykgcmV0dXJuO1xuXG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgLy8gSWYgcmFpZGVkLCBvcGVuIHRoZSByYWlkIHN0YXRpb24gcGFuZWwgc28gcGxheWVyIGNhbiBkaXNwYXRjaCBndWFyZHMhXG4gICAgaWYgKHN0LnJhaWRlZCkge1xuICAgICAgdGhpcy5zZWxlY3RlZEdyYW5hcnlJZCA9IG51bGw7XG4gICAgICB0aGlzLnNlbGVjdGVkUmFpZE5vZGVJZCA9IG5vZGVJZDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVJhaWQoKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtkZWYubmFtZX0gaXMgcmFpZGVkISBEaXNwYXRjaCBndWFyZHMgb3IgcmVyb3V0ZSBhcm91bmQgaXQuYCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0LmZvZ2dlZCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Rm9nKCk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7ZGVmLm5hbWV9IGlzIGJsYW5rZXRlZCBpbiBoZWF2eSBmb2chIFJvdXRlIGFyb3VuZCBpdC5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCByb3RDb3VudCA9IGRlZi5yb3RhdGlvbnM/Lmxlbmd0aCA/PyAxO1xuICAgIHN0LnJvdGF0aW9uSW5kZXggPSAoc3Qucm90YXRpb25JbmRleCArIDEpICUgcm90Q291bnQ7XG4gICAgdGhpcy5hdWRpby5wbGF5Um90YXRlKCk7XG5cbiAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsobm9kZUlkKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb21wdXRlTmV0d29yayhyb3RhdGVkTm9kZUlkPzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbmV3U29sID0gc29sdmVTaWduYWxOZXR3b3JrKHRoaXMucmVsYXlzKTtcbiAgICBjb25zdCBuZXdseUxpdDogQmVhY29uTGluZUlkW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGxpbmVJZCBvZiBuZXdTb2wubGl0TGluZXMpIHtcbiAgICAgIGlmICghdGhpcy5wcmV2TGl0TGluZXMuaGFzKGxpbmVJZCkpIHtcbiAgICAgICAgbmV3bHlMaXQucHVzaChsaW5lSWQpO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNvbHV0aW9uID0gbmV3U29sO1xuICAgIHRoaXMucHJldkxpdExpbmVzID0gbmV3IFNldChuZXdTb2wubGl0TGluZXMpO1xuXG4gICAgaWYgKG5ld2x5TGl0Lmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNoaW1lKCk7XG4gICAgICB0aGlzLnNjb3JlICs9IG5ld2x5TGl0Lmxlbmd0aCAqIDEwMDtcbiAgICAgIGNvbnN0IG5hbWVzID0gbmV3bHlMaXQubWFwKChpZCkgPT4gQkVBQ09OX0xJTkVfTUFQW2lkXT8ubmFtZSA/PyBpZCkuam9pbignLCAnKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhaW5MaXQnLCBuZXdseUxpdCk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFNpZ25hbCBWZXJpZmllZCEgJHtuYW1lc30gcmVhY2hlZCBOYW1zYW4hYCk7XG4gICAgfSBlbHNlIGlmIChyb3RhdGVkTm9kZUlkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlJZ25pdGUoKTtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHR1dG9yaWFsIHN0ZXAgMSAtPiBzdGVwIDIgb25jZSBDcmltc29uIGxpbmUgaXMgbGl0XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxICYmIG5ld1NvbC5saXRMaW5lcy5pbmNsdWRlcygnY3JpbXNvbicpKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0dyZWF0ISBOb3cgY2xpY2sgdGhlIGdsb3dpbmcgSGFtZ3llb25nIFVpY2hhbmcgZ3JhbmFyeSB0byBjaGVjayBpdHMgZ3JhaW4uJyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCduZXR3b3JrVXBkYXRlZCcsIHsgcm90YXRlZE5vZGVJZCwgbmV3bHlMaXQgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdEdyYW5hcnkoZ3JhbmFyeUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hY3RpdmVQb3B1cElkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheVVpKCk7XG4gICAgdGhpcy5zZWxlY3RlZFJhaWROb2RlSWQgPSBudWxsO1xuICAgIHRoaXMuc2VsZWN0ZWRHcmFuYXJ5SWQgPSBncmFuYXJ5SWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGNsb3NlRHJhd2VyKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVVpKCk7XG4gICAgdGhpcy5zZWxlY3RlZEdyYW5hcnlJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFJhaWROb2RlSWQgPSBudWxsO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmFuc2ZlckdyYWluKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcsIGFtb3VudCA9IDIwKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZnJvbUcgPSB0aGlzLmdyYW5hcmllc1tmcm9tSWRdO1xuICAgIGNvbnN0IHRvRyA9IHRoaXMuZ3JhbmFyaWVzW3RvSWRdO1xuICAgIGNvbnN0IHRvRGVmID0gR1JBTkFSWV9NQVBbdG9JZF07XG4gICAgaWYgKCFmcm9tRyB8fCAhdG9HIHx8ICF0b0RlZikgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgYWN0dWFsID0gTWF0aC5taW4oYW1vdW50LCBNYXRoLmZsb29yKGZyb21HLmdyYWluKSwgdG9EZWYubWF4R3JhaW4gLSB0b0cuZ3JhaW4pO1xuICAgIGlmIChhY3R1YWwgPD0gMCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDYW5ub3QgdHJhbnNmZXIgZ3JhaW4gKHNvdXJjZSBlbXB0eSBvciBkZXN0aW5hdGlvbiBmdWxsKS4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBmcm9tRy5ncmFpbiAtPSBhY3R1YWw7XG4gICAgdG9HLmdyYWluICs9IGFjdHVhbDtcbiAgICBmcm9tRy5zdGFydmluZyA9IGZyb21HLmdyYWluIDw9IDE1O1xuICAgIHRvRy5zdGFydmluZyA9IHRvRy5ncmFpbiA8PSAxNTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlHcmFpbigpO1xuICAgIHRoaXMuc2NvcmUgKz0gMjU7XG5cbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYE1vdmVkICR7YWN0dWFsfSBncmFpbiBzYWNrcyBmcm9tICR7R1JBTkFSWV9NQVBbZnJvbUlkXS5wcm92aW5jZX0gdG8gJHt0b0RlZi5wcm92aW5jZX0uYFxuICAgICk7XG5cbiAgICAvLyBUdXRvcmlhbCBzdGVwIDIgLT4gc3RlcCAzIHdoZW4gcGxheWVyIG1vdmVzIGdyYWluXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgICB0aGlzLnNlbGVjdGVkR3JhbmFyeUlkID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV2VsbCBkb25lISBMaWdodCB0aGUgcmVtYWluaW5nIGJlYWNvbnMgYW5kIGNsaWNrIFZlcmlmeSBOaWdodC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVsZWFzZUVtZXJnZW5jeVJhdGlvbnMoZ3JhbmFyeUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBnID0gdGhpcy5ncmFuYXJpZXNbZ3JhbmFyeUlkXTtcbiAgICBpZiAoIWcgfHwgZy5lbWVyZ2VuY3lVc2VkVGhpc01vbnRoIHx8IGcuZ3JhaW4gPCAxNSkgcmV0dXJuIGZhbHNlO1xuICAgIGcuZ3JhaW4gLT0gMTU7XG4gICAgZy5lbWVyZ2VuY3lVc2VkVGhpc01vbnRoID0gdHJ1ZTtcbiAgICBnLnN0YXJ2aW5nID0gZy5ncmFpbiA8PSAxNTtcbiAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGFiaWxpdHkgKyAxMik7XG4gICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICB0aGlzLmF1ZGlvLnBsYXlHcmFpbigpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgRW1lcmdlbmN5IFJhdGlvbnMgcmVsZWFzZWQgYXQgJHtHUkFOQVJZX01BUFtncmFuYXJ5SWRdLm5hbWV9ISBTdGFiaWxpdHkgKzEyJS5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc2V0UmF0aW9uUG9saWN5KHBvbGljeTogUmF0aW9uUG9saWN5KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5VWkoKTtcbiAgICB0aGlzLnJhdGlvblBvbGljeSA9IHBvbGljeTtcbiAgICBjb25zdCBtc2cgPVxuICAgICAgcG9saWN5ID09PSAnc3RyaWN0J1xuICAgICAgICA/ICdTdHJpY3QgUmF0aW9uIENhcDogLTMwJSBncmFpbiB1c2UsIC01IFN0YWJpbGl0eS9tb250aC4nXG4gICAgICAgIDogcG9saWN5ID09PSAnZ2VuZXJvdXMnXG4gICAgICAgID8gJ0dlbmVyb3VzIFJhdGlvbnM6ICszMCUgZ3JhaW4gdXNlLCArNyBTdGFiaWxpdHkvbW9udGguJ1xuICAgICAgICA6ICdCYWxhbmNlZCBSYXRpb25zOiBOb3JtYWwgZ3JhaW4gdXNlLCArMiBTdGFiaWxpdHkvbW9udGguJztcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgbXNnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgYWNjZXB0VHJhZGVPZmZlcigpOiBib29sZWFuIHtcbiAgICBjb25zdCBvZmZlciA9IHRoaXMuYWN0aXZlVHJhZGU7XG4gICAgaWYgKCFvZmZlciB8fCBvZmZlci5hY2NlcHRlZCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKG9mZmVyLmdyYWluQ29zdEZyb21JZCAmJiBvZmZlci5ncmFpbkNvc3RBbW91bnQpIHtcbiAgICAgIGNvbnN0IHNyYyA9IHRoaXMuZ3JhbmFyaWVzW29mZmVyLmdyYWluQ29zdEZyb21JZF07XG4gICAgICBpZiAoIXNyYyB8fCBzcmMuZ3JhaW4gPCBvZmZlci5ncmFpbkNvc3RBbW91bnQpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOb3QgZW5vdWdoIGdyYWluIGluICR7R1JBTkFSWV9NQVBbb2ZmZXIuZ3JhaW5Db3N0RnJvbUlkXS5wcm92aW5jZX0gZm9yIHRoaXMgdHJhZGUuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHNyYy5ncmFpbiAtPSBvZmZlci5ncmFpbkNvc3RBbW91bnQ7XG4gICAgICBzcmMuc3RhcnZpbmcgPSBzcmMuZ3JhaW4gPD0gMTU7XG4gICAgfVxuXG4gICAgaWYgKG9mZmVyLnN0YWJpbGl0eUNvc3QpIHtcbiAgICAgIGlmICh0aGlzLnN0YWJpbGl0eSA8PSBvZmZlci5zdGFiaWxpdHlDb3N0ICsgMTApIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdTdGFiaWxpdHkgaXMgdG9vIGxvdyB0byBpc3N1ZSBhIFJveWFsIFRyYWRlIFZvdWNoZXIuJyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhYmlsaXR5IC09IG9mZmVyLnN0YWJpbGl0eUNvc3Q7XG4gICAgfVxuXG4gICAgY29uc3QgZGVzdCA9IHRoaXMuZ3JhbmFyaWVzW29mZmVyLnRvR3JhbmFyeUlkXTtcbiAgICBjb25zdCBkZXN0RGVmID0gR1JBTkFSWV9NQVBbb2ZmZXIudG9HcmFuYXJ5SWRdO1xuICAgIGRlc3QuZ3JhaW4gPSBNYXRoLm1pbihkZXN0RGVmLm1heEdyYWluLCBkZXN0LmdyYWluICsgb2ZmZXIuZ3JhaW5HYWluKTtcbiAgICBkZXN0LnN0YXJ2aW5nID0gZGVzdC5ncmFpbiA8PSAxNTtcbiAgICBvZmZlci5hY2NlcHRlZCA9IHRydWU7XG4gICAgdGhpcy5zY29yZSArPSA4MDtcbiAgICB0aGlzLmF1ZGlvLnBsYXlHcmFpbigpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgVHJhZGUgY29tcGxldGUhICske29mZmVyLmdyYWluR2Fpbn0gZ3JhaW4gZGVsaXZlcmVkIHRvICR7ZGVzdERlZi5uYW1lfS5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hHdWFyZHNUb1JhaWQobm9kZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBzdCA9IHRoaXMucmVsYXlzW25vZGVJZF07XG4gICAgY29uc3QgZGVmID0gR1JBUEhfTk9ERV9NQVBbbm9kZUlkXTtcbiAgICBpZiAoIXN0IHx8ICFkZWYgfHwgIXN0LnJhaWRlZCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgcHJvdklkID0gZGVmLnByb3ZpbmNlSWQgPz8gJ2dfaGFueWFuZyc7XG4gICAgY29uc3QgZyA9IHRoaXMuZ3JhbmFyaWVzW3Byb3ZJZF07XG4gICAgY29uc3QgY29zdCA9IDEwO1xuICAgIGlmICghZyB8fCBnLmdyYWluIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Y29zdH0gZ3JhaW4gaW4gJHtHUkFOQVJZX01BUFtwcm92SWRdLm5hbWV9IHRvIHByb3Zpc2lvbiBndWFyZHMhYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgZy5ncmFpbiAtPSBjb3N0O1xuICAgIGcuc3RhcnZpbmcgPSBnLmdyYWluIDw9IDE1O1xuICAgIHN0LnJhaWRlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2VsZWN0ZWRSYWlkTm9kZUlkID0gbnVsbDtcbiAgICB0aGlzLnNjb3JlICs9IDEyMDtcbiAgICB0aGlzLmF1ZGlvLnBsYXlDaGltZSgpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgR3VhcmRzIHNlY3VyZWQgJHtkZWYubmFtZX0hIFRoZSByZWxheSB0b3dlciBpcyBvcGVyYXRpb25hbCBhZ2Fpbi5gKTtcbiAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsobm9kZUlkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlTW9udGgoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hY3RpdmVQb3B1cElkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgY29uc3QgbGl0Q291bnQgPSB0aGlzLnNvbHV0aW9uLmxpdExpbmVzLmxlbmd0aDtcbiAgICBjb25zdCBtaXNzaW5nTGluZXMgPSA1IC0gbGl0Q291bnQ7XG5cbiAgICAvLyAxLiBFdmFsdWF0ZSBzaWduYWwgY2hhaW4gcmVzdWx0c1xuICAgIGlmIChtaXNzaW5nTGluZXMgPT09IDApIHtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMjUwICsgTWF0aC5yb3VuZCh0aGlzLnRpbWVSZW1haW5pbmcgKiAyKTtcbiAgICAgIHRoaXMuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YWJpbGl0eSArIDQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBwZW5hbHR5ID0gbWlzc2luZ0xpbmVzICogMTE7XG4gICAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhYmlsaXR5IC0gcGVuYWx0eSk7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICd0b2FzdCcsXG4gICAgICAgIGAke21pc3NpbmdMaW5lc30gYmVhY29uIGxpbmUocykgbWlzc2VkIG5pZ2h0ZmFsbCEgU3RhYmlsaXR5IC0ke3BlbmFsdHl9JS5gXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIDIuIEFwcGx5IG1vbnRobHkgZ3JhaW4gY29uc3VtcHRpb24gYmFzZWQgb24gUmF0aW9uIFBvbGljeVxuICAgIGNvbnN0IG11bHQgPVxuICAgICAgdGhpcy5yYXRpb25Qb2xpY3kgPT09ICdzdHJpY3QnXG4gICAgICAgID8gMC43XG4gICAgICAgIDogdGhpcy5yYXRpb25Qb2xpY3kgPT09ICdnZW5lcm91cydcbiAgICAgICAgPyAxLjNcbiAgICAgICAgOiAxLjA7XG5cbiAgICBpZiAodGhpcy5yYXRpb25Qb2xpY3kgPT09ICdzdHJpY3QnKSB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhYmlsaXR5IC0gNSk7XG4gICAgZWxzZSBpZiAodGhpcy5yYXRpb25Qb2xpY3kgPT09ICdiYWxhbmNlZCcpIHRoaXMuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YWJpbGl0eSArIDIpO1xuICAgIGVsc2UgdGhpcy5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhYmlsaXR5ICsgNyk7XG5cbiAgICBsZXQgZmFtaW5lQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgZGVmIG9mIEdSQU5BUklFUykge1xuICAgICAgY29uc3QgZyA9IHRoaXMuZ3JhbmFyaWVzW2RlZi5pZF07XG4gICAgICBjb25zdCBkZW1hbmQgPSBNYXRoLnJvdW5kKGRlZi5iYXNlRGVtYW5kICogbXVsdCk7XG4gICAgICBpZiAoZy5ncmFpbiA8IGRlbWFuZCkge1xuICAgICAgICBnLmdyYWluID0gMDtcbiAgICAgICAgZy5zdGFydmluZyA9IHRydWU7XG4gICAgICAgIGZhbWluZUNvdW50Kys7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnLmdyYWluIC09IGRlbWFuZDtcbiAgICAgICAgZy5zdGFydmluZyA9IGcuZ3JhaW4gPD0gMTU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVW5yZXNvbHZlZCBiYW5kaXQgcmFpZHMgc3RlYWwgZ3JhaW4gZnJvbSB0aGVpciBwcm92aW5jZVxuICAgIGZvciAoY29uc3Qgc3Qgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLnJlbGF5cykpIHtcbiAgICAgIGlmIChzdC5yYWlkZWQpIHtcbiAgICAgICAgY29uc3QgcHJvdklkID0gR1JBUEhfTk9ERV9NQVBbc3Qubm9kZUlkXT8ucHJvdmluY2VJZDtcbiAgICAgICAgaWYgKHByb3ZJZCAmJiB0aGlzLmdyYW5hcmllc1twcm92SWRdKSB7XG4gICAgICAgICAgdGhpcy5ncmFuYXJpZXNbcHJvdklkXS5ncmFpbiA9IE1hdGgubWF4KDAsIHRoaXMuZ3JhbmFyaWVzW3Byb3ZJZF0uZ3JhaW4gLSAxMik7XG4gICAgICAgICAgdGhpcy5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCB0aGlzLnN0YWJpbGl0eSAtIDYpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGZhbWluZUNvdW50ID4gMCkge1xuICAgICAgY29uc3QgZmFtaW5lUGVuYWx0eSA9IGZhbWluZUNvdW50ICogMTQ7XG4gICAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhYmlsaXR5IC0gZmFtaW5lUGVuYWx0eSk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEZhbWluZSBpbiAke2ZhbWluZUNvdW50fSBwcm92aW5jZShzKSEgU3RhYmlsaXR5IC0ke2ZhbWluZVBlbmFsdHl9JS5gKTtcbiAgICB9XG5cbiAgICAvLyBUdXRvcmlhbCBlbmRzIGFmdGVyIE1vbnRoIDFcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPiAwKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgfVxuXG4gICAgLy8gMy4gQ2hlY2sgbG9zcyBjb25kaXRpb25zXG4gICAgaWYgKHRoaXMuc3RhYmlsaXR5IDw9IDAgfHwgdGhpcy50b3RhbEdyYWluIDw9IDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMud29uID0gZmFsc2U7XG4gICAgICB0aGlzLmxvc3NSZWFzb24gPVxuICAgICAgICB0aGlzLnRvdGFsR3JhaW4gPD0gMFxuICAgICAgICAgID8gJ1RoZSByZWFsbVx1MjAxOXMgVWljaGFuZyBncmFuYXJpZXMgcmFuIGNvbXBsZXRlbHkgZHJ5IGR1cmluZyB0aGUgbGVhbiBzcHJpbmcuJ1xuICAgICAgICAgIDogJ1B1YmxpYyBzdGFiaWxpdHkgY29sbGFwc2VkIGFmdGVyIG1pc3NlZCBzaWduYWwgd2F0Y2hlcyBhbmQgZ3JhaW4gc2hvcnRhZ2VzLic7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlSYWlkKCk7XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVPdmVyJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyA0LiBDaGVjayB2aWN0b3J5IChzdXJ2aXZlZCBNb250aCA2ISlcbiAgICBpZiAodGhpcy5tb250aEluZGV4ID49IE1PTlRIUy5sZW5ndGggLSAxKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLndvbiA9IHRydWU7XG4gICAgICB0aGlzLnNjb3JlICs9IHRoaXMuc3RhYmlsaXR5ICogMTAgKyB0aGlzLnRvdGFsR3JhaW4gKiAyO1xuICAgICAgdGhpcy5sb3NzUmVhc29uID0gJyc7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlWaWN0b3J5KCk7XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVPdmVyJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyA1LiBQcm9jZWVkIHRvIG5leHQgbW9udGhcbiAgICB0aGlzLmF1ZGlvLnBsYXlDaGltZSgpO1xuICAgIHRoaXMuYXBwbHlNb250aFNldHVwKHRoaXMubW9udGhJbmRleCArIDEsIHRydWUpO1xuICAgIHRoaXMuZW1pdCgnbW9udGhBZHZhbmNlZCcsIHRoaXMubW9udGhJbmRleCArIDEpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzaW0oZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8XG4gICAgICB0aGlzLnBhdXNlZCB8fFxuICAgICAgdGhpcy5hY3RpdmVQb3B1cElkICE9PSBudWxsIHx8XG4gICAgICB0aGlzLnNlbGVjdGVkR3JhbmFyeUlkICE9PSBudWxsIHx8XG4gICAgICB0aGlzLnNlbGVjdGVkUmFpZE5vZGVJZCAhPT0gbnVsbCB8fFxuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPT09IDEgfHxcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID09PSAyXG4gICAgKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aW1lUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgdGhpcy50aW1lUmVtYWluaW5nIC0gZHRTZWNvbmRzKTtcbiAgICBpZiAodGhpcy50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgIHRoaXMuYWR2YW5jZU1vbnRoKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZW1pdCgndGljaycsIHRoaXMudGltZVJlbWFpbmluZyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVNuYXBzaG90IHtcbiAgICBjb25zdCBjZmcgPSB0aGlzLmN1cnJlbnRNb250aENvbmZpZztcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHdvbjogdGhpcy53b24sXG4gICAgICBsb3NzUmVhc29uOiB0aGlzLmxvc3NSZWFzb24sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwodGhpcy5zdGFiaWxpdHkgLyAyMCkpLFxuICAgICAgbW9udGg6IGNmZy5tb250aCxcbiAgICAgIG1heE1vbnRoczogTU9OVEhTLmxlbmd0aCxcbiAgICAgIHNlYXNvbk5hbWU6IGNmZy5zZWFzb25OYW1lLFxuICAgICAgc3RhYmlsaXR5OiBNYXRoLnJvdW5kKHRoaXMuc3RhYmlsaXR5KSxcbiAgICAgIHRvdGFsR3JhaW46IHRoaXMudG90YWxHcmFpbixcbiAgICAgIGxpdENoYWluc0NvdW50OiB0aGlzLnNvbHV0aW9uLmxpdExpbmVzLmxlbmd0aCxcbiAgICAgIGxpdExpbmVzOiBbLi4udGhpcy5zb2x1dGlvbi5saXRMaW5lc10sXG4gICAgICByYXRpb25Qb2xpY3k6IHRoaXMucmF0aW9uUG9saWN5LFxuICAgICAgdGltZVJlbWFpbmluZzogTWF0aC5jZWlsKHRoaXMudGltZVJlbWFpbmluZyksXG4gICAgICBuaWdodER1cmF0aW9uOiB0aGlzLm5pZ2h0RHVyYXRpb24sXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgYWN0aXZlUG9wdXBJZDogdGhpcy5hY3RpdmVQb3B1cElkLFxuICAgICAgc2VsZWN0ZWRHcmFuYXJ5SWQ6IHRoaXMuc2VsZWN0ZWRHcmFuYXJ5SWQsXG4gICAgICBzZWxlY3RlZFJhaWROb2RlSWQ6IHRoaXMuc2VsZWN0ZWRSYWlkTm9kZUlkLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiAwLjQ3NSxcbiAgICAgICAgeTogMC41MzUsXG4gICAgICAgIGNoYWluc0xpdDogdGhpcy5zb2x1dGlvbi5saXRMaW5lcy5sZW5ndGgsXG4gICAgICAgIG1vbnRoOiBjZmcubW9udGgsXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBCRUFDT05fTElORVMsXG4gIEdMT1NTQVJZX0VOVFJJRVMsXG4gIEdSQU5BUllfTUFQLFxuICBHUkFQSF9OT0RFX01BUCxcbn0gZnJvbSAnLi4vZGF0YS9tYXBEYXRhJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtIH0gZnJvbSAnLi4vc3lzdGVtcy9hdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBHYW1lQ29udHJvbGxlciB9IGZyb20gJy4uL3N5c3RlbXMvZ2FtZUNvbnRyb2xsZXInO1xuaW1wb3J0IHsgRWR1UG9wdXAsIEdhbWVTbmFwc2hvdCwgUmF0aW9uUG9saWN5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgY29udHJvbGxlcjogR2FtZUNvbnRyb2xsZXI7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvU3lzdGVtO1xuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gRE9NIHJlZnNcbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSBib3R0b21IdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWh1ZCcpITtcbiAgcHJpdmF0ZSB0aXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICBwcml2YXRlIGVkdU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBzaWRlRHJhd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtZHJhd2VyJykhO1xuICBwcml2YXRlIHR1dG9yaWFsQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0b2FzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0JykhO1xuXG4gIHByaXZhdGUgc2Vhc29uTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi1sYWJlbCcpITtcbiAgcHJpdmF0ZSBtb250aFZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbW9udGgtdmFsJykhO1xuICBwcml2YXRlIGNoYWluc1ZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2hhaW5zLXZhbCcpITtcbiAgcHJpdmF0ZSBiZWFkc1dyYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJlYWRzJykhO1xuICBwcml2YXRlIHN0YWJpbGl0eVZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhYmlsaXR5LXZhbCcpITtcbiAgcHJpdmF0ZSBncmFpblZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZ3JhaW4tdmFsJykhO1xuICBwcml2YXRlIHRpbWVyTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRpbWVyLWxhYmVsJykhO1xuICBwcml2YXRlIHRpbWVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZXItZmlsbCcpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuICBwcml2YXRlIGJ0blRyYWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10cmFkZS1vZmZlcicpITtcbiAgcHJpdmF0ZSBidG5BZHZhbmNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hZHZhbmNlLW1vbnRoJykhO1xuICBwcml2YXRlIHR1dFN0ZXBMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC1sYWJlbCcpITtcbiAgcHJpdmF0ZSB0dXRTdGVwTXNnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1zdGVwLW1zZycpITtcbiAgcHJpdmF0ZSBjb250cm9sSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250cm9sLWhpbnQnKSE7XG5cbiAgY29uc3RydWN0b3IoY29udHJvbGxlcjogR2FtZUNvbnRyb2xsZXIsIGF1ZGlvOiBBdWRpb1N5c3RlbSkge1xuICAgIHRoaXMuY29udHJvbGxlciA9IGNvbnRyb2xsZXI7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5pbml0QmVhZHMoKTtcbiAgICB0aGlzLmluaXRHbG9zc2FyeSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuXG4gICAgLy8gVXBkYXRlIGNvbnRyb2wgY29weSBmb3IgdG91Y2ggZGV2aWNlc1xuICAgIGlmICh3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzKSB7XG4gICAgICB0aGlzLmNvbnRyb2xIaW50LnRleHRDb250ZW50ID0gJ1RhcCByZWxheXMgdG8gcm90YXRlIHNpZ25hbHMgXHUyMDIyIFRhcCBncmFuYXJpZXMgdG8gbW92ZSBncmFpbic7XG4gICAgfVxuXG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc25hcDogR2FtZVNuYXBzaG90KSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCd0aWNrJywgKCkgPT4gdGhpcy5yZW5kZXJUaW1lck9ubHkoKSk7XG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCdwb3B1cENoYW5nZWQnLCAocG9wdXA6IEVkdVBvcHVwIHwgbnVsbCkgPT4gdGhpcy5yZW5kZXJQb3B1cChwb3B1cCkpO1xuICAgIHRoaXMuY29udHJvbGxlci5vbigndG9hc3QnLCAobXNnOiBzdHJpbmcpID0+IHRoaXMuc2hvd1RvYXN0KG1zZykpO1xuICAgIHRoaXMuY29udHJvbGxlci5vbignZ2FtZU92ZXInLCAoc25hcDogR2FtZVNuYXBzaG90KSA9PiB0aGlzLnJlbmRlckVuZE1vZGFsKHNuYXApKTtcblxuICAgIHRoaXMucmVuZGVyKHRoaXMuY29udHJvbGxlci5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdEJlYWRzKCk6IHZvaWQge1xuICAgIHRoaXMuYmVhZHNXcmFwLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgbGluZSBvZiBCRUFDT05fTElORVMpIHtcbiAgICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBzcGFuLmNsYXNzTmFtZSA9ICdiZWFkJztcbiAgICAgIHNwYW4uZGF0YXNldC5saW5lID0gbGluZS5pZDtcbiAgICAgIHNwYW4udGl0bGUgPSBgJHtsaW5lLm5hbWV9ICgke2xpbmUucmVnaW9ufSlgO1xuICAgICAgdGhpcy5iZWFkc1dyYXAuYXBwZW5kQ2hpbGQoc3Bhbik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0R2xvc3NhcnkoKTogdm9pZCB7XG4gICAgY29uc3QgbGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1saXN0JykhO1xuICAgIGxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiBHTE9TU0FSWV9FTlRSSUVTKSB7XG4gICAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRpdi5jbGFzc05hbWUgPSAnY2FsbG91dC1ib3ggY2FsbG91dC12b2NhYic7XG4gICAgICBkaXYuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cImNhbGxvdXQtbGFiZWxcIj4ke2VudHJ5LnRlcm19PC9zcGFuPlxuICAgICAgICA8ZGl2PiR7ZW50cnkuZGVmfTwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLXRvcDo0cHg7Zm9udC1zaXplOjEzcHg7Y29sb3I6IzFlNjI0Yztmb250LXdlaWdodDo3MDA7XCI+JHtlbnRyeS5saW5rfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIGxpc3QuYXBwZW5kQ2hpbGQoZGl2KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jb250cm9sbGVyLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jb250cm9sbGVyLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lZHUtb2snKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNvbnRyb2xsZXIuY2xvc2VQb3B1cCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVVpKCk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVwZGF0ZU1vZGFsSHVkVmlzaWJpbGl0eSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVVpKCk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVwZGF0ZU1vZGFsSHVkVmlzaWJpbGl0eSgpO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wICYgYWNjZXNzaWJpbGl0eVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IHNuYXAgPSB0aGlzLmNvbnRyb2xsZXIuZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoc25hcC5hY3RpdmVQb3B1cElkKSB7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnIHx8IGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5jbG9zZVBvcHVwKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKCF0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnIHx8IGUua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICAgIHRoaXMudXBkYXRlTW9kYWxIdWRWaXNpYmlsaXR5KCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGUua2V5ID09PSAnMScpIHRoaXMuY29udHJvbGxlci5zZXRSYXRpb25Qb2xpY3koJ3N0cmljdCcpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5jb250cm9sbGVyLnNldFJhdGlvblBvbGljeSgnYmFsYW5jZWQnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuY29udHJvbGxlci5zZXRSYXRpb25Qb2xpY3koJ2dlbmVyb3VzJyk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJyAnIHx8IGUua2V5ID09PSAnQXJyb3dSaWdodCcgfHwgZS5rZXkgPT09ICdkJyB8fCBlLmtleSA9PT0gJ0QnKSB7XG4gICAgICAgIC8vIFJvdGF0ZSB0aGUgdHV0b3JpYWwgdGFyZ2V0IG9yIGZpcnN0IHVubGl0IHByaW1hcnkgcmVsYXlcbiAgICAgICAgY29uc3QgdGFyZ2V0ID1cbiAgICAgICAgICBzbmFwLnR1dG9yaWFsU3RlcCA9PT0gMVxuICAgICAgICAgICAgPyAncl9uZTEnXG4gICAgICAgICAgICA6ICFzbmFwLmxpdExpbmVzLmluY2x1ZGVzKCdjcmltc29uJylcbiAgICAgICAgICAgID8gJ3JfbmUxJ1xuICAgICAgICAgICAgOiAhc25hcC5saXRMaW5lcy5pbmNsdWRlcygnYXp1cmUnKVxuICAgICAgICAgICAgPyAncl9zZTEnXG4gICAgICAgICAgICA6ICFzbmFwLmxpdExpbmVzLmluY2x1ZGVzKCd2aW9sZXQnKVxuICAgICAgICAgICAgPyAncl9zdzEnXG4gICAgICAgICAgICA6ICdyX24xJztcbiAgICAgICAgdGhpcy5jb250cm9sbGVyLnJvdGF0ZU5vZGUodGFyZ2V0KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNraXAtdHV0b3JpYWwnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNvbnRyb2xsZXIuc2tpcFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnBvbGljeS1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcG9saWN5ID0gYnRuLmRhdGFzZXQucG9saWN5IGFzIFJhdGlvblBvbGljeTtcbiAgICAgICAgdGhpcy5jb250cm9sbGVyLnNldFJhdGlvblBvbGljeShwb2xpY3kpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blRyYWRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3Qgb2ZmZXIgPSB0aGlzLmNvbnRyb2xsZXIuYWN0aXZlVHJhZGU7XG4gICAgICBpZiAoIW9mZmVyIHx8IG9mZmVyLmFjY2VwdGVkKSByZXR1cm47XG4gICAgICB0aGlzLmNvbnRyb2xsZXIuYWNjZXB0VHJhZGVPZmZlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5BZHZhbmNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jb250cm9sbGVyLmFkdmFuY2VNb250aCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUaW1lck9ubHkoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuY29udHJvbGxlci5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKHNuYXAudGltZVJlbWFpbmluZyAvIHNuYXAubmlnaHREdXJhdGlvbikgKiAxMDApKTtcbiAgICB0aGlzLnRpbWVyTGFiZWwudGV4dENvbnRlbnQgPSBgTmlnaHRmYWxsICR7c25hcC50aW1lUmVtYWluaW5nfXNgO1xuICAgIHRoaXMudGltZXJGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNb2RhbEh1ZFZpc2liaWxpdHkoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuY29udHJvbGxlci5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgYW55TW9kYWxPcGVuID1cbiAgICAgICF0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykgfHxcbiAgICAgICF0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fFxuICAgICAgIXRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fFxuICAgICAgIXRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpO1xuXG4gICAgY29uc3Qgc2hvd0h1ZCA9IGlzUGxheWluZyAmJiAhYW55TW9kYWxPcGVuO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzaG93SHVkKTtcbiAgICB0aGlzLmJvdHRvbUh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc2hvd0h1ZCk7XG4gICAgaWYgKCFzaG93SHVkKSB7XG4gICAgICB0aGlzLnNpZGVEcmF3ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSBpZiAoc25hcC50dXRvcmlhbFN0ZXAgPiAwICYmICFzbmFwLmFjdGl2ZVBvcHVwSWQpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBjb25zdCBpc1RpdGxlID0gc25hcC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIGNvbnN0IG1vZGFsQmxvY2tpbmcgPVxuICAgICAgQm9vbGVhbihzbmFwLmFjdGl2ZVBvcHVwSWQpIHx8XG4gICAgICAhdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykgfHxcbiAgICAgICF0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG5cbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nIHx8IG1vZGFsQmxvY2tpbmcpO1xuICAgIHRoaXMuYm90dG9tSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcgfHwgbW9kYWxCbG9ja2luZyk7XG4gICAgaWYgKCFpc1BsYXlpbmcgfHwgbW9kYWxCbG9ja2luZykge1xuICAgICAgdGhpcy5zaWRlRHJhd2VyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEIHN0YXRzXG4gICAgdGhpcy5zZWFzb25MYWJlbC50ZXh0Q29udGVudCA9IHNuYXAuc2Vhc29uTmFtZTtcbiAgICB0aGlzLm1vbnRoVmFsLnRleHRDb250ZW50ID0gYE1vbnRoICR7c25hcC5tb250aH0gLyAke3NuYXAubWF4TW9udGhzfWA7XG4gICAgdGhpcy5jaGFpbnNWYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmxpdENoYWluc0NvdW50fS81YDtcbiAgICB0aGlzLnN0YWJpbGl0eVZhbC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3RhYmlsaXR5fSVgO1xuICAgIHRoaXMuc3RhYmlsaXR5VmFsLnN0eWxlLmNvbG9yID1cbiAgICAgIHNuYXAuc3RhYmlsaXR5IDwgMzUgPyAnI2I4MzYyZScgOiBzbmFwLnN0YWJpbGl0eSA8IDYwID8gJyNiMzc0MTInIDogJyMyNDFkMTcnO1xuICAgIHRoaXMuZ3JhaW5WYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLnRvdGFsR3JhaW59YDtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG5cbiAgICAvLyA1IEJlYWNvbiBiZWFkc1xuICAgIHRoaXMuYmVhZHNXcmFwLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCcuYmVhZCcpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBjb25zdCBpZCA9IGVsLmRhdGFzZXQubGluZSE7XG4gICAgICBjb25zdCBsaXQgPSBzbmFwLmxpdExpbmVzLmluY2x1ZGVzKGlkIGFzIGFueSk7XG4gICAgICBjb25zdCBsaW5lRGVmID0gQkVBQ09OX0xJTkVTLmZpbmQoKGwpID0+IGwuaWQgPT09IGlkKTtcbiAgICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ2xpdCcsIGxpdCk7XG4gICAgICBlbC5zdHlsZS5iYWNrZ3JvdW5kID0gbGl0ICYmIGxpbmVEZWYgPyBsaW5lRGVmLmNvbG9ySGV4IDogJ3JnYmEoMTIwLCAxMDUsIDkwLCAwLjI1KSc7XG4gICAgICBlbC5zdHlsZS5ib3hTaGFkb3cgPSBsaXQgJiYgbGluZURlZiA/IGAwIDAgOHB4ICR7bGluZURlZi5jb2xvckhleH1gIDogJ25vbmUnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXJUaW1lck9ubHkoKTtcblxuICAgIC8vIFBvbGljeSBidXR0b25zXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5wb2xpY3ktYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQucG9saWN5ID09PSBzbmFwLnJhdGlvblBvbGljeSk7XG4gICAgfSk7XG5cbiAgICAvLyBUcmFkZSBvZmZlciBidXR0b25cbiAgICBjb25zdCBvZmZlciA9IHRoaXMuY29udHJvbGxlci5hY3RpdmVUcmFkZTtcbiAgICBpZiAob2ZmZXIgJiYgIW9mZmVyLmFjY2VwdGVkKSB7XG4gICAgICB0aGlzLmJ0blRyYWRlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgY29uc3QgZGVzdE5hbWUgPSBHUkFOQVJZX01BUFtvZmZlci50b0dyYW5hcnlJZF0/LnByb3ZpbmNlLnNwbGl0KCcgJylbMF0gPz8gJ05vcnRoJztcbiAgICAgIHRoaXMuYnRuVHJhZGUudGV4dENvbnRlbnQgPSBgXHUyNjkzIFRyYWRlOiArJHtvZmZlci5ncmFpbkdhaW59IEdyYWluIFx1MjE5MiAke2Rlc3ROYW1lfSAoJHtvZmZlci5jb3N0TGFiZWx9KWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuVHJhZGUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSBtb250aCBidXR0b25cbiAgICBpZiAoc25hcC5saXRDaGFpbnNDb3VudCA9PT0gNSkge1xuICAgICAgdGhpcy5idG5BZHZhbmNlLnRleHRDb250ZW50ID1cbiAgICAgICAgc25hcC5tb250aCA9PT0gc25hcC5tYXhNb250aHMgPyAnXHUyNzEzIENvbXBsZXRlIEhhcnZlc3QgV2F0Y2ghJyA6ICdcdTI3MTMgVmVyaWZ5IE5pZ2h0ICYgTmV4dCBNb250aCc7XG4gICAgICB0aGlzLmJ0bkFkdmFuY2UuY2xhc3NOYW1lID0gJ2J0biBidG4tamFkZSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuQWR2YW5jZS50ZXh0Q29udGVudCA9IGBWZXJpZnkgTmlnaHQgKCR7c25hcC5saXRDaGFpbnNDb3VudH0vNSlgO1xuICAgICAgdGhpcy5idG5BZHZhbmNlLmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgIH1cblxuICAgIC8vIEludGVyYWN0aXZlIFR1dG9yaWFsIEJhbm5lclxuICAgIGlmIChzbmFwLnR1dG9yaWFsU3RlcCA+IDAgJiYgIXNuYXAuYWN0aXZlUG9wdXBJZCkge1xuICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMudHV0U3RlcExhYmVsLnRleHRDb250ZW50ID0gYEludGVyYWN0aXZlIFR1dG9yaWFsIFx1MjAyMiBTdGVwICR7c25hcC50dXRvcmlhbFN0ZXB9IG9mIDNgO1xuICAgICAgaWYgKHNuYXAudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAgIHRoaXMudHV0U3RlcE1zZy50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ0NsaWNrIHRoZSBmbGFzaGluZyBzdG9uZSByZWxheSB0b3dlciAoSGFtaGV1bmcgUmlkZ2UpIHRvIHJvdGF0ZSBpdHMgc2lnbmFsIGFybSBhbmQgbGluayB0aGUgQ3JpbXNvbiBCZWFjb24gTGluZSB0byBOYW1zYW4hJztcbiAgICAgIH0gZWxzZSBpZiAoc25hcC50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgICAgdGhpcy50dXRTdGVwTXNnLnRleHRDb250ZW50ID1cbiAgICAgICAgICAnSGFtZ3llb25nXHUyMDE5cyBncmFpbiBpcyBsb3chIENsaWNrIHRoZSBnbG93aW5nIEhhbWd5ZW9uZyBVaWNoYW5nIGdyYW5hcnkgKG9yIEhhbnlhbmcgQ2VudHJhbCkgYW5kIHRyYW5zZmVyIDIwIHNhY2tzIG9mIGdyYWluLic7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnR1dFN0ZXBNc2cudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdSb3RhdGUgdGhlIHJlbWFpbmluZyB1bmxpdCByZWxheSB0b3dlcnMgdW50aWwgYWxsIDUgYmVhY29uIGNoYWlucyBnbG93ICg1LzUpLCB0aGVuIGNsaWNrIFwiVmVyaWZ5IE5pZ2h0ICYgTmV4dCBNb250aFwiISc7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gU2lkZSBkcmF3ZXIgKEdyYW5hcnkgb3IgUmFpZGVkIFJlbGF5KVxuICAgIHRoaXMucmVuZGVyU2lkZURyYXdlcihzbmFwKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU2lkZURyYXdlcihzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBpZiAoc25hcC5zZWxlY3RlZEdyYW5hcnlJZCkge1xuICAgICAgY29uc3QgZGVmID0gR1JBTkFSWV9NQVBbc25hcC5zZWxlY3RlZEdyYW5hcnlJZF07XG4gICAgICBjb25zdCBzdCA9IHRoaXMuY29udHJvbGxlci5ncmFuYXJpZXNbc25hcC5zZWxlY3RlZEdyYW5hcnlJZF07XG4gICAgICBpZiAoIWRlZiB8fCAhc3QpIHtcbiAgICAgICAgdGhpcy5zaWRlRHJhd2VyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQoKHN0LmdyYWluIC8gZGVmLm1heEdyYWluKSAqIDEwMCk7XG4gICAgICBjb25zdCBtdWx0ID1cbiAgICAgICAgc25hcC5yYXRpb25Qb2xpY3kgPT09ICdzdHJpY3QnID8gMC43IDogc25hcC5yYXRpb25Qb2xpY3kgPT09ICdnZW5lcm91cycgPyAxLjMgOiAxLjA7XG4gICAgICBjb25zdCBtb250aGx5TmVlZCA9IE1hdGgucm91bmQoZGVmLmJhc2VEZW1hbmQgKiBtdWx0KTtcblxuICAgICAgbGV0IHRyYW5zZmVySHRtbCA9ICcnO1xuICAgICAgZm9yIChjb25zdCBjb25uSWQgb2YgZGVmLmNvbm5lY3RlZEdyYW5hcmllcykge1xuICAgICAgICBjb25zdCBuYkRlZiA9IEdSQU5BUllfTUFQW2Nvbm5JZF07XG4gICAgICAgIGNvbnN0IG5iU3QgPSB0aGlzLmNvbnRyb2xsZXIuZ3JhbmFyaWVzW2Nvbm5JZF07XG4gICAgICAgIGlmICghbmJEZWYgfHwgIW5iU3QpIGNvbnRpbnVlO1xuICAgICAgICB0cmFuc2Zlckh0bWwgKz0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFuc2Zlci1yb3dcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzdHJvbmc+JHtuYkRlZi5wcm92aW5jZS5zcGxpdCgnICcpWzBdfTwvc3Ryb25nPlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6IzVhNGEzYztcIj5TdG9jazogJHtNYXRoLnJvdW5kKG5iU3QuZ3JhaW4pfSAvICR7bmJEZWYubWF4R3JhaW59PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7Z2FwOjVweDtcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0blwiIGRhdGEtc2VuZD1cIiR7Y29ubklkfVwiICR7c3QuZ3JhaW4gPCA1ID8gJ2Rpc2FibGVkJyA6ICcnfT5TZW5kIDIwPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG5cIiBkYXRhLXB1bGw9XCIke2Nvbm5JZH1cIiAke25iU3QuZ3JhaW4gPCA1ID8gJ2Rpc2FibGVkJyA6ICcnfT5QdWxsIDIwPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH1cblxuICAgICAgdGhpcy5zaWRlRHJhd2VyLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1oZWFkZXJcIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGgzIGNsYXNzPVwiZHJhd2VyLXRpdGxlXCI+JHtkZWYubmFtZX08L2gzPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1zdWJcIj4ke2RlZi5wcm92aW5jZX0gXHUyMDIyIFVpY2hhbmcgUmVsaWVmIFN0b3JlaG91c2U8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1pY29uXCIgaWQ9XCJidG4tY2xvc2UtZHJhd2VyXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JhaW4tbWV0ZXItYm94XCI+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2Vlbjtmb250LXNpemU6MTRweDtmb250LXdlaWdodDo3MDA7XCI+XG4gICAgICAgICAgICA8c3Bhbj5HcmFpbiBSZXNlcnZlczogJHtNYXRoLnJvdW5kKHN0LmdyYWluKX0gLyAke2RlZi5tYXhHcmFpbn08L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj5OZWVkOiAke21vbnRobHlOZWVkfS9tbzwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JhaW4tYmFyLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JhaW4tYmFyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cGN0fSVcIj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEyLjVweDtjb2xvcjoke3N0LmdyYWluIDwgbW9udGhseU5lZWQgPyAnI2I4MzYyZScgOiAnIzI0Nzg1ZCd9O2ZvbnQtd2VpZ2h0OjcwMDtcIj5cbiAgICAgICAgICAgICR7c3QuZ3JhaW4gPCBtb250aGx5TmVlZCA/ICdcdTI2QTAgV2FybmluZzogTm90IGVub3VnaCBncmFpbiBmb3IgdGhpcyBtb250aCEnIDogJ1x1MjcxMyBTdWZmaWNpZW50IHJlc2VydmVzIGZvciB0aGlzIG1vbnRoLid9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLXNlY3Rpb25cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImRyYXdlci1zZWN0aW9uLXRpdGxlXCI+UHJlLVBvc2l0aW9uIEdyYWluIChDb25uZWN0ZWQgUHJvdmluY2VzKTwvc3Bhbj5cbiAgICAgICAgICAke3RyYW5zZmVySHRtbH1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItc2VjdGlvblwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZHJhd2VyLXNlY3Rpb24tdGl0bGVcIj5FbWVyZ2VuY3kgUmVsaWVmPC9zcGFuPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdvbGRcIiBpZD1cImJ0bi1lbWVyZ2VuY3ktcmF0aW9uXCIgJHtzdC5lbWVyZ2VuY3lVc2VkVGhpc01vbnRoIHx8IHN0LmdyYWluIDwgMTUgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgJHtzdC5lbWVyZ2VuY3lVc2VkVGhpc01vbnRoID8gJ0VtZXJnZW5jeSBSYXRpb25zIEFscmVhZHkgSXNzdWVkJyA6ICdSZWxlYXNlIEVtZXJnZW5jeSBSYXRpb25zICgtMTUgR3JhaW4sICsxMiUgU3RhYmlsaXR5KSd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgdGhpcy5zaWRlRHJhd2VyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgICB0aGlzLnNpZGVEcmF3ZXIucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1kcmF3ZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuY29udHJvbGxlci5jbG9zZURyYXdlcigpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnNpZGVEcmF3ZXIucXVlcnlTZWxlY3RvcignI2J0bi1lbWVyZ2VuY3ktcmF0aW9uJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIucmVsZWFzZUVtZXJnZW5jeVJhdGlvbnMoZGVmLmlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zaWRlRHJhd2VyLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1zZW5kXScpLmZvckVhY2goKGIpID0+IHtcbiAgICAgICAgYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIudHJhbnNmZXJHcmFpbihkZWYuaWQsIGIuZGF0YXNldC5zZW5kISwgMjApO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zaWRlRHJhd2VyLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1wdWxsXScpLmZvckVhY2goKGIpID0+IHtcbiAgICAgICAgYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIudHJhbnNmZXJHcmFpbihiLmRhdGFzZXQucHVsbCEsIGRlZi5pZCwgMjApO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzbmFwLnNlbGVjdGVkUmFpZE5vZGVJZCkge1xuICAgICAgY29uc3QgZGVmID0gR1JBUEhfTk9ERV9NQVBbc25hcC5zZWxlY3RlZFJhaWROb2RlSWRdO1xuICAgICAgY29uc3QgcHJvdklkID0gZGVmPy5wcm92aW5jZUlkID8/ICdnX2hhbnlhbmcnO1xuICAgICAgY29uc3QgcHJvdkRlZiA9IEdSQU5BUllfTUFQW3Byb3ZJZF07XG4gICAgICBjb25zdCBwcm92U3QgPSB0aGlzLmNvbnRyb2xsZXIuZ3JhbmFyaWVzW3Byb3ZJZF07XG4gICAgICBpZiAoIWRlZiB8fCAhcHJvdkRlZiB8fCAhcHJvdlN0KSB7XG4gICAgICAgIHRoaXMuc2lkZURyYXdlci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnNpZGVEcmF3ZXIuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8aDMgY2xhc3M9XCJkcmF3ZXItdGl0bGVcIj5cdTI2OTQgJHtkZWYubmFtZX08L2gzPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1zdWJcIj5VbmRlciBNb3VudGFpbiBCYW5kaXQgUmFpZCE8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1pY29uXCIgaWQ9XCJidG4tY2xvc2UtZHJhd2VyXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowO2ZvbnQtc2l6ZToxNXB4O2xpbmUtaGVpZ2h0OjEuNDU7XCI+XG4gICAgICAgICAgQmFuZGl0cyBhcmUgYmxvY2tpbmcgYmVhY29uIHNpZ25hbHMgaGVyZSBhbmQgd2lsbCByYWlkIDxzdHJvbmc+MTIgZ3JhaW48L3N0cm9uZz4gZnJvbSAke3Byb3ZEZWYubmFtZX0gaWYgbGVmdCB1bmNoZWNrZWQgYXQgbW9udGgncyBlbmQuXG4gICAgICAgIDwvcD5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiYnRuLWRpc3BhdGNoLWd1YXJkc1wiICR7cHJvdlN0LmdyYWluIDwgMTAgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgIERpc3BhdGNoIFJveWFsIEd1YXJkcyAoLTEwIEdyYWluIGZyb20gJHtwcm92RGVmLnByb3ZpbmNlLnNwbGl0KCcgJylbMF19KVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOiM0ZTQyMzc7XCI+XG4gICAgICAgICAgT3IgY2xvc2UgdGhpcyBwYW5lbCBhbmQgcm90YXRlIG5lYXJieSByZWxheSB0b3dlcnMgdG8gcmVyb3V0ZSB0aGUgc2lnbmFsIGFyb3VuZCB0aGlzIHBlYWsuXG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuc2lkZURyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgICAgdGhpcy5zaWRlRHJhd2VyLnF1ZXJ5U2VsZWN0b3IoJyNidG4tY2xvc2UtZHJhd2VyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIuY2xvc2VEcmF3ZXIoKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zaWRlRHJhd2VyLnF1ZXJ5U2VsZWN0b3IoJyNidG4tZGlzcGF0Y2gtZ3VhcmRzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIuZGlzcGF0Y2hHdWFyZHNUb1JhaWQoZGVmLmlkKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc2lkZURyYXdlci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUG9wdXAocG9wdXA6IEVkdVBvcHVwIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICghcG9wdXApIHtcbiAgICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVwZGF0ZU1vZGFsSHVkVmlzaWJpbGl0eSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXRhZycpIS50ZXh0Q29udGVudCA9IHBvcHVwLnRhZztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXRpdGxlJykhLnRleHRDb250ZW50ID0gcG9wdXAudGl0bGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1ib2R5JykhLnRleHRDb250ZW50ID0gcG9wdXAuYm9keTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXZvY2FiJykhLnRleHRDb250ZW50ID0gcG9wdXAudm9jYWI7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1yZWFsd29ybGQnKSEudGV4dENvbnRlbnQgPSBwb3B1cC5yZWFsV29ybGQ7XG4gICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnVwZGF0ZU1vZGFsSHVkVmlzaWJpbGl0eSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRNb2RhbChzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXNlYWwnKSEudGV4dENvbnRlbnQgPSBzbmFwLndvblxuICAgICAgPyAnUm95YWwgQ29tbWVuZGF0aW9uIFx1MjAyMiBIYXJ2ZXN0IFNlY3VyZWQnXG4gICAgICA6ICdTZWNyZXRhcmlhdCBSZXBvcnQgXHUyMDIyIExlYW4gU3ByaW5nIENyaXNpcyc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpIS50ZXh0Q29udGVudCA9IHNuYXAud29uXG4gICAgICA/ICdUaGUgRml2ZSBCZWFjb25zIFNoaW5lIE92ZXIgSGFydmVzdCEnXG4gICAgICA6ICdUaGUgV2F0Y2ggSGFzIEZhbGxlbic7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhLnRleHRDb250ZW50ID0gc25hcC53b25cbiAgICAgID8gJ1lvdSBndWlkZWQgSm9zZW9uIHRocm91Z2ggdGhlIGxlYW4gc3ByaW5nIG1vbnRocywga2VlcGluZyBhbGwgZml2ZSBCb25nc3Ugc2lnbmFsIGxpbmVzIGxpdCBhbmQgZXZlcnkgcHJvdmluY2UgZmVkIHVudGlsIHRoZSBzdW1tZXIgaGFydmVzdCEnXG4gICAgICA6IHNuYXAubG9zc1JlYXNvbjtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSEuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInBpbGxhclwiPjxzdHJvbmc+U2NvcmU8L3N0cm9uZz4ke3NuYXAuc2NvcmV9IHB0czwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInBpbGxhclwiPjxzdHJvbmc+RmluYWwgU3RhYmlsaXR5PC9zdHJvbmc+JHtzbmFwLnN0YWJpbGl0eX0lPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+PHN0cm9uZz5HcmFpbiBMZWZ0PC9zdHJvbmc+JHtzbmFwLnRvdGFsR3JhaW59IHNhY2tzPC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0RWwudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgdGhpcy50b2FzdFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0RWwuY2xhc3NMaXN0LmFkZCgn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QztBQUdELFNBQUssT0FBTyxLQUFLLFNBQVMsTUFBTTtBQUM5QixZQUFNLFNBQVMsS0FBSztBQUNwQixVQUFJLFFBQVE7QUFDVixlQUFPLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQ2pELFlBQUUsZUFBZTtBQUFBLFFBQ25CLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRixDQUFDO0FBR0QsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLFdBQVcsWUFBWTtBQUFBLE1BQ2hDO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLHFCQUFXLElBQUksRUFBRTtBQUFBLFFBQ25CO0FBQ0EsaUJBQVMsVUFBVTtBQUFBLE1BQ3JCO0FBQUEsTUFDQSxRQUFRO0FBQ04sbUJBQVcsU0FBUztBQUFBLE1BQ3RCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsbUJBQVcsU0FBUztBQUFBLE1BQ3RCO0FBQUEsTUFDQSxRQUFRO0FBQ04sbUJBQVcsVUFBVTtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxXQUFXLFFBQWdCO0FBQ3pCLG1CQUFXLFdBQVcsTUFBTTtBQUFBLE1BQzlCO0FBQUEsTUFDQSxlQUFlO0FBQ2IsbUJBQVcsYUFBYTtBQUFBLE1BQzFCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxNQUFJLFNBQVMsZUFBZSxXQUFXO0FBQ3JDLGFBQVMsaUJBQWlCLG9CQUFvQixTQUFTO0FBQUEsRUFDekQsT0FBTztBQUNMLGNBQVU7QUFBQSxFQUNaOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
