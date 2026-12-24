(() => {
  // src/canvas/DeskAmbient.ts
  var DeskAmbient = class {
    canvas;
    ctx;
    bgImg;
    bgLoaded = false;
    width = 1280;
    height = 720;
    dpr = 1;
    time = 0;
    paused = false;
    rafId = 0;
    lastTs = 0;
    motes = [];
    bursts = [];
    resizeHandler;
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Could not initialize 2D context for desk canvas");
      }
      this.ctx = ctx;
      this.bgImg = new Image();
      this.bgImg.onload = () => {
        this.bgLoaded = true;
      };
      this.bgImg.src = "assets/backgrounds/scriptorium_desk.png";
      this.resizeHandler = () => this.resize();
      window.addEventListener("resize", this.resizeHandler);
      this.resize();
      this.seedMotes();
    }
    seedMotes() {
      this.motes = [];
      for (let i = 0; i < 28; i++) {
        this.motes.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * 9,
          vy: -3 - Math.random() * 8,
          r: 1.2 + Math.random() * 2.2,
          alpha: 0.16 + Math.random() * 0.34,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    resize() {
      this.width = Math.max(320, window.innerWidth);
      this.height = Math.max(240, window.innerHeight);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    spawnBurst(clientX, clientY, color, count = 18) {
      const rect = this.canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count + (Math.random() - 0.5) * 0.4;
        const speed = 45 + Math.random() * 115;
        this.bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          r: 2.2 + Math.random() * 3.5,
          color,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.35
        });
      }
    }
    start() {
      if (this.rafId) return;
      this.lastTs = performance.now();
      const tick = (ts) => {
        const dt = Math.min(0.05, Math.max(1e-3, (ts - this.lastTs) / 1e3));
        this.lastTs = ts;
        if (!this.paused) {
          this.step(dt);
        }
        this.render();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
    step(dt) {
      this.time += dt;
      for (const m of this.motes) {
        m.x += (m.vx + Math.sin(this.time * 0.7 + m.phase) * 5) * dt;
        m.y += m.vy * dt;
        if (m.y < -12) {
          m.y = this.height + 10;
          m.x = Math.random() * this.width;
        }
        if (m.x < -12) m.x = this.width + 10;
        if (m.x > this.width + 12) m.x = -10;
      }
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const p = this.bursts[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.bursts.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 120 * dt;
        p.vx *= 0.96;
      }
    }
    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.fillStyle = "#23150c";
      ctx.fillRect(0, 0, w, h);
      if (this.bgLoaded && this.bgImg.naturalWidth > 0) {
        const imgAspect = this.bgImg.naturalWidth / this.bgImg.naturalHeight;
        const canvasAspect = w / h;
        let dw = w;
        let dh = h;
        let dx = 0;
        let dy = 0;
        if (canvasAspect > imgAspect) {
          dw = w;
          dh = w / imgAspect;
          dy = (h - dh) * 0.5;
        } else {
          dh = h;
          dw = h * imgAspect;
          dx = (w - dw) * 0.5;
        }
        ctx.drawImage(this.bgImg, dx, dy, dw, dh);
      }
      const flicker = 0.88 + Math.sin(this.time * 3.1) * 0.05 + Math.sin(this.time * 7.3) * 0.03;
      const glow = ctx.createRadialGradient(
        w * 0.5,
        h * 0.35,
        w * 0.04,
        w * 0.5,
        h * 0.45,
        Math.max(w, h) * 0.72
      );
      glow.addColorStop(0, `rgba(255, 206, 128, ${0.13 * flicker})`);
      glow.addColorStop(0.55, `rgba(180, 110, 42, ${0.04 * flicker})`);
      glow.addColorStop(1, "rgba(14, 7, 3, 0.55)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      for (const m of this.motes) {
        const pulse = 0.65 + 0.35 * Math.sin(this.time * 1.8 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 224, 162, ${m.alpha * pulse})`;
        ctx.fill();
      }
      for (const p of this.bursts) {
        const t = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * t, 0, Math.PI * 2);
        ctx.globalAlpha = Math.max(0, t);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    setPaused(p) {
      this.paused = p;
    }
    dispose() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      window.removeEventListener("resize", this.resizeHandler);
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

  // src/audio/SoundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor(initialMuted = false) {
      this.audio = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.65,
        muted: initialMuted,
        muteStorageKey: "chroniclers_ledger_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStart() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/scriptorium_bgm.mp3",
          parchment: "assets/audio/parchment.wav",
          quill: "assets/audio/quill.wav",
          seal_stamp: "assets/audio/seal_stamp.wav",
          chime_good: "assets/audio/chime_good.wav",
          chime_warn: "assets/audio/chime_warn.wav",
          click: "assets/audio/click.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.26, fadeMs: 900 });
      }
    }
    play(key, rate = 1) {
      if (!this.loaded) return;
      this.audio.playSfx(key, { rate, jitter: 0.04 });
    }
    toggleMute() {
      const next = this.audio.toggleMute();
      return next;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    setMuted(m) {
      this.audio.setMuted(m);
    }
  };

  // src/data/cases.ts
  var HISTORICAL_CASES = [
    {
      id: 1,
      roman: "Case I",
      title: "Battle of Ashenford Bridge",
      year: 1342,
      subtitle: "Royal Glory vs. The River Tollbook",
      briefing: "King Corvus of Highcrown won a sharp skirmish at Ashenford Bridge. His court chronicler claims a massive host of 60,000 crossed the river\u2014but a local merchant\u2019s tollbook tells a very different story. Use Grain-Ration Math to check what the supply carts could actually feed!",
      targetQuestion: "Estimate the realistic size of King Corvus\u2019s army at Ashenford Bridge:",
      mapImage: "assets/sprites/map_case_1.png",
      unlockedTools: ["rations", "verdict"],
      conceptIdsOnStart: ["primary_sources", "grain_ration_math"],
      sources: [
        {
          id: "aldwin",
          author: "Master Aldwin of Highcrown",
          role: "Royal Court Chronicler",
          origin: "Written 2 years later for King Corvus",
          perspectiveNote: "Funded by the King (patron bias \u2014 likely to glorify the victory).",
          excerpt: "As [[chronicler|court chronicler]] to our noble [[patron|royal patron]], I record that King Corvus marched sixty thousand gleaming soldiers across Ashenford Bridge in one glorious afternoon. Behind them rolled forty sturdy carts of the [[baggage_train|baggage train]], feeding the entire host for five days of battle!",
          claims: [
            {
              id: "c1_aldwin_army",
              sourceId: "aldwin",
              quote: "\u201CKing Corvus marched 60,000 soldiers across Ashenford Bridge.\u201D",
              metricLabel: "Claimed Army Size",
              claimedValue: "60,000 soldiers",
              correctSeal: "exaggerated",
              hint: "Test 60,000 soldiers in the Grain-Ration Calculator against 40,000 lbs of food!",
              explanation: "60,000 soldiers over 5 days would need 600,000 lbs of grain (600 carts)\u2014fifteen times more food than existed!"
            },
            {
              id: "c1_aldwin_carts",
              sourceId: "aldwin",
              quote: "\u201CForty sturdy carts of the baggage train fed the host for five days.\u201D",
              metricLabel: "Supply Train",
              claimedValue: "40 carts / 5 days",
              correctSeal: "credible",
              hint: "Check if the independent Merchant Tollbook agrees on the 40 carts!",
              explanation: "Both the court chronicler and the independent river tollbook agree on 40 carts for a 5-day campaign."
            }
          ]
        },
        {
          id: "tamsin",
          author: "Merchant Tamsin\u2019s Tollbook",
          role: "River Guild Accountant",
          origin: "Primary source ledger written on the day of crossing",
          perspectiveNote: "Boring daily accounting record \u2014 low incentive to exaggerate.",
          excerpt: "From our [[primary_source|primary source]] [[tollbook|bridge tollbook]] on the 14th and 15th of May: Collected river-crossing tolls for 3,800 armed footmen and 400 riding horses, followed by 40 two-wheeled grain carts carrying 40,000 lbs of flour and oats. Local villagers also supplied modest [[forage|forage]] from river meadows.",
          claims: [
            {
              id: "c1_tamsin_army",
              sourceId: "tamsin",
              quote: "\u201CCollected tolls for 3,800 armed footmen and 400 horses.\u201D",
              metricLabel: "Tolled Troops",
              claimedValue: "3,800 men + 400 horses",
              correctSeal: "credible",
              hint: "Plug 3,800 soldiers for 5 days into the Grain-Ration Calculator (horses grazed meadow forage).",
              explanation: "3,800 men \xD7 2 lbs \xD7 5 days = 38,000 lbs of grain\u2014matching the 40,000 lbs on the 40 carts almost to the sack!"
            },
            {
              id: "c1_tamsin_rumor",
              sourceId: "tamsin",
              quote: "\u201CA tavern traveler claimed 12,000 enemy horsemen waited beyond the hill.\u201D",
              metricLabel: "Unconfirmed Rumor",
              claimedValue: "12,000 enemy cavalry",
              correctSeal: "disputed",
              hint: "Did Tamsin count these enemy horsemen herself, or is it secondhand hearsay?",
              explanation: "Secondhand tavern rumors without toll counts or forage evidence cannot be verified\u2014mark as Disputed."
            }
          ]
        }
      ],
      rationConfig: {
        availableSupplyLbs: 4e4,
        supplySourceDesc: "40 two-wheeled supply carts (1,000 lbs of flour/grain each = 40,000 lbs total). Horses grazed local river-meadow forage.",
        campaignDays: 5,
        defaultHorses: 0,
        lbsPerSoldierDay: 2,
        lbsPerHorseDay: 20,
        presets: [
          { label: "Test Aldwin (60,000)", soldiers: 6e4, horses: 0, days: 5, supplyLbs: 4e4, cartsNote: "Needs 600 carts!" },
          { label: "Test Tamsin (3,800)", soldiers: 3800, horses: 0, days: 5, supplyLbs: 4e4, cartsNote: "Fits 40 carts!" }
        ]
      },
      terrainConfig: {
        enabled: false,
        mapImage: "assets/sprites/map_case_1.png",
        mapTitle: "Ashenford Bridge Crossing",
        terrainType: "gorge",
        terrainSummary: "Single stone arch bridge over the Ashen River."
      },
      crossRefRows: [],
      verdictConfig: {
        minEstimate: 1e3,
        maxEstimate: 2e4,
        step: 200,
        defaultSlider: 1e4,
        trueEstimate: 3800,
        closeRange: [3400, 4400],
        acceptableRange: [2800, 5200],
        unitLabel: "soldiers"
      },
      historianNoteTitle: "Real-World Historian\u2019s Note: Following the Grain",
      historianNoteBody: 'Real medieval historians rarely trust dramatic battle chronicles alone. Instead, they check mundane government records\u2014like English Exchequer pay rolls, bridge tolls, and bakery contracts. Because every soldier needed ~2 pounds of grain daily, supply math immediately exposes exaggerated "60,000-man" claims!',
      realWorldSkill: "Always compare headline claims against practical limits and original receipts."
    },
    {
      id: 2,
      roman: "Case II",
      title: "The Red Gorge Ambush",
      year: 1368,
      subtitle: "Can 45,000 Raiders Fit in a 12-Yard Canyon?",
      briefing: "Highland clans ambushed a lowland supply column inside the steep rocky walls of Red Gorge. An abbey chronicler claims 45,000 raiders poured through the pass in a single hour. Unlock the Terrain Carrying Capacity tool to test whether the canyon could physically hold them!",
      targetQuestion: "Estimate the realistic size of the highland ambush force in Red Gorge:",
      mapImage: "assets/sprites/map_case_2.png",
      unlockedTools: ["rations", "terrain", "verdict"],
      conceptIdsOnStart: ["terrain_capacity"],
      sources: [
        {
          id: "oswald",
          author: "Brother Oswald of Greyfriar",
          role: "Abbey Chronicler",
          origin: "Written 40 miles away from survivor tales",
          perspectiveNote: "Never visited the gorge; wrote a dramatic moral warning.",
          excerpt: "From the rocky heights poured forty-five thousand fierce highland raiders! In a single dreadful hour they charged shoulder-to-shoulder through the narrow Red Gorge, darkening the sky like locusts. The lowland scouts fled before this unstoppable tide.",
          claims: [
            {
              id: "c2_oswald_charge",
              sourceId: "oswald",
              quote: "\u201C45,000 raiders charged through the 12-yard gorge in one hour.\u201D",
              metricLabel: "Canyon Bottleneck Claim",
              claimedValue: "45,000 in 1 hour",
              correctSeal: "exaggerated",
              hint: "Open the Terrain & Map tab to calculate the physical carrying capacity of a 12-yard-wide gorge!",
              explanation: "A 12-yard rocky pass lets at most ~10\u201312 men abreast\u2014physically impossible for 45,000 troops to charge through in an hour."
            },
            {
              id: "c2_oswald_ambush",
              sourceId: "oswald",
              quote: "\u201CHighland forces struck from the rocky ridges above the trail.\u201D",
              metricLabel: "Ambush Tactic",
              claimedValue: "Ridge ambush",
              correctSeal: "credible",
              hint: "Does Captain Maren\u2019s frontline scout report describe the same tactic?",
              explanation: "Both sources confirm the ambush used the steep gorge ridges\u2014chroniclers often get tactics right even when numbers are inflated."
            }
          ]
        },
        {
          id: "maren",
          author: "Captain Maren\u2019s Scout Report",
          role: "Frontier Garrison Commander",
          origin: "Primary source dispatch written the next morning",
          perspectiveNote: "Military report sent to regional commanders needing accurate intel.",
          excerpt: "Our [[primary_source|scouts]] measured the gorge floor at barely 12 yards wide between sheer boulders, severely limiting [[carrying_capacity|terrain carrying capacity]]. We counted roughly 2,600 highland footmen along the ledges, supplied by 18 pack mules carrying 5,400 lbs of dried oatcakes for a 1-day raid.",
          claims: [
            {
              id: "c2_maren_count",
              sourceId: "maren",
              quote: "\u201CCounted roughly 2,600 footmen supplied by 18 pack mules (5,400 lbs).\u201D",
              metricLabel: "Scout Count & Rations",
              claimedValue: "2,600 men / 5,400 lbs",
              correctSeal: "credible",
              hint: "Check both Grain-Ration Math (5,400 lbs for 1 day) AND Terrain Capacity (~2,500\u20133,000 combat deployment)!",
              explanation: "2,600 men \xD7 2 lbs \xD7 1 day = 5,200 lbs (matching the 18 mules) and fits comfortably inside the rocky gorge\u2019s 2,800-man combat capacity."
            },
            {
              id: "c2_maren_reinforce",
              sourceId: "maren",
              quote: "\u201CPrisoners whispered another 8,000 clan warriors waited three valleys north.\u201D",
              metricLabel: "Prisoner Rumor",
              claimedValue: "8,000 unseen reserves",
              correctSeal: "disputed",
              hint: "Captured prisoners often bluff about extra reinforcements\u2014was this ever observed?",
              explanation: "Unverified prisoner claims with no scout sighting or supply trail should be marked Disputed."
            }
          ]
        }
      ],
      rationConfig: {
        availableSupplyLbs: 5400,
        supplySourceDesc: "18 highland pack mules carrying 300 lbs of oatcakes & dried meat each (5,400 lbs total for a 1-day strike).",
        campaignDays: 1,
        defaultHorses: 0,
        lbsPerSoldierDay: 2,
        lbsPerHorseDay: 20,
        presets: [
          { label: "Test Oswald (45,000)", soldiers: 45e3, horses: 0, days: 1, supplyLbs: 5400, cartsNote: "Needs 300 mules!" },
          { label: "Test Maren (2,600)", soldiers: 2600, horses: 0, days: 1, supplyLbs: 5400, cartsNote: "Fits 18 mules!" }
        ]
      },
      terrainConfig: {
        enabled: true,
        mapImage: "assets/sprites/map_case_2.png",
        mapTitle: "Red Gorge Bottleneck Survey",
        terrainType: "gorge",
        passWidthYards: 12,
        marchHours: 1,
        maxDeploymentEstimate: 2800,
        archaeologyEnabled: false,
        terrainSummary: "Surveyors measured Red Gorge at 12 yards wide between jagged cliffs. Even walking single-file without fighting, rocky footing caps movement to ~6\u201310 abreast; combat ambush deployment along the ledges fits ~2,500\u20132,800 troops max."
      },
      crossRefRows: [],
      verdictConfig: {
        minEstimate: 500,
        maxEstimate: 15e3,
        step: 200,
        defaultSlider: 7500,
        trueEstimate: 2600,
        closeRange: [2200, 3100],
        acceptableRange: [1800, 3800],
        unitLabel: "soldiers"
      },
      historianNoteTitle: "Real-World Historian\u2019s Note: Walking the Battlefield",
      historianNoteBody: 'Military historians practice "terrain analysis"\u2014visiting real passes, rivers, and roads to measure width and slope. Just like traffic on a two-lane highway, a narrow medieval mountain pass physically caps how many troops can march or fight there at once.',
      realWorldSkill: "Test big claims against physical space and real-world constraints."
    },
    {
      id: 3,
      roman: "Case III",
      title: "Siege of Saltmarsh Keep",
      year: 1384,
      subtitle: "Three Conflicting Accounts & Excavated Earthworks",
      briefing: "A royal fleet besieged coastal Saltmarsh Keep for 30 days. Now you must cross-check THREE primary sources\u2014a boasting herald, a town healer\u2019s roll, and a harbormaster\u2019s cargo manifest\u2014using the new Archaeological Survey and Cross-Reference Matrix!",
      targetQuestion: "Estimate the realistic size of the besieging army around Saltmarsh Keep:",
      mapImage: "assets/sprites/map_case_3.png",
      unlockedTools: ["rations", "terrain", "matrix", "verdict"],
      conceptIdsOnStart: ["archaeological_survey"],
      sources: [
        {
          id: "vane",
          author: "Herald Vane of the Sun Banner",
          role: "Besieger\u2019s Court Herald",
          origin: "Royal proclamation read in capital squares",
          perspectiveNote: "Propaganda meant to intimidate rival lords.",
          excerpt: "Hear ye! One hundred thousand valiant besiegers encircled Saltmarsh Keep for thirty days! So mighty was our supply fleet that no man went hungry, though the stubborn fortress held out behind its sea walls.",
          claims: [
            {
              id: "c3_vane_army",
              sourceId: "vane",
              quote: "\u201C100,000 besiegers encircled Saltmarsh Keep for 30 days.\u201D",
              metricLabel: "Proclaimed Army",
              claimedValue: "100,000 besiegers",
              correctSeal: "exaggerated",
              hint: "Check BOTH the cargo ship grain supply (180,000 lbs/week) AND the 18-acre camp archaeology!",
              explanation: "100,000 men would need 1,400,000 lbs of grain per week and a 200-acre city\u2014both supply ships and archaeology prove this false."
            }
          ]
        },
        {
          id: "beatrice",
          author: "Sister Beatrice\u2019s Infirmary Roll",
          role: "Town Cloister Healer",
          origin: "Primary source journal kept inside Saltmarsh town",
          perspectiveNote: "Eyewitness observer counting defenders and watching enemy tents from the belltower.",
          excerpt: "From our [[infirmary_roll|infirmary roll]]: Our town garrison holds 600 able defenders. From the belltower we see the enemy\u2019s tent rows and defensive [[earthworks|earthworks]] covering the 18 acres of dry heath behind the dunes\u2014beyond that lies impassable salt bog.",
          claims: [
            {
              id: "c3_beatrice_camp",
              sourceId: "beatrice",
              quote: "\u201CEnemy tent rows and earthworks covered 18 acres of dry heath.\u201D",
              metricLabel: "Camp Footprint",
              claimedValue: "18 acres",
              correctSeal: "credible",
              hint: "Check the Archaeological Survey in the Terrain & Archaeology tab!",
              explanation: "Modern archaeological survey confirmed the exact 18-acre outline of tent ditches and fire pits on the dry heath."
            },
            {
              id: "c3_beatrice_garrison",
              sourceId: "beatrice",
              quote: "\u201COur town garrison holds 600 able defenders.\u201D",
              metricLabel: "Defender Count",
              claimedValue: "600 defenders",
              correctSeal: "credible",
              hint: "Sister Beatrice treated and fed the garrison directly inside the walls.",
              explanation: "A 600-man garrison matches the size of a medium coastal keep and comes from an eyewitness ledger."
            }
          ]
        },
        {
          id: "kael",
          author: "Harbormaster Kael\u2019s Cargo Manifest",
          role: "Port Supply Clerk",
          origin: "Official dockyard shipping tally",
          perspectiveNote: "Taxed cargo weights \u2014 highly reliable logistical evidence.",
          excerpt: "Logged twelve [[cog_ship|coastal cogs]] unloading 180,000 lbs of salted biscuit, grain, and dried peas every seven days for the siege camp, plus fodder for 400 draft horses hauling cannon timber. A sailor swore the siege would last all winter.",
          claims: [
            {
              id: "c3_kael_supply",
              sourceId: "kael",
              quote: "\u201C12 coastal cogs unloaded 180,000 lbs of grain every 7 days (+ 400 horses).\u201D",
              metricLabel: "Weekly Sea Supply",
              claimedValue: "180,000 lbs / 7 days",
              correctSeal: "credible",
              hint: "Enter 180,000 lbs for 7 days with 400 horses in the Grain-Ration Calculator!",
              explanation: "400 horses eat 56,000 lbs/week, leaving 124,000 lbs/week for soldiers (~8,850 soldiers at 14 lbs/week)\u2014matching the 18-acre camp!"
            },
            {
              id: "c3_kael_winter",
              sourceId: "kael",
              quote: "\u201CA sailor swore the siege would last all winter.\u201D",
              metricLabel: "Sailor Prediction",
              claimedValue: "All-winter siege",
              correctSeal: "disputed",
              hint: "Is a dockside sailor\u2019s guess about the future verified evidence?",
              explanation: "Speculation by a bystander isn\u2019t verified fact\u2014and the siege actually ended after 30 days."
            }
          ]
        }
      ],
      rationConfig: {
        availableSupplyLbs: 18e4,
        supplySourceDesc: "12 coastal cargo cogs delivering 180,000 lbs of grain, biscuit & horse oats per 7-day week (400 draft horses in camp).",
        campaignDays: 7,
        defaultHorses: 400,
        lbsPerSoldierDay: 2,
        lbsPerHorseDay: 20,
        presets: [
          { label: "Test Vane (100,000)", soldiers: 1e5, horses: 400, days: 7, supplyLbs: 18e4, cartsNote: "Needs 95+ cogs/week!" },
          { label: "Test Logistics (8,800)", soldiers: 8800, horses: 400, days: 7, supplyLbs: 18e4, cartsNote: "Matches 12 cogs!" }
        ]
      },
      terrainConfig: {
        enabled: true,
        mapImage: "assets/sprites/map_case_3.png",
        mapTitle: "Saltmarsh Siege Camp Excavation",
        terrainType: "siege_camp",
        archaeologyEnabled: true,
        campAcres: 18,
        soldiersPerAcreMin: 450,
        soldiersPerAcreMax: 520,
        archaeologyFindings: [
          "Aerial earthwork survey outlines a fortified camp of exactly 18.0 acres on dry heath.",
          "Excavation uncovered ~850 hearth fire-pits (about 10 soldiers shared each cooking fire).",
          "Surrounding salt marsh prevented tents from expanding beyond the 18-acre ridge."
        ],
        terrainSummary: "Archaeological excavations confirm an 18-acre fortified siege camp bounded by salt bog. At 450\u2013520 troops per acre (and ~850 cooking hearths \xD7 10 men), the camp held ~8,100\u20139,300 soldiers."
      },
      crossRefRows: [
        {
          topic: "Besieger Army Size",
          sourceValues: {
            vane: "100,000",
            beatrice: "18-acre camp",
            kael: "180k lbs/wk"
          },
          physicalEvidence: "18 acres (~8.5k) & 12 cogs (~8.8k)",
          status: "conflict"
        },
        {
          topic: "Camp Location & Size",
          sourceValues: {
            vane: "Encircled keep",
            beatrice: "18 acres dry heath",
            kael: "Coastal supply"
          },
          physicalEvidence: "Excavated 18-acre earthworks",
          status: "corroborated"
        },
        {
          topic: "Siege Duration",
          sourceValues: {
            vane: "30 days",
            beatrice: "1 month",
            kael: "Sailor: all winter"
          },
          physicalEvidence: "Single-season hearth layers",
          status: "caution"
        }
      ],
      verdictConfig: {
        minEstimate: 2e3,
        maxEstimate: 3e4,
        step: 200,
        defaultSlider: 15e3,
        trueEstimate: 8800,
        closeRange: [7800, 9600],
        acceptableRange: [6800, 10800],
        unitLabel: "besiegers"
      },
      historianNoteTitle: "Real-World Historian\u2019s Note: Dirt Doesn\u2019t Exaggerate",
      historianNoteBody: "When chroniclers disagree, archaeologists provide an independent witness. By measuring preserved ditch earthworks, counting cooking hearths, and cross-referencing port cargo manifests, historians can triangulate realistic army sizes within ~10%!",
      realWorldSkill: "Triangulate multiple independent sources\u2014especially physical or numerical evidence."
    },
    {
      id: 4,
      roman: "Case IV",
      title: "Battle of Briarfield Plain",
      year: 1399,
      subtitle: "Master Audit: Symbolic Numbers vs. The Royal Payroll",
      briefing: 'The decisive clash of 1399! The winning chancellor\u2019s victory ode boasts "ten times ten thousand," while the defeated scribe blames "40,000 enemy knights." Use EVERY tool\u2014Muster Roll, Grain-Ration Math, Camp Archaeology, and the Cross-Reference Matrix\u2014to determine the true size of the winning Crown army!',
      targetQuestion: "Estimate the realistic size of the winning Crown army at Briarfield Plain:",
      mapImage: "assets/sprites/map_case_4.png",
      unlockedTools: ["rations", "terrain", "matrix", "verdict"],
      conceptIdsOnStart: ["symbolic_numbers"],
      sources: [
        {
          id: "orin",
          author: "Chancellor Orin\u2019s Victory Ode",
          role: "Winning Royal Poet",
          origin: "Performed at the victory feast",
          perspectiveNote: 'Uses poetic rhetorical exaggeration ("ten times ten thousand").',
          excerpt: "Sing of Briarfield! Ten times ten thousand warriors clashed upon the plain\u2014a [[rhetorical_exaggeration|rhetorical multitude]] of 100,000 souls! By dusk, fifty thousand foes lay fallen in the reeds, proving Heaven\u2019s favor upon our Crown.",
          claims: [
            {
              id: "c4_orin_multitude",
              sourceId: "orin",
              quote: "\u201C100,000 warriors clashed, leaving 50,000 fallen in the reeds.\u201D",
              metricLabel: "Poetic Army & Losses",
              claimedValue: "100,000 / 50,000 fallen",
              correctSeal: "exaggerated",
              hint: "Compare against the Royal Paymaster\u2019s Muster Roll and archaeological casualty survey!",
              explanation: '"Ten times ten thousand" is classic medieval rhetorical exaggeration\u2014not a literal headcount.'
            }
          ]
        },
        {
          id: "jorik",
          author: "Scribe Jorik of Westvale",
          role: "Defeated Duchy Scribe",
          origin: "Letter excusing Westvale\u2019s defeat",
          perspectiveNote: "Defeated side \u2014 strong incentive to inflate enemy knights to excuse losing.",
          excerpt: "No shame falls on Westvale! The Crown fielded 40,000 armored [[men_at_arms|men-at-arms]] on mighty warhorses, while our humble duchy mustered barely 5,000 brave souls to hold the marsh crossing.",
          claims: [
            {
              id: "c4_jorik_knights",
              sourceId: "jorik",
              quote: "\u201CThe Crown fielded 40,000 mounted men-at-arms.\u201D",
              metricLabel: "Enemy Cavalry Claim",
              claimedValue: "40,000 cavalry",
              correctSeal: "exaggerated",
              hint: "Test 40,000 horses in the Grain-Ration Calculator! (40,000 horses eat 800,000 lbs per DAY!)",
              explanation: "40,000 warhorses would eat 8,000,000 lbs of oats in 10 days\u2014over 30\xD7 the entire army\u2019s grain reserve!"
            },
            {
              id: "c4_jorik_westvale",
              sourceId: "jorik",
              quote: "\u201CWestvale mustered barely 5,000 souls to hold the marsh.\u201D",
              metricLabel: "Defeated Army Claim",
              claimedValue: "5,000 soldiers",
              correctSeal: "disputed",
              hint: "Plausible size, but Jorik has no payroll attached and may be downplaying his own side\u2019s numbers slightly.",
              explanation: "While 5,000 is within medieval norms, without Westvale\u2019s own muster roll or camp survey it remains unverified/Disputed."
            }
          ]
        },
        {
          id: "paymaster",
          author: "Royal Paymaster\u2019s Muster Roll",
          role: "Crown Treasury Ledger",
          origin: "Signed payroll parchment audited by royal clerks",
          perspectiveNote: "Treasurers checked every head so no captain could steal extra wages.",
          excerpt: "Audited [[muster_roll|muster roll]] for Briarfield campaign (10 days): Paid silver wages to 6,200 footmen and 1,100 mounted [[men_at_arms|men-at-arms]] (total 7,300 troops). Issued 240,000 lbs of grain & oats from royal granaries. Crown camp pitched across 16 acres north of the marsh.",
          claims: [
            {
              id: "c4_pay_roster",
              sourceId: "paymaster",
              quote: "\u201CPaid wages to 6,200 footmen and 1,100 mounted men-at-arms (7,300 total).\u201D",
              metricLabel: "Audited Payroll",
              claimedValue: "7,300 troops (1,100 horses)",
              correctSeal: "credible",
              hint: "Verify 7,300 soldiers + 1,100 horses for 10 days against 240,000 lbs (plus partial grazing) AND the 16-acre camp!",
              explanation: "Payroll (7,300), grain supply (7,300 men = 146,000 lbs + horse oats), and 16-acre camp (~7,200\u20138,000) all independently match!"
            },
            {
              id: "c4_pay_camp",
              sourceId: "paymaster",
              quote: "\u201CCrown camp pitched across 16 acres north of the marsh.\u201D",
              metricLabel: "Camp Acreage",
              claimedValue: "16 acres",
              correctSeal: "credible",
              hint: "Check the Archaeological Survey in the Terrain & Archaeology tab!",
              explanation: "Archaeological metal-detector and soil surveys confirmed the 16-acre northern camp perimeter."
            }
          ]
        }
      ],
      rationConfig: {
        availableSupplyLbs: 24e4,
        supplySourceDesc: "240,000 lbs of royal granary flour & oats for 10 days (1,100 warhorses also got half their diet from autumn meadow grass, so ~9 lbs oats/day from carts).",
        campaignDays: 10,
        defaultHorses: 500,
        lbsPerSoldierDay: 2,
        lbsPerHorseDay: 20,
        presets: [
          { label: "Test Jorik (40k horses!)", soldiers: 4e4, horses: 4e4, days: 10, supplyLbs: 24e4, cartsNote: "Impossible: 8.8M lbs!" },
          { label: "Test Payroll (7,300)", soldiers: 7300, horses: 470, days: 10, supplyLbs: 24e4, cartsNote: "Matches 240k lbs!" }
        ]
      },
      terrainConfig: {
        enabled: true,
        mapImage: "assets/sprites/map_case_4.png",
        mapTitle: "Briarfield Plain Archaeological Survey",
        terrainType: "valley_plain",
        archaeologyEnabled: true,
        campAcres: 16,
        soldiersPerAcreMin: 440,
        soldiersPerAcreMax: 500,
        archaeologyFindings: [
          "North Crown camp earthworks measure 16.0 acres (~7,000\u20138,000 soldiers).",
          "Metal-detector survey mapped arrow & horseshoe scatter across a 900-yard battlefront.",
          'Battlefield burial survey found ~1,050 casualties total\u2014nowhere near Orin\u2019s poetic "50,000 fallen."'
        ],
        terrainSummary: "The 16-acre Crown camp holds ~7,000\u20138,000 troops, and battlefield archaeology confirms ~1,050 total casualties\u2014proving both Orin\u2019s 100,000 and Jorik\u2019s 40,000 knights are dramatic exaggerations."
      },
      crossRefRows: [
        {
          topic: "Crown Army Size",
          sourceValues: {
            orin: "100,000 (poetic)",
            jorik: "40,000 knights",
            paymaster: "7,300 paid"
          },
          physicalEvidence: "16-acre camp (~7.3k) & 240k lbs grain",
          status: "conflict"
        },
        {
          topic: "Mounted Cavalry",
          sourceValues: {
            orin: "Uncounted",
            jorik: "40,000",
            paymaster: "1,100 men-at-arms"
          },
          physicalEvidence: "Forage limit & horseshoe scatter",
          status: "conflict"
        },
        {
          topic: "Battle Casualties",
          sourceValues: {
            orin: "50,000 fallen",
            jorik: "Heavy loss",
            paymaster: "Not listed"
          },
          physicalEvidence: "Archaeology: ~1,050 total",
          status: "conflict"
        }
      ],
      verdictConfig: {
        minEstimate: 2e3,
        maxEstimate: 25e3,
        step: 100,
        defaultSlider: 12e3,
        trueEstimate: 7300,
        closeRange: [6700, 7900],
        acceptableRange: [5800, 8800],
        unitLabel: "Crown soldiers"
      },
      historianNoteTitle: "Real-World Historian\u2019s Note: Becoming a Critical Thinker",
      historianNoteBody: "Congratulations, Lead Historian! Real historians reconstructed famous medieval battles (like Agincourt and Bannockburn) by doing exactly what you just did: checking poetic chronicles against royal payrolls, grain logistics, terrain width, and soil archaeology.",
      realWorldSkill: "Whether reading medieval history or modern news, cross-checking sources and checking the math reveals the truth!"
    }
  ];

  // src/game/GameState.ts
  var SAVE_KEY = "chroniclers_ledger_save_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    unlockedCaseIndex: 0,
    completedCases: {},
    seenConcepts: [],
    tutorialDone: false,
    totalScore: 0,
    muted: false
  };
  var GameState = class {
    save = structuredClone(DEFAULT_SAVE);
    screen = "title";
    currentCaseIndex = 0;
    activeTab = "rations";
    mobileView = "manuscripts";
    // Active case working state
    selectedClaimId = null;
    seals = {};
    rationSoldiers = 6e4;
    rationHorses = 0;
    rationDays = 5;
    estimateValue = 1e4;
    testedRations = false;
    lastResult = null;
    // Tutorial (Case 1 step-by-step: 0=read/select claim, 1=test rations, 2=stamp seals, 3=submit verdict, 4=done)
    tutorialStep = 0;
    // Pending concept wizard modal queue
    wizardQueue = [];
    unsubAutoSave = null;
    async hydrate() {
      const raw = await loadState(SAVE_KEY, DEFAULT_SAVE);
      if (raw && typeof raw === "object") {
        this.save = {
          ...structuredClone(DEFAULT_SAVE),
          ...raw,
          unlockedCaseIndex: Number.isFinite(raw.unlockedCaseIndex) ? Math.max(0, Math.min(HISTORICAL_CASES.length - 1, raw.unlockedCaseIndex)) : 0,
          totalScore: Number.isFinite(raw.totalScore) ? raw.totalScore : 0,
          completedCases: raw.completedCases && typeof raw.completedCases === "object" ? raw.completedCases : {},
          seenConcepts: Array.isArray(raw.seenConcepts) ? raw.seenConcepts : [],
          tutorialDone: Boolean(raw.tutorialDone),
          muted: Boolean(raw.muted)
        };
      }
      this.unsubAutoSave = registerAutoSave(() => this.save, {
        intervalMs: 12e3,
        key: SAVE_KEY
      });
    }
    async persist() {
      await saveState(SAVE_KEY, this.save);
    }
    getCurrentCase() {
      return HISTORICAL_CASES[this.currentCaseIndex] ?? HISTORICAL_CASES[0];
    }
    getAllClaims(c = this.getCurrentCase()) {
      return c.sources.flatMap((s) => s.claims);
    }
    startCase(index) {
      const safeIndex = Math.max(0, Math.min(HISTORICAL_CASES.length - 1, index));
      this.currentCaseIndex = safeIndex;
      const c = this.getCurrentCase();
      this.screen = "playing";
      this.activeTab = "rations";
      this.mobileView = "manuscripts";
      this.seals = {};
      this.lastResult = null;
      this.testedRations = false;
      const allClaims = this.getAllClaims(c);
      this.selectedClaimId = allClaims[0]?.id ?? null;
      const firstPreset = c.rationConfig.presets[0];
      this.rationSoldiers = firstPreset ? firstPreset.soldiers : 1e4;
      this.rationHorses = firstPreset ? firstPreset.horses : c.rationConfig.defaultHorses;
      this.rationDays = firstPreset ? firstPreset.days : c.rationConfig.campaignDays;
      this.estimateValue = c.verdictConfig.defaultSlider;
      this.tutorialStep = safeIndex === 0 && !this.save.tutorialDone ? 0 : 4;
      this.wizardQueue = safeIndex === 0 ? [] : c.conceptIdsOnStart.filter((id) => !this.save.seenConcepts.includes(id));
    }
    triggerConceptIfUnseen(conceptId) {
      if (!this.save.seenConcepts.includes(conceptId) && !this.wizardQueue.includes(conceptId)) {
        this.wizardQueue.push(conceptId);
        return true;
      }
      return false;
    }
    dismissCurrentWizard() {
      const id = this.wizardQueue.shift();
      if (id && !this.save.seenConcepts.includes(id)) {
        this.save.seenConcepts.push(id);
        void this.persist();
      }
    }
    markClaimInspected(claimId) {
      this.selectedClaimId = claimId;
      if (this.tutorialStep === 0) {
        this.tutorialStep = 1;
      }
    }
    markRationsTested() {
      this.testedRations = true;
      if (this.tutorialStep === 1) {
        this.tutorialStep = 2;
      }
    }
    applySeal(claimId, verdict) {
      this.seals[claimId] = verdict;
      const allClaims = this.getAllClaims();
      const claim = allClaims.find((cl) => cl.id === claimId);
      const isCorrect = claim ? claim.correctSeal === verdict : false;
      const sealedCount = Object.keys(this.seals).length;
      const allSealed = sealedCount >= allClaims.length;
      if (this.tutorialStep === 2 && sealedCount >= 2) {
        this.tutorialStep = 3;
      }
      return { allSealed, isCorrect };
    }
    submitVerdict() {
      const c = this.getCurrentCase();
      const allClaims = this.getAllClaims(c);
      let sealScore = 0;
      for (const cl of allClaims) {
        if (this.seals[cl.id] === cl.correctSeal) {
          sealScore++;
        }
      }
      const est = this.estimateValue;
      const { trueEstimate, closeRange, acceptableRange } = c.verdictConfig;
      let estPoints = 0;
      let estimateAccuracyPct = 0;
      if (est >= closeRange[0] && est <= closeRange[1]) {
        estPoints = 500;
        estimateAccuracyPct = Math.max(
          90,
          Math.round(100 - Math.abs(est - trueEstimate) / trueEstimate * 25)
        );
      } else if (est >= acceptableRange[0] && est <= acceptableRange[1]) {
        estPoints = 350;
        estimateAccuracyPct = Math.max(
          75,
          Math.round(100 - Math.abs(est - trueEstimate) / trueEstimate * 45)
        );
      } else {
        const relErr = Math.min(1, Math.abs(est - trueEstimate) / Math.max(1, trueEstimate));
        estimateAccuracyPct = Math.max(15, Math.round((1 - relErr) * 70));
        estPoints = Math.round(estimateAccuracyPct * 3);
      }
      const sealPoints = Math.round(sealScore / Math.max(1, allClaims.length) * 500);
      const totalPoints = sealPoints + estPoints;
      let rankTitle = "Apprentice Scribe";
      if (totalPoints >= 900) rankTitle = "Master Historian";
      else if (totalPoints >= 750) rankTitle = "Senior Chronicler";
      else if (totalPoints >= 550) rankTitle = "Field Archivist";
      const result = {
        caseId: c.id,
        sealScore,
        sealTotal: allClaims.length,
        estimateSubmitted: est,
        estimateAccuracyPct,
        totalPoints,
        rankTitle,
        passed: totalPoints >= 500
      };
      this.lastResult = result;
      this.screen = "verdict";
      if (this.currentCaseIndex === 0) {
        this.save.tutorialDone = true;
        this.tutorialStep = 4;
      }
      const prev = this.save.completedCases[c.id];
      if (!prev || result.totalPoints >= prev.totalPoints) {
        this.save.completedCases[c.id] = result;
      }
      if (this.currentCaseIndex + 1 > this.save.unlockedCaseIndex && this.currentCaseIndex + 1 < HISTORICAL_CASES.length) {
        this.save.unlockedCaseIndex = this.currentCaseIndex + 1;
      }
      this.save.totalScore = Object.values(this.save.completedCases).reduce(
        (sum, r) => sum + r.totalPoints,
        0
      );
      void this.persist();
      return result;
    }
    getOverallRank() {
      const completedCount = Object.keys(this.save.completedCases).length;
      if (completedCount === 0) return "Lead Historian";
      const avg = this.save.totalScore / completedCount;
      if (completedCount >= HISTORICAL_CASES.length && avg >= 850) return "Royal Archivist";
      if (avg >= 800) return "Master Historian";
      if (avg >= 650) return "Senior Chronicler";
      return "Field Archivist";
    }
    dispose() {
      this.unsubAutoSave?.();
    }
  };

  // src/data/glossary.ts
  var GLOSSARY_TERMS = {
    primary_source: {
      id: "primary_source",
      term: "Primary Source",
      shortDef: "A firsthand document, ledger, letter, or physical object created during the historical event itself.",
      whyItMatters: "Primary sources are our closest window into the past, but even eyewitnesses can make mistakes or exaggerate.",
      realLifeConnection: "Like an original receipt, text message, or photo taken at an event\u2014compared to a summary written years later."
    },
    chronicler: {
      id: "chronicler",
      term: "Chronicler",
      shortDef: "A medieval writer\u2014often a monk or court scholar\u2014who recorded yearly events, wars, and reigns.",
      whyItMatters: "Many chroniclers never saw the battles they described; they relied on rumors or wrote to please the ruler who paid them.",
      realLifeConnection: "Similar to a sports columnist or press writer who tells a dramatic story from one team\u2019s point of view."
    },
    patron: {
      id: "patron",
      term: "Patron",
      shortDef: "A wealthy king, noble, or abbey that funded a writer\u2019s food, parchment, and ink.",
      whyItMatters: "Writers often inflated enemy numbers to make their patron\u2019s victory look miraculous, or excused a defeat.",
      realLifeConnection: 'Just like asking "Who paid for this advertisement or sponsored video?" before trusting every claim.'
    },
    tollbook: {
      id: "tollbook",
      term: "Tollbook",
      shortDef: "An administrative account book where bridge-keepers recorded every traveler, horse, and cart paying a fee.",
      whyItMatters: "Tax and toll records were meant for boring daily accounting, not propaganda\u2014so their numbers are usually far more accurate.",
      realLifeConnection: "Like counting actual ticket scans at a stadium gate instead of guessing the crowd size from a hype poster."
    },
    baggage_train: {
      id: "baggage_train",
      term: "Baggage Train",
      shortDef: "The long line of wooden carts, pack mules, and wagons carrying food, arrows, and tents behind an army.",
      whyItMatters: "An army cannot march far without food. Counting the carts tells historians the maximum number of mouths that could be fed.",
      realLifeConnection: "Like checking how many delivery trucks arrive at a festival to estimate how many people are really attending."
    },
    forage: {
      id: "forage",
      term: "Forage",
      shortDef: "Grass, hay, oats, and grain gathered from local fields to feed warhorses and draft animals.",
      whyItMatters: "A single horse eats about 20 lbs of grain and hay daily\u2014ten times a soldier\u2019s grain ration! Huge cavalry claims quickly fail forage math.",
      realLifeConnection: "Planning fuel and charging stops on a road trip: big vehicles burn far more energy per mile."
    },
    carrying_capacity: {
      id: "carrying_capacity",
      term: "Terrain Carrying Capacity",
      shortDef: "The physical limit on how many people can fit, march, or fight in a specific landscape like a narrow bridge or canyon.",
      whyItMatters: "Geography doesn\u2019t lie. If a rocky gorge is only 12 yards wide, tens of thousands of soldiers cannot charge through it side-by-side.",
      realLifeConnection: "Fire-code room capacity signs in a school gym or theater\u2014only so many people can safely fit in one space."
    },
    rhetorical_exaggeration: {
      id: "rhetorical_exaggeration",
      term: "Rhetorical Exaggeration",
      shortDef: 'Using huge, dramatic numbers (like "100,000") as a figure of speech meaning "a massive crowd" rather than a literal count.',
      whyItMatters: 'Medieval readers understood "ten times ten thousand" as poetic drama, not a census. Taking it literally distorts history.',
      realLifeConnection: 'Saying "a million people were at the mall today" when you really mean "the parking lot was packed."'
    },
    archaeological_survey: {
      id: "archaeological_survey",
      term: "Archaeological Survey",
      shortDef: "Scientific study of physical remains in the soil\u2014such as camp ditches, fire pits, arrowheads, and tent-post holes.",
      whyItMatters: "Physical evidence in the ground provides an independent check that can confirm or overturn written chronicles.",
      realLifeConnection: "Measuring footprints and campsite rings left behind in a park to see how large a group actually camped there."
    },
    earthworks: {
      id: "earthworks",
      term: "Earthworks",
      shortDef: "Defensive ditches, dirt ramparts, and trench lines dug by soldiers to protect a siege camp.",
      whyItMatters: "Even centuries later, earthworks leave visible outlines from the air, letting historians measure exact camp acreage.",
      realLifeConnection: "Measuring the square footage of a campground to calculate how many tents can physically pitch inside."
    },
    cog_ship: {
      id: "cog_ship",
      term: "Coastal Cog",
      shortDef: "A sturdy, round-bellied medieval cargo ship used to haul grain barrels, timber, and supplies by sea.",
      whyItMatters: "Sea transport carried far more food than overland carts, allowing coastal siege armies to be larger than inland ones.",
      realLifeConnection: "Cargo container ships today carry thousands of times more freight per trip than a single highway truck."
    },
    muster_roll: {
      id: "muster_roll",
      term: "Muster Roll",
      shortDef: "An official payroll list written by a royal paymaster recording every soldier\u2019s name, weapon, and daily wage.",
      whyItMatters: "Treasurers hated overpaying! Muster rolls are among the most trustworthy sources for medieval army sizes.",
      realLifeConnection: "A company\u2019s official payroll or a school\u2019s daily attendance roster."
    },
    men_at_arms: {
      id: "men_at_arms",
      term: "Men-at-Arms",
      shortDef: "Heavily armored medieval cavalry soldiers\u2014including knights and squires\u2014who rode trained warhorses.",
      whyItMatters: "Armor and warhorses were very expensive, so men-at-arms were always a small fraction of a medieval army.",
      realLifeConnection: "Specialized rescue vehicles or aircraft\u2014high impact, high cost, and always fewer in number than standard vehicles."
    },
    infirmary_roll: {
      id: "infirmary_roll",
      term: "Infirmary Roll",
      shortDef: "A ledger kept by abbey healers recording wounded soldiers, medicines used, and observations from town walls.",
      whyItMatters: "Independent local witnesses often provide grounded details\u2014like camp size or garrison count\u2014that balance boastful chronicles.",
      realLifeConnection: "Hospital intake logs after a storm giving a clearer picture than dramatic social media rumors."
    }
  };
  var CONCEPT_WIZARDS = {
    primary_sources: {
      id: "primary_sources",
      title: "Welcome to the Scriptorium: Primary Sources",
      badge: "Historiography Basics",
      intro: "As Lead Historian, you will examine medieval primary sources side by side. Chroniclers often exaggerated army sizes to flatter kings or make stories dramatic!",
      keyRule: "Never trust a single dramatic chronicle on its own. Ask: Who wrote this? Why did they write it? And do boring everyday records (like tollbooks or supply receipts) agree?",
      example: 'A royal poet might boast of "60,000 warriors," while a bridge toll-keeper quietly counted 3,800 men paying silver pennies.',
      realWorldLink: "Today, fact-checkers use this exact skill to compare bold headlines against original data and receipts."
    },
    grain_ration_math: {
      id: "grain_ration_math",
      title: "New Tool: Grain-Ration Math",
      badge: "Logistics Verification",
      intro: "Every medieval soldier needed roughly 2 lbs of grain (bread/flour) per day just to march and fight. Horses needed about 20 lbs of oats and forage per day!",
      keyRule: "Compare Required Food = (Soldiers \xD7 2 lbs + Horses \xD7 20 lbs) \xD7 Days against the actual pounds of food carried by the supply carts.",
      example: "If 40 carts carry 40,000 lbs of grain for 5 days, that feeds ~4,000 soldiers\u2014making a claim of 60,000 soldiers physically impossible!",
      realWorldLink: "Event planners, disaster-relief teams, and astronauts use supply-chain math to plan food and water per person per day."
    },
    terrain_capacity: {
      id: "terrain_capacity",
      title: "New Tool: Terrain Carrying Capacity",
      badge: "Geography & Physics",
      intro: "Armies cannot pass through solid rock! Narrow bridges, steep gorges, and mountain passes create physical bottlenecks.",
      keyRule: "Check the width of the pass and how fast troops march (~3 mph, or ~2.5 yards per second). Multiply frontage by time to find the hard physical ceiling.",
      example: "In a 12-yard-wide rocky gorge, only ~10\u201312 soldiers can walk abreast\u2014limiting how many can pass through or deploy in one hour.",
      realWorldLink: "Traffic engineers and stadium designers use flow-rate and carrying capacity to prevent bottlenecks."
    },
    archaeological_survey: {
      id: "archaeological_survey",
      title: "New Tool: Archaeological Survey & Cross-Reference",
      badge: "Physical Evidence",
      intro: "When written chronicles clash, historians dig into the dirt! Excavated camp earthworks, tent posts, and fire pits reveal how many acres an army actually occupied.",
      keyRule: "A crowded medieval siege camp held roughly 450\u2013500 soldiers per acre. Pair camp acreage with your Cross-Reference Matrix to spot contradictions across 3 sources.",
      example: "An 18-acre camp site physically holds around 8,500\u20139,000 troops\u2014disproving a boast of 100,000 besiegers.",
      realWorldLink: "Scientists and investigators cross-check witness interviews against physical measurements and satellite imagery."
    },
    symbolic_numbers: {
      id: "symbolic_numbers",
      title: "Final Skill: Rhetorical & Symbolic Numbers",
      badge: "Master Historiography",
      intro: 'Medieval writers did not always mean "100,000" literally. Phrases like "ten times ten thousand" were rhetorical\u2014meaning "more people than I could count!"',
      keyRule: "Combine ALL your tools\u2014Muster Rolls (payrolls), Grain-Ration Math, Camp Acreage, and Battlefield Archaeology\u2014to separate poetic drama from historical reality.",
      example: 'A victory ode might shout "100,000," while the King\u2019s own payroll ledger lists exactly 7,300 paid troops.',
      realWorldLink: "Recognizing hyperbole in speeches, ads, and viral posts helps you stay grounded in verifiable facts."
    }
  };

  // src/ui/ScriptoriumUI.ts
  var SEAL_META = {
    credible: {
      label: "Credible",
      img: "assets/sprites/seal_credible.png",
      color: "#2e7d4f",
      shortDesc: "Supported by logistics, terrain, or independent records"
    },
    exaggerated: {
      label: "Exaggerated",
      img: "assets/sprites/seal_exaggerated.png",
      color: "#b02a24",
      shortDesc: "Disproved by food math, physical space, or rhetoric"
    },
    disputed: {
      label: "Disputed",
      img: "assets/sprites/seal_disputed.png",
      color: "#c28520",
      shortDesc: "Secondhand rumor or lacks independent verification"
    }
  };
  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function renderGlossaryMarkup(text) {
    const escaped = escapeHtml(text);
    return escaped.replace(/\[\[([a-z0-9_]+)\|([^\]]+)\]\]/gi, (_m, id, label) => {
      return `<button type="button" class="glossary-term-btn" data-glossary-id="${id}" title="Click for definition">${label}</button>`;
    });
  }
  function formatNum(n) {
    return Math.round(n).toLocaleString("en-US");
  }
  var ScriptoriumUI = class {
    root;
    state;
    sound;
    desk;
    activeGlossaryId = null;
    glossaryDrawerOpen = false;
    casePickerOpen = false;
    shownHintClaimId = null;
    lastSealFeedback = null;
    constructor(root, state, sound, desk) {
      this.root = root;
      this.state = state;
      this.sound = sound;
      this.desk = desk;
      this.root.addEventListener("click", (e) => this.handleClick(e));
      this.root.addEventListener("input", (e) => this.handleInput(e));
      window.addEventListener("keydown", (e) => this.handleKeyDown(e));
      this.render();
    }
    render() {
      if (this.state.screen === "title") {
        this.root.innerHTML = this.renderTitleScreen();
        return;
      }
      const c = this.state.getCurrentCase();
      const allClaims = this.state.getAllClaims(c);
      const sealedCount = Object.keys(this.state.seals).length;
      const modalHtml = this.state.screen === "verdict" && this.state.lastResult ? this.renderVerdictModal(c) : this.state.screen === "complete" ? this.renderCompleteModal() : this.state.wizardQueue.length > 0 ? this.renderConceptWizardModal(this.state.wizardQueue[0]) : this.glossaryDrawerOpen ? this.renderGlossaryDrawer() : this.casePickerOpen ? this.renderCasePickerModal() : this.activeGlossaryId && GLOSSARY_TERMS[this.activeGlossaryId] ? this.renderGlossaryPopover(this.activeGlossaryId) : "";
      const modalOpen = modalHtml.length > 0;
      let html = `
      <div class="desk-shell ${modalOpen ? "modal-hidden" : ""}" ${modalOpen ? 'aria-hidden="true"' : ""}>
        ${this.renderTopHud(c, sealedCount, allClaims.length)}
        ${this.renderTutorialBanner()}
        <div class="mobile-switcher" role="tablist" aria-label="Desk sections">
          <button type="button" class="mobile-tab ${this.state.mobileView === "manuscripts" ? "active" : ""}" data-action="mobile-view" data-view="manuscripts">
            Manuscripts (${sealedCount}/${allClaims.length})
          </button>
          <button type="button" class="mobile-tab ${this.state.mobileView === "tools" ? "active" : ""}" data-action="mobile-view" data-view="tools">
            Evidence Tools
          </button>
          <button type="button" class="mobile-tab ${this.state.mobileView === "verdict" ? "active" : ""}" data-action="mobile-view" data-view="verdict">
            Final Verdict
          </button>
        </div>

        <main class="desk-workspace view-${this.state.mobileView}">
          <section class="manuscripts-pane" aria-label="Primary Source Manuscripts">
            <div class="pane-header">
              <div class="pane-title-wrap">
                <h2 class="pane-title">Primary Source Manuscripts</h2>
                <p class="pane-sub">${escapeHtml(c.briefing)}</p>
              </div>
            </div>
            <div class="manuscript-grid count-${c.sources.length}">
              ${c.sources.map((src) => this.renderManuscriptStrip(src)).join("")}
            </div>
          </section>

          <section class="workbench-pane" aria-label="Evidence Workbench">
            <div class="tool-tabs" role="tablist">
              ${this.renderToolTabBtn(c, "rations", "Grain Math")}
              ${this.renderToolTabBtn(c, "terrain", "Terrain & Map")}
              ${this.renderToolTabBtn(c, "matrix", "Cross-Check")}
              ${this.renderToolTabBtn(c, "verdict", "Final Verdict", sealedCount === allClaims.length)}
            </div>
            <div class="tool-body">
              ${this.renderActiveTool(c, sealedCount, allClaims.length)}
            </div>
          </section>
        </main>
      </div>
      ${modalHtml}
    `;
      this.root.innerHTML = html;
    }
    renderTitleScreen() {
      const completedCount = Object.keys(this.state.save.completedCases).length;
      const ctaLabel = completedCount > 0 ? "Continue Ledger" : "Begin Investigation";
      return `
      <div class="title-overlay">
        <div class="title-card">
          <div class="title-crest-row">
            <img src="assets/sprites/seal_credible.png" alt="" class="title-seal" />
            <img src="assets/sprites/historian_portrait.png" alt="Lead Historian" class="title-portrait" />
            <img src="assets/sprites/seal_exaggerated.png" alt="" class="title-seal" />
          </div>
          <div class="title-eyebrow">Historiography &amp; Primary Source Desk</div>
          <h1 class="game-title">The Chronicler\u2019s Ledger</h1>
          <p class="title-tagline">
            Step into the medieval scriptorium as Lead Historian. Compare conflicting chronicles against grain-ration math, battlefield terrain, and archaeology to separate fact from exaggeration.
          </p>

          <div class="title-actions">
            <button type="button" class="btn-primary btn-hero" data-action="start-game" id="start-game-btn">
              ${ctaLabel}
            </button>
          </div>

          <div class="title-cases-strip">
            ${HISTORICAL_CASES.map((c, idx) => {
        const res = this.state.save.completedCases[c.id];
        return `
                <button type="button" class="title-case-pill ${res ? "done" : ""}" data-action="pick-case" data-case-index="${idx}">
                  <span class="case-pill-roman">${c.roman} \xB7 ${c.year}</span>
                  <span class="case-pill-name">${escapeHtml(c.title)}</span>
                  <span class="case-pill-status">${res ? `\u2713 ${res.rankTitle}` : idx === 0 ? "Tutorial Case" : "Ready"}</span>
                </button>
              `;
      }).join("")}
          </div>
        </div>
      </div>
    `;
    }
    renderTopHud(c, sealed, total) {
      const muted = this.sound.isMuted();
      return `
      <header class="top-hud">
        <div class="hud-left">
          <button type="button" class="hud-btn hud-cases-btn" data-action="open-cases" title="Switch Case">
            Cases
          </button>
          <div class="hud-case-meta">
            <span class="hud-case-roman">${c.roman} \xB7 ${c.year}</span>
            <h1 class="hud-case-title">${escapeHtml(c.title)}</h1>
          </div>
        </div>
        <div class="hud-right">
          <div class="hud-stat" title="Claims fact-checked with wax seals">
            <span class="hud-stat-label">Seals</span>
            <span class="hud-stat-val">${sealed}/${total}</span>
          </div>
          <div class="hud-stat" title="Total Historian Score">
            <span class="hud-stat-label">Score</span>
            <span class="hud-stat-val">${formatNum(this.state.save.totalScore)}</span>
          </div>
          <button type="button" class="hud-btn" data-action="open-glossary">Glossary</button>
          <button type="button" class="hud-btn" data-action="toggle-mute" aria-label="Toggle Sound">
            ${muted ? "Sound: Off" : "Sound: On"}
          </button>
        </div>
      </header>
    `;
    }
    renderTutorialBanner() {
      if (this.state.currentCaseIndex !== 0 || this.state.tutorialStep >= 4) return "";
      const steps = [
        "Step 1 of 4 \u2014 Read the Manuscripts: Tap any underlined glossary word or click a highlighted claim below to inspect it.",
        'Step 2 of 4 \u2014 Check the Grain Math: In the Grain Math tool, press "Test Aldwin (60,000)" and "Test Tamsin (3,800)" to see who the food supply supports!',
        "Step 3 of 4 \u2014 Stamp Wax Seals: Press Credible, Exaggerated, or Disputed wax seals onto each claim on the parchment strips.",
        "Step 4 of 4 \u2014 Submit Verdict: Open the Final Verdict tab, dial in your realistic army count, and click Submit Historian\u2019s Report!"
      ];
      const text = steps[this.state.tutorialStep] ?? steps[0];
      return `
      <div class="tutorial-banner" role="status">
        <img src="assets/sprites/historian_portrait.png" alt="" class="tutorial-avatar" />
        <div class="tutorial-text">${escapeHtml(text)}</div>
        <button type="button" class="btn-subtle btn-xs" data-action="skip-tutorial">Skip Guide</button>
      </div>
    `;
    }
    renderManuscriptStrip(src) {
      return `
      <article class="manuscript-card">
        <div class="manuscript-header">
          <div>
            <h3 class="manuscript-author">${escapeHtml(src.author)}</h3>
            <div class="manuscript-role">${escapeHtml(src.role)} \xB7 <span>${escapeHtml(src.origin)}</span></div>
          </div>
        </div>
        <div class="manuscript-bias">
          <strong>Source Context:</strong> ${escapeHtml(src.perspectiveNote)}
        </div>
        <p class="manuscript-excerpt">${renderGlossaryMarkup(src.excerpt)}</p>
        <div class="claims-list">
          ${src.claims.map((cl) => this.renderClaimCard(cl)).join("")}
        </div>
      </article>
    `;
    }
    renderClaimCard(cl) {
      const isSelected = this.state.selectedClaimId === cl.id;
      const currentSeal = this.state.seals[cl.id];
      const hintOpen = this.shownHintClaimId === cl.id;
      const sealBadge = currentSeal ? `<span class="stamped-pill seal-${currentSeal}">
           <img src="${SEAL_META[currentSeal].img}" alt="" class="mini-seal-img" />
           ${SEAL_META[currentSeal].label}
         </span>` : `<span class="stamped-pill unstamped">Unchecked</span>`;
      return `
      <div class="claim-card ${isSelected ? "selected" : ""} ${currentSeal ? "sealed" : ""}" data-action="select-claim" data-claim-id="${cl.id}">
        <div class="claim-top">
          <span class="claim-metric">${escapeHtml(cl.metricLabel)}: <strong>${escapeHtml(cl.claimedValue)}</strong></span>
          ${sealBadge}
        </div>
        <div class="claim-quote">${escapeHtml(cl.quote)}</div>
        <div class="claim-actions-row">
          <div class="seal-btn-group" role="group" aria-label="Stamp wax seal">
            ${["credible", "exaggerated", "disputed"].map(
        (v) => `
              <button type="button"
                class="seal-stamp-btn ${currentSeal === v ? "active" : ""} seal-type-${v}"
                data-action="stamp-seal"
                data-claim-id="${cl.id}"
                data-verdict="${v}"
                title="${SEAL_META[v].shortDesc}">
                <img src="${SEAL_META[v].img}" alt="" class="btn-seal-icon" />
                <span>${SEAL_META[v].label}</span>
              </button>
            `
      ).join("")}
          </div>
          <button type="button" class="hint-toggle-btn" data-action="toggle-hint" data-claim-id="${cl.id}">
            ${hintOpen ? "Hide Hint" : "Hint"}
          </button>
        </div>
        ${hintOpen ? `<div class="claim-hint-box"><strong>Scholar\u2019s Hint:</strong> ${escapeHtml(cl.hint)}</div>` : ""}
      </div>
    `;
    }
    renderToolTabBtn(c, tab, label, pulse = false) {
      const unlocked = c.unlockedTools.includes(tab);
      const active = this.state.activeTab === tab;
      if (!unlocked) {
        return `<button type="button" class="tool-tab locked" disabled title="Unlocks in a later case">\u{1F512} ${label}</button>`;
      }
      return `
      <button type="button" class="tool-tab ${active ? "active" : ""} ${pulse ? "pulse-ready" : ""}" data-action="select-tab" data-tab="${tab}">
        ${label}
      </button>
    `;
    }
    renderActiveTool(c, sealed, total) {
      if (this.state.activeTab === "rations") {
        return this.renderRationsTool(c);
      }
      if (this.state.activeTab === "terrain") {
        return this.renderTerrainTool(c);
      }
      if (this.state.activeTab === "matrix") {
        return this.renderMatrixTool(c);
      }
      return this.renderVerdictTool(c, sealed, total);
    }
    renderRationsTool(c) {
      const cfg = c.rationConfig;
      const soldierLbs = this.state.rationSoldiers * cfg.lbsPerSoldierDay * this.state.rationDays;
      const horseLbs = this.state.rationHorses * cfg.lbsPerHorseDay * this.state.rationDays;
      const totalNeeded = soldierLbs + horseLbs;
      const available = cfg.availableSupplyLbs;
      const ratio = totalNeeded / Math.max(1, available);
      const feasible = totalNeeded <= available * 1.12;
      const barPct = Math.min(100, Math.round(ratio * 100));
      return `
      <div class="tool-panel">
        <div class="tool-intro-box">
          <div class="tool-heading">Grain-Ration Logistics Calculator</div>
          <p class="tool-desc">${escapeHtml(cfg.supplySourceDesc)}</p>
        </div>

        <div class="preset-row">
          ${cfg.presets.map(
        (p, idx) => `
            <button type="button" class="btn-brass-sm" data-action="apply-preset" data-preset-index="${idx}">
              ${escapeHtml(p.label)}
            </button>
          `
      ).join("")}
        </div>

        <div class="calc-sliders">
          <label class="calc-field">
            <div class="calc-label-row">
              <span>Soldiers (2 lbs grain/day)</span>
              <strong>${formatNum(this.state.rationSoldiers)}</strong>
            </div>
            <input type="range" min="500" max="100000" step="100" value="${this.state.rationSoldiers}" data-input="ration-soldiers" />
          </label>

          <label class="calc-field">
            <div class="calc-label-row">
              <span>Horses Fed from Carts (20 lbs/day)</span>
              <strong>${formatNum(this.state.rationHorses)}</strong>
            </div>
            <input type="range" min="0" max="40000" step="50" value="${this.state.rationHorses}" data-input="ration-horses" />
          </label>

          <label class="calc-field">
            <div class="calc-label-row">
              <span>Campaign Duration (Days)</span>
              <strong>${this.state.rationDays} days</strong>
            </div>
            <input type="range" min="1" max="14" step="1" value="${this.state.rationDays}" data-input="ration-days" />
          </label>
        </div>

        <div class="calc-readout ${feasible ? "feasible" : "impossible"}">
          <div class="readout-status">
            ${feasible ? "\u2713 LOGISTICALLY FEASIBLE" : "\u2715 IMPOSSIBLE SUPPLY DEFICIT"}
          </div>
          <div class="readout-math">
            <div>Soldiers Need: <strong>${formatNum(soldierLbs)} lbs</strong></div>
            <div>Horses Need: <strong>${formatNum(horseLbs)} lbs</strong></div>
            <div>Total Required: <strong>${formatNum(totalNeeded)} lbs</strong> vs. Available <strong>${formatNum(available)} lbs</strong></div>
          </div>
          <div class="meter-track">
            <div class="meter-fill ${feasible ? "ok" : "over"}" style="width: ${barPct}%"></div>
          </div>
          <div class="readout-summary">
            ${feasible ? `Available supplies cover this force (${Math.round(ratio * 100)}% of stock used).` : `Requires ${ratio.toFixed(1)}\xD7 more food than the supply train can carry!`}
          </div>
        </div>

        ${this.lastSealFeedback ? `<div class="micro-feedback tone-${this.lastSealFeedback.tone}">${escapeHtml(this.lastSealFeedback.text)}</div>` : ""}
      </div>
    `;
    }
    renderTerrainTool(c) {
      const t = c.terrainConfig;
      const minCamp = t.campAcres && t.soldiersPerAcreMin ? t.campAcres * t.soldiersPerAcreMin : 0;
      const maxCamp = t.campAcres && t.soldiersPerAcreMax ? t.campAcres * t.soldiersPerAcreMax : 0;
      return `
      <div class="tool-panel">
        <div class="terrain-top">
          <img src="${t.mapImage}" alt="${escapeHtml(t.mapTitle)}" class="battle-map-img" />
          <div>
            <div class="tool-heading">${escapeHtml(t.mapTitle)}</div>
            <p class="tool-desc">${escapeHtml(t.terrainSummary)}</p>
          </div>
        </div>

        ${t.passWidthYards ? `
          <div class="evidence-card">
            <div class="evidence-card-title">Terrain Carrying Capacity Math</div>
            <ul class="evidence-list">
              <li><strong>Measured Gorge Width:</strong> ${t.passWidthYards} yards between sheer rock walls</li>
              <li><strong>Combat Frontage:</strong> ~10\u201312 soldiers abreast max</li>
              <li><strong>Physical Deployment Ceiling:</strong> ~${formatNum(t.maxDeploymentEstimate ?? 2800)} soldiers in ambush positions</li>
            </ul>
          </div>
        ` : ""}

        ${t.archaeologyEnabled && t.campAcres ? `
          <div class="evidence-card arch-card">
            <div class="evidence-card-title">Archaeological Camp Survey</div>
            <div class="arch-formula">
              <strong>${t.campAcres} excavated acres</strong> \xD7 (${t.soldiersPerAcreMin}\u2013${t.soldiersPerAcreMax} troops/acre)
              = <span class="arch-result">${formatNum(minCamp)} \u2013 ${formatNum(maxCamp)} soldiers</span>
            </div>
            <ul class="evidence-list">
              ${(t.archaeologyFindings ?? []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}
      </div>
    `;
    }
    renderMatrixTool(c) {
      return `
      <div class="tool-panel">
        <div class="tool-intro-box">
          <div class="tool-heading">Cross-Reference Matrix</div>
          <p class="tool-desc">Compare every chronicler\u2019s claim side-by-side against physical &amp; logistical evidence to spot contradictions.</p>
        </div>
        <div class="matrix-scroll">
          <table class="xref-table">
            <thead>
              <tr>
                <th>Topic</th>
                ${c.sources.map((s) => `<th>${escapeHtml(s.author.split(" ")[0] + " " + (s.author.split(" ")[1] ?? ""))}</th>`).join("")}
                <th>Physical Proof</th>
              </tr>
            </thead>
            <tbody>
              ${c.crossRefRows.map(
        (row) => `
                <tr class="xref-row status-${row.status}">
                  <td><strong>${escapeHtml(row.topic)}</strong></td>
                  ${c.sources.map((s) => `<td>${escapeHtml(row.sourceValues[s.id] ?? "\u2014")}</td>`).join("")}
                  <td class="proof-cell">${escapeHtml(row.physicalEvidence)}</td>
                </tr>
              `
      ).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
    }
    renderVerdictTool(c, sealed, total) {
      const v = c.verdictConfig;
      const allSealed = sealed >= total;
      return `
      <div class="tool-panel verdict-panel">
        <div class="tool-intro-box">
          <div class="tool-heading">Lead Historian\u2019s Verdict Ledger</div>
          <p class="tool-desc">${escapeHtml(c.targetQuestion)}</p>
        </div>

        <div class="checklist-pill ${allSealed ? "ready" : "pending"}">
          ${allSealed ? `\u2713 All ${total} manuscript claims stamped with wax seals!` : `\u26A0 ${sealed} of ${total} manuscript claims sealed (stamp all claims for full credit)`}
        </div>

        <div class="estimate-box">
          <div class="estimate-number">${formatNum(this.state.estimateValue)} <span>${escapeHtml(v.unitLabel)}</span></div>
          <input
            type="range"
            min="${v.minEstimate}"
            max="${v.maxEstimate}"
            step="${v.step}"
            value="${this.state.estimateValue}"
            data-input="verdict-estimate"
            class="verdict-slider"
          />
          <div class="estimate-bounds">
            <span>${formatNum(v.minEstimate)}</span>
            <div class="fine-tune-row">
              <button type="button" class="btn-brass-xs" data-action="nudge-estimate" data-delta="${-v.step}">\u2212${v.step}</button>
              <button type="button" class="btn-brass-xs" data-action="nudge-estimate" data-delta="${v.step}">+${v.step}</button>
            </div>
            <span>${formatNum(v.maxEstimate)}</span>
          </div>
        </div>

        <button type="button" class="btn-primary btn-submit-verdict" data-action="submit-verdict">
          Seal &amp; Submit Historian\u2019s Report
        </button>
      </div>
    `;
    }
    renderConceptWizardModal(conceptId) {
      const w = CONCEPT_WIZARDS[conceptId];
      if (!w) return "";
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="wizard-title">
        <div class="parchment-modal wizard-modal">
          <div class="wizard-top">
            <img src="assets/sprites/historian_portrait.png" alt="Lead Historian" class="wizard-portrait" />
            <div>
              <span class="wizard-badge">${escapeHtml(w.badge)}</span>
              <h2 id="wizard-title" class="modal-title">${escapeHtml(w.title)}</h2>
            </div>
          </div>
          <p class="modal-lead">${escapeHtml(w.intro)}</p>
          <div class="wizard-rule-box">
            <strong>How It Works:</strong> ${escapeHtml(w.keyRule)}
          </div>
          <div class="wizard-example">
            <strong>Example:</strong> ${escapeHtml(w.example)}
          </div>
          <div class="wizard-realworld">
            <strong>Real-Life Connection:</strong> ${escapeHtml(w.realWorldLink)}
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-primary" data-action="dismiss-wizard">
              Understood \u2014 Open Desk
            </button>
          </div>
        </div>
      </div>
    `;
    }
    renderVerdictModal(c) {
      const r = this.state.lastResult;
      if (!r) return "";
      const allClaims = this.state.getAllClaims(c);
      const hasNext = this.state.currentCaseIndex + 1 < HISTORICAL_CASES.length;
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="verdict-title">
        <div class="parchment-modal verdict-modal">
          <div class="verdict-banner">
            <img src="assets/sprites/historian_portrait.png" alt="" class="wizard-portrait" />
            <div>
              <div class="wizard-badge">${c.roman} Complete \xB7 Rank Earned</div>
              <h2 id="verdict-title" class="modal-title">${escapeHtml(r.rankTitle)} (${formatNum(r.totalPoints)} pts)</h2>
            </div>
          </div>

          <div class="verdict-stats-grid">
            <div class="vstat-card">
              <div class="vstat-label">Wax Seals Accurate</div>
              <div class="vstat-val">${r.sealScore} / ${r.sealTotal}</div>
            </div>
            <div class="vstat-card">
              <div class="vstat-label">Your Estimate</div>
              <div class="vstat-val">${formatNum(r.estimateSubmitted)}</div>
            </div>
            <div class="vstat-card">
              <div class="vstat-label">Reconciled Range</div>
              <div class="vstat-val">${formatNum(c.verdictConfig.closeRange[0])}\u2013${formatNum(c.verdictConfig.closeRange[1])}</div>
            </div>
          </div>

          <div class="verdict-claims-review">
            <div class="review-heading">Claim-by-Claim Audit</div>
            ${allClaims.map((cl) => {
        const chosen = this.state.seals[cl.id];
        const ok = chosen === cl.correctSeal;
        return `
                <div class="review-row ${ok ? "ok" : "miss"}">
                  <div class="review-row-top">
                    <strong>${ok ? "\u2713" : "\u2715"} ${escapeHtml(cl.metricLabel)}:</strong>
                    <span>Correct Seal: <em>${SEAL_META[cl.correctSeal].label}</em></span>
                  </div>
                  <div class="review-exp">${escapeHtml(cl.explanation)}</div>
                </div>
              `;
      }).join("")}
          </div>

          <div class="historian-note-box">
            <div class="note-title">${escapeHtml(c.historianNoteTitle)}</div>
            <p>${escapeHtml(c.historianNoteBody)}</p>
            <div class="note-skill"><strong>Everyday Skill:</strong> ${escapeHtml(c.realWorldSkill)}</div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-subtle" data-action="retry-case">Re-Examine Case</button>
            ${hasNext ? `<button type="button" class="btn-primary" data-action="next-case">Next Investigation \u2192</button>` : `<button type="button" class="btn-primary" data-action="finish-ledger">View Master Diploma</button>`}
          </div>
        </div>
      </div>
    `;
    }
    renderCompleteModal() {
      const overallRank = this.state.getOverallRank();
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true">
        <div class="parchment-modal complete-modal">
          <div class="title-crest-row">
            <img src="assets/sprites/seal_credible.png" alt="" class="title-seal" />
            <img src="assets/sprites/historian_portrait.png" alt="" class="title-portrait" />
            <img src="assets/sprites/seal_disputed.png" alt="" class="title-seal" />
          </div>
          <div class="wizard-badge">All Four Historical Audits Completed</div>
          <h2 class="modal-title">${escapeHtml(overallRank)}</h2>
          <p class="modal-lead">
            Final Ledger Score: <strong>${formatNum(this.state.save.totalScore)} / 4,000</strong>.
            You reconciled medieval chronicles using grain-ration math, terrain carrying capacity, archaeological camp surveys, and cross-reference matrices!
          </p>
          <div class="modal-footer">
            <button type="button" class="btn-subtle" data-action="open-cases">Replay Any Case</button>
            <button type="button" class="btn-primary" data-action="return-title">Return to Title Desk</button>
          </div>
        </div>
      </div>
    `;
    }
    renderGlossaryPopover(termId) {
      const t = GLOSSARY_TERMS[termId];
      return `
      <div class="modal-backdrop light" data-action="close-popover" role="dialog" aria-modal="true">
        <div class="parchment-modal glossary-pop" onclick="event.stopPropagation()">
          <div class="wizard-badge">Scholar\u2019s Glossary</div>
          <h2 class="modal-title">${escapeHtml(t.term)}</h2>
          <p class="modal-lead">${escapeHtml(t.shortDef)}</p>
          <div class="wizard-rule-box"><strong>Why Historians Care:</strong> ${escapeHtml(t.whyItMatters)}</div>
          <div class="wizard-realworld"><strong>Real-Life Connection:</strong> ${escapeHtml(t.realLifeConnection)}</div>
          <div class="modal-footer">
            <button type="button" class="btn-primary" data-action="close-popover">Close Definition</button>
          </div>
        </div>
      </div>
    `;
    }
    renderGlossaryDrawer() {
      const terms = Object.values(GLOSSARY_TERMS);
      return `
      <div class="modal-backdrop" data-action="close-glossary" role="dialog" aria-modal="true">
        <div class="parchment-modal glossary-drawer" onclick="event.stopPropagation()">
          <div class="drawer-header">
            <div>
              <div class="wizard-badge">K\u201312 Reference Guide</div>
              <h2 class="modal-title">Scholar\u2019s Glossary</h2>
            </div>
            <button type="button" class="btn-subtle" data-action="close-glossary">Close</button>
          </div>
          <div class="glossary-list">
            ${terms.map(
        (t) => `
              <div class="glossary-entry">
                <div class="glossary-entry-term">${escapeHtml(t.term)}</div>
                <p class="glossary-entry-def">${escapeHtml(t.shortDef)}</p>
                <div class="glossary-entry-link"><strong>Real life:</strong> ${escapeHtml(t.realLifeConnection)}</div>
              </div>
            `
      ).join("")}
          </div>
        </div>
      </div>
    `;
    }
    renderCasePickerModal() {
      return `
      <div class="modal-backdrop" data-action="close-cases" role="dialog" aria-modal="true">
        <div class="parchment-modal case-picker-modal" onclick="event.stopPropagation()">
          <div class="drawer-header">
            <div>
              <div class="wizard-badge">Scriptorium Case Archive</div>
              <h2 class="modal-title">Select Historical Case</h2>
            </div>
            <button type="button" class="btn-subtle" data-action="close-cases">Close</button>
          </div>
          <div class="case-picker-grid">
            ${HISTORICAL_CASES.map((c, idx) => {
        const res = this.state.save.completedCases[c.id];
        return `
                <button type="button" class="case-picker-card ${idx === this.state.currentCaseIndex ? "current" : ""}" data-action="pick-case" data-case-index="${idx}">
                  <img src="${c.mapImage}" alt="" class="case-picker-map" />
                  <div class="case-picker-info">
                    <div class="case-pill-roman">${c.roman} \xB7 ${c.year}</div>
                    <div class="case-picker-title">${escapeHtml(c.title)}</div>
                    <div class="case-picker-sub">${escapeHtml(c.subtitle)}</div>
                    <div class="case-pill-status">${res ? `\u2713 ${res.rankTitle} (${res.totalPoints} pts)` : "Open Investigation"}</div>
                  </div>
                </button>
              `;
      }).join("")}
          </div>
        </div>
      </div>
    `;
    }
    handleClick(e) {
      const target = e.target?.closest("[data-action], [data-glossary-id]");
      if (!target) return;
      void this.sound.unlockAndStart();
      const glossaryId = target.dataset.glossaryId;
      if (glossaryId && GLOSSARY_TERMS[glossaryId]) {
        e.stopPropagation();
        this.sound.play("parchment");
        this.activeGlossaryId = glossaryId;
        if (this.state.tutorialStep === 0) {
          this.state.tutorialStep = 1;
        }
        this.render();
        return;
      }
      const action = target.dataset.action;
      switch (action) {
        case "start-game": {
          this.sound.play("parchment");
          this.state.startCase(this.state.save.unlockedCaseIndex);
          this.render();
          break;
        }
        case "pick-case": {
          const idx = Number(target.dataset.caseIndex ?? 0);
          this.sound.play("parchment");
          this.casePickerOpen = false;
          this.state.startCase(idx);
          this.render();
          break;
        }
        case "select-claim": {
          const claimId = target.dataset.claimId;
          if (claimId && claimId !== this.state.selectedClaimId) {
            this.sound.play("quill");
            this.state.markClaimInspected(claimId);
            this.render();
          } else if (claimId && this.state.tutorialStep === 0) {
            this.state.markClaimInspected(claimId);
            this.render();
          }
          break;
        }
        case "stamp-seal": {
          e.stopPropagation();
          const claimId = target.dataset.claimId;
          const verdict = target.dataset.verdict;
          if (claimId && verdict) {
            const { allSealed, isCorrect } = this.state.applySeal(claimId, verdict);
            this.sound.play("seal_stamp");
            const rect = target.getBoundingClientRect();
            this.desk.spawnBurst(
              rect.left + rect.width * 0.5,
              rect.top + rect.height * 0.5,
              SEAL_META[verdict].color,
              16
            );
            if (this.state.currentCaseIndex === 0) {
              this.lastSealFeedback = {
                text: isCorrect ? `Nice deduction! That seal matches the evidence.` : `Tip: Double-check the Grain Math or Source Context \u2014 you can re-stamp any seal before submitting!`,
                tone: isCorrect ? "good" : "info"
              };
            } else {
              this.lastSealFeedback = null;
            }
            if (allSealed) {
              this.sound.play("chime_good");
            }
            this.render();
          }
          break;
        }
        case "toggle-hint": {
          e.stopPropagation();
          const claimId = target.dataset.claimId ?? null;
          this.sound.play("click");
          this.shownHintClaimId = this.shownHintClaimId === claimId ? null : claimId;
          this.render();
          break;
        }
        case "select-tab": {
          const tab = target.dataset.tab;
          if (tab) {
            this.sound.play("parchment");
            this.state.activeTab = tab;
            this.render();
          }
          break;
        }
        case "mobile-view": {
          const view = target.dataset.view;
          if (view) {
            this.sound.play("click");
            this.state.mobileView = view;
            if (view === "verdict") {
              this.state.activeTab = "verdict";
            } else if (view === "tools" && this.state.activeTab === "verdict") {
              this.state.activeTab = "rations";
            }
            this.render();
          }
          break;
        }
        case "apply-preset": {
          const idx = Number(target.dataset.presetIndex ?? 0);
          const preset = this.state.getCurrentCase().rationConfig.presets[idx];
          if (preset) {
            this.sound.play("click");
            this.state.rationSoldiers = preset.soldiers;
            this.state.rationHorses = preset.horses;
            this.state.rationDays = preset.days;
            this.state.markRationsTested();
            if (this.state.currentCaseIndex === 0) {
              this.state.triggerConceptIfUnseen("grain_ration_math");
            }
            this.render();
          }
          break;
        }
        case "nudge-estimate": {
          const delta = Number(target.dataset.delta ?? 0);
          const v = this.state.getCurrentCase().verdictConfig;
          this.sound.play("click");
          this.state.estimateValue = Math.max(
            v.minEstimate,
            Math.min(v.maxEstimate, this.state.estimateValue + delta)
          );
          this.render();
          break;
        }
        case "submit-verdict": {
          const res = this.state.submitVerdict();
          this.sound.play(res.passed ? "chime_good" : "chime_warn");
          this.desk.spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, "#e8be63", 28);
          this.render();
          break;
        }
        case "dismiss-wizard": {
          this.sound.play("parchment");
          this.state.dismissCurrentWizard();
          this.render();
          break;
        }
        case "skip-tutorial": {
          this.sound.play("click");
          this.state.tutorialStep = 4;
          this.state.save.tutorialDone = true;
          void this.state.persist();
          this.render();
          break;
        }
        case "retry-case": {
          this.sound.play("parchment");
          this.state.startCase(this.state.currentCaseIndex);
          this.render();
          break;
        }
        case "next-case": {
          this.sound.play("parchment");
          this.state.startCase(this.state.currentCaseIndex + 1);
          this.render();
          break;
        }
        case "finish-ledger": {
          this.sound.play("chime_good");
          this.state.screen = "complete";
          this.render();
          break;
        }
        case "return-title": {
          this.sound.play("parchment");
          this.state.screen = "title";
          this.render();
          break;
        }
        case "open-glossary": {
          this.sound.play("parchment");
          this.glossaryDrawerOpen = true;
          this.activeGlossaryId = null;
          this.render();
          break;
        }
        case "close-glossary": {
          this.sound.play("click");
          this.glossaryDrawerOpen = false;
          this.render();
          break;
        }
        case "close-popover": {
          this.sound.play("click");
          this.activeGlossaryId = null;
          this.render();
          break;
        }
        case "open-cases": {
          this.sound.play("parchment");
          this.casePickerOpen = true;
          this.render();
          break;
        }
        case "close-cases": {
          this.sound.play("click");
          this.casePickerOpen = false;
          this.render();
          break;
        }
        case "toggle-mute": {
          const muted = this.sound.toggleMute();
          this.state.save.muted = muted;
          void this.state.persist();
          this.render();
          break;
        }
      }
    }
    handleInput(e) {
      const input = e.target;
      if (!input || !input.dataset.input) return;
      const val = Number(input.value);
      if (!Number.isFinite(val)) return;
      switch (input.dataset.input) {
        case "ration-soldiers":
          this.state.rationSoldiers = val;
          this.state.markRationsTested();
          this.render();
          break;
        case "ration-horses":
          this.state.rationHorses = val;
          this.state.markRationsTested();
          this.render();
          break;
        case "ration-days":
          this.state.rationDays = val;
          this.state.markRationsTested();
          this.render();
          break;
        case "verdict-estimate":
          this.state.estimateValue = val;
          this.render();
          break;
      }
    }
    handleKeyDown(e) {
      if (e.key === "Escape") {
        if (this.state.wizardQueue.length > 0) {
          this.state.dismissCurrentWizard();
          this.render();
          return;
        }
        if (this.glossaryDrawerOpen || this.casePickerOpen || this.activeGlossaryId) {
          this.glossaryDrawerOpen = false;
          this.casePickerOpen = false;
          this.activeGlossaryId = null;
          this.render();
          return;
        }
      }
      if (this.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        void this.sound.unlockAndStart();
        this.state.startCase(this.state.save.unlockedCaseIndex);
        this.render();
        return;
      }
      if (this.state.screen !== "playing") return;
      if (this.state.wizardQueue.length > 0 || this.glossaryDrawerOpen || this.casePickerOpen) return;
      const claims = this.state.getAllClaims();
      if (claims.length === 0) return;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        const idx = claims.findIndex((cl) => cl.id === this.state.selectedClaimId);
        const next = claims[(idx + 1) % claims.length];
        this.state.markClaimInspected(next.id);
        this.sound.play("quill");
        this.render();
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        const idx = claims.findIndex((cl) => cl.id === this.state.selectedClaimId);
        const prev = claims[(idx - 1 + claims.length) % claims.length];
        this.state.markClaimInspected(prev.id);
        this.sound.play("quill");
        this.render();
      } else if (e.key === "1" || e.key === "2" || e.key === "3") {
        const claimId = this.state.selectedClaimId ?? claims[0].id;
        const map = { "1": "credible", "2": "exaggerated", "3": "disputed" };
        const verdict = map[e.key];
        if (verdict) {
          this.state.applySeal(claimId, verdict);
          this.sound.play("seal_stamp");
          this.desk.spawnBurst(window.innerWidth * 0.35, window.innerHeight * 0.55, SEAL_META[verdict].color, 14);
          this.render();
        }
      } else if (e.key === " " || e.key === "Enter") {
        const presets = this.state.getCurrentCase().rationConfig.presets;
        if (presets.length > 1) {
          const nextPreset = this.state.rationSoldiers === presets[0].soldiers ? presets[1] : presets[0];
          this.state.rationSoldiers = nextPreset.soldiers;
          this.state.rationHorses = nextPreset.horses;
          this.state.rationDays = nextPreset.days;
          this.state.markRationsTested();
          this.sound.play("click");
          this.render();
        }
      }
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
    const canvas = document.getElementById("desk-canvas");
    const uiRoot = document.getElementById("ui-root");
    if (!canvas || !uiRoot) {
      throw new Error("Missing #desk-canvas or #ui-root elements");
    }
    const desk = new DeskAmbient(canvas);
    desk.start();
    const state = new GameState();
    await state.hydrate();
    const sound = new SoundManager(state.save.muted);
    const ui = new ScriptoriumUI(uiRoot, state, sound, desk);
    window.game = {
      get state() {
        const c = state.getCurrentCase();
        const total = state.getAllClaims(c).length;
        const mappedScreen = state.screen === "complete" ? "gameover" : state.screen === "verdict" ? "playing" : state.screen;
        return {
          screen: mappedScreen,
          score: state.save.totalScore,
          lives: 3,
          caseIndex: state.currentCaseIndex,
          caseTitle: c.title,
          activeTab: state.activeTab,
          tutorialStep: state.tutorialStep,
          sealsPlaced: Object.keys(state.seals).length,
          sealsTotal: total,
          player: { x: 0, y: 0, rank: state.getOverallRank() }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          desk.step(dt);
        }
        desk.render();
      },
      pause() {
        desk.setPaused(true);
      },
      resume() {
        desk.setPaused(false);
      },
      startCase(index) {
        state.startCase(index);
        ui.render();
      },
      selectTab(tab) {
        state.activeTab = tab;
        ui.render();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL2NhbnZhcy9EZXNrQW1iaWVudC50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvZGF0YS9jYXNlcy50cyIsICIuLi9zcmMvZ2FtZS9HYW1lU3RhdGUudHMiLCAiLi4vc3JjL2RhdGEvZ2xvc3NhcnkudHMiLCAiLi4vc3JjL3VpL1NjcmlwdG9yaXVtVUkudHMiLCAiLi4vc3JjL21haW4udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImludGVyZmFjZSBEdXN0TW90ZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBCdXJzdFBhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbiAgY29sb3I6IHN0cmluZztcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBEZXNrQW1iaWVudCB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSBiZ0ltZzogSFRNTEltYWdlRWxlbWVudDtcbiAgcHJpdmF0ZSBiZ0xvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHdpZHRoID0gMTI4MDtcbiAgcHJpdmF0ZSBoZWlnaHQgPSA3MjA7XG4gIHByaXZhdGUgZHByID0gMTtcbiAgcHJpdmF0ZSB0aW1lID0gMDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByYWZJZCA9IDA7XG4gIHByaXZhdGUgbGFzdFRzID0gMDtcbiAgcHJpdmF0ZSBtb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIGJ1cnN0czogQnVyc3RQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcjogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGluaXRpYWxpemUgMkQgY29udGV4dCBmb3IgZGVzayBjYW52YXMnKTtcbiAgICB9XG4gICAgdGhpcy5jdHggPSBjdHg7XG5cbiAgICB0aGlzLmJnSW1nID0gbmV3IEltYWdlKCk7XG4gICAgdGhpcy5iZ0ltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLmJnTG9hZGVkID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMuYmdJbWcuc3JjID0gJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9zY3JpcHRvcml1bV9kZXNrLnBuZyc7XG5cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLnJlc2l6ZSgpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMucmVzaXplKCk7XG4gICAgdGhpcy5zZWVkTW90ZXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZE1vdGVzKCk6IHZvaWQge1xuICAgIHRoaXMubW90ZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIHRoaXMubW90ZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiB0aGlzLndpZHRoLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogdGhpcy5oZWlnaHQsXG4gICAgICAgIHZ4OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA5LFxuICAgICAgICB2eTogLTMgLSBNYXRoLnJhbmRvbSgpICogOCxcbiAgICAgICAgcjogMS4yICsgTWF0aC5yYW5kb20oKSAqIDIuMixcbiAgICAgICAgYWxwaGE6IDAuMTYgKyBNYXRoLnJhbmRvbSgpICogMC4zNCxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMlxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLndpZHRoID0gTWF0aC5tYXgoMzIwLCB3aW5kb3cuaW5uZXJXaWR0aCk7XG4gICAgdGhpcy5oZWlnaHQgPSBNYXRoLm1heCgyNDAsIHdpbmRvdy5pbm5lckhlaWdodCk7XG4gICAgdGhpcy5kcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICB0aGlzLmNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQodGhpcy53aWR0aCAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKHRoaXMuaGVpZ2h0ICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY2FudmFzLnN0eWxlLndpZHRoID0gYCR7dGhpcy53aWR0aH1weGA7XG4gICAgdGhpcy5jYW52YXMuc3R5bGUuaGVpZ2h0ID0gYCR7dGhpcy5oZWlnaHR9cHhgO1xuICAgIHRoaXMuY3R4LnNldFRyYW5zZm9ybSh0aGlzLmRwciwgMCwgMCwgdGhpcy5kcHIsIDAsIDApO1xuICB9XG5cbiAgcHVibGljIHNwYXduQnVyc3QoY2xpZW50WDogbnVtYmVyLCBjbGllbnRZOiBudW1iZXIsIGNvbG9yOiBzdHJpbmcsIGNvdW50ID0gMTgpOiB2b2lkIHtcbiAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc3QgeCA9IGNsaWVudFggLSByZWN0LmxlZnQ7XG4gICAgY29uc3QgeSA9IGNsaWVudFkgLSByZWN0LnRvcDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gKE1hdGguUEkgKiAyICogaSkgLyBjb3VudCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuNDtcbiAgICAgIGNvbnN0IHNwZWVkID0gNDUgKyBNYXRoLnJhbmRvbSgpICogMTE1O1xuICAgICAgdGhpcy5idXJzdHMucHVzaCh7XG4gICAgICAgIHgsXG4gICAgICAgIHksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gMjAsXG4gICAgICAgIHI6IDIuMiArIE1hdGgucmFuZG9tKCkgKiAzLjUsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuMzVcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGFydCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yYWZJZCkgcmV0dXJuO1xuICAgIHRoaXMubGFzdFRzID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgY29uc3QgdGljayA9ICh0czogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCAodHMgLSB0aGlzLmxhc3RUcykgLyAxMDAwKSk7XG4gICAgICB0aGlzLmxhc3RUcyA9IHRzO1xuICAgICAgaWYgKCF0aGlzLnBhdXNlZCkge1xuICAgICAgICB0aGlzLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gICAgfTtcbiAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudGltZSArPSBkdDtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tb3Rlcykge1xuICAgICAgbS54ICs9IChtLnZ4ICsgTWF0aC5zaW4odGhpcy50aW1lICogMC43ICsgbS5waGFzZSkgKiA1KSAqIGR0O1xuICAgICAgbS55ICs9IG0udnkgKiBkdDtcbiAgICAgIGlmIChtLnkgPCAtMTIpIHtcbiAgICAgICAgbS55ID0gdGhpcy5oZWlnaHQgKyAxMDtcbiAgICAgICAgbS54ID0gTWF0aC5yYW5kb20oKSAqIHRoaXMud2lkdGg7XG4gICAgICB9XG4gICAgICBpZiAobS54IDwgLTEyKSBtLnggPSB0aGlzLndpZHRoICsgMTA7XG4gICAgICBpZiAobS54ID4gdGhpcy53aWR0aCArIDEyKSBtLnggPSAtMTA7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuYnVyc3RzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5idXJzdHNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICB0aGlzLmJ1cnN0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC54ICs9IHAudnggKiBkdDtcbiAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICBwLnZ5ICs9IDEyMCAqIGR0O1xuICAgICAgcC52eCAqPSAwLjk2O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdyA9IHRoaXMud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuaGVpZ2h0O1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjMjMxNTBjJztcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICBpZiAodGhpcy5iZ0xvYWRlZCAmJiB0aGlzLmJnSW1nLm5hdHVyYWxXaWR0aCA+IDApIHtcbiAgICAgIGNvbnN0IGltZ0FzcGVjdCA9IHRoaXMuYmdJbWcubmF0dXJhbFdpZHRoIC8gdGhpcy5iZ0ltZy5uYXR1cmFsSGVpZ2h0O1xuICAgICAgY29uc3QgY2FudmFzQXNwZWN0ID0gdyAvIGg7XG4gICAgICBsZXQgZHcgPSB3O1xuICAgICAgbGV0IGRoID0gaDtcbiAgICAgIGxldCBkeCA9IDA7XG4gICAgICBsZXQgZHkgPSAwO1xuICAgICAgaWYgKGNhbnZhc0FzcGVjdCA+IGltZ0FzcGVjdCkge1xuICAgICAgICBkdyA9IHc7XG4gICAgICAgIGRoID0gdyAvIGltZ0FzcGVjdDtcbiAgICAgICAgZHkgPSAoaCAtIGRoKSAqIDAuNTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRoID0gaDtcbiAgICAgICAgZHcgPSBoICogaW1nQXNwZWN0O1xuICAgICAgICBkeCA9ICh3IC0gZHcpICogMC41O1xuICAgICAgfVxuICAgICAgY3R4LmRyYXdJbWFnZSh0aGlzLmJnSW1nLCBkeCwgZHksIGR3LCBkaCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHdhcm0gZmxpY2tlcmluZyBjYW5kbGVsaWdodCBnbG93IGZyb20gdG9wLWxlZnQgYW5kIGNlbnRlclxuICAgIGNvbnN0IGZsaWNrZXIgPSAwLjg4ICsgTWF0aC5zaW4odGhpcy50aW1lICogMy4xKSAqIDAuMDUgKyBNYXRoLnNpbih0aGlzLnRpbWUgKiA3LjMpICogMC4wMztcbiAgICBjb25zdCBnbG93ID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KFxuICAgICAgdyAqIDAuNSxcbiAgICAgIGggKiAwLjM1LFxuICAgICAgdyAqIDAuMDQsXG4gICAgICB3ICogMC41LFxuICAgICAgaCAqIDAuNDUsXG4gICAgICBNYXRoLm1heCh3LCBoKSAqIDAuNzJcbiAgICApO1xuICAgIGdsb3cuYWRkQ29sb3JTdG9wKDAsIGByZ2JhKDI1NSwgMjA2LCAxMjgsICR7MC4xMyAqIGZsaWNrZXJ9KWApO1xuICAgIGdsb3cuYWRkQ29sb3JTdG9wKDAuNTUsIGByZ2JhKDE4MCwgMTEwLCA0MiwgJHswLjA0ICogZmxpY2tlcn0pYCk7XG4gICAgZ2xvdy5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMTQsIDcsIDMsIDAuNTUpJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGdsb3c7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgLy8gRmxvYXRpbmcgY2FuZGxlbGl0IHBhcmNobWVudCBkdXN0IG1vdGVzXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMubW90ZXMpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC42NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLnRpbWUgKiAxLjggKyBtLnBoYXNlKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMobS54LCBtLnksIG0uciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGByZ2JhKDI1NSwgMjI0LCAxNjIsICR7bS5hbHBoYSAqIHB1bHNlfSlgO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG5cbiAgICAvLyBXYXggJiBnb2xkIHN0YW1wIGJ1cnN0c1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmJ1cnN0cykge1xuICAgICAgY29uc3QgdCA9IDEgLSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHAueCwgcC55LCBwLnIgKiB0LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZ2xvYmFsQWxwaGEgPSBNYXRoLm1heCgwLCB0KTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBwLmNvbG9yO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gICAgY3R4Lmdsb2JhbEFscGhhID0gMTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnJhZklkKSBjYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLnJhZklkKTtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9ICdwYXJjaG1lbnQnIHwgJ3F1aWxsJyB8ICdzZWFsX3N0YW1wJyB8ICdjaGltZV9nb29kJyB8ICdjaGltZV93YXJuJyB8ICdjbGljayc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZE1hbmFnZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxNdXRlZCA9IGZhbHNlKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4yOCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVkOiBpbml0aWFsTXV0ZWQsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2Nocm9uaWNsZXJzX2xlZGdlcl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdW5sb2NrQW5kU3RhcnQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vc2NyaXB0b3JpdW1fYmdtLm1wMycsXG4gICAgICAgIHBhcmNobWVudDogJ2Fzc2V0cy9hdWRpby9wYXJjaG1lbnQud2F2JyxcbiAgICAgICAgcXVpbGw6ICdhc3NldHMvYXVkaW8vcXVpbGwud2F2JyxcbiAgICAgICAgc2VhbF9zdGFtcDogJ2Fzc2V0cy9hdWRpby9zZWFsX3N0YW1wLndhdicsXG4gICAgICAgIGNoaW1lX2dvb2Q6ICdhc3NldHMvYXVkaW8vY2hpbWVfZ29vZC53YXYnLFxuICAgICAgICBjaGltZV93YXJuOiAnYXNzZXRzL2F1ZGlvL2NoaW1lX3dhcm4ud2F2JyxcbiAgICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vY2xpY2sud2F2J1xuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4yNiwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIHJhdGUgPSAxKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHsgcmF0ZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV4dCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBuZXh0O1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG06IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnNldE11dGVkKG0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ2FzZURhdGEgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBISVNUT1JJQ0FMX0NBU0VTOiBDYXNlRGF0YVtdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgcm9tYW46ICdDYXNlIEknLFxuICAgIHRpdGxlOiAnQmF0dGxlIG9mIEFzaGVuZm9yZCBCcmlkZ2UnLFxuICAgIHllYXI6IDEzNDIsXG4gICAgc3VidGl0bGU6ICdSb3lhbCBHbG9yeSB2cy4gVGhlIFJpdmVyIFRvbGxib29rJyxcbiAgICBicmllZmluZzpcbiAgICAgICdLaW5nIENvcnZ1cyBvZiBIaWdoY3Jvd24gd29uIGEgc2hhcnAgc2tpcm1pc2ggYXQgQXNoZW5mb3JkIEJyaWRnZS4gSGlzIGNvdXJ0IGNocm9uaWNsZXIgY2xhaW1zIGEgbWFzc2l2ZSBob3N0IG9mIDYwLDAwMCBjcm9zc2VkIHRoZSByaXZlclx1MjAxNGJ1dCBhIGxvY2FsIG1lcmNoYW50XHUyMDE5cyB0b2xsYm9vayB0ZWxscyBhIHZlcnkgZGlmZmVyZW50IHN0b3J5LiBVc2UgR3JhaW4tUmF0aW9uIE1hdGggdG8gY2hlY2sgd2hhdCB0aGUgc3VwcGx5IGNhcnRzIGNvdWxkIGFjdHVhbGx5IGZlZWQhJyxcbiAgICB0YXJnZXRRdWVzdGlvbjogJ0VzdGltYXRlIHRoZSByZWFsaXN0aWMgc2l6ZSBvZiBLaW5nIENvcnZ1c1x1MjAxOXMgYXJteSBhdCBBc2hlbmZvcmQgQnJpZGdlOicsXG4gICAgbWFwSW1hZ2U6ICdhc3NldHMvc3ByaXRlcy9tYXBfY2FzZV8xLnBuZycsXG4gICAgdW5sb2NrZWRUb29sczogWydyYXRpb25zJywgJ3ZlcmRpY3QnXSxcbiAgICBjb25jZXB0SWRzT25TdGFydDogWydwcmltYXJ5X3NvdXJjZXMnLCAnZ3JhaW5fcmF0aW9uX21hdGgnXSxcbiAgICBzb3VyY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWxkd2luJyxcbiAgICAgICAgYXV0aG9yOiAnTWFzdGVyIEFsZHdpbiBvZiBIaWdoY3Jvd24nLFxuICAgICAgICByb2xlOiAnUm95YWwgQ291cnQgQ2hyb25pY2xlcicsXG4gICAgICAgIG9yaWdpbjogJ1dyaXR0ZW4gMiB5ZWFycyBsYXRlciBmb3IgS2luZyBDb3J2dXMnLFxuICAgICAgICBwZXJzcGVjdGl2ZU5vdGU6ICdGdW5kZWQgYnkgdGhlIEtpbmcgKHBhdHJvbiBiaWFzIFx1MjAxNCBsaWtlbHkgdG8gZ2xvcmlmeSB0aGUgdmljdG9yeSkuJyxcbiAgICAgICAgZXhjZXJwdDpcbiAgICAgICAgICAnQXMgW1tjaHJvbmljbGVyfGNvdXJ0IGNocm9uaWNsZXJdXSB0byBvdXIgbm9ibGUgW1twYXRyb258cm95YWwgcGF0cm9uXV0sIEkgcmVjb3JkIHRoYXQgS2luZyBDb3J2dXMgbWFyY2hlZCBzaXh0eSB0aG91c2FuZCBnbGVhbWluZyBzb2xkaWVycyBhY3Jvc3MgQXNoZW5mb3JkIEJyaWRnZSBpbiBvbmUgZ2xvcmlvdXMgYWZ0ZXJub29uLiBCZWhpbmQgdGhlbSByb2xsZWQgZm9ydHkgc3R1cmR5IGNhcnRzIG9mIHRoZSBbW2JhZ2dhZ2VfdHJhaW58YmFnZ2FnZSB0cmFpbl1dLCBmZWVkaW5nIHRoZSBlbnRpcmUgaG9zdCBmb3IgZml2ZSBkYXlzIG9mIGJhdHRsZSEnLFxuICAgICAgICBjbGFpbXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2MxX2FsZHdpbl9hcm15JyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAnYWxkd2luJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDS2luZyBDb3J2dXMgbWFyY2hlZCA2MCwwMDAgc29sZGllcnMgYWNyb3NzIEFzaGVuZm9yZCBCcmlkZ2UuXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnQ2xhaW1lZCBBcm15IFNpemUnLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnNjAsMDAwIHNvbGRpZXJzJyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnZXhhZ2dlcmF0ZWQnLFxuICAgICAgICAgICAgaGludDogJ1Rlc3QgNjAsMDAwIHNvbGRpZXJzIGluIHRoZSBHcmFpbi1SYXRpb24gQ2FsY3VsYXRvciBhZ2FpbnN0IDQwLDAwMCBsYnMgb2YgZm9vZCEnLFxuICAgICAgICAgICAgZXhwbGFuYXRpb246ICc2MCwwMDAgc29sZGllcnMgb3ZlciA1IGRheXMgd291bGQgbmVlZCA2MDAsMDAwIGxicyBvZiBncmFpbiAoNjAwIGNhcnRzKVx1MjAxNGZpZnRlZW4gdGltZXMgbW9yZSBmb29kIHRoYW4gZXhpc3RlZCEnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2MxX2FsZHdpbl9jYXJ0cycsXG4gICAgICAgICAgICBzb3VyY2VJZDogJ2FsZHdpbicsXG4gICAgICAgICAgICBxdW90ZTogJ1x1MjAxQ0ZvcnR5IHN0dXJkeSBjYXJ0cyBvZiB0aGUgYmFnZ2FnZSB0cmFpbiBmZWQgdGhlIGhvc3QgZm9yIGZpdmUgZGF5cy5cdTIwMUQnLFxuICAgICAgICAgICAgbWV0cmljTGFiZWw6ICdTdXBwbHkgVHJhaW4nLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnNDAgY2FydHMgLyA1IGRheXMnLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdjcmVkaWJsZScsXG4gICAgICAgICAgICBoaW50OiAnQ2hlY2sgaWYgdGhlIGluZGVwZW5kZW50IE1lcmNoYW50IFRvbGxib29rIGFncmVlcyBvbiB0aGUgNDAgY2FydHMhJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnQm90aCB0aGUgY291cnQgY2hyb25pY2xlciBhbmQgdGhlIGluZGVwZW5kZW50IHJpdmVyIHRvbGxib29rIGFncmVlIG9uIDQwIGNhcnRzIGZvciBhIDUtZGF5IGNhbXBhaWduLidcbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndGFtc2luJyxcbiAgICAgICAgYXV0aG9yOiAnTWVyY2hhbnQgVGFtc2luXHUyMDE5cyBUb2xsYm9vaycsXG4gICAgICAgIHJvbGU6ICdSaXZlciBHdWlsZCBBY2NvdW50YW50JyxcbiAgICAgICAgb3JpZ2luOiAnUHJpbWFyeSBzb3VyY2UgbGVkZ2VyIHdyaXR0ZW4gb24gdGhlIGRheSBvZiBjcm9zc2luZycsXG4gICAgICAgIHBlcnNwZWN0aXZlTm90ZTogJ0JvcmluZyBkYWlseSBhY2NvdW50aW5nIHJlY29yZCBcdTIwMTQgbG93IGluY2VudGl2ZSB0byBleGFnZ2VyYXRlLicsXG4gICAgICAgIGV4Y2VycHQ6XG4gICAgICAgICAgJ0Zyb20gb3VyIFtbcHJpbWFyeV9zb3VyY2V8cHJpbWFyeSBzb3VyY2VdXSBbW3RvbGxib29rfGJyaWRnZSB0b2xsYm9va11dIG9uIHRoZSAxNHRoIGFuZCAxNXRoIG9mIE1heTogQ29sbGVjdGVkIHJpdmVyLWNyb3NzaW5nIHRvbGxzIGZvciAzLDgwMCBhcm1lZCBmb290bWVuIGFuZCA0MDAgcmlkaW5nIGhvcnNlcywgZm9sbG93ZWQgYnkgNDAgdHdvLXdoZWVsZWQgZ3JhaW4gY2FydHMgY2FycnlpbmcgNDAsMDAwIGxicyBvZiBmbG91ciBhbmQgb2F0cy4gTG9jYWwgdmlsbGFnZXJzIGFsc28gc3VwcGxpZWQgbW9kZXN0IFtbZm9yYWdlfGZvcmFnZV1dIGZyb20gcml2ZXIgbWVhZG93cy4nLFxuICAgICAgICBjbGFpbXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2MxX3RhbXNpbl9hcm15JyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAndGFtc2luJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDQ29sbGVjdGVkIHRvbGxzIGZvciAzLDgwMCBhcm1lZCBmb290bWVuIGFuZCA0MDAgaG9yc2VzLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ1RvbGxlZCBUcm9vcHMnLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnMyw4MDAgbWVuICsgNDAwIGhvcnNlcycsXG4gICAgICAgICAgICBjb3JyZWN0U2VhbDogJ2NyZWRpYmxlJyxcbiAgICAgICAgICAgIGhpbnQ6ICdQbHVnIDMsODAwIHNvbGRpZXJzIGZvciA1IGRheXMgaW50byB0aGUgR3JhaW4tUmF0aW9uIENhbGN1bGF0b3IgKGhvcnNlcyBncmF6ZWQgbWVhZG93IGZvcmFnZSkuJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnMyw4MDAgbWVuIFx1MDBENyAyIGxicyBcdTAwRDcgNSBkYXlzID0gMzgsMDAwIGxicyBvZiBncmFpblx1MjAxNG1hdGNoaW5nIHRoZSA0MCwwMDAgbGJzIG9uIHRoZSA0MCBjYXJ0cyBhbG1vc3QgdG8gdGhlIHNhY2shJ1xuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjMV90YW1zaW5fcnVtb3InLFxuICAgICAgICAgICAgc291cmNlSWQ6ICd0YW1zaW4nLFxuICAgICAgICAgICAgcXVvdGU6ICdcdTIwMUNBIHRhdmVybiB0cmF2ZWxlciBjbGFpbWVkIDEyLDAwMCBlbmVteSBob3JzZW1lbiB3YWl0ZWQgYmV5b25kIHRoZSBoaWxsLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ1VuY29uZmlybWVkIFJ1bW9yJyxcbiAgICAgICAgICAgIGNsYWltZWRWYWx1ZTogJzEyLDAwMCBlbmVteSBjYXZhbHJ5JyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnZGlzcHV0ZWQnLFxuICAgICAgICAgICAgaGludDogJ0RpZCBUYW1zaW4gY291bnQgdGhlc2UgZW5lbXkgaG9yc2VtZW4gaGVyc2VsZiwgb3IgaXMgaXQgc2Vjb25kaGFuZCBoZWFyc2F5PycsXG4gICAgICAgICAgICBleHBsYW5hdGlvbjogJ1NlY29uZGhhbmQgdGF2ZXJuIHJ1bW9ycyB3aXRob3V0IHRvbGwgY291bnRzIG9yIGZvcmFnZSBldmlkZW5jZSBjYW5ub3QgYmUgdmVyaWZpZWRcdTIwMTRtYXJrIGFzIERpc3B1dGVkLidcbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH1cbiAgICBdLFxuICAgIHJhdGlvbkNvbmZpZzoge1xuICAgICAgYXZhaWxhYmxlU3VwcGx5TGJzOiA0MDAwMCxcbiAgICAgIHN1cHBseVNvdXJjZURlc2M6ICc0MCB0d28td2hlZWxlZCBzdXBwbHkgY2FydHMgKDEsMDAwIGxicyBvZiBmbG91ci9ncmFpbiBlYWNoID0gNDAsMDAwIGxicyB0b3RhbCkuIEhvcnNlcyBncmF6ZWQgbG9jYWwgcml2ZXItbWVhZG93IGZvcmFnZS4nLFxuICAgICAgY2FtcGFpZ25EYXlzOiA1LFxuICAgICAgZGVmYXVsdEhvcnNlczogMCxcbiAgICAgIGxic1BlclNvbGRpZXJEYXk6IDIsXG4gICAgICBsYnNQZXJIb3JzZURheTogMjAsXG4gICAgICBwcmVzZXRzOiBbXG4gICAgICAgIHsgbGFiZWw6ICdUZXN0IEFsZHdpbiAoNjAsMDAwKScsIHNvbGRpZXJzOiA2MDAwMCwgaG9yc2VzOiAwLCBkYXlzOiA1LCBzdXBwbHlMYnM6IDQwMDAwLCBjYXJ0c05vdGU6ICdOZWVkcyA2MDAgY2FydHMhJyB9LFxuICAgICAgICB7IGxhYmVsOiAnVGVzdCBUYW1zaW4gKDMsODAwKScsIHNvbGRpZXJzOiAzODAwLCBob3JzZXM6IDAsIGRheXM6IDUsIHN1cHBseUxiczogNDAwMDAsIGNhcnRzTm90ZTogJ0ZpdHMgNDAgY2FydHMhJyB9XG4gICAgICBdXG4gICAgfSxcbiAgICB0ZXJyYWluQ29uZmlnOiB7XG4gICAgICBlbmFibGVkOiBmYWxzZSxcbiAgICAgIG1hcEltYWdlOiAnYXNzZXRzL3Nwcml0ZXMvbWFwX2Nhc2VfMS5wbmcnLFxuICAgICAgbWFwVGl0bGU6ICdBc2hlbmZvcmQgQnJpZGdlIENyb3NzaW5nJyxcbiAgICAgIHRlcnJhaW5UeXBlOiAnZ29yZ2UnLFxuICAgICAgdGVycmFpblN1bW1hcnk6ICdTaW5nbGUgc3RvbmUgYXJjaCBicmlkZ2Ugb3ZlciB0aGUgQXNoZW4gUml2ZXIuJ1xuICAgIH0sXG4gICAgY3Jvc3NSZWZSb3dzOiBbXSxcbiAgICB2ZXJkaWN0Q29uZmlnOiB7XG4gICAgICBtaW5Fc3RpbWF0ZTogMTAwMCxcbiAgICAgIG1heEVzdGltYXRlOiAyMDAwMCxcbiAgICAgIHN0ZXA6IDIwMCxcbiAgICAgIGRlZmF1bHRTbGlkZXI6IDEwMDAwLFxuICAgICAgdHJ1ZUVzdGltYXRlOiAzODAwLFxuICAgICAgY2xvc2VSYW5nZTogWzM0MDAsIDQ0MDBdLFxuICAgICAgYWNjZXB0YWJsZVJhbmdlOiBbMjgwMCwgNTIwMF0sXG4gICAgICB1bml0TGFiZWw6ICdzb2xkaWVycydcbiAgICB9LFxuICAgIGhpc3Rvcmlhbk5vdGVUaXRsZTogJ1JlYWwtV29ybGQgSGlzdG9yaWFuXHUyMDE5cyBOb3RlOiBGb2xsb3dpbmcgdGhlIEdyYWluJyxcbiAgICBoaXN0b3JpYW5Ob3RlQm9keTpcbiAgICAgICdSZWFsIG1lZGlldmFsIGhpc3RvcmlhbnMgcmFyZWx5IHRydXN0IGRyYW1hdGljIGJhdHRsZSBjaHJvbmljbGVzIGFsb25lLiBJbnN0ZWFkLCB0aGV5IGNoZWNrIG11bmRhbmUgZ292ZXJubWVudCByZWNvcmRzXHUyMDE0bGlrZSBFbmdsaXNoIEV4Y2hlcXVlciBwYXkgcm9sbHMsIGJyaWRnZSB0b2xscywgYW5kIGJha2VyeSBjb250cmFjdHMuIEJlY2F1c2UgZXZlcnkgc29sZGllciBuZWVkZWQgfjIgcG91bmRzIG9mIGdyYWluIGRhaWx5LCBzdXBwbHkgbWF0aCBpbW1lZGlhdGVseSBleHBvc2VzIGV4YWdnZXJhdGVkIFwiNjAsMDAwLW1hblwiIGNsYWltcyEnLFxuICAgIHJlYWxXb3JsZFNraWxsOiAnQWx3YXlzIGNvbXBhcmUgaGVhZGxpbmUgY2xhaW1zIGFnYWluc3QgcHJhY3RpY2FsIGxpbWl0cyBhbmQgb3JpZ2luYWwgcmVjZWlwdHMuJ1xuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgcm9tYW46ICdDYXNlIElJJyxcbiAgICB0aXRsZTogJ1RoZSBSZWQgR29yZ2UgQW1idXNoJyxcbiAgICB5ZWFyOiAxMzY4LFxuICAgIHN1YnRpdGxlOiAnQ2FuIDQ1LDAwMCBSYWlkZXJzIEZpdCBpbiBhIDEyLVlhcmQgQ2FueW9uPycsXG4gICAgYnJpZWZpbmc6XG4gICAgICAnSGlnaGxhbmQgY2xhbnMgYW1idXNoZWQgYSBsb3dsYW5kIHN1cHBseSBjb2x1bW4gaW5zaWRlIHRoZSBzdGVlcCByb2NreSB3YWxscyBvZiBSZWQgR29yZ2UuIEFuIGFiYmV5IGNocm9uaWNsZXIgY2xhaW1zIDQ1LDAwMCByYWlkZXJzIHBvdXJlZCB0aHJvdWdoIHRoZSBwYXNzIGluIGEgc2luZ2xlIGhvdXIuIFVubG9jayB0aGUgVGVycmFpbiBDYXJyeWluZyBDYXBhY2l0eSB0b29sIHRvIHRlc3Qgd2hldGhlciB0aGUgY2FueW9uIGNvdWxkIHBoeXNpY2FsbHkgaG9sZCB0aGVtIScsXG4gICAgdGFyZ2V0UXVlc3Rpb246ICdFc3RpbWF0ZSB0aGUgcmVhbGlzdGljIHNpemUgb2YgdGhlIGhpZ2hsYW5kIGFtYnVzaCBmb3JjZSBpbiBSZWQgR29yZ2U6JyxcbiAgICBtYXBJbWFnZTogJ2Fzc2V0cy9zcHJpdGVzL21hcF9jYXNlXzIucG5nJyxcbiAgICB1bmxvY2tlZFRvb2xzOiBbJ3JhdGlvbnMnLCAndGVycmFpbicsICd2ZXJkaWN0J10sXG4gICAgY29uY2VwdElkc09uU3RhcnQ6IFsndGVycmFpbl9jYXBhY2l0eSddLFxuICAgIHNvdXJjZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvc3dhbGQnLFxuICAgICAgICBhdXRob3I6ICdCcm90aGVyIE9zd2FsZCBvZiBHcmV5ZnJpYXInLFxuICAgICAgICByb2xlOiAnQWJiZXkgQ2hyb25pY2xlcicsXG4gICAgICAgIG9yaWdpbjogJ1dyaXR0ZW4gNDAgbWlsZXMgYXdheSBmcm9tIHN1cnZpdm9yIHRhbGVzJyxcbiAgICAgICAgcGVyc3BlY3RpdmVOb3RlOiAnTmV2ZXIgdmlzaXRlZCB0aGUgZ29yZ2U7IHdyb3RlIGEgZHJhbWF0aWMgbW9yYWwgd2FybmluZy4nLFxuICAgICAgICBleGNlcnB0OlxuICAgICAgICAgICdGcm9tIHRoZSByb2NreSBoZWlnaHRzIHBvdXJlZCBmb3J0eS1maXZlIHRob3VzYW5kIGZpZXJjZSBoaWdobGFuZCByYWlkZXJzISBJbiBhIHNpbmdsZSBkcmVhZGZ1bCBob3VyIHRoZXkgY2hhcmdlZCBzaG91bGRlci10by1zaG91bGRlciB0aHJvdWdoIHRoZSBuYXJyb3cgUmVkIEdvcmdlLCBkYXJrZW5pbmcgdGhlIHNreSBsaWtlIGxvY3VzdHMuIFRoZSBsb3dsYW5kIHNjb3V0cyBmbGVkIGJlZm9yZSB0aGlzIHVuc3RvcHBhYmxlIHRpZGUuJyxcbiAgICAgICAgY2xhaW1zOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjMl9vc3dhbGRfY2hhcmdlJyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAnb3N3YWxkJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDNDUsMDAwIHJhaWRlcnMgY2hhcmdlZCB0aHJvdWdoIHRoZSAxMi15YXJkIGdvcmdlIGluIG9uZSBob3VyLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ0NhbnlvbiBCb3R0bGVuZWNrIENsYWltJyxcbiAgICAgICAgICAgIGNsYWltZWRWYWx1ZTogJzQ1LDAwMCBpbiAxIGhvdXInLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdleGFnZ2VyYXRlZCcsXG4gICAgICAgICAgICBoaW50OiAnT3BlbiB0aGUgVGVycmFpbiAmIE1hcCB0YWIgdG8gY2FsY3VsYXRlIHRoZSBwaHlzaWNhbCBjYXJyeWluZyBjYXBhY2l0eSBvZiBhIDEyLXlhcmQtd2lkZSBnb3JnZSEnLFxuICAgICAgICAgICAgZXhwbGFuYXRpb246ICdBIDEyLXlhcmQgcm9ja3kgcGFzcyBsZXRzIGF0IG1vc3QgfjEwXHUyMDEzMTIgbWVuIGFicmVhc3RcdTIwMTRwaHlzaWNhbGx5IGltcG9zc2libGUgZm9yIDQ1LDAwMCB0cm9vcHMgdG8gY2hhcmdlIHRocm91Z2ggaW4gYW4gaG91ci4nXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2MyX29zd2FsZF9hbWJ1c2gnLFxuICAgICAgICAgICAgc291cmNlSWQ6ICdvc3dhbGQnLFxuICAgICAgICAgICAgcXVvdGU6ICdcdTIwMUNIaWdobGFuZCBmb3JjZXMgc3RydWNrIGZyb20gdGhlIHJvY2t5IHJpZGdlcyBhYm92ZSB0aGUgdHJhaWwuXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnQW1idXNoIFRhY3RpYycsXG4gICAgICAgICAgICBjbGFpbWVkVmFsdWU6ICdSaWRnZSBhbWJ1c2gnLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdjcmVkaWJsZScsXG4gICAgICAgICAgICBoaW50OiAnRG9lcyBDYXB0YWluIE1hcmVuXHUyMDE5cyBmcm9udGxpbmUgc2NvdXQgcmVwb3J0IGRlc2NyaWJlIHRoZSBzYW1lIHRhY3RpYz8nLFxuICAgICAgICAgICAgZXhwbGFuYXRpb246ICdCb3RoIHNvdXJjZXMgY29uZmlybSB0aGUgYW1idXNoIHVzZWQgdGhlIHN0ZWVwIGdvcmdlIHJpZGdlc1x1MjAxNGNocm9uaWNsZXJzIG9mdGVuIGdldCB0YWN0aWNzIHJpZ2h0IGV2ZW4gd2hlbiBudW1iZXJzIGFyZSBpbmZsYXRlZC4nXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21hcmVuJyxcbiAgICAgICAgYXV0aG9yOiAnQ2FwdGFpbiBNYXJlblx1MjAxOXMgU2NvdXQgUmVwb3J0JyxcbiAgICAgICAgcm9sZTogJ0Zyb250aWVyIEdhcnJpc29uIENvbW1hbmRlcicsXG4gICAgICAgIG9yaWdpbjogJ1ByaW1hcnkgc291cmNlIGRpc3BhdGNoIHdyaXR0ZW4gdGhlIG5leHQgbW9ybmluZycsXG4gICAgICAgIHBlcnNwZWN0aXZlTm90ZTogJ01pbGl0YXJ5IHJlcG9ydCBzZW50IHRvIHJlZ2lvbmFsIGNvbW1hbmRlcnMgbmVlZGluZyBhY2N1cmF0ZSBpbnRlbC4nLFxuICAgICAgICBleGNlcnB0OlxuICAgICAgICAgICdPdXIgW1twcmltYXJ5X3NvdXJjZXxzY291dHNdXSBtZWFzdXJlZCB0aGUgZ29yZ2UgZmxvb3IgYXQgYmFyZWx5IDEyIHlhcmRzIHdpZGUgYmV0d2VlbiBzaGVlciBib3VsZGVycywgc2V2ZXJlbHkgbGltaXRpbmcgW1tjYXJyeWluZ19jYXBhY2l0eXx0ZXJyYWluIGNhcnJ5aW5nIGNhcGFjaXR5XV0uIFdlIGNvdW50ZWQgcm91Z2hseSAyLDYwMCBoaWdobGFuZCBmb290bWVuIGFsb25nIHRoZSBsZWRnZXMsIHN1cHBsaWVkIGJ5IDE4IHBhY2sgbXVsZXMgY2FycnlpbmcgNSw0MDAgbGJzIG9mIGRyaWVkIG9hdGNha2VzIGZvciBhIDEtZGF5IHJhaWQuJyxcbiAgICAgICAgY2xhaW1zOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjMl9tYXJlbl9jb3VudCcsXG4gICAgICAgICAgICBzb3VyY2VJZDogJ21hcmVuJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDQ291bnRlZCByb3VnaGx5IDIsNjAwIGZvb3RtZW4gc3VwcGxpZWQgYnkgMTggcGFjayBtdWxlcyAoNSw0MDAgbGJzKS5cdTIwMUQnLFxuICAgICAgICAgICAgbWV0cmljTGFiZWw6ICdTY291dCBDb3VudCAmIFJhdGlvbnMnLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnMiw2MDAgbWVuIC8gNSw0MDAgbGJzJyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnY3JlZGlibGUnLFxuICAgICAgICAgICAgaGludDogJ0NoZWNrIGJvdGggR3JhaW4tUmF0aW9uIE1hdGggKDUsNDAwIGxicyBmb3IgMSBkYXkpIEFORCBUZXJyYWluIENhcGFjaXR5ICh+Miw1MDBcdTIwMTMzLDAwMCBjb21iYXQgZGVwbG95bWVudCkhJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnMiw2MDAgbWVuIFx1MDBENyAyIGxicyBcdTAwRDcgMSBkYXkgPSA1LDIwMCBsYnMgKG1hdGNoaW5nIHRoZSAxOCBtdWxlcykgYW5kIGZpdHMgY29tZm9ydGFibHkgaW5zaWRlIHRoZSByb2NreSBnb3JnZVx1MjAxOXMgMiw4MDAtbWFuIGNvbWJhdCBjYXBhY2l0eS4nXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2MyX21hcmVuX3JlaW5mb3JjZScsXG4gICAgICAgICAgICBzb3VyY2VJZDogJ21hcmVuJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDUHJpc29uZXJzIHdoaXNwZXJlZCBhbm90aGVyIDgsMDAwIGNsYW4gd2FycmlvcnMgd2FpdGVkIHRocmVlIHZhbGxleXMgbm9ydGguXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnUHJpc29uZXIgUnVtb3InLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnOCwwMDAgdW5zZWVuIHJlc2VydmVzJyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnZGlzcHV0ZWQnLFxuICAgICAgICAgICAgaGludDogJ0NhcHR1cmVkIHByaXNvbmVycyBvZnRlbiBibHVmZiBhYm91dCBleHRyYSByZWluZm9yY2VtZW50c1x1MjAxNHdhcyB0aGlzIGV2ZXIgb2JzZXJ2ZWQ/JyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnVW52ZXJpZmllZCBwcmlzb25lciBjbGFpbXMgd2l0aCBubyBzY291dCBzaWdodGluZyBvciBzdXBwbHkgdHJhaWwgc2hvdWxkIGJlIG1hcmtlZCBEaXNwdXRlZC4nXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9XG4gICAgXSxcbiAgICByYXRpb25Db25maWc6IHtcbiAgICAgIGF2YWlsYWJsZVN1cHBseUxiczogNTQwMCxcbiAgICAgIHN1cHBseVNvdXJjZURlc2M6ICcxOCBoaWdobGFuZCBwYWNrIG11bGVzIGNhcnJ5aW5nIDMwMCBsYnMgb2Ygb2F0Y2FrZXMgJiBkcmllZCBtZWF0IGVhY2ggKDUsNDAwIGxicyB0b3RhbCBmb3IgYSAxLWRheSBzdHJpa2UpLicsXG4gICAgICBjYW1wYWlnbkRheXM6IDEsXG4gICAgICBkZWZhdWx0SG9yc2VzOiAwLFxuICAgICAgbGJzUGVyU29sZGllckRheTogMixcbiAgICAgIGxic1BlckhvcnNlRGF5OiAyMCxcbiAgICAgIHByZXNldHM6IFtcbiAgICAgICAgeyBsYWJlbDogJ1Rlc3QgT3N3YWxkICg0NSwwMDApJywgc29sZGllcnM6IDQ1MDAwLCBob3JzZXM6IDAsIGRheXM6IDEsIHN1cHBseUxiczogNTQwMCwgY2FydHNOb3RlOiAnTmVlZHMgMzAwIG11bGVzIScgfSxcbiAgICAgICAgeyBsYWJlbDogJ1Rlc3QgTWFyZW4gKDIsNjAwKScsIHNvbGRpZXJzOiAyNjAwLCBob3JzZXM6IDAsIGRheXM6IDEsIHN1cHBseUxiczogNTQwMCwgY2FydHNOb3RlOiAnRml0cyAxOCBtdWxlcyEnIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHRlcnJhaW5Db25maWc6IHtcbiAgICAgIGVuYWJsZWQ6IHRydWUsXG4gICAgICBtYXBJbWFnZTogJ2Fzc2V0cy9zcHJpdGVzL21hcF9jYXNlXzIucG5nJyxcbiAgICAgIG1hcFRpdGxlOiAnUmVkIEdvcmdlIEJvdHRsZW5lY2sgU3VydmV5JyxcbiAgICAgIHRlcnJhaW5UeXBlOiAnZ29yZ2UnLFxuICAgICAgcGFzc1dpZHRoWWFyZHM6IDEyLFxuICAgICAgbWFyY2hIb3VyczogMSxcbiAgICAgIG1heERlcGxveW1lbnRFc3RpbWF0ZTogMjgwMCxcbiAgICAgIGFyY2hhZW9sb2d5RW5hYmxlZDogZmFsc2UsXG4gICAgICB0ZXJyYWluU3VtbWFyeTpcbiAgICAgICAgJ1N1cnZleW9ycyBtZWFzdXJlZCBSZWQgR29yZ2UgYXQgMTIgeWFyZHMgd2lkZSBiZXR3ZWVuIGphZ2dlZCBjbGlmZnMuIEV2ZW4gd2Fsa2luZyBzaW5nbGUtZmlsZSB3aXRob3V0IGZpZ2h0aW5nLCByb2NreSBmb290aW5nIGNhcHMgbW92ZW1lbnQgdG8gfjZcdTIwMTMxMCBhYnJlYXN0OyBjb21iYXQgYW1idXNoIGRlcGxveW1lbnQgYWxvbmcgdGhlIGxlZGdlcyBmaXRzIH4yLDUwMFx1MjAxMzIsODAwIHRyb29wcyBtYXguJ1xuICAgIH0sXG4gICAgY3Jvc3NSZWZSb3dzOiBbXSxcbiAgICB2ZXJkaWN0Q29uZmlnOiB7XG4gICAgICBtaW5Fc3RpbWF0ZTogNTAwLFxuICAgICAgbWF4RXN0aW1hdGU6IDE1MDAwLFxuICAgICAgc3RlcDogMjAwLFxuICAgICAgZGVmYXVsdFNsaWRlcjogNzUwMCxcbiAgICAgIHRydWVFc3RpbWF0ZTogMjYwMCxcbiAgICAgIGNsb3NlUmFuZ2U6IFsyMjAwLCAzMTAwXSxcbiAgICAgIGFjY2VwdGFibGVSYW5nZTogWzE4MDAsIDM4MDBdLFxuICAgICAgdW5pdExhYmVsOiAnc29sZGllcnMnXG4gICAgfSxcbiAgICBoaXN0b3JpYW5Ob3RlVGl0bGU6ICdSZWFsLVdvcmxkIEhpc3Rvcmlhblx1MjAxOXMgTm90ZTogV2Fsa2luZyB0aGUgQmF0dGxlZmllbGQnLFxuICAgIGhpc3Rvcmlhbk5vdGVCb2R5OlxuICAgICAgJ01pbGl0YXJ5IGhpc3RvcmlhbnMgcHJhY3RpY2UgXCJ0ZXJyYWluIGFuYWx5c2lzXCJcdTIwMTR2aXNpdGluZyByZWFsIHBhc3Nlcywgcml2ZXJzLCBhbmQgcm9hZHMgdG8gbWVhc3VyZSB3aWR0aCBhbmQgc2xvcGUuIEp1c3QgbGlrZSB0cmFmZmljIG9uIGEgdHdvLWxhbmUgaGlnaHdheSwgYSBuYXJyb3cgbWVkaWV2YWwgbW91bnRhaW4gcGFzcyBwaHlzaWNhbGx5IGNhcHMgaG93IG1hbnkgdHJvb3BzIGNhbiBtYXJjaCBvciBmaWdodCB0aGVyZSBhdCBvbmNlLicsXG4gICAgcmVhbFdvcmxkU2tpbGw6ICdUZXN0IGJpZyBjbGFpbXMgYWdhaW5zdCBwaHlzaWNhbCBzcGFjZSBhbmQgcmVhbC13b3JsZCBjb25zdHJhaW50cy4nXG4gIH0sXG4gIHtcbiAgICBpZDogMyxcbiAgICByb21hbjogJ0Nhc2UgSUlJJyxcbiAgICB0aXRsZTogJ1NpZWdlIG9mIFNhbHRtYXJzaCBLZWVwJyxcbiAgICB5ZWFyOiAxMzg0LFxuICAgIHN1YnRpdGxlOiAnVGhyZWUgQ29uZmxpY3RpbmcgQWNjb3VudHMgJiBFeGNhdmF0ZWQgRWFydGh3b3JrcycsXG4gICAgYnJpZWZpbmc6XG4gICAgICAnQSByb3lhbCBmbGVldCBiZXNpZWdlZCBjb2FzdGFsIFNhbHRtYXJzaCBLZWVwIGZvciAzMCBkYXlzLiBOb3cgeW91IG11c3QgY3Jvc3MtY2hlY2sgVEhSRUUgcHJpbWFyeSBzb3VyY2VzXHUyMDE0YSBib2FzdGluZyBoZXJhbGQsIGEgdG93biBoZWFsZXJcdTIwMTlzIHJvbGwsIGFuZCBhIGhhcmJvcm1hc3Rlclx1MjAxOXMgY2FyZ28gbWFuaWZlc3RcdTIwMTR1c2luZyB0aGUgbmV3IEFyY2hhZW9sb2dpY2FsIFN1cnZleSBhbmQgQ3Jvc3MtUmVmZXJlbmNlIE1hdHJpeCEnLFxuICAgIHRhcmdldFF1ZXN0aW9uOiAnRXN0aW1hdGUgdGhlIHJlYWxpc3RpYyBzaXplIG9mIHRoZSBiZXNpZWdpbmcgYXJteSBhcm91bmQgU2FsdG1hcnNoIEtlZXA6JyxcbiAgICBtYXBJbWFnZTogJ2Fzc2V0cy9zcHJpdGVzL21hcF9jYXNlXzMucG5nJyxcbiAgICB1bmxvY2tlZFRvb2xzOiBbJ3JhdGlvbnMnLCAndGVycmFpbicsICdtYXRyaXgnLCAndmVyZGljdCddLFxuICAgIGNvbmNlcHRJZHNPblN0YXJ0OiBbJ2FyY2hhZW9sb2dpY2FsX3N1cnZleSddLFxuICAgIHNvdXJjZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd2YW5lJyxcbiAgICAgICAgYXV0aG9yOiAnSGVyYWxkIFZhbmUgb2YgdGhlIFN1biBCYW5uZXInLFxuICAgICAgICByb2xlOiAnQmVzaWVnZXJcdTIwMTlzIENvdXJ0IEhlcmFsZCcsXG4gICAgICAgIG9yaWdpbjogJ1JveWFsIHByb2NsYW1hdGlvbiByZWFkIGluIGNhcGl0YWwgc3F1YXJlcycsXG4gICAgICAgIHBlcnNwZWN0aXZlTm90ZTogJ1Byb3BhZ2FuZGEgbWVhbnQgdG8gaW50aW1pZGF0ZSByaXZhbCBsb3Jkcy4nLFxuICAgICAgICBleGNlcnB0OlxuICAgICAgICAgICdIZWFyIHllISBPbmUgaHVuZHJlZCB0aG91c2FuZCB2YWxpYW50IGJlc2llZ2VycyBlbmNpcmNsZWQgU2FsdG1hcnNoIEtlZXAgZm9yIHRoaXJ0eSBkYXlzISBTbyBtaWdodHkgd2FzIG91ciBzdXBwbHkgZmxlZXQgdGhhdCBubyBtYW4gd2VudCBodW5ncnksIHRob3VnaCB0aGUgc3R1YmJvcm4gZm9ydHJlc3MgaGVsZCBvdXQgYmVoaW5kIGl0cyBzZWEgd2FsbHMuJyxcbiAgICAgICAgY2xhaW1zOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjM192YW5lX2FybXknLFxuICAgICAgICAgICAgc291cmNlSWQ6ICd2YW5lJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDMTAwLDAwMCBiZXNpZWdlcnMgZW5jaXJjbGVkIFNhbHRtYXJzaCBLZWVwIGZvciAzMCBkYXlzLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ1Byb2NsYWltZWQgQXJteScsXG4gICAgICAgICAgICBjbGFpbWVkVmFsdWU6ICcxMDAsMDAwIGJlc2llZ2VycycsXG4gICAgICAgICAgICBjb3JyZWN0U2VhbDogJ2V4YWdnZXJhdGVkJyxcbiAgICAgICAgICAgIGhpbnQ6ICdDaGVjayBCT1RIIHRoZSBjYXJnbyBzaGlwIGdyYWluIHN1cHBseSAoMTgwLDAwMCBsYnMvd2VlaykgQU5EIHRoZSAxOC1hY3JlIGNhbXAgYXJjaGFlb2xvZ3khJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnMTAwLDAwMCBtZW4gd291bGQgbmVlZCAxLDQwMCwwMDAgbGJzIG9mIGdyYWluIHBlciB3ZWVrIGFuZCBhIDIwMC1hY3JlIGNpdHlcdTIwMTRib3RoIHN1cHBseSBzaGlwcyBhbmQgYXJjaGFlb2xvZ3kgcHJvdmUgdGhpcyBmYWxzZS4nXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2JlYXRyaWNlJyxcbiAgICAgICAgYXV0aG9yOiAnU2lzdGVyIEJlYXRyaWNlXHUyMDE5cyBJbmZpcm1hcnkgUm9sbCcsXG4gICAgICAgIHJvbGU6ICdUb3duIENsb2lzdGVyIEhlYWxlcicsXG4gICAgICAgIG9yaWdpbjogJ1ByaW1hcnkgc291cmNlIGpvdXJuYWwga2VwdCBpbnNpZGUgU2FsdG1hcnNoIHRvd24nLFxuICAgICAgICBwZXJzcGVjdGl2ZU5vdGU6ICdFeWV3aXRuZXNzIG9ic2VydmVyIGNvdW50aW5nIGRlZmVuZGVycyBhbmQgd2F0Y2hpbmcgZW5lbXkgdGVudHMgZnJvbSB0aGUgYmVsbHRvd2VyLicsXG4gICAgICAgIGV4Y2VycHQ6XG4gICAgICAgICAgJ0Zyb20gb3VyIFtbaW5maXJtYXJ5X3JvbGx8aW5maXJtYXJ5IHJvbGxdXTogT3VyIHRvd24gZ2Fycmlzb24gaG9sZHMgNjAwIGFibGUgZGVmZW5kZXJzLiBGcm9tIHRoZSBiZWxsdG93ZXIgd2Ugc2VlIHRoZSBlbmVteVx1MjAxOXMgdGVudCByb3dzIGFuZCBkZWZlbnNpdmUgW1tlYXJ0aHdvcmtzfGVhcnRod29ya3NdXSBjb3ZlcmluZyB0aGUgMTggYWNyZXMgb2YgZHJ5IGhlYXRoIGJlaGluZCB0aGUgZHVuZXNcdTIwMTRiZXlvbmQgdGhhdCBsaWVzIGltcGFzc2FibGUgc2FsdCBib2cuJyxcbiAgICAgICAgY2xhaW1zOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjM19iZWF0cmljZV9jYW1wJyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAnYmVhdHJpY2UnLFxuICAgICAgICAgICAgcXVvdGU6ICdcdTIwMUNFbmVteSB0ZW50IHJvd3MgYW5kIGVhcnRod29ya3MgY292ZXJlZCAxOCBhY3JlcyBvZiBkcnkgaGVhdGguXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnQ2FtcCBGb290cHJpbnQnLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnMTggYWNyZXMnLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdjcmVkaWJsZScsXG4gICAgICAgICAgICBoaW50OiAnQ2hlY2sgdGhlIEFyY2hhZW9sb2dpY2FsIFN1cnZleSBpbiB0aGUgVGVycmFpbiAmIEFyY2hhZW9sb2d5IHRhYiEnLFxuICAgICAgICAgICAgZXhwbGFuYXRpb246ICdNb2Rlcm4gYXJjaGFlb2xvZ2ljYWwgc3VydmV5IGNvbmZpcm1lZCB0aGUgZXhhY3QgMTgtYWNyZSBvdXRsaW5lIG9mIHRlbnQgZGl0Y2hlcyBhbmQgZmlyZSBwaXRzIG9uIHRoZSBkcnkgaGVhdGguJ1xuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjM19iZWF0cmljZV9nYXJyaXNvbicsXG4gICAgICAgICAgICBzb3VyY2VJZDogJ2JlYXRyaWNlJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDT3VyIHRvd24gZ2Fycmlzb24gaG9sZHMgNjAwIGFibGUgZGVmZW5kZXJzLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ0RlZmVuZGVyIENvdW50JyxcbiAgICAgICAgICAgIGNsYWltZWRWYWx1ZTogJzYwMCBkZWZlbmRlcnMnLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdjcmVkaWJsZScsXG4gICAgICAgICAgICBoaW50OiAnU2lzdGVyIEJlYXRyaWNlIHRyZWF0ZWQgYW5kIGZlZCB0aGUgZ2Fycmlzb24gZGlyZWN0bHkgaW5zaWRlIHRoZSB3YWxscy4nLFxuICAgICAgICAgICAgZXhwbGFuYXRpb246ICdBIDYwMC1tYW4gZ2Fycmlzb24gbWF0Y2hlcyB0aGUgc2l6ZSBvZiBhIG1lZGl1bSBjb2FzdGFsIGtlZXAgYW5kIGNvbWVzIGZyb20gYW4gZXlld2l0bmVzcyBsZWRnZXIuJ1xuICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrYWVsJyxcbiAgICAgICAgYXV0aG9yOiAnSGFyYm9ybWFzdGVyIEthZWxcdTIwMTlzIENhcmdvIE1hbmlmZXN0JyxcbiAgICAgICAgcm9sZTogJ1BvcnQgU3VwcGx5IENsZXJrJyxcbiAgICAgICAgb3JpZ2luOiAnT2ZmaWNpYWwgZG9ja3lhcmQgc2hpcHBpbmcgdGFsbHknLFxuICAgICAgICBwZXJzcGVjdGl2ZU5vdGU6ICdUYXhlZCBjYXJnbyB3ZWlnaHRzIFx1MjAxNCBoaWdobHkgcmVsaWFibGUgbG9naXN0aWNhbCBldmlkZW5jZS4nLFxuICAgICAgICBleGNlcnB0OlxuICAgICAgICAgICdMb2dnZWQgdHdlbHZlIFtbY29nX3NoaXB8Y29hc3RhbCBjb2dzXV0gdW5sb2FkaW5nIDE4MCwwMDAgbGJzIG9mIHNhbHRlZCBiaXNjdWl0LCBncmFpbiwgYW5kIGRyaWVkIHBlYXMgZXZlcnkgc2V2ZW4gZGF5cyBmb3IgdGhlIHNpZWdlIGNhbXAsIHBsdXMgZm9kZGVyIGZvciA0MDAgZHJhZnQgaG9yc2VzIGhhdWxpbmcgY2Fubm9uIHRpbWJlci4gQSBzYWlsb3Igc3dvcmUgdGhlIHNpZWdlIHdvdWxkIGxhc3QgYWxsIHdpbnRlci4nLFxuICAgICAgICBjbGFpbXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2MzX2thZWxfc3VwcGx5JyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAna2FlbCcsXG4gICAgICAgICAgICBxdW90ZTogJ1x1MjAxQzEyIGNvYXN0YWwgY29ncyB1bmxvYWRlZCAxODAsMDAwIGxicyBvZiBncmFpbiBldmVyeSA3IGRheXMgKCsgNDAwIGhvcnNlcykuXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnV2Vla2x5IFNlYSBTdXBwbHknLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnMTgwLDAwMCBsYnMgLyA3IGRheXMnLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdjcmVkaWJsZScsXG4gICAgICAgICAgICBoaW50OiAnRW50ZXIgMTgwLDAwMCBsYnMgZm9yIDcgZGF5cyB3aXRoIDQwMCBob3JzZXMgaW4gdGhlIEdyYWluLVJhdGlvbiBDYWxjdWxhdG9yIScsXG4gICAgICAgICAgICBleHBsYW5hdGlvbjogJzQwMCBob3JzZXMgZWF0IDU2LDAwMCBsYnMvd2VlaywgbGVhdmluZyAxMjQsMDAwIGxicy93ZWVrIGZvciBzb2xkaWVycyAofjgsODUwIHNvbGRpZXJzIGF0IDE0IGxicy93ZWVrKVx1MjAxNG1hdGNoaW5nIHRoZSAxOC1hY3JlIGNhbXAhJ1xuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdjM19rYWVsX3dpbnRlcicsXG4gICAgICAgICAgICBzb3VyY2VJZDogJ2thZWwnLFxuICAgICAgICAgICAgcXVvdGU6ICdcdTIwMUNBIHNhaWxvciBzd29yZSB0aGUgc2llZ2Ugd291bGQgbGFzdCBhbGwgd2ludGVyLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ1NhaWxvciBQcmVkaWN0aW9uJyxcbiAgICAgICAgICAgIGNsYWltZWRWYWx1ZTogJ0FsbC13aW50ZXIgc2llZ2UnLFxuICAgICAgICAgICAgY29ycmVjdFNlYWw6ICdkaXNwdXRlZCcsXG4gICAgICAgICAgICBoaW50OiAnSXMgYSBkb2Nrc2lkZSBzYWlsb3JcdTIwMTlzIGd1ZXNzIGFib3V0IHRoZSBmdXR1cmUgdmVyaWZpZWQgZXZpZGVuY2U/JyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnU3BlY3VsYXRpb24gYnkgYSBieXN0YW5kZXIgaXNuXHUyMDE5dCB2ZXJpZmllZCBmYWN0XHUyMDE0YW5kIHRoZSBzaWVnZSBhY3R1YWxseSBlbmRlZCBhZnRlciAzMCBkYXlzLidcbiAgICAgICAgICB9XG4gICAgICAgIF1cbiAgICAgIH1cbiAgICBdLFxuICAgIHJhdGlvbkNvbmZpZzoge1xuICAgICAgYXZhaWxhYmxlU3VwcGx5TGJzOiAxODAwMDAsXG4gICAgICBzdXBwbHlTb3VyY2VEZXNjOiAnMTIgY29hc3RhbCBjYXJnbyBjb2dzIGRlbGl2ZXJpbmcgMTgwLDAwMCBsYnMgb2YgZ3JhaW4sIGJpc2N1aXQgJiBob3JzZSBvYXRzIHBlciA3LWRheSB3ZWVrICg0MDAgZHJhZnQgaG9yc2VzIGluIGNhbXApLicsXG4gICAgICBjYW1wYWlnbkRheXM6IDcsXG4gICAgICBkZWZhdWx0SG9yc2VzOiA0MDAsXG4gICAgICBsYnNQZXJTb2xkaWVyRGF5OiAyLFxuICAgICAgbGJzUGVySG9yc2VEYXk6IDIwLFxuICAgICAgcHJlc2V0czogW1xuICAgICAgICB7IGxhYmVsOiAnVGVzdCBWYW5lICgxMDAsMDAwKScsIHNvbGRpZXJzOiAxMDAwMDAsIGhvcnNlczogNDAwLCBkYXlzOiA3LCBzdXBwbHlMYnM6IDE4MDAwMCwgY2FydHNOb3RlOiAnTmVlZHMgOTUrIGNvZ3Mvd2VlayEnIH0sXG4gICAgICAgIHsgbGFiZWw6ICdUZXN0IExvZ2lzdGljcyAoOCw4MDApJywgc29sZGllcnM6IDg4MDAsIGhvcnNlczogNDAwLCBkYXlzOiA3LCBzdXBwbHlMYnM6IDE4MDAwMCwgY2FydHNOb3RlOiAnTWF0Y2hlcyAxMiBjb2dzIScgfVxuICAgICAgXVxuICAgIH0sXG4gICAgdGVycmFpbkNvbmZpZzoge1xuICAgICAgZW5hYmxlZDogdHJ1ZSxcbiAgICAgIG1hcEltYWdlOiAnYXNzZXRzL3Nwcml0ZXMvbWFwX2Nhc2VfMy5wbmcnLFxuICAgICAgbWFwVGl0bGU6ICdTYWx0bWFyc2ggU2llZ2UgQ2FtcCBFeGNhdmF0aW9uJyxcbiAgICAgIHRlcnJhaW5UeXBlOiAnc2llZ2VfY2FtcCcsXG4gICAgICBhcmNoYWVvbG9neUVuYWJsZWQ6IHRydWUsXG4gICAgICBjYW1wQWNyZXM6IDE4LFxuICAgICAgc29sZGllcnNQZXJBY3JlTWluOiA0NTAsXG4gICAgICBzb2xkaWVyc1BlckFjcmVNYXg6IDUyMCxcbiAgICAgIGFyY2hhZW9sb2d5RmluZGluZ3M6IFtcbiAgICAgICAgJ0FlcmlhbCBlYXJ0aHdvcmsgc3VydmV5IG91dGxpbmVzIGEgZm9ydGlmaWVkIGNhbXAgb2YgZXhhY3RseSAxOC4wIGFjcmVzIG9uIGRyeSBoZWF0aC4nLFxuICAgICAgICAnRXhjYXZhdGlvbiB1bmNvdmVyZWQgfjg1MCBoZWFydGggZmlyZS1waXRzIChhYm91dCAxMCBzb2xkaWVycyBzaGFyZWQgZWFjaCBjb29raW5nIGZpcmUpLicsXG4gICAgICAgICdTdXJyb3VuZGluZyBzYWx0IG1hcnNoIHByZXZlbnRlZCB0ZW50cyBmcm9tIGV4cGFuZGluZyBiZXlvbmQgdGhlIDE4LWFjcmUgcmlkZ2UuJ1xuICAgICAgXSxcbiAgICAgIHRlcnJhaW5TdW1tYXJ5OlxuICAgICAgICAnQXJjaGFlb2xvZ2ljYWwgZXhjYXZhdGlvbnMgY29uZmlybSBhbiAxOC1hY3JlIGZvcnRpZmllZCBzaWVnZSBjYW1wIGJvdW5kZWQgYnkgc2FsdCBib2cuIEF0IDQ1MFx1MjAxMzUyMCB0cm9vcHMgcGVyIGFjcmUgKGFuZCB+ODUwIGNvb2tpbmcgaGVhcnRocyBcdTAwRDcgMTAgbWVuKSwgdGhlIGNhbXAgaGVsZCB+OCwxMDBcdTIwMTM5LDMwMCBzb2xkaWVycy4nXG4gICAgfSxcbiAgICBjcm9zc1JlZlJvd3M6IFtcbiAgICAgIHtcbiAgICAgICAgdG9waWM6ICdCZXNpZWdlciBBcm15IFNpemUnLFxuICAgICAgICBzb3VyY2VWYWx1ZXM6IHtcbiAgICAgICAgICB2YW5lOiAnMTAwLDAwMCcsXG4gICAgICAgICAgYmVhdHJpY2U6ICcxOC1hY3JlIGNhbXAnLFxuICAgICAgICAgIGthZWw6ICcxODBrIGxicy93aydcbiAgICAgICAgfSxcbiAgICAgICAgcGh5c2ljYWxFdmlkZW5jZTogJzE4IGFjcmVzICh+OC41aykgJiAxMiBjb2dzICh+OC44ayknLFxuICAgICAgICBzdGF0dXM6ICdjb25mbGljdCdcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRvcGljOiAnQ2FtcCBMb2NhdGlvbiAmIFNpemUnLFxuICAgICAgICBzb3VyY2VWYWx1ZXM6IHtcbiAgICAgICAgICB2YW5lOiAnRW5jaXJjbGVkIGtlZXAnLFxuICAgICAgICAgIGJlYXRyaWNlOiAnMTggYWNyZXMgZHJ5IGhlYXRoJyxcbiAgICAgICAgICBrYWVsOiAnQ29hc3RhbCBzdXBwbHknXG4gICAgICAgIH0sXG4gICAgICAgIHBoeXNpY2FsRXZpZGVuY2U6ICdFeGNhdmF0ZWQgMTgtYWNyZSBlYXJ0aHdvcmtzJyxcbiAgICAgICAgc3RhdHVzOiAnY29ycm9ib3JhdGVkJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9waWM6ICdTaWVnZSBEdXJhdGlvbicsXG4gICAgICAgIHNvdXJjZVZhbHVlczoge1xuICAgICAgICAgIHZhbmU6ICczMCBkYXlzJyxcbiAgICAgICAgICBiZWF0cmljZTogJzEgbW9udGgnLFxuICAgICAgICAgIGthZWw6ICdTYWlsb3I6IGFsbCB3aW50ZXInXG4gICAgICAgIH0sXG4gICAgICAgIHBoeXNpY2FsRXZpZGVuY2U6ICdTaW5nbGUtc2Vhc29uIGhlYXJ0aCBsYXllcnMnLFxuICAgICAgICBzdGF0dXM6ICdjYXV0aW9uJ1xuICAgICAgfVxuICAgIF0sXG4gICAgdmVyZGljdENvbmZpZzoge1xuICAgICAgbWluRXN0aW1hdGU6IDIwMDAsXG4gICAgICBtYXhFc3RpbWF0ZTogMzAwMDAsXG4gICAgICBzdGVwOiAyMDAsXG4gICAgICBkZWZhdWx0U2xpZGVyOiAxNTAwMCxcbiAgICAgIHRydWVFc3RpbWF0ZTogODgwMCxcbiAgICAgIGNsb3NlUmFuZ2U6IFs3ODAwLCA5NjAwXSxcbiAgICAgIGFjY2VwdGFibGVSYW5nZTogWzY4MDAsIDEwODAwXSxcbiAgICAgIHVuaXRMYWJlbDogJ2Jlc2llZ2VycydcbiAgICB9LFxuICAgIGhpc3Rvcmlhbk5vdGVUaXRsZTogJ1JlYWwtV29ybGQgSGlzdG9yaWFuXHUyMDE5cyBOb3RlOiBEaXJ0IERvZXNuXHUyMDE5dCBFeGFnZ2VyYXRlJyxcbiAgICBoaXN0b3JpYW5Ob3RlQm9keTpcbiAgICAgICdXaGVuIGNocm9uaWNsZXJzIGRpc2FncmVlLCBhcmNoYWVvbG9naXN0cyBwcm92aWRlIGFuIGluZGVwZW5kZW50IHdpdG5lc3MuIEJ5IG1lYXN1cmluZyBwcmVzZXJ2ZWQgZGl0Y2ggZWFydGh3b3JrcywgY291bnRpbmcgY29va2luZyBoZWFydGhzLCBhbmQgY3Jvc3MtcmVmZXJlbmNpbmcgcG9ydCBjYXJnbyBtYW5pZmVzdHMsIGhpc3RvcmlhbnMgY2FuIHRyaWFuZ3VsYXRlIHJlYWxpc3RpYyBhcm15IHNpemVzIHdpdGhpbiB+MTAlIScsXG4gICAgcmVhbFdvcmxkU2tpbGw6ICdUcmlhbmd1bGF0ZSBtdWx0aXBsZSBpbmRlcGVuZGVudCBzb3VyY2VzXHUyMDE0ZXNwZWNpYWxseSBwaHlzaWNhbCBvciBudW1lcmljYWwgZXZpZGVuY2UuJ1xuICB9LFxuICB7XG4gICAgaWQ6IDQsXG4gICAgcm9tYW46ICdDYXNlIElWJyxcbiAgICB0aXRsZTogJ0JhdHRsZSBvZiBCcmlhcmZpZWxkIFBsYWluJyxcbiAgICB5ZWFyOiAxMzk5LFxuICAgIHN1YnRpdGxlOiAnTWFzdGVyIEF1ZGl0OiBTeW1ib2xpYyBOdW1iZXJzIHZzLiBUaGUgUm95YWwgUGF5cm9sbCcsXG4gICAgYnJpZWZpbmc6XG4gICAgICAnVGhlIGRlY2lzaXZlIGNsYXNoIG9mIDEzOTkhIFRoZSB3aW5uaW5nIGNoYW5jZWxsb3JcdTIwMTlzIHZpY3Rvcnkgb2RlIGJvYXN0cyBcInRlbiB0aW1lcyB0ZW4gdGhvdXNhbmQsXCIgd2hpbGUgdGhlIGRlZmVhdGVkIHNjcmliZSBibGFtZXMgXCI0MCwwMDAgZW5lbXkga25pZ2h0cy5cIiBVc2UgRVZFUlkgdG9vbFx1MjAxNE11c3RlciBSb2xsLCBHcmFpbi1SYXRpb24gTWF0aCwgQ2FtcCBBcmNoYWVvbG9neSwgYW5kIHRoZSBDcm9zcy1SZWZlcmVuY2UgTWF0cml4XHUyMDE0dG8gZGV0ZXJtaW5lIHRoZSB0cnVlIHNpemUgb2YgdGhlIHdpbm5pbmcgQ3Jvd24gYXJteSEnLFxuICAgIHRhcmdldFF1ZXN0aW9uOiAnRXN0aW1hdGUgdGhlIHJlYWxpc3RpYyBzaXplIG9mIHRoZSB3aW5uaW5nIENyb3duIGFybXkgYXQgQnJpYXJmaWVsZCBQbGFpbjonLFxuICAgIG1hcEltYWdlOiAnYXNzZXRzL3Nwcml0ZXMvbWFwX2Nhc2VfNC5wbmcnLFxuICAgIHVubG9ja2VkVG9vbHM6IFsncmF0aW9ucycsICd0ZXJyYWluJywgJ21hdHJpeCcsICd2ZXJkaWN0J10sXG4gICAgY29uY2VwdElkc09uU3RhcnQ6IFsnc3ltYm9saWNfbnVtYmVycyddLFxuICAgIHNvdXJjZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvcmluJyxcbiAgICAgICAgYXV0aG9yOiAnQ2hhbmNlbGxvciBPcmluXHUyMDE5cyBWaWN0b3J5IE9kZScsXG4gICAgICAgIHJvbGU6ICdXaW5uaW5nIFJveWFsIFBvZXQnLFxuICAgICAgICBvcmlnaW46ICdQZXJmb3JtZWQgYXQgdGhlIHZpY3RvcnkgZmVhc3QnLFxuICAgICAgICBwZXJzcGVjdGl2ZU5vdGU6ICdVc2VzIHBvZXRpYyByaGV0b3JpY2FsIGV4YWdnZXJhdGlvbiAoXCJ0ZW4gdGltZXMgdGVuIHRob3VzYW5kXCIpLicsXG4gICAgICAgIGV4Y2VycHQ6XG4gICAgICAgICAgJ1Npbmcgb2YgQnJpYXJmaWVsZCEgVGVuIHRpbWVzIHRlbiB0aG91c2FuZCB3YXJyaW9ycyBjbGFzaGVkIHVwb24gdGhlIHBsYWluXHUyMDE0YSBbW3JoZXRvcmljYWxfZXhhZ2dlcmF0aW9ufHJoZXRvcmljYWwgbXVsdGl0dWRlXV0gb2YgMTAwLDAwMCBzb3VscyEgQnkgZHVzaywgZmlmdHkgdGhvdXNhbmQgZm9lcyBsYXkgZmFsbGVuIGluIHRoZSByZWVkcywgcHJvdmluZyBIZWF2ZW5cdTIwMTlzIGZhdm9yIHVwb24gb3VyIENyb3duLicsXG4gICAgICAgIGNsYWltczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnYzRfb3Jpbl9tdWx0aXR1ZGUnLFxuICAgICAgICAgICAgc291cmNlSWQ6ICdvcmluJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDMTAwLDAwMCB3YXJyaW9ycyBjbGFzaGVkLCBsZWF2aW5nIDUwLDAwMCBmYWxsZW4gaW4gdGhlIHJlZWRzLlx1MjAxRCcsXG4gICAgICAgICAgICBtZXRyaWNMYWJlbDogJ1BvZXRpYyBBcm15ICYgTG9zc2VzJyxcbiAgICAgICAgICAgIGNsYWltZWRWYWx1ZTogJzEwMCwwMDAgLyA1MCwwMDAgZmFsbGVuJyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnZXhhZ2dlcmF0ZWQnLFxuICAgICAgICAgICAgaGludDogJ0NvbXBhcmUgYWdhaW5zdCB0aGUgUm95YWwgUGF5bWFzdGVyXHUyMDE5cyBNdXN0ZXIgUm9sbCBhbmQgYXJjaGFlb2xvZ2ljYWwgY2FzdWFsdHkgc3VydmV5IScsXG4gICAgICAgICAgICBleHBsYW5hdGlvbjogJ1wiVGVuIHRpbWVzIHRlbiB0aG91c2FuZFwiIGlzIGNsYXNzaWMgbWVkaWV2YWwgcmhldG9yaWNhbCBleGFnZ2VyYXRpb25cdTIwMTRub3QgYSBsaXRlcmFsIGhlYWRjb3VudC4nXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2pvcmlrJyxcbiAgICAgICAgYXV0aG9yOiAnU2NyaWJlIEpvcmlrIG9mIFdlc3R2YWxlJyxcbiAgICAgICAgcm9sZTogJ0RlZmVhdGVkIER1Y2h5IFNjcmliZScsXG4gICAgICAgIG9yaWdpbjogJ0xldHRlciBleGN1c2luZyBXZXN0dmFsZVx1MjAxOXMgZGVmZWF0JyxcbiAgICAgICAgcGVyc3BlY3RpdmVOb3RlOiAnRGVmZWF0ZWQgc2lkZSBcdTIwMTQgc3Ryb25nIGluY2VudGl2ZSB0byBpbmZsYXRlIGVuZW15IGtuaWdodHMgdG8gZXhjdXNlIGxvc2luZy4nLFxuICAgICAgICBleGNlcnB0OlxuICAgICAgICAgICdObyBzaGFtZSBmYWxscyBvbiBXZXN0dmFsZSEgVGhlIENyb3duIGZpZWxkZWQgNDAsMDAwIGFybW9yZWQgW1ttZW5fYXRfYXJtc3xtZW4tYXQtYXJtc11dIG9uIG1pZ2h0eSB3YXJob3JzZXMsIHdoaWxlIG91ciBodW1ibGUgZHVjaHkgbXVzdGVyZWQgYmFyZWx5IDUsMDAwIGJyYXZlIHNvdWxzIHRvIGhvbGQgdGhlIG1hcnNoIGNyb3NzaW5nLicsXG4gICAgICAgIGNsYWltczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnYzRfam9yaWtfa25pZ2h0cycsXG4gICAgICAgICAgICBzb3VyY2VJZDogJ2pvcmlrJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDVGhlIENyb3duIGZpZWxkZWQgNDAsMDAwIG1vdW50ZWQgbWVuLWF0LWFybXMuXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnRW5lbXkgQ2F2YWxyeSBDbGFpbScsXG4gICAgICAgICAgICBjbGFpbWVkVmFsdWU6ICc0MCwwMDAgY2F2YWxyeScsXG4gICAgICAgICAgICBjb3JyZWN0U2VhbDogJ2V4YWdnZXJhdGVkJyxcbiAgICAgICAgICAgIGhpbnQ6ICdUZXN0IDQwLDAwMCBob3JzZXMgaW4gdGhlIEdyYWluLVJhdGlvbiBDYWxjdWxhdG9yISAoNDAsMDAwIGhvcnNlcyBlYXQgODAwLDAwMCBsYnMgcGVyIERBWSEpJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnNDAsMDAwIHdhcmhvcnNlcyB3b3VsZCBlYXQgOCwwMDAsMDAwIGxicyBvZiBvYXRzIGluIDEwIGRheXNcdTIwMTRvdmVyIDMwXHUwMEQ3IHRoZSBlbnRpcmUgYXJteVx1MjAxOXMgZ3JhaW4gcmVzZXJ2ZSEnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2M0X2pvcmlrX3dlc3R2YWxlJyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAnam9yaWsnLFxuICAgICAgICAgICAgcXVvdGU6ICdcdTIwMUNXZXN0dmFsZSBtdXN0ZXJlZCBiYXJlbHkgNSwwMDAgc291bHMgdG8gaG9sZCB0aGUgbWFyc2guXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnRGVmZWF0ZWQgQXJteSBDbGFpbScsXG4gICAgICAgICAgICBjbGFpbWVkVmFsdWU6ICc1LDAwMCBzb2xkaWVycycsXG4gICAgICAgICAgICBjb3JyZWN0U2VhbDogJ2Rpc3B1dGVkJyxcbiAgICAgICAgICAgIGhpbnQ6ICdQbGF1c2libGUgc2l6ZSwgYnV0IEpvcmlrIGhhcyBubyBwYXlyb2xsIGF0dGFjaGVkIGFuZCBtYXkgYmUgZG93bnBsYXlpbmcgaGlzIG93biBzaWRlXHUyMDE5cyBudW1iZXJzIHNsaWdodGx5LicsXG4gICAgICAgICAgICBleHBsYW5hdGlvbjogJ1doaWxlIDUsMDAwIGlzIHdpdGhpbiBtZWRpZXZhbCBub3Jtcywgd2l0aG91dCBXZXN0dmFsZVx1MjAxOXMgb3duIG11c3RlciByb2xsIG9yIGNhbXAgc3VydmV5IGl0IHJlbWFpbnMgdW52ZXJpZmllZC9EaXNwdXRlZC4nXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3BheW1hc3RlcicsXG4gICAgICAgIGF1dGhvcjogJ1JveWFsIFBheW1hc3Rlclx1MjAxOXMgTXVzdGVyIFJvbGwnLFxuICAgICAgICByb2xlOiAnQ3Jvd24gVHJlYXN1cnkgTGVkZ2VyJyxcbiAgICAgICAgb3JpZ2luOiAnU2lnbmVkIHBheXJvbGwgcGFyY2htZW50IGF1ZGl0ZWQgYnkgcm95YWwgY2xlcmtzJyxcbiAgICAgICAgcGVyc3BlY3RpdmVOb3RlOiAnVHJlYXN1cmVycyBjaGVja2VkIGV2ZXJ5IGhlYWQgc28gbm8gY2FwdGFpbiBjb3VsZCBzdGVhbCBleHRyYSB3YWdlcy4nLFxuICAgICAgICBleGNlcnB0OlxuICAgICAgICAgICdBdWRpdGVkIFtbbXVzdGVyX3JvbGx8bXVzdGVyIHJvbGxdXSBmb3IgQnJpYXJmaWVsZCBjYW1wYWlnbiAoMTAgZGF5cyk6IFBhaWQgc2lsdmVyIHdhZ2VzIHRvIDYsMjAwIGZvb3RtZW4gYW5kIDEsMTAwIG1vdW50ZWQgW1ttZW5fYXRfYXJtc3xtZW4tYXQtYXJtc11dICh0b3RhbCA3LDMwMCB0cm9vcHMpLiBJc3N1ZWQgMjQwLDAwMCBsYnMgb2YgZ3JhaW4gJiBvYXRzIGZyb20gcm95YWwgZ3JhbmFyaWVzLiBDcm93biBjYW1wIHBpdGNoZWQgYWNyb3NzIDE2IGFjcmVzIG5vcnRoIG9mIHRoZSBtYXJzaC4nLFxuICAgICAgICBjbGFpbXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2M0X3BheV9yb3N0ZXInLFxuICAgICAgICAgICAgc291cmNlSWQ6ICdwYXltYXN0ZXInLFxuICAgICAgICAgICAgcXVvdGU6ICdcdTIwMUNQYWlkIHdhZ2VzIHRvIDYsMjAwIGZvb3RtZW4gYW5kIDEsMTAwIG1vdW50ZWQgbWVuLWF0LWFybXMgKDcsMzAwIHRvdGFsKS5cdTIwMUQnLFxuICAgICAgICAgICAgbWV0cmljTGFiZWw6ICdBdWRpdGVkIFBheXJvbGwnLFxuICAgICAgICAgICAgY2xhaW1lZFZhbHVlOiAnNywzMDAgdHJvb3BzICgxLDEwMCBob3JzZXMpJyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnY3JlZGlibGUnLFxuICAgICAgICAgICAgaGludDogJ1ZlcmlmeSA3LDMwMCBzb2xkaWVycyArIDEsMTAwIGhvcnNlcyBmb3IgMTAgZGF5cyBhZ2FpbnN0IDI0MCwwMDAgbGJzIChwbHVzIHBhcnRpYWwgZ3JhemluZykgQU5EIHRoZSAxNi1hY3JlIGNhbXAhJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnUGF5cm9sbCAoNywzMDApLCBncmFpbiBzdXBwbHkgKDcsMzAwIG1lbiA9IDE0NiwwMDAgbGJzICsgaG9yc2Ugb2F0cyksIGFuZCAxNi1hY3JlIGNhbXAgKH43LDIwMFx1MjAxMzgsMDAwKSBhbGwgaW5kZXBlbmRlbnRseSBtYXRjaCEnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2M0X3BheV9jYW1wJyxcbiAgICAgICAgICAgIHNvdXJjZUlkOiAncGF5bWFzdGVyJyxcbiAgICAgICAgICAgIHF1b3RlOiAnXHUyMDFDQ3Jvd24gY2FtcCBwaXRjaGVkIGFjcm9zcyAxNiBhY3JlcyBub3J0aCBvZiB0aGUgbWFyc2guXHUyMDFEJyxcbiAgICAgICAgICAgIG1ldHJpY0xhYmVsOiAnQ2FtcCBBY3JlYWdlJyxcbiAgICAgICAgICAgIGNsYWltZWRWYWx1ZTogJzE2IGFjcmVzJyxcbiAgICAgICAgICAgIGNvcnJlY3RTZWFsOiAnY3JlZGlibGUnLFxuICAgICAgICAgICAgaGludDogJ0NoZWNrIHRoZSBBcmNoYWVvbG9naWNhbCBTdXJ2ZXkgaW4gdGhlIFRlcnJhaW4gJiBBcmNoYWVvbG9neSB0YWIhJyxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uOiAnQXJjaGFlb2xvZ2ljYWwgbWV0YWwtZGV0ZWN0b3IgYW5kIHNvaWwgc3VydmV5cyBjb25maXJtZWQgdGhlIDE2LWFjcmUgbm9ydGhlcm4gY2FtcCBwZXJpbWV0ZXIuJ1xuICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgICAgfVxuICAgIF0sXG4gICAgcmF0aW9uQ29uZmlnOiB7XG4gICAgICBhdmFpbGFibGVTdXBwbHlMYnM6IDI0MDAwMCxcbiAgICAgIHN1cHBseVNvdXJjZURlc2M6ICcyNDAsMDAwIGxicyBvZiByb3lhbCBncmFuYXJ5IGZsb3VyICYgb2F0cyBmb3IgMTAgZGF5cyAoMSwxMDAgd2FyaG9yc2VzIGFsc28gZ290IGhhbGYgdGhlaXIgZGlldCBmcm9tIGF1dHVtbiBtZWFkb3cgZ3Jhc3MsIHNvIH45IGxicyBvYXRzL2RheSBmcm9tIGNhcnRzKS4nLFxuICAgICAgY2FtcGFpZ25EYXlzOiAxMCxcbiAgICAgIGRlZmF1bHRIb3JzZXM6IDUwMCxcbiAgICAgIGxic1BlclNvbGRpZXJEYXk6IDIsXG4gICAgICBsYnNQZXJIb3JzZURheTogMjAsXG4gICAgICBwcmVzZXRzOiBbXG4gICAgICAgIHsgbGFiZWw6ICdUZXN0IEpvcmlrICg0MGsgaG9yc2VzISknLCBzb2xkaWVyczogNDAwMDAsIGhvcnNlczogNDAwMDAsIGRheXM6IDEwLCBzdXBwbHlMYnM6IDI0MDAwMCwgY2FydHNOb3RlOiAnSW1wb3NzaWJsZTogOC44TSBsYnMhJyB9LFxuICAgICAgICB7IGxhYmVsOiAnVGVzdCBQYXlyb2xsICg3LDMwMCknLCBzb2xkaWVyczogNzMwMCwgaG9yc2VzOiA0NzAsIGRheXM6IDEwLCBzdXBwbHlMYnM6IDI0MDAwMCwgY2FydHNOb3RlOiAnTWF0Y2hlcyAyNDBrIGxicyEnIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHRlcnJhaW5Db25maWc6IHtcbiAgICAgIGVuYWJsZWQ6IHRydWUsXG4gICAgICBtYXBJbWFnZTogJ2Fzc2V0cy9zcHJpdGVzL21hcF9jYXNlXzQucG5nJyxcbiAgICAgIG1hcFRpdGxlOiAnQnJpYXJmaWVsZCBQbGFpbiBBcmNoYWVvbG9naWNhbCBTdXJ2ZXknLFxuICAgICAgdGVycmFpblR5cGU6ICd2YWxsZXlfcGxhaW4nLFxuICAgICAgYXJjaGFlb2xvZ3lFbmFibGVkOiB0cnVlLFxuICAgICAgY2FtcEFjcmVzOiAxNixcbiAgICAgIHNvbGRpZXJzUGVyQWNyZU1pbjogNDQwLFxuICAgICAgc29sZGllcnNQZXJBY3JlTWF4OiA1MDAsXG4gICAgICBhcmNoYWVvbG9neUZpbmRpbmdzOiBbXG4gICAgICAgICdOb3J0aCBDcm93biBjYW1wIGVhcnRod29ya3MgbWVhc3VyZSAxNi4wIGFjcmVzICh+NywwMDBcdTIwMTM4LDAwMCBzb2xkaWVycykuJyxcbiAgICAgICAgJ01ldGFsLWRldGVjdG9yIHN1cnZleSBtYXBwZWQgYXJyb3cgJiBob3JzZXNob2Ugc2NhdHRlciBhY3Jvc3MgYSA5MDAteWFyZCBiYXR0bGVmcm9udC4nLFxuICAgICAgICAnQmF0dGxlZmllbGQgYnVyaWFsIHN1cnZleSBmb3VuZCB+MSwwNTAgY2FzdWFsdGllcyB0b3RhbFx1MjAxNG5vd2hlcmUgbmVhciBPcmluXHUyMDE5cyBwb2V0aWMgXCI1MCwwMDAgZmFsbGVuLlwiJ1xuICAgICAgXSxcbiAgICAgIHRlcnJhaW5TdW1tYXJ5OlxuICAgICAgICAnVGhlIDE2LWFjcmUgQ3Jvd24gY2FtcCBob2xkcyB+NywwMDBcdTIwMTM4LDAwMCB0cm9vcHMsIGFuZCBiYXR0bGVmaWVsZCBhcmNoYWVvbG9neSBjb25maXJtcyB+MSwwNTAgdG90YWwgY2FzdWFsdGllc1x1MjAxNHByb3ZpbmcgYm90aCBPcmluXHUyMDE5cyAxMDAsMDAwIGFuZCBKb3Jpa1x1MjAxOXMgNDAsMDAwIGtuaWdodHMgYXJlIGRyYW1hdGljIGV4YWdnZXJhdGlvbnMuJ1xuICAgIH0sXG4gICAgY3Jvc3NSZWZSb3dzOiBbXG4gICAgICB7XG4gICAgICAgIHRvcGljOiAnQ3Jvd24gQXJteSBTaXplJyxcbiAgICAgICAgc291cmNlVmFsdWVzOiB7XG4gICAgICAgICAgb3JpbjogJzEwMCwwMDAgKHBvZXRpYyknLFxuICAgICAgICAgIGpvcmlrOiAnNDAsMDAwIGtuaWdodHMnLFxuICAgICAgICAgIHBheW1hc3RlcjogJzcsMzAwIHBhaWQnXG4gICAgICAgIH0sXG4gICAgICAgIHBoeXNpY2FsRXZpZGVuY2U6ICcxNi1hY3JlIGNhbXAgKH43LjNrKSAmIDI0MGsgbGJzIGdyYWluJyxcbiAgICAgICAgc3RhdHVzOiAnY29uZmxpY3QnXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b3BpYzogJ01vdW50ZWQgQ2F2YWxyeScsXG4gICAgICAgIHNvdXJjZVZhbHVlczoge1xuICAgICAgICAgIG9yaW46ICdVbmNvdW50ZWQnLFxuICAgICAgICAgIGpvcmlrOiAnNDAsMDAwJyxcbiAgICAgICAgICBwYXltYXN0ZXI6ICcxLDEwMCBtZW4tYXQtYXJtcydcbiAgICAgICAgfSxcbiAgICAgICAgcGh5c2ljYWxFdmlkZW5jZTogJ0ZvcmFnZSBsaW1pdCAmIGhvcnNlc2hvZSBzY2F0dGVyJyxcbiAgICAgICAgc3RhdHVzOiAnY29uZmxpY3QnXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b3BpYzogJ0JhdHRsZSBDYXN1YWx0aWVzJyxcbiAgICAgICAgc291cmNlVmFsdWVzOiB7XG4gICAgICAgICAgb3JpbjogJzUwLDAwMCBmYWxsZW4nLFxuICAgICAgICAgIGpvcmlrOiAnSGVhdnkgbG9zcycsXG4gICAgICAgICAgcGF5bWFzdGVyOiAnTm90IGxpc3RlZCdcbiAgICAgICAgfSxcbiAgICAgICAgcGh5c2ljYWxFdmlkZW5jZTogJ0FyY2hhZW9sb2d5OiB+MSwwNTAgdG90YWwnLFxuICAgICAgICBzdGF0dXM6ICdjb25mbGljdCdcbiAgICAgIH1cbiAgICBdLFxuICAgIHZlcmRpY3RDb25maWc6IHtcbiAgICAgIG1pbkVzdGltYXRlOiAyMDAwLFxuICAgICAgbWF4RXN0aW1hdGU6IDI1MDAwLFxuICAgICAgc3RlcDogMTAwLFxuICAgICAgZGVmYXVsdFNsaWRlcjogMTIwMDAsXG4gICAgICB0cnVlRXN0aW1hdGU6IDczMDAsXG4gICAgICBjbG9zZVJhbmdlOiBbNjcwMCwgNzkwMF0sXG4gICAgICBhY2NlcHRhYmxlUmFuZ2U6IFs1ODAwLCA4ODAwXSxcbiAgICAgIHVuaXRMYWJlbDogJ0Nyb3duIHNvbGRpZXJzJ1xuICAgIH0sXG4gICAgaGlzdG9yaWFuTm90ZVRpdGxlOiAnUmVhbC1Xb3JsZCBIaXN0b3JpYW5cdTIwMTlzIE5vdGU6IEJlY29taW5nIGEgQ3JpdGljYWwgVGhpbmtlcicsXG4gICAgaGlzdG9yaWFuTm90ZUJvZHk6XG4gICAgICAnQ29uZ3JhdHVsYXRpb25zLCBMZWFkIEhpc3RvcmlhbiEgUmVhbCBoaXN0b3JpYW5zIHJlY29uc3RydWN0ZWQgZmFtb3VzIG1lZGlldmFsIGJhdHRsZXMgKGxpa2UgQWdpbmNvdXJ0IGFuZCBCYW5ub2NrYnVybikgYnkgZG9pbmcgZXhhY3RseSB3aGF0IHlvdSBqdXN0IGRpZDogY2hlY2tpbmcgcG9ldGljIGNocm9uaWNsZXMgYWdhaW5zdCByb3lhbCBwYXlyb2xscywgZ3JhaW4gbG9naXN0aWNzLCB0ZXJyYWluIHdpZHRoLCBhbmQgc29pbCBhcmNoYWVvbG9neS4nLFxuICAgIHJlYWxXb3JsZFNraWxsOiAnV2hldGhlciByZWFkaW5nIG1lZGlldmFsIGhpc3Rvcnkgb3IgbW9kZXJuIG5ld3MsIGNyb3NzLWNoZWNraW5nIHNvdXJjZXMgYW5kIGNoZWNraW5nIHRoZSBtYXRoIHJldmVhbHMgdGhlIHRydXRoISdcbiAgfVxuXTtcbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgSElTVE9SSUNBTF9DQVNFUyB9IGZyb20gJy4uL2RhdGEvY2FzZXMnO1xuaW1wb3J0IHsgQ2FzZURhdGEsIENhc2VSZXN1bHQsIEdhbWVTYXZlRGF0YSwgU2NyZWVuU3RhdGUsIFNlYWxWZXJkaWN0LCBUb29sVGFiIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdjaHJvbmljbGVyc19sZWRnZXJfc2F2ZV92MSc7XG5cbmNvbnN0IERFRkFVTFRfU0FWRTogR2FtZVNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICB1bmxvY2tlZENhc2VJbmRleDogMCxcbiAgY29tcGxldGVkQ2FzZXM6IHt9LFxuICBzZWVuQ29uY2VwdHM6IFtdLFxuICB0dXRvcmlhbERvbmU6IGZhbHNlLFxuICB0b3RhbFNjb3JlOiAwLFxuICBtdXRlZDogZmFsc2Vcbn07XG5cbmV4cG9ydCBjbGFzcyBHYW1lU3RhdGUge1xuICBwdWJsaWMgc2F2ZTogR2FtZVNhdmVEYXRhID0gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIGN1cnJlbnRDYXNlSW5kZXggPSAwO1xuICBwdWJsaWMgYWN0aXZlVGFiOiBUb29sVGFiID0gJ3JhdGlvbnMnO1xuICBwdWJsaWMgbW9iaWxlVmlldzogJ21hbnVzY3JpcHRzJyB8ICd0b29scycgfCAndmVyZGljdCcgPSAnbWFudXNjcmlwdHMnO1xuXG4gIC8vIEFjdGl2ZSBjYXNlIHdvcmtpbmcgc3RhdGVcbiAgcHVibGljIHNlbGVjdGVkQ2xhaW1JZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBzZWFsczogUmVjb3JkPHN0cmluZywgU2VhbFZlcmRpY3Q+ID0ge307XG4gIHB1YmxpYyByYXRpb25Tb2xkaWVycyA9IDYwMDAwO1xuICBwdWJsaWMgcmF0aW9uSG9yc2VzID0gMDtcbiAgcHVibGljIHJhdGlvbkRheXMgPSA1O1xuICBwdWJsaWMgZXN0aW1hdGVWYWx1ZSA9IDEwMDAwO1xuICBwdWJsaWMgdGVzdGVkUmF0aW9ucyA9IGZhbHNlO1xuICBwdWJsaWMgbGFzdFJlc3VsdDogQ2FzZVJlc3VsdCB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFR1dG9yaWFsIChDYXNlIDEgc3RlcC1ieS1zdGVwOiAwPXJlYWQvc2VsZWN0IGNsYWltLCAxPXRlc3QgcmF0aW9ucywgMj1zdGFtcCBzZWFscywgMz1zdWJtaXQgdmVyZGljdCwgND1kb25lKVxuICBwdWJsaWMgdHV0b3JpYWxTdGVwID0gMDtcblxuICAvLyBQZW5kaW5nIGNvbmNlcHQgd2l6YXJkIG1vZGFsIHF1ZXVlXG4gIHB1YmxpYyB3aXphcmRRdWV1ZTogc3RyaW5nW10gPSBbXTtcblxuICBwcml2YXRlIHVuc3ViQXV0b1NhdmU6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyBhc3luYyBoeWRyYXRlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxQYXJ0aWFsPEdhbWVTYXZlRGF0YT4+KFNBVkVfS0VZLCBERUZBVUxUX1NBVkUpO1xuICAgIGlmIChyYXcgJiYgdHlwZW9mIHJhdyA9PT0gJ29iamVjdCcpIHtcbiAgICAgIHRoaXMuc2F2ZSA9IHtcbiAgICAgICAgLi4uc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSksXG4gICAgICAgIC4uLnJhdyxcbiAgICAgICAgdW5sb2NrZWRDYXNlSW5kZXg6IE51bWJlci5pc0Zpbml0ZShyYXcudW5sb2NrZWRDYXNlSW5kZXgpXG4gICAgICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLm1pbihISVNUT1JJQ0FMX0NBU0VTLmxlbmd0aCAtIDEsIHJhdy51bmxvY2tlZENhc2VJbmRleCBhcyBudW1iZXIpKVxuICAgICAgICAgIDogMCxcbiAgICAgICAgdG90YWxTY29yZTogTnVtYmVyLmlzRmluaXRlKHJhdy50b3RhbFNjb3JlKSA/IChyYXcudG90YWxTY29yZSBhcyBudW1iZXIpIDogMCxcbiAgICAgICAgY29tcGxldGVkQ2FzZXM6XG4gICAgICAgICAgcmF3LmNvbXBsZXRlZENhc2VzICYmIHR5cGVvZiByYXcuY29tcGxldGVkQ2FzZXMgPT09ICdvYmplY3QnID8gcmF3LmNvbXBsZXRlZENhc2VzIDoge30sXG4gICAgICAgIHNlZW5Db25jZXB0czogQXJyYXkuaXNBcnJheShyYXcuc2VlbkNvbmNlcHRzKSA/IHJhdy5zZWVuQ29uY2VwdHMgOiBbXSxcbiAgICAgICAgdHV0b3JpYWxEb25lOiBCb29sZWFuKHJhdy50dXRvcmlhbERvbmUpLFxuICAgICAgICBtdXRlZDogQm9vbGVhbihyYXcubXV0ZWQpXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMudW5zdWJBdXRvU2F2ZSA9IHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gdGhpcy5zYXZlLCB7XG4gICAgICBpbnRlcnZhbE1zOiAxMjAwMCxcbiAgICAgIGtleTogU0FWRV9LRVlcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwZXJzaXN0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShTQVZFX0tFWSwgdGhpcy5zYXZlKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50Q2FzZSgpOiBDYXNlRGF0YSB7XG4gICAgcmV0dXJuIEhJU1RPUklDQUxfQ0FTRVNbdGhpcy5jdXJyZW50Q2FzZUluZGV4XSA/PyBISVNUT1JJQ0FMX0NBU0VTWzBdO1xuICB9XG5cbiAgcHVibGljIGdldEFsbENsYWltcyhjOiBDYXNlRGF0YSA9IHRoaXMuZ2V0Q3VycmVudENhc2UoKSkge1xuICAgIHJldHVybiBjLnNvdXJjZXMuZmxhdE1hcCgocykgPT4gcy5jbGFpbXMpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0Q2FzZShpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc2FmZUluZGV4ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oSElTVE9SSUNBTF9DQVNFUy5sZW5ndGggLSAxLCBpbmRleCkpO1xuICAgIHRoaXMuY3VycmVudENhc2VJbmRleCA9IHNhZmVJbmRleDtcbiAgICBjb25zdCBjID0gdGhpcy5nZXRDdXJyZW50Q2FzZSgpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuYWN0aXZlVGFiID0gJ3JhdGlvbnMnO1xuICAgIHRoaXMubW9iaWxlVmlldyA9ICdtYW51c2NyaXB0cyc7XG4gICAgdGhpcy5zZWFscyA9IHt9O1xuICAgIHRoaXMubGFzdFJlc3VsdCA9IG51bGw7XG4gICAgdGhpcy50ZXN0ZWRSYXRpb25zID0gZmFsc2U7XG5cbiAgICBjb25zdCBhbGxDbGFpbXMgPSB0aGlzLmdldEFsbENsYWltcyhjKTtcbiAgICB0aGlzLnNlbGVjdGVkQ2xhaW1JZCA9IGFsbENsYWltc1swXT8uaWQgPz8gbnVsbDtcblxuICAgIC8vIFNlZWQgY2FsY3VsYXRvciB3aXRoIHRoZSBmaXJzdCBwcmVzZXQgKHVzdWFsbHkgdGhlIGV4YWdnZXJhdGVkIGNocm9uaWNsZXIgY2xhaW0hKVxuICAgIGNvbnN0IGZpcnN0UHJlc2V0ID0gYy5yYXRpb25Db25maWcucHJlc2V0c1swXTtcbiAgICB0aGlzLnJhdGlvblNvbGRpZXJzID0gZmlyc3RQcmVzZXQgPyBmaXJzdFByZXNldC5zb2xkaWVycyA6IDEwMDAwO1xuICAgIHRoaXMucmF0aW9uSG9yc2VzID0gZmlyc3RQcmVzZXQgPyBmaXJzdFByZXNldC5ob3JzZXMgOiBjLnJhdGlvbkNvbmZpZy5kZWZhdWx0SG9yc2VzO1xuICAgIHRoaXMucmF0aW9uRGF5cyA9IGZpcnN0UHJlc2V0ID8gZmlyc3RQcmVzZXQuZGF5cyA6IGMucmF0aW9uQ29uZmlnLmNhbXBhaWduRGF5cztcbiAgICB0aGlzLmVzdGltYXRlVmFsdWUgPSBjLnZlcmRpY3RDb25maWcuZGVmYXVsdFNsaWRlcjtcblxuICAgIC8vIEludGVyYWN0aXZlIHR1dG9yaWFsIG9uIENhc2UgMSBpZiBub3QgY29tcGxldGVkIHlldFxuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gc2FmZUluZGV4ID09PSAwICYmICF0aGlzLnNhdmUudHV0b3JpYWxEb25lID8gMCA6IDQ7XG5cbiAgICAvLyBPbiBDYXNlIDEsIG9wZW4gZGlyZWN0bHkgb250byB0aGUgbGl2ZSBkZXNrICh0dXRvcmlhbCBiYW5uZXIgZ3VpZGVzIFN0ZXAgMTtcbiAgICAvLyBHcmFpbi1SYXRpb24gd2l6YXJkIHRyaWdnZXJzIGF1dG9tYXRpY2FsbHkgd2hlbiBwbGF5ZXIgdGVzdHMgbG9naXN0aWNzKS5cbiAgICAvLyBPbiBDYXNlcyAyLTQsIGF1dG9tYXRpY2FsbHkgcG9wIHVwIHRoZSBuZXcgY29uY2VwdCB3aXphcmQgd2hlbiBlbnRlcmluZyB0aGUgY2FzZS5cbiAgICB0aGlzLndpemFyZFF1ZXVlID1cbiAgICAgIHNhZmVJbmRleCA9PT0gMFxuICAgICAgICA/IFtdXG4gICAgICAgIDogYy5jb25jZXB0SWRzT25TdGFydC5maWx0ZXIoKGlkKSA9PiAhdGhpcy5zYXZlLnNlZW5Db25jZXB0cy5pbmNsdWRlcyhpZCkpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDb25jZXB0SWZVbnNlZW4oY29uY2VwdElkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuc2F2ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoY29uY2VwdElkKSAmJiAhdGhpcy53aXphcmRRdWV1ZS5pbmNsdWRlcyhjb25jZXB0SWQpKSB7XG4gICAgICB0aGlzLndpemFyZFF1ZXVlLnB1c2goY29uY2VwdElkKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgZGlzbWlzc0N1cnJlbnRXaXphcmQoKTogdm9pZCB7XG4gICAgY29uc3QgaWQgPSB0aGlzLndpemFyZFF1ZXVlLnNoaWZ0KCk7XG4gICAgaWYgKGlkICYmICF0aGlzLnNhdmUuc2VlbkNvbmNlcHRzLmluY2x1ZGVzKGlkKSkge1xuICAgICAgdGhpcy5zYXZlLnNlZW5Db25jZXB0cy5wdXNoKGlkKTtcbiAgICAgIHZvaWQgdGhpcy5wZXJzaXN0KCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIG1hcmtDbGFpbUluc3BlY3RlZChjbGFpbUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkQ2xhaW1JZCA9IGNsYWltSWQ7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDE7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIG1hcmtSYXRpb25zVGVzdGVkKCk6IHZvaWQge1xuICAgIHRoaXMudGVzdGVkUmF0aW9ucyA9IHRydWU7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGFwcGx5U2VhbChjbGFpbUlkOiBzdHJpbmcsIHZlcmRpY3Q6IFNlYWxWZXJkaWN0KTogeyBhbGxTZWFsZWQ6IGJvb2xlYW47IGlzQ29ycmVjdDogYm9vbGVhbiB9IHtcbiAgICB0aGlzLnNlYWxzW2NsYWltSWRdID0gdmVyZGljdDtcbiAgICBjb25zdCBhbGxDbGFpbXMgPSB0aGlzLmdldEFsbENsYWltcygpO1xuICAgIGNvbnN0IGNsYWltID0gYWxsQ2xhaW1zLmZpbmQoKGNsKSA9PiBjbC5pZCA9PT0gY2xhaW1JZCk7XG4gICAgY29uc3QgaXNDb3JyZWN0ID0gY2xhaW0gPyBjbGFpbS5jb3JyZWN0U2VhbCA9PT0gdmVyZGljdCA6IGZhbHNlO1xuICAgIGNvbnN0IHNlYWxlZENvdW50ID0gT2JqZWN0LmtleXModGhpcy5zZWFscykubGVuZ3RoO1xuICAgIGNvbnN0IGFsbFNlYWxlZCA9IHNlYWxlZENvdW50ID49IGFsbENsYWltcy5sZW5ndGg7XG5cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIgJiYgc2VhbGVkQ291bnQgPj0gMikge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgIH1cbiAgICByZXR1cm4geyBhbGxTZWFsZWQsIGlzQ29ycmVjdCB9O1xuICB9XG5cbiAgcHVibGljIHN1Ym1pdFZlcmRpY3QoKTogQ2FzZVJlc3VsdCB7XG4gICAgY29uc3QgYyA9IHRoaXMuZ2V0Q3VycmVudENhc2UoKTtcbiAgICBjb25zdCBhbGxDbGFpbXMgPSB0aGlzLmdldEFsbENsYWltcyhjKTtcbiAgICBsZXQgc2VhbFNjb3JlID0gMDtcbiAgICBmb3IgKGNvbnN0IGNsIG9mIGFsbENsYWltcykge1xuICAgICAgaWYgKHRoaXMuc2VhbHNbY2wuaWRdID09PSBjbC5jb3JyZWN0U2VhbCkge1xuICAgICAgICBzZWFsU2NvcmUrKztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBlc3QgPSB0aGlzLmVzdGltYXRlVmFsdWU7XG4gICAgY29uc3QgeyB0cnVlRXN0aW1hdGUsIGNsb3NlUmFuZ2UsIGFjY2VwdGFibGVSYW5nZSB9ID0gYy52ZXJkaWN0Q29uZmlnO1xuICAgIGxldCBlc3RQb2ludHMgPSAwO1xuICAgIGxldCBlc3RpbWF0ZUFjY3VyYWN5UGN0ID0gMDtcbiAgICBpZiAoZXN0ID49IGNsb3NlUmFuZ2VbMF0gJiYgZXN0IDw9IGNsb3NlUmFuZ2VbMV0pIHtcbiAgICAgIGVzdFBvaW50cyA9IDUwMDtcbiAgICAgIGVzdGltYXRlQWNjdXJhY3lQY3QgPSBNYXRoLm1heChcbiAgICAgICAgOTAsXG4gICAgICAgIE1hdGgucm91bmQoMTAwIC0gKE1hdGguYWJzKGVzdCAtIHRydWVFc3RpbWF0ZSkgLyB0cnVlRXN0aW1hdGUpICogMjUpXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAoZXN0ID49IGFjY2VwdGFibGVSYW5nZVswXSAmJiBlc3QgPD0gYWNjZXB0YWJsZVJhbmdlWzFdKSB7XG4gICAgICBlc3RQb2ludHMgPSAzNTA7XG4gICAgICBlc3RpbWF0ZUFjY3VyYWN5UGN0ID0gTWF0aC5tYXgoXG4gICAgICAgIDc1LFxuICAgICAgICBNYXRoLnJvdW5kKDEwMCAtIChNYXRoLmFicyhlc3QgLSB0cnVlRXN0aW1hdGUpIC8gdHJ1ZUVzdGltYXRlKSAqIDQ1KVxuICAgICAgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcmVsRXJyID0gTWF0aC5taW4oMSwgTWF0aC5hYnMoZXN0IC0gdHJ1ZUVzdGltYXRlKSAvIE1hdGgubWF4KDEsIHRydWVFc3RpbWF0ZSkpO1xuICAgICAgZXN0aW1hdGVBY2N1cmFjeVBjdCA9IE1hdGgubWF4KDE1LCBNYXRoLnJvdW5kKCgxIC0gcmVsRXJyKSAqIDcwKSk7XG4gICAgICBlc3RQb2ludHMgPSBNYXRoLnJvdW5kKGVzdGltYXRlQWNjdXJhY3lQY3QgKiAzKTtcbiAgICB9XG5cbiAgICBjb25zdCBzZWFsUG9pbnRzID0gTWF0aC5yb3VuZCgoc2VhbFNjb3JlIC8gTWF0aC5tYXgoMSwgYWxsQ2xhaW1zLmxlbmd0aCkpICogNTAwKTtcbiAgICBjb25zdCB0b3RhbFBvaW50cyA9IHNlYWxQb2ludHMgKyBlc3RQb2ludHM7XG5cbiAgICBsZXQgcmFua1RpdGxlID0gJ0FwcHJlbnRpY2UgU2NyaWJlJztcbiAgICBpZiAodG90YWxQb2ludHMgPj0gOTAwKSByYW5rVGl0bGUgPSAnTWFzdGVyIEhpc3Rvcmlhbic7XG4gICAgZWxzZSBpZiAodG90YWxQb2ludHMgPj0gNzUwKSByYW5rVGl0bGUgPSAnU2VuaW9yIENocm9uaWNsZXInO1xuICAgIGVsc2UgaWYgKHRvdGFsUG9pbnRzID49IDU1MCkgcmFua1RpdGxlID0gJ0ZpZWxkIEFyY2hpdmlzdCc7XG5cbiAgICBjb25zdCByZXN1bHQ6IENhc2VSZXN1bHQgPSB7XG4gICAgICBjYXNlSWQ6IGMuaWQsXG4gICAgICBzZWFsU2NvcmUsXG4gICAgICBzZWFsVG90YWw6IGFsbENsYWltcy5sZW5ndGgsXG4gICAgICBlc3RpbWF0ZVN1Ym1pdHRlZDogZXN0LFxuICAgICAgZXN0aW1hdGVBY2N1cmFjeVBjdCxcbiAgICAgIHRvdGFsUG9pbnRzLFxuICAgICAgcmFua1RpdGxlLFxuICAgICAgcGFzc2VkOiB0b3RhbFBvaW50cyA+PSA1MDBcbiAgICB9O1xuXG4gICAgdGhpcy5sYXN0UmVzdWx0ID0gcmVzdWx0O1xuICAgIHRoaXMuc2NyZWVuID0gJ3ZlcmRpY3QnO1xuXG4gICAgaWYgKHRoaXMuY3VycmVudENhc2VJbmRleCA9PT0gMCkge1xuICAgICAgdGhpcy5zYXZlLnR1dG9yaWFsRG9uZSA9IHRydWU7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDQ7XG4gICAgfVxuXG4gICAgY29uc3QgcHJldiA9IHRoaXMuc2F2ZS5jb21wbGV0ZWRDYXNlc1tjLmlkXTtcbiAgICBpZiAoIXByZXYgfHwgcmVzdWx0LnRvdGFsUG9pbnRzID49IHByZXYudG90YWxQb2ludHMpIHtcbiAgICAgIHRoaXMuc2F2ZS5jb21wbGV0ZWRDYXNlc1tjLmlkXSA9IHJlc3VsdDtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jdXJyZW50Q2FzZUluZGV4ICsgMSA+IHRoaXMuc2F2ZS51bmxvY2tlZENhc2VJbmRleCAmJiB0aGlzLmN1cnJlbnRDYXNlSW5kZXggKyAxIDwgSElTVE9SSUNBTF9DQVNFUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMuc2F2ZS51bmxvY2tlZENhc2VJbmRleCA9IHRoaXMuY3VycmVudENhc2VJbmRleCArIDE7XG4gICAgfVxuXG4gICAgdGhpcy5zYXZlLnRvdGFsU2NvcmUgPSBPYmplY3QudmFsdWVzKHRoaXMuc2F2ZS5jb21wbGV0ZWRDYXNlcykucmVkdWNlKFxuICAgICAgKHN1bSwgcikgPT4gc3VtICsgci50b3RhbFBvaW50cyxcbiAgICAgIDBcbiAgICApO1xuXG4gICAgdm9pZCB0aGlzLnBlcnNpc3QoKTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9XG5cbiAgcHVibGljIGdldE92ZXJhbGxSYW5rKCk6IHN0cmluZyB7XG4gICAgY29uc3QgY29tcGxldGVkQ291bnQgPSBPYmplY3Qua2V5cyh0aGlzLnNhdmUuY29tcGxldGVkQ2FzZXMpLmxlbmd0aDtcbiAgICBpZiAoY29tcGxldGVkQ291bnQgPT09IDApIHJldHVybiAnTGVhZCBIaXN0b3JpYW4nO1xuICAgIGNvbnN0IGF2ZyA9IHRoaXMuc2F2ZS50b3RhbFNjb3JlIC8gY29tcGxldGVkQ291bnQ7XG4gICAgaWYgKGNvbXBsZXRlZENvdW50ID49IEhJU1RPUklDQUxfQ0FTRVMubGVuZ3RoICYmIGF2ZyA+PSA4NTApIHJldHVybiAnUm95YWwgQXJjaGl2aXN0JztcbiAgICBpZiAoYXZnID49IDgwMCkgcmV0dXJuICdNYXN0ZXIgSGlzdG9yaWFuJztcbiAgICBpZiAoYXZnID49IDY1MCkgcmV0dXJuICdTZW5pb3IgQ2hyb25pY2xlcic7XG4gICAgcmV0dXJuICdGaWVsZCBBcmNoaXZpc3QnO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy51bnN1YkF1dG9TYXZlPy4oKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENvbmNlcHRXaXphcmQsIEdsb3NzYXJ5VGVybSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX1RFUk1TOiBSZWNvcmQ8c3RyaW5nLCBHbG9zc2FyeVRlcm0+ID0ge1xuICBwcmltYXJ5X3NvdXJjZToge1xuICAgIGlkOiAncHJpbWFyeV9zb3VyY2UnLFxuICAgIHRlcm06ICdQcmltYXJ5IFNvdXJjZScsXG4gICAgc2hvcnREZWY6ICdBIGZpcnN0aGFuZCBkb2N1bWVudCwgbGVkZ2VyLCBsZXR0ZXIsIG9yIHBoeXNpY2FsIG9iamVjdCBjcmVhdGVkIGR1cmluZyB0aGUgaGlzdG9yaWNhbCBldmVudCBpdHNlbGYuJyxcbiAgICB3aHlJdE1hdHRlcnM6ICdQcmltYXJ5IHNvdXJjZXMgYXJlIG91ciBjbG9zZXN0IHdpbmRvdyBpbnRvIHRoZSBwYXN0LCBidXQgZXZlbiBleWV3aXRuZXNzZXMgY2FuIG1ha2UgbWlzdGFrZXMgb3IgZXhhZ2dlcmF0ZS4nLFxuICAgIHJlYWxMaWZlQ29ubmVjdGlvbjogJ0xpa2UgYW4gb3JpZ2luYWwgcmVjZWlwdCwgdGV4dCBtZXNzYWdlLCBvciBwaG90byB0YWtlbiBhdCBhbiBldmVudFx1MjAxNGNvbXBhcmVkIHRvIGEgc3VtbWFyeSB3cml0dGVuIHllYXJzIGxhdGVyLidcbiAgfSxcbiAgY2hyb25pY2xlcjoge1xuICAgIGlkOiAnY2hyb25pY2xlcicsXG4gICAgdGVybTogJ0Nocm9uaWNsZXInLFxuICAgIHNob3J0RGVmOiAnQSBtZWRpZXZhbCB3cml0ZXJcdTIwMTRvZnRlbiBhIG1vbmsgb3IgY291cnQgc2Nob2xhclx1MjAxNHdobyByZWNvcmRlZCB5ZWFybHkgZXZlbnRzLCB3YXJzLCBhbmQgcmVpZ25zLicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnTWFueSBjaHJvbmljbGVycyBuZXZlciBzYXcgdGhlIGJhdHRsZXMgdGhleSBkZXNjcmliZWQ7IHRoZXkgcmVsaWVkIG9uIHJ1bW9ycyBvciB3cm90ZSB0byBwbGVhc2UgdGhlIHJ1bGVyIHdobyBwYWlkIHRoZW0uJyxcbiAgICByZWFsTGlmZUNvbm5lY3Rpb246ICdTaW1pbGFyIHRvIGEgc3BvcnRzIGNvbHVtbmlzdCBvciBwcmVzcyB3cml0ZXIgd2hvIHRlbGxzIGEgZHJhbWF0aWMgc3RvcnkgZnJvbSBvbmUgdGVhbVx1MjAxOXMgcG9pbnQgb2Ygdmlldy4nXG4gIH0sXG4gIHBhdHJvbjoge1xuICAgIGlkOiAncGF0cm9uJyxcbiAgICB0ZXJtOiAnUGF0cm9uJyxcbiAgICBzaG9ydERlZjogJ0Egd2VhbHRoeSBraW5nLCBub2JsZSwgb3IgYWJiZXkgdGhhdCBmdW5kZWQgYSB3cml0ZXJcdTIwMTlzIGZvb2QsIHBhcmNobWVudCwgYW5kIGluay4nLFxuICAgIHdoeUl0TWF0dGVyczogJ1dyaXRlcnMgb2Z0ZW4gaW5mbGF0ZWQgZW5lbXkgbnVtYmVycyB0byBtYWtlIHRoZWlyIHBhdHJvblx1MjAxOXMgdmljdG9yeSBsb29rIG1pcmFjdWxvdXMsIG9yIGV4Y3VzZWQgYSBkZWZlYXQuJyxcbiAgICByZWFsTGlmZUNvbm5lY3Rpb246ICdKdXN0IGxpa2UgYXNraW5nIFwiV2hvIHBhaWQgZm9yIHRoaXMgYWR2ZXJ0aXNlbWVudCBvciBzcG9uc29yZWQgdmlkZW8/XCIgYmVmb3JlIHRydXN0aW5nIGV2ZXJ5IGNsYWltLidcbiAgfSxcbiAgdG9sbGJvb2s6IHtcbiAgICBpZDogJ3RvbGxib29rJyxcbiAgICB0ZXJtOiAnVG9sbGJvb2snLFxuICAgIHNob3J0RGVmOiAnQW4gYWRtaW5pc3RyYXRpdmUgYWNjb3VudCBib29rIHdoZXJlIGJyaWRnZS1rZWVwZXJzIHJlY29yZGVkIGV2ZXJ5IHRyYXZlbGVyLCBob3JzZSwgYW5kIGNhcnQgcGF5aW5nIGEgZmVlLicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnVGF4IGFuZCB0b2xsIHJlY29yZHMgd2VyZSBtZWFudCBmb3IgYm9yaW5nIGRhaWx5IGFjY291bnRpbmcsIG5vdCBwcm9wYWdhbmRhXHUyMDE0c28gdGhlaXIgbnVtYmVycyBhcmUgdXN1YWxseSBmYXIgbW9yZSBhY2N1cmF0ZS4nLFxuICAgIHJlYWxMaWZlQ29ubmVjdGlvbjogJ0xpa2UgY291bnRpbmcgYWN0dWFsIHRpY2tldCBzY2FucyBhdCBhIHN0YWRpdW0gZ2F0ZSBpbnN0ZWFkIG9mIGd1ZXNzaW5nIHRoZSBjcm93ZCBzaXplIGZyb20gYSBoeXBlIHBvc3Rlci4nXG4gIH0sXG4gIGJhZ2dhZ2VfdHJhaW46IHtcbiAgICBpZDogJ2JhZ2dhZ2VfdHJhaW4nLFxuICAgIHRlcm06ICdCYWdnYWdlIFRyYWluJyxcbiAgICBzaG9ydERlZjogJ1RoZSBsb25nIGxpbmUgb2Ygd29vZGVuIGNhcnRzLCBwYWNrIG11bGVzLCBhbmQgd2Fnb25zIGNhcnJ5aW5nIGZvb2QsIGFycm93cywgYW5kIHRlbnRzIGJlaGluZCBhbiBhcm15LicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnQW4gYXJteSBjYW5ub3QgbWFyY2ggZmFyIHdpdGhvdXQgZm9vZC4gQ291bnRpbmcgdGhlIGNhcnRzIHRlbGxzIGhpc3RvcmlhbnMgdGhlIG1heGltdW0gbnVtYmVyIG9mIG1vdXRocyB0aGF0IGNvdWxkIGJlIGZlZC4nLFxuICAgIHJlYWxMaWZlQ29ubmVjdGlvbjogJ0xpa2UgY2hlY2tpbmcgaG93IG1hbnkgZGVsaXZlcnkgdHJ1Y2tzIGFycml2ZSBhdCBhIGZlc3RpdmFsIHRvIGVzdGltYXRlIGhvdyBtYW55IHBlb3BsZSBhcmUgcmVhbGx5IGF0dGVuZGluZy4nXG4gIH0sXG4gIGZvcmFnZToge1xuICAgIGlkOiAnZm9yYWdlJyxcbiAgICB0ZXJtOiAnRm9yYWdlJyxcbiAgICBzaG9ydERlZjogJ0dyYXNzLCBoYXksIG9hdHMsIGFuZCBncmFpbiBnYXRoZXJlZCBmcm9tIGxvY2FsIGZpZWxkcyB0byBmZWVkIHdhcmhvcnNlcyBhbmQgZHJhZnQgYW5pbWFscy4nLFxuICAgIHdoeUl0TWF0dGVyczogJ0Egc2luZ2xlIGhvcnNlIGVhdHMgYWJvdXQgMjAgbGJzIG9mIGdyYWluIGFuZCBoYXkgZGFpbHlcdTIwMTR0ZW4gdGltZXMgYSBzb2xkaWVyXHUyMDE5cyBncmFpbiByYXRpb24hIEh1Z2UgY2F2YWxyeSBjbGFpbXMgcXVpY2tseSBmYWlsIGZvcmFnZSBtYXRoLicsXG4gICAgcmVhbExpZmVDb25uZWN0aW9uOiAnUGxhbm5pbmcgZnVlbCBhbmQgY2hhcmdpbmcgc3RvcHMgb24gYSByb2FkIHRyaXA6IGJpZyB2ZWhpY2xlcyBidXJuIGZhciBtb3JlIGVuZXJneSBwZXIgbWlsZS4nXG4gIH0sXG4gIGNhcnJ5aW5nX2NhcGFjaXR5OiB7XG4gICAgaWQ6ICdjYXJyeWluZ19jYXBhY2l0eScsXG4gICAgdGVybTogJ1RlcnJhaW4gQ2FycnlpbmcgQ2FwYWNpdHknLFxuICAgIHNob3J0RGVmOiAnVGhlIHBoeXNpY2FsIGxpbWl0IG9uIGhvdyBtYW55IHBlb3BsZSBjYW4gZml0LCBtYXJjaCwgb3IgZmlnaHQgaW4gYSBzcGVjaWZpYyBsYW5kc2NhcGUgbGlrZSBhIG5hcnJvdyBicmlkZ2Ugb3IgY2FueW9uLicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnR2VvZ3JhcGh5IGRvZXNuXHUyMDE5dCBsaWUuIElmIGEgcm9ja3kgZ29yZ2UgaXMgb25seSAxMiB5YXJkcyB3aWRlLCB0ZW5zIG9mIHRob3VzYW5kcyBvZiBzb2xkaWVycyBjYW5ub3QgY2hhcmdlIHRocm91Z2ggaXQgc2lkZS1ieS1zaWRlLicsXG4gICAgcmVhbExpZmVDb25uZWN0aW9uOiAnRmlyZS1jb2RlIHJvb20gY2FwYWNpdHkgc2lnbnMgaW4gYSBzY2hvb2wgZ3ltIG9yIHRoZWF0ZXJcdTIwMTRvbmx5IHNvIG1hbnkgcGVvcGxlIGNhbiBzYWZlbHkgZml0IGluIG9uZSBzcGFjZS4nXG4gIH0sXG4gIHJoZXRvcmljYWxfZXhhZ2dlcmF0aW9uOiB7XG4gICAgaWQ6ICdyaGV0b3JpY2FsX2V4YWdnZXJhdGlvbicsXG4gICAgdGVybTogJ1JoZXRvcmljYWwgRXhhZ2dlcmF0aW9uJyxcbiAgICBzaG9ydERlZjogJ1VzaW5nIGh1Z2UsIGRyYW1hdGljIG51bWJlcnMgKGxpa2UgXCIxMDAsMDAwXCIpIGFzIGEgZmlndXJlIG9mIHNwZWVjaCBtZWFuaW5nIFwiYSBtYXNzaXZlIGNyb3dkXCIgcmF0aGVyIHRoYW4gYSBsaXRlcmFsIGNvdW50LicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnTWVkaWV2YWwgcmVhZGVycyB1bmRlcnN0b29kIFwidGVuIHRpbWVzIHRlbiB0aG91c2FuZFwiIGFzIHBvZXRpYyBkcmFtYSwgbm90IGEgY2Vuc3VzLiBUYWtpbmcgaXQgbGl0ZXJhbGx5IGRpc3RvcnRzIGhpc3RvcnkuJyxcbiAgICByZWFsTGlmZUNvbm5lY3Rpb246ICdTYXlpbmcgXCJhIG1pbGxpb24gcGVvcGxlIHdlcmUgYXQgdGhlIG1hbGwgdG9kYXlcIiB3aGVuIHlvdSByZWFsbHkgbWVhbiBcInRoZSBwYXJraW5nIGxvdCB3YXMgcGFja2VkLlwiJ1xuICB9LFxuICBhcmNoYWVvbG9naWNhbF9zdXJ2ZXk6IHtcbiAgICBpZDogJ2FyY2hhZW9sb2dpY2FsX3N1cnZleScsXG4gICAgdGVybTogJ0FyY2hhZW9sb2dpY2FsIFN1cnZleScsXG4gICAgc2hvcnREZWY6ICdTY2llbnRpZmljIHN0dWR5IG9mIHBoeXNpY2FsIHJlbWFpbnMgaW4gdGhlIHNvaWxcdTIwMTRzdWNoIGFzIGNhbXAgZGl0Y2hlcywgZmlyZSBwaXRzLCBhcnJvd2hlYWRzLCBhbmQgdGVudC1wb3N0IGhvbGVzLicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnUGh5c2ljYWwgZXZpZGVuY2UgaW4gdGhlIGdyb3VuZCBwcm92aWRlcyBhbiBpbmRlcGVuZGVudCBjaGVjayB0aGF0IGNhbiBjb25maXJtIG9yIG92ZXJ0dXJuIHdyaXR0ZW4gY2hyb25pY2xlcy4nLFxuICAgIHJlYWxMaWZlQ29ubmVjdGlvbjogJ01lYXN1cmluZyBmb290cHJpbnRzIGFuZCBjYW1wc2l0ZSByaW5ncyBsZWZ0IGJlaGluZCBpbiBhIHBhcmsgdG8gc2VlIGhvdyBsYXJnZSBhIGdyb3VwIGFjdHVhbGx5IGNhbXBlZCB0aGVyZS4nXG4gIH0sXG4gIGVhcnRod29ya3M6IHtcbiAgICBpZDogJ2VhcnRod29ya3MnLFxuICAgIHRlcm06ICdFYXJ0aHdvcmtzJyxcbiAgICBzaG9ydERlZjogJ0RlZmVuc2l2ZSBkaXRjaGVzLCBkaXJ0IHJhbXBhcnRzLCBhbmQgdHJlbmNoIGxpbmVzIGR1ZyBieSBzb2xkaWVycyB0byBwcm90ZWN0IGEgc2llZ2UgY2FtcC4nLFxuICAgIHdoeUl0TWF0dGVyczogJ0V2ZW4gY2VudHVyaWVzIGxhdGVyLCBlYXJ0aHdvcmtzIGxlYXZlIHZpc2libGUgb3V0bGluZXMgZnJvbSB0aGUgYWlyLCBsZXR0aW5nIGhpc3RvcmlhbnMgbWVhc3VyZSBleGFjdCBjYW1wIGFjcmVhZ2UuJyxcbiAgICByZWFsTGlmZUNvbm5lY3Rpb246ICdNZWFzdXJpbmcgdGhlIHNxdWFyZSBmb290YWdlIG9mIGEgY2FtcGdyb3VuZCB0byBjYWxjdWxhdGUgaG93IG1hbnkgdGVudHMgY2FuIHBoeXNpY2FsbHkgcGl0Y2ggaW5zaWRlLidcbiAgfSxcbiAgY29nX3NoaXA6IHtcbiAgICBpZDogJ2NvZ19zaGlwJyxcbiAgICB0ZXJtOiAnQ29hc3RhbCBDb2cnLFxuICAgIHNob3J0RGVmOiAnQSBzdHVyZHksIHJvdW5kLWJlbGxpZWQgbWVkaWV2YWwgY2FyZ28gc2hpcCB1c2VkIHRvIGhhdWwgZ3JhaW4gYmFycmVscywgdGltYmVyLCBhbmQgc3VwcGxpZXMgYnkgc2VhLicsXG4gICAgd2h5SXRNYXR0ZXJzOiAnU2VhIHRyYW5zcG9ydCBjYXJyaWVkIGZhciBtb3JlIGZvb2QgdGhhbiBvdmVybGFuZCBjYXJ0cywgYWxsb3dpbmcgY29hc3RhbCBzaWVnZSBhcm1pZXMgdG8gYmUgbGFyZ2VyIHRoYW4gaW5sYW5kIG9uZXMuJyxcbiAgICByZWFsTGlmZUNvbm5lY3Rpb246ICdDYXJnbyBjb250YWluZXIgc2hpcHMgdG9kYXkgY2FycnkgdGhvdXNhbmRzIG9mIHRpbWVzIG1vcmUgZnJlaWdodCBwZXIgdHJpcCB0aGFuIGEgc2luZ2xlIGhpZ2h3YXkgdHJ1Y2suJ1xuICB9LFxuICBtdXN0ZXJfcm9sbDoge1xuICAgIGlkOiAnbXVzdGVyX3JvbGwnLFxuICAgIHRlcm06ICdNdXN0ZXIgUm9sbCcsXG4gICAgc2hvcnREZWY6ICdBbiBvZmZpY2lhbCBwYXlyb2xsIGxpc3Qgd3JpdHRlbiBieSBhIHJveWFsIHBheW1hc3RlciByZWNvcmRpbmcgZXZlcnkgc29sZGllclx1MjAxOXMgbmFtZSwgd2VhcG9uLCBhbmQgZGFpbHkgd2FnZS4nLFxuICAgIHdoeUl0TWF0dGVyczogJ1RyZWFzdXJlcnMgaGF0ZWQgb3ZlcnBheWluZyEgTXVzdGVyIHJvbGxzIGFyZSBhbW9uZyB0aGUgbW9zdCB0cnVzdHdvcnRoeSBzb3VyY2VzIGZvciBtZWRpZXZhbCBhcm15IHNpemVzLicsXG4gICAgcmVhbExpZmVDb25uZWN0aW9uOiAnQSBjb21wYW55XHUyMDE5cyBvZmZpY2lhbCBwYXlyb2xsIG9yIGEgc2Nob29sXHUyMDE5cyBkYWlseSBhdHRlbmRhbmNlIHJvc3Rlci4nXG4gIH0sXG4gIG1lbl9hdF9hcm1zOiB7XG4gICAgaWQ6ICdtZW5fYXRfYXJtcycsXG4gICAgdGVybTogJ01lbi1hdC1Bcm1zJyxcbiAgICBzaG9ydERlZjogJ0hlYXZpbHkgYXJtb3JlZCBtZWRpZXZhbCBjYXZhbHJ5IHNvbGRpZXJzXHUyMDE0aW5jbHVkaW5nIGtuaWdodHMgYW5kIHNxdWlyZXNcdTIwMTR3aG8gcm9kZSB0cmFpbmVkIHdhcmhvcnNlcy4nLFxuICAgIHdoeUl0TWF0dGVyczogJ0FybW9yIGFuZCB3YXJob3JzZXMgd2VyZSB2ZXJ5IGV4cGVuc2l2ZSwgc28gbWVuLWF0LWFybXMgd2VyZSBhbHdheXMgYSBzbWFsbCBmcmFjdGlvbiBvZiBhIG1lZGlldmFsIGFybXkuJyxcbiAgICByZWFsTGlmZUNvbm5lY3Rpb246ICdTcGVjaWFsaXplZCByZXNjdWUgdmVoaWNsZXMgb3IgYWlyY3JhZnRcdTIwMTRoaWdoIGltcGFjdCwgaGlnaCBjb3N0LCBhbmQgYWx3YXlzIGZld2VyIGluIG51bWJlciB0aGFuIHN0YW5kYXJkIHZlaGljbGVzLidcbiAgfSxcbiAgaW5maXJtYXJ5X3JvbGw6IHtcbiAgICBpZDogJ2luZmlybWFyeV9yb2xsJyxcbiAgICB0ZXJtOiAnSW5maXJtYXJ5IFJvbGwnLFxuICAgIHNob3J0RGVmOiAnQSBsZWRnZXIga2VwdCBieSBhYmJleSBoZWFsZXJzIHJlY29yZGluZyB3b3VuZGVkIHNvbGRpZXJzLCBtZWRpY2luZXMgdXNlZCwgYW5kIG9ic2VydmF0aW9ucyBmcm9tIHRvd24gd2FsbHMuJyxcbiAgICB3aHlJdE1hdHRlcnM6ICdJbmRlcGVuZGVudCBsb2NhbCB3aXRuZXNzZXMgb2Z0ZW4gcHJvdmlkZSBncm91bmRlZCBkZXRhaWxzXHUyMDE0bGlrZSBjYW1wIHNpemUgb3IgZ2Fycmlzb24gY291bnRcdTIwMTR0aGF0IGJhbGFuY2UgYm9hc3RmdWwgY2hyb25pY2xlcy4nLFxuICAgIHJlYWxMaWZlQ29ubmVjdGlvbjogJ0hvc3BpdGFsIGludGFrZSBsb2dzIGFmdGVyIGEgc3Rvcm0gZ2l2aW5nIGEgY2xlYXJlciBwaWN0dXJlIHRoYW4gZHJhbWF0aWMgc29jaWFsIG1lZGlhIHJ1bW9ycy4nXG4gIH1cbn07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX1dJWkFSRFM6IFJlY29yZDxzdHJpbmcsIENvbmNlcHRXaXphcmQ+ID0ge1xuICBwcmltYXJ5X3NvdXJjZXM6IHtcbiAgICBpZDogJ3ByaW1hcnlfc291cmNlcycsXG4gICAgdGl0bGU6ICdXZWxjb21lIHRvIHRoZSBTY3JpcHRvcml1bTogUHJpbWFyeSBTb3VyY2VzJyxcbiAgICBiYWRnZTogJ0hpc3RvcmlvZ3JhcGh5IEJhc2ljcycsXG4gICAgaW50cm86ICdBcyBMZWFkIEhpc3RvcmlhbiwgeW91IHdpbGwgZXhhbWluZSBtZWRpZXZhbCBwcmltYXJ5IHNvdXJjZXMgc2lkZSBieSBzaWRlLiBDaHJvbmljbGVycyBvZnRlbiBleGFnZ2VyYXRlZCBhcm15IHNpemVzIHRvIGZsYXR0ZXIga2luZ3Mgb3IgbWFrZSBzdG9yaWVzIGRyYW1hdGljIScsXG4gICAga2V5UnVsZTogJ05ldmVyIHRydXN0IGEgc2luZ2xlIGRyYW1hdGljIGNocm9uaWNsZSBvbiBpdHMgb3duLiBBc2s6IFdobyB3cm90ZSB0aGlzPyBXaHkgZGlkIHRoZXkgd3JpdGUgaXQ/IEFuZCBkbyBib3JpbmcgZXZlcnlkYXkgcmVjb3JkcyAobGlrZSB0b2xsYm9va3Mgb3Igc3VwcGx5IHJlY2VpcHRzKSBhZ3JlZT8nLFxuICAgIGV4YW1wbGU6ICdBIHJveWFsIHBvZXQgbWlnaHQgYm9hc3Qgb2YgXCI2MCwwMDAgd2FycmlvcnMsXCIgd2hpbGUgYSBicmlkZ2UgdG9sbC1rZWVwZXIgcXVpZXRseSBjb3VudGVkIDMsODAwIG1lbiBwYXlpbmcgc2lsdmVyIHBlbm5pZXMuJyxcbiAgICByZWFsV29ybGRMaW5rOiAnVG9kYXksIGZhY3QtY2hlY2tlcnMgdXNlIHRoaXMgZXhhY3Qgc2tpbGwgdG8gY29tcGFyZSBib2xkIGhlYWRsaW5lcyBhZ2FpbnN0IG9yaWdpbmFsIGRhdGEgYW5kIHJlY2VpcHRzLidcbiAgfSxcbiAgZ3JhaW5fcmF0aW9uX21hdGg6IHtcbiAgICBpZDogJ2dyYWluX3JhdGlvbl9tYXRoJyxcbiAgICB0aXRsZTogJ05ldyBUb29sOiBHcmFpbi1SYXRpb24gTWF0aCcsXG4gICAgYmFkZ2U6ICdMb2dpc3RpY3MgVmVyaWZpY2F0aW9uJyxcbiAgICBpbnRybzogJ0V2ZXJ5IG1lZGlldmFsIHNvbGRpZXIgbmVlZGVkIHJvdWdobHkgMiBsYnMgb2YgZ3JhaW4gKGJyZWFkL2Zsb3VyKSBwZXIgZGF5IGp1c3QgdG8gbWFyY2ggYW5kIGZpZ2h0LiBIb3JzZXMgbmVlZGVkIGFib3V0IDIwIGxicyBvZiBvYXRzIGFuZCBmb3JhZ2UgcGVyIGRheSEnLFxuICAgIGtleVJ1bGU6ICdDb21wYXJlIFJlcXVpcmVkIEZvb2QgPSAoU29sZGllcnMgXHUwMEQ3IDIgbGJzICsgSG9yc2VzIFx1MDBENyAyMCBsYnMpIFx1MDBENyBEYXlzIGFnYWluc3QgdGhlIGFjdHVhbCBwb3VuZHMgb2YgZm9vZCBjYXJyaWVkIGJ5IHRoZSBzdXBwbHkgY2FydHMuJyxcbiAgICBleGFtcGxlOiAnSWYgNDAgY2FydHMgY2FycnkgNDAsMDAwIGxicyBvZiBncmFpbiBmb3IgNSBkYXlzLCB0aGF0IGZlZWRzIH40LDAwMCBzb2xkaWVyc1x1MjAxNG1ha2luZyBhIGNsYWltIG9mIDYwLDAwMCBzb2xkaWVycyBwaHlzaWNhbGx5IGltcG9zc2libGUhJyxcbiAgICByZWFsV29ybGRMaW5rOiAnRXZlbnQgcGxhbm5lcnMsIGRpc2FzdGVyLXJlbGllZiB0ZWFtcywgYW5kIGFzdHJvbmF1dHMgdXNlIHN1cHBseS1jaGFpbiBtYXRoIHRvIHBsYW4gZm9vZCBhbmQgd2F0ZXIgcGVyIHBlcnNvbiBwZXIgZGF5LidcbiAgfSxcbiAgdGVycmFpbl9jYXBhY2l0eToge1xuICAgIGlkOiAndGVycmFpbl9jYXBhY2l0eScsXG4gICAgdGl0bGU6ICdOZXcgVG9vbDogVGVycmFpbiBDYXJyeWluZyBDYXBhY2l0eScsXG4gICAgYmFkZ2U6ICdHZW9ncmFwaHkgJiBQaHlzaWNzJyxcbiAgICBpbnRybzogJ0FybWllcyBjYW5ub3QgcGFzcyB0aHJvdWdoIHNvbGlkIHJvY2shIE5hcnJvdyBicmlkZ2VzLCBzdGVlcCBnb3JnZXMsIGFuZCBtb3VudGFpbiBwYXNzZXMgY3JlYXRlIHBoeXNpY2FsIGJvdHRsZW5lY2tzLicsXG4gICAga2V5UnVsZTogJ0NoZWNrIHRoZSB3aWR0aCBvZiB0aGUgcGFzcyBhbmQgaG93IGZhc3QgdHJvb3BzIG1hcmNoICh+MyBtcGgsIG9yIH4yLjUgeWFyZHMgcGVyIHNlY29uZCkuIE11bHRpcGx5IGZyb250YWdlIGJ5IHRpbWUgdG8gZmluZCB0aGUgaGFyZCBwaHlzaWNhbCBjZWlsaW5nLicsXG4gICAgZXhhbXBsZTogJ0luIGEgMTIteWFyZC13aWRlIHJvY2t5IGdvcmdlLCBvbmx5IH4xMFx1MjAxMzEyIHNvbGRpZXJzIGNhbiB3YWxrIGFicmVhc3RcdTIwMTRsaW1pdGluZyBob3cgbWFueSBjYW4gcGFzcyB0aHJvdWdoIG9yIGRlcGxveSBpbiBvbmUgaG91ci4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdUcmFmZmljIGVuZ2luZWVycyBhbmQgc3RhZGl1bSBkZXNpZ25lcnMgdXNlIGZsb3ctcmF0ZSBhbmQgY2FycnlpbmcgY2FwYWNpdHkgdG8gcHJldmVudCBib3R0bGVuZWNrcy4nXG4gIH0sXG4gIGFyY2hhZW9sb2dpY2FsX3N1cnZleToge1xuICAgIGlkOiAnYXJjaGFlb2xvZ2ljYWxfc3VydmV5JyxcbiAgICB0aXRsZTogJ05ldyBUb29sOiBBcmNoYWVvbG9naWNhbCBTdXJ2ZXkgJiBDcm9zcy1SZWZlcmVuY2UnLFxuICAgIGJhZGdlOiAnUGh5c2ljYWwgRXZpZGVuY2UnLFxuICAgIGludHJvOiAnV2hlbiB3cml0dGVuIGNocm9uaWNsZXMgY2xhc2gsIGhpc3RvcmlhbnMgZGlnIGludG8gdGhlIGRpcnQhIEV4Y2F2YXRlZCBjYW1wIGVhcnRod29ya3MsIHRlbnQgcG9zdHMsIGFuZCBmaXJlIHBpdHMgcmV2ZWFsIGhvdyBtYW55IGFjcmVzIGFuIGFybXkgYWN0dWFsbHkgb2NjdXBpZWQuJyxcbiAgICBrZXlSdWxlOiAnQSBjcm93ZGVkIG1lZGlldmFsIHNpZWdlIGNhbXAgaGVsZCByb3VnaGx5IDQ1MFx1MjAxMzUwMCBzb2xkaWVycyBwZXIgYWNyZS4gUGFpciBjYW1wIGFjcmVhZ2Ugd2l0aCB5b3VyIENyb3NzLVJlZmVyZW5jZSBNYXRyaXggdG8gc3BvdCBjb250cmFkaWN0aW9ucyBhY3Jvc3MgMyBzb3VyY2VzLicsXG4gICAgZXhhbXBsZTogJ0FuIDE4LWFjcmUgY2FtcCBzaXRlIHBoeXNpY2FsbHkgaG9sZHMgYXJvdW5kIDgsNTAwXHUyMDEzOSwwMDAgdHJvb3BzXHUyMDE0ZGlzcHJvdmluZyBhIGJvYXN0IG9mIDEwMCwwMDAgYmVzaWVnZXJzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1NjaWVudGlzdHMgYW5kIGludmVzdGlnYXRvcnMgY3Jvc3MtY2hlY2sgd2l0bmVzcyBpbnRlcnZpZXdzIGFnYWluc3QgcGh5c2ljYWwgbWVhc3VyZW1lbnRzIGFuZCBzYXRlbGxpdGUgaW1hZ2VyeS4nXG4gIH0sXG4gIHN5bWJvbGljX251bWJlcnM6IHtcbiAgICBpZDogJ3N5bWJvbGljX251bWJlcnMnLFxuICAgIHRpdGxlOiAnRmluYWwgU2tpbGw6IFJoZXRvcmljYWwgJiBTeW1ib2xpYyBOdW1iZXJzJyxcbiAgICBiYWRnZTogJ01hc3RlciBIaXN0b3Jpb2dyYXBoeScsXG4gICAgaW50cm86ICdNZWRpZXZhbCB3cml0ZXJzIGRpZCBub3QgYWx3YXlzIG1lYW4gXCIxMDAsMDAwXCIgbGl0ZXJhbGx5LiBQaHJhc2VzIGxpa2UgXCJ0ZW4gdGltZXMgdGVuIHRob3VzYW5kXCIgd2VyZSByaGV0b3JpY2FsXHUyMDE0bWVhbmluZyBcIm1vcmUgcGVvcGxlIHRoYW4gSSBjb3VsZCBjb3VudCFcIicsXG4gICAga2V5UnVsZTogJ0NvbWJpbmUgQUxMIHlvdXIgdG9vbHNcdTIwMTRNdXN0ZXIgUm9sbHMgKHBheXJvbGxzKSwgR3JhaW4tUmF0aW9uIE1hdGgsIENhbXAgQWNyZWFnZSwgYW5kIEJhdHRsZWZpZWxkIEFyY2hhZW9sb2d5XHUyMDE0dG8gc2VwYXJhdGUgcG9ldGljIGRyYW1hIGZyb20gaGlzdG9yaWNhbCByZWFsaXR5LicsXG4gICAgZXhhbXBsZTogJ0EgdmljdG9yeSBvZGUgbWlnaHQgc2hvdXQgXCIxMDAsMDAwLFwiIHdoaWxlIHRoZSBLaW5nXHUyMDE5cyBvd24gcGF5cm9sbCBsZWRnZXIgbGlzdHMgZXhhY3RseSA3LDMwMCBwYWlkIHRyb29wcy4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWNvZ25pemluZyBoeXBlcmJvbGUgaW4gc3BlZWNoZXMsIGFkcywgYW5kIHZpcmFsIHBvc3RzIGhlbHBzIHlvdSBzdGF5IGdyb3VuZGVkIGluIHZlcmlmaWFibGUgZmFjdHMuJ1xuICB9XG59O1xuIiwgImltcG9ydCB7IEhJU1RPUklDQUxfQ0FTRVMgfSBmcm9tICcuLi9kYXRhL2Nhc2VzJztcbmltcG9ydCB7IENPTkNFUFRfV0laQVJEUywgR0xPU1NBUllfVEVSTVMgfSBmcm9tICcuLi9kYXRhL2dsb3NzYXJ5JztcbmltcG9ydCB7IERlc2tBbWJpZW50IH0gZnJvbSAnLi4vY2FudmFzL0Rlc2tBbWJpZW50JztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL1NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBHYW1lU3RhdGUgfSBmcm9tICcuLi9nYW1lL0dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBDYXNlRGF0YSwgQ2xhaW0sIFNlYWxWZXJkaWN0LCBUb29sVGFiIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBTRUFMX01FVEE6IFJlY29yZDxTZWFsVmVyZGljdCwgeyBsYWJlbDogc3RyaW5nOyBpbWc6IHN0cmluZzsgY29sb3I6IHN0cmluZzsgc2hvcnREZXNjOiBzdHJpbmcgfT4gPSB7XG4gIGNyZWRpYmxlOiB7XG4gICAgbGFiZWw6ICdDcmVkaWJsZScsXG4gICAgaW1nOiAnYXNzZXRzL3Nwcml0ZXMvc2VhbF9jcmVkaWJsZS5wbmcnLFxuICAgIGNvbG9yOiAnIzJlN2Q0ZicsXG4gICAgc2hvcnREZXNjOiAnU3VwcG9ydGVkIGJ5IGxvZ2lzdGljcywgdGVycmFpbiwgb3IgaW5kZXBlbmRlbnQgcmVjb3JkcydcbiAgfSxcbiAgZXhhZ2dlcmF0ZWQ6IHtcbiAgICBsYWJlbDogJ0V4YWdnZXJhdGVkJyxcbiAgICBpbWc6ICdhc3NldHMvc3ByaXRlcy9zZWFsX2V4YWdnZXJhdGVkLnBuZycsXG4gICAgY29sb3I6ICcjYjAyYTI0JyxcbiAgICBzaG9ydERlc2M6ICdEaXNwcm92ZWQgYnkgZm9vZCBtYXRoLCBwaHlzaWNhbCBzcGFjZSwgb3IgcmhldG9yaWMnXG4gIH0sXG4gIGRpc3B1dGVkOiB7XG4gICAgbGFiZWw6ICdEaXNwdXRlZCcsXG4gICAgaW1nOiAnYXNzZXRzL3Nwcml0ZXMvc2VhbF9kaXNwdXRlZC5wbmcnLFxuICAgIGNvbG9yOiAnI2MyODUyMCcsXG4gICAgc2hvcnREZXNjOiAnU2Vjb25kaGFuZCBydW1vciBvciBsYWNrcyBpbmRlcGVuZGVudCB2ZXJpZmljYXRpb24nXG4gIH1cbn07XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwoc3RyOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gc3RyXG4gICAgLnJlcGxhY2UoLyYvZywgJyZhbXA7JylcbiAgICAucmVwbGFjZSgvPC9nLCAnJmx0OycpXG4gICAgLnJlcGxhY2UoLz4vZywgJyZndDsnKVxuICAgIC5yZXBsYWNlKC9cIi9nLCAnJnF1b3Q7Jyk7XG59XG5cbmZ1bmN0aW9uIHJlbmRlckdsb3NzYXJ5TWFya3VwKHRleHQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGVzY2FwZWQgPSBlc2NhcGVIdG1sKHRleHQpO1xuICByZXR1cm4gZXNjYXBlZC5yZXBsYWNlKC9cXFtcXFsoW2EtejAtOV9dKylcXHwoW15cXF1dKylcXF1cXF0vZ2ksIChfbSwgaWQ6IHN0cmluZywgbGFiZWw6IHN0cmluZykgPT4ge1xuICAgIHJldHVybiBgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJnbG9zc2FyeS10ZXJtLWJ0blwiIGRhdGEtZ2xvc3NhcnktaWQ9XCIke2lkfVwiIHRpdGxlPVwiQ2xpY2sgZm9yIGRlZmluaXRpb25cIj4ke2xhYmVsfTwvYnV0dG9uPmA7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBmb3JtYXROdW0objogbnVtYmVyKTogc3RyaW5nIHtcbiAgcmV0dXJuIE1hdGgucm91bmQobikudG9Mb2NhbGVTdHJpbmcoJ2VuLVVTJyk7XG59XG5cbmV4cG9ydCBjbGFzcyBTY3JpcHRvcml1bVVJIHtcbiAgcHJpdmF0ZSByb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGF0ZTogR2FtZVN0YXRlO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG4gIHByaXZhdGUgZGVzazogRGVza0FtYmllbnQ7XG5cbiAgcHJpdmF0ZSBhY3RpdmVHbG9zc2FyeUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBnbG9zc2FyeURyYXdlck9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBjYXNlUGlja2VyT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIHNob3duSGludENsYWltSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RTZWFsRmVlZGJhY2s6IHsgdGV4dDogc3RyaW5nOyB0b25lOiAnZ29vZCcgfCAnaW5mbycgfSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKHJvb3Q6IEhUTUxFbGVtZW50LCBzdGF0ZTogR2FtZVN0YXRlLCBzb3VuZDogU291bmRNYW5hZ2VyLCBkZXNrOiBEZXNrQW1iaWVudCkge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zdGF0ZSA9IHN0YXRlO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLmRlc2sgPSBkZXNrO1xuXG4gICAgdGhpcy5yb290LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHRoaXMuaGFuZGxlQ2xpY2soZSkpO1xuICAgIHRoaXMucm9vdC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIChlKSA9PiB0aGlzLmhhbmRsZUlucHV0KGUpKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB0aGlzLmhhbmRsZUtleURvd24oZSkpO1xuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5yb290LmlubmVySFRNTCA9IHRoaXMucmVuZGVyVGl0bGVTY3JlZW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBjID0gdGhpcy5zdGF0ZS5nZXRDdXJyZW50Q2FzZSgpO1xuICAgIGNvbnN0IGFsbENsYWltcyA9IHRoaXMuc3RhdGUuZ2V0QWxsQ2xhaW1zKGMpO1xuICAgIGNvbnN0IHNlYWxlZENvdW50ID0gT2JqZWN0LmtleXModGhpcy5zdGF0ZS5zZWFscykubGVuZ3RoO1xuXG4gICAgY29uc3QgbW9kYWxIdG1sID1cbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID09PSAndmVyZGljdCcgJiYgdGhpcy5zdGF0ZS5sYXN0UmVzdWx0XG4gICAgICAgID8gdGhpcy5yZW5kZXJWZXJkaWN0TW9kYWwoYylcbiAgICAgICAgOiB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ2NvbXBsZXRlJ1xuICAgICAgICA/IHRoaXMucmVuZGVyQ29tcGxldGVNb2RhbCgpXG4gICAgICAgIDogdGhpcy5zdGF0ZS53aXphcmRRdWV1ZS5sZW5ndGggPiAwXG4gICAgICAgID8gdGhpcy5yZW5kZXJDb25jZXB0V2l6YXJkTW9kYWwodGhpcy5zdGF0ZS53aXphcmRRdWV1ZVswXSlcbiAgICAgICAgOiB0aGlzLmdsb3NzYXJ5RHJhd2VyT3BlblxuICAgICAgICA/IHRoaXMucmVuZGVyR2xvc3NhcnlEcmF3ZXIoKVxuICAgICAgICA6IHRoaXMuY2FzZVBpY2tlck9wZW5cbiAgICAgICAgPyB0aGlzLnJlbmRlckNhc2VQaWNrZXJNb2RhbCgpXG4gICAgICAgIDogdGhpcy5hY3RpdmVHbG9zc2FyeUlkICYmIEdMT1NTQVJZX1RFUk1TW3RoaXMuYWN0aXZlR2xvc3NhcnlJZF1cbiAgICAgICAgPyB0aGlzLnJlbmRlckdsb3NzYXJ5UG9wb3Zlcih0aGlzLmFjdGl2ZUdsb3NzYXJ5SWQpXG4gICAgICAgIDogJyc7XG5cbiAgICBjb25zdCBtb2RhbE9wZW4gPSBtb2RhbEh0bWwubGVuZ3RoID4gMDtcblxuICAgIGxldCBodG1sID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImRlc2stc2hlbGwgJHttb2RhbE9wZW4gPyAnbW9kYWwtaGlkZGVuJyA6ICcnfVwiICR7bW9kYWxPcGVuID8gJ2FyaWEtaGlkZGVuPVwidHJ1ZVwiJyA6ICcnfT5cbiAgICAgICAgJHt0aGlzLnJlbmRlclRvcEh1ZChjLCBzZWFsZWRDb3VudCwgYWxsQ2xhaW1zLmxlbmd0aCl9XG4gICAgICAgICR7dGhpcy5yZW5kZXJUdXRvcmlhbEJhbm5lcigpfVxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9iaWxlLXN3aXRjaGVyXCIgcm9sZT1cInRhYmxpc3RcIiBhcmlhLWxhYmVsPVwiRGVzayBzZWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwibW9iaWxlLXRhYiAke3RoaXMuc3RhdGUubW9iaWxlVmlldyA9PT0gJ21hbnVzY3JpcHRzJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1hY3Rpb249XCJtb2JpbGUtdmlld1wiIGRhdGEtdmlldz1cIm1hbnVzY3JpcHRzXCI+XG4gICAgICAgICAgICBNYW51c2NyaXB0cyAoJHtzZWFsZWRDb3VudH0vJHthbGxDbGFpbXMubGVuZ3RofSlcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIm1vYmlsZS10YWIgJHt0aGlzLnN0YXRlLm1vYmlsZVZpZXcgPT09ICd0b29scycgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtYWN0aW9uPVwibW9iaWxlLXZpZXdcIiBkYXRhLXZpZXc9XCJ0b29sc1wiPlxuICAgICAgICAgICAgRXZpZGVuY2UgVG9vbHNcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIm1vYmlsZS10YWIgJHt0aGlzLnN0YXRlLm1vYmlsZVZpZXcgPT09ICd2ZXJkaWN0JyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1hY3Rpb249XCJtb2JpbGUtdmlld1wiIGRhdGEtdmlldz1cInZlcmRpY3RcIj5cbiAgICAgICAgICAgIEZpbmFsIFZlcmRpY3RcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPG1haW4gY2xhc3M9XCJkZXNrLXdvcmtzcGFjZSB2aWV3LSR7dGhpcy5zdGF0ZS5tb2JpbGVWaWV3fVwiPlxuICAgICAgICAgIDxzZWN0aW9uIGNsYXNzPVwibWFudXNjcmlwdHMtcGFuZVwiIGFyaWEtbGFiZWw9XCJQcmltYXJ5IFNvdXJjZSBNYW51c2NyaXB0c1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmUtaGVhZGVyXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lLXRpdGxlLXdyYXBcIj5cbiAgICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJwYW5lLXRpdGxlXCI+UHJpbWFyeSBTb3VyY2UgTWFudXNjcmlwdHM8L2gyPlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwicGFuZS1zdWJcIj4ke2VzY2FwZUh0bWwoYy5icmllZmluZyl9PC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1hbnVzY3JpcHQtZ3JpZCBjb3VudC0ke2Muc291cmNlcy5sZW5ndGh9XCI+XG4gICAgICAgICAgICAgICR7Yy5zb3VyY2VzLm1hcCgoc3JjKSA9PiB0aGlzLnJlbmRlck1hbnVzY3JpcHRTdHJpcChzcmMpKS5qb2luKCcnKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgICAgIDxzZWN0aW9uIGNsYXNzPVwid29ya2JlbmNoLXBhbmVcIiBhcmlhLWxhYmVsPVwiRXZpZGVuY2UgV29ya2JlbmNoXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidG9vbC10YWJzXCIgcm9sZT1cInRhYmxpc3RcIj5cbiAgICAgICAgICAgICAgJHt0aGlzLnJlbmRlclRvb2xUYWJCdG4oYywgJ3JhdGlvbnMnLCAnR3JhaW4gTWF0aCcpfVxuICAgICAgICAgICAgICAke3RoaXMucmVuZGVyVG9vbFRhYkJ0bihjLCAndGVycmFpbicsICdUZXJyYWluICYgTWFwJyl9XG4gICAgICAgICAgICAgICR7dGhpcy5yZW5kZXJUb29sVGFiQnRuKGMsICdtYXRyaXgnLCAnQ3Jvc3MtQ2hlY2snKX1cbiAgICAgICAgICAgICAgJHt0aGlzLnJlbmRlclRvb2xUYWJCdG4oYywgJ3ZlcmRpY3QnLCAnRmluYWwgVmVyZGljdCcsIHNlYWxlZENvdW50ID09PSBhbGxDbGFpbXMubGVuZ3RoKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRvb2wtYm9keVwiPlxuICAgICAgICAgICAgICAke3RoaXMucmVuZGVyQWN0aXZlVG9vbChjLCBzZWFsZWRDb3VudCwgYWxsQ2xhaW1zLmxlbmd0aCl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L3NlY3Rpb24+XG4gICAgICAgIDwvbWFpbj5cbiAgICAgIDwvZGl2PlxuICAgICAgJHttb2RhbEh0bWx9XG4gICAgYDtcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBodG1sO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUaXRsZVNjcmVlbigpOiBzdHJpbmcge1xuICAgIGNvbnN0IGNvbXBsZXRlZENvdW50ID0gT2JqZWN0LmtleXModGhpcy5zdGF0ZS5zYXZlLmNvbXBsZXRlZENhc2VzKS5sZW5ndGg7XG4gICAgY29uc3QgY3RhTGFiZWwgPSBjb21wbGV0ZWRDb3VudCA+IDAgPyAnQ29udGludWUgTGVkZ2VyJyA6ICdCZWdpbiBJbnZlc3RpZ2F0aW9uJztcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLW92ZXJsYXlcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtY3Jlc3Qtcm93XCI+XG4gICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL3NlYWxfY3JlZGlibGUucG5nXCIgYWx0PVwiXCIgY2xhc3M9XCJ0aXRsZS1zZWFsXCIgLz5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvaGlzdG9yaWFuX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIkxlYWQgSGlzdG9yaWFuXCIgY2xhc3M9XCJ0aXRsZS1wb3J0cmFpdFwiIC8+XG4gICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL3NlYWxfZXhhZ2dlcmF0ZWQucG5nXCIgYWx0PVwiXCIgY2xhc3M9XCJ0aXRsZS1zZWFsXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZXllYnJvd1wiPkhpc3RvcmlvZ3JhcGh5ICZhbXA7IFByaW1hcnkgU291cmNlIERlc2s8L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJnYW1lLXRpdGxlXCI+VGhlIENocm9uaWNsZXJcdTIwMTlzIExlZGdlcjwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0aXRsZS10YWdsaW5lXCI+XG4gICAgICAgICAgICBTdGVwIGludG8gdGhlIG1lZGlldmFsIHNjcmlwdG9yaXVtIGFzIExlYWQgSGlzdG9yaWFuLiBDb21wYXJlIGNvbmZsaWN0aW5nIGNocm9uaWNsZXMgYWdhaW5zdCBncmFpbi1yYXRpb24gbWF0aCwgYmF0dGxlZmllbGQgdGVycmFpbiwgYW5kIGFyY2hhZW9sb2d5IHRvIHNlcGFyYXRlIGZhY3QgZnJvbSBleGFnZ2VyYXRpb24uXG4gICAgICAgICAgPC9wPlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuLXByaW1hcnkgYnRuLWhlcm9cIiBkYXRhLWFjdGlvbj1cInN0YXJ0LWdhbWVcIiBpZD1cInN0YXJ0LWdhbWUtYnRuXCI+XG4gICAgICAgICAgICAgICR7Y3RhTGFiZWx9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1jYXNlcy1zdHJpcFwiPlxuICAgICAgICAgICAgJHtISVNUT1JJQ0FMX0NBU0VTLm1hcCgoYywgaWR4KSA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc3RhdGUuc2F2ZS5jb21wbGV0ZWRDYXNlc1tjLmlkXTtcbiAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInRpdGxlLWNhc2UtcGlsbCAke3JlcyA/ICdkb25lJyA6ICcnfVwiIGRhdGEtYWN0aW9uPVwicGljay1jYXNlXCIgZGF0YS1jYXNlLWluZGV4PVwiJHtpZHh9XCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhc2UtcGlsbC1yb21hblwiPiR7Yy5yb21hbn0gXHUwMEI3ICR7Yy55ZWFyfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FzZS1waWxsLW5hbWVcIj4ke2VzY2FwZUh0bWwoYy50aXRsZSl9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjYXNlLXBpbGwtc3RhdHVzXCI+JHtyZXMgPyBgXHUyNzEzICR7cmVzLnJhbmtUaXRsZX1gIDogaWR4ID09PSAwID8gJ1R1dG9yaWFsIENhc2UnIDogJ1JlYWR5J308L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICB9KS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUb3BIdWQoYzogQ2FzZURhdGEsIHNlYWxlZDogbnVtYmVyLCB0b3RhbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQuaXNNdXRlZCgpO1xuICAgIHJldHVybiBgXG4gICAgICA8aGVhZGVyIGNsYXNzPVwidG9wLWh1ZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWxlZnRcIj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImh1ZC1idG4gaHVkLWNhc2VzLWJ0blwiIGRhdGEtYWN0aW9uPVwib3Blbi1jYXNlc1wiIHRpdGxlPVwiU3dpdGNoIENhc2VcIj5cbiAgICAgICAgICAgIENhc2VzXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1jYXNlLW1ldGFcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLWNhc2Utcm9tYW5cIj4ke2Mucm9tYW59IFx1MDBCNyAke2MueWVhcn08L3NwYW4+XG4gICAgICAgICAgICA8aDEgY2xhc3M9XCJodWQtY2FzZS10aXRsZVwiPiR7ZXNjYXBlSHRtbChjLnRpdGxlKX08L2gxPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1yaWdodFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdFwiIHRpdGxlPVwiQ2xhaW1zIGZhY3QtY2hlY2tlZCB3aXRoIHdheCBzZWFsc1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtc3RhdC1sYWJlbFwiPlNlYWxzPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtc3RhdC12YWxcIj4ke3NlYWxlZH0vJHt0b3RhbH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1zdGF0XCIgdGl0bGU9XCJUb3RhbCBIaXN0b3JpYW4gU2NvcmVcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXN0YXQtbGFiZWxcIj5TY29yZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXN0YXQtdmFsXCI+JHtmb3JtYXROdW0odGhpcy5zdGF0ZS5zYXZlLnRvdGFsU2NvcmUpfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImh1ZC1idG5cIiBkYXRhLWFjdGlvbj1cIm9wZW4tZ2xvc3NhcnlcIj5HbG9zc2FyeTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiaHVkLWJ0blwiIGRhdGEtYWN0aW9uPVwidG9nZ2xlLW11dGVcIiBhcmlhLWxhYmVsPVwiVG9nZ2xlIFNvdW5kXCI+XG4gICAgICAgICAgICAke211dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbid9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9oZWFkZXI+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHV0b3JpYWxCYW5uZXIoKTogc3RyaW5nIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5jdXJyZW50Q2FzZUluZGV4ICE9PSAwIHx8IHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID49IDQpIHJldHVybiAnJztcbiAgICBjb25zdCBzdGVwcyA9IFtcbiAgICAgICdTdGVwIDEgb2YgNCBcdTIwMTQgUmVhZCB0aGUgTWFudXNjcmlwdHM6IFRhcCBhbnkgdW5kZXJsaW5lZCBnbG9zc2FyeSB3b3JkIG9yIGNsaWNrIGEgaGlnaGxpZ2h0ZWQgY2xhaW0gYmVsb3cgdG8gaW5zcGVjdCBpdC4nLFxuICAgICAgJ1N0ZXAgMiBvZiA0IFx1MjAxNCBDaGVjayB0aGUgR3JhaW4gTWF0aDogSW4gdGhlIEdyYWluIE1hdGggdG9vbCwgcHJlc3MgXCJUZXN0IEFsZHdpbiAoNjAsMDAwKVwiIGFuZCBcIlRlc3QgVGFtc2luICgzLDgwMClcIiB0byBzZWUgd2hvIHRoZSBmb29kIHN1cHBseSBzdXBwb3J0cyEnLFxuICAgICAgJ1N0ZXAgMyBvZiA0IFx1MjAxNCBTdGFtcCBXYXggU2VhbHM6IFByZXNzIENyZWRpYmxlLCBFeGFnZ2VyYXRlZCwgb3IgRGlzcHV0ZWQgd2F4IHNlYWxzIG9udG8gZWFjaCBjbGFpbSBvbiB0aGUgcGFyY2htZW50IHN0cmlwcy4nLFxuICAgICAgJ1N0ZXAgNCBvZiA0IFx1MjAxNCBTdWJtaXQgVmVyZGljdDogT3BlbiB0aGUgRmluYWwgVmVyZGljdCB0YWIsIGRpYWwgaW4geW91ciByZWFsaXN0aWMgYXJteSBjb3VudCwgYW5kIGNsaWNrIFN1Ym1pdCBIaXN0b3JpYW5cdTIwMTlzIFJlcG9ydCEnXG4gICAgXTtcbiAgICBjb25zdCB0ZXh0ID0gc3RlcHNbdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXBdID8/IHN0ZXBzWzBdO1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtYmFubmVyXCIgcm9sZT1cInN0YXR1c1wiPlxuICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2hpc3Rvcmlhbl9wb3J0cmFpdC5wbmdcIiBhbHQ9XCJcIiBjbGFzcz1cInR1dG9yaWFsLWF2YXRhclwiIC8+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC10ZXh0XCI+JHtlc2NhcGVIdG1sKHRleHQpfTwvZGl2PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1zdWJ0bGUgYnRuLXhzXCIgZGF0YS1hY3Rpb249XCJza2lwLXR1dG9yaWFsXCI+U2tpcCBHdWlkZTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWFudXNjcmlwdFN0cmlwKHNyYzogQ2FzZURhdGFbJ3NvdXJjZXMnXVtudW1iZXJdKTogc3RyaW5nIHtcbiAgICByZXR1cm4gYFxuICAgICAgPGFydGljbGUgY2xhc3M9XCJtYW51c2NyaXB0LWNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1hbnVzY3JpcHQtaGVhZGVyXCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxoMyBjbGFzcz1cIm1hbnVzY3JpcHQtYXV0aG9yXCI+JHtlc2NhcGVIdG1sKHNyYy5hdXRob3IpfTwvaDM+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFudXNjcmlwdC1yb2xlXCI+JHtlc2NhcGVIdG1sKHNyYy5yb2xlKX0gXHUwMEI3IDxzcGFuPiR7ZXNjYXBlSHRtbChzcmMub3JpZ2luKX08L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWFudXNjcmlwdC1iaWFzXCI+XG4gICAgICAgICAgPHN0cm9uZz5Tb3VyY2UgQ29udGV4dDo8L3N0cm9uZz4gJHtlc2NhcGVIdG1sKHNyYy5wZXJzcGVjdGl2ZU5vdGUpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHAgY2xhc3M9XCJtYW51c2NyaXB0LWV4Y2VycHRcIj4ke3JlbmRlckdsb3NzYXJ5TWFya3VwKHNyYy5leGNlcnB0KX08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjbGFpbXMtbGlzdFwiPlxuICAgICAgICAgICR7c3JjLmNsYWltcy5tYXAoKGNsKSA9PiB0aGlzLnJlbmRlckNsYWltQ2FyZChjbCkpLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvYXJ0aWNsZT5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDbGFpbUNhcmQoY2w6IENsYWltKTogc3RyaW5nIHtcbiAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zdGF0ZS5zZWxlY3RlZENsYWltSWQgPT09IGNsLmlkO1xuICAgIGNvbnN0IGN1cnJlbnRTZWFsID0gdGhpcy5zdGF0ZS5zZWFsc1tjbC5pZF07XG4gICAgY29uc3QgaGludE9wZW4gPSB0aGlzLnNob3duSGludENsYWltSWQgPT09IGNsLmlkO1xuICAgIGNvbnN0IHNlYWxCYWRnZSA9IGN1cnJlbnRTZWFsXG4gICAgICA/IGA8c3BhbiBjbGFzcz1cInN0YW1wZWQtcGlsbCBzZWFsLSR7Y3VycmVudFNlYWx9XCI+XG4gICAgICAgICAgIDxpbWcgc3JjPVwiJHtTRUFMX01FVEFbY3VycmVudFNlYWxdLmltZ31cIiBhbHQ9XCJcIiBjbGFzcz1cIm1pbmktc2VhbC1pbWdcIiAvPlxuICAgICAgICAgICAke1NFQUxfTUVUQVtjdXJyZW50U2VhbF0ubGFiZWx9XG4gICAgICAgICA8L3NwYW4+YFxuICAgICAgOiBgPHNwYW4gY2xhc3M9XCJzdGFtcGVkLXBpbGwgdW5zdGFtcGVkXCI+VW5jaGVja2VkPC9zcGFuPmA7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cImNsYWltLWNhcmQgJHtpc1NlbGVjdGVkID8gJ3NlbGVjdGVkJyA6ICcnfSAke2N1cnJlbnRTZWFsID8gJ3NlYWxlZCcgOiAnJ31cIiBkYXRhLWFjdGlvbj1cInNlbGVjdC1jbGFpbVwiIGRhdGEtY2xhaW0taWQ9XCIke2NsLmlkfVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhaW0tdG9wXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbGFpbS1tZXRyaWNcIj4ke2VzY2FwZUh0bWwoY2wubWV0cmljTGFiZWwpfTogPHN0cm9uZz4ke2VzY2FwZUh0bWwoY2wuY2xhaW1lZFZhbHVlKX08L3N0cm9uZz48L3NwYW4+XG4gICAgICAgICAgJHtzZWFsQmFkZ2V9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhaW0tcXVvdGVcIj4ke2VzY2FwZUh0bWwoY2wucXVvdGUpfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhaW0tYWN0aW9ucy1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VhbC1idG4tZ3JvdXBcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiU3RhbXAgd2F4IHNlYWxcIj5cbiAgICAgICAgICAgICR7KFsnY3JlZGlibGUnLCAnZXhhZ2dlcmF0ZWQnLCAnZGlzcHV0ZWQnXSBhcyBTZWFsVmVyZGljdFtdKVxuICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgICh2KSA9PiBgXG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJzZWFsLXN0YW1wLWJ0biAke2N1cnJlbnRTZWFsID09PSB2ID8gJ2FjdGl2ZScgOiAnJ30gc2VhbC10eXBlLSR7dn1cIlxuICAgICAgICAgICAgICAgIGRhdGEtYWN0aW9uPVwic3RhbXAtc2VhbFwiXG4gICAgICAgICAgICAgICAgZGF0YS1jbGFpbS1pZD1cIiR7Y2wuaWR9XCJcbiAgICAgICAgICAgICAgICBkYXRhLXZlcmRpY3Q9XCIke3Z9XCJcbiAgICAgICAgICAgICAgICB0aXRsZT1cIiR7U0VBTF9NRVRBW3ZdLnNob3J0RGVzY31cIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIiR7U0VBTF9NRVRBW3ZdLmltZ31cIiBhbHQ9XCJcIiBjbGFzcz1cImJ0bi1zZWFsLWljb25cIiAvPlxuICAgICAgICAgICAgICAgIDxzcGFuPiR7U0VBTF9NRVRBW3ZdLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICBgXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiaGludC10b2dnbGUtYnRuXCIgZGF0YS1hY3Rpb249XCJ0b2dnbGUtaGludFwiIGRhdGEtY2xhaW0taWQ9XCIke2NsLmlkfVwiPlxuICAgICAgICAgICAgJHtoaW50T3BlbiA/ICdIaWRlIEhpbnQnIDogJ0hpbnQnfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgJHtoaW50T3BlbiA/IGA8ZGl2IGNsYXNzPVwiY2xhaW0taGludC1ib3hcIj48c3Ryb25nPlNjaG9sYXJcdTIwMTlzIEhpbnQ6PC9zdHJvbmc+ICR7ZXNjYXBlSHRtbChjbC5oaW50KX08L2Rpdj5gIDogJyd9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUb29sVGFiQnRuKGM6IENhc2VEYXRhLCB0YWI6IFRvb2xUYWIsIGxhYmVsOiBzdHJpbmcsIHB1bHNlID0gZmFsc2UpOiBzdHJpbmcge1xuICAgIGNvbnN0IHVubG9ja2VkID0gYy51bmxvY2tlZFRvb2xzLmluY2x1ZGVzKHRhYik7XG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy5zdGF0ZS5hY3RpdmVUYWIgPT09IHRhYjtcbiAgICBpZiAoIXVubG9ja2VkKSB7XG4gICAgICByZXR1cm4gYDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwidG9vbC10YWIgbG9ja2VkXCIgZGlzYWJsZWQgdGl0bGU9XCJVbmxvY2tzIGluIGEgbGF0ZXIgY2FzZVwiPlx1RDgzRFx1REQxMiAke2xhYmVsfTwvYnV0dG9uPmA7XG4gICAgfVxuICAgIHJldHVybiBgXG4gICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInRvb2wtdGFiICR7YWN0aXZlID8gJ2FjdGl2ZScgOiAnJ30gJHtwdWxzZSA/ICdwdWxzZS1yZWFkeScgOiAnJ31cIiBkYXRhLWFjdGlvbj1cInNlbGVjdC10YWJcIiBkYXRhLXRhYj1cIiR7dGFifVwiPlxuICAgICAgICAke2xhYmVsfVxuICAgICAgPC9idXR0b24+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWN0aXZlVG9vbChjOiBDYXNlRGF0YSwgc2VhbGVkOiBudW1iZXIsIHRvdGFsOiBudW1iZXIpOiBzdHJpbmcge1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9PT0gJ3JhdGlvbnMnKSB7XG4gICAgICByZXR1cm4gdGhpcy5yZW5kZXJSYXRpb25zVG9vbChjKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlVGFiID09PSAndGVycmFpbicpIHtcbiAgICAgIHJldHVybiB0aGlzLnJlbmRlclRlcnJhaW5Ub29sKGMpO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVUYWIgPT09ICdtYXRyaXgnKSB7XG4gICAgICByZXR1cm4gdGhpcy5yZW5kZXJNYXRyaXhUb29sKGMpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5yZW5kZXJWZXJkaWN0VG9vbChjLCBzZWFsZWQsIHRvdGFsKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmF0aW9uc1Rvb2woYzogQ2FzZURhdGEpOiBzdHJpbmcge1xuICAgIGNvbnN0IGNmZyA9IGMucmF0aW9uQ29uZmlnO1xuICAgIGNvbnN0IHNvbGRpZXJMYnMgPSB0aGlzLnN0YXRlLnJhdGlvblNvbGRpZXJzICogY2ZnLmxic1BlclNvbGRpZXJEYXkgKiB0aGlzLnN0YXRlLnJhdGlvbkRheXM7XG4gICAgY29uc3QgaG9yc2VMYnMgPSB0aGlzLnN0YXRlLnJhdGlvbkhvcnNlcyAqIGNmZy5sYnNQZXJIb3JzZURheSAqIHRoaXMuc3RhdGUucmF0aW9uRGF5cztcbiAgICBjb25zdCB0b3RhbE5lZWRlZCA9IHNvbGRpZXJMYnMgKyBob3JzZUxicztcbiAgICBjb25zdCBhdmFpbGFibGUgPSBjZmcuYXZhaWxhYmxlU3VwcGx5TGJzO1xuICAgIGNvbnN0IHJhdGlvID0gdG90YWxOZWVkZWQgLyBNYXRoLm1heCgxLCBhdmFpbGFibGUpO1xuICAgIGNvbnN0IGZlYXNpYmxlID0gdG90YWxOZWVkZWQgPD0gYXZhaWxhYmxlICogMS4xMjtcbiAgICBjb25zdCBiYXJQY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQocmF0aW8gKiAxMDApKTtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwidG9vbC1wYW5lbFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidG9vbC1pbnRyby1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidG9vbC1oZWFkaW5nXCI+R3JhaW4tUmF0aW9uIExvZ2lzdGljcyBDYWxjdWxhdG9yPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0b29sLWRlc2NcIj4ke2VzY2FwZUh0bWwoY2ZnLnN1cHBseVNvdXJjZURlc2MpfTwvcD5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInByZXNldC1yb3dcIj5cbiAgICAgICAgICAke2NmZy5wcmVzZXRzXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAocCwgaWR4KSA9PiBgXG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1icmFzcy1zbVwiIGRhdGEtYWN0aW9uPVwiYXBwbHktcHJlc2V0XCIgZGF0YS1wcmVzZXQtaW5kZXg9XCIke2lkeH1cIj5cbiAgICAgICAgICAgICAgJHtlc2NhcGVIdG1sKHAubGFiZWwpfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgYFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsYy1zbGlkZXJzXCI+XG4gICAgICAgICAgPGxhYmVsIGNsYXNzPVwiY2FsYy1maWVsZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhbGMtbGFiZWwtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuPlNvbGRpZXJzICgyIGxicyBncmFpbi9kYXkpPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPiR7Zm9ybWF0TnVtKHRoaXMuc3RhdGUucmF0aW9uU29sZGllcnMpfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8aW5wdXQgdHlwZT1cInJhbmdlXCIgbWluPVwiNTAwXCIgbWF4PVwiMTAwMDAwXCIgc3RlcD1cIjEwMFwiIHZhbHVlPVwiJHt0aGlzLnN0YXRlLnJhdGlvblNvbGRpZXJzfVwiIGRhdGEtaW5wdXQ9XCJyYXRpb24tc29sZGllcnNcIiAvPlxuICAgICAgICAgIDwvbGFiZWw+XG5cbiAgICAgICAgICA8bGFiZWwgY2xhc3M9XCJjYWxjLWZpZWxkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsYy1sYWJlbC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4+SG9yc2VzIEZlZCBmcm9tIENhcnRzICgyMCBsYnMvZGF5KTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke2Zvcm1hdE51bSh0aGlzLnN0YXRlLnJhdGlvbkhvcnNlcyl9PC9zdHJvbmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwicmFuZ2VcIiBtaW49XCIwXCIgbWF4PVwiNDAwMDBcIiBzdGVwPVwiNTBcIiB2YWx1ZT1cIiR7dGhpcy5zdGF0ZS5yYXRpb25Ib3JzZXN9XCIgZGF0YS1pbnB1dD1cInJhdGlvbi1ob3JzZXNcIiAvPlxuICAgICAgICAgIDwvbGFiZWw+XG5cbiAgICAgICAgICA8bGFiZWwgY2xhc3M9XCJjYWxjLWZpZWxkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsYy1sYWJlbC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4+Q2FtcGFpZ24gRHVyYXRpb24gKERheXMpPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPiR7dGhpcy5zdGF0ZS5yYXRpb25EYXlzfSBkYXlzPC9zdHJvbmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwicmFuZ2VcIiBtaW49XCIxXCIgbWF4PVwiMTRcIiBzdGVwPVwiMVwiIHZhbHVlPVwiJHt0aGlzLnN0YXRlLnJhdGlvbkRheXN9XCIgZGF0YS1pbnB1dD1cInJhdGlvbi1kYXlzXCIgLz5cbiAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsYy1yZWFkb3V0ICR7ZmVhc2libGUgPyAnZmVhc2libGUnIDogJ2ltcG9zc2libGUnfVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFkb3V0LXN0YXR1c1wiPlxuICAgICAgICAgICAgJHtmZWFzaWJsZSA/ICdcdTI3MTMgTE9HSVNUSUNBTExZIEZFQVNJQkxFJyA6ICdcdTI3MTUgSU1QT1NTSUJMRSBTVVBQTFkgREVGSUNJVCd9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlYWRvdXQtbWF0aFwiPlxuICAgICAgICAgICAgPGRpdj5Tb2xkaWVycyBOZWVkOiA8c3Ryb25nPiR7Zm9ybWF0TnVtKHNvbGRpZXJMYnMpfSBsYnM8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXY+SG9yc2VzIE5lZWQ6IDxzdHJvbmc+JHtmb3JtYXROdW0oaG9yc2VMYnMpfSBsYnM8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXY+VG90YWwgUmVxdWlyZWQ6IDxzdHJvbmc+JHtmb3JtYXROdW0odG90YWxOZWVkZWQpfSBsYnM8L3N0cm9uZz4gdnMuIEF2YWlsYWJsZSA8c3Ryb25nPiR7Zm9ybWF0TnVtKGF2YWlsYWJsZSl9IGxiczwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWZpbGwgJHtmZWFzaWJsZSA/ICdvaycgOiAnb3Zlcid9XCIgc3R5bGU9XCJ3aWR0aDogJHtiYXJQY3R9JVwiPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFkb3V0LXN1bW1hcnlcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGZlYXNpYmxlXG4gICAgICAgICAgICAgICAgPyBgQXZhaWxhYmxlIHN1cHBsaWVzIGNvdmVyIHRoaXMgZm9yY2UgKCR7TWF0aC5yb3VuZChyYXRpbyAqIDEwMCl9JSBvZiBzdG9jayB1c2VkKS5gXG4gICAgICAgICAgICAgICAgOiBgUmVxdWlyZXMgJHtyYXRpby50b0ZpeGVkKDEpfVx1MDBENyBtb3JlIGZvb2QgdGhhbiB0aGUgc3VwcGx5IHRyYWluIGNhbiBjYXJyeSFgXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgICR7XG4gICAgICAgICAgdGhpcy5sYXN0U2VhbEZlZWRiYWNrXG4gICAgICAgICAgICA/IGA8ZGl2IGNsYXNzPVwibWljcm8tZmVlZGJhY2sgdG9uZS0ke3RoaXMubGFzdFNlYWxGZWVkYmFjay50b25lfVwiPiR7ZXNjYXBlSHRtbCh0aGlzLmxhc3RTZWFsRmVlZGJhY2sudGV4dCl9PC9kaXY+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUZXJyYWluVG9vbChjOiBDYXNlRGF0YSk6IHN0cmluZyB7XG4gICAgY29uc3QgdCA9IGMudGVycmFpbkNvbmZpZztcbiAgICBjb25zdCBtaW5DYW1wID0gdC5jYW1wQWNyZXMgJiYgdC5zb2xkaWVyc1BlckFjcmVNaW4gPyB0LmNhbXBBY3JlcyAqIHQuc29sZGllcnNQZXJBY3JlTWluIDogMDtcbiAgICBjb25zdCBtYXhDYW1wID0gdC5jYW1wQWNyZXMgJiYgdC5zb2xkaWVyc1BlckFjcmVNYXggPyB0LmNhbXBBY3JlcyAqIHQuc29sZGllcnNQZXJBY3JlTWF4IDogMDtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwidG9vbC1wYW5lbFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGVycmFpbi10b3BcIj5cbiAgICAgICAgICA8aW1nIHNyYz1cIiR7dC5tYXBJbWFnZX1cIiBhbHQ9XCIke2VzY2FwZUh0bWwodC5tYXBUaXRsZSl9XCIgY2xhc3M9XCJiYXR0bGUtbWFwLWltZ1wiIC8+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWhlYWRpbmdcIj4ke2VzY2FwZUh0bWwodC5tYXBUaXRsZSl9PC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cInRvb2wtZGVzY1wiPiR7ZXNjYXBlSHRtbCh0LnRlcnJhaW5TdW1tYXJ5KX08L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgICR7XG4gICAgICAgICAgdC5wYXNzV2lkdGhZYXJkc1xuICAgICAgICAgICAgPyBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1jYXJkLXRpdGxlXCI+VGVycmFpbiBDYXJyeWluZyBDYXBhY2l0eSBNYXRoPC9kaXY+XG4gICAgICAgICAgICA8dWwgY2xhc3M9XCJldmlkZW5jZS1saXN0XCI+XG4gICAgICAgICAgICAgIDxsaT48c3Ryb25nPk1lYXN1cmVkIEdvcmdlIFdpZHRoOjwvc3Ryb25nPiAke3QucGFzc1dpZHRoWWFyZHN9IHlhcmRzIGJldHdlZW4gc2hlZXIgcm9jayB3YWxsczwvbGk+XG4gICAgICAgICAgICAgIDxsaT48c3Ryb25nPkNvbWJhdCBGcm9udGFnZTo8L3N0cm9uZz4gfjEwXHUyMDEzMTIgc29sZGllcnMgYWJyZWFzdCBtYXg8L2xpPlxuICAgICAgICAgICAgICA8bGk+PHN0cm9uZz5QaHlzaWNhbCBEZXBsb3ltZW50IENlaWxpbmc6PC9zdHJvbmc+IH4ke2Zvcm1hdE51bSh0Lm1heERlcGxveW1lbnRFc3RpbWF0ZSA/PyAyODAwKX0gc29sZGllcnMgaW4gYW1idXNoIHBvc2l0aW9uczwvbGk+XG4gICAgICAgICAgICA8L3VsPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cblxuICAgICAgICAke1xuICAgICAgICAgIHQuYXJjaGFlb2xvZ3lFbmFibGVkICYmIHQuY2FtcEFjcmVzXG4gICAgICAgICAgICA/IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXZpZGVuY2UtY2FyZCBhcmNoLWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1jYXJkLXRpdGxlXCI+QXJjaGFlb2xvZ2ljYWwgQ2FtcCBTdXJ2ZXk8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhcmNoLWZvcm11bGFcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3QuY2FtcEFjcmVzfSBleGNhdmF0ZWQgYWNyZXM8L3N0cm9uZz4gXHUwMEQ3ICgke3Quc29sZGllcnNQZXJBY3JlTWlufVx1MjAxMyR7dC5zb2xkaWVyc1BlckFjcmVNYXh9IHRyb29wcy9hY3JlKVxuICAgICAgICAgICAgICA9IDxzcGFuIGNsYXNzPVwiYXJjaC1yZXN1bHRcIj4ke2Zvcm1hdE51bShtaW5DYW1wKX0gXHUyMDEzICR7Zm9ybWF0TnVtKG1heENhbXApfSBzb2xkaWVyczwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPHVsIGNsYXNzPVwiZXZpZGVuY2UtbGlzdFwiPlxuICAgICAgICAgICAgICAkeyh0LmFyY2hhZW9sb2d5RmluZGluZ3MgPz8gW10pLm1hcCgoZikgPT4gYDxsaT4ke2VzY2FwZUh0bWwoZil9PC9saT5gKS5qb2luKCcnKX1cbiAgICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGBcbiAgICAgICAgICAgIDogJydcbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWF0cml4VG9vbChjOiBDYXNlRGF0YSk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLXBhbmVsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWludHJvLWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWhlYWRpbmdcIj5Dcm9zcy1SZWZlcmVuY2UgTWF0cml4PC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0b29sLWRlc2NcIj5Db21wYXJlIGV2ZXJ5IGNocm9uaWNsZXJcdTIwMTlzIGNsYWltIHNpZGUtYnktc2lkZSBhZ2FpbnN0IHBoeXNpY2FsICZhbXA7IGxvZ2lzdGljYWwgZXZpZGVuY2UgdG8gc3BvdCBjb250cmFkaWN0aW9ucy48L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWF0cml4LXNjcm9sbFwiPlxuICAgICAgICAgIDx0YWJsZSBjbGFzcz1cInhyZWYtdGFibGVcIj5cbiAgICAgICAgICAgIDx0aGVhZD5cbiAgICAgICAgICAgICAgPHRyPlxuICAgICAgICAgICAgICAgIDx0aD5Ub3BpYzwvdGg+XG4gICAgICAgICAgICAgICAgJHtjLnNvdXJjZXMubWFwKChzKSA9PiBgPHRoPiR7ZXNjYXBlSHRtbChzLmF1dGhvci5zcGxpdCgnICcpWzBdICsgJyAnICsgKHMuYXV0aG9yLnNwbGl0KCcgJylbMV0gPz8gJycpKX08L3RoPmApLmpvaW4oJycpfVxuICAgICAgICAgICAgICAgIDx0aD5QaHlzaWNhbCBQcm9vZjwvdGg+XG4gICAgICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgICA8L3RoZWFkPlxuICAgICAgICAgICAgPHRib2R5PlxuICAgICAgICAgICAgICAke2MuY3Jvc3NSZWZSb3dzXG4gICAgICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgICAgIChyb3cpID0+IGBcbiAgICAgICAgICAgICAgICA8dHIgY2xhc3M9XCJ4cmVmLXJvdyBzdGF0dXMtJHtyb3cuc3RhdHVzfVwiPlxuICAgICAgICAgICAgICAgICAgPHRkPjxzdHJvbmc+JHtlc2NhcGVIdG1sKHJvdy50b3BpYyl9PC9zdHJvbmc+PC90ZD5cbiAgICAgICAgICAgICAgICAgICR7Yy5zb3VyY2VzLm1hcCgocykgPT4gYDx0ZD4ke2VzY2FwZUh0bWwocm93LnNvdXJjZVZhbHVlc1tzLmlkXSA/PyAnXHUyMDE0Jyl9PC90ZD5gKS5qb2luKCcnKX1cbiAgICAgICAgICAgICAgICAgIDx0ZCBjbGFzcz1cInByb29mLWNlbGxcIj4ke2VzY2FwZUh0bWwocm93LnBoeXNpY2FsRXZpZGVuY2UpfTwvdGQ+XG4gICAgICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICAgICAgYFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgICA8L3Rib2R5PlxuICAgICAgICAgIDwvdGFibGU+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVmVyZGljdFRvb2woYzogQ2FzZURhdGEsIHNlYWxlZDogbnVtYmVyLCB0b3RhbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBjb25zdCB2ID0gYy52ZXJkaWN0Q29uZmlnO1xuICAgIGNvbnN0IGFsbFNlYWxlZCA9IHNlYWxlZCA+PSB0b3RhbDtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwidG9vbC1wYW5lbCB2ZXJkaWN0LXBhbmVsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWludHJvLWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWhlYWRpbmdcIj5MZWFkIEhpc3Rvcmlhblx1MjAxOXMgVmVyZGljdCBMZWRnZXI8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cInRvb2wtZGVzY1wiPiR7ZXNjYXBlSHRtbChjLnRhcmdldFF1ZXN0aW9uKX08L3A+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaGVja2xpc3QtcGlsbCAke2FsbFNlYWxlZCA/ICdyZWFkeScgOiAncGVuZGluZyd9XCI+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIGFsbFNlYWxlZFxuICAgICAgICAgICAgICA/IGBcdTI3MTMgQWxsICR7dG90YWx9IG1hbnVzY3JpcHQgY2xhaW1zIHN0YW1wZWQgd2l0aCB3YXggc2VhbHMhYFxuICAgICAgICAgICAgICA6IGBcdTI2QTAgJHtzZWFsZWR9IG9mICR7dG90YWx9IG1hbnVzY3JpcHQgY2xhaW1zIHNlYWxlZCAoc3RhbXAgYWxsIGNsYWltcyBmb3IgZnVsbCBjcmVkaXQpYFxuICAgICAgICAgIH1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImVzdGltYXRlLWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlc3RpbWF0ZS1udW1iZXJcIj4ke2Zvcm1hdE51bSh0aGlzLnN0YXRlLmVzdGltYXRlVmFsdWUpfSA8c3Bhbj4ke2VzY2FwZUh0bWwodi51bml0TGFiZWwpfTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgIHR5cGU9XCJyYW5nZVwiXG4gICAgICAgICAgICBtaW49XCIke3YubWluRXN0aW1hdGV9XCJcbiAgICAgICAgICAgIG1heD1cIiR7di5tYXhFc3RpbWF0ZX1cIlxuICAgICAgICAgICAgc3RlcD1cIiR7di5zdGVwfVwiXG4gICAgICAgICAgICB2YWx1ZT1cIiR7dGhpcy5zdGF0ZS5lc3RpbWF0ZVZhbHVlfVwiXG4gICAgICAgICAgICBkYXRhLWlucHV0PVwidmVyZGljdC1lc3RpbWF0ZVwiXG4gICAgICAgICAgICBjbGFzcz1cInZlcmRpY3Qtc2xpZGVyXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlc3RpbWF0ZS1ib3VuZHNcIj5cbiAgICAgICAgICAgIDxzcGFuPiR7Zm9ybWF0TnVtKHYubWluRXN0aW1hdGUpfTwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmaW5lLXR1bmUtcm93XCI+XG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuLWJyYXNzLXhzXCIgZGF0YS1hY3Rpb249XCJudWRnZS1lc3RpbWF0ZVwiIGRhdGEtZGVsdGE9XCIkey12LnN0ZXB9XCI+XHUyMjEyJHt2LnN0ZXB9PC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuLWJyYXNzLXhzXCIgZGF0YS1hY3Rpb249XCJudWRnZS1lc3RpbWF0ZVwiIGRhdGEtZGVsdGE9XCIke3Yuc3RlcH1cIj4rJHt2LnN0ZXB9PC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzcGFuPiR7Zm9ybWF0TnVtKHYubWF4RXN0aW1hdGUpfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4tcHJpbWFyeSBidG4tc3VibWl0LXZlcmRpY3RcIiBkYXRhLWFjdGlvbj1cInN1Ym1pdC12ZXJkaWN0XCI+XG4gICAgICAgICAgU2VhbCAmYW1wOyBTdWJtaXQgSGlzdG9yaWFuXHUyMDE5cyBSZXBvcnRcbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb25jZXB0V2l6YXJkTW9kYWwoY29uY2VwdElkOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIGNvbnN0IHcgPSBDT05DRVBUX1dJWkFSRFNbY29uY2VwdElkXTtcbiAgICBpZiAoIXcpIHJldHVybiAnJztcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCIgYXJpYS1sYWJlbGxlZGJ5PVwid2l6YXJkLXRpdGxlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtbW9kYWwgd2l6YXJkLW1vZGFsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIndpemFyZC10b3BcIj5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvaGlzdG9yaWFuX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIkxlYWQgSGlzdG9yaWFuXCIgY2xhc3M9XCJ3aXphcmQtcG9ydHJhaXRcIiAvPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ3aXphcmQtYmFkZ2VcIj4ke2VzY2FwZUh0bWwody5iYWRnZSl9PC9zcGFuPlxuICAgICAgICAgICAgICA8aDIgaWQ9XCJ3aXphcmQtdGl0bGVcIiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtlc2NhcGVIdG1sKHcudGl0bGUpfTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWxlYWRcIj4ke2VzY2FwZUh0bWwody5pbnRybyl9PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aXphcmQtcnVsZS1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+SG93IEl0IFdvcmtzOjwvc3Ryb25nPiAke2VzY2FwZUh0bWwody5rZXlSdWxlKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwid2l6YXJkLWV4YW1wbGVcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+RXhhbXBsZTo8L3N0cm9uZz4gJHtlc2NhcGVIdG1sKHcuZXhhbXBsZSl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIndpemFyZC1yZWFsd29ybGRcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+UmVhbC1MaWZlIENvbm5lY3Rpb246PC9zdHJvbmc+ICR7ZXNjYXBlSHRtbCh3LnJlYWxXb3JsZExpbmspfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIiBkYXRhLWFjdGlvbj1cImRpc21pc3Mtd2l6YXJkXCI+XG4gICAgICAgICAgICAgIFVuZGVyc3Rvb2QgXHUyMDE0IE9wZW4gRGVza1xuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVmVyZGljdE1vZGFsKGM6IENhc2VEYXRhKTogc3RyaW5nIHtcbiAgICBjb25zdCByID0gdGhpcy5zdGF0ZS5sYXN0UmVzdWx0O1xuICAgIGlmICghcikgcmV0dXJuICcnO1xuICAgIGNvbnN0IGFsbENsYWltcyA9IHRoaXMuc3RhdGUuZ2V0QWxsQ2xhaW1zKGMpO1xuICAgIGNvbnN0IGhhc05leHQgPSB0aGlzLnN0YXRlLmN1cnJlbnRDYXNlSW5kZXggKyAxIDwgSElTVE9SSUNBTF9DQVNFUy5sZW5ndGg7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCIgYXJpYS1sYWJlbGxlZGJ5PVwidmVyZGljdC10aXRsZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LW1vZGFsIHZlcmRpY3QtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidmVyZGljdC1iYW5uZXJcIj5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvaGlzdG9yaWFuX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIlwiIGNsYXNzPVwid2l6YXJkLXBvcnRyYWl0XCIgLz5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aXphcmQtYmFkZ2VcIj4ke2Mucm9tYW59IENvbXBsZXRlIFx1MDBCNyBSYW5rIEVhcm5lZDwvZGl2PlxuICAgICAgICAgICAgICA8aDIgaWQ9XCJ2ZXJkaWN0LXRpdGxlXCIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7ZXNjYXBlSHRtbChyLnJhbmtUaXRsZSl9ICgke2Zvcm1hdE51bShyLnRvdGFsUG9pbnRzKX0gcHRzKTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2ZXJkaWN0LXN0YXRzLWdyaWRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2c3RhdC1jYXJkXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2c3RhdC1sYWJlbFwiPldheCBTZWFscyBBY2N1cmF0ZTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidnN0YXQtdmFsXCI+JHtyLnNlYWxTY29yZX0gLyAke3Iuc2VhbFRvdGFsfTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidnN0YXQtY2FyZFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidnN0YXQtbGFiZWxcIj5Zb3VyIEVzdGltYXRlPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2c3RhdC12YWxcIj4ke2Zvcm1hdE51bShyLmVzdGltYXRlU3VibWl0dGVkKX08L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZzdGF0LWNhcmRcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZzdGF0LWxhYmVsXCI+UmVjb25jaWxlZCBSYW5nZTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidnN0YXQtdmFsXCI+JHtmb3JtYXROdW0oYy52ZXJkaWN0Q29uZmlnLmNsb3NlUmFuZ2VbMF0pfVx1MjAxMyR7Zm9ybWF0TnVtKGMudmVyZGljdENvbmZpZy5jbG9zZVJhbmdlWzFdKX08L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZlcmRpY3QtY2xhaW1zLXJldmlld1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJldmlldy1oZWFkaW5nXCI+Q2xhaW0tYnktQ2xhaW0gQXVkaXQ8L2Rpdj5cbiAgICAgICAgICAgICR7YWxsQ2xhaW1zXG4gICAgICAgICAgICAgIC5tYXAoKGNsKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgY2hvc2VuID0gdGhpcy5zdGF0ZS5zZWFsc1tjbC5pZF07XG4gICAgICAgICAgICAgICAgY29uc3Qgb2sgPSBjaG9zZW4gPT09IGNsLmNvcnJlY3RTZWFsO1xuICAgICAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJldmlldy1yb3cgJHtvayA/ICdvaycgOiAnbWlzcyd9XCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicmV2aWV3LXJvdy10b3BcIj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz4ke29rID8gJ1x1MjcxMycgOiAnXHUyNzE1J30gJHtlc2NhcGVIdG1sKGNsLm1ldHJpY0xhYmVsKX06PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPkNvcnJlY3QgU2VhbDogPGVtPiR7U0VBTF9NRVRBW2NsLmNvcnJlY3RTZWFsXS5sYWJlbH08L2VtPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJldmlldy1leHBcIj4ke2VzY2FwZUh0bWwoY2wuZXhwbGFuYXRpb24pfTwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICBgO1xuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGlzdG9yaWFuLW5vdGUtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibm90ZS10aXRsZVwiPiR7ZXNjYXBlSHRtbChjLmhpc3Rvcmlhbk5vdGVUaXRsZSl9PC9kaXY+XG4gICAgICAgICAgICA8cD4ke2VzY2FwZUh0bWwoYy5oaXN0b3JpYW5Ob3RlQm9keSl9PC9wPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5vdGUtc2tpbGxcIj48c3Ryb25nPkV2ZXJ5ZGF5IFNraWxsOjwvc3Ryb25nPiAke2VzY2FwZUh0bWwoYy5yZWFsV29ybGRTa2lsbCl9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1zdWJ0bGVcIiBkYXRhLWFjdGlvbj1cInJldHJ5LWNhc2VcIj5SZS1FeGFtaW5lIENhc2U8L2J1dHRvbj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGhhc05leHRcbiAgICAgICAgICAgICAgICA/IGA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgZGF0YS1hY3Rpb249XCJuZXh0LWNhc2VcIj5OZXh0IEludmVzdGlnYXRpb24gXHUyMTkyPC9idXR0b24+YFxuICAgICAgICAgICAgICAgIDogYDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIiBkYXRhLWFjdGlvbj1cImZpbmlzaC1sZWRnZXJcIj5WaWV3IE1hc3RlciBEaXBsb21hPC9idXR0b24+YFxuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvbXBsZXRlTW9kYWwoKTogc3RyaW5nIHtcbiAgICBjb25zdCBvdmVyYWxsUmFuayA9IHRoaXMuc3RhdGUuZ2V0T3ZlcmFsbFJhbmsoKTtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtbW9kYWwgY29tcGxldGUtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtY3Jlc3Qtcm93XCI+XG4gICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL3NlYWxfY3JlZGlibGUucG5nXCIgYWx0PVwiXCIgY2xhc3M9XCJ0aXRsZS1zZWFsXCIgLz5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvaGlzdG9yaWFuX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIlwiIGNsYXNzPVwidGl0bGUtcG9ydHJhaXRcIiAvPlxuICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9zZWFsX2Rpc3B1dGVkLnBuZ1wiIGFsdD1cIlwiIGNsYXNzPVwidGl0bGUtc2VhbFwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIndpemFyZC1iYWRnZVwiPkFsbCBGb3VyIEhpc3RvcmljYWwgQXVkaXRzIENvbXBsZXRlZDwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtlc2NhcGVIdG1sKG92ZXJhbGxSYW5rKX08L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwibW9kYWwtbGVhZFwiPlxuICAgICAgICAgICAgRmluYWwgTGVkZ2VyIFNjb3JlOiA8c3Ryb25nPiR7Zm9ybWF0TnVtKHRoaXMuc3RhdGUuc2F2ZS50b3RhbFNjb3JlKX0gLyA0LDAwMDwvc3Ryb25nPi5cbiAgICAgICAgICAgIFlvdSByZWNvbmNpbGVkIG1lZGlldmFsIGNocm9uaWNsZXMgdXNpbmcgZ3JhaW4tcmF0aW9uIG1hdGgsIHRlcnJhaW4gY2FycnlpbmcgY2FwYWNpdHksIGFyY2hhZW9sb2dpY2FsIGNhbXAgc3VydmV5cywgYW5kIGNyb3NzLXJlZmVyZW5jZSBtYXRyaWNlcyFcbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4tc3VidGxlXCIgZGF0YS1hY3Rpb249XCJvcGVuLWNhc2VzXCI+UmVwbGF5IEFueSBDYXNlPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgZGF0YS1hY3Rpb249XCJyZXR1cm4tdGl0bGVcIj5SZXR1cm4gdG8gVGl0bGUgRGVzazwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdsb3NzYXJ5UG9wb3Zlcih0ZXJtSWQ6IHN0cmluZyk6IHN0cmluZyB7XG4gICAgY29uc3QgdCA9IEdMT1NTQVJZX1RFUk1TW3Rlcm1JZF07XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcCBsaWdodFwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtcG9wb3ZlclwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LW1vZGFsIGdsb3NzYXJ5LXBvcFwiIG9uY2xpY2s9XCJldmVudC5zdG9wUHJvcGFnYXRpb24oKVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aXphcmQtYmFkZ2VcIj5TY2hvbGFyXHUyMDE5cyBHbG9zc2FyeTwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtlc2NhcGVIdG1sKHQudGVybSl9PC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWxlYWRcIj4ke2VzY2FwZUh0bWwodC5zaG9ydERlZil9PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aXphcmQtcnVsZS1ib3hcIj48c3Ryb25nPldoeSBIaXN0b3JpYW5zIENhcmU6PC9zdHJvbmc+ICR7ZXNjYXBlSHRtbCh0LndoeUl0TWF0dGVycyl9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIndpemFyZC1yZWFsd29ybGRcIj48c3Ryb25nPlJlYWwtTGlmZSBDb25uZWN0aW9uOjwvc3Ryb25nPiAke2VzY2FwZUh0bWwodC5yZWFsTGlmZUNvbm5lY3Rpb24pfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIiBkYXRhLWFjdGlvbj1cImNsb3NlLXBvcG92ZXJcIj5DbG9zZSBEZWZpbml0aW9uPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyR2xvc3NhcnlEcmF3ZXIoKTogc3RyaW5nIHtcbiAgICBjb25zdCB0ZXJtcyA9IE9iamVjdC52YWx1ZXMoR0xPU1NBUllfVEVSTVMpO1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWdsb3NzYXJ5XCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtbW9kYWwgZ2xvc3NhcnktZHJhd2VyXCIgb25jbGljaz1cImV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aXphcmQtYmFkZ2VcIj5LXHUyMDEzMTIgUmVmZXJlbmNlIEd1aWRlPC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+U2Nob2xhclx1MjAxOXMgR2xvc3Nhcnk8L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1zdWJ0bGVcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWdsb3NzYXJ5XCI+Q2xvc2U8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktbGlzdFwiPlxuICAgICAgICAgICAgJHt0ZXJtc1xuICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgICh0KSA9PiBgXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1lbnRyeVwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1lbnRyeS10ZXJtXCI+JHtlc2NhcGVIdG1sKHQudGVybSl9PC9kaXY+XG4gICAgICAgICAgICAgICAgPHAgY2xhc3M9XCJnbG9zc2FyeS1lbnRyeS1kZWZcIj4ke2VzY2FwZUh0bWwodC5zaG9ydERlZil9PC9wPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1lbnRyeS1saW5rXCI+PHN0cm9uZz5SZWFsIGxpZmU6PC9zdHJvbmc+ICR7ZXNjYXBlSHRtbCh0LnJlYWxMaWZlQ29ubmVjdGlvbil9PC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDYXNlUGlja2VyTW9kYWwoKTogc3RyaW5nIHtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgZGF0YS1hY3Rpb249XCJjbG9zZS1jYXNlc1wiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LW1vZGFsIGNhc2UtcGlja2VyLW1vZGFsXCIgb25jbGljaz1cImV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aXphcmQtYmFkZ2VcIj5TY3JpcHRvcml1bSBDYXNlIEFyY2hpdmU8L2Rpdj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5TZWxlY3QgSGlzdG9yaWNhbCBDYXNlPC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4tc3VidGxlXCIgZGF0YS1hY3Rpb249XCJjbG9zZS1jYXNlc1wiPkNsb3NlPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhc2UtcGlja2VyLWdyaWRcIj5cbiAgICAgICAgICAgICR7SElTVE9SSUNBTF9DQVNFUy5tYXAoKGMsIGlkeCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCByZXMgPSB0aGlzLnN0YXRlLnNhdmUuY29tcGxldGVkQ2FzZXNbYy5pZF07XG4gICAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJjYXNlLXBpY2tlci1jYXJkICR7aWR4ID09PSB0aGlzLnN0YXRlLmN1cnJlbnRDYXNlSW5kZXggPyAnY3VycmVudCcgOiAnJ31cIiBkYXRhLWFjdGlvbj1cInBpY2stY2FzZVwiIGRhdGEtY2FzZS1pbmRleD1cIiR7aWR4fVwiPlxuICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIke2MubWFwSW1hZ2V9XCIgYWx0PVwiXCIgY2xhc3M9XCJjYXNlLXBpY2tlci1tYXBcIiAvPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhc2UtcGlja2VyLWluZm9cIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhc2UtcGlsbC1yb21hblwiPiR7Yy5yb21hbn0gXHUwMEI3ICR7Yy55ZWFyfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FzZS1waWNrZXItdGl0bGVcIj4ke2VzY2FwZUh0bWwoYy50aXRsZSl9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXNlLXBpY2tlci1zdWJcIj4ke2VzY2FwZUh0bWwoYy5zdWJ0aXRsZSl9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXNlLXBpbGwtc3RhdHVzXCI+JHtyZXMgPyBgXHUyNzEzICR7cmVzLnJhbmtUaXRsZX0gKCR7cmVzLnRvdGFsUG9pbnRzfSBwdHMpYCA6ICdPcGVuIEludmVzdGlnYXRpb24nfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICB9KS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVDbGljayhlOiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgdGFyZ2V0ID0gKGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbCk/LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KCdbZGF0YS1hY3Rpb25dLCBbZGF0YS1nbG9zc2FyeS1pZF0nKTtcbiAgICBpZiAoIXRhcmdldCkgcmV0dXJuO1xuXG4gICAgLy8gVW5sb2NrIGF1ZGlvIG9uIGFueSBmaXJzdCBpbnRlcmFjdGlvblxuICAgIHZvaWQgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydCgpO1xuXG4gICAgY29uc3QgZ2xvc3NhcnlJZCA9IHRhcmdldC5kYXRhc2V0Lmdsb3NzYXJ5SWQ7XG4gICAgaWYgKGdsb3NzYXJ5SWQgJiYgR0xPU1NBUllfVEVSTVNbZ2xvc3NhcnlJZF0pIHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ3BhcmNobWVudCcpO1xuICAgICAgdGhpcy5hY3RpdmVHbG9zc2FyeUlkID0gZ2xvc3NhcnlJZDtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9PT0gMCkge1xuICAgICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9IDE7XG4gICAgICB9XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGFjdGlvbiA9IHRhcmdldC5kYXRhc2V0LmFjdGlvbjtcbiAgICBzd2l0Y2ggKGFjdGlvbikge1xuICAgICAgY2FzZSAnc3RhcnQtZ2FtZSc6IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdwYXJjaG1lbnQnKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zdGFydENhc2UodGhpcy5zdGF0ZS5zYXZlLnVubG9ja2VkQ2FzZUluZGV4KTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdwaWNrLWNhc2UnOiB7XG4gICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcih0YXJnZXQuZGF0YXNldC5jYXNlSW5kZXggPz8gMCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgIHRoaXMuY2FzZVBpY2tlck9wZW4gPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zdGFydENhc2UoaWR4KTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzZWxlY3QtY2xhaW0nOiB7XG4gICAgICAgIGNvbnN0IGNsYWltSWQgPSB0YXJnZXQuZGF0YXNldC5jbGFpbUlkO1xuICAgICAgICBpZiAoY2xhaW1JZCAmJiBjbGFpbUlkICE9PSB0aGlzLnN0YXRlLnNlbGVjdGVkQ2xhaW1JZCkge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgncXVpbGwnKTtcbiAgICAgICAgICB0aGlzLnN0YXRlLm1hcmtDbGFpbUluc3BlY3RlZChjbGFpbUlkKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9IGVsc2UgaWYgKGNsYWltSWQgJiYgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPT09IDApIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLm1hcmtDbGFpbUluc3BlY3RlZChjbGFpbUlkKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnc3RhbXAtc2VhbCc6IHtcbiAgICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgY29uc3QgY2xhaW1JZCA9IHRhcmdldC5kYXRhc2V0LmNsYWltSWQ7XG4gICAgICAgIGNvbnN0IHZlcmRpY3QgPSB0YXJnZXQuZGF0YXNldC52ZXJkaWN0IGFzIFNlYWxWZXJkaWN0IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoY2xhaW1JZCAmJiB2ZXJkaWN0KSB7XG4gICAgICAgICAgY29uc3QgeyBhbGxTZWFsZWQsIGlzQ29ycmVjdCB9ID0gdGhpcy5zdGF0ZS5hcHBseVNlYWwoY2xhaW1JZCwgdmVyZGljdCk7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdzZWFsX3N0YW1wJyk7XG4gICAgICAgICAgY29uc3QgcmVjdCA9IHRhcmdldC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgICB0aGlzLmRlc2suc3Bhd25CdXJzdChcbiAgICAgICAgICAgIHJlY3QubGVmdCArIHJlY3Qud2lkdGggKiAwLjUsXG4gICAgICAgICAgICByZWN0LnRvcCArIHJlY3QuaGVpZ2h0ICogMC41LFxuICAgICAgICAgICAgU0VBTF9NRVRBW3ZlcmRpY3RdLmNvbG9yLFxuICAgICAgICAgICAgMTZcbiAgICAgICAgICApO1xuICAgICAgICAgIGlmICh0aGlzLnN0YXRlLmN1cnJlbnRDYXNlSW5kZXggPT09IDApIHtcbiAgICAgICAgICAgIHRoaXMubGFzdFNlYWxGZWVkYmFjayA9IHtcbiAgICAgICAgICAgICAgdGV4dDogaXNDb3JyZWN0XG4gICAgICAgICAgICAgICAgPyBgTmljZSBkZWR1Y3Rpb24hIFRoYXQgc2VhbCBtYXRjaGVzIHRoZSBldmlkZW5jZS5gXG4gICAgICAgICAgICAgICAgOiBgVGlwOiBEb3VibGUtY2hlY2sgdGhlIEdyYWluIE1hdGggb3IgU291cmNlIENvbnRleHQgXHUyMDE0IHlvdSBjYW4gcmUtc3RhbXAgYW55IHNlYWwgYmVmb3JlIHN1Ym1pdHRpbmchYCxcbiAgICAgICAgICAgICAgdG9uZTogaXNDb3JyZWN0ID8gJ2dvb2QnIDogJ2luZm8nXG4gICAgICAgICAgICB9O1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmxhc3RTZWFsRmVlZGJhY2sgPSBudWxsO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoYWxsU2VhbGVkKSB7XG4gICAgICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NoaW1lX2dvb2QnKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3RvZ2dsZS1oaW50Jzoge1xuICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICBjb25zdCBjbGFpbUlkID0gdGFyZ2V0LmRhdGFzZXQuY2xhaW1JZCA/PyBudWxsO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2hvd25IaW50Q2xhaW1JZCA9IHRoaXMuc2hvd25IaW50Q2xhaW1JZCA9PT0gY2xhaW1JZCA/IG51bGwgOiBjbGFpbUlkO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3NlbGVjdC10YWInOiB7XG4gICAgICAgIGNvbnN0IHRhYiA9IHRhcmdldC5kYXRhc2V0LnRhYiBhcyBUb29sVGFiIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAodGFiKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdwYXJjaG1lbnQnKTtcbiAgICAgICAgICB0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9IHRhYjtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbW9iaWxlLXZpZXcnOiB7XG4gICAgICAgIGNvbnN0IHZpZXcgPSB0YXJnZXQuZGF0YXNldC52aWV3IGFzICdtYW51c2NyaXB0cycgfCAndG9vbHMnIHwgJ3ZlcmRpY3QnIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAodmlldykge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnN0YXRlLm1vYmlsZVZpZXcgPSB2aWV3O1xuICAgICAgICAgIGlmICh2aWV3ID09PSAndmVyZGljdCcpIHtcbiAgICAgICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlVGFiID0gJ3ZlcmRpY3QnO1xuICAgICAgICAgIH0gZWxzZSBpZiAodmlldyA9PT0gJ3Rvb2xzJyAmJiB0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9PT0gJ3ZlcmRpY3QnKSB7XG4gICAgICAgICAgICB0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9ICdyYXRpb25zJztcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2FwcGx5LXByZXNldCc6IHtcbiAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKHRhcmdldC5kYXRhc2V0LnByZXNldEluZGV4ID8/IDApO1xuICAgICAgICBjb25zdCBwcmVzZXQgPSB0aGlzLnN0YXRlLmdldEN1cnJlbnRDYXNlKCkucmF0aW9uQ29uZmlnLnByZXNldHNbaWR4XTtcbiAgICAgICAgaWYgKHByZXNldCkge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnN0YXRlLnJhdGlvblNvbGRpZXJzID0gcHJlc2V0LnNvbGRpZXJzO1xuICAgICAgICAgIHRoaXMuc3RhdGUucmF0aW9uSG9yc2VzID0gcHJlc2V0LmhvcnNlcztcbiAgICAgICAgICB0aGlzLnN0YXRlLnJhdGlvbkRheXMgPSBwcmVzZXQuZGF5cztcbiAgICAgICAgICB0aGlzLnN0YXRlLm1hcmtSYXRpb25zVGVzdGVkKCk7XG4gICAgICAgICAgaWYgKHRoaXMuc3RhdGUuY3VycmVudENhc2VJbmRleCA9PT0gMCkge1xuICAgICAgICAgICAgdGhpcy5zdGF0ZS50cmlnZ2VyQ29uY2VwdElmVW5zZWVuKCdncmFpbl9yYXRpb25fbWF0aCcpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbnVkZ2UtZXN0aW1hdGUnOiB7XG4gICAgICAgIGNvbnN0IGRlbHRhID0gTnVtYmVyKHRhcmdldC5kYXRhc2V0LmRlbHRhID8/IDApO1xuICAgICAgICBjb25zdCB2ID0gdGhpcy5zdGF0ZS5nZXRDdXJyZW50Q2FzZSgpLnZlcmRpY3RDb25maWc7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5lc3RpbWF0ZVZhbHVlID0gTWF0aC5tYXgoXG4gICAgICAgICAgdi5taW5Fc3RpbWF0ZSxcbiAgICAgICAgICBNYXRoLm1pbih2Lm1heEVzdGltYXRlLCB0aGlzLnN0YXRlLmVzdGltYXRlVmFsdWUgKyBkZWx0YSlcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzdWJtaXQtdmVyZGljdCc6IHtcbiAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zdGF0ZS5zdWJtaXRWZXJkaWN0KCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheShyZXMucGFzc2VkID8gJ2NoaW1lX2dvb2QnIDogJ2NoaW1lX3dhcm4nKTtcbiAgICAgICAgdGhpcy5kZXNrLnNwYXduQnVyc3Qod2luZG93LmlubmVyV2lkdGggKiAwLjUsIHdpbmRvdy5pbm5lckhlaWdodCAqIDAuNDUsICcjZThiZTYzJywgMjgpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2Rpc21pc3Mtd2l6YXJkJzoge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3BhcmNobWVudCcpO1xuICAgICAgICB0aGlzLnN0YXRlLmRpc21pc3NDdXJyZW50V2l6YXJkKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnc2tpcC10dXRvcmlhbCc6IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9IDQ7XG4gICAgICAgIHRoaXMuc3RhdGUuc2F2ZS50dXRvcmlhbERvbmUgPSB0cnVlO1xuICAgICAgICB2b2lkIHRoaXMuc3RhdGUucGVyc2lzdCgpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3JldHJ5LWNhc2UnOiB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgIHRoaXMuc3RhdGUuc3RhcnRDYXNlKHRoaXMuc3RhdGUuY3VycmVudENhc2VJbmRleCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbmV4dC1jYXNlJzoge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3BhcmNobWVudCcpO1xuICAgICAgICB0aGlzLnN0YXRlLnN0YXJ0Q2FzZSh0aGlzLnN0YXRlLmN1cnJlbnRDYXNlSW5kZXggKyAxKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdmaW5pc2gtbGVkZ2VyJzoge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NoaW1lX2dvb2QnKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnY29tcGxldGUnO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3JldHVybi10aXRsZSc6IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdwYXJjaG1lbnQnKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAndGl0bGUnO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ29wZW4tZ2xvc3NhcnknOiB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgIHRoaXMuZ2xvc3NhcnlEcmF3ZXJPcGVuID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5hY3RpdmVHbG9zc2FyeUlkID0gbnVsbDtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdjbG9zZS1nbG9zc2FyeSc6IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLmdsb3NzYXJ5RHJhd2VyT3BlbiA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2Nsb3NlLXBvcG92ZXInOiB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5hY3RpdmVHbG9zc2FyeUlkID0gbnVsbDtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdvcGVuLWNhc2VzJzoge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3BhcmNobWVudCcpO1xuICAgICAgICB0aGlzLmNhc2VQaWNrZXJPcGVuID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdjbG9zZS1jYXNlcyc6IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLmNhc2VQaWNrZXJPcGVuID0gZmFsc2U7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAndG9nZ2xlLW11dGUnOiB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2F2ZS5tdXRlZCA9IG11dGVkO1xuICAgICAgICB2b2lkIHRoaXMuc3RhdGUucGVyc2lzdCgpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUlucHV0KGU6IEV2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgaW5wdXQgPSBlLnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoIWlucHV0IHx8ICFpbnB1dC5kYXRhc2V0LmlucHV0KSByZXR1cm47XG4gICAgY29uc3QgdmFsID0gTnVtYmVyKGlucHV0LnZhbHVlKTtcbiAgICBpZiAoIU51bWJlci5pc0Zpbml0ZSh2YWwpKSByZXR1cm47XG5cbiAgICBzd2l0Y2ggKGlucHV0LmRhdGFzZXQuaW5wdXQpIHtcbiAgICAgIGNhc2UgJ3JhdGlvbi1zb2xkaWVycyc6XG4gICAgICAgIHRoaXMuc3RhdGUucmF0aW9uU29sZGllcnMgPSB2YWw7XG4gICAgICAgIHRoaXMuc3RhdGUubWFya1JhdGlvbnNUZXN0ZWQoKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdyYXRpb24taG9yc2VzJzpcbiAgICAgICAgdGhpcy5zdGF0ZS5yYXRpb25Ib3JzZXMgPSB2YWw7XG4gICAgICAgIHRoaXMuc3RhdGUubWFya1JhdGlvbnNUZXN0ZWQoKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdyYXRpb24tZGF5cyc6XG4gICAgICAgIHRoaXMuc3RhdGUucmF0aW9uRGF5cyA9IHZhbDtcbiAgICAgICAgdGhpcy5zdGF0ZS5tYXJrUmF0aW9uc1Rlc3RlZCgpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ZlcmRpY3QtZXN0aW1hdGUnOlxuICAgICAgICB0aGlzLnN0YXRlLmVzdGltYXRlVmFsdWUgPSB2YWw7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlS2V5RG93bihlOiBLZXlib2FyZEV2ZW50KTogdm9pZCB7XG4gICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgaWYgKHRoaXMuc3RhdGUud2l6YXJkUXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgICB0aGlzLnN0YXRlLmRpc21pc3NDdXJyZW50V2l6YXJkKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmdsb3NzYXJ5RHJhd2VyT3BlbiB8fCB0aGlzLmNhc2VQaWNrZXJPcGVuIHx8IHRoaXMuYWN0aXZlR2xvc3NhcnlJZCkge1xuICAgICAgICB0aGlzLmdsb3NzYXJ5RHJhd2VyT3BlbiA9IGZhbHNlO1xuICAgICAgICB0aGlzLmNhc2VQaWNrZXJPcGVuID0gZmFsc2U7XG4gICAgICAgIHRoaXMuYWN0aXZlR2xvc3NhcnlJZCA9IG51bGw7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB2b2lkIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc3RhdGUuc3RhcnRDYXNlKHRoaXMuc3RhdGUuc2F2ZS51bmxvY2tlZENhc2VJbmRleCk7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUud2l6YXJkUXVldWUubGVuZ3RoID4gMCB8fCB0aGlzLmdsb3NzYXJ5RHJhd2VyT3BlbiB8fCB0aGlzLmNhc2VQaWNrZXJPcGVuKSByZXR1cm47XG5cbiAgICBjb25zdCBjbGFpbXMgPSB0aGlzLnN0YXRlLmdldEFsbENsYWltcygpO1xuICAgIGlmIChjbGFpbXMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBpZiAoZS5rZXkgPT09ICdBcnJvd1JpZ2h0JyB8fCBlLmtleSA9PT0gJ2QnIHx8IGUua2V5ID09PSAnRCcpIHtcbiAgICAgIGNvbnN0IGlkeCA9IGNsYWltcy5maW5kSW5kZXgoKGNsKSA9PiBjbC5pZCA9PT0gdGhpcy5zdGF0ZS5zZWxlY3RlZENsYWltSWQpO1xuICAgICAgY29uc3QgbmV4dCA9IGNsYWltc1soaWR4ICsgMSkgJSBjbGFpbXMubGVuZ3RoXTtcbiAgICAgIHRoaXMuc3RhdGUubWFya0NsYWltSW5zcGVjdGVkKG5leHQuaWQpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdxdWlsbCcpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dMZWZ0JyB8fCBlLmtleSA9PT0gJ2EnIHx8IGUua2V5ID09PSAnQScpIHtcbiAgICAgIGNvbnN0IGlkeCA9IGNsYWltcy5maW5kSW5kZXgoKGNsKSA9PiBjbC5pZCA9PT0gdGhpcy5zdGF0ZS5zZWxlY3RlZENsYWltSWQpO1xuICAgICAgY29uc3QgcHJldiA9IGNsYWltc1soaWR4IC0gMSArIGNsYWltcy5sZW5ndGgpICUgY2xhaW1zLmxlbmd0aF07XG4gICAgICB0aGlzLnN0YXRlLm1hcmtDbGFpbUluc3BlY3RlZChwcmV2LmlkKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgncXVpbGwnKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzEnIHx8IGUua2V5ID09PSAnMicgfHwgZS5rZXkgPT09ICczJykge1xuICAgICAgY29uc3QgY2xhaW1JZCA9IHRoaXMuc3RhdGUuc2VsZWN0ZWRDbGFpbUlkID8/IGNsYWltc1swXS5pZDtcbiAgICAgIGNvbnN0IG1hcDogUmVjb3JkPHN0cmluZywgU2VhbFZlcmRpY3Q+ID0geyAnMSc6ICdjcmVkaWJsZScsICcyJzogJ2V4YWdnZXJhdGVkJywgJzMnOiAnZGlzcHV0ZWQnIH07XG4gICAgICBjb25zdCB2ZXJkaWN0ID0gbWFwW2Uua2V5XTtcbiAgICAgIGlmICh2ZXJkaWN0KSB7XG4gICAgICAgIHRoaXMuc3RhdGUuYXBwbHlTZWFsKGNsYWltSWQsIHZlcmRpY3QpO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3NlYWxfc3RhbXAnKTtcbiAgICAgICAgdGhpcy5kZXNrLnNwYXduQnVyc3Qod2luZG93LmlubmVyV2lkdGggKiAwLjM1LCB3aW5kb3cuaW5uZXJIZWlnaHQgKiAwLjU1LCBTRUFMX01FVEFbdmVyZGljdF0uY29sb3IsIDE0KTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnICcgfHwgZS5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgIC8vIFF1aWNrLXRvZ2dsZSByYXRpb24gcHJlc2V0IHRvIGNvbXBhcmUgY2xhaW1zXG4gICAgICBjb25zdCBwcmVzZXRzID0gdGhpcy5zdGF0ZS5nZXRDdXJyZW50Q2FzZSgpLnJhdGlvbkNvbmZpZy5wcmVzZXRzO1xuICAgICAgaWYgKHByZXNldHMubGVuZ3RoID4gMSkge1xuICAgICAgICBjb25zdCBuZXh0UHJlc2V0ID0gdGhpcy5zdGF0ZS5yYXRpb25Tb2xkaWVycyA9PT0gcHJlc2V0c1swXS5zb2xkaWVycyA/IHByZXNldHNbMV0gOiBwcmVzZXRzWzBdO1xuICAgICAgICB0aGlzLnN0YXRlLnJhdGlvblNvbGRpZXJzID0gbmV4dFByZXNldC5zb2xkaWVycztcbiAgICAgICAgdGhpcy5zdGF0ZS5yYXRpb25Ib3JzZXMgPSBuZXh0UHJlc2V0LmhvcnNlcztcbiAgICAgICAgdGhpcy5zdGF0ZS5yYXRpb25EYXlzID0gbmV4dFByZXNldC5kYXlzO1xuICAgICAgICB0aGlzLnN0YXRlLm1hcmtSYXRpb25zVGVzdGVkKCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBEZXNrQW1iaWVudCB9IGZyb20gJy4vY2FudmFzL0Rlc2tBbWJpZW50JztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8vU291bmRNYW5hZ2VyJztcbmltcG9ydCB7IEdhbWVTdGF0ZSB9IGZyb20gJy4vZ2FtZS9HYW1lU3RhdGUnO1xuaW1wb3J0IHsgU2NyaXB0b3JpdW1VSSB9IGZyb20gJy4vdWkvU2NyaXB0b3JpdW1VSSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGN1c3RvbSBPRkwgZm9udHMgYmVmb3JlIHJlbmRlcmluZ1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGV2ZW4gaWYgZm9udCBBUEkgZXJyb3JzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rlc2stY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsO1xuICBjb25zdCB1aVJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpO1xuICBpZiAoIWNhbnZhcyB8fCAhdWlSb290KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdNaXNzaW5nICNkZXNrLWNhbnZhcyBvciAjdWktcm9vdCBlbGVtZW50cycpO1xuICB9XG5cbiAgY29uc3QgZGVzayA9IG5ldyBEZXNrQW1iaWVudChjYW52YXMpO1xuICBkZXNrLnN0YXJ0KCk7XG5cbiAgY29uc3Qgc3RhdGUgPSBuZXcgR2FtZVN0YXRlKCk7XG4gIGF3YWl0IHN0YXRlLmh5ZHJhdGUoKTtcblxuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoc3RhdGUuc2F2ZS5tdXRlZCk7XG4gIGNvbnN0IHVpID0gbmV3IFNjcmlwdG9yaXVtVUkodWlSb290LCBzdGF0ZSwgc291bmQsIGRlc2spO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IGMgPSBzdGF0ZS5nZXRDdXJyZW50Q2FzZSgpO1xuICAgICAgY29uc3QgdG90YWwgPSBzdGF0ZS5nZXRBbGxDbGFpbXMoYykubGVuZ3RoO1xuICAgICAgY29uc3QgbWFwcGVkU2NyZWVuID1cbiAgICAgICAgc3RhdGUuc2NyZWVuID09PSAnY29tcGxldGUnXG4gICAgICAgICAgPyAnZ2FtZW92ZXInXG4gICAgICAgICAgOiBzdGF0ZS5zY3JlZW4gPT09ICd2ZXJkaWN0J1xuICAgICAgICAgID8gJ3BsYXlpbmcnXG4gICAgICAgICAgOiBzdGF0ZS5zY3JlZW47XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IG1hcHBlZFNjcmVlbiBhcyAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ3ZlcmRpY3QnIHwgJ2NvbXBsZXRlJyxcbiAgICAgICAgc2NvcmU6IHN0YXRlLnNhdmUudG90YWxTY29yZSxcbiAgICAgICAgbGl2ZXM6IDMsXG4gICAgICAgIGNhc2VJbmRleDogc3RhdGUuY3VycmVudENhc2VJbmRleCxcbiAgICAgICAgY2FzZVRpdGxlOiBjLnRpdGxlLFxuICAgICAgICBhY3RpdmVUYWI6IHN0YXRlLmFjdGl2ZVRhYixcbiAgICAgICAgdHV0b3JpYWxTdGVwOiBzdGF0ZS50dXRvcmlhbFN0ZXAsXG4gICAgICAgIHNlYWxzUGxhY2VkOiBPYmplY3Qua2V5cyhzdGF0ZS5zZWFscykubGVuZ3RoLFxuICAgICAgICBzZWFsc1RvdGFsOiB0b3RhbCxcbiAgICAgICAgcGxheWVyOiB7IHg6IDAsIHk6IDAsIHJhbms6IHN0YXRlLmdldE92ZXJhbGxSYW5rKCkgfVxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGRlc2suc3RlcChkdCk7XG4gICAgICB9XG4gICAgICBkZXNrLnJlbmRlcigpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBkZXNrLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGRlc2suc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0Q2FzZShpbmRleDogbnVtYmVyKSB7XG4gICAgICBzdGF0ZS5zdGFydENhc2UoaW5kZXgpO1xuICAgICAgdWkucmVuZGVyKCk7XG4gICAgfSxcbiAgICBzZWxlY3RUYWIodGFiKSB7XG4gICAgICBzdGF0ZS5hY3RpdmVUYWIgPSB0YWI7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9XG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7QUFxQk8sTUFBTSxjQUFOLE1BQWtCO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxXQUFXO0FBQUEsSUFDWCxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxNQUFNO0FBQUEsSUFDTixPQUFPO0FBQUEsSUFDUCxTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxRQUFvQixDQUFDO0FBQUEsSUFDckIsU0FBMEIsQ0FBQztBQUFBLElBQzNCO0FBQUEsSUFFUixZQUFZLFFBQTJCO0FBQ3JDLFdBQUssU0FBUztBQUNkLFlBQU0sTUFBTSxPQUFPLFdBQVcsSUFBSTtBQUNsQyxVQUFJLENBQUMsS0FBSztBQUNSLGNBQU0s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
