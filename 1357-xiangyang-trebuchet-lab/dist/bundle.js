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

  // ../tmp/pf-build-phaser-shim-RHNnvT/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-RHNnvT/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data.ts
  var ARM_TIERS = [
    {
      name: "Pine Throwing Beam",
      cost: 0,
      maxKg: 650,
      summary: "Standard timber arm for light river calibration.",
      valueLabel: "Safe up to 650 kg"
    },
    {
      name: "Iron-Banded Elm Arm",
      cost: 120,
      maxKg: 1100,
      summary: "Wrought-iron collars brace the fulcrum against heavy drops.",
      valueLabel: "Safe up to 1,100 kg"
    },
    {
      name: "Bronze-Reinforced Cedar",
      cost: 240,
      maxKg: 1650,
      summary: "Cast-bronze pivot sleeves carry massive siege counterweights.",
      valueLabel: "Safe up to 1,650 kg"
    },
    {
      name: "Huihui Pao Composite Truss",
      cost: 380,
      maxKg: 2200,
      summary: "Masterwork Song-era laminated beam engineered for fortress walls.",
      valueLabel: "Safe up to 2,200 kg"
    }
  ];
  var ASTROLABE_TIERS = [
    {
      name: "Chalk Sighting Board",
      cost: 0,
      arcClarity: 0.78,
      windSight: 0.4,
      summary: "Shows clear parabolic arc in calm air; fades in thick river fog.",
      valueLabel: "78% arc length"
    },
    {
      name: "Brass Wind Quadrant",
      cost: 110,
      arcClarity: 0.84,
      windSight: 0.75,
      summary: "Calibrated brass plumb line reveals wind drift along the arc.",
      valueLabel: "84% arc + wind drift"
    },
    {
      name: "Imperial Ballistics Astrolabe",
      cost: 220,
      arcClarity: 1,
      windSight: 1,
      summary: "Full parabolic preview with drag and wind compensation even in fog.",
      valueLabel: "100% full arc sight"
    }
  ];
  var SLING_TIERS = [
    {
      name: "Hemp Rope Sling",
      cost: 0,
      efficiencyBonus: 1,
      summary: "Reliable twisted hemp pouch for steady launches.",
      valueLabel: "100% transfer"
    },
    {
      name: "Waxed Linen Whip-Sling",
      cost: 100,
      efficiencyBonus: 1.07,
      summary: "Smoother release pin adds +7% launch velocity.",
      valueLabel: "107% transfer"
    },
    {
      name: "Braided Silk Siege Sling",
      cost: 210,
      efficiencyBonus: 1.14,
      summary: "High-tensile silk whip maximizes whip speed (+14%).",
      valueLabel: "114% transfer"
    }
  ];
  var STAGES = [
    {
      id: 1,
      name: "Riverbank Calibration",
      subtitle: "Calm Han River \xB7 Supply Barge",
      windBaseMs: 0,
      windShiftMs: 0,
      dragFactor: 4e-4,
      fogDensity: 0,
      shotsAllowed: 6,
      targets: [
        {
          id: "s1-barge",
          kind: "barge",
          label: "Supply Barge",
          xMeters: 138,
          widthMeters: 22,
          heightMeters: 13,
          hp: 1,
          points: 120,
          isWater: true
        }
      ],
      debrief: "Well engineered! In calm air, a counterweight converts stored gravitational energy into a smooth parabolic arc. Notice how 42\xB0\u201345\xB0 gives the longest reach for a given speed."
    },
    {
      id: 2,
      name: "East Bank Watchtower",
      subtitle: "Steady Tailwind \xB7 Barge & Watchtower",
      windBaseMs: 4.5,
      windShiftMs: 0.8,
      dragFactor: 12e-4,
      fogDensity: 0,
      shotsAllowed: 6,
      conceptWizardId: "wind_fronts",
      targets: [
        {
          id: "s2-barge",
          kind: "barge",
          label: "River Barge",
          xMeters: 126,
          widthMeters: 21,
          heightMeters: 13,
          hp: 1,
          points: 95,
          isWater: true
        },
        {
          id: "s2-tower",
          kind: "watchtower",
          label: "Timber Watchtower",
          xMeters: 186,
          widthMeters: 18,
          heightMeters: 22,
          hp: 1,
          points: 130,
          isWater: false
        }
      ],
      debrief: "Tailwind pushes the stone forward while it flies, stretching your parabolic arc farther than in still air. Higher release angles keep the stone in the wind longer!"
    },
    {
      id: 3,
      name: "Shifting River Gusts",
      subtitle: "Strong Headwind \xB7 Dual Targets",
      windBaseMs: -6.5,
      windShiftMs: 2,
      dragFactor: 16e-4,
      fogDensity: 0.08,
      shotsAllowed: 6,
      conceptWizardId: "headwind_shift",
      targets: [
        {
          id: "s3-barge",
          kind: "barge",
          label: "Armored Barge",
          xMeters: 148,
          widthMeters: 21,
          heightMeters: 13,
          hp: 1,
          points: 110,
          isWater: true
        },
        {
          id: "s3-tower",
          kind: "watchtower",
          label: "Signal Watchtower",
          xMeters: 205,
          widthMeters: 18,
          heightMeters: 22,
          hp: 1,
          points: 145,
          isWater: false
        }
      ],
      debrief: "Strong headwinds push back against the stone. Lowering the release angle slightly (around 36\xB0\u201340\xB0) cuts under the wind with less flight time, while heavier counterweights add punch."
    },
    {
      id: 4,
      name: "Han River Morning Fog",
      subtitle: "Dense Mist & Air Resistance",
      windBaseMs: -3.2,
      windShiftMs: 1.4,
      dragFactor: 24e-4,
      fogDensity: 0.72,
      shotsAllowed: 6,
      conceptWizardId: "air_resistance_fog",
      targets: [
        {
          id: "s4-tower",
          kind: "watchtower",
          label: "Fogged Watchtower",
          xMeters: 175,
          widthMeters: 18,
          heightMeters: 22,
          hp: 1,
          points: 135,
          isWater: false
        },
        {
          id: "s4-wall",
          kind: "wall",
          label: "Outer Wall Bastion",
          xMeters: 232,
          widthMeters: 24,
          heightMeters: 24,
          hp: 2,
          points: 175,
          isWater: false
        }
      ],
      debrief: "Dense, humid air creates stronger air resistance (drag), slowing the stone and bending the far side of the arc steeper downward. Upgrading your Brass Astrolabe helps sight through fog!"
    },
    {
      id: 5,
      name: "Fortress Bastion Breach",
      subtitle: "Long Range \xB7 Heavy Counterweights",
      windBaseMs: -5.5,
      windShiftMs: 1.8,
      dragFactor: 19e-4,
      fogDensity: 0.25,
      shotsAllowed: 7,
      conceptWizardId: "reinforced_arms",
      targets: [
        {
          id: "s5-barge",
          kind: "barge",
          label: "Munitions Barge",
          xMeters: 162,
          widthMeters: 21,
          heightMeters: 13,
          hp: 1,
          points: 120,
          isWater: true
        },
        {
          id: "s5-wall",
          kind: "wall",
          label: "Xiangyang Gate Bastion",
          xMeters: 256,
          widthMeters: 25,
          heightMeters: 25,
          hp: 2,
          points: 220,
          isWater: false
        }
      ],
      debrief: "Reaching 250+ meters against wind demands massive counterweight energy\u2014just like the historical Huihui Pao! Reinforcing the pivoting arm keeps the timber from snapping under heavy loads."
    },
    {
      id: 6,
      name: "Breaking the Xiangyang Deadlock",
      subtitle: "Full Riverine Siege \xB7 All Systems",
      windBaseMs: -7,
      windShiftMs: 2.6,
      dragFactor: 22e-4,
      fogDensity: 0.45,
      shotsAllowed: 8,
      targets: [
        {
          id: "s6-barge",
          kind: "barge",
          label: "Supply Barge",
          xMeters: 142,
          widthMeters: 20,
          heightMeters: 13,
          hp: 1,
          points: 125,
          isWater: true
        },
        {
          id: "s6-tower",
          kind: "watchtower",
          label: "River Watchtower",
          xMeters: 204,
          widthMeters: 18,
          heightMeters: 22,
          hp: 1,
          points: 160,
          isWater: false
        },
        {
          id: "s6-wall",
          kind: "wall",
          label: "Main Citadel Wall",
          xMeters: 266,
          widthMeters: 26,
          heightMeters: 26,
          hp: 2,
          points: 260,
          isWater: false
        }
      ],
      debrief: "Master Siege Engineer! You combined counterweight energy, sling leverage, release geometry, and weather compensation to break the Xiangyang riverine deadlock."
    }
  ];
  var WIZARD_CARDS = {
    wind_fronts: {
      id: "wind_fronts",
      tag: "NEW SYSTEM \xB7 WEATHER PHYSICS",
      title: "Wind Fronts on the Han River",
      body: "Wind is moving air pushing on your boulder while it flies. A tailwind (blowing right, + m/s) carries your stone farther. Watch the drifting ink wind ribbons in the sky and the Wind readout at the top.",
      tip: "Tip: With a tailwind, you need slightly less counterweight mass than in calm air. Check the dashed arc to see how far the wind carries your shot!"
    },
    headwind_shift: {
      id: "headwind_shift",
      tag: "NEW CHALLENGE \xB7 SHIFTING GUSTS",
      title: "Headwinds & Shifting Gusts",
      body: "Now the river breeze blows back toward you (a headwind, \u2212 m/s) and shifts slightly after each launch! Headwinds slow the stone down and drop it short of the target.",
      tip: "Tip: Try a slightly lower Release Angle (35\xB0\u201340\xB0) so the boulder slices under the wind quickly, and check the Wind meter before every shot."
    },
    air_resistance_fog: {
      id: "air_resistance_fog",
      tag: "NEW SYSTEM \xB7 DRAG & VISIBILITY",
      title: "Air Resistance & River Fog",
      body: "Air resistance (drag) is friction between the flying stone and air molecules. Thick morning fog adds extra drag and hides the far end of your chalk sighting arc.",
      tip: 'Tip: Use your previous shot\u2019s landing distance ("12m SHORT" or "8m LONG") to calibrate your next shot\u2014just like real engineers! Upgrading the Brass Astrolabe in the Workshop also reveals more of the arc.'
    },
    reinforced_arms: {
      id: "reinforced_arms",
      tag: "WORKSHOP ENGINEERING \xB7 STRUCTURAL LOAD",
      title: "Reinforced Pivoting Arms",
      body: "Heavy stone walls far across the river need massive counterweights (over 1,000 kg). If you load more weight than your wooden throwing arm can handle, the beam will crack and snap!",
      tip: 'Tip: Watch the "Safe limit" indicator under Counterweight Mass. Spend Engineering Points in the Workshop to upgrade your Pivoting Arm before testing heavier loads.'
    }
  };
  var GLOSSARY_TERMS = [
    {
      id: "counterweight",
      term: "Counterweight Mass (kg)",
      definition: "The heavy box of stones hanging on the short end of the trebuchet arm. When it drops, gravity turns its stored height energy into launch speed."
    },
    {
      id: "fulcrum",
      term: "Fulcrum (Pivot Axle)",
      definition: "The bronze axle at the top of the A-frame where the throwing beam balances and rotates\u2014just like the center hinge of a playground seesaw."
    },
    {
      id: "sling",
      term: "Sling Length (m)",
      definition: "The rope pouch tied to the long end of the throwing arm. A longer sling acts like a whip, giving the stone extra speed before it lets go."
    },
    {
      id: "angle",
      term: "Release Angle (\xB0)",
      definition: "The upward tilt of the stone the instant it leaves the sling. Around 42\xB0\u201345\xB0 gives maximum distance in calm air; lower angles slice faster through headwinds."
    },
    {
      id: "parabola",
      term: "Parabolic Arc",
      definition: "The smooth U-shaped curve every thrown object follows as forward motion combines with gravity pulling it downward."
    },
    {
      id: "gravity",
      term: "Gravity (9.81 m/s\xB2)",
      definition: "Earth\u2019s steady downward pull. Gravity both drops the heavy counterweight to power the machine and curves the flying stone back down to the river."
    },
    {
      id: "drag",
      term: "Air Resistance (Drag)",
      definition: "The invisible push of air rubbing against a moving object. Faster stones and thicker, foggy air feel stronger drag, shortening the landing range."
    },
    {
      id: "wind",
      term: "Wind Front (m/s)",
      definition: "Moving river air that pushes your stone in flight. Tailwinds (+ m/s) boost range; headwinds (\u2212 m/s) push back and shorten range."
    },
    {
      id: "load",
      term: "Structural Load Limit",
      definition: "The maximum counterweight a wooden beam can safely hold without snapping. Reinforcing the arm with iron or bronze raises this safe limit."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      id: "mass",
      label: "GUIDED LAB \xB7 STEP 1 OF 4",
      text: "Welcome, Engineer! First, drag the Counterweight slider (or tap +/\u2212) to set how much gravity powers your throw.",
      highlightId: "ctrl-mass"
    },
    {
      id: "sling",
      label: "GUIDED LAB \xB7 STEP 2 OF 4",
      text: "Great! Now adjust Sling Length to tune the whip leverage\u2014watch the dashed parabolic arc stretch across the Han River.",
      highlightId: "ctrl-sling"
    },
    {
      id: "angle",
      label: "GUIDED LAB \xB7 STEP 3 OF 4",
      text: "Next, tune the Release Angle so the dashed arc lands right on the wooden Supply Barge (~138 m away).",
      highlightId: "ctrl-angle"
    },
    {
      id: "launch",
      label: "GUIDED LAB \xB7 STEP 4 OF 4",
      text: "Your arc is lined up! Press LAUNCH (or Spacebar) to drop the counterweight and fire your stone across the river.",
      highlightId: "btn-launch"
    }
  ];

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

  // src/audio.ts
  var GameAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.72,
        muteStorageKey: "xiangyang_trebuchet_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_xiangyang.mp3",
        click: "assets/audio/sfx_click.wav",
        ratchet: "assets/audio/sfx_ratchet.wav",
        drop: "assets/audio/sfx_drop.wav",
        whoosh: "assets/audio/sfx_whoosh.wav",
        impact_stone: "assets/audio/sfx_impact_stone.wav",
        impact_wood: "assets/audio/sfx_impact_wood.wav",
        splash: "assets/audio/sfx_splash.wav",
        snap: "assets/audio/sfx_snap.wav",
        chime: "assets/audio/sfx_chime.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    play(key, opts) {
      this.audio.playSfx(key, opts);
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

  // src/scenes/TrebuchetScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/physics.ts
  var GRAVITY = 9.81;
  var COUNTERWEIGHT_DROP_M = 8.5;
  var RELEASE_ORIGIN_X_M = 2.5;
  var RELEASE_ORIGIN_Y_M = 11.5;
  function getArmMaxKg(upgrades) {
    const tier = ARM_TIERS[Math.min(upgrades.armTier, ARM_TIERS.length - 1)];
    return tier.maxKg;
  }
  function isOverloaded(params, upgrades) {
    return params.massKg > getArmMaxKg(upgrades);
  }
  function computeLaunchSpeed(params, upgrades) {
    const slingTier = SLING_TIERS[Math.min(upgrades.slingTier, SLING_TIERS.length - 1)];
    const slingFactor = 0.72 + 0.145 * Math.sqrt(Math.max(1.5, params.slingM));
    const potentialEnergy = params.massKg * GRAVITY * COUNTERWEIGHT_DROP_M;
    const effectiveInertia = 22 + 0.014 * params.massKg;
    const baseEfficiency = 0.56 * slingFactor * slingTier.efficiencyBonus;
    const speed = Math.sqrt(2 * baseEfficiency * potentialEnergy / effectiveInertia);
    return speed;
  }
  function computeInitialVelocity(params, upgrades) {
    const speed = computeLaunchSpeed(params, upgrades);
    const rad = params.angleDeg * Math.PI / 180;
    return {
      vx: speed * Math.cos(rad),
      vy: speed * Math.sin(rad),
      speed
    };
  }
  function stepProjectile(state, dt, windMs, dragFactor) {
    const relVx = state.vx - windMs;
    const relVy = state.vy;
    const relSpeed = Math.hypot(relVx, relVy);
    const ax = -dragFactor * relSpeed * relVx;
    const ay = -GRAVITY - dragFactor * relSpeed * relVy;
    const vx = state.vx + ax * dt;
    const vy = state.vy + ay * dt;
    const x = state.x + vx * dt;
    const y = state.y + vy * dt;
    return { x, y, vx, vy, t: state.t + dt };
  }
  function predictTrajectory(params, upgrades, windMs, dragFactor, sampleStepS = 0.08) {
    const { vx, vy } = computeInitialVelocity(params, upgrades);
    let cur = {
      x: RELEASE_ORIGIN_X_M,
      y: RELEASE_ORIGIN_Y_M,
      vx,
      vy,
      t: 0
    };
    const points = [cur];
    let apexY = cur.y;
    let apexX = cur.x;
    const subDt = 1 / 120;
    let accum = 0;
    for (let i = 0; i < 2400; i++) {
      const prev = cur;
      cur = stepProjectile(cur, subDt, windMs, dragFactor);
      if (cur.y > apexY) {
        apexY = cur.y;
        apexX = cur.x;
      }
      accum += subDt;
      if (cur.y <= 0) {
        const frac = prev.y / Math.max(1e-4, prev.y - cur.y);
        const landX = prev.x + (cur.x - prev.x) * frac;
        points.push({ x: landX, y: 0, vx: cur.vx, vy: cur.vy, t: prev.t + subDt * frac });
        return { points, landingX: landX, apexY, apexX };
      }
      if (accum >= sampleStepS) {
        points.push(cur);
        accum = 0;
      }
    }
    return { points, landingX: cur.x, apexY, apexX };
  }

  // src/scenes/TrebuchetScene.ts
  var TrebuchetScene = class extends import_phaser.default.Scene {
    eventsBus;
    audio;
    // World coordinate mapping (0..300 meters -> responsive canvas region)
    worldMinX = -22;
    worldMaxX = 296;
    pxPerMeter = 3.5;
    originScreenX = 120;
    waterlineScreenY = 500;
    // Game state synced with controller
    stageIndex = 0;
    stage = STAGES[0];
    windMs = 0;
    shotsLeft = 6;
    params = { massKg: 420, slingM: 3.6, angleDeg: 44 };
    upgrades = { armTier: 0, astrolabeTier: 0, slingTier: 0 };
    // Display objects
    bgImage;
    riverGfx;
    rulerLabels = [];
    fogGfx;
    windGfx;
    arcGfx;
    trebuchetFrame;
    trebuchetArmGfx;
    projectileSprite;
    trailGfx;
    fxGfx;
    targets = [];
    // Animation & projectile state
    armPhase = "idle";
    armTimer = 0;
    armAngleRad = -2.35;
    // Cocked back position
    projectileState = null;
    projectileTrail = [];
    lastShotTrail = [];
    particles = [];
    windRibbons = [];
    simTime = 0;
    isPaused = false;
    isDraggingAim = false;
    dragStartPointer = { x: 0, y: 0 };
    dragStartParams = { massKg: 420, slingM: 3.6, angleDeg: 44 };
    shotCounter = 0;
    constructor() {
      super({ key: "TrebuchetScene" });
    }
    init(data) {
      this.eventsBus = data.eventsBus;
      this.audio = data.audio;
      this.armPhase = "idle";
      this.projectileState = null;
      this.projectileTrail = [];
      this.lastShotTrail = [];
      this.particles = [];
      this.isDraggingAim = false;
      this.simTime = 0;
    }
    preload() {
      this.load.image("bg_river", "assets/backgrounds/river_parchment.png");
      this.load.image("trebuchet_frame", "assets/sprites/trebuchet_frame.png");
      this.load.image("stone_boulder", "assets/sprites/stone_boulder.png");
      this.load.spritesheet("target_barge", "assets/sprites/target_barge_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("target_watchtower", "assets/sprites/target_watchtower_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("target_wall", "assets/sprites/target_wall_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.bgImage = this.add.image(0, 0, "bg_river").setOrigin(0.5, 0.5).setDepth(0);
      this.riverGfx = this.add.graphics().setDepth(2);
      this.windGfx = this.add.graphics().setDepth(4);
      this.arcGfx = this.add.graphics().setDepth(6);
      this.trailGfx = this.add.graphics().setDepth(7);
      this.rulerLabels = [];
      for (let m = 50; m <= 250; m += 50) {
        const txt = this.add.text(0, 0, `${m}m`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#3f3022",
          backgroundColor: "rgba(244, 231, 205, 0.72)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0).setDepth(5);
        this.rulerLabels.push(txt);
      }
      this.trebuchetFrame = this.add.image(0, 0, "trebuchet_frame").setOrigin(0.5, 0.92).setDepth(10);
      this.trebuchetArmGfx = this.add.graphics().setDepth(11);
      this.projectileSprite = this.add.image(0, 0, "stone_boulder").setOrigin(0.5, 0.5).setDepth(14).setVisible(false);
      this.fogGfx = this.add.graphics().setDepth(16);
      this.fxGfx = this.add.graphics().setDepth(18);
      this.windRibbons = [];
      for (let i = 0; i < 16; i++) {
        this.windRibbons.push({
          x: Math.random(),
          y: 0.14 + Math.random() * 0.54,
          length: 36 + Math.random() * 64,
          speedScale: 0.75 + Math.random() * 0.65,
          alpha: 0.18 + Math.random() * 0.22
        });
      }
      this.input.on("pointerdown", (pointer) => {
        if (this.isPaused || this.isFiring()) return;
        const distToTreb = import_phaser.default.Math.Distance.Between(
          pointer.x,
          pointer.y,
          this.originScreenX,
          this.waterlineScreenY - 36
        );
        if (distToTreb < Math.max(140, this.scale.width * 0.25)) {
          this.isDraggingAim = true;
          this.dragStartPointer = { x: pointer.x, y: pointer.y };
          this.dragStartParams = { ...this.params };
        }
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDraggingAim || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartPointer.x;
        const dy = this.dragStartPointer.y - pointer.y;
        const nextAngle = import_phaser.default.Math.Clamp(Math.round(this.dragStartParams.angleDeg + dy * 0.16), 22, 64);
        const nextMass = import_phaser.default.Math.Clamp(
          Math.round((this.dragStartParams.massKg + dx * 3.5) / 10) * 10,
          150,
          2200
        );
        if (nextAngle !== this.params.angleDeg || nextMass !== this.params.massKg) {
          this.params = { ...this.params, angleDeg: nextAngle, massKg: nextMass };
          this.eventsBus.emit("params-changed-from-world", { ...this.params });
          this.audio.play("ratchet", { volume: 0.22, jitter: 0.08, minGapMs: 70 });
        }
      });
      this.input.on("pointerup", () => {
        this.isDraggingAim = false;
      });
      this.scale.on("resize", this.handleResize, this);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.handleResize, this);
      });
      this.updateLayout(this.scale.width, this.scale.height);
      this.loadStage(0, this.upgrades);
      this.eventsBus.emit("scene-ready");
    }
    handleResize(gameSize) {
      this.updateLayout(gameSize.width, gameSize.height);
    }
    updateLayout(width, height) {
      if (!this.bgImage) return;
      const bgScale = Math.max(width / this.bgImage.width, height / this.bgImage.height);
      this.bgImage.setPosition(width * 0.5, height * 0.5).setScale(bgScale);
      const isShortLandscape = height < 460;
      const isNarrowPortrait = width < 560;
      const topReserve = isShortLandscape ? 50 : isNarrowPortrait ? 130 : 64;
      const bottomReserve = isShortLandscape ? 92 : isNarrowPortrait ? 285 : 126;
      const playableHeight = Math.max(150, height - topReserve - bottomReserve);
      this.waterlineScreenY = topReserve + playableHeight * 0.84;
      const sidePad = Math.max(16, width * 0.035);
      const usableWidth = Math.max(240, width - sidePad * 2);
      const spanMeters = this.worldMaxX - this.worldMinX;
      this.pxPerMeter = usableWidth / spanMeters;
      this.originScreenX = sidePad - this.worldMinX * this.pxPerMeter;
      const desiredTrebH = import_phaser.default.Math.Clamp(this.pxPerMeter * 22, 54, 150);
      const frameScale = desiredTrebH / 362;
      this.trebuchetFrame.setPosition(this.metersToScreenX(0), this.waterlineScreenY + 2).setScale(frameScale);
      const boulderPx = import_phaser.default.Math.Clamp(this.pxPerMeter * 4.4, 12, 26);
      this.projectileSprite.setScale(boulderPx / 245);
      for (let i = 0; i < this.rulerLabels.length; i++) {
        const m = (i + 1) * 50;
        const sx = this.metersToScreenX(m);
        this.rulerLabels[i].setPosition(sx, this.waterlineScreenY + 8);
        this.rulerLabels[i].setVisible(width >= 480 || m % 100 === 0);
      }
      this.layoutTargets();
    }
    metersToScreenX(meters) {
      return this.originScreenX + meters * this.pxPerMeter;
    }
    metersToScreenY(meters) {
      const verticalBoost = this.scale.width < 560 ? 1.35 : 1.08;
      return this.waterlineScreenY - meters * this.pxPerMeter * verticalBoost;
    }
    loadStage(index, upgrades) {
      this.stageIndex = import_phaser.default.Math.Clamp(index, 0, STAGES.length - 1);
      this.stage = STAGES[this.stageIndex];
      this.upgrades = { ...upgrades };
      this.shotsLeft = this.stage.shotsAllowed;
      this.windMs = this.stage.windBaseMs;
      this.shotCounter = 0;
      this.armPhase = "idle";
      this.armTimer = 0;
      this.armAngleRad = -2.35;
      this.projectileState = null;
      this.projectileSprite.setVisible(false);
      this.projectileTrail = [];
      this.lastShotTrail = [];
      for (const t of this.targets) {
        t.sprite.destroy();
        t.labelText.destroy();
        t.hpGfx.destroy();
      }
      this.targets = [];
      for (const cfg of this.stage.targets) {
        const key = cfg.kind === "barge" ? "target_barge" : cfg.kind === "watchtower" ? "target_watchtower" : "target_wall";
        const sprite = this.add.sprite(0, 0, key, 0).setOrigin(0.5, 0.94).setDepth(9);
        const labelText = this.add.text(0, 0, `${cfg.label} (${cfg.xMeters}m)`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#241c15",
          backgroundColor: "rgba(246, 235, 212, 0.85)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 1).setDepth(13);
        const hpGfx = this.add.graphics().setDepth(13);
        this.targets.push({
          config: cfg,
          hp: cfg.hp,
          destroyed: false,
          sprite,
          labelText,
          hpGfx,
          baseY: this.waterlineScreenY,
          bobPhase: Math.random() * Math.PI * 2
        });
      }
      this.layoutTargets();
      this.emitHudSync();
    }
    layoutTargets() {
      for (const t of this.targets) {
        const sx = this.metersToScreenX(t.config.xMeters);
        const baseY = t.config.isWater ? this.waterlineScreenY + 4 : this.waterlineScreenY - 1;
        t.baseY = baseY;
        let scale = 0.2;
        if (t.config.kind === "barge") {
          const targetW = import_phaser.default.Math.Clamp(t.config.widthMeters * this.pxPerMeter * 1.45, 58, 150);
          scale = targetW / 349;
        } else if (t.config.kind === "watchtower") {
          const targetH = import_phaser.default.Math.Clamp(t.config.heightMeters * this.pxPerMeter * 1.25, 56, 150);
          scale = targetH / 318;
        } else {
          const targetW = import_phaser.default.Math.Clamp(t.config.widthMeters * this.pxPerMeter * 1.55, 68, 170);
          scale = targetW / 302;
        }
        t.sprite.setPosition(sx, baseY).setScale(scale);
        const topOffset = t.config.kind === "barge" ? 180 * scale : t.config.kind === "watchtower" ? 320 * scale : 280 * scale;
        t.labelText.setPosition(sx, baseY - topOffset - 8);
        t.labelText.setVisible(!t.destroyed);
        this.drawTargetHp(t, sx, baseY - topOffset - 2);
      }
    }
    drawTargetHp(t, sx, y) {
      t.hpGfx.clear();
      if (t.destroyed || t.config.hp <= 1) return;
      const pipW = 14;
      const gap = 4;
      const totalW = t.config.hp * pipW + (t.config.hp - 1) * gap;
      const startX = sx - totalW / 2;
      for (let i = 0; i < t.config.hp; i++) {
        const filled = i < t.hp;
        t.hpGfx.fillStyle(filled ? 11876138 : 13285011, 1);
        t.hpGfx.lineStyle(1.5, 2366485, 1);
        t.hpGfx.fillRect(startX + i * (pipW + gap), y - 6, pipW, 6);
        t.hpGfx.strokeRect(startX + i * (pipW + gap), y - 6, pipW, 6);
      }
    }
    setParams(params) {
      this.params = { ...params };
    }
    setUpgrades(upgrades) {
      this.upgrades = { ...upgrades };
    }
    setPaused(paused) {
      this.isPaused = paused;
    }
    isFiring() {
      return this.armPhase !== "idle" || this.projectileState !== null;
    }
    getTargetsRemaining() {
      return this.targets.filter((t) => !t.destroyed).length;
    }
    getShotsLeft() {
      return this.shotsLeft;
    }
    getWindMs() {
      return this.windMs;
    }
    getStageConfig() {
      return this.stage;
    }
    getTrebuchetScreenPos() {
      return { x: this.originScreenX, y: this.waterlineScreenY };
    }
    fire() {
      if (this.isPaused || this.isFiring() || this.shotsLeft <= 0) return false;
      if (this.getTargetsRemaining() === 0) return false;
      if (isOverloaded(this.params, this.upgrades)) {
        this.armPhase = "snapped";
        this.armTimer = 0;
        this.audio.play("snap", { volume: 0.9 });
        this.cameras.main.shake(220, 8e-3);
        this.spawnParticles(this.metersToScreenX(0), this.metersToScreenY(10), 18, 8213293, 160);
        this.spawnFloatingText(
          this.metersToScreenX(18),
          this.metersToScreenY(18),
          "ARM OVERLOADED! Lower mass or upgrade arm",
          "#b52a2a"
        );
        this.eventsBus.emit("shot-outcome", {
          hitTarget: false,
          destroyedTarget: false,
          landingMeters: 0,
          nearestTargetDeltaMeters: 0,
          pointsAwarded: 0,
          overloaded: true
        });
        return true;
      }
      this.shotsLeft -= 1;
      this.shotCounter += 1;
      this.armPhase = "swing";
      this.armTimer = 0;
      this.projectileTrail = [];
      this.audio.play("drop", { volume: 0.85 });
      this.emitHudSync();
      return true;
    }
    stepSimulation(dt) {
      if (this.isPaused) return;
      this.simTime += dt;
      for (const t of this.targets) {
        if (t.config.isWater && !t.destroyed) {
          const bob = Math.sin(this.simTime * 2.1 + t.bobPhase) * 2.5;
          t.sprite.y = t.baseY + bob;
        }
      }
      const windSpeedNorm = this.windMs === 0 ? 0.015 : this.windMs * 0.022;
      for (const r of this.windRibbons) {
        r.x += windSpeedNorm * r.speedScale * dt;
        if (r.x > 1.15) r.x = -0.15;
        if (r.x < -0.15) r.x = 1.15;
      }
      const targetReleaseRad = -Math.PI * 0.5 + (45 - this.params.angleDeg) * Math.PI / 180 * 0.35;
      if (this.armPhase === "swing") {
        this.armTimer += dt;
        const dur = 0.28;
        const p = import_phaser.default.Math.Clamp(this.armTimer / dur, 0, 1);
        const eased = p * p * (3 - 2 * p);
        this.armAngleRad = import_phaser.default.Math.Linear(-2.35, targetReleaseRad, eased);
        if (p >= 1) {
          this.launchProjectile();
          this.armPhase = "release";
          this.armTimer = 0;
        }
      } else if (this.armPhase === "release") {
        this.armTimer += dt;
        const dur = 0.32;
        const p = import_phaser.default.Math.Clamp(this.armTimer / dur, 0, 1);
        this.armAngleRad = import_phaser.default.Math.Linear(targetReleaseRad, -0.55, p);
        if (p >= 1 && !this.projectileState) {
          this.armPhase = "recover";
          this.armTimer = 0;
        }
      } else if (this.armPhase === "recover") {
        this.armTimer += dt;
        const dur = 0.5;
        const p = import_phaser.default.Math.Clamp(this.armTimer / dur, 0, 1);
        this.armAngleRad = import_phaser.default.Math.Linear(-0.55, -2.35, p);
        if (p >= 1) {
          this.armPhase = "idle";
          this.armAngleRad = -2.35;
        }
      } else if (this.armPhase === "snapped") {
        this.armTimer += dt;
        this.armAngleRad = -2.35 + Math.sin(this.armTimer * 35) * 0.08 * Math.max(0, 1 - this.armTimer);
        if (this.armTimer >= 0.9) {
          this.armPhase = "idle";
          this.armAngleRad = -2.35;
        }
      }
      if (this.projectileState) {
        const subSteps = 4;
        const subDt = dt / subSteps;
        let impacted = false;
        for (let i = 0; i < subSteps; i++) {
          this.projectileState = stepProjectile(
            this.projectileState,
            subDt,
            this.windMs,
            this.stage.dragFactor
          );
          if (this.checkProjectileCollision(this.projectileState)) {
            impacted = true;
            break;
          }
        }
        if (!impacted && this.projectileState) {
          this.projectileTrail.push({ x: this.projectileState.x, y: this.projectileState.y });
          if (this.projectileTrail.length > 260) this.projectileTrail.shift();
          this.projectileSprite.setPosition(
            this.metersToScreenX(this.projectileState.x),
            this.metersToScreenY(this.projectileState.y)
          ).setRotation(this.projectileSprite.rotation + dt * 9);
        }
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }
    launchProjectile() {
      const { vx, vy } = computeInitialVelocity(this.params, this.upgrades);
      this.projectileState = {
        x: RELEASE_ORIGIN_X_M,
        y: RELEASE_ORIGIN_Y_M,
        vx,
        vy,
        t: 0
      };
      this.projectileSprite.setPosition(
        this.metersToScreenX(RELEASE_ORIGIN_X_M),
        this.metersToScreenY(RELEASE_ORIGIN_Y_M)
      ).setVisible(true);
      this.audio.play("whoosh", { volume: 0.85 });
    }
    checkProjectileCollision(p) {
      for (const t of this.targets) {
        if (t.destroyed) continue;
        const halfW = t.config.widthMeters * 0.56;
        const minX = t.config.xMeters - halfW;
        const maxX = t.config.xMeters + halfW;
        if (p.x >= minX && p.x <= maxX && p.y <= t.config.heightMeters && p.y >= -2) {
          this.resolveImpact(p, t);
          return true;
        }
      }
      if (p.y <= 0 || p.x > this.worldMaxX + 40) {
        this.resolveImpact(p, null);
        return true;
      }
      return false;
    }
    resolveImpact(p, hitTarget) {
      const sx = this.metersToScreenX(p.x);
      const sy = this.metersToScreenY(Math.max(0, p.y));
      this.lastShotTrail = [...this.projectileTrail];
      this.projectileState = null;
      this.projectileSprite.setVisible(false);
      if (this.armPhase === "release") {
        this.armPhase = "recover";
        this.armTimer = 0;
      }
      let pointsAwarded = 0;
      let destroyedTarget = false;
      if (hitTarget) {
        hitTarget.hp -= 1;
        const isStone = hitTarget.config.kind === "wall";
        this.audio.play(isStone ? "impact_stone" : "impact_wood", { volume: 0.92 });
        this.cameras.main.shake(200, 7e-3);
        this.spawnParticles(sx, sy, 22, isStone ? 9076077 : 8211495, 210);
        this.spawnParticles(sx, sy, 10, 11876138, 130);
        if (hitTarget.hp <= 0) {
          hitTarget.destroyed = true;
          destroyedTarget = true;
          hitTarget.sprite.setFrame(1);
          hitTarget.labelText.setVisible(false);
          hitTarget.hpGfx.clear();
          pointsAwarded = hitTarget.config.points;
          this.spawnFloatingText(sx, sy - 26, `DIRECT HIT! +${pointsAwarded} EP`, "#2e6b4f");
        } else {
          pointsAwarded = Math.round(hitTarget.config.points * 0.35);
          this.layoutTargets();
          this.spawnFloatingText(sx, sy - 26, `WALL CRACKED! +${pointsAwarded} EP`, "#9c6b30");
        }
      } else {
        const hitWater = p.x < 218;
        this.audio.play(hitWater ? "splash" : "impact_stone", { volume: 0.8 });
        this.spawnParticles(sx, this.waterlineScreenY, 20, hitWater ? 6061196 : 9074525, 190);
        const nearest2 = this.findNearestActiveTarget(p.x);
        if (nearest2) {
          const delta = Math.round(p.x - nearest2.config.xMeters);
          const dir = delta < 0 ? `${Math.abs(delta)}m SHORT` : `${delta}m LONG`;
          this.spawnFloatingText(sx, this.waterlineScreenY - 22, `${Math.round(p.x)}m \xB7 ${dir}`, "#594736");
        } else {
          this.spawnFloatingText(sx, this.waterlineScreenY - 22, `${Math.round(p.x)}m`, "#594736");
        }
      }
      if (this.stage.windShiftMs > 0 && this.getTargetsRemaining() > 0 && this.shotsLeft > 0) {
        const wave = Math.sin(this.shotCounter * 1.9 + this.stage.id);
        this.windMs = Math.round((this.stage.windBaseMs + wave * this.stage.windShiftMs) * 10) / 10;
      }
      const nearest = this.findNearestActiveTarget(p.x);
      const nearestDelta = nearest ? p.x - nearest.config.xMeters : 0;
      this.emitHudSync();
      this.eventsBus.emit("shot-outcome", {
        hitTarget: Boolean(hitTarget),
        destroyedTarget,
        targetLabel: hitTarget?.config.label,
        landingMeters: p.x,
        nearestTargetDeltaMeters: nearestDelta,
        pointsAwarded,
        overloaded: false
      });
    }
    findNearestActiveTarget(xMeters) {
      let best = null;
      let bestDist = Infinity;
      for (const t of this.targets) {
        if (t.destroyed) continue;
        const d = Math.abs(t.config.xMeters - xMeters);
        if (d < bestDist) {
          bestDist = d;
          best = t;
        }
      }
      return best;
    }
    spawnParticles(x, y, count, color, speed) {
      for (let i = 0; i < count; i++) {
        const ang = -Math.PI * (0.12 + Math.random() * 0.76);
        const spd = speed * (0.45 + Math.random() * 0.75);
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 2.5 + Math.random() * 4,
          color,
          alpha: 0.9,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.45,
          gravity: 390
        });
      }
    }
    spawnFloatingText(x, y, message, color) {
      const clampedX = import_phaser.default.Math.Clamp(x, 86, this.scale.width - 86);
      const clampedY = import_phaser.default.Math.Clamp(y, 82, this.scale.height - 130);
      const txt = this.add.text(clampedX, clampedY, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        backgroundColor: "rgba(246, 235, 212, 0.92)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(22);
      this.tweens.add({
        targets: txt,
        y: clampedY - 38,
        alpha: 0,
        duration: 1850,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    emitHudSync() {
      this.eventsBus.emit("hud-sync", {
        stageIndex: this.stageIndex,
        stage: this.stage,
        targetsRemaining: this.getTargetsRemaining(),
        targetsTotal: this.targets.length,
        shotsLeft: this.shotsLeft,
        windMs: this.windMs
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
      this.renderScene();
    }
    renderScene() {
      this.drawRiverAndRuler();
      this.drawWindRibbons();
      this.drawTrajectoryArc();
      this.drawTrebuchetMechanism();
      this.drawTrails();
      this.drawFog();
      this.drawParticles();
    }
    drawRiverAndRuler() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.riverGfx.clear();
      const leftBankEnd = this.metersToScreenX(24);
      const farBankStart = this.metersToScreenX(166);
      this.riverGfx.fillStyle(7045770, 0.22);
      this.riverGfx.fillRect(0, this.waterlineScreenY, w, h - this.waterlineScreenY);
      this.riverGfx.fillStyle(13285011, 0.88);
      this.riverGfx.beginPath();
      this.riverGfx.moveTo(0, this.waterlineScreenY - 4);
      this.riverGfx.lineTo(leftBankEnd, this.waterlineScreenY - 4);
      this.riverGfx.lineTo(leftBankEnd + 36, this.waterlineScreenY + 12);
      this.riverGfx.lineTo(leftBankEnd + 22, h);
      this.riverGfx.lineTo(0, h);
      this.riverGfx.closePath();
      this.riverGfx.fillPath();
      this.riverGfx.lineStyle(2, 4141090, 0.8);
      this.riverGfx.beginPath();
      this.riverGfx.moveTo(0, this.waterlineScreenY - 4);
      this.riverGfx.lineTo(leftBankEnd, this.waterlineScreenY - 4);
      this.riverGfx.lineTo(leftBankEnd + 36, this.waterlineScreenY + 12);
      this.riverGfx.strokePath();
      this.riverGfx.fillStyle(13285011, 0.82);
      this.riverGfx.beginPath();
      this.riverGfx.moveTo(w, this.waterlineScreenY - 3);
      this.riverGfx.lineTo(farBankStart, this.waterlineScreenY - 3);
      this.riverGfx.lineTo(farBankStart - 34, this.waterlineScreenY + 12);
      this.riverGfx.lineTo(farBankStart - 20, h);
      this.riverGfx.lineTo(w, h);
      this.riverGfx.closePath();
      this.riverGfx.fillPath();
      this.riverGfx.lineStyle(1.8, 4141090, 0.72);
      this.riverGfx.beginPath();
      this.riverGfx.moveTo(w, this.waterlineScreenY - 3);
      this.riverGfx.lineTo(farBankStart, this.waterlineScreenY - 3);
      this.riverGfx.lineTo(farBankStart - 34, this.waterlineScreenY + 12);
      this.riverGfx.strokePath();
      this.riverGfx.lineStyle(1.4, 3886420, 0.55);
      this.riverGfx.lineBetween(leftBankEnd + 16, this.waterlineScreenY + 3, farBankStart - 16, this.waterlineScreenY + 3);
      this.riverGfx.lineStyle(1, 3886420, 0.34);
      const channelSpan = Math.max(80, farBankStart - leftBankEnd - 44);
      for (let i = 0; i < 9; i++) {
        const rx = leftBankEnd + 22 + (i * 57 + this.simTime * (12 + this.windMs * 1.4)) % channelSpan;
        const ry = this.waterlineScreenY + 11 + i % 3 * 11;
        this.riverGfx.lineBetween(rx, ry, rx + 26, ry);
      }
      this.riverGfx.lineStyle(1.5, 4864296, 0.7);
      for (let m = 50; m <= 250; m += 50) {
        const sx = this.metersToScreenX(m);
        this.riverGfx.lineBetween(sx, this.waterlineScreenY - 4, sx, this.waterlineScreenY + 6);
      }
    }
    drawWindRibbons() {
      this.windGfx.clear();
      if (Math.abs(this.windMs) < 0.2) return;
      const w = this.scale.width;
      const h = this.waterlineScreenY;
      const dir = Math.sign(this.windMs);
      const strength = Math.min(1, Math.abs(this.windMs) / 8);
      for (const r of this.windRibbons) {
        const sx = r.x * w;
        const sy = r.y * h;
        const len = r.length * (0.7 + strength * 0.7);
        this.windGfx.lineStyle(1.5, 3427687, r.alpha * (0.5 + strength * 0.6));
        this.windGfx.beginPath();
        this.windGfx.moveTo(sx, sy);
        this.windGfx.lineTo(sx + dir * len * 0.5, sy + Math.sin(this.simTime * 3 + r.y * 12) * 3);
        this.windGfx.lineTo(sx + dir * len, sy);
        this.windGfx.strokePath();
        this.windGfx.lineBetween(sx + dir * len, sy, sx + dir * (len - 6), sy - 3);
        this.windGfx.lineBetween(sx + dir * len, sy, sx + dir * (len - 6), sy + 3);
      }
    }
    drawTrajectoryArc() {
      this.arcGfx.clear();
      if (this.armPhase === "snapped") return;
      const astrolabe = ASTROLABE_TIERS[Math.min(this.upgrades.astrolabeTier, ASTROLABE_TIERS.length - 1)];
      const overloaded = isOverloaded(this.params, this.upgrades);
      const shownWind = this.windMs * astrolabe.windSight;
      const pred = predictTrajectory(this.params, this.upgrades, shownWind, this.stage.dragFactor, 0.09);
      const fogPenalty = this.stage.fogDensity * (1 - astrolabe.arcClarity * 0.72);
      const maxVisibleFraction = import_phaser.default.Math.Clamp(astrolabe.arcClarity - fogPenalty * 0.45, 0.34, 1);
      const totalPts = pred.points.length;
      const visiblePts = Math.max(4, Math.floor(totalPts * maxVisibleFraction));
      const arcColor = overloaded ? 11872810 : 11876138;
      for (let i = 0; i < visiblePts - 1; i++) {
        const a = pred.points[i];
        const b = pred.points[i + 1];
        const frac = i / Math.max(1, visiblePts - 1);
        const alpha = (overloaded ? 0.45 : 0.85) * (1 - frac * (1 - maxVisibleFraction) * 0.85);
        if (i % 2 === 0) {
          this.arcGfx.lineStyle(2.2, arcColor, alpha);
          this.arcGfx.lineBetween(
            this.metersToScreenX(a.x),
            this.metersToScreenY(a.y),
            this.metersToScreenX(b.x),
            this.metersToScreenY(b.y)
          );
        }
      }
      const apexSx = this.metersToScreenX(pred.apexX);
      const apexSy = this.metersToScreenY(pred.apexY);
      if (apexSy > 48) {
        this.arcGfx.fillStyle(2366485, 0.65);
        this.arcGfx.fillCircle(apexSx, apexSy, 3);
      }
      if (maxVisibleFraction >= 0.78 && !overloaded) {
        const lx = this.metersToScreenX(pred.landingX);
        const ly = this.waterlineScreenY;
        this.arcGfx.lineStyle(1.8, 11876138, 0.75);
        this.arcGfx.strokeCircle(lx, ly, 7);
        this.arcGfx.lineBetween(lx - 11, ly, lx + 11, ly);
        this.arcGfx.lineBetween(lx, ly - 11, lx, ly + 11);
      }
    }
    drawTrebuchetMechanism() {
      this.trebuchetArmGfx.clear();
      const frameScale = this.trebuchetFrame.scaleX;
      const pivotX = this.trebuchetFrame.x;
      const pivotY = this.trebuchetFrame.y - (471 - 170) * frameScale;
      const longArmLen = 195 * frameScale;
      const shortArmLen = 72 * frameScale;
      const cos = Math.cos(this.armAngleRad);
      const sin = Math.sin(this.armAngleRad);
      const tipX = pivotX + cos * longArmLen;
      const tipY = pivotY + sin * longArmLen;
      const cwPivotX = pivotX - cos * shortArmLen;
      const cwPivotY = pivotY - sin * shortArmLen;
      const overloaded = isOverloaded(this.params, this.upgrades);
      const armTier = this.upgrades.armTier;
      const beamColors = [9200185, 7230523, 8016937, 5125923];
      const bandColors = [3877920, 4738386, 11896374, 11876138];
      const beamColor = overloaded ? 11872810 : beamColors[Math.min(armTier, beamColors.length - 1)];
      const beamWidth = Math.max(4, (10 + armTier * 2.5) * frameScale);
      this.trebuchetArmGfx.lineStyle(beamWidth + 2, 2366485, 1);
      this.trebuchetArmGfx.lineBetween(cwPivotX, cwPivotY, tipX, tipY);
      this.trebuchetArmGfx.lineStyle(beamWidth, beamColor, 1);
      this.trebuchetArmGfx.lineBetween(cwPivotX, cwPivotY, tipX, tipY);
      if (armTier >= 1) {
        this.trebuchetArmGfx.lineStyle(beamWidth + 3, bandColors[armTier], 1);
        for (const frac of [0.22, 0.55]) {
          const bx = import_phaser.default.Math.Linear(pivotX, tipX, frac);
          const by = import_phaser.default.Math.Linear(pivotY, tipY, frac);
          this.trebuchetArmGfx.lineBetween(bx - cos * 3, by - sin * 3, bx + cos * 3, by + sin * 3);
        }
      }
      const cwRatio = import_phaser.default.Math.Clamp((this.params.massKg - 150) / 2050, 0, 1);
      const cwW = Math.max(12, (24 + cwRatio * 24) * frameScale * 1.4);
      const cwH = Math.max(12, (22 + cwRatio * 22) * frameScale * 1.4);
      const hangerLen = Math.max(10, 26 * frameScale);
      const boxTopY = cwPivotY + hangerLen;
      this.trebuchetArmGfx.lineStyle(2, 2366485, 1);
      this.trebuchetArmGfx.lineBetween(cwPivotX, cwPivotY, cwPivotX, boxTopY);
      this.trebuchetArmGfx.fillStyle(overloaded ? 12863546 : 8215096, 1);
      this.trebuchetArmGfx.fillRect(cwPivotX - cwW / 2, boxTopY, cwW, cwH);
      this.trebuchetArmGfx.strokeRect(cwPivotX - cwW / 2, boxTopY, cwW, cwH);
      this.trebuchetArmGfx.lineStyle(1, 2366485, 0.7);
      this.trebuchetArmGfx.lineBetween(cwPivotX - cwW / 2, boxTopY, cwPivotX + cwW / 2, boxTopY + cwH);
      this.trebuchetArmGfx.lineBetween(cwPivotX + cwW / 2, boxTopY, cwPivotX - cwW / 2, boxTopY + cwH);
      const slingPx = import_phaser.default.Math.Clamp(this.params.slingM * 22 * frameScale, 16, 110);
      if (this.armPhase === "idle" || this.armPhase === "swing" || this.armPhase === "snapped") {
        const pouchX = this.armPhase === "idle" ? tipX - slingPx * 0.55 : tipX - cos * slingPx * 0.6;
        const pouchY = this.armPhase === "idle" ? Math.min(this.waterlineScreenY - 4, tipY + slingPx * 0.8) : tipY - sin * slingPx * 0.6;
        this.trebuchetArmGfx.lineStyle(2, 4864038, 0.95);
        this.trebuchetArmGfx.lineBetween(tipX, tipY, pouchX, pouchY);
        this.trebuchetArmGfx.fillStyle(8155748, 1);
        this.trebuchetArmGfx.lineStyle(1.5, 2366485, 1);
        this.trebuchetArmGfx.fillCircle(pouchX, pouchY, Math.max(4, 10 * frameScale));
        this.trebuchetArmGfx.strokeCircle(pouchX, pouchY, Math.max(4, 10 * frameScale));
      } else {
        this.trebuchetArmGfx.lineStyle(1.8, 4864038, 0.8);
        this.trebuchetArmGfx.lineBetween(tipX, tipY, tipX + slingPx * 0.65, tipY - slingPx * 0.25);
      }
      this.trebuchetArmGfx.fillStyle(10251056, 1);
      this.trebuchetArmGfx.lineStyle(2, 2366485, 1);
      this.trebuchetArmGfx.fillCircle(pivotX, pivotY, Math.max(4, 12 * frameScale));
      this.trebuchetArmGfx.strokeCircle(pivotX, pivotY, Math.max(4, 12 * frameScale));
    }
    drawTrails() {
      this.trailGfx.clear();
      if (this.lastShotTrail.length > 2) {
        this.trailGfx.lineStyle(1.5, 5850934, 0.34);
        this.trailGfx.beginPath();
        this.trailGfx.moveTo(
          this.metersToScreenX(this.lastShotTrail[0].x),
          this.metersToScreenY(this.lastShotTrail[0].y)
        );
        for (let i = 1; i < this.lastShotTrail.length; i += 2) {
          this.trailGfx.lineTo(
            this.metersToScreenX(this.lastShotTrail[i].x),
            this.metersToScreenY(this.lastShotTrail[i].y)
          );
        }
        this.trailGfx.strokePath();
      }
      if (this.projectileTrail.length > 2) {
        this.trailGfx.lineStyle(2.5, 2366485, 0.72);
        this.trailGfx.beginPath();
        this.trailGfx.moveTo(
          this.metersToScreenX(this.projectileTrail[0].x),
          this.metersToScreenY(this.projectileTrail[0].y)
        );
        for (let i = 1; i < this.projectileTrail.length; i++) {
          this.trailGfx.lineTo(
            this.metersToScreenX(this.projectileTrail[i].x),
            this.metersToScreenY(this.projectileTrail[i].y)
          );
        }
        this.trailGfx.strokePath();
      }
    }
    drawFog() {
      this.fogGfx.clear();
      if (this.stage.fogDensity <= 0.02) return;
      const w = this.scale.width;
      const h = this.waterlineScreenY;
      const d = this.stage.fogDensity;
      for (let i = 0; i < 4; i++) {
        const drift = Math.sin(this.simTime * (0.28 + i * 0.09) + i * 2.1) * 35;
        const bandX = w * (0.36 + i * 0.14) + drift;
        const bandY = h * (0.58 + i % 2 * 0.18);
        const bandW = w * 0.34;
        const bandH = 42 + i * 16;
        this.fogGfx.fillStyle(16050125, d * 0.32);
        this.fogGfx.fillEllipse(bandX, bandY, bandW, bandH);
      }
    }
    drawParticles() {
      this.fxGfx.clear();
      for (const p of this.particles) {
        const alpha = p.alpha * (1 - p.life / p.maxLife);
        this.fxGfx.fillStyle(p.color, alpha);
        this.fxGfx.fillCircle(p.x, p.y, p.size);
      }
    }
  };

  // src/storage.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    currentStageIndex: 0,
    unlockedStageIndex: 0,
    engineeringPoints: 0,
    totalScore: 0,
    upgrades: {
      armTier: 0,
      astrolabeTier: 0,
      slingTier: 0
    },
    seenWizards: [],
    tutorialCompleted: false
  };
  var SAVE_KEY = "xiangyang_lab_save_v1";
  var HIGH_SCORE_KEY = "xiangyang_lab_high_score";
  async function hydrateSave() {
    const raw = await loadState(SAVE_KEY, null);
    const highScoreRaw = await loadState(HIGH_SCORE_KEY, 0);
    const highScore = Number.isFinite(highScoreRaw) ? highScoreRaw : 0;
    if (!raw || typeof raw !== "object") {
      return { save: structuredClone(DEFAULT_SAVE), hasExistingProgress: false, highScore };
    }
    const maxStage = STAGES.length - 1;
    const clampInt = (v, min, max, fallback) => {
      const n = typeof v === "number" && Number.isFinite(v) ? Math.floor(v) : fallback;
      return Math.max(min, Math.min(max, n));
    };
    const u = raw.upgrades && typeof raw.upgrades === "object" ? raw.upgrades : {};
    const save = {
      schemaVersion: 1,
      currentStageIndex: clampInt(raw.currentStageIndex, 0, maxStage, 0),
      unlockedStageIndex: clampInt(raw.unlockedStageIndex, 0, maxStage, 0),
      engineeringPoints: clampInt(raw.engineeringPoints, 0, 999999, 0),
      totalScore: clampInt(raw.totalScore, 0, 999999, 0),
      upgrades: {
        armTier: clampInt(u.armTier, 0, 3, 0),
        astrolabeTier: clampInt(u.astrolabeTier, 0, 2, 0),
        slingTier: clampInt(u.slingTier, 0, 2, 0)
      },
      seenWizards: Array.isArray(raw.seenWizards) ? raw.seenWizards.filter((x) => typeof x === "string") : [],
      tutorialCompleted: Boolean(raw.tutorialCompleted)
    };
    const hasExistingProgress = save.unlockedStageIndex > 0 || save.engineeringPoints > 0 || save.totalScore > 0 || save.tutorialCompleted;
    return { save, hasExistingProgress, highScore };
  }
  async function persistSave(save, highScore) {
    await saveState(SAVE_KEY, save);
    await saveState(HIGH_SCORE_KEY, Math.max(highScore, save.totalScore));
  }
  async function resetRunSave() {
    await deleteState(SAVE_KEY);
  }
  function bindAutoSave(getSnapshot) {
    return registerAutoSave(
      () => {
        const snap = getSnapshot();
        return {
          [SAVE_KEY]: snap.save,
          [HIGH_SCORE_KEY]: Math.max(snap.highScore, snap.save.totalScore)
        };
      },
      { intervalMs: 12e3 }
    );
  }

  // src/ui.ts
  var UIController = class {
    cb;
    screen = "title";
    params = { massKg: 420, slingM: 3.6, angleDeg: 44 };
    upgrades = { armTier: 0, astrolabeTier: 0, slingTier: 0 };
    windMs = 0;
    dragFactor = 4e-4;
    tutorialStep = -1;
    // -1 = inactive
    activeWizardId = null;
    isTouch = false;
    // DOM refs
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    btnContinue = document.getElementById("btn-continue");
    topHud = document.getElementById("top-hud");
    workbench = document.getElementById("workbench");
    tutorialBanner = document.getElementById("tutorial-banner");
    tutStepLabel = document.getElementById("tut-step-label");
    tutStepText = document.getElementById("tut-step-text");
    btnTutSkip = document.getElementById("btn-tut-skip");
    hudStageVal = document.getElementById("hud-stage-val");
    hudTargetsVal = document.getElementById("hud-targets-val");
    hudWindVal = document.getElementById("hud-wind-val");
    hudShotsVal = document.getElementById("hud-shots-val");
    hudEpVal = document.getElementById("hud-ep-val");
    btnWorkshopHud = document.getElementById("btn-workshop-hud");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    sliderMass = document.getElementById("slider-mass");
    sliderSling = document.getElementById("slider-sling");
    sliderAngle = document.getElementById("slider-angle");
    valMass = document.getElementById("val-mass");
    valSling = document.getElementById("val-sling");
    valAngle = document.getElementById("val-angle");
    subArmLimit = document.getElementById("sub-arm-limit");
    subArmStatus = document.getElementById("sub-arm-status");
    subSpeed = document.getElementById("sub-speed");
    subRange = document.getElementById("sub-range");
    btnLaunch = document.getElementById("btn-launch");
    launchHint = document.getElementById("launch-hint");
    wizardModal = document.getElementById("wizard-modal");
    wizardTag = document.getElementById("wizard-tag");
    wizardTitle = document.getElementById("wizard-title");
    wizardBody = document.getElementById("wizard-body");
    wizardTip = document.getElementById("wizard-tip");
    btnWizardOk = document.getElementById("btn-wizard-ok");
    btnWizardGlossary = document.getElementById("btn-wizard-glossary");
    workshopModal = document.getElementById("workshop-modal");
    workshopTag = document.getElementById("workshop-tag");
    workshopTitle = document.getElementById("workshop-title");
    workshopEpVal = document.getElementById("workshop-ep-val");
    workshopDebrief = document.getElementById("workshop-debrief");
    upgradeGrid = document.getElementById("upgrade-grid");
    btnWorkshopRetry = document.getElementById("btn-workshop-retry");
    btnWorkshopNext = document.getElementById("btn-workshop-next");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    btnGlossaryClose = document.getElementById("btn-glossary-close");
    constructor(callbacks) {
      this.cb = callbacks;
      this.isTouch = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      this.launchHint.textContent = this.isTouch ? "Tap to release" : "Space / Click to fire";
      this.populateGlossary();
      this.bindEvents();
    }
    populateGlossary() {
      this.glossaryList.innerHTML = "";
      for (const item of GLOSSARY_TERMS) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.dataset.termId = item.id;
        div.innerHTML = `<h4>${item.term}</h4><p>${item.definition}</p>`;
        this.glossaryList.appendChild(div);
      }
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onStartNew();
      });
      this.btnContinue.addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onContinue();
      });
      this.sliderMass.addEventListener("input", () => {
        this.params.massKg = Number(this.sliderMass.value);
        this.onSliderEdited("mass");
      });
      this.sliderSling.addEventListener("input", () => {
        this.params.slingM = Number(this.sliderSling.value);
        this.onSliderEdited("sling");
      });
      this.sliderAngle.addEventListener("input", () => {
        this.params.angleDeg = Number(this.sliderAngle.value);
        this.onSliderEdited("angle");
      });
      document.querySelectorAll(".step-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.step;
          const delta = Number(btn.dataset.delta || 0);
          if (key === "mass") {
            this.params.massKg = Math.max(150, Math.min(2200, Math.round((this.params.massKg + delta) / 10) * 10));
            this.onSliderEdited("mass");
          } else if (key === "sling") {
            this.params.slingM = Math.max(2, Math.min(6, Math.round((this.params.slingM + delta) * 10) / 10));
            this.onSliderEdited("sling");
          } else if (key === "angle") {
            this.params.angleDeg = Math.max(22, Math.min(64, Math.round(this.params.angleDeg + delta)));
            this.onSliderEdited("angle");
          }
        });
      });
      document.querySelectorAll(".control-name[data-term]").forEach((el) => {
        el.addEventListener("click", () => {
          this.cb.onUiClick();
          this.openGlossary(el.dataset.term);
        });
      });
      this.btnLaunch.addEventListener("click", () => {
        if (this.tutorialStep === 3) {
          this.finishTutorial();
        }
        this.cb.onLaunch();
      });
      this.btnTutSkip.addEventListener("click", () => {
        this.cb.onUiClick();
        this.finishTutorial();
      });
      this.btnWorkshopHud.addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onOpenWorkshop();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.cb.onUiClick();
        this.openGlossary();
      });
      this.btnGlossaryClose.addEventListener("click", () => {
        this.cb.onUiClick();
        this.glossaryModal.classList.add("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.updateMuteLabel(muted);
      });
      this.btnWizardOk.addEventListener("click", () => {
        this.cb.onUiClick();
        const id = this.activeWizardId;
        this.activeWizardId = null;
        this.wizardModal.classList.add("hidden");
        if (id) this.cb.onWizardDismiss(id);
      });
      this.btnWizardGlossary.addEventListener("click", () => {
        this.cb.onUiClick();
        this.openGlossary();
      });
      this.btnWorkshopRetry.addEventListener("click", () => {
        this.cb.onUiClick();
        this.workshopModal.classList.add("hidden");
        this.cb.onRetryStage();
      });
      this.btnWorkshopNext.addEventListener("click", () => {
        this.cb.onUiClick();
        this.workshopModal.classList.add("hidden");
        if (this.btnWorkshopNext.dataset.mode === "close") {
          this.cb.onCloseWorkshop();
        } else {
          this.cb.onNextStage();
        }
      });
      window.addEventListener("keydown", (e) => {
        if (this.screen !== "playing") return;
        if (!this.wizardModal.classList.contains("hidden")) {
          if (e.code === "Enter" || e.code === "Space" || e.code === "Escape") {
            e.preventDefault();
            this.btnWizardOk.click();
          }
          return;
        }
        if (!this.glossaryModal.classList.contains("hidden")) {
          if (e.code === "Escape" || e.code === "KeyG") {
            e.preventDefault();
            this.glossaryModal.classList.add("hidden");
          }
          return;
        }
        if (e.code === "Space" || e.code === "Enter") {
          if (document.activeElement?.tagName !== "BUTTON") {
            e.preventDefault();
            this.btnLaunch.click();
          }
        } else if (e.code === "ArrowUp" || e.code === "KeyW") {
          e.preventDefault();
          this.params.angleDeg = Math.min(64, this.params.angleDeg + 1);
          this.onSliderEdited("angle");
        } else if (e.code === "ArrowDown" || e.code === "KeyS") {
          e.preventDefault();
          this.params.angleDeg = Math.max(22, this.params.angleDeg - 1);
          this.onSliderEdited("angle");
        } else if (e.code === "ArrowRight" || e.code === "KeyD") {
          e.preventDefault();
          this.params.massKg = Math.min(2200, this.params.massKg + 20);
          this.onSliderEdited("mass");
        } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
          e.preventDefault();
          this.params.massKg = Math.max(150, this.params.massKg - 20);
          this.onSliderEdited("mass");
        } else if (e.code === "KeyG") {
          e.preventDefault();
          this.openGlossary();
        } else if (e.code === "KeyM") {
          e.preventDefault();
          this.updateMuteLabel(this.cb.onToggleMute());
        }
      });
    }
    onSliderEdited(kind) {
      this.syncWorkbenchDisplays();
      this.cb.onParamsChange({ ...this.params });
      if (this.tutorialStep === 0 && kind === "mass") {
        this.setTutorialStep(1);
      } else if (this.tutorialStep === 1 && kind === "sling") {
        this.setTutorialStep(2);
      } else if (this.tutorialStep === 2 && kind === "angle") {
        this.setTutorialStep(3);
      }
    }
    setContinueAvailable(hasProgress, stageNumber) {
      if (hasProgress) {
        this.btnContinue.textContent = `Continue Stage ${stageNumber}`;
        this.btnContinue.classList.remove("hidden");
      } else {
        this.btnContinue.classList.add("hidden");
      }
    }
    setScreen(screen) {
      this.screen = screen;
      const isTitle = screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", isTitle);
      this.workbench.classList.toggle("hidden", screen !== "playing");
      if (screen !== "playing") {
        this.clearHighlights();
      }
    }
    updateMuteLabel(muted) {
      this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
    }
    setParamsFromExternal(params) {
      this.params = { ...params };
      this.syncWorkbenchDisplays();
    }
    setUpgrades(upgrades) {
      this.upgrades = { ...upgrades };
      this.syncWorkbenchDisplays();
    }
    setLaunchingDisabled(disabled) {
      this.btnLaunch.disabled = disabled;
      this.btnLaunch.textContent = disabled ? "In Flight\u2026" : "Launch";
    }
    updateHud(data) {
      this.windMs = data.windMs;
      this.dragFactor = data.stage.dragFactor;
      this.hudStageVal.textContent = `${data.stageIndex + 1}/${STAGES.length}`;
      this.hudTargetsVal.textContent = `${data.targetsTotal - data.targetsRemaining}/${data.targetsTotal}`;
      this.hudShotsVal.textContent = `${data.shotsLeft}`;
      this.hudEpVal.textContent = `${data.engineeringPoints}`;
      if (Math.abs(data.windMs) < 0.2) {
        this.hudWindVal.textContent = "Calm 0.0 m/s";
      } else if (data.windMs > 0) {
        this.hudWindVal.textContent = `Tail \u2192 +${data.windMs.toFixed(1)} m/s`;
      } else {
        this.hudWindVal.textContent = `Head \u2190 ${data.windMs.toFixed(1)} m/s`;
      }
      this.syncWorkbenchDisplays();
    }
    syncWorkbenchDisplays() {
      this.sliderMass.value = String(this.params.massKg);
      this.sliderSling.value = String(this.params.slingM);
      this.sliderAngle.value = String(this.params.angleDeg);
      this.valMass.textContent = `${this.params.massKg} kg`;
      this.valSling.textContent = `${this.params.slingM.toFixed(1)} m`;
      this.valAngle.textContent = `${this.params.angleDeg}\xB0`;
      const maxKg = getArmMaxKg(this.upgrades);
      const overloaded = isOverloaded(this.params, this.upgrades);
      const nearLimit = this.params.massKg > maxKg * 0.88 && !overloaded;
      this.subArmLimit.textContent = `Safe limit: ${maxKg.toLocaleString()} kg`;
      this.valMass.classList.toggle("danger", overloaded);
      this.valMass.classList.toggle("warn", nearLimit);
      if (overloaded) {
        this.subArmStatus.textContent = "OVERLOAD! Upgrade Arm";
        this.subArmStatus.style.color = "var(--danger)";
      } else if (nearLimit) {
        this.subArmStatus.textContent = "High Stress";
        this.subArmStatus.style.color = "var(--warn)";
      } else {
        this.subArmStatus.textContent = "Timber OK";
        this.subArmStatus.style.color = "var(--jade)";
      }
      const speed = computeLaunchSpeed(this.params, this.upgrades);
      const pred = predictTrajectory(this.params, this.upgrades, this.windMs, this.dragFactor, 0.12);
      this.subSpeed.textContent = `Launch: ${Math.round(speed)} m/s`;
      this.subRange.textContent = `Est: ~${Math.round(pred.landingX)} m`;
    }
    startTutorial() {
      this.setTutorialStep(0);
    }
    setTutorialStep(step) {
      this.tutorialStep = step;
      this.clearHighlights();
      if (step < 0 || step >= TUTORIAL_STEPS.length) {
        this.tutorialBanner.classList.add("hidden");
        return;
      }
      const info = TUTORIAL_STEPS[step];
      this.tutStepLabel.textContent = info.label;
      this.tutStepText.textContent = info.text;
      this.tutorialBanner.classList.remove("hidden");
      const targetEl = document.getElementById(info.highlightId);
      if (targetEl) targetEl.classList.add("highlight-pulse");
    }
    finishTutorial() {
      this.tutorialStep = -1;
      this.clearHighlights();
      this.tutorialBanner.classList.add("hidden");
      this.cb.onTutorialComplete();
    }
    clearHighlights() {
      document.querySelectorAll(".highlight-pulse").forEach((el) => el.classList.remove("highlight-pulse"));
    }
    showWizard(wizardId) {
      const card = WIZARD_CARDS[wizardId];
      if (!card) return;
      this.activeWizardId = wizardId;
      this.wizardTag.textContent = card.tag;
      this.wizardTitle.textContent = card.title;
      this.wizardBody.textContent = card.body;
      this.wizardTip.textContent = card.tip;
      this.wizardModal.classList.remove("hidden");
    }
    openGlossary(focusTermId) {
      this.glossaryModal.classList.remove("hidden");
      if (focusTermId) {
        const target = this.glossaryList.querySelector(`[data-term-id="${focusTermId}"]`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.style.borderColor = "var(--vermilion)";
          setTimeout(() => {
            target.style.borderColor = "";
          }, 1600);
        }
      }
    }
    openWorkshopModal(opts) {
      this.workshopEpVal.textContent = `${opts.save.engineeringPoints} EP`;
      this.btnWorkshopRetry.classList.remove("hidden");
      if (opts.mode === "stage_clear") {
        this.workshopTag.textContent = `STAGE ${opts.stage.id} COMPLETE`;
        this.workshopTitle.textContent = `${opts.stage.name} \u2014 Cleared!`;
        this.workshopDebrief.textContent = opts.stage.debrief;
        this.btnWorkshopNext.textContent = "Next Stage \u2192";
        this.btnWorkshopNext.dataset.mode = "next";
      } else if (opts.mode === "victory") {
        this.workshopTag.textContent = "CAMPAIGN COMPLETE \xB7 MASTER ENGINEER";
        this.workshopTitle.textContent = "Xiangyang Siege Deadlock Broken!";
        this.workshopDebrief.textContent = `${opts.stage.debrief} Total Score: ${opts.save.totalScore} EP.`;
        this.btnWorkshopNext.textContent = "Play Again (Stage 1)";
        this.btnWorkshopNext.dataset.mode = "next";
      } else if (opts.mode === "out_of_stones") {
        this.workshopTag.textContent = "OUT OF STONES \xB7 RECALIBRATE";
        this.workshopTitle.textContent = `${opts.stage.name} \u2014 Try Again`;
        this.workshopDebrief.textContent = "Your quarry cart ran dry for this volley! You kept all Engineering Points earned\u2014reinforce your trebuchet below and recalibrate your arc.";
        this.btnWorkshopNext.textContent = "Retry Stage";
        this.btnWorkshopNext.dataset.mode = "close";
        this.btnWorkshopRetry.classList.add("hidden");
      } else {
        this.workshopTag.textContent = "ENGINEERING WORKSHOP";
        this.workshopTitle.textContent = "Trebuchet Reinforcements & Tools";
        this.workshopDebrief.textContent = "Invest Engineering Points earned from accurate hits into stronger pivoting arms, finer sighting astrolabes, and high-tensile slings.";
        this.btnWorkshopNext.textContent = "Return to Riverbank";
        this.btnWorkshopNext.dataset.mode = "close";
        this.btnWorkshopRetry.classList.add("hidden");
      }
      this.renderUpgradeCards(opts.save);
      this.workshopModal.classList.remove("hidden");
    }
    renderUpgradeCards(save) {
      this.workshopEpVal.textContent = `${save.engineeringPoints} EP`;
      this.upgradeGrid.innerHTML = "";
      const specs = [
        { kind: "arm", title: "Pivoting Arm", tier: save.upgrades.armTier, tiers: ARM_TIERS },
        { kind: "astrolabe", title: "Sighting Astrolabe", tier: save.upgrades.astrolabeTier, tiers: ASTROLABE_TIERS },
        { kind: "sling", title: "Throwing Sling", tier: save.upgrades.slingTier, tiers: SLING_TIERS }
      ];
      for (const s of specs) {
        const cur = s.tiers[s.tier];
        const next = s.tiers[s.tier + 1];
        const card = document.createElement("div");
        card.className = "upgrade-card";
        const canAfford = next ? save.engineeringPoints >= next.cost : false;
        const btnHtml = next ? `<button class="hud-btn ${canAfford ? "primary" : ""}" data-buy="${s.kind}" ${canAfford ? "" : "disabled"}>
             Upgrade (${next.cost} EP)
           </button>` : `<button class="hud-btn" disabled>Max Tier Reached</button>`;
        card.innerHTML = `
        <div>
          <div class="upgrade-tier">${s.title} \xB7 Tier ${s.tier + 1}/${s.tiers.length}</div>
          <h3>${cur.name}</h3>
          <p class="upgrade-desc">${next ? next.summary : cur.summary}</p>
        </div>
        <div>
          <div class="upgrade-effect">${next ? `Next: ${next.valueLabel}` : cur.valueLabel}</div>
          <div style="margin-top: 8px; display: flex;">${btnHtml}</div>
        </div>
      `;
        const buyBtn = card.querySelector("[data-buy]");
        if (buyBtn) {
          buyBtn.style.width = "100%";
          buyBtn.addEventListener("click", () => {
            this.cb.onBuyUpgrade(s.kind);
          });
        }
        this.upgradeGrid.appendChild(card);
      }
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const eventsBus = new eventemitter3_default();
    const audio = new GameAudio();
    void audio.init();
    const hydrated = await hydrateSave();
    let save = hydrated.save;
    let highScore = hydrated.highScore;
    let screen = "title";
    let params = { massKg: 420, slingM: 3.6, angleDeg: 44 };
    let scene = null;
    let stageClearTimeout = null;
    const ui = new UIController({
      onStartNew: () => {
        audio.unlockAndStartBgm();
        save = structuredClone(DEFAULT_SAVE);
        void resetRunSave();
        enterStage(0);
      },
      onContinue: () => {
        audio.unlockAndStartBgm();
        enterStage(save.currentStageIndex);
      },
      onParamsChange: (next) => {
        params = { ...next };
        scene?.setParams(params);
        audio.play("ratchet", { volume: 0.25, jitter: 0.08, minGapMs: 65 });
      },
      onLaunch: () => {
        audio.unlockAndStartBgm();
        if (!scene) return;
        if (scene.fire()) {
          ui.setLaunchingDisabled(true);
        }
      },
      onBuyUpgrade: (kind) => {
        let cost = 0;
        if (kind === "arm" && save.upgrades.armTier < ARM_TIERS.length - 1) {
          cost = ARM_TIERS[save.upgrades.armTier + 1].cost;
          if (save.engineeringPoints < cost) return;
          save.engineeringPoints -= cost;
          save.upgrades.armTier += 1;
        } else if (kind === "astrolabe" && save.upgrades.astrolabeTier < ASTROLABE_TIERS.length - 1) {
          cost = ASTROLABE_TIERS[save.upgrades.astrolabeTier + 1].cost;
          if (save.engineeringPoints < cost) return;
          save.engineeringPoints -= cost;
          save.upgrades.astrolabeTier += 1;
        } else if (kind === "sling" && save.upgrades.slingTier < SLING_TIERS.length - 1) {
          cost = SLING_TIERS[save.upgrades.slingTier + 1].cost;
          if (save.engineeringPoints < cost) return;
          save.engineeringPoints -= cost;
          save.upgrades.slingTier += 1;
        } else {
          return;
        }
        audio.play("chime", { volume: 0.75 });
        scene?.setUpgrades(save.upgrades);
        ui.setUpgrades(save.upgrades);
        ui.renderUpgradeCards(save);
        syncHudFromScene();
        void persistSave(save, highScore);
      },
      onNextStage: () => {
        const nextIdx = save.currentStageIndex + 1;
        if (nextIdx >= STAGES.length) {
          save.currentStageIndex = 0;
          enterStage(0);
        } else {
          enterStage(nextIdx);
        }
      },
      onRetryStage: () => {
        enterStage(save.currentStageIndex);
      },
      onOpenWorkshop: () => {
        if (!scene || scene.isFiring()) return;
        screen = "workshop";
        ui.setScreen("workshop");
        scene.setPaused(true);
        ui.openWorkshopModal({
          mode: "browse",
          stage: scene.getStageConfig(),
          save
        });
      },
      onCloseWorkshop: () => {
        if (!scene) return;
        if (scene.getShotsLeft() <= 0 && scene.getTargetsRemaining() > 0) {
          enterStage(save.currentStageIndex);
          return;
        }
        screen = "playing";
        ui.setScreen("playing");
        scene.setPaused(false);
      },
      onToggleMute: () => audio.toggleMute(),
      onWizardDismiss: (wizardId) => {
        if (!save.seenWizards.includes(wizardId)) {
          save.seenWizards.push(wizardId);
          void persistSave(save, highScore);
        }
        scene?.setPaused(false);
      },
      onTutorialComplete: () => {
        save.tutorialCompleted = true;
        void persistSave(save, highScore);
      },
      onUiClick: () => {
        audio.unlockAndStartBgm();
        audio.play("click", { volume: 0.6 });
      }
    });
    ui.updateMuteLabel(audio.isMuted());
    ui.setContinueAvailable(hydrated.hasExistingProgress, save.currentStageIndex + 1);
    ui.setScreen("title");
    const unsubAutoSave = bindAutoSave(() => ({ save, highScore }));
    function syncHudFromScene() {
      if (!scene) return;
      const cfg = scene.getStageConfig();
      ui.updateHud({
        stageIndex: save.currentStageIndex,
        stage: cfg,
        targetsRemaining: scene.getTargetsRemaining(),
        targetsTotal: cfg.targets.length,
        shotsLeft: scene.getShotsLeft(),
        windMs: scene.getWindMs(),
        engineeringPoints: save.engineeringPoints
      });
    }
    function enterStage(stageIndex) {
      if (stageClearTimeout !== null) {
        window.clearTimeout(stageClearTimeout);
        stageClearTimeout = null;
      }
      save.currentStageIndex = Math.max(0, Math.min(STAGES.length - 1, stageIndex));
      save.unlockedStageIndex = Math.max(save.unlockedStageIndex, save.currentStageIndex);
      screen = "playing";
      ui.setScreen("playing");
      ui.setUpgrades(save.upgrades);
      ui.setLaunchingDisabled(false);
      if (scene) {
        scene.setPaused(false);
        scene.loadStage(save.currentStageIndex, save.upgrades);
        scene.setParams(params);
      }
      ui.setParamsFromExternal(params);
      syncHudFromScene();
      const cfg = STAGES[save.currentStageIndex];
      if (save.currentStageIndex === 0 && !save.tutorialCompleted) {
        ui.startTutorial();
      } else if (cfg.conceptWizardId && !save.seenWizards.includes(cfg.conceptWizardId)) {
        scene?.setPaused(true);
        ui.showWizard(cfg.conceptWizardId);
      }
      void persistSave(save, highScore);
    }
    eventsBus.on("scene-ready", () => {
      scene = game.scene.getScene("TrebuchetScene");
      scene.setParams(params);
      scene.setUpgrades(save.upgrades);
      scene.setPaused(screen !== "playing");
      syncHudFromScene();
    });
    eventsBus.on("params-changed-from-world", (next) => {
      params = { ...next };
      ui.setParamsFromExternal(params);
    });
    eventsBus.on(
      "hud-sync",
      (payload) => {
        ui.updateHud({ ...payload, engineeringPoints: save.engineeringPoints });
      }
    );
    eventsBus.on("shot-outcome", (outcome) => {
      ui.setLaunchingDisabled(false);
      if (outcome.pointsAwarded > 0) {
        save.engineeringPoints += outcome.pointsAwarded;
        save.totalScore += outcome.pointsAwarded;
        highScore = Math.max(highScore, save.totalScore);
        syncHudFromScene();
      }
      if (!scene) return;
      const remaining = scene.getTargetsRemaining();
      const shotsLeft = scene.getShotsLeft();
      if (remaining === 0) {
        const bonus = shotsLeft * 25;
        if (bonus > 0) {
          save.engineeringPoints += bonus;
          save.totalScore += bonus;
          highScore = Math.max(highScore, save.totalScore);
        }
        audio.play("chime", { volume: 0.85 });
        const isFinalStage = save.currentStageIndex >= STAGES.length - 1;
        void persistSave(save, highScore);
        stageClearTimeout = window.setTimeout(() => {
          if (!scene) return;
          screen = isFinalStage ? "victory" : "workshop";
          ui.setScreen(screen);
          scene.setPaused(true);
          ui.openWorkshopModal({
            mode: isFinalStage ? "victory" : "stage_clear",
            stage: scene.getStageConfig(),
            save,
            lastOutcome: outcome
          });
        }, 950);
      } else if (shotsLeft <= 0 && !outcome.overloaded) {
        void persistSave(save, highScore);
        stageClearTimeout = window.setTimeout(() => {
          if (!scene) return;
          screen = "gameover";
          ui.setScreen("gameover");
          scene.setPaused(true);
          ui.openWorkshopModal({
            mode: "out_of_stones",
            stage: scene.getStageConfig(),
            save,
            lastOutcome: outcome
          });
        }, 950);
      }
    });
    let prevFireButton = false;
    window.setInterval(() => {
      if (screen !== "playing" || !scene || scene.isFiring()) return;
      const pads = navigator.getGamepads?.() ?? [];
      const pad = pads[0];
      if (!pad) return;
      const axX = pad.axes[0] ?? 0;
      const axY = pad.axes[1] ?? 0;
      let changed = false;
      if (Math.abs(axX) > 0.25) {
        params.massKg = Math.max(150, Math.min(2200, Math.round((params.massKg + axX * 15) / 10) * 10));
        changed = true;
      }
      if (Math.abs(axY) > 0.25) {
        params.angleDeg = Math.max(22, Math.min(64, Math.round(params.angleDeg - axY * 1.2)));
        changed = true;
      }
      if (changed) {
        scene.setParams(params);
        ui.setParamsFromExternal(params);
      }
      const firePressed = Boolean(pad.buttons[0]?.pressed);
      if (firePressed && !prevFireButton) {
        if (scene.fire()) ui.setLaunchingDisabled(true);
      }
      prevFireButton = firePressed;
    }, 60);
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#f4e7cd",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [TrebuchetScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.scene.start("TrebuchetScene", { eventsBus, audio });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        const pos = scene ? scene.getTrebuchetScreenPos() : { x: 120, y: 500 };
        return {
          screen: screen === "workshop" || screen === "victory" ? "gameover" : screen,
          score: save.totalScore,
          lives: scene ? scene.getShotsLeft() : 5,
          stage: save.currentStageIndex + 1,
          engineeringPoints: save.engineeringPoints,
          targetsRemaining: scene ? scene.getTargetsRemaining() : 1,
          windMs: scene ? scene.getWindMs() : 0,
          params: { ...params },
          upgrades: { ...save.upgrades },
          isFiring: scene ? scene.isFiring() : false,
          player: pos
        };
      },
      sim(seconds) {
        if (!scene) return;
        const steps = Math.max(1, Math.ceil(seconds / (1 / 60)));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      },
      pause() {
        scene?.setPaused(true);
      },
      resume() {
        scene?.setPaused(false);
      },
      setParams(partial) {
        params = { ...params, ...partial };
        scene?.setParams(params);
        ui.setParamsFromExternal(params);
      },
      fire() {
        if (scene?.fire()) ui.setLaunchingDisabled(true);
      },
      startStage(idx) {
        enterStage(idx);
      }
    };
    window.addEventListener("beforeunload", () => {
      unsubAutoSave();
      audio.dispose();
    });
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVJITm52VC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9UcmVidWNoZXRTY2VuZS50cyIsICIuLi9zcmMvcGh5c2ljcy50cyIsICIuLi9zcmMvc3RvcmFnZS50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBBUk1fVElFUlMsIEFTVFJPTEFCRV9USUVSUywgU0xJTkdfVElFUlMsIFNUQUdFUyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFRyZWJ1Y2hldFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVHJlYnVjaGV0U2NlbmUnO1xuaW1wb3J0IHsgREVGQVVMVF9TQVZFLCBiaW5kQXV0b1NhdmUsIGh5ZHJhdGVTYXZlLCBwZXJzaXN0U2F2ZSwgcmVzZXRSdW5TYXZlIH0gZnJvbSAnLi9zdG9yYWdlJztcbmltcG9ydCB7IEdhbWVTY3JlZW4sIFNhdmVEYXRhLCBTaG90T3V0Y29tZSwgU3RhZ2VDb25maWcsIFRyZWJ1Y2hldFBhcmFtcyB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBTcGVjdHJhbCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIENhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3QgZXZlbnRzQnVzID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgY29uc3QgaHlkcmF0ZWQgPSBhd2FpdCBoeWRyYXRlU2F2ZSgpO1xuICBsZXQgc2F2ZTogU2F2ZURhdGEgPSBoeWRyYXRlZC5zYXZlO1xuICBsZXQgaGlnaFNjb3JlID0gaHlkcmF0ZWQuaGlnaFNjb3JlO1xuICBsZXQgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgbGV0IHBhcmFtczogVHJlYnVjaGV0UGFyYW1zID0geyBtYXNzS2c6IDQyMCwgc2xpbmdNOiAzLjYsIGFuZ2xlRGVnOiA0NCB9O1xuICBsZXQgc2NlbmU6IFRyZWJ1Y2hldFNjZW5lIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzdGFnZUNsZWFyVGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0TmV3OiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2F2ZSA9IHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xuICAgICAgdm9pZCByZXNldFJ1blNhdmUoKTtcbiAgICAgIGVudGVyU3RhZ2UoMCk7XG4gICAgfSxcbiAgICBvbkNvbnRpbnVlOiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgZW50ZXJTdGFnZShzYXZlLmN1cnJlbnRTdGFnZUluZGV4KTtcbiAgICB9LFxuICAgIG9uUGFyYW1zQ2hhbmdlOiAobmV4dCkgPT4ge1xuICAgICAgcGFyYW1zID0geyAuLi5uZXh0IH07XG4gICAgICBzY2VuZT8uc2V0UGFyYW1zKHBhcmFtcyk7XG4gICAgICBhdWRpby5wbGF5KCdyYXRjaGV0JywgeyB2b2x1bWU6IDAuMjUsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDY1IH0pO1xuICAgIH0sXG4gICAgb25MYXVuY2g6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAoIXNjZW5lKSByZXR1cm47XG4gICAgICBpZiAoc2NlbmUuZmlyZSgpKSB7XG4gICAgICAgIHVpLnNldExhdW5jaGluZ0Rpc2FibGVkKHRydWUpO1xuICAgICAgfVxuICAgIH0sXG4gICAgb25CdXlVcGdyYWRlOiAoa2luZCkgPT4ge1xuICAgICAgbGV0IGNvc3QgPSAwO1xuICAgICAgaWYgKGtpbmQgPT09ICdhcm0nICYmIHNhdmUudXBncmFkZXMuYXJtVGllciA8IEFSTV9USUVSUy5sZW5ndGggLSAxKSB7XG4gICAgICAgIGNvc3QgPSBBUk1fVElFUlNbc2F2ZS51cGdyYWRlcy5hcm1UaWVyICsgMV0uY29zdDtcbiAgICAgICAgaWYgKHNhdmUuZW5naW5lZXJpbmdQb2ludHMgPCBjb3N0KSByZXR1cm47XG4gICAgICAgIHNhdmUuZW5naW5lZXJpbmdQb2ludHMgLT0gY29zdDtcbiAgICAgICAgc2F2ZS51cGdyYWRlcy5hcm1UaWVyICs9IDE7XG4gICAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdhc3Ryb2xhYmUnICYmIHNhdmUudXBncmFkZXMuYXN0cm9sYWJlVGllciA8IEFTVFJPTEFCRV9USUVSUy5sZW5ndGggLSAxKSB7XG4gICAgICAgIGNvc3QgPSBBU1RST0xBQkVfVElFUlNbc2F2ZS51cGdyYWRlcy5hc3Ryb2xhYmVUaWVyICsgMV0uY29zdDtcbiAgICAgICAgaWYgKHNhdmUuZW5naW5lZXJpbmdQb2ludHMgPCBjb3N0KSByZXR1cm47XG4gICAgICAgIHNhdmUuZW5naW5lZXJpbmdQb2ludHMgLT0gY29zdDtcbiAgICAgICAgc2F2ZS51cGdyYWRlcy5hc3Ryb2xhYmVUaWVyICs9IDE7XG4gICAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdzbGluZycgJiYgc2F2ZS51cGdyYWRlcy5zbGluZ1RpZXIgPCBTTElOR19USUVSUy5sZW5ndGggLSAxKSB7XG4gICAgICAgIGNvc3QgPSBTTElOR19USUVSU1tzYXZlLnVwZ3JhZGVzLnNsaW5nVGllciArIDFdLmNvc3Q7XG4gICAgICAgIGlmIChzYXZlLmVuZ2luZWVyaW5nUG9pbnRzIDwgY29zdCkgcmV0dXJuO1xuICAgICAgICBzYXZlLmVuZ2luZWVyaW5nUG9pbnRzIC09IGNvc3Q7XG4gICAgICAgIHNhdmUudXBncmFkZXMuc2xpbmdUaWVyICs9IDE7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBhdWRpby5wbGF5KCdjaGltZScsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICAgICAgc2NlbmU/LnNldFVwZ3JhZGVzKHNhdmUudXBncmFkZXMpO1xuICAgICAgdWkuc2V0VXBncmFkZXMoc2F2ZS51cGdyYWRlcyk7XG4gICAgICB1aS5yZW5kZXJVcGdyYWRlQ2FyZHMoc2F2ZSk7XG4gICAgICBzeW5jSHVkRnJvbVNjZW5lKCk7XG4gICAgICB2b2lkIHBlcnNpc3RTYXZlKHNhdmUsIGhpZ2hTY29yZSk7XG4gICAgfSxcbiAgICBvbk5leHRTdGFnZTogKCkgPT4ge1xuICAgICAgY29uc3QgbmV4dElkeCA9IHNhdmUuY3VycmVudFN0YWdlSW5kZXggKyAxO1xuICAgICAgaWYgKG5leHRJZHggPj0gU1RBR0VTLmxlbmd0aCkge1xuICAgICAgICBzYXZlLmN1cnJlbnRTdGFnZUluZGV4ID0gMDtcbiAgICAgICAgZW50ZXJTdGFnZSgwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGVudGVyU3RhZ2UobmV4dElkeCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBvblJldHJ5U3RhZ2U6ICgpID0+IHtcbiAgICAgIGVudGVyU3RhZ2Uoc2F2ZS5jdXJyZW50U3RhZ2VJbmRleCk7XG4gICAgfSxcbiAgICBvbk9wZW5Xb3Jrc2hvcDogKCkgPT4ge1xuICAgICAgaWYgKCFzY2VuZSB8fCBzY2VuZS5pc0ZpcmluZygpKSByZXR1cm47XG4gICAgICBzY3JlZW4gPSAnd29ya3Nob3AnO1xuICAgICAgdWkuc2V0U2NyZWVuKCd3b3Jrc2hvcCcpO1xuICAgICAgc2NlbmUuc2V0UGF1c2VkKHRydWUpO1xuICAgICAgdWkub3BlbldvcmtzaG9wTW9kYWwoe1xuICAgICAgICBtb2RlOiAnYnJvd3NlJyxcbiAgICAgICAgc3RhZ2U6IHNjZW5lLmdldFN0YWdlQ29uZmlnKCksXG4gICAgICAgIHNhdmUsXG4gICAgICB9KTtcbiAgICB9LFxuICAgIG9uQ2xvc2VXb3Jrc2hvcDogKCkgPT4ge1xuICAgICAgaWYgKCFzY2VuZSkgcmV0dXJuO1xuICAgICAgaWYgKHNjZW5lLmdldFNob3RzTGVmdCgpIDw9IDAgJiYgc2NlbmUuZ2V0VGFyZ2V0c1JlbWFpbmluZygpID4gMCkge1xuICAgICAgICBlbnRlclN0YWdlKHNhdmUuY3VycmVudFN0YWdlSW5kZXgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB1aS5zZXRTY3JlZW4oJ3BsYXlpbmcnKTtcbiAgICAgIHNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IGF1ZGlvLnRvZ2dsZU11dGUoKSxcbiAgICBvbldpemFyZERpc21pc3M6ICh3aXphcmRJZCkgPT4ge1xuICAgICAgaWYgKCFzYXZlLnNlZW5XaXphcmRzLmluY2x1ZGVzKHdpemFyZElkKSkge1xuICAgICAgICBzYXZlLnNlZW5XaXphcmRzLnB1c2god2l6YXJkSWQpO1xuICAgICAgICB2b2lkIHBlcnNpc3RTYXZlKHNhdmUsIGhpZ2hTY29yZSk7XG4gICAgICB9XG4gICAgICBzY2VuZT8uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIG9uVHV0b3JpYWxDb21wbGV0ZTogKCkgPT4ge1xuICAgICAgc2F2ZS50dXRvcmlhbENvbXBsZXRlZCA9IHRydWU7XG4gICAgICB2b2lkIHBlcnNpc3RTYXZlKHNhdmUsIGhpZ2hTY29yZSk7XG4gICAgfSxcbiAgICBvblVpQ2xpY2s6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBhdWRpby5wbGF5KCdjbGljaycsIHsgdm9sdW1lOiAwLjYgfSk7XG4gICAgfSxcbiAgfSk7XG5cbiAgdWkudXBkYXRlTXV0ZUxhYmVsKGF1ZGlvLmlzTXV0ZWQoKSk7XG4gIHVpLnNldENvbnRpbnVlQXZhaWxhYmxlKGh5ZHJhdGVkLmhhc0V4aXN0aW5nUHJvZ3Jlc3MsIHNhdmUuY3VycmVudFN0YWdlSW5kZXggKyAxKTtcbiAgdWkuc2V0U2NyZWVuKCd0aXRsZScpO1xuXG4gIGNvbnN0IHVuc3ViQXV0b1NhdmUgPSBiaW5kQXV0b1NhdmUoKCkgPT4gKHsgc2F2ZSwgaGlnaFNjb3JlIH0pKTtcblxuICBmdW5jdGlvbiBzeW5jSHVkRnJvbVNjZW5lKCk6IHZvaWQge1xuICAgIGlmICghc2NlbmUpIHJldHVybjtcbiAgICBjb25zdCBjZmcgPSBzY2VuZS5nZXRTdGFnZUNvbmZpZygpO1xuICAgIHVpLnVwZGF0ZUh1ZCh7XG4gICAgICBzdGFnZUluZGV4OiBzYXZlLmN1cnJlbnRTdGFnZUluZGV4LFxuICAgICAgc3RhZ2U6IGNmZyxcbiAgICAgIHRhcmdldHNSZW1haW5pbmc6IHNjZW5lLmdldFRhcmdldHNSZW1haW5pbmcoKSxcbiAgICAgIHRhcmdldHNUb3RhbDogY2ZnLnRhcmdldHMubGVuZ3RoLFxuICAgICAgc2hvdHNMZWZ0OiBzY2VuZS5nZXRTaG90c0xlZnQoKSxcbiAgICAgIHdpbmRNczogc2NlbmUuZ2V0V2luZE1zKCksXG4gICAgICBlbmdpbmVlcmluZ1BvaW50czogc2F2ZS5lbmdpbmVlcmluZ1BvaW50cyxcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVudGVyU3RhZ2Uoc3RhZ2VJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHN0YWdlQ2xlYXJUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHN0YWdlQ2xlYXJUaW1lb3V0KTtcbiAgICAgIHN0YWdlQ2xlYXJUaW1lb3V0ID0gbnVsbDtcbiAgICB9XG4gICAgc2F2ZS5jdXJyZW50U3RhZ2VJbmRleCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFNUQUdFUy5sZW5ndGggLSAxLCBzdGFnZUluZGV4KSk7XG4gICAgc2F2ZS51bmxvY2tlZFN0YWdlSW5kZXggPSBNYXRoLm1heChzYXZlLnVubG9ja2VkU3RhZ2VJbmRleCwgc2F2ZS5jdXJyZW50U3RhZ2VJbmRleCk7XG4gICAgc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHVpLnNldFNjcmVlbigncGxheWluZycpO1xuICAgIHVpLnNldFVwZ3JhZGVzKHNhdmUudXBncmFkZXMpO1xuICAgIHVpLnNldExhdW5jaGluZ0Rpc2FibGVkKGZhbHNlKTtcblxuICAgIGlmIChzY2VuZSkge1xuICAgICAgc2NlbmUuc2V0UGF1c2VkKGZhbHNlKTtcbiAgICAgIHNjZW5lLmxvYWRTdGFnZShzYXZlLmN1cnJlbnRTdGFnZUluZGV4LCBzYXZlLnVwZ3JhZGVzKTtcbiAgICAgIHNjZW5lLnNldFBhcmFtcyhwYXJhbXMpO1xuICAgIH1cbiAgICB1aS5zZXRQYXJhbXNGcm9tRXh0ZXJuYWwocGFyYW1zKTtcbiAgICBzeW5jSHVkRnJvbVNjZW5lKCk7XG5cbiAgICBjb25zdCBjZmcgPSBTVEFHRVNbc2F2ZS5jdXJyZW50U3RhZ2VJbmRleF07XG4gICAgaWYgKHNhdmUuY3VycmVudFN0YWdlSW5kZXggPT09IDAgJiYgIXNhdmUudHV0b3JpYWxDb21wbGV0ZWQpIHtcbiAgICAgIHVpLnN0YXJ0VHV0b3JpYWwoKTtcbiAgICB9IGVsc2UgaWYgKGNmZy5jb25jZXB0V2l6YXJkSWQgJiYgIXNhdmUuc2VlbldpemFyZHMuaW5jbHVkZXMoY2ZnLmNvbmNlcHRXaXphcmRJZCkpIHtcbiAgICAgIHNjZW5lPy5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB1aS5zaG93V2l6YXJkKGNmZy5jb25jZXB0V2l6YXJkSWQpO1xuICAgIH1cblxuICAgIHZvaWQgcGVyc2lzdFNhdmUoc2F2ZSwgaGlnaFNjb3JlKTtcbiAgfVxuXG4gIGV2ZW50c0J1cy5vbignc2NlbmUtcmVhZHknLCAoKSA9PiB7XG4gICAgc2NlbmUgPSBnYW1lLnNjZW5lLmdldFNjZW5lKCdUcmVidWNoZXRTY2VuZScpIGFzIFRyZWJ1Y2hldFNjZW5lO1xuICAgIHNjZW5lLnNldFBhcmFtcyhwYXJhbXMpO1xuICAgIHNjZW5lLnNldFVwZ3JhZGVzKHNhdmUudXBncmFkZXMpO1xuICAgIHNjZW5lLnNldFBhdXNlZChzY3JlZW4gIT09ICdwbGF5aW5nJyk7XG4gICAgc3luY0h1ZEZyb21TY2VuZSgpO1xuICB9KTtcblxuICBldmVudHNCdXMub24oJ3BhcmFtcy1jaGFuZ2VkLWZyb20td29ybGQnLCAobmV4dDogVHJlYnVjaGV0UGFyYW1zKSA9PiB7XG4gICAgcGFyYW1zID0geyAuLi5uZXh0IH07XG4gICAgdWkuc2V0UGFyYW1zRnJvbUV4dGVybmFsKHBhcmFtcyk7XG4gIH0pO1xuXG4gIGV2ZW50c0J1cy5vbihcbiAgICAnaHVkLXN5bmMnLFxuICAgIChwYXlsb2FkOiB7XG4gICAgICBzdGFnZUluZGV4OiBudW1iZXI7XG4gICAgICBzdGFnZTogU3RhZ2VDb25maWc7XG4gICAgICB0YXJnZXRzUmVtYWluaW5nOiBudW1iZXI7XG4gICAgICB0YXJnZXRzVG90YWw6IG51bWJlcjtcbiAgICAgIHNob3RzTGVmdDogbnVtYmVyO1xuICAgICAgd2luZE1zOiBudW1iZXI7XG4gICAgfSkgPT4ge1xuICAgICAgdWkudXBkYXRlSHVkKHsgLi4ucGF5bG9hZCwgZW5naW5lZXJpbmdQb2ludHM6IHNhdmUuZW5naW5lZXJpbmdQb2ludHMgfSk7XG4gICAgfVxuICApO1xuXG4gIGV2ZW50c0J1cy5vbignc2hvdC1vdXRjb21lJywgKG91dGNvbWU6IFNob3RPdXRjb21lKSA9PiB7XG4gICAgdWkuc2V0TGF1bmNoaW5nRGlzYWJsZWQoZmFsc2UpO1xuICAgIGlmIChvdXRjb21lLnBvaW50c0F3YXJkZWQgPiAwKSB7XG4gICAgICBzYXZlLmVuZ2luZWVyaW5nUG9pbnRzICs9IG91dGNvbWUucG9pbnRzQXdhcmRlZDtcbiAgICAgIHNhdmUudG90YWxTY29yZSArPSBvdXRjb21lLnBvaW50c0F3YXJkZWQ7XG4gICAgICBoaWdoU2NvcmUgPSBNYXRoLm1heChoaWdoU2NvcmUsIHNhdmUudG90YWxTY29yZSk7XG4gICAgICBzeW5jSHVkRnJvbVNjZW5lKCk7XG4gICAgfVxuXG4gICAgaWYgKCFzY2VuZSkgcmV0dXJuO1xuICAgIGNvbnN0IHJlbWFpbmluZyA9IHNjZW5lLmdldFRhcmdldHNSZW1haW5pbmcoKTtcbiAgICBjb25zdCBzaG90c0xlZnQgPSBzY2VuZS5nZXRTaG90c0xlZnQoKTtcblxuICAgIGlmIChyZW1haW5pbmcgPT09IDApIHtcbiAgICAgIC8vIEJvbnVzIEVuZ2luZWVyaW5nIFBvaW50cyBmb3IgdW51c2VkIHN0b25lc1xuICAgICAgY29uc3QgYm9udXMgPSBzaG90c0xlZnQgKiAyNTtcbiAgICAgIGlmIChib251cyA+IDApIHtcbiAgICAgICAgc2F2ZS5lbmdpbmVlcmluZ1BvaW50cyArPSBib251cztcbiAgICAgICAgc2F2ZS50b3RhbFNjb3JlICs9IGJvbnVzO1xuICAgICAgICBoaWdoU2NvcmUgPSBNYXRoLm1heChoaWdoU2NvcmUsIHNhdmUudG90YWxTY29yZSk7XG4gICAgICB9XG4gICAgICBhdWRpby5wbGF5KCdjaGltZScsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICAgICAgY29uc3QgaXNGaW5hbFN0YWdlID0gc2F2ZS5jdXJyZW50U3RhZ2VJbmRleCA+PSBTVEFHRVMubGVuZ3RoIC0gMTtcbiAgICAgIHZvaWQgcGVyc2lzdFNhdmUoc2F2ZSwgaGlnaFNjb3JlKTtcblxuICAgICAgc3RhZ2VDbGVhclRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmICghc2NlbmUpIHJldHVybjtcbiAgICAgICAgc2NyZWVuID0gaXNGaW5hbFN0YWdlID8gJ3ZpY3RvcnknIDogJ3dvcmtzaG9wJztcbiAgICAgICAgdWkuc2V0U2NyZWVuKHNjcmVlbik7XG4gICAgICAgIHNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgICAgdWkub3BlbldvcmtzaG9wTW9kYWwoe1xuICAgICAgICAgIG1vZGU6IGlzRmluYWxTdGFnZSA/ICd2aWN0b3J5JyA6ICdzdGFnZV9jbGVhcicsXG4gICAgICAgICAgc3RhZ2U6IHNjZW5lLmdldFN0YWdlQ29uZmlnKCksXG4gICAgICAgICAgc2F2ZSxcbiAgICAgICAgICBsYXN0T3V0Y29tZTogb3V0Y29tZSxcbiAgICAgICAgfSk7XG4gICAgICB9LCA5NTApO1xuICAgIH0gZWxzZSBpZiAoc2hvdHNMZWZ0IDw9IDAgJiYgIW91dGNvbWUub3ZlcmxvYWRlZCkge1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZShzYXZlLCBoaWdoU2NvcmUpO1xuICAgICAgc3RhZ2VDbGVhclRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmICghc2NlbmUpIHJldHVybjtcbiAgICAgICAgc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdWkuc2V0U2NyZWVuKCdnYW1lb3ZlcicpO1xuICAgICAgICBzY2VuZS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICAgIHVpLm9wZW5Xb3Jrc2hvcE1vZGFsKHtcbiAgICAgICAgICBtb2RlOiAnb3V0X29mX3N0b25lcycsXG4gICAgICAgICAgc3RhZ2U6IHNjZW5lLmdldFN0YWdlQ29uZmlnKCksXG4gICAgICAgICAgc2F2ZSxcbiAgICAgICAgICBsYXN0T3V0Y29tZTogb3V0Y29tZSxcbiAgICAgICAgfSk7XG4gICAgICB9LCA5NTApO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBwb2xsaW5nIChvcHRpb25hbCBjb250cm9sbGVyIHN1cHBvcnQpXG4gIGxldCBwcmV2RmlyZUJ1dHRvbiA9IGZhbHNlO1xuICB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgIGlmIChzY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhc2NlbmUgfHwgc2NlbmUuaXNGaXJpbmcoKSkgcmV0dXJuO1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpID8/IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHNbMF07XG4gICAgaWYgKCFwYWQpIHJldHVybjtcbiAgICBjb25zdCBheFggPSBwYWQuYXhlc1swXSA/PyAwO1xuICAgIGNvbnN0IGF4WSA9IHBhZC5heGVzWzFdID8/IDA7XG4gICAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgICBpZiAoTWF0aC5hYnMoYXhYKSA+IDAuMjUpIHtcbiAgICAgIHBhcmFtcy5tYXNzS2cgPSBNYXRoLm1heCgxNTAsIE1hdGgubWluKDIyMDAsIE1hdGgucm91bmQoKHBhcmFtcy5tYXNzS2cgKyBheFggKiAxNSkgLyAxMCkgKiAxMCkpO1xuICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgfVxuICAgIGlmIChNYXRoLmFicyhheFkpID4gMC4yNSkge1xuICAgICAgcGFyYW1zLmFuZ2xlRGVnID0gTWF0aC5tYXgoMjIsIE1hdGgubWluKDY0LCBNYXRoLnJvdW5kKHBhcmFtcy5hbmdsZURlZyAtIGF4WSAqIDEuMikpKTtcbiAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgIH1cbiAgICBpZiAoY2hhbmdlZCkge1xuICAgICAgc2NlbmUuc2V0UGFyYW1zKHBhcmFtcyk7XG4gICAgICB1aS5zZXRQYXJhbXNGcm9tRXh0ZXJuYWwocGFyYW1zKTtcbiAgICB9XG4gICAgY29uc3QgZmlyZVByZXNzZWQgPSBCb29sZWFuKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkKTtcbiAgICBpZiAoZmlyZVByZXNzZWQgJiYgIXByZXZGaXJlQnV0dG9uKSB7XG4gICAgICBpZiAoc2NlbmUuZmlyZSgpKSB1aS5zZXRMYXVuY2hpbmdEaXNhYmxlZCh0cnVlKTtcbiAgICB9XG4gICAgcHJldkZpcmVCdXR0b24gPSBmaXJlUHJlc3NlZDtcbiAgfSwgNjApO1xuXG4gIC8vIEJvb3QgUGhhc2VyIDQgZ2FtZVxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjRlN2NkJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbVHJlYnVjaGV0U2NlbmVdLFxuICB9O1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcbiAgZ2FtZS5zY2VuZS5zdGFydCgnVHJlYnVjaGV0U2NlbmUnLCB7IGV2ZW50c0J1cywgYXVkaW8gfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgYXV0b21hdGVkIGluc3BlY3Rpb24gJiBwbGF5dGVzdGluZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBwb3MgPSBzY2VuZSA/IHNjZW5lLmdldFRyZWJ1Y2hldFNjcmVlblBvcygpIDogeyB4OiAxMjAsIHk6IDUwMCB9O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzY3JlZW4gPT09ICd3b3Jrc2hvcCcgfHwgc2NyZWVuID09PSAndmljdG9yeScgPyAnZ2FtZW92ZXInIDogc2NyZWVuLFxuICAgICAgICBzY29yZTogc2F2ZS50b3RhbFNjb3JlLFxuICAgICAgICBsaXZlczogc2NlbmUgPyBzY2VuZS5nZXRTaG90c0xlZnQoKSA6IDUsXG4gICAgICAgIHN0YWdlOiBzYXZlLmN1cnJlbnRTdGFnZUluZGV4ICsgMSxcbiAgICAgICAgZW5naW5lZXJpbmdQb2ludHM6IHNhdmUuZW5naW5lZXJpbmdQb2ludHMsXG4gICAgICAgIHRhcmdldHNSZW1haW5pbmc6IHNjZW5lID8gc2NlbmUuZ2V0VGFyZ2V0c1JlbWFpbmluZygpIDogMSxcbiAgICAgICAgd2luZE1zOiBzY2VuZSA/IHNjZW5lLmdldFdpbmRNcygpIDogMCxcbiAgICAgICAgcGFyYW1zOiB7IC4uLnBhcmFtcyB9LFxuICAgICAgICB1cGdyYWRlczogeyAuLi5zYXZlLnVwZ3JhZGVzIH0sXG4gICAgICAgIGlzRmlyaW5nOiBzY2VuZSA/IHNjZW5lLmlzRmlyaW5nKCkgOiBmYWxzZSxcbiAgICAgICAgcGxheWVyOiBwb3MsXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgaWYgKCFzY2VuZSkgcmV0dXJuO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvICgxIC8gNjApKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNjZW5lPy5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzY2VuZT8uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHNldFBhcmFtcyhwYXJ0aWFsOiBQYXJ0aWFsPFRyZWJ1Y2hldFBhcmFtcz4pIHtcbiAgICAgIHBhcmFtcyA9IHsgLi4ucGFyYW1zLCAuLi5wYXJ0aWFsIH07XG4gICAgICBzY2VuZT8uc2V0UGFyYW1zKHBhcmFtcyk7XG4gICAgICB1aS5zZXRQYXJhbXNGcm9tRXh0ZXJuYWwocGFyYW1zKTtcbiAgICB9LFxuICAgIGZpcmUoKSB7XG4gICAgICBpZiAoc2NlbmU/LmZpcmUoKSkgdWkuc2V0TGF1bmNoaW5nRGlzYWJsZWQodHJ1ZSk7XG4gICAgfSxcbiAgICBzdGFydFN0YWdlKGlkeDogbnVtYmVyKSB7XG4gICAgICBlbnRlclN0YWdlKGlkeCk7XG4gICAgfSxcbiAgfTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignYmVmb3JldW5sb2FkJywgKCkgPT4ge1xuICAgIHVuc3ViQXV0b1NhdmUoKTtcbiAgICBhdWRpby5kaXNwb3NlKCk7XG4gIH0pO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IEdsb3NzYXJ5VGVybSwgU3RhZ2VDb25maWcsIFdpemFyZENhcmQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVcGdyYWRlVGllckluZm8ge1xuICBuYW1lOiBzdHJpbmc7XG4gIGNvc3Q6IG51bWJlcjtcbiAgc3VtbWFyeTogc3RyaW5nO1xuICB2YWx1ZUxhYmVsOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBBUk1fVElFUlM6IChVcGdyYWRlVGllckluZm8gJiB7IG1heEtnOiBudW1iZXIgfSlbXSA9IFtcbiAge1xuICAgIG5hbWU6ICdQaW5lIFRocm93aW5nIEJlYW0nLFxuICAgIGNvc3Q6IDAsXG4gICAgbWF4S2c6IDY1MCxcbiAgICBzdW1tYXJ5OiAnU3RhbmRhcmQgdGltYmVyIGFybSBmb3IgbGlnaHQgcml2ZXIgY2FsaWJyYXRpb24uJyxcbiAgICB2YWx1ZUxhYmVsOiAnU2FmZSB1cCB0byA2NTAga2cnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0lyb24tQmFuZGVkIEVsbSBBcm0nLFxuICAgIGNvc3Q6IDEyMCxcbiAgICBtYXhLZzogMTEwMCxcbiAgICBzdW1tYXJ5OiAnV3JvdWdodC1pcm9uIGNvbGxhcnMgYnJhY2UgdGhlIGZ1bGNydW0gYWdhaW5zdCBoZWF2eSBkcm9wcy4nLFxuICAgIHZhbHVlTGFiZWw6ICdTYWZlIHVwIHRvIDEsMTAwIGtnJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdCcm9uemUtUmVpbmZvcmNlZCBDZWRhcicsXG4gICAgY29zdDogMjQwLFxuICAgIG1heEtnOiAxNjUwLFxuICAgIHN1bW1hcnk6ICdDYXN0LWJyb256ZSBwaXZvdCBzbGVldmVzIGNhcnJ5IG1hc3NpdmUgc2llZ2UgY291bnRlcndlaWdodHMuJyxcbiAgICB2YWx1ZUxhYmVsOiAnU2FmZSB1cCB0byAxLDY1MCBrZycsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnSHVpaHVpIFBhbyBDb21wb3NpdGUgVHJ1c3MnLFxuICAgIGNvc3Q6IDM4MCxcbiAgICBtYXhLZzogMjIwMCxcbiAgICBzdW1tYXJ5OiAnTWFzdGVyd29yayBTb25nLWVyYSBsYW1pbmF0ZWQgYmVhbSBlbmdpbmVlcmVkIGZvciBmb3J0cmVzcyB3YWxscy4nLFxuICAgIHZhbHVlTGFiZWw6ICdTYWZlIHVwIHRvIDIsMjAwIGtnJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBU1RST0xBQkVfVElFUlM6IChVcGdyYWRlVGllckluZm8gJiB7IGFyY0NsYXJpdHk6IG51bWJlcjsgd2luZFNpZ2h0OiBudW1iZXIgfSlbXSA9IFtcbiAge1xuICAgIG5hbWU6ICdDaGFsayBTaWdodGluZyBCb2FyZCcsXG4gICAgY29zdDogMCxcbiAgICBhcmNDbGFyaXR5OiAwLjc4LFxuICAgIHdpbmRTaWdodDogMC40LFxuICAgIHN1bW1hcnk6ICdTaG93cyBjbGVhciBwYXJhYm9saWMgYXJjIGluIGNhbG0gYWlyOyBmYWRlcyBpbiB0aGljayByaXZlciBmb2cuJyxcbiAgICB2YWx1ZUxhYmVsOiAnNzglIGFyYyBsZW5ndGgnLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0JyYXNzIFdpbmQgUXVhZHJhbnQnLFxuICAgIGNvc3Q6IDExMCxcbiAgICBhcmNDbGFyaXR5OiAwLjg0LFxuICAgIHdpbmRTaWdodDogMC43NSxcbiAgICBzdW1tYXJ5OiAnQ2FsaWJyYXRlZCBicmFzcyBwbHVtYiBsaW5lIHJldmVhbHMgd2luZCBkcmlmdCBhbG9uZyB0aGUgYXJjLicsXG4gICAgdmFsdWVMYWJlbDogJzg0JSBhcmMgKyB3aW5kIGRyaWZ0JyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdJbXBlcmlhbCBCYWxsaXN0aWNzIEFzdHJvbGFiZScsXG4gICAgY29zdDogMjIwLFxuICAgIGFyY0NsYXJpdHk6IDEuMCxcbiAgICB3aW5kU2lnaHQ6IDEuMCxcbiAgICBzdW1tYXJ5OiAnRnVsbCBwYXJhYm9saWMgcHJldmlldyB3aXRoIGRyYWcgYW5kIHdpbmQgY29tcGVuc2F0aW9uIGV2ZW4gaW4gZm9nLicsXG4gICAgdmFsdWVMYWJlbDogJzEwMCUgZnVsbCBhcmMgc2lnaHQnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNMSU5HX1RJRVJTOiAoVXBncmFkZVRpZXJJbmZvICYgeyBlZmZpY2llbmN5Qm9udXM6IG51bWJlciB9KVtdID0gW1xuICB7XG4gICAgbmFtZTogJ0hlbXAgUm9wZSBTbGluZycsXG4gICAgY29zdDogMCxcbiAgICBlZmZpY2llbmN5Qm9udXM6IDEuMCxcbiAgICBzdW1tYXJ5OiAnUmVsaWFibGUgdHdpc3RlZCBoZW1wIHBvdWNoIGZvciBzdGVhZHkgbGF1bmNoZXMuJyxcbiAgICB2YWx1ZUxhYmVsOiAnMTAwJSB0cmFuc2ZlcicsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnV2F4ZWQgTGluZW4gV2hpcC1TbGluZycsXG4gICAgY29zdDogMTAwLFxuICAgIGVmZmljaWVuY3lCb251czogMS4wNyxcbiAgICBzdW1tYXJ5OiAnU21vb3RoZXIgcmVsZWFzZSBwaW4gYWRkcyArNyUgbGF1bmNoIHZlbG9jaXR5LicsXG4gICAgdmFsdWVMYWJlbDogJzEwNyUgdHJhbnNmZXInLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0JyYWlkZWQgU2lsayBTaWVnZSBTbGluZycsXG4gICAgY29zdDogMjEwLFxuICAgIGVmZmljaWVuY3lCb251czogMS4xNCxcbiAgICBzdW1tYXJ5OiAnSGlnaC10ZW5zaWxlIHNpbGsgd2hpcCBtYXhpbWl6ZXMgd2hpcCBzcGVlZCAoKzE0JSkuJyxcbiAgICB2YWx1ZUxhYmVsOiAnMTE0JSB0cmFuc2ZlcicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU1RBR0VTOiBTdGFnZUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgbmFtZTogJ1JpdmVyYmFuayBDYWxpYnJhdGlvbicsXG4gICAgc3VidGl0bGU6ICdDYWxtIEhhbiBSaXZlciBcdTAwQjcgU3VwcGx5IEJhcmdlJyxcbiAgICB3aW5kQmFzZU1zOiAwLFxuICAgIHdpbmRTaGlmdE1zOiAwLFxuICAgIGRyYWdGYWN0b3I6IDAuMDAwNCxcbiAgICBmb2dEZW5zaXR5OiAwLFxuICAgIHNob3RzQWxsb3dlZDogNixcbiAgICB0YXJnZXRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnczEtYmFyZ2UnLFxuICAgICAgICBraW5kOiAnYmFyZ2UnLFxuICAgICAgICBsYWJlbDogJ1N1cHBseSBCYXJnZScsXG4gICAgICAgIHhNZXRlcnM6IDEzOCxcbiAgICAgICAgd2lkdGhNZXRlcnM6IDIyLFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDEzLFxuICAgICAgICBocDogMSxcbiAgICAgICAgcG9pbnRzOiAxMjAsXG4gICAgICAgIGlzV2F0ZXI6IHRydWUsXG4gICAgICB9LFxuICAgIF0sXG4gICAgZGVicmllZjpcbiAgICAgICdXZWxsIGVuZ2luZWVyZWQhIEluIGNhbG0gYWlyLCBhIGNvdW50ZXJ3ZWlnaHQgY29udmVydHMgc3RvcmVkIGdyYXZpdGF0aW9uYWwgZW5lcmd5IGludG8gYSBzbW9vdGggcGFyYWJvbGljIGFyYy4gTm90aWNlIGhvdyA0Mlx1MDBCMFx1MjAxMzQ1XHUwMEIwIGdpdmVzIHRoZSBsb25nZXN0IHJlYWNoIGZvciBhIGdpdmVuIHNwZWVkLicsXG4gIH0sXG4gIHtcbiAgICBpZDogMixcbiAgICBuYW1lOiAnRWFzdCBCYW5rIFdhdGNodG93ZXInLFxuICAgIHN1YnRpdGxlOiAnU3RlYWR5IFRhaWx3aW5kIFx1MDBCNyBCYXJnZSAmIFdhdGNodG93ZXInLFxuICAgIHdpbmRCYXNlTXM6IDQuNSxcbiAgICB3aW5kU2hpZnRNczogMC44LFxuICAgIGRyYWdGYWN0b3I6IDAuMDAxMixcbiAgICBmb2dEZW5zaXR5OiAwLFxuICAgIHNob3RzQWxsb3dlZDogNixcbiAgICBjb25jZXB0V2l6YXJkSWQ6ICd3aW5kX2Zyb250cycsXG4gICAgdGFyZ2V0czogW1xuICAgICAge1xuICAgICAgICBpZDogJ3MyLWJhcmdlJyxcbiAgICAgICAga2luZDogJ2JhcmdlJyxcbiAgICAgICAgbGFiZWw6ICdSaXZlciBCYXJnZScsXG4gICAgICAgIHhNZXRlcnM6IDEyNixcbiAgICAgICAgd2lkdGhNZXRlcnM6IDIxLFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDEzLFxuICAgICAgICBocDogMSxcbiAgICAgICAgcG9pbnRzOiA5NSxcbiAgICAgICAgaXNXYXRlcjogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnczItdG93ZXInLFxuICAgICAgICBraW5kOiAnd2F0Y2h0b3dlcicsXG4gICAgICAgIGxhYmVsOiAnVGltYmVyIFdhdGNodG93ZXInLFxuICAgICAgICB4TWV0ZXJzOiAxODYsXG4gICAgICAgIHdpZHRoTWV0ZXJzOiAxOCxcbiAgICAgICAgaGVpZ2h0TWV0ZXJzOiAyMixcbiAgICAgICAgaHA6IDEsXG4gICAgICAgIHBvaW50czogMTMwLFxuICAgICAgICBpc1dhdGVyOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBkZWJyaWVmOlxuICAgICAgJ1RhaWx3aW5kIHB1c2hlcyB0aGUgc3RvbmUgZm9yd2FyZCB3aGlsZSBpdCBmbGllcywgc3RyZXRjaGluZyB5b3VyIHBhcmFib2xpYyBhcmMgZmFydGhlciB0aGFuIGluIHN0aWxsIGFpci4gSGlnaGVyIHJlbGVhc2UgYW5nbGVzIGtlZXAgdGhlIHN0b25lIGluIHRoZSB3aW5kIGxvbmdlciEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgbmFtZTogJ1NoaWZ0aW5nIFJpdmVyIEd1c3RzJyxcbiAgICBzdWJ0aXRsZTogJ1N0cm9uZyBIZWFkd2luZCBcdTAwQjcgRHVhbCBUYXJnZXRzJyxcbiAgICB3aW5kQmFzZU1zOiAtNi41LFxuICAgIHdpbmRTaGlmdE1zOiAyLjAsXG4gICAgZHJhZ0ZhY3RvcjogMC4wMDE2LFxuICAgIGZvZ0RlbnNpdHk6IDAuMDgsXG4gICAgc2hvdHNBbGxvd2VkOiA2LFxuICAgIGNvbmNlcHRXaXphcmRJZDogJ2hlYWR3aW5kX3NoaWZ0JyxcbiAgICB0YXJnZXRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnczMtYmFyZ2UnLFxuICAgICAgICBraW5kOiAnYmFyZ2UnLFxuICAgICAgICBsYWJlbDogJ0FybW9yZWQgQmFyZ2UnLFxuICAgICAgICB4TWV0ZXJzOiAxNDgsXG4gICAgICAgIHdpZHRoTWV0ZXJzOiAyMSxcbiAgICAgICAgaGVpZ2h0TWV0ZXJzOiAxMyxcbiAgICAgICAgaHA6IDEsXG4gICAgICAgIHBvaW50czogMTEwLFxuICAgICAgICBpc1dhdGVyOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzMy10b3dlcicsXG4gICAgICAgIGtpbmQ6ICd3YXRjaHRvd2VyJyxcbiAgICAgICAgbGFiZWw6ICdTaWduYWwgV2F0Y2h0b3dlcicsXG4gICAgICAgIHhNZXRlcnM6IDIwNSxcbiAgICAgICAgd2lkdGhNZXRlcnM6IDE4LFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDIyLFxuICAgICAgICBocDogMSxcbiAgICAgICAgcG9pbnRzOiAxNDUsXG4gICAgICAgIGlzV2F0ZXI6IGZhbHNlLFxuICAgICAgfSxcbiAgICBdLFxuICAgIGRlYnJpZWY6XG4gICAgICAnU3Ryb25nIGhlYWR3aW5kcyBwdXNoIGJhY2sgYWdhaW5zdCB0aGUgc3RvbmUuIExvd2VyaW5nIHRoZSByZWxlYXNlIGFuZ2xlIHNsaWdodGx5IChhcm91bmQgMzZcdTAwQjBcdTIwMTM0MFx1MDBCMCkgY3V0cyB1bmRlciB0aGUgd2luZCB3aXRoIGxlc3MgZmxpZ2h0IHRpbWUsIHdoaWxlIGhlYXZpZXIgY291bnRlcndlaWdodHMgYWRkIHB1bmNoLicsXG4gIH0sXG4gIHtcbiAgICBpZDogNCxcbiAgICBuYW1lOiAnSGFuIFJpdmVyIE1vcm5pbmcgRm9nJyxcbiAgICBzdWJ0aXRsZTogJ0RlbnNlIE1pc3QgJiBBaXIgUmVzaXN0YW5jZScsXG4gICAgd2luZEJhc2VNczogLTMuMixcbiAgICB3aW5kU2hpZnRNczogMS40LFxuICAgIGRyYWdGYWN0b3I6IDAuMDAyNCxcbiAgICBmb2dEZW5zaXR5OiAwLjcyLFxuICAgIHNob3RzQWxsb3dlZDogNixcbiAgICBjb25jZXB0V2l6YXJkSWQ6ICdhaXJfcmVzaXN0YW5jZV9mb2cnLFxuICAgIHRhcmdldHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzNC10b3dlcicsXG4gICAgICAgIGtpbmQ6ICd3YXRjaHRvd2VyJyxcbiAgICAgICAgbGFiZWw6ICdGb2dnZWQgV2F0Y2h0b3dlcicsXG4gICAgICAgIHhNZXRlcnM6IDE3NSxcbiAgICAgICAgd2lkdGhNZXRlcnM6IDE4LFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDIyLFxuICAgICAgICBocDogMSxcbiAgICAgICAgcG9pbnRzOiAxMzUsXG4gICAgICAgIGlzV2F0ZXI6IGZhbHNlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzNC13YWxsJyxcbiAgICAgICAga2luZDogJ3dhbGwnLFxuICAgICAgICBsYWJlbDogJ091dGVyIFdhbGwgQmFzdGlvbicsXG4gICAgICAgIHhNZXRlcnM6IDIzMixcbiAgICAgICAgd2lkdGhNZXRlcnM6IDI0LFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDI0LFxuICAgICAgICBocDogMixcbiAgICAgICAgcG9pbnRzOiAxNzUsXG4gICAgICAgIGlzV2F0ZXI6IGZhbHNlLFxuICAgICAgfSxcbiAgICBdLFxuICAgIGRlYnJpZWY6XG4gICAgICAnRGVuc2UsIGh1bWlkIGFpciBjcmVhdGVzIHN0cm9uZ2VyIGFpciByZXNpc3RhbmNlIChkcmFnKSwgc2xvd2luZyB0aGUgc3RvbmUgYW5kIGJlbmRpbmcgdGhlIGZhciBzaWRlIG9mIHRoZSBhcmMgc3RlZXBlciBkb3dud2FyZC4gVXBncmFkaW5nIHlvdXIgQnJhc3MgQXN0cm9sYWJlIGhlbHBzIHNpZ2h0IHRocm91Z2ggZm9nIScsXG4gIH0sXG4gIHtcbiAgICBpZDogNSxcbiAgICBuYW1lOiAnRm9ydHJlc3MgQmFzdGlvbiBCcmVhY2gnLFxuICAgIHN1YnRpdGxlOiAnTG9uZyBSYW5nZSBcdTAwQjcgSGVhdnkgQ291bnRlcndlaWdodHMnLFxuICAgIHdpbmRCYXNlTXM6IC01LjUsXG4gICAgd2luZFNoaWZ0TXM6IDEuOCxcbiAgICBkcmFnRmFjdG9yOiAwLjAwMTksXG4gICAgZm9nRGVuc2l0eTogMC4yNSxcbiAgICBzaG90c0FsbG93ZWQ6IDcsXG4gICAgY29uY2VwdFdpemFyZElkOiAncmVpbmZvcmNlZF9hcm1zJyxcbiAgICB0YXJnZXRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnczUtYmFyZ2UnLFxuICAgICAgICBraW5kOiAnYmFyZ2UnLFxuICAgICAgICBsYWJlbDogJ011bml0aW9ucyBCYXJnZScsXG4gICAgICAgIHhNZXRlcnM6IDE2MixcbiAgICAgICAgd2lkdGhNZXRlcnM6IDIxLFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDEzLFxuICAgICAgICBocDogMSxcbiAgICAgICAgcG9pbnRzOiAxMjAsXG4gICAgICAgIGlzV2F0ZXI6IHRydWUsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3M1LXdhbGwnLFxuICAgICAgICBraW5kOiAnd2FsbCcsXG4gICAgICAgIGxhYmVsOiAnWGlhbmd5YW5nIEdhdGUgQmFzdGlvbicsXG4gICAgICAgIHhNZXRlcnM6IDI1NixcbiAgICAgICAgd2lkdGhNZXRlcnM6IDI1LFxuICAgICAgICBoZWlnaHRNZXRlcnM6IDI1LFxuICAgICAgICBocDogMixcbiAgICAgICAgcG9pbnRzOiAyMjAsXG4gICAgICAgIGlzV2F0ZXI6IGZhbHNlLFxuICAgICAgfSxcbiAgICBdLFxuICAgIGRlYnJpZWY6XG4gICAgICAnUmVhY2hpbmcgMjUwKyBtZXRlcnMgYWdhaW5zdCB3aW5kIGRlbWFuZHMgbWFzc2l2ZSBjb3VudGVyd2VpZ2h0IGVuZXJneVx1MjAxNGp1c3QgbGlrZSB0aGUgaGlzdG9yaWNhbCBIdWlodWkgUGFvISBSZWluZm9yY2luZyB0aGUgcGl2b3RpbmcgYXJtIGtlZXBzIHRoZSB0aW1iZXIgZnJvbSBzbmFwcGluZyB1bmRlciBoZWF2eSBsb2Fkcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDYsXG4gICAgbmFtZTogJ0JyZWFraW5nIHRoZSBYaWFuZ3lhbmcgRGVhZGxvY2snLFxuICAgIHN1YnRpdGxlOiAnRnVsbCBSaXZlcmluZSBTaWVnZSBcdTAwQjcgQWxsIFN5c3RlbXMnLFxuICAgIHdpbmRCYXNlTXM6IC03LjAsXG4gICAgd2luZFNoaWZ0TXM6IDIuNixcbiAgICBkcmFnRmFjdG9yOiAwLjAwMjIsXG4gICAgZm9nRGVuc2l0eTogMC40NSxcbiAgICBzaG90c0FsbG93ZWQ6IDgsXG4gICAgdGFyZ2V0czogW1xuICAgICAge1xuICAgICAgICBpZDogJ3M2LWJhcmdlJyxcbiAgICAgICAga2luZDogJ2JhcmdlJyxcbiAgICAgICAgbGFiZWw6ICdTdXBwbHkgQmFyZ2UnLFxuICAgICAgICB4TWV0ZXJzOiAxNDIsXG4gICAgICAgIHdpZHRoTWV0ZXJzOiAyMCxcbiAgICAgICAgaGVpZ2h0TWV0ZXJzOiAxMyxcbiAgICAgICAgaHA6IDEsXG4gICAgICAgIHBvaW50czogMTI1LFxuICAgICAgICBpc1dhdGVyOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzNi10b3dlcicsXG4gICAgICAgIGtpbmQ6ICd3YXRjaHRvd2VyJyxcbiAgICAgICAgbGFiZWw6ICdSaXZlciBXYXRjaHRvd2VyJyxcbiAgICAgICAgeE1ldGVyczogMjA0LFxuICAgICAgICB3aWR0aE1ldGVyczogMTgsXG4gICAgICAgIGhlaWdodE1ldGVyczogMjIsXG4gICAgICAgIGhwOiAxLFxuICAgICAgICBwb2ludHM6IDE2MCxcbiAgICAgICAgaXNXYXRlcjogZmFsc2UsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3M2LXdhbGwnLFxuICAgICAgICBraW5kOiAnd2FsbCcsXG4gICAgICAgIGxhYmVsOiAnTWFpbiBDaXRhZGVsIFdhbGwnLFxuICAgICAgICB4TWV0ZXJzOiAyNjYsXG4gICAgICAgIHdpZHRoTWV0ZXJzOiAyNixcbiAgICAgICAgaGVpZ2h0TWV0ZXJzOiAyNixcbiAgICAgICAgaHA6IDIsXG4gICAgICAgIHBvaW50czogMjYwLFxuICAgICAgICBpc1dhdGVyOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBkZWJyaWVmOlxuICAgICAgJ01hc3RlciBTaWVnZSBFbmdpbmVlciEgWW91IGNvbWJpbmVkIGNvdW50ZXJ3ZWlnaHQgZW5lcmd5LCBzbGluZyBsZXZlcmFnZSwgcmVsZWFzZSBnZW9tZXRyeSwgYW5kIHdlYXRoZXIgY29tcGVuc2F0aW9uIHRvIGJyZWFrIHRoZSBYaWFuZ3lhbmcgcml2ZXJpbmUgZGVhZGxvY2suJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBXSVpBUkRfQ0FSRFM6IFJlY29yZDxzdHJpbmcsIFdpemFyZENhcmQ+ID0ge1xuICB3aW5kX2Zyb250czoge1xuICAgIGlkOiAnd2luZF9mcm9udHMnLFxuICAgIHRhZzogJ05FVyBTWVNURU0gXHUwMEI3IFdFQVRIRVIgUEhZU0lDUycsXG4gICAgdGl0bGU6ICdXaW5kIEZyb250cyBvbiB0aGUgSGFuIFJpdmVyJyxcbiAgICBib2R5OiAnV2luZCBpcyBtb3ZpbmcgYWlyIHB1c2hpbmcgb24geW91ciBib3VsZGVyIHdoaWxlIGl0IGZsaWVzLiBBIHRhaWx3aW5kIChibG93aW5nIHJpZ2h0LCArIG0vcykgY2FycmllcyB5b3VyIHN0b25lIGZhcnRoZXIuIFdhdGNoIHRoZSBkcmlmdGluZyBpbmsgd2luZCByaWJib25zIGluIHRoZSBza3kgYW5kIHRoZSBXaW5kIHJlYWRvdXQgYXQgdGhlIHRvcC4nLFxuICAgIHRpcDogJ1RpcDogV2l0aCBhIHRhaWx3aW5kLCB5b3UgbmVlZCBzbGlnaHRseSBsZXNzIGNvdW50ZXJ3ZWlnaHQgbWFzcyB0aGFuIGluIGNhbG0gYWlyLiBDaGVjayB0aGUgZGFzaGVkIGFyYyB0byBzZWUgaG93IGZhciB0aGUgd2luZCBjYXJyaWVzIHlvdXIgc2hvdCEnLFxuICB9LFxuICBoZWFkd2luZF9zaGlmdDoge1xuICAgIGlkOiAnaGVhZHdpbmRfc2hpZnQnLFxuICAgIHRhZzogJ05FVyBDSEFMTEVOR0UgXHUwMEI3IFNISUZUSU5HIEdVU1RTJyxcbiAgICB0aXRsZTogJ0hlYWR3aW5kcyAmIFNoaWZ0aW5nIEd1c3RzJyxcbiAgICBib2R5OiAnTm93IHRoZSByaXZlciBicmVlemUgYmxvd3MgYmFjayB0b3dhcmQgeW91IChhIGhlYWR3aW5kLCBcdTIyMTIgbS9zKSBhbmQgc2hpZnRzIHNsaWdodGx5IGFmdGVyIGVhY2ggbGF1bmNoISBIZWFkd2luZHMgc2xvdyB0aGUgc3RvbmUgZG93biBhbmQgZHJvcCBpdCBzaG9ydCBvZiB0aGUgdGFyZ2V0LicsXG4gICAgdGlwOiAnVGlwOiBUcnkgYSBzbGlnaHRseSBsb3dlciBSZWxlYXNlIEFuZ2xlICgzNVx1MDBCMFx1MjAxMzQwXHUwMEIwKSBzbyB0aGUgYm91bGRlciBzbGljZXMgdW5kZXIgdGhlIHdpbmQgcXVpY2tseSwgYW5kIGNoZWNrIHRoZSBXaW5kIG1ldGVyIGJlZm9yZSBldmVyeSBzaG90LicsXG4gIH0sXG4gIGFpcl9yZXNpc3RhbmNlX2ZvZzoge1xuICAgIGlkOiAnYWlyX3Jlc2lzdGFuY2VfZm9nJyxcbiAgICB0YWc6ICdORVcgU1lTVEVNIFx1MDBCNyBEUkFHICYgVklTSUJJTElUWScsXG4gICAgdGl0bGU6ICdBaXIgUmVzaXN0YW5jZSAmIFJpdmVyIEZvZycsXG4gICAgYm9keTogJ0FpciByZXNpc3RhbmNlIChkcmFnKSBpcyBmcmljdGlvbiBiZXR3ZWVuIHRoZSBmbHlpbmcgc3RvbmUgYW5kIGFpciBtb2xlY3VsZXMuIFRoaWNrIG1vcm5pbmcgZm9nIGFkZHMgZXh0cmEgZHJhZyBhbmQgaGlkZXMgdGhlIGZhciBlbmQgb2YgeW91ciBjaGFsayBzaWdodGluZyBhcmMuJyxcbiAgICB0aXA6ICdUaXA6IFVzZSB5b3VyIHByZXZpb3VzIHNob3RcdTIwMTlzIGxhbmRpbmcgZGlzdGFuY2UgKFwiMTJtIFNIT1JUXCIgb3IgXCI4bSBMT05HXCIpIHRvIGNhbGlicmF0ZSB5b3VyIG5leHQgc2hvdFx1MjAxNGp1c3QgbGlrZSByZWFsIGVuZ2luZWVycyEgVXBncmFkaW5nIHRoZSBCcmFzcyBBc3Ryb2xhYmUgaW4gdGhlIFdvcmtzaG9wIGFsc28gcmV2ZWFscyBtb3JlIG9mIHRoZSBhcmMuJyxcbiAgfSxcbiAgcmVpbmZvcmNlZF9hcm1zOiB7XG4gICAgaWQ6ICdyZWluZm9yY2VkX2FybXMnLFxuICAgIHRhZzogJ1dPUktTSE9QIEVOR0lORUVSSU5HIFx1MDBCNyBTVFJVQ1RVUkFMIExPQUQnLFxuICAgIHRpdGxlOiAnUmVpbmZvcmNlZCBQaXZvdGluZyBBcm1zJyxcbiAgICBib2R5OiAnSGVhdnkgc3RvbmUgd2FsbHMgZmFyIGFjcm9zcyB0aGUgcml2ZXIgbmVlZCBtYXNzaXZlIGNvdW50ZXJ3ZWlnaHRzIChvdmVyIDEsMDAwIGtnKS4gSWYgeW91IGxvYWQgbW9yZSB3ZWlnaHQgdGhhbiB5b3VyIHdvb2RlbiB0aHJvd2luZyBhcm0gY2FuIGhhbmRsZSwgdGhlIGJlYW0gd2lsbCBjcmFjayBhbmQgc25hcCEnLFxuICAgIHRpcDogJ1RpcDogV2F0Y2ggdGhlIFwiU2FmZSBsaW1pdFwiIGluZGljYXRvciB1bmRlciBDb3VudGVyd2VpZ2h0IE1hc3MuIFNwZW5kIEVuZ2luZWVyaW5nIFBvaW50cyBpbiB0aGUgV29ya3Nob3AgdG8gdXBncmFkZSB5b3VyIFBpdm90aW5nIEFybSBiZWZvcmUgdGVzdGluZyBoZWF2aWVyIGxvYWRzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfVEVSTVM6IEdsb3NzYXJ5VGVybVtdID0gW1xuICB7XG4gICAgaWQ6ICdjb3VudGVyd2VpZ2h0JyxcbiAgICB0ZXJtOiAnQ291bnRlcndlaWdodCBNYXNzIChrZyknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIGhlYXZ5IGJveCBvZiBzdG9uZXMgaGFuZ2luZyBvbiB0aGUgc2hvcnQgZW5kIG9mIHRoZSB0cmVidWNoZXQgYXJtLiBXaGVuIGl0IGRyb3BzLCBncmF2aXR5IHR1cm5zIGl0cyBzdG9yZWQgaGVpZ2h0IGVuZXJneSBpbnRvIGxhdW5jaCBzcGVlZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmdWxjcnVtJyxcbiAgICB0ZXJtOiAnRnVsY3J1bSAoUGl2b3QgQXhsZSknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIGJyb256ZSBheGxlIGF0IHRoZSB0b3Agb2YgdGhlIEEtZnJhbWUgd2hlcmUgdGhlIHRocm93aW5nIGJlYW0gYmFsYW5jZXMgYW5kIHJvdGF0ZXNcdTIwMTRqdXN0IGxpa2UgdGhlIGNlbnRlciBoaW5nZSBvZiBhIHBsYXlncm91bmQgc2Vlc2F3LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NsaW5nJyxcbiAgICB0ZXJtOiAnU2xpbmcgTGVuZ3RoIChtKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgcm9wZSBwb3VjaCB0aWVkIHRvIHRoZSBsb25nIGVuZCBvZiB0aGUgdGhyb3dpbmcgYXJtLiBBIGxvbmdlciBzbGluZyBhY3RzIGxpa2UgYSB3aGlwLCBnaXZpbmcgdGhlIHN0b25lIGV4dHJhIHNwZWVkIGJlZm9yZSBpdCBsZXRzIGdvLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FuZ2xlJyxcbiAgICB0ZXJtOiAnUmVsZWFzZSBBbmdsZSAoXHUwMEIwKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgdXB3YXJkIHRpbHQgb2YgdGhlIHN0b25lIHRoZSBpbnN0YW50IGl0IGxlYXZlcyB0aGUgc2xpbmcuIEFyb3VuZCA0Mlx1MDBCMFx1MjAxMzQ1XHUwMEIwIGdpdmVzIG1heGltdW0gZGlzdGFuY2UgaW4gY2FsbSBhaXI7IGxvd2VyIGFuZ2xlcyBzbGljZSBmYXN0ZXIgdGhyb3VnaCBoZWFkd2luZHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFyYWJvbGEnLFxuICAgIHRlcm06ICdQYXJhYm9saWMgQXJjJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1RoZSBzbW9vdGggVS1zaGFwZWQgY3VydmUgZXZlcnkgdGhyb3duIG9iamVjdCBmb2xsb3dzIGFzIGZvcndhcmQgbW90aW9uIGNvbWJpbmVzIHdpdGggZ3Jhdml0eSBwdWxsaW5nIGl0IGRvd253YXJkLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dyYXZpdHknLFxuICAgIHRlcm06ICdHcmF2aXR5ICg5LjgxIG0vc1x1MDBCMiknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnRWFydGhcdTIwMTlzIHN0ZWFkeSBkb3dud2FyZCBwdWxsLiBHcmF2aXR5IGJvdGggZHJvcHMgdGhlIGhlYXZ5IGNvdW50ZXJ3ZWlnaHQgdG8gcG93ZXIgdGhlIG1hY2hpbmUgYW5kIGN1cnZlcyB0aGUgZmx5aW5nIHN0b25lIGJhY2sgZG93biB0byB0aGUgcml2ZXIuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHJhZycsXG4gICAgdGVybTogJ0FpciBSZXNpc3RhbmNlIChEcmFnKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgaW52aXNpYmxlIHB1c2ggb2YgYWlyIHJ1YmJpbmcgYWdhaW5zdCBhIG1vdmluZyBvYmplY3QuIEZhc3RlciBzdG9uZXMgYW5kIHRoaWNrZXIsIGZvZ2d5IGFpciBmZWVsIHN0cm9uZ2VyIGRyYWcsIHNob3J0ZW5pbmcgdGhlIGxhbmRpbmcgcmFuZ2UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2luZCcsXG4gICAgdGVybTogJ1dpbmQgRnJvbnQgKG0vcyknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnTW92aW5nIHJpdmVyIGFpciB0aGF0IHB1c2hlcyB5b3VyIHN0b25lIGluIGZsaWdodC4gVGFpbHdpbmRzICgrIG0vcykgYm9vc3QgcmFuZ2U7IGhlYWR3aW5kcyAoXHUyMjEyIG0vcykgcHVzaCBiYWNrIGFuZCBzaG9ydGVuIHJhbmdlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xvYWQnLFxuICAgIHRlcm06ICdTdHJ1Y3R1cmFsIExvYWQgTGltaXQnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIG1heGltdW0gY291bnRlcndlaWdodCBhIHdvb2RlbiBiZWFtIGNhbiBzYWZlbHkgaG9sZCB3aXRob3V0IHNuYXBwaW5nLiBSZWluZm9yY2luZyB0aGUgYXJtIHdpdGggaXJvbiBvciBicm9uemUgcmFpc2VzIHRoaXMgc2FmZSBsaW1pdC4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBUdXRvcmlhbFN0ZXAge1xuICBpZDogc3RyaW5nO1xuICBsYWJlbDogc3RyaW5nO1xuICB0ZXh0OiBzdHJpbmc7XG4gIGhpZ2hsaWdodElkOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwW10gPSBbXG4gIHtcbiAgICBpZDogJ21hc3MnLFxuICAgIGxhYmVsOiAnR1VJREVEIExBQiBcdTAwQjcgU1RFUCAxIE9GIDQnLFxuICAgIHRleHQ6ICdXZWxjb21lLCBFbmdpbmVlciEgRmlyc3QsIGRyYWcgdGhlIENvdW50ZXJ3ZWlnaHQgc2xpZGVyIChvciB0YXAgKy9cdTIyMTIpIHRvIHNldCBob3cgbXVjaCBncmF2aXR5IHBvd2VycyB5b3VyIHRocm93LicsXG4gICAgaGlnaGxpZ2h0SWQ6ICdjdHJsLW1hc3MnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzbGluZycsXG4gICAgbGFiZWw6ICdHVUlERUQgTEFCIFx1MDBCNyBTVEVQIDIgT0YgNCcsXG4gICAgdGV4dDogJ0dyZWF0ISBOb3cgYWRqdXN0IFNsaW5nIExlbmd0aCB0byB0dW5lIHRoZSB3aGlwIGxldmVyYWdlXHUyMDE0d2F0Y2ggdGhlIGRhc2hlZCBwYXJhYm9saWMgYXJjIHN0cmV0Y2ggYWNyb3NzIHRoZSBIYW4gUml2ZXIuJyxcbiAgICBoaWdobGlnaHRJZDogJ2N0cmwtc2xpbmcnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbmdsZScsXG4gICAgbGFiZWw6ICdHVUlERUQgTEFCIFx1MDBCNyBTVEVQIDMgT0YgNCcsXG4gICAgdGV4dDogJ05leHQsIHR1bmUgdGhlIFJlbGVhc2UgQW5nbGUgc28gdGhlIGRhc2hlZCBhcmMgbGFuZHMgcmlnaHQgb24gdGhlIHdvb2RlbiBTdXBwbHkgQmFyZ2UgKH4xMzggbSBhd2F5KS4nLFxuICAgIGhpZ2hsaWdodElkOiAnY3RybC1hbmdsZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xhdW5jaCcsXG4gICAgbGFiZWw6ICdHVUlERUQgTEFCIFx1MDBCNyBTVEVQIDQgT0YgNCcsXG4gICAgdGV4dDogJ1lvdXIgYXJjIGlzIGxpbmVkIHVwISBQcmVzcyBMQVVOQ0ggKG9yIFNwYWNlYmFyKSB0byBkcm9wIHRoZSBjb3VudGVyd2VpZ2h0IGFuZCBmaXJlIHlvdXIgc3RvbmUgYWNyb3NzIHRoZSByaXZlci4nLFxuICAgIGhpZ2hsaWdodElkOiAnYnRuLWxhdW5jaCcsXG4gIH0sXG5dO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zMixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAneGlhbmd5YW5nX3RyZWJ1Y2hldF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21feGlhbmd5YW5nLm1wMycsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIHJhdGNoZXQ6ICdhc3NldHMvYXVkaW8vc2Z4X3JhdGNoZXQud2F2JyxcbiAgICAgIGRyb3A6ICdhc3NldHMvYXVkaW8vc2Z4X2Ryb3Aud2F2JyxcbiAgICAgIHdob29zaDogJ2Fzc2V0cy9hdWRpby9zZnhfd2hvb3NoLndhdicsXG4gICAgICBpbXBhY3Rfc3RvbmU6ICdhc3NldHMvYXVkaW8vc2Z4X2ltcGFjdF9zdG9uZS53YXYnLFxuICAgICAgaW1wYWN0X3dvb2Q6ICdhc3NldHMvYXVkaW8vc2Z4X2ltcGFjdF93b29kLndhdicsXG4gICAgICBzcGxhc2g6ICdhc3NldHMvYXVkaW8vc2Z4X3NwbGFzaC53YXYnLFxuICAgICAgc25hcDogJ2Fzc2V0cy9hdWRpby9zZnhfc25hcC53YXYnLFxuICAgICAgY2hpbWU6ICdhc3NldHMvYXVkaW8vc2Z4X2NoaW1lLndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheShrZXk6IHN0cmluZywgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyByYXRlPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXI7IG1pbkdhcE1zPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCBvcHRzKTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IEFSTV9USUVSUywgQVNUUk9MQUJFX1RJRVJTLCBTVEFHRVMgfSBmcm9tICcuLi9kYXRhJztcbmltcG9ydCB7XG4gIFJFTEVBU0VfT1JJR0lOX1hfTSxcbiAgUkVMRUFTRV9PUklHSU5fWV9NLFxuICBUcmFqZWN0b3J5UG9pbnQsXG4gIGNvbXB1dGVJbml0aWFsVmVsb2NpdHksXG4gIGlzT3ZlcmxvYWRlZCxcbiAgcHJlZGljdFRyYWplY3RvcnksXG4gIHN0ZXBQcm9qZWN0aWxlLFxufSBmcm9tICcuLi9waHlzaWNzJztcbmltcG9ydCB7IFNob3RPdXRjb21lLCBTdGFnZUNvbmZpZywgVGFyZ2V0Q29uZmlnLCBUcmVidWNoZXRQYXJhbXMsIFVwZ3JhZGVTdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcblxuaW50ZXJmYWNlIExpdmVUYXJnZXQge1xuICBjb25maWc6IFRhcmdldENvbmZpZztcbiAgaHA6IG51bWJlcjtcbiAgZGVzdHJveWVkOiBib29sZWFuO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGhwR2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGJhc2VZOiBudW1iZXI7XG4gIGJvYlBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ1BhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIGdyYXZpdHk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFdpbmRSaWJib24ge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGVuZ3RoOiBudW1iZXI7XG4gIHNwZWVkU2NhbGU6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbn1cblxudHlwZSBBcm1BbmltUGhhc2UgPSAnaWRsZScgfCAnc3dpbmcnIHwgJ3JlbGVhc2UnIHwgJ3JlY292ZXInIHwgJ3NuYXBwZWQnO1xuXG5leHBvcnQgY2xhc3MgVHJlYnVjaGV0U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwdWJsaWMgZXZlbnRzQnVzITogRXZlbnRFbWl0dGVyO1xuICBwdWJsaWMgYXVkaW8hOiBHYW1lQXVkaW87XG5cbiAgLy8gV29ybGQgY29vcmRpbmF0ZSBtYXBwaW5nICgwLi4zMDAgbWV0ZXJzIC0+IHJlc3BvbnNpdmUgY2FudmFzIHJlZ2lvbilcbiAgcHJpdmF0ZSB3b3JsZE1pblggPSAtMjI7XG4gIHByaXZhdGUgd29ybGRNYXhYID0gMjk2O1xuICBwcml2YXRlIHB4UGVyTWV0ZXIgPSAzLjU7XG4gIHByaXZhdGUgb3JpZ2luU2NyZWVuWCA9IDEyMDtcbiAgcHJpdmF0ZSB3YXRlcmxpbmVTY3JlZW5ZID0gNTAwO1xuXG4gIC8vIEdhbWUgc3RhdGUgc3luY2VkIHdpdGggY29udHJvbGxlclxuICBwcml2YXRlIHN0YWdlSW5kZXggPSAwO1xuICBwcml2YXRlIHN0YWdlOiBTdGFnZUNvbmZpZyA9IFNUQUdFU1swXTtcbiAgcHJpdmF0ZSB3aW5kTXMgPSAwO1xuICBwcml2YXRlIHNob3RzTGVmdCA9IDY7XG4gIHByaXZhdGUgcGFyYW1zOiBUcmVidWNoZXRQYXJhbXMgPSB7IG1hc3NLZzogNDIwLCBzbGluZ006IDMuNiwgYW5nbGVEZWc6IDQ0IH07XG4gIHByaXZhdGUgdXBncmFkZXM6IFVwZ3JhZGVTdGF0ZSA9IHsgYXJtVGllcjogMCwgYXN0cm9sYWJlVGllcjogMCwgc2xpbmdUaWVyOiAwIH07XG5cbiAgLy8gRGlzcGxheSBvYmplY3RzXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByaXZlckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBydWxlckxhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIGZvZ0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3aW5kR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGFyY0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0cmVidWNoZXRGcmFtZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0cmVidWNoZXRBcm1HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcHJvamVjdGlsZVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0cmFpbEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0YXJnZXRzOiBMaXZlVGFyZ2V0W10gPSBbXTtcblxuICAvLyBBbmltYXRpb24gJiBwcm9qZWN0aWxlIHN0YXRlXG4gIHByaXZhdGUgYXJtUGhhc2U6IEFybUFuaW1QaGFzZSA9ICdpZGxlJztcbiAgcHJpdmF0ZSBhcm1UaW1lciA9IDA7XG4gIHByaXZhdGUgYXJtQW5nbGVSYWQgPSAtMi4zNTsgLy8gQ29ja2VkIGJhY2sgcG9zaXRpb25cbiAgcHJpdmF0ZSBwcm9qZWN0aWxlU3RhdGU6IFRyYWplY3RvcnlQb2ludCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHByb2plY3RpbGVUcmFpbDogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W10gPSBbXTtcbiAgcHJpdmF0ZSBsYXN0U2hvdFRyYWlsOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXSA9IFtdO1xuICBwcml2YXRlIHBhcnRpY2xlczogRmxvYXRpbmdQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgd2luZFJpYmJvbnM6IFdpbmRSaWJib25bXSA9IFtdO1xuICBwcml2YXRlIHNpbVRpbWUgPSAwO1xuICBwcml2YXRlIGlzUGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgaXNEcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFBvaW50ZXIgPSB7IHg6IDAsIHk6IDAgfTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRQYXJhbXM6IFRyZWJ1Y2hldFBhcmFtcyA9IHsgbWFzc0tnOiA0MjAsIHNsaW5nTTogMy42LCBhbmdsZURlZzogNDQgfTtcbiAgcHJpdmF0ZSBzaG90Q291bnRlciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdUcmVidWNoZXRTY2VuZScgfSk7XG4gIH1cblxuICBpbml0KGRhdGE6IHsgZXZlbnRzQnVzOiBFdmVudEVtaXR0ZXI7IGF1ZGlvOiBHYW1lQXVkaW8gfSk6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRzQnVzID0gZGF0YS5ldmVudHNCdXM7XG4gICAgdGhpcy5hdWRpbyA9IGRhdGEuYXVkaW87XG4gICAgdGhpcy5hcm1QaGFzZSA9ICdpZGxlJztcbiAgICB0aGlzLnByb2plY3RpbGVTdGF0ZSA9IG51bGw7XG4gICAgdGhpcy5wcm9qZWN0aWxlVHJhaWwgPSBbXTtcbiAgICB0aGlzLmxhc3RTaG90VHJhaWwgPSBbXTtcbiAgICB0aGlzLnBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMuaXNEcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICAgIHRoaXMuc2ltVGltZSA9IDA7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfcml2ZXInLCAnYXNzZXRzL2JhY2tncm91bmRzL3JpdmVyX3BhcmNobWVudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RyZWJ1Y2hldF9mcmFtZScsICdhc3NldHMvc3ByaXRlcy90cmVidWNoZXRfZnJhbWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdG9uZV9ib3VsZGVyJywgJ2Fzc2V0cy9zcHJpdGVzL3N0b25lX2JvdWxkZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCd0YXJnZXRfYmFyZ2UnLCAnYXNzZXRzL3Nwcml0ZXMvdGFyZ2V0X2JhcmdlXzJ4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgndGFyZ2V0X3dhdGNodG93ZXInLCAnYXNzZXRzL3Nwcml0ZXMvdGFyZ2V0X3dhdGNodG93ZXJfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCd0YXJnZXRfd2FsbCcsICdhc3NldHMvc3ByaXRlcy90YXJnZXRfd2FsbF8yeDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmdfcml2ZXInKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuICAgIHRoaXMucml2ZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMud2luZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5hcmNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuICAgIHRoaXMudHJhaWxHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDcpO1xuXG4gICAgLy8gRGlzdGFuY2UgcnVsZXIgbGFiZWxzICg1MG0uLjI1MG0pXG4gICAgdGhpcy5ydWxlckxhYmVscyA9IFtdO1xuICAgIGZvciAobGV0IG0gPSA1MDsgbSA8PSAyNTA7IG0gKz0gNTApIHtcbiAgICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGAke219bWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzNmMzAyMicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDQsIDIzMSwgMjA1LCAwLjcyKScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgICAuc2V0RGVwdGgoNSk7XG4gICAgICB0aGlzLnJ1bGVyTGFiZWxzLnB1c2godHh0KTtcbiAgICB9XG5cbiAgICB0aGlzLnRyZWJ1Y2hldEZyYW1lID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3RyZWJ1Y2hldF9mcmFtZScpLnNldE9yaWdpbigwLjUsIDAuOTIpLnNldERlcHRoKDEwKTtcbiAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTEpO1xuXG4gICAgdGhpcy5wcm9qZWN0aWxlU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnc3RvbmVfYm91bGRlcicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5mb2dHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE2KTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOCk7XG5cbiAgICAvLyBTZWVkIHdpbmQgcmliYm9uc1xuICAgIHRoaXMud2luZFJpYmJvbnMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcbiAgICAgIHRoaXMud2luZFJpYmJvbnMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCksXG4gICAgICAgIHk6IDAuMTQgKyBNYXRoLnJhbmRvbSgpICogMC41NCxcbiAgICAgICAgbGVuZ3RoOiAzNiArIE1hdGgucmFuZG9tKCkgKiA2NCxcbiAgICAgICAgc3BlZWRTY2FsZTogMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjY1LFxuICAgICAgICBhbHBoYTogMC4xOCArIE1hdGgucmFuZG9tKCkgKiAwLjIyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRGlyZWN0IGNhbnZhcyB0b3VjaC9tb3VzZSBhaW1pbmcgbmVhciB0aGUgdHJlYnVjaGV0XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmlzUGF1c2VkIHx8IHRoaXMuaXNGaXJpbmcoKSkgcmV0dXJuO1xuICAgICAgY29uc3QgZGlzdFRvVHJlYiA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oXG4gICAgICAgIHBvaW50ZXIueCxcbiAgICAgICAgcG9pbnRlci55LFxuICAgICAgICB0aGlzLm9yaWdpblNjcmVlblgsXG4gICAgICAgIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSAtIDM2XG4gICAgICApO1xuICAgICAgaWYgKGRpc3RUb1RyZWIgPCBNYXRoLm1heCgxNDAsIHRoaXMuc2NhbGUud2lkdGggKiAwLjI1KSkge1xuICAgICAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSB0cnVlO1xuICAgICAgICB0aGlzLmRyYWdTdGFydFBvaW50ZXIgPSB7IHg6IHBvaW50ZXIueCwgeTogcG9pbnRlci55IH07XG4gICAgICAgIHRoaXMuZHJhZ1N0YXJ0UGFyYW1zID0geyAuLi50aGlzLnBhcmFtcyB9O1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nQWltIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFBvaW50ZXIueDtcbiAgICAgIGNvbnN0IGR5ID0gdGhpcy5kcmFnU3RhcnRQb2ludGVyLnkgLSBwb2ludGVyLnk7XG4gICAgICBjb25zdCBuZXh0QW5nbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLnJvdW5kKHRoaXMuZHJhZ1N0YXJ0UGFyYW1zLmFuZ2xlRGVnICsgZHkgKiAwLjE2KSwgMjIsIDY0KTtcbiAgICAgIGNvbnN0IG5leHRNYXNzID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICAgIE1hdGgucm91bmQoKHRoaXMuZHJhZ1N0YXJ0UGFyYW1zLm1hc3NLZyArIGR4ICogMy41KSAvIDEwKSAqIDEwLFxuICAgICAgICAxNTAsXG4gICAgICAgIDIyMDBcbiAgICAgICk7XG4gICAgICBpZiAobmV4dEFuZ2xlICE9PSB0aGlzLnBhcmFtcy5hbmdsZURlZyB8fCBuZXh0TWFzcyAhPT0gdGhpcy5wYXJhbXMubWFzc0tnKSB7XG4gICAgICAgIHRoaXMucGFyYW1zID0geyAuLi50aGlzLnBhcmFtcywgYW5nbGVEZWc6IG5leHRBbmdsZSwgbWFzc0tnOiBuZXh0TWFzcyB9O1xuICAgICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCdwYXJhbXMtY2hhbmdlZC1mcm9tLXdvcmxkJywgeyAuLi50aGlzLnBhcmFtcyB9KTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdyYXRjaGV0JywgeyB2b2x1bWU6IDAuMjIsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDcwIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nQWltID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5oYW5kbGVSZXNpemUsIHRoaXMpO1xuICAgIH0pO1xuXG4gICAgdGhpcy51cGRhdGVMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMubG9hZFN0YWdlKDAsIHRoaXMudXBncmFkZXMpO1xuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3NjZW5lLXJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVJlc2l6ZShnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSk6IHZvaWQge1xuICAgIHRoaXMudXBkYXRlTGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVMYXlvdXQod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmdJbWFnZSkgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgYmFja2dyb3VuZCBjbGVhbmx5XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHdpZHRoIC8gdGhpcy5iZ0ltYWdlLndpZHRoLCBoZWlnaHQgLyB0aGlzLmJnSW1hZ2UuaGVpZ2h0KTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24od2lkdGggKiAwLjUsIGhlaWdodCAqIDAuNSkuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICAvLyBSZXNlcnZlIHNhZmUgdmVydGljYWwgem9uZXMgZm9yIFRvcCBIVUQgYW5kIEJvdHRvbSBXb3JrYmVuY2hcbiAgICBjb25zdCBpc1Nob3J0TGFuZHNjYXBlID0gaGVpZ2h0IDwgNDYwO1xuICAgIGNvbnN0IGlzTmFycm93UG9ydHJhaXQgPSB3aWR0aCA8IDU2MDtcbiAgICBjb25zdCB0b3BSZXNlcnZlID0gaXNTaG9ydExhbmRzY2FwZSA/IDUwIDogaXNOYXJyb3dQb3J0cmFpdCA/IDEzMCA6IDY0O1xuICAgIGNvbnN0IGJvdHRvbVJlc2VydmUgPSBpc1Nob3J0TGFuZHNjYXBlID8gOTIgOiBpc05hcnJvd1BvcnRyYWl0ID8gMjg1IDogMTI2O1xuICAgIGNvbnN0IHBsYXlhYmxlSGVpZ2h0ID0gTWF0aC5tYXgoMTUwLCBoZWlnaHQgLSB0b3BSZXNlcnZlIC0gYm90dG9tUmVzZXJ2ZSk7XG5cbiAgICB0aGlzLndhdGVybGluZVNjcmVlblkgPSB0b3BSZXNlcnZlICsgcGxheWFibGVIZWlnaHQgKiAwLjg0O1xuXG4gICAgY29uc3Qgc2lkZVBhZCA9IE1hdGgubWF4KDE2LCB3aWR0aCAqIDAuMDM1KTtcbiAgICBjb25zdCB1c2FibGVXaWR0aCA9IE1hdGgubWF4KDI0MCwgd2lkdGggLSBzaWRlUGFkICogMik7XG4gICAgY29uc3Qgc3Bhbk1ldGVycyA9IHRoaXMud29ybGRNYXhYIC0gdGhpcy53b3JsZE1pblg7XG4gICAgdGhpcy5weFBlck1ldGVyID0gdXNhYmxlV2lkdGggLyBzcGFuTWV0ZXJzO1xuICAgIHRoaXMub3JpZ2luU2NyZWVuWCA9IHNpZGVQYWQgLSB0aGlzLndvcmxkTWluWCAqIHRoaXMucHhQZXJNZXRlcjtcblxuICAgIC8vIFNjYWxlIHRyZWJ1Y2hldCBmcmFtZSBwcm9wb3J0aW9uYWxseSB0byB3b3JsZCBtZXRlcnMgKGZyYW1lIH4gMTVtIHRhbGwgdmlzdWFsbHkpXG4gICAgY29uc3QgZGVzaXJlZFRyZWJIID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5weFBlck1ldGVyICogMjIsIDU0LCAxNTApO1xuICAgIGNvbnN0IGZyYW1lU2NhbGUgPSBkZXNpcmVkVHJlYkggLyAzNjI7IC8vIGJvZHkgaGVpZ2h0IGluIHRyZWJ1Y2hldF9mcmFtZS5wbmcgaXMgMzYycHhcbiAgICB0aGlzLnRyZWJ1Y2hldEZyYW1lLnNldFBvc2l0aW9uKHRoaXMubWV0ZXJzVG9TY3JlZW5YKDApLCB0aGlzLndhdGVybGluZVNjcmVlblkgKyAyKS5zZXRTY2FsZShmcmFtZVNjYWxlKTtcblxuICAgIC8vIFNjYWxlIGJvdWxkZXIgcHJvcG9ydGlvbmFsbHlcbiAgICBjb25zdCBib3VsZGVyUHggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnB4UGVyTWV0ZXIgKiA0LjQsIDEyLCAyNik7XG4gICAgdGhpcy5wcm9qZWN0aWxlU3ByaXRlLnNldFNjYWxlKGJvdWxkZXJQeCAvIDI0NSk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIGRpc3RhbmNlIG1hcmtlcnNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucnVsZXJMYWJlbHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSAoaSArIDEpICogNTA7XG4gICAgICBjb25zdCBzeCA9IHRoaXMubWV0ZXJzVG9TY3JlZW5YKG0pO1xuICAgICAgdGhpcy5ydWxlckxhYmVsc1tpXS5zZXRQb3NpdGlvbihzeCwgdGhpcy53YXRlcmxpbmVTY3JlZW5ZICsgOCk7XG4gICAgICB0aGlzLnJ1bGVyTGFiZWxzW2ldLnNldFZpc2libGUod2lkdGggPj0gNDgwIHx8IG0gJSAxMDAgPT09IDApO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0VGFyZ2V0cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBtZXRlcnNUb1NjcmVlblgobWV0ZXJzOiBudW1iZXIpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLm9yaWdpblNjcmVlblggKyBtZXRlcnMgKiB0aGlzLnB4UGVyTWV0ZXI7XG4gIH1cblxuICBwcml2YXRlIG1ldGVyc1RvU2NyZWVuWShtZXRlcnM6IG51bWJlcik6IG51bWJlciB7XG4gICAgLy8gU2xpZ2h0bHkgYWNjZW50dWF0ZSB2ZXJ0aWNhbCBoZWlnaHQgb24gbmFycm93IHBvcnRyYWl0IHZpZXdwb3J0cyBzbyBhcmNzIHJlYWQgY2xlYXJseVxuICAgIGNvbnN0IHZlcnRpY2FsQm9vc3QgPSB0aGlzLnNjYWxlLndpZHRoIDwgNTYwID8gMS4zNSA6IDEuMDg7XG4gICAgcmV0dXJuIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSAtIG1ldGVycyAqIHRoaXMucHhQZXJNZXRlciAqIHZlcnRpY2FsQm9vc3Q7XG4gIH1cblxuICBwdWJsaWMgbG9hZFN0YWdlKGluZGV4OiBudW1iZXIsIHVwZ3JhZGVzOiBVcGdyYWRlU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnN0YWdlSW5kZXggPSBQaGFzZXIuTWF0aC5DbGFtcChpbmRleCwgMCwgU1RBR0VTLmxlbmd0aCAtIDEpO1xuICAgIHRoaXMuc3RhZ2UgPSBTVEFHRVNbdGhpcy5zdGFnZUluZGV4XTtcbiAgICB0aGlzLnVwZ3JhZGVzID0geyAuLi51cGdyYWRlcyB9O1xuICAgIHRoaXMuc2hvdHNMZWZ0ID0gdGhpcy5zdGFnZS5zaG90c0FsbG93ZWQ7XG4gICAgdGhpcy53aW5kTXMgPSB0aGlzLnN0YWdlLndpbmRCYXNlTXM7XG4gICAgdGhpcy5zaG90Q291bnRlciA9IDA7XG4gICAgdGhpcy5hcm1QaGFzZSA9ICdpZGxlJztcbiAgICB0aGlzLmFybVRpbWVyID0gMDtcbiAgICB0aGlzLmFybUFuZ2xlUmFkID0gLTIuMzU7XG4gICAgdGhpcy5wcm9qZWN0aWxlU3RhdGUgPSBudWxsO1xuICAgIHRoaXMucHJvamVjdGlsZVNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnByb2plY3RpbGVUcmFpbCA9IFtdO1xuICAgIHRoaXMubGFzdFNob3RUcmFpbCA9IFtdO1xuXG4gICAgLy8gQ2xlYXIgcHJldmlvdXMgdGFyZ2V0IHNwcml0ZXNcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50YXJnZXRzKSB7XG4gICAgICB0LnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICB0LmxhYmVsVGV4dC5kZXN0cm95KCk7XG4gICAgICB0LmhwR2Z4LmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy50YXJnZXRzID0gW107XG5cbiAgICAvLyBCdWlsZCBzdGFnZSB0YXJnZXRzXG4gICAgZm9yIChjb25zdCBjZmcgb2YgdGhpcy5zdGFnZS50YXJnZXRzKSB7XG4gICAgICBjb25zdCBrZXkgPVxuICAgICAgICBjZmcua2luZCA9PT0gJ2JhcmdlJ1xuICAgICAgICAgID8gJ3RhcmdldF9iYXJnZSdcbiAgICAgICAgICA6IGNmZy5raW5kID09PSAnd2F0Y2h0b3dlcidcbiAgICAgICAgICAgID8gJ3RhcmdldF93YXRjaHRvd2VyJ1xuICAgICAgICAgICAgOiAndGFyZ2V0X3dhbGwnO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKDAsIDAsIGtleSwgMCkuc2V0T3JpZ2luKDAuNSwgMC45NCkuc2V0RGVwdGgoOSk7XG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBgJHtjZmcubGFiZWx9ICgke2NmZy54TWV0ZXJzfW0pYCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMjQxYzE1JyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NiwgMjM1LCAyMTIsIDAuODUpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXREZXB0aCgxMyk7XG4gICAgICBjb25zdCBocEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTMpO1xuXG4gICAgICB0aGlzLnRhcmdldHMucHVzaCh7XG4gICAgICAgIGNvbmZpZzogY2ZnLFxuICAgICAgICBocDogY2ZnLmhwLFxuICAgICAgICBkZXN0cm95ZWQ6IGZhbHNlLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGxhYmVsVGV4dCxcbiAgICAgICAgaHBHZngsXG4gICAgICAgIGJhc2VZOiB0aGlzLndhdGVybGluZVNjcmVlblksXG4gICAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dFRhcmdldHMoKTtcbiAgICB0aGlzLmVtaXRIdWRTeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dFRhcmdldHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB0IG9mIHRoaXMudGFyZ2V0cykge1xuICAgICAgY29uc3Qgc3ggPSB0aGlzLm1ldGVyc1RvU2NyZWVuWCh0LmNvbmZpZy54TWV0ZXJzKTtcbiAgICAgIGNvbnN0IGJhc2VZID0gdC5jb25maWcuaXNXYXRlciA/IHRoaXMud2F0ZXJsaW5lU2NyZWVuWSArIDQgOiB0aGlzLndhdGVybGluZVNjcmVlblkgLSAxO1xuICAgICAgdC5iYXNlWSA9IGJhc2VZO1xuXG4gICAgICBsZXQgc2NhbGUgPSAwLjI7XG4gICAgICBpZiAodC5jb25maWcua2luZCA9PT0gJ2JhcmdlJykge1xuICAgICAgICBjb25zdCB0YXJnZXRXID0gUGhhc2VyLk1hdGguQ2xhbXAodC5jb25maWcud2lkdGhNZXRlcnMgKiB0aGlzLnB4UGVyTWV0ZXIgKiAxLjQ1LCA1OCwgMTUwKTtcbiAgICAgICAgc2NhbGUgPSB0YXJnZXRXIC8gMzQ5OyAvLyBib2R5IHdpZHRoIGluIHRhcmdldF9iYXJnZV8yeDFcbiAgICAgIH0gZWxzZSBpZiAodC5jb25maWcua2luZCA9PT0gJ3dhdGNodG93ZXInKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldEggPSBQaGFzZXIuTWF0aC5DbGFtcCh0LmNvbmZpZy5oZWlnaHRNZXRlcnMgKiB0aGlzLnB4UGVyTWV0ZXIgKiAxLjI1LCA1NiwgMTUwKTtcbiAgICAgICAgc2NhbGUgPSB0YXJnZXRIIC8gMzE4OyAvLyBib2R5IGhlaWdodCBpbiB0YXJnZXRfd2F0Y2h0b3dlcl8yeDFcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHRhcmdldFcgPSBQaGFzZXIuTWF0aC5DbGFtcCh0LmNvbmZpZy53aWR0aE1ldGVycyAqIHRoaXMucHhQZXJNZXRlciAqIDEuNTUsIDY4LCAxNzApO1xuICAgICAgICBzY2FsZSA9IHRhcmdldFcgLyAzMDI7IC8vIGJvZHkgd2lkdGggaW4gdGFyZ2V0X3dhbGxfMngxXG4gICAgICB9XG5cbiAgICAgIHQuc3ByaXRlLnNldFBvc2l0aW9uKHN4LCBiYXNlWSkuc2V0U2NhbGUoc2NhbGUpO1xuICAgICAgY29uc3QgdG9wT2Zmc2V0ID1cbiAgICAgICAgdC5jb25maWcua2luZCA9PT0gJ2JhcmdlJ1xuICAgICAgICAgID8gMTgwICogc2NhbGVcbiAgICAgICAgICA6IHQuY29uZmlnLmtpbmQgPT09ICd3YXRjaHRvd2VyJ1xuICAgICAgICAgICAgPyAzMjAgKiBzY2FsZVxuICAgICAgICAgICAgOiAyODAgKiBzY2FsZTtcbiAgICAgIHQubGFiZWxUZXh0LnNldFBvc2l0aW9uKHN4LCBiYXNlWSAtIHRvcE9mZnNldCAtIDgpO1xuICAgICAgdC5sYWJlbFRleHQuc2V0VmlzaWJsZSghdC5kZXN0cm95ZWQpO1xuICAgICAgdGhpcy5kcmF3VGFyZ2V0SHAodCwgc3gsIGJhc2VZIC0gdG9wT2Zmc2V0IC0gMik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3VGFyZ2V0SHAodDogTGl2ZVRhcmdldCwgc3g6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdC5ocEdmeC5jbGVhcigpO1xuICAgIGlmICh0LmRlc3Ryb3llZCB8fCB0LmNvbmZpZy5ocCA8PSAxKSByZXR1cm47XG4gICAgY29uc3QgcGlwVyA9IDE0O1xuICAgIGNvbnN0IGdhcCA9IDQ7XG4gICAgY29uc3QgdG90YWxXID0gdC5jb25maWcuaHAgKiBwaXBXICsgKHQuY29uZmlnLmhwIC0gMSkgKiBnYXA7XG4gICAgY29uc3Qgc3RhcnRYID0gc3ggLSB0b3RhbFcgLyAyO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdC5jb25maWcuaHA7IGkrKykge1xuICAgICAgY29uc3QgZmlsbGVkID0gaSA8IHQuaHA7XG4gICAgICB0LmhwR2Z4LmZpbGxTdHlsZShmaWxsZWQgPyAweGI1MzcyYSA6IDB4Y2FiNjkzLCAxKTtcbiAgICAgIHQuaHBHZngubGluZVN0eWxlKDEuNSwgMHgyNDFjMTUsIDEpO1xuICAgICAgdC5ocEdmeC5maWxsUmVjdChzdGFydFggKyBpICogKHBpcFcgKyBnYXApLCB5IC0gNiwgcGlwVywgNik7XG4gICAgICB0LmhwR2Z4LnN0cm9rZVJlY3Qoc3RhcnRYICsgaSAqIChwaXBXICsgZ2FwKSwgeSAtIDYsIHBpcFcsIDYpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXJhbXMocGFyYW1zOiBUcmVidWNoZXRQYXJhbXMpOiB2b2lkIHtcbiAgICB0aGlzLnBhcmFtcyA9IHsgLi4ucGFyYW1zIH07XG4gIH1cblxuICBwdWJsaWMgc2V0VXBncmFkZXModXBncmFkZXM6IFVwZ3JhZGVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMudXBncmFkZXMgPSB7IC4uLnVwZ3JhZGVzIH07XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHBhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuaXNQYXVzZWQgPSBwYXVzZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNGaXJpbmcoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXJtUGhhc2UgIT09ICdpZGxlJyB8fCB0aGlzLnByb2plY3RpbGVTdGF0ZSAhPT0gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRUYXJnZXRzUmVtYWluaW5nKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMudGFyZ2V0cy5maWx0ZXIoKHQpID0+ICF0LmRlc3Ryb3llZCkubGVuZ3RoO1xuICB9XG5cbiAgcHVibGljIGdldFNob3RzTGVmdCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnNob3RzTGVmdDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRXaW5kTXMoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy53aW5kTXM7XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhZ2VDb25maWcoKTogU3RhZ2VDb25maWcge1xuICAgIHJldHVybiB0aGlzLnN0YWdlO1xuICB9XG5cbiAgcHVibGljIGdldFRyZWJ1Y2hldFNjcmVlblBvcygpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7IHg6IHRoaXMub3JpZ2luU2NyZWVuWCwgeTogdGhpcy53YXRlcmxpbmVTY3JlZW5ZIH07XG4gIH1cblxuICBwdWJsaWMgZmlyZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5pc1BhdXNlZCB8fCB0aGlzLmlzRmlyaW5nKCkgfHwgdGhpcy5zaG90c0xlZnQgPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmdldFRhcmdldHNSZW1haW5pbmcoKSA9PT0gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgLy8gQ2hlY2sgc3RydWN0dXJhbCBiZWFtIGxvYWQgbGltaXRcbiAgICBpZiAoaXNPdmVybG9hZGVkKHRoaXMucGFyYW1zLCB0aGlzLnVwZ3JhZGVzKSkge1xuICAgICAgdGhpcy5hcm1QaGFzZSA9ICdzbmFwcGVkJztcbiAgICAgIHRoaXMuYXJtVGltZXIgPSAwO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdzbmFwJywgeyB2b2x1bWU6IDAuOSB9KTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgMC4wMDgpO1xuICAgICAgdGhpcy5zcGF3blBhcnRpY2xlcyh0aGlzLm1ldGVyc1RvU2NyZWVuWCgwKSwgdGhpcy5tZXRlcnNUb1NjcmVlblkoMTApLCAxOCwgMHg3ZDUzMmQsIDE2MCk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgICB0aGlzLm1ldGVyc1RvU2NyZWVuWCgxOCksXG4gICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5ZKDE4KSxcbiAgICAgICAgJ0FSTSBPVkVSTE9BREVEISBMb3dlciBtYXNzIG9yIHVwZ3JhZGUgYXJtJyxcbiAgICAgICAgJyNiNTJhMmEnXG4gICAgICApO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc2hvdC1vdXRjb21lJywge1xuICAgICAgICBoaXRUYXJnZXQ6IGZhbHNlLFxuICAgICAgICBkZXN0cm95ZWRUYXJnZXQ6IGZhbHNlLFxuICAgICAgICBsYW5kaW5nTWV0ZXJzOiAwLFxuICAgICAgICBuZWFyZXN0VGFyZ2V0RGVsdGFNZXRlcnM6IDAsXG4gICAgICAgIHBvaW50c0F3YXJkZWQ6IDAsXG4gICAgICAgIG92ZXJsb2FkZWQ6IHRydWUsXG4gICAgICB9IHNhdGlzZmllcyBTaG90T3V0Y29tZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICB0aGlzLnNob3RzTGVmdCAtPSAxO1xuICAgIHRoaXMuc2hvdENvdW50ZXIgKz0gMTtcbiAgICB0aGlzLmFybVBoYXNlID0gJ3N3aW5nJztcbiAgICB0aGlzLmFybVRpbWVyID0gMDtcbiAgICB0aGlzLnByb2plY3RpbGVUcmFpbCA9IFtdO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnZHJvcCcsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICAgIHRoaXMuZW1pdEh1ZFN5bmMoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaXNQYXVzZWQpIHJldHVybjtcbiAgICB0aGlzLnNpbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBCb2Igd2F0ZXIgdGFyZ2V0cyBnZW50bHlcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50YXJnZXRzKSB7XG4gICAgICBpZiAodC5jb25maWcuaXNXYXRlciAmJiAhdC5kZXN0cm95ZWQpIHtcbiAgICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMi4xICsgdC5ib2JQaGFzZSkgKiAyLjU7XG4gICAgICAgIHQuc3ByaXRlLnkgPSB0LmJhc2VZICsgYm9iO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB3aW5kIHJpYmJvbnNcbiAgICBjb25zdCB3aW5kU3BlZWROb3JtID0gdGhpcy53aW5kTXMgPT09IDAgPyAwLjAxNSA6IHRoaXMud2luZE1zICogMC4wMjI7XG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMud2luZFJpYmJvbnMpIHtcbiAgICAgIHIueCArPSB3aW5kU3BlZWROb3JtICogci5zcGVlZFNjYWxlICogZHQ7XG4gICAgICBpZiAoci54ID4gMS4xNSkgci54ID0gLTAuMTU7XG4gICAgICBpZiAoci54IDwgLTAuMTUpIHIueCA9IDEuMTU7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHRyZWJ1Y2hldCBhcm0gYW5pbWF0aW9uXG4gICAgY29uc3QgdGFyZ2V0UmVsZWFzZVJhZCA9IC1NYXRoLlBJICogMC41ICsgKCg0NSAtIHRoaXMucGFyYW1zLmFuZ2xlRGVnKSAqIE1hdGguUEkpIC8gMTgwICogMC4zNTtcbiAgICBpZiAodGhpcy5hcm1QaGFzZSA9PT0gJ3N3aW5nJykge1xuICAgICAgdGhpcy5hcm1UaW1lciArPSBkdDtcbiAgICAgIGNvbnN0IGR1ciA9IDAuMjg7XG4gICAgICBjb25zdCBwID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5hcm1UaW1lciAvIGR1ciwgMCwgMSk7XG4gICAgICBjb25zdCBlYXNlZCA9IHAgKiBwICogKDMgLSAyICogcCk7XG4gICAgICB0aGlzLmFybUFuZ2xlUmFkID0gUGhhc2VyLk1hdGguTGluZWFyKC0yLjM1LCB0YXJnZXRSZWxlYXNlUmFkLCBlYXNlZCk7XG4gICAgICBpZiAocCA+PSAxKSB7XG4gICAgICAgIHRoaXMubGF1bmNoUHJvamVjdGlsZSgpO1xuICAgICAgICB0aGlzLmFybVBoYXNlID0gJ3JlbGVhc2UnO1xuICAgICAgICB0aGlzLmFybVRpbWVyID0gMDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuYXJtUGhhc2UgPT09ICdyZWxlYXNlJykge1xuICAgICAgdGhpcy5hcm1UaW1lciArPSBkdDtcbiAgICAgIGNvbnN0IGR1ciA9IDAuMzI7XG4gICAgICBjb25zdCBwID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5hcm1UaW1lciAvIGR1ciwgMCwgMSk7XG4gICAgICB0aGlzLmFybUFuZ2xlUmFkID0gUGhhc2VyLk1hdGguTGluZWFyKHRhcmdldFJlbGVhc2VSYWQsIC0wLjU1LCBwKTtcbiAgICAgIGlmIChwID49IDEgJiYgIXRoaXMucHJvamVjdGlsZVN0YXRlKSB7XG4gICAgICAgIHRoaXMuYXJtUGhhc2UgPSAncmVjb3Zlcic7XG4gICAgICAgIHRoaXMuYXJtVGltZXIgPSAwO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5hcm1QaGFzZSA9PT0gJ3JlY292ZXInKSB7XG4gICAgICB0aGlzLmFybVRpbWVyICs9IGR0O1xuICAgICAgY29uc3QgZHVyID0gMC41O1xuICAgICAgY29uc3QgcCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuYXJtVGltZXIgLyBkdXIsIDAsIDEpO1xuICAgICAgdGhpcy5hcm1BbmdsZVJhZCA9IFBoYXNlci5NYXRoLkxpbmVhcigtMC41NSwgLTIuMzUsIHApO1xuICAgICAgaWYgKHAgPj0gMSkge1xuICAgICAgICB0aGlzLmFybVBoYXNlID0gJ2lkbGUnO1xuICAgICAgICB0aGlzLmFybUFuZ2xlUmFkID0gLTIuMzU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmFybVBoYXNlID09PSAnc25hcHBlZCcpIHtcbiAgICAgIHRoaXMuYXJtVGltZXIgKz0gZHQ7XG4gICAgICB0aGlzLmFybUFuZ2xlUmFkID0gLTIuMzUgKyBNYXRoLnNpbih0aGlzLmFybVRpbWVyICogMzUpICogMC4wOCAqIE1hdGgubWF4KDAsIDEgLSB0aGlzLmFybVRpbWVyKTtcbiAgICAgIGlmICh0aGlzLmFybVRpbWVyID49IDAuOSkge1xuICAgICAgICB0aGlzLmFybVBoYXNlID0gJ2lkbGUnO1xuICAgICAgICB0aGlzLmFybUFuZ2xlUmFkID0gLTIuMzU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3RlcCBhY3RpdmUgcHJvamVjdGlsZSBpbiBzdWItc3RlcHMgZm9yIGNyaXNwIGNvbGxpc2lvblxuICAgIGlmICh0aGlzLnByb2plY3RpbGVTdGF0ZSkge1xuICAgICAgY29uc3Qgc3ViU3RlcHMgPSA0O1xuICAgICAgY29uc3Qgc3ViRHQgPSBkdCAvIHN1YlN0ZXBzO1xuICAgICAgbGV0IGltcGFjdGVkID0gZmFsc2U7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN1YlN0ZXBzOyBpKyspIHtcbiAgICAgICAgdGhpcy5wcm9qZWN0aWxlU3RhdGUgPSBzdGVwUHJvamVjdGlsZShcbiAgICAgICAgICB0aGlzLnByb2plY3RpbGVTdGF0ZSxcbiAgICAgICAgICBzdWJEdCxcbiAgICAgICAgICB0aGlzLndpbmRNcyxcbiAgICAgICAgICB0aGlzLnN0YWdlLmRyYWdGYWN0b3JcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKHRoaXMuY2hlY2tQcm9qZWN0aWxlQ29sbGlzaW9uKHRoaXMucHJvamVjdGlsZVN0YXRlKSkge1xuICAgICAgICAgIGltcGFjdGVkID0gdHJ1ZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoIWltcGFjdGVkICYmIHRoaXMucHJvamVjdGlsZVN0YXRlKSB7XG4gICAgICAgIHRoaXMucHJvamVjdGlsZVRyYWlsLnB1c2goeyB4OiB0aGlzLnByb2plY3RpbGVTdGF0ZS54LCB5OiB0aGlzLnByb2plY3RpbGVTdGF0ZS55IH0pO1xuICAgICAgICBpZiAodGhpcy5wcm9qZWN0aWxlVHJhaWwubGVuZ3RoID4gMjYwKSB0aGlzLnByb2plY3RpbGVUcmFpbC5zaGlmdCgpO1xuICAgICAgICB0aGlzLnByb2plY3RpbGVTcHJpdGVcbiAgICAgICAgICAuc2V0UG9zaXRpb24oXG4gICAgICAgICAgICB0aGlzLm1ldGVyc1RvU2NyZWVuWCh0aGlzLnByb2plY3RpbGVTdGF0ZS54KSxcbiAgICAgICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5ZKHRoaXMucHJvamVjdGlsZVN0YXRlLnkpXG4gICAgICAgICAgKVxuICAgICAgICAgIC5zZXRSb3RhdGlvbih0aGlzLnByb2plY3RpbGVTcHJpdGUucm90YXRpb24gKyBkdCAqIDkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBwYXJ0aWNsZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAubGlmZSArPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPj0gcC5tYXhMaWZlKSB7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBwLnZ5ICs9IHAuZ3Jhdml0eSAqIGR0O1xuICAgICAgcC54ICs9IHAudnggKiBkdDtcbiAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXVuY2hQcm9qZWN0aWxlKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgdngsIHZ5IH0gPSBjb21wdXRlSW5pdGlhbFZlbG9jaXR5KHRoaXMucGFyYW1zLCB0aGlzLnVwZ3JhZGVzKTtcbiAgICB0aGlzLnByb2plY3RpbGVTdGF0ZSA9IHtcbiAgICAgIHg6IFJFTEVBU0VfT1JJR0lOX1hfTSxcbiAgICAgIHk6IFJFTEVBU0VfT1JJR0lOX1lfTSxcbiAgICAgIHZ4LFxuICAgICAgdnksXG4gICAgICB0OiAwLFxuICAgIH07XG4gICAgdGhpcy5wcm9qZWN0aWxlU3ByaXRlXG4gICAgICAuc2V0UG9zaXRpb24oXG4gICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5YKFJFTEVBU0VfT1JJR0lOX1hfTSksXG4gICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5ZKFJFTEVBU0VfT1JJR0lOX1lfTSlcbiAgICAgIClcbiAgICAgIC5zZXRWaXNpYmxlKHRydWUpO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnd2hvb3NoJywgeyB2b2x1bWU6IDAuODUgfSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrUHJvamVjdGlsZUNvbGxpc2lvbihwOiBUcmFqZWN0b3J5UG9pbnQpOiBib29sZWFuIHtcbiAgICAvLyAxLiBDaGVjayBsaXZlIHRhcmdldHNcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50YXJnZXRzKSB7XG4gICAgICBpZiAodC5kZXN0cm95ZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaGFsZlcgPSB0LmNvbmZpZy53aWR0aE1ldGVycyAqIDAuNTY7XG4gICAgICBjb25zdCBtaW5YID0gdC5jb25maWcueE1ldGVycyAtIGhhbGZXO1xuICAgICAgY29uc3QgbWF4WCA9IHQuY29uZmlnLnhNZXRlcnMgKyBoYWxmVztcbiAgICAgIGlmIChwLnggPj0gbWluWCAmJiBwLnggPD0gbWF4WCAmJiBwLnkgPD0gdC5jb25maWcuaGVpZ2h0TWV0ZXJzICYmIHAueSA+PSAtMikge1xuICAgICAgICB0aGlzLnJlc29sdmVJbXBhY3QocCwgdCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFdhdGVybGluZSAvIHJpdmVyYmFuayBpbXBhY3RcbiAgICBpZiAocC55IDw9IDAgfHwgcC54ID4gdGhpcy53b3JsZE1heFggKyA0MCkge1xuICAgICAgdGhpcy5yZXNvbHZlSW1wYWN0KHAsIG51bGwpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlSW1wYWN0KHA6IFRyYWplY3RvcnlQb2ludCwgaGl0VGFyZ2V0OiBMaXZlVGFyZ2V0IHwgbnVsbCk6IHZvaWQge1xuICAgIGNvbnN0IHN4ID0gdGhpcy5tZXRlcnNUb1NjcmVlblgocC54KTtcbiAgICBjb25zdCBzeSA9IHRoaXMubWV0ZXJzVG9TY3JlZW5ZKE1hdGgubWF4KDAsIHAueSkpO1xuICAgIHRoaXMubGFzdFNob3RUcmFpbCA9IFsuLi50aGlzLnByb2plY3RpbGVUcmFpbF07XG4gICAgdGhpcy5wcm9qZWN0aWxlU3RhdGUgPSBudWxsO1xuICAgIHRoaXMucHJvamVjdGlsZVNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGlmICh0aGlzLmFybVBoYXNlID09PSAncmVsZWFzZScpIHtcbiAgICAgIHRoaXMuYXJtUGhhc2UgPSAncmVjb3Zlcic7XG4gICAgICB0aGlzLmFybVRpbWVyID0gMDtcbiAgICB9XG5cbiAgICBsZXQgcG9pbnRzQXdhcmRlZCA9IDA7XG4gICAgbGV0IGRlc3Ryb3llZFRhcmdldCA9IGZhbHNlO1xuXG4gICAgaWYgKGhpdFRhcmdldCkge1xuICAgICAgaGl0VGFyZ2V0LmhwIC09IDE7XG4gICAgICBjb25zdCBpc1N0b25lID0gaGl0VGFyZ2V0LmNvbmZpZy5raW5kID09PSAnd2FsbCc7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoaXNTdG9uZSA/ICdpbXBhY3Rfc3RvbmUnIDogJ2ltcGFjdF93b29kJywgeyB2b2x1bWU6IDAuOTIgfSk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMDAsIDAuMDA3KTtcbiAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXMoc3gsIHN5LCAyMiwgaXNTdG9uZSA/IDB4OGE3ZDZkIDogMHg3ZDRjMjcsIDIxMCk7XG4gICAgICB0aGlzLnNwYXduUGFydGljbGVzKHN4LCBzeSwgMTAsIDB4YjUzNzJhLCAxMzApO1xuXG4gICAgICBpZiAoaGl0VGFyZ2V0LmhwIDw9IDApIHtcbiAgICAgICAgaGl0VGFyZ2V0LmRlc3Ryb3llZCA9IHRydWU7XG4gICAgICAgIGRlc3Ryb3llZFRhcmdldCA9IHRydWU7XG4gICAgICAgIGhpdFRhcmdldC5zcHJpdGUuc2V0RnJhbWUoMSk7XG4gICAgICAgIGhpdFRhcmdldC5sYWJlbFRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGhpdFRhcmdldC5ocEdmeC5jbGVhcigpO1xuICAgICAgICBwb2ludHNBd2FyZGVkID0gaGl0VGFyZ2V0LmNvbmZpZy5wb2ludHM7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoc3gsIHN5IC0gMjYsIGBESVJFQ1QgSElUISArJHtwb2ludHNBd2FyZGVkfSBFUGAsICcjMmU2YjRmJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwb2ludHNBd2FyZGVkID0gTWF0aC5yb3VuZChoaXRUYXJnZXQuY29uZmlnLnBvaW50cyAqIDAuMzUpO1xuICAgICAgICB0aGlzLmxheW91dFRhcmdldHMoKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChzeCwgc3kgLSAyNiwgYFdBTEwgQ1JBQ0tFRCEgKyR7cG9pbnRzQXdhcmRlZH0gRVBgLCAnIzljNmIzMCcpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBoaXRXYXRlciA9IHAueCA8IDIxODtcbiAgICAgIHRoaXMuYXVkaW8ucGxheShoaXRXYXRlciA/ICdzcGxhc2gnIDogJ2ltcGFjdF9zdG9uZScsIHsgdm9sdW1lOiAwLjggfSk7XG4gICAgICB0aGlzLnNwYXduUGFydGljbGVzKHN4LCB0aGlzLndhdGVybGluZVNjcmVlblksIDIwLCBoaXRXYXRlciA/IDB4NWM3YzhjIDogMHg4YTc3NWQsIDE5MCk7XG5cbiAgICAgIC8vIENvbXB1dGUgbmVhcmVzdCBzdXJ2aXZpbmcgdGFyZ2V0IGRlbHRhIGZvciBlZHVjYXRpb25hbCBjYWxpYnJhdGlvbiBmZWVkYmFja1xuICAgICAgY29uc3QgbmVhcmVzdCA9IHRoaXMuZmluZE5lYXJlc3RBY3RpdmVUYXJnZXQocC54KTtcbiAgICAgIGlmIChuZWFyZXN0KSB7XG4gICAgICAgIGNvbnN0IGRlbHRhID0gTWF0aC5yb3VuZChwLnggLSBuZWFyZXN0LmNvbmZpZy54TWV0ZXJzKTtcbiAgICAgICAgY29uc3QgZGlyID0gZGVsdGEgPCAwID8gYCR7TWF0aC5hYnMoZGVsdGEpfW0gU0hPUlRgIDogYCR7ZGVsdGF9bSBMT05HYDtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChzeCwgdGhpcy53YXRlcmxpbmVTY3JlZW5ZIC0gMjIsIGAke01hdGgucm91bmQocC54KX1tIFx1MDBCNyAke2Rpcn1gLCAnIzU5NDczNicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChzeCwgdGhpcy53YXRlcmxpbmVTY3JlZW5ZIC0gMjIsIGAke01hdGgucm91bmQocC54KX1tYCwgJyM1OTQ3MzYnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTaGlmdCB3aW5kIHNsaWdodGx5IGZvciBzdGFnZXMgd2l0aCBkeW5hbWljIHdpbmQgZnJvbnRzXG4gICAgaWYgKHRoaXMuc3RhZ2Uud2luZFNoaWZ0TXMgPiAwICYmIHRoaXMuZ2V0VGFyZ2V0c1JlbWFpbmluZygpID4gMCAmJiB0aGlzLnNob3RzTGVmdCA+IDApIHtcbiAgICAgIGNvbnN0IHdhdmUgPSBNYXRoLnNpbih0aGlzLnNob3RDb3VudGVyICogMS45ICsgdGhpcy5zdGFnZS5pZCk7XG4gICAgICB0aGlzLndpbmRNcyA9IE1hdGgucm91bmQoKHRoaXMuc3RhZ2Uud2luZEJhc2VNcyArIHdhdmUgKiB0aGlzLnN0YWdlLndpbmRTaGlmdE1zKSAqIDEwKSAvIDEwO1xuICAgIH1cblxuICAgIGNvbnN0IG5lYXJlc3QgPSB0aGlzLmZpbmROZWFyZXN0QWN0aXZlVGFyZ2V0KHAueCk7XG4gICAgY29uc3QgbmVhcmVzdERlbHRhID0gbmVhcmVzdCA/IHAueCAtIG5lYXJlc3QuY29uZmlnLnhNZXRlcnMgOiAwO1xuXG4gICAgdGhpcy5lbWl0SHVkU3luYygpO1xuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3Nob3Qtb3V0Y29tZScsIHtcbiAgICAgIGhpdFRhcmdldDogQm9vbGVhbihoaXRUYXJnZXQpLFxuICAgICAgZGVzdHJveWVkVGFyZ2V0LFxuICAgICAgdGFyZ2V0TGFiZWw6IGhpdFRhcmdldD8uY29uZmlnLmxhYmVsLFxuICAgICAgbGFuZGluZ01ldGVyczogcC54LFxuICAgICAgbmVhcmVzdFRhcmdldERlbHRhTWV0ZXJzOiBuZWFyZXN0RGVsdGEsXG4gICAgICBwb2ludHNBd2FyZGVkLFxuICAgICAgb3ZlcmxvYWRlZDogZmFsc2UsXG4gICAgfSBzYXRpc2ZpZXMgU2hvdE91dGNvbWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdEFjdGl2ZVRhcmdldCh4TWV0ZXJzOiBudW1iZXIpOiBMaXZlVGFyZ2V0IHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IExpdmVUYXJnZXQgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50YXJnZXRzKSB7XG4gICAgICBpZiAodC5kZXN0cm95ZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZCA9IE1hdGguYWJzKHQuY29uZmlnLnhNZXRlcnMgLSB4TWV0ZXJzKTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBiZXN0ID0gdDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGFydGljbGVzKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBzcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSAtTWF0aC5QSSAqICgwLjEyICsgTWF0aC5yYW5kb20oKSAqIDAuNzYpO1xuICAgICAgY29uc3Qgc3BkID0gc3BlZWQgKiAoMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjc1KTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICB4LFxuICAgICAgICB5LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nKSAqIHNwZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZykgKiBzcGQsXG4gICAgICAgIHNpemU6IDIuNSArIE1hdGgucmFuZG9tKCkgKiA0LFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYWxwaGE6IDAuOSxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjQ1LFxuICAgICAgICBncmF2aXR5OiAzOTAsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtZXNzYWdlOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjbGFtcGVkWCA9IFBoYXNlci5NYXRoLkNsYW1wKHgsIDg2LCB0aGlzLnNjYWxlLndpZHRoIC0gODYpO1xuICAgIGNvbnN0IGNsYW1wZWRZID0gUGhhc2VyLk1hdGguQ2xhbXAoeSwgODIsIHRoaXMuc2NhbGUuaGVpZ2h0IC0gMTMwKTtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY2xhbXBlZFgsIGNsYW1wZWRZLCBtZXNzYWdlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ2LCAyMzUsIDIxMiwgMC45MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDIyKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiBjbGFtcGVkWSAtIDM4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTg1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRIdWRTeW5jKCk6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ2h1ZC1zeW5jJywge1xuICAgICAgc3RhZ2VJbmRleDogdGhpcy5zdGFnZUluZGV4LFxuICAgICAgc3RhZ2U6IHRoaXMuc3RhZ2UsXG4gICAgICB0YXJnZXRzUmVtYWluaW5nOiB0aGlzLmdldFRhcmdldHNSZW1haW5pbmcoKSxcbiAgICAgIHRhcmdldHNUb3RhbDogdGhpcy50YXJnZXRzLmxlbmd0aCxcbiAgICAgIHNob3RzTGVmdDogdGhpcy5zaG90c0xlZnQsXG4gICAgICB3aW5kTXM6IHRoaXMud2luZE1zLFxuICAgIH0pO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgdGhpcy5yZW5kZXJTY2VuZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTY2VuZSgpOiB2b2lkIHtcbiAgICB0aGlzLmRyYXdSaXZlckFuZFJ1bGVyKCk7XG4gICAgdGhpcy5kcmF3V2luZFJpYmJvbnMoKTtcbiAgICB0aGlzLmRyYXdUcmFqZWN0b3J5QXJjKCk7XG4gICAgdGhpcy5kcmF3VHJlYnVjaGV0TWVjaGFuaXNtKCk7XG4gICAgdGhpcy5kcmF3VHJhaWxzKCk7XG4gICAgdGhpcy5kcmF3Rm9nKCk7XG4gICAgdGhpcy5kcmF3UGFydGljbGVzKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdSaXZlckFuZFJ1bGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICB0aGlzLnJpdmVyR2Z4LmNsZWFyKCk7XG5cbiAgICBjb25zdCBsZWZ0QmFua0VuZCA9IHRoaXMubWV0ZXJzVG9TY3JlZW5YKDI0KTtcbiAgICBjb25zdCBmYXJCYW5rU3RhcnQgPSB0aGlzLm1ldGVyc1RvU2NyZWVuWCgxNjYpO1xuXG4gICAgLy8gU3VidGxlIGluay13YXNoIHJpdmVyIHdhdGVyIHN1cmZhY2UgYWNyb3NzIGZ1bGwgbG93ZXIgY2hhbm5lbFxuICAgIHRoaXMucml2ZXJHZnguZmlsbFN0eWxlKDB4NmI4MjhhLCAwLjIyKTtcbiAgICB0aGlzLnJpdmVyR2Z4LmZpbGxSZWN0KDAsIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSwgdywgaCAtIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSk7XG5cbiAgICAvLyBMZWZ0IHJpdmVyYmFuayBzbG9wZWQgZWFydGhlbiBlbWJhbmttZW50IHVuZGVyIHRyZWJ1Y2hldFxuICAgIHRoaXMucml2ZXJHZnguZmlsbFN0eWxlKDB4Y2FiNjkzLCAwLjg4KTtcbiAgICB0aGlzLnJpdmVyR2Z4LmJlZ2luUGF0aCgpO1xuICAgIHRoaXMucml2ZXJHZngubW92ZVRvKDAsIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSAtIDQpO1xuICAgIHRoaXMucml2ZXJHZngubGluZVRvKGxlZnRCYW5rRW5kLCB0aGlzLndhdGVybGluZVNjcmVlblkgLSA0KTtcbiAgICB0aGlzLnJpdmVyR2Z4LmxpbmVUbyhsZWZ0QmFua0VuZCArIDM2LCB0aGlzLndhdGVybGluZVNjcmVlblkgKyAxMik7XG4gICAgdGhpcy5yaXZlckdmeC5saW5lVG8obGVmdEJhbmtFbmQgKyAyMiwgaCk7XG4gICAgdGhpcy5yaXZlckdmeC5saW5lVG8oMCwgaCk7XG4gICAgdGhpcy5yaXZlckdmeC5jbG9zZVBhdGgoKTtcbiAgICB0aGlzLnJpdmVyR2Z4LmZpbGxQYXRoKCk7XG5cbiAgICB0aGlzLnJpdmVyR2Z4LmxpbmVTdHlsZSgyLCAweDNmMzAyMiwgMC44KTtcbiAgICB0aGlzLnJpdmVyR2Z4LmJlZ2luUGF0aCgpO1xuICAgIHRoaXMucml2ZXJHZngubW92ZVRvKDAsIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSAtIDQpO1xuICAgIHRoaXMucml2ZXJHZngubGluZVRvKGxlZnRCYW5rRW5kLCB0aGlzLndhdGVybGluZVNjcmVlblkgLSA0KTtcbiAgICB0aGlzLnJpdmVyR2Z4LmxpbmVUbyhsZWZ0QmFua0VuZCArIDM2LCB0aGlzLndhdGVybGluZVNjcmVlblkgKyAxMik7XG4gICAgdGhpcy5yaXZlckdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBGYXIgZWFzdGVybiBzaG9yZSBzbG9wZWQgZW1iYW5rbWVudCB1bmRlciB3YXRjaHRvd2VyIC8gZm9ydHJlc3Mgd2FsbHNcbiAgICB0aGlzLnJpdmVyR2Z4LmZpbGxTdHlsZSgweGNhYjY5MywgMC44Mik7XG4gICAgdGhpcy5yaXZlckdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLnJpdmVyR2Z4Lm1vdmVUbyh3LCB0aGlzLndhdGVybGluZVNjcmVlblkgLSAzKTtcbiAgICB0aGlzLnJpdmVyR2Z4LmxpbmVUbyhmYXJCYW5rU3RhcnQsIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSAtIDMpO1xuICAgIHRoaXMucml2ZXJHZngubGluZVRvKGZhckJhbmtTdGFydCAtIDM0LCB0aGlzLndhdGVybGluZVNjcmVlblkgKyAxMik7XG4gICAgdGhpcy5yaXZlckdmeC5saW5lVG8oZmFyQmFua1N0YXJ0IC0gMjAsIGgpO1xuICAgIHRoaXMucml2ZXJHZngubGluZVRvKHcsIGgpO1xuICAgIHRoaXMucml2ZXJHZnguY2xvc2VQYXRoKCk7XG4gICAgdGhpcy5yaXZlckdmeC5maWxsUGF0aCgpO1xuXG4gICAgdGhpcy5yaXZlckdmeC5saW5lU3R5bGUoMS44LCAweDNmMzAyMiwgMC43Mik7XG4gICAgdGhpcy5yaXZlckdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLnJpdmVyR2Z4Lm1vdmVUbyh3LCB0aGlzLndhdGVybGluZVNjcmVlblkgLSAzKTtcbiAgICB0aGlzLnJpdmVyR2Z4LmxpbmVUbyhmYXJCYW5rU3RhcnQsIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSAtIDMpO1xuICAgIHRoaXMucml2ZXJHZngubGluZVRvKGZhckJhbmtTdGFydCAtIDM0LCB0aGlzLndhdGVybGluZVNjcmVlblkgKyAxMik7XG4gICAgdGhpcy5yaXZlckdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBXYXRlcmxpbmUgaW5rIHN0cm9rZSAmIGdlbnRsZSBhbmltYXRlZCB3b29kYmxvY2sgcmlwcGxlc1xuICAgIHRoaXMucml2ZXJHZngubGluZVN0eWxlKDEuNCwgMHgzYjRkNTQsIDAuNTUpO1xuICAgIHRoaXMucml2ZXJHZngubGluZUJldHdlZW4obGVmdEJhbmtFbmQgKyAxNiwgdGhpcy53YXRlcmxpbmVTY3JlZW5ZICsgMywgZmFyQmFua1N0YXJ0IC0gMTYsIHRoaXMud2F0ZXJsaW5lU2NyZWVuWSArIDMpO1xuXG4gICAgdGhpcy5yaXZlckdmeC5saW5lU3R5bGUoMSwgMHgzYjRkNTQsIDAuMzQpO1xuICAgIGNvbnN0IGNoYW5uZWxTcGFuID0gTWF0aC5tYXgoODAsIGZhckJhbmtTdGFydCAtIGxlZnRCYW5rRW5kIC0gNDQpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgOTsgaSsrKSB7XG4gICAgICBjb25zdCByeCA9IGxlZnRCYW5rRW5kICsgMjIgKyAoKGkgKiA1NyArIHRoaXMuc2ltVGltZSAqICgxMiArIHRoaXMud2luZE1zICogMS40KSkgJSBjaGFubmVsU3Bhbik7XG4gICAgICBjb25zdCByeSA9IHRoaXMud2F0ZXJsaW5lU2NyZWVuWSArIDExICsgKGkgJSAzKSAqIDExO1xuICAgICAgdGhpcy5yaXZlckdmeC5saW5lQmV0d2VlbihyeCwgcnksIHJ4ICsgMjYsIHJ5KTtcbiAgICB9XG5cbiAgICAvLyBTY2hlbWF0aWMgZGlzdGFuY2UgdGljayBtYXJrcyBhbG9uZyB3YXRlcmxpbmVcbiAgICB0aGlzLnJpdmVyR2Z4LmxpbmVTdHlsZSgxLjUsIDB4NGEzOTI4LCAwLjcpO1xuICAgIGZvciAobGV0IG0gPSA1MDsgbSA8PSAyNTA7IG0gKz0gNTApIHtcbiAgICAgIGNvbnN0IHN4ID0gdGhpcy5tZXRlcnNUb1NjcmVlblgobSk7XG4gICAgICB0aGlzLnJpdmVyR2Z4LmxpbmVCZXR3ZWVuKHN4LCB0aGlzLndhdGVybGluZVNjcmVlblkgLSA0LCBzeCwgdGhpcy53YXRlcmxpbmVTY3JlZW5ZICsgNik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3V2luZFJpYmJvbnMoKTogdm9pZCB7XG4gICAgdGhpcy53aW5kR2Z4LmNsZWFyKCk7XG4gICAgaWYgKE1hdGguYWJzKHRoaXMud2luZE1zKSA8IDAuMikgcmV0dXJuO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLndhdGVybGluZVNjcmVlblk7XG4gICAgY29uc3QgZGlyID0gTWF0aC5zaWduKHRoaXMud2luZE1zKTtcbiAgICBjb25zdCBzdHJlbmd0aCA9IE1hdGgubWluKDEsIE1hdGguYWJzKHRoaXMud2luZE1zKSAvIDgpO1xuXG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMud2luZFJpYmJvbnMpIHtcbiAgICAgIGNvbnN0IHN4ID0gci54ICogdztcbiAgICAgIGNvbnN0IHN5ID0gci55ICogaDtcbiAgICAgIGNvbnN0IGxlbiA9IHIubGVuZ3RoICogKDAuNyArIHN0cmVuZ3RoICogMC43KTtcbiAgICAgIHRoaXMud2luZEdmeC5saW5lU3R5bGUoMS41LCAweDM0NGQ2Nywgci5hbHBoYSAqICgwLjUgKyBzdHJlbmd0aCAqIDAuNikpO1xuICAgICAgdGhpcy53aW5kR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy53aW5kR2Z4Lm1vdmVUbyhzeCwgc3kpO1xuICAgICAgdGhpcy53aW5kR2Z4LmxpbmVUbyhzeCArIGRpciAqIGxlbiAqIDAuNSwgc3kgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAzICsgci55ICogMTIpICogMyk7XG4gICAgICB0aGlzLndpbmRHZngubGluZVRvKHN4ICsgZGlyICogbGVuLCBzeSk7XG4gICAgICB0aGlzLndpbmRHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgLy8gU21hbGwgYXJyb3doZWFkIHRpcFxuICAgICAgdGhpcy53aW5kR2Z4LmxpbmVCZXR3ZWVuKHN4ICsgZGlyICogbGVuLCBzeSwgc3ggKyBkaXIgKiAobGVuIC0gNiksIHN5IC0gMyk7XG4gICAgICB0aGlzLndpbmRHZngubGluZUJldHdlZW4oc3ggKyBkaXIgKiBsZW4sIHN5LCBzeCArIGRpciAqIChsZW4gLSA2KSwgc3kgKyAzKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdUcmFqZWN0b3J5QXJjKCk6IHZvaWQge1xuICAgIHRoaXMuYXJjR2Z4LmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuYXJtUGhhc2UgPT09ICdzbmFwcGVkJykgcmV0dXJuO1xuXG4gICAgY29uc3QgYXN0cm9sYWJlID0gQVNUUk9MQUJFX1RJRVJTW01hdGgubWluKHRoaXMudXBncmFkZXMuYXN0cm9sYWJlVGllciwgQVNUUk9MQUJFX1RJRVJTLmxlbmd0aCAtIDEpXTtcbiAgICBjb25zdCBvdmVybG9hZGVkID0gaXNPdmVybG9hZGVkKHRoaXMucGFyYW1zLCB0aGlzLnVwZ3JhZGVzKTtcblxuICAgIC8vIEVmZmVjdGl2ZSB3aW5kIHZpc2liaWxpdHkgc2NhbGVzIHdpdGggYXN0cm9sYWJlIHRpZXJcbiAgICBjb25zdCBzaG93bldpbmQgPSB0aGlzLndpbmRNcyAqIGFzdHJvbGFiZS53aW5kU2lnaHQ7XG4gICAgY29uc3QgcHJlZCA9IHByZWRpY3RUcmFqZWN0b3J5KHRoaXMucGFyYW1zLCB0aGlzLnVwZ3JhZGVzLCBzaG93bldpbmQsIHRoaXMuc3RhZ2UuZHJhZ0ZhY3RvciwgMC4wOSk7XG5cbiAgICAvLyBBcmMgbGVuZ3RoIHZpc2libGUgYmVmb3JlIGZvZyBmYWRlcyBpdCBvdXRcbiAgICBjb25zdCBmb2dQZW5hbHR5ID0gdGhpcy5zdGFnZS5mb2dEZW5zaXR5ICogKDEgLSBhc3Ryb2xhYmUuYXJjQ2xhcml0eSAqIDAuNzIpO1xuICAgIGNvbnN0IG1heFZpc2libGVGcmFjdGlvbiA9IFBoYXNlci5NYXRoLkNsYW1wKGFzdHJvbGFiZS5hcmNDbGFyaXR5IC0gZm9nUGVuYWx0eSAqIDAuNDUsIDAuMzQsIDEuMCk7XG4gICAgY29uc3QgdG90YWxQdHMgPSBwcmVkLnBvaW50cy5sZW5ndGg7XG4gICAgY29uc3QgdmlzaWJsZVB0cyA9IE1hdGgubWF4KDQsIE1hdGguZmxvb3IodG90YWxQdHMgKiBtYXhWaXNpYmxlRnJhY3Rpb24pKTtcblxuICAgIGNvbnN0IGFyY0NvbG9yID0gb3ZlcmxvYWRlZCA/IDB4YjUyYTJhIDogMHhiNTM3MmE7XG5cbiAgICAvLyBEcmF3IGNsZWFuIHdvb2RibG9jayBkYXNoZWQgcGFyYWJvbGljIGFyY1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdmlzaWJsZVB0cyAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IHByZWQucG9pbnRzW2ldO1xuICAgICAgY29uc3QgYiA9IHByZWQucG9pbnRzW2kgKyAxXTtcbiAgICAgIGNvbnN0IGZyYWMgPSBpIC8gTWF0aC5tYXgoMSwgdmlzaWJsZVB0cyAtIDEpO1xuICAgICAgY29uc3QgYWxwaGEgPSAob3ZlcmxvYWRlZCA/IDAuNDUgOiAwLjg1KSAqICgxIC0gZnJhYyAqICgxIC0gbWF4VmlzaWJsZUZyYWN0aW9uKSAqIDAuODUpO1xuICAgICAgaWYgKGkgJSAyID09PSAwKSB7XG4gICAgICAgIHRoaXMuYXJjR2Z4LmxpbmVTdHlsZSgyLjIsIGFyY0NvbG9yLCBhbHBoYSk7XG4gICAgICAgIHRoaXMuYXJjR2Z4LmxpbmVCZXR3ZWVuKFxuICAgICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5YKGEueCksXG4gICAgICAgICAgdGhpcy5tZXRlcnNUb1NjcmVlblkoYS55KSxcbiAgICAgICAgICB0aGlzLm1ldGVyc1RvU2NyZWVuWChiLngpLFxuICAgICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5ZKGIueSlcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEcmF3IGFwZXggY29tcGFzcyBwaXAgaWYgdmlzaWJsZVxuICAgIGNvbnN0IGFwZXhTeCA9IHRoaXMubWV0ZXJzVG9TY3JlZW5YKHByZWQuYXBleFgpO1xuICAgIGNvbnN0IGFwZXhTeSA9IHRoaXMubWV0ZXJzVG9TY3JlZW5ZKHByZWQuYXBleFkpO1xuICAgIGlmIChhcGV4U3kgPiA0OCkge1xuICAgICAgdGhpcy5hcmNHZnguZmlsbFN0eWxlKDB4MjQxYzE1LCAwLjY1KTtcbiAgICAgIHRoaXMuYXJjR2Z4LmZpbGxDaXJjbGUoYXBleFN4LCBhcGV4U3ksIDMpO1xuICAgIH1cblxuICAgIC8vIERyYXcgbGFuZGluZyByZXRpY2xlIHdoZW4gYXJjIHJlYWNoZXMgY2xvc2UgdG8gZnVsbCB2aXNpYmlsaXR5XG4gICAgaWYgKG1heFZpc2libGVGcmFjdGlvbiA+PSAwLjc4ICYmICFvdmVybG9hZGVkKSB7XG4gICAgICBjb25zdCBseCA9IHRoaXMubWV0ZXJzVG9TY3JlZW5YKHByZWQubGFuZGluZ1gpO1xuICAgICAgY29uc3QgbHkgPSB0aGlzLndhdGVybGluZVNjcmVlblk7XG4gICAgICB0aGlzLmFyY0dmeC5saW5lU3R5bGUoMS44LCAweGI1MzcyYSwgMC43NSk7XG4gICAgICB0aGlzLmFyY0dmeC5zdHJva2VDaXJjbGUobHgsIGx5LCA3KTtcbiAgICAgIHRoaXMuYXJjR2Z4LmxpbmVCZXR3ZWVuKGx4IC0gMTEsIGx5LCBseCArIDExLCBseSk7XG4gICAgICB0aGlzLmFyY0dmeC5saW5lQmV0d2VlbihseCwgbHkgLSAxMSwgbHgsIGx5ICsgMTEpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RyZWJ1Y2hldE1lY2hhbmlzbSgpOiB2b2lkIHtcbiAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5jbGVhcigpO1xuICAgIGNvbnN0IGZyYW1lU2NhbGUgPSB0aGlzLnRyZWJ1Y2hldEZyYW1lLnNjYWxlWDtcbiAgICAvLyBGdWxjcnVtIGF4bGUgaHViIHNpdHMgbmVhciB0b3AgYXBleCBvZiB0cmVidWNoZXRfZnJhbWUucG5nICh5PTE3MCBpbiA1MTJweCB0ZXh0dXJlLCBvcmlnaW5ZPTAuOTIgLT4gNDcxcHgpXG4gICAgY29uc3QgcGl2b3RYID0gdGhpcy50cmVidWNoZXRGcmFtZS54O1xuICAgIGNvbnN0IHBpdm90WSA9IHRoaXMudHJlYnVjaGV0RnJhbWUueSAtICg0NzEgLSAxNzApICogZnJhbWVTY2FsZTtcblxuICAgIGNvbnN0IGxvbmdBcm1MZW4gPSAxOTUgKiBmcmFtZVNjYWxlO1xuICAgIGNvbnN0IHNob3J0QXJtTGVuID0gNzIgKiBmcmFtZVNjYWxlO1xuXG4gICAgY29uc3QgY29zID0gTWF0aC5jb3ModGhpcy5hcm1BbmdsZVJhZCk7XG4gICAgY29uc3Qgc2luID0gTWF0aC5zaW4odGhpcy5hcm1BbmdsZVJhZCk7XG4gICAgY29uc3QgdGlwWCA9IHBpdm90WCArIGNvcyAqIGxvbmdBcm1MZW47XG4gICAgY29uc3QgdGlwWSA9IHBpdm90WSArIHNpbiAqIGxvbmdBcm1MZW47XG4gICAgY29uc3QgY3dQaXZvdFggPSBwaXZvdFggLSBjb3MgKiBzaG9ydEFybUxlbjtcbiAgICBjb25zdCBjd1Bpdm90WSA9IHBpdm90WSAtIHNpbiAqIHNob3J0QXJtTGVuO1xuXG4gICAgY29uc3Qgb3ZlcmxvYWRlZCA9IGlzT3ZlcmxvYWRlZCh0aGlzLnBhcmFtcywgdGhpcy51cGdyYWRlcyk7XG4gICAgY29uc3QgYXJtVGllciA9IHRoaXMudXBncmFkZXMuYXJtVGllcjtcbiAgICBjb25zdCBiZWFtQ29sb3JzID0gWzB4OGM2MjM5LCAweDZlNTQzYiwgMHg3YTU0MjksIDB4NGUzNzIzXTtcbiAgICBjb25zdCBiYW5kQ29sb3JzID0gWzB4M2IyYzIwLCAweDQ4NGQ1MiwgMHhiNTg2MzYsIDB4YjUzNzJhXTtcbiAgICBjb25zdCBiZWFtQ29sb3IgPSBvdmVybG9hZGVkID8gMHhiNTJhMmEgOiBiZWFtQ29sb3JzW01hdGgubWluKGFybVRpZXIsIGJlYW1Db2xvcnMubGVuZ3RoIC0gMSldO1xuICAgIGNvbnN0IGJlYW1XaWR0aCA9IE1hdGgubWF4KDQsICgxMCArIGFybVRpZXIgKiAyLjUpICogZnJhbWVTY2FsZSk7XG5cbiAgICAvLyBUaHJvd2luZyBiZWFtXG4gICAgdGhpcy50cmVidWNoZXRBcm1HZngubGluZVN0eWxlKGJlYW1XaWR0aCArIDIsIDB4MjQxYzE1LCAxKTtcbiAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5saW5lQmV0d2Vlbihjd1Bpdm90WCwgY3dQaXZvdFksIHRpcFgsIHRpcFkpO1xuICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVTdHlsZShiZWFtV2lkdGgsIGJlYW1Db2xvciwgMSk7XG4gICAgdGhpcy50cmVidWNoZXRBcm1HZngubGluZUJldHdlZW4oY3dQaXZvdFgsIGN3UGl2b3RZLCB0aXBYLCB0aXBZKTtcblxuICAgIC8vIE1ldGFsIHJlaW5mb3JjZW1lbnQgYmFuZHMgZm9yIHVwZ3JhZGVkIGFybXNcbiAgICBpZiAoYXJtVGllciA+PSAxKSB7XG4gICAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5saW5lU3R5bGUoYmVhbVdpZHRoICsgMywgYmFuZENvbG9yc1thcm1UaWVyXSwgMSk7XG4gICAgICBmb3IgKGNvbnN0IGZyYWMgb2YgWzAuMjIsIDAuNTVdKSB7XG4gICAgICAgIGNvbnN0IGJ4ID0gUGhhc2VyLk1hdGguTGluZWFyKHBpdm90WCwgdGlwWCwgZnJhYyk7XG4gICAgICAgIGNvbnN0IGJ5ID0gUGhhc2VyLk1hdGguTGluZWFyKHBpdm90WSwgdGlwWSwgZnJhYyk7XG4gICAgICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVCZXR3ZWVuKGJ4IC0gY29zICogMywgYnkgLSBzaW4gKiAzLCBieCArIGNvcyAqIDMsIGJ5ICsgc2luICogMyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSGFuZ2luZyBDb3VudGVyd2VpZ2h0IEJveCAoc2NhbGVzIHZpc3VhbGx5IHdpdGggbWFzc0tnKVxuICAgIGNvbnN0IGN3UmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcCgodGhpcy5wYXJhbXMubWFzc0tnIC0gMTUwKSAvIDIwNTAsIDAsIDEpO1xuICAgIGNvbnN0IGN3VyA9IE1hdGgubWF4KDEyLCAoMjQgKyBjd1JhdGlvICogMjQpICogZnJhbWVTY2FsZSAqIDEuNCk7XG4gICAgY29uc3QgY3dIID0gTWF0aC5tYXgoMTIsICgyMiArIGN3UmF0aW8gKiAyMikgKiBmcmFtZVNjYWxlICogMS40KTtcbiAgICBjb25zdCBoYW5nZXJMZW4gPSBNYXRoLm1heCgxMCwgMjYgKiBmcmFtZVNjYWxlKTtcbiAgICBjb25zdCBib3hUb3BZID0gY3dQaXZvdFkgKyBoYW5nZXJMZW47XG5cbiAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5saW5lU3R5bGUoMiwgMHgyNDFjMTUsIDEpO1xuICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVCZXR3ZWVuKGN3UGl2b3RYLCBjd1Bpdm90WSwgY3dQaXZvdFgsIGJveFRvcFkpO1xuICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmZpbGxTdHlsZShvdmVybG9hZGVkID8gMHhjNDQ4M2EgOiAweDdkNWEzOCwgMSk7XG4gICAgdGhpcy50cmVidWNoZXRBcm1HZnguZmlsbFJlY3QoY3dQaXZvdFggLSBjd1cgLyAyLCBib3hUb3BZLCBjd1csIGN3SCk7XG4gICAgdGhpcy50cmVidWNoZXRBcm1HZnguc3Ryb2tlUmVjdChjd1Bpdm90WCAtIGN3VyAvIDIsIGJveFRvcFksIGN3VywgY3dIKTtcbiAgICAvLyBDcm9zcy1icmFjZSBvbiBjb3VudGVyd2VpZ2h0IGJveFxuICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVTdHlsZSgxLCAweDI0MWMxNSwgMC43KTtcbiAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5saW5lQmV0d2Vlbihjd1Bpdm90WCAtIGN3VyAvIDIsIGJveFRvcFksIGN3UGl2b3RYICsgY3dXIC8gMiwgYm94VG9wWSArIGN3SCk7XG4gICAgdGhpcy50cmVidWNoZXRBcm1HZngubGluZUJldHdlZW4oY3dQaXZvdFggKyBjd1cgLyAyLCBib3hUb3BZLCBjd1Bpdm90WCAtIGN3VyAvIDIsIGJveFRvcFkgKyBjd0gpO1xuXG4gICAgLy8gRHluYW1pYyBSb3BlIFNsaW5nICh2aXNpYmxlIGxlbmd0aCBzY2FsZXMgd2l0aCBwYXJhbXMuc2xpbmdNKVxuICAgIGNvbnN0IHNsaW5nUHggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnBhcmFtcy5zbGluZ00gKiAyMiAqIGZyYW1lU2NhbGUsIDE2LCAxMTApO1xuICAgIGlmICh0aGlzLmFybVBoYXNlID09PSAnaWRsZScgfHwgdGhpcy5hcm1QaGFzZSA9PT0gJ3N3aW5nJyB8fCB0aGlzLmFybVBoYXNlID09PSAnc25hcHBlZCcpIHtcbiAgICAgIGNvbnN0IHBvdWNoWCA9IHRoaXMuYXJtUGhhc2UgPT09ICdpZGxlJyA/IHRpcFggLSBzbGluZ1B4ICogMC41NSA6IHRpcFggLSBjb3MgKiBzbGluZ1B4ICogMC42O1xuICAgICAgY29uc3QgcG91Y2hZID1cbiAgICAgICAgdGhpcy5hcm1QaGFzZSA9PT0gJ2lkbGUnXG4gICAgICAgICAgPyBNYXRoLm1pbih0aGlzLndhdGVybGluZVNjcmVlblkgLSA0LCB0aXBZICsgc2xpbmdQeCAqIDAuOClcbiAgICAgICAgICA6IHRpcFkgLSBzaW4gKiBzbGluZ1B4ICogMC42O1xuICAgICAgdGhpcy50cmVidWNoZXRBcm1HZngubGluZVN0eWxlKDIsIDB4NGEzODI2LCAwLjk1KTtcbiAgICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVCZXR3ZWVuKHRpcFgsIHRpcFksIHBvdWNoWCwgcG91Y2hZKTtcbiAgICAgIC8vIFN0b25lIHNlYXRlZCBpbiBzbGluZyBwb3VjaFxuICAgICAgdGhpcy50cmVidWNoZXRBcm1HZnguZmlsbFN0eWxlKDB4N2M3MjY0LCAxKTtcbiAgICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVTdHlsZSgxLjUsIDB4MjQxYzE1LCAxKTtcbiAgICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmZpbGxDaXJjbGUocG91Y2hYLCBwb3VjaFksIE1hdGgubWF4KDQsIDEwICogZnJhbWVTY2FsZSkpO1xuICAgICAgdGhpcy50cmVidWNoZXRBcm1HZnguc3Ryb2tlQ2lyY2xlKHBvdWNoWCwgcG91Y2hZLCBNYXRoLm1heCg0LCAxMCAqIGZyYW1lU2NhbGUpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gV2hpcHBlZCBsb29zZSBzbGluZyByb3BlIHRyYWlsaW5nIGZyb20gdGlwXG4gICAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5saW5lU3R5bGUoMS44LCAweDRhMzgyNiwgMC44KTtcbiAgICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVCZXR3ZWVuKHRpcFgsIHRpcFksIHRpcFggKyBzbGluZ1B4ICogMC42NSwgdGlwWSAtIHNsaW5nUHggKiAwLjI1KTtcbiAgICB9XG5cbiAgICAvLyBCcm9uemUgZnVsY3J1bSBjYXBcbiAgICB0aGlzLnRyZWJ1Y2hldEFybUdmeC5maWxsU3R5bGUoMHg5YzZiMzAsIDEpO1xuICAgIHRoaXMudHJlYnVjaGV0QXJtR2Z4LmxpbmVTdHlsZSgyLCAweDI0MWMxNSwgMSk7XG4gICAgdGhpcy50cmVidWNoZXRBcm1HZnguZmlsbENpcmNsZShwaXZvdFgsIHBpdm90WSwgTWF0aC5tYXgoNCwgMTIgKiBmcmFtZVNjYWxlKSk7XG4gICAgdGhpcy50cmVidWNoZXRBcm1HZnguc3Ryb2tlQ2lyY2xlKHBpdm90WCwgcGl2b3RZLCBNYXRoLm1heCg0LCAxMiAqIGZyYW1lU2NhbGUpKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RyYWlscygpOiB2b2lkIHtcbiAgICB0aGlzLnRyYWlsR2Z4LmNsZWFyKCk7XG5cbiAgICAvLyBQcmV2aW91cyBzaG90IGdob3N0IGluayBjdXJ2ZSBmb3IgaXRlcmF0aXZlIGVuZ2luZWVyaW5nIGNhbGlicmF0aW9uXG4gICAgaWYgKHRoaXMubGFzdFNob3RUcmFpbC5sZW5ndGggPiAyKSB7XG4gICAgICB0aGlzLnRyYWlsR2Z4LmxpbmVTdHlsZSgxLjUsIDB4NTk0NzM2LCAwLjM0KTtcbiAgICAgIHRoaXMudHJhaWxHZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnRyYWlsR2Z4Lm1vdmVUbyhcbiAgICAgICAgdGhpcy5tZXRlcnNUb1NjcmVlblgodGhpcy5sYXN0U2hvdFRyYWlsWzBdLngpLFxuICAgICAgICB0aGlzLm1ldGVyc1RvU2NyZWVuWSh0aGlzLmxhc3RTaG90VHJhaWxbMF0ueSlcbiAgICAgICk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHRoaXMubGFzdFNob3RUcmFpbC5sZW5ndGg7IGkgKz0gMikge1xuICAgICAgICB0aGlzLnRyYWlsR2Z4LmxpbmVUbyhcbiAgICAgICAgICB0aGlzLm1ldGVyc1RvU2NyZWVuWCh0aGlzLmxhc3RTaG90VHJhaWxbaV0ueCksXG4gICAgICAgICAgdGhpcy5tZXRlcnNUb1NjcmVlblkodGhpcy5sYXN0U2hvdFRyYWlsW2ldLnkpXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICB0aGlzLnRyYWlsR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgcHJvamVjdGlsZSBjcmlzcCBpbmsgdHJhaWxcbiAgICBpZiAodGhpcy5wcm9qZWN0aWxlVHJhaWwubGVuZ3RoID4gMikge1xuICAgICAgdGhpcy50cmFpbEdmeC5saW5lU3R5bGUoMi41LCAweDI0MWMxNSwgMC43Mik7XG4gICAgICB0aGlzLnRyYWlsR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy50cmFpbEdmeC5tb3ZlVG8oXG4gICAgICAgIHRoaXMubWV0ZXJzVG9TY3JlZW5YKHRoaXMucHJvamVjdGlsZVRyYWlsWzBdLngpLFxuICAgICAgICB0aGlzLm1ldGVyc1RvU2NyZWVuWSh0aGlzLnByb2plY3RpbGVUcmFpbFswXS55KVxuICAgICAgKTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgdGhpcy5wcm9qZWN0aWxlVHJhaWwubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgdGhpcy50cmFpbEdmeC5saW5lVG8oXG4gICAgICAgICAgdGhpcy5tZXRlcnNUb1NjcmVlblgodGhpcy5wcm9qZWN0aWxlVHJhaWxbaV0ueCksXG4gICAgICAgICAgdGhpcy5tZXRlcnNUb1NjcmVlblkodGhpcy5wcm9qZWN0aWxlVHJhaWxbaV0ueSlcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudHJhaWxHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0ZvZygpOiB2b2lkIHtcbiAgICB0aGlzLmZvZ0dmeC5jbGVhcigpO1xuICAgIGlmICh0aGlzLnN0YWdlLmZvZ0RlbnNpdHkgPD0gMC4wMikgcmV0dXJuO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLndhdGVybGluZVNjcmVlblk7XG4gICAgY29uc3QgZCA9IHRoaXMuc3RhZ2UuZm9nRGVuc2l0eTtcblxuICAgIC8vIFNvZnQgZHJpZnRpbmcgdHJhbnNsdWNlbnQgcGFyY2htZW50IG1pc3QgYmFuZHMgb3ZlciB0aGUgbWlkLXJpdmVyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IGRyaWZ0ID0gTWF0aC5zaW4odGhpcy5zaW1UaW1lICogKDAuMjggKyBpICogMC4wOSkgKyBpICogMi4xKSAqIDM1O1xuICAgICAgY29uc3QgYmFuZFggPSB3ICogKDAuMzYgKyBpICogMC4xNCkgKyBkcmlmdDtcbiAgICAgIGNvbnN0IGJhbmRZID0gaCAqICgwLjU4ICsgKGkgJSAyKSAqIDAuMTgpO1xuICAgICAgY29uc3QgYmFuZFcgPSB3ICogMC4zNDtcbiAgICAgIGNvbnN0IGJhbmRIID0gNDIgKyBpICogMTY7XG4gICAgICB0aGlzLmZvZ0dmeC5maWxsU3R5bGUoMHhmNGU3Y2QsIGQgKiAwLjMyKTtcbiAgICAgIHRoaXMuZm9nR2Z4LmZpbGxFbGxpcHNlKGJhbmRYLCBiYW5kWSwgYmFuZFcsIGJhbmRIKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdQYXJ0aWNsZXMoKTogdm9pZCB7XG4gICAgdGhpcy5meEdmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhcnRpY2xlcykge1xuICAgICAgY29uc3QgYWxwaGEgPSBwLmFscGhhICogKDEgLSBwLmxpZmUgLyBwLm1heExpZmUpO1xuICAgICAgdGhpcy5meEdmeC5maWxsU3R5bGUocC5jb2xvciwgYWxwaGEpO1xuICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKHAueCwgcC55LCBwLnNpemUpO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEFSTV9USUVSUywgU0xJTkdfVElFUlMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgVHJlYnVjaGV0UGFyYW1zLCBVcGdyYWRlU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEdSQVZJVFkgPSA5LjgxOyAvLyBtL3NeMlxuZXhwb3J0IGNvbnN0IFBST0pFQ1RJTEVfTUFTU19LRyA9IDQ1OyAvLyBIaXN0b3JpY2FsIGdyYW5pdGUgc2llZ2Ugc3RvbmVcbmV4cG9ydCBjb25zdCBDT1VOVEVSV0VJR0hUX0RST1BfTSA9IDguNTsgLy8gRWZmZWN0aXZlIGxldmVyLWNvdXBsZWQgZHJvcCBlbmVyZ3kgaGVpZ2h0XG5leHBvcnQgY29uc3QgUkVMRUFTRV9PUklHSU5fWF9NID0gMi41OyAvLyBIb3Jpem9udGFsIG9mZnNldCBmcm9tIGZ1bGNydW0gYXQgcmVsZWFzZVxuZXhwb3J0IGNvbnN0IFJFTEVBU0VfT1JJR0lOX1lfTSA9IDExLjU7IC8vIEhlaWdodCBhYm92ZSByaXZlciBsZXZlbCBhdCByZWxlYXNlXG5cbmV4cG9ydCBpbnRlcmZhY2UgVHJhamVjdG9yeVBvaW50IHtcbiAgeDogbnVtYmVyOyAvLyBtZXRlcnNcbiAgeTogbnVtYmVyOyAvLyBtZXRlcnMgYWJvdmUgcml2ZXJcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgdDogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0QXJtTWF4S2codXBncmFkZXM6IFVwZ3JhZGVTdGF0ZSk6IG51bWJlciB7XG4gIGNvbnN0IHRpZXIgPSBBUk1fVElFUlNbTWF0aC5taW4odXBncmFkZXMuYXJtVGllciwgQVJNX1RJRVJTLmxlbmd0aCAtIDEpXTtcbiAgcmV0dXJuIHRpZXIubWF4S2c7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc092ZXJsb2FkZWQocGFyYW1zOiBUcmVidWNoZXRQYXJhbXMsIHVwZ3JhZGVzOiBVcGdyYWRlU3RhdGUpOiBib29sZWFuIHtcbiAgcmV0dXJuIHBhcmFtcy5tYXNzS2cgPiBnZXRBcm1NYXhLZyh1cGdyYWRlcyk7XG59XG5cbi8qKlxuICogQ29tcHV0ZXMgaW5pdGlhbCBwcm9qZWN0aWxlIGxhdW5jaCBzcGVlZCAobS9zKSBmcm9tIGNvdW50ZXJ3ZWlnaHQgbWFzcyxcbiAqIHNsaW5nIGxlbmd0aCB3aGlwIGxldmVyYWdlLCBhbmQgc2xpbmcgdXBncmFkZSBlZmZpY2llbmN5LlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUxhdW5jaFNwZWVkKHBhcmFtczogVHJlYnVjaGV0UGFyYW1zLCB1cGdyYWRlczogVXBncmFkZVN0YXRlKTogbnVtYmVyIHtcbiAgY29uc3Qgc2xpbmdUaWVyID0gU0xJTkdfVElFUlNbTWF0aC5taW4odXBncmFkZXMuc2xpbmdUaWVyLCBTTElOR19USUVSUy5sZW5ndGggLSAxKV07XG4gIC8vIExvbmdlciBzbGluZyBpbmNyZWFzZXMgdGlwIHNwZWVkIHZpYSB3aGlwIGxldmVyYWdlIHdpdGggcmVhbGlzdGljIGRpbWluaXNoaW5nIHJldHVybnNcbiAgY29uc3Qgc2xpbmdGYWN0b3IgPSAwLjcyICsgMC4xNDUgKiBNYXRoLnNxcnQoTWF0aC5tYXgoMS41LCBwYXJhbXMuc2xpbmdNKSk7XG4gIC8vIEVmZmVjdGl2ZSBlbmVyZ3kgY29udmVyc2lvbiBmcm9tIGdyYXZpdGF0aW9uYWwgcG90ZW50aWFsIGVuZXJneSBvZiBjb3VudGVyd2VpZ2h0XG4gIGNvbnN0IHBvdGVudGlhbEVuZXJneSA9IHBhcmFtcy5tYXNzS2cgKiBHUkFWSVRZICogQ09VTlRFUldFSUdIVF9EUk9QX007XG4gIGNvbnN0IGVmZmVjdGl2ZUluZXJ0aWEgPSAyMiArIDAuMDE0ICogcGFyYW1zLm1hc3NLZztcbiAgY29uc3QgYmFzZUVmZmljaWVuY3kgPSAwLjU2ICogc2xpbmdGYWN0b3IgKiBzbGluZ1RpZXIuZWZmaWNpZW5jeUJvbnVzO1xuICBjb25zdCBzcGVlZCA9IE1hdGguc3FydCgoMiAqIGJhc2VFZmZpY2llbmN5ICogcG90ZW50aWFsRW5lcmd5KSAvIGVmZmVjdGl2ZUluZXJ0aWEpO1xuICByZXR1cm4gc3BlZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlSW5pdGlhbFZlbG9jaXR5KFxuICBwYXJhbXM6IFRyZWJ1Y2hldFBhcmFtcyxcbiAgdXBncmFkZXM6IFVwZ3JhZGVTdGF0ZVxuKTogeyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBzcGVlZDogbnVtYmVyIH0ge1xuICBjb25zdCBzcGVlZCA9IGNvbXB1dGVMYXVuY2hTcGVlZChwYXJhbXMsIHVwZ3JhZGVzKTtcbiAgY29uc3QgcmFkID0gKHBhcmFtcy5hbmdsZURlZyAqIE1hdGguUEkpIC8gMTgwO1xuICByZXR1cm4ge1xuICAgIHZ4OiBzcGVlZCAqIE1hdGguY29zKHJhZCksXG4gICAgdnk6IHNwZWVkICogTWF0aC5zaW4ocmFkKSxcbiAgICBzcGVlZCxcbiAgfTtcbn1cblxuLyoqXG4gKiBTdGVwcyBhIHByb2plY3RpbGUgZm9yd2FyZCBieSBkdCBzZWNvbmRzIHVuZGVyIGdyYXZpdHksIHF1YWRyYXRpYyBhaXIgZHJhZywgYW5kIHdpbmQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzdGVwUHJvamVjdGlsZShcbiAgc3RhdGU6IFRyYWplY3RvcnlQb2ludCxcbiAgZHQ6IG51bWJlcixcbiAgd2luZE1zOiBudW1iZXIsXG4gIGRyYWdGYWN0b3I6IG51bWJlclxuKTogVHJhamVjdG9yeVBvaW50IHtcbiAgY29uc3QgcmVsVnggPSBzdGF0ZS52eCAtIHdpbmRNcztcbiAgY29uc3QgcmVsVnkgPSBzdGF0ZS52eTtcbiAgY29uc3QgcmVsU3BlZWQgPSBNYXRoLmh5cG90KHJlbFZ4LCByZWxWeSk7XG5cbiAgY29uc3QgYXggPSAtZHJhZ0ZhY3RvciAqIHJlbFNwZWVkICogcmVsVng7XG4gIGNvbnN0IGF5ID0gLUdSQVZJVFkgLSBkcmFnRmFjdG9yICogcmVsU3BlZWQgKiByZWxWeTtcblxuICAvLyBTZW1pLWltcGxpY2l0IEV1bGVyIChzeW1wbGVjdGljKSBmb3IgY3Jpc3AsIHN0YWJsZSBhcmNzXG4gIGNvbnN0IHZ4ID0gc3RhdGUudnggKyBheCAqIGR0O1xuICBjb25zdCB2eSA9IHN0YXRlLnZ5ICsgYXkgKiBkdDtcbiAgY29uc3QgeCA9IHN0YXRlLnggKyB2eCAqIGR0O1xuICBjb25zdCB5ID0gc3RhdGUueSArIHZ5ICogZHQ7XG5cbiAgcmV0dXJuIHsgeCwgeSwgdngsIHZ5LCB0OiBzdGF0ZS50ICsgZHQgfTtcbn1cblxuLyoqXG4gKiBHZW5lcmF0ZXMgZnVsbCBwcmVkaWN0ZWQgdHJhamVjdG9yeSBwb2ludHMgdW50aWwgeSA8PSAwIChyaXZlciBzdXJmYWNlKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHByZWRpY3RUcmFqZWN0b3J5KFxuICBwYXJhbXM6IFRyZWJ1Y2hldFBhcmFtcyxcbiAgdXBncmFkZXM6IFVwZ3JhZGVTdGF0ZSxcbiAgd2luZE1zOiBudW1iZXIsXG4gIGRyYWdGYWN0b3I6IG51bWJlcixcbiAgc2FtcGxlU3RlcFMgPSAwLjA4XG4pOiB7IHBvaW50czogVHJhamVjdG9yeVBvaW50W107IGxhbmRpbmdYOiBudW1iZXI7IGFwZXhZOiBudW1iZXI7IGFwZXhYOiBudW1iZXIgfSB7XG4gIGNvbnN0IHsgdngsIHZ5IH0gPSBjb21wdXRlSW5pdGlhbFZlbG9jaXR5KHBhcmFtcywgdXBncmFkZXMpO1xuICBsZXQgY3VyOiBUcmFqZWN0b3J5UG9pbnQgPSB7XG4gICAgeDogUkVMRUFTRV9PUklHSU5fWF9NLFxuICAgIHk6IFJFTEVBU0VfT1JJR0lOX1lfTSxcbiAgICB2eCxcbiAgICB2eSxcbiAgICB0OiAwLFxuICB9O1xuXG4gIGNvbnN0IHBvaW50czogVHJhamVjdG9yeVBvaW50W10gPSBbY3VyXTtcbiAgbGV0IGFwZXhZID0gY3VyLnk7XG4gIGxldCBhcGV4WCA9IGN1ci54O1xuICBjb25zdCBzdWJEdCA9IDEgLyAxMjA7XG4gIGxldCBhY2N1bSA9IDA7XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDAwOyBpKyspIHtcbiAgICBjb25zdCBwcmV2ID0gY3VyO1xuICAgIGN1ciA9IHN0ZXBQcm9qZWN0aWxlKGN1ciwgc3ViRHQsIHdpbmRNcywgZHJhZ0ZhY3Rvcik7XG4gICAgaWYgKGN1ci55ID4gYXBleFkpIHtcbiAgICAgIGFwZXhZID0gY3VyLnk7XG4gICAgICBhcGV4WCA9IGN1ci54O1xuICAgIH1cbiAgICBhY2N1bSArPSBzdWJEdDtcbiAgICBpZiAoY3VyLnkgPD0gMCkge1xuICAgICAgLy8gSW50ZXJwb2xhdGUgZXhhY3Qgd2F0ZXJsaW5lIGludGVyc2VjdGlvblxuICAgICAgY29uc3QgZnJhYyA9IHByZXYueSAvIE1hdGgubWF4KDAuMDAwMSwgcHJldi55IC0gY3VyLnkpO1xuICAgICAgY29uc3QgbGFuZFggPSBwcmV2LnggKyAoY3VyLnggLSBwcmV2LngpICogZnJhYztcbiAgICAgIHBvaW50cy5wdXNoKHsgeDogbGFuZFgsIHk6IDAsIHZ4OiBjdXIudngsIHZ5OiBjdXIudnksIHQ6IHByZXYudCArIHN1YkR0ICogZnJhYyB9KTtcbiAgICAgIHJldHVybiB7IHBvaW50cywgbGFuZGluZ1g6IGxhbmRYLCBhcGV4WSwgYXBleFggfTtcbiAgICB9XG4gICAgaWYgKGFjY3VtID49IHNhbXBsZVN0ZXBTKSB7XG4gICAgICBwb2ludHMucHVzaChjdXIpO1xuICAgICAgYWNjdW0gPSAwO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7IHBvaW50cywgbGFuZGluZ1g6IGN1ci54LCBhcGV4WSwgYXBleFggfTtcbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSwgZGVsZXRlU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IFNUQUdFUyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBTYXZlRGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgY3VycmVudFN0YWdlSW5kZXg6IDAsXG4gIHVubG9ja2VkU3RhZ2VJbmRleDogMCxcbiAgZW5naW5lZXJpbmdQb2ludHM6IDAsXG4gIHRvdGFsU2NvcmU6IDAsXG4gIHVwZ3JhZGVzOiB7XG4gICAgYXJtVGllcjogMCxcbiAgICBhc3Ryb2xhYmVUaWVyOiAwLFxuICAgIHNsaW5nVGllcjogMCxcbiAgfSxcbiAgc2VlbldpemFyZHM6IFtdLFxuICB0dXRvcmlhbENvbXBsZXRlZDogZmFsc2UsXG59O1xuXG5jb25zdCBTQVZFX0tFWSA9ICd4aWFuZ3lhbmdfbGFiX3NhdmVfdjEnO1xuY29uc3QgSElHSF9TQ09SRV9LRVkgPSAneGlhbmd5YW5nX2xhYl9oaWdoX3Njb3JlJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGh5ZHJhdGVTYXZlKCk6IFByb21pc2U8eyBzYXZlOiBTYXZlRGF0YTsgaGFzRXhpc3RpbmdQcm9ncmVzczogYm9vbGVhbjsgaGlnaFNjb3JlOiBudW1iZXIgfT4ge1xuICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlRGF0YT4gfCBudWxsPihTQVZFX0tFWSwgbnVsbCk7XG4gIGNvbnN0IGhpZ2hTY29yZVJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KEhJR0hfU0NPUkVfS0VZLCAwKTtcbiAgY29uc3QgaGlnaFNjb3JlID0gTnVtYmVyLmlzRmluaXRlKGhpZ2hTY29yZVJhdykgPyBoaWdoU2NvcmVSYXcgOiAwO1xuXG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHsgc2F2ZTogc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSksIGhhc0V4aXN0aW5nUHJvZ3Jlc3M6IGZhbHNlLCBoaWdoU2NvcmUgfTtcbiAgfVxuXG4gIGNvbnN0IG1heFN0YWdlID0gU1RBR0VTLmxlbmd0aCAtIDE7XG4gIGNvbnN0IGNsYW1wSW50ID0gKHY6IHVua25vd24sIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlciwgZmFsbGJhY2s6IG51bWJlcik6IG51bWJlciA9PiB7XG4gICAgY29uc3QgbiA9IHR5cGVvZiB2ID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLmZsb29yKHYpIDogZmFsbGJhY2s7XG4gICAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCBuKSk7XG4gIH07XG5cbiAgY29uc3QgdSA9IChyYXcudXBncmFkZXMgJiYgdHlwZW9mIHJhdy51cGdyYWRlcyA9PT0gJ29iamVjdCcgPyByYXcudXBncmFkZXMgOiB7fSkgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIGNvbnN0IHNhdmU6IFNhdmVEYXRhID0ge1xuICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgY3VycmVudFN0YWdlSW5kZXg6IGNsYW1wSW50KHJhdy5jdXJyZW50U3RhZ2VJbmRleCwgMCwgbWF4U3RhZ2UsIDApLFxuICAgIHVubG9ja2VkU3RhZ2VJbmRleDogY2xhbXBJbnQocmF3LnVubG9ja2VkU3RhZ2VJbmRleCwgMCwgbWF4U3RhZ2UsIDApLFxuICAgIGVuZ2luZWVyaW5nUG9pbnRzOiBjbGFtcEludChyYXcuZW5naW5lZXJpbmdQb2ludHMsIDAsIDk5OTk5OSwgMCksXG4gICAgdG90YWxTY29yZTogY2xhbXBJbnQocmF3LnRvdGFsU2NvcmUsIDAsIDk5OTk5OSwgMCksXG4gICAgdXBncmFkZXM6IHtcbiAgICAgIGFybVRpZXI6IGNsYW1wSW50KHUuYXJtVGllciwgMCwgMywgMCksXG4gICAgICBhc3Ryb2xhYmVUaWVyOiBjbGFtcEludCh1LmFzdHJvbGFiZVRpZXIsIDAsIDIsIDApLFxuICAgICAgc2xpbmdUaWVyOiBjbGFtcEludCh1LnNsaW5nVGllciwgMCwgMiwgMCksXG4gICAgfSxcbiAgICBzZWVuV2l6YXJkczogQXJyYXkuaXNBcnJheShyYXcuc2VlbldpemFyZHMpID8gcmF3LnNlZW5XaXphcmRzLmZpbHRlcigoeCk6IHggaXMgc3RyaW5nID0+IHR5cGVvZiB4ID09PSAnc3RyaW5nJykgOiBbXSxcbiAgICB0dXRvcmlhbENvbXBsZXRlZDogQm9vbGVhbihyYXcudHV0b3JpYWxDb21wbGV0ZWQpLFxuICB9O1xuXG4gIGNvbnN0IGhhc0V4aXN0aW5nUHJvZ3Jlc3MgPVxuICAgIHNhdmUudW5sb2NrZWRTdGFnZUluZGV4ID4gMCB8fCBzYXZlLmVuZ2luZWVyaW5nUG9pbnRzID4gMCB8fCBzYXZlLnRvdGFsU2NvcmUgPiAwIHx8IHNhdmUudHV0b3JpYWxDb21wbGV0ZWQ7XG5cbiAgcmV0dXJuIHsgc2F2ZSwgaGFzRXhpc3RpbmdQcm9ncmVzcywgaGlnaFNjb3JlIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0U2F2ZShzYXZlOiBTYXZlRGF0YSwgaGlnaFNjb3JlOiBudW1iZXIpOiBQcm9taXNlPHZvaWQ+IHtcbiAgYXdhaXQgc2F2ZVN0YXRlKFNBVkVfS0VZLCBzYXZlKTtcbiAgYXdhaXQgc2F2ZVN0YXRlKEhJR0hfU0NPUkVfS0VZLCBNYXRoLm1heChoaWdoU2NvcmUsIHNhdmUudG90YWxTY29yZSkpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVzZXRSdW5TYXZlKCk6IFByb21pc2U8dm9pZD4ge1xuICBhd2FpdCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQXV0b1NhdmUoZ2V0U25hcHNob3Q6ICgpID0+IHsgc2F2ZTogU2F2ZURhdGE7IGhpZ2hTY29yZTogbnVtYmVyIH0pOiAoKSA9PiB2b2lkIHtcbiAgcmV0dXJuIHJlZ2lzdGVyQXV0b1NhdmUoXG4gICAgKCkgPT4ge1xuICAgICAgY29uc3Qgc25hcCA9IGdldFNuYXBzaG90KCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBbU0FWRV9LRVldOiBzbmFwLnNhdmUsXG4gICAgICAgIFtISUdIX1NDT1JFX0tFWV06IE1hdGgubWF4KHNuYXAuaGlnaFNjb3JlLCBzbmFwLnNhdmUudG90YWxTY29yZSksXG4gICAgICB9O1xuICAgIH0sXG4gICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICk7XG59XG4iLCAiaW1wb3J0IHtcbiAgQVJNX1RJRVJTLFxuICBBU1RST0xBQkVfVElFUlMsXG4gIEdMT1NTQVJZX1RFUk1TLFxuICBTTElOR19USUVSUyxcbiAgU1RBR0VTLFxuICBUVVRPUklBTF9TVEVQUyxcbiAgV0laQVJEX0NBUkRTLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgY29tcHV0ZUxhdW5jaFNwZWVkLCBnZXRBcm1NYXhLZywgaXNPdmVybG9hZGVkLCBwcmVkaWN0VHJhamVjdG9yeSB9IGZyb20gJy4vcGh5c2ljcyc7XG5pbXBvcnQgeyBHYW1lU2NyZWVuLCBTYXZlRGF0YSwgU2hvdE91dGNvbWUsIFN0YWdlQ29uZmlnLCBUcmVidWNoZXRQYXJhbXMsIFVwZ3JhZGVTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVJQ2FsbGJhY2tzIHtcbiAgb25TdGFydE5ldygpOiB2b2lkO1xuICBvbkNvbnRpbnVlKCk6IHZvaWQ7XG4gIG9uUGFyYW1zQ2hhbmdlKHBhcmFtczogVHJlYnVjaGV0UGFyYW1zKTogdm9pZDtcbiAgb25MYXVuY2goKTogdm9pZDtcbiAgb25CdXlVcGdyYWRlKGtpbmQ6ICdhcm0nIHwgJ2FzdHJvbGFiZScgfCAnc2xpbmcnKTogdm9pZDtcbiAgb25OZXh0U3RhZ2UoKTogdm9pZDtcbiAgb25SZXRyeVN0YWdlKCk6IHZvaWQ7XG4gIG9uT3BlbldvcmtzaG9wKCk6IHZvaWQ7XG4gIG9uQ2xvc2VXb3Jrc2hvcCgpOiB2b2lkO1xuICBvblRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgb25XaXphcmREaXNtaXNzKHdpemFyZElkOiBzdHJpbmcpOiB2b2lkO1xuICBvblR1dG9yaWFsQ29tcGxldGUoKTogdm9pZDtcbiAgb25VaUNsaWNrKCk6IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIge1xuICBwcml2YXRlIGNiOiBVSUNhbGxiYWNrcztcbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHBhcmFtczogVHJlYnVjaGV0UGFyYW1zID0geyBtYXNzS2c6IDQyMCwgc2xpbmdNOiAzLjYsIGFuZ2xlRGVnOiA0NCB9O1xuICBwcml2YXRlIHVwZ3JhZGVzOiBVcGdyYWRlU3RhdGUgPSB7IGFybVRpZXI6IDAsIGFzdHJvbGFiZVRpZXI6IDAsIHNsaW5nVGllcjogMCB9O1xuICBwcml2YXRlIHdpbmRNcyA9IDA7XG4gIHByaXZhdGUgZHJhZ0ZhY3RvciA9IDAuMDAwNDtcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXAgPSAtMTsgLy8gLTEgPSBpbmFjdGl2ZVxuICBwcml2YXRlIGFjdGl2ZVdpemFyZElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc1RvdWNoID0gZmFsc2U7XG5cbiAgLy8gRE9NIHJlZnNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db250aW51ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSB3b3JrYmVuY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya2JlbmNoJykhO1xuICBwcml2YXRlIHR1dG9yaWFsQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0dXRTdGVwTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtbGFiZWwnKSE7XG4gIHByaXZhdGUgdHV0U3RlcFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtdGV4dCcpITtcbiAgcHJpdmF0ZSBidG5UdXRTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgaHVkU3RhZ2VWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXN0YWdlLXZhbCcpITtcbiAgcHJpdmF0ZSBodWRUYXJnZXRzVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10YXJnZXRzLXZhbCcpITtcbiAgcHJpdmF0ZSBodWRXaW5kVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13aW5kLXZhbCcpITtcbiAgcHJpdmF0ZSBodWRTaG90c1ZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2hvdHMtdmFsJykhO1xuICBwcml2YXRlIGh1ZEVwVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1lcC12YWwnKSE7XG4gIHByaXZhdGUgYnRuV29ya3Nob3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXdvcmtzaG9wLWh1ZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHNsaWRlck1hc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLW1hc3MnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIHNsaWRlclNsaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1zbGluZycpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgc2xpZGVyQW5nbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLWFuZ2xlJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxNYXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tYXNzJykhO1xuICBwcml2YXRlIHZhbFNsaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zbGluZycpITtcbiAgcHJpdmF0ZSB2YWxBbmdsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYW5nbGUnKSE7XG4gIHByaXZhdGUgc3ViQXJtTGltaXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLWFybS1saW1pdCcpITtcbiAgcHJpdmF0ZSBzdWJBcm1TdGF0dXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLWFybS1zdGF0dXMnKSE7XG4gIHByaXZhdGUgc3ViU3BlZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLXNwZWVkJykhO1xuICBwcml2YXRlIHN1YlJhbmdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1Yi1yYW5nZScpITtcbiAgcHJpdmF0ZSBidG5MYXVuY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxhdW5jaCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGxhdW5jaEhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGF1bmNoLWhpbnQnKSE7XG5cbiAgcHJpdmF0ZSB3aXphcmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aXphcmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgd2l6YXJkVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpemFyZC10YWcnKSE7XG4gIHByaXZhdGUgd2l6YXJkVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2l6YXJkLXRpdGxlJykhO1xuICBwcml2YXRlIHdpemFyZEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2l6YXJkLWJvZHknKSE7XG4gIHByaXZhdGUgd2l6YXJkVGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpemFyZC10aXAnKSE7XG4gIHByaXZhdGUgYnRuV2l6YXJkT2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXdpemFyZC1vaycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bldpemFyZEdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi13aXphcmQtZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHdvcmtzaG9wTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya3Nob3AtbW9kYWwnKSE7XG4gIHByaXZhdGUgd29ya3Nob3BUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya3Nob3AtdGFnJykhO1xuICBwcml2YXRlIHdvcmtzaG9wVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya3Nob3AtdGl0bGUnKSE7XG4gIHByaXZhdGUgd29ya3Nob3BFcFZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3b3Jrc2hvcC1lcC12YWwnKSE7XG4gIHByaXZhdGUgd29ya3Nob3BEZWJyaWVmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dvcmtzaG9wLWRlYnJpZWYnKSE7XG4gIHByaXZhdGUgdXBncmFkZUdyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXBncmFkZS1ncmlkJykhO1xuICBwcml2YXRlIGJ0bldvcmtzaG9wUmV0cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXdvcmtzaG9wLXJldHJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuV29ya3Nob3BOZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi13b3Jrc2hvcC1uZXh0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIGdsb3NzYXJ5TGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1saXN0JykhO1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5Q2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5LWNsb3NlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMuY2IgPSBjYWxsYmFja3M7XG4gICAgdGhpcy5pc1RvdWNoID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzID8/IGZhbHNlO1xuICAgIHRoaXMubGF1bmNoSGludC50ZXh0Q29udGVudCA9IHRoaXMuaXNUb3VjaCA/ICdUYXAgdG8gcmVsZWFzZScgOiAnU3BhY2UgLyBDbGljayB0byBmaXJlJztcblxuICAgIHRoaXMucG9wdWxhdGVHbG9zc2FyeSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiBHTE9TU0FSWV9URVJNUykge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgZGl2LmRhdGFzZXQudGVybUlkID0gaXRlbS5pZDtcbiAgICAgIGRpdi5pbm5lckhUTUwgPSBgPGg0PiR7aXRlbS50ZXJtfTwvaDQ+PHA+JHtpdGVtLmRlZmluaXRpb259PC9wPmA7XG4gICAgICB0aGlzLmdsb3NzYXJ5TGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25TdGFydE5ldygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uQ29udGludWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2xpZGVyTWFzcy5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgIHRoaXMucGFyYW1zLm1hc3NLZyA9IE51bWJlcih0aGlzLnNsaWRlck1hc3MudmFsdWUpO1xuICAgICAgdGhpcy5vblNsaWRlckVkaXRlZCgnbWFzcycpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zbGlkZXJTbGluZy5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgIHRoaXMucGFyYW1zLnNsaW5nTSA9IE51bWJlcih0aGlzLnNsaWRlclNsaW5nLnZhbHVlKTtcbiAgICAgIHRoaXMub25TbGlkZXJFZGl0ZWQoJ3NsaW5nJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNsaWRlckFuZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgdGhpcy5wYXJhbXMuYW5nbGVEZWcgPSBOdW1iZXIodGhpcy5zbGlkZXJBbmdsZS52YWx1ZSk7XG4gICAgICB0aGlzLm9uU2xpZGVyRWRpdGVkKCdhbmdsZScpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5zdGVwLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBrZXkgPSBidG4uZGF0YXNldC5zdGVwO1xuICAgICAgICBjb25zdCBkZWx0YSA9IE51bWJlcihidG4uZGF0YXNldC5kZWx0YSB8fCAwKTtcbiAgICAgICAgaWYgKGtleSA9PT0gJ21hc3MnKSB7XG4gICAgICAgICAgdGhpcy5wYXJhbXMubWFzc0tnID0gTWF0aC5tYXgoMTUwLCBNYXRoLm1pbigyMjAwLCBNYXRoLnJvdW5kKCh0aGlzLnBhcmFtcy5tYXNzS2cgKyBkZWx0YSkgLyAxMCkgKiAxMCkpO1xuICAgICAgICAgIHRoaXMub25TbGlkZXJFZGl0ZWQoJ21hc3MnKTtcbiAgICAgICAgfSBlbHNlIGlmIChrZXkgPT09ICdzbGluZycpIHtcbiAgICAgICAgICB0aGlzLnBhcmFtcy5zbGluZ00gPSBNYXRoLm1heCgyLjAsIE1hdGgubWluKDYuMCwgTWF0aC5yb3VuZCgodGhpcy5wYXJhbXMuc2xpbmdNICsgZGVsdGEpICogMTApIC8gMTApKTtcbiAgICAgICAgICB0aGlzLm9uU2xpZGVyRWRpdGVkKCdzbGluZycpO1xuICAgICAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ2FuZ2xlJykge1xuICAgICAgICAgIHRoaXMucGFyYW1zLmFuZ2xlRGVnID0gTWF0aC5tYXgoMjIsIE1hdGgubWluKDY0LCBNYXRoLnJvdW5kKHRoaXMucGFyYW1zLmFuZ2xlRGVnICsgZGVsdGEpKSk7XG4gICAgICAgICAgdGhpcy5vblNsaWRlckVkaXRlZCgnYW5nbGUnKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBDbGlja2luZyBhbnkgY29udHJvbCBsYWJlbCBvcGVucyB0aGUgZ2xvc3NhcnkgaGlnaGxpZ2h0ZWQgdG8gdGhhdCB0ZXJtXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJy5jb250cm9sLW5hbWVbZGF0YS10ZXJtXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoZWwuZGF0YXNldC50ZXJtKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5MYXVuY2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgICAgdGhpcy5maW5pc2hUdXRvcmlhbCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5jYi5vbkxhdW5jaCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UdXRTa2lwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuV29ya3Nob3BIdWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5jYi5vbk9wZW5Xb3Jrc2hvcCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5HbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5HbG9zc2FyeUNsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYi5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudXBkYXRlTXV0ZUxhYmVsKG11dGVkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuV2l6YXJkT2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgY29uc3QgaWQgPSB0aGlzLmFjdGl2ZVdpemFyZElkO1xuICAgICAgdGhpcy5hY3RpdmVXaXphcmRJZCA9IG51bGw7XG4gICAgICB0aGlzLndpemFyZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgaWYgKGlkKSB0aGlzLmNiLm9uV2l6YXJkRGlzbWlzcyhpZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bldpemFyZEdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bldvcmtzaG9wUmV0cnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy53b3Jrc2hvcE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jYi5vblJldHJ5U3RhZ2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMud29ya3Nob3BNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLmJ0bldvcmtzaG9wTmV4dC5kYXRhc2V0Lm1vZGUgPT09ICdjbG9zZScpIHtcbiAgICAgICAgdGhpcy5jYi5vbkNsb3NlV29ya3Nob3AoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuY2Iub25OZXh0U3RhZ2UoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoIXRoaXMud2l6YXJkTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICBpZiAoZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ1NwYWNlJyB8fCBlLmNvZGUgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuYnRuV2l6YXJkT2suY2xpY2soKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnIHx8IGUuY29kZSA9PT0gJ0tleUcnKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgICBpZiAoZG9jdW1lbnQuYWN0aXZlRWxlbWVudD8udGFnTmFtZSAhPT0gJ0JVVFRPTicpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5idG5MYXVuY2guY2xpY2soKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdBcnJvd1VwJyB8fCBlLmNvZGUgPT09ICdLZXlXJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMucGFyYW1zLmFuZ2xlRGVnID0gTWF0aC5taW4oNjQsIHRoaXMucGFyYW1zLmFuZ2xlRGVnICsgMSk7XG4gICAgICAgIHRoaXMub25TbGlkZXJFZGl0ZWQoJ2FuZ2xlJyk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0Fycm93RG93bicgfHwgZS5jb2RlID09PSAnS2V5UycpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnBhcmFtcy5hbmdsZURlZyA9IE1hdGgubWF4KDIyLCB0aGlzLnBhcmFtcy5hbmdsZURlZyAtIDEpO1xuICAgICAgICB0aGlzLm9uU2xpZGVyRWRpdGVkKCdhbmdsZScpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdBcnJvd1JpZ2h0JyB8fCBlLmNvZGUgPT09ICdLZXlEJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMucGFyYW1zLm1hc3NLZyA9IE1hdGgubWluKDIyMDAsIHRoaXMucGFyYW1zLm1hc3NLZyArIDIwKTtcbiAgICAgICAgdGhpcy5vblNsaWRlckVkaXRlZCgnbWFzcycpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdBcnJvd0xlZnQnIHx8IGUuY29kZSA9PT0gJ0tleUEnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5wYXJhbXMubWFzc0tnID0gTWF0aC5tYXgoMTUwLCB0aGlzLnBhcmFtcy5tYXNzS2cgLSAyMCk7XG4gICAgICAgIHRoaXMub25TbGlkZXJFZGl0ZWQoJ21hc3MnKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5RycpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlNJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMudXBkYXRlTXV0ZUxhYmVsKHRoaXMuY2Iub25Ub2dnbGVNdXRlKCkpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBvblNsaWRlckVkaXRlZChraW5kOiAnbWFzcycgfCAnc2xpbmcnIHwgJ2FuZ2xlJyk6IHZvaWQge1xuICAgIHRoaXMuc3luY1dvcmtiZW5jaERpc3BsYXlzKCk7XG4gICAgdGhpcy5jYi5vblBhcmFtc0NoYW5nZSh7IC4uLnRoaXMucGFyYW1zIH0pO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwICYmIGtpbmQgPT09ICdtYXNzJykge1xuICAgICAgdGhpcy5zZXRUdXRvcmlhbFN0ZXAoMSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMSAmJiBraW5kID09PSAnc2xpbmcnKSB7XG4gICAgICB0aGlzLnNldFR1dG9yaWFsU3RlcCgyKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyICYmIGtpbmQgPT09ICdhbmdsZScpIHtcbiAgICAgIHRoaXMuc2V0VHV0b3JpYWxTdGVwKDMpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRDb250aW51ZUF2YWlsYWJsZShoYXNQcm9ncmVzczogYm9vbGVhbiwgc3RhZ2VOdW1iZXI6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChoYXNQcm9ncmVzcykge1xuICAgICAgdGhpcy5idG5Db250aW51ZS50ZXh0Q29udGVudCA9IGBDb250aW51ZSBTdGFnZSAke3N0YWdlTnVtYmVyfWA7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRTY3JlZW4oc2NyZWVuOiBHYW1lU2NyZWVuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSBzY3JlZW47XG4gICAgY29uc3QgaXNUaXRsZSA9IHNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy53b3JrYmVuY2guY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAncGxheWluZycpO1xuICAgIGlmIChzY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5jbGVhckhpZ2hsaWdodHMoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlTXV0ZUxhYmVsKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXJhbXNGcm9tRXh0ZXJuYWwocGFyYW1zOiBUcmVidWNoZXRQYXJhbXMpOiB2b2lkIHtcbiAgICB0aGlzLnBhcmFtcyA9IHsgLi4ucGFyYW1zIH07XG4gICAgdGhpcy5zeW5jV29ya2JlbmNoRGlzcGxheXMoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRVcGdyYWRlcyh1cGdyYWRlczogVXBncmFkZVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy51cGdyYWRlcyA9IHsgLi4udXBncmFkZXMgfTtcbiAgICB0aGlzLnN5bmNXb3JrYmVuY2hEaXNwbGF5cygpO1xuICB9XG5cbiAgcHVibGljIHNldExhdW5jaGluZ0Rpc2FibGVkKGRpc2FibGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5MYXVuY2guZGlzYWJsZWQgPSBkaXNhYmxlZDtcbiAgICB0aGlzLmJ0bkxhdW5jaC50ZXh0Q29udGVudCA9IGRpc2FibGVkID8gJ0luIEZsaWdodFx1MjAyNicgOiAnTGF1bmNoJztcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVIdWQoZGF0YToge1xuICAgIHN0YWdlSW5kZXg6IG51bWJlcjtcbiAgICBzdGFnZTogU3RhZ2VDb25maWc7XG4gICAgdGFyZ2V0c1JlbWFpbmluZzogbnVtYmVyO1xuICAgIHRhcmdldHNUb3RhbDogbnVtYmVyO1xuICAgIHNob3RzTGVmdDogbnVtYmVyO1xuICAgIHdpbmRNczogbnVtYmVyO1xuICAgIGVuZ2luZWVyaW5nUG9pbnRzOiBudW1iZXI7XG4gIH0pOiB2b2lkIHtcbiAgICB0aGlzLndpbmRNcyA9IGRhdGEud2luZE1zO1xuICAgIHRoaXMuZHJhZ0ZhY3RvciA9IGRhdGEuc3RhZ2UuZHJhZ0ZhY3RvcjtcbiAgICB0aGlzLmh1ZFN0YWdlVmFsLnRleHRDb250ZW50ID0gYCR7ZGF0YS5zdGFnZUluZGV4ICsgMX0vJHtTVEFHRVMubGVuZ3RofWA7XG4gICAgdGhpcy5odWRUYXJnZXRzVmFsLnRleHRDb250ZW50ID0gYCR7ZGF0YS50YXJnZXRzVG90YWwgLSBkYXRhLnRhcmdldHNSZW1haW5pbmd9LyR7ZGF0YS50YXJnZXRzVG90YWx9YDtcbiAgICB0aGlzLmh1ZFNob3RzVmFsLnRleHRDb250ZW50ID0gYCR7ZGF0YS5zaG90c0xlZnR9YDtcbiAgICB0aGlzLmh1ZEVwVmFsLnRleHRDb250ZW50ID0gYCR7ZGF0YS5lbmdpbmVlcmluZ1BvaW50c31gO1xuXG4gICAgaWYgKE1hdGguYWJzKGRhdGEud2luZE1zKSA8IDAuMikge1xuICAgICAgdGhpcy5odWRXaW5kVmFsLnRleHRDb250ZW50ID0gJ0NhbG0gMC4wIG0vcyc7XG4gICAgfSBlbHNlIGlmIChkYXRhLndpbmRNcyA+IDApIHtcbiAgICAgIHRoaXMuaHVkV2luZFZhbC50ZXh0Q29udGVudCA9IGBUYWlsIFx1MjE5MiArJHtkYXRhLndpbmRNcy50b0ZpeGVkKDEpfSBtL3NgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1ZFdpbmRWYWwudGV4dENvbnRlbnQgPSBgSGVhZCBcdTIxOTAgJHtkYXRhLndpbmRNcy50b0ZpeGVkKDEpfSBtL3NgO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1dvcmtiZW5jaERpc3BsYXlzKCk7XG4gIH1cblxuICBwdWJsaWMgc3luY1dvcmtiZW5jaERpc3BsYXlzKCk6IHZvaWQge1xuICAgIHRoaXMuc2xpZGVyTWFzcy52YWx1ZSA9IFN0cmluZyh0aGlzLnBhcmFtcy5tYXNzS2cpO1xuICAgIHRoaXMuc2xpZGVyU2xpbmcudmFsdWUgPSBTdHJpbmcodGhpcy5wYXJhbXMuc2xpbmdNKTtcbiAgICB0aGlzLnNsaWRlckFuZ2xlLnZhbHVlID0gU3RyaW5nKHRoaXMucGFyYW1zLmFuZ2xlRGVnKTtcblxuICAgIHRoaXMudmFsTWFzcy50ZXh0Q29udGVudCA9IGAke3RoaXMucGFyYW1zLm1hc3NLZ30ga2dgO1xuICAgIHRoaXMudmFsU2xpbmcudGV4dENvbnRlbnQgPSBgJHt0aGlzLnBhcmFtcy5zbGluZ00udG9GaXhlZCgxKX0gbWA7XG4gICAgdGhpcy52YWxBbmdsZS50ZXh0Q29udGVudCA9IGAke3RoaXMucGFyYW1zLmFuZ2xlRGVnfVx1MDBCMGA7XG5cbiAgICBjb25zdCBtYXhLZyA9IGdldEFybU1heEtnKHRoaXMudXBncmFkZXMpO1xuICAgIGNvbnN0IG92ZXJsb2FkZWQgPSBpc092ZXJsb2FkZWQodGhpcy5wYXJhbXMsIHRoaXMudXBncmFkZXMpO1xuICAgIGNvbnN0IG5lYXJMaW1pdCA9IHRoaXMucGFyYW1zLm1hc3NLZyA+IG1heEtnICogMC44OCAmJiAhb3ZlcmxvYWRlZDtcblxuICAgIHRoaXMuc3ViQXJtTGltaXQudGV4dENvbnRlbnQgPSBgU2FmZSBsaW1pdDogJHttYXhLZy50b0xvY2FsZVN0cmluZygpfSBrZ2A7XG4gICAgdGhpcy52YWxNYXNzLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIG92ZXJsb2FkZWQpO1xuICAgIHRoaXMudmFsTWFzcy5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgbmVhckxpbWl0KTtcblxuICAgIGlmIChvdmVybG9hZGVkKSB7XG4gICAgICB0aGlzLnN1YkFybVN0YXR1cy50ZXh0Q29udGVudCA9ICdPVkVSTE9BRCEgVXBncmFkZSBBcm0nO1xuICAgICAgdGhpcy5zdWJBcm1TdGF0dXMuc3R5bGUuY29sb3IgPSAndmFyKC0tZGFuZ2VyKSc7XG4gICAgfSBlbHNlIGlmIChuZWFyTGltaXQpIHtcbiAgICAgIHRoaXMuc3ViQXJtU3RhdHVzLnRleHRDb250ZW50ID0gJ0hpZ2ggU3RyZXNzJztcbiAgICAgIHRoaXMuc3ViQXJtU3RhdHVzLnN0eWxlLmNvbG9yID0gJ3ZhcigtLXdhcm4pJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdWJBcm1TdGF0dXMudGV4dENvbnRlbnQgPSAnVGltYmVyIE9LJztcbiAgICAgIHRoaXMuc3ViQXJtU3RhdHVzLnN0eWxlLmNvbG9yID0gJ3ZhcigtLWphZGUpJztcbiAgICB9XG5cbiAgICBjb25zdCBzcGVlZCA9IGNvbXB1dGVMYXVuY2hTcGVlZCh0aGlzLnBhcmFtcywgdGhpcy51cGdyYWRlcyk7XG4gICAgY29uc3QgcHJlZCA9IHByZWRpY3RUcmFqZWN0b3J5KHRoaXMucGFyYW1zLCB0aGlzLnVwZ3JhZGVzLCB0aGlzLndpbmRNcywgdGhpcy5kcmFnRmFjdG9yLCAwLjEyKTtcbiAgICB0aGlzLnN1YlNwZWVkLnRleHRDb250ZW50ID0gYExhdW5jaDogJHtNYXRoLnJvdW5kKHNwZWVkKX0gbS9zYDtcbiAgICB0aGlzLnN1YlJhbmdlLnRleHRDb250ZW50ID0gYEVzdDogfiR7TWF0aC5yb3VuZChwcmVkLmxhbmRpbmdYKX0gbWA7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnNldFR1dG9yaWFsU3RlcCgwKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0VHV0b3JpYWxTdGVwKHN0ZXA6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gc3RlcDtcbiAgICB0aGlzLmNsZWFySGlnaGxpZ2h0cygpO1xuICAgIGlmIChzdGVwIDwgMCB8fCBzdGVwID49IFRVVE9SSUFMX1NURVBTLmxlbmd0aCkge1xuICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaW5mbyA9IFRVVE9SSUFMX1NURVBTW3N0ZXBdO1xuICAgIHRoaXMudHV0U3RlcExhYmVsLnRleHRDb250ZW50ID0gaW5mby5sYWJlbDtcbiAgICB0aGlzLnR1dFN0ZXBUZXh0LnRleHRDb250ZW50ID0gaW5mby50ZXh0O1xuICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgY29uc3QgdGFyZ2V0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpbmZvLmhpZ2hsaWdodElkKTtcbiAgICBpZiAodGFyZ2V0RWwpIHRhcmdldEVsLmNsYXNzTGlzdC5hZGQoJ2hpZ2hsaWdodC1wdWxzZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IC0xO1xuICAgIHRoaXMuY2xlYXJIaWdobGlnaHRzKCk7XG4gICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmNiLm9uVHV0b3JpYWxDb21wbGV0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckhpZ2hsaWdodHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmhpZ2hsaWdodC1wdWxzZScpLmZvckVhY2goKGVsKSA9PiBlbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWdobGlnaHQtcHVsc2UnKSk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1dpemFyZCh3aXphcmRJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2FyZCA9IFdJWkFSRF9DQVJEU1t3aXphcmRJZF07XG4gICAgaWYgKCFjYXJkKSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVXaXphcmRJZCA9IHdpemFyZElkO1xuICAgIHRoaXMud2l6YXJkVGFnLnRleHRDb250ZW50ID0gY2FyZC50YWc7XG4gICAgdGhpcy53aXphcmRUaXRsZS50ZXh0Q29udGVudCA9IGNhcmQudGl0bGU7XG4gICAgdGhpcy53aXphcmRCb2R5LnRleHRDb250ZW50ID0gY2FyZC5ib2R5O1xuICAgIHRoaXMud2l6YXJkVGlwLnRleHRDb250ZW50ID0gY2FyZC50aXA7XG4gICAgdGhpcy53aXphcmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuR2xvc3NhcnkoZm9jdXNUZXJtSWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKGZvY3VzVGVybUlkKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdsb3NzYXJ5TGlzdC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihgW2RhdGEtdGVybS1pZD1cIiR7Zm9jdXNUZXJtSWR9XCJdYCk7XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIHRhcmdldC5zY3JvbGxJbnRvVmlldyh7IGJlaGF2aW9yOiAnc21vb3RoJywgYmxvY2s6ICdjZW50ZXInIH0pO1xuICAgICAgICB0YXJnZXQuc3R5bGUuYm9yZGVyQ29sb3IgPSAndmFyKC0tdmVybWlsaW9uKSc7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgIHRhcmdldC5zdHlsZS5ib3JkZXJDb2xvciA9ICcnO1xuICAgICAgICB9LCAxNjAwKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgb3BlbldvcmtzaG9wTW9kYWwob3B0czoge1xuICAgIG1vZGU6ICdzdGFnZV9jbGVhcicgfCAnb3V0X29mX3N0b25lcycgfCAnYnJvd3NlJyB8ICd2aWN0b3J5JztcbiAgICBzdGFnZTogU3RhZ2VDb25maWc7XG4gICAgc2F2ZTogU2F2ZURhdGE7XG4gICAgbGFzdE91dGNvbWU/OiBTaG90T3V0Y29tZTtcbiAgfSk6IHZvaWQge1xuICAgIHRoaXMud29ya3Nob3BFcFZhbC50ZXh0Q29udGVudCA9IGAke29wdHMuc2F2ZS5lbmdpbmVlcmluZ1BvaW50c30gRVBgO1xuICAgIHRoaXMuYnRuV29ya3Nob3BSZXRyeS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIGlmIChvcHRzLm1vZGUgPT09ICdzdGFnZV9jbGVhcicpIHtcbiAgICAgIHRoaXMud29ya3Nob3BUYWcudGV4dENvbnRlbnQgPSBgU1RBR0UgJHtvcHRzLnN0YWdlLmlkfSBDT01QTEVURWA7XG4gICAgICB0aGlzLndvcmtzaG9wVGl0bGUudGV4dENvbnRlbnQgPSBgJHtvcHRzLnN0YWdlLm5hbWV9IFx1MjAxNCBDbGVhcmVkIWA7XG4gICAgICB0aGlzLndvcmtzaG9wRGVicmllZi50ZXh0Q29udGVudCA9IG9wdHMuc3RhZ2UuZGVicmllZjtcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LnRleHRDb250ZW50ID0gJ05leHQgU3RhZ2UgXHUyMTkyJztcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LmRhdGFzZXQubW9kZSA9ICduZXh0JztcbiAgICB9IGVsc2UgaWYgKG9wdHMubW9kZSA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLndvcmtzaG9wVGFnLnRleHRDb250ZW50ID0gJ0NBTVBBSUdOIENPTVBMRVRFIFx1MDBCNyBNQVNURVIgRU5HSU5FRVInO1xuICAgICAgdGhpcy53b3Jrc2hvcFRpdGxlLnRleHRDb250ZW50ID0gJ1hpYW5neWFuZyBTaWVnZSBEZWFkbG9jayBCcm9rZW4hJztcbiAgICAgIHRoaXMud29ya3Nob3BEZWJyaWVmLnRleHRDb250ZW50ID0gYCR7b3B0cy5zdGFnZS5kZWJyaWVmfSBUb3RhbCBTY29yZTogJHtvcHRzLnNhdmUudG90YWxTY29yZX0gRVAuYDtcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LnRleHRDb250ZW50ID0gJ1BsYXkgQWdhaW4gKFN0YWdlIDEpJztcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LmRhdGFzZXQubW9kZSA9ICduZXh0JztcbiAgICB9IGVsc2UgaWYgKG9wdHMubW9kZSA9PT0gJ291dF9vZl9zdG9uZXMnKSB7XG4gICAgICB0aGlzLndvcmtzaG9wVGFnLnRleHRDb250ZW50ID0gJ09VVCBPRiBTVE9ORVMgXHUwMEI3IFJFQ0FMSUJSQVRFJztcbiAgICAgIHRoaXMud29ya3Nob3BUaXRsZS50ZXh0Q29udGVudCA9IGAke29wdHMuc3RhZ2UubmFtZX0gXHUyMDE0IFRyeSBBZ2FpbmA7XG4gICAgICB0aGlzLndvcmtzaG9wRGVicmllZi50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3VyIHF1YXJyeSBjYXJ0IHJhbiBkcnkgZm9yIHRoaXMgdm9sbGV5ISBZb3Uga2VwdCBhbGwgRW5naW5lZXJpbmcgUG9pbnRzIGVhcm5lZFx1MjAxNHJlaW5mb3JjZSB5b3VyIHRyZWJ1Y2hldCBiZWxvdyBhbmQgcmVjYWxpYnJhdGUgeW91ciBhcmMuJztcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LnRleHRDb250ZW50ID0gJ1JldHJ5IFN0YWdlJztcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LmRhdGFzZXQubW9kZSA9ICdjbG9zZSc7XG4gICAgICB0aGlzLmJ0bldvcmtzaG9wUmV0cnkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMud29ya3Nob3BUYWcudGV4dENvbnRlbnQgPSAnRU5HSU5FRVJJTkcgV09SS1NIT1AnO1xuICAgICAgdGhpcy53b3Jrc2hvcFRpdGxlLnRleHRDb250ZW50ID0gJ1RyZWJ1Y2hldCBSZWluZm9yY2VtZW50cyAmIFRvb2xzJztcbiAgICAgIHRoaXMud29ya3Nob3BEZWJyaWVmLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0ludmVzdCBFbmdpbmVlcmluZyBQb2ludHMgZWFybmVkIGZyb20gYWNjdXJhdGUgaGl0cyBpbnRvIHN0cm9uZ2VyIHBpdm90aW5nIGFybXMsIGZpbmVyIHNpZ2h0aW5nIGFzdHJvbGFiZXMsIGFuZCBoaWdoLXRlbnNpbGUgc2xpbmdzLic7XG4gICAgICB0aGlzLmJ0bldvcmtzaG9wTmV4dC50ZXh0Q29udGVudCA9ICdSZXR1cm4gdG8gUml2ZXJiYW5rJztcbiAgICAgIHRoaXMuYnRuV29ya3Nob3BOZXh0LmRhdGFzZXQubW9kZSA9ICdjbG9zZSc7XG4gICAgICB0aGlzLmJ0bldvcmtzaG9wUmV0cnkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJVcGdyYWRlQ2FyZHMob3B0cy5zYXZlKTtcbiAgICB0aGlzLndvcmtzaG9wTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyVXBncmFkZUNhcmRzKHNhdmU6IFNhdmVEYXRhKTogdm9pZCB7XG4gICAgdGhpcy53b3Jrc2hvcEVwVmFsLnRleHRDb250ZW50ID0gYCR7c2F2ZS5lbmdpbmVlcmluZ1BvaW50c30gRVBgO1xuICAgIHRoaXMudXBncmFkZUdyaWQuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBjb25zdCBzcGVjczogQXJyYXk8e1xuICAgICAga2luZDogJ2FybScgfCAnYXN0cm9sYWJlJyB8ICdzbGluZyc7XG4gICAgICB0aXRsZTogc3RyaW5nO1xuICAgICAgdGllcjogbnVtYmVyO1xuICAgICAgdGllcnM6IEFycmF5PHsgbmFtZTogc3RyaW5nOyBjb3N0OiBudW1iZXI7IHN1bW1hcnk6IHN0cmluZzsgdmFsdWVMYWJlbDogc3RyaW5nIH0+O1xuICAgIH0+ID0gW1xuICAgICAgeyBraW5kOiAnYXJtJywgdGl0bGU6ICdQaXZvdGluZyBBcm0nLCB0aWVyOiBzYXZlLnVwZ3JhZGVzLmFybVRpZXIsIHRpZXJzOiBBUk1fVElFUlMgfSxcbiAgICAgIHsga2luZDogJ2FzdHJvbGFiZScsIHRpdGxlOiAnU2lnaHRpbmcgQXN0cm9sYWJlJywgdGllcjogc2F2ZS51cGdyYWRlcy5hc3Ryb2xhYmVUaWVyLCB0aWVyczogQVNUUk9MQUJFX1RJRVJTIH0sXG4gICAgICB7IGtpbmQ6ICdzbGluZycsIHRpdGxlOiAnVGhyb3dpbmcgU2xpbmcnLCB0aWVyOiBzYXZlLnVwZ3JhZGVzLnNsaW5nVGllciwgdGllcnM6IFNMSU5HX1RJRVJTIH0sXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgcyBvZiBzcGVjcykge1xuICAgICAgY29uc3QgY3VyID0gcy50aWVyc1tzLnRpZXJdO1xuICAgICAgY29uc3QgbmV4dCA9IHMudGllcnNbcy50aWVyICsgMV07XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9ICd1cGdyYWRlLWNhcmQnO1xuXG4gICAgICBjb25zdCBjYW5BZmZvcmQgPSBuZXh0ID8gc2F2ZS5lbmdpbmVlcmluZ1BvaW50cyA+PSBuZXh0LmNvc3QgOiBmYWxzZTtcbiAgICAgIGNvbnN0IGJ0bkh0bWwgPSBuZXh0XG4gICAgICAgID8gYDxidXR0b24gY2xhc3M9XCJodWQtYnRuICR7Y2FuQWZmb3JkID8gJ3ByaW1hcnknIDogJyd9XCIgZGF0YS1idXk9XCIke3Mua2luZH1cIiAke2NhbkFmZm9yZCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgVXBncmFkZSAoJHtuZXh0LmNvc3R9IEVQKVxuICAgICAgICAgICA8L2J1dHRvbj5gXG4gICAgICAgIDogYDxidXR0b24gY2xhc3M9XCJodWQtYnRuXCIgZGlzYWJsZWQ+TWF4IFRpZXIgUmVhY2hlZDwvYnV0dG9uPmA7XG5cbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ1cGdyYWRlLXRpZXJcIj4ke3MudGl0bGV9IFx1MDBCNyBUaWVyICR7cy50aWVyICsgMX0vJHtzLnRpZXJzLmxlbmd0aH08L2Rpdj5cbiAgICAgICAgICA8aDM+JHtjdXIubmFtZX08L2gzPlxuICAgICAgICAgIDxwIGNsYXNzPVwidXBncmFkZS1kZXNjXCI+JHtuZXh0ID8gbmV4dC5zdW1tYXJ5IDogY3VyLnN1bW1hcnl9PC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidXBncmFkZS1lZmZlY3RcIj4ke25leHQgPyBgTmV4dDogJHtuZXh0LnZhbHVlTGFiZWx9YCA6IGN1ci52YWx1ZUxhYmVsfTwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJtYXJnaW4tdG9wOiA4cHg7IGRpc3BsYXk6IGZsZXg7XCI+JHtidG5IdG1sfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG5cbiAgICAgIGNvbnN0IGJ1eUJ0biA9IGNhcmQucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWJ1eV0nKTtcbiAgICAgIGlmIChidXlCdG4pIHtcbiAgICAgICAgYnV5QnRuLnN0eWxlLndpZHRoID0gJzEwMCUnO1xuICAgICAgICBidXlCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jYi5vbkJ1eVVwZ3JhZGUocy5raW5kKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMudXBncmFkZUdyaWQuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFFM0QsZUFBTztBQUFBLE1BQ1Q7QUFTQSxlQUFTLFdBQVcsU0FBUyxLQUFLO0FBQ2hDLFlBQUksRUFBRSxRQUFRLGlCQUFpQixFQUFHLFNBQVEsVUFBVSxJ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SUFBSTtBQUNyRSxlQUFPO0FBQUEsVUFDTCxRQUFRLFdBQVcsY0FBYyxXQUFXLFlBQVksYUFBYTtBQUFBLFVBQ3JFLE9BQU8sS0FBSztBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sYUFBYSxJQUFJO0FBQUEsVUFDdEMsT0FBTyxLQUFLLG9CQUFvQjtBQUFBLFVBQ2hDLG1CQUFtQixLQUFLO0FBQUEsVUFDeEIsa0JBQWtCLFFBQVEsTUFBTSxvQkFBb0IsSUFBSTtBQUFBLFVBQ3hELFFBQVEsUUFBUSxNQUFNLFVBQVUsSUFBSTtBQUFBLFVBQ3BDLFFBQVEsRUFBRSxHQUFHLE9BQU87QUFBQSxVQUNwQixVQUFVLEVBQUUsR0FBRyxLQUFLLFNBQVM7QUFBQSxVQUM3QixVQUFVLFFBQVEsTUFBTSxTQUFTLElBQUk7QUFBQSxVQUNyQyxRQUFRO0FBQUEsUUFDVjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsWUFBSSxDQUFDLE1BQU87QUFDWixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFdBQVcsSUFBSSxHQUFHLENBQUM7QUFDdkQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGdCQUFNLGVBQWUsRUFBRTtBQUFBLFFBQ3pCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGVBQU8sVUFBVSxJQUFJO0FBQUEsTUFDdkI7QUFBQSxNQUNBLFNBQVM7QUFDUCxlQUFPLFVBQVUsS0FBSztBQUFBLE1BQ3hCO0FBQUEsTUFDQSxVQUFVLFNBQW1DO0FBQzNDLGlCQUFTLEVBQUUsR0FBRyxRQUFRLEdBQUcsUUFBUTtBQUNqQyxlQUFPLFVBQVUsTUFBTTtBQUN2QixXQUFHLHNCQUFzQixNQUFNO0FBQUEsTUFDakM7QUFBQSxNQUNBLE9BQU87QUFDTCxZQUFJLE9BQU8sS0FBSyxFQUFHLElBQUcscUJBQXFCLElBQUk7QUFBQSxNQUNqRDtBQUFBLE1BQ0EsV0FBVyxLQUFhO0FBQ3RCLG1CQUFXLEdBQUc7QUFBQSxNQUNoQjtBQUFBLElBQ0Y7QUFFQSxXQUFPLGlCQUFpQixnQkFBZ0IsTUFBTTtBQUM1QyxvQkFBYztBQUNkLFlBQU0sUUFBUTtBQUFBLElBQ2hCLENBQUM7QUFBQSxFQUNIO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIm5lYXJlc3QiLCAiUGhhc2VyIl0KfQo=
