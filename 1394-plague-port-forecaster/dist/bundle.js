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
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.65,
        muteStorageKey: "plague_port_forecaster_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_mediterranean.mp3",
        bell: "assets/audio/sfx_bell.wav",
        seal: "assets/audio/sfx_seal.wav",
        parchment: "assets/audio/sfx_parchment.wav",
        alert: "assets/audio/sfx_alert.wav",
        unlock: "assets/audio/sfx_unlock.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 600 });
      }
    }
    playSfx(key, volume = 0.65) {
      this.manager.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/chartRenderer.ts
  var ChartRenderer = class {
    epiCanvas;
    tradeCanvas;
    epiCtx;
    tradeCtx;
    constructor(epiCanvas, tradeCanvas) {
      this.epiCanvas = epiCanvas;
      this.tradeCanvas = tradeCanvas;
      const eCtx = epiCanvas.getContext("2d");
      const tCtx = tradeCanvas.getContext("2d");
      if (!eCtx || !tCtx) throw new Error("Could not initialize chart contexts");
      this.epiCtx = eCtx;
      this.tradeCtx = tCtx;
    }
    resize() {
      this.resizeCanvas(this.epiCanvas, this.epiCtx);
      this.resizeCanvas(this.tradeCanvas, this.tradeCtx);
    }
    resizeCanvas(canvas, ctx) {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    render(state, forecast) {
      this.renderEpidemicChart(state, forecast);
      this.renderTradeChart(state, forecast);
    }
    renderEpidemicChart(state, forecast) {
      const ctx = this.epiCtx;
      const w = this.epiCanvas.clientWidth;
      const h = this.epiCanvas.clientHeight;
      if (w <= 4 || h <= 4) return;
      ctx.clearRect(0, 0, w, h);
      const pad = { top: 10, right: 10, bottom: 20, left: 34 };
      const cw = w - pad.left - pad.right;
      const ch = h - pad.top - pad.bottom;
      const hist = state.history.slice(-60);
      const totalPoints = hist.length + forecast.projectedSymptomatic.length;
      const splitX = pad.left + cw * Math.max(1, hist.length - 1) / Math.max(1, totalPoints - 1);
      let maxVal = 40;
      for (const p of hist) {
        maxVal = Math.max(maxVal, p.cityIncubating, p.citySymptomatic);
      }
      for (let i = 0; i < forecast.projectedSymptomatic.length; i++) {
        maxVal = Math.max(maxVal, forecast.projectedSymptomatic[i], forecast.projectedIncubating[i]);
      }
      maxVal = Math.ceil(maxVal / 20) * 20;
      ctx.fillStyle = "rgba(184, 146, 86, 0.12)";
      ctx.fillRect(splitX, pad.top, pad.left + cw - splitX, ch);
      ctx.strokeStyle = "rgba(112, 84, 52, 0.18)";
      ctx.lineWidth = 1;
      ctx.font = "700 10px Spectral, Georgia, serif";
      ctx.fillStyle = "#6b533b";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let i = 0; i <= 3; i++) {
        const y = pad.top + ch * i / 3;
        const val = Math.round(maxVal * (1 - i / 3));
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + cw, y);
        ctx.stroke();
        ctx.fillText(String(val), pad.left - 5, y);
      }
      ctx.save();
      ctx.strokeStyle = "rgba(92, 70, 49, 0.45)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(splitX, pad.top);
      ctx.lineTo(splitX, pad.top + ch);
      ctx.stroke();
      ctx.restore();
      const xAt = (idx) => pad.left + cw * idx / Math.max(1, totalPoints - 1);
      const yAt = (val) => pad.top + ch - Math.min(maxVal, Math.max(0, val)) / maxVal * ch;
      if (hist.length > 0) {
        ctx.beginPath();
        hist.forEach((p, i) => {
          const x = xAt(i);
          const y = yAt(p.cityIncubating);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = "#d4831a";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        hist.forEach((p, i) => {
          const x = xAt(i);
          const y = yAt(p.citySymptomatic);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = "#a82829";
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }
      if (hist.length > 0 && forecast.projectedSymptomatic.length > 0) {
        const last = hist[hist.length - 1];
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(xAt(hist.length - 1), yAt(last.cityIncubating));
        forecast.projectedIncubating.forEach((val, i) => {
          ctx.lineTo(xAt(hist.length + i), yAt(val));
        });
        ctx.strokeStyle = "rgba(212, 131, 26, 0.78)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(xAt(hist.length - 1), yAt(last.citySymptomatic));
        forecast.projectedSymptomatic.forEach((val, i) => {
          ctx.lineTo(xAt(hist.length + i), yAt(val));
        });
        ctx.strokeStyle = "rgba(168, 40, 41, 0.85)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#6b533b";
      const nowX = Math.min(w - 46, Math.max(pad.left + 26, splitX));
      if (nowX > pad.left + 56) {
        ctx.textAlign = "left";
        ctx.fillText(`Day ${hist[0]?.day ?? 1}`, pad.left, h - 8);
      }
      ctx.textAlign = "center";
      ctx.fillText(`Now (D${state.day})`, nowX, h - 8);
      ctx.textAlign = "right";
      ctx.fillText(`+30d Forecast`, pad.left + cw, h - 8);
    }
    renderTradeChart(state, forecast) {
      const ctx = this.tradeCtx;
      const w = this.tradeCanvas.clientWidth;
      const h = this.tradeCanvas.clientHeight;
      if (w <= 4 || h <= 4) return;
      ctx.clearRect(0, 0, w, h);
      const pad = { top: 10, right: 10, bottom: 20, left: 34 };
      const cw = w - pad.left - pad.right;
      const ch = h - pad.top - pad.bottom;
      const hist = state.history.slice(-60);
      const totalPoints = hist.length + forecast.projectedFood.length;
      const splitX = pad.left + cw * Math.max(1, hist.length - 1) / Math.max(1, totalPoints - 1);
      ctx.fillStyle = "rgba(31, 92, 110, 0.08)";
      ctx.fillRect(splitX, pad.top, pad.left + cw - splitX, ch);
      ctx.strokeStyle = "rgba(112, 84, 52, 0.18)";
      ctx.lineWidth = 1;
      ctx.font = "700 10px Spectral, Georgia, serif";
      ctx.fillStyle = "#6b533b";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let i = 0; i <= 2; i++) {
        const y = pad.top + ch * i / 2;
        const val = 100 - i * 50;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + cw, y);
        ctx.stroke();
        ctx.fillText(`${val}%`, pad.left - 4, y);
      }
      ctx.save();
      ctx.strokeStyle = "rgba(92, 70, 49, 0.45)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(splitX, pad.top);
      ctx.lineTo(splitX, pad.top + ch);
      ctx.stroke();
      ctx.restore();
      const xAt = (idx) => pad.left + cw * idx / Math.max(1, totalPoints - 1);
      const yAt = (val) => pad.top + ch - Math.min(100, Math.max(0, val)) / 100 * ch;
      if (hist.length > 0) {
        ctx.beginPath();
        hist.forEach((p, i) => {
          const x = xAt(i);
          const y = yAt(p.tradeVolume);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = "#1f5c6e";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        hist.forEach((p, i) => {
          const x = xAt(i);
          const y = yAt(p.foodSupply);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = "#2a6847";
        ctx.lineWidth = 2.4;
        ctx.stroke();
        const last = hist[hist.length - 1];
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(xAt(hist.length - 1), yAt(last.tradeVolume));
        forecast.projectedTrade.forEach((val, i) => {
          ctx.lineTo(xAt(hist.length + i), yAt(val));
        });
        ctx.strokeStyle = "rgba(31, 92, 110, 0.8)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(xAt(hist.length - 1), yAt(last.foodSupply));
        forecast.projectedFood.forEach((val, i) => {
          ctx.lineTo(xAt(hist.length + i), yAt(val));
        });
        ctx.strokeStyle = "rgba(42, 104, 71, 0.85)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#6b533b";
      ctx.textAlign = "left";
      ctx.fillText(`Hold: ${state.policyDays}d`, pad.left, h - 7);
      ctx.textAlign = "right";
      ctx.fillText(`+30d Projection`, pad.left + cw, h - 7);
    }
  };

  // src/data.ts
  var RAGUSA_POS = { u: 0.415, v: 0.285 };
  var LAZARETTO_POS = { u: 0.376, v: 0.322 };
  var PORTS = {
    ragusa: {
      id: "ragusa",
      name: "Ragusa (Dubrovnik)",
      region: "Dalmatian Coast",
      pos: RAGUSA_POS,
      routeToRagusa: [RAGUSA_POS],
      voyageDays: 0,
      baseRisk: 0,
      peakDay: 60,
      preferredCargos: ["Salt & Timber"]
    },
    caffa: {
      id: "caffa",
      name: "Caffa",
      region: "Black Sea",
      pos: { u: 0.855, v: 0.095 },
      routeToRagusa: [
        { u: 0.855, v: 0.095 },
        { u: 0.728, v: 0.295 },
        { u: 0.648, v: 0.455 },
        { u: 0.565, v: 0.655 },
        { u: 0.465, v: 0.565 },
        { u: 0.438, v: 0.42 },
        LAZARETTO_POS
      ],
      voyageDays: 14,
      baseRisk: 0.68,
      peakDay: 22,
      preferredCargos: ["Grain", "Silk & Cloth"]
    },
    constantinople: {
      id: "constantinople",
      name: "Constantinople",
      region: "Bosphorus",
      pos: { u: 0.728, v: 0.295 },
      routeToRagusa: [
        { u: 0.728, v: 0.295 },
        { u: 0.655, v: 0.44 },
        { u: 0.595, v: 0.625 },
        { u: 0.475, v: 0.555 },
        { u: 0.442, v: 0.415 },
        LAZARETTO_POS
      ],
      voyageDays: 11,
      baseRisk: 0.52,
      peakDay: 38,
      preferredCargos: ["Spices", "Silk & Cloth"]
    },
    alexandria: {
      id: "alexandria",
      name: "Alexandria",
      region: "Nile Delta",
      pos: { u: 0.835, v: 0.865 },
      routeToRagusa: [
        { u: 0.835, v: 0.865 },
        { u: 0.705, v: 0.775 },
        { u: 0.555, v: 0.725 },
        { u: 0.46, v: 0.55 },
        { u: 0.435, v: 0.415 },
        LAZARETTO_POS
      ],
      voyageDays: 12,
      baseRisk: 0.48,
      peakDay: 55,
      preferredCargos: ["Spices", "Grain"]
    },
    genoa: {
      id: "genoa",
      name: "Genoa",
      region: "Ligurian Sea",
      pos: { u: 0.145, v: 0.195 },
      routeToRagusa: [
        { u: 0.145, v: 0.195 },
        { u: 0.195, v: 0.41 },
        { u: 0.285, v: 0.565 },
        { u: 0.365, v: 0.65 },
        { u: 0.445, v: 0.545 },
        { u: 0.435, v: 0.415 },
        LAZARETTO_POS
      ],
      voyageDays: 10,
      baseRisk: 0.42,
      peakDay: 72,
      preferredCargos: ["Silk & Cloth", "Salt & Timber"]
    },
    venice: {
      id: "venice",
      name: "Venice",
      region: "Northern Adriatic",
      pos: { u: 0.268, v: 0.135 },
      routeToRagusa: [
        { u: 0.268, v: 0.135 },
        { u: 0.305, v: 0.225 },
        { u: 0.345, v: 0.285 },
        LAZARETTO_POS
      ],
      voyageDays: 6,
      baseRisk: 0.34,
      peakDay: 85,
      preferredCargos: ["Salt & Timber", "Grain", "Spices"]
    }
  };
  var ORIGIN_PORTS = ["caffa", "constantinople", "alexandria", "genoa", "venice"];
  var SHIP_NAMES = [
    "Santa Maria",
    "San Marco",
    "Stella Maris",
    "San Biagio",
    "Il Leone",
    "Buona Ventura",
    "La Rondine",
    "San Nicola",
    "Vela d\u2019Oro",
    "Corriere del Mare",
    "Galea Bianca",
    "Adriatico",
    "Speranza",
    "San Giorgio",
    "Ragusina",
    "Perla dell\u2019Est"
  ];
  var CARGO_PROFILES = {
    Grain: { value: 130, food: 16 },
    Spices: { value: 240, food: 4 },
    "Silk & Cloth": { value: 210, food: 3 },
    "Salt & Timber": { value: 150, food: 9 }
  };
  var GLOSSARY = {
    bill_of_health: {
      id: "bill_of_health",
      kicker: "Maritime Inspection",
      title: "Bill of Health",
      plain: "A written certificate signed by a ship\u2019s home port stating whether the city was free of plague when the ship sailed. Clean papers are reassuring, but outbreaks can start after departure.",
      history: "Mediterranean harbors required captains to present sealed health letters before dropping anchor near the city walls.",
      modern: "Modern international shipping still uses a Maritime Declaration of Health before vessels enter a port."
    },
    incubation_period: {
      id: "incubation_period",
      kicker: "Epidemiology Basics",
      title: "Incubation Period",
      plain: "The silent delay between catching a germ and feeling sick. On medieval ships, plague also passed from rats to fleas to sailors in hidden chains that could take weeks to appear.",
      history: "Because sailors could arrive looking completely healthy and fall ill days later, magistrates realized quick visual checks were not enough.",
      modern: "Public health scientists measure incubation periods to set safe isolation lengths for illnesses like flu, measles, or novel viruses."
    },
    trentino: {
      id: "trentino",
      kicker: "Historical Rule (1377)",
      title: "Trentino (30-Day Hold)",
      plain: "A mandatory 30-day waiting period on offshore islands before travelers or ships could enter the city. Thirty days was long enough to reveal most hidden onboard outbreaks.",
      history: "In 1377, Ragusa (modern Dubrovnik) passed the world\u2019s first recorded quarantine law\u2014the trentino (from Italian trenta, meaning thirty).",
      modern: "Balancing safety duration against economic cost is still the central challenge of public health policy."
    },
    quarantine: {
      id: "quarantine",
      kicker: "Historical Rule (Venice)",
      title: "Quarantine (40-Day Hold)",
      plain: "Extending the waiting period from 30 to 40 days catches almost every lingering onboard transmission chain, but slows down merchant deliveries and food supplies even more.",
      history: 'Venice later expanded the hold to 40 days\u2014quaranta giorni\u2014giving English the modern word "quarantine."',
      modern: "Today, quarantine separates people who may have been exposed to a contagious illness until the risk window has safely passed."
    },
    trade_disruption: {
      id: "trade_disruption",
      kicker: "Economic Trade-Off",
      title: "Trade Disruption",
      plain: "When ships wait offshore for weeks or are turned away, less grain, salt, and commerce reaches the city. Supplies shrink and merchants earn fewer ducats.",
      history: "Port republics like Ragusa depended on sea trade for food and taxes; closing the harbor completely could cause famine.",
      modern: "Modern supply-chain managers and health agencies coordinate to keep essential food and medicine moving safely during emergencies."
    },
    asymptomatic: {
      id: "asymptomatic",
      kicker: "Hidden Transmission",
      title: "Hidden / Incubating Carriers",
      plain: 'People or shipboard pests carrying an illness before visible symptoms appear. On your graph, the amber "Incubating" curve warns you of hidden cases before the crimson "Active" wave spikes!',
      history: "Black Death traveled rapidly along trade routes because infected fleas and incubating travelers boarded ships looking healthy.",
      modern: "Tracking hidden or pre-symptomatic spread is why epidemiologists use forecasting models instead of waiting for hospitals to fill."
    },
    origin_alerts: {
      id: "origin_alerts",
      kicker: "Port Tool Unlocked \u2022 Day 15",
      title: "Origin-Port Risk Alerts",
      plain: "Fast dispatch boats now warn Ragusa which Mediterranean ports currently have active plague waves! High-risk shipping lanes glow amber or crimson on your map.",
      history: "Ragusa maintained consuls and merchant networks across the Adriatic and Levant to share early outbreak news.",
      modern: "Similar to today\u2019s international travel health notices and global disease surveillance networks (like WHO & CDC alerts)."
    },
    symptom_screening: {
      id: "symptom_screening",
      kicker: "Port Tool Unlocked \u2022 Day 35",
      title: "Crew Symptom Screening",
      plain: 'Harbor physicians now row out to inspect arriving crews for fever and swelling. Clicking "Inspect" on a ship immediately reveals if any sailors are already symptomatic.',
      history: "Port health boards hired dedicated physicians (medici) to board vessels at the outer anchorage before unloading.",
      modern: "Comparable to airport and seaport health screening checkpoints that identify visibly ill travelers early."
    },
    cargo_separation: {
      id: "cargo_separation",
      kicker: "Port Tool Unlocked \u2022 Day 60",
      title: "Cargo vs. Crew Separation",
      plain: 'You can now air out and unload vital cargo from held ships while keeping the crew safely in quarantine! Look for the "Unload Cargo Only" button on held ships.',
      history: "Lazaretto warehouses fumigated cloth and grain with herbs and sea air so trade goods could enter the city safely.",
      modern: "Mirrors modern contactless freight logistics\u2014keeping food and supplies flowing without exposing port workers."
    }
  };
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Port Health Magistrate!",
      body: "It is 1347, and the Black Death is spreading along Mediterranean trade lanes. Your job in Ragusa (Dubrovnik) is to protect citizens from plague while keeping vital grain and trade flowing.",
      highlightSelector: "#hud-stats"
    },
    {
      title: "Watch the Mediterranean Trade Lanes",
      body: "Merchant cogs sail from Caffa, Constantinople, Alexandria, Genoa, and Venice into Ragusa\u2019s harbor. Tap any ship on the map or in the queue to inspect its origin, cargo, and Bill of Health.",
      highlightSelector: "#map-panel"
    },
    {
      title: "Test Quarantine Policies & Forecast",
      body: "Compare No Hold (0d), Dubrovnik\u2019s 30-day Trentino, Venice\u2019s 40-day Quarantine, or any custom hold. Adjust the slider to see the 30-day Forecast preview of outbreak risk vs. trade disruption!",
      highlightSelector: '[data-section="policy"]'
    },
    {
      title: "Read the Epidemiological Graphs",
      body: "Watch the amber Incubating curve (hidden cases) and crimson Active Cases curve against your Supplies & Trade graph. Longer holds catch hidden outbreaks before they reach the city.",
      highlightSelector: '[data-section="graphs"]'
    },
    {
      title: "Survive 120 Days to Win",
      body: 'As weeks pass, you will unlock real-world port tools like Risk Alerts and Cargo Separation. Click "Start Governing" to unpause time and guide Ragusa safely through the wave!',
      highlightSelector: ".speed-controls"
    }
  ];

  // src/simulation.ts
  var MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function formatCalendarDate(day) {
    const totalDays = Math.max(0, Math.floor(day) - 1);
    const startMonthIndex = 9;
    const monthOffset = Math.floor(totalDays / 30);
    const year = 1347 + Math.floor((startMonthIndex + monthOffset) / 12);
    const month = MONTH_NAMES[(startMonthIndex + monthOffset) % 12];
    return `${month} ${year}`;
  }
  var Rng = class {
    seed;
    constructor(seed = 134701) {
      this.seed = seed >>> 0;
    }
    next() {
      let t = this.seed += 1831565813;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    range(min, max) {
      return min + this.next() * (max - min);
    }
    pick(arr) {
      return arr[Math.floor(this.next() * arr.length)];
    }
  };
  function getPortCurrentRisk(portId, day) {
    const port = PORTS[portId];
    if (!port || portId === "ragusa") return 0;
    const dist = (day - port.peakDay) / 34;
    const wave = Math.exp(-0.5 * dist * dist);
    return Math.min(0.88, Math.max(0.06, port.baseRisk * (0.35 + 0.85 * wave)));
  }
  function getShipMapPos(ship) {
    const port = PORTS[ship.origin];
    if (ship.status === "sailing") {
      return samplePolyline(port.routeToRagusa, ship.voyageProgress);
    }
    if (ship.status === "arrived" || ship.status === "quarantine") {
      const angle = ship.anchorSlot % 8 * (Math.PI / 4) + 0.35;
      const radius = 0.022 + Math.floor(ship.anchorSlot / 8) * 0.015;
      return {
        u: LAZARETTO_POS.u + Math.cos(angle) * radius * 0.9,
        v: LAZARETTO_POS.v + Math.sin(angle) * radius * 1.15
      };
    }
    if (ship.status === "cleared") {
      const t2 = Math.min(1, ship.departTimer / 1.5);
      return {
        u: LAZARETTO_POS.u + (RAGUSA_POS.u - LAZARETTO_POS.u) * t2,
        v: LAZARETTO_POS.v + (RAGUSA_POS.v - LAZARETTO_POS.v) * t2
      };
    }
    const t = Math.min(1, ship.departTimer / 1.8);
    return {
      u: LAZARETTO_POS.u - 0.055 * t,
      v: LAZARETTO_POS.v + 0.065 * t
    };
  }
  function samplePolyline(points, t) {
    if (points.length === 0) return { u: 0.5, v: 0.5 };
    if (points.length === 1 || t <= 0) return points[0];
    if (t >= 1) return points[points.length - 1];
    let totalLen = 0;
    const segLens = [];
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].u - points[i].u;
      const dy = points[i + 1].v - points[i].v;
      const len = Math.hypot(dx, dy);
      segLens.push(len);
      totalLen += len;
    }
    let target = t * totalLen;
    for (let i = 0; i < segLens.length; i++) {
      if (target <= segLens[i] || i === segLens.length - 1) {
        const localT = segLens[i] > 0 ? target / segLens[i] : 0;
        return {
          u: points[i].u + (points[i + 1].u - points[i].u) * localT,
          v: points[i].v + (points[i + 1].v - points[i].v) * localT
        };
      }
      target -= segLens[i];
    }
    return points[points.length - 1];
  }
  function computeForecast(state, policyDays) {
    const catchRate = policyDays <= 0 ? 0.05 : 1 - Math.exp(-Math.pow(policyDays / 18.5, 1.45));
    const avgOriginRisk = ORIGIN_PORTS.reduce((sum, p) => sum + getPortCurrentRisk(p, state.day + 15), 0) / ORIGIN_PORTS.length;
    const outbreakRiskPct = Math.round(Math.min(96, Math.max(2, (1 - catchRate) * avgOriginRisk * 145 + (state.citySymptomatic > 25 ? 18 : 0))));
    const cargoRelief = state.unlockedWorkflows.includes("cargo_separation") ? 0.68 : 1;
    const tradeDisruptionPct = Math.round(Math.min(72, Math.max(0, policyDays / 45 * 54 * cargoRelief)));
    let summary = "";
    if (policyDays === 0) {
      summary = "Open port maximizes trade and grain flow, but hidden incubating plague will slip into Ragusa unchecked.";
    } else if (policyDays < 18) {
      summary = "Short hold catches early fevers, but slower shipboard rat-flea-crew chains will still breach the harbor.";
    } else if (policyDays <= 33) {
      summary = "Dubrovnik's ~30-day trentino catches most onboard outbreaks while keeping vital grain and spice trade alive.";
    } else if (policyDays <= 42) {
      summary = "Venice's ~40-day quarantine stops nearly all hidden transmission, at the cost of slower supplies and revenue.";
    } else {
      summary = "Extended 45-day hold offers maximum containment, but risks severe supply shortages without Cargo Separation.";
    }
    const projectedIncubating = [];
    const projectedSymptomatic = [];
    const projectedFood = [];
    const projectedTrade = [];
    let inc = state.cityIncubating;
    let sym = state.citySymptomatic;
    let food = state.foodSupply;
    let trade = state.tradeVolume;
    const dailyLeak = (1 - catchRate) * avgOriginRisk * 5.2;
    const targetTrade = Math.max(22, 92 - tradeDisruptionPct * 1.05);
    const dailyFoodDelta = (targetTrade - 56) * 0.045;
    for (let d = 1; d <= 30; d++) {
      const newSecondary = (sym * 0.045 + inc * 0.025) * (1 - Math.min(0.65, policyDays / 70));
      const becameSym = inc * 0.17;
      const resolved = sym * 0.14;
      inc = Math.max(0, inc + dailyLeak + newSecondary - becameSym);
      sym = Math.max(0, sym + becameSym - resolved);
      trade = trade + (targetTrade - trade) * 0.12;
      food = Math.max(5, Math.min(100, food + dailyFoodDelta));
      projectedIncubating.push(Math.round(inc));
      projectedSymptomatic.push(Math.round(sym));
      projectedFood.push(Math.round(food));
      projectedTrade.push(Math.round(trade));
    }
    return {
      policyDays,
      outbreakRiskPct,
      tradeDisruptionPct,
      summary,
      projectedIncubating,
      projectedSymptomatic,
      projectedFood,
      projectedTrade
    };
  }
  var Simulation = class {
    state;
    rng = new Rng(134710);
    callbacks;
    calloutId = 1;
    constructor(callbacks = {}) {
      this.callbacks = callbacks;
      this.state = this.createInitialState("title");
      this.seedInitialShips();
    }
    createInitialState(screen) {
      return {
        screen,
        day: 1,
        dayFraction: 0,
        speed: 1,
        paused: false,
        endlessMode: false,
        campaignTargetDays: 120,
        policyDays: 30,
        autoApplyPolicy: true,
        policyHistorySum: 30,
        policyHistoryCount: 1,
        cityPopulation: 1e4,
        cityIncubating: 0,
        citySymptomatic: 0,
        cityRecovered: 0,
        cityDeaths: 0,
        peakSymptomatic: 0,
        foodSupply: 86,
        treasury: 1200,
        tradeVolume: 74,
        reputation: 82,
        shipsCleared: 0,
        shipsQuarantined: 0,
        shipsTurnedAway: 0,
        outbreaksCaughtInHold: 0,
        outbreaksLeaked: 0,
        nextShipId: 1,
        ships: [],
        selectedShipId: null,
        spawnCooldownDays: 2.2,
        history: [
          {
            day: 1,
            cityIncubating: 0,
            citySymptomatic: 0,
            cityDeaths: 0,
            foodSupply: 86,
            tradeVolume: 74,
            treasury: 1200,
            policyDays: 30
          }
        ],
        callouts: [],
        unlockedWorkflows: [],
        unlockedConcepts: [],
        pendingConceptQueue: [],
        activeConcept: null,
        tutorialActive: false,
        tutorialStep: 0,
        endReason: "",
        score: 0
      };
    }
    reset(startTutorial = true) {
      this.rng = new Rng(134710 + Math.floor(Math.random() * 999));
      this.state = this.createInitialState("playing");
      this.state.tutorialActive = startTutorial;
      this.state.tutorialStep = 0;
      this.state.paused = startTutorial;
      this.seedInitialShips();
    }
    seedInitialShips() {
      const initialSpecs = [
        { origin: "venice", progress: 0.72, infected: false, cargo: "Grain" },
        { origin: "constantinople", progress: 0.45, infected: true, cargo: "Spices" },
        { origin: "alexandria", progress: 0.25, infected: false, cargo: "Silk & Cloth" }
      ];
      for (const spec of initialSpecs) {
        const ship = this.createShip(spec.origin, spec.infected, spec.cargo);
        ship.voyageProgress = spec.progress;
        this.state.ships.push(ship);
      }
    }
    createShip(origin, forceInfected, forceCargo) {
      const port = PORTS[origin];
      const risk = getPortCurrentRisk(origin, this.state.day);
      const isInfected = forceInfected !== void 0 ? forceInfected : this.rng.next() < risk;
      const cargo = forceCargo ?? this.rng.pick(port.preferredCargos);
      const profile = CARGO_PROFILES[cargo];
      let trueState = "healthy";
      let daysUntilSymptoms = 999;
      let billOfHealth = "Clean";
      if (isInfected) {
        const roll = this.rng.next();
        if (roll < 0.22) {
          trueState = "symptomatic";
          daysUntilSymptoms = 0;
        } else if (roll < 0.85) {
          trueState = "incubating";
          daysUntilSymptoms = Math.round(this.rng.range(4, 27));
        } else {
          trueState = "incubating";
          daysUntilSymptoms = Math.round(this.rng.range(29, 38));
        }
        if (risk > 0.55 && this.rng.next() < 0.55) {
          billOfHealth = "Plague Reported";
        } else if (this.rng.next() < 0.5) {
          billOfHealth = "Suspect";
        } else {
          billOfHealth = "Unverified";
        }
      } else {
        if (risk > 0.5 && this.rng.next() < 0.35) {
          billOfHealth = "Unverified";
        } else {
          billOfHealth = "Clean";
        }
      }
      const id = this.state.nextShipId++;
      const name = SHIP_NAMES[(id - 1) % SHIP_NAMES.length];
      const slot = this.findFreeAnchorSlot();
      return {
        id,
        name,
        origin,
        cargo,
        cargoValue: Math.round(profile.value * this.rng.range(0.9, 1.15)),
        foodBonus: profile.food,
        crewCount: Math.round(this.rng.range(16, 36)),
        billOfHealth,
        status: "sailing",
        voyageProgress: 0,
        voyageDurationDays: port.voyageDays,
        trueState,
        daysUntilSymptoms,
        daysHeld: 0,
        targetHoldDays: this.state.policyDays,
        inspected: false,
        symptomsDetected: false,
        cargoUnloaded: false,
        anchorSlot: slot,
        departTimer: 0
      };
    }
    findFreeAnchorSlot() {
      const used = new Set(
        this.state.ships.filter((s) => s.status === "arrived" || s.status === "quarantine").map((s) => s.anchorSlot)
      );
      for (let i = 0; i < 16; i++) {
        if (!used.has(i)) return i;
      }
      return 0;
    }
    setPolicyDays(days) {
      const clamped = Math.max(0, Math.min(45, Math.round(days)));
      this.state.policyDays = clamped;
      if (clamped === 30) {
        this.triggerConcept("trentino");
      } else if (clamped === 40) {
        this.triggerConcept("quarantine");
      }
    }
    triggerConcept(id) {
      if (this.state.unlockedConcepts.includes(id)) return;
      this.state.unlockedConcepts.push(id);
      if (this.state.screen !== "playing") return;
      if (this.state.tutorialActive || this.state.activeConcept !== null) {
        if (!this.state.pendingConceptQueue.includes(id)) {
          this.state.pendingConceptQueue.push(id);
        }
        return;
      }
      this.state.activeConcept = id;
      this.callbacks.onConceptTriggered?.(id);
    }
    dismissActiveConcept() {
      this.state.activeConcept = null;
      if (!this.state.tutorialActive && this.state.pendingConceptQueue.length > 0) {
        const next = this.state.pendingConceptQueue.shift();
        this.state.activeConcept = next;
        this.callbacks.onConceptTriggered?.(next);
      }
    }
    flushPendingConcept() {
      if (!this.state.tutorialActive && this.state.activeConcept === null && this.state.pendingConceptQueue.length > 0) {
        const next = this.state.pendingConceptQueue.shift();
        this.state.activeConcept = next;
        this.callbacks.onConceptTriggered?.(next);
      }
    }
    addCallout(u, v, text, color) {
      this.state.callouts.push({
        id: this.calloutId++,
        u,
        v,
        text,
        color,
        life: 0,
        maxLife: 2.2
      });
    }
    // --- Player Ship Actions ---
    inspectShip(shipId) {
      const ship = this.state.ships.find((s) => s.id === shipId);
      if (!ship) return;
      ship.inspected = true;
      this.triggerConcept("bill_of_health");
      if (this.state.unlockedWorkflows.includes("symptom_screening") && ship.trueState === "symptomatic") {
        ship.symptomsDetected = true;
        const pos = getShipMapPos(ship);
        this.addCallout(pos.u, pos.v, "Fever Detected!", "#9e2a2b");
        this.callbacks.onInfectionDetected?.(ship);
      } else {
        this.callbacks.onActionFeedback?.();
      }
    }
    holdShipInQuarantine(shipId, holdDays) {
      const ship = this.state.ships.find((s) => s.id === shipId);
      if (!ship || ship.status !== "arrived" && ship.status !== "quarantine") return;
      ship.status = "quarantine";
      ship.targetHoldDays = Math.max(1, holdDays ?? Math.max(10, this.state.policyDays));
      this.state.shipsQuarantined++;
      const pos = getShipMapPos(ship);
      this.addCallout(pos.u, pos.v, `Held ${ship.targetHoldDays}d`, "#b86b14");
      this.triggerConcept("incubation_period");
      this.callbacks.onActionFeedback?.();
    }
    unloadCargoOnly(shipId) {
      const ship = this.state.ships.find((s) => s.id === shipId);
      if (!ship || ship.cargoUnloaded || !this.state.unlockedWorkflows.includes("cargo_separation")) return;
      if (ship.status !== "quarantine" && ship.status !== "arrived") return;
      ship.cargoUnloaded = true;
      const partialDucats = Math.round(ship.cargoValue * 0.8);
      this.state.treasury += partialDucats;
      this.state.foodSupply = Math.min(100, this.state.foodSupply + ship.foodBonus * 0.85);
      this.state.tradeVolume = Math.min(100, this.state.tradeVolume + 8);
      const pos = getShipMapPos(ship);
      this.addCallout(pos.u, pos.v, `Cargo +${partialDucats}d`, "#1f5c6e");
      this.callbacks.onActionFeedback?.();
    }
    clearShipToDock(shipId) {
      const ship = this.state.ships.find((s) => s.id === shipId);
      if (!ship || ship.status !== "arrived" && ship.status !== "quarantine") return;
      ship.status = "cleared";
      ship.departTimer = 0;
      this.state.shipsCleared++;
      if (!ship.cargoUnloaded) {
        this.state.treasury += ship.cargoValue;
        this.state.foodSupply = Math.min(100, this.state.foodSupply + ship.foodBonus);
        this.state.tradeVolume = Math.min(100, this.state.tradeVolume + 11);
        ship.cargoUnloaded = true;
      }
      this.state.reputation = Math.min(100, this.state.reputation + 2);
      const pos = getShipMapPos(ship);
      if (ship.trueState === "incubating" || ship.trueState === "symptomatic") {
        const seeded = ship.trueState === "symptomatic" ? 28 : 16;
        this.state.cityIncubating += seeded;
        this.state.outbreaksLeaked++;
        this.addCallout(pos.u, pos.v, "Hidden Plague Entered!", "#9e2a2b");
        this.triggerConcept("asymptomatic");
        this.callbacks.onOutbreakInCity?.();
      } else {
        this.addCallout(pos.u, pos.v, `+${ship.cargoValue} Ducats`, "#2a6847");
        this.callbacks.onActionFeedback?.();
      }
      if (this.state.selectedShipId === shipId) {
        this.state.selectedShipId = null;
      }
    }
    turnAwayShip(shipId) {
      const ship = this.state.ships.find((s) => s.id === shipId);
      if (!ship || ship.status !== "arrived" && ship.status !== "quarantine") return;
      ship.status = "turned_away";
      ship.departTimer = 0;
      this.state.shipsTurnedAway++;
      this.state.reputation = Math.max(0, this.state.reputation - (ship.symptomsDetected ? 1 : 6));
      this.state.tradeVolume = Math.max(10, this.state.tradeVolume - 6);
      const pos = getShipMapPos(ship);
      if (ship.symptomsDetected || ship.trueState !== "healthy") {
        this.addCallout(pos.u, pos.v, "Outbreak Blocked!", "#2a6847");
      } else {
        this.addCallout(pos.u, pos.v, "Turned Away", "#5c4631");
        this.triggerConcept("trade_disruption");
      }
      this.callbacks.onActionFeedback?.();
      if (this.state.selectedShipId === shipId) {
        this.state.selectedShipId = null;
      }
    }
    /** Advance simulation by dt real seconds */
    step(dtSeconds) {
      for (const c of this.state.callouts) {
        c.life += dtSeconds;
      }
      this.state.callouts = this.state.callouts.filter((c) => c.life < c.maxLife);
      if (this.state.screen === "title") {
        for (const ship of this.state.ships) {
          ship.voyageProgress += dtSeconds * 0.025;
          if (ship.voyageProgress >= 0.96) {
            ship.voyageProgress = 0.05;
          }
        }
        return;
      }
      if (this.state.screen !== "playing") return;
      if (this.state.paused || this.state.tutorialActive || this.state.activeConcept !== null) return;
      const daysDelta = dtSeconds * 1.6 * this.state.speed;
      for (const ship of this.state.ships) {
        if (ship.status === "cleared" || ship.status === "turned_away") {
          ship.departTimer += dtSeconds;
        }
      }
      this.state.ships = this.state.ships.filter(
        (s) => !((s.status === "cleared" || s.status === "turned_away") && s.departTimer >= 1.8)
      );
      for (const ship of this.state.ships) {
        if (ship.status === "sailing") {
          ship.voyageProgress += daysDelta / Math.max(3, ship.voyageDurationDays);
          if (ship.voyageProgress >= 1) {
            ship.voyageProgress = 1;
            this.handleShipArrival(ship);
          }
        }
      }
      this.state.spawnCooldownDays -= daysDelta;
      if (this.state.spawnCooldownDays <= 0 && this.state.ships.length < 11) {
        const origin = this.rng.pick(ORIGIN_PORTS);
        const ship = this.createShip(origin);
        this.state.ships.push(ship);
        this.state.spawnCooldownDays = this.rng.range(3.6, 5.4);
      }
      this.state.dayFraction += daysDelta;
      while (this.state.dayFraction >= 1) {
        this.state.dayFraction -= 1;
        this.advanceOneDay();
        if (this.state.screen !== "playing") break;
      }
    }
    handleShipArrival(ship) {
      ship.status = "arrived";
      ship.anchorSlot = this.findFreeAnchorSlot();
      ship.targetHoldDays = this.state.policyDays;
      this.callbacks.onShipArrived?.(ship);
      this.triggerConcept("bill_of_health");
      if (this.state.unlockedWorkflows.includes("symptom_screening") && ship.trueState === "symptomatic") {
        ship.symptomsDetected = true;
        ship.inspected = true;
        const pos = getShipMapPos(ship);
        this.addCallout(pos.u, pos.v, "Symptomatic Crew!", "#9e2a2b");
        this.callbacks.onInfectionDetected?.(ship);
      }
      if (this.state.autoApplyPolicy) {
        if (ship.symptomsDetected) {
          ship.status = "quarantine";
          ship.targetHoldDays = Math.max(30, this.state.policyDays);
        } else if (this.state.policyDays === 0) {
          this.clearShipToDock(ship.id);
        } else {
          ship.status = "quarantine";
          ship.targetHoldDays = this.state.policyDays;
          this.state.shipsQuarantined++;
        }
      }
    }
    advanceOneDay() {
      this.state.day += 1;
      this.state.policyHistorySum += this.state.policyDays;
      this.state.policyHistoryCount += 1;
      this.checkWorkflowUnlocks();
      for (const ship of this.state.ships) {
        if (ship.status === "quarantine") {
          ship.daysHeld += 1;
          if (ship.trueState === "incubating") {
            ship.daysUntilSymptoms -= 1;
            if (ship.daysUntilSymptoms <= 0) {
              ship.trueState = "symptomatic";
              ship.symptomsDetected = true;
              this.state.outbreaksCaughtInHold++;
              const pos = getShipMapPos(ship);
              this.addCallout(pos.u, pos.v, "Outbreak Caught in Hold!", "#9e2a2b");
              this.triggerConcept("incubation_period");
              this.callbacks.onInfectionDetected?.(ship);
            }
          }
          if (ship.daysHeld >= ship.targetHoldDays) {
            if (ship.symptomsDetected) {
              if (this.state.autoApplyPolicy && ship.daysHeld >= ship.targetHoldDays + 2) {
                this.turnAwayShip(ship.id);
              }
            } else if (this.state.autoApplyPolicy) {
              this.clearShipToDock(ship.id);
            }
          }
        }
      }
      const prevSym = this.state.citySymptomatic;
      const newSecondary = this.state.citySymptomatic * 0.055 + this.state.cityIncubating * 0.015;
      const becomingSymptomatic = this.state.cityIncubating * 0.19;
      const dailyResolved = this.state.citySymptomatic * 0.14;
      const dailyDeaths = dailyResolved * 0.38;
      const dailyRecovered = dailyResolved - dailyDeaths;
      this.state.cityIncubating = Math.max(0, this.state.cityIncubating + newSecondary - becomingSymptomatic);
      this.state.citySymptomatic = Math.max(0, this.state.citySymptomatic + becomingSymptomatic - dailyResolved);
      this.state.cityDeaths += dailyDeaths;
      this.state.cityRecovered += dailyRecovered;
      if (this.state.cityIncubating < 0.4) this.state.cityIncubating = 0;
      if (this.state.citySymptomatic < 0.4) this.state.citySymptomatic = 0;
      if (this.state.citySymptomatic > this.state.peakSymptomatic) {
        this.state.peakSymptomatic = Math.round(this.state.citySymptomatic);
      }
      if (prevSym < 15 && this.state.citySymptomatic >= 15) {
        this.triggerConcept("asymptomatic");
      }
      const heldCount = this.state.ships.filter((s) => s.status === "quarantine").length;
      this.state.foodSupply = Math.max(0, Math.min(100, this.state.foodSupply - 1.38));
      const upkeep = 14 + heldCount * 3;
      this.state.treasury = Math.max(0, this.state.treasury - upkeep);
      this.state.tradeVolume = Math.max(8, this.state.tradeVolume - 1.35);
      if (this.state.foodSupply < 52) {
        this.triggerConcept("trade_disruption");
      }
      const healthScore = Math.max(0, 1e3 - Math.round(this.state.cityDeaths * 2.5 + this.state.citySymptomatic * 1.5));
      const economyScore = Math.round(this.state.foodSupply * 4 + Math.min(600, this.state.treasury * 0.25));
      const catchBonus = this.state.outbreaksCaughtInHold * 75;
      this.state.score = Math.max(0, healthScore + economyScore + catchBonus);
      this.state.history.push({
        day: this.state.day,
        cityIncubating: Math.round(this.state.cityIncubating),
        citySymptomatic: Math.round(this.state.citySymptomatic),
        cityDeaths: Math.round(this.state.cityDeaths),
        foodSupply: Math.round(this.state.foodSupply),
        tradeVolume: Math.round(this.state.tradeVolume),
        treasury: Math.round(this.state.treasury),
        policyDays: this.state.policyDays
      });
      if (this.state.history.length > 180) {
        this.state.history.shift();
      }
      const totalCasualties = this.state.cityDeaths + this.state.citySymptomatic;
      if (totalCasualties >= 2200) {
        this.state.screen = "gameover";
        this.state.endReason = "Plague overwhelmed Ragusa. Too many hidden incubating carriers entered the harbor before symptoms could appear.";
        return;
      }
      if (this.state.foodSupply <= 0) {
        this.state.screen = "gameover";
        this.state.endReason = "Ragusa ran out of vital grain and food supplies! Excessive trade disruption starved the city.";
        return;
      }
      if (!this.state.endlessMode && this.state.day >= this.state.campaignTargetDays) {
        this.state.screen = "victory";
        this.state.endReason = "You guided Ragusa safely through the 120-day 1347\u20131348 plague wave, balancing public health with maritime survival!";
      }
    }
    checkWorkflowUnlocks() {
      const unlocks = [
        { day: 15, id: "origin_alerts" },
        { day: 35, id: "symptom_screening" },
        { day: 60, id: "cargo_separation" }
      ];
      for (const u of unlocks) {
        if (this.state.day >= u.day && !this.state.unlockedWorkflows.includes(u.id)) {
          this.state.unlockedWorkflows.push(u.id);
          this.callbacks.onWorkflowUnlocked?.(u.id);
          this.triggerConcept(u.id);
        }
      }
    }
  };

  // src/mapRenderer.ts
  var MapRenderer = class {
    canvas;
    ctx;
    mapImg = new Image();
    shipImg = new Image();
    mapLoaded = false;
    shipLoaded = false;
    rect = { x: 0, y: 0, w: 1, h: 1 };
    time = 0;
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not initialize 2D map context");
      this.ctx = ctx;
      this.mapImg.src = "assets/backgrounds/mediterranean_map.png";
      this.mapImg.onload = () => {
        this.mapLoaded = true;
      };
      this.shipImg.src = "assets/sprites/merchant_ship.png";
      this.shipImg.onload = () => {
        this.shipLoaded = true;
      };
    }
    resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const imgAspect = 2;
      const viewAspect = w / h;
      if (viewAspect > imgAspect) {
        const drawW = w;
        const drawH = w / imgAspect;
        this.rect = { x: 0, y: (h - drawH) * 0.42, w: drawW, h: drawH };
      } else {
        const drawH = h;
        const drawW = h * imgAspect;
        this.rect = { x: (w - drawW) * 0.52, y: 0, w: drawW, h: drawH };
      }
    }
    uvToCanvas(u, v) {
      return {
        x: this.rect.x + u * this.rect.w,
        y: this.rect.y + v * this.rect.h
      };
    }
    /** Hit-test click/tap in canvas CSS pixels against ships */
    pickShipAt(cssX, cssY, ships) {
      let best = null;
      let bestDist = 32;
      for (const ship of ships) {
        if (ship.status === "cleared" || ship.status === "turned_away") continue;
        const uv = getShipMapPos(ship);
        const pt = this.uvToCanvas(uv.u, uv.v);
        const d = Math.hypot(cssX - pt.x, cssY - pt.y);
        if (d < bestDist) {
          bestDist = d;
          best = ship;
        }
      }
      return best;
    }
    render(state, dtSeconds) {
      this.time += dtSeconds;
      const ctx = this.ctx;
      const w = this.canvas.clientWidth;
      const h = this.canvas.clientHeight;
      if (w <= 0 || h <= 0) return;
      ctx.clearRect(0, 0, w, h);
      if (this.mapLoaded) {
        ctx.drawImage(this.mapImg, this.rect.x, this.rect.y, this.rect.w, this.rect.h);
      } else {
        ctx.fillStyle = "#5c7a82";
        ctx.fillRect(0, 0, w, h);
      }
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.35, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(34, 22, 12, 0.28)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
      const hasRiskAlerts = state.unlockedWorkflows.includes("origin_alerts");
      ctx.save();
      for (const portId of ORIGIN_PORTS) {
        const port = PORTS[portId];
        const risk = getPortCurrentRisk(portId, state.day);
        ctx.beginPath();
        port.routeToRagusa.forEach((pt, idx) => {
          const c = this.uvToCanvas(pt.u, pt.v);
          if (idx === 0) ctx.moveTo(c.x, c.y);
          else ctx.lineTo(c.x, c.y);
        });
        if (hasRiskAlerts && risk >= 0.52) {
          ctx.strokeStyle = "rgba(176, 44, 45, 0.78)";
          ctx.lineWidth = 2.6;
        } else if (hasRiskAlerts && risk >= 0.34) {
          ctx.strokeStyle = "rgba(196, 122, 24, 0.72)";
          ctx.lineWidth = 2.2;
        } else {
          ctx.strokeStyle = "rgba(44, 31, 20, 0.42)";
          ctx.lineWidth = 1.8;
        }
        ctx.setLineDash([7, 6]);
        ctx.lineDashOffset = -this.time * 14;
        ctx.stroke();
      }
      ctx.restore();
      const laz = this.uvToCanvas(LAZARETTO_POS.u, LAZARETTO_POS.v);
      ctx.save();
      ctx.beginPath();
      ctx.arc(laz.x, laz.y, 24 + Math.sin(this.time * 2) * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(201, 123, 30, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "rgba(184, 107, 20, 0.75)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
      for (const portId of ORIGIN_PORTS) {
        const port = PORTS[portId];
        const pt = this.uvToCanvas(port.pos.u, port.pos.v);
        const risk = getPortCurrentRisk(portId, state.day);
        let pinColor = "#2a5f70";
        if (hasRiskAlerts) {
          pinColor = risk >= 0.52 ? "#a6292a" : risk >= 0.34 ? "#c47b19" : "#2d6a4f";
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = pinColor;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#fbf3e0";
        ctx.stroke();
        this.drawPortLabel(pt.x, pt.y - 11, port.name, hasRiskAlerts && risk >= 0.52 ? "#9e2a2b" : "#2a1d12");
      }
      const rag = this.uvToCanvas(RAGUSA_POS.u, RAGUSA_POS.v);
      const pulse = 10 + Math.sin(this.time * 3.2) * 3;
      ctx.beginPath();
      ctx.arc(rag.x, rag.y, pulse, 0, Math.PI * 2);
      ctx.fillStyle = state.citySymptomatic > 20 ? "rgba(168, 40, 41, 0.28)" : "rgba(194, 142, 44, 0.28)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rag.x, rag.y, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = state.citySymptomatic > 20 ? "#9e2a2b" : "#b88324";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#fff8e8";
      ctx.stroke();
      this.drawPortLabel(rag.x + 6, rag.y - 14, "RAGUSA (Dubrovnik)", "#7a1f20", true);
      for (const ship of state.ships) {
        this.drawShip(ship, ship.id === state.selectedShipId);
      }
      for (const c of state.callouts) {
        const pt = this.uvToCanvas(c.u, c.v);
        const t = c.life / c.maxLife;
        const alpha = t < 0.7 ? 1 : Math.max(0, 1 - (t - 0.7) / 0.3);
        const yOff = -22 - t * 24;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "700 12.5px Spectral, Georgia, serif";
        const tw = ctx.measureText(c.text).width;
        ctx.fillStyle = "rgba(250, 243, 227, 0.94)";
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 1.5;
        this.roundRect(pt.x - tw / 2 - 7, pt.y + yOff - 11, tw + 14, 20, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = c.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(c.text, pt.x, pt.y + yOff - 1);
        ctx.restore();
      }
    }
    drawShip(ship, selected) {
      const ctx = this.ctx;
      const uv = getShipMapPos(ship);
      const pt = this.uvToCanvas(uv.u, uv.v);
      const bob = Math.sin(this.time * 2.8 + ship.id * 1.7) * 2;
      let ringColor = "#1f5c6e";
      if (ship.symptomsDetected) ringColor = "#b52829";
      else if (ship.status === "quarantine") ringColor = "#c97b1e";
      else if (ship.status === "cleared") ringColor = "#2a6847";
      else if (ship.status === "turned_away") ringColor = "#6b5b4b";
      ctx.save();
      if (ship.status === "cleared" || ship.status === "turned_away") {
        ctx.globalAlpha = Math.max(0.15, 1 - ship.departTimer / 1.8);
      }
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + bob, selected ? 20 : 15, 0, Math.PI * 2);
      ctx.fillStyle = selected ? "rgba(255, 248, 232, 0.92)" : "rgba(250, 242, 224, 0.78)";
      ctx.fill();
      ctx.lineWidth = selected ? 3 : 2;
      ctx.strokeStyle = ringColor;
      ctx.stroke();
      const size = selected ? 34 : 28;
      if (this.shipLoaded) {
        ctx.drawImage(this.shipImg, pt.x - size / 2, pt.y + bob - size / 2 - 1, size, size);
      } else {
        ctx.fillStyle = "#6c4928";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y + bob, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      if (ship.status === "quarantine" || ship.symptomsDetected) {
        const label = ship.symptomsDetected ? "!" : `${ship.daysHeld}d`;
        ctx.font = "700 10.5px Spectral, Georgia, serif";
        const bw = Math.max(18, ctx.measureText(label).width + 8);
        ctx.fillStyle = ship.symptomsDetected ? "#9e2a2b" : "#b86b14";
        this.roundRect(pt.x + 8, pt.y + bob - 19, bw, 15, 7);
        ctx.fill();
        ctx.fillStyle = "#fffaf0";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, pt.x + 8 + bw / 2, pt.y + bob - 11.5);
      }
      ctx.restore();
    }
    drawPortLabel(x, y, text, color, bold = false) {
      const ctx = this.ctx;
      ctx.save();
      ctx.font = `${bold ? "700 12.5px" : "700 11.5px"} Spectral, Georgia, serif`;
      const tw = ctx.measureText(text).width;
      const padX = 6;
      const rx = Math.max(6, Math.min(this.canvas.clientWidth - tw - padX * 2 - 6, x - tw / 2 - padX));
      const ry = Math.max(6, y - 10);
      ctx.fillStyle = "rgba(250, 243, 227, 0.9)";
      ctx.strokeStyle = "rgba(112, 84, 52, 0.55)";
      ctx.lineWidth = 1;
      this.roundRect(rx, ry, tw + padX * 2, 18, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(text, rx + padX, ry + 9.5);
      ctx.restore();
    }
    roundRect(x, y, w, h, r) {
      const ctx = this.ctx;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  };

  // src/ui.ts
  var WORKFLOW_LABELS = {
    origin_alerts: "Origin Risk Alerts",
    symptom_screening: "Crew Screening",
    cargo_separation: "Cargo Separation"
  };
  var DashboardUI = class {
    sim;
    audio;
    onLayoutChange;
    // Cached DOM references
    elDay = document.getElementById("hud-day");
    elCalendar = document.getElementById("hud-calendar");
    elCases = document.getElementById("stat-cases");
    elIncubating = document.getElementById("stat-incubating");
    elFood = document.getElementById("stat-food");
    elTreasury = document.getElementById("stat-treasury");
    elGlossaryCount = document.getElementById("glossary-count");
    elBtnPause = document.getElementById("btn-pause");
    elBtnMute = document.getElementById("btn-mute");
    elSpeedBtns = Array.from(document.querySelectorAll(".speed-btn"));
    // Policy & Forecast
    elPolicyLabel = document.getElementById("policy-days-label");
    elPolicySlider = document.getElementById("policy-slider");
    elSliderVal = document.getElementById("slider-val");
    elChkAutoHold = document.getElementById("chk-auto-hold");
    elPresetBtns = Array.from(document.querySelectorAll(".preset-btn"));
    elFcDays = document.getElementById("fc-days");
    elFcRisk = document.getElementById("fc-risk");
    elFcTrade = document.getElementById("fc-trade");
    elFcSummary = document.getElementById("fc-summary");
    // Workflow strip
    elWfBadges = document.getElementById("wf-badges");
    // Ship Queue & Inspector
    elQueueList = document.getElementById("ship-queue-list");
    elQueueBadge = document.getElementById("queue-badge");
    elQueueCountText = document.getElementById("queue-count-text");
    elInspector = document.getElementById("ship-inspector");
    elInspName = document.getElementById("insp-name");
    elInspMeta = document.getElementById("insp-meta");
    elInspBill = document.getElementById("insp-bill");
    elInspStatus = document.getElementById("insp-status");
    elInspHoldRow = document.getElementById("insp-hold-row");
    elInspHold = document.getElementById("insp-hold");
    elInspScreen = document.getElementById("insp-screen");
    elInspNote = document.getElementById("insp-note");
    elActHoldDays = document.getElementById("act-hold-days");
    elBtnInspect = document.getElementById("btn-act-inspect");
    elBtnHold = document.getElementById("btn-act-hold");
    elBtnCargo = document.getElementById("btn-act-cargo");
    elBtnClear = document.getElementById("btn-act-clear");
    elBtnTurn = document.getElementById("btn-act-turn");
    // Modals
    elTitleOverlay = document.getElementById("title-overlay");
    elTutorialOverlay = document.getElementById("tutorial-overlay");
    elTutStepTag = document.getElementById("tut-step-tag");
    elTutTitle = document.getElementById("tut-title");
    elTutBody = document.getElementById("tut-body");
    elBtnTutNext = document.getElementById("btn-tut-next");
    elConceptModal = document.getElementById("concept-modal");
    elConceptKicker = document.getElementById("concept-kicker");
    elConceptTitle = document.getElementById("concept-title");
    elConceptPlain = document.getElementById("concept-plain");
    elConceptHistory = document.getElementById("concept-history");
    elConceptModern = document.getElementById("concept-modern");
    elGlossaryModal = document.getElementById("glossary-modal");
    elGlossaryList = document.getElementById("glossary-list");
    elEndModal = document.getElementById("end-modal");
    elEndKicker = document.getElementById("end-kicker");
    elEndTitle = document.getElementById("end-title");
    elEndSummary = document.getElementById("end-summary");
    elEndStatsGrid = document.getElementById("end-stats-grid");
    elEndComparison = document.getElementById("end-comparison");
    elBtnEndless = document.getElementById("btn-endless");
    // Mobile Tabs
    elDashTabs = Array.from(document.querySelectorAll(".dash-tab"));
    elDashSections = Array.from(document.querySelectorAll(".dash-section"));
    lastQueueSignature = "";
    lastConceptShown = null;
    lastEndScreenShown = false;
    constructor(sim, audio, onLayoutChange) {
      this.sim = sim;
      this.audio = audio;
      this.onLayoutChange = onLayoutChange;
      this.bindEvents();
      this.updateMuteButton();
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("seal", 0.7);
        this.startNewGame(true);
      });
      this.elBtnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.state.paused = !this.sim.state.paused;
        this.audio.playSfx("parchment", 0.45);
        this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
      });
      for (const btn of this.elSpeedBtns) {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          const spd = Number(btn.dataset.speed);
          this.sim.state.speed = spd;
          this.sim.state.paused = false;
          this.audio.playSfx("parchment", 0.4);
          this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
        });
      }
      this.elBtnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.updateMuteButton();
      });
      for (const btn of this.elPresetBtns) {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          const days = Number(btn.dataset.days);
          this.sim.setPolicyDays(days);
          this.audio.playSfx("seal", 0.55);
          this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
        });
      }
      this.elPolicySlider.addEventListener("input", () => {
        this.audio.unlockAndStartBgm();
        const days = Number(this.elPolicySlider.value);
        this.sim.setPolicyDays(days);
        this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
      });
      this.elChkAutoHold.addEventListener("change", () => {
        this.sim.state.autoApplyPolicy = this.elChkAutoHold.checked;
        this.audio.playSfx("parchment", 0.4);
      });
      document.getElementById("btn-close-insp").addEventListener("click", () => {
        this.sim.state.selectedShipId = null;
        this.audio.playSfx("parchment", 0.35);
        this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
      });
      this.elBtnInspect.addEventListener("click", () => {
        if (this.sim.state.selectedShipId !== null) {
          this.sim.inspectShip(this.sim.state.selectedShipId);
        }
      });
      this.elBtnHold.addEventListener("click", () => {
        if (this.sim.state.selectedShipId !== null) {
          const hold = Math.max(10, this.sim.state.policyDays);
          this.sim.holdShipInQuarantine(this.sim.state.selectedShipId, hold);
        }
      });
      this.elBtnCargo.addEventListener("click", () => {
        if (this.sim.state.selectedShipId !== null) {
          this.sim.unloadCargoOnly(this.sim.state.selectedShipId);
        }
      });
      this.elBtnClear.addEventListener("click", () => {
        if (this.sim.state.selectedShipId !== null) {
          this.sim.clearShipToDock(this.sim.state.selectedShipId);
        }
      });
      this.elBtnTurn.addEventListener("click", () => {
        if (this.sim.state.selectedShipId !== null) {
          this.sim.turnAwayShip(this.sim.state.selectedShipId);
        }
      });
      document.getElementById("btn-tut-skip").addEventListener("click", () => {
        this.finishTutorial();
      });
      this.elBtnTutNext.addEventListener("click", () => {
        this.audio.playSfx("parchment", 0.45);
        if (this.sim.state.tutorialStep < TUTORIAL_STEPS.length - 1) {
          this.sim.state.tutorialStep += 1;
          this.renderTutorial();
        } else {
          this.finishTutorial();
        }
      });
      document.getElementById("btn-concept-ok").addEventListener("click", () => {
        this.audio.playSfx("parchment", 0.45);
        this.sim.dismissActiveConcept();
        this.lastConceptShown = null;
        this.elConceptModal.classList.add("hidden");
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("parchment", 0.5);
        this.openGlossary();
      });
      document.getElementById("btn-close-glossary").addEventListener("click", () => {
        this.audio.playSfx("parchment", 0.4);
        this.elGlossaryModal.classList.add("hidden");
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.audio.playSfx("seal", 0.65);
        this.lastEndScreenShown = false;
        this.elEndModal.classList.add("hidden");
        this.startNewGame(false);
      });
      this.elBtnEndless.addEventListener("click", () => {
        this.audio.playSfx("seal", 0.6);
        this.sim.state.endlessMode = true;
        this.sim.state.screen = "playing";
        this.lastEndScreenShown = false;
        this.elEndModal.classList.add("hidden");
      });
      for (const tab of this.elDashTabs) {
        tab.addEventListener("click", () => {
          const target = tab.dataset.tab;
          for (const t of this.elDashTabs) t.classList.toggle("active", t === tab);
          for (const sec of this.elDashSections) {
            sec.classList.toggle("active-tab", sec.dataset.section === target);
          }
          this.audio.playSfx("parchment", 0.35);
          this.onLayoutChange();
        });
      }
      window.addEventListener("keydown", (e) => {
        if (this.sim.state.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          this.sim.state.paused = !this.sim.state.paused;
        } else if (e.key === "1") {
          this.sim.state.speed = 1;
          this.sim.state.paused = false;
        } else if (e.key === "2") {
          this.sim.state.speed = 2;
          this.sim.state.paused = false;
        } else if (e.key === "3" || e.key === "4") {
          this.sim.state.speed = 4;
          this.sim.state.paused = false;
        } else if (e.key.toLowerCase() === "g") {
          if (this.elGlossaryModal.classList.contains("hidden")) this.openGlossary();
          else this.elGlossaryModal.classList.add("hidden");
        } else if (e.key.toLowerCase() === "m") {
          this.audio.toggleMute();
          this.updateMuteButton();
        } else if (e.key === "Escape") {
          this.elGlossaryModal.classList.add("hidden");
          this.sim.state.selectedShipId = null;
        }
      });
    }
    startNewGame(withTutorial) {
      this.sim.reset(withTutorial);
      document.getElementById("app")?.classList.remove("on-title");
      this.elTitleOverlay.classList.add("hidden");
      this.elEndModal.classList.add("hidden");
      this.elConceptModal.classList.add("hidden");
      this.lastConceptShown = null;
      this.lastEndScreenShown = false;
      this.lastQueueSignature = "";
      if (withTutorial) {
        this.renderTutorial();
      } else {
        this.clearTutorialHighlights();
        this.elTutorialOverlay.classList.add("hidden");
      }
      this.onLayoutChange();
    }
    renderTutorial() {
      const step = TUTORIAL_STEPS[this.sim.state.tutorialStep];
      if (!step) {
        this.finishTutorial();
        return;
      }
      this.clearTutorialHighlights();
      this.elTutorialOverlay.classList.remove("hidden");
      this.elTutStepTag.textContent = `Step ${this.sim.state.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
      this.elTutTitle.textContent = step.title;
      this.elTutBody.textContent = step.body;
      this.elBtnTutNext.textContent = this.sim.state.tutorialStep === TUTORIAL_STEPS.length - 1 ? "Start Governing" : "Next";
      if (step.highlightSelector) {
        const target = document.querySelector(step.highlightSelector);
        if (target) target.classList.add("tut-highlight");
      }
    }
    clearTutorialHighlights() {
      document.querySelectorAll(".tut-highlight").forEach((el) => el.classList.remove("tut-highlight"));
    }
    finishTutorial() {
      this.clearTutorialHighlights();
      this.sim.state.tutorialActive = false;
      this.sim.state.paused = false;
      this.elTutorialOverlay.classList.add("hidden");
      this.audio.playSfx("seal", 0.55);
      this.sim.flushPendingConcept();
    }
    dismissAllOverlays() {
      this.clearTutorialHighlights();
      this.sim.state.tutorialActive = false;
      this.sim.state.activeConcept = null;
      this.sim.state.pendingConceptQueue = [];
      this.sim.state.paused = false;
      this.elTutorialOverlay.classList.add("hidden");
      this.elConceptModal.classList.add("hidden");
      this.elGlossaryModal.classList.add("hidden");
    }
    openGlossary() {
      const unlocked = this.sim.state.unlockedConcepts;
      const allIds = Object.keys(GLOSSARY);
      this.elGlossaryList.innerHTML = "";
      for (const id of allIds) {
        const entry = GLOSSARY[id];
        const isUnlocked = unlocked.includes(id);
        const card = document.createElement("div");
        card.className = "glossary-entry";
        card.innerHTML = isUnlocked ? `<h4>${entry.title}</h4>
           <p>${entry.plain}</p>
           <div class="glossary-modern"><strong>Modern link:</strong> ${entry.modern}</div>` : `<h4>${entry.title} <span class="muted-text">(Locked \u2014 keep governing to discover)</span></h4>
           <p class="muted-text">${entry.kicker}</p>`;
        this.elGlossaryList.appendChild(card);
      }
      this.elGlossaryModal.classList.remove("hidden");
    }
    updateMuteButton() {
      this.elBtnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
    }
    syncUI(forecast) {
      const st = this.sim.state;
      this.elDay.textContent = `Day ${st.day}`;
      this.elCalendar.textContent = formatCalendarDate(st.day);
      this.elCases.textContent = String(Math.round(st.citySymptomatic));
      this.elIncubating.textContent = String(Math.round(st.cityIncubating));
      this.elFood.textContent = `${Math.round(st.foodSupply)}%`;
      this.elTreasury.textContent = Math.round(st.treasury).toLocaleString("en-US");
      this.elGlossaryCount.textContent = String(st.unlockedConcepts.length);
      this.elBtnPause.textContent = st.paused ? "\u25B6" : "\u23F8";
      for (const btn of this.elSpeedBtns) {
        btn.classList.toggle("active", !st.paused && Number(btn.dataset.speed) === st.speed);
      }
      this.elPolicyLabel.textContent = `${st.policyDays} Days`;
      this.elPolicySlider.value = String(st.policyDays);
      this.elSliderVal.textContent = `${st.policyDays}d`;
      this.elChkAutoHold.checked = st.autoApplyPolicy;
      for (const btn of this.elPresetBtns) {
        btn.classList.toggle("active", Number(btn.dataset.days) === st.policyDays);
      }
      this.elFcDays.textContent = String(forecast.policyDays);
      const riskTier = forecast.outbreakRiskPct >= 50 ? "High" : forecast.outbreakRiskPct >= 22 ? "Moderate" : "Low";
      this.elFcRisk.textContent = `${riskTier} (${forecast.outbreakRiskPct}%)`;
      this.elFcRisk.className = `fc-val ${forecast.outbreakRiskPct >= 50 ? "risk-high" : forecast.outbreakRiskPct >= 22 ? "risk-med" : "risk-low"}`;
      const tradeTier = forecast.tradeDisruptionPct >= 40 ? "Heavy" : forecast.tradeDisruptionPct >= 18 ? "Moderate" : "Minimal";
      this.elFcTrade.textContent = `${tradeTier} (-${forecast.tradeDisruptionPct}%)`;
      this.elFcTrade.className = `fc-val ${forecast.tradeDisruptionPct >= 40 ? "trade-high" : forecast.tradeDisruptionPct >= 18 ? "trade-med" : "trade-low"}`;
      this.elFcSummary.textContent = forecast.summary;
      if (st.unlockedWorkflows.length === 0) {
        this.elWfBadges.innerHTML = `<span class="wf-pill">Bill of Health</span>`;
      } else {
        this.elWfBadges.innerHTML = `<span class="wf-pill">Bill of Health</span>` + st.unlockedWorkflows.map((w) => `<span class="wf-pill">${WORKFLOW_LABELS[w]}</span>`).join("");
      }
      const activeShips = st.ships.filter((s) => s.status === "arrived" || s.status === "quarantine" || s.status === "sailing");
      const portShips = st.ships.filter((s) => s.status === "arrived" || s.status === "quarantine");
      this.elQueueBadge.textContent = String(portShips.length);
      this.elQueueCountText.textContent = `${portShips.length} in harbor \u2022 ${activeShips.length - portShips.length} at sea`;
      const sig = activeShips.map((s) => `${s.id}:${s.status}:${s.daysHeld}:${s.symptomsDetected}:${s.id === st.selectedShipId}`).join("|");
      if (sig !== this.lastQueueSignature) {
        this.lastQueueSignature = sig;
        this.renderQueue(activeShips);
      }
      const selected = st.selectedShipId !== null ? st.ships.find((s) => s.id === st.selectedShipId) ?? null : null;
      if (selected && selected.status !== "cleared" && selected.status !== "turned_away") {
        this.renderInspector(selected);
      } else {
        this.elInspector.classList.add("hidden");
      }
      if (st.activeConcept && st.activeConcept !== this.lastConceptShown) {
        this.lastConceptShown = st.activeConcept;
        const entry = GLOSSARY[st.activeConcept];
        this.elConceptKicker.textContent = entry.kicker;
        this.elConceptTitle.textContent = entry.title;
        this.elConceptPlain.textContent = entry.plain;
        this.elConceptHistory.textContent = entry.history;
        this.elConceptModern.textContent = entry.modern;
        this.elConceptModal.classList.remove("hidden");
      }
      if ((st.screen === "victory" || st.screen === "gameover") && !this.lastEndScreenShown) {
        this.lastEndScreenShown = true;
        this.renderEndReport();
      }
    }
    renderQueue(ships) {
      if (ships.length === 0) {
        this.elQueueList.innerHTML = `<div class="empty-queue">Watch the Adriatic lanes \u2014 merchant cogs are approaching Ragusa.</div>`;
        return;
      }
      const order = { arrived: 1, quarantine: 2, sailing: 3 };
      const sorted = [...ships].sort((a, b) => {
        if (a.symptomsDetected !== b.symptomsDetected) return a.symptomsDetected ? -1 : 1;
        return (order[a.status] ?? 9) - (order[b.status] ?? 9);
      });
      this.elQueueList.innerHTML = "";
      for (const ship of sorted) {
        const port = PORTS[ship.origin];
        const item = document.createElement("div");
        const isSelected = ship.id === this.sim.state.selectedShipId;
        item.className = `queue-item${isSelected ? " selected" : ""}${ship.symptomsDetected ? " infected-alert" : ""}`;
        let statusText = "Sailing";
        let statusCls = "st-arrived";
        if (ship.symptomsDetected) {
          statusText = "PLAGUE SPOTTED";
          statusCls = "st-infected";
        } else if (ship.status === "quarantine") {
          statusText = `Held ${ship.daysHeld}/${ship.targetHoldDays}d`;
          statusCls = ship.daysHeld >= ship.targetHoldDays ? "st-ready" : "st-quarantine";
        } else if (ship.status === "arrived") {
          statusText = "At Anchorage";
          statusCls = "st-arrived";
        } else {
          const eta = Math.max(1, Math.ceil((1 - ship.voyageProgress) * ship.voyageDurationDays));
          statusText = `ETA ${eta}d`;
        }
        item.innerHTML = `
        <div class="qi-main">
          <span class="qi-name">${ship.name}</span>
          <span class="qi-sub">${port.name} \u2022 ${ship.cargo} \u2022 ${ship.billOfHealth}</span>
        </div>
        <div class="qi-right">
          <span class="qi-status ${statusCls}">${statusText}</span>
        </div>
      `;
        item.addEventListener("click", () => {
          this.sim.state.selectedShipId = ship.id;
          this.audio.playSfx("parchment", 0.4);
          this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
        });
        this.elQueueList.appendChild(item);
      }
    }
    renderInspector(ship) {
      const st = this.sim.state;
      const port = PORTS[ship.origin];
      this.elInspector.classList.remove("hidden");
      this.elInspName.textContent = ship.name;
      this.elInspMeta.textContent = `From ${port.name} \u2022 ${ship.cargo} (+${ship.cargoValue}d) \u2022 ${ship.crewCount} Crew`;
      this.elInspBill.textContent = ship.billOfHealth;
      this.elInspBill.className = `pill-tag ${ship.billOfHealth === "Clean" ? "pill-clean" : ship.billOfHealth === "Unverified" ? "pill-unverified" : "pill-suspect"}`;
      const statusLabels = {
        sailing: "Sailing toward Ragusa",
        arrived: "Anchored \u2014 Awaiting Orders",
        quarantine: "Held at Lazaretto Island",
        cleared: "Cleared to Dock",
        turned_away: "Turned Away"
      };
      this.elInspStatus.textContent = ship.symptomsDetected ? "ACTIVE PLAGUE ONBOARD!" : statusLabels[ship.status];
      if (ship.status === "quarantine") {
        this.elInspHoldRow.classList.remove("hidden");
        this.elInspHold.textContent = `${ship.daysHeld} / ${ship.targetHoldDays} days`;
      } else {
        this.elInspHoldRow.classList.add("hidden");
      }
      if (ship.symptomsDetected) {
        this.elInspScreen.textContent = "Fever & Buboes Confirmed!";
        this.elInspScreen.style.color = "#9e2a2b";
      } else if (ship.inspected) {
        this.elInspScreen.textContent = st.unlockedWorkflows.includes("symptom_screening") ? "No visible symptoms today" : "Manifest verified (hidden cases possible)";
        this.elInspScreen.style.color = "#2a6847";
      } else {
        this.elInspScreen.textContent = "Not yet inspected";
        this.elInspScreen.style.color = "#5c4631";
      }
      const risk = getPortCurrentRisk(ship.origin, st.day);
      if (ship.symptomsDetected) {
        this.elInspNote.textContent = "Plague has surfaced onboard! Turn this vessel away or keep it isolated so infection does not enter Ragusa.";
      } else if (st.unlockedWorkflows.includes("origin_alerts") && risk >= 0.52) {
        this.elInspNote.textContent = `Consulate Alert: ${port.name} is currently experiencing a severe plague wave. Quarantine hold strongly advised.`;
      } else if (ship.status === "sailing") {
        this.elInspNote.textContent = "Vessel is still at sea. Actions unlock once it reaches Ragusa\u2019s outer anchorage.";
      } else {
        this.elInspNote.textContent = "Even crews with a Clean Bill of Health may carry hidden incubating plague. Holding them reveals illness safely offshore.";
      }
      const canAct = ship.status === "arrived" || ship.status === "quarantine";
      this.elBtnInspect.disabled = !canAct || ship.inspected;
      this.elBtnHold.disabled = !canAct || ship.status === "quarantine";
      this.elBtnClear.disabled = !canAct;
      this.elBtnTurn.disabled = !canAct;
      const holdDays = Math.max(10, st.policyDays);
      this.elActHoldDays.textContent = String(holdDays);
      const canSeparateCargo = canAct && st.unlockedWorkflows.includes("cargo_separation") && !ship.cargoUnloaded && ship.status === "quarantine";
      this.elBtnCargo.classList.toggle("hidden", !canSeparateCargo);
    }
    renderEndReport() {
      const st = this.sim.state;
      const avgPolicy = Math.round(st.policyHistorySum / Math.max(1, st.policyHistoryCount));
      const survivedPct = Math.max(0, Math.round((st.cityPopulation - st.cityDeaths) / st.cityPopulation * 100));
      this.elEndKicker.textContent = st.screen === "victory" ? `Day ${st.day} \u2022 Campaign Complete` : `Day ${st.day} \u2022 Port Crisis`;
      this.elEndTitle.textContent = st.screen === "victory" ? "Ragusa Endures the Plague Wave!" : "The Harbor Has Fallen";
      this.elEndSummary.textContent = st.endReason;
      this.elEndStatsGrid.innerHTML = `
      <div class="end-stat"><span>Population Protected</span><strong>${survivedPct}%</strong></div>
      <div class="end-stat"><span>Average Hold Policy</span><strong>${avgPolicy} Days</strong></div>
      <div class="end-stat"><span>Outbreaks Caught Offshore</span><strong>${st.outbreaksCaughtInHold}</strong></div>
      <div class="end-stat"><span>Final Supplies / Ducats</span><strong>${Math.round(st.foodSupply)}% / ${Math.round(st.treasury)}</strong></div>
    `;
      let historicalCompare = "";
      if (avgPolicy < 18) {
        historicalCompare = "<strong>Historical Comparison:</strong> Your short hold kept trade brisk, similar to cities that stayed open in 1347\u2014leaving little time for hidden incubation chains to surface.";
      } else if (avgPolicy <= 34) {
        historicalCompare = "<strong>Historical Comparison:</strong> Your strategy closely matched <strong>Dubrovnik\u2019s 1377 Trentino (30 days)</strong>\u2014catching most outbreaks while preserving Adriatic commerce!";
      } else {
        historicalCompare = "<strong>Historical Comparison:</strong> Your strict hold echoed <strong>Venice\u2019s 40-day Quarantine</strong>\u2014maximizing containment while requiring careful supply management.";
      }
      this.elEndComparison.innerHTML = historicalCompare;
      this.elBtnEndless.classList.toggle("hidden", st.screen !== "victory");
      this.elEndModal.classList.remove("hidden");
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new GameAudio();
    void audio.init();
    const sim = new Simulation({
      onShipArrived: () => audio.playSfx("bell", 0.5),
      onInfectionDetected: () => audio.playSfx("alert", 0.72),
      onOutbreakInCity: () => audio.playSfx("alert", 0.8),
      onWorkflowUnlocked: () => audio.playSfx("unlock", 0.75),
      onConceptTriggered: () => audio.playSfx("parchment", 0.5),
      onActionFeedback: () => audio.playSfx("seal", 0.6)
    });
    const mapCanvas = document.getElementById("map-canvas");
    const epiCanvas = document.getElementById("chart-epidemic");
    const tradeCanvas = document.getElementById("chart-trade");
    const mapRenderer = new MapRenderer(mapCanvas);
    const chartRenderer = new ChartRenderer(epiCanvas, tradeCanvas);
    const handleResize = () => {
      mapRenderer.resize();
      chartRenderer.resize();
      const fc = computeForecast(sim.state, sim.state.policyDays);
      chartRenderer.render(sim.state, fc);
    };
    const ui = new DashboardUI(sim, audio, handleResize);
    mapCanvas.addEventListener("pointerdown", (e) => {
      audio.unlockAndStartBgm();
      if (sim.state.screen !== "playing") return;
      const bounds = mapCanvas.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;
      const picked = mapRenderer.pickShipAt(x, y, sim.state.ships);
      if (picked) {
        sim.state.selectedShipId = picked.id;
        audio.playSfx("parchment", 0.45);
        ui.syncUI(computeForecast(sim.state, sim.state.policyDays));
      } else if (sim.state.selectedShipId !== null) {
        sim.state.selectedShipId = null;
        ui.syncUI(computeForecast(sim.state, sim.state.policyDays));
      }
    });
    window.addEventListener("resize", handleResize);
    handleResize();
    const updateHandleState = () => {
      const st = sim.state;
      return {
        screen: st.screen,
        score: st.score,
        day: st.day,
        policyDays: st.policyDays,
        citySymptomatic: Math.round(st.citySymptomatic),
        cityIncubating: Math.round(st.cityIncubating),
        foodSupply: Math.round(st.foodSupply),
        treasury: Math.round(st.treasury),
        shipsCount: st.ships.length,
        paused: st.paused,
        tutorialActive: st.tutorialActive,
        activeConcept: st.activeConcept
      };
    };
    window.game = {
      get state() {
        return updateHandleState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        const fc = computeForecast(sim.state, sim.state.policyDays);
        ui.syncUI(fc);
        mapRenderer.render(sim.state, 0.016);
        chartRenderer.render(sim.state, fc);
      },
      pause() {
        sim.state.paused = true;
      },
      resume() {
        sim.state.paused = false;
      },
      startGame() {
        ui.startNewGame(false);
      },
      setPolicy(days) {
        sim.setPolicyDays(days);
        const fc = computeForecast(sim.state, sim.state.policyDays);
        ui.syncUI(fc);
        chartRenderer.render(sim.state, fc);
      },
      dismissOverlays() {
        ui.dismissAllOverlays();
      }
    };
    const initialFc = computeForecast(sim.state, sim.state.policyDays);
    ui.syncUI(initialFc);
    chartRenderer.render(sim.state, initialFc);
    let lastTs = performance.now();
    let uiAccum = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1e3));
      lastTs = now;
      sim.step(dt);
      mapRenderer.render(sim.state, dt);
      uiAccum += dt;
      if (uiAccum >= 0.12) {
        uiAccum = 0;
        const fc = computeForecast(sim.state, sim.state.policyDays);
        ui.syncUI(fc);
        chartRenderer.render(sim.state, fc);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvY2hhcnRSZW5kZXJlci50cyIsICIuLi9zcmMvZGF0YS50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvbWFwUmVuZGVyZXIudHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9ICdiZWxsJyB8ICdzZWFsJyB8ICdwYXJjaG1lbnQnIHwgJ2FsZXJ0JyB8ICd1bmxvY2snO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zMixcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAncGxhZ3VlX3BvcnRfZm9yZWNhc3Rlcl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9tZWRpdGVycmFuZWFuLm1wMycsXG4gICAgICBiZWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9iZWxsLndhdicsXG4gICAgICBzZWFsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zZWFsLndhdicsXG4gICAgICBwYXJjaG1lbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcmNobWVudC53YXYnLFxuICAgICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gICAgICB1bmxvY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3VubG9jay53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjMyLCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5U2Z4KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjY1KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEZvcmVjYXN0UmVzdWx0LCBTaW1TdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgQ2hhcnRSZW5kZXJlciB7XG4gIHByaXZhdGUgZXBpQ2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSB0cmFkZUNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgZXBpQ3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHByaXZhdGUgdHJhZGVDdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcblxuICBjb25zdHJ1Y3RvcihlcGlDYW52YXM6IEhUTUxDYW52YXNFbGVtZW50LCB0cmFkZUNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLmVwaUNhbnZhcyA9IGVwaUNhbnZhcztcbiAgICB0aGlzLnRyYWRlQ2FudmFzID0gdHJhZGVDYW52YXM7XG4gICAgY29uc3QgZUN0eCA9IGVwaUNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgIGNvbnN0IHRDdHggPSB0cmFkZUNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgIGlmICghZUN0eCB8fCAhdEN0eCkgdGhyb3cgbmV3IEVycm9yKCdDb3VsZCBub3QgaW5pdGlhbGl6ZSBjaGFydCBjb250ZXh0cycpO1xuICAgIHRoaXMuZXBpQ3R4ID0gZUN0eDtcbiAgICB0aGlzLnRyYWRlQ3R4ID0gdEN0eDtcbiAgfVxuXG4gIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2l6ZUNhbnZhcyh0aGlzLmVwaUNhbnZhcywgdGhpcy5lcGlDdHgpO1xuICAgIHRoaXMucmVzaXplQ2FudmFzKHRoaXMudHJhZGVDYW52YXMsIHRoaXMudHJhZGVDdHgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNpemVDYW52YXMoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQpOiB2b2lkIHtcbiAgICBjb25zdCBwYXJlbnQgPSBjYW52YXMucGFyZW50RWxlbWVudDtcbiAgICBpZiAoIXBhcmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IGRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCgxLCBwYXJlbnQuY2xpZW50V2lkdGgpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgxLCBwYXJlbnQuY2xpZW50SGVpZ2h0KTtcbiAgICBjYW52YXMud2lkdGggPSBNYXRoLnJvdW5kKHcgKiBkcHIpO1xuICAgIGNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKGggKiBkcHIpO1xuICAgIGN0eC5zZXRUcmFuc2Zvcm0oZHByLCAwLCAwLCBkcHIsIDAsIDApO1xuICB9XG5cbiAgcmVuZGVyKHN0YXRlOiBTaW1TdGF0ZSwgZm9yZWNhc3Q6IEZvcmVjYXN0UmVzdWx0KTogdm9pZCB7XG4gICAgdGhpcy5yZW5kZXJFcGlkZW1pY0NoYXJ0KHN0YXRlLCBmb3JlY2FzdCk7XG4gICAgdGhpcy5yZW5kZXJUcmFkZUNoYXJ0KHN0YXRlLCBmb3JlY2FzdCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVwaWRlbWljQ2hhcnQoc3RhdGU6IFNpbVN0YXRlLCBmb3JlY2FzdDogRm9yZWNhc3RSZXN1bHQpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmVwaUN0eDtcbiAgICBjb25zdCB3ID0gdGhpcy5lcGlDYW52YXMuY2xpZW50V2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuZXBpQ2FudmFzLmNsaWVudEhlaWdodDtcbiAgICBpZiAodyA8PSA0IHx8IGggPD0gNCkgcmV0dXJuO1xuXG4gICAgY3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIGNvbnN0IHBhZCA9IHsgdG9wOiAxMCwgcmlnaHQ6IDEwLCBib3R0b206IDIwLCBsZWZ0OiAzNCB9O1xuICAgIGNvbnN0IGN3ID0gdyAtIHBhZC5sZWZ0IC0gcGFkLnJpZ2h0O1xuICAgIGNvbnN0IGNoID0gaCAtIHBhZC50b3AgLSBwYWQuYm90dG9tO1xuXG4gICAgY29uc3QgaGlzdCA9IHN0YXRlLmhpc3Rvcnkuc2xpY2UoLTYwKTtcbiAgICBjb25zdCB0b3RhbFBvaW50cyA9IGhpc3QubGVuZ3RoICsgZm9yZWNhc3QucHJvamVjdGVkU3ltcHRvbWF0aWMubGVuZ3RoO1xuICAgIGNvbnN0IHNwbGl0WCA9IHBhZC5sZWZ0ICsgKGN3ICogTWF0aC5tYXgoMSwgaGlzdC5sZW5ndGggLSAxKSkgLyBNYXRoLm1heCgxLCB0b3RhbFBvaW50cyAtIDEpO1xuXG4gICAgbGV0IG1heFZhbCA9IDQwO1xuICAgIGZvciAoY29uc3QgcCBvZiBoaXN0KSB7XG4gICAgICBtYXhWYWwgPSBNYXRoLm1heChtYXhWYWwsIHAuY2l0eUluY3ViYXRpbmcsIHAuY2l0eVN5bXB0b21hdGljKTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBmb3JlY2FzdC5wcm9qZWN0ZWRTeW1wdG9tYXRpYy5sZW5ndGg7IGkrKykge1xuICAgICAgbWF4VmFsID0gTWF0aC5tYXgobWF4VmFsLCBmb3JlY2FzdC5wcm9qZWN0ZWRTeW1wdG9tYXRpY1tpXSwgZm9yZWNhc3QucHJvamVjdGVkSW5jdWJhdGluZ1tpXSk7XG4gICAgfVxuICAgIG1heFZhbCA9IE1hdGguY2VpbChtYXhWYWwgLyAyMCkgKiAyMDtcblxuICAgIC8vIEZvcmVjYXN0IGJhY2tncm91bmQgdGludFxuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxODQsIDE0NiwgODYsIDAuMTIpJztcbiAgICBjdHguZmlsbFJlY3Qoc3BsaXRYLCBwYWQudG9wLCBwYWQubGVmdCArIGN3IC0gc3BsaXRYLCBjaCk7XG5cbiAgICAvLyBIb3Jpem9udGFsIGdyaWRsaW5lcyAmIFkgbGFiZWxzXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTEyLCA4NCwgNTIsIDAuMTgpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICBjdHguZm9udCA9ICc3MDAgMTBweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnIzZiNTMzYic7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gMzsgaSsrKSB7XG4gICAgICBjb25zdCB5ID0gcGFkLnRvcCArIChjaCAqIGkpIC8gMztcbiAgICAgIGNvbnN0IHZhbCA9IE1hdGgucm91bmQobWF4VmFsICogKDEgLSBpIC8gMykpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhwYWQubGVmdCwgeSk7XG4gICAgICBjdHgubGluZVRvKHBhZC5sZWZ0ICsgY3csIHkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmZpbGxUZXh0KFN0cmluZyh2YWwpLCBwYWQubGVmdCAtIDUsIHkpO1xuICAgIH1cblxuICAgIC8vIFwiVG9kYXlcIiBkaXZpZGVyIGxpbmVcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDkyLCA3MCwgNDksIDAuNDUpJztcbiAgICBjdHguc2V0TGluZURhc2goWzMsIDNdKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyhzcGxpdFgsIHBhZC50b3ApO1xuICAgIGN0eC5saW5lVG8oc3BsaXRYLCBwYWQudG9wICsgY2gpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgY29uc3QgeEF0ID0gKGlkeDogbnVtYmVyKSA9PiBwYWQubGVmdCArIChjdyAqIGlkeCkgLyBNYXRoLm1heCgxLCB0b3RhbFBvaW50cyAtIDEpO1xuICAgIGNvbnN0IHlBdCA9ICh2YWw6IG51bWJlcikgPT4gcGFkLnRvcCArIGNoIC0gKE1hdGgubWluKG1heFZhbCwgTWF0aC5tYXgoMCwgdmFsKSkgLyBtYXhWYWwpICogY2g7XG5cbiAgICAvLyBIaXN0b3JpY2FsIEluY3ViYXRpbmcgQXJlYSArIExpbmUgKEFtYmVyKVxuICAgIGlmIChoaXN0Lmxlbmd0aCA+IDApIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGhpc3QuZm9yRWFjaCgocCwgaSkgPT4ge1xuICAgICAgICBjb25zdCB4ID0geEF0KGkpO1xuICAgICAgICBjb25zdCB5ID0geUF0KHAuY2l0eUluY3ViYXRpbmcpO1xuICAgICAgICBpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyh4LCB5KTtcbiAgICAgICAgZWxzZSBjdHgubGluZVRvKHgsIHkpO1xuICAgICAgfSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2Q0ODMxYSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgLy8gSGlzdG9yaWNhbCBTeW1wdG9tYXRpYyBMaW5lIChDcmltc29uKVxuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgaGlzdC5mb3JFYWNoKChwLCBpKSA9PiB7XG4gICAgICAgIGNvbnN0IHggPSB4QXQoaSk7XG4gICAgICAgIGNvbnN0IHkgPSB5QXQocC5jaXR5U3ltcHRvbWF0aWMpO1xuICAgICAgICBpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyh4LCB5KTtcbiAgICAgICAgZWxzZSBjdHgubGluZVRvKHgsIHkpO1xuICAgICAgfSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2E4MjgyOSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMi40O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIEZvcmVjYXN0IERvdHRlZCBMaW5lcyAoSW5jdWJhdGluZyArIFN5bXB0b21hdGljKVxuICAgIGlmIChoaXN0Lmxlbmd0aCA+IDAgJiYgZm9yZWNhc3QucHJvamVjdGVkU3ltcHRvbWF0aWMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgbGFzdCA9IGhpc3RbaGlzdC5sZW5ndGggLSAxXTtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguc2V0TGluZURhc2goWzQsIDRdKTtcblxuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyh4QXQoaGlzdC5sZW5ndGggLSAxKSwgeUF0KGxhc3QuY2l0eUluY3ViYXRpbmcpKTtcbiAgICAgIGZvcmVjYXN0LnByb2plY3RlZEluY3ViYXRpbmcuZm9yRWFjaCgodmFsLCBpKSA9PiB7XG4gICAgICAgIGN0eC5saW5lVG8oeEF0KGhpc3QubGVuZ3RoICsgaSksIHlBdCh2YWwpKTtcbiAgICAgIH0pO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjEyLCAxMzEsIDI2LCAwLjc4KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMS44O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHhBdChoaXN0Lmxlbmd0aCAtIDEpLCB5QXQobGFzdC5jaXR5U3ltcHRvbWF0aWMpKTtcbiAgICAgIGZvcmVjYXN0LnByb2plY3RlZFN5bXB0b21hdGljLmZvckVhY2goKHZhbCwgaSkgPT4ge1xuICAgICAgICBjdHgubGluZVRvKHhBdChoaXN0Lmxlbmd0aCArIGkpLCB5QXQodmFsKSk7XG4gICAgICB9KTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE2OCwgNDAsIDQxLCAwLjg1KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gWC1heGlzIGNhcHRpb25zXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjNmI1MzNiJztcbiAgICBjb25zdCBub3dYID0gTWF0aC5taW4odyAtIDQ2LCBNYXRoLm1heChwYWQubGVmdCArIDI2LCBzcGxpdFgpKTtcbiAgICBpZiAobm93WCA+IHBhZC5sZWZ0ICsgNTYpIHtcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gICAgICBjdHguZmlsbFRleHQoYERheSAke2hpc3RbMF0/LmRheSA/PyAxfWAsIHBhZC5sZWZ0LCBoIC0gOCk7XG4gICAgfVxuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHguZmlsbFRleHQoYE5vdyAoRCR7c3RhdGUuZGF5fSlgLCBub3dYLCBoIC0gOCk7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgY3R4LmZpbGxUZXh0KGArMzBkIEZvcmVjYXN0YCwgcGFkLmxlZnQgKyBjdywgaCAtIDgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUcmFkZUNoYXJ0KHN0YXRlOiBTaW1TdGF0ZSwgZm9yZWNhc3Q6IEZvcmVjYXN0UmVzdWx0KTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy50cmFkZUN0eDtcbiAgICBjb25zdCB3ID0gdGhpcy50cmFkZUNhbnZhcy5jbGllbnRXaWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy50cmFkZUNhbnZhcy5jbGllbnRIZWlnaHQ7XG4gICAgaWYgKHcgPD0gNCB8fCBoIDw9IDQpIHJldHVybjtcblxuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICBjb25zdCBwYWQgPSB7IHRvcDogMTAsIHJpZ2h0OiAxMCwgYm90dG9tOiAyMCwgbGVmdDogMzQgfTtcbiAgICBjb25zdCBjdyA9IHcgLSBwYWQubGVmdCAtIHBhZC5yaWdodDtcbiAgICBjb25zdCBjaCA9IGggLSBwYWQudG9wIC0gcGFkLmJvdHRvbTtcblxuICAgIGNvbnN0IGhpc3QgPSBzdGF0ZS5oaXN0b3J5LnNsaWNlKC02MCk7XG4gICAgY29uc3QgdG90YWxQb2ludHMgPSBoaXN0Lmxlbmd0aCArIGZvcmVjYXN0LnByb2plY3RlZEZvb2QubGVuZ3RoO1xuICAgIGNvbnN0IHNwbGl0WCA9IHBhZC5sZWZ0ICsgKGN3ICogTWF0aC5tYXgoMSwgaGlzdC5sZW5ndGggLSAxKSkgLyBNYXRoLm1heCgxLCB0b3RhbFBvaW50cyAtIDEpO1xuXG4gICAgLy8gRm9yZWNhc3QgdGludFxuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgzMSwgOTIsIDExMCwgMC4wOCknO1xuICAgIGN0eC5maWxsUmVjdChzcGxpdFgsIHBhZC50b3AsIHBhZC5sZWZ0ICsgY3cgLSBzcGxpdFgsIGNoKTtcblxuICAgIC8vIEdyaWRsaW5lcyAwLi4xMDAlXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTEyLCA4NCwgNTIsIDAuMTgpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICBjdHguZm9udCA9ICc3MDAgMTBweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnIzZiNTMzYic7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gMjsgaSsrKSB7XG4gICAgICBjb25zdCB5ID0gcGFkLnRvcCArIChjaCAqIGkpIC8gMjtcbiAgICAgIGNvbnN0IHZhbCA9IDEwMCAtIGkgKiA1MDtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8ocGFkLmxlZnQsIHkpO1xuICAgICAgY3R4LmxpbmVUbyhwYWQubGVmdCArIGN3LCB5KTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5maWxsVGV4dChgJHt2YWx9JWAsIHBhZC5sZWZ0IC0gNCwgeSk7XG4gICAgfVxuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg5MiwgNzAsIDQ5LCAwLjQ1KSc7XG4gICAgY3R4LnNldExpbmVEYXNoKFszLCAzXSk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oc3BsaXRYLCBwYWQudG9wKTtcbiAgICBjdHgubGluZVRvKHNwbGl0WCwgcGFkLnRvcCArIGNoKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcblxuICAgIGNvbnN0IHhBdCA9IChpZHg6IG51bWJlcikgPT4gcGFkLmxlZnQgKyAoY3cgKiBpZHgpIC8gTWF0aC5tYXgoMSwgdG90YWxQb2ludHMgLSAxKTtcbiAgICBjb25zdCB5QXQgPSAodmFsOiBudW1iZXIpID0+IHBhZC50b3AgKyBjaCAtIChNYXRoLm1pbigxMDAsIE1hdGgubWF4KDAsIHZhbCkpIC8gMTAwKSAqIGNoO1xuXG4gICAgaWYgKGhpc3QubGVuZ3RoID4gMCkge1xuICAgICAgLy8gVHJhZGUgVm9sdW1lIChUZWFsKVxuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgaGlzdC5mb3JFYWNoKChwLCBpKSA9PiB7XG4gICAgICAgIGNvbnN0IHggPSB4QXQoaSk7XG4gICAgICAgIGNvbnN0IHkgPSB5QXQocC50cmFkZVZvbHVtZSk7XG4gICAgICAgIGlmIChpID09PSAwKSBjdHgubW92ZVRvKHgsIHkpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8oeCwgeSk7XG4gICAgICB9KTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMWY1YzZlJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBGb29kIFN1cHBseSAoR3JlZW4pXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBoaXN0LmZvckVhY2goKHAsIGkpID0+IHtcbiAgICAgICAgY29uc3QgeCA9IHhBdChpKTtcbiAgICAgICAgY29uc3QgeSA9IHlBdChwLmZvb2RTdXBwbHkpO1xuICAgICAgICBpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyh4LCB5KTtcbiAgICAgICAgZWxzZSBjdHgubGluZVRvKHgsIHkpO1xuICAgICAgfSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzJhNjg0Nyc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMi40O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBGb3JlY2FzdCBkb3R0ZWQgbGluZXNcbiAgICAgIGNvbnN0IGxhc3QgPSBoaXN0W2hpc3QubGVuZ3RoIC0gMV07XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFs0LCA0XSk7XG5cbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oeEF0KGhpc3QubGVuZ3RoIC0gMSksIHlBdChsYXN0LnRyYWRlVm9sdW1lKSk7XG4gICAgICBmb3JlY2FzdC5wcm9qZWN0ZWRUcmFkZS5mb3JFYWNoKCh2YWwsIGkpID0+IHtcbiAgICAgICAgY3R4LmxpbmVUbyh4QXQoaGlzdC5sZW5ndGggKyBpKSwgeUF0KHZhbCkpO1xuICAgICAgfSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgzMSwgOTIsIDExMCwgMC44KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMS44O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHhBdChoaXN0Lmxlbmd0aCAtIDEpLCB5QXQobGFzdC5mb29kU3VwcGx5KSk7XG4gICAgICBmb3JlY2FzdC5wcm9qZWN0ZWRGb29kLmZvckVhY2goKHZhbCwgaSkgPT4ge1xuICAgICAgICBjdHgubGluZVRvKHhBdChoaXN0Lmxlbmd0aCArIGkpLCB5QXQodmFsKSk7XG4gICAgICB9KTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDQyLCAxMDQsIDcxLCAwLjg1KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjNmI1MzNiJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuICAgIGN0eC5maWxsVGV4dChgSG9sZDogJHtzdGF0ZS5wb2xpY3lEYXlzfWRgLCBwYWQubGVmdCwgaCAtIDcpO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAncmlnaHQnO1xuICAgIGN0eC5maWxsVGV4dChgKzMwZCBQcm9qZWN0aW9uYCwgcGFkLmxlZnQgKyBjdywgaCAtIDcpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ2FyZ29UeXBlLCBDb25jZXB0SWQsIEdsb3NzYXJ5RW50cnksIFBvcnRJZCwgUG9ydEluZm8sIFR1dG9yaWFsU3RlcCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUkFHVVNBX1BPUyA9IHsgdTogMC40MTUsIHY6IDAuMjg1IH07XG5leHBvcnQgY29uc3QgTEFaQVJFVFRPX1BPUyA9IHsgdTogMC4zNzYsIHY6IDAuMzIyIH07XG5cbmV4cG9ydCBjb25zdCBQT1JUUzogUmVjb3JkPFBvcnRJZCwgUG9ydEluZm8+ID0ge1xuICByYWd1c2E6IHtcbiAgICBpZDogJ3JhZ3VzYScsXG4gICAgbmFtZTogJ1JhZ3VzYSAoRHVicm92bmlrKScsXG4gICAgcmVnaW9uOiAnRGFsbWF0aWFuIENvYXN0JyxcbiAgICBwb3M6IFJBR1VTQV9QT1MsXG4gICAgcm91dGVUb1JhZ3VzYTogW1JBR1VTQV9QT1NdLFxuICAgIHZveWFnZURheXM6IDAsXG4gICAgYmFzZVJpc2s6IDAsXG4gICAgcGVha0RheTogNjAsXG4gICAgcHJlZmVycmVkQ2FyZ29zOiBbJ1NhbHQgJiBUaW1iZXInXSxcbiAgfSxcbiAgY2FmZmE6IHtcbiAgICBpZDogJ2NhZmZhJyxcbiAgICBuYW1lOiAnQ2FmZmEnLFxuICAgIHJlZ2lvbjogJ0JsYWNrIFNlYScsXG4gICAgcG9zOiB7IHU6IDAuODU1LCB2OiAwLjA5NSB9LFxuICAgIHJvdXRlVG9SYWd1c2E6IFtcbiAgICAgIHsgdTogMC44NTUsIHY6IDAuMDk1IH0sXG4gICAgICB7IHU6IDAuNzI4LCB2OiAwLjI5NSB9LFxuICAgICAgeyB1OiAwLjY0OCwgdjogMC40NTUgfSxcbiAgICAgIHsgdTogMC41NjUsIHY6IDAuNjU1IH0sXG4gICAgICB7IHU6IDAuNDY1LCB2OiAwLjU2NSB9LFxuICAgICAgeyB1OiAwLjQzOCwgdjogMC40MjAgfSxcbiAgICAgIExBWkFSRVRUT19QT1MsXG4gICAgXSxcbiAgICB2b3lhZ2VEYXlzOiAxNCxcbiAgICBiYXNlUmlzazogMC42OCxcbiAgICBwZWFrRGF5OiAyMixcbiAgICBwcmVmZXJyZWRDYXJnb3M6IFsnR3JhaW4nLCAnU2lsayAmIENsb3RoJ10sXG4gIH0sXG4gIGNvbnN0YW50aW5vcGxlOiB7XG4gICAgaWQ6ICdjb25zdGFudGlub3BsZScsXG4gICAgbmFtZTogJ0NvbnN0YW50aW5vcGxlJyxcbiAgICByZWdpb246ICdCb3NwaG9ydXMnLFxuICAgIHBvczogeyB1OiAwLjcyOCwgdjogMC4yOTUgfSxcbiAgICByb3V0ZVRvUmFndXNhOiBbXG4gICAgICB7IHU6IDAuNzI4LCB2OiAwLjI5NSB9LFxuICAgICAgeyB1OiAwLjY1NSwgdjogMC40NDAgfSxcbiAgICAgIHsgdTogMC41OTUsIHY6IDAuNjI1IH0sXG4gICAgICB7IHU6IDAuNDc1LCB2OiAwLjU1NSB9LFxuICAgICAgeyB1OiAwLjQ0MiwgdjogMC40MTUgfSxcbiAgICAgIExBWkFSRVRUT19QT1MsXG4gICAgXSxcbiAgICB2b3lhZ2VEYXlzOiAxMSxcbiAgICBiYXNlUmlzazogMC41MixcbiAgICBwZWFrRGF5OiAzOCxcbiAgICBwcmVmZXJyZWRDYXJnb3M6IFsnU3BpY2VzJywgJ1NpbGsgJiBDbG90aCddLFxuICB9LFxuICBhbGV4YW5kcmlhOiB7XG4gICAgaWQ6ICdhbGV4YW5kcmlhJyxcbiAgICBuYW1lOiAnQWxleGFuZHJpYScsXG4gICAgcmVnaW9uOiAnTmlsZSBEZWx0YScsXG4gICAgcG9zOiB7IHU6IDAuODM1LCB2OiAwLjg2NSB9LFxuICAgIHJvdXRlVG9SYWd1c2E6IFtcbiAgICAgIHsgdTogMC44MzUsIHY6IDAuODY1IH0sXG4gICAgICB7IHU6IDAuNzA1LCB2OiAwLjc3NSB9LFxuICAgICAgeyB1OiAwLjU1NSwgdjogMC43MjUgfSxcbiAgICAgIHsgdTogMC40NjAsIHY6IDAuNTUwIH0sXG4gICAgICB7IHU6IDAuNDM1LCB2OiAwLjQxNSB9LFxuICAgICAgTEFaQVJFVFRPX1BPUyxcbiAgICBdLFxuICAgIHZveWFnZURheXM6IDEyLFxuICAgIGJhc2VSaXNrOiAwLjQ4LFxuICAgIHBlYWtEYXk6IDU1LFxuICAgIHByZWZlcnJlZENhcmdvczogWydTcGljZXMnLCAnR3JhaW4nXSxcbiAgfSxcbiAgZ2Vub2E6IHtcbiAgICBpZDogJ2dlbm9hJyxcbiAgICBuYW1lOiAnR2Vub2EnLFxuICAgIHJlZ2lvbjogJ0xpZ3VyaWFuIFNlYScsXG4gICAgcG9zOiB7IHU6IDAuMTQ1LCB2OiAwLjE5NSB9LFxuICAgIHJvdXRlVG9SYWd1c2E6IFtcbiAgICAgIHsgdTogMC4xNDUsIHY6IDAuMTk1IH0sXG4gICAgICB7IHU6IDAuMTk1LCB2OiAwLjQxMCB9LFxuICAgICAgeyB1OiAwLjI4NSwgdjogMC41NjUgfSxcbiAgICAgIHsgdTogMC4zNjUsIHY6IDAuNjUwIH0sXG4gICAgICB7IHU6IDAuNDQ1LCB2OiAwLjU0NSB9LFxuICAgICAgeyB1OiAwLjQzNSwgdjogMC40MTUgfSxcbiAgICAgIExBWkFSRVRUT19QT1MsXG4gICAgXSxcbiAgICB2b3lhZ2VEYXlzOiAxMCxcbiAgICBiYXNlUmlzazogMC40MixcbiAgICBwZWFrRGF5OiA3MixcbiAgICBwcmVmZXJyZWRDYXJnb3M6IFsnU2lsayAmIENsb3RoJywgJ1NhbHQgJiBUaW1iZXInXSxcbiAgfSxcbiAgdmVuaWNlOiB7XG4gICAgaWQ6ICd2ZW5pY2UnLFxuICAgIG5hbWU6ICdWZW5pY2UnLFxuICAgIHJlZ2lvbjogJ05vcnRoZXJuIEFkcmlhdGljJyxcbiAgICBwb3M6IHsgdTogMC4yNjgsIHY6IDAuMTM1IH0sXG4gICAgcm91dGVUb1JhZ3VzYTogW1xuICAgICAgeyB1OiAwLjI2OCwgdjogMC4xMzUgfSxcbiAgICAgIHsgdTogMC4zMDUsIHY6IDAuMjI1IH0sXG4gICAgICB7IHU6IDAuMzQ1LCB2OiAwLjI4NSB9LFxuICAgICAgTEFaQVJFVFRPX1BPUyxcbiAgICBdLFxuICAgIHZveWFnZURheXM6IDYsXG4gICAgYmFzZVJpc2s6IDAuMzQsXG4gICAgcGVha0RheTogODUsXG4gICAgcHJlZmVycmVkQ2FyZ29zOiBbJ1NhbHQgJiBUaW1iZXInLCAnR3JhaW4nLCAnU3BpY2VzJ10sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgT1JJR0lOX1BPUlRTOiBQb3J0SWRbXSA9IFsnY2FmZmEnLCAnY29uc3RhbnRpbm9wbGUnLCAnYWxleGFuZHJpYScsICdnZW5vYScsICd2ZW5pY2UnXTtcblxuZXhwb3J0IGNvbnN0IFNISVBfTkFNRVMgPSBbXG4gICdTYW50YSBNYXJpYScsXG4gICdTYW4gTWFyY28nLFxuICAnU3RlbGxhIE1hcmlzJyxcbiAgJ1NhbiBCaWFnaW8nLFxuICAnSWwgTGVvbmUnLFxuICAnQnVvbmEgVmVudHVyYScsXG4gICdMYSBSb25kaW5lJyxcbiAgJ1NhbiBOaWNvbGEnLFxuICAnVmVsYSBkXHUyMDE5T3JvJyxcbiAgJ0NvcnJpZXJlIGRlbCBNYXJlJyxcbiAgJ0dhbGVhIEJpYW5jYScsXG4gICdBZHJpYXRpY28nLFxuICAnU3BlcmFuemEnLFxuICAnU2FuIEdpb3JnaW8nLFxuICAnUmFndXNpbmEnLFxuICAnUGVybGEgZGVsbFx1MjAxOUVzdCcsXG5dO1xuXG5leHBvcnQgY29uc3QgQ0FSR09fUFJPRklMRVM6IFJlY29yZDxDYXJnb1R5cGUsIHsgdmFsdWU6IG51bWJlcjsgZm9vZDogbnVtYmVyIH0+ID0ge1xuICBHcmFpbjogeyB2YWx1ZTogMTMwLCBmb29kOiAxNiB9LFxuICBTcGljZXM6IHsgdmFsdWU6IDI0MCwgZm9vZDogNCB9LFxuICAnU2lsayAmIENsb3RoJzogeyB2YWx1ZTogMjEwLCBmb29kOiAzIH0sXG4gICdTYWx0ICYgVGltYmVyJzogeyB2YWx1ZTogMTUwLCBmb29kOiA5IH0sXG59O1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUlk6IFJlY29yZDxDb25jZXB0SWQsIEdsb3NzYXJ5RW50cnk+ID0ge1xuICBiaWxsX29mX2hlYWx0aDoge1xuICAgIGlkOiAnYmlsbF9vZl9oZWFsdGgnLFxuICAgIGtpY2tlcjogJ01hcml0aW1lIEluc3BlY3Rpb24nLFxuICAgIHRpdGxlOiAnQmlsbCBvZiBIZWFsdGgnLFxuICAgIHBsYWluOlxuICAgICAgJ0Egd3JpdHRlbiBjZXJ0aWZpY2F0ZSBzaWduZWQgYnkgYSBzaGlwXHUyMDE5cyBob21lIHBvcnQgc3RhdGluZyB3aGV0aGVyIHRoZSBjaXR5IHdhcyBmcmVlIG9mIHBsYWd1ZSB3aGVuIHRoZSBzaGlwIHNhaWxlZC4gQ2xlYW4gcGFwZXJzIGFyZSByZWFzc3VyaW5nLCBidXQgb3V0YnJlYWtzIGNhbiBzdGFydCBhZnRlciBkZXBhcnR1cmUuJyxcbiAgICBoaXN0b3J5OlxuICAgICAgJ01lZGl0ZXJyYW5lYW4gaGFyYm9ycyByZXF1aXJlZCBjYXB0YWlucyB0byBwcmVzZW50IHNlYWxlZCBoZWFsdGggbGV0dGVycyBiZWZvcmUgZHJvcHBpbmcgYW5jaG9yIG5lYXIgdGhlIGNpdHkgd2FsbHMuJyxcbiAgICBtb2Rlcm46XG4gICAgICAnTW9kZXJuIGludGVybmF0aW9uYWwgc2hpcHBpbmcgc3RpbGwgdXNlcyBhIE1hcml0aW1lIERlY2xhcmF0aW9uIG9mIEhlYWx0aCBiZWZvcmUgdmVzc2VscyBlbnRlciBhIHBvcnQuJyxcbiAgfSxcbiAgaW5jdWJhdGlvbl9wZXJpb2Q6IHtcbiAgICBpZDogJ2luY3ViYXRpb25fcGVyaW9kJyxcbiAgICBraWNrZXI6ICdFcGlkZW1pb2xvZ3kgQmFzaWNzJyxcbiAgICB0aXRsZTogJ0luY3ViYXRpb24gUGVyaW9kJyxcbiAgICBwbGFpbjpcbiAgICAgICdUaGUgc2lsZW50IGRlbGF5IGJldHdlZW4gY2F0Y2hpbmcgYSBnZXJtIGFuZCBmZWVsaW5nIHNpY2suIE9uIG1lZGlldmFsIHNoaXBzLCBwbGFndWUgYWxzbyBwYXNzZWQgZnJvbSByYXRzIHRvIGZsZWFzIHRvIHNhaWxvcnMgaW4gaGlkZGVuIGNoYWlucyB0aGF0IGNvdWxkIHRha2Ugd2Vla3MgdG8gYXBwZWFyLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdCZWNhdXNlIHNhaWxvcnMgY291bGQgYXJyaXZlIGxvb2tpbmcgY29tcGxldGVseSBoZWFsdGh5IGFuZCBmYWxsIGlsbCBkYXlzIGxhdGVyLCBtYWdpc3RyYXRlcyByZWFsaXplZCBxdWljayB2aXN1YWwgY2hlY2tzIHdlcmUgbm90IGVub3VnaC4nLFxuICAgIG1vZGVybjpcbiAgICAgICdQdWJsaWMgaGVhbHRoIHNjaWVudGlzdHMgbWVhc3VyZSBpbmN1YmF0aW9uIHBlcmlvZHMgdG8gc2V0IHNhZmUgaXNvbGF0aW9uIGxlbmd0aHMgZm9yIGlsbG5lc3NlcyBsaWtlIGZsdSwgbWVhc2xlcywgb3Igbm92ZWwgdmlydXNlcy4nLFxuICB9LFxuICB0cmVudGlubzoge1xuICAgIGlkOiAndHJlbnRpbm8nLFxuICAgIGtpY2tlcjogJ0hpc3RvcmljYWwgUnVsZSAoMTM3NyknLFxuICAgIHRpdGxlOiAnVHJlbnRpbm8gKDMwLURheSBIb2xkKScsXG4gICAgcGxhaW46XG4gICAgICAnQSBtYW5kYXRvcnkgMzAtZGF5IHdhaXRpbmcgcGVyaW9kIG9uIG9mZnNob3JlIGlzbGFuZHMgYmVmb3JlIHRyYXZlbGVycyBvciBzaGlwcyBjb3VsZCBlbnRlciB0aGUgY2l0eS4gVGhpcnR5IGRheXMgd2FzIGxvbmcgZW5vdWdoIHRvIHJldmVhbCBtb3N0IGhpZGRlbiBvbmJvYXJkIG91dGJyZWFrcy4nLFxuICAgIGhpc3Rvcnk6XG4gICAgICAnSW4gMTM3NywgUmFndXNhIChtb2Rlcm4gRHVicm92bmlrKSBwYXNzZWQgdGhlIHdvcmxkXHUyMDE5cyBmaXJzdCByZWNvcmRlZCBxdWFyYW50aW5lIGxhd1x1MjAxNHRoZSB0cmVudGlubyAoZnJvbSBJdGFsaWFuIHRyZW50YSwgbWVhbmluZyB0aGlydHkpLicsXG4gICAgbW9kZXJuOlxuICAgICAgJ0JhbGFuY2luZyBzYWZldHkgZHVyYXRpb24gYWdhaW5zdCBlY29ub21pYyBjb3N0IGlzIHN0aWxsIHRoZSBjZW50cmFsIGNoYWxsZW5nZSBvZiBwdWJsaWMgaGVhbHRoIHBvbGljeS4nLFxuICB9LFxuICBxdWFyYW50aW5lOiB7XG4gICAgaWQ6ICdxdWFyYW50aW5lJyxcbiAgICBraWNrZXI6ICdIaXN0b3JpY2FsIFJ1bGUgKFZlbmljZSknLFxuICAgIHRpdGxlOiAnUXVhcmFudGluZSAoNDAtRGF5IEhvbGQpJyxcbiAgICBwbGFpbjpcbiAgICAgICdFeHRlbmRpbmcgdGhlIHdhaXRpbmcgcGVyaW9kIGZyb20gMzAgdG8gNDAgZGF5cyBjYXRjaGVzIGFsbW9zdCBldmVyeSBsaW5nZXJpbmcgb25ib2FyZCB0cmFuc21pc3Npb24gY2hhaW4sIGJ1dCBzbG93cyBkb3duIG1lcmNoYW50IGRlbGl2ZXJpZXMgYW5kIGZvb2Qgc3VwcGxpZXMgZXZlbiBtb3JlLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdWZW5pY2UgbGF0ZXIgZXhwYW5kZWQgdGhlIGhvbGQgdG8gNDAgZGF5c1x1MjAxNHF1YXJhbnRhIGdpb3JuaVx1MjAxNGdpdmluZyBFbmdsaXNoIHRoZSBtb2Rlcm4gd29yZCBcInF1YXJhbnRpbmUuXCInLFxuICAgIG1vZGVybjpcbiAgICAgICdUb2RheSwgcXVhcmFudGluZSBzZXBhcmF0ZXMgcGVvcGxlIHdobyBtYXkgaGF2ZSBiZWVuIGV4cG9zZWQgdG8gYSBjb250YWdpb3VzIGlsbG5lc3MgdW50aWwgdGhlIHJpc2sgd2luZG93IGhhcyBzYWZlbHkgcGFzc2VkLicsXG4gIH0sXG4gIHRyYWRlX2Rpc3J1cHRpb246IHtcbiAgICBpZDogJ3RyYWRlX2Rpc3J1cHRpb24nLFxuICAgIGtpY2tlcjogJ0Vjb25vbWljIFRyYWRlLU9mZicsXG4gICAgdGl0bGU6ICdUcmFkZSBEaXNydXB0aW9uJyxcbiAgICBwbGFpbjpcbiAgICAgICdXaGVuIHNoaXBzIHdhaXQgb2Zmc2hvcmUgZm9yIHdlZWtzIG9yIGFyZSB0dXJuZWQgYXdheSwgbGVzcyBncmFpbiwgc2FsdCwgYW5kIGNvbW1lcmNlIHJlYWNoZXMgdGhlIGNpdHkuIFN1cHBsaWVzIHNocmluayBhbmQgbWVyY2hhbnRzIGVhcm4gZmV3ZXIgZHVjYXRzLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdQb3J0IHJlcHVibGljcyBsaWtlIFJhZ3VzYSBkZXBlbmRlZCBvbiBzZWEgdHJhZGUgZm9yIGZvb2QgYW5kIHRheGVzOyBjbG9zaW5nIHRoZSBoYXJib3IgY29tcGxldGVseSBjb3VsZCBjYXVzZSBmYW1pbmUuJyxcbiAgICBtb2Rlcm46XG4gICAgICAnTW9kZXJuIHN1cHBseS1jaGFpbiBtYW5hZ2VycyBhbmQgaGVhbHRoIGFnZW5jaWVzIGNvb3JkaW5hdGUgdG8ga2VlcCBlc3NlbnRpYWwgZm9vZCBhbmQgbWVkaWNpbmUgbW92aW5nIHNhZmVseSBkdXJpbmcgZW1lcmdlbmNpZXMuJyxcbiAgfSxcbiAgYXN5bXB0b21hdGljOiB7XG4gICAgaWQ6ICdhc3ltcHRvbWF0aWMnLFxuICAgIGtpY2tlcjogJ0hpZGRlbiBUcmFuc21pc3Npb24nLFxuICAgIHRpdGxlOiAnSGlkZGVuIC8gSW5jdWJhdGluZyBDYXJyaWVycycsXG4gICAgcGxhaW46XG4gICAgICAnUGVvcGxlIG9yIHNoaXBib2FyZCBwZXN0cyBjYXJyeWluZyBhbiBpbGxuZXNzIGJlZm9yZSB2aXNpYmxlIHN5bXB0b21zIGFwcGVhci4gT24geW91ciBncmFwaCwgdGhlIGFtYmVyIFwiSW5jdWJhdGluZ1wiIGN1cnZlIHdhcm5zIHlvdSBvZiBoaWRkZW4gY2FzZXMgYmVmb3JlIHRoZSBjcmltc29uIFwiQWN0aXZlXCIgd2F2ZSBzcGlrZXMhJyxcbiAgICBoaXN0b3J5OlxuICAgICAgJ0JsYWNrIERlYXRoIHRyYXZlbGVkIHJhcGlkbHkgYWxvbmcgdHJhZGUgcm91dGVzIGJlY2F1c2UgaW5mZWN0ZWQgZmxlYXMgYW5kIGluY3ViYXRpbmcgdHJhdmVsZXJzIGJvYXJkZWQgc2hpcHMgbG9va2luZyBoZWFsdGh5LicsXG4gICAgbW9kZXJuOlxuICAgICAgJ1RyYWNraW5nIGhpZGRlbiBvciBwcmUtc3ltcHRvbWF0aWMgc3ByZWFkIGlzIHdoeSBlcGlkZW1pb2xvZ2lzdHMgdXNlIGZvcmVjYXN0aW5nIG1vZGVscyBpbnN0ZWFkIG9mIHdhaXRpbmcgZm9yIGhvc3BpdGFscyB0byBmaWxsLicsXG4gIH0sXG4gIG9yaWdpbl9hbGVydHM6IHtcbiAgICBpZDogJ29yaWdpbl9hbGVydHMnLFxuICAgIGtpY2tlcjogJ1BvcnQgVG9vbCBVbmxvY2tlZCBcdTIwMjIgRGF5IDE1JyxcbiAgICB0aXRsZTogJ09yaWdpbi1Qb3J0IFJpc2sgQWxlcnRzJyxcbiAgICBwbGFpbjpcbiAgICAgICdGYXN0IGRpc3BhdGNoIGJvYXRzIG5vdyB3YXJuIFJhZ3VzYSB3aGljaCBNZWRpdGVycmFuZWFuIHBvcnRzIGN1cnJlbnRseSBoYXZlIGFjdGl2ZSBwbGFndWUgd2F2ZXMhIEhpZ2gtcmlzayBzaGlwcGluZyBsYW5lcyBnbG93IGFtYmVyIG9yIGNyaW1zb24gb24geW91ciBtYXAuJyxcbiAgICBoaXN0b3J5OlxuICAgICAgJ1JhZ3VzYSBtYWludGFpbmVkIGNvbnN1bHMgYW5kIG1lcmNoYW50IG5ldHdvcmtzIGFjcm9zcyB0aGUgQWRyaWF0aWMgYW5kIExldmFudCB0byBzaGFyZSBlYXJseSBvdXRicmVhayBuZXdzLicsXG4gICAgbW9kZXJuOlxuICAgICAgJ1NpbWlsYXIgdG8gdG9kYXlcdTIwMTlzIGludGVybmF0aW9uYWwgdHJhdmVsIGhlYWx0aCBub3RpY2VzIGFuZCBnbG9iYWwgZGlzZWFzZSBzdXJ2ZWlsbGFuY2UgbmV0d29ya3MgKGxpa2UgV0hPICYgQ0RDIGFsZXJ0cykuJyxcbiAgfSxcbiAgc3ltcHRvbV9zY3JlZW5pbmc6IHtcbiAgICBpZDogJ3N5bXB0b21fc2NyZWVuaW5nJyxcbiAgICBraWNrZXI6ICdQb3J0IFRvb2wgVW5sb2NrZWQgXHUyMDIyIERheSAzNScsXG4gICAgdGl0bGU6ICdDcmV3IFN5bXB0b20gU2NyZWVuaW5nJyxcbiAgICBwbGFpbjpcbiAgICAgICdIYXJib3IgcGh5c2ljaWFucyBub3cgcm93IG91dCB0byBpbnNwZWN0IGFycml2aW5nIGNyZXdzIGZvciBmZXZlciBhbmQgc3dlbGxpbmcuIENsaWNraW5nIFwiSW5zcGVjdFwiIG9uIGEgc2hpcCBpbW1lZGlhdGVseSByZXZlYWxzIGlmIGFueSBzYWlsb3JzIGFyZSBhbHJlYWR5IHN5bXB0b21hdGljLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdQb3J0IGhlYWx0aCBib2FyZHMgaGlyZWQgZGVkaWNhdGVkIHBoeXNpY2lhbnMgKG1lZGljaSkgdG8gYm9hcmQgdmVzc2VscyBhdCB0aGUgb3V0ZXIgYW5jaG9yYWdlIGJlZm9yZSB1bmxvYWRpbmcuJyxcbiAgICBtb2Rlcm46XG4gICAgICAnQ29tcGFyYWJsZSB0byBhaXJwb3J0IGFuZCBzZWFwb3J0IGhlYWx0aCBzY3JlZW5pbmcgY2hlY2twb2ludHMgdGhhdCBpZGVudGlmeSB2aXNpYmx5IGlsbCB0cmF2ZWxlcnMgZWFybHkuJyxcbiAgfSxcbiAgY2FyZ29fc2VwYXJhdGlvbjoge1xuICAgIGlkOiAnY2FyZ29fc2VwYXJhdGlvbicsXG4gICAga2lja2VyOiAnUG9ydCBUb29sIFVubG9ja2VkIFx1MjAyMiBEYXkgNjAnLFxuICAgIHRpdGxlOiAnQ2FyZ28gdnMuIENyZXcgU2VwYXJhdGlvbicsXG4gICAgcGxhaW46XG4gICAgICAnWW91IGNhbiBub3cgYWlyIG91dCBhbmQgdW5sb2FkIHZpdGFsIGNhcmdvIGZyb20gaGVsZCBzaGlwcyB3aGlsZSBrZWVwaW5nIHRoZSBjcmV3IHNhZmVseSBpbiBxdWFyYW50aW5lISBMb29rIGZvciB0aGUgXCJVbmxvYWQgQ2FyZ28gT25seVwiIGJ1dHRvbiBvbiBoZWxkIHNoaXBzLicsXG4gICAgaGlzdG9yeTpcbiAgICAgICdMYXphcmV0dG8gd2FyZWhvdXNlcyBmdW1pZ2F0ZWQgY2xvdGggYW5kIGdyYWluIHdpdGggaGVyYnMgYW5kIHNlYSBhaXIgc28gdHJhZGUgZ29vZHMgY291bGQgZW50ZXIgdGhlIGNpdHkgc2FmZWx5LicsXG4gICAgbW9kZXJuOlxuICAgICAgJ01pcnJvcnMgbW9kZXJuIGNvbnRhY3RsZXNzIGZyZWlnaHQgbG9naXN0aWNzXHUyMDE0a2VlcGluZyBmb29kIGFuZCBzdXBwbGllcyBmbG93aW5nIHdpdGhvdXQgZXhwb3NpbmcgcG9ydCB3b3JrZXJzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgdGl0bGU6ICdXZWxjb21lLCBQb3J0IEhlYWx0aCBNYWdpc3RyYXRlIScsXG4gICAgYm9keTogJ0l0IGlzIDEzNDcsIGFuZCB0aGUgQmxhY2sgRGVhdGggaXMgc3ByZWFkaW5nIGFsb25nIE1lZGl0ZXJyYW5lYW4gdHJhZGUgbGFuZXMuIFlvdXIgam9iIGluIFJhZ3VzYSAoRHVicm92bmlrKSBpcyB0byBwcm90ZWN0IGNpdGl6ZW5zIGZyb20gcGxhZ3VlIHdoaWxlIGtlZXBpbmcgdml0YWwgZ3JhaW4gYW5kIHRyYWRlIGZsb3dpbmcuJyxcbiAgICBoaWdobGlnaHRTZWxlY3RvcjogJyNodWQtc3RhdHMnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdXYXRjaCB0aGUgTWVkaXRlcnJhbmVhbiBUcmFkZSBMYW5lcycsXG4gICAgYm9keTogJ01lcmNoYW50IGNvZ3Mgc2FpbCBmcm9tIENhZmZhLCBDb25zdGFudGlub3BsZSwgQWxleGFuZHJpYSwgR2Vub2EsIGFuZCBWZW5pY2UgaW50byBSYWd1c2FcdTIwMTlzIGhhcmJvci4gVGFwIGFueSBzaGlwIG9uIHRoZSBtYXAgb3IgaW4gdGhlIHF1ZXVlIHRvIGluc3BlY3QgaXRzIG9yaWdpbiwgY2FyZ28sIGFuZCBCaWxsIG9mIEhlYWx0aC4nLFxuICAgIGhpZ2hsaWdodFNlbGVjdG9yOiAnI21hcC1wYW5lbCcsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1Rlc3QgUXVhcmFudGluZSBQb2xpY2llcyAmIEZvcmVjYXN0JyxcbiAgICBib2R5OiAnQ29tcGFyZSBObyBIb2xkICgwZCksIER1YnJvdm5pa1x1MjAxOXMgMzAtZGF5IFRyZW50aW5vLCBWZW5pY2VcdTIwMTlzIDQwLWRheSBRdWFyYW50aW5lLCBvciBhbnkgY3VzdG9tIGhvbGQuIEFkanVzdCB0aGUgc2xpZGVyIHRvIHNlZSB0aGUgMzAtZGF5IEZvcmVjYXN0IHByZXZpZXcgb2Ygb3V0YnJlYWsgcmlzayB2cy4gdHJhZGUgZGlzcnVwdGlvbiEnLFxuICAgIGhpZ2hsaWdodFNlbGVjdG9yOiAnW2RhdGEtc2VjdGlvbj1cInBvbGljeVwiXScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1JlYWQgdGhlIEVwaWRlbWlvbG9naWNhbCBHcmFwaHMnLFxuICAgIGJvZHk6ICdXYXRjaCB0aGUgYW1iZXIgSW5jdWJhdGluZyBjdXJ2ZSAoaGlkZGVuIGNhc2VzKSBhbmQgY3JpbXNvbiBBY3RpdmUgQ2FzZXMgY3VydmUgYWdhaW5zdCB5b3VyIFN1cHBsaWVzICYgVHJhZGUgZ3JhcGguIExvbmdlciBob2xkcyBjYXRjaCBoaWRkZW4gb3V0YnJlYWtzIGJlZm9yZSB0aGV5IHJlYWNoIHRoZSBjaXR5LicsXG4gICAgaGlnaGxpZ2h0U2VsZWN0b3I6ICdbZGF0YS1zZWN0aW9uPVwiZ3JhcGhzXCJdJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnU3Vydml2ZSAxMjAgRGF5cyB0byBXaW4nLFxuICAgIGJvZHk6ICdBcyB3ZWVrcyBwYXNzLCB5b3Ugd2lsbCB1bmxvY2sgcmVhbC13b3JsZCBwb3J0IHRvb2xzIGxpa2UgUmlzayBBbGVydHMgYW5kIENhcmdvIFNlcGFyYXRpb24uIENsaWNrIFwiU3RhcnQgR292ZXJuaW5nXCIgdG8gdW5wYXVzZSB0aW1lIGFuZCBndWlkZSBSYWd1c2Egc2FmZWx5IHRocm91Z2ggdGhlIHdhdmUhJyxcbiAgICBoaWdobGlnaHRTZWxlY3RvcjogJy5zcGVlZC1jb250cm9scycsXG4gIH0sXG5dO1xuIiwgImltcG9ydCB7IENBUkdPX1BST0ZJTEVTLCBMQVpBUkVUVE9fUE9TLCBPUklHSU5fUE9SVFMsIFBPUlRTLCBSQUdVU0FfUE9TLCBTSElQX05BTUVTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7XG4gIEJpbGxPZkhlYWx0aCxcbiAgQ2FyZ29UeXBlLFxuICBDb25jZXB0SWQsXG4gIEZvcmVjYXN0UmVzdWx0LFxuICBJbmZlY3Rpb25TdGF0ZSxcbiAgTWFwUG9pbnQsXG4gIFBvcnRJZCxcbiAgU2hpcCxcbiAgU2ltU3RhdGUsXG4gIFdvcmtmbG93SWQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUNhbGxiYWNrcyB7XG4gIG9uU2hpcEFycml2ZWQ/OiAoc2hpcDogU2hpcCkgPT4gdm9pZDtcbiAgb25JbmZlY3Rpb25EZXRlY3RlZD86IChzaGlwOiBTaGlwKSA9PiB2b2lkO1xuICBvbk91dGJyZWFrSW5DaXR5PzogKCkgPT4gdm9pZDtcbiAgb25Xb3JrZmxvd1VubG9ja2VkPzogKGlkOiBXb3JrZmxvd0lkKSA9PiB2b2lkO1xuICBvbkNvbmNlcHRUcmlnZ2VyZWQ/OiAoaWQ6IENvbmNlcHRJZCkgPT4gdm9pZDtcbiAgb25BY3Rpb25GZWVkYmFjaz86ICgpID0+IHZvaWQ7XG59XG5cbmNvbnN0IE1PTlRIX05BTUVTID0gWydKYW4nLCAnRmViJywgJ01hcicsICdBcHInLCAnTWF5JywgJ0p1bicsICdKdWwnLCAnQXVnJywgJ1NlcCcsICdPY3QnLCAnTm92JywgJ0RlYyddO1xuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0Q2FsZW5kYXJEYXRlKGRheTogbnVtYmVyKTogc3RyaW5nIHtcbiAgLy8gU3RhcnRzIE9jdCAxLCAxMzQ3XG4gIGNvbnN0IHRvdGFsRGF5cyA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoZGF5KSAtIDEpO1xuICBjb25zdCBzdGFydE1vbnRoSW5kZXggPSA5OyAvLyBPY3QgKDAtaW5kZXhlZClcbiAgY29uc3QgbW9udGhPZmZzZXQgPSBNYXRoLmZsb29yKHRvdGFsRGF5cyAvIDMwKTtcbiAgY29uc3QgeWVhciA9IDEzNDcgKyBNYXRoLmZsb29yKChzdGFydE1vbnRoSW5kZXggKyBtb250aE9mZnNldCkgLyAxMik7XG4gIGNvbnN0IG1vbnRoID0gTU9OVEhfTkFNRVNbKHN0YXJ0TW9udGhJbmRleCArIG1vbnRoT2Zmc2V0KSAlIDEyXTtcbiAgcmV0dXJuIGAke21vbnRofSAke3llYXJ9YDtcbn1cblxuLyoqIERldGVybWluaXN0aWMtaXNoIHNlZWRlZCBQUk5HIGZvciBjb25zaXN0ZW50IHRlc3RpbmcgJiBwbGF5ICovXG5jbGFzcyBSbmcge1xuICBwcml2YXRlIHNlZWQ6IG51bWJlcjtcbiAgY29uc3RydWN0b3Ioc2VlZCA9IDEzNDcwMSkge1xuICAgIHRoaXMuc2VlZCA9IHNlZWQgPj4+IDA7XG4gIH1cbiAgbmV4dCgpOiBudW1iZXIge1xuICAgIGxldCB0ID0gKHRoaXMuc2VlZCArPSAweDZkMmI3OWY1KTtcbiAgICB0ID0gTWF0aC5pbXVsKHQgXiAodCA+Pj4gMTUpLCB0IHwgMSk7XG4gICAgdCBePSB0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIHQgfCA2MSk7XG4gICAgcmV0dXJuICgodCBeICh0ID4+PiAxNCkpID4+PiAwKSAvIDQyOTQ5NjcyOTY7XG4gIH1cbiAgcmFuZ2UobWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICByZXR1cm4gbWluICsgdGhpcy5uZXh0KCkgKiAobWF4IC0gbWluKTtcbiAgfVxuICBwaWNrPFQ+KGFycjogcmVhZG9ubHkgVFtdKTogVCB7XG4gICAgcmV0dXJuIGFycltNYXRoLmZsb29yKHRoaXMubmV4dCgpICogYXJyLmxlbmd0aCldO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRQb3J0Q3VycmVudFJpc2socG9ydElkOiBQb3J0SWQsIGRheTogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgcG9ydCA9IFBPUlRTW3BvcnRJZF07XG4gIGlmICghcG9ydCB8fCBwb3J0SWQgPT09ICdyYWd1c2EnKSByZXR1cm4gMDtcbiAgLy8gQmVsbC1zaGFwZWQgcGxhZ3VlIHdhdmUgdHJhdmVsaW5nIHdlc3QgYWNyb3NzIDEzNDctMTM0OFxuICBjb25zdCBkaXN0ID0gKGRheSAtIHBvcnQucGVha0RheSkgLyAzNDtcbiAgY29uc3Qgd2F2ZSA9IE1hdGguZXhwKC0wLjUgKiBkaXN0ICogZGlzdCk7XG4gIHJldHVybiBNYXRoLm1pbigwLjg4LCBNYXRoLm1heCgwLjA2LCBwb3J0LmJhc2VSaXNrICogKDAuMzUgKyAwLjg1ICogd2F2ZSkpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNoaXBNYXBQb3Moc2hpcDogU2hpcCk6IE1hcFBvaW50IHtcbiAgY29uc3QgcG9ydCA9IFBPUlRTW3NoaXAub3JpZ2luXTtcbiAgaWYgKHNoaXAuc3RhdHVzID09PSAnc2FpbGluZycpIHtcbiAgICByZXR1cm4gc2FtcGxlUG9seWxpbmUocG9ydC5yb3V0ZVRvUmFndXNhLCBzaGlwLnZveWFnZVByb2dyZXNzKTtcbiAgfVxuICBpZiAoc2hpcC5zdGF0dXMgPT09ICdhcnJpdmVkJyB8fCBzaGlwLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnKSB7XG4gICAgLy8gU3ByZWFkIGFuY2hvcmVkIHNoaXBzIGNsZWFubHkgYXJvdW5kIExhemFyZXR0byBvdXRlciBhbmNob3JhZ2VcbiAgICBjb25zdCBhbmdsZSA9IChzaGlwLmFuY2hvclNsb3QgJSA4KSAqIChNYXRoLlBJIC8gNCkgKyAwLjM1O1xuICAgIGNvbnN0IHJhZGl1cyA9IDAuMDIyICsgTWF0aC5mbG9vcihzaGlwLmFuY2hvclNsb3QgLyA4KSAqIDAuMDE1O1xuICAgIHJldHVybiB7XG4gICAgICB1OiBMQVpBUkVUVE9fUE9TLnUgKyBNYXRoLmNvcyhhbmdsZSkgKiByYWRpdXMgKiAwLjksXG4gICAgICB2OiBMQVpBUkVUVE9fUE9TLnYgKyBNYXRoLnNpbihhbmdsZSkgKiByYWRpdXMgKiAxLjE1LFxuICAgIH07XG4gIH1cbiAgaWYgKHNoaXAuc3RhdHVzID09PSAnY2xlYXJlZCcpIHtcbiAgICBjb25zdCB0ID0gTWF0aC5taW4oMSwgc2hpcC5kZXBhcnRUaW1lciAvIDEuNSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHU6IExBWkFSRVRUT19QT1MudSArIChSQUdVU0FfUE9TLnUgLSBMQVpBUkVUVE9fUE9TLnUpICogdCxcbiAgICAgIHY6IExBWkFSRVRUT19QT1MudiArIChSQUdVU0FfUE9TLnYgLSBMQVpBUkVUVE9fUE9TLnYpICogdCxcbiAgICB9O1xuICB9XG4gIC8vIHR1cm5lZF9hd2F5OiBzYWlsIGJhY2sgb3V0IGludG8gdGhlIEFkcmlhdGljXG4gIGNvbnN0IHQgPSBNYXRoLm1pbigxLCBzaGlwLmRlcGFydFRpbWVyIC8gMS44KTtcbiAgcmV0dXJuIHtcbiAgICB1OiBMQVpBUkVUVE9fUE9TLnUgLSAwLjA1NSAqIHQsXG4gICAgdjogTEFaQVJFVFRPX1BPUy52ICsgMC4wNjUgKiB0LFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FtcGxlUG9seWxpbmUocG9pbnRzOiBNYXBQb2ludFtdLCB0OiBudW1iZXIpOiBNYXBQb2ludCB7XG4gIGlmIChwb2ludHMubGVuZ3RoID09PSAwKSByZXR1cm4geyB1OiAwLjUsIHY6IDAuNSB9O1xuICBpZiAocG9pbnRzLmxlbmd0aCA9PT0gMSB8fCB0IDw9IDApIHJldHVybiBwb2ludHNbMF07XG4gIGlmICh0ID49IDEpIHJldHVybiBwb2ludHNbcG9pbnRzLmxlbmd0aCAtIDFdO1xuXG4gIGxldCB0b3RhbExlbiA9IDA7XG4gIGNvbnN0IHNlZ0xlbnM6IG51bWJlcltdID0gW107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IGR4ID0gcG9pbnRzW2kgKyAxXS51IC0gcG9pbnRzW2ldLnU7XG4gICAgY29uc3QgZHkgPSBwb2ludHNbaSArIDFdLnYgLSBwb2ludHNbaV0udjtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgc2VnTGVucy5wdXNoKGxlbik7XG4gICAgdG90YWxMZW4gKz0gbGVuO1xuICB9XG5cbiAgbGV0IHRhcmdldCA9IHQgKiB0b3RhbExlbjtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBzZWdMZW5zLmxlbmd0aDsgaSsrKSB7XG4gICAgaWYgKHRhcmdldCA8PSBzZWdMZW5zW2ldIHx8IGkgPT09IHNlZ0xlbnMubGVuZ3RoIC0gMSkge1xuICAgICAgY29uc3QgbG9jYWxUID0gc2VnTGVuc1tpXSA+IDAgPyB0YXJnZXQgLyBzZWdMZW5zW2ldIDogMDtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHU6IHBvaW50c1tpXS51ICsgKHBvaW50c1tpICsgMV0udSAtIHBvaW50c1tpXS51KSAqIGxvY2FsVCxcbiAgICAgICAgdjogcG9pbnRzW2ldLnYgKyAocG9pbnRzW2kgKyAxXS52IC0gcG9pbnRzW2ldLnYpICogbG9jYWxULFxuICAgICAgfTtcbiAgICB9XG4gICAgdGFyZ2V0IC09IHNlZ0xlbnNbaV07XG4gIH1cbiAgcmV0dXJuIHBvaW50c1twb2ludHMubGVuZ3RoIC0gMV07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlRm9yZWNhc3Qoc3RhdGU6IFNpbVN0YXRlLCBwb2xpY3lEYXlzOiBudW1iZXIpOiBGb3JlY2FzdFJlc3VsdCB7XG4gIC8vIEVtcGlyaWNhbCBlcGlkZW1pb2xvZ2ljYWwgZGV0ZWN0aW9uIGN1cnZlOlxuICAvLyAwZCBjYXRjaGVzIH4wJSwgMTVkIGNhdGNoZXMgfjQ4JSwgMzBkIChUcmVudGlubykgY2F0Y2hlcyB+ODglLCA0MGQgKFF1YXJhbnRpbmUpIGNhdGNoZXMgfjk3JVxuICBjb25zdCBjYXRjaFJhdGUgPSBwb2xpY3lEYXlzIDw9IDAgPyAwLjA1IDogMSAtIE1hdGguZXhwKC1NYXRoLnBvdyhwb2xpY3lEYXlzIC8gMTguNSwgMS40NSkpO1xuICBjb25zdCBhdmdPcmlnaW5SaXNrID1cbiAgICBPUklHSU5fUE9SVFMucmVkdWNlKChzdW0sIHApID0+IHN1bSArIGdldFBvcnRDdXJyZW50UmlzayhwLCBzdGF0ZS5kYXkgKyAxNSksIDApIC8gT1JJR0lOX1BPUlRTLmxlbmd0aDtcblxuICBjb25zdCBvdXRicmVha1Jpc2tQY3QgPSBNYXRoLnJvdW5kKE1hdGgubWluKDk2LCBNYXRoLm1heCgyLCAoMSAtIGNhdGNoUmF0ZSkgKiBhdmdPcmlnaW5SaXNrICogMTQ1ICsgKHN0YXRlLmNpdHlTeW1wdG9tYXRpYyA+IDI1ID8gMTggOiAwKSkpKTtcbiAgY29uc3QgY2FyZ29SZWxpZWYgPSBzdGF0ZS51bmxvY2tlZFdvcmtmbG93cy5pbmNsdWRlcygnY2FyZ29fc2VwYXJhdGlvbicpID8gMC42OCA6IDEuMDtcbiAgY29uc3QgdHJhZGVEaXNydXB0aW9uUGN0ID0gTWF0aC5yb3VuZChNYXRoLm1pbig3MiwgTWF0aC5tYXgoMCwgKHBvbGljeURheXMgLyA0NSkgKiA1NCAqIGNhcmdvUmVsaWVmKSkpO1xuXG4gIGxldCBzdW1tYXJ5ID0gJyc7XG4gIGlmIChwb2xpY3lEYXlzID09PSAwKSB7XG4gICAgc3VtbWFyeSA9ICdPcGVuIHBvcnQgbWF4aW1pemVzIHRyYWRlIGFuZCBncmFpbiBmbG93LCBidXQgaGlkZGVuIGluY3ViYXRpbmcgcGxhZ3VlIHdpbGwgc2xpcCBpbnRvIFJhZ3VzYSB1bmNoZWNrZWQuJztcbiAgfSBlbHNlIGlmIChwb2xpY3lEYXlzIDwgMTgpIHtcbiAgICBzdW1tYXJ5ID0gJ1Nob3J0IGhvbGQgY2F0Y2hlcyBlYXJseSBmZXZlcnMsIGJ1dCBzbG93ZXIgc2hpcGJvYXJkIHJhdC1mbGVhLWNyZXcgY2hhaW5zIHdpbGwgc3RpbGwgYnJlYWNoIHRoZSBoYXJib3IuJztcbiAgfSBlbHNlIGlmIChwb2xpY3lEYXlzIDw9IDMzKSB7XG4gICAgc3VtbWFyeSA9XG4gICAgICBcIkR1YnJvdm5paydzIH4zMC1kYXkgdHJlbnRpbm8gY2F0Y2hlcyBtb3N0IG9uYm9hcmQgb3V0YnJlYWtzIHdoaWxlIGtlZXBpbmcgdml0YWwgZ3JhaW4gYW5kIHNwaWNlIHRyYWRlIGFsaXZlLlwiO1xuICB9IGVsc2UgaWYgKHBvbGljeURheXMgPD0gNDIpIHtcbiAgICBzdW1tYXJ5ID1cbiAgICAgIFwiVmVuaWNlJ3MgfjQwLWRheSBxdWFyYW50aW5lIHN0b3BzIG5lYXJseSBhbGwgaGlkZGVuIHRyYW5zbWlzc2lvbiwgYXQgdGhlIGNvc3Qgb2Ygc2xvd2VyIHN1cHBsaWVzIGFuZCByZXZlbnVlLlwiO1xuICB9IGVsc2Uge1xuICAgIHN1bW1hcnkgPSAnRXh0ZW5kZWQgNDUtZGF5IGhvbGQgb2ZmZXJzIG1heGltdW0gY29udGFpbm1lbnQsIGJ1dCByaXNrcyBzZXZlcmUgc3VwcGx5IHNob3J0YWdlcyB3aXRob3V0IENhcmdvIFNlcGFyYXRpb24uJztcbiAgfVxuXG4gIC8vIFByb2plY3QgMzAgZnV0dXJlIGRheXMgZnJvbSBjdXJyZW50IGNpdHkgbWV0cmljc1xuICBjb25zdCBwcm9qZWN0ZWRJbmN1YmF0aW5nOiBudW1iZXJbXSA9IFtdO1xuICBjb25zdCBwcm9qZWN0ZWRTeW1wdG9tYXRpYzogbnVtYmVyW10gPSBbXTtcbiAgY29uc3QgcHJvamVjdGVkRm9vZDogbnVtYmVyW10gPSBbXTtcbiAgY29uc3QgcHJvamVjdGVkVHJhZGU6IG51bWJlcltdID0gW107XG5cbiAgbGV0IGluYyA9IHN0YXRlLmNpdHlJbmN1YmF0aW5nO1xuICBsZXQgc3ltID0gc3RhdGUuY2l0eVN5bXB0b21hdGljO1xuICBsZXQgZm9vZCA9IHN0YXRlLmZvb2RTdXBwbHk7XG4gIGxldCB0cmFkZSA9IHN0YXRlLnRyYWRlVm9sdW1lO1xuXG4gIC8vIEV4cGVjdGVkIG5ldyBsZWFrZWQgY2FzZXMgcGVyIGRheSBiYXNlZCBvbiBjYXRjaFJhdGVcbiAgY29uc3QgZGFpbHlMZWFrID0gKDEgLSBjYXRjaFJhdGUpICogYXZnT3JpZ2luUmlzayAqIDUuMjtcbiAgY29uc3QgdGFyZ2V0VHJhZGUgPSBNYXRoLm1heCgyMiwgOTIgLSB0cmFkZURpc3J1cHRpb25QY3QgKiAxLjA1KTtcbiAgY29uc3QgZGFpbHlGb29kRGVsdGEgPSAodGFyZ2V0VHJhZGUgLSA1NikgKiAwLjA0NTtcblxuICBmb3IgKGxldCBkID0gMTsgZCA8PSAzMDsgZCsrKSB7XG4gICAgY29uc3QgbmV3U2Vjb25kYXJ5ID0gKHN5bSAqIDAuMDQ1ICsgaW5jICogMC4wMjUpICogKDEgLSBNYXRoLm1pbigwLjY1LCBwb2xpY3lEYXlzIC8gNzApKTtcbiAgICBjb25zdCBiZWNhbWVTeW0gPSBpbmMgKiAwLjE3O1xuICAgIGNvbnN0IHJlc29sdmVkID0gc3ltICogMC4xNDtcbiAgICBpbmMgPSBNYXRoLm1heCgwLCBpbmMgKyBkYWlseUxlYWsgKyBuZXdTZWNvbmRhcnkgLSBiZWNhbWVTeW0pO1xuICAgIHN5bSA9IE1hdGgubWF4KDAsIHN5bSArIGJlY2FtZVN5bSAtIHJlc29sdmVkKTtcbiAgICB0cmFkZSA9IHRyYWRlICsgKHRhcmdldFRyYWRlIC0gdHJhZGUpICogMC4xMjtcbiAgICBmb29kID0gTWF0aC5tYXgoNSwgTWF0aC5taW4oMTAwLCBmb29kICsgZGFpbHlGb29kRGVsdGEpKTtcblxuICAgIHByb2plY3RlZEluY3ViYXRpbmcucHVzaChNYXRoLnJvdW5kKGluYykpO1xuICAgIHByb2plY3RlZFN5bXB0b21hdGljLnB1c2goTWF0aC5yb3VuZChzeW0pKTtcbiAgICBwcm9qZWN0ZWRGb29kLnB1c2goTWF0aC5yb3VuZChmb29kKSk7XG4gICAgcHJvamVjdGVkVHJhZGUucHVzaChNYXRoLnJvdW5kKHRyYWRlKSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHBvbGljeURheXMsXG4gICAgb3V0YnJlYWtSaXNrUGN0LFxuICAgIHRyYWRlRGlzcnVwdGlvblBjdCxcbiAgICBzdW1tYXJ5LFxuICAgIHByb2plY3RlZEluY3ViYXRpbmcsXG4gICAgcHJvamVjdGVkU3ltcHRvbWF0aWMsXG4gICAgcHJvamVjdGVkRm9vZCxcbiAgICBwcm9qZWN0ZWRUcmFkZSxcbiAgfTtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb24ge1xuICBzdGF0ZTogU2ltU3RhdGU7XG4gIHByaXZhdGUgcm5nID0gbmV3IFJuZygxMzQ3MTApO1xuICBwcml2YXRlIGNhbGxiYWNrczogU2ltQ2FsbGJhY2tzO1xuICBwcml2YXRlIGNhbGxvdXRJZCA9IDE7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBTaW1DYWxsYmFja3MgPSB7fSkge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgICB0aGlzLnNlZWRJbml0aWFsU2hpcHMoKTtcbiAgfVxuXG4gIGNyZWF0ZUluaXRpYWxTdGF0ZShzY3JlZW46IFNpbVN0YXRlWydzY3JlZW4nXSk6IFNpbVN0YXRlIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuLFxuICAgICAgZGF5OiAxLFxuICAgICAgZGF5RnJhY3Rpb246IDAsXG4gICAgICBzcGVlZDogMSxcbiAgICAgIHBhdXNlZDogZmFsc2UsXG4gICAgICBlbmRsZXNzTW9kZTogZmFsc2UsXG4gICAgICBjYW1wYWlnblRhcmdldERheXM6IDEyMCxcblxuICAgICAgcG9saWN5RGF5czogMzAsXG4gICAgICBhdXRvQXBwbHlQb2xpY3k6IHRydWUsXG4gICAgICBwb2xpY3lIaXN0b3J5U3VtOiAzMCxcbiAgICAgIHBvbGljeUhpc3RvcnlDb3VudDogMSxcblxuICAgICAgY2l0eVBvcHVsYXRpb246IDEwMDAwLFxuICAgICAgY2l0eUluY3ViYXRpbmc6IDAsXG4gICAgICBjaXR5U3ltcHRvbWF0aWM6IDAsXG4gICAgICBjaXR5UmVjb3ZlcmVkOiAwLFxuICAgICAgY2l0eURlYXRoczogMCxcbiAgICAgIHBlYWtTeW1wdG9tYXRpYzogMCxcbiAgICAgIGZvb2RTdXBwbHk6IDg2LFxuICAgICAgdHJlYXN1cnk6IDEyMDAsXG4gICAgICB0cmFkZVZvbHVtZTogNzQsXG4gICAgICByZXB1dGF0aW9uOiA4MixcblxuICAgICAgc2hpcHNDbGVhcmVkOiAwLFxuICAgICAgc2hpcHNRdWFyYW50aW5lZDogMCxcbiAgICAgIHNoaXBzVHVybmVkQXdheTogMCxcbiAgICAgIG91dGJyZWFrc0NhdWdodEluSG9sZDogMCxcbiAgICAgIG91dGJyZWFrc0xlYWtlZDogMCxcblxuICAgICAgbmV4dFNoaXBJZDogMSxcbiAgICAgIHNoaXBzOiBbXSxcbiAgICAgIHNlbGVjdGVkU2hpcElkOiBudWxsLFxuICAgICAgc3Bhd25Db29sZG93bkRheXM6IDIuMixcbiAgICAgIGhpc3Rvcnk6IFtcbiAgICAgICAge1xuICAgICAgICAgIGRheTogMSxcbiAgICAgICAgICBjaXR5SW5jdWJhdGluZzogMCxcbiAgICAgICAgICBjaXR5U3ltcHRvbWF0aWM6IDAsXG4gICAgICAgICAgY2l0eURlYXRoczogMCxcbiAgICAgICAgICBmb29kU3VwcGx5OiA4NixcbiAgICAgICAgICB0cmFkZVZvbHVtZTogNzQsXG4gICAgICAgICAgdHJlYXN1cnk6IDEyMDAsXG4gICAgICAgICAgcG9saWN5RGF5czogMzAsXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgICAgY2FsbG91dHM6IFtdLFxuXG4gICAgICB1bmxvY2tlZFdvcmtmbG93czogW10sXG4gICAgICB1bmxvY2tlZENvbmNlcHRzOiBbXSxcbiAgICAgIHBlbmRpbmdDb25jZXB0UXVldWU6IFtdLFxuICAgICAgYWN0aXZlQ29uY2VwdDogbnVsbCxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiBmYWxzZSxcbiAgICAgIHR1dG9yaWFsU3RlcDogMCxcbiAgICAgIGVuZFJlYXNvbjogJycsXG4gICAgICBzY29yZTogMCxcbiAgICB9O1xuICB9XG5cbiAgcmVzZXQoc3RhcnRUdXRvcmlhbCA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLnJuZyA9IG5ldyBSbmcoMTM0NzEwICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOTk5KSk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSA9IHN0YXJ0VHV0b3JpYWw7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSAwO1xuICAgIHRoaXMuc3RhdGUucGF1c2VkID0gc3RhcnRUdXRvcmlhbDtcbiAgICB0aGlzLnNlZWRJbml0aWFsU2hpcHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZEluaXRpYWxTaGlwcygpOiB2b2lkIHtcbiAgICAvLyBTZWVkIDMgc2hpcHMgYWxyZWFkeSBzYWlsaW5nIGFjcm9zcyB0aGUgTWVkaXRlcnJhbmVhbiBzbyB0aGUgbWFwIGlzIGFsaXZlIGltbWVkaWF0ZWx5XG4gICAgY29uc3QgaW5pdGlhbFNwZWNzOiBBcnJheTx7IG9yaWdpbjogUG9ydElkOyBwcm9ncmVzczogbnVtYmVyOyBpbmZlY3RlZDogYm9vbGVhbjsgY2FyZ286IENhcmdvVHlwZSB9PiA9IFtcbiAgICAgIHsgb3JpZ2luOiAndmVuaWNlJywgcHJvZ3Jlc3M6IDAuNzIsIGluZmVjdGVkOiBmYWxzZSwgY2FyZ286ICdHcmFpbicgfSxcbiAgICAgIHsgb3JpZ2luOiAnY29uc3RhbnRpbm9wbGUnLCBwcm9ncmVzczogMC40NSwgaW5mZWN0ZWQ6IHRydWUsIGNhcmdvOiAnU3BpY2VzJyB9LFxuICAgICAgeyBvcmlnaW46ICdhbGV4YW5kcmlhJywgcHJvZ3Jlc3M6IDAuMjUsIGluZmVjdGVkOiBmYWxzZSwgY2FyZ286ICdTaWxrICYgQ2xvdGgnIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHNwZWMgb2YgaW5pdGlhbFNwZWNzKSB7XG4gICAgICBjb25zdCBzaGlwID0gdGhpcy5jcmVhdGVTaGlwKHNwZWMub3JpZ2luLCBzcGVjLmluZmVjdGVkLCBzcGVjLmNhcmdvKTtcbiAgICAgIHNoaXAudm95YWdlUHJvZ3Jlc3MgPSBzcGVjLnByb2dyZXNzO1xuICAgICAgdGhpcy5zdGF0ZS5zaGlwcy5wdXNoKHNoaXApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU2hpcChvcmlnaW46IFBvcnRJZCwgZm9yY2VJbmZlY3RlZD86IGJvb2xlYW4sIGZvcmNlQ2FyZ28/OiBDYXJnb1R5cGUpOiBTaGlwIHtcbiAgICBjb25zdCBwb3J0ID0gUE9SVFNbb3JpZ2luXTtcbiAgICBjb25zdCByaXNrID0gZ2V0UG9ydEN1cnJlbnRSaXNrKG9yaWdpbiwgdGhpcy5zdGF0ZS5kYXkpO1xuICAgIGNvbnN0IGlzSW5mZWN0ZWQgPSBmb3JjZUluZmVjdGVkICE9PSB1bmRlZmluZWQgPyBmb3JjZUluZmVjdGVkIDogdGhpcy5ybmcubmV4dCgpIDwgcmlzaztcbiAgICBjb25zdCBjYXJnbyA9IGZvcmNlQ2FyZ28gPz8gdGhpcy5ybmcucGljayhwb3J0LnByZWZlcnJlZENhcmdvcyk7XG4gICAgY29uc3QgcHJvZmlsZSA9IENBUkdPX1BST0ZJTEVTW2NhcmdvXTtcblxuICAgIGxldCB0cnVlU3RhdGU6IEluZmVjdGlvblN0YXRlID0gJ2hlYWx0aHknO1xuICAgIGxldCBkYXlzVW50aWxTeW1wdG9tcyA9IDk5OTtcbiAgICBsZXQgYmlsbE9mSGVhbHRoOiBCaWxsT2ZIZWFsdGggPSAnQ2xlYW4nO1xuXG4gICAgaWYgKGlzSW5mZWN0ZWQpIHtcbiAgICAgIC8vIE1vZGVsIHJlYWxpc3RpYyBvbmJvYXJkIGluY3ViYXRpb24gKyBzZWNvbmRhcnkgcmF0LWZsZWEtY3JldyBjaGFpbnMgKDQgdG8gMzggZGF5cylcbiAgICAgIGNvbnN0IHJvbGwgPSB0aGlzLnJuZy5uZXh0KCk7XG4gICAgICBpZiAocm9sbCA8IDAuMjIpIHtcbiAgICAgICAgdHJ1ZVN0YXRlID0gJ3N5bXB0b21hdGljJztcbiAgICAgICAgZGF5c1VudGlsU3ltcHRvbXMgPSAwO1xuICAgICAgfSBlbHNlIGlmIChyb2xsIDwgMC44NSkge1xuICAgICAgICB0cnVlU3RhdGUgPSAnaW5jdWJhdGluZyc7XG4gICAgICAgIGRheXNVbnRpbFN5bXB0b21zID0gTWF0aC5yb3VuZCh0aGlzLnJuZy5yYW5nZSg0LCAyNykpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmFyZSBsb25nIHNlY29uZGFyeSBjaGFpbiBjYXVnaHQgYnkgNDAtZGF5IFZlbmV0aWFuIHF1YXJhbnRpbmUhXG4gICAgICAgIHRydWVTdGF0ZSA9ICdpbmN1YmF0aW5nJztcbiAgICAgICAgZGF5c1VudGlsU3ltcHRvbXMgPSBNYXRoLnJvdW5kKHRoaXMucm5nLnJhbmdlKDI5LCAzOCkpO1xuICAgICAgfVxuXG4gICAgICBpZiAocmlzayA+IDAuNTUgJiYgdGhpcy5ybmcubmV4dCgpIDwgMC41NSkge1xuICAgICAgICBiaWxsT2ZIZWFsdGggPSAnUGxhZ3VlIFJlcG9ydGVkJztcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5ybmcubmV4dCgpIDwgMC41KSB7XG4gICAgICAgIGJpbGxPZkhlYWx0aCA9ICdTdXNwZWN0JztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJpbGxPZkhlYWx0aCA9ICdVbnZlcmlmaWVkJztcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHJpc2sgPiAwLjUgJiYgdGhpcy5ybmcubmV4dCgpIDwgMC4zNSkge1xuICAgICAgICBiaWxsT2ZIZWFsdGggPSAnVW52ZXJpZmllZCc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBiaWxsT2ZIZWFsdGggPSAnQ2xlYW4nO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGlkID0gdGhpcy5zdGF0ZS5uZXh0U2hpcElkKys7XG4gICAgY29uc3QgbmFtZSA9IFNISVBfTkFNRVNbKGlkIC0gMSkgJSBTSElQX05BTUVTLmxlbmd0aF07XG4gICAgY29uc3Qgc2xvdCA9IHRoaXMuZmluZEZyZWVBbmNob3JTbG90KCk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgaWQsXG4gICAgICBuYW1lLFxuICAgICAgb3JpZ2luLFxuICAgICAgY2FyZ28sXG4gICAgICBjYXJnb1ZhbHVlOiBNYXRoLnJvdW5kKHByb2ZpbGUudmFsdWUgKiB0aGlzLnJuZy5yYW5nZSgwLjksIDEuMTUpKSxcbiAgICAgIGZvb2RCb251czogcHJvZmlsZS5mb29kLFxuICAgICAgY3Jld0NvdW50OiBNYXRoLnJvdW5kKHRoaXMucm5nLnJhbmdlKDE2LCAzNikpLFxuICAgICAgYmlsbE9mSGVhbHRoLFxuICAgICAgc3RhdHVzOiAnc2FpbGluZycsXG4gICAgICB2b3lhZ2VQcm9ncmVzczogMCxcbiAgICAgIHZveWFnZUR1cmF0aW9uRGF5czogcG9ydC52b3lhZ2VEYXlzLFxuICAgICAgdHJ1ZVN0YXRlLFxuICAgICAgZGF5c1VudGlsU3ltcHRvbXMsXG4gICAgICBkYXlzSGVsZDogMCxcbiAgICAgIHRhcmdldEhvbGREYXlzOiB0aGlzLnN0YXRlLnBvbGljeURheXMsXG4gICAgICBpbnNwZWN0ZWQ6IGZhbHNlLFxuICAgICAgc3ltcHRvbXNEZXRlY3RlZDogZmFsc2UsXG4gICAgICBjYXJnb1VubG9hZGVkOiBmYWxzZSxcbiAgICAgIGFuY2hvclNsb3Q6IHNsb3QsXG4gICAgICBkZXBhcnRUaW1lcjogMCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kRnJlZUFuY2hvclNsb3QoKTogbnVtYmVyIHtcbiAgICBjb25zdCB1c2VkID0gbmV3IFNldChcbiAgICAgIHRoaXMuc3RhdGUuc2hpcHNcbiAgICAgICAgLmZpbHRlcigocykgPT4gcy5zdGF0dXMgPT09ICdhcnJpdmVkJyB8fCBzLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnKVxuICAgICAgICAubWFwKChzKSA9PiBzLmFuY2hvclNsb3QpXG4gICAgKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcbiAgICAgIGlmICghdXNlZC5oYXMoaSkpIHJldHVybiBpO1xuICAgIH1cbiAgICByZXR1cm4gMDtcbiAgfVxuXG4gIHNldFBvbGljeURheXMoZGF5czogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDQ1LCBNYXRoLnJvdW5kKGRheXMpKSk7XG4gICAgdGhpcy5zdGF0ZS5wb2xpY3lEYXlzID0gY2xhbXBlZDtcbiAgICBpZiAoY2xhbXBlZCA9PT0gMzApIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3RyZW50aW5vJyk7XG4gICAgfSBlbHNlIGlmIChjbGFtcGVkID09PSA0MCkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgncXVhcmFudGluZScpO1xuICAgIH1cbiAgfVxuXG4gIHRyaWdnZXJDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS51bmxvY2tlZENvbmNlcHRzLmluY2x1ZGVzKGlkKSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUudW5sb2NrZWRDb25jZXB0cy5wdXNoKGlkKTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gRG9uJ3QgaW50ZXJydXB0IGFjdGl2ZSB0dXRvcmlhbDsgcXVldWUgaXQgZm9yIHJpZ2h0IGFmdGVyXG4gICAgaWYgKHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgfHwgdGhpcy5zdGF0ZS5hY3RpdmVDb25jZXB0ICE9PSBudWxsKSB7XG4gICAgICBpZiAoIXRoaXMuc3RhdGUucGVuZGluZ0NvbmNlcHRRdWV1ZS5pbmNsdWRlcyhpZCkpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5wZW5kaW5nQ29uY2VwdFF1ZXVlLnB1c2goaWQpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ29uY2VwdCA9IGlkO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uQ29uY2VwdFRyaWdnZXJlZD8uKGlkKTtcbiAgfVxuXG4gIGRpc21pc3NBY3RpdmVDb25jZXB0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgaWYgKCF0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMuc3RhdGUucGVuZGluZ0NvbmNlcHRRdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBuZXh0ID0gdGhpcy5zdGF0ZS5wZW5kaW5nQ29uY2VwdFF1ZXVlLnNoaWZ0KCkhO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVDb25jZXB0ID0gbmV4dDtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQ29uY2VwdFRyaWdnZXJlZD8uKG5leHQpO1xuICAgIH1cbiAgfVxuXG4gIGZsdXNoUGVuZGluZ0NvbmNlcHQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMuc3RhdGUuYWN0aXZlQ29uY2VwdCA9PT0gbnVsbCAmJiB0aGlzLnN0YXRlLnBlbmRpbmdDb25jZXB0UXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgbmV4dCA9IHRoaXMuc3RhdGUucGVuZGluZ0NvbmNlcHRRdWV1ZS5zaGlmdCgpITtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlQ29uY2VwdCA9IG5leHQ7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkNvbmNlcHRUcmlnZ2VyZWQ/LihuZXh0KTtcbiAgICB9XG4gIH1cblxuICBhZGRDYWxsb3V0KHU6IG51bWJlciwgdjogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmNhbGxvdXRzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMuY2FsbG91dElkKyssXG4gICAgICB1LFxuICAgICAgdixcbiAgICAgIHRleHQsXG4gICAgICBjb2xvcixcbiAgICAgIGxpZmU6IDAsXG4gICAgICBtYXhMaWZlOiAyLjIsXG4gICAgfSk7XG4gIH1cblxuICAvLyAtLS0gUGxheWVyIFNoaXAgQWN0aW9ucyAtLS1cbiAgaW5zcGVjdFNoaXAoc2hpcElkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzaGlwID0gdGhpcy5zdGF0ZS5zaGlwcy5maW5kKChzKSA9PiBzLmlkID09PSBzaGlwSWQpO1xuICAgIGlmICghc2hpcCkgcmV0dXJuO1xuICAgIHNoaXAuaW5zcGVjdGVkID0gdHJ1ZTtcbiAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdiaWxsX29mX2hlYWx0aCcpO1xuICAgIGlmICh0aGlzLnN0YXRlLnVubG9ja2VkV29ya2Zsb3dzLmluY2x1ZGVzKCdzeW1wdG9tX3NjcmVlbmluZycpICYmIHNoaXAudHJ1ZVN0YXRlID09PSAnc3ltcHRvbWF0aWMnKSB7XG4gICAgICBzaGlwLnN5bXB0b21zRGV0ZWN0ZWQgPSB0cnVlO1xuICAgICAgY29uc3QgcG9zID0gZ2V0U2hpcE1hcFBvcyhzaGlwKTtcbiAgICAgIHRoaXMuYWRkQ2FsbG91dChwb3MudSwgcG9zLnYsICdGZXZlciBEZXRlY3RlZCEnLCAnIzllMmEyYicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25JbmZlY3Rpb25EZXRlY3RlZD8uKHNoaXApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkFjdGlvbkZlZWRiYWNrPy4oKTtcbiAgICB9XG4gIH1cblxuICBob2xkU2hpcEluUXVhcmFudGluZShzaGlwSWQ6IG51bWJlciwgaG9sZERheXM/OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzaGlwID0gdGhpcy5zdGF0ZS5zaGlwcy5maW5kKChzKSA9PiBzLmlkID09PSBzaGlwSWQpO1xuICAgIGlmICghc2hpcCB8fCAoc2hpcC5zdGF0dXMgIT09ICdhcnJpdmVkJyAmJiBzaGlwLnN0YXR1cyAhPT0gJ3F1YXJhbnRpbmUnKSkgcmV0dXJuO1xuICAgIHNoaXAuc3RhdHVzID0gJ3F1YXJhbnRpbmUnO1xuICAgIHNoaXAudGFyZ2V0SG9sZERheXMgPSBNYXRoLm1heCgxLCBob2xkRGF5cyA/PyBNYXRoLm1heCgxMCwgdGhpcy5zdGF0ZS5wb2xpY3lEYXlzKSk7XG4gICAgdGhpcy5zdGF0ZS5zaGlwc1F1YXJhbnRpbmVkKys7XG4gICAgY29uc3QgcG9zID0gZ2V0U2hpcE1hcFBvcyhzaGlwKTtcbiAgICB0aGlzLmFkZENhbGxvdXQocG9zLnUsIHBvcy52LCBgSGVsZCAke3NoaXAudGFyZ2V0SG9sZERheXN9ZGAsICcjYjg2YjE0Jyk7XG4gICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnaW5jdWJhdGlvbl9wZXJpb2QnKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vbkFjdGlvbkZlZWRiYWNrPy4oKTtcbiAgfVxuXG4gIHVubG9hZENhcmdvT25seShzaGlwSWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNoaXAgPSB0aGlzLnN0YXRlLnNoaXBzLmZpbmQoKHMpID0+IHMuaWQgPT09IHNoaXBJZCk7XG4gICAgaWYgKCFzaGlwIHx8IHNoaXAuY2FyZ29VbmxvYWRlZCB8fCAhdGhpcy5zdGF0ZS51bmxvY2tlZFdvcmtmbG93cy5pbmNsdWRlcygnY2FyZ29fc2VwYXJhdGlvbicpKSByZXR1cm47XG4gICAgaWYgKHNoaXAuc3RhdHVzICE9PSAncXVhcmFudGluZScgJiYgc2hpcC5zdGF0dXMgIT09ICdhcnJpdmVkJykgcmV0dXJuO1xuXG4gICAgc2hpcC5jYXJnb1VubG9hZGVkID0gdHJ1ZTtcbiAgICBjb25zdCBwYXJ0aWFsRHVjYXRzID0gTWF0aC5yb3VuZChzaGlwLmNhcmdvVmFsdWUgKiAwLjgpO1xuICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgKz0gcGFydGlhbER1Y2F0cztcbiAgICB0aGlzLnN0YXRlLmZvb2RTdXBwbHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuZm9vZFN1cHBseSArIHNoaXAuZm9vZEJvbnVzICogMC44NSk7XG4gICAgdGhpcy5zdGF0ZS50cmFkZVZvbHVtZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS50cmFkZVZvbHVtZSArIDgpO1xuICAgIGNvbnN0IHBvcyA9IGdldFNoaXBNYXBQb3Moc2hpcCk7XG4gICAgdGhpcy5hZGRDYWxsb3V0KHBvcy51LCBwb3MudiwgYENhcmdvICske3BhcnRpYWxEdWNhdHN9ZGAsICcjMWY1YzZlJyk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25BY3Rpb25GZWVkYmFjaz8uKCk7XG4gIH1cblxuICBjbGVhclNoaXBUb0RvY2soc2hpcElkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzaGlwID0gdGhpcy5zdGF0ZS5zaGlwcy5maW5kKChzKSA9PiBzLmlkID09PSBzaGlwSWQpO1xuICAgIGlmICghc2hpcCB8fCAoc2hpcC5zdGF0dXMgIT09ICdhcnJpdmVkJyAmJiBzaGlwLnN0YXR1cyAhPT0gJ3F1YXJhbnRpbmUnKSkgcmV0dXJuO1xuICAgIHNoaXAuc3RhdHVzID0gJ2NsZWFyZWQnO1xuICAgIHNoaXAuZGVwYXJ0VGltZXIgPSAwO1xuICAgIHRoaXMuc3RhdGUuc2hpcHNDbGVhcmVkKys7XG5cbiAgICBpZiAoIXNoaXAuY2FyZ29VbmxvYWRlZCkge1xuICAgICAgdGhpcy5zdGF0ZS50cmVhc3VyeSArPSBzaGlwLmNhcmdvVmFsdWU7XG4gICAgICB0aGlzLnN0YXRlLmZvb2RTdXBwbHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuZm9vZFN1cHBseSArIHNoaXAuZm9vZEJvbnVzKTtcbiAgICAgIHRoaXMuc3RhdGUudHJhZGVWb2x1bWUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUudHJhZGVWb2x1bWUgKyAxMSk7XG4gICAgICBzaGlwLmNhcmdvVW5sb2FkZWQgPSB0cnVlO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnJlcHV0YXRpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucmVwdXRhdGlvbiArIDIpO1xuXG4gICAgY29uc3QgcG9zID0gZ2V0U2hpcE1hcFBvcyhzaGlwKTtcbiAgICBpZiAoc2hpcC50cnVlU3RhdGUgPT09ICdpbmN1YmF0aW5nJyB8fCBzaGlwLnRydWVTdGF0ZSA9PT0gJ3N5bXB0b21hdGljJykge1xuICAgICAgLy8gSW5mZWN0ZWQgc2hpcCBlbnRlcnMgUmFndXNhIVxuICAgICAgY29uc3Qgc2VlZGVkID0gc2hpcC50cnVlU3RhdGUgPT09ICdzeW1wdG9tYXRpYycgPyAyOCA6IDE2O1xuICAgICAgdGhpcy5zdGF0ZS5jaXR5SW5jdWJhdGluZyArPSBzZWVkZWQ7XG4gICAgICB0aGlzLnN0YXRlLm91dGJyZWFrc0xlYWtlZCsrO1xuICAgICAgdGhpcy5hZGRDYWxsb3V0KHBvcy51LCBwb3MudiwgJ0hpZGRlbiBQbGFndWUgRW50ZXJlZCEnLCAnIzllMmEyYicpO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnYXN5bXB0b21hdGljJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbk91dGJyZWFrSW5DaXR5Py4oKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hZGRDYWxsb3V0KHBvcy51LCBwb3MudiwgYCske3NoaXAuY2FyZ29WYWx1ZX0gRHVjYXRzYCwgJyMyYTY4NDcnKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQWN0aW9uRmVlZGJhY2s/LigpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnN0YXRlLnNlbGVjdGVkU2hpcElkID09PSBzaGlwSWQpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRTaGlwSWQgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHR1cm5Bd2F5U2hpcChzaGlwSWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNoaXAgPSB0aGlzLnN0YXRlLnNoaXBzLmZpbmQoKHMpID0+IHMuaWQgPT09IHNoaXBJZCk7XG4gICAgaWYgKCFzaGlwIHx8IChzaGlwLnN0YXR1cyAhPT0gJ2Fycml2ZWQnICYmIHNoaXAuc3RhdHVzICE9PSAncXVhcmFudGluZScpKSByZXR1cm47XG4gICAgc2hpcC5zdGF0dXMgPSAndHVybmVkX2F3YXknO1xuICAgIHNoaXAuZGVwYXJ0VGltZXIgPSAwO1xuICAgIHRoaXMuc3RhdGUuc2hpcHNUdXJuZWRBd2F5Kys7XG4gICAgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uIC0gKHNoaXAuc3ltcHRvbXNEZXRlY3RlZCA/IDEgOiA2KSk7XG4gICAgdGhpcy5zdGF0ZS50cmFkZVZvbHVtZSA9IE1hdGgubWF4KDEwLCB0aGlzLnN0YXRlLnRyYWRlVm9sdW1lIC0gNik7XG5cbiAgICBjb25zdCBwb3MgPSBnZXRTaGlwTWFwUG9zKHNoaXApO1xuICAgIGlmIChzaGlwLnN5bXB0b21zRGV0ZWN0ZWQgfHwgc2hpcC50cnVlU3RhdGUgIT09ICdoZWFsdGh5Jykge1xuICAgICAgdGhpcy5hZGRDYWxsb3V0KHBvcy51LCBwb3MudiwgJ091dGJyZWFrIEJsb2NrZWQhJywgJyMyYTY4NDcnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hZGRDYWxsb3V0KHBvcy51LCBwb3MudiwgJ1R1cm5lZCBBd2F5JywgJyM1YzQ2MzEnKTtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3RyYWRlX2Rpc3J1cHRpb24nKTtcbiAgICB9XG4gICAgdGhpcy5jYWxsYmFja3Mub25BY3Rpb25GZWVkYmFjaz8uKCk7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zZWxlY3RlZFNoaXBJZCA9PT0gc2hpcElkKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkU2hpcElkID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICAvKiogQWR2YW5jZSBzaW11bGF0aW9uIGJ5IGR0IHJlYWwgc2Vjb25kcyAqL1xuICBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gVXBkYXRlIGZsb2F0aW5nIGNhbGxvdXRzIGV2ZW4gd2hlbiBwYXVzZWRcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5zdGF0ZS5jYWxsb3V0cykge1xuICAgICAgYy5saWZlICs9IGR0U2Vjb25kcztcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5jYWxsb3V0cyA9IHRoaXMuc3RhdGUuY2FsbG91dHMuZmlsdGVyKChjKSA9PiBjLmxpZmUgPCBjLm1heExpZmUpO1xuXG4gICAgLy8gT24gdGl0bGUgc2NyZWVuLCBnZW50bHkgYW5pbWF0ZSBzaGlwcyBzYWlsaW5nIGZvciBhIGxpdmluZyBiYWNrZ3JvdW5kIVxuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgZm9yIChjb25zdCBzaGlwIG9mIHRoaXMuc3RhdGUuc2hpcHMpIHtcbiAgICAgICAgc2hpcC52b3lhZ2VQcm9ncmVzcyArPSBkdFNlY29uZHMgKiAwLjAyNTtcbiAgICAgICAgaWYgKHNoaXAudm95YWdlUHJvZ3Jlc3MgPj0gMC45Nikge1xuICAgICAgICAgIHNoaXAudm95YWdlUHJvZ3Jlc3MgPSAwLjA1O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5wYXVzZWQgfHwgdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSB8fCB0aGlzLnN0YXRlLmFjdGl2ZUNvbmNlcHQgIT09IG51bGwpIHJldHVybjtcblxuICAgIC8vIDF4IHNwZWVkID0gMS42IHNpbXVsYXRpb24gZGF5cyBwZXIgc2Vjb25kIChjcmlzcCwgZW5nYWdpbmcgcGFjaW5nKVxuICAgIGNvbnN0IGRheXNEZWx0YSA9IGR0U2Vjb25kcyAqIDEuNiAqIHRoaXMuc3RhdGUuc3BlZWQ7XG5cbiAgICAvLyBVcGRhdGUgZGVwYXJ0aW5nIHNoaXBzIHNtb290aGx5XG4gICAgZm9yIChjb25zdCBzaGlwIG9mIHRoaXMuc3RhdGUuc2hpcHMpIHtcbiAgICAgIGlmIChzaGlwLnN0YXR1cyA9PT0gJ2NsZWFyZWQnIHx8IHNoaXAuc3RhdHVzID09PSAndHVybmVkX2F3YXknKSB7XG4gICAgICAgIHNoaXAuZGVwYXJ0VGltZXIgKz0gZHRTZWNvbmRzO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN0YXRlLnNoaXBzID0gdGhpcy5zdGF0ZS5zaGlwcy5maWx0ZXIoXG4gICAgICAocykgPT4gISgocy5zdGF0dXMgPT09ICdjbGVhcmVkJyB8fCBzLnN0YXR1cyA9PT0gJ3R1cm5lZF9hd2F5JykgJiYgcy5kZXBhcnRUaW1lciA+PSAxLjgpXG4gICAgKTtcblxuICAgIC8vIEFkdmFuY2Ugc2FpbGluZyBzaGlwcyBjb250aW51b3VzbHkgZm9yIHNtb290aCA2MGZwcyBtYXAgbW90aW9uXG4gICAgZm9yIChjb25zdCBzaGlwIG9mIHRoaXMuc3RhdGUuc2hpcHMpIHtcbiAgICAgIGlmIChzaGlwLnN0YXR1cyA9PT0gJ3NhaWxpbmcnKSB7XG4gICAgICAgIHNoaXAudm95YWdlUHJvZ3Jlc3MgKz0gZGF5c0RlbHRhIC8gTWF0aC5tYXgoMywgc2hpcC52b3lhZ2VEdXJhdGlvbkRheXMpO1xuICAgICAgICBpZiAoc2hpcC52b3lhZ2VQcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgc2hpcC52b3lhZ2VQcm9ncmVzcyA9IDE7XG4gICAgICAgICAgdGhpcy5oYW5kbGVTaGlwQXJyaXZhbChzaGlwKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNwYXduIG5ldyBtZXJjaGFudCBzaGlwcyBhbG9uZyBNZWRpdGVycmFuZWFuIGxhbmVzXG4gICAgdGhpcy5zdGF0ZS5zcGF3bkNvb2xkb3duRGF5cyAtPSBkYXlzRGVsdGE7XG4gICAgaWYgKHRoaXMuc3RhdGUuc3Bhd25Db29sZG93bkRheXMgPD0gMCAmJiB0aGlzLnN0YXRlLnNoaXBzLmxlbmd0aCA8IDExKSB7XG4gICAgICBjb25zdCBvcmlnaW4gPSB0aGlzLnJuZy5waWNrKE9SSUdJTl9QT1JUUyk7XG4gICAgICBjb25zdCBzaGlwID0gdGhpcy5jcmVhdGVTaGlwKG9yaWdpbik7XG4gICAgICB0aGlzLnN0YXRlLnNoaXBzLnB1c2goc2hpcCk7XG4gICAgICB0aGlzLnN0YXRlLnNwYXduQ29vbGRvd25EYXlzID0gdGhpcy5ybmcucmFuZ2UoMy42LCA1LjQpO1xuICAgIH1cblxuICAgIC8vIERpc2NyZXRlIGRhaWx5IHNpbXVsYXRpb24gdGlja3NcbiAgICB0aGlzLnN0YXRlLmRheUZyYWN0aW9uICs9IGRheXNEZWx0YTtcbiAgICB3aGlsZSAodGhpcy5zdGF0ZS5kYXlGcmFjdGlvbiA+PSAxKSB7XG4gICAgICB0aGlzLnN0YXRlLmRheUZyYWN0aW9uIC09IDE7XG4gICAgICB0aGlzLmFkdmFuY2VPbmVEYXkoKTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSBicmVhaztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNoaXBBcnJpdmFsKHNoaXA6IFNoaXApOiB2b2lkIHtcbiAgICBzaGlwLnN0YXR1cyA9ICdhcnJpdmVkJztcbiAgICBzaGlwLmFuY2hvclNsb3QgPSB0aGlzLmZpbmRGcmVlQW5jaG9yU2xvdCgpO1xuICAgIHNoaXAudGFyZ2V0SG9sZERheXMgPSB0aGlzLnN0YXRlLnBvbGljeURheXM7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TaGlwQXJyaXZlZD8uKHNoaXApO1xuXG4gICAgLy8gVHJpZ2dlciBCaWxsIG9mIEhlYWx0aCBjb25jZXB0IG9uIGZpcnN0IGFycml2YWxcbiAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdiaWxsX29mX2hlYWx0aCcpO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUudW5sb2NrZWRXb3JrZmxvd3MuaW5jbHVkZXMoJ3N5bXB0b21fc2NyZWVuaW5nJykgJiYgc2hpcC50cnVlU3RhdGUgPT09ICdzeW1wdG9tYXRpYycpIHtcbiAgICAgIHNoaXAuc3ltcHRvbXNEZXRlY3RlZCA9IHRydWU7XG4gICAgICBzaGlwLmluc3BlY3RlZCA9IHRydWU7XG4gICAgICBjb25zdCBwb3MgPSBnZXRTaGlwTWFwUG9zKHNoaXApO1xuICAgICAgdGhpcy5hZGRDYWxsb3V0KHBvcy51LCBwb3MudiwgJ1N5bXB0b21hdGljIENyZXchJywgJyM5ZTJhMmInKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uSW5mZWN0aW9uRGV0ZWN0ZWQ/LihzaGlwKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5hdXRvQXBwbHlQb2xpY3kpIHtcbiAgICAgIGlmIChzaGlwLnN5bXB0b21zRGV0ZWN0ZWQpIHtcbiAgICAgICAgLy8gSG9sZCB2aXNpYmx5IGlsbCBzaGlwIGZvciBwbGF5ZXIgZGVjaXNpb24gb3IgdHVybiBhd2F5IHNhZmVseVxuICAgICAgICBzaGlwLnN0YXR1cyA9ICdxdWFyYW50aW5lJztcbiAgICAgICAgc2hpcC50YXJnZXRIb2xkRGF5cyA9IE1hdGgubWF4KDMwLCB0aGlzLnN0YXRlLnBvbGljeURheXMpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnBvbGljeURheXMgPT09IDApIHtcbiAgICAgICAgdGhpcy5jbGVhclNoaXBUb0RvY2soc2hpcC5pZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzaGlwLnN0YXR1cyA9ICdxdWFyYW50aW5lJztcbiAgICAgICAgc2hpcC50YXJnZXRIb2xkRGF5cyA9IHRoaXMuc3RhdGUucG9saWN5RGF5cztcbiAgICAgICAgdGhpcy5zdGF0ZS5zaGlwc1F1YXJhbnRpbmVkKys7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlT25lRGF5KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuZGF5ICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5wb2xpY3lIaXN0b3J5U3VtICs9IHRoaXMuc3RhdGUucG9saWN5RGF5cztcbiAgICB0aGlzLnN0YXRlLnBvbGljeUhpc3RvcnlDb3VudCArPSAxO1xuXG4gICAgLy8gMS4gUHJvZ3Jlc3NpdmUgcmVhbGlzdGljIHBvcnQtaGVhbHRoIHdvcmtmbG93IHVubG9ja3NcbiAgICB0aGlzLmNoZWNrV29ya2Zsb3dVbmxvY2tzKCk7XG5cbiAgICAvLyAyLiBQcm9ncmVzcyBxdWFyYW50aW5lZCBzaGlwc1xuICAgIGZvciAoY29uc3Qgc2hpcCBvZiB0aGlzLnN0YXRlLnNoaXBzKSB7XG4gICAgICBpZiAoc2hpcC5zdGF0dXMgPT09ICdxdWFyYW50aW5lJykge1xuICAgICAgICBzaGlwLmRheXNIZWxkICs9IDE7XG5cbiAgICAgICAgLy8gSGlkZGVuIGluY3ViYXRpb24gcHJvZ3Jlc3NlcyB3aGlsZSBoZWxkIVxuICAgICAgICBpZiAoc2hpcC50cnVlU3RhdGUgPT09ICdpbmN1YmF0aW5nJykge1xuICAgICAgICAgIHNoaXAuZGF5c1VudGlsU3ltcHRvbXMgLT0gMTtcbiAgICAgICAgICBpZiAoc2hpcC5kYXlzVW50aWxTeW1wdG9tcyA8PSAwKSB7XG4gICAgICAgICAgICBzaGlwLnRydWVTdGF0ZSA9ICdzeW1wdG9tYXRpYyc7XG4gICAgICAgICAgICBzaGlwLnN5bXB0b21zRGV0ZWN0ZWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5zdGF0ZS5vdXRicmVha3NDYXVnaHRJbkhvbGQrKztcbiAgICAgICAgICAgIGNvbnN0IHBvcyA9IGdldFNoaXBNYXBQb3Moc2hpcCk7XG4gICAgICAgICAgICB0aGlzLmFkZENhbGxvdXQocG9zLnUsIHBvcy52LCAnT3V0YnJlYWsgQ2F1Z2h0IGluIEhvbGQhJywgJyM5ZTJhMmInKTtcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2luY3ViYXRpb25fcGVyaW9kJyk7XG4gICAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkluZmVjdGlvbkRldGVjdGVkPy4oc2hpcCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgc2hpcCBmaW5pc2hlcyBpdHMgaG9sZCBjbGVhbmx5IHdpdGggbm8gZGV0ZWN0ZWQgc3ltcHRvbXMsIGF1dG8tY2xlYXIgaWYgYXV0b0FwcGx5UG9saWN5XG4gICAgICAgIGlmIChzaGlwLmRheXNIZWxkID49IHNoaXAudGFyZ2V0SG9sZERheXMpIHtcbiAgICAgICAgICBpZiAoc2hpcC5zeW1wdG9tc0RldGVjdGVkKSB7XG4gICAgICAgICAgICAvLyBBdXRvLXR1cm4gYXdheSBpbmZlY3RlZCB2ZXNzZWwgYWZ0ZXIgcXVhcmFudGluZSBjb25maXJtcyBwbGFndWVcbiAgICAgICAgICAgIGlmICh0aGlzLnN0YXRlLmF1dG9BcHBseVBvbGljeSAmJiBzaGlwLmRheXNIZWxkID49IHNoaXAudGFyZ2V0SG9sZERheXMgKyAyKSB7XG4gICAgICAgICAgICAgIHRoaXMudHVybkF3YXlTaGlwKHNoaXAuaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5hdXRvQXBwbHlQb2xpY3kpIHtcbiAgICAgICAgICAgIHRoaXMuY2xlYXJTaGlwVG9Eb2NrKHNoaXAuaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIENpdHkgU0VJUiBlcGlkZW1pYyBzdGVwXG4gICAgY29uc3QgcHJldlN5bSA9IHRoaXMuc3RhdGUuY2l0eVN5bXB0b21hdGljO1xuICAgIGNvbnN0IG5ld1NlY29uZGFyeSA9IHRoaXMuc3RhdGUuY2l0eVN5bXB0b21hdGljICogMC4wNTUgKyB0aGlzLnN0YXRlLmNpdHlJbmN1YmF0aW5nICogMC4wMTU7XG4gICAgY29uc3QgYmVjb21pbmdTeW1wdG9tYXRpYyA9IHRoaXMuc3RhdGUuY2l0eUluY3ViYXRpbmcgKiAwLjE5O1xuICAgIGNvbnN0IGRhaWx5UmVzb2x2ZWQgPSB0aGlzLnN0YXRlLmNpdHlTeW1wdG9tYXRpYyAqIDAuMTQ7XG4gICAgY29uc3QgZGFpbHlEZWF0aHMgPSBkYWlseVJlc29sdmVkICogMC4zODtcbiAgICBjb25zdCBkYWlseVJlY292ZXJlZCA9IGRhaWx5UmVzb2x2ZWQgLSBkYWlseURlYXRocztcblxuICAgIHRoaXMuc3RhdGUuY2l0eUluY3ViYXRpbmcgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmNpdHlJbmN1YmF0aW5nICsgbmV3U2Vjb25kYXJ5IC0gYmVjb21pbmdTeW1wdG9tYXRpYyk7XG4gICAgdGhpcy5zdGF0ZS5jaXR5U3ltcHRvbWF0aWMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmNpdHlTeW1wdG9tYXRpYyArIGJlY29taW5nU3ltcHRvbWF0aWMgLSBkYWlseVJlc29sdmVkKTtcbiAgICB0aGlzLnN0YXRlLmNpdHlEZWF0aHMgKz0gZGFpbHlEZWF0aHM7XG4gICAgdGhpcy5zdGF0ZS5jaXR5UmVjb3ZlcmVkICs9IGRhaWx5UmVjb3ZlcmVkO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuY2l0eUluY3ViYXRpbmcgPCAwLjQpIHRoaXMuc3RhdGUuY2l0eUluY3ViYXRpbmcgPSAwO1xuICAgIGlmICh0aGlzLnN0YXRlLmNpdHlTeW1wdG9tYXRpYyA8IDAuNCkgdGhpcy5zdGF0ZS5jaXR5U3ltcHRvbWF0aWMgPSAwO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuY2l0eVN5bXB0b21hdGljID4gdGhpcy5zdGF0ZS5wZWFrU3ltcHRvbWF0aWMpIHtcbiAgICAgIHRoaXMuc3RhdGUucGVha1N5bXB0b21hdGljID0gTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmNpdHlTeW1wdG9tYXRpYyk7XG4gICAgfVxuXG4gICAgaWYgKHByZXZTeW0gPCAxNSAmJiB0aGlzLnN0YXRlLmNpdHlTeW1wdG9tYXRpYyA+PSAxNSkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnYXN5bXB0b21hdGljJyk7XG4gICAgfVxuXG4gICAgLy8gNC4gQ2l0eSBmb29kIHN1cHBseSwgdHJhZGUgdm9sdW1lICYgdHJlYXN1cnkgdXBrZWVwXG4gICAgY29uc3QgaGVsZENvdW50ID0gdGhpcy5zdGF0ZS5zaGlwcy5maWx0ZXIoKHMpID0+IHMuc3RhdHVzID09PSAncXVhcmFudGluZScpLmxlbmd0aDtcbiAgICAvLyBEYWlseSBjaXR5IGZvb2QgY29uc3VtcHRpb25cbiAgICB0aGlzLnN0YXRlLmZvb2RTdXBwbHkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuZm9vZFN1cHBseSAtIDEuMzgpKTtcbiAgICAvLyBEYWlseSBMYXphcmV0dG8gZ3VhcmQgJiBwaHlzaWNpYW4gdXBrZWVwXG4gICAgY29uc3QgdXBrZWVwID0gMTQgKyBoZWxkQ291bnQgKiAzO1xuICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnRyZWFzdXJ5IC0gdXBrZWVwKTtcbiAgICAvLyBOYXR1cmFsIGRlY2F5IG9mIHJvbGxpbmcgdHJhZGUgdm9sdW1lIGluZGV4XG4gICAgdGhpcy5zdGF0ZS50cmFkZVZvbHVtZSA9IE1hdGgubWF4KDgsIHRoaXMuc3RhdGUudHJhZGVWb2x1bWUgLSAxLjM1KTtcblxuICAgIGlmICh0aGlzLnN0YXRlLmZvb2RTdXBwbHkgPCA1Mikge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgndHJhZGVfZGlzcnVwdGlvbicpO1xuICAgIH1cblxuICAgIC8vIDUuIENvbXB1dGUgY29tcG9zaXRlIE1hZ2lzdHJhdGUgU2NvcmVcbiAgICBjb25zdCBoZWFsdGhTY29yZSA9IE1hdGgubWF4KDAsIDEwMDAgLSBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuY2l0eURlYXRocyAqIDIuNSArIHRoaXMuc3RhdGUuY2l0eVN5bXB0b21hdGljICogMS41KSk7XG4gICAgY29uc3QgZWNvbm9teVNjb3JlID0gTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmZvb2RTdXBwbHkgKiA0ICsgTWF0aC5taW4oNjAwLCB0aGlzLnN0YXRlLnRyZWFzdXJ5ICogMC4yNSkpO1xuICAgIGNvbnN0IGNhdGNoQm9udXMgPSB0aGlzLnN0YXRlLm91dGJyZWFrc0NhdWdodEluSG9sZCAqIDc1O1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgPSBNYXRoLm1heCgwLCBoZWFsdGhTY29yZSArIGVjb25vbXlTY29yZSArIGNhdGNoQm9udXMpO1xuXG4gICAgLy8gNi4gUmVjb3JkIGRhaWx5IGhpc3Rvcnkgc25hcHNob3QgZm9yIGxpbmUgZ3JhcGhzXG4gICAgdGhpcy5zdGF0ZS5oaXN0b3J5LnB1c2goe1xuICAgICAgZGF5OiB0aGlzLnN0YXRlLmRheSxcbiAgICAgIGNpdHlJbmN1YmF0aW5nOiBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuY2l0eUluY3ViYXRpbmcpLFxuICAgICAgY2l0eVN5bXB0b21hdGljOiBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuY2l0eVN5bXB0b21hdGljKSxcbiAgICAgIGNpdHlEZWF0aHM6IE1hdGgucm91bmQodGhpcy5zdGF0ZS5jaXR5RGVhdGhzKSxcbiAgICAgIGZvb2RTdXBwbHk6IE1hdGgucm91bmQodGhpcy5zdGF0ZS5mb29kU3VwcGx5KSxcbiAgICAgIHRyYWRlVm9sdW1lOiBNYXRoLnJvdW5kKHRoaXMuc3RhdGUudHJhZGVWb2x1bWUpLFxuICAgICAgdHJlYXN1cnk6IE1hdGgucm91bmQodGhpcy5zdGF0ZS50cmVhc3VyeSksXG4gICAgICBwb2xpY3lEYXlzOiB0aGlzLnN0YXRlLnBvbGljeURheXMsXG4gICAgfSk7XG4gICAgaWYgKHRoaXMuc3RhdGUuaGlzdG9yeS5sZW5ndGggPiAxODApIHtcbiAgICAgIHRoaXMuc3RhdGUuaGlzdG9yeS5zaGlmdCgpO1xuICAgIH1cblxuICAgIC8vIDcuIENoZWNrIFdpbiAvIExvc3MgY29uZGl0aW9uc1xuICAgIGNvbnN0IHRvdGFsQ2FzdWFsdGllcyA9IHRoaXMuc3RhdGUuY2l0eURlYXRocyArIHRoaXMuc3RhdGUuY2l0eVN5bXB0b21hdGljO1xuICAgIGlmICh0b3RhbENhc3VhbHRpZXMgPj0gMjIwMCkge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgICAnUGxhZ3VlIG92ZXJ3aGVsbWVkIFJhZ3VzYS4gVG9vIG1hbnkgaGlkZGVuIGluY3ViYXRpbmcgY2FycmllcnMgZW50ZXJlZCB0aGUgaGFyYm9yIGJlZm9yZSBzeW1wdG9tcyBjb3VsZCBhcHBlYXIuJztcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuZm9vZFN1cHBseSA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9XG4gICAgICAgICdSYWd1c2EgcmFuIG91dCBvZiB2aXRhbCBncmFpbiBhbmQgZm9vZCBzdXBwbGllcyEgRXhjZXNzaXZlIHRyYWRlIGRpc3J1cHRpb24gc3RhcnZlZCB0aGUgY2l0eS4nO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuc3RhdGUuZW5kbGVzc01vZGUgJiYgdGhpcy5zdGF0ZS5kYXkgPj0gdGhpcy5zdGF0ZS5jYW1wYWlnblRhcmdldERheXMpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgICAnWW91IGd1aWRlZCBSYWd1c2Egc2FmZWx5IHRocm91Z2ggdGhlIDEyMC1kYXkgMTM0N1x1MjAxMzEzNDggcGxhZ3VlIHdhdmUsIGJhbGFuY2luZyBwdWJsaWMgaGVhbHRoIHdpdGggbWFyaXRpbWUgc3Vydml2YWwhJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrV29ya2Zsb3dVbmxvY2tzKCk6IHZvaWQge1xuICAgIGNvbnN0IHVubG9ja3M6IEFycmF5PHsgZGF5OiBudW1iZXI7IGlkOiBXb3JrZmxvd0lkIH0+ID0gW1xuICAgICAgeyBkYXk6IDE1LCBpZDogJ29yaWdpbl9hbGVydHMnIH0sXG4gICAgICB7IGRheTogMzUsIGlkOiAnc3ltcHRvbV9zY3JlZW5pbmcnIH0sXG4gICAgICB7IGRheTogNjAsIGlkOiAnY2FyZ29fc2VwYXJhdGlvbicgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgdSBvZiB1bmxvY2tzKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5kYXkgPj0gdS5kYXkgJiYgIXRoaXMuc3RhdGUudW5sb2NrZWRXb3JrZmxvd3MuaW5jbHVkZXModS5pZCkpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS51bmxvY2tlZFdvcmtmbG93cy5wdXNoKHUuaWQpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbldvcmtmbG93VW5sb2NrZWQ/Lih1LmlkKTtcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCh1LmlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBMQVpBUkVUVE9fUE9TLCBPUklHSU5fUE9SVFMsIFBPUlRTLCBSQUdVU0FfUE9TIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IGdldFBvcnRDdXJyZW50UmlzaywgZ2V0U2hpcE1hcFBvcyB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBTaGlwLCBTaW1TdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgVmlld3BvcnRSZWN0IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwUmVuZGVyZXIge1xuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHByaXZhdGUgbWFwSW1nID0gbmV3IEltYWdlKCk7XG4gIHByaXZhdGUgc2hpcEltZyA9IG5ldyBJbWFnZSgpO1xuICBwcml2YXRlIG1hcExvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNoaXBMb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByZWN0OiBWaWV3cG9ydFJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDEsIGg6IDEgfTtcbiAgcHJpdmF0ZSB0aW1lID0gMDtcblxuICBjb25zdHJ1Y3RvcihjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGluaXRpYWxpemUgMkQgbWFwIGNvbnRleHQnKTtcbiAgICB0aGlzLmN0eCA9IGN0eDtcblxuICAgIHRoaXMubWFwSW1nLnNyYyA9ICdhc3NldHMvYmFja2dyb3VuZHMvbWVkaXRlcnJhbmVhbl9tYXAucG5nJztcbiAgICB0aGlzLm1hcEltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLm1hcExvYWRlZCA9IHRydWU7XG4gICAgfTtcblxuICAgIHRoaXMuc2hpcEltZy5zcmMgPSAnYXNzZXRzL3Nwcml0ZXMvbWVyY2hhbnRfc2hpcC5wbmcnO1xuICAgIHRoaXMuc2hpcEltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNoaXBMb2FkZWQgPSB0cnVlO1xuICAgIH07XG4gIH1cblxuICByZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgcGFyZW50ID0gdGhpcy5jYW52YXMucGFyZW50RWxlbWVudDtcbiAgICBpZiAoIXBhcmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IGRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCgxLCBwYXJlbnQuY2xpZW50V2lkdGgpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgxLCBwYXJlbnQuY2xpZW50SGVpZ2h0KTtcbiAgICB0aGlzLmNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQodyAqIGRwcik7XG4gICAgdGhpcy5jYW52YXMuaGVpZ2h0ID0gTWF0aC5yb3VuZChoICogZHByKTtcbiAgICB0aGlzLmN0eC5zZXRUcmFuc2Zvcm0oZHByLCAwLCAwLCBkcHIsIDAsIDApO1xuXG4gICAgLy8gQ29tcHV0ZSBjb3Zlci9maXQgcmVjdCBzbyBNZWRpdGVycmFuZWFuIG1hcCBmaWxscyBjbGVhbmx5IHdpdGhvdXQgZGlzdG9ydGlvblxuICAgIGNvbnN0IGltZ0FzcGVjdCA9IDIuMDsgLy8gMjA0OHgxMDI0XG4gICAgY29uc3Qgdmlld0FzcGVjdCA9IHcgLyBoO1xuICAgIGlmICh2aWV3QXNwZWN0ID4gaW1nQXNwZWN0KSB7XG4gICAgICBjb25zdCBkcmF3VyA9IHc7XG4gICAgICBjb25zdCBkcmF3SCA9IHcgLyBpbWdBc3BlY3Q7XG4gICAgICB0aGlzLnJlY3QgPSB7IHg6IDAsIHk6IChoIC0gZHJhd0gpICogMC40MiwgdzogZHJhd1csIGg6IGRyYXdIIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGRyYXdIID0gaDtcbiAgICAgIGNvbnN0IGRyYXdXID0gaCAqIGltZ0FzcGVjdDtcbiAgICAgIC8vIEJpYXMgaG9yaXpvbnRhbCBmcmFtaW5nIHNsaWdodGx5IHRvd2FyZCBjZW50ZXItcmlnaHQgKEFkcmlhdGljICsgRWFzdGVybiBNZWQpXG4gICAgICB0aGlzLnJlY3QgPSB7IHg6ICh3IC0gZHJhd1cpICogMC41MiwgeTogMCwgdzogZHJhd1csIGg6IGRyYXdIIH07XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1dlRvQ2FudmFzKHU6IG51bWJlciwgdjogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5yZWN0LnggKyB1ICogdGhpcy5yZWN0LncsXG4gICAgICB5OiB0aGlzLnJlY3QueSArIHYgKiB0aGlzLnJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgLyoqIEhpdC10ZXN0IGNsaWNrL3RhcCBpbiBjYW52YXMgQ1NTIHBpeGVscyBhZ2FpbnN0IHNoaXBzICovXG4gIHBpY2tTaGlwQXQoY3NzWDogbnVtYmVyLCBjc3NZOiBudW1iZXIsIHNoaXBzOiBTaGlwW10pOiBTaGlwIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IFNoaXAgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSAzMjsgLy8gZ2VuZXJvdXMgdG91Y2ggaGl0IHJhZGl1c1xuICAgIGZvciAoY29uc3Qgc2hpcCBvZiBzaGlwcykge1xuICAgICAgaWYgKHNoaXAuc3RhdHVzID09PSAnY2xlYXJlZCcgfHwgc2hpcC5zdGF0dXMgPT09ICd0dXJuZWRfYXdheScpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdXYgPSBnZXRTaGlwTWFwUG9zKHNoaXApO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnV2VG9DYW52YXModXYudSwgdXYudik7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChjc3NYIC0gcHQueCwgY3NzWSAtIHB0LnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3QgPSBzaGlwO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHJlbmRlcihzdGF0ZTogU2ltU3RhdGUsIGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50aW1lICs9IGR0U2Vjb25kcztcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjb25zdCB3ID0gdGhpcy5jYW52YXMuY2xpZW50V2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuY2FudmFzLmNsaWVudEhlaWdodDtcbiAgICBpZiAodyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuO1xuXG4gICAgY3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgTWVkaXRlcnJhbmVhbiBQb3J0b2xhbiBNYXBcbiAgICBpZiAodGhpcy5tYXBMb2FkZWQpIHtcbiAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5tYXBJbWcsIHRoaXMucmVjdC54LCB0aGlzLnJlY3QueSwgdGhpcy5yZWN0LncsIHRoaXMucmVjdC5oKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjNWM3YTgyJztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgYWdlZCBwYXJjaG1lbnQgdmlnbmV0dGUgYXJvdW5kIG1hcCBlZGdlc1xuICAgIGNvbnN0IHZpZyA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCh3ICogMC41LCBoICogMC41LCBNYXRoLm1pbih3LCBoKSAqIDAuMzUsIHcgKiAwLjUsIGggKiAwLjUsIE1hdGgubWF4KHcsIGgpICogMC43Mik7XG4gICAgdmlnLmFkZENvbG9yU3RvcCgwLCAncmdiYSgwLDAsMCwwKScpO1xuICAgIHZpZy5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMzQsIDIyLCAxMiwgMC4yOCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gdmlnO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIGNvbnN0IGhhc1Jpc2tBbGVydHMgPSBzdGF0ZS51bmxvY2tlZFdvcmtmbG93cy5pbmNsdWRlcygnb3JpZ2luX2FsZXJ0cycpO1xuXG4gICAgLy8gMi4gTWFyaXRpbWUgU2hpcHBpbmcgTGFuZXNcbiAgICBjdHguc2F2ZSgpO1xuICAgIGZvciAoY29uc3QgcG9ydElkIG9mIE9SSUdJTl9QT1JUUykge1xuICAgICAgY29uc3QgcG9ydCA9IFBPUlRTW3BvcnRJZF07XG4gICAgICBjb25zdCByaXNrID0gZ2V0UG9ydEN1cnJlbnRSaXNrKHBvcnRJZCwgc3RhdGUuZGF5KTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIHBvcnQucm91dGVUb1JhZ3VzYS5mb3JFYWNoKChwdCwgaWR4KSA9PiB7XG4gICAgICAgIGNvbnN0IGMgPSB0aGlzLnV2VG9DYW52YXMocHQudSwgcHQudik7XG4gICAgICAgIGlmIChpZHggPT09IDApIGN0eC5tb3ZlVG8oYy54LCBjLnkpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8oYy54LCBjLnkpO1xuICAgICAgfSk7XG5cbiAgICAgIGlmIChoYXNSaXNrQWxlcnRzICYmIHJpc2sgPj0gMC41Mikge1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxNzYsIDQ0LCA0NSwgMC43OCknO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMi42O1xuICAgICAgfSBlbHNlIGlmIChoYXNSaXNrQWxlcnRzICYmIHJpc2sgPj0gMC4zNCkge1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxOTYsIDEyMiwgMjQsIDAuNzIpJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuMjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDQ0LCAzMSwgMjAsIDAuNDIpJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuODtcbiAgICAgIH1cbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNywgNl0pO1xuICAgICAgY3R4LmxpbmVEYXNoT2Zmc2V0ID0gLXRoaXMudGltZSAqIDE0O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgLy8gMy4gTGF6YXJldHRvIFF1YXJhbnRpbmUgQW5jaG9yYWdlIFJpbmcgKG9mZnNob3JlIFJhZ3VzYSlcbiAgICBjb25zdCBsYXogPSB0aGlzLnV2VG9DYW52YXMoTEFaQVJFVFRPX1BPUy51LCBMQVpBUkVUVE9fUE9TLnYpO1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMobGF6LngsIGxhei55LCAyNCArIE1hdGguc2luKHRoaXMudGltZSAqIDIpICogMS41LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDIwMSwgMTIzLCAzMCwgMC4xNCknO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTg0LCAxMDcsIDIwLCAwLjc1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuNTtcbiAgICBjdHguc2V0TGluZURhc2goWzQsIDRdKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcblxuICAgIC8vIDQuIE9yaWdpbiBQb3J0IE1hcmtlcnMgJiBMYWJlbHNcbiAgICBmb3IgKGNvbnN0IHBvcnRJZCBvZiBPUklHSU5fUE9SVFMpIHtcbiAgICAgIGNvbnN0IHBvcnQgPSBQT1JUU1twb3J0SWRdO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnV2VG9DYW52YXMocG9ydC5wb3MudSwgcG9ydC5wb3Mudik7XG4gICAgICBjb25zdCByaXNrID0gZ2V0UG9ydEN1cnJlbnRSaXNrKHBvcnRJZCwgc3RhdGUuZGF5KTtcblxuICAgICAgbGV0IHBpbkNvbG9yID0gJyMyYTVmNzAnO1xuICAgICAgaWYgKGhhc1Jpc2tBbGVydHMpIHtcbiAgICAgICAgcGluQ29sb3IgPSByaXNrID49IDAuNTIgPyAnI2E2MjkyYScgOiByaXNrID49IDAuMzQgPyAnI2M0N2IxOScgOiAnIzJkNmE0Zic7XG4gICAgICB9XG5cbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMocHQueCwgcHQueSwgNiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IHBpbkNvbG9yO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNmYmYzZTAnO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICB0aGlzLmRyYXdQb3J0TGFiZWwocHQueCwgcHQueSAtIDExLCBwb3J0Lm5hbWUsIGhhc1Jpc2tBbGVydHMgJiYgcmlzayA+PSAwLjUyID8gJyM5ZTJhMmInIDogJyMyYTFkMTInKTtcbiAgICB9XG5cbiAgICAvLyA1LiBSYWd1c2EgKER1YnJvdm5paykgSG9tZSBQb3J0IE1hcmtlclxuICAgIGNvbnN0IHJhZyA9IHRoaXMudXZUb0NhbnZhcyhSQUdVU0FfUE9TLnUsIFJBR1VTQV9QT1Mudik7XG4gICAgY29uc3QgcHVsc2UgPSAxMCArIE1hdGguc2luKHRoaXMudGltZSAqIDMuMikgKiAzO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKHJhZy54LCByYWcueSwgcHVsc2UsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gc3RhdGUuY2l0eVN5bXB0b21hdGljID4gMjAgPyAncmdiYSgxNjgsIDQwLCA0MSwgMC4yOCknIDogJ3JnYmEoMTk0LCAxNDIsIDQ0LCAwLjI4KSc7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKHJhZy54LCByYWcueSwgNy41LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9IHN0YXRlLmNpdHlTeW1wdG9tYXRpYyA+IDIwID8gJyM5ZTJhMmInIDogJyNiODgzMjQnO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZmZjhlOCc7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgdGhpcy5kcmF3UG9ydExhYmVsKHJhZy54ICsgNiwgcmFnLnkgLSAxNCwgJ1JBR1VTQSAoRHVicm92bmlrKScsICcjN2ExZjIwJywgdHJ1ZSk7XG5cbiAgICAvLyA2LiBNZXJjaGFudCBTaGlwc1xuICAgIGZvciAoY29uc3Qgc2hpcCBvZiBzdGF0ZS5zaGlwcykge1xuICAgICAgdGhpcy5kcmF3U2hpcChzaGlwLCBzaGlwLmlkID09PSBzdGF0ZS5zZWxlY3RlZFNoaXBJZCk7XG4gICAgfVxuXG4gICAgLy8gNy4gRmxvYXRpbmcgQ2FsbG91dHNcbiAgICBmb3IgKGNvbnN0IGMgb2Ygc3RhdGUuY2FsbG91dHMpIHtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy51dlRvQ2FudmFzKGMudSwgYy52KTtcbiAgICAgIGNvbnN0IHQgPSBjLmxpZmUgLyBjLm1heExpZmU7XG4gICAgICBjb25zdCBhbHBoYSA9IHQgPCAwLjcgPyAxIDogTWF0aC5tYXgoMCwgMSAtICh0IC0gMC43KSAvIDAuMyk7XG4gICAgICBjb25zdCB5T2ZmID0gLTIyIC0gdCAqIDI0O1xuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4Lmdsb2JhbEFscGhhID0gYWxwaGE7XG4gICAgICBjdHguZm9udCA9ICc3MDAgMTIuNXB4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gICAgICBjb25zdCB0dyA9IGN0eC5tZWFzdXJlVGV4dChjLnRleHQpLndpZHRoO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1MCwgMjQzLCAyMjcsIDAuOTQpJztcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGMuY29sb3I7XG4gICAgICBjdHgubGluZVdpZHRoID0gMS41O1xuICAgICAgdGhpcy5yb3VuZFJlY3QocHQueCAtIHR3IC8gMiAtIDcsIHB0LnkgKyB5T2ZmIC0gMTEsIHR3ICsgMTQsIDIwLCA1KTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYy5jb2xvcjtcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICAgIGN0eC5maWxsVGV4dChjLnRleHQsIHB0LngsIHB0LnkgKyB5T2ZmIC0gMSk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NoaXAoc2hpcDogU2hpcCwgc2VsZWN0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjb25zdCB1diA9IGdldFNoaXBNYXBQb3Moc2hpcCk7XG4gICAgY29uc3QgcHQgPSB0aGlzLnV2VG9DYW52YXModXYudSwgdXYudik7XG4gICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy50aW1lICogMi44ICsgc2hpcC5pZCAqIDEuNykgKiAyLjA7XG5cbiAgICBsZXQgcmluZ0NvbG9yID0gJyMxZjVjNmUnOyAvLyBzYWlsaW5nXG4gICAgaWYgKHNoaXAuc3ltcHRvbXNEZXRlY3RlZCkgcmluZ0NvbG9yID0gJyNiNTI4MjknO1xuICAgIGVsc2UgaWYgKHNoaXAuc3RhdHVzID09PSAncXVhcmFudGluZScpIHJpbmdDb2xvciA9ICcjYzk3YjFlJztcbiAgICBlbHNlIGlmIChzaGlwLnN0YXR1cyA9PT0gJ2NsZWFyZWQnKSByaW5nQ29sb3IgPSAnIzJhNjg0Nyc7XG4gICAgZWxzZSBpZiAoc2hpcC5zdGF0dXMgPT09ICd0dXJuZWRfYXdheScpIHJpbmdDb2xvciA9ICcjNmI1YjRiJztcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgaWYgKHNoaXAuc3RhdHVzID09PSAnY2xlYXJlZCcgfHwgc2hpcC5zdGF0dXMgPT09ICd0dXJuZWRfYXdheScpIHtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IE1hdGgubWF4KDAuMTUsIDEgLSBzaGlwLmRlcGFydFRpbWVyIC8gMS44KTtcbiAgICB9XG5cbiAgICAvLyBTdGF0dXMgaGFsbyByaW5nXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMocHQueCwgcHQueSArIGJvYiwgc2VsZWN0ZWQgPyAyMCA6IDE1LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9IHNlbGVjdGVkID8gJ3JnYmEoMjU1LCAyNDgsIDIzMiwgMC45MiknIDogJ3JnYmEoMjUwLCAyNDIsIDIyNCwgMC43OCknO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LmxpbmVXaWR0aCA9IHNlbGVjdGVkID8gMyA6IDI7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gcmluZ0NvbG9yO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIFNoaXAgcmFzdGVyIHNwcml0ZVxuICAgIGNvbnN0IHNpemUgPSBzZWxlY3RlZCA/IDM0IDogMjg7XG4gICAgaWYgKHRoaXMuc2hpcExvYWRlZCkge1xuICAgICAgY3R4LmRyYXdJbWFnZSh0aGlzLnNoaXBJbWcsIHB0LnggLSBzaXplIC8gMiwgcHQueSArIGJvYiAtIHNpemUgLyAyIC0gMSwgc2l6ZSwgc2l6ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzZjNDkyOCc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHB0LngsIHB0LnkgKyBib2IsIDcsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgfVxuXG4gICAgLy8gUXVhcmFudGluZSBkYXkgYmFkZ2Ugb3IgYWxlcnQgYmFkZ2VcbiAgICBpZiAoc2hpcC5zdGF0dXMgPT09ICdxdWFyYW50aW5lJyB8fCBzaGlwLnN5bXB0b21zRGV0ZWN0ZWQpIHtcbiAgICAgIGNvbnN0IGxhYmVsID0gc2hpcC5zeW1wdG9tc0RldGVjdGVkID8gJyEnIDogYCR7c2hpcC5kYXlzSGVsZH1kYDtcbiAgICAgIGN0eC5mb250ID0gJzcwMCAxMC41cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGNvbnN0IGJ3ID0gTWF0aC5tYXgoMTgsIGN0eC5tZWFzdXJlVGV4dChsYWJlbCkud2lkdGggKyA4KTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBzaGlwLnN5bXB0b21zRGV0ZWN0ZWQgPyAnIzllMmEyYicgOiAnI2I4NmIxNCc7XG4gICAgICB0aGlzLnJvdW5kUmVjdChwdC54ICsgOCwgcHQueSArIGJvYiAtIDE5LCBidywgMTUsIDcpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZmFmMCc7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICBjdHguZmlsbFRleHQobGFiZWwsIHB0LnggKyA4ICsgYncgLyAyLCBwdC55ICsgYm9iIC0gMTEuNSk7XG4gICAgfVxuXG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1BvcnRMYWJlbCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nLCBib2xkID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5mb250ID0gYCR7Ym9sZCA/ICc3MDAgMTIuNXB4JyA6ICc3MDAgMTEuNXB4J30gU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmYDtcbiAgICBjb25zdCB0dyA9IGN0eC5tZWFzdXJlVGV4dCh0ZXh0KS53aWR0aDtcbiAgICBjb25zdCBwYWRYID0gNjtcbiAgICBjb25zdCByeCA9IE1hdGgubWF4KDYsIE1hdGgubWluKHRoaXMuY2FudmFzLmNsaWVudFdpZHRoIC0gdHcgLSBwYWRYICogMiAtIDYsIHggLSB0dyAvIDIgLSBwYWRYKSk7XG4gICAgY29uc3QgcnkgPSBNYXRoLm1heCg2LCB5IC0gMTApO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1MCwgMjQzLCAyMjcsIDAuOSknO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDExMiwgODQsIDUyLCAwLjU1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgdGhpcy5yb3VuZFJlY3QocngsIHJ5LCB0dyArIHBhZFggKiAyLCAxOCwgNCk7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gY29sb3I7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdsZWZ0JztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KHRleHQsIHJ4ICsgcGFkWCwgcnkgKyA5LjUpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIHJvdW5kUmVjdCh4OiBudW1iZXIsIHk6IG51bWJlciwgdzogbnVtYmVyLCBoOiBudW1iZXIsIHI6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHggKyByLCB5KTtcbiAgICBjdHguYXJjVG8oeCArIHcsIHksIHggKyB3LCB5ICsgaCwgcik7XG4gICAgY3R4LmFyY1RvKHggKyB3LCB5ICsgaCwgeCwgeSArIGgsIHIpO1xuICAgIGN0eC5hcmNUbyh4LCB5ICsgaCwgeCwgeSwgcik7XG4gICAgY3R4LmFyY1RvKHgsIHksIHggKyB3LCB5LCByKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEdMT1NTQVJZLCBQT1JUUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgY29tcHV0ZUZvcmVjYXN0LCBmb3JtYXRDYWxlbmRhckRhdGUsIGdldFBvcnRDdXJyZW50UmlzaywgU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDb25jZXB0SWQsIEZvcmVjYXN0UmVzdWx0LCBTaGlwLCBXb3JrZmxvd0lkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFdPUktGTE9XX0xBQkVMUzogUmVjb3JkPFdvcmtmbG93SWQsIHN0cmluZz4gPSB7XG4gIG9yaWdpbl9hbGVydHM6ICdPcmlnaW4gUmlzayBBbGVydHMnLFxuICBzeW1wdG9tX3NjcmVlbmluZzogJ0NyZXcgU2NyZWVuaW5nJyxcbiAgY2FyZ29fc2VwYXJhdGlvbjogJ0NhcmdvIFNlcGFyYXRpb24nLFxufTtcblxuZXhwb3J0IGNsYXNzIERhc2hib2FyZFVJIHtcbiAgcHJpdmF0ZSBzaW06IFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBvbkxheW91dENoYW5nZTogKCkgPT4gdm9pZDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSBlbERheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF5JykhO1xuICBwcml2YXRlIGVsQ2FsZW5kYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNhbGVuZGFyJykhO1xuICBwcml2YXRlIGVsQ2FzZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1jYXNlcycpITtcbiAgcHJpdmF0ZSBlbEluY3ViYXRpbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1pbmN1YmF0aW5nJykhO1xuICBwcml2YXRlIGVsRm9vZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWZvb2QnKSE7XG4gIHByaXZhdGUgZWxUcmVhc3VyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXRyZWFzdXJ5JykhO1xuICBwcml2YXRlIGVsR2xvc3NhcnlDb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1jb3VudCcpITtcbiAgcHJpdmF0ZSBlbEJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVsQnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVsU3BlZWRCdG5zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnNwZWVkLWJ0bicpKTtcblxuICAvLyBQb2xpY3kgJiBGb3JlY2FzdFxuICBwcml2YXRlIGVsUG9saWN5TGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9saWN5LWRheXMtbGFiZWwnKSE7XG4gIHByaXZhdGUgZWxQb2xpY3lTbGlkZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9saWN5LXNsaWRlcicpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxTbGlkZXJWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLXZhbCcpITtcbiAgcHJpdmF0ZSBlbENoa0F1dG9Ib2xkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay1hdXRvLWhvbGQnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIGVsUHJlc2V0QnRucyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5wcmVzZXQtYnRuJykpO1xuICBwcml2YXRlIGVsRmNEYXlzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZjLWRheXMnKSE7XG4gIHByaXZhdGUgZWxGY1Jpc2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmMtcmlzaycpITtcbiAgcHJpdmF0ZSBlbEZjVHJhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmMtdHJhZGUnKSE7XG4gIHByaXZhdGUgZWxGY1N1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmMtc3VtbWFyeScpITtcblxuICAvLyBXb3JrZmxvdyBzdHJpcFxuICBwcml2YXRlIGVsV2ZCYWRnZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2YtYmFkZ2VzJykhO1xuXG4gIC8vIFNoaXAgUXVldWUgJiBJbnNwZWN0b3JcbiAgcHJpdmF0ZSBlbFF1ZXVlTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwLXF1ZXVlLWxpc3QnKSE7XG4gIHByaXZhdGUgZWxRdWV1ZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3F1ZXVlLWJhZGdlJykhO1xuICBwcml2YXRlIGVsUXVldWVDb3VudFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncXVldWUtY291bnQtdGV4dCcpITtcbiAgcHJpdmF0ZSBlbEluc3BlY3RvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwLWluc3BlY3RvcicpITtcbiAgcHJpdmF0ZSBlbEluc3BOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbmFtZScpITtcbiAgcHJpdmF0ZSBlbEluc3BNZXRhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbWV0YScpITtcbiAgcHJpdmF0ZSBlbEluc3BCaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtYmlsbCcpITtcbiAgcHJpdmF0ZSBlbEluc3BTdGF0dXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1zdGF0dXMnKSE7XG4gIHByaXZhdGUgZWxJbnNwSG9sZFJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWhvbGQtcm93JykhO1xuICBwcml2YXRlIGVsSW5zcEhvbGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1ob2xkJykhO1xuICBwcml2YXRlIGVsSW5zcFNjcmVlbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXNjcmVlbicpITtcbiAgcHJpdmF0ZSBlbEluc3BOb3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3Atbm90ZScpITtcbiAgcHJpdmF0ZSBlbEFjdEhvbGREYXlzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1ob2xkLWRheXMnKSE7XG4gIHByaXZhdGUgZWxCdG5JbnNwZWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hY3QtaW5zcGVjdCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVsQnRuSG9sZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWN0LWhvbGQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ0bkNhcmdvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hY3QtY2FyZ28nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ0bkNsZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hY3QtY2xlYXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ0blR1cm4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFjdC10dXJuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gTW9kYWxzXG4gIHByaXZhdGUgZWxUaXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbFR1dG9yaWFsT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVsVHV0U3RlcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC10YWcnKSE7XG4gIHByaXZhdGUgZWxUdXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWxUdXRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1ib2R5JykhO1xuICBwcml2YXRlIGVsQnRuVHV0TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVsQ29uY2VwdE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZWxDb25jZXB0S2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQta2lja2VyJykhO1xuICBwcml2YXRlIGVsQ29uY2VwdFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWxDb25jZXB0UGxhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1wbGFpbicpITtcbiAgcHJpdmF0ZSBlbENvbmNlcHRIaXN0b3J5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtaGlzdG9yeScpITtcbiAgcHJpdmF0ZSBlbENvbmNlcHRNb2Rlcm4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1tb2Rlcm4nKSE7XG5cbiAgcHJpdmF0ZSBlbEdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZWxHbG9zc2FyeUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcblxuICBwcml2YXRlIGVsRW5kTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1vZGFsJykhO1xuICBwcml2YXRlIGVsRW5kS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1raWNrZXInKSE7XG4gIHByaXZhdGUgZWxFbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWxFbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGVsRW5kU3RhdHNHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0cy1ncmlkJykhO1xuICBwcml2YXRlIGVsRW5kQ29tcGFyaXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtY29tcGFyaXNvbicpITtcbiAgcHJpdmF0ZSBlbEJ0bkVuZGxlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVuZGxlc3MnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAvLyBNb2JpbGUgVGFic1xuICBwcml2YXRlIGVsRGFzaFRhYnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuZGFzaC10YWInKSk7XG4gIHByaXZhdGUgZWxEYXNoU2VjdGlvbnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCcuZGFzaC1zZWN0aW9uJykpO1xuXG4gIHByaXZhdGUgbGFzdFF1ZXVlU2lnbmF0dXJlID0gJyc7XG4gIHByaXZhdGUgbGFzdENvbmNlcHRTaG93bjogQ29uY2VwdElkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdEVuZFNjcmVlblNob3duID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBTaW11bGF0aW9uLCBhdWRpbzogR2FtZUF1ZGlvLCBvbkxheW91dENoYW5nZTogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uTGF5b3V0Q2hhbmdlID0gb25MYXlvdXRDaGFuZ2U7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgLy8gVGl0bGUgU3RhcnQgQ1RBXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZWFsJywgMC43KTtcbiAgICAgIHRoaXMuc3RhcnROZXdHYW1lKHRydWUpO1xuICAgIH0pO1xuXG4gICAgLy8gUGF1c2UgLyBTcGVlZCBDb250cm9sc1xuICAgIHRoaXMuZWxCdG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnN0YXRlLnBhdXNlZCA9ICF0aGlzLnNpbS5zdGF0ZS5wYXVzZWQ7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNDUpO1xuICAgICAgdGhpcy5zeW5jVUkoY29tcHV0ZUZvcmVjYXN0KHRoaXMuc2ltLnN0YXRlLCB0aGlzLnNpbS5zdGF0ZS5wb2xpY3lEYXlzKSk7XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLmVsU3BlZWRCdG5zKSB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgY29uc3Qgc3BkID0gTnVtYmVyKGJ0bi5kYXRhc2V0LnNwZWVkKSBhcyAxIHwgMiB8IDQ7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLnNwZWVkID0gc3BkO1xuICAgICAgICB0aGlzLnNpbS5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXJjaG1lbnQnLCAwLjQpO1xuICAgICAgICB0aGlzLnN5bmNVSShjb21wdXRlRm9yZWNhc3QodGhpcy5zaW0uc3RhdGUsIHRoaXMuc2ltLnN0YXRlLnBvbGljeURheXMpKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIE11dGUgVG9nZ2xlXG4gICAgdGhpcy5lbEJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudXBkYXRlTXV0ZUJ1dHRvbigpO1xuICAgIH0pO1xuXG4gICAgLy8gUG9saWN5IFByZXNldHNcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLmVsUHJlc2V0QnRucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIGNvbnN0IGRheXMgPSBOdW1iZXIoYnRuLmRhdGFzZXQuZGF5cyk7XG4gICAgICAgIHRoaXMuc2ltLnNldFBvbGljeURheXMoZGF5cyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2VhbCcsIDAuNTUpO1xuICAgICAgICB0aGlzLnN5bmNVSShjb21wdXRlRm9yZWNhc3QodGhpcy5zaW0uc3RhdGUsIHRoaXMuc2ltLnN0YXRlLnBvbGljeURheXMpKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFBvbGljeSBTbGlkZXJcbiAgICB0aGlzLmVsUG9saWN5U2xpZGVyLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgZGF5cyA9IE51bWJlcih0aGlzLmVsUG9saWN5U2xpZGVyLnZhbHVlKTtcbiAgICAgIHRoaXMuc2ltLnNldFBvbGljeURheXMoZGF5cyk7XG4gICAgICB0aGlzLnN5bmNVSShjb21wdXRlRm9yZWNhc3QodGhpcy5zaW0uc3RhdGUsIHRoaXMuc2ltLnN0YXRlLnBvbGljeURheXMpKTtcbiAgICB9KTtcblxuICAgIC8vIEF1dG8tYXBwbHkgY2hlY2tib3hcbiAgICB0aGlzLmVsQ2hrQXV0b0hvbGQuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uc3RhdGUuYXV0b0FwcGx5UG9saWN5ID0gdGhpcy5lbENoa0F1dG9Ib2xkLmNoZWNrZWQ7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNCk7XG4gICAgfSk7XG5cbiAgICAvLyBTaGlwIEluc3BlY3RvciBDb250cm9sc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaW5zcCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkID0gbnVsbDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGFyY2htZW50JywgMC4zNSk7XG4gICAgICB0aGlzLnN5bmNVSShjb21wdXRlRm9yZWNhc3QodGhpcy5zaW0uc3RhdGUsIHRoaXMuc2ltLnN0YXRlLnBvbGljeURheXMpKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5JbnNwZWN0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkICE9PSBudWxsKSB7XG4gICAgICAgIHRoaXMuc2ltLmluc3BlY3RTaGlwKHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5Ib2xkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkICE9PSBudWxsKSB7XG4gICAgICAgIGNvbnN0IGhvbGQgPSBNYXRoLm1heCgxMCwgdGhpcy5zaW0uc3RhdGUucG9saWN5RGF5cyk7XG4gICAgICAgIHRoaXMuc2ltLmhvbGRTaGlwSW5RdWFyYW50aW5lKHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkLCBob2xkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5DYXJnby5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFNoaXBJZCAhPT0gbnVsbCkge1xuICAgICAgICB0aGlzLnNpbS51bmxvYWRDYXJnb09ubHkodGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRTaGlwSWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5lbEJ0bkNsZWFyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkICE9PSBudWxsKSB7XG4gICAgICAgIHRoaXMuc2ltLmNsZWFyU2hpcFRvRG9jayh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFNoaXBJZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsQnRuVHVybi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFNoaXBJZCAhPT0gbnVsbCkge1xuICAgICAgICB0aGlzLnNpbS50dXJuQXdheVNoaXAodGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRTaGlwSWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gVHV0b3JpYWwgQnV0dG9uc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LXNraXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmZpbmlzaFR1dG9yaWFsKCk7XG4gICAgfSk7XG4gICAgdGhpcy5lbEJ0blR1dE5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNDUpO1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsU3RlcCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxTdGVwICs9IDE7XG4gICAgICAgIHRoaXMucmVuZGVyVHV0b3JpYWwoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENvbmNlcHQgTW9kYWwgRGlzbWlzc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29uY2VwdC1vaycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGFyY2htZW50JywgMC40NSk7XG4gICAgICB0aGlzLnNpbS5kaXNtaXNzQWN0aXZlQ29uY2VwdCgpO1xuICAgICAgdGhpcy5sYXN0Q29uY2VwdFNob3duID0gbnVsbDtcbiAgICAgIHRoaXMuZWxDb25jZXB0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICAvLyBHbG9zc2FyeSBNb2RhbFxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNSk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZ2xvc3NhcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNCk7XG4gICAgICB0aGlzLmVsR2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIC8vIEVuZC1vZi1DYW1wYWlnbiBCdXR0b25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZWFsJywgMC42NSk7XG4gICAgICB0aGlzLmxhc3RFbmRTY3JlZW5TaG93biA9IGZhbHNlO1xuICAgICAgdGhpcy5lbEVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0pO1xuICAgIHRoaXMuZWxCdG5FbmRsZXNzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZWFsJywgMC42KTtcbiAgICAgIHRoaXMuc2ltLnN0YXRlLmVuZGxlc3NNb2RlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMubGFzdEVuZFNjcmVlblNob3duID0gZmFsc2U7XG4gICAgICB0aGlzLmVsRW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICAvLyBNb2JpbGUgVGFic1xuICAgIGZvciAoY29uc3QgdGFiIG9mIHRoaXMuZWxEYXNoVGFicykge1xuICAgICAgdGFiLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0YXJnZXQgPSB0YWIuZGF0YXNldC50YWIhO1xuICAgICAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy5lbERhc2hUYWJzKSB0LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHQgPT09IHRhYik7XG4gICAgICAgIGZvciAoY29uc3Qgc2VjIG9mIHRoaXMuZWxEYXNoU2VjdGlvbnMpIHtcbiAgICAgICAgICBzZWMuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLXRhYicsIHNlYy5kYXRhc2V0LnNlY3Rpb24gPT09IHRhcmdldCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXJjaG1lbnQnLCAwLjM1KTtcbiAgICAgICAgdGhpcy5vbkxheW91dENoYW5nZSgpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUucGF1c2VkID0gIXRoaXMuc2ltLnN0YXRlLnBhdXNlZDtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcxJykge1xuICAgICAgICB0aGlzLnNpbS5zdGF0ZS5zcGVlZCA9IDE7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLnNwZWVkID0gMjtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUucGF1c2VkID0gZmFsc2U7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMycgfHwgZS5rZXkgPT09ICc0Jykge1xuICAgICAgICB0aGlzLnNpbS5zdGF0ZS5zcGVlZCA9IDQ7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnZycpIHtcbiAgICAgICAgaWYgKHRoaXMuZWxHbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgICAgIGVsc2UgdGhpcy5lbEdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdtJykge1xuICAgICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICB0aGlzLmVsR2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRTaGlwSWQgPSBudWxsO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgc3RhcnROZXdHYW1lKHdpdGhUdXRvcmlhbDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2ltLnJlc2V0KHdpdGhUdXRvcmlhbCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FwcCcpPy5jbGFzc0xpc3QucmVtb3ZlKCdvbi10aXRsZScpO1xuICAgIHRoaXMuZWxUaXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbEVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxDb25jZXB0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5sYXN0Q29uY2VwdFNob3duID0gbnVsbDtcbiAgICB0aGlzLmxhc3RFbmRTY3JlZW5TaG93biA9IGZhbHNlO1xuICAgIHRoaXMubGFzdFF1ZXVlU2lnbmF0dXJlID0gJyc7XG5cbiAgICBpZiAod2l0aFR1dG9yaWFsKSB7XG4gICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2xlYXJUdXRvcmlhbEhpZ2hsaWdodHMoKTtcbiAgICAgIHRoaXMuZWxUdXRvcmlhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICAgIHRoaXMub25MYXlvdXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMuc2ltLnN0YXRlLnR1dG9yaWFsU3RlcF07XG4gICAgaWYgKCFzdGVwKSB7XG4gICAgICB0aGlzLmZpbmlzaFR1dG9yaWFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY2xlYXJUdXRvcmlhbEhpZ2hsaWdodHMoKTtcbiAgICB0aGlzLmVsVHV0b3JpYWxPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxUdXRTdGVwVGFnLnRleHRDb250ZW50ID0gYFN0ZXAgJHt0aGlzLnNpbS5zdGF0ZS50dXRvcmlhbFN0ZXAgKyAxfSBvZiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgIHRoaXMuZWxUdXRUaXRsZS50ZXh0Q29udGVudCA9IHN0ZXAudGl0bGU7XG4gICAgdGhpcy5lbFR1dEJvZHkudGV4dENvbnRlbnQgPSBzdGVwLmJvZHk7XG4gICAgdGhpcy5lbEJ0blR1dE5leHQudGV4dENvbnRlbnQgPVxuICAgICAgdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxTdGVwID09PSBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxID8gJ1N0YXJ0IEdvdmVybmluZycgOiAnTmV4dCc7XG5cbiAgICBpZiAoc3RlcC5oaWdobGlnaHRTZWxlY3Rvcikge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihzdGVwLmhpZ2hsaWdodFNlbGVjdG9yKTtcbiAgICAgIGlmICh0YXJnZXQpIHRhcmdldC5jbGFzc0xpc3QuYWRkKCd0dXQtaGlnaGxpZ2h0Jyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclR1dG9yaWFsSGlnaGxpZ2h0cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcudHV0LWhpZ2hsaWdodCcpLmZvckVhY2goKGVsKSA9PiBlbC5jbGFzc0xpc3QucmVtb3ZlKCd0dXQtaGlnaGxpZ2h0JykpO1xuICB9XG5cbiAgZmluaXNoVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5jbGVhclR1dG9yaWFsSGlnaGxpZ2h0cygpO1xuICAgIHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zaW0uc3RhdGUucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbFR1dG9yaWFsT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NlYWwnLCAwLjU1KTtcbiAgICB0aGlzLnNpbS5mbHVzaFBlbmRpbmdDb25jZXB0KCk7XG4gIH1cblxuICBkaXNtaXNzQWxsT3ZlcmxheXMoKTogdm9pZCB7XG4gICAgdGhpcy5jbGVhclR1dG9yaWFsSGlnaGxpZ2h0cygpO1xuICAgIHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zaW0uc3RhdGUuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5zaW0uc3RhdGUucGVuZGluZ0NvbmNlcHRRdWV1ZSA9IFtdO1xuICAgIHRoaXMuc2ltLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZWxUdXRvcmlhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbENvbmNlcHRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsR2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbkdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIGNvbnN0IHVubG9ja2VkID0gdGhpcy5zaW0uc3RhdGUudW5sb2NrZWRDb25jZXB0cztcbiAgICBjb25zdCBhbGxJZHMgPSBPYmplY3Qua2V5cyhHTE9TU0FSWSkgYXMgQ29uY2VwdElkW107XG4gICAgdGhpcy5lbEdsb3NzYXJ5TGlzdC5pbm5lckhUTUwgPSAnJztcblxuICAgIGZvciAoY29uc3QgaWQgb2YgYWxsSWRzKSB7XG4gICAgICBjb25zdCBlbnRyeSA9IEdMT1NTQVJZW2lkXTtcbiAgICAgIGNvbnN0IGlzVW5sb2NrZWQgPSB1bmxvY2tlZC5pbmNsdWRlcyhpZCk7XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1lbnRyeSc7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGlzVW5sb2NrZWRcbiAgICAgICAgPyBgPGg0PiR7ZW50cnkudGl0bGV9PC9oND5cbiAgICAgICAgICAgPHA+JHtlbnRyeS5wbGFpbn08L3A+XG4gICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1tb2Rlcm5cIj48c3Ryb25nPk1vZGVybiBsaW5rOjwvc3Ryb25nPiAke2VudHJ5Lm1vZGVybn08L2Rpdj5gXG4gICAgICAgIDogYDxoND4ke2VudHJ5LnRpdGxlfSA8c3BhbiBjbGFzcz1cIm11dGVkLXRleHRcIj4oTG9ja2VkIFx1MjAxNCBrZWVwIGdvdmVybmluZyB0byBkaXNjb3Zlcik8L3NwYW4+PC9oND5cbiAgICAgICAgICAgPHAgY2xhc3M9XCJtdXRlZC10ZXh0XCI+JHtlbnRyeS5raWNrZXJ9PC9wPmA7XG4gICAgICB0aGlzLmVsR2xvc3NhcnlMaXN0LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgICB0aGlzLmVsR2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTXV0ZUJ1dHRvbigpOiB2b2lkIHtcbiAgICB0aGlzLmVsQnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJztcbiAgfVxuXG4gIHN5bmNVSShmb3JlY2FzdDogRm9yZWNhc3RSZXN1bHQpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuXG4gICAgLy8gMS4gVG9wIEhVRCBCYXJcbiAgICB0aGlzLmVsRGF5LnRleHRDb250ZW50ID0gYERheSAke3N0LmRheX1gO1xuICAgIHRoaXMuZWxDYWxlbmRhci50ZXh0Q29udGVudCA9IGZvcm1hdENhbGVuZGFyRGF0ZShzdC5kYXkpO1xuICAgIHRoaXMuZWxDYXNlcy50ZXh0Q29udGVudCA9IFN0cmluZyhNYXRoLnJvdW5kKHN0LmNpdHlTeW1wdG9tYXRpYykpO1xuICAgIHRoaXMuZWxJbmN1YmF0aW5nLnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgucm91bmQoc3QuY2l0eUluY3ViYXRpbmcpKTtcbiAgICB0aGlzLmVsRm9vZC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQoc3QuZm9vZFN1cHBseSl9JWA7XG4gICAgdGhpcy5lbFRyZWFzdXJ5LnRleHRDb250ZW50ID0gTWF0aC5yb3VuZChzdC50cmVhc3VyeSkudG9Mb2NhbGVTdHJpbmcoJ2VuLVVTJyk7XG4gICAgdGhpcy5lbEdsb3NzYXJ5Q291bnQudGV4dENvbnRlbnQgPSBTdHJpbmcoc3QudW5sb2NrZWRDb25jZXB0cy5sZW5ndGgpO1xuXG4gICAgdGhpcy5lbEJ0blBhdXNlLnRleHRDb250ZW50ID0gc3QucGF1c2VkID8gJ1x1MjVCNicgOiAnXHUyM0Y4JztcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLmVsU3BlZWRCdG5zKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXN0LnBhdXNlZCAmJiBOdW1iZXIoYnRuLmRhdGFzZXQuc3BlZWQpID09PSBzdC5zcGVlZCk7XG4gICAgfVxuXG4gICAgLy8gMi4gUG9saWN5IENvbnRyb2xzICYgRm9yZWNhc3RcbiAgICB0aGlzLmVsUG9saWN5TGFiZWwudGV4dENvbnRlbnQgPSBgJHtzdC5wb2xpY3lEYXlzfSBEYXlzYDtcbiAgICB0aGlzLmVsUG9saWN5U2xpZGVyLnZhbHVlID0gU3RyaW5nKHN0LnBvbGljeURheXMpO1xuICAgIHRoaXMuZWxTbGlkZXJWYWwudGV4dENvbnRlbnQgPSBgJHtzdC5wb2xpY3lEYXlzfWRgO1xuICAgIHRoaXMuZWxDaGtBdXRvSG9sZC5jaGVja2VkID0gc3QuYXV0b0FwcGx5UG9saWN5O1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy5lbFByZXNldEJ0bnMpIHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBOdW1iZXIoYnRuLmRhdGFzZXQuZGF5cykgPT09IHN0LnBvbGljeURheXMpO1xuICAgIH1cblxuICAgIHRoaXMuZWxGY0RheXMudGV4dENvbnRlbnQgPSBTdHJpbmcoZm9yZWNhc3QucG9saWN5RGF5cyk7XG4gICAgY29uc3Qgcmlza1RpZXIgPVxuICAgICAgZm9yZWNhc3Qub3V0YnJlYWtSaXNrUGN0ID49IDUwID8gJ0hpZ2gnIDogZm9yZWNhc3Qub3V0YnJlYWtSaXNrUGN0ID49IDIyID8gJ01vZGVyYXRlJyA6ICdMb3cnO1xuICAgIHRoaXMuZWxGY1Jpc2sudGV4dENvbnRlbnQgPSBgJHtyaXNrVGllcn0gKCR7Zm9yZWNhc3Qub3V0YnJlYWtSaXNrUGN0fSUpYDtcbiAgICB0aGlzLmVsRmNSaXNrLmNsYXNzTmFtZSA9IGBmYy12YWwgJHtcbiAgICAgIGZvcmVjYXN0Lm91dGJyZWFrUmlza1BjdCA+PSA1MCA/ICdyaXNrLWhpZ2gnIDogZm9yZWNhc3Qub3V0YnJlYWtSaXNrUGN0ID49IDIyID8gJ3Jpc2stbWVkJyA6ICdyaXNrLWxvdydcbiAgICB9YDtcblxuICAgIGNvbnN0IHRyYWRlVGllciA9XG4gICAgICBmb3JlY2FzdC50cmFkZURpc3J1cHRpb25QY3QgPj0gNDAgPyAnSGVhdnknIDogZm9yZWNhc3QudHJhZGVEaXNydXB0aW9uUGN0ID49IDE4ID8gJ01vZGVyYXRlJyA6ICdNaW5pbWFsJztcbiAgICB0aGlzLmVsRmNUcmFkZS50ZXh0Q29udGVudCA9IGAke3RyYWRlVGllcn0gKC0ke2ZvcmVjYXN0LnRyYWRlRGlzcnVwdGlvblBjdH0lKWA7XG4gICAgdGhpcy5lbEZjVHJhZGUuY2xhc3NOYW1lID0gYGZjLXZhbCAke1xuICAgICAgZm9yZWNhc3QudHJhZGVEaXNydXB0aW9uUGN0ID49IDQwID8gJ3RyYWRlLWhpZ2gnIDogZm9yZWNhc3QudHJhZGVEaXNydXB0aW9uUGN0ID49IDE4ID8gJ3RyYWRlLW1lZCcgOiAndHJhZGUtbG93J1xuICAgIH1gO1xuICAgIHRoaXMuZWxGY1N1bW1hcnkudGV4dENvbnRlbnQgPSBmb3JlY2FzdC5zdW1tYXJ5O1xuXG4gICAgLy8gMy4gV29ya2Zsb3cgQmFkZ2VzIG9uIE1hcFxuICAgIGlmIChzdC51bmxvY2tlZFdvcmtmbG93cy5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMuZWxXZkJhZGdlcy5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJ3Zi1waWxsXCI+QmlsbCBvZiBIZWFsdGg8L3NwYW4+YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbFdmQmFkZ2VzLmlubmVySFRNTCA9XG4gICAgICAgIGA8c3BhbiBjbGFzcz1cIndmLXBpbGxcIj5CaWxsIG9mIEhlYWx0aDwvc3Bhbj5gICtcbiAgICAgICAgc3QudW5sb2NrZWRXb3JrZmxvd3MubWFwKCh3KSA9PiBgPHNwYW4gY2xhc3M9XCJ3Zi1waWxsXCI+JHtXT1JLRkxPV19MQUJFTFNbd119PC9zcGFuPmApLmpvaW4oJycpO1xuICAgIH1cblxuICAgIC8vIDQuIFBvcnQgQXJyaXZhbCAmIFF1YXJhbnRpbmUgUXVldWVcbiAgICBjb25zdCBhY3RpdmVTaGlwcyA9IHN0LnNoaXBzLmZpbHRlcigocykgPT4gcy5zdGF0dXMgPT09ICdhcnJpdmVkJyB8fCBzLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnIHx8IHMuc3RhdHVzID09PSAnc2FpbGluZycpO1xuICAgIGNvbnN0IHBvcnRTaGlwcyA9IHN0LnNoaXBzLmZpbHRlcigocykgPT4gcy5zdGF0dXMgPT09ICdhcnJpdmVkJyB8fCBzLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnKTtcbiAgICB0aGlzLmVsUXVldWVCYWRnZS50ZXh0Q29udGVudCA9IFN0cmluZyhwb3J0U2hpcHMubGVuZ3RoKTtcbiAgICB0aGlzLmVsUXVldWVDb3VudFRleHQudGV4dENvbnRlbnQgPSBgJHtwb3J0U2hpcHMubGVuZ3RofSBpbiBoYXJib3IgXHUyMDIyICR7YWN0aXZlU2hpcHMubGVuZ3RoIC0gcG9ydFNoaXBzLmxlbmd0aH0gYXQgc2VhYDtcblxuICAgIGNvbnN0IHNpZyA9IGFjdGl2ZVNoaXBzXG4gICAgICAubWFwKChzKSA9PiBgJHtzLmlkfToke3Muc3RhdHVzfToke3MuZGF5c0hlbGR9OiR7cy5zeW1wdG9tc0RldGVjdGVkfToke3MuaWQgPT09IHN0LnNlbGVjdGVkU2hpcElkfWApXG4gICAgICAuam9pbignfCcpO1xuICAgIGlmIChzaWcgIT09IHRoaXMubGFzdFF1ZXVlU2lnbmF0dXJlKSB7XG4gICAgICB0aGlzLmxhc3RRdWV1ZVNpZ25hdHVyZSA9IHNpZztcbiAgICAgIHRoaXMucmVuZGVyUXVldWUoYWN0aXZlU2hpcHMpO1xuICAgIH1cblxuICAgIC8vIDUuIFNoaXAgSW5zcGVjdG9yIENhcmRcbiAgICBjb25zdCBzZWxlY3RlZCA9IHN0LnNlbGVjdGVkU2hpcElkICE9PSBudWxsID8gc3Quc2hpcHMuZmluZCgocykgPT4gcy5pZCA9PT0gc3Quc2VsZWN0ZWRTaGlwSWQpID8/IG51bGwgOiBudWxsO1xuICAgIGlmIChzZWxlY3RlZCAmJiBzZWxlY3RlZC5zdGF0dXMgIT09ICdjbGVhcmVkJyAmJiBzZWxlY3RlZC5zdGF0dXMgIT09ICd0dXJuZWRfYXdheScpIHtcbiAgICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKHNlbGVjdGVkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbEluc3BlY3Rvci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyA2LiBDb25jZXB0IEF1dG8tUG9wdXAgTW9kYWxcbiAgICBpZiAoc3QuYWN0aXZlQ29uY2VwdCAmJiBzdC5hY3RpdmVDb25jZXB0ICE9PSB0aGlzLmxhc3RDb25jZXB0U2hvd24pIHtcbiAgICAgIHRoaXMubGFzdENvbmNlcHRTaG93biA9IHN0LmFjdGl2ZUNvbmNlcHQ7XG4gICAgICBjb25zdCBlbnRyeSA9IEdMT1NTQVJZW3N0LmFjdGl2ZUNvbmNlcHRdO1xuICAgICAgdGhpcy5lbENvbmNlcHRLaWNrZXIudGV4dENvbnRlbnQgPSBlbnRyeS5raWNrZXI7XG4gICAgICB0aGlzLmVsQ29uY2VwdFRpdGxlLnRleHRDb250ZW50ID0gZW50cnkudGl0bGU7XG4gICAgICB0aGlzLmVsQ29uY2VwdFBsYWluLnRleHRDb250ZW50ID0gZW50cnkucGxhaW47XG4gICAgICB0aGlzLmVsQ29uY2VwdEhpc3RvcnkudGV4dENvbnRlbnQgPSBlbnRyeS5oaXN0b3J5O1xuICAgICAgdGhpcy5lbENvbmNlcHRNb2Rlcm4udGV4dENvbnRlbnQgPSBlbnRyeS5tb2Rlcm47XG4gICAgICB0aGlzLmVsQ29uY2VwdE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIDcuIEVuZC1vZi1DYW1wYWlnbiAvIEdhbWUgT3ZlciBSZXBvcnRcbiAgICBpZiAoKHN0LnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHN0LnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykgJiYgIXRoaXMubGFzdEVuZFNjcmVlblNob3duKSB7XG4gICAgICB0aGlzLmxhc3RFbmRTY3JlZW5TaG93biA9IHRydWU7XG4gICAgICB0aGlzLnJlbmRlckVuZFJlcG9ydCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUXVldWUoc2hpcHM6IFNoaXBbXSk6IHZvaWQge1xuICAgIGlmIChzaGlwcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMuZWxRdWV1ZUxpc3QuaW5uZXJIVE1MID0gYDxkaXYgY2xhc3M9XCJlbXB0eS1xdWV1ZVwiPldhdGNoIHRoZSBBZHJpYXRpYyBsYW5lcyBcdTIwMTQgbWVyY2hhbnQgY29ncyBhcmUgYXBwcm9hY2hpbmcgUmFndXNhLjwvZGl2PmA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU29ydDogaW5mZWN0ZWQgZmlyc3QsIHRoZW4gYXJyaXZlZCwgdGhlbiBxdWFyYW50aW5lLCB0aGVuIHNhaWxpbmdcbiAgICBjb25zdCBvcmRlcjogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHsgYXJyaXZlZDogMSwgcXVhcmFudGluZTogMiwgc2FpbGluZzogMyB9O1xuICAgIGNvbnN0IHNvcnRlZCA9IFsuLi5zaGlwc10uc29ydCgoYSwgYikgPT4ge1xuICAgICAgaWYgKGEuc3ltcHRvbXNEZXRlY3RlZCAhPT0gYi5zeW1wdG9tc0RldGVjdGVkKSByZXR1cm4gYS5zeW1wdG9tc0RldGVjdGVkID8gLTEgOiAxO1xuICAgICAgcmV0dXJuIChvcmRlclthLnN0YXR1c10gPz8gOSkgLSAob3JkZXJbYi5zdGF0dXNdID8/IDkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbFF1ZXVlTGlzdC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IHNoaXAgb2Ygc29ydGVkKSB7XG4gICAgICBjb25zdCBwb3J0ID0gUE9SVFNbc2hpcC5vcmlnaW5dO1xuICAgICAgY29uc3QgaXRlbSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHNoaXAuaWQgPT09IHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkU2hpcElkO1xuICAgICAgaXRlbS5jbGFzc05hbWUgPSBgcXVldWUtaXRlbSR7aXNTZWxlY3RlZCA/ICcgc2VsZWN0ZWQnIDogJyd9JHtzaGlwLnN5bXB0b21zRGV0ZWN0ZWQgPyAnIGluZmVjdGVkLWFsZXJ0JyA6ICcnfWA7XG5cbiAgICAgIGxldCBzdGF0dXNUZXh0ID0gJ1NhaWxpbmcnO1xuICAgICAgbGV0IHN0YXR1c0NscyA9ICdzdC1hcnJpdmVkJztcbiAgICAgIGlmIChzaGlwLnN5bXB0b21zRGV0ZWN0ZWQpIHtcbiAgICAgICAgc3RhdHVzVGV4dCA9ICdQTEFHVUUgU1BPVFRFRCc7XG4gICAgICAgIHN0YXR1c0NscyA9ICdzdC1pbmZlY3RlZCc7XG4gICAgICB9IGVsc2UgaWYgKHNoaXAuc3RhdHVzID09PSAncXVhcmFudGluZScpIHtcbiAgICAgICAgc3RhdHVzVGV4dCA9IGBIZWxkICR7c2hpcC5kYXlzSGVsZH0vJHtzaGlwLnRhcmdldEhvbGREYXlzfWRgO1xuICAgICAgICBzdGF0dXNDbHMgPSBzaGlwLmRheXNIZWxkID49IHNoaXAudGFyZ2V0SG9sZERheXMgPyAnc3QtcmVhZHknIDogJ3N0LXF1YXJhbnRpbmUnO1xuICAgICAgfSBlbHNlIGlmIChzaGlwLnN0YXR1cyA9PT0gJ2Fycml2ZWQnKSB7XG4gICAgICAgIHN0YXR1c1RleHQgPSAnQXQgQW5jaG9yYWdlJztcbiAgICAgICAgc3RhdHVzQ2xzID0gJ3N0LWFycml2ZWQnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZXRhID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKCgxIC0gc2hpcC52b3lhZ2VQcm9ncmVzcykgKiBzaGlwLnZveWFnZUR1cmF0aW9uRGF5cykpO1xuICAgICAgICBzdGF0dXNUZXh0ID0gYEVUQSAke2V0YX1kYDtcbiAgICAgIH1cblxuICAgICAgaXRlbS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJxaS1tYWluXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJxaS1uYW1lXCI+JHtzaGlwLm5hbWV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicWktc3ViXCI+JHtwb3J0Lm5hbWV9IFx1MjAyMiAke3NoaXAuY2FyZ299IFx1MjAyMiAke3NoaXAuYmlsbE9mSGVhbHRofTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJxaS1yaWdodFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicWktc3RhdHVzICR7c3RhdHVzQ2xzfVwiPiR7c3RhdHVzVGV4dH08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgaXRlbS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRTaGlwSWQgPSBzaGlwLmlkO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNCk7XG4gICAgICAgIHRoaXMuc3luY1VJKGNvbXB1dGVGb3JlY2FzdCh0aGlzLnNpbS5zdGF0ZSwgdGhpcy5zaW0uc3RhdGUucG9saWN5RGF5cykpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmVsUXVldWVMaXN0LmFwcGVuZENoaWxkKGl0ZW0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySW5zcGVjdG9yKHNoaXA6IFNoaXApOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IHBvcnQgPSBQT1JUU1tzaGlwLm9yaWdpbl07XG4gICAgdGhpcy5lbEluc3BlY3Rvci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsSW5zcE5hbWUudGV4dENvbnRlbnQgPSBzaGlwLm5hbWU7XG4gICAgdGhpcy5lbEluc3BNZXRhLnRleHRDb250ZW50ID0gYEZyb20gJHtwb3J0Lm5hbWV9IFx1MjAyMiAke3NoaXAuY2FyZ299ICgrJHtzaGlwLmNhcmdvVmFsdWV9ZCkgXHUyMDIyICR7c2hpcC5jcmV3Q291bnR9IENyZXdgO1xuXG4gICAgdGhpcy5lbEluc3BCaWxsLnRleHRDb250ZW50ID0gc2hpcC5iaWxsT2ZIZWFsdGg7XG4gICAgdGhpcy5lbEluc3BCaWxsLmNsYXNzTmFtZSA9IGBwaWxsLXRhZyAke1xuICAgICAgc2hpcC5iaWxsT2ZIZWFsdGggPT09ICdDbGVhbidcbiAgICAgICAgPyAncGlsbC1jbGVhbidcbiAgICAgICAgOiBzaGlwLmJpbGxPZkhlYWx0aCA9PT0gJ1VudmVyaWZpZWQnXG4gICAgICAgID8gJ3BpbGwtdW52ZXJpZmllZCdcbiAgICAgICAgOiAncGlsbC1zdXNwZWN0J1xuICAgIH1gO1xuXG4gICAgY29uc3Qgc3RhdHVzTGFiZWxzOiBSZWNvcmQ8U2hpcFsnc3RhdHVzJ10sIHN0cmluZz4gPSB7XG4gICAgICBzYWlsaW5nOiAnU2FpbGluZyB0b3dhcmQgUmFndXNhJyxcbiAgICAgIGFycml2ZWQ6ICdBbmNob3JlZCBcdTIwMTQgQXdhaXRpbmcgT3JkZXJzJyxcbiAgICAgIHF1YXJhbnRpbmU6ICdIZWxkIGF0IExhemFyZXR0byBJc2xhbmQnLFxuICAgICAgY2xlYXJlZDogJ0NsZWFyZWQgdG8gRG9jaycsXG4gICAgICB0dXJuZWRfYXdheTogJ1R1cm5lZCBBd2F5JyxcbiAgICB9O1xuICAgIHRoaXMuZWxJbnNwU3RhdHVzLnRleHRDb250ZW50ID0gc2hpcC5zeW1wdG9tc0RldGVjdGVkID8gJ0FDVElWRSBQTEFHVUUgT05CT0FSRCEnIDogc3RhdHVzTGFiZWxzW3NoaXAuc3RhdHVzXTtcblxuICAgIGlmIChzaGlwLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnKSB7XG4gICAgICB0aGlzLmVsSW5zcEhvbGRSb3cuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVsSW5zcEhvbGQudGV4dENvbnRlbnQgPSBgJHtzaGlwLmRheXNIZWxkfSAvICR7c2hpcC50YXJnZXRIb2xkRGF5c30gZGF5c2A7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxJbnNwSG9sZFJvdy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICBpZiAoc2hpcC5zeW1wdG9tc0RldGVjdGVkKSB7XG4gICAgICB0aGlzLmVsSW5zcFNjcmVlbi50ZXh0Q29udGVudCA9ICdGZXZlciAmIEJ1Ym9lcyBDb25maXJtZWQhJztcbiAgICAgIHRoaXMuZWxJbnNwU2NyZWVuLnN0eWxlLmNvbG9yID0gJyM5ZTJhMmInO1xuICAgIH0gZWxzZSBpZiAoc2hpcC5pbnNwZWN0ZWQpIHtcbiAgICAgIHRoaXMuZWxJbnNwU2NyZWVuLnRleHRDb250ZW50ID0gc3QudW5sb2NrZWRXb3JrZmxvd3MuaW5jbHVkZXMoJ3N5bXB0b21fc2NyZWVuaW5nJylcbiAgICAgICAgPyAnTm8gdmlzaWJsZSBzeW1wdG9tcyB0b2RheSdcbiAgICAgICAgOiAnTWFuaWZlc3QgdmVyaWZpZWQgKGhpZGRlbiBjYXNlcyBwb3NzaWJsZSknO1xuICAgICAgdGhpcy5lbEluc3BTY3JlZW4uc3R5bGUuY29sb3IgPSAnIzJhNjg0Nyc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxJbnNwU2NyZWVuLnRleHRDb250ZW50ID0gJ05vdCB5ZXQgaW5zcGVjdGVkJztcbiAgICAgIHRoaXMuZWxJbnNwU2NyZWVuLnN0eWxlLmNvbG9yID0gJyM1YzQ2MzEnO1xuICAgIH1cblxuICAgIGNvbnN0IHJpc2sgPSBnZXRQb3J0Q3VycmVudFJpc2soc2hpcC5vcmlnaW4sIHN0LmRheSk7XG4gICAgaWYgKHNoaXAuc3ltcHRvbXNEZXRlY3RlZCkge1xuICAgICAgdGhpcy5lbEluc3BOb3RlLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1BsYWd1ZSBoYXMgc3VyZmFjZWQgb25ib2FyZCEgVHVybiB0aGlzIHZlc3NlbCBhd2F5IG9yIGtlZXAgaXQgaXNvbGF0ZWQgc28gaW5mZWN0aW9uIGRvZXMgbm90IGVudGVyIFJhZ3VzYS4nO1xuICAgIH0gZWxzZSBpZiAoc3QudW5sb2NrZWRXb3JrZmxvd3MuaW5jbHVkZXMoJ29yaWdpbl9hbGVydHMnKSAmJiByaXNrID49IDAuNTIpIHtcbiAgICAgIHRoaXMuZWxJbnNwTm90ZS50ZXh0Q29udGVudCA9IGBDb25zdWxhdGUgQWxlcnQ6ICR7cG9ydC5uYW1lfSBpcyBjdXJyZW50bHkgZXhwZXJpZW5jaW5nIGEgc2V2ZXJlIHBsYWd1ZSB3YXZlLiBRdWFyYW50aW5lIGhvbGQgc3Ryb25nbHkgYWR2aXNlZC5gO1xuICAgIH0gZWxzZSBpZiAoc2hpcC5zdGF0dXMgPT09ICdzYWlsaW5nJykge1xuICAgICAgdGhpcy5lbEluc3BOb3RlLnRleHRDb250ZW50ID0gJ1Zlc3NlbCBpcyBzdGlsbCBhdCBzZWEuIEFjdGlvbnMgdW5sb2NrIG9uY2UgaXQgcmVhY2hlcyBSYWd1c2FcdTIwMTlzIG91dGVyIGFuY2hvcmFnZS4nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVsSW5zcE5vdGUudGV4dENvbnRlbnQgPVxuICAgICAgICAnRXZlbiBjcmV3cyB3aXRoIGEgQ2xlYW4gQmlsbCBvZiBIZWFsdGggbWF5IGNhcnJ5IGhpZGRlbiBpbmN1YmF0aW5nIHBsYWd1ZS4gSG9sZGluZyB0aGVtIHJldmVhbHMgaWxsbmVzcyBzYWZlbHkgb2Zmc2hvcmUuJztcbiAgICB9XG5cbiAgICBjb25zdCBjYW5BY3QgPSBzaGlwLnN0YXR1cyA9PT0gJ2Fycml2ZWQnIHx8IHNoaXAuc3RhdHVzID09PSAncXVhcmFudGluZSc7XG4gICAgdGhpcy5lbEJ0bkluc3BlY3QuZGlzYWJsZWQgPSAhY2FuQWN0IHx8IHNoaXAuaW5zcGVjdGVkO1xuICAgIHRoaXMuZWxCdG5Ib2xkLmRpc2FibGVkID0gIWNhbkFjdCB8fCBzaGlwLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnO1xuICAgIHRoaXMuZWxCdG5DbGVhci5kaXNhYmxlZCA9ICFjYW5BY3Q7XG4gICAgdGhpcy5lbEJ0blR1cm4uZGlzYWJsZWQgPSAhY2FuQWN0O1xuXG4gICAgY29uc3QgaG9sZERheXMgPSBNYXRoLm1heCgxMCwgc3QucG9saWN5RGF5cyk7XG4gICAgdGhpcy5lbEFjdEhvbGREYXlzLnRleHRDb250ZW50ID0gU3RyaW5nKGhvbGREYXlzKTtcblxuICAgIGNvbnN0IGNhblNlcGFyYXRlQ2FyZ28gPVxuICAgICAgY2FuQWN0ICYmXG4gICAgICBzdC51bmxvY2tlZFdvcmtmbG93cy5pbmNsdWRlcygnY2FyZ29fc2VwYXJhdGlvbicpICYmXG4gICAgICAhc2hpcC5jYXJnb1VubG9hZGVkICYmXG4gICAgICBzaGlwLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmUnO1xuICAgIHRoaXMuZWxCdG5DYXJnby5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhY2FuU2VwYXJhdGVDYXJnbyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZFJlcG9ydCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IGF2Z1BvbGljeSA9IE1hdGgucm91bmQoc3QucG9saWN5SGlzdG9yeVN1bSAvIE1hdGgubWF4KDEsIHN0LnBvbGljeUhpc3RvcnlDb3VudCkpO1xuICAgIGNvbnN0IHN1cnZpdmVkUGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZCgoKHN0LmNpdHlQb3B1bGF0aW9uIC0gc3QuY2l0eURlYXRocykgLyBzdC5jaXR5UG9wdWxhdGlvbikgKiAxMDApKTtcblxuICAgIHRoaXMuZWxFbmRLaWNrZXIudGV4dENvbnRlbnQgPVxuICAgICAgc3Quc2NyZWVuID09PSAndmljdG9yeScgPyBgRGF5ICR7c3QuZGF5fSBcdTIwMjIgQ2FtcGFpZ24gQ29tcGxldGVgIDogYERheSAke3N0LmRheX0gXHUyMDIyIFBvcnQgQ3Jpc2lzYDtcbiAgICB0aGlzLmVsRW5kVGl0bGUudGV4dENvbnRlbnQgPVxuICAgICAgc3Quc2NyZWVuID09PSAndmljdG9yeScgPyAnUmFndXNhIEVuZHVyZXMgdGhlIFBsYWd1ZSBXYXZlIScgOiAnVGhlIEhhcmJvciBIYXMgRmFsbGVuJztcbiAgICB0aGlzLmVsRW5kU3VtbWFyeS50ZXh0Q29udGVudCA9IHN0LmVuZFJlYXNvbjtcblxuICAgIHRoaXMuZWxFbmRTdGF0c0dyaWQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+PHNwYW4+UG9wdWxhdGlvbiBQcm90ZWN0ZWQ8L3NwYW4+PHN0cm9uZz4ke3N1cnZpdmVkUGN0fSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPjxzcGFuPkF2ZXJhZ2UgSG9sZCBQb2xpY3k8L3NwYW4+PHN0cm9uZz4ke2F2Z1BvbGljeX0gRGF5czwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+PHNwYW4+T3V0YnJlYWtzIENhdWdodCBPZmZzaG9yZTwvc3Bhbj48c3Ryb25nPiR7c3Qub3V0YnJlYWtzQ2F1Z2h0SW5Ib2xkfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+PHNwYW4+RmluYWwgU3VwcGxpZXMgLyBEdWNhdHM8L3NwYW4+PHN0cm9uZz4ke01hdGgucm91bmQoc3QuZm9vZFN1cHBseSl9JSAvICR7TWF0aC5yb3VuZChzdC50cmVhc3VyeSl9PC9zdHJvbmc+PC9kaXY+XG4gICAgYDtcblxuICAgIGxldCBoaXN0b3JpY2FsQ29tcGFyZSA9ICcnO1xuICAgIGlmIChhdmdQb2xpY3kgPCAxOCkge1xuICAgICAgaGlzdG9yaWNhbENvbXBhcmUgPVxuICAgICAgICAnPHN0cm9uZz5IaXN0b3JpY2FsIENvbXBhcmlzb246PC9zdHJvbmc+IFlvdXIgc2hvcnQgaG9sZCBrZXB0IHRyYWRlIGJyaXNrLCBzaW1pbGFyIHRvIGNpdGllcyB0aGF0IHN0YXllZCBvcGVuIGluIDEzNDdcdTIwMTRsZWF2aW5nIGxpdHRsZSB0aW1lIGZvciBoaWRkZW4gaW5jdWJhdGlvbiBjaGFpbnMgdG8gc3VyZmFjZS4nO1xuICAgIH0gZWxzZSBpZiAoYXZnUG9saWN5IDw9IDM0KSB7XG4gICAgICBoaXN0b3JpY2FsQ29tcGFyZSA9XG4gICAgICAgICc8c3Ryb25nPkhpc3RvcmljYWwgQ29tcGFyaXNvbjo8L3N0cm9uZz4gWW91ciBzdHJhdGVneSBjbG9zZWx5IG1hdGNoZWQgPHN0cm9uZz5EdWJyb3ZuaWtcdTIwMTlzIDEzNzcgVHJlbnRpbm8gKDMwIGRheXMpPC9zdHJvbmc+XHUyMDE0Y2F0Y2hpbmcgbW9zdCBvdXRicmVha3Mgd2hpbGUgcHJlc2VydmluZyBBZHJpYXRpYyBjb21tZXJjZSEnO1xuICAgIH0gZWxzZSB7XG4gICAgICBoaXN0b3JpY2FsQ29tcGFyZSA9XG4gICAgICAgICc8c3Ryb25nPkhpc3RvcmljYWwgQ29tcGFyaXNvbjo8L3N0cm9uZz4gWW91ciBzdHJpY3QgaG9sZCBlY2hvZWQgPHN0cm9uZz5WZW5pY2VcdTIwMTlzIDQwLWRheSBRdWFyYW50aW5lPC9zdHJvbmc+XHUyMDE0bWF4aW1pemluZyBjb250YWlubWVudCB3aGlsZSByZXF1aXJpbmcgY2FyZWZ1bCBzdXBwbHkgbWFuYWdlbWVudC4nO1xuICAgIH1cbiAgICB0aGlzLmVsRW5kQ29tcGFyaXNvbi5pbm5lckhUTUwgPSBoaXN0b3JpY2FsQ29tcGFyZTtcbiAgICB0aGlzLmVsQnRuRW5kbGVzcy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICd2aWN0b3J5Jyk7XG4gICAgdGhpcy5lbEVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBDaGFydFJlbmRlcmVyIH0gZnJvbSAnLi9jaGFydFJlbmRlcmVyJztcbmltcG9ydCB7IE1hcFJlbmRlcmVyIH0gZnJvbSAnLi9tYXBSZW5kZXJlcic7XG5pbXBvcnQgeyBjb21wdXRlRm9yZWNhc3QsIFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgRGFzaGJvYXJkVUkgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBidW5kbGVkIG1lZGlldmFsIGZvbnRzIGJlZm9yZSBpbml0aWFsIGNhbnZhcyBkcmF3XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIENvbnRpbnVlIGdyYWNlZnVsbHkgaWYgZm9udHMgQVBJIHVuYXZhaWxhYmxlXG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNpbXVsYXRpb24oe1xuICAgIG9uU2hpcEFycml2ZWQ6ICgpID0+IGF1ZGlvLnBsYXlTZngoJ2JlbGwnLCAwLjUpLFxuICAgIG9uSW5mZWN0aW9uRGV0ZWN0ZWQ6ICgpID0+IGF1ZGlvLnBsYXlTZngoJ2FsZXJ0JywgMC43MiksXG4gICAgb25PdXRicmVha0luQ2l0eTogKCkgPT4gYXVkaW8ucGxheVNmeCgnYWxlcnQnLCAwLjgpLFxuICAgIG9uV29ya2Zsb3dVbmxvY2tlZDogKCkgPT4gYXVkaW8ucGxheVNmeCgndW5sb2NrJywgMC43NSksXG4gICAgb25Db25jZXB0VHJpZ2dlcmVkOiAoKSA9PiBhdWRpby5wbGF5U2Z4KCdwYXJjaG1lbnQnLCAwLjUpLFxuICAgIG9uQWN0aW9uRmVlZGJhY2s6ICgpID0+IGF1ZGlvLnBsYXlTZngoJ3NlYWwnLCAwLjYpLFxuICB9KTtcblxuICBjb25zdCBtYXBDYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFwLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCBlcGlDYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhcnQtZXBpZGVtaWMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgY29uc3QgdHJhZGVDYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhcnQtdHJhZGUnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcblxuICBjb25zdCBtYXBSZW5kZXJlciA9IG5ldyBNYXBSZW5kZXJlcihtYXBDYW52YXMpO1xuICBjb25zdCBjaGFydFJlbmRlcmVyID0gbmV3IENoYXJ0UmVuZGVyZXIoZXBpQ2FudmFzLCB0cmFkZUNhbnZhcyk7XG5cbiAgY29uc3QgaGFuZGxlUmVzaXplID0gKCk6IHZvaWQgPT4ge1xuICAgIG1hcFJlbmRlcmVyLnJlc2l6ZSgpO1xuICAgIGNoYXJ0UmVuZGVyZXIucmVzaXplKCk7XG4gICAgY29uc3QgZmMgPSBjb21wdXRlRm9yZWNhc3Qoc2ltLnN0YXRlLCBzaW0uc3RhdGUucG9saWN5RGF5cyk7XG4gICAgY2hhcnRSZW5kZXJlci5yZW5kZXIoc2ltLnN0YXRlLCBmYyk7XG4gIH07XG5cbiAgY29uc3QgdWkgPSBuZXcgRGFzaGJvYXJkVUkoc2ltLCBhdWRpbywgaGFuZGxlUmVzaXplKTtcblxuICAvLyBJbnRlcmFjdGl2ZSBtYXAgdGFwL2NsaWNrIHRvIHNlbGVjdCBzaGlwc1xuICBtYXBDYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZSkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IGJvdW5kcyA9IG1hcENhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCB4ID0gZS5jbGllbnRYIC0gYm91bmRzLmxlZnQ7XG4gICAgY29uc3QgeSA9IGUuY2xpZW50WSAtIGJvdW5kcy50b3A7XG4gICAgY29uc3QgcGlja2VkID0gbWFwUmVuZGVyZXIucGlja1NoaXBBdCh4LCB5LCBzaW0uc3RhdGUuc2hpcHMpO1xuICAgIGlmIChwaWNrZWQpIHtcbiAgICAgIHNpbS5zdGF0ZS5zZWxlY3RlZFNoaXBJZCA9IHBpY2tlZC5pZDtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNDUpO1xuICAgICAgdWkuc3luY1VJKGNvbXB1dGVGb3JlY2FzdChzaW0uc3RhdGUsIHNpbS5zdGF0ZS5wb2xpY3lEYXlzKSk7XG4gICAgfSBlbHNlIGlmIChzaW0uc3RhdGUuc2VsZWN0ZWRTaGlwSWQgIT09IG51bGwpIHtcbiAgICAgIHNpbS5zdGF0ZS5zZWxlY3RlZFNoaXBJZCA9IG51bGw7XG4gICAgICB1aS5zeW5jVUkoY29tcHV0ZUZvcmVjYXN0KHNpbS5zdGF0ZSwgc2ltLnN0YXRlLnBvbGljeURheXMpKTtcbiAgICB9XG4gIH0pO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBoYW5kbGVSZXNpemUpO1xuICBoYW5kbGVSZXNpemUoKTtcblxuICAvLyBFeHBvc2UgdHlwZWQgd2luZG93LmdhbWUgaGFuZGxlIGZvciBkZXRlcm1pbmlzdGljIHRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIGNvbnN0IHVwZGF0ZUhhbmRsZVN0YXRlID0gKCkgPT4ge1xuICAgIGNvbnN0IHN0ID0gc2ltLnN0YXRlO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHN0LnNjcmVlbixcbiAgICAgIHNjb3JlOiBzdC5zY29yZSxcbiAgICAgIGRheTogc3QuZGF5LFxuICAgICAgcG9saWN5RGF5czogc3QucG9saWN5RGF5cyxcbiAgICAgIGNpdHlTeW1wdG9tYXRpYzogTWF0aC5yb3VuZChzdC5jaXR5U3ltcHRvbWF0aWMpLFxuICAgICAgY2l0eUluY3ViYXRpbmc6IE1hdGgucm91bmQoc3QuY2l0eUluY3ViYXRpbmcpLFxuICAgICAgZm9vZFN1cHBseTogTWF0aC5yb3VuZChzdC5mb29kU3VwcGx5KSxcbiAgICAgIHRyZWFzdXJ5OiBNYXRoLnJvdW5kKHN0LnRyZWFzdXJ5KSxcbiAgICAgIHNoaXBzQ291bnQ6IHN0LnNoaXBzLmxlbmd0aCxcbiAgICAgIHBhdXNlZDogc3QucGF1c2VkLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHN0LnR1dG9yaWFsQWN0aXZlLFxuICAgICAgYWN0aXZlQ29uY2VwdDogc3QuYWN0aXZlQ29uY2VwdCxcbiAgICB9O1xuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiB1cGRhdGVIYW5kbGVTdGF0ZSgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGZjID0gY29tcHV0ZUZvcmVjYXN0KHNpbS5zdGF0ZSwgc2ltLnN0YXRlLnBvbGljeURheXMpO1xuICAgICAgdWkuc3luY1VJKGZjKTtcbiAgICAgIG1hcFJlbmRlcmVyLnJlbmRlcihzaW0uc3RhdGUsIDAuMDE2KTtcbiAgICAgIGNoYXJ0UmVuZGVyZXIucmVuZGVyKHNpbS5zdGF0ZSwgZmMpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHVpLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgfSxcbiAgICBzZXRQb2xpY3koZGF5czogbnVtYmVyKSB7XG4gICAgICBzaW0uc2V0UG9saWN5RGF5cyhkYXlzKTtcbiAgICAgIGNvbnN0IGZjID0gY29tcHV0ZUZvcmVjYXN0KHNpbS5zdGF0ZSwgc2ltLnN0YXRlLnBvbGljeURheXMpO1xuICAgICAgdWkuc3luY1VJKGZjKTtcbiAgICAgIGNoYXJ0UmVuZGVyZXIucmVuZGVyKHNpbS5zdGF0ZSwgZmMpO1xuICAgIH0sXG4gICAgZGlzbWlzc092ZXJsYXlzKCkge1xuICAgICAgdWkuZGlzbWlzc0FsbE92ZXJsYXlzKCk7XG4gICAgfSxcbiAgfTtcblxuICAvLyBJbml0aWFsIFVJICYgY2hhcnQgc3luY1xuICBjb25zdCBpbml0aWFsRmMgPSBjb21wdXRlRm9yZWNhc3Qoc2ltLnN0YXRlLCBzaW0uc3RhdGUucG9saWN5RGF5cyk7XG4gIHVpLnN5bmNVSShpbml0aWFsRmMpO1xuICBjaGFydFJlbmRlcmVyLnJlbmRlcihzaW0uc3RhdGUsIGluaXRpYWxGYyk7XG5cbiAgLy8gTWFpbiA2MGZwcyBhbmltYXRpb24gJiBzaW11bGF0aW9uIGxvb3BcbiAgbGV0IGxhc3RUcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICBsZXQgdWlBY2N1bSA9IDA7XG5cbiAgY29uc3QgdGljayA9IChub3c6IG51bWJlcik6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgTWF0aC5tYXgoMCwgKG5vdyAtIGxhc3RUcykgLyAxMDAwKSk7XG4gICAgbGFzdFRzID0gbm93O1xuXG4gICAgc2ltLnN0ZXAoZHQpO1xuICAgIG1hcFJlbmRlcmVyLnJlbmRlcihzaW0uc3RhdGUsIGR0KTtcblxuICAgIHVpQWNjdW0gKz0gZHQ7XG4gICAgaWYgKHVpQWNjdW0gPj0gMC4xMikge1xuICAgICAgdWlBY2N1bSA9IDA7XG4gICAgICBjb25zdCBmYyA9IGNvbXB1dGVGb3JlY2FzdChzaW0uc3RhdGUsIHNpbS5zdGF0ZS5wb2xpY3lEYXlzKTtcbiAgICAgIHVpLnN5bmNVSShmYyk7XG4gICAgICBjaGFydFJlbmRlcmVyLnJlbmRlcihzaW0uc3RhdGUsIGZjKTtcbiAgICB9XG5cbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gIH07XG5cbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7QUE0REEsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtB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
