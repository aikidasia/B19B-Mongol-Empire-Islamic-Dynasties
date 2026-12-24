(() => {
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
  var LedgerAudio = class {
    manager;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.55,
        muteStorageKey: "gold_salt_ledger_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async init() {
      try {
        const res = await this.manager.load({
          bgm: "assets/audio/desert_oud_bgm.mp3"
        });
        this.bgmLoaded = res.loaded.includes("bgm");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    isMuted() {
      return this.manager.isMuted();
    }
    toggleMute() {
      this.manager.unlock();
      const muted = this.manager.toggleMute();
      if (!muted && this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 500 });
      }
      return muted;
    }
    getSfxBus() {
      if (this.manager.isMuted()) return null;
      this.manager.unlock();
      const ctx = this.manager.context;
      const gain = this.manager.sfxGain;
      if (!ctx || !gain) return null;
      return { ctx, gain };
    }
    /** Crisp parchment/quill ledger click */
    playClick() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, gain } = bus;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
      env.gain.setValueAtTime(0.16, now);
      env.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
      osc.connect(env);
      env.connect(gain);
      osc.start(now);
      osc.stop(now + 0.055);
    }
    /** Warm metallic gold coin clink */
    playCoin() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, gain } = bus;
      const now = ctx.currentTime;
      [1318.5, 1760].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        const start = now + i * 0.055;
        osc.frequency.setValueAtTime(freq, start);
        env.gain.setValueAtTime(0.14, start);
        env.gain.exponentialRampToValueAtTime(1e-3, start + 0.22);
        osc.connect(env);
        env.connect(gain);
        osc.start(start);
        osc.stop(start + 0.24);
      });
    }
    /** Gentle brass caravan bell when advancing a trade cycle */
    playCaravanBell() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, gain } = bus;
      const now = ctx.currentTime;
      const freqs = [659.25, 987.77, 1318.5];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        env.gain.setValueAtTime(0.12 / (idx + 1), now);
        env.gain.exponentialRampToValueAtTime(1e-3, now + 0.45);
        osc.connect(env);
        env.connect(gain);
        osc.start(now);
        osc.stop(now + 0.48);
      });
    }
    /** Soft howling desert wind gust for sandstorms */
    playSandstorm() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, gain } = bus;
      const now = ctx.currentTime;
      const duration = 0.75;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(320, now);
      filter.frequency.exponentialRampToValueAtTime(780, now + 0.32);
      filter.frequency.exponentialRampToValueAtTime(260, now + duration);
      filter.Q.value = 3.2;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.01, now);
      env.gain.linearRampToValueAtTime(0.28, now + 0.22);
      env.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      noise.connect(filter);
      filter.connect(env);
      env.connect(gain);
      noise.start(now);
      noise.stop(now + duration + 0.02);
    }
    /** Warm kora-like arpeggio chime for Hajj / Victory */
    playCelebration() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, gain } = bus;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "triangle";
        const t = now + i * 0.09;
        osc.frequency.setValueAtTime(freq, t);
        env.gain.setValueAtTime(0.16, t);
        env.gain.exponentialRampToValueAtTime(1e-3, t + 0.42);
        osc.connect(env);
        env.connect(gain);
        osc.start(t);
        osc.stop(t + 0.45);
      });
    }
    /** Low solemn gong for inflation warning / defeat */
    playWarning() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, gain } = bus;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(145, now + 0.35);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 600;
      env.gain.setValueAtTime(0.14, now);
      env.gain.exponentialRampToValueAtTime(1e-3, now + 0.38);
      osc.connect(filter);
      filter.connect(env);
      env.connect(gain);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  };

  // src/content.ts
  var SEASONS = [
    "Dry Harmattan",
    "Caravan Peak",
    "Spring Trade Winds",
    "High Desert Heat",
    "Niger Floodplain",
    "Hajj Caravan Season"
  ];
  var HUBS = {
    taghaza: {
      id: "taghaza",
      name: "Taghaza",
      subtitle: "Rock Salt Mines",
      role: "salt_mine",
      nx: 0.27,
      ny: 0.19,
      isTollStation: false,
      description: "Deep in the northern Sahara, miners carve huge slabs of rock salt\u2014worth nearly their weight in gold south of the desert.",
      historicalFact: "In 1385, Taghaza houses were even built from blocks of rock salt and roofed with camel hides!"
    },
    timbuktu: {
      id: "timbuktu",
      name: "Timbuktu",
      subtitle: "Oasis Crossroads",
      role: "oasis_hub",
      nx: 0.49,
      ny: 0.44,
      isTollStation: true,
      description: "Where desert camel trains meet Niger River canoes. Oasis toll stations inspect salt and gold cargoes here.",
      historicalFact: "Timbuktu grew into a legendary center of trade and scholarship with libraries holding hundreds of thousands of manuscripts."
    },
    gao: {
      id: "gao",
      name: "Gao",
      subtitle: "Eastern Hajj Gateway",
      role: "oasis_hub",
      nx: 0.77,
      ny: 0.56,
      isTollStation: true,
      description: "The eastern hub along the Niger bend where royal Hajj caravans assemble before crossing the Sahara toward Cairo and Mecca.",
      historicalFact: "Gao connected the Mali Empire to North African and Mediterranean trade networks across the central Sahara."
    },
    bambuk: {
      id: "bambuk",
      name: "Bambuk",
      subtitle: "Goldfields",
      role: "gold_field",
      nx: 0.17,
      ny: 0.67,
      isTollStation: false,
      description: "Lush southern riverbeds rich in alluvial gold dust. Miners pan gold that funds the Mali Royal Treasury.",
      historicalFact: "Mali controlled some of the largest gold deposits in the medieval world, supplying gold across Africa, Europe, and Asia."
    },
    niani: {
      id: "niani",
      name: "Niani",
      subtitle: "Royal Capital",
      role: "capital",
      nx: 0.43,
      ny: 0.77,
      isTollStation: false,
      description: "Seat of the Mansa and the Royal Treasury. Gold dust arrives from Bambuk while rock salt flows south from Taghaza.",
      historicalFact: "The Mansa kept royal gold nuggets in the treasury and allowed gold dust to circulate so money stayed stable."
    }
  };
  var HUB_ORDER = [
    "taghaza",
    "timbuktu",
    "gao",
    "bambuk",
    "niani"
  ];
  var ROUTES = [
    {
      id: "taghaza_timbuktu",
      from: "taghaza",
      to: "timbuktu",
      label: "Taghaza \u2192 Timbuktu Salt Trail",
      cargo: "salt",
      curveDx: 0.05,
      curveDy: -0.04
    },
    {
      id: "timbuktu_gao",
      from: "timbuktu",
      to: "gao",
      label: "Timbuktu \u2192 Gao Niger Bend",
      cargo: "mixed",
      curveDx: 0.02,
      curveDy: -0.06
    },
    {
      id: "timbuktu_niani",
      from: "timbuktu",
      to: "niani",
      label: "Timbuktu \u2192 Niani Royal Road",
      cargo: "salt",
      curveDx: -0.05,
      curveDy: 0.02
    },
    {
      id: "bambuk_niani",
      from: "bambuk",
      to: "niani",
      label: "Bambuk \u2192 Niani Gold Trail",
      cargo: "gold",
      curveDx: 0,
      curveDy: 0.06
    },
    {
      id: "niani_gao",
      from: "niani",
      to: "gao",
      label: "Niani \u2192 Gao Hajj Corridor",
      cargo: "gold",
      curveDx: 0.04,
      curveDy: 0.07
    }
  ];
  var GLOSSARY_TERMS = [
    {
      id: "inflation",
      term: "Inflation",
      shortDef: "When prices rise because too much money chases too few goods.",
      explanation: "If too much gold floods the market all at once\u2014or if a sandstorm cuts off salt supplies\u2014each piece of gold buys less salt, and prices climb rapidly.",
      realWorld: "Today, central banks watch inflation closely so groceries and everyday goods stay affordable for families."
    },
    {
      id: "tariff",
      term: "Oasis Toll Tariff",
      shortDef: "A trade tax paid by caravans passing through oasis hubs.",
      explanation: "Low tariffs attract lots of caravans and keep salt flowing, while high tariffs earn more gold per caravan but can scare merchants away if set too high.",
      realWorld: "Governments use customs duties and highway tolls to fund public services while trying not to slow down trade."
    },
    {
      id: "bullion",
      term: "Royal Bullion (Mithqals)",
      shortDef: "Stored gold reserves kept safe in the Mansa\u2019s treasury.",
      explanation: "Measured in Mithqals (a classic West African gold weight). You use bullion to fund the Annual Hajj Pilgrimage and pay for emergency relief during sandstorms.",
      realWorld: "Just like a family emergency fund or a nation\u2019s central bank reserves, saving bullion helps you survive sudden surprises."
    },
    {
      id: "ratio",
      term: "Gold-to-Salt Ratio",
      shortDef: "How much gold dust trades for one equal weight of rock salt.",
      explanation: "Near 1.00 : 1 means gold and salt are in healthy balance. Above 1.25 means gold is losing value (too much gold or too little salt); below 0.80 means gold is scarce.",
      realWorld: "Similar to currency exchange rates today, where supply and demand shift how much one currency buys of another."
    },
    {
      id: "gradual_release",
      term: "Gradual Release",
      shortDef: "Spreading large gold spending across several cycles instead of all at once.",
      explanation: "Instead of dumping 500+ Mithqals into markets on Hajj day (which spikes inflation), releasing a steady amount each cycle lets markets absorb the gold smoothly.",
      realWorld: "Central banks and large treasuries phase in big spending programs over months or years to keep prices steady."
    },
    {
      id: "supply_demand",
      term: "Supply & Demand",
      shortDef: "Prices move based on how much of a good is available vs. how many people want it.",
      explanation: "Everyone in West Africa needed Taghaza salt to stay healthy and preserve food. When salt caravans slow down, demand stays high, so salt gets much more expensive!",
      realWorld: "If bad weather reduces a fruit harvest, supply drops while shoppers still want fruit\u2014causing grocery prices to rise."
    },
    {
      id: "sandstorm",
      term: "Sandstorm Supply Shock",
      shortDef: "A sudden weather disruption that delays caravans and shrinks supply.",
      explanation: "When a Saharan sandstorm strikes a route, caravans are delayed and salt/gold deliveries fall. Spending Emergency Reserves sends guides and relief camels to restore flow.",
      realWorld: "Storms or blocked shipping canals can delay deliveries today, which is why businesses and cities keep backup reserves."
    },
    {
      id: "hajj",
      term: "Annual Hajj Pilgrimage",
      shortDef: "A grand diplomatic caravan requiring major gold gifts and supplies.",
      explanation: "Every 6 cycles, Mali sends a royal pilgrimage caravan east through Gao. Funding it through Gradual Release earns high Diplomacy without crashing prices.",
      realWorld: "Historically, Mansa Musa\u2019s 1324 pilgrimage distributed so much gold in Cairo at once that gold prices stayed depressed for over a decade!"
    }
  ];
  var GLOSSARY_BY_ID = Object.fromEntries(
    GLOSSARY_TERMS.map((t) => [t.id, t])
  );
  var TUTORIAL_STEPS = [
    {
      id: "welcome",
      targetSelector: "#header-kpis",
      title: "Welcome, Chief Treasury Warden!",
      body: "It is 1385 in the Mali Empire. Watch your Royal Bullion (gold savings), keep Inflation under 20% (never let it hit 30%!), and prepare for the Annual Hajj every 6 cycles.",
      hint: 'Tip: Tap any underlined term like "Inflation" anytime for a plain-English explanation.'
    },
    {
      id: "map",
      targetSelector: "#map-panel",
      title: "The Trans-Saharan Caravan Network",
      body: "Rock salt travels south from Taghaza while gold dust flows from Bambuk to Niani and Gao. Animated caravans carry goods through oasis toll hubs\u2014tap any city on the map to inspect its stocks!",
      hint: "Healthy caravan flow keeps salt plentiful and prices calm."
    },
    {
      id: "controls",
      targetSelector: "#controls-panel",
      title: "Your Treasury Policy Ledger",
      body: "Adjust the Oasis Toll Tariff to balance tax income against caravan traffic, choose a Gold-to-Salt Exchange stance, and schedule Gradual Release before the Hajj to prevent inflation spikes.",
      hint: "Balanced tariffs (7%\u201311%) keep both the treasury and merchants happy."
    },
    {
      id: "advance",
      targetSelector: "#advance-bar",
      title: "Advance Your First Trade Cycle",
      body: 'Press "Advance Trade Cycle" whenever you are ready to see your policies in action\u2014or toggle "Auto" to let seasons roll automatically. Lead Mali through 18 thriving cycles to win!',
      hint: 'Click "Start Governing" to begin Cycle 1!'
    }
  ];

  // src/mapCanvas.ts
  function quadPoint(x0, y0, cx, cy, x1, y1, t) {
    const u = 1 - t;
    const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
    return { x, y, dx };
  }
  var SaharaMapCanvas = class {
    canvas;
    ctx;
    mapImg = new Image();
    caravanImg = new Image();
    hubImg = new Image();
    imagesReady = { map: false, caravan: false, hub: false };
    caravans = [];
    pops = [];
    dust = [];
    animTime = 0;
    width = 640;
    height = 360;
    dpr = 1;
    onSelectHub;
    constructor(canvas, onSelectHub) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("2D context unavailable for map canvas");
      this.ctx = ctx;
      this.onSelectHub = onSelectHub;
      this.loadAssets();
      this.seedCaravans();
      this.seedDust();
      this.bindPointer();
    }
    loadAssets() {
      this.mapImg.onload = () => {
        this.imagesReady.map = true;
      };
      this.mapImg.src = "assets/backgrounds/sahara_map.png";
      this.caravanImg.onload = () => {
        this.imagesReady.caravan = true;
      };
      this.caravanImg.src = "assets/sprites/camel_caravan.png";
      this.hubImg.onload = () => {
        this.imagesReady.hub = true;
      };
      this.hubImg.src = "assets/sprites/hub_citadel.png";
    }
    seedCaravans() {
      this.caravans = [];
      ROUTES.forEach((route, idx) => {
        for (let i = 0; i < 2; i++) {
          this.caravans.push({
            route,
            t: (i * 0.5 + idx * 0.17) % 1,
            speed: 0.085 + idx % 3 * 0.012,
            direction: i === 0 ? 1 : -1,
            bobOffset: (idx + i) * 1.9
          });
        }
      });
    }
    seedDust() {
      this.dust = [];
      for (let i = 0; i < 36; i++) {
        this.dust.push({
          x: Math.random(),
          y: Math.random(),
          vx: 0.18 + Math.random() * 0.22,
          vy: 0.04 + Math.random() * 0.07,
          r: 10 + Math.random() * 22,
          alpha: 0.16 + Math.random() * 0.22
        });
      }
    }
    bindPointer() {
      this.canvas.addEventListener("pointerdown", (ev) => {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const mx = ev.clientX - rect.left;
        const my = ev.clientY - rect.top;
        const hitRadius = Math.max(28, Math.min(rect.width, rect.height) * 0.095);
        let found = null;
        for (const hubId of HUB_ORDER) {
          const cfg = HUBS[hubId];
          const hx = cfg.nx * rect.width;
          const hy = cfg.ny * rect.height;
          const dist = Math.hypot(mx - hx, my - hy);
          if (dist <= hitRadius) {
            found = hubId;
            break;
          }
        }
        this.onSelectHub(found);
      });
    }
    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(260, Math.round(rect.width));
      const h = Math.max(160, Math.round(rect.height));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (this.canvas.width !== Math.round(w * this.dpr) || this.canvas.height !== Math.round(h * this.dpr)) {
        this.canvas.width = Math.round(w * this.dpr);
        this.canvas.height = Math.round(h * this.dpr);
      }
      this.width = w;
      this.height = h;
    }
    spawnCycleBurst(state) {
      const targets = [
        {
          hub: "timbuktu",
          text: `+${Math.round(state.lastReport.tollRevenue * 0.55)}M Toll`,
          color: "#8C6214"
        },
        {
          hub: "gao",
          text: state.lastReport.gradualReleased > 0 ? `Hajj +${state.lastReport.gradualReleased}M` : `+${Math.round(state.lastReport.tollRevenue * 0.45)}M Toll`,
          color: "#2E7D6B"
        },
        {
          hub: "niani",
          text: `${state.caravanVolume} Caravans`,
          color: "#2E1E12"
        }
      ];
      targets.forEach((item, idx) => {
        const cfg = HUBS[item.hub];
        this.pops.push({
          x: cfg.nx,
          y: cfg.ny - 0.08 - idx * 0.01,
          text: item.text,
          color: item.color,
          life: 0,
          maxLife: 1.85
        });
      });
    }
    update(dt, state) {
      const safeDt = Math.min(dt, 0.1);
      this.animTime += safeDt;
      const volumeFactor = Math.max(0.35, state.caravanVolume / 24);
      for (const c of this.caravans) {
        const isStormRoute = state.sandstorm.active && !state.sandstorm.mitigated && state.sandstorm.routeId === c.route.id;
        const speedMult = isStormRoute ? 0.28 : volumeFactor;
        c.t += c.speed * speedMult * safeDt;
        if (c.t >= 1) {
          c.t -= 1;
        }
      }
      for (let i = this.pops.length - 1; i >= 0; i--) {
        this.pops[i].life += safeDt;
        this.pops[i].y -= safeDt * 0.032;
        if (this.pops[i].life >= this.pops[i].maxLife) {
          this.pops.splice(i, 1);
        }
      }
      if (state.sandstorm.active) {
        for (const p of this.dust) {
          p.x += p.vx * safeDt;
          p.y += p.vy * safeDt;
          if (p.x > 1.1) p.x = -0.1;
          if (p.y > 1.1) p.y = -0.1;
        }
      }
    }
    render(state) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      if (this.imagesReady.map) {
        const imgAspect = this.mapImg.width / this.mapImg.height;
        const canvasAspect = w / h;
        let drawW = w;
        let drawH = h;
        let ox = 0;
        let oy = 0;
        if (canvasAspect > imgAspect) {
          drawH = w / imgAspect;
          oy = (h - drawH) * 0.5;
        } else {
          drawW = h * imgAspect;
          ox = (w - drawW) * 0.5;
        }
        ctx.drawImage(this.mapImg, ox, oy, drawW, drawH);
        ctx.fillStyle = "rgba(244, 231, 206, 0.14)";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = "#E8D5B0";
        ctx.fillRect(0, 0, w, h);
      }
      for (const route of ROUTES) {
        const from = HUBS[route.from];
        const to = HUBS[route.to];
        const x0 = from.nx * w;
        const y0 = from.ny * h;
        const x1 = to.nx * w;
        const y1 = to.ny * h;
        const cx = ((from.nx + to.nx) * 0.5 + route.curveDx) * w;
        const cy = ((from.ny + to.ny) * 0.5 + route.curveDy) * h;
        const isStorm = state.sandstorm.active && state.sandstorm.routeId === route.id;
        const isMitigated = isStorm && state.sandstorm.mitigated;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.lineWidth = isStorm && !isMitigated ? 8 : 6;
        ctx.strokeStyle = isStorm && !isMitigated ? "rgba(184, 93, 59, 0.42)" : route.cargo === "salt" ? "rgba(46, 125, 107, 0.28)" : "rgba(200, 155, 60, 0.34)";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.lineWidth = 2.6;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -this.animTime * (isStorm && !isMitigated ? 10 : 28);
        ctx.strokeStyle = isStorm && !isMitigated ? "#B85D3B" : route.cargo === "salt" ? "#2E7D6B" : "#A6781E";
        ctx.stroke();
        ctx.restore();
      }
      const caravanSize = Math.max(24, Math.min(40, w * 0.058));
      for (const c of this.caravans) {
        const from = HUBS[c.route.from];
        const to = HUBS[c.route.to];
        const tVal = c.direction === 1 ? c.t : 1 - c.t;
        const x0 = from.nx * w;
        const y0 = from.ny * h;
        const x1 = to.nx * w;
        const y1 = to.ny * h;
        const cx = ((from.nx + to.nx) * 0.5 + c.route.curveDx) * w;
        const cy = ((from.ny + to.ny) * 0.5 + c.route.curveDy) * h;
        const pt = quadPoint(x0, y0, cx, cy, x1, y1, tVal);
        const bob = Math.sin(this.animTime * 7 + c.bobOffset) * 1.6;
        const movingLeft = (c.direction === 1 ? pt.dx : -pt.dx) < 0;
        ctx.save();
        ctx.translate(pt.x, pt.y + bob);
        ctx.fillStyle = "rgba(46, 30, 18, 0.22)";
        ctx.beginPath();
        ctx.ellipse(0, caravanSize * 0.26, caravanSize * 0.38, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (this.imagesReady.caravan) {
          if (movingLeft) ctx.scale(-1, 1);
          ctx.drawImage(
            this.caravanImg,
            -caravanSize * 0.5,
            -caravanSize * 0.55,
            caravanSize,
            caravanSize
          );
        } else {
          ctx.fillStyle = c.route.cargo === "salt" ? "#2E7D6B" : "#C89B3C";
          ctx.beginPath();
          ctx.arc(0, 0, 6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (state.sandstorm.active && state.sandstorm.routeId) {
        const route = ROUTES.find((r) => r.id === state.sandstorm.routeId);
        if (route) {
          const from = HUBS[route.from];
          const to = HUBS[route.to];
          const mx = ((from.nx + to.nx) * 0.5 + route.curveDx * 0.5) * w;
          const my = ((from.ny + to.ny) * 0.5 + route.curveDy * 0.5) * h;
          const stormR = Math.max(54, w * 0.14);
          ctx.save();
          const alphaMult = state.sandstorm.mitigated ? 0.35 : 0.88;
          const grad = ctx.createRadialGradient(mx, my, 8, mx, my, stormR);
          grad.addColorStop(0, `rgba(184, 93, 59, ${0.42 * alphaMult})`);
          grad.addColorStop(0.65, `rgba(214, 152, 86, ${0.26 * alphaMult})`);
          grad.addColorStop(1, "rgba(214, 152, 86, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(mx, my, stormR, 0, Math.PI * 2);
          ctx.fill();
          for (let i = 0; i < 14; i++) {
            const p = this.dust[i];
            const px = mx + (p.x - 0.5) * stormR * 1.5;
            const py = my + (p.y - 0.5) * stormR * 1.1;
            ctx.fillStyle = `rgba(196, 128, 66, ${p.alpha * alphaMult})`;
            ctx.beginPath();
            ctx.ellipse(px, py, p.r * 0.7, p.r * 0.3, -0.25, 0, Math.PI * 2);
            ctx.fill();
          }
          const badgeText = state.sandstorm.mitigated ? "RELIEF GUIDES ACTIVE" : "SANDSTORM DELAY";
          ctx.font = '700 10px "SpaceMono", monospace';
          const tw = ctx.measureText(badgeText).width + 14;
          ctx.fillStyle = state.sandstorm.mitigated ? "#2E7D6B" : "#9E3D22";
          this.roundRect(ctx, mx - tw / 2, my - 11, tw, 20, 6);
          ctx.fill();
          ctx.fillStyle = "#FDF6E7";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(badgeText, mx, my - 1);
          ctx.restore();
        }
      }
      const hubSize = Math.max(32, Math.min(48, w * 0.072));
      for (const hubId of HUB_ORDER) {
        const cfg = HUBS[hubId];
        const hubState = state.hubs[hubId];
        const hx = cfg.nx * w;
        const hy = cfg.ny * h;
        const selected = state.selectedHubId === hubId;
        ctx.save();
        if (selected) {
          ctx.strokeStyle = "#C89B3C";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(hx, hy, hubSize * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = cfg.role === "salt_mine" ? "rgba(46, 125, 107, 0.24)" : cfg.role === "gold_field" ? "rgba(229, 185, 78, 0.32)" : "rgba(244, 231, 206, 0.72)";
        ctx.beginPath();
        ctx.arc(hx, hy, hubSize * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(46, 30, 18, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (this.imagesReady.hub) {
          ctx.drawImage(
            this.hubImg,
            hx - hubSize * 0.48,
            hy - hubSize * 0.52,
            hubSize * 0.96,
            hubSize * 0.96
          );
        }
        if (cfg.isTollStation) {
          ctx.fillStyle = "#2E1E12";
          this.roundRect(ctx, hx + hubSize * 0.26, hy - hubSize * 0.5, 34, 15, 4);
          ctx.fill();
          ctx.fillStyle = "#E5B94E";
          ctx.font = '700 9px "SpaceMono", monospace';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(`${state.tariffRate}%`, hx + hubSize * 0.26 + 17, hy - hubSize * 0.5 + 7.5);
        }
        const label = cfg.name;
        ctx.font = '700 12px "Spectral", Georgia, serif';
        const lw = Math.max(66, ctx.measureText(label).width + 16);
        const plateY = hy + hubSize * 0.44;
        ctx.fillStyle = selected ? "#2E1E12" : "rgba(248, 238, 217, 0.94)";
        ctx.strokeStyle = selected ? "#E5B94E" : "#8C6214";
        ctx.lineWidth = 1.25;
        this.roundRect(ctx, hx - lw / 2, plateY, lw, 20, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = selected ? "#F8EED9" : "#2E1E12";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, hx, plateY + 10);
        const barW = lw - 10;
        const bx = hx - barW / 2;
        const by = plateY + 22;
        const goldFrac = Math.min(1, hubState.goldStock / 380);
        const saltFrac = Math.min(1, hubState.saltStock / 380);
        ctx.fillStyle = "rgba(46, 30, 18, 0.25)";
        ctx.fillRect(bx, by, barW, 3);
        ctx.fillStyle = "#C89B3C";
        ctx.fillRect(bx, by, barW * goldFrac, 3);
        ctx.fillStyle = "rgba(46, 30, 18, 0.25)";
        ctx.fillRect(bx, by + 4, barW, 3);
        ctx.fillStyle = "#2E7D6B";
        ctx.fillRect(bx, by + 4, barW * saltFrac, 3);
        ctx.restore();
      }
      for (const pop of this.pops) {
        const alpha = Math.max(0, 1 - pop.life / pop.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '700 12px "SpaceMono", monospace';
        const tw = ctx.measureText(pop.text).width + 12;
        const px = pop.x * w;
        const py = pop.y * h;
        ctx.fillStyle = "rgba(248, 238, 217, 0.92)";
        this.roundRect(ctx, px - tw / 2, py - 10, tw, 20, 6);
        ctx.fill();
        ctx.fillStyle = pop.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(pop.text, px, py);
        ctx.restore();
      }
      ctx.restore();
    }
    roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
  };

  // src/simulation.ts
  var MAX_CYCLES = 18;
  var EMERGENCY_RESERVE_COST = 120;
  var HAJJ_REQUIREMENTS = [450, 600, 750];
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function round1(v) {
    return Math.round(v * 10) / 10;
  }
  function round2(v) {
    return Math.round(v * 100) / 100;
  }
  function getInflationZone(inflation) {
    if (inflation >= 30) return "critical";
    if (inflation >= 20) return "danger";
    if (inflation >= 10) return "warning";
    return "safe";
  }
  function createInitialHubs() {
    return {
      taghaza: { id: "taghaza", goldStock: 110, saltStock: 320, caravansThisCycle: 6 },
      timbuktu: { id: "timbuktu", goldStock: 210, saltStock: 230, caravansThisCycle: 10 },
      gao: { id: "gao", goldStock: 185, saltStock: 190, caravansThisCycle: 8 },
      bambuk: { id: "bambuk", goldStock: 340, saltStock: 120, caravansThisCycle: 7 },
      niani: { id: "niani", goldStock: 280, saltStock: 220, caravansThisCycle: 11 }
    };
  }
  function createInitialState(bestScore = 0, showTutorial = true) {
    return {
      screen: "title",
      paused: false,
      autoAdvance: false,
      cycle: 1,
      maxCycles: MAX_CYCLES,
      year: 1,
      seasonIndex: 0,
      seasonName: SEASONS[0],
      bullion: 1200,
      inflation: 4,
      goldSaltRatio: 1,
      diplomacy: 58,
      caravanVolume: 24,
      score: 0,
      bestScore,
      tariffRate: 8,
      exchangePolicy: "balanced",
      gradualReleaseEnabled: false,
      gradualReleaseRate: 90,
      hubs: createInitialHubs(),
      selectedHubId: null,
      sandstorm: {
        active: false,
        routeId: null,
        routeLabel: "",
        cyclesRemaining: 0,
        mitigated: false
      },
      hajj: {
        nextCycle: 6,
        requiredGold: HAJJ_REQUIREMENTS[0],
        fundedGold: 0,
        completedCount: 0,
        lastResult: "none"
      },
      history: [
        {
          cycle: 1,
          inflation: 4,
          ratio: 1,
          bullion: 1200,
          caravanVolume: 24
        }
      ],
      lastReport: {
        cycle: 1,
        seasonName: SEASONS[0],
        tollRevenue: 0,
        exchangeNetGold: 0,
        gradualReleased: 0,
        emergencySpent: 0,
        inflationDelta: 0,
        summary: "Caravans are loaded at Taghaza and Bambuk. Set your policies and advance the first trade cycle."
      },
      tutorialActive: showTutorial,
      tutorialStepIndex: 0,
      seenPopups: [],
      activePopup: null,
      glossaryOpen: false,
      outcome: "none",
      outcomeTitle: "",
      outcomeSummary: "",
      lives: 3
    };
  }
  function estimateCaravanVolume(tariffRate, sandstormActive, sandstormMitigated) {
    const tariffFactor = clamp(1.24 - tariffRate * 0.032, 0.35, 1.18);
    const baseVolume = 25 * tariffFactor;
    const stormPenalty = sandstormActive && !sandstormMitigated ? 0.45 : 1;
    return Math.max(4, Math.round(baseVolume * stormPenalty));
  }
  function estimateTollRevenue(tariffRate, caravanVolume) {
    return Math.round(caravanVolume * 18 * (tariffRate / 100) * 3.1);
  }
  function computeScore(state) {
    const bullionScore = Math.min(1800, Math.round(state.bullion * 0.65));
    const stabilityScore = Math.round(Math.max(0, 30 - state.inflation) * 42);
    const diplomacyScore = Math.round(state.diplomacy * 16);
    const cycleBonus = (state.cycle - 1) * 55;
    return Math.max(0, bullionScore + stabilityScore + diplomacyScore + cycleBonus);
  }
  function setTariff(state, rate) {
    state.tariffRate = clamp(Math.round(rate), 2, 25);
    state.caravanVolume = estimateCaravanVolume(
      state.tariffRate,
      state.sandstorm.active,
      state.sandstorm.mitigated
    );
  }
  function setExchangePolicy(state, policy) {
    state.exchangePolicy = policy;
  }
  function setGradualRelease(state, enabled, rate) {
    state.gradualReleaseEnabled = enabled;
    if (rate !== void 0) {
      state.gradualReleaseRate = clamp(rate, 60, 140);
    }
  }
  function deployEmergencyReserves(state) {
    if (!state.sandstorm.active) {
      return { ok: false, message: "All caravan routes are currently clear." };
    }
    if (state.sandstorm.mitigated) {
      return { ok: false, message: "Relief caravans are already deployed!" };
    }
    if (state.bullion < EMERGENCY_RESERVE_COST) {
      return {
        ok: false,
        message: `Need ${EMERGENCY_RESERVE_COST} Mithqals to dispatch relief caravans.`
      };
    }
    state.bullion -= EMERGENCY_RESERVE_COST;
    state.sandstorm.mitigated = true;
    state.caravanVolume = estimateCaravanVolume(
      state.tariffRate,
      state.sandstorm.active,
      true
    );
    state.diplomacy = clamp(state.diplomacy + 4, 0, 100);
    state.inflation = round1(Math.max(1.5, state.inflation - 1.2));
    state.lastReport = {
      ...state.lastReport,
      emergencySpent: state.lastReport.emergencySpent + EMERGENCY_RESERVE_COST,
      summary: `Emergency guides & relief camels cleared ${state.sandstorm.routeLabel}! Salt flow restored.`
    };
    state.score = computeScore(state);
    return {
      ok: true,
      message: "Relief caravans dispatched! Route stabilized."
    };
  }
  function triggerPopupOnce(state, popup) {
    if (state.seenPopups.includes(popup.id)) return;
    state.seenPopups.push(popup.id);
    state.activePopup = popup;
    state.autoAdvance = false;
  }
  function pickSandstormRoute(cycle) {
    const stormRoutes = [
      "taghaza_timbuktu",
      "timbuktu_gao",
      "timbuktu_niani"
    ];
    return stormRoutes[cycle % stormRoutes.length];
  }
  function advanceCycle(state) {
    if (state.screen !== "playing" || state.outcome !== "none") {
      return {
        sandstormTriggered: false,
        hajjOccurred: false,
        inflationWarning: false,
        gameEnded: false
      };
    }
    const prevInflation = state.inflation;
    let sandstormTriggered = false;
    let hajjOccurred = false;
    let inflationWarning = false;
    const volume = estimateCaravanVolume(
      state.tariffRate,
      state.sandstorm.active,
      state.sandstorm.mitigated
    );
    state.caravanVolume = volume;
    const tollRevenue = estimateTollRevenue(state.tariffRate, volume);
    let exchangeNetGold = 0;
    let saltFlowBonus = 0;
    let inflationPolicyEffect = 0;
    let ratioTargetShift = 0;
    if (state.exchangePolicy === "conserve_gold") {
      exchangeNetGold = 45;
      saltFlowBonus = -18;
      inflationPolicyEffect = -1.1;
      ratioTargetShift = -0.07;
    } else if (state.exchangePolicy === "subsidize_salt") {
      exchangeNetGold = -55;
      saltFlowBonus = 36;
      inflationPolicyEffect = -1.7;
      ratioTargetShift = -0.1;
    } else {
      exchangeNetGold = 15;
      saltFlowBonus = 8;
      inflationPolicyEffect = -0.4;
      ratioTargetShift = 0;
    }
    let gradualReleased = 0;
    let gradualInflationBump = 0;
    const remainingHajjNeed = Math.max(
      0,
      state.hajj.requiredGold - state.hajj.fundedGold
    );
    if (state.gradualReleaseEnabled && remainingHajjNeed > 0) {
      gradualReleased = Math.min(
        state.gradualReleaseRate,
        remainingHajjNeed,
        Math.max(0, state.bullion + tollRevenue + exchangeNetGold - 60)
      );
      if (gradualReleased > 0) {
        state.hajj.fundedGold += gradualReleased;
        gradualInflationBump = gradualReleased / 100 * 0.85;
        state.diplomacy = clamp(state.diplomacy + 2, 0, 100);
      }
    }
    const royalUpkeep = 65;
    state.bullion = Math.round(
      state.bullion + tollRevenue + exchangeNetGold - gradualReleased - royalUpkeep
    );
    const stormPenalty = state.sandstorm.active && !state.sandstorm.mitigated ? 0.52 : 1;
    const saltDelivered = Math.round((volume * 10 + saltFlowBonus) * stormPenalty);
    const goldDelivered = Math.round(volume * 9.5 + gradualReleased * 0.45);
    state.hubs.taghaza.saltStock = clamp(
      state.hubs.taghaza.saltStock + 24 - Math.round(volume * 0.7),
      90,
      420
    );
    state.hubs.bambuk.goldStock = clamp(
      state.hubs.bambuk.goldStock + 22 - Math.round(volume * 0.6),
      90,
      420
    );
    state.hubs.timbuktu.saltStock = clamp(
      Math.round(state.hubs.timbuktu.saltStock * 0.75 + saltDelivered * 0.35),
      40,
      380
    );
    state.hubs.timbuktu.goldStock = clamp(
      Math.round(state.hubs.timbuktu.goldStock * 0.75 + goldDelivered * 0.32),
      40,
      380
    );
    state.hubs.gao.saltStock = clamp(
      Math.round(state.hubs.gao.saltStock * 0.75 + saltDelivered * 0.28),
      40,
      380
    );
    state.hubs.gao.goldStock = clamp(
      Math.round(state.hubs.gao.goldStock * 0.75 + goldDelivered * 0.38),
      40,
      380
    );
    state.hubs.niani.saltStock = clamp(
      Math.round(state.hubs.niani.saltStock * 0.75 + saltDelivered * 0.34),
      40,
      380
    );
    state.hubs.niani.goldStock = clamp(
      Math.round(state.hubs.niani.goldStock * 0.75 + goldDelivered * 0.36),
      40,
      380
    );
    const hubScale = volume / 24;
    state.hubs.taghaza.caravansThisCycle = Math.max(2, Math.round(6 * hubScale));
    state.hubs.timbuktu.caravansThisCycle = Math.max(3, Math.round(10 * hubScale));
    state.hubs.gao.caravansThisCycle = Math.max(2, Math.round(8 * hubScale));
    state.hubs.bambuk.caravansThisCycle = Math.max(2, Math.round(7 * hubScale));
    state.hubs.niani.caravansThisCycle = Math.max(3, Math.round(11 * hubScale));
    const totalMarketGold = state.hubs.timbuktu.goldStock + state.hubs.gao.goldStock + state.hubs.niani.goldStock;
    const totalMarketSalt = Math.max(
      120,
      state.hubs.timbuktu.saltStock + state.hubs.gao.saltStock + state.hubs.niani.saltStock
    );
    const rawRatio = totalMarketGold / totalMarketSalt + ratioTargetShift;
    state.goldSaltRatio = round2(
      clamp(state.goldSaltRatio * 0.45 + rawRatio * 0.55, 0.55, 1.85)
    );
    const tariffInflationPush = state.tariffRate > 12 ? (state.tariffRate - 12) * 0.32 : -0.2;
    const stormInflationPush = state.sandstorm.active && !state.sandstorm.mitigated ? 3.8 : 0;
    const ratioInflationPush = state.goldSaltRatio > 1.12 ? (state.goldSaltRatio - 1.12) * 5 : -0.35;
    let naturalCooling = state.inflation > 5.5 ? -0.65 : 0;
    let inflationDelta = tariffInflationPush + stormInflationPush + ratioInflationPush + gradualInflationBump + inflationPolicyEffect + naturalCooling;
    if (state.tariffRate <= 11 && stormPenalty === 1) {
      state.diplomacy = clamp(state.diplomacy + 1.5, 0, 100);
    } else if (state.tariffRate >= 18) {
      state.diplomacy = clamp(state.diplomacy - 3, 0, 100);
    }
    let summary = `Collected ${tollRevenue} Mithqals in oasis tolls (${volume} caravans).`;
    const isHajjCycle = state.cycle === state.hajj.nextCycle;
    if (isHajjCycle) {
      hajjOccurred = true;
      const shortfall = Math.max(
        0,
        state.hajj.requiredGold - state.hajj.fundedGold
      );
      const fundedPct = state.hajj.requiredGold > 0 ? state.hajj.fundedGold / state.hajj.requiredGold : 1;
      if (shortfall > 0) {
        state.bullion -= shortfall;
        const lumpSumSpike = shortfall / 100 * 3.1;
        inflationDelta += lumpSumSpike;
        state.goldSaltRatio = round2(
          clamp(state.goldSaltRatio + shortfall / 1200, 0.55, 1.95)
        );
      }
      if (fundedPct >= 0.85) {
        state.hajj.lastResult = "gradual_success";
        state.diplomacy = clamp(state.diplomacy + 14, 0, 100);
        summary = `Annual Hajj celebrated! Your Gradual Release funded ${Math.round(
          fundedPct * 100
        )}% smoothly\u2014Diplomacy soared!`;
      } else if (fundedPct >= 0.4) {
        state.hajj.lastResult = "partial_spike";
        state.diplomacy = clamp(state.diplomacy + 5, 0, 100);
        summary = `Hajj completed, but releasing ${shortfall} Mithqals at once caused an inflation jump!`;
      } else {
        state.hajj.lastResult = "lump_sum_spike";
        state.diplomacy = clamp(state.diplomacy - 6, 0, 100);
        summary = `Lump-sum Hajj dump of ${shortfall} Mithqals flooded foreign markets and spiked inflation!`;
      }
      state.hajj.completedCount += 1;
      const nextIdx = Math.min(
        HAJJ_REQUIREMENTS.length - 1,
        state.hajj.completedCount
      );
      state.hajj.nextCycle = state.cycle + 6;
      state.hajj.requiredGold = HAJJ_REQUIREMENTS[nextIdx];
      state.hajj.fundedGold = 0;
      triggerPopupOnce(state, {
        id: "hajj_first",
        badge: "Annual Hajj Pilgrimage",
        title: state.hajj.lastResult === "gradual_success" ? "A Masterpiece of Hajj Diplomacy!" : "The Hajj Gold Flood!",
        body: state.hajj.lastResult === "gradual_success" ? "Because you used Gradual Release ahead of the pilgrimage, Cairo and Saharan markets absorbed Mali\u2019s gold smoothly without wild price spikes." : `Releasing ${shortfall} Mithqals all at once flooded foreign markets with gold dust\u2014causing prices to jump! Enable Gradual Release early before the next Hajj on Cycle ${state.hajj.nextCycle}.`,
        tip: "Rule of thumb: Start Gradual Release 4\u20135 cycles before each Hajj so your fund reaches 100% smoothly.",
        realWorld: "Historical Fact: During Mansa Musa\u2019s famous 1324\u20131325 pilgrimage, his generous lump-sum gold gifts in Cairo lowered the value of gold across Egypt for more than ten years!",
        actionLabel: "Continue Governing",
        actionType: "acknowledge"
      });
    }
    state.inflation = round1(clamp(state.inflation + inflationDelta, 1, 38));
    const actualInflationDelta = round1(state.inflation - prevInflation);
    if (state.inflation >= 24) state.lives = 1;
    else if (state.inflation >= 15) state.lives = 2;
    else state.lives = 3;
    let gameEnded = false;
    if (state.inflation >= 30) {
      state.outcome = "hyperinflation";
      state.screen = "gameover";
      state.autoAdvance = false;
      state.lives = 0;
      state.outcomeTitle = "Hyperinflation Crisis!";
      state.outcomeSummary = "Prices climbed past 30% because too much gold flooded markets or salt routes stayed blocked too long. Next time, use Gradual Release before the Hajj and deploy Emergency Reserves during sandstorms!";
      gameEnded = true;
    } else if (state.bullion <= 0) {
      state.bullion = 0;
      state.outcome = "bankruptcy";
      state.screen = "gameover";
      state.autoAdvance = false;
      state.lives = 0;
      state.outcomeTitle = "Royal Treasury Depleted!";
      state.outcomeSummary = "The Mansa\u2019s bullion vault ran dry! Keep your Oasis Toll Tariff around 7%\u201311% so caravans generate steady revenue, and avoid overspending before building reserves.";
      gameEnded = true;
    } else if (state.cycle >= state.maxCycles) {
      state.outcome = "victory";
      state.screen = "gameover";
      state.autoAdvance = false;
      state.outcomeTitle = "Golden Age of Mali Secured!";
      state.outcomeSummary = `You guided the Mali Empire through all ${state.maxCycles} trade cycles with ${state.inflation.toFixed(
        1
      )}% inflation, ${state.bullion.toLocaleString()} Mithqals in royal bullion, and ${Math.round(
        state.diplomacy
      )}/100 Hajj Diplomacy!`;
      gameEnded = true;
    }
    if (!gameEnded) {
      state.cycle += 1;
      state.year = Math.floor((state.cycle - 1) / 6) + 1;
      state.seasonIndex = (state.cycle - 1) % SEASONS.length;
      state.seasonName = SEASONS[state.seasonIndex];
      if (state.sandstorm.active) {
        state.sandstorm.cyclesRemaining -= 1;
        if (state.sandstorm.cyclesRemaining <= 0) {
          state.sandstorm = {
            active: false,
            routeId: null,
            routeLabel: "",
            cyclesRemaining: 0,
            mitigated: false
          };
        }
      }
      const shouldStorm = !state.sandstorm.active && (state.cycle === 3 || state.cycle === 8 || state.cycle === 14);
      if (shouldStorm) {
        const routeId = pickSandstormRoute(state.cycle);
        const routeCfg = ROUTES.find((r) => r.id === routeId);
        state.sandstorm = {
          active: true,
          routeId,
          routeLabel: routeCfg.label,
          cyclesRemaining: 2,
          mitigated: false
        };
        sandstormTriggered = true;
        summary = `Sudden Sandstorm on ${routeCfg.label}! Caravans delayed\u2014consider Emergency Reserves.`;
        triggerPopupOnce(state, {
          id: "sandstorm_intro",
          badge: "New Event \xB7 Supply Shock",
          title: "Sudden Saharan Sandstorm!",
          body: `A fierce dust storm has struck the ${routeCfg.label}, delaying caravans and cutting rock salt deliveries in half. If left unaddressed, salt shortages will push inflation upward!`,
          tip: `Click "Deploy Emergency Reserves" (${EMERGENCY_RESERVE_COST} Mithqals) to send desert guides & relief camels and restore trade immediately.`,
          realWorld: 'In real economics, weather disasters that suddenly reduce supply are called "Supply Shocks." Emergency reserves help communities keep essential goods flowing.',
          actionLabel: "Deploy Relief Now (-120M)",
          actionType: "deploy_emergency"
        });
      }
      if (state.cycle === 2 && !state.activePopup) {
        triggerPopupOnce(state, {
          id: "gradual_release_intro",
          badge: "New Policy \xB7 Hajj Planning",
          title: "Meet the Gradual Release Strategy",
          body: `The Annual Hajj Pilgrimage arrives on Cycle 6 and needs ${state.hajj.requiredGold} Mithqals of gold. Dumping all that gold at once floods foreign markets and spikes inflation!`,
          tip: 'Turn ON "Gradual Release" now to slowly inject 90 Mithqals per cycle. Markets absorb it calmly, and your Hajj Fund fills up safely.',
          realWorld: "Modern central banks and treasuries spread large spending over time for the exact same reason: steady release keeps prices predictable.",
          actionLabel: "Enable Gradual Release",
          actionType: "enable_gradual"
        });
      }
      if (state.inflation >= 12 && !state.activePopup) {
        inflationWarning = true;
        triggerPopupOnce(state, {
          id: "inflation_warning",
          badge: "Treasury Alert \xB7 Inflation Rising",
          title: "Watch the Inflation Meter!",
          body: `Inflation has reached ${state.inflation.toFixed(
            1
          )}%. When inflation climbs past 20%, markets grow unstable\u2014and hitting 30% triggers Hyperinflation!`,
          tip: 'To cool inflation: keep Oasis Tariffs near 7%\u201310%, switch Exchange Policy to "Subsidize Salt" or "Conserve Gold", and deploy relief during sandstorms.',
          realWorld: "Inflation happens when money grows faster than goods. Increasing the supply of goods (like salt) or slowing gold release helps bring prices back down.",
          actionLabel: "Got It, Warden",
          actionType: "acknowledge"
        });
      }
    }
    state.score = computeScore(state);
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
    }
    state.lastReport = {
      cycle: state.cycle,
      seasonName: state.seasonName,
      tollRevenue,
      exchangeNetGold,
      gradualReleased,
      emergencySpent: 0,
      inflationDelta: actualInflationDelta,
      summary
    };
    state.history.push({
      cycle: state.cycle,
      inflation: state.inflation,
      ratio: state.goldSaltRatio,
      bullion: state.bullion,
      caravanVolume: volume
    });
    if (state.history.length > 18) {
      state.history.shift();
    }
    return {
      sandstormTriggered,
      hajjOccurred,
      inflationWarning,
      gameEnded
    };
  }

  // src/chartsCanvas.ts
  function setupCanvas(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(140, Math.round(rect.width));
    const h = Math.max(70, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h, dpr };
  }
  function renderInflationChart(canvas, history) {
    const setup = setupCanvas(canvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    const padL = 32;
    const padR = 10;
    const padT = 8;
    const padB = 18;
    const plotW = Math.max(40, w - padL - padR);
    const plotH = Math.max(30, h - padT - padB);
    const maxY = 30;
    const yFor = (val) => padT + plotH - Math.max(0, Math.min(maxY, val)) / maxY * plotH;
    ctx.fillStyle = "rgba(46, 125, 107, 0.12)";
    ctx.fillRect(padL, yFor(10), plotW, yFor(0) - yFor(10));
    ctx.fillStyle = "rgba(200, 155, 60, 0.14)";
    ctx.fillRect(padL, yFor(20), plotW, yFor(10) - yFor(20));
    ctx.fillStyle = "rgba(184, 93, 59, 0.16)";
    ctx.fillRect(padL, yFor(30), plotW, yFor(20) - yFor(30));
    ctx.font = '700 9px "SpaceMono", monospace';
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    [0, 10, 20, 30].forEach((tick) => {
      const y = yFor(tick);
      ctx.strokeStyle = tick === 20 ? "rgba(184, 93, 59, 0.45)" : "rgba(46, 30, 18, 0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();
      ctx.fillStyle = tick >= 20 ? "#9E3D22" : "#5C432D";
      ctx.fillText(`${tick}%`, padL - 4, y);
    });
    if (history.length > 0) {
      const pts = history.map((pt, i) => {
        const denom = Math.max(1, history.length - 1);
        const x = history.length === 1 ? padL + plotW * 0.5 : padL + i / denom * plotW;
        return { x, y: yFor(pt.inflation), val: pt.inflation, cycle: pt.cycle };
      });
      if (pts.length > 1) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, yFor(0));
        pts.forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.lineTo(pts[pts.length - 1].x, yFor(0));
        ctx.closePath();
        ctx.fillStyle = "rgba(184, 93, 59, 0.18)";
        ctx.fill();
      }
      ctx.beginPath();
      pts.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "#B85D3B";
      ctx.lineWidth = 2.2;
      ctx.stroke();
      pts.forEach((p, idx) => {
        const isLast = idx === pts.length - 1;
        ctx.fillStyle = p.val >= 20 ? "#9E3D22" : p.val >= 10 ? "#C89B3C" : "#2E7D6B";
        ctx.beginPath();
        ctx.arc(p.x, p.y, isLast ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "#5C432D";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(`C${history[0].cycle}`, padL, padT + plotH + 4);
      ctx.textAlign = "right";
      ctx.fillText(
        `C${history[history.length - 1].cycle}`,
        padL + plotW,
        padT + plotH + 4
      );
    }
    ctx.restore();
  }
  function renderRatioChart(canvas, history) {
    const setup = setupCanvas(canvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    const padL = 34;
    const padR = 10;
    const padT = 8;
    const padB = 18;
    const plotW = Math.max(40, w - padL - padR);
    const plotH = Math.max(30, h - padT - padB);
    const minY = 0.5;
    const maxY = 1.7;
    const yFor = (val) => padT + plotH - (Math.max(minY, Math.min(maxY, val)) - minY) / (maxY - minY) * plotH;
    ctx.fillStyle = "rgba(46, 125, 107, 0.13)";
    ctx.fillRect(padL, yFor(1.15), plotW, yFor(0.85) - yFor(1.15));
    ctx.save();
    ctx.strokeStyle = "rgba(46, 125, 107, 0.65)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, yFor(1));
    ctx.lineTo(padL + plotW, yFor(1));
    ctx.stroke();
    ctx.restore();
    ctx.font = '700 9px "SpaceMono", monospace';
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    [0.6, 1, 1.4].forEach((tick) => {
      const y = yFor(tick);
      ctx.fillStyle = tick === 1 ? "#2E7D6B" : "#5C432D";
      ctx.fillText(tick.toFixed(1), padL - 4, y);
    });
    if (history.length > 0) {
      const pts = history.map((pt, i) => {
        const denom = Math.max(1, history.length - 1);
        const x = history.length === 1 ? padL + plotW * 0.5 : padL + i / denom * plotW;
        return { x, y: yFor(pt.ratio), val: pt.ratio };
      });
      ctx.beginPath();
      pts.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "#B88422";
      ctx.lineWidth = 2.2;
      ctx.stroke();
      pts.forEach((p, idx) => {
        const isLast = idx === pts.length - 1;
        ctx.fillStyle = "#8C6214";
        ctx.beginPath();
        ctx.arc(p.x, p.y, isLast ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "#5C432D";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(`C${history[0].cycle}`, padL, padT + plotH + 4);
      ctx.textAlign = "right";
      ctx.fillText(
        `C${history[history.length - 1].cycle}`,
        padL + plotW,
        padT + plotH + 4
      );
    }
    ctx.restore();
  }

  // src/ui.ts
  var LedgerUI = class {
    callbacks;
    highlightedEl = null;
    tooltipEl;
    inflationCanvas;
    ratioCanvas;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.tooltipEl = document.getElementById("term-tooltip");
      this.inflationCanvas = document.getElementById(
        "chart-inflation"
      );
      this.ratioCanvas = document.getElementById(
        "chart-ratio"
      );
      this.populateGlossary();
      this.bindEvents();
    }
    populateGlossary() {
      const list = document.getElementById("glossary-list");
      if (!list) return;
      list.innerHTML = GLOSSARY_TERMS.map(
        (t) => `
      <div class="glossary-item">
        <h4>${t.term}</h4>
        <p><strong>In short:</strong> ${t.shortDef}</p>
        <p>${t.explanation}</p>
        <div class="rw">\u{1F30D} Real-World Connection: ${t.realWorld}</div>
      </div>
    `
      ).join("");
    }
    bindEvents() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => this.callbacks.onStartGame());
      document.getElementById("btn-advance")?.addEventListener("click", () => this.callbacks.onAdvanceCycle());
      document.getElementById("btn-auto")?.addEventListener("click", () => this.callbacks.onToggleAuto());
      const tariffSlider = document.getElementById(
        "tariff-slider"
      );
      tariffSlider?.addEventListener("input", () => {
        this.callbacks.onTariffChange(Number(tariffSlider.value));
      });
      document.querySelectorAll("[data-exchange]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const policy = btn.dataset.exchange;
          this.callbacks.onExchangeChange(policy);
        });
      });
      document.getElementById("btn-gradual-toggle")?.addEventListener("click", () => this.callbacks.onGradualToggle());
      document.querySelectorAll("[data-rate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.callbacks.onGradualRateChange(Number(btn.dataset.rate));
        });
      });
      document.getElementById("btn-emergency")?.addEventListener("click", () => this.callbacks.onDeployEmergency());
      document.getElementById("btn-mute")?.addEventListener("click", () => this.callbacks.onToggleMute());
      document.getElementById("btn-glossary")?.addEventListener("click", () => this.callbacks.onToggleGlossary(true));
      document.getElementById("glossary-close-btn")?.addEventListener("click", () => this.callbacks.onToggleGlossary(false));
      document.getElementById("glossary-done-btn")?.addEventListener("click", () => this.callbacks.onToggleGlossary(false));
      document.getElementById("btn-help")?.addEventListener("click", () => this.callbacks.onReplayTutorial());
      document.getElementById("tut-prev-btn")?.addEventListener("click", () => this.callbacks.onTutorialStep(-1));
      document.getElementById("tut-next-btn")?.addEventListener("click", () => this.callbacks.onTutorialStep(1));
      document.getElementById("tut-skip-btn")?.addEventListener("click", () => this.callbacks.onTutorialSkip());
      document.getElementById("concept-action-btn")?.addEventListener("click", () => this.callbacks.onConceptAction(true));
      document.getElementById("concept-dismiss-btn")?.addEventListener("click", () => this.callbacks.onConceptAction(false));
      document.getElementById("hub-close-btn")?.addEventListener("click", () => this.callbacks.onCloseHubCallout());
      document.getElementById("btn-play-again")?.addEventListener("click", () => this.callbacks.onPlayAgain());
      document.querySelectorAll(".term-link").forEach((el) => {
        const show = (ev) => {
          ev.stopPropagation();
          const id = el.dataset.term;
          if (!id || !GLOSSARY_BY_ID[id]) return;
          this.showTermTooltip(el, id);
        };
        el.addEventListener("mouseenter", show);
        el.addEventListener("click", show);
        el.addEventListener("mouseleave", () => this.hideTermTooltip());
      });
      document.addEventListener("pointerdown", (ev) => {
        const target = ev.target;
        if (target && !target.closest(".term-link") && !target.closest("#term-tooltip")) {
          this.hideTermTooltip();
        }
      });
    }
    showTermTooltip(anchor, termId) {
      const term = GLOSSARY_BY_ID[termId];
      if (!term) return;
      document.getElementById("tip-title").textContent = term.term;
      document.getElementById("tip-body").textContent = term.shortDef;
      document.getElementById("tip-rw").textContent = `\u{1F30D} ${term.realWorld}`;
      this.tooltipEl.classList.remove("hidden");
      const rect = anchor.getBoundingClientRect();
      const tipRect = this.tooltipEl.getBoundingClientRect();
      let left = rect.left;
      let top = rect.bottom + 8;
      if (left + tipRect.width > window.innerWidth - 12) {
        left = window.innerWidth - tipRect.width - 12;
      }
      if (left < 12) left = 12;
      if (top + tipRect.height > window.innerHeight - 12) {
        top = Math.max(12, rect.top - tipRect.height - 8);
      }
      this.tooltipEl.style.left = `${left}px`;
      this.tooltipEl.style.top = `${top}px`;
    }
    hideTermTooltip() {
      this.tooltipEl.classList.add("hidden");
    }
    render(state, isMuted) {
      document.getElementById("kpi-bullion").textContent = `${state.bullion.toLocaleString()} M`;
      const infZone = getInflationZone(state.inflation);
      const infEl = document.getElementById("kpi-inflation");
      const infZoneEl = document.getElementById("kpi-inflation-zone");
      infEl.textContent = `${state.inflation.toFixed(1)}%`;
      infEl.className = `kpi-value mono ${infZone === "safe" ? "safe" : infZone === "warning" ? "warning" : "danger"}`;
      infZoneEl.textContent = infZone === "safe" ? "SAFE" : infZone === "warning" ? "CAUTION" : "DANGER";
      const barFill = document.getElementById("inflation-bar-fill");
      barFill.style.width = `${Math.min(100, state.inflation / 30 * 100)}%`;
      barFill.style.backgroundColor = infZone === "safe" ? "#2E7D6B" : infZone === "warning" ? "#E5B94E" : "#C84B31";
      document.getElementById("kpi-cycle").textContent = `C${state.cycle}/${state.maxCycles} \xB7 Yr ${state.year}`;
      const cyclesToHajj = Math.max(0, state.hajj.nextCycle - state.cycle);
      document.getElementById("kpi-hajj").textContent = cyclesToHajj === 0 ? `NOW! \xB7 ${Math.round(state.diplomacy)}/100` : `In ${cyclesToHajj} \xB7 ${Math.round(state.diplomacy)}/100`;
      document.getElementById("btn-mute").innerHTML = isMuted ? '\u266A <span class="btn-label">Muted</span>' : '\u266A <span class="btn-label">Sound</span>';
      const statusPill = document.getElementById("map-status-pill");
      if (state.sandstorm.active) {
        statusPill.className = state.sandstorm.mitigated ? "map-status-pill" : "map-status-pill storm";
        statusPill.textContent = state.sandstorm.mitigated ? `Relief Guides Active \xB7 ${state.caravanVolume} Caravans` : `\u{1F32A}\uFE0F Sandstorm! ${state.sandstorm.routeLabel}`;
      } else {
        statusPill.className = "map-status-pill";
        statusPill.textContent = `${state.seasonName} \xB7 ${state.caravanVolume} Caravans`;
      }
      const callout = document.getElementById("hub-callout");
      const mapHeaderStrip = document.querySelector(".map-header-strip");
      mapHeaderStrip?.classList.toggle("hidden", Boolean(state.selectedHubId));
      if (state.selectedHubId) {
        const cfg = HUBS[state.selectedHubId];
        const hs = state.hubs[state.selectedHubId];
        callout.classList.remove("hidden");
        document.getElementById("hub-callout-name").textContent = cfg.name;
        document.getElementById("hub-callout-sub").textContent = `${cfg.subtitle}${cfg.isTollStation ? " \xB7 Oasis Toll Station" : ""}`;
        document.getElementById("hub-callout-stocks").innerHTML = `
        <span class="stock-chip gold">Gold: ${hs.goldStock}</span>
        <span class="stock-chip salt">Salt: ${hs.saltStock}</span>
      `;
        document.getElementById("hub-callout-desc").textContent = cfg.description;
        document.getElementById("hub-callout-fact").textContent = `\u{1F4DC} ${cfg.historicalFact}`;
      } else {
        callout.classList.add("hidden");
      }
      document.getElementById("badge-ratio").textContent = `${state.goldSaltRatio.toFixed(2)} : 1`;
      const descEx = document.getElementById("desc-exchange");
      if (state.exchangePolicy === "conserve_gold") {
        descEx.textContent = "Holding gold dust in the vault saves bullion (+45M/cycle) and cools inflation.";
      } else if (state.exchangePolicy === "subsidize_salt") {
        descEx.textContent = "Subsidizing Taghaza salt (-55M/cycle) floods hubs with salt and strongly cools inflation.";
      } else {
        descEx.textContent = "Balanced 1:1 market trade keeps gold dust and rock salt flowing smoothly.";
      }
      document.querySelectorAll("[data-exchange]").forEach((btn) => {
        btn.classList.toggle(
          "active",
          btn.dataset.exchange === state.exchangePolicy
        );
      });
      const tariffSlider = document.getElementById(
        "tariff-slider"
      );
      tariffSlider.value = String(state.tariffRate);
      document.getElementById("badge-tariff").textContent = `${state.tariffRate}%`;
      const estVol = estimateCaravanVolume(
        state.tariffRate,
        state.sandstorm.active,
        state.sandstorm.mitigated
      );
      const estRev = estimateTollRevenue(state.tariffRate, estVol);
      document.getElementById("tariff-rev-preview").textContent = `Est. Revenue: +${estRev}M`;
      document.getElementById("tariff-vol-preview").textContent = `Caravans: ${estVol}/cycle`;
      const gradBtn = document.getElementById("btn-gradual-toggle");
      gradBtn.textContent = state.gradualReleaseEnabled ? "ON" : "OFF";
      gradBtn.className = `switch-btn ${state.gradualReleaseEnabled ? "on" : "off"}`;
      document.querySelectorAll("[data-rate]").forEach((btn) => {
        btn.classList.toggle(
          "active",
          Number(btn.dataset.rate) === state.gradualReleaseRate
        );
      });
      const hajjPct = Math.min(
        100,
        Math.round(state.hajj.fundedGold / state.hajj.requiredGold * 100)
      );
      document.getElementById("hajj-fund-label").textContent = `Hajj Fund: ${state.hajj.fundedGold} / ${state.hajj.requiredGold} M (${hajjPct}%)`;
      document.getElementById("hajj-cycles-label").textContent = `Due Cycle ${state.hajj.nextCycle}`;
      document.getElementById("hajj-fill").style.width = `${hajjPct}%`;
      const emBtn = document.getElementById("btn-emergency");
      const stormBadge = document.getElementById("badge-storm-status");
      if (state.sandstorm.active && !state.sandstorm.mitigated) {
        stormBadge.textContent = "STORM!";
        stormBadge.style.color = "#9E3D22";
        emBtn.disabled = state.bullion < EMERGENCY_RESERVE_COST;
        emBtn.className = "emergency-btn alert";
        emBtn.textContent = `Deploy Relief Caravans (-${EMERGENCY_RESERVE_COST}M)`;
      } else if (state.sandstorm.active && state.sandstorm.mitigated) {
        stormBadge.textContent = "RELIEF ACTIVE";
        stormBadge.style.color = "#2E7D6B";
        emBtn.disabled = true;
        emBtn.className = "emergency-btn mitigated";
        emBtn.textContent = "\u2713 Relief Caravans Guiding Route";
      } else {
        stormBadge.textContent = "CLEAR";
        stormBadge.style.color = "#2E7D6B";
        emBtn.disabled = true;
        emBtn.className = "emergency-btn";
        emBtn.textContent = "All Saharan Routes Clear";
      }
      const autoBtn = document.getElementById("btn-auto");
      autoBtn.textContent = state.autoAdvance ? "AUTO: ON" : "AUTO: OFF";
      autoBtn.classList.toggle("active", state.autoAdvance);
      const advBtn = document.getElementById("btn-advance");
      advBtn.textContent = state.cycle === state.hajj.nextCycle ? "Launch Annual Hajj Cycle \u2192" : `Advance to Cycle ${Math.min(state.maxCycles, state.cycle + 1)} \u2192`;
      document.getElementById("cycle-ticker").textContent = state.lastReport.summary;
      document.getElementById("chart-inflation-now").textContent = `${state.inflation.toFixed(1)}%`;
      document.getElementById("chart-ratio-now").textContent = `${state.goldSaltRatio.toFixed(2)} : 1`;
      renderInflationChart(this.inflationCanvas, state.history);
      renderRatioChart(this.ratioCanvas, state.history);
      document.getElementById("app").classList.toggle("title-mode", state.screen === "title");
      document.getElementById("title-overlay").classList.toggle("hidden", state.screen !== "title");
      this.renderTutorial(state);
      this.renderConceptPopup(state);
      document.getElementById("glossary-overlay").classList.toggle("hidden", !state.glossaryOpen);
      this.renderGameOver(state);
    }
    renderTutorial(state) {
      const pop = document.getElementById("tutorial-popover");
      const shouldShow = state.screen === "playing" && state.tutorialActive && !state.activePopup && !state.glossaryOpen;
      if (this.highlightedEl) {
        this.highlightedEl.classList.remove("tutorial-highlight");
        this.highlightedEl = null;
      }
      if (!shouldShow) {
        pop.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[Math.min(TUTORIAL_STEPS.length - 1, Math.max(0, state.tutorialStepIndex))];
      pop.classList.remove("hidden");
      document.getElementById("tut-step-tag").textContent = `WARDEN GUIDE \xB7 STEP ${state.tutorialStepIndex + 1} OF ${TUTORIAL_STEPS.length}`;
      document.getElementById("tut-title").textContent = step.title;
      document.getElementById("tut-body").textContent = step.body;
      document.getElementById("tut-hint").textContent = step.hint;
      const prevBtn = document.getElementById("tut-prev-btn");
      prevBtn.style.visibility = state.tutorialStepIndex === 0 ? "hidden" : "visible";
      const nextBtn = document.getElementById("tut-next-btn");
      nextBtn.textContent = state.tutorialStepIndex === TUTORIAL_STEPS.length - 1 ? "Start Governing \u2713" : "Next \u2192";
      if (step.targetSelector) {
        const target = document.querySelector(step.targetSelector);
        if (target) {
          target.classList.add("tutorial-highlight");
          this.highlightedEl = target;
        }
      }
    }
    renderConceptPopup(state) {
      const overlay = document.getElementById("concept-overlay");
      const popup = state.activePopup;
      if (!popup || state.screen !== "playing") {
        overlay.classList.add("hidden");
        return;
      }
      overlay.classList.remove("hidden");
      document.getElementById("concept-badge").textContent = popup.badge;
      document.getElementById("concept-title").textContent = popup.title;
      document.getElementById("concept-body").textContent = popup.body;
      document.getElementById("concept-tip").textContent = `\u{1F4A1} ${popup.tip}`;
      document.getElementById("concept-rw").textContent = `\u{1F30D} ${popup.realWorld}`;
      const actionBtn = document.getElementById("concept-action-btn");
      const dismissBtn = document.getElementById("concept-dismiss-btn");
      actionBtn.textContent = popup.actionLabel ?? "Understood";
      dismissBtn.style.display = popup.actionType && popup.actionType !== "acknowledge" ? "inline-block" : "none";
    }
    renderGameOver(state) {
      const overlay = document.getElementById("gameover-overlay");
      if (state.screen !== "gameover") {
        overlay.classList.add("hidden");
        return;
      }
      overlay.classList.remove("hidden");
      document.getElementById("gameover-eyebrow").textContent = state.outcome === "victory" ? "Royal Commendation \xB7 18 Cycles Complete" : "Treasury Debrief";
      document.getElementById("gameover-title").textContent = state.outcomeTitle;
      document.getElementById("gameover-summary").textContent = state.outcomeSummary;
      document.getElementById("gameover-stats").innerHTML = `
      <div class="debrief-stat">
        <div class="debrief-stat-label">Final Score</div>
        <div class="debrief-stat-val">${state.score.toLocaleString()}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Best Score</div>
        <div class="debrief-stat-val">${state.bestScore.toLocaleString()}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Final Inflation</div>
        <div class="debrief-stat-val">${state.inflation.toFixed(1)}%</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Hajj Diplomacy</div>
        <div class="debrief-stat-val">${Math.round(state.diplomacy)}/100</div>
      </div>
    `;
    }
  };

  // src/main.ts
  var AUTO_ADVANCE_INTERVAL_SEC = 4.5;
  var BEST_SCORE_KEY = "gold_salt_best_score";
  var GoldSaltLedgerApp = class {
    state;
    audio;
    map;
    ui;
    autoTimer = 0;
    lastFrameMs = 0;
    constructor() {
      this.state = createInitialState(0, true);
      this.audio = new LedgerAudio();
      const mapCanvas = document.getElementById("map-canvas");
      this.map = new SaharaMapCanvas(
        mapCanvas,
        (hubId) => this.handleSelectHub(hubId)
      );
      this.ui = new LedgerUI({
        onStartGame: () => this.startGame(),
        onAdvanceCycle: () => this.handleAdvanceCycle(),
        onToggleAuto: () => this.handleToggleAuto(),
        onTariffChange: (rate) => this.handleTariffChange(rate),
        onExchangeChange: (policy) => this.handleExchangeChange(policy),
        onGradualToggle: () => this.handleGradualToggle(),
        onGradualRateChange: (rate) => this.handleGradualRateChange(rate),
        onDeployEmergency: () => this.handleDeployEmergency(),
        onToggleMute: () => this.handleToggleMute(),
        onToggleGlossary: (open) => this.handleToggleGlossary(open),
        onReplayTutorial: () => this.handleReplayTutorial(),
        onTutorialStep: (delta) => this.handleTutorialStep(delta),
        onTutorialSkip: () => this.handleTutorialSkip(),
        onConceptAction: (runAction) => this.handleConceptAction(runAction),
        onCloseHubCallout: () => this.handleSelectHub(null),
        onPlayAgain: () => this.handlePlayAgain()
      });
      this.registerWindowHandle();
      this.bindKeyboard();
      this.bindResize();
      void this.bootstrap();
    }
    async bootstrap() {
      await this.audio.init();
      const savedBest = await loadState(BEST_SCORE_KEY, 0);
      if (Number.isFinite(savedBest) && savedBest > this.state.bestScore) {
        this.state.bestScore = savedBest;
      }
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
        }
      }
      this.map.resize();
      this.renderAll();
      this.lastFrameMs = performance.now();
      requestAnimationFrame((now) => this.loop(now));
    }
    bindResize() {
      const onResize = () => {
        this.map.resize();
        this.ui.render(this.state, this.audio.isMuted());
      };
      window.addEventListener("resize", onResize);
    }
    bindKeyboard() {
      window.addEventListener("keydown", (ev) => {
        if (ev.key === "m" || ev.key === "M") {
          this.handleToggleMute();
          return;
        }
        if (ev.key === "g" || ev.key === "G") {
          if (this.state.screen === "playing") {
            this.handleToggleGlossary(!this.state.glossaryOpen);
          }
          return;
        }
        if (ev.key === "Escape") {
          if (this.state.glossaryOpen) {
            this.handleToggleGlossary(false);
          } else if (this.state.selectedHubId) {
            this.handleSelectHub(null);
          }
          return;
        }
        if (ev.key === " " || ev.key === "Enter") {
          if (this.state.screen === "title") {
            ev.preventDefault();
            this.startGame();
          } else if (this.state.screen === "playing" && !this.state.tutorialActive && !this.state.activePopup && !this.state.glossaryOpen) {
            const activeTag = document.activeElement?.tagName;
            if (activeTag !== "BUTTON" && activeTag !== "INPUT") {
              ev.preventDefault();
              this.handleAdvanceCycle();
            }
          }
        }
      });
    }
    registerWindowHandle() {
      window.game = {
        state: this.buildPublicState(),
        sim: (seconds) => this.simulateSeconds(seconds),
        pause: () => {
          this.state.paused = true;
        },
        resume: () => {
          this.state.paused = false;
        },
        start: () => this.startGame(),
        advanceCycle: () => this.handleAdvanceCycle(),
        skipTutorial: () => this.handleTutorialSkip()
      };
    }
    buildPublicState() {
      return {
        screen: this.state.screen,
        score: this.state.score,
        lives: this.state.lives,
        cycle: this.state.cycle,
        bullion: this.state.bullion,
        inflation: this.state.inflation,
        goldSaltRatio: this.state.goldSaltRatio,
        diplomacy: Math.round(this.state.diplomacy),
        tariffRate: this.state.tariffRate,
        gradualReleaseEnabled: this.state.gradualReleaseEnabled,
        sandstormActive: this.state.sandstorm.active,
        tutorialActive: this.state.tutorialActive,
        outcome: this.state.outcome,
        player: {
          role: "Chief Treasury Warden",
          hub: this.state.selectedHubId
        }
      };
    }
    syncPublicState() {
      if (window.game) {
        window.game.state = this.buildPublicState();
      }
    }
    startGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playCelebration();
      if (this.state.screen === "title") {
        this.state.screen = "playing";
        this.renderAll();
      }
    }
    handlePlayAgain() {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      const best = this.state.bestScore;
      this.state = createInitialState(best, false);
      this.state.screen = "playing";
      this.autoTimer = 0;
      this.renderAll();
    }
    handleAdvanceCycle() {
      if (this.state.screen !== "playing") return;
      if (this.state.tutorialActive) {
        this.state.tutorialActive = false;
      }
      this.audio.unlockAndStartBgm();
      const result = advanceCycle(this.state);
      this.autoTimer = 0;
      this.map.spawnCycleBurst(this.state);
      if (result.gameEnded) {
        if (this.state.outcome === "victory") {
          this.audio.playCelebration();
        } else {
          this.audio.playWarning();
        }
        void saveState(BEST_SCORE_KEY, this.state.bestScore);
      } else if (result.sandstormTriggered) {
        this.audio.playSandstorm();
      } else if (result.hajjOccurred) {
        if (this.state.hajj.lastResult === "gradual_success") {
          this.audio.playCelebration();
        } else {
          this.audio.playWarning();
        }
      } else if (result.inflationWarning) {
        this.audio.playWarning();
      } else {
        this.audio.playCaravanBell();
      }
      this.renderAll();
    }
    handleToggleAuto() {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.state.autoAdvance = !this.state.autoAdvance;
      this.autoTimer = 0;
      this.renderAll();
    }
    handleTariffChange(rate) {
      this.audio.unlockAndStartBgm();
      setTariff(this.state, rate);
      this.audio.playClick();
      this.renderAll();
    }
    handleExchangeChange(policy) {
      this.audio.unlockAndStartBgm();
      setExchangePolicy(this.state, policy);
      this.audio.playCoin();
      this.renderAll();
    }
    handleGradualToggle() {
      this.audio.unlockAndStartBgm();
      setGradualRelease(this.state, !this.state.gradualReleaseEnabled);
      this.audio.playCoin();
      this.renderAll();
    }
    handleGradualRateChange(rate) {
      this.audio.unlockAndStartBgm();
      setGradualRelease(this.state, true, rate);
      this.audio.playClick();
      this.renderAll();
    }
    handleDeployEmergency() {
      this.audio.unlockAndStartBgm();
      const res = deployEmergencyReserves(this.state);
      if (res.ok) {
        this.audio.playCelebration();
        this.map.spawnCycleBurst(this.state);
      } else {
        this.audio.playWarning();
      }
      this.renderAll();
    }
    handleToggleMute() {
      this.audio.toggleMute();
      this.renderAll();
    }
    handleToggleGlossary(open) {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.state.glossaryOpen = open;
      this.renderAll();
    }
    handleReplayTutorial() {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.state.tutorialActive = true;
      this.state.tutorialStepIndex = 0;
      this.state.glossaryOpen = false;
      this.renderAll();
    }
    handleTutorialStep(delta) {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      const next = this.state.tutorialStepIndex + delta;
      if (next >= TUTORIAL_STEPS.length) {
        this.state.tutorialActive = false;
        this.audio.playCelebration();
      } else {
        this.state.tutorialStepIndex = Math.max(0, next);
      }
      this.renderAll();
    }
    handleTutorialSkip() {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.state.tutorialActive = false;
      this.renderAll();
    }
    handleConceptAction(runAction) {
      this.audio.unlockAndStartBgm();
      const popup = this.state.activePopup;
      this.state.activePopup = null;
      if (popup && runAction) {
        if (popup.actionType === "enable_gradual") {
          setGradualRelease(this.state, true, 90);
          this.audio.playCoin();
        } else if (popup.actionType === "deploy_emergency") {
          const res = deployEmergencyReserves(this.state);
          if (res.ok) this.audio.playCelebration();
        } else {
          this.audio.playClick();
        }
      } else {
        this.audio.playClick();
      }
      this.renderAll();
    }
    handleSelectHub(hubId) {
      this.audio.unlockAndStartBgm();
      if (hubId !== this.state.selectedHubId) {
        this.audio.playClick();
      }
      this.state.selectedHubId = hubId;
      this.renderAll();
    }
    renderAll() {
      this.syncPublicState();
      this.ui.render(this.state, this.audio.isMuted());
      this.map.resize();
      this.map.render(this.state);
    }
    stepSimulation(dt) {
      if (this.state.paused) return;
      this.map.update(dt, this.state);
      if (this.state.screen === "playing" && this.state.autoAdvance && !this.state.tutorialActive && !this.state.activePopup && !this.state.glossaryOpen) {
        this.autoTimer += dt;
        if (this.autoTimer >= AUTO_ADVANCE_INTERVAL_SEC) {
          this.autoTimer = 0;
          this.handleAdvanceCycle();
        }
      }
    }
    simulateSeconds(seconds) {
      const step = 1 / 60;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(step, remaining);
        this.stepSimulation(dt);
        remaining -= dt;
      }
      this.map.render(this.state);
      this.syncPublicState();
    }
    loop(nowMs) {
      const dt = Math.min(0.1, Math.max(0, (nowMs - this.lastFrameMs) / 1e3));
      this.lastFrameMs = nowMs;
      this.stepSimulation(dt);
      this.map.render(this.state);
      requestAnimationFrame((t) => this.loop(t));
    }
  };
  window.addEventListener("DOMContentLoaded", () => {
    new GoldSaltLedgerApp();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvY29udGVudC50cyIsICIuLi9zcmMvbWFwQ2FudmFzLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy9jaGFydHNDYW52YXMudHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBMZWRnZXJBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGJnbUxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNTUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2dvbGRfc2FsdF9sZWRnZXJfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKHtcbiAgICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2Rlc2VydF9vdWRfYmdtLm1wMycsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuYmdtTG9hZGVkID0gcmVzLmxvYWRlZC5pbmNsdWRlcygnYmdtJyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAodGhpcy5iZ21Mb2FkZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICBpZiAoIW11dGVkICYmIHRoaXMuYmdtTG9hZGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNTAwIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBwcml2YXRlIGdldFNmeEJ1cygpOiB7IGN0eDogQXVkaW9Db250ZXh0OyBnYWluOiBHYWluTm9kZSB9IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMubWFuYWdlci5pc011dGVkKCkpIHJldHVybiBudWxsO1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1hbmFnZXIuY29udGV4dDtcbiAgICBjb25zdCBnYWluID0gdGhpcy5tYW5hZ2VyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWdhaW4pIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGN0eCwgZ2FpbiB9O1xuICB9XG5cbiAgLyoqIENyaXNwIHBhcmNobWVudC9xdWlsbCBsZWRnZXIgY2xpY2sgKi9cbiAgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuZ2V0U2Z4QnVzKCk7XG4gICAgaWYgKCFidXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgZ2FpbiB9ID0gYnVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZW52ID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg1MjAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDI0MCwgbm93ICsgMC4wNDUpO1xuXG4gICAgZW52LmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNiwgbm93KTtcbiAgICBlbnYuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjA1KTtcblxuICAgIG9zYy5jb25uZWN0KGVudik7XG4gICAgZW52LmNvbm5lY3QoZ2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4wNTUpO1xuICB9XG5cbiAgLyoqIFdhcm0gbWV0YWxsaWMgZ29sZCBjb2luIGNsaW5rICovXG4gIHBsYXlDb2luKCk6IHZvaWQge1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuZ2V0U2Z4QnVzKCk7XG4gICAgaWYgKCFidXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgZ2FpbiB9ID0gYnVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIFsxMzE4LjUsIDE3NjBdLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBlbnYgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBjb25zdCBzdGFydCA9IG5vdyArIGkgKiAwLjA1NTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgc3RhcnQpO1xuICAgICAgZW52LmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNCwgc3RhcnQpO1xuICAgICAgZW52LmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyAwLjIyKTtcbiAgICAgIG9zYy5jb25uZWN0KGVudik7XG4gICAgICBlbnYuY29ubmVjdChnYWluKTtcbiAgICAgIG9zYy5zdGFydChzdGFydCk7XG4gICAgICBvc2Muc3RvcChzdGFydCArIDAuMjQpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIEdlbnRsZSBicmFzcyBjYXJhdmFuIGJlbGwgd2hlbiBhZHZhbmNpbmcgYSB0cmFkZSBjeWNsZSAqL1xuICBwbGF5Q2FyYXZhbkJlbGwoKTogdm9pZCB7XG4gICAgY29uc3QgYnVzID0gdGhpcy5nZXRTZnhCdXMoKTtcbiAgICBpZiAoIWJ1cykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBnYWluIH0gPSBidXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgY29uc3QgZnJlcXMgPSBbNjU5LjI1LCA5ODcuNzcsIDEzMTguNV07XG4gICAgZnJlcXMuZm9yRWFjaCgoZnJlcSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZW52ID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gaWR4ID09PSAwID8gJ3RyaWFuZ2xlJyA6ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgbm93KTtcbiAgICAgIGVudi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTIgLyAoaWR4ICsgMSksIG5vdyk7XG4gICAgICBlbnYuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjQ1KTtcbiAgICAgIG9zYy5jb25uZWN0KGVudik7XG4gICAgICBlbnYuY29ubmVjdChnYWluKTtcbiAgICAgIG9zYy5zdGFydChub3cpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgMC40OCk7XG4gICAgfSk7XG4gIH1cblxuICAvKiogU29mdCBob3dsaW5nIGRlc2VydCB3aW5kIGd1c3QgZm9yIHNhbmRzdG9ybXMgKi9cbiAgcGxheVNhbmRzdG9ybSgpOiB2b2lkIHtcbiAgICBjb25zdCBidXMgPSB0aGlzLmdldFNmeEJ1cygpO1xuICAgIGlmICghYnVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGdhaW4gfSA9IGJ1cztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgZHVyYXRpb24gPSAwLjc1O1xuICAgIGNvbnN0IGJ1ZmZlclNpemUgPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogZHVyYXRpb24pO1xuICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgYnVmZmVyU2l6ZSwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBidWZmZXJTaXplOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSBNYXRoLnJhbmRvbSgpICogMiAtIDE7XG4gICAgfVxuXG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gYnVmZmVyO1xuXG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDMyMCwgbm93KTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNzgwLCBub3cgKyAwLjMyKTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMjYwLCBub3cgKyBkdXJhdGlvbik7XG4gICAgZmlsdGVyLlEudmFsdWUgPSAzLjI7XG5cbiAgICBjb25zdCBlbnYgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGVudi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDEsIG5vdyk7XG4gICAgZW52LmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4yOCwgbm93ICsgMC4yMik7XG4gICAgZW52LmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgZHVyYXRpb24pO1xuXG4gICAgbm9pc2UuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGVudik7XG4gICAgZW52LmNvbm5lY3QoZ2Fpbik7XG4gICAgbm9pc2Uuc3RhcnQobm93KTtcbiAgICBub2lzZS5zdG9wKG5vdyArIGR1cmF0aW9uICsgMC4wMik7XG4gIH1cblxuICAvKiogV2FybSBrb3JhLWxpa2UgYXJwZWdnaW8gY2hpbWUgZm9yIEhhamogLyBWaWN0b3J5ICovXG4gIHBsYXlDZWxlYnJhdGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBidXMgPSB0aGlzLmdldFNmeEJ1cygpO1xuICAgIGlmICghYnVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGdhaW4gfSA9IGJ1cztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgbm90ZXMgPSBbNTIzLjI1LCA2NTkuMjUsIDc4My45OSwgMTA0Ni41XTtcblxuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBlbnYgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgY29uc3QgdCA9IG5vdyArIGkgKiAwLjA5O1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCB0KTtcbiAgICAgIGVudi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYsIHQpO1xuICAgICAgZW52LmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuNDIpO1xuICAgICAgb3NjLmNvbm5lY3QoZW52KTtcbiAgICAgIGVudi5jb25uZWN0KGdhaW4pO1xuICAgICAgb3NjLnN0YXJ0KHQpO1xuICAgICAgb3NjLnN0b3AodCArIDAuNDUpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIExvdyBzb2xlbW4gZ29uZyBmb3IgaW5mbGF0aW9uIHdhcm5pbmcgLyBkZWZlYXQgKi9cbiAgcGxheVdhcm5pbmcoKTogdm9pZCB7XG4gICAgY29uc3QgYnVzID0gdGhpcy5nZXRTZnhCdXMoKTtcbiAgICBpZiAoIWJ1cykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBnYWluIH0gPSBidXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBlbnYgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDIyMCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMTQ1LCBub3cgKyAwLjM1KTtcblxuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnZhbHVlID0gNjAwO1xuXG4gICAgZW52LmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNCwgbm93KTtcbiAgICBlbnYuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjM4KTtcblxuICAgIG9zYy5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZW52KTtcbiAgICBlbnYuY29ubmVjdChnYWluKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjQpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUge1xuICBHbG9zc2FyeVRlcm0sXG4gIEh1YkNvbmZpZyxcbiAgSHViSWQsXG4gIFJvdXRlQ29uZmlnLFxuICBUdXRvcmlhbFN0ZXAsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogc3RyaW5nW10gPSBbXG4gICdEcnkgSGFybWF0dGFuJyxcbiAgJ0NhcmF2YW4gUGVhaycsXG4gICdTcHJpbmcgVHJhZGUgV2luZHMnLFxuICAnSGlnaCBEZXNlcnQgSGVhdCcsXG4gICdOaWdlciBGbG9vZHBsYWluJyxcbiAgJ0hhamogQ2FyYXZhbiBTZWFzb24nLFxuXTtcblxuZXhwb3J0IGNvbnN0IEhVQlM6IFJlY29yZDxIdWJJZCwgSHViQ29uZmlnPiA9IHtcbiAgdGFnaGF6YToge1xuICAgIGlkOiAndGFnaGF6YScsXG4gICAgbmFtZTogJ1RhZ2hhemEnLFxuICAgIHN1YnRpdGxlOiAnUm9jayBTYWx0IE1pbmVzJyxcbiAgICByb2xlOiAnc2FsdF9taW5lJyxcbiAgICBueDogMC4yNyxcbiAgICBueTogMC4xOSxcbiAgICBpc1RvbGxTdGF0aW9uOiBmYWxzZSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdEZWVwIGluIHRoZSBub3J0aGVybiBTYWhhcmEsIG1pbmVycyBjYXJ2ZSBodWdlIHNsYWJzIG9mIHJvY2sgc2FsdFx1MjAxNHdvcnRoIG5lYXJseSB0aGVpciB3ZWlnaHQgaW4gZ29sZCBzb3V0aCBvZiB0aGUgZGVzZXJ0LicsXG4gICAgaGlzdG9yaWNhbEZhY3Q6XG4gICAgICAnSW4gMTM4NSwgVGFnaGF6YSBob3VzZXMgd2VyZSBldmVuIGJ1aWx0IGZyb20gYmxvY2tzIG9mIHJvY2sgc2FsdCBhbmQgcm9vZmVkIHdpdGggY2FtZWwgaGlkZXMhJyxcbiAgfSxcbiAgdGltYnVrdHU6IHtcbiAgICBpZDogJ3RpbWJ1a3R1JyxcbiAgICBuYW1lOiAnVGltYnVrdHUnLFxuICAgIHN1YnRpdGxlOiAnT2FzaXMgQ3Jvc3Nyb2FkcycsXG4gICAgcm9sZTogJ29hc2lzX2h1YicsXG4gICAgbng6IDAuNDksXG4gICAgbnk6IDAuNDQsXG4gICAgaXNUb2xsU3RhdGlvbjogdHJ1ZSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdXaGVyZSBkZXNlcnQgY2FtZWwgdHJhaW5zIG1lZXQgTmlnZXIgUml2ZXIgY2Fub2VzLiBPYXNpcyB0b2xsIHN0YXRpb25zIGluc3BlY3Qgc2FsdCBhbmQgZ29sZCBjYXJnb2VzIGhlcmUuJyxcbiAgICBoaXN0b3JpY2FsRmFjdDpcbiAgICAgICdUaW1idWt0dSBncmV3IGludG8gYSBsZWdlbmRhcnkgY2VudGVyIG9mIHRyYWRlIGFuZCBzY2hvbGFyc2hpcCB3aXRoIGxpYnJhcmllcyBob2xkaW5nIGh1bmRyZWRzIG9mIHRob3VzYW5kcyBvZiBtYW51c2NyaXB0cy4nLFxuICB9LFxuICBnYW86IHtcbiAgICBpZDogJ2dhbycsXG4gICAgbmFtZTogJ0dhbycsXG4gICAgc3VidGl0bGU6ICdFYXN0ZXJuIEhhamogR2F0ZXdheScsXG4gICAgcm9sZTogJ29hc2lzX2h1YicsXG4gICAgbng6IDAuNzcsXG4gICAgbnk6IDAuNTYsXG4gICAgaXNUb2xsU3RhdGlvbjogdHJ1ZSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdUaGUgZWFzdGVybiBodWIgYWxvbmcgdGhlIE5pZ2VyIGJlbmQgd2hlcmUgcm95YWwgSGFqaiBjYXJhdmFucyBhc3NlbWJsZSBiZWZvcmUgY3Jvc3NpbmcgdGhlIFNhaGFyYSB0b3dhcmQgQ2Fpcm8gYW5kIE1lY2NhLicsXG4gICAgaGlzdG9yaWNhbEZhY3Q6XG4gICAgICAnR2FvIGNvbm5lY3RlZCB0aGUgTWFsaSBFbXBpcmUgdG8gTm9ydGggQWZyaWNhbiBhbmQgTWVkaXRlcnJhbmVhbiB0cmFkZSBuZXR3b3JrcyBhY3Jvc3MgdGhlIGNlbnRyYWwgU2FoYXJhLicsXG4gIH0sXG4gIGJhbWJ1azoge1xuICAgIGlkOiAnYmFtYnVrJyxcbiAgICBuYW1lOiAnQmFtYnVrJyxcbiAgICBzdWJ0aXRsZTogJ0dvbGRmaWVsZHMnLFxuICAgIHJvbGU6ICdnb2xkX2ZpZWxkJyxcbiAgICBueDogMC4xNyxcbiAgICBueTogMC42NyxcbiAgICBpc1RvbGxTdGF0aW9uOiBmYWxzZSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdMdXNoIHNvdXRoZXJuIHJpdmVyYmVkcyByaWNoIGluIGFsbHV2aWFsIGdvbGQgZHVzdC4gTWluZXJzIHBhbiBnb2xkIHRoYXQgZnVuZHMgdGhlIE1hbGkgUm95YWwgVHJlYXN1cnkuJyxcbiAgICBoaXN0b3JpY2FsRmFjdDpcbiAgICAgICdNYWxpIGNvbnRyb2xsZWQgc29tZSBvZiB0aGUgbGFyZ2VzdCBnb2xkIGRlcG9zaXRzIGluIHRoZSBtZWRpZXZhbCB3b3JsZCwgc3VwcGx5aW5nIGdvbGQgYWNyb3NzIEFmcmljYSwgRXVyb3BlLCBhbmQgQXNpYS4nLFxuICB9LFxuICBuaWFuaToge1xuICAgIGlkOiAnbmlhbmknLFxuICAgIG5hbWU6ICdOaWFuaScsXG4gICAgc3VidGl0bGU6ICdSb3lhbCBDYXBpdGFsJyxcbiAgICByb2xlOiAnY2FwaXRhbCcsXG4gICAgbng6IDAuNDMsXG4gICAgbnk6IDAuNzcsXG4gICAgaXNUb2xsU3RhdGlvbjogZmFsc2UsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnU2VhdCBvZiB0aGUgTWFuc2EgYW5kIHRoZSBSb3lhbCBUcmVhc3VyeS4gR29sZCBkdXN0IGFycml2ZXMgZnJvbSBCYW1idWsgd2hpbGUgcm9jayBzYWx0IGZsb3dzIHNvdXRoIGZyb20gVGFnaGF6YS4nLFxuICAgIGhpc3RvcmljYWxGYWN0OlxuICAgICAgJ1RoZSBNYW5zYSBrZXB0IHJveWFsIGdvbGQgbnVnZ2V0cyBpbiB0aGUgdHJlYXN1cnkgYW5kIGFsbG93ZWQgZ29sZCBkdXN0IHRvIGNpcmN1bGF0ZSBzbyBtb25leSBzdGF5ZWQgc3RhYmxlLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgSFVCX09SREVSOiBIdWJJZFtdID0gW1xuICAndGFnaGF6YScsXG4gICd0aW1idWt0dScsXG4gICdnYW8nLFxuICAnYmFtYnVrJyxcbiAgJ25pYW5pJyxcbl07XG5cbmV4cG9ydCBjb25zdCBST1VURVM6IFJvdXRlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ3RhZ2hhemFfdGltYnVrdHUnLFxuICAgIGZyb206ICd0YWdoYXphJyxcbiAgICB0bzogJ3RpbWJ1a3R1JyxcbiAgICBsYWJlbDogJ1RhZ2hhemEgXHUyMTkyIFRpbWJ1a3R1IFNhbHQgVHJhaWwnLFxuICAgIGNhcmdvOiAnc2FsdCcsXG4gICAgY3VydmVEeDogMC4wNSxcbiAgICBjdXJ2ZUR5OiAtMC4wNCxcbiAgfSxcbiAge1xuICAgIGlkOiAndGltYnVrdHVfZ2FvJyxcbiAgICBmcm9tOiAndGltYnVrdHUnLFxuICAgIHRvOiAnZ2FvJyxcbiAgICBsYWJlbDogJ1RpbWJ1a3R1IFx1MjE5MiBHYW8gTmlnZXIgQmVuZCcsXG4gICAgY2FyZ286ICdtaXhlZCcsXG4gICAgY3VydmVEeDogMC4wMixcbiAgICBjdXJ2ZUR5OiAtMC4wNixcbiAgfSxcbiAge1xuICAgIGlkOiAndGltYnVrdHVfbmlhbmknLFxuICAgIGZyb206ICd0aW1idWt0dScsXG4gICAgdG86ICduaWFuaScsXG4gICAgbGFiZWw6ICdUaW1idWt0dSBcdTIxOTIgTmlhbmkgUm95YWwgUm9hZCcsXG4gICAgY2FyZ286ICdzYWx0JyxcbiAgICBjdXJ2ZUR4OiAtMC4wNSxcbiAgICBjdXJ2ZUR5OiAwLjAyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiYW1idWtfbmlhbmknLFxuICAgIGZyb206ICdiYW1idWsnLFxuICAgIHRvOiAnbmlhbmknLFxuICAgIGxhYmVsOiAnQmFtYnVrIFx1MjE5MiBOaWFuaSBHb2xkIFRyYWlsJyxcbiAgICBjYXJnbzogJ2dvbGQnLFxuICAgIGN1cnZlRHg6IDAuMCxcbiAgICBjdXJ2ZUR5OiAwLjA2LFxuICB9LFxuICB7XG4gICAgaWQ6ICduaWFuaV9nYW8nLFxuICAgIGZyb206ICduaWFuaScsXG4gICAgdG86ICdnYW8nLFxuICAgIGxhYmVsOiAnTmlhbmkgXHUyMTkyIEdhbyBIYWpqIENvcnJpZG9yJyxcbiAgICBjYXJnbzogJ2dvbGQnLFxuICAgIGN1cnZlRHg6IDAuMDQsXG4gICAgY3VydmVEeTogMC4wNyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlUZXJtW10gPSBbXG4gIHtcbiAgICBpZDogJ2luZmxhdGlvbicsXG4gICAgdGVybTogJ0luZmxhdGlvbicsXG4gICAgc2hvcnREZWY6ICdXaGVuIHByaWNlcyByaXNlIGJlY2F1c2UgdG9vIG11Y2ggbW9uZXkgY2hhc2VzIHRvbyBmZXcgZ29vZHMuJyxcbiAgICBleHBsYW5hdGlvbjpcbiAgICAgICdJZiB0b28gbXVjaCBnb2xkIGZsb29kcyB0aGUgbWFya2V0IGFsbCBhdCBvbmNlXHUyMDE0b3IgaWYgYSBzYW5kc3Rvcm0gY3V0cyBvZmYgc2FsdCBzdXBwbGllc1x1MjAxNGVhY2ggcGllY2Ugb2YgZ29sZCBidXlzIGxlc3Mgc2FsdCwgYW5kIHByaWNlcyBjbGltYiByYXBpZGx5LicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1RvZGF5LCBjZW50cmFsIGJhbmtzIHdhdGNoIGluZmxhdGlvbiBjbG9zZWx5IHNvIGdyb2NlcmllcyBhbmQgZXZlcnlkYXkgZ29vZHMgc3RheSBhZmZvcmRhYmxlIGZvciBmYW1pbGllcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0YXJpZmYnLFxuICAgIHRlcm06ICdPYXNpcyBUb2xsIFRhcmlmZicsXG4gICAgc2hvcnREZWY6ICdBIHRyYWRlIHRheCBwYWlkIGJ5IGNhcmF2YW5zIHBhc3NpbmcgdGhyb3VnaCBvYXNpcyBodWJzLicsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnTG93IHRhcmlmZnMgYXR0cmFjdCBsb3RzIG9mIGNhcmF2YW5zIGFuZCBrZWVwIHNhbHQgZmxvd2luZywgd2hpbGUgaGlnaCB0YXJpZmZzIGVhcm4gbW9yZSBnb2xkIHBlciBjYXJhdmFuIGJ1dCBjYW4gc2NhcmUgbWVyY2hhbnRzIGF3YXkgaWYgc2V0IHRvbyBoaWdoLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0dvdmVybm1lbnRzIHVzZSBjdXN0b21zIGR1dGllcyBhbmQgaGlnaHdheSB0b2xscyB0byBmdW5kIHB1YmxpYyBzZXJ2aWNlcyB3aGlsZSB0cnlpbmcgbm90IHRvIHNsb3cgZG93biB0cmFkZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdidWxsaW9uJyxcbiAgICB0ZXJtOiAnUm95YWwgQnVsbGlvbiAoTWl0aHFhbHMpJyxcbiAgICBzaG9ydERlZjogJ1N0b3JlZCBnb2xkIHJlc2VydmVzIGtlcHQgc2FmZSBpbiB0aGUgTWFuc2FcdTIwMTlzIHRyZWFzdXJ5LicsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnTWVhc3VyZWQgaW4gTWl0aHFhbHMgKGEgY2xhc3NpYyBXZXN0IEFmcmljYW4gZ29sZCB3ZWlnaHQpLiBZb3UgdXNlIGJ1bGxpb24gdG8gZnVuZCB0aGUgQW5udWFsIEhhamogUGlsZ3JpbWFnZSBhbmQgcGF5IGZvciBlbWVyZ2VuY3kgcmVsaWVmIGR1cmluZyBzYW5kc3Rvcm1zLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0p1c3QgbGlrZSBhIGZhbWlseSBlbWVyZ2VuY3kgZnVuZCBvciBhIG5hdGlvblx1MjAxOXMgY2VudHJhbCBiYW5rIHJlc2VydmVzLCBzYXZpbmcgYnVsbGlvbiBoZWxwcyB5b3Ugc3Vydml2ZSBzdWRkZW4gc3VycHJpc2VzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JhdGlvJyxcbiAgICB0ZXJtOiAnR29sZC10by1TYWx0IFJhdGlvJyxcbiAgICBzaG9ydERlZjogJ0hvdyBtdWNoIGdvbGQgZHVzdCB0cmFkZXMgZm9yIG9uZSBlcXVhbCB3ZWlnaHQgb2Ygcm9jayBzYWx0LicsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnTmVhciAxLjAwIDogMSBtZWFucyBnb2xkIGFuZCBzYWx0IGFyZSBpbiBoZWFsdGh5IGJhbGFuY2UuIEFib3ZlIDEuMjUgbWVhbnMgZ29sZCBpcyBsb3NpbmcgdmFsdWUgKHRvbyBtdWNoIGdvbGQgb3IgdG9vIGxpdHRsZSBzYWx0KTsgYmVsb3cgMC44MCBtZWFucyBnb2xkIGlzIHNjYXJjZS4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdTaW1pbGFyIHRvIGN1cnJlbmN5IGV4Y2hhbmdlIHJhdGVzIHRvZGF5LCB3aGVyZSBzdXBwbHkgYW5kIGRlbWFuZCBzaGlmdCBob3cgbXVjaCBvbmUgY3VycmVuY3kgYnV5cyBvZiBhbm90aGVyLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dyYWR1YWxfcmVsZWFzZScsXG4gICAgdGVybTogJ0dyYWR1YWwgUmVsZWFzZScsXG4gICAgc2hvcnREZWY6ICdTcHJlYWRpbmcgbGFyZ2UgZ29sZCBzcGVuZGluZyBhY3Jvc3Mgc2V2ZXJhbCBjeWNsZXMgaW5zdGVhZCBvZiBhbGwgYXQgb25jZS4nLFxuICAgIGV4cGxhbmF0aW9uOlxuICAgICAgJ0luc3RlYWQgb2YgZHVtcGluZyA1MDArIE1pdGhxYWxzIGludG8gbWFya2V0cyBvbiBIYWpqIGRheSAod2hpY2ggc3Bpa2VzIGluZmxhdGlvbiksIHJlbGVhc2luZyBhIHN0ZWFkeSBhbW91bnQgZWFjaCBjeWNsZSBsZXRzIG1hcmtldHMgYWJzb3JiIHRoZSBnb2xkIHNtb290aGx5LicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0NlbnRyYWwgYmFua3MgYW5kIGxhcmdlIHRyZWFzdXJpZXMgcGhhc2UgaW4gYmlnIHNwZW5kaW5nIHByb2dyYW1zIG92ZXIgbW9udGhzIG9yIHllYXJzIHRvIGtlZXAgcHJpY2VzIHN0ZWFkeS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdXBwbHlfZGVtYW5kJyxcbiAgICB0ZXJtOiAnU3VwcGx5ICYgRGVtYW5kJyxcbiAgICBzaG9ydERlZjogJ1ByaWNlcyBtb3ZlIGJhc2VkIG9uIGhvdyBtdWNoIG9mIGEgZ29vZCBpcyBhdmFpbGFibGUgdnMuIGhvdyBtYW55IHBlb3BsZSB3YW50IGl0LicsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnRXZlcnlvbmUgaW4gV2VzdCBBZnJpY2EgbmVlZGVkIFRhZ2hhemEgc2FsdCB0byBzdGF5IGhlYWx0aHkgYW5kIHByZXNlcnZlIGZvb2QuIFdoZW4gc2FsdCBjYXJhdmFucyBzbG93IGRvd24sIGRlbWFuZCBzdGF5cyBoaWdoLCBzbyBzYWx0IGdldHMgbXVjaCBtb3JlIGV4cGVuc2l2ZSEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdJZiBiYWQgd2VhdGhlciByZWR1Y2VzIGEgZnJ1aXQgaGFydmVzdCwgc3VwcGx5IGRyb3BzIHdoaWxlIHNob3BwZXJzIHN0aWxsIHdhbnQgZnJ1aXRcdTIwMTRjYXVzaW5nIGdyb2NlcnkgcHJpY2VzIHRvIHJpc2UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FuZHN0b3JtJyxcbiAgICB0ZXJtOiAnU2FuZHN0b3JtIFN1cHBseSBTaG9jaycsXG4gICAgc2hvcnREZWY6ICdBIHN1ZGRlbiB3ZWF0aGVyIGRpc3J1cHRpb24gdGhhdCBkZWxheXMgY2FyYXZhbnMgYW5kIHNocmlua3Mgc3VwcGx5LicsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnV2hlbiBhIFNhaGFyYW4gc2FuZHN0b3JtIHN0cmlrZXMgYSByb3V0ZSwgY2FyYXZhbnMgYXJlIGRlbGF5ZWQgYW5kIHNhbHQvZ29sZCBkZWxpdmVyaWVzIGZhbGwuIFNwZW5kaW5nIEVtZXJnZW5jeSBSZXNlcnZlcyBzZW5kcyBndWlkZXMgYW5kIHJlbGllZiBjYW1lbHMgdG8gcmVzdG9yZSBmbG93LicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1N0b3JtcyBvciBibG9ja2VkIHNoaXBwaW5nIGNhbmFscyBjYW4gZGVsYXkgZGVsaXZlcmllcyB0b2RheSwgd2hpY2ggaXMgd2h5IGJ1c2luZXNzZXMgYW5kIGNpdGllcyBrZWVwIGJhY2t1cCByZXNlcnZlcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdoYWpqJyxcbiAgICB0ZXJtOiAnQW5udWFsIEhhamogUGlsZ3JpbWFnZScsXG4gICAgc2hvcnREZWY6ICdBIGdyYW5kIGRpcGxvbWF0aWMgY2FyYXZhbiByZXF1aXJpbmcgbWFqb3IgZ29sZCBnaWZ0cyBhbmQgc3VwcGxpZXMuJyxcbiAgICBleHBsYW5hdGlvbjpcbiAgICAgICdFdmVyeSA2IGN5Y2xlcywgTWFsaSBzZW5kcyBhIHJveWFsIHBpbGdyaW1hZ2UgY2FyYXZhbiBlYXN0IHRocm91Z2ggR2FvLiBGdW5kaW5nIGl0IHRocm91Z2ggR3JhZHVhbCBSZWxlYXNlIGVhcm5zIGhpZ2ggRGlwbG9tYWN5IHdpdGhvdXQgY3Jhc2hpbmcgcHJpY2VzLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0hpc3RvcmljYWxseSwgTWFuc2EgTXVzYVx1MjAxOXMgMTMyNCBwaWxncmltYWdlIGRpc3RyaWJ1dGVkIHNvIG11Y2ggZ29sZCBpbiBDYWlybyBhdCBvbmNlIHRoYXQgZ29sZCBwcmljZXMgc3RheWVkIGRlcHJlc3NlZCBmb3Igb3ZlciBhIGRlY2FkZSEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX0JZX0lEOiBSZWNvcmQ8c3RyaW5nLCBHbG9zc2FyeVRlcm0+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBHTE9TU0FSWV9URVJNUy5tYXAoKHQpID0+IFt0LmlkLCB0XSksXG4pO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgaWQ6ICd3ZWxjb21lJyxcbiAgICB0YXJnZXRTZWxlY3RvcjogJyNoZWFkZXIta3BpcycsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBDaGllZiBUcmVhc3VyeSBXYXJkZW4hJyxcbiAgICBib2R5OiAnSXQgaXMgMTM4NSBpbiB0aGUgTWFsaSBFbXBpcmUuIFdhdGNoIHlvdXIgUm95YWwgQnVsbGlvbiAoZ29sZCBzYXZpbmdzKSwga2VlcCBJbmZsYXRpb24gdW5kZXIgMjAlIChuZXZlciBsZXQgaXQgaGl0IDMwJSEpLCBhbmQgcHJlcGFyZSBmb3IgdGhlIEFubnVhbCBIYWpqIGV2ZXJ5IDYgY3ljbGVzLicsXG4gICAgaGludDogJ1RpcDogVGFwIGFueSB1bmRlcmxpbmVkIHRlcm0gbGlrZSBcIkluZmxhdGlvblwiIGFueXRpbWUgZm9yIGEgcGxhaW4tRW5nbGlzaCBleHBsYW5hdGlvbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtYXAnLFxuICAgIHRhcmdldFNlbGVjdG9yOiAnI21hcC1wYW5lbCcsXG4gICAgdGl0bGU6ICdUaGUgVHJhbnMtU2FoYXJhbiBDYXJhdmFuIE5ldHdvcmsnLFxuICAgIGJvZHk6ICdSb2NrIHNhbHQgdHJhdmVscyBzb3V0aCBmcm9tIFRhZ2hhemEgd2hpbGUgZ29sZCBkdXN0IGZsb3dzIGZyb20gQmFtYnVrIHRvIE5pYW5pIGFuZCBHYW8uIEFuaW1hdGVkIGNhcmF2YW5zIGNhcnJ5IGdvb2RzIHRocm91Z2ggb2FzaXMgdG9sbCBodWJzXHUyMDE0dGFwIGFueSBjaXR5IG9uIHRoZSBtYXAgdG8gaW5zcGVjdCBpdHMgc3RvY2tzIScsXG4gICAgaGludDogJ0hlYWx0aHkgY2FyYXZhbiBmbG93IGtlZXBzIHNhbHQgcGxlbnRpZnVsIGFuZCBwcmljZXMgY2FsbS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjb250cm9scycsXG4gICAgdGFyZ2V0U2VsZWN0b3I6ICcjY29udHJvbHMtcGFuZWwnLFxuICAgIHRpdGxlOiAnWW91ciBUcmVhc3VyeSBQb2xpY3kgTGVkZ2VyJyxcbiAgICBib2R5OiAnQWRqdXN0IHRoZSBPYXNpcyBUb2xsIFRhcmlmZiB0byBiYWxhbmNlIHRheCBpbmNvbWUgYWdhaW5zdCBjYXJhdmFuIHRyYWZmaWMsIGNob29zZSBhIEdvbGQtdG8tU2FsdCBFeGNoYW5nZSBzdGFuY2UsIGFuZCBzY2hlZHVsZSBHcmFkdWFsIFJlbGVhc2UgYmVmb3JlIHRoZSBIYWpqIHRvIHByZXZlbnQgaW5mbGF0aW9uIHNwaWtlcy4nLFxuICAgIGhpbnQ6ICdCYWxhbmNlZCB0YXJpZmZzICg3JVx1MjAxMzExJSkga2VlcCBib3RoIHRoZSB0cmVhc3VyeSBhbmQgbWVyY2hhbnRzIGhhcHB5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FkdmFuY2UnLFxuICAgIHRhcmdldFNlbGVjdG9yOiAnI2FkdmFuY2UtYmFyJyxcbiAgICB0aXRsZTogJ0FkdmFuY2UgWW91ciBGaXJzdCBUcmFkZSBDeWNsZScsXG4gICAgYm9keTogJ1ByZXNzIFwiQWR2YW5jZSBUcmFkZSBDeWNsZVwiIHdoZW5ldmVyIHlvdSBhcmUgcmVhZHkgdG8gc2VlIHlvdXIgcG9saWNpZXMgaW4gYWN0aW9uXHUyMDE0b3IgdG9nZ2xlIFwiQXV0b1wiIHRvIGxldCBzZWFzb25zIHJvbGwgYXV0b21hdGljYWxseS4gTGVhZCBNYWxpIHRocm91Z2ggMTggdGhyaXZpbmcgY3ljbGVzIHRvIHdpbiEnLFxuICAgIGhpbnQ6ICdDbGljayBcIlN0YXJ0IEdvdmVybmluZ1wiIHRvIGJlZ2luIEN5Y2xlIDEhJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgSFVCUywgSFVCX09SREVSLCBST1VURVMgfSBmcm9tICcuL2NvbnRlbnQnO1xuaW1wb3J0IHR5cGUgeyBHYW1lU3RhdGUsIEh1YklkLCBSb3V0ZUNvbmZpZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQ2FyYXZhblNwcml0ZUFnZW50IHtcbiAgcm91dGU6IFJvdXRlQ29uZmlnO1xuICB0OiBudW1iZXI7IC8vIDAuLjEgcHJvZ3Jlc3MgYWxvbmcgcm91dGVcbiAgc3BlZWQ6IG51bWJlcjtcbiAgZGlyZWN0aW9uOiAxIHwgLTE7XG4gIGJvYk9mZnNldDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdQb3Age1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdGV4dDogc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIER1c3RQYXJ0aWNsZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG59XG5cbmZ1bmN0aW9uIHF1YWRQb2ludChcbiAgeDA6IG51bWJlcixcbiAgeTA6IG51bWJlcixcbiAgY3g6IG51bWJlcixcbiAgY3k6IG51bWJlcixcbiAgeDE6IG51bWJlcixcbiAgeTE6IG51bWJlcixcbiAgdDogbnVtYmVyLFxuKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZHg6IG51bWJlciB9IHtcbiAgY29uc3QgdSA9IDEgLSB0O1xuICBjb25zdCB4ID0gdSAqIHUgKiB4MCArIDIgKiB1ICogdCAqIGN4ICsgdCAqIHQgKiB4MTtcbiAgY29uc3QgeSA9IHUgKiB1ICogeTAgKyAyICogdSAqIHQgKiBjeSArIHQgKiB0ICogeTE7XG4gIGNvbnN0IGR4ID0gMiAqIHUgKiAoY3ggLSB4MCkgKyAyICogdCAqICh4MSAtIGN4KTtcbiAgcmV0dXJuIHsgeCwgeSwgZHggfTtcbn1cblxuZXhwb3J0IGNsYXNzIFNhaGFyYU1hcENhbnZhcyB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSBtYXBJbWcgPSBuZXcgSW1hZ2UoKTtcbiAgcHJpdmF0ZSBjYXJhdmFuSW1nID0gbmV3IEltYWdlKCk7XG4gIHByaXZhdGUgaHViSW1nID0gbmV3IEltYWdlKCk7XG4gIHByaXZhdGUgaW1hZ2VzUmVhZHkgPSB7IG1hcDogZmFsc2UsIGNhcmF2YW46IGZhbHNlLCBodWI6IGZhbHNlIH07XG5cbiAgcHJpdmF0ZSBjYXJhdmFuczogQ2FyYXZhblNwcml0ZUFnZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBwb3BzOiBGbG9hdGluZ1BvcFtdID0gW107XG4gIHByaXZhdGUgZHVzdDogRHVzdFBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG4gIHByaXZhdGUgd2lkdGggPSA2NDA7XG4gIHByaXZhdGUgaGVpZ2h0ID0gMzYwO1xuICBwcml2YXRlIGRwciA9IDE7XG4gIHByaXZhdGUgb25TZWxlY3RIdWI6IChodWJJZDogSHViSWQgfCBudWxsKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsXG4gICAgb25TZWxlY3RIdWI6IChodWJJZDogSHViSWQgfCBudWxsKSA9PiB2b2lkLFxuICApIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICBpZiAoIWN0eCkgdGhyb3cgbmV3IEVycm9yKCcyRCBjb250ZXh0IHVuYXZhaWxhYmxlIGZvciBtYXAgY2FudmFzJyk7XG4gICAgdGhpcy5jdHggPSBjdHg7XG4gICAgdGhpcy5vblNlbGVjdEh1YiA9IG9uU2VsZWN0SHViO1xuXG4gICAgdGhpcy5sb2FkQXNzZXRzKCk7XG4gICAgdGhpcy5zZWVkQ2FyYXZhbnMoKTtcbiAgICB0aGlzLnNlZWREdXN0KCk7XG4gICAgdGhpcy5iaW5kUG9pbnRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2FkQXNzZXRzKCk6IHZvaWQge1xuICAgIHRoaXMubWFwSW1nLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuaW1hZ2VzUmVhZHkubWFwID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMubWFwSW1nLnNyYyA9ICdhc3NldHMvYmFja2dyb3VuZHMvc2FoYXJhX21hcC5wbmcnO1xuXG4gICAgdGhpcy5jYXJhdmFuSW1nLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuaW1hZ2VzUmVhZHkuY2FyYXZhbiA9IHRydWU7XG4gICAgfTtcbiAgICB0aGlzLmNhcmF2YW5JbWcuc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL2NhbWVsX2NhcmF2YW4ucG5nJztcblxuICAgIHRoaXMuaHViSW1nLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuaW1hZ2VzUmVhZHkuaHViID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMuaHViSW1nLnNyYyA9ICdhc3NldHMvc3ByaXRlcy9odWJfY2l0YWRlbC5wbmcnO1xuICB9XG5cbiAgcHJpdmF0ZSBzZWVkQ2FyYXZhbnMoKTogdm9pZCB7XG4gICAgdGhpcy5jYXJhdmFucyA9IFtdO1xuICAgIFJPVVRFUy5mb3JFYWNoKChyb3V0ZSwgaWR4KSA9PiB7XG4gICAgICAvLyBUd28gY2FyYXZhbnMgcGVyIHJvdXRlIG1vdmluZyBzbW9vdGhseVxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICAgICAgdGhpcy5jYXJhdmFucy5wdXNoKHtcbiAgICAgICAgICByb3V0ZSxcbiAgICAgICAgICB0OiAoaSAqIDAuNSArIGlkeCAqIDAuMTcpICUgMSxcbiAgICAgICAgICBzcGVlZDogMC4wODUgKyAoaWR4ICUgMykgKiAwLjAxMixcbiAgICAgICAgICBkaXJlY3Rpb246IGkgPT09IDAgPyAxIDogLTEsXG4gICAgICAgICAgYm9iT2Zmc2V0OiAoaWR4ICsgaSkgKiAxLjksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzZWVkRHVzdCgpOiB2b2lkIHtcbiAgICB0aGlzLmR1c3QgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM2OyBpKyspIHtcbiAgICAgIHRoaXMuZHVzdC5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgdng6IDAuMTggKyBNYXRoLnJhbmRvbSgpICogMC4yMixcbiAgICAgICAgdnk6IDAuMDQgKyBNYXRoLnJhbmRvbSgpICogMC4wNyxcbiAgICAgICAgcjogMTAgKyBNYXRoLnJhbmRvbSgpICogMjIsXG4gICAgICAgIGFscGhhOiAwLjE2ICsgTWF0aC5yYW5kb20oKSAqIDAuMjIsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRQb2ludGVyKCk6IHZvaWQge1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGV2KSA9PiB7XG4gICAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICBpZiAocmVjdC53aWR0aCA8PSAwIHx8IHJlY3QuaGVpZ2h0IDw9IDApIHJldHVybjtcbiAgICAgIGNvbnN0IG14ID0gZXYuY2xpZW50WCAtIHJlY3QubGVmdDtcbiAgICAgIGNvbnN0IG15ID0gZXYuY2xpZW50WSAtIHJlY3QudG9wO1xuICAgICAgY29uc3QgaGl0UmFkaXVzID0gTWF0aC5tYXgoMjgsIE1hdGgubWluKHJlY3Qud2lkdGgsIHJlY3QuaGVpZ2h0KSAqIDAuMDk1KTtcblxuICAgICAgbGV0IGZvdW5kOiBIdWJJZCB8IG51bGwgPSBudWxsO1xuICAgICAgZm9yIChjb25zdCBodWJJZCBvZiBIVUJfT1JERVIpIHtcbiAgICAgICAgY29uc3QgY2ZnID0gSFVCU1todWJJZF07XG4gICAgICAgIGNvbnN0IGh4ID0gY2ZnLm54ICogcmVjdC53aWR0aDtcbiAgICAgICAgY29uc3QgaHkgPSBjZmcubnkgKiByZWN0LmhlaWdodDtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QobXggLSBoeCwgbXkgLSBoeSk7XG4gICAgICAgIGlmIChkaXN0IDw9IGhpdFJhZGl1cykge1xuICAgICAgICAgIGZvdW5kID0gaHViSWQ7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMub25TZWxlY3RIdWIoZm91bmQpO1xuICAgIH0pO1xuICB9XG5cbiAgcmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IHJlY3QgPSB0aGlzLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoMjYwLCBNYXRoLnJvdW5kKHJlY3Qud2lkdGgpKTtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgoMTYwLCBNYXRoLnJvdW5kKHJlY3QuaGVpZ2h0KSk7XG4gICAgdGhpcy5kcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICBpZiAoXG4gICAgICB0aGlzLmNhbnZhcy53aWR0aCAhPT0gTWF0aC5yb3VuZCh3ICogdGhpcy5kcHIpIHx8XG4gICAgICB0aGlzLmNhbnZhcy5oZWlnaHQgIT09IE1hdGgucm91bmQoaCAqIHRoaXMuZHByKVxuICAgICkge1xuICAgICAgdGhpcy5jYW52YXMud2lkdGggPSBNYXRoLnJvdW5kKHcgKiB0aGlzLmRwcik7XG4gICAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKGggKiB0aGlzLmRwcik7XG4gICAgfVxuICAgIHRoaXMud2lkdGggPSB3O1xuICAgIHRoaXMuaGVpZ2h0ID0gaDtcbiAgfVxuXG4gIHNwYXduQ3ljbGVCdXJzdChzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgLy8gU3Bhd24gY3Jpc3AgZmxvYXRpbmcgZ29sZC9zYWx0IGFycml2YWwgbnVtYmVycyBvdmVyIFRpbWJ1a3R1LCBHYW8sIGFuZCBOaWFuaVxuICAgIGNvbnN0IHRhcmdldHM6IEFycmF5PHsgaHViOiBIdWJJZDsgdGV4dDogc3RyaW5nOyBjb2xvcjogc3RyaW5nIH0+ID0gW1xuICAgICAge1xuICAgICAgICBodWI6ICd0aW1idWt0dScsXG4gICAgICAgIHRleHQ6IGArJHtNYXRoLnJvdW5kKHN0YXRlLmxhc3RSZXBvcnQudG9sbFJldmVudWUgKiAwLjU1KX1NIFRvbGxgLFxuICAgICAgICBjb2xvcjogJyM4QzYyMTQnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaHViOiAnZ2FvJyxcbiAgICAgICAgdGV4dDpcbiAgICAgICAgICBzdGF0ZS5sYXN0UmVwb3J0LmdyYWR1YWxSZWxlYXNlZCA+IDBcbiAgICAgICAgICAgID8gYEhhamogKyR7c3RhdGUubGFzdFJlcG9ydC5ncmFkdWFsUmVsZWFzZWR9TWBcbiAgICAgICAgICAgIDogYCske01hdGgucm91bmQoc3RhdGUubGFzdFJlcG9ydC50b2xsUmV2ZW51ZSAqIDAuNDUpfU0gVG9sbGAsXG4gICAgICAgIGNvbG9yOiAnIzJFN0Q2QicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBodWI6ICduaWFuaScsXG4gICAgICAgIHRleHQ6IGAke3N0YXRlLmNhcmF2YW5Wb2x1bWV9IENhcmF2YW5zYCxcbiAgICAgICAgY29sb3I6ICcjMkUxRTEyJyxcbiAgICAgIH0sXG4gICAgXTtcblxuICAgIHRhcmdldHMuZm9yRWFjaCgoaXRlbSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBjZmcgPSBIVUJTW2l0ZW0uaHViXTtcbiAgICAgIHRoaXMucG9wcy5wdXNoKHtcbiAgICAgICAgeDogY2ZnLm54LFxuICAgICAgICB5OiBjZmcubnkgLSAwLjA4IC0gaWR4ICogMC4wMSxcbiAgICAgICAgdGV4dDogaXRlbS50ZXh0LFxuICAgICAgICBjb2xvcjogaXRlbS5jb2xvcixcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMS44NSxcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgdXBkYXRlKGR0OiBudW1iZXIsIHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBzYWZlRHQgPSBNYXRoLm1pbihkdCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IHNhZmVEdDtcblxuICAgIGNvbnN0IHZvbHVtZUZhY3RvciA9IE1hdGgubWF4KDAuMzUsIHN0YXRlLmNhcmF2YW5Wb2x1bWUgLyAyNCk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2FyYXZhbnMpIHtcbiAgICAgIGNvbnN0IGlzU3Rvcm1Sb3V0ZSA9XG4gICAgICAgIHN0YXRlLnNhbmRzdG9ybS5hY3RpdmUgJiZcbiAgICAgICAgIXN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWQgJiZcbiAgICAgICAgc3RhdGUuc2FuZHN0b3JtLnJvdXRlSWQgPT09IGMucm91dGUuaWQ7XG4gICAgICBjb25zdCBzcGVlZE11bHQgPSBpc1N0b3JtUm91dGUgPyAwLjI4IDogdm9sdW1lRmFjdG9yO1xuICAgICAgYy50ICs9IGMuc3BlZWQgKiBzcGVlZE11bHQgKiBzYWZlRHQ7XG4gICAgICBpZiAoYy50ID49IDEpIHtcbiAgICAgICAgYy50IC09IDE7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGZsb2F0aW5nIGxhYmVsc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBvcHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMucG9wc1tpXS5saWZlICs9IHNhZmVEdDtcbiAgICAgIHRoaXMucG9wc1tpXS55IC09IHNhZmVEdCAqIDAuMDMyO1xuICAgICAgaWYgKHRoaXMucG9wc1tpXS5saWZlID49IHRoaXMucG9wc1tpXS5tYXhMaWZlKSB7XG4gICAgICAgIHRoaXMucG9wcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHNhbmRzdG9ybSBkdXN0XG4gICAgaWYgKHN0YXRlLnNhbmRzdG9ybS5hY3RpdmUpIHtcbiAgICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmR1c3QpIHtcbiAgICAgICAgcC54ICs9IHAudnggKiBzYWZlRHQ7XG4gICAgICAgIHAueSArPSBwLnZ5ICogc2FmZUR0O1xuICAgICAgICBpZiAocC54ID4gMS4xKSBwLnggPSAtMC4xO1xuICAgICAgICBpZiAocC55ID4gMS4xKSBwLnkgPSAtMC4xO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdyA9IHRoaXMud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuaGVpZ2h0O1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc2NhbGUodGhpcy5kcHIsIHRoaXMuZHByKTtcblxuICAgIC8vIDEuIFBhcmNobWVudCBtYXAgYmFja2Ryb3AgKGNvdmVyIGZpbGwpXG4gICAgaWYgKHRoaXMuaW1hZ2VzUmVhZHkubWFwKSB7XG4gICAgICBjb25zdCBpbWdBc3BlY3QgPSB0aGlzLm1hcEltZy53aWR0aCAvIHRoaXMubWFwSW1nLmhlaWdodDtcbiAgICAgIGNvbnN0IGNhbnZhc0FzcGVjdCA9IHcgLyBoO1xuICAgICAgbGV0IGRyYXdXID0gdztcbiAgICAgIGxldCBkcmF3SCA9IGg7XG4gICAgICBsZXQgb3ggPSAwO1xuICAgICAgbGV0IG95ID0gMDtcbiAgICAgIGlmIChjYW52YXNBc3BlY3QgPiBpbWdBc3BlY3QpIHtcbiAgICAgICAgZHJhd0ggPSB3IC8gaW1nQXNwZWN0O1xuICAgICAgICBveSA9IChoIC0gZHJhd0gpICogMC41O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZHJhd1cgPSBoICogaW1nQXNwZWN0O1xuICAgICAgICBveCA9ICh3IC0gZHJhd1cpICogMC41O1xuICAgICAgfVxuICAgICAgY3R4LmRyYXdJbWFnZSh0aGlzLm1hcEltZywgb3gsIG95LCBkcmF3VywgZHJhd0gpO1xuICAgICAgLy8gV2FybSBwYXJjaG1lbnQgd2FzaCB0byBrZWVwIHJvdXRlIGdyYXBoaWNzIGNyaXNwXG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ0LCAyMzEsIDIwNiwgMC4xNCknO1xuICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNFOEQ1QjAnO1xuICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgIH1cblxuICAgIC8vIDIuIFRyYWRlIFJvdXRlIEN1cnZlc1xuICAgIGZvciAoY29uc3Qgcm91dGUgb2YgUk9VVEVTKSB7XG4gICAgICBjb25zdCBmcm9tID0gSFVCU1tyb3V0ZS5mcm9tXTtcbiAgICAgIGNvbnN0IHRvID0gSFVCU1tyb3V0ZS50b107XG4gICAgICBjb25zdCB4MCA9IGZyb20ubnggKiB3O1xuICAgICAgY29uc3QgeTAgPSBmcm9tLm55ICogaDtcbiAgICAgIGNvbnN0IHgxID0gdG8ubnggKiB3O1xuICAgICAgY29uc3QgeTEgPSB0by5ueSAqIGg7XG4gICAgICBjb25zdCBjeCA9ICgoZnJvbS5ueCArIHRvLm54KSAqIDAuNSArIHJvdXRlLmN1cnZlRHgpICogdztcbiAgICAgIGNvbnN0IGN5ID0gKChmcm9tLm55ICsgdG8ubnkpICogMC41ICsgcm91dGUuY3VydmVEeSkgKiBoO1xuXG4gICAgICBjb25zdCBpc1N0b3JtID1cbiAgICAgICAgc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSAmJiBzdGF0ZS5zYW5kc3Rvcm0ucm91dGVJZCA9PT0gcm91dGUuaWQ7XG4gICAgICBjb25zdCBpc01pdGlnYXRlZCA9IGlzU3Rvcm0gJiYgc3RhdGUuc2FuZHN0b3JtLm1pdGlnYXRlZDtcblxuICAgICAgLy8gU29mdCB1bmRlci1nbG93IHBhdGhcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHgwLCB5MCk7XG4gICAgICBjdHgucXVhZHJhdGljQ3VydmVUbyhjeCwgY3ksIHgxLCB5MSk7XG4gICAgICBjdHgubGluZVdpZHRoID0gaXNTdG9ybSAmJiAhaXNNaXRpZ2F0ZWQgPyA4IDogNjtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9XG4gICAgICAgIGlzU3Rvcm0gJiYgIWlzTWl0aWdhdGVkXG4gICAgICAgICAgPyAncmdiYSgxODQsIDkzLCA1OSwgMC40MiknXG4gICAgICAgICAgOiByb3V0ZS5jYXJnbyA9PT0gJ3NhbHQnXG4gICAgICAgICAgICA/ICdyZ2JhKDQ2LCAxMjUsIDEwNywgMC4yOCknXG4gICAgICAgICAgICA6ICdyZ2JhKDIwMCwgMTU1LCA2MCwgMC4zNCknO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBBbmltYXRlZCBkYXNoZWQgY2FyYXZhbiBmbG93IGxpbmVcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oeDAsIHkwKTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKGN4LCBjeSwgeDEsIHkxKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjY7XG4gICAgICBjdHguc2V0TGluZURhc2goWzgsIDZdKTtcbiAgICAgIGN0eC5saW5lRGFzaE9mZnNldCA9IC10aGlzLmFuaW1UaW1lICogKGlzU3Rvcm0gJiYgIWlzTWl0aWdhdGVkID8gMTAgOiAyOCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPVxuICAgICAgICBpc1N0b3JtICYmICFpc01pdGlnYXRlZFxuICAgICAgICAgID8gJyNCODVEM0InXG4gICAgICAgICAgOiByb3V0ZS5jYXJnbyA9PT0gJ3NhbHQnXG4gICAgICAgICAgICA/ICcjMkU3RDZCJ1xuICAgICAgICAgICAgOiAnI0E2NzgxRSc7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIDMuIEFuaW1hdGVkIENhbWVsIENhcmF2YW5zXG4gICAgY29uc3QgY2FyYXZhblNpemUgPSBNYXRoLm1heCgyNCwgTWF0aC5taW4oNDAsIHcgKiAwLjA1OCkpO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNhcmF2YW5zKSB7XG4gICAgICBjb25zdCBmcm9tID0gSFVCU1tjLnJvdXRlLmZyb21dO1xuICAgICAgY29uc3QgdG8gPSBIVUJTW2Mucm91dGUudG9dO1xuICAgICAgY29uc3QgdFZhbCA9IGMuZGlyZWN0aW9uID09PSAxID8gYy50IDogMSAtIGMudDtcbiAgICAgIGNvbnN0IHgwID0gZnJvbS5ueCAqIHc7XG4gICAgICBjb25zdCB5MCA9IGZyb20ubnkgKiBoO1xuICAgICAgY29uc3QgeDEgPSB0by5ueCAqIHc7XG4gICAgICBjb25zdCB5MSA9IHRvLm55ICogaDtcbiAgICAgIGNvbnN0IGN4ID0gKChmcm9tLm54ICsgdG8ubngpICogMC41ICsgYy5yb3V0ZS5jdXJ2ZUR4KSAqIHc7XG4gICAgICBjb25zdCBjeSA9ICgoZnJvbS5ueSArIHRvLm55KSAqIDAuNSArIGMucm91dGUuY3VydmVEeSkgKiBoO1xuXG4gICAgICBjb25zdCBwdCA9IHF1YWRQb2ludCh4MCwgeTAsIGN4LCBjeSwgeDEsIHkxLCB0VmFsKTtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA3ICsgYy5ib2JPZmZzZXQpICogMS42O1xuICAgICAgY29uc3QgbW92aW5nTGVmdCA9IChjLmRpcmVjdGlvbiA9PT0gMSA/IHB0LmR4IDogLXB0LmR4KSA8IDA7XG5cbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHgudHJhbnNsYXRlKHB0LngsIHB0LnkgKyBib2IpO1xuXG4gICAgICAvLyBTdWJ0bGUgc2hhZG93IHVuZGVyIGNhcmF2YW5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg0NiwgMzAsIDE4LCAwLjIyKSc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguZWxsaXBzZSgwLCBjYXJhdmFuU2l6ZSAqIDAuMjYsIGNhcmF2YW5TaXplICogMC4zOCwgMy41LCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuXG4gICAgICBpZiAodGhpcy5pbWFnZXNSZWFkeS5jYXJhdmFuKSB7XG4gICAgICAgIGlmIChtb3ZpbmdMZWZ0KSBjdHguc2NhbGUoLTEsIDEpO1xuICAgICAgICBjdHguZHJhd0ltYWdlKFxuICAgICAgICAgIHRoaXMuY2FyYXZhbkltZyxcbiAgICAgICAgICAtY2FyYXZhblNpemUgKiAwLjUsXG4gICAgICAgICAgLWNhcmF2YW5TaXplICogMC41NSxcbiAgICAgICAgICBjYXJhdmFuU2l6ZSxcbiAgICAgICAgICBjYXJhdmFuU2l6ZSxcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBjLnJvdXRlLmNhcmdvID09PSAnc2FsdCcgPyAnIzJFN0Q2QicgOiAnI0M4OUIzQyc7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYygwLCAwLCA2LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICB9XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIDQuIFNhbmRzdG9ybSBEdXN0IE92ZXJsYXkgb24gYWZmZWN0ZWQgcm91dGVcbiAgICBpZiAoc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSAmJiBzdGF0ZS5zYW5kc3Rvcm0ucm91dGVJZCkge1xuICAgICAgY29uc3Qgcm91dGUgPSBST1VURVMuZmluZCgocikgPT4gci5pZCA9PT0gc3RhdGUuc2FuZHN0b3JtLnJvdXRlSWQpO1xuICAgICAgaWYgKHJvdXRlKSB7XG4gICAgICAgIGNvbnN0IGZyb20gPSBIVUJTW3JvdXRlLmZyb21dO1xuICAgICAgICBjb25zdCB0byA9IEhVQlNbcm91dGUudG9dO1xuICAgICAgICBjb25zdCBteCA9ICgoZnJvbS5ueCArIHRvLm54KSAqIDAuNSArIHJvdXRlLmN1cnZlRHggKiAwLjUpICogdztcbiAgICAgICAgY29uc3QgbXkgPSAoKGZyb20ubnkgKyB0by5ueSkgKiAwLjUgKyByb3V0ZS5jdXJ2ZUR5ICogMC41KSAqIGg7XG4gICAgICAgIGNvbnN0IHN0b3JtUiA9IE1hdGgubWF4KDU0LCB3ICogMC4xNCk7XG5cbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgY29uc3QgYWxwaGFNdWx0ID0gc3RhdGUuc2FuZHN0b3JtLm1pdGlnYXRlZCA/IDAuMzUgOiAwLjg4O1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KG14LCBteSwgOCwgbXgsIG15LCBzdG9ybVIpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCBgcmdiYSgxODQsIDkzLCA1OSwgJHswLjQyICogYWxwaGFNdWx0fSlgKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC42NSwgYHJnYmEoMjE0LCAxNTIsIDg2LCAkezAuMjYgKiBhbHBoYU11bHR9KWApO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyMTQsIDE1MiwgODYsIDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMobXgsIG15LCBzdG9ybVIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICAvLyBTd2lybGluZyB3aW5kIHBhcnRpY2xlcyBhcm91bmQgdGhlIHN0b3JtIGNlbnRlclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE0OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBwID0gdGhpcy5kdXN0W2ldO1xuICAgICAgICAgIGNvbnN0IHB4ID0gbXggKyAocC54IC0gMC41KSAqIHN0b3JtUiAqIDEuNTtcbiAgICAgICAgICBjb25zdCBweSA9IG15ICsgKHAueSAtIDAuNSkgKiBzdG9ybVIgKiAxLjE7XG4gICAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGByZ2JhKDE5NiwgMTI4LCA2NiwgJHtwLmFscGhhICogYWxwaGFNdWx0fSlgO1xuICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgICBjdHguZWxsaXBzZShweCwgcHksIHAuciAqIDAuNywgcC5yICogMC4zLCAtMC4yNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdG9ybSBiYWRnZVxuICAgICAgICBjb25zdCBiYWRnZVRleHQgPSBzdGF0ZS5zYW5kc3Rvcm0ubWl0aWdhdGVkXG4gICAgICAgICAgPyAnUkVMSUVGIEdVSURFUyBBQ1RJVkUnXG4gICAgICAgICAgOiAnU0FORFNUT1JNIERFTEFZJztcbiAgICAgICAgY3R4LmZvbnQgPSAnNzAwIDEwcHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlJztcbiAgICAgICAgY29uc3QgdHcgPSBjdHgubWVhc3VyZVRleHQoYmFkZ2VUZXh0KS53aWR0aCArIDE0O1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gc3RhdGUuc2FuZHN0b3JtLm1pdGlnYXRlZCA/ICcjMkU3RDZCJyA6ICcjOUUzRDIyJztcbiAgICAgICAgdGhpcy5yb3VuZFJlY3QoY3R4LCBteCAtIHR3IC8gMiwgbXkgLSAxMSwgdHcsIDIwLCA2KTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjRkRGNkU3JztcbiAgICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICAgIGN0eC5maWxsVGV4dChiYWRnZVRleHQsIG14LCBteSAtIDEpO1xuICAgICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIEh1YiBMYW5kbWFya3MgJiBOYW1lcGxhdGVzXG4gICAgY29uc3QgaHViU2l6ZSA9IE1hdGgubWF4KDMyLCBNYXRoLm1pbig0OCwgdyAqIDAuMDcyKSk7XG4gICAgZm9yIChjb25zdCBodWJJZCBvZiBIVUJfT1JERVIpIHtcbiAgICAgIGNvbnN0IGNmZyA9IEhVQlNbaHViSWRdO1xuICAgICAgY29uc3QgaHViU3RhdGUgPSBzdGF0ZS5odWJzW2h1YklkXTtcbiAgICAgIGNvbnN0IGh4ID0gY2ZnLm54ICogdztcbiAgICAgIGNvbnN0IGh5ID0gY2ZnLm55ICogaDtcbiAgICAgIGNvbnN0IHNlbGVjdGVkID0gc3RhdGUuc2VsZWN0ZWRIdWJJZCA9PT0gaHViSWQ7XG5cbiAgICAgIGN0eC5zYXZlKCk7XG5cbiAgICAgIC8vIFNlbGVjdGlvbiByaW5nXG4gICAgICBpZiAoc2VsZWN0ZWQpIHtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNDODlCM0MnO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKGh4LCBoeSwgaHViU2l6ZSAqIDAuNjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgfVxuXG4gICAgICAvLyBTb2Z0IHBhcmNobWVudCBtZWRhbGxpb24gdW5kZXIgY2l0YWRlbFxuICAgICAgY3R4LmZpbGxTdHlsZSA9XG4gICAgICAgIGNmZy5yb2xlID09PSAnc2FsdF9taW5lJ1xuICAgICAgICAgID8gJ3JnYmEoNDYsIDEyNSwgMTA3LCAwLjI0KSdcbiAgICAgICAgICA6IGNmZy5yb2xlID09PSAnZ29sZF9maWVsZCdcbiAgICAgICAgICAgID8gJ3JnYmEoMjI5LCAxODUsIDc4LCAwLjMyKSdcbiAgICAgICAgICAgIDogJ3JnYmEoMjQ0LCAyMzEsIDIwNiwgMC43MiknO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhoeCwgaHksIGh1YlNpemUgKiAwLjUyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNDYsIDMwLCAxOCwgMC40NSknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuNDtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgaWYgKHRoaXMuaW1hZ2VzUmVhZHkuaHViKSB7XG4gICAgICAgIGN0eC5kcmF3SW1hZ2UoXG4gICAgICAgICAgdGhpcy5odWJJbWcsXG4gICAgICAgICAgaHggLSBodWJTaXplICogMC40OCxcbiAgICAgICAgICBoeSAtIGh1YlNpemUgKiAwLjUyLFxuICAgICAgICAgIGh1YlNpemUgKiAwLjk2LFxuICAgICAgICAgIGh1YlNpemUgKiAwLjk2LFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICAvLyBUb2xsIHN0YXRpb24gbWluaSBiYWRnZVxuICAgICAgaWYgKGNmZy5pc1RvbGxTdGF0aW9uKSB7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzJFMUUxMic7XG4gICAgICAgIHRoaXMucm91bmRSZWN0KGN0eCwgaHggKyBodWJTaXplICogMC4yNiwgaHkgLSBodWJTaXplICogMC41LCAzNCwgMTUsIDQpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNFNUI5NEUnO1xuICAgICAgICBjdHguZm9udCA9ICc3MDAgOXB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgICBjdHguZmlsbFRleHQoYCR7c3RhdGUudGFyaWZmUmF0ZX0lYCwgaHggKyBodWJTaXplICogMC4yNiArIDE3LCBoeSAtIGh1YlNpemUgKiAwLjUgKyA3LjUpO1xuICAgICAgfVxuXG4gICAgICAvLyBDcmlzcCBQYXJjaG1lbnQgTmFtZXBsYXRlIGJlbG93IGh1YlxuICAgICAgY29uc3QgbGFiZWwgPSBjZmcubmFtZTtcbiAgICAgIGN0eC5mb250ID0gJzcwMCAxMnB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgY29uc3QgbHcgPSBNYXRoLm1heCg2NiwgY3R4Lm1lYXN1cmVUZXh0KGxhYmVsKS53aWR0aCArIDE2KTtcbiAgICAgIGNvbnN0IHBsYXRlWSA9IGh5ICsgaHViU2l6ZSAqIDAuNDQ7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSBzZWxlY3RlZCA/ICcjMkUxRTEyJyA6ICdyZ2JhKDI0OCwgMjM4LCAyMTcsIDAuOTQpJztcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IHNlbGVjdGVkID8gJyNFNUI5NEUnIDogJyM4QzYyMTQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuMjU7XG4gICAgICB0aGlzLnJvdW5kUmVjdChjdHgsIGh4IC0gbHcgLyAyLCBwbGF0ZVksIGx3LCAyMCwgNSk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gc2VsZWN0ZWQgPyAnI0Y4RUVEOScgOiAnIzJFMUUxMic7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICBjdHguZmlsbFRleHQobGFiZWwsIGh4LCBwbGF0ZVkgKyAxMCk7XG5cbiAgICAgIC8vIFRpbnkgR29sZCAvIFNhbHQgc3RvY2sgbWljcm8tYmFycyB1bmRlciBuYW1lcGxhdGVcbiAgICAgIGNvbnN0IGJhclcgPSBsdyAtIDEwO1xuICAgICAgY29uc3QgYnggPSBoeCAtIGJhclcgLyAyO1xuICAgICAgY29uc3QgYnkgPSBwbGF0ZVkgKyAyMjtcbiAgICAgIGNvbnN0IGdvbGRGcmFjID0gTWF0aC5taW4oMSwgaHViU3RhdGUuZ29sZFN0b2NrIC8gMzgwKTtcbiAgICAgIGNvbnN0IHNhbHRGcmFjID0gTWF0aC5taW4oMSwgaHViU3RhdGUuc2FsdFN0b2NrIC8gMzgwKTtcblxuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDQ2LCAzMCwgMTgsIDAuMjUpJztcbiAgICAgIGN0eC5maWxsUmVjdChieCwgYnksIGJhclcsIDMpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjQzg5QjNDJztcbiAgICAgIGN0eC5maWxsUmVjdChieCwgYnksIGJhclcgKiBnb2xkRnJhYywgMyk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg0NiwgMzAsIDE4LCAwLjI1KSc7XG4gICAgICBjdHguZmlsbFJlY3QoYngsIGJ5ICsgNCwgYmFyVywgMyk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyMyRTdENkInO1xuICAgICAgY3R4LmZpbGxSZWN0KGJ4LCBieSArIDQsIGJhclcgKiBzYWx0RnJhYywgMyk7XG5cbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gNi4gRmxvYXRpbmcgQ3ljbGUgQXJyaXZhbCBOdW1iZXJzXG4gICAgZm9yIChjb25zdCBwb3Agb2YgdGhpcy5wb3BzKSB7XG4gICAgICBjb25zdCBhbHBoYSA9IE1hdGgubWF4KDAsIDEgLSBwb3AubGlmZSAvIHBvcC5tYXhMaWZlKTtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguZ2xvYmFsQWxwaGEgPSBhbHBoYTtcbiAgICAgIGN0eC5mb250ID0gJzcwMCAxMnB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgICBjb25zdCB0dyA9IGN0eC5tZWFzdXJlVGV4dChwb3AudGV4dCkud2lkdGggKyAxMjtcbiAgICAgIGNvbnN0IHB4ID0gcG9wLnggKiB3O1xuICAgICAgY29uc3QgcHkgPSBwb3AueSAqIGg7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ4LCAyMzgsIDIxNywgMC45MiknO1xuICAgICAgdGhpcy5yb3VuZFJlY3QoY3R4LCBweCAtIHR3IC8gMiwgcHkgLSAxMCwgdHcsIDIwLCA2KTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gcG9wLmNvbG9yO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KHBvcC50ZXh0LCBweCwgcHkpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByb3VuZFJlY3QoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICB3OiBudW1iZXIsXG4gICAgaDogbnVtYmVyLFxuICAgIHI6IG51bWJlcixcbiAgKTogdm9pZCB7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeCArIHIsIHkpO1xuICAgIGN0eC5saW5lVG8oeCArIHcgLSByLCB5KTtcbiAgICBjdHgucXVhZHJhdGljQ3VydmVUbyh4ICsgdywgeSwgeCArIHcsIHkgKyByKTtcbiAgICBjdHgubGluZVRvKHggKyB3LCB5ICsgaCAtIHIpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHggKyB3LCB5ICsgaCwgeCArIHcgLSByLCB5ICsgaCk7XG4gICAgY3R4LmxpbmVUbyh4ICsgciwgeSArIGgpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHgsIHkgKyBoLCB4LCB5ICsgaCAtIHIpO1xuICAgIGN0eC5saW5lVG8oeCwgeSArIHIpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHgsIHksIHggKyByLCB5KTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBST1VURVMsIFNFQVNPTlMgfSBmcm9tICcuL2NvbnRlbnQnO1xuaW1wb3J0IHR5cGUge1xuICBFZHVjYXRpb25hbFBvcHVwLFxuICBFeGNoYW5nZVBvbGljeSxcbiAgR2FtZVN0YXRlLFxuICBIdWJJZCxcbiAgSHViU3RhdGUsXG4gIEluZmxhdGlvblpvbmUsXG4gIFJvdXRlSWQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX0NZQ0xFUyA9IDE4O1xuZXhwb3J0IGNvbnN0IEVNRVJHRU5DWV9SRVNFUlZFX0NPU1QgPSAxMjA7XG5jb25zdCBIQUpKX1JFUVVJUkVNRU5UUyA9IFs0NTAsIDYwMCwgNzUwXTtcblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHYpKTtcbn1cblxuZnVuY3Rpb24gcm91bmQxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLnJvdW5kKHYgKiAxMCkgLyAxMDtcbn1cblxuZnVuY3Rpb24gcm91bmQyKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLnJvdW5kKHYgKiAxMDApIC8gMTAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0SW5mbGF0aW9uWm9uZShpbmZsYXRpb246IG51bWJlcik6IEluZmxhdGlvblpvbmUge1xuICBpZiAoaW5mbGF0aW9uID49IDMwKSByZXR1cm4gJ2NyaXRpY2FsJztcbiAgaWYgKGluZmxhdGlvbiA+PSAyMCkgcmV0dXJuICdkYW5nZXInO1xuICBpZiAoaW5mbGF0aW9uID49IDEwKSByZXR1cm4gJ3dhcm5pbmcnO1xuICByZXR1cm4gJ3NhZmUnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbEh1YnMoKTogUmVjb3JkPEh1YklkLCBIdWJTdGF0ZT4ge1xuICByZXR1cm4ge1xuICAgIHRhZ2hhemE6IHsgaWQ6ICd0YWdoYXphJywgZ29sZFN0b2NrOiAxMTAsIHNhbHRTdG9jazogMzIwLCBjYXJhdmFuc1RoaXNDeWNsZTogNiB9LFxuICAgIHRpbWJ1a3R1OiB7IGlkOiAndGltYnVrdHUnLCBnb2xkU3RvY2s6IDIxMCwgc2FsdFN0b2NrOiAyMzAsIGNhcmF2YW5zVGhpc0N5Y2xlOiAxMCB9LFxuICAgIGdhbzogeyBpZDogJ2dhbycsIGdvbGRTdG9jazogMTg1LCBzYWx0U3RvY2s6IDE5MCwgY2FyYXZhbnNUaGlzQ3ljbGU6IDggfSxcbiAgICBiYW1idWs6IHsgaWQ6ICdiYW1idWsnLCBnb2xkU3RvY2s6IDM0MCwgc2FsdFN0b2NrOiAxMjAsIGNhcmF2YW5zVGhpc0N5Y2xlOiA3IH0sXG4gICAgbmlhbmk6IHsgaWQ6ICduaWFuaScsIGdvbGRTdG9jazogMjgwLCBzYWx0U3RvY2s6IDIyMCwgY2FyYXZhbnNUaGlzQ3ljbGU6IDExIH0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoYmVzdFNjb3JlID0gMCwgc2hvd1R1dG9yaWFsID0gdHJ1ZSk6IEdhbWVTdGF0ZSB7XG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHBhdXNlZDogZmFsc2UsXG4gICAgYXV0b0FkdmFuY2U6IGZhbHNlLFxuICAgIGN5Y2xlOiAxLFxuICAgIG1heEN5Y2xlczogTUFYX0NZQ0xFUyxcbiAgICB5ZWFyOiAxLFxuICAgIHNlYXNvbkluZGV4OiAwLFxuICAgIHNlYXNvbk5hbWU6IFNFQVNPTlNbMF0sXG5cbiAgICBidWxsaW9uOiAxMjAwLFxuICAgIGluZmxhdGlvbjogNC4wLFxuICAgIGdvbGRTYWx0UmF0aW86IDEuMCxcbiAgICBkaXBsb21hY3k6IDU4LFxuICAgIGNhcmF2YW5Wb2x1bWU6IDI0LFxuICAgIHNjb3JlOiAwLFxuICAgIGJlc3RTY29yZSxcblxuICAgIHRhcmlmZlJhdGU6IDgsXG4gICAgZXhjaGFuZ2VQb2xpY3k6ICdiYWxhbmNlZCcsXG4gICAgZ3JhZHVhbFJlbGVhc2VFbmFibGVkOiBmYWxzZSxcbiAgICBncmFkdWFsUmVsZWFzZVJhdGU6IDkwLFxuXG4gICAgaHViczogY3JlYXRlSW5pdGlhbEh1YnMoKSxcbiAgICBzZWxlY3RlZEh1YklkOiBudWxsLFxuICAgIHNhbmRzdG9ybToge1xuICAgICAgYWN0aXZlOiBmYWxzZSxcbiAgICAgIHJvdXRlSWQ6IG51bGwsXG4gICAgICByb3V0ZUxhYmVsOiAnJyxcbiAgICAgIGN5Y2xlc1JlbWFpbmluZzogMCxcbiAgICAgIG1pdGlnYXRlZDogZmFsc2UsXG4gICAgfSxcbiAgICBoYWpqOiB7XG4gICAgICBuZXh0Q3ljbGU6IDYsXG4gICAgICByZXF1aXJlZEdvbGQ6IEhBSkpfUkVRVUlSRU1FTlRTWzBdLFxuICAgICAgZnVuZGVkR29sZDogMCxcbiAgICAgIGNvbXBsZXRlZENvdW50OiAwLFxuICAgICAgbGFzdFJlc3VsdDogJ25vbmUnLFxuICAgIH0sXG4gICAgaGlzdG9yeTogW1xuICAgICAge1xuICAgICAgICBjeWNsZTogMSxcbiAgICAgICAgaW5mbGF0aW9uOiA0LjAsXG4gICAgICAgIHJhdGlvOiAxLjAsXG4gICAgICAgIGJ1bGxpb246IDEyMDAsXG4gICAgICAgIGNhcmF2YW5Wb2x1bWU6IDI0LFxuICAgICAgfSxcbiAgICBdLFxuICAgIGxhc3RSZXBvcnQ6IHtcbiAgICAgIGN5Y2xlOiAxLFxuICAgICAgc2Vhc29uTmFtZTogU0VBU09OU1swXSxcbiAgICAgIHRvbGxSZXZlbnVlOiAwLFxuICAgICAgZXhjaGFuZ2VOZXRHb2xkOiAwLFxuICAgICAgZ3JhZHVhbFJlbGVhc2VkOiAwLFxuICAgICAgZW1lcmdlbmN5U3BlbnQ6IDAsXG4gICAgICBpbmZsYXRpb25EZWx0YTogMCxcbiAgICAgIHN1bW1hcnk6XG4gICAgICAgICdDYXJhdmFucyBhcmUgbG9hZGVkIGF0IFRhZ2hhemEgYW5kIEJhbWJ1ay4gU2V0IHlvdXIgcG9saWNpZXMgYW5kIGFkdmFuY2UgdGhlIGZpcnN0IHRyYWRlIGN5Y2xlLicsXG4gICAgfSxcblxuICAgIHR1dG9yaWFsQWN0aXZlOiBzaG93VHV0b3JpYWwsXG4gICAgdHV0b3JpYWxTdGVwSW5kZXg6IDAsXG4gICAgc2VlblBvcHVwczogW10sXG4gICAgYWN0aXZlUG9wdXA6IG51bGwsXG4gICAgZ2xvc3NhcnlPcGVuOiBmYWxzZSxcblxuICAgIG91dGNvbWU6ICdub25lJyxcbiAgICBvdXRjb21lVGl0bGU6ICcnLFxuICAgIG91dGNvbWVTdW1tYXJ5OiAnJyxcbiAgICBsaXZlczogMyxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVzdGltYXRlQ2FyYXZhblZvbHVtZShcbiAgdGFyaWZmUmF0ZTogbnVtYmVyLFxuICBzYW5kc3Rvcm1BY3RpdmU6IGJvb2xlYW4sXG4gIHNhbmRzdG9ybU1pdGlnYXRlZDogYm9vbGVhbixcbik6IG51bWJlciB7XG4gIC8vIFN3ZWV0IHNwb3QgYXJvdW5kIDUlXHUyMDEzMTAlIHRhcmlmZjsgaGlnaCB0YXJpZmZzIGRpc2NvdXJhZ2UgbWVyY2hhbnRzXG4gIGNvbnN0IHRhcmlmZkZhY3RvciA9IGNsYW1wKDEuMjQgLSB0YXJpZmZSYXRlICogMC4wMzIsIDAuMzUsIDEuMTgpO1xuICBjb25zdCBiYXNlVm9sdW1lID0gMjUgKiB0YXJpZmZGYWN0b3I7XG4gIGNvbnN0IHN0b3JtUGVuYWx0eSA9IHNhbmRzdG9ybUFjdGl2ZSAmJiAhc2FuZHN0b3JtTWl0aWdhdGVkID8gMC40NSA6IDEuMDtcbiAgcmV0dXJuIE1hdGgubWF4KDQsIE1hdGgucm91bmQoYmFzZVZvbHVtZSAqIHN0b3JtUGVuYWx0eSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXN0aW1hdGVUb2xsUmV2ZW51ZShcbiAgdGFyaWZmUmF0ZTogbnVtYmVyLFxuICBjYXJhdmFuVm9sdW1lOiBudW1iZXIsXG4pOiBudW1iZXIge1xuICAvLyBFYWNoIGNhcmF2YW4gY2FycmllcyB+MTggTWl0aHFhbHMgb2YgdGF4YWJsZSBjYXJnbyB2YWx1ZVxuICByZXR1cm4gTWF0aC5yb3VuZChjYXJhdmFuVm9sdW1lICogMTggKiAodGFyaWZmUmF0ZSAvIDEwMCkgKiAzLjEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVNjb3JlKHN0YXRlOiBHYW1lU3RhdGUpOiBudW1iZXIge1xuICBjb25zdCBidWxsaW9uU2NvcmUgPSBNYXRoLm1pbigxODAwLCBNYXRoLnJvdW5kKHN0YXRlLmJ1bGxpb24gKiAwLjY1KSk7XG4gIGNvbnN0IHN0YWJpbGl0eVNjb3JlID0gTWF0aC5yb3VuZChNYXRoLm1heCgwLCAzMCAtIHN0YXRlLmluZmxhdGlvbikgKiA0Mik7XG4gIGNvbnN0IGRpcGxvbWFjeVNjb3JlID0gTWF0aC5yb3VuZChzdGF0ZS5kaXBsb21hY3kgKiAxNik7XG4gIGNvbnN0IGN5Y2xlQm9udXMgPSAoc3RhdGUuY3ljbGUgLSAxKSAqIDU1O1xuICByZXR1cm4gTWF0aC5tYXgoMCwgYnVsbGlvblNjb3JlICsgc3RhYmlsaXR5U2NvcmUgKyBkaXBsb21hY3lTY29yZSArIGN5Y2xlQm9udXMpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0VGFyaWZmKHN0YXRlOiBHYW1lU3RhdGUsIHJhdGU6IG51bWJlcik6IHZvaWQge1xuICBzdGF0ZS50YXJpZmZSYXRlID0gY2xhbXAoTWF0aC5yb3VuZChyYXRlKSwgMiwgMjUpO1xuICBzdGF0ZS5jYXJhdmFuVm9sdW1lID0gZXN0aW1hdGVDYXJhdmFuVm9sdW1lKFxuICAgIHN0YXRlLnRhcmlmZlJhdGUsXG4gICAgc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSxcbiAgICBzdGF0ZS5zYW5kc3Rvcm0ubWl0aWdhdGVkLFxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0RXhjaGFuZ2VQb2xpY3koXG4gIHN0YXRlOiBHYW1lU3RhdGUsXG4gIHBvbGljeTogRXhjaGFuZ2VQb2xpY3ksXG4pOiB2b2lkIHtcbiAgc3RhdGUuZXhjaGFuZ2VQb2xpY3kgPSBwb2xpY3k7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRHcmFkdWFsUmVsZWFzZShcbiAgc3RhdGU6IEdhbWVTdGF0ZSxcbiAgZW5hYmxlZDogYm9vbGVhbixcbiAgcmF0ZT86IG51bWJlcixcbik6IHZvaWQge1xuICBzdGF0ZS5ncmFkdWFsUmVsZWFzZUVuYWJsZWQgPSBlbmFibGVkO1xuICBpZiAocmF0ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgc3RhdGUuZ3JhZHVhbFJlbGVhc2VSYXRlID0gY2xhbXAocmF0ZSwgNjAsIDE0MCk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlcGxveUVtZXJnZW5jeVJlc2VydmVzKHN0YXRlOiBHYW1lU3RhdGUpOiB7XG4gIG9rOiBib29sZWFuO1xuICBtZXNzYWdlOiBzdHJpbmc7XG59IHtcbiAgaWYgKCFzdGF0ZS5zYW5kc3Rvcm0uYWN0aXZlKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnQWxsIGNhcmF2YW4gcm91dGVzIGFyZSBjdXJyZW50bHkgY2xlYXIuJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5zYW5kc3Rvcm0ubWl0aWdhdGVkKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUmVsaWVmIGNhcmF2YW5zIGFyZSBhbHJlYWR5IGRlcGxveWVkIScgfTtcbiAgfVxuICBpZiAoc3RhdGUuYnVsbGlvbiA8IEVNRVJHRU5DWV9SRVNFUlZFX0NPU1QpIHtcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IGZhbHNlLFxuICAgICAgbWVzc2FnZTogYE5lZWQgJHtFTUVSR0VOQ1lfUkVTRVJWRV9DT1NUfSBNaXRocWFscyB0byBkaXNwYXRjaCByZWxpZWYgY2FyYXZhbnMuYCxcbiAgICB9O1xuICB9XG5cbiAgc3RhdGUuYnVsbGlvbiAtPSBFTUVSR0VOQ1lfUkVTRVJWRV9DT1NUO1xuICBzdGF0ZS5zYW5kc3Rvcm0ubWl0aWdhdGVkID0gdHJ1ZTtcbiAgc3RhdGUuY2FyYXZhblZvbHVtZSA9IGVzdGltYXRlQ2FyYXZhblZvbHVtZShcbiAgICBzdGF0ZS50YXJpZmZSYXRlLFxuICAgIHN0YXRlLnNhbmRzdG9ybS5hY3RpdmUsXG4gICAgdHJ1ZSxcbiAgKTtcbiAgc3RhdGUuZGlwbG9tYWN5ID0gY2xhbXAoc3RhdGUuZGlwbG9tYWN5ICsgNCwgMCwgMTAwKTtcbiAgc3RhdGUuaW5mbGF0aW9uID0gcm91bmQxKE1hdGgubWF4KDEuNSwgc3RhdGUuaW5mbGF0aW9uIC0gMS4yKSk7XG4gIHN0YXRlLmxhc3RSZXBvcnQgPSB7XG4gICAgLi4uc3RhdGUubGFzdFJlcG9ydCxcbiAgICBlbWVyZ2VuY3lTcGVudDogc3RhdGUubGFzdFJlcG9ydC5lbWVyZ2VuY3lTcGVudCArIEVNRVJHRU5DWV9SRVNFUlZFX0NPU1QsXG4gICAgc3VtbWFyeTogYEVtZXJnZW5jeSBndWlkZXMgJiByZWxpZWYgY2FtZWxzIGNsZWFyZWQgJHtzdGF0ZS5zYW5kc3Rvcm0ucm91dGVMYWJlbH0hIFNhbHQgZmxvdyByZXN0b3JlZC5gLFxuICB9O1xuICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gIHJldHVybiB7XG4gICAgb2s6IHRydWUsXG4gICAgbWVzc2FnZTogJ1JlbGllZiBjYXJhdmFucyBkaXNwYXRjaGVkISBSb3V0ZSBzdGFiaWxpemVkLicsXG4gIH07XG59XG5cbmZ1bmN0aW9uIHRyaWdnZXJQb3B1cE9uY2UoXG4gIHN0YXRlOiBHYW1lU3RhdGUsXG4gIHBvcHVwOiBFZHVjYXRpb25hbFBvcHVwLFxuKTogdm9pZCB7XG4gIGlmIChzdGF0ZS5zZWVuUG9wdXBzLmluY2x1ZGVzKHBvcHVwLmlkKSkgcmV0dXJuO1xuICBzdGF0ZS5zZWVuUG9wdXBzLnB1c2gocG9wdXAuaWQpO1xuICBzdGF0ZS5hY3RpdmVQb3B1cCA9IHBvcHVwO1xuICBzdGF0ZS5hdXRvQWR2YW5jZSA9IGZhbHNlO1xufVxuXG5mdW5jdGlvbiBwaWNrU2FuZHN0b3JtUm91dGUoY3ljbGU6IG51bWJlcik6IFJvdXRlSWQge1xuICBjb25zdCBzdG9ybVJvdXRlczogUm91dGVJZFtdID0gW1xuICAgICd0YWdoYXphX3RpbWJ1a3R1JyxcbiAgICAndGltYnVrdHVfZ2FvJyxcbiAgICAndGltYnVrdHVfbmlhbmknLFxuICBdO1xuICByZXR1cm4gc3Rvcm1Sb3V0ZXNbY3ljbGUgJSBzdG9ybVJvdXRlcy5sZW5ndGhdO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEFkdmFuY2VSZXN1bHQge1xuICBzYW5kc3Rvcm1UcmlnZ2VyZWQ6IGJvb2xlYW47XG4gIGhhampPY2N1cnJlZDogYm9vbGVhbjtcbiAgaW5mbGF0aW9uV2FybmluZzogYm9vbGVhbjtcbiAgZ2FtZUVuZGVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWR2YW5jZUN5Y2xlKHN0YXRlOiBHYW1lU3RhdGUpOiBBZHZhbmNlUmVzdWx0IHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0YXRlLm91dGNvbWUgIT09ICdub25lJykge1xuICAgIHJldHVybiB7XG4gICAgICBzYW5kc3Rvcm1UcmlnZ2VyZWQ6IGZhbHNlLFxuICAgICAgaGFqak9jY3VycmVkOiBmYWxzZSxcbiAgICAgIGluZmxhdGlvbldhcm5pbmc6IGZhbHNlLFxuICAgICAgZ2FtZUVuZGVkOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgY29uc3QgcHJldkluZmxhdGlvbiA9IHN0YXRlLmluZmxhdGlvbjtcbiAgbGV0IHNhbmRzdG9ybVRyaWdnZXJlZCA9IGZhbHNlO1xuICBsZXQgaGFqak9jY3VycmVkID0gZmFsc2U7XG4gIGxldCBpbmZsYXRpb25XYXJuaW5nID0gZmFsc2U7XG5cbiAgLy8gMS4gRXZhbHVhdGUgY2FyYXZhbiB0cmFmZmljICYgdG9sbCByZXZlbnVlIGZvciB0aGUgY2xvc2luZyBjeWNsZVxuICBjb25zdCB2b2x1bWUgPSBlc3RpbWF0ZUNhcmF2YW5Wb2x1bWUoXG4gICAgc3RhdGUudGFyaWZmUmF0ZSxcbiAgICBzdGF0ZS5zYW5kc3Rvcm0uYWN0aXZlLFxuICAgIHN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWQsXG4gICk7XG4gIHN0YXRlLmNhcmF2YW5Wb2x1bWUgPSB2b2x1bWU7XG4gIGNvbnN0IHRvbGxSZXZlbnVlID0gZXN0aW1hdGVUb2xsUmV2ZW51ZShzdGF0ZS50YXJpZmZSYXRlLCB2b2x1bWUpO1xuXG4gIC8vIDIuIEFwcGx5IEdvbGQtdG8tU2FsdCBFeGNoYW5nZSBQb2xpY3lcbiAgbGV0IGV4Y2hhbmdlTmV0R29sZCA9IDA7XG4gIGxldCBzYWx0Rmxvd0JvbnVzID0gMDtcbiAgbGV0IGluZmxhdGlvblBvbGljeUVmZmVjdCA9IDA7XG4gIGxldCByYXRpb1RhcmdldFNoaWZ0ID0gMDtcblxuICBpZiAoc3RhdGUuZXhjaGFuZ2VQb2xpY3kgPT09ICdjb25zZXJ2ZV9nb2xkJykge1xuICAgIC8vIEhvbGQgZ29sZCBpbiB0cmVhc3VyeSAtPiBzYXZlcyBidWxsaW9uICYgY29vbHMgaW5mbGF0aW9uLCBidXQgc2xvd3Mgc2FsdCBpbXBvcnRzIHNsaWdodGx5XG4gICAgZXhjaGFuZ2VOZXRHb2xkID0gNDU7XG4gICAgc2FsdEZsb3dCb251cyA9IC0xODtcbiAgICBpbmZsYXRpb25Qb2xpY3lFZmZlY3QgPSAtMS4xO1xuICAgIHJhdGlvVGFyZ2V0U2hpZnQgPSAtMC4wNztcbiAgfSBlbHNlIGlmIChzdGF0ZS5leGNoYW5nZVBvbGljeSA9PT0gJ3N1YnNpZGl6ZV9zYWx0Jykge1xuICAgIC8vIFNwZW5kIGJ1bGxpb24gdG8gYnJpbmcgZXh0cmEgVGFnaGF6YSBzYWx0IC0+IHN0cm9uZ2x5IGNvb2xzIGluZmxhdGlvbiAmIGJvb3N0cyBkaXBsb21hY3lcbiAgICBleGNoYW5nZU5ldEdvbGQgPSAtNTU7XG4gICAgc2FsdEZsb3dCb251cyA9IDM2O1xuICAgIGluZmxhdGlvblBvbGljeUVmZmVjdCA9IC0xLjc7XG4gICAgcmF0aW9UYXJnZXRTaGlmdCA9IC0wLjE7XG4gIH0gZWxzZSB7XG4gICAgLy8gQmFsYW5jZWQgMToxIGV4Y2hhbmdlXG4gICAgZXhjaGFuZ2VOZXRHb2xkID0gMTU7XG4gICAgc2FsdEZsb3dCb251cyA9IDg7XG4gICAgaW5mbGF0aW9uUG9saWN5RWZmZWN0ID0gLTAuNDtcbiAgICByYXRpb1RhcmdldFNoaWZ0ID0gMDtcbiAgfVxuXG4gIC8vIDMuIEdyYWR1YWwgUmVsZWFzZSBTdHJhdGVneSAocHJlLWZ1bmRpbmcgdGhlIHVwY29taW5nIEhhamogc21vb3RobHkpXG4gIGxldCBncmFkdWFsUmVsZWFzZWQgPSAwO1xuICBsZXQgZ3JhZHVhbEluZmxhdGlvbkJ1bXAgPSAwO1xuICBjb25zdCByZW1haW5pbmdIYWpqTmVlZCA9IE1hdGgubWF4KFxuICAgIDAsXG4gICAgc3RhdGUuaGFqai5yZXF1aXJlZEdvbGQgLSBzdGF0ZS5oYWpqLmZ1bmRlZEdvbGQsXG4gICk7XG5cbiAgaWYgKHN0YXRlLmdyYWR1YWxSZWxlYXNlRW5hYmxlZCAmJiByZW1haW5pbmdIYWpqTmVlZCA+IDApIHtcbiAgICBncmFkdWFsUmVsZWFzZWQgPSBNYXRoLm1pbihcbiAgICAgIHN0YXRlLmdyYWR1YWxSZWxlYXNlUmF0ZSxcbiAgICAgIHJlbWFpbmluZ0hhampOZWVkLFxuICAgICAgTWF0aC5tYXgoMCwgc3RhdGUuYnVsbGlvbiArIHRvbGxSZXZlbnVlICsgZXhjaGFuZ2VOZXRHb2xkIC0gNjApLFxuICAgICk7XG4gICAgaWYgKGdyYWR1YWxSZWxlYXNlZCA+IDApIHtcbiAgICAgIHN0YXRlLmhhamouZnVuZGVkR29sZCArPSBncmFkdWFsUmVsZWFzZWQ7XG4gICAgICAvLyBHZW50bGUsIGFic29yYmFibGUgaW5mbGF0aW9uIGVmZmVjdCAobXVjaCBzbWFsbGVyIHRoYW4gbHVtcC1zdW0gZHVtcCEpXG4gICAgICBncmFkdWFsSW5mbGF0aW9uQnVtcCA9IChncmFkdWFsUmVsZWFzZWQgLyAxMDApICogMC44NTtcbiAgICAgIHN0YXRlLmRpcGxvbWFjeSA9IGNsYW1wKHN0YXRlLmRpcGxvbWFjeSArIDIsIDAsIDEwMCk7XG4gICAgfVxuICB9XG5cbiAgLy8gQXBwbHkgdHJlYXN1cnkgY2hhbmdlcyBiZWZvcmUgSGFqalxuICBjb25zdCByb3lhbFVwa2VlcCA9IDY1OyAvLyBQYWxhY2UsIG9hc2lzIGd1YXJkcywgcm9hZCBtYWludGVuYW5jZVxuICBzdGF0ZS5idWxsaW9uID0gTWF0aC5yb3VuZChcbiAgICBzdGF0ZS5idWxsaW9uICsgdG9sbFJldmVudWUgKyBleGNoYW5nZU5ldEdvbGQgLSBncmFkdWFsUmVsZWFzZWQgLSByb3lhbFVwa2VlcCxcbiAgKTtcblxuICAvLyA0LiBVcGRhdGUgaHViIHN0b2NrcyAmIEdvbGQtdG8tU2FsdCBSYXRpb1xuICBjb25zdCBzdG9ybVBlbmFsdHkgPVxuICAgIHN0YXRlLnNhbmRzdG9ybS5hY3RpdmUgJiYgIXN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWQgPyAwLjUyIDogMS4wO1xuICBjb25zdCBzYWx0RGVsaXZlcmVkID0gTWF0aC5yb3VuZCgodm9sdW1lICogMTAgKyBzYWx0Rmxvd0JvbnVzKSAqIHN0b3JtUGVuYWx0eSk7XG4gIGNvbnN0IGdvbGREZWxpdmVyZWQgPSBNYXRoLnJvdW5kKHZvbHVtZSAqIDkuNSArIGdyYWR1YWxSZWxlYXNlZCAqIDAuNDUpO1xuXG4gIHN0YXRlLmh1YnMudGFnaGF6YS5zYWx0U3RvY2sgPSBjbGFtcChcbiAgICBzdGF0ZS5odWJzLnRhZ2hhemEuc2FsdFN0b2NrICsgMjQgLSBNYXRoLnJvdW5kKHZvbHVtZSAqIDAuNyksXG4gICAgOTAsXG4gICAgNDIwLFxuICApO1xuICBzdGF0ZS5odWJzLmJhbWJ1ay5nb2xkU3RvY2sgPSBjbGFtcChcbiAgICBzdGF0ZS5odWJzLmJhbWJ1ay5nb2xkU3RvY2sgKyAyMiAtIE1hdGgucm91bmQodm9sdW1lICogMC42KSxcbiAgICA5MCxcbiAgICA0MjAsXG4gICk7XG4gIHN0YXRlLmh1YnMudGltYnVrdHUuc2FsdFN0b2NrID0gY2xhbXAoXG4gICAgTWF0aC5yb3VuZChzdGF0ZS5odWJzLnRpbWJ1a3R1LnNhbHRTdG9jayAqIDAuNzUgKyBzYWx0RGVsaXZlcmVkICogMC4zNSksXG4gICAgNDAsXG4gICAgMzgwLFxuICApO1xuICBzdGF0ZS5odWJzLnRpbWJ1a3R1LmdvbGRTdG9jayA9IGNsYW1wKFxuICAgIE1hdGgucm91bmQoc3RhdGUuaHVicy50aW1idWt0dS5nb2xkU3RvY2sgKiAwLjc1ICsgZ29sZERlbGl2ZXJlZCAqIDAuMzIpLFxuICAgIDQwLFxuICAgIDM4MCxcbiAgKTtcbiAgc3RhdGUuaHVicy5nYW8uc2FsdFN0b2NrID0gY2xhbXAoXG4gICAgTWF0aC5yb3VuZChzdGF0ZS5odWJzLmdhby5zYWx0U3RvY2sgKiAwLjc1ICsgc2FsdERlbGl2ZXJlZCAqIDAuMjgpLFxuICAgIDQwLFxuICAgIDM4MCxcbiAgKTtcbiAgc3RhdGUuaHVicy5nYW8uZ29sZFN0b2NrID0gY2xhbXAoXG4gICAgTWF0aC5yb3VuZChzdGF0ZS5odWJzLmdhby5nb2xkU3RvY2sgKiAwLjc1ICsgZ29sZERlbGl2ZXJlZCAqIDAuMzgpLFxuICAgIDQwLFxuICAgIDM4MCxcbiAgKTtcbiAgc3RhdGUuaHVicy5uaWFuaS5zYWx0U3RvY2sgPSBjbGFtcChcbiAgICBNYXRoLnJvdW5kKHN0YXRlLmh1YnMubmlhbmkuc2FsdFN0b2NrICogMC43NSArIHNhbHREZWxpdmVyZWQgKiAwLjM0KSxcbiAgICA0MCxcbiAgICAzODAsXG4gICk7XG4gIHN0YXRlLmh1YnMubmlhbmkuZ29sZFN0b2NrID0gY2xhbXAoXG4gICAgTWF0aC5yb3VuZChzdGF0ZS5odWJzLm5pYW5pLmdvbGRTdG9jayAqIDAuNzUgKyBnb2xkRGVsaXZlcmVkICogMC4zNiksXG4gICAgNDAsXG4gICAgMzgwLFxuICApO1xuXG4gIC8vIFVwZGF0ZSBwZXItaHViIGNhcmF2YW4gY291bnRzIGZvciBkaXNwbGF5XG4gIGNvbnN0IGh1YlNjYWxlID0gdm9sdW1lIC8gMjQ7XG4gIHN0YXRlLmh1YnMudGFnaGF6YS5jYXJhdmFuc1RoaXNDeWNsZSA9IE1hdGgubWF4KDIsIE1hdGgucm91bmQoNiAqIGh1YlNjYWxlKSk7XG4gIHN0YXRlLmh1YnMudGltYnVrdHUuY2FyYXZhbnNUaGlzQ3ljbGUgPSBNYXRoLm1heCgzLCBNYXRoLnJvdW5kKDEwICogaHViU2NhbGUpKTtcbiAgc3RhdGUuaHVicy5nYW8uY2FyYXZhbnNUaGlzQ3ljbGUgPSBNYXRoLm1heCgyLCBNYXRoLnJvdW5kKDggKiBodWJTY2FsZSkpO1xuICBzdGF0ZS5odWJzLmJhbWJ1ay5jYXJhdmFuc1RoaXNDeWNsZSA9IE1hdGgubWF4KDIsIE1hdGgucm91bmQoNyAqIGh1YlNjYWxlKSk7XG4gIHN0YXRlLmh1YnMubmlhbmkuY2FyYXZhbnNUaGlzQ3ljbGUgPSBNYXRoLm1heCgzLCBNYXRoLnJvdW5kKDExICogaHViU2NhbGUpKTtcblxuICAvLyBSYXRpbyByZWZsZWN0cyBnb2xkIGF2YWlsYWJpbGl0eSByZWxhdGl2ZSB0byBzYWx0IGF2YWlsYWJpbGl0eVxuICBjb25zdCB0b3RhbE1hcmtldEdvbGQgPVxuICAgIHN0YXRlLmh1YnMudGltYnVrdHUuZ29sZFN0b2NrICtcbiAgICBzdGF0ZS5odWJzLmdhby5nb2xkU3RvY2sgK1xuICAgIHN0YXRlLmh1YnMubmlhbmkuZ29sZFN0b2NrO1xuICBjb25zdCB0b3RhbE1hcmtldFNhbHQgPSBNYXRoLm1heChcbiAgICAxMjAsXG4gICAgc3RhdGUuaHVicy50aW1idWt0dS5zYWx0U3RvY2sgK1xuICAgICAgc3RhdGUuaHVicy5nYW8uc2FsdFN0b2NrICtcbiAgICAgIHN0YXRlLmh1YnMubmlhbmkuc2FsdFN0b2NrLFxuICApO1xuICBjb25zdCByYXdSYXRpbyA9IHRvdGFsTWFya2V0R29sZCAvIHRvdGFsTWFya2V0U2FsdCArIHJhdGlvVGFyZ2V0U2hpZnQ7XG4gIHN0YXRlLmdvbGRTYWx0UmF0aW8gPSByb3VuZDIoXG4gICAgY2xhbXAoc3RhdGUuZ29sZFNhbHRSYXRpbyAqIDAuNDUgKyByYXdSYXRpbyAqIDAuNTUsIDAuNTUsIDEuODUpLFxuICApO1xuXG4gIC8vIDUuIEluZmxhdGlvbiBjYWxjdWxhdGlvblxuICAvLyBIaWdoIHRhcmlmZnMgY2hva2Ugc2FsdCBzdXBwbHkgLT4gcHVzaCBpbmZsYXRpb24gdXA7IHVubWl0aWdhdGVkIHNhbmRzdG9ybSAtPiBwdXNoZXMgaW5mbGF0aW9uIHVwXG4gIGNvbnN0IHRhcmlmZkluZmxhdGlvblB1c2ggPVxuICAgIHN0YXRlLnRhcmlmZlJhdGUgPiAxMiA/IChzdGF0ZS50YXJpZmZSYXRlIC0gMTIpICogMC4zMiA6IC0wLjI7XG4gIGNvbnN0IHN0b3JtSW5mbGF0aW9uUHVzaCA9XG4gICAgc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSAmJiAhc3RhdGUuc2FuZHN0b3JtLm1pdGlnYXRlZCA/IDMuOCA6IDA7XG4gIGNvbnN0IHJhdGlvSW5mbGF0aW9uUHVzaCA9XG4gICAgc3RhdGUuZ29sZFNhbHRSYXRpbyA+IDEuMTIgPyAoc3RhdGUuZ29sZFNhbHRSYXRpbyAtIDEuMTIpICogNS4wIDogLTAuMzU7XG5cbiAgbGV0IG5hdHVyYWxDb29saW5nID0gc3RhdGUuaW5mbGF0aW9uID4gNS41ID8gLTAuNjUgOiAwO1xuICBsZXQgaW5mbGF0aW9uRGVsdGEgPVxuICAgIHRhcmlmZkluZmxhdGlvblB1c2ggK1xuICAgIHN0b3JtSW5mbGF0aW9uUHVzaCArXG4gICAgcmF0aW9JbmZsYXRpb25QdXNoICtcbiAgICBncmFkdWFsSW5mbGF0aW9uQnVtcCArXG4gICAgaW5mbGF0aW9uUG9saWN5RWZmZWN0ICtcbiAgICBuYXR1cmFsQ29vbGluZztcblxuICAvLyBEaXBsb21hY3kgZ2VudGx5IHRyYWNrcyB0YXJpZmYgZmFpcm5lc3MgYW5kIHNhbHQgc3VwcGx5XG4gIGlmIChzdGF0ZS50YXJpZmZSYXRlIDw9IDExICYmIHN0b3JtUGVuYWx0eSA9PT0gMSkge1xuICAgIHN0YXRlLmRpcGxvbWFjeSA9IGNsYW1wKHN0YXRlLmRpcGxvbWFjeSArIDEuNSwgMCwgMTAwKTtcbiAgfSBlbHNlIGlmIChzdGF0ZS50YXJpZmZSYXRlID49IDE4KSB7XG4gICAgc3RhdGUuZGlwbG9tYWN5ID0gY2xhbXAoc3RhdGUuZGlwbG9tYWN5IC0gMywgMCwgMTAwKTtcbiAgfVxuXG4gIGxldCBzdW1tYXJ5ID0gYENvbGxlY3RlZCAke3RvbGxSZXZlbnVlfSBNaXRocWFscyBpbiBvYXNpcyB0b2xscyAoJHt2b2x1bWV9IGNhcmF2YW5zKS5gO1xuXG4gIC8vIDYuIENoZWNrIEFubnVhbCBIYWpqIFBpbGdyaW1hZ2Ugb24gY3ljbGVzIDYsIDEyLCAxOFxuICBjb25zdCBpc0hhampDeWNsZSA9IHN0YXRlLmN5Y2xlID09PSBzdGF0ZS5oYWpqLm5leHRDeWNsZTtcbiAgaWYgKGlzSGFqakN5Y2xlKSB7XG4gICAgaGFqak9jY3VycmVkID0gdHJ1ZTtcbiAgICBjb25zdCBzaG9ydGZhbGwgPSBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBzdGF0ZS5oYWpqLnJlcXVpcmVkR29sZCAtIHN0YXRlLmhhamouZnVuZGVkR29sZCxcbiAgICApO1xuICAgIGNvbnN0IGZ1bmRlZFBjdCA9XG4gICAgICBzdGF0ZS5oYWpqLnJlcXVpcmVkR29sZCA+IDBcbiAgICAgICAgPyBzdGF0ZS5oYWpqLmZ1bmRlZEdvbGQgLyBzdGF0ZS5oYWpqLnJlcXVpcmVkR29sZFxuICAgICAgICA6IDE7XG5cbiAgICBpZiAoc2hvcnRmYWxsID4gMCkge1xuICAgICAgLy8gTHVtcC1zdW0gZ29sZCBkdW1wIGludG8gZm9yZWlnbiBtYXJrZXRzIVxuICAgICAgc3RhdGUuYnVsbGlvbiAtPSBzaG9ydGZhbGw7XG4gICAgICAvLyBEdW1waW5nIGxhcmdlIGdvbGQgYXQgb25jZSBjYXVzZXMgc2V2ZXJlIGluZmxhdGlvbiAoaGlzdG9yaWNhbCBNYW5zYSBNdXNhIGVmZmVjdCEpXG4gICAgICBjb25zdCBsdW1wU3VtU3Bpa2UgPSAoc2hvcnRmYWxsIC8gMTAwKSAqIDMuMTtcbiAgICAgIGluZmxhdGlvbkRlbHRhICs9IGx1bXBTdW1TcGlrZTtcbiAgICAgIHN0YXRlLmdvbGRTYWx0UmF0aW8gPSByb3VuZDIoXG4gICAgICAgIGNsYW1wKHN0YXRlLmdvbGRTYWx0UmF0aW8gKyBzaG9ydGZhbGwgLyAxMjAwLCAwLjU1LCAxLjk1KSxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgaWYgKGZ1bmRlZFBjdCA+PSAwLjg1KSB7XG4gICAgICBzdGF0ZS5oYWpqLmxhc3RSZXN1bHQgPSAnZ3JhZHVhbF9zdWNjZXNzJztcbiAgICAgIHN0YXRlLmRpcGxvbWFjeSA9IGNsYW1wKHN0YXRlLmRpcGxvbWFjeSArIDE0LCAwLCAxMDApO1xuICAgICAgc3VtbWFyeSA9IGBBbm51YWwgSGFqaiBjZWxlYnJhdGVkISBZb3VyIEdyYWR1YWwgUmVsZWFzZSBmdW5kZWQgJHtNYXRoLnJvdW5kKFxuICAgICAgICBmdW5kZWRQY3QgKiAxMDAsXG4gICAgICApfSUgc21vb3RobHlcdTIwMTREaXBsb21hY3kgc29hcmVkIWA7XG4gICAgfSBlbHNlIGlmIChmdW5kZWRQY3QgPj0gMC40KSB7XG4gICAgICBzdGF0ZS5oYWpqLmxhc3RSZXN1bHQgPSAncGFydGlhbF9zcGlrZSc7XG4gICAgICBzdGF0ZS5kaXBsb21hY3kgPSBjbGFtcChzdGF0ZS5kaXBsb21hY3kgKyA1LCAwLCAxMDApO1xuICAgICAgc3VtbWFyeSA9IGBIYWpqIGNvbXBsZXRlZCwgYnV0IHJlbGVhc2luZyAke3Nob3J0ZmFsbH0gTWl0aHFhbHMgYXQgb25jZSBjYXVzZWQgYW4gaW5mbGF0aW9uIGp1bXAhYDtcbiAgICB9IGVsc2Uge1xuICAgICAgc3RhdGUuaGFqai5sYXN0UmVzdWx0ID0gJ2x1bXBfc3VtX3NwaWtlJztcbiAgICAgIHN0YXRlLmRpcGxvbWFjeSA9IGNsYW1wKHN0YXRlLmRpcGxvbWFjeSAtIDYsIDAsIDEwMCk7XG4gICAgICBzdW1tYXJ5ID0gYEx1bXAtc3VtIEhhamogZHVtcCBvZiAke3Nob3J0ZmFsbH0gTWl0aHFhbHMgZmxvb2RlZCBmb3JlaWduIG1hcmtldHMgYW5kIHNwaWtlZCBpbmZsYXRpb24hYDtcbiAgICB9XG5cbiAgICBzdGF0ZS5oYWpqLmNvbXBsZXRlZENvdW50ICs9IDE7XG4gICAgY29uc3QgbmV4dElkeCA9IE1hdGgubWluKFxuICAgICAgSEFKSl9SRVFVSVJFTUVOVFMubGVuZ3RoIC0gMSxcbiAgICAgIHN0YXRlLmhhamouY29tcGxldGVkQ291bnQsXG4gICAgKTtcbiAgICBzdGF0ZS5oYWpqLm5leHRDeWNsZSA9IHN0YXRlLmN5Y2xlICsgNjtcbiAgICBzdGF0ZS5oYWpqLnJlcXVpcmVkR29sZCA9IEhBSkpfUkVRVUlSRU1FTlRTW25leHRJZHhdO1xuICAgIHN0YXRlLmhhamouZnVuZGVkR29sZCA9IDA7XG5cbiAgICB0cmlnZ2VyUG9wdXBPbmNlKHN0YXRlLCB7XG4gICAgICBpZDogJ2hhampfZmlyc3QnLFxuICAgICAgYmFkZ2U6ICdBbm51YWwgSGFqaiBQaWxncmltYWdlJyxcbiAgICAgIHRpdGxlOlxuICAgICAgICBzdGF0ZS5oYWpqLmxhc3RSZXN1bHQgPT09ICdncmFkdWFsX3N1Y2Nlc3MnXG4gICAgICAgICAgPyAnQSBNYXN0ZXJwaWVjZSBvZiBIYWpqIERpcGxvbWFjeSEnXG4gICAgICAgICAgOiAnVGhlIEhhamogR29sZCBGbG9vZCEnLFxuICAgICAgYm9keTpcbiAgICAgICAgc3RhdGUuaGFqai5sYXN0UmVzdWx0ID09PSAnZ3JhZHVhbF9zdWNjZXNzJ1xuICAgICAgICAgID8gJ0JlY2F1c2UgeW91IHVzZWQgR3JhZHVhbCBSZWxlYXNlIGFoZWFkIG9mIHRoZSBwaWxncmltYWdlLCBDYWlybyBhbmQgU2FoYXJhbiBtYXJrZXRzIGFic29yYmVkIE1hbGlcdTIwMTlzIGdvbGQgc21vb3RobHkgd2l0aG91dCB3aWxkIHByaWNlIHNwaWtlcy4nXG4gICAgICAgICAgOiBgUmVsZWFzaW5nICR7c2hvcnRmYWxsfSBNaXRocWFscyBhbGwgYXQgb25jZSBmbG9vZGVkIGZvcmVpZ24gbWFya2V0cyB3aXRoIGdvbGQgZHVzdFx1MjAxNGNhdXNpbmcgcHJpY2VzIHRvIGp1bXAhIEVuYWJsZSBHcmFkdWFsIFJlbGVhc2UgZWFybHkgYmVmb3JlIHRoZSBuZXh0IEhhamogb24gQ3ljbGUgJHtzdGF0ZS5oYWpqLm5leHRDeWNsZX0uYCxcbiAgICAgIHRpcDogJ1J1bGUgb2YgdGh1bWI6IFN0YXJ0IEdyYWR1YWwgUmVsZWFzZSA0XHUyMDEzNSBjeWNsZXMgYmVmb3JlIGVhY2ggSGFqaiBzbyB5b3VyIGZ1bmQgcmVhY2hlcyAxMDAlIHNtb290aGx5LicsXG4gICAgICByZWFsV29ybGQ6XG4gICAgICAgICdIaXN0b3JpY2FsIEZhY3Q6IER1cmluZyBNYW5zYSBNdXNhXHUyMDE5cyBmYW1vdXMgMTMyNFx1MjAxMzEzMjUgcGlsZ3JpbWFnZSwgaGlzIGdlbmVyb3VzIGx1bXAtc3VtIGdvbGQgZ2lmdHMgaW4gQ2Fpcm8gbG93ZXJlZCB0aGUgdmFsdWUgb2YgZ29sZCBhY3Jvc3MgRWd5cHQgZm9yIG1vcmUgdGhhbiB0ZW4geWVhcnMhJyxcbiAgICAgIGFjdGlvbkxhYmVsOiAnQ29udGludWUgR292ZXJuaW5nJyxcbiAgICAgIGFjdGlvblR5cGU6ICdhY2tub3dsZWRnZScsXG4gICAgfSk7XG4gIH1cblxuICBzdGF0ZS5pbmZsYXRpb24gPSByb3VuZDEoY2xhbXAoc3RhdGUuaW5mbGF0aW9uICsgaW5mbGF0aW9uRGVsdGEsIDEuMCwgMzguMCkpO1xuICBjb25zdCBhY3R1YWxJbmZsYXRpb25EZWx0YSA9IHJvdW5kMShzdGF0ZS5pbmZsYXRpb24gLSBwcmV2SW5mbGF0aW9uKTtcblxuICAvLyBVcGRhdGUgbGl2ZXMgaW5kaWNhdG9yICh2aXN1YWwgaGVhbHRoIHJlZmxlY3RpbmcgaW5mbGF0aW9uIGRhbmdlcilcbiAgaWYgKHN0YXRlLmluZmxhdGlvbiA+PSAyNCkgc3RhdGUubGl2ZXMgPSAxO1xuICBlbHNlIGlmIChzdGF0ZS5pbmZsYXRpb24gPj0gMTUpIHN0YXRlLmxpdmVzID0gMjtcbiAgZWxzZSBzdGF0ZS5saXZlcyA9IDM7XG5cbiAgLy8gNy4gQ2hlY2sgV2luIC8gTG9zcyBjb25kaXRpb25zIGJlZm9yZSBhZHZhbmNpbmcgY3ljbGUgY291bnRlclxuICBsZXQgZ2FtZUVuZGVkID0gZmFsc2U7XG4gIGlmIChzdGF0ZS5pbmZsYXRpb24gPj0gMzApIHtcbiAgICBzdGF0ZS5vdXRjb21lID0gJ2h5cGVyaW5mbGF0aW9uJztcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLmF1dG9BZHZhbmNlID0gZmFsc2U7XG4gICAgc3RhdGUubGl2ZXMgPSAwO1xuICAgIHN0YXRlLm91dGNvbWVUaXRsZSA9ICdIeXBlcmluZmxhdGlvbiBDcmlzaXMhJztcbiAgICBzdGF0ZS5vdXRjb21lU3VtbWFyeSA9XG4gICAgICAnUHJpY2VzIGNsaW1iZWQgcGFzdCAzMCUgYmVjYXVzZSB0b28gbXVjaCBnb2xkIGZsb29kZWQgbWFya2V0cyBvciBzYWx0IHJvdXRlcyBzdGF5ZWQgYmxvY2tlZCB0b28gbG9uZy4gTmV4dCB0aW1lLCB1c2UgR3JhZHVhbCBSZWxlYXNlIGJlZm9yZSB0aGUgSGFqaiBhbmQgZGVwbG95IEVtZXJnZW5jeSBSZXNlcnZlcyBkdXJpbmcgc2FuZHN0b3JtcyEnO1xuICAgIGdhbWVFbmRlZCA9IHRydWU7XG4gIH0gZWxzZSBpZiAoc3RhdGUuYnVsbGlvbiA8PSAwKSB7XG4gICAgc3RhdGUuYnVsbGlvbiA9IDA7XG4gICAgc3RhdGUub3V0Y29tZSA9ICdiYW5rcnVwdGN5JztcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLmF1dG9BZHZhbmNlID0gZmFsc2U7XG4gICAgc3RhdGUubGl2ZXMgPSAwO1xuICAgIHN0YXRlLm91dGNvbWVUaXRsZSA9ICdSb3lhbCBUcmVhc3VyeSBEZXBsZXRlZCEnO1xuICAgIHN0YXRlLm91dGNvbWVTdW1tYXJ5ID1cbiAgICAgICdUaGUgTWFuc2FcdTIwMTlzIGJ1bGxpb24gdmF1bHQgcmFuIGRyeSEgS2VlcCB5b3VyIE9hc2lzIFRvbGwgVGFyaWZmIGFyb3VuZCA3JVx1MjAxMzExJSBzbyBjYXJhdmFucyBnZW5lcmF0ZSBzdGVhZHkgcmV2ZW51ZSwgYW5kIGF2b2lkIG92ZXJzcGVuZGluZyBiZWZvcmUgYnVpbGRpbmcgcmVzZXJ2ZXMuJztcbiAgICBnYW1lRW5kZWQgPSB0cnVlO1xuICB9IGVsc2UgaWYgKHN0YXRlLmN5Y2xlID49IHN0YXRlLm1heEN5Y2xlcykge1xuICAgIHN0YXRlLm91dGNvbWUgPSAndmljdG9yeSc7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS5hdXRvQWR2YW5jZSA9IGZhbHNlO1xuICAgIHN0YXRlLm91dGNvbWVUaXRsZSA9ICdHb2xkZW4gQWdlIG9mIE1hbGkgU2VjdXJlZCEnO1xuICAgIHN0YXRlLm91dGNvbWVTdW1tYXJ5ID0gYFlvdSBndWlkZWQgdGhlIE1hbGkgRW1waXJlIHRocm91Z2ggYWxsICR7c3RhdGUubWF4Q3ljbGVzfSB0cmFkZSBjeWNsZXMgd2l0aCAke3N0YXRlLmluZmxhdGlvbi50b0ZpeGVkKFxuICAgICAgMSxcbiAgICApfSUgaW5mbGF0aW9uLCAke3N0YXRlLmJ1bGxpb24udG9Mb2NhbGVTdHJpbmcoKX0gTWl0aHFhbHMgaW4gcm95YWwgYnVsbGlvbiwgYW5kICR7TWF0aC5yb3VuZChcbiAgICAgIHN0YXRlLmRpcGxvbWFjeSxcbiAgICApfS8xMDAgSGFqaiBEaXBsb21hY3khYDtcbiAgICBnYW1lRW5kZWQgPSB0cnVlO1xuICB9XG5cbiAgLy8gOC4gQWR2YW5jZSBjeWNsZSBjbG9jayAmIHRyaWdnZXIgdXBjb21pbmcgZXZlbnRzIGlmIHN0aWxsIHBsYXlpbmdcbiAgaWYgKCFnYW1lRW5kZWQpIHtcbiAgICBzdGF0ZS5jeWNsZSArPSAxO1xuICAgIHN0YXRlLnllYXIgPSBNYXRoLmZsb29yKChzdGF0ZS5jeWNsZSAtIDEpIC8gNikgKyAxO1xuICAgIHN0YXRlLnNlYXNvbkluZGV4ID0gKHN0YXRlLmN5Y2xlIC0gMSkgJSBTRUFTT05TLmxlbmd0aDtcbiAgICBzdGF0ZS5zZWFzb25OYW1lID0gU0VBU09OU1tzdGF0ZS5zZWFzb25JbmRleF07XG5cbiAgICAvLyBNYW5hZ2UgZXhpc3Rpbmcgc2FuZHN0b3JtIGR1cmF0aW9uXG4gICAgaWYgKHN0YXRlLnNhbmRzdG9ybS5hY3RpdmUpIHtcbiAgICAgIHN0YXRlLnNhbmRzdG9ybS5jeWNsZXNSZW1haW5pbmcgLT0gMTtcbiAgICAgIGlmIChzdGF0ZS5zYW5kc3Rvcm0uY3ljbGVzUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgc3RhdGUuc2FuZHN0b3JtID0ge1xuICAgICAgICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgICAgICAgcm91dGVJZDogbnVsbCxcbiAgICAgICAgICByb3V0ZUxhYmVsOiAnJyxcbiAgICAgICAgICBjeWNsZXNSZW1haW5pbmc6IDAsXG4gICAgICAgICAgbWl0aWdhdGVkOiBmYWxzZSxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIGRldGVybWluaXN0aWMgZWR1Y2F0aW9uYWwgc2FuZHN0b3JtcyBvbiBjeWNsZXMgMywgOCwgMTQgKGFuZCBvY2Nhc2lvbmFsbHkgMTEgaWYgY2FsbSlcbiAgICBjb25zdCBzaG91bGRTdG9ybSA9XG4gICAgICAhc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSAmJlxuICAgICAgKHN0YXRlLmN5Y2xlID09PSAzIHx8IHN0YXRlLmN5Y2xlID09PSA4IHx8IHN0YXRlLmN5Y2xlID09PSAxNCk7XG4gICAgaWYgKHNob3VsZFN0b3JtKSB7XG4gICAgICBjb25zdCByb3V0ZUlkID0gcGlja1NhbmRzdG9ybVJvdXRlKHN0YXRlLmN5Y2xlKTtcbiAgICAgIGNvbnN0IHJvdXRlQ2ZnID0gUk9VVEVTLmZpbmQoKHIpID0+IHIuaWQgPT09IHJvdXRlSWQpITtcbiAgICAgIHN0YXRlLnNhbmRzdG9ybSA9IHtcbiAgICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgICByb3V0ZUlkLFxuICAgICAgICByb3V0ZUxhYmVsOiByb3V0ZUNmZy5sYWJlbCxcbiAgICAgICAgY3ljbGVzUmVtYWluaW5nOiAyLFxuICAgICAgICBtaXRpZ2F0ZWQ6IGZhbHNlLFxuICAgICAgfTtcbiAgICAgIHNhbmRzdG9ybVRyaWdnZXJlZCA9IHRydWU7XG4gICAgICBzdW1tYXJ5ID0gYFN1ZGRlbiBTYW5kc3Rvcm0gb24gJHtyb3V0ZUNmZy5sYWJlbH0hIENhcmF2YW5zIGRlbGF5ZWRcdTIwMTRjb25zaWRlciBFbWVyZ2VuY3kgUmVzZXJ2ZXMuYDtcblxuICAgICAgdHJpZ2dlclBvcHVwT25jZShzdGF0ZSwge1xuICAgICAgICBpZDogJ3NhbmRzdG9ybV9pbnRybycsXG4gICAgICAgIGJhZGdlOiAnTmV3IEV2ZW50IFx1MDBCNyBTdXBwbHkgU2hvY2snLFxuICAgICAgICB0aXRsZTogJ1N1ZGRlbiBTYWhhcmFuIFNhbmRzdG9ybSEnLFxuICAgICAgICBib2R5OiBgQSBmaWVyY2UgZHVzdCBzdG9ybSBoYXMgc3RydWNrIHRoZSAke3JvdXRlQ2ZnLmxhYmVsfSwgZGVsYXlpbmcgY2FyYXZhbnMgYW5kIGN1dHRpbmcgcm9jayBzYWx0IGRlbGl2ZXJpZXMgaW4gaGFsZi4gSWYgbGVmdCB1bmFkZHJlc3NlZCwgc2FsdCBzaG9ydGFnZXMgd2lsbCBwdXNoIGluZmxhdGlvbiB1cHdhcmQhYCxcbiAgICAgICAgdGlwOiBgQ2xpY2sgXCJEZXBsb3kgRW1lcmdlbmN5IFJlc2VydmVzXCIgKCR7RU1FUkdFTkNZX1JFU0VSVkVfQ09TVH0gTWl0aHFhbHMpIHRvIHNlbmQgZGVzZXJ0IGd1aWRlcyAmIHJlbGllZiBjYW1lbHMgYW5kIHJlc3RvcmUgdHJhZGUgaW1tZWRpYXRlbHkuYCxcbiAgICAgICAgcmVhbFdvcmxkOlxuICAgICAgICAgICdJbiByZWFsIGVjb25vbWljcywgd2VhdGhlciBkaXNhc3RlcnMgdGhhdCBzdWRkZW5seSByZWR1Y2Ugc3VwcGx5IGFyZSBjYWxsZWQgXCJTdXBwbHkgU2hvY2tzLlwiIEVtZXJnZW5jeSByZXNlcnZlcyBoZWxwIGNvbW11bml0aWVzIGtlZXAgZXNzZW50aWFsIGdvb2RzIGZsb3dpbmcuJyxcbiAgICAgICAgYWN0aW9uTGFiZWw6ICdEZXBsb3kgUmVsaWVmIE5vdyAoLTEyME0pJyxcbiAgICAgICAgYWN0aW9uVHlwZTogJ2RlcGxveV9lbWVyZ2VuY3knLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBHcmFkdWFsIFJlbGVhc2UgZXhwbGFuYXRpb24gd2l6YXJkIG9uIEN5Y2xlIDIgKHdlbGwgYmVmb3JlIEN5Y2xlIDYgSGFqaiEpXG4gICAgaWYgKHN0YXRlLmN5Y2xlID09PSAyICYmICFzdGF0ZS5hY3RpdmVQb3B1cCkge1xuICAgICAgdHJpZ2dlclBvcHVwT25jZShzdGF0ZSwge1xuICAgICAgICBpZDogJ2dyYWR1YWxfcmVsZWFzZV9pbnRybycsXG4gICAgICAgIGJhZGdlOiAnTmV3IFBvbGljeSBcdTAwQjcgSGFqaiBQbGFubmluZycsXG4gICAgICAgIHRpdGxlOiAnTWVldCB0aGUgR3JhZHVhbCBSZWxlYXNlIFN0cmF0ZWd5JyxcbiAgICAgICAgYm9keTogYFRoZSBBbm51YWwgSGFqaiBQaWxncmltYWdlIGFycml2ZXMgb24gQ3ljbGUgNiBhbmQgbmVlZHMgJHtzdGF0ZS5oYWpqLnJlcXVpcmVkR29sZH0gTWl0aHFhbHMgb2YgZ29sZC4gRHVtcGluZyBhbGwgdGhhdCBnb2xkIGF0IG9uY2UgZmxvb2RzIGZvcmVpZ24gbWFya2V0cyBhbmQgc3Bpa2VzIGluZmxhdGlvbiFgLFxuICAgICAgICB0aXA6ICdUdXJuIE9OIFwiR3JhZHVhbCBSZWxlYXNlXCIgbm93IHRvIHNsb3dseSBpbmplY3QgOTAgTWl0aHFhbHMgcGVyIGN5Y2xlLiBNYXJrZXRzIGFic29yYiBpdCBjYWxtbHksIGFuZCB5b3VyIEhhamogRnVuZCBmaWxscyB1cCBzYWZlbHkuJyxcbiAgICAgICAgcmVhbFdvcmxkOlxuICAgICAgICAgICdNb2Rlcm4gY2VudHJhbCBiYW5rcyBhbmQgdHJlYXN1cmllcyBzcHJlYWQgbGFyZ2Ugc3BlbmRpbmcgb3ZlciB0aW1lIGZvciB0aGUgZXhhY3Qgc2FtZSByZWFzb246IHN0ZWFkeSByZWxlYXNlIGtlZXBzIHByaWNlcyBwcmVkaWN0YWJsZS4nLFxuICAgICAgICBhY3Rpb25MYWJlbDogJ0VuYWJsZSBHcmFkdWFsIFJlbGVhc2UnLFxuICAgICAgICBhY3Rpb25UeXBlOiAnZW5hYmxlX2dyYWR1YWwnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRmlyc3QtdGltZSBpbmZsYXRpb24gd2FybmluZyBpZiBwbGF5ZXIgY3Jvc3NlcyAxMiVcbiAgICBpZiAoc3RhdGUuaW5mbGF0aW9uID49IDEyICYmICFzdGF0ZS5hY3RpdmVQb3B1cCkge1xuICAgICAgaW5mbGF0aW9uV2FybmluZyA9IHRydWU7XG4gICAgICB0cmlnZ2VyUG9wdXBPbmNlKHN0YXRlLCB7XG4gICAgICAgIGlkOiAnaW5mbGF0aW9uX3dhcm5pbmcnLFxuICAgICAgICBiYWRnZTogJ1RyZWFzdXJ5IEFsZXJ0IFx1MDBCNyBJbmZsYXRpb24gUmlzaW5nJyxcbiAgICAgICAgdGl0bGU6ICdXYXRjaCB0aGUgSW5mbGF0aW9uIE1ldGVyIScsXG4gICAgICAgIGJvZHk6IGBJbmZsYXRpb24gaGFzIHJlYWNoZWQgJHtzdGF0ZS5pbmZsYXRpb24udG9GaXhlZChcbiAgICAgICAgICAxLFxuICAgICAgICApfSUuIFdoZW4gaW5mbGF0aW9uIGNsaW1icyBwYXN0IDIwJSwgbWFya2V0cyBncm93IHVuc3RhYmxlXHUyMDE0YW5kIGhpdHRpbmcgMzAlIHRyaWdnZXJzIEh5cGVyaW5mbGF0aW9uIWAsXG4gICAgICAgIHRpcDogJ1RvIGNvb2wgaW5mbGF0aW9uOiBrZWVwIE9hc2lzIFRhcmlmZnMgbmVhciA3JVx1MjAxMzEwJSwgc3dpdGNoIEV4Y2hhbmdlIFBvbGljeSB0byBcIlN1YnNpZGl6ZSBTYWx0XCIgb3IgXCJDb25zZXJ2ZSBHb2xkXCIsIGFuZCBkZXBsb3kgcmVsaWVmIGR1cmluZyBzYW5kc3Rvcm1zLicsXG4gICAgICAgIHJlYWxXb3JsZDpcbiAgICAgICAgICAnSW5mbGF0aW9uIGhhcHBlbnMgd2hlbiBtb25leSBncm93cyBmYXN0ZXIgdGhhbiBnb29kcy4gSW5jcmVhc2luZyB0aGUgc3VwcGx5IG9mIGdvb2RzIChsaWtlIHNhbHQpIG9yIHNsb3dpbmcgZ29sZCByZWxlYXNlIGhlbHBzIGJyaW5nIHByaWNlcyBiYWNrIGRvd24uJyxcbiAgICAgICAgYWN0aW9uTGFiZWw6ICdHb3QgSXQsIFdhcmRlbicsXG4gICAgICAgIGFjdGlvblR5cGU6ICdhY2tub3dsZWRnZScsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gIGlmIChzdGF0ZS5zY29yZSA+IHN0YXRlLmJlc3RTY29yZSkge1xuICAgIHN0YXRlLmJlc3RTY29yZSA9IHN0YXRlLnNjb3JlO1xuICB9XG5cbiAgc3RhdGUubGFzdFJlcG9ydCA9IHtcbiAgICBjeWNsZTogc3RhdGUuY3ljbGUsXG4gICAgc2Vhc29uTmFtZTogc3RhdGUuc2Vhc29uTmFtZSxcbiAgICB0b2xsUmV2ZW51ZSxcbiAgICBleGNoYW5nZU5ldEdvbGQsXG4gICAgZ3JhZHVhbFJlbGVhc2VkLFxuICAgIGVtZXJnZW5jeVNwZW50OiAwLFxuICAgIGluZmxhdGlvbkRlbHRhOiBhY3R1YWxJbmZsYXRpb25EZWx0YSxcbiAgICBzdW1tYXJ5LFxuICB9O1xuXG4gIHN0YXRlLmhpc3RvcnkucHVzaCh7XG4gICAgY3ljbGU6IHN0YXRlLmN5Y2xlLFxuICAgIGluZmxhdGlvbjogc3RhdGUuaW5mbGF0aW9uLFxuICAgIHJhdGlvOiBzdGF0ZS5nb2xkU2FsdFJhdGlvLFxuICAgIGJ1bGxpb246IHN0YXRlLmJ1bGxpb24sXG4gICAgY2FyYXZhblZvbHVtZTogdm9sdW1lLFxuICB9KTtcbiAgaWYgKHN0YXRlLmhpc3RvcnkubGVuZ3RoID4gMTgpIHtcbiAgICBzdGF0ZS5oaXN0b3J5LnNoaWZ0KCk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHNhbmRzdG9ybVRyaWdnZXJlZCxcbiAgICBoYWpqT2NjdXJyZWQsXG4gICAgaW5mbGF0aW9uV2FybmluZyxcbiAgICBnYW1lRW5kZWQsXG4gIH07XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBIaXN0b3J5UG9pbnQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gc2V0dXBDYW52YXMoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCk6IHtcbiAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICBkcHI6IG51bWJlcjtcbn0gfCBudWxsIHtcbiAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gIGlmICghY3R4KSByZXR1cm4gbnVsbDtcbiAgY29uc3QgcmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgY29uc3QgdyA9IE1hdGgubWF4KDE0MCwgTWF0aC5yb3VuZChyZWN0LndpZHRoKSk7XG4gIGNvbnN0IGggPSBNYXRoLm1heCg3MCwgTWF0aC5yb3VuZChyZWN0LmhlaWdodCkpO1xuICBjb25zdCBkcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgaWYgKFxuICAgIGNhbnZhcy53aWR0aCAhPT0gTWF0aC5yb3VuZCh3ICogZHByKSB8fFxuICAgIGNhbnZhcy5oZWlnaHQgIT09IE1hdGgucm91bmQoaCAqIGRwcilcbiAgKSB7XG4gICAgY2FudmFzLndpZHRoID0gTWF0aC5yb3VuZCh3ICogZHByKTtcbiAgICBjYW52YXMuaGVpZ2h0ID0gTWF0aC5yb3VuZChoICogZHByKTtcbiAgfVxuICBjdHguc2F2ZSgpO1xuICBjdHguc2NhbGUoZHByLCBkcHIpO1xuICBjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xuICByZXR1cm4geyBjdHgsIHcsIGgsIGRwciB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVySW5mbGF0aW9uQ2hhcnQoXG4gIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsXG4gIGhpc3Rvcnk6IEhpc3RvcnlQb2ludFtdLFxuKTogdm9pZCB7XG4gIGNvbnN0IHNldHVwID0gc2V0dXBDYW52YXMoY2FudmFzKTtcbiAgaWYgKCFzZXR1cCkgcmV0dXJuO1xuICBjb25zdCB7IGN0eCwgdywgaCB9ID0gc2V0dXA7XG5cbiAgY29uc3QgcGFkTCA9IDMyO1xuICBjb25zdCBwYWRSID0gMTA7XG4gIGNvbnN0IHBhZFQgPSA4O1xuICBjb25zdCBwYWRCID0gMTg7XG4gIGNvbnN0IHBsb3RXID0gTWF0aC5tYXgoNDAsIHcgLSBwYWRMIC0gcGFkUik7XG4gIGNvbnN0IHBsb3RIID0gTWF0aC5tYXgoMzAsIGggLSBwYWRUIC0gcGFkQik7XG4gIGNvbnN0IG1heFkgPSAzMDtcblxuICBjb25zdCB5Rm9yID0gKHZhbDogbnVtYmVyKSA9PlxuICAgIHBhZFQgKyBwbG90SCAtIChNYXRoLm1heCgwLCBNYXRoLm1pbihtYXhZLCB2YWwpKSAvIG1heFkpICogcGxvdEg7XG5cbiAgLy8gU2FmZSAvIFdhcm5pbmcgLyBEYW5nZXIgYmFja2dyb3VuZCB6b25lc1xuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoNDYsIDEyNSwgMTA3LCAwLjEyKSc7XG4gIGN0eC5maWxsUmVjdChwYWRMLCB5Rm9yKDEwKSwgcGxvdFcsIHlGb3IoMCkgLSB5Rm9yKDEwKSk7XG5cbiAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDIwMCwgMTU1LCA2MCwgMC4xNCknO1xuICBjdHguZmlsbFJlY3QocGFkTCwgeUZvcigyMCksIHBsb3RXLCB5Rm9yKDEwKSAtIHlGb3IoMjApKTtcblxuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTg0LCA5MywgNTksIDAuMTYpJztcbiAgY3R4LmZpbGxSZWN0KHBhZEwsIHlGb3IoMzApLCBwbG90VywgeUZvcigyMCkgLSB5Rm9yKDMwKSk7XG5cbiAgLy8gSG9yaXpvbnRhbCB0aHJlc2hvbGQgbGluZXMgJiBheGlzIHRpY2tzXG4gIGN0eC5mb250ID0gJzcwMCA5cHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlJztcbiAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcblxuICBbMCwgMTAsIDIwLCAzMF0uZm9yRWFjaCgodGljaykgPT4ge1xuICAgIGNvbnN0IHkgPSB5Rm9yKHRpY2spO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9XG4gICAgICB0aWNrID09PSAyMFxuICAgICAgICA/ICdyZ2JhKDE4NCwgOTMsIDU5LCAwLjQ1KSdcbiAgICAgICAgOiAncmdiYSg0NiwgMzAsIDE4LCAwLjE1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8ocGFkTCwgeSk7XG4gICAgY3R4LmxpbmVUbyhwYWRMICsgcGxvdFcsIHkpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSB0aWNrID49IDIwID8gJyM5RTNEMjInIDogJyM1QzQzMkQnO1xuICAgIGN0eC5maWxsVGV4dChgJHt0aWNrfSVgLCBwYWRMIC0gNCwgeSk7XG4gIH0pO1xuXG4gIC8vIFBsb3QgbGluZVxuICBpZiAoaGlzdG9yeS5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgcHRzID0gaGlzdG9yeS5tYXAoKHB0LCBpKSA9PiB7XG4gICAgICBjb25zdCBkZW5vbSA9IE1hdGgubWF4KDEsIGhpc3RvcnkubGVuZ3RoIC0gMSk7XG4gICAgICBjb25zdCB4ID1cbiAgICAgICAgaGlzdG9yeS5sZW5ndGggPT09IDFcbiAgICAgICAgICA/IHBhZEwgKyBwbG90VyAqIDAuNVxuICAgICAgICAgIDogcGFkTCArIChpIC8gZGVub20pICogcGxvdFc7XG4gICAgICByZXR1cm4geyB4LCB5OiB5Rm9yKHB0LmluZmxhdGlvbiksIHZhbDogcHQuaW5mbGF0aW9uLCBjeWNsZTogcHQuY3ljbGUgfTtcbiAgICB9KTtcblxuICAgIC8vIEFyZWEgZmlsbCB1bmRlciBjdXJ2ZVxuICAgIGlmIChwdHMubGVuZ3RoID4gMSkge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhwdHNbMF0ueCwgeUZvcigwKSk7XG4gICAgICBwdHMuZm9yRWFjaCgocCkgPT4gY3R4LmxpbmVUbyhwLngsIHAueSkpO1xuICAgICAgY3R4LmxpbmVUbyhwdHNbcHRzLmxlbmd0aCAtIDFdLngsIHlGb3IoMCkpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDE4NCwgOTMsIDU5LCAwLjE4KSc7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH1cblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBwdHMuZm9yRWFjaCgocCwgaWR4KSA9PiB7XG4gICAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHAueCwgcC55KTtcbiAgICAgIGVsc2UgY3R4LmxpbmVUbyhwLngsIHAueSk7XG4gICAgfSk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyNCODVEM0InO1xuICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gUG9pbnRzXG4gICAgcHRzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgaXNMYXN0ID0gaWR4ID09PSBwdHMubGVuZ3RoIC0gMTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPVxuICAgICAgICBwLnZhbCA+PSAyMCA/ICcjOUUzRDIyJyA6IHAudmFsID49IDEwID8gJyNDODlCM0MnIDogJyMyRTdENkInO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhwLngsIHAueSwgaXNMYXN0ID8gNCA6IDIuNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9KTtcblxuICAgIC8vIFgtYXhpcyBzdGFydCAmIGVuZCBjeWNsZSBsYWJlbHNcbiAgICBjdHguZmlsbFN0eWxlID0gJyM1QzQzMkQnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICd0b3AnO1xuICAgIGN0eC5maWxsVGV4dChgQyR7aGlzdG9yeVswXS5jeWNsZX1gLCBwYWRMLCBwYWRUICsgcGxvdEggKyA0KTtcbiAgICBjdHgudGV4dEFsaWduID0gJ3JpZ2h0JztcbiAgICBjdHguZmlsbFRleHQoXG4gICAgICBgQyR7aGlzdG9yeVtoaXN0b3J5Lmxlbmd0aCAtIDFdLmN5Y2xlfWAsXG4gICAgICBwYWRMICsgcGxvdFcsXG4gICAgICBwYWRUICsgcGxvdEggKyA0LFxuICAgICk7XG4gIH1cblxuICBjdHgucmVzdG9yZSgpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyUmF0aW9DaGFydChcbiAgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCxcbiAgaGlzdG9yeTogSGlzdG9yeVBvaW50W10sXG4pOiB2b2lkIHtcbiAgY29uc3Qgc2V0dXAgPSBzZXR1cENhbnZhcyhjYW52YXMpO1xuICBpZiAoIXNldHVwKSByZXR1cm47XG4gIGNvbnN0IHsgY3R4LCB3LCBoIH0gPSBzZXR1cDtcblxuICBjb25zdCBwYWRMID0gMzQ7XG4gIGNvbnN0IHBhZFIgPSAxMDtcbiAgY29uc3QgcGFkVCA9IDg7XG4gIGNvbnN0IHBhZEIgPSAxODtcbiAgY29uc3QgcGxvdFcgPSBNYXRoLm1heCg0MCwgdyAtIHBhZEwgLSBwYWRSKTtcbiAgY29uc3QgcGxvdEggPSBNYXRoLm1heCgzMCwgaCAtIHBhZFQgLSBwYWRCKTtcbiAgY29uc3QgbWluWSA9IDAuNTtcbiAgY29uc3QgbWF4WSA9IDEuNztcblxuICBjb25zdCB5Rm9yID0gKHZhbDogbnVtYmVyKSA9PlxuICAgIHBhZFQgK1xuICAgIHBsb3RIIC1cbiAgICAoKE1hdGgubWF4KG1pblksIE1hdGgubWluKG1heFksIHZhbCkpIC0gbWluWSkgLyAobWF4WSAtIG1pblkpKSAqIHBsb3RIO1xuXG4gIC8vIElkZWFsIGJhbGFuY2UgYmFuZCAoMC44NSAtIDEuMTUpXG4gIGN0eC5maWxsU3R5bGUgPSAncmdiYSg0NiwgMTI1LCAxMDcsIDAuMTMpJztcbiAgY3R4LmZpbGxSZWN0KHBhZEwsIHlGb3IoMS4xNSksIHBsb3RXLCB5Rm9yKDAuODUpIC0geUZvcigxLjE1KSk7XG5cbiAgLy8gSWRlYWwgMS4wMCBkYXNoZWQgYmFzZWxpbmVcbiAgY3R4LnNhdmUoKTtcbiAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNDYsIDEyNSwgMTA3LCAwLjY1KSc7XG4gIGN0eC5zZXRMaW5lRGFzaChbNCwgNF0pO1xuICBjdHgubGluZVdpZHRoID0gMS4yO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5tb3ZlVG8ocGFkTCwgeUZvcigxLjApKTtcbiAgY3R4LmxpbmVUbyhwYWRMICsgcGxvdFcsIHlGb3IoMS4wKSk7XG4gIGN0eC5zdHJva2UoKTtcbiAgY3R4LnJlc3RvcmUoKTtcblxuICAvLyBZIHRpY2tzXG4gIGN0eC5mb250ID0gJzcwMCA5cHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlJztcbiAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgWzAuNiwgMS4wLCAxLjRdLmZvckVhY2goKHRpY2spID0+IHtcbiAgICBjb25zdCB5ID0geUZvcih0aWNrKTtcbiAgICBjdHguZmlsbFN0eWxlID0gdGljayA9PT0gMS4wID8gJyMyRTdENkInIDogJyM1QzQzMkQnO1xuICAgIGN0eC5maWxsVGV4dCh0aWNrLnRvRml4ZWQoMSksIHBhZEwgLSA0LCB5KTtcbiAgfSk7XG5cbiAgaWYgKGhpc3RvcnkubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IHB0cyA9IGhpc3RvcnkubWFwKChwdCwgaSkgPT4ge1xuICAgICAgY29uc3QgZGVub20gPSBNYXRoLm1heCgxLCBoaXN0b3J5Lmxlbmd0aCAtIDEpO1xuICAgICAgY29uc3QgeCA9XG4gICAgICAgIGhpc3RvcnkubGVuZ3RoID09PSAxXG4gICAgICAgICAgPyBwYWRMICsgcGxvdFcgKiAwLjVcbiAgICAgICAgICA6IHBhZEwgKyAoaSAvIGRlbm9tKSAqIHBsb3RXO1xuICAgICAgcmV0dXJuIHsgeCwgeTogeUZvcihwdC5yYXRpbyksIHZhbDogcHQucmF0aW8gfTtcbiAgICB9KTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBwdHMuZm9yRWFjaCgocCwgaWR4KSA9PiB7XG4gICAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHAueCwgcC55KTtcbiAgICAgIGVsc2UgY3R4LmxpbmVUbyhwLngsIHAueSk7XG4gICAgfSk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyNCODg0MjInO1xuICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgcHRzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgaXNMYXN0ID0gaWR4ID09PSBwdHMubGVuZ3RoIC0gMTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzhDNjIxNCc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHAueCwgcC55LCBpc0xhc3QgPyA0IDogMi41LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH0pO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjNUM0MzJEJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAndG9wJztcbiAgICBjdHguZmlsbFRleHQoYEMke2hpc3RvcnlbMF0uY3ljbGV9YCwgcGFkTCwgcGFkVCArIHBsb3RIICsgNCk7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgY3R4LmZpbGxUZXh0KFxuICAgICAgYEMke2hpc3RvcnlbaGlzdG9yeS5sZW5ndGggLSAxXS5jeWNsZX1gLFxuICAgICAgcGFkTCArIHBsb3RXLFxuICAgICAgcGFkVCArIHBsb3RIICsgNCxcbiAgICApO1xuICB9XG5cbiAgY3R4LnJlc3RvcmUoKTtcbn1cbiIsICJpbXBvcnQgeyByZW5kZXJJbmZsYXRpb25DaGFydCwgcmVuZGVyUmF0aW9DaGFydCB9IGZyb20gJy4vY2hhcnRzQ2FudmFzJztcbmltcG9ydCB7XG4gIEdMT1NTQVJZX0JZX0lELFxuICBHTE9TU0FSWV9URVJNUyxcbiAgSFVCUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4vY29udGVudCc7XG5pbXBvcnQge1xuICBFTUVSR0VOQ1lfUkVTRVJWRV9DT1NULFxuICBlc3RpbWF0ZUNhcmF2YW5Wb2x1bWUsXG4gIGVzdGltYXRlVG9sbFJldmVudWUsXG4gIGdldEluZmxhdGlvblpvbmUsXG59IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEV4Y2hhbmdlUG9saWN5LCBHYW1lU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvbkFkdmFuY2VDeWNsZTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVBdXRvOiAoKSA9PiB2b2lkO1xuICBvblRhcmlmZkNoYW5nZTogKHJhdGU6IG51bWJlcikgPT4gdm9pZDtcbiAgb25FeGNoYW5nZUNoYW5nZTogKHBvbGljeTogRXhjaGFuZ2VQb2xpY3kpID0+IHZvaWQ7XG4gIG9uR3JhZHVhbFRvZ2dsZTogKCkgPT4gdm9pZDtcbiAgb25HcmFkdWFsUmF0ZUNoYW5nZTogKHJhdGU6IG51bWJlcikgPT4gdm9pZDtcbiAgb25EZXBsb3lFbWVyZ2VuY3k6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVHbG9zc2FyeTogKG9wZW46IGJvb2xlYW4pID0+IHZvaWQ7XG4gIG9uUmVwbGF5VHV0b3JpYWw6ICgpID0+IHZvaWQ7XG4gIG9uVHV0b3JpYWxTdGVwOiAoZGVsdGE6IG51bWJlcikgPT4gdm9pZDtcbiAgb25UdXRvcmlhbFNraXA6ICgpID0+IHZvaWQ7XG4gIG9uQ29uY2VwdEFjdGlvbjogKHJ1bkFjdGlvbjogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25DbG9zZUh1YkNhbGxvdXQ6ICgpID0+IHZvaWQ7XG4gIG9uUGxheUFnYWluOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgTGVkZ2VyVUkge1xuICBwcml2YXRlIGNhbGxiYWNrczogVUlDYWxsYmFja3M7XG4gIHByaXZhdGUgaGlnaGxpZ2h0ZWRFbDogRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRvb2x0aXBFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaW5mbGF0aW9uQ2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSByYXRpb0NhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHRoaXMudG9vbHRpcEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rlcm0tdG9vbHRpcCcpITtcbiAgICB0aGlzLmluZmxhdGlvbkNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFxuICAgICAgJ2NoYXJ0LWluZmxhdGlvbicsXG4gICAgKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICB0aGlzLnJhdGlvQ2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXG4gICAgICAnY2hhcnQtcmF0aW8nLFxuICAgICkgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XG5cbiAgICB0aGlzLnBvcHVsYXRlR2xvc3NhcnkoKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9wdWxhdGVHbG9zc2FyeSgpOiB2b2lkIHtcbiAgICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKTtcbiAgICBpZiAoIWxpc3QpIHJldHVybjtcbiAgICBsaXN0LmlubmVySFRNTCA9IEdMT1NTQVJZX1RFUk1TLm1hcChcbiAgICAgICh0KSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICA8aDQ+JHt0LnRlcm19PC9oND5cbiAgICAgICAgPHA+PHN0cm9uZz5JbiBzaG9ydDo8L3N0cm9uZz4gJHt0LnNob3J0RGVmfTwvcD5cbiAgICAgICAgPHA+JHt0LmV4cGxhbmF0aW9ufTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJ3XCI+XHVEODNDXHVERjBEIFJlYWwtV29ybGQgQ29ubmVjdGlvbjogJHt0LnJlYWxXb3JsZH08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGAsXG4gICAgKS5qb2luKCcnKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoKSk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdidG4tYWR2YW5jZScpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25BZHZhbmNlQ3ljbGUoKSk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdidG4tYXV0bycpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVBdXRvKCkpO1xuXG4gICAgY29uc3QgdGFyaWZmU2xpZGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXG4gICAgICAndGFyaWZmLXNsaWRlcicsXG4gICAgKSBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICB0YXJpZmZTbGlkZXI/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25UYXJpZmZDaGFuZ2UoTnVtYmVyKHRhcmlmZlNsaWRlci52YWx1ZSkpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWV4Y2hhbmdlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBwb2xpY3kgPSBidG4uZGF0YXNldC5leGNoYW5nZSBhcyBFeGNoYW5nZVBvbGljeTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25FeGNoYW5nZUNoYW5nZShwb2xpY3kpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdidG4tZ3JhZHVhbC10b2dnbGUnKVxuICAgICAgPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uR3JhZHVhbFRvZ2dsZSgpKTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1yYXRlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkdyYWR1YWxSYXRlQ2hhbmdlKE51bWJlcihidG4uZGF0YXNldC5yYXRlKSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbWVyZ2VuY3knKVxuICAgICAgPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGVwbG95RW1lcmdlbmN5KCkpO1xuXG4gICAgZG9jdW1lbnRcbiAgICAgIC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKVxuICAgICAgPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZSgpKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVHbG9zc2FyeSh0cnVlKSk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1jbG9zZS1idG4nKVxuICAgICAgPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlR2xvc3NhcnkoZmFsc2UpKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWRvbmUtYnRuJylcbiAgICAgID8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZUdsb3NzYXJ5KGZhbHNlKSk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25SZXBsYXlUdXRvcmlhbCgpKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1wcmV2LWJ0bicpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25UdXRvcmlhbFN0ZXAoLTEpKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1uZXh0LWJ0bicpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25UdXRvcmlhbFN0ZXAoMSkpO1xuXG4gICAgZG9jdW1lbnRcbiAgICAgIC5nZXRFbGVtZW50QnlJZCgndHV0LXNraXAtYnRuJylcbiAgICAgID8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblR1dG9yaWFsU2tpcCgpKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtYWN0aW9uLWJ0bicpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Db25jZXB0QWN0aW9uKHRydWUpKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtZGlzbWlzcy1idG4nKVxuICAgICAgPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uQ29uY2VwdEFjdGlvbihmYWxzZSkpO1xuXG4gICAgZG9jdW1lbnRcbiAgICAgIC5nZXRFbGVtZW50QnlJZCgnaHViLWNsb3NlLWJ0bicpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25DbG9zZUh1YkNhbGxvdXQoKSk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpXG4gICAgICA/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25QbGF5QWdhaW4oKSk7XG5cbiAgICAvLyBJbmxpbmUgdm9jYWJ1bGFyeSB0b29sdGlwcyAoaG92ZXIgKyB0YXAgc3VwcG9ydClcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLnRlcm0tbGluaycpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBjb25zdCBzaG93ID0gKGV2OiBFdmVudCkgPT4ge1xuICAgICAgICBldi5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgY29uc3QgaWQgPSBlbC5kYXRhc2V0LnRlcm07XG4gICAgICAgIGlmICghaWQgfHwgIUdMT1NTQVJZX0JZX0lEW2lkXSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnNob3dUZXJtVG9vbHRpcChlbCwgaWQpO1xuICAgICAgfTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZW50ZXInLCBzaG93KTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgc2hvdyk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWxlYXZlJywgKCkgPT4gdGhpcy5oaWRlVGVybVRvb2x0aXAoKSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChldikgPT4ge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChcbiAgICAgICAgdGFyZ2V0ICYmXG4gICAgICAgICF0YXJnZXQuY2xvc2VzdCgnLnRlcm0tbGluaycpICYmXG4gICAgICAgICF0YXJnZXQuY2xvc2VzdCgnI3Rlcm0tdG9vbHRpcCcpXG4gICAgICApIHtcbiAgICAgICAgdGhpcy5oaWRlVGVybVRvb2x0aXAoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1Rlcm1Ub29sdGlwKGFuY2hvcjogSFRNTEVsZW1lbnQsIHRlcm1JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdGVybSA9IEdMT1NTQVJZX0JZX0lEW3Rlcm1JZF07XG4gICAgaWYgKCF0ZXJtKSByZXR1cm47XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpcC10aXRsZScpIS50ZXh0Q29udGVudCA9IHRlcm0udGVybTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGlwLWJvZHknKSEudGV4dENvbnRlbnQgPSB0ZXJtLnNob3J0RGVmO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXAtcncnKSEudGV4dENvbnRlbnQgPSBgXHVEODNDXHVERjBEICR7dGVybS5yZWFsV29ybGR9YDtcblxuICAgIHRoaXMudG9vbHRpcEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGNvbnN0IHJlY3QgPSBhbmNob3IuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc3QgdGlwUmVjdCA9IHRoaXMudG9vbHRpcEVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGxldCBsZWZ0ID0gcmVjdC5sZWZ0O1xuICAgIGxldCB0b3AgPSByZWN0LmJvdHRvbSArIDg7XG5cbiAgICBpZiAobGVmdCArIHRpcFJlY3Qud2lkdGggPiB3aW5kb3cuaW5uZXJXaWR0aCAtIDEyKSB7XG4gICAgICBsZWZ0ID0gd2luZG93LmlubmVyV2lkdGggLSB0aXBSZWN0LndpZHRoIC0gMTI7XG4gICAgfVxuICAgIGlmIChsZWZ0IDwgMTIpIGxlZnQgPSAxMjtcbiAgICBpZiAodG9wICsgdGlwUmVjdC5oZWlnaHQgPiB3aW5kb3cuaW5uZXJIZWlnaHQgLSAxMikge1xuICAgICAgdG9wID0gTWF0aC5tYXgoMTIsIHJlY3QudG9wIC0gdGlwUmVjdC5oZWlnaHQgLSA4KTtcbiAgICB9XG5cbiAgICB0aGlzLnRvb2x0aXBFbC5zdHlsZS5sZWZ0ID0gYCR7bGVmdH1weGA7XG4gICAgdGhpcy50b29sdGlwRWwuc3R5bGUudG9wID0gYCR7dG9wfXB4YDtcbiAgfVxuXG4gIGhpZGVUZXJtVG9vbHRpcCgpOiB2b2lkIHtcbiAgICB0aGlzLnRvb2x0aXBFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlLCBpc011dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgLy8gMS4gSGVhZGVyIEtQSXNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3BpLWJ1bGxpb24nKSEudGV4dENvbnRlbnQgPVxuICAgICAgYCR7c3RhdGUuYnVsbGlvbi50b0xvY2FsZVN0cmluZygpfSBNYDtcblxuICAgIGNvbnN0IGluZlpvbmUgPSBnZXRJbmZsYXRpb25ab25lKHN0YXRlLmluZmxhdGlvbik7XG4gICAgY29uc3QgaW5mRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3BpLWluZmxhdGlvbicpITtcbiAgICBjb25zdCBpbmZab25lRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3BpLWluZmxhdGlvbi16b25lJykhO1xuICAgIGluZkVsLnRleHRDb250ZW50ID0gYCR7c3RhdGUuaW5mbGF0aW9uLnRvRml4ZWQoMSl9JWA7XG4gICAgaW5mRWwuY2xhc3NOYW1lID0gYGtwaS12YWx1ZSBtb25vICR7XG4gICAgICBpbmZab25lID09PSAnc2FmZSdcbiAgICAgICAgPyAnc2FmZSdcbiAgICAgICAgOiBpbmZab25lID09PSAnd2FybmluZydcbiAgICAgICAgICA/ICd3YXJuaW5nJ1xuICAgICAgICAgIDogJ2RhbmdlcidcbiAgICB9YDtcbiAgICBpbmZab25lRWwudGV4dENvbnRlbnQgPVxuICAgICAgaW5mWm9uZSA9PT0gJ3NhZmUnXG4gICAgICAgID8gJ1NBRkUnXG4gICAgICAgIDogaW5mWm9uZSA9PT0gJ3dhcm5pbmcnXG4gICAgICAgICAgPyAnQ0FVVElPTidcbiAgICAgICAgICA6ICdEQU5HRVInO1xuXG4gICAgY29uc3QgYmFyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbmZsYXRpb24tYmFyLWZpbGwnKSE7XG4gICAgYmFyRmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgKHN0YXRlLmluZmxhdGlvbiAvIDMwKSAqIDEwMCl9JWA7XG4gICAgYmFyRmlsbC5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgaW5mWm9uZSA9PT0gJ3NhZmUnXG4gICAgICAgID8gJyMyRTdENkInXG4gICAgICAgIDogaW5mWm9uZSA9PT0gJ3dhcm5pbmcnXG4gICAgICAgICAgPyAnI0U1Qjk0RSdcbiAgICAgICAgICA6ICcjQzg0QjMxJztcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdrcGktY3ljbGUnKSEudGV4dENvbnRlbnQgPVxuICAgICAgYEMke3N0YXRlLmN5Y2xlfS8ke3N0YXRlLm1heEN5Y2xlc30gXHUwMEI3IFlyICR7c3RhdGUueWVhcn1gO1xuXG4gICAgY29uc3QgY3ljbGVzVG9IYWpqID0gTWF0aC5tYXgoMCwgc3RhdGUuaGFqai5uZXh0Q3ljbGUgLSBzdGF0ZS5jeWNsZSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2twaS1oYWpqJykhLnRleHRDb250ZW50ID1cbiAgICAgIGN5Y2xlc1RvSGFqaiA9PT0gMFxuICAgICAgICA/IGBOT1chIFx1MDBCNyAke01hdGgucm91bmQoc3RhdGUuZGlwbG9tYWN5KX0vMTAwYFxuICAgICAgICA6IGBJbiAke2N5Y2xlc1RvSGFqan0gXHUwMEI3ICR7TWF0aC5yb3VuZChzdGF0ZS5kaXBsb21hY3kpfS8xMDBgO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhLmlubmVySFRNTCA9IGlzTXV0ZWRcbiAgICAgID8gJ1x1MjY2QSA8c3BhbiBjbGFzcz1cImJ0bi1sYWJlbFwiPk11dGVkPC9zcGFuPidcbiAgICAgIDogJ1x1MjY2QSA8c3BhbiBjbGFzcz1cImJ0bi1sYWJlbFwiPlNvdW5kPC9zcGFuPic7XG5cbiAgICAvLyAyLiBNYXAgc3RhdHVzIHBpbGwgJiBIdWIgQ2FsbG91dFxuICAgIGNvbnN0IHN0YXR1c1BpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFwLXN0YXR1cy1waWxsJykhO1xuICAgIGlmIChzdGF0ZS5zYW5kc3Rvcm0uYWN0aXZlKSB7XG4gICAgICBzdGF0dXNQaWxsLmNsYXNzTmFtZSA9IHN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWRcbiAgICAgICAgPyAnbWFwLXN0YXR1cy1waWxsJ1xuICAgICAgICA6ICdtYXAtc3RhdHVzLXBpbGwgc3Rvcm0nO1xuICAgICAgc3RhdHVzUGlsbC50ZXh0Q29udGVudCA9IHN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWRcbiAgICAgICAgPyBgUmVsaWVmIEd1aWRlcyBBY3RpdmUgXHUwMEI3ICR7c3RhdGUuY2FyYXZhblZvbHVtZX0gQ2FyYXZhbnNgXG4gICAgICAgIDogYFx1RDgzQ1x1REYyQVx1RkUwRiBTYW5kc3Rvcm0hICR7c3RhdGUuc2FuZHN0b3JtLnJvdXRlTGFiZWx9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgc3RhdHVzUGlsbC5jbGFzc05hbWUgPSAnbWFwLXN0YXR1cy1waWxsJztcbiAgICAgIHN0YXR1c1BpbGwudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5zZWFzb25OYW1lfSBcdTAwQjcgJHtzdGF0ZS5jYXJhdmFuVm9sdW1lfSBDYXJhdmFuc2A7XG4gICAgfVxuXG4gICAgY29uc3QgY2FsbG91dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWItY2FsbG91dCcpITtcbiAgICBjb25zdCBtYXBIZWFkZXJTdHJpcCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5tYXAtaGVhZGVyLXN0cmlwJyk7XG4gICAgbWFwSGVhZGVyU3RyaXA/LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIEJvb2xlYW4oc3RhdGUuc2VsZWN0ZWRIdWJJZCkpO1xuICAgIGlmIChzdGF0ZS5zZWxlY3RlZEh1YklkKSB7XG4gICAgICBjb25zdCBjZmcgPSBIVUJTW3N0YXRlLnNlbGVjdGVkSHViSWRdO1xuICAgICAgY29uc3QgaHMgPSBzdGF0ZS5odWJzW3N0YXRlLnNlbGVjdGVkSHViSWRdO1xuICAgICAgY2FsbG91dC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWItY2FsbG91dC1uYW1lJykhLnRleHRDb250ZW50ID0gY2ZnLm5hbWU7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHViLWNhbGxvdXQtc3ViJykhLnRleHRDb250ZW50ID1cbiAgICAgICAgYCR7Y2ZnLnN1YnRpdGxlfSR7Y2ZnLmlzVG9sbFN0YXRpb24gPyAnIFx1MDBCNyBPYXNpcyBUb2xsIFN0YXRpb24nIDogJyd9YDtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWItY2FsbG91dC1zdG9ja3MnKSEuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cInN0b2NrLWNoaXAgZ29sZFwiPkdvbGQ6ICR7aHMuZ29sZFN0b2NrfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdG9jay1jaGlwIHNhbHRcIj5TYWx0OiAke2hzLnNhbHRTdG9ja308L3NwYW4+XG4gICAgICBgO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1Yi1jYWxsb3V0LWRlc2MnKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBjZmcuZGVzY3JpcHRpb247XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHViLWNhbGxvdXQtZmFjdCcpIS50ZXh0Q29udGVudCA9XG4gICAgICAgIGBcdUQ4M0RcdURDREMgJHtjZmcuaGlzdG9yaWNhbEZhY3R9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgY2FsbG91dC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyAzLiBQb2xpY3kgQ29udHJvbHNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFkZ2UtcmF0aW8nKSEudGV4dENvbnRlbnQgPVxuICAgICAgYCR7c3RhdGUuZ29sZFNhbHRSYXRpby50b0ZpeGVkKDIpfSA6IDFgO1xuICAgIGNvbnN0IGRlc2NFeCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZXNjLWV4Y2hhbmdlJykhO1xuICAgIGlmIChzdGF0ZS5leGNoYW5nZVBvbGljeSA9PT0gJ2NvbnNlcnZlX2dvbGQnKSB7XG4gICAgICBkZXNjRXgudGV4dENvbnRlbnQgPVxuICAgICAgICAnSG9sZGluZyBnb2xkIGR1c3QgaW4gdGhlIHZhdWx0IHNhdmVzIGJ1bGxpb24gKCs0NU0vY3ljbGUpIGFuZCBjb29scyBpbmZsYXRpb24uJztcbiAgICB9IGVsc2UgaWYgKHN0YXRlLmV4Y2hhbmdlUG9saWN5ID09PSAnc3Vic2lkaXplX3NhbHQnKSB7XG4gICAgICBkZXNjRXgudGV4dENvbnRlbnQgPVxuICAgICAgICAnU3Vic2lkaXppbmcgVGFnaGF6YSBzYWx0ICgtNTVNL2N5Y2xlKSBmbG9vZHMgaHVicyB3aXRoIHNhbHQgYW5kIHN0cm9uZ2x5IGNvb2xzIGluZmxhdGlvbi4nO1xuICAgIH0gZWxzZSB7XG4gICAgICBkZXNjRXgudGV4dENvbnRlbnQgPVxuICAgICAgICAnQmFsYW5jZWQgMToxIG1hcmtldCB0cmFkZSBrZWVwcyBnb2xkIGR1c3QgYW5kIHJvY2sgc2FsdCBmbG93aW5nIHNtb290aGx5Lic7XG4gICAgfVxuXG4gICAgZG9jdW1lbnRcbiAgICAgIC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZXhjaGFuZ2VdJylcbiAgICAgIC5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAgICAgJ2FjdGl2ZScsXG4gICAgICAgICAgYnRuLmRhdGFzZXQuZXhjaGFuZ2UgPT09IHN0YXRlLmV4Y2hhbmdlUG9saWN5LFxuICAgICAgICApO1xuICAgICAgfSk7XG5cbiAgICBjb25zdCB0YXJpZmZTbGlkZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcbiAgICAgICd0YXJpZmYtc2xpZGVyJyxcbiAgICApIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gICAgdGFyaWZmU2xpZGVyLnZhbHVlID0gU3RyaW5nKHN0YXRlLnRhcmlmZlJhdGUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYWRnZS10YXJpZmYnKSEudGV4dENvbnRlbnQgPVxuICAgICAgYCR7c3RhdGUudGFyaWZmUmF0ZX0lYDtcbiAgICBjb25zdCBlc3RWb2wgPSBlc3RpbWF0ZUNhcmF2YW5Wb2x1bWUoXG4gICAgICBzdGF0ZS50YXJpZmZSYXRlLFxuICAgICAgc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSxcbiAgICAgIHN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWQsXG4gICAgKTtcbiAgICBjb25zdCBlc3RSZXYgPSBlc3RpbWF0ZVRvbGxSZXZlbnVlKHN0YXRlLnRhcmlmZlJhdGUsIGVzdFZvbCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhcmlmZi1yZXYtcHJldmlldycpIS50ZXh0Q29udGVudCA9XG4gICAgICBgRXN0LiBSZXZlbnVlOiArJHtlc3RSZXZ9TWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhcmlmZi12b2wtcHJldmlldycpIS50ZXh0Q29udGVudCA9XG4gICAgICBgQ2FyYXZhbnM6ICR7ZXN0Vm9sfS9jeWNsZWA7XG5cbiAgICBjb25zdCBncmFkQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ncmFkdWFsLXRvZ2dsZScpITtcbiAgICBncmFkQnRuLnRleHRDb250ZW50ID0gc3RhdGUuZ3JhZHVhbFJlbGVhc2VFbmFibGVkID8gJ09OJyA6ICdPRkYnO1xuICAgIGdyYWRCdG4uY2xhc3NOYW1lID0gYHN3aXRjaC1idG4gJHtzdGF0ZS5ncmFkdWFsUmVsZWFzZUVuYWJsZWQgPyAnb24nIDogJ29mZid9YDtcblxuICAgIGRvY3VtZW50XG4gICAgICAucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXJhdGVdJylcbiAgICAgIC5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAgICAgJ2FjdGl2ZScsXG4gICAgICAgICAgTnVtYmVyKGJ0bi5kYXRhc2V0LnJhdGUpID09PSBzdGF0ZS5ncmFkdWFsUmVsZWFzZVJhdGUsXG4gICAgICAgICk7XG4gICAgICB9KTtcblxuICAgIGNvbnN0IGhhampQY3QgPSBNYXRoLm1pbihcbiAgICAgIDEwMCxcbiAgICAgIE1hdGgucm91bmQoKHN0YXRlLmhhamouZnVuZGVkR29sZCAvIHN0YXRlLmhhamoucmVxdWlyZWRHb2xkKSAqIDEwMCksXG4gICAgKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGFqai1mdW5kLWxhYmVsJykhLnRleHRDb250ZW50ID1cbiAgICAgIGBIYWpqIEZ1bmQ6ICR7c3RhdGUuaGFqai5mdW5kZWRHb2xkfSAvICR7c3RhdGUuaGFqai5yZXF1aXJlZEdvbGR9IE0gKCR7aGFqalBjdH0lKWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hhamotY3ljbGVzLWxhYmVsJykhLnRleHRDb250ZW50ID1cbiAgICAgIGBEdWUgQ3ljbGUgJHtzdGF0ZS5oYWpqLm5leHRDeWNsZX1gO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGFqai1maWxsJykgYXMgSFRNTEVsZW1lbnQpLnN0eWxlLndpZHRoID1cbiAgICAgIGAke2hhampQY3R9JWA7XG5cbiAgICAvLyBFbWVyZ2VuY3kgUmVzZXJ2ZSBidXR0b25cbiAgICBjb25zdCBlbUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW1lcmdlbmN5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgY29uc3Qgc3Rvcm1CYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYWRnZS1zdG9ybS1zdGF0dXMnKSE7XG4gICAgaWYgKHN0YXRlLnNhbmRzdG9ybS5hY3RpdmUgJiYgIXN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWQpIHtcbiAgICAgIHN0b3JtQmFkZ2UudGV4dENvbnRlbnQgPSAnU1RPUk0hJztcbiAgICAgIHN0b3JtQmFkZ2Uuc3R5bGUuY29sb3IgPSAnIzlFM0QyMic7XG4gICAgICBlbUJ0bi5kaXNhYmxlZCA9IHN0YXRlLmJ1bGxpb24gPCBFTUVSR0VOQ1lfUkVTRVJWRV9DT1NUO1xuICAgICAgZW1CdG4uY2xhc3NOYW1lID0gJ2VtZXJnZW5jeS1idG4gYWxlcnQnO1xuICAgICAgZW1CdG4udGV4dENvbnRlbnQgPSBgRGVwbG95IFJlbGllZiBDYXJhdmFucyAoLSR7RU1FUkdFTkNZX1JFU0VSVkVfQ09TVH1NKWA7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5zYW5kc3Rvcm0uYWN0aXZlICYmIHN0YXRlLnNhbmRzdG9ybS5taXRpZ2F0ZWQpIHtcbiAgICAgIHN0b3JtQmFkZ2UudGV4dENvbnRlbnQgPSAnUkVMSUVGIEFDVElWRSc7XG4gICAgICBzdG9ybUJhZGdlLnN0eWxlLmNvbG9yID0gJyMyRTdENkInO1xuICAgICAgZW1CdG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgZW1CdG4uY2xhc3NOYW1lID0gJ2VtZXJnZW5jeS1idG4gbWl0aWdhdGVkJztcbiAgICAgIGVtQnRuLnRleHRDb250ZW50ID0gJ1x1MjcxMyBSZWxpZWYgQ2FyYXZhbnMgR3VpZGluZyBSb3V0ZSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0b3JtQmFkZ2UudGV4dENvbnRlbnQgPSAnQ0xFQVInO1xuICAgICAgc3Rvcm1CYWRnZS5zdHlsZS5jb2xvciA9ICcjMkU3RDZCJztcbiAgICAgIGVtQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIGVtQnRuLmNsYXNzTmFtZSA9ICdlbWVyZ2VuY3ktYnRuJztcbiAgICAgIGVtQnRuLnRleHRDb250ZW50ID0gJ0FsbCBTYWhhcmFuIFJvdXRlcyBDbGVhcic7XG4gICAgfVxuXG4gICAgLy8gVHVybiBBZHZhbmNlIEZvb3RlclxuICAgIGNvbnN0IGF1dG9CdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWF1dG8nKSE7XG4gICAgYXV0b0J0bi50ZXh0Q29udGVudCA9IHN0YXRlLmF1dG9BZHZhbmNlID8gJ0FVVE86IE9OJyA6ICdBVVRPOiBPRkYnO1xuICAgIGF1dG9CdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3RhdGUuYXV0b0FkdmFuY2UpO1xuXG4gICAgY29uc3QgYWR2QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hZHZhbmNlJykhO1xuICAgIGFkdkJ0bi50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS5jeWNsZSA9PT0gc3RhdGUuaGFqai5uZXh0Q3ljbGVcbiAgICAgICAgPyAnTGF1bmNoIEFubnVhbCBIYWpqIEN5Y2xlIFx1MjE5MidcbiAgICAgICAgOiBgQWR2YW5jZSB0byBDeWNsZSAke01hdGgubWluKHN0YXRlLm1heEN5Y2xlcywgc3RhdGUuY3ljbGUgKyAxKX0gXHUyMTkyYDtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjeWNsZS10aWNrZXInKSEudGV4dENvbnRlbnQgPVxuICAgICAgc3RhdGUubGFzdFJlcG9ydC5zdW1tYXJ5O1xuXG4gICAgLy8gNC4gQ2hhcnRzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYXJ0LWluZmxhdGlvbi1ub3cnKSEudGV4dENvbnRlbnQgPVxuICAgICAgYCR7c3RhdGUuaW5mbGF0aW9uLnRvRml4ZWQoMSl9JWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYXJ0LXJhdGlvLW5vdycpIS50ZXh0Q29udGVudCA9XG4gICAgICBgJHtzdGF0ZS5nb2xkU2FsdFJhdGlvLnRvRml4ZWQoMil9IDogMWA7XG4gICAgcmVuZGVySW5mbGF0aW9uQ2hhcnQodGhpcy5pbmZsYXRpb25DYW52YXMsIHN0YXRlLmhpc3RvcnkpO1xuICAgIHJlbmRlclJhdGlvQ2hhcnQodGhpcy5yYXRpb0NhbnZhcywgc3RhdGUuaGlzdG9yeSk7XG5cbiAgICAvLyA1LiBPdmVybGF5czogVGl0bGUsIFR1dG9yaWFsLCBDb25jZXB0IFBvcHVwLCBHbG9zc2FyeSwgR2FtZSBPdmVyXG4gICAgZG9jdW1lbnRcbiAgICAgIC5nZXRFbGVtZW50QnlJZCgnYXBwJykhXG4gICAgICAuY2xhc3NMaXN0LnRvZ2dsZSgndGl0bGUtbW9kZScsIHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG5cbiAgICBkb2N1bWVudFxuICAgICAgLmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhXG4gICAgICAuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcblxuICAgIHRoaXMucmVuZGVyVHV0b3JpYWwoc3RhdGUpO1xuICAgIHRoaXMucmVuZGVyQ29uY2VwdFBvcHVwKHN0YXRlKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW92ZXJsYXknKSFcbiAgICAgIC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc3RhdGUuZ2xvc3NhcnlPcGVuKTtcblxuICAgIHRoaXMucmVuZGVyR2FtZU92ZXIoc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbChzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgcG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLXBvcG92ZXInKSE7XG4gICAgY29uc3Qgc2hvdWxkU2hvdyA9XG4gICAgICBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgc3RhdGUudHV0b3JpYWxBY3RpdmUgJiZcbiAgICAgICFzdGF0ZS5hY3RpdmVQb3B1cCAmJlxuICAgICAgIXN0YXRlLmdsb3NzYXJ5T3BlbjtcblxuICAgIGlmICh0aGlzLmhpZ2hsaWdodGVkRWwpIHtcbiAgICAgIHRoaXMuaGlnaGxpZ2h0ZWRFbC5jbGFzc0xpc3QucmVtb3ZlKCd0dXRvcmlhbC1oaWdobGlnaHQnKTtcbiAgICAgIHRoaXMuaGlnaGxpZ2h0ZWRFbCA9IG51bGw7XG4gICAgfVxuXG4gICAgaWYgKCFzaG91bGRTaG93KSB7XG4gICAgICBwb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3RlcCA9XG4gICAgICBUVVRPUklBTF9TVEVQU1tcbiAgICAgICAgTWF0aC5taW4oVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSwgTWF0aC5tYXgoMCwgc3RhdGUudHV0b3JpYWxTdGVwSW5kZXgpKVxuICAgICAgXTtcbiAgICBwb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtdGFnJykhLnRleHRDb250ZW50ID1cbiAgICAgIGBXQVJERU4gR1VJREUgXHUwMEI3IFNURVAgJHtzdGF0ZS50dXRvcmlhbFN0ZXBJbmRleCArIDF9IE9GICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10aXRsZScpIS50ZXh0Q29udGVudCA9IHN0ZXAudGl0bGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1ib2R5JykhLnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtaGludCcpIS50ZXh0Q29udGVudCA9IHN0ZXAuaGludDtcblxuICAgIGNvbnN0IHByZXZCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXByZXYtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgcHJldkJ0bi5zdHlsZS52aXNpYmlsaXR5ID0gc3RhdGUudHV0b3JpYWxTdGVwSW5kZXggPT09IDAgPyAnaGlkZGVuJyA6ICd2aXNpYmxlJztcblxuICAgIGNvbnN0IG5leHRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LW5leHQtYnRuJykhO1xuICAgIG5leHRCdG4udGV4dENvbnRlbnQgPVxuICAgICAgc3RhdGUudHV0b3JpYWxTdGVwSW5kZXggPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDFcbiAgICAgICAgPyAnU3RhcnQgR292ZXJuaW5nIFx1MjcxMydcbiAgICAgICAgOiAnTmV4dCBcdTIxOTInO1xuXG4gICAgaWYgKHN0ZXAudGFyZ2V0U2VsZWN0b3IpIHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3Ioc3RlcC50YXJnZXRTZWxlY3Rvcik7XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIHRhcmdldC5jbGFzc0xpc3QuYWRkKCd0dXRvcmlhbC1oaWdobGlnaHQnKTtcbiAgICAgICAgdGhpcy5oaWdobGlnaHRlZEVsID0gdGFyZ2V0O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29uY2VwdFBvcHVwKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtb3ZlcmxheScpITtcbiAgICBjb25zdCBwb3B1cCA9IHN0YXRlLmFjdGl2ZVBvcHVwO1xuICAgIGlmICghcG9wdXAgfHwgc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIG92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIG92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtYmFkZ2UnKSEudGV4dENvbnRlbnQgPSBwb3B1cC5iYWRnZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC10aXRsZScpIS50ZXh0Q29udGVudCA9IHBvcHVwLnRpdGxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWJvZHknKSEudGV4dENvbnRlbnQgPSBwb3B1cC5ib2R5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpcCcpIS50ZXh0Q29udGVudCA9IGBcdUQ4M0RcdURDQTEgJHtwb3B1cC50aXB9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1ydycpIS50ZXh0Q29udGVudCA9IGBcdUQ4M0NcdURGMEQgJHtwb3B1cC5yZWFsV29ybGR9YDtcblxuICAgIGNvbnN0IGFjdGlvbkJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWFjdGlvbi1idG4nKSE7XG4gICAgY29uc3QgZGlzbWlzc0J0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWRpc21pc3MtYnRuJykhO1xuICAgIGFjdGlvbkJ0bi50ZXh0Q29udGVudCA9IHBvcHVwLmFjdGlvbkxhYmVsID8/ICdVbmRlcnN0b29kJztcbiAgICBkaXNtaXNzQnRuLnN0eWxlLmRpc3BsYXkgPVxuICAgICAgcG9wdXAuYWN0aW9uVHlwZSAmJiBwb3B1cC5hY3Rpb25UeXBlICE9PSAnYWNrbm93bGVkZ2UnXG4gICAgICAgID8gJ2lubGluZS1ibG9jaydcbiAgICAgICAgOiAnbm9uZSc7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdhbWVPdmVyKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW92ZXJsYXknKSE7XG4gICAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ2dhbWVvdmVyJykge1xuICAgICAgb3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgb3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItZXllYnJvdycpIS50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS5vdXRjb21lID09PSAndmljdG9yeSdcbiAgICAgICAgPyAnUm95YWwgQ29tbWVuZGF0aW9uIFx1MDBCNyAxOCBDeWNsZXMgQ29tcGxldGUnXG4gICAgICAgIDogJ1RyZWFzdXJ5IERlYnJpZWYnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci10aXRsZScpIS50ZXh0Q29udGVudCA9IHN0YXRlLm91dGNvbWVUaXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItc3VtbWFyeScpIS50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS5vdXRjb21lU3VtbWFyeTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1zdGF0cycpIS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXQtbGFiZWxcIj5GaW5hbCBTY29yZTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7c3RhdGUuc2NvcmUudG9Mb2NhbGVTdHJpbmcoKX08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LWxhYmVsXCI+QmVzdCBTY29yZTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7c3RhdGUuYmVzdFNjb3JlLnRvTG9jYWxlU3RyaW5nKCl9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdC1sYWJlbFwiPkZpbmFsIEluZmxhdGlvbjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7c3RhdGUuaW5mbGF0aW9uLnRvRml4ZWQoMSl9JTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXQtbGFiZWxcIj5IYWpqIERpcGxvbWFjeTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7TWF0aC5yb3VuZChzdGF0ZS5kaXBsb21hY3kpfS8xMDA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgTGVkZ2VyQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi9jb250ZW50JztcbmltcG9ydCB7IFNhaGFyYU1hcENhbnZhcyB9IGZyb20gJy4vbWFwQ2FudmFzJztcbmltcG9ydCB7XG4gIGFkdmFuY2VDeWNsZSxcbiAgY3JlYXRlSW5pdGlhbFN0YXRlLFxuICBkZXBsb3lFbWVyZ2VuY3lSZXNlcnZlcyxcbiAgc2V0RXhjaGFuZ2VQb2xpY3ksXG4gIHNldEdyYWR1YWxSZWxlYXNlLFxuICBzZXRUYXJpZmYsXG59IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEV4Y2hhbmdlUG9saWN5LCBHYW1lU3RhdGUsIEh1YklkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBMZWRnZXJVSSB9IGZyb20gJy4vdWknO1xuXG5jb25zdCBBVVRPX0FEVkFOQ0VfSU5URVJWQUxfU0VDID0gNC41O1xuY29uc3QgQkVTVF9TQ09SRV9LRVkgPSAnZ29sZF9zYWx0X2Jlc3Rfc2NvcmUnO1xuXG5jbGFzcyBHb2xkU2FsdExlZGdlckFwcCB7XG4gIHByaXZhdGUgc3RhdGU6IEdhbWVTdGF0ZTtcbiAgcHJpdmF0ZSBhdWRpbzogTGVkZ2VyQXVkaW87XG4gIHByaXZhdGUgbWFwOiBTYWhhcmFNYXBDYW52YXM7XG4gIHByaXZhdGUgdWk6IExlZGdlclVJO1xuICBwcml2YXRlIGF1dG9UaW1lciA9IDA7XG4gIHByaXZhdGUgbGFzdEZyYW1lTXMgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoMCwgdHJ1ZSk7XG4gICAgdGhpcy5hdWRpbyA9IG5ldyBMZWRnZXJBdWRpbygpO1xuXG4gICAgY29uc3QgbWFwQ2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICB0aGlzLm1hcCA9IG5ldyBTYWhhcmFNYXBDYW52YXMobWFwQ2FudmFzLCAoaHViSWQpID0+XG4gICAgICB0aGlzLmhhbmRsZVNlbGVjdEh1YihodWJJZCksXG4gICAgKTtcblxuICAgIHRoaXMudWkgPSBuZXcgTGVkZ2VyVUkoe1xuICAgICAgb25TdGFydEdhbWU6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICBvbkFkdmFuY2VDeWNsZTogKCkgPT4gdGhpcy5oYW5kbGVBZHZhbmNlQ3ljbGUoKSxcbiAgICAgIG9uVG9nZ2xlQXV0bzogKCkgPT4gdGhpcy5oYW5kbGVUb2dnbGVBdXRvKCksXG4gICAgICBvblRhcmlmZkNoYW5nZTogKHJhdGUpID0+IHRoaXMuaGFuZGxlVGFyaWZmQ2hhbmdlKHJhdGUpLFxuICAgICAgb25FeGNoYW5nZUNoYW5nZTogKHBvbGljeSkgPT4gdGhpcy5oYW5kbGVFeGNoYW5nZUNoYW5nZShwb2xpY3kpLFxuICAgICAgb25HcmFkdWFsVG9nZ2xlOiAoKSA9PiB0aGlzLmhhbmRsZUdyYWR1YWxUb2dnbGUoKSxcbiAgICAgIG9uR3JhZHVhbFJhdGVDaGFuZ2U6IChyYXRlKSA9PiB0aGlzLmhhbmRsZUdyYWR1YWxSYXRlQ2hhbmdlKHJhdGUpLFxuICAgICAgb25EZXBsb3lFbWVyZ2VuY3k6ICgpID0+IHRoaXMuaGFuZGxlRGVwbG95RW1lcmdlbmN5KCksXG4gICAgICBvblRvZ2dsZU11dGU6ICgpID0+IHRoaXMuaGFuZGxlVG9nZ2xlTXV0ZSgpLFxuICAgICAgb25Ub2dnbGVHbG9zc2FyeTogKG9wZW4pID0+IHRoaXMuaGFuZGxlVG9nZ2xlR2xvc3Nhcnkob3BlbiksXG4gICAgICBvblJlcGxheVR1dG9yaWFsOiAoKSA9PiB0aGlzLmhhbmRsZVJlcGxheVR1dG9yaWFsKCksXG4gICAgICBvblR1dG9yaWFsU3RlcDogKGRlbHRhKSA9PiB0aGlzLmhhbmRsZVR1dG9yaWFsU3RlcChkZWx0YSksXG4gICAgICBvblR1dG9yaWFsU2tpcDogKCkgPT4gdGhpcy5oYW5kbGVUdXRvcmlhbFNraXAoKSxcbiAgICAgIG9uQ29uY2VwdEFjdGlvbjogKHJ1bkFjdGlvbikgPT4gdGhpcy5oYW5kbGVDb25jZXB0QWN0aW9uKHJ1bkFjdGlvbiksXG4gICAgICBvbkNsb3NlSHViQ2FsbG91dDogKCkgPT4gdGhpcy5oYW5kbGVTZWxlY3RIdWIobnVsbCksXG4gICAgICBvblBsYXlBZ2FpbjogKCkgPT4gdGhpcy5oYW5kbGVQbGF5QWdhaW4oKSxcbiAgICB9KTtcblxuICAgIHRoaXMucmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTtcbiAgICB0aGlzLmJpbmRLZXlib2FyZCgpO1xuICAgIHRoaXMuYmluZFJlc2l6ZSgpO1xuXG4gICAgdm9pZCB0aGlzLmJvb3RzdHJhcCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5pbml0KCk7XG4gICAgY29uc3Qgc2F2ZWRCZXN0ID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oQkVTVF9TQ09SRV9LRVksIDApO1xuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUoc2F2ZWRCZXN0KSAmJiBzYXZlZEJlc3QgPiB0aGlzLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5zdGF0ZS5iZXN0U2NvcmUgPSBzYXZlZEJlc3Q7XG4gICAgfVxuXG4gICAgLy8gV2FpdCBmb3Igb2ZmbGluZSBPRkwgZm9udHMgYmVmb3JlIGZpcnN0IGNhbnZhcyB0ZXh0IHBhaW50XG4gICAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBGYWxsYmFjayBmb250cyBzdGlsbCByZW5kZXIgc2FmZWx5XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5tYXAucmVzaXplKCk7XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcblxuICAgIHRoaXMubGFzdEZyYW1lTXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKG5vdykgPT4gdGhpcy5sb29wKG5vdykpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kUmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IG9uUmVzaXplID0gKCkgPT4ge1xuICAgICAgdGhpcy5tYXAucmVzaXplKCk7XG4gICAgICB0aGlzLnVpLnJlbmRlcih0aGlzLnN0YXRlLCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG4gICAgfTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgb25SZXNpemUpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kS2V5Ym9hcmQoKTogdm9pZCB7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZXYpID0+IHtcbiAgICAgIGlmIChldi5rZXkgPT09ICdtJyB8fCBldi5rZXkgPT09ICdNJykge1xuICAgICAgICB0aGlzLmhhbmRsZVRvZ2dsZU11dGUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2LmtleSA9PT0gJ2cnIHx8IGV2LmtleSA9PT0gJ0cnKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5oYW5kbGVUb2dnbGVHbG9zc2FyeSghdGhpcy5zdGF0ZS5nbG9zc2FyeU9wZW4pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldi5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLmdsb3NzYXJ5T3Blbikge1xuICAgICAgICAgIHRoaXMuaGFuZGxlVG9nZ2xlR2xvc3NhcnkoZmFsc2UpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2VsZWN0ZWRIdWJJZCkge1xuICAgICAgICAgIHRoaXMuaGFuZGxlU2VsZWN0SHViKG51bGwpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldi5rZXkgPT09ICcgJyB8fCBldi5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiZcbiAgICAgICAgICAhdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJlxuICAgICAgICAgICF0aGlzLnN0YXRlLmFjdGl2ZVBvcHVwICYmXG4gICAgICAgICAgIXRoaXMuc3RhdGUuZ2xvc3NhcnlPcGVuXG4gICAgICAgICkge1xuICAgICAgICAgIC8vIERvbid0IGhpamFjayBmb2N1c2VkIGJ1dHRvbnMvc2xpZGVyc1xuICAgICAgICAgIGNvbnN0IGFjdGl2ZVRhZyA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ/LnRhZ05hbWU7XG4gICAgICAgICAgaWYgKGFjdGl2ZVRhZyAhPT0gJ0JVVFRPTicgJiYgYWN0aXZlVGFnICE9PSAnSU5QVVQnKSB7XG4gICAgICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVBZHZhbmNlQ3ljbGUoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZTogdGhpcy5idWlsZFB1YmxpY1N0YXRlKCksXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHRoaXMuc2ltdWxhdGVTZWNvbmRzKHNlY29uZHMpLFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0OiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgYWR2YW5jZUN5Y2xlOiAoKSA9PiB0aGlzLmhhbmRsZUFkdmFuY2VDeWNsZSgpLFxuICAgICAgc2tpcFR1dG9yaWFsOiAoKSA9PiB0aGlzLmhhbmRsZVR1dG9yaWFsU2tpcCgpLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUHVibGljU3RhdGUoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zdGF0ZS5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zdGF0ZS5zY29yZSxcbiAgICAgIGxpdmVzOiB0aGlzLnN0YXRlLmxpdmVzLFxuICAgICAgY3ljbGU6IHRoaXMuc3RhdGUuY3ljbGUsXG4gICAgICBidWxsaW9uOiB0aGlzLnN0YXRlLmJ1bGxpb24sXG4gICAgICBpbmZsYXRpb246IHRoaXMuc3RhdGUuaW5mbGF0aW9uLFxuICAgICAgZ29sZFNhbHRSYXRpbzogdGhpcy5zdGF0ZS5nb2xkU2FsdFJhdGlvLFxuICAgICAgZGlwbG9tYWN5OiBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuZGlwbG9tYWN5KSxcbiAgICAgIHRhcmlmZlJhdGU6IHRoaXMuc3RhdGUudGFyaWZmUmF0ZSxcbiAgICAgIGdyYWR1YWxSZWxlYXNlRW5hYmxlZDogdGhpcy5zdGF0ZS5ncmFkdWFsUmVsZWFzZUVuYWJsZWQsXG4gICAgICBzYW5kc3Rvcm1BY3RpdmU6IHRoaXMuc3RhdGUuc2FuZHN0b3JtLmFjdGl2ZSxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgb3V0Y29tZTogdGhpcy5zdGF0ZS5vdXRjb21lLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHJvbGU6ICdDaGllZiBUcmVhc3VyeSBXYXJkZW4nLFxuICAgICAgICBodWI6IHRoaXMuc3RhdGUuc2VsZWN0ZWRIdWJJZCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1B1YmxpY1N0YXRlKCk6IHZvaWQge1xuICAgIGlmICh3aW5kb3cuZ2FtZSkge1xuICAgICAgd2luZG93LmdhbWUuc3RhdGUgPSB0aGlzLmJ1aWxkUHVibGljU3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q2VsZWJyYXRpb24oKTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBsYXlBZ2FpbigpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICBjb25zdCBiZXN0ID0gdGhpcy5zdGF0ZS5iZXN0U2NvcmU7XG4gICAgdGhpcy5zdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZShiZXN0LCBmYWxzZSk7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5hdXRvVGltZXIgPSAwO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFkdmFuY2VDeWNsZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlKSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcblxuICAgIGNvbnN0IHJlc3VsdCA9IGFkdmFuY2VDeWNsZSh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmF1dG9UaW1lciA9IDA7XG4gICAgdGhpcy5tYXAuc3Bhd25DeWNsZUJ1cnN0KHRoaXMuc3RhdGUpO1xuXG4gICAgaWYgKHJlc3VsdC5nYW1lRW5kZWQpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLm91dGNvbWUgPT09ICd2aWN0b3J5Jykge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDZWxlYnJhdGlvbigpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5V2FybmluZygpO1xuICAgICAgfVxuICAgICAgdm9pZCBzYXZlU3RhdGUoQkVTVF9TQ09SRV9LRVksIHRoaXMuc3RhdGUuYmVzdFNjb3JlKTtcbiAgICB9IGVsc2UgaWYgKHJlc3VsdC5zYW5kc3Rvcm1UcmlnZ2VyZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNhbmRzdG9ybSgpO1xuICAgIH0gZWxzZSBpZiAocmVzdWx0LmhhampPY2N1cnJlZCkge1xuICAgICAgaWYgKHRoaXMuc3RhdGUuaGFqai5sYXN0UmVzdWx0ID09PSAnZ3JhZHVhbF9zdWNjZXNzJykge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDZWxlYnJhdGlvbigpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5V2FybmluZygpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocmVzdWx0LmluZmxhdGlvbldhcm5pbmcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVdhcm5pbmcoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2FyYXZhbkJlbGwoKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVUb2dnbGVBdXRvKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIHRoaXMuc3RhdGUuYXV0b0FkdmFuY2UgPSAhdGhpcy5zdGF0ZS5hdXRvQWR2YW5jZTtcbiAgICB0aGlzLmF1dG9UaW1lciA9IDA7XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlVGFyaWZmQ2hhbmdlKHJhdGU6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBzZXRUYXJpZmYodGhpcy5zdGF0ZSwgcmF0ZSk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVFeGNoYW5nZUNoYW5nZShwb2xpY3k6IEV4Y2hhbmdlUG9saWN5KTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHNldEV4Y2hhbmdlUG9saWN5KHRoaXMuc3RhdGUsIHBvbGljeSk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q29pbigpO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUdyYWR1YWxUb2dnbGUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHNldEdyYWR1YWxSZWxlYXNlKHRoaXMuc3RhdGUsICF0aGlzLnN0YXRlLmdyYWR1YWxSZWxlYXNlRW5hYmxlZCk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q29pbigpO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUdyYWR1YWxSYXRlQ2hhbmdlKHJhdGU6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBzZXRHcmFkdWFsUmVsZWFzZSh0aGlzLnN0YXRlLCB0cnVlLCByYXRlKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZURlcGxveUVtZXJnZW5jeSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgcmVzID0gZGVwbG95RW1lcmdlbmN5UmVzZXJ2ZXModGhpcy5zdGF0ZSk7XG4gICAgaWYgKHJlcy5vaykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2VsZWJyYXRpb24oKTtcbiAgICAgIHRoaXMubWFwLnNwYXduQ3ljbGVCdXJzdCh0aGlzLnN0YXRlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hdWRpby5wbGF5V2FybmluZygpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVUb2dnbGVNdXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVRvZ2dsZUdsb3NzYXJ5KG9wZW46IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnN0YXRlLmdsb3NzYXJ5T3BlbiA9IG9wZW47XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVwbGF5VHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXBJbmRleCA9IDA7XG4gICAgdGhpcy5zdGF0ZS5nbG9zc2FyeU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVUdXRvcmlhbFN0ZXAoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcEluZGV4ICsgZGVsdGE7XG4gICAgaWYgKG5leHQgPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDZWxlYnJhdGlvbigpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcEluZGV4ID0gTWF0aC5tYXgoMCwgbmV4dCk7XG4gICAgfVxuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVR1dG9yaWFsU2tpcCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQ29uY2VwdEFjdGlvbihydW5BY3Rpb246IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgcG9wdXAgPSB0aGlzLnN0YXRlLmFjdGl2ZVBvcHVwO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlUG9wdXAgPSBudWxsO1xuICAgIGlmIChwb3B1cCAmJiBydW5BY3Rpb24pIHtcbiAgICAgIGlmIChwb3B1cC5hY3Rpb25UeXBlID09PSAnZW5hYmxlX2dyYWR1YWwnKSB7XG4gICAgICAgIHNldEdyYWR1YWxSZWxlYXNlKHRoaXMuc3RhdGUsIHRydWUsIDkwKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q29pbigpO1xuICAgICAgfSBlbHNlIGlmIChwb3B1cC5hY3Rpb25UeXBlID09PSAnZGVwbG95X2VtZXJnZW5jeScpIHtcbiAgICAgICAgY29uc3QgcmVzID0gZGVwbG95RW1lcmdlbmN5UmVzZXJ2ZXModGhpcy5zdGF0ZSk7XG4gICAgICAgIGlmIChyZXMub2spIHRoaXMuYXVkaW8ucGxheUNlbGVicmF0aW9uKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVTZWxlY3RIdWIoaHViSWQ6IEh1YklkIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBpZiAoaHViSWQgIT09IHRoaXMuc3RhdGUuc2VsZWN0ZWRIdWJJZCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZEh1YklkID0gaHViSWQ7XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWxsKCk6IHZvaWQge1xuICAgIHRoaXMuc3luY1B1YmxpY1N0YXRlKCk7XG4gICAgdGhpcy51aS5yZW5kZXIodGhpcy5zdGF0ZSwgdGhpcy5hdWRpby5pc011dGVkKCkpO1xuICAgIHRoaXMubWFwLnJlc2l6ZSgpO1xuICAgIHRoaXMubWFwLnJlbmRlcih0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBhdXNlZCkgcmV0dXJuO1xuICAgIHRoaXMubWFwLnVwZGF0ZShkdCwgdGhpcy5zdGF0ZSk7XG5cbiAgICBpZiAoXG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICB0aGlzLnN0YXRlLmF1dG9BZHZhbmNlICYmXG4gICAgICAhdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJlxuICAgICAgIXRoaXMuc3RhdGUuYWN0aXZlUG9wdXAgJiZcbiAgICAgICF0aGlzLnN0YXRlLmdsb3NzYXJ5T3BlblxuICAgICkge1xuICAgICAgdGhpcy5hdXRvVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5hdXRvVGltZXIgPj0gQVVUT19BRFZBTkNFX0lOVEVSVkFMX1NFQykge1xuICAgICAgICB0aGlzLmF1dG9UaW1lciA9IDA7XG4gICAgICAgIHRoaXMuaGFuZGxlQWR2YW5jZUN5Y2xlKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaW11bGF0ZVNlY29uZHMoc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcCA9IDEgLyA2MDtcbiAgICBsZXQgcmVtYWluaW5nID0gTWF0aC5tYXgoMCwgc2Vjb25kcyk7XG4gICAgd2hpbGUgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcCwgcmVtYWluaW5nKTtcbiAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgcmVtYWluaW5nIC09IGR0O1xuICAgIH1cbiAgICB0aGlzLm1hcC5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5zeW5jUHVibGljU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9vcChub3dNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAsIChub3dNcyAtIHRoaXMubGFzdEZyYW1lTXMpIC8gMTAwMCkpO1xuICAgIHRoaXMubGFzdEZyYW1lTXMgPSBub3dNcztcblxuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIHRoaXMubWFwLnJlbmRlcih0aGlzLnN0YXRlKTtcblxuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgodCkgPT4gdGhpcy5sb29wKHQpKTtcbiAgfVxufVxuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcsICgpID0+IHtcbiAgbmV3IEdvbGRTYWx0TGVkZ2VyQXBwKCk7XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7O0FBNERBLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFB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
