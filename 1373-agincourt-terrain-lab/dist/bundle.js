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

  // ../tmp/pf-build-phaser-shim-sGi8ht/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-sGi8ht/phaser-global-shim.cjs"(exports, module) {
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
  var LabAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    rainCooldown = 0;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.58,
        muteStorageKey: "agincourt_terrain_lab_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_agincourt.mp3",
        rain: "assets/audio/rain_loop.wav",
        mud_step: "assets/audio/mud_step.wav",
        armor_clank: "assets/audio/armor_clank.wav",
        ui_click: "assets/audio/ui_click.wav",
        concept_chime: "assets/audio/concept_chime.wav",
        rest_breath: "assets/audio/rest_breath.wav",
        trial_complete: "assets/audio/trial_complete.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
      }
    }
    updateRainAmbience(dtSec, rainfallMmHr) {
      if (!this.bgmStarted || this.audio.isMuted()) return;
      this.rainCooldown -= dtSec;
      if (rainfallMmHr >= 2 && this.rainCooldown <= 0) {
        const intensity = Math.min(1, rainfallMmHr / 28);
        this.audio.playSfx("rain", {
          volume: 0.08 + intensity * 0.28,
          rate: 0.94 + intensity * 0.14,
          minGapMs: 2200
        });
        this.rainCooldown = 2.65;
      }
    }
    playClick() {
      this.audio.unlock();
      this.audio.playSfx("ui_click", { volume: 0.45, jitter: 0.06 });
    }
    playMudStep(moisturePct) {
      const wet = Math.max(0.2, Math.min(1, moisturePct / 95));
      this.audio.playSfx("mud_step", {
        volume: 0.24 + wet * 0.34,
        rate: 0.85 + (1 - wet) * 0.22,
        jitter: 0.1,
        minGapMs: 260
      });
    }
    playArmorClank(heavy) {
      this.audio.playSfx("armor_clank", {
        volume: heavy ? 0.38 : 0.22,
        rate: heavy ? 0.88 : 1.08,
        jitter: 0.08,
        minGapMs: 420
      });
    }
    playConceptChime() {
      this.audio.playSfx("concept_chime", { volume: 0.55 });
    }
    playRestCue() {
      this.audio.playSfx("rest_breath", { volume: 0.45 });
    }
    playTrialComplete() {
      this.audio.playSfx("trial_complete", { volume: 0.6 });
    }
    toggleMute() {
      this.audio.unlock();
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/eduContent.ts
  var ARMOR_SPECS = {
    light: {
      id: "light",
      label: "Light Archer",
      weightKg: 8,
      baseSpeedMs: 1.95,
      sinkFactor: 0.65,
      fatigueRate: 0.55,
      spriteKey: "unit_light",
      spriteScale: 0.165
    },
    medium: {
      id: "medium",
      label: "Mail Soldier",
      weightKg: 18,
      baseSpeedMs: 1.62,
      sinkFactor: 1,
      fatigueRate: 0.95,
      spriteKey: "unit_medium",
      spriteScale: 0.172
    },
    heavy: {
      id: "heavy",
      label: "Heavy Plate",
      weightKg: 32,
      baseSpeedMs: 1.38,
      sinkFactor: 1.52,
      fatigueRate: 1.48,
      spriteKey: "unit_heavy",
      spriteScale: 0.195
    }
  };
  var PACE_SPECS = {
    cautious: { id: "cautious", label: "Cautious", speedMult: 0.78, fatigueMult: 0.62 },
    steady: { id: "steady", label: "Steady", speedMult: 1, fatigueMult: 1 },
    forced: { id: "forced", label: "Forced", speedMult: 1.24, fatigueMult: 1.68 }
  };
  var SCENARIO_PRESETS = {
    dry: {
      armorClass: "light",
      armorWeightKg: 8,
      rainfallMmHr: 0,
      dynamicRainCycle: false,
      corridorWidthM: 130,
      marchPace: "steady"
    },
    agincourt: {
      armorClass: "heavy",
      armorWeightKg: 32,
      rainfallMmHr: 12,
      dynamicRainCycle: true,
      corridorWidthM: 75,
      marchPace: "steady"
    },
    storm: {
      armorClass: "heavy",
      armorWeightKg: 32,
      rainfallMmHr: 24,
      dynamicRainCycle: true,
      corridorWidthM: 45,
      marchPace: "forced"
    }
  };
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Historical Terrain Physicist!",
      body: "In October 1415, heavy autumn rain soaked a freshly plowed clay field between two converging forests. Your job is to measure how mud, armor weight, and corridor width affect a 300-meter march.",
      callout: "Goal: Adjust variables on the left, run trials, and compare transit times and fatigue!"
    },
    {
      title: "Watch the Soil Color & Gauges",
      body: "Dry ochre clay is firm and fast to cross. As rainfall rises, soil moisture increases and the ground shifts to dark slate-gray mud with higher viscosity (stickiness).",
      callout: "Try sliding Rainfall Intensity or toggling Dynamic Rain Cycle to see the field darken."
    },
    {
      title: "Armor Weight, Furrows & Bottlenecks",
      body: "Dark horizontal bands are deep plowing furrows where water pools. Narrowing the forest Bottleneck squeezes soldiers together, while Heavy Plate armor (32 kg) sinks deeper and tires faster.",
      callout: "When fatigue hits 92%, exhausted units must stop to rest\u2014or click Rest early to pace them."
    },
    {
      title: "Run Your First Experiment!",
      body: 'Press "Run Test" to march the squad north from 0 m to 300 m. New science pop-ups will explain each physics concept as it happens in real time.',
      callout: "Tip: Compare Light Archer (8 kg) vs. Heavy Plate (32 kg) in 1415 Mud!"
    }
  ];
  var CONCEPTS = {
    viscosity: {
      id: "viscosity",
      tag: "SOIL MECHANICS",
      title: "Clay Soil Viscosity & Drag",
      plain: "Viscosity measures how thick and sticky a wet mixture is. When water fills tiny gaps in plowed clay, it turns from firm ochre earth into heavy slate-gray mud that clings to boots and creates strong drag (pulling resistance).",
      history: "Overnight autumn rain on October 24\u201325, 1415 soaked freshly harrowed clay fields in northern France, turning the valley floor into ankle-deep clinging mud.",
      modern: "Geotechnical engineers test soil moisture and plastic limits before building roads, bridges, or flood levees so heavy vehicles and foundations do not sink."
    },
    furrows: {
      id: "furrows",
      tag: "TERRAIN HAZARD",
      title: "Deep Plowing Furrows",
      plain: "Plowing furrows are parallel trenches carved into farmland for planting crops. Rainwater collects inside these troughs, making them wetter and deeper than the ridges\u2014creating suction traps for heavy loads.",
      history: "Farmers had just plowed the Agincourt field for winter wheat. Every step across a waterlogged furrow forced armored soldiers to pull their boots upward against mud suction.",
      modern: "Hydrologists and farmers use contour plowing and drainage channels to control where rainwater pools, preventing soil erosion and muddy runoff."
    },
    bottleneck: {
      id: "bottleneck",
      tag: "FLUID & CROWD DYNAMICS",
      title: "Corridor Bottleneck",
      plain: "A bottleneck happens when a wide path narrows into a tight space. Just like water squeezing through the neck of a bottle, people moving into a narrower corridor bump shoulders and slow down.",
      history: "Dense woods on both flanks funneled advancing formations into a narrower gap toward the northern ridge, leaving little room to spread out or sidestep deep mud.",
      modern: "Civil engineers and urban planners model bottleneck flow to design safer highway merges, stadium exits, and subway stations."
    },
    fatigue: {
      id: "fatigue",
      tag: "BIOMECHANICS",
      title: "Fatigue & Strategic Rest",
      plain: "Fatigue is the buildup of muscle tiredness when your body uses energy faster than it can recover. Carrying heavy weight through sticky mud multiplies the work of every step, forcing rest stops.",
      history: "Carrying 25\u201335 kg of steel plate through viscous clay exhausted troops before they even crossed the 300-meter field, making steady pacing critical.",
      modern: "Sports scientists, firefighters, and Mars rover planners calculate energy budgets and rest intervals to keep humans and machines operating safely on rough terrain."
    },
    rain_cycle: {
      id: "rain_cycle",
      tag: "WEATHER SYSTEMS",
      title: "Dynamic Rainfall Accumulation",
      plain: "Even after a heavy rain shower eases, clay soil drains very slowly. Each new rain squall adds more water on top of what is already trapped underground, steadily thickening the mud.",
      history: "Intermittent autumn rainstorms kept saturating the clay valley throughout the morning of 1415, worsening conditions for every later wave.",
      modern: "Meteorologists pair radar rainfall gauges with soil-moisture sensors to forecast flash floods and landslides days before slopes fail."
    },
    armor_load: {
      id: "armor_load",
      tag: "GROUND PRESSURE",
      title: "Armor Weight & Ground Pressure",
      plain: "Ground pressure equals weight divided by footprint area. A soldier in 32 kg of plate armor pushes much harder on each boot print than a lightly dressed scout, sinking deeper into soft clay.",
      history: "Lightly equipped archers could step across slick clay quickly, while heavily armored men-at-arms sank deep into the plowed soil with every stride.",
      modern: "Snowshoes, wide tractor tires, and tracked excavators all spread weight over a larger area to lower ground pressure and avoid getting stuck."
    }
  };

  // src/physics.ts
  var FIELD_LENGTH_M = 300;
  var SIM_TIME_SCALE = 6;
  var FURROW_BANDS = [
    { yCenterM: 58, depthM: 15, extraMoisture: 14, dragBonus: 0.42 },
    { yCenterM: 108, depthM: 16, extraMoisture: 16, dragBonus: 0.5 },
    { yCenterM: 158, depthM: 18, extraMoisture: 18, dragBonus: 0.58 },
    { yCenterM: 208, depthM: 16, extraMoisture: 16, dragBonus: 0.52 },
    { yCenterM: 254, depthM: 15, extraMoisture: 15, dragBonus: 0.46 }
  ];
  var TerrainPhysicsSim = class {
    config;
    units = [];
    running = false;
    completed = false;
    forcedRestActive = false;
    elapsedSec = 0;
    weatherClockSec = 0;
    soilMoisturePct = 42;
    currentRainfallMmHr = 12;
    moistureSamplesSum = 0;
    moistureSamplesCount = 0;
    peakFatiguePct = 0;
    seenConcepts = /* @__PURE__ */ new Set();
    stepSoundCooldown = 0;
    clankSoundCooldown = 0;
    constructor(initialConfig) {
      this.config = { ...initialConfig };
      this.reset(true);
    }
    getSouthWidthM() {
      return Math.min(185, Math.max(this.config.corridorWidthM * 1.48, this.config.corridorWidthM + 48));
    }
    getCorridorWidthAtY(yM) {
      const t = Math.max(0, Math.min(1, yM / 265));
      const ease = t * t * (3 - 2 * t);
      const southW = this.getSouthWidthM();
      const northW = this.config.corridorWidthM;
      return southW + (northW - southW) * ease;
    }
    getCorridorHalfWidthAtY(yM) {
      return this.getCorridorWidthAtY(yM) * 0.5;
    }
    getFurrowAtY(yM) {
      for (const band of FURROW_BANDS) {
        if (Math.abs(yM - band.yCenterM) <= band.depthM * 0.5) {
          return band;
        }
      }
      return null;
    }
    reset(keepConcepts = true) {
      if (!keepConcepts) {
        this.seenConcepts.clear();
      }
      this.running = false;
      this.completed = false;
      this.forcedRestActive = false;
      this.elapsedSec = 0;
      this.weatherClockSec = 0;
      this.currentRainfallMmHr = this.config.rainfallMmHr;
      this.soilMoisturePct = Math.min(82, 16 + this.config.rainfallMmHr * 2.15);
      this.moistureSamplesSum = this.soilMoisturePct;
      this.moistureSamplesCount = 1;
      this.peakFatiguePct = 0;
      this.stepSoundCooldown = 0;
      this.clankSoundCooldown = 0;
      this.units = [];
      const startHalfW = Math.min(this.getCorridorHalfWidthAtY(12) - 8, 36);
      const cols = 4;
      const rows = 2;
      let id = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const frac = cols > 1 ? c / (cols - 1) - 0.5 : 0;
          const xM = frac * startHalfW * 1.6 + (r % 2 === 0 ? -1.8 : 1.8);
          const yM = 12 + r * 11;
          this.units.push({
            id: id++,
            xM,
            yM,
            vx: 0,
            vy: 0,
            speedMs: 0,
            fatigue: 0,
            resting: false,
            restStops: 0,
            inFurrow: false,
            miredIntensity: 0,
            stepAccum: id * 0.37 % 1,
            finished: false,
            finishTimeSec: 0
          });
        }
      }
    }
    updateConfig(partial) {
      const armorChanged = partial.armorClass !== void 0 && partial.armorClass !== this.config.armorClass;
      this.config = { ...this.config, ...partial };
      if (armorChanged) {
        this.config.armorWeightKg = ARMOR_SPECS[this.config.armorClass].weightKg;
      }
      if (!this.running && this.elapsedSec === 0) {
        this.currentRainfallMmHr = this.config.rainfallMmHr;
        this.soilMoisturePct = Math.min(82, 16 + this.config.rainfallMmHr * 2.15);
      }
      for (const u of this.units) {
        const limit = this.getCorridorHalfWidthAtY(u.yM) - 4;
        u.xM = Math.max(-limit, Math.min(limit, u.xM));
      }
    }
    toggleForcedRest() {
      this.forcedRestActive = !this.forcedRestActive;
      if (this.forcedRestActive) {
        for (const u of this.units) {
          if (!u.finished && !u.resting) {
            u.resting = true;
            u.restStops += 1;
          }
        }
      } else {
        for (const u of this.units) {
          if (!u.finished && u.fatigue < 90) {
            u.resting = false;
          }
        }
      }
      return this.forcedRestActive;
    }
    markConceptSeen(id) {
      this.seenConcepts.add(id);
    }
    hasSeenConcept(id) {
      return this.seenConcepts.has(id);
    }
    step(realDtSec) {
      const events = {
        triggeredConcepts: [],
        stepSound: false,
        armorClank: false,
        restTriggered: false,
        trialCompleted: false
      };
      const clampedRealDt = Math.max(0, Math.min(0.1, realDtSec));
      this.weatherClockSec += clampedRealDt;
      if (this.config.dynamicRainCycle && this.running) {
        const wave = Math.sin(this.weatherClockSec * 0.22) * 0.45 + Math.sin(this.weatherClockSec * 0.51 + 1.1) * 0.25 + 0.3;
        const base = Math.max(2, this.config.rainfallMmHr);
        this.currentRainfallMmHr = Math.max(0, Math.min(30, base * (0.65 + wave * 0.85)));
      } else {
        this.currentRainfallMmHr = this.config.rainfallMmHr;
      }
      if (!this.running || this.completed) {
        if (!this.running && this.elapsedSec === 0) {
          const targetMoisture = Math.min(84, 16 + this.currentRainfallMmHr * 2.15);
          this.soilMoisturePct += (targetMoisture - this.soilMoisturePct) * Math.min(1, clampedRealDt * 4.5);
        }
        return events;
      }
      const simDt = clampedRealDt * SIM_TIME_SCALE;
      this.elapsedSec += simDt;
      this.stepSoundCooldown = Math.max(0, this.stepSoundCooldown - clampedRealDt);
      this.clankSoundCooldown = Math.max(0, this.clankSoundCooldown - clampedRealDt);
      const absorbRate = this.currentRainfallMmHr * 0.0115;
      const drainRate = this.currentRainfallMmHr < 1.5 ? 0.018 : 4e-3;
      this.soilMoisturePct = Math.max(
        12,
        Math.min(98, this.soilMoisturePct + (absorbRate - drainRate) * simDt)
      );
      this.moistureSamplesSum += this.soilMoisturePct;
      this.moistureSamplesCount += 1;
      const armor = ARMOR_SPECS[this.config.armorClass];
      const pace = PACE_SPECS[this.config.marchPace];
      let allFinished = true;
      let anyFurrowMud = false;
      let anyMiredHeavy = false;
      let frontY = 0;
      for (const u of this.units) {
        if (u.finished) {
          frontY = Math.max(frontY, u.yM);
          continue;
        }
        allFinished = false;
        const furrow = this.getFurrowAtY(u.yM);
        u.inFurrow = furrow !== null;
        const effectiveMoisture = Math.min(
          100,
          this.soilMoisturePct + (furrow ? furrow.extraMoisture : 0)
        );
        const wetnessNorm = Math.max(0, (effectiveMoisture - 20) / 80);
        const baseDrag = 0.16 + Math.pow(wetnessNorm, 1.75) * 2.15;
        const furrowDrag = furrow ? furrow.dragBonus * wetnessNorm : 0;
        const unitMudDrag = (baseDrag + furrowDrag) * armor.sinkFactor;
        const halfW = this.getCorridorHalfWidthAtY(u.yM);
        const usableHalfW = Math.max(10, halfW - 5);
        const corridorW = halfW * 2;
        const crowdingRatio = Math.max(0, Math.min(1, (105 - corridorW) / 65));
        const bottleneckSlowdown = 1 - crowdingRatio * 0.36;
        if (this.forcedRestActive) {
          u.resting = true;
        } else if (!u.resting && u.fatigue >= 92) {
          u.resting = true;
          u.restStops += 1;
          events.restTriggered = true;
          this.triggerConcept("fatigue", events);
        } else if (u.resting && u.fatigue <= 42) {
          u.resting = false;
        }
        if (u.resting) {
          u.vx = 0;
          u.vy = 0;
          u.speedMs = 0;
          u.miredIntensity = Math.max(0, u.miredIntensity - clampedRealDt * 2);
          const recoverRate = 1.65 - wetnessNorm * 0.45;
          u.fatigue = Math.max(0, u.fatigue - recoverRate * simDt);
          frontY = Math.max(frontY, u.yM);
          continue;
        }
        const fatiguePenalty = 1 - Math.max(0, (u.fatigue - 55) / 45) * 0.35;
        const mudFactor = 1 / (1 + unitMudDrag * 0.85);
        const speedMs = Math.max(
          0.22,
          armor.baseSpeedMs * pace.speedMult * mudFactor * bottleneckSlowdown * fatiguePenalty
        );
        const targetX = Math.max(-usableHalfW, Math.min(usableHalfW, u.xM));
        let steerX = (targetX - u.xM) * 0.35;
        for (const other of this.units) {
          if (other.id === u.id || other.finished) continue;
          const dx = u.xM - other.xM;
          const dy = u.yM - other.yM;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.01 && distSq < 56) {
            const dist = Math.sqrt(distSq);
            steerX += dx / dist * (7.5 - dist) * 0.14;
          }
        }
        u.vx = Math.max(-0.9, Math.min(0.9, steerX));
        u.vy = speedMs;
        u.speedMs = speedMs;
        u.xM = Math.max(-usableHalfW, Math.min(usableHalfW, u.xM + u.vx * simDt));
        u.yM += u.vy * simDt;
        const mired = Math.max(0, Math.min(1, (unitMudDrag - 0.85) / 1.4));
        u.miredIntensity = mired;
        if (u.inFurrow && this.soilMoisturePct >= 38) anyFurrowMud = true;
        if (this.config.armorClass === "heavy" && mired >= 0.45) anyMiredHeavy = true;
        const fatigueGain = (0.16 + unitMudDrag * 0.34 + crowdingRatio * 0.08) * armor.fatigueRate * pace.fatigueMult;
        u.fatigue = Math.min(100, u.fatigue + fatigueGain * simDt);
        this.peakFatiguePct = Math.max(this.peakFatiguePct, u.fatigue);
        u.stepAccum += speedMs * simDt * 0.24;
        if (u.stepAccum >= 1) {
          u.stepAccum -= 1;
          if (this.stepSoundCooldown <= 0 && this.soilMoisturePct >= 32) {
            events.stepSound = true;
            this.stepSoundCooldown = 0.34;
          }
          if (this.clankSoundCooldown <= 0 && this.config.armorClass !== "light") {
            events.armorClank = true;
            this.clankSoundCooldown = this.config.armorClass === "heavy" ? 0.62 : 1.05;
          }
        }
        if (u.yM >= FIELD_LENGTH_M) {
          u.yM = FIELD_LENGTH_M;
          u.finished = true;
          u.finishTimeSec = this.elapsedSec;
          u.vx = 0;
          u.vy = 0;
          u.speedMs = 0;
        }
        frontY = Math.max(frontY, u.yM);
      }
      if (this.soilMoisturePct >= 52 && this.elapsedSec >= 12) {
        this.triggerConcept("viscosity", events);
      }
      if (anyFurrowMud) {
        this.triggerConcept("furrows", events);
      }
      if (frontY >= 120 && this.getCorridorWidthAtY(frontY) <= 98) {
        this.triggerConcept("bottleneck", events);
      }
      if (this.config.dynamicRainCycle && this.currentRainfallMmHr >= 17 && this.elapsedSec >= 42) {
        this.triggerConcept("rain_cycle", events);
      }
      if (anyMiredHeavy && this.elapsedSec >= 24) {
        this.triggerConcept("armor_load", events);
      }
      if (allFinished && !this.completed) {
        this.completed = true;
        this.running = false;
        events.trialCompleted = true;
      }
      return events;
    }
    triggerConcept(id, events) {
      if (!this.seenConcepts.has(id)) {
        this.seenConcepts.add(id);
        events.triggeredConcepts.push(id);
      }
    }
    getTelemetry() {
      const count = Math.max(1, this.units.length);
      let ySum = 0;
      let speedSum = 0;
      let fatigueSum = 0;
      let restingCount = 0;
      let totalRestStops = 0;
      let trappedCount = 0;
      let frontY = 0;
      for (const u of this.units) {
        ySum += u.yM;
        speedSum += u.speedMs;
        fatigueSum += u.fatigue;
        if (u.resting) restingCount++;
        totalRestStops += u.restStops;
        if (u.miredIntensity >= 0.4 && !u.finished) trappedCount++;
        if (u.yM > frontY) frontY = u.yM;
      }
      const armor = ARMOR_SPECS[this.config.armorClass];
      const wetnessNorm = Math.max(0, (this.soilMoisturePct - 20) / 80);
      const mudDragCoeff = (0.16 + Math.pow(wetnessNorm, 1.75) * 2.15) * armor.sinkFactor;
      const soilViscosityPaS = 0.6 + Math.pow(wetnessNorm, 2) * 14.4;
      const corridorWidthAtFrontM = this.getCorridorWidthAtY(frontY);
      const southW = this.getSouthWidthM();
      const bottleneckCompressionPct = Math.round((southW - corridorWidthAtFrontM) / southW * 100);
      let rainPhaseLabel = "Clear Skies";
      if (this.currentRainfallMmHr >= 20) rainPhaseLabel = "Heavy Downpour";
      else if (this.currentRainfallMmHr >= 11) rainPhaseLabel = "Steady Autumn Rain";
      else if (this.currentRainfallMmHr >= 3) rainPhaseLabel = "Light Drizzle";
      else if (this.currentRainfallMmHr > 0.2) rainPhaseLabel = "Passing Mist";
      let soilStateLabel = "Dry Ochre Clay";
      if (this.soilMoisturePct >= 75) soilStateLabel = "Saturated Slate Mire";
      else if (this.soilMoisturePct >= 55) soilStateLabel = "Heavy Sticky Clay";
      else if (this.soilMoisturePct >= 36) soilStateLabel = "Damp Plowed Loam";
      return {
        elapsedSec: this.elapsedSec,
        progressPct: Math.min(100, ySum / count / FIELD_LENGTH_M * 100),
        avgSpeedMs: speedSum / count,
        mudDragCoeff,
        soilMoisturePct: this.soilMoisturePct,
        soilViscosityPaS,
        rainfallMmHr: this.currentRainfallMmHr,
        rainPhaseLabel,
        soilStateLabel,
        avgFatiguePct: fatigueSum / count,
        peakFatiguePct: this.peakFatiguePct,
        restingCount,
        totalRestStops,
        trappedCount,
        corridorWidthAtFrontM,
        bottleneckCompressionPct,
        running: this.running,
        forcedRestActive: this.forcedRestActive,
        completed: this.completed
      };
    }
    getAverageMoisturePct() {
      return this.moistureSamplesSum / Math.max(1, this.moistureSamplesCount);
    }
  };

  // src/scenes/TerrainScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var TerrainScene = class extends import_phaser.default.Scene {
    sim;
    onReadyCb;
    soilTile;
    furrowsGfx;
    rutsGfx;
    gridGfx;
    unitOverlayGfx;
    rainGfx;
    leftTrees = [];
    rightTrees = [];
    unitSprites = [];
    markerLabels = [];
    corridorLabel;
    startLabel;
    finishLabel;
    rainDrops = [];
    splashes = [];
    bootRuts = [];
    rutAccum = 0;
    // Responsive world-to-screen mapping
    fieldCenterX = 640;
    fieldBottomY = 650;
    fieldTopY = 90;
    pxPerMeter = 1.9;
    resizeHandler;
    constructor() {
      super("TerrainScene");
    }
    bindSim(sim, onReady) {
      this.sim = sim;
      this.onReadyCb = onReady;
    }
    preload() {
      this.load.image("soil_tile", "assets/sprites/soil_tile.png");
      this.load.image("forest_canopy", "assets/sprites/forest_canopy.png");
      this.load.image("unit_light", "assets/sprites/unit_light.png");
      this.load.image("unit_medium", "assets/sprites/unit_medium.png");
      this.load.image("unit_heavy", "assets/sprites/unit_heavy.png");
    }
    create() {
      this.leftTrees = [];
      this.rightTrees = [];
      this.unitSprites = [];
      this.markerLabels = [];
      this.rainDrops = [];
      this.splashes = [];
      this.bootRuts = [];
      const { width, height } = this.scale;
      this.soilTile = this.add.tileSprite(width * 0.5, height * 0.5, width, height, "soil_tile");
      this.soilTile.setDepth(0);
      this.furrowsGfx = this.add.graphics().setDepth(2);
      this.rutsGfx = this.add.graphics().setDepth(3);
      this.gridGfx = this.add.graphics().setDepth(4);
      const spec = ARMOR_SPECS[this.sim.config.armorClass];
      for (let i = 0; i < this.sim.units.length; i++) {
        const spr = this.add.image(0, 0, spec.spriteKey).setDepth(7);
        spr.setOrigin(0.5, 0.5);
        this.unitSprites.push(spr);
      }
      this.unitOverlayGfx = this.add.graphics().setDepth(8);
      const treeRows = 11;
      for (let i = 0; i < treeRows * 2; i++) {
        const lt = this.add.image(0, 0, "forest_canopy").setDepth(9);
        const rt = this.add.image(0, 0, "forest_canopy").setDepth(9);
        lt.setAngle(i * 47 % 360);
        rt.setAngle((i * 73 + 90) % 360);
        this.leftTrees.push(lt);
        this.rightTrees.push(rt);
      }
      const labelStyle = {
        fontFamily: "VarelaLab, sans-serif",
        fontSize: "12px",
        color: "#f4efe6",
        backgroundColor: "rgba(20, 27, 37, 0.78)",
        padding: { x: 6, y: 2 }
      };
      for (let m = 50; m <= 250; m += 50) {
        const txt = this.add.text(0, 0, `${m}m`, labelStyle).setOrigin(0.5, 0.5).setDepth(11);
        this.markerLabels.push(txt);
      }
      this.startLabel = this.add.text(0, 0, "SOUTH STAGING \xB7 0 m", {
        ...labelStyle,
        fontSize: "12px",
        color: "#e7c98f"
      }).setOrigin(0.5, 0.5).setDepth(11);
      this.finishLabel = this.add.text(0, 0, "NORTH RIDGE OBJECTIVE \xB7 300 m", {
        ...labelStyle,
        fontSize: "12px",
        color: "#68d391"
      }).setOrigin(0.5, 0.5).setDepth(11);
      this.corridorLabel = this.add.text(0, 0, "Bottleneck: 75 m", {
        fontFamily: "VarelaLab, sans-serif",
        fontSize: "13px",
        color: "#fefcbf",
        backgroundColor: "rgba(20, 27, 37, 0.88)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(12);
      this.rainGfx = this.add.graphics().setDepth(14);
      for (let i = 0; i < 110; i++) {
        this.rainDrops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: 10 + Math.random() * 14,
          speed: 360 + Math.random() * 220
        });
      }
      this.layoutViewport();
      this.resizeHandler = () => this.layoutViewport();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.syncVisuals(0.016);
      this.onReadyCb?.();
    }
    clearRuts() {
      this.bootRuts = [];
      this.rutsGfx?.clear();
    }
    layoutViewport() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.soilTile.setPosition(w * 0.5, h * 0.5);
      this.soilTile.setSize(w, h);
      this.soilTile.setTileScale(0.32, 0.32);
      const isCompact = w <= 760 || h <= 480;
      const leftInset = isCompact ? 12 : w <= 940 ? 264 : 306;
      const rightInset = isCompact ? 138 : w <= 940 ? 156 : 182;
      const topInset = isCompact ? 74 : 92;
      const bottomInset = isCompact ? 62 : 36;
      const availW = Math.max(200, w - leftInset - rightInset);
      const availH = Math.max(200, h - topInset - bottomInset);
      this.fieldCenterX = leftInset + availW * 0.5;
      this.fieldTopY = topInset + 16;
      this.fieldBottomY = h - bottomInset - 16;
      const pxPerMY = (this.fieldBottomY - this.fieldTopY) / FIELD_LENGTH_M;
      const pxPerMX = availW / 210;
      this.pxPerMeter = Math.max(0.72, Math.min(pxPerMY, pxPerMX));
      const renderedH = FIELD_LENGTH_M * this.pxPerMeter;
      const midY = (this.fieldTopY + this.fieldBottomY) * 0.5;
      this.fieldTopY = midY - renderedH * 0.5;
      this.fieldBottomY = midY + renderedH * 0.5;
    }
    worldToScreen(xM, yM) {
      return {
        x: this.fieldCenterX + xM * this.pxPerMeter,
        y: this.fieldBottomY - yM * this.pxPerMeter
      };
    }
    lerpColor(c1, c2, t) {
      const clampT = Math.max(0, Math.min(1, t));
      const r1 = c1 >> 16 & 255;
      const g1 = c1 >> 8 & 255;
      const b1 = c1 & 255;
      const r2 = c2 >> 16 & 255;
      const g2 = c2 >> 8 & 255;
      const b2 = c2 & 255;
      const r = Math.round(r1 + (r2 - r1) * clampT);
      const g = Math.round(g1 + (g2 - g1) * clampT);
      const b = Math.round(b1 + (b2 - b1) * clampT);
      return r << 16 | g << 8 | b;
    }
    syncVisuals(dtSec) {
      if (!this.soilTile || !this.sim) return;
      const tel = this.sim.getTelemetry();
      const moistureT = Math.max(0, Math.min(1, (tel.soilMoisturePct - 15) / 80));
      let soilTint;
      if (moistureT < 0.5) {
        soilTint = this.lerpColor(14201192, 9337180, moistureT * 2);
      } else {
        soilTint = this.lerpColor(9337180, 3885145, (moistureT - 0.5) * 2);
      }
      this.soilTile.setTint(soilTint);
      this.furrowsGfx.clear();
      for (const band of FURROW_BANDS) {
        const topY = band.yCenterM + band.depthM * 0.5;
        const botY = band.yCenterM - band.depthM * 0.5;
        const hwTop = this.sim.getCorridorHalfWidthAtY(topY);
        const hwBot = this.sim.getCorridorHalfWidthAtY(botY);
        const pTL = this.worldToScreen(-hwTop, topY);
        const pTR = this.worldToScreen(hwTop, topY);
        const pBR = this.worldToScreen(hwBot, botY);
        const pBL = this.worldToScreen(-hwBot, botY);
        const furrowColor = this.lerpColor(8150066, 2239544, moistureT);
        this.furrowsGfx.fillStyle(furrowColor, 0.36 + moistureT * 0.34);
        this.furrowsGfx.beginPath();
        this.furrowsGfx.moveTo(pTL.x, pTL.y);
        this.furrowsGfx.lineTo(pTR.x, pTR.y);
        this.furrowsGfx.lineTo(pBR.x, pBR.y);
        this.furrowsGfx.lineTo(pBL.x, pBL.y);
        this.furrowsGfx.closePath();
        this.furrowsGfx.fillPath();
        const lines = 4;
        for (let l = 1; l <= lines; l++) {
          const frac = l / (lines + 1);
          const yM = botY + band.depthM * frac;
          const hw = this.sim.getCorridorHalfWidthAtY(yM) - 2;
          const a = this.worldToScreen(-hw, yM);
          const b = this.worldToScreen(hw, yM);
          this.furrowsGfx.lineStyle(1.5, 1712172, 0.32 + moistureT * 0.25);
          this.furrowsGfx.lineBetween(a.x, a.y, b.x, b.y);
          if (moistureT > 0.38) {
            this.furrowsGfx.lineStyle(1, 9489908, (moistureT - 0.35) * 0.35);
            this.furrowsGfx.lineBetween(a.x + 6, a.y + 1.5, b.x - 6, b.y + 1.5);
          }
        }
      }
      if (this.sim.running && tel.soilMoisturePct >= 28) {
        this.rutAccum += dtSec;
        if (this.rutAccum >= 0.22) {
          this.rutAccum = 0;
          for (const u of this.sim.units) {
            if (!u.finished && !u.resting && u.speedMs > 0.1) {
              this.bootRuts.push({ xM: u.xM, yM: u.yM, depth: 0.35 + moistureT * 0.55 });
            }
          }
          if (this.bootRuts.length > 260) {
            this.bootRuts.splice(0, this.bootRuts.length - 260);
          }
        }
      }
      this.rutsGfx.clear();
      for (const r of this.bootRuts) {
        const p = this.worldToScreen(r.xM, r.yM);
        this.rutsGfx.fillStyle(1778220, r.depth * 0.45);
        this.rutsGfx.fillEllipse(p.x, p.y, 4.5 * this.pxPerMeter * 0.75, 2.5 * this.pxPerMeter * 0.75);
      }
      this.gridGfx.clear();
      for (let xM = -75; xM <= 75; xM += 25) {
        this.gridGfx.lineStyle(1, 16052198, xM === 0 ? 0.18 : 0.09);
        const p1 = this.worldToScreen(xM, 0);
        const p2 = this.worldToScreen(xM, FIELD_LENGTH_M);
        this.gridGfx.lineBetween(p1.x, p1.y, p2.x, p2.y);
      }
      for (let i = 0; i < this.markerLabels.length; i++) {
        const m = (i + 1) * 50;
        const hw = this.sim.getCorridorHalfWidthAtY(m);
        const left = this.worldToScreen(-hw, m);
        const right = this.worldToScreen(hw, m);
        this.gridGfx.lineStyle(1, 16052198, 0.22);
        this.gridGfx.lineBetween(left.x, left.y, right.x, right.y);
        this.markerLabels[i].setPosition(right.x - 24, left.y - 10);
      }
      const sHw = this.sim.getCorridorHalfWidthAtY(0);
      const sL = this.worldToScreen(-sHw, 0);
      const sR = this.worldToScreen(sHw, 0);
      this.gridGfx.lineStyle(2.5, 15190415, 0.85);
      this.gridGfx.lineBetween(sL.x, sL.y, sR.x, sR.y);
      this.startLabel.setPosition(this.fieldCenterX, sL.y + 12);
      const fHw = this.sim.getCorridorHalfWidthAtY(FIELD_LENGTH_M);
      const fL = this.worldToScreen(-fHw, FIELD_LENGTH_M);
      const fR = this.worldToScreen(fHw, FIELD_LENGTH_M);
      this.gridGfx.lineStyle(3, 6869905, 0.9);
      this.gridGfx.lineBetween(fL.x, fL.y, fR.x, fR.y);
      this.finishLabel.setPosition(this.fieldCenterX, fL.y - 12);
      const samples = 24;
      const leftPts = [];
      const rightPts = [];
      for (let s = 0; s <= samples; s++) {
        const yM = s / samples * FIELD_LENGTH_M;
        const hw = this.sim.getCorridorHalfWidthAtY(yM);
        leftPts.push(this.worldToScreen(-hw, yM));
        rightPts.push(this.worldToScreen(hw, yM));
      }
      this.gridGfx.fillStyle(1581853, 0.58);
      this.gridGfx.beginPath();
      this.gridGfx.moveTo(0, this.scale.height);
      this.gridGfx.lineTo(0, 0);
      this.gridGfx.lineTo(leftPts[leftPts.length - 1].x, 0);
      for (let i = leftPts.length - 1; i >= 0; i--) {
        this.gridGfx.lineTo(leftPts[i].x, leftPts[i].y);
      }
      this.gridGfx.lineTo(leftPts[0].x, this.scale.height);
      this.gridGfx.closePath();
      this.gridGfx.fillPath();
      this.gridGfx.beginPath();
      this.gridGfx.moveTo(this.scale.width, this.scale.height);
      this.gridGfx.lineTo(this.scale.width, 0);
      this.gridGfx.lineTo(rightPts[rightPts.length - 1].x, 0);
      for (let i = rightPts.length - 1; i >= 0; i--) {
        this.gridGfx.lineTo(rightPts[i].x, rightPts[i].y);
      }
      this.gridGfx.lineTo(rightPts[0].x, this.scale.height);
      this.gridGfx.closePath();
      this.gridGfx.fillPath();
      this.gridGfx.lineStyle(2.5, 15190415, 0.78);
      for (let i = 0; i < leftPts.length - 1; i++) {
        this.gridGfx.lineBetween(leftPts[i].x, leftPts[i].y, leftPts[i + 1].x, leftPts[i + 1].y);
        this.gridGfx.lineBetween(rightPts[i].x, rightPts[i].y, rightPts[i + 1].x, rightPts[i + 1].y);
      }
      const bwY = 272;
      const bwHalf = this.sim.getCorridorHalfWidthAtY(bwY);
      const bwL = this.worldToScreen(-bwHalf + 2, bwY);
      const bwR = this.worldToScreen(bwHalf - 2, bwY);
      this.gridGfx.lineStyle(2, 16710847, 0.85);
      this.gridGfx.lineBetween(bwL.x, bwL.y, bwR.x, bwR.y);
      this.gridGfx.lineBetween(bwL.x, bwL.y, bwL.x + 8, bwL.y - 5);
      this.gridGfx.lineBetween(bwL.x, bwL.y, bwL.x + 8, bwL.y + 5);
      this.gridGfx.lineBetween(bwR.x, bwR.y, bwR.x - 8, bwR.y - 5);
      this.gridGfx.lineBetween(bwR.x, bwR.y, bwR.x - 8, bwR.y + 5);
      this.corridorLabel.setText(`Bottleneck: ${Math.round(this.sim.config.corridorWidthM)} m`);
      this.corridorLabel.setPosition(this.fieldCenterX, bwL.y - 16);
      const treeRows = 11;
      const treeScale = Math.max(0.14, Math.min(0.28, this.pxPerMeter * 0.135));
      for (let row = 0; row < treeRows; row++) {
        const yM = row / (treeRows - 1) * FIELD_LENGTH_M;
        const hw = this.sim.getCorridorHalfWidthAtY(yM);
        const idxA = row * 2;
        const idxB = row * 2 + 1;
        const jitter = row * 17 % 7 - 3;
        const lFront = this.worldToScreen(-hw - 19 - jitter, yM);
        const lBack = this.worldToScreen(-hw - 46 + jitter, yM + 6);
        const rFront = this.worldToScreen(hw + 19 + jitter, yM);
        const rBack = this.worldToScreen(hw + 46 - jitter, yM + 6);
        this.leftTrees[idxA].setPosition(lFront.x, lFront.y).setScale(treeScale);
        this.leftTrees[idxB].setPosition(lBack.x, lBack.y).setScale(treeScale * 1.15);
        this.rightTrees[idxA].setPosition(rFront.x, rFront.y).setScale(treeScale);
        this.rightTrees[idxB].setPosition(rBack.x, rBack.y).setScale(treeScale * 1.15);
      }
      const armorSpec = ARMOR_SPECS[this.sim.config.armorClass];
      const unitScale = armorSpec.spriteScale * Math.max(0.62, Math.min(1.18, this.pxPerMeter * 0.56));
      this.unitOverlayGfx.clear();
      for (let i = 0; i < this.sim.units.length; i++) {
        const u = this.sim.units[i];
        const spr = this.unitSprites[i];
        if (!spr) continue;
        if (spr.texture.key !== armorSpec.spriteKey) {
          spr.setTexture(armorSpec.spriteKey);
        }
        const p = this.worldToScreen(u.xM, u.yM);
        const sway = !u.resting && !u.finished && this.sim.running ? Math.sin(u.stepAccum * Math.PI * 2) * 3.5 : 0;
        spr.setPosition(p.x, p.y);
        spr.setScale(unitScale);
        spr.setAngle(sway);
        this.unitOverlayGfx.fillStyle(988445, 0.35 + u.miredIntensity * 0.3);
        this.unitOverlayGfx.fillEllipse(p.x, p.y + 8, 22 * (unitScale / 0.17), 11 * (unitScale / 0.17));
        const barW = 24;
        const barH = 4;
        const bx = p.x - barW * 0.5;
        const by = p.y - 20;
        this.unitOverlayGfx.fillStyle(1120032, 0.82);
        this.unitOverlayGfx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
        const fRatio = Math.max(0, Math.min(1, u.fatigue / 100));
        const fColor = u.resting ? 6534125 : fRatio > 0.75 ? 16082277 : fRatio > 0.45 ? 15567158 : 6869905;
        this.unitOverlayGfx.fillStyle(fColor, 1);
        this.unitOverlayGfx.fillRect(bx, by, barW * fRatio, barH);
        if (u.resting) {
          this.unitOverlayGfx.lineStyle(2, 6534125, 0.85);
          this.unitOverlayGfx.strokeCircle(p.x, p.y, 16);
        } else if (u.miredIntensity >= 0.45 && !u.finished) {
          this.unitOverlayGfx.lineStyle(2, 15567158, 0.75);
          this.unitOverlayGfx.strokeCircle(p.x, p.y, 15);
        }
      }
      this.rainGfx.clear();
      const rainNorm = Math.min(1, tel.rainfallMmHr / 28);
      if (rainNorm > 0.03) {
        const activeDrops = Math.floor(14 + rainNorm * (this.rainDrops.length - 14));
        this.rainGfx.lineStyle(1.3, 12510200, 0.18 + rainNorm * 0.42);
        for (let i = 0; i < activeDrops; i++) {
          const d = this.rainDrops[i];
          d.x -= d.speed * 0.22 * dtSec;
          d.y += d.speed * dtSec;
          if (d.y > this.scale.height + 20 || d.x < -20) {
            d.x = Math.random() * (this.scale.width + 80);
            d.y = -16 - Math.random() * 60;
            if (Math.random() < rainNorm * 0.16 && this.splashes.length < 24) {
              this.splashes.push({
                x: Math.random() * this.scale.width,
                y: Math.random() * this.scale.height,
                radius: 2,
                maxRadius: 9 + Math.random() * 8,
                alpha: 0.45
              });
            }
          }
          this.rainGfx.lineBetween(d.x, d.y, d.x - d.len * 0.25, d.y + d.len);
        }
        for (let i = this.splashes.length - 1; i >= 0; i--) {
          const sp = this.splashes[i];
          sp.radius += dtSec * 24;
          sp.alpha -= dtSec * 0.85;
          if (sp.alpha <= 0 || sp.radius >= sp.maxRadius) {
            this.splashes.splice(i, 1);
            continue;
          }
          this.rainGfx.lineStyle(1, 12510200, sp.alpha);
          this.rainGfx.strokeEllipse(sp.x, sp.y, sp.radius * 2, sp.radius * 1.1);
        }
      }
    }
  };

  // src/ui.ts
  var LabUI = class {
    sim;
    audio;
    cb;
    activeModal = "title";
    tutorialStep = -1;
    trials = [];
    conceptQueue = [];
    wasRunningBeforeModal = false;
    // Cached DOM references
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    hudGauges = document.getElementById("hud-gauges");
    labControls = document.getElementById("lab-controls");
    drawerToggle = document.getElementById("btn-drawer-toggle");
    tutorialModal = document.getElementById("tutorial-modal");
    conceptModal = document.getElementById("concept-modal");
    summaryModal = document.getElementById("summary-modal");
    glossaryModal = document.getElementById("glossary-modal");
    btnRun = document.getElementById("btn-run");
    btnRest = document.getElementById("btn-rest");
    btnMute = document.getElementById("btn-mute");
    muteIcon = document.getElementById("mute-icon");
    sliderRain = document.getElementById("slider-rain");
    chkRainCycle = document.getElementById("chk-rain-cycle");
    sliderCorridor = document.getElementById("slider-corridor");
    lblArmorMass = document.getElementById("lbl-armor-mass");
    lblRain = document.getElementById("lbl-rain");
    lblCorridor = document.getElementById("lbl-corridor");
    lblTrialCount = document.getElementById("lbl-trial-count");
    trialLog = document.getElementById("trial-log");
    // Telemetry outputs
    valTime = document.getElementById("val-time");
    valDrag = document.getElementById("val-drag");
    valMoisture = document.getElementById("val-moisture");
    valFatigue = document.getElementById("val-fatigue");
    barFatigue = document.getElementById("bar-fatigue");
    valCorridor = document.getElementById("val-corridor");
    valRainGauge = document.getElementById("val-rain-gauge");
    fillRainGauge = document.getElementById("fill-rain-gauge");
    valRainState = document.getElementById("val-rain-state");
    valViscGauge = document.getElementById("val-visc-gauge");
    fillViscGauge = document.getElementById("fill-visc-gauge");
    valSoilState = document.getElementById("val-soil-state");
    valProgress = document.getElementById("val-progress");
    fillProgress = document.getElementById("fill-progress");
    valSpeed = document.getElementById("val-speed");
    constructor(sim, audio, cb) {
      this.sim = sim;
      this.audio = audio;
      this.cb = cb;
      this.bindEvents();
      this.populateGlossary();
      this.syncControlsFromConfig();
      this.updateMuteButton();
    }
    bindEvents() {
      document.getElementById("btn-start-lab").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.enterLab(true);
        this.cb.onStartLab();
      });
      this.btnRun.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.closeDrawer();
        this.cb.onRunToggle();
      });
      this.btnRest.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playRestCue();
        this.cb.onRestToggle();
      });
      document.getElementById("btn-reset").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.cb.onReset();
      });
      this.drawerToggle.addEventListener("click", () => {
        this.audio.playClick();
        this.labControls.classList.toggle("drawer-open");
      });
      document.getElementById("btn-drawer-close").addEventListener("click", () => {
        this.audio.playClick();
        this.closeDrawer();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.updateMuteButton();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.audio.playClick();
        this.openGlossary();
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.audio.playClick();
        this.closeOverlayModal("glossary");
      });
      document.getElementById("btn-tutorial-replay").addEventListener("click", () => {
        this.audio.playClick();
        this.startTutorial();
      });
      document.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.preset;
          this.audio.playClick();
          this.sim.updateConfig(SCENARIO_PRESETS[key]);
          this.sim.reset(true);
          document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          this.syncControlsFromConfig();
          this.cb.onReset();
        });
      });
      document.querySelectorAll("[data-armor]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const armorClass = btn.dataset.armor;
          this.audio.playClick();
          this.sim.updateConfig({
            armorClass,
            armorWeightKg: ARMOR_SPECS[armorClass].weightKg
          });
          this.syncControlsFromConfig();
          this.cb.onConfigChange();
        });
      });
      document.querySelectorAll("[data-pace]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const marchPace = btn.dataset.pace;
          this.audio.playClick();
          this.sim.updateConfig({ marchPace });
          this.syncControlsFromConfig();
          this.cb.onConfigChange();
        });
      });
      this.sliderRain.addEventListener("input", () => {
        const val = Number(this.sliderRain.value);
        this.sim.updateConfig({ rainfallMmHr: val });
        this.lblRain.textContent = `${val} mm/h`;
        this.cb.onConfigChange();
      });
      this.chkRainCycle.addEventListener("change", () => {
        this.audio.playClick();
        this.sim.updateConfig({ dynamicRainCycle: this.chkRainCycle.checked });
        this.cb.onConfigChange();
      });
      this.sliderCorridor.addEventListener("input", () => {
        const val = Number(this.sliderCorridor.value);
        this.sim.updateConfig({ corridorWidthM: val });
        this.lblCorridor.textContent = `${val} m`;
        this.cb.onConfigChange();
      });
      document.getElementById("btn-tut-skip").addEventListener("click", () => {
        this.audio.playClick();
        this.finishTutorial();
      });
      document.getElementById("btn-tut-prev").addEventListener("click", () => {
        this.audio.playClick();
        if (this.tutorialStep > 0) {
          this.tutorialStep--;
          this.renderTutorialStep();
        }
      });
      document.getElementById("btn-tut-next").addEventListener("click", () => {
        this.audio.playClick();
        if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
          this.tutorialStep++;
          this.renderTutorialStep();
        } else {
          this.finishTutorial();
        }
      });
      const dismissConcept = () => {
        this.audio.playClick();
        this.closeOverlayModal("concept");
      };
      document.getElementById("btn-concept-ok").addEventListener("click", dismissConcept);
      document.getElementById("btn-concept-close-x").addEventListener("click", dismissConcept);
      document.getElementById("btn-summary-close-x").addEventListener("click", () => {
        this.audio.playClick();
        this.closeOverlayModal("summary");
      });
      document.getElementById("btn-summary-again").addEventListener("click", () => {
        this.audio.playClick();
        this.closeOverlayModal("summary");
        this.labControls.classList.add("drawer-open");
      });
      document.getElementById("btn-summary-rerun").addEventListener("click", () => {
        this.audio.playClick();
        this.closeOverlayModal("summary");
        this.cb.onReset();
        this.cb.onRunToggle();
      });
    }
    enterLab(showTutorial) {
      this.titleOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.hudGauges.classList.remove("hidden");
      this.labControls.classList.remove("hidden");
      this.drawerToggle.classList.remove("hidden");
      this.activeModal = null;
      this.cb.onModalStateChange(null);
      if (showTutorial) {
        this.startTutorial();
      }
    }
    startTutorial() {
      this.tutorialStep = 0;
      this.tutorialModal.classList.remove("hidden");
      document.getElementById("ui-root")?.classList.add("wizard-active");
      this.renderTutorialStep();
    }
    renderTutorialStep() {
      const step = TUTORIAL_STEPS[this.tutorialStep];
      document.getElementById("tut-step-badge").textContent = `STEP ${this.tutorialStep + 1} OF ${TUTORIAL_STEPS.length}`;
      document.getElementById("tut-title").textContent = step.title;
      document.getElementById("tut-body").textContent = step.body;
      document.getElementById("tut-callout").textContent = step.callout;
      const prevBtn = document.getElementById("btn-tut-prev");
      const nextBtn = document.getElementById("btn-tut-next");
      prevBtn.style.visibility = this.tutorialStep === 0 ? "hidden" : "visible";
      nextBtn.textContent = this.tutorialStep === TUTORIAL_STEPS.length - 1 ? "Start Testing" : "Next";
    }
    finishTutorial() {
      this.tutorialStep = -1;
      this.tutorialModal.classList.add("hidden");
      document.getElementById("ui-root")?.classList.remove("wizard-active");
    }
    queueConcepts(ids) {
      for (const id of ids) {
        if (!this.conceptQueue.includes(id)) {
          this.conceptQueue.push(id);
        }
      }
      this.flushConceptQueue();
    }
    flushConceptQueue() {
      if (this.activeModal !== null || this.conceptQueue.length === 0) return;
      const nextId = this.conceptQueue.shift();
      const entry = CONCEPTS[nextId];
      if (!entry) return;
      this.wasRunningBeforeModal = this.sim.running;
      this.sim.running = false;
      this.activeModal = "concept";
      this.cb.onModalStateChange("concept");
      this.audio.playConceptChime();
      document.getElementById("concept-tag").textContent = entry.tag;
      document.getElementById("concept-title").textContent = entry.title;
      document.getElementById("concept-plain").textContent = entry.plain;
      document.getElementById("concept-history").textContent = entry.history;
      document.getElementById("concept-modern").textContent = entry.modern;
      this.conceptModal.classList.remove("hidden");
    }
    openGlossary() {
      this.wasRunningBeforeModal = this.sim.running;
      this.sim.running = false;
      this.activeModal = "glossary";
      this.cb.onModalStateChange("glossary");
      this.glossaryModal.classList.remove("hidden");
    }
    showTrialSummary(tel) {
      const armor = ARMOR_SPECS[this.sim.config.armorClass];
      const pace = PACE_SPECS[this.sim.config.marchPace];
      const avgMoisture = Math.round(this.sim.getAverageMoisturePct());
      const rec = {
        id: this.trials.length + 1,
        armorLabel: armor.label,
        armorWeightKg: armor.weightKg,
        avgMoisturePct: avgMoisture,
        corridorWidthM: Math.round(this.sim.config.corridorWidthM),
        paceLabel: pace.label,
        transitTimeSec: tel.elapsedSec,
        peakFatiguePct: Math.round(tel.peakFatiguePct),
        restStops: tel.totalRestStops
      };
      this.trials.unshift(rec);
      this.renderTrialLog();
      this.activeModal = "summary";
      this.cb.onModalStateChange("summary");
      this.audio.playTrialComplete();
      const statsEl = document.getElementById("summary-stats");
      statsEl.innerHTML = `
      <div class="summary-stat"><span>Transit Time (300 m)</span><strong>${this.formatTime(rec.transitTimeSec)}</strong></div>
      <div class="summary-stat"><span>Avg Soil Moisture</span><strong>${rec.avgMoisturePct}%</strong></div>
      <div class="summary-stat"><span>Peak Fatigue</span><strong>${rec.peakFatiguePct}%</strong></div>
      <div class="summary-stat"><span>Rest Stops Needed</span><strong>${rec.restStops}</strong></div>
    `;
      let takeaway = "Great survey! Compare this trial against a lighter armor load or drier clay to see how mud viscosity changes transit time.";
      if (rec.armorWeightKg >= 30 && rec.avgMoisturePct >= 55) {
        takeaway = "Just like in October 1415, heavy plate armor in saturated clay multiplied boot drag and fatigue\u2014forcing rest stops and slowing the march dramatically.";
      } else if (rec.corridorWidthM <= 55) {
        takeaway = "Notice how the tight forest bottleneck squeezed the squad together, reducing average speed even between plowing furrows.";
      } else if (rec.avgMoisturePct <= 30) {
        takeaway = "On firm, dry ochre soil, ground resistance stays low and units cross the 300-meter corridor quickly with minimal exhaustion.";
      }
      document.getElementById("summary-takeaway").textContent = takeaway;
      this.summaryModal.classList.remove("hidden");
    }
    closeOverlayModal(kind) {
      if (kind === "concept") this.conceptModal.classList.add("hidden");
      if (kind === "summary") this.summaryModal.classList.add("hidden");
      if (kind === "glossary") this.glossaryModal.classList.add("hidden");
      this.activeModal = null;
      this.cb.onModalStateChange(null);
      if (kind === "concept" || kind === "glossary") {
        if (this.wasRunningBeforeModal && !this.sim.completed) {
          this.sim.running = true;
        }
        this.wasRunningBeforeModal = false;
      }
      if (kind === "concept" && this.conceptQueue.length > 0) {
        this.flushConceptQueue();
      }
    }
    dismissAllModals() {
      this.finishTutorial();
      this.conceptQueue = [];
      this.conceptModal.classList.add("hidden");
      this.summaryModal.classList.add("hidden");
      this.glossaryModal.classList.add("hidden");
      this.activeModal = null;
      this.cb.onModalStateChange(null);
    }
    closeDrawer() {
      this.labControls.classList.remove("drawer-open");
    }
    populateGlossary() {
      const list = document.getElementById("glossary-list");
      list.innerHTML = Object.values(CONCEPTS).map(
        (c) => `
        <div class="glossary-item">
          <h4>${c.title} <small style="opacity:0.7">(${c.tag})</small></h4>
          <p>${c.plain}</p>
        </div>
      `
      ).join("");
    }
    renderTrialLog() {
      this.lblTrialCount.textContent = `${this.trials.length} saved`;
      if (this.trials.length === 0) {
        this.trialLog.innerHTML = '<div class="trial-empty">Run a test to log transit time &amp; fatigue for comparison.</div>';
        return;
      }
      this.trialLog.innerHTML = this.trials.slice(0, 6).map(
        (t) => `
        <div class="trial-row">
          <span>#${t.id} ${t.armorLabel} \xB7 ${t.avgMoisturePct}% mud \xB7 ${t.corridorWidthM}m</span>
          <strong>${this.formatTime(t.transitTimeSec)}</strong>
        </div>
      `
      ).join("");
    }
    syncControlsFromConfig() {
      const cfg = this.sim.config;
      this.lblArmorMass.textContent = `${cfg.armorWeightKg} kg`;
      this.sliderRain.value = String(Math.round(cfg.rainfallMmHr));
      this.lblRain.textContent = `${Math.round(cfg.rainfallMmHr)} mm/h`;
      this.chkRainCycle.checked = cfg.dynamicRainCycle;
      this.sliderCorridor.value = String(Math.round(cfg.corridorWidthM));
      this.lblCorridor.textContent = `${Math.round(cfg.corridorWidthM)} m`;
      document.querySelectorAll("[data-armor]").forEach((b) => {
        b.classList.toggle("active", b.dataset.armor === cfg.armorClass);
      });
      document.querySelectorAll("[data-pace]").forEach((b) => {
        b.classList.toggle("active", b.dataset.pace === cfg.marchPace);
      });
    }
    updateTelemetry(tel) {
      this.valTime.textContent = this.formatTime(tel.elapsedSec);
      this.valDrag.textContent = `${tel.mudDragCoeff.toFixed(2)}x`;
      this.valMoisture.textContent = `${Math.round(tel.soilMoisturePct)}%`;
      this.valFatigue.textContent = `${Math.round(tel.avgFatiguePct)}%`;
      this.valCorridor.textContent = `${Math.round(tel.corridorWidthAtFrontM)} m`;
      this.barFatigue.style.width = `${Math.min(100, Math.round(tel.avgFatiguePct))}%`;
      this.barFatigue.style.backgroundColor = tel.avgFatiguePct >= 75 ? "#f56565" : tel.avgFatiguePct >= 45 ? "#ed8936" : "#68d391";
      this.valRainGauge.textContent = `${Math.round(tel.rainfallMmHr)} mm/h`;
      this.fillRainGauge.style.width = `${Math.min(100, Math.round(tel.rainfallMmHr / 30 * 100))}%`;
      this.valRainState.textContent = tel.rainPhaseLabel;
      this.valViscGauge.textContent = `${tel.soilViscosityPaS.toFixed(1)} Pa\xB7s`;
      this.fillViscGauge.style.width = `${Math.min(100, Math.round(tel.soilViscosityPaS / 15 * 100))}%`;
      this.valSoilState.textContent = tel.soilStateLabel;
      this.valProgress.textContent = `${Math.round(tel.progressPct)}%`;
      this.fillProgress.style.width = `${Math.min(100, Math.round(tel.progressPct))}%`;
      this.valSpeed.textContent = tel.restingCount > 0 && tel.running ? `Resting (${tel.restingCount}/8)` : `${tel.avgSpeedMs.toFixed(2)} m/s avg`;
      this.btnRun.textContent = tel.completed ? "\u21BA Run Again" : tel.running ? "\u23F8 Pause" : tel.elapsedSec > 0 ? "\u25B6 Resume" : "\u25B6 Run Test";
      this.btnRest.classList.toggle("active-rest", tel.forcedRestActive);
      this.btnRest.textContent = tel.forcedRestActive ? "\u25B6 March" : "\u23F8 Rest";
    }
    updateMuteButton() {
      const muted = this.audio.isMuted();
      this.muteIcon.innerHTML = muted ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
      this.btnMute.setAttribute("aria-pressed", String(muted));
    }
    formatTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      const mins = Math.floor(s / 60);
      const rem = s % 60;
      return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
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
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new TerrainPhysicsSim(SCENARIO_PRESETS.agincourt);
    const audio = new LabAudio();
    void audio.init();
    let screen = "title";
    let paused = false;
    const scene = new TerrainScene();
    scene.bindSim(sim);
    const ui = new LabUI(sim, audio, {
      onStartLab: () => {
        screen = "playing";
      },
      onRunToggle: () => {
        if (sim.completed) {
          sim.reset(true);
          scene.clearRuts();
        }
        sim.running = !sim.running;
        if (sim.running) {
          screen = "playing";
        }
      },
      onReset: () => {
        sim.reset(true);
        scene.clearRuts();
        ui.updateTelemetry(sim.getTelemetry());
        scene.syncVisuals(0.016);
      },
      onRestToggle: () => {
        sim.toggleForcedRest();
        ui.updateTelemetry(sim.getTelemetry());
      },
      onConfigChange: () => {
        ui.updateTelemetry(sim.getTelemetry());
        scene.syncVisuals(0.016);
      },
      onModalStateChange: () => {
        ui.updateTelemetry(sim.getTelemetry());
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#232b36",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.running = false;
    });
    const stepFrame = (dtSec) => {
      if (paused) return;
      const events = sim.step(dtSec);
      if (events.stepSound) {
        audio.playMudStep(sim.soilMoisturePct);
      }
      if (events.armorClank) {
        audio.playArmorClank(sim.config.armorClass === "heavy");
      }
      if (events.restTriggered) {
        audio.playRestCue();
      }
      if (events.triggeredConcepts.length > 0 && screen === "playing") {
        ui.queueConcepts(events.triggeredConcepts);
      }
      if (events.trialCompleted) {
        ui.showTrialSummary(sim.getTelemetry());
      }
      const tel = sim.getTelemetry();
      audio.updateRainAmbience(dtSec, tel.rainfallMmHr);
      ui.updateTelemetry(tel);
      scene.syncVisuals(dtSec);
      syncWindowHandle();
    };
    game.events.on(import_phaser2.default.Core.Events.STEP, (_time, deltaMs) => {
      stepFrame(Math.min(0.05, deltaMs / 1e3));
    });
    const syncWindowHandle = () => {
      const tel = sim.getTelemetry();
      const lead = sim.units[0] ?? { xM: 0, yM: 0, fatigue: 0 };
      if (!window.game) return;
      window.game.state = {
        screen,
        score: Math.round(tel.progressPct) + ui.trials.length * 100,
        lives: 1,
        player: {
          x: Math.round(lead.xM * 10) / 10,
          y: Math.round(lead.yM * 10) / 10,
          progressPct: Math.round(tel.progressPct),
          fatigue: Math.round(tel.avgFatiguePct)
        },
        telemetry: tel,
        config: { ...sim.config },
        activeModal: ui.activeModal,
        tutorialStep: ui.tutorialStep,
        trialsCompleted: ui.trials.length
      };
    };
    window.game = {
      state: {
        screen: "title",
        score: 0,
        lives: 1,
        player: { x: 0, y: 12, progressPct: 0, fatigue: 0 },
        telemetry: sim.getTelemetry(),
        config: { ...sim.config },
        activeModal: "title",
        tutorialStep: -1,
        trialsCompleted: 0
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          stepFrame(dt);
        }
      },
      pause() {
        paused = true;
        sim.running = false;
        syncWindowHandle();
      },
      resume() {
        paused = false;
        syncWindowHandle();
      },
      startGame() {
        audio.unlockAndStartBgm();
        screen = "playing";
        ui.enterLab(true);
        syncWindowHandle();
      },
      runTrial() {
        if (screen === "title") {
          screen = "playing";
          ui.enterLab(false);
        }
        ui.dismissAllModals();
        if (sim.completed) {
          sim.reset(true);
          scene.clearRuts();
        }
        sim.running = true;
        syncWindowHandle();
      },
      resetTrial() {
        sim.reset(true);
        scene.clearRuts();
        ui.updateTelemetry(sim.getTelemetry());
        scene.syncVisuals(0.016);
        syncWindowHandle();
      },
      setConfig(partial) {
        sim.updateConfig(partial);
        ui.syncControlsFromConfig();
        ui.updateTelemetry(sim.getTelemetry());
        scene.syncVisuals(0.016);
        syncWindowHandle();
      },
      dismissModals() {
        ui.dismissAllModals();
        syncWindowHandle();
      }
    };
    syncWindowHandle();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXNHaThodC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2VkdUNvbnRlbnQudHMiLCAiLi4vc3JjL3BoeXNpY3MudHMiLCAiLi4vc3JjL3NjZW5lcy9UZXJyYWluU2NlbmUudHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IExhYkF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBTQ0VOQVJJT19QUkVTRVRTIH0gZnJvbSAnLi9lZHVDb250ZW50JztcbmltcG9ydCB7IFRlcnJhaW5QaHlzaWNzU2ltIH0gZnJvbSAnLi9waHlzaWNzJztcbmltcG9ydCB7IFRlcnJhaW5TY2VuZSB9IGZyb20gJy4vc2NlbmVzL1RlcnJhaW5TY2VuZSc7XG5pbXBvcnQgeyBHYW1lU2NyZWVuLCBTaW1Db25maWcgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IExhYlVJIH0gZnJvbSAnLi91aSc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIGFueSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIEZhbGxiYWNrIGlmIGZvbnRzIEFQSSB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFRlcnJhaW5QaHlzaWNzU2ltKFNDRU5BUklPX1BSRVNFVFMuYWdpbmNvdXJ0KTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgTGFiQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgbGV0IHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIGxldCBwYXVzZWQgPSBmYWxzZTtcblxuICBjb25zdCBzY2VuZSA9IG5ldyBUZXJyYWluU2NlbmUoKTtcbiAgc2NlbmUuYmluZFNpbShzaW0pO1xuXG4gIGNvbnN0IHVpID0gbmV3IExhYlVJKHNpbSwgYXVkaW8sIHtcbiAgICBvblN0YXJ0TGFiOiAoKSA9PiB7XG4gICAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgfSxcbiAgICBvblJ1blRvZ2dsZTogKCkgPT4ge1xuICAgICAgaWYgKHNpbS5jb21wbGV0ZWQpIHtcbiAgICAgICAgc2ltLnJlc2V0KHRydWUpO1xuICAgICAgICBzY2VuZS5jbGVhclJ1dHMoKTtcbiAgICAgIH1cbiAgICAgIHNpbS5ydW5uaW5nID0gIXNpbS5ydW5uaW5nO1xuICAgICAgaWYgKHNpbS5ydW5uaW5nKSB7XG4gICAgICAgIHNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIH1cbiAgICB9LFxuICAgIG9uUmVzZXQ6ICgpID0+IHtcbiAgICAgIHNpbS5yZXNldCh0cnVlKTtcbiAgICAgIHNjZW5lLmNsZWFyUnV0cygpO1xuICAgICAgdWkudXBkYXRlVGVsZW1ldHJ5KHNpbS5nZXRUZWxlbWV0cnkoKSk7XG4gICAgICBzY2VuZS5zeW5jVmlzdWFscygwLjAxNik7XG4gICAgfSxcbiAgICBvblJlc3RUb2dnbGU6ICgpID0+IHtcbiAgICAgIHNpbS50b2dnbGVGb3JjZWRSZXN0KCk7XG4gICAgICB1aS51cGRhdGVUZWxlbWV0cnkoc2ltLmdldFRlbGVtZXRyeSgpKTtcbiAgICB9LFxuICAgIG9uQ29uZmlnQ2hhbmdlOiAoKSA9PiB7XG4gICAgICB1aS51cGRhdGVUZWxlbWV0cnkoc2ltLmdldFRlbGVtZXRyeSgpKTtcbiAgICAgIHNjZW5lLnN5bmNWaXN1YWxzKDAuMDE2KTtcbiAgICB9LFxuICAgIG9uTW9kYWxTdGF0ZUNoYW5nZTogKCkgPT4ge1xuICAgICAgdWkudXBkYXRlVGVsZW1ldHJ5KHNpbS5nZXRUZWxlbWV0cnkoKSk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyMzJiMzYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzaW0ucnVubmluZyA9IGZhbHNlO1xuICB9KTtcblxuICBjb25zdCBzdGVwRnJhbWUgPSAoZHRTZWM6IG51bWJlcikgPT4ge1xuICAgIGlmIChwYXVzZWQpIHJldHVybjtcbiAgICBjb25zdCBldmVudHMgPSBzaW0uc3RlcChkdFNlYyk7XG5cbiAgICBpZiAoZXZlbnRzLnN0ZXBTb3VuZCkge1xuICAgICAgYXVkaW8ucGxheU11ZFN0ZXAoc2ltLnNvaWxNb2lzdHVyZVBjdCk7XG4gICAgfVxuICAgIGlmIChldmVudHMuYXJtb3JDbGFuaykge1xuICAgICAgYXVkaW8ucGxheUFybW9yQ2xhbmsoc2ltLmNvbmZpZy5hcm1vckNsYXNzID09PSAnaGVhdnknKTtcbiAgICB9XG4gICAgaWYgKGV2ZW50cy5yZXN0VHJpZ2dlcmVkKSB7XG4gICAgICBhdWRpby5wbGF5UmVzdEN1ZSgpO1xuICAgIH1cbiAgICBpZiAoZXZlbnRzLnRyaWdnZXJlZENvbmNlcHRzLmxlbmd0aCA+IDAgJiYgc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHVpLnF1ZXVlQ29uY2VwdHMoZXZlbnRzLnRyaWdnZXJlZENvbmNlcHRzKTtcbiAgICB9XG4gICAgaWYgKGV2ZW50cy50cmlhbENvbXBsZXRlZCkge1xuICAgICAgdWkuc2hvd1RyaWFsU3VtbWFyeShzaW0uZ2V0VGVsZW1ldHJ5KCkpO1xuICAgIH1cblxuICAgIGNvbnN0IHRlbCA9IHNpbS5nZXRUZWxlbWV0cnkoKTtcbiAgICBhdWRpby51cGRhdGVSYWluQW1iaWVuY2UoZHRTZWMsIHRlbC5yYWluZmFsbE1tSHIpO1xuICAgIHVpLnVwZGF0ZVRlbGVtZXRyeSh0ZWwpO1xuICAgIHNjZW5lLnN5bmNWaXN1YWxzKGR0U2VjKTtcbiAgICBzeW5jV2luZG93SGFuZGxlKCk7XG4gIH07XG5cbiAgLy8gRHJpdmUgc2ltdWxhdGlvbiBmcm9tIFBoYXNlcidzIG1haW4gbG9vcFxuICBnYW1lLmV2ZW50cy5vbihQaGFzZXIuQ29yZS5FdmVudHMuU1RFUCwgKF90aW1lOiBudW1iZXIsIGRlbHRhTXM6IG51bWJlcikgPT4ge1xuICAgIHN0ZXBGcmFtZShNYXRoLm1pbigwLjA1LCBkZWx0YU1zIC8gMTAwMCkpO1xuICB9KTtcblxuICBjb25zdCBzeW5jV2luZG93SGFuZGxlID0gKCkgPT4ge1xuICAgIGNvbnN0IHRlbCA9IHNpbS5nZXRUZWxlbWV0cnkoKTtcbiAgICBjb25zdCBsZWFkID0gc2ltLnVuaXRzWzBdID8/IHsgeE06IDAsIHlNOiAwLCBmYXRpZ3VlOiAwIH07XG4gICAgaWYgKCF3aW5kb3cuZ2FtZSkgcmV0dXJuO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgc2NyZWVuLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGVsLnByb2dyZXNzUGN0KSArIHVpLnRyaWFscy5sZW5ndGggKiAxMDAsXG4gICAgICBsaXZlczogMSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKGxlYWQueE0gKiAxMCkgLyAxMCxcbiAgICAgICAgeTogTWF0aC5yb3VuZChsZWFkLnlNICogMTApIC8gMTAsXG4gICAgICAgIHByb2dyZXNzUGN0OiBNYXRoLnJvdW5kKHRlbC5wcm9ncmVzc1BjdCksXG4gICAgICAgIGZhdGlndWU6IE1hdGgucm91bmQodGVsLmF2Z0ZhdGlndWVQY3QpLFxuICAgICAgfSxcbiAgICAgIHRlbGVtZXRyeTogdGVsLFxuICAgICAgY29uZmlnOiB7IC4uLnNpbS5jb25maWcgfSxcbiAgICAgIGFjdGl2ZU1vZGFsOiB1aS5hY3RpdmVNb2RhbCxcbiAgICAgIHR1dG9yaWFsU3RlcDogdWkudHV0b3JpYWxTdGVwLFxuICAgICAgdHJpYWxzQ29tcGxldGVkOiB1aS50cmlhbHMubGVuZ3RoLFxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgc3RhdGU6IHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgbGl2ZXM6IDEsXG4gICAgICBwbGF5ZXI6IHsgeDogMCwgeTogMTIsIHByb2dyZXNzUGN0OiAwLCBmYXRpZ3VlOiAwIH0sXG4gICAgICB0ZWxlbWV0cnk6IHNpbS5nZXRUZWxlbWV0cnkoKSxcbiAgICAgIGNvbmZpZzogeyAuLi5zaW0uY29uZmlnIH0sXG4gICAgICBhY3RpdmVNb2RhbDogJ3RpdGxlJyxcbiAgICAgIHR1dG9yaWFsU3RlcDogLTEsXG4gICAgICB0cmlhbHNDb21wbGV0ZWQ6IDAsXG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzdGVwRnJhbWUoZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBwYXVzZWQgPSB0cnVlO1xuICAgICAgc2ltLnJ1bm5pbmcgPSBmYWxzZTtcbiAgICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBhdXNlZCA9IGZhbHNlO1xuICAgICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHVpLmVudGVyTGFiKHRydWUpO1xuICAgICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIH0sXG4gICAgcnVuVHJpYWwoKSB7XG4gICAgICBpZiAoc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgICAgdWkuZW50ZXJMYWIoZmFsc2UpO1xuICAgICAgfVxuICAgICAgdWkuZGlzbWlzc0FsbE1vZGFscygpO1xuICAgICAgaWYgKHNpbS5jb21wbGV0ZWQpIHtcbiAgICAgICAgc2ltLnJlc2V0KHRydWUpO1xuICAgICAgICBzY2VuZS5jbGVhclJ1dHMoKTtcbiAgICAgIH1cbiAgICAgIHNpbS5ydW5uaW5nID0gdHJ1ZTtcbiAgICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICB9LFxuICAgIHJlc2V0VHJpYWwoKSB7XG4gICAgICBzaW0ucmVzZXQodHJ1ZSk7XG4gICAgICBzY2VuZS5jbGVhclJ1dHMoKTtcbiAgICAgIHVpLnVwZGF0ZVRlbGVtZXRyeShzaW0uZ2V0VGVsZW1ldHJ5KCkpO1xuICAgICAgc2NlbmUuc3luY1Zpc3VhbHMoMC4wMTYpO1xuICAgICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIH0sXG4gICAgc2V0Q29uZmlnKHBhcnRpYWw6IFBhcnRpYWw8U2ltQ29uZmlnPikge1xuICAgICAgc2ltLnVwZGF0ZUNvbmZpZyhwYXJ0aWFsKTtcbiAgICAgIHVpLnN5bmNDb250cm9sc0Zyb21Db25maWcoKTtcbiAgICAgIHVpLnVwZGF0ZVRlbGVtZXRyeShzaW0uZ2V0VGVsZW1ldHJ5KCkpO1xuICAgICAgc2NlbmUuc3luY1Zpc3VhbHMoMC4wMTYpO1xuICAgICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIH0sXG4gICAgZGlzbWlzc01vZGFscygpIHtcbiAgICAgIHVpLmRpc21pc3NBbGxNb2RhbHMoKTtcbiAgICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICB9LFxuICB9O1xuXG4gIHN5bmNXaW5kb3dIYW5kbGUoKTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgTGFiQXVkaW8ge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHJhaW5Db29sZG93biA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC41OCxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYWdpbmNvdXJ0X3RlcnJhaW5fbGFiX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNjUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fYWdpbmNvdXJ0Lm1wMycsXG4gICAgICByYWluOiAnYXNzZXRzL2F1ZGlvL3JhaW5fbG9vcC53YXYnLFxuICAgICAgbXVkX3N0ZXA6ICdhc3NldHMvYXVkaW8vbXVkX3N0ZXAud2F2JyxcbiAgICAgIGFybW9yX2NsYW5rOiAnYXNzZXRzL2F1ZGlvL2FybW9yX2NsYW5rLndhdicsXG4gICAgICB1aV9jbGljazogJ2Fzc2V0cy9hdWRpby91aV9jbGljay53YXYnLFxuICAgICAgY29uY2VwdF9jaGltZTogJ2Fzc2V0cy9hdWRpby9jb25jZXB0X2NoaW1lLndhdicsXG4gICAgICByZXN0X2JyZWF0aDogJ2Fzc2V0cy9hdWRpby9yZXN0X2JyZWF0aC53YXYnLFxuICAgICAgdHJpYWxfY29tcGxldGU6ICdhc3NldHMvYXVkaW8vdHJpYWxfY29tcGxldGUud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC40MiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZVJhaW5BbWJpZW5jZShkdFNlYzogbnVtYmVyLCByYWluZmFsbE1tSHI6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkIHx8IHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG4gICAgdGhpcy5yYWluQ29vbGRvd24gLT0gZHRTZWM7XG4gICAgaWYgKHJhaW5mYWxsTW1IciA+PSAyICYmIHRoaXMucmFpbkNvb2xkb3duIDw9IDApIHtcbiAgICAgIGNvbnN0IGludGVuc2l0eSA9IE1hdGgubWluKDEsIHJhaW5mYWxsTW1IciAvIDI4KTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncmFpbicsIHtcbiAgICAgICAgdm9sdW1lOiAwLjA4ICsgaW50ZW5zaXR5ICogMC4yOCxcbiAgICAgICAgcmF0ZTogMC45NCArIGludGVuc2l0eSAqIDAuMTQsXG4gICAgICAgIG1pbkdhcE1zOiAyMjAwLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnJhaW5Db29sZG93biA9IDIuNjU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCB7IHZvbHVtZTogMC40NSwgaml0dGVyOiAwLjA2IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlNdWRTdGVwKG1vaXN0dXJlUGN0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3ZXQgPSBNYXRoLm1heCgwLjIsIE1hdGgubWluKDEsIG1vaXN0dXJlUGN0IC8gOTUpKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ211ZF9zdGVwJywge1xuICAgICAgdm9sdW1lOiAwLjI0ICsgd2V0ICogMC4zNCxcbiAgICAgIHJhdGU6IDAuODUgKyAoMSAtIHdldCkgKiAwLjIyLFxuICAgICAgaml0dGVyOiAwLjEsXG4gICAgICBtaW5HYXBNczogMjYwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlBcm1vckNsYW5rKGhlYXZ5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhcm1vcl9jbGFuaycsIHtcbiAgICAgIHZvbHVtZTogaGVhdnkgPyAwLjM4IDogMC4yMixcbiAgICAgIHJhdGU6IGhlYXZ5ID8gMC44OCA6IDEuMDgsXG4gICAgICBqaXR0ZXI6IDAuMDgsXG4gICAgICBtaW5HYXBNczogNDIwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlDb25jZXB0Q2hpbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjb25jZXB0X2NoaW1lJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVJlc3RDdWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdyZXN0X2JyZWF0aCcsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlUcmlhbENvbXBsZXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndHJpYWxfY29tcGxldGUnLCB7IHZvbHVtZTogMC42IH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBcm1vckNsYXNzLCBDb25jZXB0SWQsIE1hcmNoUGFjZSwgU2ltQ29uZmlnIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQXJtb3JTcGVjIHtcbiAgaWQ6IEFybW9yQ2xhc3M7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIHdlaWdodEtnOiBudW1iZXI7XG4gIGJhc2VTcGVlZE1zOiBudW1iZXI7XG4gIHNpbmtGYWN0b3I6IG51bWJlcjtcbiAgZmF0aWd1ZVJhdGU6IG51bWJlcjtcbiAgc3ByaXRlS2V5OiBzdHJpbmc7XG4gIHNwcml0ZVNjYWxlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBBUk1PUl9TUEVDUzogUmVjb3JkPEFybW9yQ2xhc3MsIEFybW9yU3BlYz4gPSB7XG4gIGxpZ2h0OiB7XG4gICAgaWQ6ICdsaWdodCcsXG4gICAgbGFiZWw6ICdMaWdodCBBcmNoZXInLFxuICAgIHdlaWdodEtnOiA4LFxuICAgIGJhc2VTcGVlZE1zOiAxLjk1LFxuICAgIHNpbmtGYWN0b3I6IDAuNjUsXG4gICAgZmF0aWd1ZVJhdGU6IDAuNTUsXG4gICAgc3ByaXRlS2V5OiAndW5pdF9saWdodCcsXG4gICAgc3ByaXRlU2NhbGU6IDAuMTY1LFxuICB9LFxuICBtZWRpdW06IHtcbiAgICBpZDogJ21lZGl1bScsXG4gICAgbGFiZWw6ICdNYWlsIFNvbGRpZXInLFxuICAgIHdlaWdodEtnOiAxOCxcbiAgICBiYXNlU3BlZWRNczogMS42MixcbiAgICBzaW5rRmFjdG9yOiAxLjAsXG4gICAgZmF0aWd1ZVJhdGU6IDAuOTUsXG4gICAgc3ByaXRlS2V5OiAndW5pdF9tZWRpdW0nLFxuICAgIHNwcml0ZVNjYWxlOiAwLjE3MixcbiAgfSxcbiAgaGVhdnk6IHtcbiAgICBpZDogJ2hlYXZ5JyxcbiAgICBsYWJlbDogJ0hlYXZ5IFBsYXRlJyxcbiAgICB3ZWlnaHRLZzogMzIsXG4gICAgYmFzZVNwZWVkTXM6IDEuMzgsXG4gICAgc2lua0ZhY3RvcjogMS41MixcbiAgICBmYXRpZ3VlUmF0ZTogMS40OCxcbiAgICBzcHJpdGVLZXk6ICd1bml0X2hlYXZ5JyxcbiAgICBzcHJpdGVTY2FsZTogMC4xOTUsXG4gIH0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFBhY2VTcGVjIHtcbiAgaWQ6IE1hcmNoUGFjZTtcbiAgbGFiZWw6IHN0cmluZztcbiAgc3BlZWRNdWx0OiBudW1iZXI7XG4gIGZhdGlndWVNdWx0OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBQQUNFX1NQRUNTOiBSZWNvcmQ8TWFyY2hQYWNlLCBQYWNlU3BlYz4gPSB7XG4gIGNhdXRpb3VzOiB7IGlkOiAnY2F1dGlvdXMnLCBsYWJlbDogJ0NhdXRpb3VzJywgc3BlZWRNdWx0OiAwLjc4LCBmYXRpZ3VlTXVsdDogMC42MiB9LFxuICBzdGVhZHk6IHsgaWQ6ICdzdGVhZHknLCBsYWJlbDogJ1N0ZWFkeScsIHNwZWVkTXVsdDogMS4wLCBmYXRpZ3VlTXVsdDogMS4wIH0sXG4gIGZvcmNlZDogeyBpZDogJ2ZvcmNlZCcsIGxhYmVsOiAnRm9yY2VkJywgc3BlZWRNdWx0OiAxLjI0LCBmYXRpZ3VlTXVsdDogMS42OCB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFNDRU5BUklPX1BSRVNFVFM6IFJlY29yZDwnZHJ5JyB8ICdhZ2luY291cnQnIHwgJ3N0b3JtJywgU2ltQ29uZmlnPiA9IHtcbiAgZHJ5OiB7XG4gICAgYXJtb3JDbGFzczogJ2xpZ2h0JyxcbiAgICBhcm1vcldlaWdodEtnOiA4LFxuICAgIHJhaW5mYWxsTW1IcjogMCxcbiAgICBkeW5hbWljUmFpbkN5Y2xlOiBmYWxzZSxcbiAgICBjb3JyaWRvcldpZHRoTTogMTMwLFxuICAgIG1hcmNoUGFjZTogJ3N0ZWFkeScsXG4gIH0sXG4gIGFnaW5jb3VydDoge1xuICAgIGFybW9yQ2xhc3M6ICdoZWF2eScsXG4gICAgYXJtb3JXZWlnaHRLZzogMzIsXG4gICAgcmFpbmZhbGxNbUhyOiAxMixcbiAgICBkeW5hbWljUmFpbkN5Y2xlOiB0cnVlLFxuICAgIGNvcnJpZG9yV2lkdGhNOiA3NSxcbiAgICBtYXJjaFBhY2U6ICdzdGVhZHknLFxuICB9LFxuICBzdG9ybToge1xuICAgIGFybW9yQ2xhc3M6ICdoZWF2eScsXG4gICAgYXJtb3JXZWlnaHRLZzogMzIsXG4gICAgcmFpbmZhbGxNbUhyOiAyNCxcbiAgICBkeW5hbWljUmFpbkN5Y2xlOiB0cnVlLFxuICAgIGNvcnJpZG9yV2lkdGhNOiA0NSxcbiAgICBtYXJjaFBhY2U6ICdmb3JjZWQnLFxuICB9LFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBUdXRvcmlhbFN0ZXAge1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIGNhbGxvdXQ6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnV2VsY29tZSwgSGlzdG9yaWNhbCBUZXJyYWluIFBoeXNpY2lzdCEnLFxuICAgIGJvZHk6ICdJbiBPY3RvYmVyIDE0MTUsIGhlYXZ5IGF1dHVtbiByYWluIHNvYWtlZCBhIGZyZXNobHkgcGxvd2VkIGNsYXkgZmllbGQgYmV0d2VlbiB0d28gY29udmVyZ2luZyBmb3Jlc3RzLiBZb3VyIGpvYiBpcyB0byBtZWFzdXJlIGhvdyBtdWQsIGFybW9yIHdlaWdodCwgYW5kIGNvcnJpZG9yIHdpZHRoIGFmZmVjdCBhIDMwMC1tZXRlciBtYXJjaC4nLFxuICAgIGNhbGxvdXQ6ICdHb2FsOiBBZGp1c3QgdmFyaWFibGVzIG9uIHRoZSBsZWZ0LCBydW4gdHJpYWxzLCBhbmQgY29tcGFyZSB0cmFuc2l0IHRpbWVzIGFuZCBmYXRpZ3VlIScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1dhdGNoIHRoZSBTb2lsIENvbG9yICYgR2F1Z2VzJyxcbiAgICBib2R5OiAnRHJ5IG9jaHJlIGNsYXkgaXMgZmlybSBhbmQgZmFzdCB0byBjcm9zcy4gQXMgcmFpbmZhbGwgcmlzZXMsIHNvaWwgbW9pc3R1cmUgaW5jcmVhc2VzIGFuZCB0aGUgZ3JvdW5kIHNoaWZ0cyB0byBkYXJrIHNsYXRlLWdyYXkgbXVkIHdpdGggaGlnaGVyIHZpc2Nvc2l0eSAoc3RpY2tpbmVzcykuJyxcbiAgICBjYWxsb3V0OiAnVHJ5IHNsaWRpbmcgUmFpbmZhbGwgSW50ZW5zaXR5IG9yIHRvZ2dsaW5nIER5bmFtaWMgUmFpbiBDeWNsZSB0byBzZWUgdGhlIGZpZWxkIGRhcmtlbi4nLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdBcm1vciBXZWlnaHQsIEZ1cnJvd3MgJiBCb3R0bGVuZWNrcycsXG4gICAgYm9keTogJ0RhcmsgaG9yaXpvbnRhbCBiYW5kcyBhcmUgZGVlcCBwbG93aW5nIGZ1cnJvd3Mgd2hlcmUgd2F0ZXIgcG9vbHMuIE5hcnJvd2luZyB0aGUgZm9yZXN0IEJvdHRsZW5lY2sgc3F1ZWV6ZXMgc29sZGllcnMgdG9nZXRoZXIsIHdoaWxlIEhlYXZ5IFBsYXRlIGFybW9yICgzMiBrZykgc2lua3MgZGVlcGVyIGFuZCB0aXJlcyBmYXN0ZXIuJyxcbiAgICBjYWxsb3V0OiAnV2hlbiBmYXRpZ3VlIGhpdHMgOTIlLCBleGhhdXN0ZWQgdW5pdHMgbXVzdCBzdG9wIHRvIHJlc3RcdTIwMTRvciBjbGljayBSZXN0IGVhcmx5IHRvIHBhY2UgdGhlbS4nLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdSdW4gWW91ciBGaXJzdCBFeHBlcmltZW50IScsXG4gICAgYm9keTogJ1ByZXNzIFwiUnVuIFRlc3RcIiB0byBtYXJjaCB0aGUgc3F1YWQgbm9ydGggZnJvbSAwIG0gdG8gMzAwIG0uIE5ldyBzY2llbmNlIHBvcC11cHMgd2lsbCBleHBsYWluIGVhY2ggcGh5c2ljcyBjb25jZXB0IGFzIGl0IGhhcHBlbnMgaW4gcmVhbCB0aW1lLicsXG4gICAgY2FsbG91dDogJ1RpcDogQ29tcGFyZSBMaWdodCBBcmNoZXIgKDgga2cpIHZzLiBIZWF2eSBQbGF0ZSAoMzIga2cpIGluIDE0MTUgTXVkIScsXG4gIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIENvbmNlcHRFbnRyeSB7XG4gIGlkOiBDb25jZXB0SWQ7XG4gIHRhZzogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBwbGFpbjogc3RyaW5nO1xuICBoaXN0b3J5OiBzdHJpbmc7XG4gIG1vZGVybjogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgQ09OQ0VQVFM6IFJlY29yZDxDb25jZXB0SWQsIENvbmNlcHRFbnRyeT4gPSB7XG4gIHZpc2Nvc2l0eToge1xuICAgIGlkOiAndmlzY29zaXR5JyxcbiAgICB0YWc6ICdTT0lMIE1FQ0hBTklDUycsXG4gICAgdGl0bGU6ICdDbGF5IFNvaWwgVmlzY29zaXR5ICYgRHJhZycsXG4gICAgcGxhaW46XG4gICAgICAnVmlzY29zaXR5IG1lYXN1cmVzIGhvdyB0aGljayBhbmQgc3RpY2t5IGEgd2V0IG1peHR1cmUgaXMuIFdoZW4gd2F0ZXIgZmlsbHMgdGlueSBnYXBzIGluIHBsb3dlZCBjbGF5LCBpdCB0dXJucyBmcm9tIGZpcm0gb2NocmUgZWFydGggaW50byBoZWF2eSBzbGF0ZS1ncmF5IG11ZCB0aGF0IGNsaW5ncyB0byBib290cyBhbmQgY3JlYXRlcyBzdHJvbmcgZHJhZyAocHVsbGluZyByZXNpc3RhbmNlKS4nLFxuICAgIGhpc3Rvcnk6XG4gICAgICAnT3Zlcm5pZ2h0IGF1dHVtbiByYWluIG9uIE9jdG9iZXIgMjRcdTIwMTMyNSwgMTQxNSBzb2FrZWQgZnJlc2hseSBoYXJyb3dlZCBjbGF5IGZpZWxkcyBpbiBub3J0aGVybiBGcmFuY2UsIHR1cm5pbmcgdGhlIHZhbGxleSBmbG9vciBpbnRvIGFua2xlLWRlZXAgY2xpbmdpbmcgbXVkLicsXG4gICAgbW9kZXJuOlxuICAgICAgJ0dlb3RlY2huaWNhbCBlbmdpbmVlcnMgdGVzdCBzb2lsIG1vaXN0dXJlIGFuZCBwbGFzdGljIGxpbWl0cyBiZWZvcmUgYnVpbGRpbmcgcm9hZHMsIGJyaWRnZXMsIG9yIGZsb29kIGxldmVlcyBzbyBoZWF2eSB2ZWhpY2xlcyBhbmQgZm91bmRhdGlvbnMgZG8gbm90IHNpbmsuJyxcbiAgfSxcbiAgZnVycm93czoge1xuICAgIGlkOiAnZnVycm93cycsXG4gICAgdGFnOiAnVEVSUkFJTiBIQVpBUkQnLFxuICAgIHRpdGxlOiAnRGVlcCBQbG93aW5nIEZ1cnJvd3MnLFxuICAgIHBsYWluOlxuICAgICAgJ1Bsb3dpbmcgZnVycm93cyBhcmUgcGFyYWxsZWwgdHJlbmNoZXMgY2FydmVkIGludG8gZmFybWxhbmQgZm9yIHBsYW50aW5nIGNyb3BzLiBSYWlud2F0ZXIgY29sbGVjdHMgaW5zaWRlIHRoZXNlIHRyb3VnaHMsIG1ha2luZyB0aGVtIHdldHRlciBhbmQgZGVlcGVyIHRoYW4gdGhlIHJpZGdlc1x1MjAxNGNyZWF0aW5nIHN1Y3Rpb24gdHJhcHMgZm9yIGhlYXZ5IGxvYWRzLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdGYXJtZXJzIGhhZCBqdXN0IHBsb3dlZCB0aGUgQWdpbmNvdXJ0IGZpZWxkIGZvciB3aW50ZXIgd2hlYXQuIEV2ZXJ5IHN0ZXAgYWNyb3NzIGEgd2F0ZXJsb2dnZWQgZnVycm93IGZvcmNlZCBhcm1vcmVkIHNvbGRpZXJzIHRvIHB1bGwgdGhlaXIgYm9vdHMgdXB3YXJkIGFnYWluc3QgbXVkIHN1Y3Rpb24uJyxcbiAgICBtb2Rlcm46XG4gICAgICAnSHlkcm9sb2dpc3RzIGFuZCBmYXJtZXJzIHVzZSBjb250b3VyIHBsb3dpbmcgYW5kIGRyYWluYWdlIGNoYW5uZWxzIHRvIGNvbnRyb2wgd2hlcmUgcmFpbndhdGVyIHBvb2xzLCBwcmV2ZW50aW5nIHNvaWwgZXJvc2lvbiBhbmQgbXVkZHkgcnVub2ZmLicsXG4gIH0sXG4gIGJvdHRsZW5lY2s6IHtcbiAgICBpZDogJ2JvdHRsZW5lY2snLFxuICAgIHRhZzogJ0ZMVUlEICYgQ1JPV0QgRFlOQU1JQ1MnLFxuICAgIHRpdGxlOiAnQ29ycmlkb3IgQm90dGxlbmVjaycsXG4gICAgcGxhaW46XG4gICAgICAnQSBib3R0bGVuZWNrIGhhcHBlbnMgd2hlbiBhIHdpZGUgcGF0aCBuYXJyb3dzIGludG8gYSB0aWdodCBzcGFjZS4gSnVzdCBsaWtlIHdhdGVyIHNxdWVlemluZyB0aHJvdWdoIHRoZSBuZWNrIG9mIGEgYm90dGxlLCBwZW9wbGUgbW92aW5nIGludG8gYSBuYXJyb3dlciBjb3JyaWRvciBidW1wIHNob3VsZGVycyBhbmQgc2xvdyBkb3duLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdEZW5zZSB3b29kcyBvbiBib3RoIGZsYW5rcyBmdW5uZWxlZCBhZHZhbmNpbmcgZm9ybWF0aW9ucyBpbnRvIGEgbmFycm93ZXIgZ2FwIHRvd2FyZCB0aGUgbm9ydGhlcm4gcmlkZ2UsIGxlYXZpbmcgbGl0dGxlIHJvb20gdG8gc3ByZWFkIG91dCBvciBzaWRlc3RlcCBkZWVwIG11ZC4nLFxuICAgIG1vZGVybjpcbiAgICAgICdDaXZpbCBlbmdpbmVlcnMgYW5kIHVyYmFuIHBsYW5uZXJzIG1vZGVsIGJvdHRsZW5lY2sgZmxvdyB0byBkZXNpZ24gc2FmZXIgaGlnaHdheSBtZXJnZXMsIHN0YWRpdW0gZXhpdHMsIGFuZCBzdWJ3YXkgc3RhdGlvbnMuJyxcbiAgfSxcbiAgZmF0aWd1ZToge1xuICAgIGlkOiAnZmF0aWd1ZScsXG4gICAgdGFnOiAnQklPTUVDSEFOSUNTJyxcbiAgICB0aXRsZTogJ0ZhdGlndWUgJiBTdHJhdGVnaWMgUmVzdCcsXG4gICAgcGxhaW46XG4gICAgICAnRmF0aWd1ZSBpcyB0aGUgYnVpbGR1cCBvZiBtdXNjbGUgdGlyZWRuZXNzIHdoZW4geW91ciBib2R5IHVzZXMgZW5lcmd5IGZhc3RlciB0aGFuIGl0IGNhbiByZWNvdmVyLiBDYXJyeWluZyBoZWF2eSB3ZWlnaHQgdGhyb3VnaCBzdGlja3kgbXVkIG11bHRpcGxpZXMgdGhlIHdvcmsgb2YgZXZlcnkgc3RlcCwgZm9yY2luZyByZXN0IHN0b3BzLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdDYXJyeWluZyAyNVx1MjAxMzM1IGtnIG9mIHN0ZWVsIHBsYXRlIHRocm91Z2ggdmlzY291cyBjbGF5IGV4aGF1c3RlZCB0cm9vcHMgYmVmb3JlIHRoZXkgZXZlbiBjcm9zc2VkIHRoZSAzMDAtbWV0ZXIgZmllbGQsIG1ha2luZyBzdGVhZHkgcGFjaW5nIGNyaXRpY2FsLicsXG4gICAgbW9kZXJuOlxuICAgICAgJ1Nwb3J0cyBzY2llbnRpc3RzLCBmaXJlZmlnaHRlcnMsIGFuZCBNYXJzIHJvdmVyIHBsYW5uZXJzIGNhbGN1bGF0ZSBlbmVyZ3kgYnVkZ2V0cyBhbmQgcmVzdCBpbnRlcnZhbHMgdG8ga2VlcCBodW1hbnMgYW5kIG1hY2hpbmVzIG9wZXJhdGluZyBzYWZlbHkgb24gcm91Z2ggdGVycmFpbi4nLFxuICB9LFxuICByYWluX2N5Y2xlOiB7XG4gICAgaWQ6ICdyYWluX2N5Y2xlJyxcbiAgICB0YWc6ICdXRUFUSEVSIFNZU1RFTVMnLFxuICAgIHRpdGxlOiAnRHluYW1pYyBSYWluZmFsbCBBY2N1bXVsYXRpb24nLFxuICAgIHBsYWluOlxuICAgICAgJ0V2ZW4gYWZ0ZXIgYSBoZWF2eSByYWluIHNob3dlciBlYXNlcywgY2xheSBzb2lsIGRyYWlucyB2ZXJ5IHNsb3dseS4gRWFjaCBuZXcgcmFpbiBzcXVhbGwgYWRkcyBtb3JlIHdhdGVyIG9uIHRvcCBvZiB3aGF0IGlzIGFscmVhZHkgdHJhcHBlZCB1bmRlcmdyb3VuZCwgc3RlYWRpbHkgdGhpY2tlbmluZyB0aGUgbXVkLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdJbnRlcm1pdHRlbnQgYXV0dW1uIHJhaW5zdG9ybXMga2VwdCBzYXR1cmF0aW5nIHRoZSBjbGF5IHZhbGxleSB0aHJvdWdob3V0IHRoZSBtb3JuaW5nIG9mIDE0MTUsIHdvcnNlbmluZyBjb25kaXRpb25zIGZvciBldmVyeSBsYXRlciB3YXZlLicsXG4gICAgbW9kZXJuOlxuICAgICAgJ01ldGVvcm9sb2dpc3RzIHBhaXIgcmFkYXIgcmFpbmZhbGwgZ2F1Z2VzIHdpdGggc29pbC1tb2lzdHVyZSBzZW5zb3JzIHRvIGZvcmVjYXN0IGZsYXNoIGZsb29kcyBhbmQgbGFuZHNsaWRlcyBkYXlzIGJlZm9yZSBzbG9wZXMgZmFpbC4nLFxuICB9LFxuICBhcm1vcl9sb2FkOiB7XG4gICAgaWQ6ICdhcm1vcl9sb2FkJyxcbiAgICB0YWc6ICdHUk9VTkQgUFJFU1NVUkUnLFxuICAgIHRpdGxlOiAnQXJtb3IgV2VpZ2h0ICYgR3JvdW5kIFByZXNzdXJlJyxcbiAgICBwbGFpbjpcbiAgICAgICdHcm91bmQgcHJlc3N1cmUgZXF1YWxzIHdlaWdodCBkaXZpZGVkIGJ5IGZvb3RwcmludCBhcmVhLiBBIHNvbGRpZXIgaW4gMzIga2cgb2YgcGxhdGUgYXJtb3IgcHVzaGVzIG11Y2ggaGFyZGVyIG9uIGVhY2ggYm9vdCBwcmludCB0aGFuIGEgbGlnaHRseSBkcmVzc2VkIHNjb3V0LCBzaW5raW5nIGRlZXBlciBpbnRvIHNvZnQgY2xheS4nLFxuICAgIGhpc3Rvcnk6XG4gICAgICAnTGlnaHRseSBlcXVpcHBlZCBhcmNoZXJzIGNvdWxkIHN0ZXAgYWNyb3NzIHNsaWNrIGNsYXkgcXVpY2tseSwgd2hpbGUgaGVhdmlseSBhcm1vcmVkIG1lbi1hdC1hcm1zIHNhbmsgZGVlcCBpbnRvIHRoZSBwbG93ZWQgc29pbCB3aXRoIGV2ZXJ5IHN0cmlkZS4nLFxuICAgIG1vZGVybjpcbiAgICAgICdTbm93c2hvZXMsIHdpZGUgdHJhY3RvciB0aXJlcywgYW5kIHRyYWNrZWQgZXhjYXZhdG9ycyBhbGwgc3ByZWFkIHdlaWdodCBvdmVyIGEgbGFyZ2VyIGFyZWEgdG8gbG93ZXIgZ3JvdW5kIHByZXNzdXJlIGFuZCBhdm9pZCBnZXR0aW5nIHN0dWNrLicsXG4gIH0sXG59O1xuIiwgImltcG9ydCB7IEFSTU9SX1NQRUNTLCBQQUNFX1NQRUNTIH0gZnJvbSAnLi9lZHVDb250ZW50JztcbmltcG9ydCB7XG4gIENvbmNlcHRJZCxcbiAgRnVycm93QmFuZCxcbiAgU2ltQ29uZmlnLFxuICBTaW1UZWxlbWV0cnksXG4gIFNpbVRpY2tFdmVudHMsXG4gIFVuaXRTdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBGSUVMRF9MRU5HVEhfTSA9IDMwMDtcbmV4cG9ydCBjb25zdCBTSU1fVElNRV9TQ0FMRSA9IDYuMDsgLy8gMSByZWFsIHNlY29uZCA9IDYgc2ltdWxhdGVkIG1hcmNoIHNlY29uZHNcblxuZXhwb3J0IGNvbnN0IEZVUlJPV19CQU5EUzogRnVycm93QmFuZFtdID0gW1xuICB7IHlDZW50ZXJNOiA1OCwgZGVwdGhNOiAxNSwgZXh0cmFNb2lzdHVyZTogMTQsIGRyYWdCb251czogMC40MiB9LFxuICB7IHlDZW50ZXJNOiAxMDgsIGRlcHRoTTogMTYsIGV4dHJhTW9pc3R1cmU6IDE2LCBkcmFnQm9udXM6IDAuNTAgfSxcbiAgeyB5Q2VudGVyTTogMTU4LCBkZXB0aE06IDE4LCBleHRyYU1vaXN0dXJlOiAxOCwgZHJhZ0JvbnVzOiAwLjU4IH0sXG4gIHsgeUNlbnRlck06IDIwOCwgZGVwdGhNOiAxNiwgZXh0cmFNb2lzdHVyZTogMTYsIGRyYWdCb251czogMC41MiB9LFxuICB7IHlDZW50ZXJNOiAyNTQsIGRlcHRoTTogMTUsIGV4dHJhTW9pc3R1cmU6IDE1LCBkcmFnQm9udXM6IDAuNDYgfSxcbl07XG5cbmV4cG9ydCBjbGFzcyBUZXJyYWluUGh5c2ljc1NpbSB7XG4gIHB1YmxpYyBjb25maWc6IFNpbUNvbmZpZztcbiAgcHVibGljIHVuaXRzOiBVbml0U3RhdGVbXSA9IFtdO1xuICBwdWJsaWMgcnVubmluZyA9IGZhbHNlO1xuICBwdWJsaWMgY29tcGxldGVkID0gZmFsc2U7XG4gIHB1YmxpYyBmb3JjZWRSZXN0QWN0aXZlID0gZmFsc2U7XG5cbiAgcHVibGljIGVsYXBzZWRTZWMgPSAwO1xuICBwdWJsaWMgd2VhdGhlckNsb2NrU2VjID0gMDtcbiAgcHVibGljIHNvaWxNb2lzdHVyZVBjdCA9IDQyO1xuICBwdWJsaWMgY3VycmVudFJhaW5mYWxsTW1IciA9IDEyO1xuICBwdWJsaWMgbW9pc3R1cmVTYW1wbGVzU3VtID0gMDtcbiAgcHVibGljIG1vaXN0dXJlU2FtcGxlc0NvdW50ID0gMDtcbiAgcHVibGljIHBlYWtGYXRpZ3VlUGN0ID0gMDtcblxuICBwcml2YXRlIHNlZW5Db25jZXB0cyA9IG5ldyBTZXQ8Q29uY2VwdElkPigpO1xuICBwcml2YXRlIHN0ZXBTb3VuZENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBjbGFua1NvdW5kQ29vbGRvd24gPSAwO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxDb25maWc6IFNpbUNvbmZpZykge1xuICAgIHRoaXMuY29uZmlnID0geyAuLi5pbml0aWFsQ29uZmlnIH07XG4gICAgdGhpcy5yZXNldCh0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTb3V0aFdpZHRoTSgpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLm1pbigxODUsIE1hdGgubWF4KHRoaXMuY29uZmlnLmNvcnJpZG9yV2lkdGhNICogMS40OCwgdGhpcy5jb25maWcuY29ycmlkb3JXaWR0aE0gKyA0OCkpO1xuICB9XG5cbiAgcHVibGljIGdldENvcnJpZG9yV2lkdGhBdFkoeU06IG51bWJlcik6IG51bWJlciB7XG4gICAgY29uc3QgdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHlNIC8gMjY1KSk7XG4gICAgLy8gU21vb3RoIGN1YmljIGVhc2UtaW4tb3V0IG5hcnJvd2luZyBmcm9tIFNvdXRoIHN0YWdpbmcgdG8gTm9ydGggYm90dGxlbmVja1xuICAgIGNvbnN0IGVhc2UgPSB0ICogdCAqICgzIC0gMiAqIHQpO1xuICAgIGNvbnN0IHNvdXRoVyA9IHRoaXMuZ2V0U291dGhXaWR0aE0oKTtcbiAgICBjb25zdCBub3J0aFcgPSB0aGlzLmNvbmZpZy5jb3JyaWRvcldpZHRoTTtcbiAgICByZXR1cm4gc291dGhXICsgKG5vcnRoVyAtIHNvdXRoVykgKiBlYXNlO1xuICB9XG5cbiAgcHVibGljIGdldENvcnJpZG9ySGFsZldpZHRoQXRZKHlNOiBudW1iZXIpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmdldENvcnJpZG9yV2lkdGhBdFkoeU0pICogMC41O1xuICB9XG5cbiAgcHVibGljIGdldEZ1cnJvd0F0WSh5TTogbnVtYmVyKTogRnVycm93QmFuZCB8IG51bGwge1xuICAgIGZvciAoY29uc3QgYmFuZCBvZiBGVVJST1dfQkFORFMpIHtcbiAgICAgIGlmIChNYXRoLmFicyh5TSAtIGJhbmQueUNlbnRlck0pIDw9IGJhbmQuZGVwdGhNICogMC41KSB7XG4gICAgICAgIHJldHVybiBiYW5kO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChrZWVwQ29uY2VwdHMgPSB0cnVlKTogdm9pZCB7XG4gICAgaWYgKCFrZWVwQ29uY2VwdHMpIHtcbiAgICAgIHRoaXMuc2VlbkNvbmNlcHRzLmNsZWFyKCk7XG4gICAgfVxuICAgIHRoaXMucnVubmluZyA9IGZhbHNlO1xuICAgIHRoaXMuY29tcGxldGVkID0gZmFsc2U7XG4gICAgdGhpcy5mb3JjZWRSZXN0QWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5lbGFwc2VkU2VjID0gMDtcbiAgICB0aGlzLndlYXRoZXJDbG9ja1NlYyA9IDA7XG4gICAgdGhpcy5jdXJyZW50UmFpbmZhbGxNbUhyID0gdGhpcy5jb25maWcucmFpbmZhbGxNbUhyO1xuICAgIC8vIEluaXRpYWwgc29pbCBtb2lzdHVyZSByZWZsZWN0cyBiYXNlbGluZSByYWluZmFsbCBzbyBkcnkgc3RhcnRzIG9jaHJlIGFuZCB3ZXQgc3RhcnRzIGRhbXBcbiAgICB0aGlzLnNvaWxNb2lzdHVyZVBjdCA9IE1hdGgubWluKDgyLCAxNiArIHRoaXMuY29uZmlnLnJhaW5mYWxsTW1IciAqIDIuMTUpO1xuICAgIHRoaXMubW9pc3R1cmVTYW1wbGVzU3VtID0gdGhpcy5zb2lsTW9pc3R1cmVQY3Q7XG4gICAgdGhpcy5tb2lzdHVyZVNhbXBsZXNDb3VudCA9IDE7XG4gICAgdGhpcy5wZWFrRmF0aWd1ZVBjdCA9IDA7XG4gICAgdGhpcy5zdGVwU291bmRDb29sZG93biA9IDA7XG4gICAgdGhpcy5jbGFua1NvdW5kQ29vbGRvd24gPSAwO1xuXG4gICAgdGhpcy51bml0cyA9IFtdO1xuICAgIGNvbnN0IHN0YXJ0SGFsZlcgPSBNYXRoLm1pbih0aGlzLmdldENvcnJpZG9ySGFsZldpZHRoQXRZKDEyKSAtIDgsIDM2KTtcbiAgICBjb25zdCBjb2xzID0gNDtcbiAgICBjb25zdCByb3dzID0gMjtcbiAgICBsZXQgaWQgPSAwO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgcm93czsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IGNvbHM7IGMrKykge1xuICAgICAgICBjb25zdCBmcmFjID0gY29scyA+IDEgPyBjIC8gKGNvbHMgLSAxKSAtIDAuNSA6IDA7XG4gICAgICAgIGNvbnN0IHhNID0gZnJhYyAqIHN0YXJ0SGFsZlcgKiAxLjYgKyAociAlIDIgPT09IDAgPyAtMS44IDogMS44KTtcbiAgICAgICAgY29uc3QgeU0gPSAxMiArIHIgKiAxMTtcbiAgICAgICAgdGhpcy51bml0cy5wdXNoKHtcbiAgICAgICAgICBpZDogaWQrKyxcbiAgICAgICAgICB4TSxcbiAgICAgICAgICB5TSxcbiAgICAgICAgICB2eDogMCxcbiAgICAgICAgICB2eTogMCxcbiAgICAgICAgICBzcGVlZE1zOiAwLFxuICAgICAgICAgIGZhdGlndWU6IDAsXG4gICAgICAgICAgcmVzdGluZzogZmFsc2UsXG4gICAgICAgICAgcmVzdFN0b3BzOiAwLFxuICAgICAgICAgIGluRnVycm93OiBmYWxzZSxcbiAgICAgICAgICBtaXJlZEludGVuc2l0eTogMCxcbiAgICAgICAgICBzdGVwQWNjdW06IChpZCAqIDAuMzcpICUgMSxcbiAgICAgICAgICBmaW5pc2hlZDogZmFsc2UsXG4gICAgICAgICAgZmluaXNoVGltZVNlYzogMCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZUNvbmZpZyhwYXJ0aWFsOiBQYXJ0aWFsPFNpbUNvbmZpZz4pOiB2b2lkIHtcbiAgICBjb25zdCBhcm1vckNoYW5nZWQgPSBwYXJ0aWFsLmFybW9yQ2xhc3MgIT09IHVuZGVmaW5lZCAmJiBwYXJ0aWFsLmFybW9yQ2xhc3MgIT09IHRoaXMuY29uZmlnLmFybW9yQ2xhc3M7XG4gICAgdGhpcy5jb25maWcgPSB7IC4uLnRoaXMuY29uZmlnLCAuLi5wYXJ0aWFsIH07XG4gICAgaWYgKGFybW9yQ2hhbmdlZCkge1xuICAgICAgdGhpcy5jb25maWcuYXJtb3JXZWlnaHRLZyA9IEFSTU9SX1NQRUNTW3RoaXMuY29uZmlnLmFybW9yQ2xhc3NdLndlaWdodEtnO1xuICAgIH1cbiAgICBpZiAoIXRoaXMucnVubmluZyAmJiB0aGlzLmVsYXBzZWRTZWMgPT09IDApIHtcbiAgICAgIHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciA9IHRoaXMuY29uZmlnLnJhaW5mYWxsTW1IcjtcbiAgICAgIHRoaXMuc29pbE1vaXN0dXJlUGN0ID0gTWF0aC5taW4oODIsIDE2ICsgdGhpcy5jb25maWcucmFpbmZhbGxNbUhyICogMi4xNSk7XG4gICAgfVxuICAgIC8vIEtlZXAgdW5pdHMgaW5zaWRlIHVwZGF0ZWQgY29ycmlkb3Igd2lkdGhcbiAgICBmb3IgKGNvbnN0IHUgb2YgdGhpcy51bml0cykge1xuICAgICAgY29uc3QgbGltaXQgPSB0aGlzLmdldENvcnJpZG9ySGFsZldpZHRoQXRZKHUueU0pIC0gNDtcbiAgICAgIHUueE0gPSBNYXRoLm1heCgtbGltaXQsIE1hdGgubWluKGxpbWl0LCB1LnhNKSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZUZvcmNlZFJlc3QoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5mb3JjZWRSZXN0QWN0aXZlID0gIXRoaXMuZm9yY2VkUmVzdEFjdGl2ZTtcbiAgICBpZiAodGhpcy5mb3JjZWRSZXN0QWN0aXZlKSB7XG4gICAgICBmb3IgKGNvbnN0IHUgb2YgdGhpcy51bml0cykge1xuICAgICAgICBpZiAoIXUuZmluaXNoZWQgJiYgIXUucmVzdGluZykge1xuICAgICAgICAgIHUucmVzdGluZyA9IHRydWU7XG4gICAgICAgICAgdS5yZXN0U3RvcHMgKz0gMTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBmb3IgKGNvbnN0IHUgb2YgdGhpcy51bml0cykge1xuICAgICAgICBpZiAoIXUuZmluaXNoZWQgJiYgdS5mYXRpZ3VlIDwgOTApIHtcbiAgICAgICAgICB1LnJlc3RpbmcgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdGhpcy5mb3JjZWRSZXN0QWN0aXZlO1xuICB9XG5cbiAgcHVibGljIG1hcmtDb25jZXB0U2VlbihpZDogQ29uY2VwdElkKTogdm9pZCB7XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKGlkKTtcbiAgfVxuXG4gIHB1YmxpYyBoYXNTZWVuQ29uY2VwdChpZDogQ29uY2VwdElkKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuc2VlbkNvbmNlcHRzLmhhcyhpZCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcChyZWFsRHRTZWM6IG51bWJlcik6IFNpbVRpY2tFdmVudHMge1xuICAgIGNvbnN0IGV2ZW50czogU2ltVGlja0V2ZW50cyA9IHtcbiAgICAgIHRyaWdnZXJlZENvbmNlcHRzOiBbXSxcbiAgICAgIHN0ZXBTb3VuZDogZmFsc2UsXG4gICAgICBhcm1vckNsYW5rOiBmYWxzZSxcbiAgICAgIHJlc3RUcmlnZ2VyZWQ6IGZhbHNlLFxuICAgICAgdHJpYWxDb21wbGV0ZWQ6IGZhbHNlLFxuICAgIH07XG5cbiAgICBjb25zdCBjbGFtcGVkUmVhbER0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMC4xLCByZWFsRHRTZWMpKTtcbiAgICB0aGlzLndlYXRoZXJDbG9ja1NlYyArPSBjbGFtcGVkUmVhbER0O1xuXG4gICAgLy8gVXBkYXRlIGxpdmUgcmFpbmZhbGwgZXZlbiB3aGVuIHBhdXNlZCBzbyBwbGF5ZXIgc2VlcyB3ZWF0aGVyIHJlc3BvbmQgdG8gc2xpZGVyc1xuICAgIGlmICh0aGlzLmNvbmZpZy5keW5hbWljUmFpbkN5Y2xlICYmIHRoaXMucnVubmluZykge1xuICAgICAgY29uc3Qgd2F2ZSA9XG4gICAgICAgIE1hdGguc2luKHRoaXMud2VhdGhlckNsb2NrU2VjICogMC4yMikgKiAwLjQ1ICtcbiAgICAgICAgTWF0aC5zaW4odGhpcy53ZWF0aGVyQ2xvY2tTZWMgKiAwLjUxICsgMS4xKSAqIDAuMjUgK1xuICAgICAgICAwLjM7XG4gICAgICBjb25zdCBiYXNlID0gTWF0aC5tYXgoMiwgdGhpcy5jb25maWcucmFpbmZhbGxNbUhyKTtcbiAgICAgIHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMwLCBiYXNlICogKDAuNjUgKyB3YXZlICogMC44NSkpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jdXJyZW50UmFpbmZhbGxNbUhyID0gdGhpcy5jb25maWcucmFpbmZhbGxNbUhyO1xuICAgIH1cblxuICAgIGlmICghdGhpcy5ydW5uaW5nIHx8IHRoaXMuY29tcGxldGVkKSB7XG4gICAgICAvLyBHZW50bHkgZHJpZnQgbW9pc3R1cmUgdG93YXJkIHNsaWRlciBlcXVpbGlicml1bSB3aGlsZSBpZGxlIGJlZm9yZSBsYXVuY2hcbiAgICAgIGlmICghdGhpcy5ydW5uaW5nICYmIHRoaXMuZWxhcHNlZFNlYyA9PT0gMCkge1xuICAgICAgICBjb25zdCB0YXJnZXRNb2lzdHVyZSA9IE1hdGgubWluKDg0LCAxNiArIHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciAqIDIuMTUpO1xuICAgICAgICB0aGlzLnNvaWxNb2lzdHVyZVBjdCArPSAodGFyZ2V0TW9pc3R1cmUgLSB0aGlzLnNvaWxNb2lzdHVyZVBjdCkgKiBNYXRoLm1pbigxLCBjbGFtcGVkUmVhbER0ICogNC41KTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBldmVudHM7XG4gICAgfVxuXG4gICAgY29uc3Qgc2ltRHQgPSBjbGFtcGVkUmVhbER0ICogU0lNX1RJTUVfU0NBTEU7XG4gICAgdGhpcy5lbGFwc2VkU2VjICs9IHNpbUR0O1xuICAgIHRoaXMuc3RlcFNvdW5kQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnN0ZXBTb3VuZENvb2xkb3duIC0gY2xhbXBlZFJlYWxEdCk7XG4gICAgdGhpcy5jbGFua1NvdW5kQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmNsYW5rU291bmRDb29sZG93biAtIGNsYW1wZWRSZWFsRHQpO1xuXG4gICAgLy8gU29pbCBtb2lzdHVyZSBpbnRlZ3JhdGlvbjogY2xheSBhYnNvcmJzIHJhaW4gcXVpY2tseSBhbmQgZHJhaW5zIHZlcnkgc2xvd2x5XG4gICAgY29uc3QgYWJzb3JiUmF0ZSA9IHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciAqIDAuMDExNTsgLy8gJSBwZXIgc2ltIHNlY1xuICAgIGNvbnN0IGRyYWluUmF0ZSA9IHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciA8IDEuNSA/IDAuMDE4IDogMC4wMDQ7XG4gICAgdGhpcy5zb2lsTW9pc3R1cmVQY3QgPSBNYXRoLm1heChcbiAgICAgIDEyLFxuICAgICAgTWF0aC5taW4oOTgsIHRoaXMuc29pbE1vaXN0dXJlUGN0ICsgKGFic29yYlJhdGUgLSBkcmFpblJhdGUpICogc2ltRHQpXG4gICAgKTtcbiAgICB0aGlzLm1vaXN0dXJlU2FtcGxlc1N1bSArPSB0aGlzLnNvaWxNb2lzdHVyZVBjdDtcbiAgICB0aGlzLm1vaXN0dXJlU2FtcGxlc0NvdW50ICs9IDE7XG5cbiAgICBjb25zdCBhcm1vciA9IEFSTU9SX1NQRUNTW3RoaXMuY29uZmlnLmFybW9yQ2xhc3NdO1xuICAgIGNvbnN0IHBhY2UgPSBQQUNFX1NQRUNTW3RoaXMuY29uZmlnLm1hcmNoUGFjZV07XG5cbiAgICBsZXQgYWxsRmluaXNoZWQgPSB0cnVlO1xuICAgIGxldCBhbnlGdXJyb3dNdWQgPSBmYWxzZTtcbiAgICBsZXQgYW55TWlyZWRIZWF2eSA9IGZhbHNlO1xuICAgIGxldCBmcm9udFkgPSAwO1xuXG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMudW5pdHMpIHtcbiAgICAgIGlmICh1LmZpbmlzaGVkKSB7XG4gICAgICAgIGZyb250WSA9IE1hdGgubWF4KGZyb250WSwgdS55TSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgYWxsRmluaXNoZWQgPSBmYWxzZTtcblxuICAgICAgY29uc3QgZnVycm93ID0gdGhpcy5nZXRGdXJyb3dBdFkodS55TSk7XG4gICAgICB1LmluRnVycm93ID0gZnVycm93ICE9PSBudWxsO1xuXG4gICAgICBjb25zdCBlZmZlY3RpdmVNb2lzdHVyZSA9IE1hdGgubWluKFxuICAgICAgICAxMDAsXG4gICAgICAgIHRoaXMuc29pbE1vaXN0dXJlUGN0ICsgKGZ1cnJvdyA/IGZ1cnJvdy5leHRyYU1vaXN0dXJlIDogMClcbiAgICAgICk7XG4gICAgICAvLyBDbGF5IHBsYXN0aWMgbGltaXQgc3RhcnRzIGFyb3VuZCAzOCU7IGFib3ZlIHRoYXQgdmlzY29zaXR5ICYgc3VjdGlvbiBjbGltYiBub25saW5lYXJseVxuICAgICAgY29uc3Qgd2V0bmVzc05vcm0gPSBNYXRoLm1heCgwLCAoZWZmZWN0aXZlTW9pc3R1cmUgLSAyMCkgLyA4MCk7XG4gICAgICBjb25zdCBiYXNlRHJhZyA9IDAuMTYgKyBNYXRoLnBvdyh3ZXRuZXNzTm9ybSwgMS43NSkgKiAyLjE1O1xuICAgICAgY29uc3QgZnVycm93RHJhZyA9IGZ1cnJvdyA/IGZ1cnJvdy5kcmFnQm9udXMgKiB3ZXRuZXNzTm9ybSA6IDA7XG4gICAgICBjb25zdCB1bml0TXVkRHJhZyA9IChiYXNlRHJhZyArIGZ1cnJvd0RyYWcpICogYXJtb3Iuc2lua0ZhY3RvcjtcblxuICAgICAgLy8gQ29ycmlkb3IgYm90dGxlbmVjayBsYXRlcmFsIGNvbXByZXNzaW9uXG4gICAgICBjb25zdCBoYWxmVyA9IHRoaXMuZ2V0Q29ycmlkb3JIYWxmV2lkdGhBdFkodS55TSk7XG4gICAgICBjb25zdCB1c2FibGVIYWxmVyA9IE1hdGgubWF4KDEwLCBoYWxmVyAtIDUpO1xuICAgICAgY29uc3QgY29ycmlkb3JXID0gaGFsZlcgKiAyO1xuICAgICAgY29uc3QgY3Jvd2RpbmdSYXRpbyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICgxMDUgLSBjb3JyaWRvclcpIC8gNjUpKTtcbiAgICAgIGNvbnN0IGJvdHRsZW5lY2tTbG93ZG93biA9IDEgLSBjcm93ZGluZ1JhdGlvICogMC4zNjtcblxuICAgICAgLy8gRmF0aWd1ZSBjaGVjayAmIHN0cmF0ZWdpYyByZXN0XG4gICAgICBpZiAodGhpcy5mb3JjZWRSZXN0QWN0aXZlKSB7XG4gICAgICAgIHUucmVzdGluZyA9IHRydWU7XG4gICAgICB9IGVsc2UgaWYgKCF1LnJlc3RpbmcgJiYgdS5mYXRpZ3VlID49IDkyKSB7XG4gICAgICAgIHUucmVzdGluZyA9IHRydWU7XG4gICAgICAgIHUucmVzdFN0b3BzICs9IDE7XG4gICAgICAgIGV2ZW50cy5yZXN0VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnZmF0aWd1ZScsIGV2ZW50cyk7XG4gICAgICB9IGVsc2UgaWYgKHUucmVzdGluZyAmJiB1LmZhdGlndWUgPD0gNDIpIHtcbiAgICAgICAgdS5yZXN0aW5nID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIGlmICh1LnJlc3RpbmcpIHtcbiAgICAgICAgdS52eCA9IDA7XG4gICAgICAgIHUudnkgPSAwO1xuICAgICAgICB1LnNwZWVkTXMgPSAwO1xuICAgICAgICB1Lm1pcmVkSW50ZW5zaXR5ID0gTWF0aC5tYXgoMCwgdS5taXJlZEludGVuc2l0eSAtIGNsYW1wZWRSZWFsRHQgKiAyKTtcbiAgICAgICAgLy8gUmVjb3ZlcnkgcmF0ZSBpcyBzbG93ZXIgaW4gZGVlcCB3ZXQgbXVkIHRoYW4gb24gZHJ5IGdyb3VuZFxuICAgICAgICBjb25zdCByZWNvdmVyUmF0ZSA9IDEuNjUgLSB3ZXRuZXNzTm9ybSAqIDAuNDU7XG4gICAgICAgIHUuZmF0aWd1ZSA9IE1hdGgubWF4KDAsIHUuZmF0aWd1ZSAtIHJlY292ZXJSYXRlICogc2ltRHQpO1xuICAgICAgICBmcm9udFkgPSBNYXRoLm1heChmcm9udFksIHUueU0pO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gRm9yd2FyZCBzcGVlZCBjYWxjdWxhdGlvblxuICAgICAgY29uc3QgZmF0aWd1ZVBlbmFsdHkgPSAxIC0gTWF0aC5tYXgoMCwgKHUuZmF0aWd1ZSAtIDU1KSAvIDQ1KSAqIDAuMzU7XG4gICAgICBjb25zdCBtdWRGYWN0b3IgPSAxIC8gKDEgKyB1bml0TXVkRHJhZyAqIDAuODUpO1xuICAgICAgY29uc3Qgc3BlZWRNcyA9IE1hdGgubWF4KFxuICAgICAgICAwLjIyLFxuICAgICAgICBhcm1vci5iYXNlU3BlZWRNcyAqIHBhY2Uuc3BlZWRNdWx0ICogbXVkRmFjdG9yICogYm90dGxlbmVja1Nsb3dkb3duICogZmF0aWd1ZVBlbmFsdHlcbiAgICAgICk7XG5cbiAgICAgIC8vIFN0ZWVyIGdlbnRseSBpbndhcmQgYXMgZm9yZXN0IGVkZ2VzIGNvbnZlcmdlICsgc2xpZ2h0IGxhbmUgc2VwYXJhdGlvblxuICAgICAgY29uc3QgdGFyZ2V0WCA9IE1hdGgubWF4KC11c2FibGVIYWxmVywgTWF0aC5taW4odXNhYmxlSGFsZlcsIHUueE0pKTtcbiAgICAgIGxldCBzdGVlclggPSAodGFyZ2V0WCAtIHUueE0pICogMC4zNTtcbiAgICAgIGZvciAoY29uc3Qgb3RoZXIgb2YgdGhpcy51bml0cykge1xuICAgICAgICBpZiAob3RoZXIuaWQgPT09IHUuaWQgfHwgb3RoZXIuZmluaXNoZWQpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkeCA9IHUueE0gLSBvdGhlci54TTtcbiAgICAgICAgY29uc3QgZHkgPSB1LnlNIC0gb3RoZXIueU07XG4gICAgICAgIGNvbnN0IGRpc3RTcSA9IGR4ICogZHggKyBkeSAqIGR5O1xuICAgICAgICBpZiAoZGlzdFNxID4gMC4wMSAmJiBkaXN0U3EgPCA1Nikge1xuICAgICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZGlzdFNxKTtcbiAgICAgICAgICBzdGVlclggKz0gKGR4IC8gZGlzdCkgKiAoNy41IC0gZGlzdCkgKiAwLjE0O1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHUudnggPSBNYXRoLm1heCgtMC45LCBNYXRoLm1pbigwLjksIHN0ZWVyWCkpO1xuICAgICAgdS52eSA9IHNwZWVkTXM7XG4gICAgICB1LnNwZWVkTXMgPSBzcGVlZE1zO1xuICAgICAgdS54TSA9IE1hdGgubWF4KC11c2FibGVIYWxmVywgTWF0aC5taW4odXNhYmxlSGFsZlcsIHUueE0gKyB1LnZ4ICogc2ltRHQpKTtcbiAgICAgIHUueU0gKz0gdS52eSAqIHNpbUR0O1xuXG4gICAgICAvLyBNaXJlZCBpbnRlbnNpdHkgKHZpc3VhbCBjdWUgd2hlbiBoZWF2eSBib290cyBkcmFnIGluIHdldCBjbGF5L2Z1cnJvd3MpXG4gICAgICBjb25zdCBtaXJlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICh1bml0TXVkRHJhZyAtIDAuODUpIC8gMS40KSk7XG4gICAgICB1Lm1pcmVkSW50ZW5zaXR5ID0gbWlyZWQ7XG4gICAgICBpZiAodS5pbkZ1cnJvdyAmJiB0aGlzLnNvaWxNb2lzdHVyZVBjdCA+PSAzOCkgYW55RnVycm93TXVkID0gdHJ1ZTtcbiAgICAgIGlmICh0aGlzLmNvbmZpZy5hcm1vckNsYXNzID09PSAnaGVhdnknICYmIG1pcmVkID49IDAuNDUpIGFueU1pcmVkSGVhdnkgPSB0cnVlO1xuXG4gICAgICAvLyBGYXRpZ3VlIGFjY3VtdWxhdGlvblxuICAgICAgY29uc3QgZmF0aWd1ZUdhaW4gPVxuICAgICAgICAoMC4xNiArIHVuaXRNdWREcmFnICogMC4zNCArIGNyb3dkaW5nUmF0aW8gKiAwLjA4KSAqXG4gICAgICAgIGFybW9yLmZhdGlndWVSYXRlICpcbiAgICAgICAgcGFjZS5mYXRpZ3VlTXVsdDtcbiAgICAgIHUuZmF0aWd1ZSA9IE1hdGgubWluKDEwMCwgdS5mYXRpZ3VlICsgZmF0aWd1ZUdhaW4gKiBzaW1EdCk7XG4gICAgICB0aGlzLnBlYWtGYXRpZ3VlUGN0ID0gTWF0aC5tYXgodGhpcy5wZWFrRmF0aWd1ZVBjdCwgdS5mYXRpZ3VlKTtcblxuICAgICAgLy8gU3RlcCBzb3VuZCBwYWNpbmdcbiAgICAgIHUuc3RlcEFjY3VtICs9IHNwZWVkTXMgKiBzaW1EdCAqIDAuMjQ7XG4gICAgICBpZiAodS5zdGVwQWNjdW0gPj0gMSkge1xuICAgICAgICB1LnN0ZXBBY2N1bSAtPSAxO1xuICAgICAgICBpZiAodGhpcy5zdGVwU291bmRDb29sZG93biA8PSAwICYmIHRoaXMuc29pbE1vaXN0dXJlUGN0ID49IDMyKSB7XG4gICAgICAgICAgZXZlbnRzLnN0ZXBTb3VuZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5zdGVwU291bmRDb29sZG93biA9IDAuMzQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuY2xhbmtTb3VuZENvb2xkb3duIDw9IDAgJiYgdGhpcy5jb25maWcuYXJtb3JDbGFzcyAhPT0gJ2xpZ2h0Jykge1xuICAgICAgICAgIGV2ZW50cy5hcm1vckNsYW5rID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmNsYW5rU291bmRDb29sZG93biA9IHRoaXMuY29uZmlnLmFybW9yQ2xhc3MgPT09ICdoZWF2eScgPyAwLjYyIDogMS4wNTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAodS55TSA+PSBGSUVMRF9MRU5HVEhfTSkge1xuICAgICAgICB1LnlNID0gRklFTERfTEVOR1RIX007XG4gICAgICAgIHUuZmluaXNoZWQgPSB0cnVlO1xuICAgICAgICB1LmZpbmlzaFRpbWVTZWMgPSB0aGlzLmVsYXBzZWRTZWM7XG4gICAgICAgIHUudnggPSAwO1xuICAgICAgICB1LnZ5ID0gMDtcbiAgICAgICAgdS5zcGVlZE1zID0gMDtcbiAgICAgIH1cblxuICAgICAgZnJvbnRZID0gTWF0aC5tYXgoZnJvbnRZLCB1LnlNKTtcbiAgICB9XG5cbiAgICAvLyBBdXRvbWF0aWMgSy0xMiBjb25jZXB0IHBvcC11cCB0cmlnZ2Vyc1xuICAgIGlmICh0aGlzLnNvaWxNb2lzdHVyZVBjdCA+PSA1MiAmJiB0aGlzLmVsYXBzZWRTZWMgPj0gMTIpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3Zpc2Nvc2l0eScsIGV2ZW50cyk7XG4gICAgfVxuICAgIGlmIChhbnlGdXJyb3dNdWQpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2Z1cnJvd3MnLCBldmVudHMpO1xuICAgIH1cbiAgICBpZiAoZnJvbnRZID49IDEyMCAmJiB0aGlzLmdldENvcnJpZG9yV2lkdGhBdFkoZnJvbnRZKSA8PSA5OCkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnYm90dGxlbmVjaycsIGV2ZW50cyk7XG4gICAgfVxuICAgIGlmICh0aGlzLmNvbmZpZy5keW5hbWljUmFpbkN5Y2xlICYmIHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciA+PSAxNyAmJiB0aGlzLmVsYXBzZWRTZWMgPj0gNDIpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3JhaW5fY3ljbGUnLCBldmVudHMpO1xuICAgIH1cbiAgICBpZiAoYW55TWlyZWRIZWF2eSAmJiB0aGlzLmVsYXBzZWRTZWMgPj0gMjQpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2FybW9yX2xvYWQnLCBldmVudHMpO1xuICAgIH1cblxuICAgIGlmIChhbGxGaW5pc2hlZCAmJiAhdGhpcy5jb21wbGV0ZWQpIHtcbiAgICAgIHRoaXMuY29tcGxldGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMucnVubmluZyA9IGZhbHNlO1xuICAgICAgZXZlbnRzLnRyaWFsQ29tcGxldGVkID0gdHJ1ZTtcbiAgICB9XG5cbiAgICByZXR1cm4gZXZlbnRzO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ29uY2VwdChpZDogQ29uY2VwdElkLCBldmVudHM6IFNpbVRpY2tFdmVudHMpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2VlbkNvbmNlcHRzLmhhcyhpZCkpIHtcbiAgICAgIHRoaXMuc2VlbkNvbmNlcHRzLmFkZChpZCk7XG4gICAgICBldmVudHMudHJpZ2dlcmVkQ29uY2VwdHMucHVzaChpZCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFRlbGVtZXRyeSgpOiBTaW1UZWxlbWV0cnkge1xuICAgIGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgdGhpcy51bml0cy5sZW5ndGgpO1xuICAgIGxldCB5U3VtID0gMDtcbiAgICBsZXQgc3BlZWRTdW0gPSAwO1xuICAgIGxldCBmYXRpZ3VlU3VtID0gMDtcbiAgICBsZXQgcmVzdGluZ0NvdW50ID0gMDtcbiAgICBsZXQgdG90YWxSZXN0U3RvcHMgPSAwO1xuICAgIGxldCB0cmFwcGVkQ291bnQgPSAwO1xuICAgIGxldCBmcm9udFkgPSAwO1xuXG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMudW5pdHMpIHtcbiAgICAgIHlTdW0gKz0gdS55TTtcbiAgICAgIHNwZWVkU3VtICs9IHUuc3BlZWRNcztcbiAgICAgIGZhdGlndWVTdW0gKz0gdS5mYXRpZ3VlO1xuICAgICAgaWYgKHUucmVzdGluZykgcmVzdGluZ0NvdW50Kys7XG4gICAgICB0b3RhbFJlc3RTdG9wcyArPSB1LnJlc3RTdG9wcztcbiAgICAgIGlmICh1Lm1pcmVkSW50ZW5zaXR5ID49IDAuNCAmJiAhdS5maW5pc2hlZCkgdHJhcHBlZENvdW50Kys7XG4gICAgICBpZiAodS55TSA+IGZyb250WSkgZnJvbnRZID0gdS55TTtcbiAgICB9XG5cbiAgICBjb25zdCBhcm1vciA9IEFSTU9SX1NQRUNTW3RoaXMuY29uZmlnLmFybW9yQ2xhc3NdO1xuICAgIGNvbnN0IHdldG5lc3NOb3JtID0gTWF0aC5tYXgoMCwgKHRoaXMuc29pbE1vaXN0dXJlUGN0IC0gMjApIC8gODApO1xuICAgIGNvbnN0IG11ZERyYWdDb2VmZiA9ICgwLjE2ICsgTWF0aC5wb3cod2V0bmVzc05vcm0sIDEuNzUpICogMi4xNSkgKiBhcm1vci5zaW5rRmFjdG9yO1xuICAgIGNvbnN0IHNvaWxWaXNjb3NpdHlQYVMgPSAwLjYgKyBNYXRoLnBvdyh3ZXRuZXNzTm9ybSwgMi4wKSAqIDE0LjQ7XG4gICAgY29uc3QgY29ycmlkb3JXaWR0aEF0RnJvbnRNID0gdGhpcy5nZXRDb3JyaWRvcldpZHRoQXRZKGZyb250WSk7XG4gICAgY29uc3Qgc291dGhXID0gdGhpcy5nZXRTb3V0aFdpZHRoTSgpO1xuICAgIGNvbnN0IGJvdHRsZW5lY2tDb21wcmVzc2lvblBjdCA9IE1hdGgucm91bmQoKChzb3V0aFcgLSBjb3JyaWRvcldpZHRoQXRGcm9udE0pIC8gc291dGhXKSAqIDEwMCk7XG5cbiAgICBsZXQgcmFpblBoYXNlTGFiZWwgPSAnQ2xlYXIgU2tpZXMnO1xuICAgIGlmICh0aGlzLmN1cnJlbnRSYWluZmFsbE1tSHIgPj0gMjApIHJhaW5QaGFzZUxhYmVsID0gJ0hlYXZ5IERvd25wb3VyJztcbiAgICBlbHNlIGlmICh0aGlzLmN1cnJlbnRSYWluZmFsbE1tSHIgPj0gMTEpIHJhaW5QaGFzZUxhYmVsID0gJ1N0ZWFkeSBBdXR1bW4gUmFpbic7XG4gICAgZWxzZSBpZiAodGhpcy5jdXJyZW50UmFpbmZhbGxNbUhyID49IDMpIHJhaW5QaGFzZUxhYmVsID0gJ0xpZ2h0IERyaXp6bGUnO1xuICAgIGVsc2UgaWYgKHRoaXMuY3VycmVudFJhaW5mYWxsTW1IciA+IDAuMikgcmFpblBoYXNlTGFiZWwgPSAnUGFzc2luZyBNaXN0JztcblxuICAgIGxldCBzb2lsU3RhdGVMYWJlbCA9ICdEcnkgT2NocmUgQ2xheSc7XG4gICAgaWYgKHRoaXMuc29pbE1vaXN0dXJlUGN0ID49IDc1KSBzb2lsU3RhdGVMYWJlbCA9ICdTYXR1cmF0ZWQgU2xhdGUgTWlyZSc7XG4gICAgZWxzZSBpZiAodGhpcy5zb2lsTW9pc3R1cmVQY3QgPj0gNTUpIHNvaWxTdGF0ZUxhYmVsID0gJ0hlYXZ5IFN0aWNreSBDbGF5JztcbiAgICBlbHNlIGlmICh0aGlzLnNvaWxNb2lzdHVyZVBjdCA+PSAzNikgc29pbFN0YXRlTGFiZWwgPSAnRGFtcCBQbG93ZWQgTG9hbSc7XG5cbiAgICByZXR1cm4ge1xuICAgICAgZWxhcHNlZFNlYzogdGhpcy5lbGFwc2VkU2VjLFxuICAgICAgcHJvZ3Jlc3NQY3Q6IE1hdGgubWluKDEwMCwgKHlTdW0gLyBjb3VudCAvIEZJRUxEX0xFTkdUSF9NKSAqIDEwMCksXG4gICAgICBhdmdTcGVlZE1zOiBzcGVlZFN1bSAvIGNvdW50LFxuICAgICAgbXVkRHJhZ0NvZWZmLFxuICAgICAgc29pbE1vaXN0dXJlUGN0OiB0aGlzLnNvaWxNb2lzdHVyZVBjdCxcbiAgICAgIHNvaWxWaXNjb3NpdHlQYVMsXG4gICAgICByYWluZmFsbE1tSHI6IHRoaXMuY3VycmVudFJhaW5mYWxsTW1IcixcbiAgICAgIHJhaW5QaGFzZUxhYmVsLFxuICAgICAgc29pbFN0YXRlTGFiZWwsXG4gICAgICBhdmdGYXRpZ3VlUGN0OiBmYXRpZ3VlU3VtIC8gY291bnQsXG4gICAgICBwZWFrRmF0aWd1ZVBjdDogdGhpcy5wZWFrRmF0aWd1ZVBjdCxcbiAgICAgIHJlc3RpbmdDb3VudCxcbiAgICAgIHRvdGFsUmVzdFN0b3BzLFxuICAgICAgdHJhcHBlZENvdW50LFxuICAgICAgY29ycmlkb3JXaWR0aEF0RnJvbnRNLFxuICAgICAgYm90dGxlbmVja0NvbXByZXNzaW9uUGN0LFxuICAgICAgcnVubmluZzogdGhpcy5ydW5uaW5nLFxuICAgICAgZm9yY2VkUmVzdEFjdGl2ZTogdGhpcy5mb3JjZWRSZXN0QWN0aXZlLFxuICAgICAgY29tcGxldGVkOiB0aGlzLmNvbXBsZXRlZCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGdldEF2ZXJhZ2VNb2lzdHVyZVBjdCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLm1vaXN0dXJlU2FtcGxlc1N1bSAvIE1hdGgubWF4KDEsIHRoaXMubW9pc3R1cmVTYW1wbGVzQ291bnQpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQVJNT1JfU1BFQ1MgfSBmcm9tICcuLi9lZHVDb250ZW50JztcbmltcG9ydCB7IEZJRUxEX0xFTkdUSF9NLCBGVVJST1dfQkFORFMsIFRlcnJhaW5QaHlzaWNzU2ltIH0gZnJvbSAnLi4vcGh5c2ljcyc7XG5cbmludGVyZmFjZSBSYWluRHJvcCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBsZW46IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNwbGFzaFJpcHBsZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgbWF4UmFkaXVzOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBCb290UnV0IHtcbiAgeE06IG51bWJlcjtcbiAgeU06IG51bWJlcjtcbiAgZGVwdGg6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFRlcnJhaW5TY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVGVycmFpblBoeXNpY3NTaW07XG4gIHByaXZhdGUgb25SZWFkeUNiPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIHNvaWxUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgZnVycm93c0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBydXRzR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGdyaWRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdW5pdE92ZXJsYXlHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmFpbkdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIGxlZnRUcmVlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSByaWdodFRyZWVzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIHVuaXRTcHJpdGVzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIG1hcmtlckxhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIGNvcnJpZG9yTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzdGFydExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZmluaXNoTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIHJhaW5Ecm9wczogUmFpbkRyb3BbXSA9IFtdO1xuICBwcml2YXRlIHNwbGFzaGVzOiBTcGxhc2hSaXBwbGVbXSA9IFtdO1xuICBwcml2YXRlIGJvb3RSdXRzOiBCb290UnV0W10gPSBbXTtcbiAgcHJpdmF0ZSBydXRBY2N1bSA9IDA7XG5cbiAgLy8gUmVzcG9uc2l2ZSB3b3JsZC10by1zY3JlZW4gbWFwcGluZ1xuICBwcml2YXRlIGZpZWxkQ2VudGVyWCA9IDY0MDtcbiAgcHJpdmF0ZSBmaWVsZEJvdHRvbVkgPSA2NTA7XG4gIHByaXZhdGUgZmllbGRUb3BZID0gOTA7XG4gIHByaXZhdGUgcHhQZXJNZXRlciA9IDEuOTtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdUZXJyYWluU2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltKHNpbTogVGVycmFpblBoeXNpY3NTaW0sIG9uUmVhZHk/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vblJlYWR5Q2IgPSBvblJlYWR5O1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzb2lsX3RpbGUnLCAnYXNzZXRzL3Nwcml0ZXMvc29pbF90aWxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZm9yZXN0X2Nhbm9weScsICdhc3NldHMvc3ByaXRlcy9mb3Jlc3RfY2Fub3B5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndW5pdF9saWdodCcsICdhc3NldHMvc3ByaXRlcy91bml0X2xpZ2h0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndW5pdF9tZWRpdW0nLCAnYXNzZXRzL3Nwcml0ZXMvdW5pdF9tZWRpdW0ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd1bml0X2hlYXZ5JywgJ2Fzc2V0cy9zcHJpdGVzL3VuaXRfaGVhdnkucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IGFycmF5cyBjbGVhbmx5IG9uIHNjZW5lIHJlc3RhcnRcbiAgICB0aGlzLmxlZnRUcmVlcyA9IFtdO1xuICAgIHRoaXMucmlnaHRUcmVlcyA9IFtdO1xuICAgIHRoaXMudW5pdFNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLm1hcmtlckxhYmVscyA9IFtdO1xuICAgIHRoaXMucmFpbkRyb3BzID0gW107XG4gICAgdGhpcy5zcGxhc2hlcyA9IFtdO1xuICAgIHRoaXMuYm9vdFJ1dHMgPSBbXTtcblxuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcblxuICAgIC8vIDEuIFRpbGVhYmxlIHBsb3dlZCBjbGF5IHNvaWwgZmllbGRcbiAgICB0aGlzLnNvaWxUaWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSh3aWR0aCAqIDAuNSwgaGVpZ2h0ICogMC41LCB3aWR0aCwgaGVpZ2h0LCAnc29pbF90aWxlJyk7XG4gICAgdGhpcy5zb2lsVGlsZS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIERlZXAgcGxvd2luZyBmdXJyb3dzICsgbXVkIGJvb3QgcnV0cyArIHN1cnZleSBncmlkXG4gICAgdGhpcy5mdXJyb3dzR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnJ1dHNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMuZ3JpZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG5cbiAgICAvLyAzLiBTcXVhZCB1bml0IHNwcml0ZXMgKDggc29sZGllcnMpXG4gICAgY29uc3Qgc3BlYyA9IEFSTU9SX1NQRUNTW3RoaXMuc2ltLmNvbmZpZy5hcm1vckNsYXNzXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2ltLnVuaXRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBzcHIgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCBzcGVjLnNwcml0ZUtleSkuc2V0RGVwdGgoNyk7XG4gICAgICBzcHIuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICAgIHRoaXMudW5pdFNwcml0ZXMucHVzaChzcHIpO1xuICAgIH1cblxuICAgIHRoaXMudW5pdE92ZXJsYXlHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuXG4gICAgLy8gNC4gQ29udmVyZ2luZyBmb3Jlc3QgY2Fub3B5IHNwcml0ZXMgYWxvbmcgbGVmdCAmIHJpZ2h0IGZsYW5rcyAoMiByb3dzIGRlZXAgcGVyIHNpZGUpXG4gICAgY29uc3QgdHJlZVJvd3MgPSAxMTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRyZWVSb3dzICogMjsgaSsrKSB7XG4gICAgICBjb25zdCBsdCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdmb3Jlc3RfY2Fub3B5Jykuc2V0RGVwdGgoOSk7XG4gICAgICBjb25zdCBydCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdmb3Jlc3RfY2Fub3B5Jykuc2V0RGVwdGgoOSk7XG4gICAgICBsdC5zZXRBbmdsZSgoaSAqIDQ3KSAlIDM2MCk7XG4gICAgICBydC5zZXRBbmdsZSgoaSAqIDczICsgOTApICUgMzYwKTtcbiAgICAgIHRoaXMubGVmdFRyZWVzLnB1c2gobHQpO1xuICAgICAgdGhpcy5yaWdodFRyZWVzLnB1c2gocnQpO1xuICAgIH1cblxuICAgIC8vIDUuIENhcnRvZ3JhcGhpYyBzdXJ2ZXkgbGFiZWxzXG4gICAgY29uc3QgbGFiZWxTdHlsZTogUGhhc2VyLlR5cGVzLkdhbWVPYmplY3RzLlRleHQuVGV4dFN0eWxlID0ge1xuICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYUxhYiwgc2Fucy1zZXJpZicsXG4gICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgY29sb3I6ICcjZjRlZmU2JyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjAsIDI3LCAzNywgMC43OCknLFxuICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgfTtcblxuICAgIGZvciAobGV0IG0gPSA1MDsgbSA8PSAyNTA7IG0gKz0gNTApIHtcbiAgICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgYCR7bX1tYCwgbGFiZWxTdHlsZSkuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgxMSk7XG4gICAgICB0aGlzLm1hcmtlckxhYmVscy5wdXNoKHR4dCk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGFydExhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdTT1VUSCBTVEFHSU5HIFx1MDBCNyAwIG0nLCB7XG4gICAgICAgIC4uLmxhYmVsU3R5bGUsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnI2U3Yzk4ZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMSk7XG5cbiAgICB0aGlzLmZpbmlzaExhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdOT1JUSCBSSURHRSBPQkpFQ1RJVkUgXHUwMEI3IDMwMCBtJywge1xuICAgICAgICAuLi5sYWJlbFN0eWxlLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBjb2xvcjogJyM2OGQzOTEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTEpO1xuXG4gICAgdGhpcy5jb3JyaWRvckxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdCb3R0bGVuZWNrOiA3NSBtJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhTGFiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjZmVmY2JmJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyMCwgMjcsIDM3LCAwLjg4KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTIpO1xuXG4gICAgLy8gNi4gUmFpbiAmIHB1ZGRsZSBzcGxhc2ggb3ZlcmxheVxuICAgIHRoaXMucmFpbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTQpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTEwOyBpKyspIHtcbiAgICAgIHRoaXMucmFpbkRyb3BzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogd2lkdGgsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBoZWlnaHQsXG4gICAgICAgIGxlbjogMTAgKyBNYXRoLnJhbmRvbSgpICogMTQsXG4gICAgICAgIHNwZWVkOiAzNjAgKyBNYXRoLnJhbmRvbSgpICogMjIwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5sYXlvdXRWaWV3cG9ydCgpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMubGF5b3V0Vmlld3BvcnQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc3luY1Zpc3VhbHMoMC4wMTYpO1xuICAgIHRoaXMub25SZWFkeUNiPy4oKTtcbiAgfVxuXG4gIHB1YmxpYyBjbGVhclJ1dHMoKTogdm9pZCB7XG4gICAgdGhpcy5ib290UnV0cyA9IFtdO1xuICAgIHRoaXMucnV0c0dmeD8uY2xlYXIoKTtcbiAgfVxuXG4gIHB1YmxpYyBsYXlvdXRWaWV3cG9ydCgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICB0aGlzLnNvaWxUaWxlLnNldFBvc2l0aW9uKHcgKiAwLjUsIGggKiAwLjUpO1xuICAgIHRoaXMuc29pbFRpbGUuc2V0U2l6ZSh3LCBoKTtcbiAgICB0aGlzLnNvaWxUaWxlLnNldFRpbGVTY2FsZSgwLjMyLCAwLjMyKTtcblxuICAgIC8vIFJlc2VydmUgdmlzdWFsIHNwYWNlIGZvciBIVUQgcGFuZWxzIG9uIGRlc2t0b3AgdnMgbW9iaWxlXG4gICAgY29uc3QgaXNDb21wYWN0ID0gdyA8PSA3NjAgfHwgaCA8PSA0ODA7XG4gICAgY29uc3QgbGVmdEluc2V0ID0gaXNDb21wYWN0ID8gMTIgOiB3IDw9IDk0MCA/IDI2NCA6IDMwNjtcbiAgICBjb25zdCByaWdodEluc2V0ID0gaXNDb21wYWN0ID8gMTM4IDogdyA8PSA5NDAgPyAxNTYgOiAxODI7XG4gICAgY29uc3QgdG9wSW5zZXQgPSBpc0NvbXBhY3QgPyA3NCA6IDkyO1xuICAgIGNvbnN0IGJvdHRvbUluc2V0ID0gaXNDb21wYWN0ID8gNjIgOiAzNjtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDIwMCwgdyAtIGxlZnRJbnNldCAtIHJpZ2h0SW5zZXQpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDIwMCwgaCAtIHRvcEluc2V0IC0gYm90dG9tSW5zZXQpO1xuXG4gICAgdGhpcy5maWVsZENlbnRlclggPSBsZWZ0SW5zZXQgKyBhdmFpbFcgKiAwLjU7XG4gICAgdGhpcy5maWVsZFRvcFkgPSB0b3BJbnNldCArIDE2O1xuICAgIHRoaXMuZmllbGRCb3R0b21ZID0gaCAtIGJvdHRvbUluc2V0IC0gMTY7XG5cbiAgICAvLyBGaXQgMzAwbSB2ZXJ0aWNhbGx5IGFuZCB+MjEwbSBob3Jpem9udGFsbHkgaW5zaWRlIGF2YWlsYWJsZSBwbGF5ZmllbGRcbiAgICBjb25zdCBweFBlck1ZID0gKHRoaXMuZmllbGRCb3R0b21ZIC0gdGhpcy5maWVsZFRvcFkpIC8gRklFTERfTEVOR1RIX007XG4gICAgY29uc3QgcHhQZXJNWCA9IGF2YWlsVyAvIDIxMDtcbiAgICB0aGlzLnB4UGVyTWV0ZXIgPSBNYXRoLm1heCgwLjcyLCBNYXRoLm1pbihweFBlck1ZLCBweFBlck1YKSk7XG5cbiAgICBjb25zdCByZW5kZXJlZEggPSBGSUVMRF9MRU5HVEhfTSAqIHRoaXMucHhQZXJNZXRlcjtcbiAgICBjb25zdCBtaWRZID0gKHRoaXMuZmllbGRUb3BZICsgdGhpcy5maWVsZEJvdHRvbVkpICogMC41O1xuICAgIHRoaXMuZmllbGRUb3BZID0gbWlkWSAtIHJlbmRlcmVkSCAqIDAuNTtcbiAgICB0aGlzLmZpZWxkQm90dG9tWSA9IG1pZFkgKyByZW5kZXJlZEggKiAwLjU7XG4gIH1cblxuICBwcml2YXRlIHdvcmxkVG9TY3JlZW4oeE06IG51bWJlciwgeU06IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMuZmllbGRDZW50ZXJYICsgeE0gKiB0aGlzLnB4UGVyTWV0ZXIsXG4gICAgICB5OiB0aGlzLmZpZWxkQm90dG9tWSAtIHlNICogdGhpcy5weFBlck1ldGVyLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGxlcnBDb2xvcihjMTogbnVtYmVyLCBjMjogbnVtYmVyLCB0OiBudW1iZXIpOiBudW1iZXIge1xuICAgIGNvbnN0IGNsYW1wVCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHQpKTtcbiAgICBjb25zdCByMSA9IChjMSA+PiAxNikgJiAweGZmO1xuICAgIGNvbnN0IGcxID0gKGMxID4+IDgpICYgMHhmZjtcbiAgICBjb25zdCBiMSA9IGMxICYgMHhmZjtcbiAgICBjb25zdCByMiA9IChjMiA+PiAxNikgJiAweGZmO1xuICAgIGNvbnN0IGcyID0gKGMyID4+IDgpICYgMHhmZjtcbiAgICBjb25zdCBiMiA9IGMyICYgMHhmZjtcbiAgICBjb25zdCByID0gTWF0aC5yb3VuZChyMSArIChyMiAtIHIxKSAqIGNsYW1wVCk7XG4gICAgY29uc3QgZyA9IE1hdGgucm91bmQoZzEgKyAoZzIgLSBnMSkgKiBjbGFtcFQpO1xuICAgIGNvbnN0IGIgPSBNYXRoLnJvdW5kKGIxICsgKGIyIC0gYjEpICogY2xhbXBUKTtcbiAgICByZXR1cm4gKHIgPDwgMTYpIHwgKGcgPDwgOCkgfCBiO1xuICB9XG5cbiAgcHVibGljIHN5bmNWaXN1YWxzKGR0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc29pbFRpbGUgfHwgIXRoaXMuc2ltKSByZXR1cm47XG5cbiAgICBjb25zdCB0ZWwgPSB0aGlzLnNpbS5nZXRUZWxlbWV0cnkoKTtcbiAgICBjb25zdCBtb2lzdHVyZVQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAodGVsLnNvaWxNb2lzdHVyZVBjdCAtIDE1KSAvIDgwKSk7XG5cbiAgICAvLyAxLiBEeW5hbWljIG9jaHJlIC0+IGhlYXZ5IHNsYXRlLWdyYXkgc29pbCBjb2xvciBzaGlmdFxuICAgIGxldCBzb2lsVGludDogbnVtYmVyO1xuICAgIGlmIChtb2lzdHVyZVQgPCAwLjUpIHtcbiAgICAgIHNvaWxUaW50ID0gdGhpcy5sZXJwQ29sb3IoMHhkOGIxNjgsIDB4OGU3OTVjLCBtb2lzdHVyZVQgKiAyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc29pbFRpbnQgPSB0aGlzLmxlcnBDb2xvcigweDhlNzk1YywgMHgzYjQ4NTksIChtb2lzdHVyZVQgLSAwLjUpICogMik7XG4gICAgfVxuICAgIHRoaXMuc29pbFRpbGUuc2V0VGludChzb2lsVGludCk7XG5cbiAgICAvLyAyLiBEZWVwIHBsb3dpbmcgZnVycm93cyAoZGFya2VyIHdldCBjbGF5IHRyZW5jaGVzIGFjcm9zcyBjb3JyaWRvcilcbiAgICB0aGlzLmZ1cnJvd3NHZnguY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGJhbmQgb2YgRlVSUk9XX0JBTkRTKSB7XG4gICAgICBjb25zdCB0b3BZID0gYmFuZC55Q2VudGVyTSArIGJhbmQuZGVwdGhNICogMC41O1xuICAgICAgY29uc3QgYm90WSA9IGJhbmQueUNlbnRlck0gLSBiYW5kLmRlcHRoTSAqIDAuNTtcbiAgICAgIGNvbnN0IGh3VG9wID0gdGhpcy5zaW0uZ2V0Q29ycmlkb3JIYWxmV2lkdGhBdFkodG9wWSk7XG4gICAgICBjb25zdCBod0JvdCA9IHRoaXMuc2ltLmdldENvcnJpZG9ySGFsZldpZHRoQXRZKGJvdFkpO1xuXG4gICAgICBjb25zdCBwVEwgPSB0aGlzLndvcmxkVG9TY3JlZW4oLWh3VG9wLCB0b3BZKTtcbiAgICAgIGNvbnN0IHBUUiA9IHRoaXMud29ybGRUb1NjcmVlbihod1RvcCwgdG9wWSk7XG4gICAgICBjb25zdCBwQlIgPSB0aGlzLndvcmxkVG9TY3JlZW4oaHdCb3QsIGJvdFkpO1xuICAgICAgY29uc3QgcEJMID0gdGhpcy53b3JsZFRvU2NyZWVuKC1od0JvdCwgYm90WSk7XG5cbiAgICAgIGNvbnN0IGZ1cnJvd0NvbG9yID0gdGhpcy5sZXJwQ29sb3IoMHg3YzVjMzIsIDB4MjIyYzM4LCBtb2lzdHVyZVQpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmZpbGxTdHlsZShmdXJyb3dDb2xvciwgMC4zNiArIG1vaXN0dXJlVCAqIDAuMzQpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4Lm1vdmVUbyhwVEwueCwgcFRMLnkpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmxpbmVUbyhwVFIueCwgcFRSLnkpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmxpbmVUbyhwQlIueCwgcEJSLnkpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmxpbmVUbyhwQkwueCwgcEJMLnkpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmNsb3NlUGF0aCgpO1xuICAgICAgdGhpcy5mdXJyb3dzR2Z4LmZpbGxQYXRoKCk7XG5cbiAgICAgIC8vIFBhcmFsbGVsIHBsb3cgdHJlbmNoIGxpbmVzICsgd2V0IHB1ZGRsZSBzaGVlblxuICAgICAgY29uc3QgbGluZXMgPSA0O1xuICAgICAgZm9yIChsZXQgbCA9IDE7IGwgPD0gbGluZXM7IGwrKykge1xuICAgICAgICBjb25zdCBmcmFjID0gbCAvIChsaW5lcyArIDEpO1xuICAgICAgICBjb25zdCB5TSA9IGJvdFkgKyBiYW5kLmRlcHRoTSAqIGZyYWM7XG4gICAgICAgIGNvbnN0IGh3ID0gdGhpcy5zaW0uZ2V0Q29ycmlkb3JIYWxmV2lkdGhBdFkoeU0pIC0gMjtcbiAgICAgICAgY29uc3QgYSA9IHRoaXMud29ybGRUb1NjcmVlbigtaHcsIHlNKTtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMud29ybGRUb1NjcmVlbihodywgeU0pO1xuICAgICAgICB0aGlzLmZ1cnJvd3NHZngubGluZVN0eWxlKDEuNSwgMHgxYTIwMmMsIDAuMzIgKyBtb2lzdHVyZVQgKiAwLjI1KTtcbiAgICAgICAgdGhpcy5mdXJyb3dzR2Z4LmxpbmVCZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG4gICAgICAgIGlmIChtb2lzdHVyZVQgPiAwLjM4KSB7XG4gICAgICAgICAgdGhpcy5mdXJyb3dzR2Z4LmxpbmVTdHlsZSgxLCAweDkwY2RmNCwgKG1vaXN0dXJlVCAtIDAuMzUpICogMC4zNSk7XG4gICAgICAgICAgdGhpcy5mdXJyb3dzR2Z4LmxpbmVCZXR3ZWVuKGEueCArIDYsIGEueSArIDEuNSwgYi54IC0gNiwgYi55ICsgMS41KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIE11ZCBib290IHJ1dHMgbGVmdCBiZWhpbmQgYWR2YW5jaW5nIHNvbGRpZXJzXG4gICAgaWYgKHRoaXMuc2ltLnJ1bm5pbmcgJiYgdGVsLnNvaWxNb2lzdHVyZVBjdCA+PSAyOCkge1xuICAgICAgdGhpcy5ydXRBY2N1bSArPSBkdFNlYztcbiAgICAgIGlmICh0aGlzLnJ1dEFjY3VtID49IDAuMjIpIHtcbiAgICAgICAgdGhpcy5ydXRBY2N1bSA9IDA7XG4gICAgICAgIGZvciAoY29uc3QgdSBvZiB0aGlzLnNpbS51bml0cykge1xuICAgICAgICAgIGlmICghdS5maW5pc2hlZCAmJiAhdS5yZXN0aW5nICYmIHUuc3BlZWRNcyA+IDAuMSkge1xuICAgICAgICAgICAgdGhpcy5ib290UnV0cy5wdXNoKHsgeE06IHUueE0sIHlNOiB1LnlNLCBkZXB0aDogMC4zNSArIG1vaXN0dXJlVCAqIDAuNTUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmJvb3RSdXRzLmxlbmd0aCA+IDI2MCkge1xuICAgICAgICAgIHRoaXMuYm9vdFJ1dHMuc3BsaWNlKDAsIHRoaXMuYm9vdFJ1dHMubGVuZ3RoIC0gMjYwKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnJ1dHNHZnguY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5ib290UnV0cykge1xuICAgICAgY29uc3QgcCA9IHRoaXMud29ybGRUb1NjcmVlbihyLnhNLCByLnlNKTtcbiAgICAgIHRoaXMucnV0c0dmeC5maWxsU3R5bGUoMHgxYjIyMmMsIHIuZGVwdGggKiAwLjQ1KTtcbiAgICAgIHRoaXMucnV0c0dmeC5maWxsRWxsaXBzZShwLngsIHAueSwgNC41ICogdGhpcy5weFBlck1ldGVyICogMC43NSwgMi41ICogdGhpcy5weFBlck1ldGVyICogMC43NSk7XG4gICAgfVxuXG4gICAgLy8gNC4gU29pbC1tZWNoYW5pY3Mgc3VydmV5IGdyaWQgJiBjb252ZXJnaW5nIHdvb2RsYW5kIGJvdW5kYXJ5IGxpbmVzXG4gICAgdGhpcy5ncmlkR2Z4LmNsZWFyKCk7XG5cbiAgICAvLyBWZXJ0aWNhbCBncmlkIGxpbmVzIGluc2lkZSBjb3JyaWRvclxuICAgIGZvciAobGV0IHhNID0gLTc1OyB4TSA8PSA3NTsgeE0gKz0gMjUpIHtcbiAgICAgIHRoaXMuZ3JpZEdmeC5saW5lU3R5bGUoMSwgMHhmNGVmZTYsIHhNID09PSAwID8gMC4xOCA6IDAuMDkpO1xuICAgICAgY29uc3QgcDEgPSB0aGlzLndvcmxkVG9TY3JlZW4oeE0sIDApO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLndvcmxkVG9TY3JlZW4oeE0sIEZJRUxEX0xFTkdUSF9NKTtcbiAgICAgIHRoaXMuZ3JpZEdmeC5saW5lQmV0d2VlbihwMS54LCBwMS55LCBwMi54LCBwMi55KTtcbiAgICB9XG5cbiAgICAvLyBIb3Jpem9udGFsIDUwbSBzdXJ2ZXkgbWFya2Vyc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYXJrZXJMYWJlbHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSAoaSArIDEpICogNTA7XG4gICAgICBjb25zdCBodyA9IHRoaXMuc2ltLmdldENvcnJpZG9ySGFsZldpZHRoQXRZKG0pO1xuICAgICAgY29uc3QgbGVmdCA9IHRoaXMud29ybGRUb1NjcmVlbigtaHcsIG0pO1xuICAgICAgY29uc3QgcmlnaHQgPSB0aGlzLndvcmxkVG9TY3JlZW4oaHcsIG0pO1xuICAgICAgdGhpcy5ncmlkR2Z4LmxpbmVTdHlsZSgxLCAweGY0ZWZlNiwgMC4yMik7XG4gICAgICB0aGlzLmdyaWRHZngubGluZUJldHdlZW4obGVmdC54LCBsZWZ0LnksIHJpZ2h0LngsIHJpZ2h0LnkpO1xuICAgICAgdGhpcy5tYXJrZXJMYWJlbHNbaV0uc2V0UG9zaXRpb24ocmlnaHQueCAtIDI0LCBsZWZ0LnkgLSAxMCk7XG4gICAgfVxuXG4gICAgLy8gU3RhcnQgKDBtKSBhbmQgRmluaXNoICgzMDBtKSBsaW5lc1xuICAgIGNvbnN0IHNIdyA9IHRoaXMuc2ltLmdldENvcnJpZG9ySGFsZldpZHRoQXRZKDApO1xuICAgIGNvbnN0IHNMID0gdGhpcy53b3JsZFRvU2NyZWVuKC1zSHcsIDApO1xuICAgIGNvbnN0IHNSID0gdGhpcy53b3JsZFRvU2NyZWVuKHNIdywgMCk7XG4gICAgdGhpcy5ncmlkR2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZTdjOThmLCAwLjg1KTtcbiAgICB0aGlzLmdyaWRHZngubGluZUJldHdlZW4oc0wueCwgc0wueSwgc1IueCwgc1IueSk7XG4gICAgdGhpcy5zdGFydExhYmVsLnNldFBvc2l0aW9uKHRoaXMuZmllbGRDZW50ZXJYLCBzTC55ICsgMTIpO1xuXG4gICAgY29uc3QgZkh3ID0gdGhpcy5zaW0uZ2V0Q29ycmlkb3JIYWxmV2lkdGhBdFkoRklFTERfTEVOR1RIX00pO1xuICAgIGNvbnN0IGZMID0gdGhpcy53b3JsZFRvU2NyZWVuKC1mSHcsIEZJRUxEX0xFTkdUSF9NKTtcbiAgICBjb25zdCBmUiA9IHRoaXMud29ybGRUb1NjcmVlbihmSHcsIEZJRUxEX0xFTkdUSF9NKTtcbiAgICB0aGlzLmdyaWRHZngubGluZVN0eWxlKDMsIDB4NjhkMzkxLCAwLjkpO1xuICAgIHRoaXMuZ3JpZEdmeC5saW5lQmV0d2VlbihmTC54LCBmTC55LCBmUi54LCBmUi55KTtcbiAgICB0aGlzLmZpbmlzaExhYmVsLnNldFBvc2l0aW9uKHRoaXMuZmllbGRDZW50ZXJYLCBmTC55IC0gMTIpO1xuXG4gICAgLy8gQ29udmVyZ2luZyBmb3Jlc3QgYm91bmRhcnkgbGluZXMgKyBzaGFkZWQgd29vZGxhbmQgYmFja2Ryb3BcbiAgICBjb25zdCBzYW1wbGVzID0gMjQ7XG4gICAgY29uc3QgbGVmdFB0czogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W10gPSBbXTtcbiAgICBjb25zdCByaWdodFB0czogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W10gPSBbXTtcbiAgICBmb3IgKGxldCBzID0gMDsgcyA8PSBzYW1wbGVzOyBzKyspIHtcbiAgICAgIGNvbnN0IHlNID0gKHMgLyBzYW1wbGVzKSAqIEZJRUxEX0xFTkdUSF9NO1xuICAgICAgY29uc3QgaHcgPSB0aGlzLnNpbS5nZXRDb3JyaWRvckhhbGZXaWR0aEF0WSh5TSk7XG4gICAgICBsZWZ0UHRzLnB1c2godGhpcy53b3JsZFRvU2NyZWVuKC1odywgeU0pKTtcbiAgICAgIHJpZ2h0UHRzLnB1c2godGhpcy53b3JsZFRvU2NyZWVuKGh3LCB5TSkpO1xuICAgIH1cblxuICAgIC8vIERhcmsgZm9yZXN0IGZsb29yIHNoYWRlIG91dHNpZGUgYm91bmRhcmllc1xuICAgIHRoaXMuZ3JpZEdmeC5maWxsU3R5bGUoMHgxODIzMWQsIDAuNTgpO1xuICAgIHRoaXMuZ3JpZEdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLmdyaWRHZngubW92ZVRvKDAsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLmdyaWRHZngubGluZVRvKDAsIDApO1xuICAgIHRoaXMuZ3JpZEdmeC5saW5lVG8obGVmdFB0c1tsZWZ0UHRzLmxlbmd0aCAtIDFdLngsIDApO1xuICAgIGZvciAobGV0IGkgPSBsZWZ0UHRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICB0aGlzLmdyaWRHZngubGluZVRvKGxlZnRQdHNbaV0ueCwgbGVmdFB0c1tpXS55KTtcbiAgICB9XG4gICAgdGhpcy5ncmlkR2Z4LmxpbmVUbyhsZWZ0UHRzWzBdLngsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLmdyaWRHZnguY2xvc2VQYXRoKCk7XG4gICAgdGhpcy5ncmlkR2Z4LmZpbGxQYXRoKCk7XG5cbiAgICB0aGlzLmdyaWRHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5ncmlkR2Z4Lm1vdmVUbyh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5ncmlkR2Z4LmxpbmVUbyh0aGlzLnNjYWxlLndpZHRoLCAwKTtcbiAgICB0aGlzLmdyaWRHZngubGluZVRvKHJpZ2h0UHRzW3JpZ2h0UHRzLmxlbmd0aCAtIDFdLngsIDApO1xuICAgIGZvciAobGV0IGkgPSByaWdodFB0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgdGhpcy5ncmlkR2Z4LmxpbmVUbyhyaWdodFB0c1tpXS54LCByaWdodFB0c1tpXS55KTtcbiAgICB9XG4gICAgdGhpcy5ncmlkR2Z4LmxpbmVUbyhyaWdodFB0c1swXS54LCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5ncmlkR2Z4LmNsb3NlUGF0aCgpO1xuICAgIHRoaXMuZ3JpZEdmeC5maWxsUGF0aCgpO1xuXG4gICAgLy8gQ3Jpc3AgY29ycmlkb3IgYm91bmRhcnkgbWFya2VyIGxpbmVzXG4gICAgdGhpcy5ncmlkR2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZTdjOThmLCAwLjc4KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlZnRQdHMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICB0aGlzLmdyaWRHZngubGluZUJldHdlZW4obGVmdFB0c1tpXS54LCBsZWZ0UHRzW2ldLnksIGxlZnRQdHNbaSArIDFdLngsIGxlZnRQdHNbaSArIDFdLnkpO1xuICAgICAgdGhpcy5ncmlkR2Z4LmxpbmVCZXR3ZWVuKHJpZ2h0UHRzW2ldLngsIHJpZ2h0UHRzW2ldLnksIHJpZ2h0UHRzW2kgKyAxXS54LCByaWdodFB0c1tpICsgMV0ueSk7XG4gICAgfVxuXG4gICAgLy8gRHluYW1pYyBCb3R0bGVuZWNrIHdpZHRoIG1lYXN1cmVtZW50IGFycm93IGF0IHkgPSAyNzJtXG4gICAgY29uc3QgYndZID0gMjcyO1xuICAgIGNvbnN0IGJ3SGFsZiA9IHRoaXMuc2ltLmdldENvcnJpZG9ySGFsZldpZHRoQXRZKGJ3WSk7XG4gICAgY29uc3QgYndMID0gdGhpcy53b3JsZFRvU2NyZWVuKC1id0hhbGYgKyAyLCBid1kpO1xuICAgIGNvbnN0IGJ3UiA9IHRoaXMud29ybGRUb1NjcmVlbihid0hhbGYgLSAyLCBid1kpO1xuICAgIHRoaXMuZ3JpZEdmeC5saW5lU3R5bGUoMiwgMHhmZWZjYmYsIDAuODUpO1xuICAgIHRoaXMuZ3JpZEdmeC5saW5lQmV0d2Vlbihid0wueCwgYndMLnksIGJ3Ui54LCBid1IueSk7XG4gICAgLy8gQXJyb3doZWFkc1xuICAgIHRoaXMuZ3JpZEdmeC5saW5lQmV0d2Vlbihid0wueCwgYndMLnksIGJ3TC54ICsgOCwgYndMLnkgLSA1KTtcbiAgICB0aGlzLmdyaWRHZngubGluZUJldHdlZW4oYndMLngsIGJ3TC55LCBid0wueCArIDgsIGJ3TC55ICsgNSk7XG4gICAgdGhpcy5ncmlkR2Z4LmxpbmVCZXR3ZWVuKGJ3Ui54LCBid1IueSwgYndSLnggLSA4LCBid1IueSAtIDUpO1xuICAgIHRoaXMuZ3JpZEdmeC5saW5lQmV0d2Vlbihid1IueCwgYndSLnksIGJ3Ui54IC0gOCwgYndSLnkgKyA1KTtcbiAgICB0aGlzLmNvcnJpZG9yTGFiZWwuc2V0VGV4dChgQm90dGxlbmVjazogJHtNYXRoLnJvdW5kKHRoaXMuc2ltLmNvbmZpZy5jb3JyaWRvcldpZHRoTSl9IG1gKTtcbiAgICB0aGlzLmNvcnJpZG9yTGFiZWwuc2V0UG9zaXRpb24odGhpcy5maWVsZENlbnRlclgsIGJ3TC55IC0gMTYpO1xuXG4gICAgLy8gNS4gUG9zaXRpb24gY29udmVyZ2luZyBmb3Jlc3QgY2Fub3B5IGNsdXN0ZXJzIGFsb25nIGxlZnQgJiByaWdodCB3b29kbGFuZCBlZGdlc1xuICAgIGNvbnN0IHRyZWVSb3dzID0gMTE7XG4gICAgY29uc3QgdHJlZVNjYWxlID0gTWF0aC5tYXgoMC4xNCwgTWF0aC5taW4oMC4yOCwgdGhpcy5weFBlck1ldGVyICogMC4xMzUpKTtcbiAgICBmb3IgKGxldCByb3cgPSAwOyByb3cgPCB0cmVlUm93czsgcm93KyspIHtcbiAgICAgIGNvbnN0IHlNID0gKHJvdyAvICh0cmVlUm93cyAtIDEpKSAqIEZJRUxEX0xFTkdUSF9NO1xuICAgICAgY29uc3QgaHcgPSB0aGlzLnNpbS5nZXRDb3JyaWRvckhhbGZXaWR0aEF0WSh5TSk7XG5cbiAgICAgIC8vIEZyb250IHJvdyBodWdnaW5nIGNvcnJpZG9yIGVkZ2VcbiAgICAgIGNvbnN0IGlkeEEgPSByb3cgKiAyO1xuICAgICAgY29uc3QgaWR4QiA9IHJvdyAqIDIgKyAxO1xuICAgICAgY29uc3Qgaml0dGVyID0gKChyb3cgKiAxNykgJSA3KSAtIDM7XG5cbiAgICAgIGNvbnN0IGxGcm9udCA9IHRoaXMud29ybGRUb1NjcmVlbigtaHcgLSAxOSAtIGppdHRlciwgeU0pO1xuICAgICAgY29uc3QgbEJhY2sgPSB0aGlzLndvcmxkVG9TY3JlZW4oLWh3IC0gNDYgKyBqaXR0ZXIsIHlNICsgNik7XG4gICAgICBjb25zdCByRnJvbnQgPSB0aGlzLndvcmxkVG9TY3JlZW4oaHcgKyAxOSArIGppdHRlciwgeU0pO1xuICAgICAgY29uc3QgckJhY2sgPSB0aGlzLndvcmxkVG9TY3JlZW4oaHcgKyA0NiAtIGppdHRlciwgeU0gKyA2KTtcblxuICAgICAgdGhpcy5sZWZ0VHJlZXNbaWR4QV0uc2V0UG9zaXRpb24obEZyb250LngsIGxGcm9udC55KS5zZXRTY2FsZSh0cmVlU2NhbGUpO1xuICAgICAgdGhpcy5sZWZ0VHJlZXNbaWR4Ql0uc2V0UG9zaXRpb24obEJhY2sueCwgbEJhY2sueSkuc2V0U2NhbGUodHJlZVNjYWxlICogMS4xNSk7XG4gICAgICB0aGlzLnJpZ2h0VHJlZXNbaWR4QV0uc2V0UG9zaXRpb24ockZyb250LngsIHJGcm9udC55KS5zZXRTY2FsZSh0cmVlU2NhbGUpO1xuICAgICAgdGhpcy5yaWdodFRyZWVzW2lkeEJdLnNldFBvc2l0aW9uKHJCYWNrLngsIHJCYWNrLnkpLnNldFNjYWxlKHRyZWVTY2FsZSAqIDEuMTUpO1xuICAgIH1cblxuICAgIC8vIDYuIFNxdWFkIHVuaXRzICsgZmF0aWd1ZSByaW5ncyArIG1pcmVkL3Jlc3QgYmFkZ2VzXG4gICAgY29uc3QgYXJtb3JTcGVjID0gQVJNT1JfU1BFQ1NbdGhpcy5zaW0uY29uZmlnLmFybW9yQ2xhc3NdO1xuICAgIGNvbnN0IHVuaXRTY2FsZSA9IGFybW9yU3BlYy5zcHJpdGVTY2FsZSAqIE1hdGgubWF4KDAuNjIsIE1hdGgubWluKDEuMTgsIHRoaXMucHhQZXJNZXRlciAqIDAuNTYpKTtcbiAgICB0aGlzLnVuaXRPdmVybGF5R2Z4LmNsZWFyKCk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2ltLnVuaXRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCB1ID0gdGhpcy5zaW0udW5pdHNbaV07XG4gICAgICBjb25zdCBzcHIgPSB0aGlzLnVuaXRTcHJpdGVzW2ldO1xuICAgICAgaWYgKCFzcHIpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAoc3ByLnRleHR1cmUua2V5ICE9PSBhcm1vclNwZWMuc3ByaXRlS2V5KSB7XG4gICAgICAgIHNwci5zZXRUZXh0dXJlKGFybW9yU3BlYy5zcHJpdGVLZXkpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwID0gdGhpcy53b3JsZFRvU2NyZWVuKHUueE0sIHUueU0pO1xuICAgICAgY29uc3Qgc3dheSA9ICF1LnJlc3RpbmcgJiYgIXUuZmluaXNoZWQgJiYgdGhpcy5zaW0ucnVubmluZyA/IE1hdGguc2luKHUuc3RlcEFjY3VtICogTWF0aC5QSSAqIDIpICogMy41IDogMDtcblxuICAgICAgc3ByLnNldFBvc2l0aW9uKHAueCwgcC55KTtcbiAgICAgIHNwci5zZXRTY2FsZSh1bml0U2NhbGUpO1xuICAgICAgc3ByLnNldEFuZ2xlKHN3YXkpO1xuXG4gICAgICAvLyBHcm91bmQgY29udGFjdCBzaGFkb3cgLyBtdWQgcHVkZGxlIHJpbmcgdW5kZXIgYm9vdHNcbiAgICAgIHRoaXMudW5pdE92ZXJsYXlHZnguZmlsbFN0eWxlKDB4MGYxNTFkLCAwLjM1ICsgdS5taXJlZEludGVuc2l0eSAqIDAuMyk7XG4gICAgICB0aGlzLnVuaXRPdmVybGF5R2Z4LmZpbGxFbGxpcHNlKHAueCwgcC55ICsgOCwgMjIgKiAodW5pdFNjYWxlIC8gMC4xNyksIDExICogKHVuaXRTY2FsZSAvIDAuMTcpKTtcblxuICAgICAgLy8gT3ZlcmhlYWQgY29tcGFjdCBmYXRpZ3VlIG1ldGVyIGJhclxuICAgICAgY29uc3QgYmFyVyA9IDI0O1xuICAgICAgY29uc3QgYmFySCA9IDQ7XG4gICAgICBjb25zdCBieCA9IHAueCAtIGJhclcgKiAwLjU7XG4gICAgICBjb25zdCBieSA9IHAueSAtIDIwO1xuICAgICAgdGhpcy51bml0T3ZlcmxheUdmeC5maWxsU3R5bGUoMHgxMTE3MjAsIDAuODIpO1xuICAgICAgdGhpcy51bml0T3ZlcmxheUdmeC5maWxsUmVjdChieCAtIDEsIGJ5IC0gMSwgYmFyVyArIDIsIGJhckggKyAyKTtcblxuICAgICAgY29uc3QgZlJhdGlvID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdS5mYXRpZ3VlIC8gMTAwKSk7XG4gICAgICBjb25zdCBmQ29sb3IgPSB1LnJlc3RpbmdcbiAgICAgICAgPyAweDYzYjNlZFxuICAgICAgICA6IGZSYXRpbyA+IDAuNzVcbiAgICAgICAgICA/IDB4ZjU2NTY1XG4gICAgICAgICAgOiBmUmF0aW8gPiAwLjQ1XG4gICAgICAgICAgICA/IDB4ZWQ4OTM2XG4gICAgICAgICAgICA6IDB4NjhkMzkxO1xuICAgICAgdGhpcy51bml0T3ZlcmxheUdmeC5maWxsU3R5bGUoZkNvbG9yLCAxKTtcbiAgICAgIHRoaXMudW5pdE92ZXJsYXlHZnguZmlsbFJlY3QoYngsIGJ5LCBiYXJXICogZlJhdGlvLCBiYXJIKTtcblxuICAgICAgLy8gVmlzdWFsIGhhbG8gaWYgcmVzdGluZyBvciBoZWF2aWx5IG1pcmVkXG4gICAgICBpZiAodS5yZXN0aW5nKSB7XG4gICAgICAgIHRoaXMudW5pdE92ZXJsYXlHZngubGluZVN0eWxlKDIsIDB4NjNiM2VkLCAwLjg1KTtcbiAgICAgICAgdGhpcy51bml0T3ZlcmxheUdmeC5zdHJva2VDaXJjbGUocC54LCBwLnksIDE2KTtcbiAgICAgIH0gZWxzZSBpZiAodS5taXJlZEludGVuc2l0eSA+PSAwLjQ1ICYmICF1LmZpbmlzaGVkKSB7XG4gICAgICAgIHRoaXMudW5pdE92ZXJsYXlHZngubGluZVN0eWxlKDIsIDB4ZWQ4OTM2LCAwLjc1KTtcbiAgICAgICAgdGhpcy51bml0T3ZlcmxheUdmeC5zdHJva2VDaXJjbGUocC54LCBwLnksIDE1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBBbmltYXRlZCBhdXR1bW4gcmFpbiAmIHB1ZGRsZSBzcGxhc2hlc1xuICAgIHRoaXMucmFpbkdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHJhaW5Ob3JtID0gTWF0aC5taW4oMSwgdGVsLnJhaW5mYWxsTW1IciAvIDI4KTtcbiAgICBpZiAocmFpbk5vcm0gPiAwLjAzKSB7XG4gICAgICBjb25zdCBhY3RpdmVEcm9wcyA9IE1hdGguZmxvb3IoMTQgKyByYWluTm9ybSAqICh0aGlzLnJhaW5Ecm9wcy5sZW5ndGggLSAxNCkpO1xuICAgICAgdGhpcy5yYWluR2Z4LmxpbmVTdHlsZSgxLjMsIDB4YmVlM2Y4LCAwLjE4ICsgcmFpbk5vcm0gKiAwLjQyKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYWN0aXZlRHJvcHM7IGkrKykge1xuICAgICAgICBjb25zdCBkID0gdGhpcy5yYWluRHJvcHNbaV07XG4gICAgICAgIGQueCAtPSBkLnNwZWVkICogMC4yMiAqIGR0U2VjO1xuICAgICAgICBkLnkgKz0gZC5zcGVlZCAqIGR0U2VjO1xuICAgICAgICBpZiAoZC55ID4gdGhpcy5zY2FsZS5oZWlnaHQgKyAyMCB8fCBkLnggPCAtMjApIHtcbiAgICAgICAgICBkLnggPSBNYXRoLnJhbmRvbSgpICogKHRoaXMuc2NhbGUud2lkdGggKyA4MCk7XG4gICAgICAgICAgZC55ID0gLTE2IC0gTWF0aC5yYW5kb20oKSAqIDYwO1xuICAgICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgcmFpbk5vcm0gKiAwLjE2ICYmIHRoaXMuc3BsYXNoZXMubGVuZ3RoIDwgMjQpIHtcbiAgICAgICAgICAgIHRoaXMuc3BsYXNoZXMucHVzaCh7XG4gICAgICAgICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiB0aGlzLnNjYWxlLndpZHRoLFxuICAgICAgICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogdGhpcy5zY2FsZS5oZWlnaHQsXG4gICAgICAgICAgICAgIHJhZGl1czogMixcbiAgICAgICAgICAgICAgbWF4UmFkaXVzOiA5ICsgTWF0aC5yYW5kb20oKSAqIDgsXG4gICAgICAgICAgICAgIGFscGhhOiAwLjQ1LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMucmFpbkdmeC5saW5lQmV0d2VlbihkLngsIGQueSwgZC54IC0gZC5sZW4gKiAwLjI1LCBkLnkgKyBkLmxlbik7XG4gICAgICB9XG5cbiAgICAgIC8vIEV4cGFuZGluZyBwdWRkbGUgcmlwcGxlc1xuICAgICAgZm9yIChsZXQgaSA9IHRoaXMuc3BsYXNoZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgY29uc3Qgc3AgPSB0aGlzLnNwbGFzaGVzW2ldO1xuICAgICAgICBzcC5yYWRpdXMgKz0gZHRTZWMgKiAyNDtcbiAgICAgICAgc3AuYWxwaGEgLT0gZHRTZWMgKiAwLjg1O1xuICAgICAgICBpZiAoc3AuYWxwaGEgPD0gMCB8fCBzcC5yYWRpdXMgPj0gc3AubWF4UmFkaXVzKSB7XG4gICAgICAgICAgdGhpcy5zcGxhc2hlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yYWluR2Z4LmxpbmVTdHlsZSgxLCAweGJlZTNmOCwgc3AuYWxwaGEpO1xuICAgICAgICB0aGlzLnJhaW5HZnguc3Ryb2tlRWxsaXBzZShzcC54LCBzcC55LCBzcC5yYWRpdXMgKiAyLCBzcC5yYWRpdXMgKiAxLjEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEFSTU9SX1NQRUNTLCBDT05DRVBUUywgUEFDRV9TUEVDUywgU0NFTkFSSU9fUFJFU0VUUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL2VkdUNvbnRlbnQnO1xuaW1wb3J0IHsgTGFiQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFRlcnJhaW5QaHlzaWNzU2ltIH0gZnJvbSAnLi9waHlzaWNzJztcbmltcG9ydCB7IEFybW9yQ2xhc3MsIENvbmNlcHRJZCwgTWFyY2hQYWNlLCBTaW1UZWxlbWV0cnksIFRyaWFsUmVjb3JkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlDYWxsYmFja3Mge1xuICBvblN0YXJ0TGFiOiAoKSA9PiB2b2lkO1xuICBvblJ1blRvZ2dsZTogKCkgPT4gdm9pZDtcbiAgb25SZXNldDogKCkgPT4gdm9pZDtcbiAgb25SZXN0VG9nZ2xlOiAoKSA9PiB2b2lkO1xuICBvbkNvbmZpZ0NoYW5nZTogKCkgPT4gdm9pZDtcbiAgb25Nb2RhbFN0YXRlQ2hhbmdlOiAoYWN0aXZlTW9kYWw6IHN0cmluZyB8IG51bGwpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBMYWJVSSB7XG4gIHByaXZhdGUgc2ltOiBUZXJyYWluUGh5c2ljc1NpbTtcbiAgcHJpdmF0ZSBhdWRpbzogTGFiQXVkaW87XG4gIHByaXZhdGUgY2I6IFVJQ2FsbGJhY2tzO1xuXG4gIHB1YmxpYyBhY3RpdmVNb2RhbDogc3RyaW5nIHwgbnVsbCA9ICd0aXRsZSc7XG4gIHB1YmxpYyB0dXRvcmlhbFN0ZXAgPSAtMTtcbiAgcHVibGljIHRyaWFsczogVHJpYWxSZWNvcmRbXSA9IFtdO1xuICBwcml2YXRlIGNvbmNlcHRRdWV1ZTogQ29uY2VwdElkW10gPSBbXTtcbiAgcHJpdmF0ZSB3YXNSdW5uaW5nQmVmb3JlTW9kYWwgPSBmYWxzZTtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRHYXVnZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWdhdWdlcycpITtcbiAgcHJpdmF0ZSBsYWJDb250cm9scyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYWItY29udHJvbHMnKSE7XG4gIHByaXZhdGUgZHJhd2VyVG9nZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kcmF3ZXItdG9nZ2xlJykhO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuXG4gIHByaXZhdGUgYnRuUnVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ydW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG11dGVJY29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ211dGUtaWNvbicpITtcblxuICBwcml2YXRlIHNsaWRlclJhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLXJhaW4nKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIGNoa1JhaW5DeWNsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstcmFpbi1jeWNsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgc2xpZGVyQ29ycmlkb3IgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLWNvcnJpZG9yJykgYXMgSFRNTElucHV0RWxlbWVudDtcblxuICBwcml2YXRlIGxibEFybW9yTWFzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtYXJtb3ItbWFzcycpITtcbiAgcHJpdmF0ZSBsYmxSYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC1yYWluJykhO1xuICBwcml2YXRlIGxibENvcnJpZG9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC1jb3JyaWRvcicpITtcbiAgcHJpdmF0ZSBsYmxUcmlhbENvdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC10cmlhbC1jb3VudCcpITtcbiAgcHJpdmF0ZSB0cmlhbExvZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cmlhbC1sb2cnKSE7XG5cbiAgLy8gVGVsZW1ldHJ5IG91dHB1dHNcbiAgcHJpdmF0ZSB2YWxUaW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10aW1lJykhO1xuICBwcml2YXRlIHZhbERyYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRyYWcnKSE7XG4gIHByaXZhdGUgdmFsTW9pc3R1cmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLW1vaXN0dXJlJykhO1xuICBwcml2YXRlIHZhbEZhdGlndWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWZhdGlndWUnKSE7XG4gIHByaXZhdGUgYmFyRmF0aWd1ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItZmF0aWd1ZScpITtcbiAgcHJpdmF0ZSB2YWxDb3JyaWRvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtY29ycmlkb3InKSE7XG5cbiAgcHJpdmF0ZSB2YWxSYWluR2F1Z2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXJhaW4tZ2F1Z2UnKSE7XG4gIHByaXZhdGUgZmlsbFJhaW5HYXVnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmaWxsLXJhaW4tZ2F1Z2UnKSE7XG4gIHByaXZhdGUgdmFsUmFpblN0YXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1yYWluLXN0YXRlJykhO1xuICBwcml2YXRlIHZhbFZpc2NHYXVnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtdmlzYy1nYXVnZScpITtcbiAgcHJpdmF0ZSBmaWxsVmlzY0dhdWdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZpbGwtdmlzYy1nYXVnZScpITtcbiAgcHJpdmF0ZSB2YWxTb2lsU3RhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNvaWwtc3RhdGUnKSE7XG4gIHByaXZhdGUgdmFsUHJvZ3Jlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXByb2dyZXNzJykhO1xuICBwcml2YXRlIGZpbGxQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmaWxsLXByb2dyZXNzJykhO1xuICBwcml2YXRlIHZhbFNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zcGVlZCcpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IFRlcnJhaW5QaHlzaWNzU2ltLCBhdWRpbzogTGFiQXVkaW8sIGNiOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLmNiID0gY2I7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5wb3B1bGF0ZUdsb3NzYXJ5KCk7XG4gICAgdGhpcy5zeW5jQ29udHJvbHNGcm9tQ29uZmlnKCk7XG4gICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgLy8gVGl0bGUgQ1RBXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1sYWInKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5lbnRlckxhYih0cnVlKTtcbiAgICAgIHRoaXMuY2Iub25TdGFydExhYigpO1xuICAgIH0pO1xuXG4gICAgLy8gVHJhbnNwb3J0IGJ1dHRvbnNcbiAgICB0aGlzLmJ0blJ1bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlRHJhd2VyKCk7XG4gICAgICB0aGlzLmNiLm9uUnVuVG9nZ2xlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlSZXN0Q3VlKCk7XG4gICAgICB0aGlzLmNiLm9uUmVzdFRvZ2dsZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXNldCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uUmVzZXQoKTtcbiAgICB9KTtcblxuICAgIC8vIE1vYmlsZSBkcmF3ZXIgdG9nZ2xlXG4gICAgdGhpcy5kcmF3ZXJUb2dnbGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5sYWJDb250cm9scy5jbGFzc0xpc3QudG9nZ2xlKCdkcmF3ZXItb3BlbicpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZHJhd2VyLWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuY2xvc2VEcmF3ZXIoKTtcbiAgICB9KTtcblxuICAgIC8vIE11dGVcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudXBkYXRlTXV0ZUJ1dHRvbigpO1xuICAgIH0pO1xuXG4gICAgLy8gR2xvc3NhcnkgJiBUdXRvcmlhbCBSZXBsYXlcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlT3ZlcmxheU1vZGFsKCdnbG9zc2FyeScpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0b3JpYWwtcmVwbGF5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc3RhcnRUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gUHJlc2V0c1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1wcmVzZXRdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGtleSA9IGJ0bi5kYXRhc2V0LnByZXNldCBhcyAnZHJ5JyB8ICdhZ2luY291cnQnIHwgJ3N0b3JtJztcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgICAgdGhpcy5zaW0udXBkYXRlQ29uZmlnKFNDRU5BUklPX1BSRVNFVFNba2V5XSk7XG4gICAgICAgIHRoaXMuc2ltLnJlc2V0KHRydWUpO1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdbZGF0YS1wcmVzZXRdJykuZm9yRWFjaCgoYikgPT4gYi5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKSk7XG4gICAgICAgIGJ0bi5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICAgICAgdGhpcy5zeW5jQ29udHJvbHNGcm9tQ29uZmlnKCk7XG4gICAgICAgIHRoaXMuY2Iub25SZXNldCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBBcm1vciBzZWxlY3RvclxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hcm1vcl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgYXJtb3JDbGFzcyA9IGJ0bi5kYXRhc2V0LmFybW9yIGFzIEFybW9yQ2xhc3M7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMuc2ltLnVwZGF0ZUNvbmZpZyh7XG4gICAgICAgICAgYXJtb3JDbGFzcyxcbiAgICAgICAgICBhcm1vcldlaWdodEtnOiBBUk1PUl9TUEVDU1thcm1vckNsYXNzXS53ZWlnaHRLZyxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY0NvbnRyb2xzRnJvbUNvbmZpZygpO1xuICAgICAgICB0aGlzLmNiLm9uQ29uZmlnQ2hhbmdlKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFBhY2Ugc2VsZWN0b3JcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtcGFjZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbWFyY2hQYWNlID0gYnRuLmRhdGFzZXQucGFjZSBhcyBNYXJjaFBhY2U7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMuc2ltLnVwZGF0ZUNvbmZpZyh7IG1hcmNoUGFjZSB9KTtcbiAgICAgICAgdGhpcy5zeW5jQ29udHJvbHNGcm9tQ29uZmlnKCk7XG4gICAgICAgIHRoaXMuY2Iub25Db25maWdDaGFuZ2UoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2xpZGVyc1xuICAgIHRoaXMuc2xpZGVyUmFpbi5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgIGNvbnN0IHZhbCA9IE51bWJlcih0aGlzLnNsaWRlclJhaW4udmFsdWUpO1xuICAgICAgdGhpcy5zaW0udXBkYXRlQ29uZmlnKHsgcmFpbmZhbGxNbUhyOiB2YWwgfSk7XG4gICAgICB0aGlzLmxibFJhaW4udGV4dENvbnRlbnQgPSBgJHt2YWx9IG1tL2hgO1xuICAgICAgdGhpcy5jYi5vbkNvbmZpZ0NoYW5nZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jaGtSYWluQ3ljbGUuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnVwZGF0ZUNvbmZpZyh7IGR5bmFtaWNSYWluQ3ljbGU6IHRoaXMuY2hrUmFpbkN5Y2xlLmNoZWNrZWQgfSk7XG4gICAgICB0aGlzLmNiLm9uQ29uZmlnQ2hhbmdlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNsaWRlckNvcnJpZG9yLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgY29uc3QgdmFsID0gTnVtYmVyKHRoaXMuc2xpZGVyQ29ycmlkb3IudmFsdWUpO1xuICAgICAgdGhpcy5zaW0udXBkYXRlQ29uZmlnKHsgY29ycmlkb3JXaWR0aE06IHZhbCB9KTtcbiAgICAgIHRoaXMubGJsQ29ycmlkb3IudGV4dENvbnRlbnQgPSBgJHt2YWx9IG1gO1xuICAgICAgdGhpcy5jYi5vbkNvbmZpZ0NoYW5nZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gVHV0b3JpYWwgV2l6YXJkIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1za2lwJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1wcmV2JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA+IDApIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAtLTtcbiAgICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbFN0ZXAoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1uZXh0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXArKztcbiAgICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbFN0ZXAoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENvbmNlcHQgUG9wLXVwIGJ1dHRvbnNcbiAgICBjb25zdCBkaXNtaXNzQ29uY2VwdCA9ICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlT3ZlcmxheU1vZGFsKCdjb25jZXB0Jyk7XG4gICAgfTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbmNlcHQtb2snKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBkaXNtaXNzQ29uY2VwdCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb25jZXB0LWNsb3NlLXgnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBkaXNtaXNzQ29uY2VwdCk7XG5cbiAgICAvLyBUcmlhbCBTdW1tYXJ5IE1vZGFsIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN1bW1hcnktY2xvc2UteCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlT3ZlcmxheU1vZGFsKCdzdW1tYXJ5Jyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdW1tYXJ5LWFnYWluJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuY2xvc2VPdmVybGF5TW9kYWwoJ3N1bW1hcnknKTtcbiAgICAgIHRoaXMubGFiQ29udHJvbHMuY2xhc3NMaXN0LmFkZCgnZHJhd2VyLW9wZW4nKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN1bW1hcnktcmVydW4nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5jbG9zZU92ZXJsYXlNb2RhbCgnc3VtbWFyeScpO1xuICAgICAgdGhpcy5jYi5vblJlc2V0KCk7XG4gICAgICB0aGlzLmNiLm9uUnVuVG9nZ2xlKCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZW50ZXJMYWIoc2hvd1R1dG9yaWFsOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRHYXVnZXMuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5sYWJDb250cm9scy5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmRyYXdlclRvZ2dsZS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmNiLm9uTW9kYWxTdGF0ZUNoYW5nZShudWxsKTtcblxuICAgIGlmIChzaG93VHV0b3JpYWwpIHtcbiAgICAgIHRoaXMuc3RhcnRUdXRvcmlhbCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGFydFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcbiAgICB0aGlzLnR1dG9yaWFsTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKT8uY2xhc3NMaXN0LmFkZCgnd2l6YXJkLWFjdGl2ZScpO1xuICAgIHRoaXMucmVuZGVyVHV0b3JpYWxTdGVwKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR1dG9yaWFsU3RlcCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBdO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC1iYWRnZScpIS50ZXh0Q29udGVudCA9IGBTVEVQICR7dGhpcy50dXRvcmlhbFN0ZXAgKyAxfSBPRiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtYm9keScpIS50ZXh0Q29udGVudCA9IHN0ZXAuYm9keTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWNhbGxvdXQnKSEudGV4dENvbnRlbnQgPSBzdGVwLmNhbGxvdXQ7XG5cbiAgICBjb25zdCBwcmV2QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtcHJldicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIGNvbnN0IG5leHRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1uZXh0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgcHJldkJ0bi5zdHlsZS52aXNpYmlsaXR5ID0gdGhpcy50dXRvcmlhbFN0ZXAgPT09IDAgPyAnaGlkZGVuJyA6ICd2aXNpYmxlJztcbiAgICBuZXh0QnRuLnRleHRDb250ZW50ID0gdGhpcy50dXRvcmlhbFN0ZXAgPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnU3RhcnQgVGVzdGluZycgOiAnTmV4dCc7XG4gIH1cblxuICBwdWJsaWMgZmluaXNoVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAtMTtcbiAgICB0aGlzLnR1dG9yaWFsTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKT8uY2xhc3NMaXN0LnJlbW92ZSgnd2l6YXJkLWFjdGl2ZScpO1xuICB9XG5cbiAgcHVibGljIHF1ZXVlQ29uY2VwdHMoaWRzOiBDb25jZXB0SWRbXSk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgaWQgb2YgaWRzKSB7XG4gICAgICBpZiAoIXRoaXMuY29uY2VwdFF1ZXVlLmluY2x1ZGVzKGlkKSkge1xuICAgICAgICB0aGlzLmNvbmNlcHRRdWV1ZS5wdXNoKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5mbHVzaENvbmNlcHRRdWV1ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBmbHVzaENvbmNlcHRRdWV1ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVNb2RhbCAhPT0gbnVsbCB8fCB0aGlzLmNvbmNlcHRRdWV1ZS5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBuZXh0SWQgPSB0aGlzLmNvbmNlcHRRdWV1ZS5zaGlmdCgpITtcbiAgICBjb25zdCBlbnRyeSA9IENPTkNFUFRTW25leHRJZF07XG4gICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuXG4gICAgdGhpcy53YXNSdW5uaW5nQmVmb3JlTW9kYWwgPSB0aGlzLnNpbS5ydW5uaW5nO1xuICAgIHRoaXMuc2ltLnJ1bm5pbmcgPSBmYWxzZTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ2NvbmNlcHQnO1xuICAgIHRoaXMuY2Iub25Nb2RhbFN0YXRlQ2hhbmdlKCdjb25jZXB0Jyk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q29uY2VwdENoaW1lKCk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC10YWcnKSEudGV4dENvbnRlbnQgPSBlbnRyeS50YWc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBlbnRyeS50aXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1wbGFpbicpIS50ZXh0Q29udGVudCA9IGVudHJ5LnBsYWluO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWhpc3RvcnknKSEudGV4dENvbnRlbnQgPSBlbnRyeS5oaXN0b3J5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LW1vZGVybicpIS50ZXh0Q29udGVudCA9IGVudHJ5Lm1vZGVybjtcbiAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy53YXNSdW5uaW5nQmVmb3JlTW9kYWwgPSB0aGlzLnNpbS5ydW5uaW5nO1xuICAgIHRoaXMuc2ltLnJ1bm5pbmcgPSBmYWxzZTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ2dsb3NzYXJ5JztcbiAgICB0aGlzLmNiLm9uTW9kYWxTdGF0ZUNoYW5nZSgnZ2xvc3NhcnknKTtcbiAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RyaWFsU3VtbWFyeSh0ZWw6IFNpbVRlbGVtZXRyeSk6IHZvaWQge1xuICAgIGNvbnN0IGFybW9yID0gQVJNT1JfU1BFQ1NbdGhpcy5zaW0uY29uZmlnLmFybW9yQ2xhc3NdO1xuICAgIGNvbnN0IHBhY2UgPSBQQUNFX1NQRUNTW3RoaXMuc2ltLmNvbmZpZy5tYXJjaFBhY2VdO1xuICAgIGNvbnN0IGF2Z01vaXN0dXJlID0gTWF0aC5yb3VuZCh0aGlzLnNpbS5nZXRBdmVyYWdlTW9pc3R1cmVQY3QoKSk7XG5cbiAgICBjb25zdCByZWM6IFRyaWFsUmVjb3JkID0ge1xuICAgICAgaWQ6IHRoaXMudHJpYWxzLmxlbmd0aCArIDEsXG4gICAgICBhcm1vckxhYmVsOiBhcm1vci5sYWJlbCxcbiAgICAgIGFybW9yV2VpZ2h0S2c6IGFybW9yLndlaWdodEtnLFxuICAgICAgYXZnTW9pc3R1cmVQY3Q6IGF2Z01vaXN0dXJlLFxuICAgICAgY29ycmlkb3JXaWR0aE06IE1hdGgucm91bmQodGhpcy5zaW0uY29uZmlnLmNvcnJpZG9yV2lkdGhNKSxcbiAgICAgIHBhY2VMYWJlbDogcGFjZS5sYWJlbCxcbiAgICAgIHRyYW5zaXRUaW1lU2VjOiB0ZWwuZWxhcHNlZFNlYyxcbiAgICAgIHBlYWtGYXRpZ3VlUGN0OiBNYXRoLnJvdW5kKHRlbC5wZWFrRmF0aWd1ZVBjdCksXG4gICAgICByZXN0U3RvcHM6IHRlbC50b3RhbFJlc3RTdG9wcyxcbiAgICB9O1xuICAgIHRoaXMudHJpYWxzLnVuc2hpZnQocmVjKTtcbiAgICB0aGlzLnJlbmRlclRyaWFsTG9nKCk7XG5cbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ3N1bW1hcnknO1xuICAgIHRoaXMuY2Iub25Nb2RhbFN0YXRlQ2hhbmdlKCdzdW1tYXJ5Jyk7XG4gICAgdGhpcy5hdWRpby5wbGF5VHJpYWxDb21wbGV0ZSgpO1xuXG4gICAgY29uc3Qgc3RhdHNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LXN0YXRzJykhO1xuICAgIHN0YXRzRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPlRyYW5zaXQgVGltZSAoMzAwIG0pPC9zcGFuPjxzdHJvbmc+JHt0aGlzLmZvcm1hdFRpbWUocmVjLnRyYW5zaXRUaW1lU2VjKX08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5BdmcgU29pbCBNb2lzdHVyZTwvc3Bhbj48c3Ryb25nPiR7cmVjLmF2Z01vaXN0dXJlUGN0fSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5QZWFrIEZhdGlndWU8L3NwYW4+PHN0cm9uZz4ke3JlYy5wZWFrRmF0aWd1ZVBjdH0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+UmVzdCBTdG9wcyBOZWVkZWQ8L3NwYW4+PHN0cm9uZz4ke3JlYy5yZXN0U3RvcHN9PC9zdHJvbmc+PC9kaXY+XG4gICAgYDtcblxuICAgIGxldCB0YWtlYXdheSA9XG4gICAgICAnR3JlYXQgc3VydmV5ISBDb21wYXJlIHRoaXMgdHJpYWwgYWdhaW5zdCBhIGxpZ2h0ZXIgYXJtb3IgbG9hZCBvciBkcmllciBjbGF5IHRvIHNlZSBob3cgbXVkIHZpc2Nvc2l0eSBjaGFuZ2VzIHRyYW5zaXQgdGltZS4nO1xuICAgIGlmIChyZWMuYXJtb3JXZWlnaHRLZyA+PSAzMCAmJiByZWMuYXZnTW9pc3R1cmVQY3QgPj0gNTUpIHtcbiAgICAgIHRha2Vhd2F5ID1cbiAgICAgICAgJ0p1c3QgbGlrZSBpbiBPY3RvYmVyIDE0MTUsIGhlYXZ5IHBsYXRlIGFybW9yIGluIHNhdHVyYXRlZCBjbGF5IG11bHRpcGxpZWQgYm9vdCBkcmFnIGFuZCBmYXRpZ3VlXHUyMDE0Zm9yY2luZyByZXN0IHN0b3BzIGFuZCBzbG93aW5nIHRoZSBtYXJjaCBkcmFtYXRpY2FsbHkuJztcbiAgICB9IGVsc2UgaWYgKHJlYy5jb3JyaWRvcldpZHRoTSA8PSA1NSkge1xuICAgICAgdGFrZWF3YXkgPVxuICAgICAgICAnTm90aWNlIGhvdyB0aGUgdGlnaHQgZm9yZXN0IGJvdHRsZW5lY2sgc3F1ZWV6ZWQgdGhlIHNxdWFkIHRvZ2V0aGVyLCByZWR1Y2luZyBhdmVyYWdlIHNwZWVkIGV2ZW4gYmV0d2VlbiBwbG93aW5nIGZ1cnJvd3MuJztcbiAgICB9IGVsc2UgaWYgKHJlYy5hdmdNb2lzdHVyZVBjdCA8PSAzMCkge1xuICAgICAgdGFrZWF3YXkgPVxuICAgICAgICAnT24gZmlybSwgZHJ5IG9jaHJlIHNvaWwsIGdyb3VuZCByZXNpc3RhbmNlIHN0YXlzIGxvdyBhbmQgdW5pdHMgY3Jvc3MgdGhlIDMwMC1tZXRlciBjb3JyaWRvciBxdWlja2x5IHdpdGggbWluaW1hbCBleGhhdXN0aW9uLic7XG4gICAgfVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LXRha2Vhd2F5JykhLnRleHRDb250ZW50ID0gdGFrZWF3YXk7XG4gICAgdGhpcy5zdW1tYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgY2xvc2VPdmVybGF5TW9kYWwoa2luZDogJ2NvbmNlcHQnIHwgJ3N1bW1hcnknIHwgJ2dsb3NzYXJ5Jyk6IHZvaWQge1xuICAgIGlmIChraW5kID09PSAnY29uY2VwdCcpIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmIChraW5kID09PSAnc3VtbWFyeScpIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmIChraW5kID09PSAnZ2xvc3NhcnknKSB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmNiLm9uTW9kYWxTdGF0ZUNoYW5nZShudWxsKTtcblxuICAgIGlmIChraW5kID09PSAnY29uY2VwdCcgfHwga2luZCA9PT0gJ2dsb3NzYXJ5Jykge1xuICAgICAgaWYgKHRoaXMud2FzUnVubmluZ0JlZm9yZU1vZGFsICYmICF0aGlzLnNpbS5jb21wbGV0ZWQpIHtcbiAgICAgICAgdGhpcy5zaW0ucnVubmluZyA9IHRydWU7XG4gICAgICB9XG4gICAgICB0aGlzLndhc1J1bm5pbmdCZWZvcmVNb2RhbCA9IGZhbHNlO1xuICAgIH1cblxuICAgIGlmIChraW5kID09PSAnY29uY2VwdCcgJiYgdGhpcy5jb25jZXB0UXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5mbHVzaENvbmNlcHRRdWV1ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBkaXNtaXNzQWxsTW9kYWxzKCk6IHZvaWQge1xuICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICB0aGlzLmNvbmNlcHRRdWV1ZSA9IFtdO1xuICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmNiLm9uTW9kYWxTdGF0ZUNoYW5nZShudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VEcmF3ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5sYWJDb250cm9scy5jbGFzc0xpc3QucmVtb3ZlKCdkcmF3ZXItb3BlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcbiAgICBsaXN0LmlubmVySFRNTCA9IE9iamVjdC52YWx1ZXMoQ09OQ0VQVFMpXG4gICAgICAubWFwKFxuICAgICAgICAoYykgPT4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICAgIDxoND4ke2MudGl0bGV9IDxzbWFsbCBzdHlsZT1cIm9wYWNpdHk6MC43XCI+KCR7Yy50YWd9KTwvc21hbGw+PC9oND5cbiAgICAgICAgICA8cD4ke2MucGxhaW59PC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICAgIClcbiAgICAgIC5qb2luKCcnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHJpYWxMb2coKTogdm9pZCB7XG4gICAgdGhpcy5sYmxUcmlhbENvdW50LnRleHRDb250ZW50ID0gYCR7dGhpcy50cmlhbHMubGVuZ3RofSBzYXZlZGA7XG4gICAgaWYgKHRoaXMudHJpYWxzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgdGhpcy50cmlhbExvZy5pbm5lckhUTUwgPVxuICAgICAgICAnPGRpdiBjbGFzcz1cInRyaWFsLWVtcHR5XCI+UnVuIGEgdGVzdCB0byBsb2cgdHJhbnNpdCB0aW1lICZhbXA7IGZhdGlndWUgZm9yIGNvbXBhcmlzb24uPC9kaXY+JztcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy50cmlhbExvZy5pbm5lckhUTUwgPSB0aGlzLnRyaWFsc1xuICAgICAgLnNsaWNlKDAsIDYpXG4gICAgICAubWFwKFxuICAgICAgICAodCkgPT4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwidHJpYWwtcm93XCI+XG4gICAgICAgICAgPHNwYW4+IyR7dC5pZH0gJHt0LmFybW9yTGFiZWx9IFx1MDBCNyAke3QuYXZnTW9pc3R1cmVQY3R9JSBtdWQgXHUwMEI3ICR7dC5jb3JyaWRvcldpZHRoTX1tPC9zcGFuPlxuICAgICAgICAgIDxzdHJvbmc+JHt0aGlzLmZvcm1hdFRpbWUodC50cmFuc2l0VGltZVNlYyl9PC9zdHJvbmc+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG5cbiAgcHVibGljIHN5bmNDb250cm9sc0Zyb21Db25maWcoKTogdm9pZCB7XG4gICAgY29uc3QgY2ZnID0gdGhpcy5zaW0uY29uZmlnO1xuICAgIHRoaXMubGJsQXJtb3JNYXNzLnRleHRDb250ZW50ID0gYCR7Y2ZnLmFybW9yV2VpZ2h0S2d9IGtnYDtcbiAgICB0aGlzLnNsaWRlclJhaW4udmFsdWUgPSBTdHJpbmcoTWF0aC5yb3VuZChjZmcucmFpbmZhbGxNbUhyKSk7XG4gICAgdGhpcy5sYmxSYWluLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChjZmcucmFpbmZhbGxNbUhyKX0gbW0vaGA7XG4gICAgdGhpcy5jaGtSYWluQ3ljbGUuY2hlY2tlZCA9IGNmZy5keW5hbWljUmFpbkN5Y2xlO1xuICAgIHRoaXMuc2xpZGVyQ29ycmlkb3IudmFsdWUgPSBTdHJpbmcoTWF0aC5yb3VuZChjZmcuY29ycmlkb3JXaWR0aE0pKTtcbiAgICB0aGlzLmxibENvcnJpZG9yLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChjZmcuY29ycmlkb3JXaWR0aE0pfSBtYDtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hcm1vcl0nKS5mb3JFYWNoKChiKSA9PiB7XG4gICAgICBiLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGIuZGF0YXNldC5hcm1vciA9PT0gY2ZnLmFybW9yQ2xhc3MpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1wYWNlXScpLmZvckVhY2goKGIpID0+IHtcbiAgICAgIGIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYi5kYXRhc2V0LnBhY2UgPT09IGNmZy5tYXJjaFBhY2UpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVRlbGVtZXRyeSh0ZWw6IFNpbVRlbGVtZXRyeSk6IHZvaWQge1xuICAgIHRoaXMudmFsVGltZS50ZXh0Q29udGVudCA9IHRoaXMuZm9ybWF0VGltZSh0ZWwuZWxhcHNlZFNlYyk7XG4gICAgdGhpcy52YWxEcmFnLnRleHRDb250ZW50ID0gYCR7dGVsLm11ZERyYWdDb2VmZi50b0ZpeGVkKDIpfXhgO1xuICAgIHRoaXMudmFsTW9pc3R1cmUudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHRlbC5zb2lsTW9pc3R1cmVQY3QpfSVgO1xuICAgIHRoaXMudmFsRmF0aWd1ZS50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQodGVsLmF2Z0ZhdGlndWVQY3QpfSVgO1xuICAgIHRoaXMudmFsQ29ycmlkb3IudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHRlbC5jb3JyaWRvcldpZHRoQXRGcm9udE0pfSBtYDtcblxuICAgIHRoaXMuYmFyRmF0aWd1ZS5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgTWF0aC5yb3VuZCh0ZWwuYXZnRmF0aWd1ZVBjdCkpfSVgO1xuICAgIHRoaXMuYmFyRmF0aWd1ZS5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgdGVsLmF2Z0ZhdGlndWVQY3QgPj0gNzUgPyAnI2Y1NjU2NScgOiB0ZWwuYXZnRmF0aWd1ZVBjdCA+PSA0NSA/ICcjZWQ4OTM2JyA6ICcjNjhkMzkxJztcblxuICAgIC8vIEdhdWdlc1xuICAgIHRoaXMudmFsUmFpbkdhdWdlLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZCh0ZWwucmFpbmZhbGxNbUhyKX0gbW0vaGA7XG4gICAgdGhpcy5maWxsUmFpbkdhdWdlLnN0eWxlLndpZHRoID0gYCR7TWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKCh0ZWwucmFpbmZhbGxNbUhyIC8gMzApICogMTAwKSl9JWA7XG4gICAgdGhpcy52YWxSYWluU3RhdGUudGV4dENvbnRlbnQgPSB0ZWwucmFpblBoYXNlTGFiZWw7XG5cbiAgICB0aGlzLnZhbFZpc2NHYXVnZS50ZXh0Q29udGVudCA9IGAke3RlbC5zb2lsVmlzY29zaXR5UGFTLnRvRml4ZWQoMSl9IFBhXHUwMEI3c2A7XG4gICAgdGhpcy5maWxsVmlzY0dhdWdlLnN0eWxlLndpZHRoID0gYCR7TWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKCh0ZWwuc29pbFZpc2Nvc2l0eVBhUyAvIDE1KSAqIDEwMCkpfSVgO1xuICAgIHRoaXMudmFsU29pbFN0YXRlLnRleHRDb250ZW50ID0gdGVsLnNvaWxTdGF0ZUxhYmVsO1xuXG4gICAgdGhpcy52YWxQcm9ncmVzcy50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQodGVsLnByb2dyZXNzUGN0KX0lYDtcbiAgICB0aGlzLmZpbGxQcm9ncmVzcy5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgTWF0aC5yb3VuZCh0ZWwucHJvZ3Jlc3NQY3QpKX0lYDtcbiAgICB0aGlzLnZhbFNwZWVkLnRleHRDb250ZW50ID1cbiAgICAgIHRlbC5yZXN0aW5nQ291bnQgPiAwICYmIHRlbC5ydW5uaW5nXG4gICAgICAgID8gYFJlc3RpbmcgKCR7dGVsLnJlc3RpbmdDb3VudH0vOClgXG4gICAgICAgIDogYCR7dGVsLmF2Z1NwZWVkTXMudG9GaXhlZCgyKX0gbS9zIGF2Z2A7XG5cbiAgICAvLyBUcmFuc3BvcnQgYnV0dG9uIHN0YXRlc1xuICAgIHRoaXMuYnRuUnVuLnRleHRDb250ZW50ID0gdGVsLmNvbXBsZXRlZFxuICAgICAgPyAnXHUyMUJBIFJ1biBBZ2FpbidcbiAgICAgIDogdGVsLnJ1bm5pbmdcbiAgICAgICAgPyAnXHUyM0Y4IFBhdXNlJ1xuICAgICAgICA6IHRlbC5lbGFwc2VkU2VjID4gMFxuICAgICAgICAgID8gJ1x1MjVCNiBSZXN1bWUnXG4gICAgICAgICAgOiAnXHUyNUI2IFJ1biBUZXN0JztcbiAgICB0aGlzLmJ0blJlc3QuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLXJlc3QnLCB0ZWwuZm9yY2VkUmVzdEFjdGl2ZSk7XG4gICAgdGhpcy5idG5SZXN0LnRleHRDb250ZW50ID0gdGVsLmZvcmNlZFJlc3RBY3RpdmUgPyAnXHUyNUI2IE1hcmNoJyA6ICdcdTIzRjggUmVzdCc7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU11dGVCdXR0b24oKTogdm9pZCB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgICB0aGlzLm11dGVJY29uLmlubmVySFRNTCA9IG11dGVkXG4gICAgICA/ICc8c3ZnIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxNlwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjJcIj48cG9seWdvbiBwb2ludHM9XCIxMSA1IDYgOSAyIDkgMiAxNSA2IDE1IDExIDE5IDExIDVcIi8+PGxpbmUgeDE9XCIyM1wiIHkxPVwiOVwiIHgyPVwiMTdcIiB5Mj1cIjE1XCIvPjxsaW5lIHgxPVwiMTdcIiB5MT1cIjlcIiB4Mj1cIjIzXCIgeTI9XCIxNVwiLz48L3N2Zz4nXG4gICAgICA6ICc8c3ZnIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxNlwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjJcIj48cG9seWdvbiBwb2ludHM9XCIxMSA1IDYgOSAyIDkgMiAxNSA2IDE1IDExIDE5IDExIDVcIi8+PHBhdGggZD1cIk0xNS41NCA4LjQ2YTUgNSAwIDAgMSAwIDcuMDdcIi8+PHBhdGggZD1cIk0xOS4wNyA0LjkzYTEwIDEwIDAgMCAxIDAgMTQuMTRcIi8+PC9zdmc+JztcbiAgICB0aGlzLmJ0bk11dGUuc2V0QXR0cmlidXRlKCdhcmlhLXByZXNzZWQnLCBTdHJpbmcobXV0ZWQpKTtcbiAgfVxuXG4gIHByaXZhdGUgZm9ybWF0VGltZShzZWM6IG51bWJlcik6IHN0cmluZyB7XG4gICAgY29uc3QgcyA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3Ioc2VjKSk7XG4gICAgY29uc3QgbWlucyA9IE1hdGguZmxvb3IocyAvIDYwKTtcbiAgICBjb25zdCByZW0gPSBzICUgNjA7XG4gICAgcmV0dXJuIGAke1N0cmluZyhtaW5zKS5wYWRTdGFydCgyLCAnMCcpfToke1N0cmluZyhyZW0pLnBhZFN0YXJ0KDIsICcwJyl9YDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUM0RG5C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QUFFLEdBQUcsR0FBRyxHQUFHLElBQUksYUFBYSxHQUFHLFNBQVMsRUFBRTtBQUFBLFFBQ2xELFdBQVcsSUFBSSxhQUFhO0FBQUEsUUFDNUIsUUFBUSxFQUFFLEdBQUcsSUFBSSxPQUFPO0FBQUEsUUFDeEIsYUFBYTtBQUFBLFFBQ2IsY0FBYztBQUFBLFFBQ2QsaUJBQWlCO0FBQUEsTUFDbkI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsb0JBQVUsRUFBRTtBQUFBLFFBQ2Q7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04saUJBQVM7QUFDVCxZQUFJLFVBQVU7QUFDZCx5QkFBaUI7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsU0FBUztBQUNQLGlCQUFTO0FBQ1QseUJBQWlCO0FBQUEsTUFDbkI7QUFBQSxNQUNBLFlBQVk7QUFDVixjQUFNLGtCQUFrQjtBQUN4QixpQkFBUztBQUNULFdBQUcsU0FBUyxJQUFJO0FBQ2hCLHlCQUFpQjtBQUFBLE1BQ25CO0FBQUEsTUFDQSxXQUFXO0FBQ1QsWUFBSSxXQUFXLFNBQVM7QUFDdEIsbUJBQVM7QUFDVCxhQUFHLFNBQVMsS0FBSztBQUFBLFFBQ25CO0FBQ0EsV0FBRyxpQkFBaUI7QUFDcEIsWUFBSSxJQUFJLFdBQVc7QUFDakIsY0FBSSxNQUFNLElBQUk7QUFDZCxnQkFBTSxVQUFVO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFVBQVU7QUFDZCx5QkFBaUI7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsYUFBYTtBQUNYLFlBQUksTUFBTSxJQUFJO0FBQ2QsY0FBTSxVQUFVO0FBQ2hCLFdBQUcsZ0JBQWdCLElBQUksYUFBYSxDQUFDO0FBQ3JDLGNBQU0sWUFBWSxLQUFLO0FBQ3ZCLHlCQUFpQjtBQUFBLE1BQ25CO0FBQUEsTUFDQSxVQUFVLFNBQTZCO0FBQ3JDLFlBQUksYUFBYSxPQUFPO0FBQ3hCLFdBQUcsdUJBQXVCO0FBQzFCLFdBQUcsZ0JBQWdCLElBQUksYUFBYSxDQUFDO0FBQ3JDLGNBQU0sWUFBWSxLQUFLO0FBQ3ZCLHlCQUFpQjtBQUFBLE1BQ25CO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxXQUFHLGlCQUFpQjtBQUNwQix5QkFBaUI7QUFBQSxNQUNuQjtBQUFBLElBQ0Y7QUFFQSxxQkFBaUI7QUFBQSxFQUNuQjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
