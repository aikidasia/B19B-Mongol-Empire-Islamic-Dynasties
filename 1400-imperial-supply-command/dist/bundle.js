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
  var SoundEngine = class {
    audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: "imperial_supply_muted"
    });
    bgmLoaded = false;
    bgmStarted = false;
    async initOnGesture() {
      this.audio.unlock();
      if (!this.bgmLoaded) {
        this.bgmLoaded = true;
        try {
          await this.audio.load({ bgm: "assets/audio/bgm_imperial.mp3" });
        } catch {
        }
      }
      if (!this.bgmStarted && !this.audio.isMuted()) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 600 });
      }
    }
    toggleMute() {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      if (!muted && this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 400 });
      }
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    getNodes() {
      if (this.audio.isMuted()) return null;
      const ctx = this.audio.context;
      const out = this.audio.sfxGain;
      if (!ctx || !out) return null;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {
        });
      }
      return { ctx, out };
    }
    /** Crisp parchment rustle for switching tabs or opening scrolls */
    playTabSwitch() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      const dur = 0.14;
      const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin(i / data.length * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.4;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(950, now + dur);
      filter.Q.value = 1.6;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      src.start(now);
    }
    /** Metallic coin clink for treasury upgrades and trade */
    playCoinClink() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      const freqs = [1568, 2349, 3136];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.025);
        g.gain.setValueAtTime(0.14 / (idx + 1), now + idx * 0.025);
        g.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.025 + 0.24);
        osc.connect(g);
        g.connect(out);
        osc.start(now + idx * 0.025);
        osc.stop(now + idx * 0.025 + 0.26);
      });
    }
    /** Tactile wax seal stamp thud for signing treaties & advancing seasons */
    playWaxSeal() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      g.gain.setValueAtTime(0.42, now);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.16);
      osc.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.18);
      const click = ctx.createOscillator();
      const cg = ctx.createGain();
      click.type = "triangle";
      click.frequency.setValueAtTime(640, now + 0.02);
      click.frequency.exponentialRampToValueAtTime(220, now + 0.07);
      cg.gain.setValueAtTime(0.14, now + 0.02);
      cg.gain.exponentialRampToValueAtTime(1e-3, now + 0.08);
      click.connect(cg);
      cg.connect(out);
      click.start(now + 0.02);
      click.stop(now + 0.09);
    }
    /** Warm brass horn chord for era transitions and victory */
    playEraHorn() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      const notes = [220, 329.63, 440];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(750, now + i * 0.06);
        filter.frequency.linearRampToValueAtTime(1350, now + i * 0.06 + 0.25);
        filter.frequency.exponentialRampToValueAtTime(520, now + 0.85);
        g.gain.setValueAtTime(1e-3, now + i * 0.06);
        g.gain.linearRampToValueAtTime(0.12, now + i * 0.06 + 0.14);
        g.gain.exponentialRampToValueAtTime(1e-3, now + 0.95);
        osc.connect(filter);
        filter.connect(g);
        g.connect(out);
        osc.start(now + i * 0.06);
        osc.stop(now + 0.98);
      });
    }
    /** Resonant bronze bell chime for weather alerts and concept pop-ups */
    playWeatherAlert() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      [523.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.13 / (i + 1), now);
        g.gain.exponentialRampToValueAtTime(1e-3, now + 0.65);
        osc.connect(g);
        g.connect(out);
        osc.start(now);
        osc.stop(now + 0.68);
      });
    }
    /** Soft grain pour for food shipments */
    playGrainPour() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      const dur = 0.22;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.sin(i / d.length * Math.PI) * 0.35;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = "highpass";
      filt.frequency.value = 1800;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.01, now + dur);
      src.connect(filt);
      filt.connect(g);
      g.connect(out);
      src.start(now);
    }
    playError() {
      const nodes = this.getNodes();
      if (!nodes) return;
      const { ctx, out } = nodes;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(135, now + 0.12);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.13);
      osc.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  };

  // src/mapRenderer.ts
  var CampaignMapRenderer = class {
    canvas;
    ctx;
    parchmentImg;
    parchmentLoaded = false;
    animTime = 0;
    width = 800;
    height = 500;
    dpr = 1;
    particles = [];
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not initialize 2D map context");
      this.ctx = ctx;
      this.parchmentImg = new Image();
      this.parchmentImg.onload = () => {
        this.parchmentLoaded = true;
      };
      this.parchmentImg.src = "assets/parchment_bg.png";
      for (let i = 0; i < 60; i++) {
        this.particles.push({
          x: Math.random(),
          y: Math.random(),
          speed: 0.25 + Math.random() * 0.45,
          size: 1.5 + Math.random() * 2.5
        });
      }
      this.resize();
    }
    resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      this.width = Math.max(300, Math.floor(rect.width));
      this.height = Math.max(220, Math.floor(rect.height));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    mapX(nx) {
      const padX = Math.max(46, this.width * 0.08);
      return padX + nx * (this.width - padX * 2);
    }
    mapY(ny) {
      const padTop = Math.max(66, this.height * 0.14);
      const padBot = Math.max(48, this.height * 0.11);
      return padTop + ny * (this.height - padTop - padBot);
    }
    /** Hit-test click/tap on regions first, then supply routes */
    hitTest(clientX, clientY, state) {
      const rect = this.canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      for (const r of state.regions) {
        const rx = this.mapX(r.x);
        const ry = this.mapY(r.y);
        const dist = Math.hypot(px - rx, py - ry);
        if (dist <= 34) {
          return { regionId: r.id, routeId: null };
        }
      }
      let bestRoute = null;
      let bestDist = 18;
      for (const route of state.routes) {
        const a = state.regions.find((r) => r.id === route.from);
        const b = state.regions.find((r) => r.id === route.to);
        if (!a || !b) continue;
        const d = this.distToSegment(
          px,
          py,
          this.mapX(a.x),
          this.mapY(a.y),
          this.mapX(b.x),
          this.mapY(b.y)
        );
        if (d < bestDist) {
          bestDist = d;
          bestRoute = route.id;
        }
      }
      return { regionId: null, routeId: bestRoute };
    }
    distToSegment(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const lenSq = dx * dx + dy * dy;
      if (lenSq === 0) return Math.hypot(px - x1, py - y1);
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    }
    render(state, dt) {
      this.animTime += dt;
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.clearRect(0, 0, w, h);
      if (this.parchmentLoaded) {
        ctx.drawImage(this.parchmentImg, 0, 0, w, h);
      } else {
        ctx.fillStyle = "#ead8b5";
        ctx.fillRect(0, 0, w, h);
      }
      if (state.season === "monsoon") {
        ctx.fillStyle = "rgba(38, 72, 102, 0.14)";
        ctx.fillRect(0, 0, w, h);
      } else if (state.season === "winter") {
        ctx.fillStyle = "rgba(205, 224, 240, 0.22)";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = "rgba(218, 178, 96, 0.07)";
        ctx.fillRect(0, 0, w, h);
      }
      this.drawCartographicFrame(ctx, w, h);
      this.drawGeography(ctx, state);
      for (const route of state.routes) {
        this.drawRoute(ctx, route, state);
      }
      for (const region of state.regions) {
        this.drawRegion(ctx, region, state);
      }
      this.drawWeatherParticles(ctx, state, dt);
    }
    drawCartographicFrame(ctx, w, h) {
      ctx.save();
      ctx.strokeStyle = "rgba(92, 68, 42, 0.11)";
      ctx.lineWidth = 1;
      const step = 90;
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 12);
        ctx.lineTo(x, h - 12);
        ctx.stroke();
      }
      for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(12, y);
        ctx.lineTo(w - 12, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(74, 52, 31, 0.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.strokeStyle = "rgba(176, 130, 45, 0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(13, 13, w - 26, h - 26);
      const cx = w - 48;
      const cy = h - 46;
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(74, 52, 31, 0.45)";
      ctx.fillStyle = "rgba(74, 52, 31, 0.35)";
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, -24);
        ctx.lineTo(4, -5);
        ctx.lineTo(0, 0);
        ctx.lineTo(-4, -5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.font = "bold 10px Spectral, serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(74, 52, 31, 0.72)";
      ctx.fillText("N", 0, -26);
      ctx.restore();
    }
    drawGeography(ctx, state) {
      const w = this.width;
      const h = this.height;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.14, h);
      ctx.bezierCurveTo(w * 0.3, h * 0.79, w * 0.62, h * 0.85, w * 0.92, h * 0.74);
      ctx.lineTo(w, h * 0.78);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = state.season === "monsoon" ? "rgba(37, 82, 118, 0.36)" : "rgba(56, 108, 146, 0.28)";
      ctx.fill();
      ctx.strokeStyle = "rgba(40, 82, 115, 0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(40, 82, 115, 0.28)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 5; i++) {
        const wx = w * (0.28 + i * 0.13);
        const wy = h * (0.89 + i % 2 * 0.03);
        ctx.beginPath();
        ctx.moveTo(wx - 16, wy);
        ctx.quadraticCurveTo(wx - 8, wy - 4, wx, wy);
        ctx.quadraticCurveTo(wx + 8, wy + 4, wx + 16, wy);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(this.mapX(0.92), this.mapY(0.28));
      ctx.bezierCurveTo(
        this.mapX(0.72),
        this.mapY(0.42),
        this.mapX(0.55),
        this.mapY(0.46),
        this.mapX(0.47),
        this.mapY(0.48)
      );
      ctx.bezierCurveTo(
        this.mapX(0.38),
        this.mapY(0.55),
        this.mapX(0.32),
        this.mapY(0.62),
        this.mapX(0.24),
        this.mapY(0.84)
      );
      ctx.strokeStyle = state.season === "monsoon" ? "rgba(32, 92, 148, 0.72)" : "rgba(54, 112, 158, 0.55)";
      ctx.lineWidth = state.season === "monsoon" ? 11 : 7;
      ctx.lineCap = "round";
      ctx.stroke();
      const mountainClusters = [
        { x: 0.14, y: 0.22 },
        { x: 0.19, y: 0.34 },
        { x: 0.29, y: 0.19 },
        { x: 0.36, y: 0.3 },
        { x: 0.68, y: 0.22 },
        { x: 0.85, y: 0.26 },
        { x: 0.87, y: 0.44 }
      ];
      for (const m of mountainClusters) {
        this.drawMountainPeak(ctx, this.mapX(m.x), this.mapY(m.y), state.season === "winter");
      }
      const trees = [
        { x: 0.44, y: 0.17 },
        { x: 0.61, y: 0.15 },
        { x: 0.41, y: 0.62 },
        { x: 0.58, y: 0.61 }
      ];
      ctx.strokeStyle = "rgba(52, 84, 48, 0.48)";
      ctx.lineWidth = 1.4;
      for (const t of trees) {
        const tx = this.mapX(t.x);
        const ty = this.mapY(t.y);
        ctx.beginPath();
        ctx.moveTo(tx - 6, ty + 5);
        ctx.lineTo(tx, ty - 7);
        ctx.lineTo(tx + 6, ty + 5);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawMountainPeak(ctx, x, y, snowy) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x - 18, y + 10);
      ctx.lineTo(x, y - 14);
      ctx.lineTo(x + 18, y + 10);
      ctx.closePath();
      ctx.fillStyle = snowy ? "rgba(232, 238, 244, 0.72)" : "rgba(130, 108, 84, 0.35)";
      ctx.fill();
      ctx.strokeStyle = "rgba(66, 48, 32, 0.62)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - 14);
      ctx.lineTo(x + 3, y + 10);
      ctx.strokeStyle = "rgba(66, 48, 32, 0.35)";
      ctx.stroke();
      ctx.restore();
    }
    drawRoute(ctx, route, state) {
      const a = state.regions.find((r) => r.id === route.from);
      const b = state.regions.find((r) => r.id === route.to);
      if (!a || !b) return;
      const x1 = this.mapX(a.x);
      const y1 = this.mapY(a.y);
      const x2 = this.mapX(b.x);
      const y2 = this.mapY(b.y);
      const isSelected = state.selectedRouteId === route.id;
      const color = route.status === "crit" ? "#c0312b" : route.status === "warn" ? "#c97a16" : "#267347";
      ctx.save();
      if (isSelected) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = "rgba(212, 166, 74, 0.65)";
        ctx.lineWidth = 11;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(54, 38, 24, 0.38)";
      ctx.lineWidth = 4 + route.upgradeLevel * 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6 + route.upgradeLevel * 0.8;
      ctx.setLineDash(route.terrain === "coastal" ? [6, 6] : [10, 7]);
      const flowSpeed = route.status === "crit" ? 14 : route.status === "warn" ? 24 : 38;
      ctx.lineDashOffset = -this.animTime * flowSpeed;
      ctx.stroke();
      ctx.setLineDash([]);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      ctx.fillStyle = isSelected ? "#271b11" : "rgba(248, 239, 220, 0.92)";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(mx - 24, my - 10, 48, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.font = "bold 10.5px Spectral, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isSelected ? "#f6dfa8" : "#231911";
      ctx.fillText(`${route.currentLoad}/${route.effectiveCapacity}`, mx, my);
      ctx.restore();
    }
    drawRegion(ctx, region, state) {
      const x = this.mapX(region.x);
      const y = this.mapY(region.y);
      const isSelected = state.selectedRegionId === region.id;
      const lowGrain = region.grain < 24;
      ctx.save();
      if (lowGrain) {
        const pulse = 24 + Math.sin(this.animTime * 5) * 4;
        ctx.beginPath();
        ctx.arc(x, y, pulse, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(192, 49, 43, 0.72)";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(212, 166, 74, 0.35)";
        ctx.fill();
        ctx.strokeStyle = "#d4a64a";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fillStyle = region.id === "valeria" ? "#8e2323" : "#2f2217";
      ctx.fill();
      ctx.strokeStyle = "#e0b457";
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.font = "15px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const icon = region.id === "valeria" ? "\u{1F451}" : region.terrain === "mountain" ? "\u26F0\uFE0F" : region.terrain === "coastal" ? "\u2693" : region.terrain === "river" ? "\u{1F33E}" : "\u{1F40E}";
      ctx.fillText(icon, x, y + 1);
      ctx.font = "bold 12.5px Spectral, serif";
      const labelW = Math.max(76, ctx.measureText(region.name).width + 16);
      ctx.fillStyle = isSelected ? "#271b11" : "rgba(249, 241, 224, 0.94)";
      ctx.strokeStyle = isSelected ? "#d4a64a" : "#7b5d38";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(x - labelW / 2, y + 21, labelW, 20, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isSelected ? "#f6dfa8" : "#231911";
      ctx.fillText(region.name, x, y + 31);
      const barW = 56;
      const barX = x - barW / 2;
      const barY = y + 44;
      const ratio = Math.max(0, Math.min(1, region.grain / region.maxGrain));
      ctx.fillStyle = "rgba(35, 25, 17, 0.72)";
      ctx.fillRect(barX, barY, barW, 5);
      ctx.fillStyle = ratio < 0.22 ? "#e04a42" : ratio < 0.45 ? "#e89b2d" : "#3cb86e";
      ctx.fillRect(barX, barY, barW * ratio, 5);
      ctx.restore();
    }
    drawWeatherParticles(ctx, state, dt) {
      if (state.season === "dry") return;
      ctx.save();
      for (const p of this.particles) {
        p.y += p.speed * dt * (state.season === "monsoon" ? 1.4 : 0.35);
        p.x += (state.season === "monsoon" ? -0.25 : 0.08) * dt;
        if (p.y > 1) {
          p.y = -0.02;
          p.x = Math.random();
        }
        if (p.x < 0) p.x += 1;
        if (p.x > 1) p.x -= 1;
        const px = p.x * this.width;
        const py = p.y * this.height;
        if (state.season === "monsoon") {
          ctx.strokeStyle = "rgba(38, 86, 130, 0.36)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - 6, py + 14);
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  };

  // src/data.ts
  var ERAS = [
    {
      index: 1,
      roman: "I",
      name: "Era I: River Valley Foundations",
      shortName: "River Valleys",
      startTurn: 1,
      endTurn: 3,
      summary: "Connect fertile river granaries to your capital and frontier outposts before the first seasonal floods arrive.",
      realWorldTitle: "Real-World Connection: Household & City Reserves",
      realWorldText: "Just like an ancient granary stores surplus harvest for lean months, modern families build emergency savings and cities maintain food and water reserves before storms strike.",
      demandMultiplier: 1
    },
    {
      index: 2,
      roman: "II",
      name: "Era II: Mountain & Road Networks",
      shortName: "Road Networks",
      startTurn: 4,
      endTurn: 6,
      summary: "Expanding garrisons raise food demand across steep mountain passes. Invest in paved roads and stone bridges to clear bottlenecks.",
      realWorldTitle: "Real-World Connection: Highways & Bottlenecks",
      realWorldText: "Upgrading a dirt mountain pass into a paved imperial road works just like widening a busy highway or rail line\u2014higher throughput prevents traffic jams and keeps goods affordable.",
      demandMultiplier: 1.12
    },
    {
      index: 3,
      roman: "III",
      name: "Era III: Monsoon & Maritime Trade",
      shortName: "Monsoon Trade",
      startTurn: 7,
      endTurn: 9,
      summary: "Seasonal monsoon winds reshape river crossings and coastal ports. Balance maritime tariffs with flood-proof river bridges.",
      realWorldTitle: "Real-World Connection: Seasonal Supply Chains",
      realWorldText: "Today\u2019s container ships and freight airlines still plan schedules around hurricane seasons, winter storms, and port congestion\u2014flexibility keeps shelves stocked year-round.",
      demandMultiplier: 1.24
    },
    {
      index: 4,
      roman: "IV",
      name: "Era IV: Continental Alliances",
      shortName: "Alliances",
      startTurn: 10,
      endTurn: 12,
      summary: "Border pressures peak across all four frontiers. Renew diplomatic treaties to prevent raids and keep supply corridors open.",
      realWorldTitle: "Real-World Connection: Trade Agreements & Cooperation",
      realWorldText: "Modern nations sign trade pacts and mutual-aid agreements so goods cross borders smoothly without costly tariffs or supply disruptions.",
      demandMultiplier: 1.35
    },
    {
      index: 5,
      roman: "V",
      name: "Era V: Grand Imperial Cohesion",
      shortName: "Grand Cohesion",
      startTurn: 13,
      endTurn: 15,
      summary: "Unite every theater\u2014granaries, paved corridors, and treaties\u2014through the final three seasons to secure a lasting Golden Age.",
      realWorldTitle: "Real-World Connection: Systems Thinking",
      realWorldText: "Real-world infrastructure, budgets, weather, and diplomacy never work in isolation. Strong communities succeed by coordinating all of them together.",
      demandMultiplier: 1.45
    }
  ];
  var SEASON_INFO = {
    dry: {
      name: "Dry Season",
      icon: "\u2600\uFE0F",
      desc: "Clear skies and firm roads. Plains and coastal lanes flow at full speed.",
      terrainMod: { plains: 1.15, mountain: 1, river: 1, coastal: 1.15 },
      demandMod: 0.95
    },
    monsoon: {
      name: "Monsoon Floods",
      icon: "\u{1F327}\uFE0F",
      desc: "Heavy rains swell rivers (-25% unbridged river flow) and muddy plains, while river deltas harvest extra grain.",
      terrainMod: { plains: 0.85, mountain: 0.85, river: 0.72, coastal: 0.9 },
      demandMod: 1
    },
    winter: {
      name: "Winter Freeze",
      icon: "\u2744\uFE0F",
      desc: "Snow clogs mountain passes (-45% mountain throughput) and provinces burn +20% extra grain to stay warm.",
      terrainMod: { plains: 0.9, mountain: 0.55, river: 0.85, coastal: 0.85 },
      demandMod: 1.2
    }
  };
  function createInitialRegions() {
    return [
      {
        id: "valeria",
        name: "Valeria",
        title: "Imperial Capital",
        terrain: "river",
        x: 0.48,
        y: 0.46,
        grain: 95,
        maxGrain: 160,
        grainProd: 42,
        grainDemand: 32,
        goldIncome: 52,
        upkeep: 18,
        granaryLevel: 1,
        garrisonLevel: 1,
        stability: 88,
        description: "Heart of the empire along the Grand River. Stores central grain reserves and coordinates convoys."
      },
      {
        id: "delta",
        name: "Saffron Delta",
        title: "Breadbasket Valley",
        terrain: "river",
        x: 0.25,
        y: 0.62,
        grain: 110,
        maxGrain: 170,
        grainProd: 64,
        grainDemand: 24,
        goldIncome: 34,
        upkeep: 12,
        granaryLevel: 1,
        garrisonLevel: 1,
        stability: 85,
        description: "Lush floodplains that grow the empire\u2019s largest harvests\u2014especially during Monsoon rains."
      },
      {
        id: "highpass",
        name: "Ironcrest Pass",
        title: "Mountain Fortress",
        terrain: "mountain",
        x: 0.24,
        y: 0.25,
        grain: 42,
        maxGrain: 120,
        grainProd: 16,
        grainDemand: 34,
        goldIncome: 28,
        upkeep: 20,
        granaryLevel: 0,
        garrisonLevel: 1,
        stability: 72,
        description: "Guards the steep western cliffs. Relies heavily on food convoys before Winter Freeze arrives."
      },
      {
        id: "steppe",
        name: "Amber Steppe",
        title: "Northern Frontier",
        terrain: "plains",
        x: 0.54,
        y: 0.18,
        grain: 52,
        maxGrain: 125,
        grainProd: 28,
        grainDemand: 32,
        goldIncome: 30,
        upkeep: 16,
        granaryLevel: 0,
        garrisonLevel: 1,
        stability: 74,
        description: "Wide open grasslands bordering the Steppe Clans. Needs paved roads and peace pacts."
      },
      {
        id: "citadel",
        name: "Dawn Citadel",
        title: "Eastern Bastion",
        terrain: "mountain",
        x: 0.79,
        y: 0.35,
        grain: 48,
        maxGrain: 120,
        grainProd: 22,
        grainDemand: 36,
        goldIncome: 36,
        upkeep: 22,
        granaryLevel: 0,
        garrisonLevel: 1,
        stability: 73,
        description: "Highland watchtower overlooking the eastern river gorge. High garrison upkeep and grain demand."
      },
      {
        id: "portus",
        name: "Azure Port",
        title: "Maritime Hub",
        terrain: "coastal",
        x: 0.73,
        y: 0.65,
        grain: 68,
        maxGrain: 145,
        grainProd: 30,
        grainDemand: 28,
        goldIncome: 62,
        upkeep: 18,
        granaryLevel: 1,
        garrisonLevel: 1,
        stability: 84,
        description: "Bustling harbor earning rich maritime tariffs and shipping grain along the southern coast."
      }
    ];
  }
  function createInitialRoutes() {
    return [
      {
        id: "r_delta_valeria",
        from: "delta",
        to: "valeria",
        name: "Grand River Bargeway",
        terrain: "river",
        baseCapacity: 65,
        upgradeLevel: 0,
        effectiveCapacity: 65,
        currentLoad: 40,
        attritionRate: 0,
        status: "ok"
      },
      {
        id: "r_valeria_highpass",
        from: "valeria",
        to: "highpass",
        name: "Ironcrest Mountain Switchback",
        terrain: "mountain",
        baseCapacity: 42,
        upgradeLevel: 0,
        effectiveCapacity: 42,
        currentLoad: 36,
        attritionRate: 0.05,
        status: "warn"
      },
      {
        id: "r_delta_highpass",
        from: "delta",
        to: "highpass",
        name: "Westridge Foothill Trail",
        terrain: "mountain",
        baseCapacity: 38,
        upgradeLevel: 0,
        effectiveCapacity: 38,
        currentLoad: 28,
        attritionRate: 0,
        status: "ok"
      },
      {
        id: "r_valeria_steppe",
        from: "valeria",
        to: "steppe",
        name: "Northern Imperial Causeway",
        terrain: "plains",
        baseCapacity: 58,
        upgradeLevel: 0,
        effectiveCapacity: 58,
        currentLoad: 32,
        attritionRate: 0,
        status: "ok"
      },
      {
        id: "r_steppe_citadel",
        from: "steppe",
        to: "citadel",
        name: "Highland Watch Road",
        terrain: "mountain",
        baseCapacity: 40,
        upgradeLevel: 0,
        effectiveCapacity: 40,
        currentLoad: 34,
        attritionRate: 0.04,
        status: "warn"
      },
      {
        id: "r_valeria_citadel",
        from: "valeria",
        to: "citadel",
        name: "Eastwater Crossing",
        terrain: "river",
        baseCapacity: 54,
        upgradeLevel: 0,
        effectiveCapacity: 54,
        currentLoad: 36,
        attritionRate: 0,
        status: "ok"
      },
      {
        id: "r_valeria_portus",
        from: "valeria",
        to: "portus",
        name: "Crown Trade Highway",
        terrain: "plains",
        baseCapacity: 64,
        upgradeLevel: 0,
        effectiveCapacity: 64,
        currentLoad: 34,
        attritionRate: 0,
        status: "ok"
      },
      {
        id: "r_delta_portus",
        from: "delta",
        to: "portus",
        name: "Southern Coastal Sea-Lane",
        terrain: "coastal",
        baseCapacity: 68,
        upgradeLevel: 0,
        effectiveCapacity: 68,
        currentLoad: 30,
        attritionRate: 0,
        status: "ok"
      }
    ];
  }
  function createInitialFactions() {
    return [
      {
        id: "steppe_clans",
        name: "Northern Steppe Clans",
        borderRegionId: "steppe",
        routeId: "r_valeria_steppe",
        trust: 56,
        description: "Swift horsemen patrolling the northern plains. Peaceful treaties protect caravans from raids.",
        activeTreaty: null
      },
      {
        id: "mountain_guilds",
        name: "Western Mountain Guilds",
        borderRegionId: "highpass",
        routeId: "r_valeria_highpass",
        trust: 62,
        description: "Master stone-masons who maintain alpine tunnels and trade iron for valley grain.",
        activeTreaty: { type: "non_aggression", turnsRemaining: 2 }
      },
      {
        id: "maritime_league",
        name: "Southern Maritime League",
        borderRegionId: "portus",
        routeId: "r_delta_portus",
        trust: 68,
        description: "Merchant captains who boost harbor tariffs and sail around inland floods.",
        activeTreaty: { type: "trade_pact", turnsRemaining: 3 }
      },
      {
        id: "river_duchy",
        name: "Eastern River Duchy",
        borderRegionId: "citadel",
        routeId: "r_valeria_citadel",
        trust: 54,
        description: "Fortified river lords guarding the eastern gorge. Value mutual defense and steady trade.",
        activeTreaty: null
      }
    ];
  }
  var TREATY_CONFIG = {
    trade_pact: {
      name: "Trade Pact",
      costGold: 30,
      costGrain: 0,
      duration: 4,
      goldPerTurn: 18,
      routeBonus: 0.15,
      cohesionBonus: 1,
      shortEffect: "+18g/season, +15% route throughput",
      tradeoff: "Costs 30g upfront to establish customs houses, then pays steady tariff income."
    },
    non_aggression: {
      name: "Non-Aggression",
      costGold: 20,
      costGrain: 0,
      duration: 4,
      goldPerTurn: 0,
      routeBonus: 0.1,
      cohesionBonus: 2,
      shortEffect: "Prevents border raids, +2 Cohesion/season",
      tradeoff: "Affordable peace guarantee that keeps supply convoys safe without heavy upkeep."
    },
    mutual_defense: {
      name: "Mutual Defense",
      costGold: 45,
      costGrain: 0,
      duration: 5,
      goldPerTurn: -6,
      routeBonus: 0.25,
      cohesionBonus: 4,
      shortEffect: "+25% route safety, +4 Cohesion/season",
      tradeoff: "Strongest stability boost, but requires 6g/season in joint patrol upkeep."
    },
    grain_aid: {
      name: "Grain Aid Pact",
      costGold: 0,
      costGrain: 35,
      duration: 4,
      goldPerTurn: 10,
      routeBonus: 0.2,
      cohesionBonus: 3,
      shortEffect: "Share 35 grain \u2192 +20% flow & +3 Cohesion",
      tradeoff: "Uses surplus grain instead of gold to win lasting trust and open mountain/river lanes."
    }
  };
  var VOCABULARY = {
    logistics: {
      term: "Logistics",
      definition: "The planning and movement of food, supplies, and people from where they are produced to where they are needed.",
      example: "Real life: Delivering fresh groceries from farms to neighborhood stores every week."
    },
    throughput: {
      term: "Throughput",
      definition: "The maximum amount of supplies that can safely travel along a road, river, or sea-lane in one season.",
      example: "Real life: How many delivery trucks can cross a bridge in one hour without a traffic jam."
    },
    attrition: {
      term: "Attrition",
      definition: "The gradual loss of supplies during a trip because of rough terrain, storms, or overloaded roads.",
      example: "Real life: Spoiled produce when a shipment gets delayed by a blizzard."
    },
    tariff: {
      term: "Tariff",
      definition: "A fee or tax collected on goods passing through a port or border trade route.",
      example: "Real life: Port fees that help fund harbor maintenance and public services."
    },
    cohesion: {
      term: "Imperial Cohesion",
      definition: "How united, well-fed, and stable the whole empire is. Keep Cohesion above 0% across all five eras to win!",
      example: "Real life: Community trust when schools, roads, and emergency services all work reliably."
    },
    bottleneck: {
      term: "Bottleneck",
      definition: "A narrow or damaged route where demand is higher than capacity, slowing everything down.",
      example: "Real life: A four-lane highway narrowing to one lane during road construction."
    },
    granary: {
      term: "Granary",
      definition: "A protected storehouse that keeps extra grain dry and safe for winter or drought seasons.",
      example: "Real life: A pantry at home or a city\u2019s emergency food bank."
    },
    upkeep: {
      term: "Upkeep",
      definition: "The regular gold cost paid each season to maintain roads, garrisons, and public buildings.",
      example: "Real life: Monthly utility bills and home repairs."
    },
    monsoon: {
      term: "Monsoon",
      definition: "A predictable seasonal wind that brings heavy rains\u2014great for river farming, but tough on unbridged roads.",
      example: "Real life: Seasonal rainy periods that farmers rely on to fill reservoirs."
    },
    treaty: {
      term: "Treaty",
      definition: "A formal written agreement between two powers to trade, keep peace, or help each other.",
      example: "Real life: International trade and climate agreements signed between countries."
    },
    infrastructure: {
      term: "Infrastructure",
      definition: "Physical structures like paved roads, stone bridges, ports, and granaries that help an empire run smoothly.",
      example: "Real life: Bridges, water pipes, power grids, and railways."
    },
    reserve: {
      term: "Reserve",
      definition: "Extra food or gold saved during good times so you are ready for sudden emergencies.",
      example: "Real life: Saving part of an allowance or paycheck for a rainy day."
    }
  };
  var TUTORIAL_STEPS = [
    {
      step: 1,
      title: "Step 1 of 3 \u2014 Campaign Map & Supply Lines",
      body: "Tap any province or dashed route on the map to inspect its Grain, Terrain, and Throughput. Green pips mean smooth delivery; amber or red means a bottleneck needs an upgrade!",
      targetPanel: "map"
    },
    {
      step: 2,
      title: "Step 2 of 3 \u2014 Granary & Treasury Ledger",
      body: "Switch to the Granary & Treasury tab to compare every province\u2019s food surplus and upkeep. Send grain from Saffron Delta to hungry mountain forts, or build Granaries.",
      targetPanel: "ledger"
    },
    {
      step: 3,
      title: "Step 3 of 3 \u2014 Treaties & Advancing Seasons",
      body: "Visit the Diplomatic Table to seal treaties that protect your borders and boost income. When ready, press \u201CAdvance Season\u201D to progress through all Five Eras!",
      targetPanel: "diplomacy"
    }
  ];
  var CONCEPT_POPUPS = {
    monsoon: {
      id: "monsoon",
      ribbon: "Seasonal Weather Alert",
      title: "\u{1F327}\uFE0F Monsoon Floods Have Arrived!",
      bodyHtml: "Heavy seasonal rains swell your rivers. Unbridged river crossings lose <strong>28% throughput</strong>, and muddy plains slow convoys\u2014but <strong>Saffron Delta</strong> produces bonus harvest grain!",
      realWorldHtml: "<strong>Real-World Link:</strong> Just like ancient engineers built stone arch bridges to keep trade moving during floods, modern cities build elevated highways and flood barriers."
    },
    winter: {
      id: "winter",
      ribbon: "Seasonal Weather Alert",
      title: "\u2744\uFE0F Winter Freeze Grips the Mountains!",
      bodyHtml: "Snowdrifts cut mountain pass capacity by <strong>45%</strong> while every province burns <strong>+20% extra grain</strong> for warmth. Send grain early or upgrade mountain roads to avoid shortages!",
      realWorldHtml: "<strong>Real-World Link:</strong> Heating bills and food logistics both spike in winter\u2014stocking reserves ahead of time prevents costly emergency shortages."
    },
    bottleneck: {
      id: "bottleneck",
      ribbon: "Logistics Advisory",
      title: "\u26A0\uFE0F Mountain Pass Bottleneck Detected",
      bodyHtml: "One of your supply routes is carrying more demand than its terrain can handle, causing <strong>attrition</strong> (lost supplies). Tap the red route on the Campaign Map to upgrade it, or sign a treaty to ease border strain.",
      realWorldHtml: "<strong>Real-World Link:</strong> Supply bottlenecks happen whenever one narrow link\u2014like a crowded port or mountain tunnel\u2014cannot keep up with demand."
    },
    treaty_expired: {
      id: "treaty_expired",
      ribbon: "Diplomatic Dispatch",
      title: "\u{1F4DC} A Diplomatic Treaty Has Expired",
      bodyHtml: "One of your neighboring powers no longer has an active treaty. Without an agreement, border supply routes lose their safety bonus and trust slowly fades. Visit the <strong>Diplomatic Table</strong> to renew or choose a new pact.",
      realWorldHtml: "<strong>Real-World Link:</strong> Trade agreements and contracts have renewal dates so partners can renegotiate fair terms as conditions change."
    }
  };

  // src/simulation.ts
  var SEASON_ORDER = ["dry", "monsoon", "winter"];
  var ImperialSimulation = class {
    state;
    constructor() {
      this.state = this.buildFreshState();
      this.recalculateNetwork();
    }
    buildFreshState() {
      return {
        screen: "title",
        activePanel: "map",
        turn: 1,
        maxTurns: 15,
        era: 1,
        season: "dry",
        cohesion: 80,
        gold: 220,
        score: 0,
        victory: false,
        selectedRegionId: "valeria",
        selectedRouteId: null,
        regions: createInitialRegions(),
        routes: createInitialRoutes(),
        factions: createInitialFactions(),
        seenConcepts: [],
        pendingPopups: [],
        tutorialActive: false,
        tutorialStep: 0,
        lastTurnSummary: "Era I begins. Inspect your supply routes and prepare reserves.",
        shipmentsSent: 0,
        upgradesBuilt: 0,
        treatiesSigned: 0
      };
    }
    startNewCampaign(withTutorial) {
      this.state = this.buildFreshState();
      this.state.screen = "playing";
      this.state.tutorialActive = withTutorial;
      this.state.tutorialStep = 0;
      this.recalculateNetwork();
    }
    getCurrentEra() {
      return ERAS[Math.min(ERAS.length - 1, Math.max(0, this.state.era - 1))];
    }
    getRegion(id) {
      return this.state.regions.find((r) => r.id === id);
    }
    getRoute(id) {
      return this.state.routes.find((r) => r.id === id);
    }
    getTotalGrain() {
      return Math.round(this.state.regions.reduce((sum, r) => sum + r.grain, 0));
    }
    getProjectedNetGold() {
      let net = 0;
      for (const r of this.state.regions) {
        net += r.goldIncome - r.upkeep;
      }
      for (const f of this.state.factions) {
        if (f.activeTreaty) {
          net += TREATY_CONFIG[f.activeTreaty.type].goldPerTurn;
        }
      }
      return Math.round(net);
    }
    getRegionSeasonDelta(region) {
      const eraCfg = this.getCurrentEra();
      const seasonCfg = SEASON_INFO[this.state.season];
      let prod = region.grainProd;
      if (this.state.season === "monsoon" && region.terrain === "river") {
        prod = Math.round(prod * 1.25);
      }
      if (this.state.season === "winter") {
        prod = Math.round(prod * 0.85);
      }
      prod += region.granaryLevel * 6;
      const demand = Math.round(region.grainDemand * eraCfg.demandMultiplier * seasonCfg.demandMod);
      return { prod, demand, net: prod - demand };
    }
    recalculateNetwork() {
      const seasonCfg = SEASON_INFO[this.state.season];
      const eraCfg = this.getCurrentEra();
      for (const route of this.state.routes) {
        let weatherMult = seasonCfg.terrainMod[route.terrain] ?? 1;
        if (route.terrain === "river" && this.state.season === "monsoon" && route.upgradeLevel >= 1) {
          weatherMult = Math.min(1, weatherMult + 0.22);
        }
        if (route.terrain === "mountain" && this.state.season === "winter" && route.upgradeLevel >= 1) {
          weatherMult = Math.min(0.95, weatherMult + 0.22);
        }
        let treatyBonus = 1;
        const faction = this.state.factions.find((f) => f.routeId === route.id);
        if (faction?.activeTreaty) {
          treatyBonus += TREATY_CONFIG[faction.activeTreaty.type].routeBonus;
        } else if (faction && faction.trust < 45) {
          treatyBonus -= 0.15;
        }
        const upgradeMult = 1 + route.upgradeLevel * 0.45;
        route.effectiveCapacity = Math.max(
          15,
          Math.round(route.baseCapacity * upgradeMult * weatherMult * treatyBonus)
        );
        const fromR = this.getRegion(route.from);
        const toR = this.getRegion(route.to);
        const combinedDemand = ((fromR?.grainDemand ?? 25) + (toR?.grainDemand ?? 25)) * 0.56 * eraCfg.demandMultiplier * seasonCfg.demandMod;
        route.currentLoad = Math.round(combinedDemand);
        const ratio = route.currentLoad / route.effectiveCapacity;
        if (ratio >= 0.96) {
          route.status = "crit";
          route.attritionRate = Math.min(0.4, (ratio - 0.85) * 0.45);
        } else if (ratio >= 0.78) {
          route.status = "warn";
          route.attritionRate = Math.max(0.04, (ratio - 0.78) * 0.25);
        } else {
          route.status = "ok";
          route.attritionRate = 0;
        }
      }
    }
    /** Find best route attrition between two regions (direct or 2-hop via Valeria) */
    estimateShipment(fromId, toId, amount) {
      const costGold = amount <= 20 ? 15 : amount <= 40 ? 25 : 35;
      const direct = this.state.routes.find(
        (r) => r.from === fromId && r.to === toId || r.from === toId && r.to === fromId
      );
      let lossRate = 0.08;
      let routeName = "Imperial Relay via Valeria";
      if (direct) {
        lossRate = direct.attritionRate;
        routeName = direct.name;
      } else {
        const hop1 = this.state.routes.find(
          (r) => r.from === fromId && r.to === "valeria" || r.from === "valeria" && r.to === fromId
        );
        const hop2 = this.state.routes.find(
          (r) => r.from === toId && r.to === "valeria" || r.from === "valeria" && r.to === toId
        );
        lossRate = Math.min(0.42, (hop1?.attritionRate ?? 0.06) + (hop2?.attritionRate ?? 0.06) + 0.04);
      }
      const attritionLost = Math.round(amount * lossRate);
      const delivered = Math.max(5, amount - attritionLost);
      return { costGold, delivered, attritionLost, routeName };
    }
    sendGrainShipment(fromId, toId, amount) {
      if (fromId === toId) return { ok: false, message: "Choose two different provinces." };
      const fromR = this.getRegion(fromId);
      const toR = this.getRegion(toId);
      if (!fromR || !toR) return { ok: false, message: "Province not found." };
      const est = this.estimateShipment(fromId, toId, amount);
      if (this.state.gold < est.costGold) {
        return { ok: false, message: `Need ${est.costGold}g in Treasury to hire convoy wagons.` };
      }
      if (fromR.grain < amount) {
        return { ok: false, message: `${fromR.name} only has ${Math.round(fromR.grain)} grain available.` };
      }
      this.state.gold -= est.costGold;
      fromR.grain -= amount;
      toR.grain = Math.min(toR.maxGrain, toR.grain + est.delivered);
      this.state.shipmentsSent += 1;
      this.state.score += 15;
      const lossNote = est.attritionLost > 0 ? ` (${est.attritionLost} lost to route attrition)` : " (zero attrition!)";
      return {
        ok: true,
        message: `Delivered ${est.delivered} grain to ${toR.name}${lossNote}.`
      };
    }
    upgradeGranary(regionId) {
      const region = this.getRegion(regionId);
      if (!region) return { ok: false, message: "Province not found." };
      if (region.granaryLevel >= 3) {
        return { ok: false, message: `${region.name} Granary is already at Grand Tier.` };
      }
      const cost = 55 + region.granaryLevel * 30;
      if (this.state.gold < cost) {
        return { ok: false, message: `Need ${cost}g to expand ${region.name}\u2019s Granary.` };
      }
      this.state.gold -= cost;
      region.granaryLevel += 1;
      region.maxGrain += 45;
      region.stability = Math.min(100, region.stability + 6);
      this.state.upgradesBuilt += 1;
      this.state.score += 40;
      return {
        ok: true,
        message: `Expanded ${region.name} Granary to Tier ${region.granaryLevel} (+6 grain/season, +45 capacity).`
      };
    }
    upgradeRoute(routeId) {
      const route = this.getRoute(routeId);
      if (!route) return { ok: false, message: "Route not found." };
      if (route.upgradeLevel >= 2) {
        return { ok: false, message: `${route.name} is already fully engineered!` };
      }
      const cost = route.upgradeLevel === 0 ? 60 : 90;
      if (this.state.gold < cost) {
        return { ok: false, message: `Need ${cost}g to upgrade ${route.name}.` };
      }
      this.state.gold -= cost;
      route.upgradeLevel += 1;
      this.state.upgradesBuilt += 1;
      this.state.score += 50;
      this.recalculateNetwork();
      const label = route.terrain === "river" ? "Stone Arch Bridge" : route.terrain === "mountain" ? "Reinforced Mountain Road" : route.terrain === "coastal" ? "Harbor Beacon & Fleet" : "Paved Imperial Highway";
      return {
        ok: true,
        message: `Built ${label} on ${route.name}! Capacity is now ${route.effectiveCapacity}.`
      };
    }
    signTreaty(factionId, type) {
      const faction = this.state.factions.find((f) => f.id === factionId);
      if (!faction) return { ok: false, message: "Faction not found." };
      const cfg = TREATY_CONFIG[type];
      if (this.state.gold < cfg.costGold) {
        return { ok: false, message: `Need ${cfg.costGold}g to seal ${cfg.name}.` };
      }
      if (cfg.costGrain > 0) {
        const capital = this.getRegion("valeria");
        const delta = this.getRegion("delta");
        const donor = capital && capital.grain >= cfg.costGrain ? capital : delta;
        if (!donor || donor.grain < cfg.costGrain) {
          return { ok: false, message: `Need ${cfg.costGrain} grain in Valeria or Saffron Delta for Grain Aid.` };
        }
        donor.grain -= cfg.costGrain;
      }
      this.state.gold -= cfg.costGold;
      faction.activeTreaty = { type, turnsRemaining: cfg.duration };
      faction.trust = Math.min(100, faction.trust + 16);
      this.state.treatiesSigned += 1;
      this.state.score += 35;
      this.recalculateNetwork();
      return {
        ok: true,
        message: `Sealed ${cfg.name} with ${faction.name} for ${cfg.duration} seasons!`
      };
    }
    cancelTreaty(factionId) {
      const faction = this.state.factions.find((f) => f.id === factionId);
      if (!faction || !faction.activeTreaty) return { ok: false, message: "No active treaty." };
      faction.activeTreaty = null;
      faction.trust = Math.max(15, faction.trust - 12);
      this.recalculateNetwork();
      return { ok: true, message: `Ended treaty with ${faction.name}.` };
    }
    queueConceptOnce(conceptId, customPopup) {
      if (this.state.seenConcepts.includes(conceptId)) return;
      const popup = customPopup ?? CONCEPT_POPUPS[conceptId];
      if (!popup) return;
      this.state.seenConcepts.push(conceptId);
      this.state.pendingPopups.push(popup);
    }
    /** Advance one season, resolve supply flow, food, treasury, treaties, and era transitions */
    advanceSeason() {
      if (this.state.screen !== "playing") {
        return { eraChanged: false, weatherChanged: false, gameEnded: false };
      }
      this.recalculateNetwork();
      for (const route of this.state.routes) {
        const a = this.getRegion(route.from);
        const b = this.getRegion(route.to);
        if (!a || !b) continue;
        const diff = a.grain - b.grain;
        if (Math.abs(diff) > 18) {
          const transfer = Math.min(Math.abs(diff) * 0.28, route.effectiveCapacity * 0.35);
          const delivered = transfer * (1 - route.attritionRate);
          if (diff > 0) {
            a.grain -= transfer;
            b.grain = Math.min(b.maxGrain, b.grain + delivered);
          } else {
            b.grain -= transfer;
            a.grain = Math.min(a.maxGrain, a.grain + delivered);
          }
        }
      }
      let starvedRegions = 0;
      let healthyRegions = 0;
      let netGold = 0;
      for (const r of this.state.regions) {
        const { net } = this.getRegionSeasonDelta(r);
        r.grain = Math.max(0, Math.min(r.maxGrain, r.grain + net));
        netGold += r.goldIncome - r.upkeep;
        if (r.grain < 8) {
          starvedRegions += 1;
          r.stability = Math.max(15, r.stability - 14);
        } else if (r.grain >= 30) {
          healthyRegions += 1;
          r.stability = Math.min(100, r.stability + 4);
        }
      }
      let treatyCohesion = 0;
      let treatyExpiredThisTurn = false;
      let borderUnrest = 0;
      for (const f of this.state.factions) {
        if (f.activeTreaty) {
          const cfg = TREATY_CONFIG[f.activeTreaty.type];
          netGold += cfg.goldPerTurn;
          treatyCohesion += cfg.cohesionBonus;
          f.trust = Math.min(100, f.trust + 3);
          f.activeTreaty.turnsRemaining -= 1;
          if (f.activeTreaty.turnsRemaining <= 0) {
            f.activeTreaty = null;
            treatyExpiredThisTurn = true;
          }
        } else {
          f.trust = Math.max(20, f.trust - 4);
          if (f.trust < 48) {
            borderUnrest += 1;
          }
        }
      }
      const bottlenecks = this.state.routes.filter((r) => r.status === "crit");
      let cohesionDelta = 0;
      cohesionDelta += healthyRegions >= 5 ? 3 : 0;
      cohesionDelta -= starvedRegions * 10;
      cohesionDelta -= bottlenecks.length * 4;
      cohesionDelta -= borderUnrest * 3;
      cohesionDelta += Math.min(6, treatyCohesion);
      if (this.state.gold + netGold < 0) {
        cohesionDelta -= 8;
      }
      this.state.gold = Math.max(0, Math.round(this.state.gold + netGold));
      this.state.cohesion = Math.max(0, Math.min(100, Math.round(this.state.cohesion + cohesionDelta)));
      this.state.score += Math.max(10, Math.round(this.state.cohesion * 1.5 + healthyRegions * 10));
      const parts = [];
      parts.push(`Treasury ${netGold >= 0 ? "+" : ""}${Math.round(netGold)}g`);
      parts.push(`Cohesion ${cohesionDelta >= 0 ? "+" : ""}${cohesionDelta}%`);
      if (starvedRegions > 0) parts.push(`${starvedRegions} province(s) short on grain!`);
      if (bottlenecks.length > 0) parts.push(`${bottlenecks.length} route bottleneck(s)`);
      this.state.lastTurnSummary = parts.join(" \u2022 ");
      if (this.state.cohesion <= 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        return { eraChanged: false, weatherChanged: false, gameEnded: true };
      }
      if (this.state.turn >= this.state.maxTurns) {
        this.state.screen = "gameover";
        this.state.victory = true;
        this.state.score += this.state.cohesion * 10 + Math.round(this.state.gold * 0.5);
        return { eraChanged: false, weatherChanged: false, gameEnded: true };
      }
      const prevEra = this.state.era;
      this.state.turn += 1;
      this.state.season = SEASON_ORDER[(this.state.turn - 1) % SEASON_ORDER.length];
      this.state.era = Math.min(5, Math.floor((this.state.turn - 1) / 3) + 1);
      const eraChanged = this.state.era !== prevEra;
      this.recalculateNetwork();
      if (this.state.season === "monsoon") {
        this.queueConceptOnce("monsoon");
      } else if (this.state.season === "winter") {
        this.queueConceptOnce("winter");
      }
      if (this.state.routes.some((r) => r.status === "crit")) {
        this.queueConceptOnce("bottleneck");
      }
      if (treatyExpiredThisTurn) {
        this.queueConceptOnce("treaty_expired");
      }
      if (eraChanged) {
        const nextEra = this.getCurrentEra();
        this.queueConceptOnce(`era_${nextEra.index}`, {
          id: `era_${nextEra.index}`,
          ribbon: `Era ${nextEra.roman} Unlocked`,
          title: nextEra.name,
          bodyHtml: `${nextEra.summary}<br/><br/><em>Regional food demand has grown as your empire expands.</em>`,
          realWorldHtml: `<strong>${nextEra.realWorldTitle}:</strong> ${nextEra.realWorldText}`
        });
      }
      return { eraChanged, weatherChanged: true, gameEnded: false };
    }
    switchPanel(panel) {
      this.state.activePanel = panel;
    }
  };

  // src/ui.ts
  var CommandDeskUI = class {
    sim;
    sound;
    onRecordsSave;
    toastTimer = null;
    constructor(sim, sound, onRecordsSave) {
      this.sim = sim;
      this.sound = sound;
      this.onRecordsSave = onRecordsSave;
      this.bindEvents();
      this.buildGlossaryList();
      this.populateShipmentSelectors();
    }
    el(id) {
      const node = document.getElementById(id);
      if (!node) throw new Error(`Missing element #${id}`);
      return node;
    }
    bindEvents() {
      this.el("btn-start-game").addEventListener("click", () => {
        this.sound.initOnGesture();
        this.sound.playWaxSeal();
        this.sim.startNewCampaign(true);
        this.renderAll();
      });
      this.el("btn-start-skip-tut").addEventListener("click", () => {
        this.sound.initOnGesture();
        this.sound.playWaxSeal();
        this.sim.startNewCampaign(false);
        this.renderAll();
      });
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const panel = btn.dataset.panel;
          if (!panel) return;
          this.switchPanel(panel);
        });
      });
      this.el("btn-advance-season").addEventListener("click", () => {
        this.handleAdvanceSeason();
      });
      this.el("btn-mute").addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.el("btn-mute").textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.el("btn-glossary").addEventListener("click", () => {
        this.sound.playTabSwitch();
        this.el("glossary-modal").classList.remove("hidden");
      });
      this.el("btn-glossary-close").addEventListener("click", () => {
        this.sound.playTabSwitch();
        this.el("glossary-modal").classList.add("hidden");
      });
      this.el("btn-tut-skip").addEventListener("click", () => {
        this.sound.playTabSwitch();
        this.sim.state.tutorialActive = false;
        this.renderTutorial();
      });
      this.el("btn-tut-next").addEventListener("click", () => {
        this.sound.playTabSwitch();
        if (this.sim.state.tutorialStep < TUTORIAL_STEPS.length - 1) {
          this.sim.state.tutorialStep += 1;
          const step = TUTORIAL_STEPS[this.sim.state.tutorialStep];
          this.sim.switchPanel(step.targetPanel);
        } else {
          this.sim.state.tutorialActive = false;
          this.sim.switchPanel("map");
        }
        this.renderAll();
      });
      this.el("btn-concept-ok").addEventListener("click", () => {
        this.sound.playTabSwitch();
        this.sim.state.pendingPopups.shift();
        this.renderConceptModal();
      });
      this.el("btn-play-again").addEventListener("click", () => {
        this.sound.playWaxSeal();
        this.sim.startNewCampaign(false);
        this.el("gameover-modal").classList.add("hidden");
        this.renderAll();
      });
      const shipFrom = this.el("ship-from");
      const shipTo = this.el("ship-to");
      const shipAmt = this.el("ship-amount");
      const updatePreview = () => this.renderDispatchPreview();
      shipFrom.addEventListener("change", updatePreview);
      shipTo.addEventListener("change", updatePreview);
      shipAmt.addEventListener("change", updatePreview);
      this.el("btn-send-shipment").addEventListener("click", () => {
        const res = this.sim.sendGrainShipment(shipFrom.value, shipTo.value, Number(shipAmt.value));
        if (res.ok) {
          this.sound.playGrainPour();
        } else {
          this.sound.playError();
        }
        this.showToast(res.message);
        this.renderAll();
      });
      document.addEventListener("click", (ev) => {
        const target = ev.target;
        const vocabBtn = target?.closest(".vocab-term");
        if (vocabBtn && vocabBtn.dataset.term) {
          ev.stopPropagation();
          this.openVocabPopover(vocabBtn.dataset.term, vocabBtn);
          return;
        }
        const popover = this.el("vocab-popover");
        if (!popover.classList.contains("hidden") && !popover.contains(target)) {
          popover.classList.add("hidden");
        }
      });
      this.el("vocab-pop-close").addEventListener("click", () => {
        this.el("vocab-popover").classList.add("hidden");
      });
    }
    switchPanel(panel) {
      this.sound.playTabSwitch();
      this.sim.switchPanel(panel);
      this.renderPanels();
      this.renderAll();
    }
    handleAdvanceSeason() {
      if (this.sim.state.screen !== "playing") return;
      if (this.sim.state.tutorialActive) {
        this.sim.state.tutorialActive = false;
      }
      const result = this.sim.advanceSeason();
      if (result.gameEnded) {
        this.sound.playEraHorn();
        this.onRecordsSave();
      } else if (result.eraChanged) {
        this.sound.playEraHorn();
      } else if (this.sim.state.season !== "dry") {
        this.sound.playWeatherAlert();
      } else {
        this.sound.playWaxSeal();
      }
      this.showToast(this.sim.state.lastTurnSummary);
      this.renderAll();
    }
    showBestRecord(records) {
      const node = this.el("best-record");
      if (records.bestScore > 0) {
        node.textContent = `Best Score: ${records.bestScore} \u2022 Victories: ${records.victories} \u2022 Peak Cohesion: ${records.bestCohesion}%`;
        node.classList.remove("hidden");
      }
    }
    showToast(msg) {
      const bar = this.el("toast-bar");
      bar.textContent = msg;
      bar.classList.remove("hidden");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        bar.classList.add("hidden");
      }, 3400);
    }
    openVocabPopover(termKey, anchor) {
      const entry = VOCABULARY[termKey];
      if (!entry) return;
      this.sound.playTabSwitch();
      this.el("vocab-pop-term").textContent = entry.term;
      this.el("vocab-pop-def").textContent = entry.definition;
      this.el("vocab-pop-example").textContent = entry.example;
      const pop = this.el("vocab-popover");
      pop.classList.remove("hidden");
      const rect = anchor.getBoundingClientRect();
      const popW = 290;
      const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
      const top = rect.bottom + 8 + 130 > window.innerHeight ? Math.max(12, rect.top - 135) : rect.bottom + 8;
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    }
    buildGlossaryList() {
      const list = this.el("glossary-list");
      list.innerHTML = Object.values(VOCABULARY).map(
        (v) => `
      <div class="glossary-item">
        <strong>${v.term}:</strong> ${v.definition}
        <div style="font-size:12.5px;color:#5c4632;margin-top:3px;"><em>${v.example}</em></div>
      </div>`
      ).join("");
    }
    populateShipmentSelectors() {
      const fromSel = this.el("ship-from");
      const toSel = this.el("ship-to");
      const opts = this.sim.state.regions.map((r) => `<option value="${r.id}">${r.name}</option>`).join("");
      fromSel.innerHTML = opts;
      toSel.innerHTML = opts;
      fromSel.value = "delta";
      toSel.value = "highpass";
    }
    renderAll() {
      const st = this.sim.state;
      const isPlaying = st.screen === "playing";
      this.el("title-overlay").classList.toggle("hidden", st.screen !== "title");
      this.el("top-bar").classList.toggle("hidden", st.screen === "title");
      this.el("panel-tabs").classList.toggle("hidden", st.screen === "title");
      this.el("map-weather-banner").classList.toggle("hidden", !isPlaying);
      this.el("map-legend").classList.toggle("hidden", !isPlaying);
      this.el("map-inspector").classList.toggle("hidden", !isPlaying);
      if (st.screen === "title") return;
      this.renderTopBar();
      this.renderPanels();
      this.renderInspector();
      this.renderLedger();
      this.renderDiplomacy();
      this.renderTutorial();
      this.renderConceptModal();
      this.renderGameOverModal();
    }
    renderTopBar() {
      const st = this.sim.state;
      const era = this.sim.getCurrentEra();
      const season = SEASON_INFO[st.season];
      this.el("era-subtitle").textContent = era.name;
      this.el("val-cohesion").textContent = `${st.cohesion}%`;
      this.el("val-gold").textContent = `${st.gold}g`;
      this.el("val-grain").textContent = `${this.sim.getTotalGrain()}`;
      this.el("val-turn").textContent = `Turn ${st.turn}/${st.maxTurns}`;
      this.el("val-season").textContent = `${season.icon} ${season.name}`;
      const cohPill = this.el("stat-cohesion");
      cohPill.classList.remove("good", "warn", "crit");
      cohPill.classList.add(st.cohesion >= 65 ? "good" : st.cohesion >= 35 ? "warn" : "crit");
      this.el("weather-icon").textContent = season.icon;
      this.el("weather-title").textContent = `${season.name} (Era ${era.roman})`;
      this.el("weather-desc").textContent = season.desc;
      const track = this.el("era-track");
      track.innerHTML = ERAS.map((e) => {
        const cls = e.index < st.era ? "done" : e.index === st.era ? "current" : "";
        return `<div class="era-pip ${cls}" role="listitem" title="${e.name}">Era ${e.roman}</div>`;
      }).join("");
      const hasBottleneck = st.routes.some((r) => r.status === "crit");
      const hasHungry = st.regions.some((r) => r.grain < 24);
      const hasUntreated = st.factions.some((f) => !f.activeTreaty && f.trust < 55);
      this.el("badge-map").classList.toggle("hidden", !hasBottleneck);
      this.el("badge-ledger").classList.toggle("hidden", !hasHungry);
      this.el("badge-diplomacy").classList.toggle("hidden", !hasUntreated);
      const advBtn = this.el("btn-advance-season");
      advBtn.innerHTML = st.turn >= st.maxTurns ? '<span class="wax-dot"></span><span>Complete Era V \u2192</span>' : '<span class="wax-dot"></span><span>Advance Season \u2192</span>';
    }
    renderPanels() {
      const active = this.sim.state.activePanel;
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        const match = btn.dataset.panel === active;
        btn.classList.toggle("active", match);
        btn.setAttribute("aria-selected", String(match));
      });
      ["map", "ledger", "diplomacy"].forEach((pid) => {
        this.el(`panel-${pid}`).classList.toggle("active", pid === active);
      });
    }
    renderInspector() {
      const box = this.el("inspector-content");
      const st = this.sim.state;
      if (st.selectedRouteId) {
        const route = this.sim.getRoute(st.selectedRouteId);
        if (route) {
          const fromR = this.sim.getRegion(route.from);
          const toR = this.sim.getRegion(route.to);
          const upgradeCost = route.upgradeLevel === 0 ? 60 : 90;
          const canUpgrade = route.upgradeLevel < 2;
          const statusText = route.status === "crit" ? "Bottleneck (High Attrition)" : route.status === "warn" ? "Strained Corridor" : "Healthy Flow";
          const statusCls = route.status === "crit" ? "status-crit" : route.status === "warn" ? "status-warn" : "status-ok";
          box.innerHTML = `
          <span class="inspector-tag">${route.terrain} Supply Route</span>
          <h3>${route.name}</h3>
          <p class="inspector-desc">Connects <strong>${fromR?.name}</strong> and <strong>${toR?.name}</strong>.</p>
          <div class="inspector-grid">
            <div class="metric-box">
              <span class="m-label"><button class="vocab-term" data-term="throughput" type="button">Throughput</button></span>
              <span class="m-val">${route.currentLoad} / ${route.effectiveCapacity}</span>
            </div>
            <div class="metric-box">
              <span class="m-label"><button class="vocab-term" data-term="attrition" type="button">Attrition</button></span>
              <span class="m-val">${Math.round(route.attritionRate * 100)}%</span>
            </div>
            <div class="metric-box">
              <span class="m-label">Road Tier</span>
              <span class="m-val">Tier ${route.upgradeLevel} / 2</span>
            </div>
            <div class="metric-box">
              <span class="m-label">Flow Status</span>
              <span class="status-pill ${statusCls}">${statusText}</span>
            </div>
          </div>
          <div class="inspector-actions">
            <button id="btn-insp-upgrade-route" class="brass-btn" type="button" ${!canUpgrade || st.gold < upgradeCost ? "disabled" : ""}>
              ${canUpgrade ? `Upgrade Route (${upgradeCost}g)` : "Max Engineering Reached"}
            </button>
          </div>
          <div class="inspector-tip">
            <strong>Terrain Tip:</strong> ${route.terrain === "mountain" ? "Mountain passes lose 45% capacity in Winter Freeze unless reinforced." : route.terrain === "river" ? "Stone bridges prevent Monsoon Floods from slowing river barges." : route.terrain === "coastal" ? "Coastal sea-lanes stay reliable in winter and boost trade tariffs." : "Paved plains highways carry heavy convoys at zero attrition."}
          </div>
        `;
          const upBtn = document.getElementById("btn-insp-upgrade-route");
          upBtn?.addEventListener("click", () => {
            const res = this.sim.upgradeRoute(route.id);
            if (res.ok) this.sound.playCoinClink();
            else this.sound.playError();
            this.showToast(res.message);
            this.renderAll();
          });
          return;
        }
      }
      const region = this.sim.getRegion(st.selectedRegionId ?? "valeria") ?? st.regions[0];
      const delta = this.sim.getRegionSeasonDelta(region);
      const granaryCost = 55 + region.granaryLevel * 30;
      const canGranary = region.granaryLevel < 3;
      box.innerHTML = `
      <span class="inspector-tag">${region.title} \u2022 ${region.terrain}</span>
      <h3>${region.name}</h3>
      <p class="inspector-desc">${region.description}</p>
      <div class="inspector-grid">
        <div class="metric-box">
          <span class="m-label"><button class="vocab-term" data-term="granary" type="button">Grain Stock</button></span>
          <span class="m-val">${Math.round(region.grain)} / ${region.maxGrain}</span>
        </div>
        <div class="metric-box">
          <span class="m-label">Season Net</span>
          <span class="m-val" style="color:${delta.net < 0 ? "#a82824" : "#266442"}">${delta.net >= 0 ? "+" : ""}${delta.net}</span>
        </div>
        <div class="metric-box">
          <span class="m-label">Gold / <button class="vocab-term" data-term="upkeep" type="button">Upkeep</button></span>
          <span class="m-val">+${region.goldIncome}g / -${region.upkeep}g</span>
        </div>
        <div class="metric-box">
          <span class="m-label">Stability</span>
          <span class="m-val">${Math.round(region.stability)}%</span>
        </div>
      </div>
      <div class="inspector-actions">
        <button id="btn-insp-granary" class="brass-btn" type="button" ${!canGranary || st.gold < granaryCost ? "disabled" : ""}>
          ${canGranary ? `Expand Granary (${granaryCost}g)` : "Grand Granary Complete"}
        </button>
        <button id="btn-insp-goto-ledger" class="ghost-btn small-btn" type="button">
          Send Grain Shipment \u2192
        </button>
      </div>
      <div class="inspector-tip">
        <strong>Logistics Note:</strong> Tap any dashed route line on the map to inspect its <button class="vocab-term" data-term="bottleneck" type="button">bottleneck</button> load and upgrade roads or bridges.
      </div>
    `;
      document.getElementById("btn-insp-granary")?.addEventListener("click", () => {
        const res = this.sim.upgradeGranary(region.id);
        if (res.ok) this.sound.playCoinClink();
        else this.sound.playError();
        this.showToast(res.message);
        this.renderAll();
      });
      document.getElementById("btn-insp-goto-ledger")?.addEventListener("click", () => {
        const toSel = this.el("ship-to");
        if (region.id !== "delta") {
          this.el("ship-from").value = "delta";
          toSel.value = region.id;
        }
        this.switchPanel("ledger");
      });
    }
    renderLedger() {
      const era = this.sim.getCurrentEra();
      const netGold = this.sim.getProjectedNetGold();
      const totalGrain = this.sim.getTotalGrain();
      this.el("ledger-summary-pills").innerHTML = `
      <span class="summary-chip">Net Treasury: ${netGold >= 0 ? "+" : ""}${netGold}g / season</span>
      <span class="summary-chip">Empire Reserves: ${totalGrain} Grain</span>
    `;
      this.el("real-world-box").innerHTML = `
      <strong>\u{1F30D} ${era.realWorldTitle}:</strong> ${era.realWorldText}
    `;
      this.renderDispatchPreview();
      const tbody = this.el("ledger-tbody");
      tbody.innerHTML = this.sim.state.regions.map((r) => {
        const d = this.sim.getRegionSeasonDelta(r);
        const statusCls = r.grain < 24 ? "status-crit" : d.net < 0 ? "status-warn" : "status-ok";
        const statusLabel = r.grain < 24 ? "Low Reserves" : d.net < 0 ? "Deficit" : "Surplus";
        const cost = 55 + r.granaryLevel * 30;
        const canUp = r.granaryLevel < 3;
        return `
          <tr>
            <td><strong>${r.name}</strong><div style="font-size:12px;color:#6f5841;">${r.title}</div></td>
            <td><strong>${Math.round(r.grain)}</strong> / ${r.maxGrain}</td>
            <td style="color:${d.net < 0 ? "#a82824" : "#266442"};font-weight:700;">${d.net >= 0 ? "+" : ""}${d.net} (${d.prod} - ${d.demand})</td>
            <td>+${r.goldIncome}g / -${r.upkeep}g</td>
            <td><span class="status-pill ${statusCls}">${statusLabel}</span></td>
            <td>
              <button class="brass-btn small-btn ledger-up-btn" data-region="${r.id}" type="button" ${!canUp || this.sim.state.gold < cost ? "disabled" : ""}>
                ${canUp ? `Granary T${r.granaryLevel + 1} (${cost}g)` : "Max Tier"}
              </button>
            </td>
          </tr>
        `;
      }).join("");
      tbody.querySelectorAll(".ledger-up-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.region;
          if (!id) return;
          const res = this.sim.upgradeGranary(id);
          if (res.ok) this.sound.playCoinClink();
          else this.sound.playError();
          this.showToast(res.message);
          this.renderAll();
        });
      });
    }
    renderDispatchPreview() {
      const fromId = this.el("ship-from").value;
      const toId = this.el("ship-to").value;
      const amt = Number(this.el("ship-amount").value);
      const preview = this.el("dispatch-preview");
      if (fromId === toId) {
        preview.textContent = "Select two different provinces to preview convoy delivery.";
        return;
      }
      const est = this.sim.estimateShipment(fromId, toId, amt);
      preview.innerHTML = `Route: <strong>${est.routeName}</strong> \u2022 Cost: <strong>${est.costGold}g</strong> \u2022 Expected Arrival: <strong>${est.delivered} grain</strong> (${est.attritionLost} lost to attrition).`;
    }
    renderDiplomacy() {
      const st = this.sim.state;
      const activeCount = st.factions.filter((f) => f.activeTreaty !== null).length;
      this.el("diplomacy-summary").innerHTML = `
      <span class="summary-chip">Active Treaties: ${activeCount} / ${st.factions.length}</span>
      <span class="summary-chip">Treasury: ${st.gold}g</span>
    `;
      const grid = this.el("faction-grid");
      grid.innerHTML = st.factions.map((f) => {
        const borderR = this.sim.getRegion(f.borderRegionId);
        const activeHtml = f.activeTreaty ? `<div class="treaty-active-banner">
               <div><strong>Active: ${TREATY_CONFIG[f.activeTreaty.type].name}</strong> (${f.activeTreaty.turnsRemaining} seasons left)</div>
               <button class="ghost-btn small-btn cancel-treaty-btn" data-faction="${f.id}" type="button">End</button>
             </div>` : `<div style="font-size:13px;color:#8e2323;font-weight:700;">No Active Treaty \u2014 border trust fades each season.</div>`;
        const optionsHtml = Object.keys(TREATY_CONFIG).map((tKey) => {
          const cfg = TREATY_CONFIG[tKey];
          const costLabel = cfg.costGold > 0 ? `${cfg.costGold}g` : `${cfg.costGrain} grain`;
          const disabled = f.activeTreaty?.type === tKey || st.gold < cfg.costGold;
          return `
              <button class="treaty-btn sign-treaty-btn" data-faction="${f.id}" data-type="${tKey}" type="button" ${disabled ? "disabled" : ""}>
                <strong>${cfg.name} (${costLabel})</strong>
                <span>${cfg.shortEffect}</span>
              </button>
            `;
        }).join("");
        return `
          <article class="faction-card">
            <div class="faction-head">
              <div>
                <h3 class="faction-name">${f.name}</h3>
                <div class="faction-region">Borders ${borderR?.name ?? "Frontier"}</div>
              </div>
              <span class="status-pill ${f.trust >= 65 ? "status-ok" : f.trust >= 45 ? "status-warn" : "status-crit"}">
                Trust ${f.trust}%
              </span>
            </div>
            <div class="trust-bar-wrap"><div class="trust-bar-fill" style="width:${f.trust}%"></div></div>
            <p style="margin:0;font-size:13.5px;color:#4e3b28;">${f.description}</p>
            ${activeHtml}
            <div class="treaty-options">${optionsHtml}</div>
          </article>
        `;
      }).join("");
      grid.querySelectorAll(".sign-treaty-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const fid = btn.dataset.faction;
          const tType = btn.dataset.type;
          if (!fid || !tType) return;
          const res = this.sim.signTreaty(fid, tType);
          if (res.ok) this.sound.playWaxSeal();
          else this.sound.playError();
          this.showToast(res.message);
          this.renderAll();
        });
      });
      grid.querySelectorAll(".cancel-treaty-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const fid = btn.dataset.faction;
          if (!fid) return;
          const res = this.sim.cancelTreaty(fid);
          this.sound.playTabSwitch();
          this.showToast(res.message);
          this.renderAll();
        });
      });
    }
    renderTutorial() {
      const banner = this.el("tutorial-overlay");
      const st = this.sim.state;
      if (!st.tutorialActive || st.screen !== "playing") {
        banner.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[st.tutorialStep];
      if (!step) {
        banner.classList.add("hidden");
        return;
      }
      this.el("tut-step-badge").textContent = `Interactive Guide \u2022 ${step.step} / ${TUTORIAL_STEPS.length}`;
      this.el("tut-title").textContent = step.title;
      this.el("tut-body").textContent = step.body;
      this.el("btn-tut-next").textContent = st.tutorialStep === TUTORIAL_STEPS.length - 1 ? "Start Commanding \u2713" : "Next Step \u2192";
      banner.classList.remove("hidden");
    }
    renderConceptModal() {
      const modal = this.el("concept-modal");
      const popup = this.sim.state.pendingPopups[0];
      if (!popup || this.sim.state.screen !== "playing") {
        modal.classList.add("hidden");
        return;
      }
      this.el("concept-ribbon").textContent = popup.ribbon;
      this.el("concept-title").textContent = popup.title;
      this.el("concept-body").innerHTML = popup.bodyHtml;
      const rw = this.el("concept-realworld");
      if (popup.realWorldHtml) {
        rw.innerHTML = popup.realWorldHtml;
        rw.classList.remove("hidden");
      } else {
        rw.classList.add("hidden");
      }
      modal.classList.remove("hidden");
    }
    renderGameOverModal() {
      const modal = this.el("gameover-modal");
      const st = this.sim.state;
      if (st.screen !== "gameover") {
        modal.classList.add("hidden");
        return;
      }
      this.el("gameover-ribbon").textContent = st.victory ? "Five Eras Completed" : "Empire Fractured";
      this.el("gameover-title").textContent = st.victory ? "Grand Imperial Victory!" : "Imperial Cohesion Collapsed";
      this.el("gameover-body").textContent = st.victory ? `You guided the empire across all five eras, mastering terrain throughput, seasonal weather, granary budgets, and diplomacy with ${st.cohesion}% Cohesion remaining!` : `Imperial Cohesion fell to 0% in Era ${st.era} (Turn ${st.turn}). Watch for winter mountain bottlenecks and dispatch grain early from Saffron Delta to keep every frontier fed!`;
      this.el("gameover-stats").innerHTML = `
      <div class="metric-box"><span class="m-label">Final Score</span><span class="m-val">${st.score}</span></div>
      <div class="metric-box"><span class="m-label">Final Cohesion</span><span class="m-val">${st.cohesion}%</span></div>
      <div class="metric-box"><span class="m-label">Logistics Actions</span><span class="m-val">${st.shipmentsSent + st.upgradesBuilt + st.treatiesSigned}</span></div>
    `;
      modal.classList.remove("hidden");
    }
  };

  // src/main.ts
  var RECORDS_KEY = "imperial_supply_records_v1";
  var DEFAULT_RECORDS = {
    bestScore: 0,
    victories: 0,
    bestCohesion: 0
  };
  async function bootstrap() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {
      });
    }
    const canvas = document.getElementById("campaign-canvas");
    if (!canvas) throw new Error("Missing #campaign-canvas");
    const sim = new ImperialSimulation();
    const sound = new SoundEngine();
    const mapRenderer = new CampaignMapRenderer(canvas);
    let records = { ...DEFAULT_RECORDS };
    try {
      const loaded = await loadState(RECORDS_KEY, DEFAULT_RECORDS);
      if (loaded && typeof loaded === "object") {
        records = {
          bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
          victories: Number.isFinite(loaded.victories) ? loaded.victories : 0,
          bestCohesion: Number.isFinite(loaded.bestCohesion) ? loaded.bestCohesion : 0
        };
      }
    } catch {
      records = { ...DEFAULT_RECORDS };
    }
    const persistRecords = () => {
      records.bestScore = Math.max(records.bestScore, sim.state.score);
      records.bestCohesion = Math.max(records.bestCohesion, sim.state.cohesion);
      if (sim.state.victory) records.victories += 1;
      saveState(RECORDS_KEY, records).catch(() => {
      });
      ui.showBestRecord(records);
    };
    const ui = new CommandDeskUI(sim, sound, persistRecords);
    ui.showBestRecord(records);
    ui.renderAll();
    canvas.addEventListener("pointerdown", (ev) => {
      if (sim.state.screen !== "playing") return;
      sound.initOnGesture();
      const hit = mapRenderer.hitTest(ev.clientX, ev.clientY, sim.state);
      if (hit.regionId) {
        sim.state.selectedRegionId = hit.regionId;
        sim.state.selectedRouteId = null;
        sound.playTabSwitch();
        ui.renderInspector();
      } else if (hit.routeId) {
        sim.state.selectedRouteId = hit.routeId;
        sim.state.selectedRegionId = null;
        sound.playTabSwitch();
        ui.renderInspector();
      }
    });
    window.addEventListener("keydown", (ev) => {
      if (sim.state.screen !== "playing") return;
      if (ev.target instanceof HTMLSelectElement || ev.target instanceof HTMLInputElement) return;
      if (ev.key === "1") ui.switchPanel("map");
      else if (ev.key === "2") ui.switchPanel("ledger");
      else if (ev.key === "3") ui.switchPanel("diplomacy");
      else if (ev.key === "m" || ev.key === "M") {
        const muted = sound.toggleMute();
        const btn = document.getElementById("btn-mute");
        if (btn) btn.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      }
    });
    const onResize = () => {
      mapRenderer.resize();
    };
    window.addEventListener("resize", onResize);
    let paused = false;
    let lastTime = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(1e-3, (now - lastTime) / 1e3));
      lastTime = now;
      if (!paused) {
        mapRenderer.render(sim.state, dt);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    const getExposedState = () => {
      const sel = sim.getRegion(sim.state.selectedRegionId ?? "valeria") ?? sim.state.regions[0];
      return {
        screen: sim.state.screen,
        score: sim.state.score,
        lives: Math.max(0, Math.ceil(sim.state.cohesion / 20)),
        cohesion: sim.state.cohesion,
        era: sim.state.era,
        turn: sim.state.turn,
        season: sim.state.season,
        activePanel: sim.state.activePanel,
        gold: sim.state.gold,
        totalGrain: sim.getTotalGrain(),
        victory: sim.state.victory,
        player: { x: sel.x, y: sel.y }
      };
    };
    window.game = {
      get state() {
        return getExposedState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapRenderer.render(sim.state, 1 / 60);
        }
      },
      pause() {
        paused = true;
      },
      resume() {
        paused = false;
      },
      switchPanel(panel) {
        ui.switchPanel(panel);
      },
      advanceSeason() {
        ui.handleAdvanceSeason();
      }
    };
  }
  bootstrap().catch((err) => {
    console.error("Failed to bootstrap Imperial Supply Command:", err);
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvbWFwUmVuZGVyZXIudHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kRW5naW5lIHtcbiAgcHJpdmF0ZSBhdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgIG11dGVTdG9yYWdlS2V5OiAnaW1wZXJpYWxfc3VwcGx5X211dGVkJyxcbiAgfSk7XG4gIHByaXZhdGUgYmdtTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGFzeW5jIGluaXRPbkdlc3R1cmUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtTG9hZGVkKSB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IHRydWU7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoeyBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2ltcGVyaWFsLm1wMycgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gRmFsbGJhY2sgc2lsZW50bHkgaWYgYXVkaW8gZGVjb2RlIGZhaWxzIGluIGhlYWRsZXNzIGJyb3dzZXJcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQgJiYgIXRoaXMuYXVkaW8uaXNNdXRlZCgpKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zMiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCAmJiB0aGlzLmJnbUxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zMiwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXROb2RlcygpOiB7IGN0eDogQXVkaW9Db250ZXh0OyBvdXQ6IEdhaW5Ob2RlIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5hdWRpby5pc011dGVkKCkpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuYXVkaW8uY29udGV4dDtcbiAgICBjb25zdCBvdXQgPSB0aGlzLmF1ZGlvLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIW91dCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIGN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICAgIHJldHVybiB7IGN0eCwgb3V0IH07XG4gIH1cblxuICAvKiogQ3Jpc3AgcGFyY2htZW50IHJ1c3RsZSBmb3Igc3dpdGNoaW5nIHRhYnMgb3Igb3BlbmluZyBzY3JvbGxzICovXG4gIHBsYXlUYWJTd2l0Y2goKTogdm9pZCB7XG4gICAgY29uc3Qgbm9kZXMgPSB0aGlzLmdldE5vZGVzKCk7XG4gICAgaWYgKCFub2RlcykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IG5vZGVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBkdXIgPSAwLjE0O1xuICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgTWF0aC5mbG9vcihjdHguc2FtcGxlUmF0ZSAqIGR1ciksIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gYnVmZmVyLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZGF0YS5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgZW52ID0gTWF0aC5zaW4oKGkgLyBkYXRhLmxlbmd0aCkgKiBNYXRoLlBJKTtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGVudiAqIDAuNDtcbiAgICB9XG4gICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSBidWZmZXI7XG5cbiAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgZmlsdGVyLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTYwMCwgbm93KTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoOTUwLCBub3cgKyBkdXIpO1xuICAgIGZpbHRlci5RLnZhbHVlID0gMS42O1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMzIsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMSwgbm93ICsgZHVyKTtcblxuICAgIHNyYy5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgc3JjLnN0YXJ0KG5vdyk7XG4gIH1cblxuICAvKiogTWV0YWxsaWMgY29pbiBjbGluayBmb3IgdHJlYXN1cnkgdXBncmFkZXMgYW5kIHRyYWRlICovXG4gIHBsYXlDb2luQ2xpbmsoKTogdm9pZCB7XG4gICAgY29uc3Qgbm9kZXMgPSB0aGlzLmdldE5vZGVzKCk7XG4gICAgaWYgKCFub2RlcykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IG5vZGVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBmcmVxcyA9IFsxNTY4LCAyMzQ5LCAzMTM2XTtcbiAgICBmcmVxcy5mb3JFYWNoKChmLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gaWR4ID09PSAwID8gJ3RyaWFuZ2xlJyA6ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZiwgbm93ICsgaWR4ICogMC4wMjUpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQgLyAoaWR4ICsgMSksIG5vdyArIGlkeCAqIDAuMDI1KTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpZHggKiAwLjAyNSArIDAuMjQpO1xuICAgICAgb3NjLmNvbm5lY3QoZyk7XG4gICAgICBnLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpZHggKiAwLjAyNSk7XG4gICAgICBvc2Muc3RvcChub3cgKyBpZHggKiAwLjAyNSArIDAuMjYpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIFRhY3RpbGUgd2F4IHNlYWwgc3RhbXAgdGh1ZCBmb3Igc2lnbmluZyB0cmVhdGllcyAmIGFkdmFuY2luZyBzZWFzb25zICovXG4gIHBsYXlXYXhTZWFsKCk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGVzID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbm9kZXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBub2RlcztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTU1LCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg0OCwgbm93ICsgMC4xNCk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuNDIsIG5vdyk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTYpO1xuICAgIG9zYy5jb25uZWN0KGcpO1xuICAgIGcuY29ubmVjdChvdXQpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMTgpO1xuXG4gICAgLy8gU3VidGxlIGNyaXNwIHN0YW1wIGNsaWNrXG4gICAgY29uc3QgY2xpY2sgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGNnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBjbGljay50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBjbGljay5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjQwLCBub3cgKyAwLjAyKTtcbiAgICBjbGljay5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgyMjAsIG5vdyArIDAuMDcpO1xuICAgIGNnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNCwgbm93ICsgMC4wMik7XG4gICAgY2cuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjA4KTtcbiAgICBjbGljay5jb25uZWN0KGNnKTtcbiAgICBjZy5jb25uZWN0KG91dCk7XG4gICAgY2xpY2suc3RhcnQobm93ICsgMC4wMik7XG4gICAgY2xpY2suc3RvcChub3cgKyAwLjA5KTtcbiAgfVxuXG4gIC8qKiBXYXJtIGJyYXNzIGhvcm4gY2hvcmQgZm9yIGVyYSB0cmFuc2l0aW9ucyBhbmQgdmljdG9yeSAqL1xuICBwbGF5RXJhSG9ybigpOiB2b2lkIHtcbiAgICBjb25zdCBub2RlcyA9IHRoaXMuZ2V0Tm9kZXMoKTtcbiAgICBpZiAoIW5vZGVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gbm9kZXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG5vdGVzID0gWzIyMCwgMzI5LjYzLCA0NDBdOyAvLyBBMywgRTQsIEE0IGZpZnRoIGNob3JkXG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cgKyBpICogMC4wNik7XG4gICAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNzUwLCBub3cgKyBpICogMC4wNik7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDEzNTAsIG5vdyArIGkgKiAwLjA2ICsgMC4yNSk7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNTIwLCBub3cgKyAwLjg1KTtcbiAgICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaSAqIDAuMDYpO1xuICAgICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTIsIG5vdyArIGkgKiAwLjA2ICsgMC4xNCk7XG4gICAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC45NSk7XG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZyk7XG4gICAgICBnLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpICogMC4wNik7XG4gICAgICBvc2Muc3RvcChub3cgKyAwLjk4KTtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKiBSZXNvbmFudCBicm9uemUgYmVsbCBjaGltZSBmb3Igd2VhdGhlciBhbGVydHMgYW5kIGNvbmNlcHQgcG9wLXVwcyAqL1xuICBwbGF5V2VhdGhlckFsZXJ0KCk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGVzID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbm9kZXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBub2RlcztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgWzUyMy4yNSwgNzgzLjk5LCAxMDQ2LjVdLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTMgLyAoaSArIDEpLCBub3cpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuNjUpO1xuICAgICAgb3NjLmNvbm5lY3QoZyk7XG4gICAgICBnLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgMC42OCk7XG4gICAgfSk7XG4gIH1cblxuICAvKiogU29mdCBncmFpbiBwb3VyIGZvciBmb29kIHNoaXBtZW50cyAqL1xuICBwbGF5R3JhaW5Qb3VyKCk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGVzID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbm9kZXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBub2RlcztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgZHVyID0gMC4yMjtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiBkdXIpLCBjdHguc2FtcGxlUmF0ZSk7XG4gICAgY29uc3QgZCA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGQubGVuZ3RoOyBpKyspIHtcbiAgICAgIGRbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIE1hdGguc2luKChpIC8gZC5sZW5ndGgpICogTWF0aC5QSSkgKiAwLjM1O1xuICAgIH1cbiAgICBjb25zdCBzcmMgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IGJ1ZjtcbiAgICBjb25zdCBmaWx0ID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHQudHlwZSA9ICdoaWdocGFzcyc7XG4gICAgZmlsdC5mcmVxdWVuY3kudmFsdWUgPSAxODAwO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjI0LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDEsIG5vdyArIGR1cik7XG4gICAgc3JjLmNvbm5lY3QoZmlsdCk7XG4gICAgZmlsdC5jb25uZWN0KGcpO1xuICAgIGcuY29ubmVjdChvdXQpO1xuICAgIHNyYy5zdGFydChub3cpO1xuICB9XG5cbiAgcGxheUVycm9yKCk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGVzID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbm9kZXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBub2RlcztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxOTAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgxMzUsIG5vdyArIDAuMTIpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE4LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjEzKTtcbiAgICBvc2MuY29ubmVjdChnKTtcbiAgICBnLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjE1KTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgUmVnaW9uLCBTaW11bGF0aW9uU3RhdGUsIFN1cHBseVJvdXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBXZWF0aGVyUGFydGljbGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQ2FtcGFpZ25NYXBSZW5kZXJlciB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSBwYXJjaG1lbnRJbWc6IEhUTUxJbWFnZUVsZW1lbnQ7XG4gIHByaXZhdGUgcGFyY2htZW50TG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIHdpZHRoID0gODAwO1xuICBwcml2YXRlIGhlaWdodCA9IDUwMDtcbiAgcHJpdmF0ZSBkcHIgPSAxO1xuICBwcml2YXRlIHBhcnRpY2xlczogV2VhdGhlclBhcnRpY2xlW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGluaXRpYWxpemUgMkQgbWFwIGNvbnRleHQnKTtcbiAgICB0aGlzLmN0eCA9IGN0eDtcblxuICAgIHRoaXMucGFyY2htZW50SW1nID0gbmV3IEltYWdlKCk7XG4gICAgdGhpcy5wYXJjaG1lbnRJbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgdGhpcy5wYXJjaG1lbnRMb2FkZWQgPSB0cnVlO1xuICAgIH07XG4gICAgdGhpcy5wYXJjaG1lbnRJbWcuc3JjID0gJ2Fzc2V0cy9wYXJjaG1lbnRfYmcucG5nJztcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjA7IGkrKykge1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCksXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCksXG4gICAgICAgIHNwZWVkOiAwLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUsXG4gICAgICAgIHNpemU6IDEuNSArIE1hdGgucmFuZG9tKCkgKiAyLjUsXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhpcy5yZXNpemUoKTtcbiAgfVxuXG4gIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBwYXJlbnQgPSB0aGlzLmNhbnZhcy5wYXJlbnRFbGVtZW50O1xuICAgIGlmICghcGFyZW50KSByZXR1cm47XG4gICAgY29uc3QgcmVjdCA9IHBhcmVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICB0aGlzLndpZHRoID0gTWF0aC5tYXgoMzAwLCBNYXRoLmZsb29yKHJlY3Qud2lkdGgpKTtcbiAgICB0aGlzLmhlaWdodCA9IE1hdGgubWF4KDIyMCwgTWF0aC5mbG9vcihyZWN0LmhlaWdodCkpO1xuICAgIHRoaXMuZHByID0gTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMik7XG4gICAgdGhpcy5jYW52YXMud2lkdGggPSBNYXRoLmZsb29yKHRoaXMud2lkdGggKiB0aGlzLmRwcik7XG4gICAgdGhpcy5jYW52YXMuaGVpZ2h0ID0gTWF0aC5mbG9vcih0aGlzLmhlaWdodCAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmN0eC5zZXRUcmFuc2Zvcm0odGhpcy5kcHIsIDAsIDAsIHRoaXMuZHByLCAwLCAwKTtcbiAgfVxuXG4gIHByaXZhdGUgbWFwWChueDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBjb25zdCBwYWRYID0gTWF0aC5tYXgoNDYsIHRoaXMud2lkdGggKiAwLjA4KTtcbiAgICByZXR1cm4gcGFkWCArIG54ICogKHRoaXMud2lkdGggLSBwYWRYICogMik7XG4gIH1cblxuICBwcml2YXRlIG1hcFkobnk6IG51bWJlcik6IG51bWJlciB7XG4gICAgY29uc3QgcGFkVG9wID0gTWF0aC5tYXgoNjYsIHRoaXMuaGVpZ2h0ICogMC4xNCk7XG4gICAgY29uc3QgcGFkQm90ID0gTWF0aC5tYXgoNDgsIHRoaXMuaGVpZ2h0ICogMC4xMSk7XG4gICAgcmV0dXJuIHBhZFRvcCArIG55ICogKHRoaXMuaGVpZ2h0IC0gcGFkVG9wIC0gcGFkQm90KTtcbiAgfVxuXG4gIC8qKiBIaXQtdGVzdCBjbGljay90YXAgb24gcmVnaW9ucyBmaXJzdCwgdGhlbiBzdXBwbHkgcm91dGVzICovXG4gIGhpdFRlc3QoY2xpZW50WDogbnVtYmVyLCBjbGllbnRZOiBudW1iZXIsIHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB7XG4gICAgcmVnaW9uSWQ6IHN0cmluZyB8IG51bGw7XG4gICAgcm91dGVJZDogc3RyaW5nIHwgbnVsbDtcbiAgfSB7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMuY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHB4ID0gY2xpZW50WCAtIHJlY3QubGVmdDtcbiAgICBjb25zdCBweSA9IGNsaWVudFkgLSByZWN0LnRvcDtcblxuICAgIC8vIDEuIENoZWNrIHJlZ2lvbnMgKGdlbmVyb3VzIDMycHggdGFwIHRhcmdldClcbiAgICBmb3IgKGNvbnN0IHIgb2Ygc3RhdGUucmVnaW9ucykge1xuICAgICAgY29uc3QgcnggPSB0aGlzLm1hcFgoci54KTtcbiAgICAgIGNvbnN0IHJ5ID0gdGhpcy5tYXBZKHIueSk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChweCAtIHJ4LCBweSAtIHJ5KTtcbiAgICAgIGlmIChkaXN0IDw9IDM0KSB7XG4gICAgICAgIHJldHVybiB7IHJlZ2lvbklkOiByLmlkLCByb3V0ZUlkOiBudWxsIH07XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gQ2hlY2sgcm91dGVzIChkaXN0YW5jZSB0byBzZWdtZW50KVxuICAgIGxldCBiZXN0Um91dGU6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IDE4O1xuICAgIGZvciAoY29uc3Qgcm91dGUgb2Ygc3RhdGUucm91dGVzKSB7XG4gICAgICBjb25zdCBhID0gc3RhdGUucmVnaW9ucy5maW5kKChyKSA9PiByLmlkID09PSByb3V0ZS5mcm9tKTtcbiAgICAgIGNvbnN0IGIgPSBzdGF0ZS5yZWdpb25zLmZpbmQoKHIpID0+IHIuaWQgPT09IHJvdXRlLnRvKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG4gICAgICBjb25zdCBkID0gdGhpcy5kaXN0VG9TZWdtZW50KFxuICAgICAgICBweCxcbiAgICAgICAgcHksXG4gICAgICAgIHRoaXMubWFwWChhLngpLFxuICAgICAgICB0aGlzLm1hcFkoYS55KSxcbiAgICAgICAgdGhpcy5tYXBYKGIueCksXG4gICAgICAgIHRoaXMubWFwWShiLnkpXG4gICAgICApO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3RSb3V0ZSA9IHJvdXRlLmlkO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7IHJlZ2lvbklkOiBudWxsLCByb3V0ZUlkOiBiZXN0Um91dGUgfTtcbiAgfVxuXG4gIHByaXZhdGUgZGlzdFRvU2VnbWVudChweDogbnVtYmVyLCBweTogbnVtYmVyLCB4MTogbnVtYmVyLCB5MTogbnVtYmVyLCB4MjogbnVtYmVyLCB5MjogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBjb25zdCBkeCA9IHgyIC0geDE7XG4gICAgY29uc3QgZHkgPSB5MiAtIHkxO1xuICAgIGNvbnN0IGxlblNxID0gZHggKiBkeCArIGR5ICogZHk7XG4gICAgaWYgKGxlblNxID09PSAwKSByZXR1cm4gTWF0aC5oeXBvdChweCAtIHgxLCBweSAtIHkxKTtcbiAgICBjb25zdCB0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgKChweCAtIHgxKSAqIGR4ICsgKHB5IC0geTEpICogZHkpIC8gbGVuU3EpKTtcbiAgICByZXR1cm4gTWF0aC5oeXBvdChweCAtICh4MSArIHQgKiBkeCksIHB5IC0gKHkxICsgdCAqIGR5KSk7XG4gIH1cblxuICByZW5kZXIoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSwgZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdyA9IHRoaXMud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuaGVpZ2h0O1xuXG4gICAgY3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIC8vIDEuIFBhcmNobWVudCBCYWNrZ3JvdW5kXG4gICAgaWYgKHRoaXMucGFyY2htZW50TG9hZGVkKSB7XG4gICAgICBjdHguZHJhd0ltYWdlKHRoaXMucGFyY2htZW50SW1nLCAwLCAwLCB3LCBoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZWFkOGI1JztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgc2Vhc29uYWwgYXRtb3NwaGVyZSB0aW50XG4gICAgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ21vbnNvb24nKSB7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMzgsIDcyLCAxMDIsIDAuMTQpJztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMDUsIDIyNCwgMjQwLCAwLjIyKSc7XG4gICAgICBjdHguZmlsbFJlY3QoMCwgMCwgdywgaCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMTgsIDE3OCwgOTYsIDAuMDcpJztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcbiAgICB9XG5cbiAgICAvLyAyLiBDYXJ0b2dyYXBoaWMgQm9yZGVyICYgUmh1bWIgR3JpZFxuICAgIHRoaXMuZHJhd0NhcnRvZ3JhcGhpY0ZyYW1lKGN0eCwgdywgaCk7XG5cbiAgICAvLyAzLiBUZXJyYWluIEdlb2dyYXBoeSAoQ29hc3RsaW5lLCBSaXZlciwgTW91bnRhaW5zLCBTdGVwcGUgSGlsbHMpXG4gICAgdGhpcy5kcmF3R2VvZ3JhcGh5KGN0eCwgc3RhdGUpO1xuXG4gICAgLy8gNC4gU3VwcGx5IFJvdXRlcyAmIEFuaW1hdGVkIEZsb3cgUGlwc1xuICAgIGZvciAoY29uc3Qgcm91dGUgb2Ygc3RhdGUucm91dGVzKSB7XG4gICAgICB0aGlzLmRyYXdSb3V0ZShjdHgsIHJvdXRlLCBzdGF0ZSk7XG4gICAgfVxuXG4gICAgLy8gNS4gSW1wZXJpYWwgUmVnaW9uc1xuICAgIGZvciAoY29uc3QgcmVnaW9uIG9mIHN0YXRlLnJlZ2lvbnMpIHtcbiAgICAgIHRoaXMuZHJhd1JlZ2lvbihjdHgsIHJlZ2lvbiwgc3RhdGUpO1xuICAgIH1cblxuICAgIC8vIDYuIFdlYXRoZXIgT3ZlcmxheSBQYXJ0aWNsZXMgKE1vbnNvb24gUmFpbiAvIFdpbnRlciBTbm93KVxuICAgIHRoaXMuZHJhd1dlYXRoZXJQYXJ0aWNsZXMoY3R4LCBzdGF0ZSwgZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q2FydG9ncmFwaGljRnJhbWUoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY3R4LnNhdmUoKTtcbiAgICAvLyBTdWJ0bGUgcmh1bWIgbGluZXNcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg5MiwgNjgsIDQyLCAwLjExKSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY29uc3Qgc3RlcCA9IDkwO1xuICAgIGZvciAobGV0IHggPSBzdGVwOyB4IDwgdzsgeCArPSBzdGVwKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHgsIDEyKTtcbiAgICAgIGN0eC5saW5lVG8oeCwgaCAtIDEyKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgZm9yIChsZXQgeSA9IHN0ZXA7IHkgPCBoOyB5ICs9IHN0ZXApIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMTIsIHkpO1xuICAgICAgY3R4LmxpbmVUbyh3IC0gMTIsIHkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIERvdWJsZSBpbmsgY2FydG9ncmFwaGljIGJvcmRlclxuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDc0LCA1MiwgMzEsIDAuNTUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICBjdHguc3Ryb2tlUmVjdCg4LCA4LCB3IC0gMTYsIGggLSAxNik7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTc2LCAxMzAsIDQ1LCAwLjU1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LnN0cm9rZVJlY3QoMTMsIDEzLCB3IC0gMjYsIGggLSAyNik7XG5cbiAgICAvLyBEZWNvcmF0aXZlIENvbXBhc3MgUm9zZSBpbiBib3R0b20tcmlnaHRcbiAgICBjb25zdCBjeCA9IHcgLSA0ODtcbiAgICBjb25zdCBjeSA9IGggLSA0NjtcbiAgICBjdHgudHJhbnNsYXRlKGN4LCBjeSk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNzQsIDUyLCAzMSwgMC40NSknO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg3NCwgNTIsIDMxLCAwLjM1KSc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoMCwgMCwgMjAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGN0eC5yb3RhdGUoTWF0aC5QSSAvIDIpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygwLCAtMjQpO1xuICAgICAgY3R4LmxpbmVUbyg0LCAtNSk7XG4gICAgICBjdHgubGluZVRvKDAsIDApO1xuICAgICAgY3R4LmxpbmVUbygtNCwgLTUpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gICAgY3R4LmZvbnQgPSAnYm9sZCAxMHB4IFNwZWN0cmFsLCBzZXJpZic7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg3NCwgNTIsIDMxLCAwLjcyKSc7XG4gICAgY3R4LmZpbGxUZXh0KCdOJywgMCwgLTI2KTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3R2VvZ3JhcGh5KGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuaGVpZ2h0O1xuICAgIGN0eC5zYXZlKCk7XG5cbiAgICAvLyBTb3V0aGVybiBTZWEgQmF5XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8odyAqIDAuMTQsIGgpO1xuICAgIGN0eC5iZXppZXJDdXJ2ZVRvKHcgKiAwLjMsIGggKiAwLjc5LCB3ICogMC42MiwgaCAqIDAuODUsIHcgKiAwLjkyLCBoICogMC43NCk7XG4gICAgY3R4LmxpbmVUbyh3LCBoICogMC43OCk7XG4gICAgY3R4LmxpbmVUbyh3LCBoKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IHN0YXRlLnNlYXNvbiA9PT0gJ21vbnNvb24nID8gJ3JnYmEoMzcsIDgyLCAxMTgsIDAuMzYpJyA6ICdyZ2JhKDU2LCAxMDgsIDE0NiwgMC4yOCknO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNDAsIDgyLCAxMTUsIDAuNTUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBTZWEgd2F2ZSBpbmsgbGluZXNcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg0MCwgODIsIDExNSwgMC4yOCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAxLjI7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1OyBpKyspIHtcbiAgICAgIGNvbnN0IHd4ID0gdyAqICgwLjI4ICsgaSAqIDAuMTMpO1xuICAgICAgY29uc3Qgd3kgPSBoICogKDAuODkgKyAoaSAlIDIpICogMC4wMyk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHd4IC0gMTYsIHd5KTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHd4IC0gOCwgd3kgLSA0LCB3eCwgd3kpO1xuICAgICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8od3ggKyA4LCB3eSArIDQsIHd4ICsgMTYsIHd5KTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICAvLyBXaW5kaW5nIEdyYW5kIFJpdmVyIChmcm9tIEVhc3Rlcm4gR29yZ2UgLT4gVmFsZXJpYSAtPiBTYWZmcm9uIERlbHRhIC0+IFNlYSlcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh0aGlzLm1hcFgoMC45MiksIHRoaXMubWFwWSgwLjI4KSk7XG4gICAgY3R4LmJlemllckN1cnZlVG8oXG4gICAgICB0aGlzLm1hcFgoMC43MiksXG4gICAgICB0aGlzLm1hcFkoMC40MiksXG4gICAgICB0aGlzLm1hcFgoMC41NSksXG4gICAgICB0aGlzLm1hcFkoMC40NiksXG4gICAgICB0aGlzLm1hcFgoMC40NyksXG4gICAgICB0aGlzLm1hcFkoMC40OClcbiAgICApO1xuICAgIGN0eC5iZXppZXJDdXJ2ZVRvKFxuICAgICAgdGhpcy5tYXBYKDAuMzgpLFxuICAgICAgdGhpcy5tYXBZKDAuNTUpLFxuICAgICAgdGhpcy5tYXBYKDAuMzIpLFxuICAgICAgdGhpcy5tYXBZKDAuNjIpLFxuICAgICAgdGhpcy5tYXBYKDAuMjQpLFxuICAgICAgdGhpcy5tYXBZKDAuODQpXG4gICAgKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBzdGF0ZS5zZWFzb24gPT09ICdtb25zb29uJyA/ICdyZ2JhKDMyLCA5MiwgMTQ4LCAwLjcyKScgOiAncmdiYSg1NCwgMTEyLCAxNTgsIDAuNTUpJztcbiAgICBjdHgubGluZVdpZHRoID0gc3RhdGUuc2Vhc29uID09PSAnbW9uc29vbicgPyAxMSA6IDc7XG4gICAgY3R4LmxpbmVDYXAgPSAncm91bmQnO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIFdlc3Rlcm4gJiBFYXN0ZXJuIE1vdW50YWluIFJhbmdlcyAoaW5rIHZlY3RvciBwZWFrcylcbiAgICBjb25zdCBtb3VudGFpbkNsdXN0ZXJzID0gW1xuICAgICAgeyB4OiAwLjE0LCB5OiAwLjIyIH0sXG4gICAgICB7IHg6IDAuMTksIHk6IDAuMzQgfSxcbiAgICAgIHsgeDogMC4yOSwgeTogMC4xOSB9LFxuICAgICAgeyB4OiAwLjM2LCB5OiAwLjMgfSxcbiAgICAgIHsgeDogMC42OCwgeTogMC4yMiB9LFxuICAgICAgeyB4OiAwLjg1LCB5OiAwLjI2IH0sXG4gICAgICB7IHg6IDAuODcsIHk6IDAuNDQgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgbSBvZiBtb3VudGFpbkNsdXN0ZXJzKSB7XG4gICAgICB0aGlzLmRyYXdNb3VudGFpblBlYWsoY3R4LCB0aGlzLm1hcFgobS54KSwgdGhpcy5tYXBZKG0ueSksIHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpO1xuICAgIH1cblxuICAgIC8vIFN0ZXBwZSBHcmFzc2xhbmRzIC8gUGluZSB0dWZ0cyBpbiB0aGUgbm9ydGhcbiAgICBjb25zdCB0cmVlcyA9IFtcbiAgICAgIHsgeDogMC40NCwgeTogMC4xNyB9LFxuICAgICAgeyB4OiAwLjYxLCB5OiAwLjE1IH0sXG4gICAgICB7IHg6IDAuNDEsIHk6IDAuNjIgfSxcbiAgICAgIHsgeDogMC41OCwgeTogMC42MSB9LFxuICAgIF07XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNTIsIDg0LCA0OCwgMC40OCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAxLjQ7XG4gICAgZm9yIChjb25zdCB0IG9mIHRyZWVzKSB7XG4gICAgICBjb25zdCB0eCA9IHRoaXMubWFwWCh0LngpO1xuICAgICAgY29uc3QgdHkgPSB0aGlzLm1hcFkodC55KTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8odHggLSA2LCB0eSArIDUpO1xuICAgICAgY3R4LmxpbmVUbyh0eCwgdHkgLSA3KTtcbiAgICAgIGN0eC5saW5lVG8odHggKyA2LCB0eSArIDUpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdNb3VudGFpblBlYWsoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHg6IG51bWJlciwgeTogbnVtYmVyLCBzbm93eTogYm9vbGVhbik6IHZvaWQge1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeCAtIDE4LCB5ICsgMTApO1xuICAgIGN0eC5saW5lVG8oeCwgeSAtIDE0KTtcbiAgICBjdHgubGluZVRvKHggKyAxOCwgeSArIDEwKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IHNub3d5ID8gJ3JnYmEoMjMyLCAyMzgsIDI0NCwgMC43MiknIDogJ3JnYmEoMTMwLCAxMDgsIDg0LCAwLjM1KSc7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg2NiwgNDgsIDMyLCAwLjYyKSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuNTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBSaWRnZSBzaGFkb3cgbGluZVxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHgsIHkgLSAxNCk7XG4gICAgY3R4LmxpbmVUbyh4ICsgMywgeSArIDEwKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg2NiwgNDgsIDMyLCAwLjM1KSc7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdSb3V0ZShjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgcm91dGU6IFN1cHBseVJvdXRlLCBzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgYSA9IHN0YXRlLnJlZ2lvbnMuZmluZCgocikgPT4gci5pZCA9PT0gcm91dGUuZnJvbSk7XG4gICAgY29uc3QgYiA9IHN0YXRlLnJlZ2lvbnMuZmluZCgocikgPT4gci5pZCA9PT0gcm91dGUudG8pO1xuICAgIGlmICghYSB8fCAhYikgcmV0dXJuO1xuXG4gICAgY29uc3QgeDEgPSB0aGlzLm1hcFgoYS54KTtcbiAgICBjb25zdCB5MSA9IHRoaXMubWFwWShhLnkpO1xuICAgIGNvbnN0IHgyID0gdGhpcy5tYXBYKGIueCk7XG4gICAgY29uc3QgeTIgPSB0aGlzLm1hcFkoYi55KTtcbiAgICBjb25zdCBpc1NlbGVjdGVkID0gc3RhdGUuc2VsZWN0ZWRSb3V0ZUlkID09PSByb3V0ZS5pZDtcblxuICAgIGNvbnN0IGNvbG9yID1cbiAgICAgIHJvdXRlLnN0YXR1cyA9PT0gJ2NyaXQnXG4gICAgICAgID8gJyNjMDMxMmInXG4gICAgICAgIDogcm91dGUuc3RhdHVzID09PSAnd2FybidcbiAgICAgICAgICA/ICcjYzk3YTE2J1xuICAgICAgICAgIDogJyMyNjczNDcnO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICAvLyBTZWxlY3Rpb24gZ2xvd1xuICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHgxLCB5MSk7XG4gICAgICBjdHgubGluZVRvKHgyLCB5Mik7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyMTIsIDE2NiwgNzQsIDAuNjUpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxMTtcbiAgICAgIGN0eC5saW5lQ2FwID0gJ3JvdW5kJztcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICAvLyBCYXNlIHJvYWQgdHJhY2tcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh4MSwgeTEpO1xuICAgIGN0eC5saW5lVG8oeDIsIHkyKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg1NCwgMzgsIDI0LCAwLjM4KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDQgKyByb3V0ZS51cGdyYWRlTGV2ZWwgKiAxLjU7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gRGFzaGVkIHRocm91Z2hwdXQgZmxvdyBsaW5lXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeDEsIHkxKTtcbiAgICBjdHgubGluZVRvKHgyLCB5Mik7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gY29sb3I7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIuNiArIHJvdXRlLnVwZ3JhZGVMZXZlbCAqIDAuODtcbiAgICBjdHguc2V0TGluZURhc2gocm91dGUudGVycmFpbiA9PT0gJ2NvYXN0YWwnID8gWzYsIDZdIDogWzEwLCA3XSk7XG4gICAgY29uc3QgZmxvd1NwZWVkID0gcm91dGUuc3RhdHVzID09PSAnY3JpdCcgPyAxNCA6IHJvdXRlLnN0YXR1cyA9PT0gJ3dhcm4nID8gMjQgOiAzODtcbiAgICBjdHgubGluZURhc2hPZmZzZXQgPSAtdGhpcy5hbmltVGltZSAqIGZsb3dTcGVlZDtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAgIC8vIE1pZHBvaW50IHRocm91Z2hwdXQgYmFkZ2VcbiAgICBjb25zdCBteCA9ICh4MSArIHgyKSAvIDI7XG4gICAgY29uc3QgbXkgPSAoeTEgKyB5MikgLyAyO1xuICAgIGN0eC5maWxsU3R5bGUgPSBpc1NlbGVjdGVkID8gJyMyNzFiMTEnIDogJ3JnYmEoMjQ4LCAyMzksIDIyMCwgMC45MiknO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9yO1xuICAgIGN0eC5saW5lV2lkdGggPSAxLjY7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5yb3VuZFJlY3QobXggLSAyNCwgbXkgLSAxMCwgNDgsIDIwLCA2KTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5mb250ID0gJ2JvbGQgMTAuNXB4IFNwZWN0cmFsLCBzZXJpZic7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICBjdHguZmlsbFN0eWxlID0gaXNTZWxlY3RlZCA/ICcjZjZkZmE4JyA6ICcjMjMxOTExJztcbiAgICBjdHguZmlsbFRleHQoYCR7cm91dGUuY3VycmVudExvYWR9LyR7cm91dGUuZWZmZWN0aXZlQ2FwYWNpdHl9YCwgbXgsIG15KTtcblxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdSZWdpb24oY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHJlZ2lvbjogUmVnaW9uLCBzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgeCA9IHRoaXMubWFwWChyZWdpb24ueCk7XG4gICAgY29uc3QgeSA9IHRoaXMubWFwWShyZWdpb24ueSk7XG4gICAgY29uc3QgaXNTZWxlY3RlZCA9IHN0YXRlLnNlbGVjdGVkUmVnaW9uSWQgPT09IHJlZ2lvbi5pZDtcbiAgICBjb25zdCBsb3dHcmFpbiA9IHJlZ2lvbi5ncmFpbiA8IDI0O1xuXG4gICAgY3R4LnNhdmUoKTtcblxuICAgIC8vIFB1bHNpbmcgd2FybmluZyByaW5nIGlmIGxvdyBncmFpblxuICAgIGlmIChsb3dHcmFpbikge1xuICAgICAgY29uc3QgcHVsc2UgPSAyNCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1KSAqIDQ7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHgsIHksIHB1bHNlLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxOTIsIDQ5LCA0MywgMC43MiknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICAvLyBTZWxlY3RlZCBicmFzcyBoYWxvXG4gICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoeCwgeSwgMjQsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMTIsIDE2NiwgNzQsIDAuMzUpJztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2Q0YTY0YSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIEhlcmFsZGljIE1lZGFsbGlvbiBOb2RlXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoeCwgeSwgMTgsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gcmVnaW9uLmlkID09PSAndmFsZXJpYScgPyAnIzhlMjMyMycgOiAnIzJmMjIxNyc7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2UwYjQ1Nyc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIuMjtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBUZXJyYWluL3JvbGUgaWNvbiBpbnNpZGUgbWVkYWxsaW9uXG4gICAgY3R4LmZvbnQgPSAnMTVweCBzYW5zLXNlcmlmJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGNvbnN0IGljb24gPVxuICAgICAgcmVnaW9uLmlkID09PSAndmFsZXJpYSdcbiAgICAgICAgPyAnXHVEODNEXHVEQzUxJ1xuICAgICAgICA6IHJlZ2lvbi50ZXJyYWluID09PSAnbW91bnRhaW4nXG4gICAgICAgICAgPyAnXHUyNkYwXHVGRTBGJ1xuICAgICAgICAgIDogcmVnaW9uLnRlcnJhaW4gPT09ICdjb2FzdGFsJ1xuICAgICAgICAgICAgPyAnXHUyNjkzJ1xuICAgICAgICAgICAgOiByZWdpb24udGVycmFpbiA9PT0gJ3JpdmVyJ1xuICAgICAgICAgICAgICA/ICdcdUQ4M0NcdURGM0UnXG4gICAgICAgICAgICAgIDogJ1x1RDgzRFx1REMwRSc7XG4gICAgY3R4LmZpbGxUZXh0KGljb24sIHgsIHkgKyAxKTtcblxuICAgIC8vIE5hbWVwbGF0ZSBCYW5uZXIgYmVsb3cgbm9kZVxuICAgIGN0eC5mb250ID0gJ2JvbGQgMTIuNXB4IFNwZWN0cmFsLCBzZXJpZic7XG4gICAgY29uc3QgbGFiZWxXID0gTWF0aC5tYXgoNzYsIGN0eC5tZWFzdXJlVGV4dChyZWdpb24ubmFtZSkud2lkdGggKyAxNik7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGlzU2VsZWN0ZWQgPyAnIzI3MWIxMScgOiAncmdiYSgyNDksIDI0MSwgMjI0LCAwLjk0KSc7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gaXNTZWxlY3RlZCA/ICcjZDRhNjRhJyA6ICcjN2I1ZDM4JztcbiAgICBjdHgubGluZVdpZHRoID0gMS40O1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgucm91bmRSZWN0KHggLSBsYWJlbFcgLyAyLCB5ICsgMjEsIGxhYmVsVywgMjAsIDUpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9IGlzU2VsZWN0ZWQgPyAnI2Y2ZGZhOCcgOiAnIzIzMTkxMSc7XG4gICAgY3R4LmZpbGxUZXh0KHJlZ2lvbi5uYW1lLCB4LCB5ICsgMzEpO1xuXG4gICAgLy8gQ29tcGFjdCBHcmFpbiBCYXIgdW5kZXIgbmFtZXBsYXRlXG4gICAgY29uc3QgYmFyVyA9IDU2O1xuICAgIGNvbnN0IGJhclggPSB4IC0gYmFyVyAvIDI7XG4gICAgY29uc3QgYmFyWSA9IHkgKyA0NDtcbiAgICBjb25zdCByYXRpbyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHJlZ2lvbi5ncmFpbiAvIHJlZ2lvbi5tYXhHcmFpbikpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgzNSwgMjUsIDE3LCAwLjcyKSc7XG4gICAgY3R4LmZpbGxSZWN0KGJhclgsIGJhclksIGJhclcsIDUpO1xuICAgIGN0eC5maWxsU3R5bGUgPSByYXRpbyA8IDAuMjIgPyAnI2UwNGE0MicgOiByYXRpbyA8IDAuNDUgPyAnI2U4OWIyZCcgOiAnIzNjYjg2ZSc7XG4gICAgY3R4LmZpbGxSZWN0KGJhclgsIGJhclksIGJhclcgKiByYXRpbywgNSk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3V2VhdGhlclBhcnRpY2xlcyhjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSwgZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChzdGF0ZS5zZWFzb24gPT09ICdkcnknKSByZXR1cm47XG4gICAgY3R4LnNhdmUoKTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJ0aWNsZXMpIHtcbiAgICAgIHAueSArPSBwLnNwZWVkICogZHQgKiAoc3RhdGUuc2Vhc29uID09PSAnbW9uc29vbicgPyAxLjQgOiAwLjM1KTtcbiAgICAgIHAueCArPSAoc3RhdGUuc2Vhc29uID09PSAnbW9uc29vbicgPyAtMC4yNSA6IDAuMDgpICogZHQ7XG4gICAgICBpZiAocC55ID4gMSkge1xuICAgICAgICBwLnkgPSAtMC4wMjtcbiAgICAgICAgcC54ID0gTWF0aC5yYW5kb20oKTtcbiAgICAgIH1cbiAgICAgIGlmIChwLnggPCAwKSBwLnggKz0gMTtcbiAgICAgIGlmIChwLnggPiAxKSBwLnggLT0gMTtcblxuICAgICAgY29uc3QgcHggPSBwLnggKiB0aGlzLndpZHRoO1xuICAgICAgY29uc3QgcHkgPSBwLnkgKiB0aGlzLmhlaWdodDtcbiAgICAgIGlmIChzdGF0ZS5zZWFzb24gPT09ICdtb25zb29uJykge1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgzOCwgODYsIDEzMCwgMC4zNiknO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMS4yO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8ocHgsIHB5KTtcbiAgICAgICAgY3R4LmxpbmVUbyhweCAtIDYsIHB5ICsgMTQpO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC43MiknO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMocHgsIHB5LCBwLnNpemUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIH1cbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgQ29uY2VwdFBvcHVwRGF0YSxcbiAgRXJhQ29uZmlnLFxuICBGYWN0aW9uLFxuICBSZWdpb24sXG4gIFNlYXNvbklkLFxuICBTdXBwbHlSb3V0ZSxcbiAgVHJlYXR5VHlwZSxcbiAgVHV0b3JpYWxTdGVwLFxuICBWb2NhYkVudHJ5LFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEVSQVM6IEVyYUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgcm9tYW46ICdJJyxcbiAgICBuYW1lOiAnRXJhIEk6IFJpdmVyIFZhbGxleSBGb3VuZGF0aW9ucycsXG4gICAgc2hvcnROYW1lOiAnUml2ZXIgVmFsbGV5cycsXG4gICAgc3RhcnRUdXJuOiAxLFxuICAgIGVuZFR1cm46IDMsXG4gICAgc3VtbWFyeTogJ0Nvbm5lY3QgZmVydGlsZSByaXZlciBncmFuYXJpZXMgdG8geW91ciBjYXBpdGFsIGFuZCBmcm9udGllciBvdXRwb3N0cyBiZWZvcmUgdGhlIGZpcnN0IHNlYXNvbmFsIGZsb29kcyBhcnJpdmUuJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogSG91c2Vob2xkICYgQ2l0eSBSZXNlcnZlcycsXG4gICAgcmVhbFdvcmxkVGV4dDpcbiAgICAgICdKdXN0IGxpa2UgYW4gYW5jaWVudCBncmFuYXJ5IHN0b3JlcyBzdXJwbHVzIGhhcnZlc3QgZm9yIGxlYW4gbW9udGhzLCBtb2Rlcm4gZmFtaWxpZXMgYnVpbGQgZW1lcmdlbmN5IHNhdmluZ3MgYW5kIGNpdGllcyBtYWludGFpbiBmb29kIGFuZCB3YXRlciByZXNlcnZlcyBiZWZvcmUgc3Rvcm1zIHN0cmlrZS4nLFxuICAgIGRlbWFuZE11bHRpcGxpZXI6IDEuMCxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAyLFxuICAgIHJvbWFuOiAnSUknLFxuICAgIG5hbWU6ICdFcmEgSUk6IE1vdW50YWluICYgUm9hZCBOZXR3b3JrcycsXG4gICAgc2hvcnROYW1lOiAnUm9hZCBOZXR3b3JrcycsXG4gICAgc3RhcnRUdXJuOiA0LFxuICAgIGVuZFR1cm46IDYsXG4gICAgc3VtbWFyeTogJ0V4cGFuZGluZyBnYXJyaXNvbnMgcmFpc2UgZm9vZCBkZW1hbmQgYWNyb3NzIHN0ZWVwIG1vdW50YWluIHBhc3Nlcy4gSW52ZXN0IGluIHBhdmVkIHJvYWRzIGFuZCBzdG9uZSBicmlkZ2VzIHRvIGNsZWFyIGJvdHRsZW5lY2tzLicsXG4gICAgcmVhbFdvcmxkVGl0bGU6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IEhpZ2h3YXlzICYgQm90dGxlbmVja3MnLFxuICAgIHJlYWxXb3JsZFRleHQ6XG4gICAgICAnVXBncmFkaW5nIGEgZGlydCBtb3VudGFpbiBwYXNzIGludG8gYSBwYXZlZCBpbXBlcmlhbCByb2FkIHdvcmtzIGp1c3QgbGlrZSB3aWRlbmluZyBhIGJ1c3kgaGlnaHdheSBvciByYWlsIGxpbmVcdTIwMTRoaWdoZXIgdGhyb3VnaHB1dCBwcmV2ZW50cyB0cmFmZmljIGphbXMgYW5kIGtlZXBzIGdvb2RzIGFmZm9yZGFibGUuJyxcbiAgICBkZW1hbmRNdWx0aXBsaWVyOiAxLjEyLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDMsXG4gICAgcm9tYW46ICdJSUknLFxuICAgIG5hbWU6ICdFcmEgSUlJOiBNb25zb29uICYgTWFyaXRpbWUgVHJhZGUnLFxuICAgIHNob3J0TmFtZTogJ01vbnNvb24gVHJhZGUnLFxuICAgIHN0YXJ0VHVybjogNyxcbiAgICBlbmRUdXJuOiA5LFxuICAgIHN1bW1hcnk6ICdTZWFzb25hbCBtb25zb29uIHdpbmRzIHJlc2hhcGUgcml2ZXIgY3Jvc3NpbmdzIGFuZCBjb2FzdGFsIHBvcnRzLiBCYWxhbmNlIG1hcml0aW1lIHRhcmlmZnMgd2l0aCBmbG9vZC1wcm9vZiByaXZlciBicmlkZ2VzLicsXG4gICAgcmVhbFdvcmxkVGl0bGU6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFNlYXNvbmFsIFN1cHBseSBDaGFpbnMnLFxuICAgIHJlYWxXb3JsZFRleHQ6XG4gICAgICAnVG9kYXlcdTIwMTlzIGNvbnRhaW5lciBzaGlwcyBhbmQgZnJlaWdodCBhaXJsaW5lcyBzdGlsbCBwbGFuIHNjaGVkdWxlcyBhcm91bmQgaHVycmljYW5lIHNlYXNvbnMsIHdpbnRlciBzdG9ybXMsIGFuZCBwb3J0IGNvbmdlc3Rpb25cdTIwMTRmbGV4aWJpbGl0eSBrZWVwcyBzaGVsdmVzIHN0b2NrZWQgeWVhci1yb3VuZC4nLFxuICAgIGRlbWFuZE11bHRpcGxpZXI6IDEuMjQsXG4gIH0sXG4gIHtcbiAgICBpbmRleDogNCxcbiAgICByb21hbjogJ0lWJyxcbiAgICBuYW1lOiAnRXJhIElWOiBDb250aW5lbnRhbCBBbGxpYW5jZXMnLFxuICAgIHNob3J0TmFtZTogJ0FsbGlhbmNlcycsXG4gICAgc3RhcnRUdXJuOiAxMCxcbiAgICBlbmRUdXJuOiAxMixcbiAgICBzdW1tYXJ5OiAnQm9yZGVyIHByZXNzdXJlcyBwZWFrIGFjcm9zcyBhbGwgZm91ciBmcm9udGllcnMuIFJlbmV3IGRpcGxvbWF0aWMgdHJlYXRpZXMgdG8gcHJldmVudCByYWlkcyBhbmQga2VlcCBzdXBwbHkgY29ycmlkb3JzIG9wZW4uJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogVHJhZGUgQWdyZWVtZW50cyAmIENvb3BlcmF0aW9uJyxcbiAgICByZWFsV29ybGRUZXh0OlxuICAgICAgJ01vZGVybiBuYXRpb25zIHNpZ24gdHJhZGUgcGFjdHMgYW5kIG11dHVhbC1haWQgYWdyZWVtZW50cyBzbyBnb29kcyBjcm9zcyBib3JkZXJzIHNtb290aGx5IHdpdGhvdXQgY29zdGx5IHRhcmlmZnMgb3Igc3VwcGx5IGRpc3J1cHRpb25zLicsXG4gICAgZGVtYW5kTXVsdGlwbGllcjogMS4zNSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiA1LFxuICAgIHJvbWFuOiAnVicsXG4gICAgbmFtZTogJ0VyYSBWOiBHcmFuZCBJbXBlcmlhbCBDb2hlc2lvbicsXG4gICAgc2hvcnROYW1lOiAnR3JhbmQgQ29oZXNpb24nLFxuICAgIHN0YXJ0VHVybjogMTMsXG4gICAgZW5kVHVybjogMTUsXG4gICAgc3VtbWFyeTogJ1VuaXRlIGV2ZXJ5IHRoZWF0ZXJcdTIwMTRncmFuYXJpZXMsIHBhdmVkIGNvcnJpZG9ycywgYW5kIHRyZWF0aWVzXHUyMDE0dGhyb3VnaCB0aGUgZmluYWwgdGhyZWUgc2Vhc29ucyB0byBzZWN1cmUgYSBsYXN0aW5nIEdvbGRlbiBBZ2UuJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogU3lzdGVtcyBUaGlua2luZycsXG4gICAgcmVhbFdvcmxkVGV4dDpcbiAgICAgICdSZWFsLXdvcmxkIGluZnJhc3RydWN0dXJlLCBidWRnZXRzLCB3ZWF0aGVyLCBhbmQgZGlwbG9tYWN5IG5ldmVyIHdvcmsgaW4gaXNvbGF0aW9uLiBTdHJvbmcgY29tbXVuaXRpZXMgc3VjY2VlZCBieSBjb29yZGluYXRpbmcgYWxsIG9mIHRoZW0gdG9nZXRoZXIuJyxcbiAgICBkZW1hbmRNdWx0aXBsaWVyOiAxLjQ1LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNFQVNPTl9JTkZPOiBSZWNvcmQ8XG4gIFNlYXNvbklkLFxuICB7IG5hbWU6IHN0cmluZzsgaWNvbjogc3RyaW5nOyBkZXNjOiBzdHJpbmc7IHRlcnJhaW5Nb2Q6IFJlY29yZDxzdHJpbmcsIG51bWJlcj47IGRlbWFuZE1vZDogbnVtYmVyIH1cbj4gPSB7XG4gIGRyeToge1xuICAgIG5hbWU6ICdEcnkgU2Vhc29uJyxcbiAgICBpY29uOiAnXHUyNjAwXHVGRTBGJyxcbiAgICBkZXNjOiAnQ2xlYXIgc2tpZXMgYW5kIGZpcm0gcm9hZHMuIFBsYWlucyBhbmQgY29hc3RhbCBsYW5lcyBmbG93IGF0IGZ1bGwgc3BlZWQuJyxcbiAgICB0ZXJyYWluTW9kOiB7IHBsYWluczogMS4xNSwgbW91bnRhaW46IDEuMCwgcml2ZXI6IDEuMCwgY29hc3RhbDogMS4xNSB9LFxuICAgIGRlbWFuZE1vZDogMC45NSxcbiAgfSxcbiAgbW9uc29vbjoge1xuICAgIG5hbWU6ICdNb25zb29uIEZsb29kcycsXG4gICAgaWNvbjogJ1x1RDgzQ1x1REYyN1x1RkUwRicsXG4gICAgZGVzYzogJ0hlYXZ5IHJhaW5zIHN3ZWxsIHJpdmVycyAoLTI1JSB1bmJyaWRnZWQgcml2ZXIgZmxvdykgYW5kIG11ZGR5IHBsYWlucywgd2hpbGUgcml2ZXIgZGVsdGFzIGhhcnZlc3QgZXh0cmEgZ3JhaW4uJyxcbiAgICB0ZXJyYWluTW9kOiB7IHBsYWluczogMC44NSwgbW91bnRhaW46IDAuODUsIHJpdmVyOiAwLjcyLCBjb2FzdGFsOiAwLjkgfSxcbiAgICBkZW1hbmRNb2Q6IDEuMCxcbiAgfSxcbiAgd2ludGVyOiB7XG4gICAgbmFtZTogJ1dpbnRlciBGcmVlemUnLFxuICAgIGljb246ICdcdTI3NDRcdUZFMEYnLFxuICAgIGRlc2M6ICdTbm93IGNsb2dzIG1vdW50YWluIHBhc3NlcyAoLTQ1JSBtb3VudGFpbiB0aHJvdWdocHV0KSBhbmQgcHJvdmluY2VzIGJ1cm4gKzIwJSBleHRyYSBncmFpbiB0byBzdGF5IHdhcm0uJyxcbiAgICB0ZXJyYWluTW9kOiB7IHBsYWluczogMC45LCBtb3VudGFpbjogMC41NSwgcml2ZXI6IDAuODUsIGNvYXN0YWw6IDAuODUgfSxcbiAgICBkZW1hbmRNb2Q6IDEuMixcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsUmVnaW9ucygpOiBSZWdpb25bXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICd2YWxlcmlhJyxcbiAgICAgIG5hbWU6ICdWYWxlcmlhJyxcbiAgICAgIHRpdGxlOiAnSW1wZXJpYWwgQ2FwaXRhbCcsXG4gICAgICB0ZXJyYWluOiAncml2ZXInLFxuICAgICAgeDogMC40OCxcbiAgICAgIHk6IDAuNDYsXG4gICAgICBncmFpbjogOTUsXG4gICAgICBtYXhHcmFpbjogMTYwLFxuICAgICAgZ3JhaW5Qcm9kOiA0MixcbiAgICAgIGdyYWluRGVtYW5kOiAzMixcbiAgICAgIGdvbGRJbmNvbWU6IDUyLFxuICAgICAgdXBrZWVwOiAxOCxcbiAgICAgIGdyYW5hcnlMZXZlbDogMSxcbiAgICAgIGdhcnJpc29uTGV2ZWw6IDEsXG4gICAgICBzdGFiaWxpdHk6IDg4LFxuICAgICAgZGVzY3JpcHRpb246ICdIZWFydCBvZiB0aGUgZW1waXJlIGFsb25nIHRoZSBHcmFuZCBSaXZlci4gU3RvcmVzIGNlbnRyYWwgZ3JhaW4gcmVzZXJ2ZXMgYW5kIGNvb3JkaW5hdGVzIGNvbnZveXMuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZGVsdGEnLFxuICAgICAgbmFtZTogJ1NhZmZyb24gRGVsdGEnLFxuICAgICAgdGl0bGU6ICdCcmVhZGJhc2tldCBWYWxsZXknLFxuICAgICAgdGVycmFpbjogJ3JpdmVyJyxcbiAgICAgIHg6IDAuMjUsXG4gICAgICB5OiAwLjYyLFxuICAgICAgZ3JhaW46IDExMCxcbiAgICAgIG1heEdyYWluOiAxNzAsXG4gICAgICBncmFpblByb2Q6IDY0LFxuICAgICAgZ3JhaW5EZW1hbmQ6IDI0LFxuICAgICAgZ29sZEluY29tZTogMzQsXG4gICAgICB1cGtlZXA6IDEyLFxuICAgICAgZ3JhbmFyeUxldmVsOiAxLFxuICAgICAgZ2Fycmlzb25MZXZlbDogMSxcbiAgICAgIHN0YWJpbGl0eTogODUsXG4gICAgICBkZXNjcmlwdGlvbjogJ0x1c2ggZmxvb2RwbGFpbnMgdGhhdCBncm93IHRoZSBlbXBpcmVcdTIwMTlzIGxhcmdlc3QgaGFydmVzdHNcdTIwMTRlc3BlY2lhbGx5IGR1cmluZyBNb25zb29uIHJhaW5zLicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2hpZ2hwYXNzJyxcbiAgICAgIG5hbWU6ICdJcm9uY3Jlc3QgUGFzcycsXG4gICAgICB0aXRsZTogJ01vdW50YWluIEZvcnRyZXNzJyxcbiAgICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgICB4OiAwLjI0LFxuICAgICAgeTogMC4yNSxcbiAgICAgIGdyYWluOiA0MixcbiAgICAgIG1heEdyYWluOiAxMjAsXG4gICAgICBncmFpblByb2Q6IDE2LFxuICAgICAgZ3JhaW5EZW1hbmQ6IDM0LFxuICAgICAgZ29sZEluY29tZTogMjgsXG4gICAgICB1cGtlZXA6IDIwLFxuICAgICAgZ3JhbmFyeUxldmVsOiAwLFxuICAgICAgZ2Fycmlzb25MZXZlbDogMSxcbiAgICAgIHN0YWJpbGl0eTogNzIsXG4gICAgICBkZXNjcmlwdGlvbjogJ0d1YXJkcyB0aGUgc3RlZXAgd2VzdGVybiBjbGlmZnMuIFJlbGllcyBoZWF2aWx5IG9uIGZvb2QgY29udm95cyBiZWZvcmUgV2ludGVyIEZyZWV6ZSBhcnJpdmVzLicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3N0ZXBwZScsXG4gICAgICBuYW1lOiAnQW1iZXIgU3RlcHBlJyxcbiAgICAgIHRpdGxlOiAnTm9ydGhlcm4gRnJvbnRpZXInLFxuICAgICAgdGVycmFpbjogJ3BsYWlucycsXG4gICAgICB4OiAwLjU0LFxuICAgICAgeTogMC4xOCxcbiAgICAgIGdyYWluOiA1MixcbiAgICAgIG1heEdyYWluOiAxMjUsXG4gICAgICBncmFpblByb2Q6IDI4LFxuICAgICAgZ3JhaW5EZW1hbmQ6IDMyLFxuICAgICAgZ29sZEluY29tZTogMzAsXG4gICAgICB1cGtlZXA6IDE2LFxuICAgICAgZ3JhbmFyeUxldmVsOiAwLFxuICAgICAgZ2Fycmlzb25MZXZlbDogMSxcbiAgICAgIHN0YWJpbGl0eTogNzQsXG4gICAgICBkZXNjcmlwdGlvbjogJ1dpZGUgb3BlbiBncmFzc2xhbmRzIGJvcmRlcmluZyB0aGUgU3RlcHBlIENsYW5zLiBOZWVkcyBwYXZlZCByb2FkcyBhbmQgcGVhY2UgcGFjdHMuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnY2l0YWRlbCcsXG4gICAgICBuYW1lOiAnRGF3biBDaXRhZGVsJyxcbiAgICAgIHRpdGxlOiAnRWFzdGVybiBCYXN0aW9uJyxcbiAgICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgICB4OiAwLjc5LFxuICAgICAgeTogMC4zNSxcbiAgICAgIGdyYWluOiA0OCxcbiAgICAgIG1heEdyYWluOiAxMjAsXG4gICAgICBncmFpblByb2Q6IDIyLFxuICAgICAgZ3JhaW5EZW1hbmQ6IDM2LFxuICAgICAgZ29sZEluY29tZTogMzYsXG4gICAgICB1cGtlZXA6IDIyLFxuICAgICAgZ3JhbmFyeUxldmVsOiAwLFxuICAgICAgZ2Fycmlzb25MZXZlbDogMSxcbiAgICAgIHN0YWJpbGl0eTogNzMsXG4gICAgICBkZXNjcmlwdGlvbjogJ0hpZ2hsYW5kIHdhdGNodG93ZXIgb3Zlcmxvb2tpbmcgdGhlIGVhc3Rlcm4gcml2ZXIgZ29yZ2UuIEhpZ2ggZ2Fycmlzb24gdXBrZWVwIGFuZCBncmFpbiBkZW1hbmQuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncG9ydHVzJyxcbiAgICAgIG5hbWU6ICdBenVyZSBQb3J0JyxcbiAgICAgIHRpdGxlOiAnTWFyaXRpbWUgSHViJyxcbiAgICAgIHRlcnJhaW46ICdjb2FzdGFsJyxcbiAgICAgIHg6IDAuNzMsXG4gICAgICB5OiAwLjY1LFxuICAgICAgZ3JhaW46IDY4LFxuICAgICAgbWF4R3JhaW46IDE0NSxcbiAgICAgIGdyYWluUHJvZDogMzAsXG4gICAgICBncmFpbkRlbWFuZDogMjgsXG4gICAgICBnb2xkSW5jb21lOiA2MixcbiAgICAgIHVwa2VlcDogMTgsXG4gICAgICBncmFuYXJ5TGV2ZWw6IDEsXG4gICAgICBnYXJyaXNvbkxldmVsOiAxLFxuICAgICAgc3RhYmlsaXR5OiA4NCxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQnVzdGxpbmcgaGFyYm9yIGVhcm5pbmcgcmljaCBtYXJpdGltZSB0YXJpZmZzIGFuZCBzaGlwcGluZyBncmFpbiBhbG9uZyB0aGUgc291dGhlcm4gY29hc3QuJyxcbiAgICB9LFxuICBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFJvdXRlcygpOiBTdXBwbHlSb3V0ZVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ3JfZGVsdGFfdmFsZXJpYScsXG4gICAgICBmcm9tOiAnZGVsdGEnLFxuICAgICAgdG86ICd2YWxlcmlhJyxcbiAgICAgIG5hbWU6ICdHcmFuZCBSaXZlciBCYXJnZXdheScsXG4gICAgICB0ZXJyYWluOiAncml2ZXInLFxuICAgICAgYmFzZUNhcGFjaXR5OiA2NSxcbiAgICAgIHVwZ3JhZGVMZXZlbDogMCxcbiAgICAgIGVmZmVjdGl2ZUNhcGFjaXR5OiA2NSxcbiAgICAgIGN1cnJlbnRMb2FkOiA0MCxcbiAgICAgIGF0dHJpdGlvblJhdGU6IDAsXG4gICAgICBzdGF0dXM6ICdvaycsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3JfdmFsZXJpYV9oaWdocGFzcycsXG4gICAgICBmcm9tOiAndmFsZXJpYScsXG4gICAgICB0bzogJ2hpZ2hwYXNzJyxcbiAgICAgIG5hbWU6ICdJcm9uY3Jlc3QgTW91bnRhaW4gU3dpdGNoYmFjaycsXG4gICAgICB0ZXJyYWluOiAnbW91bnRhaW4nLFxuICAgICAgYmFzZUNhcGFjaXR5OiA0MixcbiAgICAgIHVwZ3JhZGVMZXZlbDogMCxcbiAgICAgIGVmZmVjdGl2ZUNhcGFjaXR5OiA0MixcbiAgICAgIGN1cnJlbnRMb2FkOiAzNixcbiAgICAgIGF0dHJpdGlvblJhdGU6IDAuMDUsXG4gICAgICBzdGF0dXM6ICd3YXJuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncl9kZWx0YV9oaWdocGFzcycsXG4gICAgICBmcm9tOiAnZGVsdGEnLFxuICAgICAgdG86ICdoaWdocGFzcycsXG4gICAgICBuYW1lOiAnV2VzdHJpZGdlIEZvb3RoaWxsIFRyYWlsJyxcbiAgICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgICBiYXNlQ2FwYWNpdHk6IDM4LFxuICAgICAgdXBncmFkZUxldmVsOiAwLFxuICAgICAgZWZmZWN0aXZlQ2FwYWNpdHk6IDM4LFxuICAgICAgY3VycmVudExvYWQ6IDI4LFxuICAgICAgYXR0cml0aW9uUmF0ZTogMCxcbiAgICAgIHN0YXR1czogJ29rJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncl92YWxlcmlhX3N0ZXBwZScsXG4gICAgICBmcm9tOiAndmFsZXJpYScsXG4gICAgICB0bzogJ3N0ZXBwZScsXG4gICAgICBuYW1lOiAnTm9ydGhlcm4gSW1wZXJpYWwgQ2F1c2V3YXknLFxuICAgICAgdGVycmFpbjogJ3BsYWlucycsXG4gICAgICBiYXNlQ2FwYWNpdHk6IDU4LFxuICAgICAgdXBncmFkZUxldmVsOiAwLFxuICAgICAgZWZmZWN0aXZlQ2FwYWNpdHk6IDU4LFxuICAgICAgY3VycmVudExvYWQ6IDMyLFxuICAgICAgYXR0cml0aW9uUmF0ZTogMCxcbiAgICAgIHN0YXR1czogJ29rJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncl9zdGVwcGVfY2l0YWRlbCcsXG4gICAgICBmcm9tOiAnc3RlcHBlJyxcbiAgICAgIHRvOiAnY2l0YWRlbCcsXG4gICAgICBuYW1lOiAnSGlnaGxhbmQgV2F0Y2ggUm9hZCcsXG4gICAgICB0ZXJyYWluOiAnbW91bnRhaW4nLFxuICAgICAgYmFzZUNhcGFjaXR5OiA0MCxcbiAgICAgIHVwZ3JhZGVMZXZlbDogMCxcbiAgICAgIGVmZmVjdGl2ZUNhcGFjaXR5OiA0MCxcbiAgICAgIGN1cnJlbnRMb2FkOiAzNCxcbiAgICAgIGF0dHJpdGlvblJhdGU6IDAuMDQsXG4gICAgICBzdGF0dXM6ICd3YXJuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncl92YWxlcmlhX2NpdGFkZWwnLFxuICAgICAgZnJvbTogJ3ZhbGVyaWEnLFxuICAgICAgdG86ICdjaXRhZGVsJyxcbiAgICAgIG5hbWU6ICdFYXN0d2F0ZXIgQ3Jvc3NpbmcnLFxuICAgICAgdGVycmFpbjogJ3JpdmVyJyxcbiAgICAgIGJhc2VDYXBhY2l0eTogNTQsXG4gICAgICB1cGdyYWRlTGV2ZWw6IDAsXG4gICAgICBlZmZlY3RpdmVDYXBhY2l0eTogNTQsXG4gICAgICBjdXJyZW50TG9hZDogMzYsXG4gICAgICBhdHRyaXRpb25SYXRlOiAwLFxuICAgICAgc3RhdHVzOiAnb2snLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdyX3ZhbGVyaWFfcG9ydHVzJyxcbiAgICAgIGZyb206ICd2YWxlcmlhJyxcbiAgICAgIHRvOiAncG9ydHVzJyxcbiAgICAgIG5hbWU6ICdDcm93biBUcmFkZSBIaWdod2F5JyxcbiAgICAgIHRlcnJhaW46ICdwbGFpbnMnLFxuICAgICAgYmFzZUNhcGFjaXR5OiA2NCxcbiAgICAgIHVwZ3JhZGVMZXZlbDogMCxcbiAgICAgIGVmZmVjdGl2ZUNhcGFjaXR5OiA2NCxcbiAgICAgIGN1cnJlbnRMb2FkOiAzNCxcbiAgICAgIGF0dHJpdGlvblJhdGU6IDAsXG4gICAgICBzdGF0dXM6ICdvaycsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3JfZGVsdGFfcG9ydHVzJyxcbiAgICAgIGZyb206ICdkZWx0YScsXG4gICAgICB0bzogJ3BvcnR1cycsXG4gICAgICBuYW1lOiAnU291dGhlcm4gQ29hc3RhbCBTZWEtTGFuZScsXG4gICAgICB0ZXJyYWluOiAnY29hc3RhbCcsXG4gICAgICBiYXNlQ2FwYWNpdHk6IDY4LFxuICAgICAgdXBncmFkZUxldmVsOiAwLFxuICAgICAgZWZmZWN0aXZlQ2FwYWNpdHk6IDY4LFxuICAgICAgY3VycmVudExvYWQ6IDMwLFxuICAgICAgYXR0cml0aW9uUmF0ZTogMCxcbiAgICAgIHN0YXR1czogJ29rJyxcbiAgICB9LFxuICBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbEZhY3Rpb25zKCk6IEZhY3Rpb25bXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICdzdGVwcGVfY2xhbnMnLFxuICAgICAgbmFtZTogJ05vcnRoZXJuIFN0ZXBwZSBDbGFucycsXG4gICAgICBib3JkZXJSZWdpb25JZDogJ3N0ZXBwZScsXG4gICAgICByb3V0ZUlkOiAncl92YWxlcmlhX3N0ZXBwZScsXG4gICAgICB0cnVzdDogNTYsXG4gICAgICBkZXNjcmlwdGlvbjogJ1N3aWZ0IGhvcnNlbWVuIHBhdHJvbGxpbmcgdGhlIG5vcnRoZXJuIHBsYWlucy4gUGVhY2VmdWwgdHJlYXRpZXMgcHJvdGVjdCBjYXJhdmFucyBmcm9tIHJhaWRzLicsXG4gICAgICBhY3RpdmVUcmVhdHk6IG51bGwsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ21vdW50YWluX2d1aWxkcycsXG4gICAgICBuYW1lOiAnV2VzdGVybiBNb3VudGFpbiBHdWlsZHMnLFxuICAgICAgYm9yZGVyUmVnaW9uSWQ6ICdoaWdocGFzcycsXG4gICAgICByb3V0ZUlkOiAncl92YWxlcmlhX2hpZ2hwYXNzJyxcbiAgICAgIHRydXN0OiA2MixcbiAgICAgIGRlc2NyaXB0aW9uOiAnTWFzdGVyIHN0b25lLW1hc29ucyB3aG8gbWFpbnRhaW4gYWxwaW5lIHR1bm5lbHMgYW5kIHRyYWRlIGlyb24gZm9yIHZhbGxleSBncmFpbi4nLFxuICAgICAgYWN0aXZlVHJlYXR5OiB7IHR5cGU6ICdub25fYWdncmVzc2lvbicsIHR1cm5zUmVtYWluaW5nOiAyIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ21hcml0aW1lX2xlYWd1ZScsXG4gICAgICBuYW1lOiAnU291dGhlcm4gTWFyaXRpbWUgTGVhZ3VlJyxcbiAgICAgIGJvcmRlclJlZ2lvbklkOiAncG9ydHVzJyxcbiAgICAgIHJvdXRlSWQ6ICdyX2RlbHRhX3BvcnR1cycsXG4gICAgICB0cnVzdDogNjgsXG4gICAgICBkZXNjcmlwdGlvbjogJ01lcmNoYW50IGNhcHRhaW5zIHdobyBib29zdCBoYXJib3IgdGFyaWZmcyBhbmQgc2FpbCBhcm91bmQgaW5sYW5kIGZsb29kcy4nLFxuICAgICAgYWN0aXZlVHJlYXR5OiB7IHR5cGU6ICd0cmFkZV9wYWN0JywgdHVybnNSZW1haW5pbmc6IDMgfSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncml2ZXJfZHVjaHknLFxuICAgICAgbmFtZTogJ0Vhc3Rlcm4gUml2ZXIgRHVjaHknLFxuICAgICAgYm9yZGVyUmVnaW9uSWQ6ICdjaXRhZGVsJyxcbiAgICAgIHJvdXRlSWQ6ICdyX3ZhbGVyaWFfY2l0YWRlbCcsXG4gICAgICB0cnVzdDogNTQsXG4gICAgICBkZXNjcmlwdGlvbjogJ0ZvcnRpZmllZCByaXZlciBsb3JkcyBndWFyZGluZyB0aGUgZWFzdGVybiBnb3JnZS4gVmFsdWUgbXV0dWFsIGRlZmVuc2UgYW5kIHN0ZWFkeSB0cmFkZS4nLFxuICAgICAgYWN0aXZlVHJlYXR5OiBudWxsLFxuICAgIH0sXG4gIF07XG59XG5cbmV4cG9ydCBjb25zdCBUUkVBVFlfQ09ORklHOiBSZWNvcmQ8XG4gIFRyZWF0eVR5cGUsXG4gIHtcbiAgICBuYW1lOiBzdHJpbmc7XG4gICAgY29zdEdvbGQ6IG51bWJlcjtcbiAgICBjb3N0R3JhaW46IG51bWJlcjtcbiAgICBkdXJhdGlvbjogbnVtYmVyO1xuICAgIGdvbGRQZXJUdXJuOiBudW1iZXI7XG4gICAgcm91dGVCb251czogbnVtYmVyO1xuICAgIGNvaGVzaW9uQm9udXM6IG51bWJlcjtcbiAgICBzaG9ydEVmZmVjdDogc3RyaW5nO1xuICAgIHRyYWRlb2ZmOiBzdHJpbmc7XG4gIH1cbj4gPSB7XG4gIHRyYWRlX3BhY3Q6IHtcbiAgICBuYW1lOiAnVHJhZGUgUGFjdCcsXG4gICAgY29zdEdvbGQ6IDMwLFxuICAgIGNvc3RHcmFpbjogMCxcbiAgICBkdXJhdGlvbjogNCxcbiAgICBnb2xkUGVyVHVybjogMTgsXG4gICAgcm91dGVCb251czogMC4xNSxcbiAgICBjb2hlc2lvbkJvbnVzOiAxLFxuICAgIHNob3J0RWZmZWN0OiAnKzE4Zy9zZWFzb24sICsxNSUgcm91dGUgdGhyb3VnaHB1dCcsXG4gICAgdHJhZGVvZmY6ICdDb3N0cyAzMGcgdXBmcm9udCB0byBlc3RhYmxpc2ggY3VzdG9tcyBob3VzZXMsIHRoZW4gcGF5cyBzdGVhZHkgdGFyaWZmIGluY29tZS4nLFxuICB9LFxuICBub25fYWdncmVzc2lvbjoge1xuICAgIG5hbWU6ICdOb24tQWdncmVzc2lvbicsXG4gICAgY29zdEdvbGQ6IDIwLFxuICAgIGNvc3RHcmFpbjogMCxcbiAgICBkdXJhdGlvbjogNCxcbiAgICBnb2xkUGVyVHVybjogMCxcbiAgICByb3V0ZUJvbnVzOiAwLjEsXG4gICAgY29oZXNpb25Cb251czogMixcbiAgICBzaG9ydEVmZmVjdDogJ1ByZXZlbnRzIGJvcmRlciByYWlkcywgKzIgQ29oZXNpb24vc2Vhc29uJyxcbiAgICB0cmFkZW9mZjogJ0FmZm9yZGFibGUgcGVhY2UgZ3VhcmFudGVlIHRoYXQga2VlcHMgc3VwcGx5IGNvbnZveXMgc2FmZSB3aXRob3V0IGhlYXZ5IHVwa2VlcC4nLFxuICB9LFxuICBtdXR1YWxfZGVmZW5zZToge1xuICAgIG5hbWU6ICdNdXR1YWwgRGVmZW5zZScsXG4gICAgY29zdEdvbGQ6IDQ1LFxuICAgIGNvc3RHcmFpbjogMCxcbiAgICBkdXJhdGlvbjogNSxcbiAgICBnb2xkUGVyVHVybjogLTYsXG4gICAgcm91dGVCb251czogMC4yNSxcbiAgICBjb2hlc2lvbkJvbnVzOiA0LFxuICAgIHNob3J0RWZmZWN0OiAnKzI1JSByb3V0ZSBzYWZldHksICs0IENvaGVzaW9uL3NlYXNvbicsXG4gICAgdHJhZGVvZmY6ICdTdHJvbmdlc3Qgc3RhYmlsaXR5IGJvb3N0LCBidXQgcmVxdWlyZXMgNmcvc2Vhc29uIGluIGpvaW50IHBhdHJvbCB1cGtlZXAuJyxcbiAgfSxcbiAgZ3JhaW5fYWlkOiB7XG4gICAgbmFtZTogJ0dyYWluIEFpZCBQYWN0JyxcbiAgICBjb3N0R29sZDogMCxcbiAgICBjb3N0R3JhaW46IDM1LFxuICAgIGR1cmF0aW9uOiA0LFxuICAgIGdvbGRQZXJUdXJuOiAxMCxcbiAgICByb3V0ZUJvbnVzOiAwLjIsXG4gICAgY29oZXNpb25Cb251czogMyxcbiAgICBzaG9ydEVmZmVjdDogJ1NoYXJlIDM1IGdyYWluIFx1MjE5MiArMjAlIGZsb3cgJiArMyBDb2hlc2lvbicsXG4gICAgdHJhZGVvZmY6ICdVc2VzIHN1cnBsdXMgZ3JhaW4gaW5zdGVhZCBvZiBnb2xkIHRvIHdpbiBsYXN0aW5nIHRydXN0IGFuZCBvcGVuIG1vdW50YWluL3JpdmVyIGxhbmVzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVk9DQUJVTEFSWTogUmVjb3JkPHN0cmluZywgVm9jYWJFbnRyeT4gPSB7XG4gIGxvZ2lzdGljczoge1xuICAgIHRlcm06ICdMb2dpc3RpY3MnLFxuICAgIGRlZmluaXRpb246ICdUaGUgcGxhbm5pbmcgYW5kIG1vdmVtZW50IG9mIGZvb2QsIHN1cHBsaWVzLCBhbmQgcGVvcGxlIGZyb20gd2hlcmUgdGhleSBhcmUgcHJvZHVjZWQgdG8gd2hlcmUgdGhleSBhcmUgbmVlZGVkLicsXG4gICAgZXhhbXBsZTogJ1JlYWwgbGlmZTogRGVsaXZlcmluZyBmcmVzaCBncm9jZXJpZXMgZnJvbSBmYXJtcyB0byBuZWlnaGJvcmhvb2Qgc3RvcmVzIGV2ZXJ5IHdlZWsuJyxcbiAgfSxcbiAgdGhyb3VnaHB1dDoge1xuICAgIHRlcm06ICdUaHJvdWdocHV0JyxcbiAgICBkZWZpbml0aW9uOiAnVGhlIG1heGltdW0gYW1vdW50IG9mIHN1cHBsaWVzIHRoYXQgY2FuIHNhZmVseSB0cmF2ZWwgYWxvbmcgYSByb2FkLCByaXZlciwgb3Igc2VhLWxhbmUgaW4gb25lIHNlYXNvbi4nLFxuICAgIGV4YW1wbGU6ICdSZWFsIGxpZmU6IEhvdyBtYW55IGRlbGl2ZXJ5IHRydWNrcyBjYW4gY3Jvc3MgYSBicmlkZ2UgaW4gb25lIGhvdXIgd2l0aG91dCBhIHRyYWZmaWMgamFtLicsXG4gIH0sXG4gIGF0dHJpdGlvbjoge1xuICAgIHRlcm06ICdBdHRyaXRpb24nLFxuICAgIGRlZmluaXRpb246ICdUaGUgZ3JhZHVhbCBsb3NzIG9mIHN1cHBsaWVzIGR1cmluZyBhIHRyaXAgYmVjYXVzZSBvZiByb3VnaCB0ZXJyYWluLCBzdG9ybXMsIG9yIG92ZXJsb2FkZWQgcm9hZHMuJyxcbiAgICBleGFtcGxlOiAnUmVhbCBsaWZlOiBTcG9pbGVkIHByb2R1Y2Ugd2hlbiBhIHNoaXBtZW50IGdldHMgZGVsYXllZCBieSBhIGJsaXp6YXJkLicsXG4gIH0sXG4gIHRhcmlmZjoge1xuICAgIHRlcm06ICdUYXJpZmYnLFxuICAgIGRlZmluaXRpb246ICdBIGZlZSBvciB0YXggY29sbGVjdGVkIG9uIGdvb2RzIHBhc3NpbmcgdGhyb3VnaCBhIHBvcnQgb3IgYm9yZGVyIHRyYWRlIHJvdXRlLicsXG4gICAgZXhhbXBsZTogJ1JlYWwgbGlmZTogUG9ydCBmZWVzIHRoYXQgaGVscCBmdW5kIGhhcmJvciBtYWludGVuYW5jZSBhbmQgcHVibGljIHNlcnZpY2VzLicsXG4gIH0sXG4gIGNvaGVzaW9uOiB7XG4gICAgdGVybTogJ0ltcGVyaWFsIENvaGVzaW9uJyxcbiAgICBkZWZpbml0aW9uOiAnSG93IHVuaXRlZCwgd2VsbC1mZWQsIGFuZCBzdGFibGUgdGhlIHdob2xlIGVtcGlyZSBpcy4gS2VlcCBDb2hlc2lvbiBhYm92ZSAwJSBhY3Jvc3MgYWxsIGZpdmUgZXJhcyB0byB3aW4hJyxcbiAgICBleGFtcGxlOiAnUmVhbCBsaWZlOiBDb21tdW5pdHkgdHJ1c3Qgd2hlbiBzY2hvb2xzLCByb2FkcywgYW5kIGVtZXJnZW5jeSBzZXJ2aWNlcyBhbGwgd29yayByZWxpYWJseS4nLFxuICB9LFxuICBib3R0bGVuZWNrOiB7XG4gICAgdGVybTogJ0JvdHRsZW5lY2snLFxuICAgIGRlZmluaXRpb246ICdBIG5hcnJvdyBvciBkYW1hZ2VkIHJvdXRlIHdoZXJlIGRlbWFuZCBpcyBoaWdoZXIgdGhhbiBjYXBhY2l0eSwgc2xvd2luZyBldmVyeXRoaW5nIGRvd24uJyxcbiAgICBleGFtcGxlOiAnUmVhbCBsaWZlOiBBIGZvdXItbGFuZSBoaWdod2F5IG5hcnJvd2luZyB0byBvbmUgbGFuZSBkdXJpbmcgcm9hZCBjb25zdHJ1Y3Rpb24uJyxcbiAgfSxcbiAgZ3JhbmFyeToge1xuICAgIHRlcm06ICdHcmFuYXJ5JyxcbiAgICBkZWZpbml0aW9uOiAnQSBwcm90ZWN0ZWQgc3RvcmVob3VzZSB0aGF0IGtlZXBzIGV4dHJhIGdyYWluIGRyeSBhbmQgc2FmZSBmb3Igd2ludGVyIG9yIGRyb3VnaHQgc2Vhc29ucy4nLFxuICAgIGV4YW1wbGU6ICdSZWFsIGxpZmU6IEEgcGFudHJ5IGF0IGhvbWUgb3IgYSBjaXR5XHUyMDE5cyBlbWVyZ2VuY3kgZm9vZCBiYW5rLicsXG4gIH0sXG4gIHVwa2VlcDoge1xuICAgIHRlcm06ICdVcGtlZXAnLFxuICAgIGRlZmluaXRpb246ICdUaGUgcmVndWxhciBnb2xkIGNvc3QgcGFpZCBlYWNoIHNlYXNvbiB0byBtYWludGFpbiByb2FkcywgZ2Fycmlzb25zLCBhbmQgcHVibGljIGJ1aWxkaW5ncy4nLFxuICAgIGV4YW1wbGU6ICdSZWFsIGxpZmU6IE1vbnRobHkgdXRpbGl0eSBiaWxscyBhbmQgaG9tZSByZXBhaXJzLicsXG4gIH0sXG4gIG1vbnNvb246IHtcbiAgICB0ZXJtOiAnTW9uc29vbicsXG4gICAgZGVmaW5pdGlvbjogJ0EgcHJlZGljdGFibGUgc2Vhc29uYWwgd2luZCB0aGF0IGJyaW5ncyBoZWF2eSByYWluc1x1MjAxNGdyZWF0IGZvciByaXZlciBmYXJtaW5nLCBidXQgdG91Z2ggb24gdW5icmlkZ2VkIHJvYWRzLicsXG4gICAgZXhhbXBsZTogJ1JlYWwgbGlmZTogU2Vhc29uYWwgcmFpbnkgcGVyaW9kcyB0aGF0IGZhcm1lcnMgcmVseSBvbiB0byBmaWxsIHJlc2Vydm9pcnMuJyxcbiAgfSxcbiAgdHJlYXR5OiB7XG4gICAgdGVybTogJ1RyZWF0eScsXG4gICAgZGVmaW5pdGlvbjogJ0EgZm9ybWFsIHdyaXR0ZW4gYWdyZWVtZW50IGJldHdlZW4gdHdvIHBvd2VycyB0byB0cmFkZSwga2VlcCBwZWFjZSwgb3IgaGVscCBlYWNoIG90aGVyLicsXG4gICAgZXhhbXBsZTogJ1JlYWwgbGlmZTogSW50ZXJuYXRpb25hbCB0cmFkZSBhbmQgY2xpbWF0ZSBhZ3JlZW1lbnRzIHNpZ25lZCBiZXR3ZWVuIGNvdW50cmllcy4nLFxuICB9LFxuICBpbmZyYXN0cnVjdHVyZToge1xuICAgIHRlcm06ICdJbmZyYXN0cnVjdHVyZScsXG4gICAgZGVmaW5pdGlvbjogJ1BoeXNpY2FsIHN0cnVjdHVyZXMgbGlrZSBwYXZlZCByb2Fkcywgc3RvbmUgYnJpZGdlcywgcG9ydHMsIGFuZCBncmFuYXJpZXMgdGhhdCBoZWxwIGFuIGVtcGlyZSBydW4gc21vb3RobHkuJyxcbiAgICBleGFtcGxlOiAnUmVhbCBsaWZlOiBCcmlkZ2VzLCB3YXRlciBwaXBlcywgcG93ZXIgZ3JpZHMsIGFuZCByYWlsd2F5cy4nLFxuICB9LFxuICByZXNlcnZlOiB7XG4gICAgdGVybTogJ1Jlc2VydmUnLFxuICAgIGRlZmluaXRpb246ICdFeHRyYSBmb29kIG9yIGdvbGQgc2F2ZWQgZHVyaW5nIGdvb2QgdGltZXMgc28geW91IGFyZSByZWFkeSBmb3Igc3VkZGVuIGVtZXJnZW5jaWVzLicsXG4gICAgZXhhbXBsZTogJ1JlYWwgbGlmZTogU2F2aW5nIHBhcnQgb2YgYW4gYWxsb3dhbmNlIG9yIHBheWNoZWNrIGZvciBhIHJhaW55IGRheS4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHN0ZXA6IDEsXG4gICAgdGl0bGU6ICdTdGVwIDEgb2YgMyBcdTIwMTQgQ2FtcGFpZ24gTWFwICYgU3VwcGx5IExpbmVzJyxcbiAgICBib2R5OiAnVGFwIGFueSBwcm92aW5jZSBvciBkYXNoZWQgcm91dGUgb24gdGhlIG1hcCB0byBpbnNwZWN0IGl0cyBHcmFpbiwgVGVycmFpbiwgYW5kIFRocm91Z2hwdXQuIEdyZWVuIHBpcHMgbWVhbiBzbW9vdGggZGVsaXZlcnk7IGFtYmVyIG9yIHJlZCBtZWFucyBhIGJvdHRsZW5lY2sgbmVlZHMgYW4gdXBncmFkZSEnLFxuICAgIHRhcmdldFBhbmVsOiAnbWFwJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDIsXG4gICAgdGl0bGU6ICdTdGVwIDIgb2YgMyBcdTIwMTQgR3JhbmFyeSAmIFRyZWFzdXJ5IExlZGdlcicsXG4gICAgYm9keTogJ1N3aXRjaCB0byB0aGUgR3JhbmFyeSAmIFRyZWFzdXJ5IHRhYiB0byBjb21wYXJlIGV2ZXJ5IHByb3ZpbmNlXHUyMDE5cyBmb29kIHN1cnBsdXMgYW5kIHVwa2VlcC4gU2VuZCBncmFpbiBmcm9tIFNhZmZyb24gRGVsdGEgdG8gaHVuZ3J5IG1vdW50YWluIGZvcnRzLCBvciBidWlsZCBHcmFuYXJpZXMuJyxcbiAgICB0YXJnZXRQYW5lbDogJ2xlZGdlcicsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAzLFxuICAgIHRpdGxlOiAnU3RlcCAzIG9mIDMgXHUyMDE0IFRyZWF0aWVzICYgQWR2YW5jaW5nIFNlYXNvbnMnLFxuICAgIGJvZHk6ICdWaXNpdCB0aGUgRGlwbG9tYXRpYyBUYWJsZSB0byBzZWFsIHRyZWF0aWVzIHRoYXQgcHJvdGVjdCB5b3VyIGJvcmRlcnMgYW5kIGJvb3N0IGluY29tZS4gV2hlbiByZWFkeSwgcHJlc3MgXHUyMDFDQWR2YW5jZSBTZWFzb25cdTIwMUQgdG8gcHJvZ3Jlc3MgdGhyb3VnaCBhbGwgRml2ZSBFcmFzIScsXG4gICAgdGFyZ2V0UGFuZWw6ICdkaXBsb21hY3knLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfUE9QVVBTOiBSZWNvcmQ8c3RyaW5nLCBDb25jZXB0UG9wdXBEYXRhPiA9IHtcbiAgbW9uc29vbjoge1xuICAgIGlkOiAnbW9uc29vbicsXG4gICAgcmliYm9uOiAnU2Vhc29uYWwgV2VhdGhlciBBbGVydCcsXG4gICAgdGl0bGU6ICdcdUQ4M0NcdURGMjdcdUZFMEYgTW9uc29vbiBGbG9vZHMgSGF2ZSBBcnJpdmVkIScsXG4gICAgYm9keUh0bWw6XG4gICAgICAnSGVhdnkgc2Vhc29uYWwgcmFpbnMgc3dlbGwgeW91ciByaXZlcnMuIFVuYnJpZGdlZCByaXZlciBjcm9zc2luZ3MgbG9zZSA8c3Ryb25nPjI4JSB0aHJvdWdocHV0PC9zdHJvbmc+LCBhbmQgbXVkZHkgcGxhaW5zIHNsb3cgY29udm95c1x1MjAxNGJ1dCA8c3Ryb25nPlNhZmZyb24gRGVsdGE8L3N0cm9uZz4gcHJvZHVjZXMgYm9udXMgaGFydmVzdCBncmFpbiEnLFxuICAgIHJlYWxXb3JsZEh0bWw6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIExpbms6PC9zdHJvbmc+IEp1c3QgbGlrZSBhbmNpZW50IGVuZ2luZWVycyBidWlsdCBzdG9uZSBhcmNoIGJyaWRnZXMgdG8ga2VlcCB0cmFkZSBtb3ZpbmcgZHVyaW5nIGZsb29kcywgbW9kZXJuIGNpdGllcyBidWlsZCBlbGV2YXRlZCBoaWdod2F5cyBhbmQgZmxvb2QgYmFycmllcnMuJyxcbiAgfSxcbiAgd2ludGVyOiB7XG4gICAgaWQ6ICd3aW50ZXInLFxuICAgIHJpYmJvbjogJ1NlYXNvbmFsIFdlYXRoZXIgQWxlcnQnLFxuICAgIHRpdGxlOiAnXHUyNzQ0XHVGRTBGIFdpbnRlciBGcmVlemUgR3JpcHMgdGhlIE1vdW50YWlucyEnLFxuICAgIGJvZHlIdG1sOlxuICAgICAgJ1Nub3dkcmlmdHMgY3V0IG1vdW50YWluIHBhc3MgY2FwYWNpdHkgYnkgPHN0cm9uZz40NSU8L3N0cm9uZz4gd2hpbGUgZXZlcnkgcHJvdmluY2UgYnVybnMgPHN0cm9uZz4rMjAlIGV4dHJhIGdyYWluPC9zdHJvbmc+IGZvciB3YXJtdGguIFNlbmQgZ3JhaW4gZWFybHkgb3IgdXBncmFkZSBtb3VudGFpbiByb2FkcyB0byBhdm9pZCBzaG9ydGFnZXMhJyxcbiAgICByZWFsV29ybGRIdG1sOlxuICAgICAgJzxzdHJvbmc+UmVhbC1Xb3JsZCBMaW5rOjwvc3Ryb25nPiBIZWF0aW5nIGJpbGxzIGFuZCBmb29kIGxvZ2lzdGljcyBib3RoIHNwaWtlIGluIHdpbnRlclx1MjAxNHN0b2NraW5nIHJlc2VydmVzIGFoZWFkIG9mIHRpbWUgcHJldmVudHMgY29zdGx5IGVtZXJnZW5jeSBzaG9ydGFnZXMuJyxcbiAgfSxcbiAgYm90dGxlbmVjazoge1xuICAgIGlkOiAnYm90dGxlbmVjaycsXG4gICAgcmliYm9uOiAnTG9naXN0aWNzIEFkdmlzb3J5JyxcbiAgICB0aXRsZTogJ1x1MjZBMFx1RkUwRiBNb3VudGFpbiBQYXNzIEJvdHRsZW5lY2sgRGV0ZWN0ZWQnLFxuICAgIGJvZHlIdG1sOlxuICAgICAgJ09uZSBvZiB5b3VyIHN1cHBseSByb3V0ZXMgaXMgY2FycnlpbmcgbW9yZSBkZW1hbmQgdGhhbiBpdHMgdGVycmFpbiBjYW4gaGFuZGxlLCBjYXVzaW5nIDxzdHJvbmc+YXR0cml0aW9uPC9zdHJvbmc+IChsb3N0IHN1cHBsaWVzKS4gVGFwIHRoZSByZWQgcm91dGUgb24gdGhlIENhbXBhaWduIE1hcCB0byB1cGdyYWRlIGl0LCBvciBzaWduIGEgdHJlYXR5IHRvIGVhc2UgYm9yZGVyIHN0cmFpbi4nLFxuICAgIHJlYWxXb3JsZEh0bWw6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIExpbms6PC9zdHJvbmc+IFN1cHBseSBib3R0bGVuZWNrcyBoYXBwZW4gd2hlbmV2ZXIgb25lIG5hcnJvdyBsaW5rXHUyMDE0bGlrZSBhIGNyb3dkZWQgcG9ydCBvciBtb3VudGFpbiB0dW5uZWxcdTIwMTRjYW5ub3Qga2VlcCB1cCB3aXRoIGRlbWFuZC4nLFxuICB9LFxuICB0cmVhdHlfZXhwaXJlZDoge1xuICAgIGlkOiAndHJlYXR5X2V4cGlyZWQnLFxuICAgIHJpYmJvbjogJ0RpcGxvbWF0aWMgRGlzcGF0Y2gnLFxuICAgIHRpdGxlOiAnXHVEODNEXHVEQ0RDIEEgRGlwbG9tYXRpYyBUcmVhdHkgSGFzIEV4cGlyZWQnLFxuICAgIGJvZHlIdG1sOlxuICAgICAgJ09uZSBvZiB5b3VyIG5laWdoYm9yaW5nIHBvd2VycyBubyBsb25nZXIgaGFzIGFuIGFjdGl2ZSB0cmVhdHkuIFdpdGhvdXQgYW4gYWdyZWVtZW50LCBib3JkZXIgc3VwcGx5IHJvdXRlcyBsb3NlIHRoZWlyIHNhZmV0eSBib251cyBhbmQgdHJ1c3Qgc2xvd2x5IGZhZGVzLiBWaXNpdCB0aGUgPHN0cm9uZz5EaXBsb21hdGljIFRhYmxlPC9zdHJvbmc+IHRvIHJlbmV3IG9yIGNob29zZSBhIG5ldyBwYWN0LicsXG4gICAgcmVhbFdvcmxkSHRtbDpcbiAgICAgICc8c3Ryb25nPlJlYWwtV29ybGQgTGluazo8L3N0cm9uZz4gVHJhZGUgYWdyZWVtZW50cyBhbmQgY29udHJhY3RzIGhhdmUgcmVuZXdhbCBkYXRlcyBzbyBwYXJ0bmVycyBjYW4gcmVuZWdvdGlhdGUgZmFpciB0ZXJtcyBhcyBjb25kaXRpb25zIGNoYW5nZS4nLFxuICB9LFxufTtcbiIsICJpbXBvcnQge1xuICBDT05DRVBUX1BPUFVQUyxcbiAgRVJBUyxcbiAgU0VBU09OX0lORk8sXG4gIFRSRUFUWV9DT05GSUcsXG4gIGNyZWF0ZUluaXRpYWxGYWN0aW9ucyxcbiAgY3JlYXRlSW5pdGlhbFJlZ2lvbnMsXG4gIGNyZWF0ZUluaXRpYWxSb3V0ZXMsXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIENvbmNlcHRQb3B1cERhdGEsXG4gIEVyYUNvbmZpZyxcbiAgRmFjdGlvbixcbiAgUGFuZWxJZCxcbiAgUmVnaW9uLFxuICBTZWFzb25JZCxcbiAgU2ltdWxhdGlvblN0YXRlLFxuICBTdXBwbHlSb3V0ZSxcbiAgVHJlYXR5VHlwZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNFQVNPTl9PUkRFUjogU2Vhc29uSWRbXSA9IFsnZHJ5JywgJ21vbnNvb24nLCAnd2ludGVyJ107XG5cbmV4cG9ydCBjbGFzcyBJbXBlcmlhbFNpbXVsYXRpb24ge1xuICBzdGF0ZTogU2ltdWxhdGlvblN0YXRlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmJ1aWxkRnJlc2hTdGF0ZSgpO1xuICAgIHRoaXMucmVjYWxjdWxhdGVOZXR3b3JrKCk7XG4gIH1cblxuICBidWlsZEZyZXNoU3RhdGUoKTogU2ltdWxhdGlvblN0YXRlIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgYWN0aXZlUGFuZWw6ICdtYXAnLFxuICAgICAgdHVybjogMSxcbiAgICAgIG1heFR1cm5zOiAxNSxcbiAgICAgIGVyYTogMSxcbiAgICAgIHNlYXNvbjogJ2RyeScsXG4gICAgICBjb2hlc2lvbjogODAsXG4gICAgICBnb2xkOiAyMjAsXG4gICAgICBzY29yZTogMCxcbiAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgc2VsZWN0ZWRSZWdpb25JZDogJ3ZhbGVyaWEnLFxuICAgICAgc2VsZWN0ZWRSb3V0ZUlkOiBudWxsLFxuICAgICAgcmVnaW9uczogY3JlYXRlSW5pdGlhbFJlZ2lvbnMoKSxcbiAgICAgIHJvdXRlczogY3JlYXRlSW5pdGlhbFJvdXRlcygpLFxuICAgICAgZmFjdGlvbnM6IGNyZWF0ZUluaXRpYWxGYWN0aW9ucygpLFxuICAgICAgc2VlbkNvbmNlcHRzOiBbXSxcbiAgICAgIHBlbmRpbmdQb3B1cHM6IFtdLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IGZhbHNlLFxuICAgICAgdHV0b3JpYWxTdGVwOiAwLFxuICAgICAgbGFzdFR1cm5TdW1tYXJ5OiAnRXJhIEkgYmVnaW5zLiBJbnNwZWN0IHlvdXIgc3VwcGx5IHJvdXRlcyBhbmQgcHJlcGFyZSByZXNlcnZlcy4nLFxuICAgICAgc2hpcG1lbnRzU2VudDogMCxcbiAgICAgIHVwZ3JhZGVzQnVpbHQ6IDAsXG4gICAgICB0cmVhdGllc1NpZ25lZDogMCxcbiAgICB9O1xuICB9XG5cbiAgc3RhcnROZXdDYW1wYWlnbih3aXRoVHV0b3JpYWw6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5idWlsZEZyZXNoU3RhdGUoKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gd2l0aFR1dG9yaWFsO1xuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID0gMDtcbiAgICB0aGlzLnJlY2FsY3VsYXRlTmV0d29yaygpO1xuICB9XG5cbiAgZ2V0Q3VycmVudEVyYSgpOiBFcmFDb25maWcge1xuICAgIHJldHVybiBFUkFTW01hdGgubWluKEVSQVMubGVuZ3RoIC0gMSwgTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5lcmEgLSAxKSldO1xuICB9XG5cbiAgZ2V0UmVnaW9uKGlkOiBzdHJpbmcpOiBSZWdpb24gfCB1bmRlZmluZWQge1xuICAgIHJldHVybiB0aGlzLnN0YXRlLnJlZ2lvbnMuZmluZCgocikgPT4gci5pZCA9PT0gaWQpO1xuICB9XG5cbiAgZ2V0Um91dGUoaWQ6IHN0cmluZyk6IFN1cHBseVJvdXRlIHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5yb3V0ZXMuZmluZCgocikgPT4gci5pZCA9PT0gaWQpO1xuICB9XG5cbiAgZ2V0VG90YWxHcmFpbigpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLnJvdW5kKHRoaXMuc3RhdGUucmVnaW9ucy5yZWR1Y2UoKHN1bSwgcikgPT4gc3VtICsgci5ncmFpbiwgMCkpO1xuICB9XG5cbiAgZ2V0UHJvamVjdGVkTmV0R29sZCgpOiBudW1iZXIge1xuICAgIGxldCBuZXQgPSAwO1xuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnN0YXRlLnJlZ2lvbnMpIHtcbiAgICAgIG5ldCArPSByLmdvbGRJbmNvbWUgLSByLnVwa2VlcDtcbiAgICB9XG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMuc3RhdGUuZmFjdGlvbnMpIHtcbiAgICAgIGlmIChmLmFjdGl2ZVRyZWF0eSkge1xuICAgICAgICBuZXQgKz0gVFJFQVRZX0NPTkZJR1tmLmFjdGl2ZVRyZWF0eS50eXBlXS5nb2xkUGVyVHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIE1hdGgucm91bmQobmV0KTtcbiAgfVxuXG4gIGdldFJlZ2lvblNlYXNvbkRlbHRhKHJlZ2lvbjogUmVnaW9uKTogeyBwcm9kOiBudW1iZXI7IGRlbWFuZDogbnVtYmVyOyBuZXQ6IG51bWJlciB9IHtcbiAgICBjb25zdCBlcmFDZmcgPSB0aGlzLmdldEN1cnJlbnRFcmEoKTtcbiAgICBjb25zdCBzZWFzb25DZmcgPSBTRUFTT05fSU5GT1t0aGlzLnN0YXRlLnNlYXNvbl07XG4gICAgbGV0IHByb2QgPSByZWdpb24uZ3JhaW5Qcm9kO1xuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ21vbnNvb24nICYmIHJlZ2lvbi50ZXJyYWluID09PSAncml2ZXInKSB7XG4gICAgICBwcm9kID0gTWF0aC5yb3VuZChwcm9kICogMS4yNSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICAgIHByb2QgPSBNYXRoLnJvdW5kKHByb2QgKiAwLjg1KTtcbiAgICB9XG4gICAgcHJvZCArPSByZWdpb24uZ3JhbmFyeUxldmVsICogNjtcblxuICAgIGNvbnN0IGRlbWFuZCA9IE1hdGgucm91bmQocmVnaW9uLmdyYWluRGVtYW5kICogZXJhQ2ZnLmRlbWFuZE11bHRpcGxpZXIgKiBzZWFzb25DZmcuZGVtYW5kTW9kKTtcbiAgICByZXR1cm4geyBwcm9kLCBkZW1hbmQsIG5ldDogcHJvZCAtIGRlbWFuZCB9O1xuICB9XG5cbiAgcmVjYWxjdWxhdGVOZXR3b3JrKCk6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbkNmZyA9IFNFQVNPTl9JTkZPW3RoaXMuc3RhdGUuc2Vhc29uXTtcbiAgICBjb25zdCBlcmFDZmcgPSB0aGlzLmdldEN1cnJlbnRFcmEoKTtcblxuICAgIGZvciAoY29uc3Qgcm91dGUgb2YgdGhpcy5zdGF0ZS5yb3V0ZXMpIHtcbiAgICAgIGxldCB3ZWF0aGVyTXVsdCA9IHNlYXNvbkNmZy50ZXJyYWluTW9kW3JvdXRlLnRlcnJhaW5dID8/IDEuMDtcbiAgICAgIC8vIFJpdmVyIGJyaWRnZXMgbWl0aWdhdGUgbW9uc29vbiBmbG9vZGluZyBwZW5hbHRpZXNcbiAgICAgIGlmIChyb3V0ZS50ZXJyYWluID09PSAncml2ZXInICYmIHRoaXMuc3RhdGUuc2Vhc29uID09PSAnbW9uc29vbicgJiYgcm91dGUudXBncmFkZUxldmVsID49IDEpIHtcbiAgICAgICAgd2VhdGhlck11bHQgPSBNYXRoLm1pbigxLjAsIHdlYXRoZXJNdWx0ICsgMC4yMik7XG4gICAgICB9XG4gICAgICAvLyBNb3VudGFpbiByb2FkIHVwZ3JhZGVzIG1pdGlnYXRlIHdpbnRlciBmcmVlemVcbiAgICAgIGlmIChyb3V0ZS50ZXJyYWluID09PSAnbW91bnRhaW4nICYmIHRoaXMuc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJyAmJiByb3V0ZS51cGdyYWRlTGV2ZWwgPj0gMSkge1xuICAgICAgICB3ZWF0aGVyTXVsdCA9IE1hdGgubWluKDAuOTUsIHdlYXRoZXJNdWx0ICsgMC4yMik7XG4gICAgICB9XG5cbiAgICAgIC8vIFRyZWF0eSBib251cyBmb3IgdGhlIGZhY3Rpb24gZ3VhcmRpbmcgdGhpcyBjb3JyaWRvclxuICAgICAgbGV0IHRyZWF0eUJvbnVzID0gMS4wO1xuICAgICAgY29uc3QgZmFjdGlvbiA9IHRoaXMuc3RhdGUuZmFjdGlvbnMuZmluZCgoZikgPT4gZi5yb3V0ZUlkID09PSByb3V0ZS5pZCk7XG4gICAgICBpZiAoZmFjdGlvbj8uYWN0aXZlVHJlYXR5KSB7XG4gICAgICAgIHRyZWF0eUJvbnVzICs9IFRSRUFUWV9DT05GSUdbZmFjdGlvbi5hY3RpdmVUcmVhdHkudHlwZV0ucm91dGVCb251cztcbiAgICAgIH0gZWxzZSBpZiAoZmFjdGlvbiAmJiBmYWN0aW9uLnRydXN0IDwgNDUpIHtcbiAgICAgICAgdHJlYXR5Qm9udXMgLT0gMC4xNTsgLy8gQm9yZGVyIHJhaWRzIHJlZHVjZSB0aHJvdWdocHV0XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHVwZ3JhZGVNdWx0ID0gMSArIHJvdXRlLnVwZ3JhZGVMZXZlbCAqIDAuNDU7XG4gICAgICByb3V0ZS5lZmZlY3RpdmVDYXBhY2l0eSA9IE1hdGgubWF4KFxuICAgICAgICAxNSxcbiAgICAgICAgTWF0aC5yb3VuZChyb3V0ZS5iYXNlQ2FwYWNpdHkgKiB1cGdyYWRlTXVsdCAqIHdlYXRoZXJNdWx0ICogdHJlYXR5Qm9udXMpXG4gICAgICApO1xuXG4gICAgICAvLyBFc3RpbWF0ZSBzdXBwbHkgbG9hZCBiYXNlZCBvbiBjb25uZWN0ZWQgcmVnaW9ucycgZGVtYW5kXG4gICAgICBjb25zdCBmcm9tUiA9IHRoaXMuZ2V0UmVnaW9uKHJvdXRlLmZyb20pO1xuICAgICAgY29uc3QgdG9SID0gdGhpcy5nZXRSZWdpb24ocm91dGUudG8pO1xuICAgICAgY29uc3QgY29tYmluZWREZW1hbmQgPVxuICAgICAgICAoKGZyb21SPy5ncmFpbkRlbWFuZCA/PyAyNSkgKyAodG9SPy5ncmFpbkRlbWFuZCA/PyAyNSkpICogMC41NiAqIGVyYUNmZy5kZW1hbmRNdWx0aXBsaWVyICogc2Vhc29uQ2ZnLmRlbWFuZE1vZDtcbiAgICAgIHJvdXRlLmN1cnJlbnRMb2FkID0gTWF0aC5yb3VuZChjb21iaW5lZERlbWFuZCk7XG5cbiAgICAgIGNvbnN0IHJhdGlvID0gcm91dGUuY3VycmVudExvYWQgLyByb3V0ZS5lZmZlY3RpdmVDYXBhY2l0eTtcbiAgICAgIGlmIChyYXRpbyA+PSAwLjk2KSB7XG4gICAgICAgIHJvdXRlLnN0YXR1cyA9ICdjcml0JztcbiAgICAgICAgcm91dGUuYXR0cml0aW9uUmF0ZSA9IE1hdGgubWluKDAuNCwgKHJhdGlvIC0gMC44NSkgKiAwLjQ1KTtcbiAgICAgIH0gZWxzZSBpZiAocmF0aW8gPj0gMC43OCkge1xuICAgICAgICByb3V0ZS5zdGF0dXMgPSAnd2Fybic7XG4gICAgICAgIHJvdXRlLmF0dHJpdGlvblJhdGUgPSBNYXRoLm1heCgwLjA0LCAocmF0aW8gLSAwLjc4KSAqIDAuMjUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcm91dGUuc3RhdHVzID0gJ29rJztcbiAgICAgICAgcm91dGUuYXR0cml0aW9uUmF0ZSA9IDA7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLyoqIEZpbmQgYmVzdCByb3V0ZSBhdHRyaXRpb24gYmV0d2VlbiB0d28gcmVnaW9ucyAoZGlyZWN0IG9yIDItaG9wIHZpYSBWYWxlcmlhKSAqL1xuICBlc3RpbWF0ZVNoaXBtZW50KGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcsIGFtb3VudDogbnVtYmVyKToge1xuICAgIGNvc3RHb2xkOiBudW1iZXI7XG4gICAgZGVsaXZlcmVkOiBudW1iZXI7XG4gICAgYXR0cml0aW9uTG9zdDogbnVtYmVyO1xuICAgIHJvdXRlTmFtZTogc3RyaW5nO1xuICB9IHtcbiAgICBjb25zdCBjb3N0R29sZCA9IGFtb3VudCA8PSAyMCA/IDE1IDogYW1vdW50IDw9IDQwID8gMjUgOiAzNTtcbiAgICBjb25zdCBkaXJlY3QgPSB0aGlzLnN0YXRlLnJvdXRlcy5maW5kKFxuICAgICAgKHIpID0+IChyLmZyb20gPT09IGZyb21JZCAmJiByLnRvID09PSB0b0lkKSB8fCAoci5mcm9tID09PSB0b0lkICYmIHIudG8gPT09IGZyb21JZClcbiAgICApO1xuICAgIGxldCBsb3NzUmF0ZSA9IDAuMDg7XG4gICAgbGV0IHJvdXRlTmFtZSA9ICdJbXBlcmlhbCBSZWxheSB2aWEgVmFsZXJpYSc7XG4gICAgaWYgKGRpcmVjdCkge1xuICAgICAgbG9zc1JhdGUgPSBkaXJlY3QuYXR0cml0aW9uUmF0ZTtcbiAgICAgIHJvdXRlTmFtZSA9IGRpcmVjdC5uYW1lO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBob3AxID0gdGhpcy5zdGF0ZS5yb3V0ZXMuZmluZChcbiAgICAgICAgKHIpID0+IChyLmZyb20gPT09IGZyb21JZCAmJiByLnRvID09PSAndmFsZXJpYScpIHx8IChyLmZyb20gPT09ICd2YWxlcmlhJyAmJiByLnRvID09PSBmcm9tSWQpXG4gICAgICApO1xuICAgICAgY29uc3QgaG9wMiA9IHRoaXMuc3RhdGUucm91dGVzLmZpbmQoXG4gICAgICAgIChyKSA9PiAoci5mcm9tID09PSB0b0lkICYmIHIudG8gPT09ICd2YWxlcmlhJykgfHwgKHIuZnJvbSA9PT0gJ3ZhbGVyaWEnICYmIHIudG8gPT09IHRvSWQpXG4gICAgICApO1xuICAgICAgbG9zc1JhdGUgPSBNYXRoLm1pbigwLjQyLCAoaG9wMT8uYXR0cml0aW9uUmF0ZSA/PyAwLjA2KSArIChob3AyPy5hdHRyaXRpb25SYXRlID8/IDAuMDYpICsgMC4wNCk7XG4gICAgfVxuICAgIGNvbnN0IGF0dHJpdGlvbkxvc3QgPSBNYXRoLnJvdW5kKGFtb3VudCAqIGxvc3NSYXRlKTtcbiAgICBjb25zdCBkZWxpdmVyZWQgPSBNYXRoLm1heCg1LCBhbW91bnQgLSBhdHRyaXRpb25Mb3N0KTtcbiAgICByZXR1cm4geyBjb3N0R29sZCwgZGVsaXZlcmVkLCBhdHRyaXRpb25Mb3N0LCByb3V0ZU5hbWUgfTtcbiAgfVxuXG4gIHNlbmRHcmFpblNoaXBtZW50KGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcsIGFtb3VudDogbnVtYmVyKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGlmIChmcm9tSWQgPT09IHRvSWQpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0Nob29zZSB0d28gZGlmZmVyZW50IHByb3ZpbmNlcy4nIH07XG4gICAgY29uc3QgZnJvbVIgPSB0aGlzLmdldFJlZ2lvbihmcm9tSWQpO1xuICAgIGNvbnN0IHRvUiA9IHRoaXMuZ2V0UmVnaW9uKHRvSWQpO1xuICAgIGlmICghZnJvbVIgfHwgIXRvUikgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUHJvdmluY2Ugbm90IGZvdW5kLicgfTtcblxuICAgIGNvbnN0IGVzdCA9IHRoaXMuZXN0aW1hdGVTaGlwbWVudChmcm9tSWQsIHRvSWQsIGFtb3VudCk7XG4gICAgaWYgKHRoaXMuc3RhdGUuZ29sZCA8IGVzdC5jb3N0R29sZCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTmVlZCAke2VzdC5jb3N0R29sZH1nIGluIFRyZWFzdXJ5IHRvIGhpcmUgY29udm95IHdhZ29ucy5gIH07XG4gICAgfVxuICAgIGlmIChmcm9tUi5ncmFpbiA8IGFtb3VudCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgJHtmcm9tUi5uYW1lfSBvbmx5IGhhcyAke01hdGgucm91bmQoZnJvbVIuZ3JhaW4pfSBncmFpbiBhdmFpbGFibGUuYCB9O1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuZ29sZCAtPSBlc3QuY29zdEdvbGQ7XG4gICAgZnJvbVIuZ3JhaW4gLT0gYW1vdW50O1xuICAgIHRvUi5ncmFpbiA9IE1hdGgubWluKHRvUi5tYXhHcmFpbiwgdG9SLmdyYWluICsgZXN0LmRlbGl2ZXJlZCk7XG4gICAgdGhpcy5zdGF0ZS5zaGlwbWVudHNTZW50ICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNTtcblxuICAgIGNvbnN0IGxvc3NOb3RlID0gZXN0LmF0dHJpdGlvbkxvc3QgPiAwID8gYCAoJHtlc3QuYXR0cml0aW9uTG9zdH0gbG9zdCB0byByb3V0ZSBhdHRyaXRpb24pYCA6ICcgKHplcm8gYXR0cml0aW9uISknO1xuICAgIHJldHVybiB7XG4gICAgICBvazogdHJ1ZSxcbiAgICAgIG1lc3NhZ2U6IGBEZWxpdmVyZWQgJHtlc3QuZGVsaXZlcmVkfSBncmFpbiB0byAke3RvUi5uYW1lfSR7bG9zc05vdGV9LmAsXG4gICAgfTtcbiAgfVxuXG4gIHVwZ3JhZGVHcmFuYXJ5KHJlZ2lvbklkOiBzdHJpbmcpOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gICAgY29uc3QgcmVnaW9uID0gdGhpcy5nZXRSZWdpb24ocmVnaW9uSWQpO1xuICAgIGlmICghcmVnaW9uKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdQcm92aW5jZSBub3QgZm91bmQuJyB9O1xuICAgIGlmIChyZWdpb24uZ3JhbmFyeUxldmVsID49IDMpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYCR7cmVnaW9uLm5hbWV9IEdyYW5hcnkgaXMgYWxyZWFkeSBhdCBHcmFuZCBUaWVyLmAgfTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IDU1ICsgcmVnaW9uLmdyYW5hcnlMZXZlbCAqIDMwO1xuICAgIGlmICh0aGlzLnN0YXRlLmdvbGQgPCBjb3N0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7Y29zdH1nIHRvIGV4cGFuZCAke3JlZ2lvbi5uYW1lfVx1MjAxOXMgR3JhbmFyeS5gIH07XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuZ29sZCAtPSBjb3N0O1xuICAgIHJlZ2lvbi5ncmFuYXJ5TGV2ZWwgKz0gMTtcbiAgICByZWdpb24ubWF4R3JhaW4gKz0gNDU7XG4gICAgcmVnaW9uLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgcmVnaW9uLnN0YWJpbGl0eSArIDYpO1xuICAgIHRoaXMuc3RhdGUudXBncmFkZXNCdWlsdCArPSAxO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNDA7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiB0cnVlLFxuICAgICAgbWVzc2FnZTogYEV4cGFuZGVkICR7cmVnaW9uLm5hbWV9IEdyYW5hcnkgdG8gVGllciAke3JlZ2lvbi5ncmFuYXJ5TGV2ZWx9ICgrNiBncmFpbi9zZWFzb24sICs0NSBjYXBhY2l0eSkuYCxcbiAgICB9O1xuICB9XG5cbiAgdXBncmFkZVJvdXRlKHJvdXRlSWQ6IHN0cmluZyk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBjb25zdCByb3V0ZSA9IHRoaXMuZ2V0Um91dGUocm91dGVJZCk7XG4gICAgaWYgKCFyb3V0ZSkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUm91dGUgbm90IGZvdW5kLicgfTtcbiAgICBpZiAocm91dGUudXBncmFkZUxldmVsID49IDIpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYCR7cm91dGUubmFtZX0gaXMgYWxyZWFkeSBmdWxseSBlbmdpbmVlcmVkIWAgfTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IHJvdXRlLnVwZ3JhZGVMZXZlbCA9PT0gMCA/IDYwIDogOTA7XG4gICAgaWYgKHRoaXMuc3RhdGUuZ29sZCA8IGNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYE5lZWQgJHtjb3N0fWcgdG8gdXBncmFkZSAke3JvdXRlLm5hbWV9LmAgfTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5nb2xkIC09IGNvc3Q7XG4gICAgcm91dGUudXBncmFkZUxldmVsICs9IDE7XG4gICAgdGhpcy5zdGF0ZS51cGdyYWRlc0J1aWx0ICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSA1MDtcbiAgICB0aGlzLnJlY2FsY3VsYXRlTmV0d29yaygpO1xuXG4gICAgY29uc3QgbGFiZWwgPVxuICAgICAgcm91dGUudGVycmFpbiA9PT0gJ3JpdmVyJ1xuICAgICAgICA/ICdTdG9uZSBBcmNoIEJyaWRnZSdcbiAgICAgICAgOiByb3V0ZS50ZXJyYWluID09PSAnbW91bnRhaW4nXG4gICAgICAgICAgPyAnUmVpbmZvcmNlZCBNb3VudGFpbiBSb2FkJ1xuICAgICAgICAgIDogcm91dGUudGVycmFpbiA9PT0gJ2NvYXN0YWwnXG4gICAgICAgICAgICA/ICdIYXJib3IgQmVhY29uICYgRmxlZXQnXG4gICAgICAgICAgICA6ICdQYXZlZCBJbXBlcmlhbCBIaWdod2F5JztcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBtZXNzYWdlOiBgQnVpbHQgJHtsYWJlbH0gb24gJHtyb3V0ZS5uYW1lfSEgQ2FwYWNpdHkgaXMgbm93ICR7cm91dGUuZWZmZWN0aXZlQ2FwYWNpdHl9LmAsXG4gICAgfTtcbiAgfVxuXG4gIHNpZ25UcmVhdHkoZmFjdGlvbklkOiBzdHJpbmcsIHR5cGU6IFRyZWF0eVR5cGUpOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gICAgY29uc3QgZmFjdGlvbiA9IHRoaXMuc3RhdGUuZmFjdGlvbnMuZmluZCgoZikgPT4gZi5pZCA9PT0gZmFjdGlvbklkKTtcbiAgICBpZiAoIWZhY3Rpb24pIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0ZhY3Rpb24gbm90IGZvdW5kLicgfTtcbiAgICBjb25zdCBjZmcgPSBUUkVBVFlfQ09ORklHW3R5cGVdO1xuICAgIGlmICh0aGlzLnN0YXRlLmdvbGQgPCBjZmcuY29zdEdvbGQpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYE5lZWQgJHtjZmcuY29zdEdvbGR9ZyB0byBzZWFsICR7Y2ZnLm5hbWV9LmAgfTtcbiAgICB9XG4gICAgaWYgKGNmZy5jb3N0R3JhaW4gPiAwKSB7XG4gICAgICBjb25zdCBjYXBpdGFsID0gdGhpcy5nZXRSZWdpb24oJ3ZhbGVyaWEnKTtcbiAgICAgIGNvbnN0IGRlbHRhID0gdGhpcy5nZXRSZWdpb24oJ2RlbHRhJyk7XG4gICAgICBjb25zdCBkb25vciA9IGNhcGl0YWwgJiYgY2FwaXRhbC5ncmFpbiA+PSBjZmcuY29zdEdyYWluID8gY2FwaXRhbCA6IGRlbHRhO1xuICAgICAgaWYgKCFkb25vciB8fCBkb25vci5ncmFpbiA8IGNmZy5jb3N0R3JhaW4pIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTmVlZCAke2NmZy5jb3N0R3JhaW59IGdyYWluIGluIFZhbGVyaWEgb3IgU2FmZnJvbiBEZWx0YSBmb3IgR3JhaW4gQWlkLmAgfTtcbiAgICAgIH1cbiAgICAgIGRvbm9yLmdyYWluIC09IGNmZy5jb3N0R3JhaW47XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5nb2xkIC09IGNmZy5jb3N0R29sZDtcbiAgICBmYWN0aW9uLmFjdGl2ZVRyZWF0eSA9IHsgdHlwZSwgdHVybnNSZW1haW5pbmc6IGNmZy5kdXJhdGlvbiB9O1xuICAgIGZhY3Rpb24udHJ1c3QgPSBNYXRoLm1pbigxMDAsIGZhY3Rpb24udHJ1c3QgKyAxNik7XG4gICAgdGhpcy5zdGF0ZS50cmVhdGllc1NpZ25lZCArPSAxO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMzU7XG4gICAgdGhpcy5yZWNhbGN1bGF0ZU5ldHdvcmsoKTtcblxuICAgIHJldHVybiB7XG4gICAgICBvazogdHJ1ZSxcbiAgICAgIG1lc3NhZ2U6IGBTZWFsZWQgJHtjZmcubmFtZX0gd2l0aCAke2ZhY3Rpb24ubmFtZX0gZm9yICR7Y2ZnLmR1cmF0aW9ufSBzZWFzb25zIWAsXG4gICAgfTtcbiAgfVxuXG4gIGNhbmNlbFRyZWF0eShmYWN0aW9uSWQ6IHN0cmluZyk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBjb25zdCBmYWN0aW9uID0gdGhpcy5zdGF0ZS5mYWN0aW9ucy5maW5kKChmKSA9PiBmLmlkID09PSBmYWN0aW9uSWQpO1xuICAgIGlmICghZmFjdGlvbiB8fCAhZmFjdGlvbi5hY3RpdmVUcmVhdHkpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05vIGFjdGl2ZSB0cmVhdHkuJyB9O1xuICAgIGZhY3Rpb24uYWN0aXZlVHJlYXR5ID0gbnVsbDtcbiAgICBmYWN0aW9uLnRydXN0ID0gTWF0aC5tYXgoMTUsIGZhY3Rpb24udHJ1c3QgLSAxMik7XG4gICAgdGhpcy5yZWNhbGN1bGF0ZU5ldHdvcmsoKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogYEVuZGVkIHRyZWF0eSB3aXRoICR7ZmFjdGlvbi5uYW1lfS5gIH07XG4gIH1cblxuICBxdWV1ZUNvbmNlcHRPbmNlKGNvbmNlcHRJZDogc3RyaW5nLCBjdXN0b21Qb3B1cD86IENvbmNlcHRQb3B1cERhdGEpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoY29uY2VwdElkKSkgcmV0dXJuO1xuICAgIGNvbnN0IHBvcHVwID0gY3VzdG9tUG9wdXAgPz8gQ09OQ0VQVF9QT1BVUFNbY29uY2VwdElkXTtcbiAgICBpZiAoIXBvcHVwKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMucHVzaChjb25jZXB0SWQpO1xuICAgIHRoaXMuc3RhdGUucGVuZGluZ1BvcHVwcy5wdXNoKHBvcHVwKTtcbiAgfVxuXG4gIC8qKiBBZHZhbmNlIG9uZSBzZWFzb24sIHJlc29sdmUgc3VwcGx5IGZsb3csIGZvb2QsIHRyZWFzdXJ5LCB0cmVhdGllcywgYW5kIGVyYSB0cmFuc2l0aW9ucyAqL1xuICBhZHZhbmNlU2Vhc29uKCk6IHsgZXJhQ2hhbmdlZDogYm9vbGVhbjsgd2VhdGhlckNoYW5nZWQ6IGJvb2xlYW47IGdhbWVFbmRlZDogYm9vbGVhbiB9IHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgcmV0dXJuIHsgZXJhQ2hhbmdlZDogZmFsc2UsIHdlYXRoZXJDaGFuZ2VkOiBmYWxzZSwgZ2FtZUVuZGVkOiBmYWxzZSB9O1xuICAgIH1cblxuICAgIHRoaXMucmVjYWxjdWxhdGVOZXR3b3JrKCk7XG5cbiAgICAvLyAxLiBBdXRvbWF0aWMgc3VwcGx5IHJlZGlzdHJpYnV0aW9uIGFsb25nIGhlYWx0aHkgcm91dGVzIChzdXJwbHVzIC0+IGRlZmljaXQpXG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnN0YXRlLnJvdXRlcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuZ2V0UmVnaW9uKHJvdXRlLmZyb20pO1xuICAgICAgY29uc3QgYiA9IHRoaXMuZ2V0UmVnaW9uKHJvdXRlLnRvKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG4gICAgICBjb25zdCBkaWZmID0gYS5ncmFpbiAtIGIuZ3JhaW47XG4gICAgICBpZiAoTWF0aC5hYnMoZGlmZikgPiAxOCkge1xuICAgICAgICBjb25zdCB0cmFuc2ZlciA9IE1hdGgubWluKE1hdGguYWJzKGRpZmYpICogMC4yOCwgcm91dGUuZWZmZWN0aXZlQ2FwYWNpdHkgKiAwLjM1KTtcbiAgICAgICAgY29uc3QgZGVsaXZlcmVkID0gdHJhbnNmZXIgKiAoMSAtIHJvdXRlLmF0dHJpdGlvblJhdGUpO1xuICAgICAgICBpZiAoZGlmZiA+IDApIHtcbiAgICAgICAgICBhLmdyYWluIC09IHRyYW5zZmVyO1xuICAgICAgICAgIGIuZ3JhaW4gPSBNYXRoLm1pbihiLm1heEdyYWluLCBiLmdyYWluICsgZGVsaXZlcmVkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBiLmdyYWluIC09IHRyYW5zZmVyO1xuICAgICAgICAgIGEuZ3JhaW4gPSBNYXRoLm1pbihhLm1heEdyYWluLCBhLmdyYWluICsgZGVsaXZlcmVkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFJlZ2lvbmFsIHByb2R1Y3Rpb24sIGNvbnN1bXB0aW9uLCB0cmVhc3VyeSwgYW5kIHN0YWJpbGl0eVxuICAgIGxldCBzdGFydmVkUmVnaW9ucyA9IDA7XG4gICAgbGV0IGhlYWx0aHlSZWdpb25zID0gMDtcbiAgICBsZXQgbmV0R29sZCA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5zdGF0ZS5yZWdpb25zKSB7XG4gICAgICBjb25zdCB7IG5ldCB9ID0gdGhpcy5nZXRSZWdpb25TZWFzb25EZWx0YShyKTtcbiAgICAgIHIuZ3JhaW4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbihyLm1heEdyYWluLCByLmdyYWluICsgbmV0KSk7XG4gICAgICBuZXRHb2xkICs9IHIuZ29sZEluY29tZSAtIHIudXBrZWVwO1xuXG4gICAgICBpZiAoci5ncmFpbiA8IDgpIHtcbiAgICAgICAgc3RhcnZlZFJlZ2lvbnMgKz0gMTtcbiAgICAgICAgci5zdGFiaWxpdHkgPSBNYXRoLm1heCgxNSwgci5zdGFiaWxpdHkgLSAxNCk7XG4gICAgICB9IGVsc2UgaWYgKHIuZ3JhaW4gPj0gMzApIHtcbiAgICAgICAgaGVhbHRoeVJlZ2lvbnMgKz0gMTtcbiAgICAgICAgci5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHIuc3RhYmlsaXR5ICsgNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gRGlwbG9tYXRpYyB0cmVhdGllcyB0aWNrICYgY29oZXNpb24gZWZmZWN0c1xuICAgIGxldCB0cmVhdHlDb2hlc2lvbiA9IDA7XG4gICAgbGV0IHRyZWF0eUV4cGlyZWRUaGlzVHVybiA9IGZhbHNlO1xuICAgIGxldCBib3JkZXJVbnJlc3QgPSAwO1xuXG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMuc3RhdGUuZmFjdGlvbnMpIHtcbiAgICAgIGlmIChmLmFjdGl2ZVRyZWF0eSkge1xuICAgICAgICBjb25zdCBjZmcgPSBUUkVBVFlfQ09ORklHW2YuYWN0aXZlVHJlYXR5LnR5cGVdO1xuICAgICAgICBuZXRHb2xkICs9IGNmZy5nb2xkUGVyVHVybjtcbiAgICAgICAgdHJlYXR5Q29oZXNpb24gKz0gY2ZnLmNvaGVzaW9uQm9udXM7XG4gICAgICAgIGYudHJ1c3QgPSBNYXRoLm1pbigxMDAsIGYudHJ1c3QgKyAzKTtcbiAgICAgICAgZi5hY3RpdmVUcmVhdHkudHVybnNSZW1haW5pbmcgLT0gMTtcbiAgICAgICAgaWYgKGYuYWN0aXZlVHJlYXR5LnR1cm5zUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICBmLmFjdGl2ZVRyZWF0eSA9IG51bGw7XG4gICAgICAgICAgdHJlYXR5RXhwaXJlZFRoaXNUdXJuID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZi50cnVzdCA9IE1hdGgubWF4KDIwLCBmLnRydXN0IC0gNCk7XG4gICAgICAgIGlmIChmLnRydXN0IDwgNDgpIHtcbiAgICAgICAgICBib3JkZXJVbnJlc3QgKz0gMTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFJvdXRlIGJvdHRsZW5lY2sgY2hlY2tcbiAgICBjb25zdCBib3R0bGVuZWNrcyA9IHRoaXMuc3RhdGUucm91dGVzLmZpbHRlcigocikgPT4gci5zdGF0dXMgPT09ICdjcml0Jyk7XG5cbiAgICAvLyA1LiBDb21wdXRlIEltcGVyaWFsIENvaGVzaW9uIGRlbHRhXG4gICAgbGV0IGNvaGVzaW9uRGVsdGEgPSAwO1xuICAgIGNvaGVzaW9uRGVsdGEgKz0gaGVhbHRoeVJlZ2lvbnMgPj0gNSA/IDMgOiAwO1xuICAgIGNvaGVzaW9uRGVsdGEgLT0gc3RhcnZlZFJlZ2lvbnMgKiAxMDtcbiAgICBjb2hlc2lvbkRlbHRhIC09IGJvdHRsZW5lY2tzLmxlbmd0aCAqIDQ7XG4gICAgY29oZXNpb25EZWx0YSAtPSBib3JkZXJVbnJlc3QgKiAzO1xuICAgIGNvaGVzaW9uRGVsdGEgKz0gTWF0aC5taW4oNiwgdHJlYXR5Q29oZXNpb24pO1xuICAgIGlmICh0aGlzLnN0YXRlLmdvbGQgKyBuZXRHb2xkIDwgMCkge1xuICAgICAgY29oZXNpb25EZWx0YSAtPSA4O1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuZ29sZCA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQodGhpcy5zdGF0ZS5nb2xkICsgbmV0R29sZCkpO1xuICAgIHRoaXMuc3RhdGUuY29oZXNpb24gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQodGhpcy5zdGF0ZS5jb2hlc2lvbiArIGNvaGVzaW9uRGVsdGEpKSk7XG5cbiAgICAvLyBTY29yZSBncm93cyB3aXRoIGNvaGVzaW9uIGFuZCBzdGFiaWxpdHlcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IE1hdGgubWF4KDEwLCBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuY29oZXNpb24gKiAxLjUgKyBoZWFsdGh5UmVnaW9ucyAqIDEwKSk7XG5cbiAgICAvLyBCdWlsZCByZWFkYWJsZSB0dXJuIHN1bW1hcnlcbiAgICBjb25zdCBwYXJ0czogc3RyaW5nW10gPSBbXTtcbiAgICBwYXJ0cy5wdXNoKGBUcmVhc3VyeSAke25ldEdvbGQgPj0gMCA/ICcrJyA6ICcnfSR7TWF0aC5yb3VuZChuZXRHb2xkKX1nYCk7XG4gICAgcGFydHMucHVzaChgQ29oZXNpb24gJHtjb2hlc2lvbkRlbHRhID49IDAgPyAnKycgOiAnJ30ke2NvaGVzaW9uRGVsdGF9JWApO1xuICAgIGlmIChzdGFydmVkUmVnaW9ucyA+IDApIHBhcnRzLnB1c2goYCR7c3RhcnZlZFJlZ2lvbnN9IHByb3ZpbmNlKHMpIHNob3J0IG9uIGdyYWluIWApO1xuICAgIGlmIChib3R0bGVuZWNrcy5sZW5ndGggPiAwKSBwYXJ0cy5wdXNoKGAke2JvdHRsZW5lY2tzLmxlbmd0aH0gcm91dGUgYm90dGxlbmVjayhzKWApO1xuICAgIHRoaXMuc3RhdGUubGFzdFR1cm5TdW1tYXJ5ID0gcGFydHMuam9pbignIFx1MjAyMiAnKTtcblxuICAgIC8vIENoZWNrIERlZmVhdFxuICAgIGlmICh0aGlzLnN0YXRlLmNvaGVzaW9uIDw9IDApIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUudmljdG9yeSA9IGZhbHNlO1xuICAgICAgcmV0dXJuIHsgZXJhQ2hhbmdlZDogZmFsc2UsIHdlYXRoZXJDaGFuZ2VkOiBmYWxzZSwgZ2FtZUVuZGVkOiB0cnVlIH07XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgVmljdG9yeSAoY29tcGxldGVkIGFsbCAxNSB0dXJucyBhY3Jvc3MgNSBlcmFzKVxuICAgIGlmICh0aGlzLnN0YXRlLnR1cm4gPj0gdGhpcy5zdGF0ZS5tYXhUdXJucykge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gdGhpcy5zdGF0ZS5jb2hlc2lvbiAqIDEwICsgTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmdvbGQgKiAwLjUpO1xuICAgICAgcmV0dXJuIHsgZXJhQ2hhbmdlZDogZmFsc2UsIHdlYXRoZXJDaGFuZ2VkOiBmYWxzZSwgZ2FtZUVuZGVkOiB0cnVlIH07XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSB0dXJuLCBzZWFzb24sIGFuZCBlcmFcbiAgICBjb25zdCBwcmV2RXJhID0gdGhpcy5zdGF0ZS5lcmE7XG4gICAgdGhpcy5zdGF0ZS50dXJuICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5zZWFzb24gPSBTRUFTT05fT1JERVJbKHRoaXMuc3RhdGUudHVybiAtIDEpICUgU0VBU09OX09SREVSLmxlbmd0aF07XG4gICAgdGhpcy5zdGF0ZS5lcmEgPSBNYXRoLm1pbig1LCBNYXRoLmZsb29yKCh0aGlzLnN0YXRlLnR1cm4gLSAxKSAvIDMpICsgMSk7XG4gICAgY29uc3QgZXJhQ2hhbmdlZCA9IHRoaXMuc3RhdGUuZXJhICE9PSBwcmV2RXJhO1xuXG4gICAgdGhpcy5yZWNhbGN1bGF0ZU5ldHdvcmsoKTtcblxuICAgIC8vIEF1dG8tdHJpZ2dlcmVkIGVkdWNhdGlvbmFsIGNvbmNlcHQgcG9wLXVwc1xuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ21vbnNvb24nKSB7XG4gICAgICB0aGlzLnF1ZXVlQ29uY2VwdE9uY2UoJ21vbnNvb24nKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJykge1xuICAgICAgdGhpcy5xdWV1ZUNvbmNlcHRPbmNlKCd3aW50ZXInKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUucm91dGVzLnNvbWUoKHIpID0+IHIuc3RhdHVzID09PSAnY3JpdCcpKSB7XG4gICAgICB0aGlzLnF1ZXVlQ29uY2VwdE9uY2UoJ2JvdHRsZW5lY2snKTtcbiAgICB9XG4gICAgaWYgKHRyZWF0eUV4cGlyZWRUaGlzVHVybikge1xuICAgICAgdGhpcy5xdWV1ZUNvbmNlcHRPbmNlKCd0cmVhdHlfZXhwaXJlZCcpO1xuICAgIH1cbiAgICBpZiAoZXJhQ2hhbmdlZCkge1xuICAgICAgY29uc3QgbmV4dEVyYSA9IHRoaXMuZ2V0Q3VycmVudEVyYSgpO1xuICAgICAgdGhpcy5xdWV1ZUNvbmNlcHRPbmNlKGBlcmFfJHtuZXh0RXJhLmluZGV4fWAsIHtcbiAgICAgICAgaWQ6IGBlcmFfJHtuZXh0RXJhLmluZGV4fWAsXG4gICAgICAgIHJpYmJvbjogYEVyYSAke25leHRFcmEucm9tYW59IFVubG9ja2VkYCxcbiAgICAgICAgdGl0bGU6IG5leHRFcmEubmFtZSxcbiAgICAgICAgYm9keUh0bWw6IGAke25leHRFcmEuc3VtbWFyeX08YnIvPjxici8+PGVtPlJlZ2lvbmFsIGZvb2QgZGVtYW5kIGhhcyBncm93biBhcyB5b3VyIGVtcGlyZSBleHBhbmRzLjwvZW0+YCxcbiAgICAgICAgcmVhbFdvcmxkSHRtbDogYDxzdHJvbmc+JHtuZXh0RXJhLnJlYWxXb3JsZFRpdGxlfTo8L3N0cm9uZz4gJHtuZXh0RXJhLnJlYWxXb3JsZFRleHR9YCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHJldHVybiB7IGVyYUNoYW5nZWQsIHdlYXRoZXJDaGFuZ2VkOiB0cnVlLCBnYW1lRW5kZWQ6IGZhbHNlIH07XG4gIH1cblxuICBzd2l0Y2hQYW5lbChwYW5lbDogUGFuZWxJZCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlUGFuZWwgPSBwYW5lbDtcbiAgfVxufVxuIiwgImltcG9ydCB7IEVSQVMsIFNFQVNPTl9JTkZPLCBUUkVBVFlfQ09ORklHLCBUVVRPUklBTF9TVEVQUywgVk9DQUJVTEFSWSB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7IFNvdW5kRW5naW5lIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEltcGVyaWFsU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFBhbmVsSWQsIFNhdmVkUmVjb3JkcywgVHJlYXR5VHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgQ29tbWFuZERlc2tVSSB7XG4gIHByaXZhdGUgc2ltOiBJbXBlcmlhbFNpbXVsYXRpb247XG4gIHByaXZhdGUgc291bmQ6IFNvdW5kRW5naW5lO1xuICBwcml2YXRlIG9uUmVjb3Jkc1NhdmU6ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBJbXBlcmlhbFNpbXVsYXRpb24sIHNvdW5kOiBTb3VuZEVuZ2luZSwgb25SZWNvcmRzU2F2ZTogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLm9uUmVjb3Jkc1NhdmUgPSBvblJlY29yZHNTYXZlO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuYnVpbGRHbG9zc2FyeUxpc3QoKTtcbiAgICB0aGlzLnBvcHVsYXRlU2hpcG1lbnRTZWxlY3RvcnMoKTtcbiAgfVxuXG4gIHByaXZhdGUgZWw8VCBleHRlbmRzIEhUTUxFbGVtZW50PihpZDogc3RyaW5nKTogVCB7XG4gICAgY29uc3Qgbm9kZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgICBpZiAoIW5vZGUpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyBlbGVtZW50ICMke2lkfWApO1xuICAgIHJldHVybiBub2RlIGFzIFQ7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgLy8gVGl0bGUgc2NyZWVuIHN0YXJ0IGJ1dHRvbnNcbiAgICB0aGlzLmVsKCdidG4tc3RhcnQtZ2FtZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5pbml0T25HZXN0dXJlKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlXYXhTZWFsKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0NhbXBhaWduKHRydWUpO1xuICAgICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWwoJ2J0bi1zdGFydC1za2lwLXR1dCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5pbml0T25HZXN0dXJlKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlXYXhTZWFsKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0NhbXBhaWduKGZhbHNlKTtcbiAgICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBQYW5lbCB0YWJzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50YWItYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHBhbmVsID0gYnRuLmRhdGFzZXQucGFuZWwgYXMgUGFuZWxJZDtcbiAgICAgICAgaWYgKCFwYW5lbCkgcmV0dXJuO1xuICAgICAgICB0aGlzLnN3aXRjaFBhbmVsKHBhbmVsKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gQWR2YW5jZSBTZWFzb25cbiAgICB0aGlzLmVsKCdidG4tYWR2YW5jZS1zZWFzb24nKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGFuZGxlQWR2YW5jZVNlYXNvbigpO1xuICAgIH0pO1xuXG4gICAgLy8gTXV0ZSB0b2dnbGVcbiAgICB0aGlzLmVsKCdidG4tbXV0ZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuZWwoJ2J0bi1tdXRlJykudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICAvLyBHbG9zc2FyeSBtb2RhbFxuICAgIHRoaXMuZWwoJ2J0bi1nbG9zc2FyeScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5VGFiU3dpdGNoKCk7XG4gICAgICB0aGlzLmVsKCdnbG9zc2FyeS1tb2RhbCcpLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIHRoaXMuZWwoJ2J0bi1nbG9zc2FyeS1jbG9zZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5VGFiU3dpdGNoKCk7XG4gICAgICB0aGlzLmVsKCdnbG9zc2FyeS1tb2RhbCcpLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gVHV0b3JpYWwgd2l6YXJkIGJ1dHRvbnNcbiAgICB0aGlzLmVsKCdidG4tdHV0LXNraXAnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVRhYlN3aXRjaCgpO1xuICAgICAgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMucmVuZGVyVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmVsKCdidG4tdHV0LW5leHQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVRhYlN3aXRjaCgpO1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsU3RlcCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxTdGVwICs9IDE7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1t0aGlzLnNpbS5zdGF0ZS50dXRvcmlhbFN0ZXBdO1xuICAgICAgICB0aGlzLnNpbS5zd2l0Y2hQYW5lbChzdGVwLnRhcmdldFBhbmVsKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuc2ltLnN3aXRjaFBhbmVsKCdtYXAnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBDb25jZXB0IHBvcHVwIGRpc21pc3NcbiAgICB0aGlzLmVsKCdidG4tY29uY2VwdC1vaycpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5VGFiU3dpdGNoKCk7XG4gICAgICB0aGlzLnNpbS5zdGF0ZS5wZW5kaW5nUG9wdXBzLnNoaWZ0KCk7XG4gICAgICB0aGlzLnJlbmRlckNvbmNlcHRNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gUGxheSBhZ2FpblxuICAgIHRoaXMuZWwoJ2J0bi1wbGF5LWFnYWluJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlXYXhTZWFsKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0NhbXBhaWduKGZhbHNlKTtcbiAgICAgIHRoaXMuZWwoJ2dhbWVvdmVyLW1vZGFsJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnJlbmRlckFsbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gU2hpcG1lbnQgY29udHJvbHNcbiAgICBjb25zdCBzaGlwRnJvbSA9IHRoaXMuZWw8SFRNTFNlbGVjdEVsZW1lbnQ+KCdzaGlwLWZyb20nKTtcbiAgICBjb25zdCBzaGlwVG8gPSB0aGlzLmVsPEhUTUxTZWxlY3RFbGVtZW50Pignc2hpcC10bycpO1xuICAgIGNvbnN0IHNoaXBBbXQgPSB0aGlzLmVsPEhUTUxTZWxlY3RFbGVtZW50Pignc2hpcC1hbW91bnQnKTtcbiAgICBjb25zdCB1cGRhdGVQcmV2aWV3ID0gKCkgPT4gdGhpcy5yZW5kZXJEaXNwYXRjaFByZXZpZXcoKTtcbiAgICBzaGlwRnJvbS5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCB1cGRhdGVQcmV2aWV3KTtcbiAgICBzaGlwVG8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgdXBkYXRlUHJldmlldyk7XG4gICAgc2hpcEFtdC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCB1cGRhdGVQcmV2aWV3KTtcblxuICAgIHRoaXMuZWwoJ2J0bi1zZW5kLXNoaXBtZW50JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5zZW5kR3JhaW5TaGlwbWVudChzaGlwRnJvbS52YWx1ZSwgc2hpcFRvLnZhbHVlLCBOdW1iZXIoc2hpcEFtdC52YWx1ZSkpO1xuICAgICAgaWYgKHJlcy5vaykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlHcmFpblBvdXIoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheUVycm9yKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnNob3dUb2FzdChyZXMubWVzc2FnZSk7XG4gICAgICB0aGlzLnJlbmRlckFsbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gR2xvYmFsIHZvY2FidWxhcnkgdGVybSBjbGljayBoYW5kbGVyIChldmVudCBkZWxlZ2F0aW9uKVxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2KSA9PiB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBldi50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgY29uc3Qgdm9jYWJCdG4gPSB0YXJnZXQ/LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KCcudm9jYWItdGVybScpO1xuICAgICAgaWYgKHZvY2FiQnRuICYmIHZvY2FiQnRuLmRhdGFzZXQudGVybSkge1xuICAgICAgICBldi5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgdGhpcy5vcGVuVm9jYWJQb3BvdmVyKHZvY2FiQnRuLmRhdGFzZXQudGVybSwgdm9jYWJCdG4pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBwb3BvdmVyID0gdGhpcy5lbCgndm9jYWItcG9wb3ZlcicpO1xuICAgICAgaWYgKCFwb3BvdmVyLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykgJiYgIXBvcG92ZXIuY29udGFpbnModGFyZ2V0KSkge1xuICAgICAgICBwb3BvdmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5lbCgndm9jYWItcG9wLWNsb3NlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVsKCd2b2NhYi1wb3BvdmVyJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG4gIH1cblxuICBzd2l0Y2hQYW5lbChwYW5lbDogUGFuZWxJZCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQucGxheVRhYlN3aXRjaCgpO1xuICAgIHRoaXMuc2ltLnN3aXRjaFBhbmVsKHBhbmVsKTtcbiAgICB0aGlzLnJlbmRlclBhbmVscygpO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBoYW5kbGVBZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNpbS5zdGF0ZS50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgcmVzdWx0ID0gdGhpcy5zaW0uYWR2YW5jZVNlYXNvbigpO1xuICAgIGlmIChyZXN1bHQuZ2FtZUVuZGVkKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlFcmFIb3JuKCk7XG4gICAgICB0aGlzLm9uUmVjb3Jkc1NhdmUoKTtcbiAgICB9IGVsc2UgaWYgKHJlc3VsdC5lcmFDaGFuZ2VkKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlFcmFIb3JuKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWFzb24gIT09ICdkcnknKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlXZWF0aGVyQWxlcnQoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5V2F4U2VhbCgpO1xuICAgIH1cbiAgICB0aGlzLnNob3dUb2FzdCh0aGlzLnNpbS5zdGF0ZS5sYXN0VHVyblN1bW1hcnkpO1xuICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gIH1cblxuICBzaG93QmVzdFJlY29yZChyZWNvcmRzOiBTYXZlZFJlY29yZHMpOiB2b2lkIHtcbiAgICBjb25zdCBub2RlID0gdGhpcy5lbCgnYmVzdC1yZWNvcmQnKTtcbiAgICBpZiAocmVjb3Jkcy5iZXN0U2NvcmUgPiAwKSB7XG4gICAgICBub2RlLnRleHRDb250ZW50ID0gYEJlc3QgU2NvcmU6ICR7cmVjb3Jkcy5iZXN0U2NvcmV9IFx1MjAyMiBWaWN0b3JpZXM6ICR7cmVjb3Jkcy52aWN0b3JpZXN9IFx1MjAyMiBQZWFrIENvaGVzaW9uOiAke3JlY29yZHMuYmVzdENvaGVzaW9ufSVgO1xuICAgICAgbm9kZS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBiYXIgPSB0aGlzLmVsKCd0b2FzdC1iYXInKTtcbiAgICBiYXIudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgYmFyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBiYXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5Wb2NhYlBvcG92ZXIodGVybUtleTogc3RyaW5nLCBhbmNob3I6IEhUTUxFbGVtZW50KTogdm9pZCB7XG4gICAgY29uc3QgZW50cnkgPSBWT0NBQlVMQVJZW3Rlcm1LZXldO1xuICAgIGlmICghZW50cnkpIHJldHVybjtcbiAgICB0aGlzLnNvdW5kLnBsYXlUYWJTd2l0Y2goKTtcbiAgICB0aGlzLmVsKCd2b2NhYi1wb3AtdGVybScpLnRleHRDb250ZW50ID0gZW50cnkudGVybTtcbiAgICB0aGlzLmVsKCd2b2NhYi1wb3AtZGVmJykudGV4dENvbnRlbnQgPSBlbnRyeS5kZWZpbml0aW9uO1xuICAgIHRoaXMuZWwoJ3ZvY2FiLXBvcC1leGFtcGxlJykudGV4dENvbnRlbnQgPSBlbnRyeS5leGFtcGxlO1xuXG4gICAgY29uc3QgcG9wID0gdGhpcy5lbCgndm9jYWItcG9wb3ZlcicpO1xuICAgIHBvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBjb25zdCByZWN0ID0gYW5jaG9yLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHBvcFcgPSAyOTA7XG4gICAgY29uc3QgbGVmdCA9IE1hdGgubWF4KDEyLCBNYXRoLm1pbih3aW5kb3cuaW5uZXJXaWR0aCAtIHBvcFcgLSAxMiwgcmVjdC5sZWZ0KSk7XG4gICAgY29uc3QgdG9wID0gcmVjdC5ib3R0b20gKyA4ICsgMTMwID4gd2luZG93LmlubmVySGVpZ2h0ID8gTWF0aC5tYXgoMTIsIHJlY3QudG9wIC0gMTM1KSA6IHJlY3QuYm90dG9tICsgODtcbiAgICBwb3Auc3R5bGUubGVmdCA9IGAke2xlZnR9cHhgO1xuICAgIHBvcC5zdHlsZS50b3AgPSBgJHt0b3B9cHhgO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEdsb3NzYXJ5TGlzdCgpOiB2b2lkIHtcbiAgICBjb25zdCBsaXN0ID0gdGhpcy5lbCgnZ2xvc3NhcnktbGlzdCcpO1xuICAgIGxpc3QuaW5uZXJIVE1MID0gT2JqZWN0LnZhbHVlcyhWT0NBQlVMQVJZKVxuICAgICAgLm1hcChcbiAgICAgICAgKHYpID0+IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtXCI+XG4gICAgICAgIDxzdHJvbmc+JHt2LnRlcm19Ojwvc3Ryb25nPiAke3YuZGVmaW5pdGlvbn1cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMi41cHg7Y29sb3I6IzVjNDYzMjttYXJnaW4tdG9wOjNweDtcIj48ZW0+JHt2LmV4YW1wbGV9PC9lbT48L2Rpdj5cbiAgICAgIDwvZGl2PmBcbiAgICAgIClcbiAgICAgIC5qb2luKCcnKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9wdWxhdGVTaGlwbWVudFNlbGVjdG9ycygpOiB2b2lkIHtcbiAgICBjb25zdCBmcm9tU2VsID0gdGhpcy5lbDxIVE1MU2VsZWN0RWxlbWVudD4oJ3NoaXAtZnJvbScpO1xuICAgIGNvbnN0IHRvU2VsID0gdGhpcy5lbDxIVE1MU2VsZWN0RWxlbWVudD4oJ3NoaXAtdG8nKTtcbiAgICBjb25zdCBvcHRzID0gdGhpcy5zaW0uc3RhdGUucmVnaW9ucy5tYXAoKHIpID0+IGA8b3B0aW9uIHZhbHVlPVwiJHtyLmlkfVwiPiR7ci5uYW1lfTwvb3B0aW9uPmApLmpvaW4oJycpO1xuICAgIGZyb21TZWwuaW5uZXJIVE1MID0gb3B0cztcbiAgICB0b1NlbC5pbm5lckhUTUwgPSBvcHRzO1xuICAgIGZyb21TZWwudmFsdWUgPSAnZGVsdGEnO1xuICAgIHRvU2VsLnZhbHVlID0gJ2hpZ2hwYXNzJztcbiAgfVxuXG4gIHJlbmRlckFsbCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuXG4gICAgdGhpcy5lbCgndGl0bGUtb3ZlcmxheScpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5lbCgndG9wLWJhcicpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5lbCgncGFuZWwtdGFicycpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5lbCgnbWFwLXdlYXRoZXItYmFubmVyJykuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbCgnbWFwLWxlZ2VuZCcpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZWwoJ21hcC1pbnNwZWN0b3InKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcblxuICAgIGlmIChzdC5zY3JlZW4gPT09ICd0aXRsZScpIHJldHVybjtcblxuICAgIHRoaXMucmVuZGVyVG9wQmFyKCk7XG4gICAgdGhpcy5yZW5kZXJQYW5lbHMoKTtcbiAgICB0aGlzLnJlbmRlckluc3BlY3RvcigpO1xuICAgIHRoaXMucmVuZGVyTGVkZ2VyKCk7XG4gICAgdGhpcy5yZW5kZXJEaXBsb21hY3koKTtcbiAgICB0aGlzLnJlbmRlclR1dG9yaWFsKCk7XG4gICAgdGhpcy5yZW5kZXJDb25jZXB0TW9kYWwoKTtcbiAgICB0aGlzLnJlbmRlckdhbWVPdmVyTW9kYWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVG9wQmFyKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3QgZXJhID0gdGhpcy5zaW0uZ2V0Q3VycmVudEVyYSgpO1xuICAgIGNvbnN0IHNlYXNvbiA9IFNFQVNPTl9JTkZPW3N0LnNlYXNvbl07XG5cbiAgICB0aGlzLmVsKCdlcmEtc3VidGl0bGUnKS50ZXh0Q29udGVudCA9IGVyYS5uYW1lO1xuICAgIHRoaXMuZWwoJ3ZhbC1jb2hlc2lvbicpLnRleHRDb250ZW50ID0gYCR7c3QuY29oZXNpb259JWA7XG4gICAgdGhpcy5lbCgndmFsLWdvbGQnKS50ZXh0Q29udGVudCA9IGAke3N0LmdvbGR9Z2A7XG4gICAgdGhpcy5lbCgndmFsLWdyYWluJykudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5nZXRUb3RhbEdyYWluKCl9YDtcbiAgICB0aGlzLmVsKCd2YWwtdHVybicpLnRleHRDb250ZW50ID0gYFR1cm4gJHtzdC50dXJufS8ke3N0Lm1heFR1cm5zfWA7XG4gICAgdGhpcy5lbCgndmFsLXNlYXNvbicpLnRleHRDb250ZW50ID0gYCR7c2Vhc29uLmljb259ICR7c2Vhc29uLm5hbWV9YDtcblxuICAgIGNvbnN0IGNvaFBpbGwgPSB0aGlzLmVsKCdzdGF0LWNvaGVzaW9uJyk7XG4gICAgY29oUGlsbC5jbGFzc0xpc3QucmVtb3ZlKCdnb29kJywgJ3dhcm4nLCAnY3JpdCcpO1xuICAgIGNvaFBpbGwuY2xhc3NMaXN0LmFkZChzdC5jb2hlc2lvbiA+PSA2NSA/ICdnb29kJyA6IHN0LmNvaGVzaW9uID49IDM1ID8gJ3dhcm4nIDogJ2NyaXQnKTtcblxuICAgIC8vIFdlYXRoZXIgYmFubmVyIG9uIE1hcFxuICAgIHRoaXMuZWwoJ3dlYXRoZXItaWNvbicpLnRleHRDb250ZW50ID0gc2Vhc29uLmljb247XG4gICAgdGhpcy5lbCgnd2VhdGhlci10aXRsZScpLnRleHRDb250ZW50ID0gYCR7c2Vhc29uLm5hbWV9IChFcmEgJHtlcmEucm9tYW59KWA7XG4gICAgdGhpcy5lbCgnd2VhdGhlci1kZXNjJykudGV4dENvbnRlbnQgPSBzZWFzb24uZGVzYztcblxuICAgIC8vIEZpdmUgRXJhcyBUcmFja1xuICAgIGNvbnN0IHRyYWNrID0gdGhpcy5lbCgnZXJhLXRyYWNrJyk7XG4gICAgdHJhY2suaW5uZXJIVE1MID0gRVJBUy5tYXAoKGUpID0+IHtcbiAgICAgIGNvbnN0IGNscyA9IGUuaW5kZXggPCBzdC5lcmEgPyAnZG9uZScgOiBlLmluZGV4ID09PSBzdC5lcmEgPyAnY3VycmVudCcgOiAnJztcbiAgICAgIHJldHVybiBgPGRpdiBjbGFzcz1cImVyYS1waXAgJHtjbHN9XCIgcm9sZT1cImxpc3RpdGVtXCIgdGl0bGU9XCIke2UubmFtZX1cIj5FcmEgJHtlLnJvbWFufTwvZGl2PmA7XG4gICAgfSkuam9pbignJyk7XG5cbiAgICAvLyBBbGVydCBiYWRnZXMgb24gdGFic1xuICAgIGNvbnN0IGhhc0JvdHRsZW5lY2sgPSBzdC5yb3V0ZXMuc29tZSgocikgPT4gci5zdGF0dXMgPT09ICdjcml0Jyk7XG4gICAgY29uc3QgaGFzSHVuZ3J5ID0gc3QucmVnaW9ucy5zb21lKChyKSA9PiByLmdyYWluIDwgMjQpO1xuICAgIGNvbnN0IGhhc1VudHJlYXRlZCA9IHN0LmZhY3Rpb25zLnNvbWUoKGYpID0+ICFmLmFjdGl2ZVRyZWF0eSAmJiBmLnRydXN0IDwgNTUpO1xuICAgIHRoaXMuZWwoJ2JhZGdlLW1hcCcpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFoYXNCb3R0bGVuZWNrKTtcbiAgICB0aGlzLmVsKCdiYWRnZS1sZWRnZXInKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaGFzSHVuZ3J5KTtcbiAgICB0aGlzLmVsKCdiYWRnZS1kaXBsb21hY3knKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaGFzVW50cmVhdGVkKTtcblxuICAgIC8vIEFkdmFuY2UgYnV0dG9uIHRleHQgb24gZmluYWwgdHVyblxuICAgIGNvbnN0IGFkdkJ0biA9IHRoaXMuZWwoJ2J0bi1hZHZhbmNlLXNlYXNvbicpO1xuICAgIGFkdkJ0bi5pbm5lckhUTUwgPVxuICAgICAgc3QudHVybiA+PSBzdC5tYXhUdXJuc1xuICAgICAgICA/ICc8c3BhbiBjbGFzcz1cIndheC1kb3RcIj48L3NwYW4+PHNwYW4+Q29tcGxldGUgRXJhIFYgXHUyMTkyPC9zcGFuPidcbiAgICAgICAgOiAnPHNwYW4gY2xhc3M9XCJ3YXgtZG90XCI+PC9zcGFuPjxzcGFuPkFkdmFuY2UgU2Vhc29uIFx1MjE5Mjwvc3Bhbj4nO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQYW5lbHMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy5zaW0uc3RhdGUuYWN0aXZlUGFuZWw7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50YWItYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBjb25zdCBtYXRjaCA9IGJ0bi5kYXRhc2V0LnBhbmVsID09PSBhY3RpdmU7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgbWF0Y2gpO1xuICAgICAgYnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1zZWxlY3RlZCcsIFN0cmluZyhtYXRjaCkpO1xuICAgIH0pO1xuICAgIChbJ21hcCcsICdsZWRnZXInLCAnZGlwbG9tYWN5J10gYXMgUGFuZWxJZFtdKS5mb3JFYWNoKChwaWQpID0+IHtcbiAgICAgIHRoaXMuZWwoYHBhbmVsLSR7cGlkfWApLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHBpZCA9PT0gYWN0aXZlKTtcbiAgICB9KTtcbiAgfVxuXG4gIHJlbmRlckluc3BlY3RvcigpOiB2b2lkIHtcbiAgICBjb25zdCBib3ggPSB0aGlzLmVsKCdpbnNwZWN0b3ItY29udGVudCcpO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICBpZiAoc3Quc2VsZWN0ZWRSb3V0ZUlkKSB7XG4gICAgICBjb25zdCByb3V0ZSA9IHRoaXMuc2ltLmdldFJvdXRlKHN0LnNlbGVjdGVkUm91dGVJZCk7XG4gICAgICBpZiAocm91dGUpIHtcbiAgICAgICAgY29uc3QgZnJvbVIgPSB0aGlzLnNpbS5nZXRSZWdpb24ocm91dGUuZnJvbSk7XG4gICAgICAgIGNvbnN0IHRvUiA9IHRoaXMuc2ltLmdldFJlZ2lvbihyb3V0ZS50byk7XG4gICAgICAgIGNvbnN0IHVwZ3JhZGVDb3N0ID0gcm91dGUudXBncmFkZUxldmVsID09PSAwID8gNjAgOiA5MDtcbiAgICAgICAgY29uc3QgY2FuVXBncmFkZSA9IHJvdXRlLnVwZ3JhZGVMZXZlbCA8IDI7XG4gICAgICAgIGNvbnN0IHN0YXR1c1RleHQgPVxuICAgICAgICAgIHJvdXRlLnN0YXR1cyA9PT0gJ2NyaXQnXG4gICAgICAgICAgICA/ICdCb3R0bGVuZWNrIChIaWdoIEF0dHJpdGlvbiknXG4gICAgICAgICAgICA6IHJvdXRlLnN0YXR1cyA9PT0gJ3dhcm4nXG4gICAgICAgICAgICAgID8gJ1N0cmFpbmVkIENvcnJpZG9yJ1xuICAgICAgICAgICAgICA6ICdIZWFsdGh5IEZsb3cnO1xuICAgICAgICBjb25zdCBzdGF0dXNDbHMgPSByb3V0ZS5zdGF0dXMgPT09ICdjcml0JyA/ICdzdGF0dXMtY3JpdCcgOiByb3V0ZS5zdGF0dXMgPT09ICd3YXJuJyA/ICdzdGF0dXMtd2FybicgOiAnc3RhdHVzLW9rJztcblxuICAgICAgICBib3guaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaW5zcGVjdG9yLXRhZ1wiPiR7cm91dGUudGVycmFpbn0gU3VwcGx5IFJvdXRlPC9zcGFuPlxuICAgICAgICAgIDxoMz4ke3JvdXRlLm5hbWV9PC9oMz5cbiAgICAgICAgICA8cCBjbGFzcz1cImluc3BlY3Rvci1kZXNjXCI+Q29ubmVjdHMgPHN0cm9uZz4ke2Zyb21SPy5uYW1lfTwvc3Ryb25nPiBhbmQgPHN0cm9uZz4ke3RvUj8ubmFtZX08L3N0cm9uZz4uPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0b3ItZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1ib3hcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+PGJ1dHRvbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXRlcm09XCJ0aHJvdWdocHV0XCIgdHlwZT1cImJ1dHRvblwiPlRocm91Z2hwdXQ8L2J1dHRvbj48L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibS12YWxcIj4ke3JvdXRlLmN1cnJlbnRMb2FkfSAvICR7cm91dGUuZWZmZWN0aXZlQ2FwYWNpdHl9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm0tbGFiZWxcIj48YnV0dG9uIGNsYXNzPVwidm9jYWItdGVybVwiIGRhdGEtdGVybT1cImF0dHJpdGlvblwiIHR5cGU9XCJidXR0b25cIj5BdHRyaXRpb248L2J1dHRvbj48L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibS12YWxcIj4ke01hdGgucm91bmQocm91dGUuYXR0cml0aW9uUmF0ZSAqIDEwMCl9JTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1ib3hcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+Um9hZCBUaWVyPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm0tdmFsXCI+VGllciAke3JvdXRlLnVwZ3JhZGVMZXZlbH0gLyAyPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm0tbGFiZWxcIj5GbG93IFN0YXR1czwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0dXMtcGlsbCAke3N0YXR1c0Nsc31cIj4ke3N0YXR1c1RleHR9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3Rvci1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWluc3AtdXBncmFkZS1yb3V0ZVwiIGNsYXNzPVwiYnJhc3MtYnRuXCIgdHlwZT1cImJ1dHRvblwiICR7IWNhblVwZ3JhZGUgfHwgc3QuZ29sZCA8IHVwZ3JhZGVDb3N0ID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgJHtjYW5VcGdyYWRlID8gYFVwZ3JhZGUgUm91dGUgKCR7dXBncmFkZUNvc3R9ZylgIDogJ01heCBFbmdpbmVlcmluZyBSZWFjaGVkJ31cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0b3ItdGlwXCI+XG4gICAgICAgICAgICA8c3Ryb25nPlRlcnJhaW4gVGlwOjwvc3Ryb25nPiAke1xuICAgICAgICAgICAgICByb3V0ZS50ZXJyYWluID09PSAnbW91bnRhaW4nXG4gICAgICAgICAgICAgICAgPyAnTW91bnRhaW4gcGFzc2VzIGxvc2UgNDUlIGNhcGFjaXR5IGluIFdpbnRlciBGcmVlemUgdW5sZXNzIHJlaW5mb3JjZWQuJ1xuICAgICAgICAgICAgICAgIDogcm91dGUudGVycmFpbiA9PT0gJ3JpdmVyJ1xuICAgICAgICAgICAgICAgICAgPyAnU3RvbmUgYnJpZGdlcyBwcmV2ZW50IE1vbnNvb24gRmxvb2RzIGZyb20gc2xvd2luZyByaXZlciBiYXJnZXMuJ1xuICAgICAgICAgICAgICAgICAgOiByb3V0ZS50ZXJyYWluID09PSAnY29hc3RhbCdcbiAgICAgICAgICAgICAgICAgICAgPyAnQ29hc3RhbCBzZWEtbGFuZXMgc3RheSByZWxpYWJsZSBpbiB3aW50ZXIgYW5kIGJvb3N0IHRyYWRlIHRhcmlmZnMuJ1xuICAgICAgICAgICAgICAgICAgICA6ICdQYXZlZCBwbGFpbnMgaGlnaHdheXMgY2FycnkgaGVhdnkgY29udm95cyBhdCB6ZXJvIGF0dHJpdGlvbi4nXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG5cbiAgICAgICAgY29uc3QgdXBCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWluc3AtdXBncmFkZS1yb3V0ZScpO1xuICAgICAgICB1cEJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0udXBncmFkZVJvdXRlKHJvdXRlLmlkKTtcbiAgICAgICAgICBpZiAocmVzLm9rKSB0aGlzLnNvdW5kLnBsYXlDb2luQ2xpbmsoKTtcbiAgICAgICAgICBlbHNlIHRoaXMuc291bmQucGxheUVycm9yKCk7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QocmVzLm1lc3NhZ2UpO1xuICAgICAgICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcmVnaW9uID0gdGhpcy5zaW0uZ2V0UmVnaW9uKHN0LnNlbGVjdGVkUmVnaW9uSWQgPz8gJ3ZhbGVyaWEnKSA/PyBzdC5yZWdpb25zWzBdO1xuICAgIGNvbnN0IGRlbHRhID0gdGhpcy5zaW0uZ2V0UmVnaW9uU2Vhc29uRGVsdGEocmVnaW9uKTtcbiAgICBjb25zdCBncmFuYXJ5Q29zdCA9IDU1ICsgcmVnaW9uLmdyYW5hcnlMZXZlbCAqIDMwO1xuICAgIGNvbnN0IGNhbkdyYW5hcnkgPSByZWdpb24uZ3JhbmFyeUxldmVsIDwgMztcblxuICAgIGJveC5pbm5lckhUTUwgPSBgXG4gICAgICA8c3BhbiBjbGFzcz1cImluc3BlY3Rvci10YWdcIj4ke3JlZ2lvbi50aXRsZX0gXHUyMDIyICR7cmVnaW9uLnRlcnJhaW59PC9zcGFuPlxuICAgICAgPGgzPiR7cmVnaW9uLm5hbWV9PC9oMz5cbiAgICAgIDxwIGNsYXNzPVwiaW5zcGVjdG9yLWRlc2NcIj4ke3JlZ2lvbi5kZXNjcmlwdGlvbn08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdG9yLWdyaWRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1ib3hcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm0tbGFiZWxcIj48YnV0dG9uIGNsYXNzPVwidm9jYWItdGVybVwiIGRhdGEtdGVybT1cImdyYW5hcnlcIiB0eXBlPVwiYnV0dG9uXCI+R3JhaW4gU3RvY2s8L2J1dHRvbj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtLXZhbFwiPiR7TWF0aC5yb3VuZChyZWdpb24uZ3JhaW4pfSAvICR7cmVnaW9uLm1heEdyYWlufTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+U2Vhc29uIE5ldDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm0tdmFsXCIgc3R5bGU9XCJjb2xvcjoke2RlbHRhLm5ldCA8IDAgPyAnI2E4MjgyNCcgOiAnIzI2NjQ0Mid9XCI+JHtkZWx0YS5uZXQgPj0gMCA/ICcrJyA6ICcnfSR7ZGVsdGEubmV0fTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+R29sZCAvIDxidXR0b24gY2xhc3M9XCJ2b2NhYi10ZXJtXCIgZGF0YS10ZXJtPVwidXBrZWVwXCIgdHlwZT1cImJ1dHRvblwiPlVwa2VlcDwvYnV0dG9uPjwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm0tdmFsXCI+KyR7cmVnaW9uLmdvbGRJbmNvbWV9ZyAvIC0ke3JlZ2lvbi51cGtlZXB9Zzwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+U3RhYmlsaXR5PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibS12YWxcIj4ke01hdGgucm91bmQocmVnaW9uLnN0YWJpbGl0eSl9JTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0b3ItYWN0aW9uc1wiPlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWluc3AtZ3JhbmFyeVwiIGNsYXNzPVwiYnJhc3MtYnRuXCIgdHlwZT1cImJ1dHRvblwiICR7IWNhbkdyYW5hcnkgfHwgc3QuZ29sZCA8IGdyYW5hcnlDb3N0ID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAke2NhbkdyYW5hcnkgPyBgRXhwYW5kIEdyYW5hcnkgKCR7Z3JhbmFyeUNvc3R9ZylgIDogJ0dyYW5kIEdyYW5hcnkgQ29tcGxldGUnfVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1pbnNwLWdvdG8tbGVkZ2VyXCIgY2xhc3M9XCJnaG9zdC1idG4gc21hbGwtYnRuXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgIFNlbmQgR3JhaW4gU2hpcG1lbnQgXHUyMTkyXG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdG9yLXRpcFwiPlxuICAgICAgICA8c3Ryb25nPkxvZ2lzdGljcyBOb3RlOjwvc3Ryb25nPiBUYXAgYW55IGRhc2hlZCByb3V0ZSBsaW5lIG9uIHRoZSBtYXAgdG8gaW5zcGVjdCBpdHMgPGJ1dHRvbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXRlcm09XCJib3R0bGVuZWNrXCIgdHlwZT1cImJ1dHRvblwiPmJvdHRsZW5lY2s8L2J1dHRvbj4gbG9hZCBhbmQgdXBncmFkZSByb2FkcyBvciBicmlkZ2VzLlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taW5zcC1ncmFuYXJ5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0udXBncmFkZUdyYW5hcnkocmVnaW9uLmlkKTtcbiAgICAgIGlmIChyZXMub2spIHRoaXMuc291bmQucGxheUNvaW5DbGluaygpO1xuICAgICAgZWxzZSB0aGlzLnNvdW5kLnBsYXlFcnJvcigpO1xuICAgICAgdGhpcy5zaG93VG9hc3QocmVzLm1lc3NhZ2UpO1xuICAgICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taW5zcC1nb3RvLWxlZGdlcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IHRvU2VsID0gdGhpcy5lbDxIVE1MU2VsZWN0RWxlbWVudD4oJ3NoaXAtdG8nKTtcbiAgICAgIGlmIChyZWdpb24uaWQgIT09ICdkZWx0YScpIHtcbiAgICAgICAgdGhpcy5lbDxIVE1MU2VsZWN0RWxlbWVudD4oJ3NoaXAtZnJvbScpLnZhbHVlID0gJ2RlbHRhJztcbiAgICAgICAgdG9TZWwudmFsdWUgPSByZWdpb24uaWQ7XG4gICAgICB9XG4gICAgICB0aGlzLnN3aXRjaFBhbmVsKCdsZWRnZXInKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTGVkZ2VyKCk6IHZvaWQge1xuICAgIGNvbnN0IGVyYSA9IHRoaXMuc2ltLmdldEN1cnJlbnRFcmEoKTtcbiAgICBjb25zdCBuZXRHb2xkID0gdGhpcy5zaW0uZ2V0UHJvamVjdGVkTmV0R29sZCgpO1xuICAgIGNvbnN0IHRvdGFsR3JhaW4gPSB0aGlzLnNpbS5nZXRUb3RhbEdyYWluKCk7XG5cbiAgICB0aGlzLmVsKCdsZWRnZXItc3VtbWFyeS1waWxscycpLmlubmVySFRNTCA9IGBcbiAgICAgIDxzcGFuIGNsYXNzPVwic3VtbWFyeS1jaGlwXCI+TmV0IFRyZWFzdXJ5OiAke25ldEdvbGQgPj0gMCA/ICcrJyA6ICcnfSR7bmV0R29sZH1nIC8gc2Vhc29uPC9zcGFuPlxuICAgICAgPHNwYW4gY2xhc3M9XCJzdW1tYXJ5LWNoaXBcIj5FbXBpcmUgUmVzZXJ2ZXM6ICR7dG90YWxHcmFpbn0gR3JhaW48L3NwYW4+XG4gICAgYDtcblxuICAgIHRoaXMuZWwoJ3JlYWwtd29ybGQtYm94JykuaW5uZXJIVE1MID0gYFxuICAgICAgPHN0cm9uZz5cdUQ4M0NcdURGMEQgJHtlcmEucmVhbFdvcmxkVGl0bGV9Ojwvc3Ryb25nPiAke2VyYS5yZWFsV29ybGRUZXh0fVxuICAgIGA7XG5cbiAgICB0aGlzLnJlbmRlckRpc3BhdGNoUHJldmlldygpO1xuXG4gICAgY29uc3QgdGJvZHkgPSB0aGlzLmVsKCdsZWRnZXItdGJvZHknKTtcbiAgICB0Ym9keS5pbm5lckhUTUwgPSB0aGlzLnNpbS5zdGF0ZS5yZWdpb25zXG4gICAgICAubWFwKChyKSA9PiB7XG4gICAgICAgIGNvbnN0IGQgPSB0aGlzLnNpbS5nZXRSZWdpb25TZWFzb25EZWx0YShyKTtcbiAgICAgICAgY29uc3Qgc3RhdHVzQ2xzID0gci5ncmFpbiA8IDI0ID8gJ3N0YXR1cy1jcml0JyA6IGQubmV0IDwgMCA/ICdzdGF0dXMtd2FybicgOiAnc3RhdHVzLW9rJztcbiAgICAgICAgY29uc3Qgc3RhdHVzTGFiZWwgPSByLmdyYWluIDwgMjQgPyAnTG93IFJlc2VydmVzJyA6IGQubmV0IDwgMCA/ICdEZWZpY2l0JyA6ICdTdXJwbHVzJztcbiAgICAgICAgY29uc3QgY29zdCA9IDU1ICsgci5ncmFuYXJ5TGV2ZWwgKiAzMDtcbiAgICAgICAgY29uc3QgY2FuVXAgPSByLmdyYW5hcnlMZXZlbCA8IDM7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPHRyPlxuICAgICAgICAgICAgPHRkPjxzdHJvbmc+JHtyLm5hbWV9PC9zdHJvbmc+PGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2NvbG9yOiM2ZjU4NDE7XCI+JHtyLnRpdGxlfTwvZGl2PjwvdGQ+XG4gICAgICAgICAgICA8dGQ+PHN0cm9uZz4ke01hdGgucm91bmQoci5ncmFpbil9PC9zdHJvbmc+IC8gJHtyLm1heEdyYWlufTwvdGQ+XG4gICAgICAgICAgICA8dGQgc3R5bGU9XCJjb2xvcjoke2QubmV0IDwgMCA/ICcjYTgyODI0JyA6ICcjMjY2NDQyJ307Zm9udC13ZWlnaHQ6NzAwO1wiPiR7ZC5uZXQgPj0gMCA/ICcrJyA6ICcnfSR7ZC5uZXR9ICgke2QucHJvZH0gLSAke2QuZGVtYW5kfSk8L3RkPlxuICAgICAgICAgICAgPHRkPiske3IuZ29sZEluY29tZX1nIC8gLSR7ci51cGtlZXB9ZzwvdGQ+XG4gICAgICAgICAgICA8dGQ+PHNwYW4gY2xhc3M9XCJzdGF0dXMtcGlsbCAke3N0YXR1c0Nsc31cIj4ke3N0YXR1c0xhYmVsfTwvc3Bhbj48L3RkPlxuICAgICAgICAgICAgPHRkPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnJhc3MtYnRuIHNtYWxsLWJ0biBsZWRnZXItdXAtYnRuXCIgZGF0YS1yZWdpb249XCIke3IuaWR9XCIgdHlwZT1cImJ1dHRvblwiICR7IWNhblVwIHx8IHRoaXMuc2ltLnN0YXRlLmdvbGQgPCBjb3N0ID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgICAke2NhblVwID8gYEdyYW5hcnkgVCR7ci5ncmFuYXJ5TGV2ZWwgKyAxfSAoJHtjb3N0fWcpYCA6ICdNYXggVGllcid9XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPC90ZD5cbiAgICAgICAgICA8L3RyPlxuICAgICAgICBgO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIHRib2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcubGVkZ2VyLXVwLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LnJlZ2lvbjtcbiAgICAgICAgaWYgKCFpZCkgcmV0dXJuO1xuICAgICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS51cGdyYWRlR3JhbmFyeShpZCk7XG4gICAgICAgIGlmIChyZXMub2spIHRoaXMuc291bmQucGxheUNvaW5DbGluaygpO1xuICAgICAgICBlbHNlIHRoaXMuc291bmQucGxheUVycm9yKCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICAgICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEaXNwYXRjaFByZXZpZXcoKTogdm9pZCB7XG4gICAgY29uc3QgZnJvbUlkID0gdGhpcy5lbDxIVE1MU2VsZWN0RWxlbWVudD4oJ3NoaXAtZnJvbScpLnZhbHVlO1xuICAgIGNvbnN0IHRvSWQgPSB0aGlzLmVsPEhUTUxTZWxlY3RFbGVtZW50Pignc2hpcC10bycpLnZhbHVlO1xuICAgIGNvbnN0IGFtdCA9IE51bWJlcih0aGlzLmVsPEhUTUxTZWxlY3RFbGVtZW50Pignc2hpcC1hbW91bnQnKS52YWx1ZSk7XG4gICAgY29uc3QgcHJldmlldyA9IHRoaXMuZWwoJ2Rpc3BhdGNoLXByZXZpZXcnKTtcbiAgICBpZiAoZnJvbUlkID09PSB0b0lkKSB7XG4gICAgICBwcmV2aWV3LnRleHRDb250ZW50ID0gJ1NlbGVjdCB0d28gZGlmZmVyZW50IHByb3ZpbmNlcyB0byBwcmV2aWV3IGNvbnZveSBkZWxpdmVyeS4nO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBlc3QgPSB0aGlzLnNpbS5lc3RpbWF0ZVNoaXBtZW50KGZyb21JZCwgdG9JZCwgYW10KTtcbiAgICBwcmV2aWV3LmlubmVySFRNTCA9IGBSb3V0ZTogPHN0cm9uZz4ke2VzdC5yb3V0ZU5hbWV9PC9zdHJvbmc+IFx1MjAyMiBDb3N0OiA8c3Ryb25nPiR7ZXN0LmNvc3RHb2xkfWc8L3N0cm9uZz4gXHUyMDIyIEV4cGVjdGVkIEFycml2YWw6IDxzdHJvbmc+JHtlc3QuZGVsaXZlcmVkfSBncmFpbjwvc3Ryb25nPiAoJHtlc3QuYXR0cml0aW9uTG9zdH0gbG9zdCB0byBhdHRyaXRpb24pLmA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRpcGxvbWFjeSgpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IGFjdGl2ZUNvdW50ID0gc3QuZmFjdGlvbnMuZmlsdGVyKChmKSA9PiBmLmFjdGl2ZVRyZWF0eSAhPT0gbnVsbCkubGVuZ3RoO1xuICAgIHRoaXMuZWwoJ2RpcGxvbWFjeS1zdW1tYXJ5JykuaW5uZXJIVE1MID0gYFxuICAgICAgPHNwYW4gY2xhc3M9XCJzdW1tYXJ5LWNoaXBcIj5BY3RpdmUgVHJlYXRpZXM6ICR7YWN0aXZlQ291bnR9IC8gJHtzdC5mYWN0aW9ucy5sZW5ndGh9PC9zcGFuPlxuICAgICAgPHNwYW4gY2xhc3M9XCJzdW1tYXJ5LWNoaXBcIj5UcmVhc3VyeTogJHtzdC5nb2xkfWc8L3NwYW4+XG4gICAgYDtcblxuICAgIGNvbnN0IGdyaWQgPSB0aGlzLmVsKCdmYWN0aW9uLWdyaWQnKTtcbiAgICBncmlkLmlubmVySFRNTCA9IHN0LmZhY3Rpb25zXG4gICAgICAubWFwKChmKSA9PiB7XG4gICAgICAgIGNvbnN0IGJvcmRlclIgPSB0aGlzLnNpbS5nZXRSZWdpb24oZi5ib3JkZXJSZWdpb25JZCk7XG4gICAgICAgIGNvbnN0IGFjdGl2ZUh0bWwgPSBmLmFjdGl2ZVRyZWF0eVxuICAgICAgICAgID8gYDxkaXYgY2xhc3M9XCJ0cmVhdHktYWN0aXZlLWJhbm5lclwiPlxuICAgICAgICAgICAgICAgPGRpdj48c3Ryb25nPkFjdGl2ZTogJHtUUkVBVFlfQ09ORklHW2YuYWN0aXZlVHJlYXR5LnR5cGVdLm5hbWV9PC9zdHJvbmc+ICgke2YuYWN0aXZlVHJlYXR5LnR1cm5zUmVtYWluaW5nfSBzZWFzb25zIGxlZnQpPC9kaXY+XG4gICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiZ2hvc3QtYnRuIHNtYWxsLWJ0biBjYW5jZWwtdHJlYXR5LWJ0blwiIGRhdGEtZmFjdGlvbj1cIiR7Zi5pZH1cIiB0eXBlPVwiYnV0dG9uXCI+RW5kPC9idXR0b24+XG4gICAgICAgICAgICAgPC9kaXY+YFxuICAgICAgICAgIDogYDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTNweDtjb2xvcjojOGUyMzIzO2ZvbnQtd2VpZ2h0OjcwMDtcIj5ObyBBY3RpdmUgVHJlYXR5IFx1MjAxNCBib3JkZXIgdHJ1c3QgZmFkZXMgZWFjaCBzZWFzb24uPC9kaXY+YDtcblxuICAgICAgICBjb25zdCBvcHRpb25zSHRtbCA9IChPYmplY3Qua2V5cyhUUkVBVFlfQ09ORklHKSBhcyBUcmVhdHlUeXBlW10pXG4gICAgICAgICAgLm1hcCgodEtleSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgY2ZnID0gVFJFQVRZX0NPTkZJR1t0S2V5XTtcbiAgICAgICAgICAgIGNvbnN0IGNvc3RMYWJlbCA9IGNmZy5jb3N0R29sZCA+IDAgPyBgJHtjZmcuY29zdEdvbGR9Z2AgOiBgJHtjZmcuY29zdEdyYWlufSBncmFpbmA7XG4gICAgICAgICAgICBjb25zdCBkaXNhYmxlZCA9IGYuYWN0aXZlVHJlYXR5Py50eXBlID09PSB0S2V5IHx8IHN0LmdvbGQgPCBjZmcuY29zdEdvbGQ7XG4gICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwidHJlYXR5LWJ0biBzaWduLXRyZWF0eS1idG5cIiBkYXRhLWZhY3Rpb249XCIke2YuaWR9XCIgZGF0YS10eXBlPVwiJHt0S2V5fVwiIHR5cGU9XCJidXR0b25cIiAke2Rpc2FibGVkID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPiR7Y2ZnLm5hbWV9ICgke2Nvc3RMYWJlbH0pPC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHNwYW4+JHtjZmcuc2hvcnRFZmZlY3R9PC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIGA7XG4gICAgICAgICAgfSlcbiAgICAgICAgICAuam9pbignJyk7XG5cbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YXJ0aWNsZSBjbGFzcz1cImZhY3Rpb24tY2FyZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZhY3Rpb24taGVhZFwiPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxoMyBjbGFzcz1cImZhY3Rpb24tbmFtZVwiPiR7Zi5uYW1lfTwvaDM+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZhY3Rpb24tcmVnaW9uXCI+Qm9yZGVycyAke2JvcmRlclI/Lm5hbWUgPz8gJ0Zyb250aWVyJ308L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdHVzLXBpbGwgJHtmLnRydXN0ID49IDY1ID8gJ3N0YXR1cy1vaycgOiBmLnRydXN0ID49IDQ1ID8gJ3N0YXR1cy13YXJuJyA6ICdzdGF0dXMtY3JpdCd9XCI+XG4gICAgICAgICAgICAgICAgVHJ1c3QgJHtmLnRydXN0fSVcbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJ1c3QtYmFyLXdyYXBcIj48ZGl2IGNsYXNzPVwidHJ1c3QtYmFyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7Zi50cnVzdH0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowO2ZvbnQtc2l6ZToxMy41cHg7Y29sb3I6IzRlM2IyODtcIj4ke2YuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgICAgJHthY3RpdmVIdG1sfVxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRyZWF0eS1vcHRpb25zXCI+JHtvcHRpb25zSHRtbH08L2Rpdj5cbiAgICAgICAgICA8L2FydGljbGU+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgZ3JpZC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnNpZ24tdHJlYXR5LWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBmaWQgPSBidG4uZGF0YXNldC5mYWN0aW9uO1xuICAgICAgICBjb25zdCB0VHlwZSA9IGJ0bi5kYXRhc2V0LnR5cGUgYXMgVHJlYXR5VHlwZTtcbiAgICAgICAgaWYgKCFmaWQgfHwgIXRUeXBlKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLnNpZ25UcmVhdHkoZmlkLCB0VHlwZSk7XG4gICAgICAgIGlmIChyZXMub2spIHRoaXMuc291bmQucGxheVdheFNlYWwoKTtcbiAgICAgICAgZWxzZSB0aGlzLnNvdW5kLnBsYXlFcnJvcigpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChyZXMubWVzc2FnZSk7XG4gICAgICAgIHRoaXMucmVuZGVyQWxsKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGdyaWQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5jYW5jZWwtdHJlYXR5LWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBmaWQgPSBidG4uZGF0YXNldC5mYWN0aW9uO1xuICAgICAgICBpZiAoIWZpZCkgcmV0dXJuO1xuICAgICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5jYW5jZWxUcmVhdHkoZmlkKTtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5VGFiU3dpdGNoKCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICAgICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBiYW5uZXIgPSB0aGlzLmVsKCd0dXRvcmlhbC1vdmVybGF5Jyk7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBpZiAoIXN0LnR1dG9yaWFsQWN0aXZlIHx8IHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICBiYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzdC50dXRvcmlhbFN0ZXBdO1xuICAgIGlmICghc3RlcCkge1xuICAgICAgYmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmVsKCd0dXQtc3RlcC1iYWRnZScpLnRleHRDb250ZW50ID0gYEludGVyYWN0aXZlIEd1aWRlIFx1MjAyMiAke3N0ZXAuc3RlcH0gLyAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgIHRoaXMuZWwoJ3R1dC10aXRsZScpLnRleHRDb250ZW50ID0gc3RlcC50aXRsZTtcbiAgICB0aGlzLmVsKCd0dXQtYm9keScpLnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgIHRoaXMuZWwoJ2J0bi10dXQtbmV4dCcpLnRleHRDb250ZW50ID1cbiAgICAgIHN0LnR1dG9yaWFsU3RlcCA9PT0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSA/ICdTdGFydCBDb21tYW5kaW5nIFx1MjcxMycgOiAnTmV4dCBTdGVwIFx1MjE5Mic7XG4gICAgYmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb25jZXB0TW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgbW9kYWwgPSB0aGlzLmVsKCdjb25jZXB0LW1vZGFsJyk7XG4gICAgY29uc3QgcG9wdXAgPSB0aGlzLnNpbS5zdGF0ZS5wZW5kaW5nUG9wdXBzWzBdO1xuICAgIGlmICghcG9wdXAgfHwgdGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIG1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmVsKCdjb25jZXB0LXJpYmJvbicpLnRleHRDb250ZW50ID0gcG9wdXAucmliYm9uO1xuICAgIHRoaXMuZWwoJ2NvbmNlcHQtdGl0bGUnKS50ZXh0Q29udGVudCA9IHBvcHVwLnRpdGxlO1xuICAgIHRoaXMuZWwoJ2NvbmNlcHQtYm9keScpLmlubmVySFRNTCA9IHBvcHVwLmJvZHlIdG1sO1xuICAgIGNvbnN0IHJ3ID0gdGhpcy5lbCgnY29uY2VwdC1yZWFsd29ybGQnKTtcbiAgICBpZiAocG9wdXAucmVhbFdvcmxkSHRtbCkge1xuICAgICAgcncuaW5uZXJIVE1MID0gcG9wdXAucmVhbFdvcmxkSHRtbDtcbiAgICAgIHJ3LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICBydy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gICAgbW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdhbWVPdmVyTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgbW9kYWwgPSB0aGlzLmVsKCdnYW1lb3Zlci1tb2RhbCcpO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgaWYgKHN0LnNjcmVlbiAhPT0gJ2dhbWVvdmVyJykge1xuICAgICAgbW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZWwoJ2dhbWVvdmVyLXJpYmJvbicpLnRleHRDb250ZW50ID0gc3QudmljdG9yeSA/ICdGaXZlIEVyYXMgQ29tcGxldGVkJyA6ICdFbXBpcmUgRnJhY3R1cmVkJztcbiAgICB0aGlzLmVsKCdnYW1lb3Zlci10aXRsZScpLnRleHRDb250ZW50ID0gc3QudmljdG9yeVxuICAgICAgPyAnR3JhbmQgSW1wZXJpYWwgVmljdG9yeSEnXG4gICAgICA6ICdJbXBlcmlhbCBDb2hlc2lvbiBDb2xsYXBzZWQnO1xuICAgIHRoaXMuZWwoJ2dhbWVvdmVyLWJvZHknKS50ZXh0Q29udGVudCA9IHN0LnZpY3RvcnlcbiAgICAgID8gYFlvdSBndWlkZWQgdGhlIGVtcGlyZSBhY3Jvc3MgYWxsIGZpdmUgZXJhcywgbWFzdGVyaW5nIHRlcnJhaW4gdGhyb3VnaHB1dCwgc2Vhc29uYWwgd2VhdGhlciwgZ3JhbmFyeSBidWRnZXRzLCBhbmQgZGlwbG9tYWN5IHdpdGggJHtzdC5jb2hlc2lvbn0lIENvaGVzaW9uIHJlbWFpbmluZyFgXG4gICAgICA6IGBJbXBlcmlhbCBDb2hlc2lvbiBmZWxsIHRvIDAlIGluIEVyYSAke3N0LmVyYX0gKFR1cm4gJHtzdC50dXJufSkuIFdhdGNoIGZvciB3aW50ZXIgbW91bnRhaW4gYm90dGxlbmVja3MgYW5kIGRpc3BhdGNoIGdyYWluIGVhcmx5IGZyb20gU2FmZnJvbiBEZWx0YSB0byBrZWVwIGV2ZXJ5IGZyb250aWVyIGZlZCFgO1xuXG4gICAgdGhpcy5lbCgnZ2FtZW92ZXItc3RhdHMnKS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPjxzcGFuIGNsYXNzPVwibS1sYWJlbFwiPkZpbmFsIFNjb3JlPC9zcGFuPjxzcGFuIGNsYXNzPVwibS12YWxcIj4ke3N0LnNjb3JlfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+PHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+RmluYWwgQ29oZXNpb248L3NwYW4+PHNwYW4gY2xhc3M9XCJtLXZhbFwiPiR7c3QuY29oZXNpb259JTwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+PHNwYW4gY2xhc3M9XCJtLWxhYmVsXCI+TG9naXN0aWNzIEFjdGlvbnM8L3NwYW4+PHNwYW4gY2xhc3M9XCJtLXZhbFwiPiR7c3Quc2hpcG1lbnRzU2VudCArIHN0LnVwZ3JhZGVzQnVpbHQgKyBzdC50cmVhdGllc1NpZ25lZH08L3NwYW4+PC9kaXY+XG4gICAgYDtcbiAgICBtb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBTb3VuZEVuZ2luZSB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ2FtcGFpZ25NYXBSZW5kZXJlciB9IGZyb20gJy4vbWFwUmVuZGVyZXInO1xuaW1wb3J0IHsgSW1wZXJpYWxTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgUGFuZWxJZCwgU2F2ZWRSZWNvcmRzIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBDb21tYW5kRGVza1VJIH0gZnJvbSAnLi91aSc7XG5cbmNvbnN0IFJFQ09SRFNfS0VZID0gJ2ltcGVyaWFsX3N1cHBseV9yZWNvcmRzX3YxJztcbmNvbnN0IERFRkFVTFRfUkVDT1JEUzogU2F2ZWRSZWNvcmRzID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIHZpY3RvcmllczogMCxcbiAgYmVzdENvaGVzaW9uOiAwLFxufTtcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG5cbiAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbXBhaWduLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50IHwgbnVsbDtcbiAgaWYgKCFjYW52YXMpIHRocm93IG5ldyBFcnJvcignTWlzc2luZyAjY2FtcGFpZ24tY2FudmFzJyk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IEltcGVyaWFsU2ltdWxhdGlvbigpO1xuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZEVuZ2luZSgpO1xuICBjb25zdCBtYXBSZW5kZXJlciA9IG5ldyBDYW1wYWlnbk1hcFJlbmRlcmVyKGNhbnZhcyk7XG5cbiAgbGV0IHJlY29yZHM6IFNhdmVkUmVjb3JkcyA9IHsgLi4uREVGQVVMVF9SRUNPUkRTIH07XG4gIHRyeSB7XG4gICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVkUmVjb3Jkcz4oUkVDT1JEU19LRVksIERFRkFVTFRfUkVDT1JEUyk7XG4gICAgaWYgKGxvYWRlZCAmJiB0eXBlb2YgbG9hZGVkID09PSAnb2JqZWN0Jykge1xuICAgICAgcmVjb3JkcyA9IHtcbiAgICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLmJlc3RTY29yZSkgPyBsb2FkZWQuYmVzdFNjb3JlIDogMCxcbiAgICAgICAgdmljdG9yaWVzOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLnZpY3RvcmllcykgPyBsb2FkZWQudmljdG9yaWVzIDogMCxcbiAgICAgICAgYmVzdENvaGVzaW9uOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLmJlc3RDb2hlc2lvbikgPyBsb2FkZWQuYmVzdENvaGVzaW9uIDogMCxcbiAgICAgIH07XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICByZWNvcmRzID0geyAuLi5ERUZBVUxUX1JFQ09SRFMgfTtcbiAgfVxuXG4gIGNvbnN0IHBlcnNpc3RSZWNvcmRzID0gKCkgPT4ge1xuICAgIHJlY29yZHMuYmVzdFNjb3JlID0gTWF0aC5tYXgocmVjb3Jkcy5iZXN0U2NvcmUsIHNpbS5zdGF0ZS5zY29yZSk7XG4gICAgcmVjb3Jkcy5iZXN0Q29oZXNpb24gPSBNYXRoLm1heChyZWNvcmRzLmJlc3RDb2hlc2lvbiwgc2ltLnN0YXRlLmNvaGVzaW9uKTtcbiAgICBpZiAoc2ltLnN0YXRlLnZpY3RvcnkpIHJlY29yZHMudmljdG9yaWVzICs9IDE7XG4gICAgc2F2ZVN0YXRlKFJFQ09SRFNfS0VZLCByZWNvcmRzKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgdWkuc2hvd0Jlc3RSZWNvcmQocmVjb3Jkcyk7XG4gIH07XG5cbiAgY29uc3QgdWkgPSBuZXcgQ29tbWFuZERlc2tVSShzaW0sIHNvdW5kLCBwZXJzaXN0UmVjb3Jkcyk7XG4gIHVpLnNob3dCZXN0UmVjb3JkKHJlY29yZHMpO1xuICB1aS5yZW5kZXJBbGwoKTtcblxuICAvLyBJbnRlcmFjdGl2ZSBDYW52YXMgQ2xpY2sgLyBUYXBcbiAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGV2KSA9PiB7XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHNvdW5kLmluaXRPbkdlc3R1cmUoKTtcbiAgICBjb25zdCBoaXQgPSBtYXBSZW5kZXJlci5oaXRUZXN0KGV2LmNsaWVudFgsIGV2LmNsaWVudFksIHNpbS5zdGF0ZSk7XG4gICAgaWYgKGhpdC5yZWdpb25JZCkge1xuICAgICAgc2ltLnN0YXRlLnNlbGVjdGVkUmVnaW9uSWQgPSBoaXQucmVnaW9uSWQ7XG4gICAgICBzaW0uc3RhdGUuc2VsZWN0ZWRSb3V0ZUlkID0gbnVsbDtcbiAgICAgIHNvdW5kLnBsYXlUYWJTd2l0Y2goKTtcbiAgICAgIHVpLnJlbmRlckluc3BlY3RvcigpO1xuICAgIH0gZWxzZSBpZiAoaGl0LnJvdXRlSWQpIHtcbiAgICAgIHNpbS5zdGF0ZS5zZWxlY3RlZFJvdXRlSWQgPSBoaXQucm91dGVJZDtcbiAgICAgIHNpbS5zdGF0ZS5zZWxlY3RlZFJlZ2lvbklkID0gbnVsbDtcbiAgICAgIHNvdW5kLnBsYXlUYWJTd2l0Y2goKTtcbiAgICAgIHVpLnJlbmRlckluc3BlY3RvcigpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGFjY2Vzc2liaWxpdHlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZXYpID0+IHtcbiAgICBpZiAoc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKGV2LnRhcmdldCBpbnN0YW5jZW9mIEhUTUxTZWxlY3RFbGVtZW50IHx8IGV2LnRhcmdldCBpbnN0YW5jZW9mIEhUTUxJbnB1dEVsZW1lbnQpIHJldHVybjtcbiAgICBpZiAoZXYua2V5ID09PSAnMScpIHVpLnN3aXRjaFBhbmVsKCdtYXAnKTtcbiAgICBlbHNlIGlmIChldi5rZXkgPT09ICcyJykgdWkuc3dpdGNoUGFuZWwoJ2xlZGdlcicpO1xuICAgIGVsc2UgaWYgKGV2LmtleSA9PT0gJzMnKSB1aS5zd2l0Y2hQYW5lbCgnZGlwbG9tYWN5Jyk7XG4gICAgZWxzZSBpZiAoZXYua2V5ID09PSAnbScgfHwgZXYua2V5ID09PSAnTScpIHtcbiAgICAgIGNvbnN0IG11dGVkID0gc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJyk7XG4gICAgICBpZiAoYnRuKSBidG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfVxuICB9KTtcblxuICAvLyBSZXNwb25zaXZlIHJlc2l6ZVxuICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHtcbiAgICBtYXBSZW5kZXJlci5yZXNpemUoKTtcbiAgfTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAvLyBNYWluIEFuaW1hdGlvbiBMb29wXG4gIGxldCBwYXVzZWQgPSBmYWxzZTtcbiAgbGV0IGxhc3RUaW1lID0gcGVyZm9ybWFuY2Uubm93KCk7XG5cbiAgY29uc3QgZnJhbWUgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCAobm93IC0gbGFzdFRpbWUpIC8gMTAwMCkpO1xuICAgIGxhc3RUaW1lID0gbm93O1xuICAgIGlmICghcGF1c2VkKSB7XG4gICAgICBtYXBSZW5kZXJlci5yZW5kZXIoc2ltLnN0YXRlLCBkdCk7XG4gICAgfVxuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZShmcmFtZSk7XG4gIH07XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZShmcmFtZSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGRlYnVnZ2luZ1xuICBjb25zdCBnZXRFeHBvc2VkU3RhdGUgPSAoKSA9PiB7XG4gICAgY29uc3Qgc2VsID0gc2ltLmdldFJlZ2lvbihzaW0uc3RhdGUuc2VsZWN0ZWRSZWdpb25JZCA/PyAndmFsZXJpYScpID8/IHNpbS5zdGF0ZS5yZWdpb25zWzBdO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHNpbS5zdGF0ZS5zY3JlZW4sXG4gICAgICBzY29yZTogc2ltLnN0YXRlLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzaW0uc3RhdGUuY29oZXNpb24gLyAyMCkpLFxuICAgICAgY29oZXNpb246IHNpbS5zdGF0ZS5jb2hlc2lvbixcbiAgICAgIGVyYTogc2ltLnN0YXRlLmVyYSxcbiAgICAgIHR1cm46IHNpbS5zdGF0ZS50dXJuLFxuICAgICAgc2Vhc29uOiBzaW0uc3RhdGUuc2Vhc29uLFxuICAgICAgYWN0aXZlUGFuZWw6IHNpbS5zdGF0ZS5hY3RpdmVQYW5lbCxcbiAgICAgIGdvbGQ6IHNpbS5zdGF0ZS5nb2xkLFxuICAgICAgdG90YWxHcmFpbjogc2ltLmdldFRvdGFsR3JhaW4oKSxcbiAgICAgIHZpY3Rvcnk6IHNpbS5zdGF0ZS52aWN0b3J5LFxuICAgICAgcGxheWVyOiB7IHg6IHNlbC54LCB5OiBzZWwueSB9LFxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIGdldEV4cG9zZWRTdGF0ZSgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIG1hcFJlbmRlcmVyLnJlbmRlcihzaW0uc3RhdGUsIDEgLyA2MCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHBhdXNlZCA9IHRydWU7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBwYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN3aXRjaFBhbmVsKHBhbmVsOiBQYW5lbElkKSB7XG4gICAgICB1aS5zd2l0Y2hQYW5lbChwYW5lbCk7XG4gICAgfSxcbiAgICBhZHZhbmNlU2Vhc29uKCkge1xuICAgICAgdWkuaGFuZGxlQWR2YW5jZVNlYXNvbigpO1xuICAgIH0sXG4gIH07XG59XG5cbmJvb3RzdHJhcCgpLmNhdGNoKChlcnIpID0+IHtcbiAgY29uc29sZS5lcnJvcignRmFpbGVkIHRvIGJvb3RzdHJhcCBJbXBlcmlhbCBTdXBwbHkgQ29tbWFuZDonLCBlcnIpO1xufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiOztBQTREQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLGlCQUFvQixLQUFhLGNBQW9CO0FBQzVELFFBQUk7QUFDRixZQUFNLE1BQU0sV0FBVyxjQUFjLFFBQVEsR0FBRztBQUNoRCxVQUFJLFFBQVEsUUFBUSxRQUFRLE9BQVcsUUFBTztBQUM5QyxhQUFPLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDdkIsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLFdBQVMsa0JBQWtCLEtBQWEsT0FBc0I7QUFDNUQsUUFBSTtBQUNGLFVBQUksVUFBVSxRQUFXO0FBQ3ZCLG1CQUFXLGNBQWMsV0FBVyxHQUFHO0FBQ3ZDO0FBQUEsTUFDRjtBQUNBLFlBQU0sYUFBYSxLQUFLLFVBQVUsS0FBSztBQUN2QyxVQUFJLGVBQWUsUUFBVztBQUM1QixtQkFBVyxjQUFjLFFBQVEsS0FBSyxVQUFVO0FBQUEsTUFDbEQ7QUFBQSxJQUNGLFFBQVE7QUFBQSxJQUVSO0FBQUEsRUFDRjtBQU1BLGlCQUFzQixVQUFhLEtBQWEsY0FBNkI7QUFDM0UsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsY0FBTSxRQUFRLE1BQU07QUFBQSxVQUFnQjtBQUFBLFVBQVMsTUFDM0MsUUFBUSxJQUFPLEtBQUssWUFBWTtBQUFBLFFBQ2xDO0FBQ0EsZUFBTyxVQUFVLFFBQVEsVUFBVSxTQUFZLGVBQWU7QUFBQSxNQUNoRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxXQUFPLGlCQUFpQixLQUFLLFlBQVk7QUFBQSxFQUMzQztBQU1BLGlCQUFzQixVQUFhLEtBQWEsT0FBc0I7QUFDcEUsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsZUFBTyxNQUFNLGdCQUFnQixTQUFTLE1BQU0sUUFBUSxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQUEsTUFDckUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0Esc0JBQWtCLEtBQUssS0FBSztBQUM1QixXQUFPO0FBQUEsRUFDVDs7O0FDeEZBLFdBQVMsUUFBUSxHQUFtQjtBQUNsQyxXQUFPLE9BQU8sU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUk7QUFBQSxFQUM1RDtBQUVBLGlCQUFlLGNBQWMsS0FBc0M7QUFDakUsVUFBTSxNQUFNLE1BQU0sVUFBMEIsS0FBSyxJQUFJO0FBQ3JELFdBQU8sT0FBTyxRQUFRLFlBQVksTUFBTTtBQUFBLEVBQzFDO0FBRUEsV0FBUyxlQUFlLEtBQWEsT0FBc0I7QUFDekQsU0FBSyxVQUFVLEtBQUssS0FBSztBQUFBLEVBQzNCO0FBR08sV0FBUyxZQUFZLFVBQXdCLENBQUMsR0FBaUI7QUFDcEUsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDMUMsVUFBTSxpQkFBaUIsUUFBUTtBQUMvQixVQUFNLHFCQUFxQixLQUFLLElBQUksR0FBRyxRQUFRLHNCQUFzQixFQUFFO0FBQ3ZFLFVBQU0sTUFBTSxRQUFRLFFBQVEsTUFBTSxZQUFZLElBQUk7QUFFbEQsUUFBSSxNQUEyQjtBQUMvQixRQUFJLGFBQThCO0FBQ2xDLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFdBQVc7QUFDZixRQUFJLG9CQUFvQjtBQUV4QixVQUFNLFdBQVcsb0JBQUksSUFBeUI7QUFDOUMsVUFBTSxVQUFVLG9CQUFJLElBQXlCO0FBQzdDLFVBQU0sZUFBZSxvQkFBSSxJQUEyQjtBQUNwRCxVQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLFVBQU0saUJBQWlCLG9CQUFJLElBQXlDO0FBQ3BFLFVBQU0sWUFBWSxvQkFBSSxJQUFvQjtBQUUxQyxRQUFJLGFBSU87QUFDWCxRQUFJLGFBQXlEO0FBQzdELFFBQUksZ0JBQStCO0FBQ25DLFFBQUksZ0JBQWdCO0FBRXBCLFFBQUksZ0JBQWdCO0FBQ2xCLFdBQUssY0FBYyxjQUFjLEVBQUUsS0FBSyxDQUFDLFVBQVU7QUFDakQsWUFBSSxDQUFDLFlBQVksQ0FBQyxxQkFBcUIsVUFBVSxNQUFNO0FBQ3JELGtCQUFRO0FBQ1Isb0JBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsWUFBa0I7QUFDekIsVUFBSSxXQUFZLFlBQVcsS0FBSyxRQUFRLFFBQVEsSUFBSTtBQUNwRCxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFDbEMsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQUEsSUFDcEM7QUFFQSxhQUFTLGdCQUFxQztBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUNyQixVQUFJLElBQUssUUFBTztBQUNoQixZQUFNLE9BQ0osUUFBUSxrQkFDUCxNQUFNO0FBQ0wsY0FBTSxXQUNKLFdBQVcsZ0JBQ1YsV0FDRTtBQUNMLFlBQUksQ0FBQyxTQUFVLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUN6RCxlQUFPLElBQUksU0FBUztBQUFBLE1BQ3RCO0FBQ0YsVUFBSTtBQUNGLGNBQU0sS0FBSztBQUNYLHFCQUFhLElBQUksV0FBVztBQUM1QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsbUJBQVcsUUFBUSxJQUFJLFdBQVc7QUFDbEMsa0JBQVU7QUFDVixlQUFPO0FBQUEsTUFDVCxRQUFRO0FBQ04sY0FBTTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLFdBQVcsS0FBZ0Q7QUFDeEUsVUFBSTtBQUVGLGNBQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxHQUFHLENBQUM7QUFDbkMsWUFBSSxDQUFDLElBQUksR0FBSSxRQUFPO0FBQ3BCLGVBQU8sTUFBTSxJQUFJLFlBQVk7QUFBQSxNQUMvQixRQUFRO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsY0FBYyxVQUErQztBQUMxRSxVQUFJLFNBQVUsUUFBTztBQUNyQixZQUFNLFNBQVMsUUFBUSxJQUFJLFFBQVE7QUFDbkMsVUFBSSxPQUFRLFFBQU87QUFDbkIsWUFBTSxXQUFXLGVBQWUsSUFBSSxRQUFRO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBRXJCLFlBQU0sUUFBUSxZQUFZO0FBQ3hCLFlBQUk7QUFDRixnQkFBTSxjQUFjLGFBQWEsSUFBSSxRQUFRO0FBQzdDLGNBQUksYUFBYTtBQUNmLGtCQUFNO0FBQ04sZ0JBQUksU0FBVSxRQUFPO0FBQ3JCLGtCQUFNLFlBQVksUUFBUSxJQUFJLFFBQVE7QUFDdEMsZ0JBQUksVUFBVyxRQUFPO0FBQUEsVUFDeEI7QUFDQSxnQkFBTSxXQUFXLGNBQWM7QUFDL0IsY0FBSSxDQUFDLFNBQVUsUUFBTztBQUN0QixjQUFJLFFBQVEsU0FBUyxJQUFJLFFBQVE7QUFDakMsY0FBSSxDQUFDLE9BQU87QUFDVixnQkFBSSxlQUFlLElBQUksUUFBUSxFQUFHLFFBQU87QUFDekMsa0JBQU0sVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUN6QyxnQkFBSSxDQUFDLFdBQVcsU0FBVSxRQUFPO0FBQ2pDLG9CQUFRO0FBQUEsVUFDVjtBQUVBLGdCQUFNLE1BQU0sTUFBTSxTQUFTLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3pELGNBQUksU0FBVSxRQUFPO0FBQ3JCLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixrQkFBUSxJQUFJLFVBQVUsR0FBRztBQUN6QixpQkFBTztBQUFBLFFBQ1QsUUFBUTtBQUNOLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixpQkFBTztBQUFBLFFBQ1QsVUFBRTtBQUNBLHlCQUFlLE9BQU8sUUFBUTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixHQUFHO0FBQ0gscUJBQWUsSUFBSSxVQUFVLElBQUk7QUFDakMsYUFBTztBQUFBLElBQ1Q7QUFFQSxhQUFTLFFBQVEsU0FBUyxHQUFTO0FBQ2pDO0FBQ0EsbUJBQWE7QUFDYixzQkFBZ0I7QUFDaEIsVUFBSSxDQUFDLFdBQVk7QUFDakIsWUFBTSxTQUFTO0FBQ2YsbUJBQWE7QUFDYixVQUFJO0FBQ0YsWUFBSSxTQUFTLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyx5QkFBeUI7QUFDakUsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixDQUFDO0FBQzFDLGlCQUFPLEtBQUssS0FBSyxpQkFBaUIsT0FBTyxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQzNELGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsR0FBRyxJQUFJLFNBQVMsR0FBSTtBQUM3RCxpQkFBTyxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUN0QyxPQUFPO0FBQ0wsaUJBQU8sT0FBTyxLQUFLO0FBQUEsUUFDckI7QUFBQSxNQUNGLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLGFBQVMsWUFBWSxLQUFhLE1BQXNCLEtBQW1CO0FBQ3pFLHNCQUFnQjtBQUNoQixXQUFLLGNBQWMsR0FBRyxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQ3ZDLFlBQUksUUFBUSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDbEQsMEJBQWdCO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFlBQVksUUFBUSxpQkFBaUIsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFNBQVM7QUFDcEU7QUFBQSxRQUNGO0FBQ0EsWUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3Qix1QkFBYSxFQUFDLEtBQUssS0FBSTtBQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixjQUFNLFlBQVksUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxlQUFPLFNBQVM7QUFDaEIsZUFBTyxPQUFPLEtBQUssUUFBUTtBQUMzQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsT0FBTztBQUNwQixjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsWUFBSSxTQUFTLEtBQUssS0FBSyxLQUFLLHlCQUF5QjtBQUNuRCxnQkFBTSxJQUFJLElBQUk7QUFDZCxlQUFLLEtBQUssaUJBQWlCLEdBQUcsQ0FBQztBQUMvQixlQUFLLEtBQUssd0JBQXdCLFdBQVcsSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxLQUFLLFFBQVE7QUFBQSxRQUNwQjtBQUNBLGVBQU8sVUFBVSxNQUFNO0FBQ3JCLGNBQUksWUFBWSxXQUFXLFFBQVE7QUFDakMseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUNBLGVBQU8sTUFBTTtBQUNiLHFCQUFhLEVBQUMsS0FBSyxRQUFRLEtBQUk7QUFBQSxNQUNqQyxDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsUUFBUSxVQUFrQixPQUF1QixDQUFDLEdBQVM7QUFDbEUsVUFBSSxTQUFVO0FBQ2QsVUFBSSxZQUFZLFFBQVEsWUFBWSxrQkFBa0IsU0FBVTtBQUNoRSxjQUFRLEtBQUssVUFBVSxDQUFDO0FBQ3hCLFlBQU0sTUFBTSxFQUFFO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGFBQWE7QUFDL0MscUJBQWEsRUFBQyxLQUFLLFVBQVUsS0FBSTtBQUNqQztBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ2pDO0FBRUEsbUJBQWUsU0FBd0I7QUFDckMsVUFBSSxTQUFVO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFNBQVU7QUFDZixVQUFJLFNBQVMsVUFBVSxhQUFhO0FBQ2xDLFlBQUk7QUFDRixnQkFBTSxTQUFTLE9BQU87QUFBQSxRQUN4QixRQUFRO0FBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksU0FBUyxVQUFVLFdBQVc7QUFDaEMsY0FBTSxNQUFNO0FBQ1osWUFBSSxjQUFjLENBQUMsVUFBVTtBQUMzQixnQkFBTSxFQUFDLEtBQUssS0FBSSxJQUFJO0FBQ3BCLHVCQUFhO0FBQ2Isc0JBQVksS0FBSyxNQUFNLGFBQWE7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFVBQU0sTUFBTyxXQUFpQztBQUM5QyxRQUFJLEtBQUssa0JBQWtCO0FBQ3pCLFlBQU0sWUFBWSxNQUFNO0FBQ3RCLGFBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxVQUFJLGlCQUFpQixlQUFlLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQ3JFLFVBQUksaUJBQWlCLFdBQVcsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFBQSxJQUNuRTtBQUVBLFdBQU87QUFBQSxNQUNMLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLEtBQUssUUFBUTtBQUNqQixZQUFJLFNBQVUsUUFBTyxFQUFDLFFBQVEsQ0FBQyxHQUFHLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBQztBQUM3RCxjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLHFCQUFPLEtBQUssR0FBRztBQUFBLFlBQ2pCLEdBQUc7QUFDSCxrQkFBTSxVQUFVLEtBQUssUUFBUSxNQUFNO0FBQ2pDLGtCQUFJLGFBQWEsSUFBSSxHQUFHLE1BQU0sU0FBUztBQUNyQyw2QkFBYSxPQUFPLEdBQUc7QUFBQSxjQUN6QjtBQUFBLFlBQ0YsQ0FBQztBQUNELHlCQUFhLElBQUksS0FBSyxPQUFPO0FBQzdCLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU8sRUFBQyxRQUFRLE9BQU07QUFBQSxNQUN4QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxRQUFRLFVBQVUsT0FBTyxDQUFDLEdBQUc7QUFDM0IsWUFBSSxZQUFZLE1BQU87QUFDdkIsY0FBTSxXQUFXLGNBQWM7QUFDL0IsWUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGVBQWUsQ0FBQyxRQUFTO0FBQzdELGNBQU0sU0FBUyxLQUFLLFlBQVk7QUFDaEMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBSSxTQUFTLEtBQUssU0FBUyxVQUFhLElBQUksT0FBTyxPQUFRO0FBQzNELGtCQUFVLElBQUksVUFBVSxDQUFDO0FBRXpCLGFBQUssY0FBYyxRQUFRLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDNUMsY0FBSSxZQUFZLFNBQVMsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFFBQVM7QUFDdEQsZ0JBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxnQkFBTSxPQUFPLElBQUksV0FBVztBQUM1QixpQkFBTyxTQUFTO0FBQ2hCLGdCQUFNLFdBQVcsS0FBSyxRQUFRO0FBQzlCLGdCQUFNLFNBQVMsS0FBSyxVQUFVO0FBQzlCLGNBQUksT0FBTyxjQUFjO0FBQ3ZCLG1CQUFPLGFBQWEsUUFDbEIsU0FBUyxJQUNMLEtBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFDMUQ7QUFBQSxVQUNSO0FBQ0EsZUFBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxpQkFBTyxRQUFRLElBQUk7QUFDbkIsZUFBSyxRQUFRLE9BQU87QUFDcEIsaUJBQU8sTUFBTTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUNiLDRCQUFvQjtBQUNwQixnQkFBUSxRQUFRLElBQUk7QUFDcEIsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLGFBQWE7QUFDWCw0QkFBb0I7QUFDcEIsZ0JBQVEsQ0FBQztBQUNULGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUN4RCxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQUEsTUFDZixhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFVBQVU7QUFDUixtQkFBVztBQUNYLGdCQUFRO0FBQ1IsY0FBTSxNQUFNO0FBQ1osY0FBTSxVQUFVO0FBQ2hCLGNBQU07QUFDTixxQkFBYTtBQUNiLGtCQUFVO0FBQ1Ysa0JBQVU7QUFDVixhQUFLLFNBQVMsUUFBUSxFQUFFLE1BQU0sTUFBTTtBQUFBLFFBQUMsQ0FBQztBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzFiTyxNQUFNLGNBQU4sTUFBa0I7QUFBQSxJQUNmLFFBQVEsWUFBWTtBQUFBLE1BQzFCLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLGdCQUFnQjtBQUFBLElBQ2xCLENBQUM7QUFBQSxJQUNPLFlBQVk7QUFBQSxJQUNaLGFBQWE7QUFBQSxJQUVyQixNQUFNLGdCQUErQjtBQUNuQyxXQUFLLE1BQU0sT0FBTztBQUNsQixVQUFJLENBQUMsS0FBSyxXQUFXO0FBQ25CLGFBQUssWUFBWTtBQUNqQixZQUFJO0FBQ0YsZ0JBQU0sS0FBSyxNQUFNLEtBQUssRUFBRSxLQUFLLGdDQUFnQyxDQUFDO0FBQUEsUUFDaEUsUUFBUTtBQUFBLFFBRVI7QUFBQSxNQUNGO0FBQ0EsVUFBSSxDQUFDLEtBQUssY0FBYyxDQUFDLEtBQUssTUFBTSxRQUFRLEdBQUc7QUFDN0MsYUFBSyxhQUFhO0FBQ2xCLGFBQUssTUFBTSxRQUFRLE9BQU8sRUFBRSxNQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFFQSxhQUFzQjtBQUNwQixXQUFLLE1BQU0sT0FBTztBQUNsQixZQUFNLFFBQVEsS0FBSyxNQUFNLFdBQVc7QUFDcEMsVUFBSSxDQUFDLFNBQVMsS0FBSyxhQUFhLENBQUMsS0FBSyxZQUFZO0FBQ2hELGFBQUssYUFBYTtBQUNsQixhQUFLLE1BQU0sUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ3JFO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLFVBQW1CO0FBQ2pCLGFBQU8sS0FBSyxNQUFNLFFBQVE7QUFBQSxJQUM1QjtBQUFBLElBRVEsV0FBd0Q7QUFDOUQsVUFBSSxLQUFLLE1BQU0sUUFBUSxFQUFHLFFBQU87QUFDakMsWUFBTSxNQUFNLEtBQUssTUFBTTtBQUN2QixZQUFNLE1BQU0sS0FBSyxNQUFNO0FBQ3ZCLFVBQUksQ0FBQyxPQUFPLENBQUMsSUFBSyxRQUFPO0FBQ3pCLFVBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsWUFBSSxPQUFPLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQUEsTUFDN0I7QUFDQSxhQUFPLEVBQUUsS0FBSyxJQUFJO0FBQUEsSUFDcEI7QUFBQTtBQUFBLElBR0EsZ0JBQXNCO0FBQ3BCLFlBQU0sUUFBUSxLQUFLLFNBQVM7QUFDNUIsVUFBSSxDQUFDLE1BQU87QUFDWixZQUFNLEVBQUUsS0FBSyxJQUFJLElBQUk7QUFDckIsWUFBTSxNQUFNLElBQUk7QUFDaEIsWUFBTSxNQUFNO0FBQ1osWUFBTSxTQUFTLElBQUksYUFBYSxHQUFHLEtBQUssTUFBTSxJQUFJLGFBQWEsR0FBRyxHQUFHLElBQUksVUFBVTtBQUNuRixZQUFNLE9BQU8sT0FBTyxlQUFlLENBQUM7QUFDcEMsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFFBQVEsS0FBSztBQUNwQyxjQUFNLE1BQU0sS0FBSyxJQUFLLElBQUksS0FBSyxTQUFVLEtBQUssRUFBRTtBQUNoRCxhQUFLLENBQUMsS0FBSyxLQUFLLE9BQU8sSUFBSSxJQUFJLEtBQUssTUFBTTtBQUFBLE1BQzVDO0FBQ0EsWUFBTSxNQUFNLElBQUksbUJBQW1CO0FBQ25DLFVBQUksU0FBUztBQUViLFlBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxhQUFPLE9BQU87QUFDZCxhQUFPLFVBQVUsZUFBZSxNQUFNLEdBQUc7QUFDekMsYUFBTyxVQUFVLDZCQUE2QixLQUFLLE1BQU0sR0FBRztBQUM1RCxhQUFPLEVBQUUsUUFBUTtBQUVqQixZQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLFdBQUssS0FBSyxlQUFlLE1BQU0sR0FBRztBQUNsQyxXQUFLLEtBQUssNkJBQTZCLE1BQU0sTUFBTSxHQUFHO0FBRXRELFVBQUksUUFBUSxNQUFNO0FBQ2xCLGFBQU8sUUFBUSxJQUFJO0FBQ25CLFdBQUssUUFBUSxHQUFHO0FBQ2hCLFVBQUksTUFBTSxHQUFHO0FBQUEsSUFDZjtBQUFBO0FBQUEsSUFHQSxnQkFBc0I7QUFDcEIsWUFBTSxRQUFRLEtBQUssU0FBUztBQUM1QixVQUFJLENBQUMsTUFBTztBQUNaLFlBQU0sRUFBRSxLQUFLLElBQUksSUFBSTtBQUNyQixZQUFNLE1BQU0sSUFBSTtBQUNoQixZQUFNLFFBQVEsQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUMvQixZQUFNLFFBQVEsQ0FBQyxHQUFHLFFBQVE7QUFDeEIsY0FBTSxNQUFNLElBQUksaUJBQWlCO0FBQ2pDLGNBQU0sSUFBSSxJQUFJLFdBQVc7QUFDekIsWUFBSSxPQUFPLFFBQVEsSUFBSSxhQUFhO0FBQ3BDLFlBQUksVUFBVSxlQUFlLEdBQUcsTUFBTSxNQUFNLEtBQUs7QUFDakQsVUFBRSxLQUFLLGVBQWUsUUFBUSxNQUFNLElBQUksTUFBTSxNQUFNLEtBQUs7QUFDekQsVUFBRSxLQUFLLDZCQUE2QixNQUFPLE1BQU0sTUFBTSxRQUFRLElBQUk7QUFDbkUsWUFBSSxRQUFRLENBQUM7QUFDYixVQUFFLFFBQVEsR0FBRztBQUNiLFlBQUksTUFBTSxNQUFNLE1BQU0sS0FBSztBQUMzQixZQUFJLEtBQUssTUFBTSxNQUFNLFFBQVEsSUFBSTtBQUFBLE1BQ25DLENBQUM7QUFBQSxJQUNIO0FBQUE7QUFBQSxJQUdBLGNBQW9CO0FBQ2xCLFlBQU0sUUFBUSxLQUFLLFNBQVM7QUFDNUIsVUFBSSxDQUFDLE1BQU87QUFDWixZQUFNLEVBQUUsS0FBSyxJQUFJLElBQUk7QUFDckIsWUFBTSxNQUFNLElBQUk7QUFFaEIsWUFBTSxNQUFNLElBQUksaUJBQWlCO0FBQ2pDLFlBQU0sSUFBSSxJQUFJLFdBQVc7QUFDekIsVUFBSSxPQUFPO0FBQ1gsVUFBSSxVQUFVLGVBQWUsS0FBSyxHQUFHO0FBQ3JDLFVBQUksVUFBVSw2QkFBNkIsSUFBSSxNQUFNLElBQUk7QUFDekQsUUFBRSxLQUFLLGVBQWUsTUFBTSxHQUFHO0FBQy9CLFFBQUUsS0FBSyw2QkFBNkIsTUFBTyxNQUFNLElBQUk7QUFDckQsVUFBSSxRQUFRLENBQUM7QUFDYixRQUFFLFFBQVEsR0FBRztBQUNiLFVBQUksTUFBTSxHQUFHO0FBQ2IsVUFBSSxLQUFLLE1BQU0sSUFBSTtBQUduQixZQUFNLFFBQVEsSUFBSSxpQkFBaUI7QUFDbkMsWUFBTSxLQUFLLElBQUksV0FBVztBQUMxQixZQUFNLE9BQU87QUFDYixZQUFNLFVBQVUsZUFBZSxLQUFLLE1BQU0sSUFBSTtBQUM5QyxZQUFNLFVBQVUsNkJBQTZCLEtBQUssTUFBTSxJQUFJO0FBQzVELFNBQUcsS0FBSyxlQUFlLE1BQU0sTUFBTSxJQUFJO0FBQ3ZDLFNBQUcsS0FBSyw2QkFBNkIsTUFBTyxNQUFNLElBQUk7QUFDdEQsWUFBTSxRQUFRLEVBQUU7QUFDaEIsU0FBRyxRQUFRLEdBQUc7QUFDZCxZQUFNLE1BQU0sTUFBTSxJQUFJO0FBQ3RCLFlBQU0sS0FBSyxNQUFNLElBQUk7QUFBQSxJQUN2QjtBQUFBO0FBQUEsSUFHQSxjQUFvQjtBQUNsQixZQUFNLFFBQVEsS0FBSyxTQUFTO0FBQzVCLFVBQUksQ0FBQyxNQUFPO0FBQ1osWUFBTSxFQUFFLEtBQUssSUFBSSxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxJQUFJO0FBQ2hCLFlBQU0sUUFBUSxDQUFDLEtBQUssUUFBUSxHQUFHO0FBQy9CLFlBQU0sUUFBUSxDQUFDLE1BQU0sTUFBTTtBQUN6QixjQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sSUFBSSxJQUFJLFdBQVc7QUFDekIsWUFBSSxPQUFPO0FBQ1gsWUFBSSxVQUFVLGVBQWUsTUFBTSxNQUFNLElBQUksSUFBSTtBQUNqRCxlQUFPLE9BQU87QUFDZCxlQUFPLFVBQVUsZUFBZSxLQUFLLE1BQU0sSUFBSSxJQUFJO0FBQ25ELGVBQU8sVUFBVSx3QkFBd0IsTUFBTSxNQUFNLElBQUksT0FBTyxJQUFJO0FBQ3BFLGVBQU8sVUFBVSw2QkFBNkIsS0FBSyxNQUFNLElBQUk7QUFDN0QsVUFBRSxLQUFLLGVBQWUsTUFBTyxNQUFNLElBQUksSUFBSTtBQUMzQyxVQUFFLEtBQUssd0JBQXdCLE1BQU0sTUFBTSxJQUFJLE9BQU8sSUFBSTtBQUMxRCxVQUFFLEtBQUssNkJBQTZCLE1BQU8sTUFBTSxJQUFJO0FBQ3JELFlBQUksUUFBUSxNQUFNO0FBQ2xCLGVBQU8sUUFBUSxDQUFDO0FBQ2hCLFVBQUUsUUFBUSxHQUFHO0FBQ2IsWUFBSSxNQUFNLE1BQU0sSUFBSSxJQUFJO0FBQ3hCLFlBQUksS0FBSyxNQUFNLElBQUk7QUFBQSxNQUNyQixDQUFDO0FBQUEsSUFDSDtBQUFBO0FBQUEsSUFHQSxtQkFBeUI7QUFDdkIsWUFBTSxRQUFRLEtBQUssU0FBUztBQUM1QixVQUFJLENBQUMsTUFBTztBQUNaLFlBQU0sRUFBRSxLQUFLLElBQUksSUFBSTtBQUNyQixZQUFNLE1BQU0sSUFBSTtBQUNoQixPQUFDLFFBQVEsUUFBUSxNQUFNLEVBQUUsUUFBUSxDQUFDLE1BQU0sTUFBTTtBQUM1QyxjQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsY0FBTSxJQUFJLElBQUksV0FBVztBQUN6QixZQUFJLE9BQU87QUFDWCxZQUFJLFVBQVUsZUFBZSxNQUFNLEdBQUc7QUFDdEMsVUFBRSxLQUFLLGVBQWUsUUFBUSxJQUFJLElBQUksR0FBRztBQUN6QyxVQUFFLEtBQUssNkJBQTZCLE1BQU8sTUFBTSxJQUFJO0FBQ3JELFlBQUksUUFBUSxDQUFDO0FBQ2IsVUFBRSxRQUFRLEdBQUc7QUFDYixZQUFJLE1BQU0sR0FBRztBQUNiLFlBQUksS0FBSyxNQUFNLElBQUk7QUFBQSxNQUNyQixDQUFDO0FBQUEsSUFDSDtBQUFBO0FBQUEsSUFHQSxnQkFBc0I7QUFDcEIsWUFBTSxRQUFRLEtBQUssU0FBUztBQUM1QixVQUFJLENBQUMsTUFBTztBQUNaLFlBQU0sRUFBRSxLQUFLLElBQUksSUFBSTtBQUNyQixZQUFNLE1BQU0sSUFBSTtBQUNoQixZQUFNLE1BQU07QUFDWixZQUFNLE1BQU0sSUFBSSxhQUFhLEdBQUcsS0FBSyxNQUFNLElBQUksYUFBYSxHQUFHLEdBQUcsSUFBSSxVQUFVO0FBQ2hGLFlBQU0sSUFBSSxJQUFJLGVBQWUsQ0FBQztBQUM5QixlQUFTLElBQUksR0FBRyxJQUFJLEVBQUUsUUFBUSxLQUFLO0FBQ2pDLFVBQUUsQ0FBQyxLQUFLLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxLQUFLLElBQUssSUFBSSxFQUFFLFNBQVUsS0FBSyxFQUFFLElBQUk7QUFBQSxNQUN4RTtBQUNBLFlBQU0sTUFBTSxJQUFJLG1CQUFtQjtBQUNuQyxVQUFJLFNBQVM7QUFDYixZQUFNLE9BQU8sSUFBSSxtQkFBbUI7QUFDcEMsV0FBSyxPQUFPO0FBQ1osV0FBSyxVQUFVLFFBQVE7QUFDdkIsWUFBTSxJQUFJLElBQUksV0FBVztBQUN6QixRQUFFLEtBQUssZUFBZSxNQUFNLEdBQUc7QUFDL0IsUUFBRSxLQUFLLDZCQUE2QixNQUFNLE1BQU0sR0FBRztBQUNuRCxVQUFJLFFBQVEsSUFBSTtBQUNoQixXQUFLLFFBQVEsQ0FBQztBQUNkLFFBQUUsUUFBUSxHQUFHO0FBQ2IsVUFBSSxNQUFNLEdBQUc7QUFBQSxJQUNmO0FBQUEsSUFFQSxZQUFrQjtBQUNoQixZQUFNLFFBQVEsS0FBSyxTQUFTO0FBQzVCLFVBQUksQ0FBQyxNQUFPO0FBQ1osWUFBTSxFQUFFLEtBQUssSUFBSSxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxJQUFJO0FBQ2hCLFlBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxZQUFNLElBQUksSUFBSSxXQUFXO0FBQ3pCLFVBQUksT0FBTztBQUNYLFVBQUksVUFBVSxlQUFlLEtBQUssR0FBRztBQUNyQyxVQUFJLFVBQVUsd0JBQXdCLEtBQUssTUFBTSxJQUFJO0FBQ3JELFFBQUUsS0FBSyxlQUFlLE1BQU0sR0FBRztBQUMvQixRQUFFLEtBQUssNkJBQTZCLE1BQU8sTUFBTSxJQUFJO0FBQ3JELFVBQUksUUFBUSxDQUFDO0FBQ2IsUUFBRSxRQUFRLEdBQUc7QUFDYixVQUFJLE1BQU0sR0FBRztBQUNiLFVBQUksS0FBSyxNQUFNLElBQUk7QUFBQSxJQUNyQjtBQUFBLEVBQ0Y7OztBQzVOTyxNQUFNLHNCQUFOLE1BQTBCO0FBQUEsSUFDdkI7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0Esa0JBQWtCO0FBQUEsSUFDbEIsV0FBVztBQUFBLElBQ1gsUUFBUTtBQUFBLElBQ1IsU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLElBQ04sWUFBK0IsQ0FBQztBQUFBLElBRXhDLFlBQVksUUFBMkI7QUFDckMsV0FBSyxTQUFTO0FBQ2QsWUFBTSxNQUFNLE9BQU8sV0FBVyxJQUFJO0FBQ2xDLFVBQUksQ0FBQyxJQUFLLE9BQU0sSUFBSSxNQUFNLHFDQUFxQztBQUMvRCxXQUFLLE1BQU07QUFFWCxXQUFLLGVBQWUsSUFBSSxNQUFNO0FBQzlCLFdBQUssYUFBYSxTQUFTLE1BQU07QUFDL0IsYUFBSyxrQkFBa0I7QUFBQSxNQUN6QjtBQUNBLFdBQUssYUFBYSxNQUFNO0FBRXhCLGVBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxLQUFLO0FBQzNCLGFBQUssVUFBVSxLQUFLO0FBQUEsVUFDbEIsR0FBRyxLQUFLLE9BQU87QUFBQSxVQUNmLEdBQUcsS0FBSyxPQUFPO0FBQUEsVUFDZixPQUFPLE9BQU8sS0FBSyxPQUFPLElBQUk7QUFBQSxVQUM5QixNQUFNLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFBQSxRQUM5QixDQUFDO0FBQUEsTUFDSDtBQUNBLFdBQUssT0FBTztBQUFBLElBQ2Q7QUFBQSxJQUVBLFNBQWU7QUFDYixZQUFNLFNBQVMsS0FBSyxPQUFPO0FBQzNCLFVBQUksQ0FBQyxPQUFRO0FBQ2IsWUFBTSxPQUFPLE9BQU8sc0JBQXNCO0FBQzFDLFdBQUssUUFBUSxLQUFLLElBQUksS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLENBQUM7QUFDakQsV0FBSyxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxLQUFLLE1BQU0sQ0FBQztBQUNuRCxXQUFLLE1BQU0sS0FBSyxJQUFJLE9BQU8sb0JBQW9CLEdBQUcsQ0FBQztBQUNuRCxXQUFLLE9BQU8sUUFBUSxLQUFLLE1BQU0sS0FBSyxRQUFRLEtBQUssR0FBRztBQUNwRCxXQUFLLE9BQU8sU0FBUyxLQUFLLE1BQU0sS0FBSyxTQUFTLEtBQUssR0FBRztBQUN0RCxXQUFLLElBQUksYUFBYSxLQUFLLEtBQUssR0FBRyxHQUFHLEtBQUssS0FBSyxHQUFHLENBQUM7QUFBQSxJQUN0RDtBQUFBLElBRVEsS0FBSyxJQUFvQjtBQUMvQixZQUFNLE9BQU8sS0FBSyxJQUFJLElBQUksS0FBSyxRQUFRLElBQUk7QUFDM0MsYUFBTyxPQUFPLE1BQU0sS0FBSyxRQUFRLE9BQU87QUFBQSxJQUMxQztBQUFBLElBRVEsS0FBSyxJQUFvQjtBQUMvQixZQUFNLFNBQVMsS0FBSyxJQUFJLElBQUksS0FBSyxTQUFTLElBQUk7QUFDOUMsWUFBTSxTQUFTLEtBQUssSUFBSSxJQUFJLEtBQUssU0FBUyxJQUFJO0FBQzlDLGFBQU8sU0FBUyxNQUFNLEtBQUssU0FBUyxTQUFTO0FBQUEsSUFDL0M7QUFBQTtBQUFBLElBR0EsUUFBUSxTQUFpQixTQUFpQixPQUd4QztBQUNBLFlBQU0sT0FBTyxLQUFLLE9BQU8sc0JBQXNCO0FBQy9DLFlBQU0sS0FBSyxVQUFVLEtBQUs7QUFDMUIsWUFBTSxLQUFLLFVBQVUsS0FBSztBQUcxQixpQkFBVyxLQUFLLE1BQU0sU0FBUztBQUM3QixjQUFNLEtBQUssS0FBSyxLQUFLLEVBQUUsQ0FBQztBQUN4QixjQUFNLEtBQUssS0FBSyxLQUFLLEVBQUUsQ0FBQztBQUN4QixjQUFNLE9BQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxLQUFLLEVBQUU7QUFDeEMsWUFBSSxRQUFRLElBQUk7QUFDZCxpQkFBTyxFQUFFLFVBQVUsRUFBRSxJQUFJLFNBQVMsS0FBSztBQUFBLFFBQ3pDO0FBQUEsTUFDRjtBQUdBLFVBQUksWUFBMkI7QUFDL0IsVUFBSSxXQUFXO0FBQ2YsaUJBQVcsU0FBUyxNQUFNLFFBQVE7QUFDaEMsY0FBTSxJQUFJLE1BQU0sUUFBUSxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sTUFBTSxJQUFJO0FBQ3ZELGNBQU0sSUFBSSxNQUFNLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE1BQU0sRUFBRTtBQUNyRCxZQUFJLENBQUMsS0FBSyxDQUFDLEVBQUc7QUFDZCxjQUFNLElBQUksS0FBSztBQUFBLFVBQ2I7QUFBQSxVQUNBO0FBQUEsVUFDQSxLQUFLLEtBQUssRUFBRSxDQUFDO0FBQUEsVUFDYixLQUFLLEtBQUssRUFBRSxDQUFDO0FBQUEsVUFDYixLQUFLLEtBQUssRUFBRSxDQUFDO0FBQUEsVUFDYixLQUFLLEtBQUssRUFBRSxDQUFDO0FBQUEsUUFDZjtBQUNBLFlBQUksSUFBSSxVQUFVO0FBQ2hCLHFCQUFXO0FBQ1gsc0JBQVksTUFBTTtBQUFBLFFBQ3BCO0FBQUEsTUFDRjtBQUVBLGFBQU8sRUFBRSxVQUFVLE1BQU0sU0FBUyxVQUFVO0FBQUEsSUFDOUM7QUFBQSxJQUVRLGNBQWMsSUFBWSxJQUFZLElBQVksSUFBWSxJQUFZLElBQW9CO0FBQ3BHLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFlBQU0sUUFBUSxLQUFLLEtBQUssS0FBSztBQUM3QixVQUFJLFVBQVUsRUFBRyxRQUFPLEtBQUssTUFBTSxLQUFLLElBQUksS0FBSyxFQUFFO0FBQ25ELFlBQU0sSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxLQUFLLE1BQU0sTUFBTSxLQUFLLE1BQU0sTUFBTSxLQUFLLENBQUM7QUFDNUUsYUFBTyxLQUFLLE1BQU0sTUFBTSxLQUFLLElBQUksS0FBSyxNQUFNLEtBQUssSUFBSSxHQUFHO0FBQUEsSUFDMUQ7QUFBQSxJQUVBLE9BQU8sT0FBd0IsSUFBa0I7QUFDL0MsV0FBSyxZQUFZO0FBQ2pCLFlBQU0sTUFBTSxLQUFLO0FBQ2pCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxJQUFJLEtBQUs7QUFFZixVQUFJLFVBQVUsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUd4QixVQUFJLEtBQUssaUJBQWlCO0FBQ3hCLFlBQUksVUFBVSxLQUFLLGNBQWMsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLE1BQzdDLE9BQU87QUFDTCxZQUFJLFlBQVk7QUFDaEIsWUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFBQSxNQUN6QjtBQUdBLFVBQUksTUFBTSxXQUFXLFdBQVc7QUFDOUIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksU0FBUyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsTUFDekIsV0FBVyxNQUFNLFdBQVcsVUFBVTtBQUNwQyxZQUFJLFlBQVk7QUFDaEIsWUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFBQSxNQUN6QixPQUFPO0FBQ0wsWUFBSSxZQUFZO0FBQ2hCLFlBQUksU0FBUyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsTUFDekI7QUFHQSxXQUFLLHNCQUFzQixLQUFLLEdBQUcsQ0FBQztBQUdwQyxXQUFLLGNBQWMsS0FBSyxLQUFLO0FBRzdCLGlCQUFXLFNBQVMsTUFBTSxRQUFRO0FBQ2hDLGFBQUssVUFBVSxLQUFLLE9BQU8sS0FBSztBQUFBLE1BQ2xDO0FBR0EsaUJBQVcsVUFBVSxNQUFNLFNBQVM7QUFDbEMsYUFBSyxXQUFXLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDcEM7QUFHQSxXQUFLLHFCQUFxQixLQUFLLE9BQU8sRUFBRTtBQUFBLElBQzFDO0FBQUEsSUFFUSxzQkFBc0IsS0FBK0IsR0FBVyxHQUFpQjtBQUN2RixVQUFJLEtBQUs7QUFFVCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFlBQU0sT0FBTztBQUNiLGVBQVMsSUFBSSxNQUFNLElBQUksR0FBRyxLQUFLLE1BQU07QUFDbkMsWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLEdBQUcsRUFBRTtBQUNoQixZQUFJLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDcEIsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUNBLGVBQVMsSUFBSSxNQUFNLElBQUksR0FBRyxLQUFLLE1BQU07QUFDbkMsWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLElBQUksQ0FBQztBQUNoQixZQUFJLE9BQU8sSUFBSSxJQUFJLENBQUM7QUFDcEIsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUdBLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxXQUFXLEdBQUcsR0FBRyxJQUFJLElBQUksSUFBSSxFQUFFO0FBQ25DLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxXQUFXLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFO0FBR3JDLFlBQU0sS0FBSyxJQUFJO0FBQ2YsWUFBTSxLQUFLLElBQUk7QUFDZixVQUFJLFVBQVUsSUFBSSxFQUFFO0FBQ3BCLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxVQUFVO0FBQ2QsVUFBSSxJQUFJLEdBQUcsR0FBRyxJQUFJLEdBQUcsS0FBSyxLQUFLLENBQUM7QUFDaEMsVUFBSSxPQUFPO0FBQ1gsZUFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsWUFBSSxPQUFPLEtBQUssS0FBSyxDQUFDO0FBQ3RCLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxHQUFHLEdBQUc7QUFDakIsWUFBSSxPQUFPLEdBQUcsRUFBRTtBQUNoQixZQUFJLE9BQU8sR0FBRyxDQUFDO0FBQ2YsWUFBSSxPQUFPLElBQUksRUFBRTtBQUNqQixZQUFJLFVBQVU7QUFDZCxZQUFJLEtBQUs7QUFBQSxNQUNYO0FBQ0EsVUFBSSxPQUFPO0FBQ1gsVUFBSSxZQUFZO0FBQ2hCLFVBQUksWUFBWTtBQUNoQixVQUFJLFNBQVMsS0FBSyxHQUFHLEdBQUc7QUFDeEIsVUFBSSxRQUFRO0FBQUEsSUFDZDtBQUFBLElBRVEsY0FBYyxLQUErQixPQUE4QjtBQUNqRixZQUFNLElBQUksS0FBSztBQUNmLFlBQU0sSUFBSSxLQUFLO0FBQ2YsVUFBSSxLQUFLO0FBR1QsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLElBQUksTUFBTSxDQUFDO0FBQ3RCLFVBQUksY0FBYyxJQUFJLEtBQUssSUFBSSxNQUFNLElBQUksTUFBTSxJQUFJLE1BQU0sSUFBSSxNQUFNLElBQUksSUFBSTtBQUMzRSxVQUFJLE9BQU8sR0FBRyxJQUFJLElBQUk7QUFDdEIsVUFBSSxPQUFPLEdBQUcsQ0FBQztBQUNmLFVBQUksVUFBVTtBQUNkLFVBQUksWUFBWSxNQUFNLFdBQVcsWUFBWSw0QkFBNEI7QUFDekUsVUFBSSxLQUFLO0FBQ1QsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixVQUFJLE9BQU87QUFHWCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLGVBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLGNBQU0sS0FBSyxLQUFLLE9BQU8sSUFBSTtBQUMzQixjQUFNLEtBQUssS0FBSyxPQUFRLElBQUksSUFBSztBQUNqQyxZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sS0FBSyxJQUFJLEVBQUU7QUFDdEIsWUFBSSxpQkFBaUIsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLEVBQUU7QUFDM0MsWUFBSSxpQkFBaUIsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLElBQUksRUFBRTtBQUNoRCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBR0EsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLElBQUksQ0FBQztBQUMzQyxVQUFJO0FBQUEsUUFDRixLQUFLLEtBQUssSUFBSTtBQUFBLFFBQ2QsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUNkLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDZCxLQUFLLEtBQUssSUFBSTtBQUFBLFFBQ2QsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUNkLEtBQUssS0FBSyxJQUFJO0FBQUEsTUFDaEI7QUFDQSxVQUFJO0FBQUEsUUFDRixLQUFLLEtBQUssSUFBSTtBQUFBLFFBQ2QsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUNkLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDZCxLQUFLLEtBQUssSUFBSTtBQUFBLFFBQ2QsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUNkLEtBQUssS0FBSyxJQUFJO0FBQUEsTUFDaEI7QUFDQSxVQUFJLGNBQWMsTUFBTSxXQUFXLFlBQVksNEJBQTRCO0FBQzNFLFVBQUksWUFBWSxNQUFNLFdBQVcsWUFBWSxLQUFLO0FBQ2xELFVBQUksVUFBVTtBQUNkLFVBQUksT0FBTztBQUdYLFlBQU0sbUJBQW1CO0FBQUEsUUFDdkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDckI7QUFDQSxpQkFBVyxLQUFLLGtCQUFrQjtBQUNoQyxhQUFLLGlCQUFpQixLQUFLLEtBQUssS0FBSyxFQUFFLENBQUMsR0FBRyxLQUFLLEtBQUssRUFBRSxDQUFDLEdBQUcsTUFBTSxXQUFXLFFBQVE7QUFBQSxNQUN0RjtBQUdBLFlBQU0sUUFBUTtBQUFBLFFBQ1osRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDckI7QUFDQSxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLGlCQUFXLEtBQUssT0FBTztBQUNyQixjQUFNLEtBQUssS0FBSyxLQUFLLEVBQUUsQ0FBQztBQUN4QixjQUFNLEtBQUssS0FBSyxLQUFLLEVBQUUsQ0FBQztBQUN4QixZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sS0FBSyxHQUFHLEtBQUssQ0FBQztBQUN6QixZQUFJLE9BQU8sSUFBSSxLQUFLLENBQUM7QUFDckIsWUFBSSxPQUFPLEtBQUssR0FBRyxLQUFLLENBQUM7QUFDekIsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUVBLFVBQUksUUFBUTtBQUFBLElBQ2Q7QUFBQSxJQUVRLGlCQUFpQixLQUErQixHQUFXLEdBQVcsT0FBc0I7QUFDbEcsVUFBSSxLQUFLO0FBQ1QsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLElBQUksSUFBSSxJQUFJLEVBQUU7QUFDekIsVUFBSSxPQUFPLEdBQUcsSUFBSSxFQUFFO0FBQ3BCLFVBQUksT0FBTyxJQUFJLElBQUksSUFBSSxFQUFFO0FBQ3pCLFVBQUksVUFBVTtBQUNkLFVBQUksWUFBWSxRQUFRLDhCQUE4QjtBQUN0RCxVQUFJLEtBQUs7QUFDVCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksT0FBTztBQUdYLFVBQUksVUFBVTtBQUNkLFVBQUksT0FBTyxHQUFHLElBQUksRUFBRTtBQUNwQixVQUFJLE9BQU8sSUFBSSxHQUFHLElBQUksRUFBRTtBQUN4QixVQUFJLGNBQWM7QUFDbEIsVUFBSSxPQUFPO0FBQ1gsVUFBSSxRQUFRO0FBQUEsSUFDZDtBQUFBLElBRVEsVUFBVSxLQUErQixPQUFvQixPQUE4QjtBQUNqRyxZQUFNLElBQUksTUFBTSxRQUFRLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxNQUFNLElBQUk7QUFDdkQsWUFBTSxJQUFJLE1BQU0sUUFBUSxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sTUFBTSxFQUFFO0FBQ3JELFVBQUksQ0FBQyxLQUFLLENBQUMsRUFBRztBQUVkLFlBQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxDQUFDO0FBQ3hCLFlBQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxDQUFDO0FBQ3hCLFlBQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxDQUFDO0FBQ3hCLFlBQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxDQUFDO0FBQ3hCLFlBQU0sYUFBYSxNQUFNLG9CQUFvQixNQUFNO0FBRW5ELFlBQU0sUUFDSixNQUFNLFdBQVcsU0FDYixZQUNBLE1BQU0sV0FBVyxTQUNmLFlBQ0E7QUFFUixVQUFJLEtBQUs7QUFFVCxVQUFJLFlBQVk7QUFDZCxZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLFlBQUksT0FBTyxJQUFJLEVBQUU7QUFDakIsWUFBSSxjQUFjO0FBQ2xCLFlBQUksWUFBWTtBQUNoQixZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBR0EsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLElBQUksRUFBRTtBQUNqQixVQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVksSUFBSSxNQUFNLGVBQWU7QUFDekMsVUFBSSxPQUFPO0FBR1gsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLElBQUksRUFBRTtBQUNqQixVQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVksTUFBTSxNQUFNLGVBQWU7QUFDM0MsVUFBSSxZQUFZLE1BQU0sWUFBWSxZQUFZLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztBQUM5RCxZQUFNLFlBQVksTUFBTSxXQUFXLFNBQVMsS0FBSyxNQUFNLFdBQVcsU0FBUyxLQUFLO0FBQ2hGLFVBQUksaUJBQWlCLENBQUMsS0FBSyxXQUFXO0FBQ3RDLFVBQUksT0FBTztBQUNYLFVBQUksWUFBWSxDQUFDLENBQUM7QUFHbEIsWUFBTSxNQUFNLEtBQUssTUFBTTtBQUN2QixZQUFNLE1BQU0sS0FBSyxNQUFNO0FBQ3ZCLFVBQUksWUFBWSxhQUFhLFlBQVk7QUFDekMsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixVQUFJLFVBQVU7QUFDZCxVQUFJLFVBQVUsS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksQ0FBQztBQUN6QyxVQUFJLEtBQUs7QUFDVCxVQUFJLE9BQU87QUFFWCxVQUFJLE9BQU87QUFDWCxVQUFJLFlBQVk7QUFDaEIsVUFBSSxlQUFlO0FBQ25CLFVBQUksWUFBWSxhQUFhLFlBQVk7QUFDekMsVUFBSSxTQUFTLEdBQUcsTUFBTSxXQUFXLElBQUksTUFBTSxpQkFBaUIsSUFBSSxJQUFJLEVBQUU7QUFFdEUsVUFBSSxRQUFRO0FBQUEsSUFDZDtBQUFBLElBRVEsV0FBVyxLQUErQixRQUFnQixPQUE4QjtBQUM5RixZQUFNLElBQUksS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUM1QixZQUFNLElBQUksS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUM1QixZQUFNLGFBQWEsTUFBTSxxQkFBcUIsT0FBTztBQUNyRCxZQUFNLFdBQVcsT0FBTyxRQUFRO0FBRWhDLFVBQUksS0FBSztBQUdULFVBQUksVUFBVTtBQUNaLGNBQU0sUUFBUSxLQUFLLEtBQUssSUFBSSxLQUFLLFdBQVcsQ0FBQyxJQUFJO0FBQ2pELFlBQUksVUFBVTtBQUNkLFlBQUksSUFBSSxHQUFHLEdBQUcsT0FBTyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ25DLFlBQUksY0FBYztBQUNsQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUdBLFVBQUksWUFBWTtBQUNkLFlBQUksVUFBVTtBQUNkLFlBQUksSUFBSSxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ2hDLFlBQUksWUFBWTtBQUNoQixZQUFJLEtBQUs7QUFDVCxZQUFJLGNBQWM7QUFDbEIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFHQSxVQUFJLFVBQVU7QUFDZCxVQUFJLElBQUksR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNoQyxVQUFJLFlBQVksT0FBTyxPQUFPLFlBQVksWUFBWTtBQUN0RCxVQUFJLEtBQUs7QUFDVCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksT0FBTztBQUdYLFVBQUksT0FBTztBQUNYLFVBQUksWUFBWTtBQUNoQixVQUFJLGVBQWU7QUFDbkIsWUFBTSxPQUNKLE9BQU8sT0FBTyxZQUNWLGNBQ0EsT0FBTyxZQUFZLGFBQ2pCLGlCQUNBLE9BQU8sWUFBWSxZQUNqQixXQUNBLE9BQU8sWUFBWSxVQUNqQixjQUNBO0FBQ1osVUFBSSxTQUFTLE1BQU0sR0FBRyxJQUFJLENBQUM7QUFHM0IsVUFBSSxPQUFPO0FBQ1gsWUFBTSxTQUFTLEtBQUssSUFBSSxJQUFJLElBQUksWUFBWSxPQUFPLElBQUksRUFBRSxRQUFRLEVBQUU7QUFDbkUsVUFBSSxZQUFZLGFBQWEsWUFBWTtBQUN6QyxVQUFJLGNBQWMsYUFBYSxZQUFZO0FBQzNDLFVBQUksWUFBWTtBQUNoQixVQUFJLFVBQVU7QUFDZCxVQUFJLFVBQVUsSUFBSSxTQUFTLEdBQUcsSUFBSSxJQUFJLFFBQVEsSUFBSSxDQUFDO0FBQ25ELFVBQUksS0FBSztBQUNULFVBQUksT0FBTztBQUVYLFVBQUksWUFBWSxhQUFhLFlBQVk7QUFDekMsVUFBSSxTQUFTLE9BQU8sTUFBTSxHQUFHLElBQUksRUFBRTtBQUduQyxZQUFNLE9BQU87QUFDYixZQUFNLE9BQU8sSUFBSSxPQUFPO0FBQ3hCLFlBQU0sT0FBTyxJQUFJO0FBQ2pCLFlBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxPQUFPLFFBQVEsT0FBTyxRQUFRLENBQUM7QUFDckUsVUFBSSxZQUFZO0FBQ2hCLFVBQUksU0FBUyxNQUFNLE1BQU0sTUFBTSxDQUFDO0FBQ2hDLFVBQUksWUFBWSxRQUFRLE9BQU8sWUFBWSxRQUFRLE9BQU8sWUFBWTtBQUN0RSxVQUFJLFNBQVMsTUFBTSxNQUFNLE9BQU8sT0FBTyxDQUFDO0FBRXhDLFVBQUksUUFBUTtBQUFBLElBQ2Q7QUFBQSxJQUVRLHFCQUFxQixLQUErQixPQUF3QixJQUFrQjtBQUNwRyxVQUFJLE1BQU0sV0FBVyxNQUFPO0FBQzVCLFVBQUksS0FBSztBQUNULGlCQUFXLEtBQUssS0FBSyxXQUFXO0FBQzlCLFVBQUUsS0FBSyxFQUFFLFFBQVEsTUFBTSxNQUFNLFdBQVcsWUFBWSxNQUFNO0FBQzFELFVBQUUsTUFBTSxNQUFNLFdBQVcsWUFBWSxRQUFRLFFBQVE7QUFDckQsWUFBSSxFQUFFLElBQUksR0FBRztBQUNYLFlBQUUsSUFBSTtBQUNOLFlBQUUsSUFBSSxLQUFLLE9BQU87QUFBQSxRQUNwQjtBQUNBLFlBQUksRUFBRSxJQUFJLEVBQUcsR0FBRSxLQUFLO0FBQ3BCLFlBQUksRUFBRSxJQUFJLEVBQUcsR0FBRSxLQUFLO0FBRXBCLGNBQU0sS0FBSyxFQUFFLElBQUksS0FBSztBQUN0QixjQUFNLEtBQUssRUFBRSxJQUFJLEtBQUs7QUFDdEIsWUFBSSxNQUFNLFdBQVcsV0FBVztBQUM5QixjQUFJLGNBQWM7QUFDbEIsY0FBSSxZQUFZO0FBQ2hCLGNBQUksVUFBVTtBQUNkLGNBQUksT0FBTyxJQUFJLEVBQUU7QUFDakIsY0FBSSxPQUFPLEtBQUssR0FBRyxLQUFLLEVBQUU7QUFDMUIsY0FBSSxPQUFPO0FBQUEsUUFDYixPQUFPO0FBQ0wsY0FBSSxZQUFZO0FBQ2hCLGNBQUksVUFBVTtBQUNkLGNBQUksSUFBSSxJQUFJLElBQUksRUFBRSxNQUFNLEdBQUcsS0FBSyxLQUFLLENBQUM7QUFDdEMsY0FBSSxLQUFLO0FBQUEsUUFDWDtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFFBQVE7QUFBQSxJQUNkO0FBQUEsRUFDRjs7O0FDdGZPLE1BQU0sT0FBb0I7QUFBQSxJQUMvQjtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsU0FBUztBQUFBLE1BQ1QsU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsZUFDRTtBQUFBLE1BQ0Ysa0JBQWtCO0FBQUEsSUFDcEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixlQUNFO0FBQUEsTUFDRixrQkFBa0I7QUFBQSxJQUNwQjtBQUFBLElBQ0E7QUFBQSxNQUNFLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLFNBQVM7QUFBQSxNQUNULFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLGVBQ0U7QUFBQSxNQUNGLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsU0FBUztBQUFBLE1BQ1QsU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsZUFDRTtBQUFBLE1BQ0Ysa0JBQWtCO0FBQUEsSUFDcEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixlQUNFO0FBQUEsTUFDRixrQkFBa0I7QUFBQSxJQUNwQjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGNBR1Q7QUFBQSxJQUNGLEtBQUs7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLFlBQVksRUFBRSxRQUFRLE1BQU0sVUFBVSxHQUFLLE9BQU8sR0FBSyxTQUFTLEtBQUs7QUFBQSxNQUNyRSxXQUFXO0FBQUEsSUFDYjtBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sWUFBWSxFQUFFLFFBQVEsTUFBTSxVQUFVLE1BQU0sT0FBTyxNQUFNLFNBQVMsSUFBSTtBQUFBLE1BQ3RFLFdBQVc7QUFBQSxJQUNiO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixZQUFZLEVBQUUsUUFBUSxLQUFLLFVBQVUsTUFBTSxPQUFPLE1BQU0sU0FBUyxLQUFLO0FBQUEsTUFDdEUsV0FBVztBQUFBLElBQ2I7QUFBQSxFQUNGO0FBRU8sV0FBUyx1QkFBaUM7QUFDL0MsV0FBTztBQUFBLE1BQ0w7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLGFBQWE7QUFBQSxRQUNiLFlBQVk7QUFBQSxRQUNaLFFBQVE7QUFBQSxRQUNSLGNBQWM7QUFBQSxRQUNkLGVBQWU7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLGFBQWE7QUFBQSxNQUNmO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1QsR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsYUFBYTtBQUFBLFFBQ2IsWUFBWTtBQUFBLFFBQ1osUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLFFBQ2QsZUFBZTtBQUFBLFFBQ2YsV0FBVztBQUFBLFFBQ1gsYUFBYTtBQUFBLE1BQ2Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxhQUFhO0FBQUEsUUFDYixZQUFZO0FBQUEsUUFDWixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxlQUFlO0FBQUEsUUFDZixXQUFXO0FBQUEsUUFDWCxhQUFhO0FBQUEsTUFDZjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLGFBQWE7QUFBQSxRQUNiLFlBQVk7QUFBQSxRQUNaLFFBQVE7QUFBQSxRQUNSLGNBQWM7QUFBQSxRQUNkLGVBQWU7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLGFBQWE7QUFBQSxNQUNmO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1QsR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsYUFBYTtBQUFBLFFBQ2IsWUFBWTtBQUFBLFFBQ1osUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLFFBQ2QsZUFBZTtBQUFBLFFBQ2YsV0FBVztBQUFBLFFBQ1gsYUFBYTtBQUFBLE1BQ2Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxhQUFhO0FBQUEsUUFDYixZQUFZO0FBQUEsUUFDWixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxlQUFlO0FBQUEsUUFDZixXQUFXO0FBQUEsUUFDWCxhQUFhO0FBQUEsTUFDZjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sV0FBUyxzQkFBcUM7QUFDbkQsV0FBTztBQUFBLE1BQ0w7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFNBQVM7QUFBQSxRQUNULGNBQWM7QUFBQSxRQUNkLGNBQWM7QUFBQSxRQUNkLG1CQUFtQjtBQUFBLFFBQ25CLGFBQWE7QUFBQSxRQUNiLGVBQWU7QUFBQSxRQUNmLFFBQVE7QUFBQSxNQUNWO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sU0FBUztBQUFBLFFBQ1QsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLFFBQ2QsbUJBQW1CO0FBQUEsUUFDbkIsYUFBYTtBQUFBLFFBQ2IsZUFBZTtBQUFBLFFBQ2YsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixTQUFTO0FBQUEsUUFDVCxjQUFjO0FBQUEsUUFDZCxjQUFjO0FBQUEsUUFDZCxtQkFBbUI7QUFBQSxRQUNuQixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsUUFDZixRQUFRO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFNBQVM7QUFBQSxRQUNULGNBQWM7QUFBQSxRQUNkLGNBQWM7QUFBQSxRQUNkLG1CQUFtQjtBQUFBLFFBQ25CLGFBQWE7QUFBQSxRQUNiLGVBQWU7QUFBQSxRQUNmLFFBQVE7QUFBQSxNQUNWO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sU0FBUztBQUFBLFFBQ1QsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLFFBQ2QsbUJBQW1CO0FBQUEsUUFDbkIsYUFBYTtBQUFBLFFBQ2IsZUFBZTtBQUFBLFFBQ2YsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixTQUFTO0FBQUEsUUFDVCxjQUFjO0FBQUEsUUFDZCxjQUFjO0FBQUEsUUFDZCxtQkFBbUI7QUFBQSxRQUNuQixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsUUFDZixRQUFRO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFNBQVM7QUFBQSxRQUNULGNBQWM7QUFBQSxRQUNkLGNBQWM7QUFBQSxRQUNkLG1CQUFtQjtBQUFBLFFBQ25CLGFBQWE7QUFBQSxRQUNiLGVBQWU7QUFBQSxRQUNmLFFBQVE7QUFBQSxNQUNWO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sU0FBUztBQUFBLFFBQ1QsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLFFBQ2QsbUJBQW1CO0FBQUEsUUFDbkIsYUFBYTtBQUFBLFFBQ2IsZUFBZTtBQUFBLFFBQ2YsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVPLFdBQVMsd0JBQW1DO0FBQ2pELFdBQU87QUFBQSxNQUNMO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixnQkFBZ0I7QUFBQSxRQUNoQixTQUFTO0FBQUEsUUFDVCxPQUFPO0FBQUEsUUFDUCxhQUFhO0FBQUEsUUFDYixjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixnQkFBZ0I7QUFBQSxRQUNoQixTQUFTO0FBQUEsUUFDVCxPQUFPO0FBQUEsUUFDUCxhQUFhO0FBQUEsUUFDYixjQUFjLEVBQUUsTUFBTSxrQkFBa0IsZ0JBQWdCLEVBQUU7QUFBQSxNQUM1RDtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLGdCQUFnQjtBQUFBLFFBQ2hCLFNBQVM7QUFBQSxRQUNULE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxRQUNiLGNBQWMsRUFBRSxNQUFNLGNBQWMsZ0JBQWdCLEVBQUU7QUFBQSxNQUN4RDtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLGdCQUFnQjtBQUFBLFFBQ2hCLFNBQVM7QUFBQSxRQUNULE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxRQUNiLGNBQWM7QUFBQSxNQUNoQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sTUFBTSxnQkFhVDtBQUFBLElBQ0YsWUFBWTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsV0FBVztBQUFBLE1BQ1gsVUFBVTtBQUFBLE1BQ1YsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLE1BQ1osZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBLGdCQUFnQjtBQUFBLE1BQ2QsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsV0FBVztBQUFBLE1BQ1gsVUFBVTtBQUFBLE1BQ1YsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLE1BQ1osZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBLGdCQUFnQjtBQUFBLE1BQ2QsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsV0FBVztBQUFBLE1BQ1gsVUFBVTtBQUFBLE1BQ1YsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLE1BQ1osZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNULE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFdBQVc7QUFBQSxNQUNYLFVBQVU7QUFBQSxNQUNWLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxNQUNaLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxJQUNaO0FBQUEsRUFDRjtBQUVPLE1BQU0sYUFBeUM7QUFBQSxJQUNwRCxXQUFXO0FBQUEsTUFDVCxNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsSUFDWDtBQUFBLElBQ0EsWUFBWTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLElBQ1g7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNULE1BQU07QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxJQUNYO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsSUFDWDtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLElBQ1g7QUFBQSxJQUNBLFlBQVk7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxJQUNYO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsSUFDWDtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLElBQ1g7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxJQUNYO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsSUFDWDtBQUFBLElBQ0EsZ0JBQWdCO0FBQUEsTUFDZCxNQUFNO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsSUFDWDtBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLElBQ1g7QUFBQSxFQUNGO0FBRU8sTUFBTSxpQkFBaUM7QUFBQSxJQUM1QztBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLGFBQWE7QUFBQSxJQUNmO0FBQUEsRUFDRjtBQUVPLE1BQU0saUJBQW1EO0FBQUEsSUFDOUQsU0FBUztBQUFBLE1BQ1AsSUFBSTtBQUFBLE1BQ0osUUFBUTtBQUFBLE1BQ1IsT0FBTztBQUFBLE1BQ1AsVUFDRTtBQUFBLE1BQ0YsZUFDRTtBQUFBLElBQ0o7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLFVBQ0U7QUFBQSxNQUNGLGVBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQSxZQUFZO0FBQUEsTUFDVixJQUFJO0FBQUEsTUFDSixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxVQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0EsZ0JBQWdCO0FBQUEsTUFDZCxJQUFJO0FBQUEsTUFDSixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxVQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLEVBQ0Y7OztBQ2xoQkEsTUFBTSxlQUEyQixDQUFDLE9BQU8sV0FBVyxRQUFRO0FBRXJELE1BQU0scUJBQU4sTUFBeUI7QUFBQSxJQUM5QjtBQUFBLElBRUEsY0FBYztBQUNaLFdBQUssUUFBUSxLQUFLLGdCQUFnQjtBQUNsQyxXQUFLLG1CQUFtQjtBQUFBLElBQzFCO0FBQUEsSUFFQSxrQkFBbUM7QUFDakMsYUFBTztBQUFBLFFBQ0wsUUFBUTtBQUFBLFFBQ1IsYUFBYTtBQUFBLFFBQ2IsTUFBTTtBQUFBLFFBQ04sVUFBVTtBQUFBLFFBQ1YsS0FBSztBQUFBLFFBQ0wsUUFBUTtBQUFBLFFBQ1IsVUFBVTtBQUFBLFFBQ1YsTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1Qsa0JBQWtCO0FBQUEsUUFDbEIsaUJBQWlCO0FBQUEsUUFDakIsU0FBUyxxQkFBcUI7QUFBQSxRQUM5QixRQUFRLG9CQUFvQjtBQUFBLFFBQzVCLFVBQVUsc0JBQXNCO0FBQUEsUUFDaEMsY0FBYyxDQUFDO0FBQUEsUUFDZixlQUFlLENBQUM7QUFBQSxRQUNoQixnQkFBZ0I7QUFBQSxRQUNoQixjQUFjO0FBQUEsUUFDZCxpQkFBaUI7QUFBQSxRQUNqQixlQUFlO0FBQUEsUUFDZixlQUFlO0FBQUEsUUFDZixnQkFBZ0I7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQSxJQUVBLGlCQUFpQixjQUE2QjtBQUM1QyxXQUFLLFFBQVEsS0FBSyxnQkFBZ0I7QUFDbEMsV0FBSyxNQUFNLFNBQVM7QUFDcEIsV0FBSyxNQUFNLGlCQUFpQjtBQUM1QixXQUFLLE1BQU0sZUFBZTtBQUMxQixXQUFLLG1CQUFtQjtBQUFBLElBQzFCO0FBQUEsSUFFQSxnQkFBMkI7QUFDekIsYUFBTyxLQUFLLEtBQUssSUFBSSxLQUFLLFNBQVMsR0FBRyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sTUFBTSxDQUFDLENBQUMsQ0FBQztBQUFBLElBQ3hFO0FBQUEsSUFFQSxVQUFVLElBQWdDO0FBQ3hDLGFBQU8sS0FBSyxNQUFNLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLEVBQUU7QUFBQSxJQUNuRDtBQUFBLElBRUEsU0FBUyxJQUFxQztBQUM1QyxhQUFPLEtBQUssTUFBTSxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxFQUFFO0FBQUEsSUFDbEQ7QUFBQSxJQUVBLGdCQUF3QjtBQUN0QixhQUFPLEtBQUssTUFBTSxLQUFLLE1BQU0sUUFBUSxPQUFPLENBQUMsS0FBSyxNQUFNLE1BQU0sRUFBRSxPQUFPLENBQUMsQ0FBQztBQUFBLElBQzNFO0FBQUEsSUFFQSxzQkFBOEI7QUFDNUIsVUFBSSxNQUFNO0FBQ1YsaUJBQVcsS0FBSyxLQUFLLE1BQU0sU0FBUztBQUNsQyxlQUFPLEVBQUUsYUFBYSxFQUFFO0FBQUEsTUFDMUI7QUFDQSxpQkFBVyxLQUFLLEtBQUssTUFBTSxVQUFVO0FBQ25DLFlBQUksRUFBRSxjQUFjO0FBQ2xCLGlCQUFPLGNBQWMsRUFBRSxhQUFhLElBQUksRUFBRTtBQUFBLFFBQzVDO0FBQUEsTUFDRjtBQUNBLGFBQU8sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN2QjtBQUFBLElBRUEscUJBQXFCLFFBQStEO0FBQ2xGLFlBQU0sU0FBUyxLQUFLLGNBQWM7QUFDbEMsWUFBTSxZQUFZLFlBQVksS0FBSyxNQUFNLE1BQU07QUFDL0MsVUFBSSxPQUFPLE9BQU87QUFDbEIsVUFBSSxLQUFLLE1BQU0sV0FBVyxhQUFhLE9BQU8sWUFBWSxTQUFTO0FBQ2pFLGVBQU8sS0FBSyxNQUFNLE9BQU8sSUFBSTtBQUFBLE1BQy9CO0FBQ0EsVUFBSSxLQUFLLE1BQU0sV0FBVyxVQUFVO0FBQ2xDLGVBQU8sS0FBSyxNQUFNLE9BQU8sSUFBSTtBQUFBLE1BQy9CO0FBQ0EsY0FBUSxPQUFPLGVBQWU7QUFFOUIsWUFBTSxTQUFTLEtBQUssTUFBTSxPQUFPLGNBQWMsT0FBTyxtQkFBbUIsVUFBVSxTQUFTO0FBQzVGLGFBQU8sRUFBRSxNQUFNLFFBQVEsS0FBSyxPQUFPLE9BQU87QUFBQSxJQUM1QztBQUFBLElBRUEscUJBQTJCO0FBQ3pCLFlBQU0sWUFBWSxZQUFZLEtBQUssTUFBTSxNQUFNO0FBQy9DLFlBQU0sU0FBUyxLQUFLLGNBQWM7QUFFbEMsaUJBQVcsU0FBUyxLQUFLLE1BQU0sUUFBUTtBQUNyQyxZQUFJLGNBQWMsVUFBVSxXQUFXLE1BQU0sT0FBTyxLQUFLO0FBRXpELFlBQUksTUFBTSxZQUFZLFdBQVcsS0FBSyxNQUFNLFdBQVcsYUFBYSxNQUFNLGdCQUFnQixHQUFHO0FBQzNGLHdCQUFjLEtBQUssSUFBSSxHQUFLLGNBQWMsSUFBSTtBQUFBLFFBQ2hEO0FBRUEsWUFBSSxNQUFNLFlBQVksY0FBYyxLQUFLLE1BQU0sV0FBVyxZQUFZLE1BQU0sZ0JBQWdCLEdBQUc7QUFDN0Ysd0JBQWMsS0FBSyxJQUFJLE1BQU0sY0FBYyxJQUFJO0FBQUEsUUFDakQ7QUFHQSxZQUFJLGNBQWM7QUFDbEIsY0FBTSxVQUFVLEtBQUssTUFBTSxTQUFTLEtBQUssQ0FBQyxNQUFNLEVBQUUsWUFBWSxNQUFNLEVBQUU7QUFDdEUsWUFBSSxTQUFTLGNBQWM7QUFDekIseUJBQWUsY0FBYyxRQUFRLGFBQWEsSUFBSSxFQUFFO0FBQUEsUUFDMUQsV0FBVyxXQUFXLFFBQVEsUUFBUSxJQUFJO0FBQ3hDLHlCQUFlO0FBQUEsUUFDakI7QUFFQSxjQUFNLGNBQWMsSUFBSSxNQUFNLGVBQWU7QUFDN0MsY0FBTSxvQkFBb0IsS0FBSztBQUFBLFVBQzdCO0FBQUEsVUFDQSxLQUFLLE1BQU0sTUFBTSxlQUFlLGNBQWMsY0FBYyxXQUFXO0FBQUEsUUFDekU7QUFHQSxjQUFNLFFBQVEsS0FBSyxVQUFVLE1BQU0sSUFBSTtBQUN2QyxjQUFNLE1BQU0sS0FBSyxVQUFVLE1BQU0sRUFBRTtBQUNuQyxjQUFNLG1CQUNGLE9BQU8sZUFBZSxPQUFPLEtBQUssZUFBZSxPQUFPLE9BQU8sT0FBTyxtQkFBbUIsVUFBVTtBQUN2RyxjQUFNLGNBQWMsS0FBSyxNQUFNLGNBQWM7QUFFN0MsY0FBTSxRQUFRLE1BQU0sY0FBYyxNQUFNO0FBQ3hDLFlBQUksU0FBUyxNQUFNO0FBQ2pCLGdCQUFNLFNBQVM7QUFDZixnQkFBTSxnQkFBZ0IsS0FBSyxJQUFJLE1BQU0sUUFBUSxRQUFRLElBQUk7QUFBQSxRQUMzRCxXQUFXLFNBQVMsTUFBTTtBQUN4QixnQkFBTSxTQUFTO0FBQ2YsZ0JBQU0sZ0JBQWdCLEtBQUssSUFBSSxPQUFPLFFBQVEsUUFBUSxJQUFJO0FBQUEsUUFDNUQsT0FBTztBQUNMLGdCQUFNLFNBQVM7QUFDZixnQkFBTSxnQkFBZ0I7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUE7QUFBQSxJQUdBLGlCQUFpQixRQUFnQixNQUFjLFFBSzdDO0FBQ0EsWUFBTSxXQUFXLFVBQVUsS0FBSyxLQUFLLFVBQVUsS0FBSyxLQUFLO0FBQ3pELFlBQU0sU0FBUyxLQUFLLE1BQU0sT0FBTztBQUFBLFFBQy9CLENBQUMsTUFBTyxFQUFFLFNBQVMsVUFBVSxFQUFFLE9BQU8sUUFBVSxFQUFFLFNBQVMsUUFBUSxFQUFFLE9BQU87QUFBQSxNQUM5RTtBQUNBLFVBQUksV0FBVztBQUNmLFVBQUksWUFBWTtBQUNoQixVQUFJLFFBQVE7QUFDVixtQkFBVyxPQUFPO0FBQ2xCLG9CQUFZLE9BQU87QUFBQSxNQUNyQixPQUFPO0FBQ0wsY0FBTSxPQUFPLEtBQUssTUFBTSxPQUFPO0FBQUEsVUFDN0IsQ0FBQyxNQUFPLEVBQUUsU0FBUyxVQUFVLEVBQUUsT0FBTyxhQUFlLEVBQUUsU0FBUyxhQUFhLEVBQUUsT0FBTztBQUFBLFFBQ3hGO0FBQ0EsY0FBTSxPQUFPLEtBQUssTUFBTSxPQUFPO0FBQUEsVUFDN0IsQ0FBQyxNQUFPLEVBQUUsU0FBUyxRQUFRLEVBQUUsT0FBTyxhQUFlLEVBQUUsU0FBUyxhQUFhLEVBQUUsT0FBTztBQUFBLFFBQ3RGO0FBQ0EsbUJBQVcsS0FBSyxJQUFJLE9BQU8sTUFBTSxpQkFBaUIsU0FBUyxNQUFNLGlCQUFpQixRQUFRLElBQUk7QUFBQSxNQUNoRztBQUNBLFlBQU0sZ0JBQWdCLEtBQUssTUFBTSxTQUFTLFFBQVE7QUFDbEQsWUFBTSxZQUFZLEtBQUssSUFBSSxHQUFHLFNBQVMsYUFBYTtBQUNwRCxhQUFPLEVBQUUsVUFBVSxXQUFXLGVBQWUsVUFBVTtBQUFBLElBQ3pEO0FBQUEsSUFFQSxrQkFBa0IsUUFBZ0IsTUFBYyxRQUFrRDtBQUNoRyxVQUFJLFdBQVcsS0FBTSxRQUFPLEVBQUUsSUFBSSxPQUFPLFNBQVMsa0NBQWtDO0FBQ3BGLFlBQU0sUUFBUSxLQUFLLFVBQVUsTUFBTTtBQUNuQyxZQUFNLE1BQU0sS0FBSyxVQUFVLElBQUk7QUFDL0IsVUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFLLFFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxzQkFBc0I7QUFFdkUsWUFBTSxNQUFNLEtBQUssaUJBQWlCLFFBQVEsTUFBTSxNQUFNO0FBQ3RELFVBQUksS0FBSyxNQUFNLE9BQU8sSUFBSSxVQUFVO0FBQ2xDLGVBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxRQUFRLElBQUksUUFBUSx1Q0FBdUM7QUFBQSxNQUMxRjtBQUNBLFVBQUksTUFBTSxRQUFRLFFBQVE7QUFDeEIsZUFBTyxFQUFFLElBQUksT0FBTyxTQUFTLEdBQUcsTUFBTSxJQUFJLGFBQWEsS0FBSyxNQUFNLE1BQU0sS0FBSyxDQUFDLG9CQUFvQjtBQUFBLE1BQ3BHO0FBRUEsV0FBSyxNQUFNLFFBQVEsSUFBSTtBQUN2QixZQUFNLFNBQVM7QUFDZixVQUFJLFFBQVEsS0FBSyxJQUFJLElBQUksVUFBVSxJQUFJLFFBQVEsSUFBSSxTQUFTO0FBQzVELFdBQUssTUFBTSxpQkFBaUI7QUFDNUIsV0FBSyxNQUFNLFNBQVM7QUFFcEIsWUFBTSxXQUFXLElBQUksZ0JBQWdCLElBQUksS0FBSyxJQUFJLGFBQWEsOEJBQThCO0FBQzdGLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLFNBQVMsYUFBYSxJQUFJLFNBQVMsYUFBYSxJQUFJLElBQUksR0FBRyxRQUFRO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFFQSxlQUFlLFVBQW9EO0FBQ2pFLFlBQU0sU0FBUyxLQUFLLFVBQVUsUUFBUTtBQUN0QyxVQUFJLENBQUMsT0FBUSxRQUFPLEVBQUUsSUFBSSxPQUFPLFNBQVMsc0JBQXNCO0FBQ2hFLFVBQUksT0FBTyxnQkFBZ0IsR0FBRztBQUM1QixlQUFPLEVBQUUsSUFBSSxPQUFPLFNBQVMsR0FBRyxPQUFPLElBQUkscUNBQXFDO0FBQUEsTUFDbEY7QUFDQSxZQUFNLE9BQU8sS0FBSyxPQUFPLGVBQWU7QUFDeEMsVUFBSSxLQUFLLE1BQU0sT0FBTyxNQUFNO0FBQzFCLGVBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxRQUFRLElBQUksZUFBZSxPQUFPLElBQUksbUJBQWM7QUFBQSxNQUNuRjtBQUNBLFdBQUssTUFBTSxRQUFRO0FBQ25CLGFBQU8sZ0JBQWdCO0FBQ3ZCLGFBQU8sWUFBWTtBQUNuQixhQUFPLFlBQVksS0FBSyxJQUFJLEtBQUssT0FBTyxZQUFZLENBQUM7QUFDckQsV0FBSyxNQUFNLGlCQUFpQjtBQUM1QixXQUFLLE1BQU0sU0FBUztBQUNwQixhQUFPO0FBQUEsUUFDTCxJQUFJO0FBQUEsUUFDSixTQUFTLFlBQVksT0FBTyxJQUFJLG9CQUFvQixPQUFPLFlBQVk7QUFBQSxNQUN6RTtBQUFBLElBQ0Y7QUFBQSxJQUVBLGFBQWEsU0FBbUQ7QUFDOUQsWUFBTSxRQUFRLEtBQUssU0FBUyxPQUFPO0FBQ25DLFVBQUksQ0FBQyxNQUFPLFFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxtQkFBbUI7QUFDNUQsVUFBSSxNQUFNLGdCQUFnQixHQUFHO0FBQzNCLGVBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxHQUFHLE1BQU0sSUFBSSxnQ0FBZ0M7QUFBQSxNQUM1RTtBQUNBLFlBQU0sT0FBTyxNQUFNLGlCQUFpQixJQUFJLEtBQUs7QUFDN0MsVUFBSSxLQUFLLE1BQU0sT0FBTyxNQUFNO0FBQzFCLGVBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxRQUFRLElBQUksZ0JBQWdCLE1BQU0sSUFBSSxJQUFJO0FBQUEsTUFDekU7QUFDQSxXQUFLLE1BQU0sUUFBUTtBQUNuQixZQUFNLGdCQUFnQjtBQUN0QixXQUFLLE1BQU0saUJBQWlCO0FBQzVCLFdBQUssTUFBTSxTQUFTO0FBQ3BCLFdBQUssbUJBQW1CO0FBRXhCLFlBQU0sUUFDSixNQUFNLFlBQVksVUFDZCxzQkFDQSxNQUFNLFlBQVksYUFDaEIsNkJBQ0EsTUFBTSxZQUFZLFlBQ2hCLDBCQUNBO0FBQ1YsYUFBTztBQUFBLFFBQ0wsSUFBSTtBQUFBLFFBQ0osU0FBUyxTQUFTLEtBQUssT0FBTyxNQUFNLElBQUkscUJBQXFCLE1BQU0saUJBQWlCO0FBQUEsTUFDdEY7QUFBQSxJQUNGO0FBQUEsSUFFQSxXQUFXLFdBQW1CLE1BQW9EO0FBQ2hGLFlBQU0sVUFBVSxLQUFLLE1BQU0sU0FBUyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sU0FBUztBQUNsRSxVQUFJLENBQUMsUUFBUyxRQUFPLEVBQUUsSUFBSSxPQUFPLFNBQVMscUJBQXFCO0FBQ2hFLFlBQU0sTUFBTSxjQUFjLElBQUk7QUFDOUIsVUFBSSxLQUFLLE1BQU0sT0FBTyxJQUFJLFVBQVU7QUFDbEMsZUFBTyxFQUFFLElBQUksT0FBTyxTQUFTLFFBQVEsSUFBSSxRQUFRLGFBQWEsSUFBSSxJQUFJLElBQUk7QUFBQSxNQUM1RTtBQUNBLFVBQUksSUFBSSxZQUFZLEdBQUc7QUFDckIsY0FBTSxVQUFVLEtBQUssVUFBVSxTQUFTO0FBQ3hDLGNBQU0sUUFBUSxLQUFLLFVBQVUsT0FBTztBQUNwQyxjQUFNLFFBQVEsV0FBVyxRQUFRLFNBQVMsSUFBSSxZQUFZLFVBQVU7QUFDcEUsWUFBSSxDQUFDLFNBQVMsTUFBTSxRQUFRLElBQUksV0FBVztBQUN6QyxpQkFBTyxFQUFFLElBQUksT0FBTyxTQUFTLFFBQVEsSUFBSSxTQUFTLG9EQUFvRDtBQUFBLFFBQ3hHO0FBQ0EsY0FBTSxTQUFTLElBQUk7QUFBQSxNQUNyQjtBQUVBLFdBQUssTUFBTSxRQUFRLElBQUk7QUFDdkIsY0FBUSxlQUFlLEVBQUUsTUFBTSxnQkFBZ0IsSUFBSSxTQUFTO0FBQzVELGNBQVEsUUFBUSxLQUFLLElBQUksS0FBSyxRQUFRLFFBQVEsRUFBRTtBQUNoRCxXQUFLLE1BQU0sa0JBQWtCO0FBQzdCLFdBQUssTUFBTSxTQUFTO0FBQ3BCLFdBQUssbUJBQW1CO0FBRXhCLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLFNBQVMsVUFBVSxJQUFJLElBQUksU0FBUyxRQUFRLElBQUksUUFBUSxJQUFJLFFBQVE7QUFBQSxNQUN0RTtBQUFBLElBQ0Y7QUFBQSxJQUVBLGFBQWEsV0FBcUQ7QUFDaEUsWUFBTSxVQUFVLEtBQUssTUFBTSxTQUFTLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxTQUFTO0FBQ2xFLFVBQUksQ0FBQyxXQUFXLENBQUMsUUFBUSxhQUFjLFFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxvQkFBb0I7QUFDeEYsY0FBUSxlQUFlO0FBQ3ZCLGNBQVEsUUFBUSxLQUFLLElBQUksSUFBSSxRQUFRLFFBQVEsRUFBRTtBQUMvQyxXQUFLLG1CQUFtQjtBQUN4QixhQUFPLEVBQUUsSUFBSSxNQUFNLFNBQVMscUJBQXFCLFFBQVEsSUFBSSxJQUFJO0FBQUEsSUFDbkU7QUFBQSxJQUVBLGlCQUFpQixXQUFtQixhQUFzQztBQUN4RSxVQUFJLEtBQUssTUFBTSxhQUFhLFNBQVMsU0FBUyxFQUFHO0FBQ2pELFlBQU0sUUFBUSxlQUFlLGVBQWUsU0FBUztBQUNyRCxVQUFJLENBQUMsTUFBTztBQUNaLFdBQUssTUFBTSxhQUFhLEtBQUssU0FBUztBQUN0QyxXQUFLLE1BQU0sY0FBYyxLQUFLLEtBQUs7QUFBQSxJQUNyQztBQUFBO0FBQUEsSUFHQSxnQkFBc0Y7QUFDcEYsVUFBSSxLQUFLLE1BQU0sV0FBVyxXQUFXO0FBQ25DLGVBQU8sRUFBRSxZQUFZLE9BQU8sZ0JBQWdCLE9BQU8sV0FBVyxNQUFNO0FBQUEsTUFDdEU7QUFFQSxXQUFLLG1CQUFtQjtBQUd4QixpQkFBVyxTQUFTLEtBQUssTUFBTSxRQUFRO0FBQ3JDLGNBQU0sSUFBSSxLQUFLLFVBQVUsTUFBTSxJQUFJO0FBQ25DLGNBQU0sSUFBSSxLQUFLLFVBQVUsTUFBTSxFQUFFO0FBQ2pDLFlBQUksQ0FBQyxLQUFLLENBQUMsRUFBRztBQUNkLGNBQU0sT0FBTyxFQUFFLFFBQVEsRUFBRTtBQUN6QixZQUFJLEtBQUssSUFBSSxJQUFJLElBQUksSUFBSTtBQUN2QixnQkFBTSxXQUFXLEtBQUssSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLE1BQU0sTUFBTSxvQkFBb0IsSUFBSTtBQUMvRSxnQkFBTSxZQUFZLFlBQVksSUFBSSxNQUFNO0FBQ3hDLGNBQUksT0FBTyxHQUFHO0FBQ1osY0FBRSxTQUFTO0FBQ1gsY0FBRSxRQUFRLEtBQUssSUFBSSxFQUFFLFVBQVUsRUFBRSxRQUFRLFNBQVM7QUFBQSxVQUNwRCxPQUFPO0FBQ0wsY0FBRSxTQUFTO0FBQ1gsY0FBRSxRQUFRLEtBQUssSUFBSSxFQUFFLFVBQVUsRUFBRSxRQUFRLFNBQVM7QUFBQSxVQUNwRDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSxVQUFVO0FBRWQsaUJBQVcsS0FBSyxLQUFLLE1BQU0sU0FBUztBQUNsQyxjQUFNLEVBQUUsSUFBSSxJQUFJLEtBQUsscUJBQXFCLENBQUM7QUFDM0MsVUFBRSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxFQUFFLFVBQVUsRUFBRSxRQUFRLEdBQUcsQ0FBQztBQUN6RCxtQkFBVyxFQUFFLGFBQWEsRUFBRTtBQUU1QixZQUFJLEVBQUUsUUFBUSxHQUFHO0FBQ2YsNEJBQWtCO0FBQ2xCLFlBQUUsWUFBWSxLQUFLLElBQUksSUFBSSxFQUFFLFlBQVksRUFBRTtBQUFBLFFBQzdDLFdBQVcsRUFBRSxTQUFTLElBQUk7QUFDeEIsNEJBQWtCO0FBQ2xCLFlBQUUsWUFBWSxLQUFLLElBQUksS0FBSyxFQUFFLFlBQVksQ0FBQztBQUFBLFFBQzdDO0FBQUEsTUFDRjtBQUdBLFVBQUksaUJBQWlCO0FBQ3JCLFVBQUksd0JBQXdCO0FBQzVCLFVBQUksZUFBZTtBQUVuQixpQkFBVyxLQUFLLEtBQUssTUFBTSxVQUFVO0FBQ25DLFlBQUksRUFBRSxjQUFjO0FBQ2xCLGdCQUFNLE1BQU0sY0FBYyxFQUFFLGFBQWEsSUFBSTtBQUM3QyxxQkFBVyxJQUFJO0FBQ2YsNEJBQWtCLElBQUk7QUFDdEIsWUFBRSxRQUFRLEtBQUssSUFBSSxLQUFLLEVBQUUsUUFBUSxDQUFDO0FBQ25DLFlBQUUsYUFBYSxrQkFBa0I7QUFDakMsY0FBSSxFQUFFLGFBQWEsa0JBQWtCLEdBQUc7QUFDdEMsY0FBRSxlQUFlO0FBQ2pCLG9DQUF3QjtBQUFBLFVBQzFCO0FBQUEsUUFDRixPQUFPO0FBQ0wsWUFBRSxRQUFRLEtBQUssSUFBSSxJQUFJLEVBQUUsUUFBUSxDQUFDO0FBQ2xDLGNBQUksRUFBRSxRQUFRLElBQUk7QUFDaEIsNEJBQWdCO0FBQUEsVUFDbEI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLFlBQU0sY0FBYyxLQUFLLE1BQU0sT0FBTyxPQUFPLENBQUMsTUFBTSxFQUFFLFdBQVcsTUFBTTtBQUd2RSxVQUFJLGdCQUFnQjtBQUNwQix1QkFBaUIsa0JBQWtCLElBQUksSUFBSTtBQUMzQyx1QkFBaUIsaUJBQWlCO0FBQ2xDLHVCQUFpQixZQUFZLFNBQVM7QUFDdEMsdUJBQWlCLGVBQWU7QUFDaEMsdUJBQWlCLEtBQUssSUFBSSxHQUFHLGNBQWM7QUFDM0MsVUFBSSxLQUFLLE1BQU0sT0FBTyxVQUFVLEdBQUc7QUFDakMseUJBQWlCO0FBQUEsTUFDbkI7QUFFQSxXQUFLLE1BQU0sT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sS0FBSyxNQUFNLE9BQU8sT0FBTyxDQUFDO0FBQ25FLFdBQUssTUFBTSxXQUFXLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxLQUFLLE1BQU0sV0FBVyxhQUFhLENBQUMsQ0FBQztBQUdoRyxXQUFLLE1BQU0sU0FBUyxLQUFLLElBQUksSUFBSSxLQUFLLE1BQU0sS0FBSyxNQUFNLFdBQVcsTUFBTSxpQkFBaUIsRUFBRSxDQUFDO0FBRzVGLFlBQU0sUUFBa0IsQ0FBQztBQUN6QixZQUFNLEtBQUssWUFBWSxXQUFXLElBQUksTUFBTSxFQUFFLEdBQUcsS0FBSyxNQUFNLE9BQU8sQ0FBQyxHQUFHO0FBQ3ZFLFlBQU0sS0FBSyxZQUFZLGlCQUFpQixJQUFJLE1BQU0sRUFBRSxHQUFHLGFBQWEsR0FBRztBQUN2RSxVQUFJLGlCQUFpQixFQUFHLE9BQU0sS0FBSyxHQUFHLGNBQWMsOEJBQThCO0FBQ2xGLFVBQUksWUFBWSxTQUFTLEVBQUcsT0FBTSxLQUFLLEdBQUcsWUFBWSxNQUFNLHNCQUFzQjtBQUNsRixXQUFLLE1BQU0sa0JBQWtCLE1BQU0sS0FBSyxVQUFLO0FBRzdDLFVBQUksS0FBSyxNQUFNLFlBQVksR0FBRztBQUM1QixhQUFLLE1BQU0sU0FBUztBQUNwQixhQUFLLE1BQU0sVUFBVTtBQUNyQixlQUFPLEVBQUUsWUFBWSxPQUFPLGdCQUFnQixPQUFPLFdBQVcsS0FBSztBQUFBLE1BQ3JFO0FBR0EsVUFBSSxLQUFLLE1BQU0sUUFBUSxLQUFLLE1BQU0sVUFBVTtBQUMxQyxhQUFLLE1BQU0sU0FBUztBQUNwQixhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLE1BQU0sU0FBUyxLQUFLLE1BQU0sV0FBVyxLQUFLLEtBQUssTUFBTSxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQy9FLGVBQU8sRUFBRSxZQUFZLE9BQU8sZ0JBQWdCLE9BQU8sV0FBVyxLQUFLO0FBQUEsTUFDckU7QUFHQSxZQUFNLFVBQVUsS0FBSyxNQUFNO0FBQzNCLFdBQUssTUFBTSxRQUFRO0FBQ25CLFdBQUssTUFBTSxTQUFTLGNBQWMsS0FBSyxNQUFNLE9BQU8sS0FBSyxhQUFhLE1BQU07QUFDNUUsV0FBSyxNQUFNLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxPQUFPLEtBQUssTUFBTSxPQUFPLEtBQUssQ0FBQyxJQUFJLENBQUM7QUFDdEUsWUFBTSxhQUFhLEtBQUssTUFBTSxRQUFRO0FBRXRDLFdBQUssbUJBQW1CO0FBR3hCLFVBQUksS0FBSyxNQUFNLFdBQVcsV0FBVztBQUNuQyxhQUFLLGlCQUFpQixTQUFTO0FBQUEsTUFDakMsV0FBVyxLQUFLLE1BQU0sV0FBVyxVQUFVO0FBQ3pDLGFBQUssaUJBQWlCLFFBQVE7QUFBQSxNQUNoQztBQUNBLFVBQUksS0FBSyxNQUFNLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxXQUFXLE1BQU0sR0FBRztBQUN0RCxhQUFLLGlCQUFpQixZQUFZO0FBQUEsTUFDcEM7QUFDQSxVQUFJLHVCQUF1QjtBQUN6QixhQUFLLGlCQUFpQixnQkFBZ0I7QUFBQSxNQUN4QztBQUNBLFVBQUksWUFBWTtBQUNkLGNBQU0sVUFBVSxLQUFLLGNBQWM7QUFDbkMsYUFBSyxpQkFBaUIsT0FBTyxRQUFRLEtBQUssSUFBSTtBQUFBLFVBQzVDLElBQUksT0FBTyxRQUFRLEtBQUs7QUFBQSxVQUN4QixRQUFRLE9BQU8sUUFBUSxLQUFLO0FBQUEsVUFDNUIsT0FBTyxRQUFRO0FBQUEsVUFDZixVQUFVLEdBQUcsUUFBUSxPQUFPO0FBQUEsVUFDNUIsZUFBZSxXQUFXLFFBQVEsY0FBYyxjQUFjLFFBQVEsYUFBYTtBQUFBLFFBQ3JGLENBQUM7QUFBQSxNQUNIO0FBRUEsYUFBTyxFQUFFLFlBQVksZ0JBQWdCLE1BQU0sV0FBVyxNQUFNO0FBQUEsSUFDOUQ7QUFBQSxJQUVBLFlBQVksT0FBc0I7QUFDaEMsV0FBSyxNQUFNLGNBQWM7QUFBQSxJQUMzQjtBQUFBLEVBQ0Y7OztBQ2pkTyxNQUFNLGdCQUFOLE1BQW9CO0FBQUEsSUFDakI7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0EsYUFBNEI7QUFBQSxJQUVwQyxZQUFZLEtBQXlCLE9BQW9CLGVBQTJCO0FBQ2xGLFdBQUssTUFBTTtBQUNYLFdBQUssUUFBUTtBQUNiLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssV0FBVztBQUNoQixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLDBCQUEwQjtBQUFBLElBQ2pDO0FBQUEsSUFFUSxHQUEwQixJQUFlO0FBQy9DLFlBQU0sT0FBTyxTQUFTLGVBQWUsRUFBRTtBQUN2QyxVQUFJLENBQUMsS0FBTSxPQUFNLElBQUksTUFBTSxvQkFBb0IsRUFBRSxFQUFFO0FBQ25ELGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFUSxhQUFtQjtBQUV6QixXQUFLLEdBQUcsZ0JBQWdCLEVBQUUsaUJBQWlCLFNBQVMsTUFBTTtBQUN4RCxhQUFLLE1BQU0sY0FBYztBQUN6QixhQUFLLE1BQU0sWUFBWTtBQUN2QixhQUFLLElBQUksaUJBQWlCLElBQUk7QUFDOUIsYUFBSyxVQUFVO0FBQUEsTUFDakIsQ0FBQztBQUVELFdBQUssR0FBRyxvQkFBb0IsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQzVELGFBQUssTUFBTSxjQUFjO0FBQ3pCLGFBQUssTUFBTSxZQUFZO0FBQ3ZCLGFBQUssSUFBSSxpQkFBaUIsS0FBSztBQUMvQixhQUFLLFVBQVU7QUFBQSxNQUNqQixDQUFDO0FBR0QsZUFBUyxpQkFBb0MsVUFBVSxFQUFFLFFBQVEsQ0FBQyxRQUFRO0FBQ3hFLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxnQkFBTSxRQUFRLElBQUksUUFBUTtBQUMxQixjQUFJLENBQUMsTUFBTztBQUNaLGVBQUssWUFBWSxLQUFLO0FBQUEsUUFDeEIsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUdELFdBQUssR0FBRyxvQkFBb0IsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQzVELGFBQUssb0JBQW9CO0FBQUEsTUFDM0IsQ0FBQztBQUdELFdBQUssR0FBRyxVQUFVLEVBQUUsaUJBQWlCLFNBQVMsTUFBTTtBQUNsRCxjQUFNLFFBQVEsS0FBSyxNQUFNLFdBQVc7QUFDcEMsYUFBSyxHQUFHLFVBQVUsRUFBRSxjQUFjLFFBQVEsY0FBTztBQUFBLE1BQ25ELENBQUM7QUFHRCxXQUFLLEdBQUcsY0FBYyxFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDdEQsYUFBSyxNQUFNLGNBQWM7QUFDekIsYUFBSyxHQUFHLGdCQUFnQixFQUFFLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDckQsQ0FBQztBQUNELFdBQUssR0FBRyxvQkFBb0IsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQzVELGFBQUssTUFBTSxjQUFjO0FBQ3pCLGFBQUssR0FBRyxnQkFBZ0IsRUFBRSxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ2xELENBQUM7QUFHRCxXQUFLLEdBQUcsY0FBYyxFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDdEQsYUFBSyxNQUFNLGNBQWM7QUFDekIsYUFBSyxJQUFJLE1BQU0saUJBQWlCO0FBQ2hDLGFBQUssZUFBZTtBQUFBLE1BQ3RCLENBQUM7QUFDRCxXQUFLLEdBQUcsY0FBYyxFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDdEQsYUFBSyxNQUFNLGNBQWM7QUFDekIsWUFBSSxLQUFLLElBQUksTUFBTSxlQUFlLGVBQWUsU0FBUyxHQUFHO0FBQzNELGVBQUssSUFBSSxNQUFNLGdCQUFnQjtBQUMvQixnQkFBTSxPQUFPLGVBQWUsS0FBSyxJQUFJLE1BQU0sWUFBWTtBQUN2RCxlQUFLLElBQUksWUFBWSxLQUFLLFdBQVc7QUFBQSxRQUN2QyxPQUFPO0FBQ0wsZUFBSyxJQUFJLE1BQU0saUJBQWlCO0FBQ2hDLGVBQUssSUFBSSxZQUFZLEtBQUs7QUFBQSxRQUM1QjtBQUNBLGFBQUssVUFBVTtBQUFBLE1BQ2pCLENBQUM7QUFHRCxXQUFLLEdBQUcsZ0JBQWdCLEVBQUUsaUJBQWlCLFNBQVMsTUFBTTtBQUN4RCxhQUFLLE1BQU0sY0FBYztBQUN6QixhQUFLLElBQUksTUFBTSxjQUFjLE1BQU07QUFDbkMsYUFBSyxtQkFBbUI7QUFBQSxNQUMxQixDQUFDO0FBR0QsV0FBSyxHQUFHLGdCQUFnQixFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDeEQsYUFBSyxNQUFNLFlBQVk7QUFDdkIsYUFBSyxJQUFJLGlCQUFpQixLQUFLO0FBQy9CLGFBQUssR0FBRyxnQkFBZ0IsRUFBRSxVQUFVLElBQUksUUFBUTtBQUNoRCxhQUFLLFVBQVU7QUFBQSxNQUNqQixDQUFDO0FBR0QsWUFBTSxXQUFXLEtBQUssR0FBc0IsV0FBVztBQUN2RCxZQUFNLFNBQVMsS0FBSyxHQUFzQixTQUFTO0FBQ25ELFlBQU0sVUFBVSxLQUFLLEdBQXNCLGFBQWE7QUFDeEQsWUFBTSxnQkFBZ0IsTUFBTSxLQUFLLHNCQUFzQjtBQUN2RCxlQUFTLGlCQUFpQixVQUFVLGFBQWE7QUFDakQsYUFBTyxpQkFBaUIsVUFBVSxhQUFhO0FBQy9DLGNBQVEsaUJBQWlCLFVBQVUsYUFBYTtBQUVoRCxXQUFLLEdBQUcsbUJBQW1CLEVBQUUsaUJBQWlCLFNBQVMsTUFBTTtBQUMzRCxjQUFNLE1BQU0sS0FBSyxJQUFJLGtCQUFrQixTQUFTLE9BQU8sT0FBTyxPQUFPLE9BQU8sUUFBUSxLQUFLLENBQUM7QUFDMUYsWUFBSSxJQUFJLElBQUk7QUFDVixlQUFLLE1BQU0sY0FBYztBQUFBLFFBQzNCLE9BQU87QUFDTCxlQUFLLE1BQU0sVUFBVTtBQUFBLFFBQ3ZCO0FBQ0EsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLFVBQVU7QUFBQSxNQUNqQixDQUFDO0FBR0QsZUFBUyxpQkFBaUIsU0FBUyxDQUFDLE9BQU87QUFDekMsY0FBTSxTQUFTLEdBQUc7QUFDbEIsY0FBTSxXQUFXLFFBQVEsUUFBcUIsYUFBYTtBQUMzRCxZQUFJLFlBQVksU0FBUyxRQUFRLE1BQU07QUFDckMsYUFBRyxnQkFBZ0I7QUFDbkIsZUFBSyxpQkFBaUIsU0FBUyxRQUFRLE1BQU0sUUFBUTtBQUNyRDtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFVBQVUsS0FBSyxHQUFHLGVBQWU7QUFDdkMsWUFBSSxDQUFDLFFBQVEsVUFBVSxTQUFTLFFBQVEsS0FBSyxDQUFDLFFBQVEsU0FBUyxNQUFNLEdBQUc7QUFDdEUsa0JBQVEsVUFBVSxJQUFJLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssR0FBRyxpQkFBaUIsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQ3pELGFBQUssR0FBRyxlQUFlLEVBQUUsVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUNqRCxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsWUFBWSxPQUFzQjtBQUNoQyxXQUFLLE1BQU0sY0FBYztBQUN6QixXQUFLLElBQUksWUFBWSxLQUFLO0FBQzFCLFdBQUssYUFBYTtBQUNsQixXQUFLLFVBQVU7QUFBQSxJQUNqQjtBQUFBLElBRUEsc0JBQTRCO0FBQzFCLFVBQUksS0FBSyxJQUFJLE1BQU0sV0FBVyxVQUFXO0FBQ3pDLFVBQUksS0FBSyxJQUFJLE1BQU0sZ0JBQWdCO0FBQ2pDLGFBQUssSUFBSSxNQUFNLGlCQUFpQjtBQUFBLE1BQ2xDO0FBQ0EsWUFBTSxTQUFTLEtBQUssSUFBSSxjQUFjO0FBQ3RDLFVBQUksT0FBTyxXQUFXO0FBQ3BCLGFBQUssTUFBTSxZQUFZO0FBQ3ZCLGFBQUssY0FBYztBQUFBLE1BQ3JCLFdBQVcsT0FBTyxZQUFZO0FBQzVCLGFBQUssTUFBTSxZQUFZO0FBQUEsTUFDekIsV0FBVyxLQUFLLElBQUksTUFBTSxXQUFXLE9BQU87QUFDMUMsYUFBSyxNQUFNLGlCQUFpQjtBQUFBLE1BQzlCLE9BQU87QUFDTCxhQUFLLE1BQU0sWUFBWTtBQUFBLE1BQ3pCO0FBQ0EsV0FBSyxVQUFVLEtBQUssSUFBSSxNQUFNLGVBQWU7QUFDN0MsV0FBSyxVQUFVO0FBQUEsSUFDakI7QUFBQSxJQUVBLGVBQWUsU0FBNkI7QUFDMUMsWUFBTSxPQUFPLEtBQUssR0FBRyxhQUFhO0FBQ2xDLFVBQUksUUFBUSxZQUFZLEdBQUc7QUFDekIsYUFBSyxjQUFjLGVBQWUsUUFBUSxTQUFTLHNCQUFpQixRQUFRLFNBQVMsMEJBQXFCLFFBQVEsWUFBWTtBQUM5SCxhQUFLLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDaEM7QUFBQSxJQUNGO0FBQUEsSUFFQSxVQUFVLEtBQW1CO0FBQzNCLFlBQU0sTUFBTSxLQUFLLEdBQUcsV0FBVztBQUMvQixVQUFJLGNBQWM7QUFDbEIsVUFBSSxVQUFVLE9BQU8sUUFBUTtBQUM3QixVQUFJLEtBQUssZUFBZSxLQUFNLFFBQU8sYUFBYSxLQUFLLFVBQVU7QUFDakUsV0FBSyxhQUFhLE9BQU8sV0FBVyxNQUFNO0FBQ3hDLFlBQUksVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUM1QixHQUFHLElBQUk7QUFBQSxJQUNUO0FBQUEsSUFFUSxpQkFBaUIsU0FBaUIsUUFBMkI7QUFDbkUsWUFBTSxRQUFRLFdBQVcsT0FBTztBQUNoQyxVQUFJLENBQUMsTUFBTztBQUNaLFdBQUssTUFBTSxjQUFjO0FBQ3pCLFdBQUssR0FBRyxnQkFBZ0IsRUFBRSxjQUFjLE1BQU07QUFDOUMsV0FBSyxHQUFHLGVBQWUsRUFBRSxjQUFjLE1BQU07QUFDN0MsV0FBSyxHQUFHLG1CQUFtQixFQUFFLGNBQWMsTUFBTTtBQUVqRCxZQUFNLE1BQU0sS0FBSyxHQUFHLGVBQWU7QUFDbkMsVUFBSSxVQUFVLE9BQU8sUUFBUTtBQUM3QixZQUFNLE9BQU8sT0FBTyxzQkFBc0I7QUFDMUMsWUFBTSxPQUFPO0FBQ2IsWUFBTSxPQUFPLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxPQUFPLGFBQWEsT0FBTyxJQUFJLEtBQUssSUFBSSxDQUFDO0FBQzVFLFlBQU0sTUFBTSxLQUFLLFNBQVMsSUFBSSxNQUFNLE9BQU8sY0FBYyxLQUFLLElBQUksSUFBSSxLQUFLLE1BQU0sR0FBRyxJQUFJLEtBQUssU0FBUztBQUN0RyxVQUFJLE1BQU0sT0FBTyxHQUFHLElBQUk7QUFDeEIsVUFBSSxNQUFNLE1BQU0sR0FBRyxHQUFHO0FBQUEsSUFDeEI7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxZQUFNLE9BQU8sS0FBSyxHQUFHLGVBQWU7QUFDcEMsV0FBSyxZQUFZLE9BQU8sT0FBTyxVQUFVLEVBQ3RDO0FBQUEsUUFDQyxDQUFDLE1BQU07QUFBQTtBQUFBLGtCQUVHLEVBQUUsSUFBSSxjQUFjLEVBQUUsVUFBVTtBQUFBLDBFQUN3QixFQUFFLE9BQU87QUFBQTtBQUFBLE1BRTdFLEVBQ0MsS0FBSyxFQUFFO0FBQUEsSUFDWjtBQUFBLElBRVEsNEJBQWtDO0FBQ3hDLFlBQU0sVUFBVSxLQUFLLEdBQXNCLFdBQVc7QUFDdEQsWUFBTSxRQUFRLEtBQUssR0FBc0IsU0FBUztBQUNsRCxZQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sUUFBUSxJQUFJLENBQUMsTUFBTSxrQkFBa0IsRUFBRSxFQUFFLEtBQUssRUFBRSxJQUFJLFdBQVcsRUFBRSxLQUFLLEVBQUU7QUFDcEcsY0FBUSxZQUFZO0FBQ3BCLFlBQU0sWUFBWTtBQUNsQixjQUFRLFFBQVE7QUFDaEIsWUFBTSxRQUFRO0FBQUEsSUFDaEI7QUFBQSxJQUVBLFlBQWtCO0FBQ2hCLFlBQU0sS0FBSyxLQUFLLElBQUk7QUFDcEIsWUFBTSxZQUFZLEdBQUcsV0FBVztBQUVoQyxXQUFLLEdBQUcsZUFBZSxFQUFFLFVBQVUsT0FBTyxVQUFVLEdBQUcsV0FBVyxPQUFPO0FBQ3pFLFdBQUssR0FBRyxTQUFTLEVBQUUsVUFBVSxPQUFPLFVBQVUsR0FBRyxXQUFXLE9BQU87QUFDbkUsV0FBSyxHQUFHLFlBQVksRUFBRSxVQUFVLE9BQU8sVUFBVSxHQUFHLFdBQVcsT0FBTztBQUN0RSxXQUFLLEdBQUcsb0JBQW9CLEVBQUUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBQ25FLFdBQUssR0FBRyxZQUFZLEVBQUUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBQzNELFdBQUssR0FBRyxlQUFlLEVBQUUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBRTlELFVBQUksR0FBRyxXQUFXLFFBQVM7QUFFM0IsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUNsQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGFBQWE7QUFDbEIsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssb0JBQW9CO0FBQUEsSUFDM0I7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFlBQU0sS0FBSyxLQUFLLElBQUk7QUFDcEIsWUFBTSxNQUFNLEtBQUssSUFBSSxjQUFjO0FBQ25DLFlBQU0sU0FBUyxZQUFZLEdBQUcsTUFBTTtBQUVwQyxXQUFLLEdBQUcsY0FBYyxFQUFFLGNBQWMsSUFBSTtBQUMxQyxXQUFLLEdBQUcsY0FBYyxFQUFFLGNBQWMsR0FBRyxHQUFHLFFBQVE7QUFDcEQsV0FBSyxHQUFHLFVBQVUsRUFBRSxjQUFjLEdBQUcsR0FBRyxJQUFJO0FBQzVDLFdBQUssR0FBRyxXQUFXLEVBQUUsY0FBYyxHQUFHLEtBQUssSUFBSSxjQUFjLENBQUM7QUFDOUQsV0FBSyxHQUFHLFVBQVUsRUFBRSxjQUFjLFFBQVEsR0FBRyxJQUFJLElBQUksR0FBRyxRQUFRO0FBQ2hFLFdBQUssR0FBRyxZQUFZLEVBQUUsY0FBYyxHQUFHLE9BQU8sSUFBSSxJQUFJLE9BQU8sSUFBSTtBQUVqRSxZQUFNLFVBQVUsS0FBSyxHQUFHLGVBQWU7QUFDdkMsY0FBUSxVQUFVLE9BQU8sUUFBUSxRQUFRLE1BQU07QUFDL0MsY0FBUSxVQUFVLElBQUksR0FBRyxZQUFZLEtBQUssU0FBUyxHQUFHLFlBQVksS0FBSyxTQUFTLE1BQU07QUFHdEYsV0FBSyxHQUFHLGNBQWMsRUFBRSxjQUFjLE9BQU87QUFDN0MsV0FBSyxHQUFHLGVBQWUsRUFBRSxjQUFjLEdBQUcsT0FBTyxJQUFJLFNBQVMsSUFBSSxLQUFLO0FBQ3ZFLFdBQUssR0FBRyxjQUFjLEVBQUUsY0FBYyxPQUFPO0FBRzdDLFlBQU0sUUFBUSxLQUFLLEdBQUcsV0FBVztBQUNqQyxZQUFNLFlBQVksS0FBSyxJQUFJLENBQUMsTUFBTTtBQUNoQyxjQUFNLE1BQU0sRUFBRSxRQUFRLEdBQUcsTUFBTSxTQUFTLEVBQUUsVUFBVSxHQUFHLE1BQU0sWUFBWTtBQUN6RSxlQUFPLHVCQUF1QixHQUFHLDRCQUE0QixFQUFFLElBQUksU0FBUyxFQUFFLEtBQUs7QUFBQSxNQUNyRixDQUFDLEVBQUUsS0FBSyxFQUFFO0FBR1YsWUFBTSxnQkFBZ0IsR0FBRyxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsV0FBVyxNQUFNO0FBQy9ELFlBQU0sWUFBWSxHQUFHLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxRQUFRLEVBQUU7QUFDckQsWUFBTSxlQUFlLEdBQUcsU0FBUyxLQUFLLENBQUMsTUFBTSxDQUFDLEVBQUUsZ0JBQWdCLEVBQUUsUUFBUSxFQUFFO0FBQzVFLFdBQUssR0FBRyxXQUFXLEVBQUUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxhQUFhO0FBQzlELFdBQUssR0FBRyxjQUFjLEVBQUUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBQzdELFdBQUssR0FBRyxpQkFBaUIsRUFBRSxVQUFVLE9BQU8sVUFBVSxDQUFDLFlBQVk7QUFHbkUsWUFBTSxTQUFTLEtBQUssR0FBRyxvQkFBb0I7QUFDM0MsYUFBTyxZQUNMLEdBQUcsUUFBUSxHQUFHLFdBQ1Ysb0VBQ0E7QUFBQSxJQUNSO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixZQUFNLFNBQVMsS0FBSyxJQUFJLE1BQU07QUFDOUIsZUFBUyxpQkFBb0MsVUFBVSxFQUFFLFFBQVEsQ0FBQyxRQUFRO0FBQ3hFLGNBQU0sUUFBUSxJQUFJLFFBQVEsVUFBVTtBQUNwQyxZQUFJLFVBQVUsT0FBTyxVQUFVLEtBQUs7QUFDcEMsWUFBSSxhQUFhLGlCQUFpQixPQUFPLEtBQUssQ0FBQztBQUFBLE1BQ2pELENBQUM7QUFDRCxNQUFDLENBQUMsT0FBTyxVQUFVLFdBQVcsRUFBZ0IsUUFBUSxDQUFDLFFBQVE7QUFDN0QsYUFBSyxHQUFHLFNBQVMsR0FBRyxFQUFFLEVBQUUsVUFBVSxPQUFPLFVBQVUsUUFBUSxNQUFNO0FBQUEsTUFDbkUsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLGtCQUF3QjtBQUN0QixZQUFNLE1BQU0sS0FBSyxHQUFHLG1CQUFtQjtBQUN2QyxZQUFNLEtBQUssS0FBSyxJQUFJO0FBRXBCLFVBQUksR0FBRyxpQkFBaUI7QUFDdEIsY0FBTSxRQUFRLEtBQUssSUFBSSxTQUFTLEdBQUcsZUFBZTtBQUNsRCxZQUFJLE9BQU87QUFDVCxnQkFBTSxRQUFRLEtBQUssSUFBSSxVQUFVLE1BQU0sSUFBSTtBQUMzQyxnQkFBTSxNQUFNLEtBQUssSUFBSSxVQUFVLE1BQU0sRUFBRTtBQUN2QyxnQkFBTSxjQUFjLE1BQU0saUJBQWlCLElBQUksS0FBSztBQUNwRCxnQkFBTSxhQUFhLE1BQU0sZUFBZTtBQUN4QyxnQkFBTSxhQUNKLE1BQU0sV0FBVyxTQUNiLGdDQUNBLE1BQU0sV0FBVyxTQUNmLHNCQUNBO0FBQ1IsZ0JBQU0sWUFBWSxNQUFNLFdBQVcsU0FBUyxnQkFBZ0IsTUFBTSxXQUFXLFNBQVMsZ0JBQWdCO0FBRXRHLGNBQUksWUFBWTtBQUFBLHdDQUNnQixNQUFNLE9BQU87QUFBQSxnQkFDckMsTUFBTSxJQUFJO0FBQUEsdURBQzZCLE9BQU8sSUFBSSx5QkFBeUIsS0FBSyxJQUFJO0FBQUE7QUFBQTtBQUFBO0FBQUEsb0NBSWhFLE1BQU0sV0FBVyxNQUFNLE1BQU0saUJBQWlCO0FBQUE7QUFBQTtBQUFBO0FBQUEsb0NBSTlDLEtBQUssTUFBTSxNQUFNLGdCQUFnQixHQUFHLENBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQSx5Q0FJaEMsTUFBTSxZQUFZO0FBQUE7QUFBQTtBQUFBO0FBQUEseUNBSWxCLFNBQVMsS0FBSyxVQUFVO0FBQUE7QUFBQTtBQUFBO0FBQUEsa0ZBSWlCLENBQUMsY0FBYyxHQUFHLE9BQU8sY0FBYyxhQUFhLEVBQUU7QUFBQSxnQkFDeEgsYUFBYSxrQkFBa0IsV0FBVyxPQUFPLHlCQUF5QjtBQUFBO0FBQUE7QUFBQTtBQUFBLDRDQUs1RSxNQUFNLFlBQVksYUFDZCwwRUFDQSxNQUFNLFlBQVksVUFDaEIsb0VBQ0EsTUFBTSxZQUFZLFlBQ2hCLHVFQUNBLDhEQUNWO0FBQUE7QUFBQTtBQUlKLGdCQUFNLFFBQVEsU0FBUyxlQUFlLHdCQUF3QjtBQUM5RCxpQkFBTyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3JDLGtCQUFNLE1BQU0sS0FBSyxJQUFJLGFBQWEsTUFBTSxFQUFFO0FBQzFDLGdCQUFJLElBQUksR0FBSSxNQUFLLE1BQU0sY0FBYztBQUFBLGdCQUNoQyxNQUFLLE1BQU0sVUFBVTtBQUMxQixpQkFBSyxVQUFVLElBQUksT0FBTztBQUMxQixpQkFBSyxVQUFVO0FBQUEsVUFDakIsQ0FBQztBQUNEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLFNBQVMsS0FBSyxJQUFJLFVBQVUsR0FBRyxvQkFBb0IsU0FBUyxLQUFLLEdBQUcsUUFBUSxDQUFDO0FBQ25GLFlBQU0sUUFBUSxLQUFLLElBQUkscUJBQXFCLE1BQU07QUFDbEQsWUFBTSxjQUFjLEtBQUssT0FBTyxlQUFlO0FBQy9DLFlBQU0sYUFBYSxPQUFPLGVBQWU7QUFFekMsVUFBSSxZQUFZO0FBQUEsb0NBQ2dCLE9BQU8sS0FBSyxXQUFNLE9BQU8sT0FBTztBQUFBLFlBQ3hELE9BQU8sSUFBSTtBQUFBLGtDQUNXLE9BQU8sV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBLGdDQUlwQixLQUFLLE1BQU0sT0FBTyxLQUFLLENBQUMsTUFBTSxPQUFPLFFBQVE7QUFBQTtBQUFBO0FBQUE7QUFBQSw2Q0FJaEMsTUFBTSxNQUFNLElBQUksWUFBWSxTQUFTLEtBQUssTUFBTSxPQUFPLElBQUksTUFBTSxFQUFFLEdBQUcsTUFBTSxHQUFHO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUNBSTNGLE9BQU8sVUFBVSxRQUFRLE9BQU8sTUFBTTtBQUFBO0FBQUE7QUFBQTtBQUFBLGdDQUl2QyxLQUFLLE1BQU0sT0FBTyxTQUFTLENBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQSx3RUFJWSxDQUFDLGNBQWMsR0FBRyxPQUFPLGNBQWMsYUFBYSxFQUFFO0FBQUEsWUFDbEgsYUFBYSxtQkFBbUIsV0FBVyxPQUFPLHdCQUF3QjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQVdsRixlQUFTLGVBQWUsa0JBQWtCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUMzRSxjQUFNLE1BQU0sS0FBSyxJQUFJLGVBQWUsT0FBTyxFQUFFO0FBQzdDLFlBQUksSUFBSSxHQUFJLE1BQUssTUFBTSxjQUFjO0FBQUEsWUFDaEMsTUFBSyxNQUFNLFVBQVU7QUFDMUIsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLFVBQVU7QUFBQSxNQUNqQixDQUFDO0FBRUQsZUFBUyxlQUFlLHNCQUFzQixHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDL0UsY0FBTSxRQUFRLEtBQUssR0FBc0IsU0FBUztBQUNsRCxZQUFJLE9BQU8sT0FBTyxTQUFTO0FBQ3pCLGVBQUssR0FBc0IsV0FBVyxFQUFFLFFBQVE7QUFDaEQsZ0JBQU0sUUFBUSxPQUFPO0FBQUEsUUFDdkI7QUFDQSxhQUFLLFlBQVksUUFBUTtBQUFBLE1BQzNCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixZQUFNLE1BQU0sS0FBSyxJQUFJLGNBQWM7QUFDbkMsWUFBTSxVQUFVLEtBQUssSUFBSSxvQkFBb0I7QUFDN0MsWUFBTSxhQUFhLEtBQUssSUFBSSxjQUFjO0FBRTFDLFdBQUssR0FBRyxzQkFBc0IsRUFBRSxZQUFZO0FBQUEsaURBQ0MsV0FBVyxJQUFJLE1BQU0sRUFBRSxHQUFHLE9BQU87QUFBQSxvREFDOUIsVUFBVTtBQUFBO0FBRzFELFdBQUssR0FBRyxnQkFBZ0IsRUFBRSxZQUFZO0FBQUEsMEJBQ3ZCLElBQUksY0FBYyxjQUFjLElBQUksYUFBYTtBQUFBO0FBR2hFLFdBQUssc0JBQXNCO0FBRTNCLFlBQU0sUUFBUSxLQUFLLEdBQUcsY0FBYztBQUNwQyxZQUFNLFlBQVksS0FBSyxJQUFJLE1BQU0sUUFDOUIsSUFBSSxDQUFDLE1BQU07QUFDVixjQUFNLElBQUksS0FBSyxJQUFJLHFCQUFxQixDQUFDO0FBQ3pDLGNBQU0sWUFBWSxFQUFFLFFBQVEsS0FBSyxnQkFBZ0IsRUFBRSxNQUFNLElBQUksZ0JBQWdCO0FBQzdFLGNBQU0sY0FBYyxFQUFFLFFBQVEsS0FBSyxpQkFBaUIsRUFBRSxNQUFNLElBQUksWUFBWTtBQUM1RSxjQUFNLE9BQU8sS0FBSyxFQUFFLGVBQWU7QUFDbkMsY0FBTSxRQUFRLEVBQUUsZUFBZTtBQUMvQixlQUFPO0FBQUE7QUFBQSwwQkFFVyxFQUFFLElBQUksdURBQXVELEVBQUUsS0FBSztBQUFBLDBCQUNwRSxLQUFLLE1BQU0sRUFBRSxLQUFLLENBQUMsZUFBZSxFQUFFLFFBQVE7QUFBQSwrQkFDdkMsRUFBRSxNQUFNLElBQUksWUFBWSxTQUFTLHNCQUFzQixFQUFFLE9BQU8sSUFBSSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsS0FBSyxFQUFFLElBQUksTUFBTSxFQUFFLE1BQU07QUFBQSxtQkFDekgsRUFBRSxVQUFVLFFBQVEsRUFBRSxNQUFNO0FBQUEsMkNBQ0osU0FBUyxLQUFLLFdBQVc7QUFBQTtBQUFBLCtFQUVXLEVBQUUsRUFBRSxtQkFBbUIsQ0FBQyxTQUFTLEtBQUssSUFBSSxNQUFNLE9BQU8sT0FBTyxhQUFhLEVBQUU7QUFBQSxrQkFDMUksUUFBUSxZQUFZLEVBQUUsZUFBZSxDQUFDLEtBQUssSUFBSSxPQUFPLFVBQVU7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BSzVFLENBQUMsRUFDQSxLQUFLLEVBQUU7QUFFVixZQUFNLGlCQUFvQyxnQkFBZ0IsRUFBRSxRQUFRLENBQUMsUUFBUTtBQUMzRSxZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZ0JBQU0sS0FBSyxJQUFJLFFBQVE7QUFDdkIsY0FBSSxDQUFDLEdBQUk7QUFDVCxnQkFBTSxNQUFNLEtBQUssSUFBSSxlQUFlLEVBQUU7QUFDdEMsY0FBSSxJQUFJLEdBQUksTUFBSyxNQUFNLGNBQWM7QUFBQSxjQUNoQyxNQUFLLE1BQU0sVUFBVTtBQUMxQixlQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGVBQUssVUFBVTtBQUFBLFFBQ2pCLENBQUM7QUFBQSxNQUNILENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSx3QkFBOEI7QUFDcEMsWUFBTSxTQUFTLEtBQUssR0FBc0IsV0FBVyxFQUFFO0FBQ3ZELFlBQU0sT0FBTyxLQUFLLEdBQXNCLFNBQVMsRUFBRTtBQUNuRCxZQUFNLE1BQU0sT0FBTyxLQUFLLEdBQXNCLGFBQWEsRUFBRSxLQUFLO0FBQ2xFLFlBQU0sVUFBVSxLQUFLLEdBQUcsa0JBQWtCO0FBQzFDLFVBQUksV0FBVyxNQUFNO0FBQ25CLGdCQUFRLGNBQWM7QUFDdEI7QUFBQSxNQUNGO0FBQ0EsWUFBTSxNQUFNLEtBQUssSUFBSSxpQkFBaUIsUUFBUSxNQUFNLEdBQUc7QUFDdkQsY0FBUSxZQUFZLGtCQUFrQixJQUFJLFNBQVMsa0NBQTZCLElBQUksUUFBUSwrQ0FBMEMsSUFBSSxTQUFTLG9CQUFvQixJQUFJLGFBQWE7QUFBQSxJQUMxTDtBQUFBLElBRVEsa0JBQXdCO0FBQzlCLFlBQU0sS0FBSyxLQUFLLElBQUk7QUFDcEIsWUFBTSxjQUFjLEdBQUcsU0FBUyxPQUFPLENBQUMsTUFBTSxFQUFFLGlCQUFpQixJQUFJLEVBQUU7QUFDdkUsV0FBSyxHQUFHLG1CQUFtQixFQUFFLFlBQVk7QUFBQSxvREFDTyxXQUFXLE1BQU0sR0FBRyxTQUFTLE1BQU07QUFBQSw2Q0FDMUMsR0FBRyxJQUFJO0FBQUE7QUFHaEQsWUFBTSxPQUFPLEtBQUssR0FBRyxjQUFjO0FBQ25DLFdBQUssWUFBWSxHQUFHLFNBQ2pCLElBQUksQ0FBQyxNQUFNO0FBQ1YsY0FBTSxVQUFVLEtBQUssSUFBSSxVQUFVLEVBQUUsY0FBYztBQUNuRCxjQUFNLGFBQWEsRUFBRSxlQUNqQjtBQUFBLHNDQUMwQixjQUFjLEVBQUUsYUFBYSxJQUFJLEVBQUUsSUFBSSxjQUFjLEVBQUUsYUFBYSxjQUFjO0FBQUEscUZBQ25DLEVBQUUsRUFBRTtBQUFBLHVCQUU3RTtBQUVKLGNBQU0sY0FBZSxPQUFPLEtBQUssYUFBYSxFQUMzQyxJQUFJLENBQUMsU0FBUztBQUNiLGdCQUFNLE1BQU0sY0FBYyxJQUFJO0FBQzlCLGdCQUFNLFlBQVksSUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFFBQVEsTUFBTSxHQUFHLElBQUksU0FBUztBQUMxRSxnQkFBTSxXQUFXLEVBQUUsY0FBYyxTQUFTLFFBQVEsR0FBRyxPQUFPLElBQUk7QUFDaEUsaUJBQU87QUFBQSx5RUFDc0QsRUFBRSxFQUFFLGdCQUFnQixJQUFJLG1CQUFtQixXQUFXLGFBQWEsRUFBRTtBQUFBLDBCQUNwSCxJQUFJLElBQUksS0FBSyxTQUFTO0FBQUEsd0JBQ3hCLElBQUksV0FBVztBQUFBO0FBQUE7QUFBQSxRQUc3QixDQUFDLEVBQ0EsS0FBSyxFQUFFO0FBRVYsZUFBTztBQUFBO0FBQUE7QUFBQTtBQUFBLDJDQUk0QixFQUFFLElBQUk7QUFBQSxzREFDSyxTQUFTLFFBQVEsVUFBVTtBQUFBO0FBQUEseUNBRXhDLEVBQUUsU0FBUyxLQUFLLGNBQWMsRUFBRSxTQUFTLEtBQUssZ0JBQWdCLGFBQWE7QUFBQSx3QkFDNUYsRUFBRSxLQUFLO0FBQUE7QUFBQTtBQUFBLG1GQUdvRCxFQUFFLEtBQUs7QUFBQSxrRUFDeEIsRUFBRSxXQUFXO0FBQUEsY0FDakUsVUFBVTtBQUFBLDBDQUNrQixXQUFXO0FBQUE7QUFBQTtBQUFBLE1BRy9DLENBQUMsRUFDQSxLQUFLLEVBQUU7QUFFVixXQUFLLGlCQUFvQyxrQkFBa0IsRUFBRSxRQUFRLENBQUMsUUFBUTtBQUM1RSxZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZ0JBQU0sTUFBTSxJQUFJLFFBQVE7QUFDeEIsZ0JBQU0sUUFBUSxJQUFJLFFBQVE7QUFDMUIsY0FBSSxDQUFDLE9BQU8sQ0FBQyxNQUFPO0FBQ3BCLGdCQUFNLE1BQU0sS0FBSyxJQUFJLFdBQVcsS0FBSyxLQUFLO0FBQzFDLGNBQUksSUFBSSxHQUFJLE1BQUssTUFBTSxZQUFZO0FBQUEsY0FDOUIsTUFBSyxNQUFNLFVBQVU7QUFDMUIsZUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixlQUFLLFVBQVU7QUFBQSxRQUNqQixDQUFDO0FBQUEsTUFDSCxDQUFDO0FBRUQsV0FBSyxpQkFBb0Msb0JBQW9CLEVBQUUsUUFBUSxDQUFDLFFBQVE7QUFDOUUsWUFBSSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xDLGdCQUFNLE1BQU0sSUFBSSxRQUFRO0FBQ3hCLGNBQUksQ0FBQyxJQUFLO0FBQ1YsZ0JBQU0sTUFBTSxLQUFLLElBQUksYUFBYSxHQUFHO0FBQ3JDLGVBQUssTUFBTSxjQUFjO0FBQ3pCLGVBQUssVUFBVSxJQUFJLE9BQU87QUFDMUIsZUFBSyxVQUFVO0FBQUEsUUFDakIsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGlCQUF1QjtBQUM3QixZQUFNLFNBQVMsS0FBSyxHQUFHLGtCQUFrQjtBQUN6QyxZQUFNLEtBQUssS0FBSyxJQUFJO0FBQ3BCLFVBQUksQ0FBQyxHQUFHLGtCQUFrQixHQUFHLFdBQVcsV0FBVztBQUNqRCxlQUFPLFVBQVUsSUFBSSxRQUFRO0FBQzdCO0FBQUEsTUFDRjtBQUNBLFlBQU0sT0FBTyxlQUFlLEdBQUcsWUFBWTtBQUMzQyxVQUFJLENBQUMsTUFBTTtBQUNULGVBQU8sVUFBVSxJQUFJLFFBQVE7QUFDN0I7QUFBQSxNQUNGO0FBQ0EsV0FBSyxHQUFHLGdCQUFnQixFQUFFLGNBQWMsNEJBQXVCLEtBQUssSUFBSSxNQUFNLGVBQWUsTUFBTTtBQUNuRyxXQUFLLEdBQUcsV0FBVyxFQUFFLGNBQWMsS0FBSztBQUN4QyxXQUFLLEdBQUcsVUFBVSxFQUFFLGNBQWMsS0FBSztBQUN2QyxXQUFLLEdBQUcsY0FBYyxFQUFFLGNBQ3RCLEdBQUcsaUJBQWlCLGVBQWUsU0FBUyxJQUFJLDRCQUF1QjtBQUN6RSxhQUFPLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDbEM7QUFBQSxJQUVRLHFCQUEyQjtBQUNqQyxZQUFNLFFBQVEsS0FBSyxHQUFHLGVBQWU7QUFDckMsWUFBTSxRQUFRLEtBQUssSUFBSSxNQUFNLGNBQWMsQ0FBQztBQUM1QyxVQUFJLENBQUMsU0FBUyxLQUFLLElBQUksTUFBTSxXQUFXLFdBQVc7QUFDakQsY0FBTSxVQUFVLElBQUksUUFBUTtBQUM1QjtBQUFBLE1BQ0Y7QUFDQSxXQUFLLEdBQUcsZ0JBQWdCLEVBQUUsY0FBYyxNQUFNO0FBQzlDLFdBQUssR0FBRyxlQUFlLEVBQUUsY0FBYyxNQUFNO0FBQzdDLFdBQUssR0FBRyxjQUFjLEVBQUUsWUFBWSxNQUFNO0FBQzFDLFlBQU0sS0FBSyxLQUFLLEdBQUcsbUJBQW1CO0FBQ3RDLFVBQUksTUFBTSxlQUFlO0FBQ3ZCLFdBQUcsWUFBWSxNQUFNO0FBQ3JCLFdBQUcsVUFBVSxPQUFPLFFBQVE7QUFBQSxNQUM5QixPQUFPO0FBQ0wsV0FBRyxVQUFVLElBQUksUUFBUTtBQUFBLE1BQzNCO0FBQ0EsWUFBTSxVQUFVLE9BQU8sUUFBUTtBQUFBLElBQ2pDO0FBQUEsSUFFUSxzQkFBNEI7QUFDbEMsWUFBTSxRQUFRLEtBQUssR0FBRyxnQkFBZ0I7QUFDdEMsWUFBTSxLQUFLLEtBQUssSUFBSTtBQUNwQixVQUFJLEdBQUcsV0FBVyxZQUFZO0FBQzVCLGNBQU0sVUFBVSxJQUFJLFFBQVE7QUFDNUI7QUFBQSxNQUNGO0FBQ0EsV0FBSyxHQUFHLGlCQUFpQixFQUFFLGNBQWMsR0FBRyxVQUFVLHdCQUF3QjtBQUM5RSxXQUFLLEdBQUcsZ0JBQWdCLEVBQUUsY0FBYyxHQUFHLFVBQ3ZDLDRCQUNBO0FBQ0osV0FBSyxHQUFHLGVBQWUsRUFBRSxjQUFjLEdBQUcsVUFDdEMsbUlBQW1JLEdBQUcsUUFBUSwwQkFDOUksdUNBQXVDLEdBQUcsR0FBRyxVQUFVLEdBQUcsSUFBSTtBQUVsRSxXQUFLLEdBQUcsZ0JBQWdCLEVBQUUsWUFBWTtBQUFBLDRGQUNrRCxHQUFHLEtBQUs7QUFBQSwrRkFDTCxHQUFHLFFBQVE7QUFBQSxrR0FDUixHQUFHLGdCQUFnQixHQUFHLGdCQUFnQixHQUFHLGNBQWM7QUFBQTtBQUVySixZQUFNLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDakM7QUFBQSxFQUNGOzs7QUNob0JBLE1BQU0sY0FBYztBQUNwQixNQUFNLGtCQUFnQztBQUFBLElBQ3BDLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLGNBQWM7QUFBQSxFQUNoQjtBQUVBLGlCQUFlLFlBQTJCO0FBQ3hDLFFBQUksU0FBUyxPQUFPLE9BQU87QUFDekIsWUFBTSxTQUFTLE1BQU0sTUFBTSxNQUFNLE1BQU07QUFBQSxNQUFDLENBQUM7QUFBQSxJQUMzQztBQUVBLFVBQU0sU0FBUyxTQUFTLGVBQWUsaUJBQWlCO0FBQ3hELFFBQUksQ0FBQyxPQUFRLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUV2RCxVQUFNLE1BQU0sSUFBSSxtQkFBbUI7QUFDbkMsVUFBTSxRQUFRLElBQUksWUFBWTtBQUM5QixVQUFNLGNBQWMsSUFBSSxvQkFBb0IsTUFBTTtBQUVsRCxRQUFJLFVBQXdCLEVBQUUsR0FBRyxnQkFBZ0I7QUFDakQsUUFBSTtBQUNGLFlBQU0sU0FBUyxNQUFNLFVBQXdCLGFBQWEsZUFBZTtBQUN6RSxVQUFJLFVBQVUsT0FBTyxXQUFXLFVBQVU7QUFDeEMsa0JBQVU7QUFBQSxVQUNSLFdBQVcsT0FBTyxTQUFTLE9BQU8sU0FBUyxJQUFJLE9BQU8sWUFBWTtBQUFBLFVBQ2xFLFdBQVcsT0FBTyxTQUFTLE9BQU8sU0FBUyxJQUFJLE9BQU8sWUFBWTtBQUFBLFVBQ2xFLGNBQWMsT0FBTyxTQUFTLE9BQU8sWUFBWSxJQUFJLE9BQU8sZUFBZTtBQUFBLFFBQzdFO0FBQUEsTUFDRjtBQUFBLElBQ0YsUUFBUTtBQUNOLGdCQUFVLEVBQUUsR0FBRyxnQkFBZ0I7QUFBQSxJQUNqQztBQUVBLFVBQU0saUJBQWlCLE1BQU07QUFDM0IsY0FBUSxZQUFZLEtBQUssSUFBSSxRQUFRLFdBQVcsSUFBSSxNQUFNLEtBQUs7QUFDL0QsY0FBUSxlQUFlLEtBQUssSUFBSSxRQUFRLGNBQWMsSUFBSSxNQUFNLFFBQVE7QUFDeEUsVUFBSSxJQUFJLE1BQU0sUUFBUyxTQUFRLGFBQWE7QUFDNUMsZ0JBQVUsYUFBYSxPQUFPLEVBQUUsTUFBTSxNQUFNO0FBQUEsTUFBQyxDQUFDO0FBQzlDLFNBQUcsZUFBZSxPQUFPO0FBQUEsSUFDM0I7QUFFQSxVQUFNLEtBQUssSUFBSSxjQUFjLEtBQUssT0FBTyxjQUFjO0FBQ3ZELE9BQUcsZUFBZSxPQUFPO0FBQ3pCLE9BQUcsVUFBVTtBQUdiLFdBQU8saUJBQWlCLGVBQWUsQ0FBQyxPQUFPO0FBQzdDLFVBQUksSUFBSSxNQUFNLFdBQVcsVUFBVztBQUNwQyxZQUFNLGNBQWM7QUFDcEIsWUFBTSxNQUFNLFlBQVksUUFBUSxHQUFHLFNBQVMsR0FBRyxTQUFTLElBQUksS0FBSztBQUNqRSxVQUFJLElBQUksVUFBVTtBQUNoQixZQUFJLE1BQU0sbUJBQW1CLElBQUk7QUFDakMsWUFBSSxNQUFNLGtCQUFrQjtBQUM1QixjQUFNLGNBQWM7QUFDcEIsV0FBRyxnQkFBZ0I7QUFBQSxNQUNyQixXQUFXLElBQUksU0FBUztBQUN0QixZQUFJLE1BQU0sa0JBQWtCLElBQUk7QUFDaEMsWUFBSSxNQUFNLG1CQUFtQjtBQUM3QixjQUFNLGNBQWM7QUFDcEIsV0FBRyxnQkFBZ0I7QUFBQSxNQUNyQjtBQUFBLElBQ0YsQ0FBQztBQUdELFdBQU8saUJBQWlCLFdBQVcsQ0FBQyxPQUFPO0FBQ3pDLFVBQUksSUFBSSxNQUFNLFdBQVcsVUFBVztBQUNwQyxVQUFJLEdBQUcsa0JBQWtCLHFCQUFxQixHQUFHLGtCQUFrQixpQkFBa0I7QUFDckYsVUFBSSxHQUFHLFFBQVEsSUFBSyxJQUFHLFlBQVksS0FBSztBQUFBLGVBQy9CLEdBQUcsUUFBUSxJQUFLLElBQUcsWUFBWSxRQUFRO0FBQUEsZUFDdkMsR0FBRyxRQUFRLElBQUssSUFBRyxZQUFZLFdBQVc7QUFBQSxlQUMxQyxHQUFHLFFBQVEsT0FBTyxHQUFHLFFBQVEsS0FBSztBQUN6QyxjQUFNLFFBQVEsTUFBTSxXQUFXO0FBQy9CLGNBQU0sTUFBTSxTQUFTLGVBQWUsVUFBVTtBQUM5QyxZQUFJLElBQUssS0FBSSxjQUFjLFFBQVEsY0FBTztBQUFBLE1BQzVDO0FBQUEsSUFDRixDQUFDO0FBR0QsVUFBTSxXQUFXLE1BQU07QUFDckIsa0JBQVksT0FBTztBQUFBLElBQ3JCO0FBQ0EsV0FBTyxpQkFBaUIsVUFBVSxRQUFRO0FBRzFDLFFBQUksU0FBUztBQUNiLFFBQUksV0FBVyxZQUFZLElBQUk7QUFFL0IsVUFBTSxRQUFRLENBQUMsUUFBZ0I7QUFDN0IsWUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxPQUFRLE1BQU0sWUFBWSxHQUFJLENBQUM7QUFDbEUsaUJBQVc7QUFDWCxVQUFJLENBQUMsUUFBUTtBQUNYLG9CQUFZLE9BQU8sSUFBSSxPQUFPLEVBQUU7QUFBQSxNQUNsQztBQUNBLDRCQUFzQixLQUFLO0FBQUEsSUFDN0I7QUFDQSwwQkFBc0IsS0FBSztBQUczQixVQUFNLGtCQUFrQixNQUFNO0FBQzVCLFlBQU0sTUFBTSxJQUFJLFVBQVUsSUFBSSxNQUFNLG9CQUFvQixTQUFTLEtBQUssSUFBSSxNQUFNLFFBQVEsQ0FBQztBQUN6RixhQUFPO0FBQUEsUUFDTCxRQUFRLElBQUksTUFBTTtBQUFBLFFBQ2xCLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDakIsT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssSUFBSSxNQUFNLFdBQVcsRUFBRSxDQUFDO0FBQUEsUUFDckQsVUFBVSxJQUFJLE1BQU07QUFBQSxRQUNwQixLQUFLLElBQUksTUFBTTtBQUFBLFFBQ2YsTUFBTSxJQUFJLE1BQU07QUFBQSxRQUNoQixRQUFRLElBQUksTUFBTTtBQUFBLFFBQ2xCLGFBQWEsSUFBSSxNQUFNO0FBQUEsUUFDdkIsTUFBTSxJQUFJLE1BQU07QUFBQSxRQUNoQixZQUFZLElBQUksY0FBYztBQUFBLFFBQzlCLFNBQVMsSUFBSSxNQUFNO0FBQUEsUUFDbkIsUUFBUSxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsSUFBSSxFQUFFO0FBQUEsTUFDL0I7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLGdCQUFnQjtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLHNCQUFZLE9BQU8sSUFBSSxPQUFPLElBQUksRUFBRTtBQUFBLFFBQ3RDO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGlCQUFTO0FBQUEsTUFDWDtBQUFBLE1BQ0EsU0FBUztBQUNQLGlCQUFTO0FBQUEsTUFDWDtBQUFBLE1BQ0EsWUFBWSxPQUFnQjtBQUMxQixXQUFHLFlBQVksS0FBSztBQUFBLE1BQ3RCO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxXQUFHLG9CQUFvQjtBQUFBLE1BQ3pCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxZQUFVLEVBQUUsTUFBTSxDQUFDLFFBQVE7QUFDekIsWUFBUSxNQUFNLGdEQUFnRCxHQUFHO0FBQUEsRUFDbkUsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
