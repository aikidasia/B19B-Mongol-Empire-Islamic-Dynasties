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
  var TreatyAudio = class {
    manager;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "crown_crosier_muted",
        defaultSfxMinGapMs: 45
      });
    }
    unlockAndStart() {
      this.manager.unlock();
      if (!this.loaded && !this.loadingPromise) {
        this.loadingPromise = this.manager.load({
          bgm: "assets/audio/bgm_chamber.mp3",
          parchment: "assets/audio/sfx_parchment.wav",
          quill: "assets/audio/sfx_quill.wav",
          seal: "assets/audio/sfx_seal.wav",
          chime: "assets/audio/sfx_chime.wav",
          warning: "assets/audio/sfx_warning.wav",
          click: "assets/audio/sfx_click.wav"
        }).then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 650 });
          }
        }).catch(() => {
        });
      } else if (this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 650 });
      }
    }
    play(key) {
      this.unlockAndStart();
      if (!this.loaded) return;
      const jitter = key === "quill" || key === "parchment" ? 0.06 : 0.02;
      this.manager.playSfx(key, { jitter });
    }
    toggleMute() {
      this.unlockAndStart();
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var treatyAudio = new TreatyAudio();

  // src/canvasBg.ts
  var TableCanvasFx = class {
    canvas;
    ctx;
    width = 1280;
    height = 720;
    time = 0;
    motes = [];
    bursts = [];
    warningFlash = 0;
    rafId = null;
    lastTs = 0;
    paused = false;
    onResizeBound;
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.onResizeBound = () => this.resize();
      this.resize();
      this.initMotes();
      window.addEventListener("resize", this.onResizeBound);
      this.canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
      this.startLoop();
    }
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = Math.max(320, window.innerWidth);
      this.height = Math.max(240, window.innerHeight);
      this.canvas.width = Math.round(this.width * dpr);
      this.canvas.height = Math.round(this.height * dpr);
      if (this.ctx) {
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    initMotes() {
      this.motes = [];
      for (let i = 0; i < 34; i++) {
        this.motes.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * 8,
          vy: -4 - Math.random() * 10,
          r: 1.2 + Math.random() * 2.2,
          alpha: 0.14 + Math.random() * 0.3,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    triggerSealBurst() {
      const cx = this.width * 0.62;
      const cy = this.height * 0.48;
      const colors = ["#d94343", "#e7c268", "#3ba89e", "#fff2cc"];
      for (let i = 0; i < 32; i++) {
        const angle = Math.PI * 2 * i / 32 + (Math.random() - 0.5) * 0.25;
        const speed = 45 + Math.random() * 125;
        this.bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.65 + Math.random() * 0.45,
          size: 2.5 + Math.random() * 3.5,
          color: colors[i % colors.length]
        });
      }
    }
    triggerWarningPulse() {
      this.warningFlash = 0.55;
    }
    step(dt) {
      const clampedDt = Math.min(Math.max(dt, 0), 0.1);
      this.time += clampedDt;
      if (this.warningFlash > 0) {
        this.warningFlash = Math.max(0, this.warningFlash - clampedDt * 1.1);
      }
      for (const m of this.motes) {
        m.x += (m.vx + Math.sin(this.time * 0.8 + m.phase) * 5) * clampedDt;
        m.y += m.vy * clampedDt;
        if (m.y < -12) {
          m.y = this.height + 12;
          m.x = Math.random() * this.width;
        }
        if (m.x < -12) m.x = this.width + 12;
        if (m.x > this.width + 12) m.x = -12;
      }
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const p = this.bursts[i];
        p.life += clampedDt;
        if (p.life >= p.maxLife) {
          this.bursts.splice(i, 1);
          continue;
        }
        p.x += p.vx * clampedDt;
        p.y += p.vy * clampedDt;
        p.vx *= 0.94;
        p.vy *= 0.94;
      }
      this.draw();
    }
    draw() {
      const ctx = this.ctx;
      if (!ctx) return;
      ctx.clearRect(0, 0, this.width, this.height);
      const flicker = 0.88 + Math.sin(this.time * 3.1) * 0.06 + Math.sin(this.time * 7.3) * 0.03;
      const drawCandle = (x, y, radius) => {
        const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
        g.addColorStop(0, `rgba(255, 206, 118, ${0.22 * flicker})`);
        g.addColorStop(0.5, `rgba(230, 146, 54, ${0.08 * flicker})`);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, this.width, this.height);
      };
      drawCandle(this.width * 0.08, this.height * 0.06, Math.max(this.width, this.height) * 0.36);
      drawCandle(this.width * 0.92, this.height * 0.06, Math.max(this.width, this.height) * 0.36);
      for (const m of this.motes) {
        const shimmer = 0.65 + 0.35 * Math.sin(this.time * 2.2 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 217, 148, ${m.alpha * shimmer})`;
        ctx.fill();
      }
      for (const p of this.bursts) {
        const t = 1 - p.life / p.maxLife;
        ctx.globalAlpha = t;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (this.warningFlash > 0) {
        const vg = ctx.createRadialGradient(
          this.width / 2,
          this.height / 2,
          Math.min(this.width, this.height) * 0.25,
          this.width / 2,
          this.height / 2,
          Math.max(this.width, this.height) * 0.72
        );
        vg.addColorStop(0, "rgba(181, 36, 36, 0)");
        vg.addColorStop(1, `rgba(181, 36, 36, ${this.warningFlash * 0.45})`);
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, this.width, this.height);
      }
    }
    startLoop() {
      const tick = (ts) => {
        if (!this.lastTs) this.lastTs = ts;
        const dt = (ts - this.lastTs) / 1e3;
        this.lastTs = ts;
        if (!this.paused) {
          this.step(dt);
        }
        this.rafId = window.requestAnimationFrame(tick);
      };
      this.rafId = window.requestAnimationFrame(tick);
    }
    setPaused(p) {
      this.paused = p;
    }
    dispose() {
      if (this.rafId !== null) window.cancelAnimationFrame(this.rafId);
      window.removeEventListener("resize", this.onResizeBound);
    }
  };

  // src/data/glossary.ts
  var GLOSSARY_ENTRIES = [
    {
      id: "investiture",
      term: "Investiture",
      aliases: ["investiture", "lay investiture"],
      plainDefinition: "The formal ceremony of giving a new bishop the symbols of office\u2014a gold ring and a curved staff\u2014and the right to govern church lands.",
      realWorldAnalogy: "Like swearing in a newly hired judge or school principal and handing them both their badge of authority and the keys to the building.",
      historicalNote: "In the 11th\u201312th centuries, Emperors and Popes clashed over who had the legal right to perform investiture."
    },
    {
      id: "simony",
      term: "Simony",
      aliases: ["simony"],
      plainDefinition: "Buying or selling church offices, titles, or spiritual appointments in exchange for money or political favors.",
      realWorldAnalogy: "Like bribing an official to win a public job instead of earning it fairly through qualifications.",
      historicalNote: "Church reformers fought to ban simony so bishops would be chosen for their character and learning rather than wealth."
    },
    {
      id: "temporal_authority",
      term: "Temporal Authority",
      aliases: ["temporal authority", "temporal", "regalia"],
      plainDefinition: "Earthly, political, and economic power\u2014such as governing towns, collecting taxes, maintaining roads, and raising local defense.",
      realWorldAnalogy: "Like a city mayor or state governor managing public budgets, highways, and local laws.",
      historicalNote: "Medieval bishops often ruled large estates and towns, which is why Emperors insisted they owe loyalty for those earthly lands."
    },
    {
      id: "spiritual_authority",
      term: "Spiritual Authority",
      aliases: ["spiritual authority", "spiritual independence", "ring and staff", "ring & staff"],
      plainDefinition: "Religious leadership over faith, worship, sacraments, and moral guidance\u2014symbolized by the bishop\u2019s ring and crosier staff.",
      realWorldAnalogy: "Like a faith community choosing its own religious leaders independently from government politicians.",
      historicalNote: "Popes insisted that only the Church could grant spiritual authority, never a secular monarch."
    },
    {
      id: "concordat",
      term: "Concordat",
      aliases: ["concordat", "Concordat of Worms"],
      plainDefinition: "A formal, legally binding treaty signed between the Papacy (Church) and a secular ruler or state to settle shared rights and boundaries.",
      realWorldAnalogy: "Like a written joint agreement between two independent organizations spelling out exactly who handles which responsibilities.",
      historicalNote: "The 1122 Concordat of Worms ended decades of conflict by splitting spiritual investiture from earthly feudal duties."
    },
    {
      id: "commune",
      term: "Commune",
      aliases: ["commune", "communes", "city-state charters", "charter"],
      plainDefinition: "A self-governing medieval Italian city-state run by elected citizen councils (consuls) under a written charter of trade and legal rights.",
      realWorldAnalogy: "Like a town incorporating as an independent municipality with its own city council and local tax rules.",
      historicalNote: "Cities like Milan, Bologna, and Florence grew strong during the Investiture Controversy by bargaining for self-rule."
    },
    {
      id: "feudal_homage",
      term: "Feudal Homage",
      aliases: ["feudal homage", "homage", "scepter"],
      plainDefinition: "A public oath of loyalty in which a landholder (vassal) pledges faithful civic service to a ruler in exchange for protection and land rights (regalia).",
      realWorldAnalogy: "Like signing a formal employment or civic oath promising to uphold the law and duties of a public post.",
      historicalNote: "At Worms, the Emperor replaced the ring and staff with a royal scepter to show bishops owed him civic\u2014not spiritual\u2014loyalty."
    },
    {
      id: "canonical_election",
      term: "Canonical Election",
      aliases: ["canonical election", "free election"],
      plainDefinition: "Choosing a new bishop through a vote by local clergy and cathedral leaders according to church law, free from royal intimidation.",
      realWorldAnalogy: "Like an independent board voting by secret ballot to elect its own director.",
      historicalNote: "Free canonical elections were a cornerstone of Papal reform and were protected in the 1122 Concordat."
    },
    {
      id: "crosier",
      term: "Crosier",
      aliases: ["crosier", "pastoral staff"],
      plainDefinition: "A tall curved staff shaped like a shepherd\u2019s crook carried by a bishop to symbolize caring for and guiding their community.",
      realWorldAnalogy: "Like a judge\u2019s gavel or a captain\u2019s emblem\u2014a visual symbol of a specific role and responsibility.",
      historicalNote: "In the Concordat of Worms, the Emperor agreed to stop handing out the crosier and ring, leaving them to the Church."
    },
    {
      id: "redline",
      term: "Redlining (Amending)",
      aliases: ["redlining", "redline", "amendment"],
      plainDefinition: "Reviewing a draft treaty or contract and editing specific sub-clauses before signing so all sides can reach an acceptable compromise.",
      realWorldAnalogy: "Used every day by real lawyers, diplomats, and businesses when negotiating contracts\u2014marking edits in red before final signature.",
      historicalNote: "Medieval legal scholars spent years drafting and revising wording before both Imperial and Papal scribes sealed the final parchment."
    },
    {
      id: "precedent",
      term: "Legal Precedent",
      aliases: ["precedent", "precedents"],
      plainDefinition: "An earlier ratified decision or clause that sets a standard and guides how future disputes are resolved.",
      realWorldAnalogy: "Like a house rule or court ruling that becomes the baseline example for every future situation.",
      historicalNote: "The compromises reached in 1122 became a lasting constitutional precedent for balancing church, state, and civic rights in Europe."
    }
  ];
  function findGlossaryEntry(id) {
    return GLOSSARY_ENTRIES.find((g) => g.id === id);
  }
  function annotateGlossaryHtml(plainText) {
    const escaped = plainText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const pairs = [];
    for (const entry of GLOSSARY_ENTRIES) {
      const candidates = [entry.term, ...entry.aliases ?? []];
      for (const c of candidates) {
        pairs.push({ phrase: c, id: entry.id });
      }
    }
    pairs.sort((a, b) => b.phrase.length - a.phrase.length);
    const usedIds = /* @__PURE__ */ new Set();
    let result = escaped;
    const placeholders = [];
    for (const { phrase, id } of pairs) {
      if (usedIds.has(id)) continue;
      const regex = new RegExp(`\\b(${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "i");
      if (regex.test(result)) {
        usedIds.add(id);
        const token = `__GLOSS_${placeholders.length}__`;
        result = result.replace(regex, (match) => {
          placeholders.push({
            token,
            html: `<button type="button" class="glossary-term" data-term="${id}" title="Tap for plain-language definition">${match}</button>`
          });
          return token;
        });
      }
    }
    for (const p of placeholders) {
      result = result.replace(p.token, p.html);
    }
    return result;
  }

  // src/data/rounds.ts
  var TUTORIAL_STEPS = [
    {
      step: 1,
      eyebrow: "Interactive Guide \xB7 Step 1 of 4",
      title: "Welcome, Imperial-Papal Legal Mediator",
      body: "It is the year 1111. For decades, the Holy Roman Empire and the Papacy have argued over who appoints bishops\u2014a clash called the Investiture Controversy. Meanwhile, rising Italian Communes want fair charters to govern their own cities.",
      tip: "Your Mission: Guide all three sides across 5 historic rounds (1111 \u2192 1122) to ratify a lasting Concordat of Worms.",
      ctaLabel: "Next: Faction Meters \u2192"
    },
    {
      step: 2,
      eyebrow: "Interactive Guide \xB7 Step 2 of 4",
      title: "Watch the Four Legitimacy Meters",
      body: "At the top of the table sit three faction Trust & Legitimacy meters (0\u2013100): Imperial Crown, Papal Crosier, and Italian Communes\u2014plus overall Coalition Legitimacy.",
      tip: "Rule to Remember: If ANY faction drops to 0, or if Coalition Legitimacy collapses below 25, talks break down and the treaty fails!",
      ctaLabel: "Next: Clause Cards \u2192"
    },
    {
      step: 3,
      eyebrow: "Interactive Guide \xB7 Step 3 of 4",
      title: "Read Clause Cards & Tap Underlined Terms",
      body: "At the bottom of the table are Clause Cards. Each card shows a legal proposal and how it shifts each faction\u2019s trust (+ or -). Tap any dotted underlined word (like Investiture or Simony) at any time for a plain-language definition!",
      tip: "You can also open the full Glossary button in the top-right corner whenever you want.",
      ctaLabel: "Next: Sealing a Treaty \u2192"
    },
    {
      step: 4,
      eyebrow: "Interactive Guide \xB7 Step 4 of 4",
      title: "Draft, Preview, and Stamp the Wax Seals",
      body: 'Tap a Clause Card to lay it on the parchment Treaty Draft Scroll. You will immediately see live meter previews and whether all three factions will accept the clause. When ready, press "Stamp Wax Seals & Ratify"!',
      tip: "In later rounds, you will unlock real-world legal tools: Shuttle Mediation and Contract Redlining. Let\u2019s negotiate Round 1!",
      ctaLabel: "Begin Round 1 (1111)"
    }
  ];
  var ROUNDS = [
    {
      roundNumber: 1,
      year: 1111,
      title: "The Oath of Sutri: Who Appoints a Bishop?",
      location: "Council Hall near Rome",
      context: "Bishops lead local churches (spiritual authority) AND manage wealthy estates and towns (temporal authority). Both the Emperor and the Pope claim the right of investiture. Select an opening framework clause to set the tone for negotiations.",
      cards: [
        {
          id: "r1_dual_witness",
          title: "Dual-Witness Appointment",
          category: "Balanced Framework",
          summary: "Local clergy nominate the bishop by canonical election while an Imperial envoy observes peacefully to confirm civic stability.",
          draftText: "Article I: Cathedral clergy shall conduct a canonical election free from simony, while an Imperial representative attends as a lawful witness to ensure peaceful governance.",
          baseDeltas: { empire: 6, papacy: 8, communes: 4 },
          precedentNote: "Established peaceful joint oversight without royal intimidation."
        },
        {
          id: "r1_imperial_decree",
          title: "Imperial Prerogative Decree",
          category: "Pro-Empire",
          summary: "The Emperor appoints bishops directly to guarantee loyal feudal homage across German and Italian provinces.",
          draftText: "Article I: Because bishops administer Imperial regalia and estates, the Crown retains direct investiture over all vacant dioceses.",
          baseDeltas: { empire: 16, papacy: -18, communes: -6 },
          precedentNote: "Favored Imperial control, straining Papal spiritual independence."
        },
        {
          id: "r1_papal_independence",
          title: "Strict Papal Independence",
          category: "Pro-Papacy",
          summary: "Bans all royal presence at church elections and strips bishops of Imperial estates to end simony immediately.",
          draftText: "Article I: Lay rulers are barred from investiture ceremonies; all dioceses return to pure spiritual authority under Papal supervision.",
          baseDeltas: { empire: -16, papacy: 16, communes: 2 },
          precedentNote: "Protected church autonomy, though Imperial lords protested lost civic ties."
        },
        {
          id: "r1_civic_sanctuary",
          title: "Civic Council Arbitration",
          category: "Pro-Communes",
          summary: "Allows local town consuls to co-sign bishopric appointments so city trade and local courts stay undisturbed.",
          draftText: "Article I: When a bishopric sits within a chartered commune, elected citizens shall certify that the nominee respects municipal peace.",
          baseDeltas: { empire: -4, papacy: 2, communes: 15 },
          precedentNote: "Elevated Italian city-state voices at the constitutional table."
        }
      ]
    },
    {
      roundNumber: 2,
      year: 1114,
      title: "The Lombard Charter Crisis",
      location: "Pavia Treaty Chamber",
      context: "Prosperous northern Italian communes are refusing to pay overlapping taxes to both Imperial governors and local bishops. Without fair city-state charters, trade routes across the Alps could close.",
      unlocksMediate: true,
      introWizard: {
        eyebrow: "New Diplomatic Tool \xB7 Round 2",
        title: 'Shuttle Diplomacy: "Mediate Compromise"',
        body: 'In real-world negotiations, a mediator holds private side-meetings ("shuttle diplomacy") to soften objections before a vote.',
        tip: 'How it works: Once per round, after selecting a Clause Card on the parchment scroll, click "Mediate Compromise (+6)" to soften the harshest negative penalty on that card by +6 trust!'
      },
      cards: [
        {
          id: "r2_commune_charter",
          title: "Commune Trade Charter",
          category: "Civic Compromise",
          summary: "Grants Italian communes self-rule over markets and bridges in return for an annual peace tribute to the Crown.",
          draftText: "Article II: Chartered Italian communes shall elect their own consuls and collect fair market dues, remitting a fixed annual civic fee rather than arbitrary taxes.",
          baseDeltas: { empire: 2, papacy: 4, communes: 14 },
          precedentNote: "Secured legal charters for Italian city-states while preserving Imperial dignity."
        },
        {
          id: "r2_imperial_tolls",
          title: "Imperial Bridge & Toll Levy",
          category: "Pro-Empire",
          summary: "Restores full Crown control over river tolls and road tariffs to fund Imperial peacekeeping garrisons.",
          draftText: "Article II: All highways, bridges, and river crossings remain Imperial regalia, taxed directly by Crown treasurers.",
          baseDeltas: { empire: 14, papacy: -4, communes: -18 },
          precedentNote: "Boosted Imperial revenue at the expense of Lombard merchant trust."
        },
        {
          id: "r2_papal_truce",
          title: "Papal Peace of Markets",
          category: "Pro-Papacy",
          summary: "Places merchant fairs under church sanctuary law, forbidding armed seizure of goods during diocesan disputes.",
          draftText: "Article II: Under canonical truce, neither Imperial bailiffs nor local barons may seize commune trade caravans during unresolved investiture talks.",
          baseDeltas: { empire: -10, papacy: 12, communes: 10 },
          precedentNote: "Used church law to protect civilian commerce during political disputes."
        }
      ]
    },
    {
      roundNumber: 3,
      year: 1118,
      title: "The Ring, Staff & Scepter Breakthrough",
      location: "Strasbourg Legal Assembly",
      context: "Legal scholars propose a bold constitutional breakthrough: separate a bishop\u2019s spiritual authority (ring and crosier) from their earthly temporal authority (lands and courts). Now you can redline specific sub-terms before sealing!",
      unlocksRedline: true,
      introWizard: {
        eyebrow: "Real-World Legal Workflow \xB7 Round 3",
        title: "Contract Redlining & Amendments Unlocked!",
        body: 'Real treaty lawyers rarely accept a draft as-is. They "redline" (edit) specific sub-clauses to balance competing demands before anyone signs.',
        tip: "How it works: Pick a Clause Card below, then toggle one of the Redline Amendment options on the parchment scroll to fine-tune the faction balance before stamping the wax seals!"
      },
      cards: [
        {
          id: "r3_ring_staff_split",
          title: "Ring & Staff Split",
          category: "Constitutional Core",
          summary: "The Pope grants spiritual authority with the ring and crosier; the Emperor grants earthly lands with a royal scepter.",
          draftText: "Article III: Investiture is hereby divided\u2014spiritual office is bestowed solely by ring and crosier, while temporal regalia are conferred by the Imperial scepter.",
          baseDeltas: { empire: 6, papacy: 10, communes: 2 },
          precedentNote: "Created the famous separation between spiritual symbols and secular power.",
          redlines: [
            {
              id: "rl_standard_split",
              label: "Standard Split (Balanced)",
              shortDesc: "Keep balanced ring/staff vs. scepter wording.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_scepter_first",
              label: "Redline: Scepter Before Consecration",
              shortDesc: "Bishops swear feudal homage in Germany first (+8 Empire, -6 Papacy).",
              deltas: { empire: 8, papacy: -6, communes: 0 }
            },
            {
              id: "rl_civic_witness",
              label: "Redline: Include Commune Witnesses",
              shortDesc: "City consuls witness Italian regalia oaths (-3 Empire, +2 Papacy, +8 Communes).",
              deltas: { empire: -3, papacy: 2, communes: 8 }
            }
          ]
        },
        {
          id: "r3_scepter_ceremony",
          title: "Imperial Scepter Ceremony",
          category: "Temporal Focus",
          summary: "Emphasizes a grand public ceremony where bishops receive civic lands by touching the Emperor\u2019s scepter.",
          draftText: "Article III: Every bishop managing fortified towns shall receive temporal authority by touching the royal scepter in open court.",
          baseDeltas: { empire: 14, papacy: -8, communes: -2 },
          precedentNote: "Formalized civic loyalty oaths through the secular scepter.",
          redlines: [
            {
              id: "rl_strict_homage",
              label: "Strict Feudal Homage",
              shortDesc: "Full military & tax obligations to the Crown.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_oath_limits",
              label: "Redline: Exclude Spiritual Duties",
              shortDesc: "Clarifies the scepter never grants church authority (-5 Empire, +10 Papacy).",
              deltas: { empire: -5, papacy: 10, communes: 2 }
            },
            {
              id: "rl_exempt_towns",
              label: "Redline: Exempt Free Communes",
              shortDesc: "Protects chartered towns from new feudal levies (-4 Empire, +10 Communes).",
              deltas: { empire: -4, papacy: 0, communes: 10 }
            }
          ]
        },
        {
          id: "r3_anti_simony",
          title: "Anti-Simony Audit Charter",
          category: "Reform Focus",
          summary: "Creates transparent public ledgers so neither nobles nor merchants can secretly buy bishoprics.",
          draftText: "Article III: Any payment offered for a spiritual office constitutes simony and voids the election immediately.",
          baseDeltas: { empire: -6, papacy: 14, communes: 6 },
          precedentNote: "Outlawed bribery in public-religious appointments via open audits.",
          redlines: [
            {
              id: "rl_church_audit",
              label: "Papal-Led Audits",
              shortDesc: "Church inspectors enforce anti-simony rules.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_joint_tribunal",
              label: "Redline: Joint Imperial-Papal Tribunal",
              shortDesc: "Both sides share audit oversight (+10 Empire, -4 Papacy, +2 Communes).",
              deltas: { empire: 10, papacy: -4, communes: 2 }
            }
          ]
        }
      ]
    },
    {
      roundNumber: 4,
      year: 1120,
      title: "Crisis: The Contested Bishopric of Milan",
      location: "Worms Preparatory Synod",
      context: "A sudden deadlock erupts! Two rival candidates claim the wealthy archbishopric of Milan. Imperial envoys threaten to walk out, Papal legates demand immediate annulment, and Milanese citizens barricade the cathedral square.",
      unlocksRedline: true,
      unlocksMediate: true,
      crisis: {
        id: "crisis_milan",
        title: "Diplomatic Crisis: Contested Election in Milan!",
        description: "Tensions spike across Europe before talks can resume: Empire -6, Papacy -6, Communes -6. Use Redlining and Shuttle Mediation to restore Coalition Legitimacy!",
        immediateDeltas: { empire: -6, papacy: -6, communes: -6 },
        lessonTip: "In real diplomacy, unexpected local crises test whether treaty principles actually work under pressure."
      },
      introWizard: {
        eyebrow: "Crisis Management \xB7 Round 4",
        title: "Sudden Crisis & Precedent Tracking",
        body: 'A sudden dispute in Milan just shook trust on all sides (-6 each). You can open the "Precedents" ledger in the top bar anytime to review the clauses you already ratified.',
        tip: "Watch any faction meter below 30 (pulsing red)! Use both Redline Amendments and Mediate Compromise together to rescue a strained faction."
      },
      cards: [
        {
          id: "r4_regional_rule",
          title: "Regional Timeline Compromise",
          category: "Historic Precedent",
          summary: "In Germany, Imperial homage comes before consecration; in Italy, spiritual consecration comes first, with homage within six months.",
          draftText: "Article IV: Recognizing regional law, German bishops shall receive the scepter before consecration, whereas Italian bishops shall be consecrated freely first and receive regalia within six months.",
          baseDeltas: { empire: 8, papacy: 8, communes: 6 },
          precedentNote: "Mirrored the real Concordat\u2019s clever Germany-vs-Italy regional rule!",
          redlines: [
            {
              id: "rl_six_months",
              label: "6-Month Italian Window (Balanced)",
              shortDesc: "Standard regional compromise.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_milan_charter",
              label: "Redline: Guarantee Milan\u2019s Municipal Courts",
              shortDesc: "Reassures northern Italian cities (-4 Empire, +10 Communes).",
              deltas: { empire: -4, papacy: 0, communes: 10 }
            },
            {
              id: "rl_imperial_appeal",
              label: "Redline: Crown Tie-Breaker in Disputed Votes",
              shortDesc: "Emperor advises when German clergy tie (+8 Empire, -5 Papacy).",
              deltas: { empire: 8, papacy: -5, communes: 0 }
            }
          ]
        },
        {
          id: "r4_new_election",
          title: "Supervised Re-Election in Milan",
          category: "Civic & Papal",
          summary: "Nullifies both disputed claims and holds a fresh canonical election witnessed by Papal legates and city consuls.",
          draftText: "Article IV: Both contested appointments in Milan are annulled; local clergy shall hold a transparent canonical election protected by commune peacekeepers.",
          baseDeltas: { empire: -4, papacy: 12, communes: 10 },
          precedentNote: "Upheld transparent elections over factional deadlock.",
          redlines: [
            {
              id: "rl_open_ballot",
              label: "Pure Clergy & Civic Vote",
              shortDesc: "Strongest boost for Papacy and Communes.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_imperial_safeconduct",
              label: "Redline: Imperial Safe-Conduct Guarantee",
              shortDesc: "Honors Imperial peacekeeping authority (+10 Empire, -3 Papacy, -2 Communes).",
              deltas: { empire: 10, papacy: -3, communes: -2 }
            }
          ]
        },
        {
          id: "r4_coronation_pledge",
          title: "Imperial Coronation & Peace Pledge",
          category: "Crown & Papacy",
          summary: "Affirms the Pope\u2019s sole right to crown the Emperor in Rome while the Emperor vows to defend church and city peace.",
          draftText: "Article IV: The Papacy guarantees traditional Imperial coronation rites in Rome in exchange for an Imperial oath defending church property and lawful trade.",
          baseDeltas: { empire: 12, papacy: 6, communes: -2 },
          precedentNote: "Linked Imperial coronation legitimacy to peaceful legal conduct.",
          redlines: [
            {
              id: "rl_rome_ceremony",
              label: "Standard Coronation Pact",
              shortDesc: "Focuses on Crown-Papacy reconciliation.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_commune_guarantee",
              label: "Redline: Add Non-Interference Clause for Cities",
              shortDesc: "Protects commune charters during Imperial marches (-4 Empire, +10 Communes).",
              deltas: { empire: -4, papacy: 0, communes: 10 }
            }
          ]
        }
      ]
    },
    {
      roundNumber: 5,
      year: 1122,
      title: "Final Ratification: The Concordat of Worms",
      location: "Imperial Diet of Worms",
      context: "All eyes across Europe turn to the parchment table at Worms. Draft the final Constitutional Guarantee to bind all previous precedents together and seal the 1122 Concordat of Worms!",
      unlocksRedline: true,
      unlocksMediate: true,
      introWizard: {
        eyebrow: "Final Round \xB7 Year 1122",
        title: "Final Constitutional Ratification",
        body: "This final clause completes the Concordat of Worms. Once all three wax seals are stamped, you will see your full Treaty Summary, Precedent Ledger, and a Historical Comparison with the real 1122 treaty.",
        tip: "Tip: Check which faction currently has the lowest legitimacy and use Redlining + Mediation to bring all three sides into harmony!"
      },
      cards: [
        {
          id: "r5_grand_concordat",
          title: "The Grand Concordat of Worms",
          category: "Historic Settlement",
          summary: "Permanently separates spiritual investiture (ring & crosier) from temporal regalia (scepter) while enshrining city-state charters.",
          draftText: "Final Article V: For the lasting peace of Christendom, the Crown surrenders investiture by ring and crosier, the Papacy respects lawful scepter homage for temporal regalia, and chartered communes retain their civic liberties.",
          baseDeltas: { empire: 10, papacy: 10, communes: 8 },
          precedentNote: "Ratified a balanced tri-party constitutional settlement at Worms.",
          redlines: [
            {
              id: "rl_balanced_worms",
              label: "Balanced Tri-Seal Text",
              shortDesc: "Even constitutional recognition for all three parties.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_crown_dignity",
              label: "Redline: Emphasize Imperial Coronation Honors",
              shortDesc: "Strengthens Imperial trust (+7 Empire, -3 Papacy, -2 Communes).",
              deltas: { empire: 7, papacy: -3, communes: -2 }
            },
            {
              id: "rl_papal_primacy",
              label: "Redline: Emphasize Free Canonical Elections",
              shortDesc: "Strengthens Papal trust (-3 Empire, +7 Papacy, -2 Communes).",
              deltas: { empire: -3, papacy: 7, communes: -2 }
            },
            {
              id: "rl_civic_liberty",
              label: "Redline: Entrench Commune Self-Governance",
              shortDesc: "Strengthens Communes trust (-3 Empire, -2 Papacy, +9 Communes).",
              deltas: { empire: -3, papacy: -2, communes: 9 }
            }
          ]
        },
        {
          id: "r5_imperial_peace",
          title: "Imperial Peace & Regalia Act",
          category: "Crown-Led Peace",
          summary: "Secures Imperial authority over German and Italian estates while granting amnesty to reform bishops.",
          draftText: "Final Article V: All seized church estates are restored under Imperial protection, and bishops swear civic loyalty by scepter.",
          baseDeltas: { empire: 15, papacy: 2, communes: -4 },
          precedentNote: "Prioritized strong Imperial administration with limited civic guarantees.",
          redlines: [
            {
              id: "rl_crown_base",
              label: "Standard Imperial Text",
              shortDesc: "Maximizes Crown legitimacy.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_add_charter_rider",
              label: "Redline: Attach Municipal Charter Rider",
              shortDesc: "Protects Italian towns from sudden taxes (-5 Empire, +11 Communes).",
              deltas: { empire: -5, papacy: 2, communes: 11 }
            }
          ]
        },
        {
          id: "r5_liberty_charter",
          title: "Charter of Spiritual & Civic Liberty",
          category: "Reform & Civic Pact",
          summary: "Centers the treaty on church independence from simony and guaranteed autonomy for Italian city-states.",
          draftText: "Final Article V: Free canonical elections and municipal charters are declared perpetual rights across Italy and the Empire.",
          baseDeltas: { empire: -4, papacy: 12, communes: 12 },
          precedentNote: "Championed ecclesiastical and municipal liberty across the peninsula.",
          redlines: [
            {
              id: "rl_liberty_base",
              label: "Standard Liberty Text",
              shortDesc: "Strongest boost for Papacy & Communes.",
              deltas: { empire: 0, papacy: 0, communes: 0 }
            },
            {
              id: "rl_add_scepter_clause",
              label: "Redline: Affirm Imperial Scepter Homage",
              shortDesc: "Wins back Imperial support (+12 Empire, -4 Papacy, -3 Communes).",
              deltas: { empire: 12, papacy: -4, communes: -3 }
            }
          ]
        }
      ]
    }
  ];

  // src/main.ts
  var INITIAL_METERS = {
    empire: 56,
    papacy: 56,
    communes: 54
  };
  var SAVE_KEY = "crown_crosier_run_v1";
  var BEST_KEY = "crown_crosier_best_score";
  var FACTION_META = {
    empire: {
      name: "Holy Roman Empire",
      short: "Empire",
      crest: "assets/sprites/crest_empire.png",
      seal: "assets/sprites/seal_crimson.png",
      fillClass: "fill-empire"
    },
    papacy: {
      name: "The Papacy",
      short: "Papacy",
      crest: "assets/sprites/crest_papacy.png",
      seal: "assets/sprites/seal_gold.png",
      fillClass: "fill-papacy"
    },
    communes: {
      name: "Italian Communes",
      short: "Communes",
      crest: "assets/sprites/crest_communes.png",
      seal: "assets/sprites/seal_teal.png",
      fillClass: "fill-communes"
    }
  };
  function clampMeter(v) {
    return Math.max(0, Math.min(100, Math.round(v)));
  }
  function computeCoalitionLegitimacy(m) {
    const avg = (m.empire + m.papacy + m.communes) / 3;
    const minVal = Math.min(m.empire, m.papacy, m.communes);
    const maxVal = Math.max(m.empire, m.papacy, m.communes);
    const spreadPenalty = Math.max(0, maxVal - minVal - 18) * 0.28;
    const lowPenalty = minVal < 25 ? (25 - minVal) * 0.45 : 0;
    return clampMeter(avg - spreadPenalty - lowPenalty);
  }
  function formatDelta(n) {
    if (n > 0) return `+${n}`;
    return `${n}`;
  }
  var CrownAndCrosierApp = class {
    uiRoot;
    modalRoot;
    canvasFx;
    screen = "title";
    roundIndex = 0;
    meters = { ...INITIAL_METERS };
    selectedCardId = null;
    selectedRedlineId = null;
    mediatedThisRound = false;
    ratified = [];
    crisisAppliedRounds = /* @__PURE__ */ new Set();
    tutorialStepIndex = 0;
    tutorialDone = false;
    seenWizards = /* @__PURE__ */ new Set();
    activeWizard = null;
    modal = null;
    outcome = "none";
    collapseReason = "";
    bestScore = 0;
    savedRun = null;
    isCoarsePointer = false;
    stampFlash = false;
    constructor() {
      const ui = document.getElementById("ui-root");
      const modal = document.getElementById("modal-root");
      const canvas = document.getElementById("table-canvas");
      if (!ui || !modal || !canvas) {
        throw new Error("Missing core DOM mounts (#ui-root, #modal-root, #table-canvas)");
      }
      this.uiRoot = ui;
      this.modalRoot = modal;
      this.canvasFx = new TableCanvasFx(canvas);
      this.isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      this.bindEvents();
      this.registerWindowHandle();
      this.render();
      void this.hydrateStorage();
    }
    async hydrateStorage() {
      try {
        const best = await loadState(BEST_KEY, 0);
        if (Number.isFinite(best) && best > 0) {
          this.bestScore = Math.round(best);
        }
        const saved = await loadState(SAVE_KEY, null);
        if (saved && typeof saved === "object" && Number.isFinite(saved.roundIndex) && saved.roundIndex >= 0 && saved.roundIndex < ROUNDS.length && saved.meters) {
          this.savedRun = saved;
        }
        registerAutoSave(
          () => {
            const payload = { [BEST_KEY]: this.bestScore };
            if (this.screen === "playing") {
              payload[SAVE_KEY] = this.buildSaveSnapshot();
            }
            return payload;
          },
          { intervalMs: 12e3 }
        );
        if (this.screen === "title") {
          this.render();
        }
      } catch {
      }
    }
    buildSaveSnapshot() {
      return {
        schemaVersion: 1,
        roundIndex: this.roundIndex,
        meters: { ...this.meters },
        ratified: [...this.ratified],
        tutorialDone: this.tutorialDone,
        seenWizards: Array.from(this.seenWizards)
      };
    }
    persistProgress() {
      if (this.screen === "playing") {
        void saveState(SAVE_KEY, this.buildSaveSnapshot());
      }
    }
    currentRound() {
      return ROUNDS[Math.min(this.roundIndex, ROUNDS.length - 1)];
    }
    selectedCard() {
      if (!this.selectedCardId) return null;
      return this.currentRound().cards.find((c) => c.id === this.selectedCardId) ?? null;
    }
    computeEffectiveDeltas(card) {
      let empire = card.baseDeltas.empire;
      let papacy = card.baseDeltas.papacy;
      let communes = card.baseDeltas.communes;
      if (card.redlines && card.redlines.length > 0) {
        const rl = card.redlines.find((r) => r.id === this.selectedRedlineId) ?? card.redlines[0];
        empire += rl.deltas.empire;
        papacy += rl.deltas.papacy;
        communes += rl.deltas.communes;
      }
      if (this.mediatedThisRound) {
        const entries = [
          ["empire", empire],
          ["papacy", papacy],
          ["communes", communes]
        ];
        entries.sort((a, b) => a[1] - b[1]);
        const target = entries[0][0];
        if (target === "empire") empire += 6;
        if (target === "papacy") papacy += 6;
        if (target === "communes") communes += 6;
      }
      return { empire, papacy, communes };
    }
    computePreviewMeters() {
      const card = this.selectedCard();
      if (!card) return null;
      const d = this.computeEffectiveDeltas(card);
      return {
        empire: clampMeter(this.meters.empire + d.empire),
        papacy: clampMeter(this.meters.papacy + d.papacy),
        communes: clampMeter(this.meters.communes + d.communes)
      };
    }
    startNewGame(skipTutorial = false) {
      treatyAudio.unlockAndStart();
      treatyAudio.play("parchment");
      this.screen = "playing";
      this.roundIndex = 0;
      this.meters = { ...INITIAL_METERS };
      this.selectedCardId = null;
      this.selectedRedlineId = null;
      this.mediatedThisRound = false;
      this.ratified = [];
      this.crisisAppliedRounds.clear();
      this.outcome = "none";
      this.collapseReason = "";
      this.seenWizards.clear();
      this.activeWizard = null;
      this.savedRun = null;
      void deleteState(SAVE_KEY);
      if (skipTutorial) {
        this.tutorialDone = true;
        this.modal = null;
      } else {
        this.tutorialDone = false;
        this.tutorialStepIndex = 0;
        this.modal = null;
      }
      this.syncWindowState();
      this.render();
    }
    resumeSavedRun() {
      if (!this.savedRun) {
        this.startNewGame(false);
        return;
      }
      treatyAudio.unlockAndStart();
      treatyAudio.play("parchment");
      this.screen = "playing";
      this.roundIndex = Math.max(0, Math.min(ROUNDS.length - 1, this.savedRun.roundIndex));
      this.meters = {
        empire: clampMeter(this.savedRun.meters.empire),
        papacy: clampMeter(this.savedRun.meters.papacy),
        communes: clampMeter(this.savedRun.meters.communes)
      };
      this.ratified = Array.isArray(this.savedRun.ratified) ? [...this.savedRun.ratified] : [];
      this.tutorialDone = Boolean(this.savedRun.tutorialDone);
      this.seenWizards = new Set(this.savedRun.seenWizards ?? []);
      this.activeWizard = null;
      this.selectedCardId = null;
      this.selectedRedlineId = null;
      this.mediatedThisRound = false;
      this.modal = null;
      this.outcome = "none";
      this.syncWindowState();
      this.render();
    }
    selectCard(cardId) {
      if (this.screen !== "playing") return;
      const card = this.currentRound().cards.find((c) => c.id === cardId);
      if (!card) return;
      treatyAudio.play("parchment");
      this.selectedCardId = card.id;
      this.selectedRedlineId = card.redlines?.[0]?.id ?? null;
      this.syncWindowState();
      this.render();
    }
    selectRedline(redlineId) {
      const card = this.selectedCard();
      if (!card?.redlines) return;
      if (!card.redlines.some((r) => r.id === redlineId)) return;
      treatyAudio.play("quill");
      this.selectedRedlineId = redlineId;
      this.render();
    }
    toggleMediate() {
      if (!this.selectedCard()) return;
      const round = this.currentRound();
      const mediateUnlocked = round.roundNumber >= 2;
      if (!mediateUnlocked) return;
      treatyAudio.play("quill");
      this.mediatedThisRound = !this.mediatedThisRound;
      this.render();
    }
    ratifyCurrentClause() {
      if (this.screen !== "playing") return false;
      const card = this.selectedCard();
      if (!card) return false;
      const round = this.currentRound();
      const deltas = this.computeEffectiveDeltas(card);
      this.meters = {
        empire: clampMeter(this.meters.empire + deltas.empire),
        papacy: clampMeter(this.meters.papacy + deltas.papacy),
        communes: clampMeter(this.meters.communes + deltas.communes)
      };
      const redlineLabel = card.redlines?.find((r) => r.id === this.selectedRedlineId)?.label;
      this.ratified.push({
        roundNumber: round.roundNumber,
        year: round.year,
        clauseTitle: card.title,
        redlineLabel,
        mediated: this.mediatedThisRound,
        appliedDeltas: deltas,
        precedentNote: card.precedentNote
      });
      treatyAudio.play("seal");
      this.canvasFx.triggerSealBurst();
      if (navigator.vibrate) {
        try {
          navigator.vibrate(18);
        } catch {
        }
      }
      const coalition = computeCoalitionLegitimacy(this.meters);
      if (this.meters.empire <= 0 || this.meters.papacy <= 0 || this.meters.communes <= 0) {
        const collapsedFaction = this.meters.empire <= 0 ? "Holy Roman Empire" : this.meters.papacy <= 0 ? "The Papacy" : "Italian Communes";
        this.collapseReason = `${collapsedFaction} lost all trust in the treaty table and withdrew its envoys.`;
        this.finishGame("collapsed");
        return true;
      }
      if (coalition < 25) {
        this.collapseReason = "Overall Coalition Legitimacy fell below 25, causing the diplomatic assembly to dissolve.";
        this.finishGame("collapsed");
        return true;
      }
      if (this.roundIndex >= ROUNDS.length - 1) {
        treatyAudio.play("chime");
        this.finishGame("ratified");
        return true;
      }
      this.roundIndex += 1;
      this.selectedCardId = null;
      this.selectedRedlineId = null;
      this.mediatedThisRound = false;
      this.activeWizard = null;
      this.stampFlash = true;
      window.setTimeout(() => {
        this.stampFlash = false;
      }, 320);
      const nextRound = this.currentRound();
      if (nextRound.crisis && !this.crisisAppliedRounds.has(nextRound.roundNumber)) {
        this.crisisAppliedRounds.add(nextRound.roundNumber);
        this.meters = {
          empire: clampMeter(this.meters.empire + nextRound.crisis.immediateDeltas.empire),
          papacy: clampMeter(this.meters.papacy + nextRound.crisis.immediateDeltas.papacy),
          communes: clampMeter(this.meters.communes + nextRound.crisis.immediateDeltas.communes)
        };
        treatyAudio.play("warning");
        this.canvasFx.triggerWarningPulse();
      } else if (this.meters.empire < 30 || this.meters.papacy < 30 || this.meters.communes < 30) {
        treatyAudio.play("warning");
        this.canvasFx.triggerWarningPulse();
      } else {
        treatyAudio.play("chime");
      }
      const wizardKey = `round_${nextRound.roundNumber}`;
      if (nextRound.introWizard && !this.seenWizards.has(wizardKey)) {
        this.seenWizards.add(wizardKey);
        this.activeWizard = { ...nextRound.introWizard };
      }
      this.persistProgress();
      this.syncWindowState();
      this.render();
      return true;
    }
    finishGame(result) {
      this.screen = "gameover";
      this.outcome = result;
      this.modal = null;
      this.activeWizard = null;
      const finalScore = computeCoalitionLegitimacy(this.meters);
      if (result === "ratified" && finalScore > this.bestScore) {
        this.bestScore = finalScore;
        void saveState(BEST_KEY, this.bestScore);
      }
      if (result === "collapsed") {
        treatyAudio.play("warning");
        this.canvasFx.triggerWarningPulse();
      }
      void deleteState(SAVE_KEY);
      this.savedRun = null;
      this.syncWindowState();
      this.render();
    }
    bindEvents() {
      const handleAction = (target) => {
        if (!target) return;
        const termBtn = target.closest("[data-term]");
        if (termBtn) {
          const termId = termBtn.dataset.term;
          if (termId) {
            treatyAudio.play("click");
            this.modal = { type: "term", termId };
            this.renderModal();
          }
          return;
        }
        const actionEl = target.closest("[data-action]");
        if (!actionEl) return;
        const action = actionEl.dataset.action;
        switch (action) {
          case "start-new":
            this.startNewGame(false);
            break;
          case "start-skip-tutorial":
            this.startNewGame(true);
            break;
          case "resume-run":
            this.resumeSavedRun();
            break;
          case "select-card":
            if (actionEl.dataset.cardId) this.selectCard(actionEl.dataset.cardId);
            break;
          case "select-redline":
            if (actionEl.dataset.redlineId) this.selectRedline(actionEl.dataset.redlineId);
            break;
          case "toggle-mediate":
            this.toggleMediate();
            break;
          case "ratify":
            this.ratifyCurrentClause();
            break;
          case "open-glossary":
            treatyAudio.play("parchment");
            this.modal = { type: "glossary" };
            this.renderModal();
            break;
          case "open-precedents":
            treatyAudio.play("parchment");
            this.modal = { type: "precedents" };
            this.renderModal();
            break;
          case "toggle-mute":
            treatyAudio.toggleMute();
            this.render();
            break;
          case "tutorial-next":
            treatyAudio.play("click");
            this.tutorialStepIndex += 1;
            if (this.tutorialStepIndex >= TUTORIAL_STEPS.length) {
              this.tutorialDone = true;
            }
            this.render();
            break;
          case "tutorial-skip":
            treatyAudio.play("click");
            this.tutorialDone = true;
            this.render();
            break;
          case "dismiss-wizard":
            treatyAudio.play("click");
            this.activeWizard = null;
            this.render();
            break;
          case "close-modal":
            treatyAudio.play("click");
            this.modal = null;
            this.renderModal();
            break;
        }
      };
      this.uiRoot.addEventListener("click", (e) => {
        handleAction(e.target);
      });
      this.modalRoot.addEventListener("click", (e) => {
        const target = e.target;
        if (target?.classList.contains("modal-backdrop")) {
          treatyAudio.play("click");
          this.modal = null;
          this.renderModal();
          return;
        }
        handleAction(target);
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.modal) {
          this.modal = null;
          this.renderModal();
          return;
        }
        if (this.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startNewGame(false);
          return;
        }
        if (this.screen !== "playing" || this.modal) return;
        const cards = this.currentRound().cards;
        if (e.key >= "1" && e.key <= "4") {
          const idx = Number(e.key) - 1;
          const card = cards[idx];
          if (card) this.selectCard(card.id);
        } else if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key.toLowerCase() === "d") {
          e.preventDefault();
          const curIdx = cards.findIndex((c) => c.id === this.selectedCardId);
          const nextIdx = (curIdx + 1) % cards.length;
          this.selectCard(cards[nextIdx].id);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key.toLowerCase() === "a") {
          e.preventDefault();
          const curIdx = cards.findIndex((c) => c.id === this.selectedCardId);
          const prevIdx = curIdx <= 0 ? cards.length - 1 : curIdx - 1;
          this.selectCard(cards[prevIdx].id);
        } else if ((e.key === "Enter" || e.key === " ") && this.selectedCardId) {
          e.preventDefault();
          this.ratifyCurrentClause();
        } else if (e.key.toLowerCase() === "g") {
          this.modal = { type: "glossary" };
          this.renderModal();
        } else if (e.key.toLowerCase() === "m") {
          treatyAudio.toggleMute();
          this.render();
        }
      });
    }
    registerWindowHandle() {
      window.game = {
        state: {
          screen: this.screen,
          score: computeCoalitionLegitimacy(this.meters),
          lives: 3,
          round: this.roundIndex + 1,
          year: this.currentRound().year,
          coalitionLegitimacy: computeCoalitionLegitimacy(this.meters),
          meters: { ...this.meters },
          selectedCardId: this.selectedCardId,
          ratifiedCount: this.ratified.length,
          outcome: this.outcome,
          player: { role: "Imperial-Papal Legal Mediator" }
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.ceil(seconds / 0.05));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.canvasFx.step(dt);
          }
          this.syncWindowState();
        },
        pause: () => this.canvasFx.setPaused(true),
        resume: () => this.canvasFx.setPaused(false),
        startNewGame: (skipTutorial = true) => this.startNewGame(skipTutorial),
        selectCard: (cardId) => this.selectCard(cardId),
        ratifyCurrentClause: () => this.ratifyCurrentClause()
      };
    }
    syncWindowState() {
      if (!window.game) return;
      const coalition = computeCoalitionLegitimacy(this.meters);
      const activeFactions = [this.meters.empire, this.meters.papacy, this.meters.communes].filter(
        (v) => v > 0
      ).length;
      window.game.state = {
        screen: this.screen,
        score: coalition,
        lives: activeFactions,
        round: this.roundIndex + 1,
        year: this.currentRound().year,
        coalitionLegitimacy: coalition,
        meters: { ...this.meters },
        selectedCardId: this.selectedCardId,
        ratifiedCount: this.ratified.length,
        outcome: this.outcome,
        player: { role: "Imperial-Papal Legal Mediator" }
      };
    }
    render() {
      if (this.screen === "title") {
        this.uiRoot.innerHTML = this.renderTitleHtml();
      } else if (this.screen === "playing") {
        this.uiRoot.innerHTML = this.renderPlayingHtml();
      } else {
        this.uiRoot.innerHTML = this.renderSummaryHtml();
      }
      this.renderModal();
    }
    renderTitleHtml() {
      const bestMarkup = this.bestScore > 0 ? `<div class="best-badge">Best Coalition Legitimacy: ${this.bestScore} / 100</div>` : "";
      const continueBtn = this.savedRun ? `<button type="button" class="btn btn-gold" data-action="resume-run">Continue Session (Year ${ROUNDS[this.savedRun.roundIndex]?.year ?? 1111})</button>` : "";
      return `
      <section class="title-screen" aria-label="Crown and Crosier Title">
        <div class="title-crests">
          <img src="${FACTION_META.empire.crest}" alt="Holy Roman Empire Crest" />
          <img src="${FACTION_META.papacy.crest}" alt="Papacy Crest" />
          <img src="${FACTION_META.communes.crest}" alt="Italian Communes Crest" />
        </div>
        <div class="title-eyebrow">Medieval Constitutional Diplomacy \xB7 1111\u20131122</div>
        <h1 class="title-heading">Crown &amp; Crosier</h1>
        <p class="title-subtitle">
          Step to the parchment treaty table as the <strong>Imperial-Papal Legal Mediator</strong> and forge the historic <strong>1122 Concordat of Worms</strong>.
        </p>

        <div class="title-factions">
          <div class="title-faction-card">
            <strong style="color: var(--crimson);">Holy Roman Empire</strong>
            <p>Values temporal authority, feudal loyalty of bishops, and imperial coronation rights.</p>
          </div>
          <div class="title-faction-card">
            <strong style="color: #8a6212;">The Papacy</strong>
            <p>Values spiritual independence, free canonical elections, and ending simony.</p>
          </div>
          <div class="title-faction-card">
            <strong style="color: var(--commune-teal);">Italian Communes</strong>
            <p>Value self-governance, trade charters, and protection from arbitrary taxes.</p>
          </div>
        </div>

        <div class="title-actions">
          <button type="button" class="btn btn-primary" data-action="start-new">Begin Mediation (With Guide)</button>
          ${continueBtn}
          <button type="button" class="btn btn-parchment" data-action="open-glossary">Plain-Language Glossary</button>
        </div>
        ${bestMarkup}
      </section>
    `;
    }
    renderPlayingHtml() {
      const round = this.currentRound();
      const selected = this.selectedCard();
      const preview = this.computePreviewMeters();
      const deltas = selected ? this.computeEffectiveDeltas(selected) : null;
      const coalition = computeCoalitionLegitimacy(this.meters);
      const previewCoalition = preview ? computeCoalitionLegitimacy(preview) : null;
      const coalitionDelta = previewCoalition !== null ? previewCoalition - coalition : 0;
      const renderMeter = (id) => {
        const meta = FACTION_META[id];
        const val = this.meters[id];
        const d = deltas ? deltas[id] : 0;
        const shownVal = preview ? preview[id] : val;
        const isLow = shownVal < 30;
        const deltaBadge = deltas && d !== 0 ? `<span class="meter-delta ${d > 0 ? "delta-pos" : "delta-neg"}">${formatDelta(d)}</span>` : "";
        return `
        <div class="meter-box ${isLow ? "meter-low" : ""}">
          <div class="meter-head">
            <img class="meter-crest" src="${meta.crest}" alt="${meta.short}" />
            <span class="meter-label">${meta.short}</span>
            <span class="meter-val">${val}${deltaBadge}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill ${meta.fillClass}" style="width: ${shownVal}%;"></div>
          </div>
        </div>
      `;
      };
      const coalitionDeltaBadge = preview && coalitionDelta !== 0 ? `<span class="meter-delta ${coalitionDelta > 0 ? "delta-pos" : "delta-neg"}">${formatDelta(coalitionDelta)}</span>` : "";
      const crisisHtml = round.crisis ? `<div class="crisis-banner"><strong>${round.crisis.title}</strong> ${annotateGlossaryHtml(round.crisis.description)}</div>` : "";
      const verb = this.isCoarsePointer ? "Tap" : "Click";
      const mediateUnlocked = round.roundNumber >= 2;
      const redlineUnlocked = Boolean(round.unlocksRedline && selected?.redlines?.length);
      let draftHtml = `
      <div class="draft-empty">
        <strong>Treaty Draft Scroll Awaiting Clause</strong>
        <p>${verb} any Clause Card below to preview its wording, inspect legal terms, and see how all three factions respond before stamping the wax seals.</p>
      </div>
    `;
      if (selected && deltas) {
        const activeRedline = redlineUnlocked && selected.redlines ? selected.redlines.find((r) => r.id === this.selectedRedlineId) ?? selected.redlines[0] : null;
        const redlineMarkup = redlineUnlocked && selected.redlines ? `
          <div class="redline-box">
            <div class="redline-title">
              <span>Redline / Amend Sub-Clause</span>
              <span>Edit before sealing</span>
            </div>
            <div class="redline-options">
              ${selected.redlines.map((rl) => {
          const active = activeRedline?.id === rl.id;
          return `
                    <button type="button" class="redline-chip ${active ? "active" : ""}" data-action="select-redline" data-redline-id="${rl.id}">
                      ${rl.label}
                    </button>
                  `;
        }).join("")}
            </div>
            ${activeRedline ? `<div class="redline-note">${activeRedline.shortDesc}</div>` : ""}
          </div>
        ` : "";
        const mediateMarkup = mediateUnlocked ? `
          <div class="mediate-row">
            <button type="button" class="mediate-btn ${this.mediatedThisRound ? "active" : ""}" data-action="toggle-mediate">
              ${this.mediatedThisRound ? "\u2713 Shuttle Mediation Active (+6 to harshest penalty)" : "\u2726 Mediate Compromise (+6 to harshest penalty)"}
            </button>
          </div>
        ` : "";
        draftHtml = `
        <div class="draft-clause-head">
          <h3 class="draft-clause-name">${selected.title}</h3>
          <span class="draft-clause-tag">${selected.category}</span>
        </div>
        <p class="draft-clause-text">${annotateGlossaryHtml(selected.draftText)}</p>
        ${redlineMarkup}
        ${mediateMarkup}
        <div class="draft-precedent-preview">
          <strong>Constitutional Precedent:</strong> ${selected.precedentNote}
        </div>
      `;
      }
      const renderSealSlot = (id) => {
        const meta = FACTION_META[id];
        const nextVal = preview ? preview[id] : this.meters[id];
        const d = deltas ? deltas[id] : 0;
        const statusClass = nextVal <= 0 ? "danger" : d >= 0 ? "ok" : nextVal < 30 ? "danger" : "tense";
        const statusLabel = !selected ? "Awaiting" : nextVal <= 0 ? "Walkout!" : d >= 4 ? "Endorses" : d >= 0 ? "Accepts" : nextVal < 30 ? "Protests!" : "Reluctant";
        return `
        <div class="seal-slot">
          <div class="seal-ring ${selected ? nextVal <= 0 ? "warn" : "preview" : ""} ${this.stampFlash ? "stamped" : ""}">
            ${selected && nextVal > 0 ? `<img src="${meta.seal}" alt="${meta.short} Wax Seal" />` : ""}
          </div>
          <span class="seal-name">${meta.short}</span>
          <span class="seal-status ${statusClass}">${statusLabel}</span>
        </div>
      `;
      };
      const cardsHtml = round.cards.map((card) => {
        const isSel = card.id === this.selectedCardId;
        const d = card.baseDeltas;
        return `
          <button type="button" class="clause-card ${isSel ? "selected" : ""}" data-action="select-card" data-card-id="${card.id}">
            <div class="card-top">
              <span class="card-title">${card.title}</span>
              <span class="card-badge">${card.category}</span>
            </div>
            <p class="card-desc">${card.summary}</p>
            <div class="card-impacts">
              <span class="impact-pill impact-empire">Empire ${formatDelta(d.empire)}</span>
              <span class="impact-pill impact-papacy">Papacy ${formatDelta(d.papacy)}</span>
              <span class="impact-pill impact-communes">Communes ${formatDelta(d.communes)}</span>
            </div>
          </button>
        `;
      }).join("");
      const muteLabel = treatyAudio.isMuted() ? "\u{1F507} Sound Off" : "\u266A Sound On";
      const tutorialStep = !this.tutorialDone && this.roundIndex === 0 ? TUTORIAL_STEPS[this.tutorialStepIndex] : null;
      const tutorialBannerHtml = tutorialStep ? `
        <aside class="tutorial-banner" aria-label="Interactive Mediator Guide">
          <div class="tutorial-banner-copy">
            <div class="tutorial-banner-eyebrow">${tutorialStep.eyebrow}</div>
            <div class="tutorial-banner-title">${tutorialStep.title}</div>
            <div class="tutorial-banner-body">${annotateGlossaryHtml(tutorialStep.body)}</div>
            <div class="tutorial-banner-tip">${tutorialStep.tip}</div>
          </div>
          <div class="tutorial-banner-actions">
            <button type="button" class="btn btn-parchment btn-sm" data-action="tutorial-skip">Skip Guide</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="tutorial-next">${tutorialStep.ctaLabel}</button>
          </div>
        </aside>
      ` : this.activeWizard ? `
          <aside class="tutorial-banner" aria-label="Diplomatic Concept Guide">
            <div class="tutorial-banner-copy">
              <div class="tutorial-banner-eyebrow">${this.activeWizard.eyebrow}</div>
              <div class="tutorial-banner-title">${this.activeWizard.title}</div>
              <div class="tutorial-banner-body">${annotateGlossaryHtml(this.activeWizard.body)}</div>
              <div class="tutorial-banner-tip">${this.activeWizard.tip}</div>
            </div>
            <div class="tutorial-banner-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="dismiss-wizard">Got It</button>
            </div>
          </aside>
        ` : "";
      return `
      <header class="hud-bar">
        <div class="hud-era">
          <span class="hud-year">Year ${round.year}</span>
          <span class="hud-round">Round ${round.roundNumber} of ${ROUNDS.length}</span>
        </div>

        <div class="hud-meters">
          ${renderMeter("empire")}
          ${renderMeter("papacy")}
          ${renderMeter("communes")}
          <div class="meter-box ${(previewCoalition ?? coalition) < 35 ? "meter-low" : ""}">
            <div class="meter-head">
              <span class="meter-label">Coalition Stability</span>
              <span class="meter-val">${coalition}${coalitionDeltaBadge}</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill fill-coalition" style="width: ${previewCoalition ?? coalition}%;"></div>
            </div>
          </div>
        </div>

        <div class="hud-tools">
          <button type="button" class="hud-tool-btn" data-action="open-glossary" title="Plain-Language Glossary">Glossary</button>
          <button type="button" class="hud-tool-btn" data-action="open-precedents" title="Ratified Precedents">Ledger (${this.ratified.length})</button>
          <button type="button" class="hud-tool-btn" data-action="toggle-mute" title="Toggle Audio">${muteLabel}</button>
        </div>
      </header>

      ${tutorialBannerHtml}

      <main class="table-workspace">
        <section class="treaty-scroll" aria-label="Treaty Draft Scroll">
          <div class="scroll-header">
            <h2 class="scroll-title">${round.title}</h2>
            <span class="scroll-year-tag">${round.location} \xB7 ${round.year}</span>
          </div>
          <p class="scroll-context">${annotateGlossaryHtml(round.context)}</p>
          ${crisisHtml}

          <div class="draft-grid">
            <div class="draft-clause-panel ${selected ? "has-clause" : ""}">
              ${draftHtml}
            </div>

            <div class="seal-panel">
              <div class="seal-panel-title">Tri-Faction Wax Seals</div>
              <div class="seal-slots">
                ${renderSealSlot("empire")}
                ${renderSealSlot("papacy")}
                ${renderSealSlot("communes")}
              </div>
              <button
                type="button"
                class="btn btn-primary"
                data-action="ratify"
                ${selected ? "" : "disabled"}
              >
                ${round.roundNumber === ROUNDS.length ? "Stamp Final Concordat Seals" : "Stamp Wax Seals & Ratify"}
              </button>
            </div>
          </div>
        </section>

        <section class="cards-hand" aria-label="Clause Cards">
          ${cardsHtml}
        </section>
      </main>
    `;
    }
    renderSummaryHtml() {
      const coalition = computeCoalitionLegitimacy(this.meters);
      const isVictory = this.outcome === "ratified";
      const grade = coalition >= 80 ? "Master Constitutional Mediator" : coalition >= 65 ? "Skilled Concordat Envoy" : coalition >= 45 ? "Fragile Peace Broker" : "Strained Settlement";
      const precedentItems = this.ratified.length > 0 ? this.ratified.map(
        (r) => `
              <div class="precedent-item">
                <strong>Year ${r.year} \xB7 ${r.clauseTitle}</strong>
                ${r.redlineLabel ? ` <em>(${r.redlineLabel})</em>` : ""}
                ${r.mediated ? " \xB7 <strong>Shuttle Mediated</strong>" : ""}
                <div>${r.precedentNote}</div>
              </div>
            `
      ).join("") : '<div class="precedent-item">No clauses were ratified before negotiations collapsed.</div>';
      return `
      <section class="summary-screen" aria-label="Treaty Summary and Precedent Ledger">
        <div class="summary-header">
          <div class="summary-seals">
            <img src="${FACTION_META.empire.seal}" alt="Imperial Crimson Seal" />
            <img src="${FACTION_META.papacy.seal}" alt="Papal Gold Seal" />
            <img src="${FACTION_META.communes.seal}" alt="Commune Teal Seal" />
          </div>
          <div class="title-eyebrow">${isVictory ? "1122 Concordat of Worms Ratified" : "Treaty Assembly Collapsed"}</div>
          <h1 class="title-heading">${isVictory ? grade : "Negotiations Dissolved"}</h1>
          <p class="title-subtitle">
            ${isVictory ? "All three parties have affixed their wax seals to the parchment, establishing a constitutional balance across Europe." : this.collapseReason}
          </p>
        </div>

        <div class="summary-scores">
          <div class="summary-score-tile">
            <span>Imperial Crown</span>
            <strong style="color: var(--crimson);">${this.meters.empire}</strong>
          </div>
          <div class="summary-score-tile">
            <span>Papal Crosier</span>
            <strong style="color: #8a6212;">${this.meters.papacy}</strong>
          </div>
          <div class="summary-score-tile">
            <span>Italian Communes</span>
            <strong style="color: var(--commune-teal);">${this.meters.communes}</strong>
          </div>
          <div class="summary-score-tile">
            <span>Coalition Legitimacy</span>
            <strong style="color: var(--coalition-royal);">${coalition}</strong>
          </div>
        </div>

        <div>
          <h3 style="font-family: var(--font-display); font-size: 20px; margin-bottom: 6px;">Precedent Ledger</h3>
          <div class="precedent-list">${precedentItems}</div>
        </div>

        <div class="history-compare">
          <h3>Historical Comparison: The Real 1122 Concordat of Worms</h3>
          <p>
            In September 1122, real medieval diplomats ended the 50-year Investiture Controversy using the exact legal distinction you practiced:
            <strong>separating spiritual office (ring &amp; crosier) from earthly lands (Imperial scepter)</strong>.
            Bishops were elected freely by clergy, while the Emperor kept a distinct civic homage ceremony\u2014faster in Germany and after consecration in Italy.
            Meanwhile, northern Italian city-states leveraged the compromise to expand their self-governing <strong>commune charters</strong>, laying early roots for modern separation of church and state, contract redlining, and municipal democracy!
          </p>
        </div>

        <div class="title-actions">
          <button type="button" class="btn btn-primary" data-action="start-skip-tutorial">Negotiate Again</button>
          <button type="button" class="btn btn-parchment" data-action="open-glossary">Review Glossary</button>
        </div>
      </section>
    `;
    }
    renderModal() {
      if (!this.modal) {
        this.uiRoot.classList.remove("modal-open-inert");
        this.uiRoot.removeAttribute("aria-hidden");
        this.modalRoot.innerHTML = "";
        return;
      }
      this.uiRoot.classList.add("modal-open-inert");
      this.uiRoot.setAttribute("aria-hidden", "true");
      if (this.modal.type === "tutorial") {
        const step = TUTORIAL_STEPS[this.tutorialStepIndex];
        this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">${step.eyebrow}</div>
            <h2 class="modal-title">${step.title}</h2>
            <p class="modal-body">${annotateGlossaryHtml(step.body)}</p>
            <div class="modal-tip">${step.tip}</div>
            <div class="modal-actions">
              <button type="button" class="btn btn-parchment btn-sm" data-action="tutorial-skip">Skip Guide</button>
              <button type="button" class="btn btn-primary" data-action="tutorial-next">${step.ctaLabel}</button>
            </div>
          </div>
        </div>
      `;
        return;
      }
      if (this.modal.type === "wizard") {
        this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">${this.modal.eyebrow ?? "New Concept"}</div>
            <h2 class="modal-title">${this.modal.title ?? ""}</h2>
            <p class="modal-body">${annotateGlossaryHtml(this.modal.body ?? "")}</p>
            ${this.modal.tip ? `<div class="modal-tip">${this.modal.tip}</div>` : ""}
            <div class="modal-actions">
              <button type="button" class="btn btn-primary" data-action="close-modal">Got It \u2014 Continue</button>
            </div>
          </div>
        </div>
      `;
        return;
      }
      if (this.modal.type === "term" && this.modal.termId) {
        const entry = findGlossaryEntry(this.modal.termId);
        if (!entry) {
          this.modal = null;
          this.modalRoot.innerHTML = "";
          return;
        }
        this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">Plain-Language Vocabulary</div>
            <h2 class="modal-title">${entry.term}</h2>
            <p class="modal-body">${entry.plainDefinition}</p>
            <div class="modal-tip"><strong>Real-World Connection:</strong> ${entry.realWorldAnalogy}</div>
            <p style="font-size: 13.5px; color: var(--ink-muted);"><strong>History Note:</strong> ${entry.historicalNote}</p>
            <div class="modal-actions">
              <button type="button" class="btn btn-parchment btn-sm" data-action="open-glossary">Open Full Glossary</button>
              <button type="button" class="btn btn-primary" data-action="close-modal">Close</button>
            </div>
          </div>
        </div>
      `;
        return;
      }
      if (this.modal.type === "glossary") {
        this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">K\u201312 &amp; Family Reference</div>
            <h2 class="modal-title">Plain-Language Diplomatic Glossary</h2>
            <div class="glossary-list">
              ${GLOSSARY_ENTRIES.map(
          (g) => `
                  <div class="glossary-entry">
                    <h4>${g.term}</h4>
                    <p>${g.plainDefinition}</p>
                    <div class="glossary-analogy">Everyday Analogy: ${g.realWorldAnalogy}</div>
                  </div>
                `
        ).join("")}
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-primary" data-action="close-modal">Back to Table</button>
            </div>
          </div>
        </div>
      `;
        return;
      }
      if (this.modal.type === "precedents") {
        const items = this.ratified.length > 0 ? this.ratified.map(
          (r) => `
                  <div class="precedent-item">
                    <strong>Round ${r.roundNumber} (${r.year}) \xB7 ${r.clauseTitle}</strong>
                    ${r.redlineLabel ? ` <em>\u2014 ${r.redlineLabel}</em>` : ""}
                    <div>${r.precedentNote}</div>
                  </div>
                `
        ).join("") : '<p class="modal-body">No clauses have been sealed yet. Ratify your first clause to begin the Precedent Ledger!</p>';
        this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">Active Treaty Record</div>
            <h2 class="modal-title">Precedent Ledger (${this.ratified.length} Sealed)</h2>
            <div class="precedent-list">${items}</div>
            <div class="modal-actions">
              <button type="button" class="btn btn-primary" data-action="close-modal">Return to Draft</button>
            </div>
          </div>
        </div>
      `;
      }
    }
  };
  document.addEventListener("DOMContentLoaded", () => {
    new CrownAndCrosierApp();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvY2FudmFzQmcudHMiLCAiLi4vc3JjL2RhdGEvZ2xvc3NhcnkudHMiLCAiLi4vc3JjL2RhdGEvcm91bmRzLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9ICdwYXJjaG1lbnQnIHwgJ3F1aWxsJyB8ICdzZWFsJyB8ICdjaGltZScgfCAnd2FybmluZycgfCAnY2xpY2snO1xuXG5jbGFzcyBUcmVhdHlBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRpbmdQcm9taXNlOiBQcm9taXNlPHZvaWQ+IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY3Jvd25fY3Jvc2llcl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQgJiYgIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLm1hbmFnZXJcbiAgICAgICAgLmxvYWQoe1xuICAgICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fY2hhbWJlci5tcDMnLFxuICAgICAgICAgIHBhcmNobWVudDogJ2Fzc2V0cy9hdWRpby9zZnhfcGFyY2htZW50LndhdicsXG4gICAgICAgICAgcXVpbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3F1aWxsLndhdicsXG4gICAgICAgICAgc2VhbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2VhbC53YXYnLFxuICAgICAgICAgIGNoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGltZS53YXYnLFxuICAgICAgICAgIHdhcm5pbmc6ICdhc3NldHMvYXVkaW8vc2Z4X3dhcm5pbmcud2F2JyxcbiAgICAgICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2J1xuICAgICAgICB9KVxuICAgICAgICAudGhlbigoKSA9PiB7XG4gICAgICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDY1MCB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIC5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgLy8gR3JhY2VmdWwgbm8tb3AgaWYgYXVkaW8gZGVjb2RpbmcgaXMgdW5hdmFpbGFibGUgaW4gaGVhZGxlc3MgbW9kZVxuICAgICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubG9hZGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjUwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5KTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2tBbmRTdGFydCgpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICBjb25zdCBqaXR0ZXIgPSBrZXkgPT09ICdxdWlsbCcgfHwga2V5ID09PSAncGFyY2htZW50JyA/IDAuMDYgOiAwLjAyO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyBqaXR0ZXIgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCB0cmVhdHlBdWRpbyA9IG5ldyBUcmVhdHlBdWRpbygpO1xuIiwgImludGVyZmFjZSBNb3RlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEJ1cnN0UGFydGljbGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbiAgY29sb3I6IHN0cmluZztcbn1cblxuZXhwb3J0IGNsYXNzIFRhYmxlQ2FudmFzRngge1xuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQgfCBudWxsO1xuICBwcml2YXRlIHdpZHRoID0gMTI4MDtcbiAgcHJpdmF0ZSBoZWlnaHQgPSA3MjA7XG4gIHByaXZhdGUgdGltZSA9IDA7XG4gIHByaXZhdGUgbW90ZXM6IE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIGJ1cnN0czogQnVyc3RQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgd2FybmluZ0ZsYXNoID0gMDtcbiAgcHJpdmF0ZSByYWZJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdFRzID0gMDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kOiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICB0aGlzLmN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgIHRoaXMub25SZXNpemVCb3VuZCA9ICgpID0+IHRoaXMucmVzaXplKCk7XG4gICAgdGhpcy5yZXNpemUoKTtcbiAgICB0aGlzLmluaXRNb3RlcygpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4gZS5wcmV2ZW50RGVmYXVsdCgpKTtcbiAgICB0aGlzLnN0YXJ0TG9vcCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgZHByID0gTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMik7XG4gICAgdGhpcy53aWR0aCA9IE1hdGgubWF4KDMyMCwgd2luZG93LmlubmVyV2lkdGgpO1xuICAgIHRoaXMuaGVpZ2h0ID0gTWF0aC5tYXgoMjQwLCB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIHRoaXMuY2FudmFzLndpZHRoID0gTWF0aC5yb3VuZCh0aGlzLndpZHRoICogZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKHRoaXMuaGVpZ2h0ICogZHByKTtcbiAgICBpZiAodGhpcy5jdHgpIHtcbiAgICAgIHRoaXMuY3R4LnNldFRyYW5zZm9ybShkcHIsIDAsIDAsIGRwciwgMCwgMCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0TW90ZXMoKTogdm9pZCB7XG4gICAgdGhpcy5tb3RlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzQ7IGkrKykge1xuICAgICAgdGhpcy5tb3Rlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIHRoaXMud2lkdGgsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiB0aGlzLmhlaWdodCxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDgsXG4gICAgICAgIHZ5OiAtNCAtIE1hdGgucmFuZG9tKCkgKiAxMCxcbiAgICAgICAgcjogMS4yICsgTWF0aC5yYW5kb20oKSAqIDIuMixcbiAgICAgICAgYWxwaGE6IDAuMTQgKyBNYXRoLnJhbmRvbSgpICogMC4zLFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclNlYWxCdXJzdCgpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHRoaXMud2lkdGggKiAwLjYyO1xuICAgIGNvbnN0IGN5ID0gdGhpcy5oZWlnaHQgKiAwLjQ4O1xuICAgIGNvbnN0IGNvbG9ycyA9IFsnI2Q5NDM0MycsICcjZTdjMjY4JywgJyMzYmE4OWUnLCAnI2ZmZjJjYyddO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzI7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDMyICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yNTtcbiAgICAgIGNvbnN0IHNwZWVkID0gNDUgKyBNYXRoLnJhbmRvbSgpICogMTI1O1xuICAgICAgdGhpcy5idXJzdHMucHVzaCh7XG4gICAgICAgIHg6IGN4LFxuICAgICAgICB5OiBjeSxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZ2xlKSAqIHNwZWVkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nbGUpICogc3BlZWQsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuNjUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgICAgc2l6ZTogMi41ICsgTWF0aC5yYW5kb20oKSAqIDMuNSxcbiAgICAgICAgY29sb3I6IGNvbG9yc1tpICUgY29sb3JzLmxlbmd0aF1cbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyV2FybmluZ1B1bHNlKCk6IHZvaWQge1xuICAgIHRoaXMud2FybmluZ0ZsYXNoID0gMC41NTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjbGFtcGVkRHQgPSBNYXRoLm1pbihNYXRoLm1heChkdCwgMCksIDAuMSk7XG4gICAgdGhpcy50aW1lICs9IGNsYW1wZWREdDtcbiAgICBpZiAodGhpcy53YXJuaW5nRmxhc2ggPiAwKSB7XG4gICAgICB0aGlzLndhcm5pbmdGbGFzaCA9IE1hdGgubWF4KDAsIHRoaXMud2FybmluZ0ZsYXNoIC0gY2xhbXBlZER0ICogMS4xKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tb3Rlcykge1xuICAgICAgbS54ICs9IChtLnZ4ICsgTWF0aC5zaW4odGhpcy50aW1lICogMC44ICsgbS5waGFzZSkgKiA1KSAqIGNsYW1wZWREdDtcbiAgICAgIG0ueSArPSBtLnZ5ICogY2xhbXBlZER0O1xuICAgICAgaWYgKG0ueSA8IC0xMikge1xuICAgICAgICBtLnkgPSB0aGlzLmhlaWdodCArIDEyO1xuICAgICAgICBtLnggPSBNYXRoLnJhbmRvbSgpICogdGhpcy53aWR0aDtcbiAgICAgIH1cbiAgICAgIGlmIChtLnggPCAtMTIpIG0ueCA9IHRoaXMud2lkdGggKyAxMjtcbiAgICAgIGlmIChtLnggPiB0aGlzLndpZHRoICsgMTIpIG0ueCA9IC0xMjtcbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5idXJzdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJ1cnN0c1tpXTtcbiAgICAgIHAubGlmZSArPSBjbGFtcGVkRHQ7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICB0aGlzLmJ1cnN0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC54ICs9IHAudnggKiBjbGFtcGVkRHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGNsYW1wZWREdDtcbiAgICAgIHAudnggKj0gMC45NDtcbiAgICAgIHAudnkgKj0gMC45NDtcbiAgICB9XG5cbiAgICB0aGlzLmRyYXcoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhdygpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBpZiAoIWN0eCkgcmV0dXJuO1xuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuXG4gICAgLy8gU3VidGxlIHdhcm0gY2FuZGxlbGlnaHQgZ2xvdyBhdCB1cHBlciBjb3JuZXJzXG4gICAgY29uc3QgZmxpY2tlciA9IDAuODggKyBNYXRoLnNpbih0aGlzLnRpbWUgKiAzLjEpICogMC4wNiArIE1hdGguc2luKHRoaXMudGltZSAqIDcuMykgKiAwLjAzO1xuICAgIGNvbnN0IGRyYXdDYW5kbGUgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIsIHJhZGl1czogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KHgsIHksIDQsIHgsIHksIHJhZGl1cyk7XG4gICAgICBnLmFkZENvbG9yU3RvcCgwLCBgcmdiYSgyNTUsIDIwNiwgMTE4LCAkezAuMjIgKiBmbGlja2VyfSlgKTtcbiAgICAgIGcuYWRkQ29sb3JTdG9wKDAuNSwgYHJnYmEoMjMwLCAxNDYsIDU0LCAkezAuMDggKiBmbGlja2VyfSlgKTtcbiAgICAgIGcuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDAsIDAsIDAsIDApJyk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gZztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgfTtcbiAgICBkcmF3Q2FuZGxlKHRoaXMud2lkdGggKiAwLjA4LCB0aGlzLmhlaWdodCAqIDAuMDYsIE1hdGgubWF4KHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KSAqIDAuMzYpO1xuICAgIGRyYXdDYW5kbGUodGhpcy53aWR0aCAqIDAuOTIsIHRoaXMuaGVpZ2h0ICogMC4wNiwgTWF0aC5tYXgodGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpICogMC4zNik7XG5cbiAgICAvLyBGbG9hdGluZyBkdXN0IG1vdGVzXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMubW90ZXMpIHtcbiAgICAgIGNvbnN0IHNoaW1tZXIgPSAwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRoaXMudGltZSAqIDIuMiArIG0ucGhhc2UpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhtLngsIG0ueSwgbS5yLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYHJnYmEoMjQ3LCAyMTcsIDE0OCwgJHttLmFscGhhICogc2hpbW1lcn0pYDtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgfVxuXG4gICAgLy8gV2F4IHNlYWwgJiByYXRpZmljYXRpb24gc3BhcmtzXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuYnVyc3RzKSB7XG4gICAgICBjb25zdCB0ID0gMSAtIHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IHQ7XG4gICAgICBjdHguZmlsbFN0eWxlID0gcC5jb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMocC54LCBwLnksIHAuc2l6ZSAqIHQsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgfVxuICAgIGN0eC5nbG9iYWxBbHBoYSA9IDE7XG5cbiAgICAvLyBMb3ctbGVnaXRpbWFjeSAvIGNyaXNpcyB3YXJuaW5nIHZpZ25ldHRlXG4gICAgaWYgKHRoaXMud2FybmluZ0ZsYXNoID4gMCkge1xuICAgICAgY29uc3QgdmcgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoXG4gICAgICAgIHRoaXMud2lkdGggLyAyLFxuICAgICAgICB0aGlzLmhlaWdodCAvIDIsXG4gICAgICAgIE1hdGgubWluKHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KSAqIDAuMjUsXG4gICAgICAgIHRoaXMud2lkdGggLyAyLFxuICAgICAgICB0aGlzLmhlaWdodCAvIDIsXG4gICAgICAgIE1hdGgubWF4KHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KSAqIDAuNzJcbiAgICAgICk7XG4gICAgICB2Zy5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMTgxLCAzNiwgMzYsIDApJyk7XG4gICAgICB2Zy5hZGRDb2xvclN0b3AoMSwgYHJnYmEoMTgxLCAzNiwgMzYsICR7dGhpcy53YXJuaW5nRmxhc2ggKiAwLjQ1fSlgKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSB2ZztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGFydExvb3AoKTogdm9pZCB7XG4gICAgY29uc3QgdGljayA9ICh0czogbnVtYmVyKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubGFzdFRzKSB0aGlzLmxhc3RUcyA9IHRzO1xuICAgICAgY29uc3QgZHQgPSAodHMgLSB0aGlzLmxhc3RUcykgLyAxMDAwO1xuICAgICAgdGhpcy5sYXN0VHMgPSB0cztcbiAgICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIHRoaXMucmFmSWQgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIH07XG4gICAgdGhpcy5yYWZJZCA9IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yYWZJZCAhPT0gbnVsbCkgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMucmFmSWQpO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBHbG9zc2FyeUVudHJ5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfRU5UUklFUzogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgaWQ6ICdpbnZlc3RpdHVyZScsXG4gICAgdGVybTogJ0ludmVzdGl0dXJlJyxcbiAgICBhbGlhc2VzOiBbJ2ludmVzdGl0dXJlJywgJ2xheSBpbnZlc3RpdHVyZSddLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdUaGUgZm9ybWFsIGNlcmVtb255IG9mIGdpdmluZyBhIG5ldyBiaXNob3AgdGhlIHN5bWJvbHMgb2Ygb2ZmaWNlXHUyMDE0YSBnb2xkIHJpbmcgYW5kIGEgY3VydmVkIHN0YWZmXHUyMDE0YW5kIHRoZSByaWdodCB0byBnb3Zlcm4gY2h1cmNoIGxhbmRzLicsXG4gICAgcmVhbFdvcmxkQW5hbG9neTpcbiAgICAgICdMaWtlIHN3ZWFyaW5nIGluIGEgbmV3bHkgaGlyZWQganVkZ2Ugb3Igc2Nob29sIHByaW5jaXBhbCBhbmQgaGFuZGluZyB0aGVtIGJvdGggdGhlaXIgYmFkZ2Ugb2YgYXV0aG9yaXR5IGFuZCB0aGUga2V5cyB0byB0aGUgYnVpbGRpbmcuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdJbiB0aGUgMTF0aFx1MjAxMzEydGggY2VudHVyaWVzLCBFbXBlcm9ycyBhbmQgUG9wZXMgY2xhc2hlZCBvdmVyIHdobyBoYWQgdGhlIGxlZ2FsIHJpZ2h0IHRvIHBlcmZvcm0gaW52ZXN0aXR1cmUuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdzaW1vbnknLFxuICAgIHRlcm06ICdTaW1vbnknLFxuICAgIGFsaWFzZXM6IFsnc2ltb255J10sXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0J1eWluZyBvciBzZWxsaW5nIGNodXJjaCBvZmZpY2VzLCB0aXRsZXMsIG9yIHNwaXJpdHVhbCBhcHBvaW50bWVudHMgaW4gZXhjaGFuZ2UgZm9yIG1vbmV5IG9yIHBvbGl0aWNhbCBmYXZvcnMuJyxcbiAgICByZWFsV29ybGRBbmFsb2d5OlxuICAgICAgJ0xpa2UgYnJpYmluZyBhbiBvZmZpY2lhbCB0byB3aW4gYSBwdWJsaWMgam9iIGluc3RlYWQgb2YgZWFybmluZyBpdCBmYWlybHkgdGhyb3VnaCBxdWFsaWZpY2F0aW9ucy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ0NodXJjaCByZWZvcm1lcnMgZm91Z2h0IHRvIGJhbiBzaW1vbnkgc28gYmlzaG9wcyB3b3VsZCBiZSBjaG9zZW4gZm9yIHRoZWlyIGNoYXJhY3RlciBhbmQgbGVhcm5pbmcgcmF0aGVyIHRoYW4gd2VhbHRoLidcbiAgfSxcbiAge1xuICAgIGlkOiAndGVtcG9yYWxfYXV0aG9yaXR5JyxcbiAgICB0ZXJtOiAnVGVtcG9yYWwgQXV0aG9yaXR5JyxcbiAgICBhbGlhc2VzOiBbJ3RlbXBvcmFsIGF1dGhvcml0eScsICd0ZW1wb3JhbCcsICdyZWdhbGlhJ10sXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0VhcnRobHksIHBvbGl0aWNhbCwgYW5kIGVjb25vbWljIHBvd2VyXHUyMDE0c3VjaCBhcyBnb3Zlcm5pbmcgdG93bnMsIGNvbGxlY3RpbmcgdGF4ZXMsIG1haW50YWluaW5nIHJvYWRzLCBhbmQgcmFpc2luZyBsb2NhbCBkZWZlbnNlLicsXG4gICAgcmVhbFdvcmxkQW5hbG9neTpcbiAgICAgICdMaWtlIGEgY2l0eSBtYXlvciBvciBzdGF0ZSBnb3Zlcm5vciBtYW5hZ2luZyBwdWJsaWMgYnVkZ2V0cywgaGlnaHdheXMsIGFuZCBsb2NhbCBsYXdzLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnTWVkaWV2YWwgYmlzaG9wcyBvZnRlbiBydWxlZCBsYXJnZSBlc3RhdGVzIGFuZCB0b3ducywgd2hpY2ggaXMgd2h5IEVtcGVyb3JzIGluc2lzdGVkIHRoZXkgb3dlIGxveWFsdHkgZm9yIHRob3NlIGVhcnRobHkgbGFuZHMuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdzcGlyaXR1YWxfYXV0aG9yaXR5JyxcbiAgICB0ZXJtOiAnU3Bpcml0dWFsIEF1dGhvcml0eScsXG4gICAgYWxpYXNlczogWydzcGlyaXR1YWwgYXV0aG9yaXR5JywgJ3NwaXJpdHVhbCBpbmRlcGVuZGVuY2UnLCAncmluZyBhbmQgc3RhZmYnLCAncmluZyAmIHN0YWZmJ10sXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ1JlbGlnaW91cyBsZWFkZXJzaGlwIG92ZXIgZmFpdGgsIHdvcnNoaXAsIHNhY3JhbWVudHMsIGFuZCBtb3JhbCBndWlkYW5jZVx1MjAxNHN5bWJvbGl6ZWQgYnkgdGhlIGJpc2hvcFx1MjAxOXMgcmluZyBhbmQgY3Jvc2llciBzdGFmZi4nLFxuICAgIHJlYWxXb3JsZEFuYWxvZ3k6XG4gICAgICAnTGlrZSBhIGZhaXRoIGNvbW11bml0eSBjaG9vc2luZyBpdHMgb3duIHJlbGlnaW91cyBsZWFkZXJzIGluZGVwZW5kZW50bHkgZnJvbSBnb3Zlcm5tZW50IHBvbGl0aWNpYW5zLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnUG9wZXMgaW5zaXN0ZWQgdGhhdCBvbmx5IHRoZSBDaHVyY2ggY291bGQgZ3JhbnQgc3Bpcml0dWFsIGF1dGhvcml0eSwgbmV2ZXIgYSBzZWN1bGFyIG1vbmFyY2guJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdjb25jb3JkYXQnLFxuICAgIHRlcm06ICdDb25jb3JkYXQnLFxuICAgIGFsaWFzZXM6IFsnY29uY29yZGF0JywgJ0NvbmNvcmRhdCBvZiBXb3JtcyddLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdBIGZvcm1hbCwgbGVnYWxseSBiaW5kaW5nIHRyZWF0eSBzaWduZWQgYmV0d2VlbiB0aGUgUGFwYWN5IChDaHVyY2gpIGFuZCBhIHNlY3VsYXIgcnVsZXIgb3Igc3RhdGUgdG8gc2V0dGxlIHNoYXJlZCByaWdodHMgYW5kIGJvdW5kYXJpZXMuJyxcbiAgICByZWFsV29ybGRBbmFsb2d5OlxuICAgICAgJ0xpa2UgYSB3cml0dGVuIGpvaW50IGFncmVlbWVudCBiZXR3ZWVuIHR3byBpbmRlcGVuZGVudCBvcmdhbml6YXRpb25zIHNwZWxsaW5nIG91dCBleGFjdGx5IHdobyBoYW5kbGVzIHdoaWNoIHJlc3BvbnNpYmlsaXRpZXMuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdUaGUgMTEyMiBDb25jb3JkYXQgb2YgV29ybXMgZW5kZWQgZGVjYWRlcyBvZiBjb25mbGljdCBieSBzcGxpdHRpbmcgc3Bpcml0dWFsIGludmVzdGl0dXJlIGZyb20gZWFydGhseSBmZXVkYWwgZHV0aWVzLidcbiAgfSxcbiAge1xuICAgIGlkOiAnY29tbXVuZScsXG4gICAgdGVybTogJ0NvbW11bmUnLFxuICAgIGFsaWFzZXM6IFsnY29tbXVuZScsICdjb21tdW5lcycsICdjaXR5LXN0YXRlIGNoYXJ0ZXJzJywgJ2NoYXJ0ZXInXSxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBzZWxmLWdvdmVybmluZyBtZWRpZXZhbCBJdGFsaWFuIGNpdHktc3RhdGUgcnVuIGJ5IGVsZWN0ZWQgY2l0aXplbiBjb3VuY2lscyAoY29uc3VscykgdW5kZXIgYSB3cml0dGVuIGNoYXJ0ZXIgb2YgdHJhZGUgYW5kIGxlZ2FsIHJpZ2h0cy4nLFxuICAgIHJlYWxXb3JsZEFuYWxvZ3k6XG4gICAgICAnTGlrZSBhIHRvd24gaW5jb3Jwb3JhdGluZyBhcyBhbiBpbmRlcGVuZGVudCBtdW5pY2lwYWxpdHkgd2l0aCBpdHMgb3duIGNpdHkgY291bmNpbCBhbmQgbG9jYWwgdGF4IHJ1bGVzLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnQ2l0aWVzIGxpa2UgTWlsYW4sIEJvbG9nbmEsIGFuZCBGbG9yZW5jZSBncmV3IHN0cm9uZyBkdXJpbmcgdGhlIEludmVzdGl0dXJlIENvbnRyb3ZlcnN5IGJ5IGJhcmdhaW5pbmcgZm9yIHNlbGYtcnVsZS4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZldWRhbF9ob21hZ2UnLFxuICAgIHRlcm06ICdGZXVkYWwgSG9tYWdlJyxcbiAgICBhbGlhc2VzOiBbJ2ZldWRhbCBob21hZ2UnLCAnaG9tYWdlJywgJ3NjZXB0ZXInXSxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBwdWJsaWMgb2F0aCBvZiBsb3lhbHR5IGluIHdoaWNoIGEgbGFuZGhvbGRlciAodmFzc2FsKSBwbGVkZ2VzIGZhaXRoZnVsIGNpdmljIHNlcnZpY2UgdG8gYSBydWxlciBpbiBleGNoYW5nZSBmb3IgcHJvdGVjdGlvbiBhbmQgbGFuZCByaWdodHMgKHJlZ2FsaWEpLicsXG4gICAgcmVhbFdvcmxkQW5hbG9neTpcbiAgICAgICdMaWtlIHNpZ25pbmcgYSBmb3JtYWwgZW1wbG95bWVudCBvciBjaXZpYyBvYXRoIHByb21pc2luZyB0byB1cGhvbGQgdGhlIGxhdyBhbmQgZHV0aWVzIG9mIGEgcHVibGljIHBvc3QuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdBdCBXb3JtcywgdGhlIEVtcGVyb3IgcmVwbGFjZWQgdGhlIHJpbmcgYW5kIHN0YWZmIHdpdGggYSByb3lhbCBzY2VwdGVyIHRvIHNob3cgYmlzaG9wcyBvd2VkIGhpbSBjaXZpY1x1MjAxNG5vdCBzcGlyaXR1YWxcdTIwMTRsb3lhbHR5LidcbiAgfSxcbiAge1xuICAgIGlkOiAnY2Fub25pY2FsX2VsZWN0aW9uJyxcbiAgICB0ZXJtOiAnQ2Fub25pY2FsIEVsZWN0aW9uJyxcbiAgICBhbGlhc2VzOiBbJ2Nhbm9uaWNhbCBlbGVjdGlvbicsICdmcmVlIGVsZWN0aW9uJ10sXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0Nob29zaW5nIGEgbmV3IGJpc2hvcCB0aHJvdWdoIGEgdm90ZSBieSBsb2NhbCBjbGVyZ3kgYW5kIGNhdGhlZHJhbCBsZWFkZXJzIGFjY29yZGluZyB0byBjaHVyY2ggbGF3LCBmcmVlIGZyb20gcm95YWwgaW50aW1pZGF0aW9uLicsXG4gICAgcmVhbFdvcmxkQW5hbG9neTpcbiAgICAgICdMaWtlIGFuIGluZGVwZW5kZW50IGJvYXJkIHZvdGluZyBieSBzZWNyZXQgYmFsbG90IHRvIGVsZWN0IGl0cyBvd24gZGlyZWN0b3IuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdGcmVlIGNhbm9uaWNhbCBlbGVjdGlvbnMgd2VyZSBhIGNvcm5lcnN0b25lIG9mIFBhcGFsIHJlZm9ybSBhbmQgd2VyZSBwcm90ZWN0ZWQgaW4gdGhlIDExMjIgQ29uY29yZGF0LidcbiAgfSxcbiAge1xuICAgIGlkOiAnY3Jvc2llcicsXG4gICAgdGVybTogJ0Nyb3NpZXInLFxuICAgIGFsaWFzZXM6IFsnY3Jvc2llcicsICdwYXN0b3JhbCBzdGFmZiddLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdBIHRhbGwgY3VydmVkIHN0YWZmIHNoYXBlZCBsaWtlIGEgc2hlcGhlcmRcdTIwMTlzIGNyb29rIGNhcnJpZWQgYnkgYSBiaXNob3AgdG8gc3ltYm9saXplIGNhcmluZyBmb3IgYW5kIGd1aWRpbmcgdGhlaXIgY29tbXVuaXR5LicsXG4gICAgcmVhbFdvcmxkQW5hbG9neTpcbiAgICAgICdMaWtlIGEganVkZ2VcdTIwMTlzIGdhdmVsIG9yIGEgY2FwdGFpblx1MjAxOXMgZW1ibGVtXHUyMDE0YSB2aXN1YWwgc3ltYm9sIG9mIGEgc3BlY2lmaWMgcm9sZSBhbmQgcmVzcG9uc2liaWxpdHkuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdJbiB0aGUgQ29uY29yZGF0IG9mIFdvcm1zLCB0aGUgRW1wZXJvciBhZ3JlZWQgdG8gc3RvcCBoYW5kaW5nIG91dCB0aGUgY3Jvc2llciBhbmQgcmluZywgbGVhdmluZyB0aGVtIHRvIHRoZSBDaHVyY2guJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdyZWRsaW5lJyxcbiAgICB0ZXJtOiAnUmVkbGluaW5nIChBbWVuZGluZyknLFxuICAgIGFsaWFzZXM6IFsncmVkbGluaW5nJywgJ3JlZGxpbmUnLCAnYW1lbmRtZW50J10sXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ1Jldmlld2luZyBhIGRyYWZ0IHRyZWF0eSBvciBjb250cmFjdCBhbmQgZWRpdGluZyBzcGVjaWZpYyBzdWItY2xhdXNlcyBiZWZvcmUgc2lnbmluZyBzbyBhbGwgc2lkZXMgY2FuIHJlYWNoIGFuIGFjY2VwdGFibGUgY29tcHJvbWlzZS4nLFxuICAgIHJlYWxXb3JsZEFuYWxvZ3k6XG4gICAgICAnVXNlZCBldmVyeSBkYXkgYnkgcmVhbCBsYXd5ZXJzLCBkaXBsb21hdHMsIGFuZCBidXNpbmVzc2VzIHdoZW4gbmVnb3RpYXRpbmcgY29udHJhY3RzXHUyMDE0bWFya2luZyBlZGl0cyBpbiByZWQgYmVmb3JlIGZpbmFsIHNpZ25hdHVyZS4nLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ01lZGlldmFsIGxlZ2FsIHNjaG9sYXJzIHNwZW50IHllYXJzIGRyYWZ0aW5nIGFuZCByZXZpc2luZyB3b3JkaW5nIGJlZm9yZSBib3RoIEltcGVyaWFsIGFuZCBQYXBhbCBzY3JpYmVzIHNlYWxlZCB0aGUgZmluYWwgcGFyY2htZW50LidcbiAgfSxcbiAge1xuICAgIGlkOiAncHJlY2VkZW50JyxcbiAgICB0ZXJtOiAnTGVnYWwgUHJlY2VkZW50JyxcbiAgICBhbGlhc2VzOiBbJ3ByZWNlZGVudCcsICdwcmVjZWRlbnRzJ10sXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0FuIGVhcmxpZXIgcmF0aWZpZWQgZGVjaXNpb24gb3IgY2xhdXNlIHRoYXQgc2V0cyBhIHN0YW5kYXJkIGFuZCBndWlkZXMgaG93IGZ1dHVyZSBkaXNwdXRlcyBhcmUgcmVzb2x2ZWQuJyxcbiAgICByZWFsV29ybGRBbmFsb2d5OlxuICAgICAgJ0xpa2UgYSBob3VzZSBydWxlIG9yIGNvdXJ0IHJ1bGluZyB0aGF0IGJlY29tZXMgdGhlIGJhc2VsaW5lIGV4YW1wbGUgZm9yIGV2ZXJ5IGZ1dHVyZSBzaXR1YXRpb24uJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdUaGUgY29tcHJvbWlzZXMgcmVhY2hlZCBpbiAxMTIyIGJlY2FtZSBhIGxhc3RpbmcgY29uc3RpdHV0aW9uYWwgcHJlY2VkZW50IGZvciBiYWxhbmNpbmcgY2h1cmNoLCBzdGF0ZSwgYW5kIGNpdmljIHJpZ2h0cyBpbiBFdXJvcGUuJ1xuICB9XG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZmluZEdsb3NzYXJ5RW50cnkoaWQ6IHN0cmluZyk6IEdsb3NzYXJ5RW50cnkgfCB1bmRlZmluZWQge1xuICByZXR1cm4gR0xPU1NBUllfRU5UUklFUy5maW5kKChnKSA9PiBnLmlkID09PSBpZCk7XG59XG5cbi8qKlxuICogV3JhcHMga25vd24gaGlzdG9yaWNhbC9sZWdhbCB2b2NhYnVsYXJ5IHRlcm1zIGluIGludGVyYWN0aXZlIGJ1dHRvbnNcbiAqIHNvIEstMTIgbGVhcm5lcnMgJiBwYXJlbnRzIGNhbiB0YXAgb3IgY2xpY2sgYW55IHRlcm0gZm9yIGEgcGxhaW4tbGFuZ3VhZ2UgZGVmaW5pdGlvbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFubm90YXRlR2xvc3NhcnlIdG1sKHBsYWluVGV4dDogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgZXNjYXBlZCA9IHBsYWluVGV4dFxuICAgIC5yZXBsYWNlKC8mL2csICcmYW1wOycpXG4gICAgLnJlcGxhY2UoLzwvZywgJyZsdDsnKVxuICAgIC5yZXBsYWNlKC8+L2csICcmZ3Q7Jyk7XG5cbiAgY29uc3QgcGFpcnM6IEFycmF5PHsgcGhyYXNlOiBzdHJpbmc7IGlkOiBzdHJpbmcgfT4gPSBbXTtcbiAgZm9yIChjb25zdCBlbnRyeSBvZiBHTE9TU0FSWV9FTlRSSUVTKSB7XG4gICAgY29uc3QgY2FuZGlkYXRlcyA9IFtlbnRyeS50ZXJtLCAuLi4oZW50cnkuYWxpYXNlcyA/PyBbXSldO1xuICAgIGZvciAoY29uc3QgYyBvZiBjYW5kaWRhdGVzKSB7XG4gICAgICBwYWlycy5wdXNoKHsgcGhyYXNlOiBjLCBpZDogZW50cnkuaWQgfSk7XG4gICAgfVxuICB9XG4gIC8vIE1hdGNoIGxvbmdlc3QgcGhyYXNlcyBmaXJzdCBzbyBcInRlbXBvcmFsIGF1dGhvcml0eVwiIG1hdGNoZXMgYmVmb3JlIFwidGVtcG9yYWxcIlxuICBwYWlycy5zb3J0KChhLCBiKSA9PiBiLnBocmFzZS5sZW5ndGggLSBhLnBocmFzZS5sZW5ndGgpO1xuXG4gIGNvbnN0IHVzZWRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgbGV0IHJlc3VsdCA9IGVzY2FwZWQ7XG5cbiAgLy8gUmVwbGFjZSBvbmx5IHRoZSBmaXJzdCBvY2N1cnJlbmNlIG9mIGVhY2ggdGVybSBwZXIgdGV4dCBibG9jayB0byBrZWVwIHRleHQgY2xlYW4gJiBzY2FubmFibGVcbiAgY29uc3QgcGxhY2Vob2xkZXJzOiBBcnJheTx7IHRva2VuOiBzdHJpbmc7IGh0bWw6IHN0cmluZyB9PiA9IFtdO1xuICBmb3IgKGNvbnN0IHsgcGhyYXNlLCBpZCB9IG9mIHBhaXJzKSB7XG4gICAgaWYgKHVzZWRJZHMuaGFzKGlkKSkgY29udGludWU7XG4gICAgY29uc3QgcmVnZXggPSBuZXcgUmVnRXhwKGBcXFxcYigke3BocmFzZS5yZXBsYWNlKC9bLiorP14ke30oKXxbXFxdXFxcXF0vZywgJ1xcXFwkJicpfSlcXFxcYmAsICdpJyk7XG4gICAgaWYgKHJlZ2V4LnRlc3QocmVzdWx0KSkge1xuICAgICAgdXNlZElkcy5hZGQoaWQpO1xuICAgICAgY29uc3QgdG9rZW4gPSBgX19HTE9TU18ke3BsYWNlaG9sZGVycy5sZW5ndGh9X19gO1xuICAgICAgcmVzdWx0ID0gcmVzdWx0LnJlcGxhY2UocmVnZXgsIChtYXRjaCkgPT4ge1xuICAgICAgICBwbGFjZWhvbGRlcnMucHVzaCh7XG4gICAgICAgICAgdG9rZW4sXG4gICAgICAgICAgaHRtbDogYDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiZ2xvc3NhcnktdGVybVwiIGRhdGEtdGVybT1cIiR7aWR9XCIgdGl0bGU9XCJUYXAgZm9yIHBsYWluLWxhbmd1YWdlIGRlZmluaXRpb25cIj4ke21hdGNofTwvYnV0dG9uPmBcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0b2tlbjtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3QgcCBvZiBwbGFjZWhvbGRlcnMpIHtcbiAgICByZXN1bHQgPSByZXN1bHQucmVwbGFjZShwLnRva2VuLCBwLmh0bWwpO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBSb3VuZENvbmZpZywgVHV0b3JpYWxTdGVwIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgc3RlcDogMSxcbiAgICBleWVicm93OiAnSW50ZXJhY3RpdmUgR3VpZGUgXHUwMEI3IFN0ZXAgMSBvZiA0JyxcbiAgICB0aXRsZTogJ1dlbGNvbWUsIEltcGVyaWFsLVBhcGFsIExlZ2FsIE1lZGlhdG9yJyxcbiAgICBib2R5OiAnSXQgaXMgdGhlIHllYXIgMTExMS4gRm9yIGRlY2FkZXMsIHRoZSBIb2x5IFJvbWFuIEVtcGlyZSBhbmQgdGhlIFBhcGFjeSBoYXZlIGFyZ3VlZCBvdmVyIHdobyBhcHBvaW50cyBiaXNob3BzXHUyMDE0YSBjbGFzaCBjYWxsZWQgdGhlIEludmVzdGl0dXJlIENvbnRyb3ZlcnN5LiBNZWFud2hpbGUsIHJpc2luZyBJdGFsaWFuIENvbW11bmVzIHdhbnQgZmFpciBjaGFydGVycyB0byBnb3Zlcm4gdGhlaXIgb3duIGNpdGllcy4nLFxuICAgIHRpcDogJ1lvdXIgTWlzc2lvbjogR3VpZGUgYWxsIHRocmVlIHNpZGVzIGFjcm9zcyA1IGhpc3RvcmljIHJvdW5kcyAoMTExMSBcdTIxOTIgMTEyMikgdG8gcmF0aWZ5IGEgbGFzdGluZyBDb25jb3JkYXQgb2YgV29ybXMuJyxcbiAgICBjdGFMYWJlbDogJ05leHQ6IEZhY3Rpb24gTWV0ZXJzIFx1MjE5MidcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDIsXG4gICAgZXllYnJvdzogJ0ludGVyYWN0aXZlIEd1aWRlIFx1MDBCNyBTdGVwIDIgb2YgNCcsXG4gICAgdGl0bGU6ICdXYXRjaCB0aGUgRm91ciBMZWdpdGltYWN5IE1ldGVycycsXG4gICAgYm9keTogJ0F0IHRoZSB0b3Agb2YgdGhlIHRhYmxlIHNpdCB0aHJlZSBmYWN0aW9uIFRydXN0ICYgTGVnaXRpbWFjeSBtZXRlcnMgKDBcdTIwMTMxMDApOiBJbXBlcmlhbCBDcm93biwgUGFwYWwgQ3Jvc2llciwgYW5kIEl0YWxpYW4gQ29tbXVuZXNcdTIwMTRwbHVzIG92ZXJhbGwgQ29hbGl0aW9uIExlZ2l0aW1hY3kuJyxcbiAgICB0aXA6ICdSdWxlIHRvIFJlbWVtYmVyOiBJZiBBTlkgZmFjdGlvbiBkcm9wcyB0byAwLCBvciBpZiBDb2FsaXRpb24gTGVnaXRpbWFjeSBjb2xsYXBzZXMgYmVsb3cgMjUsIHRhbGtzIGJyZWFrIGRvd24gYW5kIHRoZSB0cmVhdHkgZmFpbHMhJyxcbiAgICBjdGFMYWJlbDogJ05leHQ6IENsYXVzZSBDYXJkcyBcdTIxOTInXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAzLFxuICAgIGV5ZWJyb3c6ICdJbnRlcmFjdGl2ZSBHdWlkZSBcdTAwQjcgU3RlcCAzIG9mIDQnLFxuICAgIHRpdGxlOiAnUmVhZCBDbGF1c2UgQ2FyZHMgJiBUYXAgVW5kZXJsaW5lZCBUZXJtcycsXG4gICAgYm9keTogJ0F0IHRoZSBib3R0b20gb2YgdGhlIHRhYmxlIGFyZSBDbGF1c2UgQ2FyZHMuIEVhY2ggY2FyZCBzaG93cyBhIGxlZ2FsIHByb3Bvc2FsIGFuZCBob3cgaXQgc2hpZnRzIGVhY2ggZmFjdGlvblx1MjAxOXMgdHJ1c3QgKCsgb3IgLSkuIFRhcCBhbnkgZG90dGVkIHVuZGVybGluZWQgd29yZCAobGlrZSBJbnZlc3RpdHVyZSBvciBTaW1vbnkpIGF0IGFueSB0aW1lIGZvciBhIHBsYWluLWxhbmd1YWdlIGRlZmluaXRpb24hJyxcbiAgICB0aXA6ICdZb3UgY2FuIGFsc28gb3BlbiB0aGUgZnVsbCBHbG9zc2FyeSBidXR0b24gaW4gdGhlIHRvcC1yaWdodCBjb3JuZXIgd2hlbmV2ZXIgeW91IHdhbnQuJyxcbiAgICBjdGFMYWJlbDogJ05leHQ6IFNlYWxpbmcgYSBUcmVhdHkgXHUyMTkyJ1xuICB9LFxuICB7XG4gICAgc3RlcDogNCxcbiAgICBleWVicm93OiAnSW50ZXJhY3RpdmUgR3VpZGUgXHUwMEI3IFN0ZXAgNCBvZiA0JyxcbiAgICB0aXRsZTogJ0RyYWZ0LCBQcmV2aWV3LCBhbmQgU3RhbXAgdGhlIFdheCBTZWFscycsXG4gICAgYm9keTogJ1RhcCBhIENsYXVzZSBDYXJkIHRvIGxheSBpdCBvbiB0aGUgcGFyY2htZW50IFRyZWF0eSBEcmFmdCBTY3JvbGwuIFlvdSB3aWxsIGltbWVkaWF0ZWx5IHNlZSBsaXZlIG1ldGVyIHByZXZpZXdzIGFuZCB3aGV0aGVyIGFsbCB0aHJlZSBmYWN0aW9ucyB3aWxsIGFjY2VwdCB0aGUgY2xhdXNlLiBXaGVuIHJlYWR5LCBwcmVzcyBcIlN0YW1wIFdheCBTZWFscyAmIFJhdGlmeVwiIScsXG4gICAgdGlwOiAnSW4gbGF0ZXIgcm91bmRzLCB5b3Ugd2lsbCB1bmxvY2sgcmVhbC13b3JsZCBsZWdhbCB0b29sczogU2h1dHRsZSBNZWRpYXRpb24gYW5kIENvbnRyYWN0IFJlZGxpbmluZy4gTGV0XHUyMDE5cyBuZWdvdGlhdGUgUm91bmQgMSEnLFxuICAgIGN0YUxhYmVsOiAnQmVnaW4gUm91bmQgMSAoMTExMSknXG4gIH1cbl07XG5cbmV4cG9ydCBjb25zdCBST1VORFM6IFJvdW5kQ29uZmlnW10gPSBbXG4gIHtcbiAgICByb3VuZE51bWJlcjogMSxcbiAgICB5ZWFyOiAxMTExLFxuICAgIHRpdGxlOiAnVGhlIE9hdGggb2YgU3V0cmk6IFdobyBBcHBvaW50cyBhIEJpc2hvcD8nLFxuICAgIGxvY2F0aW9uOiAnQ291bmNpbCBIYWxsIG5lYXIgUm9tZScsXG4gICAgY29udGV4dDpcbiAgICAgICdCaXNob3BzIGxlYWQgbG9jYWwgY2h1cmNoZXMgKHNwaXJpdHVhbCBhdXRob3JpdHkpIEFORCBtYW5hZ2Ugd2VhbHRoeSBlc3RhdGVzIGFuZCB0b3ducyAodGVtcG9yYWwgYXV0aG9yaXR5KS4gQm90aCB0aGUgRW1wZXJvciBhbmQgdGhlIFBvcGUgY2xhaW0gdGhlIHJpZ2h0IG9mIGludmVzdGl0dXJlLiBTZWxlY3QgYW4gb3BlbmluZyBmcmFtZXdvcmsgY2xhdXNlIHRvIHNldCB0aGUgdG9uZSBmb3IgbmVnb3RpYXRpb25zLicsXG4gICAgY2FyZHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyMV9kdWFsX3dpdG5lc3MnLFxuICAgICAgICB0aXRsZTogJ0R1YWwtV2l0bmVzcyBBcHBvaW50bWVudCcsXG4gICAgICAgIGNhdGVnb3J5OiAnQmFsYW5jZWQgRnJhbWV3b3JrJyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnTG9jYWwgY2xlcmd5IG5vbWluYXRlIHRoZSBiaXNob3AgYnkgY2Fub25pY2FsIGVsZWN0aW9uIHdoaWxlIGFuIEltcGVyaWFsIGVudm95IG9ic2VydmVzIHBlYWNlZnVsbHkgdG8gY29uZmlybSBjaXZpYyBzdGFiaWxpdHkuJyxcbiAgICAgICAgZHJhZnRUZXh0OlxuICAgICAgICAgICdBcnRpY2xlIEk6IENhdGhlZHJhbCBjbGVyZ3kgc2hhbGwgY29uZHVjdCBhIGNhbm9uaWNhbCBlbGVjdGlvbiBmcmVlIGZyb20gc2ltb255LCB3aGlsZSBhbiBJbXBlcmlhbCByZXByZXNlbnRhdGl2ZSBhdHRlbmRzIGFzIGEgbGF3ZnVsIHdpdG5lc3MgdG8gZW5zdXJlIHBlYWNlZnVsIGdvdmVybmFuY2UuJyxcbiAgICAgICAgYmFzZURlbHRhczogeyBlbXBpcmU6IDYsIHBhcGFjeTogOCwgY29tbXVuZXM6IDQgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ0VzdGFibGlzaGVkIHBlYWNlZnVsIGpvaW50IG92ZXJzaWdodCB3aXRob3V0IHJveWFsIGludGltaWRhdGlvbi4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3IxX2ltcGVyaWFsX2RlY3JlZScsXG4gICAgICAgIHRpdGxlOiAnSW1wZXJpYWwgUHJlcm9nYXRpdmUgRGVjcmVlJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdQcm8tRW1waXJlJyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnVGhlIEVtcGVyb3IgYXBwb2ludHMgYmlzaG9wcyBkaXJlY3RseSB0byBndWFyYW50ZWUgbG95YWwgZmV1ZGFsIGhvbWFnZSBhY3Jvc3MgR2VybWFuIGFuZCBJdGFsaWFuIHByb3ZpbmNlcy4nLFxuICAgICAgICBkcmFmdFRleHQ6XG4gICAgICAgICAgJ0FydGljbGUgSTogQmVjYXVzZSBiaXNob3BzIGFkbWluaXN0ZXIgSW1wZXJpYWwgcmVnYWxpYSBhbmQgZXN0YXRlcywgdGhlIENyb3duIHJldGFpbnMgZGlyZWN0IGludmVzdGl0dXJlIG92ZXIgYWxsIHZhY2FudCBkaW9jZXNlcy4nLFxuICAgICAgICBiYXNlRGVsdGFzOiB7IGVtcGlyZTogMTYsIHBhcGFjeTogLTE4LCBjb21tdW5lczogLTYgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ0Zhdm9yZWQgSW1wZXJpYWwgY29udHJvbCwgc3RyYWluaW5nIFBhcGFsIHNwaXJpdHVhbCBpbmRlcGVuZGVuY2UuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyMV9wYXBhbF9pbmRlcGVuZGVuY2UnLFxuICAgICAgICB0aXRsZTogJ1N0cmljdCBQYXBhbCBJbmRlcGVuZGVuY2UnLFxuICAgICAgICBjYXRlZ29yeTogJ1Byby1QYXBhY3knLFxuICAgICAgICBzdW1tYXJ5OlxuICAgICAgICAgICdCYW5zIGFsbCByb3lhbCBwcmVzZW5jZSBhdCBjaHVyY2ggZWxlY3Rpb25zIGFuZCBzdHJpcHMgYmlzaG9wcyBvZiBJbXBlcmlhbCBlc3RhdGVzIHRvIGVuZCBzaW1vbnkgaW1tZWRpYXRlbHkuJyxcbiAgICAgICAgZHJhZnRUZXh0OlxuICAgICAgICAgICdBcnRpY2xlIEk6IExheSBydWxlcnMgYXJlIGJhcnJlZCBmcm9tIGludmVzdGl0dXJlIGNlcmVtb25pZXM7IGFsbCBkaW9jZXNlcyByZXR1cm4gdG8gcHVyZSBzcGlyaXR1YWwgYXV0aG9yaXR5IHVuZGVyIFBhcGFsIHN1cGVydmlzaW9uLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAtMTYsIHBhcGFjeTogMTYsIGNvbW11bmVzOiAyIH0sXG4gICAgICAgIHByZWNlZGVudE5vdGU6ICdQcm90ZWN0ZWQgY2h1cmNoIGF1dG9ub215LCB0aG91Z2ggSW1wZXJpYWwgbG9yZHMgcHJvdGVzdGVkIGxvc3QgY2l2aWMgdGllcy4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3IxX2NpdmljX3NhbmN0dWFyeScsXG4gICAgICAgIHRpdGxlOiAnQ2l2aWMgQ291bmNpbCBBcmJpdHJhdGlvbicsXG4gICAgICAgIGNhdGVnb3J5OiAnUHJvLUNvbW11bmVzJyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnQWxsb3dzIGxvY2FsIHRvd24gY29uc3VscyB0byBjby1zaWduIGJpc2hvcHJpYyBhcHBvaW50bWVudHMgc28gY2l0eSB0cmFkZSBhbmQgbG9jYWwgY291cnRzIHN0YXkgdW5kaXN0dXJiZWQuJyxcbiAgICAgICAgZHJhZnRUZXh0OlxuICAgICAgICAgICdBcnRpY2xlIEk6IFdoZW4gYSBiaXNob3ByaWMgc2l0cyB3aXRoaW4gYSBjaGFydGVyZWQgY29tbXVuZSwgZWxlY3RlZCBjaXRpemVucyBzaGFsbCBjZXJ0aWZ5IHRoYXQgdGhlIG5vbWluZWUgcmVzcGVjdHMgbXVuaWNpcGFsIHBlYWNlLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAtNCwgcGFwYWN5OiAyLCBjb21tdW5lczogMTUgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ0VsZXZhdGVkIEl0YWxpYW4gY2l0eS1zdGF0ZSB2b2ljZXMgYXQgdGhlIGNvbnN0aXR1dGlvbmFsIHRhYmxlLidcbiAgICAgIH1cbiAgICBdXG4gIH0sXG4gIHtcbiAgICByb3VuZE51bWJlcjogMixcbiAgICB5ZWFyOiAxMTE0LFxuICAgIHRpdGxlOiAnVGhlIExvbWJhcmQgQ2hhcnRlciBDcmlzaXMnLFxuICAgIGxvY2F0aW9uOiAnUGF2aWEgVHJlYXR5IENoYW1iZXInLFxuICAgIGNvbnRleHQ6XG4gICAgICAnUHJvc3Blcm91cyBub3J0aGVybiBJdGFsaWFuIGNvbW11bmVzIGFyZSByZWZ1c2luZyB0byBwYXkgb3ZlcmxhcHBpbmcgdGF4ZXMgdG8gYm90aCBJbXBlcmlhbCBnb3Zlcm5vcnMgYW5kIGxvY2FsIGJpc2hvcHMuIFdpdGhvdXQgZmFpciBjaXR5LXN0YXRlIGNoYXJ0ZXJzLCB0cmFkZSByb3V0ZXMgYWNyb3NzIHRoZSBBbHBzIGNvdWxkIGNsb3NlLicsXG4gICAgdW5sb2Nrc01lZGlhdGU6IHRydWUsXG4gICAgaW50cm9XaXphcmQ6IHtcbiAgICAgIGV5ZWJyb3c6ICdOZXcgRGlwbG9tYXRpYyBUb29sIFx1MDBCNyBSb3VuZCAyJyxcbiAgICAgIHRpdGxlOiAnU2h1dHRsZSBEaXBsb21hY3k6IFwiTWVkaWF0ZSBDb21wcm9taXNlXCInLFxuICAgICAgYm9keTogJ0luIHJlYWwtd29ybGQgbmVnb3RpYXRpb25zLCBhIG1lZGlhdG9yIGhvbGRzIHByaXZhdGUgc2lkZS1tZWV0aW5ncyAoXCJzaHV0dGxlIGRpcGxvbWFjeVwiKSB0byBzb2Z0ZW4gb2JqZWN0aW9ucyBiZWZvcmUgYSB2b3RlLicsXG4gICAgICB0aXA6ICdIb3cgaXQgd29ya3M6IE9uY2UgcGVyIHJvdW5kLCBhZnRlciBzZWxlY3RpbmcgYSBDbGF1c2UgQ2FyZCBvbiB0aGUgcGFyY2htZW50IHNjcm9sbCwgY2xpY2sgXCJNZWRpYXRlIENvbXByb21pc2UgKCs2KVwiIHRvIHNvZnRlbiB0aGUgaGFyc2hlc3QgbmVnYXRpdmUgcGVuYWx0eSBvbiB0aGF0IGNhcmQgYnkgKzYgdHJ1c3QhJ1xuICAgIH0sXG4gICAgY2FyZHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyMl9jb21tdW5lX2NoYXJ0ZXInLFxuICAgICAgICB0aXRsZTogJ0NvbW11bmUgVHJhZGUgQ2hhcnRlcicsXG4gICAgICAgIGNhdGVnb3J5OiAnQ2l2aWMgQ29tcHJvbWlzZScsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgJ0dyYW50cyBJdGFsaWFuIGNvbW11bmVzIHNlbGYtcnVsZSBvdmVyIG1hcmtldHMgYW5kIGJyaWRnZXMgaW4gcmV0dXJuIGZvciBhbiBhbm51YWwgcGVhY2UgdHJpYnV0ZSB0byB0aGUgQ3Jvd24uJyxcbiAgICAgICAgZHJhZnRUZXh0OlxuICAgICAgICAgICdBcnRpY2xlIElJOiBDaGFydGVyZWQgSXRhbGlhbiBjb21tdW5lcyBzaGFsbCBlbGVjdCB0aGVpciBvd24gY29uc3VscyBhbmQgY29sbGVjdCBmYWlyIG1hcmtldCBkdWVzLCByZW1pdHRpbmcgYSBmaXhlZCBhbm51YWwgY2l2aWMgZmVlIHJhdGhlciB0aGFuIGFyYml0cmFyeSB0YXhlcy4nLFxuICAgICAgICBiYXNlRGVsdGFzOiB7IGVtcGlyZTogMiwgcGFwYWN5OiA0LCBjb21tdW5lczogMTQgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ1NlY3VyZWQgbGVnYWwgY2hhcnRlcnMgZm9yIEl0YWxpYW4gY2l0eS1zdGF0ZXMgd2hpbGUgcHJlc2VydmluZyBJbXBlcmlhbCBkaWduaXR5LidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjJfaW1wZXJpYWxfdG9sbHMnLFxuICAgICAgICB0aXRsZTogJ0ltcGVyaWFsIEJyaWRnZSAmIFRvbGwgTGV2eScsXG4gICAgICAgIGNhdGVnb3J5OiAnUHJvLUVtcGlyZScsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgJ1Jlc3RvcmVzIGZ1bGwgQ3Jvd24gY29udHJvbCBvdmVyIHJpdmVyIHRvbGxzIGFuZCByb2FkIHRhcmlmZnMgdG8gZnVuZCBJbXBlcmlhbCBwZWFjZWtlZXBpbmcgZ2Fycmlzb25zLicsXG4gICAgICAgIGRyYWZ0VGV4dDpcbiAgICAgICAgICAnQXJ0aWNsZSBJSTogQWxsIGhpZ2h3YXlzLCBicmlkZ2VzLCBhbmQgcml2ZXIgY3Jvc3NpbmdzIHJlbWFpbiBJbXBlcmlhbCByZWdhbGlhLCB0YXhlZCBkaXJlY3RseSBieSBDcm93biB0cmVhc3VyZXJzLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAxNCwgcGFwYWN5OiAtNCwgY29tbXVuZXM6IC0xOCB9LFxuICAgICAgICBwcmVjZWRlbnROb3RlOiAnQm9vc3RlZCBJbXBlcmlhbCByZXZlbnVlIGF0IHRoZSBleHBlbnNlIG9mIExvbWJhcmQgbWVyY2hhbnQgdHJ1c3QuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyMl9wYXBhbF90cnVjZScsXG4gICAgICAgIHRpdGxlOiAnUGFwYWwgUGVhY2Ugb2YgTWFya2V0cycsXG4gICAgICAgIGNhdGVnb3J5OiAnUHJvLVBhcGFjeScsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgJ1BsYWNlcyBtZXJjaGFudCBmYWlycyB1bmRlciBjaHVyY2ggc2FuY3R1YXJ5IGxhdywgZm9yYmlkZGluZyBhcm1lZCBzZWl6dXJlIG9mIGdvb2RzIGR1cmluZyBkaW9jZXNhbiBkaXNwdXRlcy4nLFxuICAgICAgICBkcmFmdFRleHQ6XG4gICAgICAgICAgJ0FydGljbGUgSUk6IFVuZGVyIGNhbm9uaWNhbCB0cnVjZSwgbmVpdGhlciBJbXBlcmlhbCBiYWlsaWZmcyBub3IgbG9jYWwgYmFyb25zIG1heSBzZWl6ZSBjb21tdW5lIHRyYWRlIGNhcmF2YW5zIGR1cmluZyB1bnJlc29sdmVkIGludmVzdGl0dXJlIHRhbGtzLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAtMTAsIHBhcGFjeTogMTIsIGNvbW11bmVzOiAxMCB9LFxuICAgICAgICBwcmVjZWRlbnROb3RlOiAnVXNlZCBjaHVyY2ggbGF3IHRvIHByb3RlY3QgY2l2aWxpYW4gY29tbWVyY2UgZHVyaW5nIHBvbGl0aWNhbCBkaXNwdXRlcy4nXG4gICAgICB9XG4gICAgXVxuICB9LFxuICB7XG4gICAgcm91bmROdW1iZXI6IDMsXG4gICAgeWVhcjogMTExOCxcbiAgICB0aXRsZTogJ1RoZSBSaW5nLCBTdGFmZiAmIFNjZXB0ZXIgQnJlYWt0aHJvdWdoJyxcbiAgICBsb2NhdGlvbjogJ1N0cmFzYm91cmcgTGVnYWwgQXNzZW1ibHknLFxuICAgIGNvbnRleHQ6XG4gICAgICAnTGVnYWwgc2Nob2xhcnMgcHJvcG9zZSBhIGJvbGQgY29uc3RpdHV0aW9uYWwgYnJlYWt0aHJvdWdoOiBzZXBhcmF0ZSBhIGJpc2hvcFx1MjAxOXMgc3Bpcml0dWFsIGF1dGhvcml0eSAocmluZyBhbmQgY3Jvc2llcikgZnJvbSB0aGVpciBlYXJ0aGx5IHRlbXBvcmFsIGF1dGhvcml0eSAobGFuZHMgYW5kIGNvdXJ0cykuIE5vdyB5b3UgY2FuIHJlZGxpbmUgc3BlY2lmaWMgc3ViLXRlcm1zIGJlZm9yZSBzZWFsaW5nIScsXG4gICAgdW5sb2Nrc1JlZGxpbmU6IHRydWUsXG4gICAgaW50cm9XaXphcmQ6IHtcbiAgICAgIGV5ZWJyb3c6ICdSZWFsLVdvcmxkIExlZ2FsIFdvcmtmbG93IFx1MDBCNyBSb3VuZCAzJyxcbiAgICAgIHRpdGxlOiAnQ29udHJhY3QgUmVkbGluaW5nICYgQW1lbmRtZW50cyBVbmxvY2tlZCEnLFxuICAgICAgYm9keTogJ1JlYWwgdHJlYXR5IGxhd3llcnMgcmFyZWx5IGFjY2VwdCBhIGRyYWZ0IGFzLWlzLiBUaGV5IFwicmVkbGluZVwiIChlZGl0KSBzcGVjaWZpYyBzdWItY2xhdXNlcyB0byBiYWxhbmNlIGNvbXBldGluZyBkZW1hbmRzIGJlZm9yZSBhbnlvbmUgc2lnbnMuJyxcbiAgICAgIHRpcDogJ0hvdyBpdCB3b3JrczogUGljayBhIENsYXVzZSBDYXJkIGJlbG93LCB0aGVuIHRvZ2dsZSBvbmUgb2YgdGhlIFJlZGxpbmUgQW1lbmRtZW50IG9wdGlvbnMgb24gdGhlIHBhcmNobWVudCBzY3JvbGwgdG8gZmluZS10dW5lIHRoZSBmYWN0aW9uIGJhbGFuY2UgYmVmb3JlIHN0YW1waW5nIHRoZSB3YXggc2VhbHMhJ1xuICAgIH0sXG4gICAgY2FyZHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyM19yaW5nX3N0YWZmX3NwbGl0JyxcbiAgICAgICAgdGl0bGU6ICdSaW5nICYgU3RhZmYgU3BsaXQnLFxuICAgICAgICBjYXRlZ29yeTogJ0NvbnN0aXR1dGlvbmFsIENvcmUnLFxuICAgICAgICBzdW1tYXJ5OlxuICAgICAgICAgICdUaGUgUG9wZSBncmFudHMgc3Bpcml0dWFsIGF1dGhvcml0eSB3aXRoIHRoZSByaW5nIGFuZCBjcm9zaWVyOyB0aGUgRW1wZXJvciBncmFudHMgZWFydGhseSBsYW5kcyB3aXRoIGEgcm95YWwgc2NlcHRlci4nLFxuICAgICAgICBkcmFmdFRleHQ6XG4gICAgICAgICAgJ0FydGljbGUgSUlJOiBJbnZlc3RpdHVyZSBpcyBoZXJlYnkgZGl2aWRlZFx1MjAxNHNwaXJpdHVhbCBvZmZpY2UgaXMgYmVzdG93ZWQgc29sZWx5IGJ5IHJpbmcgYW5kIGNyb3NpZXIsIHdoaWxlIHRlbXBvcmFsIHJlZ2FsaWEgYXJlIGNvbmZlcnJlZCBieSB0aGUgSW1wZXJpYWwgc2NlcHRlci4nLFxuICAgICAgICBiYXNlRGVsdGFzOiB7IGVtcGlyZTogNiwgcGFwYWN5OiAxMCwgY29tbXVuZXM6IDIgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ0NyZWF0ZWQgdGhlIGZhbW91cyBzZXBhcmF0aW9uIGJldHdlZW4gc3Bpcml0dWFsIHN5bWJvbHMgYW5kIHNlY3VsYXIgcG93ZXIuJyxcbiAgICAgICAgcmVkbGluZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX3N0YW5kYXJkX3NwbGl0JyxcbiAgICAgICAgICAgIGxhYmVsOiAnU3RhbmRhcmQgU3BsaXQgKEJhbGFuY2VkKScsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdLZWVwIGJhbGFuY2VkIHJpbmcvc3RhZmYgdnMuIHNjZXB0ZXIgd29yZGluZy4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogMCwgcGFwYWN5OiAwLCBjb21tdW5lczogMCB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX3NjZXB0ZXJfZmlyc3QnLFxuICAgICAgICAgICAgbGFiZWw6ICdSZWRsaW5lOiBTY2VwdGVyIEJlZm9yZSBDb25zZWNyYXRpb24nLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnQmlzaG9wcyBzd2VhciBmZXVkYWwgaG9tYWdlIGluIEdlcm1hbnkgZmlyc3QgKCs4IEVtcGlyZSwgLTYgUGFwYWN5KS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogOCwgcGFwYWN5OiAtNiwgY29tbXVuZXM6IDAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdybF9jaXZpY193aXRuZXNzJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUmVkbGluZTogSW5jbHVkZSBDb21tdW5lIFdpdG5lc3NlcycsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdDaXR5IGNvbnN1bHMgd2l0bmVzcyBJdGFsaWFuIHJlZ2FsaWEgb2F0aHMgKC0zIEVtcGlyZSwgKzIgUGFwYWN5LCArOCBDb21tdW5lcykuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IC0zLCBwYXBhY3k6IDIsIGNvbW11bmVzOiA4IH1cbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjNfc2NlcHRlcl9jZXJlbW9ueScsXG4gICAgICAgIHRpdGxlOiAnSW1wZXJpYWwgU2NlcHRlciBDZXJlbW9ueScsXG4gICAgICAgIGNhdGVnb3J5OiAnVGVtcG9yYWwgRm9jdXMnLFxuICAgICAgICBzdW1tYXJ5OlxuICAgICAgICAgICdFbXBoYXNpemVzIGEgZ3JhbmQgcHVibGljIGNlcmVtb255IHdoZXJlIGJpc2hvcHMgcmVjZWl2ZSBjaXZpYyBsYW5kcyBieSB0b3VjaGluZyB0aGUgRW1wZXJvclx1MjAxOXMgc2NlcHRlci4nLFxuICAgICAgICBkcmFmdFRleHQ6XG4gICAgICAgICAgJ0FydGljbGUgSUlJOiBFdmVyeSBiaXNob3AgbWFuYWdpbmcgZm9ydGlmaWVkIHRvd25zIHNoYWxsIHJlY2VpdmUgdGVtcG9yYWwgYXV0aG9yaXR5IGJ5IHRvdWNoaW5nIHRoZSByb3lhbCBzY2VwdGVyIGluIG9wZW4gY291cnQuJyxcbiAgICAgICAgYmFzZURlbHRhczogeyBlbXBpcmU6IDE0LCBwYXBhY3k6IC04LCBjb21tdW5lczogLTIgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ0Zvcm1hbGl6ZWQgY2l2aWMgbG95YWx0eSBvYXRocyB0aHJvdWdoIHRoZSBzZWN1bGFyIHNjZXB0ZXIuJyxcbiAgICAgICAgcmVkbGluZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX3N0cmljdF9ob21hZ2UnLFxuICAgICAgICAgICAgbGFiZWw6ICdTdHJpY3QgRmV1ZGFsIEhvbWFnZScsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdGdWxsIG1pbGl0YXJ5ICYgdGF4IG9ibGlnYXRpb25zIHRvIHRoZSBDcm93bi4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogMCwgcGFwYWN5OiAwLCBjb21tdW5lczogMCB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX29hdGhfbGltaXRzJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUmVkbGluZTogRXhjbHVkZSBTcGlyaXR1YWwgRHV0aWVzJyxcbiAgICAgICAgICAgIHNob3J0RGVzYzogJ0NsYXJpZmllcyB0aGUgc2NlcHRlciBuZXZlciBncmFudHMgY2h1cmNoIGF1dGhvcml0eSAoLTUgRW1waXJlLCArMTAgUGFwYWN5KS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogLTUsIHBhcGFjeTogMTAsIGNvbW11bmVzOiAyIH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfZXhlbXB0X3Rvd25zJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUmVkbGluZTogRXhlbXB0IEZyZWUgQ29tbXVuZXMnLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnUHJvdGVjdHMgY2hhcnRlcmVkIHRvd25zIGZyb20gbmV3IGZldWRhbCBsZXZpZXMgKC00IEVtcGlyZSwgKzEwIENvbW11bmVzKS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogLTQsIHBhcGFjeTogMCwgY29tbXVuZXM6IDEwIH1cbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjNfYW50aV9zaW1vbnknLFxuICAgICAgICB0aXRsZTogJ0FudGktU2ltb255IEF1ZGl0IENoYXJ0ZXInLFxuICAgICAgICBjYXRlZ29yeTogJ1JlZm9ybSBGb2N1cycsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgJ0NyZWF0ZXMgdHJhbnNwYXJlbnQgcHVibGljIGxlZGdlcnMgc28gbmVpdGhlciBub2JsZXMgbm9yIG1lcmNoYW50cyBjYW4gc2VjcmV0bHkgYnV5IGJpc2hvcHJpY3MuJyxcbiAgICAgICAgZHJhZnRUZXh0OlxuICAgICAgICAgICdBcnRpY2xlIElJSTogQW55IHBheW1lbnQgb2ZmZXJlZCBmb3IgYSBzcGlyaXR1YWwgb2ZmaWNlIGNvbnN0aXR1dGVzIHNpbW9ueSBhbmQgdm9pZHMgdGhlIGVsZWN0aW9uIGltbWVkaWF0ZWx5LicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAtNiwgcGFwYWN5OiAxNCwgY29tbXVuZXM6IDYgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ091dGxhd2VkIGJyaWJlcnkgaW4gcHVibGljLXJlbGlnaW91cyBhcHBvaW50bWVudHMgdmlhIG9wZW4gYXVkaXRzLicsXG4gICAgICAgIHJlZGxpbmVzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdybF9jaHVyY2hfYXVkaXQnLFxuICAgICAgICAgICAgbGFiZWw6ICdQYXBhbC1MZWQgQXVkaXRzJyxcbiAgICAgICAgICAgIHNob3J0RGVzYzogJ0NodXJjaCBpbnNwZWN0b3JzIGVuZm9yY2UgYW50aS1zaW1vbnkgcnVsZXMuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IDAsIHBhcGFjeTogMCwgY29tbXVuZXM6IDAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdybF9qb2ludF90cmlidW5hbCcsXG4gICAgICAgICAgICBsYWJlbDogJ1JlZGxpbmU6IEpvaW50IEltcGVyaWFsLVBhcGFsIFRyaWJ1bmFsJyxcbiAgICAgICAgICAgIHNob3J0RGVzYzogJ0JvdGggc2lkZXMgc2hhcmUgYXVkaXQgb3ZlcnNpZ2h0ICgrMTAgRW1waXJlLCAtNCBQYXBhY3ksICsyIENvbW11bmVzKS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogMTAsIHBhcGFjeTogLTQsIGNvbW11bmVzOiAyIH1cbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH1cbiAgICBdXG4gIH0sXG4gIHtcbiAgICByb3VuZE51bWJlcjogNCxcbiAgICB5ZWFyOiAxMTIwLFxuICAgIHRpdGxlOiAnQ3Jpc2lzOiBUaGUgQ29udGVzdGVkIEJpc2hvcHJpYyBvZiBNaWxhbicsXG4gICAgbG9jYXRpb246ICdXb3JtcyBQcmVwYXJhdG9yeSBTeW5vZCcsXG4gICAgY29udGV4dDpcbiAgICAgICdBIHN1ZGRlbiBkZWFkbG9jayBlcnVwdHMhIFR3byByaXZhbCBjYW5kaWRhdGVzIGNsYWltIHRoZSB3ZWFsdGh5IGFyY2hiaXNob3ByaWMgb2YgTWlsYW4uIEltcGVyaWFsIGVudm95cyB0aHJlYXRlbiB0byB3YWxrIG91dCwgUGFwYWwgbGVnYXRlcyBkZW1hbmQgaW1tZWRpYXRlIGFubnVsbWVudCwgYW5kIE1pbGFuZXNlIGNpdGl6ZW5zIGJhcnJpY2FkZSB0aGUgY2F0aGVkcmFsIHNxdWFyZS4nLFxuICAgIHVubG9ja3NSZWRsaW5lOiB0cnVlLFxuICAgIHVubG9ja3NNZWRpYXRlOiB0cnVlLFxuICAgIGNyaXNpczoge1xuICAgICAgaWQ6ICdjcmlzaXNfbWlsYW4nLFxuICAgICAgdGl0bGU6ICdEaXBsb21hdGljIENyaXNpczogQ29udGVzdGVkIEVsZWN0aW9uIGluIE1pbGFuIScsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1RlbnNpb25zIHNwaWtlIGFjcm9zcyBFdXJvcGUgYmVmb3JlIHRhbGtzIGNhbiByZXN1bWU6IEVtcGlyZSAtNiwgUGFwYWN5IC02LCBDb21tdW5lcyAtNi4gVXNlIFJlZGxpbmluZyBhbmQgU2h1dHRsZSBNZWRpYXRpb24gdG8gcmVzdG9yZSBDb2FsaXRpb24gTGVnaXRpbWFjeSEnLFxuICAgICAgaW1tZWRpYXRlRGVsdGFzOiB7IGVtcGlyZTogLTYsIHBhcGFjeTogLTYsIGNvbW11bmVzOiAtNiB9LFxuICAgICAgbGVzc29uVGlwOlxuICAgICAgICAnSW4gcmVhbCBkaXBsb21hY3ksIHVuZXhwZWN0ZWQgbG9jYWwgY3Jpc2VzIHRlc3Qgd2hldGhlciB0cmVhdHkgcHJpbmNpcGxlcyBhY3R1YWxseSB3b3JrIHVuZGVyIHByZXNzdXJlLidcbiAgICB9LFxuICAgIGludHJvV2l6YXJkOiB7XG4gICAgICBleWVicm93OiAnQ3Jpc2lzIE1hbmFnZW1lbnQgXHUwMEI3IFJvdW5kIDQnLFxuICAgICAgdGl0bGU6ICdTdWRkZW4gQ3Jpc2lzICYgUHJlY2VkZW50IFRyYWNraW5nJyxcbiAgICAgIGJvZHk6ICdBIHN1ZGRlbiBkaXNwdXRlIGluIE1pbGFuIGp1c3Qgc2hvb2sgdHJ1c3Qgb24gYWxsIHNpZGVzICgtNiBlYWNoKS4gWW91IGNhbiBvcGVuIHRoZSBcIlByZWNlZGVudHNcIiBsZWRnZXIgaW4gdGhlIHRvcCBiYXIgYW55dGltZSB0byByZXZpZXcgdGhlIGNsYXVzZXMgeW91IGFscmVhZHkgcmF0aWZpZWQuJyxcbiAgICAgIHRpcDogJ1dhdGNoIGFueSBmYWN0aW9uIG1ldGVyIGJlbG93IDMwIChwdWxzaW5nIHJlZCkhIFVzZSBib3RoIFJlZGxpbmUgQW1lbmRtZW50cyBhbmQgTWVkaWF0ZSBDb21wcm9taXNlIHRvZ2V0aGVyIHRvIHJlc2N1ZSBhIHN0cmFpbmVkIGZhY3Rpb24uJ1xuICAgIH0sXG4gICAgY2FyZHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyNF9yZWdpb25hbF9ydWxlJyxcbiAgICAgICAgdGl0bGU6ICdSZWdpb25hbCBUaW1lbGluZSBDb21wcm9taXNlJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdIaXN0b3JpYyBQcmVjZWRlbnQnLFxuICAgICAgICBzdW1tYXJ5OlxuICAgICAgICAgICdJbiBHZXJtYW55LCBJbXBlcmlhbCBob21hZ2UgY29tZXMgYmVmb3JlIGNvbnNlY3JhdGlvbjsgaW4gSXRhbHksIHNwaXJpdHVhbCBjb25zZWNyYXRpb24gY29tZXMgZmlyc3QsIHdpdGggaG9tYWdlIHdpdGhpbiBzaXggbW9udGhzLicsXG4gICAgICAgIGRyYWZ0VGV4dDpcbiAgICAgICAgICAnQXJ0aWNsZSBJVjogUmVjb2duaXppbmcgcmVnaW9uYWwgbGF3LCBHZXJtYW4gYmlzaG9wcyBzaGFsbCByZWNlaXZlIHRoZSBzY2VwdGVyIGJlZm9yZSBjb25zZWNyYXRpb24sIHdoZXJlYXMgSXRhbGlhbiBiaXNob3BzIHNoYWxsIGJlIGNvbnNlY3JhdGVkIGZyZWVseSBmaXJzdCBhbmQgcmVjZWl2ZSByZWdhbGlhIHdpdGhpbiBzaXggbW9udGhzLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiA4LCBwYXBhY3k6IDgsIGNvbW11bmVzOiA2IH0sXG4gICAgICAgIHByZWNlZGVudE5vdGU6ICdNaXJyb3JlZCB0aGUgcmVhbCBDb25jb3JkYXRcdTIwMTlzIGNsZXZlciBHZXJtYW55LXZzLUl0YWx5IHJlZ2lvbmFsIHJ1bGUhJyxcbiAgICAgICAgcmVkbGluZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX3NpeF9tb250aHMnLFxuICAgICAgICAgICAgbGFiZWw6ICc2LU1vbnRoIEl0YWxpYW4gV2luZG93IChCYWxhbmNlZCknLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnU3RhbmRhcmQgcmVnaW9uYWwgY29tcHJvbWlzZS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogMCwgcGFwYWN5OiAwLCBjb21tdW5lczogMCB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX21pbGFuX2NoYXJ0ZXInLFxuICAgICAgICAgICAgbGFiZWw6ICdSZWRsaW5lOiBHdWFyYW50ZWUgTWlsYW5cdTIwMTlzIE11bmljaXBhbCBDb3VydHMnLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnUmVhc3N1cmVzIG5vcnRoZXJuIEl0YWxpYW4gY2l0aWVzICgtNCBFbXBpcmUsICsxMCBDb21tdW5lcykuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IC00LCBwYXBhY3k6IDAsIGNvbW11bmVzOiAxMCB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX2ltcGVyaWFsX2FwcGVhbCcsXG4gICAgICAgICAgICBsYWJlbDogJ1JlZGxpbmU6IENyb3duIFRpZS1CcmVha2VyIGluIERpc3B1dGVkIFZvdGVzJyxcbiAgICAgICAgICAgIHNob3J0RGVzYzogJ0VtcGVyb3IgYWR2aXNlcyB3aGVuIEdlcm1hbiBjbGVyZ3kgdGllICgrOCBFbXBpcmUsIC01IFBhcGFjeSkuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IDgsIHBhcGFjeTogLTUsIGNvbW11bmVzOiAwIH1cbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjRfbmV3X2VsZWN0aW9uJyxcbiAgICAgICAgdGl0bGU6ICdTdXBlcnZpc2VkIFJlLUVsZWN0aW9uIGluIE1pbGFuJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdDaXZpYyAmIFBhcGFsJyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnTnVsbGlmaWVzIGJvdGggZGlzcHV0ZWQgY2xhaW1zIGFuZCBob2xkcyBhIGZyZXNoIGNhbm9uaWNhbCBlbGVjdGlvbiB3aXRuZXNzZWQgYnkgUGFwYWwgbGVnYXRlcyBhbmQgY2l0eSBjb25zdWxzLicsXG4gICAgICAgIGRyYWZ0VGV4dDpcbiAgICAgICAgICAnQXJ0aWNsZSBJVjogQm90aCBjb250ZXN0ZWQgYXBwb2ludG1lbnRzIGluIE1pbGFuIGFyZSBhbm51bGxlZDsgbG9jYWwgY2xlcmd5IHNoYWxsIGhvbGQgYSB0cmFuc3BhcmVudCBjYW5vbmljYWwgZWxlY3Rpb24gcHJvdGVjdGVkIGJ5IGNvbW11bmUgcGVhY2VrZWVwZXJzLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAtNCwgcGFwYWN5OiAxMiwgY29tbXVuZXM6IDEwIH0sXG4gICAgICAgIHByZWNlZGVudE5vdGU6ICdVcGhlbGQgdHJhbnNwYXJlbnQgZWxlY3Rpb25zIG92ZXIgZmFjdGlvbmFsIGRlYWRsb2NrLicsXG4gICAgICAgIHJlZGxpbmVzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdybF9vcGVuX2JhbGxvdCcsXG4gICAgICAgICAgICBsYWJlbDogJ1B1cmUgQ2xlcmd5ICYgQ2l2aWMgVm90ZScsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdTdHJvbmdlc3QgYm9vc3QgZm9yIFBhcGFjeSBhbmQgQ29tbXVuZXMuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IDAsIHBhcGFjeTogMCwgY29tbXVuZXM6IDAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdybF9pbXBlcmlhbF9zYWZlY29uZHVjdCcsXG4gICAgICAgICAgICBsYWJlbDogJ1JlZGxpbmU6IEltcGVyaWFsIFNhZmUtQ29uZHVjdCBHdWFyYW50ZWUnLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnSG9ub3JzIEltcGVyaWFsIHBlYWNla2VlcGluZyBhdXRob3JpdHkgKCsxMCBFbXBpcmUsIC0zIFBhcGFjeSwgLTIgQ29tbXVuZXMpLicsXG4gICAgICAgICAgICBkZWx0YXM6IHsgZW1waXJlOiAxMCwgcGFwYWN5OiAtMywgY29tbXVuZXM6IC0yIH1cbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjRfY29yb25hdGlvbl9wbGVkZ2UnLFxuICAgICAgICB0aXRsZTogJ0ltcGVyaWFsIENvcm9uYXRpb24gJiBQZWFjZSBQbGVkZ2UnLFxuICAgICAgICBjYXRlZ29yeTogJ0Nyb3duICYgUGFwYWN5JyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnQWZmaXJtcyB0aGUgUG9wZVx1MjAxOXMgc29sZSByaWdodCB0byBjcm93biB0aGUgRW1wZXJvciBpbiBSb21lIHdoaWxlIHRoZSBFbXBlcm9yIHZvd3MgdG8gZGVmZW5kIGNodXJjaCBhbmQgY2l0eSBwZWFjZS4nLFxuICAgICAgICBkcmFmdFRleHQ6XG4gICAgICAgICAgJ0FydGljbGUgSVY6IFRoZSBQYXBhY3kgZ3VhcmFudGVlcyB0cmFkaXRpb25hbCBJbXBlcmlhbCBjb3JvbmF0aW9uIHJpdGVzIGluIFJvbWUgaW4gZXhjaGFuZ2UgZm9yIGFuIEltcGVyaWFsIG9hdGggZGVmZW5kaW5nIGNodXJjaCBwcm9wZXJ0eSBhbmQgbGF3ZnVsIHRyYWRlLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAxMiwgcGFwYWN5OiA2LCBjb21tdW5lczogLTIgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ0xpbmtlZCBJbXBlcmlhbCBjb3JvbmF0aW9uIGxlZ2l0aW1hY3kgdG8gcGVhY2VmdWwgbGVnYWwgY29uZHVjdC4nLFxuICAgICAgICByZWRsaW5lczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfcm9tZV9jZXJlbW9ueScsXG4gICAgICAgICAgICBsYWJlbDogJ1N0YW5kYXJkIENvcm9uYXRpb24gUGFjdCcsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdGb2N1c2VzIG9uIENyb3duLVBhcGFjeSByZWNvbmNpbGlhdGlvbi4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogMCwgcGFwYWN5OiAwLCBjb21tdW5lczogMCB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX2NvbW11bmVfZ3VhcmFudGVlJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUmVkbGluZTogQWRkIE5vbi1JbnRlcmZlcmVuY2UgQ2xhdXNlIGZvciBDaXRpZXMnLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnUHJvdGVjdHMgY29tbXVuZSBjaGFydGVycyBkdXJpbmcgSW1wZXJpYWwgbWFyY2hlcyAoLTQgRW1waXJlLCArMTAgQ29tbXVuZXMpLicsXG4gICAgICAgICAgICBkZWx0YXM6IHsgZW1waXJlOiAtNCwgcGFwYWN5OiAwLCBjb21tdW5lczogMTAgfVxuICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgICAgfVxuICAgIF1cbiAgfSxcbiAge1xuICAgIHJvdW5kTnVtYmVyOiA1LFxuICAgIHllYXI6IDExMjIsXG4gICAgdGl0bGU6ICdGaW5hbCBSYXRpZmljYXRpb246IFRoZSBDb25jb3JkYXQgb2YgV29ybXMnLFxuICAgIGxvY2F0aW9uOiAnSW1wZXJpYWwgRGlldCBvZiBXb3JtcycsXG4gICAgY29udGV4dDpcbiAgICAgICdBbGwgZXllcyBhY3Jvc3MgRXVyb3BlIHR1cm4gdG8gdGhlIHBhcmNobWVudCB0YWJsZSBhdCBXb3Jtcy4gRHJhZnQgdGhlIGZpbmFsIENvbnN0aXR1dGlvbmFsIEd1YXJhbnRlZSB0byBiaW5kIGFsbCBwcmV2aW91cyBwcmVjZWRlbnRzIHRvZ2V0aGVyIGFuZCBzZWFsIHRoZSAxMTIyIENvbmNvcmRhdCBvZiBXb3JtcyEnLFxuICAgIHVubG9ja3NSZWRsaW5lOiB0cnVlLFxuICAgIHVubG9ja3NNZWRpYXRlOiB0cnVlLFxuICAgIGludHJvV2l6YXJkOiB7XG4gICAgICBleWVicm93OiAnRmluYWwgUm91bmQgXHUwMEI3IFllYXIgMTEyMicsXG4gICAgICB0aXRsZTogJ0ZpbmFsIENvbnN0aXR1dGlvbmFsIFJhdGlmaWNhdGlvbicsXG4gICAgICBib2R5OiAnVGhpcyBmaW5hbCBjbGF1c2UgY29tcGxldGVzIHRoZSBDb25jb3JkYXQgb2YgV29ybXMuIE9uY2UgYWxsIHRocmVlIHdheCBzZWFscyBhcmUgc3RhbXBlZCwgeW91IHdpbGwgc2VlIHlvdXIgZnVsbCBUcmVhdHkgU3VtbWFyeSwgUHJlY2VkZW50IExlZGdlciwgYW5kIGEgSGlzdG9yaWNhbCBDb21wYXJpc29uIHdpdGggdGhlIHJlYWwgMTEyMiB0cmVhdHkuJyxcbiAgICAgIHRpcDogJ1RpcDogQ2hlY2sgd2hpY2ggZmFjdGlvbiBjdXJyZW50bHkgaGFzIHRoZSBsb3dlc3QgbGVnaXRpbWFjeSBhbmQgdXNlIFJlZGxpbmluZyArIE1lZGlhdGlvbiB0byBicmluZyBhbGwgdGhyZWUgc2lkZXMgaW50byBoYXJtb255ISdcbiAgICB9LFxuICAgIGNhcmRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncjVfZ3JhbmRfY29uY29yZGF0JyxcbiAgICAgICAgdGl0bGU6ICdUaGUgR3JhbmQgQ29uY29yZGF0IG9mIFdvcm1zJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdIaXN0b3JpYyBTZXR0bGVtZW50JyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnUGVybWFuZW50bHkgc2VwYXJhdGVzIHNwaXJpdHVhbCBpbnZlc3RpdHVyZSAocmluZyAmIGNyb3NpZXIpIGZyb20gdGVtcG9yYWwgcmVnYWxpYSAoc2NlcHRlcikgd2hpbGUgZW5zaHJpbmluZyBjaXR5LXN0YXRlIGNoYXJ0ZXJzLicsXG4gICAgICAgIGRyYWZ0VGV4dDpcbiAgICAgICAgICAnRmluYWwgQXJ0aWNsZSBWOiBGb3IgdGhlIGxhc3RpbmcgcGVhY2Ugb2YgQ2hyaXN0ZW5kb20sIHRoZSBDcm93biBzdXJyZW5kZXJzIGludmVzdGl0dXJlIGJ5IHJpbmcgYW5kIGNyb3NpZXIsIHRoZSBQYXBhY3kgcmVzcGVjdHMgbGF3ZnVsIHNjZXB0ZXIgaG9tYWdlIGZvciB0ZW1wb3JhbCByZWdhbGlhLCBhbmQgY2hhcnRlcmVkIGNvbW11bmVzIHJldGFpbiB0aGVpciBjaXZpYyBsaWJlcnRpZXMuJyxcbiAgICAgICAgYmFzZURlbHRhczogeyBlbXBpcmU6IDEwLCBwYXBhY3k6IDEwLCBjb21tdW5lczogOCB9LFxuICAgICAgICBwcmVjZWRlbnROb3RlOiAnUmF0aWZpZWQgYSBiYWxhbmNlZCB0cmktcGFydHkgY29uc3RpdHV0aW9uYWwgc2V0dGxlbWVudCBhdCBXb3Jtcy4nLFxuICAgICAgICByZWRsaW5lczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfYmFsYW5jZWRfd29ybXMnLFxuICAgICAgICAgICAgbGFiZWw6ICdCYWxhbmNlZCBUcmktU2VhbCBUZXh0JyxcbiAgICAgICAgICAgIHNob3J0RGVzYzogJ0V2ZW4gY29uc3RpdHV0aW9uYWwgcmVjb2duaXRpb24gZm9yIGFsbCB0aHJlZSBwYXJ0aWVzLicsXG4gICAgICAgICAgICBkZWx0YXM6IHsgZW1waXJlOiAwLCBwYXBhY3k6IDAsIGNvbW11bmVzOiAwIH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfY3Jvd25fZGlnbml0eScsXG4gICAgICAgICAgICBsYWJlbDogJ1JlZGxpbmU6IEVtcGhhc2l6ZSBJbXBlcmlhbCBDb3JvbmF0aW9uIEhvbm9ycycsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdTdHJlbmd0aGVucyBJbXBlcmlhbCB0cnVzdCAoKzcgRW1waXJlLCAtMyBQYXBhY3ksIC0yIENvbW11bmVzKS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogNywgcGFwYWN5OiAtMywgY29tbXVuZXM6IC0yIH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfcGFwYWxfcHJpbWFjeScsXG4gICAgICAgICAgICBsYWJlbDogJ1JlZGxpbmU6IEVtcGhhc2l6ZSBGcmVlIENhbm9uaWNhbCBFbGVjdGlvbnMnLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnU3RyZW5ndGhlbnMgUGFwYWwgdHJ1c3QgKC0zIEVtcGlyZSwgKzcgUGFwYWN5LCAtMiBDb21tdW5lcykuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IC0zLCBwYXBhY3k6IDcsIGNvbW11bmVzOiAtMiB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX2NpdmljX2xpYmVydHknLFxuICAgICAgICAgICAgbGFiZWw6ICdSZWRsaW5lOiBFbnRyZW5jaCBDb21tdW5lIFNlbGYtR292ZXJuYW5jZScsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdTdHJlbmd0aGVucyBDb21tdW5lcyB0cnVzdCAoLTMgRW1waXJlLCAtMiBQYXBhY3ksICs5IENvbW11bmVzKS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogLTMsIHBhcGFjeTogLTIsIGNvbW11bmVzOiA5IH1cbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjVfaW1wZXJpYWxfcGVhY2UnLFxuICAgICAgICB0aXRsZTogJ0ltcGVyaWFsIFBlYWNlICYgUmVnYWxpYSBBY3QnLFxuICAgICAgICBjYXRlZ29yeTogJ0Nyb3duLUxlZCBQZWFjZScsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgJ1NlY3VyZXMgSW1wZXJpYWwgYXV0aG9yaXR5IG92ZXIgR2VybWFuIGFuZCBJdGFsaWFuIGVzdGF0ZXMgd2hpbGUgZ3JhbnRpbmcgYW1uZXN0eSB0byByZWZvcm0gYmlzaG9wcy4nLFxuICAgICAgICBkcmFmdFRleHQ6XG4gICAgICAgICAgJ0ZpbmFsIEFydGljbGUgVjogQWxsIHNlaXplZCBjaHVyY2ggZXN0YXRlcyBhcmUgcmVzdG9yZWQgdW5kZXIgSW1wZXJpYWwgcHJvdGVjdGlvbiwgYW5kIGJpc2hvcHMgc3dlYXIgY2l2aWMgbG95YWx0eSBieSBzY2VwdGVyLicsXG4gICAgICAgIGJhc2VEZWx0YXM6IHsgZW1waXJlOiAxNSwgcGFwYWN5OiAyLCBjb21tdW5lczogLTQgfSxcbiAgICAgICAgcHJlY2VkZW50Tm90ZTogJ1ByaW9yaXRpemVkIHN0cm9uZyBJbXBlcmlhbCBhZG1pbmlzdHJhdGlvbiB3aXRoIGxpbWl0ZWQgY2l2aWMgZ3VhcmFudGVlcy4nLFxuICAgICAgICByZWRsaW5lczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfY3Jvd25fYmFzZScsXG4gICAgICAgICAgICBsYWJlbDogJ1N0YW5kYXJkIEltcGVyaWFsIFRleHQnLFxuICAgICAgICAgICAgc2hvcnREZXNjOiAnTWF4aW1pemVzIENyb3duIGxlZ2l0aW1hY3kuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IDAsIHBhcGFjeTogMCwgY29tbXVuZXM6IDAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdybF9hZGRfY2hhcnRlcl9yaWRlcicsXG4gICAgICAgICAgICBsYWJlbDogJ1JlZGxpbmU6IEF0dGFjaCBNdW5pY2lwYWwgQ2hhcnRlciBSaWRlcicsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdQcm90ZWN0cyBJdGFsaWFuIHRvd25zIGZyb20gc3VkZGVuIHRheGVzICgtNSBFbXBpcmUsICsxMSBDb21tdW5lcykuJyxcbiAgICAgICAgICAgIGRlbHRhczogeyBlbXBpcmU6IC01LCBwYXBhY3k6IDIsIGNvbW11bmVzOiAxMSB9XG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3I1X2xpYmVydHlfY2hhcnRlcicsXG4gICAgICAgIHRpdGxlOiAnQ2hhcnRlciBvZiBTcGlyaXR1YWwgJiBDaXZpYyBMaWJlcnR5JyxcbiAgICAgICAgY2F0ZWdvcnk6ICdSZWZvcm0gJiBDaXZpYyBQYWN0JyxcbiAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAnQ2VudGVycyB0aGUgdHJlYXR5IG9uIGNodXJjaCBpbmRlcGVuZGVuY2UgZnJvbSBzaW1vbnkgYW5kIGd1YXJhbnRlZWQgYXV0b25vbXkgZm9yIEl0YWxpYW4gY2l0eS1zdGF0ZXMuJyxcbiAgICAgICAgZHJhZnRUZXh0OlxuICAgICAgICAgICdGaW5hbCBBcnRpY2xlIFY6IEZyZWUgY2Fub25pY2FsIGVsZWN0aW9ucyBhbmQgbXVuaWNpcGFsIGNoYXJ0ZXJzIGFyZSBkZWNsYXJlZCBwZXJwZXR1YWwgcmlnaHRzIGFjcm9zcyBJdGFseSBhbmQgdGhlIEVtcGlyZS4nLFxuICAgICAgICBiYXNlRGVsdGFzOiB7IGVtcGlyZTogLTQsIHBhcGFjeTogMTIsIGNvbW11bmVzOiAxMiB9LFxuICAgICAgICBwcmVjZWRlbnROb3RlOiAnQ2hhbXBpb25lZCBlY2NsZXNpYXN0aWNhbCBhbmQgbXVuaWNpcGFsIGxpYmVydHkgYWNyb3NzIHRoZSBwZW5pbnN1bGEuJyxcbiAgICAgICAgcmVkbGluZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JsX2xpYmVydHlfYmFzZScsXG4gICAgICAgICAgICBsYWJlbDogJ1N0YW5kYXJkIExpYmVydHkgVGV4dCcsXG4gICAgICAgICAgICBzaG9ydERlc2M6ICdTdHJvbmdlc3QgYm9vc3QgZm9yIFBhcGFjeSAmIENvbW11bmVzLicsXG4gICAgICAgICAgICBkZWx0YXM6IHsgZW1waXJlOiAwLCBwYXBhY3k6IDAsIGNvbW11bmVzOiAwIH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmxfYWRkX3NjZXB0ZXJfY2xhdXNlJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUmVkbGluZTogQWZmaXJtIEltcGVyaWFsIFNjZXB0ZXIgSG9tYWdlJyxcbiAgICAgICAgICAgIHNob3J0RGVzYzogJ1dpbnMgYmFjayBJbXBlcmlhbCBzdXBwb3J0ICgrMTIgRW1waXJlLCAtNCBQYXBhY3ksIC0zIENvbW11bmVzKS4nLFxuICAgICAgICAgICAgZGVsdGFzOiB7IGVtcGlyZTogMTIsIHBhcGFjeTogLTQsIGNvbW11bmVzOiAtMyB9XG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9XG4gICAgXVxuICB9XG5dO1xuIiwgImltcG9ydCB7XG4gIGRlbGV0ZVN0YXRlLFxuICBsb2FkU3RhdGUsXG4gIHJlZ2lzdGVyQXV0b1NhdmUsXG4gIHNhdmVTdGF0ZVxufSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IHRyZWF0eUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBUYWJsZUNhbnZhc0Z4IH0gZnJvbSAnLi9jYW52YXNCZyc7XG5pbXBvcnQgeyBhbm5vdGF0ZUdsb3NzYXJ5SHRtbCwgZmluZEdsb3NzYXJ5RW50cnksIEdMT1NTQVJZX0VOVFJJRVMgfSBmcm9tICcuL2RhdGEvZ2xvc3NhcnknO1xuaW1wb3J0IHsgUk9VTkRTLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZGF0YS9yb3VuZHMnO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVNb2RhbCxcbiAgQ2xhdXNlQ2FyZCxcbiAgRmFjdGlvbkRlbHRhcyxcbiAgRmFjdGlvbklkLFxuICBGYWN0aW9uTWV0ZXJzLFxuICBSYXRpZmllZENsYXVzZVJlY29yZCxcbiAgUm91bmRDb25maWcsXG4gIFNhdmVkUnVuU3RhdGUsXG4gIFNjcmVlblN0YXRlXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBJTklUSUFMX01FVEVSUzogRmFjdGlvbk1ldGVycyA9IHtcbiAgZW1waXJlOiA1NixcbiAgcGFwYWN5OiA1NixcbiAgY29tbXVuZXM6IDU0XG59O1xuXG5jb25zdCBTQVZFX0tFWSA9ICdjcm93bl9jcm9zaWVyX3J1bl92MSc7XG5jb25zdCBCRVNUX0tFWSA9ICdjcm93bl9jcm9zaWVyX2Jlc3Rfc2NvcmUnO1xuXG5jb25zdCBGQUNUSU9OX01FVEE6IFJlY29yZDxcbiAgRmFjdGlvbklkLFxuICB7IG5hbWU6IHN0cmluZzsgc2hvcnQ6IHN0cmluZzsgY3Jlc3Q6IHN0cmluZzsgc2VhbDogc3RyaW5nOyBmaWxsQ2xhc3M6IHN0cmluZyB9XG4+ID0ge1xuICBlbXBpcmU6IHtcbiAgICBuYW1lOiAnSG9seSBSb21hbiBFbXBpcmUnLFxuICAgIHNob3J0OiAnRW1waXJlJyxcbiAgICBjcmVzdDogJ2Fzc2V0cy9zcHJpdGVzL2NyZXN0X2VtcGlyZS5wbmcnLFxuICAgIHNlYWw6ICdhc3NldHMvc3ByaXRlcy9zZWFsX2NyaW1zb24ucG5nJyxcbiAgICBmaWxsQ2xhc3M6ICdmaWxsLWVtcGlyZSdcbiAgfSxcbiAgcGFwYWN5OiB7XG4gICAgbmFtZTogJ1RoZSBQYXBhY3knLFxuICAgIHNob3J0OiAnUGFwYWN5JyxcbiAgICBjcmVzdDogJ2Fzc2V0cy9zcHJpdGVzL2NyZXN0X3BhcGFjeS5wbmcnLFxuICAgIHNlYWw6ICdhc3NldHMvc3ByaXRlcy9zZWFsX2dvbGQucG5nJyxcbiAgICBmaWxsQ2xhc3M6ICdmaWxsLXBhcGFjeSdcbiAgfSxcbiAgY29tbXVuZXM6IHtcbiAgICBuYW1lOiAnSXRhbGlhbiBDb21tdW5lcycsXG4gICAgc2hvcnQ6ICdDb21tdW5lcycsXG4gICAgY3Jlc3Q6ICdhc3NldHMvc3ByaXRlcy9jcmVzdF9jb21tdW5lcy5wbmcnLFxuICAgIHNlYWw6ICdhc3NldHMvc3ByaXRlcy9zZWFsX3RlYWwucG5nJyxcbiAgICBmaWxsQ2xhc3M6ICdmaWxsLWNvbW11bmVzJ1xuICB9XG59O1xuXG5mdW5jdGlvbiBjbGFtcE1ldGVyKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQodikpKTtcbn1cblxuLyoqXG4gKiBDb2FsaXRpb24gTGVnaXRpbWFjeSBjb21iaW5lcyBhdmVyYWdlIHRydXN0IGFjcm9zcyBhbGwgdGhyZWUgcGFydGllcyB3aXRoXG4gKiBhIGhhcm1vbnkgcGVuYWx0eSBpZiBvbmUgZmFjdGlvbiBsYWdzIGZhciBiZWhpbmQgdGhlIG90aGVycy5cbiAqL1xuZnVuY3Rpb24gY29tcHV0ZUNvYWxpdGlvbkxlZ2l0aW1hY3kobTogRmFjdGlvbk1ldGVycyk6IG51bWJlciB7XG4gIGNvbnN0IGF2ZyA9IChtLmVtcGlyZSArIG0ucGFwYWN5ICsgbS5jb21tdW5lcykgLyAzO1xuICBjb25zdCBtaW5WYWwgPSBNYXRoLm1pbihtLmVtcGlyZSwgbS5wYXBhY3ksIG0uY29tbXVuZXMpO1xuICBjb25zdCBtYXhWYWwgPSBNYXRoLm1heChtLmVtcGlyZSwgbS5wYXBhY3ksIG0uY29tbXVuZXMpO1xuICBjb25zdCBzcHJlYWRQZW5hbHR5ID0gTWF0aC5tYXgoMCwgbWF4VmFsIC0gbWluVmFsIC0gMTgpICogMC4yODtcbiAgY29uc3QgbG93UGVuYWx0eSA9IG1pblZhbCA8IDI1ID8gKDI1IC0gbWluVmFsKSAqIDAuNDUgOiAwO1xuICByZXR1cm4gY2xhbXBNZXRlcihhdmcgLSBzcHJlYWRQZW5hbHR5IC0gbG93UGVuYWx0eSk7XG59XG5cbmZ1bmN0aW9uIGZvcm1hdERlbHRhKG46IG51bWJlcik6IHN0cmluZyB7XG4gIGlmIChuID4gMCkgcmV0dXJuIGArJHtufWA7XG4gIHJldHVybiBgJHtufWA7XG59XG5cbmNsYXNzIENyb3duQW5kQ3Jvc2llckFwcCB7XG4gIHByaXZhdGUgdWlSb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbFJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNhbnZhc0Z4OiBUYWJsZUNhbnZhc0Z4O1xuXG4gIHByaXZhdGUgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgcm91bmRJbmRleCA9IDA7XG4gIHByaXZhdGUgbWV0ZXJzOiBGYWN0aW9uTWV0ZXJzID0geyAuLi5JTklUSUFMX01FVEVSUyB9O1xuICBwcml2YXRlIHNlbGVjdGVkQ2FyZElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZWxlY3RlZFJlZGxpbmVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWVkaWF0ZWRUaGlzUm91bmQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByYXRpZmllZDogUmF0aWZpZWRDbGF1c2VSZWNvcmRbXSA9IFtdO1xuICBwcml2YXRlIGNyaXNpc0FwcGxpZWRSb3VuZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcblxuICBwcml2YXRlIHR1dG9yaWFsU3RlcEluZGV4ID0gMDtcbiAgcHJpdmF0ZSB0dXRvcmlhbERvbmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzZWVuV2l6YXJkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIGFjdGl2ZVdpemFyZDogeyBleWVicm93OiBzdHJpbmc7IHRpdGxlOiBzdHJpbmc7IGJvZHk6IHN0cmluZzsgdGlwOiBzdHJpbmcgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1vZGFsOiBBY3RpdmVNb2RhbCB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgb3V0Y29tZTogJ25vbmUnIHwgJ3JhdGlmaWVkJyB8ICdjb2xsYXBzZWQnID0gJ25vbmUnO1xuICBwcml2YXRlIGNvbGxhcHNlUmVhc29uID0gJyc7XG4gIHByaXZhdGUgYmVzdFNjb3JlID0gMDtcbiAgcHJpdmF0ZSBzYXZlZFJ1bjogU2F2ZWRSdW5TdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGlzQ29hcnNlUG9pbnRlciA9IGZhbHNlO1xuICBwcml2YXRlIHN0YW1wRmxhc2ggPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBjb25zdCB1aSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gICAgY29uc3QgbW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtcm9vdCcpO1xuICAgIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWJsZS1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudCB8IG51bGw7XG4gICAgaWYgKCF1aSB8fCAhbW9kYWwgfHwgIWNhbnZhcykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdNaXNzaW5nIGNvcmUgRE9NIG1vdW50cyAoI3VpLXJvb3QsICNtb2RhbC1yb290LCAjdGFibGUtY2FudmFzKScpO1xuICAgIH1cbiAgICB0aGlzLnVpUm9vdCA9IHVpO1xuICAgIHRoaXMubW9kYWxSb290ID0gbW9kYWw7XG4gICAgdGhpcy5jYW52YXNGeCA9IG5ldyBUYWJsZUNhbnZhc0Z4KGNhbnZhcyk7XG4gICAgdGhpcy5pc0NvYXJzZVBvaW50ZXIgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgPz8gZmFsc2U7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgICB2b2lkIHRoaXMuaHlkcmF0ZVN0b3JhZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgaHlkcmF0ZVN0b3JhZ2UoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGJlc3QgPSBhd2FpdCBsb2FkU3RhdGU8bnVtYmVyPihCRVNUX0tFWSwgMCk7XG4gICAgICBpZiAoTnVtYmVyLmlzRmluaXRlKGJlc3QpICYmIGJlc3QgPiAwKSB7XG4gICAgICAgIHRoaXMuYmVzdFNjb3JlID0gTWF0aC5yb3VuZChiZXN0KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVkUnVuU3RhdGUgfCBudWxsPihTQVZFX0tFWSwgbnVsbCk7XG4gICAgICBpZiAoXG4gICAgICAgIHNhdmVkICYmXG4gICAgICAgIHR5cGVvZiBzYXZlZCA9PT0gJ29iamVjdCcgJiZcbiAgICAgICAgTnVtYmVyLmlzRmluaXRlKHNhdmVkLnJvdW5kSW5kZXgpICYmXG4gICAgICAgIHNhdmVkLnJvdW5kSW5kZXggPj0gMCAmJlxuICAgICAgICBzYXZlZC5yb3VuZEluZGV4IDwgUk9VTkRTLmxlbmd0aCAmJlxuICAgICAgICBzYXZlZC5tZXRlcnNcbiAgICAgICkge1xuICAgICAgICB0aGlzLnNhdmVkUnVuID0gc2F2ZWQ7XG4gICAgICB9XG4gICAgICByZWdpc3RlckF1dG9TYXZlKFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgcGF5bG9hZDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7IFtCRVNUX0tFWV06IHRoaXMuYmVzdFNjb3JlIH07XG4gICAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICAgIHBheWxvYWRbU0FWRV9LRVldID0gdGhpcy5idWlsZFNhdmVTbmFwc2hvdCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gcGF5bG9hZDtcbiAgICAgICAgfSxcbiAgICAgICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICAgICApO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTdG9yYWdlIHVuYXZhaWxhYmxlOyBjb250aW51ZSBjbGVhbmx5XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFNhdmVTbmFwc2hvdCgpOiBTYXZlZFJ1blN0YXRlIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIHJvdW5kSW5kZXg6IHRoaXMucm91bmRJbmRleCxcbiAgICAgIG1ldGVyczogeyAuLi50aGlzLm1ldGVycyB9LFxuICAgICAgcmF0aWZpZWQ6IFsuLi50aGlzLnJhdGlmaWVkXSxcbiAgICAgIHR1dG9yaWFsRG9uZTogdGhpcy50dXRvcmlhbERvbmUsXG4gICAgICBzZWVuV2l6YXJkczogQXJyYXkuZnJvbSh0aGlzLnNlZW5XaXphcmRzKVxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHBlcnNpc3RQcm9ncmVzcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdm9pZCBzYXZlU3RhdGUoU0FWRV9LRVksIHRoaXMuYnVpbGRTYXZlU25hcHNob3QoKSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjdXJyZW50Um91bmQoKTogUm91bmRDb25maWcge1xuICAgIHJldHVybiBST1VORFNbTWF0aC5taW4odGhpcy5yb3VuZEluZGV4LCBST1VORFMubGVuZ3RoIC0gMSldO1xuICB9XG5cbiAgcHJpdmF0ZSBzZWxlY3RlZENhcmQoKTogQ2xhdXNlQ2FyZCB8IG51bGwge1xuICAgIGlmICghdGhpcy5zZWxlY3RlZENhcmRJZCkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHRoaXMuY3VycmVudFJvdW5kKCkuY2FyZHMuZmluZCgoYykgPT4gYy5pZCA9PT0gdGhpcy5zZWxlY3RlZENhcmRJZCkgPz8gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUVmZmVjdGl2ZURlbHRhcyhjYXJkOiBDbGF1c2VDYXJkKTogRmFjdGlvbkRlbHRhcyB7XG4gICAgbGV0IGVtcGlyZSA9IGNhcmQuYmFzZURlbHRhcy5lbXBpcmU7XG4gICAgbGV0IHBhcGFjeSA9IGNhcmQuYmFzZURlbHRhcy5wYXBhY3k7XG4gICAgbGV0IGNvbW11bmVzID0gY2FyZC5iYXNlRGVsdGFzLmNvbW11bmVzO1xuXG4gICAgaWYgKGNhcmQucmVkbGluZXMgJiYgY2FyZC5yZWRsaW5lcy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBybCA9XG4gICAgICAgIGNhcmQucmVkbGluZXMuZmluZCgocikgPT4gci5pZCA9PT0gdGhpcy5zZWxlY3RlZFJlZGxpbmVJZCkgPz8gY2FyZC5yZWRsaW5lc1swXTtcbiAgICAgIGVtcGlyZSArPSBybC5kZWx0YXMuZW1waXJlO1xuICAgICAgcGFwYWN5ICs9IHJsLmRlbHRhcy5wYXBhY3k7XG4gICAgICBjb21tdW5lcyArPSBybC5kZWx0YXMuY29tbXVuZXM7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubWVkaWF0ZWRUaGlzUm91bmQpIHtcbiAgICAgIC8vIFNodXR0bGUgZGlwbG9tYWN5IHNvZnRlbnMgdGhlIG1vc3QgbmVnYXRpdmUgaW1wYWN0IChvciBib29zdHMgdGhlIGxvd2VzdCBmYWN0aW9uIGlmIG5vbmUgYXJlIG5lZ2F0aXZlKVxuICAgICAgY29uc3QgZW50cmllczogQXJyYXk8W0ZhY3Rpb25JZCwgbnVtYmVyXT4gPSBbXG4gICAgICAgIFsnZW1waXJlJywgZW1waXJlXSxcbiAgICAgICAgWydwYXBhY3knLCBwYXBhY3ldLFxuICAgICAgICBbJ2NvbW11bmVzJywgY29tbXVuZXNdXG4gICAgICBdO1xuICAgICAgZW50cmllcy5zb3J0KChhLCBiKSA9PiBhWzFdIC0gYlsxXSk7XG4gICAgICBjb25zdCB0YXJnZXQgPSBlbnRyaWVzWzBdWzBdO1xuICAgICAgaWYgKHRhcmdldCA9PT0gJ2VtcGlyZScpIGVtcGlyZSArPSA2O1xuICAgICAgaWYgKHRhcmdldCA9PT0gJ3BhcGFjeScpIHBhcGFjeSArPSA2O1xuICAgICAgaWYgKHRhcmdldCA9PT0gJ2NvbW11bmVzJykgY29tbXVuZXMgKz0gNjtcbiAgICB9XG5cbiAgICByZXR1cm4geyBlbXBpcmUsIHBhcGFjeSwgY29tbXVuZXMgfTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZVByZXZpZXdNZXRlcnMoKTogRmFjdGlvbk1ldGVycyB8IG51bGwge1xuICAgIGNvbnN0IGNhcmQgPSB0aGlzLnNlbGVjdGVkQ2FyZCgpO1xuICAgIGlmICghY2FyZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgZCA9IHRoaXMuY29tcHV0ZUVmZmVjdGl2ZURlbHRhcyhjYXJkKTtcbiAgICByZXR1cm4ge1xuICAgICAgZW1waXJlOiBjbGFtcE1ldGVyKHRoaXMubWV0ZXJzLmVtcGlyZSArIGQuZW1waXJlKSxcbiAgICAgIHBhcGFjeTogY2xhbXBNZXRlcih0aGlzLm1ldGVycy5wYXBhY3kgKyBkLnBhcGFjeSksXG4gICAgICBjb21tdW5lczogY2xhbXBNZXRlcih0aGlzLm1ldGVycy5jb21tdW5lcyArIGQuY29tbXVuZXMpXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoc2tpcFR1dG9yaWFsID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0cmVhdHlBdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ3BhcmNobWVudCcpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucm91bmRJbmRleCA9IDA7XG4gICAgdGhpcy5tZXRlcnMgPSB7IC4uLklOSVRJQUxfTUVURVJTIH07XG4gICAgdGhpcy5zZWxlY3RlZENhcmRJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFJlZGxpbmVJZCA9IG51bGw7XG4gICAgdGhpcy5tZWRpYXRlZFRoaXNSb3VuZCA9IGZhbHNlO1xuICAgIHRoaXMucmF0aWZpZWQgPSBbXTtcbiAgICB0aGlzLmNyaXNpc0FwcGxpZWRSb3VuZHMuY2xlYXIoKTtcbiAgICB0aGlzLm91dGNvbWUgPSAnbm9uZSc7XG4gICAgdGhpcy5jb2xsYXBzZVJlYXNvbiA9ICcnO1xuICAgIHRoaXMuc2VlbldpemFyZHMuY2xlYXIoKTtcbiAgICB0aGlzLmFjdGl2ZVdpemFyZCA9IG51bGw7XG4gICAgdGhpcy5zYXZlZFJ1biA9IG51bGw7XG4gICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG5cbiAgICBpZiAoc2tpcFR1dG9yaWFsKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsRG9uZSA9IHRydWU7XG4gICAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbERvbmUgPSBmYWxzZTtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPSAwO1xuICAgICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHVibGljIHJlc3VtZVNhdmVkUnVuKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zYXZlZFJ1bikge1xuICAgICAgdGhpcy5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0cmVhdHlBdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ3BhcmNobWVudCcpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucm91bmRJbmRleCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFJPVU5EUy5sZW5ndGggLSAxLCB0aGlzLnNhdmVkUnVuLnJvdW5kSW5kZXgpKTtcbiAgICB0aGlzLm1ldGVycyA9IHtcbiAgICAgIGVtcGlyZTogY2xhbXBNZXRlcih0aGlzLnNhdmVkUnVuLm1ldGVycy5lbXBpcmUpLFxuICAgICAgcGFwYWN5OiBjbGFtcE1ldGVyKHRoaXMuc2F2ZWRSdW4ubWV0ZXJzLnBhcGFjeSksXG4gICAgICBjb21tdW5lczogY2xhbXBNZXRlcih0aGlzLnNhdmVkUnVuLm1ldGVycy5jb21tdW5lcylcbiAgICB9O1xuICAgIHRoaXMucmF0aWZpZWQgPSBBcnJheS5pc0FycmF5KHRoaXMuc2F2ZWRSdW4ucmF0aWZpZWQpID8gWy4uLnRoaXMuc2F2ZWRSdW4ucmF0aWZpZWRdIDogW107XG4gICAgdGhpcy50dXRvcmlhbERvbmUgPSBCb29sZWFuKHRoaXMuc2F2ZWRSdW4udHV0b3JpYWxEb25lKTtcbiAgICB0aGlzLnNlZW5XaXphcmRzID0gbmV3IFNldCh0aGlzLnNhdmVkUnVuLnNlZW5XaXphcmRzID8/IFtdKTtcbiAgICB0aGlzLmFjdGl2ZVdpemFyZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZENhcmRJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFJlZGxpbmVJZCA9IG51bGw7XG4gICAgdGhpcy5tZWRpYXRlZFRoaXNSb3VuZCA9IGZhbHNlO1xuICAgIHRoaXMubW9kYWwgPSBudWxsO1xuICAgIHRoaXMub3V0Y29tZSA9ICdub25lJztcbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2FyZChjYXJkSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgY2FyZCA9IHRoaXMuY3VycmVudFJvdW5kKCkuY2FyZHMuZmluZCgoYykgPT4gYy5pZCA9PT0gY2FyZElkKTtcbiAgICBpZiAoIWNhcmQpIHJldHVybjtcbiAgICB0cmVhdHlBdWRpby5wbGF5KCdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLnNlbGVjdGVkQ2FyZElkID0gY2FyZC5pZDtcbiAgICB0aGlzLnNlbGVjdGVkUmVkbGluZUlkID0gY2FyZC5yZWRsaW5lcz8uWzBdPy5pZCA/PyBudWxsO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VsZWN0UmVkbGluZShyZWRsaW5lSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGNhcmQgPSB0aGlzLnNlbGVjdGVkQ2FyZCgpO1xuICAgIGlmICghY2FyZD8ucmVkbGluZXMpIHJldHVybjtcbiAgICBpZiAoIWNhcmQucmVkbGluZXMuc29tZSgocikgPT4gci5pZCA9PT0gcmVkbGluZUlkKSkgcmV0dXJuO1xuICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ3F1aWxsJyk7XG4gICAgdGhpcy5zZWxlY3RlZFJlZGxpbmVJZCA9IHJlZGxpbmVJZDtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSB0b2dnbGVNZWRpYXRlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZWxlY3RlZENhcmQoKSkgcmV0dXJuO1xuICAgIGNvbnN0IHJvdW5kID0gdGhpcy5jdXJyZW50Um91bmQoKTtcbiAgICBjb25zdCBtZWRpYXRlVW5sb2NrZWQgPSByb3VuZC5yb3VuZE51bWJlciA+PSAyO1xuICAgIGlmICghbWVkaWF0ZVVubG9ja2VkKSByZXR1cm47XG4gICAgdHJlYXR5QXVkaW8ucGxheSgncXVpbGwnKTtcbiAgICB0aGlzLm1lZGlhdGVkVGhpc1JvdW5kID0gIXRoaXMubWVkaWF0ZWRUaGlzUm91bmQ7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHB1YmxpYyByYXRpZnlDdXJyZW50Q2xhdXNlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2FyZCA9IHRoaXMuc2VsZWN0ZWRDYXJkKCk7XG4gICAgaWYgKCFjYXJkKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCByb3VuZCA9IHRoaXMuY3VycmVudFJvdW5kKCk7XG4gICAgY29uc3QgZGVsdGFzID0gdGhpcy5jb21wdXRlRWZmZWN0aXZlRGVsdGFzKGNhcmQpO1xuICAgIHRoaXMubWV0ZXJzID0ge1xuICAgICAgZW1waXJlOiBjbGFtcE1ldGVyKHRoaXMubWV0ZXJzLmVtcGlyZSArIGRlbHRhcy5lbXBpcmUpLFxuICAgICAgcGFwYWN5OiBjbGFtcE1ldGVyKHRoaXMubWV0ZXJzLnBhcGFjeSArIGRlbHRhcy5wYXBhY3kpLFxuICAgICAgY29tbXVuZXM6IGNsYW1wTWV0ZXIodGhpcy5tZXRlcnMuY29tbXVuZXMgKyBkZWx0YXMuY29tbXVuZXMpXG4gICAgfTtcblxuICAgIGNvbnN0IHJlZGxpbmVMYWJlbCA9IGNhcmQucmVkbGluZXM/LmZpbmQoKHIpID0+IHIuaWQgPT09IHRoaXMuc2VsZWN0ZWRSZWRsaW5lSWQpPy5sYWJlbDtcbiAgICB0aGlzLnJhdGlmaWVkLnB1c2goe1xuICAgICAgcm91bmROdW1iZXI6IHJvdW5kLnJvdW5kTnVtYmVyLFxuICAgICAgeWVhcjogcm91bmQueWVhcixcbiAgICAgIGNsYXVzZVRpdGxlOiBjYXJkLnRpdGxlLFxuICAgICAgcmVkbGluZUxhYmVsLFxuICAgICAgbWVkaWF0ZWQ6IHRoaXMubWVkaWF0ZWRUaGlzUm91bmQsXG4gICAgICBhcHBsaWVkRGVsdGFzOiBkZWx0YXMsXG4gICAgICBwcmVjZWRlbnROb3RlOiBjYXJkLnByZWNlZGVudE5vdGVcbiAgICB9KTtcblxuICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ3NlYWwnKTtcbiAgICB0aGlzLmNhbnZhc0Z4LnRyaWdnZXJTZWFsQnVyc3QoKTtcbiAgICBpZiAobmF2aWdhdG9yLnZpYnJhdGUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIG5hdmlnYXRvci52aWJyYXRlKDE4KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBJZ25vcmUgb24gdW5zdXBwb3J0ZWQgZGV2aWNlc1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGNvYWxpdGlvbiA9IGNvbXB1dGVDb2FsaXRpb25MZWdpdGltYWN5KHRoaXMubWV0ZXJzKTtcblxuICAgIC8vIENoZWNrIGNvbGxhcHNlIGNvbmRpdGlvbnNcbiAgICBpZiAodGhpcy5tZXRlcnMuZW1waXJlIDw9IDAgfHwgdGhpcy5tZXRlcnMucGFwYWN5IDw9IDAgfHwgdGhpcy5tZXRlcnMuY29tbXVuZXMgPD0gMCkge1xuICAgICAgY29uc3QgY29sbGFwc2VkRmFjdGlvbiA9XG4gICAgICAgIHRoaXMubWV0ZXJzLmVtcGlyZSA8PSAwXG4gICAgICAgICAgPyAnSG9seSBSb21hbiBFbXBpcmUnXG4gICAgICAgICAgOiB0aGlzLm1ldGVycy5wYXBhY3kgPD0gMFxuICAgICAgICAgICAgPyAnVGhlIFBhcGFjeSdcbiAgICAgICAgICAgIDogJ0l0YWxpYW4gQ29tbXVuZXMnO1xuICAgICAgdGhpcy5jb2xsYXBzZVJlYXNvbiA9IGAke2NvbGxhcHNlZEZhY3Rpb259IGxvc3QgYWxsIHRydXN0IGluIHRoZSB0cmVhdHkgdGFibGUgYW5kIHdpdGhkcmV3IGl0cyBlbnZveXMuYDtcbiAgICAgIHRoaXMuZmluaXNoR2FtZSgnY29sbGFwc2VkJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoY29hbGl0aW9uIDwgMjUpIHtcbiAgICAgIHRoaXMuY29sbGFwc2VSZWFzb24gPVxuICAgICAgICAnT3ZlcmFsbCBDb2FsaXRpb24gTGVnaXRpbWFjeSBmZWxsIGJlbG93IDI1LCBjYXVzaW5nIHRoZSBkaXBsb21hdGljIGFzc2VtYmx5IHRvIGRpc3NvbHZlLic7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoJ2NvbGxhcHNlZCcpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgdmljdG9yeSAoY29tcGxldGVkIFJvdW5kIDUpXG4gICAgaWYgKHRoaXMucm91bmRJbmRleCA+PSBST1VORFMubGVuZ3RoIC0gMSkge1xuICAgICAgdHJlYXR5QXVkaW8ucGxheSgnY2hpbWUnKTtcbiAgICAgIHRoaXMuZmluaXNoR2FtZSgncmF0aWZpZWQnKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgdG8gbmV4dCByb3VuZFxuICAgIHRoaXMucm91bmRJbmRleCArPSAxO1xuICAgIHRoaXMuc2VsZWN0ZWRDYXJkSWQgPSBudWxsO1xuICAgIHRoaXMuc2VsZWN0ZWRSZWRsaW5lSWQgPSBudWxsO1xuICAgIHRoaXMubWVkaWF0ZWRUaGlzUm91bmQgPSBmYWxzZTtcbiAgICB0aGlzLmFjdGl2ZVdpemFyZCA9IG51bGw7XG4gICAgdGhpcy5zdGFtcEZsYXNoID0gdHJ1ZTtcbiAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnN0YW1wRmxhc2ggPSBmYWxzZTtcbiAgICB9LCAzMjApO1xuXG4gICAgY29uc3QgbmV4dFJvdW5kID0gdGhpcy5jdXJyZW50Um91bmQoKTtcbiAgICBpZiAobmV4dFJvdW5kLmNyaXNpcyAmJiAhdGhpcy5jcmlzaXNBcHBsaWVkUm91bmRzLmhhcyhuZXh0Um91bmQucm91bmROdW1iZXIpKSB7XG4gICAgICB0aGlzLmNyaXNpc0FwcGxpZWRSb3VuZHMuYWRkKG5leHRSb3VuZC5yb3VuZE51bWJlcik7XG4gICAgICB0aGlzLm1ldGVycyA9IHtcbiAgICAgICAgZW1waXJlOiBjbGFtcE1ldGVyKHRoaXMubWV0ZXJzLmVtcGlyZSArIG5leHRSb3VuZC5jcmlzaXMuaW1tZWRpYXRlRGVsdGFzLmVtcGlyZSksXG4gICAgICAgIHBhcGFjeTogY2xhbXBNZXRlcih0aGlzLm1ldGVycy5wYXBhY3kgKyBuZXh0Um91bmQuY3Jpc2lzLmltbWVkaWF0ZURlbHRhcy5wYXBhY3kpLFxuICAgICAgICBjb21tdW5lczogY2xhbXBNZXRlcih0aGlzLm1ldGVycy5jb21tdW5lcyArIG5leHRSb3VuZC5jcmlzaXMuaW1tZWRpYXRlRGVsdGFzLmNvbW11bmVzKVxuICAgICAgfTtcbiAgICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ3dhcm5pbmcnKTtcbiAgICAgIHRoaXMuY2FudmFzRngudHJpZ2dlcldhcm5pbmdQdWxzZSgpO1xuICAgIH0gZWxzZSBpZiAoXG4gICAgICB0aGlzLm1ldGVycy5lbXBpcmUgPCAzMCB8fFxuICAgICAgdGhpcy5tZXRlcnMucGFwYWN5IDwgMzAgfHxcbiAgICAgIHRoaXMubWV0ZXJzLmNvbW11bmVzIDwgMzBcbiAgICApIHtcbiAgICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ3dhcm5pbmcnKTtcbiAgICAgIHRoaXMuY2FudmFzRngudHJpZ2dlcldhcm5pbmdQdWxzZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0cmVhdHlBdWRpby5wbGF5KCdjaGltZScpO1xuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgYXV0b21hdGljIGluLWdhbWUgZXhwbGFuYXRpb24gd2l6YXJkIHdoZW4gYSBuZXcgbWVjaGFuaWMvY29uY2VwdCBhcHBlYXJzXG4gICAgY29uc3Qgd2l6YXJkS2V5ID0gYHJvdW5kXyR7bmV4dFJvdW5kLnJvdW5kTnVtYmVyfWA7XG4gICAgaWYgKG5leHRSb3VuZC5pbnRyb1dpemFyZCAmJiAhdGhpcy5zZWVuV2l6YXJkcy5oYXMod2l6YXJkS2V5KSkge1xuICAgICAgdGhpcy5zZWVuV2l6YXJkcy5hZGQod2l6YXJkS2V5KTtcbiAgICAgIHRoaXMuYWN0aXZlV2l6YXJkID0geyAuLi5uZXh0Um91bmQuaW50cm9XaXphcmQgfTtcbiAgICB9XG5cbiAgICB0aGlzLnBlcnNpc3RQcm9ncmVzcygpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoR2FtZShyZXN1bHQ6ICdyYXRpZmllZCcgfCAnY29sbGFwc2VkJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLm91dGNvbWUgPSByZXN1bHQ7XG4gICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgdGhpcy5hY3RpdmVXaXphcmQgPSBudWxsO1xuICAgIGNvbnN0IGZpbmFsU2NvcmUgPSBjb21wdXRlQ29hbGl0aW9uTGVnaXRpbWFjeSh0aGlzLm1ldGVycyk7XG4gICAgaWYgKHJlc3VsdCA9PT0gJ3JhdGlmaWVkJyAmJiBmaW5hbFNjb3JlID4gdGhpcy5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gZmluYWxTY29yZTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKEJFU1RfS0VZLCB0aGlzLmJlc3RTY29yZSk7XG4gICAgfVxuICAgIGlmIChyZXN1bHQgPT09ICdjb2xsYXBzZWQnKSB7XG4gICAgICB0cmVhdHlBdWRpby5wbGF5KCd3YXJuaW5nJyk7XG4gICAgICB0aGlzLmNhbnZhc0Z4LnRyaWdnZXJXYXJuaW5nUHVsc2UoKTtcbiAgICB9XG4gICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gICAgdGhpcy5zYXZlZFJ1biA9IG51bGw7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGhhbmRsZUFjdGlvbiA9ICh0YXJnZXQ6IEhUTUxFbGVtZW50IHwgbnVsbCkgPT4ge1xuICAgICAgaWYgKCF0YXJnZXQpIHJldHVybjtcblxuICAgICAgY29uc3QgdGVybUJ0biA9IHRhcmdldC5jbG9zZXN0PEhUTUxFbGVtZW50PignW2RhdGEtdGVybV0nKTtcbiAgICAgIGlmICh0ZXJtQnRuKSB7XG4gICAgICAgIGNvbnN0IHRlcm1JZCA9IHRlcm1CdG4uZGF0YXNldC50ZXJtO1xuICAgICAgICBpZiAodGVybUlkKSB7XG4gICAgICAgICAgdHJlYXR5QXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLm1vZGFsID0geyB0eXBlOiAndGVybScsIHRlcm1JZCB9O1xuICAgICAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGFjdGlvbkVsID0gdGFyZ2V0LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KCdbZGF0YS1hY3Rpb25dJyk7XG4gICAgICBpZiAoIWFjdGlvbkVsKSByZXR1cm47XG4gICAgICBjb25zdCBhY3Rpb24gPSBhY3Rpb25FbC5kYXRhc2V0LmFjdGlvbjtcblxuICAgICAgc3dpdGNoIChhY3Rpb24pIHtcbiAgICAgICAgY2FzZSAnc3RhcnQtbmV3JzpcbiAgICAgICAgICB0aGlzLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3N0YXJ0LXNraXAtdHV0b3JpYWwnOlxuICAgICAgICAgIHRoaXMuc3RhcnROZXdHYW1lKHRydWUpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdyZXN1bWUtcnVuJzpcbiAgICAgICAgICB0aGlzLnJlc3VtZVNhdmVkUnVuKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3NlbGVjdC1jYXJkJzpcbiAgICAgICAgICBpZiAoYWN0aW9uRWwuZGF0YXNldC5jYXJkSWQpIHRoaXMuc2VsZWN0Q2FyZChhY3Rpb25FbC5kYXRhc2V0LmNhcmRJZCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3NlbGVjdC1yZWRsaW5lJzpcbiAgICAgICAgICBpZiAoYWN0aW9uRWwuZGF0YXNldC5yZWRsaW5lSWQpIHRoaXMuc2VsZWN0UmVkbGluZShhY3Rpb25FbC5kYXRhc2V0LnJlZGxpbmVJZCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3RvZ2dsZS1tZWRpYXRlJzpcbiAgICAgICAgICB0aGlzLnRvZ2dsZU1lZGlhdGUoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAncmF0aWZ5JzpcbiAgICAgICAgICB0aGlzLnJhdGlmeUN1cnJlbnRDbGF1c2UoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnb3Blbi1nbG9zc2FyeSc6XG4gICAgICAgICAgdHJlYXR5QXVkaW8ucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgICAgdGhpcy5tb2RhbCA9IHsgdHlwZTogJ2dsb3NzYXJ5JyB9O1xuICAgICAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnb3Blbi1wcmVjZWRlbnRzJzpcbiAgICAgICAgICB0cmVhdHlBdWRpby5wbGF5KCdwYXJjaG1lbnQnKTtcbiAgICAgICAgICB0aGlzLm1vZGFsID0geyB0eXBlOiAncHJlY2VkZW50cycgfTtcbiAgICAgICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3RvZ2dsZS1tdXRlJzpcbiAgICAgICAgICB0cmVhdHlBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAndHV0b3JpYWwtbmV4dCc6XG4gICAgICAgICAgdHJlYXR5QXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ICs9IDE7XG4gICAgICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICAgICAgICB0aGlzLnR1dG9yaWFsRG9uZSA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3R1dG9yaWFsLXNraXAnOlxuICAgICAgICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy50dXRvcmlhbERvbmUgPSB0cnVlO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ2Rpc21pc3Mtd2l6YXJkJzpcbiAgICAgICAgICB0cmVhdHlBdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuYWN0aXZlV2l6YXJkID0gbnVsbDtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdjbG9zZS1tb2RhbCc6XG4gICAgICAgICAgdHJlYXR5QXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICAgICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMudWlSb290LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGhhbmRsZUFjdGlvbihlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2RhbFJvb3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZS50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKHRhcmdldD8uY2xhc3NMaXN0LmNvbnRhaW5zKCdtb2RhbC1iYWNrZHJvcCcpKSB7XG4gICAgICAgIHRyZWF0eUF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMubW9kYWwgPSBudWxsO1xuICAgICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGhhbmRsZUFjdGlvbih0YXJnZXQpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJyAmJiB0aGlzLm1vZGFsKSB7XG4gICAgICAgIHRoaXMubW9kYWwgPSBudWxsO1xuICAgICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWwpIHJldHVybjtcbiAgICAgIGNvbnN0IGNhcmRzID0gdGhpcy5jdXJyZW50Um91bmQoKS5jYXJkcztcbiAgICAgIGlmIChlLmtleSA+PSAnMScgJiYgZS5rZXkgPD0gJzQnKSB7XG4gICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihlLmtleSkgLSAxO1xuICAgICAgICBjb25zdCBjYXJkID0gY2FyZHNbaWR4XTtcbiAgICAgICAgaWYgKGNhcmQpIHRoaXMuc2VsZWN0Q2FyZChjYXJkLmlkKTtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIGUua2V5ID09PSAnQXJyb3dSaWdodCcgfHxcbiAgICAgICAgZS5rZXkgPT09ICdBcnJvd0Rvd24nIHx8XG4gICAgICAgIGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdkJ1xuICAgICAgKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29uc3QgY3VySWR4ID0gY2FyZHMuZmluZEluZGV4KChjKSA9PiBjLmlkID09PSB0aGlzLnNlbGVjdGVkQ2FyZElkKTtcbiAgICAgICAgY29uc3QgbmV4dElkeCA9IChjdXJJZHggKyAxKSAlIGNhcmRzLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zZWxlY3RDYXJkKGNhcmRzW25leHRJZHhdLmlkKTtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIGUua2V5ID09PSAnQXJyb3dMZWZ0JyB8fFxuICAgICAgICBlLmtleSA9PT0gJ0Fycm93VXAnIHx8XG4gICAgICAgIGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdhJ1xuICAgICAgKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29uc3QgY3VySWR4ID0gY2FyZHMuZmluZEluZGV4KChjKSA9PiBjLmlkID09PSB0aGlzLnNlbGVjdGVkQ2FyZElkKTtcbiAgICAgICAgY29uc3QgcHJldklkeCA9IGN1cklkeCA8PSAwID8gY2FyZHMubGVuZ3RoIC0gMSA6IGN1cklkeCAtIDE7XG4gICAgICAgIHRoaXMuc2VsZWN0Q2FyZChjYXJkc1twcmV2SWR4XS5pZCk7XG4gICAgICB9IGVsc2UgaWYgKChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSAmJiB0aGlzLnNlbGVjdGVkQ2FyZElkKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5yYXRpZnlDdXJyZW50Q2xhdXNlKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdnJykge1xuICAgICAgICB0aGlzLm1vZGFsID0geyB0eXBlOiAnZ2xvc3NhcnknIH07XG4gICAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ20nKSB7XG4gICAgICAgIHRyZWF0eUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgICBzY29yZTogY29tcHV0ZUNvYWxpdGlvbkxlZ2l0aW1hY3kodGhpcy5tZXRlcnMpLFxuICAgICAgICBsaXZlczogMyxcbiAgICAgICAgcm91bmQ6IHRoaXMucm91bmRJbmRleCArIDEsXG4gICAgICAgIHllYXI6IHRoaXMuY3VycmVudFJvdW5kKCkueWVhcixcbiAgICAgICAgY29hbGl0aW9uTGVnaXRpbWFjeTogY29tcHV0ZUNvYWxpdGlvbkxlZ2l0aW1hY3kodGhpcy5tZXRlcnMpLFxuICAgICAgICBtZXRlcnM6IHsgLi4udGhpcy5tZXRlcnMgfSxcbiAgICAgICAgc2VsZWN0ZWRDYXJkSWQ6IHRoaXMuc2VsZWN0ZWRDYXJkSWQsXG4gICAgICAgIHJhdGlmaWVkQ291bnQ6IHRoaXMucmF0aWZpZWQubGVuZ3RoLFxuICAgICAgICBvdXRjb21lOiB0aGlzLm91dGNvbWUsXG4gICAgICAgIHBsYXllcjogeyByb2xlOiAnSW1wZXJpYWwtUGFwYWwgTGVnYWwgTWVkaWF0b3InIH1cbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuY2FudmFzRnguc3RlcChkdCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4gdGhpcy5jYW52YXNGeC5zZXRQYXVzZWQodHJ1ZSksXG4gICAgICByZXN1bWU6ICgpID0+IHRoaXMuY2FudmFzRnguc2V0UGF1c2VkKGZhbHNlKSxcbiAgICAgIHN0YXJ0TmV3R2FtZTogKHNraXBUdXRvcmlhbCA9IHRydWUpID0+IHRoaXMuc3RhcnROZXdHYW1lKHNraXBUdXRvcmlhbCksXG4gICAgICBzZWxlY3RDYXJkOiAoY2FyZElkOiBzdHJpbmcpID0+IHRoaXMuc2VsZWN0Q2FyZChjYXJkSWQpLFxuICAgICAgcmF0aWZ5Q3VycmVudENsYXVzZTogKCkgPT4gdGhpcy5yYXRpZnlDdXJyZW50Q2xhdXNlKClcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93U3RhdGUoKTogdm9pZCB7XG4gICAgaWYgKCF3aW5kb3cuZ2FtZSkgcmV0dXJuO1xuICAgIGNvbnN0IGNvYWxpdGlvbiA9IGNvbXB1dGVDb2FsaXRpb25MZWdpdGltYWN5KHRoaXMubWV0ZXJzKTtcbiAgICBjb25zdCBhY3RpdmVGYWN0aW9ucyA9IFt0aGlzLm1ldGVycy5lbXBpcmUsIHRoaXMubWV0ZXJzLnBhcGFjeSwgdGhpcy5tZXRlcnMuY29tbXVuZXNdLmZpbHRlcihcbiAgICAgICh2KSA9PiB2ID4gMFxuICAgICkubGVuZ3RoO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiBjb2FsaXRpb24sXG4gICAgICBsaXZlczogYWN0aXZlRmFjdGlvbnMsXG4gICAgICByb3VuZDogdGhpcy5yb3VuZEluZGV4ICsgMSxcbiAgICAgIHllYXI6IHRoaXMuY3VycmVudFJvdW5kKCkueWVhcixcbiAgICAgIGNvYWxpdGlvbkxlZ2l0aW1hY3k6IGNvYWxpdGlvbixcbiAgICAgIG1ldGVyczogeyAuLi50aGlzLm1ldGVycyB9LFxuICAgICAgc2VsZWN0ZWRDYXJkSWQ6IHRoaXMuc2VsZWN0ZWRDYXJkSWQsXG4gICAgICByYXRpZmllZENvdW50OiB0aGlzLnJhdGlmaWVkLmxlbmd0aCxcbiAgICAgIG91dGNvbWU6IHRoaXMub3V0Y29tZSxcbiAgICAgIHBsYXllcjogeyByb2xlOiAnSW1wZXJpYWwtUGFwYWwgTGVnYWwgTWVkaWF0b3InIH1cbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnVpUm9vdC5pbm5lckhUTUwgPSB0aGlzLnJlbmRlclRpdGxlSHRtbCgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy51aVJvb3QuaW5uZXJIVE1MID0gdGhpcy5yZW5kZXJQbGF5aW5nSHRtbCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnVpUm9vdC5pbm5lckhUTUwgPSB0aGlzLnJlbmRlclN1bW1hcnlIdG1sKCk7XG4gICAgfVxuICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVIdG1sKCk6IHN0cmluZyB7XG4gICAgY29uc3QgYmVzdE1hcmt1cCA9XG4gICAgICB0aGlzLmJlc3RTY29yZSA+IDBcbiAgICAgICAgPyBgPGRpdiBjbGFzcz1cImJlc3QtYmFkZ2VcIj5CZXN0IENvYWxpdGlvbiBMZWdpdGltYWN5OiAke3RoaXMuYmVzdFNjb3JlfSAvIDEwMDwvZGl2PmBcbiAgICAgICAgOiAnJztcblxuICAgIGNvbnN0IGNvbnRpbnVlQnRuID0gdGhpcy5zYXZlZFJ1blxuICAgICAgPyBgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLWdvbGRcIiBkYXRhLWFjdGlvbj1cInJlc3VtZS1ydW5cIj5Db250aW51ZSBTZXNzaW9uIChZZWFyICR7Uk9VTkRTW3RoaXMuc2F2ZWRSdW4ucm91bmRJbmRleF0/LnllYXIgPz8gMTExMX0pPC9idXR0b24+YFxuICAgICAgOiAnJztcblxuICAgIHJldHVybiBgXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cInRpdGxlLXNjcmVlblwiIGFyaWEtbGFiZWw9XCJDcm93biBhbmQgQ3Jvc2llciBUaXRsZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtY3Jlc3RzXCI+XG4gICAgICAgICAgPGltZyBzcmM9XCIke0ZBQ1RJT05fTUVUQS5lbXBpcmUuY3Jlc3R9XCIgYWx0PVwiSG9seSBSb21hbiBFbXBpcmUgQ3Jlc3RcIiAvPlxuICAgICAgICAgIDxpbWcgc3JjPVwiJHtGQUNUSU9OX01FVEEucGFwYWN5LmNyZXN0fVwiIGFsdD1cIlBhcGFjeSBDcmVzdFwiIC8+XG4gICAgICAgICAgPGltZyBzcmM9XCIke0ZBQ1RJT05fTUVUQS5jb21tdW5lcy5jcmVzdH1cIiBhbHQ9XCJJdGFsaWFuIENvbW11bmVzIENyZXN0XCIgLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1leWVicm93XCI+TWVkaWV2YWwgQ29uc3RpdHV0aW9uYWwgRGlwbG9tYWN5IFx1MDBCNyAxMTExXHUyMDEzMTEyMjwvZGl2PlxuICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+Q3Jvd24gJmFtcDsgQ3Jvc2llcjwvaDE+XG4gICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3VidGl0bGVcIj5cbiAgICAgICAgICBTdGVwIHRvIHRoZSBwYXJjaG1lbnQgdHJlYXR5IHRhYmxlIGFzIHRoZSA8c3Ryb25nPkltcGVyaWFsLVBhcGFsIExlZ2FsIE1lZGlhdG9yPC9zdHJvbmc+IGFuZCBmb3JnZSB0aGUgaGlzdG9yaWMgPHN0cm9uZz4xMTIyIENvbmNvcmRhdCBvZiBXb3Jtczwvc3Ryb25nPi5cbiAgICAgICAgPC9wPlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1mYWN0aW9uc1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1mYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICAgIDxzdHJvbmcgc3R5bGU9XCJjb2xvcjogdmFyKC0tY3JpbXNvbik7XCI+SG9seSBSb21hbiBFbXBpcmU8L3N0cm9uZz5cbiAgICAgICAgICAgIDxwPlZhbHVlcyB0ZW1wb3JhbCBhdXRob3JpdHksIGZldWRhbCBsb3lhbHR5IG9mIGJpc2hvcHMsIGFuZCBpbXBlcmlhbCBjb3JvbmF0aW9uIHJpZ2h0cy48L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWZhY3Rpb24tY2FyZFwiPlxuICAgICAgICAgICAgPHN0cm9uZyBzdHlsZT1cImNvbG9yOiAjOGE2MjEyO1wiPlRoZSBQYXBhY3k8L3N0cm9uZz5cbiAgICAgICAgICAgIDxwPlZhbHVlcyBzcGlyaXR1YWwgaW5kZXBlbmRlbmNlLCBmcmVlIGNhbm9uaWNhbCBlbGVjdGlvbnMsIGFuZCBlbmRpbmcgc2ltb255LjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZmFjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgICA8c3Ryb25nIHN0eWxlPVwiY29sb3I6IHZhcigtLWNvbW11bmUtdGVhbCk7XCI+SXRhbGlhbiBDb21tdW5lczwvc3Ryb25nPlxuICAgICAgICAgICAgPHA+VmFsdWUgc2VsZi1nb3Zlcm5hbmNlLCB0cmFkZSBjaGFydGVycywgYW5kIHByb3RlY3Rpb24gZnJvbSBhcmJpdHJhcnkgdGF4ZXMuPC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgZGF0YS1hY3Rpb249XCJzdGFydC1uZXdcIj5CZWdpbiBNZWRpYXRpb24gKFdpdGggR3VpZGUpPC9idXR0b24+XG4gICAgICAgICAgJHtjb250aW51ZUJ0bn1cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcGFyY2htZW50XCIgZGF0YS1hY3Rpb249XCJvcGVuLWdsb3NzYXJ5XCI+UGxhaW4tTGFuZ3VhZ2UgR2xvc3Nhcnk8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICR7YmVzdE1hcmt1cH1cbiAgICAgIDwvc2VjdGlvbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQbGF5aW5nSHRtbCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IHJvdW5kID0gdGhpcy5jdXJyZW50Um91bmQoKTtcbiAgICBjb25zdCBzZWxlY3RlZCA9IHRoaXMuc2VsZWN0ZWRDYXJkKCk7XG4gICAgY29uc3QgcHJldmlldyA9IHRoaXMuY29tcHV0ZVByZXZpZXdNZXRlcnMoKTtcbiAgICBjb25zdCBkZWx0YXMgPSBzZWxlY3RlZCA/IHRoaXMuY29tcHV0ZUVmZmVjdGl2ZURlbHRhcyhzZWxlY3RlZCkgOiBudWxsO1xuICAgIGNvbnN0IGNvYWxpdGlvbiA9IGNvbXB1dGVDb2FsaXRpb25MZWdpdGltYWN5KHRoaXMubWV0ZXJzKTtcbiAgICBjb25zdCBwcmV2aWV3Q29hbGl0aW9uID0gcHJldmlldyA/IGNvbXB1dGVDb2FsaXRpb25MZWdpdGltYWN5KHByZXZpZXcpIDogbnVsbDtcbiAgICBjb25zdCBjb2FsaXRpb25EZWx0YSA9IHByZXZpZXdDb2FsaXRpb24gIT09IG51bGwgPyBwcmV2aWV3Q29hbGl0aW9uIC0gY29hbGl0aW9uIDogMDtcblxuICAgIGNvbnN0IHJlbmRlck1ldGVyID0gKGlkOiBGYWN0aW9uSWQpID0+IHtcbiAgICAgIGNvbnN0IG1ldGEgPSBGQUNUSU9OX01FVEFbaWRdO1xuICAgICAgY29uc3QgdmFsID0gdGhpcy5tZXRlcnNbaWRdO1xuICAgICAgY29uc3QgZCA9IGRlbHRhcyA/IGRlbHRhc1tpZF0gOiAwO1xuICAgICAgY29uc3Qgc2hvd25WYWwgPSBwcmV2aWV3ID8gcHJldmlld1tpZF0gOiB2YWw7XG4gICAgICBjb25zdCBpc0xvdyA9IHNob3duVmFsIDwgMzA7XG4gICAgICBjb25zdCBkZWx0YUJhZGdlID1cbiAgICAgICAgZGVsdGFzICYmIGQgIT09IDBcbiAgICAgICAgICA/IGA8c3BhbiBjbGFzcz1cIm1ldGVyLWRlbHRhICR7ZCA+IDAgPyAnZGVsdGEtcG9zJyA6ICdkZWx0YS1uZWcnfVwiPiR7Zm9ybWF0RGVsdGEoZCl9PC9zcGFuPmBcbiAgICAgICAgICA6ICcnO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWJveCAke2lzTG93ID8gJ21ldGVyLWxvdycgOiAnJ31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItaGVhZFwiPlxuICAgICAgICAgICAgPGltZyBjbGFzcz1cIm1ldGVyLWNyZXN0XCIgc3JjPVwiJHttZXRhLmNyZXN0fVwiIGFsdD1cIiR7bWV0YS5zaG9ydH1cIiAvPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRlci1sYWJlbFwiPiR7bWV0YS5zaG9ydH08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLXZhbFwiPiR7dmFsfSR7ZGVsdGFCYWRnZX08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItZmlsbCAke21ldGEuZmlsbENsYXNzfVwiIHN0eWxlPVwid2lkdGg6ICR7c2hvd25WYWx9JTtcIj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH07XG5cbiAgICBjb25zdCBjb2FsaXRpb25EZWx0YUJhZGdlID1cbiAgICAgIHByZXZpZXcgJiYgY29hbGl0aW9uRGVsdGEgIT09IDBcbiAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJtZXRlci1kZWx0YSAke2NvYWxpdGlvbkRlbHRhID4gMCA/ICdkZWx0YS1wb3MnIDogJ2RlbHRhLW5lZyd9XCI+JHtmb3JtYXREZWx0YShjb2FsaXRpb25EZWx0YSl9PC9zcGFuPmBcbiAgICAgICAgOiAnJztcblxuICAgIGNvbnN0IGNyaXNpc0h0bWwgPSByb3VuZC5jcmlzaXNcbiAgICAgID8gYDxkaXYgY2xhc3M9XCJjcmlzaXMtYmFubmVyXCI+PHN0cm9uZz4ke3JvdW5kLmNyaXNpcy50aXRsZX08L3N0cm9uZz4gJHthbm5vdGF0ZUdsb3NzYXJ5SHRtbChyb3VuZC5jcmlzaXMuZGVzY3JpcHRpb24pfTwvZGl2PmBcbiAgICAgIDogJyc7XG5cbiAgICBjb25zdCB2ZXJiID0gdGhpcy5pc0NvYXJzZVBvaW50ZXIgPyAnVGFwJyA6ICdDbGljayc7XG4gICAgY29uc3QgbWVkaWF0ZVVubG9ja2VkID0gcm91bmQucm91bmROdW1iZXIgPj0gMjtcbiAgICBjb25zdCByZWRsaW5lVW5sb2NrZWQgPSBCb29sZWFuKHJvdW5kLnVubG9ja3NSZWRsaW5lICYmIHNlbGVjdGVkPy5yZWRsaW5lcz8ubGVuZ3RoKTtcblxuICAgIGxldCBkcmFmdEh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZHJhZnQtZW1wdHlcIj5cbiAgICAgICAgPHN0cm9uZz5UcmVhdHkgRHJhZnQgU2Nyb2xsIEF3YWl0aW5nIENsYXVzZTwvc3Ryb25nPlxuICAgICAgICA8cD4ke3ZlcmJ9IGFueSBDbGF1c2UgQ2FyZCBiZWxvdyB0byBwcmV2aWV3IGl0cyB3b3JkaW5nLCBpbnNwZWN0IGxlZ2FsIHRlcm1zLCBhbmQgc2VlIGhvdyBhbGwgdGhyZWUgZmFjdGlvbnMgcmVzcG9uZCBiZWZvcmUgc3RhbXBpbmcgdGhlIHdheCBzZWFscy48L3A+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgaWYgKHNlbGVjdGVkICYmIGRlbHRhcykge1xuICAgICAgY29uc3QgYWN0aXZlUmVkbGluZSA9XG4gICAgICAgIHJlZGxpbmVVbmxvY2tlZCAmJiBzZWxlY3RlZC5yZWRsaW5lc1xuICAgICAgICAgID8gc2VsZWN0ZWQucmVkbGluZXMuZmluZCgocikgPT4gci5pZCA9PT0gdGhpcy5zZWxlY3RlZFJlZGxpbmVJZCkgPz8gc2VsZWN0ZWQucmVkbGluZXNbMF1cbiAgICAgICAgICA6IG51bGw7XG5cbiAgICAgIGNvbnN0IHJlZGxpbmVNYXJrdXAgPSByZWRsaW5lVW5sb2NrZWQgJiYgc2VsZWN0ZWQucmVkbGluZXNcbiAgICAgICAgPyBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlZGxpbmUtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicmVkbGluZS10aXRsZVwiPlxuICAgICAgICAgICAgICA8c3Bhbj5SZWRsaW5lIC8gQW1lbmQgU3ViLUNsYXVzZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4+RWRpdCBiZWZvcmUgc2VhbGluZzwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJlZGxpbmUtb3B0aW9uc1wiPlxuICAgICAgICAgICAgICAke3NlbGVjdGVkLnJlZGxpbmVzXG4gICAgICAgICAgICAgICAgLm1hcCgocmwpID0+IHtcbiAgICAgICAgICAgICAgICAgIGNvbnN0IGFjdGl2ZSA9IGFjdGl2ZVJlZGxpbmU/LmlkID09PSBybC5pZDtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwicmVkbGluZS1jaGlwICR7YWN0aXZlID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLWFjdGlvbj1cInNlbGVjdC1yZWRsaW5lXCIgZGF0YS1yZWRsaW5lLWlkPVwiJHtybC5pZH1cIj5cbiAgICAgICAgICAgICAgICAgICAgICAke3JsLmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICR7YWN0aXZlUmVkbGluZSA/IGA8ZGl2IGNsYXNzPVwicmVkbGluZS1ub3RlXCI+JHthY3RpdmVSZWRsaW5lLnNob3J0RGVzY308L2Rpdj5gIDogJyd9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGBcbiAgICAgICAgOiAnJztcblxuICAgICAgY29uc3QgbWVkaWF0ZU1hcmt1cCA9IG1lZGlhdGVVbmxvY2tlZFxuICAgICAgICA/IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWVkaWF0ZS1yb3dcIj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwibWVkaWF0ZS1idG4gJHt0aGlzLm1lZGlhdGVkVGhpc1JvdW5kID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLWFjdGlvbj1cInRvZ2dsZS1tZWRpYXRlXCI+XG4gICAgICAgICAgICAgICR7dGhpcy5tZWRpYXRlZFRoaXNSb3VuZCA/ICdcdTI3MTMgU2h1dHRsZSBNZWRpYXRpb24gQWN0aXZlICgrNiB0byBoYXJzaGVzdCBwZW5hbHR5KScgOiAnXHUyNzI2IE1lZGlhdGUgQ29tcHJvbWlzZSAoKzYgdG8gaGFyc2hlc3QgcGVuYWx0eSknfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGBcbiAgICAgICAgOiAnJztcblxuICAgICAgZHJhZnRIdG1sID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhZnQtY2xhdXNlLWhlYWRcIj5cbiAgICAgICAgICA8aDMgY2xhc3M9XCJkcmFmdC1jbGF1c2UtbmFtZVwiPiR7c2VsZWN0ZWQudGl0bGV9PC9oMz5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImRyYWZ0LWNsYXVzZS10YWdcIj4ke3NlbGVjdGVkLmNhdGVnb3J5fTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwiZHJhZnQtY2xhdXNlLXRleHRcIj4ke2Fubm90YXRlR2xvc3NhcnlIdG1sKHNlbGVjdGVkLmRyYWZ0VGV4dCl9PC9wPlxuICAgICAgICAke3JlZGxpbmVNYXJrdXB9XG4gICAgICAgICR7bWVkaWF0ZU1hcmt1cH1cbiAgICAgICAgPGRpdiBjbGFzcz1cImRyYWZ0LXByZWNlZGVudC1wcmV2aWV3XCI+XG4gICAgICAgICAgPHN0cm9uZz5Db25zdGl0dXRpb25hbCBQcmVjZWRlbnQ6PC9zdHJvbmc+ICR7c2VsZWN0ZWQucHJlY2VkZW50Tm90ZX1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGNvbnN0IHJlbmRlclNlYWxTbG90ID0gKGlkOiBGYWN0aW9uSWQpID0+IHtcbiAgICAgIGNvbnN0IG1ldGEgPSBGQUNUSU9OX01FVEFbaWRdO1xuICAgICAgY29uc3QgbmV4dFZhbCA9IHByZXZpZXcgPyBwcmV2aWV3W2lkXSA6IHRoaXMubWV0ZXJzW2lkXTtcbiAgICAgIGNvbnN0IGQgPSBkZWx0YXMgPyBkZWx0YXNbaWRdIDogMDtcbiAgICAgIGNvbnN0IHN0YXR1c0NsYXNzID0gbmV4dFZhbCA8PSAwID8gJ2RhbmdlcicgOiBkID49IDAgPyAnb2snIDogbmV4dFZhbCA8IDMwID8gJ2RhbmdlcicgOiAndGVuc2UnO1xuICAgICAgY29uc3Qgc3RhdHVzTGFiZWwgPSAhc2VsZWN0ZWRcbiAgICAgICAgPyAnQXdhaXRpbmcnXG4gICAgICAgIDogbmV4dFZhbCA8PSAwXG4gICAgICAgICAgPyAnV2Fsa291dCEnXG4gICAgICAgICAgOiBkID49IDRcbiAgICAgICAgICAgID8gJ0VuZG9yc2VzJ1xuICAgICAgICAgICAgOiBkID49IDBcbiAgICAgICAgICAgICAgPyAnQWNjZXB0cydcbiAgICAgICAgICAgICAgOiBuZXh0VmFsIDwgMzBcbiAgICAgICAgICAgICAgICA/ICdQcm90ZXN0cyEnXG4gICAgICAgICAgICAgICAgOiAnUmVsdWN0YW50JztcblxuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInNlYWwtc2xvdFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWFsLXJpbmcgJHtzZWxlY3RlZCA/IChuZXh0VmFsIDw9IDAgPyAnd2FybicgOiAncHJldmlldycpIDogJyd9ICR7dGhpcy5zdGFtcEZsYXNoID8gJ3N0YW1wZWQnIDogJyd9XCI+XG4gICAgICAgICAgICAke3NlbGVjdGVkICYmIG5leHRWYWwgPiAwID8gYDxpbWcgc3JjPVwiJHttZXRhLnNlYWx9XCIgYWx0PVwiJHttZXRhLnNob3J0fSBXYXggU2VhbFwiIC8+YCA6ICcnfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwic2VhbC1uYW1lXCI+JHttZXRhLnNob3J0fTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInNlYWwtc3RhdHVzICR7c3RhdHVzQ2xhc3N9XCI+JHtzdGF0dXNMYWJlbH08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9O1xuXG4gICAgY29uc3QgY2FyZHNIdG1sID0gcm91bmQuY2FyZHNcbiAgICAgIC5tYXAoKGNhcmQpID0+IHtcbiAgICAgICAgY29uc3QgaXNTZWwgPSBjYXJkLmlkID09PSB0aGlzLnNlbGVjdGVkQ2FyZElkO1xuICAgICAgICBjb25zdCBkID0gY2FyZC5iYXNlRGVsdGFzO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiY2xhdXNlLWNhcmQgJHtpc1NlbCA/ICdzZWxlY3RlZCcgOiAnJ31cIiBkYXRhLWFjdGlvbj1cInNlbGVjdC1jYXJkXCIgZGF0YS1jYXJkLWlkPVwiJHtjYXJkLmlkfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtdG9wXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7Y2FyZC50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC1iYWRnZVwiPiR7Y2FyZC5jYXRlZ29yeX08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwiY2FyZC1kZXNjXCI+JHtjYXJkLnN1bW1hcnl9PC9wPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtaW1wYWN0c1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImltcGFjdC1waWxsIGltcGFjdC1lbXBpcmVcIj5FbXBpcmUgJHtmb3JtYXREZWx0YShkLmVtcGlyZSl9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImltcGFjdC1waWxsIGltcGFjdC1wYXBhY3lcIj5QYXBhY3kgJHtmb3JtYXREZWx0YShkLnBhcGFjeSl9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImltcGFjdC1waWxsIGltcGFjdC1jb21tdW5lc1wiPkNvbW11bmVzICR7Zm9ybWF0RGVsdGEoZC5jb21tdW5lcyl9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgbXV0ZUxhYmVsID0gdHJlYXR5QXVkaW8uaXNNdXRlZCgpID8gJ1x1RDgzRFx1REQwNyBTb3VuZCBPZmYnIDogJ1x1MjY2QSBTb3VuZCBPbic7XG5cbiAgICBjb25zdCB0dXRvcmlhbFN0ZXAgPVxuICAgICAgIXRoaXMudHV0b3JpYWxEb25lICYmIHRoaXMucm91bmRJbmRleCA9PT0gMFxuICAgICAgICA/IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwSW5kZXhdXG4gICAgICAgIDogbnVsbDtcblxuICAgIGNvbnN0IHR1dG9yaWFsQmFubmVySHRtbCA9IHR1dG9yaWFsU3RlcFxuICAgICAgPyBgXG4gICAgICAgIDxhc2lkZSBjbGFzcz1cInR1dG9yaWFsLWJhbm5lclwiIGFyaWEtbGFiZWw9XCJJbnRlcmFjdGl2ZSBNZWRpYXRvciBHdWlkZVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1iYW5uZXItY29weVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci1leWVicm93XCI+JHt0dXRvcmlhbFN0ZXAuZXllYnJvd308L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1iYW5uZXItdGl0bGVcIj4ke3R1dG9yaWFsU3RlcC50aXRsZX08L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1iYW5uZXItYm9keVwiPiR7YW5ub3RhdGVHbG9zc2FyeUh0bWwodHV0b3JpYWxTdGVwLmJvZHkpfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci10aXBcIj4ke3R1dG9yaWFsU3RlcC50aXB9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcGFyY2htZW50IGJ0bi1zbVwiIGRhdGEtYWN0aW9uPVwidHV0b3JpYWwtc2tpcFwiPlNraXAgR3VpZGU8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIGRhdGEtYWN0aW9uPVwidHV0b3JpYWwtbmV4dFwiPiR7dHV0b3JpYWxTdGVwLmN0YUxhYmVsfTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2FzaWRlPlxuICAgICAgYFxuICAgICAgOiB0aGlzLmFjdGl2ZVdpemFyZFxuICAgICAgICA/IGBcbiAgICAgICAgICA8YXNpZGUgY2xhc3M9XCJ0dXRvcmlhbC1iYW5uZXJcIiBhcmlhLWxhYmVsPVwiRGlwbG9tYXRpYyBDb25jZXB0IEd1aWRlXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtYmFubmVyLWNvcHlcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci1leWVicm93XCI+JHt0aGlzLmFjdGl2ZVdpemFyZC5leWVicm93fTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtYmFubmVyLXRpdGxlXCI+JHt0aGlzLmFjdGl2ZVdpemFyZC50aXRsZX08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci1ib2R5XCI+JHthbm5vdGF0ZUdsb3NzYXJ5SHRtbCh0aGlzLmFjdGl2ZVdpemFyZC5ib2R5KX08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci10aXBcIj4ke3RoaXMuYWN0aXZlV2l6YXJkLnRpcH08L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWJhbm5lci1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIGRhdGEtYWN0aW9uPVwiZGlzbWlzcy13aXphcmRcIj5Hb3QgSXQ8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvYXNpZGU+XG4gICAgICAgIGBcbiAgICAgICAgOiAnJztcblxuICAgIHJldHVybiBgXG4gICAgICA8aGVhZGVyIGNsYXNzPVwiaHVkLWJhclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWVyYVwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXllYXJcIj5ZZWFyICR7cm91bmQueWVhcn08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtcm91bmRcIj5Sb3VuZCAke3JvdW5kLnJvdW5kTnVtYmVyfSBvZiAke1JPVU5EUy5sZW5ndGh9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLW1ldGVyc1wiPlxuICAgICAgICAgICR7cmVuZGVyTWV0ZXIoJ2VtcGlyZScpfVxuICAgICAgICAgICR7cmVuZGVyTWV0ZXIoJ3BhcGFjeScpfVxuICAgICAgICAgICR7cmVuZGVyTWV0ZXIoJ2NvbW11bmVzJyl9XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWJveCAkeyhwcmV2aWV3Q29hbGl0aW9uID8/IGNvYWxpdGlvbikgPCAzNSA/ICdtZXRlci1sb3cnIDogJyd9XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItaGVhZFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLWxhYmVsXCI+Q29hbGl0aW9uIFN0YWJpbGl0eTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRlci12YWxcIj4ke2NvYWxpdGlvbn0ke2NvYWxpdGlvbkRlbHRhQmFkZ2V9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWZpbGwgZmlsbC1jb2FsaXRpb25cIiBzdHlsZT1cIndpZHRoOiAke3ByZXZpZXdDb2FsaXRpb24gPz8gY29hbGl0aW9ufSU7XCI+PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC10b29sc1wiPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiaHVkLXRvb2wtYnRuXCIgZGF0YS1hY3Rpb249XCJvcGVuLWdsb3NzYXJ5XCIgdGl0bGU9XCJQbGFpbi1MYW5ndWFnZSBHbG9zc2FyeVwiPkdsb3NzYXJ5PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJodWQtdG9vbC1idG5cIiBkYXRhLWFjdGlvbj1cIm9wZW4tcHJlY2VkZW50c1wiIHRpdGxlPVwiUmF0aWZpZWQgUHJlY2VkZW50c1wiPkxlZGdlciAoJHt0aGlzLnJhdGlmaWVkLmxlbmd0aH0pPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJodWQtdG9vbC1idG5cIiBkYXRhLWFjdGlvbj1cInRvZ2dsZS1tdXRlXCIgdGl0bGU9XCJUb2dnbGUgQXVkaW9cIj4ke211dGVMYWJlbH08L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2hlYWRlcj5cblxuICAgICAgJHt0dXRvcmlhbEJhbm5lckh0bWx9XG5cbiAgICAgIDxtYWluIGNsYXNzPVwidGFibGUtd29ya3NwYWNlXCI+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwidHJlYXR5LXNjcm9sbFwiIGFyaWEtbGFiZWw9XCJUcmVhdHkgRHJhZnQgU2Nyb2xsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjcm9sbC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxoMiBjbGFzcz1cInNjcm9sbC10aXRsZVwiPiR7cm91bmQudGl0bGV9PC9oMj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic2Nyb2xsLXllYXItdGFnXCI+JHtyb3VuZC5sb2NhdGlvbn0gXHUwMEI3ICR7cm91bmQueWVhcn08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJzY3JvbGwtY29udGV4dFwiPiR7YW5ub3RhdGVHbG9zc2FyeUh0bWwocm91bmQuY29udGV4dCl9PC9wPlxuICAgICAgICAgICR7Y3Jpc2lzSHRtbH1cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmFmdC1ncmlkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhZnQtY2xhdXNlLXBhbmVsICR7c2VsZWN0ZWQgPyAnaGFzLWNsYXVzZScgOiAnJ31cIj5cbiAgICAgICAgICAgICAgJHtkcmFmdEh0bWx9XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlYWwtcGFuZWxcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlYWwtcGFuZWwtdGl0bGVcIj5UcmktRmFjdGlvbiBXYXggU2VhbHM8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlYWwtc2xvdHNcIj5cbiAgICAgICAgICAgICAgICAke3JlbmRlclNlYWxTbG90KCdlbXBpcmUnKX1cbiAgICAgICAgICAgICAgICAke3JlbmRlclNlYWxTbG90KCdwYXBhY3knKX1cbiAgICAgICAgICAgICAgICAke3JlbmRlclNlYWxTbG90KCdjb21tdW5lcycpfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCJcbiAgICAgICAgICAgICAgICBkYXRhLWFjdGlvbj1cInJhdGlmeVwiXG4gICAgICAgICAgICAgICAgJHtzZWxlY3RlZCA/ICcnIDogJ2Rpc2FibGVkJ31cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICR7cm91bmQucm91bmROdW1iZXIgPT09IFJPVU5EUy5sZW5ndGggPyAnU3RhbXAgRmluYWwgQ29uY29yZGF0IFNlYWxzJyA6ICdTdGFtcCBXYXggU2VhbHMgJiBSYXRpZnknfVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjYXJkcy1oYW5kXCIgYXJpYS1sYWJlbD1cIkNsYXVzZSBDYXJkc1wiPlxuICAgICAgICAgICR7Y2FyZHNIdG1sfVxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICA8L21haW4+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3VtbWFyeUh0bWwoKTogc3RyaW5nIHtcbiAgICBjb25zdCBjb2FsaXRpb24gPSBjb21wdXRlQ29hbGl0aW9uTGVnaXRpbWFjeSh0aGlzLm1ldGVycyk7XG4gICAgY29uc3QgaXNWaWN0b3J5ID0gdGhpcy5vdXRjb21lID09PSAncmF0aWZpZWQnO1xuICAgIGNvbnN0IGdyYWRlID1cbiAgICAgIGNvYWxpdGlvbiA+PSA4MFxuICAgICAgICA/ICdNYXN0ZXIgQ29uc3RpdHV0aW9uYWwgTWVkaWF0b3InXG4gICAgICAgIDogY29hbGl0aW9uID49IDY1XG4gICAgICAgICAgPyAnU2tpbGxlZCBDb25jb3JkYXQgRW52b3knXG4gICAgICAgICAgOiBjb2FsaXRpb24gPj0gNDVcbiAgICAgICAgICAgID8gJ0ZyYWdpbGUgUGVhY2UgQnJva2VyJ1xuICAgICAgICAgICAgOiAnU3RyYWluZWQgU2V0dGxlbWVudCc7XG5cbiAgICBjb25zdCBwcmVjZWRlbnRJdGVtcyA9XG4gICAgICB0aGlzLnJhdGlmaWVkLmxlbmd0aCA+IDBcbiAgICAgICAgPyB0aGlzLnJhdGlmaWVkXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAocikgPT4gYFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJlY2VkZW50LWl0ZW1cIj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPlllYXIgJHtyLnllYXJ9IFx1MDBCNyAke3IuY2xhdXNlVGl0bGV9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgJHtyLnJlZGxpbmVMYWJlbCA/IGAgPGVtPigke3IucmVkbGluZUxhYmVsfSk8L2VtPmAgOiAnJ31cbiAgICAgICAgICAgICAgICAke3IubWVkaWF0ZWQgPyAnIFx1MDBCNyA8c3Ryb25nPlNodXR0bGUgTWVkaWF0ZWQ8L3N0cm9uZz4nIDogJyd9XG4gICAgICAgICAgICAgICAgPGRpdj4ke3IucHJlY2VkZW50Tm90ZX08L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICBgXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJylcbiAgICAgICAgOiAnPGRpdiBjbGFzcz1cInByZWNlZGVudC1pdGVtXCI+Tm8gY2xhdXNlcyB3ZXJlIHJhdGlmaWVkIGJlZm9yZSBuZWdvdGlhdGlvbnMgY29sbGFwc2VkLjwvZGl2Pic7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPHNlY3Rpb24gY2xhc3M9XCJzdW1tYXJ5LXNjcmVlblwiIGFyaWEtbGFiZWw9XCJUcmVhdHkgU3VtbWFyeSBhbmQgUHJlY2VkZW50IExlZGdlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1oZWFkZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zZWFsc1wiPlxuICAgICAgICAgICAgPGltZyBzcmM9XCIke0ZBQ1RJT05fTUVUQS5lbXBpcmUuc2VhbH1cIiBhbHQ9XCJJbXBlcmlhbCBDcmltc29uIFNlYWxcIiAvPlxuICAgICAgICAgICAgPGltZyBzcmM9XCIke0ZBQ1RJT05fTUVUQS5wYXBhY3kuc2VhbH1cIiBhbHQ9XCJQYXBhbCBHb2xkIFNlYWxcIiAvPlxuICAgICAgICAgICAgPGltZyBzcmM9XCIke0ZBQ1RJT05fTUVUQS5jb21tdW5lcy5zZWFsfVwiIGFsdD1cIkNvbW11bmUgVGVhbCBTZWFsXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZXllYnJvd1wiPiR7aXNWaWN0b3J5ID8gJzExMjIgQ29uY29yZGF0IG9mIFdvcm1zIFJhdGlmaWVkJyA6ICdUcmVhdHkgQXNzZW1ibHkgQ29sbGFwc2VkJ308L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+JHtpc1ZpY3RvcnkgPyBncmFkZSA6ICdOZWdvdGlhdGlvbnMgRGlzc29sdmVkJ308L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3VidGl0bGVcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGlzVmljdG9yeVxuICAgICAgICAgICAgICAgID8gJ0FsbCB0aHJlZSBwYXJ0aWVzIGhhdmUgYWZmaXhlZCB0aGVpciB3YXggc2VhbHMgdG8gdGhlIHBhcmNobWVudCwgZXN0YWJsaXNoaW5nIGEgY29uc3RpdHV0aW9uYWwgYmFsYW5jZSBhY3Jvc3MgRXVyb3BlLidcbiAgICAgICAgICAgICAgICA6IHRoaXMuY29sbGFwc2VSZWFzb25cbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L3A+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXNjb3Jlc1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXNjb3JlLXRpbGVcIj5cbiAgICAgICAgICAgIDxzcGFuPkltcGVyaWFsIENyb3duPC9zcGFuPlxuICAgICAgICAgICAgPHN0cm9uZyBzdHlsZT1cImNvbG9yOiB2YXIoLS1jcmltc29uKTtcIj4ke3RoaXMubWV0ZXJzLmVtcGlyZX08L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zY29yZS10aWxlXCI+XG4gICAgICAgICAgICA8c3Bhbj5QYXBhbCBDcm9zaWVyPC9zcGFuPlxuICAgICAgICAgICAgPHN0cm9uZyBzdHlsZT1cImNvbG9yOiAjOGE2MjEyO1wiPiR7dGhpcy5tZXRlcnMucGFwYWN5fTwvc3Ryb25nPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXNjb3JlLXRpbGVcIj5cbiAgICAgICAgICAgIDxzcGFuPkl0YWxpYW4gQ29tbXVuZXM8L3NwYW4+XG4gICAgICAgICAgICA8c3Ryb25nIHN0eWxlPVwiY29sb3I6IHZhcigtLWNvbW11bmUtdGVhbCk7XCI+JHt0aGlzLm1ldGVycy5jb21tdW5lc308L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zY29yZS10aWxlXCI+XG4gICAgICAgICAgICA8c3Bhbj5Db2FsaXRpb24gTGVnaXRpbWFjeTwvc3Bhbj5cbiAgICAgICAgICAgIDxzdHJvbmcgc3R5bGU9XCJjb2xvcjogdmFyKC0tY29hbGl0aW9uLXJveWFsKTtcIj4ke2NvYWxpdGlvbn08L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8aDMgc3R5bGU9XCJmb250LWZhbWlseTogdmFyKC0tZm9udC1kaXNwbGF5KTsgZm9udC1zaXplOiAyMHB4OyBtYXJnaW4tYm90dG9tOiA2cHg7XCI+UHJlY2VkZW50IExlZGdlcjwvaDM+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByZWNlZGVudC1saXN0XCI+JHtwcmVjZWRlbnRJdGVtc308L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhpc3RvcnktY29tcGFyZVwiPlxuICAgICAgICAgIDxoMz5IaXN0b3JpY2FsIENvbXBhcmlzb246IFRoZSBSZWFsIDExMjIgQ29uY29yZGF0IG9mIFdvcm1zPC9oMz5cbiAgICAgICAgICA8cD5cbiAgICAgICAgICAgIEluIFNlcHRlbWJlciAxMTIyLCByZWFsIG1lZGlldmFsIGRpcGxvbWF0cyBlbmRlZCB0aGUgNTAteWVhciBJbnZlc3RpdHVyZSBDb250cm92ZXJzeSB1c2luZyB0aGUgZXhhY3QgbGVnYWwgZGlzdGluY3Rpb24geW91IHByYWN0aWNlZDpcbiAgICAgICAgICAgIDxzdHJvbmc+c2VwYXJhdGluZyBzcGlyaXR1YWwgb2ZmaWNlIChyaW5nICZhbXA7IGNyb3NpZXIpIGZyb20gZWFydGhseSBsYW5kcyAoSW1wZXJpYWwgc2NlcHRlcik8L3N0cm9uZz4uXG4gICAgICAgICAgICBCaXNob3BzIHdlcmUgZWxlY3RlZCBmcmVlbHkgYnkgY2xlcmd5LCB3aGlsZSB0aGUgRW1wZXJvciBrZXB0IGEgZGlzdGluY3QgY2l2aWMgaG9tYWdlIGNlcmVtb255XHUyMDE0ZmFzdGVyIGluIEdlcm1hbnkgYW5kIGFmdGVyIGNvbnNlY3JhdGlvbiBpbiBJdGFseS5cbiAgICAgICAgICAgIE1lYW53aGlsZSwgbm9ydGhlcm4gSXRhbGlhbiBjaXR5LXN0YXRlcyBsZXZlcmFnZWQgdGhlIGNvbXByb21pc2UgdG8gZXhwYW5kIHRoZWlyIHNlbGYtZ292ZXJuaW5nIDxzdHJvbmc+Y29tbXVuZSBjaGFydGVyczwvc3Ryb25nPiwgbGF5aW5nIGVhcmx5IHJvb3RzIGZvciBtb2Rlcm4gc2VwYXJhdGlvbiBvZiBjaHVyY2ggYW5kIHN0YXRlLCBjb250cmFjdCByZWRsaW5pbmcsIGFuZCBtdW5pY2lwYWwgZGVtb2NyYWN5IVxuICAgICAgICAgIDwvcD5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtYWN0aW9uPVwic3RhcnQtc2tpcC10dXRvcmlhbFwiPk5lZ290aWF0ZSBBZ2FpbjwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wYXJjaG1lbnRcIiBkYXRhLWFjdGlvbj1cIm9wZW4tZ2xvc3NhcnlcIj5SZXZpZXcgR2xvc3Nhcnk8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTW9kYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLm1vZGFsKSB7XG4gICAgICB0aGlzLnVpUm9vdC5jbGFzc0xpc3QucmVtb3ZlKCdtb2RhbC1vcGVuLWluZXJ0Jyk7XG4gICAgICB0aGlzLnVpUm9vdC5yZW1vdmVBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJyk7XG4gICAgICB0aGlzLm1vZGFsUm9vdC5pbm5lckhUTUwgPSAnJztcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnVpUm9vdC5jbGFzc0xpc3QuYWRkKCdtb2RhbC1vcGVuLWluZXJ0Jyk7XG4gICAgdGhpcy51aVJvb3Quc2V0QXR0cmlidXRlKCdhcmlhLWhpZGRlbicsICd0cnVlJyk7XG5cbiAgICBpZiAodGhpcy5tb2RhbC50eXBlID09PSAndHV0b3JpYWwnKSB7XG4gICAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBJbmRleF07XG4gICAgICB0aGlzLm1vZGFsUm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZXllYnJvd1wiPiR7c3RlcC5leWVicm93fTwvZGl2PlxuICAgICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3N0ZXAudGl0bGV9PC9oMj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwibW9kYWwtYm9keVwiPiR7YW5ub3RhdGVHbG9zc2FyeUh0bWwoc3RlcC5ib2R5KX08L3A+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtdGlwXCI+JHtzdGVwLnRpcH08L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wYXJjaG1lbnQgYnRuLXNtXCIgZGF0YS1hY3Rpb249XCJ0dXRvcmlhbC1za2lwXCI+U2tpcCBHdWlkZTwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtYWN0aW9uPVwidHV0b3JpYWwtbmV4dFwiPiR7c3RlcC5jdGFMYWJlbH08L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubW9kYWwudHlwZSA9PT0gJ3dpemFyZCcpIHtcbiAgICAgIHRoaXMubW9kYWxSb290LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIiByb2xlPVwiZGlhbG9nXCIgYXJpYS1tb2RhbD1cInRydWVcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1leWVicm93XCI+JHt0aGlzLm1vZGFsLmV5ZWJyb3cgPz8gJ05ldyBDb25jZXB0J308L2Rpdj5cbiAgICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHt0aGlzLm1vZGFsLnRpdGxlID8/ICcnfTwvaDI+XG4gICAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke2Fubm90YXRlR2xvc3NhcnlIdG1sKHRoaXMubW9kYWwuYm9keSA/PyAnJyl9PC9wPlxuICAgICAgICAgICAgJHt0aGlzLm1vZGFsLnRpcCA/IGA8ZGl2IGNsYXNzPVwibW9kYWwtdGlwXCI+JHt0aGlzLm1vZGFsLnRpcH08L2Rpdj5gIDogJyd9XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtbW9kYWxcIj5Hb3QgSXQgXHUyMDE0IENvbnRpbnVlPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1vZGFsLnR5cGUgPT09ICd0ZXJtJyAmJiB0aGlzLm1vZGFsLnRlcm1JZCkge1xuICAgICAgY29uc3QgZW50cnkgPSBmaW5kR2xvc3NhcnlFbnRyeSh0aGlzLm1vZGFsLnRlcm1JZCk7XG4gICAgICBpZiAoIWVudHJ5KSB7XG4gICAgICAgIHRoaXMubW9kYWwgPSBudWxsO1xuICAgICAgICB0aGlzLm1vZGFsUm9vdC5pbm5lckhUTUwgPSAnJztcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5tb2RhbFJvb3QuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5QbGFpbi1MYW5ndWFnZSBWb2NhYnVsYXJ5PC9kaXY+XG4gICAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7ZW50cnkudGVybX08L2gyPlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+JHtlbnRyeS5wbGFpbkRlZmluaXRpb259PC9wPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXRpcFwiPjxzdHJvbmc+UmVhbC1Xb3JsZCBDb25uZWN0aW9uOjwvc3Ryb25nPiAke2VudHJ5LnJlYWxXb3JsZEFuYWxvZ3l9PC9kaXY+XG4gICAgICAgICAgICA8cCBzdHlsZT1cImZvbnQtc2l6ZTogMTMuNXB4OyBjb2xvcjogdmFyKC0taW5rLW11dGVkKTtcIj48c3Ryb25nPkhpc3RvcnkgTm90ZTo8L3N0cm9uZz4gJHtlbnRyeS5oaXN0b3JpY2FsTm90ZX08L3A+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcGFyY2htZW50IGJ0bi1zbVwiIGRhdGEtYWN0aW9uPVwib3Blbi1nbG9zc2FyeVwiPk9wZW4gRnVsbCBHbG9zc2FyeTwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtbW9kYWxcIj5DbG9zZTwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5tb2RhbC50eXBlID09PSAnZ2xvc3NhcnknKSB7XG4gICAgICB0aGlzLm1vZGFsUm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZXllYnJvd1wiPktcdTIwMTMxMiAmYW1wOyBGYW1pbHkgUmVmZXJlbmNlPC9kaXY+XG4gICAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPlBsYWluLUxhbmd1YWdlIERpcGxvbWF0aWMgR2xvc3Nhcnk8L2gyPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWxpc3RcIj5cbiAgICAgICAgICAgICAgJHtHTE9TU0FSWV9FTlRSSUVTLm1hcChcbiAgICAgICAgICAgICAgICAoZykgPT4gYFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWVudHJ5XCI+XG4gICAgICAgICAgICAgICAgICAgIDxoND4ke2cudGVybX08L2g0PlxuICAgICAgICAgICAgICAgICAgICA8cD4ke2cucGxhaW5EZWZpbml0aW9ufTwvcD5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWFuYWxvZ3lcIj5FdmVyeWRheSBBbmFsb2d5OiAke2cucmVhbFdvcmxkQW5hbG9neX08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIGBcbiAgICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBkYXRhLWFjdGlvbj1cImNsb3NlLW1vZGFsXCI+QmFjayB0byBUYWJsZTwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5tb2RhbC50eXBlID09PSAncHJlY2VkZW50cycpIHtcbiAgICAgIGNvbnN0IGl0ZW1zID1cbiAgICAgICAgdGhpcy5yYXRpZmllZC5sZW5ndGggPiAwXG4gICAgICAgICAgPyB0aGlzLnJhdGlmaWVkXG4gICAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgICAgKHIpID0+IGBcbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcmVjZWRlbnQtaXRlbVwiPlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPlJvdW5kICR7ci5yb3VuZE51bWJlcn0gKCR7ci55ZWFyfSkgXHUwMEI3ICR7ci5jbGF1c2VUaXRsZX08L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgJHtyLnJlZGxpbmVMYWJlbCA/IGAgPGVtPlx1MjAxNCAke3IucmVkbGluZUxhYmVsfTwvZW0+YCA6ICcnfVxuICAgICAgICAgICAgICAgICAgICA8ZGl2PiR7ci5wcmVjZWRlbnROb3RlfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgYFxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIC5qb2luKCcnKVxuICAgICAgICAgIDogJzxwIGNsYXNzPVwibW9kYWwtYm9keVwiPk5vIGNsYXVzZXMgaGF2ZSBiZWVuIHNlYWxlZCB5ZXQuIFJhdGlmeSB5b3VyIGZpcnN0IGNsYXVzZSB0byBiZWdpbiB0aGUgUHJlY2VkZW50IExlZGdlciE8L3A+JztcblxuICAgICAgdGhpcy5tb2RhbFJvb3QuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5BY3RpdmUgVHJlYXR5IFJlY29yZDwvZGl2PlxuICAgICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5QcmVjZWRlbnQgTGVkZ2VyICgke3RoaXMucmF0aWZpZWQubGVuZ3RofSBTZWFsZWQpPC9oMj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcmVjZWRlbnQtbGlzdFwiPiR7aXRlbXN9PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtbW9kYWxcIj5SZXR1cm4gdG8gRHJhZnQ8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuICB9XG59XG5cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLCAoKSA9PiB7XG4gIG5ldyBDcm93bkFuZENyb3NpZXJBcHAoKTtcbn0pO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7QUE0REEsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FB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
