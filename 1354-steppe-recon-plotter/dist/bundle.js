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

  // src/mapData.ts
  var GRID_COLS = 10;
  var GRID_ROWS = 8;
  var COL_LABELS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  var MAP_LAYOUT = [
    "..^...~..^",
    ".^^..~...^",
    "....T=..^.",
    "...^.~....",
    "..T..~..T.",
    "....^=...^",
    ".^...~....",
    "...T..~..^"
  ];
  var CHAR_TO_TERRAIN = {
    ".": "steppe",
    "^": "ridge",
    "~": "river",
    "=": "ford",
    "T": "shelter"
  };
  function getTerrain(col, row) {
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return "steppe";
    const ch = MAP_LAYOUT[row][col];
    return CHAR_TO_TERRAIN[ch] ?? "steppe";
  }
  function coordToLabel(col, row) {
    const c = COL_LABELS[Math.max(0, Math.min(GRID_COLS - 1, col))] ?? "A";
    const r = Math.max(1, Math.min(GRID_ROWS, row + 1));
    return `${c}${r}`;
  }
  function gridDist(a, b) {
    return Math.hypot(a.col - b.col, a.row - b.row);
  }
  function terrainMoveCost(t) {
    switch (t) {
      case "river":
        return 2;
      case "ridge":
        return 1.25;
      case "ford":
        return 1;
      case "shelter":
        return 1;
      default:
        return 1;
    }
  }
  function terrainLabel(t) {
    switch (t) {
      case "ridge":
        return "High Ridge (+Sight)";
      case "river":
        return "Deep River (Slows March)";
      case "ford":
        return "Shallow Ford (Crossing)";
      case "shelter":
        return "Timber Hollow (Shelter & Forage)";
      default:
        return "Open Steppe";
    }
  }
  var RIVER_CENTERLINE = [
    { x: 6.5, y: -0.2 },
    { x: 6.4, y: 0.5 },
    { x: 5.7, y: 1.5 },
    { x: 5.5, y: 2.5 },
    { x: 5.4, y: 3.5 },
    { x: 5.5, y: 4.5 },
    { x: 5.6, y: 5.5 },
    { x: 5.7, y: 6.5 },
    { x: 6.5, y: 7.5 },
    { x: 6.7, y: 8.2 }
  ];

  // src/renderer.ts
  var CartographyRenderer = class {
    canvas;
    ctx;
    parchmentImg = null;
    width = 1280;
    height = 720;
    dpr = 1;
    layout = {
      originX: 40,
      originY: 64,
      cellSize: 64,
      boardW: 640,
      boardH: 512
    };
    hoverTile = null;
    interactionMode = "march";
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("2D canvas context unavailable");
      this.ctx = ctx;
      const img = new Image();
      img.src = "assets/textures/parchment_bg.png";
      img.onload = () => {
        this.parchmentImg = img;
      };
      this.resize();
    }
    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.computeLayout();
    }
    computeLayout() {
      const isNarrow = this.width <= 760;
      const isShortLandscape = this.height <= 460 && this.width >= 560;
      const topMargin = isNarrow ? 64 : isShortLandscape ? 54 : 74;
      const bottomMargin = isNarrow ? Math.round(this.height * 0.45) : 26;
      const leftMargin = 34;
      const rightMargin = isNarrow ? 20 : isShortLandscape ? 274 : 316;
      const availW = Math.max(200, this.width - leftMargin - rightMargin);
      const availH = Math.max(180, this.height - topMargin - bottomMargin);
      const cellSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      const boardW = cellSize * GRID_COLS;
      const boardH = cellSize * GRID_ROWS;
      const originX = Math.round(leftMargin + (availW - boardW) * 0.5);
      const originY = Math.round(topMargin + (availH - boardH) * 0.5);
      this.layout = { originX, originY, cellSize, boardW, boardH };
    }
    screenToGrid(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const col = Math.floor((x - this.layout.originX) / this.layout.cellSize);
      const row = Math.floor((y - this.layout.originY) / this.layout.cellSize);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
    tileCenter(col, row) {
      return {
        x: this.layout.originX + (col + 0.5) * this.layout.cellSize,
        y: this.layout.originY + (row + 0.5) * this.layout.cellSize
      };
    }
    render(sim) {
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      this.drawParchment(ctx);
      this.drawMapFrame(ctx);
      this.drawTerrain(ctx);
      this.drawGrid(ctx);
      const selected = sim.getUnit(sim.selectedUnitId);
      if (sim.screen === "playing" && selected && selected.side === "ally") {
        if (this.interactionMode === "march") {
          this.drawReachableTiles(ctx, sim, selected);
        }
        this.drawCommLink(ctx, sim, selected);
      }
      for (const m of sim.intelMarkers) {
        if (m.isLive && !m.isDecoy) {
          const enemy = sim.getUnit(m.enemyId);
          if (enemy) this.drawVisibilityCone(ctx, sim, enemy, "rgba(166, 61, 45, 0.14)", "rgba(166, 61, 45, 0.45)");
        }
      }
      for (const ally of sim.getAllies()) {
        const isSel = ally.id === sim.selectedUnitId;
        this.drawVisibilityCone(
          ctx,
          sim,
          ally,
          isSel ? "rgba(36, 92, 107, 0.22)" : "rgba(36, 92, 107, 0.13)",
          isSel ? "rgba(36, 92, 107, 0.72)" : "rgba(36, 92, 107, 0.36)"
        );
      }
      for (const ally of sim.getAllies()) {
        this.drawTrail(ctx, ally.trail, "rgba(36, 92, 107, 0.65)");
        if (ally.plannedOrder?.type === "march" && ally.plannedOrder.target) {
          this.drawPlannedOrder(ctx, ally, ally.plannedOrder.target, ally.plannedOrder.deliverOnDay > sim.day);
        }
      }
      for (const m of sim.intelMarkers) {
        this.drawIntelMarker(ctx, sim, m);
      }
      for (const ally of sim.getAllies()) {
        this.drawAllyUnit(ctx, sim, ally, ally.id === sim.selectedUnitId);
      }
      for (const cf of sim.courierFlights) {
        this.drawCourierFlight(ctx, cf);
      }
      if (this.hoverTile && sim.screen === "playing") {
        this.drawHoverReticle(ctx, this.hoverTile);
      }
      this.drawWeatherOverlay(ctx, sim);
      this.drawCompassRose(ctx);
      ctx.restore();
    }
    drawParchment(ctx) {
      if (this.parchmentImg && this.parchmentImg.complete && this.parchmentImg.naturalWidth > 0) {
        const pat = ctx.createPattern(this.parchmentImg, "repeat");
        if (pat) {
          ctx.fillStyle = pat;
          ctx.fillRect(0, 0, this.width, this.height);
        }
      } else {
        ctx.fillStyle = "#e8dcc0";
        ctx.fillRect(0, 0, this.width, this.height);
      }
      const grad = ctx.createRadialGradient(
        this.width * 0.45,
        this.height * 0.5,
        Math.min(this.width, this.height) * 0.25,
        this.width * 0.5,
        this.height * 0.5,
        Math.max(this.width, this.height) * 0.78
      );
      grad.addColorStop(0, "rgba(255, 250, 236, 0.08)");
      grad.addColorStop(1, "rgba(66, 48, 26, 0.22)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    }
    drawMapFrame(ctx) {
      const { originX, originY, boardW, boardH } = this.layout;
      ctx.save();
      ctx.fillStyle = "rgba(248, 240, 221, 0.48)";
      ctx.fillRect(originX, originY, boardW, boardH);
      ctx.strokeStyle = "rgba(62, 46, 28, 0.65)";
      ctx.lineWidth = 2;
      ctx.strokeRect(originX, originY, boardW, boardH);
      ctx.strokeStyle = "rgba(62, 46, 28, 0.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(originX - 4, originY - 4, boardW + 8, boardH + 8);
      ctx.restore();
    }
    drawTerrain(ctx) {
      const { originX, originY, cellSize } = this.layout;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = getTerrain(c, r);
          const cx = originX + (c + 0.5) * cellSize;
          const cy = originY + (r + 0.5) * cellSize;
          if (t === "ridge") {
            ctx.save();
            ctx.fillStyle = "rgba(155, 126, 86, 0.16)";
            ctx.beginPath();
            ctx.ellipse(cx, cy, cellSize * 0.44, cellSize * 0.36, -0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "rgba(110, 84, 52, 0.52)";
            ctx.lineWidth = 1.2;
            for (const scale of [0.42, 0.28, 0.14]) {
              ctx.beginPath();
              ctx.ellipse(cx, cy, cellSize * scale, cellSize * scale * 0.78, -0.2, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.fillStyle = "rgba(92, 68, 40, 0.68)";
            ctx.font = `700 ${Math.max(10, Math.round(cellSize * 0.2))}px SpaceMono, monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("\u25B2", cx, cy);
            ctx.restore();
          } else if (t === "shelter") {
            ctx.save();
            ctx.fillStyle = "rgba(68, 114, 72, 0.15)";
            ctx.beginPath();
            ctx.arc(cx, cy, cellSize * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(54, 96, 58, 0.68)";
            const offsets = [
              [-0.14, -0.1],
              [0.14, -0.06],
              [0, 0.14]
            ];
            for (const [ox, oy] of offsets) {
              ctx.beginPath();
              ctx.arc(cx + ox * cellSize, cy + oy * cellSize, cellSize * 0.1, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(originX, originY, this.layout.boardW, this.layout.boardH);
      ctx.clip();
      const pts = RIVER_CENTERLINE.map((p) => ({
        x: originX + p.x * cellSize,
        y: originY + p.y * cellSize
      }));
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(84, 134, 152, 0.25)";
      ctx.lineWidth = cellSize * 0.56;
      this.traceSmoothPath(ctx, pts);
      ctx.stroke();
      ctx.strokeStyle = "rgba(72, 126, 146, 0.56)";
      ctx.lineWidth = cellSize * 0.34;
      this.traceSmoothPath(ctx, pts);
      ctx.stroke();
      ctx.strokeStyle = "rgba(232, 244, 248, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      this.traceSmoothPath(ctx, pts);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (getTerrain(c, r) === "ford") {
            const { x, y } = this.tileCenter(c, r);
            ctx.save();
            ctx.strokeStyle = "#6e4e2c";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x - cellSize * 0.26, y - cellSize * 0.12);
            ctx.lineTo(x + cellSize * 0.26, y - cellSize * 0.12);
            ctx.moveTo(x - cellSize * 0.26, y + cellSize * 0.12);
            ctx.lineTo(x + cellSize * 0.26, y + cellSize * 0.12);
            ctx.stroke();
            ctx.fillStyle = "#5a3d1e";
            ctx.font = `700 ${Math.max(9, Math.round(cellSize * 0.16))}px SpaceMono, monospace`;
            ctx.textAlign = "center";
            ctx.fillText("FORD", x, y + cellSize * 0.36);
            ctx.restore();
          }
        }
      }
    }
    traceSmoothPath(ctx, pts) {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
    }
    drawGrid(ctx) {
      const { originX, originY, cellSize, boardW, boardH } = this.layout;
      ctx.save();
      ctx.strokeStyle = "rgba(74, 58, 38, 0.18)";
      ctx.lineWidth = 1;
      for (let c = 1; c < GRID_COLS; c++) {
        const x = originX + c * cellSize;
        ctx.beginPath();
        ctx.moveTo(x, originY);
        ctx.lineTo(x, originY + boardH);
        ctx.stroke();
      }
      for (let r = 1; r < GRID_ROWS; r++) {
        const y = originY + r * cellSize;
        ctx.beginPath();
        ctx.moveTo(originX, y);
        ctx.lineTo(originX + boardW, y);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(62, 46, 28, 0.85)";
      ctx.font = `700 ${Math.max(10, Math.min(13, Math.round(cellSize * 0.22)))}px SpaceMono, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let c = 0; c < GRID_COLS; c++) {
        const x = originX + (c + 0.5) * cellSize;
        ctx.fillText(COL_LABELS[c], x, originY - 12);
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        const y = originY + (r + 0.5) * cellSize;
        ctx.fillText(String(r + 1), originX - 15, y);
      }
      ctx.restore();
    }
    drawReachableTiles(ctx, sim, u) {
      const tiles = sim.getReachableTiles(u);
      const { originX, originY, cellSize } = this.layout;
      ctx.save();
      for (const t of tiles) {
        const x = originX + t.col * cellSize;
        const y = originY + t.row * cellSize;
        ctx.fillStyle = "rgba(60, 110, 71, 0.14)";
        ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
        ctx.strokeStyle = "rgba(60, 110, 71, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(x + 2.5, y + 2.5, cellSize - 5, cellSize - 5);
      }
      ctx.setLineDash([]);
      ctx.restore();
    }
    drawCommLink(ctx, sim, selected) {
      if (selected.id === "center") return;
      const hq = sim.getCenterHQ();
      const p1 = this.tileCenter(hq.renderX, hq.renderY);
      const p2 = this.tileCenter(selected.renderX, selected.renderY);
      const lag = sim.getCommLagDays(selected);
      ctx.save();
      ctx.strokeStyle = lag === 0 ? "rgba(60, 110, 71, 0.5)" : lag === 1 ? "rgba(165, 114, 32, 0.7)" : "rgba(166, 61, 45, 0.78)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);
      const distTiles = Math.hypot(selected.renderX - hq.renderX, selected.renderY - hq.renderY);
      if (distTiles >= 1.8) {
        const mx = (p1.x + p2.x) * 0.5;
        const my = (p1.y + p2.y) * 0.5;
        const label = lag === 0 ? "0d SYNC" : `${lag}d LAG`;
        ctx.font = "700 10px SpaceMono, monospace";
        const tw = ctx.measureText(label).width + 10;
        ctx.fillStyle = "rgba(246, 238, 219, 0.94)";
        ctx.fillRect(mx - tw * 0.5, my - 8, tw, 16);
        ctx.strokeStyle = lag === 0 ? "#3c6e47" : lag === 1 ? "#a57220" : "#a63d2d";
        ctx.lineWidth = 1;
        ctx.strokeRect(mx - tw * 0.5, my - 8, tw, 16);
        ctx.fillStyle = lag === 0 ? "#3c6e47" : lag === 1 ? "#8c5c0e" : "#a63d2d";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, mx, my);
      }
      ctx.restore();
    }
    drawVisibilityCone(ctx, sim, u, fillStyle, strokeStyle) {
      const { x, y } = this.tileCenter(u.renderX, u.renderY);
      const radius = sim.getUnitSightRange(u) * this.layout.cellSize;
      const centerRad = u.facingDeg * Math.PI / 180;
      const halfRad = u.coneHalfAngleDeg * Math.PI / 180;
      ctx.save();
      ctx.beginPath();
      ctx.rect(this.layout.originX, this.layout.originY, this.layout.boardW, this.layout.boardH);
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.arc(x, y, radius, centerRad - halfRad, centerRad + halfRad);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.55, centerRad - halfRad, centerRad + halfRad);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    drawTrail(ctx, trail, color) {
      if (trail.length < 2) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      for (let i = 0; i < trail.length; i++) {
        const p = this.tileCenter(trail[i].col, trail[i].row);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    drawPlannedOrder(ctx, u, target, delayed) {
      const p1 = this.tileCenter(u.renderX, u.renderY);
      const p2 = this.tileCenter(target.col, target.row);
      ctx.save();
      ctx.strokeStyle = delayed ? "#a57220" : "#245c6b";
      ctx.lineWidth = 2.5;
      ctx.setLineDash(delayed ? [4, 4] : [8, 4]);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const headLen = 10;
      ctx.fillStyle = delayed ? "#a57220" : "#245c6b";
      ctx.beginPath();
      ctx.moveTo(p2.x, p2.y);
      ctx.lineTo(p2.x - headLen * Math.cos(angle - 0.45), p2.y - headLen * Math.sin(angle - 0.45));
      ctx.lineTo(p2.x - headLen * Math.cos(angle + 0.45), p2.y - headLen * Math.sin(angle + 0.45));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    drawAllyUnit(ctx, sim, u, isSelected) {
      const { x, y } = this.tileCenter(u.renderX, u.renderY);
      const r = Math.max(12, this.layout.cellSize * 0.28);
      ctx.save();
      if (isSelected) {
        const pulse = 1 + Math.sin(sim.animTime * 5) * 0.08;
        ctx.strokeStyle = "#245c6b";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(x, y, r * 1.38 * pulse, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = u.sheltered ? "#3c6e47" : "#245c6b";
      ctx.strokeStyle = "#fdf8eb";
      ctx.lineWidth = 2;
      if (u.role === "vanguard") {
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + r, y);
        ctx.lineTo(x, y + r);
        ctx.lineTo(x - r, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (u.role === "center") {
        ctx.fillRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
        ctx.strokeRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, r * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = "#fdf8eb";
      ctx.font = `700 ${Math.max(10, Math.round(r * 0.85))}px SpaceMono, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const glyph = u.role === "vanguard" ? "V" : u.role === "center" ? "HQ" : "R";
      ctx.fillText(glyph, x, y + 0.5);
      ctx.font = "700 10px SpaceMono, monospace";
      const tag = `${u.name.split(" ")[0]} ${u.strength}%`;
      const tw = ctx.measureText(tag).width + 8;
      ctx.fillStyle = "rgba(246, 238, 219, 0.9)";
      ctx.fillRect(x - tw * 0.5, y + r + 3, tw, 14);
      ctx.fillStyle = "#2b2318";
      ctx.fillText(tag, x, y + r + 10);
      ctx.restore();
    }
    drawIntelMarker(ctx, sim, m) {
      const { x, y } = this.tileCenter(m.col, m.row);
      const r = Math.max(10, this.layout.cellSize * 0.25);
      ctx.save();
      ctx.globalAlpha = m.isLive ? 1 : 0.72;
      const rad = m.headingDeg * Math.PI / 180;
      const ax = x + Math.cos(rad) * r * 1.9;
      const ay = y + Math.sin(rad) * r * 1.9;
      ctx.strokeStyle = "#a63d2d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(ax, ay);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.closePath();
      if (m.isLive) {
        ctx.fillStyle = "#a63d2d";
        ctx.fill();
        ctx.strokeStyle = "#fdf8eb";
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(246, 238, 219, 0.88)";
        ctx.fill();
        ctx.strokeStyle = "#a63d2d";
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 2]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = m.isLive ? "#fdf8eb" : "#a63d2d";
      ctx.font = `700 ${Math.max(10, Math.round(r * 0.9))}px SpaceMono, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(m.isLive ? "!" : "?", x, y + 0.5);
      const age = sim.day - m.spottedDay;
      const sub = m.isDecoy ? "DECOY?" : m.isLive ? "LIVE" : `${age}d ago`;
      ctx.font = "700 9px SpaceMono, monospace";
      ctx.fillStyle = "#8b2b1d";
      ctx.fillText(sub, x, y + r + 9);
      ctx.restore();
    }
    drawCourierFlight(ctx, cf) {
      const p1 = this.tileCenter(cf.fromCol, cf.fromRow);
      const p2 = this.tileCenter(cf.toCol, cf.toRow);
      const ctrlX = (p1.x + p2.x) * 0.5;
      const ctrlY = Math.min(p1.y, p2.y) - 36;
      ctx.save();
      ctx.strokeStyle = cf.intercepted ? "#a63d2d" : "#a57220";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(ctrlX, ctrlY, p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);
      const t = cf.intercepted ? Math.min(0.55, cf.progress) : cf.progress;
      const inv = 1 - t;
      const bx = inv * inv * p1.x + 2 * inv * t * ctrlX + t * t * p2.x;
      const by = inv * inv * p1.y + 2 * inv * t * ctrlY + t * t * p2.y;
      ctx.fillStyle = cf.intercepted ? "#a63d2d" : "#2b2318";
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawHoverReticle(ctx, tile) {
      const { originX, originY, cellSize } = this.layout;
      const x = originX + tile.col * cellSize;
      const y = originY + tile.row * cellSize;
      ctx.save();
      ctx.strokeStyle = "rgba(43, 35, 24, 0.7)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
      ctx.fillStyle = "rgba(43, 35, 24, 0.85)";
      ctx.font = "700 10px SpaceMono, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(coordToLabel(tile.col, tile.row), x + 4, y + 3);
      ctx.restore();
    }
    drawWeatherOverlay(ctx, sim) {
      if (sim.weather === "clear") return;
      const { originX, originY, boardW, boardH } = this.layout;
      ctx.save();
      ctx.beginPath();
      ctx.rect(originX, originY, boardW, boardH);
      ctx.clip();
      if (sim.weather === "storm") {
        ctx.fillStyle = "rgba(48, 58, 66, 0.16)";
        ctx.fillRect(originX, originY, boardW, boardH);
      }
      const count = sim.weather === "storm" ? 38 : 14;
      ctx.strokeStyle = sim.weather === "storm" ? "rgba(65, 82, 96, 0.42)" : "rgba(130, 114, 86, 0.28)";
      ctx.lineWidth = sim.weather === "storm" ? 1.5 : 1;
      const speed = sim.weather === "storm" ? 180 : 75;
      for (let i = 0; i < count; i++) {
        const rx = (i * 97 + sim.animTime * speed) % (boardW + 60) - 30;
        const ry = (i * 53 + sim.animTime * speed * 0.45) % (boardH + 40) - 20;
        ctx.beginPath();
        ctx.moveTo(originX + rx, originY + ry);
        ctx.lineTo(originX + rx + 22, originY + ry + 11);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawCompassRose(ctx) {
      const cx = this.layout.originX + 24;
      const cy = this.layout.originY + 24;
      if (this.layout.cellSize < 34) return;
      ctx.save();
      ctx.strokeStyle = "rgba(62, 46, 28, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - 15);
      ctx.lineTo(cx, cy + 15);
      ctx.moveTo(cx - 15, cy);
      ctx.lineTo(cx + 15, cy);
      ctx.stroke();
      ctx.fillStyle = "#2b2318";
      ctx.font = "700 9px SpaceMono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", cx, cy - 19);
      ctx.restore();
    }
  };

  // src/simulation.ts
  var WEATHER_SCHEDULE = [
    "clear",
    "clear",
    "wind",
    "storm",
    "clear",
    "wind",
    "clear",
    "storm",
    "wind",
    "clear",
    "clear"
  ];
  function angleBetweenDeg(fromCol, fromRow, toCol, toRow) {
    const rad = Math.atan2(toRow - fromRow, toCol - fromCol);
    return (rad * 180 / Math.PI + 360) % 360;
  }
  function angleDiffDeg(a, b) {
    let d = (a - b + 540) % 360 - 180;
    if (d < -180) d += 360;
    return Math.abs(d);
  }
  var SteppeSimulation = class {
    screen = "title";
    day = 1;
    maxDays = 10;
    cohesion = 100;
    lowCohesionStreak = 0;
    score = 0;
    highScore = 0;
    intelCount = 0;
    verifiedSightings = /* @__PURE__ */ new Set();
    couriersDelivered = 0;
    couriersIntercepted = 0;
    weather = "clear";
    nextWeather = "clear";
    outcome = "none";
    outcomeReason = "";
    paused = false;
    units = [];
    selectedUnitId = "vanguard";
    intelMarkers = [];
    courierFlights = [];
    logs = [];
    seenConcepts = /* @__PURE__ */ new Set();
    conceptQueue = [];
    animTime = 0;
    onConceptTriggered;
    onSfx;
    onStateChanged;
    rngState = 1223;
    constructor() {
      this.resetCampaign(false);
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    resetCampaign(startPlaying = true) {
      this.rngState = 1223 + Math.floor(this.animTime * 10);
      this.screen = startPlaying ? "playing" : "title";
      this.day = 1;
      this.cohesion = 100;
      this.lowCohesionStreak = 0;
      this.score = 0;
      this.intelCount = 0;
      this.verifiedSightings.clear();
      this.couriersDelivered = 0;
      this.couriersIntercepted = 0;
      this.weather = WEATHER_SCHEDULE[0];
      this.nextWeather = WEATHER_SCHEDULE[1];
      this.outcome = "none";
      this.outcomeReason = "";
      this.selectedUnitId = "vanguard";
      this.intelMarkers = [];
      this.courierFlights = [];
      this.conceptQueue = [];
      this.units = [
        {
          id: "vanguard",
          name: "Vanguard",
          side: "ally",
          role: "vanguard",
          col: 2,
          row: 3,
          renderX: 2,
          renderY: 3,
          facingDeg: 0,
          coneHalfAngleDeg: 38,
          baseSightRange: 3.1,
          maxMove: 2,
          strength: 100,
          supply: 100,
          sheltered: false,
          trail: [{ col: 1, row: 3 }, { col: 2, row: 3 }],
          plannedOrder: null,
          pendingOrders: []
        },
        {
          id: "center",
          name: "Center HQ",
          side: "ally",
          role: "center",
          col: 1,
          row: 4,
          renderX: 1,
          renderY: 4,
          facingDeg: 350,
          coneHalfAngleDeg: 44,
          baseSightRange: 2.8,
          maxMove: 1.5,
          strength: 100,
          supply: 100,
          sheltered: false,
          trail: [{ col: 0, row: 4 }, { col: 1, row: 4 }],
          plannedOrder: null,
          pendingOrders: []
        },
        {
          id: "rear",
          name: "Rear Guard",
          side: "ally",
          role: "rear",
          col: 0,
          row: 5,
          renderX: 0,
          renderY: 5,
          facingDeg: 345,
          coneHalfAngleDeg: 40,
          baseSightRange: 2.5,
          maxMove: 1.5,
          strength: 100,
          supply: 100,
          sheltered: false,
          trail: [{ col: 0, row: 5 }],
          plannedOrder: null,
          pendingOrders: []
        },
        // Enemy steppe scout screen units
        {
          id: "e_north",
          name: "North Scout Screen",
          side: "enemy",
          role: "north_screen",
          col: 5,
          row: 1,
          renderX: 5,
          renderY: 1,
          facingDeg: 195,
          coneHalfAngleDeg: 40,
          baseSightRange: 3,
          maxMove: 2,
          strength: 85,
          supply: 100,
          sheltered: false,
          trail: [{ col: 6, row: 1 }, { col: 5, row: 1 }],
          plannedOrder: null,
          pendingOrders: []
        },
        {
          id: "e_lure",
          name: "Central Lure Screen",
          side: "enemy",
          role: "center_lure",
          col: 5,
          row: 3,
          renderX: 5,
          renderY: 3,
          facingDeg: 180,
          coneHalfAngleDeg: 38,
          baseSightRange: 3.1,
          maxMove: 2,
          strength: 90,
          supply: 100,
          sheltered: false,
          trail: [{ col: 6, row: 3 }, { col: 5, row: 3 }],
          plannedOrder: null,
          pendingOrders: []
        },
        {
          id: "e_south",
          name: "South Flank Scouts",
          side: "enemy",
          role: "south_flank",
          col: 6,
          row: 6,
          renderX: 6,
          renderY: 6,
          facingDeg: 165,
          coneHalfAngleDeg: 40,
          baseSightRange: 3,
          maxMove: 2,
          strength: 85,
          supply: 100,
          sheltered: false,
          trail: [{ col: 7, row: 6 }, { col: 6, row: 6 }],
          plannedOrder: null,
          pendingOrders: []
        }
      ];
      this.logs = [
        {
          day: 1,
          text: "Day 1: Coalition deployed west of the Steppe River. Plot orders and watch for scout screens.",
          tone: "info"
        }
      ];
      this.refreshIntel(false);
      this.recalculateCohesion();
      this.onStateChanged?.();
    }
    getUnit(id) {
      return this.units.find((u) => u.id === id);
    }
    getAllies() {
      return this.units.filter((u) => u.side === "ally");
    }
    getEnemies() {
      return this.units.filter((u) => u.side === "enemy" && u.strength > 0);
    }
    getCenterHQ() {
      return this.units.find((u) => u.id === "center");
    }
    getUnitSightRange(u) {
      let range = u.baseSightRange;
      const t = getTerrain(u.col, u.row);
      if (t === "ridge") range += 1.5;
      if (u.sheltered) range -= 0.6;
      if (this.weather === "wind") range -= 0.25;
      if (this.weather === "storm") range -= 1.15;
      return Math.max(1.2, range);
    }
    isTileInUnitCone(observer, targetCol, targetRow) {
      const dist = Math.hypot(targetCol - observer.col, targetRow - observer.row);
      const sight = this.getUnitSightRange(observer);
      if (dist > sight) return false;
      if (dist <= 1.15) return true;
      const bearing = angleBetweenDeg(observer.col, observer.row, targetCol, targetRow);
      return angleDiffDeg(bearing, observer.facingDeg) <= observer.coneHalfAngleDeg;
    }
    getCommLagDays(u) {
      if (u.side !== "ally" || u.id === "center") return 0;
      const hq = this.getCenterHQ();
      const d = gridDist(u, hq);
      if (d <= 2.65) return 0;
      if (d <= 4.6) return 1;
      return 2;
    }
    getReachableTiles(u) {
      const tiles = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (c === u.col && r === u.row) continue;
          const dist = Math.hypot(c - u.col, r - u.row);
          const cost = terrainMoveCost(getTerrain(c, r));
          const reachable = dist <= u.maxMove + 0.15 && (dist <= 1.45 || cost <= u.maxMove);
          if (!reachable) continue;
          const occupied = this.getAllies().some((other) => other.id !== u.id && other.col === c && other.row === r);
          if (!occupied) tiles.push({ col: c, row: r });
        }
      }
      return tiles;
    }
    triggerConcept(conceptId) {
      if (this.seenConcepts.has(conceptId)) return;
      this.seenConcepts.add(conceptId);
      this.conceptQueue.push(conceptId);
      this.onConceptTriggered?.(conceptId);
    }
    rotateUnitCone(unitId, targetCol, targetRow) {
      const u = this.getUnit(unitId);
      if (!u || u.side !== "ally") return;
      if (targetCol === u.col && targetRow === u.row) return;
      u.facingDeg = angleBetweenDeg(u.col, u.row, targetCol, targetRow);
      this.refreshIntel(true);
      this.onSfx?.("plot");
      this.addLog(`${u.name} oriented sight arc toward ${coordToLabel(targetCol, targetRow)}.`, "info");
      this.onStateChanged?.();
    }
    plotOrder(unitId, type, target) {
      const u = this.getUnit(unitId);
      if (!u || u.side !== "ally" || this.screen !== "playing") return false;
      if (type === "march" && target) {
        const reachable = this.getReachableTiles(u).some((t) => t.col === target.col && t.row === target.row);
        if (!reachable) return false;
      }
      const lag = this.getCommLagDays(u);
      const order = {
        type,
        target,
        deliverOnDay: this.day + lag
      };
      if (lag === 0) {
        u.plannedOrder = order;
        this.addLog(this.describeOrder(u, order, 0), "info");
      } else {
        u.pendingOrders = [order];
        u.plannedOrder = order;
        this.addLog(`${u.name} is ${lag}d from HQ \u2014 order delayed until Day ${order.deliverOnDay}.`, "warn");
        this.triggerConcept("comm_lag");
      }
      this.onSfx?.("plot");
      this.onStateChanged?.();
      return true;
    }
    dispatchCourier(unitId) {
      const u = this.getUnit(unitId);
      if (!u || u.side !== "ally" || u.id === "center") {
        return { sent: false, intercepted: false, message: "Select Vanguard or Rear Guard to dispatch a courier." };
      }
      const hq = this.getCenterHQ();
      const lag = this.getCommLagDays(u);
      if (lag === 0 && u.pendingOrders.length === 0) {
        return { sent: false, intercepted: false, message: `${u.name} already has instant 0d communication with HQ.` };
      }
      const steps = 8;
      let exposedSteps = 0;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const sx = hq.col + (u.col - hq.col) * t;
        const sy = hq.row + (u.row - hq.row) * t;
        for (const e of this.getEnemies()) {
          if (this.isTileInUnitCone(e, sx, sy)) {
            exposedSteps++;
            break;
          }
        }
      }
      const interceptChance = exposedSteps > 0 ? Math.min(0.75, 0.25 + exposedSteps * 0.12) : 0.05;
      const intercepted = this.rand() < interceptChance;
      this.courierFlights.push({
        id: `c_${this.day}_${Math.floor(this.rand() * 9999)}`,
        fromCol: hq.col,
        fromRow: hq.row,
        toCol: u.col,
        toRow: u.row,
        progress: 0,
        intercepted,
        kind: "pigeon"
      });
      if (intercepted) {
        this.couriersIntercepted++;
        this.onSfx?.("intercept");
        const decoyCol = Math.min(GRID_COLS - 1, Math.max(4, u.col + 2));
        const decoyRow = Math.max(0, Math.min(GRID_ROWS - 1, u.row - 1));
        this.intelMarkers.push({
          enemyId: `decoy_${this.day}`,
          label: "Decoy Track?",
          col: decoyCol,
          row: decoyRow,
          headingDeg: 20,
          spottedDay: this.day,
          isLive: false,
          isDecoy: true
        });
        this.addLog(
          `Courier to ${u.name} was INTERCEPTED near enemy scouts! Watch for misdirection.`,
          "alert"
        );
        this.triggerConcept("courier_intercept");
        this.onStateChanged?.();
        return { sent: true, intercepted: true, message: "Courier intercepted! Enemy triggered misdirection." };
      } else {
        this.couriersDelivered++;
        this.score += 15;
        if (u.plannedOrder) {
          u.plannedOrder.deliverOnDay = this.day;
          u.plannedOrder.viaCourier = true;
        }
        u.pendingOrders = [];
        this.onSfx?.("courier");
        this.addLog(`Courier pigeon reached ${u.name}! Communication lag cleared for today.`, "good");
        this.onStateChanged?.();
        return { sent: true, intercepted: false, message: "Courier delivered! Lag cleared." };
      }
    }
    canCounterAttack(u) {
      if (u.side !== "ally") return null;
      for (const e of this.getEnemies()) {
        if (gridDist(u, e) <= 1.85) return e;
      }
      return null;
    }
    describeOrder(u, order, lag) {
      const lagStr = lag > 0 ? ` (arrives Day ${order.deliverOnDay})` : "";
      switch (order.type) {
        case "march":
          return `${u.name} plotted march to ${order.target ? coordToLabel(order.target.col, order.target.row) : "?"}${lagStr}.`;
        case "forage":
          return `${u.name} ordered to Forage for rations${lagStr}.`;
        case "shelter":
          return `${u.name} ordered to Take Shelter & stay concealed${lagStr}.`;
        case "counter":
          return `${u.name} prepared Tactical Counter-Attack${lagStr}.`;
        default:
          return `${u.name} holding position.`;
      }
    }
    advanceDay() {
      if (this.screen !== "playing") return;
      this.onSfx?.("day");
      for (const u of this.getAllies()) {
        u.sheltered = false;
        const readyOrder = u.plannedOrder && u.plannedOrder.deliverOnDay <= this.day ? u.plannedOrder : null;
        if (readyOrder) {
          if (readyOrder.type === "march" && readyOrder.target) {
            const t = getTerrain(readyOrder.target.col, readyOrder.target.row);
            u.facingDeg = angleBetweenDeg(u.col, u.row, readyOrder.target.col, readyOrder.target.row);
            u.col = readyOrder.target.col;
            u.row = readyOrder.target.row;
            u.trail.push({ col: u.col, row: u.row });
            if (u.trail.length > 5) u.trail.shift();
            u.supply = Math.max(0, u.supply - (t === "river" ? 16 : 10));
            if (t === "ridge") {
              this.triggerConcept("ridge_los");
            }
          } else if (readyOrder.type === "forage") {
            const t = getTerrain(u.col, u.row);
            const gain = t === "shelter" ? 38 : t === "steppe" ? 28 : 20;
            u.supply = Math.min(100, u.supply + gain);
            this.onSfx?.("forage");
            this.addLog(`${u.name} foraged +${gain}% supplies at ${coordToLabel(u.col, u.row)}.`, "good");
          } else if (readyOrder.type === "shelter") {
            u.sheltered = true;
            u.supply = Math.max(0, u.supply - 4);
            this.addLog(`${u.name} took concealed shelter at ${coordToLabel(u.col, u.row)}.`, "info");
          } else if (readyOrder.type === "counter") {
            const targetEnemy = this.canCounterAttack(u);
            if (targetEnemy) {
              targetEnemy.strength = Math.max(0, targetEnemy.strength - 35);
              targetEnemy.col = Math.min(GRID_COLS - 1, targetEnemy.col + 2);
              targetEnemy.trail.push({ col: targetEnemy.col, row: targetEnemy.row });
              this.score += 40;
              this.intelCount += 1;
              this.addLog(
                `${u.name} counter-attacked ${targetEnemy.name}, driving them back to ${coordToLabel(targetEnemy.col, targetEnemy.row)}!`,
                "good"
              );
              this.triggerConcept("tactical_counter");
            } else {
              this.addLog(`${u.name} swept for scouts, but none were within counter range.`, "info");
            }
            u.supply = Math.max(0, u.supply - 8);
          }
          if (u.plannedOrder === readyOrder) {
            u.plannedOrder = null;
          }
          u.pendingOrders = u.pendingOrders.filter((o) => o !== readyOrder);
        } else {
          u.supply = Math.max(0, u.supply - 5);
        }
        if (u.supply < 25) {
          u.strength = Math.max(0, u.strength - 10);
          this.addLog(`${u.name} is low on rations (${u.supply}%)! Forage soon.`, "warn");
          this.triggerConcept("foraging_supply");
        }
        if (this.weather === "storm") {
          const t = getTerrain(u.col, u.row);
          const sheltered = u.sheltered || t === "shelter";
          if (!sheltered) {
            u.strength = Math.max(0, u.strength - 12);
            this.addLog(`${u.name} took -12% storm attrition in the open!`, "warn");
          }
        }
      }
      this.updateEnemyAI();
      this.day += 1;
      this.weather = WEATHER_SCHEDULE[Math.min(this.day - 1, WEATHER_SCHEDULE.length - 1)];
      this.nextWeather = WEATHER_SCHEDULE[Math.min(this.day, WEATHER_SCHEDULE.length - 1)];
      if (this.weather === "storm") {
        this.addLog(`Day ${this.day}: A Steppe Squall has hit! Visibility cones reduced; seek Shelter.`, "alert");
        this.triggerConcept("weather_shelter");
      }
      this.refreshIntel(true);
      this.recalculateCohesion();
      if (this.cohesion < 25) {
        this.lowCohesionStreak++;
      } else {
        this.lowCohesionStreak = 0;
      }
      if (this.cohesion >= 70) {
        this.score += 20;
      } else if (this.cohesion >= 50) {
        this.score += 10;
      }
      this.evaluateOutcome();
      this.onStateChanged?.();
    }
    updateEnemyAI() {
      const vanguard = this.getUnit("vanguard");
      const hq = this.getCenterHQ();
      for (const e of this.getEnemies()) {
        const distV = gridDist(e, vanguard);
        let nextCol = e.col;
        let nextRow = e.row;
        if (e.role === "center_lure") {
          if (distV <= 2.8) {
            nextCol = Math.min(GRID_COLS - 1, e.col + 1);
            nextRow = Math.max(1, Math.min(GRID_ROWS - 2, e.row + (this.day % 2 === 0 ? -1 : 1)));
            this.triggerConcept("feint_draw");
          } else if (e.col > vanguard.col + 3) {
            nextCol = Math.max(3, e.col - 1);
          }
        } else if (e.role === "north_screen") {
          nextCol = Math.max(3, Math.min(GRID_COLS - 1, e.col + (this.day % 3 === 0 ? 1 : -1)));
          nextRow = Math.max(0, Math.min(3, e.row + (this.day % 2 === 0 ? 1 : -1)));
        } else {
          const target = this.getAllies().reduce(
            (worst, cand) => gridDist(cand, hq) > gridDist(worst, hq) ? cand : worst
          );
          if (gridDist(e, target) > 2.2) {
            nextCol = e.col + Math.sign(target.col - e.col);
            nextRow = e.row + Math.sign(target.row - e.row);
          } else {
            if (!target.sheltered && gridDist(target, hq) > 2.6) {
              target.strength = Math.max(0, target.strength - 18);
              this.onSfx?.("intercept");
              this.addLog(
                `${e.name} harried isolated ${target.name} at ${coordToLabel(target.col, target.row)} (-18% Strength)!`,
                "alert"
              );
            } else {
              nextCol = Math.min(GRID_COLS - 1, e.col + 1);
            }
          }
        }
        nextCol = Math.max(0, Math.min(GRID_COLS - 1, nextCol));
        nextRow = Math.max(0, Math.min(GRID_ROWS - 1, nextRow));
        const blockedByAlly = this.getAllies().some((a) => a.col === nextCol && a.row === nextRow);
        if (!blockedByAlly && (nextCol !== e.col || nextRow !== e.row)) {
          e.facingDeg = angleBetweenDeg(e.col, e.row, nextCol, nextRow);
          e.col = nextCol;
          e.row = nextRow;
          e.trail.push({ col: e.col, row: e.row });
          if (e.trail.length > 4) e.trail.shift();
        } else {
          e.facingDeg = angleBetweenDeg(e.col, e.row, vanguard.col, vanguard.row);
        }
      }
    }
    refreshIntel(awardPoints) {
      this.intelMarkers = this.intelMarkers.filter((m) => this.day - m.spottedDay <= 3).map((m) => ({ ...m, isLive: false }));
      let newSpotting = false;
      for (const e of this.getEnemies()) {
        const spotted = this.getAllies().some((a) => this.isTileInUnitCone(a, e.col, e.row));
        if (spotted) {
          const existing = this.intelMarkers.find((m) => m.enemyId === e.id);
          if (existing) {
            existing.col = e.col;
            existing.row = e.row;
            existing.headingDeg = e.facingDeg;
            existing.spottedDay = this.day;
            existing.isLive = true;
          } else {
            this.intelMarkers.push({
              enemyId: e.id,
              label: e.name,
              col: e.col,
              row: e.row,
              headingDeg: e.facingDeg,
              spottedDay: this.day,
              isLive: true
            });
          }
          const key = `${e.id}_d${this.day}`;
          if (awardPoints && !this.verifiedSightings.has(key)) {
            this.verifiedSightings.add(key);
            this.intelCount += 1;
            this.score += 25;
            newSpotting = true;
            this.addLog(`Intel Sighting: ${e.name} spotted at ${coordToLabel(e.col, e.row)}!`, "good");
          }
        }
      }
      if (newSpotting) {
        this.onSfx?.("alert");
      }
    }
    recalculateCohesion() {
      const hq = this.getCenterHQ();
      const v = this.getUnit("vanguard");
      const r = this.getUnit("rear");
      const d1 = gridDist(v, hq);
      const d2 = gridDist(r, hq);
      const d3 = gridDist(v, r);
      const maxSpread = Math.max(d1, d2, d3 * 0.68);
      const penalty = Math.max(0, (maxSpread - 2.6) * 20);
      const avgStrength = (hq.strength + v.strength + r.strength) / 3;
      const raw = Math.round(Math.max(0, Math.min(100, (100 - penalty) * (0.45 + 0.55 * (avgStrength / 100)))));
      this.cohesion = raw;
    }
    evaluateOutcome() {
      const defeatedAlly = this.getAllies().find((a) => a.strength <= 0);
      if (defeatedAlly) {
        this.screen = "gameover";
        this.outcome = "defeat";
        this.outcomeReason = `${defeatedAlly.name} was isolated and overwhelmed on Day ${this.day}.`;
        this.onSfx?.("defeat");
        return;
      }
      if (this.lowCohesionStreak >= 2) {
        this.screen = "gameover";
        this.outcome = "defeat";
        this.outcomeReason = "Coalition Cohesion fell below 25% for two consecutive days \u2014 the feint split your command!";
        this.onSfx?.("defeat");
        return;
      }
      if (this.day >= 7 && this.intelCount >= 5 && this.cohesion >= 65) {
        this.score += this.cohesion * 2 + 120;
        this.highScore = Math.max(this.highScore, this.score);
        this.screen = "gameover";
        this.outcome = "victory";
        this.outcomeReason = `You exposed the screen-and-draw feint with ${this.intelCount} verified sightings while keeping ${this.cohesion}% Coalition Cohesion!`;
        this.onSfx?.("victory");
        return;
      }
      if (this.day > this.maxDays) {
        if (this.cohesion >= 50) {
          this.score += this.cohesion * 2 + 80;
          this.highScore = Math.max(this.highScore, this.score);
          this.screen = "gameover";
          this.outcome = "victory";
          this.outcomeReason = `Coalition endured all ${this.maxDays} days across the Pontic Steppe with ${this.cohesion}% Cohesion intact!`;
          this.onSfx?.("victory");
        } else {
          this.screen = "gameover";
          this.outcome = "defeat";
          this.outcomeReason = `By Day ${this.maxDays}, Coalition Cohesion dropped to ${this.cohesion}% (below 50% required).`;
          this.onSfx?.("defeat");
        }
      }
    }
    addLog(text, tone) {
      this.logs.unshift({ day: this.day, text, tone });
      if (this.logs.length > 18) this.logs.pop();
    }
    stepVisuals(dt) {
      if (this.paused) return;
      this.animTime += dt;
      const lerp = Math.min(1, dt * 8);
      for (const u of this.units) {
        u.renderX += (u.col - u.renderX) * lerp;
        u.renderY += (u.row - u.renderY) * lerp;
        if (this.screen === "title") {
          u.facingDeg = (u.facingDeg + (u.side === "ally" ? 8 : -10) * dt + 360) % 360;
        }
      }
      for (const cf of this.courierFlights) {
        cf.progress = Math.min(1, cf.progress + dt * 0.9);
      }
      this.courierFlights = this.courierFlights.filter((cf) => cf.progress < 1);
    }
    getSnapshot() {
      const sel = this.getUnit(this.selectedUnitId) ?? this.getCenterHQ();
      const aliveAllies = this.getAllies().filter((a) => a.strength > 0).length;
      return {
        screen: this.screen,
        day: Math.min(this.day, this.maxDays),
        maxDays: this.maxDays,
        cohesion: this.cohesion,
        score: this.score,
        highScore: this.highScore,
        intelCount: this.intelCount,
        weather: this.weather,
        nextWeather: this.nextWeather,
        outcome: this.outcome,
        outcomeReason: this.outcomeReason,
        lives: aliveAllies,
        player: {
          col: sel.col,
          row: sel.row,
          coord: coordToLabel(sel.col, sel.row)
        }
      };
    }
  };

  // src/education.ts
  var TUTORIAL_STEPS = [
    {
      title: "1. Your Role: Steppe Cartography Analyst",
      body: 'It is 1223 on the Pontic Steppe. Fast steppe scouts are using a "screen-and-draw" feint to lure your Coalition apart. Your goal is to survive 10 days with Coalition Cohesion at 50% or higher \u2014 or gather 5 Verified Intel sightings while staying united.',
      tip: "Notice the coordinate grid (A1\u2013J8). Ridges (^) boost sight, Rivers (~) slow marches, and Timber Hollows (T) shelter troops from storms.",
      focusArea: "map"
    },
    {
      title: "2. Plot Daily March Orders",
      body: "Select one of your three Coalition detachments (Vanguard, Center HQ, or Rear) on the right panel. Then tap or click any highlighted green tile on the map to plot their daily march.",
      tip: "Keep detachments within 2\u20133 tiles of Center HQ so they can support each other and avoid dangerous delays!",
      focusArea: "units"
    },
    {
      title: "3. Visibility Cones & Fog of War",
      body: 'The teal shaded arcs show each unit\u2019s Line of Sight. Scouts outside these cones are hidden. When you spot an enemy scout, their marker appears \u2014 and if they slip away, a dashed "?" marker shows their last known position and heading.',
      tip: 'Use "Rotate Cone" and tap any direction on the map to scan flanks without moving.',
      focusArea: "actions"
    },
    {
      title: "4. Communication Lag & Couriers",
      body: 'Orders travel from Center HQ. If Vanguard or Rear moves more than 2.5 tiles away, orders suffer Communication Lag (1\u20132 days delay!). Use the "Courier" action to send a fast pigeon or rider for instant delivery \u2014 but watch out for interception in enemy scout zones!',
      tip: "Just like real-world logistics and space probes, distance creates signal delay.",
      focusArea: "actions"
    },
    {
      title: "5. Supplies, Shelter & Advancing the Day",
      body: 'Marching uses Supply rations, and Steppe Squalls drain strength if units are exposed. Use "Forage" to restock, "Shelter" to hide and ride out storms, or "Counter" to push back adjacent scouts. When ready, press "Advance Day"!',
      tip: "You can open the K-12 Glossary anytime from the top bar to review key terms.",
      focusArea: "advance"
    }
  ];
  var CONCEPTS = {
    comm_lag: {
      id: "comm_lag",
      tag: "Logistics & Signals Concept",
      title: "Communication Lag Detected",
      body: "One of your detachments has marched far from Center HQ. Because messages travel at horse or bird speed across the open steppe, new orders now take 1\u20132 extra days to arrive! You can pull units closer to restore instant command, or dispatch a Courier to cut the delay.",
      realWorld: "Signal delay happens today too! NASA engineers wait 4 to 24 minutes for radio commands to reach Mars rovers, so they plan carefully ahead and keep systems coordinated."
    },
    courier_intercept: {
      id: "courier_intercept",
      tag: "Intelligence & Security Concept",
      title: "Courier Intercepted \u2014 Misdirection Triggered!",
      body: "Your courier crossed an area watched by enemy scouts and was intercepted! Because the enemy now knows your plotted route, they have launched a Misdirection tactic \u2014 planting a false decoy trail to pull your Vanguard out of position.",
      realWorld: "In modern cybersecurity, sending unencrypted messages across an untrusted network lets observers intercept or spoof your data. Analysts verify signals from multiple sources before acting."
    },
    feint_draw: {
      id: "feint_draw",
      tag: "Strategy Concept",
      title: "Screen-and-Draw Feint Observed",
      body: 'Notice how the enemy scout screen pulls back whenever your Vanguard advances? This is a classic "feint": a fake retreat meant to stretch your Coalition across rivers and ridges until your Vanguard is isolated from Center HQ and Rear.',
      realWorld: 'Data analysts and critical thinkers watch for "decoy patterns" too \u2014 looking at the whole system (your full map and cohesion) instead of reacting to a single distracting signal.'
    },
    ridge_los: {
      id: "ridge_los",
      tag: "Cartography Concept",
      title: "High Ground Extends Line of Sight",
      body: "Moving onto a High Ridge (^) elevates your scouts above the flat grassland, expanding their visibility cone by +1.5 tiles so you can spot enemy screens earlier and plan safer routes.",
      realWorld: "Modern cartographers use elevation contour maps (topography) to place weather radar stations, wildfire lookout towers, and cell phone antennas where they have the clearest line of sight."
    },
    foraging_supply: {
      id: "foraging_supply",
      tag: "Supply Chain Concept",
      title: "Foraging & Supply Spacing",
      body: "Detachments consume rations every day they march. If Supply drops below 25%, troops weaken rapidly. Pausing for a day to Forage \u2014 especially near Timber Hollows (T) or open steppe \u2014 replenishes rations and keeps your column resilient.",
      realWorld: 'Real-world emergency relief teams and shipping networks calculate "supply spacing" and buffer stock so food, water, and fuel never run out between distribution hubs.'
    },
    weather_shelter: {
      id: "weather_shelter",
      tag: "Meteorology & Safety Concept",
      title: "Steppe Squall Incoming",
      body: 'A sudden Steppe Squall has reduced visibility cones across the grid and drains strength from exposed columns. Using the "Shelter" action (especially in Timber Hollows) protects your troops and hides them from enemy scouts.',
      realWorld: "Aviation dispatchers and maritime navigators check weather forecasts before plotting routes, choosing sheltered harbors or alternate corridors when storms reduce visibility."
    },
    tactical_counter: {
      id: "tactical_counter",
      tag: "Tactical Decision Concept",
      title: "Tactical Counter-Attack",
      body: "When an enemy scout unit gets within close range, a disciplined Counter-Attack drives their screen back and confirms their true strength \u2014 without breaking formation to chase them across the steppe!",
      realWorld: "Effective decision-making weighs risk vs. reward: taking a measured, well-supported action beats chasing an uncertain target without backup."
    }
  };
  var GLOSSARY = [
    {
      term: "Reconnaissance (Recon)",
      definition: "Careful scouting and observation to gather information about terrain, weather, and where other groups are moving.",
      realWorld: "Real-World Link: Environmental surveyors and satellite mappers gather recon data before building roads or planning rescue missions."
    },
    {
      term: "Vanguard",
      definition: "The leading group marching at the front of a formation to scout the path and warn the main body of hazards.",
      realWorld: "Real-World Link: Lead snowplows or expedition pathfinders test route safety ahead of a convoy."
    },
    {
      term: "Communication Lag",
      definition: "The time delay between sending a message or order and having it arrive and be acted upon.",
      realWorld: "Real-World Link: Space probe radio delays, internet latency (ping), and global supply-chain lead times."
    },
    {
      term: "Screen-and-Draw Feint",
      definition: 'A trick where fast scouts hide the main force ("screen") and pretend to retreat ("draw") to pull rivals into stretching too far apart.',
      realWorld: "Real-World Link: Recognizing misleading trends or distractions in data analysis so you stay focused on the bigger picture."
    },
    {
      term: "Line of Sight (Visibility Cone)",
      definition: "The unobstructed area a scout can actually see in the direction they are facing. High ridges extend it; storms shrink it.",
      realWorld: "Real-World Link: Used in urban planning, radio tower placement, and wildlife observation."
    },
    {
      term: "Coalition Cohesion",
      definition: "How well separated allied groups stay close enough to share supplies, clear messages, and mutual protection.",
      realWorld: "Real-World Link: Team coordination in emergency response, where units must stay within radio and backup range."
    },
    {
      term: "Foraging",
      definition: "Gathering local food, water, and pasture along a route to replenish supplies during a long journey.",
      realWorld: "Real-World Link: Resupply checkpoints and local sourcing in expedition and disaster-relief logistics."
    },
    {
      term: "Topography & Contours",
      definition: "The shape and elevation of the land. Contour rings on a map show hills and ridges without needing 3D graphics.",
      realWorld: "Real-World Link: Hiking maps, flood-plain engineering, and Geographic Information Systems (GIS)."
    },
    {
      term: "Courier Interception",
      definition: "When a messenger (pigeon or rider) is caught crossing watched territory, causing orders to fail or leak information.",
      realWorld: "Real-World Link: Network security and encryption protect messages from being read or altered in transit."
    }
  ];

  // src/ui.ts
  var UIController = class {
    sim;
    renderer;
    onToggleMute;
    onSfx;
    onStartCampaign;
    onRestartCampaign;
    tutorialActive = false;
    tutorialIndex = 0;
    isCoarse = window.matchMedia("(pointer: coarse)").matches;
    // DOM refs
    titleOverlay = document.getElementById("title-overlay");
    topHud = document.getElementById("top-hud");
    commandPanel = document.getElementById("command-panel");
    unitTabs = document.getElementById("unit-tabs");
    analystLog = document.getElementById("analyst-log");
    hudDay = document.getElementById("hud-day");
    hudCohesion = document.getElementById("hud-cohesion");
    hudIntel = document.getElementById("hud-intel");
    hudWeather = document.getElementById("hud-weather");
    hudScore = document.getElementById("hud-score");
    hudModeHint = document.getElementById("hud-mode-hint");
    selName = document.getElementById("sel-name");
    selLag = document.getElementById("sel-lag");
    selStrBar = document.getElementById("sel-str-bar");
    selStrVal = document.getElementById("sel-str-val");
    selSupBar = document.getElementById("sel-sup-bar");
    selSupVal = document.getElementById("sel-sup-val");
    selOrder = document.getElementById("sel-order");
    tutCard = document.getElementById("tutorial-card");
    tutStepLabel = document.getElementById("tut-step-label");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutTip = document.getElementById("tut-tip");
    tutProgressHint = document.getElementById("tut-progress-hint");
    btnTutNext = document.getElementById("btn-tut-next");
    conceptModal = document.getElementById("concept-modal");
    conceptTag = document.getElementById("concept-tag");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptRw = document.getElementById("concept-rw");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    debriefModal = document.getElementById("debrief-modal");
    debriefTag = document.getElementById("debrief-tag");
    debriefTitle = document.getElementById("debrief-title");
    debriefSummary = document.getElementById("debrief-summary");
    debriefStats = document.getElementById("debrief-stats");
    debriefTakeaway = document.getElementById("debrief-takeaway");
    btnMute = document.getElementById("btn-mute");
    chkTutorial = document.getElementById("chk-tutorial");
    constructor(opts) {
      this.sim = opts.sim;
      this.renderer = opts.renderer;
      this.onToggleMute = opts.onToggleMute;
      this.onSfx = opts.onSfx;
      this.onStartCampaign = opts.onStartCampaign;
      this.onRestartCampaign = opts.onRestartCampaign;
      this.buildGlossary();
      this.bindEvents();
      this.sync();
    }
    buildGlossary() {
      this.glossaryList.innerHTML = GLOSSARY.map(
        (g) => `
      <div class="glossary-item">
        <h4>${g.term}</h4>
        <p>${g.definition}</p>
        <div class="rw">${g.realWorld}</div>
      </div>`
      ).join("");
    }
    bindEvents() {
      document.getElementById("btn-start").addEventListener("click", () => {
        this.onStartCampaign(this.chkTutorial.checked);
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.debriefModal.classList.add("hidden");
        this.onRestartCampaign();
      });
      document.getElementById("btn-advance").addEventListener("click", () => {
        this.sim.advanceDay();
        this.sync();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.onSfx("rustle");
        this.glossaryModal.classList.remove("hidden");
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.onSfx("rustle");
        this.glossaryModal.classList.add("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.onToggleMute();
        this.btnMute.textContent = muted ? "Audio: Off" : "Audio: On";
      });
      document.getElementById("btn-tut-skip").addEventListener("click", () => {
        this.onSfx("rustle");
        this.tutorialActive = false;
        this.tutCard.classList.add("hidden");
      });
      this.btnTutNext.addEventListener("click", () => {
        this.onSfx("rustle");
        if (this.tutorialIndex < TUTORIAL_STEPS.length - 1) {
          this.tutorialIndex++;
          this.renderTutorial();
        } else {
          this.tutorialActive = false;
          this.tutCard.classList.add("hidden");
        }
      });
      document.getElementById("btn-concept-close").addEventListener("click", () => {
        this.onSfx("rustle");
        this.conceptModal.classList.add("hidden");
        if (this.sim.conceptQueue.length > 0) {
          this.sim.conceptQueue.shift();
        }
        if (this.sim.conceptQueue.length > 0) {
          this.showConcept(this.sim.conceptQueue[0]);
        }
      });
      const actionButtons = document.querySelectorAll("#action-grid .action-btn");
      actionButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.action;
          this.handleActionClick(mode);
        });
      });
    }
    startTutorial(show) {
      this.tutorialActive = show;
      this.tutorialIndex = 0;
      if (show) {
        this.renderTutorial();
        this.tutCard.classList.remove("hidden");
      } else {
        this.tutCard.classList.add("hidden");
      }
    }
    renderTutorial() {
      const step = TUTORIAL_STEPS[this.tutorialIndex];
      this.tutStepLabel.textContent = `Tutorial ${this.tutorialIndex + 1} / ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutTip.textContent = step.tip;
      this.tutProgressHint.textContent = this.tutorialIndex === TUTORIAL_STEPS.length - 1 ? "Ready to command!" : "Interactive Guide";
      this.btnTutNext.textContent = this.tutorialIndex === TUTORIAL_STEPS.length - 1 ? "Begin Plotting" : "Next Step";
    }
    showConcept(conceptId) {
      const entry = CONCEPTS[conceptId];
      if (!entry) return;
      if (!this.conceptModal.classList.contains("hidden")) return;
      this.onSfx("rustle");
      this.conceptTag.textContent = entry.tag;
      this.conceptTitle.textContent = entry.title;
      this.conceptBody.textContent = entry.body;
      this.conceptRw.textContent = entry.realWorld;
      this.conceptModal.classList.remove("hidden");
    }
    setInteractionMode(mode) {
      this.renderer.interactionMode = mode;
      const buttons = document.querySelectorAll("#action-grid .action-btn");
      buttons.forEach((b) => {
        b.classList.toggle("active", b.dataset.action === mode);
      });
      const verb = this.isCoarse ? "Tap" : "Click";
      if (mode === "march") {
        this.hudModeHint.textContent = `${verb} green tile to march`;
      } else if (mode === "recon") {
        this.hudModeHint.textContent = `${verb} map to aim cone`;
      } else {
        this.hudModeHint.textContent = `${verb} unit or tile`;
      }
    }
    handleActionClick(mode) {
      const u = this.sim.getUnit(this.sim.selectedUnitId);
      if (!u || u.side !== "ally") return;
      if (mode === "march" || mode === "recon") {
        this.setInteractionMode(mode);
        this.onSfx("rustle");
        return;
      }
      if (mode === "forage") {
        this.sim.plotOrder(u.id, "forage");
        this.setInteractionMode("march");
      } else if (mode === "shelter") {
        this.sim.plotOrder(u.id, "shelter");
        this.setInteractionMode("march");
      } else if (mode === "counter") {
        this.sim.plotOrder(u.id, "counter");
        this.setInteractionMode("march");
      } else if (mode === "courier") {
        this.sim.dispatchCourier(u.id);
      }
      this.sync();
    }
    sync() {
      const snap = this.sim.getSnapshot();
      const isTitle = snap.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", isTitle);
      this.commandPanel.classList.toggle("hidden", isTitle);
      if (snap.screen === "gameover") {
        this.tutCard.classList.add("hidden");
        this.renderDebrief();
        this.debriefModal.classList.remove("hidden");
      } else {
        this.debriefModal.classList.add("hidden");
      }
      this.hudDay.textContent = `${snap.day}/${snap.maxDays}`;
      this.hudCohesion.textContent = `${snap.cohesion}%`;
      this.hudCohesion.className = `val ${snap.cohesion >= 65 ? "good" : snap.cohesion >= 45 ? "warn" : "danger"}`;
      this.hudIntel.textContent = String(snap.intelCount);
      const wLabel = snap.weather === "storm" ? "Squall!" : snap.weather === "wind" ? "Windy" : "Clear";
      const nextW = snap.nextWeather === "storm" ? "\u2192Squall" : "";
      this.hudWeather.textContent = `${wLabel}${nextW}`;
      this.hudWeather.className = `val ${snap.weather === "storm" ? "danger" : snap.nextWeather === "storm" ? "warn" : ""}`;
      this.hudScore.textContent = String(snap.score);
      this.unitTabs.innerHTML = "";
      for (const ally of this.sim.getAllies()) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `unit-tab${ally.id === this.sim.selectedUnitId ? " active" : ""}`;
        btn.innerHTML = `<span>${ally.name.split(" ")[0]}</span><span class="coord">${coordToLabel(ally.col, ally.row)}</span>`;
        btn.addEventListener("click", () => {
          this.sim.selectedUnitId = ally.id;
          this.onSfx("rustle");
          this.sync();
        });
        this.unitTabs.appendChild(btn);
      }
      const sel = this.sim.getUnit(this.sim.selectedUnitId) ?? this.sim.getCenterHQ();
      const lag = this.sim.getCommLagDays(sel);
      this.selName.textContent = `${sel.name} (${coordToLabel(sel.col, sel.row)})`;
      this.selLag.textContent = lag === 0 ? "0d Sync" : `${lag}d Lag`;
      this.selLag.className = `lag-badge${lag === 1 ? " lag-1" : lag >= 2 ? " lag-2" : ""}`;
      this.selStrBar.style.width = `${sel.strength}%`;
      this.selStrBar.className = `bar-fill ${sel.strength < 40 ? "low" : "str"}`;
      this.selStrVal.textContent = `${sel.strength}%`;
      this.selSupBar.style.width = `${sel.supply}%`;
      this.selSupBar.className = `bar-fill ${sel.supply < 30 ? "low" : "sup"}`;
      this.selSupVal.textContent = `${sel.supply}%`;
      const terrainName = terrainLabel(getTerrain(sel.col, sel.row));
      let orderTxt = `Terrain: ${terrainName} \xB7 Order: Hold`;
      if (sel.plannedOrder) {
        const o = sel.plannedOrder;
        const delayTxt = o.deliverOnDay > this.sim.day ? ` (Day ${o.deliverOnDay})` : "";
        if (o.type === "march" && o.target) {
          orderTxt = `Order: March \u2192 ${coordToLabel(o.target.col, o.target.row)}${delayTxt}`;
        } else {
          orderTxt = `Order: ${o.type.toUpperCase()}${delayTxt}`;
        }
      }
      this.selOrder.textContent = orderTxt;
      const courierBtn = document.querySelector('[data-action="courier"]');
      if (courierBtn) {
        courierBtn.disabled = sel.id === "center" || lag === 0 && sel.pendingOrders.length === 0;
      }
      const counterBtn = document.querySelector('[data-action="counter"]');
      if (counterBtn) {
        counterBtn.disabled = !this.sim.canCounterAttack(sel);
      }
      this.analystLog.innerHTML = this.sim.logs.slice(0, 4).map((l) => `<div class="log-entry"><strong>D${l.day}:</strong> ${l.text}</div>`).join("");
    }
    renderDebrief() {
      const snap = this.sim.getSnapshot();
      const won = snap.outcome === "victory";
      this.debriefTag.textContent = won ? "Campaign Complete \xB7 Victory" : "Campaign Complete \xB7 Coalition Split";
      this.debriefTitle.textContent = won ? "Feint Outmaneuvered!" : "Formation Stretched Too Thin";
      this.debriefSummary.textContent = snap.outcomeReason;
      this.debriefStats.innerHTML = `
      <div class="debrief-stat"><div class="k">Analyst Score</div><div class="v">${snap.score}</div></div>
      <div class="debrief-stat"><div class="k">Best Score</div><div class="v">${snap.highScore}</div></div>
      <div class="debrief-stat"><div class="k">Final Cohesion</div><div class="v">${snap.cohesion}%</div></div>
      <div class="debrief-stat"><div class="k">Verified Intel</div><div class="v">${snap.intelCount}</div></div>
    `;
      this.debriefTakeaway.textContent = won ? "By coordinating march spacing, watching visibility cones, and managing communication lag, you avoided the 1223 screen-and-draw trap \u2014 the same systems thinking used in real-world cartography, logistics, and crisis coordination." : "Historically in 1223, rival coalition columns were drawn days apart across the steppe until couriers could no longer coordinate them. Next run, keep detachments within 2\u20133 tiles of Center HQ and use High Ridges to verify enemy intent!";
    }
  };

  // src/main.ts
  var DEFAULT_PROFILE = {
    highScore: 0,
    seenConcepts: []
  };
  async function bootstrap() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {
      });
    }
    const canvas = document.getElementById("map-canvas");
    const sim = new SteppeSimulation();
    const renderer = new CartographyRenderer(canvas);
    const audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: "steppe_recon_muted"
    });
    let audioLoaded = false;
    let bgmStarted = false;
    const ensureAudioStarted = async () => {
      await audio.unlock();
      if (!audioLoaded) {
        audioLoaded = true;
        await audio.load({
          bgm: "assets/audio/steppe_ambient.mp3",
          plot: "assets/audio/sfx_plot.wav",
          rustle: "assets/audio/sfx_rustle.wav",
          courier: "assets/audio/sfx_courier.wav",
          alert: "assets/audio/sfx_alert.wav",
          intercept: "assets/audio/sfx_intercept.wav",
          day: "assets/audio/sfx_day.wav",
          forage: "assets/audio/sfx_forage.wav",
          victory: "assets/audio/sfx_victory.wav",
          defeat: "assets/audio/sfx_defeat.wav"
        });
      }
      if (!bgmStarted && !audio.isMuted()) {
        bgmStarted = true;
        audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    };
    const playSfx = (key) => {
      if (!audioLoaded || audio.isMuted()) return;
      audio.playSfx(key, { volume: 0.65, jitter: 0.04 });
    };
    const profile = await loadState("steppe_recon_profile", DEFAULT_PROFILE);
    if (profile && typeof profile === "object") {
      if (Number.isFinite(profile.highScore)) {
        sim.highScore = profile.highScore;
      }
      if (Array.isArray(profile.seenConcepts)) {
        for (const c of profile.seenConcepts) sim.seenConcepts.add(c);
      }
    }
    const persistProfile = () => {
      void saveState("steppe_recon_profile", {
        highScore: Math.max(sim.highScore, sim.score),
        seenConcepts: Array.from(sim.seenConcepts)
      });
    };
    registerAutoSave(
      () => ({
        steppe_recon_profile: {
          highScore: Math.max(sim.highScore, sim.score),
          seenConcepts: Array.from(sim.seenConcepts)
        }
      }),
      { intervalMs: 12e3 }
    );
    const ui = new UIController({
      sim,
      renderer,
      onToggleMute: () => {
        void ensureAudioStarted();
        const muted = audio.toggleMute();
        if (!muted && !bgmStarted && audioLoaded) {
          bgmStarted = true;
          audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
        }
        return muted;
      },
      onSfx: playSfx,
      onStartCampaign: (withTutorial) => {
        void ensureAudioStarted();
        playSfx("rustle");
        sim.resetCampaign(true);
        ui.setInteractionMode("march");
        ui.startTutorial(withTutorial);
        ui.sync();
      },
      onRestartCampaign: () => {
        void ensureAudioStarted();
        playSfx("rustle");
        sim.resetCampaign(true);
        ui.setInteractionMode("march");
        ui.startTutorial(false);
        ui.sync();
      }
    });
    sim.onSfx = playSfx;
    sim.onConceptTriggered = (conceptId) => {
      ui.showConcept(conceptId);
      persistProfile();
    };
    sim.onStateChanged = () => {
      if (sim.screen === "gameover") {
        persistProfile();
      }
      ui.sync();
    };
    const unlockOnce = () => {
      void ensureAudioStarted();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("keydown", unlockOnce, { passive: true });
    canvas.addEventListener("pointermove", (ev) => {
      renderer.hoverTile = renderer.screenToGrid(ev.clientX, ev.clientY);
    });
    canvas.addEventListener("pointerleave", () => {
      renderer.hoverTile = null;
    });
    canvas.addEventListener("pointerdown", (ev) => {
      if (sim.screen !== "playing") return;
      const tile = renderer.screenToGrid(ev.clientX, ev.clientY);
      if (!tile) return;
      const clickedAlly = sim.getAllies().find((a) => a.col === tile.col && a.row === tile.row);
      if (clickedAlly && clickedAlly.id !== sim.selectedUnitId && renderer.interactionMode !== "recon") {
        sim.selectedUnitId = clickedAlly.id;
        playSfx("rustle");
        ui.sync();
        return;
      }
      if (renderer.interactionMode === "recon") {
        sim.rotateUnitCone(sim.selectedUnitId, tile.col, tile.row);
        ui.setInteractionMode("march");
        ui.sync();
        return;
      }
      if (renderer.interactionMode === "march") {
        const ok = sim.plotOrder(sim.selectedUnitId, "march", tile);
        if (ok) ui.sync();
      }
    });
    window.addEventListener("keydown", (ev) => {
      if (sim.screen !== "playing") return;
      if (ev.key === "1") {
        sim.selectedUnitId = "vanguard";
        ui.sync();
      } else if (ev.key === "2") {
        sim.selectedUnitId = "center";
        ui.sync();
      } else if (ev.key === "3") {
        sim.selectedUnitId = "rear";
        ui.sync();
      } else if (ev.key === "Enter" || ev.key === " ") {
        const modalOpen = !document.getElementById("concept-modal").classList.contains("hidden") || !document.getElementById("glossary-modal").classList.contains("hidden");
        if (!modalOpen) {
          ev.preventDefault();
          sim.advanceDay();
        }
      } else if (ev.key.toLowerCase() === "m") {
        const muted = audio.toggleMute();
        document.getElementById("btn-mute").textContent = muted ? "Audio: Off" : "Audio: On";
      }
    });
    window.addEventListener("resize", () => {
      renderer.resize();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const step = 1 / 60;
        let remaining = Math.max(0, seconds);
        while (remaining > 0) {
          const dt = Math.min(step, remaining);
          sim.stepVisuals(dt);
          remaining -= dt;
        }
        renderer.render(sim);
      },
      pause() {
        sim.paused = true;
      },
      resume() {
        sim.paused = false;
      },
      advanceDay() {
        sim.advanceDay();
      },
      selectUnit(id) {
        sim.selectedUnitId = id;
        ui.sync();
      },
      startGame(withTutorial = false) {
        sim.resetCampaign(true);
        ui.setInteractionMode("march");
        ui.startTutorial(withTutorial);
        ui.sync();
      }
    };
    let lastTime = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1e3));
      lastTime = now;
      sim.stepVisuals(dt);
      renderer.render(sim);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9tYXBEYXRhLnRzIiwgIi4uL3NyYy9yZW5kZXJlci50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy91aS50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB0eXBlIHsgR3JpZENvb3JkLCBUZXJyYWluVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgR1JJRF9DT0xTID0gMTA7IC8vIEEuLkpcbmV4cG9ydCBjb25zdCBHUklEX1JPV1MgPSA4OyAgLy8gMS4uOFxuZXhwb3J0IGNvbnN0IENPTF9MQUJFTFMgPSBbJ0EnLCAnQicsICdDJywgJ0QnLCAnRScsICdGJywgJ0cnLCAnSCcsICdJJywgJ0onXTtcblxuLy8gSGFuZC1jcmFmdGVkIDEweDggUG9udGljIFN0ZXBwZSBtYXAgKDEyMjMpXG4vLyAnLicgPSBvcGVuIHN0ZXBwZSwgJ14nID0gcmlkZ2UvaGlsbCAoK0xPUyksICd+JyA9IHJpdmVyIChzbG93KSwgJz0nID0gZm9yZCAoY3Jvc3NpbmcpLCAnVCcgPSBzaGVsdGVyIGdyb3ZlXG5jb25zdCBNQVBfTEFZT1VUOiBzdHJpbmdbXSA9IFtcbiAgJy4uXi4uLn4uLl4nLFxuICAnLl5eLi5+Li4uXicsXG4gICcuLi4uVD0uLl4uJyxcbiAgJy4uLl4ufi4uLi4nLFxuICAnLi5ULi5+Li5ULicsXG4gICcuLi4uXj0uLi5eJyxcbiAgJy5eLi4ufi4uLi4nLFxuICAnLi4uVC4ufi4uXicsXG5dO1xuXG5jb25zdCBDSEFSX1RPX1RFUlJBSU46IFJlY29yZDxzdHJpbmcsIFRlcnJhaW5UeXBlPiA9IHtcbiAgJy4nOiAnc3RlcHBlJyxcbiAgJ14nOiAncmlkZ2UnLFxuICAnfic6ICdyaXZlcicsXG4gICc9JzogJ2ZvcmQnLFxuICAnVCc6ICdzaGVsdGVyJyxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRUZXJyYWluKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IFRlcnJhaW5UeXBlIHtcbiAgaWYgKGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUyB8fCByb3cgPCAwIHx8IHJvdyA+PSBHUklEX1JPV1MpIHJldHVybiAnc3RlcHBlJztcbiAgY29uc3QgY2ggPSBNQVBfTEFZT1VUW3Jvd11bY29sXTtcbiAgcmV0dXJuIENIQVJfVE9fVEVSUkFJTltjaF0gPz8gJ3N0ZXBwZSc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb29yZFRvTGFiZWwoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgYyA9IENPTF9MQUJFTFNbTWF0aC5tYXgoMCwgTWF0aC5taW4oR1JJRF9DT0xTIC0gMSwgY29sKSldID8/ICdBJztcbiAgY29uc3QgciA9IE1hdGgubWF4KDEsIE1hdGgubWluKEdSSURfUk9XUywgcm93ICsgMSkpO1xuICByZXR1cm4gYCR7Y30ke3J9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdyaWREaXN0KGE6IEdyaWRDb29yZCwgYjogR3JpZENvb3JkKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguaHlwb3QoYS5jb2wgLSBiLmNvbCwgYS5yb3cgLSBiLnJvdyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0ZXJyYWluTW92ZUNvc3QodDogVGVycmFpblR5cGUpOiBudW1iZXIge1xuICBzd2l0Y2ggKHQpIHtcbiAgICBjYXNlICdyaXZlcic6IHJldHVybiAyO1xuICAgIGNhc2UgJ3JpZGdlJzogcmV0dXJuIDEuMjU7XG4gICAgY2FzZSAnZm9yZCc6IHJldHVybiAxO1xuICAgIGNhc2UgJ3NoZWx0ZXInOiByZXR1cm4gMTtcbiAgICBkZWZhdWx0OiByZXR1cm4gMTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGVycmFpbkxhYmVsKHQ6IFRlcnJhaW5UeXBlKTogc3RyaW5nIHtcbiAgc3dpdGNoICh0KSB7XG4gICAgY2FzZSAncmlkZ2UnOiByZXR1cm4gJ0hpZ2ggUmlkZ2UgKCtTaWdodCknO1xuICAgIGNhc2UgJ3JpdmVyJzogcmV0dXJuICdEZWVwIFJpdmVyIChTbG93cyBNYXJjaCknO1xuICAgIGNhc2UgJ2ZvcmQnOiByZXR1cm4gJ1NoYWxsb3cgRm9yZCAoQ3Jvc3NpbmcpJztcbiAgICBjYXNlICdzaGVsdGVyJzogcmV0dXJuICdUaW1iZXIgSG9sbG93IChTaGVsdGVyICYgRm9yYWdlKSc7XG4gICAgZGVmYXVsdDogcmV0dXJuICdPcGVuIFN0ZXBwZSc7XG4gIH1cbn1cblxuLy8gUml2ZXIgc3BsaW5lIHBvaW50cyBpbiBub3JtYWxpemVkIGdyaWQgY29vcmRpbmF0ZXMgKGNvbCArIDAuNSwgcm93ICsgMC41KSBmb3IgY3Jpc3AgdmVjdG9yIHJlbmRlcmluZ1xuZXhwb3J0IGNvbnN0IFJJVkVSX0NFTlRFUkxJTkU6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXG4gIHsgeDogNi41LCB5OiAtMC4yIH0sXG4gIHsgeDogNi40LCB5OiAwLjUgfSxcbiAgeyB4OiA1LjcsIHk6IDEuNSB9LFxuICB7IHg6IDUuNSwgeTogMi41IH0sXG4gIHsgeDogNS40LCB5OiAzLjUgfSxcbiAgeyB4OiA1LjUsIHk6IDQuNSB9LFxuICB7IHg6IDUuNiwgeTogNS41IH0sXG4gIHsgeDogNS43LCB5OiA2LjUgfSxcbiAgeyB4OiA2LjUsIHk6IDcuNSB9LFxuICB7IHg6IDYuNywgeTogOC4yIH0sXG5dO1xuIiwgImltcG9ydCB7XG4gIENPTF9MQUJFTFMsXG4gIEdSSURfQ09MUyxcbiAgR1JJRF9ST1dTLFxuICBSSVZFUl9DRU5URVJMSU5FLFxuICBjb29yZFRvTGFiZWwsXG4gIGdldFRlcnJhaW4sXG59IGZyb20gJy4vbWFwRGF0YSc7XG5pbXBvcnQgdHlwZSB7IFN0ZXBwZVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBHcmlkQ29vcmQsIEludGVyYWN0aW9uTW9kZSwgVW5pdCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIE1hcExheW91dCB7XG4gIG9yaWdpblg6IG51bWJlcjtcbiAgb3JpZ2luWTogbnVtYmVyO1xuICBjZWxsU2l6ZTogbnVtYmVyO1xuICBib2FyZFc6IG51bWJlcjtcbiAgYm9hcmRIOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBDYXJ0b2dyYXBoeVJlbmRlcmVyIHtcbiAgcHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEO1xuICBwcml2YXRlIHBhcmNobWVudEltZzogSFRNTEltYWdlRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHdpZHRoID0gMTI4MDtcbiAgcHJpdmF0ZSBoZWlnaHQgPSA3MjA7XG4gIHByaXZhdGUgZHByID0gMTtcblxuICBwdWJsaWMgbGF5b3V0OiBNYXBMYXlvdXQgPSB7XG4gICAgb3JpZ2luWDogNDAsXG4gICAgb3JpZ2luWTogNjQsXG4gICAgY2VsbFNpemU6IDY0LFxuICAgIGJvYXJkVzogNjQwLFxuICAgIGJvYXJkSDogNTEyLFxuICB9O1xuXG4gIHB1YmxpYyBob3ZlclRpbGU6IEdyaWRDb29yZCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgaW50ZXJhY3Rpb25Nb2RlOiBJbnRlcmFjdGlvbk1vZGUgPSAnbWFyY2gnO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICBpZiAoIWN0eCkgdGhyb3cgbmV3IEVycm9yKCcyRCBjYW52YXMgY29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgIHRoaXMuY3R4ID0gY3R4O1xuXG4gICAgY29uc3QgaW1nID0gbmV3IEltYWdlKCk7XG4gICAgaW1nLnNyYyA9ICdhc3NldHMvdGV4dHVyZXMvcGFyY2htZW50X2JnLnBuZyc7XG4gICAgaW1nLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgIHRoaXMucGFyY2htZW50SW1nID0gaW1nO1xuICAgIH07XG5cbiAgICB0aGlzLnJlc2l6ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLndpZHRoID0gd2luZG93LmlubmVyV2lkdGg7XG4gICAgdGhpcy5oZWlnaHQgPSB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgdGhpcy5kcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICB0aGlzLmNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQodGhpcy53aWR0aCAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKHRoaXMuaGVpZ2h0ICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY29tcHV0ZUxheW91dCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IGlzTmFycm93ID0gdGhpcy53aWR0aCA8PSA3NjA7XG4gICAgY29uc3QgaXNTaG9ydExhbmRzY2FwZSA9IHRoaXMuaGVpZ2h0IDw9IDQ2MCAmJiB0aGlzLndpZHRoID49IDU2MDtcbiAgICBjb25zdCB0b3BNYXJnaW4gPSBpc05hcnJvdyA/IDY0IDogaXNTaG9ydExhbmRzY2FwZSA/IDU0IDogNzQ7XG4gICAgY29uc3QgYm90dG9tTWFyZ2luID0gaXNOYXJyb3cgPyBNYXRoLnJvdW5kKHRoaXMuaGVpZ2h0ICogMC40NSkgOiAyNjtcbiAgICBjb25zdCBsZWZ0TWFyZ2luID0gMzQ7XG4gICAgY29uc3QgcmlnaHRNYXJnaW4gPSBpc05hcnJvdyA/IDIwIDogaXNTaG9ydExhbmRzY2FwZSA/IDI3NCA6IDMxNjtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDIwMCwgdGhpcy53aWR0aCAtIGxlZnRNYXJnaW4gLSByaWdodE1hcmdpbik7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTgwLCB0aGlzLmhlaWdodCAtIHRvcE1hcmdpbiAtIGJvdHRvbU1hcmdpbik7XG5cbiAgICBjb25zdCBjZWxsU2l6ZSA9IE1hdGguZmxvb3IoTWF0aC5taW4oYXZhaWxXIC8gR1JJRF9DT0xTLCBhdmFpbEggLyBHUklEX1JPV1MpKTtcbiAgICBjb25zdCBib2FyZFcgPSBjZWxsU2l6ZSAqIEdSSURfQ09MUztcbiAgICBjb25zdCBib2FyZEggPSBjZWxsU2l6ZSAqIEdSSURfUk9XUztcbiAgICBjb25zdCBvcmlnaW5YID0gTWF0aC5yb3VuZChsZWZ0TWFyZ2luICsgKGF2YWlsVyAtIGJvYXJkVykgKiAwLjUpO1xuICAgIGNvbnN0IG9yaWdpblkgPSBNYXRoLnJvdW5kKHRvcE1hcmdpbiArIChhdmFpbEggLSBib2FyZEgpICogMC41KTtcblxuICAgIHRoaXMubGF5b3V0ID0geyBvcmlnaW5YLCBvcmlnaW5ZLCBjZWxsU2l6ZSwgYm9hcmRXLCBib2FyZEggfTtcbiAgfVxuXG4gIHB1YmxpYyBzY3JlZW5Ub0dyaWQoY2xpZW50WDogbnVtYmVyLCBjbGllbnRZOiBudW1iZXIpOiBHcmlkQ29vcmQgfCBudWxsIHtcbiAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc3QgeCA9IGNsaWVudFggLSByZWN0LmxlZnQ7XG4gICAgY29uc3QgeSA9IGNsaWVudFkgLSByZWN0LnRvcDtcbiAgICBjb25zdCBjb2wgPSBNYXRoLmZsb29yKCh4IC0gdGhpcy5sYXlvdXQub3JpZ2luWCkgLyB0aGlzLmxheW91dC5jZWxsU2l6ZSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcigoeSAtIHRoaXMubGF5b3V0Lm9yaWdpblkpIC8gdGhpcy5sYXlvdXQuY2VsbFNpemUpO1xuICAgIGlmIChjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMgfHwgcm93IDwgMCB8fCByb3cgPj0gR1JJRF9ST1dTKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4geyBjb2wsIHJvdyB9O1xuICB9XG5cbiAgcHJpdmF0ZSB0aWxlQ2VudGVyKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubGF5b3V0Lm9yaWdpblggKyAoY29sICsgMC41KSAqIHRoaXMubGF5b3V0LmNlbGxTaXplLFxuICAgICAgeTogdGhpcy5sYXlvdXQub3JpZ2luWSArIChyb3cgKyAwLjUpICogdGhpcy5sYXlvdXQuY2VsbFNpemUsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc2ltOiBTdGVwcGVTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc2NhbGUodGhpcy5kcHIsIHRoaXMuZHByKTtcblxuICAgIC8vIDEuIFBhcmNobWVudCBiYWNrZHJvcFxuICAgIHRoaXMuZHJhd1BhcmNobWVudChjdHgpO1xuXG4gICAgLy8gMi4gTWFwIGZyYW1lICYgc3VidGxlIGRlY29yYXRpdmUgY2FydG9ncmFwaHkgYm9yZGVyXG4gICAgdGhpcy5kcmF3TWFwRnJhbWUoY3R4KTtcblxuICAgIC8vIDMuIFRlcnJhaW4gZmVhdHVyZXMgKGNvbnRvdXJzLCByaXZlciwgZm9yZHMsIHNoZWx0ZXIgZ3JvdmVzKVxuICAgIHRoaXMuZHJhd1RlcnJhaW4oY3R4KTtcblxuICAgIC8vIDQuIENvb3JkaW5hdGUgZ3JpZCBsaW5lcyAmIEExLUo4IGxhYmVsc1xuICAgIHRoaXMuZHJhd0dyaWQoY3R4KTtcblxuICAgIC8vIDUuIFJlYWNoYWJsZSBoaWdobGlnaHQgdGlsZXMgd2hlbiBwbGF5aW5nIGluIG1hcmNoIG1vZGVcbiAgICBjb25zdCBzZWxlY3RlZCA9IHNpbS5nZXRVbml0KHNpbS5zZWxlY3RlZFVuaXRJZCk7XG4gICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBzZWxlY3RlZCAmJiBzZWxlY3RlZC5zaWRlID09PSAnYWxseScpIHtcbiAgICAgIGlmICh0aGlzLmludGVyYWN0aW9uTW9kZSA9PT0gJ21hcmNoJykge1xuICAgICAgICB0aGlzLmRyYXdSZWFjaGFibGVUaWxlcyhjdHgsIHNpbSwgc2VsZWN0ZWQpO1xuICAgICAgfVxuICAgICAgdGhpcy5kcmF3Q29tbUxpbmsoY3R4LCBzaW0sIHNlbGVjdGVkKTtcbiAgICB9XG5cbiAgICAvLyA2LiBUcmFuc2x1Y2VudCBWaXNpYmlsaXR5IENvbmVzIChFbmVteSBrbm93biBjb25lcyBmaXJzdCwgdGhlbiBBbGxpZWQgY29uZXMpXG4gICAgZm9yIChjb25zdCBtIG9mIHNpbS5pbnRlbE1hcmtlcnMpIHtcbiAgICAgIGlmIChtLmlzTGl2ZSAmJiAhbS5pc0RlY295KSB7XG4gICAgICAgIGNvbnN0IGVuZW15ID0gc2ltLmdldFVuaXQobS5lbmVteUlkKTtcbiAgICAgICAgaWYgKGVuZW15KSB0aGlzLmRyYXdWaXNpYmlsaXR5Q29uZShjdHgsIHNpbSwgZW5lbXksICdyZ2JhKDE2NiwgNjEsIDQ1LCAwLjE0KScsICdyZ2JhKDE2NiwgNjEsIDQ1LCAwLjQ1KScpO1xuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IGFsbHkgb2Ygc2ltLmdldEFsbGllcygpKSB7XG4gICAgICBjb25zdCBpc1NlbCA9IGFsbHkuaWQgPT09IHNpbS5zZWxlY3RlZFVuaXRJZDtcbiAgICAgIHRoaXMuZHJhd1Zpc2liaWxpdHlDb25lKFxuICAgICAgICBjdHgsXG4gICAgICAgIHNpbSxcbiAgICAgICAgYWxseSxcbiAgICAgICAgaXNTZWwgPyAncmdiYSgzNiwgOTIsIDEwNywgMC4yMiknIDogJ3JnYmEoMzYsIDkyLCAxMDcsIDAuMTMpJyxcbiAgICAgICAgaXNTZWwgPyAncmdiYSgzNiwgOTIsIDEwNywgMC43MiknIDogJ3JnYmEoMzYsIDkyLCAxMDcsIDAuMzYpJyxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gNy4gRGFzaGVkIHNjb3V0IHRyYWlscyAmIHBsb3R0ZWQgb3JkZXJzXG4gICAgZm9yIChjb25zdCBhbGx5IG9mIHNpbS5nZXRBbGxpZXMoKSkge1xuICAgICAgdGhpcy5kcmF3VHJhaWwoY3R4LCBhbGx5LnRyYWlsLCAncmdiYSgzNiwgOTIsIDEwNywgMC42NSknKTtcbiAgICAgIGlmIChhbGx5LnBsYW5uZWRPcmRlcj8udHlwZSA9PT0gJ21hcmNoJyAmJiBhbGx5LnBsYW5uZWRPcmRlci50YXJnZXQpIHtcbiAgICAgICAgdGhpcy5kcmF3UGxhbm5lZE9yZGVyKGN0eCwgYWxseSwgYWxseS5wbGFubmVkT3JkZXIudGFyZ2V0LCBhbGx5LnBsYW5uZWRPcmRlci5kZWxpdmVyT25EYXkgPiBzaW0uZGF5KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA4LiBFbmVteSBJbnRlbCBNYXJrZXJzIChsaXZlICYgZm9nLW9mLXdhciB1bmNlcnRhaW4gbWFya2VycylcbiAgICBmb3IgKGNvbnN0IG0gb2Ygc2ltLmludGVsTWFya2Vycykge1xuICAgICAgdGhpcy5kcmF3SW50ZWxNYXJrZXIoY3R4LCBzaW0sIG0pO1xuICAgIH1cblxuICAgIC8vIDkuIEFsbGllZCBDb2FsaXRpb24gVW5pdHNcbiAgICBmb3IgKGNvbnN0IGFsbHkgb2Ygc2ltLmdldEFsbGllcygpKSB7XG4gICAgICB0aGlzLmRyYXdBbGx5VW5pdChjdHgsIHNpbSwgYWxseSwgYWxseS5pZCA9PT0gc2ltLnNlbGVjdGVkVW5pdElkKTtcbiAgICB9XG5cbiAgICAvLyAxMC4gQW5pbWF0ZWQgQ291cmllciBGbGlnaHRzXG4gICAgZm9yIChjb25zdCBjZiBvZiBzaW0uY291cmllckZsaWdodHMpIHtcbiAgICAgIHRoaXMuZHJhd0NvdXJpZXJGbGlnaHQoY3R4LCBjZik7XG4gICAgfVxuXG4gICAgLy8gMTEuIEhvdmVyIGNvb3JkaW5hdGUgcmV0aWNsZVxuICAgIGlmICh0aGlzLmhvdmVyVGlsZSAmJiBzaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZHJhd0hvdmVyUmV0aWNsZShjdHgsIHRoaXMuaG92ZXJUaWxlKTtcbiAgICB9XG5cbiAgICAvLyAxMi4gU3VidGxlIFdlYXRoZXIgb3ZlcmxheSAoV2luZCAvIFN0b3JtIHNxdWFsbHMpICYgQ29tcGFzcyBSb3NlXG4gICAgdGhpcy5kcmF3V2VhdGhlck92ZXJsYXkoY3R4LCBzaW0pO1xuICAgIHRoaXMuZHJhd0NvbXBhc3NSb3NlKGN0eCk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3UGFyY2htZW50KGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGFyY2htZW50SW1nICYmIHRoaXMucGFyY2htZW50SW1nLmNvbXBsZXRlICYmIHRoaXMucGFyY2htZW50SW1nLm5hdHVyYWxXaWR0aCA+IDApIHtcbiAgICAgIGNvbnN0IHBhdCA9IGN0eC5jcmVhdGVQYXR0ZXJuKHRoaXMucGFyY2htZW50SW1nLCAncmVwZWF0Jyk7XG4gICAgICBpZiAocGF0KSB7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBwYXQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2U4ZGNjMCc7XG4gICAgICBjdHguZmlsbFJlY3QoMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuICAgIH1cblxuICAgIC8vIFNvZnQgd2FybSBjYXJ0b2dyYXBoZXIgdmlnbmV0dGVcbiAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KFxuICAgICAgdGhpcy53aWR0aCAqIDAuNDUsXG4gICAgICB0aGlzLmhlaWdodCAqIDAuNSxcbiAgICAgIE1hdGgubWluKHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KSAqIDAuMjUsXG4gICAgICB0aGlzLndpZHRoICogMC41LFxuICAgICAgdGhpcy5oZWlnaHQgKiAwLjUsXG4gICAgICBNYXRoLm1heCh0aGlzLndpZHRoLCB0aGlzLmhlaWdodCkgKiAwLjc4LFxuICAgICk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LCAyNTAsIDIzNiwgMC4wOCknKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSg2NiwgNDgsIDI2LCAwLjIyKScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdNYXBGcmFtZShjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCk6IHZvaWQge1xuICAgIGNvbnN0IHsgb3JpZ2luWCwgb3JpZ2luWSwgYm9hcmRXLCBib2FyZEggfSA9IHRoaXMubGF5b3V0O1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI0OCwgMjQwLCAyMjEsIDAuNDgpJztcbiAgICBjdHguZmlsbFJlY3Qob3JpZ2luWCwgb3JpZ2luWSwgYm9hcmRXLCBib2FyZEgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNjIsIDQ2LCAyOCwgMC42NSknO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgIGN0eC5zdHJva2VSZWN0KG9yaWdpblgsIG9yaWdpblksIGJvYXJkVywgYm9hcmRIKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg2MiwgNDYsIDI4LCAwLjI1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LnN0cm9rZVJlY3Qob3JpZ2luWCAtIDQsIG9yaWdpblkgLSA0LCBib2FyZFcgKyA4LCBib2FyZEggKyA4KTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3VGVycmFpbihjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCk6IHZvaWQge1xuICAgIGNvbnN0IHsgb3JpZ2luWCwgb3JpZ2luWSwgY2VsbFNpemUgfSA9IHRoaXMubGF5b3V0O1xuXG4gICAgLy8gVG9wb2dyYXBoaWMgcmlkZ2UgY29udG91cnMgJiBzaGVsdGVyIGdyb3Zlc1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGdldFRlcnJhaW4oYywgcik7XG4gICAgICAgIGNvbnN0IGN4ID0gb3JpZ2luWCArIChjICsgMC41KSAqIGNlbGxTaXplO1xuICAgICAgICBjb25zdCBjeSA9IG9yaWdpblkgKyAociArIDAuNSkgKiBjZWxsU2l6ZTtcblxuICAgICAgICBpZiAodCA9PT0gJ3JpZGdlJykge1xuICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgLy8gTGF5ZXJlZCBlbGV2YXRpb24gY29udG91ciBvdmFsc1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxNTUsIDEyNiwgODYsIDAuMTYpJztcbiAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgY3R4LmVsbGlwc2UoY3gsIGN5LCBjZWxsU2l6ZSAqIDAuNDQsIGNlbGxTaXplICogMC4zNiwgLTAuMiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICAgIGN0eC5maWxsKCk7XG5cbiAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMTAsIDg0LCA1MiwgMC41MiknO1xuICAgICAgICAgIGN0eC5saW5lV2lkdGggPSAxLjI7XG4gICAgICAgICAgZm9yIChjb25zdCBzY2FsZSBvZiBbMC40MiwgMC4yOCwgMC4xNF0pIHtcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgICAgIGN0eC5lbGxpcHNlKGN4LCBjeSwgY2VsbFNpemUgKiBzY2FsZSwgY2VsbFNpemUgKiBzY2FsZSAqIDAuNzgsIC0wLjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgLy8gU3VidGxlIHJpZGdlIGNoZXZyb25cbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoOTIsIDY4LCA0MCwgMC42OCknO1xuICAgICAgICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDEwLCBNYXRoLnJvdW5kKGNlbGxTaXplICogMC4yKSl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KCdcdTI1QjInLCBjeCwgY3kpO1xuICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICAgIH0gZWxzZSBpZiAodCA9PT0gJ3NoZWx0ZXInKSB7XG4gICAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoNjgsIDExNCwgNzIsIDAuMTUpJztcbiAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgY3R4LmFyYyhjeCwgY3ksIGNlbGxTaXplICogMC40LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgICAvLyBNaW5pbWFsaXN0IHRyZWUgZ3JvdmUgZG90c1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg1NCwgOTYsIDU4LCAwLjY4KSc7XG4gICAgICAgICAgY29uc3Qgb2Zmc2V0cyA9IFtcbiAgICAgICAgICAgIFstMC4xNCwgLTAuMV0sXG4gICAgICAgICAgICBbMC4xNCwgLTAuMDZdLFxuICAgICAgICAgICAgWzAsIDAuMTRdLFxuICAgICAgICAgIF07XG4gICAgICAgICAgZm9yIChjb25zdCBbb3gsIG95XSBvZiBvZmZzZXRzKSB7XG4gICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgICBjdHguYXJjKGN4ICsgb3ggKiBjZWxsU2l6ZSwgY3kgKyBveSAqIGNlbGxTaXplLCBjZWxsU2l6ZSAqIDAuMSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFdpbmRpbmcgUG9udGljIFN0ZXBwZSBSaXZlciBjbGlwcGVkIHRvIG1hcCBmcmFtZVxuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5yZWN0KG9yaWdpblgsIG9yaWdpblksIHRoaXMubGF5b3V0LmJvYXJkVywgdGhpcy5sYXlvdXQuYm9hcmRIKTtcbiAgICBjdHguY2xpcCgpO1xuXG4gICAgY29uc3QgcHRzID0gUklWRVJfQ0VOVEVSTElORS5tYXAoKHApID0+ICh7XG4gICAgICB4OiBvcmlnaW5YICsgcC54ICogY2VsbFNpemUsXG4gICAgICB5OiBvcmlnaW5ZICsgcC55ICogY2VsbFNpemUsXG4gICAgfSkpO1xuXG4gICAgY3R4LmxpbmVDYXAgPSAncm91bmQnO1xuICAgIGN0eC5saW5lSm9pbiA9ICdyb3VuZCc7XG4gICAgLy8gUml2ZXJiYW5rIG91dGVyIHdhc2hcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg4NCwgMTM0LCAxNTIsIDAuMjUpJztcbiAgICBjdHgubGluZVdpZHRoID0gY2VsbFNpemUgKiAwLjU2O1xuICAgIHRoaXMudHJhY2VTbW9vdGhQYXRoKGN0eCwgcHRzKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBSaXZlciBtYWluIGNoYW5uZWxcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg3MiwgMTI2LCAxNDYsIDAuNTYpJztcbiAgICBjdHgubGluZVdpZHRoID0gY2VsbFNpemUgKiAwLjM0O1xuICAgIHRoaXMudHJhY2VTbW9vdGhQYXRoKGN0eCwgcHRzKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBDcmlzcCBjYXJ0b2dyYXBoaWMgaW5uZXIgd2F0ZXIgbGluZVxuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDIzMiwgMjQ0LCAyNDgsIDAuNTUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMS41O1xuICAgIGN0eC5zZXRMaW5lRGFzaChbOCwgNl0pO1xuICAgIHRoaXMudHJhY2VTbW9vdGhQYXRoKGN0eCwgcHRzKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnNldExpbmVEYXNoKFtdKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgLy8gRHJhdyBzaGFsbG93IEZvcmQgY3Jvc3NpbmdzIG9uIHRvcCBvZiByaXZlclxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgaWYgKGdldFRlcnJhaW4oYywgcikgPT09ICdmb3JkJykge1xuICAgICAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy50aWxlQ2VudGVyKGMsIHIpO1xuICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyM2ZTRlMmMnO1xuICAgICAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgICBjdHgubW92ZVRvKHggLSBjZWxsU2l6ZSAqIDAuMjYsIHkgLSBjZWxsU2l6ZSAqIDAuMTIpO1xuICAgICAgICAgIGN0eC5saW5lVG8oeCArIGNlbGxTaXplICogMC4yNiwgeSAtIGNlbGxTaXplICogMC4xMik7XG4gICAgICAgICAgY3R4Lm1vdmVUbyh4IC0gY2VsbFNpemUgKiAwLjI2LCB5ICsgY2VsbFNpemUgKiAwLjEyKTtcbiAgICAgICAgICBjdHgubGluZVRvKHggKyBjZWxsU2l6ZSAqIDAuMjYsIHkgKyBjZWxsU2l6ZSAqIDAuMTIpO1xuICAgICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJyM1YTNkMWUnO1xuICAgICAgICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDksIE1hdGgucm91bmQoY2VsbFNpemUgKiAwLjE2KSl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHguZmlsbFRleHQoJ0ZPUkQnLCB4LCB5ICsgY2VsbFNpemUgKiAwLjM2KTtcbiAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmFjZVNtb290aFBhdGgoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHB0czogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9Pik6IHZvaWQge1xuICAgIGlmIChwdHMubGVuZ3RoIDwgMikgcmV0dXJuO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSk7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBwdHMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBteCA9IChwdHNbaV0ueCArIHB0c1tpICsgMV0ueCkgKiAwLjU7XG4gICAgICBjb25zdCBteSA9IChwdHNbaV0ueSArIHB0c1tpICsgMV0ueSkgKiAwLjU7XG4gICAgICBjdHgucXVhZHJhdGljQ3VydmVUbyhwdHNbaV0ueCwgcHRzW2ldLnksIG14LCBteSk7XG4gICAgfVxuICAgIGNvbnN0IGxhc3QgPSBwdHNbcHRzLmxlbmd0aCAtIDFdO1xuICAgIGN0eC5saW5lVG8obGFzdC54LCBsYXN0LnkpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3R3JpZChjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCk6IHZvaWQge1xuICAgIGNvbnN0IHsgb3JpZ2luWCwgb3JpZ2luWSwgY2VsbFNpemUsIGJvYXJkVywgYm9hcmRIIH0gPSB0aGlzLmxheW91dDtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDc0LCA1OCwgMzgsIDAuMTgpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcblxuICAgIGZvciAobGV0IGMgPSAxOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IHggPSBvcmlnaW5YICsgYyAqIGNlbGxTaXplO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyh4LCBvcmlnaW5ZKTtcbiAgICAgIGN0eC5saW5lVG8oeCwgb3JpZ2luWSArIGJvYXJkSCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuICAgIGZvciAobGV0IHIgPSAxOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGNvbnN0IHkgPSBvcmlnaW5ZICsgciAqIGNlbGxTaXplO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhvcmlnaW5YLCB5KTtcbiAgICAgIGN0eC5saW5lVG8ob3JpZ2luWCArIGJvYXJkVywgeSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgLy8gQ29vcmRpbmF0ZSBsYWJlbHMgQS1KIGFuZCAxLThcbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoNjIsIDQ2LCAyOCwgMC44NSknO1xuICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDEwLCBNYXRoLm1pbigxMywgTWF0aC5yb3VuZChjZWxsU2l6ZSAqIDAuMjIpKSl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG5cbiAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICBjb25zdCB4ID0gb3JpZ2luWCArIChjICsgMC41KSAqIGNlbGxTaXplO1xuICAgICAgY3R4LmZpbGxUZXh0KENPTF9MQUJFTFNbY10sIHgsIG9yaWdpblkgLSAxMik7XG4gICAgfVxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGNvbnN0IHkgPSBvcmlnaW5ZICsgKHIgKyAwLjUpICogY2VsbFNpemU7XG4gICAgICBjdHguZmlsbFRleHQoU3RyaW5nKHIgKyAxKSwgb3JpZ2luWCAtIDE1LCB5KTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JlYWNoYWJsZVRpbGVzKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBzaW06IFN0ZXBwZVNpbXVsYXRpb24sIHU6IFVuaXQpOiB2b2lkIHtcbiAgICBjb25zdCB0aWxlcyA9IHNpbS5nZXRSZWFjaGFibGVUaWxlcyh1KTtcbiAgICBjb25zdCB7IG9yaWdpblgsIG9yaWdpblksIGNlbGxTaXplIH0gPSB0aGlzLmxheW91dDtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGZvciAoY29uc3QgdCBvZiB0aWxlcykge1xuICAgICAgY29uc3QgeCA9IG9yaWdpblggKyB0LmNvbCAqIGNlbGxTaXplO1xuICAgICAgY29uc3QgeSA9IG9yaWdpblkgKyB0LnJvdyAqIGNlbGxTaXplO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDYwLCAxMTAsIDcxLCAwLjE0KSc7XG4gICAgICBjdHguZmlsbFJlY3QoeCArIDIsIHkgKyAyLCBjZWxsU2l6ZSAtIDQsIGNlbGxTaXplIC0gNCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg2MCwgMTEwLCA3MSwgMC40NSknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuMjtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNCwgM10pO1xuICAgICAgY3R4LnN0cm9rZVJlY3QoeCArIDIuNSwgeSArIDIuNSwgY2VsbFNpemUgLSA1LCBjZWxsU2l6ZSAtIDUpO1xuICAgIH1cbiAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDb21tTGluayhjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgc2ltOiBTdGVwcGVTaW11bGF0aW9uLCBzZWxlY3RlZDogVW5pdCk6IHZvaWQge1xuICAgIGlmIChzZWxlY3RlZC5pZCA9PT0gJ2NlbnRlcicpIHJldHVybjtcbiAgICBjb25zdCBocSA9IHNpbS5nZXRDZW50ZXJIUSgpO1xuICAgIGNvbnN0IHAxID0gdGhpcy50aWxlQ2VudGVyKGhxLnJlbmRlclgsIGhxLnJlbmRlclkpO1xuICAgIGNvbnN0IHAyID0gdGhpcy50aWxlQ2VudGVyKHNlbGVjdGVkLnJlbmRlclgsIHNlbGVjdGVkLnJlbmRlclkpO1xuICAgIGNvbnN0IGxhZyA9IHNpbS5nZXRDb21tTGFnRGF5cyhzZWxlY3RlZCk7XG5cbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGxhZyA9PT0gMCA/ICdyZ2JhKDYwLCAxMTAsIDcxLCAwLjUpJyA6IGxhZyA9PT0gMSA/ICdyZ2JhKDE2NSwgMTE0LCAzMiwgMC43KScgOiAncmdiYSgxNjYsIDYxLCA0NSwgMC43OCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAxLjg7XG4gICAgY3R4LnNldExpbmVEYXNoKFszLCA1XSk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8ocDEueCwgcDEueSk7XG4gICAgY3R4LmxpbmVUbyhwMi54LCBwMi55KTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAgIC8vIERyYXcgbWlkcG9pbnQgbGFnIHBpbGwgb25seSB3aGVuIHVuaXRzIGFyZSBzcGFjZWQgZmFyIGVub3VnaCBub3QgdG8gb3ZlcmxhcCB1bml0IGxhYmVsc1xuICAgIGNvbnN0IGRpc3RUaWxlcyA9IE1hdGguaHlwb3Qoc2VsZWN0ZWQucmVuZGVyWCAtIGhxLnJlbmRlclgsIHNlbGVjdGVkLnJlbmRlclkgLSBocS5yZW5kZXJZKTtcbiAgICBpZiAoZGlzdFRpbGVzID49IDEuOCkge1xuICAgICAgY29uc3QgbXggPSAocDEueCArIHAyLngpICogMC41O1xuICAgICAgY29uc3QgbXkgPSAocDEueSArIHAyLnkpICogMC41O1xuICAgICAgY29uc3QgbGFiZWwgPSBsYWcgPT09IDAgPyAnMGQgU1lOQycgOiBgJHtsYWd9ZCBMQUdgO1xuICAgICAgY3R4LmZvbnQgPSAnNzAwIDEwcHggU3BhY2VNb25vLCBtb25vc3BhY2UnO1xuICAgICAgY29uc3QgdHcgPSBjdHgubWVhc3VyZVRleHQobGFiZWwpLndpZHRoICsgMTA7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ2LCAyMzgsIDIxOSwgMC45NCknO1xuICAgICAgY3R4LmZpbGxSZWN0KG14IC0gdHcgKiAwLjUsIG15IC0gOCwgdHcsIDE2KTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGxhZyA9PT0gMCA/ICcjM2M2ZTQ3JyA6IGxhZyA9PT0gMSA/ICcjYTU3MjIwJyA6ICcjYTYzZDJkJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgICAgY3R4LnN0cm9rZVJlY3QobXggLSB0dyAqIDAuNSwgbXkgLSA4LCB0dywgMTYpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGxhZyA9PT0gMCA/ICcjM2M2ZTQ3JyA6IGxhZyA9PT0gMSA/ICcjOGM1YzBlJyA6ICcjYTYzZDJkJztcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICAgIGN0eC5maWxsVGV4dChsYWJlbCwgbXgsIG15KTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1Zpc2liaWxpdHlDb25lKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHNpbTogU3RlcHBlU2ltdWxhdGlvbixcbiAgICB1OiBVbml0LFxuICAgIGZpbGxTdHlsZTogc3RyaW5nLFxuICAgIHN0cm9rZVN0eWxlOiBzdHJpbmcsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy50aWxlQ2VudGVyKHUucmVuZGVyWCwgdS5yZW5kZXJZKTtcbiAgICBjb25zdCByYWRpdXMgPSBzaW0uZ2V0VW5pdFNpZ2h0UmFuZ2UodSkgKiB0aGlzLmxheW91dC5jZWxsU2l6ZTtcbiAgICBjb25zdCBjZW50ZXJSYWQgPSAodS5mYWNpbmdEZWcgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICBjb25zdCBoYWxmUmFkID0gKHUuY29uZUhhbGZBbmdsZURlZyAqIE1hdGguUEkpIC8gMTgwO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LnJlY3QodGhpcy5sYXlvdXQub3JpZ2luWCwgdGhpcy5sYXlvdXQub3JpZ2luWSwgdGhpcy5sYXlvdXQuYm9hcmRXLCB0aGlzLmxheW91dC5ib2FyZEgpO1xuICAgIGN0eC5jbGlwKCk7XG5cbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh4LCB5KTtcbiAgICBjdHguYXJjKHgsIHksIHJhZGl1cywgY2VudGVyUmFkIC0gaGFsZlJhZCwgY2VudGVyUmFkICsgaGFsZlJhZCk7XG4gICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBmaWxsU3R5bGU7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIGN0eC5zdHJva2VTdHlsZSA9IHN0cm9rZVN0eWxlO1xuICAgIGN0eC5saW5lV2lkdGggPSAxLjQ7XG4gICAgY3R4LnNldExpbmVEYXNoKFs2LCA0XSk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gSW5uZXIgcmFuZ2UgcmFkYXIgYXJjXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoeCwgeSwgcmFkaXVzICogMC41NSwgY2VudGVyUmFkIC0gaGFsZlJhZCwgY2VudGVyUmFkICsgaGFsZlJhZCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gc3Ryb2tlU3R5bGU7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDAuODtcbiAgICBjdHguc2V0TGluZURhc2goWzIsIDRdKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdUcmFpbChjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgdHJhaWw6IEdyaWRDb29yZFtdLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRyYWlsLmxlbmd0aCA8IDIpIHJldHVybjtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9yO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgIGN0eC5zZXRMaW5lRGFzaChbNSwgNV0pO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRyYWlsLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy50aWxlQ2VudGVyKHRyYWlsW2ldLmNvbCwgdHJhaWxbaV0ucm93KTtcbiAgICAgIGlmIChpID09PSAwKSBjdHgubW92ZVRvKHAueCwgcC55KTtcbiAgICAgIGVsc2UgY3R4LmxpbmVUbyhwLngsIHAueSk7XG4gICAgfVxuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdQbGFubmVkT3JkZXIoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHU6IFVuaXQsIHRhcmdldDogR3JpZENvb3JkLCBkZWxheWVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgcDEgPSB0aGlzLnRpbGVDZW50ZXIodS5yZW5kZXJYLCB1LnJlbmRlclkpO1xuICAgIGNvbnN0IHAyID0gdGhpcy50aWxlQ2VudGVyKHRhcmdldC5jb2wsIHRhcmdldC5yb3cpO1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gZGVsYXllZCA/ICcjYTU3MjIwJyA6ICcjMjQ1YzZiJztcbiAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgIGN0eC5zZXRMaW5lRGFzaChkZWxheWVkID8gWzQsIDRdIDogWzgsIDRdKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyhwMS54LCBwMS55KTtcbiAgICBjdHgubGluZVRvKHAyLngsIHAyLnkpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguc2V0TGluZURhc2goW10pO1xuXG4gICAgLy8gQXJyb3doZWFkXG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHAyLnkgLSBwMS55LCBwMi54IC0gcDEueCk7XG4gICAgY29uc3QgaGVhZExlbiA9IDEwO1xuICAgIGN0eC5maWxsU3R5bGUgPSBkZWxheWVkID8gJyNhNTcyMjAnIDogJyMyNDVjNmInO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHAyLngsIHAyLnkpO1xuICAgIGN0eC5saW5lVG8ocDIueCAtIGhlYWRMZW4gKiBNYXRoLmNvcyhhbmdsZSAtIDAuNDUpLCBwMi55IC0gaGVhZExlbiAqIE1hdGguc2luKGFuZ2xlIC0gMC40NSkpO1xuICAgIGN0eC5saW5lVG8ocDIueCAtIGhlYWRMZW4gKiBNYXRoLmNvcyhhbmdsZSArIDAuNDUpLCBwMi55IC0gaGVhZExlbiAqIE1hdGguc2luKGFuZ2xlICsgMC40NSkpO1xuICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdBbGx5VW5pdChjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgc2ltOiBTdGVwcGVTaW11bGF0aW9uLCB1OiBVbml0LCBpc1NlbGVjdGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLnRpbGVDZW50ZXIodS5yZW5kZXJYLCB1LnJlbmRlclkpO1xuICAgIGNvbnN0IHIgPSBNYXRoLm1heCgxMiwgdGhpcy5sYXlvdXQuY2VsbFNpemUgKiAwLjI4KTtcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHNpbS5hbmltVGltZSAqIDUpICogMC4wODtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMjQ1YzZiJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHgsIHksIHIgKiAxLjM4ICogcHVsc2UsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICAvLyBNaW5pbWFsaXN0IGhpc3RvcmljYWwgbWlsaXRhcnkgYmxvY2svc2hpZWxkIGljb25cbiAgICBjdHguZmlsbFN0eWxlID0gdS5zaGVsdGVyZWQgPyAnIzNjNmU0NycgOiAnIzI0NWM2Yic7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyNmZGY4ZWInO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuXG4gICAgaWYgKHUucm9sZSA9PT0gJ3Zhbmd1YXJkJykge1xuICAgICAgLy8gRGlhbW9uZCBzcGVhcmhlYWRcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oeCwgeSAtIHIpO1xuICAgICAgY3R4LmxpbmVUbyh4ICsgciwgeSk7XG4gICAgICBjdHgubGluZVRvKHgsIHkgKyByKTtcbiAgICAgIGN0eC5saW5lVG8oeCAtIHIsIHkpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9IGVsc2UgaWYgKHUucm9sZSA9PT0gJ2NlbnRlcicpIHtcbiAgICAgIC8vIENvbW1hbmQgc3F1YXJlIGJhbm5lclxuICAgICAgY3R4LmZpbGxSZWN0KHggLSByICogMC45LCB5IC0gciAqIDAuOSwgciAqIDEuOCwgciAqIDEuOCk7XG4gICAgICBjdHguc3Ryb2tlUmVjdCh4IC0gciAqIDAuOSwgeSAtIHIgKiAwLjksIHIgKiAxLjgsIHIgKiAxLjgpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBSZWFyIHN1cHBseSBjaXJjbGVcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoeCwgeSwgciAqIDAuOTIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgLy8gUm9sZSBsZXR0ZXJcbiAgICBjdHguZmlsbFN0eWxlID0gJyNmZGY4ZWInO1xuICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDEwLCBNYXRoLnJvdW5kKHIgKiAwLjg1KSl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY29uc3QgZ2x5cGggPSB1LnJvbGUgPT09ICd2YW5ndWFyZCcgPyAnVicgOiB1LnJvbGUgPT09ICdjZW50ZXInID8gJ0hRJyA6ICdSJztcbiAgICBjdHguZmlsbFRleHQoZ2x5cGgsIHgsIHkgKyAwLjUpO1xuXG4gICAgLy8gQ29tcGFjdCBsYWJlbCBwaWxsIGJlbG93IHVuaXRcbiAgICBjdHguZm9udCA9ICc3MDAgMTBweCBTcGFjZU1vbm8sIG1vbm9zcGFjZSc7XG4gICAgY29uc3QgdGFnID0gYCR7dS5uYW1lLnNwbGl0KCcgJylbMF19ICR7dS5zdHJlbmd0aH0lYDtcbiAgICBjb25zdCB0dyA9IGN0eC5tZWFzdXJlVGV4dCh0YWcpLndpZHRoICsgODtcbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ2LCAyMzgsIDIxOSwgMC45KSc7XG4gICAgY3R4LmZpbGxSZWN0KHggLSB0dyAqIDAuNSwgeSArIHIgKyAzLCB0dywgMTQpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnIzJiMjMxOCc7XG4gICAgY3R4LmZpbGxUZXh0KHRhZywgeCwgeSArIHIgKyAxMCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0ludGVsTWFya2VyKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHNpbTogU3RlcHBlU2ltdWxhdGlvbixcbiAgICBtOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlcjsgaGVhZGluZ0RlZzogbnVtYmVyOyBzcG90dGVkRGF5OiBudW1iZXI7IGlzTGl2ZTogYm9vbGVhbjsgaXNEZWNveT86IGJvb2xlYW4gfSxcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLnRpbGVDZW50ZXIobS5jb2wsIG0ucm93KTtcbiAgICBjb25zdCByID0gTWF0aC5tYXgoMTAsIHRoaXMubGF5b3V0LmNlbGxTaXplICogMC4yNSk7XG5cbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5nbG9iYWxBbHBoYSA9IG0uaXNMaXZlID8gMSA6IDAuNzI7XG5cbiAgICAvLyBIZWFkaW5nIHZlY3RvciBhcnJvd1xuICAgIGNvbnN0IHJhZCA9IChtLmhlYWRpbmdEZWcgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICBjb25zdCBheCA9IHggKyBNYXRoLmNvcyhyYWQpICogciAqIDEuOTtcbiAgICBjb25zdCBheSA9IHkgKyBNYXRoLnNpbihyYWQpICogciAqIDEuOTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2E2M2QyZCc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeCwgeSk7XG4gICAgY3R4LmxpbmVUbyhheCwgYXkpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIE1hcmtlciBkaWFtb25kXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeCwgeSAtIHIpO1xuICAgIGN0eC5saW5lVG8oeCArIHIsIHkpO1xuICAgIGN0eC5saW5lVG8oeCwgeSArIHIpO1xuICAgIGN0eC5saW5lVG8oeCAtIHIsIHkpO1xuICAgIGN0eC5jbG9zZVBhdGgoKTtcblxuICAgIGlmIChtLmlzTGl2ZSkge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYTYzZDJkJztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZkZjhlYic7XG4gICAgICBjdHgubGluZVdpZHRoID0gMS44O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ2LCAyMzgsIDIxOSwgMC44OCknO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjYTYzZDJkJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFszLCAyXSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIH1cblxuICAgIGN0eC5maWxsU3R5bGUgPSBtLmlzTGl2ZSA/ICcjZmRmOGViJyA6ICcjYTYzZDJkJztcbiAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCgxMCwgTWF0aC5yb3VuZChyICogMC45KSl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KG0uaXNMaXZlID8gJyEnIDogJz8nLCB4LCB5ICsgMC41KTtcblxuICAgIGNvbnN0IGFnZSA9IHNpbS5kYXkgLSBtLnNwb3R0ZWREYXk7XG4gICAgY29uc3Qgc3ViID0gbS5pc0RlY295ID8gJ0RFQ09ZPycgOiBtLmlzTGl2ZSA/ICdMSVZFJyA6IGAke2FnZX1kIGFnb2A7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDlweCBTcGFjZU1vbm8sIG1vbm9zcGFjZSc7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjOGIyYjFkJztcbiAgICBjdHguZmlsbFRleHQoc3ViLCB4LCB5ICsgciArIDkpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDb3VyaWVyRmxpZ2h0KFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIGNmOiB7IGZyb21Db2w6IG51bWJlcjsgZnJvbVJvdzogbnVtYmVyOyB0b0NvbDogbnVtYmVyOyB0b1JvdzogbnVtYmVyOyBwcm9ncmVzczogbnVtYmVyOyBpbnRlcmNlcHRlZDogYm9vbGVhbiB9LFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBwMSA9IHRoaXMudGlsZUNlbnRlcihjZi5mcm9tQ29sLCBjZi5mcm9tUm93KTtcbiAgICBjb25zdCBwMiA9IHRoaXMudGlsZUNlbnRlcihjZi50b0NvbCwgY2YudG9Sb3cpO1xuICAgIGNvbnN0IGN0cmxYID0gKHAxLnggKyBwMi54KSAqIDAuNTtcbiAgICBjb25zdCBjdHJsWSA9IE1hdGgubWluKHAxLnksIHAyLnkpIC0gMzY7XG5cbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGNmLmludGVyY2VwdGVkID8gJyNhNjNkMmQnIDogJyNhNTcyMjAnO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgIGN0eC5zZXRMaW5lRGFzaChbNCwgNF0pO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHAxLngsIHAxLnkpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKGN0cmxYLCBjdHJsWSwgcDIueCwgcDIueSk7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5zZXRMaW5lRGFzaChbXSk7XG5cbiAgICBjb25zdCB0ID0gY2YuaW50ZXJjZXB0ZWQgPyBNYXRoLm1pbigwLjU1LCBjZi5wcm9ncmVzcykgOiBjZi5wcm9ncmVzcztcbiAgICBjb25zdCBpbnYgPSAxIC0gdDtcbiAgICBjb25zdCBieCA9IGludiAqIGludiAqIHAxLnggKyAyICogaW52ICogdCAqIGN0cmxYICsgdCAqIHQgKiBwMi54O1xuICAgIGNvbnN0IGJ5ID0gaW52ICogaW52ICogcDEueSArIDIgKiBpbnYgKiB0ICogY3RybFkgKyB0ICogdCAqIHAyLnk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gY2YuaW50ZXJjZXB0ZWQgPyAnI2E2M2QyZCcgOiAnIzJiMjMxOCc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoYngsIGJ5LCA1LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3SG92ZXJSZXRpY2xlKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCB0aWxlOiBHcmlkQ29vcmQpOiB2b2lkIHtcbiAgICBjb25zdCB7IG9yaWdpblgsIG9yaWdpblksIGNlbGxTaXplIH0gPSB0aGlzLmxheW91dDtcbiAgICBjb25zdCB4ID0gb3JpZ2luWCArIHRpbGUuY29sICogY2VsbFNpemU7XG4gICAgY29uc3QgeSA9IG9yaWdpblkgKyB0aWxlLnJvdyAqIGNlbGxTaXplO1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNDMsIDM1LCAyNCwgMC43KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgY3R4LnN0cm9rZVJlY3QoeCArIDEsIHkgKyAxLCBjZWxsU2l6ZSAtIDIsIGNlbGxTaXplIC0gMik7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoNDMsIDM1LCAyNCwgMC44NSknO1xuICAgIGN0eC5mb250ID0gJzcwMCAxMHB4IFNwYWNlTW9ubywgbW9ub3NwYWNlJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAndG9wJztcbiAgICBjdHguZmlsbFRleHQoY29vcmRUb0xhYmVsKHRpbGUuY29sLCB0aWxlLnJvdyksIHggKyA0LCB5ICsgMyk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1dlYXRoZXJPdmVybGF5KGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBzaW06IFN0ZXBwZVNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICBpZiAoc2ltLndlYXRoZXIgPT09ICdjbGVhcicpIHJldHVybjtcbiAgICBjb25zdCB7IG9yaWdpblgsIG9yaWdpblksIGJvYXJkVywgYm9hcmRIIH0gPSB0aGlzLmxheW91dDtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgucmVjdChvcmlnaW5YLCBvcmlnaW5ZLCBib2FyZFcsIGJvYXJkSCk7XG4gICAgY3R4LmNsaXAoKTtcblxuICAgIGlmIChzaW0ud2VhdGhlciA9PT0gJ3N0b3JtJykge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDQ4LCA1OCwgNjYsIDAuMTYpJztcbiAgICAgIGN0eC5maWxsUmVjdChvcmlnaW5YLCBvcmlnaW5ZLCBib2FyZFcsIGJvYXJkSCk7XG4gICAgfVxuXG4gICAgY29uc3QgY291bnQgPSBzaW0ud2VhdGhlciA9PT0gJ3N0b3JtJyA/IDM4IDogMTQ7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gc2ltLndlYXRoZXIgPT09ICdzdG9ybScgPyAncmdiYSg2NSwgODIsIDk2LCAwLjQyKScgOiAncmdiYSgxMzAsIDExNCwgODYsIDAuMjgpJztcbiAgICBjdHgubGluZVdpZHRoID0gc2ltLndlYXRoZXIgPT09ICdzdG9ybScgPyAxLjUgOiAxO1xuICAgIGNvbnN0IHNwZWVkID0gc2ltLndlYXRoZXIgPT09ICdzdG9ybScgPyAxODAgOiA3NTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgcnggPSAoKGkgKiA5NyArIHNpbS5hbmltVGltZSAqIHNwZWVkKSAlIChib2FyZFcgKyA2MCkpIC0gMzA7XG4gICAgICBjb25zdCByeSA9ICgoaSAqIDUzICsgc2ltLmFuaW1UaW1lICogc3BlZWQgKiAwLjQ1KSAlIChib2FyZEggKyA0MCkpIC0gMjA7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKG9yaWdpblggKyByeCwgb3JpZ2luWSArIHJ5KTtcbiAgICAgIGN0eC5saW5lVG8ob3JpZ2luWCArIHJ4ICsgMjIsIG9yaWdpblkgKyByeSArIDExKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NvbXBhc3NSb3NlKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKTogdm9pZCB7XG4gICAgY29uc3QgY3ggPSB0aGlzLmxheW91dC5vcmlnaW5YICsgMjQ7XG4gICAgY29uc3QgY3kgPSB0aGlzLmxheW91dC5vcmlnaW5ZICsgMjQ7XG4gICAgaWYgKHRoaXMubGF5b3V0LmNlbGxTaXplIDwgMzQpIHJldHVybjtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDYyLCA0NiwgMjgsIDAuNTUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMS4yO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGN4LCBjeSwgMTMsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oY3gsIGN5IC0gMTUpO1xuICAgIGN0eC5saW5lVG8oY3gsIGN5ICsgMTUpO1xuICAgIGN0eC5tb3ZlVG8oY3ggLSAxNSwgY3kpO1xuICAgIGN0eC5saW5lVG8oY3ggKyAxNSwgY3kpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMyYjIzMTgnO1xuICAgIGN0eC5mb250ID0gJzcwMCA5cHggU3BhY2VNb25vLCBtb25vc3BhY2UnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KCdOJywgY3gsIGN5IC0gMTkpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBDT0xfTEFCRUxTLFxuICBHUklEX0NPTFMsXG4gIEdSSURfUk9XUyxcbiAgY29vcmRUb0xhYmVsLFxuICBnZXRUZXJyYWluLFxuICBncmlkRGlzdCxcbiAgdGVycmFpbk1vdmVDb3N0LFxufSBmcm9tICcuL21hcERhdGEnO1xuaW1wb3J0IHR5cGUge1xuICBDb3VyaWVyRmxpZ2h0LFxuICBHYW1lU25hcHNob3QsXG4gIEdyaWRDb29yZCxcbiAgSW50ZWxNYXJrZXIsXG4gIE9yZGVyVHlwZSxcbiAgUXVldWVkT3JkZXIsXG4gIFNpbUxvZ0VudHJ5LFxuICBVbml0LFxuICBXZWF0aGVyVHlwZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFdFQVRIRVJfU0NIRURVTEU6IFdlYXRoZXJUeXBlW10gPSBbXG4gICdjbGVhcicsXG4gICdjbGVhcicsXG4gICd3aW5kJyxcbiAgJ3N0b3JtJyxcbiAgJ2NsZWFyJyxcbiAgJ3dpbmQnLFxuICAnY2xlYXInLFxuICAnc3Rvcm0nLFxuICAnd2luZCcsXG4gICdjbGVhcicsXG4gICdjbGVhcicsXG5dO1xuXG5mdW5jdGlvbiBhbmdsZUJldHdlZW5EZWcoZnJvbUNvbDogbnVtYmVyLCBmcm9tUm93OiBudW1iZXIsIHRvQ29sOiBudW1iZXIsIHRvUm93OiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCByYWQgPSBNYXRoLmF0YW4yKHRvUm93IC0gZnJvbVJvdywgdG9Db2wgLSBmcm9tQ29sKTtcbiAgcmV0dXJuICgocmFkICogMTgwKSAvIE1hdGguUEkgKyAzNjApICUgMzYwO1xufVxuXG5mdW5jdGlvbiBhbmdsZURpZmZEZWcoYTogbnVtYmVyLCBiOiBudW1iZXIpOiBudW1iZXIge1xuICBsZXQgZCA9ICgoYSAtIGIgKyA1NDApICUgMzYwKSAtIDE4MDtcbiAgaWYgKGQgPCAtMTgwKSBkICs9IDM2MDtcbiAgcmV0dXJuIE1hdGguYWJzKGQpO1xufVxuXG5leHBvcnQgY2xhc3MgU3RlcHBlU2ltdWxhdGlvbiB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIGRheSA9IDE7XG4gIHB1YmxpYyByZWFkb25seSBtYXhEYXlzID0gMTA7XG4gIHB1YmxpYyBjb2hlc2lvbiA9IDEwMDtcbiAgcHVibGljIGxvd0NvaGVzaW9uU3RyZWFrID0gMDtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGhpZ2hTY29yZSA9IDA7XG4gIHB1YmxpYyBpbnRlbENvdW50ID0gMDtcbiAgcHVibGljIHZlcmlmaWVkU2lnaHRpbmdzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHB1YmxpYyBjb3VyaWVyc0RlbGl2ZXJlZCA9IDA7XG4gIHB1YmxpYyBjb3VyaWVyc0ludGVyY2VwdGVkID0gMDtcbiAgcHVibGljIHdlYXRoZXI6IFdlYXRoZXJUeXBlID0gJ2NsZWFyJztcbiAgcHVibGljIG5leHRXZWF0aGVyOiBXZWF0aGVyVHlwZSA9ICdjbGVhcic7XG4gIHB1YmxpYyBvdXRjb21lOiAnbm9uZScgfCAndmljdG9yeScgfCAnZGVmZWF0JyA9ICdub25lJztcbiAgcHVibGljIG91dGNvbWVSZWFzb24gPSAnJztcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuXG4gIHB1YmxpYyB1bml0czogVW5pdFtdID0gW107XG4gIHB1YmxpYyBzZWxlY3RlZFVuaXRJZCA9ICd2YW5ndWFyZCc7XG4gIHB1YmxpYyBpbnRlbE1hcmtlcnM6IEludGVsTWFya2VyW10gPSBbXTtcbiAgcHVibGljIGNvdXJpZXJGbGlnaHRzOiBDb3VyaWVyRmxpZ2h0W10gPSBbXTtcbiAgcHVibGljIGxvZ3M6IFNpbUxvZ0VudHJ5W10gPSBbXTtcbiAgcHVibGljIHNlZW5Db25jZXB0cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwdWJsaWMgY29uY2VwdFF1ZXVlOiBzdHJpbmdbXSA9IFtdO1xuXG4gIHB1YmxpYyBhbmltVGltZSA9IDA7XG4gIHB1YmxpYyBvbkNvbmNlcHRUcmlnZ2VyZWQ/OiAoY29uY2VwdElkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIHB1YmxpYyBvblNmeD86IChzZnhLZXk6IHN0cmluZykgPT4gdm9pZDtcbiAgcHVibGljIG9uU3RhdGVDaGFuZ2VkPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIHJuZ1N0YXRlID0gMTIyMztcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlc2V0Q2FtcGFpZ24oZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1N0YXRlIC8gMHhmZmZmZmZmZjtcbiAgfVxuXG4gIHB1YmxpYyByZXNldENhbXBhaWduKHN0YXJ0UGxheWluZyA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLnJuZ1N0YXRlID0gMTIyMyArIE1hdGguZmxvb3IodGhpcy5hbmltVGltZSAqIDEwKTtcbiAgICB0aGlzLnNjcmVlbiA9IHN0YXJ0UGxheWluZyA/ICdwbGF5aW5nJyA6ICd0aXRsZSc7XG4gICAgdGhpcy5kYXkgPSAxO1xuICAgIHRoaXMuY29oZXNpb24gPSAxMDA7XG4gICAgdGhpcy5sb3dDb2hlc2lvblN0cmVhayA9IDA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5pbnRlbENvdW50ID0gMDtcbiAgICB0aGlzLnZlcmlmaWVkU2lnaHRpbmdzLmNsZWFyKCk7XG4gICAgdGhpcy5jb3VyaWVyc0RlbGl2ZXJlZCA9IDA7XG4gICAgdGhpcy5jb3VyaWVyc0ludGVyY2VwdGVkID0gMDtcbiAgICB0aGlzLndlYXRoZXIgPSBXRUFUSEVSX1NDSEVEVUxFWzBdO1xuICAgIHRoaXMubmV4dFdlYXRoZXIgPSBXRUFUSEVSX1NDSEVEVUxFWzFdO1xuICAgIHRoaXMub3V0Y29tZSA9ICdub25lJztcbiAgICB0aGlzLm91dGNvbWVSZWFzb24gPSAnJztcbiAgICB0aGlzLnNlbGVjdGVkVW5pdElkID0gJ3Zhbmd1YXJkJztcbiAgICB0aGlzLmludGVsTWFya2VycyA9IFtdO1xuICAgIHRoaXMuY291cmllckZsaWdodHMgPSBbXTtcbiAgICB0aGlzLmNvbmNlcHRRdWV1ZSA9IFtdO1xuXG4gICAgdGhpcy51bml0cyA9IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd2YW5ndWFyZCcsXG4gICAgICAgIG5hbWU6ICdWYW5ndWFyZCcsXG4gICAgICAgIHNpZGU6ICdhbGx5JyxcbiAgICAgICAgcm9sZTogJ3Zhbmd1YXJkJyxcbiAgICAgICAgY29sOiAyLFxuICAgICAgICByb3c6IDMsXG4gICAgICAgIHJlbmRlclg6IDIsXG4gICAgICAgIHJlbmRlclk6IDMsXG4gICAgICAgIGZhY2luZ0RlZzogMCxcbiAgICAgICAgY29uZUhhbGZBbmdsZURlZzogMzgsXG4gICAgICAgIGJhc2VTaWdodFJhbmdlOiAzLjEsXG4gICAgICAgIG1heE1vdmU6IDIsXG4gICAgICAgIHN0cmVuZ3RoOiAxMDAsXG4gICAgICAgIHN1cHBseTogMTAwLFxuICAgICAgICBzaGVsdGVyZWQ6IGZhbHNlLFxuICAgICAgICB0cmFpbDogW3sgY29sOiAxLCByb3c6IDMgfSwgeyBjb2w6IDIsIHJvdzogMyB9XSxcbiAgICAgICAgcGxhbm5lZE9yZGVyOiBudWxsLFxuICAgICAgICBwZW5kaW5nT3JkZXJzOiBbXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2VudGVyJyxcbiAgICAgICAgbmFtZTogJ0NlbnRlciBIUScsXG4gICAgICAgIHNpZGU6ICdhbGx5JyxcbiAgICAgICAgcm9sZTogJ2NlbnRlcicsXG4gICAgICAgIGNvbDogMSxcbiAgICAgICAgcm93OiA0LFxuICAgICAgICByZW5kZXJYOiAxLFxuICAgICAgICByZW5kZXJZOiA0LFxuICAgICAgICBmYWNpbmdEZWc6IDM1MCxcbiAgICAgICAgY29uZUhhbGZBbmdsZURlZzogNDQsXG4gICAgICAgIGJhc2VTaWdodFJhbmdlOiAyLjgsXG4gICAgICAgIG1heE1vdmU6IDEuNSxcbiAgICAgICAgc3RyZW5ndGg6IDEwMCxcbiAgICAgICAgc3VwcGx5OiAxMDAsXG4gICAgICAgIHNoZWx0ZXJlZDogZmFsc2UsXG4gICAgICAgIHRyYWlsOiBbeyBjb2w6IDAsIHJvdzogNCB9LCB7IGNvbDogMSwgcm93OiA0IH1dLFxuICAgICAgICBwbGFubmVkT3JkZXI6IG51bGwsXG4gICAgICAgIHBlbmRpbmdPcmRlcnM6IFtdLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWFyJyxcbiAgICAgICAgbmFtZTogJ1JlYXIgR3VhcmQnLFxuICAgICAgICBzaWRlOiAnYWxseScsXG4gICAgICAgIHJvbGU6ICdyZWFyJyxcbiAgICAgICAgY29sOiAwLFxuICAgICAgICByb3c6IDUsXG4gICAgICAgIHJlbmRlclg6IDAsXG4gICAgICAgIHJlbmRlclk6IDUsXG4gICAgICAgIGZhY2luZ0RlZzogMzQ1LFxuICAgICAgICBjb25lSGFsZkFuZ2xlRGVnOiA0MCxcbiAgICAgICAgYmFzZVNpZ2h0UmFuZ2U6IDIuNSxcbiAgICAgICAgbWF4TW92ZTogMS41LFxuICAgICAgICBzdHJlbmd0aDogMTAwLFxuICAgICAgICBzdXBwbHk6IDEwMCxcbiAgICAgICAgc2hlbHRlcmVkOiBmYWxzZSxcbiAgICAgICAgdHJhaWw6IFt7IGNvbDogMCwgcm93OiA1IH1dLFxuICAgICAgICBwbGFubmVkT3JkZXI6IG51bGwsXG4gICAgICAgIHBlbmRpbmdPcmRlcnM6IFtdLFxuICAgICAgfSxcbiAgICAgIC8vIEVuZW15IHN0ZXBwZSBzY291dCBzY3JlZW4gdW5pdHNcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdlX25vcnRoJyxcbiAgICAgICAgbmFtZTogJ05vcnRoIFNjb3V0IFNjcmVlbicsXG4gICAgICAgIHNpZGU6ICdlbmVteScsXG4gICAgICAgIHJvbGU6ICdub3J0aF9zY3JlZW4nLFxuICAgICAgICBjb2w6IDUsXG4gICAgICAgIHJvdzogMSxcbiAgICAgICAgcmVuZGVyWDogNSxcbiAgICAgICAgcmVuZGVyWTogMSxcbiAgICAgICAgZmFjaW5nRGVnOiAxOTUsXG4gICAgICAgIGNvbmVIYWxmQW5nbGVEZWc6IDQwLFxuICAgICAgICBiYXNlU2lnaHRSYW5nZTogMy4wLFxuICAgICAgICBtYXhNb3ZlOiAyLFxuICAgICAgICBzdHJlbmd0aDogODUsXG4gICAgICAgIHN1cHBseTogMTAwLFxuICAgICAgICBzaGVsdGVyZWQ6IGZhbHNlLFxuICAgICAgICB0cmFpbDogW3sgY29sOiA2LCByb3c6IDEgfSwgeyBjb2w6IDUsIHJvdzogMSB9XSxcbiAgICAgICAgcGxhbm5lZE9yZGVyOiBudWxsLFxuICAgICAgICBwZW5kaW5nT3JkZXJzOiBbXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZV9sdXJlJyxcbiAgICAgICAgbmFtZTogJ0NlbnRyYWwgTHVyZSBTY3JlZW4nLFxuICAgICAgICBzaWRlOiAnZW5lbXknLFxuICAgICAgICByb2xlOiAnY2VudGVyX2x1cmUnLFxuICAgICAgICBjb2w6IDUsXG4gICAgICAgIHJvdzogMyxcbiAgICAgICAgcmVuZGVyWDogNSxcbiAgICAgICAgcmVuZGVyWTogMyxcbiAgICAgICAgZmFjaW5nRGVnOiAxODAsXG4gICAgICAgIGNvbmVIYWxmQW5nbGVEZWc6IDM4LFxuICAgICAgICBiYXNlU2lnaHRSYW5nZTogMy4xLFxuICAgICAgICBtYXhNb3ZlOiAyLFxuICAgICAgICBzdHJlbmd0aDogOTAsXG4gICAgICAgIHN1cHBseTogMTAwLFxuICAgICAgICBzaGVsdGVyZWQ6IGZhbHNlLFxuICAgICAgICB0cmFpbDogW3sgY29sOiA2LCByb3c6IDMgfSwgeyBjb2w6IDUsIHJvdzogMyB9XSxcbiAgICAgICAgcGxhbm5lZE9yZGVyOiBudWxsLFxuICAgICAgICBwZW5kaW5nT3JkZXJzOiBbXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZV9zb3V0aCcsXG4gICAgICAgIG5hbWU6ICdTb3V0aCBGbGFuayBTY291dHMnLFxuICAgICAgICBzaWRlOiAnZW5lbXknLFxuICAgICAgICByb2xlOiAnc291dGhfZmxhbmsnLFxuICAgICAgICBjb2w6IDYsXG4gICAgICAgIHJvdzogNixcbiAgICAgICAgcmVuZGVyWDogNixcbiAgICAgICAgcmVuZGVyWTogNixcbiAgICAgICAgZmFjaW5nRGVnOiAxNjUsXG4gICAgICAgIGNvbmVIYWxmQW5nbGVEZWc6IDQwLFxuICAgICAgICBiYXNlU2lnaHRSYW5nZTogMy4wLFxuICAgICAgICBtYXhNb3ZlOiAyLFxuICAgICAgICBzdHJlbmd0aDogODUsXG4gICAgICAgIHN1cHBseTogMTAwLFxuICAgICAgICBzaGVsdGVyZWQ6IGZhbHNlLFxuICAgICAgICB0cmFpbDogW3sgY29sOiA3LCByb3c6IDYgfSwgeyBjb2w6IDYsIHJvdzogNiB9XSxcbiAgICAgICAgcGxhbm5lZE9yZGVyOiBudWxsLFxuICAgICAgICBwZW5kaW5nT3JkZXJzOiBbXSxcbiAgICAgIH0sXG4gICAgXTtcblxuICAgIHRoaXMubG9ncyA9IFtcbiAgICAgIHtcbiAgICAgICAgZGF5OiAxLFxuICAgICAgICB0ZXh0OiAnRGF5IDE6IENvYWxpdGlvbiBkZXBsb3llZCB3ZXN0IG9mIHRoZSBTdGVwcGUgUml2ZXIuIFBsb3Qgb3JkZXJzIGFuZCB3YXRjaCBmb3Igc2NvdXQgc2NyZWVucy4nLFxuICAgICAgICB0b25lOiAnaW5mbycsXG4gICAgICB9LFxuICAgIF07XG5cbiAgICB0aGlzLnJlZnJlc2hJbnRlbChmYWxzZSk7XG4gICAgdGhpcy5yZWNhbGN1bGF0ZUNvaGVzaW9uKCk7XG4gICAgdGhpcy5vblN0YXRlQ2hhbmdlZD8uKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0VW5pdChpZDogc3RyaW5nKTogVW5pdCB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMudW5pdHMuZmluZCgodSkgPT4gdS5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHVibGljIGdldEFsbGllcygpOiBVbml0W10ge1xuICAgIHJldHVybiB0aGlzLnVuaXRzLmZpbHRlcigodSkgPT4gdS5zaWRlID09PSAnYWxseScpO1xuICB9XG5cbiAgcHVibGljIGdldEVuZW1pZXMoKTogVW5pdFtdIHtcbiAgICByZXR1cm4gdGhpcy51bml0cy5maWx0ZXIoKHUpID0+IHUuc2lkZSA9PT0gJ2VuZW15JyAmJiB1LnN0cmVuZ3RoID4gMCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2VudGVySFEoKTogVW5pdCB7XG4gICAgcmV0dXJuIHRoaXMudW5pdHMuZmluZCgodSkgPT4gdS5pZCA9PT0gJ2NlbnRlcicpITtcbiAgfVxuXG4gIHB1YmxpYyBnZXRVbml0U2lnaHRSYW5nZSh1OiBVbml0KTogbnVtYmVyIHtcbiAgICBsZXQgcmFuZ2UgPSB1LmJhc2VTaWdodFJhbmdlO1xuICAgIGNvbnN0IHQgPSBnZXRUZXJyYWluKHUuY29sLCB1LnJvdyk7XG4gICAgaWYgKHQgPT09ICdyaWRnZScpIHJhbmdlICs9IDEuNTtcbiAgICBpZiAodS5zaGVsdGVyZWQpIHJhbmdlIC09IDAuNjtcbiAgICBpZiAodGhpcy53ZWF0aGVyID09PSAnd2luZCcpIHJhbmdlIC09IDAuMjU7XG4gICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ3N0b3JtJykgcmFuZ2UgLT0gMS4xNTtcbiAgICByZXR1cm4gTWF0aC5tYXgoMS4yLCByYW5nZSk7XG4gIH1cblxuICBwdWJsaWMgaXNUaWxlSW5Vbml0Q29uZShvYnNlcnZlcjogVW5pdCwgdGFyZ2V0Q29sOiBudW1iZXIsIHRhcmdldFJvdzogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QodGFyZ2V0Q29sIC0gb2JzZXJ2ZXIuY29sLCB0YXJnZXRSb3cgLSBvYnNlcnZlci5yb3cpO1xuICAgIGNvbnN0IHNpZ2h0ID0gdGhpcy5nZXRVbml0U2lnaHRSYW5nZShvYnNlcnZlcik7XG4gICAgaWYgKGRpc3QgPiBzaWdodCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChkaXN0IDw9IDEuMTUpIHJldHVybiB0cnVlOyAvLyBjbG9zZSBwcm94aW1pdHkgYXdhcmVuZXNzXG4gICAgY29uc3QgYmVhcmluZyA9IGFuZ2xlQmV0d2VlbkRlZyhvYnNlcnZlci5jb2wsIG9ic2VydmVyLnJvdywgdGFyZ2V0Q29sLCB0YXJnZXRSb3cpO1xuICAgIHJldHVybiBhbmdsZURpZmZEZWcoYmVhcmluZywgb2JzZXJ2ZXIuZmFjaW5nRGVnKSA8PSBvYnNlcnZlci5jb25lSGFsZkFuZ2xlRGVnO1xuICB9XG5cbiAgcHVibGljIGdldENvbW1MYWdEYXlzKHU6IFVuaXQpOiBudW1iZXIge1xuICAgIGlmICh1LnNpZGUgIT09ICdhbGx5JyB8fCB1LmlkID09PSAnY2VudGVyJykgcmV0dXJuIDA7XG4gICAgY29uc3QgaHEgPSB0aGlzLmdldENlbnRlckhRKCk7XG4gICAgY29uc3QgZCA9IGdyaWREaXN0KHUsIGhxKTtcbiAgICBpZiAoZCA8PSAyLjY1KSByZXR1cm4gMDtcbiAgICBpZiAoZCA8PSA0LjYpIHJldHVybiAxO1xuICAgIHJldHVybiAyO1xuICB9XG5cbiAgcHVibGljIGdldFJlYWNoYWJsZVRpbGVzKHU6IFVuaXQpOiBHcmlkQ29vcmRbXSB7XG4gICAgY29uc3QgdGlsZXM6IEdyaWRDb29yZFtdID0gW107XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBpZiAoYyA9PT0gdS5jb2wgJiYgciA9PT0gdS5yb3cpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChjIC0gdS5jb2wsIHIgLSB1LnJvdyk7XG4gICAgICAgIGNvbnN0IGNvc3QgPSB0ZXJyYWluTW92ZUNvc3QoZ2V0VGVycmFpbihjLCByKSk7XG4gICAgICAgIC8vIEFsbG93IG1vdmluZyB0byBhZGphY2VudCByaXZlciB0aWxlIGV2ZW4gaWYgY29zdCA+IG1heE1vdmVcbiAgICAgICAgY29uc3QgcmVhY2hhYmxlID0gZGlzdCA8PSB1Lm1heE1vdmUgKyAwLjE1ICYmIChkaXN0IDw9IDEuNDUgfHwgY29zdCA8PSB1Lm1heE1vdmUpO1xuICAgICAgICBpZiAoIXJlYWNoYWJsZSkgY29udGludWU7XG4gICAgICAgIC8vIEF2b2lkIHN0YWNraW5nIHR3byBhbGxpZXMgb24gc2FtZSB0aWxlXG4gICAgICAgIGNvbnN0IG9jY3VwaWVkID0gdGhpcy5nZXRBbGxpZXMoKS5zb21lKChvdGhlcikgPT4gb3RoZXIuaWQgIT09IHUuaWQgJiYgb3RoZXIuY29sID09PSBjICYmIG90aGVyLnJvdyA9PT0gcik7XG4gICAgICAgIGlmICghb2NjdXBpZWQpIHRpbGVzLnB1c2goeyBjb2w6IGMsIHJvdzogciB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHRpbGVzO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDb25jZXB0KGNvbmNlcHRJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VlbkNvbmNlcHRzLmhhcyhjb25jZXB0SWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKGNvbmNlcHRJZCk7XG4gICAgdGhpcy5jb25jZXB0UXVldWUucHVzaChjb25jZXB0SWQpO1xuICAgIHRoaXMub25Db25jZXB0VHJpZ2dlcmVkPy4oY29uY2VwdElkKTtcbiAgfVxuXG4gIHB1YmxpYyByb3RhdGVVbml0Q29uZSh1bml0SWQ6IHN0cmluZywgdGFyZ2V0Q29sOiBudW1iZXIsIHRhcmdldFJvdzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdSA9IHRoaXMuZ2V0VW5pdCh1bml0SWQpO1xuICAgIGlmICghdSB8fCB1LnNpZGUgIT09ICdhbGx5JykgcmV0dXJuO1xuICAgIGlmICh0YXJnZXRDb2wgPT09IHUuY29sICYmIHRhcmdldFJvdyA9PT0gdS5yb3cpIHJldHVybjtcbiAgICB1LmZhY2luZ0RlZyA9IGFuZ2xlQmV0d2VlbkRlZyh1LmNvbCwgdS5yb3csIHRhcmdldENvbCwgdGFyZ2V0Um93KTtcbiAgICB0aGlzLnJlZnJlc2hJbnRlbCh0cnVlKTtcbiAgICB0aGlzLm9uU2Z4Py4oJ3Bsb3QnKTtcbiAgICB0aGlzLmFkZExvZyhgJHt1Lm5hbWV9IG9yaWVudGVkIHNpZ2h0IGFyYyB0b3dhcmQgJHtjb29yZFRvTGFiZWwodGFyZ2V0Q29sLCB0YXJnZXRSb3cpfS5gLCAnaW5mbycpO1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQ/LigpO1xuICB9XG5cbiAgcHVibGljIHBsb3RPcmRlcih1bml0SWQ6IHN0cmluZywgdHlwZTogT3JkZXJUeXBlLCB0YXJnZXQ/OiBHcmlkQ29vcmQpOiBib29sZWFuIHtcbiAgICBjb25zdCB1ID0gdGhpcy5nZXRVbml0KHVuaXRJZCk7XG4gICAgaWYgKCF1IHx8IHUuc2lkZSAhPT0gJ2FsbHknIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0eXBlID09PSAnbWFyY2gnICYmIHRhcmdldCkge1xuICAgICAgY29uc3QgcmVhY2hhYmxlID0gdGhpcy5nZXRSZWFjaGFibGVUaWxlcyh1KS5zb21lKCh0KSA9PiB0LmNvbCA9PT0gdGFyZ2V0LmNvbCAmJiB0LnJvdyA9PT0gdGFyZ2V0LnJvdyk7XG4gICAgICBpZiAoIXJlYWNoYWJsZSkgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IGxhZyA9IHRoaXMuZ2V0Q29tbUxhZ0RheXModSk7XG4gICAgY29uc3Qgb3JkZXI6IFF1ZXVlZE9yZGVyID0ge1xuICAgICAgdHlwZSxcbiAgICAgIHRhcmdldCxcbiAgICAgIGRlbGl2ZXJPbkRheTogdGhpcy5kYXkgKyBsYWcsXG4gICAgfTtcblxuICAgIGlmIChsYWcgPT09IDApIHtcbiAgICAgIHUucGxhbm5lZE9yZGVyID0gb3JkZXI7XG4gICAgICB0aGlzLmFkZExvZyh0aGlzLmRlc2NyaWJlT3JkZXIodSwgb3JkZXIsIDApLCAnaW5mbycpO1xuICAgIH0gZWxzZSB7XG4gICAgICB1LnBlbmRpbmdPcmRlcnMgPSBbb3JkZXJdO1xuICAgICAgdS5wbGFubmVkT3JkZXIgPSBvcmRlcjtcbiAgICAgIHRoaXMuYWRkTG9nKGAke3UubmFtZX0gaXMgJHtsYWd9ZCBmcm9tIEhRIFx1MjAxNCBvcmRlciBkZWxheWVkIHVudGlsIERheSAke29yZGVyLmRlbGl2ZXJPbkRheX0uYCwgJ3dhcm4nKTtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2NvbW1fbGFnJyk7XG4gICAgfVxuXG4gICAgdGhpcy5vblNmeD8uKCdwbG90Jyk7XG4gICAgdGhpcy5vblN0YXRlQ2hhbmdlZD8uKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hDb3VyaWVyKHVuaXRJZDogc3RyaW5nKTogeyBzZW50OiBib29sZWFuOyBpbnRlcmNlcHRlZDogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGNvbnN0IHUgPSB0aGlzLmdldFVuaXQodW5pdElkKTtcbiAgICBpZiAoIXUgfHwgdS5zaWRlICE9PSAnYWxseScgfHwgdS5pZCA9PT0gJ2NlbnRlcicpIHtcbiAgICAgIHJldHVybiB7IHNlbnQ6IGZhbHNlLCBpbnRlcmNlcHRlZDogZmFsc2UsIG1lc3NhZ2U6ICdTZWxlY3QgVmFuZ3VhcmQgb3IgUmVhciBHdWFyZCB0byBkaXNwYXRjaCBhIGNvdXJpZXIuJyB9O1xuICAgIH1cbiAgICBjb25zdCBocSA9IHRoaXMuZ2V0Q2VudGVySFEoKTtcbiAgICBjb25zdCBsYWcgPSB0aGlzLmdldENvbW1MYWdEYXlzKHUpO1xuICAgIGlmIChsYWcgPT09IDAgJiYgdS5wZW5kaW5nT3JkZXJzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuIHsgc2VudDogZmFsc2UsIGludGVyY2VwdGVkOiBmYWxzZSwgbWVzc2FnZTogYCR7dS5uYW1lfSBhbHJlYWR5IGhhcyBpbnN0YW50IDBkIGNvbW11bmljYXRpb24gd2l0aCBIUS5gIH07XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgcGF0aCBmcm9tIEhRIHRvIHVuaXQgY3Jvc3NlcyBhbnkgYWN0aXZlIGVuZW15IHZpc2liaWxpdHkgY29uZVxuICAgIGNvbnN0IHN0ZXBzID0gODtcbiAgICBsZXQgZXhwb3NlZFN0ZXBzID0gMDtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBpIC8gc3RlcHM7XG4gICAgICBjb25zdCBzeCA9IGhxLmNvbCArICh1LmNvbCAtIGhxLmNvbCkgKiB0O1xuICAgICAgY29uc3Qgc3kgPSBocS5yb3cgKyAodS5yb3cgLSBocS5yb3cpICogdDtcbiAgICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmdldEVuZW1pZXMoKSkge1xuICAgICAgICBpZiAodGhpcy5pc1RpbGVJblVuaXRDb25lKGUsIHN4LCBzeSkpIHtcbiAgICAgICAgICBleHBvc2VkU3RlcHMrKztcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGludGVyY2VwdENoYW5jZSA9IGV4cG9zZWRTdGVwcyA+IDAgPyBNYXRoLm1pbigwLjc1LCAwLjI1ICsgZXhwb3NlZFN0ZXBzICogMC4xMikgOiAwLjA1O1xuICAgIGNvbnN0IGludGVyY2VwdGVkID0gdGhpcy5yYW5kKCkgPCBpbnRlcmNlcHRDaGFuY2U7XG5cbiAgICB0aGlzLmNvdXJpZXJGbGlnaHRzLnB1c2goe1xuICAgICAgaWQ6IGBjXyR7dGhpcy5kYXl9XyR7TWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDk5OTkpfWAsXG4gICAgICBmcm9tQ29sOiBocS5jb2wsXG4gICAgICBmcm9tUm93OiBocS5yb3csXG4gICAgICB0b0NvbDogdS5jb2wsXG4gICAgICB0b1JvdzogdS5yb3csXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIGludGVyY2VwdGVkLFxuICAgICAga2luZDogJ3BpZ2VvbicsXG4gICAgfSk7XG5cbiAgICBpZiAoaW50ZXJjZXB0ZWQpIHtcbiAgICAgIHRoaXMuY291cmllcnNJbnRlcmNlcHRlZCsrO1xuICAgICAgdGhpcy5vblNmeD8uKCdpbnRlcmNlcHQnKTtcbiAgICAgIC8vIE1pc2RpcmVjdGlvbiB0YWN0aWM6IHNwYXduIGEgZmFsc2UgZGVjb3kgaW50ZWwgbWFya2VyIG5vcnRoZWFzdCB0byB0ZW1wdCBWYW5ndWFyZFxuICAgICAgY29uc3QgZGVjb3lDb2wgPSBNYXRoLm1pbihHUklEX0NPTFMgLSAxLCBNYXRoLm1heCg0LCB1LmNvbCArIDIpKTtcbiAgICAgIGNvbnN0IGRlY295Um93ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oR1JJRF9ST1dTIC0gMSwgdS5yb3cgLSAxKSk7XG4gICAgICB0aGlzLmludGVsTWFya2Vycy5wdXNoKHtcbiAgICAgICAgZW5lbXlJZDogYGRlY295XyR7dGhpcy5kYXl9YCxcbiAgICAgICAgbGFiZWw6ICdEZWNveSBUcmFjaz8nLFxuICAgICAgICBjb2w6IGRlY295Q29sLFxuICAgICAgICByb3c6IGRlY295Um93LFxuICAgICAgICBoZWFkaW5nRGVnOiAyMCxcbiAgICAgICAgc3BvdHRlZERheTogdGhpcy5kYXksXG4gICAgICAgIGlzTGl2ZTogZmFsc2UsXG4gICAgICAgIGlzRGVjb3k6IHRydWUsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuYWRkTG9nKFxuICAgICAgICBgQ291cmllciB0byAke3UubmFtZX0gd2FzIElOVEVSQ0VQVEVEIG5lYXIgZW5lbXkgc2NvdXRzISBXYXRjaCBmb3IgbWlzZGlyZWN0aW9uLmAsXG4gICAgICAgICdhbGVydCcsXG4gICAgICApO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnY291cmllcl9pbnRlcmNlcHQnKTtcbiAgICAgIHRoaXMub25TdGF0ZUNoYW5nZWQ/LigpO1xuICAgICAgcmV0dXJuIHsgc2VudDogdHJ1ZSwgaW50ZXJjZXB0ZWQ6IHRydWUsIG1lc3NhZ2U6ICdDb3VyaWVyIGludGVyY2VwdGVkISBFbmVteSB0cmlnZ2VyZWQgbWlzZGlyZWN0aW9uLicgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb3VyaWVyc0RlbGl2ZXJlZCsrO1xuICAgICAgdGhpcy5zY29yZSArPSAxNTtcbiAgICAgIGlmICh1LnBsYW5uZWRPcmRlcikge1xuICAgICAgICB1LnBsYW5uZWRPcmRlci5kZWxpdmVyT25EYXkgPSB0aGlzLmRheTtcbiAgICAgICAgdS5wbGFubmVkT3JkZXIudmlhQ291cmllciA9IHRydWU7XG4gICAgICB9XG4gICAgICB1LnBlbmRpbmdPcmRlcnMgPSBbXTtcbiAgICAgIHRoaXMub25TZng/LignY291cmllcicpO1xuICAgICAgdGhpcy5hZGRMb2coYENvdXJpZXIgcGlnZW9uIHJlYWNoZWQgJHt1Lm5hbWV9ISBDb21tdW5pY2F0aW9uIGxhZyBjbGVhcmVkIGZvciB0b2RheS5gLCAnZ29vZCcpO1xuICAgICAgdGhpcy5vblN0YXRlQ2hhbmdlZD8uKCk7XG4gICAgICByZXR1cm4geyBzZW50OiB0cnVlLCBpbnRlcmNlcHRlZDogZmFsc2UsIG1lc3NhZ2U6ICdDb3VyaWVyIGRlbGl2ZXJlZCEgTGFnIGNsZWFyZWQuJyB9O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjYW5Db3VudGVyQXR0YWNrKHU6IFVuaXQpOiBVbml0IHwgbnVsbCB7XG4gICAgaWYgKHUuc2lkZSAhPT0gJ2FsbHknKSByZXR1cm4gbnVsbDtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5nZXRFbmVtaWVzKCkpIHtcbiAgICAgIGlmIChncmlkRGlzdCh1LCBlKSA8PSAxLjg1KSByZXR1cm4gZTtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIGRlc2NyaWJlT3JkZXIodTogVW5pdCwgb3JkZXI6IFF1ZXVlZE9yZGVyLCBsYWc6IG51bWJlcik6IHN0cmluZyB7XG4gICAgY29uc3QgbGFnU3RyID0gbGFnID4gMCA/IGAgKGFycml2ZXMgRGF5ICR7b3JkZXIuZGVsaXZlck9uRGF5fSlgIDogJyc7XG4gICAgc3dpdGNoIChvcmRlci50eXBlKSB7XG4gICAgICBjYXNlICdtYXJjaCc6XG4gICAgICAgIHJldHVybiBgJHt1Lm5hbWV9IHBsb3R0ZWQgbWFyY2ggdG8gJHtvcmRlci50YXJnZXQgPyBjb29yZFRvTGFiZWwob3JkZXIudGFyZ2V0LmNvbCwgb3JkZXIudGFyZ2V0LnJvdykgOiAnPyd9JHtsYWdTdHJ9LmA7XG4gICAgICBjYXNlICdmb3JhZ2UnOlxuICAgICAgICByZXR1cm4gYCR7dS5uYW1lfSBvcmRlcmVkIHRvIEZvcmFnZSBmb3IgcmF0aW9ucyR7bGFnU3RyfS5gO1xuICAgICAgY2FzZSAnc2hlbHRlcic6XG4gICAgICAgIHJldHVybiBgJHt1Lm5hbWV9IG9yZGVyZWQgdG8gVGFrZSBTaGVsdGVyICYgc3RheSBjb25jZWFsZWQke2xhZ1N0cn0uYDtcbiAgICAgIGNhc2UgJ2NvdW50ZXInOlxuICAgICAgICByZXR1cm4gYCR7dS5uYW1lfSBwcmVwYXJlZCBUYWN0aWNhbCBDb3VudGVyLUF0dGFjayR7bGFnU3RyfS5gO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGAke3UubmFtZX0gaG9sZGluZyBwb3NpdGlvbi5gO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlRGF5KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5vblNmeD8uKCdkYXknKTtcblxuICAgIC8vIDEuIEV4ZWN1dGUgYWxsaWVkIG9yZGVycyB0aGF0IGFyZSByZWFkeSBvbiB0aGlzIGRheVxuICAgIGZvciAoY29uc3QgdSBvZiB0aGlzLmdldEFsbGllcygpKSB7XG4gICAgICB1LnNoZWx0ZXJlZCA9IGZhbHNlO1xuICAgICAgY29uc3QgcmVhZHlPcmRlciA9XG4gICAgICAgIHUucGxhbm5lZE9yZGVyICYmIHUucGxhbm5lZE9yZGVyLmRlbGl2ZXJPbkRheSA8PSB0aGlzLmRheSA/IHUucGxhbm5lZE9yZGVyIDogbnVsbDtcblxuICAgICAgaWYgKHJlYWR5T3JkZXIpIHtcbiAgICAgICAgaWYgKHJlYWR5T3JkZXIudHlwZSA9PT0gJ21hcmNoJyAmJiByZWFkeU9yZGVyLnRhcmdldCkge1xuICAgICAgICAgIGNvbnN0IHQgPSBnZXRUZXJyYWluKHJlYWR5T3JkZXIudGFyZ2V0LmNvbCwgcmVhZHlPcmRlci50YXJnZXQucm93KTtcbiAgICAgICAgICB1LmZhY2luZ0RlZyA9IGFuZ2xlQmV0d2VlbkRlZyh1LmNvbCwgdS5yb3csIHJlYWR5T3JkZXIudGFyZ2V0LmNvbCwgcmVhZHlPcmRlci50YXJnZXQucm93KTtcbiAgICAgICAgICB1LmNvbCA9IHJlYWR5T3JkZXIudGFyZ2V0LmNvbDtcbiAgICAgICAgICB1LnJvdyA9IHJlYWR5T3JkZXIudGFyZ2V0LnJvdztcbiAgICAgICAgICB1LnRyYWlsLnB1c2goeyBjb2w6IHUuY29sLCByb3c6IHUucm93IH0pO1xuICAgICAgICAgIGlmICh1LnRyYWlsLmxlbmd0aCA+IDUpIHUudHJhaWwuc2hpZnQoKTtcbiAgICAgICAgICB1LnN1cHBseSA9IE1hdGgubWF4KDAsIHUuc3VwcGx5IC0gKHQgPT09ICdyaXZlcicgPyAxNiA6IDEwKSk7XG4gICAgICAgICAgaWYgKHQgPT09ICdyaWRnZScpIHtcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3JpZGdlX2xvcycpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChyZWFkeU9yZGVyLnR5cGUgPT09ICdmb3JhZ2UnKSB7XG4gICAgICAgICAgY29uc3QgdCA9IGdldFRlcnJhaW4odS5jb2wsIHUucm93KTtcbiAgICAgICAgICBjb25zdCBnYWluID0gdCA9PT0gJ3NoZWx0ZXInID8gMzggOiB0ID09PSAnc3RlcHBlJyA/IDI4IDogMjA7XG4gICAgICAgICAgdS5zdXBwbHkgPSBNYXRoLm1pbigxMDAsIHUuc3VwcGx5ICsgZ2Fpbik7XG4gICAgICAgICAgdGhpcy5vblNmeD8uKCdmb3JhZ2UnKTtcbiAgICAgICAgICB0aGlzLmFkZExvZyhgJHt1Lm5hbWV9IGZvcmFnZWQgKyR7Z2Fpbn0lIHN1cHBsaWVzIGF0ICR7Y29vcmRUb0xhYmVsKHUuY29sLCB1LnJvdyl9LmAsICdnb29kJyk7XG4gICAgICAgIH0gZWxzZSBpZiAocmVhZHlPcmRlci50eXBlID09PSAnc2hlbHRlcicpIHtcbiAgICAgICAgICB1LnNoZWx0ZXJlZCA9IHRydWU7XG4gICAgICAgICAgdS5zdXBwbHkgPSBNYXRoLm1heCgwLCB1LnN1cHBseSAtIDQpO1xuICAgICAgICAgIHRoaXMuYWRkTG9nKGAke3UubmFtZX0gdG9vayBjb25jZWFsZWQgc2hlbHRlciBhdCAke2Nvb3JkVG9MYWJlbCh1LmNvbCwgdS5yb3cpfS5gLCAnaW5mbycpO1xuICAgICAgICB9IGVsc2UgaWYgKHJlYWR5T3JkZXIudHlwZSA9PT0gJ2NvdW50ZXInKSB7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0RW5lbXkgPSB0aGlzLmNhbkNvdW50ZXJBdHRhY2sodSk7XG4gICAgICAgICAgaWYgKHRhcmdldEVuZW15KSB7XG4gICAgICAgICAgICB0YXJnZXRFbmVteS5zdHJlbmd0aCA9IE1hdGgubWF4KDAsIHRhcmdldEVuZW15LnN0cmVuZ3RoIC0gMzUpO1xuICAgICAgICAgICAgLy8gUHVzaCBlbmVteSBiYWNrIGVhc3RcbiAgICAgICAgICAgIHRhcmdldEVuZW15LmNvbCA9IE1hdGgubWluKEdSSURfQ09MUyAtIDEsIHRhcmdldEVuZW15LmNvbCArIDIpO1xuICAgICAgICAgICAgdGFyZ2V0RW5lbXkudHJhaWwucHVzaCh7IGNvbDogdGFyZ2V0RW5lbXkuY29sLCByb3c6IHRhcmdldEVuZW15LnJvdyB9KTtcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gNDA7XG4gICAgICAgICAgICB0aGlzLmludGVsQ291bnQgKz0gMTtcbiAgICAgICAgICAgIHRoaXMuYWRkTG9nKFxuICAgICAgICAgICAgICBgJHt1Lm5hbWV9IGNvdW50ZXItYXR0YWNrZWQgJHt0YXJnZXRFbmVteS5uYW1lfSwgZHJpdmluZyB0aGVtIGJhY2sgdG8gJHtjb29yZFRvTGFiZWwodGFyZ2V0RW5lbXkuY29sLCB0YXJnZXRFbmVteS5yb3cpfSFgLFxuICAgICAgICAgICAgICAnZ29vZCcsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgndGFjdGljYWxfY291bnRlcicpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmFkZExvZyhgJHt1Lm5hbWV9IHN3ZXB0IGZvciBzY291dHMsIGJ1dCBub25lIHdlcmUgd2l0aGluIGNvdW50ZXIgcmFuZ2UuYCwgJ2luZm8nKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdS5zdXBwbHkgPSBNYXRoLm1heCgwLCB1LnN1cHBseSAtIDgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHUucGxhbm5lZE9yZGVyID09PSByZWFkeU9yZGVyKSB7XG4gICAgICAgICAgdS5wbGFubmVkT3JkZXIgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHUucGVuZGluZ09yZGVycyA9IHUucGVuZGluZ09yZGVycy5maWx0ZXIoKG8pID0+IG8gIT09IHJlYWR5T3JkZXIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUGFzc2l2ZSBkYWlseSB1cGtlZXAgd2hlbiBob2xkaW5nXG4gICAgICAgIHUuc3VwcGx5ID0gTWF0aC5tYXgoMCwgdS5zdXBwbHkgLSA1KTtcbiAgICAgIH1cblxuICAgICAgLy8gTG93IHN1cHBseSBhdHRyaXRpb25cbiAgICAgIGlmICh1LnN1cHBseSA8IDI1KSB7XG4gICAgICAgIHUuc3RyZW5ndGggPSBNYXRoLm1heCgwLCB1LnN0cmVuZ3RoIC0gMTApO1xuICAgICAgICB0aGlzLmFkZExvZyhgJHt1Lm5hbWV9IGlzIGxvdyBvbiByYXRpb25zICgke3Uuc3VwcGx5fSUpISBGb3JhZ2Ugc29vbi5gLCAnd2FybicpO1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdmb3JhZ2luZ19zdXBwbHknKTtcbiAgICAgIH1cblxuICAgICAgLy8gV2VhdGhlciBhdHRyaXRpb25cbiAgICAgIGlmICh0aGlzLndlYXRoZXIgPT09ICdzdG9ybScpIHtcbiAgICAgICAgY29uc3QgdCA9IGdldFRlcnJhaW4odS5jb2wsIHUucm93KTtcbiAgICAgICAgY29uc3Qgc2hlbHRlcmVkID0gdS5zaGVsdGVyZWQgfHwgdCA9PT0gJ3NoZWx0ZXInO1xuICAgICAgICBpZiAoIXNoZWx0ZXJlZCkge1xuICAgICAgICAgIHUuc3RyZW5ndGggPSBNYXRoLm1heCgwLCB1LnN0cmVuZ3RoIC0gMTIpO1xuICAgICAgICAgIHRoaXMuYWRkTG9nKGAke3UubmFtZX0gdG9vayAtMTIlIHN0b3JtIGF0dHJpdGlvbiBpbiB0aGUgb3BlbiFgLCAnd2FybicpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gTW92ZSBlbmVteSBzY3JlZW4tYW5kLWRyYXcgZmVpbnQgQUlcbiAgICB0aGlzLnVwZGF0ZUVuZW15QUkoKTtcblxuICAgIC8vIDMuIEFkdmFuY2UgZGF5ICYgd2VhdGhlclxuICAgIHRoaXMuZGF5ICs9IDE7XG4gICAgdGhpcy53ZWF0aGVyID0gV0VBVEhFUl9TQ0hFRFVMRVtNYXRoLm1pbih0aGlzLmRheSAtIDEsIFdFQVRIRVJfU0NIRURVTEUubGVuZ3RoIC0gMSldO1xuICAgIHRoaXMubmV4dFdlYXRoZXIgPSBXRUFUSEVSX1NDSEVEVUxFW01hdGgubWluKHRoaXMuZGF5LCBXRUFUSEVSX1NDSEVEVUxFLmxlbmd0aCAtIDEpXTtcblxuICAgIGlmICh0aGlzLndlYXRoZXIgPT09ICdzdG9ybScpIHtcbiAgICAgIHRoaXMuYWRkTG9nKGBEYXkgJHt0aGlzLmRheX06IEEgU3RlcHBlIFNxdWFsbCBoYXMgaGl0ISBWaXNpYmlsaXR5IGNvbmVzIHJlZHVjZWQ7IHNlZWsgU2hlbHRlci5gLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3dlYXRoZXJfc2hlbHRlcicpO1xuICAgIH1cblxuICAgIC8vIDQuIFJlZnJlc2ggdmlzaWJpbGl0eSAmIGludGVsXG4gICAgdGhpcy5yZWZyZXNoSW50ZWwodHJ1ZSk7XG5cbiAgICAvLyA1LiBSZWNhbGN1bGF0ZSBDb2FsaXRpb24gQ29oZXNpb24gJiBzY29yZVxuICAgIHRoaXMucmVjYWxjdWxhdGVDb2hlc2lvbigpO1xuICAgIGlmICh0aGlzLmNvaGVzaW9uIDwgMjUpIHtcbiAgICAgIHRoaXMubG93Q29oZXNpb25TdHJlYWsrKztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5sb3dDb2hlc2lvblN0cmVhayA9IDA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuY29oZXNpb24gPj0gNzApIHtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMjA7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNvaGVzaW9uID49IDUwKSB7XG4gICAgICB0aGlzLnNjb3JlICs9IDEwO1xuICAgIH1cblxuICAgIC8vIDYuIENoZWNrIHdpbiAvIGxvc3MgY29uZGl0aW9uc1xuICAgIHRoaXMuZXZhbHVhdGVPdXRjb21lKCk7XG4gICAgdGhpcy5vblN0YXRlQ2hhbmdlZD8uKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUVuZW15QUkoKTogdm9pZCB7XG4gICAgY29uc3QgdmFuZ3VhcmQgPSB0aGlzLmdldFVuaXQoJ3Zhbmd1YXJkJykhO1xuICAgIGNvbnN0IGhxID0gdGhpcy5nZXRDZW50ZXJIUSgpO1xuXG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZ2V0RW5lbWllcygpKSB7XG4gICAgICBjb25zdCBkaXN0ViA9IGdyaWREaXN0KGUsIHZhbmd1YXJkKTtcbiAgICAgIGxldCBuZXh0Q29sID0gZS5jb2w7XG4gICAgICBsZXQgbmV4dFJvdyA9IGUucm93O1xuXG4gICAgICBpZiAoZS5yb2xlID09PSAnY2VudGVyX2x1cmUnKSB7XG4gICAgICAgIC8vIFNjcmVlbi1hbmQtZHJhdyBmZWludDogaWYgVmFuZ3VhcmQgZ2V0cyBjbG9zZSwgcHVsbCBiYWNrIGVhc3Qvbm9ydGhlYXN0IHRvIHN0cmV0Y2ggQ29hbGl0aW9uIVxuICAgICAgICBpZiAoZGlzdFYgPD0gMi44KSB7XG4gICAgICAgICAgbmV4dENvbCA9IE1hdGgubWluKEdSSURfQ09MUyAtIDEsIGUuY29sICsgMSk7XG4gICAgICAgICAgbmV4dFJvdyA9IE1hdGgubWF4KDEsIE1hdGgubWluKEdSSURfUk9XUyAtIDIsIGUucm93ICsgKHRoaXMuZGF5ICUgMiA9PT0gMCA/IC0xIDogMSkpKTtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdmZWludF9kcmF3Jyk7XG4gICAgICAgIH0gZWxzZSBpZiAoZS5jb2wgPiB2YW5ndWFyZC5jb2wgKyAzKSB7XG4gICAgICAgICAgLy8gQ3JlZXAgY2xvc2VyIHRvIGJhaXQgVmFuZ3VhcmRcbiAgICAgICAgICBuZXh0Q29sID0gTWF0aC5tYXgoMywgZS5jb2wgLSAxKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLnJvbGUgPT09ICdub3J0aF9zY3JlZW4nKSB7XG4gICAgICAgIC8vIFN3ZWVwIGFjcm9zcyBub3J0aGVybiByaWRnZSBhbmQgcml2ZXIgY3Jvc3NpbmdcbiAgICAgICAgbmV4dENvbCA9IE1hdGgubWF4KDMsIE1hdGgubWluKEdSSURfQ09MUyAtIDEsIGUuY29sICsgKHRoaXMuZGF5ICUgMyA9PT0gMCA/IDEgOiAtMSkpKTtcbiAgICAgICAgbmV4dFJvdyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIGUucm93ICsgKHRoaXMuZGF5ICUgMiA9PT0gMCA/IDEgOiAtMSkpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFNvdXRoZXJuIGZsYW5rZXJzIHByb2JlIHRvd2FyZCBpc29sYXRlZCByZWFyIG9yIGNlbnRlclxuICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdldEFsbGllcygpLnJlZHVjZSgod29yc3QsIGNhbmQpID0+XG4gICAgICAgICAgZ3JpZERpc3QoY2FuZCwgaHEpID4gZ3JpZERpc3Qod29yc3QsIGhxKSA/IGNhbmQgOiB3b3JzdCxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKGdyaWREaXN0KGUsIHRhcmdldCkgPiAyLjIpIHtcbiAgICAgICAgICBuZXh0Q29sID0gZS5jb2wgKyBNYXRoLnNpZ24odGFyZ2V0LmNvbCAtIGUuY29sKTtcbiAgICAgICAgICBuZXh0Um93ID0gZS5yb3cgKyBNYXRoLnNpZ24odGFyZ2V0LnJvdyAtIGUucm93KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBTa2lybWlzaCBpc29sYXRlZCBhbGx5IGlmIG5vdCBzaGVsdGVyZWRcbiAgICAgICAgICBpZiAoIXRhcmdldC5zaGVsdGVyZWQgJiYgZ3JpZERpc3QodGFyZ2V0LCBocSkgPiAyLjYpIHtcbiAgICAgICAgICAgIHRhcmdldC5zdHJlbmd0aCA9IE1hdGgubWF4KDAsIHRhcmdldC5zdHJlbmd0aCAtIDE4KTtcbiAgICAgICAgICAgIHRoaXMub25TZng/LignaW50ZXJjZXB0Jyk7XG4gICAgICAgICAgICB0aGlzLmFkZExvZyhcbiAgICAgICAgICAgICAgYCR7ZS5uYW1lfSBoYXJyaWVkIGlzb2xhdGVkICR7dGFyZ2V0Lm5hbWV9IGF0ICR7Y29vcmRUb0xhYmVsKHRhcmdldC5jb2wsIHRhcmdldC5yb3cpfSAoLTE4JSBTdHJlbmd0aCkhYCxcbiAgICAgICAgICAgICAgJ2FsZXJ0JyxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIFB1bGwgYmFjayBpZiBjb2FsaXRpb24gaXMgdGlnaHRseSBzdXBwb3J0ZWRcbiAgICAgICAgICAgIG5leHRDb2wgPSBNYXRoLm1pbihHUklEX0NPTFMgLSAxLCBlLmNvbCArIDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBuZXh0Q29sID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oR1JJRF9DT0xTIC0gMSwgbmV4dENvbCkpO1xuICAgICAgbmV4dFJvdyA9IE1hdGgubWF4KDAsIE1hdGgubWluKEdSSURfUk9XUyAtIDEsIG5leHRSb3cpKTtcblxuICAgICAgLy8gRG9uJ3Qgc3RlcCBkaXJlY3RseSBvbnRvIGFuIGFsbGllZCB0aWxlXG4gICAgICBjb25zdCBibG9ja2VkQnlBbGx5ID0gdGhpcy5nZXRBbGxpZXMoKS5zb21lKChhKSA9PiBhLmNvbCA9PT0gbmV4dENvbCAmJiBhLnJvdyA9PT0gbmV4dFJvdyk7XG4gICAgICBpZiAoIWJsb2NrZWRCeUFsbHkgJiYgKG5leHRDb2wgIT09IGUuY29sIHx8IG5leHRSb3cgIT09IGUucm93KSkge1xuICAgICAgICBlLmZhY2luZ0RlZyA9IGFuZ2xlQmV0d2VlbkRlZyhlLmNvbCwgZS5yb3csIG5leHRDb2wsIG5leHRSb3cpO1xuICAgICAgICBlLmNvbCA9IG5leHRDb2w7XG4gICAgICAgIGUucm93ID0gbmV4dFJvdztcbiAgICAgICAgZS50cmFpbC5wdXNoKHsgY29sOiBlLmNvbCwgcm93OiBlLnJvdyB9KTtcbiAgICAgICAgaWYgKGUudHJhaWwubGVuZ3RoID4gNCkgZS50cmFpbC5zaGlmdCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZS5mYWNpbmdEZWcgPSBhbmdsZUJldHdlZW5EZWcoZS5jb2wsIGUucm93LCB2YW5ndWFyZC5jb2wsIHZhbmd1YXJkLnJvdyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlZnJlc2hJbnRlbChhd2FyZFBvaW50czogYm9vbGVhbik6IHZvaWQge1xuICAgIC8vIE1hcmsgZXhpc3RpbmcgbWFya2VycyBhcyBub24tbGl2ZSBhbmQgcHJ1bmUgb2xkIGRlY295cyAoPiAyIGRheXMpXG4gICAgdGhpcy5pbnRlbE1hcmtlcnMgPSB0aGlzLmludGVsTWFya2Vyc1xuICAgICAgLmZpbHRlcigobSkgPT4gdGhpcy5kYXkgLSBtLnNwb3R0ZWREYXkgPD0gMylcbiAgICAgIC5tYXAoKG0pID0+ICh7IC4uLm0sIGlzTGl2ZTogZmFsc2UgfSkpO1xuXG4gICAgbGV0IG5ld1Nwb3R0aW5nID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZ2V0RW5lbWllcygpKSB7XG4gICAgICBjb25zdCBzcG90dGVkID0gdGhpcy5nZXRBbGxpZXMoKS5zb21lKChhKSA9PiB0aGlzLmlzVGlsZUluVW5pdENvbmUoYSwgZS5jb2wsIGUucm93KSk7XG4gICAgICBpZiAoc3BvdHRlZCkge1xuICAgICAgICBjb25zdCBleGlzdGluZyA9IHRoaXMuaW50ZWxNYXJrZXJzLmZpbmQoKG0pID0+IG0uZW5lbXlJZCA9PT0gZS5pZCk7XG4gICAgICAgIGlmIChleGlzdGluZykge1xuICAgICAgICAgIGV4aXN0aW5nLmNvbCA9IGUuY29sO1xuICAgICAgICAgIGV4aXN0aW5nLnJvdyA9IGUucm93O1xuICAgICAgICAgIGV4aXN0aW5nLmhlYWRpbmdEZWcgPSBlLmZhY2luZ0RlZztcbiAgICAgICAgICBleGlzdGluZy5zcG90dGVkRGF5ID0gdGhpcy5kYXk7XG4gICAgICAgICAgZXhpc3RpbmcuaXNMaXZlID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmludGVsTWFya2Vycy5wdXNoKHtcbiAgICAgICAgICAgIGVuZW15SWQ6IGUuaWQsXG4gICAgICAgICAgICBsYWJlbDogZS5uYW1lLFxuICAgICAgICAgICAgY29sOiBlLmNvbCxcbiAgICAgICAgICAgIHJvdzogZS5yb3csXG4gICAgICAgICAgICBoZWFkaW5nRGVnOiBlLmZhY2luZ0RlZyxcbiAgICAgICAgICAgIHNwb3R0ZWREYXk6IHRoaXMuZGF5LFxuICAgICAgICAgICAgaXNMaXZlOiB0cnVlLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qga2V5ID0gYCR7ZS5pZH1fZCR7dGhpcy5kYXl9YDtcbiAgICAgICAgaWYgKGF3YXJkUG9pbnRzICYmICF0aGlzLnZlcmlmaWVkU2lnaHRpbmdzLmhhcyhrZXkpKSB7XG4gICAgICAgICAgdGhpcy52ZXJpZmllZFNpZ2h0aW5ncy5hZGQoa2V5KTtcbiAgICAgICAgICB0aGlzLmludGVsQ291bnQgKz0gMTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDI1O1xuICAgICAgICAgIG5ld1Nwb3R0aW5nID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmFkZExvZyhgSW50ZWwgU2lnaHRpbmc6ICR7ZS5uYW1lfSBzcG90dGVkIGF0ICR7Y29vcmRUb0xhYmVsKGUuY29sLCBlLnJvdyl9IWAsICdnb29kJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG5ld1Nwb3R0aW5nKSB7XG4gICAgICB0aGlzLm9uU2Z4Py4oJ2FsZXJ0Jyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlY2FsY3VsYXRlQ29oZXNpb24oKTogdm9pZCB7XG4gICAgY29uc3QgaHEgPSB0aGlzLmdldENlbnRlckhRKCk7XG4gICAgY29uc3QgdiA9IHRoaXMuZ2V0VW5pdCgndmFuZ3VhcmQnKSE7XG4gICAgY29uc3QgciA9IHRoaXMuZ2V0VW5pdCgncmVhcicpITtcbiAgICBjb25zdCBkMSA9IGdyaWREaXN0KHYsIGhxKTtcbiAgICBjb25zdCBkMiA9IGdyaWREaXN0KHIsIGhxKTtcbiAgICBjb25zdCBkMyA9IGdyaWREaXN0KHYsIHIpO1xuICAgIGNvbnN0IG1heFNwcmVhZCA9IE1hdGgubWF4KGQxLCBkMiwgZDMgKiAwLjY4KTtcbiAgICAvLyBJZGVhbCBzcHJlYWQgPD0gMi42IHRpbGVzID0+IDEwMCUgY29oZXNpb25cbiAgICBjb25zdCBwZW5hbHR5ID0gTWF0aC5tYXgoMCwgKG1heFNwcmVhZCAtIDIuNikgKiAyMCk7XG4gICAgY29uc3QgYXZnU3RyZW5ndGggPSAoaHEuc3RyZW5ndGggKyB2LnN0cmVuZ3RoICsgci5zdHJlbmd0aCkgLyAzO1xuICAgIGNvbnN0IHJhdyA9IE1hdGgucm91bmQoTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCAoMTAwIC0gcGVuYWx0eSkgKiAoMC40NSArIDAuNTUgKiAoYXZnU3RyZW5ndGggLyAxMDApKSkpKTtcbiAgICB0aGlzLmNvaGVzaW9uID0gcmF3O1xuICB9XG5cbiAgcHJpdmF0ZSBldmFsdWF0ZU91dGNvbWUoKTogdm9pZCB7XG4gICAgY29uc3QgZGVmZWF0ZWRBbGx5ID0gdGhpcy5nZXRBbGxpZXMoKS5maW5kKChhKSA9PiBhLnN0cmVuZ3RoIDw9IDApO1xuICAgIGlmIChkZWZlYXRlZEFsbHkpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMub3V0Y29tZSA9ICdkZWZlYXQnO1xuICAgICAgdGhpcy5vdXRjb21lUmVhc29uID0gYCR7ZGVmZWF0ZWRBbGx5Lm5hbWV9IHdhcyBpc29sYXRlZCBhbmQgb3ZlcndoZWxtZWQgb24gRGF5ICR7dGhpcy5kYXl9LmA7XG4gICAgICB0aGlzLm9uU2Z4Py4oJ2RlZmVhdCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmxvd0NvaGVzaW9uU3RyZWFrID49IDIpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMub3V0Y29tZSA9ICdkZWZlYXQnO1xuICAgICAgdGhpcy5vdXRjb21lUmVhc29uID0gJ0NvYWxpdGlvbiBDb2hlc2lvbiBmZWxsIGJlbG93IDI1JSBmb3IgdHdvIGNvbnNlY3V0aXZlIGRheXMgXHUyMDE0IHRoZSBmZWludCBzcGxpdCB5b3VyIGNvbW1hbmQhJztcbiAgICAgIHRoaXMub25TZng/LignZGVmZWF0Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRWFybHkgdmljdG9yeTogRXhwb3NlIHRoZSBGZWludCAoNSsgdmVyaWZpZWQgaW50ZWwgJiA+PSA2NSUgY29oZXNpb24gb24gRGF5IDcrKVxuICAgIGlmICh0aGlzLmRheSA+PSA3ICYmIHRoaXMuaW50ZWxDb3VudCA+PSA1ICYmIHRoaXMuY29oZXNpb24gPj0gNjUpIHtcbiAgICAgIHRoaXMuc2NvcmUgKz0gdGhpcy5jb2hlc2lvbiAqIDIgKyAxMjA7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IE1hdGgubWF4KHRoaXMuaGlnaFNjb3JlLCB0aGlzLnNjb3JlKTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMub3V0Y29tZSA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMub3V0Y29tZVJlYXNvbiA9IGBZb3UgZXhwb3NlZCB0aGUgc2NyZWVuLWFuZC1kcmF3IGZlaW50IHdpdGggJHt0aGlzLmludGVsQ291bnR9IHZlcmlmaWVkIHNpZ2h0aW5ncyB3aGlsZSBrZWVwaW5nICR7dGhpcy5jb2hlc2lvbn0lIENvYWxpdGlvbiBDb2hlc2lvbiFgO1xuICAgICAgdGhpcy5vblNmeD8uKCd2aWN0b3J5Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZGF5ID4gdGhpcy5tYXhEYXlzKSB7XG4gICAgICBpZiAodGhpcy5jb2hlc2lvbiA+PSA1MCkge1xuICAgICAgICB0aGlzLnNjb3JlICs9IHRoaXMuY29oZXNpb24gKiAyICsgODA7XG4gICAgICAgIHRoaXMuaGlnaFNjb3JlID0gTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIHRoaXMuc2NvcmUpO1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMub3V0Y29tZSA9ICd2aWN0b3J5JztcbiAgICAgICAgdGhpcy5vdXRjb21lUmVhc29uID0gYENvYWxpdGlvbiBlbmR1cmVkIGFsbCAke3RoaXMubWF4RGF5c30gZGF5cyBhY3Jvc3MgdGhlIFBvbnRpYyBTdGVwcGUgd2l0aCAke3RoaXMuY29oZXNpb259JSBDb2hlc2lvbiBpbnRhY3QhYDtcbiAgICAgICAgdGhpcy5vblNmeD8uKCd2aWN0b3J5Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMub3V0Y29tZSA9ICdkZWZlYXQnO1xuICAgICAgICB0aGlzLm91dGNvbWVSZWFzb24gPSBgQnkgRGF5ICR7dGhpcy5tYXhEYXlzfSwgQ29hbGl0aW9uIENvaGVzaW9uIGRyb3BwZWQgdG8gJHt0aGlzLmNvaGVzaW9ufSUgKGJlbG93IDUwJSByZXF1aXJlZCkuYDtcbiAgICAgICAgdGhpcy5vblNmeD8uKCdkZWZlYXQnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYWRkTG9nKHRleHQ6IHN0cmluZywgdG9uZTogU2ltTG9nRW50cnlbJ3RvbmUnXSk6IHZvaWQge1xuICAgIHRoaXMubG9ncy51bnNoaWZ0KHsgZGF5OiB0aGlzLmRheSwgdGV4dCwgdG9uZSB9KTtcbiAgICBpZiAodGhpcy5sb2dzLmxlbmd0aCA+IDE4KSB0aGlzLmxvZ3MucG9wKCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFZpc3VhbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBTbW9vdGggdW5pdCB2aXN1YWwgaW50ZXJwb2xhdGlvblxuICAgIGNvbnN0IGxlcnAgPSBNYXRoLm1pbigxLCBkdCAqIDgpO1xuICAgIGZvciAoY29uc3QgdSBvZiB0aGlzLnVuaXRzKSB7XG4gICAgICB1LnJlbmRlclggKz0gKHUuY29sIC0gdS5yZW5kZXJYKSAqIGxlcnA7XG4gICAgICB1LnJlbmRlclkgKz0gKHUucm93IC0gdS5yZW5kZXJZKSAqIGxlcnA7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgICAgLy8gR2VudGxlIHNjYW5uaW5nIHN3ZWVwIG9uIGxpdmUgdGl0bGUgYmFja2Ryb3BcbiAgICAgICAgdS5mYWNpbmdEZWcgPSAodS5mYWNpbmdEZWcgKyAodS5zaWRlID09PSAnYWxseScgPyA4IDogLTEwKSAqIGR0ICsgMzYwKSAlIDM2MDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIGNvdXJpZXIgcGlnZW9uIGFuaW1hdGlvbnNcbiAgICBmb3IgKGNvbnN0IGNmIG9mIHRoaXMuY291cmllckZsaWdodHMpIHtcbiAgICAgIGNmLnByb2dyZXNzID0gTWF0aC5taW4oMSwgY2YucHJvZ3Jlc3MgKyBkdCAqIDAuOSk7XG4gICAgfVxuICAgIHRoaXMuY291cmllckZsaWdodHMgPSB0aGlzLmNvdXJpZXJGbGlnaHRzLmZpbHRlcigoY2YpID0+IGNmLnByb2dyZXNzIDwgMSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVNuYXBzaG90IHtcbiAgICBjb25zdCBzZWwgPSB0aGlzLmdldFVuaXQodGhpcy5zZWxlY3RlZFVuaXRJZCkgPz8gdGhpcy5nZXRDZW50ZXJIUSgpO1xuICAgIGNvbnN0IGFsaXZlQWxsaWVzID0gdGhpcy5nZXRBbGxpZXMoKS5maWx0ZXIoKGEpID0+IGEuc3RyZW5ndGggPiAwKS5sZW5ndGg7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBkYXk6IE1hdGgubWluKHRoaXMuZGF5LCB0aGlzLm1heERheXMpLFxuICAgICAgbWF4RGF5czogdGhpcy5tYXhEYXlzLFxuICAgICAgY29oZXNpb246IHRoaXMuY29oZXNpb24sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGhpZ2hTY29yZTogdGhpcy5oaWdoU2NvcmUsXG4gICAgICBpbnRlbENvdW50OiB0aGlzLmludGVsQ291bnQsXG4gICAgICB3ZWF0aGVyOiB0aGlzLndlYXRoZXIsXG4gICAgICBuZXh0V2VhdGhlcjogdGhpcy5uZXh0V2VhdGhlcixcbiAgICAgIG91dGNvbWU6IHRoaXMub3V0Y29tZSxcbiAgICAgIG91dGNvbWVSZWFzb246IHRoaXMub3V0Y29tZVJlYXNvbixcbiAgICAgIGxpdmVzOiBhbGl2ZUFsbGllcyxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBjb2w6IHNlbC5jb2wsXG4gICAgICAgIHJvdzogc2VsLnJvdyxcbiAgICAgICAgY29vcmQ6IGNvb3JkVG9MYWJlbChzZWwuY29sLCBzZWwucm93KSxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxufVxuXG5leHBvcnQgeyBDT0xfTEFCRUxTIH07XG4iLCAiaW1wb3J0IHR5cGUgeyBDb25jZXB0RW50cnksIEdsb3NzYXJ5RW50cnksIFR1dG9yaWFsU3RlcCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgdGl0bGU6ICcxLiBZb3VyIFJvbGU6IFN0ZXBwZSBDYXJ0b2dyYXBoeSBBbmFseXN0JyxcbiAgICBib2R5OiAnSXQgaXMgMTIyMyBvbiB0aGUgUG9udGljIFN0ZXBwZS4gRmFzdCBzdGVwcGUgc2NvdXRzIGFyZSB1c2luZyBhIFwic2NyZWVuLWFuZC1kcmF3XCIgZmVpbnQgdG8gbHVyZSB5b3VyIENvYWxpdGlvbiBhcGFydC4gWW91ciBnb2FsIGlzIHRvIHN1cnZpdmUgMTAgZGF5cyB3aXRoIENvYWxpdGlvbiBDb2hlc2lvbiBhdCA1MCUgb3IgaGlnaGVyIFx1MjAxNCBvciBnYXRoZXIgNSBWZXJpZmllZCBJbnRlbCBzaWdodGluZ3Mgd2hpbGUgc3RheWluZyB1bml0ZWQuJyxcbiAgICB0aXA6ICdOb3RpY2UgdGhlIGNvb3JkaW5hdGUgZ3JpZCAoQTFcdTIwMTNKOCkuIFJpZGdlcyAoXikgYm9vc3Qgc2lnaHQsIFJpdmVycyAofikgc2xvdyBtYXJjaGVzLCBhbmQgVGltYmVyIEhvbGxvd3MgKFQpIHNoZWx0ZXIgdHJvb3BzIGZyb20gc3Rvcm1zLicsXG4gICAgZm9jdXNBcmVhOiAnbWFwJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnMi4gUGxvdCBEYWlseSBNYXJjaCBPcmRlcnMnLFxuICAgIGJvZHk6ICdTZWxlY3Qgb25lIG9mIHlvdXIgdGhyZWUgQ29hbGl0aW9uIGRldGFjaG1lbnRzIChWYW5ndWFyZCwgQ2VudGVyIEhRLCBvciBSZWFyKSBvbiB0aGUgcmlnaHQgcGFuZWwuIFRoZW4gdGFwIG9yIGNsaWNrIGFueSBoaWdobGlnaHRlZCBncmVlbiB0aWxlIG9uIHRoZSBtYXAgdG8gcGxvdCB0aGVpciBkYWlseSBtYXJjaC4nLFxuICAgIHRpcDogJ0tlZXAgZGV0YWNobWVudHMgd2l0aGluIDJcdTIwMTMzIHRpbGVzIG9mIENlbnRlciBIUSBzbyB0aGV5IGNhbiBzdXBwb3J0IGVhY2ggb3RoZXIgYW5kIGF2b2lkIGRhbmdlcm91cyBkZWxheXMhJyxcbiAgICBmb2N1c0FyZWE6ICd1bml0cycsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJzMuIFZpc2liaWxpdHkgQ29uZXMgJiBGb2cgb2YgV2FyJyxcbiAgICBib2R5OiAnVGhlIHRlYWwgc2hhZGVkIGFyY3Mgc2hvdyBlYWNoIHVuaXRcdTIwMTlzIExpbmUgb2YgU2lnaHQuIFNjb3V0cyBvdXRzaWRlIHRoZXNlIGNvbmVzIGFyZSBoaWRkZW4uIFdoZW4geW91IHNwb3QgYW4gZW5lbXkgc2NvdXQsIHRoZWlyIG1hcmtlciBhcHBlYXJzIFx1MjAxNCBhbmQgaWYgdGhleSBzbGlwIGF3YXksIGEgZGFzaGVkIFwiP1wiIG1hcmtlciBzaG93cyB0aGVpciBsYXN0IGtub3duIHBvc2l0aW9uIGFuZCBoZWFkaW5nLicsXG4gICAgdGlwOiAnVXNlIFwiUm90YXRlIENvbmVcIiBhbmQgdGFwIGFueSBkaXJlY3Rpb24gb24gdGhlIG1hcCB0byBzY2FuIGZsYW5rcyB3aXRob3V0IG1vdmluZy4nLFxuICAgIGZvY3VzQXJlYTogJ2FjdGlvbnMnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICc0LiBDb21tdW5pY2F0aW9uIExhZyAmIENvdXJpZXJzJyxcbiAgICBib2R5OiAnT3JkZXJzIHRyYXZlbCBmcm9tIENlbnRlciBIUS4gSWYgVmFuZ3VhcmQgb3IgUmVhciBtb3ZlcyBtb3JlIHRoYW4gMi41IHRpbGVzIGF3YXksIG9yZGVycyBzdWZmZXIgQ29tbXVuaWNhdGlvbiBMYWcgKDFcdTIwMTMyIGRheXMgZGVsYXkhKS4gVXNlIHRoZSBcIkNvdXJpZXJcIiBhY3Rpb24gdG8gc2VuZCBhIGZhc3QgcGlnZW9uIG9yIHJpZGVyIGZvciBpbnN0YW50IGRlbGl2ZXJ5IFx1MjAxNCBidXQgd2F0Y2ggb3V0IGZvciBpbnRlcmNlcHRpb24gaW4gZW5lbXkgc2NvdXQgem9uZXMhJyxcbiAgICB0aXA6ICdKdXN0IGxpa2UgcmVhbC13b3JsZCBsb2dpc3RpY3MgYW5kIHNwYWNlIHByb2JlcywgZGlzdGFuY2UgY3JlYXRlcyBzaWduYWwgZGVsYXkuJyxcbiAgICBmb2N1c0FyZWE6ICdhY3Rpb25zJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnNS4gU3VwcGxpZXMsIFNoZWx0ZXIgJiBBZHZhbmNpbmcgdGhlIERheScsXG4gICAgYm9keTogJ01hcmNoaW5nIHVzZXMgU3VwcGx5IHJhdGlvbnMsIGFuZCBTdGVwcGUgU3F1YWxscyBkcmFpbiBzdHJlbmd0aCBpZiB1bml0cyBhcmUgZXhwb3NlZC4gVXNlIFwiRm9yYWdlXCIgdG8gcmVzdG9jaywgXCJTaGVsdGVyXCIgdG8gaGlkZSBhbmQgcmlkZSBvdXQgc3Rvcm1zLCBvciBcIkNvdW50ZXJcIiB0byBwdXNoIGJhY2sgYWRqYWNlbnQgc2NvdXRzLiBXaGVuIHJlYWR5LCBwcmVzcyBcIkFkdmFuY2UgRGF5XCIhJyxcbiAgICB0aXA6ICdZb3UgY2FuIG9wZW4gdGhlIEstMTIgR2xvc3NhcnkgYW55dGltZSBmcm9tIHRoZSB0b3AgYmFyIHRvIHJldmlldyBrZXkgdGVybXMuJyxcbiAgICBmb2N1c0FyZWE6ICdhZHZhbmNlJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUUzogUmVjb3JkPHN0cmluZywgQ29uY2VwdEVudHJ5PiA9IHtcbiAgY29tbV9sYWc6IHtcbiAgICBpZDogJ2NvbW1fbGFnJyxcbiAgICB0YWc6ICdMb2dpc3RpY3MgJiBTaWduYWxzIENvbmNlcHQnLFxuICAgIHRpdGxlOiAnQ29tbXVuaWNhdGlvbiBMYWcgRGV0ZWN0ZWQnLFxuICAgIGJvZHk6ICdPbmUgb2YgeW91ciBkZXRhY2htZW50cyBoYXMgbWFyY2hlZCBmYXIgZnJvbSBDZW50ZXIgSFEuIEJlY2F1c2UgbWVzc2FnZXMgdHJhdmVsIGF0IGhvcnNlIG9yIGJpcmQgc3BlZWQgYWNyb3NzIHRoZSBvcGVuIHN0ZXBwZSwgbmV3IG9yZGVycyBub3cgdGFrZSAxXHUyMDEzMiBleHRyYSBkYXlzIHRvIGFycml2ZSEgWW91IGNhbiBwdWxsIHVuaXRzIGNsb3NlciB0byByZXN0b3JlIGluc3RhbnQgY29tbWFuZCwgb3IgZGlzcGF0Y2ggYSBDb3VyaWVyIHRvIGN1dCB0aGUgZGVsYXkuJyxcbiAgICByZWFsV29ybGQ6ICdTaWduYWwgZGVsYXkgaGFwcGVucyB0b2RheSB0b28hIE5BU0EgZW5naW5lZXJzIHdhaXQgNCB0byAyNCBtaW51dGVzIGZvciByYWRpbyBjb21tYW5kcyB0byByZWFjaCBNYXJzIHJvdmVycywgc28gdGhleSBwbGFuIGNhcmVmdWxseSBhaGVhZCBhbmQga2VlcCBzeXN0ZW1zIGNvb3JkaW5hdGVkLicsXG4gIH0sXG4gIGNvdXJpZXJfaW50ZXJjZXB0OiB7XG4gICAgaWQ6ICdjb3VyaWVyX2ludGVyY2VwdCcsXG4gICAgdGFnOiAnSW50ZWxsaWdlbmNlICYgU2VjdXJpdHkgQ29uY2VwdCcsXG4gICAgdGl0bGU6ICdDb3VyaWVyIEludGVyY2VwdGVkIFx1MjAxNCBNaXNkaXJlY3Rpb24gVHJpZ2dlcmVkIScsXG4gICAgYm9keTogJ1lvdXIgY291cmllciBjcm9zc2VkIGFuIGFyZWEgd2F0Y2hlZCBieSBlbmVteSBzY291dHMgYW5kIHdhcyBpbnRlcmNlcHRlZCEgQmVjYXVzZSB0aGUgZW5lbXkgbm93IGtub3dzIHlvdXIgcGxvdHRlZCByb3V0ZSwgdGhleSBoYXZlIGxhdW5jaGVkIGEgTWlzZGlyZWN0aW9uIHRhY3RpYyBcdTIwMTQgcGxhbnRpbmcgYSBmYWxzZSBkZWNveSB0cmFpbCB0byBwdWxsIHlvdXIgVmFuZ3VhcmQgb3V0IG9mIHBvc2l0aW9uLicsXG4gICAgcmVhbFdvcmxkOiAnSW4gbW9kZXJuIGN5YmVyc2VjdXJpdHksIHNlbmRpbmcgdW5lbmNyeXB0ZWQgbWVzc2FnZXMgYWNyb3NzIGFuIHVudHJ1c3RlZCBuZXR3b3JrIGxldHMgb2JzZXJ2ZXJzIGludGVyY2VwdCBvciBzcG9vZiB5b3VyIGRhdGEuIEFuYWx5c3RzIHZlcmlmeSBzaWduYWxzIGZyb20gbXVsdGlwbGUgc291cmNlcyBiZWZvcmUgYWN0aW5nLicsXG4gIH0sXG4gIGZlaW50X2RyYXc6IHtcbiAgICBpZDogJ2ZlaW50X2RyYXcnLFxuICAgIHRhZzogJ1N0cmF0ZWd5IENvbmNlcHQnLFxuICAgIHRpdGxlOiAnU2NyZWVuLWFuZC1EcmF3IEZlaW50IE9ic2VydmVkJyxcbiAgICBib2R5OiAnTm90aWNlIGhvdyB0aGUgZW5lbXkgc2NvdXQgc2NyZWVuIHB1bGxzIGJhY2sgd2hlbmV2ZXIgeW91ciBWYW5ndWFyZCBhZHZhbmNlcz8gVGhpcyBpcyBhIGNsYXNzaWMgXCJmZWludFwiOiBhIGZha2UgcmV0cmVhdCBtZWFudCB0byBzdHJldGNoIHlvdXIgQ29hbGl0aW9uIGFjcm9zcyByaXZlcnMgYW5kIHJpZGdlcyB1bnRpbCB5b3VyIFZhbmd1YXJkIGlzIGlzb2xhdGVkIGZyb20gQ2VudGVyIEhRIGFuZCBSZWFyLicsXG4gICAgcmVhbFdvcmxkOiAnRGF0YSBhbmFseXN0cyBhbmQgY3JpdGljYWwgdGhpbmtlcnMgd2F0Y2ggZm9yIFwiZGVjb3kgcGF0dGVybnNcIiB0b28gXHUyMDE0IGxvb2tpbmcgYXQgdGhlIHdob2xlIHN5c3RlbSAoeW91ciBmdWxsIG1hcCBhbmQgY29oZXNpb24pIGluc3RlYWQgb2YgcmVhY3RpbmcgdG8gYSBzaW5nbGUgZGlzdHJhY3Rpbmcgc2lnbmFsLicsXG4gIH0sXG4gIHJpZGdlX2xvczoge1xuICAgIGlkOiAncmlkZ2VfbG9zJyxcbiAgICB0YWc6ICdDYXJ0b2dyYXBoeSBDb25jZXB0JyxcbiAgICB0aXRsZTogJ0hpZ2ggR3JvdW5kIEV4dGVuZHMgTGluZSBvZiBTaWdodCcsXG4gICAgYm9keTogJ01vdmluZyBvbnRvIGEgSGlnaCBSaWRnZSAoXikgZWxldmF0ZXMgeW91ciBzY291dHMgYWJvdmUgdGhlIGZsYXQgZ3Jhc3NsYW5kLCBleHBhbmRpbmcgdGhlaXIgdmlzaWJpbGl0eSBjb25lIGJ5ICsxLjUgdGlsZXMgc28geW91IGNhbiBzcG90IGVuZW15IHNjcmVlbnMgZWFybGllciBhbmQgcGxhbiBzYWZlciByb3V0ZXMuJyxcbiAgICByZWFsV29ybGQ6ICdNb2Rlcm4gY2FydG9ncmFwaGVycyB1c2UgZWxldmF0aW9uIGNvbnRvdXIgbWFwcyAodG9wb2dyYXBoeSkgdG8gcGxhY2Ugd2VhdGhlciByYWRhciBzdGF0aW9ucywgd2lsZGZpcmUgbG9va291dCB0b3dlcnMsIGFuZCBjZWxsIHBob25lIGFudGVubmFzIHdoZXJlIHRoZXkgaGF2ZSB0aGUgY2xlYXJlc3QgbGluZSBvZiBzaWdodC4nLFxuICB9LFxuICBmb3JhZ2luZ19zdXBwbHk6IHtcbiAgICBpZDogJ2ZvcmFnaW5nX3N1cHBseScsXG4gICAgdGFnOiAnU3VwcGx5IENoYWluIENvbmNlcHQnLFxuICAgIHRpdGxlOiAnRm9yYWdpbmcgJiBTdXBwbHkgU3BhY2luZycsXG4gICAgYm9keTogJ0RldGFjaG1lbnRzIGNvbnN1bWUgcmF0aW9ucyBldmVyeSBkYXkgdGhleSBtYXJjaC4gSWYgU3VwcGx5IGRyb3BzIGJlbG93IDI1JSwgdHJvb3BzIHdlYWtlbiByYXBpZGx5LiBQYXVzaW5nIGZvciBhIGRheSB0byBGb3JhZ2UgXHUyMDE0IGVzcGVjaWFsbHkgbmVhciBUaW1iZXIgSG9sbG93cyAoVCkgb3Igb3BlbiBzdGVwcGUgXHUyMDE0IHJlcGxlbmlzaGVzIHJhdGlvbnMgYW5kIGtlZXBzIHlvdXIgY29sdW1uIHJlc2lsaWVudC4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtd29ybGQgZW1lcmdlbmN5IHJlbGllZiB0ZWFtcyBhbmQgc2hpcHBpbmcgbmV0d29ya3MgY2FsY3VsYXRlIFwic3VwcGx5IHNwYWNpbmdcIiBhbmQgYnVmZmVyIHN0b2NrIHNvIGZvb2QsIHdhdGVyLCBhbmQgZnVlbCBuZXZlciBydW4gb3V0IGJldHdlZW4gZGlzdHJpYnV0aW9uIGh1YnMuJyxcbiAgfSxcbiAgd2VhdGhlcl9zaGVsdGVyOiB7XG4gICAgaWQ6ICd3ZWF0aGVyX3NoZWx0ZXInLFxuICAgIHRhZzogJ01ldGVvcm9sb2d5ICYgU2FmZXR5IENvbmNlcHQnLFxuICAgIHRpdGxlOiAnU3RlcHBlIFNxdWFsbCBJbmNvbWluZycsXG4gICAgYm9keTogJ0Egc3VkZGVuIFN0ZXBwZSBTcXVhbGwgaGFzIHJlZHVjZWQgdmlzaWJpbGl0eSBjb25lcyBhY3Jvc3MgdGhlIGdyaWQgYW5kIGRyYWlucyBzdHJlbmd0aCBmcm9tIGV4cG9zZWQgY29sdW1ucy4gVXNpbmcgdGhlIFwiU2hlbHRlclwiIGFjdGlvbiAoZXNwZWNpYWxseSBpbiBUaW1iZXIgSG9sbG93cykgcHJvdGVjdHMgeW91ciB0cm9vcHMgYW5kIGhpZGVzIHRoZW0gZnJvbSBlbmVteSBzY291dHMuJyxcbiAgICByZWFsV29ybGQ6ICdBdmlhdGlvbiBkaXNwYXRjaGVycyBhbmQgbWFyaXRpbWUgbmF2aWdhdG9ycyBjaGVjayB3ZWF0aGVyIGZvcmVjYXN0cyBiZWZvcmUgcGxvdHRpbmcgcm91dGVzLCBjaG9vc2luZyBzaGVsdGVyZWQgaGFyYm9ycyBvciBhbHRlcm5hdGUgY29ycmlkb3JzIHdoZW4gc3Rvcm1zIHJlZHVjZSB2aXNpYmlsaXR5LicsXG4gIH0sXG4gIHRhY3RpY2FsX2NvdW50ZXI6IHtcbiAgICBpZDogJ3RhY3RpY2FsX2NvdW50ZXInLFxuICAgIHRhZzogJ1RhY3RpY2FsIERlY2lzaW9uIENvbmNlcHQnLFxuICAgIHRpdGxlOiAnVGFjdGljYWwgQ291bnRlci1BdHRhY2snLFxuICAgIGJvZHk6ICdXaGVuIGFuIGVuZW15IHNjb3V0IHVuaXQgZ2V0cyB3aXRoaW4gY2xvc2UgcmFuZ2UsIGEgZGlzY2lwbGluZWQgQ291bnRlci1BdHRhY2sgZHJpdmVzIHRoZWlyIHNjcmVlbiBiYWNrIGFuZCBjb25maXJtcyB0aGVpciB0cnVlIHN0cmVuZ3RoIFx1MjAxNCB3aXRob3V0IGJyZWFraW5nIGZvcm1hdGlvbiB0byBjaGFzZSB0aGVtIGFjcm9zcyB0aGUgc3RlcHBlIScsXG4gICAgcmVhbFdvcmxkOiAnRWZmZWN0aXZlIGRlY2lzaW9uLW1ha2luZyB3ZWlnaHMgcmlzayB2cy4gcmV3YXJkOiB0YWtpbmcgYSBtZWFzdXJlZCwgd2VsbC1zdXBwb3J0ZWQgYWN0aW9uIGJlYXRzIGNoYXNpbmcgYW4gdW5jZXJ0YWluIHRhcmdldCB3aXRob3V0IGJhY2t1cC4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnUmVjb25uYWlzc2FuY2UgKFJlY29uKScsXG4gICAgZGVmaW5pdGlvbjogJ0NhcmVmdWwgc2NvdXRpbmcgYW5kIG9ic2VydmF0aW9uIHRvIGdhdGhlciBpbmZvcm1hdGlvbiBhYm91dCB0ZXJyYWluLCB3ZWF0aGVyLCBhbmQgd2hlcmUgb3RoZXIgZ3JvdXBzIGFyZSBtb3ZpbmcuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIExpbms6IEVudmlyb25tZW50YWwgc3VydmV5b3JzIGFuZCBzYXRlbGxpdGUgbWFwcGVycyBnYXRoZXIgcmVjb24gZGF0YSBiZWZvcmUgYnVpbGRpbmcgcm9hZHMgb3IgcGxhbm5pbmcgcmVzY3VlIG1pc3Npb25zLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVmFuZ3VhcmQnLFxuICAgIGRlZmluaXRpb246ICdUaGUgbGVhZGluZyBncm91cCBtYXJjaGluZyBhdCB0aGUgZnJvbnQgb2YgYSBmb3JtYXRpb24gdG8gc2NvdXQgdGhlIHBhdGggYW5kIHdhcm4gdGhlIG1haW4gYm9keSBvZiBoYXphcmRzLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBMaW5rOiBMZWFkIHNub3dwbG93cyBvciBleHBlZGl0aW9uIHBhdGhmaW5kZXJzIHRlc3Qgcm91dGUgc2FmZXR5IGFoZWFkIG9mIGEgY29udm95LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQ29tbXVuaWNhdGlvbiBMYWcnLFxuICAgIGRlZmluaXRpb246ICdUaGUgdGltZSBkZWxheSBiZXR3ZWVuIHNlbmRpbmcgYSBtZXNzYWdlIG9yIG9yZGVyIGFuZCBoYXZpbmcgaXQgYXJyaXZlIGFuZCBiZSBhY3RlZCB1cG9uLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBMaW5rOiBTcGFjZSBwcm9iZSByYWRpbyBkZWxheXMsIGludGVybmV0IGxhdGVuY3kgKHBpbmcpLCBhbmQgZ2xvYmFsIHN1cHBseS1jaGFpbiBsZWFkIHRpbWVzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnU2NyZWVuLWFuZC1EcmF3IEZlaW50JyxcbiAgICBkZWZpbml0aW9uOiAnQSB0cmljayB3aGVyZSBmYXN0IHNjb3V0cyBoaWRlIHRoZSBtYWluIGZvcmNlIChcInNjcmVlblwiKSBhbmQgcHJldGVuZCB0byByZXRyZWF0IChcImRyYXdcIikgdG8gcHVsbCByaXZhbHMgaW50byBzdHJldGNoaW5nIHRvbyBmYXIgYXBhcnQuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIExpbms6IFJlY29nbml6aW5nIG1pc2xlYWRpbmcgdHJlbmRzIG9yIGRpc3RyYWN0aW9ucyBpbiBkYXRhIGFuYWx5c2lzIHNvIHlvdSBzdGF5IGZvY3VzZWQgb24gdGhlIGJpZ2dlciBwaWN0dXJlLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnTGluZSBvZiBTaWdodCAoVmlzaWJpbGl0eSBDb25lKScsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSB1bm9ic3RydWN0ZWQgYXJlYSBhIHNjb3V0IGNhbiBhY3R1YWxseSBzZWUgaW4gdGhlIGRpcmVjdGlvbiB0aGV5IGFyZSBmYWNpbmcuIEhpZ2ggcmlkZ2VzIGV4dGVuZCBpdDsgc3Rvcm1zIHNocmluayBpdC4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgTGluazogVXNlZCBpbiB1cmJhbiBwbGFubmluZywgcmFkaW8gdG93ZXIgcGxhY2VtZW50LCBhbmQgd2lsZGxpZmUgb2JzZXJ2YXRpb24uJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDb2FsaXRpb24gQ29oZXNpb24nLFxuICAgIGRlZmluaXRpb246ICdIb3cgd2VsbCBzZXBhcmF0ZWQgYWxsaWVkIGdyb3VwcyBzdGF5IGNsb3NlIGVub3VnaCB0byBzaGFyZSBzdXBwbGllcywgY2xlYXIgbWVzc2FnZXMsIGFuZCBtdXR1YWwgcHJvdGVjdGlvbi4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgTGluazogVGVhbSBjb29yZGluYXRpb24gaW4gZW1lcmdlbmN5IHJlc3BvbnNlLCB3aGVyZSB1bml0cyBtdXN0IHN0YXkgd2l0aGluIHJhZGlvIGFuZCBiYWNrdXAgcmFuZ2UuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdGb3JhZ2luZycsXG4gICAgZGVmaW5pdGlvbjogJ0dhdGhlcmluZyBsb2NhbCBmb29kLCB3YXRlciwgYW5kIHBhc3R1cmUgYWxvbmcgYSByb3V0ZSB0byByZXBsZW5pc2ggc3VwcGxpZXMgZHVyaW5nIGEgbG9uZyBqb3VybmV5LicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBMaW5rOiBSZXN1cHBseSBjaGVja3BvaW50cyBhbmQgbG9jYWwgc291cmNpbmcgaW4gZXhwZWRpdGlvbiBhbmQgZGlzYXN0ZXItcmVsaWVmIGxvZ2lzdGljcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1RvcG9ncmFwaHkgJiBDb250b3VycycsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBzaGFwZSBhbmQgZWxldmF0aW9uIG9mIHRoZSBsYW5kLiBDb250b3VyIHJpbmdzIG9uIGEgbWFwIHNob3cgaGlsbHMgYW5kIHJpZGdlcyB3aXRob3V0IG5lZWRpbmcgM0QgZ3JhcGhpY3MuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIExpbms6IEhpa2luZyBtYXBzLCBmbG9vZC1wbGFpbiBlbmdpbmVlcmluZywgYW5kIEdlb2dyYXBoaWMgSW5mb3JtYXRpb24gU3lzdGVtcyAoR0lTKS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0NvdXJpZXIgSW50ZXJjZXB0aW9uJyxcbiAgICBkZWZpbml0aW9uOiAnV2hlbiBhIG1lc3NlbmdlciAocGlnZW9uIG9yIHJpZGVyKSBpcyBjYXVnaHQgY3Jvc3Npbmcgd2F0Y2hlZCB0ZXJyaXRvcnksIGNhdXNpbmcgb3JkZXJzIHRvIGZhaWwgb3IgbGVhayBpbmZvcm1hdGlvbi4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgTGluazogTmV0d29yayBzZWN1cml0eSBhbmQgZW5jcnlwdGlvbiBwcm90ZWN0IG1lc3NhZ2VzIGZyb20gYmVpbmcgcmVhZCBvciBhbHRlcmVkIGluIHRyYW5zaXQuJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgQ09OQ0VQVFMsIEdMT1NTQVJZLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7IGNvb3JkVG9MYWJlbCwgZ2V0VGVycmFpbiwgdGVycmFpbkxhYmVsIH0gZnJvbSAnLi9tYXBEYXRhJztcbmltcG9ydCB0eXBlIHsgQ2FydG9ncmFwaHlSZW5kZXJlciB9IGZyb20gJy4vcmVuZGVyZXInO1xuaW1wb3J0IHR5cGUgeyBTdGVwcGVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgSW50ZXJhY3Rpb25Nb2RlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogU3RlcHBlU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSByZW5kZXJlcjogQ2FydG9ncmFwaHlSZW5kZXJlcjtcbiAgcHJpdmF0ZSBvblRvZ2dsZU11dGU6ICgpID0+IGJvb2xlYW47XG4gIHByaXZhdGUgb25TZng6IChrZXk6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblN0YXJ0Q2FtcGFpZ246ICh3aXRoVHV0b3JpYWw6IGJvb2xlYW4pID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZXN0YXJ0Q2FtcGFpZ246ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB0dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIHR1dG9yaWFsSW5kZXggPSAwO1xuICBwcml2YXRlIGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWEoJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcblxuICAvLyBET00gcmVmc1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIGNvbW1hbmRQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb21tYW5kLXBhbmVsJykhO1xuICBwcml2YXRlIHVuaXRUYWJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VuaXQtdGFicycpITtcbiAgcHJpdmF0ZSBhbmFseXN0TG9nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FuYWx5c3QtbG9nJykhO1xuXG4gIHByaXZhdGUgaHVkRGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kYXknKSE7XG4gIHByaXZhdGUgaHVkQ29oZXNpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvaGVzaW9uJykhO1xuICBwcml2YXRlIGh1ZEludGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbnRlbCcpITtcbiAgcHJpdmF0ZSBodWRXZWF0aGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13ZWF0aGVyJykhO1xuICBwcml2YXRlIGh1ZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zY29yZScpITtcbiAgcHJpdmF0ZSBodWRNb2RlSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbW9kZS1oaW50JykhO1xuXG4gIHByaXZhdGUgc2VsTmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtbmFtZScpITtcbiAgcHJpdmF0ZSBzZWxMYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWxhZycpITtcbiAgcHJpdmF0ZSBzZWxTdHJCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLXN0ci1iYXInKSE7XG4gIHByaXZhdGUgc2VsU3RyVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1zdHItdmFsJykhO1xuICBwcml2YXRlIHNlbFN1cEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtc3VwLWJhcicpITtcbiAgcHJpdmF0ZSBzZWxTdXBWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLXN1cC12YWwnKSE7XG4gIHByaXZhdGUgc2VsT3JkZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLW9yZGVyJykhO1xuXG4gIHByaXZhdGUgdHV0Q2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1jYXJkJykhO1xuICBwcml2YXRlIHR1dFN0ZXBMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC1sYWJlbCcpITtcbiAgcHJpdmF0ZSB0dXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSE7XG4gIHByaXZhdGUgdHV0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtYm9keScpITtcbiAgcHJpdmF0ZSB0dXRUaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRpcCcpITtcbiAgcHJpdmF0ZSB0dXRQcm9ncmVzc0hpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXByb2dyZXNzLWhpbnQnKSE7XG4gIHByaXZhdGUgYnRuVHV0TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKSE7XG5cbiAgcHJpdmF0ZSBjb25jZXB0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0VGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtdGFnJykhO1xuICBwcml2YXRlIGNvbmNlcHRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpdGxlJykhO1xuICBwcml2YXRlIGNvbmNlcHRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtYm9keScpITtcbiAgcHJpdmF0ZSBjb25jZXB0UncgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1ydycpITtcblxuICBwcml2YXRlIGdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG5cbiAgcHJpdmF0ZSBkZWJyaWVmTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1tb2RhbCcpITtcbiAgcHJpdmF0ZSBkZWJyaWVmVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlYnJpZWYtdGFnJykhO1xuICBwcml2YXRlIGRlYnJpZWZUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLXRpdGxlJykhO1xuICBwcml2YXRlIGRlYnJpZWZTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlYnJpZWYtc3VtbWFyeScpITtcbiAgcHJpdmF0ZSBkZWJyaWVmU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1zdGF0cycpITtcbiAgcHJpdmF0ZSBkZWJyaWVmVGFrZWF3YXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi10YWtlYXdheScpITtcblxuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG4gIHByaXZhdGUgY2hrVHV0b3JpYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLXR1dG9yaWFsJykgYXMgSFRNTElucHV0RWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihvcHRzOiB7XG4gICAgc2ltOiBTdGVwcGVTaW11bGF0aW9uO1xuICAgIHJlbmRlcmVyOiBDYXJ0b2dyYXBoeVJlbmRlcmVyO1xuICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbiAgICBvblNmeDogKGtleTogc3RyaW5nKSA9PiB2b2lkO1xuICAgIG9uU3RhcnRDYW1wYWlnbjogKHdpdGhUdXRvcmlhbDogYm9vbGVhbikgPT4gdm9pZDtcbiAgICBvblJlc3RhcnRDYW1wYWlnbjogKCkgPT4gdm9pZDtcbiAgfSkge1xuICAgIHRoaXMuc2ltID0gb3B0cy5zaW07XG4gICAgdGhpcy5yZW5kZXJlciA9IG9wdHMucmVuZGVyZXI7XG4gICAgdGhpcy5vblRvZ2dsZU11dGUgPSBvcHRzLm9uVG9nZ2xlTXV0ZTtcbiAgICB0aGlzLm9uU2Z4ID0gb3B0cy5vblNmeDtcbiAgICB0aGlzLm9uU3RhcnRDYW1wYWlnbiA9IG9wdHMub25TdGFydENhbXBhaWduO1xuICAgIHRoaXMub25SZXN0YXJ0Q2FtcGFpZ24gPSBvcHRzLm9uUmVzdGFydENhbXBhaWduO1xuXG4gICAgdGhpcy5idWlsZEdsb3NzYXJ5KCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeUxpc3QuaW5uZXJIVE1MID0gR0xPU1NBUlkubWFwKFxuICAgICAgKGcpID0+IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtXCI+XG4gICAgICAgIDxoND4ke2cudGVybX08L2g0PlxuICAgICAgICA8cD4ke2cuZGVmaW5pdGlvbn08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyd1wiPiR7Zy5yZWFsV29ybGR9PC9kaXY+XG4gICAgICA8L2Rpdj5gLFxuICAgICkuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub25TdGFydENhbXBhaWduKHRoaXMuY2hrVHV0b3JpYWwuY2hlY2tlZCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmRlYnJpZWZNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMub25SZXN0YXJ0Q2FtcGFpZ24oKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWR2YW5jZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmFkdmFuY2VEYXkoKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub25TZngoJ3J1c3RsZScpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub25TZngoJ3J1c3RsZScpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnQXVkaW86IE9mZicgOiAnQXVkaW86IE9uJztcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LXNraXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm9uU2Z4KCdydXN0bGUnKTtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMudHV0Q2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVHV0TmV4dC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub25TZngoJ3J1c3RsZScpO1xuICAgICAgaWYgKHRoaXMudHV0b3JpYWxJbmRleCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbEluZGV4Kys7XG4gICAgICAgIHRoaXMucmVuZGVyVHV0b3JpYWwoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy50dXRDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb25jZXB0LWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5vblNmeCgncnVzdGxlJyk7XG4gICAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLnNpbS5jb25jZXB0UXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgICB0aGlzLnNpbS5jb25jZXB0UXVldWUuc2hpZnQoKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbS5jb25jZXB0UXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgICB0aGlzLnNob3dDb25jZXB0KHRoaXMuc2ltLmNvbmNlcHRRdWV1ZVswXSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBBY3Rpb24gYnV0dG9uc1xuICAgIGNvbnN0IGFjdGlvbkJ1dHRvbnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignI2FjdGlvbi1ncmlkIC5hY3Rpb24tYnRuJyk7XG4gICAgYWN0aW9uQnV0dG9ucy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbW9kZSA9IGJ0bi5kYXRhc2V0LmFjdGlvbiBhcyBJbnRlcmFjdGlvbk1vZGU7XG4gICAgICAgIHRoaXMuaGFuZGxlQWN0aW9uQ2xpY2sobW9kZSk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydFR1dG9yaWFsKHNob3c6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gc2hvdztcbiAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAwO1xuICAgIGlmIChzaG93KSB7XG4gICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKCk7XG4gICAgICB0aGlzLnR1dENhcmQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0Q2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1t0aGlzLnR1dG9yaWFsSW5kZXhdO1xuICAgIHRoaXMudHV0U3RlcExhYmVsLnRleHRDb250ZW50ID0gYFR1dG9yaWFsICR7dGhpcy50dXRvcmlhbEluZGV4ICsgMX0gLyAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgIHRoaXMudHV0Qm9keS50ZXh0Q29udGVudCA9IHN0ZXAuYm9keTtcbiAgICB0aGlzLnR1dFRpcC50ZXh0Q29udGVudCA9IHN0ZXAudGlwO1xuICAgIHRoaXMudHV0UHJvZ3Jlc3NIaW50LnRleHRDb250ZW50ID1cbiAgICAgIHRoaXMudHV0b3JpYWxJbmRleCA9PT0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSA/ICdSZWFkeSB0byBjb21tYW5kIScgOiAnSW50ZXJhY3RpdmUgR3VpZGUnO1xuICAgIHRoaXMuYnRuVHV0TmV4dC50ZXh0Q29udGVudCA9XG4gICAgICB0aGlzLnR1dG9yaWFsSW5kZXggPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnQmVnaW4gUGxvdHRpbmcnIDogJ05leHQgU3RlcCc7XG4gIH1cblxuICBwdWJsaWMgc2hvd0NvbmNlcHQoY29uY2VwdElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBlbnRyeSA9IENPTkNFUFRTW2NvbmNlcHRJZF07XG4gICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgIGlmICghdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkgcmV0dXJuO1xuICAgIHRoaXMub25TZngoJ3J1c3RsZScpO1xuICAgIHRoaXMuY29uY2VwdFRhZy50ZXh0Q29udGVudCA9IGVudHJ5LnRhZztcbiAgICB0aGlzLmNvbmNlcHRUaXRsZS50ZXh0Q29udGVudCA9IGVudHJ5LnRpdGxlO1xuICAgIHRoaXMuY29uY2VwdEJvZHkudGV4dENvbnRlbnQgPSBlbnRyeS5ib2R5O1xuICAgIHRoaXMuY29uY2VwdFJ3LnRleHRDb250ZW50ID0gZW50cnkucmVhbFdvcmxkO1xuICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNldEludGVyYWN0aW9uTW9kZShtb2RlOiBJbnRlcmFjdGlvbk1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlcmVyLmludGVyYWN0aW9uTW9kZSA9IG1vZGU7XG4gICAgY29uc3QgYnV0dG9ucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjYWN0aW9uLWdyaWQgLmFjdGlvbi1idG4nKTtcbiAgICBidXR0b25zLmZvckVhY2goKGIpID0+IHtcbiAgICAgIGIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYi5kYXRhc2V0LmFjdGlvbiA9PT0gbW9kZSk7XG4gICAgfSk7XG4gICAgY29uc3QgdmVyYiA9IHRoaXMuaXNDb2Fyc2UgPyAnVGFwJyA6ICdDbGljayc7XG4gICAgaWYgKG1vZGUgPT09ICdtYXJjaCcpIHtcbiAgICAgIHRoaXMuaHVkTW9kZUhpbnQudGV4dENvbnRlbnQgPSBgJHt2ZXJifSBncmVlbiB0aWxlIHRvIG1hcmNoYDtcbiAgICB9IGVsc2UgaWYgKG1vZGUgPT09ICdyZWNvbicpIHtcbiAgICAgIHRoaXMuaHVkTW9kZUhpbnQudGV4dENvbnRlbnQgPSBgJHt2ZXJifSBtYXAgdG8gYWltIGNvbmVgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1ZE1vZGVIaW50LnRleHRDb250ZW50ID0gYCR7dmVyYn0gdW5pdCBvciB0aWxlYDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFjdGlvbkNsaWNrKG1vZGU6IEludGVyYWN0aW9uTW9kZSk6IHZvaWQge1xuICAgIGNvbnN0IHUgPSB0aGlzLnNpbS5nZXRVbml0KHRoaXMuc2ltLnNlbGVjdGVkVW5pdElkKTtcbiAgICBpZiAoIXUgfHwgdS5zaWRlICE9PSAnYWxseScpIHJldHVybjtcblxuICAgIGlmIChtb2RlID09PSAnbWFyY2gnIHx8IG1vZGUgPT09ICdyZWNvbicpIHtcbiAgICAgIHRoaXMuc2V0SW50ZXJhY3Rpb25Nb2RlKG1vZGUpO1xuICAgICAgdGhpcy5vblNmeCgncnVzdGxlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1vZGUgPT09ICdmb3JhZ2UnKSB7XG4gICAgICB0aGlzLnNpbS5wbG90T3JkZXIodS5pZCwgJ2ZvcmFnZScpO1xuICAgICAgdGhpcy5zZXRJbnRlcmFjdGlvbk1vZGUoJ21hcmNoJyk7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnc2hlbHRlcicpIHtcbiAgICAgIHRoaXMuc2ltLnBsb3RPcmRlcih1LmlkLCAnc2hlbHRlcicpO1xuICAgICAgdGhpcy5zZXRJbnRlcmFjdGlvbk1vZGUoJ21hcmNoJyk7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnY291bnRlcicpIHtcbiAgICAgIHRoaXMuc2ltLnBsb3RPcmRlcih1LmlkLCAnY291bnRlcicpO1xuICAgICAgdGhpcy5zZXRJbnRlcmFjdGlvbk1vZGUoJ21hcmNoJyk7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnY291cmllcicpIHtcbiAgICAgIHRoaXMuc2ltLmRpc3BhdGNoQ291cmllcih1LmlkKTtcbiAgICB9XG4gICAgdGhpcy5zeW5jKCk7XG4gIH1cblxuICBwdWJsaWMgc3luYygpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcblxuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmNvbW1hbmRQYW5lbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcblxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy50dXRDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5yZW5kZXJEZWJyaWVmKCk7XG4gICAgICB0aGlzLmRlYnJpZWZNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kZWJyaWVmTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gVG9wIEhVRCB2YWx1ZXNcbiAgICB0aGlzLmh1ZERheS50ZXh0Q29udGVudCA9IGAke3NuYXAuZGF5fS8ke3NuYXAubWF4RGF5c31gO1xuICAgIHRoaXMuaHVkQ29oZXNpb24udGV4dENvbnRlbnQgPSBgJHtzbmFwLmNvaGVzaW9ufSVgO1xuICAgIHRoaXMuaHVkQ29oZXNpb24uY2xhc3NOYW1lID0gYHZhbCAke3NuYXAuY29oZXNpb24gPj0gNjUgPyAnZ29vZCcgOiBzbmFwLmNvaGVzaW9uID49IDQ1ID8gJ3dhcm4nIDogJ2Rhbmdlcid9YDtcbiAgICB0aGlzLmh1ZEludGVsLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuaW50ZWxDb3VudCk7XG4gICAgY29uc3Qgd0xhYmVsID0gc25hcC53ZWF0aGVyID09PSAnc3Rvcm0nID8gJ1NxdWFsbCEnIDogc25hcC53ZWF0aGVyID09PSAnd2luZCcgPyAnV2luZHknIDogJ0NsZWFyJztcbiAgICBjb25zdCBuZXh0VyA9IHNuYXAubmV4dFdlYXRoZXIgPT09ICdzdG9ybScgPyAnXHUyMTkyU3F1YWxsJyA6ICcnO1xuICAgIHRoaXMuaHVkV2VhdGhlci50ZXh0Q29udGVudCA9IGAke3dMYWJlbH0ke25leHRXfWA7XG4gICAgdGhpcy5odWRXZWF0aGVyLmNsYXNzTmFtZSA9IGB2YWwgJHtzbmFwLndlYXRoZXIgPT09ICdzdG9ybScgPyAnZGFuZ2VyJyA6IHNuYXAubmV4dFdlYXRoZXIgPT09ICdzdG9ybScgPyAnd2FybicgOiAnJ31gO1xuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5zY29yZSk7XG5cbiAgICAvLyBVbml0IHRhYnNcbiAgICB0aGlzLnVuaXRUYWJzLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgYWxseSBvZiB0aGlzLnNpbS5nZXRBbGxpZXMoKSkge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGB1bml0LXRhYiR7YWxseS5pZCA9PT0gdGhpcy5zaW0uc2VsZWN0ZWRVbml0SWQgPyAnIGFjdGl2ZScgOiAnJ31gO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3Bhbj4ke2FsbHkubmFtZS5zcGxpdCgnICcpWzBdfTwvc3Bhbj48c3BhbiBjbGFzcz1cImNvb3JkXCI+JHtjb29yZFRvTGFiZWwoYWxseS5jb2wsIGFsbHkucm93KX08L3NwYW4+YDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0ZWRVbml0SWQgPSBhbGx5LmlkO1xuICAgICAgICB0aGlzLm9uU2Z4KCdydXN0bGUnKTtcbiAgICAgICAgdGhpcy5zeW5jKCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMudW5pdFRhYnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG5cbiAgICAvLyBTZWxlY3RlZCB1bml0IGRldGFpbHNcbiAgICBjb25zdCBzZWwgPSB0aGlzLnNpbS5nZXRVbml0KHRoaXMuc2ltLnNlbGVjdGVkVW5pdElkKSA/PyB0aGlzLnNpbS5nZXRDZW50ZXJIUSgpO1xuICAgIGNvbnN0IGxhZyA9IHRoaXMuc2ltLmdldENvbW1MYWdEYXlzKHNlbCk7XG4gICAgdGhpcy5zZWxOYW1lLnRleHRDb250ZW50ID0gYCR7c2VsLm5hbWV9ICgke2Nvb3JkVG9MYWJlbChzZWwuY29sLCBzZWwucm93KX0pYDtcbiAgICB0aGlzLnNlbExhZy50ZXh0Q29udGVudCA9IGxhZyA9PT0gMCA/ICcwZCBTeW5jJyA6IGAke2xhZ31kIExhZ2A7XG4gICAgdGhpcy5zZWxMYWcuY2xhc3NOYW1lID0gYGxhZy1iYWRnZSR7bGFnID09PSAxID8gJyBsYWctMScgOiBsYWcgPj0gMiA/ICcgbGFnLTInIDogJyd9YDtcblxuICAgIHRoaXMuc2VsU3RyQmFyLnN0eWxlLndpZHRoID0gYCR7c2VsLnN0cmVuZ3RofSVgO1xuICAgIHRoaXMuc2VsU3RyQmFyLmNsYXNzTmFtZSA9IGBiYXItZmlsbCAke3NlbC5zdHJlbmd0aCA8IDQwID8gJ2xvdycgOiAnc3RyJ31gO1xuICAgIHRoaXMuc2VsU3RyVmFsLnRleHRDb250ZW50ID0gYCR7c2VsLnN0cmVuZ3RofSVgO1xuXG4gICAgdGhpcy5zZWxTdXBCYXIuc3R5bGUud2lkdGggPSBgJHtzZWwuc3VwcGx5fSVgO1xuICAgIHRoaXMuc2VsU3VwQmFyLmNsYXNzTmFtZSA9IGBiYXItZmlsbCAke3NlbC5zdXBwbHkgPCAzMCA/ICdsb3cnIDogJ3N1cCd9YDtcbiAgICB0aGlzLnNlbFN1cFZhbC50ZXh0Q29udGVudCA9IGAke3NlbC5zdXBwbHl9JWA7XG5cbiAgICBjb25zdCB0ZXJyYWluTmFtZSA9IHRlcnJhaW5MYWJlbChnZXRUZXJyYWluKHNlbC5jb2wsIHNlbC5yb3cpKTtcbiAgICBsZXQgb3JkZXJUeHQgPSBgVGVycmFpbjogJHt0ZXJyYWluTmFtZX0gXHUwMEI3IE9yZGVyOiBIb2xkYDtcbiAgICBpZiAoc2VsLnBsYW5uZWRPcmRlcikge1xuICAgICAgY29uc3QgbyA9IHNlbC5wbGFubmVkT3JkZXI7XG4gICAgICBjb25zdCBkZWxheVR4dCA9IG8uZGVsaXZlck9uRGF5ID4gdGhpcy5zaW0uZGF5ID8gYCAoRGF5ICR7by5kZWxpdmVyT25EYXl9KWAgOiAnJztcbiAgICAgIGlmIChvLnR5cGUgPT09ICdtYXJjaCcgJiYgby50YXJnZXQpIHtcbiAgICAgICAgb3JkZXJUeHQgPSBgT3JkZXI6IE1hcmNoIFx1MjE5MiAke2Nvb3JkVG9MYWJlbChvLnRhcmdldC5jb2wsIG8udGFyZ2V0LnJvdyl9JHtkZWxheVR4dH1gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgb3JkZXJUeHQgPSBgT3JkZXI6ICR7by50eXBlLnRvVXBwZXJDYXNlKCl9JHtkZWxheVR4dH1gO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNlbE9yZGVyLnRleHRDb250ZW50ID0gb3JkZXJUeHQ7XG5cbiAgICAvLyBFbmFibGUvZGlzYWJsZSBjb250ZXh0dWFsIGFjdGlvbnNcbiAgICBjb25zdCBjb3VyaWVyQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWFjdGlvbj1cImNvdXJpZXJcIl0nKTtcbiAgICBpZiAoY291cmllckJ0bikge1xuICAgICAgY291cmllckJ0bi5kaXNhYmxlZCA9IHNlbC5pZCA9PT0gJ2NlbnRlcicgfHwgKGxhZyA9PT0gMCAmJiBzZWwucGVuZGluZ09yZGVycy5sZW5ndGggPT09IDApO1xuICAgIH1cbiAgICBjb25zdCBjb3VudGVyQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWFjdGlvbj1cImNvdW50ZXJcIl0nKTtcbiAgICBpZiAoY291bnRlckJ0bikge1xuICAgICAgY291bnRlckJ0bi5kaXNhYmxlZCA9ICF0aGlzLnNpbS5jYW5Db3VudGVyQXR0YWNrKHNlbCk7XG4gICAgfVxuXG4gICAgLy8gQW5hbHlzdCBsb2dcbiAgICB0aGlzLmFuYWx5c3RMb2cuaW5uZXJIVE1MID0gdGhpcy5zaW0ubG9nc1xuICAgICAgLnNsaWNlKDAsIDQpXG4gICAgICAubWFwKChsKSA9PiBgPGRpdiBjbGFzcz1cImxvZy1lbnRyeVwiPjxzdHJvbmc+RCR7bC5kYXl9Ojwvc3Ryb25nPiAke2wudGV4dH08L2Rpdj5gKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEZWJyaWVmKCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHdvbiA9IHNuYXAub3V0Y29tZSA9PT0gJ3ZpY3RvcnknO1xuICAgIHRoaXMuZGVicmllZlRhZy50ZXh0Q29udGVudCA9IHdvbiA/ICdDYW1wYWlnbiBDb21wbGV0ZSBcdTAwQjcgVmljdG9yeScgOiAnQ2FtcGFpZ24gQ29tcGxldGUgXHUwMEI3IENvYWxpdGlvbiBTcGxpdCc7XG4gICAgdGhpcy5kZWJyaWVmVGl0bGUudGV4dENvbnRlbnQgPSB3b24gPyAnRmVpbnQgT3V0bWFuZXV2ZXJlZCEnIDogJ0Zvcm1hdGlvbiBTdHJldGNoZWQgVG9vIFRoaW4nO1xuICAgIHRoaXMuZGVicmllZlN1bW1hcnkudGV4dENvbnRlbnQgPSBzbmFwLm91dGNvbWVSZWFzb247XG5cbiAgICB0aGlzLmRlYnJpZWZTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+PGRpdiBjbGFzcz1cImtcIj5BbmFseXN0IFNjb3JlPC9kaXY+PGRpdiBjbGFzcz1cInZcIj4ke3NuYXAuc2NvcmV9PC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+PGRpdiBjbGFzcz1cImtcIj5CZXN0IFNjb3JlPC9kaXY+PGRpdiBjbGFzcz1cInZcIj4ke3NuYXAuaGlnaFNjb3JlfTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdFwiPjxkaXYgY2xhc3M9XCJrXCI+RmluYWwgQ29oZXNpb248L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7c25hcC5jb2hlc2lvbn0lPC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+PGRpdiBjbGFzcz1cImtcIj5WZXJpZmllZCBJbnRlbDwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtzbmFwLmludGVsQ291bnR9PC9kaXY+PC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuZGVicmllZlRha2Vhd2F5LnRleHRDb250ZW50ID0gd29uXG4gICAgICA/ICdCeSBjb29yZGluYXRpbmcgbWFyY2ggc3BhY2luZywgd2F0Y2hpbmcgdmlzaWJpbGl0eSBjb25lcywgYW5kIG1hbmFnaW5nIGNvbW11bmljYXRpb24gbGFnLCB5b3UgYXZvaWRlZCB0aGUgMTIyMyBzY3JlZW4tYW5kLWRyYXcgdHJhcCBcdTIwMTQgdGhlIHNhbWUgc3lzdGVtcyB0aGlua2luZyB1c2VkIGluIHJlYWwtd29ybGQgY2FydG9ncmFwaHksIGxvZ2lzdGljcywgYW5kIGNyaXNpcyBjb29yZGluYXRpb24uJ1xuICAgICAgOiAnSGlzdG9yaWNhbGx5IGluIDEyMjMsIHJpdmFsIGNvYWxpdGlvbiBjb2x1bW5zIHdlcmUgZHJhd24gZGF5cyBhcGFydCBhY3Jvc3MgdGhlIHN0ZXBwZSB1bnRpbCBjb3VyaWVycyBjb3VsZCBubyBsb25nZXIgY29vcmRpbmF0ZSB0aGVtLiBOZXh0IHJ1biwga2VlcCBkZXRhY2htZW50cyB3aXRoaW4gMlx1MjAxMzMgdGlsZXMgb2YgQ2VudGVyIEhRIGFuZCB1c2UgSGlnaCBSaWRnZXMgdG8gdmVyaWZ5IGVuZW15IGludGVudCEnO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDYXJ0b2dyYXBoeVJlbmRlcmVyIH0gZnJvbSAnLi9yZW5kZXJlcic7XG5pbXBvcnQgeyBTdGVwcGVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuXG5pbnRlcmZhY2UgU2F2ZWRQcm9maWxlIHtcbiAgaGlnaFNjb3JlOiBudW1iZXI7XG4gIHNlZW5Db25jZXB0czogc3RyaW5nW107XG59XG5cbmNvbnN0IERFRkFVTFRfUFJPRklMRTogU2F2ZWRQcm9maWxlID0ge1xuICBoaWdoU2NvcmU6IDAsXG4gIHNlZW5Db25jZXB0czogW10sXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGJ1bmRsZWQgb2ZmbGluZSBPRkwgZm9udHMgYmVmb3JlIGZpcnN0IGNhbnZhcyBkcmF3XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cblxuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFwLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCBzaW0gPSBuZXcgU3RlcHBlU2ltdWxhdGlvbigpO1xuICBjb25zdCByZW5kZXJlciA9IG5ldyBDYXJ0b2dyYXBoeVJlbmRlcmVyKGNhbnZhcyk7XG5cbiAgLy8gQXVkaW8gc2V0dXAgdmlhIEBwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW9cbiAgY29uc3QgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ3N0ZXBwZV9yZWNvbl9tdXRlZCcsXG4gIH0pO1xuXG4gIGxldCBhdWRpb0xvYWRlZCA9IGZhbHNlO1xuICBsZXQgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGVuc3VyZUF1ZGlvU3RhcnRlZCA9IGFzeW5jICgpID0+IHtcbiAgICBhd2FpdCBhdWRpby51bmxvY2soKTtcbiAgICBpZiAoIWF1ZGlvTG9hZGVkKSB7XG4gICAgICBhdWRpb0xvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCBhdWRpby5sb2FkKHtcbiAgICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL3N0ZXBwZV9hbWJpZW50Lm1wMycsXG4gICAgICAgIHBsb3Q6ICdhc3NldHMvYXVkaW8vc2Z4X3Bsb3Qud2F2JyxcbiAgICAgICAgcnVzdGxlOiAnYXNzZXRzL2F1ZGlvL3NmeF9ydXN0bGUud2F2JyxcbiAgICAgICAgY291cmllcjogJ2Fzc2V0cy9hdWRpby9zZnhfY291cmllci53YXYnLFxuICAgICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICAgICAgaW50ZXJjZXB0OiAnYXNzZXRzL2F1ZGlvL3NmeF9pbnRlcmNlcHQud2F2JyxcbiAgICAgICAgZGF5OiAnYXNzZXRzL2F1ZGlvL3NmeF9kYXkud2F2JyxcbiAgICAgICAgZm9yYWdlOiAnYXNzZXRzL2F1ZGlvL3NmeF9mb3JhZ2Uud2F2JyxcbiAgICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICAgICAgICBkZWZlYXQ6ICdhc3NldHMvYXVkaW8vc2Z4X2RlZmVhdC53YXYnLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghYmdtU3RhcnRlZCAmJiAhYXVkaW8uaXNNdXRlZCgpKSB7XG4gICAgICBiZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIGF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgcGxheVNmeCA9IChrZXk6IHN0cmluZykgPT4ge1xuICAgIGlmICghYXVkaW9Mb2FkZWQgfHwgYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG4gICAgYXVkaW8ucGxheVNmeChrZXksIHsgdm9sdW1lOiAwLjY1LCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH07XG5cbiAgLy8gSHlkcmF0ZSBwZXJzaXN0ZW50IHJlY29yZHNcbiAgY29uc3QgcHJvZmlsZSA9IGF3YWl0IGxvYWRTdGF0ZTxTYXZlZFByb2ZpbGU+KCdzdGVwcGVfcmVjb25fcHJvZmlsZScsIERFRkFVTFRfUFJPRklMRSk7XG4gIGlmIChwcm9maWxlICYmIHR5cGVvZiBwcm9maWxlID09PSAnb2JqZWN0Jykge1xuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUocHJvZmlsZS5oaWdoU2NvcmUpKSB7XG4gICAgICBzaW0uaGlnaFNjb3JlID0gcHJvZmlsZS5oaWdoU2NvcmU7XG4gICAgfVxuICAgIGlmIChBcnJheS5pc0FycmF5KHByb2ZpbGUuc2VlbkNvbmNlcHRzKSkge1xuICAgICAgZm9yIChjb25zdCBjIG9mIHByb2ZpbGUuc2VlbkNvbmNlcHRzKSBzaW0uc2VlbkNvbmNlcHRzLmFkZChjKTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBwZXJzaXN0UHJvZmlsZSA9ICgpID0+IHtcbiAgICB2b2lkIHNhdmVTdGF0ZSgnc3RlcHBlX3JlY29uX3Byb2ZpbGUnLCB7XG4gICAgICBoaWdoU2NvcmU6IE1hdGgubWF4KHNpbS5oaWdoU2NvcmUsIHNpbS5zY29yZSksXG4gICAgICBzZWVuQ29uY2VwdHM6IEFycmF5LmZyb20oc2ltLnNlZW5Db25jZXB0cyksXG4gICAgfSk7XG4gIH07XG5cbiAgcmVnaXN0ZXJBdXRvU2F2ZShcbiAgICAoKSA9PiAoe1xuICAgICAgc3RlcHBlX3JlY29uX3Byb2ZpbGU6IHtcbiAgICAgICAgaGlnaFNjb3JlOiBNYXRoLm1heChzaW0uaGlnaFNjb3JlLCBzaW0uc2NvcmUpLFxuICAgICAgICBzZWVuQ29uY2VwdHM6IEFycmF5LmZyb20oc2ltLnNlZW5Db25jZXB0cyksXG4gICAgICB9LFxuICAgIH0pLFxuICAgIHsgaW50ZXJ2YWxNczogMTIwMDAgfSxcbiAgKTtcblxuICBjb25zdCB1aSA9IG5ldyBVSUNvbnRyb2xsZXIoe1xuICAgIHNpbSxcbiAgICByZW5kZXJlcixcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIHZvaWQgZW5zdXJlQXVkaW9TdGFydGVkKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIGlmICghbXV0ZWQgJiYgIWJnbVN0YXJ0ZWQgJiYgYXVkaW9Mb2FkZWQpIHtcbiAgICAgICAgYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgIGF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDQwMCB9KTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIG9uU2Z4OiBwbGF5U2Z4LFxuICAgIG9uU3RhcnRDYW1wYWlnbjogKHdpdGhUdXRvcmlhbCkgPT4ge1xuICAgICAgdm9pZCBlbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHBsYXlTZngoJ3J1c3RsZScpO1xuICAgICAgc2ltLnJlc2V0Q2FtcGFpZ24odHJ1ZSk7XG4gICAgICB1aS5zZXRJbnRlcmFjdGlvbk1vZGUoJ21hcmNoJyk7XG4gICAgICB1aS5zdGFydFR1dG9yaWFsKHdpdGhUdXRvcmlhbCk7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICBvblJlc3RhcnRDYW1wYWlnbjogKCkgPT4ge1xuICAgICAgdm9pZCBlbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHBsYXlTZngoJ3J1c3RsZScpO1xuICAgICAgc2ltLnJlc2V0Q2FtcGFpZ24odHJ1ZSk7XG4gICAgICB1aS5zZXRJbnRlcmFjdGlvbk1vZGUoJ21hcmNoJyk7XG4gICAgICB1aS5zdGFydFR1dG9yaWFsKGZhbHNlKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICB9KTtcblxuICBzaW0ub25TZnggPSBwbGF5U2Z4O1xuICBzaW0ub25Db25jZXB0VHJpZ2dlcmVkID0gKGNvbmNlcHRJZCkgPT4ge1xuICAgIHVpLnNob3dDb25jZXB0KGNvbmNlcHRJZCk7XG4gICAgcGVyc2lzdFByb2ZpbGUoKTtcbiAgfTtcbiAgc2ltLm9uU3RhdGVDaGFuZ2VkID0gKCkgPT4ge1xuICAgIGlmIChzaW0uc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICBwZXJzaXN0UHJvZmlsZSgpO1xuICAgIH1cbiAgICB1aS5zeW5jKCk7XG4gIH07XG5cbiAgLy8gVW5sb2NrIGF1ZGlvIG9uIGZpcnN0IHBvaW50ZXIgaW50ZXJhY3Rpb25cbiAgY29uc3QgdW5sb2NrT25jZSA9ICgpID0+IHtcbiAgICB2b2lkIGVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHVubG9ja09uY2UpO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrT25jZSk7XG4gIH07XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHVubG9ja09uY2UsIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB1bmxvY2tPbmNlLCB7IHBhc3NpdmU6IHRydWUgfSk7XG5cbiAgLy8gQ2FudmFzIHBvaW50ZXIgaW50ZXJhY3Rpb25zIChjbGljayAvIHRhcCBjb29yZGluYXRlIGdyaWQpXG4gIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIChldikgPT4ge1xuICAgIHJlbmRlcmVyLmhvdmVyVGlsZSA9IHJlbmRlcmVyLnNjcmVlblRvR3JpZChldi5jbGllbnRYLCBldi5jbGllbnRZKTtcbiAgfSk7XG5cbiAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJsZWF2ZScsICgpID0+IHtcbiAgICByZW5kZXJlci5ob3ZlclRpbGUgPSBudWxsO1xuICB9KTtcblxuICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZXYpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgdGlsZSA9IHJlbmRlcmVyLnNjcmVlblRvR3JpZChldi5jbGllbnRYLCBldi5jbGllbnRZKTtcbiAgICBpZiAoIXRpbGUpIHJldHVybjtcblxuICAgIC8vIENoZWNrIGlmIHBsYXllciB0YXBwZWQvY2xpY2tlZCBhbiBhbGxpZWQgdW5pdCBkaXJlY3RseSB0byBzZWxlY3QgaXRcbiAgICBjb25zdCBjbGlja2VkQWxseSA9IHNpbS5nZXRBbGxpZXMoKS5maW5kKChhKSA9PiBhLmNvbCA9PT0gdGlsZS5jb2wgJiYgYS5yb3cgPT09IHRpbGUucm93KTtcbiAgICBpZiAoY2xpY2tlZEFsbHkgJiYgY2xpY2tlZEFsbHkuaWQgIT09IHNpbS5zZWxlY3RlZFVuaXRJZCAmJiByZW5kZXJlci5pbnRlcmFjdGlvbk1vZGUgIT09ICdyZWNvbicpIHtcbiAgICAgIHNpbS5zZWxlY3RlZFVuaXRJZCA9IGNsaWNrZWRBbGx5LmlkO1xuICAgICAgcGxheVNmeCgncnVzdGxlJyk7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHJlbmRlcmVyLmludGVyYWN0aW9uTW9kZSA9PT0gJ3JlY29uJykge1xuICAgICAgc2ltLnJvdGF0ZVVuaXRDb25lKHNpbS5zZWxlY3RlZFVuaXRJZCwgdGlsZS5jb2wsIHRpbGUucm93KTtcbiAgICAgIHVpLnNldEludGVyYWN0aW9uTW9kZSgnbWFyY2gnKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocmVuZGVyZXIuaW50ZXJhY3Rpb25Nb2RlID09PSAnbWFyY2gnKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5wbG90T3JkZXIoc2ltLnNlbGVjdGVkVW5pdElkLCAnbWFyY2gnLCB0aWxlKTtcbiAgICAgIGlmIChvaykgdWkuc3luYygpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRGVza3RvcCBrZXlib2FyZCBzaG9ydGN1dHMgKDEvMi8zIHNlbGVjdCBkZXRhY2htZW50LCBTcGFjZS9FbnRlciBhZHZhbmNlIGRheSwgTSBtdXRlKVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoZXYua2V5ID09PSAnMScpIHtcbiAgICAgIHNpbS5zZWxlY3RlZFVuaXRJZCA9ICd2YW5ndWFyZCc7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICcyJykge1xuICAgICAgc2ltLnNlbGVjdGVkVW5pdElkID0gJ2NlbnRlcic7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICczJykge1xuICAgICAgc2ltLnNlbGVjdGVkVW5pdElkID0gJ3JlYXInO1xuICAgICAgdWkuc3luYygpO1xuICAgIH0gZWxzZSBpZiAoZXYua2V5ID09PSAnRW50ZXInIHx8IGV2LmtleSA9PT0gJyAnKSB7XG4gICAgICBjb25zdCBtb2RhbE9wZW4gPVxuICAgICAgICAhZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtbW9kYWwnKSEuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fFxuICAgICAgICAhZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gICAgICBpZiAoIW1vZGFsT3Blbikge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzaW0uYWR2YW5jZURheSgpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZXYua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdtJykge1xuICAgICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSEudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdBdWRpbzogT2ZmJyA6ICdBdWRpbzogT24nO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gUmVzcG9uc2l2ZSByZXNpemUgbGlzdGVuZXJcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHtcbiAgICByZW5kZXJlci5yZXNpemUoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwID0gMSAvIDYwO1xuICAgICAgbGV0IHJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgICAgd2hpbGUgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbihzdGVwLCByZW1haW5pbmcpO1xuICAgICAgICBzaW0uc3RlcFZpc3VhbHMoZHQpO1xuICAgICAgICByZW1haW5pbmcgLT0gZHQ7XG4gICAgICB9XG4gICAgICByZW5kZXJlci5yZW5kZXIoc2ltKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgfSxcbiAgICBhZHZhbmNlRGF5KCkge1xuICAgICAgc2ltLmFkdmFuY2VEYXkoKTtcbiAgICB9LFxuICAgIHNlbGVjdFVuaXQoaWQ6IHN0cmluZykge1xuICAgICAgc2ltLnNlbGVjdGVkVW5pdElkID0gaWQ7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUod2l0aFR1dG9yaWFsID0gZmFsc2UpIHtcbiAgICAgIHNpbS5yZXNldENhbXBhaWduKHRydWUpO1xuICAgICAgdWkuc2V0SW50ZXJhY3Rpb25Nb2RlKCdtYXJjaCcpO1xuICAgICAgdWkuc3RhcnRUdXRvcmlhbCh3aXRoVHV0b3JpYWwpO1xuICAgICAgdWkuc3luYygpO1xuICAgIH0sXG4gIH07XG5cbiAgLy8gTWFpbiByZW5kZXIgbG9vcFxuICBsZXQgbGFzdFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgY29uc3QgbG9vcCA9IChub3c6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4xLCBNYXRoLm1heCgwLCAobm93IC0gbGFzdFRpbWUpIC8gMTAwMCkpO1xuICAgIGxhc3RUaW1lID0gbm93O1xuICAgIHNpbS5zdGVwVmlzdWFscyhkdCk7XG4gICAgcmVuZGVyZXIucmVuZGVyKHNpbSk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGxvb3ApO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iXSwKICAibWFwcGluZ3MiOiAiOztBQTREQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIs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
