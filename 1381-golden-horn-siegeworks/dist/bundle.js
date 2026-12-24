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

  // ../tmp/pf-build-phaser-shim-EAy6DW/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-EAy6DW/phaser-global-shim.cjs"(exports, module) {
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

  // src/HarborScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/scenarios.ts
  var GLOSSARY = {
    tension: {
      title: "Tension (Pulling Force)",
      definition: "Tension is the pulling force stretched through a rope, cable, or iron chain when it supports a load or resists an impact.",
      analogy: "Real-world example: Try pulling a heavy jump rope completely straight and flat\u2014your arms have to pull way harder than when the rope is allowed to sag gently in the middle!"
    },
    sag_angle: {
      title: "Chain Sag Angle (\u03B8)",
      definition: "The angle between the horizontal shore line and the drooping iron chain at the anchor tower. Because Tension = Weight \xF7 (2 \xD7 sin(\u03B8)), a tiny angle causes enormous tension!",
      analogy: "Real-world example: Suspension bridges like the Golden Gate let their main cables curve gracefully downward so the steel towers do not snap."
    },
    buoys: {
      title: "Floating Log Buoys",
      definition: "Anchored wooden logs placed under the boom chain to lift part of its heavy iron weight using upward water buoyancy.",
      analogy: "Real-world example: Pool lane dividers use foam floats so the cable does not sink to the bottom of the swimming pool."
    },
    link_thickness: {
      title: "Iron Link Thickness",
      definition: "Thicker forged iron links can survive much higher pulling tension before snapping, though thicker iron also weighs more.",
      analogy: "Real-world example: A bicycle chain is thin and light, while a massive ship anchor chain has links as thick as a forearm!"
    },
    incline_angle: {
      title: "Incline Angle (\u03B8)",
      definition: "How steep a ramp or hillside is, measured in degrees. A steeper hill makes gravity pull harder down the slope: Gravity Pull = Weight \xD7 sin(\u03B8).",
      analogy: "Real-world example: Pushing a bike up a gentle wheelchair ramp is much easier than pushing it straight up a steep staircase."
    },
    friction: {
      title: "Friction Coefficient (\u03BC)",
      definition: "A number showing how grippy or slippery two surfaces are when sliding past each other. Dry wood on wood has high friction; greased wood has very low friction!",
      analogy: "Real-world example: Pulling a wooden sled over dry grass is exhausting, but pulling it over slick snow or ice takes a fraction of the effort."
    },
    winch_teams: {
      title: "Oxen & Winch Pulling Force",
      definition: "The combined pulling power of oxen teams and capstan winches hauling the galley cradle uphill. It must overcome both gravity and friction without snapping the ropes.",
      analogy: "Real-world example: Tow trucks use geared winches to pull heavy cars steadily up a flatbed ramp."
    },
    pontoons: {
      title: "Pontoon Barges (N)",
      definition: "Flat-bottomed floating boats lashed side-by-side to support a bridge deck. Adding more pontoons shares the total weight across more hulls and shortens the gaps between them.",
      analogy: "Real-world example: Standing on a single thin pool float sinks it, but laying a plank across six floats lets a whole group walk across safely!"
    },
    deck_thickness: {
      title: "Timber Deck Thickness",
      definition: "How thick the oak roadway planks are between pontoons. Thicker beams resist bending under heavy cannons, though they add extra dead weight.",
      analogy: "Real-world example: A thick wooden bookshelf stays straight under heavy encyclopedias, while a thin board bows in the middle."
    },
    buoyancy: {
      title: "Buoyancy & Hull Width",
      definition: "Archimedes\u2019 Principle: water pushes upward on a boat with a force equal to the weight of water the hull pushes aside. Wider pontoons displace more water and carry heavier loads!",
      analogy: "Real-world example: A wide flat barge floats high in the water even when loaded with gravel, whereas a narrow canoe tips and sinks quickly."
    }
  };
  var TUTORIAL_SLIDES = [
    {
      role: "Master Engineer Orhan \xB7 Welcome",
      title: "Welcome to the 1453 Drafting Table!",
      body: "You are our lead Maritime & Siege Systems Engineer at the Golden Horn. Your mission is to solve three real historical engineering challenges using geometry and physics.",
      tip: "No guesswork needed! Every technical word with a blue ? badge can be tapped anytime for a plain-language explanation."
    },
    {
      role: "Master Engineer Orhan \xB7 Formula Builder",
      title: "Step 1: Assemble the Physics Formula",
      body: "In the right-hand Drafting Workbench, drag and drop (or simply tap!) the brass math blocks into the dashed blueprint slots to build the correct engineering equation.",
      tip: "If a block goes in the wrong slot, tap the slot to clear it and try again\u2014your mentor will guide you!"
    },
    {
      role: "Master Engineer Orhan \xB7 Live Simulation",
      title: "Step 2 & 3: Tune Sliders & Run Load Test",
      body: 'Slide the engineering levers to watch the harbor tension vectors shift live from Danger Red to Safe Emerald. Once your design is balanced, press "Run Load Test" to earn your glowing Blue Architectural Stamp!',
      tip: "Watch the Structural Strain bar closely: keep strain under 88% so iron chains, winch ropes, and wooden barges hold firm!"
    }
  ];
  var SCENARIOS = [
    {
      id: "chain",
      index: 0,
      shortTitle: "1. Boom Chain",
      title: "Golden Horn Iron Boom Chain",
      kicker: "CHALLENGE 1 OF 3 \xB7 HARBOR DEFENSE",
      equationLHS: "Tension =",
      slots: [
        { id: "s1", expectedBlockId: "load_w", suffix: " " },
        { id: "s2", expectedBlockId: "op_div", suffix: " " },
        { id: "s3", expectedBlockId: "two_sin", prefix: "( ", suffix: " )" }
      ],
      blocks: [
        { id: "load_w", label: "Load (W)", termKey: "tension" },
        { id: "op_div", label: "\xF7" },
        { id: "two_sin", label: "2 \xD7 sin(\u03B8)", termKey: "sag_angle" },
        { id: "op_mul", label: "\xD7" },
        { id: "cos_t", label: "cos(\u03B8)" }
      ],
      sliders: [
        {
          id: "sagAngle",
          label: "Chain Sag Angle (\u03B8)",
          termKey: "sag_angle",
          unit: "\xB0",
          min: 5,
          max: 40,
          step: 1,
          defaultValue: 8
        },
        {
          id: "buoys",
          label: "Floating Log Buoys",
          termKey: "buoys",
          unit: " logs",
          min: 4,
          max: 16,
          step: 1,
          defaultValue: 6
        },
        {
          id: "linkThick",
          label: "Iron Link Thickness",
          termKey: "link_thickness",
          unit: " cm",
          min: 4,
          max: 12,
          step: 1,
          defaultValue: 6
        }
      ],
      introSlides: [
        {
          role: "Master Engineer Orhan \xB7 Challenge 1",
          title: "The Golden Horn Iron Boom Chain",
          body: "In 1453, defenders stretched a massive wrought-iron chain across the harbor entrance to stop warships. If the chain is pulled too flat, the sideways pulling Tension shoots up and snaps the links!",
          tip: "Formula clue: Tension = Total Load (W) \xF7 (2 \xD7 sin(\u03B8)). A gentle sag angle reduces tension\u2014but do not sag past 32\xB0 or an enemy galley will ride right over the chain!"
        }
      ],
      successSummary: "Outstanding! Allowing a controlled catenary sag with buoyant support logs cut anchor tension dramatically while keeping the harbor mouth sealed.",
      evaluate: (v) => {
        const sagDeg = v.sagAngle ?? 8;
        const buoys = v.buoys ?? 6;
        const thick = v.linkThick ?? 6;
        const rad = sagDeg * Math.PI / 180;
        const ironWeight = 75 + thick * 7.5;
        const currentImpact = 95;
        const buoyLift = buoys * 5.2;
        const effectiveLoad = Math.max(45, ironWeight + currentImpact - buoyLift);
        const tension = effectiveLoad / (2 * Math.sin(rad));
        const chainLimit = 175 + (thick - 4) * 38;
        const strainRatio = tension / chainLimit;
        const tooLoose = sagDeg > 32;
        const isSafe = strainRatio <= 0.88 && !tooLoose;
        let failureReason = null;
        if (strainRatio > 0.88) {
          failureReason = "Chain Tension is too high! Increase the Sag Angle (\u03B8), add more Floating Log Buoys, or thicken the Iron Links.";
        } else if (tooLoose) {
          failureReason = "Sag Angle is above 32\xB0\u2014the chain dips too low and an enemy galley can skim over the boom!";
        }
        return {
          strainRatio,
          isSafe,
          failureReason,
          metrics: [
            {
              label: "CHAIN TENSION",
              value: `${Math.round(tension)} kN`,
              status: strainRatio > 0.95 ? "danger" : strainRatio > 0.8 ? "warn" : "safe"
            },
            {
              label: "ANCHOR LIMIT",
              value: `${Math.round(chainLimit)} kN`,
              status: "safe"
            },
            {
              label: "EFFECTIVE LOAD",
              value: `${Math.round(effectiveLoad)} kN`,
              status: "safe"
            },
            {
              label: "BARRIER CLEARANCE",
              value: tooLoose ? "TOO LOW!" : "SEALED",
              status: tooLoose ? "danger" : "safe"
            }
          ],
          visuals: {
            sagDeg,
            buoys,
            thick,
            tension,
            chainLimit,
            tooLoose: tooLoose ? 1 : 0
          }
        };
      }
    },
    {
      id: "slipway",
      index: 1,
      shortTitle: "2. Galata Slipway",
      title: "Galata Greased-Timber Slipway",
      kicker: "CHALLENGE 2 OF 3 \xB7 OVERLAND PORTAGE",
      equationLHS: "Winch Force =",
      slots: [
        { id: "s1", expectedBlockId: "w_sin" },
        { id: "s2", expectedBlockId: "op_plus" },
        { id: "s3", expectedBlockId: "mu_w_cos" }
      ],
      blocks: [
        { id: "w_sin", label: "W \xD7 sin(\u03B8)", termKey: "incline_angle" },
        { id: "op_plus", label: "+" },
        { id: "mu_w_cos", label: "\u03BC \xD7 W \xD7 cos(\u03B8)", termKey: "friction" },
        { id: "op_minus", label: "\u2212" },
        { id: "buoy_b", label: "Buoyancy", termKey: "buoyancy" }
      ],
      sliders: [
        {
          id: "inclineDeg",
          label: "Hill Incline Angle (\u03B8)",
          termKey: "incline_angle",
          unit: "\xB0",
          min: 6,
          max: 26,
          step: 1,
          defaultValue: 20
        },
        {
          id: "frictionMu",
          label: "Rail Grease Friction (\u03BC)",
          termKey: "friction",
          unit: "",
          min: 0.06,
          max: 0.44,
          step: 0.02,
          defaultValue: 0.36,
          format: (val) => val.toFixed(2)
        },
        {
          id: "oxenTeams",
          label: "Oxen & Winch Teams",
          termKey: "winch_teams",
          unit: " teams",
          min: 6,
          max: 24,
          step: 1,
          defaultValue: 10
        }
      ],
      introSlides: [
        {
          role: "Master Engineer Orhan \xB7 Challenge 2",
          title: "Hauling Warships Over Galata Hill",
          body: "To bypass the harbor chain, siege engineers laid wooden slipway rails over the Galata ridge and smeared them with animal tallow grease. Hauling a 520 kN galley uphill fights both gravity AND rail friction!",
          tip: "Formula clue: Winch Force = Gravity Down-Slope (W \xD7 sin(\u03B8)) + Rail Friction (\u03BC \xD7 W \xD7 cos(\u03B8)). Cut the hill slope and grease the timber rails so your oxen teams can pull without snapping the haul cables!"
        }
      ],
      successSummary: "Brilliant logistics! Greasing the oak rails slashed sliding friction, letting the oxen teams haul the galley smoothly over Galata ridge into the Golden Horn.",
      evaluate: (v) => {
        const deg = v.inclineDeg ?? 20;
        const mu = v.frictionMu ?? 0.36;
        const teams = v.oxenTeams ?? 10;
        const shipWeight = 520;
        const rad = deg * Math.PI / 180;
        const gravityPull = shipWeight * Math.sin(rad);
        const frictionPull = mu * shipWeight * Math.cos(rad);
        const requiredForce = gravityPull + frictionPull;
        const teamCapacity = teams * 16;
        const ropeLimit = 285;
        const ropeStrain = requiredForce / ropeLimit;
        const pullDeficit = requiredForce > teamCapacity;
        const strainRatio = Math.max(ropeStrain, pullDeficit ? requiredForce / Math.max(1, teamCapacity) : ropeStrain);
        const isSafe = ropeStrain <= 0.88 && !pullDeficit;
        let failureReason = null;
        if (ropeStrain > 0.88) {
          failureReason = "Haul cable tension exceeds safe limit! Lower the Incline Angle (\u03B8) or apply more tallow grease to reduce Friction (\u03BC).";
        } else if (pullDeficit) {
          failureReason = "Not enough pulling power\u2014the galley stalled on the slope! Add more Oxen & Winch Teams or reduce Friction (\u03BC).";
        }
        return {
          strainRatio,
          isSafe,
          failureReason,
          metrics: [
            {
              label: "REQUIRED FORCE",
              value: `${Math.round(requiredForce)} kN`,
              status: ropeStrain > 0.92 ? "danger" : ropeStrain > 0.8 ? "warn" : "safe"
            },
            {
              label: "TEAM PULL POWER",
              value: `${Math.round(teamCapacity)} kN`,
              status: pullDeficit ? "danger" : "safe"
            },
            {
              label: "GRAVITY + FRICTION",
              value: `${Math.round(gravityPull)} + ${Math.round(frictionPull)}`,
              status: "safe"
            },
            {
              label: "CABLE LIMIT",
              value: `${ropeLimit} kN`,
              status: ropeStrain > 0.88 ? "danger" : "safe"
            }
          ],
          visuals: {
            deg,
            mu,
            teams,
            requiredForce,
            teamCapacity,
            ropeLimit
          }
        };
      }
    },
    {
      id: "pontoon",
      index: 2,
      shortTitle: "3. Pontoon Span",
      title: "Bosphorus Pontoon-Bridge Span",
      kicker: "CHALLENGE 3 OF 3 \xB7 FLOATING BRIDGE",
      equationLHS: "Load / Pontoon =",
      slots: [
        { id: "s1", expectedBlockId: "total_w" },
        { id: "s2", expectedBlockId: "op_div" },
        { id: "s3", expectedBlockId: "num_n" }
      ],
      blocks: [
        { id: "total_w", label: "Total Load (W)", termKey: "buoyancy" },
        { id: "op_div", label: "\xF7" },
        { id: "num_n", label: "Pontoons (N)", termKey: "pontoons" },
        { id: "op_plus", label: "+" },
        { id: "sin_t", label: "sin(\u03B8)", termKey: "incline_angle" }
      ],
      sliders: [
        {
          id: "pontoons",
          label: "Pontoon Barges (N)",
          termKey: "pontoons",
          unit: " boats",
          min: 4,
          max: 12,
          step: 1,
          defaultValue: 5
        },
        {
          id: "hullWidth",
          label: "Pontoon Hull Width",
          termKey: "buoyancy",
          unit: " m",
          min: 2,
          max: 4.5,
          step: 0.25,
          defaultValue: 2.25,
          format: (val) => val.toFixed(2)
        },
        {
          id: "deckThick",
          label: "Oak Deck Thickness",
          termKey: "deck_thickness",
          unit: " cm",
          min: 10,
          max: 30,
          step: 2,
          defaultValue: 14
        }
      ],
      introSlides: [
        {
          role: "Master Engineer Orhan \xB7 Challenge 3",
          title: "The Floating Pontoon Bridge",
          body: "To roll heavy bronze siege cannons across the Golden Horn, we must lash buoyant wooden pontoon barges together beneath an oak roadway. Each barge must displace enough water to stay high above the waves!",
          tip: "Formula clue: Load per Pontoon = Total Load (W) \xF7 Pontoons (N). Add enough pontoons to shorten the gaps between decks, and widen the hulls for strong Archimedes buoyancy!"
        }
      ],
      successSummary: "Masterpiece of maritime engineering! Balanced buoyancy and sturdy timber spans carried the full siege convoy across the Golden Horn without a drop of flooding.",
      evaluate: (v) => {
        const n = v.pontoons ?? 5;
        const hullW = v.hullWidth ?? 2.25;
        const deckCm = v.deckThick ?? 14;
        const convoyLoad = 420;
        const deckDeadWeight = deckCm * 6.5;
        const totalLoad = convoyLoad + deckDeadWeight;
        const loadPerPontoon = totalLoad / n;
        const buoyancyCap = hullW * 34;
        const buoyStrain = loadPerPontoon / buoyancyCap;
        const spanGapM = 60 / n;
        const beamStrength = deckCm * 1.15;
        const spanStrain = spanGapM * 1.85 / beamStrength;
        const strainRatio = Math.max(buoyStrain, spanStrain);
        const isSafe = buoyStrain <= 0.86 && spanStrain <= 0.88;
        let failureReason = null;
        if (buoyStrain > 0.86) {
          failureReason = "Pontoons are sinking too deep! Add more Pontoon Barges (N) or widen the Hull Width for greater Buoyancy.";
        } else if (spanStrain > 0.88) {
          failureReason = "Roadway planks are flexing too far between barges! Add more Pontoons (N) or thicken the Oak Deck.";
        }
        return {
          strainRatio,
          isSafe,
          failureReason,
          metrics: [
            {
              label: "LOAD / PONTOON",
              value: `${Math.round(loadPerPontoon)} kN`,
              status: buoyStrain > 0.9 ? "danger" : buoyStrain > 0.78 ? "warn" : "safe"
            },
            {
              label: "BUOYANCY LIMIT",
              value: `${Math.round(buoyancyCap)} kN`,
              status: "safe"
            },
            {
              label: "SPAN GAP",
              value: `${spanGapM.toFixed(1)} m`,
              status: spanStrain > 0.88 ? "danger" : spanStrain > 0.75 ? "warn" : "safe"
            },
            {
              label: "DECK FLEX",
              value: `${Math.round(spanStrain * 100)}%`,
              status: spanStrain > 0.88 ? "danger" : spanStrain > 0.75 ? "warn" : "safe"
            }
          ],
          visuals: {
            n,
            hullW,
            deckCm,
            buoyStrain,
            spanStrain,
            loadPerPontoon,
            buoyancyCap
          }
        };
      }
    }
  ];
  function getScenarioById(id) {
    return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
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
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "golden_horn_siegeworks_mute",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_harbor.mp3",
        click: "assets/audio/sfx_click.wav",
        snap: "assets/audio/sfx_snap.wav",
        tick: "assets/audio/sfx_tick.wav",
        strain: "assets/audio/sfx_strain.wav",
        fail: "assets/audio/sfx_fail.wav",
        stamp: "assets/audio/sfx_stamp.wav",
        run: "assets/audio/sfx_run.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    play(name, opts) {
      this.manager.unlock();
      this.manager.playSfx(name, {
        volume: opts?.volume ?? 0.7,
        rate: opts?.rate ?? 1,
        jitter: opts?.jitter ?? 0.04
      });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/HarborScene.ts
  var HarborScene = class extends import_phaser.default.Scene {
    callbacks = null;
    bg;
    waterGfx;
    structGfx;
    vectorGfx;
    fxGfx;
    towerA;
    towerB;
    galley;
    pontoons = [];
    stampSprite;
    stampGlowRing;
    vectorLabels = [];
    currentScenario = "chain";
    sliderValues = {};
    lastEval = null;
    simTime = 0;
    // Test animation state
    testActive = false;
    testProgress = 0;
    testPassed = false;
    testReason = null;
    testResultFired = false;
    stampAnim = 0;
    // 0 = hidden, 0..1+ = showing
    shakeIntensity = 0;
    lastStrainSfxTime = -10;
    particles = [];
    // Cached focal stage coordinates
    stageCx = 480;
    stageCy = 360;
    stageScale = 1;
    constructor() {
      super({ key: "HarborScene" });
    }
    setCallbacks(cb) {
      this.callbacks = cb;
    }
    preload() {
      this.load.image("harbor_bg", "assets/backgrounds/harbor_blueprint.png");
      this.load.image("galley", "assets/sprites/galley.png");
      this.load.image("tower", "assets/sprites/tower.png");
      this.load.image("pontoon", "assets/sprites/pontoon.png");
      this.load.image("approved_stamp", "assets/sprites/approved_stamp.png");
    }
    create() {
      this.pontoons = [];
      this.vectorLabels = [];
      this.particles = [];
      this.testActive = false;
      this.testProgress = 0;
      this.stampAnim = 0;
      this.shakeIntensity = 0;
      this.bg = this.add.image(0, 0, "harbor_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.waterGfx = this.add.graphics().setDepth(2);
      this.structGfx = this.add.graphics().setDepth(5);
      this.towerA = this.add.image(0, 0, "tower").setDepth(8);
      this.towerB = this.add.image(0, 0, "tower").setDepth(8);
      this.galley = this.add.image(0, 0, "galley").setDepth(12);
      for (let i = 0; i < 12; i++) {
        const p = this.add.image(0, 0, "pontoon").setDepth(9).setVisible(false);
        this.pontoons.push(p);
      }
      this.vectorGfx = this.add.graphics().setDepth(15);
      this.fxGfx = this.add.graphics().setDepth(18);
      for (let i = 0; i < 4; i++) {
        const txt = this.add.text(0, 0, "", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "12px",
          color: "#ffffff",
          backgroundColor: "rgba(13, 34, 52, 0.86)",
          padding: { x: 6, y: 3 }
        }).setOrigin(0.5, 0.5).setDepth(16).setVisible(false);
        this.vectorLabels.push(txt);
      }
      this.stampGlowRing = this.add.graphics().setDepth(22);
      this.stampSprite = this.add.image(0, 0, "approved_stamp").setDepth(23).setVisible(false).setAlpha(0);
      this.handleResize(this.scale.gameSize);
      this.scale.on("resize", this.handleResize, this);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.handleResize, this);
      });
      this.setScenarioState("chain", this.getDefaultValues("chain"));
      this.callbacks?.onReady();
    }
    getDefaultValues(id) {
      const sc = getScenarioById(id);
      const out = {};
      for (const s of sc.sliders) out[s.id] = s.defaultValue;
      return out;
    }
    handleResize(gameSize) {
      const w = Math.max(320, gameSize.width);
      const h = Math.max(240, gameSize.height);
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w * 0.5, h * 0.5).setScale(bgScale);
      const isNarrow = w <= 860;
      if (isNarrow) {
        this.stageCx = w * 0.5;
        this.stageCy = h * 0.31;
        this.stageScale = Math.min(w / 720, h / 760);
      } else {
        const usableW = Math.max(420, w - 390);
        this.stageCx = usableW * 0.52;
        this.stageCy = Math.max(220, 62 + (h - 62) * 0.52);
        this.stageScale = Math.min(usableW / 760, (h - 80) / 560);
      }
      this.stageScale = import_phaser.default.Math.Clamp(this.stageScale, 0.58, 1.35);
    }
    setScenarioState(id, values) {
      const changedScenario = this.currentScenario !== id;
      this.currentScenario = id;
      this.sliderValues = { ...values };
      const scenario = getScenarioById(id);
      this.lastEval = scenario.evaluate(this.sliderValues);
      if (changedScenario) {
        this.testActive = false;
        this.testProgress = 0;
        this.stampAnim = 0;
        this.stampSprite.setVisible(false);
        this.stampGlowRing.clear();
        this.particles = [];
      }
      if (this.lastEval.strainRatio > 0.96 && this.simTime - this.lastStrainSfxTime > 1.2) {
        this.lastStrainSfxTime = this.simTime;
        gameAudio.play("strain", { volume: 0.35 });
      }
    }
    startLoadTest(formulaValid) {
      const scenario = getScenarioById(this.currentScenario);
      this.lastEval = scenario.evaluate(this.sliderValues);
      this.testActive = true;
      this.testProgress = 0;
      this.testResultFired = false;
      this.stampAnim = 0;
      this.stampSprite.setVisible(false);
      this.stampGlowRing.clear();
      if (!formulaValid) {
        this.testPassed = false;
        this.testReason = "Assemble the complete physics formula in Step 1 before running the load test!";
      } else {
        this.testPassed = this.lastEval.isSafe;
        this.testReason = this.lastEval.failureReason;
      }
      gameAudio.play("run", { volume: 0.75 });
    }
    isTestRunning() {
      return this.testActive;
    }
    getStageFocalPoint() {
      return { x: Math.round(this.stageCx), y: Math.round(this.stageCy) };
    }
    advanceSimulation(seconds) {
      const dt = Math.min(Math.max(seconds, 0), 0.1);
      this.simTime += dt;
      this.updateInternal(dt);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.simTime += dt;
      this.updateInternal(dt);
    }
    updateInternal(dt) {
      if (this.testActive) {
        this.testProgress += dt * 0.52;
        if (this.testProgress >= 1 && !this.testResultFired) {
          this.testResultFired = true;
          this.testActive = false;
          if (this.testPassed) {
            this.stampAnim = 0.01;
            gameAudio.play("stamp", { volume: 0.85 });
            this.spawnParticles(this.stageCx, this.stageCy, 3720959, 26, 170);
            this.spawnParticles(this.stageCx, this.stageCy, 8315135, 14, 110);
          } else {
            this.shakeIntensity = 10;
            gameAudio.play("fail", { volume: 0.85 });
            this.spawnParticles(this.stageCx, this.stageCy, 16739146, 22, 160);
          }
          this.callbacks?.onTestComplete(this.testPassed, this.testReason);
        }
      }
      if (this.stampAnim > 0) {
        this.stampAnim += dt * 2.2;
      }
      if (this.shakeIntensity > 0) {
        this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 24);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
        }
      }
      this.renderScene();
    }
    spawnParticles(x, y, color, count, speed) {
      for (let i = 0; i < count; i++) {
        const ang = Math.PI * 2 * i / count + (Math.random() - 0.5) * 0.5;
        const spd = speed * (0.45 + Math.random() * 0.75);
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.55 + Math.random() * 0.45,
          maxLife: 1,
          color,
          size: 2.5 + Math.random() * 3.5
        });
      }
    }
    strainColor(ratio) {
      if (ratio <= 0.72) return 2278795;
      if (ratio <= 0.88) return 16096779;
      return 15680580;
    }
    renderScene() {
      this.waterGfx.clear();
      this.structGfx.clear();
      this.vectorGfx.clear();
      this.fxGfx.clear();
      for (const lbl of this.vectorLabels) lbl.setVisible(false);
      const strain = this.lastEval?.strainRatio ?? 0.5;
      const liveJitter = strain > 0.92 ? (strain - 0.92) * 14 : 0;
      const totalShake = this.shakeIntensity + Math.min(liveJitter, 4.5);
      const jx = totalShake > 0 ? Math.sin(this.simTime * 55) * totalShake : 0;
      const jy = totalShake > 0 ? Math.cos(this.simTime * 47) * totalShake * 0.7 : 0;
      const cx = this.stageCx + jx;
      const cy = this.stageCy + jy;
      const s = this.stageScale;
      this.drawHarborAtmosphere(cx, cy, s);
      if (this.currentScenario === "chain") {
        this.renderChainScenario(cx, cy, s, strain);
      } else if (this.currentScenario === "slipway") {
        this.renderSlipwayScenario(cx, cy, s, strain);
      } else {
        this.renderPontoonScenario(cx, cy, s, strain);
      }
      for (const p of this.particles) {
        const alpha = import_phaser.default.Math.Clamp(p.life / p.maxLife, 0, 1);
        this.fxGfx.fillStyle(p.color, alpha);
        this.fxGfx.fillCircle(p.x, p.y, p.size * (0.4 + alpha * 0.6));
      }
      this.renderApprovalStamp(this.stageCx, this.stageCy, s);
    }
    drawHarborAtmosphere(cx, cy, s) {
      this.waterGfx.lineStyle(1.5, 10348287, 0.22);
      for (let i = 0; i < 7; i++) {
        const offset = (this.simTime * 22 + i * 75) % 440 - 220;
        const rx = cx + offset * s;
        const ry = cy + (i - 3) * 34 * s;
        this.waterGfx.beginPath();
        this.waterGfx.moveTo(rx - 26 * s, ry);
        this.waterGfx.lineTo(rx + 26 * s, ry + Math.sin(this.simTime * 2 + i) * 3 * s);
        this.waterGfx.strokePath();
      }
      this.waterGfx.lineStyle(1, 8315135, 0.2);
      this.waterGfx.strokeCircle(cx, cy, 215 * s);
    }
    renderChainScenario(cx, cy, s, strain) {
      const v = this.lastEval?.visuals ?? { sagDeg: 8, buoys: 6, thick: 6, tooLoose: 0 };
      const sagDeg = v.sagDeg ?? 8;
      const buoys = Math.round(v.buoys ?? 6);
      const thick = v.thick ?? 6;
      const tooLoose = (v.tooLoose ?? 0) > 0;
      for (const p of this.pontoons) p.setVisible(false);
      const topX = cx + 45 * s;
      const topY = cy - 165 * s;
      const botX = cx + 45 * s;
      const botY = cy + 165 * s;
      this.towerA.setVisible(true).setPosition(topX, topY).setScale(0.36 * s);
      this.towerB.setVisible(true).setPosition(botX, botY).setScale(0.36 * s);
      const sagDepth = (22 + sagDeg * 3.1) * s;
      const snapped = !this.testPassed && this.testResultFired && !tooLoose;
      const chainColor = this.strainColor(strain);
      const steps = 22;
      const midX = topX + sagDepth;
      const midY = (topY + botY) * 0.5;
      const linkWidth = (3 + thick * 0.45) * s;
      if (!snapped) {
        this.structGfx.lineStyle(linkWidth + 6 * s, chainColor, 0.28);
        this.drawQuadraticCurve(this.structGfx, topX, topY, midX, midY, botX, botY, steps);
        this.structGfx.lineStyle(linkWidth, 2238771, 0.95);
        this.drawQuadraticCurve(this.structGfx, topX, topY, midX, midY, botX, botY, steps);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const pt = this.quadPoint(topX, topY, midX, midY, botX, botY, t);
          this.structGfx.lineStyle(1.6 * s, 14212838, 0.65);
          this.structGfx.strokeCircle(pt.x, pt.y, linkWidth * 0.42);
        }
        for (let b = 1; b <= buoys; b++) {
          const t = b / (buoys + 1);
          const pt = this.quadPoint(topX, topY, midX, midY, botX, botY, t);
          const bob = Math.sin(this.simTime * 3.2 + b) * 2.5 * s;
          this.structGfx.fillStyle(12155704, 1);
          this.structGfx.lineStyle(1.5, 3875856, 0.9);
          this.structGfx.fillRoundedRect(pt.x - 10 * s, pt.y - 5 * s + bob, 20 * s, 10 * s, 4 * s);
          this.structGfx.strokeRoundedRect(pt.x - 10 * s, pt.y - 5 * s + bob, 20 * s, 10 * s, 4 * s);
        }
      } else {
        this.structGfx.lineStyle(linkWidth, 15680580, 0.9);
        this.structGfx.lineBetween(topX, topY, topX + 55 * s, topY + 90 * s);
        this.structGfx.lineBetween(botX, botY, botX + 55 * s, botY - 90 * s);
      }
      let galleyX = cx - 175 * s + Math.sin(this.simTime * 1.6) * 8 * s;
      const galleyY = cy + Math.cos(this.simTime * 2.1) * 4 * s;
      if (this.testActive || this.testResultFired) {
        const p = this.testActive ? this.testProgress : 1;
        if (this.testPassed) {
          const impactT = Math.min(p / 0.6, 1);
          const bounceT = Math.max(0, (p - 0.6) / 0.4);
          galleyX = import_phaser.default.Math.Linear(cx - 185 * s, cx - 20 * s, impactT) - bounceT * 52 * s;
        } else {
          galleyX = import_phaser.default.Math.Linear(cx - 185 * s, cx + 195 * s, p);
        }
      }
      this.galley.setVisible(true).setPosition(galleyX, galleyY).setRotation(0).setScale(0.42 * s);
      const vecLen = import_phaser.default.Math.Clamp(42 + strain * 65, 45, 115) * s;
      this.drawVectorArrow(topX, topY, topX + vecLen * 0.45, topY + vecLen * 0.72, chainColor, 3.5 * s);
      this.drawVectorArrow(botX, botY, botX + vecLen * 0.45, botY - vecLen * 0.72, chainColor, 3.5 * s);
      this.showLabel(0, topX + 74 * s, topY + 26 * s, `T = ${Math.round(v.tension ?? 0)} kN`);
      this.showLabel(1, midX + 34 * s, midY, `\u03B8 = ${Math.round(sagDeg)}\xB0`);
    }
    renderSlipwayScenario(cx, cy, s, strain) {
      const v = this.lastEval?.visuals ?? { deg: 20, mu: 0.36, teams: 10, requiredForce: 280, teamCapacity: 160 };
      const deg = v.deg ?? 20;
      const mu = v.mu ?? 0.36;
      for (const p of this.pontoons) p.setVisible(false);
      this.towerB.setVisible(false);
      const angleRad = -(deg * Math.PI) / 180;
      const halfLen = 205 * s;
      const dx = Math.cos(angleRad) * halfLen;
      const dy = Math.sin(angleRad) * halfLen;
      const startX = cx - dx;
      const startY = cy - dy;
      const endX = cx + dx;
      const endY = cy + dy;
      const nx = -Math.sin(angleRad);
      const ny = Math.cos(angleRad);
      this.structGfx.lineStyle(54 * s, 7031594, 0.65);
      this.structGfx.lineBetween(startX, startY, endX, endY);
      const ties = 16;
      this.structGfx.lineStyle(5 * s, 9133620, 0.92);
      for (let i = 0; i <= ties; i++) {
        const t = i / ties;
        const px = import_phaser.default.Math.Linear(startX, endX, t);
        const py = import_phaser.default.Math.Linear(startY, endY, t);
        this.structGfx.lineBetween(px - nx * 24 * s, py - ny * 24 * s, px + nx * 24 * s, py + ny * 24 * s);
      }
      const greaseAlpha = import_phaser.default.Math.Clamp(1 - (mu - 0.06) / 0.38, 0.1, 1);
      const railOffset = 15 * s;
      for (const sign of [-1, 1]) {
        const ox = nx * railOffset * sign;
        const oy = ny * railOffset * sign;
        this.structGfx.lineStyle(6 * s, 3876372, 0.95);
        this.structGfx.lineBetween(startX + ox, startY + oy, endX + ox, endY + oy);
        this.structGfx.lineStyle(2.8 * s, 8315135, 0.25 + greaseAlpha * 0.65);
        this.structGfx.lineBetween(startX + ox, startY + oy, endX + ox, endY + oy);
      }
      this.towerA.setVisible(true).setPosition(endX + Math.cos(angleRad) * 28 * s, endY + Math.sin(angleRad) * 28 * s).setScale(0.32 * s);
      let shipT = 0.26;
      if (this.testActive || this.testResultFired) {
        const p = this.testActive ? this.testProgress : 1;
        if (this.testPassed) {
          shipT = import_phaser.default.Math.Linear(0.22, 0.9, p);
        } else {
          shipT = p < 0.55 ? import_phaser.default.Math.Linear(0.22, 0.48, p / 0.55) : import_phaser.default.Math.Linear(0.48, 0.18, (p - 0.55) / 0.45);
        }
      }
      const shipX = import_phaser.default.Math.Linear(startX, endX, shipT);
      const shipY = import_phaser.default.Math.Linear(startY, endY, shipT);
      const ropeColor = this.strainColor(strain);
      this.structGfx.lineStyle(3 * s, ropeColor, 0.92);
      this.structGfx.lineBetween(shipX, shipY, this.towerA.x, this.towerA.y);
      this.galley.setVisible(true).setPosition(shipX, shipY).setRotation(angleRad).setScale(0.42 * s);
      const ux = Math.cos(angleRad);
      const uy = Math.sin(angleRad);
      const pullLen = import_phaser.default.Math.Clamp((v.teamCapacity ?? 160) / 350 * 110, 42, 110) * s;
      const resistLen = import_phaser.default.Math.Clamp((v.requiredForce ?? 260) / 350 * 110, 42, 115) * s;
      this.drawVectorArrow(shipX, shipY, shipX + ux * pullLen, shipY + uy * pullLen, 3720959, 3.8 * s);
      this.drawVectorArrow(shipX, shipY, shipX - ux * resistLen, shipY - uy * resistLen, ropeColor, 3.8 * s);
      this.showLabel(0, shipX + ux * (pullLen + 22 * s), shipY + uy * (pullLen + 22 * s) - 18 * s, `Winch ${Math.round(v.teamCapacity ?? 0)} kN`);
      this.showLabel(1, shipX - ux * (resistLen * 0.7), shipY - uy * (resistLen * 0.7) + 28 * s, `Drag ${Math.round(v.requiredForce ?? 0)} kN`);
      this.showLabel(2, startX + 30 * s, startY + 34 * s, `Slope ${Math.round(deg)}\xB0 \xB7 \u03BC=${mu.toFixed(2)}`);
    }
    renderPontoonScenario(cx, cy, s, strain) {
      const v = this.lastEval?.visuals ?? { n: 5, hullW: 2.25, deckCm: 14, buoyStrain: 1, spanStrain: 1 };
      const n = import_phaser.default.Math.Clamp(Math.round(v.n ?? 5), 4, 12);
      const hullW = v.hullW ?? 2.25;
      const deckCm = v.deckCm ?? 14;
      const buoyStrain = v.buoyStrain ?? 1;
      this.towerA.setVisible(true).setPosition(cx - 225 * s, cy).setScale(0.32 * s);
      this.towerB.setVisible(true).setPosition(cx + 225 * s, cy).setScale(0.32 * s);
      this.galley.setVisible(false);
      const spanLeft = cx - 190 * s;
      const spanRight = cx + 190 * s;
      let convoyT = 0.06;
      if (this.testActive || this.testResultFired) {
        const p = this.testActive ? this.testProgress : 1;
        convoyT = this.testPassed ? import_phaser.default.Math.Linear(0.06, 0.94, p) : import_phaser.default.Math.Linear(0.06, 0.52, p);
      }
      const convoyX = import_phaser.default.Math.Linear(spanLeft, spanRight, convoyT);
      for (let i = 0; i < this.pontoons.length; i++) {
        const pSprite = this.pontoons[i];
        if (i < n) {
          const t = (i + 0.5) / n;
          const px = import_phaser.default.Math.Linear(spanLeft, spanRight, t);
          const distToConvoy = Math.abs(px - convoyX) / (120 * s);
          const dip = Math.max(0, 1 - distToConvoy) * Math.min(buoyStrain, 1.4) * 14 * s;
          const bob = Math.sin(this.simTime * 2.8 + i * 0.9) * 2.5 * s;
          const py = cy + bob + dip;
          const scaleX = (0.18 + (hullW - 2) * 0.048) * s;
          const scaleY = 0.34 * s;
          pSprite.setVisible(true).setPosition(px, py).setScale(scaleX, scaleY);
          if (i === Math.floor(n / 2) || i === Math.floor(n / 2) - 1) {
            this.drawVectorArrow(px, py + 54 * s, px, py + 18 * s, 3720959, 3 * s);
            this.drawVectorArrow(px, py - 52 * s, px, py - 18 * s, this.strainColor(strain), 3 * s);
          }
        } else {
          pSprite.setVisible(false);
        }
      }
      const deckH = (16 + deckCm * 0.55) * s;
      const deckColor = this.strainColor(strain);
      this.structGfx.fillStyle(10119993, 0.94);
      this.structGfx.lineStyle(2.5 * s, deckColor, 0.95);
      this.structGfx.fillRect(spanLeft - 14 * s, cy - deckH * 0.5, spanRight - spanLeft + 28 * s, deckH);
      this.structGfx.strokeRect(spanLeft - 14 * s, cy - deckH * 0.5, spanRight - spanLeft + 28 * s, deckH);
      this.structGfx.lineStyle(1, 4927252, 0.55);
      for (let x = spanLeft; x <= spanRight; x += 14 * s) {
        this.structGfx.lineBetween(x, cy - deckH * 0.5, x, cy + deckH * 0.5);
      }
      const carriageDip = !this.testPassed && this.testResultFired ? 14 * s : 0;
      const carriageY = cy + carriageDip;
      this.structGfx.fillStyle(3811869, 1);
      this.structGfx.fillRoundedRect(convoyX - 24 * s, carriageY - 12 * s, 48 * s, 24 * s, 4 * s);
      this.structGfx.fillStyle(13143354, 1);
      this.structGfx.fillRoundedRect(convoyX - 16 * s, carriageY - 6 * s, 38 * s, 12 * s, 5 * s);
      this.structGfx.lineStyle(2, 16770209, 0.9);
      this.structGfx.strokeRoundedRect(convoyX - 16 * s, carriageY - 6 * s, 38 * s, 12 * s, 5 * s);
      this.showLabel(0, cx, cy - 68 * s, `Load/Boat: ${Math.round(v.loadPerPontoon ?? 0)} kN`);
      this.showLabel(1, cx, cy + 72 * s, `Buoyancy: ${Math.round(v.buoyancyCap ?? 0)} kN`);
    }
    renderApprovalStamp(cx, cy, s) {
      this.stampGlowRing.clear();
      if (this.stampAnim <= 0) {
        this.stampSprite.setVisible(false);
        return;
      }
      const t = Math.min(this.stampAnim, 1);
      const scale = import_phaser.default.Math.Linear(1.8, 0.72, t) * s;
      const alpha = import_phaser.default.Math.Clamp(t * 1.4, 0, 0.95);
      const pulse = 1 + Math.sin(this.simTime * 4) * 0.03;
      this.stampSprite.setVisible(true).setPosition(cx, cy).setScale(scale * pulse).setAlpha(alpha).setRotation(-0.14);
      const ringRadius = (92 + Math.min(this.stampAnim, 1.5) * 32) * s;
      const ringAlpha = Math.max(0.18, 0.65 - this.stampAnim * 0.12);
      this.stampGlowRing.lineStyle(3 * s, 3720959, ringAlpha);
      this.stampGlowRing.strokeCircle(cx, cy, ringRadius);
      this.stampGlowRing.lineStyle(1.5 * s, 10348287, ringAlpha * 0.75);
      this.stampGlowRing.strokeCircle(cx, cy, ringRadius + 10 * s);
    }
    drawQuadraticCurve(g, x0, y0, cx, cy, x1, y1, steps) {
      g.beginPath();
      g.moveTo(x0, y0);
      for (let i = 1; i <= steps; i++) {
        const pt = this.quadPoint(x0, y0, cx, cy, x1, y1, i / steps);
        g.lineTo(pt.x, pt.y);
      }
      g.strokePath();
    }
    quadPoint(x0, y0, cx, cy, x1, y1, t) {
      const u = 1 - t;
      return {
        x: u * u * x0 + 2 * u * t * cx + t * t * x1,
        y: u * u * y0 + 2 * u * t * cy + t * t * y1
      };
    }
    drawVectorArrow(x0, y0, x1, y1, color, width) {
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const headLen = 11 * this.stageScale;
      this.vectorGfx.lineStyle(width, color, 0.95);
      this.vectorGfx.lineBetween(x0, y0, x1, y1);
      this.vectorGfx.fillStyle(color, 0.98);
      this.vectorGfx.fillTriangle(
        x1,
        y1,
        x1 - Math.cos(ang - 0.45) * headLen,
        y1 - Math.sin(ang - 0.45) * headLen,
        x1 - Math.cos(ang + 0.45) * headLen,
        y1 - Math.sin(ang + 0.45) * headLen
      );
    }
    showLabel(idx, x, y, text) {
      const lbl = this.vectorLabels[idx];
      if (!lbl) return;
      lbl.setText(text).setPosition(x, y).setVisible(true);
    }
  };

  // src/ui.ts
  var UIController = class {
    cb;
    currentScenario = SCENARIOS[0];
    completedSet = /* @__PURE__ */ new Set();
    seenIntroSet = /* @__PURE__ */ new Set();
    // Per-scenario state
    slotAssignments = {};
    sliderValues = {};
    formulaComplete = false;
    lastEval = null;
    draggedBlockId = null;
    // Mentor modal queue
    mentorSlides = [];
    mentorIndex = 0;
    // DOM refs
    titleOverlay = document.getElementById("title-overlay");
    topHud = document.getElementById("top-hud");
    workspaceLayer = document.getElementById("workspace-layer");
    scenarioTabs = document.getElementById("scenario-tabs");
    hudScore = document.getElementById("hud-score");
    btnMute = document.getElementById("btn-mute");
    checklistItems = document.getElementById("checklist-items");
    checklistProgress = document.getElementById("checklist-progress");
    workbenchPanel = document.getElementById("workbench-panel");
    mobileToggleBtn = document.getElementById("mobile-toggle-btn");
    wbKicker = document.getElementById("wb-kicker");
    wbTitle = document.getElementById("wb-title");
    formulaEquation = document.getElementById("formula-equation");
    blockTray = document.getElementById("block-tray");
    formulaStatus = document.getElementById("formula-status");
    sliderList = document.getElementById("slider-list");
    strainPct = document.getElementById("strain-pct");
    strainFill = document.getElementById("strain-fill");
    telemetryMetrics = document.getElementById("telemetry-metrics");
    btnRunTest = document.getElementById("btn-run-test");
    mentorModal = document.getElementById("mentor-modal");
    mentorRole = document.getElementById("mentor-role");
    mentorTitle = document.getElementById("mentor-title");
    mentorBody = document.getElementById("mentor-body");
    mentorTip = document.getElementById("mentor-tip");
    mentorStepDots = document.getElementById("mentor-step-dots");
    btnMentorNext = document.getElementById("btn-mentor-next");
    tooltipModal = document.getElementById("tooltip-modal");
    tooltipTitle = document.getElementById("tooltip-title");
    tooltipDesc = document.getElementById("tooltip-desc");
    tooltipAnalogy = document.getElementById("tooltip-analogy");
    resultBanner = document.getElementById("result-banner");
    resultTitle = document.getElementById("result-title");
    resultDesc = document.getElementById("result-desc");
    btnResultAction = document.getElementById("btn-result-action");
    constructor(callbacks) {
      this.cb = callbacks;
      this.bindStaticEvents();
    }
    bindStaticEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.play("click");
        this.cb.onStartGame();
      });
      document.getElementById("btn-reset").addEventListener("click", () => {
        gameAudio.play("click");
        this.loadScenario(this.currentScenario.id, false);
      });
      this.btnRunTest.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        this.hideResultBanner();
        this.cb.onRunTest();
      });
      document.getElementById("btn-mentor").addEventListener("click", () => {
        gameAudio.play("click");
        this.showMentorSlides(this.currentScenario.introSlides);
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        gameAudio.play("click");
        const firstTerm = this.currentScenario.sliders[0]?.termKey ?? "tension";
        this.showTooltip(firstTerm);
      });
      this.btnMute.addEventListener("click", () => {
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "SFX On";
      });
      this.mobileToggleBtn.addEventListener("click", () => {
        gameAudio.play("click");
        const collapsed = this.workbenchPanel.classList.toggle("collapsed");
        this.mobileToggleBtn.textContent = collapsed ? "Open Panel" : "Hide Panel";
      });
      document.getElementById("btn-mentor-skip").addEventListener("click", () => {
        gameAudio.play("click");
        this.closeMentorModal();
      });
      this.btnMentorNext.addEventListener("click", () => {
        gameAudio.play("click");
        if (this.mentorIndex < this.mentorSlides.length - 1) {
          this.mentorIndex++;
          this.renderMentorSlide();
        } else {
          this.closeMentorModal();
        }
      });
      document.getElementById("btn-tooltip-close").addEventListener("click", () => {
        gameAudio.play("click");
        this.tooltipModal.classList.add("hidden");
      });
      this.tooltipModal.addEventListener("click", (e) => {
        if (e.target === this.tooltipModal) {
          this.tooltipModal.classList.add("hidden");
        }
      });
      this.btnResultAction.addEventListener("click", () => {
        gameAudio.play("click");
        this.hideResultBanner();
        if (this.btnResultAction.dataset.action === "next") {
          const nextIdx = (this.currentScenario.index + 1) % SCENARIOS.length;
          this.cb.onSelectScenario(SCENARIOS[nextIdx].id);
        }
      });
    }
    setCompletedScenarios(ids) {
      this.completedSet = new Set(ids);
      this.renderScenarioTabs();
      this.hudScore.textContent = `STAMPS: ${this.completedSet.size} / ${SCENARIOS.length}`;
    }
    showGameplay(showTutorial) {
      this.titleOverlay.classList.add("hidden");
      this.topHud.style.display = "flex";
      this.workspaceLayer.style.display = "flex";
      this.btnMute.textContent = gameAudio.isMuted() ? "Muted" : "SFX On";
      this.renderScenarioTabs();
      if (showTutorial) {
        this.showMentorSlides([...TUTORIAL_SLIDES, ...this.currentScenario.introSlides]);
        this.seenIntroSet.add(this.currentScenario.id);
      }
    }
    loadScenario(id, showIntroIfNew = true) {
      this.currentScenario = getScenarioById(id);
      this.slotAssignments = {};
      for (const s of this.currentScenario.slots) {
        this.slotAssignments[s.id] = null;
      }
      this.sliderValues = {};
      for (const sl of this.currentScenario.sliders) {
        this.sliderValues[sl.id] = sl.defaultValue;
      }
      this.formulaComplete = false;
      this.hideResultBanner();
      this.wbKicker.textContent = this.currentScenario.kicker;
      this.wbTitle.textContent = this.currentScenario.title;
      this.renderScenarioTabs();
      this.renderFormulaBuilder();
      this.renderSliders();
      this.evaluateAndRefresh();
      this.cb.onFormulaChange(false);
      this.cb.onSliderChange({ ...this.sliderValues });
      if (showIntroIfNew && !this.seenIntroSet.has(id)) {
        this.seenIntroSet.add(id);
        this.showMentorSlides(this.currentScenario.introSlides);
      }
    }
    getSliderValues() {
      return { ...this.sliderValues };
    }
    isFormulaComplete() {
      return this.formulaComplete;
    }
    isDesignSafe() {
      return Boolean(this.lastEval?.isSafe);
    }
    showTestResult(passed, reason) {
      this.resultBanner.classList.remove("hidden", "fail");
      if (passed) {
        this.completedSet.add(this.currentScenario.id);
        this.renderScenarioTabs();
        this.hudScore.textContent = `STAMPS: ${this.completedSet.size} / ${SCENARIOS.length}`;
        this.renderChecklist();
        const allDone = this.completedSet.size >= SCENARIOS.length;
        this.resultTitle.textContent = allDone ? "Master Siege Engineer! All 3 Schematics Approved!" : "Schematic Approved!";
        this.resultDesc.textContent = this.currentScenario.successSummary;
        this.btnResultAction.textContent = allDone ? "Explore Again" : "Next Challenge \u2192";
        this.btnResultAction.dataset.action = allDone ? "close" : "next";
      } else {
        this.resultBanner.classList.add("fail");
        this.resultTitle.textContent = "Structural Warning \u2014 Adjust & Retry";
        this.resultDesc.textContent = reason ?? "Your design strained beyond safe limits. Tune the sliders and try again!";
        this.btnResultAction.textContent = "Adjust Design";
        this.btnResultAction.dataset.action = "close";
      }
    }
    hideResultBanner() {
      this.resultBanner.classList.add("hidden");
    }
    renderScenarioTabs() {
      this.scenarioTabs.innerHTML = "";
      for (const sc of SCENARIOS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "scenario-tab";
        if (sc.id === this.currentScenario.id) btn.classList.add("active");
        const done = this.completedSet.has(sc.id);
        if (done) btn.classList.add("completed");
        btn.innerHTML = `<span>${sc.shortTitle}</span>${done ? '<span class="tab-badge">\u2713</span>' : ""}`;
        btn.addEventListener("click", () => {
          gameAudio.play("click");
          this.cb.onSelectScenario(sc.id);
        });
        this.scenarioTabs.appendChild(btn);
      }
    }
    renderFormulaBuilder() {
      this.formulaEquation.innerHTML = "";
      const lhs = document.createElement("span");
      lhs.textContent = this.currentScenario.equationLHS;
      this.formulaEquation.appendChild(lhs);
      for (const slot of this.currentScenario.slots) {
        if (slot.prefix) {
          const pre = document.createElement("span");
          pre.textContent = slot.prefix;
          this.formulaEquation.appendChild(pre);
        }
        const assignedId = this.slotAssignments[slot.id];
        const assignedBlock = this.currentScenario.blocks.find((b) => b.id === assignedId);
        const el = document.createElement("button");
        el.type = "button";
        el.className = "formula-slot";
        el.dataset.slotId = slot.id;
        el.textContent = assignedBlock ? assignedBlock.label : "Drop ?";
        if (assignedBlock) {
          el.classList.add("filled");
          if (assignedBlock.id === slot.expectedBlockId) {
            el.classList.add("correct");
          } else {
            el.classList.add("wrong");
          }
        }
        el.addEventListener("click", () => {
          if (this.slotAssignments[slot.id]) {
            this.slotAssignments[slot.id] = null;
            gameAudio.play("click");
            this.afterFormulaUpdate();
          }
        });
        el.addEventListener("dragover", (e) => {
          e.preventDefault();
          el.classList.add("drag-over");
        });
        el.addEventListener("dragleave", () => el.classList.remove("drag-over"));
        el.addEventListener("drop", (e) => {
          e.preventDefault();
          el.classList.remove("drag-over");
          const blockId = e.dataTransfer?.getData("text/plain") || this.draggedBlockId;
          if (blockId) {
            this.assignBlockToSlot(slot.id, blockId);
          }
        });
        this.formulaEquation.appendChild(el);
        if (slot.suffix) {
          const suf = document.createElement("span");
          suf.textContent = slot.suffix;
          this.formulaEquation.appendChild(suf);
        }
      }
      this.blockTray.innerHTML = "";
      const usedSet = new Set(Object.values(this.slotAssignments).filter(Boolean));
      for (const block of this.currentScenario.blocks) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "math-block";
        btn.textContent = block.label;
        btn.draggable = true;
        const isUsed = usedSet.has(block.id);
        if (isUsed) btn.classList.add("used");
        btn.addEventListener("dragstart", (e) => {
          this.draggedBlockId = block.id;
          e.dataTransfer?.setData("text/plain", block.id);
        });
        btn.addEventListener("dragend", () => {
          this.draggedBlockId = null;
        });
        btn.addEventListener("click", () => {
          const targetSlot = this.currentScenario.slots.find((s) => !this.slotAssignments[s.id]) ?? this.currentScenario.slots.find((s) => this.slotAssignments[s.id] !== s.expectedBlockId);
          if (targetSlot) {
            this.assignBlockToSlot(targetSlot.id, block.id);
          }
        });
        this.blockTray.appendChild(btn);
      }
      const allFilled = this.currentScenario.slots.every((s) => Boolean(this.slotAssignments[s.id]));
      const allCorrect = this.currentScenario.slots.every(
        (s) => this.slotAssignments[s.id] === s.expectedBlockId
      );
      this.formulaComplete = allCorrect;
      if (allCorrect) {
        this.formulaStatus.className = "formula-status ok";
        this.formulaStatus.textContent = "\u2713 Formula Verified! Now tune the sliders below.";
      } else if (allFilled) {
        this.formulaStatus.className = "formula-status hint";
        this.formulaStatus.textContent = "Check red slots \u2014 tap a red slot to swap blocks, or ask Mentor!";
      } else {
        this.formulaStatus.className = "formula-status";
        this.formulaStatus.textContent = "";
      }
    }
    assignBlockToSlot(slotId, blockId) {
      for (const key of Object.keys(this.slotAssignments)) {
        if (this.slotAssignments[key] === blockId) {
          this.slotAssignments[key] = null;
        }
      }
      this.slotAssignments[slotId] = blockId;
      gameAudio.play("snap");
      this.afterFormulaUpdate();
    }
    afterFormulaUpdate() {
      this.renderFormulaBuilder();
      this.renderChecklist();
      this.cb.onFormulaChange(this.formulaComplete);
    }
    renderSliders() {
      this.sliderList.innerHTML = "";
      for (const sl of this.currentScenario.sliders) {
        const row = document.createElement("div");
        row.className = "slider-row";
        const top = document.createElement("div");
        top.className = "slider-top";
        const termBtn = document.createElement("span");
        termBtn.className = "term-link";
        termBtn.innerHTML = `${sl.label} <span class="term-q">?</span>`;
        termBtn.addEventListener("click", () => {
          gameAudio.play("click");
          this.showTooltip(sl.termKey);
        });
        const valBadge = document.createElement("span");
        valBadge.className = "slider-val";
        const curVal = this.sliderValues[sl.id];
        valBadge.textContent = `${sl.format ? sl.format(curVal) : curVal}${sl.unit}`;
        top.appendChild(termBtn);
        top.appendChild(valBadge);
        const input = document.createElement("input");
        input.type = "range";
        input.className = "slider-input";
        input.min = String(sl.min);
        input.max = String(sl.max);
        input.step = String(sl.step);
        input.value = String(curVal);
        input.addEventListener("input", () => {
          const num = parseFloat(input.value);
          this.sliderValues[sl.id] = num;
          valBadge.textContent = `${sl.format ? sl.format(num) : num}${sl.unit}`;
          gameAudio.play("tick", { volume: 0.32 });
          this.evaluateAndRefresh();
          this.cb.onSliderChange({ ...this.sliderValues });
        });
        row.appendChild(top);
        row.appendChild(input);
        this.sliderList.appendChild(row);
      }
    }
    evaluateAndRefresh() {
      this.lastEval = this.currentScenario.evaluate(this.sliderValues);
      const pct = Math.round(this.lastEval.strainRatio * 100);
      this.strainPct.textContent = `${pct}%`;
      this.strainFill.style.width = `${Math.min(100, Math.max(4, pct))}%`;
      if (this.lastEval.strainRatio <= 0.75) {
        this.strainFill.style.background = "#22c58b";
      } else if (this.lastEval.strainRatio <= 0.88) {
        this.strainFill.style.background = "#f59e0b";
      } else {
        this.strainFill.style.background = "#ef4444";
      }
      this.telemetryMetrics.innerHTML = "";
      for (const m of this.lastEval.metrics) {
        const cell = document.createElement("div");
        cell.className = "metric-cell";
        const color = m.status === "danger" ? "#ff9388" : m.status === "warn" ? "#ffd075" : "#8ef0c8";
        cell.innerHTML = `<span>${m.label}</span><strong style="color:${color}">${m.value}</strong>`;
        this.telemetryMetrics.appendChild(cell);
      }
      this.renderChecklist();
    }
    renderChecklist() {
      const step1Done = this.formulaComplete;
      const step2Done = Boolean(this.lastEval?.isSafe);
      const step3Done = this.completedSet.has(this.currentScenario.id);
      const doneCount = (step1Done ? 1 : 0) + (step2Done ? 1 : 0) + (step3Done ? 1 : 0);
      this.checklistProgress.textContent = `${doneCount}/3`;
      const items = [
        { label: "Assemble physics formula blocks", done: step1Done },
        { label: "Balance sliders into safe strain zone", done: step2Done },
        { label: "Pass Load Test & earn Blue Stamp", done: step3Done }
      ];
      this.checklistItems.innerHTML = "";
      for (const it of items) {
        const li = document.createElement("li");
        li.className = `checklist-item${it.done ? " done" : ""}`;
        li.innerHTML = `<span class="check-box">${it.done ? "\u2713" : ""}</span><span>${it.label}</span>`;
        this.checklistItems.appendChild(li);
      }
    }
    showMentorSlides(slides) {
      if (!slides.length) return;
      this.mentorSlides = slides;
      this.mentorIndex = 0;
      this.renderMentorSlide();
      document.getElementById("ui-root").style.display = "none";
      this.mentorModal.classList.remove("hidden");
    }
    closeMentorModal() {
      this.mentorModal.classList.add("hidden");
      document.getElementById("ui-root").style.display = "flex";
    }
    renderMentorSlide() {
      const slide = this.mentorSlides[this.mentorIndex];
      this.mentorRole.textContent = slide.role;
      this.mentorTitle.textContent = slide.title;
      this.mentorBody.textContent = slide.body;
      this.mentorTip.textContent = slide.tip;
      this.mentorStepDots.textContent = this.mentorSlides.length > 1 ? `Step ${this.mentorIndex + 1} of ${this.mentorSlides.length}` : "Engineering Brief";
      this.btnMentorNext.textContent = this.mentorIndex < this.mentorSlides.length - 1 ? "Next \u2192" : "Let's Build!";
    }
    showTooltip(termKey) {
      const entry = GLOSSARY[termKey] ?? GLOSSARY.tension;
      this.tooltipTitle.textContent = entry.title;
      this.tooltipDesc.textContent = entry.definition;
      this.tooltipAnalogy.textContent = entry.analogy;
      this.tooltipModal.classList.remove("hidden");
    }
  };

  // src/main.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    completedScenarios: [],
    tutorialSeen: false,
    score: 0
  };
  async function bootstrap() {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    }
    const rawSave = await loadState("golden_horn_save", DEFAULT_SAVE);
    const saveData = {
      ...DEFAULT_SAVE,
      ...rawSave && typeof rawSave === "object" ? rawSave : {},
      completedScenarios: Array.isArray(rawSave?.completedScenarios) ? rawSave.completedScenarios.filter(
        (id) => id === "chain" || id === "slipway" || id === "pontoon"
      ) : [],
      score: Number.isFinite(rawSave?.score) ? Number(rawSave.score) : 0
    };
    void gameAudio.preload();
    const runtimeState = {
      screen: "title",
      score: saveData.score,
      lives: 3,
      scenarioId: "chain",
      formulaComplete: false,
      isSafeDesign: false,
      testRunning: false,
      completedScenarios: [...saveData.completedScenarios],
      player: { x: 480, y: 360 }
    };
    const scene = new HarborScene();
    const ui = new UIController({
      onStartGame: () => {
        runtimeState.screen = "playing";
        const showTutorial = !saveData.tutorialSeen;
        saveData.tutorialSeen = true;
        void saveState("golden_horn_save", saveData);
        ui.showGameplay(showTutorial);
        ui.loadScenario(runtimeState.scenarioId, false);
      },
      onSelectScenario: (id) => {
        runtimeState.scenarioId = id;
        ui.loadScenario(id, true);
        scene.setScenarioState(id, ui.getSliderValues());
        runtimeState.isSafeDesign = ui.isDesignSafe();
        runtimeState.formulaComplete = ui.isFormulaComplete();
      },
      onSliderChange: (values) => {
        scene.setScenarioState(runtimeState.scenarioId, values);
        runtimeState.isSafeDesign = ui.isDesignSafe();
      },
      onFormulaChange: (isComplete) => {
        runtimeState.formulaComplete = isComplete;
      },
      onRunTest: () => {
        runtimeState.testRunning = true;
        scene.startLoadTest(ui.isFormulaComplete());
      }
    });
    ui.setCompletedScenarios(saveData.completedScenarios);
    scene.setCallbacks({
      onReady: () => {
        runtimeState.player = scene.getStageFocalPoint();
      },
      onTestComplete: (passed, reason) => {
        runtimeState.testRunning = false;
        if (passed && !saveData.completedScenarios.includes(runtimeState.scenarioId)) {
          saveData.completedScenarios.push(runtimeState.scenarioId);
          saveData.score = saveData.completedScenarios.length * 100;
          runtimeState.score = saveData.score;
          runtimeState.completedScenarios = [...saveData.completedScenarios];
          void saveState("golden_horn_save", saveData);
        }
        ui.showTestResult(passed, reason);
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#102a3c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    registerAutoSave(() => ({ golden_horn_save: saveData }), { intervalMs: 12e3 });
    window.game = {
      state: runtimeState,
      sim: (seconds) => {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.advanceSimulation(dt);
        }
        runtimeState.player = scene.getStageFocalPoint();
        runtimeState.testRunning = scene.isTestRunning();
      },
      pause: () => {
        game.scene.pause("HarborScene");
      },
      resume: () => {
        game.scene.resume("HarborScene");
      },
      selectScenario: (id) => {
        runtimeState.scenarioId = id;
        ui.loadScenario(id, false);
        scene.setScenarioState(id, ui.getSliderValues());
      },
      runTest: () => {
        runtimeState.testRunning = true;
        scene.startLoadTest(ui.isFormulaComplete());
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUVBeTZEVy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL0hhcmJvclNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuYXJpb3MudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlLCByZWdpc3RlckF1dG9TYXZlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVSdW50aW1lU3RhdGUsIFNhdmVEYXRhLCBTY2VuYXJpb0lkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIYXJib3JTY2VuZSB9IGZyb20gJy4vSGFyYm9yU2NlbmUnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcblxuY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgY29tcGxldGVkU2NlbmFyaW9zOiBbXSxcbiAgdHV0b3JpYWxTZWVuOiBmYWxzZSxcbiAgc2NvcmU6IDAsXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgYnJpZWZseSBmb3Igb2ZmbGluZSBPRkwgZm9udHMgc28gQ2FudmFzIHRleHQgcmVuZGVycyBjbGVhbmx5XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA2MDApKSxcbiAgICBdKTtcbiAgfVxuXG4gIGNvbnN0IHJhd1NhdmUgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlRGF0YT4+KCdnb2xkZW5faG9ybl9zYXZlJywgREVGQVVMVF9TQVZFKTtcbiAgY29uc3Qgc2F2ZURhdGE6IFNhdmVEYXRhID0ge1xuICAgIC4uLkRFRkFVTFRfU0FWRSxcbiAgICAuLi4ocmF3U2F2ZSAmJiB0eXBlb2YgcmF3U2F2ZSA9PT0gJ29iamVjdCcgPyByYXdTYXZlIDoge30pLFxuICAgIGNvbXBsZXRlZFNjZW5hcmlvczogQXJyYXkuaXNBcnJheShyYXdTYXZlPy5jb21wbGV0ZWRTY2VuYXJpb3MpXG4gICAgICA/IChyYXdTYXZlLmNvbXBsZXRlZFNjZW5hcmlvcy5maWx0ZXIoXG4gICAgICAgICAgKGlkKTogaWQgaXMgU2NlbmFyaW9JZCA9PiBpZCA9PT0gJ2NoYWluJyB8fCBpZCA9PT0gJ3NsaXB3YXknIHx8IGlkID09PSAncG9udG9vbicsXG4gICAgICAgICkpXG4gICAgICA6IFtdLFxuICAgIHNjb3JlOiBOdW1iZXIuaXNGaW5pdGUocmF3U2F2ZT8uc2NvcmUpID8gTnVtYmVyKHJhd1NhdmUuc2NvcmUpIDogMCxcbiAgfTtcblxuICB2b2lkIGdhbWVBdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgcnVudGltZVN0YXRlOiBHYW1lUnVudGltZVN0YXRlID0ge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBzY29yZTogc2F2ZURhdGEuc2NvcmUsXG4gICAgbGl2ZXM6IDMsXG4gICAgc2NlbmFyaW9JZDogJ2NoYWluJyxcbiAgICBmb3JtdWxhQ29tcGxldGU6IGZhbHNlLFxuICAgIGlzU2FmZURlc2lnbjogZmFsc2UsXG4gICAgdGVzdFJ1bm5pbmc6IGZhbHNlLFxuICAgIGNvbXBsZXRlZFNjZW5hcmlvczogWy4uLnNhdmVEYXRhLmNvbXBsZXRlZFNjZW5hcmlvc10sXG4gICAgcGxheWVyOiB7IHg6IDQ4MCwgeTogMzYwIH0sXG4gIH07XG5cbiAgY29uc3Qgc2NlbmUgPSBuZXcgSGFyYm9yU2NlbmUoKTtcblxuICBjb25zdCB1aSA9IG5ldyBVSUNvbnRyb2xsZXIoe1xuICAgIG9uU3RhcnRHYW1lOiAoKSA9PiB7XG4gICAgICBydW50aW1lU3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgY29uc3Qgc2hvd1R1dG9yaWFsID0gIXNhdmVEYXRhLnR1dG9yaWFsU2VlbjtcbiAgICAgIHNhdmVEYXRhLnR1dG9yaWFsU2VlbiA9IHRydWU7XG4gICAgICB2b2lkIHNhdmVTdGF0ZSgnZ29sZGVuX2hvcm5fc2F2ZScsIHNhdmVEYXRhKTtcbiAgICAgIHVpLnNob3dHYW1lcGxheShzaG93VHV0b3JpYWwpO1xuICAgICAgdWkubG9hZFNjZW5hcmlvKHJ1bnRpbWVTdGF0ZS5zY2VuYXJpb0lkLCBmYWxzZSk7XG4gICAgfSxcbiAgICBvblNlbGVjdFNjZW5hcmlvOiAoaWQpID0+IHtcbiAgICAgIHJ1bnRpbWVTdGF0ZS5zY2VuYXJpb0lkID0gaWQ7XG4gICAgICB1aS5sb2FkU2NlbmFyaW8oaWQsIHRydWUpO1xuICAgICAgc2NlbmUuc2V0U2NlbmFyaW9TdGF0ZShpZCwgdWkuZ2V0U2xpZGVyVmFsdWVzKCkpO1xuICAgICAgcnVudGltZVN0YXRlLmlzU2FmZURlc2lnbiA9IHVpLmlzRGVzaWduU2FmZSgpO1xuICAgICAgcnVudGltZVN0YXRlLmZvcm11bGFDb21wbGV0ZSA9IHVpLmlzRm9ybXVsYUNvbXBsZXRlKCk7XG4gICAgfSxcbiAgICBvblNsaWRlckNoYW5nZTogKHZhbHVlcykgPT4ge1xuICAgICAgc2NlbmUuc2V0U2NlbmFyaW9TdGF0ZShydW50aW1lU3RhdGUuc2NlbmFyaW9JZCwgdmFsdWVzKTtcbiAgICAgIHJ1bnRpbWVTdGF0ZS5pc1NhZmVEZXNpZ24gPSB1aS5pc0Rlc2lnblNhZmUoKTtcbiAgICB9LFxuICAgIG9uRm9ybXVsYUNoYW5nZTogKGlzQ29tcGxldGUpID0+IHtcbiAgICAgIHJ1bnRpbWVTdGF0ZS5mb3JtdWxhQ29tcGxldGUgPSBpc0NvbXBsZXRlO1xuICAgIH0sXG4gICAgb25SdW5UZXN0OiAoKSA9PiB7XG4gICAgICBydW50aW1lU3RhdGUudGVzdFJ1bm5pbmcgPSB0cnVlO1xuICAgICAgc2NlbmUuc3RhcnRMb2FkVGVzdCh1aS5pc0Zvcm11bGFDb21wbGV0ZSgpKTtcbiAgICB9LFxuICB9KTtcblxuICB1aS5zZXRDb21wbGV0ZWRTY2VuYXJpb3Moc2F2ZURhdGEuY29tcGxldGVkU2NlbmFyaW9zKTtcblxuICBzY2VuZS5zZXRDYWxsYmFja3Moe1xuICAgIG9uUmVhZHk6ICgpID0+IHtcbiAgICAgIHJ1bnRpbWVTdGF0ZS5wbGF5ZXIgPSBzY2VuZS5nZXRTdGFnZUZvY2FsUG9pbnQoKTtcbiAgICB9LFxuICAgIG9uVGVzdENvbXBsZXRlOiAocGFzc2VkLCByZWFzb24pID0+IHtcbiAgICAgIHJ1bnRpbWVTdGF0ZS50ZXN0UnVubmluZyA9IGZhbHNlO1xuICAgICAgaWYgKHBhc3NlZCAmJiAhc2F2ZURhdGEuY29tcGxldGVkU2NlbmFyaW9zLmluY2x1ZGVzKHJ1bnRpbWVTdGF0ZS5zY2VuYXJpb0lkKSkge1xuICAgICAgICBzYXZlRGF0YS5jb21wbGV0ZWRTY2VuYXJpb3MucHVzaChydW50aW1lU3RhdGUuc2NlbmFyaW9JZCk7XG4gICAgICAgIHNhdmVEYXRhLnNjb3JlID0gc2F2ZURhdGEuY29tcGxldGVkU2NlbmFyaW9zLmxlbmd0aCAqIDEwMDtcbiAgICAgICAgcnVudGltZVN0YXRlLnNjb3JlID0gc2F2ZURhdGEuc2NvcmU7XG4gICAgICAgIHJ1bnRpbWVTdGF0ZS5jb21wbGV0ZWRTY2VuYXJpb3MgPSBbLi4uc2F2ZURhdGEuY29tcGxldGVkU2NlbmFyaW9zXTtcbiAgICAgICAgdm9pZCBzYXZlU3RhdGUoJ2dvbGRlbl9ob3JuX3NhdmUnLCBzYXZlRGF0YSk7XG4gICAgICB9XG4gICAgICB1aS5zaG93VGVzdFJlc3VsdChwYXNzZWQsIHJlYXNvbik7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxMDJhM2MnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gUmVnaXN0ZXIgc2VhbWxlc3MgdGFiLWNsb3NlICYgcGVyaW9kaWMgYXV0by1zYXZlXG4gIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gKHsgZ29sZGVuX2hvcm5fc2F2ZTogc2F2ZURhdGEgfSksIHsgaW50ZXJ2YWxNczogMTIwMDAgfSk7XG5cbiAgLy8gRXhwb3NlIHR5cGVkIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgZGV0ZXJtaW5pc3RpYyB0ZXN0aW5nICYgZGVidWdnaW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiBydW50aW1lU3RhdGUsXG4gICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4wNSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2NlbmUuYWR2YW5jZVNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgICAgcnVudGltZVN0YXRlLnBsYXllciA9IHNjZW5lLmdldFN0YWdlRm9jYWxQb2ludCgpO1xuICAgICAgcnVudGltZVN0YXRlLnRlc3RSdW5uaW5nID0gc2NlbmUuaXNUZXN0UnVubmluZygpO1xuICAgIH0sXG4gICAgcGF1c2U6ICgpID0+IHtcbiAgICAgIGdhbWUuc2NlbmUucGF1c2UoJ0hhcmJvclNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWU6ICgpID0+IHtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdIYXJib3JTY2VuZScpO1xuICAgIH0sXG4gICAgc2VsZWN0U2NlbmFyaW86IChpZDogU2NlbmFyaW9JZCkgPT4ge1xuICAgICAgcnVudGltZVN0YXRlLnNjZW5hcmlvSWQgPSBpZDtcbiAgICAgIHVpLmxvYWRTY2VuYXJpbyhpZCwgZmFsc2UpO1xuICAgICAgc2NlbmUuc2V0U2NlbmFyaW9TdGF0ZShpZCwgdWkuZ2V0U2xpZGVyVmFsdWVzKCkpO1xuICAgIH0sXG4gICAgcnVuVGVzdDogKCkgPT4ge1xuICAgICAgcnVudGltZVN0YXRlLnRlc3RSdW5uaW5nID0gdHJ1ZTtcbiAgICAgIHNjZW5lLnN0YXJ0TG9hZFRlc3QodWkuaXNGb3JtdWxhQ29tcGxldGUoKSk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7IFNjZW5hcmlvSWQsIFNpbXVsYXRpb25FdmFsIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBnZXRTY2VuYXJpb0J5SWQgfSBmcm9tICcuL3NjZW5hcmlvcyc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcblxuZXhwb3J0IGludGVyZmFjZSBTY2VuZUNhbGxiYWNrcyB7XG4gIG9uUmVhZHk6ICgpID0+IHZvaWQ7XG4gIG9uVGVzdENvbXBsZXRlOiAocGFzc2VkOiBib29sZWFuLCByZWFzb246IHN0cmluZyB8IG51bGwpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQYXJ0aWNsZURvdCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgSGFyYm9yU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGNhbGxiYWNrczogU2NlbmVDYWxsYmFja3MgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBiZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB3YXRlckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzdHJ1Y3RHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdmVjdG9yR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgdG93ZXJBITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRvd2VyQiE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBnYWxsZXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcG9udG9vbnM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgc3RhbXBTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc3RhbXBHbG93UmluZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB2ZWN0b3JMYWJlbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcblxuICBwcml2YXRlIGN1cnJlbnRTY2VuYXJpbzogU2NlbmFyaW9JZCA9ICdjaGFpbic7XG4gIHByaXZhdGUgc2xpZGVyVmFsdWVzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gIHByaXZhdGUgbGFzdEV2YWw6IFNpbXVsYXRpb25FdmFsIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2ltVGltZSA9IDA7XG5cbiAgLy8gVGVzdCBhbmltYXRpb24gc3RhdGVcbiAgcHJpdmF0ZSB0ZXN0QWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgdGVzdFByb2dyZXNzID0gMDtcbiAgcHJpdmF0ZSB0ZXN0UGFzc2VkID0gZmFsc2U7XG4gIHByaXZhdGUgdGVzdFJlYXNvbjogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdGVzdFJlc3VsdEZpcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgc3RhbXBBbmltID0gMDsgLy8gMCA9IGhpZGRlbiwgMC4uMSsgPSBzaG93aW5nXG4gIHByaXZhdGUgc2hha2VJbnRlbnNpdHkgPSAwO1xuICBwcml2YXRlIGxhc3RTdHJhaW5TZnhUaW1lID0gLTEwO1xuICBwcml2YXRlIHBhcnRpY2xlczogUGFydGljbGVEb3RbXSA9IFtdO1xuXG4gIC8vIENhY2hlZCBmb2NhbCBzdGFnZSBjb29yZGluYXRlc1xuICBwcml2YXRlIHN0YWdlQ3ggPSA0ODA7XG4gIHByaXZhdGUgc3RhZ2VDeSA9IDM2MDtcbiAgcHJpdmF0ZSBzdGFnZVNjYWxlID0gMTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0hhcmJvclNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRDYWxsYmFja3MoY2I6IFNjZW5lQ2FsbGJhY2tzKTogdm9pZCB7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYjtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGFyYm9yX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9oYXJib3JfYmx1ZXByaW50LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2FsbGV5JywgJ2Fzc2V0cy9zcHJpdGVzL2dhbGxleS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rvd2VyJywgJ2Fzc2V0cy9zcHJpdGVzL3Rvd2VyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9udG9vbicsICdhc3NldHMvc3ByaXRlcy9wb250b29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXBwcm92ZWRfc3RhbXAnLCAnYXNzZXRzL3Nwcml0ZXMvYXBwcm92ZWRfc3RhbXAucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IHBlci1ydW4gc3RhdGUgY2xlYW5seVxuICAgIHRoaXMucG9udG9vbnMgPSBbXTtcbiAgICB0aGlzLnZlY3RvckxhYmVscyA9IFtdO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgdGhpcy50ZXN0QWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50ZXN0UHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuc3RhbXBBbmltID0gMDtcbiAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gMDtcblxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnaGFyYm9yX2JnJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLndhdGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnN0cnVjdEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG5cbiAgICB0aGlzLnRvd2VyQSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd0b3dlcicpLnNldERlcHRoKDgpO1xuICAgIHRoaXMudG93ZXJCID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3Rvd2VyJykuc2V0RGVwdGgoOCk7XG4gICAgdGhpcy5nYWxsZXkgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZ2FsbGV5Jykuc2V0RGVwdGgoMTIpO1xuXG4gICAgLy8gUHJlLWNyZWF0ZSBwb29sIG9mIDEyIHBvbnRvb24gc3ByaXRlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTI7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdwb250b29uJykuc2V0RGVwdGgoOSkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnBvbnRvb25zLnB1c2gocCk7XG4gICAgfVxuXG4gICAgdGhpcy52ZWN0b3JHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE1KTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOCk7XG5cbiAgICAvLyBQcmUtY3JlYXRlIDQgcmV1c2FibGUgY2FudmFzIHZlY3RvciBjYWxsb3V0IGxhYmVsc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTMsIDM0LCA1MiwgMC44NiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMyB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0RGVwdGgoMTYpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMudmVjdG9yTGFiZWxzLnB1c2godHh0KTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YW1wR2xvd1JpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIyKTtcbiAgICB0aGlzLnN0YW1wU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnYXBwcm92ZWRfc3RhbXAnKVxuICAgICAgLnNldERlcHRoKDIzKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpXG4gICAgICAuc2V0QWxwaGEoMCk7XG5cbiAgICB0aGlzLmhhbmRsZVJlc2l6ZSh0aGlzLnNjYWxlLmdhbWVTaXplKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5oYW5kbGVSZXNpemUsIHRoaXMpO1xuICAgIH0pO1xuXG4gICAgLy8gQXBwbHkgaW5pdGlhbCBkZWZhdWx0IHNjZW5hcmlvXG4gICAgdGhpcy5zZXRTY2VuYXJpb1N0YXRlKCdjaGFpbicsIHRoaXMuZ2V0RGVmYXVsdFZhbHVlcygnY2hhaW4nKSk7XG4gICAgdGhpcy5jYWxsYmFja3M/Lm9uUmVhZHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0RGVmYXVsdFZhbHVlcyhpZDogU2NlbmFyaW9JZCk6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4ge1xuICAgIGNvbnN0IHNjID0gZ2V0U2NlbmFyaW9CeUlkKGlkKTtcbiAgICBjb25zdCBvdXQ6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fTtcbiAgICBmb3IgKGNvbnN0IHMgb2Ygc2Muc2xpZGVycykgb3V0W3MuaWRdID0gcy5kZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIG91dDtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzaXplKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IE1hdGgubWF4KDMyMCwgZ2FtZVNpemUud2lkdGgpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgyNDAsIGdhbWVTaXplLmhlaWdodCk7XG5cbiAgICAvLyBDb3Zlci1zY2FsZSBiYWNrZ3JvdW5kIHdpdGhvdXQgZGlzdG9ydGlvblxuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heCh3IC8gMjA0OCwgaCAvIDEwMjQpO1xuICAgIHRoaXMuYmcuc2V0UG9zaXRpb24odyAqIDAuNSwgaCAqIDAuNSkuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICAvLyBDb21wdXRlIGNsZWFyIGZvY2FsIHpvbmUgYXdheSBmcm9tIHdvcmtiZW5jaCBwYW5lbFxuICAgIGNvbnN0IGlzTmFycm93ID0gdyA8PSA4NjA7XG4gICAgaWYgKGlzTmFycm93KSB7XG4gICAgICB0aGlzLnN0YWdlQ3ggPSB3ICogMC41O1xuICAgICAgdGhpcy5zdGFnZUN5ID0gaCAqIDAuMzE7XG4gICAgICB0aGlzLnN0YWdlU2NhbGUgPSBNYXRoLm1pbih3IC8gNzIwLCBoIC8gNzYwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gUmVzZXJ2ZSB+Mzg1cHggb24gcmlnaHQgZm9yIHdvcmtiZW5jaCwgfjcwcHggb24gdG9wIGZvciBIVURcbiAgICAgIGNvbnN0IHVzYWJsZVcgPSBNYXRoLm1heCg0MjAsIHcgLSAzOTApO1xuICAgICAgdGhpcy5zdGFnZUN4ID0gdXNhYmxlVyAqIDAuNTI7XG4gICAgICB0aGlzLnN0YWdlQ3kgPSBNYXRoLm1heCgyMjAsIDYyICsgKGggLSA2MikgKiAwLjUyKTtcbiAgICAgIHRoaXMuc3RhZ2VTY2FsZSA9IE1hdGgubWluKHVzYWJsZVcgLyA3NjAsIChoIC0gODApIC8gNTYwKTtcbiAgICB9XG4gICAgdGhpcy5zdGFnZVNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zdGFnZVNjYWxlLCAwLjU4LCAxLjM1KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTY2VuYXJpb1N0YXRlKGlkOiBTY2VuYXJpb0lkLCB2YWx1ZXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4pOiB2b2lkIHtcbiAgICBjb25zdCBjaGFuZ2VkU2NlbmFyaW8gPSB0aGlzLmN1cnJlbnRTY2VuYXJpbyAhPT0gaWQ7XG4gICAgdGhpcy5jdXJyZW50U2NlbmFyaW8gPSBpZDtcbiAgICB0aGlzLnNsaWRlclZhbHVlcyA9IHsgLi4udmFsdWVzIH07XG4gICAgY29uc3Qgc2NlbmFyaW8gPSBnZXRTY2VuYXJpb0J5SWQoaWQpO1xuICAgIHRoaXMubGFzdEV2YWwgPSBzY2VuYXJpby5ldmFsdWF0ZSh0aGlzLnNsaWRlclZhbHVlcyk7XG5cbiAgICBpZiAoY2hhbmdlZFNjZW5hcmlvKSB7XG4gICAgICB0aGlzLnRlc3RBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMudGVzdFByb2dyZXNzID0gMDtcbiAgICAgIHRoaXMuc3RhbXBBbmltID0gMDtcbiAgICAgIHRoaXMuc3RhbXBTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnN0YW1wR2xvd1JpbmcuY2xlYXIoKTtcbiAgICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgfVxuXG4gICAgLy8gUGxheSBzdWJ0bGUgbWV0YWxsaWMgc3RyYWluIGNyZWFrIGlmIHBsYXllciBwdXNoZXMgc3RyYWluIGludG8gZGFuZ2VyIHpvbmVcbiAgICBpZiAodGhpcy5sYXN0RXZhbC5zdHJhaW5SYXRpbyA+IDAuOTYgJiYgdGhpcy5zaW1UaW1lIC0gdGhpcy5sYXN0U3RyYWluU2Z4VGltZSA+IDEuMikge1xuICAgICAgdGhpcy5sYXN0U3RyYWluU2Z4VGltZSA9IHRoaXMuc2ltVGltZTtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdzdHJhaW4nLCB7IHZvbHVtZTogMC4zNSB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RhcnRMb2FkVGVzdChmb3JtdWxhVmFsaWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBzY2VuYXJpbyA9IGdldFNjZW5hcmlvQnlJZCh0aGlzLmN1cnJlbnRTY2VuYXJpbyk7XG4gICAgdGhpcy5sYXN0RXZhbCA9IHNjZW5hcmlvLmV2YWx1YXRlKHRoaXMuc2xpZGVyVmFsdWVzKTtcblxuICAgIHRoaXMudGVzdEFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy50ZXN0UHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMudGVzdFJlc3VsdEZpcmVkID0gZmFsc2U7XG4gICAgdGhpcy5zdGFtcEFuaW0gPSAwO1xuICAgIHRoaXMuc3RhbXBTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5zdGFtcEdsb3dSaW5nLmNsZWFyKCk7XG5cbiAgICBpZiAoIWZvcm11bGFWYWxpZCkge1xuICAgICAgdGhpcy50ZXN0UGFzc2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnRlc3RSZWFzb24gPSAnQXNzZW1ibGUgdGhlIGNvbXBsZXRlIHBoeXNpY3MgZm9ybXVsYSBpbiBTdGVwIDEgYmVmb3JlIHJ1bm5pbmcgdGhlIGxvYWQgdGVzdCEnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRlc3RQYXNzZWQgPSB0aGlzLmxhc3RFdmFsLmlzU2FmZTtcbiAgICAgIHRoaXMudGVzdFJlYXNvbiA9IHRoaXMubGFzdEV2YWwuZmFpbHVyZVJlYXNvbjtcbiAgICB9XG5cbiAgICBnYW1lQXVkaW8ucGxheSgncnVuJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gIH1cblxuICBwdWJsaWMgaXNUZXN0UnVubmluZygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy50ZXN0QWN0aXZlO1xuICB9XG5cbiAgcHVibGljIGdldFN0YWdlRm9jYWxQb2ludCgpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7IHg6IE1hdGgucm91bmQodGhpcy5zdGFnZUN4KSwgeTogTWF0aC5yb3VuZCh0aGlzLnN0YWdlQ3kpIH07XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVNpbXVsYXRpb24oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihNYXRoLm1heChzZWNvbmRzLCAwKSwgMC4xKTtcbiAgICB0aGlzLnNpbVRpbWUgKz0gZHQ7XG4gICAgdGhpcy51cGRhdGVJbnRlcm5hbChkdCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0O1xuICAgIHRoaXMudXBkYXRlSW50ZXJuYWwoZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVJbnRlcm5hbChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gVXBkYXRlIHRlc3QgdGltZWxpbmVcbiAgICBpZiAodGhpcy50ZXN0QWN0aXZlKSB7XG4gICAgICB0aGlzLnRlc3RQcm9ncmVzcyArPSBkdCAqIDAuNTI7IC8vIH4xLjlzIHRlc3QgcnVuXG4gICAgICBpZiAodGhpcy50ZXN0UHJvZ3Jlc3MgPj0gMS4wICYmICF0aGlzLnRlc3RSZXN1bHRGaXJlZCkge1xuICAgICAgICB0aGlzLnRlc3RSZXN1bHRGaXJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMudGVzdEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBpZiAodGhpcy50ZXN0UGFzc2VkKSB7XG4gICAgICAgICAgdGhpcy5zdGFtcEFuaW0gPSAwLjAxO1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5KCdzdGFtcCcsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICAgICAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXModGhpcy5zdGFnZUN4LCB0aGlzLnN0YWdlQ3ksIDB4MzhjNmZmLCAyNiwgMTcwKTtcbiAgICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKHRoaXMuc3RhZ2VDeCwgdGhpcy5zdGFnZUN5LCAweDdlZTBmZiwgMTQsIDExMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IDEwO1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5KCdmYWlsJywgeyB2b2x1bWU6IDAuODUgfSk7XG4gICAgICAgICAgdGhpcy5zcGF3blBhcnRpY2xlcyh0aGlzLnN0YWdlQ3gsIHRoaXMuc3RhZ2VDeSwgMHhmZjZiNGEsIDIyLCAxNjApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vblRlc3RDb21wbGV0ZSh0aGlzLnRlc3RQYXNzZWQsIHRoaXMudGVzdFJlYXNvbik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhbXBBbmltID4gMCkge1xuICAgICAgdGhpcy5zdGFtcEFuaW0gKz0gZHQgKiAyLjI7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2hha2VJbnRlbnNpdHkgPiAwKSB7XG4gICAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gTWF0aC5tYXgoMCwgdGhpcy5zaGFrZUludGVuc2l0eSAtIGR0ICogMjQpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBwYXJ0aWNsZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgcC52eCAqPSAwLjk0O1xuICAgICAgcC52eSAqPSAwLjk0O1xuICAgICAgcC5saWZlIC09IGR0O1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSB7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlclNjZW5lKCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGFydGljbGVzKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBjb3VudDogbnVtYmVyLCBzcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIGNvdW50ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC41O1xuICAgICAgY29uc3Qgc3BkID0gc3BlZWQgKiAoMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjc1KTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICB4LFxuICAgICAgICB5LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nKSAqIHNwZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZykgKiBzcGQsXG4gICAgICAgIGxpZmU6IDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgICAgbWF4TGlmZTogMS4wLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc2l6ZTogMi41ICsgTWF0aC5yYW5kb20oKSAqIDMuNSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RyYWluQ29sb3IocmF0aW86IG51bWJlcik6IG51bWJlciB7XG4gICAgaWYgKHJhdGlvIDw9IDAuNzIpIHJldHVybiAweDIyYzU4YjsgLy8gU2FmZSBlbWVyYWxkXG4gICAgaWYgKHJhdGlvIDw9IDAuODgpIHJldHVybiAweGY1OWUwYjsgLy8gQ2F1dGlvbiBhbWJlclxuICAgIHJldHVybiAweGVmNDQ0NDsgLy8gRGFuZ2VyIHJlZFxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTY2VuZSgpOiB2b2lkIHtcbiAgICB0aGlzLndhdGVyR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5zdHJ1Y3RHZnguY2xlYXIoKTtcbiAgICB0aGlzLnZlY3RvckdmeC5jbGVhcigpO1xuICAgIHRoaXMuZnhHZnguY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGxibCBvZiB0aGlzLnZlY3RvckxhYmVscykgbGJsLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gU3VidGxlIHN0cnVjdHVyYWwgaml0dGVyIHdoZW4gc3RyYWluID4gMC45IG9yIGR1cmluZyBmYWlsdXJlIHNoYWtlXG4gICAgY29uc3Qgc3RyYWluID0gdGhpcy5sYXN0RXZhbD8uc3RyYWluUmF0aW8gPz8gMC41O1xuICAgIGNvbnN0IGxpdmVKaXR0ZXIgPSBzdHJhaW4gPiAwLjkyID8gKHN0cmFpbiAtIDAuOTIpICogMTQgOiAwO1xuICAgIGNvbnN0IHRvdGFsU2hha2UgPSB0aGlzLnNoYWtlSW50ZW5zaXR5ICsgTWF0aC5taW4obGl2ZUppdHRlciwgNC41KTtcbiAgICBjb25zdCBqeCA9IHRvdGFsU2hha2UgPiAwID8gTWF0aC5zaW4odGhpcy5zaW1UaW1lICogNTUpICogdG90YWxTaGFrZSA6IDA7XG4gICAgY29uc3QgankgPSB0b3RhbFNoYWtlID4gMCA/IE1hdGguY29zKHRoaXMuc2ltVGltZSAqIDQ3KSAqIHRvdGFsU2hha2UgKiAwLjcgOiAwO1xuXG4gICAgY29uc3QgY3ggPSB0aGlzLnN0YWdlQ3ggKyBqeDtcbiAgICBjb25zdCBjeSA9IHRoaXMuc3RhZ2VDeSArIGp5O1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YWdlU2NhbGU7XG5cbiAgICAvLyBEcmF3IHN1YnRsZSBhbmltYXRlZCB3YXRlciByaXBwbGVzICYgYmx1ZXByaW50IGRyYWZ0aW5nIHJpbmdzXG4gICAgdGhpcy5kcmF3SGFyYm9yQXRtb3NwaGVyZShjeCwgY3ksIHMpO1xuXG4gICAgaWYgKHRoaXMuY3VycmVudFNjZW5hcmlvID09PSAnY2hhaW4nKSB7XG4gICAgICB0aGlzLnJlbmRlckNoYWluU2NlbmFyaW8oY3gsIGN5LCBzLCBzdHJhaW4pO1xuICAgIH0gZWxzZSBpZiAodGhpcy5jdXJyZW50U2NlbmFyaW8gPT09ICdzbGlwd2F5Jykge1xuICAgICAgdGhpcy5yZW5kZXJTbGlwd2F5U2NlbmFyaW8oY3gsIGN5LCBzLCBzdHJhaW4pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlbmRlclBvbnRvb25TY2VuYXJpbyhjeCwgY3ksIHMsIHN0cmFpbik7XG4gICAgfVxuXG4gICAgLy8gRHJhdyBwYXJ0aWNsZXNcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJ0aWNsZXMpIHtcbiAgICAgIGNvbnN0IGFscGhhID0gUGhhc2VyLk1hdGguQ2xhbXAocC5saWZlIC8gcC5tYXhMaWZlLCAwLCAxKTtcbiAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKHAuY29sb3IsIGFscGhhKTtcbiAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZShwLngsIHAueSwgcC5zaXplICogKDAuNCArIGFscGhhICogMC42KSk7XG4gICAgfVxuXG4gICAgLy8gRHJhdyBHbG93aW5nIEJsdWUgQXJjaGl0ZWN0dXJhbCBTY2hlbWF0aWMgU3RhbXAgb24gc3VjY2Vzc1xuICAgIHRoaXMucmVuZGVyQXBwcm92YWxTdGFtcCh0aGlzLnN0YWdlQ3gsIHRoaXMuc3RhZ2VDeSwgcyk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdIYXJib3JBdG1vc3BoZXJlKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHM6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIFNvZnQgd2F0ZXIgY3VycmVudCBzaGltbWVyIGxpbmVzXG4gICAgdGhpcy53YXRlckdmeC5saW5lU3R5bGUoMS41LCAweDlkZTZmZiwgMC4yMik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA3OyBpKyspIHtcbiAgICAgIGNvbnN0IG9mZnNldCA9ICgodGhpcy5zaW1UaW1lICogMjIgKyBpICogNzUpICUgNDQwKSAtIDIyMDtcbiAgICAgIGNvbnN0IHJ4ID0gY3ggKyBvZmZzZXQgKiBzO1xuICAgICAgY29uc3QgcnkgPSBjeSArIChpIC0gMykgKiAzNCAqIHM7XG4gICAgICB0aGlzLndhdGVyR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy53YXRlckdmeC5tb3ZlVG8ocnggLSAyNiAqIHMsIHJ5KTtcbiAgICAgIHRoaXMud2F0ZXJHZngubGluZVRvKHJ4ICsgMjYgKiBzLCByeSArIE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDIgKyBpKSAqIDMgKiBzKTtcbiAgICAgIHRoaXMud2F0ZXJHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSBibHVlcHJpbnQgY29tcGFzcyBjYWxpYnJhdGlvbiBhcmNcbiAgICB0aGlzLndhdGVyR2Z4LmxpbmVTdHlsZSgxLCAweDdlZTBmZiwgMC4yKTtcbiAgICB0aGlzLndhdGVyR2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIDIxNSAqIHMpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDaGFpblNjZW5hcmlvKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHM6IG51bWJlciwgc3RyYWluOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB2ID0gdGhpcy5sYXN0RXZhbD8udmlzdWFscyA/PyB7IHNhZ0RlZzogOCwgYnVveXM6IDYsIHRoaWNrOiA2LCB0b29Mb29zZTogMCB9O1xuICAgIGNvbnN0IHNhZ0RlZyA9IHYuc2FnRGVnID8/IDg7XG4gICAgY29uc3QgYnVveXMgPSBNYXRoLnJvdW5kKHYuYnVveXMgPz8gNik7XG4gICAgY29uc3QgdGhpY2sgPSB2LnRoaWNrID8/IDY7XG4gICAgY29uc3QgdG9vTG9vc2UgPSAodi50b29Mb29zZSA/PyAwKSA+IDA7XG5cbiAgICAvLyBIaWRlIHBvbnRvb25zXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucG9udG9vbnMpIHAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBQbGFjZSBub3J0aCAmIHNvdXRoIGZvcnRpZmllZCBzdG9uZSBhbmNob3IgdG93ZXJzXG4gICAgY29uc3QgdG9wWCA9IGN4ICsgNDUgKiBzO1xuICAgIGNvbnN0IHRvcFkgPSBjeSAtIDE2NSAqIHM7XG4gICAgY29uc3QgYm90WCA9IGN4ICsgNDUgKiBzO1xuICAgIGNvbnN0IGJvdFkgPSBjeSArIDE2NSAqIHM7XG5cbiAgICB0aGlzLnRvd2VyQS5zZXRWaXNpYmxlKHRydWUpLnNldFBvc2l0aW9uKHRvcFgsIHRvcFkpLnNldFNjYWxlKDAuMzYgKiBzKTtcbiAgICB0aGlzLnRvd2VyQi5zZXRWaXNpYmxlKHRydWUpLnNldFBvc2l0aW9uKGJvdFgsIGJvdFkpLnNldFNjYWxlKDAuMzYgKiBzKTtcblxuICAgIC8vIENhdGVuYXJ5IHNhZyBiZW5kcyByaWdodHdhcmQgKGludG8gdGhlIGhhcmJvcikgYmFzZWQgb24gc2FnIGFuZ2xlXG4gICAgY29uc3Qgc2FnRGVwdGggPSAoMjIgKyBzYWdEZWcgKiAzLjEpICogcztcbiAgICBjb25zdCBzbmFwcGVkID0gIXRoaXMudGVzdFBhc3NlZCAmJiB0aGlzLnRlc3RSZXN1bHRGaXJlZCAmJiAhdG9vTG9vc2U7XG4gICAgY29uc3QgY2hhaW5Db2xvciA9IHRoaXMuc3RyYWluQ29sb3Ioc3RyYWluKTtcblxuICAgIC8vIERyYXcgaXJvbiBib29tIGNoYWluIGxpbmtzIGFsb25nIHF1YWRyYXRpYyBCZXppZXJcbiAgICBjb25zdCBzdGVwcyA9IDIyO1xuICAgIGNvbnN0IG1pZFggPSB0b3BYICsgc2FnRGVwdGg7XG4gICAgY29uc3QgbWlkWSA9ICh0b3BZICsgYm90WSkgKiAwLjU7XG4gICAgY29uc3QgbGlua1dpZHRoID0gKDMgKyB0aGljayAqIDAuNDUpICogcztcblxuICAgIGlmICghc25hcHBlZCkge1xuICAgICAgLy8gR2xvd2luZyBibHVlcHJpbnQgdGVuc2lvbiBhdXJhIGJlaGluZCBjaGFpblxuICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZVN0eWxlKGxpbmtXaWR0aCArIDYgKiBzLCBjaGFpbkNvbG9yLCAwLjI4KTtcbiAgICAgIHRoaXMuZHJhd1F1YWRyYXRpY0N1cnZlKHRoaXMuc3RydWN0R2Z4LCB0b3BYLCB0b3BZLCBtaWRYLCBtaWRZLCBib3RYLCBib3RZLCBzdGVwcyk7XG5cbiAgICAgIC8vIERhcmsgZm9yZ2VkIGlyb24gY2hhaW4gY29yZVxuICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZVN0eWxlKGxpbmtXaWR0aCwgMHgyMjI5MzMsIDAuOTUpO1xuICAgICAgdGhpcy5kcmF3UXVhZHJhdGljQ3VydmUodGhpcy5zdHJ1Y3RHZngsIHRvcFgsIHRvcFksIG1pZFgsIG1pZFksIGJvdFgsIGJvdFksIHN0ZXBzKTtcblxuICAgICAgLy8gSW5kaXZpZHVhbCBpcm9uIGNoYWluIGxpbmtzICsgZmxvYXRpbmcgbG9nIGJ1b3lzXG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGkgLyBzdGVwcztcbiAgICAgICAgY29uc3QgcHQgPSB0aGlzLnF1YWRQb2ludCh0b3BYLCB0b3BZLCBtaWRYLCBtaWRZLCBib3RYLCBib3RZLCB0KTtcbiAgICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZVN0eWxlKDEuNiAqIHMsIDB4ZDhkZWU2LCAwLjY1KTtcbiAgICAgICAgdGhpcy5zdHJ1Y3RHZnguc3Ryb2tlQ2lyY2xlKHB0LngsIHB0LnksIGxpbmtXaWR0aCAqIDAuNDIpO1xuICAgICAgfVxuXG4gICAgICBmb3IgKGxldCBiID0gMTsgYiA8PSBidW95czsgYisrKSB7XG4gICAgICAgIGNvbnN0IHQgPSBiIC8gKGJ1b3lzICsgMSk7XG4gICAgICAgIGNvbnN0IHB0ID0gdGhpcy5xdWFkUG9pbnQodG9wWCwgdG9wWSwgbWlkWCwgbWlkWSwgYm90WCwgYm90WSwgdCk7XG4gICAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDMuMiArIGIpICogMi41ICogcztcbiAgICAgICAgdGhpcy5zdHJ1Y3RHZnguZmlsbFN0eWxlKDB4Yjk3YjM4LCAxKTtcbiAgICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZVN0eWxlKDEuNSwgMHgzYjI0MTAsIDAuOSk7XG4gICAgICAgIHRoaXMuc3RydWN0R2Z4LmZpbGxSb3VuZGVkUmVjdChwdC54IC0gMTAgKiBzLCBwdC55IC0gNSAqIHMgKyBib2IsIDIwICogcywgMTAgKiBzLCA0ICogcyk7XG4gICAgICAgIHRoaXMuc3RydWN0R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KHB0LnggLSAxMCAqIHMsIHB0LnkgLSA1ICogcyArIGJvYiwgMjAgKiBzLCAxMCAqIHMsIDQgKiBzKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU25hcHBlZCBjaGFpbiBoYW5naW5nIGxvb3NlIGZyb20gYm90aCB0b3dlcnMhXG4gICAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUobGlua1dpZHRoLCAweGVmNDQ0NCwgMC45KTtcbiAgICAgIHRoaXMuc3RydWN0R2Z4LmxpbmVCZXR3ZWVuKHRvcFgsIHRvcFksIHRvcFggKyA1NSAqIHMsIHRvcFkgKyA5MCAqIHMpO1xuICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZUJldHdlZW4oYm90WCwgYm90WSwgYm90WCArIDU1ICogcywgYm90WSAtIDkwICogcyk7XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gYXBwcm9hY2hpbmcgd2FyIGdhbGxleVxuICAgIGxldCBnYWxsZXlYID0gY3ggLSAxNzUgKiBzICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMS42KSAqIDggKiBzO1xuICAgIGNvbnN0IGdhbGxleVkgPSBjeSArIE1hdGguY29zKHRoaXMuc2ltVGltZSAqIDIuMSkgKiA0ICogcztcbiAgICBpZiAodGhpcy50ZXN0QWN0aXZlIHx8IHRoaXMudGVzdFJlc3VsdEZpcmVkKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy50ZXN0QWN0aXZlID8gdGhpcy50ZXN0UHJvZ3Jlc3MgOiAxO1xuICAgICAgaWYgKHRoaXMudGVzdFBhc3NlZCkge1xuICAgICAgICAvLyBTdXJnZXMgdG8gY2hhaW4sIGltcGFjdHMsIHRoZW4gYm91bmNlcyBiYWNrIHNhZmVseSFcbiAgICAgICAgY29uc3QgaW1wYWN0VCA9IE1hdGgubWluKHAgLyAwLjYsIDEpO1xuICAgICAgICBjb25zdCBib3VuY2VUID0gTWF0aC5tYXgoMCwgKHAgLSAwLjYpIC8gMC40KTtcbiAgICAgICAgZ2FsbGV5WCA9IFBoYXNlci5NYXRoLkxpbmVhcihjeCAtIDE4NSAqIHMsIGN4IC0gMjAgKiBzLCBpbXBhY3RUKSAtIGJvdW5jZVQgKiA1MiAqIHM7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBCcmVhY2hlcyBzdHJhaWdodCB0aHJvdWdoIHRoZSBoYXJib3IgbW91dGghXG4gICAgICAgIGdhbGxleVggPSBQaGFzZXIuTWF0aC5MaW5lYXIoY3ggLSAxODUgKiBzLCBjeCArIDE5NSAqIHMsIHApO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmdhbGxleVxuICAgICAgLnNldFZpc2libGUodHJ1ZSlcbiAgICAgIC5zZXRQb3NpdGlvbihnYWxsZXlYLCBnYWxsZXlZKVxuICAgICAgLnNldFJvdGF0aW9uKDApXG4gICAgICAuc2V0U2NhbGUoMC40MiAqIHMpO1xuXG4gICAgLy8gRHJhdyBsaXZlIHRlbnNpb24gdmVjdG9ycyBmcm9tIGJvdGggdG93ZXJzXG4gICAgY29uc3QgdmVjTGVuID0gUGhhc2VyLk1hdGguQ2xhbXAoNDIgKyBzdHJhaW4gKiA2NSwgNDUsIDExNSkgKiBzO1xuICAgIHRoaXMuZHJhd1ZlY3RvckFycm93KHRvcFgsIHRvcFksIHRvcFggKyB2ZWNMZW4gKiAwLjQ1LCB0b3BZICsgdmVjTGVuICogMC43MiwgY2hhaW5Db2xvciwgMy41ICogcyk7XG4gICAgdGhpcy5kcmF3VmVjdG9yQXJyb3coYm90WCwgYm90WSwgYm90WCArIHZlY0xlbiAqIDAuNDUsIGJvdFkgLSB2ZWNMZW4gKiAwLjcyLCBjaGFpbkNvbG9yLCAzLjUgKiBzKTtcblxuICAgIC8vIExhYmVsc1xuICAgIHRoaXMuc2hvd0xhYmVsKDAsIHRvcFggKyA3NCAqIHMsIHRvcFkgKyAyNiAqIHMsIGBUID0gJHtNYXRoLnJvdW5kKHYudGVuc2lvbiA/PyAwKX0ga05gKTtcbiAgICB0aGlzLnNob3dMYWJlbCgxLCBtaWRYICsgMzQgKiBzLCBtaWRZLCBgXHUwM0I4ID0gJHtNYXRoLnJvdW5kKHNhZ0RlZyl9XHUwMEIwYCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNsaXB3YXlTY2VuYXJpbyhjeDogbnVtYmVyLCBjeTogbnVtYmVyLCBzOiBudW1iZXIsIHN0cmFpbjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdiA9IHRoaXMubGFzdEV2YWw/LnZpc3VhbHMgPz8geyBkZWc6IDIwLCBtdTogMC4zNiwgdGVhbXM6IDEwLCByZXF1aXJlZEZvcmNlOiAyODAsIHRlYW1DYXBhY2l0eTogMTYwIH07XG4gICAgY29uc3QgZGVnID0gdi5kZWcgPz8gMjA7XG4gICAgY29uc3QgbXUgPSB2Lm11ID8/IDAuMzY7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wb250b29ucykgcC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnRvd2VyQi5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIERyYXcgd29vZGVuIGdyZWFzZWQtdGltYmVyIHNsaXB3YXkgcmFpbHMgYW5nbGVkIHVwd2FyZC1yaWdodFxuICAgIGNvbnN0IGFuZ2xlUmFkID0gLShkZWcgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICBjb25zdCBoYWxmTGVuID0gMjA1ICogcztcbiAgICBjb25zdCBkeCA9IE1hdGguY29zKGFuZ2xlUmFkKSAqIGhhbGZMZW47XG4gICAgY29uc3QgZHkgPSBNYXRoLnNpbihhbmdsZVJhZCkgKiBoYWxmTGVuO1xuICAgIGNvbnN0IHN0YXJ0WCA9IGN4IC0gZHg7XG4gICAgY29uc3Qgc3RhcnRZID0gY3kgLSBkeTtcbiAgICBjb25zdCBlbmRYID0gY3ggKyBkeDtcbiAgICBjb25zdCBlbmRZID0gY3kgKyBkeTtcblxuICAgIGNvbnN0IG54ID0gLU1hdGguc2luKGFuZ2xlUmFkKTtcbiAgICBjb25zdCBueSA9IE1hdGguY29zKGFuZ2xlUmFkKTtcblxuICAgIC8vIFRpbWJlciByb2FkYmVkIGJhY2tpbmdcbiAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUoNTQgKiBzLCAweDZiNGIyYSwgMC42NSk7XG4gICAgdGhpcy5zdHJ1Y3RHZngubGluZUJldHdlZW4oc3RhcnRYLCBzdGFydFksIGVuZFgsIGVuZFkpO1xuXG4gICAgLy8gQ3Jvc3MtdGllIHdvb2RlbiBzbGVlcGVyc1xuICAgIGNvbnN0IHRpZXMgPSAxNjtcbiAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUoNSAqIHMsIDB4OGI1ZTM0LCAwLjkyKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8PSB0aWVzOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBpIC8gdGllcztcbiAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguTGluZWFyKHN0YXJ0WCwgZW5kWCwgdCk7XG4gICAgICBjb25zdCBweSA9IFBoYXNlci5NYXRoLkxpbmVhcihzdGFydFksIGVuZFksIHQpO1xuICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZUJldHdlZW4ocHggLSBueCAqIDI0ICogcywgcHkgLSBueSAqIDI0ICogcywgcHggKyBueCAqIDI0ICogcywgcHkgKyBueSAqIDI0ICogcyk7XG4gICAgfVxuXG4gICAgLy8gUGFyYWxsZWwgb2FrIHNsaXB3YXkgcmFpbHMgKyB0YWxsb3cgZ3JlYXNlIHNoZWVuIChicmlnaHRlciBjeWFuLWdvbGQgc2hlZW4gd2hlbiBmcmljdGlvbiBcdTAzQkMgaXMgbG93KVxuICAgIGNvbnN0IGdyZWFzZUFscGhhID0gUGhhc2VyLk1hdGguQ2xhbXAoMSAtIChtdSAtIDAuMDYpIC8gMC4zOCwgMC4xLCAxKTtcbiAgICBjb25zdCByYWlsT2Zmc2V0ID0gMTUgKiBzO1xuICAgIGZvciAoY29uc3Qgc2lnbiBvZiBbLTEsIDFdKSB7XG4gICAgICBjb25zdCBveCA9IG54ICogcmFpbE9mZnNldCAqIHNpZ247XG4gICAgICBjb25zdCBveSA9IG55ICogcmFpbE9mZnNldCAqIHNpZ247XG4gICAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUoNiAqIHMsIDB4M2IyNjE0LCAwLjk1KTtcbiAgICAgIHRoaXMuc3RydWN0R2Z4LmxpbmVCZXR3ZWVuKHN0YXJ0WCArIG94LCBzdGFydFkgKyBveSwgZW5kWCArIG94LCBlbmRZICsgb3kpO1xuICAgICAgdGhpcy5zdHJ1Y3RHZngubGluZVN0eWxlKDIuOCAqIHMsIDB4N2VlMGZmLCAwLjI1ICsgZ3JlYXNlQWxwaGEgKiAwLjY1KTtcbiAgICAgIHRoaXMuc3RydWN0R2Z4LmxpbmVCZXR3ZWVuKHN0YXJ0WCArIG94LCBzdGFydFkgKyBveSwgZW5kWCArIG94LCBlbmRZICsgb3kpO1xuICAgIH1cblxuICAgIC8vIFdpbmNoIGNhcHN0YW4gdG93ZXIgYXQgdG9wIG9mIGhpbGxcbiAgICB0aGlzLnRvd2VyQS5zZXRWaXNpYmxlKHRydWUpLnNldFBvc2l0aW9uKGVuZFggKyBNYXRoLmNvcyhhbmdsZVJhZCkgKiAyOCAqIHMsIGVuZFkgKyBNYXRoLnNpbihhbmdsZVJhZCkgKiAyOCAqIHMpLnNldFNjYWxlKDAuMzIgKiBzKTtcblxuICAgIC8vIEdhbGxleSBwcm9ncmVzcyBhbG9uZyBzbGlwd2F5XG4gICAgbGV0IHNoaXBUID0gMC4yNjtcbiAgICBpZiAodGhpcy50ZXN0QWN0aXZlIHx8IHRoaXMudGVzdFJlc3VsdEZpcmVkKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy50ZXN0QWN0aXZlID8gdGhpcy50ZXN0UHJvZ3Jlc3MgOiAxO1xuICAgICAgaWYgKHRoaXMudGVzdFBhc3NlZCkge1xuICAgICAgICBzaGlwVCA9IFBoYXNlci5NYXRoLkxpbmVhcigwLjIyLCAwLjksIHApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gU3RydWdnbGVzIHVwaGlsbCB0byAwLjQ4LCB0aGVuIHNsaXBzIGJhY2shXG4gICAgICAgIHNoaXBUID0gcCA8IDAuNTUgPyBQaGFzZXIuTWF0aC5MaW5lYXIoMC4yMiwgMC40OCwgcCAvIDAuNTUpIDogUGhhc2VyLk1hdGguTGluZWFyKDAuNDgsIDAuMTgsIChwIC0gMC41NSkgLyAwLjQ1KTtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3Qgc2hpcFggPSBQaGFzZXIuTWF0aC5MaW5lYXIoc3RhcnRYLCBlbmRYLCBzaGlwVCk7XG4gICAgY29uc3Qgc2hpcFkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoc3RhcnRZLCBlbmRZLCBzaGlwVCk7XG5cbiAgICAvLyBIYXVsIGNhYmxlcyBmcm9tIGdhbGxleSBwcm93IHRvIGNhcHN0YW4gd2luY2hcbiAgICBjb25zdCByb3BlQ29sb3IgPSB0aGlzLnN0cmFpbkNvbG9yKHN0cmFpbik7XG4gICAgdGhpcy5zdHJ1Y3RHZngubGluZVN0eWxlKDMgKiBzLCByb3BlQ29sb3IsIDAuOTIpO1xuICAgIHRoaXMuc3RydWN0R2Z4LmxpbmVCZXR3ZWVuKHNoaXBYLCBzaGlwWSwgdGhpcy50b3dlckEueCwgdGhpcy50b3dlckEueSk7XG5cbiAgICB0aGlzLmdhbGxleVxuICAgICAgLnNldFZpc2libGUodHJ1ZSlcbiAgICAgIC5zZXRQb3NpdGlvbihzaGlwWCwgc2hpcFkpXG4gICAgICAuc2V0Um90YXRpb24oYW5nbGVSYWQpXG4gICAgICAuc2V0U2NhbGUoMC40MiAqIHMpO1xuXG4gICAgLy8gRm9yY2UgVmVjdG9yczogV2luY2ggUHVsbCAodXBoaWxsKSB2cyBHcmF2aXR5ICsgRnJpY3Rpb24gKGRvd25oaWxsKVxuICAgIGNvbnN0IHV4ID0gTWF0aC5jb3MoYW5nbGVSYWQpO1xuICAgIGNvbnN0IHV5ID0gTWF0aC5zaW4oYW5nbGVSYWQpO1xuICAgIGNvbnN0IHB1bGxMZW4gPSBQaGFzZXIuTWF0aC5DbGFtcCgoKHYudGVhbUNhcGFjaXR5ID8/IDE2MCkgLyAzNTApICogMTEwLCA0MiwgMTEwKSAqIHM7XG4gICAgY29uc3QgcmVzaXN0TGVuID0gUGhhc2VyLk1hdGguQ2xhbXAoKCh2LnJlcXVpcmVkRm9yY2UgPz8gMjYwKSAvIDM1MCkgKiAxMTAsIDQyLCAxMTUpICogcztcblxuICAgIHRoaXMuZHJhd1ZlY3RvckFycm93KHNoaXBYLCBzaGlwWSwgc2hpcFggKyB1eCAqIHB1bGxMZW4sIHNoaXBZICsgdXkgKiBwdWxsTGVuLCAweDM4YzZmZiwgMy44ICogcyk7XG4gICAgdGhpcy5kcmF3VmVjdG9yQXJyb3coc2hpcFgsIHNoaXBZLCBzaGlwWCAtIHV4ICogcmVzaXN0TGVuLCBzaGlwWSAtIHV5ICogcmVzaXN0TGVuLCByb3BlQ29sb3IsIDMuOCAqIHMpO1xuXG4gICAgdGhpcy5zaG93TGFiZWwoMCwgc2hpcFggKyB1eCAqIChwdWxsTGVuICsgMjIgKiBzKSwgc2hpcFkgKyB1eSAqIChwdWxsTGVuICsgMjIgKiBzKSAtIDE4ICogcywgYFdpbmNoICR7TWF0aC5yb3VuZCh2LnRlYW1DYXBhY2l0eSA/PyAwKX0ga05gKTtcbiAgICB0aGlzLnNob3dMYWJlbCgxLCBzaGlwWCAtIHV4ICogKHJlc2lzdExlbiAqIDAuNyksIHNoaXBZIC0gdXkgKiAocmVzaXN0TGVuICogMC43KSArIDI4ICogcywgYERyYWcgJHtNYXRoLnJvdW5kKHYucmVxdWlyZWRGb3JjZSA/PyAwKX0ga05gKTtcbiAgICB0aGlzLnNob3dMYWJlbCgyLCBzdGFydFggKyAzMCAqIHMsIHN0YXJ0WSArIDM0ICogcywgYFNsb3BlICR7TWF0aC5yb3VuZChkZWcpfVx1MDBCMCBcdTAwQjcgXHUwM0JDPSR7bXUudG9GaXhlZCgyKX1gKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUG9udG9vblNjZW5hcmlvKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHM6IG51bWJlciwgc3RyYWluOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB2ID0gdGhpcy5sYXN0RXZhbD8udmlzdWFscyA/PyB7IG46IDUsIGh1bGxXOiAyLjI1LCBkZWNrQ206IDE0LCBidW95U3RyYWluOiAxLjAsIHNwYW5TdHJhaW46IDEuMCB9O1xuICAgIGNvbnN0IG4gPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLnJvdW5kKHYubiA/PyA1KSwgNCwgMTIpO1xuICAgIGNvbnN0IGh1bGxXID0gdi5odWxsVyA/PyAyLjI1O1xuICAgIGNvbnN0IGRlY2tDbSA9IHYuZGVja0NtID8/IDE0O1xuICAgIGNvbnN0IGJ1b3lTdHJhaW4gPSB2LmJ1b3lTdHJhaW4gPz8gMS4wO1xuXG4gICAgdGhpcy50b3dlckEuc2V0VmlzaWJsZSh0cnVlKS5zZXRQb3NpdGlvbihjeCAtIDIyNSAqIHMsIGN5KS5zZXRTY2FsZSgwLjMyICogcyk7XG4gICAgdGhpcy50b3dlckIuc2V0VmlzaWJsZSh0cnVlKS5zZXRQb3NpdGlvbihjeCArIDIyNSAqIHMsIGN5KS5zZXRTY2FsZSgwLjMyICogcyk7XG4gICAgdGhpcy5nYWxsZXkuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICBjb25zdCBzcGFuTGVmdCA9IGN4IC0gMTkwICogcztcbiAgICBjb25zdCBzcGFuUmlnaHQgPSBjeCArIDE5MCAqIHM7XG5cbiAgICAvLyBDb252b3kgY2Fubm9uIGNhcnJpYWdlIFggcG9zaXRpb25cbiAgICBsZXQgY29udm95VCA9IDAuMDY7XG4gICAgaWYgKHRoaXMudGVzdEFjdGl2ZSB8fCB0aGlzLnRlc3RSZXN1bHRGaXJlZCkge1xuICAgICAgY29uc3QgcCA9IHRoaXMudGVzdEFjdGl2ZSA/IHRoaXMudGVzdFByb2dyZXNzIDogMTtcbiAgICAgIGNvbnZveVQgPSB0aGlzLnRlc3RQYXNzZWQgPyBQaGFzZXIuTWF0aC5MaW5lYXIoMC4wNiwgMC45NCwgcCkgOiBQaGFzZXIuTWF0aC5MaW5lYXIoMC4wNiwgMC41MiwgcCk7XG4gICAgfVxuICAgIGNvbnN0IGNvbnZveVggPSBQaGFzZXIuTWF0aC5MaW5lYXIoc3BhbkxlZnQsIHNwYW5SaWdodCwgY29udm95VCk7XG5cbiAgICAvLyBQb3NpdGlvbiBOIHBvbnRvb25zIGV2ZW5seSBhY3Jvc3MgdGhlIGhhcmJvciBzcGFuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnBvbnRvb25zLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBwU3ByaXRlID0gdGhpcy5wb250b29uc1tpXTtcbiAgICAgIGlmIChpIDwgbikge1xuICAgICAgICBjb25zdCB0ID0gKGkgKyAwLjUpIC8gbjtcbiAgICAgICAgY29uc3QgcHggPSBQaGFzZXIuTWF0aC5MaW5lYXIoc3BhbkxlZnQsIHNwYW5SaWdodCwgdCk7XG4gICAgICAgIGNvbnN0IGRpc3RUb0NvbnZveSA9IE1hdGguYWJzKHB4IC0gY29udm95WCkgLyAoMTIwICogcyk7XG4gICAgICAgIGNvbnN0IGRpcCA9IE1hdGgubWF4KDAsIDEgLSBkaXN0VG9Db252b3kpICogTWF0aC5taW4oYnVveVN0cmFpbiwgMS40KSAqIDE0ICogcztcbiAgICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMi44ICsgaSAqIDAuOSkgKiAyLjUgKiBzO1xuICAgICAgICBjb25zdCBweSA9IGN5ICsgYm9iICsgZGlwO1xuXG4gICAgICAgIGNvbnN0IHNjYWxlWCA9ICgwLjE4ICsgKGh1bGxXIC0gMi4wKSAqIDAuMDQ4KSAqIHM7XG4gICAgICAgIGNvbnN0IHNjYWxlWSA9IDAuMzQgKiBzO1xuICAgICAgICBwU3ByaXRlLnNldFZpc2libGUodHJ1ZSkuc2V0UG9zaXRpb24ocHgsIHB5KS5zZXRTY2FsZShzY2FsZVgsIHNjYWxlWSk7XG5cbiAgICAgICAgLy8gRHJhdyB1cHdhcmQgYnVveWFuY3kgYXJyb3cgJiBkb3dud2FyZCBsb2FkIGFycm93IG9uIG1pZGRsZSBwb250b29uc1xuICAgICAgICBpZiAoaSA9PT0gTWF0aC5mbG9vcihuIC8gMikgfHwgaSA9PT0gTWF0aC5mbG9vcihuIC8gMikgLSAxKSB7XG4gICAgICAgICAgdGhpcy5kcmF3VmVjdG9yQXJyb3cocHgsIHB5ICsgNTQgKiBzLCBweCwgcHkgKyAxOCAqIHMsIDB4MzhjNmZmLCAzICogcyk7XG4gICAgICAgICAgdGhpcy5kcmF3VmVjdG9yQXJyb3cocHgsIHB5IC0gNTIgKiBzLCBweCwgcHkgLSAxOCAqIHMsIHRoaXMuc3RyYWluQ29sb3Ioc3RyYWluKSwgMyAqIHMpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwU3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRpbWJlciByb2Fkd2F5IGJyaWRnZSBkZWNrIHNwYW5uaW5nIGFjcm9zcyBhbGwgcG9udG9vbnNcbiAgICBjb25zdCBkZWNrSCA9ICgxNiArIGRlY2tDbSAqIDAuNTUpICogcztcbiAgICBjb25zdCBkZWNrQ29sb3IgPSB0aGlzLnN0cmFpbkNvbG9yKHN0cmFpbik7XG4gICAgdGhpcy5zdHJ1Y3RHZnguZmlsbFN0eWxlKDB4OWE2YjM5LCAwLjk0KTtcbiAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUoMi41ICogcywgZGVja0NvbG9yLCAwLjk1KTtcbiAgICB0aGlzLnN0cnVjdEdmeC5maWxsUmVjdChzcGFuTGVmdCAtIDE0ICogcywgY3kgLSBkZWNrSCAqIDAuNSwgc3BhblJpZ2h0IC0gc3BhbkxlZnQgKyAyOCAqIHMsIGRlY2tIKTtcbiAgICB0aGlzLnN0cnVjdEdmeC5zdHJva2VSZWN0KHNwYW5MZWZ0IC0gMTQgKiBzLCBjeSAtIGRlY2tIICogMC41LCBzcGFuUmlnaHQgLSBzcGFuTGVmdCArIDI4ICogcywgZGVja0gpO1xuXG4gICAgLy8gUGxhbmsgbGluZXMgYWNyb3NzIGRlY2tcbiAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUoMSwgMHg0YjJmMTQsIDAuNTUpO1xuICAgIGZvciAobGV0IHggPSBzcGFuTGVmdDsgeCA8PSBzcGFuUmlnaHQ7IHggKz0gMTQgKiBzKSB7XG4gICAgICB0aGlzLnN0cnVjdEdmeC5saW5lQmV0d2Vlbih4LCBjeSAtIGRlY2tIICogMC41LCB4LCBjeSArIGRlY2tIICogMC41KTtcbiAgICB9XG5cbiAgICAvLyBEcmF3IGhlYXZ5IGJyb256ZSBzaWVnZSBjYW5ub24gY2FycmlhZ2UgY3Jvc3NpbmcgdGhlIHBvbnRvb24gZGVja1xuICAgIGNvbnN0IGNhcnJpYWdlRGlwID0gKCF0aGlzLnRlc3RQYXNzZWQgJiYgdGhpcy50ZXN0UmVzdWx0RmlyZWQpID8gMTQgKiBzIDogMDtcbiAgICBjb25zdCBjYXJyaWFnZVkgPSBjeSArIGNhcnJpYWdlRGlwO1xuICAgIHRoaXMuc3RydWN0R2Z4LmZpbGxTdHlsZSgweDNhMmExZCwgMSk7XG4gICAgdGhpcy5zdHJ1Y3RHZnguZmlsbFJvdW5kZWRSZWN0KGNvbnZveVggLSAyNCAqIHMsIGNhcnJpYWdlWSAtIDEyICogcywgNDggKiBzLCAyNCAqIHMsIDQgKiBzKTtcbiAgICB0aGlzLnN0cnVjdEdmeC5maWxsU3R5bGUoMHhjODhkM2EsIDEpO1xuICAgIHRoaXMuc3RydWN0R2Z4LmZpbGxSb3VuZGVkUmVjdChjb252b3lYIC0gMTYgKiBzLCBjYXJyaWFnZVkgLSA2ICogcywgMzggKiBzLCAxMiAqIHMsIDUgKiBzKTtcbiAgICB0aGlzLnN0cnVjdEdmeC5saW5lU3R5bGUoMiwgMHhmZmU0YTEsIDAuOSk7XG4gICAgdGhpcy5zdHJ1Y3RHZnguc3Ryb2tlUm91bmRlZFJlY3QoY29udm95WCAtIDE2ICogcywgY2FycmlhZ2VZIC0gNiAqIHMsIDM4ICogcywgMTIgKiBzLCA1ICogcyk7XG5cbiAgICB0aGlzLnNob3dMYWJlbCgwLCBjeCwgY3kgLSA2OCAqIHMsIGBMb2FkL0JvYXQ6ICR7TWF0aC5yb3VuZCh2LmxvYWRQZXJQb250b29uID8/IDApfSBrTmApO1xuICAgIHRoaXMuc2hvd0xhYmVsKDEsIGN4LCBjeSArIDcyICogcywgYEJ1b3lhbmN5OiAke01hdGgucm91bmQodi5idW95YW5jeUNhcCA/PyAwKX0ga05gKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQXBwcm92YWxTdGFtcChjeDogbnVtYmVyLCBjeTogbnVtYmVyLCBzOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0YW1wR2xvd1JpbmcuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zdGFtcEFuaW0gPD0gMCkge1xuICAgICAgdGhpcy5zdGFtcFNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCB0ID0gTWF0aC5taW4odGhpcy5zdGFtcEFuaW0sIDEpO1xuICAgIC8vIENyaXNwIG92ZXJzaG9vdCBzbGFtLWluIGN1cnZlXG4gICAgY29uc3Qgc2NhbGUgPSBQaGFzZXIuTWF0aC5MaW5lYXIoMS44LCAwLjcyLCB0KSAqIHM7XG4gICAgY29uc3QgYWxwaGEgPSBQaGFzZXIuTWF0aC5DbGFtcCh0ICogMS40LCAwLCAwLjk1KTtcbiAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiA0KSAqIDAuMDM7XG5cbiAgICB0aGlzLnN0YW1wU3ByaXRlXG4gICAgICAuc2V0VmlzaWJsZSh0cnVlKVxuICAgICAgLnNldFBvc2l0aW9uKGN4LCBjeSlcbiAgICAgIC5zZXRTY2FsZShzY2FsZSAqIHB1bHNlKVxuICAgICAgLnNldEFscGhhKGFscGhhKVxuICAgICAgLnNldFJvdGF0aW9uKC0wLjE0KTtcblxuICAgIC8vIEx1bWlub3VzIGJsdWUgYXJjaGl0ZWN0dXJhbCBzY2hlbWF0aWMgZ2xvdyByaW5nc1xuICAgIGNvbnN0IHJpbmdSYWRpdXMgPSAoOTIgKyBNYXRoLm1pbih0aGlzLnN0YW1wQW5pbSwgMS41KSAqIDMyKSAqIHM7XG4gICAgY29uc3QgcmluZ0FscGhhID0gTWF0aC5tYXgoMC4xOCwgMC42NSAtIHRoaXMuc3RhbXBBbmltICogMC4xMik7XG4gICAgdGhpcy5zdGFtcEdsb3dSaW5nLmxpbmVTdHlsZSgzICogcywgMHgzOGM2ZmYsIHJpbmdBbHBoYSk7XG4gICAgdGhpcy5zdGFtcEdsb3dSaW5nLnN0cm9rZUNpcmNsZShjeCwgY3ksIHJpbmdSYWRpdXMpO1xuICAgIHRoaXMuc3RhbXBHbG93UmluZy5saW5lU3R5bGUoMS41ICogcywgMHg5ZGU2ZmYsIHJpbmdBbHBoYSAqIDAuNzUpO1xuICAgIHRoaXMuc3RhbXBHbG93UmluZy5zdHJva2VDaXJjbGUoY3gsIGN5LCByaW5nUmFkaXVzICsgMTAgKiBzKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1F1YWRyYXRpY0N1cnZlKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4MDogbnVtYmVyLFxuICAgIHkwOiBudW1iZXIsXG4gICAgY3g6IG51bWJlcixcbiAgICBjeTogbnVtYmVyLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICBzdGVwczogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHgwLCB5MCk7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnF1YWRQb2ludCh4MCwgeTAsIGN4LCBjeSwgeDEsIHkxLCBpIC8gc3RlcHMpO1xuICAgICAgZy5saW5lVG8ocHQueCwgcHQueSk7XG4gICAgfVxuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBxdWFkUG9pbnQoXG4gICAgeDA6IG51bWJlcixcbiAgICB5MDogbnVtYmVyLFxuICAgIGN4OiBudW1iZXIsXG4gICAgY3k6IG51bWJlcixcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgdDogbnVtYmVyLFxuICApOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHUgPSAxIC0gdDtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdSAqIHUgKiB4MCArIDIgKiB1ICogdCAqIGN4ICsgdCAqIHQgKiB4MSxcbiAgICAgIHk6IHUgKiB1ICogeTAgKyAyICogdSAqIHQgKiBjeSArIHQgKiB0ICogeTEsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1ZlY3RvckFycm93KFxuICAgIHgwOiBudW1iZXIsXG4gICAgeTA6IG51bWJlcixcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHkxIC0geTAsIHgxIC0geDApO1xuICAgIGNvbnN0IGhlYWRMZW4gPSAxMSAqIHRoaXMuc3RhZ2VTY2FsZTtcbiAgICB0aGlzLnZlY3RvckdmeC5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCAwLjk1KTtcbiAgICB0aGlzLnZlY3RvckdmeC5saW5lQmV0d2Vlbih4MCwgeTAsIHgxLCB5MSk7XG4gICAgdGhpcy52ZWN0b3JHZnguZmlsbFN0eWxlKGNvbG9yLCAwLjk4KTtcbiAgICB0aGlzLnZlY3RvckdmeC5maWxsVHJpYW5nbGUoXG4gICAgICB4MSxcbiAgICAgIHkxLFxuICAgICAgeDEgLSBNYXRoLmNvcyhhbmcgLSAwLjQ1KSAqIGhlYWRMZW4sXG4gICAgICB5MSAtIE1hdGguc2luKGFuZyAtIDAuNDUpICogaGVhZExlbixcbiAgICAgIHgxIC0gTWF0aC5jb3MoYW5nICsgMC40NSkgKiBoZWFkTGVuLFxuICAgICAgeTEgLSBNYXRoLnNpbihhbmcgKyAwLjQ1KSAqIGhlYWRMZW4sXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0xhYmVsKGlkeDogbnVtYmVyLCB4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGJsID0gdGhpcy52ZWN0b3JMYWJlbHNbaWR4XTtcbiAgICBpZiAoIWxibCkgcmV0dXJuO1xuICAgIGxibC5zZXRUZXh0KHRleHQpLnNldFBvc2l0aW9uKHgsIHkpLnNldFZpc2libGUodHJ1ZSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEdsb3NzYXJ5RW50cnksIE1lbnRvclNsaWRlLCBTY2VuYXJpb0RlZiwgU2NlbmFyaW9JZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUlk6IFJlY29yZDxzdHJpbmcsIEdsb3NzYXJ5RW50cnk+ID0ge1xuICB0ZW5zaW9uOiB7XG4gICAgdGl0bGU6ICdUZW5zaW9uIChQdWxsaW5nIEZvcmNlKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUZW5zaW9uIGlzIHRoZSBwdWxsaW5nIGZvcmNlIHN0cmV0Y2hlZCB0aHJvdWdoIGEgcm9wZSwgY2FibGUsIG9yIGlyb24gY2hhaW4gd2hlbiBpdCBzdXBwb3J0cyBhIGxvYWQgb3IgcmVzaXN0cyBhbiBpbXBhY3QuJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtd29ybGQgZXhhbXBsZTogVHJ5IHB1bGxpbmcgYSBoZWF2eSBqdW1wIHJvcGUgY29tcGxldGVseSBzdHJhaWdodCBhbmQgZmxhdFx1MjAxNHlvdXIgYXJtcyBoYXZlIHRvIHB1bGwgd2F5IGhhcmRlciB0aGFuIHdoZW4gdGhlIHJvcGUgaXMgYWxsb3dlZCB0byBzYWcgZ2VudGx5IGluIHRoZSBtaWRkbGUhJyxcbiAgfSxcbiAgc2FnX2FuZ2xlOiB7XG4gICAgdGl0bGU6ICdDaGFpbiBTYWcgQW5nbGUgKFx1MDNCOCknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIGFuZ2xlIGJldHdlZW4gdGhlIGhvcml6b250YWwgc2hvcmUgbGluZSBhbmQgdGhlIGRyb29waW5nIGlyb24gY2hhaW4gYXQgdGhlIGFuY2hvciB0b3dlci4gQmVjYXVzZSBUZW5zaW9uID0gV2VpZ2h0IFx1MDBGNyAoMiBcdTAwRDcgc2luKFx1MDNCOCkpLCBhIHRpbnkgYW5nbGUgY2F1c2VzIGVub3Jtb3VzIHRlbnNpb24hJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtd29ybGQgZXhhbXBsZTogU3VzcGVuc2lvbiBicmlkZ2VzIGxpa2UgdGhlIEdvbGRlbiBHYXRlIGxldCB0aGVpciBtYWluIGNhYmxlcyBjdXJ2ZSBncmFjZWZ1bGx5IGRvd253YXJkIHNvIHRoZSBzdGVlbCB0b3dlcnMgZG8gbm90IHNuYXAuJyxcbiAgfSxcbiAgYnVveXM6IHtcbiAgICB0aXRsZTogJ0Zsb2F0aW5nIExvZyBCdW95cycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBbmNob3JlZCB3b29kZW4gbG9ncyBwbGFjZWQgdW5kZXIgdGhlIGJvb20gY2hhaW4gdG8gbGlmdCBwYXJ0IG9mIGl0cyBoZWF2eSBpcm9uIHdlaWdodCB1c2luZyB1cHdhcmQgd2F0ZXIgYnVveWFuY3kuJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtd29ybGQgZXhhbXBsZTogUG9vbCBsYW5lIGRpdmlkZXJzIHVzZSBmb2FtIGZsb2F0cyBzbyB0aGUgY2FibGUgZG9lcyBub3Qgc2luayB0byB0aGUgYm90dG9tIG9mIHRoZSBzd2ltbWluZyBwb29sLicsXG4gIH0sXG4gIGxpbmtfdGhpY2tuZXNzOiB7XG4gICAgdGl0bGU6ICdJcm9uIExpbmsgVGhpY2tuZXNzJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1RoaWNrZXIgZm9yZ2VkIGlyb24gbGlua3MgY2FuIHN1cnZpdmUgbXVjaCBoaWdoZXIgcHVsbGluZyB0ZW5zaW9uIGJlZm9yZSBzbmFwcGluZywgdGhvdWdoIHRoaWNrZXIgaXJvbiBhbHNvIHdlaWdocyBtb3JlLicsXG4gICAgYW5hbG9neTpcbiAgICAgICdSZWFsLXdvcmxkIGV4YW1wbGU6IEEgYmljeWNsZSBjaGFpbiBpcyB0aGluIGFuZCBsaWdodCwgd2hpbGUgYSBtYXNzaXZlIHNoaXAgYW5jaG9yIGNoYWluIGhhcyBsaW5rcyBhcyB0aGljayBhcyBhIGZvcmVhcm0hJyxcbiAgfSxcbiAgaW5jbGluZV9hbmdsZToge1xuICAgIHRpdGxlOiAnSW5jbGluZSBBbmdsZSAoXHUwM0I4KScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdIb3cgc3RlZXAgYSByYW1wIG9yIGhpbGxzaWRlIGlzLCBtZWFzdXJlZCBpbiBkZWdyZWVzLiBBIHN0ZWVwZXIgaGlsbCBtYWtlcyBncmF2aXR5IHB1bGwgaGFyZGVyIGRvd24gdGhlIHNsb3BlOiBHcmF2aXR5IFB1bGwgPSBXZWlnaHQgXHUwMEQ3IHNpbihcdTAzQjgpLicsXG4gICAgYW5hbG9neTpcbiAgICAgICdSZWFsLXdvcmxkIGV4YW1wbGU6IFB1c2hpbmcgYSBiaWtlIHVwIGEgZ2VudGxlIHdoZWVsY2hhaXIgcmFtcCBpcyBtdWNoIGVhc2llciB0aGFuIHB1c2hpbmcgaXQgc3RyYWlnaHQgdXAgYSBzdGVlcCBzdGFpcmNhc2UuJyxcbiAgfSxcbiAgZnJpY3Rpb246IHtcbiAgICB0aXRsZTogJ0ZyaWN0aW9uIENvZWZmaWNpZW50IChcdTAzQkMpJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgbnVtYmVyIHNob3dpbmcgaG93IGdyaXBweSBvciBzbGlwcGVyeSB0d28gc3VyZmFjZXMgYXJlIHdoZW4gc2xpZGluZyBwYXN0IGVhY2ggb3RoZXIuIERyeSB3b29kIG9uIHdvb2QgaGFzIGhpZ2ggZnJpY3Rpb247IGdyZWFzZWQgd29vZCBoYXMgdmVyeSBsb3cgZnJpY3Rpb24hJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtd29ybGQgZXhhbXBsZTogUHVsbGluZyBhIHdvb2RlbiBzbGVkIG92ZXIgZHJ5IGdyYXNzIGlzIGV4aGF1c3RpbmcsIGJ1dCBwdWxsaW5nIGl0IG92ZXIgc2xpY2sgc25vdyBvciBpY2UgdGFrZXMgYSBmcmFjdGlvbiBvZiB0aGUgZWZmb3J0LicsXG4gIH0sXG4gIHdpbmNoX3RlYW1zOiB7XG4gICAgdGl0bGU6ICdPeGVuICYgV2luY2ggUHVsbGluZyBGb3JjZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgY29tYmluZWQgcHVsbGluZyBwb3dlciBvZiBveGVuIHRlYW1zIGFuZCBjYXBzdGFuIHdpbmNoZXMgaGF1bGluZyB0aGUgZ2FsbGV5IGNyYWRsZSB1cGhpbGwuIEl0IG11c3Qgb3ZlcmNvbWUgYm90aCBncmF2aXR5IGFuZCBmcmljdGlvbiB3aXRob3V0IHNuYXBwaW5nIHRoZSByb3Blcy4nLFxuICAgIGFuYWxvZ3k6XG4gICAgICAnUmVhbC13b3JsZCBleGFtcGxlOiBUb3cgdHJ1Y2tzIHVzZSBnZWFyZWQgd2luY2hlcyB0byBwdWxsIGhlYXZ5IGNhcnMgc3RlYWRpbHkgdXAgYSBmbGF0YmVkIHJhbXAuJyxcbiAgfSxcbiAgcG9udG9vbnM6IHtcbiAgICB0aXRsZTogJ1BvbnRvb24gQmFyZ2VzIChOKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdGbGF0LWJvdHRvbWVkIGZsb2F0aW5nIGJvYXRzIGxhc2hlZCBzaWRlLWJ5LXNpZGUgdG8gc3VwcG9ydCBhIGJyaWRnZSBkZWNrLiBBZGRpbmcgbW9yZSBwb250b29ucyBzaGFyZXMgdGhlIHRvdGFsIHdlaWdodCBhY3Jvc3MgbW9yZSBodWxscyBhbmQgc2hvcnRlbnMgdGhlIGdhcHMgYmV0d2VlbiB0aGVtLicsXG4gICAgYW5hbG9neTpcbiAgICAgICdSZWFsLXdvcmxkIGV4YW1wbGU6IFN0YW5kaW5nIG9uIGEgc2luZ2xlIHRoaW4gcG9vbCBmbG9hdCBzaW5rcyBpdCwgYnV0IGxheWluZyBhIHBsYW5rIGFjcm9zcyBzaXggZmxvYXRzIGxldHMgYSB3aG9sZSBncm91cCB3YWxrIGFjcm9zcyBzYWZlbHkhJyxcbiAgfSxcbiAgZGVja190aGlja25lc3M6IHtcbiAgICB0aXRsZTogJ1RpbWJlciBEZWNrIFRoaWNrbmVzcycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdIb3cgdGhpY2sgdGhlIG9hayByb2Fkd2F5IHBsYW5rcyBhcmUgYmV0d2VlbiBwb250b29ucy4gVGhpY2tlciBiZWFtcyByZXNpc3QgYmVuZGluZyB1bmRlciBoZWF2eSBjYW5ub25zLCB0aG91Z2ggdGhleSBhZGQgZXh0cmEgZGVhZCB3ZWlnaHQuJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtd29ybGQgZXhhbXBsZTogQSB0aGljayB3b29kZW4gYm9va3NoZWxmIHN0YXlzIHN0cmFpZ2h0IHVuZGVyIGhlYXZ5IGVuY3ljbG9wZWRpYXMsIHdoaWxlIGEgdGhpbiBib2FyZCBib3dzIGluIHRoZSBtaWRkbGUuJyxcbiAgfSxcbiAgYnVveWFuY3k6IHtcbiAgICB0aXRsZTogJ0J1b3lhbmN5ICYgSHVsbCBXaWR0aCcsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBcmNoaW1lZGVzXHUyMDE5IFByaW5jaXBsZTogd2F0ZXIgcHVzaGVzIHVwd2FyZCBvbiBhIGJvYXQgd2l0aCBhIGZvcmNlIGVxdWFsIHRvIHRoZSB3ZWlnaHQgb2Ygd2F0ZXIgdGhlIGh1bGwgcHVzaGVzIGFzaWRlLiBXaWRlciBwb250b29ucyBkaXNwbGFjZSBtb3JlIHdhdGVyIGFuZCBjYXJyeSBoZWF2aWVyIGxvYWRzIScsXG4gICAgYW5hbG9neTpcbiAgICAgICdSZWFsLXdvcmxkIGV4YW1wbGU6IEEgd2lkZSBmbGF0IGJhcmdlIGZsb2F0cyBoaWdoIGluIHRoZSB3YXRlciBldmVuIHdoZW4gbG9hZGVkIHdpdGggZ3JhdmVsLCB3aGVyZWFzIGEgbmFycm93IGNhbm9lIHRpcHMgYW5kIHNpbmtzIHF1aWNrbHkuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TTElERVM6IE1lbnRvclNsaWRlW10gPSBbXG4gIHtcbiAgICByb2xlOiAnTWFzdGVyIEVuZ2luZWVyIE9yaGFuIFx1MDBCNyBXZWxjb21lJyxcbiAgICB0aXRsZTogJ1dlbGNvbWUgdG8gdGhlIDE0NTMgRHJhZnRpbmcgVGFibGUhJyxcbiAgICBib2R5OiAnWW91IGFyZSBvdXIgbGVhZCBNYXJpdGltZSAmIFNpZWdlIFN5c3RlbXMgRW5naW5lZXIgYXQgdGhlIEdvbGRlbiBIb3JuLiBZb3VyIG1pc3Npb24gaXMgdG8gc29sdmUgdGhyZWUgcmVhbCBoaXN0b3JpY2FsIGVuZ2luZWVyaW5nIGNoYWxsZW5nZXMgdXNpbmcgZ2VvbWV0cnkgYW5kIHBoeXNpY3MuJyxcbiAgICB0aXA6ICdObyBndWVzc3dvcmsgbmVlZGVkISBFdmVyeSB0ZWNobmljYWwgd29yZCB3aXRoIGEgYmx1ZSA/IGJhZGdlIGNhbiBiZSB0YXBwZWQgYW55dGltZSBmb3IgYSBwbGFpbi1sYW5ndWFnZSBleHBsYW5hdGlvbi4nLFxuICB9LFxuICB7XG4gICAgcm9sZTogJ01hc3RlciBFbmdpbmVlciBPcmhhbiBcdTAwQjcgRm9ybXVsYSBCdWlsZGVyJyxcbiAgICB0aXRsZTogJ1N0ZXAgMTogQXNzZW1ibGUgdGhlIFBoeXNpY3MgRm9ybXVsYScsXG4gICAgYm9keTogJ0luIHRoZSByaWdodC1oYW5kIERyYWZ0aW5nIFdvcmtiZW5jaCwgZHJhZyBhbmQgZHJvcCAob3Igc2ltcGx5IHRhcCEpIHRoZSBicmFzcyBtYXRoIGJsb2NrcyBpbnRvIHRoZSBkYXNoZWQgYmx1ZXByaW50IHNsb3RzIHRvIGJ1aWxkIHRoZSBjb3JyZWN0IGVuZ2luZWVyaW5nIGVxdWF0aW9uLicsXG4gICAgdGlwOiAnSWYgYSBibG9jayBnb2VzIGluIHRoZSB3cm9uZyBzbG90LCB0YXAgdGhlIHNsb3QgdG8gY2xlYXIgaXQgYW5kIHRyeSBhZ2Fpblx1MjAxNHlvdXIgbWVudG9yIHdpbGwgZ3VpZGUgeW91IScsXG4gIH0sXG4gIHtcbiAgICByb2xlOiAnTWFzdGVyIEVuZ2luZWVyIE9yaGFuIFx1MDBCNyBMaXZlIFNpbXVsYXRpb24nLFxuICAgIHRpdGxlOiAnU3RlcCAyICYgMzogVHVuZSBTbGlkZXJzICYgUnVuIExvYWQgVGVzdCcsXG4gICAgYm9keTogJ1NsaWRlIHRoZSBlbmdpbmVlcmluZyBsZXZlcnMgdG8gd2F0Y2ggdGhlIGhhcmJvciB0ZW5zaW9uIHZlY3RvcnMgc2hpZnQgbGl2ZSBmcm9tIERhbmdlciBSZWQgdG8gU2FmZSBFbWVyYWxkLiBPbmNlIHlvdXIgZGVzaWduIGlzIGJhbGFuY2VkLCBwcmVzcyBcIlJ1biBMb2FkIFRlc3RcIiB0byBlYXJuIHlvdXIgZ2xvd2luZyBCbHVlIEFyY2hpdGVjdHVyYWwgU3RhbXAhJyxcbiAgICB0aXA6ICdXYXRjaCB0aGUgU3RydWN0dXJhbCBTdHJhaW4gYmFyIGNsb3NlbHk6IGtlZXAgc3RyYWluIHVuZGVyIDg4JSBzbyBpcm9uIGNoYWlucywgd2luY2ggcm9wZXMsIGFuZCB3b29kZW4gYmFyZ2VzIGhvbGQgZmlybSEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNDRU5BUklPUzogU2NlbmFyaW9EZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnY2hhaW4nLFxuICAgIGluZGV4OiAwLFxuICAgIHNob3J0VGl0bGU6ICcxLiBCb29tIENoYWluJyxcbiAgICB0aXRsZTogJ0dvbGRlbiBIb3JuIElyb24gQm9vbSBDaGFpbicsXG4gICAga2lja2VyOiAnQ0hBTExFTkdFIDEgT0YgMyBcdTAwQjcgSEFSQk9SIERFRkVOU0UnLFxuICAgIGVxdWF0aW9uTEhTOiAnVGVuc2lvbiA9JyxcbiAgICBzbG90czogW1xuICAgICAgeyBpZDogJ3MxJywgZXhwZWN0ZWRCbG9ja0lkOiAnbG9hZF93Jywgc3VmZml4OiAnICcgfSxcbiAgICAgIHsgaWQ6ICdzMicsIGV4cGVjdGVkQmxvY2tJZDogJ29wX2RpdicsIHN1ZmZpeDogJyAnIH0sXG4gICAgICB7IGlkOiAnczMnLCBleHBlY3RlZEJsb2NrSWQ6ICd0d29fc2luJywgcHJlZml4OiAnKCAnLCBzdWZmaXg6ICcgKScgfSxcbiAgICBdLFxuICAgIGJsb2NrczogW1xuICAgICAgeyBpZDogJ2xvYWRfdycsIGxhYmVsOiAnTG9hZCAoVyknLCB0ZXJtS2V5OiAndGVuc2lvbicgfSxcbiAgICAgIHsgaWQ6ICdvcF9kaXYnLCBsYWJlbDogJ1x1MDBGNycgfSxcbiAgICAgIHsgaWQ6ICd0d29fc2luJywgbGFiZWw6ICcyIFx1MDBENyBzaW4oXHUwM0I4KScsIHRlcm1LZXk6ICdzYWdfYW5nbGUnIH0sXG4gICAgICB7IGlkOiAnb3BfbXVsJywgbGFiZWw6ICdcdTAwRDcnIH0sXG4gICAgICB7IGlkOiAnY29zX3QnLCBsYWJlbDogJ2NvcyhcdTAzQjgpJyB9LFxuICAgIF0sXG4gICAgc2xpZGVyczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3NhZ0FuZ2xlJyxcbiAgICAgICAgbGFiZWw6ICdDaGFpbiBTYWcgQW5nbGUgKFx1MDNCOCknLFxuICAgICAgICB0ZXJtS2V5OiAnc2FnX2FuZ2xlJyxcbiAgICAgICAgdW5pdDogJ1x1MDBCMCcsXG4gICAgICAgIG1pbjogNSxcbiAgICAgICAgbWF4OiA0MCxcbiAgICAgICAgc3RlcDogMSxcbiAgICAgICAgZGVmYXVsdFZhbHVlOiA4LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdidW95cycsXG4gICAgICAgIGxhYmVsOiAnRmxvYXRpbmcgTG9nIEJ1b3lzJyxcbiAgICAgICAgdGVybUtleTogJ2J1b3lzJyxcbiAgICAgICAgdW5pdDogJyBsb2dzJyxcbiAgICAgICAgbWluOiA0LFxuICAgICAgICBtYXg6IDE2LFxuICAgICAgICBzdGVwOiAxLFxuICAgICAgICBkZWZhdWx0VmFsdWU6IDYsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2xpbmtUaGljaycsXG4gICAgICAgIGxhYmVsOiAnSXJvbiBMaW5rIFRoaWNrbmVzcycsXG4gICAgICAgIHRlcm1LZXk6ICdsaW5rX3RoaWNrbmVzcycsXG4gICAgICAgIHVuaXQ6ICcgY20nLFxuICAgICAgICBtaW46IDQsXG4gICAgICAgIG1heDogMTIsXG4gICAgICAgIHN0ZXA6IDEsXG4gICAgICAgIGRlZmF1bHRWYWx1ZTogNixcbiAgICAgIH0sXG4gICAgXSxcbiAgICBpbnRyb1NsaWRlczogW1xuICAgICAge1xuICAgICAgICByb2xlOiAnTWFzdGVyIEVuZ2luZWVyIE9yaGFuIFx1MDBCNyBDaGFsbGVuZ2UgMScsXG4gICAgICAgIHRpdGxlOiAnVGhlIEdvbGRlbiBIb3JuIElyb24gQm9vbSBDaGFpbicsXG4gICAgICAgIGJvZHk6ICdJbiAxNDUzLCBkZWZlbmRlcnMgc3RyZXRjaGVkIGEgbWFzc2l2ZSB3cm91Z2h0LWlyb24gY2hhaW4gYWNyb3NzIHRoZSBoYXJib3IgZW50cmFuY2UgdG8gc3RvcCB3YXJzaGlwcy4gSWYgdGhlIGNoYWluIGlzIHB1bGxlZCB0b28gZmxhdCwgdGhlIHNpZGV3YXlzIHB1bGxpbmcgVGVuc2lvbiBzaG9vdHMgdXAgYW5kIHNuYXBzIHRoZSBsaW5rcyEnLFxuICAgICAgICB0aXA6ICdGb3JtdWxhIGNsdWU6IFRlbnNpb24gPSBUb3RhbCBMb2FkIChXKSBcdTAwRjcgKDIgXHUwMEQ3IHNpbihcdTAzQjgpKS4gQSBnZW50bGUgc2FnIGFuZ2xlIHJlZHVjZXMgdGVuc2lvblx1MjAxNGJ1dCBkbyBub3Qgc2FnIHBhc3QgMzJcdTAwQjAgb3IgYW4gZW5lbXkgZ2FsbGV5IHdpbGwgcmlkZSByaWdodCBvdmVyIHRoZSBjaGFpbiEnLFxuICAgICAgfSxcbiAgICBdLFxuICAgIHN1Y2Nlc3NTdW1tYXJ5OlxuICAgICAgJ091dHN0YW5kaW5nISBBbGxvd2luZyBhIGNvbnRyb2xsZWQgY2F0ZW5hcnkgc2FnIHdpdGggYnVveWFudCBzdXBwb3J0IGxvZ3MgY3V0IGFuY2hvciB0ZW5zaW9uIGRyYW1hdGljYWxseSB3aGlsZSBrZWVwaW5nIHRoZSBoYXJib3IgbW91dGggc2VhbGVkLicsXG4gICAgZXZhbHVhdGU6ICh2KSA9PiB7XG4gICAgICBjb25zdCBzYWdEZWcgPSB2LnNhZ0FuZ2xlID8/IDg7XG4gICAgICBjb25zdCBidW95cyA9IHYuYnVveXMgPz8gNjtcbiAgICAgIGNvbnN0IHRoaWNrID0gdi5saW5rVGhpY2sgPz8gNjtcblxuICAgICAgY29uc3QgcmFkID0gKHNhZ0RlZyAqIE1hdGguUEkpIC8gMTgwO1xuICAgICAgY29uc3QgaXJvbldlaWdodCA9IDc1ICsgdGhpY2sgKiA3LjU7IC8vIGtOXG4gICAgICBjb25zdCBjdXJyZW50SW1wYWN0ID0gOTU7IC8vIGtOIHdhdmUgKyBzaGlwIHJhbSBsb2FkXG4gICAgICBjb25zdCBidW95TGlmdCA9IGJ1b3lzICogNS4yOyAvLyBrTiB1cHdhcmQgc3VwcG9ydFxuICAgICAgY29uc3QgZWZmZWN0aXZlTG9hZCA9IE1hdGgubWF4KDQ1LCBpcm9uV2VpZ2h0ICsgY3VycmVudEltcGFjdCAtIGJ1b3lMaWZ0KTtcblxuICAgICAgY29uc3QgdGVuc2lvbiA9IGVmZmVjdGl2ZUxvYWQgLyAoMiAqIE1hdGguc2luKHJhZCkpO1xuICAgICAgY29uc3QgY2hhaW5MaW1pdCA9IDE3NSArICh0aGljayAtIDQpICogMzg7IC8vIGtOIG1heCBzYWZlIGxvYWRcbiAgICAgIGNvbnN0IHN0cmFpblJhdGlvID0gdGVuc2lvbiAvIGNoYWluTGltaXQ7XG5cbiAgICAgIGNvbnN0IHRvb0xvb3NlID0gc2FnRGVnID4gMzI7XG4gICAgICBjb25zdCBpc1NhZmUgPSBzdHJhaW5SYXRpbyA8PSAwLjg4ICYmICF0b29Mb29zZTtcblxuICAgICAgbGV0IGZhaWx1cmVSZWFzb246IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgICAgaWYgKHN0cmFpblJhdGlvID4gMC44OCkge1xuICAgICAgICBmYWlsdXJlUmVhc29uID1cbiAgICAgICAgICAnQ2hhaW4gVGVuc2lvbiBpcyB0b28gaGlnaCEgSW5jcmVhc2UgdGhlIFNhZyBBbmdsZSAoXHUwM0I4KSwgYWRkIG1vcmUgRmxvYXRpbmcgTG9nIEJ1b3lzLCBvciB0aGlja2VuIHRoZSBJcm9uIExpbmtzLic7XG4gICAgICB9IGVsc2UgaWYgKHRvb0xvb3NlKSB7XG4gICAgICAgIGZhaWx1cmVSZWFzb24gPVxuICAgICAgICAgICdTYWcgQW5nbGUgaXMgYWJvdmUgMzJcdTAwQjBcdTIwMTR0aGUgY2hhaW4gZGlwcyB0b28gbG93IGFuZCBhbiBlbmVteSBnYWxsZXkgY2FuIHNraW0gb3ZlciB0aGUgYm9vbSEnO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4ge1xuICAgICAgICBzdHJhaW5SYXRpbyxcbiAgICAgICAgaXNTYWZlLFxuICAgICAgICBmYWlsdXJlUmVhc29uLFxuICAgICAgICBtZXRyaWNzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdDSEFJTiBURU5TSU9OJyxcbiAgICAgICAgICAgIHZhbHVlOiBgJHtNYXRoLnJvdW5kKHRlbnNpb24pfSBrTmAsXG4gICAgICAgICAgICBzdGF0dXM6IHN0cmFpblJhdGlvID4gMC45NSA/ICdkYW5nZXInIDogc3RyYWluUmF0aW8gPiAwLjggPyAnd2FybicgOiAnc2FmZScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ0FOQ0hPUiBMSU1JVCcsXG4gICAgICAgICAgICB2YWx1ZTogYCR7TWF0aC5yb3VuZChjaGFpbkxpbWl0KX0ga05gLFxuICAgICAgICAgICAgc3RhdHVzOiAnc2FmZScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ0VGRkVDVElWRSBMT0FEJyxcbiAgICAgICAgICAgIHZhbHVlOiBgJHtNYXRoLnJvdW5kKGVmZmVjdGl2ZUxvYWQpfSBrTmAsXG4gICAgICAgICAgICBzdGF0dXM6ICdzYWZlJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnQkFSUklFUiBDTEVBUkFOQ0UnLFxuICAgICAgICAgICAgdmFsdWU6IHRvb0xvb3NlID8gJ1RPTyBMT1chJyA6ICdTRUFMRUQnLFxuICAgICAgICAgICAgc3RhdHVzOiB0b29Mb29zZSA/ICdkYW5nZXInIDogJ3NhZmUnLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICAgIHZpc3VhbHM6IHtcbiAgICAgICAgICBzYWdEZWcsXG4gICAgICAgICAgYnVveXMsXG4gICAgICAgICAgdGhpY2ssXG4gICAgICAgICAgdGVuc2lvbixcbiAgICAgICAgICBjaGFpbkxpbWl0LFxuICAgICAgICAgIHRvb0xvb3NlOiB0b29Mb29zZSA/IDEgOiAwLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICB9LFxuXG4gIHtcbiAgICBpZDogJ3NsaXB3YXknLFxuICAgIGluZGV4OiAxLFxuICAgIHNob3J0VGl0bGU6ICcyLiBHYWxhdGEgU2xpcHdheScsXG4gICAgdGl0bGU6ICdHYWxhdGEgR3JlYXNlZC1UaW1iZXIgU2xpcHdheScsXG4gICAga2lja2VyOiAnQ0hBTExFTkdFIDIgT0YgMyBcdTAwQjcgT1ZFUkxBTkQgUE9SVEFHRScsXG4gICAgZXF1YXRpb25MSFM6ICdXaW5jaCBGb3JjZSA9JyxcbiAgICBzbG90czogW1xuICAgICAgeyBpZDogJ3MxJywgZXhwZWN0ZWRCbG9ja0lkOiAnd19zaW4nIH0sXG4gICAgICB7IGlkOiAnczInLCBleHBlY3RlZEJsb2NrSWQ6ICdvcF9wbHVzJyB9LFxuICAgICAgeyBpZDogJ3MzJywgZXhwZWN0ZWRCbG9ja0lkOiAnbXVfd19jb3MnIH0sXG4gICAgXSxcbiAgICBibG9ja3M6IFtcbiAgICAgIHsgaWQ6ICd3X3NpbicsIGxhYmVsOiAnVyBcdTAwRDcgc2luKFx1MDNCOCknLCB0ZXJtS2V5OiAnaW5jbGluZV9hbmdsZScgfSxcbiAgICAgIHsgaWQ6ICdvcF9wbHVzJywgbGFiZWw6ICcrJyB9LFxuICAgICAgeyBpZDogJ211X3dfY29zJywgbGFiZWw6ICdcdTAzQkMgXHUwMEQ3IFcgXHUwMEQ3IGNvcyhcdTAzQjgpJywgdGVybUtleTogJ2ZyaWN0aW9uJyB9LFxuICAgICAgeyBpZDogJ29wX21pbnVzJywgbGFiZWw6ICdcdTIyMTInIH0sXG4gICAgICB7IGlkOiAnYnVveV9iJywgbGFiZWw6ICdCdW95YW5jeScsIHRlcm1LZXk6ICdidW95YW5jeScgfSxcbiAgICBdLFxuICAgIHNsaWRlcnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdpbmNsaW5lRGVnJyxcbiAgICAgICAgbGFiZWw6ICdIaWxsIEluY2xpbmUgQW5nbGUgKFx1MDNCOCknLFxuICAgICAgICB0ZXJtS2V5OiAnaW5jbGluZV9hbmdsZScsXG4gICAgICAgIHVuaXQ6ICdcdTAwQjAnLFxuICAgICAgICBtaW46IDYsXG4gICAgICAgIG1heDogMjYsXG4gICAgICAgIHN0ZXA6IDEsXG4gICAgICAgIGRlZmF1bHRWYWx1ZTogMjAsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZyaWN0aW9uTXUnLFxuICAgICAgICBsYWJlbDogJ1JhaWwgR3JlYXNlIEZyaWN0aW9uIChcdTAzQkMpJyxcbiAgICAgICAgdGVybUtleTogJ2ZyaWN0aW9uJyxcbiAgICAgICAgdW5pdDogJycsXG4gICAgICAgIG1pbjogMC4wNixcbiAgICAgICAgbWF4OiAwLjQ0LFxuICAgICAgICBzdGVwOiAwLjAyLFxuICAgICAgICBkZWZhdWx0VmFsdWU6IDAuMzYsXG4gICAgICAgIGZvcm1hdDogKHZhbCkgPT4gdmFsLnRvRml4ZWQoMiksXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ294ZW5UZWFtcycsXG4gICAgICAgIGxhYmVsOiAnT3hlbiAmIFdpbmNoIFRlYW1zJyxcbiAgICAgICAgdGVybUtleTogJ3dpbmNoX3RlYW1zJyxcbiAgICAgICAgdW5pdDogJyB0ZWFtcycsXG4gICAgICAgIG1pbjogNixcbiAgICAgICAgbWF4OiAyNCxcbiAgICAgICAgc3RlcDogMSxcbiAgICAgICAgZGVmYXVsdFZhbHVlOiAxMCxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBpbnRyb1NsaWRlczogW1xuICAgICAge1xuICAgICAgICByb2xlOiAnTWFzdGVyIEVuZ2luZWVyIE9yaGFuIFx1MDBCNyBDaGFsbGVuZ2UgMicsXG4gICAgICAgIHRpdGxlOiAnSGF1bGluZyBXYXJzaGlwcyBPdmVyIEdhbGF0YSBIaWxsJyxcbiAgICAgICAgYm9keTogJ1RvIGJ5cGFzcyB0aGUgaGFyYm9yIGNoYWluLCBzaWVnZSBlbmdpbmVlcnMgbGFpZCB3b29kZW4gc2xpcHdheSByYWlscyBvdmVyIHRoZSBHYWxhdGEgcmlkZ2UgYW5kIHNtZWFyZWQgdGhlbSB3aXRoIGFuaW1hbCB0YWxsb3cgZ3JlYXNlLiBIYXVsaW5nIGEgNTIwIGtOIGdhbGxleSB1cGhpbGwgZmlnaHRzIGJvdGggZ3Jhdml0eSBBTkQgcmFpbCBmcmljdGlvbiEnLFxuICAgICAgICB0aXA6ICdGb3JtdWxhIGNsdWU6IFdpbmNoIEZvcmNlID0gR3Jhdml0eSBEb3duLVNsb3BlIChXIFx1MDBENyBzaW4oXHUwM0I4KSkgKyBSYWlsIEZyaWN0aW9uIChcdTAzQkMgXHUwMEQ3IFcgXHUwMEQ3IGNvcyhcdTAzQjgpKS4gQ3V0IHRoZSBoaWxsIHNsb3BlIGFuZCBncmVhc2UgdGhlIHRpbWJlciByYWlscyBzbyB5b3VyIG94ZW4gdGVhbXMgY2FuIHB1bGwgd2l0aG91dCBzbmFwcGluZyB0aGUgaGF1bCBjYWJsZXMhJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBzdWNjZXNzU3VtbWFyeTpcbiAgICAgICdCcmlsbGlhbnQgbG9naXN0aWNzISBHcmVhc2luZyB0aGUgb2FrIHJhaWxzIHNsYXNoZWQgc2xpZGluZyBmcmljdGlvbiwgbGV0dGluZyB0aGUgb3hlbiB0ZWFtcyBoYXVsIHRoZSBnYWxsZXkgc21vb3RobHkgb3ZlciBHYWxhdGEgcmlkZ2UgaW50byB0aGUgR29sZGVuIEhvcm4uJyxcbiAgICBldmFsdWF0ZTogKHYpID0+IHtcbiAgICAgIGNvbnN0IGRlZyA9IHYuaW5jbGluZURlZyA/PyAyMDtcbiAgICAgIGNvbnN0IG11ID0gdi5mcmljdGlvbk11ID8/IDAuMzY7XG4gICAgICBjb25zdCB0ZWFtcyA9IHYub3hlblRlYW1zID8/IDEwO1xuXG4gICAgICBjb25zdCBzaGlwV2VpZ2h0ID0gNTIwOyAvLyBrTiAofjUzIG1ldHJpYyB0b25zIHdpdGggdGltYmVyIGNyYWRsZSlcbiAgICAgIGNvbnN0IHJhZCA9IChkZWcgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICAgIGNvbnN0IGdyYXZpdHlQdWxsID0gc2hpcFdlaWdodCAqIE1hdGguc2luKHJhZCk7XG4gICAgICBjb25zdCBmcmljdGlvblB1bGwgPSBtdSAqIHNoaXBXZWlnaHQgKiBNYXRoLmNvcyhyYWQpO1xuICAgICAgY29uc3QgcmVxdWlyZWRGb3JjZSA9IGdyYXZpdHlQdWxsICsgZnJpY3Rpb25QdWxsO1xuXG4gICAgICBjb25zdCB0ZWFtQ2FwYWNpdHkgPSB0ZWFtcyAqIDE2OyAvLyBrTlxuICAgICAgY29uc3Qgcm9wZUxpbWl0ID0gMjg1OyAvLyBrTiBtYXggc2FmZSByb3BlIHRlbnNpb25cblxuICAgICAgY29uc3Qgcm9wZVN0cmFpbiA9IHJlcXVpcmVkRm9yY2UgLyByb3BlTGltaXQ7XG4gICAgICBjb25zdCBwdWxsRGVmaWNpdCA9IHJlcXVpcmVkRm9yY2UgPiB0ZWFtQ2FwYWNpdHk7XG4gICAgICBjb25zdCBzdHJhaW5SYXRpbyA9IE1hdGgubWF4KHJvcGVTdHJhaW4sIHB1bGxEZWZpY2l0ID8gcmVxdWlyZWRGb3JjZSAvIE1hdGgubWF4KDEsIHRlYW1DYXBhY2l0eSkgOiByb3BlU3RyYWluKTtcblxuICAgICAgY29uc3QgaXNTYWZlID0gcm9wZVN0cmFpbiA8PSAwLjg4ICYmICFwdWxsRGVmaWNpdDtcblxuICAgICAgbGV0IGZhaWx1cmVSZWFzb246IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgICAgaWYgKHJvcGVTdHJhaW4gPiAwLjg4KSB7XG4gICAgICAgIGZhaWx1cmVSZWFzb24gPVxuICAgICAgICAgICdIYXVsIGNhYmxlIHRlbnNpb24gZXhjZWVkcyBzYWZlIGxpbWl0ISBMb3dlciB0aGUgSW5jbGluZSBBbmdsZSAoXHUwM0I4KSBvciBhcHBseSBtb3JlIHRhbGxvdyBncmVhc2UgdG8gcmVkdWNlIEZyaWN0aW9uIChcdTAzQkMpLic7XG4gICAgICB9IGVsc2UgaWYgKHB1bGxEZWZpY2l0KSB7XG4gICAgICAgIGZhaWx1cmVSZWFzb24gPVxuICAgICAgICAgICdOb3QgZW5vdWdoIHB1bGxpbmcgcG93ZXJcdTIwMTR0aGUgZ2FsbGV5IHN0YWxsZWQgb24gdGhlIHNsb3BlISBBZGQgbW9yZSBPeGVuICYgV2luY2ggVGVhbXMgb3IgcmVkdWNlIEZyaWN0aW9uIChcdTAzQkMpLic7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0cmFpblJhdGlvLFxuICAgICAgICBpc1NhZmUsXG4gICAgICAgIGZhaWx1cmVSZWFzb24sXG4gICAgICAgIG1ldHJpY3M6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ1JFUVVJUkVEIEZPUkNFJyxcbiAgICAgICAgICAgIHZhbHVlOiBgJHtNYXRoLnJvdW5kKHJlcXVpcmVkRm9yY2UpfSBrTmAsXG4gICAgICAgICAgICBzdGF0dXM6IHJvcGVTdHJhaW4gPiAwLjkyID8gJ2RhbmdlcicgOiByb3BlU3RyYWluID4gMC44ID8gJ3dhcm4nIDogJ3NhZmUnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdURUFNIFBVTEwgUE9XRVInLFxuICAgICAgICAgICAgdmFsdWU6IGAke01hdGgucm91bmQodGVhbUNhcGFjaXR5KX0ga05gLFxuICAgICAgICAgICAgc3RhdHVzOiBwdWxsRGVmaWNpdCA/ICdkYW5nZXInIDogJ3NhZmUnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdHUkFWSVRZICsgRlJJQ1RJT04nLFxuICAgICAgICAgICAgdmFsdWU6IGAke01hdGgucm91bmQoZ3Jhdml0eVB1bGwpfSArICR7TWF0aC5yb3VuZChmcmljdGlvblB1bGwpfWAsXG4gICAgICAgICAgICBzdGF0dXM6ICdzYWZlJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnQ0FCTEUgTElNSVQnLFxuICAgICAgICAgICAgdmFsdWU6IGAke3JvcGVMaW1pdH0ga05gLFxuICAgICAgICAgICAgc3RhdHVzOiByb3BlU3RyYWluID4gMC44OCA/ICdkYW5nZXInIDogJ3NhZmUnLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICAgIHZpc3VhbHM6IHtcbiAgICAgICAgICBkZWcsXG4gICAgICAgICAgbXUsXG4gICAgICAgICAgdGVhbXMsXG4gICAgICAgICAgcmVxdWlyZWRGb3JjZSxcbiAgICAgICAgICB0ZWFtQ2FwYWNpdHksXG4gICAgICAgICAgcm9wZUxpbWl0LFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICB9LFxuXG4gIHtcbiAgICBpZDogJ3BvbnRvb24nLFxuICAgIGluZGV4OiAyLFxuICAgIHNob3J0VGl0bGU6ICczLiBQb250b29uIFNwYW4nLFxuICAgIHRpdGxlOiAnQm9zcGhvcnVzIFBvbnRvb24tQnJpZGdlIFNwYW4nLFxuICAgIGtpY2tlcjogJ0NIQUxMRU5HRSAzIE9GIDMgXHUwMEI3IEZMT0FUSU5HIEJSSURHRScsXG4gICAgZXF1YXRpb25MSFM6ICdMb2FkIC8gUG9udG9vbiA9JyxcbiAgICBzbG90czogW1xuICAgICAgeyBpZDogJ3MxJywgZXhwZWN0ZWRCbG9ja0lkOiAndG90YWxfdycgfSxcbiAgICAgIHsgaWQ6ICdzMicsIGV4cGVjdGVkQmxvY2tJZDogJ29wX2RpdicgfSxcbiAgICAgIHsgaWQ6ICdzMycsIGV4cGVjdGVkQmxvY2tJZDogJ251bV9uJyB9LFxuICAgIF0sXG4gICAgYmxvY2tzOiBbXG4gICAgICB7IGlkOiAndG90YWxfdycsIGxhYmVsOiAnVG90YWwgTG9hZCAoVyknLCB0ZXJtS2V5OiAnYnVveWFuY3knIH0sXG4gICAgICB7IGlkOiAnb3BfZGl2JywgbGFiZWw6ICdcdTAwRjcnIH0sXG4gICAgICB7IGlkOiAnbnVtX24nLCBsYWJlbDogJ1BvbnRvb25zIChOKScsIHRlcm1LZXk6ICdwb250b29ucycgfSxcbiAgICAgIHsgaWQ6ICdvcF9wbHVzJywgbGFiZWw6ICcrJyB9LFxuICAgICAgeyBpZDogJ3Npbl90JywgbGFiZWw6ICdzaW4oXHUwM0I4KScsIHRlcm1LZXk6ICdpbmNsaW5lX2FuZ2xlJyB9LFxuICAgIF0sXG4gICAgc2xpZGVyczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3BvbnRvb25zJyxcbiAgICAgICAgbGFiZWw6ICdQb250b29uIEJhcmdlcyAoTiknLFxuICAgICAgICB0ZXJtS2V5OiAncG9udG9vbnMnLFxuICAgICAgICB1bml0OiAnIGJvYXRzJyxcbiAgICAgICAgbWluOiA0LFxuICAgICAgICBtYXg6IDEyLFxuICAgICAgICBzdGVwOiAxLFxuICAgICAgICBkZWZhdWx0VmFsdWU6IDUsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2h1bGxXaWR0aCcsXG4gICAgICAgIGxhYmVsOiAnUG9udG9vbiBIdWxsIFdpZHRoJyxcbiAgICAgICAgdGVybUtleTogJ2J1b3lhbmN5JyxcbiAgICAgICAgdW5pdDogJyBtJyxcbiAgICAgICAgbWluOiAyLjAsXG4gICAgICAgIG1heDogNC41LFxuICAgICAgICBzdGVwOiAwLjI1LFxuICAgICAgICBkZWZhdWx0VmFsdWU6IDIuMjUsXG4gICAgICAgIGZvcm1hdDogKHZhbCkgPT4gdmFsLnRvRml4ZWQoMiksXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlY2tUaGljaycsXG4gICAgICAgIGxhYmVsOiAnT2FrIERlY2sgVGhpY2tuZXNzJyxcbiAgICAgICAgdGVybUtleTogJ2RlY2tfdGhpY2tuZXNzJyxcbiAgICAgICAgdW5pdDogJyBjbScsXG4gICAgICAgIG1pbjogMTAsXG4gICAgICAgIG1heDogMzAsXG4gICAgICAgIHN0ZXA6IDIsXG4gICAgICAgIGRlZmF1bHRWYWx1ZTogMTQsXG4gICAgICB9LFxuICAgIF0sXG4gICAgaW50cm9TbGlkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgcm9sZTogJ01hc3RlciBFbmdpbmVlciBPcmhhbiBcdTAwQjcgQ2hhbGxlbmdlIDMnLFxuICAgICAgICB0aXRsZTogJ1RoZSBGbG9hdGluZyBQb250b29uIEJyaWRnZScsXG4gICAgICAgIGJvZHk6ICdUbyByb2xsIGhlYXZ5IGJyb256ZSBzaWVnZSBjYW5ub25zIGFjcm9zcyB0aGUgR29sZGVuIEhvcm4sIHdlIG11c3QgbGFzaCBidW95YW50IHdvb2RlbiBwb250b29uIGJhcmdlcyB0b2dldGhlciBiZW5lYXRoIGFuIG9hayByb2Fkd2F5LiBFYWNoIGJhcmdlIG11c3QgZGlzcGxhY2UgZW5vdWdoIHdhdGVyIHRvIHN0YXkgaGlnaCBhYm92ZSB0aGUgd2F2ZXMhJyxcbiAgICAgICAgdGlwOiAnRm9ybXVsYSBjbHVlOiBMb2FkIHBlciBQb250b29uID0gVG90YWwgTG9hZCAoVykgXHUwMEY3IFBvbnRvb25zIChOKS4gQWRkIGVub3VnaCBwb250b29ucyB0byBzaG9ydGVuIHRoZSBnYXBzIGJldHdlZW4gZGVja3MsIGFuZCB3aWRlbiB0aGUgaHVsbHMgZm9yIHN0cm9uZyBBcmNoaW1lZGVzIGJ1b3lhbmN5IScsXG4gICAgICB9LFxuICAgIF0sXG4gICAgc3VjY2Vzc1N1bW1hcnk6XG4gICAgICAnTWFzdGVycGllY2Ugb2YgbWFyaXRpbWUgZW5naW5lZXJpbmchIEJhbGFuY2VkIGJ1b3lhbmN5IGFuZCBzdHVyZHkgdGltYmVyIHNwYW5zIGNhcnJpZWQgdGhlIGZ1bGwgc2llZ2UgY29udm95IGFjcm9zcyB0aGUgR29sZGVuIEhvcm4gd2l0aG91dCBhIGRyb3Agb2YgZmxvb2RpbmcuJyxcbiAgICBldmFsdWF0ZTogKHYpID0+IHtcbiAgICAgIGNvbnN0IG4gPSB2LnBvbnRvb25zID8/IDU7XG4gICAgICBjb25zdCBodWxsVyA9IHYuaHVsbFdpZHRoID8/IDIuMjU7XG4gICAgICBjb25zdCBkZWNrQ20gPSB2LmRlY2tUaGljayA/PyAxNDtcblxuICAgICAgY29uc3QgY29udm95TG9hZCA9IDQyMDsgLy8ga04gY2Fubm9uICsgc29sZGllcnNcbiAgICAgIGNvbnN0IGRlY2tEZWFkV2VpZ2h0ID0gZGVja0NtICogNi41OyAvLyBrTlxuICAgICAgY29uc3QgdG90YWxMb2FkID0gY29udm95TG9hZCArIGRlY2tEZWFkV2VpZ2h0O1xuICAgICAgY29uc3QgbG9hZFBlclBvbnRvb24gPSB0b3RhbExvYWQgLyBuO1xuXG4gICAgICAvLyBCdW95YW5jeSBjYXBhY2l0eSBzY2FsZXMgd2l0aCBodWxsIHdpZHRoXG4gICAgICBjb25zdCBidW95YW5jeUNhcCA9IGh1bGxXICogMzQ7IC8vIGtOIHNhZmUgZGlzcGxhY2VtZW50IHBlciBiYXJnZVxuICAgICAgY29uc3QgYnVveVN0cmFpbiA9IGxvYWRQZXJQb250b29uIC8gYnVveWFuY3lDYXA7XG5cbiAgICAgIC8vIFNwYW4gZ2FwIGJlbmRpbmcgc3RyYWluIGRlY3JlYXNlcyB3aXRoIG1vcmUgcG9udG9vbnMgYW5kIHRoaWNrZXIgZGVja1xuICAgICAgY29uc3Qgc3BhbkdhcE0gPSA2MCAvIG47XG4gICAgICBjb25zdCBiZWFtU3RyZW5ndGggPSBkZWNrQ20gKiAxLjE1O1xuICAgICAgY29uc3Qgc3BhblN0cmFpbiA9IChzcGFuR2FwTSAqIDEuODUpIC8gYmVhbVN0cmVuZ3RoO1xuXG4gICAgICBjb25zdCBzdHJhaW5SYXRpbyA9IE1hdGgubWF4KGJ1b3lTdHJhaW4sIHNwYW5TdHJhaW4pO1xuICAgICAgY29uc3QgaXNTYWZlID0gYnVveVN0cmFpbiA8PSAwLjg2ICYmIHNwYW5TdHJhaW4gPD0gMC44ODtcblxuICAgICAgbGV0IGZhaWx1cmVSZWFzb246IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgICAgaWYgKGJ1b3lTdHJhaW4gPiAwLjg2KSB7XG4gICAgICAgIGZhaWx1cmVSZWFzb24gPVxuICAgICAgICAgICdQb250b29ucyBhcmUgc2lua2luZyB0b28gZGVlcCEgQWRkIG1vcmUgUG9udG9vbiBCYXJnZXMgKE4pIG9yIHdpZGVuIHRoZSBIdWxsIFdpZHRoIGZvciBncmVhdGVyIEJ1b3lhbmN5Lic7XG4gICAgICB9IGVsc2UgaWYgKHNwYW5TdHJhaW4gPiAwLjg4KSB7XG4gICAgICAgIGZhaWx1cmVSZWFzb24gPVxuICAgICAgICAgICdSb2Fkd2F5IHBsYW5rcyBhcmUgZmxleGluZyB0b28gZmFyIGJldHdlZW4gYmFyZ2VzISBBZGQgbW9yZSBQb250b29ucyAoTikgb3IgdGhpY2tlbiB0aGUgT2FrIERlY2suJztcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3RyYWluUmF0aW8sXG4gICAgICAgIGlzU2FmZSxcbiAgICAgICAgZmFpbHVyZVJlYXNvbixcbiAgICAgICAgbWV0cmljczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnTE9BRCAvIFBPTlRPT04nLFxuICAgICAgICAgICAgdmFsdWU6IGAke01hdGgucm91bmQobG9hZFBlclBvbnRvb24pfSBrTmAsXG4gICAgICAgICAgICBzdGF0dXM6IGJ1b3lTdHJhaW4gPiAwLjkgPyAnZGFuZ2VyJyA6IGJ1b3lTdHJhaW4gPiAwLjc4ID8gJ3dhcm4nIDogJ3NhZmUnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdCVU9ZQU5DWSBMSU1JVCcsXG4gICAgICAgICAgICB2YWx1ZTogYCR7TWF0aC5yb3VuZChidW95YW5jeUNhcCl9IGtOYCxcbiAgICAgICAgICAgIHN0YXR1czogJ3NhZmUnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdTUEFOIEdBUCcsXG4gICAgICAgICAgICB2YWx1ZTogYCR7c3BhbkdhcE0udG9GaXhlZCgxKX0gbWAsXG4gICAgICAgICAgICBzdGF0dXM6IHNwYW5TdHJhaW4gPiAwLjg4ID8gJ2RhbmdlcicgOiBzcGFuU3RyYWluID4gMC43NSA/ICd3YXJuJyA6ICdzYWZlJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnREVDSyBGTEVYJyxcbiAgICAgICAgICAgIHZhbHVlOiBgJHtNYXRoLnJvdW5kKHNwYW5TdHJhaW4gKiAxMDApfSVgLFxuICAgICAgICAgICAgc3RhdHVzOiBzcGFuU3RyYWluID4gMC44OCA/ICdkYW5nZXInIDogc3BhblN0cmFpbiA+IDAuNzUgPyAnd2FybicgOiAnc2FmZScsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgICAgdmlzdWFsczoge1xuICAgICAgICAgIG4sXG4gICAgICAgICAgaHVsbFcsXG4gICAgICAgICAgZGVja0NtLFxuICAgICAgICAgIGJ1b3lTdHJhaW4sXG4gICAgICAgICAgc3BhblN0cmFpbixcbiAgICAgICAgICBsb2FkUGVyUG9udG9vbixcbiAgICAgICAgICBidW95YW5jeUNhcCxcbiAgICAgICAgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTY2VuYXJpb0J5SWQoaWQ6IFNjZW5hcmlvSWQpOiBTY2VuYXJpb0RlZiB7XG4gIHJldHVybiBTQ0VOQVJJT1MuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpID8/IFNDRU5BUklPU1swXTtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeE5hbWUgPSAnY2xpY2snIHwgJ3NuYXAnIHwgJ3RpY2snIHwgJ3N0cmFpbicgfCAnZmFpbCcgfCAnc3RhbXAnIHwgJ3J1bic7XG5cbmNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2dvbGRlbl9ob3JuX3NpZWdld29ya3NfbXV0ZScsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21faGFyYm9yLm1wMycsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIHNuYXA6ICdhc3NldHMvYXVkaW8vc2Z4X3NuYXAud2F2JyxcbiAgICAgIHRpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3RpY2sud2F2JyxcbiAgICAgIHN0cmFpbjogJ2Fzc2V0cy9hdWRpby9zZnhfc3RyYWluLndhdicsXG4gICAgICBmYWlsOiAnYXNzZXRzL2F1ZGlvL3NmeF9mYWlsLndhdicsXG4gICAgICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgICAgIHJ1bjogJ2Fzc2V0cy9hdWRpby9zZnhfcnVuLndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheShuYW1lOiBTZnhOYW1lLCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KG5hbWUsIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNyxcbiAgICAgIHJhdGU6IG9wdHM/LnJhdGUgPz8gMSxcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDQsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGdhbWVBdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiIsICJpbXBvcnQgdHlwZSB7IE1lbnRvclNsaWRlLCBTY2VuYXJpb0RlZiwgU2NlbmFyaW9JZCwgU2ltdWxhdGlvbkV2YWwgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEdMT1NTQVJZLCBTQ0VOQVJJT1MsIFRVVE9SSUFMX1NMSURFUywgZ2V0U2NlbmFyaW9CeUlkIH0gZnJvbSAnLi9zY2VuYXJpb3MnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlDYWxsYmFja3Mge1xuICBvblN0YXJ0R2FtZTogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RTY2VuYXJpbzogKGlkOiBTY2VuYXJpb0lkKSA9PiB2b2lkO1xuICBvblNsaWRlckNoYW5nZTogKHZhbHVlczogUmVjb3JkPHN0cmluZywgbnVtYmVyPikgPT4gdm9pZDtcbiAgb25Gb3JtdWxhQ2hhbmdlOiAoaXNDb21wbGV0ZTogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25SdW5UZXN0OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBjYjogVUlDYWxsYmFja3M7XG4gIHByaXZhdGUgY3VycmVudFNjZW5hcmlvOiBTY2VuYXJpb0RlZiA9IFNDRU5BUklPU1swXTtcbiAgcHJpdmF0ZSBjb21wbGV0ZWRTZXQ6IFNldDxTY2VuYXJpb0lkPiA9IG5ldyBTZXQoKTtcbiAgcHJpdmF0ZSBzZWVuSW50cm9TZXQ6IFNldDxTY2VuYXJpb0lkPiA9IG5ldyBTZXQoKTtcblxuICAvLyBQZXItc2NlbmFyaW8gc3RhdGVcbiAgcHJpdmF0ZSBzbG90QXNzaWdubWVudHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bGw+ID0ge307XG4gIHByaXZhdGUgc2xpZGVyVmFsdWVzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gIHByaXZhdGUgZm9ybXVsYUNvbXBsZXRlID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdEV2YWw6IFNpbXVsYXRpb25FdmFsIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZHJhZ2dlZEJsb2NrSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIC8vIE1lbnRvciBtb2RhbCBxdWV1ZVxuICBwcml2YXRlIG1lbnRvclNsaWRlczogTWVudG9yU2xpZGVbXSA9IFtdO1xuICBwcml2YXRlIG1lbnRvckluZGV4ID0gMDtcblxuICAvLyBET00gcmVmc1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIHdvcmtzcGFjZUxheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dvcmtzcGFjZS1sYXllcicpITtcbiAgcHJpdmF0ZSBzY2VuYXJpb1RhYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NlbmFyaW8tdGFicycpITtcbiAgcHJpdmF0ZSBodWRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2NvcmUnKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcbiAgcHJpdmF0ZSBjaGVja2xpc3RJdGVtcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGVja2xpc3QtaXRlbXMnKSE7XG4gIHByaXZhdGUgY2hlY2tsaXN0UHJvZ3Jlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hlY2tsaXN0LXByb2dyZXNzJykhO1xuXG4gIHByaXZhdGUgd29ya2JlbmNoUGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya2JlbmNoLXBhbmVsJykhO1xuICBwcml2YXRlIG1vYmlsZVRvZ2dsZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2JpbGUtdG9nZ2xlLWJ0bicpITtcbiAgcHJpdmF0ZSB3YktpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3Yi1raWNrZXInKSE7XG4gIHByaXZhdGUgd2JUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3Yi10aXRsZScpITtcbiAgcHJpdmF0ZSBmb3JtdWxhRXF1YXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZm9ybXVsYS1lcXVhdGlvbicpITtcbiAgcHJpdmF0ZSBibG9ja1RyYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmxvY2stdHJheScpITtcbiAgcHJpdmF0ZSBmb3JtdWxhU3RhdHVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Zvcm11bGEtc3RhdHVzJykhO1xuICBwcml2YXRlIHNsaWRlckxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLWxpc3QnKSE7XG4gIHByaXZhdGUgc3RyYWluUGN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0cmFpbi1wY3QnKSE7XG4gIHByaXZhdGUgc3RyYWluRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdHJhaW4tZmlsbCcpITtcbiAgcHJpdmF0ZSB0ZWxlbWV0cnlNZXRyaWNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVtZXRyeS1tZXRyaWNzJykhO1xuICBwcml2YXRlIGJ0blJ1blRlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJ1bi10ZXN0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBtZW50b3JNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW50b3ItbW9kYWwnKSE7XG4gIHByaXZhdGUgbWVudG9yUm9sZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW50b3Itcm9sZScpITtcbiAgcHJpdmF0ZSBtZW50b3JUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW50b3ItdGl0bGUnKSE7XG4gIHByaXZhdGUgbWVudG9yQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW50b3ItYm9keScpITtcbiAgcHJpdmF0ZSBtZW50b3JUaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWVudG9yLXRpcCcpITtcbiAgcHJpdmF0ZSBtZW50b3JTdGVwRG90cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW50b3Itc3RlcC1kb3RzJykhO1xuICBwcml2YXRlIGJ0bk1lbnRvck5leHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1lbnRvci1uZXh0JykhO1xuXG4gIHByaXZhdGUgdG9vbHRpcE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2x0aXAtbW9kYWwnKSE7XG4gIHByaXZhdGUgdG9vbHRpcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2x0aXAtdGl0bGUnKSE7XG4gIHByaXZhdGUgdG9vbHRpcERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbHRpcC1kZXNjJykhO1xuICBwcml2YXRlIHRvb2x0aXBBbmFsb2d5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2x0aXAtYW5hbG9neScpITtcblxuICBwcml2YXRlIHJlc3VsdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtYmFubmVyJykhO1xuICBwcml2YXRlIHJlc3VsdFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC10aXRsZScpITtcbiAgcHJpdmF0ZSByZXN1bHREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1kZXNjJykhO1xuICBwcml2YXRlIGJ0blJlc3VsdEFjdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdWx0LWFjdGlvbicpITtcblxuICBjb25zdHJ1Y3RvcihjYWxsYmFja3M6IFVJQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYiA9IGNhbGxiYWNrcztcbiAgICB0aGlzLmJpbmRTdGF0aWNFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFN0YXRpY0V2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5jYi5vblN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXNldCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5sb2FkU2NlbmFyaW8odGhpcy5jdXJyZW50U2NlbmFyaW8uaWQsIGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUnVuVGVzdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5oaWRlUmVzdWx0QmFubmVyKCk7XG4gICAgICB0aGlzLmNiLm9uUnVuVGVzdCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tZW50b3InKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2hvd01lbnRvclNsaWRlcyh0aGlzLmN1cnJlbnRTY2VuYXJpby5pbnRyb1NsaWRlcyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAvLyBTaG93IGEga2V5IHRlcm0gZm9yIHRoZSBjdXJyZW50IHNjZW5hcmlvXG4gICAgICBjb25zdCBmaXJzdFRlcm0gPSB0aGlzLmN1cnJlbnRTY2VuYXJpby5zbGlkZXJzWzBdPy50ZXJtS2V5ID8/ICd0ZW5zaW9uJztcbiAgICAgIHRoaXMuc2hvd1Rvb2x0aXAoZmlyc3RUZXJtKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTRlggT24nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2JpbGVUb2dnbGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIGNvbnN0IGNvbGxhcHNlZCA9IHRoaXMud29ya2JlbmNoUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnY29sbGFwc2VkJyk7XG4gICAgICB0aGlzLm1vYmlsZVRvZ2dsZUJ0bi50ZXh0Q29udGVudCA9IGNvbGxhcHNlZCA/ICdPcGVuIFBhbmVsJyA6ICdIaWRlIFBhbmVsJztcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbWVudG9yLXNraXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNZW50b3JNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NZW50b3JOZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICBpZiAodGhpcy5tZW50b3JJbmRleCA8IHRoaXMubWVudG9yU2xpZGVzLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy5tZW50b3JJbmRleCsrO1xuICAgICAgICB0aGlzLnJlbmRlck1lbnRvclNsaWRlKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmNsb3NlTWVudG9yTW9kYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdG9vbHRpcC1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy50b29sdGlwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRvb2x0aXBNb2RhbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMudG9vbHRpcE1vZGFsKSB7XG4gICAgICAgIHRoaXMudG9vbHRpcE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN1bHRBY3Rpb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGlkZVJlc3VsdEJhbm5lcigpO1xuICAgICAgaWYgKHRoaXMuYnRuUmVzdWx0QWN0aW9uLmRhdGFzZXQuYWN0aW9uID09PSAnbmV4dCcpIHtcbiAgICAgICAgY29uc3QgbmV4dElkeCA9ICh0aGlzLmN1cnJlbnRTY2VuYXJpby5pbmRleCArIDEpICUgU0NFTkFSSU9TLmxlbmd0aDtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdFNjZW5hcmlvKFNDRU5BUklPU1tuZXh0SWR4XS5pZCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0Q29tcGxldGVkU2NlbmFyaW9zKGlkczogU2NlbmFyaW9JZFtdKTogdm9pZCB7XG4gICAgdGhpcy5jb21wbGV0ZWRTZXQgPSBuZXcgU2V0KGlkcyk7XG4gICAgdGhpcy5yZW5kZXJTY2VuYXJpb1RhYnMoKTtcbiAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gYFNUQU1QUzogJHt0aGlzLmNvbXBsZXRlZFNldC5zaXplfSAvICR7U0NFTkFSSU9TLmxlbmd0aH1gO1xuICB9XG5cbiAgcHVibGljIHNob3dHYW1lcGxheShzaG93VHV0b3JpYWw6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnRvcEh1ZC5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgIHRoaXMud29ya3NwYWNlTGF5ZXIuc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBnYW1lQXVkaW8uaXNNdXRlZCgpID8gJ011dGVkJyA6ICdTRlggT24nO1xuICAgIHRoaXMucmVuZGVyU2NlbmFyaW9UYWJzKCk7XG4gICAgaWYgKHNob3dUdXRvcmlhbCkge1xuICAgICAgdGhpcy5zaG93TWVudG9yU2xpZGVzKFsuLi5UVVRPUklBTF9TTElERVMsIC4uLnRoaXMuY3VycmVudFNjZW5hcmlvLmludHJvU2xpZGVzXSk7XG4gICAgICB0aGlzLnNlZW5JbnRyb1NldC5hZGQodGhpcy5jdXJyZW50U2NlbmFyaW8uaWQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBsb2FkU2NlbmFyaW8oaWQ6IFNjZW5hcmlvSWQsIHNob3dJbnRyb0lmTmV3ID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFNjZW5hcmlvID0gZ2V0U2NlbmFyaW9CeUlkKGlkKTtcbiAgICB0aGlzLnNsb3RBc3NpZ25tZW50cyA9IHt9O1xuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLmN1cnJlbnRTY2VuYXJpby5zbG90cykge1xuICAgICAgdGhpcy5zbG90QXNzaWdubWVudHNbcy5pZF0gPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLnNsaWRlclZhbHVlcyA9IHt9O1xuICAgIGZvciAoY29uc3Qgc2wgb2YgdGhpcy5jdXJyZW50U2NlbmFyaW8uc2xpZGVycykge1xuICAgICAgdGhpcy5zbGlkZXJWYWx1ZXNbc2wuaWRdID0gc2wuZGVmYXVsdFZhbHVlO1xuICAgIH1cbiAgICB0aGlzLmZvcm11bGFDb21wbGV0ZSA9IGZhbHNlO1xuICAgIHRoaXMuaGlkZVJlc3VsdEJhbm5lcigpO1xuXG4gICAgdGhpcy53YktpY2tlci50ZXh0Q29udGVudCA9IHRoaXMuY3VycmVudFNjZW5hcmlvLmtpY2tlcjtcbiAgICB0aGlzLndiVGl0bGUudGV4dENvbnRlbnQgPSB0aGlzLmN1cnJlbnRTY2VuYXJpby50aXRsZTtcblxuICAgIHRoaXMucmVuZGVyU2NlbmFyaW9UYWJzKCk7XG4gICAgdGhpcy5yZW5kZXJGb3JtdWxhQnVpbGRlcigpO1xuICAgIHRoaXMucmVuZGVyU2xpZGVycygpO1xuICAgIHRoaXMuZXZhbHVhdGVBbmRSZWZyZXNoKCk7XG4gICAgdGhpcy5jYi5vbkZvcm11bGFDaGFuZ2UoZmFsc2UpO1xuICAgIHRoaXMuY2Iub25TbGlkZXJDaGFuZ2UoeyAuLi50aGlzLnNsaWRlclZhbHVlcyB9KTtcblxuICAgIGlmIChzaG93SW50cm9JZk5ldyAmJiAhdGhpcy5zZWVuSW50cm9TZXQuaGFzKGlkKSkge1xuICAgICAgdGhpcy5zZWVuSW50cm9TZXQuYWRkKGlkKTtcbiAgICAgIHRoaXMuc2hvd01lbnRvclNsaWRlcyh0aGlzLmN1cnJlbnRTY2VuYXJpby5pbnRyb1NsaWRlcyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFNsaWRlclZhbHVlcygpOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+IHtcbiAgICByZXR1cm4geyAuLi50aGlzLnNsaWRlclZhbHVlcyB9O1xuICB9XG5cbiAgcHVibGljIGlzRm9ybXVsYUNvbXBsZXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmZvcm11bGFDb21wbGV0ZTtcbiAgfVxuXG4gIHB1YmxpYyBpc0Rlc2lnblNhZmUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIEJvb2xlYW4odGhpcy5sYXN0RXZhbD8uaXNTYWZlKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VGVzdFJlc3VsdChwYXNzZWQ6IGJvb2xlYW4sIHJlYXNvbjogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMucmVzdWx0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicsICdmYWlsJyk7XG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgdGhpcy5jb21wbGV0ZWRTZXQuYWRkKHRoaXMuY3VycmVudFNjZW5hcmlvLmlkKTtcbiAgICAgIHRoaXMucmVuZGVyU2NlbmFyaW9UYWJzKCk7XG4gICAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gYFNUQU1QUzogJHt0aGlzLmNvbXBsZXRlZFNldC5zaXplfSAvICR7U0NFTkFSSU9TLmxlbmd0aH1gO1xuICAgICAgdGhpcy5yZW5kZXJDaGVja2xpc3QoKTtcblxuICAgICAgY29uc3QgYWxsRG9uZSA9IHRoaXMuY29tcGxldGVkU2V0LnNpemUgPj0gU0NFTkFSSU9TLmxlbmd0aDtcbiAgICAgIHRoaXMucmVzdWx0VGl0bGUudGV4dENvbnRlbnQgPSBhbGxEb25lXG4gICAgICAgID8gJ01hc3RlciBTaWVnZSBFbmdpbmVlciEgQWxsIDMgU2NoZW1hdGljcyBBcHByb3ZlZCEnXG4gICAgICAgIDogJ1NjaGVtYXRpYyBBcHByb3ZlZCEnO1xuICAgICAgdGhpcy5yZXN1bHREZXNjLnRleHRDb250ZW50ID0gdGhpcy5jdXJyZW50U2NlbmFyaW8uc3VjY2Vzc1N1bW1hcnk7XG4gICAgICB0aGlzLmJ0blJlc3VsdEFjdGlvbi50ZXh0Q29udGVudCA9IGFsbERvbmUgPyAnRXhwbG9yZSBBZ2FpbicgOiAnTmV4dCBDaGFsbGVuZ2UgXHUyMTkyJztcbiAgICAgIHRoaXMuYnRuUmVzdWx0QWN0aW9uLmRhdGFzZXQuYWN0aW9uID0gYWxsRG9uZSA/ICdjbG9zZScgOiAnbmV4dCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmVzdWx0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2ZhaWwnKTtcbiAgICAgIHRoaXMucmVzdWx0VGl0bGUudGV4dENvbnRlbnQgPSAnU3RydWN0dXJhbCBXYXJuaW5nIFx1MjAxNCBBZGp1c3QgJiBSZXRyeSc7XG4gICAgICB0aGlzLnJlc3VsdERlc2MudGV4dENvbnRlbnQgPSByZWFzb24gPz8gJ1lvdXIgZGVzaWduIHN0cmFpbmVkIGJleW9uZCBzYWZlIGxpbWl0cy4gVHVuZSB0aGUgc2xpZGVycyBhbmQgdHJ5IGFnYWluISc7XG4gICAgICB0aGlzLmJ0blJlc3VsdEFjdGlvbi50ZXh0Q29udGVudCA9ICdBZGp1c3QgRGVzaWduJztcbiAgICAgIHRoaXMuYnRuUmVzdWx0QWN0aW9uLmRhdGFzZXQuYWN0aW9uID0gJ2Nsb3NlJztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaGlkZVJlc3VsdEJhbm5lcigpOiB2b2lkIHtcbiAgICB0aGlzLnJlc3VsdEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU2NlbmFyaW9UYWJzKCk6IHZvaWQge1xuICAgIHRoaXMuc2NlbmFyaW9UYWJzLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3Qgc2Mgb2YgU0NFTkFSSU9TKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3NjZW5hcmlvLXRhYic7XG4gICAgICBpZiAoc2MuaWQgPT09IHRoaXMuY3VycmVudFNjZW5hcmlvLmlkKSBidG4uY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICBjb25zdCBkb25lID0gdGhpcy5jb21wbGV0ZWRTZXQuaGFzKHNjLmlkKTtcbiAgICAgIGlmIChkb25lKSBidG4uY2xhc3NMaXN0LmFkZCgnY29tcGxldGVkJyk7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYDxzcGFuPiR7c2Muc2hvcnRUaXRsZX08L3NwYW4+JHtkb25lID8gJzxzcGFuIGNsYXNzPVwidGFiLWJhZGdlXCI+XHUyNzEzPC9zcGFuPicgOiAnJ31gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBnYW1lQXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdFNjZW5hcmlvKHNjLmlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zY2VuYXJpb1RhYnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckZvcm11bGFCdWlsZGVyKCk6IHZvaWQge1xuICAgIHRoaXMuZm9ybXVsYUVxdWF0aW9uLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IGxocyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICBsaHMudGV4dENvbnRlbnQgPSB0aGlzLmN1cnJlbnRTY2VuYXJpby5lcXVhdGlvbkxIUztcbiAgICB0aGlzLmZvcm11bGFFcXVhdGlvbi5hcHBlbmRDaGlsZChsaHMpO1xuXG4gICAgZm9yIChjb25zdCBzbG90IG9mIHRoaXMuY3VycmVudFNjZW5hcmlvLnNsb3RzKSB7XG4gICAgICBpZiAoc2xvdC5wcmVmaXgpIHtcbiAgICAgICAgY29uc3QgcHJlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBwcmUudGV4dENvbnRlbnQgPSBzbG90LnByZWZpeDtcbiAgICAgICAgdGhpcy5mb3JtdWxhRXF1YXRpb24uYXBwZW5kQ2hpbGQocHJlKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYXNzaWduZWRJZCA9IHRoaXMuc2xvdEFzc2lnbm1lbnRzW3Nsb3QuaWRdO1xuICAgICAgY29uc3QgYXNzaWduZWRCbG9jayA9IHRoaXMuY3VycmVudFNjZW5hcmlvLmJsb2Nrcy5maW5kKChiKSA9PiBiLmlkID09PSBhc3NpZ25lZElkKTtcblxuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGVsLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGVsLmNsYXNzTmFtZSA9ICdmb3JtdWxhLXNsb3QnO1xuICAgICAgZWwuZGF0YXNldC5zbG90SWQgPSBzbG90LmlkO1xuICAgICAgZWwudGV4dENvbnRlbnQgPSBhc3NpZ25lZEJsb2NrID8gYXNzaWduZWRCbG9jay5sYWJlbCA6ICdEcm9wID8nO1xuXG4gICAgICBpZiAoYXNzaWduZWRCbG9jaykge1xuICAgICAgICBlbC5jbGFzc0xpc3QuYWRkKCdmaWxsZWQnKTtcbiAgICAgICAgaWYgKGFzc2lnbmVkQmxvY2suaWQgPT09IHNsb3QuZXhwZWN0ZWRCbG9ja0lkKSB7XG4gICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZCgnY29ycmVjdCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoJ3dyb25nJyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gQ2xpY2sgZmlsbGVkIHNsb3QgdG8gcmVtb3ZlIGJsb2NrXG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2xvdEFzc2lnbm1lbnRzW3Nsb3QuaWRdKSB7XG4gICAgICAgICAgdGhpcy5zbG90QXNzaWdubWVudHNbc2xvdC5pZF0gPSBudWxsO1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuYWZ0ZXJGb3JtdWxhVXBkYXRlKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICAvLyBEcmFnLWFuZC1kcm9wIGxpc3RlbmVyc1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ292ZXInLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoJ2RyYWctb3ZlcicpO1xuICAgICAgfSk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdkcmFnbGVhdmUnLCAoKSA9PiBlbC5jbGFzc0xpc3QucmVtb3ZlKCdkcmFnLW92ZXInKSk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdkcm9wJywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdkcmFnLW92ZXInKTtcbiAgICAgICAgY29uc3QgYmxvY2tJZCA9IGUuZGF0YVRyYW5zZmVyPy5nZXREYXRhKCd0ZXh0L3BsYWluJykgfHwgdGhpcy5kcmFnZ2VkQmxvY2tJZDtcbiAgICAgICAgaWYgKGJsb2NrSWQpIHtcbiAgICAgICAgICB0aGlzLmFzc2lnbkJsb2NrVG9TbG90KHNsb3QuaWQsIGJsb2NrSWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5mb3JtdWxhRXF1YXRpb24uYXBwZW5kQ2hpbGQoZWwpO1xuXG4gICAgICBpZiAoc2xvdC5zdWZmaXgpIHtcbiAgICAgICAgY29uc3Qgc3VmID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBzdWYudGV4dENvbnRlbnQgPSBzbG90LnN1ZmZpeDtcbiAgICAgICAgdGhpcy5mb3JtdWxhRXF1YXRpb24uYXBwZW5kQ2hpbGQoc3VmKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZW5kZXIgZHJhZ2dhYmxlICsgdGFwcGFibGUgbWF0aCBibG9ja3MgdHJheVxuICAgIHRoaXMuYmxvY2tUcmF5LmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IHVzZWRTZXQgPSBuZXcgU2V0KE9iamVjdC52YWx1ZXModGhpcy5zbG90QXNzaWdubWVudHMpLmZpbHRlcihCb29sZWFuKSk7XG4gICAgZm9yIChjb25zdCBibG9jayBvZiB0aGlzLmN1cnJlbnRTY2VuYXJpby5ibG9ja3MpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnbWF0aC1ibG9jayc7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBibG9jay5sYWJlbDtcbiAgICAgIGJ0bi5kcmFnZ2FibGUgPSB0cnVlO1xuICAgICAgY29uc3QgaXNVc2VkID0gdXNlZFNldC5oYXMoYmxvY2suaWQpO1xuICAgICAgaWYgKGlzVXNlZCkgYnRuLmNsYXNzTGlzdC5hZGQoJ3VzZWQnKTtcblxuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdzdGFydCcsIChlKSA9PiB7XG4gICAgICAgIHRoaXMuZHJhZ2dlZEJsb2NrSWQgPSBibG9jay5pZDtcbiAgICAgICAgZS5kYXRhVHJhbnNmZXI/LnNldERhdGEoJ3RleHQvcGxhaW4nLCBibG9jay5pZCk7XG4gICAgICB9KTtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdkcmFnZW5kJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmRyYWdnZWRCbG9ja0lkID0gbnVsbDtcbiAgICAgIH0pO1xuXG4gICAgICAvLyBUYXAgLyBDbGljayBwbGFjZXMgYmxvY2sgaW50byB0aGUgZmlyc3QgZW1wdHkgb3IgaW5jb3JyZWN0IHNsb3QgKGdyZWF0IGZvciBtb2JpbGUgKyBkZXNrdG9wISlcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgdGFyZ2V0U2xvdCA9XG4gICAgICAgICAgdGhpcy5jdXJyZW50U2NlbmFyaW8uc2xvdHMuZmluZCgocykgPT4gIXRoaXMuc2xvdEFzc2lnbm1lbnRzW3MuaWRdKSA/P1xuICAgICAgICAgIHRoaXMuY3VycmVudFNjZW5hcmlvLnNsb3RzLmZpbmQoKHMpID0+IHRoaXMuc2xvdEFzc2lnbm1lbnRzW3MuaWRdICE9PSBzLmV4cGVjdGVkQmxvY2tJZCk7XG4gICAgICAgIGlmICh0YXJnZXRTbG90KSB7XG4gICAgICAgICAgdGhpcy5hc3NpZ25CbG9ja1RvU2xvdCh0YXJnZXRTbG90LmlkLCBibG9jay5pZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmJsb2NrVHJheS5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIC8vIFZhbGlkYXRlIGZvcm11bGFcbiAgICBjb25zdCBhbGxGaWxsZWQgPSB0aGlzLmN1cnJlbnRTY2VuYXJpby5zbG90cy5ldmVyeSgocykgPT4gQm9vbGVhbih0aGlzLnNsb3RBc3NpZ25tZW50c1tzLmlkXSkpO1xuICAgIGNvbnN0IGFsbENvcnJlY3QgPSB0aGlzLmN1cnJlbnRTY2VuYXJpby5zbG90cy5ldmVyeShcbiAgICAgIChzKSA9PiB0aGlzLnNsb3RBc3NpZ25tZW50c1tzLmlkXSA9PT0gcy5leHBlY3RlZEJsb2NrSWQsXG4gICAgKTtcbiAgICB0aGlzLmZvcm11bGFDb21wbGV0ZSA9IGFsbENvcnJlY3Q7XG5cbiAgICBpZiAoYWxsQ29ycmVjdCkge1xuICAgICAgdGhpcy5mb3JtdWxhU3RhdHVzLmNsYXNzTmFtZSA9ICdmb3JtdWxhLXN0YXR1cyBvayc7XG4gICAgICB0aGlzLmZvcm11bGFTdGF0dXMudGV4dENvbnRlbnQgPSAnXHUyNzEzIEZvcm11bGEgVmVyaWZpZWQhIE5vdyB0dW5lIHRoZSBzbGlkZXJzIGJlbG93Lic7XG4gICAgfSBlbHNlIGlmIChhbGxGaWxsZWQpIHtcbiAgICAgIHRoaXMuZm9ybXVsYVN0YXR1cy5jbGFzc05hbWUgPSAnZm9ybXVsYS1zdGF0dXMgaGludCc7XG4gICAgICB0aGlzLmZvcm11bGFTdGF0dXMudGV4dENvbnRlbnQgPSAnQ2hlY2sgcmVkIHNsb3RzIFx1MjAxNCB0YXAgYSByZWQgc2xvdCB0byBzd2FwIGJsb2Nrcywgb3IgYXNrIE1lbnRvciEnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZvcm11bGFTdGF0dXMuY2xhc3NOYW1lID0gJ2Zvcm11bGEtc3RhdHVzJztcbiAgICAgIHRoaXMuZm9ybXVsYVN0YXR1cy50ZXh0Q29udGVudCA9ICcnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXNzaWduQmxvY2tUb1Nsb3Qoc2xvdElkOiBzdHJpbmcsIGJsb2NrSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIC8vIENsZWFyIGJsb2NrIGlmIGFscmVhZHkgdXNlZCBpbiBhbm90aGVyIHNsb3RcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyh0aGlzLnNsb3RBc3NpZ25tZW50cykpIHtcbiAgICAgIGlmICh0aGlzLnNsb3RBc3NpZ25tZW50c1trZXldID09PSBibG9ja0lkKSB7XG4gICAgICAgIHRoaXMuc2xvdEFzc2lnbm1lbnRzW2tleV0gPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNsb3RBc3NpZ25tZW50c1tzbG90SWRdID0gYmxvY2tJZDtcbiAgICBnYW1lQXVkaW8ucGxheSgnc25hcCcpO1xuICAgIHRoaXMuYWZ0ZXJGb3JtdWxhVXBkYXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGFmdGVyRm9ybXVsYVVwZGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlckZvcm11bGFCdWlsZGVyKCk7XG4gICAgdGhpcy5yZW5kZXJDaGVja2xpc3QoKTtcbiAgICB0aGlzLmNiLm9uRm9ybXVsYUNoYW5nZSh0aGlzLmZvcm11bGFDb21wbGV0ZSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNsaWRlcnMoKTogdm9pZCB7XG4gICAgdGhpcy5zbGlkZXJMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3Qgc2wgb2YgdGhpcy5jdXJyZW50U2NlbmFyaW8uc2xpZGVycykge1xuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gJ3NsaWRlci1yb3cnO1xuXG4gICAgICBjb25zdCB0b3AgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHRvcC5jbGFzc05hbWUgPSAnc2xpZGVyLXRvcCc7XG5cbiAgICAgIGNvbnN0IHRlcm1CdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICB0ZXJtQnRuLmNsYXNzTmFtZSA9ICd0ZXJtLWxpbmsnO1xuICAgICAgdGVybUJ0bi5pbm5lckhUTUwgPSBgJHtzbC5sYWJlbH0gPHNwYW4gY2xhc3M9XCJ0ZXJtLXFcIj4/PC9zcGFuPmA7XG4gICAgICB0ZXJtQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBnYW1lQXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zaG93VG9vbHRpcChzbC50ZXJtS2V5KTtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCB2YWxCYWRnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIHZhbEJhZGdlLmNsYXNzTmFtZSA9ICdzbGlkZXItdmFsJztcbiAgICAgIGNvbnN0IGN1clZhbCA9IHRoaXMuc2xpZGVyVmFsdWVzW3NsLmlkXTtcbiAgICAgIHZhbEJhZGdlLnRleHRDb250ZW50ID0gYCR7c2wuZm9ybWF0ID8gc2wuZm9ybWF0KGN1clZhbCkgOiBjdXJWYWx9JHtzbC51bml0fWA7XG5cbiAgICAgIHRvcC5hcHBlbmRDaGlsZCh0ZXJtQnRuKTtcbiAgICAgIHRvcC5hcHBlbmRDaGlsZCh2YWxCYWRnZSk7XG5cbiAgICAgIGNvbnN0IGlucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICAgIGlucHV0LnR5cGUgPSAncmFuZ2UnO1xuICAgICAgaW5wdXQuY2xhc3NOYW1lID0gJ3NsaWRlci1pbnB1dCc7XG4gICAgICBpbnB1dC5taW4gPSBTdHJpbmcoc2wubWluKTtcbiAgICAgIGlucHV0Lm1heCA9IFN0cmluZyhzbC5tYXgpO1xuICAgICAgaW5wdXQuc3RlcCA9IFN0cmluZyhzbC5zdGVwKTtcbiAgICAgIGlucHV0LnZhbHVlID0gU3RyaW5nKGN1clZhbCk7XG5cbiAgICAgIGlucHV0LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgICBjb25zdCBudW0gPSBwYXJzZUZsb2F0KGlucHV0LnZhbHVlKTtcbiAgICAgICAgdGhpcy5zbGlkZXJWYWx1ZXNbc2wuaWRdID0gbnVtO1xuICAgICAgICB2YWxCYWRnZS50ZXh0Q29udGVudCA9IGAke3NsLmZvcm1hdCA/IHNsLmZvcm1hdChudW0pIDogbnVtfSR7c2wudW5pdH1gO1xuICAgICAgICBnYW1lQXVkaW8ucGxheSgndGljaycsIHsgdm9sdW1lOiAwLjMyIH0pO1xuICAgICAgICB0aGlzLmV2YWx1YXRlQW5kUmVmcmVzaCgpO1xuICAgICAgICB0aGlzLmNiLm9uU2xpZGVyQ2hhbmdlKHsgLi4udGhpcy5zbGlkZXJWYWx1ZXMgfSk7XG4gICAgICB9KTtcblxuICAgICAgcm93LmFwcGVuZENoaWxkKHRvcCk7XG4gICAgICByb3cuYXBwZW5kQ2hpbGQoaW5wdXQpO1xuICAgICAgdGhpcy5zbGlkZXJMaXN0LmFwcGVuZENoaWxkKHJvdyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBldmFsdWF0ZUFuZFJlZnJlc2goKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0RXZhbCA9IHRoaXMuY3VycmVudFNjZW5hcmlvLmV2YWx1YXRlKHRoaXMuc2xpZGVyVmFsdWVzKTtcbiAgICBjb25zdCBwY3QgPSBNYXRoLnJvdW5kKHRoaXMubGFzdEV2YWwuc3RyYWluUmF0aW8gKiAxMDApO1xuICAgIHRoaXMuc3RyYWluUGN0LnRleHRDb250ZW50ID0gYCR7cGN0fSVgO1xuICAgIHRoaXMuc3RyYWluRmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgTWF0aC5tYXgoNCwgcGN0KSl9JWA7XG5cbiAgICBpZiAodGhpcy5sYXN0RXZhbC5zdHJhaW5SYXRpbyA8PSAwLjc1KSB7XG4gICAgICB0aGlzLnN0cmFpbkZpbGwuc3R5bGUuYmFja2dyb3VuZCA9ICcjMjJjNThiJztcbiAgICB9IGVsc2UgaWYgKHRoaXMubGFzdEV2YWwuc3RyYWluUmF0aW8gPD0gMC44OCkge1xuICAgICAgdGhpcy5zdHJhaW5GaWxsLnN0eWxlLmJhY2tncm91bmQgPSAnI2Y1OWUwYic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RyYWluRmlsbC5zdHlsZS5iYWNrZ3JvdW5kID0gJyNlZjQ0NDQnO1xuICAgIH1cblxuICAgIHRoaXMudGVsZW1ldHJ5TWV0cmljcy5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5sYXN0RXZhbC5tZXRyaWNzKSB7XG4gICAgICBjb25zdCBjZWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjZWxsLmNsYXNzTmFtZSA9ICdtZXRyaWMtY2VsbCc7XG4gICAgICBjb25zdCBjb2xvciA9XG4gICAgICAgIG0uc3RhdHVzID09PSAnZGFuZ2VyJyA/ICcjZmY5Mzg4JyA6IG0uc3RhdHVzID09PSAnd2FybicgPyAnI2ZmZDA3NScgOiAnIzhlZjBjOCc7XG4gICAgICBjZWxsLmlubmVySFRNTCA9IGA8c3Bhbj4ke20ubGFiZWx9PC9zcGFuPjxzdHJvbmcgc3R5bGU9XCJjb2xvcjoke2NvbG9yfVwiPiR7bS52YWx1ZX08L3N0cm9uZz5gO1xuICAgICAgdGhpcy50ZWxlbWV0cnlNZXRyaWNzLmFwcGVuZENoaWxkKGNlbGwpO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVyQ2hlY2tsaXN0KCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNoZWNrbGlzdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwMURvbmUgPSB0aGlzLmZvcm11bGFDb21wbGV0ZTtcbiAgICBjb25zdCBzdGVwMkRvbmUgPSBCb29sZWFuKHRoaXMubGFzdEV2YWw/LmlzU2FmZSk7XG4gICAgY29uc3Qgc3RlcDNEb25lID0gdGhpcy5jb21wbGV0ZWRTZXQuaGFzKHRoaXMuY3VycmVudFNjZW5hcmlvLmlkKTtcbiAgICBjb25zdCBkb25lQ291bnQgPSAoc3RlcDFEb25lID8gMSA6IDApICsgKHN0ZXAyRG9uZSA/IDEgOiAwKSArIChzdGVwM0RvbmUgPyAxIDogMCk7XG5cbiAgICB0aGlzLmNoZWNrbGlzdFByb2dyZXNzLnRleHRDb250ZW50ID0gYCR7ZG9uZUNvdW50fS8zYDtcbiAgICBjb25zdCBpdGVtcyA9IFtcbiAgICAgIHsgbGFiZWw6ICdBc3NlbWJsZSBwaHlzaWNzIGZvcm11bGEgYmxvY2tzJywgZG9uZTogc3RlcDFEb25lIH0sXG4gICAgICB7IGxhYmVsOiAnQmFsYW5jZSBzbGlkZXJzIGludG8gc2FmZSBzdHJhaW4gem9uZScsIGRvbmU6IHN0ZXAyRG9uZSB9LFxuICAgICAgeyBsYWJlbDogJ1Bhc3MgTG9hZCBUZXN0ICYgZWFybiBCbHVlIFN0YW1wJywgZG9uZTogc3RlcDNEb25lIH0sXG4gICAgXTtcblxuICAgIHRoaXMuY2hlY2tsaXN0SXRlbXMuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBpdCBvZiBpdGVtcykge1xuICAgICAgY29uc3QgbGkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdsaScpO1xuICAgICAgbGkuY2xhc3NOYW1lID0gYGNoZWNrbGlzdC1pdGVtJHtpdC5kb25lID8gJyBkb25lJyA6ICcnfWA7XG4gICAgICBsaS5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJjaGVjay1ib3hcIj4ke2l0LmRvbmUgPyAnXHUyNzEzJyA6ICcnfTwvc3Bhbj48c3Bhbj4ke2l0LmxhYmVsfTwvc3Bhbj5gO1xuICAgICAgdGhpcy5jaGVja2xpc3RJdGVtcy5hcHBlbmRDaGlsZChsaSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaG93TWVudG9yU2xpZGVzKHNsaWRlczogTWVudG9yU2xpZGVbXSk6IHZvaWQge1xuICAgIGlmICghc2xpZGVzLmxlbmd0aCkgcmV0dXJuO1xuICAgIHRoaXMubWVudG9yU2xpZGVzID0gc2xpZGVzO1xuICAgIHRoaXMubWVudG9ySW5kZXggPSAwO1xuICAgIHRoaXMucmVuZGVyTWVudG9yU2xpZGUoKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpIS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIHRoaXMubWVudG9yTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlTWVudG9yTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5tZW50b3JNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpIS5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNZW50b3JTbGlkZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzbGlkZSA9IHRoaXMubWVudG9yU2xpZGVzW3RoaXMubWVudG9ySW5kZXhdO1xuICAgIHRoaXMubWVudG9yUm9sZS50ZXh0Q29udGVudCA9IHNsaWRlLnJvbGU7XG4gICAgdGhpcy5tZW50b3JUaXRsZS50ZXh0Q29udGVudCA9IHNsaWRlLnRpdGxlO1xuICAgIHRoaXMubWVudG9yQm9keS50ZXh0Q29udGVudCA9IHNsaWRlLmJvZHk7XG4gICAgdGhpcy5tZW50b3JUaXAudGV4dENvbnRlbnQgPSBzbGlkZS50aXA7XG4gICAgdGhpcy5tZW50b3JTdGVwRG90cy50ZXh0Q29udGVudCA9XG4gICAgICB0aGlzLm1lbnRvclNsaWRlcy5sZW5ndGggPiAxXG4gICAgICAgID8gYFN0ZXAgJHt0aGlzLm1lbnRvckluZGV4ICsgMX0gb2YgJHt0aGlzLm1lbnRvclNsaWRlcy5sZW5ndGh9YFxuICAgICAgICA6ICdFbmdpbmVlcmluZyBCcmllZic7XG4gICAgdGhpcy5idG5NZW50b3JOZXh0LnRleHRDb250ZW50ID1cbiAgICAgIHRoaXMubWVudG9ySW5kZXggPCB0aGlzLm1lbnRvclNsaWRlcy5sZW5ndGggLSAxID8gJ05leHQgXHUyMTkyJyA6IFwiTGV0J3MgQnVpbGQhXCI7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb29sdGlwKHRlcm1LZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVudHJ5ID0gR0xPU1NBUllbdGVybUtleV0gPz8gR0xPU1NBUlkudGVuc2lvbjtcbiAgICB0aGlzLnRvb2x0aXBUaXRsZS50ZXh0Q29udGVudCA9IGVudHJ5LnRpdGxlO1xuICAgIHRoaXMudG9vbHRpcERlc2MudGV4dENvbnRlbnQgPSBlbnRyeS5kZWZpbml0aW9uO1xuICAgIHRoaXMudG9vbHRpcEFuYWxvZ3kudGV4dENvbnRlbnQgPSBlbnRyeS5hbmFsb2d5O1xuICAgIHRoaXMudG9vbHRpcE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFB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a0IsRUFBRTtBQUFBLFFBQzVCO0FBQ0EscUJBQWEsU0FBUyxNQUFNLG1CQUFtQjtBQUMvQyxxQkFBYSxjQUFjLE1BQU0sY0FBYztBQUFBLE1BQ2pEO0FBQUEsTUFDQSxPQUFPLE1BQU07QUFDWCxhQUFLLE1BQU0sTUFBTSxhQUFhO0FBQUEsTUFDaEM7QUFBQSxNQUNBLFFBQVEsTUFBTTtBQUNaLGFBQUssTUFBTSxPQUFPLGFBQWE7QUFBQSxNQUNqQztBQUFBLE1BQ0EsZ0JBQWdCLENBQUMsT0FBbUI7QUFDbEMscUJBQWEsYUFBYTtBQUMxQixXQUFHLGFBQWEsSUFBSSxLQUFLO0FBQ3pCLGNBQU0saUJBQWlCLElBQUksR0FBRyxnQkFBZ0IsQ0FBQztBQUFBLE1BQ2pEO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYixxQkFBYSxjQUFjO0FBQzNCLGNBQU0sY0FBYyxHQUFHLGtCQUFrQixDQUFDO0FBQUEsTUFDNUM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
