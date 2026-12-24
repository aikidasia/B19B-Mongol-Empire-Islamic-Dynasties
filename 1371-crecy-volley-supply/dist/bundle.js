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

  // ../tmp/pf-build-phaser-shim-hE9TrY/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-hE9TrY/phaser-global-shim.cjs"(exports, module) {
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
  var CrecyAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    rainSource = null;
    rainGain = null;
    rainBuffer = null;
    rainActive = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.62,
        muteStorageKey: "crecy_volley_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/crecy_bgm.mp3",
        bow_twang: "assets/audio/sfx_bow_twang.wav",
        arrow_whoosh: "assets/audio/sfx_arrow_whoosh.wav",
        impact_armor: "assets/audio/sfx_impact_armor.wav",
        impact_wood: "assets/audio/sfx_impact_wood.wav",
        wagon_supply: "assets/audio/sfx_wagon_supply.wav",
        tent_deploy: "assets/audio/sfx_tent_deploy.wav",
        medal: "assets/audio/sfx_medal.wav",
        ui_click: "assets/audio/sfx_ui_click.wav",
        rain: "assets/audio/sfx_rain.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
      this.ensureRainBufferLoaded();
    }
    async ensureRainBufferLoaded() {
      if (this.rainBuffer || !this.mgr.context) return;
      try {
        const resp = await fetch("assets/audio/sfx_rain.wav");
        if (!resp.ok) return;
        const arr = await resp.arrayBuffer();
        this.rainBuffer = await this.mgr.context.decodeAudioData(arr);
        if (this.rainActive) {
          this.startRainLoop();
        }
      } catch {
      }
    }
    setRainAmbience(active) {
      if (this.rainActive === active) return;
      this.rainActive = active;
      if (active) {
        this.startRainLoop();
      } else {
        this.stopRainLoop();
      }
    }
    startRainLoop() {
      if (!this.mgr.context || !this.mgr.sfxGain || !this.rainBuffer) return;
      if (this.rainSource) return;
      const ctx = this.mgr.context;
      const src = ctx.createBufferSource();
      src.buffer = this.rainBuffer;
      src.loop = true;
      const g = ctx.createGain();
      g.gain.setValueAtTime(1e-3, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.42, ctx.currentTime + 0.8);
      src.connect(g);
      g.connect(this.mgr.sfxGain);
      src.start();
      this.rainSource = src;
      this.rainGain = g;
    }
    stopRainLoop() {
      if (!this.rainSource || !this.rainGain || !this.mgr.context) return;
      const ctx = this.mgr.context;
      const src = this.rainSource;
      const g = this.rainGain;
      this.rainSource = null;
      this.rainGain = null;
      try {
        g.gain.cancelScheduledValues(ctx.currentTime);
        g.gain.setValueAtTime(g.gain.value, ctx.currentTime);
        g.gain.linearRampToValueAtTime(1e-4, ctx.currentTime + 0.45);
        src.stop(ctx.currentTime + 0.5);
      } catch {
      }
    }
    playBowVolley() {
      this.mgr.playSfx("bow_twang", { volume: 0.72, jitter: 0.08 });
      setTimeout(() => {
        this.mgr.playSfx("arrow_whoosh", { volume: 0.45, jitter: 0.1 });
      }, 80);
    }
    playArmorHit() {
      this.mgr.playSfx("impact_armor", { volume: 0.6, jitter: 0.1, minGapMs: 70 });
    }
    playStakeHit() {
      this.mgr.playSfx("impact_wood", { volume: 0.65, jitter: 0.08, minGapMs: 120 });
    }
    playSupplyArrival() {
      this.mgr.playSfx("wagon_supply", { volume: 0.35, jitter: 0.06, minGapMs: 300 });
    }
    playTentDeploy() {
      this.mgr.playSfx("tent_deploy", { volume: 0.75 });
    }
    playMedal() {
      this.mgr.playSfx("medal", { volume: 0.75 });
    }
    playClick() {
      this.mgr.playSfx("ui_click", { volume: 0.45, jitter: 0.05 });
    }
    toggleMute() {
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/CrecyScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/terrain.ts
  var WORLD_WIDTH = 1600;
  var WORLD_HEIGHT = 760;
  var RIDGE_CREST_X = 395;
  var VALLEY_START_X = 710;
  var RIDGE_TOP_Y = 305;
  var VALLEY_FLOOR_Y = 585;
  var WAGON_X = 115;
  var TENT_X = 255;
  var ARCHER_POSITIONS_X = [235, 290, 345];
  var STAKES_X = 430;
  var PX_PER_YARD = 4.4;
  var GRAVITY = 420;
  function getGroundY(x) {
    if (x <= RIDGE_CREST_X) {
      const t = Math.max(0, Math.min(1, x / RIDGE_CREST_X));
      return RIDGE_TOP_Y + 12 * (1 - t);
    }
    if (x < VALLEY_START_X) {
      const t = (x - RIDGE_CREST_X) / (VALLEY_START_X - RIDGE_CREST_X);
      const smooth = 0.5 - 0.5 * Math.cos(t * Math.PI);
      return RIDGE_TOP_Y + (VALLEY_FLOOR_Y - RIDGE_TOP_Y) * smooth;
    }
    const vx = (x - VALLEY_START_X) / (WORLD_WIDTH - VALLEY_START_X);
    return VALLEY_FLOOR_Y + Math.sin(vx * Math.PI * 2.5) * 6;
  }
  function getGroundSlopeAngle(x) {
    const dx = 12;
    const y1 = getGroundY(Math.max(0, x - dx));
    const y2 = getGroundY(Math.min(WORLD_WIDTH, x + dx));
    return Math.atan2(y2 - y1, dx * 2);
  }
  function getLaunchSpeed(drawWeightLb, tensionPct) {
    const clampedTension = Math.max(45, Math.min(100, tensionPct)) / 100;
    const baseSpeed = 240 + drawWeightLb * 3.7;
    return baseSpeed * (0.58 + 0.42 * clampedTension);
  }
  function getWindAccel(windMps) {
    return windMps * 14.5;
  }
  function sampleTrajectory(startX, startY, angleDeg, drawWeightLb, tensionPct, windMps) {
    const speed = getLaunchSpeed(drawWeightLb, tensionPct);
    const rad = angleDeg * Math.PI / 180;
    const vx0 = Math.cos(rad) * speed;
    const vy0 = -Math.sin(rad) * speed;
    const ax = getWindAccel(windMps);
    const points = [];
    const dt = 0.045;
    let landingX = startX;
    let landingY = startY;
    for (let i = 0; i <= 110; i++) {
      const t = i * dt;
      const x = startX + vx0 * t + 0.5 * ax * t * t;
      const y = startY + vy0 * t + 0.5 * GRAVITY * t * t;
      points.push({ x, y });
      if (i > 2 && y >= getGroundY(x)) {
        landingX = x;
        landingY = getGroundY(x);
        break;
      }
      if (x > WORLD_WIDTH + 80) {
        landingX = x;
        landingY = y;
        break;
      }
    }
    const tFlat = 2 * Math.sin(rad) * speed / GRAVITY;
    const flatDistPx = Math.max(0, vx0 * tFlat + 0.5 * ax * tFlat * tFlat);
    const ridgeDistPx = Math.max(0, landingX - startX);
    const rangeYards = Math.round(ridgeDistPx / PX_PER_YARD);
    const flatRangeYards = Math.round(flatDistPx / PX_PER_YARD);
    const ridgeBonusYards = Math.max(0, rangeYards - flatRangeYards);
    return {
      points,
      landingX,
      landingY,
      rangeYards,
      flatRangeYards,
      ridgeBonusYards
    };
  }

  // src/scenes/CrecyScene.ts
  var WAVES = [
    {
      wave: 1,
      title: "Wave 1: Scouting Skirmishers",
      crossbowmen: 4,
      cavalry: 0,
      spawnInterval: 3.1,
      windMps: 0,
      rain: false
    },
    {
      wave: 2,
      title: "Wave 2: Genoese Crossbow Advance",
      crossbowmen: 5,
      cavalry: 2,
      spawnInterval: 2.6,
      windMps: -4.5,
      // Headwind!
      rain: false
    },
    {
      wave: 3,
      title: "Wave 3: First Cavalry Charge",
      crossbowmen: 3,
      cavalry: 5,
      spawnInterval: 2.3,
      windMps: 3.5,
      // Tailwind!
      rain: false
    },
    {
      wave: 4,
      title: "Wave 4: The Cr\xE9cy Squall",
      crossbowmen: 5,
      cavalry: 5,
      spawnInterval: 2.2,
      windMps: -5.5,
      rain: true
    },
    {
      wave: 5,
      title: "Wave 5: Grand Assault on the Ridge",
      crossbowmen: 6,
      cavalry: 7,
      spawnInterval: 1.9,
      windMps: -6.5,
      rain: true
    }
  ];
  var SUPPLY_CONFIG = {
    slow: { interval: 4.8, arrowsPerTrip: 8, label: "Slow" },
    steady: { interval: 2.7, arrowsPerTrip: 12, label: "Steady" },
    surge: { interval: 1.45, arrowsPerTrip: 16, label: "Surge" }
  };
  var CrecyScene = class extends import_phaser.default.Scene {
    audio;
    callbacks;
    // World layers & graphics
    bgImage;
    terrainGfx;
    arcGfx;
    arrowGfx;
    rainGfx;
    supplyGfx;
    labelGroup = [];
    // Static / semi-static world sprites
    wagonSprite;
    tentSprite;
    stakesSprite;
    stakesBarBg;
    stakesBarFill;
    archerSprites = [];
    archerRecoil = [0, 0, 0];
    // Dynamic entities
    enemies = [];
    arrows = [];
    supplyPackets = [];
    rainDrops = [];
    nextEnemyId = 1;
    // Simulation state
    screen = "title";
    paused = false;
    score = 0;
    waveIndex = 0;
    spawnQueue = [];
    spawnTimer = 0;
    waveClearDelay = 0;
    // Player controls & ballistics
    angleDeg = 34;
    drawWeightLb = 105;
    fireCooldown = 0;
    supplyRate = "steady";
    supplySpawnTimer = 0;
    quiverArrows = 48;
    maxQuiverArrows = 72;
    wagonArrows = 12 * 24;
    // 12 sheaves (288 arrows)
    everRanDry = false;
    // Weather & Shelter Tent
    windMps = 0;
    weather = "clear";
    bowstringTension = 100;
    tentUnlocked = false;
    tentActive = false;
    tentTimeLeft = 0;
    tentCooldown = 0;
    usedTentInRain = false;
    // Stakes fortification
    stakesHp = 100;
    stakesMaxHp = 100;
    // Telemetry & Medals
    simTime = 0;
    volleyTimestamps = [];
    // timestamps of individual arrows loosed
    cadencePerMin = 0;
    peakCadence = 0;
    arrowsLoosed = 0;
    arrowsHit = 0;
    enemiesDefeated = 0;
    medals = /* @__PURE__ */ new Set();
    // Educational popups & tutorial
    tutorialStep = 0;
    activePopup = null;
    seenPopups = /* @__PURE__ */ new Set();
    // Input helpers
    isDraggingAim = false;
    cursors;
    spaceKey;
    keyCooldown = 0;
    uiSyncAccum = 0;
    prevGamepadFire = false;
    prevGamepadSupply = false;
    prevGamepadTent = false;
    // Cached trajectory metrics
    ridgeBonusYards = 0;
    predictedRangeYards = 0;
    constructor() {
      super("CrecyScene");
    }
    configure(audio, callbacks) {
      this.audio = audio;
      this.callbacks = callbacks;
    }
    preload() {
      this.load.image("bg_parchment", "assets/backgrounds/crecy_parchment_bg.png");
      this.load.image("archer", "assets/sprites/english_archer.png");
      this.load.image("wagon", "assets/sprites/supply_wagon.png");
      this.load.image("stakes", "assets/sprites/wooden_stakes.png");
      this.load.image("tent", "assets/sprites/shelter_tent.png");
      this.load.image("cavalry", "assets/sprites/enemy_cavalry.png");
      this.load.image("crossbowman", "assets/sprites/enemy_crossbowman.png");
      this.load.image("medal", "assets/sprites/medal_honor.png");
    }
    create() {
      this.cameras.main.setBackgroundColor("#eadbc0");
      this.bgImage = this.add.image(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.45, "bg_parchment");
      this.bgImage.setDisplaySize(WORLD_WIDTH + 120, WORLD_HEIGHT + 120);
      this.bgImage.setDepth(0);
      this.terrainGfx = this.add.graphics().setDepth(2);
      this.drawParchmentTerrainDiagram();
      this.supplyGfx = this.add.graphics().setDepth(5);
      const wagonY = getGroundY(WAGON_X);
      this.wagonSprite = this.add.image(WAGON_X, wagonY + 8, "wagon").setOrigin(0.5, 1).setScale(0.38).setDepth(6);
      const tentY = getGroundY(TENT_X);
      this.tentSprite = this.add.image(TENT_X, tentY + 12, "tent").setOrigin(0.5, 1).setScale(0.52).setDepth(6.5).setVisible(false).setAlpha(0.92);
      this.archerSprites = ARCHER_POSITIONS_X.map((ax) => {
        const ay = getGroundY(ax);
        return this.add.image(ax, ay + 6, "archer").setOrigin(0.5, 1).setScale(0.36).setDepth(7);
      });
      const stakesY = getGroundY(STAKES_X);
      this.stakesSprite = this.add.image(STAKES_X, stakesY + 14, "stakes").setOrigin(0.5, 1).setScale(0.42).setRotation(0.18).setDepth(8);
      this.stakesBarBg = this.add.rectangle(STAKES_X, stakesY - 78, 66, 8, 2891797, 0.78).setDepth(12);
      this.stakesBarFill = this.add.rectangle(STAKES_X - 32, stakesY - 78, 64, 6, 6062166, 1).setOrigin(0, 0.5).setDepth(12.1);
      this.arcGfx = this.add.graphics().setDepth(14);
      this.arrowGfx = this.add.graphics().setDepth(15);
      this.rainGfx = this.add.graphics().setDepth(20);
      this.rainDrops = [];
      for (let i = 0; i < 95; i++) {
        this.rainDrops.push({
          x: Math.random() * WORLD_WIDTH,
          y: Math.random() * WORLD_HEIGHT,
          len: 16 + Math.random() * 16,
          spd: 520 + Math.random() * 220
        });
      }
      this.input.on("pointerdown", (pointer) => {
        this.audio?.unlockAndStartBgm();
        if (this.screen !== "playing" || this.paused || this.activePopup) return;
        this.isDraggingAim = true;
        this.aimFromWorldPoint(pointer.worldX, pointer.worldY);
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDraggingAim || this.screen !== "playing" || this.paused || this.activePopup) return;
        this.aimFromWorldPoint(pointer.worldX, pointer.worldY);
      });
      this.input.on("pointerup", () => {
        this.isDraggingAim = false;
      });
      if (this.input.keyboard) {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE);
      }
      this.scale.on("resize", this.handleResize, this);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.handleResize, this);
      });
      this.handleResize(this.scale.gameSize);
      this.resetStateForScreen("title");
      this.redrawTrajectoryPreview();
      this.emitSnapshot();
    }
    handleResize(gameSize) {
      if (!this.cameras || !this.cameras.main) return;
      const w = Math.max(320, gameSize.width);
      const h = Math.max(240, gameSize.height);
      const cam = this.cameras.main;
      const isPortrait = h > w * 1.05;
      const usableH = isPortrait ? h * 0.66 : h * 0.74;
      const viewSpanW = isPortrait ? 1320 : WORLD_WIDTH;
      const zoomX = w / viewSpanW;
      const zoomY = usableH / (WORLD_HEIGHT - 80);
      const zoom = Math.max(0.28, Math.min(zoomX, zoomY));
      cam.setZoom(zoom);
      const centerX = isPortrait ? 780 : WORLD_WIDTH * 0.5;
      const centerY = isPortrait ? WORLD_HEIGHT * 0.52 : WORLD_HEIGHT * 0.49;
      cam.centerOn(centerX, centerY);
    }
    drawParchmentTerrainDiagram() {
      const g = this.terrainGfx;
      g.clear();
      this.labelGroup.forEach((t) => t.destroy());
      this.labelGroup = [];
      g.lineStyle(1, 9072722, 0.25);
      const elevMarks = [
        { y: VALLEY_FLOOR_Y, label: "0m Valley" },
        { y: VALLEY_FLOOR_Y - 70, label: "+10m" },
        { y: VALLEY_FLOOR_Y - 140, label: "+20m" },
        { y: VALLEY_FLOOR_Y - 210, label: "+30m" },
        { y: RIDGE_TOP_Y, label: "+42m" }
      ];
      for (const mark of elevMarks) {
        g.beginPath();
        g.moveTo(40, mark.y);
        g.lineTo(WORLD_WIDTH - 30, mark.y);
        g.strokePath();
        const lbl = this.add.text(14, mark.y - 8, mark.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          color: "#5c4732",
          fontStyle: "bold"
        }).setDepth(4);
        this.labelGroup.push(lbl);
      }
      g.fillStyle(13152904, 0.78);
      g.beginPath();
      g.moveTo(-400, WORLD_HEIGHT + 260);
      g.lineTo(-400, getGroundY(0));
      for (let x = 0; x <= WORLD_WIDTH; x += 16) {
        g.lineTo(x, getGroundY(x));
      }
      g.lineTo(WORLD_WIDTH + 400, getGroundY(WORLD_WIDTH));
      g.lineTo(WORLD_WIDTH + 400, WORLD_HEIGHT + 260);
      g.closePath();
      g.fillPath();
      g.fillStyle(11572843, 0.48);
      g.beginPath();
      g.moveTo(-400, WORLD_HEIGHT + 260);
      g.lineTo(-400, getGroundY(0) + 46);
      for (let x = 0; x <= WORLD_WIDTH; x += 24) {
        g.lineTo(x, getGroundY(x) + 46);
      }
      g.lineTo(WORLD_WIDTH + 400, getGroundY(WORLD_WIDTH) + 46);
      g.lineTo(WORLD_WIDTH + 400, WORLD_HEIGHT + 260);
      g.closePath();
      g.fillPath();
      g.lineStyle(9, 8163170, 0.65);
      g.beginPath();
      for (let x = 0; x <= WORLD_WIDTH; x += 14) {
        const y = getGroundY(x);
        if (x === 0) g.moveTo(x, y + 3);
        else g.lineTo(x, y + 3);
      }
      g.strokePath();
      g.lineStyle(3, 3877402, 0.92);
      g.beginPath();
      for (let x = 0; x <= WORLD_WIDTH; x += 10) {
        const y = getGroundY(x);
        if (x === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.strokePath();
      g.lineStyle(1.2, 6047280, 0.32);
      for (let x = 360; x <= 740; x += 20) {
        const y = getGroundY(x);
        g.beginPath();
        g.moveTo(x, y + 6);
        g.lineTo(x - 18, y + 38);
        g.strokePath();
      }
      const originX = ARCHER_POSITIONS_X[1];
      for (let yd = 50; yd <= 250; yd += 50) {
        const mx = originX + yd * PX_PER_YARD;
        if (mx > WORLD_WIDTH - 40) break;
        const my = getGroundY(mx);
        g.lineStyle(2, 4863523, 0.75);
        g.beginPath();
        g.moveTo(mx, my);
        g.lineTo(mx, my + 16);
        g.strokePath();
        const lbl = this.add.text(mx, my + 20, `${yd} yd`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "14px",
          color: "#3e2d1c",
          fontStyle: "bold"
        }).setOrigin(0.5, 0).setDepth(4);
        this.labelGroup.push(lbl);
      }
      const annoStyle = {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        color: "#3b2919",
        fontStyle: "bold"
      };
      this.labelGroup.push(
        this.add.text(WAGON_X, getGroundY(WAGON_X) + 22, "Supply Wagon", annoStyle).setOrigin(0.5, 0).setDepth(4),
        this.add.text(290, getGroundY(290) + 22, "English Ridge Line", annoStyle).setOrigin(0.5, 0).setDepth(4),
        this.add.text(STAKES_X - 24, getGroundY(STAKES_X) + 34, "Prepared Stakes", annoStyle).setOrigin(0.5, 0).setDepth(4),
        this.add.text(460, 520, "Steep Ridge Slope\n(Extends Range)", {
          ...annoStyle,
          fontSize: "13px",
          color: "#5a432b",
          align: "center"
        }).setOrigin(0.5, 0).setDepth(4)
      );
    }
    resetStateForScreen(targetScreen) {
      this.enemies.forEach((e) => {
        e.sprite.destroy();
        e.hpBarBg.destroy();
        e.hpBarFill.destroy();
      });
      this.enemies = [];
      this.arrows = [];
      this.supplyPackets = [];
      this.volleyTimestamps = [];
      this.nextEnemyId = 1;
      this.screen = targetScreen;
      this.paused = false;
      this.score = 0;
      this.waveIndex = 0;
      this.spawnQueue = [];
      this.spawnTimer = 1.2;
      this.waveClearDelay = 0;
      this.angleDeg = 34;
      this.drawWeightLb = 105;
      this.fireCooldown = 0;
      this.supplyRate = "steady";
      this.supplySpawnTimer = 1.2;
      this.quiverArrows = 48;
      this.wagonArrows = 12 * 24;
      this.everRanDry = false;
      this.windMps = 0;
      this.weather = "clear";
      this.bowstringTension = 100;
      this.tentUnlocked = false;
      this.tentActive = false;
      this.tentTimeLeft = 0;
      this.tentCooldown = 0;
      this.usedTentInRain = false;
      this.tentSprite?.setVisible(false);
      this.stakesHp = this.stakesMaxHp;
      this.stakesSprite?.setAlpha(1);
      this.updateStakesBar();
      this.simTime = 0;
      this.cadencePerMin = 0;
      this.peakCadence = 0;
      this.arrowsLoosed = 0;
      this.arrowsHit = 0;
      this.enemiesDefeated = 0;
      this.medals.clear();
      this.seenPopups.clear();
      this.activePopup = null;
      this.tutorialStep = targetScreen === "playing" ? 0 : -1;
      this.audio?.setRainAmbience(false);
      this.arrowGfx?.clear();
      this.rainGfx?.clear();
      this.supplyGfx?.clear();
      if (targetScreen === "playing") {
        this.startWave(0);
      }
    }
    startGame() {
      this.audio?.unlockAndStartBgm();
      this.audio?.playClick();
      this.resetStateForScreen("playing");
      this.emitSnapshot();
    }
    restartGame() {
      this.startGame();
    }
    setPaused(p) {
      this.paused = p;
      this.emitSnapshot();
    }
    setAim(angleDeg, drawWeightLb) {
      this.angleDeg = Math.max(12, Math.min(68, Math.round(angleDeg)));
      this.drawWeightLb = Math.max(65, Math.min(140, Math.round(drawWeightLb / 5) * 5));
      this.redrawTrajectoryPreview();
      this.emitSnapshot();
    }
    aimFromWorldPoint(wx, wy) {
      const startX = ARCHER_POSITIONS_X[1];
      const startY = getGroundY(startX) - 48;
      const dx = Math.max(60, wx - startX);
      const dy = startY - wy;
      const rawAngle = Math.atan2(dy + dx * 0.36, dx) * 180 / Math.PI;
      const clampedAngle = Math.max(14, Math.min(66, rawAngle));
      const distNorm = Math.max(0, Math.min(1, (dx - 160) / 1080));
      const draw = 65 + distNorm * 75;
      this.setAim(clampedAngle, draw);
    }
    setSupplyRate(mode) {
      this.audio?.unlockAndStartBgm();
      this.audio?.playClick();
      this.supplyRate = mode;
      this.emitSnapshot();
    }
    deployTent() {
      this.audio?.unlockAndStartBgm();
      if (this.screen !== "playing" || !this.tentUnlocked || this.tentActive || this.tentCooldown > 0) {
        return false;
      }
      this.tentActive = true;
      this.tentTimeLeft = 14;
      this.tentSprite.setVisible(true);
      this.audio?.playTentDeploy();
      if (this.weather === "rain" && !this.usedTentInRain) {
        this.usedTentInRain = true;
        this.awardMedal("dry_strings");
      }
      this.callbacks?.onToast("Shelter Tent Deployed \u2014 Bowstrings Drying Rapidly!");
      this.emitSnapshot();
      return true;
    }
    advanceTutorial() {
      this.audio?.playClick();
      if (this.tutorialStep < 0) return;
      if (this.tutorialStep >= 3) {
        this.tutorialStep = -1;
      } else {
        this.tutorialStep += 1;
      }
      this.emitSnapshot();
    }
    skipTutorial() {
      this.audio?.playClick();
      this.tutorialStep = -1;
      this.emitSnapshot();
    }
    dismissPopup() {
      this.audio?.playClick();
      this.activePopup = null;
      this.emitSnapshot();
    }
    triggerPopup(id) {
      if (this.seenPopups.has(id)) return;
      this.seenPopups.add(id);
      this.activePopup = id;
      this.emitSnapshot();
    }
    awardMedal(id) {
      if (this.medals.has(id)) return;
      this.medals.add(id);
      this.score += 250;
      this.audio?.playMedal();
      this.callbacks?.onToast("Historical Honor Medal Earned!");
      if (id === "steady_cadence") {
        this.triggerPopup("honor_medal");
      }
      this.emitSnapshot();
    }
    fireVolley() {
      this.audio?.unlockAndStartBgm();
      if (this.screen !== "playing" || this.paused || this.activePopup) return false;
      if (this.fireCooldown > 0) return false;
      const arrowsToFire = Math.min(3, this.quiverArrows);
      if (arrowsToFire <= 0) {
        this.everRanDry = true;
        this.callbacks?.onToast("Quivers Empty! Increase Wagon Supply Rate.");
        this.triggerPopup("resupply_low");
        return false;
      }
      if (this.tutorialStep === 3) {
        this.tutorialStep = -1;
      }
      this.quiverArrows -= arrowsToFire;
      if (this.quiverArrows === 0) {
        this.everRanDry = true;
      }
      this.fireCooldown = 0.72;
      this.audio?.playBowVolley();
      const baseSpeed = getLaunchSpeed(this.drawWeightLb, this.bowstringTension);
      const baseRad = this.angleDeg * Math.PI / 180;
      for (let i = 0; i < arrowsToFire; i++) {
        const ax = ARCHER_POSITIONS_X[i % ARCHER_POSITIONS_X.length];
        const ay = getGroundY(ax) - 48;
        const angleJitter = (i - 1) * 0.022 + (Math.random() - 0.5) * 0.015;
        const speedJitter = 1 + (Math.random() - 0.5) * 0.035;
        const vx = Math.cos(baseRad + angleJitter) * baseSpeed * speedJitter;
        const vy = -Math.sin(baseRad + angleJitter) * baseSpeed * speedJitter;
        const dmg = Math.round(28 + (this.drawWeightLb - 65) * 0.32 * (this.bowstringTension / 100));
        this.arrows.push({
          x: ax + 14,
          y: ay,
          vx,
          vy,
          damage: dmg,
          stuck: false,
          stuckTimer: 0,
          angle: Math.atan2(vy, vx),
          trail: [{ x: ax + 14, y: ay }]
        });
        this.archerRecoil[i % this.archerRecoil.length] = 1;
        this.arrowsLoosed += 1;
        this.volleyTimestamps.push(this.simTime);
      }
      if (this.quiverArrows <= 12 && this.wagonArrows > 0) {
        this.triggerPopup("resupply_low");
      }
      this.updateCadenceMetric();
      this.emitSnapshot();
      return true;
    }
    startWave(index) {
      this.waveIndex = index;
      const cfg = WAVES[index];
      this.windMps = cfg.windMps;
      this.weather = cfg.rain ? "rain" : "clear";
      this.audio?.setRainAmbience(cfg.rain);
      const queue = [];
      const maxLen = Math.max(cfg.crossbowmen, cfg.cavalry);
      for (let i = 0; i < maxLen; i++) {
        if (i < cfg.crossbowmen) queue.push("crossbowman");
        if (i < cfg.cavalry) queue.push("cavalry");
      }
      this.spawnQueue = queue;
      this.spawnTimer = 1.4;
      this.callbacks?.onToast(cfg.title);
      if (cfg.wave === 2) {
        this.triggerPopup("wind_drift");
      } else if (cfg.wave === 4) {
        this.tentUnlocked = true;
        this.triggerPopup("rainstorm");
      }
      this.redrawTrajectoryPreview();
      this.emitSnapshot();
    }
    spawnEnemy(kind) {
      const startX = WORLD_WIDTH - 25;
      const startY = getGroundY(startX);
      const isCav = kind === "cavalry";
      const maxHp = isCav ? 88 : 48;
      const speed = isCav ? 62 : 34;
      const sprite = this.add.image(startX, startY + 6, isCav ? "cavalry" : "crossbowman").setOrigin(0.5, 1).setScale(isCav ? 0.42 : 0.36).setDepth(9);
      const hpBarBg = this.add.rectangle(startX, startY - (isCav ? 98 : 88), 50, 7, 2891797, 0.78).setDepth(11);
      const hpBarFill = this.add.rectangle(startX - 24, startY - (isCav ? 98 : 88), 48, 5, 11024431, 1).setOrigin(0, 0.5).setDepth(11.1);
      this.enemies.push({
        id: this.nextEnemyId++,
        kind,
        x: startX,
        y: startY,
        hp: maxHp,
        maxHp,
        speed,
        hitRadius: isCav ? 44 : 34,
        scoreValue: isCav ? 150 : 90,
        atStakes: false,
        attackTimer: 0,
        hitFlash: 0,
        bobPhase: Math.random() * Math.PI * 2,
        sprite,
        hpBarBg,
        hpBarFill
      });
    }
    spawnFloatingText(x, y, text, color = "#8f2d26") {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color,
        stroke: "#f6edd9",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(22);
      this.tweens.add({
        targets: t,
        y: y - 42,
        alpha: 0,
        duration: 950,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    updateStakesBar() {
      const pct = Math.max(0, this.stakesHp / this.stakesMaxHp);
      this.stakesBarFill.width = 64 * pct;
      this.stakesBarFill.fillColor = pct > 0.5 ? 6062166 : pct > 0.25 ? 12749612 : 11024431;
    }
    updateCadenceMetric() {
      const cutoff = this.simTime - 20;
      while (this.volleyTimestamps.length > 0 && this.volleyTimestamps[0] < cutoff) {
        this.volleyTimestamps.shift();
      }
      const windowSec = Math.max(6, Math.min(20, this.simTime || 6));
      this.cadencePerMin = Math.round(this.volleyTimestamps.length / windowSec * 60);
      if (this.cadencePerMin > this.peakCadence) {
        this.peakCadence = this.cadencePerMin;
      }
      if (this.cadencePerMin >= 28 && this.arrowsLoosed >= 12) {
        this.awardMedal("steady_cadence");
      }
    }
    update(_time, deltaMs) {
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.pollKeyboardAndGamepad(dt);
      this.stepSimulation(dt);
    }
    pollKeyboardAndGamepad(dt) {
      if (this.screen !== "playing" || this.paused || this.activePopup) return;
      let angleDelta = 0;
      let drawDelta = 0;
      if (this.cursors?.up?.isDown) angleDelta += 32 * dt;
      if (this.cursors?.down?.isDown) angleDelta -= 32 * dt;
      if (this.cursors?.right?.isDown) drawDelta += 45 * dt;
      if (this.cursors?.left?.isDown) drawDelta -= 45 * dt;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (pad) {
        const axX = Math.abs(pad.axes[0] || 0) > 0.22 ? pad.axes[0] : 0;
        const axY = Math.abs(pad.axes[1] || 0) > 0.22 ? pad.axes[1] : 0;
        angleDelta -= axY * 36 * dt;
        drawDelta += axX * 50 * dt;
        const fireBtn = Boolean(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
        if (fireBtn && !this.prevGamepadFire) this.fireVolley();
        this.prevGamepadFire = fireBtn;
        const supplyBtn = Boolean(pad.buttons[2]?.pressed);
        if (supplyBtn && !this.prevGamepadSupply) {
          const order = ["slow", "steady", "surge"];
          const next = order[(order.indexOf(this.supplyRate) + 1) % order.length];
          this.setSupplyRate(next);
        }
        this.prevGamepadSupply = supplyBtn;
        const tentBtn = Boolean(pad.buttons[3]?.pressed);
        if (tentBtn && !this.prevGamepadTent) this.deployTent();
        this.prevGamepadTent = tentBtn;
      }
      if (Math.abs(angleDelta) > 0.01 || Math.abs(drawDelta) > 0.01) {
        this.angleDeg = Math.max(12, Math.min(68, this.angleDeg + angleDelta));
        this.drawWeightLb = Math.max(65, Math.min(140, this.drawWeightLb + drawDelta));
        this.redrawTrajectoryPreview();
      }
      if (this.keyCooldown > 0) this.keyCooldown -= dt;
      if (this.spaceKey && import_phaser.default.Input.Keyboard.JustDown(this.spaceKey) && this.keyCooldown <= 0) {
        this.fireVolley();
        this.keyCooldown = 0.15;
      }
    }
    /**
     * Deterministic simulation tick (also invoked directly by window.game.sim(seconds)).
     */
    stepSimulation(dt) {
      for (let i = 0; i < this.archerSprites.length; i++) {
        if (this.archerRecoil[i] > 0) {
          this.archerRecoil[i] = Math.max(0, this.archerRecoil[i] - dt * 4.5);
          this.archerSprites[i].setRotation(-this.archerRecoil[i] * 0.14);
        }
      }
      if (this.screen !== "playing" || this.paused || this.activePopup) {
        this.redrawTrajectoryPreview();
        return;
      }
      this.simTime += dt;
      if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
      if (this.tentActive) {
        this.tentTimeLeft -= dt;
        if (this.tentTimeLeft <= 0) {
          this.tentActive = false;
          this.tentTimeLeft = 0;
          this.tentCooldown = 10;
          this.tentSprite.setVisible(false);
        }
      } else if (this.tentCooldown > 0) {
        this.tentCooldown = Math.max(0, this.tentCooldown - dt);
      }
      if (this.weather === "rain") {
        if (this.tentActive) {
          this.bowstringTension = Math.min(100, this.bowstringTension + 16 * dt);
        } else {
          this.bowstringTension = Math.max(55, this.bowstringTension - 7.5 * dt);
          if (this.bowstringTension < 84 && this.tentUnlocked && !this.seenPopups.has("shelter_tent")) {
            this.triggerPopup("shelter_tent");
          }
        }
      } else {
        this.bowstringTension = Math.min(100, this.bowstringTension + 9 * dt);
      }
      const supCfg = SUPPLY_CONFIG[this.supplyRate];
      this.supplySpawnTimer -= dt;
      if (this.supplySpawnTimer <= 0 && this.wagonArrows > 0 && this.quiverArrows < this.maxQuiverArrows) {
        this.supplySpawnTimer = supCfg.interval;
        const amount = Math.min(supCfg.arrowsPerTrip, this.wagonArrows);
        this.wagonArrows -= amount;
        this.supplyPackets.push({ t: 0, arrows: amount });
      }
      for (let i = this.supplyPackets.length - 1; i >= 0; i--) {
        const p = this.supplyPackets[i];
        p.t += dt * (this.supplyRate === "surge" ? 0.95 : this.supplyRate === "steady" ? 0.65 : 0.45);
        if (p.t >= 1) {
          const added = Math.min(p.arrows, this.maxQuiverArrows - this.quiverArrows);
          this.quiverArrows += added;
          this.wagonArrows += p.arrows - added;
          this.audio?.playSupplyArrival();
          this.spawnFloatingText(ARCHER_POSITIONS_X[0], RIDGE_TOP_Y - 75, `+${added} Arrows`, "#4a6648");
          this.supplyPackets.splice(i, 1);
        }
      }
      this.drawSupplyChain();
      const waveCfg = WAVES[this.waveIndex];
      if (this.spawnQueue.length > 0) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          const nextKind = this.spawnQueue.shift();
          this.spawnEnemy(nextKind);
          this.spawnTimer = waveCfg.spawnInterval;
        }
      } else if (this.enemies.length === 0) {
        this.waveClearDelay += dt;
        if (this.waveClearDelay >= 1.8) {
          this.waveClearDelay = 0;
          if (this.waveIndex + 1 < WAVES.length) {
            this.wagonArrows += 24;
            this.startWave(this.waveIndex + 1);
          } else {
            this.awardMedal("ridge_keeper");
            if (!this.everRanDry) {
              this.awardMedal("master_quartermaster");
            }
            this.finishRun(true);
            return;
          }
        }
      }
      const axWind = getWindAccel(this.windMps);
      for (let i = this.arrows.length - 1; i >= 0; i--) {
        const a = this.arrows[i];
        if (a.stuck) {
          a.stuckTimer -= dt;
          if (a.stuckTimer <= 0) this.arrows.splice(i, 1);
          continue;
        }
        a.vx += axWind * dt;
        a.vy += GRAVITY * dt;
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.angle = Math.atan2(a.vy, a.vx);
        a.trail.push({ x: a.x, y: a.y });
        if (a.trail.length > 7) a.trail.shift();
        let hitEnemy = false;
        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const e = this.enemies[j];
          const centerY = e.y - (e.kind === "cavalry" ? 46 : 42);
          const dx = a.x - e.x;
          const dy = a.y - centerY;
          if (dx * dx + dy * dy <= e.hitRadius * e.hitRadius) {
            e.hp -= a.damage;
            e.hitFlash = 0.14;
            e.sprite.setTint(16777215).setTintMode(import_phaser.default.TintModes.FILL);
            this.arrowsHit += 1;
            this.audio?.playArmorHit();
            this.spawnFloatingText(e.x, centerY - 28, `-${a.damage}`, "#8f2d26");
            if (e.hp <= 0) {
              this.score += e.scoreValue;
              this.enemiesDefeated += 1;
              this.spawnFloatingText(e.x, centerY - 52, `+${e.scoreValue}`, "#b07d24");
              e.sprite.destroy();
              e.hpBarBg.destroy();
              e.hpBarFill.destroy();
              this.enemies.splice(j, 1);
            }
            this.arrows.splice(i, 1);
            hitEnemy = true;
            break;
          }
        }
        if (hitEnemy) continue;
        const gy = getGroundY(a.x);
        if (a.y >= gy) {
          a.y = gy;
          a.stuck = true;
          a.stuckTimer = 2.6;
        } else if (a.x > WORLD_WIDTH + 90 || a.x < -60) {
          this.arrows.splice(i, 1);
        }
      }
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.hitFlash > 0) {
          e.hitFlash -= dt;
          if (e.hitFlash <= 0) {
            e.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
          }
        }
        const slopeMult = e.x < VALLEY_START_X ? 0.62 : 1;
        const stopX = STAKES_X + 46;
        if (e.x > stopX) {
          e.x -= e.speed * slopeMult * dt;
          e.y = getGroundY(e.x);
          e.bobPhase += dt * (e.kind === "cavalry" ? 11 : 7);
          e.sprite.setPosition(e.x, e.y + 6 + Math.sin(e.bobPhase) * 2.5);
          e.sprite.setRotation(getGroundSlopeAngle(e.x) * 0.45);
        } else {
          if (!e.atStakes) {
            e.atStakes = true;
            if (e.kind === "cavalry") {
              e.hp -= 36;
              this.audio?.playStakeHit();
              this.spawnFloatingText(STAKES_X + 18, getGroundY(STAKES_X) - 70, "STAKES HOLD! -36", "#4a6648");
              if (e.hp <= 0) {
                this.score += e.scoreValue;
                this.enemiesDefeated += 1;
                e.sprite.destroy();
                e.hpBarBg.destroy();
                e.hpBarFill.destroy();
                this.enemies.splice(i, 1);
                continue;
              }
            }
          }
          e.attackTimer += dt;
          if (e.attackTimer >= 1.35) {
            e.attackTimer = 0;
            const stakeDmg = e.kind === "cavalry" ? 9 : 5;
            this.stakesHp = Math.max(0, this.stakesHp - stakeDmg);
            this.audio?.playStakeHit();
            this.updateStakesBar();
            if (this.stakesHp <= 0) {
              this.finishRun(false);
              return;
            }
          }
        }
        const barY = e.y - (e.kind === "cavalry" ? 98 : 88);
        e.hpBarBg.setPosition(e.x, barY);
        e.hpBarFill.setPosition(e.x - 24, barY);
        e.hpBarFill.width = Math.max(0, e.hp / e.maxHp * 48);
      }
      this.drawArrows();
      this.drawRain(dt);
      this.redrawTrajectoryPreview();
      this.updateCadenceMetric();
      this.uiSyncAccum += dt;
      if (this.uiSyncAccum >= 0.1) {
        this.uiSyncAccum = 0;
        this.emitSnapshot();
      }
    }
    drawSupplyChain() {
      const g = this.supplyGfx;
      g.clear();
      const y1 = getGroundY(WAGON_X) - 24;
      const y2 = getGroundY(ARCHER_POSITIONS_X[0]) - 24;
      g.lineStyle(2, 7230261, 0.45);
      const steps = 10;
      for (let i = 0; i < steps; i += 2) {
        const t0 = i / steps;
        const t1 = Math.min(1, (i + 1) / steps);
        g.beginPath();
        g.moveTo(WAGON_X + 35 + (ARCHER_POSITIONS_X[0] - WAGON_X - 55) * t0, y1 + (y2 - y1) * t0);
        g.lineTo(WAGON_X + 35 + (ARCHER_POSITIONS_X[0] - WAGON_X - 55) * t1, y1 + (y2 - y1) * t1);
        g.strokePath();
      }
      for (const p of this.supplyPackets) {
        const px = WAGON_X + 35 + (ARCHER_POSITIONS_X[0] - WAGON_X - 55) * p.t;
        const py = y1 + (y2 - y1) * p.t - Math.sin(p.t * Math.PI) * 18;
        g.fillStyle(11566372, 1);
        g.lineStyle(2, 2891797, 1);
        g.fillRoundedRect(px - 10, py - 6, 20, 12, 3);
        g.strokeRoundedRect(px - 10, py - 6, 20, 12, 3);
        g.fillStyle(9383206, 1);
        g.fillCircle(px + 8, py, 3);
      }
    }
    drawArrows() {
      const g = this.arrowGfx;
      g.clear();
      for (const a of this.arrows) {
        if (!a.stuck && a.trail.length > 1) {
          g.lineStyle(1.5, 6047282, 0.35);
          g.beginPath();
          g.moveTo(a.trail[0].x, a.trail[0].y);
          for (let k = 1; k < a.trail.length; k++) {
            g.lineTo(a.trail[k].x, a.trail[k].y);
          }
          g.strokePath();
        }
        const len = 24;
        const dx = Math.cos(a.angle) * len;
        const dy = Math.sin(a.angle) * len;
        g.lineStyle(2.5, 2891797, a.stuck ? 0.65 : 1);
        g.beginPath();
        g.moveTo(a.x - dx, a.y - dy);
        g.lineTo(a.x, a.y);
        g.strokePath();
        g.lineStyle(2.5, 9383206, a.stuck ? 0.6 : 1);
        g.beginPath();
        g.moveTo(a.x - dx, a.y - dy);
        g.lineTo(a.x - dx * 0.72, a.y - dy * 0.72);
        g.strokePath();
      }
    }
    drawRain(dt) {
      const g = this.rainGfx;
      g.clear();
      if (this.weather !== "rain") return;
      g.fillStyle(3889264, 0.14);
      g.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      g.lineStyle(1.5, 3889264, 0.55);
      const windSlant = this.windMps * 12;
      for (const d of this.rainDrops) {
        d.y += d.spd * dt;
        d.x += windSlant * dt;
        if (d.y > WORLD_HEIGHT) {
          d.y = -20;
          d.x = Math.random() * WORLD_WIDTH;
        }
        if (d.x < 0) d.x += WORLD_WIDTH;
        if (d.x > WORLD_WIDTH) d.x -= WORLD_WIDTH;
        g.beginPath();
        g.moveTo(d.x, d.y);
        g.lineTo(d.x + windSlant * 0.04, d.y + d.len);
        g.strokePath();
      }
    }
    redrawTrajectoryPreview() {
      const g = this.arcGfx;
      g.clear();
      const startX = ARCHER_POSITIONS_X[1] + 14;
      const startY = getGroundY(ARCHER_POSITIONS_X[1]) - 48;
      if (Math.abs(this.windMps) >= 0.5) {
        const calmArc = sampleTrajectory(
          startX,
          startY,
          this.angleDeg,
          this.drawWeightLb,
          this.bowstringTension,
          0
        );
        g.fillStyle(5916210, 0.28);
        for (let i = 1; i < calmArc.points.length; i += 2) {
          g.fillCircle(calmArc.points[i].x, calmArc.points[i].y, 2.5);
        }
      }
      const arc = sampleTrajectory(
        startX,
        startY,
        this.angleDeg,
        this.drawWeightLb,
        this.bowstringTension,
        this.windMps
      );
      this.predictedRangeYards = arc.rangeYards;
      this.ridgeBonusYards = arc.ridgeBonusYards;
      const arcColor = this.weather === "rain" && !this.tentActive ? 3889264 : 9383206;
      g.fillStyle(arcColor, 0.85);
      for (let i = 1; i < arc.points.length; i += 2) {
        const pt = arc.points[i];
        g.fillCircle(pt.x, pt.y, i % 4 === 1 ? 3.8 : 2.6);
      }
      g.lineStyle(2.5, arcColor, 0.9);
      g.strokeCircle(arc.landingX, arc.landingY, 16);
      g.beginPath();
      g.moveTo(arc.landingX - 22, arc.landingY);
      g.lineTo(arc.landingX + 22, arc.landingY);
      g.strokePath();
    }
    finishRun(victory) {
      this.screen = victory ? "victory" : "gameover";
      this.audio?.setRainAmbience(false);
      const snap = this.getStateSnapshot();
      this.emitSnapshot();
      this.callbacks?.onRunEnded(victory, snap);
    }
    getStateSnapshot() {
      return {
        screen: this.screen,
        score: this.score,
        lives: Math.ceil(this.stakesHp / 20),
        wave: this.waveIndex + 1,
        maxWaves: WAVES.length,
        angleDeg: Math.round(this.angleDeg),
        drawWeightLb: Math.round(this.drawWeightLb),
        supplyRate: this.supplyRate,
        quiverArrows: this.quiverArrows,
        maxQuiverArrows: this.maxQuiverArrows,
        wagonSheaves: Math.ceil(this.wagonArrows / 24),
        cadencePerMin: this.cadencePerMin,
        peakCadence: this.peakCadence,
        windMps: this.windMps,
        weather: this.weather,
        bowstringTension: Math.round(this.bowstringTension),
        tentUnlocked: this.tentUnlocked,
        tentActive: this.tentActive,
        tentTimeLeft: Math.ceil(this.tentTimeLeft),
        tentCooldown: Math.ceil(this.tentCooldown),
        stakesHp: Math.round(this.stakesHp),
        stakesMaxHp: this.stakesMaxHp,
        ridgeBonusYards: this.ridgeBonusYards,
        predictedRangeYards: this.predictedRangeYards,
        medals: Array.from(this.medals),
        arrowsLoosed: this.arrowsLoosed,
        arrowsHit: this.arrowsHit,
        enemiesDefeated: this.enemiesDefeated,
        tutorialStep: this.tutorialStep,
        activePopup: this.activePopup,
        paused: this.paused,
        player: {
          x: ARCHER_POSITIONS_X[1],
          y: getGroundY(ARCHER_POSITIONS_X[1]),
          angleDeg: Math.round(this.angleDeg),
          drawWeightLb: Math.round(this.drawWeightLb)
        }
      };
    }
    emitSnapshot() {
      this.callbacks?.onStateChange(this.getStateSnapshot());
    }
  };

  // src/education.ts
  var TUTORIAL_STEPS = [
    {
      step: 0,
      title: "Welcome to the Ridge at Cr\xE9cy (1346)",
      bodyDesktop: "Your English longbowmen stand 42 meters above the valley floor behind sharpened wooden stakes. Firing downhill adds extra distance to every arrow\u2014watch the dashed Elevation Bonus readout!",
      bodyTouch: "Your longbowmen hold a 42-meter ridge above the valley behind wooden stakes. Firing downhill naturally extends arrow range!",
      actionHint: "Next: Aiming"
    },
    {
      step: 1,
      title: "Elevation Angle & Draw-Weight",
      bodyDesktop: "Drag on the parchment map (or use the sliders / Arrow keys) to adjust Elevation Angle and Draw-Weight (pull force in pounds). The dotted arc predicts where your volley will land.",
      bodyTouch: "Drag anywhere on the battlefield map or use the bottom sliders to adjust Elevation Angle and Draw-Weight. Follow the dotted arc!",
      actionHint: "Next: Supply Chain"
    },
    {
      step: 2,
      title: "Sheaf-Arrow Resupply Wagons",
      bodyDesktop: "Each volley uses arrows from the archers\u2019 hip quivers. Choose Slow, Steady, or Surge on the Wagon Supply control to carry sheaves (bundles of 24 arrows) from the wagon to the ridge line.",
      bodyTouch: "Volleys drain hip quivers. Tap Slow, Steady, or Surge under Wagon Supply to carry arrow sheaves (24 arrows each) up to the line.",
      actionHint: "Next: Loose Volley"
    },
    {
      step: 3,
      title: "Loose Your First Volley!",
      bodyDesktop: "Aim the dotted arc onto the advancing enemy skirmishers, then press LOOSE VOLLEY (or Spacebar). Keep a steady rhythm\u2014called cadence\u2014to earn Historical Honor Medals!",
      bodyTouch: "Line up the dotted arc with the advancing enemy wave, then tap LOOSE VOLLEY. Keep a steady cadence to earn Honor Medals!",
      actionHint: "Start Defending"
    }
  ];
  var EDUCATION_POPUPS = {
    wind_drift: {
      id: "wind_drift",
      kicker: "Physics in the Field \u2022 Wave 2",
      title: "Wind Drift Across the Valley",
      body: "A breeze has picked up across Cr\xE9cy! Moving air pushes arrows sideways while they fly. Watch the faint gray no-wind arc compared to the solid crimson wind-adjusted arc, and adjust your angle or draw-weight to stay on target.",
      vocabTerm: "Wind Drift",
      vocabDef: "The push of moving air on a flying object. A headwind (blowing left) shortens your range; a tailwind (blowing right) carries arrows farther."
    },
    resupply_low: {
      id: "resupply_low",
      kicker: "Ordnance Logistics \u2022 Supply Alert",
      title: "Quivers Running Low!",
      body: 'Fast volleys drain your archers\u2019 hip quivers quickly. Switch Wagon Supply to "Surge" so runners bring fresh sheaves from the supply wagon\u2014then lower it to "Steady" once quivers are stocked so your reserves last all five waves.',
      vocabTerm: "Sheaf & Resupply Chain",
      vocabDef: "A sheaf is a tied bundle of 24 arrows. Just like modern warehouse-to-store logistics, matching delivery rate to usage prevents bottlenecks and shortages."
    },
    rainstorm: {
      id: "rainstorm",
      kicker: "Historical Weather Event \u2022 Wave 4",
      title: "Sudden Cr\xE9cy Rainstorm!",
      body: "On August 26, 1346, a sudden late-afternoon thunderstorm soaked the battlefield. Wet linen and hemp bowstrings stretch and lose tension\u2014watch for the blue Soggy String badge, which reduces arrow speed and range.",
      vocabTerm: "Moisture Penalty (Soggy String)",
      vocabDef: "Water makes natural-fiber bowstrings heavier and stretchier, lowering bowstring tension. Compensate with higher draw-weight or deploy a Shelter Tent!"
    },
    shelter_tent: {
      id: "shelter_tent",
      kicker: "Field Engineering Unlocked",
      title: "Deploy Temporary Shelter Tents",
      body: 'Your ordnance crew has prepared canvas shelter tents! Tap "Shelter Tent" during rainstorms to shield the archers, protect their bowstrings from moisture, and restore bowstring tension 3\xD7 faster.',
      vocabTerm: "Preventive Maintenance",
      vocabDef: "Protecting tools and equipment from weather\u2014whether medieval bowstrings under canvas or modern gear in weatherproof cases\u2014keeps performance reliable."
    },
    honor_medal: {
      id: "honor_medal",
      kicker: "Historical Commendation Earned!",
      title: "High Volley Cadence Recognized",
      body: "Well done, Ordnance Analyst! Your archers maintained a disciplined, high-rate volley without running dry. Historical English longbowmen trained for years to sustain 10\u201312 aimed arrows per minute.",
      vocabTerm: "Volley Cadence",
      vocabDef: "The steady speed at which a team fires together, measured in arrows per minute. Consistent cadence is more effective than frantic bursts followed by empty quivers."
    }
  };
  var HONOR_MEDALS = {
    ridge_keeper: {
      id: "ridge_keeper",
      title: "Keeper of the Ridge",
      criteria: "Repel all 5 waves with the wooden stakes still standing."
    },
    steady_cadence: {
      id: "steady_cadence",
      title: "Iron Cadence Medal",
      criteria: "Reach a sustained volley cadence of 28+ arrows/min."
    },
    dry_strings: {
      id: "dry_strings",
      title: "Dry Strings Citation",
      criteria: "Deploy a Shelter Tent during a rainstorm to restore tension."
    },
    master_quartermaster: {
      id: "master_quartermaster",
      title: "Master Quartermaster",
      criteria: "Finish the battle without ever letting quivers hit zero."
    }
  };
  var GLOSSARY_HTML = `
  <strong>Elevation:</strong> Height above the valley floor. Shooting downhill gives arrows more flight time and extra range.<br/><br/>
  <strong>Draw-Weight (lb):</strong> The force in pounds needed to pull back a longbow string. Higher draw-weight launches arrows faster and farther.<br/><br/>
  <strong>Sheaf:</strong> A historical bundle of 24 arrows transported in supply wagons.<br/><br/>
  <strong>Cadence:</strong> How many arrows your archers loose per minute.<br/><br/>
  <strong>Soggy String:</strong> Rain moisture lowers bowstring tension, shortening range until dried under a Shelter Tent.
`;

  // src/ui.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    bestScore: 0,
    bestCadence: 0,
    medalsUnlocked: [],
    completedRuns: 0
  };
  var CrecyUI = class {
    scene;
    audio;
    saved = structuredClone(DEFAULT_SAVE);
    toastTimer = null;
    isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    glossaryOpen = false;
    // Cached DOM references
    topHud = document.getElementById("top-hud");
    bottomControls = document.getElementById("bottom-controls");
    titleScreen = document.getElementById("title-screen");
    titleRecord = document.getElementById("title-record");
    toastBanner = document.getElementById("toast-banner");
    tutorialDock = document.getElementById("tutorial-dock");
    eduModal = document.getElementById("edu-modal");
    endModal = document.getElementById("end-modal");
    valWave = document.getElementById("val-wave");
    valCadence = document.getElementById("val-cadence");
    valQuiver = document.getElementById("val-quiver");
    valWind = document.getElementById("val-wind");
    valTension = document.getElementById("val-tension");
    valMedals = document.getElementById("val-medals");
    badgeSoggy = document.getElementById("badge-soggy");
    hudQuiver = document.getElementById("hud-quiver");
    hudTension = document.getElementById("hud-tension");
    valAngle = document.getElementById("val-angle");
    valDraw = document.getElementById("val-draw");
    valWagon = document.getElementById("val-wagon");
    sliderAngle = document.getElementById("slider-angle");
    sliderDraw = document.getElementById("slider-draw");
    btnTent = document.getElementById("btn-tent");
    tentLabel = document.getElementById("tent-label");
    tentSub = document.getElementById("tent-sub");
    btnFire = document.getElementById("btn-fire");
    btnMute = document.getElementById("btn-mute");
    rateButtons = Array.from(document.querySelectorAll(".rate-btn"));
    constructor(scene, audio) {
      this.scene = scene;
      this.audio = audio;
      this.bindEvents();
      this.hydrateSave();
    }
    async hydrateSave() {
      try {
        const raw = await loadState("crecy_progress_v1", DEFAULT_SAVE);
        this.saved = {
          ...structuredClone(DEFAULT_SAVE),
          ...raw,
          bestScore: Number.isFinite(raw?.bestScore) ? Number(raw.bestScore) : 0,
          bestCadence: Number.isFinite(raw?.bestCadence) ? Number(raw.bestCadence) : 0,
          completedRuns: Number.isFinite(raw?.completedRuns) ? Number(raw.completedRuns) : 0,
          medalsUnlocked: Array.isArray(raw?.medalsUnlocked) ? raw.medalsUnlocked : []
        };
        this.renderTitleRecord();
      } catch {
      }
    }
    renderTitleRecord() {
      if (this.saved.bestScore > 0 || this.saved.medalsUnlocked.length > 0) {
        this.titleRecord.textContent = `Best Score: ${this.saved.bestScore} \u2022 Peak Cadence: ${this.saved.bestCadence}/min \u2022 Medals: ${this.saved.medalsUnlocked.length}/4`;
      } else {
        this.titleRecord.textContent = this.isCoarsePointer ? "Touch Controls: Drag on the parchment map to aim, tap LOOSE VOLLEY to fire." : "Controls: Drag on map or use sliders / Arrow keys to aim, Spacebar or click to loose volleys.";
      }
    }
    bindEvents() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => {
        this.scene.startGame();
      });
      document.getElementById("btn-replay")?.addEventListener("click", () => {
        this.endModal.classList.add("hidden");
        this.scene.restartGame();
      });
      this.sliderAngle.addEventListener("input", () => {
        this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value));
      });
      this.sliderDraw.addEventListener("input", () => {
        this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value));
      });
      document.getElementById("btn-angle-down")?.addEventListener("click", () => {
        this.scene.setAim(Number(this.sliderAngle.value) - 2, Number(this.sliderDraw.value));
      });
      document.getElementById("btn-angle-up")?.addEventListener("click", () => {
        this.scene.setAim(Number(this.sliderAngle.value) + 2, Number(this.sliderDraw.value));
      });
      document.getElementById("btn-draw-down")?.addEventListener("click", () => {
        this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value) - 5);
      });
      document.getElementById("btn-draw-up")?.addEventListener("click", () => {
        this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value) + 5);
      });
      this.rateButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const rate = btn.dataset.rate;
          if (rate) this.scene.setSupplyRate(rate);
        });
      });
      this.btnTent.addEventListener("click", () => {
        this.scene.deployTent();
      });
      this.btnFire.addEventListener("click", () => {
        this.scene.fireVolley();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound On";
      });
      document.getElementById("btn-glossary")?.addEventListener("click", () => {
        this.audio.playClick();
        this.openGlossary();
      });
      document.getElementById("btn-edu-continue")?.addEventListener("click", () => {
        if (this.glossaryOpen) {
          this.glossaryOpen = false;
          this.eduModal.classList.add("hidden");
          this.scene.setPaused(false);
        } else {
          this.scene.dismissPopup();
        }
      });
      document.getElementById("btn-tut-next")?.addEventListener("click", () => {
        this.scene.advanceTutorial();
      });
      document.getElementById("btn-tut-skip")?.addEventListener("click", () => {
        this.scene.skipTutorial();
      });
    }
    openGlossary() {
      this.glossaryOpen = true;
      this.scene.setPaused(true);
      document.getElementById("edu-kicker").textContent = "Ordnance & Terrain Glossary";
      document.getElementById("edu-title").textContent = "Key Historical & Physics Terms";
      document.getElementById("edu-body").textContent = "Use this quick reference to connect Cr\xE9cy field tactics with real-world physics and supply-chain concepts.";
      document.getElementById("edu-vocab").innerHTML = GLOSSARY_HTML;
      this.eduModal.classList.remove("hidden");
    }
    showToast(message) {
      this.toastBanner.textContent = message;
      this.toastBanner.classList.remove("hidden");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.add("hidden");
        this.toastTimer = null;
      }, 3200);
    }
    renderState(s) {
      const isPlaying = s.screen === "playing";
      this.titleScreen.classList.toggle("hidden", s.screen !== "title");
      this.topHud.classList.toggle("hidden", !isPlaying);
      this.bottomControls.classList.toggle("hidden", !isPlaying);
      if (!isPlaying) {
        this.tutorialDock.classList.add("hidden");
        if (!this.glossaryOpen) this.eduModal.classList.add("hidden");
        return;
      }
      this.valWave.textContent = `${s.wave} / ${s.maxWaves}`;
      this.valCadence.textContent = `${s.cadencePerMin} /m`;
      this.valQuiver.textContent = `${s.quiverArrows}`;
      this.hudQuiver.classList.toggle("warn", s.quiverArrows <= 12);
      if (Math.abs(s.windMps) < 0.4) {
        this.valWind.textContent = "Calm";
      } else if (s.windMps < 0) {
        this.valWind.textContent = `\u2190 ${Math.abs(s.windMps).toFixed(1)} m/s`;
      } else {
        this.valWind.textContent = `\u2192 ${s.windMps.toFixed(1)} m/s`;
      }
      this.valTension.textContent = `${s.bowstringTension}%`;
      const isSoggy = s.weather === "rain" && !s.tentActive;
      this.badgeSoggy.classList.toggle("hidden", !isSoggy);
      this.hudTension.classList.toggle("rain-active", s.weather === "rain");
      this.valMedals.textContent = `${s.medals.length}`;
      this.valAngle.textContent = `${s.angleDeg}\xB0 (+${s.ridgeBonusYards}yd ridge)`;
      this.valDraw.textContent = `${s.drawWeightLb} lb`;
      this.valWagon.textContent = `${s.wagonSheaves} sheaves`;
      if (document.activeElement !== this.sliderAngle) {
        this.sliderAngle.value = String(s.angleDeg);
      }
      if (document.activeElement !== this.sliderDraw) {
        this.sliderDraw.value = String(s.drawWeightLb);
      }
      this.rateButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.rate === s.supplyRate);
      });
      if (!s.tentUnlocked) {
        this.btnTent.disabled = true;
        this.btnTent.classList.remove("active");
        this.tentLabel.textContent = "Shelter Tent";
        this.tentSub.textContent = "Unlocks Wave 4";
      } else if (s.tentActive) {
        this.btnTent.disabled = true;
        this.btnTent.classList.add("active");
        this.tentLabel.textContent = "Tent Active";
        this.tentSub.textContent = `${s.tentTimeLeft}s drying`;
      } else if (s.tentCooldown > 0) {
        this.btnTent.disabled = true;
        this.btnTent.classList.remove("active");
        this.tentLabel.textContent = "Repacking Tent";
        this.tentSub.textContent = `${s.tentCooldown}s`;
      } else {
        this.btnTent.disabled = false;
        this.btnTent.classList.remove("active");
        this.tentLabel.textContent = "Deploy Tent";
        this.tentSub.textContent = s.weather === "rain" ? "Dry Strings!" : "Ready";
      }
      this.btnFire.disabled = s.quiverArrows <= 0 || Boolean(s.activePopup);
      if (s.tutorialStep >= 0 && !s.activePopup && !this.glossaryOpen) {
        const def = TUTORIAL_STEPS[s.tutorialStep];
        document.getElementById("tut-step-label").textContent = `Interactive Guide \u2022 Step ${s.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
        document.getElementById("tut-title").textContent = def.title;
        document.getElementById("tut-desc").textContent = this.isCoarsePointer ? def.bodyTouch : def.bodyDesktop;
        document.getElementById("btn-tut-next").textContent = def.actionHint;
        this.tutorialDock.classList.remove("hidden");
      } else {
        this.tutorialDock.classList.add("hidden");
      }
      if (s.activePopup && !this.glossaryOpen) {
        const pop = EDUCATION_POPUPS[s.activePopup];
        document.getElementById("edu-kicker").textContent = pop.kicker;
        document.getElementById("edu-title").textContent = pop.title;
        document.getElementById("edu-body").textContent = pop.body;
        document.getElementById("edu-vocab").innerHTML = `<strong>Key Term \u2014 ${pop.vocabTerm}:</strong> ${pop.vocabDef}`;
        this.eduModal.classList.remove("hidden");
      } else if (!this.glossaryOpen) {
        this.eduModal.classList.add("hidden");
      }
    }
    async showEndReport(victory, s) {
      const medalSet = /* @__PURE__ */ new Set([...this.saved.medalsUnlocked, ...s.medals]);
      this.saved = {
        schemaVersion: 1,
        bestScore: Math.max(this.saved.bestScore, s.score),
        bestCadence: Math.max(this.saved.bestCadence, s.peakCadence),
        medalsUnlocked: Array.from(medalSet),
        completedRuns: this.saved.completedRuns + (victory ? 1 : 0)
      };
      try {
        await saveState("crecy_progress_v1", this.saved);
      } catch {
      }
      this.renderTitleRecord();
      const accuracy = s.arrowsLoosed > 0 ? Math.round(s.arrowsHit / s.arrowsLoosed * 100) : 0;
      document.getElementById("end-kicker").textContent = victory ? "Victory \u2022 August 26, 1346" : "Line Breached \u2022 Field Debrief";
      document.getElementById("end-title").textContent = victory ? "The English Ridge Held!" : "The Wooden Stakes Fell";
      document.getElementById("end-summary").textContent = victory ? "Outstanding work, Ordnance Analyst! Your balance of downhill trajectory aiming, sheaf-arrow supply pacing, and storm shelter readiness carried the archers through all five waves." : "Enemy cavalry broke through the wooden stakes. Try adjusting your draw-weight earlier against headwinds, boosting Wagon Supply to Surge during heavy waves, and deploying the Shelter Tent when rain hits!";
      document.getElementById("end-stats").innerHTML = `
      <div class="stat-card"><div class="k">Final Score</div><div class="v">${s.score}</div></div>
      <div class="stat-card"><div class="k">Peak Cadence</div><div class="v">${s.peakCadence} /min</div></div>
      <div class="stat-card"><div class="k">Volley Accuracy</div><div class="v">${accuracy}% (${s.arrowsHit}/${s.arrowsLoosed})</div></div>
      <div class="stat-card"><div class="k">Waves Repelled</div><div class="v">${victory ? s.maxWaves : s.wave - 1} / ${s.maxWaves}</div></div>
    `;
      const medalsEl = document.getElementById("end-medals");
      if (s.medals.length > 0) {
        medalsEl.innerHTML = s.medals.map((id) => {
          const m = HONOR_MEDALS[id];
          return `<div class="medal-chip"><img src="assets/sprites/medal_honor.png" alt="Medal" /><span>${m?.title ?? id}</span></div>`;
        }).join("");
      } else {
        medalsEl.innerHTML = '<div style="font-size:13px;color:var(--ink-soft);">Keep a steady cadence (28+ arrows/min) and deploy Shelter Tents during rain to earn Historical Honor Medals!</div>';
      }
      document.getElementById("end-takeaway").innerHTML = "<strong>Real-World Takeaway:</strong> At Cr\xE9cy, success depended not just on individual skill, but on <em>elevation physics</em>, <em>weather adaptation</em>, and a reliable <em>supply chain</em>\u2014the same systems thinking used in modern engineering and logistics.";
      this.endModal.classList.remove("hidden");
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new CrecyAudio();
    audio.preload();
    const scene = new CrecyScene();
    const ui = new CrecyUI(scene, audio);
    scene.configure(audio, {
      onStateChange: (snapshot) => {
        ui.renderState(snapshot);
      },
      onToast: (msg) => {
        ui.showToast(msg);
      },
      onRunEnded: (victory, snapshot) => {
        ui.showEndReport(victory, snapshot);
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#eadbc0",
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
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          scene.setPaused(true);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          scene.setPaused(false);
        });
      }
    });
    const handle = {
      get state() {
        return scene.getStateSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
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
      startGame() {
        scene.startGame();
      },
      restartGame() {
        scene.restartGame();
      },
      fireVolley() {
        return scene.fireVolley();
      },
      setAim(angleDeg, drawWeightLb) {
        scene.setAim(angleDeg, drawWeightLb);
      },
      setSupplyRate(mode) {
        scene.setSupplyRate(mode);
      },
      deployTent() {
        return scene.deployTent();
      },
      dismissPopup() {
        scene.dismissPopup();
      },
      advanceTutorial() {
        scene.advanceTutorial();
      },
      skipTutorial() {
        scene.skipTutorial();
      }
    };
    window.game = handle;
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWhFOVRyWS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9DcmVjeVNjZW5lLnRzIiwgIi4uL3NyYy90ZXJyYWluLnRzIiwgIi4uL3NyYy9lZHVjYXRpb24udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENyZWN5QXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENyZWN5U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9DcmVjeVNjZW5lJztcbmltcG9ydCB7IENyZWN5VUkgfSBmcm9tICcuL3VpJztcbmltcG9ydCB0eXBlIHsgR2FtZUhhbmRsZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBDb250aW51ZSBpZiBGb250RmFjZVNldCBpcyB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQ3JlY3lBdWRpbygpO1xuICBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3Qgc2NlbmUgPSBuZXcgQ3JlY3lTY2VuZSgpO1xuICBjb25zdCB1aSA9IG5ldyBDcmVjeVVJKHNjZW5lLCBhdWRpbyk7XG5cbiAgc2NlbmUuY29uZmlndXJlKGF1ZGlvLCB7XG4gICAgb25TdGF0ZUNoYW5nZTogKHNuYXBzaG90KSA9PiB7XG4gICAgICB1aS5yZW5kZXJTdGF0ZShzbmFwc2hvdCk7XG4gICAgfSxcbiAgICBvblRvYXN0OiAobXNnKSA9PiB7XG4gICAgICB1aS5zaG93VG9hc3QobXNnKTtcbiAgICB9LFxuICAgIG9uUnVuRW5kZWQ6ICh2aWN0b3J5LCBzbmFwc2hvdCkgPT4ge1xuICAgICAgdWkuc2hvd0VuZFJlcG9ydCh2aWN0b3J5LCBzbmFwc2hvdCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNlYWRiYzAnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc2NlbmUuc2V0UGF1c2VkKHRydWUpO1xuICAgICAgfSk7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICAgIHNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2NlbmUuZ2V0U3RhdGVTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzY2VuZS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzY2VuZS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2NlbmUuc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICByZXN0YXJ0R2FtZSgpIHtcbiAgICAgIHNjZW5lLnJlc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICBmaXJlVm9sbGV5KCkge1xuICAgICAgcmV0dXJuIHNjZW5lLmZpcmVWb2xsZXkoKTtcbiAgICB9LFxuICAgIHNldEFpbShhbmdsZURlZzogbnVtYmVyLCBkcmF3V2VpZ2h0TGI6IG51bWJlcikge1xuICAgICAgc2NlbmUuc2V0QWltKGFuZ2xlRGVnLCBkcmF3V2VpZ2h0TGIpO1xuICAgIH0sXG4gICAgc2V0U3VwcGx5UmF0ZShtb2RlKSB7XG4gICAgICBzY2VuZS5zZXRTdXBwbHlSYXRlKG1vZGUpO1xuICAgIH0sXG4gICAgZGVwbG95VGVudCgpIHtcbiAgICAgIHJldHVybiBzY2VuZS5kZXBsb3lUZW50KCk7XG4gICAgfSxcbiAgICBkaXNtaXNzUG9wdXAoKSB7XG4gICAgICBzY2VuZS5kaXNtaXNzUG9wdXAoKTtcbiAgICB9LFxuICAgIGFkdmFuY2VUdXRvcmlhbCgpIHtcbiAgICAgIHNjZW5lLmFkdmFuY2VUdXRvcmlhbCgpO1xuICAgIH0sXG4gICAgc2tpcFR1dG9yaWFsKCkge1xuICAgICAgc2NlbmUuc2tpcFR1dG9yaWFsKCk7XG4gICAgfSxcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IGhhbmRsZTtcbn1cblxuYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIENyZWN5QXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByYWluU291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByYWluR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByYWluQnVmZmVyOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJhaW5BY3RpdmUgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY3JlY3lfdm9sbGV5X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1nci5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9jcmVjeV9iZ20ubXAzJyxcbiAgICAgIGJvd190d2FuZzogJ2Fzc2V0cy9hdWRpby9zZnhfYm93X3R3YW5nLndhdicsXG4gICAgICBhcnJvd193aG9vc2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Fycm93X3dob29zaC53YXYnLFxuICAgICAgaW1wYWN0X2FybW9yOiAnYXNzZXRzL2F1ZGlvL3NmeF9pbXBhY3RfYXJtb3Iud2F2JyxcbiAgICAgIGltcGFjdF93b29kOiAnYXNzZXRzL2F1ZGlvL3NmeF9pbXBhY3Rfd29vZC53YXYnLFxuICAgICAgd2Fnb25fc3VwcGx5OiAnYXNzZXRzL2F1ZGlvL3NmeF93YWdvbl9zdXBwbHkud2F2JyxcbiAgICAgIHRlbnRfZGVwbG95OiAnYXNzZXRzL2F1ZGlvL3NmeF90ZW50X2RlcGxveS53YXYnLFxuICAgICAgbWVkYWw6ICdhc3NldHMvYXVkaW8vc2Z4X21lZGFsLndhdicsXG4gICAgICB1aV9jbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfdWlfY2xpY2sud2F2JyxcbiAgICAgIHJhaW46ICdhc3NldHMvYXVkaW8vc2Z4X3JhaW4ud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgICB0aGlzLmVuc3VyZVJhaW5CdWZmZXJMb2FkZWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZW5zdXJlUmFpbkJ1ZmZlckxvYWRlZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5yYWluQnVmZmVyIHx8ICF0aGlzLm1nci5jb250ZXh0KSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaCgnYXNzZXRzL2F1ZGlvL3NmeF9yYWluLndhdicpO1xuICAgICAgaWYgKCFyZXNwLm9rKSByZXR1cm47XG4gICAgICBjb25zdCBhcnIgPSBhd2FpdCByZXNwLmFycmF5QnVmZmVyKCk7XG4gICAgICB0aGlzLnJhaW5CdWZmZXIgPSBhd2FpdCB0aGlzLm1nci5jb250ZXh0LmRlY29kZUF1ZGlvRGF0YShhcnIpO1xuICAgICAgaWYgKHRoaXMucmFpbkFjdGl2ZSkge1xuICAgICAgICB0aGlzLnN0YXJ0UmFpbkxvb3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSByYWluIGJ1ZmZlciBkZWNvZGUgZXJyb3JzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHNldFJhaW5BbWJpZW5jZShhY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yYWluQWN0aXZlID09PSBhY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLnJhaW5BY3RpdmUgPSBhY3RpdmU7XG4gICAgaWYgKGFjdGl2ZSkge1xuICAgICAgdGhpcy5zdGFydFJhaW5Mb29wKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RvcFJhaW5Mb29wKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGFydFJhaW5Mb29wKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5tZ3IuY29udGV4dCB8fCAhdGhpcy5tZ3Iuc2Z4R2FpbiB8fCAhdGhpcy5yYWluQnVmZmVyKSByZXR1cm47XG4gICAgaWYgKHRoaXMucmFpblNvdXJjZSkgcmV0dXJuO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWdyLmNvbnRleHQ7XG4gICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSB0aGlzLnJhaW5CdWZmZXI7XG4gICAgc3JjLmxvb3AgPSB0cnVlO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgY3R4LmN1cnJlbnRUaW1lKTtcbiAgICBnLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC40MiwgY3R4LmN1cnJlbnRUaW1lICsgMC44KTtcbiAgICBzcmMuY29ubmVjdChnKTtcbiAgICBnLmNvbm5lY3QodGhpcy5tZ3Iuc2Z4R2Fpbik7XG4gICAgc3JjLnN0YXJ0KCk7XG4gICAgdGhpcy5yYWluU291cmNlID0gc3JjO1xuICAgIHRoaXMucmFpbkdhaW4gPSBnO1xuICB9XG5cbiAgcHJpdmF0ZSBzdG9wUmFpbkxvb3AoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJhaW5Tb3VyY2UgfHwgIXRoaXMucmFpbkdhaW4gfHwgIXRoaXMubWdyLmNvbnRleHQpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1nci5jb250ZXh0O1xuICAgIGNvbnN0IHNyYyA9IHRoaXMucmFpblNvdXJjZTtcbiAgICBjb25zdCBnID0gdGhpcy5yYWluR2FpbjtcbiAgICB0aGlzLnJhaW5Tb3VyY2UgPSBudWxsO1xuICAgIHRoaXMucmFpbkdhaW4gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBnLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKGN0eC5jdXJyZW50VGltZSk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoZy5nYWluLnZhbHVlLCBjdHguY3VycmVudFRpbWUpO1xuICAgICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgY3R4LmN1cnJlbnRUaW1lICsgMC40NSk7XG4gICAgICBzcmMuc3RvcChjdHguY3VycmVudFRpbWUgKyAwLjUpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQWxyZWFkeSBzdG9wcGVkXG4gICAgfVxuICB9XG5cbiAgcGxheUJvd1ZvbGxleSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdib3dfdHdhbmcnLCB7IHZvbHVtZTogMC43Miwgaml0dGVyOiAwLjA4IH0pO1xuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5tZ3IucGxheVNmeCgnYXJyb3dfd2hvb3NoJywgeyB2b2x1bWU6IDAuNDUsIGppdHRlcjogMC4xIH0pO1xuICAgIH0sIDgwKTtcbiAgfVxuXG4gIHBsYXlBcm1vckhpdCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdpbXBhY3RfYXJtb3InLCB7IHZvbHVtZTogMC42LCBqaXR0ZXI6IDAuMSwgbWluR2FwTXM6IDcwIH0pO1xuICB9XG5cbiAgcGxheVN0YWtlSGl0KCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2ltcGFjdF93b29kJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDEyMCB9KTtcbiAgfVxuXG4gIHBsYXlTdXBwbHlBcnJpdmFsKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ3dhZ29uX3N1cHBseScsIHsgdm9sdW1lOiAwLjM1LCBqaXR0ZXI6IDAuMDYsIG1pbkdhcE1zOiAzMDAgfSk7XG4gIH1cblxuICBwbGF5VGVudERlcGxveSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd0ZW50X2RlcGxveScsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICB9XG5cbiAgcGxheU1lZGFsKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ21lZGFsJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gIH1cblxuICBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IucGxheVNmeCgndWlfY2xpY2snLCB7IHZvbHVtZTogMC40NSwgaml0dGVyOiAwLjA1IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIEFSQ0hFUl9QT1NJVElPTlNfWCxcbiAgR1JBVklUWSxcbiAgUFhfUEVSX1lBUkQsXG4gIFJJREdFX0NSRVNUX1gsXG4gIFJJREdFX1RPUF9ZLFxuICBTVEFLRVNfWCxcbiAgVEVOVF9YLFxuICBWQUxMRVlfRkxPT1JfWSxcbiAgVkFMTEVZX1NUQVJUX1gsXG4gIFdBR09OX1gsXG4gIFdPUkxEX0hFSUdIVCxcbiAgV09STERfV0lEVEgsXG4gIGdldEdyb3VuZFNsb3BlQW5nbGUsXG4gIGdldEdyb3VuZFksXG4gIGdldExhdW5jaFNwZWVkLFxuICBnZXRXaW5kQWNjZWwsXG4gIHNhbXBsZVRyYWplY3RvcnksXG59IGZyb20gJy4uL3RlcnJhaW4nO1xuaW1wb3J0IHR5cGUge1xuICBBcnJvd0VudGl0eSxcbiAgRWR1Y2F0aW9uUG9wdXBJZCxcbiAgRW5lbXlFbnRpdHksXG4gIEVuZW15S2luZCxcbiAgR2FtZVNjcmVlbixcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIE1lZGFsSWQsXG4gIFN1cHBseVBhY2tldCxcbiAgU3VwcGx5UmF0ZU1vZGUsXG4gIFdlYXRoZXJTdGF0ZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBDcmVjeUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuXG5pbnRlcmZhY2UgV2F2ZUNvbmZpZyB7XG4gIHdhdmU6IG51bWJlcjtcbiAgdGl0bGU6IHN0cmluZztcbiAgY3Jvc3Nib3dtZW46IG51bWJlcjtcbiAgY2F2YWxyeTogbnVtYmVyO1xuICBzcGF3bkludGVydmFsOiBudW1iZXI7XG4gIHdpbmRNcHM6IG51bWJlcjtcbiAgcmFpbjogYm9vbGVhbjtcbn1cblxuY29uc3QgV0FWRVM6IFdhdmVDb25maWdbXSA9IFtcbiAge1xuICAgIHdhdmU6IDEsXG4gICAgdGl0bGU6ICdXYXZlIDE6IFNjb3V0aW5nIFNraXJtaXNoZXJzJyxcbiAgICBjcm9zc2Jvd21lbjogNCxcbiAgICBjYXZhbHJ5OiAwLFxuICAgIHNwYXduSW50ZXJ2YWw6IDMuMSxcbiAgICB3aW5kTXBzOiAwLFxuICAgIHJhaW46IGZhbHNlLFxuICB9LFxuICB7XG4gICAgd2F2ZTogMixcbiAgICB0aXRsZTogJ1dhdmUgMjogR2Vub2VzZSBDcm9zc2JvdyBBZHZhbmNlJyxcbiAgICBjcm9zc2Jvd21lbjogNSxcbiAgICBjYXZhbHJ5OiAyLFxuICAgIHNwYXduSW50ZXJ2YWw6IDIuNixcbiAgICB3aW5kTXBzOiAtNC41LCAvLyBIZWFkd2luZCFcbiAgICByYWluOiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIHdhdmU6IDMsXG4gICAgdGl0bGU6ICdXYXZlIDM6IEZpcnN0IENhdmFscnkgQ2hhcmdlJyxcbiAgICBjcm9zc2Jvd21lbjogMyxcbiAgICBjYXZhbHJ5OiA1LFxuICAgIHNwYXduSW50ZXJ2YWw6IDIuMyxcbiAgICB3aW5kTXBzOiAzLjUsIC8vIFRhaWx3aW5kIVxuICAgIHJhaW46IGZhbHNlLFxuICB9LFxuICB7XG4gICAgd2F2ZTogNCxcbiAgICB0aXRsZTogJ1dhdmUgNDogVGhlIENyXHUwMEU5Y3kgU3F1YWxsJyxcbiAgICBjcm9zc2Jvd21lbjogNSxcbiAgICBjYXZhbHJ5OiA1LFxuICAgIHNwYXduSW50ZXJ2YWw6IDIuMixcbiAgICB3aW5kTXBzOiAtNS41LFxuICAgIHJhaW46IHRydWUsXG4gIH0sXG4gIHtcbiAgICB3YXZlOiA1LFxuICAgIHRpdGxlOiAnV2F2ZSA1OiBHcmFuZCBBc3NhdWx0IG9uIHRoZSBSaWRnZScsXG4gICAgY3Jvc3Nib3dtZW46IDYsXG4gICAgY2F2YWxyeTogNyxcbiAgICBzcGF3bkludGVydmFsOiAxLjksXG4gICAgd2luZE1wczogLTYuNSxcbiAgICByYWluOiB0cnVlLFxuICB9LFxuXTtcblxuY29uc3QgU1VQUExZX0NPTkZJRzogUmVjb3JkPFxuICBTdXBwbHlSYXRlTW9kZSxcbiAgeyBpbnRlcnZhbDogbnVtYmVyOyBhcnJvd3NQZXJUcmlwOiBudW1iZXI7IGxhYmVsOiBzdHJpbmcgfVxuPiA9IHtcbiAgc2xvdzogeyBpbnRlcnZhbDogNC44LCBhcnJvd3NQZXJUcmlwOiA4LCBsYWJlbDogJ1Nsb3cnIH0sXG4gIHN0ZWFkeTogeyBpbnRlcnZhbDogMi43LCBhcnJvd3NQZXJUcmlwOiAxMiwgbGFiZWw6ICdTdGVhZHknIH0sXG4gIHN1cmdlOiB7IGludGVydmFsOiAxLjQ1LCBhcnJvd3NQZXJUcmlwOiAxNiwgbGFiZWw6ICdTdXJnZScgfSxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2NlbmVDYWxsYmFja3Mge1xuICBvblN0YXRlQ2hhbmdlOiAoc25hcHNob3Q6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xuICBvblRvYXN0OiAobWVzc2FnZTogc3RyaW5nKSA9PiB2b2lkO1xuICBvblJ1bkVuZGVkOiAodmljdG9yeTogYm9vbGVhbiwgc25hcHNob3Q6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgQ3JlY3lTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYXVkaW8hOiBDcmVjeUF1ZGlvO1xuICBwcml2YXRlIGNhbGxiYWNrcyE6IFNjZW5lQ2FsbGJhY2tzO1xuXG4gIC8vIFdvcmxkIGxheWVycyAmIGdyYXBoaWNzXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0ZXJyYWluR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGFyY0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBhcnJvd0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByYWluR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN1cHBseUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsYWJlbEdyb3VwOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dFtdID0gW107XG5cbiAgLy8gU3RhdGljIC8gc2VtaS1zdGF0aWMgd29ybGQgc3ByaXRlc1xuICBwcml2YXRlIHdhZ29uU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRlbnRTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc3Rha2VzU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHN0YWtlc0JhckJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBzdGFrZXNCYXJGaWxsITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBhcmNoZXJTcHJpdGVzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIGFyY2hlclJlY29pbDogbnVtYmVyW10gPSBbMCwgMCwgMF07XG5cbiAgLy8gRHluYW1pYyBlbnRpdGllc1xuICBwcml2YXRlIGVuZW1pZXM6IEVuZW15RW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBhcnJvd3M6IEFycm93RW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBzdXBwbHlQYWNrZXRzOiBTdXBwbHlQYWNrZXRbXSA9IFtdO1xuICBwcml2YXRlIHJhaW5Ecm9wczogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlcjsgbGVuOiBudW1iZXI7IHNwZDogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgbmV4dEVuZW15SWQgPSAxO1xuXG4gIC8vIFNpbXVsYXRpb24gc3RhdGVcbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSB3YXZlSW5kZXggPSAwO1xuICBwcml2YXRlIHNwYXduUXVldWU6IEVuZW15S2luZFtdID0gW107XG4gIHByaXZhdGUgc3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgd2F2ZUNsZWFyRGVsYXkgPSAwO1xuXG4gIC8vIFBsYXllciBjb250cm9scyAmIGJhbGxpc3RpY3NcbiAgcHJpdmF0ZSBhbmdsZURlZyA9IDM0O1xuICBwcml2YXRlIGRyYXdXZWlnaHRMYiA9IDEwNTtcbiAgcHJpdmF0ZSBmaXJlQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHN1cHBseVJhdGU6IFN1cHBseVJhdGVNb2RlID0gJ3N0ZWFkeSc7XG4gIHByaXZhdGUgc3VwcGx5U3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgcXVpdmVyQXJyb3dzID0gNDg7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWF4UXVpdmVyQXJyb3dzID0gNzI7XG4gIHByaXZhdGUgd2Fnb25BcnJvd3MgPSAxMiAqIDI0OyAvLyAxMiBzaGVhdmVzICgyODggYXJyb3dzKVxuICBwcml2YXRlIGV2ZXJSYW5EcnkgPSBmYWxzZTtcblxuICAvLyBXZWF0aGVyICYgU2hlbHRlciBUZW50XG4gIHByaXZhdGUgd2luZE1wcyA9IDA7XG4gIHByaXZhdGUgd2VhdGhlcjogV2VhdGhlclN0YXRlID0gJ2NsZWFyJztcbiAgcHJpdmF0ZSBib3dzdHJpbmdUZW5zaW9uID0gMTAwO1xuICBwcml2YXRlIHRlbnRVbmxvY2tlZCA9IGZhbHNlO1xuICBwcml2YXRlIHRlbnRBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0ZW50VGltZUxlZnQgPSAwO1xuICBwcml2YXRlIHRlbnRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgdXNlZFRlbnRJblJhaW4gPSBmYWxzZTtcblxuICAvLyBTdGFrZXMgZm9ydGlmaWNhdGlvblxuICBwcml2YXRlIHN0YWtlc0hwID0gMTAwO1xuICBwcml2YXRlIHJlYWRvbmx5IHN0YWtlc01heEhwID0gMTAwO1xuXG4gIC8vIFRlbGVtZXRyeSAmIE1lZGFsc1xuICBwcml2YXRlIHNpbVRpbWUgPSAwO1xuICBwcml2YXRlIHZvbGxleVRpbWVzdGFtcHM6IG51bWJlcltdID0gW107IC8vIHRpbWVzdGFtcHMgb2YgaW5kaXZpZHVhbCBhcnJvd3MgbG9vc2VkXG4gIHByaXZhdGUgY2FkZW5jZVBlck1pbiA9IDA7XG4gIHByaXZhdGUgcGVha0NhZGVuY2UgPSAwO1xuICBwcml2YXRlIGFycm93c0xvb3NlZCA9IDA7XG4gIHByaXZhdGUgYXJyb3dzSGl0ID0gMDtcbiAgcHJpdmF0ZSBlbmVtaWVzRGVmZWF0ZWQgPSAwO1xuICBwcml2YXRlIG1lZGFsczogU2V0PE1lZGFsSWQ+ID0gbmV3IFNldCgpO1xuXG4gIC8vIEVkdWNhdGlvbmFsIHBvcHVwcyAmIHR1dG9yaWFsXG4gIHByaXZhdGUgdHV0b3JpYWxTdGVwID0gMDtcbiAgcHJpdmF0ZSBhY3RpdmVQb3B1cDogRWR1Y2F0aW9uUG9wdXBJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNlZW5Qb3B1cHM6IFNldDxFZHVjYXRpb25Qb3B1cElkPiA9IG5ldyBTZXQoKTtcblxuICAvLyBJbnB1dCBoZWxwZXJzXG4gIHByaXZhdGUgaXNEcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICBwcml2YXRlIGN1cnNvcnM/OiBQaGFzZXIuVHlwZXMuSW5wdXQuS2V5Ym9hcmQuQ3Vyc29yS2V5cztcbiAgcHJpdmF0ZSBzcGFjZUtleT86IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIHByaXZhdGUga2V5Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIHVpU3luY0FjY3VtID0gMDtcbiAgcHJpdmF0ZSBwcmV2R2FtZXBhZEZpcmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwcmV2R2FtZXBhZFN1cHBseSA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZHYW1lcGFkVGVudCA9IGZhbHNlO1xuXG4gIC8vIENhY2hlZCB0cmFqZWN0b3J5IG1ldHJpY3NcbiAgcHJpdmF0ZSByaWRnZUJvbnVzWWFyZHMgPSAwO1xuICBwcml2YXRlIHByZWRpY3RlZFJhbmdlWWFyZHMgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdDcmVjeVNjZW5lJyk7XG4gIH1cblxuICBjb25maWd1cmUoYXVkaW86IENyZWN5QXVkaW8sIGNhbGxiYWNrczogU2NlbmVDYWxsYmFja3MpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfcGFyY2htZW50JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jcmVjeV9wYXJjaG1lbnRfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhcmNoZXInLCAnYXNzZXRzL3Nwcml0ZXMvZW5nbGlzaF9hcmNoZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YWdvbicsICdhc3NldHMvc3ByaXRlcy9zdXBwbHlfd2Fnb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdGFrZXMnLCAnYXNzZXRzL3Nwcml0ZXMvd29vZGVuX3N0YWtlcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RlbnQnLCAnYXNzZXRzL3Nwcml0ZXMvc2hlbHRlcl90ZW50LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2F2YWxyeScsICdhc3NldHMvc3ByaXRlcy9lbmVteV9jYXZhbHJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY3Jvc3Nib3dtYW4nLCAnYXNzZXRzL3Nwcml0ZXMvZW5lbXlfY3Jvc3Nib3dtYW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtZWRhbCcsICdhc3NldHMvc3ByaXRlcy9tZWRhbF9ob25vci5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNlYWRiYzAnKTtcblxuICAgIC8vIEJhY2tncm91bmQgcGFyY2htZW50IGlsbHVzdHJhdGlvblxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1dJRFRIICogMC41LCBXT1JMRF9IRUlHSFQgKiAwLjQ1LCAnYmdfcGFyY2htZW50Jyk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldERpc3BsYXlTaXplKFdPUkxEX1dJRFRIICsgMTIwLCBXT1JMRF9IRUlHSFQgKyAxMjApO1xuICAgIHRoaXMuYmdJbWFnZS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFRlcnJhaW4gZWxldmF0aW9uIGRpYWdyYW1cbiAgICB0aGlzLnRlcnJhaW5HZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuZHJhd1BhcmNobWVudFRlcnJhaW5EaWFncmFtKCk7XG5cbiAgICAvLyBTdXBwbHkgY2hhaW4gZ3JhcGhpY3MgKGRhc2hlZCBsaW5lICsgYW5pbWF0ZWQgc2hlYWYgcGFja2V0cylcbiAgICB0aGlzLnN1cHBseUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG5cbiAgICAvLyBTdXBwbHkgV2Fnb25cbiAgICBjb25zdCB3YWdvblkgPSBnZXRHcm91bmRZKFdBR09OX1gpO1xuICAgIHRoaXMud2Fnb25TcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFdBR09OX1gsIHdhZ29uWSArIDgsICd3YWdvbicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZSgwLjM4KVxuICAgICAgLnNldERlcHRoKDYpO1xuXG4gICAgLy8gU2hlbHRlciBUZW50IChoaWRkZW4gdW50aWwgZGVwbG95ZWQpXG4gICAgY29uc3QgdGVudFkgPSBnZXRHcm91bmRZKFRFTlRfWCk7XG4gICAgdGhpcy50ZW50U3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShURU5UX1gsIHRlbnRZICsgMTIsICd0ZW50JylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKDAuNTIpXG4gICAgICAuc2V0RGVwdGgoNi41KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpXG4gICAgICAuc2V0QWxwaGEoMC45Mik7XG5cbiAgICAvLyBFbmdsaXNoIExvbmdib3dtZW4gbGluZVxuICAgIHRoaXMuYXJjaGVyU3ByaXRlcyA9IEFSQ0hFUl9QT1NJVElPTlNfWC5tYXAoKGF4KSA9PiB7XG4gICAgICBjb25zdCBheSA9IGdldEdyb3VuZFkoYXgpO1xuICAgICAgcmV0dXJuIHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShheCwgYXkgKyA2LCAnYXJjaGVyJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRTY2FsZSgwLjM2KVxuICAgICAgICAuc2V0RGVwdGgoNyk7XG4gICAgfSk7XG5cbiAgICAvLyBQcmVwYXJlZCBXb29kZW4gU3Rha2VzIGF0IHRoZSByaWRnZSBjcmVzdFxuICAgIGNvbnN0IHN0YWtlc1kgPSBnZXRHcm91bmRZKFNUQUtFU19YKTtcbiAgICB0aGlzLnN0YWtlc1Nwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoU1RBS0VTX1gsIHN0YWtlc1kgKyAxNCwgJ3N0YWtlcycpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZSgwLjQyKVxuICAgICAgLnNldFJvdGF0aW9uKDAuMTgpXG4gICAgICAuc2V0RGVwdGgoOCk7XG5cbiAgICB0aGlzLnN0YWtlc0JhckJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoU1RBS0VTX1gsIHN0YWtlc1kgLSA3OCwgNjYsIDgsIDB4MmMyMDE1LCAwLjc4KVxuICAgICAgLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLnN0YWtlc0JhckZpbGwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShTVEFLRVNfWCAtIDMyLCBzdGFrZXNZIC0gNzgsIDY0LCA2LCAweDVjODA1NiwgMSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KVxuICAgICAgLnNldERlcHRoKDEyLjEpO1xuXG4gICAgLy8gVHJhamVjdG9yeSBhcmMgcHJldmlldyAmIGxpdmUgYXJyb3dzXG4gICAgdGhpcy5hcmNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcbiAgICB0aGlzLmFycm93R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNSk7XG4gICAgdGhpcy5yYWluR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMCk7XG5cbiAgICAvLyBJbml0aWFsaXplIHJhaW4gcGFydGljbGVzIHBvb2xcbiAgICB0aGlzLnJhaW5Ecm9wcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgOTU7IGkrKykge1xuICAgICAgdGhpcy5yYWluRHJvcHMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XSURUSCxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSAqIFdPUkxEX0hFSUdIVCxcbiAgICAgICAgbGVuOiAxNiArIE1hdGgucmFuZG9tKCkgKiAxNixcbiAgICAgICAgc3BkOiA1MjAgKyBNYXRoLnJhbmRvbSgpICogMjIwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRGlyZWN0IGNhbnZhcyBkcmFnLXRvLWFpbSBpbnRlcmFjdGlvblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvPy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5hY3RpdmVQb3B1cCkgcmV0dXJuO1xuICAgICAgdGhpcy5pc0RyYWdnaW5nQWltID0gdHJ1ZTtcbiAgICAgIHRoaXMuYWltRnJvbVdvcmxkUG9pbnQocG9pbnRlci53b3JsZFgsIHBvaW50ZXIud29ybGRZKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmdBaW0gfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCB0aGlzLmFjdGl2ZVBvcHVwKSByZXR1cm47XG4gICAgICB0aGlzLmFpbUZyb21Xb3JsZFBvaW50KHBvaW50ZXIud29ybGRYLCBwb2ludGVyLndvcmxkWSk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nQWltID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBjb250cm9sc1xuICAgIGlmICh0aGlzLmlucHV0LmtleWJvYXJkKSB7XG4gICAgICB0aGlzLmN1cnNvcnMgPSB0aGlzLmlucHV0LmtleWJvYXJkLmNyZWF0ZUN1cnNvcktleXMoKTtcbiAgICAgIHRoaXMuc3BhY2VLZXkgPSB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpO1xuICAgIH1cblxuICAgIC8vIFJlc3BvbnNpdmUgc2NhbGUgbWFuYWdlbWVudFxuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgfSk7XG4gICAgdGhpcy5oYW5kbGVSZXNpemUodGhpcy5zY2FsZS5nYW1lU2l6ZSk7XG5cbiAgICAvLyBSZXNldCBzdGF0ZSBjbGVhbmx5IGZvciB0aXRsZSBiYWNrZHJvcCBwcmV2aWV3XG4gICAgdGhpcy5yZXNldFN0YXRlRm9yU2NyZWVuKCd0aXRsZScpO1xuICAgIHRoaXMucmVkcmF3VHJhamVjdG9yeVByZXZpZXcoKTtcbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY2FtZXJhcyB8fCAhdGhpcy5jYW1lcmFzLm1haW4pIHJldHVybjtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoMzIwLCBnYW1lU2l6ZS53aWR0aCk7XG4gICAgY29uc3QgaCA9IE1hdGgubWF4KDI0MCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcblxuICAgIC8vIEFjY291bnQgZm9yIHRvcCBIVUQgYW5kIGJvdHRvbSBvcmRuYW5jZSBiYXIgc28gdGhlIHJpZGdlICYgdmFsbGV5IHNpdCBzcXVhcmVseSBpbiB2aWV3XG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGggPiB3ICogMS4wNTtcbiAgICBjb25zdCB1c2FibGVIID0gaXNQb3J0cmFpdCA/IGggKiAwLjY2IDogaCAqIDAuNzQ7XG4gICAgY29uc3Qgdmlld1NwYW5XID0gaXNQb3J0cmFpdCA/IDEzMjAgOiBXT1JMRF9XSURUSDtcbiAgICBjb25zdCB6b29tWCA9IHcgLyB2aWV3U3Bhblc7XG4gICAgY29uc3Qgem9vbVkgPSB1c2FibGVIIC8gKFdPUkxEX0hFSUdIVCAtIDgwKTtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoMC4yOCwgTWF0aC5taW4oem9vbVgsIHpvb21ZKSk7XG5cbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICBjb25zdCBjZW50ZXJYID0gaXNQb3J0cmFpdCA/IDc4MCA6IFdPUkxEX1dJRFRIICogMC41O1xuICAgIGNvbnN0IGNlbnRlclkgPSBpc1BvcnRyYWl0ID8gV09STERfSEVJR0hUICogMC41MiA6IFdPUkxEX0hFSUdIVCAqIDAuNDk7XG4gICAgY2FtLmNlbnRlck9uKGNlbnRlclgsIGNlbnRlclkpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3UGFyY2htZW50VGVycmFpbkRpYWdyYW0oKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMudGVycmFpbkdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgdGhpcy5sYWJlbEdyb3VwLmZvckVhY2goKHQpID0+IHQuZGVzdHJveSgpKTtcbiAgICB0aGlzLmxhYmVsR3JvdXAgPSBbXTtcblxuICAgIC8vIDEuIFN1YnRsZSBlbGV2YXRpb24gaG9yaXpvbnRhbCBncmlkIGxpbmVzIChwYXJjaG1lbnQgZHJhZnRpbmcgbGluZXMpXG4gICAgZy5saW5lU3R5bGUoMSwgMHg4YTcwNTIsIDAuMjUpO1xuICAgIGNvbnN0IGVsZXZNYXJrcyA9IFtcbiAgICAgIHsgeTogVkFMTEVZX0ZMT09SX1ksIGxhYmVsOiAnMG0gVmFsbGV5JyB9LFxuICAgICAgeyB5OiBWQUxMRVlfRkxPT1JfWSAtIDcwLCBsYWJlbDogJysxMG0nIH0sXG4gICAgICB7IHk6IFZBTExFWV9GTE9PUl9ZIC0gMTQwLCBsYWJlbDogJysyMG0nIH0sXG4gICAgICB7IHk6IFZBTExFWV9GTE9PUl9ZIC0gMjEwLCBsYWJlbDogJyszMG0nIH0sXG4gICAgICB7IHk6IFJJREdFX1RPUF9ZLCBsYWJlbDogJys0Mm0nIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IG1hcmsgb2YgZWxldk1hcmtzKSB7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oNDAsIG1hcmsueSk7XG4gICAgICBnLmxpbmVUbyhXT1JMRF9XSURUSCAtIDMwLCBtYXJrLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDE0LCBtYXJrLnkgLSA4LCBtYXJrLmxhYmVsLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBjb2xvcjogJyM1YzQ3MzInLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0RGVwdGgoNCk7XG4gICAgICB0aGlzLmxhYmVsR3JvdXAucHVzaChsYmwpO1xuICAgIH1cblxuICAgIC8vIDIuIFdhdGVyY29sb3IgZWFydGggY3Jvc3Mtc2VjdGlvbiBwb2x5Z29uXG4gICAgZy5maWxsU3R5bGUoMHhjOGIyODgsIDAuNzgpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oLTQwMCwgV09STERfSEVJR0hUICsgMjYwKTtcbiAgICBnLmxpbmVUbygtNDAwLCBnZXRHcm91bmRZKDApKTtcbiAgICBmb3IgKGxldCB4ID0gMDsgeCA8PSBXT1JMRF9XSURUSDsgeCArPSAxNikge1xuICAgICAgZy5saW5lVG8oeCwgZ2V0R3JvdW5kWSh4KSk7XG4gICAgfVxuICAgIGcubGluZVRvKFdPUkxEX1dJRFRIICsgNDAwLCBnZXRHcm91bmRZKFdPUkxEX1dJRFRIKSk7XG4gICAgZy5saW5lVG8oV09STERfV0lEVEggKyA0MDAsIFdPUkxEX0hFSUdIVCArIDI2MCk7XG4gICAgZy5jbG9zZVBhdGgoKTtcbiAgICBnLmZpbGxQYXRoKCk7XG5cbiAgICAvLyBEZWVwZXIgc3Vic29pbCB3YXRlcmNvbG9yIGJhbmRcbiAgICBnLmZpbGxTdHlsZSgweGIwOTY2YiwgMC40OCk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbygtNDAwLCBXT1JMRF9IRUlHSFQgKyAyNjApO1xuICAgIGcubGluZVRvKC00MDAsIGdldEdyb3VuZFkoMCkgKyA0Nik7XG4gICAgZm9yIChsZXQgeCA9IDA7IHggPD0gV09STERfV0lEVEg7IHggKz0gMjQpIHtcbiAgICAgIGcubGluZVRvKHgsIGdldEdyb3VuZFkoeCkgKyA0Nik7XG4gICAgfVxuICAgIGcubGluZVRvKFdPUkxEX1dJRFRIICsgNDAwLCBnZXRHcm91bmRZKFdPUkxEX1dJRFRIKSArIDQ2KTtcbiAgICBnLmxpbmVUbyhXT1JMRF9XSURUSCArIDQwMCwgV09STERfSEVJR0hUICsgMjYwKTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIC8vIFNvZnQgc2FnZS1ncmVlbiBncmFzcyB0b3Agc3Ryb2tlXG4gICAgZy5saW5lU3R5bGUoOSwgMHg3YzhmNjIsIDAuNjUpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZm9yIChsZXQgeCA9IDA7IHggPD0gV09STERfV0lEVEg7IHggKz0gMTQpIHtcbiAgICAgIGNvbnN0IHkgPSBnZXRHcm91bmRZKHgpO1xuICAgICAgaWYgKHggPT09IDApIGcubW92ZVRvKHgsIHkgKyAzKTtcbiAgICAgIGVsc2UgZy5saW5lVG8oeCwgeSArIDMpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIENyaXNwIHNlcGlhIGluayB0ZXJyYWluIGNvbnRvdXIgbGluZVxuICAgIGcubGluZVN0eWxlKDMsIDB4M2IyYTFhLCAwLjkyKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGZvciAobGV0IHggPSAwOyB4IDw9IFdPUkxEX1dJRFRIOyB4ICs9IDEwKSB7XG4gICAgICBjb25zdCB5ID0gZ2V0R3JvdW5kWSh4KTtcbiAgICAgIGlmICh4ID09PSAwKSBnLm1vdmVUbyh4LCB5KTtcbiAgICAgIGVsc2UgZy5saW5lVG8oeCwgeSk7XG4gICAgfVxuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gQXJjaGl0ZWN0dXJhbCBjcm9zcy1oYXRjaGluZyB1bmRlciB0aGUgc3RlZXAgcmlkZ2Ugc2xvcGVcbiAgICBnLmxpbmVTdHlsZSgxLjIsIDB4NWM0NjMwLCAwLjMyKTtcbiAgICBmb3IgKGxldCB4ID0gMzYwOyB4IDw9IDc0MDsgeCArPSAyMCkge1xuICAgICAgY29uc3QgeSA9IGdldEdyb3VuZFkoeCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeCwgeSArIDYpO1xuICAgICAgZy5saW5lVG8oeCAtIDE4LCB5ICsgMzgpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gRGlzdGFuY2UgeWFyZGFnZSBtYXJrZXJzIGFsb25nIHRoZSB2YWxsZXkgZmxvb3JcbiAgICBjb25zdCBvcmlnaW5YID0gQVJDSEVSX1BPU0lUSU9OU19YWzFdO1xuICAgIGZvciAobGV0IHlkID0gNTA7IHlkIDw9IDI1MDsgeWQgKz0gNTApIHtcbiAgICAgIGNvbnN0IG14ID0gb3JpZ2luWCArIHlkICogUFhfUEVSX1lBUkQ7XG4gICAgICBpZiAobXggPiBXT1JMRF9XSURUSCAtIDQwKSBicmVhaztcbiAgICAgIGNvbnN0IG15ID0gZ2V0R3JvdW5kWShteCk7XG4gICAgICBnLmxpbmVTdHlsZSgyLCAweDRhMzYyMywgMC43NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8obXgsIG15KTtcbiAgICAgIGcubGluZVRvKG14LCBteSArIDE2KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChteCwgbXkgKyAyMCwgYCR7eWR9IHlkYCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgY29sb3I6ICcjM2UyZDFjJyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgIC5zZXREZXB0aCg0KTtcbiAgICAgIHRoaXMubGFiZWxHcm91cC5wdXNoKGxibCk7XG4gICAgfVxuXG4gICAgLy8gRGlhZ3JhbSBhbm5vdGF0aW9uc1xuICAgIGNvbnN0IGFubm9TdHlsZTogUGhhc2VyLlR5cGVzLkdhbWVPYmplY3RzLlRleHQuVGV4dFN0eWxlID0ge1xuICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgY29sb3I6ICcjM2IyOTE5JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgIH07XG4gICAgdGhpcy5sYWJlbEdyb3VwLnB1c2goXG4gICAgICB0aGlzLmFkZC50ZXh0KFdBR09OX1gsIGdldEdyb3VuZFkoV0FHT05fWCkgKyAyMiwgJ1N1cHBseSBXYWdvbicsIGFubm9TdHlsZSkuc2V0T3JpZ2luKDAuNSwgMCkuc2V0RGVwdGgoNCksXG4gICAgICB0aGlzLmFkZC50ZXh0KDI5MCwgZ2V0R3JvdW5kWSgyOTApICsgMjIsICdFbmdsaXNoIFJpZGdlIExpbmUnLCBhbm5vU3R5bGUpLnNldE9yaWdpbigwLjUsIDApLnNldERlcHRoKDQpLFxuICAgICAgdGhpcy5hZGQudGV4dChTVEFLRVNfWCAtIDI0LCBnZXRHcm91bmRZKFNUQUtFU19YKSArIDM0LCAnUHJlcGFyZWQgU3Rha2VzJywgYW5ub1N0eWxlKS5zZXRPcmlnaW4oMC41LCAwKS5zZXREZXB0aCg0KSxcbiAgICAgIHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDQ2MCwgNTIwLCAnU3RlZXAgUmlkZ2UgU2xvcGVcXG4oRXh0ZW5kcyBSYW5nZSknLCB7XG4gICAgICAgICAgLi4uYW5ub1N0eWxlLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgY29sb3I6ICcjNWE0MzJiJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgICAuc2V0RGVwdGgoNClcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldFN0YXRlRm9yU2NyZWVuKHRhcmdldFNjcmVlbjogR2FtZVNjcmVlbik6IHZvaWQge1xuICAgIC8vIENsZWFyIGR5bmFtaWMgZW50aXRpZXNcbiAgICB0aGlzLmVuZW1pZXMuZm9yRWFjaCgoZSkgPT4ge1xuICAgICAgZS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgZS5ocEJhckJnLmRlc3Ryb3koKTtcbiAgICAgIGUuaHBCYXJGaWxsLmRlc3Ryb3koKTtcbiAgICB9KTtcbiAgICB0aGlzLmVuZW1pZXMgPSBbXTtcbiAgICB0aGlzLmFycm93cyA9IFtdO1xuICAgIHRoaXMuc3VwcGx5UGFja2V0cyA9IFtdO1xuICAgIHRoaXMudm9sbGV5VGltZXN0YW1wcyA9IFtdO1xuICAgIHRoaXMubmV4dEVuZW15SWQgPSAxO1xuXG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLndhdmVJbmRleCA9IDA7XG4gICAgdGhpcy5zcGF3blF1ZXVlID0gW107XG4gICAgdGhpcy5zcGF3blRpbWVyID0gMS4yO1xuICAgIHRoaXMud2F2ZUNsZWFyRGVsYXkgPSAwO1xuXG4gICAgdGhpcy5hbmdsZURlZyA9IDM0O1xuICAgIHRoaXMuZHJhd1dlaWdodExiID0gMTA1O1xuICAgIHRoaXMuZmlyZUNvb2xkb3duID0gMDtcbiAgICB0aGlzLnN1cHBseVJhdGUgPSAnc3RlYWR5JztcbiAgICB0aGlzLnN1cHBseVNwYXduVGltZXIgPSAxLjI7XG4gICAgdGhpcy5xdWl2ZXJBcnJvd3MgPSA0ODtcbiAgICB0aGlzLndhZ29uQXJyb3dzID0gMTIgKiAyNDtcbiAgICB0aGlzLmV2ZXJSYW5EcnkgPSBmYWxzZTtcblxuICAgIHRoaXMud2luZE1wcyA9IDA7XG4gICAgdGhpcy53ZWF0aGVyID0gJ2NsZWFyJztcbiAgICB0aGlzLmJvd3N0cmluZ1RlbnNpb24gPSAxMDA7XG4gICAgdGhpcy50ZW50VW5sb2NrZWQgPSBmYWxzZTtcbiAgICB0aGlzLnRlbnRBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnRlbnRUaW1lTGVmdCA9IDA7XG4gICAgdGhpcy50ZW50Q29vbGRvd24gPSAwO1xuICAgIHRoaXMudXNlZFRlbnRJblJhaW4gPSBmYWxzZTtcbiAgICB0aGlzLnRlbnRTcHJpdGU/LnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5zdGFrZXNIcCA9IHRoaXMuc3Rha2VzTWF4SHA7XG4gICAgdGhpcy5zdGFrZXNTcHJpdGU/LnNldEFscGhhKDEpO1xuICAgIHRoaXMudXBkYXRlU3Rha2VzQmFyKCk7XG5cbiAgICB0aGlzLnNpbVRpbWUgPSAwO1xuICAgIHRoaXMuY2FkZW5jZVBlck1pbiA9IDA7XG4gICAgdGhpcy5wZWFrQ2FkZW5jZSA9IDA7XG4gICAgdGhpcy5hcnJvd3NMb29zZWQgPSAwO1xuICAgIHRoaXMuYXJyb3dzSGl0ID0gMDtcbiAgICB0aGlzLmVuZW1pZXNEZWZlYXRlZCA9IDA7XG4gICAgdGhpcy5tZWRhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnNlZW5Qb3B1cHMuY2xlYXIoKTtcbiAgICB0aGlzLmFjdGl2ZVBvcHVwID0gbnVsbDtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IHRhcmdldFNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gMCA6IC0xO1xuXG4gICAgdGhpcy5hdWRpbz8uc2V0UmFpbkFtYmllbmNlKGZhbHNlKTtcbiAgICB0aGlzLmFycm93R2Z4Py5jbGVhcigpO1xuICAgIHRoaXMucmFpbkdmeD8uY2xlYXIoKTtcbiAgICB0aGlzLnN1cHBseUdmeD8uY2xlYXIoKTtcblxuICAgIGlmICh0YXJnZXRTY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGFydFdhdmUoMCk7XG4gICAgfVxuICB9XG5cbiAgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpbz8ucGxheUNsaWNrKCk7XG4gICAgdGhpcy5yZXNldFN0YXRlRm9yU2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgfVxuXG4gIHJlc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gIH1cblxuICBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICB9XG5cbiAgc2V0QWltKGFuZ2xlRGVnOiBudW1iZXIsIGRyYXdXZWlnaHRMYjogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hbmdsZURlZyA9IE1hdGgubWF4KDEyLCBNYXRoLm1pbig2OCwgTWF0aC5yb3VuZChhbmdsZURlZykpKTtcbiAgICB0aGlzLmRyYXdXZWlnaHRMYiA9IE1hdGgubWF4KDY1LCBNYXRoLm1pbigxNDAsIE1hdGgucm91bmQoZHJhd1dlaWdodExiIC8gNSkgKiA1KSk7XG4gICAgdGhpcy5yZWRyYXdUcmFqZWN0b3J5UHJldmlldygpO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIGFpbUZyb21Xb3JsZFBvaW50KHd4OiBudW1iZXIsIHd5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydFggPSBBUkNIRVJfUE9TSVRJT05TX1hbMV07XG4gICAgY29uc3Qgc3RhcnRZID0gZ2V0R3JvdW5kWShzdGFydFgpIC0gNDg7XG4gICAgY29uc3QgZHggPSBNYXRoLm1heCg2MCwgd3ggLSBzdGFydFgpO1xuICAgIGNvbnN0IGR5ID0gc3RhcnRZIC0gd3k7XG4gICAgLy8gTWFwIGN1cnNvciBwb3NpdGlvbiBzbW9vdGhseSB0byBlbGV2YXRpb24gYW5nbGUgYW5kIGRyYXcgd2VpZ2h0XG4gICAgY29uc3QgcmF3QW5nbGUgPSAoTWF0aC5hdGFuMihkeSArIGR4ICogMC4zNiwgZHgpICogMTgwKSAvIE1hdGguUEk7XG4gICAgY29uc3QgY2xhbXBlZEFuZ2xlID0gTWF0aC5tYXgoMTQsIE1hdGgubWluKDY2LCByYXdBbmdsZSkpO1xuICAgIGNvbnN0IGRpc3ROb3JtID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgKGR4IC0gMTYwKSAvIDEwODApKTtcbiAgICBjb25zdCBkcmF3ID0gNjUgKyBkaXN0Tm9ybSAqIDc1O1xuICAgIHRoaXMuc2V0QWltKGNsYW1wZWRBbmdsZSwgZHJhdyk7XG4gIH1cblxuICBzZXRTdXBwbHlSYXRlKG1vZGU6IFN1cHBseVJhdGVNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbz8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvPy5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnN1cHBseVJhdGUgPSBtb2RlO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBkZXBsb3lUZW50KCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgIXRoaXMudGVudFVubG9ja2VkIHx8IHRoaXMudGVudEFjdGl2ZSB8fCB0aGlzLnRlbnRDb29sZG93biA+IDApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy50ZW50QWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLnRlbnRUaW1lTGVmdCA9IDE0O1xuICAgIHRoaXMudGVudFNwcml0ZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgIHRoaXMuYXVkaW8/LnBsYXlUZW50RGVwbG95KCk7XG4gICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ3JhaW4nICYmICF0aGlzLnVzZWRUZW50SW5SYWluKSB7XG4gICAgICB0aGlzLnVzZWRUZW50SW5SYWluID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXdhcmRNZWRhbCgnZHJ5X3N0cmluZ3MnKTtcbiAgICB9XG4gICAgdGhpcy5jYWxsYmFja3M/Lm9uVG9hc3QoJ1NoZWx0ZXIgVGVudCBEZXBsb3llZCBcdTIwMTQgQm93c3RyaW5ncyBEcnlpbmcgUmFwaWRseSEnKTtcbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgYWR2YW5jZVR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8/LnBsYXlDbGljaygpO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA8IDApIHJldHVybjtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPj0gMykge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAtMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgKz0gMTtcbiAgICB9XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgfVxuXG4gIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvPy5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IC0xO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBkaXNtaXNzUG9wdXAoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbz8ucGxheUNsaWNrKCk7XG4gICAgdGhpcy5hY3RpdmVQb3B1cCA9IG51bGw7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclBvcHVwKGlkOiBFZHVjYXRpb25Qb3B1cElkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VlblBvcHVwcy5oYXMoaWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuUG9wdXBzLmFkZChpZCk7XG4gICAgdGhpcy5hY3RpdmVQb3B1cCA9IGlkO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIGF3YXJkTWVkYWwoaWQ6IE1lZGFsSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tZWRhbHMuaGFzKGlkKSkgcmV0dXJuO1xuICAgIHRoaXMubWVkYWxzLmFkZChpZCk7XG4gICAgdGhpcy5zY29yZSArPSAyNTA7XG4gICAgdGhpcy5hdWRpbz8ucGxheU1lZGFsKCk7XG4gICAgdGhpcy5jYWxsYmFja3M/Lm9uVG9hc3QoJ0hpc3RvcmljYWwgSG9ub3IgTWVkYWwgRWFybmVkIScpO1xuICAgIGlmIChpZCA9PT0gJ3N0ZWFkeV9jYWRlbmNlJykge1xuICAgICAgdGhpcy50cmlnZ2VyUG9wdXAoJ2hvbm9yX21lZGFsJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBmaXJlVm9sbGV5KCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5hY3RpdmVQb3B1cCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmZpcmVDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGFycm93c1RvRmlyZSA9IE1hdGgubWluKDMsIHRoaXMucXVpdmVyQXJyb3dzKTtcbiAgICBpZiAoYXJyb3dzVG9GaXJlIDw9IDApIHtcbiAgICAgIHRoaXMuZXZlclJhbkRyeSA9IHRydWU7XG4gICAgICB0aGlzLmNhbGxiYWNrcz8ub25Ub2FzdCgnUXVpdmVycyBFbXB0eSEgSW5jcmVhc2UgV2Fnb24gU3VwcGx5IFJhdGUuJyk7XG4gICAgICB0aGlzLnRyaWdnZXJQb3B1cCgncmVzdXBwbHlfbG93Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gQXV0by1jb21wbGV0ZSBmaW5hbCB0dXRvcmlhbCBzdGVwIG9uIGZpcnN0IHZvbGxleVxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMykge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAtMTtcbiAgICB9XG5cbiAgICB0aGlzLnF1aXZlckFycm93cyAtPSBhcnJvd3NUb0ZpcmU7XG4gICAgaWYgKHRoaXMucXVpdmVyQXJyb3dzID09PSAwKSB7XG4gICAgICB0aGlzLmV2ZXJSYW5EcnkgPSB0cnVlO1xuICAgIH1cbiAgICB0aGlzLmZpcmVDb29sZG93biA9IDAuNzI7XG4gICAgdGhpcy5hdWRpbz8ucGxheUJvd1ZvbGxleSgpO1xuXG4gICAgY29uc3QgYmFzZVNwZWVkID0gZ2V0TGF1bmNoU3BlZWQodGhpcy5kcmF3V2VpZ2h0TGIsIHRoaXMuYm93c3RyaW5nVGVuc2lvbik7XG4gICAgY29uc3QgYmFzZVJhZCA9ICh0aGlzLmFuZ2xlRGVnICogTWF0aC5QSSkgLyAxODA7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFycm93c1RvRmlyZTsgaSsrKSB7XG4gICAgICBjb25zdCBheCA9IEFSQ0hFUl9QT1NJVElPTlNfWFtpICUgQVJDSEVSX1BPU0lUSU9OU19YLmxlbmd0aF07XG4gICAgICBjb25zdCBheSA9IGdldEdyb3VuZFkoYXgpIC0gNDg7XG4gICAgICAvLyBUaWdodCBoaXN0b3JpY2FsIHZvbGxleSBzcHJlYWRcbiAgICAgIGNvbnN0IGFuZ2xlSml0dGVyID0gKGkgLSAxKSAqIDAuMDIyICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4wMTU7XG4gICAgICBjb25zdCBzcGVlZEppdHRlciA9IDEgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjAzNTtcbiAgICAgIGNvbnN0IHZ4ID0gTWF0aC5jb3MoYmFzZVJhZCArIGFuZ2xlSml0dGVyKSAqIGJhc2VTcGVlZCAqIHNwZWVkSml0dGVyO1xuICAgICAgY29uc3QgdnkgPSAtTWF0aC5zaW4oYmFzZVJhZCArIGFuZ2xlSml0dGVyKSAqIGJhc2VTcGVlZCAqIHNwZWVkSml0dGVyO1xuICAgICAgY29uc3QgZG1nID0gTWF0aC5yb3VuZCgyOCArICh0aGlzLmRyYXdXZWlnaHRMYiAtIDY1KSAqIDAuMzIgKiAodGhpcy5ib3dzdHJpbmdUZW5zaW9uIC8gMTAwKSk7XG5cbiAgICAgIHRoaXMuYXJyb3dzLnB1c2goe1xuICAgICAgICB4OiBheCArIDE0LFxuICAgICAgICB5OiBheSxcbiAgICAgICAgdngsXG4gICAgICAgIHZ5LFxuICAgICAgICBkYW1hZ2U6IGRtZyxcbiAgICAgICAgc3R1Y2s6IGZhbHNlLFxuICAgICAgICBzdHVja1RpbWVyOiAwLFxuICAgICAgICBhbmdsZTogTWF0aC5hdGFuMih2eSwgdngpLFxuICAgICAgICB0cmFpbDogW3sgeDogYXggKyAxNCwgeTogYXkgfV0sXG4gICAgICB9KTtcbiAgICAgIHRoaXMuYXJjaGVyUmVjb2lsW2kgJSB0aGlzLmFyY2hlclJlY29pbC5sZW5ndGhdID0gMTtcbiAgICAgIHRoaXMuYXJyb3dzTG9vc2VkICs9IDE7XG4gICAgICB0aGlzLnZvbGxleVRpbWVzdGFtcHMucHVzaCh0aGlzLnNpbVRpbWUpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnF1aXZlckFycm93cyA8PSAxMiAmJiB0aGlzLndhZ29uQXJyb3dzID4gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyUG9wdXAoJ3Jlc3VwcGx5X2xvdycpO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlQ2FkZW5jZU1ldHJpYygpO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0V2F2ZShpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy53YXZlSW5kZXggPSBpbmRleDtcbiAgICBjb25zdCBjZmcgPSBXQVZFU1tpbmRleF07XG4gICAgdGhpcy53aW5kTXBzID0gY2ZnLndpbmRNcHM7XG4gICAgdGhpcy53ZWF0aGVyID0gY2ZnLnJhaW4gPyAncmFpbicgOiAnY2xlYXInO1xuICAgIHRoaXMuYXVkaW8/LnNldFJhaW5BbWJpZW5jZShjZmcucmFpbik7XG5cbiAgICAvLyBCdWlsZCBpbnRlcmxlYXZlZCBlbmVteSBzcGF3biBxdWV1ZVxuICAgIGNvbnN0IHF1ZXVlOiBFbmVteUtpbmRbXSA9IFtdO1xuICAgIGNvbnN0IG1heExlbiA9IE1hdGgubWF4KGNmZy5jcm9zc2Jvd21lbiwgY2ZnLmNhdmFscnkpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbWF4TGVuOyBpKyspIHtcbiAgICAgIGlmIChpIDwgY2ZnLmNyb3NzYm93bWVuKSBxdWV1ZS5wdXNoKCdjcm9zc2Jvd21hbicpO1xuICAgICAgaWYgKGkgPCBjZmcuY2F2YWxyeSkgcXVldWUucHVzaCgnY2F2YWxyeScpO1xuICAgIH1cbiAgICB0aGlzLnNwYXduUXVldWUgPSBxdWV1ZTtcbiAgICB0aGlzLnNwYXduVGltZXIgPSAxLjQ7XG5cbiAgICB0aGlzLmNhbGxiYWNrcz8ub25Ub2FzdChjZmcudGl0bGUpO1xuXG4gICAgLy8gQ29udGV4dHVhbCBLLTEyIGVkdWNhdGlvbmFsIHBvcHVwcyB3aGVuIG5ldyBtZWNoYW5pY3MgZGVidXRcbiAgICBpZiAoY2ZnLndhdmUgPT09IDIpIHtcbiAgICAgIHRoaXMudHJpZ2dlclBvcHVwKCd3aW5kX2RyaWZ0Jyk7XG4gICAgfSBlbHNlIGlmIChjZmcud2F2ZSA9PT0gNCkge1xuICAgICAgdGhpcy50ZW50VW5sb2NrZWQgPSB0cnVlO1xuICAgICAgdGhpcy50cmlnZ2VyUG9wdXAoJ3JhaW5zdG9ybScpO1xuICAgIH1cblxuICAgIHRoaXMucmVkcmF3VHJhamVjdG9yeVByZXZpZXcoKTtcbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkVuZW15KGtpbmQ6IEVuZW15S2luZCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0WCA9IFdPUkxEX1dJRFRIIC0gMjU7XG4gICAgY29uc3Qgc3RhcnRZID0gZ2V0R3JvdW5kWShzdGFydFgpO1xuICAgIGNvbnN0IGlzQ2F2ID0ga2luZCA9PT0gJ2NhdmFscnknO1xuICAgIGNvbnN0IG1heEhwID0gaXNDYXYgPyA4OCA6IDQ4O1xuICAgIGNvbnN0IHNwZWVkID0gaXNDYXYgPyA2MiA6IDM0O1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSArIDYsIGlzQ2F2ID8gJ2NhdmFscnknIDogJ2Nyb3NzYm93bWFuJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKGlzQ2F2ID8gMC40MiA6IDAuMzYpXG4gICAgICAuc2V0RGVwdGgoOSk7XG5cbiAgICBjb25zdCBocEJhckJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoc3RhcnRYLCBzdGFydFkgLSAoaXNDYXYgPyA5OCA6IDg4KSwgNTAsIDcsIDB4MmMyMDE1LCAwLjc4KVxuICAgICAgLnNldERlcHRoKDExKTtcbiAgICBjb25zdCBocEJhckZpbGwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShzdGFydFggLSAyNCwgc3RhcnRZIC0gKGlzQ2F2ID8gOTggOiA4OCksIDQ4LCA1LCAweGE4MzgyZiwgMSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KVxuICAgICAgLnNldERlcHRoKDExLjEpO1xuXG4gICAgdGhpcy5lbmVtaWVzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dEVuZW15SWQrKyxcbiAgICAgIGtpbmQsXG4gICAgICB4OiBzdGFydFgsXG4gICAgICB5OiBzdGFydFksXG4gICAgICBocDogbWF4SHAsXG4gICAgICBtYXhIcCxcbiAgICAgIHNwZWVkLFxuICAgICAgaGl0UmFkaXVzOiBpc0NhdiA/IDQ0IDogMzQsXG4gICAgICBzY29yZVZhbHVlOiBpc0NhdiA/IDE1MCA6IDkwLFxuICAgICAgYXRTdGFrZXM6IGZhbHNlLFxuICAgICAgYXR0YWNrVGltZXI6IDAsXG4gICAgICBoaXRGbGFzaDogMCxcbiAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICBzcHJpdGUsXG4gICAgICBocEJhckJnLFxuICAgICAgaHBCYXJGaWxsLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvciA9ICcjOGYyZDI2Jyk6IHZvaWQge1xuICAgIGNvbnN0IHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjZjZlZGQ5JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDIyKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0LFxuICAgICAgeTogeSAtIDQyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogOTUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVN0YWtlc0JhcigpOiB2b2lkIHtcbiAgICBjb25zdCBwY3QgPSBNYXRoLm1heCgwLCB0aGlzLnN0YWtlc0hwIC8gdGhpcy5zdGFrZXNNYXhIcCk7XG4gICAgdGhpcy5zdGFrZXNCYXJGaWxsLndpZHRoID0gNjQgKiBwY3Q7XG4gICAgdGhpcy5zdGFrZXNCYXJGaWxsLmZpbGxDb2xvciA9IHBjdCA+IDAuNSA/IDB4NWM4MDU2IDogcGN0ID4gMC4yNSA/IDB4YzI4YjJjIDogMHhhODM4MmY7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhZGVuY2VNZXRyaWMoKTogdm9pZCB7XG4gICAgLy8gUm9sbGluZyAyMC1zZWNvbmQgd2luZG93IHNjYWxlZCB0byBhcnJvd3MvbWludXRlXG4gICAgY29uc3QgY3V0b2ZmID0gdGhpcy5zaW1UaW1lIC0gMjA7XG4gICAgd2hpbGUgKHRoaXMudm9sbGV5VGltZXN0YW1wcy5sZW5ndGggPiAwICYmIHRoaXMudm9sbGV5VGltZXN0YW1wc1swXSA8IGN1dG9mZikge1xuICAgICAgdGhpcy52b2xsZXlUaW1lc3RhbXBzLnNoaWZ0KCk7XG4gICAgfVxuICAgIGNvbnN0IHdpbmRvd1NlYyA9IE1hdGgubWF4KDYsIE1hdGgubWluKDIwLCB0aGlzLnNpbVRpbWUgfHwgNikpO1xuICAgIHRoaXMuY2FkZW5jZVBlck1pbiA9IE1hdGgucm91bmQoKHRoaXMudm9sbGV5VGltZXN0YW1wcy5sZW5ndGggLyB3aW5kb3dTZWMpICogNjApO1xuICAgIGlmICh0aGlzLmNhZGVuY2VQZXJNaW4gPiB0aGlzLnBlYWtDYWRlbmNlKSB7XG4gICAgICB0aGlzLnBlYWtDYWRlbmNlID0gdGhpcy5jYWRlbmNlUGVyTWluO1xuICAgIH1cbiAgICBpZiAodGhpcy5jYWRlbmNlUGVyTWluID49IDI4ICYmIHRoaXMuYXJyb3dzTG9vc2VkID49IDEyKSB7XG4gICAgICB0aGlzLmF3YXJkTWVkYWwoJ3N0ZWFkeV9jYWRlbmNlJyk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhTXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGFNcyAvIDEwMDApO1xuICAgIHRoaXMucG9sbEtleWJvYXJkQW5kR2FtZXBhZChkdCk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwcml2YXRlIHBvbGxLZXlib2FyZEFuZEdhbWVwYWQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkIHx8IHRoaXMuYWN0aXZlUG9wdXApIHJldHVybjtcblxuICAgIC8vIEtleWJvYXJkIGFpbSAmIGZpcmVcbiAgICBsZXQgYW5nbGVEZWx0YSA9IDA7XG4gICAgbGV0IGRyYXdEZWx0YSA9IDA7XG4gICAgaWYgKHRoaXMuY3Vyc29ycz8udXA/LmlzRG93bikgYW5nbGVEZWx0YSArPSAzMiAqIGR0O1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LmRvd24/LmlzRG93bikgYW5nbGVEZWx0YSAtPSAzMiAqIGR0O1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LnJpZ2h0Py5pc0Rvd24pIGRyYXdEZWx0YSArPSA0NSAqIGR0O1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LmxlZnQ/LmlzRG93bikgZHJhd0RlbHRhIC09IDQ1ICogZHQ7XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnRcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzPy5bMF07XG4gICAgaWYgKHBhZCkge1xuICAgICAgY29uc3QgYXhYID0gTWF0aC5hYnMocGFkLmF4ZXNbMF0gfHwgMCkgPiAwLjIyID8gcGFkLmF4ZXNbMF0gOiAwO1xuICAgICAgY29uc3QgYXhZID0gTWF0aC5hYnMocGFkLmF4ZXNbMV0gfHwgMCkgPiAwLjIyID8gcGFkLmF4ZXNbMV0gOiAwO1xuICAgICAgYW5nbGVEZWx0YSAtPSBheFkgKiAzNiAqIGR0O1xuICAgICAgZHJhd0RlbHRhICs9IGF4WCAqIDUwICogZHQ7XG5cbiAgICAgIGNvbnN0IGZpcmVCdG4gPSBCb29sZWFuKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkIHx8IHBhZC5idXR0b25zWzddPy5wcmVzc2VkKTtcbiAgICAgIGlmIChmaXJlQnRuICYmICF0aGlzLnByZXZHYW1lcGFkRmlyZSkgdGhpcy5maXJlVm9sbGV5KCk7XG4gICAgICB0aGlzLnByZXZHYW1lcGFkRmlyZSA9IGZpcmVCdG47XG5cbiAgICAgIGNvbnN0IHN1cHBseUJ0biA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQpO1xuICAgICAgaWYgKHN1cHBseUJ0biAmJiAhdGhpcy5wcmV2R2FtZXBhZFN1cHBseSkge1xuICAgICAgICBjb25zdCBvcmRlcjogU3VwcGx5UmF0ZU1vZGVbXSA9IFsnc2xvdycsICdzdGVhZHknLCAnc3VyZ2UnXTtcbiAgICAgICAgY29uc3QgbmV4dCA9IG9yZGVyWyhvcmRlci5pbmRleE9mKHRoaXMuc3VwcGx5UmF0ZSkgKyAxKSAlIG9yZGVyLmxlbmd0aF07XG4gICAgICAgIHRoaXMuc2V0U3VwcGx5UmF0ZShuZXh0KTtcbiAgICAgIH1cbiAgICAgIHRoaXMucHJldkdhbWVwYWRTdXBwbHkgPSBzdXBwbHlCdG47XG5cbiAgICAgIGNvbnN0IHRlbnRCdG4gPSBCb29sZWFuKHBhZC5idXR0b25zWzNdPy5wcmVzc2VkKTtcbiAgICAgIGlmICh0ZW50QnRuICYmICF0aGlzLnByZXZHYW1lcGFkVGVudCkgdGhpcy5kZXBsb3lUZW50KCk7XG4gICAgICB0aGlzLnByZXZHYW1lcGFkVGVudCA9IHRlbnRCdG47XG4gICAgfVxuXG4gICAgaWYgKE1hdGguYWJzKGFuZ2xlRGVsdGEpID4gMC4wMSB8fCBNYXRoLmFicyhkcmF3RGVsdGEpID4gMC4wMSkge1xuICAgICAgdGhpcy5hbmdsZURlZyA9IE1hdGgubWF4KDEyLCBNYXRoLm1pbig2OCwgdGhpcy5hbmdsZURlZyArIGFuZ2xlRGVsdGEpKTtcbiAgICAgIHRoaXMuZHJhd1dlaWdodExiID0gTWF0aC5tYXgoNjUsIE1hdGgubWluKDE0MCwgdGhpcy5kcmF3V2VpZ2h0TGIgKyBkcmF3RGVsdGEpKTtcbiAgICAgIHRoaXMucmVkcmF3VHJhamVjdG9yeVByZXZpZXcoKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5rZXlDb29sZG93biA+IDApIHRoaXMua2V5Q29vbGRvd24gLT0gZHQ7XG4gICAgaWYgKHRoaXMuc3BhY2VLZXkgJiYgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMuc3BhY2VLZXkpICYmIHRoaXMua2V5Q29vbGRvd24gPD0gMCkge1xuICAgICAgdGhpcy5maXJlVm9sbGV5KCk7XG4gICAgICB0aGlzLmtleUNvb2xkb3duID0gMC4xNTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogRGV0ZXJtaW5pc3RpYyBzaW11bGF0aW9uIHRpY2sgKGFsc28gaW52b2tlZCBkaXJlY3RseSBieSB3aW5kb3cuZ2FtZS5zaW0oc2Vjb25kcykpLlxuICAgKi9cbiAgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIEFuaW1hdGUgYXJjaGVycyByZWNvaWwgZXZlbiBpbiBpZGxlXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmFyY2hlclNwcml0ZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh0aGlzLmFyY2hlclJlY29pbFtpXSA+IDApIHtcbiAgICAgICAgdGhpcy5hcmNoZXJSZWNvaWxbaV0gPSBNYXRoLm1heCgwLCB0aGlzLmFyY2hlclJlY29pbFtpXSAtIGR0ICogNC41KTtcbiAgICAgICAgdGhpcy5hcmNoZXJTcHJpdGVzW2ldLnNldFJvdGF0aW9uKC10aGlzLmFyY2hlclJlY29pbFtpXSAqIDAuMTQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkIHx8IHRoaXMuYWN0aXZlUG9wdXApIHtcbiAgICAgIHRoaXMucmVkcmF3VHJhamVjdG9yeVByZXZpZXcoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnNpbVRpbWUgKz0gZHQ7XG4gICAgaWYgKHRoaXMuZmlyZUNvb2xkb3duID4gMCkgdGhpcy5maXJlQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmZpcmVDb29sZG93biAtIGR0KTtcblxuICAgIC8vIDEuIFdlYXRoZXIsIEJvd3N0cmluZyBUZW5zaW9uICYgU2hlbHRlciBUZW50XG4gICAgaWYgKHRoaXMudGVudEFjdGl2ZSkge1xuICAgICAgdGhpcy50ZW50VGltZUxlZnQgLT0gZHQ7XG4gICAgICBpZiAodGhpcy50ZW50VGltZUxlZnQgPD0gMCkge1xuICAgICAgICB0aGlzLnRlbnRBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy50ZW50VGltZUxlZnQgPSAwO1xuICAgICAgICB0aGlzLnRlbnRDb29sZG93biA9IDEwO1xuICAgICAgICB0aGlzLnRlbnRTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnRlbnRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMudGVudENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy50ZW50Q29vbGRvd24gLSBkdCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ3JhaW4nKSB7XG4gICAgICBpZiAodGhpcy50ZW50QWN0aXZlKSB7XG4gICAgICAgIC8vIFNoZWx0ZXIgdGVudCBkcmllcyBib3dzdHJpbmdzIHJhcGlkbHkhXG4gICAgICAgIHRoaXMuYm93c3RyaW5nVGVuc2lvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5ib3dzdHJpbmdUZW5zaW9uICsgMTYgKiBkdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBSYWluIGxvd2VycyBib3dzdHJpbmcgdGVuc2lvbiBkb3duIHRvIH41NSVcbiAgICAgICAgdGhpcy5ib3dzdHJpbmdUZW5zaW9uID0gTWF0aC5tYXgoNTUsIHRoaXMuYm93c3RyaW5nVGVuc2lvbiAtIDcuNSAqIGR0KTtcbiAgICAgICAgaWYgKHRoaXMuYm93c3RyaW5nVGVuc2lvbiA8IDg0ICYmIHRoaXMudGVudFVubG9ja2VkICYmICF0aGlzLnNlZW5Qb3B1cHMuaGFzKCdzaGVsdGVyX3RlbnQnKSkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlclBvcHVwKCdzaGVsdGVyX3RlbnQnKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBEcnkgYWlyIG5hdHVyYWxseSByZXN0b3JlcyB0ZW5zaW9uXG4gICAgICB0aGlzLmJvd3N0cmluZ1RlbnNpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuYm93c3RyaW5nVGVuc2lvbiArIDkgKiBkdCk7XG4gICAgfVxuXG4gICAgLy8gMi4gV2Fnb24tdG8tTGluZSBTaGVhZi1BcnJvdyBSZXN1cHBseSBDaGFpblxuICAgIGNvbnN0IHN1cENmZyA9IFNVUFBMWV9DT05GSUdbdGhpcy5zdXBwbHlSYXRlXTtcbiAgICB0aGlzLnN1cHBseVNwYXduVGltZXIgLT0gZHQ7XG4gICAgaWYgKFxuICAgICAgdGhpcy5zdXBwbHlTcGF3blRpbWVyIDw9IDAgJiZcbiAgICAgIHRoaXMud2Fnb25BcnJvd3MgPiAwICYmXG4gICAgICB0aGlzLnF1aXZlckFycm93cyA8IHRoaXMubWF4UXVpdmVyQXJyb3dzXG4gICAgKSB7XG4gICAgICB0aGlzLnN1cHBseVNwYXduVGltZXIgPSBzdXBDZmcuaW50ZXJ2YWw7XG4gICAgICBjb25zdCBhbW91bnQgPSBNYXRoLm1pbihzdXBDZmcuYXJyb3dzUGVyVHJpcCwgdGhpcy53YWdvbkFycm93cyk7XG4gICAgICB0aGlzLndhZ29uQXJyb3dzIC09IGFtb3VudDtcbiAgICAgIHRoaXMuc3VwcGx5UGFja2V0cy5wdXNoKHsgdDogMCwgYXJyb3dzOiBhbW91bnQgfSk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3VwcGx5UGFja2V0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMuc3VwcGx5UGFja2V0c1tpXTtcbiAgICAgIHAudCArPSBkdCAqICh0aGlzLnN1cHBseVJhdGUgPT09ICdzdXJnZScgPyAwLjk1IDogdGhpcy5zdXBwbHlSYXRlID09PSAnc3RlYWR5JyA/IDAuNjUgOiAwLjQ1KTtcbiAgICAgIGlmIChwLnQgPj0gMSkge1xuICAgICAgICBjb25zdCBhZGRlZCA9IE1hdGgubWluKHAuYXJyb3dzLCB0aGlzLm1heFF1aXZlckFycm93cyAtIHRoaXMucXVpdmVyQXJyb3dzKTtcbiAgICAgICAgdGhpcy5xdWl2ZXJBcnJvd3MgKz0gYWRkZWQ7XG4gICAgICAgIC8vIFJldHVybiBvdmVyZmxvdyB0byB3YWdvblxuICAgICAgICB0aGlzLndhZ29uQXJyb3dzICs9IHAuYXJyb3dzIC0gYWRkZWQ7XG4gICAgICAgIHRoaXMuYXVkaW8/LnBsYXlTdXBwbHlBcnJpdmFsKCk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoQVJDSEVSX1BPU0lUSU9OU19YWzBdLCBSSURHRV9UT1BfWSAtIDc1LCBgKyR7YWRkZWR9IEFycm93c2AsICcjNGE2NjQ4Jyk7XG4gICAgICAgIHRoaXMuc3VwcGx5UGFja2V0cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuZHJhd1N1cHBseUNoYWluKCk7XG5cbiAgICAvLyAzLiBXYXZlIFNwYXduaW5nXG4gICAgY29uc3Qgd2F2ZUNmZyA9IFdBVkVTW3RoaXMud2F2ZUluZGV4XTtcbiAgICBpZiAodGhpcy5zcGF3blF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnNwYXduVGltZXIgPD0gMCkge1xuICAgICAgICBjb25zdCBuZXh0S2luZCA9IHRoaXMuc3Bhd25RdWV1ZS5zaGlmdCgpITtcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KG5leHRLaW5kKTtcbiAgICAgICAgdGhpcy5zcGF3blRpbWVyID0gd2F2ZUNmZy5zcGF3bkludGVydmFsO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5lbmVtaWVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgdGhpcy53YXZlQ2xlYXJEZWxheSArPSBkdDtcbiAgICAgIGlmICh0aGlzLndhdmVDbGVhckRlbGF5ID49IDEuOCkge1xuICAgICAgICB0aGlzLndhdmVDbGVhckRlbGF5ID0gMDtcbiAgICAgICAgaWYgKHRoaXMud2F2ZUluZGV4ICsgMSA8IFdBVkVTLmxlbmd0aCkge1xuICAgICAgICAgIC8vIFJlc3VwcGx5IHdhZ29uIGdldHMgYSBmcmVzaCBzaGVhZiBiZXR3ZWVuIHdhdmVzXG4gICAgICAgICAgdGhpcy53YWdvbkFycm93cyArPSAyNDtcbiAgICAgICAgICB0aGlzLnN0YXJ0V2F2ZSh0aGlzLndhdmVJbmRleCArIDEpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIFZpY3RvcnkhXG4gICAgICAgICAgdGhpcy5hd2FyZE1lZGFsKCdyaWRnZV9rZWVwZXInKTtcbiAgICAgICAgICBpZiAoIXRoaXMuZXZlclJhbkRyeSkge1xuICAgICAgICAgICAgdGhpcy5hd2FyZE1lZGFsKCdtYXN0ZXJfcXVhcnRlcm1hc3RlcicpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmZpbmlzaFJ1bih0cnVlKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBVcGRhdGUgQXJyb3dzICYgQ29sbGlzaW9uc1xuICAgIGNvbnN0IGF4V2luZCA9IGdldFdpbmRBY2NlbCh0aGlzLndpbmRNcHMpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmFycm93cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYSA9IHRoaXMuYXJyb3dzW2ldO1xuICAgICAgaWYgKGEuc3R1Y2spIHtcbiAgICAgICAgYS5zdHVja1RpbWVyIC09IGR0O1xuICAgICAgICBpZiAoYS5zdHVja1RpbWVyIDw9IDApIHRoaXMuYXJyb3dzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGEudnggKz0gYXhXaW5kICogZHQ7XG4gICAgICBhLnZ5ICs9IEdSQVZJVFkgKiBkdDtcbiAgICAgIGEueCArPSBhLnZ4ICogZHQ7XG4gICAgICBhLnkgKz0gYS52eSAqIGR0O1xuICAgICAgYS5hbmdsZSA9IE1hdGguYXRhbjIoYS52eSwgYS52eCk7XG4gICAgICBhLnRyYWlsLnB1c2goeyB4OiBhLngsIHk6IGEueSB9KTtcbiAgICAgIGlmIChhLnRyYWlsLmxlbmd0aCA+IDcpIGEudHJhaWwuc2hpZnQoKTtcblxuICAgICAgLy8gQ2hlY2sgZW5lbXkgaGl0XG4gICAgICBsZXQgaGl0RW5lbXkgPSBmYWxzZTtcbiAgICAgIGZvciAobGV0IGogPSB0aGlzLmVuZW1pZXMubGVuZ3RoIC0gMTsgaiA+PSAwOyBqLS0pIHtcbiAgICAgICAgY29uc3QgZSA9IHRoaXMuZW5lbWllc1tqXTtcbiAgICAgICAgY29uc3QgY2VudGVyWSA9IGUueSAtIChlLmtpbmQgPT09ICdjYXZhbHJ5JyA/IDQ2IDogNDIpO1xuICAgICAgICBjb25zdCBkeCA9IGEueCAtIGUueDtcbiAgICAgICAgY29uc3QgZHkgPSBhLnkgLSBjZW50ZXJZO1xuICAgICAgICBpZiAoZHggKiBkeCArIGR5ICogZHkgPD0gZS5oaXRSYWRpdXMgKiBlLmhpdFJhZGl1cykge1xuICAgICAgICAgIGUuaHAgLT0gYS5kYW1hZ2U7XG4gICAgICAgICAgZS5oaXRGbGFzaCA9IDAuMTQ7XG4gICAgICAgICAgZS5zcHJpdGUuc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICAgICAgICB0aGlzLmFycm93c0hpdCArPSAxO1xuICAgICAgICAgIHRoaXMuYXVkaW8/LnBsYXlBcm1vckhpdCgpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZS54LCBjZW50ZXJZIC0gMjgsIGAtJHthLmRhbWFnZX1gLCAnIzhmMmQyNicpO1xuXG4gICAgICAgICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5zY29yZSArPSBlLnNjb3JlVmFsdWU7XG4gICAgICAgICAgICB0aGlzLmVuZW1pZXNEZWZlYXRlZCArPSAxO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChlLngsIGNlbnRlclkgLSA1MiwgYCske2Uuc2NvcmVWYWx1ZX1gLCAnI2IwN2QyNCcpO1xuICAgICAgICAgICAgZS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgZS5ocEJhckJnLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIGUuaHBCYXJGaWxsLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIHRoaXMuZW5lbWllcy5zcGxpY2UoaiwgMSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuYXJyb3dzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBoaXRFbmVteSA9IHRydWU7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChoaXRFbmVteSkgY29udGludWU7XG5cbiAgICAgIC8vIEdyb3VuZCBpbXBhY3RcbiAgICAgIGNvbnN0IGd5ID0gZ2V0R3JvdW5kWShhLngpO1xuICAgICAgaWYgKGEueSA+PSBneSkge1xuICAgICAgICBhLnkgPSBneTtcbiAgICAgICAgYS5zdHVjayA9IHRydWU7XG4gICAgICAgIGEuc3R1Y2tUaW1lciA9IDIuNjtcbiAgICAgIH0gZWxzZSBpZiAoYS54ID4gV09STERfV0lEVEggKyA5MCB8fCBhLnggPCAtNjApIHtcbiAgICAgICAgdGhpcy5hcnJvd3Muc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFVwZGF0ZSBBZHZhbmNpbmcgRW5lbWllcyAmIFByZXBhcmVkIFdvb2RlbiBTdGFrZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5lbmVtaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBlID0gdGhpcy5lbmVtaWVzW2ldO1xuICAgICAgaWYgKGUuaGl0Rmxhc2ggPiAwKSB7XG4gICAgICAgIGUuaGl0Rmxhc2ggLT0gZHQ7XG4gICAgICAgIGlmIChlLmhpdEZsYXNoIDw9IDApIHtcbiAgICAgICAgICBlLnNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBTbG9wZSBzbG93cyB1cGhpbGwgbW92ZW1lbnQhXG4gICAgICBjb25zdCBzbG9wZU11bHQgPSBlLnggPCBWQUxMRVlfU1RBUlRfWCA/IDAuNjIgOiAxLjA7XG4gICAgICBjb25zdCBzdG9wWCA9IFNUQUtFU19YICsgNDY7XG5cbiAgICAgIGlmIChlLnggPiBzdG9wWCkge1xuICAgICAgICBlLnggLT0gZS5zcGVlZCAqIHNsb3BlTXVsdCAqIGR0O1xuICAgICAgICBlLnkgPSBnZXRHcm91bmRZKGUueCk7XG4gICAgICAgIGUuYm9iUGhhc2UgKz0gZHQgKiAoZS5raW5kID09PSAnY2F2YWxyeScgPyAxMSA6IDcpO1xuICAgICAgICBlLnNwcml0ZS5zZXRQb3NpdGlvbihlLngsIGUueSArIDYgKyBNYXRoLnNpbihlLmJvYlBoYXNlKSAqIDIuNSk7XG4gICAgICAgIGUuc3ByaXRlLnNldFJvdGF0aW9uKGdldEdyb3VuZFNsb3BlQW5nbGUoZS54KSAqIDAuNDUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmVhY2hlZCB0aGUgcHJlcGFyZWQgd29vZGVuIHN0YWtlcyFcbiAgICAgICAgaWYgKCFlLmF0U3Rha2VzKSB7XG4gICAgICAgICAgZS5hdFN0YWtlcyA9IHRydWU7XG4gICAgICAgICAgLy8gQ2F2YWxyeSBpbXBhbGUgdGhlbXNlbHZlcyBvbiBhbmdsZWQgd29vZGVuIHN0YWtlcyBmb3IgaGVhdnkgcmVjb2lsIGRhbWFnZSFcbiAgICAgICAgICBpZiAoZS5raW5kID09PSAnY2F2YWxyeScpIHtcbiAgICAgICAgICAgIGUuaHAgLT0gMzY7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvPy5wbGF5U3Rha2VIaXQoKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoU1RBS0VTX1ggKyAxOCwgZ2V0R3JvdW5kWShTVEFLRVNfWCkgLSA3MCwgJ1NUQUtFUyBIT0xEISAtMzYnLCAnIzRhNjY0OCcpO1xuICAgICAgICAgICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgICAgICAgICB0aGlzLnNjb3JlICs9IGUuc2NvcmVWYWx1ZTtcbiAgICAgICAgICAgICAgdGhpcy5lbmVtaWVzRGVmZWF0ZWQgKz0gMTtcbiAgICAgICAgICAgICAgZS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgICBlLmhwQmFyQmcuZGVzdHJveSgpO1xuICAgICAgICAgICAgICBlLmhwQmFyRmlsbC5kZXN0cm95KCk7XG4gICAgICAgICAgICAgIHRoaXMuZW5lbWllcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBlLmF0dGFja1RpbWVyICs9IGR0O1xuICAgICAgICBpZiAoZS5hdHRhY2tUaW1lciA+PSAxLjM1KSB7XG4gICAgICAgICAgZS5hdHRhY2tUaW1lciA9IDA7XG4gICAgICAgICAgY29uc3Qgc3Rha2VEbWcgPSBlLmtpbmQgPT09ICdjYXZhbHJ5JyA/IDkgOiA1O1xuICAgICAgICAgIHRoaXMuc3Rha2VzSHAgPSBNYXRoLm1heCgwLCB0aGlzLnN0YWtlc0hwIC0gc3Rha2VEbWcpO1xuICAgICAgICAgIHRoaXMuYXVkaW8/LnBsYXlTdGFrZUhpdCgpO1xuICAgICAgICAgIHRoaXMudXBkYXRlU3Rha2VzQmFyKCk7XG4gICAgICAgICAgaWYgKHRoaXMuc3Rha2VzSHAgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5maW5pc2hSdW4oZmFsc2UpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBTeW5jIEhQIGJhclxuICAgICAgY29uc3QgYmFyWSA9IGUueSAtIChlLmtpbmQgPT09ICdjYXZhbHJ5JyA/IDk4IDogODgpO1xuICAgICAgZS5ocEJhckJnLnNldFBvc2l0aW9uKGUueCwgYmFyWSk7XG4gICAgICBlLmhwQmFyRmlsbC5zZXRQb3NpdGlvbihlLnggLSAyNCwgYmFyWSk7XG4gICAgICBlLmhwQmFyRmlsbC53aWR0aCA9IE1hdGgubWF4KDAsIChlLmhwIC8gZS5tYXhIcCkgKiA0OCk7XG4gICAgfVxuXG4gICAgLy8gNi4gUmVuZGVyIEFycm93cywgUmFpbiwgYW5kIFRyYWplY3RvcnkgQXJjXG4gICAgdGhpcy5kcmF3QXJyb3dzKCk7XG4gICAgdGhpcy5kcmF3UmFpbihkdCk7XG4gICAgdGhpcy5yZWRyYXdUcmFqZWN0b3J5UHJldmlldygpO1xuICAgIHRoaXMudXBkYXRlQ2FkZW5jZU1ldHJpYygpO1xuXG4gICAgLy8gVGhyb3R0bGUgRE9NIEhVRCB1cGRhdGVzIHRvIH4xMCBIelxuICAgIHRoaXMudWlTeW5jQWNjdW0gKz0gZHQ7XG4gICAgaWYgKHRoaXMudWlTeW5jQWNjdW0gPj0gMC4xKSB7XG4gICAgICB0aGlzLnVpU3luY0FjY3VtID0gMDtcbiAgICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U3VwcGx5Q2hhaW4oKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuc3VwcGx5R2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIERhc2hlZCBpbmsgc3VwcGx5IHJvdXRlIGZyb20gV2Fnb24gdG8gQXJjaGVyc1xuICAgIGNvbnN0IHkxID0gZ2V0R3JvdW5kWShXQUdPTl9YKSAtIDI0O1xuICAgIGNvbnN0IHkyID0gZ2V0R3JvdW5kWShBUkNIRVJfUE9TSVRJT05TX1hbMF0pIC0gMjQ7XG4gICAgZy5saW5lU3R5bGUoMiwgMHg2ZTUzMzUsIDAuNDUpO1xuICAgIGNvbnN0IHN0ZXBzID0gMTA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSArPSAyKSB7XG4gICAgICBjb25zdCB0MCA9IGkgLyBzdGVwcztcbiAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGkgKyAxKSAvIHN0ZXBzKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhXQUdPTl9YICsgMzUgKyAoQVJDSEVSX1BPU0lUSU9OU19YWzBdIC0gV0FHT05fWCAtIDU1KSAqIHQwLCB5MSArICh5MiAtIHkxKSAqIHQwKTtcbiAgICAgIGcubGluZVRvKFdBR09OX1ggKyAzNSArIChBUkNIRVJfUE9TSVRJT05TX1hbMF0gLSBXQUdPTl9YIC0gNTUpICogdDEsIHkxICsgKHkyIC0geTEpICogdDEpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gTW92aW5nIHNoZWFmLWFycm93IGJ1bmRsZXMgYWxvbmcgdGhlIHN1cHBseSBsaW5lXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuc3VwcGx5UGFja2V0cykge1xuICAgICAgY29uc3QgcHggPSBXQUdPTl9YICsgMzUgKyAoQVJDSEVSX1BPU0lUSU9OU19YWzBdIC0gV0FHT05fWCAtIDU1KSAqIHAudDtcbiAgICAgIGNvbnN0IHB5ID0geTEgKyAoeTIgLSB5MSkgKiBwLnQgLSBNYXRoLnNpbihwLnQgKiBNYXRoLlBJKSAqIDE4O1xuICAgICAgZy5maWxsU3R5bGUoMHhiMDdkMjQsIDEpO1xuICAgICAgZy5saW5lU3R5bGUoMiwgMHgyYzIwMTUsIDEpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QocHggLSAxMCwgcHkgLSA2LCAyMCwgMTIsIDMpO1xuICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdChweCAtIDEwLCBweSAtIDYsIDIwLCAxMiwgMyk7XG4gICAgICAvLyBUaW55IGZlYXRoZXIgZmxldGNoaW5nIGFjY2VudFxuICAgICAgZy5maWxsU3R5bGUoMHg4ZjJkMjYsIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKHB4ICsgOCwgcHksIDMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Fycm93cygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5hcnJvd0dmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGEgb2YgdGhpcy5hcnJvd3MpIHtcbiAgICAgIC8vIFNvZnQgaW5rIG1vdGlvbiB0cmFpbFxuICAgICAgaWYgKCFhLnN0dWNrICYmIGEudHJhaWwubGVuZ3RoID4gMSkge1xuICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4NWM0NjMyLCAwLjM1KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oYS50cmFpbFswXS54LCBhLnRyYWlsWzBdLnkpO1xuICAgICAgICBmb3IgKGxldCBrID0gMTsgayA8IGEudHJhaWwubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgICBnLmxpbmVUbyhhLnRyYWlsW2tdLngsIGEudHJhaWxba10ueSk7XG4gICAgICAgIH1cbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxlbiA9IDI0O1xuICAgICAgY29uc3QgZHggPSBNYXRoLmNvcyhhLmFuZ2xlKSAqIGxlbjtcbiAgICAgIGNvbnN0IGR5ID0gTWF0aC5zaW4oYS5hbmdsZSkgKiBsZW47XG5cbiAgICAgIC8vIFdvb2RlbiBzaGFmdFxuICAgICAgZy5saW5lU3R5bGUoMi41LCAweDJjMjAxNSwgYS5zdHVjayA/IDAuNjUgOiAxKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhhLnggLSBkeCwgYS55IC0gZHkpO1xuICAgICAgZy5saW5lVG8oYS54LCBhLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIENyaW1zb24gZmxldGNoaW5nXG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4OGYyZDI2LCBhLnN0dWNrID8gMC42IDogMSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oYS54IC0gZHgsIGEueSAtIGR5KTtcbiAgICAgIGcubGluZVRvKGEueCAtIGR4ICogMC43MiwgYS55IC0gZHkgKiAwLjcyKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JhaW4oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnJhaW5HZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGlmICh0aGlzLndlYXRoZXIgIT09ICdyYWluJykgcmV0dXJuO1xuXG4gICAgLy8gU3VidGxlIGNvb2wgc2xhdGUgc3Rvcm0gd2FzaCBvdmVyIHRoZSBwYXJjaG1lbnQgc2t5XG4gICAgZy5maWxsU3R5bGUoMHgzYjU4NzAsIDAuMTQpO1xuICAgIGcuZmlsbFJlY3QoMCwgMCwgV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG5cbiAgICAvLyBTbGFudGVkIGluayByYWluIHN0cmVha3NcbiAgICBnLmxpbmVTdHlsZSgxLjUsIDB4M2I1ODcwLCAwLjU1KTtcbiAgICBjb25zdCB3aW5kU2xhbnQgPSB0aGlzLndpbmRNcHMgKiAxMjtcbiAgICBmb3IgKGNvbnN0IGQgb2YgdGhpcy5yYWluRHJvcHMpIHtcbiAgICAgIGQueSArPSBkLnNwZCAqIGR0O1xuICAgICAgZC54ICs9IHdpbmRTbGFudCAqIGR0O1xuICAgICAgaWYgKGQueSA+IFdPUkxEX0hFSUdIVCkge1xuICAgICAgICBkLnkgPSAtMjA7XG4gICAgICAgIGQueCA9IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XSURUSDtcbiAgICAgIH1cbiAgICAgIGlmIChkLnggPCAwKSBkLnggKz0gV09STERfV0lEVEg7XG4gICAgICBpZiAoZC54ID4gV09STERfV0lEVEgpIGQueCAtPSBXT1JMRF9XSURUSDtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhkLngsIGQueSk7XG4gICAgICBnLmxpbmVUbyhkLnggKyB3aW5kU2xhbnQgKiAwLjA0LCBkLnkgKyBkLmxlbik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1RyYWplY3RvcnlQcmV2aWV3KCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmFyY0dmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBzdGFydFggPSBBUkNIRVJfUE9TSVRJT05TX1hbMV0gKyAxNDtcbiAgICBjb25zdCBzdGFydFkgPSBnZXRHcm91bmRZKEFSQ0hFUl9QT1NJVElPTlNfWFsxXSkgLSA0ODtcblxuICAgIC8vIDEuIElmIHdpbmQgaXMgYWN0aXZlLCBkcmF3IGEgZmFpbnQgbm8td2luZCByZWZlcmVuY2UgYXJjIHNvIHN0dWRlbnRzIHZpc3VhbGx5IHNlZSBXaW5kIERyaWZ0IVxuICAgIGlmIChNYXRoLmFicyh0aGlzLndpbmRNcHMpID49IDAuNSkge1xuICAgICAgY29uc3QgY2FsbUFyYyA9IHNhbXBsZVRyYWplY3RvcnkoXG4gICAgICAgIHN0YXJ0WCxcbiAgICAgICAgc3RhcnRZLFxuICAgICAgICB0aGlzLmFuZ2xlRGVnLFxuICAgICAgICB0aGlzLmRyYXdXZWlnaHRMYixcbiAgICAgICAgdGhpcy5ib3dzdHJpbmdUZW5zaW9uLFxuICAgICAgICAwXG4gICAgICApO1xuICAgICAgZy5maWxsU3R5bGUoMHg1YTQ2MzIsIDAuMjgpO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBjYWxtQXJjLnBvaW50cy5sZW5ndGg7IGkgKz0gMikge1xuICAgICAgICBnLmZpbGxDaXJjbGUoY2FsbUFyYy5wb2ludHNbaV0ueCwgY2FsbUFyYy5wb2ludHNbaV0ueSwgMi41KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBMaXZlIHdpbmQtYWRqdXN0ZWQgcGFyYWJvbGljIGFyY1xuICAgIGNvbnN0IGFyYyA9IHNhbXBsZVRyYWplY3RvcnkoXG4gICAgICBzdGFydFgsXG4gICAgICBzdGFydFksXG4gICAgICB0aGlzLmFuZ2xlRGVnLFxuICAgICAgdGhpcy5kcmF3V2VpZ2h0TGIsXG4gICAgICB0aGlzLmJvd3N0cmluZ1RlbnNpb24sXG4gICAgICB0aGlzLndpbmRNcHNcbiAgICApO1xuICAgIHRoaXMucHJlZGljdGVkUmFuZ2VZYXJkcyA9IGFyYy5yYW5nZVlhcmRzO1xuICAgIHRoaXMucmlkZ2VCb251c1lhcmRzID0gYXJjLnJpZGdlQm9udXNZYXJkcztcblxuICAgIGNvbnN0IGFyY0NvbG9yID0gdGhpcy53ZWF0aGVyID09PSAncmFpbicgJiYgIXRoaXMudGVudEFjdGl2ZSA/IDB4M2I1ODcwIDogMHg4ZjJkMjY7XG4gICAgZy5maWxsU3R5bGUoYXJjQ29sb3IsIDAuODUpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgYXJjLnBvaW50cy5sZW5ndGg7IGkgKz0gMikge1xuICAgICAgY29uc3QgcHQgPSBhcmMucG9pbnRzW2ldO1xuICAgICAgZy5maWxsQ2lyY2xlKHB0LngsIHB0LnksIGkgJSA0ID09PSAxID8gMy44IDogMi42KTtcbiAgICB9XG5cbiAgICAvLyBMYW5kaW5nIHRhcmdldCByZXRpY2xlIG9uIGdyb3VuZFxuICAgIGcubGluZVN0eWxlKDIuNSwgYXJjQ29sb3IsIDAuOSk7XG4gICAgZy5zdHJva2VDaXJjbGUoYXJjLmxhbmRpbmdYLCBhcmMubGFuZGluZ1ksIDE2KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKGFyYy5sYW5kaW5nWCAtIDIyLCBhcmMubGFuZGluZ1kpO1xuICAgIGcubGluZVRvKGFyYy5sYW5kaW5nWCArIDIyLCBhcmMubGFuZGluZ1kpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hSdW4odmljdG9yeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gdmljdG9yeSA/ICd2aWN0b3J5JyA6ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5hdWRpbz8uc2V0UmFpbkFtYmllbmNlKGZhbHNlKTtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTdGF0ZVNuYXBzaG90KCk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25SdW5FbmRlZCh2aWN0b3J5LCBzbmFwKTtcbiAgfVxuXG4gIGdldFN0YXRlU25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogTWF0aC5jZWlsKHRoaXMuc3Rha2VzSHAgLyAyMCksXG4gICAgICB3YXZlOiB0aGlzLndhdmVJbmRleCArIDEsXG4gICAgICBtYXhXYXZlczogV0FWRVMubGVuZ3RoLFxuICAgICAgYW5nbGVEZWc6IE1hdGgucm91bmQodGhpcy5hbmdsZURlZyksXG4gICAgICBkcmF3V2VpZ2h0TGI6IE1hdGgucm91bmQodGhpcy5kcmF3V2VpZ2h0TGIpLFxuICAgICAgc3VwcGx5UmF0ZTogdGhpcy5zdXBwbHlSYXRlLFxuICAgICAgcXVpdmVyQXJyb3dzOiB0aGlzLnF1aXZlckFycm93cyxcbiAgICAgIG1heFF1aXZlckFycm93czogdGhpcy5tYXhRdWl2ZXJBcnJvd3MsXG4gICAgICB3YWdvblNoZWF2ZXM6IE1hdGguY2VpbCh0aGlzLndhZ29uQXJyb3dzIC8gMjQpLFxuICAgICAgY2FkZW5jZVBlck1pbjogdGhpcy5jYWRlbmNlUGVyTWluLFxuICAgICAgcGVha0NhZGVuY2U6IHRoaXMucGVha0NhZGVuY2UsXG4gICAgICB3aW5kTXBzOiB0aGlzLndpbmRNcHMsXG4gICAgICB3ZWF0aGVyOiB0aGlzLndlYXRoZXIsXG4gICAgICBib3dzdHJpbmdUZW5zaW9uOiBNYXRoLnJvdW5kKHRoaXMuYm93c3RyaW5nVGVuc2lvbiksXG4gICAgICB0ZW50VW5sb2NrZWQ6IHRoaXMudGVudFVubG9ja2VkLFxuICAgICAgdGVudEFjdGl2ZTogdGhpcy50ZW50QWN0aXZlLFxuICAgICAgdGVudFRpbWVMZWZ0OiBNYXRoLmNlaWwodGhpcy50ZW50VGltZUxlZnQpLFxuICAgICAgdGVudENvb2xkb3duOiBNYXRoLmNlaWwodGhpcy50ZW50Q29vbGRvd24pLFxuICAgICAgc3Rha2VzSHA6IE1hdGgucm91bmQodGhpcy5zdGFrZXNIcCksXG4gICAgICBzdGFrZXNNYXhIcDogdGhpcy5zdGFrZXNNYXhIcCxcbiAgICAgIHJpZGdlQm9udXNZYXJkczogdGhpcy5yaWRnZUJvbnVzWWFyZHMsXG4gICAgICBwcmVkaWN0ZWRSYW5nZVlhcmRzOiB0aGlzLnByZWRpY3RlZFJhbmdlWWFyZHMsXG4gICAgICBtZWRhbHM6IEFycmF5LmZyb20odGhpcy5tZWRhbHMpLFxuICAgICAgYXJyb3dzTG9vc2VkOiB0aGlzLmFycm93c0xvb3NlZCxcbiAgICAgIGFycm93c0hpdDogdGhpcy5hcnJvd3NIaXQsXG4gICAgICBlbmVtaWVzRGVmZWF0ZWQ6IHRoaXMuZW5lbWllc0RlZmVhdGVkLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIGFjdGl2ZVBvcHVwOiB0aGlzLmFjdGl2ZVBvcHVwLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBBUkNIRVJfUE9TSVRJT05TX1hbMV0sXG4gICAgICAgIHk6IGdldEdyb3VuZFkoQVJDSEVSX1BPU0lUSU9OU19YWzFdKSxcbiAgICAgICAgYW5nbGVEZWc6IE1hdGgucm91bmQodGhpcy5hbmdsZURlZyksXG4gICAgICAgIGRyYXdXZWlnaHRMYjogTWF0aC5yb3VuZCh0aGlzLmRyYXdXZWlnaHRMYiksXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRTbmFwc2hvdCgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25TdGF0ZUNoYW5nZSh0aGlzLmdldFN0YXRlU25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJleHBvcnQgY29uc3QgV09STERfV0lEVEggPSAxNjAwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDc2MDtcblxuZXhwb3J0IGNvbnN0IFJJREdFX0NSRVNUX1ggPSAzOTU7XG5leHBvcnQgY29uc3QgVkFMTEVZX1NUQVJUX1ggPSA3MTA7XG5leHBvcnQgY29uc3QgUklER0VfVE9QX1kgPSAzMDU7XG5leHBvcnQgY29uc3QgVkFMTEVZX0ZMT09SX1kgPSA1ODU7XG5cbmV4cG9ydCBjb25zdCBXQUdPTl9YID0gMTE1O1xuZXhwb3J0IGNvbnN0IFRFTlRfWCA9IDI1NTtcbmV4cG9ydCBjb25zdCBBUkNIRVJfUE9TSVRJT05TX1ggPSBbMjM1LCAyOTAsIDM0NV07XG5leHBvcnQgY29uc3QgU1RBS0VTX1ggPSA0MzA7XG5cbi8vIFNjYWxlOiA0LjQgd29ybGQgcGl4ZWxzIFx1MjI0OCAxIHlhcmQgKHNvIDExMDBweCB2YWxsZXkgXHUyMjQ4IDI1MCB5YXJkcywgYXV0aGVudGljIGxvbmdib3cgcmFuZ2UhKVxuZXhwb3J0IGNvbnN0IFBYX1BFUl9ZQVJEID0gNC40O1xuZXhwb3J0IGNvbnN0IEdSQVZJVFkgPSA0MjA7IC8vIHdvcmxkIHB4IC8gc14yXG5cbi8qKlxuICogU21vb3RoIGVsZXZhdGlvbiBjdXJ2ZSByZXByZXNlbnRpbmcgdGhlIEVuZ2xpc2ggcmlkZ2UgYXQgQ3JcdTAwRTljeS1lbi1Qb250aGlldS5cbiAqIFJldHVybnMgdGhlIGdyb3VuZCBZIGNvb3JkaW5hdGUgKHNtYWxsZXIgWSA9IGhpZ2hlciBlbGV2YXRpb24pLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0R3JvdW5kWSh4OiBudW1iZXIpOiBudW1iZXIge1xuICBpZiAoeCA8PSBSSURHRV9DUkVTVF9YKSB7XG4gICAgLy8gR2VudGxlIHJpc2UgdG93YXJkIHRoZSBjcmVzdFxuICAgIGNvbnN0IHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB4IC8gUklER0VfQ1JFU1RfWCkpO1xuICAgIHJldHVybiBSSURHRV9UT1BfWSArIDEyICogKDEgLSB0KTtcbiAgfVxuICBpZiAoeCA8IFZBTExFWV9TVEFSVF9YKSB7XG4gICAgLy8gU3RlZXAgY29zaW5lIHNsb3BlIGRlc2NlbmRpbmcgaW50byB0aGUgdmFsbGV5XG4gICAgY29uc3QgdCA9ICh4IC0gUklER0VfQ1JFU1RfWCkgLyAoVkFMTEVZX1NUQVJUX1ggLSBSSURHRV9DUkVTVF9YKTtcbiAgICBjb25zdCBzbW9vdGggPSAwLjUgLSAwLjUgKiBNYXRoLmNvcyh0ICogTWF0aC5QSSk7XG4gICAgcmV0dXJuIFJJREdFX1RPUF9ZICsgKFZBTExFWV9GTE9PUl9ZIC0gUklER0VfVE9QX1kpICogc21vb3RoO1xuICB9XG4gIC8vIEdlbnRsZSB2YWxsZXkgdW5kdWxhdGlvblxuICBjb25zdCB2eCA9ICh4IC0gVkFMTEVZX1NUQVJUX1gpIC8gKFdPUkxEX1dJRFRIIC0gVkFMTEVZX1NUQVJUX1gpO1xuICByZXR1cm4gVkFMTEVZX0ZMT09SX1kgKyBNYXRoLnNpbih2eCAqIE1hdGguUEkgKiAyLjUpICogNjtcbn1cblxuLyoqXG4gKiBTbG9wZSBhbmdsZSBpbiByYWRpYW5zIGZvciBwbGFjaW5nIHNwcml0ZXMgbmF0dXJhbGx5IGFsb25nIHRoZSB0ZXJyYWluLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0R3JvdW5kU2xvcGVBbmdsZSh4OiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCBkeCA9IDEyO1xuICBjb25zdCB5MSA9IGdldEdyb3VuZFkoTWF0aC5tYXgoMCwgeCAtIGR4KSk7XG4gIGNvbnN0IHkyID0gZ2V0R3JvdW5kWShNYXRoLm1pbihXT1JMRF9XSURUSCwgeCArIGR4KSk7XG4gIHJldHVybiBNYXRoLmF0YW4yKHkyIC0geTEsIGR4ICogMik7XG59XG5cbi8qKlxuICogQ29tcHV0ZSBpbml0aWFsIGFycm93IHNwZWVkIChweC9zKSBmcm9tIGRyYXctd2VpZ2h0IChsYikgYW5kIGJvd3N0cmluZyB0ZW5zaW9uICgwLi4xMDAlKS5cbiAqIFJhaW4gcmVkdWNlcyBib3dzdHJpbmcgdGVuc2lvbiwgd2hpY2ggbG93ZXJzIGxhdW5jaCBlbmVyZ3kgYW5kIHJhbmdlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0TGF1bmNoU3BlZWQoZHJhd1dlaWdodExiOiBudW1iZXIsIHRlbnNpb25QY3Q6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IGNsYW1wZWRUZW5zaW9uID0gTWF0aC5tYXgoNDUsIE1hdGgubWluKDEwMCwgdGVuc2lvblBjdCkpIC8gMTAwO1xuICAvLyA2NSBsYiAtPiB+NDQwIHB4L3MsIDE0MCBsYiAtPiB+NzYwIHB4L3MgYXQgMTAwJSB0ZW5zaW9uXG4gIGNvbnN0IGJhc2VTcGVlZCA9IDI0MCArIGRyYXdXZWlnaHRMYiAqIDMuNztcbiAgLy8gTW9pc3R1cmUgc29mdGVucyB0aGUgYm93c3RyaW5nIGVsYXN0aWNpdHlcbiAgcmV0dXJuIGJhc2VTcGVlZCAqICgwLjU4ICsgMC40MiAqIGNsYW1wZWRUZW5zaW9uKTtcbn1cblxuLyoqXG4gKiBIb3Jpem9udGFsIHdpbmQgYWNjZWxlcmF0aW9uIGluIHdvcmxkIHB4L3NeMi5cbiAqIFBvc2l0aXZlIHdpbmRNcHMgPSB0YWlsd2luZCAoaGVscHMgYXJyb3dzIHRyYXZlbCBmYXJ0aGVyIHJpZ2h0KS5cbiAqIE5lZ2F0aXZlIHdpbmRNcHMgPSBoZWFkd2luZCAocHVzaGVzIGFycm93cyBiYWNrIHRvd2FyZCB0aGUgcmlkZ2UpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0V2luZEFjY2VsKHdpbmRNcHM6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiB3aW5kTXBzICogMTQuNTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBBcmNTYW1wbGUge1xuICBwb2ludHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT47XG4gIGxhbmRpbmdYOiBudW1iZXI7XG4gIGxhbmRpbmdZOiBudW1iZXI7XG4gIHJhbmdlWWFyZHM6IG51bWJlcjtcbiAgZmxhdFJhbmdlWWFyZHM6IG51bWJlcjtcbiAgcmlkZ2VCb251c1lhcmRzOiBudW1iZXI7XG59XG5cbi8qKlxuICogRGV0ZXJtaW5pc3RpYyB0cmFqZWN0b3J5IHNhbXBsZXIgc2hhcmVkIGJ5IGJvdGggdGhlIHBhcmNobWVudCBwcmV2aWV3IGN1cnZlXG4gKiBhbmQgdGhlIHBoeXNpY3MgZW5naW5lLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2FtcGxlVHJhamVjdG9yeShcbiAgc3RhcnRYOiBudW1iZXIsXG4gIHN0YXJ0WTogbnVtYmVyLFxuICBhbmdsZURlZzogbnVtYmVyLFxuICBkcmF3V2VpZ2h0TGI6IG51bWJlcixcbiAgdGVuc2lvblBjdDogbnVtYmVyLFxuICB3aW5kTXBzOiBudW1iZXJcbik6IEFyY1NhbXBsZSB7XG4gIGNvbnN0IHNwZWVkID0gZ2V0TGF1bmNoU3BlZWQoZHJhd1dlaWdodExiLCB0ZW5zaW9uUGN0KTtcbiAgY29uc3QgcmFkID0gKGFuZ2xlRGVnICogTWF0aC5QSSkgLyAxODA7XG4gIGNvbnN0IHZ4MCA9IE1hdGguY29zKHJhZCkgKiBzcGVlZDtcbiAgY29uc3QgdnkwID0gLU1hdGguc2luKHJhZCkgKiBzcGVlZDtcbiAgY29uc3QgYXggPSBnZXRXaW5kQWNjZWwod2luZE1wcyk7XG5cbiAgY29uc3QgcG9pbnRzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+ID0gW107XG4gIGNvbnN0IGR0ID0gMC4wNDU7XG4gIGxldCBsYW5kaW5nWCA9IHN0YXJ0WDtcbiAgbGV0IGxhbmRpbmdZID0gc3RhcnRZO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDw9IDExMDsgaSsrKSB7XG4gICAgY29uc3QgdCA9IGkgKiBkdDtcbiAgICBjb25zdCB4ID0gc3RhcnRYICsgdngwICogdCArIDAuNSAqIGF4ICogdCAqIHQ7XG4gICAgY29uc3QgeSA9IHN0YXJ0WSArIHZ5MCAqIHQgKyAwLjUgKiBHUkFWSVRZICogdCAqIHQ7XG4gICAgcG9pbnRzLnB1c2goeyB4LCB5IH0pO1xuICAgIGlmIChpID4gMiAmJiB5ID49IGdldEdyb3VuZFkoeCkpIHtcbiAgICAgIGxhbmRpbmdYID0geDtcbiAgICAgIGxhbmRpbmdZID0gZ2V0R3JvdW5kWSh4KTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBpZiAoeCA+IFdPUkxEX1dJRFRIICsgODApIHtcbiAgICAgIGxhbmRpbmdYID0geDtcbiAgICAgIGxhbmRpbmdZID0geTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIC8vIEFsc28gY2FsY3VsYXRlIHdoYXQgcmFuZ2Ugd291bGQgYmUgb24gZmxhdCBncm91bmQgKGxhbmRpbmcgYXQgc3RhcnRZKVxuICBjb25zdCB0RmxhdCA9ICgyICogTWF0aC5zaW4ocmFkKSAqIHNwZWVkKSAvIEdSQVZJVFk7XG4gIGNvbnN0IGZsYXREaXN0UHggPSBNYXRoLm1heCgwLCB2eDAgKiB0RmxhdCArIDAuNSAqIGF4ICogdEZsYXQgKiB0RmxhdCk7XG4gIGNvbnN0IHJpZGdlRGlzdFB4ID0gTWF0aC5tYXgoMCwgbGFuZGluZ1ggLSBzdGFydFgpO1xuXG4gIGNvbnN0IHJhbmdlWWFyZHMgPSBNYXRoLnJvdW5kKHJpZGdlRGlzdFB4IC8gUFhfUEVSX1lBUkQpO1xuICBjb25zdCBmbGF0UmFuZ2VZYXJkcyA9IE1hdGgucm91bmQoZmxhdERpc3RQeCAvIFBYX1BFUl9ZQVJEKTtcbiAgY29uc3QgcmlkZ2VCb251c1lhcmRzID0gTWF0aC5tYXgoMCwgcmFuZ2VZYXJkcyAtIGZsYXRSYW5nZVlhcmRzKTtcblxuICByZXR1cm4ge1xuICAgIHBvaW50cyxcbiAgICBsYW5kaW5nWCxcbiAgICBsYW5kaW5nWSxcbiAgICByYW5nZVlhcmRzLFxuICAgIGZsYXRSYW5nZVlhcmRzLFxuICAgIHJpZGdlQm9udXNZYXJkcyxcbiAgfTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IEVkdWNhdGlvblBvcHVwSWQsIE1lZGFsSW5mbyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFR1dG9yaWFsU3RlcERlZiB7XG4gIHN0ZXA6IG51bWJlcjtcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keURlc2t0b3A6IHN0cmluZztcbiAgYm9keVRvdWNoOiBzdHJpbmc7XG4gIGFjdGlvbkhpbnQ6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBEZWZbXSA9IFtcbiAge1xuICAgIHN0ZXA6IDAsXG4gICAgdGl0bGU6ICdXZWxjb21lIHRvIHRoZSBSaWRnZSBhdCBDclx1MDBFOWN5ICgxMzQ2KScsXG4gICAgYm9keURlc2t0b3A6XG4gICAgICAnWW91ciBFbmdsaXNoIGxvbmdib3dtZW4gc3RhbmQgNDIgbWV0ZXJzIGFib3ZlIHRoZSB2YWxsZXkgZmxvb3IgYmVoaW5kIHNoYXJwZW5lZCB3b29kZW4gc3Rha2VzLiBGaXJpbmcgZG93bmhpbGwgYWRkcyBleHRyYSBkaXN0YW5jZSB0byBldmVyeSBhcnJvd1x1MjAxNHdhdGNoIHRoZSBkYXNoZWQgRWxldmF0aW9uIEJvbnVzIHJlYWRvdXQhJyxcbiAgICBib2R5VG91Y2g6XG4gICAgICAnWW91ciBsb25nYm93bWVuIGhvbGQgYSA0Mi1tZXRlciByaWRnZSBhYm92ZSB0aGUgdmFsbGV5IGJlaGluZCB3b29kZW4gc3Rha2VzLiBGaXJpbmcgZG93bmhpbGwgbmF0dXJhbGx5IGV4dGVuZHMgYXJyb3cgcmFuZ2UhJyxcbiAgICBhY3Rpb25IaW50OiAnTmV4dDogQWltaW5nJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDEsXG4gICAgdGl0bGU6ICdFbGV2YXRpb24gQW5nbGUgJiBEcmF3LVdlaWdodCcsXG4gICAgYm9keURlc2t0b3A6XG4gICAgICAnRHJhZyBvbiB0aGUgcGFyY2htZW50IG1hcCAob3IgdXNlIHRoZSBzbGlkZXJzIC8gQXJyb3cga2V5cykgdG8gYWRqdXN0IEVsZXZhdGlvbiBBbmdsZSBhbmQgRHJhdy1XZWlnaHQgKHB1bGwgZm9yY2UgaW4gcG91bmRzKS4gVGhlIGRvdHRlZCBhcmMgcHJlZGljdHMgd2hlcmUgeW91ciB2b2xsZXkgd2lsbCBsYW5kLicsXG4gICAgYm9keVRvdWNoOlxuICAgICAgJ0RyYWcgYW55d2hlcmUgb24gdGhlIGJhdHRsZWZpZWxkIG1hcCBvciB1c2UgdGhlIGJvdHRvbSBzbGlkZXJzIHRvIGFkanVzdCBFbGV2YXRpb24gQW5nbGUgYW5kIERyYXctV2VpZ2h0LiBGb2xsb3cgdGhlIGRvdHRlZCBhcmMhJyxcbiAgICBhY3Rpb25IaW50OiAnTmV4dDogU3VwcGx5IENoYWluJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDIsXG4gICAgdGl0bGU6ICdTaGVhZi1BcnJvdyBSZXN1cHBseSBXYWdvbnMnLFxuICAgIGJvZHlEZXNrdG9wOlxuICAgICAgJ0VhY2ggdm9sbGV5IHVzZXMgYXJyb3dzIGZyb20gdGhlIGFyY2hlcnNcdTIwMTkgaGlwIHF1aXZlcnMuIENob29zZSBTbG93LCBTdGVhZHksIG9yIFN1cmdlIG9uIHRoZSBXYWdvbiBTdXBwbHkgY29udHJvbCB0byBjYXJyeSBzaGVhdmVzIChidW5kbGVzIG9mIDI0IGFycm93cykgZnJvbSB0aGUgd2Fnb24gdG8gdGhlIHJpZGdlIGxpbmUuJyxcbiAgICBib2R5VG91Y2g6XG4gICAgICAnVm9sbGV5cyBkcmFpbiBoaXAgcXVpdmVycy4gVGFwIFNsb3csIFN0ZWFkeSwgb3IgU3VyZ2UgdW5kZXIgV2Fnb24gU3VwcGx5IHRvIGNhcnJ5IGFycm93IHNoZWF2ZXMgKDI0IGFycm93cyBlYWNoKSB1cCB0byB0aGUgbGluZS4nLFxuICAgIGFjdGlvbkhpbnQ6ICdOZXh0OiBMb29zZSBWb2xsZXknLFxuICB9LFxuICB7XG4gICAgc3RlcDogMyxcbiAgICB0aXRsZTogJ0xvb3NlIFlvdXIgRmlyc3QgVm9sbGV5IScsXG4gICAgYm9keURlc2t0b3A6XG4gICAgICAnQWltIHRoZSBkb3R0ZWQgYXJjIG9udG8gdGhlIGFkdmFuY2luZyBlbmVteSBza2lybWlzaGVycywgdGhlbiBwcmVzcyBMT09TRSBWT0xMRVkgKG9yIFNwYWNlYmFyKS4gS2VlcCBhIHN0ZWFkeSByaHl0aG1cdTIwMTRjYWxsZWQgY2FkZW5jZVx1MjAxNHRvIGVhcm4gSGlzdG9yaWNhbCBIb25vciBNZWRhbHMhJyxcbiAgICBib2R5VG91Y2g6XG4gICAgICAnTGluZSB1cCB0aGUgZG90dGVkIGFyYyB3aXRoIHRoZSBhZHZhbmNpbmcgZW5lbXkgd2F2ZSwgdGhlbiB0YXAgTE9PU0UgVk9MTEVZLiBLZWVwIGEgc3RlYWR5IGNhZGVuY2UgdG8gZWFybiBIb25vciBNZWRhbHMhJyxcbiAgICBhY3Rpb25IaW50OiAnU3RhcnQgRGVmZW5kaW5nJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgRWR1Y2F0aW9uUG9wdXBEZWYge1xuICBpZDogRWR1Y2F0aW9uUG9wdXBJZDtcbiAga2lja2VyOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGJvZHk6IHN0cmluZztcbiAgdm9jYWJUZXJtOiBzdHJpbmc7XG4gIHZvY2FiRGVmOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBFRFVDQVRJT05fUE9QVVBTOiBSZWNvcmQ8RWR1Y2F0aW9uUG9wdXBJZCwgRWR1Y2F0aW9uUG9wdXBEZWY+ID0ge1xuICB3aW5kX2RyaWZ0OiB7XG4gICAgaWQ6ICd3aW5kX2RyaWZ0JyxcbiAgICBraWNrZXI6ICdQaHlzaWNzIGluIHRoZSBGaWVsZCBcdTIwMjIgV2F2ZSAyJyxcbiAgICB0aXRsZTogJ1dpbmQgRHJpZnQgQWNyb3NzIHRoZSBWYWxsZXknLFxuICAgIGJvZHk6ICdBIGJyZWV6ZSBoYXMgcGlja2VkIHVwIGFjcm9zcyBDclx1MDBFOWN5ISBNb3ZpbmcgYWlyIHB1c2hlcyBhcnJvd3Mgc2lkZXdheXMgd2hpbGUgdGhleSBmbHkuIFdhdGNoIHRoZSBmYWludCBncmF5IG5vLXdpbmQgYXJjIGNvbXBhcmVkIHRvIHRoZSBzb2xpZCBjcmltc29uIHdpbmQtYWRqdXN0ZWQgYXJjLCBhbmQgYWRqdXN0IHlvdXIgYW5nbGUgb3IgZHJhdy13ZWlnaHQgdG8gc3RheSBvbiB0YXJnZXQuJyxcbiAgICB2b2NhYlRlcm06ICdXaW5kIERyaWZ0JyxcbiAgICB2b2NhYkRlZjpcbiAgICAgICdUaGUgcHVzaCBvZiBtb3ZpbmcgYWlyIG9uIGEgZmx5aW5nIG9iamVjdC4gQSBoZWFkd2luZCAoYmxvd2luZyBsZWZ0KSBzaG9ydGVucyB5b3VyIHJhbmdlOyBhIHRhaWx3aW5kIChibG93aW5nIHJpZ2h0KSBjYXJyaWVzIGFycm93cyBmYXJ0aGVyLicsXG4gIH0sXG4gIHJlc3VwcGx5X2xvdzoge1xuICAgIGlkOiAncmVzdXBwbHlfbG93JyxcbiAgICBraWNrZXI6ICdPcmRuYW5jZSBMb2dpc3RpY3MgXHUyMDIyIFN1cHBseSBBbGVydCcsXG4gICAgdGl0bGU6ICdRdWl2ZXJzIFJ1bm5pbmcgTG93IScsXG4gICAgYm9keTogJ0Zhc3Qgdm9sbGV5cyBkcmFpbiB5b3VyIGFyY2hlcnNcdTIwMTkgaGlwIHF1aXZlcnMgcXVpY2tseS4gU3dpdGNoIFdhZ29uIFN1cHBseSB0byBcIlN1cmdlXCIgc28gcnVubmVycyBicmluZyBmcmVzaCBzaGVhdmVzIGZyb20gdGhlIHN1cHBseSB3YWdvblx1MjAxNHRoZW4gbG93ZXIgaXQgdG8gXCJTdGVhZHlcIiBvbmNlIHF1aXZlcnMgYXJlIHN0b2NrZWQgc28geW91ciByZXNlcnZlcyBsYXN0IGFsbCBmaXZlIHdhdmVzLicsXG4gICAgdm9jYWJUZXJtOiAnU2hlYWYgJiBSZXN1cHBseSBDaGFpbicsXG4gICAgdm9jYWJEZWY6XG4gICAgICAnQSBzaGVhZiBpcyBhIHRpZWQgYnVuZGxlIG9mIDI0IGFycm93cy4gSnVzdCBsaWtlIG1vZGVybiB3YXJlaG91c2UtdG8tc3RvcmUgbG9naXN0aWNzLCBtYXRjaGluZyBkZWxpdmVyeSByYXRlIHRvIHVzYWdlIHByZXZlbnRzIGJvdHRsZW5lY2tzIGFuZCBzaG9ydGFnZXMuJyxcbiAgfSxcbiAgcmFpbnN0b3JtOiB7XG4gICAgaWQ6ICdyYWluc3Rvcm0nLFxuICAgIGtpY2tlcjogJ0hpc3RvcmljYWwgV2VhdGhlciBFdmVudCBcdTIwMjIgV2F2ZSA0JyxcbiAgICB0aXRsZTogJ1N1ZGRlbiBDclx1MDBFOWN5IFJhaW5zdG9ybSEnLFxuICAgIGJvZHk6ICdPbiBBdWd1c3QgMjYsIDEzNDYsIGEgc3VkZGVuIGxhdGUtYWZ0ZXJub29uIHRodW5kZXJzdG9ybSBzb2FrZWQgdGhlIGJhdHRsZWZpZWxkLiBXZXQgbGluZW4gYW5kIGhlbXAgYm93c3RyaW5ncyBzdHJldGNoIGFuZCBsb3NlIHRlbnNpb25cdTIwMTR3YXRjaCBmb3IgdGhlIGJsdWUgU29nZ3kgU3RyaW5nIGJhZGdlLCB3aGljaCByZWR1Y2VzIGFycm93IHNwZWVkIGFuZCByYW5nZS4nLFxuICAgIHZvY2FiVGVybTogJ01vaXN0dXJlIFBlbmFsdHkgKFNvZ2d5IFN0cmluZyknLFxuICAgIHZvY2FiRGVmOlxuICAgICAgJ1dhdGVyIG1ha2VzIG5hdHVyYWwtZmliZXIgYm93c3RyaW5ncyBoZWF2aWVyIGFuZCBzdHJldGNoaWVyLCBsb3dlcmluZyBib3dzdHJpbmcgdGVuc2lvbi4gQ29tcGVuc2F0ZSB3aXRoIGhpZ2hlciBkcmF3LXdlaWdodCBvciBkZXBsb3kgYSBTaGVsdGVyIFRlbnQhJyxcbiAgfSxcbiAgc2hlbHRlcl90ZW50OiB7XG4gICAgaWQ6ICdzaGVsdGVyX3RlbnQnLFxuICAgIGtpY2tlcjogJ0ZpZWxkIEVuZ2luZWVyaW5nIFVubG9ja2VkJyxcbiAgICB0aXRsZTogJ0RlcGxveSBUZW1wb3JhcnkgU2hlbHRlciBUZW50cycsXG4gICAgYm9keTogJ1lvdXIgb3JkbmFuY2UgY3JldyBoYXMgcHJlcGFyZWQgY2FudmFzIHNoZWx0ZXIgdGVudHMhIFRhcCBcIlNoZWx0ZXIgVGVudFwiIGR1cmluZyByYWluc3Rvcm1zIHRvIHNoaWVsZCB0aGUgYXJjaGVycywgcHJvdGVjdCB0aGVpciBib3dzdHJpbmdzIGZyb20gbW9pc3R1cmUsIGFuZCByZXN0b3JlIGJvd3N0cmluZyB0ZW5zaW9uIDNcdTAwRDcgZmFzdGVyLicsXG4gICAgdm9jYWJUZXJtOiAnUHJldmVudGl2ZSBNYWludGVuYW5jZScsXG4gICAgdm9jYWJEZWY6XG4gICAgICAnUHJvdGVjdGluZyB0b29scyBhbmQgZXF1aXBtZW50IGZyb20gd2VhdGhlclx1MjAxNHdoZXRoZXIgbWVkaWV2YWwgYm93c3RyaW5ncyB1bmRlciBjYW52YXMgb3IgbW9kZXJuIGdlYXIgaW4gd2VhdGhlcnByb29mIGNhc2VzXHUyMDE0a2VlcHMgcGVyZm9ybWFuY2UgcmVsaWFibGUuJyxcbiAgfSxcbiAgaG9ub3JfbWVkYWw6IHtcbiAgICBpZDogJ2hvbm9yX21lZGFsJyxcbiAgICBraWNrZXI6ICdIaXN0b3JpY2FsIENvbW1lbmRhdGlvbiBFYXJuZWQhJyxcbiAgICB0aXRsZTogJ0hpZ2ggVm9sbGV5IENhZGVuY2UgUmVjb2duaXplZCcsXG4gICAgYm9keTogJ1dlbGwgZG9uZSwgT3JkbmFuY2UgQW5hbHlzdCEgWW91ciBhcmNoZXJzIG1haW50YWluZWQgYSBkaXNjaXBsaW5lZCwgaGlnaC1yYXRlIHZvbGxleSB3aXRob3V0IHJ1bm5pbmcgZHJ5LiBIaXN0b3JpY2FsIEVuZ2xpc2ggbG9uZ2Jvd21lbiB0cmFpbmVkIGZvciB5ZWFycyB0byBzdXN0YWluIDEwXHUyMDEzMTIgYWltZWQgYXJyb3dzIHBlciBtaW51dGUuJyxcbiAgICB2b2NhYlRlcm06ICdWb2xsZXkgQ2FkZW5jZScsXG4gICAgdm9jYWJEZWY6XG4gICAgICAnVGhlIHN0ZWFkeSBzcGVlZCBhdCB3aGljaCBhIHRlYW0gZmlyZXMgdG9nZXRoZXIsIG1lYXN1cmVkIGluIGFycm93cyBwZXIgbWludXRlLiBDb25zaXN0ZW50IGNhZGVuY2UgaXMgbW9yZSBlZmZlY3RpdmUgdGhhbiBmcmFudGljIGJ1cnN0cyBmb2xsb3dlZCBieSBlbXB0eSBxdWl2ZXJzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgSE9OT1JfTUVEQUxTOiBSZWNvcmQ8c3RyaW5nLCBNZWRhbEluZm8+ID0ge1xuICByaWRnZV9rZWVwZXI6IHtcbiAgICBpZDogJ3JpZGdlX2tlZXBlcicsXG4gICAgdGl0bGU6ICdLZWVwZXIgb2YgdGhlIFJpZGdlJyxcbiAgICBjcml0ZXJpYTogJ1JlcGVsIGFsbCA1IHdhdmVzIHdpdGggdGhlIHdvb2RlbiBzdGFrZXMgc3RpbGwgc3RhbmRpbmcuJyxcbiAgfSxcbiAgc3RlYWR5X2NhZGVuY2U6IHtcbiAgICBpZDogJ3N0ZWFkeV9jYWRlbmNlJyxcbiAgICB0aXRsZTogJ0lyb24gQ2FkZW5jZSBNZWRhbCcsXG4gICAgY3JpdGVyaWE6ICdSZWFjaCBhIHN1c3RhaW5lZCB2b2xsZXkgY2FkZW5jZSBvZiAyOCsgYXJyb3dzL21pbi4nLFxuICB9LFxuICBkcnlfc3RyaW5nczoge1xuICAgIGlkOiAnZHJ5X3N0cmluZ3MnLFxuICAgIHRpdGxlOiAnRHJ5IFN0cmluZ3MgQ2l0YXRpb24nLFxuICAgIGNyaXRlcmlhOiAnRGVwbG95IGEgU2hlbHRlciBUZW50IGR1cmluZyBhIHJhaW5zdG9ybSB0byByZXN0b3JlIHRlbnNpb24uJyxcbiAgfSxcbiAgbWFzdGVyX3F1YXJ0ZXJtYXN0ZXI6IHtcbiAgICBpZDogJ21hc3Rlcl9xdWFydGVybWFzdGVyJyxcbiAgICB0aXRsZTogJ01hc3RlciBRdWFydGVybWFzdGVyJyxcbiAgICBjcml0ZXJpYTogJ0ZpbmlzaCB0aGUgYmF0dGxlIHdpdGhvdXQgZXZlciBsZXR0aW5nIHF1aXZlcnMgaGl0IHplcm8uJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9IVE1MID0gYFxuICA8c3Ryb25nPkVsZXZhdGlvbjo8L3N0cm9uZz4gSGVpZ2h0IGFib3ZlIHRoZSB2YWxsZXkgZmxvb3IuIFNob290aW5nIGRvd25oaWxsIGdpdmVzIGFycm93cyBtb3JlIGZsaWdodCB0aW1lIGFuZCBleHRyYSByYW5nZS48YnIvPjxici8+XG4gIDxzdHJvbmc+RHJhdy1XZWlnaHQgKGxiKTo8L3N0cm9uZz4gVGhlIGZvcmNlIGluIHBvdW5kcyBuZWVkZWQgdG8gcHVsbCBiYWNrIGEgbG9uZ2JvdyBzdHJpbmcuIEhpZ2hlciBkcmF3LXdlaWdodCBsYXVuY2hlcyBhcnJvd3MgZmFzdGVyIGFuZCBmYXJ0aGVyLjxici8+PGJyLz5cbiAgPHN0cm9uZz5TaGVhZjo8L3N0cm9uZz4gQSBoaXN0b3JpY2FsIGJ1bmRsZSBvZiAyNCBhcnJvd3MgdHJhbnNwb3J0ZWQgaW4gc3VwcGx5IHdhZ29ucy48YnIvPjxici8+XG4gIDxzdHJvbmc+Q2FkZW5jZTo8L3N0cm9uZz4gSG93IG1hbnkgYXJyb3dzIHlvdXIgYXJjaGVycyBsb29zZSBwZXIgbWludXRlLjxici8+PGJyLz5cbiAgPHN0cm9uZz5Tb2dneSBTdHJpbmc6PC9zdHJvbmc+IFJhaW4gbW9pc3R1cmUgbG93ZXJzIGJvd3N0cmluZyB0ZW5zaW9uLCBzaG9ydGVuaW5nIHJhbmdlIHVudGlsIGRyaWVkIHVuZGVyIGEgU2hlbHRlciBUZW50LlxuYDtcbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgRURVQ0FUSU9OX1BPUFVQUywgR0xPU1NBUllfSFRNTCwgSE9OT1JfTUVEQUxTLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB0eXBlIHsgQ3JlY3lBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBDcmVjeVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQ3JlY3lTY2VuZSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZVNuYXBzaG90LCBNZWRhbElkLCBTYXZlZFByb2dyZXNzLCBTdXBwbHlSYXRlTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBERUZBVUxUX1NBVkU6IFNhdmVkUHJvZ3Jlc3MgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGJlc3RTY29yZTogMCxcbiAgYmVzdENhZGVuY2U6IDAsXG4gIG1lZGFsc1VubG9ja2VkOiBbXSxcbiAgY29tcGxldGVkUnVuczogMCxcbn07XG5cbmV4cG9ydCBjbGFzcyBDcmVjeVVJIHtcbiAgcHJpdmF0ZSBzY2VuZTogQ3JlY3lTY2VuZTtcbiAgcHJpdmF0ZSBhdWRpbzogQ3JlY3lBdWRpbztcbiAgcHJpdmF0ZSBzYXZlZDogU2F2ZWRQcm9ncmVzcyA9IHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGlzQ29hcnNlUG9pbnRlciA9IHdpbmRvdy5tYXRjaE1lZGlhPy4oJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcyA/PyBmYWxzZTtcbiAgcHJpdmF0ZSBnbG9zc2FyeU9wZW4gPSBmYWxzZTtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSBib3R0b21Db250cm9scyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tY29udHJvbHMnKSE7XG4gIHByaXZhdGUgdGl0bGVTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtc2NyZWVuJykhO1xuICBwcml2YXRlIHRpdGxlUmVjb3JkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXJlY29yZCcpITtcbiAgcHJpdmF0ZSB0b2FzdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdHV0b3JpYWxEb2NrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWRvY2snKSE7XG4gIHByaXZhdGUgZWR1TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcblxuICBwcml2YXRlIHZhbFdhdmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdhdmUnKSE7XG4gIHByaXZhdGUgdmFsQ2FkZW5jZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtY2FkZW5jZScpITtcbiAgcHJpdmF0ZSB2YWxRdWl2ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXF1aXZlcicpITtcbiAgcHJpdmF0ZSB2YWxXaW5kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC13aW5kJykhO1xuICBwcml2YXRlIHZhbFRlbnNpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXRlbnNpb24nKSE7XG4gIHByaXZhdGUgdmFsTWVkYWxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tZWRhbHMnKSE7XG4gIHByaXZhdGUgYmFkZ2VTb2dneSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYWRnZS1zb2dneScpITtcbiAgcHJpdmF0ZSBodWRRdWl2ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXF1aXZlcicpITtcbiAgcHJpdmF0ZSBodWRUZW5zaW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10ZW5zaW9uJykhO1xuXG4gIHByaXZhdGUgdmFsQW5nbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWFuZ2xlJykhO1xuICBwcml2YXRlIHZhbERyYXcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRyYXcnKSE7XG4gIHByaXZhdGUgdmFsV2Fnb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdhZ29uJykhO1xuICBwcml2YXRlIHNsaWRlckFuZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1hbmdsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgc2xpZGVyRHJhdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItZHJhdycpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVGVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGVudCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRlbnRMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZW50LWxhYmVsJykhO1xuICBwcml2YXRlIHRlbnRTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVudC1zdWInKSE7XG4gIHByaXZhdGUgYnRuRmlyZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZmlyZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHJhdGVCdXR0b25zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnJhdGUtYnRuJykpO1xuXG4gIGNvbnN0cnVjdG9yKHNjZW5lOiBDcmVjeVNjZW5lLCBhdWRpbzogQ3JlY3lBdWRpbykge1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5oeWRyYXRlU2F2ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoeWRyYXRlU2F2ZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gYXdhaXQgbG9hZFN0YXRlPFBhcnRpYWw8U2F2ZWRQcm9ncmVzcz4+KCdjcmVjeV9wcm9ncmVzc192MScsIERFRkFVTFRfU0FWRSk7XG4gICAgICB0aGlzLnNhdmVkID0ge1xuICAgICAgICAuLi5zdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKSxcbiAgICAgICAgLi4ucmF3LFxuICAgICAgICBiZXN0U2NvcmU6IE51bWJlci5pc0Zpbml0ZShyYXc/LmJlc3RTY29yZSkgPyBOdW1iZXIocmF3LmJlc3RTY29yZSkgOiAwLFxuICAgICAgICBiZXN0Q2FkZW5jZTogTnVtYmVyLmlzRmluaXRlKHJhdz8uYmVzdENhZGVuY2UpID8gTnVtYmVyKHJhdy5iZXN0Q2FkZW5jZSkgOiAwLFxuICAgICAgICBjb21wbGV0ZWRSdW5zOiBOdW1iZXIuaXNGaW5pdGUocmF3Py5jb21wbGV0ZWRSdW5zKSA/IE51bWJlcihyYXcuY29tcGxldGVkUnVucykgOiAwLFxuICAgICAgICBtZWRhbHNVbmxvY2tlZDogQXJyYXkuaXNBcnJheShyYXc/Lm1lZGFsc1VubG9ja2VkKSA/IHJhdy5tZWRhbHNVbmxvY2tlZCA6IFtdLFxuICAgICAgfTtcbiAgICAgIHRoaXMucmVuZGVyVGl0bGVSZWNvcmQoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBzdG9yYWdlIGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVSZWNvcmQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2F2ZWQuYmVzdFNjb3JlID4gMCB8fCB0aGlzLnNhdmVkLm1lZGFsc1VubG9ja2VkLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMudGl0bGVSZWNvcmQudGV4dENvbnRlbnQgPSBgQmVzdCBTY29yZTogJHt0aGlzLnNhdmVkLmJlc3RTY29yZX0gXHUyMDIyIFBlYWsgQ2FkZW5jZTogJHt0aGlzLnNhdmVkLmJlc3RDYWRlbmNlfS9taW4gXHUyMDIyIE1lZGFsczogJHt0aGlzLnNhdmVkLm1lZGFsc1VubG9ja2VkLmxlbmd0aH0vNGA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVSZWNvcmQudGV4dENvbnRlbnQgPSB0aGlzLmlzQ29hcnNlUG9pbnRlclxuICAgICAgICA/ICdUb3VjaCBDb250cm9sczogRHJhZyBvbiB0aGUgcGFyY2htZW50IG1hcCB0byBhaW0sIHRhcCBMT09TRSBWT0xMRVkgdG8gZmlyZS4nXG4gICAgICAgIDogJ0NvbnRyb2xzOiBEcmFnIG9uIG1hcCBvciB1c2Ugc2xpZGVycyAvIEFycm93IGtleXMgdG8gYWltLCBTcGFjZWJhciBvciBjbGljayB0byBsb29zZSB2b2xsZXlzLic7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlcGxheScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNjZW5lLnJlc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNsaWRlckFuZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5zZXRBaW0oTnVtYmVyKHRoaXMuc2xpZGVyQW5nbGUudmFsdWUpLCBOdW1iZXIodGhpcy5zbGlkZXJEcmF3LnZhbHVlKSk7XG4gICAgfSk7XG4gICAgdGhpcy5zbGlkZXJEcmF3LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5zZXRBaW0oTnVtYmVyKHRoaXMuc2xpZGVyQW5nbGUudmFsdWUpLCBOdW1iZXIodGhpcy5zbGlkZXJEcmF3LnZhbHVlKSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFuZ2xlLWRvd24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnNldEFpbShOdW1iZXIodGhpcy5zbGlkZXJBbmdsZS52YWx1ZSkgLSAyLCBOdW1iZXIodGhpcy5zbGlkZXJEcmF3LnZhbHVlKSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hbmdsZS11cCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuc2V0QWltKE51bWJlcih0aGlzLnNsaWRlckFuZ2xlLnZhbHVlKSArIDIsIE51bWJlcih0aGlzLnNsaWRlckRyYXcudmFsdWUpKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRyYXctZG93bicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuc2V0QWltKE51bWJlcih0aGlzLnNsaWRlckFuZ2xlLnZhbHVlKSwgTnVtYmVyKHRoaXMuc2xpZGVyRHJhdy52YWx1ZSkgLSA1KTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRyYXctdXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnNldEFpbShOdW1iZXIodGhpcy5zbGlkZXJBbmdsZS52YWx1ZSksIE51bWJlcih0aGlzLnNsaWRlckRyYXcudmFsdWUpICsgNSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJhdGVCdXR0b25zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCByYXRlID0gYnRuLmRhdGFzZXQucmF0ZSBhcyBTdXBwbHlSYXRlTW9kZTtcbiAgICAgICAgaWYgKHJhdGUpIHRoaXMuc2NlbmUuc2V0U3VwcGx5UmF0ZShyYXRlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5kZXBsb3lUZW50KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkZpcmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmZpcmVWb2xsZXkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnU291bmQgT24nO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lZHUtY29udGludWUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5nbG9zc2FyeU9wZW4pIHtcbiAgICAgICAgdGhpcy5nbG9zc2FyeU9wZW4gPSBmYWxzZTtcbiAgICAgICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zY2VuZS5kaXNtaXNzUG9wdXAoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmFkdmFuY2VUdXRvcmlhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnNraXBUdXRvcmlhbCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeU9wZW4gPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuc2V0UGF1c2VkKHRydWUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUta2lja2VyJykhLnRleHRDb250ZW50ID0gJ09yZG5hbmNlICYgVGVycmFpbiBHbG9zc2FyeSc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS10aXRsZScpIS50ZXh0Q29udGVudCA9ICdLZXkgSGlzdG9yaWNhbCAmIFBoeXNpY3MgVGVybXMnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtYm9keScpIS50ZXh0Q29udGVudCA9XG4gICAgICAnVXNlIHRoaXMgcXVpY2sgcmVmZXJlbmNlIHRvIGNvbm5lY3QgQ3JcdTAwRTljeSBmaWVsZCB0YWN0aWNzIHdpdGggcmVhbC13b3JsZCBwaHlzaWNzIGFuZCBzdXBwbHktY2hhaW4gY29uY2VwdHMuJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXZvY2FiJykhLmlubmVySFRNTCA9IEdMT1NTQVJZX0hUTUw7XG4gICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0QmFubmVyLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMudG9hc3RUaW1lciA9IG51bGw7XG4gICAgfSwgMzIwMCk7XG4gIH1cblxuICByZW5kZXJTdGF0ZShzOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHMuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5ib3R0b21Db250cm9scy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcblxuICAgIGlmICghaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsRG9jay5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICghdGhpcy5nbG9zc2FyeU9wZW4pIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVG9wIEhVRCB2YWx1ZXNcbiAgICB0aGlzLnZhbFdhdmUudGV4dENvbnRlbnQgPSBgJHtzLndhdmV9IC8gJHtzLm1heFdhdmVzfWA7XG4gICAgdGhpcy52YWxDYWRlbmNlLnRleHRDb250ZW50ID0gYCR7cy5jYWRlbmNlUGVyTWlufSAvbWA7XG4gICAgdGhpcy52YWxRdWl2ZXIudGV4dENvbnRlbnQgPSBgJHtzLnF1aXZlckFycm93c31gO1xuICAgIHRoaXMuaHVkUXVpdmVyLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzLnF1aXZlckFycm93cyA8PSAxMik7XG5cbiAgICBpZiAoTWF0aC5hYnMocy53aW5kTXBzKSA8IDAuNCkge1xuICAgICAgdGhpcy52YWxXaW5kLnRleHRDb250ZW50ID0gJ0NhbG0nO1xuICAgIH0gZWxzZSBpZiAocy53aW5kTXBzIDwgMCkge1xuICAgICAgdGhpcy52YWxXaW5kLnRleHRDb250ZW50ID0gYFx1MjE5MCAke01hdGguYWJzKHMud2luZE1wcykudG9GaXhlZCgxKX0gbS9zYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy52YWxXaW5kLnRleHRDb250ZW50ID0gYFx1MjE5MiAke3Mud2luZE1wcy50b0ZpeGVkKDEpfSBtL3NgO1xuICAgIH1cblxuICAgIHRoaXMudmFsVGVuc2lvbi50ZXh0Q29udGVudCA9IGAke3MuYm93c3RyaW5nVGVuc2lvbn0lYDtcbiAgICBjb25zdCBpc1NvZ2d5ID0gcy53ZWF0aGVyID09PSAncmFpbicgJiYgIXMudGVudEFjdGl2ZTtcbiAgICB0aGlzLmJhZGdlU29nZ3kuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzU29nZ3kpO1xuICAgIHRoaXMuaHVkVGVuc2lvbi5jbGFzc0xpc3QudG9nZ2xlKCdyYWluLWFjdGl2ZScsIHMud2VhdGhlciA9PT0gJ3JhaW4nKTtcblxuICAgIHRoaXMudmFsTWVkYWxzLnRleHRDb250ZW50ID0gYCR7cy5tZWRhbHMubGVuZ3RofWA7XG5cbiAgICAvLyBCb3R0b20gT3JkbmFuY2UgY29udHJvbHNcbiAgICB0aGlzLnZhbEFuZ2xlLnRleHRDb250ZW50ID0gYCR7cy5hbmdsZURlZ31cdTAwQjAgKCske3MucmlkZ2VCb251c1lhcmRzfXlkIHJpZGdlKWA7XG4gICAgdGhpcy52YWxEcmF3LnRleHRDb250ZW50ID0gYCR7cy5kcmF3V2VpZ2h0TGJ9IGxiYDtcbiAgICB0aGlzLnZhbFdhZ29uLnRleHRDb250ZW50ID0gYCR7cy53YWdvblNoZWF2ZXN9IHNoZWF2ZXNgO1xuXG4gICAgaWYgKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgIT09IHRoaXMuc2xpZGVyQW5nbGUpIHtcbiAgICAgIHRoaXMuc2xpZGVyQW5nbGUudmFsdWUgPSBTdHJpbmcocy5hbmdsZURlZyk7XG4gICAgfVxuICAgIGlmIChkb2N1bWVudC5hY3RpdmVFbGVtZW50ICE9PSB0aGlzLnNsaWRlckRyYXcpIHtcbiAgICAgIHRoaXMuc2xpZGVyRHJhdy52YWx1ZSA9IFN0cmluZyhzLmRyYXdXZWlnaHRMYik7XG4gICAgfVxuXG4gICAgdGhpcy5yYXRlQnV0dG9ucy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBidG4uZGF0YXNldC5yYXRlID09PSBzLnN1cHBseVJhdGUpO1xuICAgIH0pO1xuXG4gICAgLy8gU2hlbHRlciBUZW50IGJ1dHRvbiBzdGF0dXNcbiAgICBpZiAoIXMudGVudFVubG9ja2VkKSB7XG4gICAgICB0aGlzLmJ0blRlbnQuZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgdGhpcy5idG5UZW50LmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgICAgdGhpcy50ZW50TGFiZWwudGV4dENvbnRlbnQgPSAnU2hlbHRlciBUZW50JztcbiAgICAgIHRoaXMudGVudFN1Yi50ZXh0Q29udGVudCA9ICdVbmxvY2tzIFdhdmUgNCc7XG4gICAgfSBlbHNlIGlmIChzLnRlbnRBY3RpdmUpIHtcbiAgICAgIHRoaXMuYnRuVGVudC5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmJ0blRlbnQuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICB0aGlzLnRlbnRMYWJlbC50ZXh0Q29udGVudCA9ICdUZW50IEFjdGl2ZSc7XG4gICAgICB0aGlzLnRlbnRTdWIudGV4dENvbnRlbnQgPSBgJHtzLnRlbnRUaW1lTGVmdH1zIGRyeWluZ2A7XG4gICAgfSBlbHNlIGlmIChzLnRlbnRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuYnRuVGVudC5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmJ0blRlbnQuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgICB0aGlzLnRlbnRMYWJlbC50ZXh0Q29udGVudCA9ICdSZXBhY2tpbmcgVGVudCc7XG4gICAgICB0aGlzLnRlbnRTdWIudGV4dENvbnRlbnQgPSBgJHtzLnRlbnRDb29sZG93bn1zYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5UZW50LmRpc2FibGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmJ0blRlbnQuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgICB0aGlzLnRlbnRMYWJlbC50ZXh0Q29udGVudCA9ICdEZXBsb3kgVGVudCc7XG4gICAgICB0aGlzLnRlbnRTdWIudGV4dENvbnRlbnQgPSBzLndlYXRoZXIgPT09ICdyYWluJyA/ICdEcnkgU3RyaW5ncyEnIDogJ1JlYWR5JztcbiAgICB9XG5cbiAgICB0aGlzLmJ0bkZpcmUuZGlzYWJsZWQgPSBzLnF1aXZlckFycm93cyA8PSAwIHx8IEJvb2xlYW4ocy5hY3RpdmVQb3B1cCk7XG5cbiAgICAvLyBUdXRvcmlhbCBkb2NrIChzaG93biBvbmx5IHdoZW4gbm8gbW9kYWwgcG9wdXAgaXMgYmxvY2tpbmcpXG4gICAgaWYgKHMudHV0b3JpYWxTdGVwID49IDAgJiYgIXMuYWN0aXZlUG9wdXAgJiYgIXRoaXMuZ2xvc3NhcnlPcGVuKSB7XG4gICAgICBjb25zdCBkZWYgPSBUVVRPUklBTF9TVEVQU1tzLnR1dG9yaWFsU3RlcF07XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtbGFiZWwnKSEudGV4dENvbnRlbnQgPSBgSW50ZXJhY3RpdmUgR3VpZGUgXHUyMDIyIFN0ZXAgJHtzLnR1dG9yaWFsU3RlcCArIDF9IG9mICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofWA7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRpdGxlJykhLnRleHRDb250ZW50ID0gZGVmLnRpdGxlO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1kZXNjJykhLnRleHRDb250ZW50ID0gdGhpcy5pc0NvYXJzZVBvaW50ZXJcbiAgICAgICAgPyBkZWYuYm9keVRvdWNoXG4gICAgICAgIDogZGVmLmJvZHlEZXNrdG9wO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtbmV4dCcpIS50ZXh0Q29udGVudCA9IGRlZi5hY3Rpb25IaW50O1xuICAgICAgdGhpcy50dXRvcmlhbERvY2suY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxEb2NrLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIENvbnRleHR1YWwgRWR1Y2F0aW9uYWwgUG9wdXBcbiAgICBpZiAocy5hY3RpdmVQb3B1cCAmJiAhdGhpcy5nbG9zc2FyeU9wZW4pIHtcbiAgICAgIGNvbnN0IHBvcCA9IEVEVUNBVElPTl9QT1BVUFNbcy5hY3RpdmVQb3B1cF07XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LWtpY2tlcicpIS50ZXh0Q29udGVudCA9IHBvcC5raWNrZXI7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXRpdGxlJykhLnRleHRDb250ZW50ID0gcG9wLnRpdGxlO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1ib2R5JykhLnRleHRDb250ZW50ID0gcG9wLmJvZHk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXZvY2FiJykhLmlubmVySFRNTCA9IGA8c3Ryb25nPktleSBUZXJtIFx1MjAxNCAke3BvcC52b2NhYlRlcm19Ojwvc3Ryb25nPiAke3BvcC52b2NhYkRlZn1gO1xuICAgICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2UgaWYgKCF0aGlzLmdsb3NzYXJ5T3Blbikge1xuICAgICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBzaG93RW5kUmVwb3J0KHZpY3Rvcnk6IGJvb2xlYW4sIHM6IEdhbWVTdGF0ZVNuYXBzaG90KTogUHJvbWlzZTx2b2lkPiB7XG4gICAgLy8gUGVyc2lzdCBsaWZldGltZSBoaWdoIHNjb3JlcyAmIG1lZGFsc1xuICAgIGNvbnN0IG1lZGFsU2V0ID0gbmV3IFNldDxNZWRhbElkPihbLi4udGhpcy5zYXZlZC5tZWRhbHNVbmxvY2tlZCwgLi4ucy5tZWRhbHNdKTtcbiAgICB0aGlzLnNhdmVkID0ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIGJlc3RTY29yZTogTWF0aC5tYXgodGhpcy5zYXZlZC5iZXN0U2NvcmUsIHMuc2NvcmUpLFxuICAgICAgYmVzdENhZGVuY2U6IE1hdGgubWF4KHRoaXMuc2F2ZWQuYmVzdENhZGVuY2UsIHMucGVha0NhZGVuY2UpLFxuICAgICAgbWVkYWxzVW5sb2NrZWQ6IEFycmF5LmZyb20obWVkYWxTZXQpLFxuICAgICAgY29tcGxldGVkUnVuczogdGhpcy5zYXZlZC5jb21wbGV0ZWRSdW5zICsgKHZpY3RvcnkgPyAxIDogMCksXG4gICAgfTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgc2F2ZVN0YXRlKCdjcmVjeV9wcm9ncmVzc192MScsIHRoaXMuc2F2ZWQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIHN0b3JhZ2Ugd3JpdGUgZXJyb3JzXG4gICAgfVxuICAgIHRoaXMucmVuZGVyVGl0bGVSZWNvcmQoKTtcblxuICAgIGNvbnN0IGFjY3VyYWN5ID0gcy5hcnJvd3NMb29zZWQgPiAwID8gTWF0aC5yb3VuZCgocy5hcnJvd3NIaXQgLyBzLmFycm93c0xvb3NlZCkgKiAxMDApIDogMDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpIS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gJ1ZpY3RvcnkgXHUyMDIyIEF1Z3VzdCAyNiwgMTM0NidcbiAgICAgIDogJ0xpbmUgQnJlYWNoZWQgXHUyMDIyIEZpZWxkIERlYnJpZWYnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSB2aWN0b3J5XG4gICAgICA/ICdUaGUgRW5nbGlzaCBSaWRnZSBIZWxkISdcbiAgICAgIDogJ1RoZSBXb29kZW4gU3Rha2VzIEZlbGwnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3VtbWFyeScpIS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gJ091dHN0YW5kaW5nIHdvcmssIE9yZG5hbmNlIEFuYWx5c3QhIFlvdXIgYmFsYW5jZSBvZiBkb3duaGlsbCB0cmFqZWN0b3J5IGFpbWluZywgc2hlYWYtYXJyb3cgc3VwcGx5IHBhY2luZywgYW5kIHN0b3JtIHNoZWx0ZXIgcmVhZGluZXNzIGNhcnJpZWQgdGhlIGFyY2hlcnMgdGhyb3VnaCBhbGwgZml2ZSB3YXZlcy4nXG4gICAgICA6ICdFbmVteSBjYXZhbHJ5IGJyb2tlIHRocm91Z2ggdGhlIHdvb2RlbiBzdGFrZXMuIFRyeSBhZGp1c3RpbmcgeW91ciBkcmF3LXdlaWdodCBlYXJsaWVyIGFnYWluc3QgaGVhZHdpbmRzLCBib29zdGluZyBXYWdvbiBTdXBwbHkgdG8gU3VyZ2UgZHVyaW5nIGhlYXZ5IHdhdmVzLCBhbmQgZGVwbG95aW5nIHRoZSBTaGVsdGVyIFRlbnQgd2hlbiByYWluIGhpdHMhJztcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSEuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtY2FyZFwiPjxkaXYgY2xhc3M9XCJrXCI+RmluYWwgU2NvcmU8L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7cy5zY29yZX08L2Rpdj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWNhcmRcIj48ZGl2IGNsYXNzPVwia1wiPlBlYWsgQ2FkZW5jZTwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtzLnBlYWtDYWRlbmNlfSAvbWluPC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+PGRpdiBjbGFzcz1cImtcIj5Wb2xsZXkgQWNjdXJhY3k8L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7YWNjdXJhY3l9JSAoJHtzLmFycm93c0hpdH0vJHtzLmFycm93c0xvb3NlZH0pPC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+PGRpdiBjbGFzcz1cImtcIj5XYXZlcyBSZXBlbGxlZDwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHt2aWN0b3J5ID8gcy5tYXhXYXZlcyA6IHMud2F2ZSAtIDF9IC8gJHtzLm1heFdhdmVzfTwvZGl2PjwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBtZWRhbHNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbWVkYWxzJykhO1xuICAgIGlmIChzLm1lZGFscy5sZW5ndGggPiAwKSB7XG4gICAgICBtZWRhbHNFbC5pbm5lckhUTUwgPSBzLm1lZGFsc1xuICAgICAgICAubWFwKChpZCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG0gPSBIT05PUl9NRURBTFNbaWRdO1xuICAgICAgICAgIHJldHVybiBgPGRpdiBjbGFzcz1cIm1lZGFsLWNoaXBcIj48aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL21lZGFsX2hvbm9yLnBuZ1wiIGFsdD1cIk1lZGFsXCIgLz48c3Bhbj4ke20/LnRpdGxlID8/IGlkfTwvc3Bhbj48L2Rpdj5gO1xuICAgICAgICB9KVxuICAgICAgICAuam9pbignJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIG1lZGFsc0VsLmlubmVySFRNTCA9XG4gICAgICAgICc8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6dmFyKC0taW5rLXNvZnQpO1wiPktlZXAgYSBzdGVhZHkgY2FkZW5jZSAoMjgrIGFycm93cy9taW4pIGFuZCBkZXBsb3kgU2hlbHRlciBUZW50cyBkdXJpbmcgcmFpbiB0byBlYXJuIEhpc3RvcmljYWwgSG9ub3IgTWVkYWxzITwvZGl2Pic7XG4gICAgfVxuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10YWtlYXdheScpIS5pbm5lckhUTUwgPVxuICAgICAgJzxzdHJvbmc+UmVhbC1Xb3JsZCBUYWtlYXdheTo8L3N0cm9uZz4gQXQgQ3JcdTAwRTljeSwgc3VjY2VzcyBkZXBlbmRlZCBub3QganVzdCBvbiBpbmRpdmlkdWFsIHNraWxsLCBidXQgb24gPGVtPmVsZXZhdGlvbiBwaHlzaWNzPC9lbT4sIDxlbT53ZWF0aGVyIGFkYXB0YXRpb248L2VtPiwgYW5kIGEgcmVsaWFibGUgPGVtPnN1cHBseSBjaGFpbjwvZW0+XHUyMDE0dGhlIHNhbWUgc3lzdGVtcyB0aGlua2luZyB1c2VkIGluIG1vZGVybiBlbmdpbmVlcmluZyBhbmQgbG9naXN0aWNzLic7XG5cbiAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxpQkFBb0IsS0FBYSxjQUFvQjtBQUM1RCxRQUFJO0FBQ0YsWUFBTSxNQUFNLFdBQVcsY0FBYyxRQUFRLEdBQUc7QUFDaEQsVUFBSSxRQUFRLFFBQVEsUUFBUSxPQUFXLFFBQU87QUFDOUMsYUFBTyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3ZCLFFBQVE7QUFDTixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixLQUFhLE9BQXNCO0FBQzVELFFBQUk7QUFDRixVQUFJLFVBQVUsUUFBVztBQUN2QixtQkFBVyxjQUFjLFdBQVcsR0FBRztBQUN2QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxVQUFVLEtBQUs7QUFDdkMsVUFBSSxlQUFlLFFBQVc7QUFDNUIsbUJBQVcsY0FBYyxRQUFRLEtBQUssVUFBVTtBQUFBLE1BQ2xEO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLGNBQTZCO0FBQzNFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGNBQU0sUUFBUSxNQUFNO0FBQUEsVUFBZ0I7QUFBQSxVQUFTLE1BQzNDLFFBQVEsSUFBTyxLQUFLLFlBQVk7QUFBQSxRQUNsQztBQUNBLGVBQU8sVUFBVSxRQUFRLFVBQVUsU0FBWSxlQUFlO0FBQUEsTUFDaEUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0EsV0FBTyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsRUFDM0M7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLE9BQXNCO0FBQ3BFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGVBQU8sTUFBTSxnQkFBZ0IsU0FBUyxNQUFNLFFBQVEsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUFBLE1BQ3JFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLHNCQUFrQixLQUFLLEtBQUs7QUFDNUIsV0FBTztBQUFBLEVBQ1Q7OztBQ3hGQSxXQUFTLFFBQVEsR0FBbUI7QUFDbEMsV0FBTyxPQUFPLFNBQVMsQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJO0FBQUEsRUFDNUQ7QUFFQSxpQkFBZSxjQUFjLEtBQXNDO0FBQ2pFLFVBQU0sTUFBTSxNQUFNLFVBQTBCLEtBQUssSUFBSTtBQUNyRCxXQUFPLE9BQU8sUUFBUSxZQUFZLE1BQU07QUFBQSxFQUMxQztBQUVBLFdBQVMsZUFBZSxLQUFhLE9BQXNCO0FBQ3pELFNBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxFQUMzQjtBQUdPLFdBQVMsWUFBWSxVQUF3QixDQUFDLEdBQWlCO0FBQ3BFLFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsU0FBUyxLQUFLO0FBQzFDLFVBQU0saUJBQWlCLFFBQVE7QUFDL0IsVUFBTSxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsUUFBUSxzQkFBc0IsRUFBRTtBQUN2RSxVQUFNLE1BQU0sUUFBUSxRQUFRLE1BQU0sWUFBWSxJQUFJO0FBRWxELFFBQUksTUFBMkI7QUFDL0IsUUFBSSxhQUE4QjtBQUNsQyxRQUFJLFVBQTJCO0FBQy9CLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxXQUFXO0FBQ2YsUUFBSSxvQkFBb0I7QUFFeEIsVUFBTSxXQUFXLG9CQUFJLElBQXlCO0FBQzlDLFVBQU0sVUFBVSxvQkFBSSxJQUF5QjtBQUM3QyxVQUFNLGVBQWUsb0JBQUksSUFBMkI7QUFDcEQsVUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxVQUFNLGlCQUFpQixvQkFBSSxJQUF5QztBQUNwRSxVQUFNLFlBQVksb0JBQUksSUFBb0I7QUFFMUMsUUFBSSxhQUlPO0FBQ1gsUUFBSSxhQUF5RDtBQUM3RCxRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGdCQUFnQjtBQUVwQixRQUFJLGdCQUFnQjtBQUNsQixXQUFLLGNBQWMsY0FBYyxFQUFFLEtBQUssQ0FBQyxVQUFVO0FBQ2pELFlBQUksQ0FBQyxZQUFZLENBQUMscUJBQXFCLFVBQVUsTUFBTTtBQUNyRCxrQkFBUTtBQUNSLG9CQUFVO0FBQUEsUUFDWjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQWtCO0FBQ3pCLFVBQUksV0FBWSxZQUFXLEtBQUssUUFBUSxRQUFRLElBQUk7QUFDcEQsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQ2xDLFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUFBLElBQ3BDO0FBRUEsYUFBUyxnQkFBcUM7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFDckIsVUFBSSxJQUFLLFFBQU87QUFDaEIsWUFBTSxPQUNKLFFBQVEsa0JBQ1AsTUFBTTtBQUNMLGNBQU0sV0FDSixXQUFXLGdCQUNWLFdBQ0U7QUFDTCxZQUFJLENBQUMsU0FBVSxPQUFNLElBQUksTUFBTSwwQkFBMEI7QUFDekQsZUFBTyxJQUFJLFNBQVM7QUFBQSxNQUN0QjtBQUNGLFVBQUk7QUFDRixjQUFNLEtBQUs7QUFDWCxxQkFBYSxJQUFJLFdBQVc7QUFDNUIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGtCQUFVLElBQUksV0FBVztBQUN6QixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLG1CQUFXLFFBQVEsSUFBSSxXQUFXO0FBQ2xDLGtCQUFVO0FBQ1YsZUFBTztBQUFBLE1BQ1QsUUFBUTtBQUNOLGNBQU07QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxXQUFXLEtBQWdEO0FBQ3hFLFVBQUk7QUFFRixjQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sR0FBRyxDQUFDO0FBQ25DLFlBQUksQ0FBQyxJQUFJLEdBQUksUUFBTztBQUNwQixlQUFPLE1BQU0sSUFBSSxZQUFZO0FBQUEsTUFDL0IsUUFBUTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLGNBQWMsVUFBK0M7QUFDMUUsVUFBSSxTQUFVLFFBQU87QUFDckIsWUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRO0FBQ25DLFVBQUksT0FBUSxRQUFPO0FBQ25CLFlBQU0sV0FBVyxlQUFlLElBQUksUUFBUTtBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUVyQixZQUFNLFFBQVEsWUFBWTtBQUN4QixZQUFJO0FBQ0YsZ0JBQU0sY0FBYyxhQUFhLElBQUksUUFBUTtBQUM3QyxjQUFJLGFBQWE7QUFDZixrQkFBTTtBQUNOLGdCQUFJLFNBQVUsUUFBTztBQUNyQixrQkFBTSxZQUFZLFFBQVEsSUFBSSxRQUFRO0FBQ3RDLGdCQUFJLFVBQVcsUUFBTztBQUFBLFVBQ3hCO0FBQ0EsZ0JBQU0sV0FBVyxjQUFjO0FBQy9CLGNBQUksQ0FBQyxTQUFVLFFBQU87QUFDdEIsY0FBSSxRQUFRLFNBQVMsSUFBSSxRQUFRO0FBQ2pDLGNBQUksQ0FBQyxPQUFPO0FBQ1YsZ0JBQUksZUFBZSxJQUFJLFFBQVEsRUFBRyxRQUFPO0FBQ3pDLGtCQUFNLFVBQVUsTUFBTSxXQUFXLFFBQVE7QUFDekMsZ0JBQUksQ0FBQyxXQUFXLFNBQVUsUUFBTztBQUNqQyxvQkFBUTtBQUFBLFVBQ1Y7QUFFQSxnQkFBTSxNQUFNLE1BQU0sU0FBUyxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUN6RCxjQUFJLFNBQVUsUUFBTztBQUNyQixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsa0JBQVEsSUFBSSxVQUFVLEdBQUc7QUFDekIsaUJBQU87QUFBQSxRQUNULFFBQVE7QUFDTixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsaUJBQU87QUFBQSxRQUNULFVBQUU7QUFDQSx5QkFBZSxPQUFPLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsR0FBRztBQUNILHFCQUFlLElBQUksVUFBVSxJQUFJO0FBQ2pDLGFBQU87QUFBQSxJQUNUO0FBRUEsYUFBUyxRQUFRLFNBQVMsR0FBUztBQUNqQztBQUNBLG1CQUFhO0FBQ2Isc0JBQWdCO0FBQ2hCLFVBQUksQ0FBQyxXQUFZO0FBQ2pCLFlBQU0sU0FBUztBQUNmLG1CQUFhO0FBQ2IsVUFBSTtBQUNGLFlBQUksU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUsseUJBQXlCO0FBQ2pFLGdCQUFNLElBQUksSUFBSTtBQUNkLGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsQ0FBQztBQUMxQyxpQkFBTyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUMzRCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLEdBQUcsSUFBSSxTQUFTLEdBQUk7QUFDN0QsaUJBQU8sT0FBTyxLQUFLLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGlCQUFPLE9BQU8sS0FBSztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFlBQVksS0FBYSxNQUFzQixLQUFtQjtBQUN6RSxzQkFBZ0I7QUFDaEIsV0FBSyxjQUFjLEdBQUcsRUFBRSxLQUFLLENBQUMsV0FBVztBQUN2QyxZQUFJLFFBQVEsaUJBQWlCLGtCQUFrQixLQUFLO0FBQ2xELDBCQUFnQjtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxZQUFZLFFBQVEsaUJBQWlCLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTO0FBQ3BFO0FBQUEsUUFDRjtBQUNBLFlBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsdUJBQWEsRUFBQyxLQUFLLEtBQUk7QUFDdkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxZQUFZLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sT0FBTyxLQUFLLFFBQVE7QUFDM0IsZUFBTyxRQUFRLElBQUk7QUFDbkIsYUFBSyxRQUFRLE9BQU87QUFDcEIsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLFlBQUksU0FBUyxLQUFLLEtBQUssS0FBSyx5QkFBeUI7QUFDbkQsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBSyxLQUFLLGlCQUFpQixHQUFHLENBQUM7QUFDL0IsZUFBSyxLQUFLLHdCQUF3QixXQUFXLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDaEUsT0FBTztBQUNMLGVBQUssS0FBSyxRQUFRO0FBQUEsUUFDcEI7QUFDQSxlQUFPLFVBQVUsTUFBTTtBQUNyQixjQUFJLFlBQVksV0FBVyxRQUFRO0FBQ2pDLHlCQUFhO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU07QUFDYixxQkFBYSxFQUFDLEtBQUssUUFBUSxLQUFJO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFFBQVEsVUFBa0IsT0FBdUIsQ0FBQyxHQUFTO0FBQ2xFLFVBQUksU0FBVTtBQUNkLFVBQUksWUFBWSxRQUFRLFlBQVksa0JBQWtCLFNBQVU7QUFDaEUsY0FBUSxLQUFLLFVBQVUsQ0FBQztBQUN4QixZQUFNLE1BQU0sRUFBRTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxhQUFhO0FBQy9DLHFCQUFhLEVBQUMsS0FBSyxVQUFVLEtBQUk7QUFDakM7QUFBQSxNQUNGO0FBQ0Esa0JBQVksVUFBVSxNQUFNLEdBQUc7QUFBQSxJQUNqQztBQUVBLG1CQUFlLFNBQXdCO0FBQ3JDLFVBQUksU0FBVTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxTQUFVO0FBQ2YsVUFBSSxTQUFTLFVBQVUsYUFBYTtBQUNsQyxZQUFJO0FBQ0YsZ0JBQU0sU0FBUyxPQUFPO0FBQUEsUUFDeEIsUUFBUTtBQUNOO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFNBQVMsVUFBVSxXQUFXO0FBQ2hDLGNBQU0sTUFBTTtBQUNaLFlBQUksY0FBYyxDQUFDLFVBQVU7QUFDM0IsZ0JBQU0sRUFBQyxLQUFLLEtBQUksSUFBSTtBQUNwQix1QkFBYTtBQUNiLHNCQUFZLEtBQUssTUFBTSxhQUFhO0FBQUEsUUFDdEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLGdCQUFnQjtBQUNsQyxVQUFNLE1BQU8sV0FBaUM7QUFDOUMsUUFBSSxLQUFLLGtCQUFrQjtBQUN6QixZQUFNLFlBQVksTUFBTTtBQUN0QixhQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsVUFBSSxpQkFBaUIsZUFBZSxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUNyRSxVQUFJLGlCQUFpQixXQUFXLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQUEsSUFDbkU7QUFFQSxXQUFPO0FBQUEsTUFDTCxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFFBQVE7QUFDakIsWUFBSSxTQUFVLFFBQU8sRUFBQyxRQUFRLENBQUMsR0FBRyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUM7QUFDN0QsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFFBQVE7QUFBQSxVQUNaLE9BQU8sUUFBUSxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDekMsMkJBQWUsSUFBSSxHQUFHO0FBQ3RCLGtCQUFNLFFBQVEsWUFBWTtBQUN4QixvQkFBTSxRQUFRLE1BQU0sV0FBVyxHQUFHO0FBQ2xDLGtCQUFJLENBQUMsU0FBUyxVQUFVO0FBQ3RCLHVCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsY0FDRjtBQUNBLGtCQUFJLEtBQUs7QUFDUCxvQkFBSTtBQUNGLHdCQUFNLE1BQU0sTUFBTSxJQUFJLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELHNCQUFJLFVBQVU7QUFDWiwyQkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGtCQUNGO0FBQ0EsMEJBQVEsSUFBSSxLQUFLLEdBQUc7QUFDcEIseUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRixRQUFRO0FBQ04seUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSx1QkFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixxQkFBTyxLQUFLLEdBQUc7QUFBQSxZQUNqQixHQUFHO0FBQ0gsa0JBQU0sVUFBVSxLQUFLLFFBQVEsTUFBTTtBQUNqQyxrQkFBSSxhQUFhLElBQUksR0FBRyxNQUFNLFNBQVM7QUFDckMsNkJBQWEsT0FBTyxHQUFHO0FBQUEsY0FDekI7QUFBQSxZQUNGLENBQUM7QUFDRCx5QkFBYSxJQUFJLEtBQUssT0FBTztBQUM3QixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFDQSxlQUFPLEVBQUMsUUFBUSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsUUFBUSxVQUFVLE9BQU8sQ0FBQyxHQUFHO0FBQzNCLFlBQUksWUFBWSxNQUFPO0FBQ3ZCLGNBQU0sV0FBVyxjQUFjO0FBQy9CLFlBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxlQUFlLENBQUMsUUFBUztBQUM3RCxjQUFNLFNBQVMsS0FBSyxZQUFZO0FBQ2hDLGNBQU0sSUFBSSxJQUFJO0FBQ2QsY0FBTSxPQUFPLFVBQVUsSUFBSSxRQUFRO0FBQ25DLFlBQUksU0FBUyxLQUFLLFNBQVMsVUFBYSxJQUFJLE9BQU8sT0FBUTtBQUMzRCxrQkFBVSxJQUFJLFVBQVUsQ0FBQztBQUV6QixhQUFLLGNBQWMsUUFBUSxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQzVDLGNBQUksWUFBWSxTQUFTLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFTO0FBQ3RELGdCQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZ0JBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsaUJBQU8sU0FBUztBQUNoQixnQkFBTSxXQUFXLEtBQUssUUFBUTtBQUM5QixnQkFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixjQUFJLE9BQU8sY0FBYztBQUN2QixtQkFBTyxhQUFhLFFBQ2xCLFNBQVMsSUFDTCxLQUFLLElBQUksTUFBTSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQzFEO0FBQUEsVUFDUjtBQUNBLGVBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsaUJBQU8sUUFBUSxJQUFJO0FBQ25CLGVBQUssUUFBUSxPQUFPO0FBQ3BCLGlCQUFPLE1BQU07QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYiw0QkFBb0I7QUFDcEIsZ0JBQVEsUUFBUSxJQUFJO0FBQ3BCLGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUFBLE1BQzFEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsNEJBQW9CO0FBQ3BCLGdCQUFRLENBQUM7QUFDVCxrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUFBLE1BQ2YsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsbUJBQVc7QUFDWCxnQkFBUTtBQUNSLGNBQU0sTUFBTTtBQUNaLGNBQU0sVUFBVTtBQUNoQixjQUFNO0FBQ04scUJBQWE7QUFDYixrQkFBVTtBQUNWLGtCQUFVO0FBQ1YsYUFBSyxTQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUMxYk8sTUFBTSxhQUFOLE1BQWlCO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBQ2IsYUFBMkM7QUFBQSxJQUMzQyxXQUE0QjtBQUFBLElBQzVCLGFBQWlDO0FBQUEsSUFDakMsYUFBYTtBQUFBLElBRXJCLGNBQWM7QUFDWixXQUFLLE1BQU0sWUFBWTtBQUFBLFFBQ3JCLFdBQVc7QUFBQSxRQUNYLFdBQVc7QUFBQSxRQUNYLGdCQUFnQjtBQUFBLFFBQ2hCLG9CQUFvQjtBQUFBLE1BQ3RCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxNQUFNLFVBQXlCO0FBQzdCLFVBQUksS0FBSyxPQUFRO0FBQ2pCLFdBQUssU0FBUztBQUNkLFlBQU0sS0FBSyxJQUFJLEtBQUs7QUFBQSxRQUNsQixLQUFLO0FBQUEsUUFDTCxXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsUUFDZCxjQUFjO0FBQUEsUUFDZCxhQUFhO0FBQUEsUUFDYixjQUFjO0FBQUEsUUFDZCxhQUFhO0FBQUEsUUFDYixPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixNQUFNO0FBQUEsTUFDUixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsb0JBQTBCO0FBQ3hCLFdBQUssSUFBSSxPQUFPO0FBQ2hCLFVBQUksQ0FBQyxLQUFLLFlBQVk7QUFDcEIsYUFBSyxhQUFhO0FBQ2xCLGFBQUssSUFBSSxRQUFRLE9BQU8sRUFBRSxNQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDbkU7QUFDQSxXQUFLLHVCQUF1QjtBQUFBLElBQzlCO0FBQUEsSUFFQSxNQUFjLHlCQUF3QztBQUNwRCxVQUFJLEtBQUssY0FBYyxDQUFDLEtBQUssSUFBSSxRQUFTO0FBQzFDLFVBQUk7QUFDRixjQUFNLE9BQU8sTUFBTSxNQUFNLDJCQUEyQjtBQUNwRCxZQUFJLENBQUMsS0FBSyxHQUFJO0FBQ2QsY0FBTSxNQUFNLE1BQU0sS0FBSyxZQUFZO0FBQ25DLGFBQUssYUFBYSxNQUFNLEtBQUssSUFBSSxRQUFRLGdCQUFnQixHQUFHO0FBQzVELFlBQUksS0FBSyxZQUFZO0FBQ25CLGVBQUssY0FBYztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFBQSxJQUVBLGdCQUFnQixRQUF1QjtBQUNyQyxVQUFJLEtBQUssZUFBZSxPQUFRO0FBQ2hDLFdBQUssYUFBYTtBQUNsQixVQUFJLFFBQVE7QUFDVixhQUFLLGNBQWM7QUFBQSxNQUNyQixPQUFPO0FBQ0wsYUFBSyxhQUFhO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBQUEsSUFFUSxnQkFBc0I7QUFDNUIsVUFBSSxDQUFDLEtBQUssSUFBSSxXQUFXLENBQUMsS0FBSyxJQUFJLFdBQVcsQ0FBQyxLQUFLLFdBQVk7QUFDaEUsVUFBSSxLQUFLLFdBQVk7QUFDckIsWUFBTSxNQUFNLEtBQUssSUFBSTtBQUNyQixZQUFNLE1BQU0sSUFBSSxtQkFBbUI7QUFDbkMsVUFBSSxTQUFTLEtBQUs7QUFDbEIsVUFBSSxPQUFPO0FBQ1gsWUFBTSxJQUFJLElBQUksV0FBVztBQUN6QixRQUFFLEtBQUssZUFBZSxNQUFPLElBQUksV0FBVztBQUM1QyxRQUFFLEtBQUssd0JBQXdCLE1BQU0sSUFBSSxjQUFjLEdBQUc7QUFDMUQsVUFBSSxRQUFRLENBQUM7QUFDYixRQUFFLFFBQVEsS0FBSyxJQUFJLE9BQU87QUFDMUIsVUFBSSxNQUFNO0FBQ1YsV0FBSyxhQUFhO0FBQ2xCLFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixVQUFJLENBQUMsS0FBSyxjQUFjLENBQUMsS0FBSyxZQUFZLENBQUMsS0FBSyxJQUFJLFFBQVM7QUFDN0QsWUFBTSxNQUFNLEtBQUssSUFBSTtBQUNyQixZQUFNLE1BQU0sS0FBSztBQUNqQixZQUFNLElBQUksS0FBSztBQUNmLFdBQUssYUFBYTtBQUNsQixXQUFLLFdBQVc7QUFDaEIsVUFBSTtBQUNGLFVBQUUsS0FBSyxzQkFBc0IsSUFBSSxXQUFXO0FBQzVDLFVBQUUsS0FBSyxlQUFlLEVBQUUsS0FBSyxPQUFPLElBQUksV0FBVztBQUNuRCxVQUFFLEtBQUssd0JBQXdCLE1BQVEsSUFBSSxjQUFjLElBQUk7QUFDN0QsWUFBSSxLQUFLLElBQUksY0FBYyxHQUFHO0FBQUEsTUFDaEMsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQUEsSUFFQSxnQkFBc0I7QUFDcEIsV0FBSyxJQUFJLFFBQVEsYUFBYSxFQUFFLFFBQVEsTUFBTSxRQUFRLEtBQUssQ0FBQztBQUM1RCxpQkFBVyxNQUFNO0FBQ2YsYUFBSyxJQUFJLFFBQVEsZ0JBQWdCLEVBQUUsUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDaEUsR0FBRyxFQUFFO0FBQUEsSUFDUDtBQUFBLElBRUEsZUFBcUI7QUFDbkIsV0FBSyxJQUFJLFFBQVEsZ0JBQWdCLEVBQUUsUUFBUSxLQUFLLFFBQVEsS0FBSyxVQUFVLEdBQUcsQ0FBQztBQUFBLElBQzdFO0FBQUEsSUFFQSxlQUFxQjtBQUNuQixXQUFLLElBQUksUUFBUSxlQUFlLEVBQUUsUUFBUSxNQUFNLFFBQVEsTUFBTSxVQUFVLElBQUksQ0FBQztBQUFBLElBQy9FO0FBQUEsSUFFQSxvQkFBMEI7QUFDeEIsV0FBSyxJQUFJLFFBQVEsZ0JBQWdCLEVBQUUsUUFBUSxNQUFNLFFBQVEsTUFBTSxVQUFVLElBQUksQ0FBQztBQUFBLElBQ2hGO0FBQUEsSUFFQSxpQkFBdUI7QUFDckIsV0FBSyxJQUFJLFFBQVEsZUFBZSxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQUEsSUFDbEQ7QUFBQSxJQUVBLFlBQWtCO0FBQ2hCLFdBQUssSUFBSSxRQUFRLFNBQVMsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUFBLElBQzVDO0FBQUEsSUFFQSxZQUFrQjtBQUNoQixXQUFLLElBQUksUUFBUSxZQUFZLEVBQUUsUUFBUSxNQUFNLFFBQVEsS0FBSyxDQUFDO0FBQUEsSUFDN0Q7QUFBQSxJQUVBLGFBQXNCO0FBQ3BCLFdBQUssSUFBSSxXQUFXO0FBQ3BCLGFBQU8sS0FBSyxJQUFJLFFBQVE7QUFBQSxJQUMxQjtBQUFBLElBRUEsVUFBbUI7QUFDakIsYUFBTyxLQUFLLElBQUksUUFBUTtBQUFBLElBQzFCO0FBQUEsRUFDRjs7O0FDaEpBLHNCQUFtQjs7O0FDQVosTUFBTSxjQUFjO0FBQ3BCLE1BQU0sZUFBZTtBQUVyQixNQUFNLGdCQUFnQjtBQUN0QixNQUFNLGlCQUFpQjtBQUN2QixNQUFNLGNBQWM7QUFDcEIsTUFBTSxpQkFBaUI7QUFFdkIsTUFBTSxVQUFVO0FBQ2hCLE1BQU0sU0FBUztBQUNmLE1BQU0scUJBQXFCLENBQUMsS0FBSyxLQUFLLEdBQUc7QUFDekMsTUFBTSxXQUFXO0FBR2pCLE1BQU0sY0FBYztBQUNwQixNQUFNLFVBQVU7QUFNaEIsV0FBUyxXQUFXLEdBQW1CO0FBQzVDLFFBQUksS0FBSyxlQUFlO0FBRXRCLFlBQU0sSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxJQUFJLGFBQWEsQ0FBQztBQUNwRCxhQUFPLGNBQWMsTUFBTSxJQUFJO0FBQUEsSUFDakM7QUFDQSxRQUFJLElBQUksZ0JBQWdCO0FBRXRCLFlBQU0sS0FBSyxJQUFJLGtCQUFrQixpQkFBaUI7QUFDbEQsWUFBTSxTQUFTLE1BQU0sTUFBTSxLQUFLLElBQUksSUFBSSxLQUFLLEVBQUU7QUFDL0MsYUFBTyxlQUFlLGlCQUFpQixlQUFlO0FBQUEsSUFDeEQ7QUFFQSxVQUFNLE1BQU0sSUFBSSxtQkFBbUIsY0FBYztBQUNqRCxXQUFPLGlCQUFpQixLQUFLLElBQUksS0FBSyxLQUFLLEtBQUssR0FBRyxJQUFJO0FBQUEsRUFDekQ7QUFLTyxXQUFTLG9CQUFvQixHQUFtQjtBQUNyRCxVQUFNLEtBQUs7QUFDWCxVQUFNLEtBQUssV0FBVyxLQUFLLElBQUksR0FBRyxJQUFJLEVBQUUsQ0FBQztBQUN6QyxVQUFNLEtBQUssV0FBVyxLQUFLLElBQUksYUFBYSxJQUFJLEVBQUUsQ0FBQztBQUNuRCxXQUFPLEtBQUssTUFBTSxLQUFLLElBQUksS0FBSyxDQUFDO0FBQUEsRUFDbkM7QUFNTyxXQUFTLGVBQWUsY0FBc0IsWUFBNEI7QUFDL0UsVUFBTSxpQkFBaUIsS0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUk7QUFFakUsVUFBTSxZQUFZLE1BQU0sZUFBZTtBQUV2QyxXQUFPLGFBQWEsT0FBTyxPQUFPO0FBQUEsRUFDcEM7QUFPTyxXQUFTLGFBQWEsU0FBeUI7QUFDcEQsV0FBTyxVQUFVO0FBQUEsRUFDbkI7QUFlTyxXQUFTLGlCQUNkLFFBQ0EsUUFDQSxVQUNBLGNBQ0EsWUFDQSxTQUNXO0FBQ1gsVUFBTSxRQUFRLGVBQWUsY0FBYyxVQUFVO0FBQ3JELFVBQU0sTUFBTyxXQUFXLEtBQUssS0FBTTtBQUNuQyxVQUFNLE1BQU0sS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUM1QixVQUFNLE1BQU0sQ0FBQyxLQUFLLElBQUksR0FBRyxJQUFJO0FBQzdCLFVBQU0sS0FBSyxhQUFhLE9BQU87QUFFL0IsVUFBTSxTQUEwQyxDQUFDO0FBQ2pELFVBQU0sS0FBSztBQUNYLFFBQUksV0FBVztBQUNmLFFBQUksV0FBVztBQUVmLGFBQVMsSUFBSSxHQUFHLEtBQUssS0FBSyxLQUFLO0FBQzdCLFlBQU0sSUFBSSxJQUFJO0FBQ2QsWUFBTSxJQUFJLFNBQVMsTUFBTSxJQUFJLE1BQU0sS0FBSyxJQUFJO0FBQzVDLFlBQU0sSUFBSSxTQUFTLE1BQU0sSUFBSSxNQUFNLFVBQVUsSUFBSTtBQUNqRCxhQUFPLEtBQUssRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUNwQixVQUFJLElBQUksS0FBSyxLQUFLLFdBQVcsQ0FBQyxHQUFHO0FBQy9CLG1CQUFXO0FBQ1gsbUJBQVcsV0FBVyxDQUFDO0FBQ3ZCO0FBQUEsTUFDRjtBQUNBLFVBQUksSUFBSSxjQUFjLElBQUk7QUFDeEIsbUJBQVc7QUFDWCxtQkFBVztBQUNYO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFHQSxVQUFNLFFBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxJQUFJLFFBQVM7QUFDNUMsVUFBTSxhQUFhLEtBQUssSUFBSSxHQUFHLE1BQU0sUUFBUSxNQUFNLEtBQUssUUFBUSxLQUFLO0FBQ3JFLFVBQU0sY0FBYyxLQUFLLElBQUksR0FBRyxXQUFXLE1BQU07QUFFakQsVUFBTSxhQUFhLEtBQUssTUFBTSxjQUFjLFdBQVc7QUFDdkQsVUFBTSxpQkFBaUIsS0FBSyxNQUFNLGFBQWEsV0FBVztBQUMxRCxVQUFNLGtCQUFrQixLQUFLLElBQUksR0FBRyxhQUFhLGNBQWM7QUFFL0QsV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUQzRkEsTUFBTSxRQUFzQjtBQUFBLElBQzFCO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxhQUFhO0FBQUEsTUFDYixTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUEsTUFDVCxNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLE9BQU87QUFBQSxNQUNQLGFBQWE7QUFBQSxNQUNiLFNBQVM7QUFBQSxNQUNULGVBQWU7QUFBQSxNQUNmLFNBQVM7QUFBQTtBQUFBLE1BQ1QsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxhQUFhO0FBQUEsTUFDYixTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUE7QUFBQSxNQUNULE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsU0FBUztBQUFBLE1BQ1QsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxhQUFhO0FBQUEsTUFDYixTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUEsTUFDVCxNQUFNO0FBQUEsSUFDUjtBQUFBLEVBQ0Y7QUFFQSxNQUFNLGdCQUdGO0FBQUEsSUFDRixNQUFNLEVBQUUsVUFBVSxLQUFLLGVBQWUsR0FBRyxPQUFPLE9BQU87QUFBQSxJQUN2RCxRQUFRLEVBQUUsVUFBVSxLQUFLLGVBQWUsSUFBSSxPQUFPLFNBQVM7QUFBQSxJQUM1RCxPQUFPLEVBQUUsVUFBVSxNQUFNLGVBQWUsSUFBSSxPQUFPLFFBQVE7QUFBQSxFQUM3RDtBQVFPLE1BQU0sYUFBTixjQUF5QixjQUFBQyxRQUFPLE1BQU07QUFBQSxJQUNuQztBQUFBLElBQ0E7QUFBQTtBQUFBLElBR0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0EsYUFBd0MsQ0FBQztBQUFBO0FBQUEsSUFHekM7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxnQkFBNEMsQ0FBQztBQUFBLElBQzdDLGVBQXlCLENBQUMsR0FBRyxHQUFHLENBQUM7QUFBQTtBQUFBLElBR2pDLFVBQXlCLENBQUM7QUFBQSxJQUMxQixTQUF3QixDQUFDO0FBQUEsSUFDekIsZ0JBQWdDLENBQUM7QUFBQSxJQUNqQyxZQUF1RSxDQUFDO0FBQUEsSUFDeEUsY0FBYztBQUFBO0FBQUEsSUFHZCxTQUFxQjtBQUFBLElBQ3JCLFNBQVM7QUFBQSxJQUNULFFBQVE7QUFBQSxJQUNSLFlBQVk7QUFBQSxJQUNaLGFBQTBCLENBQUM7QUFBQSxJQUMzQixhQUFhO0FBQUEsSUFDYixpQkFBaUI7QUFBQTtBQUFBLElBR2pCLFdBQVc7QUFBQSxJQUNYLGVBQWU7QUFBQSxJQUNmLGVBQWU7QUFBQSxJQUNmLGFBQTZCO0FBQUEsSUFDN0IsbUJBQW1CO0FBQUEsSUFDbkIsZUFBZTtBQUFBLElBQ04sa0JBQWtCO0FBQUEsSUFDM0IsY0FBYyxLQUFLO0FBQUE7QUFBQSxJQUNuQixhQUFhO0FBQUE7QUFBQSxJQUdiLFVBQVU7QUFBQSxJQUNWLFVBQXdCO0FBQUEsSUFDeEIsbUJBQW1CO0FBQUEsSUFDbkIsZUFBZTtBQUFBLElBQ2YsYUFBYTtBQUFBLElBQ2IsZUFBZTtBQUFBLElBQ2YsZUFBZTtBQUFBLElBQ2YsaUJBQWlCO0FBQUE7QUFBQSxJQUdqQixXQUFXO0FBQUEsSUFDRixjQUFjO0FBQUE7QUFBQSxJQUd2QixVQUFVO0FBQUEsSUFDVixtQkFBNkIsQ0FBQztBQUFBO0FBQUEsSUFDOUIsZ0JBQWdCO0FBQUEsSUFDaEIsY0FBYztBQUFBLElBQ2QsZUFBZTtBQUFBLElBQ2YsWUFBWTtBQUFBLElBQ1osa0JBQWtCO0FBQUEsSUFDbEIsU0FBdUIsb0JBQUksSUFBSTtBQUFBO0FBQUEsSUFHL0IsZUFBZTtBQUFBLElBQ2YsY0FBdUM7QUFBQSxJQUN2QyxhQUFvQyxvQkFBSSxJQUFJO0FBQUE7QUFBQSxJQUc1QyxnQkFBZ0I7QUFBQSxJQUNoQjtBQUFBLElBQ0E7QUFBQSxJQUNBLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUNkLGtCQUFrQjtBQUFBLElBQ2xCLG9CQUFvQjtBQUFBLElBQ3BCLGtCQUFrQjtBQUFBO0FBQUEsSUFHbEIsa0JBQWtCO0FBQUEsSUFDbEIsc0JBQXNCO0FBQUEsSUFFOUIsY0FBYztBQUNaLFlBQU0sWUFBWTtBQUFBLElBQ3BCO0FBQUEsSUFFQSxVQUFVLE9BQW1CLFdBQWlDO0FBQzVELFdBQUssUUFBUTtBQUNiLFdBQUssWUFBWTtBQUFBLElBQ25CO0FBQUEsSUFFQSxVQUFnQjtBQUNkLFdBQUssS0FBSyxNQUFNLGdCQUFnQiwyQ0FBMkM7QUFDM0UsV0FBSyxLQUFLLE1BQU0sVUFBVSxtQ0FBbUM7QUFDN0QsV0FBSyxLQUFLLE1BQU0sU0FBUyxpQ0FBaUM7QUFDMUQsV0FBSyxLQUFLLE1BQU0sVUFBVSxrQ0FBa0M7QUFDNUQsV0FBSyxLQUFLLE1BQU0sUUFBUSxpQ0FBaUM7QUFDekQsV0FBSyxLQUFLLE1BQU0sV0FBVyxrQ0FBa0M7QUFDN0QsV0FBSyxLQUFLLE1BQU0sZUFBZSxzQ0FBc0M7QUFDckUsV0FBSyxLQUFLLE1BQU0sU0FBUyxnQ0FBZ0M7QUFBQSxJQUMzRDtBQUFBLElBRUEsU0FBZTtBQUNiLFdBQUssUUFBUSxLQUFLLG1CQUFtQixTQUFTO0FBRzlDLFdBQUssVUFBVSxLQUFLLElBQUksTUFBTSxjQUFjLEtBQUssZUFBZSxNQUFNLGNBQWM7QUFDcEYsV0FBSyxRQUFRLGVBQWUsY0FBYyxLQUFLLGVBQWUsR0FBRztBQUNqRSxXQUFLLFFBQVEsU0FBUyxDQUFDO0FBR3ZCLFdBQUssYUFBYSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsQ0FBQztBQUNoRCxXQUFLLDRCQUE0QjtBQUdqQyxXQUFLLFlBQVksS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFHL0MsWUFBTSxTQUFTLFdBQVcsT0FBTztBQUNqQyxXQUFLLGNBQWMsS0FBSyxJQUNyQixNQUFNLFNBQVMsU0FBUyxHQUFHLE9BQU8sRUFDbEMsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxJQUFJLEVBQ2IsU0FBUyxDQUFDO0FBR2IsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUMvQixXQUFLLGFBQWEsS0FBSyxJQUNwQixNQUFNLFFBQVEsUUFBUSxJQUFJLE1BQU0sRUFDaEMsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxJQUFJLEVBQ2IsU0FBUyxHQUFHLEVBQ1osV0FBVyxLQUFLLEVBQ2hCLFNBQVMsSUFBSTtBQUdoQixXQUFLLGdCQUFnQixtQkFBbUIsSUFBSSxDQUFDLE9BQU87QUFDbEQsY0FBTSxLQUFLLFdBQVcsRUFBRTtBQUN4QixlQUFPLEtBQUssSUFDVCxNQUFNLElBQUksS0FBSyxHQUFHLFFBQVEsRUFDMUIsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxJQUFJLEVBQ2IsU0FBUyxDQUFDO0FBQUEsTUFDZixDQUFDO0FBR0QsWUFBTSxVQUFVLFdBQVcsUUFBUTtBQUNuQyxXQUFLLGVBQWUsS0FBSyxJQUN0QixNQUFNLFVBQVUsVUFBVSxJQUFJLFFBQVEsRUFDdEMsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxJQUFJLEVBQ2IsWUFBWSxJQUFJLEVBQ2hCLFNBQVMsQ0FBQztBQUViLFdBQUssY0FBYyxLQUFLLElBQ3JCLFVBQVUsVUFBVSxVQUFVLElBQUksSUFBSSxHQUFHLFNBQVUsSUFBSSxFQUN2RCxTQUFTLEVBQUU7QUFDZCxXQUFLLGdCQUFnQixLQUFLLElBQ3ZCLFVBQVUsV0FBVyxJQUFJLFVBQVUsSUFBSSxJQUFJLEdBQUcsU0FBVSxDQUFDLEVBQ3pELFVBQVUsR0FBRyxHQUFHLEVBQ2hCLFNBQVMsSUFBSTtBQUdoQixXQUFLLFNBQVMsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLEVBQUU7QUFDN0MsV0FBSyxXQUFXLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBQy9DLFdBQUssVUFBVSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsRUFBRTtBQUc5QyxXQUFLLFlBQVksQ0FBQztBQUNsQixlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixhQUFLLFVBQVUsS0FBSztBQUFBLFVBQ2xCLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxVQUNuQixHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDbkIsS0FBSyxLQUFLLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDMUIsS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJO0FBQUEsUUFDN0IsQ0FBQztBQUFBLE1BQ0g7QUFHQSxXQUFLLE1BQU0sR0FBRyxlQUFlLENBQUMsWUFBa0M7QUFDOUQsYUFBSyxPQUFPLGtCQUFrQjtBQUM5QixZQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxLQUFLLFlBQWE7QUFDbEUsYUFBSyxnQkFBZ0I7QUFDckIsYUFBSyxrQkFBa0IsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ3ZELENBQUM7QUFDRCxXQUFLLE1BQU0sR0FBRyxlQUFlLENBQUMsWUFBa0M7QUFDOUQsWUFBSSxDQUFDLEtBQUssaUJBQWlCLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxLQUFLLFlBQWE7QUFDekYsYUFBSyxrQkFBa0IsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ3ZELENBQUM7QUFDRCxXQUFLLE1BQU0sR0FBRyxhQUFhLE1BQU07QUFDL0IsYUFBSyxnQkFBZ0I7QUFBQSxNQUN2QixDQUFDO0FBR0QsVUFBSSxLQUFLLE1BQU0sVUFBVTtBQUN2QixhQUFLLFVBQVUsS0FBSyxNQUFNLFNBQVMsaUJBQWlCO0FBQ3BELGFBQUssV0FBVyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUFBLE1BQ2pGO0FBR0EsV0FBSyxNQUFNLEdBQUcsVUFBVSxLQUFLLGNBQWMsSUFBSTtBQUMvQyxXQUFLLE9BQU8sS0FBSyxZQUFZLE1BQU07QUFDakMsYUFBSyxNQUFNLElBQUksVUFBVSxLQUFLLGNBQWMsSUFBSTtBQUFBLE1BQ2xELENBQUM7QUFDRCxXQUFLLGFBQWEsS0FBSyxNQUFNLFFBQVE7QUFHckMsV0FBSyxvQkFBb0IsT0FBTztBQUNoQyxXQUFLLHdCQUF3QjtBQUM3QixXQUFLLGFBQWE7QUFBQSxJQUNwQjtBQUFBLElBRVEsYUFBYSxVQUFxQztBQUN4RCxVQUFJLENBQUMsS0FBSyxXQUFXLENBQUMsS0FBSyxRQUFRLEtBQU07QUFDekMsWUFBTSxJQUFJLEtBQUssSUFBSSxLQUFLLFNBQVMsS0FBSztBQUN0QyxZQUFNLElBQUksS0FBSyxJQUFJLEtBQUssU0FBUyxNQUFNO0FBQ3ZDLFlBQU0sTUFBTSxLQUFLLFFBQVE7QUFHekIsWUFBTSxhQUFhLElBQUksSUFBSTtBQUMzQixZQUFNLFVBQVUsYUFBYSxJQUFJLE9BQU8sSUFBSTtBQUM1QyxZQUFNLFlBQVksYUFBYSxPQUFPO0FBQ3RDLFlBQU0sUUFBUSxJQUFJO0FBQ2xCLFlBQU0sUUFBUSxXQUFXLGVBQWU7QUFDeEMsWUFBTSxPQUFPLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxPQUFPLEtBQUssQ0FBQztBQUVsRCxVQUFJLFFBQVEsSUFBSTtBQUNoQixZQUFNLFVBQVUsYUFBYSxNQUFNLGNBQWM7QUFDakQsWUFBTSxVQUFVLGFBQWEsZUFBZSxPQUFPLGVBQWU7QUFDbEUsVUFBSSxTQUFTLFNBQVMsT0FBTztBQUFBLElBQy9CO0FBQUEsSUFFUSw4QkFBb0M7QUFDMUMsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFDUixXQUFLLFdBQVcsUUFBUSxDQUFDLE1BQU0sRUFBRSxRQUFRLENBQUM7QUFDMUMsV0FBSyxhQUFhLENBQUM7QUFHbkIsUUFBRSxVQUFVLEdBQUcsU0FBVSxJQUFJO0FBQzdCLFlBQU0sWUFBWTtBQUFBLFFBQ2hCLEVBQUUsR0FBRyxnQkFBZ0IsT0FBTyxZQUFZO0FBQUEsUUFDeEMsRUFBRSxHQUFHLGlCQUFpQixJQUFJLE9BQU8sT0FBTztBQUFBLFFBQ3hDLEVBQUUsR0FBRyxpQkFBaUIsS0FBSyxPQUFPLE9BQU87QUFBQSxRQUN6QyxFQUFFLEdBQUcsaUJBQWlCLEtBQUssT0FBTyxPQUFPO0FBQUEsUUFDekMsRUFBRSxHQUFHLGFBQWEsT0FBTyxPQUFPO0FBQUEsTUFDbEM7QUFDQSxpQkFBVyxRQUFRLFdBQVc7QUFDNUIsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLElBQUksS0FBSyxDQUFDO0FBQ25CLFVBQUUsT0FBTyxjQUFjLElBQUksS0FBSyxDQUFDO0FBQ2pDLFVBQUUsV0FBVztBQUViLGNBQU0sTUFBTSxLQUFLLElBQ2QsS0FBSyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssT0FBTztBQUFBLFVBQ2hDLFlBQVk7QUFBQSxVQUNaLFVBQVU7QUFBQSxVQUNWLE9BQU87QUFBQSxVQUNQLFdBQVc7QUFBQSxRQUNiLENBQUMsRUFDQSxTQUFTLENBQUM7QUFDYixhQUFLLFdBQVcsS0FBSyxHQUFHO0FBQUEsTUFDMUI7QUFHQSxRQUFFLFVBQVUsVUFBVSxJQUFJO0FBQzFCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxNQUFNLGVBQWUsR0FBRztBQUNqQyxRQUFFLE9BQU8sTUFBTSxXQUFXLENBQUMsQ0FBQztBQUM1QixlQUFTLElBQUksR0FBRyxLQUFLLGFBQWEsS0FBSyxJQUFJO0FBQ3pDLFVBQUUsT0FBTyxHQUFHLFdBQVcsQ0FBQyxDQUFDO0FBQUEsTUFDM0I7QUFDQSxRQUFFLE9BQU8sY0FBYyxLQUFLLFdBQVcsV0FBVyxDQUFDO0FBQ25ELFFBQUUsT0FBTyxjQUFjLEtBQUssZUFBZSxHQUFHO0FBQzlDLFFBQUUsVUFBVTtBQUNaLFFBQUUsU0FBUztBQUdYLFFBQUUsVUFBVSxVQUFVLElBQUk7QUFDMUIsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLE1BQU0sZUFBZSxHQUFHO0FBQ2pDLFFBQUUsT0FBTyxNQUFNLFdBQVcsQ0FBQyxJQUFJLEVBQUU7QUFDakMsZUFBUyxJQUFJLEdBQUcsS0FBSyxhQUFhLEtBQUssSUFBSTtBQUN6QyxVQUFFLE9BQU8sR0FBRyxXQUFXLENBQUMsSUFBSSxFQUFFO0FBQUEsTUFDaEM7QUFDQSxRQUFFLE9BQU8sY0FBYyxLQUFLLFdBQVcsV0FBVyxJQUFJLEVBQUU7QUFDeEQsUUFBRSxPQUFPLGNBQWMsS0FBSyxlQUFlLEdBQUc7QUFDOUMsUUFBRSxVQUFVO0FBQ1osUUFBRSxTQUFTO0FBR1gsUUFBRSxVQUFVLEdBQUcsU0FBVSxJQUFJO0FBQzdCLFFBQUUsVUFBVTtBQUNaLGVBQVMsSUFBSSxHQUFHLEtBQUssYUFBYSxLQUFLLElBQUk7QUFDekMsY0FBTSxJQUFJLFdBQVcsQ0FBQztBQUN0QixZQUFJLE1BQU0sRUFBRyxHQUFFLE9BQU8sR0FBRyxJQUFJLENBQUM7QUFBQSxZQUN6QixHQUFFLE9BQU8sR0FBRyxJQUFJLENBQUM7QUFBQSxNQUN4QjtBQUNBLFFBQUUsV0FBVztBQUdiLFFBQUUsVUFBVSxHQUFHLFNBQVUsSUFBSTtBQUM3QixRQUFFLFVBQVU7QUFDWixlQUFTLElBQUksR0FBRyxLQUFLLGFBQWEsS0FBSyxJQUFJO0FBQ3pDLGNBQU0sSUFBSSxXQUFXLENBQUM7QUFDdEIsWUFBSSxNQUFNLEVBQUcsR0FBRSxPQUFPLEdBQUcsQ0FBQztBQUFBLFlBQ3JCLEdBQUUsT0FBTyxHQUFHLENBQUM7QUFBQSxNQUNwQjtBQUNBLFFBQUUsV0FBVztBQUdiLFFBQUUsVUFBVSxLQUFLLFNBQVUsSUFBSTtBQUMvQixlQUFTLElBQUksS0FBSyxLQUFLLEtBQUssS0FBSyxJQUFJO0FBQ25DLGNBQU0sSUFBSSxXQUFXLENBQUM7QUFDdEIsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLEdBQUcsSUFBSSxDQUFDO0FBQ2pCLFVBQUUsT0FBTyxJQUFJLElBQUksSUFBSSxFQUFFO0FBQ3ZCLFVBQUUsV0FBVztBQUFBLE1BQ2Y7QUFHQSxZQUFNLFVBQVUsbUJBQW1CLENBQUM7QUFDcEMsZUFBUyxLQUFLLElBQUksTUFBTSxLQUFLLE1BQU0sSUFBSTtBQUNyQyxjQUFNLEtBQUssVUFBVSxLQUFLO0FBQzFCLFlBQUksS0FBSyxjQUFjLEdBQUk7QUFDM0IsY0FBTSxLQUFLLFdBQVcsRUFBRTtBQUN4QixVQUFFLFVBQVUsR0FBRyxTQUFVLElBQUk7QUFDN0IsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLElBQUksRUFBRTtBQUNmLFVBQUUsT0FBTyxJQUFJLEtBQUssRUFBRTtBQUNwQixVQUFFLFdBQVc7QUFFYixjQUFNLE1BQU0sS0FBSyxJQUNkLEtBQUssSUFBSSxLQUFLLElBQUksR0FBRyxFQUFFLE9BQU87QUFBQSxVQUM3QixZQUFZO0FBQUEsVUFDWixVQUFVO0FBQUEsVUFDVixPQUFPO0FBQUEsVUFDUCxXQUFXO0FBQUEsUUFDYixDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxDQUFDO0FBQ2IsYUFBSyxXQUFXLEtBQUssR0FBRztBQUFBLE1BQzFCO0FBR0EsWUFBTSxZQUFxRDtBQUFBLFFBQ3pELFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLFdBQVc7QUFBQSxNQUNiO0FBQ0EsV0FBSyxXQUFXO0FBQUEsUUFDZCxLQUFLLElBQUksS0FBSyxTQUFTLFdBQVcsT0FBTyxJQUFJLElBQUksZ0JBQWdCLFNBQVMsRUFBRSxVQUFVLEtBQUssQ0FBQyxFQUFFLFNBQVMsQ0FBQztBQUFBLFFBQ3hHLEtBQUssSUFBSSxLQUFLLEtBQUssV0FBVyxHQUFHLElBQUksSUFBSSxzQkFBc0IsU0FBUyxFQUFFLFVBQVUsS0FBSyxDQUFDLEVBQUUsU0FBUyxDQUFDO0FBQUEsUUFDdEcsS0FBSyxJQUFJLEtBQUssV0FBVyxJQUFJLFdBQVcsUUFBUSxJQUFJLElBQUksbUJBQW1CLFNBQVMsRUFBRSxVQUFVLEtBQUssQ0FBQyxFQUFFLFNBQVMsQ0FBQztBQUFBLFFBQ2xILEtBQUssSUFDRixLQUFLLEtBQUssS0FBSyxzQ0FBc0M7QUFBQSxVQUNwRCxHQUFHO0FBQUEsVUFDSCxVQUFVO0FBQUEsVUFDVixPQUFPO0FBQUEsVUFDUCxPQUFPO0FBQUEsUUFDVCxDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxDQUFDO0FBQUEsTUFDZjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG9CQUFvQixjQUFnQztBQUUxRCxXQUFLLFFBQVEsUUFBUSxDQUFDLE1BQU07QUFDMUIsVUFBRSxPQUFPLFFBQVE7QUFDakIsVUFBRSxRQUFRLFFBQVE7QUFDbEIsVUFBRSxVQUFVLFFBQVE7QUFBQSxNQUN0QixDQUFDO0FBQ0QsV0FBSyxVQUFVLENBQUM7QUFDaEIsV0FBSyxTQUFTLENBQUM7QUFDZixXQUFLLGdCQUFnQixDQUFDO0FBQ3RCLFdBQUssbUJBQW1CLENBQUM7QUFDekIsV0FBSyxjQUFjO0FBRW5CLFdBQUssU0FBUztBQUNkLFdBQUssU0FBUztBQUNkLFdBQUssUUFBUTtBQUNiLFdBQUssWUFBWTtBQUNqQixXQUFLLGFBQWEsQ0FBQztBQUNuQixXQUFLLGFBQWE7QUFDbEIsV0FBSyxpQkFBaUI7QUFFdEIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssZUFBZTtBQUNwQixXQUFLLGVBQWU7QUFDcEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssZUFBZTtBQUNwQixXQUFLLGNBQWMsS0FBSztBQUN4QixXQUFLLGFBQWE7QUFFbEIsV0FBSyxVQUFVO0FBQ2YsV0FBSyxVQUFVO0FBQ2YsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssYUFBYTtBQUNsQixXQUFLLGVBQWU7QUFDcEIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssWUFBWSxXQUFXLEtBQUs7QUFFakMsV0FBSyxXQUFXLEtBQUs7QUFDckIsV0FBSyxjQUFjLFNBQVMsQ0FBQztBQUM3QixXQUFLLGdCQUFnQjtBQUVyQixXQUFLLFVBQVU7QUFDZixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGNBQWM7QUFDbkIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssWUFBWTtBQUNqQixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLE9BQU8sTUFBTTtBQUNsQixXQUFLLFdBQVcsTUFBTTtBQUN0QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxlQUFlLGlCQUFpQixZQUFZLElBQUk7QUFFckQsV0FBSyxPQUFPLGdCQUFnQixLQUFLO0FBQ2pDLFdBQUssVUFBVSxNQUFNO0FBQ3JCLFdBQUssU0FBUyxNQUFNO0FBQ3BCLFdBQUssV0FBVyxNQUFNO0FBRXRCLFVBQUksaUJBQWlCLFdBQVc7QUFDOUIsYUFBSyxVQUFVLENBQUM7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQSxJQUVBLFlBQWtCO0FBQ2hCLFdBQUssT0FBTyxrQkFBa0I7QUFDOUIsV0FBSyxPQUFPLFVBQVU7QUFDdEIsV0FBSyxvQkFBb0IsU0FBUztBQUNsQyxXQUFLLGFBQWE7QUFBQSxJQUNwQjtBQUFBLElBRUEsY0FBb0I7QUFDbEIsV0FBSyxVQUFVO0FBQUEsSUFDakI7QUFBQSxJQUVBLFVBQVUsR0FBa0I7QUFDMUIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQSxJQUVBLE9BQU8sVUFBa0IsY0FBNEI7QUFDbkQsV0FBSyxXQUFXLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssTUFBTSxRQUFRLENBQUMsQ0FBQztBQUMvRCxXQUFLLGVBQWUsS0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLGVBQWUsQ0FBQyxJQUFJLENBQUMsQ0FBQztBQUNoRixXQUFLLHdCQUF3QjtBQUM3QixXQUFLLGFBQWE7QUFBQSxJQUNwQjtBQUFBLElBRVEsa0JBQWtCLElBQVksSUFBa0I7QUFDdEQsWUFBTSxTQUFTLG1CQUFtQixDQUFDO0FBQ25DLFlBQU0sU0FBUyxXQUFXLE1BQU0sSUFBSTtBQUNwQyxZQUFNLEtBQUssS0FBSyxJQUFJLElBQUksS0FBSyxNQUFNO0FBQ25DLFlBQU0sS0FBSyxTQUFTO0FBRXBCLFlBQU0sV0FBWSxLQUFLLE1BQU0sS0FBSyxLQUFLLE1BQU0sRUFBRSxJQUFJLE1BQU8sS0FBSztBQUMvRCxZQUFNLGVBQWUsS0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLElBQUksUUFBUSxDQUFDO0FBQ3hELFlBQU0sV0FBVyxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksSUFBSSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQzNELFlBQU0sT0FBTyxLQUFLLFdBQVc7QUFDN0IsV0FBSyxPQUFPLGNBQWMsSUFBSTtBQUFBLElBQ2hDO0FBQUEsSUFFQSxjQUFjLE1BQTRCO0FBQ3hDLFdBQUssT0FBTyxrQkFBa0I7QUFDOUIsV0FBSyxPQUFPLFVBQVU7QUFDdEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUFBLElBQ3BCO0FBQUEsSUFFQSxhQUFzQjtBQUNwQixXQUFLLE9BQU8sa0JBQWtCO0FBQzlCLFVBQUksS0FBSyxXQUFXLGFBQWEsQ0FBQyxLQUFLLGdCQUFnQixLQUFLLGNBQWMsS0FBSyxlQUFlLEdBQUc7QUFDL0YsZUFBTztBQUFBLE1BQ1Q7QUFDQSxXQUFLLGFBQWE7QUFDbEIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssV0FBVyxXQUFXLElBQUk7QUFDL0IsV0FBSyxPQUFPLGVBQWU7QUFDM0IsVUFBSSxLQUFLLFlBQVksVUFBVSxDQUFDLEtBQUssZ0JBQWdCO0FBQ25ELGFBQUssaUJBQWlCO0FBQ3RCLGFBQUssV0FBVyxhQUFhO0FBQUEsTUFDL0I7QUFDQSxXQUFLLFdBQVcsUUFBUSx5REFBb0Q7QUFDNUUsV0FBSyxhQUFhO0FBQ2xCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxrQkFBd0I7QUFDdEIsV0FBSyxPQUFPLFVBQVU7QUFDdEIsVUFBSSxLQUFLLGVBQWUsRUFBRztBQUMzQixVQUFJLEtBQUssZ0JBQWdCLEdBQUc7QUFDMUIsYUFBSyxlQUFlO0FBQUEsTUFDdEIsT0FBTztBQUNMLGFBQUssZ0JBQWdCO0FBQUEsTUFDdkI7QUFDQSxXQUFLLGFBQWE7QUFBQSxJQUNwQjtBQUFBLElBRUEsZUFBcUI7QUFDbkIsV0FBSyxPQUFPLFVBQVU7QUFDdEIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssYUFBYTtBQUFBLElBQ3BCO0FBQUEsSUFFQSxlQUFxQjtBQUNuQixXQUFLLE9BQU8sVUFBVTtBQUN0QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQSxJQUVRLGFBQWEsSUFBNEI7QUFDL0MsVUFBSSxLQUFLLFdBQVcsSUFBSSxFQUFFLEVBQUc7QUFDN0IsV0FBSyxXQUFXLElBQUksRUFBRTtBQUN0QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQSxJQUVRLFdBQVcsSUFBbUI7QUFDcEMsVUFBSSxLQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUc7QUFDekIsV0FBSyxPQUFPLElBQUksRUFBRTtBQUNsQixXQUFLLFNBQVM7QUFDZCxXQUFLLE9BQU8sVUFBVTtBQUN0QixXQUFLLFdBQVcsUUFBUSxnQ0FBZ0M7QUFDeEQsVUFBSSxPQUFPLGtCQUFrQjtBQUMzQixhQUFLLGFBQWEsYUFBYTtBQUFBLE1BQ2pDO0FBQ0EsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQSxJQUVBLGFBQXNCO0FBQ3BCLFdBQUssT0FBTyxrQkFBa0I7QUFDOUIsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsS0FBSyxZQUFhLFFBQU87QUFDekUsVUFBSSxLQUFLLGVBQWUsRUFBRyxRQUFPO0FBRWxDLFlBQU0sZUFBZSxLQUFLLElBQUksR0FBRyxLQUFLLFlBQVk7QUFDbEQsVUFBSSxnQkFBZ0IsR0FBRztBQUNyQixhQUFLLGFBQWE7QUFDbEIsYUFBSyxXQUFXLFFBQVEsNENBQTRDO0FBQ3BFLGFBQUssYUFBYSxjQUFjO0FBQ2hDLGVBQU87QUFBQSxNQUNUO0FBR0EsVUFBSSxLQUFLLGlCQUFpQixHQUFHO0FBQzNCLGFBQUssZUFBZTtBQUFBLE1BQ3RCO0FBRUEsV0FBSyxnQkFBZ0I7QUFDckIsVUFBSSxLQUFLLGlCQUFpQixHQUFHO0FBQzNCLGFBQUssYUFBYTtBQUFBLE1BQ3BCO0FBQ0EsV0FBSyxlQUFlO0FBQ3BCLFdBQUssT0FBTyxjQUFjO0FBRTFCLFlBQU0sWUFBWSxlQUFlLEtBQUssY0FBYyxLQUFLLGdCQUFnQjtBQUN6RSxZQUFNLFVBQVcsS0FBSyxXQUFXLEtBQUssS0FBTTtBQUU1QyxlQUFTLElBQUksR0FBRyxJQUFJLGNBQWMsS0FBSztBQUNyQyxjQUFNLEtBQUssbUJBQW1CLElBQUksbUJBQW1CLE1BQU07QUFDM0QsY0FBTSxLQUFLLFdBQVcsRUFBRSxJQUFJO0FBRTVCLGNBQU0sZUFBZSxJQUFJLEtBQUssU0FBUyxLQUFLLE9BQU8sSUFBSSxPQUFPO0FBQzlELGNBQU0sY0FBYyxLQUFLLEtBQUssT0FBTyxJQUFJLE9BQU87QUFDaEQsY0FBTSxLQUFLLEtBQUssSUFBSSxVQUFVLFdBQVcsSUFBSSxZQUFZO0FBQ3pELGNBQU0sS0FBSyxDQUFDLEtBQUssSUFBSSxVQUFVLFdBQVcsSUFBSSxZQUFZO0FBQzFELGNBQU0sTUFBTSxLQUFLLE1BQU0sTUFBTSxLQUFLLGVBQWUsTUFBTSxRQUFRLEtBQUssbUJBQW1CLElBQUk7QUFFM0YsYUFBSyxPQUFPLEtBQUs7QUFBQSxVQUNmLEdBQUcsS0FBSztBQUFBLFVBQ1IsR0FBRztBQUFBLFVBQ0g7QUFBQSxVQUNBO0FBQUEsVUFDQSxRQUFRO0FBQUEsVUFDUixPQUFPO0FBQUEsVUFDUCxZQUFZO0FBQUEsVUFDWixPQUFPLEtBQUssTUFBTSxJQUFJLEVBQUU7QUFBQSxVQUN4QixPQUFPLENBQUMsRUFBRSxHQUFHLEtBQUssSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUFBLFFBQy9CLENBQUM7QUFDRCxhQUFLLGFBQWEsSUFBSSxLQUFLLGFBQWEsTUFBTSxJQUFJO0FBQ2xELGFBQUssZ0JBQWdCO0FBQ3JCLGFBQUssaUJBQWlCLEtBQUssS0FBSyxPQUFPO0FBQUEsTUFDekM7QUFFQSxVQUFJLEtBQUssZ0JBQWdCLE1BQU0sS0FBSyxjQUFjLEdBQUc7QUFDbkQsYUFBSyxhQUFhLGNBQWM7QUFBQSxNQUNsQztBQUVBLFdBQUssb0JBQW9CO0FBQ3pCLFdBQUssYUFBYTtBQUNsQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRVEsVUFBVSxPQUFxQjtBQUNyQyxXQUFLLFlBQVk7QUFDakIsWUFBTSxNQUFNLE1BQU0sS0FBSztBQUN2QixXQUFLLFVBQVUsSUFBSTtBQUNuQixXQUFLLFVBQVUsSUFBSSxPQUFPLFNBQVM7QUFDbkMsV0FBSyxPQUFPLGdCQUFnQixJQUFJLElBQUk7QUFHcEMsWUFBTSxRQUFxQixDQUFDO0FBQzVCLFlBQU0sU0FBUyxLQUFLLElBQUksSUFBSSxhQUFhLElBQUksT0FBTztBQUNwRCxlQUFTLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSztBQUMvQixZQUFJLElBQUksSUFBSSxZQUFhLE9BQU0sS0FBSyxhQUFhO0FBQ2pELFlBQUksSUFBSSxJQUFJLFFBQVMsT0FBTSxLQUFLLFNBQVM7QUFBQSxNQUMzQztBQUNBLFdBQUssYUFBYTtBQUNsQixXQUFLLGFBQWE7QUFFbEIsV0FBSyxXQUFXLFFBQVEsSUFBSSxLQUFLO0FBR2pDLFVBQUksSUFBSSxTQUFTLEdBQUc7QUFDbEIsYUFBSyxhQUFhLFlBQVk7QUFBQSxNQUNoQyxXQUFXLElBQUksU0FBUyxHQUFHO0FBQ3pCLGFBQUssZUFBZTtBQUNwQixhQUFLLGFBQWEsV0FBVztBQUFBLE1BQy9CO0FBRUEsV0FBSyx3QkFBd0I7QUFDN0IsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQSxJQUVRLFdBQVcsTUFBdUI7QUFDeEMsWUFBTSxTQUFTLGNBQWM7QUFDN0IsWUFBTSxTQUFTLFdBQVcsTUFBTTtBQUNoQyxZQUFNLFFBQVEsU0FBUztBQUN2QixZQUFNLFFBQVEsUUFBUSxLQUFLO0FBQzNCLFlBQU0sUUFBUSxRQUFRLEtBQUs7QUFFM0IsWUFBTSxTQUFTLEtBQUssSUFDakIsTUFBTSxRQUFRLFNBQVMsR0FBRyxRQUFRLFlBQVksYUFBYSxFQUMzRCxVQUFVLEtBQUssQ0FBQyxFQUNoQixTQUFTLFFBQVEsT0FBTyxJQUFJLEVBQzVCLFNBQVMsQ0FBQztBQUViLFlBQU0sVUFBVSxLQUFLLElBQ2xCLFVBQVUsUUFBUSxVQUFVLFFBQVEsS0FBSyxLQUFLLElBQUksR0FBRyxTQUFVLElBQUksRUFDbkUsU0FBUyxFQUFFO0FBQ2QsWUFBTSxZQUFZLEtBQUssSUFDcEIsVUFBVSxTQUFTLElBQUksVUFBVSxRQUFRLEtBQUssS0FBSyxJQUFJLEdBQUcsVUFBVSxDQUFDLEVBQ3JFLFVBQVUsR0FBRyxHQUFHLEVBQ2hCLFNBQVMsSUFBSTtBQUVoQixXQUFLLFFBQVEsS0FBSztBQUFBLFFBQ2hCLElBQUksS0FBSztBQUFBLFFBQ1Q7QUFBQSxRQUNBLEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILElBQUk7QUFBQSxRQUNKO0FBQUEsUUFDQTtBQUFBLFFBQ0EsV0FBVyxRQUFRLEtBQUs7QUFBQSxRQUN4QixZQUFZLFFBQVEsTUFBTTtBQUFBLFFBQzFCLFVBQVU7QUFBQSxRQUNWLGFBQWE7QUFBQSxRQUNiLFVBQVU7QUFBQSxRQUNWLFVBQVUsS0FBSyxPQUFPLElBQUksS0FBSyxLQUFLO0FBQUEsUUFDcEM7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGtCQUFrQixHQUFXLEdBQVcsTUFBYyxRQUFRLFdBQWlCO0FBQ3JGLFlBQU0sSUFBSSxLQUFLLElBQ1osS0FBSyxHQUFHLEdBQUcsTUFBTTtBQUFBLFFBQ2hCLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYO0FBQUEsUUFDQSxRQUFRO0FBQUEsUUFDUixpQkFBaUI7QUFBQSxNQUNuQixDQUFDLEVBQ0EsVUFBVSxHQUFHLEVBQ2IsU0FBUyxFQUFFO0FBRWQsV0FBSyxPQUFPLElBQUk7QUFBQSxRQUNkLFNBQVM7QUFBQSxRQUNULEdBQUcsSUFBSTtBQUFBLFFBQ1AsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsTUFBTTtBQUFBLFFBQ04sWUFBWSxNQUFNLEVBQUUsUUFBUTtBQUFBLE1BQzlCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxrQkFBd0I7QUFDOUIsWUFBTSxNQUFNLEtBQUssSUFBSSxHQUFHLEtBQUssV0FBVyxLQUFLLFdBQVc7QUFDeEQsV0FBSyxjQUFjLFFBQVEsS0FBSztBQUNoQyxXQUFLLGNBQWMsWUFBWSxNQUFNLE1BQU0sVUFBVyxNQUFNLE9BQU8sV0FBVztBQUFBLElBQ2hGO0FBQUEsSUFFUSxzQkFBNEI7QUFFbEMsWUFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixhQUFPLEtBQUssaUJBQWlCLFNBQVMsS0FBSyxLQUFLLGlCQUFpQixDQUFDLElBQUksUUFBUTtBQUM1RSxhQUFLLGlCQUFpQixNQUFNO0FBQUEsTUFDOUI7QUFDQSxZQUFNLFlBQVksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLElBQUksS0FBSyxXQUFXLENBQUMsQ0FBQztBQUM3RCxXQUFLLGdCQUFnQixLQUFLLE1BQU8sS0FBSyxpQkFBaUIsU0FBUyxZQUFhLEVBQUU7QUFDL0UsVUFBSSxLQUFLLGdCQUFnQixLQUFLLGFBQWE7QUFDekMsYUFBSyxjQUFjLEtBQUs7QUFBQSxNQUMxQjtBQUNBLFVBQUksS0FBSyxpQkFBaUIsTUFBTSxLQUFLLGdCQUFnQixJQUFJO0FBQ3ZELGFBQUssV0FBVyxnQkFBZ0I7QUFBQSxNQUNsQztBQUFBLElBQ0Y7QUFBQSxJQUVBLE9BQU8sT0FBZSxTQUF1QjtBQUMzQyxZQUFNLEtBQUssS0FBSyxJQUFJLE1BQU0sVUFBVSxHQUFJO0FBQ3hDLFdBQUssdUJBQXVCLEVBQUU7QUFDOUIsV0FBSyxlQUFlLEVBQUU7QUFBQSxJQUN4QjtBQUFBLElBRVEsdUJBQXVCLElBQWtCO0FBQy9DLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLEtBQUssWUFBYTtBQUdsRSxVQUFJLGFBQWE7QUFDakIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksS0FBSyxTQUFTLElBQUksT0FBUSxlQUFjLEtBQUs7QUFDakQsVUFBSSxLQUFLLFNBQVMsTUFBTSxPQUFRLGVBQWMsS0FBSztBQUNuRCxVQUFJLEtBQUssU0FBUyxPQUFPLE9BQVEsY0FBYSxLQUFLO0FBQ25ELFVBQUksS0FBSyxTQUFTLE1BQU0sT0FBUSxjQUFhLEtBQUs7QUFHbEQsWUFBTSxPQUFPLFVBQVUsY0FBYyxVQUFVLFlBQVksSUFBSSxDQUFDO0FBQ2hFLFlBQU0sTUFBTSxPQUFPLENBQUM7QUFDcEIsVUFBSSxLQUFLO0FBQ1AsY0FBTSxNQUFNLEtBQUssSUFBSSxJQUFJLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxPQUFPLElBQUksS0FBSyxDQUFDLElBQUk7QUFDOUQsY0FBTSxNQUFNLEtBQUssSUFBSSxJQUFJLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxPQUFPLElBQUksS0FBSyxDQUFDLElBQUk7QUFDOUQsc0JBQWMsTUFBTSxLQUFLO0FBQ3pCLHFCQUFhLE1BQU0sS0FBSztBQUV4QixjQUFNLFVBQVUsUUFBUSxJQUFJLFFBQVEsQ0FBQyxHQUFHLFdBQVcsSUFBSSxRQUFRLENBQUMsR0FBRyxPQUFPO0FBQzFFLFlBQUksV0FBVyxDQUFDLEtBQUssZ0JBQWlCLE1BQUssV0FBVztBQUN0RCxhQUFLLGtCQUFrQjtBQUV2QixjQUFNLFlBQVksUUFBUSxJQUFJLFFBQVEsQ0FBQyxHQUFHLE9BQU87QUFDakQsWUFBSSxhQUFhLENBQUMsS0FBSyxtQkFBbUI7QUFDeEMsZ0JBQU0sUUFBMEIsQ0FBQyxRQUFRLFVBQVUsT0FBTztBQUMxRCxnQkFBTSxPQUFPLE9BQU8sTUFBTSxRQUFRLEtBQUssVUFBVSxJQUFJLEtBQUssTUFBTSxNQUFNO0FBQ3RFLGVBQUssY0FBYyxJQUFJO0FBQUEsUUFDekI7QUFDQSxhQUFLLG9CQUFvQjtBQUV6QixjQUFNLFVBQVUsUUFBUSxJQUFJLFFBQVEsQ0FBQyxHQUFHLE9BQU87QUFDL0MsWUFBSSxXQUFXLENBQUMsS0FBSyxnQkFBaUIsTUFBSyxXQUFXO0FBQ3RELGFBQUssa0JBQWtCO0FBQUEsTUFDekI7QUFFQSxVQUFJLEtBQUssSUFBSSxVQUFVLElBQUksUUFBUSxLQUFLLElBQUksU0FBUyxJQUFJLE1BQU07QUFDN0QsYUFBSyxXQUFXLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssV0FBVyxVQUFVLENBQUM7QUFDckUsYUFBSyxlQUFlLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxLQUFLLEtBQUssZUFBZSxTQUFTLENBQUM7QUFDN0UsYUFBSyx3QkFBd0I7QUFBQSxNQUMvQjtBQUVBLFVBQUksS0FBSyxjQUFjLEVBQUcsTUFBSyxlQUFlO0FBQzlDLFVBQUksS0FBSyxZQUFZLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSyxRQUFRLEtBQUssS0FBSyxlQUFlLEdBQUc7QUFDM0YsYUFBSyxXQUFXO0FBQ2hCLGFBQUssY0FBYztBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUFBO0FBQUE7QUFBQTtBQUFBLElBS0EsZUFBZSxJQUFrQjtBQUUvQixlQUFTLElBQUksR0FBRyxJQUFJLEtBQUssY0FBYyxRQUFRLEtBQUs7QUFDbEQsWUFBSSxLQUFLLGFBQWEsQ0FBQyxJQUFJLEdBQUc7QUFDNUIsZUFBSyxhQUFhLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLGFBQWEsQ0FBQyxJQUFJLEtBQUssR0FBRztBQUNsRSxlQUFLLGNBQWMsQ0FBQyxFQUFFLFlBQVksQ0FBQyxLQUFLLGFBQWEsQ0FBQyxJQUFJLElBQUk7QUFBQSxRQUNoRTtBQUFBLE1BQ0Y7QUFFQSxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxLQUFLLGFBQWE7QUFDaEUsYUFBSyx3QkFBd0I7QUFDN0I7QUFBQSxNQUNGO0FBRUEsV0FBSyxXQUFXO0FBQ2hCLFVBQUksS0FBSyxlQUFlLEVBQUcsTUFBSyxlQUFlLEtBQUssSUFBSSxHQUFHLEtBQUssZUFBZSxFQUFFO0FBR2pGLFVBQUksS0FBSyxZQUFZO0FBQ25CLGFBQUssZ0JBQWdCO0FBQ3JCLFlBQUksS0FBSyxnQkFBZ0IsR0FBRztBQUMxQixlQUFLLGFBQWE7QUFDbEIsZUFBSyxlQUFlO0FBQ3BCLGVBQUssZUFBZTtBQUNwQixlQUFLLFdBQVcsV0FBVyxLQUFLO0FBQUEsUUFDbEM7QUFBQSxNQUNGLFdBQVcsS0FBSyxlQUFlLEdBQUc7QUFDaEMsYUFBSyxlQUFlLEtBQUssSUFBSSxHQUFHLEtBQUssZUFBZSxFQUFFO0FBQUEsTUFDeEQ7QUFFQSxVQUFJLEtBQUssWUFBWSxRQUFRO0FBQzNCLFlBQUksS0FBSyxZQUFZO0FBRW5CLGVBQUssbUJBQW1CLEtBQUssSUFBSSxLQUFLLEtBQUssbUJBQW1CLEtBQUssRUFBRTtBQUFBLFFBQ3ZFLE9BQU87QUFFTCxlQUFLLG1CQUFtQixLQUFLLElBQUksSUFBSSxLQUFLLG1CQUFtQixNQUFNLEVBQUU7QUFDckUsY0FBSSxLQUFLLG1CQUFtQixNQUFNLEtBQUssZ0JBQWdCLENBQUMsS0FBSyxXQUFXLElBQUksY0FBYyxHQUFHO0FBQzNGLGlCQUFLLGFBQWEsY0FBYztBQUFBLFVBQ2xDO0FBQUEsUUFDRjtBQUFBLE1BQ0YsT0FBTztBQUVMLGFBQUssbUJBQW1CLEtBQUssSUFBSSxLQUFLLEtBQUssbUJBQW1CLElBQUksRUFBRTtBQUFBLE1BQ3RFO0FBR0EsWUFBTSxTQUFTLGNBQWMsS0FBSyxVQUFVO0FBQzVDLFdBQUssb0JBQW9CO0FBQ3pCLFVBQ0UsS0FBSyxvQkFBb0IsS0FDekIsS0FBSyxjQUFjLEtBQ25CLEtBQUssZUFBZSxLQUFLLGlCQUN6QjtBQUNBLGFBQUssbUJBQW1CLE9BQU87QUFDL0IsY0FBTSxTQUFTLEtBQUssSUFBSSxPQUFPLGVBQWUsS0FBSyxXQUFXO0FBQzlELGFBQUssZUFBZTtBQUNwQixhQUFLLGNBQWMsS0FBSyxFQUFFLEdBQUcsR0FBRyxRQUFRLE9BQU8sQ0FBQztBQUFBLE1BQ2xEO0FBRUEsZUFBUyxJQUFJLEtBQUssY0FBYyxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDdkQsY0FBTSxJQUFJLEtBQUssY0FBYyxDQUFDO0FBQzlCLFVBQUUsS0FBSyxNQUFNLEtBQUssZUFBZSxVQUFVLE9BQU8sS0FBSyxlQUFlLFdBQVcsT0FBTztBQUN4RixZQUFJLEVBQUUsS0FBSyxHQUFHO0FBQ1osZ0JBQU0sUUFBUSxLQUFLLElBQUksRUFBRSxRQUFRLEtBQUssa0JBQWtCLEtBQUssWUFBWTtBQUN6RSxlQUFLLGdCQUFnQjtBQUVyQixlQUFLLGVBQWUsRUFBRSxTQUFTO0FBQy9CLGVBQUssT0FBTyxrQkFBa0I7QUFDOUIsZUFBSyxrQkFBa0IsbUJBQW1CLENBQUMsR0FBRyxjQUFjLElBQUksSUFBSSxLQUFLLFdBQVcsU0FBUztBQUM3RixlQUFLLGNBQWMsT0FBTyxHQUFHLENBQUM7QUFBQSxRQUNoQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLGdCQUFnQjtBQUdyQixZQUFNLFVBQVUsTUFBTSxLQUFLLFNBQVM7QUFDcEMsVUFBSSxLQUFLLFdBQVcsU0FBUyxHQUFHO0FBQzlCLGFBQUssY0FBYztBQUNuQixZQUFJLEtBQUssY0FBYyxHQUFHO0FBQ3hCLGdCQUFNLFdBQVcsS0FBSyxXQUFXLE1BQU07QUFDdkMsZUFBSyxXQUFXLFFBQVE7QUFDeEIsZUFBSyxhQUFhLFFBQVE7QUFBQSxRQUM1QjtBQUFBLE1BQ0YsV0FBVyxLQUFLLFFBQVEsV0FBVyxHQUFHO0FBQ3BDLGFBQUssa0JBQWtCO0FBQ3ZCLFlBQUksS0FBSyxrQkFBa0IsS0FBSztBQUM5QixlQUFLLGlCQUFpQjtBQUN0QixjQUFJLEtBQUssWUFBWSxJQUFJLE1BQU0sUUFBUTtBQUVyQyxpQkFBSyxlQUFlO0FBQ3BCLGlCQUFLLFVBQVUsS0FBSyxZQUFZLENBQUM7QUFBQSxVQUNuQyxPQUFPO0FBRUwsaUJBQUssV0FBVyxjQUFjO0FBQzlCLGdCQUFJLENBQUMsS0FBSyxZQUFZO0FBQ3BCLG1CQUFLLFdBQVcsc0JBQXNCO0FBQUEsWUFDeEM7QUFDQSxpQkFBSyxVQUFVLElBQUk7QUFDbkI7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxZQUFNLFNBQVMsYUFBYSxLQUFLLE9BQU87QUFDeEMsZUFBUyxJQUFJLEtBQUssT0FBTyxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDaEQsY0FBTSxJQUFJLEtBQUssT0FBTyxDQUFDO0FBQ3ZCLFlBQUksRUFBRSxPQUFPO0FBQ1gsWUFBRSxjQUFjO0FBQ2hCLGNBQUksRUFBRSxjQUFjLEVBQUcsTUFBSyxPQUFPLE9BQU8sR0FBRyxDQUFDO0FBQzlDO0FBQUEsUUFDRjtBQUVBLFVBQUUsTUFBTSxTQUFTO0FBQ2pCLFVBQUUsTUFBTSxVQUFVO0FBQ2xCLFVBQUUsS0FBSyxFQUFFLEtBQUs7QUFDZCxVQUFFLEtBQUssRUFBRSxLQUFLO0FBQ2QsVUFBRSxRQUFRLEtBQUssTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFO0FBQy9CLFVBQUUsTUFBTSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsR0FBRyxFQUFFLEVBQUUsQ0FBQztBQUMvQixZQUFJLEVBQUUsTUFBTSxTQUFTLEVBQUcsR0FBRSxNQUFNLE1BQU07QUFHdEMsWUFBSSxXQUFXO0FBQ2YsaUJBQVMsSUFBSSxLQUFLLFFBQVEsU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQ2pELGdCQUFNLElBQUksS0FBSyxRQUFRLENBQUM7QUFDeEIsZ0JBQU0sVUFBVSxFQUFFLEtBQUssRUFBRSxTQUFTLFlBQVksS0FBSztBQUNuRCxnQkFBTSxLQUFLLEVBQUUsSUFBSSxFQUFFO0FBQ25CLGdCQUFNLEtBQUssRUFBRSxJQUFJO0FBQ2pCLGNBQUksS0FBSyxLQUFLLEtBQUssTUFBTSxFQUFFLFlBQVksRUFBRSxXQUFXO0FBQ2xELGNBQUUsTUFBTSxFQUFFO0FBQ1YsY0FBRSxXQUFXO0FBQ2IsY0FBRSxPQUFPLFFBQVEsUUFBUSxFQUFFLFlBQVksY0FBQUEsUUFBTyxVQUFVLElBQUk7QUFDNUQsaUJBQUssYUFBYTtBQUNsQixpQkFBSyxPQUFPLGFBQWE7QUFDekIsaUJBQUssa0JBQWtCLEVBQUUsR0FBRyxVQUFVLElBQUksSUFBSSxFQUFFLE1BQU0sSUFBSSxTQUFTO0FBRW5FLGdCQUFJLEVBQUUsTUFBTSxHQUFHO0FBQ2IsbUJBQUssU0FBUyxFQUFFO0FBQ2hCLG1CQUFLLG1CQUFtQjtBQUN4QixtQkFBSyxrQkFBa0IsRUFBRSxHQUFHLFVBQVUsSUFBSSxJQUFJLEVBQUUsVUFBVSxJQUFJLFNBQVM7QUFDdkUsZ0JBQUUsT0FBTyxRQUFRO0FBQ2pCLGdCQUFFLFFBQVEsUUFBUTtBQUNsQixnQkFBRSxVQUFVLFFBQVE7QUFDcEIsbUJBQUssUUFBUSxPQUFPLEdBQUcsQ0FBQztBQUFBLFlBQzFCO0FBQ0EsaUJBQUssT0FBTyxPQUFPLEdBQUcsQ0FBQztBQUN2Qix1QkFBVztBQUNYO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFDQSxZQUFJLFNBQVU7QUFHZCxjQUFNLEtBQUssV0FBVyxFQUFFLENBQUM7QUFDekIsWUFBSSxFQUFFLEtBQUssSUFBSTtBQUNiLFlBQUUsSUFBSTtBQUNOLFlBQUUsUUFBUTtBQUNWLFlBQUUsYUFBYTtBQUFBLFFBQ2pCLFdBQVcsRUFBRSxJQUFJLGNBQWMsTUFBTSxFQUFFLElBQUksS0FBSztBQUM5QyxlQUFLLE9BQU8sT0FBTyxHQUFHLENBQUM7QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFHQSxlQUFTLElBQUksS0FBSyxRQUFRLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUNqRCxjQUFNLElBQUksS0FBSyxRQUFRLENBQUM7QUFDeEIsWUFBSSxFQUFFLFdBQVcsR0FBRztBQUNsQixZQUFFLFlBQVk7QUFDZCxjQUFJLEVBQUUsWUFBWSxHQUFHO0FBQ25CLGNBQUUsT0FBTyxVQUFVLEVBQUUsWUFBWSxjQUFBQSxRQUFPLFVBQVUsUUFBUTtBQUFBLFVBQzVEO0FBQUEsUUFDRjtBQUdBLGNBQU0sWUFBWSxFQUFFLElBQUksaUJBQWlCLE9BQU87QUFDaEQsY0FBTSxRQUFRLFdBQVc7QUFFekIsWUFBSSxFQUFFLElBQUksT0FBTztBQUNmLFlBQUUsS0FBSyxFQUFFLFFBQVEsWUFBWTtBQUM3QixZQUFFLElBQUksV0FBVyxFQUFFLENBQUM7QUFDcEIsWUFBRSxZQUFZLE1BQU0sRUFBRSxTQUFTLFlBQVksS0FBSztBQUNoRCxZQUFFLE9BQU8sWUFBWSxFQUFFLEdBQUcsRUFBRSxJQUFJLElBQUksS0FBSyxJQUFJLEVBQUUsUUFBUSxJQUFJLEdBQUc7QUFDOUQsWUFBRSxPQUFPLFlBQVksb0JBQW9CLEVBQUUsQ0FBQyxJQUFJLElBQUk7QUFBQSxRQUN0RCxPQUFPO0FBRUwsY0FBSSxDQUFDLEVBQUUsVUFBVTtBQUNmLGNBQUUsV0FBVztBQUViLGdCQUFJLEVBQUUsU0FBUyxXQUFXO0FBQ3hCLGdCQUFFLE1BQU07QUFDUixtQkFBSyxPQUFPLGFBQWE7QUFDekIsbUJBQUssa0JBQWtCLFdBQVcsSUFBSSxXQUFXLFFBQVEsSUFBSSxJQUFJLG9CQUFvQixTQUFTO0FBQzlGLGtCQUFJLEVBQUUsTUFBTSxHQUFHO0FBQ2IscUJBQUssU0FBUyxFQUFFO0FBQ2hCLHFCQUFLLG1CQUFtQjtBQUN4QixrQkFBRSxPQUFPLFFBQVE7QUFDakIsa0JBQUUsUUFBUSxRQUFRO0FBQ2xCLGtCQUFFLFVBQVUsUUFBUTtBQUNwQixxQkFBSyxRQUFRLE9BQU8sR0FBRyxDQUFDO0FBQ3hCO0FBQUEsY0FDRjtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQ0EsWUFBRSxlQUFlO0FBQ2pCLGNBQUksRUFBRSxlQUFlLE1BQU07QUFDekIsY0FBRSxjQUFjO0FBQ2hCLGtCQUFNLFdBQVcsRUFBRSxTQUFTLFlBQVksSUFBSTtBQUM1QyxpQkFBSyxXQUFXLEtBQUssSUFBSSxHQUFHLEtBQUssV0FBVyxRQUFRO0FBQ3BELGlCQUFLLE9BQU8sYUFBYTtBQUN6QixpQkFBSyxnQkFBZ0I7QUFDckIsZ0JBQUksS0FBSyxZQUFZLEdBQUc7QUFDdEIsbUJBQUssVUFBVSxLQUFLO0FBQ3BCO0FBQUEsWUFDRjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBR0EsY0FBTSxPQUFPLEVBQUUsS0FBSyxFQUFFLFNBQVMsWUFBWSxLQUFLO0FBQ2hELFVBQUUsUUFBUSxZQUFZLEVBQUUsR0FBRyxJQUFJO0FBQy9CLFVBQUUsVUFBVSxZQUFZLEVBQUUsSUFBSSxJQUFJLElBQUk7QUFDdEMsVUFBRSxVQUFVLFFBQVEsS0FBSyxJQUFJLEdBQUksRUFBRSxLQUFLLEVBQUUsUUFBUyxFQUFFO0FBQUEsTUFDdkQ7QUFHQSxXQUFLLFdBQVc7QUFDaEIsV0FBSyxTQUFTLEVBQUU7QUFDaEIsV0FBSyx3QkFBd0I7QUFDN0IsV0FBSyxvQkFBb0I7QUFHekIsV0FBSyxlQUFlO0FBQ3BCLFVBQUksS0FBSyxlQUFlLEtBQUs7QUFDM0IsYUFBSyxjQUFjO0FBQ25CLGFBQUssYUFBYTtBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLElBRVEsa0JBQXdCO0FBQzlCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBRSxNQUFNO0FBR1IsWUFBTSxLQUFLLFdBQVcsT0FBTyxJQUFJO0FBQ2pDLFlBQU0sS0FBSyxXQUFXLG1CQUFtQixDQUFDLENBQUMsSUFBSTtBQUMvQyxRQUFFLFVBQVUsR0FBRyxTQUFVLElBQUk7QUFDN0IsWUFBTSxRQUFRO0FBQ2QsZUFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUssR0FBRztBQUNqQyxjQUFNLEtBQUssSUFBSTtBQUNmLGNBQU0sS0FBSyxLQUFLLElBQUksSUFBSSxJQUFJLEtBQUssS0FBSztBQUN0QyxVQUFFLFVBQVU7QUFDWixVQUFFLE9BQU8sVUFBVSxNQUFNLG1CQUFtQixDQUFDLElBQUksVUFBVSxNQUFNLElBQUksTUFBTSxLQUFLLE1BQU0sRUFBRTtBQUN4RixVQUFFLE9BQU8sVUFBVSxNQUFNLG1CQUFtQixDQUFDLElBQUksVUFBVSxNQUFNLElBQUksTUFBTSxLQUFLLE1BQU0sRUFBRTtBQUN4RixVQUFFLFdBQVc7QUFBQSxNQUNmO0FBR0EsaUJBQVcsS0FBSyxLQUFLLGVBQWU7QUFDbEMsY0FBTSxLQUFLLFVBQVUsTUFBTSxtQkFBbUIsQ0FBQyxJQUFJLFVBQVUsTUFBTSxFQUFFO0FBQ3JFLGNBQU0sS0FBSyxNQUFNLEtBQUssTUFBTSxFQUFFLElBQUksS0FBSyxJQUFJLEVBQUUsSUFBSSxLQUFLLEVBQUUsSUFBSTtBQUM1RCxVQUFFLFVBQVUsVUFBVSxDQUFDO0FBQ3ZCLFVBQUUsVUFBVSxHQUFHLFNBQVUsQ0FBQztBQUMxQixVQUFFLGdCQUFnQixLQUFLLElBQUksS0FBSyxHQUFHLElBQUksSUFBSSxDQUFDO0FBQzVDLFVBQUUsa0JBQWtCLEtBQUssSUFBSSxLQUFLLEdBQUcsSUFBSSxJQUFJLENBQUM7QUFFOUMsVUFBRSxVQUFVLFNBQVUsQ0FBQztBQUN2QixVQUFFLFdBQVcsS0FBSyxHQUFHLElBQUksQ0FBQztBQUFBLE1BQzVCO0FBQUEsSUFDRjtBQUFBLElBRVEsYUFBbUI7QUFDekIsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFFUixpQkFBVyxLQUFLLEtBQUssUUFBUTtBQUUzQixZQUFJLENBQUMsRUFBRSxTQUFTLEVBQUUsTUFBTSxTQUFTLEdBQUc7QUFDbEMsWUFBRSxVQUFVLEtBQUssU0FBVSxJQUFJO0FBQy9CLFlBQUUsVUFBVTtBQUNaLFlBQUUsT0FBTyxFQUFFLE1BQU0sQ0FBQyxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBRSxDQUFDO0FBQ25DLG1CQUFTLElBQUksR0FBRyxJQUFJLEVBQUUsTUFBTSxRQUFRLEtBQUs7QUFDdkMsY0FBRSxPQUFPLEVBQUUsTUFBTSxDQUFDLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLENBQUM7QUFBQSxVQUNyQztBQUNBLFlBQUUsV0FBVztBQUFBLFFBQ2Y7QUFFQSxjQUFNLE1BQU07QUFDWixjQUFNLEtBQUssS0FBSyxJQUFJLEVBQUUsS0FBSyxJQUFJO0FBQy9CLGNBQU0sS0FBSyxLQUFLLElBQUksRUFBRSxLQUFLLElBQUk7QUFHL0IsVUFBRSxVQUFVLEtBQUssU0FBVSxFQUFFLFFBQVEsT0FBTyxDQUFDO0FBQzdDLFVBQUUsVUFBVTtBQUNaLFVBQUUsT0FBTyxFQUFFLElBQUksSUFBSSxFQUFFLElBQUksRUFBRTtBQUMzQixVQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUNqQixVQUFFLFdBQVc7QUFHYixVQUFFLFVBQVUsS0FBSyxTQUFVLEVBQUUsUUFBUSxNQUFNLENBQUM7QUFDNUMsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLEVBQUUsSUFBSSxJQUFJLEVBQUUsSUFBSSxFQUFFO0FBQzNCLFVBQUUsT0FBTyxFQUFFLElBQUksS0FBSyxNQUFNLEVBQUUsSUFBSSxLQUFLLElBQUk7QUFDekMsVUFBRSxXQUFXO0FBQUEsTUFDZjtBQUFBLElBQ0Y7QUFBQSxJQUVRLFNBQVMsSUFBa0I7QUFDakMsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFDUixVQUFJLEtBQUssWUFBWSxPQUFRO0FBRzdCLFFBQUUsVUFBVSxTQUFVLElBQUk7QUFDMUIsUUFBRSxTQUFTLEdBQUcsR0FBRyxhQUFhLFlBQVk7QUFHMUMsUUFBRSxVQUFVLEtBQUssU0FBVSxJQUFJO0FBQy9CLFlBQU0sWUFBWSxLQUFLLFVBQVU7QUFDakMsaUJBQVcsS0FBSyxLQUFLLFdBQVc7QUFDOUIsVUFBRSxLQUFLLEVBQUUsTUFBTTtBQUNmLFVBQUUsS0FBSyxZQUFZO0FBQ25CLFlBQUksRUFBRSxJQUFJLGNBQWM7QUFDdEIsWUFBRSxJQUFJO0FBQ04sWUFBRSxJQUFJLEtBQUssT0FBTyxJQUFJO0FBQUEsUUFDeEI7QUFDQSxZQUFJLEVBQUUsSUFBSSxFQUFHLEdBQUUsS0FBSztBQUNwQixZQUFJLEVBQUUsSUFBSSxZQUFhLEdBQUUsS0FBSztBQUM5QixVQUFFLFVBQVU7QUFDWixVQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUNqQixVQUFFLE9BQU8sRUFBRSxJQUFJLFlBQVksTUFBTSxFQUFFLElBQUksRUFBRSxHQUFHO0FBQzVDLFVBQUUsV0FBVztBQUFBLE1BQ2Y7QUFBQSxJQUNGO0FBQUEsSUFFUSwwQkFBZ0M7QUFDdEMsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFFUixZQUFNLFNBQVMsbUJBQW1CLENBQUMsSUFBSTtBQUN2QyxZQUFNLFNBQVMsV0FBVyxtQkFBbUIsQ0FBQyxDQUFDLElBQUk7QUFHbkQsVUFBSSxLQUFLLElBQUksS0FBSyxPQUFPLEtBQUssS0FBSztBQUNqQyxjQUFNLFVBQVU7QUFBQSxVQUNkO0FBQUEsVUFDQTtBQUFBLFVBQ0EsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0w7QUFBQSxRQUNGO0FBQ0EsVUFBRSxVQUFVLFNBQVUsSUFBSTtBQUMxQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxRQUFRLE9BQU8sUUFBUSxLQUFLLEdBQUc7QUFDakQsWUFBRSxXQUFXLFFBQVEsT0FBTyxDQUFDLEVBQUUsR0FBRyxRQUFRLE9BQU8sQ0FBQyxFQUFFLEdBQUcsR0FBRztBQUFBLFFBQzVEO0FBQUEsTUFDRjtBQUdBLFlBQU0sTUFBTTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsUUFDQSxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsTUFDUDtBQUNBLFdBQUssc0JBQXNCLElBQUk7QUFDL0IsV0FBSyxrQkFBa0IsSUFBSTtBQUUzQixZQUFNLFdBQVcsS0FBSyxZQUFZLFVBQVUsQ0FBQyxLQUFLLGFBQWEsVUFBVztBQUMxRSxRQUFFLFVBQVUsVUFBVSxJQUFJO0FBQzFCLGVBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxPQUFPLFFBQVEsS0FBSyxHQUFHO0FBQzdDLGNBQU0sS0FBSyxJQUFJLE9BQU8sQ0FBQztBQUN2QixVQUFFLFdBQVcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNLEdBQUc7QUFBQSxNQUNsRDtBQUdBLFFBQUUsVUFBVSxLQUFLLFVBQVUsR0FBRztBQUM5QixRQUFFLGFBQWEsSUFBSSxVQUFVLElBQUksVUFBVSxFQUFFO0FBQzdDLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxJQUFJLFdBQVcsSUFBSSxJQUFJLFFBQVE7QUFDeEMsUUFBRSxPQUFPLElBQUksV0FBVyxJQUFJLElBQUksUUFBUTtBQUN4QyxRQUFFLFdBQVc7QUFBQSxJQUNmO0FBQUEsSUFFUSxVQUFVLFNBQXdCO0FBQ3hDLFdBQUssU0FBUyxVQUFVLFlBQVk7QUFDcEMsV0FBSyxPQUFPLGdCQUFnQixLQUFLO0FBQ2pDLFlBQU0sT0FBTyxLQUFLLGlCQUFpQjtBQUNuQyxXQUFLLGFBQWE7QUFDbEIsV0FBSyxXQUFXLFdBQVcsU0FBUyxJQUFJO0FBQUEsSUFDMUM7QUFBQSxJQUVBLG1CQUFzQztBQUNwQyxhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiLE9BQU8sS0FBSztBQUFBLFFBQ1osT0FBTyxLQUFLLEtBQUssS0FBSyxXQUFXLEVBQUU7QUFBQSxRQUNuQyxNQUFNLEtBQUssWUFBWTtBQUFBLFFBQ3ZCLFVBQVUsTUFBTTtBQUFBLFFBQ2hCLFVBQVUsS0FBSyxNQUFNLEtBQUssUUFBUTtBQUFBLFFBQ2xDLGNBQWMsS0FBSyxNQUFNLEtBQUssWUFBWTtBQUFBLFFBQzFDLFlBQVksS0FBSztBQUFBLFFBQ2pCLGNBQWMsS0FBSztBQUFBLFFBQ25CLGlCQUFpQixLQUFLO0FBQUEsUUFDdEIsY0FBYyxLQUFLLEtBQUssS0FBSyxjQUFjLEVBQUU7QUFBQSxRQUM3QyxlQUFlLEtBQUs7QUFBQSxRQUNwQixhQUFhLEtBQUs7QUFBQSxRQUNsQixTQUFTLEtBQUs7QUFBQSxRQUNkLFNBQVMsS0FBSztBQUFBLFFBQ2Qsa0JBQWtCLEtBQUssTUFBTSxLQUFLLGdCQUFnQjtBQUFBLFFBQ2xELGNBQWMsS0FBSztBQUFBLFFBQ25CLFlBQVksS0FBSztBQUFBLFFBQ2pCLGNBQWMsS0FBSyxLQUFLLEtBQUssWUFBWTtBQUFBLFFBQ3pDLGNBQWMsS0FBSyxLQUFLLEtBQUssWUFBWTtBQUFBLFFBQ3pDLFVBQVUsS0FBSyxNQUFNLEtBQUssUUFBUTtBQUFBLFFBQ2xDLGFBQWEsS0FBSztBQUFBLFFBQ2xCLGlCQUFpQixLQUFLO0FBQUEsUUFDdEIscUJBQXFCLEtBQUs7QUFBQSxRQUMxQixRQUFRLE1BQU0sS0FBSyxLQUFLLE1BQU07QUFBQSxRQUM5QixjQUFjLEtBQUs7QUFBQSxRQUNuQixXQUFXLEtBQUs7QUFBQSxRQUNoQixpQkFBaUIsS0FBSztBQUFBLFFBQ3RCLGNBQWMsS0FBSztBQUFBLFFBQ25CLGFBQWEsS0FBSztBQUFBLFFBQ2xCLFFBQVEsS0FBSztBQUFBLFFBQ2IsUUFBUTtBQUFBLFVBQ04sR0FBRyxtQkFBbUIsQ0FBQztBQUFBLFVBQ3ZCLEdBQUcsV0FBVyxtQkFBbUIsQ0FBQyxDQUFDO0FBQUEsVUFDbkMsVUFBVSxLQUFLLE1BQU0sS0FBSyxRQUFRO0FBQUEsVUFDbEMsY0FBYyxLQUFLLE1BQU0sS0FBSyxZQUFZO0FBQUEsUUFDNUM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsZUFBcUI7QUFDM0IsV0FBSyxXQUFXLGNBQWMsS0FBSyxpQkFBaUIsQ0FBQztBQUFBLElBQ3ZEO0FBQUEsRUFDRjs7O0FFeHlDTyxNQUFNLGlCQUFvQztBQUFBLElBQy9DO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxhQUNFO0FBQUEsTUFDRixXQUNFO0FBQUEsTUFDRixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLE9BQU87QUFBQSxNQUNQLGFBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsYUFDRTtBQUFBLE1BQ0YsV0FDRTtBQUFBLE1BQ0YsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxhQUNFO0FBQUEsTUFDRixXQUNFO0FBQUEsTUFDRixZQUFZO0FBQUEsSUFDZDtBQUFBLEVBQ0Y7QUFXTyxNQUFNLG1CQUFnRTtBQUFBLElBQzNFLFlBQVk7QUFBQSxNQUNWLElBQUk7QUFBQSxNQUNKLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLFVBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQSxjQUFjO0FBQUEsTUFDWixJQUFJO0FBQUEsTUFDSixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxVQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0EsV0FBVztBQUFBLE1BQ1QsSUFBSTtBQUFBLE1BQ0osUUFBUTtBQUFBLE1BQ1IsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsVUFDRTtBQUFBLElBQ0o7QUFBQSxJQUNBLGNBQWM7QUFBQSxNQUNaLElBQUk7QUFBQSxNQUNKLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLFVBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQSxhQUFhO0FBQUEsTUFDWCxJQUFJO0FBQUEsTUFDSixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxVQUNFO0FBQUEsSUFDSjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGVBQTBDO0FBQUEsSUFDckQsY0FBYztBQUFBLE1BQ1osSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBLGdCQUFnQjtBQUFBLE1BQ2QsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBLGFBQWE7QUFBQSxNQUNYLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQSxzQkFBc0I7QUFBQSxNQUNwQixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsSUFDWjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGdCQUFnQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTs7O0FDM0g3QixNQUFNLGVBQThCO0FBQUEsSUFDbEMsZUFBZTtBQUFBLElBQ2YsV0FBVztBQUFBLElBQ1gsYUFBYTtBQUFBLElBQ2IsZ0JBQWdCLENBQUM7QUFBQSxJQUNqQixlQUFlO0FBQUEsRUFDakI7QUFFTyxNQUFNLFVBQU4sTUFBYztBQUFBLElBQ1g7QUFBQSxJQUNBO0FBQUEsSUFDQSxRQUF1QixnQkFBZ0IsWUFBWTtBQUFBLElBQ25ELGFBQTRCO0FBQUEsSUFDNUIsa0JBQWtCLE9BQU8sYUFBYSxtQkFBbUIsRUFBRSxXQUFXO0FBQUEsSUFDdEUsZUFBZTtBQUFBO0FBQUEsSUFHZixTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsSUFDMUMsaUJBQWlCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUMxRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUU5QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUVsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFFNUMsY0FBYyxNQUFNLEtBQUssU0FBUyxpQkFBb0MsV0FBVyxDQUFDO0FBQUEsSUFFMUYsWUFBWSxPQUFtQixPQUFtQjtBQUNoRCxXQUFLLFFBQVE7QUFDYixXQUFLLFFBQVE7QUFDYixXQUFLLFdBQVc7QUFDaEIsV0FBSyxZQUFZO0FBQUEsSUFDbkI7QUFBQSxJQUVBLE1BQWMsY0FBNkI7QUFDekMsVUFBSTtBQUNGLGNBQU0sTUFBTSxNQUFNLFVBQWtDLHFCQUFxQixZQUFZO0FBQ3JGLGFBQUssUUFBUTtBQUFBLFVBQ1gsR0FBRyxnQkFBZ0IsWUFBWTtBQUFBLFVBQy9CLEdBQUc7QUFBQSxVQUNILFdBQVcsT0FBTyxTQUFTLEtBQUssU0FBUyxJQUFJLE9BQU8sSUFBSSxTQUFTLElBQUk7QUFBQSxVQUNyRSxhQUFhLE9BQU8sU0FBUyxLQUFLLFdBQVcsSUFBSSxPQUFPLElBQUksV0FBVyxJQUFJO0FBQUEsVUFDM0UsZUFBZSxPQUFPLFNBQVMsS0FBSyxhQUFhLElBQUksT0FBTyxJQUFJLGFBQWEsSUFBSTtBQUFBLFVBQ2pGLGdCQUFnQixNQUFNLFFBQVEsS0FBSyxjQUFjLElBQUksSUFBSSxpQkFBaUIsQ0FBQztBQUFBLFFBQzdFO0FBQ0EsYUFBSyxrQkFBa0I7QUFBQSxNQUN6QixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxVQUFJLEtBQUssTUFBTSxZQUFZLEtBQUssS0FBSyxNQUFNLGVBQWUsU0FBUyxHQUFHO0FBQ3BFLGFBQUssWUFBWSxjQUFjLGVBQWUsS0FBSyxNQUFNLFNBQVMseUJBQW9CLEtBQUssTUFBTSxXQUFXLHVCQUFrQixLQUFLLE1BQU0sZUFBZSxNQUFNO0FBQUEsTUFDaEssT0FBTztBQUNMLGFBQUssWUFBWSxjQUFjLEtBQUssa0JBQ2hDLGdGQUNBO0FBQUEsTUFDTjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLGVBQVMsZUFBZSxnQkFBZ0IsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3pFLGFBQUssTUFBTSxVQUFVO0FBQUEsTUFDdkIsQ0FBQztBQUVELGVBQVMsZUFBZSxZQUFZLEdBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUNyRSxhQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVE7QUFDcEMsYUFBSyxNQUFNLFlBQVk7QUFBQSxNQUN6QixDQUFDO0FBRUQsV0FBSyxZQUFZLGlCQUFpQixTQUFTLE1BQU07QUFDL0MsYUFBSyxNQUFNLE9BQU8sT0FBTyxLQUFLLFlBQVksS0FBSyxHQUFHLE9BQU8sS0FBSyxXQUFXLEtBQUssQ0FBQztBQUFBLE1BQ2pGLENBQUM7QUFDRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxhQUFLLE1BQU0sT0FBTyxPQUFPLEtBQUssWUFBWSxLQUFLLEdBQUcsT0FBTyxLQUFLLFdBQVcsS0FBSyxDQUFDO0FBQUEsTUFDakYsQ0FBQztBQUVELGVBQVMsZUFBZSxnQkFBZ0IsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3pFLGFBQUssTUFBTSxPQUFPLE9BQU8sS0FBSyxZQUFZLEtBQUssSUFBSSxHQUFHLE9BQU8sS0FBSyxXQUFXLEtBQUssQ0FBQztBQUFBLE1BQ3JGLENBQUM7QUFDRCxlQUFTLGVBQWUsY0FBYyxHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdkUsYUFBSyxNQUFNLE9BQU8sT0FBTyxLQUFLLFlBQVksS0FBSyxJQUFJLEdBQUcsT0FBTyxLQUFLLFdBQVcsS0FBSyxDQUFDO0FBQUEsTUFDckYsQ0FBQztBQUNELGVBQVMsZUFBZSxlQUFlLEdBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN4RSxhQUFLLE1BQU0sT0FBTyxPQUFPLEtBQUssWUFBWSxLQUFLLEdBQUcsT0FBTyxLQUFLLFdBQVcsS0FBSyxJQUFJLENBQUM7QUFBQSxNQUNyRixDQUFDO0FBQ0QsZUFBUyxlQUFlLGFBQWEsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3RFLGFBQUssTUFBTSxPQUFPLE9BQU8sS0FBSyxZQUFZLEtBQUssR0FBRyxPQUFPLEtBQUssV0FBVyxLQUFLLElBQUksQ0FBQztBQUFBLE1BQ3JGLENBQUM7QUFFRCxXQUFLLFlBQVksUUFBUSxDQUFDLFFBQVE7QUFDaEMsWUFBSSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xDLGdCQUFNLE9BQU8sSUFBSSxRQUFRO0FBQ3pCLGNBQUksS0FBTSxNQUFLLE1BQU0sY0FBYyxJQUFJO0FBQUEsUUFDekMsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssTUFBTSxXQUFXO0FBQUEsTUFDeEIsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssTUFBTSxXQUFXO0FBQUEsTUFDeEIsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsY0FBTSxRQUFRLEtBQUssTUFBTSxXQUFXO0FBQ3BDLGFBQUssUUFBUSxjQUFjLFFBQVEsVUFBVTtBQUFBLE1BQy9DLENBQUM7QUFFRCxlQUFTLGVBQWUsY0FBYyxHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdkUsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxhQUFhO0FBQUEsTUFDcEIsQ0FBQztBQUVELGVBQVMsZUFBZSxrQkFBa0IsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzNFLFlBQUksS0FBSyxjQUFjO0FBQ3JCLGVBQUssZUFBZTtBQUNwQixlQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVE7QUFDcEMsZUFBSyxNQUFNLFVBQVUsS0FBSztBQUFBLFFBQzVCLE9BQU87QUFDTCxlQUFLLE1BQU0sYUFBYTtBQUFBLFFBQzFCO0FBQUEsTUFDRixDQUFDO0FBRUQsZUFBUyxlQUFlLGNBQWMsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3ZFLGFBQUssTUFBTSxnQkFBZ0I7QUFBQSxNQUM3QixDQUFDO0FBQ0QsZUFBUyxlQUFlLGNBQWMsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3ZFLGFBQUssTUFBTSxhQUFhO0FBQUEsTUFDMUIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFdBQUssZUFBZTtBQUNwQixXQUFLLE1BQU0sVUFBVSxJQUFJO0FBQ3pCLGVBQVMsZUFBZSxZQUFZLEVBQUcsY0FBYztBQUNyRCxlQUFTLGVBQWUsV0FBVyxFQUFHLGNBQWM7QUFDcEQsZUFBUyxlQUFlLFVBQVUsRUFBRyxjQUNuQztBQUNGLGVBQVMsZUFBZSxXQUFXLEVBQUcsWUFBWTtBQUNsRCxXQUFLLFNBQVMsVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUN6QztBQUFBLElBRUEsVUFBVSxTQUF1QjtBQUMvQixXQUFLLFlBQVksY0FBYztBQUMvQixXQUFLLFlBQVksVUFBVSxPQUFPLFFBQVE7QUFDMUMsVUFBSSxLQUFLLGVBQWUsTUFBTTtBQUM1QixlQUFPLGFBQWEsS0FBSyxVQUFVO0FBQUEsTUFDckM7QUFDQSxXQUFLLGFBQWEsT0FBTyxXQUFXLE1BQU07QUFDeEMsYUFBSyxZQUFZLFVBQVUsSUFBSSxRQUFRO0FBQ3ZDLGFBQUssYUFBYTtBQUFBLE1BQ3BCLEdBQUcsSUFBSTtBQUFBLElBQ1Q7QUFBQSxJQUVBLFlBQVksR0FBNEI7QUFDdEMsWUFBTSxZQUFZLEVBQUUsV0FBVztBQUMvQixXQUFLLFlBQVksVUFBVSxPQUFPLFVBQVUsRUFBRSxXQUFXLE9BQU87QUFDaEUsV0FBSyxPQUFPLFVBQVUsT0FBTyxVQUFVLENBQUMsU0FBUztBQUNqRCxXQUFLLGVBQWUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBRXpELFVBQUksQ0FBQyxXQUFXO0FBQ2QsYUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLFlBQUksQ0FBQyxLQUFLLGFBQWMsTUFBSyxTQUFTLFVBQVUsSUFBSSxRQUFRO0FBQzVEO0FBQUEsTUFDRjtBQUdBLFdBQUssUUFBUSxjQUFjLEdBQUcsRUFBRSxJQUFJLE1BQU0sRUFBRSxRQUFRO0FBQ3BELFdBQUssV0FBVyxjQUFjLEdBQUcsRUFBRSxhQUFhO0FBQ2hELFdBQUssVUFBVSxjQUFjLEdBQUcsRUFBRSxZQUFZO0FBQzlDLFdBQUssVUFBVSxVQUFVLE9BQU8sUUFBUSxFQUFFLGdCQUFnQixFQUFFO0FBRTVELFVBQUksS0FBSyxJQUFJLEVBQUUsT0FBTyxJQUFJLEtBQUs7QUFDN0IsYUFBSyxRQUFRLGNBQWM7QUFBQSxNQUM3QixXQUFXLEVBQUUsVUFBVSxHQUFHO0FBQ3hCLGFBQUssUUFBUSxjQUFjLFVBQUssS0FBSyxJQUFJLEVBQUUsT0FBTyxFQUFFLFFBQVEsQ0FBQyxDQUFDO0FBQUEsTUFDaEUsT0FBTztBQUNMLGFBQUssUUFBUSxjQUFjLFVBQUssRUFBRSxRQUFRLFFBQVEsQ0FBQyxDQUFDO0FBQUEsTUFDdEQ7QUFFQSxXQUFLLFdBQVcsY0FBYyxHQUFHLEVBQUUsZ0JBQWdCO0FBQ25ELFlBQU0sVUFBVSxFQUFFLFlBQVksVUFBVSxDQUFDLEVBQUU7QUFDM0MsV0FBSyxXQUFXLFVBQVUsT0FBTyxVQUFVLENBQUMsT0FBTztBQUNuRCxXQUFLLFdBQVcsVUFBVSxPQUFPLGVBQWUsRUFBRSxZQUFZLE1BQU07QUFFcEUsV0FBSyxVQUFVLGNBQWMsR0FBRyxFQUFFLE9BQU8sTUFBTTtBQUcvQyxXQUFLLFNBQVMsY0FBYyxHQUFHLEVBQUUsUUFBUSxVQUFPLEVBQUUsZUFBZTtBQUNqRSxXQUFLLFFBQVEsY0FBYyxHQUFHLEVBQUUsWUFBWTtBQUM1QyxXQUFLLFNBQVMsY0FBYyxHQUFHLEVBQUUsWUFBWTtBQUU3QyxVQUFJLFNBQVMsa0JBQWtCLEtBQUssYUFBYTtBQUMvQyxhQUFLLFlBQVksUUFBUSxPQUFPLEVBQUUsUUFBUTtBQUFBLE1BQzVDO0FBQ0EsVUFBSSxTQUFTLGtCQUFrQixLQUFLLFlBQVk7QUFDOUMsYUFBSyxXQUFXLFFBQVEsT0FBTyxFQUFFLFlBQVk7QUFBQSxNQUMvQztBQUVBLFdBQUssWUFBWSxRQUFRLENBQUMsUUFBUTtBQUNoQyxZQUFJLFVBQVUsT0FBTyxVQUFVLElBQUksUUFBUSxTQUFTLEVBQUUsVUFBVTtBQUFBLE1BQ2xFLENBQUM7QUFHRCxVQUFJLENBQUMsRUFBRSxjQUFjO0FBQ25CLGFBQUssUUFBUSxXQUFXO0FBQ3hCLGFBQUssUUFBUSxVQUFVLE9BQU8sUUFBUTtBQUN0QyxhQUFLLFVBQVUsY0FBYztBQUM3QixhQUFLLFFBQVEsY0FBYztBQUFBLE1BQzdCLFdBQVcsRUFBRSxZQUFZO0FBQ3ZCLGFBQUssUUFBUSxXQUFXO0FBQ3hCLGFBQUssUUFBUSxVQUFVLElBQUksUUFBUTtBQUNuQyxhQUFLLFVBQVUsY0FBYztBQUM3QixhQUFLLFFBQVEsY0FBYyxHQUFHLEVBQUUsWUFBWTtBQUFBLE1BQzlDLFdBQVcsRUFBRSxlQUFlLEdBQUc7QUFDN0IsYUFBSyxRQUFRLFdBQVc7QUFDeEIsYUFBSyxRQUFRLFVBQVUsT0FBTyxRQUFRO0FBQ3RDLGFBQUssVUFBVSxjQUFjO0FBQzdCLGFBQUssUUFBUSxjQUFjLEdBQUcsRUFBRSxZQUFZO0FBQUEsTUFDOUMsT0FBTztBQUNMLGFBQUssUUFBUSxXQUFXO0FBQ3hCLGFBQUssUUFBUSxVQUFVLE9BQU8sUUFBUTtBQUN0QyxhQUFLLFVBQVUsY0FBYztBQUM3QixhQUFLLFFBQVEsY0FBYyxFQUFFLFlBQVksU0FBUyxpQkFBaUI7QUFBQSxNQUNyRTtBQUVBLFdBQUssUUFBUSxXQUFXLEVBQUUsZ0JBQWdCLEtBQUssUUFBUSxFQUFFLFdBQVc7QUFHcEUsVUFBSSxFQUFFLGdCQUFnQixLQUFLLENBQUMsRUFBRSxlQUFlLENBQUMsS0FBSyxjQUFjO0FBQy9ELGNBQU0sTUFBTSxlQUFlLEVBQUUsWUFBWTtBQUN6QyxpQkFBUyxlQUFlLGdCQUFnQixFQUFHLGNBQWMsaUNBQTRCLEVBQUUsZUFBZSxDQUFDLE9BQU8sZUFBZSxNQUFNO0FBQ25JLGlCQUFTLGVBQWUsV0FBVyxFQUFHLGNBQWMsSUFBSTtBQUN4RCxpQkFBUyxlQUFlLFVBQVUsRUFBRyxjQUFjLEtBQUssa0JBQ3BELElBQUksWUFDSixJQUFJO0FBQ1IsaUJBQVMsZUFBZSxjQUFjLEVBQUcsY0FBYyxJQUFJO0FBQzNELGFBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUFBLE1BQzdDLE9BQU87QUFDTCxhQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUMxQztBQUdBLFVBQUksRUFBRSxlQUFlLENBQUMsS0FBSyxjQUFjO0FBQ3ZDLGNBQU0sTUFBTSxpQkFBaUIsRUFBRSxXQUFXO0FBQzFDLGlCQUFTLGVBQWUsWUFBWSxFQUFHLGNBQWMsSUFBSTtBQUN6RCxpQkFBUyxlQUFlLFdBQVcsRUFBRyxjQUFjLElBQUk7QUFDeEQsaUJBQVMsZUFBZSxVQUFVLEVBQUcsY0FBYyxJQUFJO0FBQ3ZELGlCQUFTLGVBQWUsV0FBVyxFQUFHLFlBQVksMkJBQXNCLElBQUksU0FBUyxjQUFjLElBQUksUUFBUTtBQUMvRyxhQUFLLFNBQVMsVUFBVSxPQUFPLFFBQVE7QUFBQSxNQUN6QyxXQUFXLENBQUMsS0FBSyxjQUFjO0FBQzdCLGFBQUssU0FBUyxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ3RDO0FBQUEsSUFDRjtBQUFBLElBRUEsTUFBTSxjQUFjLFNBQWtCLEdBQXFDO0FBRXpFLFlBQU0sV0FBVyxvQkFBSSxJQUFhLENBQUMsR0FBRyxLQUFLLE1BQU0sZ0JBQWdCLEdBQUcsRUFBRSxNQUFNLENBQUM7QUFDN0UsV0FBSyxRQUFRO0FBQUEsUUFDWCxlQUFlO0FBQUEsUUFDZixXQUFXLEtBQUssSUFBSSxLQUFLLE1BQU0sV0FBVyxFQUFFLEtBQUs7QUFBQSxRQUNqRCxhQUFhLEtBQUssSUFBSSxLQUFLLE1BQU0sYUFBYSxFQUFFLFdBQVc7QUFBQSxRQUMzRCxnQkFBZ0IsTUFBTSxLQUFLLFFBQVE7QUFBQSxRQUNuQyxlQUFlLEtBQUssTUFBTSxpQkFBaUIsVUFBVSxJQUFJO0FBQUEsTUFDM0Q7QUFDQSxVQUFJO0FBQ0YsY0FBTSxVQUFVLHFCQUFxQixLQUFLLEtBQUs7QUFBQSxNQUNqRCxRQUFRO0FBQUEsTUFFUjtBQUNBLFdBQUssa0JBQWtCO0FBRXZCLFlBQU0sV0FBVyxFQUFFLGVBQWUsSUFBSSxLQUFLLE1BQU8sRUFBRSxZQUFZLEVBQUUsZUFBZ0IsR0FBRyxJQUFJO0FBQ3pGLGVBQVMsZUFBZSxZQUFZLEVBQUcsY0FBYyxVQUNqRCxtQ0FDQTtBQUNKLGVBQVMsZUFBZSxXQUFXLEVBQUcsY0FBYyxVQUNoRCw0QkFDQTtBQUNKLGVBQVMsZUFBZSxhQUFhLEVBQUcsY0FBYyxVQUNsRCx1TEFDQTtBQUVKLGVBQVMsZUFBZSxXQUFXLEVBQUcsWUFBWTtBQUFBLDhFQUN3QixFQUFFLEtBQUs7QUFBQSwrRUFDTixFQUFFLFdBQVc7QUFBQSxrRkFDVixRQUFRLE1BQU0sRUFBRSxTQUFTLElBQUksRUFBRSxZQUFZO0FBQUEsaUZBQzVDLFVBQVUsRUFBRSxXQUFXLEVBQUUsT0FBTyxDQUFDLE1BQU0sRUFBRSxRQUFRO0FBQUE7QUFHOUgsWUFBTSxXQUFXLFNBQVMsZUFBZSxZQUFZO0FBQ3JELFVBQUksRUFBRSxPQUFPLFNBQVMsR0FBRztBQUN2QixpQkFBUyxZQUFZLEVBQUUsT0FDcEIsSUFBSSxDQUFDLE9BQU87QUFDWCxnQkFBTSxJQUFJLGFBQWEsRUFBRTtBQUN6QixpQkFBTyx5RkFBeUYsR0FBRyxTQUFTLEVBQUU7QUFBQSxRQUNoSCxDQUFDLEVBQ0EsS0FBSyxFQUFFO0FBQUEsTUFDWixPQUFPO0FBQ0wsaUJBQVMsWUFDUDtBQUFBLE1BQ0o7QUFFQSxlQUFTLGVBQWUsY0FBYyxFQUFHLFlBQ3ZDO0FBRUYsV0FBSyxTQUFTLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDekM7QUFBQSxFQUNGOzs7QVA5VUEsaUJBQWUsT0FBc0I7QUFDbkMsUUFBSTtBQUNGLFlBQU0sU0FBUyxNQUFNO0FBQUEsSUFDdkIsUUFBUTtBQUFBLElBRVI7QUFFQSxVQUFNLFFBQVEsSUFBSSxXQUFXO0FBQzdCLFVBQU0sUUFBUTtBQUVkLFVBQU0sUUFBUSxJQUFJLFdBQVc7QUFDN0IsVUFBTSxLQUFLLElBQUksUUFBUSxPQUFPLEtBQUs7QUFFbkMsVUFBTSxVQUFVLE9BQU87QUFBQSxNQUNyQixlQUFlLENBQUMsYUFBYTtBQUMzQixXQUFHLFlBQVksUUFBUTtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxTQUFTLENBQUMsUUFBUTtBQUNoQixXQUFHLFVBQVUsR0FBRztBQUFBLE1BQ2xCO0FBQUEsTUFDQSxZQUFZLENBQUMsU0FBUyxhQUFhO0FBQ2pDLFdBQUcsY0FBYyxTQUFTLFFBQVE7QUFBQSxNQUNwQztBQUFBLElBQ0YsQ0FBQztBQUVELFVBQU0sT0FBTyxJQUFJLGVBQUFDLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsaUJBQWlCO0FBQUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixPQUFPLE9BQU87QUFBQSxRQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLE9BQU8sQ0FBQyxLQUFLO0FBQUEsSUFDZixDQUFDO0FBR0QsU0FBSyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQzlCLFlBQU0sU0FBUyxLQUFLO0FBQ3BCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE9BQU87QUFDbEQsYUFBRyxlQUFlO0FBQ2xCLGdCQUFNLFVBQVUsSUFBSTtBQUFBLFFBQ3RCLENBQUM7QUFDRCxlQUFPLGlCQUFpQix3QkFBd0IsTUFBTTtBQUNwRCxnQkFBTSxVQUFVLEtBQUs7QUFBQSxRQUN2QixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0YsQ0FBQztBQUVELFVBQU0sU0FBcUI7QUFBQSxNQUN6QixJQUFJLFFBQVE7QUFDVixlQUFPLE1BQU0saUJBQWlCO0FBQUEsTUFDaEM7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsZ0JBQU0sZUFBZSxFQUFFO0FBQUEsUUFDekI7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sY0FBTSxVQUFVLElBQUk7QUFBQSxNQUN0QjtBQUFBLE1BQ0EsU0FBUztBQUNQLGNBQU0sVUFBVSxLQUFLO0FBQUEsTUFDdkI7QUFBQSxNQUNBLFlBQVk7QUFDVixjQUFNLFVBQVU7QUFBQSxNQUNsQjtBQUFBLE1BQ0EsY0FBYztBQUNaLGNBQU0sWUFBWTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxhQUFhO0FBQ1gsZUFBTyxNQUFNLFdBQVc7QUFBQSxNQUMxQjtBQUFBLE1BQ0EsT0FBTyxVQUFrQixjQUFzQjtBQUM3QyxjQUFNLE9BQU8sVUFBVSxZQUFZO0FBQUEsTUFDckM7QUFBQSxNQUNBLGNBQWMsTUFBTTtBQUNsQixjQUFNLGNBQWMsSUFBSTtBQUFBLE1BQzFCO0FBQUEsTUFDQSxhQUFhO0FBQ1gsZUFBTyxNQUFNLFdBQVc7QUFBQSxNQUMxQjtBQUFBLE1BQ0EsZUFBZTtBQUNiLGNBQU0sYUFBYTtBQUFBLE1BQ3JCO0FBQUEsTUFDQSxrQkFBa0I7QUFDaEIsY0FBTSxnQkFBZ0I7QUFBQSxNQUN4QjtBQUFBLE1BQ0EsZUFBZTtBQUNiLGNBQU0sYUFBYTtBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUFBLEVBQ2hCO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
