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

  // src/education.ts
  var TUTORIAL_STEPS = [
    {
      id: 0,
      title: "Step 1 of 4: Read the Blueprint",
      body: "Welcome, Chief Engineer! Your goal is to connect the West Bank (W) to the East Bank (E) across the Saj\xF3 River. Blue arrows show the water current flowing north to south.",
      hint: 'Select "Pontoon" below and tap 2 glowing river cells on row 4 to float your first supports.',
      targetTool: "pontoon",
      highlightCells: [
        { c: 4, r: 4 },
        { c: 7, r: 4 }
      ]
    },
    {
      id: 1,
      title: "Step 2 of 4: Place Pontoon Supports",
      body: "Pontoons are floating wooden boats linked under a bridge. They hold up the heavy roadway so long spans do not sag or snap under supply wagons.",
      hint: "Place at least 2 Pontoons in the river (try cells C4 and C7 on the highlighted center line).",
      targetTool: "pontoon",
      highlightCells: [
        { c: 4, r: 4 },
        { c: 7, r: 4 }
      ]
    },
    {
      id: 2,
      title: "Step 3 of 4: Lay Truss Spans Across",
      body: "Now connect the West Abutment (W) to the East Abutment (E) using Truss Spans. Triangles inside each truss share weight evenly across your pontoons!",
      hint: 'Select "Truss Span" and tap or drag across row 4 from column 2 to column 9.',
      targetTool: "truss",
      highlightCells: [
        { c: 2, r: 4 },
        { c: 3, r: 4 },
        { c: 4, r: 4 },
        { c: 5, r: 4 },
        { c: 6, r: 4 },
        { c: 7, r: 4 },
        { c: 8, r: 4 },
        { c: 9, r: 4 }
      ]
    },
    {
      id: 3,
      title: "Step 4 of 4: Run a Stress Test!",
      body: "Watch the color-coded stress zones: Green means safe, Amber means heavy strain, and Red means danger. Send simulated wagons across to test your design!",
      hint: 'Click "Run Stress Test" in the bottom-right corner to test your bridge.',
      highlightAction: "test"
    }
  ];
  var CONCEPT_WIZARDS = {
    truss_pontoon: {
      id: "truss_pontoon",
      badge: "CONCEPT: LOAD & TRUSSES",
      title: "Pontoons & Triangle Trusses",
      plainDefinition: "A pontoon is a floating support boat, and a truss is a wooden frame built from triangles. Because triangles cannot wobble out of shape, trusses spread heavy wagon weight safely across the water.",
      howToApply: "Space your Pontoons evenly every 2\u20133 cells. If a Truss Span stretches too far without a support underneath, it bends and turns yellow or red.",
      realWorldLink: "Modern emergency bridges, floating highway bridges (like Seattle\u2019s SR 520), and roof rafters all rely on triangle trusses to stay strong while staying light.",
      keyFormula: "Safety Factor = Bridge Load Capacity \xF7 Wagon Weight (Aim for 1.25+)"
    },
    anchor_drift: {
      id: "anchor_drift",
      badge: "CONCEPT: CURRENT DRIFT & ANCHORS",
      title: "Fighting River Current with Anchor Angles",
      plainDefinition: "Fast-moving water pushes sideways against floating pontoons\u2014this sideways push is called Current Drift. Anchor Cables tied upstream pull back against the river like kite strings in the wind.",
      howToApply: 'Select "Anchor Cable" and tap any Pontoon to tie an upstream cable. Adjust the Anchor Angle slider near 40\xB0\u201350\xB0: too shallow slips sideways, too steep loses upstream pull!',
      realWorldLink: "Suspension bridges, sailboats, and mountain tents all use diagonal guy-wires at carefully chosen angles to resist wind and water forces.",
      keyFormula: "Upstream Resistance = Cable Tension \xD7 cos(Angle) \xD7 Stability Factor"
    },
    flood_surge: {
      id: "flood_surge",
      badge: "CONCEPT: SEASONAL FLOODING",
      title: "Surviving a Spring Flood Surge",
      plainDefinition: "When mountain snow melts in spring, river speed jumps dramatically. Because water force grows with the square of speed (2\xD7 faster water = 4\xD7 stronger push!), bridges need extra safety margins.",
      howToApply: 'Place Pontoons on rocky riverbed markers (diamond icons) where anchors grip best, add upstream Anchor Cables, and toggle "Flood Surge" to test peak water flow.',
      realWorldLink: 'Civil engineers design real bridges for "100-year flood" levels so sudden storms do not wash away piers or decks.',
      keyFormula: "Water Drag Force \u221D (River Speed)\xB2 \u2014 small speed jumps create big forces!"
    },
    prefab_ford: {
      id: "prefab_ford",
      badge: "CONCEPT: PREFAB SPANS & FLANK-FORDS",
      title: "Narrow Gorges, Prefab Spans & Crossing Strategy",
      plainDefinition: "Prefabricated Spans are pre-built heavy timber modules that leap across rocky gorges with higher load strength. A Flank-Ford is a shallow gravel crossing where scouts wade across at an angle to split traffic.",
      howToApply: "Use Prefab Spans across deep gorge gaps between rocky piers, then compare Crossing Strategies (Direct Main Bridge, Upstream Angled Bridge, or Split Bridge + Flank-Ford) to see how geometry changes timing and safety.",
      realWorldLink: "Today\u2019s bridge builders pre-assemble massive steel sections off-site (modular construction) to span canyons and busy highways quickly and safely.",
      keyFormula: "Total Crossing Time depends on both Bridge Capacity and Flank-Ford Approach Angle."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Pontoon Support",
      category: "Structure",
      plainMeaning: "A buoyant wooden boat or float anchored in the river to hold up the bridge deck from below.",
      inGameTip: "Place pontoons every 2\u20133 tiles, or directly on Rocky Riverbed diamonds for extra grip.",
      realWorldExample: "Floating pontoon bridges are used across deep lakes where concrete pillars cannot reach the bottom."
    },
    {
      term: "Truss Span",
      category: "Structure",
      plainMeaning: "A bridge roadway built with interlocking wooden triangles that share weight evenly.",
      inGameTip: "Connect from the West Bank (W) to East Bank (E). Long unsupported stretches turn amber or red.",
      realWorldExample: "Railroad bridges, cranes, and stadium roofs use triangle trusses to carry huge loads."
    },
    {
      term: "Prefabricated Span",
      category: "Structure",
      plainMeaning: "A pre-built, reinforced truss section assembled on shore and hoisted into place over deep gorges.",
      inGameTip: "Costs more budget than a standard truss, but handles much heavier wagon loads and wider gaps.",
      realWorldExample: "Modern modular bridges (like Bailey bridges) can be assembled in hours after natural disasters."
    },
    {
      term: "Load Capacity (Tons)",
      category: "Structure",
      plainMeaning: "The maximum weight a bridge can safely support at one time before beams bend or break.",
      inGameTip: "Must exceed the scenario\u2019s Required Load with extra margin for a safe Safety Factor.",
      realWorldExample: 'Highway signs showing "Weight Limit: 20 Tons" tell truck drivers the bridge\u2019s safe load capacity.'
    },
    {
      term: "Current Drift (%)",
      category: "Hydrology",
      plainMeaning: "How far sideways the flowing river pushes your floating bridge downstream.",
      inGameTip: "Keep drift below the red limit by attaching upstream Anchor Cables and using rocky riverbed foundations.",
      realWorldExample: "Swimmers and boats crossing a river must aim slightly upstream so the current does not carry them off target."
    },
    {
      term: "Anchor Cable & Angle",
      category: "Geometry",
      plainMeaning: "A strong rope or iron chain tied from a pontoon to an upstream riverbed anchor at a chosen angle.",
      inGameTip: "Angles around 40\xB0\u201350\xB0 give the strongest balance of upstream pull and sideways stability.",
      realWorldExample: "Radio towers and tent stakes use angled lines to stay upright in strong gusts."
    },
    {
      term: "Approach Angle (\xB0)",
      category: "Geometry",
      plainMeaning: "The angle at which wagons enter the bridge or scouts wade across a shallow ford relative to the river current.",
      inGameTip: "A smooth approach angle reduces lateral shear on the bridge and helps convoys cross faster.",
      realWorldExample: "Highway on-ramps curve gently so vehicles can merge smoothly without sharp, stressful turns."
    },
    {
      term: "Safety Factor",
      category: "Structure",
      plainMeaning: "How many times stronger your bridge is than the minimum needed. 1.00 is right on the edge; 1.25+ gives a safe cushion.",
      inGameTip: "Aim for Green (1.25 or higher) so unexpected bumps or flood surges will not cause failure.",
      realWorldExample: "Elevator cables are built with a Safety Factor of 8 or more so they stay safe even under sudden stops."
    },
    {
      term: "Flood Surge",
      category: "Hydrology",
      plainMeaning: "A sudden wave of faster, deeper water caused by heavy rain or melting mountain snow.",
      inGameTip: "Test your Scenario 2 & 3 bridges with Flood Surge ON to verify your cables hold in peak currents.",
      realWorldExample: "Dams and river gauges warn towns downstream when spring snowmelt raises river velocity."
    },
    {
      term: "Flank-Ford Timing",
      category: "Strategy",
      plainMeaning: "Using a shallow rocky shoal (ford) alongside the main bridge so lighter groups can cross simultaneously at an angle.",
      inGameTip: "In Scenario 3, compare Direct Bridge vs. Split Bridge + Flank-Ford to see how dividing traffic cuts crossing time and deck load.",
      realWorldExample: "City planners pair main bridges with ferries or bypass lanes to prevent traffic bottlenecks."
    }
  ];

  // src/scenarios.ts
  function buildGrid(cols, rows, waterCols, baseSpeed, rocks, fords, westAbutment, eastAbutment, speedBoostCols = []) {
    const rockSet = new Set(rocks.map(([c, r]) => `${c},${r}`));
    const fordSet = new Set(fords.map(([c, r]) => `${c},${r}`));
    const boostSet = new Set(speedBoostCols);
    const [wMin, wMax] = waterCols;
    const midC = (wMin + wMax) / 2;
    const halfSpan = Math.max(1, (wMax - wMin) / 2);
    const cells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let terrain = "water";
        let currentSpeed = 0;
        let depth = 0;
        if (c < wMin) {
          terrain = "bank_west";
        } else if (c > wMax) {
          terrain = "bank_east";
        } else {
          const key = `${c},${r}`;
          const distFromMid = Math.abs(c - midC) / halfSpan;
          const profile = 1 - 0.35 * distFromMid * distFromMid;
          const boost = boostSet.has(c) ? 1.22 : 1;
          if (rockSet.has(key)) {
            terrain = "rock";
            depth = 1.6;
            currentSpeed = Number((baseSpeed * profile * 0.9 * boost).toFixed(2));
          } else if (fordSet.has(key)) {
            terrain = "ford";
            depth = 0.85;
            currentSpeed = Number((baseSpeed * 0.62).toFixed(2));
          } else {
            terrain = "water";
            depth = Number((3.8 - 1.4 * distFromMid).toFixed(1));
            currentSpeed = Number((baseSpeed * profile * boost).toFixed(2));
          }
        }
        const cell = { c, r, terrain, currentSpeed, depth };
        if (c === westAbutment.c && r === westAbutment.r) {
          cell.isAbutment = "west";
        } else if (c === eastAbutment.c && r === eastAbutment.r) {
          cell.isAbutment = "east";
        }
        cells.push(cell);
      }
    }
    return cells;
  }
  var SCENARIOS = [
    {
      id: 1,
      code: "PLAN I",
      title: "Main Crossing: Pontoon Bridge",
      subtitle: "Steady Current \xB7 Wide River Channel",
      yearLabel: "SAJ\xD3 RIVER \xB7 APRIL 1241",
      briefing: "Build a pontoon-supported truss bridge from West Bank (W) to East Bank (E) strong enough to carry 12 tons of supply wagons across a steady spring current.",
      cols: 12,
      rows: 8,
      budget: 145,
      requiredLoadTons: 12,
      maxDriftPct: 28,
      requiredSafetyFactor: 1.25,
      baseCurrentSpeed: 2.2,
      floodMultiplier: 1,
      supportsFloodSurge: false,
      supportsStrategy: false,
      unlockedTools: ["pontoon", "truss", "erase"],
      westAbutment: { c: 1, r: 4 },
      eastAbutment: { c: 10, r: 4 },
      cells: buildGrid(
        12,
        8,
        [2, 9],
        2.2,
        [
          [4, 4],
          [7, 4]
        ],
        [],
        { c: 1, r: 4 },
        { c: 10, r: 4 }
      ),
      historicalNote: "In 1241, the main stone-and-timber crossing over the Saj\xF3 River was a vital narrow choke point. Engineers had to balance rapid bridge assembly with enough floating supports to hold supply carts.",
      realWorldConnection: "Modern floating pontoon bridges use the same spacing math: placing buoyancy supports at regular intervals keeps deck bending well within safe limits.",
      introConcept: "truss_pontoon"
    },
    {
      id: 2,
      code: "PLAN II",
      title: "Rapid Current & Flood Surge",
      subtitle: "Swift Mid-Channel \xB7 Upstream Anchor Cables",
      yearLabel: "SPRING SNOWMELT \xB7 SAJ\xD3 CHANNEL",
      briefing: "Snowmelt has accelerated the Saj\xF3 current! Build a 16-ton crossing anchored to rocky foundations with angled upstream Anchor Cables so it survives a Seasonal Flood Surge.",
      cols: 12,
      rows: 8,
      budget: 185,
      requiredLoadTons: 16,
      maxDriftPct: 25,
      requiredSafetyFactor: 1.25,
      baseCurrentSpeed: 3.7,
      floodMultiplier: 1.48,
      supportsFloodSurge: true,
      supportsStrategy: false,
      unlockedTools: ["pontoon", "truss", "cable", "erase"],
      westAbutment: { c: 1, r: 4 },
      eastAbutment: { c: 10, r: 4 },
      cells: buildGrid(
        12,
        8,
        [2, 9],
        3.7,
        [
          [4, 3],
          [4, 4],
          [7, 4],
          [7, 5]
        ],
        [],
        { c: 1, r: 4 },
        { c: 10, r: 4 },
        [5, 6]
      ),
      historicalNote: "Spring thaw along the Saj\xF3 Valley turned calm crossings into rushing torrents. Anchoring pontoons upstream at ~45\xB0 prevented currents from bowing and snapping the roadway.",
      realWorldConnection: "Engineers use vector decomposition (breaking diagonal cable force into upstream and sideways components) to brace bridges, dams, and offshore platforms against floods.",
      introConcept: "anchor_drift"
    },
    {
      id: 3,
      code: "PLAN III",
      title: "Narrow Gorge & Flank-Ford Timing",
      subtitle: "Prefabricated Spans \xB7 Historical Strategy Comparison",
      yearLabel: "SAJ\xD3 GORGE & SOUTHERN SHOAL \xB7 1241",
      briefing: "Span a swift rocky gorge for 20-ton convoys using Prefabricated Spans and Anchor Cables. Compare Direct Main Bridge vs. Split Bridge + Flank-Ford timing to find the safest, fastest crossing!",
      cols: 12,
      rows: 8,
      budget: 220,
      requiredLoadTons: 20,
      maxDriftPct: 22,
      requiredSafetyFactor: 1.3,
      baseCurrentSpeed: 4.3,
      floodMultiplier: 1.38,
      supportsFloodSurge: true,
      supportsStrategy: true,
      unlockedTools: ["pontoon", "truss", "prefab", "cable", "erase"],
      westAbutment: { c: 2, r: 3 },
      eastAbutment: { c: 9, r: 3 },
      cells: buildGrid(
        12,
        8,
        [3, 8],
        4.3,
        [
          [4, 3],
          [7, 3],
          [5, 2]
        ],
        [
          [3, 6],
          [4, 6],
          [5, 5],
          [6, 5],
          [7, 6],
          [8, 6]
        ],
        { c: 2, r: 3 },
        { c: 9, r: 3 },
        [5, 6]
      ),
      fordPath: [
        { c: 2, r: 6 },
        { c: 3, r: 6 },
        { c: 4, r: 6 },
        { c: 5, r: 5 },
        { c: 6, r: 5 },
        { c: 7, r: 6 },
        { c: 8, r: 6 },
        { c: 9, r: 6 }
      ],
      historicalNote: "At the Battle of Mohi (1241), crossing only the narrow main bridge created a severe bottleneck. Flanking across shallow gravel fords at an oblique angle divided traffic and changed the timing of the entire crossing.",
      realWorldConnection: "Modern transport planners combine high-capacity modular bridges with parallel bypass routes to balance structural load, travel time, and safety.",
      introConcept: "prefab_ford"
    }
  ];
  var TOOL_COSTS = {
    pontoon: 14,
    truss: 10,
    prefab: 18,
    cable: 8
  };

  // src/physics.ts
  function coordKey(c, r) {
    return `${c},${r}`;
  }
  function getCell(scenario, c, r) {
    if (c < 0 || c >= scenario.cols || r < 0 || r >= scenario.rows) return void 0;
    return scenario.cells[r * scenario.cols + c];
  }
  function findBridgePath(scenario, pieces) {
    const start = scenario.westAbutment;
    const goal = scenario.eastAbutment;
    const startKey = coordKey(start.c, start.r);
    const goalKey = coordKey(goal.c, goal.r);
    const queue = [start];
    const parent = /* @__PURE__ */ new Map();
    parent.set(startKey, null);
    const dirs = [
      { dc: 1, dr: 0 },
      { dc: -1, dr: 0 },
      { dc: 0, dr: -1 },
      { dc: 0, dr: 1 }
    ];
    while (queue.length > 0) {
      const cur = queue.shift();
      const curKey = coordKey(cur.c, cur.r);
      if (curKey === goalKey) {
        const path = [];
        let node = cur;
        while (node) {
          path.push(node);
          node = parent.get(coordKey(node.c, node.r)) ?? null;
        }
        path.reverse();
        return path;
      }
      for (const d of dirs) {
        const nc = cur.c + d.dc;
        const nr = cur.r + d.dr;
        const nKey = coordKey(nc, nr);
        if (parent.has(nKey)) continue;
        const cell = getCell(scenario, nc, nr);
        if (!cell) continue;
        const isGoal = nKey === goalKey;
        const piece = pieces.get(nKey);
        const hasDeck = piece && piece.spanType !== "none";
        if (isGoal || hasDeck) {
          parent.set(nKey, cur);
          queue.push({ c: nc, r: nr });
        }
      }
    }
    return null;
  }
  function computeBudgetUsed(pieces) {
    let total = 0;
    for (const p of pieces.values()) {
      if (p.hasPontoon) total += TOOL_COSTS.pontoon;
      if (p.spanType === "truss") total += TOOL_COSTS.truss;
      if (p.spanType === "prefab") total += TOOL_COSTS.prefab;
      if (p.hasCable) total += TOOL_COSTS.cable;
    }
    return total;
  }
  function evaluateBridge(scenario, pieces, floodSurgeActive, strategy, activeWagonCells) {
    const budgetUsed = computeBudgetUsed(pieces);
    const path = findBridgePath(scenario, pieces);
    const connected = path !== null;
    const floodMult = floodSurgeActive && scenario.supportsFloodSurge ? scenario.floodMultiplier : 1;
    const effectiveRequiredLoad = scenario.supportsStrategy && strategy === "split_ford" ? Math.round(scenario.requiredLoadTons * 0.82 * 10) / 10 : scenario.requiredLoadTons;
    const strategyDriftFactor = scenario.supportsStrategy && strategy === "main_angled" ? 0.86 : 1;
    const supports = [
      { c: scenario.westAbutment.c, r: scenario.westAbutment.r, isRock: true },
      { c: scenario.eastAbutment.c, r: scenario.eastAbutment.r, isRock: true }
    ];
    for (const p of pieces.values()) {
      if (p.hasPontoon) {
        const cell = getCell(scenario, p.c, p.r);
        supports.push({ c: p.c, r: p.r, isRock: cell?.terrain === "rock" });
      }
    }
    const stresses = /* @__PURE__ */ new Map();
    let minSpanCapacity = Infinity;
    let totalDriftForce = 0;
    let pontoonCount = 0;
    let totalAngleOffset = 0;
    let spanCount = 0;
    for (const [key, piece] of pieces.entries()) {
      const cell = getCell(scenario, piece.c, piece.r);
      if (!cell) continue;
      let loadStress = 0.15;
      let driftStress = 0.1;
      let reason = "Within safe drafting tolerance.";
      if (piece.spanType !== "none") {
        spanCount++;
        let minDist = Infinity;
        let nearestOnRock = false;
        for (const s of supports) {
          const d = Math.abs(s.c - piece.c) + Math.abs(s.r - piece.r);
          if (d < minDist) {
            minDist = d;
            nearestOnRock = s.isRock;
          }
        }
        const isPrefab = piece.spanType === "prefab";
        let baseCap;
        if (isPrefab) {
          baseCap = minDist === 0 ? 38 : minDist === 1 ? 32 : minDist === 2 ? 24 : minDist === 3 ? 15 : 9;
        } else {
          baseCap = minDist === 0 ? 25 : minDist === 1 ? 20 : minDist === 2 ? 12.5 : minDist === 3 ? 7.5 : 4.5;
        }
        if (nearestOnRock && minDist <= 1) {
          baseCap *= 1.15;
        }
        const liveFactor = activeWagonCells && activeWagonCells.has(key) ? 1.14 : 1;
        const effectiveCap = baseCap / liveFactor;
        if (effectiveCap < minSpanCapacity) {
          minSpanCapacity = effectiveCap;
        }
        loadStress = effectiveRequiredLoad / Math.max(1, effectiveCap);
        if (loadStress >= 0.92) {
          reason = isPrefab ? `Long unsupported gap at C${piece.c}-R${piece.r}. Add a Pontoon Support nearby.` : `Unsupported truss span at C${piece.c}-R${piece.r} is bending under ${effectiveRequiredLoad}t load. Add a Pontoon or Prefab Span!`;
        } else if (loadStress >= 0.68) {
          reason = `Moderate bending load at C${piece.c}-R${piece.r} (unsupported distance ${minDist}).`;
        }
        totalAngleOffset += Math.abs(piece.r - scenario.westAbutment.r);
      }
      if (piece.hasPontoon) {
        pontoonCount++;
        const v = cell.currentSpeed * floodMult;
        let rawDrift = v * v * 2.15 * strategyDriftFactor;
        if (cell.terrain === "rock") {
          rawDrift *= 0.56;
        }
        if (piece.hasCable) {
          const rad = piece.cableAngle * Math.PI / 180;
          const angleEfficiency = Math.max(0.35, Math.sin(2 * rad));
          const reduction = 0.72 * angleEfficiency;
          rawDrift *= 1 - reduction;
        }
        totalDriftForce += rawDrift;
        driftStress = rawDrift / Math.max(8, scenario.maxDriftPct * 0.95);
        if (driftStress >= 0.92 && driftStress >= loadStress) {
          if (!piece.hasCable && scenario.unlockedTools.includes("cable")) {
            reason = `Swift current (${v.toFixed(1)} m/s) pushing Pontoon C${piece.c}-R${piece.r} downstream! Attach an upstream Anchor Cable.`;
          } else if (piece.hasCable && (piece.cableAngle < 32 || piece.cableAngle > 58)) {
            reason = `Anchor Cable at C${piece.c}-R${piece.r} is at ${piece.cableAngle}\xB0. Adjust closer to 45\xB0 for maximum upstream grip!`;
          } else {
            reason = `Heavy current drag at C${piece.c}-R${piece.r}. Use Rocky Riverbed diamonds or upstream cables.`;
          }
        }
      }
      const combined = Math.max(loadStress, driftStress);
      const zone = combined >= 0.94 ? "critical" : combined >= 0.66 ? "moderate" : "safe";
      stresses.set(key, {
        key,
        c: piece.c,
        r: piece.r,
        loadStress,
        driftStress,
        combined,
        zone,
        reason
      });
    }
    const loadCapacityTons = spanCount === 0 || !Number.isFinite(minSpanCapacity) ? 0 : Math.round(minSpanCapacity * 10) / 10;
    let currentDriftPct = 0;
    if (pontoonCount > 0) {
      currentDriftPct = Math.round(totalDriftForce / pontoonCount * 10) / 10;
    } else if (spanCount > 0) {
      currentDriftPct = Math.round(scenario.baseCurrentSpeed * floodMult * 8.5 * 10) / 10;
    }
    let approachAngleDeg = 90;
    if (spanCount > 0) {
      const avgRowOffset = totalAngleOffset / spanCount;
      approachAngleDeg = Math.round(90 - Math.min(28, avgRowOffset * 9));
    }
    if (scenario.supportsStrategy && strategy === "main_angled") {
      approachAngleDeg = 76;
    } else if (scenario.supportsStrategy && strategy === "split_ford") {
      approachAngleDeg = 68;
    }
    let safetyFactor = 0;
    if (connected && loadCapacityTons > 0) {
      const loadSF = loadCapacityTons / Math.max(1, effectiveRequiredLoad);
      const driftSF = scenario.maxDriftPct / Math.max(1, currentDriftPct);
      safetyFactor = Math.round(Math.min(loadSF, driftSF) * 100) / 100;
    }
    let crossingTimeMin = 42;
    let fordBonusPct = 0;
    if (scenario.supportsStrategy) {
      if (strategy === "split_ford") {
        crossingTimeMin = 24;
        fordBonusPct = 43;
      } else if (strategy === "main_angled") {
        crossingTimeMin = 34;
        fordBonusPct = 19;
      } else {
        crossingTimeMin = 44;
        fordBonusPct = 0;
      }
    } else {
      crossingTimeMin = Math.max(20, 38 - pontoonCount * 2);
    }
    let weakestElement = null;
    for (const st of stresses.values()) {
      if (!weakestElement || st.combined > weakestElement.combined) {
        weakestElement = st;
      }
    }
    const budgetOk = budgetUsed <= scenario.budget;
    const passed = connected && budgetOk && loadCapacityTons >= effectiveRequiredLoad && currentDriftPct <= scenario.maxDriftPct && safetyFactor >= scenario.requiredSafetyFactor;
    let summaryDiagnosis = "Place Pontoons and Truss Spans from West (W) to East (E).";
    if (!connected) {
      summaryDiagnosis = "Bridge is incomplete \u2014 connect a continuous span from West Bank (W) to East Bank (E).";
    } else if (!budgetOk) {
      summaryDiagnosis = `Over drafting budget (${budgetUsed}/${scenario.budget}). Erase extra pieces to stay within materials.`;
    } else if (currentDriftPct > scenario.maxDriftPct) {
      summaryDiagnosis = weakestElement?.reason || `Current Drift (${currentDriftPct}%) exceeds the ${scenario.maxDriftPct}% safe limit. Add upstream Anchor Cables!`;
    } else if (loadCapacityTons < effectiveRequiredLoad || safetyFactor < scenario.requiredSafetyFactor) {
      summaryDiagnosis = weakestElement?.reason || `Safety Factor (${safetyFactor.toFixed(2)}) is below ${scenario.requiredSafetyFactor.toFixed(2)}. Add Pontoon Supports or Prefab Spans to shorten unsupported gaps!`;
    } else {
      summaryDiagnosis = `Blueprint verified! Safety Factor ${safetyFactor.toFixed(2)}\xD7 exceeds the ${scenario.requiredSafetyFactor.toFixed(2)}\xD7 target.`;
    }
    return {
      connected,
      loadCapacityTons,
      requiredLoadTons: effectiveRequiredLoad,
      currentDriftPct,
      maxDriftPct: scenario.maxDriftPct,
      approachAngleDeg,
      safetyFactor,
      requiredSafetyFactor: scenario.requiredSafetyFactor,
      budgetUsed,
      budgetLimit: scenario.budget,
      crossingTimeMin,
      fordBonusPct,
      stresses,
      weakestElement,
      passed,
      summaryDiagnosis
    };
  }

  // src/renderer.ts
  var BlueprintRenderer = class {
    canvas;
    ctx;
    paperImage = null;
    paperPattern = null;
    particles = [];
    dpr = 1;
    viewWidth = 1280;
    viewHeight = 720;
    gridTransform = {
      offsetX: 80,
      offsetY: 90,
      cellSize: 64,
      width: 768,
      height: 512
    };
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Could not initialize 2D canvas context");
      }
      this.ctx = ctx;
      for (let i = 0; i < 64; i++) {
        this.particles.push({
          colNorm: i * 37 % 100 / 100,
          yNorm: i * 53 % 100 / 100,
          speedMult: 0.75 + i * 19 % 50 / 100,
          length: 22 + i * 13 % 28,
          alpha: 0.22 + i * 7 % 30 / 100
        });
      }
      const img = new Image();
      img.src = "assets/textures/blueprint_paper.png";
      img.onload = () => {
        this.paperImage = img;
        this.paperPattern = this.ctx.createPattern(img, "repeat");
      };
    }
    resize(width, height, scenario) {
      this.viewWidth = Math.max(320, width);
      this.viewHeight = Math.max(320, height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.viewWidth * this.dpr);
      this.canvas.height = Math.floor(this.viewHeight * this.dpr);
      this.canvas.style.width = `${this.viewWidth}px`;
      this.canvas.style.height = `${this.viewHeight}px`;
      this.computeGridTransform(scenario);
    }
    computeGridTransform(scenario) {
      const isPortrait = this.viewHeight > this.viewWidth * 1.05;
      const topSafe = isPortrait ? 124 : 84;
      const bottomSafe = isPortrait ? 168 : 112;
      const sideSafe = isPortrait ? 14 : 36;
      const availW = Math.max(240, this.viewWidth - sideSafe * 2);
      const availH = Math.max(180, this.viewHeight - topSafe - bottomSafe);
      const cellSize = Math.floor(Math.min(availW / scenario.cols, availH / scenario.rows));
      const gridW = cellSize * scenario.cols;
      const gridH = cellSize * scenario.rows;
      this.gridTransform = {
        offsetX: Math.floor((this.viewWidth - gridW) / 2),
        offsetY: Math.floor(topSafe + (availH - gridH) / 2),
        cellSize,
        width: gridW,
        height: gridH
      };
    }
    screenToGrid(clientX, clientY, scenario) {
      const rect = this.canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const { offsetX, offsetY, cellSize } = this.gridTransform;
      const c = Math.floor((x - offsetX) / cellSize);
      const r = Math.floor((y - offsetY) / cellSize);
      if (c < 0 || c >= scenario.cols || r < 0 || r >= scenario.rows) return null;
      return { c, r };
    }
    gridToCenter(c, r) {
      const { offsetX, offsetY, cellSize } = this.gridTransform;
      return {
        x: offsetX + (c + 0.5) * cellSize,
        y: offsetY + (r + 0.5) * cellSize
      };
    }
    render(params) {
      const {
        time,
        scenario,
        pieces,
        metrics,
        hoverCell,
        activeTool,
        anchorAngle,
        floodSurge,
        strategy,
        stressTest,
        highlightCells,
        isTitleScreen
      } = params;
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      if (this.paperPattern) {
        ctx.fillStyle = this.paperPattern;
        ctx.fillRect(0, 0, this.viewWidth, this.viewHeight);
        ctx.fillStyle = "rgba(8, 24, 44, 0.52)";
        ctx.fillRect(0, 0, this.viewWidth, this.viewHeight);
      } else {
        const bg = ctx.createLinearGradient(0, 0, 0, this.viewHeight);
        bg.addColorStop(0, "#0a1f36");
        bg.addColorStop(1, "#071628");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, this.viewWidth, this.viewHeight);
      }
      this.drawBackdropGrid(ctx, time);
      this.drawBoardFrame(ctx, scenario);
      const activeFlood = floodSurge || stressTest.floodActive;
      this.drawTerrain(ctx, scenario, time, activeFlood, strategy);
      this.drawCurrentVectors(ctx, scenario, time, activeFlood, stressTest);
      if (highlightCells && highlightCells.length > 0 && !isTitleScreen) {
        this.drawTutorialHighlights(ctx, highlightCells, time);
      }
      this.drawBridgePieces(ctx, scenario, pieces, metrics, time, stressTest);
      if (stressTest.active || stressTest.finished) {
        this.drawConvoys(ctx, stressTest);
      }
      if (hoverCell && !isTitleScreen && !stressTest.active) {
        this.drawHoverPreview(ctx, scenario, hoverCell, activeTool, anchorAngle, pieces, time);
      }
      if (stressTest.finished && !stressTest.passed && stressTest.failedCoord) {
        this.drawFailureMarker(ctx, stressTest.failedCoord, time);
      }
      this.drawCompassRose(ctx, time);
      ctx.restore();
    }
    drawBackdropGrid(ctx, time) {
      const step = 32;
      ctx.strokeStyle = "rgba(94, 184, 255, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < this.viewWidth; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, this.viewHeight);
      }
      for (let y = 0; y < this.viewHeight; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(this.viewWidth, y + 0.5);
      }
      ctx.stroke();
      const scanY = time * 28 % (this.viewHeight + 120) - 60;
      const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      grad.addColorStop(0, "rgba(72, 198, 255, 0)");
      grad.addColorStop(0.5, "rgba(72, 198, 255, 0.045)");
      grad.addColorStop(1, "rgba(72, 198, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 40, this.viewWidth, 80);
    }
    drawBoardFrame(ctx, scenario) {
      const { offsetX, offsetY, width, height, cellSize } = this.gridTransform;
      const pad = 10;
      ctx.strokeStyle = "rgba(130, 210, 255, 0.38)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(offsetX - pad, offsetY - pad, width + pad * 2, height + pad * 2);
      const tick = 12;
      ctx.strokeStyle = "rgba(175, 232, 255, 0.8)";
      ctx.lineWidth = 2;
      const corners = [
        [offsetX - pad, offsetY - pad, 1, 1],
        [offsetX + width + pad, offsetY - pad, -1, 1],
        [offsetX - pad, offsetY + height + pad, 1, -1],
        [offsetX + width + pad, offsetY + height + pad, -1, -1]
      ];
      for (const [cx, cy, dx, dy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + dy * tick);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + dx * tick, cy);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(165, 218, 255, 0.65)";
      ctx.font = `700 ${Math.max(9, Math.min(11, Math.floor(cellSize * 0.19)))}px "SpaceMono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      for (let c = 0; c < scenario.cols; c++) {
        ctx.fillText(`C${c}`, offsetX + (c + 0.5) * cellSize, offsetY - 12);
      }
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let r = 0; r < scenario.rows; r++) {
        ctx.fillText(`R${r}`, offsetX - 13, offsetY + (r + 0.5) * cellSize);
      }
    }
    drawTerrain(ctx, scenario, time, floodActive, strategy) {
      const { offsetX, offsetY, cellSize } = this.gridTransform;
      for (const cell of scenario.cells) {
        const x = offsetX + cell.c * cellSize;
        const y = offsetY + cell.r * cellSize;
        if (cell.terrain === "bank_west" || cell.terrain === "bank_east") {
          ctx.fillStyle = "rgba(26, 56, 78, 0.85)";
          ctx.fillRect(x, y, cellSize, cellSize);
          ctx.save();
          ctx.beginPath();
          ctx.rect(x, y, cellSize, cellSize);
          ctx.clip();
          ctx.strokeStyle = "rgba(140, 205, 240, 0.16)";
          ctx.lineWidth = 1;
          const step = Math.max(8, cellSize * 0.22);
          ctx.beginPath();
          for (let d = -cellSize; d < cellSize * 2; d += step) {
            ctx.moveTo(x + d, y);
            ctx.lineTo(x + d - cellSize, y + cellSize);
          }
          ctx.stroke();
          ctx.restore();
        } else if (cell.terrain === "ford") {
          const highlightFord = scenario.supportsStrategy && strategy === "split_ford";
          ctx.fillStyle = highlightFord ? "rgba(56, 152, 165, 0.52)" : "rgba(34, 96, 128, 0.45)";
          ctx.fillRect(x, y, cellSize, cellSize);
          ctx.fillStyle = highlightFord ? "rgba(180, 248, 255, 0.55)" : "rgba(140, 210, 235, 0.32)";
          for (let i = 0; i < 6; i++) {
            const px = x + (i * 17 + cell.c * 11) % Math.max(8, cellSize - 10) + 5;
            const py = y + (i * 23 + cell.r * 13) % Math.max(8, cellSize - 10) + 5;
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          const depthNorm = Math.min(1, cell.depth / 4.2);
          const rCol = floodActive ? 14 : 9;
          const gCol = Math.round((floodActive ? 68 : 48) + (1 - depthNorm) * 28);
          const bCol = Math.round((floodActive ? 128 : 96) + (1 - depthNorm) * 34);
          ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.78)`;
          ctx.fillRect(x, y, cellSize, cellSize);
        }
        ctx.strokeStyle = "rgba(120, 200, 255, 0.2)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
        if (cell.terrain === "rock") {
          const cx = x + cellSize / 2;
          const cy = y + cellSize / 2;
          const rad = cellSize * 0.27;
          const pulse = 0.85 + 0.15 * Math.sin(time * 2.5 + cell.c);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.fillStyle = "rgba(168, 224, 255, 0.16)";
          ctx.strokeStyle = `rgba(182, 238, 255, ${0.72 * pulse})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, -rad);
          ctx.lineTo(rad, 0);
          ctx.lineTo(0, rad);
          ctx.lineTo(-rad, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#bae6fd";
          ctx.beginPath();
          ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();
          if (cellSize >= 44) {
            ctx.fillStyle = "rgba(206, 240, 255, 0.82)";
            ctx.font = `700 ${Math.max(8, Math.floor(cellSize * 0.15))}px "SpaceMono", monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.fillText("ROCK", 0, rad + 2);
          }
          ctx.restore();
        }
        if (cell.isAbutment) {
          const cx = x + cellSize / 2;
          const cy = y + cellSize / 2;
          const s = cellSize * 0.36;
          ctx.fillStyle = "rgba(245, 198, 92, 0.22)";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2.2;
          ctx.fillRect(cx - s, cy - s, s * 2, s * 2);
          ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);
          ctx.fillStyle = "#fef3c7";
          ctx.font = `700 ${Math.max(12, Math.floor(cellSize * 0.3))}px "SpaceMono", monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(cell.isAbutment === "west" ? "W" : "E", cx, cy + 1);
        }
      }
      let minWaterC = scenario.cols;
      let maxWaterC = -1;
      for (const cell of scenario.cells) {
        if (cell.terrain !== "bank_west" && cell.terrain !== "bank_east") {
          if (cell.c < minWaterC) minWaterC = cell.c;
          if (cell.c > maxWaterC) maxWaterC = cell.c;
        }
      }
      if (minWaterC <= maxWaterC) {
        const leftEdge = offsetX + minWaterC * cellSize;
        const rightEdge = offsetX + (maxWaterC + 1) * cellSize;
        ctx.strokeStyle = "rgba(180, 234, 255, 0.65)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(leftEdge, offsetY);
        ctx.lineTo(leftEdge, offsetY + scenario.rows * cellSize);
        ctx.moveTo(rightEdge, offsetY);
        ctx.lineTo(rightEdge, offsetY + scenario.rows * cellSize);
        ctx.stroke();
      }
      if (scenario.fordPath && scenario.fordPath.length > 1) {
        const activeFord = strategy === "split_ford";
        ctx.save();
        ctx.strokeStyle = activeFord ? "rgba(94, 242, 214, 0.88)" : "rgba(120, 210, 230, 0.4)";
        ctx.lineWidth = activeFord ? 3 : 1.8;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        scenario.fordPath.forEach((pt, idx) => {
          const pos = this.gridToCenter(pt.c, pt.r);
          if (idx === 0) ctx.moveTo(pos.x, pos.y);
          else ctx.lineTo(pos.x, pos.y);
        });
        ctx.stroke();
        ctx.setLineDash([]);
        const midPt = scenario.fordPath[Math.floor(scenario.fordPath.length / 2)];
        const mPos = this.gridToCenter(midPt.c, midPt.r);
        ctx.fillStyle = activeFord ? "#5eead4" : "rgba(165, 224, 240, 0.72)";
        ctx.font = `700 ${Math.max(9, Math.floor(cellSize * 0.17))}px "SpaceMono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(activeFord ? "FLANK-FORD ACTIVE" : "SHALLOW FORD", mPos.x, mPos.y - cellSize * 0.25);
        ctx.restore();
      }
    }
    drawCurrentVectors(ctx, scenario, time, floodActive, stressTest) {
      const { offsetX, offsetY, cellSize, height } = this.gridTransform;
      const floodMult = floodActive && scenario.supportsFloodSurge ? scenario.floodMultiplier : 1;
      let minWaterC = scenario.cols;
      let maxWaterC = -1;
      for (const cell of scenario.cells) {
        if (cell.terrain !== "bank_west" && cell.terrain !== "bank_east") {
          if (cell.c < minWaterC) minWaterC = cell.c;
          if (cell.c > maxWaterC) maxWaterC = cell.c;
        }
      }
      const waterX = offsetX + minWaterC * cellSize;
      const waterW = (maxWaterC - minWaterC + 1) * cellSize;
      ctx.save();
      ctx.beginPath();
      ctx.rect(waterX, offsetY, waterW, height);
      ctx.clip();
      for (const p of this.particles) {
        const px = waterX + p.colNorm * waterW;
        const speedPx = (26 + scenario.baseCurrentSpeed * 18) * floodMult * p.speedMult;
        const py = offsetY + (p.yNorm * height + time * speedPx) % (height + p.length) - p.length * 0.5;
        const len = p.length * (floodActive ? 1.45 : 1);
        const grad = ctx.createLinearGradient(px, py, px, py + len);
        grad.addColorStop(0, "rgba(96, 210, 255, 0)");
        grad.addColorStop(0.5, floodActive ? `rgba(125, 232, 255, ${p.alpha * 1.4})` : `rgba(110, 205, 255, ${p.alpha})`);
        grad.addColorStop(1, "rgba(96, 210, 255, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = floodActive ? 2.1 : 1.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + len);
        ctx.stroke();
      }
      if (stressTest.active && stressTest.floodActive) {
        const waveY = offsetY + stressTest.floodWaveProgress * height;
        const waveGrad = ctx.createLinearGradient(0, waveY - 36, 0, waveY + 18);
        waveGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
        waveGrad.addColorStop(0.65, "rgba(125, 235, 255, 0.36)");
        waveGrad.addColorStop(1, "rgba(224, 247, 255, 0)");
        ctx.fillStyle = waveGrad;
        ctx.fillRect(waterX, waveY - 36, waterW, 54);
      }
      ctx.restore();
      for (const cell of scenario.cells) {
        if (cell.currentSpeed <= 0) continue;
        if ((cell.c + cell.r) % 2 !== 0) continue;
        const cx = offsetX + (cell.c + 0.5) * cellSize;
        const cy = offsetY + (cell.r + 0.5) * cellSize;
        const v = cell.currentSpeed * floodMult;
        const arrowLen = Math.min(cellSize * 0.42, (10 + v * 4.2) * (cellSize / 58));
        const bob = Math.sin(time * (2.6 + v * 0.5) - cell.r * 0.7) * 2.5;
        ctx.save();
        ctx.strokeStyle = floodActive ? "rgba(147, 235, 255, 0.62)" : "rgba(110, 198, 255, 0.42)";
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = 1.4;
        const y0 = cy - arrowLen * 0.5 + bob;
        const y1 = cy + arrowLen * 0.5 + bob;
        ctx.beginPath();
        ctx.moveTo(cx, y0);
        ctx.lineTo(cx, y1);
        ctx.stroke();
        const head = Math.max(3.5, cellSize * 0.08);
        ctx.beginPath();
        ctx.moveTo(cx, y1 + 1);
        ctx.lineTo(cx - head, y1 - head);
        ctx.lineTo(cx + head, y1 - head);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    drawTutorialHighlights(ctx, cells, time) {
      const { offsetX, offsetY, cellSize } = this.gridTransform;
      const pulse = 0.5 + 0.5 * Math.sin(time * 4.2);
      ctx.save();
      for (const coord of cells) {
        const x = offsetX + coord.c * cellSize;
        const y = offsetY + coord.r * cellSize;
        ctx.fillStyle = `rgba(56, 224, 255, ${0.12 + 0.14 * pulse})`;
        ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
        ctx.strokeStyle = `rgba(125, 240, 255, ${0.55 + 0.4 * pulse})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(x + 3, y + 3, cellSize - 6, cellSize - 6);
      }
      ctx.setLineDash([]);
      ctx.restore();
    }
    stressColor(zone) {
      if (zone === "critical") {
        return {
          stroke: "#ff5c5c",
          fill: "rgba(255, 76, 76, 0.28)",
          glow: "rgba(255, 68, 68, 0.55)"
        };
      }
      if (zone === "moderate") {
        return {
          stroke: "#fbbf24",
          fill: "rgba(251, 191, 36, 0.24)",
          glow: "rgba(251, 191, 36, 0.45)"
        };
      }
      return {
        stroke: "#34d399",
        fill: "rgba(52, 211, 153, 0.22)",
        glow: "rgba(52, 211, 153, 0.35)"
      };
    }
    drawBridgePieces(ctx, scenario, pieces, metrics, time, stressTest) {
      const { offsetX, offsetY, cellSize } = this.gridTransform;
      for (const [key, piece] of pieces.entries()) {
        if (!piece.hasCable) continue;
        const cx = offsetX + (piece.c + 0.5) * cellSize;
        const cy = offsetY + (piece.r + 0.5) * cellSize;
        const st = metrics.stresses.get(key);
        const colors = this.stressColor(st?.zone ?? "safe");
        const rad = piece.cableAngle * Math.PI / 180;
        const len = cellSize * 1.15;
        const dx = Math.sin(rad) * len;
        const dy = -Math.cos(rad) * len;
        ctx.save();
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - cellSize * 0.22);
        ctx.lineTo(cx - dx * 0.55, cy + dy);
        ctx.moveTo(cx, cy - cellSize * 0.22);
        ctx.lineTo(cx + dx * 0.55, cy + dy);
        ctx.stroke();
        ctx.fillStyle = "#e0f2fe";
        for (const sx of [cx - dx * 0.55, cx + dx * 0.55]) {
          ctx.beginPath();
          ctx.arc(sx, cy + dy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        if (cellSize >= 44) {
          ctx.fillStyle = "rgba(224, 242, 254, 0.85)";
          ctx.font = `700 ${Math.max(8, Math.floor(cellSize * 0.16))}px "SpaceMono", monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(`${piece.cableAngle}\xB0`, cx, cy + dy - 4);
        }
        ctx.restore();
      }
      for (const [key, piece] of pieces.entries()) {
        if (!piece.hasPontoon) continue;
        const cx = offsetX + (piece.c + 0.5) * cellSize;
        const cy = offsetY + (piece.r + 0.5) * cellSize;
        const st = metrics.stresses.get(key);
        const colors = this.stressColor(st?.zone ?? "safe");
        const driftPx = st ? Math.min(7, st.driftStress * 4.5) : 0;
        const bob = Math.sin(time * 3.1 + piece.c) * 1.2;
        ctx.save();
        ctx.translate(cx, cy + driftPx + bob);
        const hw = cellSize * 0.24;
        const hh = cellSize * 0.42;
        ctx.fillStyle = colors.fill;
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, -hh);
        ctx.quadraticCurveTo(hw, -hh * 0.45, hw, hh * 0.55);
        ctx.lineTo(hw * 0.65, hh);
        ctx.lineTo(-hw * 0.65, hh);
        ctx.lineTo(-hw, hh * 0.55);
        ctx.quadraticCurveTo(-hw, -hh * 0.45, 0, -hh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "rgba(224, 242, 254, 0.65)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-hw * 0.75, -hh * 0.15);
        ctx.lineTo(hw * 0.75, -hh * 0.15);
        ctx.moveTo(-hw * 0.75, hh * 0.35);
        ctx.lineTo(hw * 0.75, hh * 0.35);
        ctx.stroke();
        ctx.restore();
      }
      for (const [key, piece] of pieces.entries()) {
        if (piece.spanType === "none") continue;
        const x = offsetX + piece.c * cellSize;
        const y = offsetY + piece.r * cellSize;
        const st = metrics.stresses.get(key);
        const colors = this.stressColor(st?.zone ?? "safe");
        const isPrefab = piece.spanType === "prefab";
        const pad = Math.max(4, cellSize * 0.12);
        const strainShake = stressTest.active && st && st.zone === "critical" ? Math.sin(time * 42 + piece.c) * 1.6 : 0;
        ctx.save();
        ctx.translate(0, strainShake);
        ctx.fillStyle = colors.fill;
        ctx.fillRect(x + 2, y + pad, cellSize - 4, cellSize - pad * 2);
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = isPrefab ? 3.2 : 2.2;
        ctx.strokeRect(x + 2, y + pad, cellSize - 4, cellSize - pad * 2);
        ctx.strokeStyle = isPrefab ? "#e0f2fe" : colors.stroke;
        ctx.lineWidth = isPrefab ? 1.8 : 1.3;
        const topY = y + pad;
        const botY = y + cellSize - pad;
        const midX = x + cellSize * 0.5;
        ctx.beginPath();
        ctx.moveTo(x + 2, botY);
        ctx.lineTo(midX, topY);
        ctx.lineTo(x + cellSize - 2, botY);
        if (isPrefab) {
          ctx.moveTo(x + 2, topY);
          ctx.lineTo(midX, botY);
          ctx.lineTo(x + cellSize - 2, topY);
        }
        ctx.stroke();
        ctx.fillStyle = "#f8fafc";
        const joints = [
          [x + 4, topY],
          [x + cellSize - 4, topY],
          [x + 4, botY],
          [x + cellSize - 4, botY],
          [midX, topY]
        ];
        for (const [jx, jy] of joints) {
          ctx.beginPath();
          ctx.arc(jx, jy, isPrefab ? 2.4 : 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        const north = pieces.get(coordKey(piece.c, piece.r - 1));
        const south = pieces.get(coordKey(piece.c, piece.r + 1));
        if (north && north.spanType !== "none") {
          ctx.strokeStyle = colors.stroke;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(x + pad, y);
          ctx.lineTo(x + pad, topY);
          ctx.moveTo(x + cellSize - pad, y);
          ctx.lineTo(x + cellSize - pad, topY);
          ctx.stroke();
        }
        if (south && south.spanType !== "none") {
          ctx.strokeStyle = colors.stroke;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(x + pad, botY);
          ctx.lineTo(x + pad, y + cellSize);
          ctx.moveTo(x + cellSize - pad, botY);
          ctx.lineTo(x + cellSize - pad, y + cellSize);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    drawConvoys(ctx, stressTest) {
      const { cellSize } = this.gridTransform;
      for (const unit of stressTest.convoys) {
        const pos = this.gridToCenter(unit.x, unit.y);
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(unit.angle);
        if (unit.kind === "wagon") {
          const w = cellSize * 0.44;
          const h = cellSize * 0.26;
          ctx.fillStyle = unit.stalled ? "#ef4444" : "#fef08a";
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1.6;
          ctx.fillRect(-w / 2, -h / 2, w, h);
          ctx.strokeRect(-w / 2, -h / 2, w, h);
          ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
          ctx.beginPath();
          ctx.moveTo(-w * 0.16, -h / 2);
          ctx.lineTo(-w * 0.16, h / 2);
          ctx.moveTo(w * 0.16, -h / 2);
          ctx.lineTo(w * 0.16, h / 2);
          ctx.stroke();
          ctx.rotate(-unit.angle);
          ctx.fillStyle = "#fef9c3";
          ctx.font = `700 ${Math.max(9, Math.floor(cellSize * 0.17))}px "SpaceMono", monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(`${unit.weightTons}t`, 0, -h / 2 - 4);
        } else {
          const r = cellSize * 0.16;
          ctx.fillStyle = "#5eead4";
          ctx.strokeStyle = "#042f2e";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(r, 0);
          ctx.lineTo(-r * 0.7, -r * 0.7);
          ctx.lineTo(-r * 0.35, 0);
          ctx.lineTo(-r * 0.7, r * 0.7);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    drawHoverPreview(ctx, scenario, hover, tool, anchorAngle, pieces, time) {
      const cell = getCell(scenario, hover.c, hover.r);
      if (!cell) return;
      const { offsetX, offsetY, cellSize } = this.gridTransform;
      const x = offsetX + hover.c * cellSize;
      const y = offsetY + hover.r * cellSize;
      const isWater = cell.terrain !== "bank_west" && cell.terrain !== "bank_east";
      const existing = pieces.get(coordKey(hover.c, hover.r));
      let valid = false;
      if (tool === "erase") {
        valid = Boolean(existing);
      } else if (tool === "pontoon") {
        valid = isWater;
      } else if (tool === "truss" || tool === "prefab") {
        valid = isWater;
      } else if (tool === "cable") {
        valid = Boolean(existing && existing.hasPontoon);
      }
      const pulse = 0.65 + 0.35 * Math.sin(time * 6);
      ctx.save();
      ctx.strokeStyle = valid ? `rgba(125, 240, 255, ${0.85 * pulse})` : "rgba(248, 113, 113, 0.75)";
      ctx.fillStyle = valid ? "rgba(56, 189, 248, 0.16)" : "rgba(248, 113, 113, 0.12)";
      ctx.lineWidth = 2;
      ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
      ctx.strokeRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
      if (tool === "cable" && valid) {
        const cx = x + cellSize / 2;
        const cy = y + cellSize / 2;
        const rad = anchorAngle * Math.PI / 180;
        const len = cellSize * 1.15;
        ctx.strokeStyle = "rgba(125, 240, 255, 0.75)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy - cellSize * 0.22);
        ctx.lineTo(cx - Math.sin(rad) * len * 0.55, cy - Math.cos(rad) * len);
        ctx.moveTo(cx, cy - cellSize * 0.22);
        ctx.lineTo(cx + Math.sin(rad) * len * 0.55, cy - Math.cos(rad) * len);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    drawFailureMarker(ctx, coord, time) {
      const pos = this.gridToCenter(coord.c, coord.r);
      const { cellSize } = this.gridTransform;
      const pulse = 1 + 0.18 * Math.sin(time * 8);
      ctx.save();
      ctx.strokeStyle = "#ff5c5c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, cellSize * 0.45 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ff5c5c";
      ctx.font = '700 11px "SpaceMono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("WEAK POINT", pos.x, pos.y - cellSize * 0.52);
      ctx.restore();
    }
    drawCompassRose(ctx, time) {
      const { offsetX, offsetY, height } = this.gridTransform;
      if (offsetX < 92) return;
      const cx = offsetX - 58;
      const cy = offsetY + height - 28;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(148, 214, 255, 0.48)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(125, 226, 255, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(4, -2);
      ctx.lineTo(0, -5);
      ctx.lineTo(-4, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(56, 189, 248, ${0.55 + 0.25 * Math.sin(time * 2.5)})`;
      ctx.font = '700 9px "SpaceMono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText("N", 0, -28);
      ctx.fillText("FLOW", 0, 21);
      ctx.restore();
    }
  };

  // src/ui.ts
  var BlueprintUI = class {
    cb;
    uiLayer = document.getElementById("ui-layer");
    titleOverlay = document.getElementById("title-overlay");
    scenarioStrip = document.getElementById("scenario-strip");
    valLoad = document.getElementById("val-load");
    valDrift = document.getElementById("val-drift");
    valAngle = document.getElementById("val-angle");
    valSafety = document.getElementById("val-safety");
    valBudget = document.getElementById("val-budget");
    btnMute = document.getElementById("btn-mute");
    btnTest = document.getElementById("btn-test");
    btnSurge = document.getElementById("btn-surge");
    ctrlAngle = document.getElementById("ctrl-angle");
    sliderAngle = document.getElementById("slider-angle");
    valCableAngle = document.getElementById("val-cable-angle");
    ctrlStrategy = document.getElementById("ctrl-strategy");
    selStrategy = document.getElementById("sel-strategy");
    tutBanner = document.getElementById("tutorial-banner");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutHint = document.getElementById("tut-hint");
    modalConcept = document.getElementById("modal-concept");
    conceptBadge = document.getElementById("concept-badge");
    conceptTitle = document.getElementById("concept-title");
    conceptPlain = document.getElementById("concept-plain");
    conceptApply = document.getElementById("concept-apply");
    conceptReal = document.getElementById("concept-real");
    conceptFormula = document.getElementById("concept-formula");
    modalResult = document.getElementById("modal-result");
    resultBadge = document.getElementById("result-badge");
    resultTitle = document.getElementById("result-title");
    resultStars = document.getElementById("result-stars");
    resultDiagnosis = document.getElementById("result-diagnosis");
    resultHistory = document.getElementById("result-history");
    resultReal = document.getElementById("result-real");
    btnResultNext = document.getElementById("btn-result-next");
    modalGlossary = document.getElementById("modal-glossary");
    glossaryList = document.getElementById("glossary-list");
    constructor(callbacks) {
      this.cb = callbacks;
      this.populateGlossary();
      this.bindEvents();
      this.syncHudVisibility();
    }
    syncHudVisibility() {
      const titleVisible = !this.titleOverlay.classList.contains("hidden");
      const hidden = titleVisible || this.isAnyModalOpen();
      this.uiLayer.classList.toggle("ui-hidden", hidden);
    }
    bindEvents() {
      document.getElementById("btn-start").addEventListener("click", () => {
        this.cb.onStart();
      });
      this.scenarioStrip.querySelectorAll(".plan-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.cb.onPlayClick();
          const idx = Number(btn.dataset.scenario ?? 0);
          this.cb.onSelectScenario(idx);
        });
      });
      document.querySelectorAll(".tool-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.cb.onPlayClick();
          const tool = btn.dataset.tool;
          this.cb.onSelectTool(tool);
        });
      });
      this.sliderAngle.addEventListener("input", () => {
        const deg = Number(this.sliderAngle.value);
        this.valCableAngle.textContent = `${deg}\xB0`;
        this.cb.onChangeAnchorAngle(deg);
      });
      this.btnSurge.addEventListener("click", () => {
        this.cb.onPlayClick();
        this.cb.onToggleFloodSurge();
      });
      this.selStrategy.addEventListener("change", () => {
        this.cb.onPlayClick();
        this.cb.onChangeStrategy(this.selStrategy.value);
      });
      this.btnTest.addEventListener("click", () => {
        this.cb.onRunTest();
      });
      document.getElementById("btn-clear").addEventListener("click", () => {
        this.cb.onPlayClick();
        this.cb.onClearBridge();
      });
      this.btnMute.addEventListener("click", () => {
        this.cb.onToggleMute();
      });
      document.getElementById("btn-skip-tut").addEventListener("click", () => {
        this.cb.onPlayClick();
        this.cb.onSkipTutorial();
      });
      document.getElementById("btn-concept-ok").addEventListener("click", () => {
        this.cb.onPlayClick();
        this.hideConcept();
        this.cb.onCloseConcept();
      });
      document.getElementById("btn-result-retry").addEventListener("click", () => {
        this.cb.onPlayClick();
        this.hideResult();
        this.cb.onRetryResult();
      });
      this.btnResultNext.addEventListener("click", () => {
        this.cb.onPlayClick();
        this.hideResult();
        this.cb.onNextScenario();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.cb.onPlayClick();
        this.modalGlossary.classList.add("visible");
        this.syncHudVisibility();
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.cb.onPlayClick();
        this.modalGlossary.classList.remove("visible");
        this.syncHudVisibility();
      });
    }
    populateGlossary() {
      this.glossaryList.innerHTML = "";
      for (const entry of GLOSSARY_ENTRIES) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `
        <div class="glossary-head">
          <span class="glossary-term">${entry.term}</span>
          <span class="glossary-cat">${entry.category}</span>
        </div>
        <p class="glossary-desc">${entry.plainMeaning}</p>
        <p class="glossary-tip"><strong>Tip:</strong> ${entry.inGameTip} <em>(Real world: ${entry.realWorldExample})</em></p>
      `;
        this.glossaryList.appendChild(div);
      }
    }
    setTitleVisible(visible) {
      this.titleOverlay.classList.toggle("hidden", !visible);
      this.syncHudVisibility();
    }
    updateScenarioTabs(activeIdx, save) {
      this.scenarioStrip.querySelectorAll(".plan-btn").forEach((btn) => {
        const idx = Number(btn.dataset.scenario ?? 0);
        const sc = SCENARIOS[idx];
        const stars = save.bestStars[sc.id] ?? 0;
        const starText = stars > 0 ? `<span class="star-badge">${"\u2605".repeat(stars)}</span>` : "";
        btn.innerHTML = `${sc.code}${starText}`;
        btn.classList.toggle("active", idx === activeIdx);
      });
    }
    syncScenarioControls(scenario, activeTool, anchorAngle, floodSurge, strategy) {
      const tools = ["pontoon", "truss", "prefab", "cable", "erase"];
      for (const t of tools) {
        const btn = document.getElementById(`tool-${t}`);
        if (!btn) continue;
        const unlocked = scenario.unlockedTools.includes(t);
        btn.classList.toggle("hidden", !unlocked);
        btn.classList.toggle("active", t === activeTool);
      }
      const hasCable = scenario.unlockedTools.includes("cable");
      this.ctrlAngle.classList.toggle("hidden", !hasCable);
      this.sliderAngle.value = String(anchorAngle);
      this.valCableAngle.textContent = `${anchorAngle}\xB0`;
      this.btnSurge.classList.toggle("hidden", !scenario.supportsFloodSurge);
      this.btnSurge.classList.toggle("active", floodSurge);
      this.btnSurge.textContent = floodSurge ? "Flood Surge: ON" : "Flood Surge: OFF";
      this.ctrlStrategy.classList.toggle("hidden", !scenario.supportsStrategy);
      this.selStrategy.value = strategy;
    }
    updateMetrics(metrics, testing) {
      this.valLoad.textContent = `${metrics.loadCapacityTons} / ${metrics.requiredLoadTons}t`;
      this.valLoad.className = "metric-value " + (metrics.loadCapacityTons >= metrics.requiredLoadTons * 1.2 ? "safe" : metrics.loadCapacityTons >= metrics.requiredLoadTons ? "moderate" : "critical");
      this.valDrift.textContent = `${metrics.currentDriftPct}% / ${metrics.maxDriftPct}%`;
      this.valDrift.className = "metric-value " + (metrics.currentDriftPct <= metrics.maxDriftPct * 0.78 ? "safe" : metrics.currentDriftPct <= metrics.maxDriftPct ? "moderate" : "critical");
      this.valAngle.textContent = `${metrics.approachAngleDeg}\xB0`;
      this.valAngle.className = "metric-value";
      this.valSafety.textContent = `${metrics.safetyFactor.toFixed(2)}\xD7`;
      this.valSafety.className = "metric-value " + (metrics.safetyFactor >= metrics.requiredSafetyFactor ? "safe" : metrics.safetyFactor >= 1 ? "moderate" : "critical");
      this.valBudget.textContent = `${metrics.budgetUsed} / ${metrics.budgetLimit}`;
      this.valBudget.classList.toggle("over", metrics.budgetUsed > metrics.budgetLimit);
      this.btnTest.textContent = testing ? "Testing..." : "Run Stress Test";
      this.btnTest.disabled = testing;
    }
    updateTutorial(step) {
      if (!step) {
        this.tutBanner.classList.remove("visible");
        this.btnTest.classList.remove("pulse-guide");
        return;
      }
      this.tutBanner.classList.add("visible");
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutHint.textContent = step.hint;
      this.btnTest.classList.toggle("pulse-guide", step.highlightAction === "test");
    }
    showConcept(id) {
      const data = CONCEPT_WIZARDS[id];
      if (!data) return;
      this.conceptBadge.textContent = data.badge;
      this.conceptTitle.textContent = data.title;
      this.conceptPlain.textContent = data.plainDefinition;
      this.conceptApply.textContent = data.howToApply;
      this.conceptReal.textContent = data.realWorldLink;
      this.conceptFormula.textContent = data.keyFormula;
      this.modalConcept.classList.add("visible");
      this.syncHudVisibility();
    }
    hideConcept() {
      this.modalConcept.classList.remove("visible");
      this.syncHudVisibility();
    }
    isAnyModalOpen() {
      return this.modalConcept.classList.contains("visible") || this.modalResult.classList.contains("visible") || this.modalGlossary.classList.contains("visible");
    }
    showResult(params) {
      const { passed, stars, diagnosis, scenario, scenarioIndex, metrics, strategy } = params;
      this.resultBadge.textContent = passed ? "BLUEPRINT CERTIFIED" : "STRUCTURAL WEAK POINT";
      this.resultTitle.textContent = passed ? `${scenario.code} Passed!` : "Stress Test Failed \u2014 Iterate & Improve";
      this.resultStars.textContent = passed ? "\u2605".repeat(stars) + "\u2606".repeat(3 - stars) : "\u26A0";
      this.resultDiagnosis.textContent = diagnosis;
      let historyText = scenario.historicalNote;
      if (scenario.supportsStrategy) {
        const stratLabel = strategy === "split_ford" ? "Split Bridge + Flank-Ford" : strategy === "main_angled" ? "Angled Upstream Bridge" : "Direct Main Bridge";
        historyText += ` Your chosen strategy (${stratLabel}) crossed in ~${metrics.crossingTimeMin} minutes at a ${metrics.approachAngleDeg}\xB0 approach angle.`;
      }
      this.resultHistory.textContent = historyText;
      this.resultReal.textContent = scenario.realWorldConnection;
      const hasNext = scenarioIndex < SCENARIOS.length - 1;
      this.btnResultNext.style.display = passed ? "inline-block" : "none";
      this.btnResultNext.textContent = hasNext ? "Next Scenario \u2192" : "Replay All Plans";
      this.modalResult.classList.add("visible");
      this.syncHudVisibility();
    }
    hideResult() {
      this.modalResult.classList.remove("visible");
      this.syncHudVisibility();
    }
    updateMuteButton(muted) {
      this.btnMute.textContent = muted ? "Audio: Off" : "Audio: On";
    }
  };

  // src/main.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    completedScenarios: [],
    bestStars: {},
    seenConcepts: [],
    tutorialCompleted: false,
    highScore: 0
  };
  var SajoBridgeGame = class {
    canvas;
    renderer;
    ui;
    audio = createAudio({ bgmVolume: 0.28, sfxVolume: 0.65 });
    screen = "title";
    save = structuredClone(DEFAULT_SAVE);
    scenarioIndex = 0;
    pieces = /* @__PURE__ */ new Map();
    activeTool = "pontoon";
    anchorAngle = 45;
    floodSurgeEnabled = false;
    strategy = "main_direct";
    hoverCell = null;
    isPointerDown = false;
    lastPaintedKey = "";
    tutorialActive = false;
    tutorialStep = 0;
    audioUnlocked = false;
    paused = false;
    simTime = 0;
    lastFrameMs = 0;
    score = 0;
    metrics;
    stressTest = this.createIdleStressTest();
    constructor() {
      this.canvas = document.getElementById("blueprint-canvas");
      this.renderer = new BlueprintRenderer(this.canvas);
      this.metrics = evaluateBridge(
        this.currentScenario,
        this.pieces,
        this.floodSurgeEnabled,
        this.strategy
      );
      this.ui = new BlueprintUI({
        onStart: () => this.startGame(),
        onSelectScenario: (idx) => this.loadScenario(idx),
        onSelectTool: (tool) => this.selectTool(tool),
        onChangeAnchorAngle: (angle) => this.setAnchorAngle(angle),
        onToggleFloodSurge: () => this.toggleFloodSurge(),
        onChangeStrategy: (strat) => this.setStrategy(strat),
        onRunTest: () => this.runStressTest(),
        onClearBridge: () => this.clearBridge(),
        onToggleMute: () => this.toggleMute(),
        onSkipTutorial: () => this.finishTutorial(),
        onCloseConcept: () => {
        },
        onRetryResult: () => {
          this.stressTest = this.createIdleStressTest();
          this.recalculate();
        },
        onNextScenario: () => {
          const next = (this.scenarioIndex + 1) % SCENARIOS.length;
          this.loadScenario(next);
        },
        onPlayClick: () => this.playSfx("click")
      });
      this.bindInput();
      this.exposeHandle();
      this.initAsync();
    }
    get currentScenario() {
      return SCENARIOS[this.scenarioIndex];
    }
    createIdleStressTest() {
      return {
        active: false,
        elapsed: 0,
        duration: 4.2,
        floodActive: false,
        floodWaveProgress: 0,
        convoys: [],
        finished: false,
        passed: false,
        failureMessage: "",
        failedCoord: null,
        stars: 0
      };
    }
    async initAsync() {
      try {
        const loaded = await loadState("sajo_bridge_save_v1", DEFAULT_SAVE);
        if (loaded && typeof loaded === "object") {
          this.save = {
            ...structuredClone(DEFAULT_SAVE),
            ...loaded,
            completedScenarios: Array.isArray(loaded.completedScenarios) ? loaded.completedScenarios : [],
            bestStars: loaded.bestStars && typeof loaded.bestStars === "object" ? loaded.bestStars : {},
            seenConcepts: Array.isArray(loaded.seenConcepts) ? loaded.seenConcepts : [],
            highScore: Number.isFinite(loaded.highScore) ? loaded.highScore : 0
          };
          this.score = this.save.highScore;
        }
      } catch {
        this.save = structuredClone(DEFAULT_SAVE);
      }
      registerAutoSave(() => ({ sajo_bridge_save_v1: this.save }), { intervalMs: 12e3 });
      void this.audio.load({
        bgm: "assets/audio/bgm_drafting.mp3",
        click: "assets/audio/sfx_click.wav",
        place: "assets/audio/sfx_place.wav",
        cable: "assets/audio/sfx_cable.wav",
        remove: "assets/audio/sfx_remove.wav",
        creak: "assets/audio/sfx_creak.wav",
        splash: "assets/audio/sfx_splash.wav",
        pass: "assets/audio/sfx_pass.wav",
        fail: "assets/audio/sfx_fail.wav"
      });
      if (document.fonts?.ready) {
        await document.fonts.ready.catch(() => {
        });
      }
      this.seedTitlePreviewBridge();
      this.handleResize();
      this.ui.updateScenarioTabs(this.scenarioIndex, this.save);
      this.ui.syncScenarioControls(
        this.currentScenario,
        this.activeTool,
        this.anchorAngle,
        this.floodSurgeEnabled,
        this.strategy
      );
      this.recalculate();
      this.lastFrameMs = performance.now();
      requestAnimationFrame((now) => this.loop(now));
    }
    seedTitlePreviewBridge() {
      this.pieces.clear();
      const r = this.currentScenario.westAbutment.r;
      for (let c = 2; c <= 9; c++) {
        const hasPontoon = c === 4 || c === 7;
        this.pieces.set(coordKey(c, r), {
          c,
          r,
          hasPontoon,
          spanType: "truss",
          hasCable: false,
          cableAngle: 45
        });
      }
    }
    unlockAudio() {
      if (this.audioUnlocked) return;
      this.audioUnlocked = true;
      this.audio.unlock();
      this.audio.playBgm("bgm", { loop: true, volume: 0.28, fadeMs: 600 });
      this.ui.updateMuteButton(this.audio.isMuted());
    }
    playSfx(key) {
      if (!this.audioUnlocked) return;
      this.audio.playSfx(key, { jitter: 0.04 });
    }
    toggleMute() {
      this.unlockAudio();
      this.audio.toggleMute();
      this.ui.updateMuteButton(this.audio.isMuted());
    }
    startGame() {
      this.unlockAudio();
      this.playSfx("click");
      this.screen = "playing";
      this.ui.setTitleVisible(false);
      this.loadScenario(0, true);
    }
    loadScenario(index, fromStart = false) {
      const safeIndex = Math.max(0, Math.min(SCENARIOS.length - 1, index));
      this.scenarioIndex = safeIndex;
      const sc = this.currentScenario;
      this.pieces.clear();
      this.stressTest = this.createIdleStressTest();
      this.activeTool = sc.unlockedTools[0] ?? "pontoon";
      this.floodSurgeEnabled = sc.supportsFloodSurge;
      this.strategy = sc.supportsStrategy ? "split_ford" : "main_direct";
      this.anchorAngle = 45;
      this.renderer.computeGridTransform(sc);
      this.ui.updateScenarioTabs(this.scenarioIndex, this.save);
      this.ui.syncScenarioControls(
        sc,
        this.activeTool,
        this.anchorAngle,
        this.floodSurgeEnabled,
        this.strategy
      );
      this.recalculate();
      if (safeIndex === 0 && !this.save.tutorialCompleted && fromStart) {
        this.tutorialActive = true;
        this.tutorialStep = 0;
        this.ui.updateTutorial(TUTORIAL_STEPS[0]);
      } else {
        this.tutorialActive = false;
        this.ui.updateTutorial(null);
        this.maybeTriggerConcept(sc.introConcept);
      }
    }
    maybeTriggerConcept(id) {
      if (this.save.seenConcepts.includes(id)) return;
      this.save.seenConcepts.push(id);
      void saveState("sajo_bridge_save_v1", this.save);
      this.ui.showConcept(id);
    }
    selectTool(tool) {
      if (!this.currentScenario.unlockedTools.includes(tool)) return;
      this.activeTool = tool;
      this.ui.syncScenarioControls(
        this.currentScenario,
        this.activeTool,
        this.anchorAngle,
        this.floodSurgeEnabled,
        this.strategy
      );
      if (tool === "cable") {
        this.maybeTriggerConcept("anchor_drift");
      } else if (tool === "prefab") {
        this.maybeTriggerConcept("prefab_ford");
      }
      this.checkTutorialProgress();
    }
    setAnchorAngle(angle) {
      this.anchorAngle = Math.max(15, Math.min(75, angle));
      for (const p of this.pieces.values()) {
        if (p.hasCable) {
          p.cableAngle = this.anchorAngle;
        }
      }
      this.recalculate();
    }
    toggleFloodSurge() {
      if (!this.currentScenario.supportsFloodSurge) return;
      this.floodSurgeEnabled = !this.floodSurgeEnabled;
      if (this.floodSurgeEnabled) {
        this.playSfx("splash");
        this.maybeTriggerConcept("flood_surge");
      }
      this.ui.syncScenarioControls(
        this.currentScenario,
        this.activeTool,
        this.anchorAngle,
        this.floodSurgeEnabled,
        this.strategy
      );
      this.recalculate();
    }
    setStrategy(strategy) {
      this.strategy = strategy;
      this.ui.syncScenarioControls(
        this.currentScenario,
        this.activeTool,
        this.anchorAngle,
        this.floodSurgeEnabled,
        this.strategy
      );
      this.recalculate();
    }
    clearBridge() {
      if (this.stressTest.active) return;
      this.pieces.clear();
      this.stressTest = this.createIdleStressTest();
      this.playSfx("remove");
      this.recalculate();
    }
    finishTutorial() {
      this.tutorialActive = false;
      this.save.tutorialCompleted = true;
      void saveState("sajo_bridge_save_v1", this.save);
      this.ui.updateTutorial(null);
    }
    checkTutorialProgress() {
      if (!this.tutorialActive) return;
      let pontoonCount = 0;
      for (const p of this.pieces.values()) {
        if (p.hasPontoon) pontoonCount++;
      }
      if (this.tutorialStep === 0 && pontoonCount >= 1) {
        this.tutorialStep = 1;
      }
      if (this.tutorialStep === 1 && pontoonCount >= 2) {
        this.tutorialStep = 2;
        this.activeTool = "truss";
        this.ui.syncScenarioControls(
          this.currentScenario,
          this.activeTool,
          this.anchorAngle,
          this.floodSurgeEnabled,
          this.strategy
        );
      }
      if (this.tutorialStep === 2 && this.metrics.connected) {
        this.tutorialStep = 3;
      }
      this.ui.updateTutorial(TUTORIAL_STEPS[this.tutorialStep] ?? null);
    }
    applyToolAt(coord) {
      if (this.screen !== "playing" || this.stressTest.active || this.ui.isAnyModalOpen()) return;
      const sc = this.currentScenario;
      const cell = getCell(sc, coord.c, coord.r);
      if (!cell) return;
      const isWater = cell.terrain !== "bank_west" && cell.terrain !== "bank_east";
      const key = coordKey(coord.c, coord.r);
      const existing = this.pieces.get(key);
      if (this.activeTool === "erase") {
        if (existing) {
          this.pieces.delete(key);
          this.playSfx("remove");
          this.recalculate();
        }
        return;
      }
      if (!isWater) return;
      if (this.activeTool === "pontoon") {
        const piece = existing ?? {
          c: coord.c,
          r: coord.r,
          hasPontoon: false,
          spanType: "none",
          hasCable: false,
          cableAngle: this.anchorAngle
        };
        if (!piece.hasPontoon) {
          piece.hasPontoon = true;
          this.pieces.set(key, piece);
          this.playSfx("place");
          this.recalculate();
          this.checkTutorialProgress();
        }
        return;
      }
      if (this.activeTool === "truss" || this.activeTool === "prefab") {
        const piece = existing ?? {
          c: coord.c,
          r: coord.r,
          hasPontoon: false,
          spanType: "none",
          hasCable: false,
          cableAngle: this.anchorAngle
        };
        if (piece.spanType !== this.activeTool) {
          piece.spanType = this.activeTool;
          this.pieces.set(key, piece);
          this.playSfx("place");
          this.recalculate();
          this.checkTutorialProgress();
        }
        return;
      }
      if (this.activeTool === "cable") {
        if (existing && existing.hasPontoon) {
          existing.hasCable = !existing.hasCable || existing.cableAngle !== this.anchorAngle;
          existing.cableAngle = this.anchorAngle;
          this.playSfx("cable");
          this.recalculate();
        }
      }
    }
    runStressTest() {
      this.unlockAudio();
      if (this.stressTest.active) return;
      const sc = this.currentScenario;
      const path = findBridgePath(sc, this.pieces);
      this.recalculate();
      if (!path) {
        this.playSfx("fail");
        this.ui.showResult({
          passed: false,
          stars: 0,
          diagnosis: "Your bridge does not reach from the West Bank (W) to the East Bank (E) yet! Place continuous Truss or Prefab Spans between both abutments.",
          scenario: sc,
          scenarioIndex: this.scenarioIndex,
          metrics: this.metrics,
          strategy: this.strategy
        });
        return;
      }
      if (this.tutorialActive && this.tutorialStep === 3) {
        this.finishTutorial();
      }
      const convoys = [
        {
          id: 1,
          kind: "wagon",
          progress: 0,
          speed: 0.25,
          weightTons: Math.round(this.metrics.requiredLoadTons * 0.5),
          path,
          x: path[0].c,
          y: path[0].r,
          angle: 0,
          stalled: false
        },
        {
          id: 2,
          kind: "wagon",
          progress: -0.22,
          speed: 0.25,
          weightTons: Math.round(this.metrics.requiredLoadTons),
          path,
          x: path[0].c,
          y: path[0].r,
          angle: 0,
          stalled: false
        }
      ];
      if (sc.supportsStrategy && this.strategy === "split_ford" && sc.fordPath) {
        convoys.push({
          id: 3,
          kind: "scout",
          progress: -0.05,
          speed: 0.3,
          weightTons: 3,
          path: sc.fordPath,
          x: sc.fordPath[0].c,
          y: sc.fordPath[0].r,
          angle: 0,
          stalled: false
        });
      }
      const floodActive = sc.supportsFloodSurge && this.floodSurgeEnabled;
      if (floodActive) {
        this.playSfx("splash");
      } else {
        this.playSfx("creak");
      }
      this.stressTest = {
        active: true,
        elapsed: 0,
        duration: 4,
        floodActive,
        floodWaveProgress: 0,
        convoys,
        finished: false,
        passed: this.metrics.passed,
        failureMessage: this.metrics.summaryDiagnosis,
        failedCoord: !this.metrics.passed && this.metrics.weakestElement ? { c: this.metrics.weakestElement.c, r: this.metrics.weakestElement.r } : null,
        stars: this.computeStars(this.metrics)
      };
      this.ui.updateMetrics(this.metrics, true);
    }
    computeStars(metrics) {
      if (!metrics.passed) return 0;
      let stars = 1;
      if (metrics.safetyFactor >= metrics.requiredSafetyFactor + 0.15) stars++;
      if (metrics.budgetUsed <= metrics.budgetLimit * 0.88) stars++;
      return Math.min(3, stars);
    }
    /** Helper for deterministic verification / quick testing via window.game */
    autoBuildSolution() {
      const sc = this.currentScenario;
      this.pieces.clear();
      const r = sc.westAbutment.r;
      const startC = sc.westAbutment.c + 1;
      const endC = sc.eastAbutment.c - 1;
      const usePrefab = sc.unlockedTools.includes("prefab");
      const useCable = sc.unlockedTools.includes("cable");
      for (let c = startC; c <= endC; c++) {
        const cell = getCell(sc, c, r);
        const isRock = cell?.terrain === "rock";
        const hasPontoon = isRock || !usePrefab && c - startC === 2 && endC - startC >= 6;
        this.pieces.set(coordKey(c, r), {
          c,
          r,
          hasPontoon,
          spanType: usePrefab ? "prefab" : "truss",
          hasCable: useCable && hasPontoon,
          cableAngle: 45
        });
      }
      this.recalculate();
      this.checkTutorialProgress();
    }
    recalculate(activeWagonCells) {
      this.metrics = evaluateBridge(
        this.currentScenario,
        this.pieces,
        this.floodSurgeEnabled,
        this.strategy,
        activeWagonCells
      );
      this.ui.updateMetrics(this.metrics, this.stressTest.active);
    }
    updateSimulation(dt) {
      this.simTime += dt;
      if (!this.stressTest.active) return;
      this.stressTest.elapsed += dt;
      this.stressTest.floodWaveProgress = Math.min(1, this.stressTest.elapsed / 3.2);
      const activeCells = /* @__PURE__ */ new Set();
      let allArrived = true;
      let hitFailure = false;
      for (const u of this.stressTest.convoys) {
        if (!u.stalled) {
          u.progress += u.speed * dt;
        }
        if (u.progress < 1) {
          allArrived = false;
        }
        const clamped = Math.max(0, Math.min(1, u.progress));
        const segFloat = clamped * (u.path.length - 1);
        const idx = Math.min(u.path.length - 2, Math.floor(segFloat));
        const frac = segFloat - idx;
        const p0 = u.path[idx];
        const p1 = u.path[idx + 1];
        u.x = p0.c + (p1.c - p0.c) * frac;
        u.y = p0.r + (p1.r - p0.r) * frac;
        u.angle = Math.atan2(p1.r - p0.r, p1.c - p0.c);
        if (u.progress > 0 && u.progress < 1 && u.kind === "wagon") {
          activeCells.add(coordKey(Math.round(u.x), Math.round(u.y)));
          if (!this.stressTest.passed && this.stressTest.failedCoord && Math.abs(u.x - this.stressTest.failedCoord.c) < 0.45 && Math.abs(u.y - this.stressTest.failedCoord.r) < 0.45) {
            u.stalled = true;
            hitFailure = true;
          }
        }
      }
      this.recalculate(activeCells);
      if (hitFailure || !this.stressTest.passed && this.stressTest.elapsed >= 2.2) {
        this.finishStressTest(false);
      } else if (allArrived || this.stressTest.elapsed >= this.stressTest.duration) {
        this.finishStressTest(this.stressTest.passed);
      }
    }
    finishStressTest(passed) {
      this.stressTest.active = false;
      this.stressTest.finished = true;
      this.stressTest.passed = passed;
      this.recalculate();
      const sc = this.currentScenario;
      if (passed) {
        this.playSfx("pass");
        const stars = this.stressTest.stars;
        if (!this.save.completedScenarios.includes(sc.id)) {
          this.save.completedScenarios.push(sc.id);
        }
        this.save.bestStars[sc.id] = Math.max(this.save.bestStars[sc.id] ?? 0, stars);
        const scenarioPoints = stars * 100 + Math.round(this.metrics.safetyFactor * 50);
        this.score = Math.max(this.score, scenarioPoints * this.save.completedScenarios.length);
        this.save.highScore = Math.max(this.save.highScore, this.score);
        void saveState("sajo_bridge_save_v1", this.save);
        this.ui.updateScenarioTabs(this.scenarioIndex, this.save);
      } else {
        this.playSfx("fail");
      }
      this.ui.showResult({
        passed,
        stars: this.stressTest.stars,
        diagnosis: this.stressTest.failureMessage,
        scenario: sc,
        scenarioIndex: this.scenarioIndex,
        metrics: this.metrics,
        strategy: this.strategy
      });
    }
    renderFrame() {
      const highlightCells = this.tutorialActive && TUTORIAL_STEPS[this.tutorialStep] ? TUTORIAL_STEPS[this.tutorialStep].highlightCells : void 0;
      this.renderer.render({
        time: this.simTime,
        scenario: this.currentScenario,
        pieces: this.pieces,
        metrics: this.metrics,
        hoverCell: this.hoverCell,
        activeTool: this.activeTool,
        anchorAngle: this.anchorAngle,
        floodSurge: this.floodSurgeEnabled,
        strategy: this.strategy,
        stressTest: this.stressTest,
        highlightCells,
        isTitleScreen: this.screen === "title"
      });
    }
    loop(nowMs) {
      const dt = Math.min(0.05, Math.max(0, (nowMs - this.lastFrameMs) / 1e3));
      this.lastFrameMs = nowMs;
      if (!this.paused) {
        this.updateSimulation(dt);
      }
      this.renderFrame();
      requestAnimationFrame((next) => this.loop(next));
    }
    handleResize() {
      this.renderer.resize(window.innerWidth, window.innerHeight, this.currentScenario);
    }
    bindInput() {
      window.addEventListener("resize", () => this.handleResize());
      this.canvas.addEventListener("pointerdown", (e) => {
        this.unlockAudio();
        if (this.screen !== "playing") return;
        this.isPointerDown = true;
        const coord = this.renderer.screenToGrid(e.clientX, e.clientY, this.currentScenario);
        this.hoverCell = coord;
        if (coord) {
          this.lastPaintedKey = coordKey(coord.c, coord.r);
          this.applyToolAt(coord);
        }
      });
      this.canvas.addEventListener("pointermove", (e) => {
        const coord = this.renderer.screenToGrid(e.clientX, e.clientY, this.currentScenario);
        this.hoverCell = coord;
        if (this.isPointerDown && coord && this.activeTool !== "cable") {
          const key = coordKey(coord.c, coord.r);
          if (key !== this.lastPaintedKey) {
            this.lastPaintedKey = key;
            this.applyToolAt(coord);
          }
        }
      });
      const endDrag = () => {
        this.isPointerDown = false;
        this.lastPaintedKey = "";
      };
      window.addEventListener("pointerup", endDrag);
      window.addEventListener("pointercancel", endDrag);
      window.addEventListener("keydown", (e) => {
        if (this.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startGame();
          return;
        }
        if (this.screen !== "playing" || this.ui.isAnyModalOpen()) return;
        const sc = this.currentScenario;
        if (!this.hoverCell) {
          this.hoverCell = { c: sc.westAbutment.c + 1, r: sc.westAbutment.r };
        }
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          this.hoverCell = { c: Math.min(sc.cols - 1, this.hoverCell.c + 1), r: this.hoverCell.r };
          return;
        }
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          this.hoverCell = { c: Math.max(0, this.hoverCell.c - 1), r: this.hoverCell.r };
          return;
        }
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
          this.hoverCell = { c: this.hoverCell.c, r: Math.min(sc.rows - 1, this.hoverCell.r + 1) };
          return;
        }
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          this.hoverCell = { c: this.hoverCell.c, r: Math.max(0, this.hoverCell.r - 1) };
          return;
        }
        if (e.key === " ") {
          e.preventDefault();
          this.applyToolAt(this.hoverCell);
          return;
        }
        if (e.key === "1") this.selectTool("pontoon");
        if (e.key === "2") this.selectTool("truss");
        if (e.key === "3") this.selectTool("prefab");
        if (e.key === "4") this.selectTool("cable");
        if (e.key === "5" || e.key === "Backspace") this.selectTool("erase");
        if (e.key === "Enter" && this.metrics.connected) this.runStressTest();
      });
    }
    exposeHandle() {
      const self = this;
      window.game = {
        get state() {
          const cursor = self.hoverCell ?? self.currentScenario.westAbutment;
          return {
            screen: self.screen,
            score: self.score,
            lives: 3,
            scenarioIndex: self.scenarioIndex,
            tutorialActive: self.tutorialActive,
            tutorialStep: self.tutorialStep,
            activeTool: self.activeTool,
            testing: self.stressTest.active,
            floodSurgeEnabled: self.floodSurgeEnabled,
            strategy: self.strategy,
            connected: self.metrics.connected,
            safetyFactor: self.metrics.safetyFactor,
            budgetUsed: self.metrics.budgetUsed,
            player: { x: cursor.c, y: cursor.r }
          };
        },
        sim(seconds) {
          const steps = Math.max(1, Math.ceil(seconds / 0.016));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            self.updateSimulation(dt);
          }
          self.renderFrame();
        },
        pause() {
          self.paused = true;
        },
        resume() {
          self.paused = false;
        },
        startGame() {
          self.startGame();
        },
        loadScenario(index) {
          self.loadScenario(index);
        },
        runStressTest() {
          self.runStressTest();
        },
        autoBuildSolution() {
          self.autoBuildSolution();
        }
      };
    }
  };
  new SajoBridgeGame();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9lZHVjYXRpb24udHMiLCAiLi4vc3JjL3NjZW5hcmlvcy50cyIsICIuLi9zcmMvcGh5c2ljcy50cyIsICIuLi9zcmMvcmVuZGVyZXIudHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgQ29uY2VwdElkLCBDb25jZXB0V2l6YXJkLCBHbG9zc2FyeUVudHJ5LCBUdXRvcmlhbFN0ZXAgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGlkOiAwLFxuICAgIHRpdGxlOiAnU3RlcCAxIG9mIDQ6IFJlYWQgdGhlIEJsdWVwcmludCcsXG4gICAgYm9keTogJ1dlbGNvbWUsIENoaWVmIEVuZ2luZWVyISBZb3VyIGdvYWwgaXMgdG8gY29ubmVjdCB0aGUgV2VzdCBCYW5rIChXKSB0byB0aGUgRWFzdCBCYW5rIChFKSBhY3Jvc3MgdGhlIFNhalx1MDBGMyBSaXZlci4gQmx1ZSBhcnJvd3Mgc2hvdyB0aGUgd2F0ZXIgY3VycmVudCBmbG93aW5nIG5vcnRoIHRvIHNvdXRoLicsXG4gICAgaGludDogJ1NlbGVjdCBcIlBvbnRvb25cIiBiZWxvdyBhbmQgdGFwIDIgZ2xvd2luZyByaXZlciBjZWxscyBvbiByb3cgNCB0byBmbG9hdCB5b3VyIGZpcnN0IHN1cHBvcnRzLicsXG4gICAgdGFyZ2V0VG9vbDogJ3BvbnRvb24nLFxuICAgIGhpZ2hsaWdodENlbGxzOiBbXG4gICAgICB7IGM6IDQsIHI6IDQgfSxcbiAgICAgIHsgYzogNywgcjogNCB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMSxcbiAgICB0aXRsZTogJ1N0ZXAgMiBvZiA0OiBQbGFjZSBQb250b29uIFN1cHBvcnRzJyxcbiAgICBib2R5OiAnUG9udG9vbnMgYXJlIGZsb2F0aW5nIHdvb2RlbiBib2F0cyBsaW5rZWQgdW5kZXIgYSBicmlkZ2UuIFRoZXkgaG9sZCB1cCB0aGUgaGVhdnkgcm9hZHdheSBzbyBsb25nIHNwYW5zIGRvIG5vdCBzYWcgb3Igc25hcCB1bmRlciBzdXBwbHkgd2Fnb25zLicsXG4gICAgaGludDogJ1BsYWNlIGF0IGxlYXN0IDIgUG9udG9vbnMgaW4gdGhlIHJpdmVyICh0cnkgY2VsbHMgQzQgYW5kIEM3IG9uIHRoZSBoaWdobGlnaHRlZCBjZW50ZXIgbGluZSkuJyxcbiAgICB0YXJnZXRUb29sOiAncG9udG9vbicsXG4gICAgaGlnaGxpZ2h0Q2VsbHM6IFtcbiAgICAgIHsgYzogNCwgcjogNCB9LFxuICAgICAgeyBjOiA3LCByOiA0IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIHRpdGxlOiAnU3RlcCAzIG9mIDQ6IExheSBUcnVzcyBTcGFucyBBY3Jvc3MnLFxuICAgIGJvZHk6ICdOb3cgY29ubmVjdCB0aGUgV2VzdCBBYnV0bWVudCAoVykgdG8gdGhlIEVhc3QgQWJ1dG1lbnQgKEUpIHVzaW5nIFRydXNzIFNwYW5zLiBUcmlhbmdsZXMgaW5zaWRlIGVhY2ggdHJ1c3Mgc2hhcmUgd2VpZ2h0IGV2ZW5seSBhY3Jvc3MgeW91ciBwb250b29ucyEnLFxuICAgIGhpbnQ6ICdTZWxlY3QgXCJUcnVzcyBTcGFuXCIgYW5kIHRhcCBvciBkcmFnIGFjcm9zcyByb3cgNCBmcm9tIGNvbHVtbiAyIHRvIGNvbHVtbiA5LicsXG4gICAgdGFyZ2V0VG9vbDogJ3RydXNzJyxcbiAgICBoaWdobGlnaHRDZWxsczogW1xuICAgICAgeyBjOiAyLCByOiA0IH0sXG4gICAgICB7IGM6IDMsIHI6IDQgfSxcbiAgICAgIHsgYzogNCwgcjogNCB9LFxuICAgICAgeyBjOiA1LCByOiA0IH0sXG4gICAgICB7IGM6IDYsIHI6IDQgfSxcbiAgICAgIHsgYzogNywgcjogNCB9LFxuICAgICAgeyBjOiA4LCByOiA0IH0sXG4gICAgICB7IGM6IDksIHI6IDQgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgdGl0bGU6ICdTdGVwIDQgb2YgNDogUnVuIGEgU3RyZXNzIFRlc3QhJyxcbiAgICBib2R5OiAnV2F0Y2ggdGhlIGNvbG9yLWNvZGVkIHN0cmVzcyB6b25lczogR3JlZW4gbWVhbnMgc2FmZSwgQW1iZXIgbWVhbnMgaGVhdnkgc3RyYWluLCBhbmQgUmVkIG1lYW5zIGRhbmdlci4gU2VuZCBzaW11bGF0ZWQgd2Fnb25zIGFjcm9zcyB0byB0ZXN0IHlvdXIgZGVzaWduIScsXG4gICAgaGludDogJ0NsaWNrIFwiUnVuIFN0cmVzcyBUZXN0XCIgaW4gdGhlIGJvdHRvbS1yaWdodCBjb3JuZXIgdG8gdGVzdCB5b3VyIGJyaWRnZS4nLFxuICAgIGhpZ2hsaWdodEFjdGlvbjogJ3Rlc3QnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfV0laQVJEUzogUmVjb3JkPENvbmNlcHRJZCwgQ29uY2VwdFdpemFyZD4gPSB7XG4gIHRydXNzX3BvbnRvb246IHtcbiAgICBpZDogJ3RydXNzX3BvbnRvb24nLFxuICAgIGJhZGdlOiAnQ09OQ0VQVDogTE9BRCAmIFRSVVNTRVMnLFxuICAgIHRpdGxlOiAnUG9udG9vbnMgJiBUcmlhbmdsZSBUcnVzc2VzJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBwb250b29uIGlzIGEgZmxvYXRpbmcgc3VwcG9ydCBib2F0LCBhbmQgYSB0cnVzcyBpcyBhIHdvb2RlbiBmcmFtZSBidWlsdCBmcm9tIHRyaWFuZ2xlcy4gQmVjYXVzZSB0cmlhbmdsZXMgY2Fubm90IHdvYmJsZSBvdXQgb2Ygc2hhcGUsIHRydXNzZXMgc3ByZWFkIGhlYXZ5IHdhZ29uIHdlaWdodCBzYWZlbHkgYWNyb3NzIHRoZSB3YXRlci4nLFxuICAgIGhvd1RvQXBwbHk6XG4gICAgICAnU3BhY2UgeW91ciBQb250b29ucyBldmVubHkgZXZlcnkgMlx1MjAxMzMgY2VsbHMuIElmIGEgVHJ1c3MgU3BhbiBzdHJldGNoZXMgdG9vIGZhciB3aXRob3V0IGEgc3VwcG9ydCB1bmRlcm5lYXRoLCBpdCBiZW5kcyBhbmQgdHVybnMgeWVsbG93IG9yIHJlZC4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnTW9kZXJuIGVtZXJnZW5jeSBicmlkZ2VzLCBmbG9hdGluZyBoaWdod2F5IGJyaWRnZXMgKGxpa2UgU2VhdHRsZVx1MjAxOXMgU1IgNTIwKSwgYW5kIHJvb2YgcmFmdGVycyBhbGwgcmVseSBvbiB0cmlhbmdsZSB0cnVzc2VzIHRvIHN0YXkgc3Ryb25nIHdoaWxlIHN0YXlpbmcgbGlnaHQuJyxcbiAgICBrZXlGb3JtdWxhOiAnU2FmZXR5IEZhY3RvciA9IEJyaWRnZSBMb2FkIENhcGFjaXR5IFx1MDBGNyBXYWdvbiBXZWlnaHQgKEFpbSBmb3IgMS4yNSspJyxcbiAgfSxcbiAgYW5jaG9yX2RyaWZ0OiB7XG4gICAgaWQ6ICdhbmNob3JfZHJpZnQnLFxuICAgIGJhZGdlOiAnQ09OQ0VQVDogQ1VSUkVOVCBEUklGVCAmIEFOQ0hPUlMnLFxuICAgIHRpdGxlOiAnRmlnaHRpbmcgUml2ZXIgQ3VycmVudCB3aXRoIEFuY2hvciBBbmdsZXMnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdGYXN0LW1vdmluZyB3YXRlciBwdXNoZXMgc2lkZXdheXMgYWdhaW5zdCBmbG9hdGluZyBwb250b29uc1x1MjAxNHRoaXMgc2lkZXdheXMgcHVzaCBpcyBjYWxsZWQgQ3VycmVudCBEcmlmdC4gQW5jaG9yIENhYmxlcyB0aWVkIHVwc3RyZWFtIHB1bGwgYmFjayBhZ2FpbnN0IHRoZSByaXZlciBsaWtlIGtpdGUgc3RyaW5ncyBpbiB0aGUgd2luZC4nLFxuICAgIGhvd1RvQXBwbHk6XG4gICAgICAnU2VsZWN0IFwiQW5jaG9yIENhYmxlXCIgYW5kIHRhcCBhbnkgUG9udG9vbiB0byB0aWUgYW4gdXBzdHJlYW0gY2FibGUuIEFkanVzdCB0aGUgQW5jaG9yIEFuZ2xlIHNsaWRlciBuZWFyIDQwXHUwMEIwXHUyMDEzNTBcdTAwQjA6IHRvbyBzaGFsbG93IHNsaXBzIHNpZGV3YXlzLCB0b28gc3RlZXAgbG9zZXMgdXBzdHJlYW0gcHVsbCEnLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnU3VzcGVuc2lvbiBicmlkZ2VzLCBzYWlsYm9hdHMsIGFuZCBtb3VudGFpbiB0ZW50cyBhbGwgdXNlIGRpYWdvbmFsIGd1eS13aXJlcyBhdCBjYXJlZnVsbHkgY2hvc2VuIGFuZ2xlcyB0byByZXNpc3Qgd2luZCBhbmQgd2F0ZXIgZm9yY2VzLicsXG4gICAga2V5Rm9ybXVsYTogJ1Vwc3RyZWFtIFJlc2lzdGFuY2UgPSBDYWJsZSBUZW5zaW9uIFx1MDBENyBjb3MoQW5nbGUpIFx1MDBENyBTdGFiaWxpdHkgRmFjdG9yJyxcbiAgfSxcbiAgZmxvb2Rfc3VyZ2U6IHtcbiAgICBpZDogJ2Zsb29kX3N1cmdlJyxcbiAgICBiYWRnZTogJ0NPTkNFUFQ6IFNFQVNPTkFMIEZMT09ESU5HJyxcbiAgICB0aXRsZTogJ1N1cnZpdmluZyBhIFNwcmluZyBGbG9vZCBTdXJnZScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ1doZW4gbW91bnRhaW4gc25vdyBtZWx0cyBpbiBzcHJpbmcsIHJpdmVyIHNwZWVkIGp1bXBzIGRyYW1hdGljYWxseS4gQmVjYXVzZSB3YXRlciBmb3JjZSBncm93cyB3aXRoIHRoZSBzcXVhcmUgb2Ygc3BlZWQgKDJcdTAwRDcgZmFzdGVyIHdhdGVyID0gNFx1MDBENyBzdHJvbmdlciBwdXNoISksIGJyaWRnZXMgbmVlZCBleHRyYSBzYWZldHkgbWFyZ2lucy4nLFxuICAgIGhvd1RvQXBwbHk6XG4gICAgICAnUGxhY2UgUG9udG9vbnMgb24gcm9ja3kgcml2ZXJiZWQgbWFya2VycyAoZGlhbW9uZCBpY29ucykgd2hlcmUgYW5jaG9ycyBncmlwIGJlc3QsIGFkZCB1cHN0cmVhbSBBbmNob3IgQ2FibGVzLCBhbmQgdG9nZ2xlIFwiRmxvb2QgU3VyZ2VcIiB0byB0ZXN0IHBlYWsgd2F0ZXIgZmxvdy4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnQ2l2aWwgZW5naW5lZXJzIGRlc2lnbiByZWFsIGJyaWRnZXMgZm9yIFwiMTAwLXllYXIgZmxvb2RcIiBsZXZlbHMgc28gc3VkZGVuIHN0b3JtcyBkbyBub3Qgd2FzaCBhd2F5IHBpZXJzIG9yIGRlY2tzLicsXG4gICAga2V5Rm9ybXVsYTogJ1dhdGVyIERyYWcgRm9yY2UgXHUyMjFEIChSaXZlciBTcGVlZClcdTAwQjIgXHUyMDE0IHNtYWxsIHNwZWVkIGp1bXBzIGNyZWF0ZSBiaWcgZm9yY2VzIScsXG4gIH0sXG4gIHByZWZhYl9mb3JkOiB7XG4gICAgaWQ6ICdwcmVmYWJfZm9yZCcsXG4gICAgYmFkZ2U6ICdDT05DRVBUOiBQUkVGQUIgU1BBTlMgJiBGTEFOSy1GT1JEUycsXG4gICAgdGl0bGU6ICdOYXJyb3cgR29yZ2VzLCBQcmVmYWIgU3BhbnMgJiBDcm9zc2luZyBTdHJhdGVneScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ1ByZWZhYnJpY2F0ZWQgU3BhbnMgYXJlIHByZS1idWlsdCBoZWF2eSB0aW1iZXIgbW9kdWxlcyB0aGF0IGxlYXAgYWNyb3NzIHJvY2t5IGdvcmdlcyB3aXRoIGhpZ2hlciBsb2FkIHN0cmVuZ3RoLiBBIEZsYW5rLUZvcmQgaXMgYSBzaGFsbG93IGdyYXZlbCBjcm9zc2luZyB3aGVyZSBzY291dHMgd2FkZSBhY3Jvc3MgYXQgYW4gYW5nbGUgdG8gc3BsaXQgdHJhZmZpYy4nLFxuICAgIGhvd1RvQXBwbHk6XG4gICAgICAnVXNlIFByZWZhYiBTcGFucyBhY3Jvc3MgZGVlcCBnb3JnZSBnYXBzIGJldHdlZW4gcm9ja3kgcGllcnMsIHRoZW4gY29tcGFyZSBDcm9zc2luZyBTdHJhdGVnaWVzIChEaXJlY3QgTWFpbiBCcmlkZ2UsIFVwc3RyZWFtIEFuZ2xlZCBCcmlkZ2UsIG9yIFNwbGl0IEJyaWRnZSArIEZsYW5rLUZvcmQpIHRvIHNlZSBob3cgZ2VvbWV0cnkgY2hhbmdlcyB0aW1pbmcgYW5kIHNhZmV0eS4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnVG9kYXlcdTIwMTlzIGJyaWRnZSBidWlsZGVycyBwcmUtYXNzZW1ibGUgbWFzc2l2ZSBzdGVlbCBzZWN0aW9ucyBvZmYtc2l0ZSAobW9kdWxhciBjb25zdHJ1Y3Rpb24pIHRvIHNwYW4gY2FueW9ucyBhbmQgYnVzeSBoaWdod2F5cyBxdWlja2x5IGFuZCBzYWZlbHkuJyxcbiAgICBrZXlGb3JtdWxhOiAnVG90YWwgQ3Jvc3NpbmcgVGltZSBkZXBlbmRzIG9uIGJvdGggQnJpZGdlIENhcGFjaXR5IGFuZCBGbGFuay1Gb3JkIEFwcHJvYWNoIEFuZ2xlLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfRU5UUklFUzogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgdGVybTogJ1BvbnRvb24gU3VwcG9ydCcsXG4gICAgY2F0ZWdvcnk6ICdTdHJ1Y3R1cmUnLFxuICAgIHBsYWluTWVhbmluZzpcbiAgICAgICdBIGJ1b3lhbnQgd29vZGVuIGJvYXQgb3IgZmxvYXQgYW5jaG9yZWQgaW4gdGhlIHJpdmVyIHRvIGhvbGQgdXAgdGhlIGJyaWRnZSBkZWNrIGZyb20gYmVsb3cuJyxcbiAgICBpbkdhbWVUaXA6XG4gICAgICAnUGxhY2UgcG9udG9vbnMgZXZlcnkgMlx1MjAxMzMgdGlsZXMsIG9yIGRpcmVjdGx5IG9uIFJvY2t5IFJpdmVyYmVkIGRpYW1vbmRzIGZvciBleHRyYSBncmlwLicsXG4gICAgcmVhbFdvcmxkRXhhbXBsZTpcbiAgICAgICdGbG9hdGluZyBwb250b29uIGJyaWRnZXMgYXJlIHVzZWQgYWNyb3NzIGRlZXAgbGFrZXMgd2hlcmUgY29uY3JldGUgcGlsbGFycyBjYW5ub3QgcmVhY2ggdGhlIGJvdHRvbS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1RydXNzIFNwYW4nLFxuICAgIGNhdGVnb3J5OiAnU3RydWN0dXJlJyxcbiAgICBwbGFpbk1lYW5pbmc6XG4gICAgICAnQSBicmlkZ2Ugcm9hZHdheSBidWlsdCB3aXRoIGludGVybG9ja2luZyB3b29kZW4gdHJpYW5nbGVzIHRoYXQgc2hhcmUgd2VpZ2h0IGV2ZW5seS4nLFxuICAgIGluR2FtZVRpcDpcbiAgICAgICdDb25uZWN0IGZyb20gdGhlIFdlc3QgQmFuayAoVykgdG8gRWFzdCBCYW5rIChFKS4gTG9uZyB1bnN1cHBvcnRlZCBzdHJldGNoZXMgdHVybiBhbWJlciBvciByZWQuJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ1JhaWxyb2FkIGJyaWRnZXMsIGNyYW5lcywgYW5kIHN0YWRpdW0gcm9vZnMgdXNlIHRyaWFuZ2xlIHRydXNzZXMgdG8gY2FycnkgaHVnZSBsb2Fkcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1ByZWZhYnJpY2F0ZWQgU3BhbicsXG4gICAgY2F0ZWdvcnk6ICdTdHJ1Y3R1cmUnLFxuICAgIHBsYWluTWVhbmluZzpcbiAgICAgICdBIHByZS1idWlsdCwgcmVpbmZvcmNlZCB0cnVzcyBzZWN0aW9uIGFzc2VtYmxlZCBvbiBzaG9yZSBhbmQgaG9pc3RlZCBpbnRvIHBsYWNlIG92ZXIgZGVlcCBnb3JnZXMuJyxcbiAgICBpbkdhbWVUaXA6XG4gICAgICAnQ29zdHMgbW9yZSBidWRnZXQgdGhhbiBhIHN0YW5kYXJkIHRydXNzLCBidXQgaGFuZGxlcyBtdWNoIGhlYXZpZXIgd2Fnb24gbG9hZHMgYW5kIHdpZGVyIGdhcHMuJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ01vZGVybiBtb2R1bGFyIGJyaWRnZXMgKGxpa2UgQmFpbGV5IGJyaWRnZXMpIGNhbiBiZSBhc3NlbWJsZWQgaW4gaG91cnMgYWZ0ZXIgbmF0dXJhbCBkaXNhc3RlcnMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdMb2FkIENhcGFjaXR5IChUb25zKScsXG4gICAgY2F0ZWdvcnk6ICdTdHJ1Y3R1cmUnLFxuICAgIHBsYWluTWVhbmluZzpcbiAgICAgICdUaGUgbWF4aW11bSB3ZWlnaHQgYSBicmlkZ2UgY2FuIHNhZmVseSBzdXBwb3J0IGF0IG9uZSB0aW1lIGJlZm9yZSBiZWFtcyBiZW5kIG9yIGJyZWFrLicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ011c3QgZXhjZWVkIHRoZSBzY2VuYXJpb1x1MjAxOXMgUmVxdWlyZWQgTG9hZCB3aXRoIGV4dHJhIG1hcmdpbiBmb3IgYSBzYWZlIFNhZmV0eSBGYWN0b3IuJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ0hpZ2h3YXkgc2lnbnMgc2hvd2luZyBcIldlaWdodCBMaW1pdDogMjAgVG9uc1wiIHRlbGwgdHJ1Y2sgZHJpdmVycyB0aGUgYnJpZGdlXHUyMDE5cyBzYWZlIGxvYWQgY2FwYWNpdHkuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDdXJyZW50IERyaWZ0ICglKScsXG4gICAgY2F0ZWdvcnk6ICdIeWRyb2xvZ3knLFxuICAgIHBsYWluTWVhbmluZzpcbiAgICAgICdIb3cgZmFyIHNpZGV3YXlzIHRoZSBmbG93aW5nIHJpdmVyIHB1c2hlcyB5b3VyIGZsb2F0aW5nIGJyaWRnZSBkb3duc3RyZWFtLicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ0tlZXAgZHJpZnQgYmVsb3cgdGhlIHJlZCBsaW1pdCBieSBhdHRhY2hpbmcgdXBzdHJlYW0gQW5jaG9yIENhYmxlcyBhbmQgdXNpbmcgcm9ja3kgcml2ZXJiZWQgZm91bmRhdGlvbnMuJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ1N3aW1tZXJzIGFuZCBib2F0cyBjcm9zc2luZyBhIHJpdmVyIG11c3QgYWltIHNsaWdodGx5IHVwc3RyZWFtIHNvIHRoZSBjdXJyZW50IGRvZXMgbm90IGNhcnJ5IHRoZW0gb2ZmIHRhcmdldC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0FuY2hvciBDYWJsZSAmIEFuZ2xlJyxcbiAgICBjYXRlZ29yeTogJ0dlb21ldHJ5JyxcbiAgICBwbGFpbk1lYW5pbmc6XG4gICAgICAnQSBzdHJvbmcgcm9wZSBvciBpcm9uIGNoYWluIHRpZWQgZnJvbSBhIHBvbnRvb24gdG8gYW4gdXBzdHJlYW0gcml2ZXJiZWQgYW5jaG9yIGF0IGEgY2hvc2VuIGFuZ2xlLicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ0FuZ2xlcyBhcm91bmQgNDBcdTAwQjBcdTIwMTM1MFx1MDBCMCBnaXZlIHRoZSBzdHJvbmdlc3QgYmFsYW5jZSBvZiB1cHN0cmVhbSBwdWxsIGFuZCBzaWRld2F5cyBzdGFiaWxpdHkuJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ1JhZGlvIHRvd2VycyBhbmQgdGVudCBzdGFrZXMgdXNlIGFuZ2xlZCBsaW5lcyB0byBzdGF5IHVwcmlnaHQgaW4gc3Ryb25nIGd1c3RzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQXBwcm9hY2ggQW5nbGUgKFx1MDBCMCknLFxuICAgIGNhdGVnb3J5OiAnR2VvbWV0cnknLFxuICAgIHBsYWluTWVhbmluZzpcbiAgICAgICdUaGUgYW5nbGUgYXQgd2hpY2ggd2Fnb25zIGVudGVyIHRoZSBicmlkZ2Ugb3Igc2NvdXRzIHdhZGUgYWNyb3NzIGEgc2hhbGxvdyBmb3JkIHJlbGF0aXZlIHRvIHRoZSByaXZlciBjdXJyZW50LicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ0Egc21vb3RoIGFwcHJvYWNoIGFuZ2xlIHJlZHVjZXMgbGF0ZXJhbCBzaGVhciBvbiB0aGUgYnJpZGdlIGFuZCBoZWxwcyBjb252b3lzIGNyb3NzIGZhc3Rlci4nLFxuICAgIHJlYWxXb3JsZEV4YW1wbGU6XG4gICAgICAnSGlnaHdheSBvbi1yYW1wcyBjdXJ2ZSBnZW50bHkgc28gdmVoaWNsZXMgY2FuIG1lcmdlIHNtb290aGx5IHdpdGhvdXQgc2hhcnAsIHN0cmVzc2Z1bCB0dXJucy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1NhZmV0eSBGYWN0b3InLFxuICAgIGNhdGVnb3J5OiAnU3RydWN0dXJlJyxcbiAgICBwbGFpbk1lYW5pbmc6XG4gICAgICAnSG93IG1hbnkgdGltZXMgc3Ryb25nZXIgeW91ciBicmlkZ2UgaXMgdGhhbiB0aGUgbWluaW11bSBuZWVkZWQuIDEuMDAgaXMgcmlnaHQgb24gdGhlIGVkZ2U7IDEuMjUrIGdpdmVzIGEgc2FmZSBjdXNoaW9uLicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ0FpbSBmb3IgR3JlZW4gKDEuMjUgb3IgaGlnaGVyKSBzbyB1bmV4cGVjdGVkIGJ1bXBzIG9yIGZsb29kIHN1cmdlcyB3aWxsIG5vdCBjYXVzZSBmYWlsdXJlLicsXG4gICAgcmVhbFdvcmxkRXhhbXBsZTpcbiAgICAgICdFbGV2YXRvciBjYWJsZXMgYXJlIGJ1aWx0IHdpdGggYSBTYWZldHkgRmFjdG9yIG9mIDggb3IgbW9yZSBzbyB0aGV5IHN0YXkgc2FmZSBldmVuIHVuZGVyIHN1ZGRlbiBzdG9wcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0Zsb29kIFN1cmdlJyxcbiAgICBjYXRlZ29yeTogJ0h5ZHJvbG9neScsXG4gICAgcGxhaW5NZWFuaW5nOlxuICAgICAgJ0Egc3VkZGVuIHdhdmUgb2YgZmFzdGVyLCBkZWVwZXIgd2F0ZXIgY2F1c2VkIGJ5IGhlYXZ5IHJhaW4gb3IgbWVsdGluZyBtb3VudGFpbiBzbm93LicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ1Rlc3QgeW91ciBTY2VuYXJpbyAyICYgMyBicmlkZ2VzIHdpdGggRmxvb2QgU3VyZ2UgT04gdG8gdmVyaWZ5IHlvdXIgY2FibGVzIGhvbGQgaW4gcGVhayBjdXJyZW50cy4nLFxuICAgIHJlYWxXb3JsZEV4YW1wbGU6XG4gICAgICAnRGFtcyBhbmQgcml2ZXIgZ2F1Z2VzIHdhcm4gdG93bnMgZG93bnN0cmVhbSB3aGVuIHNwcmluZyBzbm93bWVsdCByYWlzZXMgcml2ZXIgdmVsb2NpdHkuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdGbGFuay1Gb3JkIFRpbWluZycsXG4gICAgY2F0ZWdvcnk6ICdTdHJhdGVneScsXG4gICAgcGxhaW5NZWFuaW5nOlxuICAgICAgJ1VzaW5nIGEgc2hhbGxvdyByb2NreSBzaG9hbCAoZm9yZCkgYWxvbmdzaWRlIHRoZSBtYWluIGJyaWRnZSBzbyBsaWdodGVyIGdyb3VwcyBjYW4gY3Jvc3Mgc2ltdWx0YW5lb3VzbHkgYXQgYW4gYW5nbGUuJyxcbiAgICBpbkdhbWVUaXA6XG4gICAgICAnSW4gU2NlbmFyaW8gMywgY29tcGFyZSBEaXJlY3QgQnJpZGdlIHZzLiBTcGxpdCBCcmlkZ2UgKyBGbGFuay1Gb3JkIHRvIHNlZSBob3cgZGl2aWRpbmcgdHJhZmZpYyBjdXRzIGNyb3NzaW5nIHRpbWUgYW5kIGRlY2sgbG9hZC4nLFxuICAgIHJlYWxXb3JsZEV4YW1wbGU6XG4gICAgICAnQ2l0eSBwbGFubmVycyBwYWlyIG1haW4gYnJpZGdlcyB3aXRoIGZlcnJpZXMgb3IgYnlwYXNzIGxhbmVzIHRvIHByZXZlbnQgdHJhZmZpYyBib3R0bGVuZWNrcy4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgeyBDZWxsRGF0YSwgU2NlbmFyaW9Db25maWcsIFRlcnJhaW5UeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGJ1aWxkR3JpZChcbiAgY29sczogbnVtYmVyLFxuICByb3dzOiBudW1iZXIsXG4gIHdhdGVyQ29sczogW251bWJlciwgbnVtYmVyXSxcbiAgYmFzZVNwZWVkOiBudW1iZXIsXG4gIHJvY2tzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPixcbiAgZm9yZHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+LFxuICB3ZXN0QWJ1dG1lbnQ6IHsgYzogbnVtYmVyOyByOiBudW1iZXIgfSxcbiAgZWFzdEFidXRtZW50OiB7IGM6IG51bWJlcjsgcjogbnVtYmVyIH0sXG4gIHNwZWVkQm9vc3RDb2xzOiBudW1iZXJbXSA9IFtdXG4pOiBDZWxsRGF0YVtdIHtcbiAgY29uc3Qgcm9ja1NldCA9IG5ldyBTZXQocm9ja3MubWFwKChbYywgcl0pID0+IGAke2N9LCR7cn1gKSk7XG4gIGNvbnN0IGZvcmRTZXQgPSBuZXcgU2V0KGZvcmRzLm1hcCgoW2MsIHJdKSA9PiBgJHtjfSwke3J9YCkpO1xuICBjb25zdCBib29zdFNldCA9IG5ldyBTZXQoc3BlZWRCb29zdENvbHMpO1xuICBjb25zdCBbd01pbiwgd01heF0gPSB3YXRlckNvbHM7XG4gIGNvbnN0IG1pZEMgPSAod01pbiArIHdNYXgpIC8gMjtcbiAgY29uc3QgaGFsZlNwYW4gPSBNYXRoLm1heCgxLCAod01heCAtIHdNaW4pIC8gMik7XG5cbiAgY29uc3QgY2VsbHM6IENlbGxEYXRhW10gPSBbXTtcbiAgZm9yIChsZXQgciA9IDA7IHIgPCByb3dzOyByKyspIHtcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8IGNvbHM7IGMrKykge1xuICAgICAgbGV0IHRlcnJhaW46IFRlcnJhaW5UeXBlID0gJ3dhdGVyJztcbiAgICAgIGxldCBjdXJyZW50U3BlZWQgPSAwO1xuICAgICAgbGV0IGRlcHRoID0gMDtcblxuICAgICAgaWYgKGMgPCB3TWluKSB7XG4gICAgICAgIHRlcnJhaW4gPSAnYmFua193ZXN0JztcbiAgICAgIH0gZWxzZSBpZiAoYyA+IHdNYXgpIHtcbiAgICAgICAgdGVycmFpbiA9ICdiYW5rX2Vhc3QnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3Qga2V5ID0gYCR7Y30sJHtyfWA7XG4gICAgICAgIGNvbnN0IGRpc3RGcm9tTWlkID0gTWF0aC5hYnMoYyAtIG1pZEMpIC8gaGFsZlNwYW47XG4gICAgICAgIC8vIFBhcmFib2xpYyBjaGFubmVsIGZsb3cgcHJvZmlsZTogZmFzdGVzdCBpbiBjZW50ZXIsIHNsb3dlciBuZWFyIGJhbmtzXG4gICAgICAgIGNvbnN0IHByb2ZpbGUgPSAxLjAgLSAwLjM1ICogZGlzdEZyb21NaWQgKiBkaXN0RnJvbU1pZDtcbiAgICAgICAgY29uc3QgYm9vc3QgPSBib29zdFNldC5oYXMoYykgPyAxLjIyIDogMS4wO1xuXG4gICAgICAgIGlmIChyb2NrU2V0LmhhcyhrZXkpKSB7XG4gICAgICAgICAgdGVycmFpbiA9ICdyb2NrJztcbiAgICAgICAgICBkZXB0aCA9IDEuNjtcbiAgICAgICAgICBjdXJyZW50U3BlZWQgPSBOdW1iZXIoKGJhc2VTcGVlZCAqIHByb2ZpbGUgKiAwLjkgKiBib29zdCkudG9GaXhlZCgyKSk7XG4gICAgICAgIH0gZWxzZSBpZiAoZm9yZFNldC5oYXMoa2V5KSkge1xuICAgICAgICAgIHRlcnJhaW4gPSAnZm9yZCc7XG4gICAgICAgICAgZGVwdGggPSAwLjg1O1xuICAgICAgICAgIGN1cnJlbnRTcGVlZCA9IE51bWJlcigoYmFzZVNwZWVkICogMC42MikudG9GaXhlZCgyKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGVycmFpbiA9ICd3YXRlcic7XG4gICAgICAgICAgZGVwdGggPSBOdW1iZXIoKDMuOCAtIDEuNCAqIGRpc3RGcm9tTWlkKS50b0ZpeGVkKDEpKTtcbiAgICAgICAgICBjdXJyZW50U3BlZWQgPSBOdW1iZXIoKGJhc2VTcGVlZCAqIHByb2ZpbGUgKiBib29zdCkudG9GaXhlZCgyKSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgY2VsbDogQ2VsbERhdGEgPSB7IGMsIHIsIHRlcnJhaW4sIGN1cnJlbnRTcGVlZCwgZGVwdGggfTtcbiAgICAgIGlmIChjID09PSB3ZXN0QWJ1dG1lbnQuYyAmJiByID09PSB3ZXN0QWJ1dG1lbnQucikge1xuICAgICAgICBjZWxsLmlzQWJ1dG1lbnQgPSAnd2VzdCc7XG4gICAgICB9IGVsc2UgaWYgKGMgPT09IGVhc3RBYnV0bWVudC5jICYmIHIgPT09IGVhc3RBYnV0bWVudC5yKSB7XG4gICAgICAgIGNlbGwuaXNBYnV0bWVudCA9ICdlYXN0JztcbiAgICAgIH1cbiAgICAgIGNlbGxzLnB1c2goY2VsbCk7XG4gICAgfVxuICB9XG4gIHJldHVybiBjZWxscztcbn1cblxuZXhwb3J0IGNvbnN0IFNDRU5BUklPUzogU2NlbmFyaW9Db25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAxLFxuICAgIGNvZGU6ICdQTEFOIEknLFxuICAgIHRpdGxlOiAnTWFpbiBDcm9zc2luZzogUG9udG9vbiBCcmlkZ2UnLFxuICAgIHN1YnRpdGxlOiAnU3RlYWR5IEN1cnJlbnQgXHUwMEI3IFdpZGUgUml2ZXIgQ2hhbm5lbCcsXG4gICAgeWVhckxhYmVsOiAnU0FKXHUwMEQzIFJJVkVSIFx1MDBCNyBBUFJJTCAxMjQxJyxcbiAgICBicmllZmluZzpcbiAgICAgICdCdWlsZCBhIHBvbnRvb24tc3VwcG9ydGVkIHRydXNzIGJyaWRnZSBmcm9tIFdlc3QgQmFuayAoVykgdG8gRWFzdCBCYW5rIChFKSBzdHJvbmcgZW5vdWdoIHRvIGNhcnJ5IDEyIHRvbnMgb2Ygc3VwcGx5IHdhZ29ucyBhY3Jvc3MgYSBzdGVhZHkgc3ByaW5nIGN1cnJlbnQuJyxcbiAgICBjb2xzOiAxMixcbiAgICByb3dzOiA4LFxuICAgIGJ1ZGdldDogMTQ1LFxuICAgIHJlcXVpcmVkTG9hZFRvbnM6IDEyLFxuICAgIG1heERyaWZ0UGN0OiAyOCxcbiAgICByZXF1aXJlZFNhZmV0eUZhY3RvcjogMS4yNSxcbiAgICBiYXNlQ3VycmVudFNwZWVkOiAyLjIsXG4gICAgZmxvb2RNdWx0aXBsaWVyOiAxLjAsXG4gICAgc3VwcG9ydHNGbG9vZFN1cmdlOiBmYWxzZSxcbiAgICBzdXBwb3J0c1N0cmF0ZWd5OiBmYWxzZSxcbiAgICB1bmxvY2tlZFRvb2xzOiBbJ3BvbnRvb24nLCAndHJ1c3MnLCAnZXJhc2UnXSxcbiAgICB3ZXN0QWJ1dG1lbnQ6IHsgYzogMSwgcjogNCB9LFxuICAgIGVhc3RBYnV0bWVudDogeyBjOiAxMCwgcjogNCB9LFxuICAgIGNlbGxzOiBidWlsZEdyaWQoXG4gICAgICAxMixcbiAgICAgIDgsXG4gICAgICBbMiwgOV0sXG4gICAgICAyLjIsXG4gICAgICBbXG4gICAgICAgIFs0LCA0XSxcbiAgICAgICAgWzcsIDRdLFxuICAgICAgXSxcbiAgICAgIFtdLFxuICAgICAgeyBjOiAxLCByOiA0IH0sXG4gICAgICB7IGM6IDEwLCByOiA0IH1cbiAgICApLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ0luIDEyNDEsIHRoZSBtYWluIHN0b25lLWFuZC10aW1iZXIgY3Jvc3Npbmcgb3ZlciB0aGUgU2FqXHUwMEYzIFJpdmVyIHdhcyBhIHZpdGFsIG5hcnJvdyBjaG9rZSBwb2ludC4gRW5naW5lZXJzIGhhZCB0byBiYWxhbmNlIHJhcGlkIGJyaWRnZSBhc3NlbWJseSB3aXRoIGVub3VnaCBmbG9hdGluZyBzdXBwb3J0cyB0byBob2xkIHN1cHBseSBjYXJ0cy4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246XG4gICAgICAnTW9kZXJuIGZsb2F0aW5nIHBvbnRvb24gYnJpZGdlcyB1c2UgdGhlIHNhbWUgc3BhY2luZyBtYXRoOiBwbGFjaW5nIGJ1b3lhbmN5IHN1cHBvcnRzIGF0IHJlZ3VsYXIgaW50ZXJ2YWxzIGtlZXBzIGRlY2sgYmVuZGluZyB3ZWxsIHdpdGhpbiBzYWZlIGxpbWl0cy4nLFxuICAgIGludHJvQ29uY2VwdDogJ3RydXNzX3BvbnRvb24nLFxuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgY29kZTogJ1BMQU4gSUknLFxuICAgIHRpdGxlOiAnUmFwaWQgQ3VycmVudCAmIEZsb29kIFN1cmdlJyxcbiAgICBzdWJ0aXRsZTogJ1N3aWZ0IE1pZC1DaGFubmVsIFx1MDBCNyBVcHN0cmVhbSBBbmNob3IgQ2FibGVzJyxcbiAgICB5ZWFyTGFiZWw6ICdTUFJJTkcgU05PV01FTFQgXHUwMEI3IFNBSlx1MDBEMyBDSEFOTkVMJyxcbiAgICBicmllZmluZzpcbiAgICAgICdTbm93bWVsdCBoYXMgYWNjZWxlcmF0ZWQgdGhlIFNhalx1MDBGMyBjdXJyZW50ISBCdWlsZCBhIDE2LXRvbiBjcm9zc2luZyBhbmNob3JlZCB0byByb2NreSBmb3VuZGF0aW9ucyB3aXRoIGFuZ2xlZCB1cHN0cmVhbSBBbmNob3IgQ2FibGVzIHNvIGl0IHN1cnZpdmVzIGEgU2Vhc29uYWwgRmxvb2QgU3VyZ2UuJyxcbiAgICBjb2xzOiAxMixcbiAgICByb3dzOiA4LFxuICAgIGJ1ZGdldDogMTg1LFxuICAgIHJlcXVpcmVkTG9hZFRvbnM6IDE2LFxuICAgIG1heERyaWZ0UGN0OiAyNSxcbiAgICByZXF1aXJlZFNhZmV0eUZhY3RvcjogMS4yNSxcbiAgICBiYXNlQ3VycmVudFNwZWVkOiAzLjcsXG4gICAgZmxvb2RNdWx0aXBsaWVyOiAxLjQ4LFxuICAgIHN1cHBvcnRzRmxvb2RTdXJnZTogdHJ1ZSxcbiAgICBzdXBwb3J0c1N0cmF0ZWd5OiBmYWxzZSxcbiAgICB1bmxvY2tlZFRvb2xzOiBbJ3BvbnRvb24nLCAndHJ1c3MnLCAnY2FibGUnLCAnZXJhc2UnXSxcbiAgICB3ZXN0QWJ1dG1lbnQ6IHsgYzogMSwgcjogNCB9LFxuICAgIGVhc3RBYnV0bWVudDogeyBjOiAxMCwgcjogNCB9LFxuICAgIGNlbGxzOiBidWlsZEdyaWQoXG4gICAgICAxMixcbiAgICAgIDgsXG4gICAgICBbMiwgOV0sXG4gICAgICAzLjcsXG4gICAgICBbXG4gICAgICAgIFs0LCAzXSxcbiAgICAgICAgWzQsIDRdLFxuICAgICAgICBbNywgNF0sXG4gICAgICAgIFs3LCA1XSxcbiAgICAgIF0sXG4gICAgICBbXSxcbiAgICAgIHsgYzogMSwgcjogNCB9LFxuICAgICAgeyBjOiAxMCwgcjogNCB9LFxuICAgICAgWzUsIDZdXG4gICAgKSxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdTcHJpbmcgdGhhdyBhbG9uZyB0aGUgU2FqXHUwMEYzIFZhbGxleSB0dXJuZWQgY2FsbSBjcm9zc2luZ3MgaW50byBydXNoaW5nIHRvcnJlbnRzLiBBbmNob3JpbmcgcG9udG9vbnMgdXBzdHJlYW0gYXQgfjQ1XHUwMEIwIHByZXZlbnRlZCBjdXJyZW50cyBmcm9tIGJvd2luZyBhbmQgc25hcHBpbmcgdGhlIHJvYWR3YXkuJyxcbiAgICByZWFsV29ybGRDb25uZWN0aW9uOlxuICAgICAgJ0VuZ2luZWVycyB1c2UgdmVjdG9yIGRlY29tcG9zaXRpb24gKGJyZWFraW5nIGRpYWdvbmFsIGNhYmxlIGZvcmNlIGludG8gdXBzdHJlYW0gYW5kIHNpZGV3YXlzIGNvbXBvbmVudHMpIHRvIGJyYWNlIGJyaWRnZXMsIGRhbXMsIGFuZCBvZmZzaG9yZSBwbGF0Zm9ybXMgYWdhaW5zdCBmbG9vZHMuJyxcbiAgICBpbnRyb0NvbmNlcHQ6ICdhbmNob3JfZHJpZnQnLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgY29kZTogJ1BMQU4gSUlJJyxcbiAgICB0aXRsZTogJ05hcnJvdyBHb3JnZSAmIEZsYW5rLUZvcmQgVGltaW5nJyxcbiAgICBzdWJ0aXRsZTogJ1ByZWZhYnJpY2F0ZWQgU3BhbnMgXHUwMEI3IEhpc3RvcmljYWwgU3RyYXRlZ3kgQ29tcGFyaXNvbicsXG4gICAgeWVhckxhYmVsOiAnU0FKXHUwMEQzIEdPUkdFICYgU09VVEhFUk4gU0hPQUwgXHUwMEI3IDEyNDEnLFxuICAgIGJyaWVmaW5nOlxuICAgICAgJ1NwYW4gYSBzd2lmdCByb2NreSBnb3JnZSBmb3IgMjAtdG9uIGNvbnZveXMgdXNpbmcgUHJlZmFicmljYXRlZCBTcGFucyBhbmQgQW5jaG9yIENhYmxlcy4gQ29tcGFyZSBEaXJlY3QgTWFpbiBCcmlkZ2UgdnMuIFNwbGl0IEJyaWRnZSArIEZsYW5rLUZvcmQgdGltaW5nIHRvIGZpbmQgdGhlIHNhZmVzdCwgZmFzdGVzdCBjcm9zc2luZyEnLFxuICAgIGNvbHM6IDEyLFxuICAgIHJvd3M6IDgsXG4gICAgYnVkZ2V0OiAyMjAsXG4gICAgcmVxdWlyZWRMb2FkVG9uczogMjAsXG4gICAgbWF4RHJpZnRQY3Q6IDIyLFxuICAgIHJlcXVpcmVkU2FmZXR5RmFjdG9yOiAxLjMsXG4gICAgYmFzZUN1cnJlbnRTcGVlZDogNC4zLFxuICAgIGZsb29kTXVsdGlwbGllcjogMS4zOCxcbiAgICBzdXBwb3J0c0Zsb29kU3VyZ2U6IHRydWUsXG4gICAgc3VwcG9ydHNTdHJhdGVneTogdHJ1ZSxcbiAgICB1bmxvY2tlZFRvb2xzOiBbJ3BvbnRvb24nLCAndHJ1c3MnLCAncHJlZmFiJywgJ2NhYmxlJywgJ2VyYXNlJ10sXG4gICAgd2VzdEFidXRtZW50OiB7IGM6IDIsIHI6IDMgfSxcbiAgICBlYXN0QWJ1dG1lbnQ6IHsgYzogOSwgcjogMyB9LFxuICAgIGNlbGxzOiBidWlsZEdyaWQoXG4gICAgICAxMixcbiAgICAgIDgsXG4gICAgICBbMywgOF0sXG4gICAgICA0LjMsXG4gICAgICBbXG4gICAgICAgIFs0LCAzXSxcbiAgICAgICAgWzcsIDNdLFxuICAgICAgICBbNSwgMl0sXG4gICAgICBdLFxuICAgICAgW1xuICAgICAgICBbMywgNl0sXG4gICAgICAgIFs0LCA2XSxcbiAgICAgICAgWzUsIDVdLFxuICAgICAgICBbNiwgNV0sXG4gICAgICAgIFs3LCA2XSxcbiAgICAgICAgWzgsIDZdLFxuICAgICAgXSxcbiAgICAgIHsgYzogMiwgcjogMyB9LFxuICAgICAgeyBjOiA5LCByOiAzIH0sXG4gICAgICBbNSwgNl1cbiAgICApLFxuICAgIGZvcmRQYXRoOiBbXG4gICAgICB7IGM6IDIsIHI6IDYgfSxcbiAgICAgIHsgYzogMywgcjogNiB9LFxuICAgICAgeyBjOiA0LCByOiA2IH0sXG4gICAgICB7IGM6IDUsIHI6IDUgfSxcbiAgICAgIHsgYzogNiwgcjogNSB9LFxuICAgICAgeyBjOiA3LCByOiA2IH0sXG4gICAgICB7IGM6IDgsIHI6IDYgfSxcbiAgICAgIHsgYzogOSwgcjogNiB9LFxuICAgIF0sXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnQXQgdGhlIEJhdHRsZSBvZiBNb2hpICgxMjQxKSwgY3Jvc3Npbmcgb25seSB0aGUgbmFycm93IG1haW4gYnJpZGdlIGNyZWF0ZWQgYSBzZXZlcmUgYm90dGxlbmVjay4gRmxhbmtpbmcgYWNyb3NzIHNoYWxsb3cgZ3JhdmVsIGZvcmRzIGF0IGFuIG9ibGlxdWUgYW5nbGUgZGl2aWRlZCB0cmFmZmljIGFuZCBjaGFuZ2VkIHRoZSB0aW1pbmcgb2YgdGhlIGVudGlyZSBjcm9zc2luZy4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246XG4gICAgICAnTW9kZXJuIHRyYW5zcG9ydCBwbGFubmVycyBjb21iaW5lIGhpZ2gtY2FwYWNpdHkgbW9kdWxhciBicmlkZ2VzIHdpdGggcGFyYWxsZWwgYnlwYXNzIHJvdXRlcyB0byBiYWxhbmNlIHN0cnVjdHVyYWwgbG9hZCwgdHJhdmVsIHRpbWUsIGFuZCBzYWZldHkuJyxcbiAgICBpbnRyb0NvbmNlcHQ6ICdwcmVmYWJfZm9yZCcsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgVE9PTF9DT1NUUzogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgcG9udG9vbjogMTQsXG4gIHRydXNzOiAxMCxcbiAgcHJlZmFiOiAxOCxcbiAgY2FibGU6IDgsXG59O1xuIiwgImltcG9ydCB7IFRPT0xfQ09TVFMgfSBmcm9tICcuL3NjZW5hcmlvcyc7XG5pbXBvcnQge1xuICBCcmlkZ2VNZXRyaWNzLFxuICBCcmlkZ2VQaWVjZSxcbiAgQ2VsbERhdGEsXG4gIENyb3NzaW5nU3RyYXRlZ3ksXG4gIEVsZW1lbnRTdHJlc3MsXG4gIEdyaWRDb29yZCxcbiAgU2NlbmFyaW9Db25maWcsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgZnVuY3Rpb24gY29vcmRLZXkoYzogbnVtYmVyLCByOiBudW1iZXIpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7Y30sJHtyfWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDZWxsKHNjZW5hcmlvOiBTY2VuYXJpb0NvbmZpZywgYzogbnVtYmVyLCByOiBudW1iZXIpOiBDZWxsRGF0YSB8IHVuZGVmaW5lZCB7XG4gIGlmIChjIDwgMCB8fCBjID49IHNjZW5hcmlvLmNvbHMgfHwgciA8IDAgfHwgciA+PSBzY2VuYXJpby5yb3dzKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gc2NlbmFyaW8uY2VsbHNbciAqIHNjZW5hcmlvLmNvbHMgKyBjXTtcbn1cblxuLyoqXG4gKiBCRlMgcGF0aCBmcm9tIHdlc3QgYWJ1dG1lbnQgdG8gZWFzdCBhYnV0bWVudCB0aHJvdWdoIHBsYWNlZCBzcGFuIHRpbGVzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZmluZEJyaWRnZVBhdGgoXG4gIHNjZW5hcmlvOiBTY2VuYXJpb0NvbmZpZyxcbiAgcGllY2VzOiBNYXA8c3RyaW5nLCBCcmlkZ2VQaWVjZT5cbik6IEdyaWRDb29yZFtdIHwgbnVsbCB7XG4gIGNvbnN0IHN0YXJ0ID0gc2NlbmFyaW8ud2VzdEFidXRtZW50O1xuICBjb25zdCBnb2FsID0gc2NlbmFyaW8uZWFzdEFidXRtZW50O1xuICBjb25zdCBzdGFydEtleSA9IGNvb3JkS2V5KHN0YXJ0LmMsIHN0YXJ0LnIpO1xuICBjb25zdCBnb2FsS2V5ID0gY29vcmRLZXkoZ29hbC5jLCBnb2FsLnIpO1xuXG4gIGNvbnN0IHF1ZXVlOiBHcmlkQ29vcmRbXSA9IFtzdGFydF07XG4gIGNvbnN0IHBhcmVudCA9IG5ldyBNYXA8c3RyaW5nLCBHcmlkQ29vcmQgfCBudWxsPigpO1xuICBwYXJlbnQuc2V0KHN0YXJ0S2V5LCBudWxsKTtcblxuICBjb25zdCBkaXJzID0gW1xuICAgIHsgZGM6IDEsIGRyOiAwIH0sXG4gICAgeyBkYzogLTEsIGRyOiAwIH0sXG4gICAgeyBkYzogMCwgZHI6IC0xIH0sXG4gICAgeyBkYzogMCwgZHI6IDEgfSxcbiAgXTtcblxuICB3aGlsZSAocXVldWUubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IGN1ciA9IHF1ZXVlLnNoaWZ0KCkhO1xuICAgIGNvbnN0IGN1cktleSA9IGNvb3JkS2V5KGN1ci5jLCBjdXIucik7XG4gICAgaWYgKGN1cktleSA9PT0gZ29hbEtleSkge1xuICAgICAgY29uc3QgcGF0aDogR3JpZENvb3JkW10gPSBbXTtcbiAgICAgIGxldCBub2RlOiBHcmlkQ29vcmQgfCBudWxsID0gY3VyO1xuICAgICAgd2hpbGUgKG5vZGUpIHtcbiAgICAgICAgcGF0aC5wdXNoKG5vZGUpO1xuICAgICAgICBub2RlID0gcGFyZW50LmdldChjb29yZEtleShub2RlLmMsIG5vZGUucikpID8/IG51bGw7XG4gICAgICB9XG4gICAgICBwYXRoLnJldmVyc2UoKTtcbiAgICAgIHJldHVybiBwYXRoO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgZCBvZiBkaXJzKSB7XG4gICAgICBjb25zdCBuYyA9IGN1ci5jICsgZC5kYztcbiAgICAgIGNvbnN0IG5yID0gY3VyLnIgKyBkLmRyO1xuICAgICAgY29uc3QgbktleSA9IGNvb3JkS2V5KG5jLCBucik7XG4gICAgICBpZiAocGFyZW50LmhhcyhuS2V5KSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGNlbGwgPSBnZXRDZWxsKHNjZW5hcmlvLCBuYywgbnIpO1xuICAgICAgaWYgKCFjZWxsKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNHb2FsID0gbktleSA9PT0gZ29hbEtleTtcbiAgICAgIGNvbnN0IHBpZWNlID0gcGllY2VzLmdldChuS2V5KTtcbiAgICAgIGNvbnN0IGhhc0RlY2sgPSBwaWVjZSAmJiBwaWVjZS5zcGFuVHlwZSAhPT0gJ25vbmUnO1xuXG4gICAgICBpZiAoaXNHb2FsIHx8IGhhc0RlY2spIHtcbiAgICAgICAgcGFyZW50LnNldChuS2V5LCBjdXIpO1xuICAgICAgICBxdWV1ZS5wdXNoKHsgYzogbmMsIHI6IG5yIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVCdWRnZXRVc2VkKHBpZWNlczogTWFwPHN0cmluZywgQnJpZGdlUGllY2U+KTogbnVtYmVyIHtcbiAgbGV0IHRvdGFsID0gMDtcbiAgZm9yIChjb25zdCBwIG9mIHBpZWNlcy52YWx1ZXMoKSkge1xuICAgIGlmIChwLmhhc1BvbnRvb24pIHRvdGFsICs9IFRPT0xfQ09TVFMucG9udG9vbjtcbiAgICBpZiAocC5zcGFuVHlwZSA9PT0gJ3RydXNzJykgdG90YWwgKz0gVE9PTF9DT1NUUy50cnVzcztcbiAgICBpZiAocC5zcGFuVHlwZSA9PT0gJ3ByZWZhYicpIHRvdGFsICs9IFRPT0xfQ09TVFMucHJlZmFiO1xuICAgIGlmIChwLmhhc0NhYmxlKSB0b3RhbCArPSBUT09MX0NPU1RTLmNhYmxlO1xuICB9XG4gIHJldHVybiB0b3RhbDtcbn1cblxuLyoqXG4gKiBFdmFsdWF0ZSBzdHJ1Y3R1cmFsIGdlb21ldHJ5LCBsb2FkIGNhcGFjaXR5LCBjdXJyZW50IGRyaWZ0LCBhcHByb2FjaCBhbmdsZSwgYW5kIHN0cmVzcyB6b25lcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGV2YWx1YXRlQnJpZGdlKFxuICBzY2VuYXJpbzogU2NlbmFyaW9Db25maWcsXG4gIHBpZWNlczogTWFwPHN0cmluZywgQnJpZGdlUGllY2U+LFxuICBmbG9vZFN1cmdlQWN0aXZlOiBib29sZWFuLFxuICBzdHJhdGVneTogQ3Jvc3NpbmdTdHJhdGVneSxcbiAgYWN0aXZlV2Fnb25DZWxscz86IFNldDxzdHJpbmc+XG4pOiBCcmlkZ2VNZXRyaWNzIHtcbiAgY29uc3QgYnVkZ2V0VXNlZCA9IGNvbXB1dGVCdWRnZXRVc2VkKHBpZWNlcyk7XG4gIGNvbnN0IHBhdGggPSBmaW5kQnJpZGdlUGF0aChzY2VuYXJpbywgcGllY2VzKTtcbiAgY29uc3QgY29ubmVjdGVkID0gcGF0aCAhPT0gbnVsbDtcblxuICBjb25zdCBmbG9vZE11bHQgPSBmbG9vZFN1cmdlQWN0aXZlICYmIHNjZW5hcmlvLnN1cHBvcnRzRmxvb2RTdXJnZSA/IHNjZW5hcmlvLmZsb29kTXVsdGlwbGllciA6IDEuMDtcblxuICAvLyBTdHJhdGVneSBtb2RpZmllcnMgKFNjZW5hcmlvIDMgaGlzdG9yaWNhbCBjb21wYXJpc29uKVxuICBjb25zdCBlZmZlY3RpdmVSZXF1aXJlZExvYWQgPVxuICAgIHNjZW5hcmlvLnN1cHBvcnRzU3RyYXRlZ3kgJiYgc3RyYXRlZ3kgPT09ICdzcGxpdF9mb3JkJ1xuICAgICAgPyBNYXRoLnJvdW5kKHNjZW5hcmlvLnJlcXVpcmVkTG9hZFRvbnMgKiAwLjgyICogMTApIC8gMTBcbiAgICAgIDogc2NlbmFyaW8ucmVxdWlyZWRMb2FkVG9ucztcblxuICBjb25zdCBzdHJhdGVneURyaWZ0RmFjdG9yID1cbiAgICBzY2VuYXJpby5zdXBwb3J0c1N0cmF0ZWd5ICYmIHN0cmF0ZWd5ID09PSAnbWFpbl9hbmdsZWQnID8gMC44NiA6IDEuMDtcblxuICAvLyBDb2xsZWN0IGFsbCBzdXBwb3J0IG5vZGVzIChiYW5rcyArIHBvbnRvb25zKVxuICBjb25zdCBzdXBwb3J0czogQXJyYXk8eyBjOiBudW1iZXI7IHI6IG51bWJlcjsgaXNSb2NrOiBib29sZWFuIH0+ID0gW1xuICAgIHsgYzogc2NlbmFyaW8ud2VzdEFidXRtZW50LmMsIHI6IHNjZW5hcmlvLndlc3RBYnV0bWVudC5yLCBpc1JvY2s6IHRydWUgfSxcbiAgICB7IGM6IHNjZW5hcmlvLmVhc3RBYnV0bWVudC5jLCByOiBzY2VuYXJpby5lYXN0QWJ1dG1lbnQuciwgaXNSb2NrOiB0cnVlIH0sXG4gIF07XG4gIGZvciAoY29uc3QgcCBvZiBwaWVjZXMudmFsdWVzKCkpIHtcbiAgICBpZiAocC5oYXNQb250b29uKSB7XG4gICAgICBjb25zdCBjZWxsID0gZ2V0Q2VsbChzY2VuYXJpbywgcC5jLCBwLnIpO1xuICAgICAgc3VwcG9ydHMucHVzaCh7IGM6IHAuYywgcjogcC5yLCBpc1JvY2s6IGNlbGw/LnRlcnJhaW4gPT09ICdyb2NrJyB9KTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBzdHJlc3NlcyA9IG5ldyBNYXA8c3RyaW5nLCBFbGVtZW50U3RyZXNzPigpO1xuICBsZXQgbWluU3BhbkNhcGFjaXR5ID0gSW5maW5pdHk7XG4gIGxldCB0b3RhbERyaWZ0Rm9yY2UgPSAwO1xuICBsZXQgcG9udG9vbkNvdW50ID0gMDtcbiAgbGV0IHRvdGFsQW5nbGVPZmZzZXQgPSAwO1xuICBsZXQgc3BhbkNvdW50ID0gMDtcblxuICAvLyBFdmFsdWF0ZSBlYWNoIHBsYWNlZCBwaWVjZVxuICBmb3IgKGNvbnN0IFtrZXksIHBpZWNlXSBvZiBwaWVjZXMuZW50cmllcygpKSB7XG4gICAgY29uc3QgY2VsbCA9IGdldENlbGwoc2NlbmFyaW8sIHBpZWNlLmMsIHBpZWNlLnIpO1xuICAgIGlmICghY2VsbCkgY29udGludWU7XG5cbiAgICBsZXQgbG9hZFN0cmVzcyA9IDAuMTU7XG4gICAgbGV0IGRyaWZ0U3RyZXNzID0gMC4xO1xuICAgIGxldCByZWFzb24gPSAnV2l0aGluIHNhZmUgZHJhZnRpbmcgdG9sZXJhbmNlLic7XG5cbiAgICAvLyAxLiBTcGFuIGxvYWQgZXZhbHVhdGlvbiAoYmVuZGluZyBtb21lbnQgZ3Jvd3Mgd2l0aCB1bnN1cHBvcnRlZCBkaXN0YW5jZSlcbiAgICBpZiAocGllY2Uuc3BhblR5cGUgIT09ICdub25lJykge1xuICAgICAgc3BhbkNvdW50Kys7XG4gICAgICBsZXQgbWluRGlzdCA9IEluZmluaXR5O1xuICAgICAgbGV0IG5lYXJlc3RPblJvY2sgPSBmYWxzZTtcbiAgICAgIGZvciAoY29uc3QgcyBvZiBzdXBwb3J0cykge1xuICAgICAgICBjb25zdCBkID0gTWF0aC5hYnMocy5jIC0gcGllY2UuYykgKyBNYXRoLmFicyhzLnIgLSBwaWVjZS5yKTtcbiAgICAgICAgaWYgKGQgPCBtaW5EaXN0KSB7XG4gICAgICAgICAgbWluRGlzdCA9IGQ7XG4gICAgICAgICAgbmVhcmVzdE9uUm9jayA9IHMuaXNSb2NrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGlzUHJlZmFiID0gcGllY2Uuc3BhblR5cGUgPT09ICdwcmVmYWInO1xuICAgICAgbGV0IGJhc2VDYXA6IG51bWJlcjtcbiAgICAgIGlmIChpc1ByZWZhYikge1xuICAgICAgICBiYXNlQ2FwID0gbWluRGlzdCA9PT0gMCA/IDM4IDogbWluRGlzdCA9PT0gMSA/IDMyIDogbWluRGlzdCA9PT0gMiA/IDI0IDogbWluRGlzdCA9PT0gMyA/IDE1IDogOTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJhc2VDYXAgPSBtaW5EaXN0ID09PSAwID8gMjUgOiBtaW5EaXN0ID09PSAxID8gMjAgOiBtaW5EaXN0ID09PSAyID8gMTIuNSA6IG1pbkRpc3QgPT09IDMgPyA3LjUgOiA0LjU7XG4gICAgICB9XG5cbiAgICAgIGlmIChuZWFyZXN0T25Sb2NrICYmIG1pbkRpc3QgPD0gMSkge1xuICAgICAgICBiYXNlQ2FwICo9IDEuMTU7XG4gICAgICB9XG5cbiAgICAgIC8vIExpdmUgd2Fnb24gcHVsc2UgZHVyaW5nIHN0cmVzcyB0ZXN0XG4gICAgICBjb25zdCBsaXZlRmFjdG9yID0gYWN0aXZlV2Fnb25DZWxscyAmJiBhY3RpdmVXYWdvbkNlbGxzLmhhcyhrZXkpID8gMS4xNCA6IDEuMDtcbiAgICAgIGNvbnN0IGVmZmVjdGl2ZUNhcCA9IGJhc2VDYXAgLyBsaXZlRmFjdG9yO1xuXG4gICAgICBpZiAoZWZmZWN0aXZlQ2FwIDwgbWluU3BhbkNhcGFjaXR5KSB7XG4gICAgICAgIG1pblNwYW5DYXBhY2l0eSA9IGVmZmVjdGl2ZUNhcDtcbiAgICAgIH1cblxuICAgICAgbG9hZFN0cmVzcyA9IGVmZmVjdGl2ZVJlcXVpcmVkTG9hZCAvIE1hdGgubWF4KDEsIGVmZmVjdGl2ZUNhcCk7XG4gICAgICBpZiAobG9hZFN0cmVzcyA+PSAwLjkyKSB7XG4gICAgICAgIHJlYXNvbiA9IGlzUHJlZmFiXG4gICAgICAgICAgPyBgTG9uZyB1bnN1cHBvcnRlZCBnYXAgYXQgQyR7cGllY2UuY30tUiR7cGllY2Uucn0uIEFkZCBhIFBvbnRvb24gU3VwcG9ydCBuZWFyYnkuYFxuICAgICAgICAgIDogYFVuc3VwcG9ydGVkIHRydXNzIHNwYW4gYXQgQyR7cGllY2UuY30tUiR7cGllY2Uucn0gaXMgYmVuZGluZyB1bmRlciAke2VmZmVjdGl2ZVJlcXVpcmVkTG9hZH10IGxvYWQuIEFkZCBhIFBvbnRvb24gb3IgUHJlZmFiIFNwYW4hYDtcbiAgICAgIH0gZWxzZSBpZiAobG9hZFN0cmVzcyA+PSAwLjY4KSB7XG4gICAgICAgIHJlYXNvbiA9IGBNb2RlcmF0ZSBiZW5kaW5nIGxvYWQgYXQgQyR7cGllY2UuY30tUiR7cGllY2Uucn0gKHVuc3VwcG9ydGVkIGRpc3RhbmNlICR7bWluRGlzdH0pLmA7XG4gICAgICB9XG5cbiAgICAgIHRvdGFsQW5nbGVPZmZzZXQgKz0gTWF0aC5hYnMocGllY2UuciAtIHNjZW5hcmlvLndlc3RBYnV0bWVudC5yKTtcbiAgICB9XG5cbiAgICAvLyAyLiBQb250b29uICYgQ3VycmVudCBEcmlmdCBldmFsdWF0aW9uXG4gICAgaWYgKHBpZWNlLmhhc1BvbnRvb24pIHtcbiAgICAgIHBvbnRvb25Db3VudCsrO1xuICAgICAgY29uc3QgdiA9IGNlbGwuY3VycmVudFNwZWVkICogZmxvb2RNdWx0O1xuICAgICAgLy8gRHJhZyBmb3JjZSBwcm9wb3J0aW9uYWwgdG8gdl4yXG4gICAgICBsZXQgcmF3RHJpZnQgPSB2ICogdiAqIDIuMTUgKiBzdHJhdGVneURyaWZ0RmFjdG9yO1xuXG4gICAgICAvLyBSb2NreSByaXZlcmJlZCBmb3VuZGF0aW9uIGRyYW1hdGljYWxseSBzdGFiaWxpemVzIHBvbnRvb24gYW5jaG9yc1xuICAgICAgaWYgKGNlbGwudGVycmFpbiA9PT0gJ3JvY2snKSB7XG4gICAgICAgIHJhd0RyaWZ0ICo9IDAuNTY7XG4gICAgICB9XG5cbiAgICAgIC8vIFVwc3RyZWFtIGFuY2hvciBjYWJsZSB2ZWN0b3IgcmVzaXN0YW5jZTogc2luKDIqdGhldGEpIHBlYWtzIGF0IDQ1IGRlZ1xuICAgICAgaWYgKHBpZWNlLmhhc0NhYmxlKSB7XG4gICAgICAgIGNvbnN0IHJhZCA9IChwaWVjZS5jYWJsZUFuZ2xlICogTWF0aC5QSSkgLyAxODA7XG4gICAgICAgIGNvbnN0IGFuZ2xlRWZmaWNpZW5jeSA9IE1hdGgubWF4KDAuMzUsIE1hdGguc2luKDIgKiByYWQpKTtcbiAgICAgICAgY29uc3QgcmVkdWN0aW9uID0gMC43MiAqIGFuZ2xlRWZmaWNpZW5jeTtcbiAgICAgICAgcmF3RHJpZnQgKj0gMSAtIHJlZHVjdGlvbjtcbiAgICAgIH1cblxuICAgICAgdG90YWxEcmlmdEZvcmNlICs9IHJhd0RyaWZ0O1xuICAgICAgZHJpZnRTdHJlc3MgPSByYXdEcmlmdCAvIE1hdGgubWF4KDgsIHNjZW5hcmlvLm1heERyaWZ0UGN0ICogMC45NSk7XG5cbiAgICAgIGlmIChkcmlmdFN0cmVzcyA+PSAwLjkyICYmIGRyaWZ0U3RyZXNzID49IGxvYWRTdHJlc3MpIHtcbiAgICAgICAgaWYgKCFwaWVjZS5oYXNDYWJsZSAmJiBzY2VuYXJpby51bmxvY2tlZFRvb2xzLmluY2x1ZGVzKCdjYWJsZScpKSB7XG4gICAgICAgICAgcmVhc29uID0gYFN3aWZ0IGN1cnJlbnQgKCR7di50b0ZpeGVkKDEpfSBtL3MpIHB1c2hpbmcgUG9udG9vbiBDJHtwaWVjZS5jfS1SJHtwaWVjZS5yfSBkb3duc3RyZWFtISBBdHRhY2ggYW4gdXBzdHJlYW0gQW5jaG9yIENhYmxlLmA7XG4gICAgICAgIH0gZWxzZSBpZiAocGllY2UuaGFzQ2FibGUgJiYgKHBpZWNlLmNhYmxlQW5nbGUgPCAzMiB8fCBwaWVjZS5jYWJsZUFuZ2xlID4gNTgpKSB7XG4gICAgICAgICAgcmVhc29uID0gYEFuY2hvciBDYWJsZSBhdCBDJHtwaWVjZS5jfS1SJHtwaWVjZS5yfSBpcyBhdCAke3BpZWNlLmNhYmxlQW5nbGV9XHUwMEIwLiBBZGp1c3QgY2xvc2VyIHRvIDQ1XHUwMEIwIGZvciBtYXhpbXVtIHVwc3RyZWFtIGdyaXAhYDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZWFzb24gPSBgSGVhdnkgY3VycmVudCBkcmFnIGF0IEMke3BpZWNlLmN9LVIke3BpZWNlLnJ9LiBVc2UgUm9ja3kgUml2ZXJiZWQgZGlhbW9uZHMgb3IgdXBzdHJlYW0gY2FibGVzLmA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBjb21iaW5lZCA9IE1hdGgubWF4KGxvYWRTdHJlc3MsIGRyaWZ0U3RyZXNzKTtcbiAgICBjb25zdCB6b25lOiAnc2FmZScgfCAnbW9kZXJhdGUnIHwgJ2NyaXRpY2FsJyA9XG4gICAgICBjb21iaW5lZCA+PSAwLjk0ID8gJ2NyaXRpY2FsJyA6IGNvbWJpbmVkID49IDAuNjYgPyAnbW9kZXJhdGUnIDogJ3NhZmUnO1xuXG4gICAgc3RyZXNzZXMuc2V0KGtleSwge1xuICAgICAga2V5LFxuICAgICAgYzogcGllY2UuYyxcbiAgICAgIHI6IHBpZWNlLnIsXG4gICAgICBsb2FkU3RyZXNzLFxuICAgICAgZHJpZnRTdHJlc3MsXG4gICAgICBjb21iaW5lZCxcbiAgICAgIHpvbmUsXG4gICAgICByZWFzb24sXG4gICAgfSk7XG4gIH1cblxuICAvLyBBZ2dyZWdhdGUgbWV0cmljc1xuICBjb25zdCBsb2FkQ2FwYWNpdHlUb25zID1cbiAgICBzcGFuQ291bnQgPT09IDAgfHwgIU51bWJlci5pc0Zpbml0ZShtaW5TcGFuQ2FwYWNpdHkpXG4gICAgICA/IDBcbiAgICAgIDogTWF0aC5yb3VuZChtaW5TcGFuQ2FwYWNpdHkgKiAxMCkgLyAxMDtcblxuICAvLyBBdmVyYWdlIGRyaWZ0IGFjcm9zcyBwb250b29ucyAob3IgYmFzZWxpbmUgY2hhbm5lbCBkcmlmdCBpZiBzcGFucyBoYXZlIG5vIHBvbnRvb25zKVxuICBsZXQgY3VycmVudERyaWZ0UGN0ID0gMDtcbiAgaWYgKHBvbnRvb25Db3VudCA+IDApIHtcbiAgICBjdXJyZW50RHJpZnRQY3QgPSBNYXRoLnJvdW5kKCh0b3RhbERyaWZ0Rm9yY2UgLyBwb250b29uQ291bnQpICogMTApIC8gMTA7XG4gIH0gZWxzZSBpZiAoc3BhbkNvdW50ID4gMCkge1xuICAgIC8vIFVuc3VwcG9ydGVkIGhhbmdpbmcgYnJpZGdlIHN1ZmZlcnMgc3dheVxuICAgIGN1cnJlbnREcmlmdFBjdCA9IE1hdGgucm91bmQoc2NlbmFyaW8uYmFzZUN1cnJlbnRTcGVlZCAqIGZsb29kTXVsdCAqIDguNSAqIDEwKSAvIDEwO1xuICB9XG5cbiAgLy8gQXBwcm9hY2ggYW5nbGU6IDAgZGVnID0gc3RyYWlnaHQgcGVycGVuZGljdWxhciB0byBjdXJyZW50ICg5MCBkZWcgdG8gYmFuaylcbiAgbGV0IGFwcHJvYWNoQW5nbGVEZWcgPSA5MDtcbiAgaWYgKHNwYW5Db3VudCA+IDApIHtcbiAgICBjb25zdCBhdmdSb3dPZmZzZXQgPSB0b3RhbEFuZ2xlT2Zmc2V0IC8gc3BhbkNvdW50O1xuICAgIGFwcHJvYWNoQW5nbGVEZWcgPSBNYXRoLnJvdW5kKDkwIC0gTWF0aC5taW4oMjgsIGF2Z1Jvd09mZnNldCAqIDkpKTtcbiAgfVxuICBpZiAoc2NlbmFyaW8uc3VwcG9ydHNTdHJhdGVneSAmJiBzdHJhdGVneSA9PT0gJ21haW5fYW5nbGVkJykge1xuICAgIGFwcHJvYWNoQW5nbGVEZWcgPSA3NjtcbiAgfSBlbHNlIGlmIChzY2VuYXJpby5zdXBwb3J0c1N0cmF0ZWd5ICYmIHN0cmF0ZWd5ID09PSAnc3BsaXRfZm9yZCcpIHtcbiAgICBhcHByb2FjaEFuZ2xlRGVnID0gNjg7XG4gIH1cblxuICAvLyBTYWZldHkgZmFjdG9yOiByYXRpbyBvZiBjYXBhY2l0eSB0byBkZW1hbmQgb24gYm90aCBsb2FkIGFuZCBkcmlmdFxuICBsZXQgc2FmZXR5RmFjdG9yID0gMDtcbiAgaWYgKGNvbm5lY3RlZCAmJiBsb2FkQ2FwYWNpdHlUb25zID4gMCkge1xuICAgIGNvbnN0IGxvYWRTRiA9IGxvYWRDYXBhY2l0eVRvbnMgLyBNYXRoLm1heCgxLCBlZmZlY3RpdmVSZXF1aXJlZExvYWQpO1xuICAgIGNvbnN0IGRyaWZ0U0YgPSBzY2VuYXJpby5tYXhEcmlmdFBjdCAvIE1hdGgubWF4KDEsIGN1cnJlbnREcmlmdFBjdCk7XG4gICAgc2FmZXR5RmFjdG9yID0gTWF0aC5yb3VuZChNYXRoLm1pbihsb2FkU0YsIGRyaWZ0U0YpICogMTAwKSAvIDEwMDtcbiAgfVxuXG4gIC8vIENyb3NzaW5nIHRpbWUgZXN0aW1hdGUgKG1pbnV0ZXMpIGZvciBoaXN0b3JpY2FsIHN0cmF0ZWd5IGNvbXBhcmlzb25cbiAgbGV0IGNyb3NzaW5nVGltZU1pbiA9IDQyO1xuICBsZXQgZm9yZEJvbnVzUGN0ID0gMDtcbiAgaWYgKHNjZW5hcmlvLnN1cHBvcnRzU3RyYXRlZ3kpIHtcbiAgICBpZiAoc3RyYXRlZ3kgPT09ICdzcGxpdF9mb3JkJykge1xuICAgICAgY3Jvc3NpbmdUaW1lTWluID0gMjQ7XG4gICAgICBmb3JkQm9udXNQY3QgPSA0MztcbiAgICB9IGVsc2UgaWYgKHN0cmF0ZWd5ID09PSAnbWFpbl9hbmdsZWQnKSB7XG4gICAgICBjcm9zc2luZ1RpbWVNaW4gPSAzNDtcbiAgICAgIGZvcmRCb251c1BjdCA9IDE5O1xuICAgIH0gZWxzZSB7XG4gICAgICBjcm9zc2luZ1RpbWVNaW4gPSA0NDtcbiAgICAgIGZvcmRCb251c1BjdCA9IDA7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGNyb3NzaW5nVGltZU1pbiA9IE1hdGgubWF4KDIwLCAzOCAtIHBvbnRvb25Db3VudCAqIDIpO1xuICB9XG5cbiAgLy8gRmluZCB3ZWFrZXN0IGVsZW1lbnRcbiAgbGV0IHdlYWtlc3RFbGVtZW50OiBFbGVtZW50U3RyZXNzIHwgbnVsbCA9IG51bGw7XG4gIGZvciAoY29uc3Qgc3Qgb2Ygc3RyZXNzZXMudmFsdWVzKCkpIHtcbiAgICBpZiAoIXdlYWtlc3RFbGVtZW50IHx8IHN0LmNvbWJpbmVkID4gd2Vha2VzdEVsZW1lbnQuY29tYmluZWQpIHtcbiAgICAgIHdlYWtlc3RFbGVtZW50ID0gc3Q7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYnVkZ2V0T2sgPSBidWRnZXRVc2VkIDw9IHNjZW5hcmlvLmJ1ZGdldDtcbiAgY29uc3QgcGFzc2VkID1cbiAgICBjb25uZWN0ZWQgJiZcbiAgICBidWRnZXRPayAmJlxuICAgIGxvYWRDYXBhY2l0eVRvbnMgPj0gZWZmZWN0aXZlUmVxdWlyZWRMb2FkICYmXG4gICAgY3VycmVudERyaWZ0UGN0IDw9IHNjZW5hcmlvLm1heERyaWZ0UGN0ICYmXG4gICAgc2FmZXR5RmFjdG9yID49IHNjZW5hcmlvLnJlcXVpcmVkU2FmZXR5RmFjdG9yO1xuXG4gIGxldCBzdW1tYXJ5RGlhZ25vc2lzID0gJ1BsYWNlIFBvbnRvb25zIGFuZCBUcnVzcyBTcGFucyBmcm9tIFdlc3QgKFcpIHRvIEVhc3QgKEUpLic7XG4gIGlmICghY29ubmVjdGVkKSB7XG4gICAgc3VtbWFyeURpYWdub3NpcyA9ICdCcmlkZ2UgaXMgaW5jb21wbGV0ZSBcdTIwMTQgY29ubmVjdCBhIGNvbnRpbnVvdXMgc3BhbiBmcm9tIFdlc3QgQmFuayAoVykgdG8gRWFzdCBCYW5rIChFKS4nO1xuICB9IGVsc2UgaWYgKCFidWRnZXRPaykge1xuICAgIHN1bW1hcnlEaWFnbm9zaXMgPSBgT3ZlciBkcmFmdGluZyBidWRnZXQgKCR7YnVkZ2V0VXNlZH0vJHtzY2VuYXJpby5idWRnZXR9KS4gRXJhc2UgZXh0cmEgcGllY2VzIHRvIHN0YXkgd2l0aGluIG1hdGVyaWFscy5gO1xuICB9IGVsc2UgaWYgKGN1cnJlbnREcmlmdFBjdCA+IHNjZW5hcmlvLm1heERyaWZ0UGN0KSB7XG4gICAgc3VtbWFyeURpYWdub3NpcyA9XG4gICAgICB3ZWFrZXN0RWxlbWVudD8ucmVhc29uIHx8XG4gICAgICBgQ3VycmVudCBEcmlmdCAoJHtjdXJyZW50RHJpZnRQY3R9JSkgZXhjZWVkcyB0aGUgJHtzY2VuYXJpby5tYXhEcmlmdFBjdH0lIHNhZmUgbGltaXQuIEFkZCB1cHN0cmVhbSBBbmNob3IgQ2FibGVzIWA7XG4gIH0gZWxzZSBpZiAobG9hZENhcGFjaXR5VG9ucyA8IGVmZmVjdGl2ZVJlcXVpcmVkTG9hZCB8fCBzYWZldHlGYWN0b3IgPCBzY2VuYXJpby5yZXF1aXJlZFNhZmV0eUZhY3Rvcikge1xuICAgIHN1bW1hcnlEaWFnbm9zaXMgPVxuICAgICAgd2Vha2VzdEVsZW1lbnQ/LnJlYXNvbiB8fFxuICAgICAgYFNhZmV0eSBGYWN0b3IgKCR7c2FmZXR5RmFjdG9yLnRvRml4ZWQoMil9KSBpcyBiZWxvdyAke3NjZW5hcmlvLnJlcXVpcmVkU2FmZXR5RmFjdG9yLnRvRml4ZWQoMil9LiBBZGQgUG9udG9vbiBTdXBwb3J0cyBvciBQcmVmYWIgU3BhbnMgdG8gc2hvcnRlbiB1bnN1cHBvcnRlZCBnYXBzIWA7XG4gIH0gZWxzZSB7XG4gICAgc3VtbWFyeURpYWdub3NpcyA9IGBCbHVlcHJpbnQgdmVyaWZpZWQhIFNhZmV0eSBGYWN0b3IgJHtzYWZldHlGYWN0b3IudG9GaXhlZCgyKX1cdTAwRDcgZXhjZWVkcyB0aGUgJHtzY2VuYXJpby5yZXF1aXJlZFNhZmV0eUZhY3Rvci50b0ZpeGVkKDIpfVx1MDBENyB0YXJnZXQuYDtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgY29ubmVjdGVkLFxuICAgIGxvYWRDYXBhY2l0eVRvbnMsXG4gICAgcmVxdWlyZWRMb2FkVG9uczogZWZmZWN0aXZlUmVxdWlyZWRMb2FkLFxuICAgIGN1cnJlbnREcmlmdFBjdCxcbiAgICBtYXhEcmlmdFBjdDogc2NlbmFyaW8ubWF4RHJpZnRQY3QsXG4gICAgYXBwcm9hY2hBbmdsZURlZyxcbiAgICBzYWZldHlGYWN0b3IsXG4gICAgcmVxdWlyZWRTYWZldHlGYWN0b3I6IHNjZW5hcmlvLnJlcXVpcmVkU2FmZXR5RmFjdG9yLFxuICAgIGJ1ZGdldFVzZWQsXG4gICAgYnVkZ2V0TGltaXQ6IHNjZW5hcmlvLmJ1ZGdldCxcbiAgICBjcm9zc2luZ1RpbWVNaW4sXG4gICAgZm9yZEJvbnVzUGN0LFxuICAgIHN0cmVzc2VzLFxuICAgIHdlYWtlc3RFbGVtZW50LFxuICAgIHBhc3NlZCxcbiAgICBzdW1tYXJ5RGlhZ25vc2lzLFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNvb3JkS2V5LCBnZXRDZWxsIH0gZnJvbSAnLi9waHlzaWNzJztcbmltcG9ydCB7XG4gIEJyaWRnZU1ldHJpY3MsXG4gIEJyaWRnZVBpZWNlLFxuICBDcm9zc2luZ1N0cmF0ZWd5LFxuICBHcmlkQ29vcmQsXG4gIFNjZW5hcmlvQ29uZmlnLFxuICBTdHJlc3NUZXN0U3RhdGUsXG4gIFRvb2xUeXBlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBHcmlkVHJhbnNmb3JtIHtcbiAgb2Zmc2V0WDogbnVtYmVyO1xuICBvZmZzZXRZOiBudW1iZXI7XG4gIGNlbGxTaXplOiBudW1iZXI7XG4gIHdpZHRoOiBudW1iZXI7XG4gIGhlaWdodDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3RyZWFtUGFydGljbGUge1xuICBjb2xOb3JtOiBudW1iZXI7IC8vIDAuLjEgYWNyb3NzIHdhdGVyXG4gIHlOb3JtOiBudW1iZXI7IC8vIDAuLjEgZG93biBjYW52YXNcbiAgc3BlZWRNdWx0OiBudW1iZXI7XG4gIGxlbmd0aDogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQmx1ZXByaW50UmVuZGVyZXIge1xuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHByaXZhdGUgcGFwZXJJbWFnZTogSFRNTEltYWdlRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBhcGVyUGF0dGVybjogQ2FudmFzUGF0dGVybiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBhcnRpY2xlczogU3RyZWFtUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGRwciA9IDE7XG4gIHByaXZhdGUgdmlld1dpZHRoID0gMTI4MDtcbiAgcHJpdmF0ZSB2aWV3SGVpZ2h0ID0gNzIwO1xuICBwdWJsaWMgZ3JpZFRyYW5zZm9ybTogR3JpZFRyYW5zZm9ybSA9IHtcbiAgICBvZmZzZXRYOiA4MCxcbiAgICBvZmZzZXRZOiA5MCxcbiAgICBjZWxsU2l6ZTogNjQsXG4gICAgd2lkdGg6IDc2OCxcbiAgICBoZWlnaHQ6IDUxMixcbiAgfTtcblxuICBjb25zdHJ1Y3RvcihjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGluaXRpYWxpemUgMkQgY2FudmFzIGNvbnRleHQnKTtcbiAgICB9XG4gICAgdGhpcy5jdHggPSBjdHg7XG5cbiAgICAvLyBTZWVkIGRldGVybWluaXN0aWMgcml2ZXIgc3RyZWFtbGluZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBjb2xOb3JtOiAoKGkgKiAzNykgJSAxMDApIC8gMTAwLFxuICAgICAgICB5Tm9ybTogKChpICogNTMpICUgMTAwKSAvIDEwMCxcbiAgICAgICAgc3BlZWRNdWx0OiAwLjc1ICsgKChpICogMTkpICUgNTApIC8gMTAwLFxuICAgICAgICBsZW5ndGg6IDIyICsgKChpICogMTMpICUgMjgpLFxuICAgICAgICBhbHBoYTogMC4yMiArICgoaSAqIDcpICUgMzApIC8gMTAwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gTG9hZCBzdWJ0bGUgYmx1ZXByaW50IHBhcGVyIHRleHR1cmVcbiAgICBjb25zdCBpbWcgPSBuZXcgSW1hZ2UoKTtcbiAgICBpbWcuc3JjID0gJ2Fzc2V0cy90ZXh0dXJlcy9ibHVlcHJpbnRfcGFwZXIucG5nJztcbiAgICBpbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgdGhpcy5wYXBlckltYWdlID0gaW1nO1xuICAgICAgdGhpcy5wYXBlclBhdHRlcm4gPSB0aGlzLmN0eC5jcmVhdGVQYXR0ZXJuKGltZywgJ3JlcGVhdCcpO1xuICAgIH07XG4gIH1cblxuICBwdWJsaWMgcmVzaXplKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyLCBzY2VuYXJpbzogU2NlbmFyaW9Db25maWcpOiB2b2lkIHtcbiAgICB0aGlzLnZpZXdXaWR0aCA9IE1hdGgubWF4KDMyMCwgd2lkdGgpO1xuICAgIHRoaXMudmlld0hlaWdodCA9IE1hdGgubWF4KDMyMCwgaGVpZ2h0KTtcbiAgICB0aGlzLmRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuXG4gICAgdGhpcy5jYW52YXMud2lkdGggPSBNYXRoLmZsb29yKHRoaXMudmlld1dpZHRoICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY2FudmFzLmhlaWdodCA9IE1hdGguZmxvb3IodGhpcy52aWV3SGVpZ2h0ICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY2FudmFzLnN0eWxlLndpZHRoID0gYCR7dGhpcy52aWV3V2lkdGh9cHhgO1xuICAgIHRoaXMuY2FudmFzLnN0eWxlLmhlaWdodCA9IGAke3RoaXMudmlld0hlaWdodH1weGA7XG5cbiAgICB0aGlzLmNvbXB1dGVHcmlkVHJhbnNmb3JtKHNjZW5hcmlvKTtcbiAgfVxuXG4gIHB1YmxpYyBjb21wdXRlR3JpZFRyYW5zZm9ybShzY2VuYXJpbzogU2NlbmFyaW9Db25maWcpOiB2b2lkIHtcbiAgICBjb25zdCBpc1BvcnRyYWl0ID0gdGhpcy52aWV3SGVpZ2h0ID4gdGhpcy52aWV3V2lkdGggKiAxLjA1O1xuICAgIGNvbnN0IHRvcFNhZmUgPSBpc1BvcnRyYWl0ID8gMTI0IDogODQ7XG4gICAgY29uc3QgYm90dG9tU2FmZSA9IGlzUG9ydHJhaXQgPyAxNjggOiAxMTI7XG4gICAgY29uc3Qgc2lkZVNhZmUgPSBpc1BvcnRyYWl0ID8gMTQgOiAzNjtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDI0MCwgdGhpcy52aWV3V2lkdGggLSBzaWRlU2FmZSAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE4MCwgdGhpcy52aWV3SGVpZ2h0IC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgY29uc3QgY2VsbFNpemUgPSBNYXRoLmZsb29yKE1hdGgubWluKGF2YWlsVyAvIHNjZW5hcmlvLmNvbHMsIGF2YWlsSCAvIHNjZW5hcmlvLnJvd3MpKTtcbiAgICBjb25zdCBncmlkVyA9IGNlbGxTaXplICogc2NlbmFyaW8uY29scztcbiAgICBjb25zdCBncmlkSCA9IGNlbGxTaXplICogc2NlbmFyaW8ucm93cztcblxuICAgIHRoaXMuZ3JpZFRyYW5zZm9ybSA9IHtcbiAgICAgIG9mZnNldFg6IE1hdGguZmxvb3IoKHRoaXMudmlld1dpZHRoIC0gZ3JpZFcpIC8gMiksXG4gICAgICBvZmZzZXRZOiBNYXRoLmZsb29yKHRvcFNhZmUgKyAoYXZhaWxIIC0gZ3JpZEgpIC8gMiksXG4gICAgICBjZWxsU2l6ZSxcbiAgICAgIHdpZHRoOiBncmlkVyxcbiAgICAgIGhlaWdodDogZ3JpZEgsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzY3JlZW5Ub0dyaWQoY2xpZW50WDogbnVtYmVyLCBjbGllbnRZOiBudW1iZXIsIHNjZW5hcmlvOiBTY2VuYXJpb0NvbmZpZyk6IEdyaWRDb29yZCB8IG51bGwge1xuICAgIGNvbnN0IHJlY3QgPSB0aGlzLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCB4ID0gY2xpZW50WCAtIHJlY3QubGVmdDtcbiAgICBjb25zdCB5ID0gY2xpZW50WSAtIHJlY3QudG9wO1xuICAgIGNvbnN0IHsgb2Zmc2V0WCwgb2Zmc2V0WSwgY2VsbFNpemUgfSA9IHRoaXMuZ3JpZFRyYW5zZm9ybTtcbiAgICBjb25zdCBjID0gTWF0aC5mbG9vcigoeCAtIG9mZnNldFgpIC8gY2VsbFNpemUpO1xuICAgIGNvbnN0IHIgPSBNYXRoLmZsb29yKCh5IC0gb2Zmc2V0WSkgLyBjZWxsU2l6ZSk7XG4gICAgaWYgKGMgPCAwIHx8IGMgPj0gc2NlbmFyaW8uY29scyB8fCByIDwgMCB8fCByID49IHNjZW5hcmlvLnJvd3MpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGMsIHIgfTtcbiAgfVxuXG4gIHB1YmxpYyBncmlkVG9DZW50ZXIoYzogbnVtYmVyLCByOiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHsgb2Zmc2V0WCwgb2Zmc2V0WSwgY2VsbFNpemUgfSA9IHRoaXMuZ3JpZFRyYW5zZm9ybTtcbiAgICByZXR1cm4ge1xuICAgICAgeDogb2Zmc2V0WCArIChjICsgMC41KSAqIGNlbGxTaXplLFxuICAgICAgeTogb2Zmc2V0WSArIChyICsgMC41KSAqIGNlbGxTaXplLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHBhcmFtczoge1xuICAgIHRpbWU6IG51bWJlcjtcbiAgICBzY2VuYXJpbzogU2NlbmFyaW9Db25maWc7XG4gICAgcGllY2VzOiBNYXA8c3RyaW5nLCBCcmlkZ2VQaWVjZT47XG4gICAgbWV0cmljczogQnJpZGdlTWV0cmljcztcbiAgICBob3ZlckNlbGw6IEdyaWRDb29yZCB8IG51bGw7XG4gICAgYWN0aXZlVG9vbDogVG9vbFR5cGU7XG4gICAgYW5jaG9yQW5nbGU6IG51bWJlcjtcbiAgICBmbG9vZFN1cmdlOiBib29sZWFuO1xuICAgIHN0cmF0ZWd5OiBDcm9zc2luZ1N0cmF0ZWd5O1xuICAgIHN0cmVzc1Rlc3Q6IFN0cmVzc1Rlc3RTdGF0ZTtcbiAgICBoaWdobGlnaHRDZWxscz86IEdyaWRDb29yZFtdO1xuICAgIGlzVGl0bGVTY3JlZW46IGJvb2xlYW47XG4gIH0pOiB2b2lkIHtcbiAgICBjb25zdCB7XG4gICAgICB0aW1lLFxuICAgICAgc2NlbmFyaW8sXG4gICAgICBwaWVjZXMsXG4gICAgICBtZXRyaWNzLFxuICAgICAgaG92ZXJDZWxsLFxuICAgICAgYWN0aXZlVG9vbCxcbiAgICAgIGFuY2hvckFuZ2xlLFxuICAgICAgZmxvb2RTdXJnZSxcbiAgICAgIHN0cmF0ZWd5LFxuICAgICAgc3RyZXNzVGVzdCxcbiAgICAgIGhpZ2hsaWdodENlbGxzLFxuICAgICAgaXNUaXRsZVNjcmVlbixcbiAgICB9ID0gcGFyYW1zO1xuXG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc2NhbGUodGhpcy5kcHIsIHRoaXMuZHByKTtcblxuICAgIC8vIDEuIEJsdWVwcmludCBjeWFub3R5cGUgYmFja2Ryb3BcbiAgICBpZiAodGhpcy5wYXBlclBhdHRlcm4pIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSB0aGlzLnBhcGVyUGF0dGVybjtcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLnZpZXdXaWR0aCwgdGhpcy52aWV3SGVpZ2h0KTtcbiAgICAgIC8vIFRpbnQgb3ZlcmxheSBmb3IgY29uc2lzdGVudCByaWNoIG5hdnkgYmx1ZXByaW50IHRvbmVcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg4LCAyNCwgNDQsIDAuNTIpJztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLnZpZXdXaWR0aCwgdGhpcy52aWV3SGVpZ2h0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgYmcgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgMCwgMCwgdGhpcy52aWV3SGVpZ2h0KTtcbiAgICAgIGJnLmFkZENvbG9yU3RvcCgwLCAnIzBhMWYzNicpO1xuICAgICAgYmcuYWRkQ29sb3JTdG9wKDEsICcjMDcxNjI4Jyk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYmc7XG4gICAgICBjdHguZmlsbFJlY3QoMCwgMCwgdGhpcy52aWV3V2lkdGgsIHRoaXMudmlld0hlaWdodCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGZ1bGwtdmlld3BvcnQgZHJhZnRpbmcgc3ViLWdyaWRcbiAgICB0aGlzLmRyYXdCYWNrZHJvcEdyaWQoY3R4LCB0aW1lKTtcblxuICAgIC8vIDIuIERyYWZ0aW5nIGJvYXJkIGZyYW1lICYgY29vcmRpbmF0ZSBydWxlcnNcbiAgICB0aGlzLmRyYXdCb2FyZEZyYW1lKGN0eCwgc2NlbmFyaW8pO1xuXG4gICAgLy8gMy4gVGVycmFpbiBjZWxscyAoYmFua3MsIHdhdGVyIGNoYW5uZWwsIHJvY2t5IGZvdW5kYXRpb25zLCBmbGFuay1mb3JkKVxuICAgIGNvbnN0IGFjdGl2ZUZsb29kID0gZmxvb2RTdXJnZSB8fCBzdHJlc3NUZXN0LmZsb29kQWN0aXZlO1xuICAgIHRoaXMuZHJhd1RlcnJhaW4oY3R4LCBzY2VuYXJpbywgdGltZSwgYWN0aXZlRmxvb2QsIHN0cmF0ZWd5KTtcblxuICAgIC8vIDQuIEFuaW1hdGVkIHJpdmVyIGN1cnJlbnQgdmVjdG9ycyAmIHN0cmVhbWxpbmVzXG4gICAgdGhpcy5kcmF3Q3VycmVudFZlY3RvcnMoY3R4LCBzY2VuYXJpbywgdGltZSwgYWN0aXZlRmxvb2QsIHN0cmVzc1Rlc3QpO1xuXG4gICAgLy8gNS4gUHVsc2luZyB0dXRvcmlhbCAvIHRhcmdldCBndWlkZSBoaWdobGlnaHRzXG4gICAgaWYgKGhpZ2hsaWdodENlbGxzICYmIGhpZ2hsaWdodENlbGxzLmxlbmd0aCA+IDAgJiYgIWlzVGl0bGVTY3JlZW4pIHtcbiAgICAgIHRoaXMuZHJhd1R1dG9yaWFsSGlnaGxpZ2h0cyhjdHgsIGhpZ2hsaWdodENlbGxzLCB0aW1lKTtcbiAgICB9XG5cbiAgICAvLyA2LiBQbGFjZWQgYnJpZGdlIGVsZW1lbnRzOiBjYWJsZXMsIHBvbnRvb25zLCB0cnVzcyAmIHByZWZhYiBzcGFucyB3aXRoIGNvbG9yLWNvZGVkIHN0cmVzcyB6b25lc1xuICAgIHRoaXMuZHJhd0JyaWRnZVBpZWNlcyhjdHgsIHNjZW5hcmlvLCBwaWVjZXMsIG1ldHJpY3MsIHRpbWUsIHN0cmVzc1Rlc3QpO1xuXG4gICAgLy8gNy4gQW5pbWF0ZWQgc3VwcGx5IHdhZ29ucyAmIGZsYW5rLWZvcmQgc2NvdXRzIGR1cmluZyBzdHJlc3MgdGVzdFxuICAgIGlmIChzdHJlc3NUZXN0LmFjdGl2ZSB8fCBzdHJlc3NUZXN0LmZpbmlzaGVkKSB7XG4gICAgICB0aGlzLmRyYXdDb252b3lzKGN0eCwgc3RyZXNzVGVzdCk7XG4gICAgfVxuXG4gICAgLy8gOC4gSG92ZXIgcHJldmlldyAmIGxpdmUgYW5jaG9yIHByb3RyYWN0b3JcbiAgICBpZiAoaG92ZXJDZWxsICYmICFpc1RpdGxlU2NyZWVuICYmICFzdHJlc3NUZXN0LmFjdGl2ZSkge1xuICAgICAgdGhpcy5kcmF3SG92ZXJQcmV2aWV3KGN0eCwgc2NlbmFyaW8sIGhvdmVyQ2VsbCwgYWN0aXZlVG9vbCwgYW5jaG9yQW5nbGUsIHBpZWNlcywgdGltZSk7XG4gICAgfVxuXG4gICAgLy8gOS4gV2Vhay1wb2ludCBwdWxzZSBjYWxsb3V0IG9uIGZhaWxlZCBzdHJlc3MgdGVzdFxuICAgIGlmIChzdHJlc3NUZXN0LmZpbmlzaGVkICYmICFzdHJlc3NUZXN0LnBhc3NlZCAmJiBzdHJlc3NUZXN0LmZhaWxlZENvb3JkKSB7XG4gICAgICB0aGlzLmRyYXdGYWlsdXJlTWFya2VyKGN0eCwgc3RyZXNzVGVzdC5mYWlsZWRDb29yZCwgdGltZSk7XG4gICAgfVxuXG4gICAgLy8gMTAuIENvbXBhc3Mgcm9zZSAmIHNjYWxlIGJhciBpbiBib3R0b20tbGVmdCBvZiBkcmFmdGluZyBib2FyZFxuICAgIHRoaXMuZHJhd0NvbXBhc3NSb3NlKGN0eCwgdGltZSk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3QmFja2Ryb3BHcmlkKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCB0aW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gMzI7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoOTQsIDE4NCwgMjU1LCAwLjA2KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGZvciAobGV0IHggPSAwOyB4IDwgdGhpcy52aWV3V2lkdGg7IHggKz0gc3RlcCkge1xuICAgICAgY3R4Lm1vdmVUbyh4ICsgMC41LCAwKTtcbiAgICAgIGN0eC5saW5lVG8oeCArIDAuNSwgdGhpcy52aWV3SGVpZ2h0KTtcbiAgICB9XG4gICAgZm9yIChsZXQgeSA9IDA7IHkgPCB0aGlzLnZpZXdIZWlnaHQ7IHkgKz0gc3RlcCkge1xuICAgICAgY3R4Lm1vdmVUbygwLCB5ICsgMC41KTtcbiAgICAgIGN0eC5saW5lVG8odGhpcy52aWV3V2lkdGgsIHkgKyAwLjUpO1xuICAgIH1cbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBTdWJ0bGUgcHVsc2luZyBkcmFmdGluZyByYWRhciBzY2FubGluZSBhY3Jvc3MgdGhlIGJsdWVwcmludFxuICAgIGNvbnN0IHNjYW5ZID0gKCh0aW1lICogMjgpICUgKHRoaXMudmlld0hlaWdodCArIDEyMCkpIC0gNjA7XG4gICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCBzY2FuWSAtIDQwLCAwLCBzY2FuWSArIDQwKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSg3MiwgMTk4LCAyNTUsIDApJyk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMC41LCAncmdiYSg3MiwgMTk4LCAyNTUsIDAuMDQ1KScpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDcyLCAxOTgsIDI1NSwgMCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguZmlsbFJlY3QoMCwgc2NhblkgLSA0MCwgdGhpcy52aWV3V2lkdGgsIDgwKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0JvYXJkRnJhbWUoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHNjZW5hcmlvOiBTY2VuYXJpb0NvbmZpZyk6IHZvaWQge1xuICAgIGNvbnN0IHsgb2Zmc2V0WCwgb2Zmc2V0WSwgd2lkdGgsIGhlaWdodCwgY2VsbFNpemUgfSA9IHRoaXMuZ3JpZFRyYW5zZm9ybTtcbiAgICBjb25zdCBwYWQgPSAxMDtcblxuICAgIC8vIE91dGVyIHRlY2huaWNhbCBib3JkZXJcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMzAsIDIxMCwgMjU1LCAwLjM4KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuNTtcbiAgICBjdHguc3Ryb2tlUmVjdChvZmZzZXRYIC0gcGFkLCBvZmZzZXRZIC0gcGFkLCB3aWR0aCArIHBhZCAqIDIsIGhlaWdodCArIHBhZCAqIDIpO1xuXG4gICAgLy8gQ29ybmVyIHRpY2tzXG4gICAgY29uc3QgdGljayA9IDEyO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE3NSwgMjMyLCAyNTUsIDAuOCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgIGNvbnN0IGNvcm5lcnMgPSBbXG4gICAgICBbb2Zmc2V0WCAtIHBhZCwgb2Zmc2V0WSAtIHBhZCwgMSwgMV0sXG4gICAgICBbb2Zmc2V0WCArIHdpZHRoICsgcGFkLCBvZmZzZXRZIC0gcGFkLCAtMSwgMV0sXG4gICAgICBbb2Zmc2V0WCAtIHBhZCwgb2Zmc2V0WSArIGhlaWdodCArIHBhZCwgMSwgLTFdLFxuICAgICAgW29mZnNldFggKyB3aWR0aCArIHBhZCwgb2Zmc2V0WSArIGhlaWdodCArIHBhZCwgLTEsIC0xXSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW2N4LCBjeSwgZHgsIGR5XSBvZiBjb3JuZXJzKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGN4LCBjeSArIGR5ICogdGljayk7XG4gICAgICBjdHgubGluZVRvKGN4LCBjeSk7XG4gICAgICBjdHgubGluZVRvKGN4ICsgZHggKiB0aWNrLCBjeSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgLy8gQ29sdW1uICYgcm93IHJ1bGVyIGxhYmVsc1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxNjUsIDIxOCwgMjU1LCAwLjY1KSc7XG4gICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5tYXgoOSwgTWF0aC5taW4oMTEsIE1hdGguZmxvb3IoY2VsbFNpemUgKiAwLjE5KSkpfXB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZWA7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnYm90dG9tJztcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8IHNjZW5hcmlvLmNvbHM7IGMrKykge1xuICAgICAgY3R4LmZpbGxUZXh0KGBDJHtjfWAsIG9mZnNldFggKyAoYyArIDAuNSkgKiBjZWxsU2l6ZSwgb2Zmc2V0WSAtIDEyKTtcbiAgICB9XG4gICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgc2NlbmFyaW8ucm93czsgcisrKSB7XG4gICAgICBjdHguZmlsbFRleHQoYFIke3J9YCwgb2Zmc2V0WCAtIDEzLCBvZmZzZXRZICsgKHIgKyAwLjUpICogY2VsbFNpemUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RlcnJhaW4oXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgc2NlbmFyaW86IFNjZW5hcmlvQ29uZmlnLFxuICAgIHRpbWU6IG51bWJlcixcbiAgICBmbG9vZEFjdGl2ZTogYm9vbGVhbixcbiAgICBzdHJhdGVneTogQ3Jvc3NpbmdTdHJhdGVneVxuICApOiB2b2lkIHtcbiAgICBjb25zdCB7IG9mZnNldFgsIG9mZnNldFksIGNlbGxTaXplIH0gPSB0aGlzLmdyaWRUcmFuc2Zvcm07XG5cbiAgICBmb3IgKGNvbnN0IGNlbGwgb2Ygc2NlbmFyaW8uY2VsbHMpIHtcbiAgICAgIGNvbnN0IHggPSBvZmZzZXRYICsgY2VsbC5jICogY2VsbFNpemU7XG4gICAgICBjb25zdCB5ID0gb2Zmc2V0WSArIGNlbGwuciAqIGNlbGxTaXplO1xuXG4gICAgICBpZiAoY2VsbC50ZXJyYWluID09PSAnYmFua193ZXN0JyB8fCBjZWxsLnRlcnJhaW4gPT09ICdiYW5rX2Vhc3QnKSB7XG4gICAgICAgIC8vIEFyY2hpdGVjdHVyYWwgdG9wb2dyYXBoaWMgcml2ZXJiYW5rXG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNiwgNTYsIDc4LCAwLjg1KSc7XG4gICAgICAgIGN0eC5maWxsUmVjdCh4LCB5LCBjZWxsU2l6ZSwgY2VsbFNpemUpO1xuXG4gICAgICAgIC8vIERpYWdvbmFsIGRyYWZ0aW5nIGhhdGNoIGxpbmVzXG4gICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LnJlY3QoeCwgeSwgY2VsbFNpemUsIGNlbGxTaXplKTtcbiAgICAgICAgY3R4LmNsaXAoKTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTQwLCAyMDUsIDI0MCwgMC4xNiknO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICAgICAgY29uc3Qgc3RlcCA9IE1hdGgubWF4KDgsIGNlbGxTaXplICogMC4yMik7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgZm9yIChsZXQgZCA9IC1jZWxsU2l6ZTsgZCA8IGNlbGxTaXplICogMjsgZCArPSBzdGVwKSB7XG4gICAgICAgICAgY3R4Lm1vdmVUbyh4ICsgZCwgeSk7XG4gICAgICAgICAgY3R4LmxpbmVUbyh4ICsgZCAtIGNlbGxTaXplLCB5ICsgY2VsbFNpemUpO1xuICAgICAgICB9XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgIH0gZWxzZSBpZiAoY2VsbC50ZXJyYWluID09PSAnZm9yZCcpIHtcbiAgICAgICAgLy8gU2hhbGxvdyBmbGFuay1mb3JkIHNob2FsXG4gICAgICAgIGNvbnN0IGhpZ2hsaWdodEZvcmQgPSBzY2VuYXJpby5zdXBwb3J0c1N0cmF0ZWd5ICYmIHN0cmF0ZWd5ID09PSAnc3BsaXRfZm9yZCc7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBoaWdobGlnaHRGb3JkXG4gICAgICAgICAgPyAncmdiYSg1NiwgMTUyLCAxNjUsIDAuNTIpJ1xuICAgICAgICAgIDogJ3JnYmEoMzQsIDk2LCAxMjgsIDAuNDUpJztcbiAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIGNlbGxTaXplLCBjZWxsU2l6ZSk7XG5cbiAgICAgICAgLy8gU3RpcHBsZWQgZ3JhdmVsIHNob2FsIGRvdHNcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGhpZ2hsaWdodEZvcmRcbiAgICAgICAgICA/ICdyZ2JhKDE4MCwgMjQ4LCAyNTUsIDAuNTUpJ1xuICAgICAgICAgIDogJ3JnYmEoMTQwLCAyMTAsIDIzNSwgMC4zMiknO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHB4ID0geCArICgoaSAqIDE3ICsgY2VsbC5jICogMTEpICUgTWF0aC5tYXgoOCwgY2VsbFNpemUgLSAxMCkpICsgNTtcbiAgICAgICAgICBjb25zdCBweSA9IHkgKyAoKGkgKiAyMyArIGNlbGwuciAqIDEzKSAlIE1hdGgubWF4KDgsIGNlbGxTaXplIC0gMTApKSArIDU7XG4gICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGN0eC5hcmMocHgsIHB5LCAxLjgsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBSaXZlciB3YXRlciBzaGFkZWQgYnkgZGVwdGggJiBmbG9vZCBzdGF0ZVxuICAgICAgICBjb25zdCBkZXB0aE5vcm0gPSBNYXRoLm1pbigxLCBjZWxsLmRlcHRoIC8gNC4yKTtcbiAgICAgICAgY29uc3QgckNvbCA9IGZsb29kQWN0aXZlID8gMTQgOiA5O1xuICAgICAgICBjb25zdCBnQ29sID0gTWF0aC5yb3VuZCgoZmxvb2RBY3RpdmUgPyA2OCA6IDQ4KSArICgxIC0gZGVwdGhOb3JtKSAqIDI4KTtcbiAgICAgICAgY29uc3QgYkNvbCA9IE1hdGgucm91bmQoKGZsb29kQWN0aXZlID8gMTI4IDogOTYpICsgKDEgLSBkZXB0aE5vcm0pICogMzQpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gYHJnYmEoJHtyQ29sfSwgJHtnQ29sfSwgJHtiQ29sfSwgMC43OClgO1xuICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbFNpemUsIGNlbGxTaXplKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ3Jpc3AgYmx1ZXByaW50IGNlbGwgZ3JpZCBsaW5lXG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMjAsIDIwMCwgMjU1LCAwLjIpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgICAgY3R4LnN0cm9rZVJlY3QoeCArIDAuNSwgeSArIDAuNSwgY2VsbFNpemUgLSAxLCBjZWxsU2l6ZSAtIDEpO1xuXG4gICAgICAvLyBSb2NreSByaXZlcmJlZCBmb3VuZGF0aW9uIG1hcmtlclxuICAgICAgaWYgKGNlbGwudGVycmFpbiA9PT0gJ3JvY2snKSB7XG4gICAgICAgIGNvbnN0IGN4ID0geCArIGNlbGxTaXplIC8gMjtcbiAgICAgICAgY29uc3QgY3kgPSB5ICsgY2VsbFNpemUgLyAyO1xuICAgICAgICBjb25zdCByYWQgPSBjZWxsU2l6ZSAqIDAuMjc7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC44NSArIDAuMTUgKiBNYXRoLnNpbih0aW1lICogMi41ICsgY2VsbC5jKTtcblxuICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICBjdHgudHJhbnNsYXRlKGN4LCBjeSk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxNjgsIDIyNCwgMjU1LCAwLjE2KSc7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGByZ2JhKDE4MiwgMjM4LCAyNTUsICR7MC43MiAqIHB1bHNlfSlgO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMS42O1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oMCwgLXJhZCk7XG4gICAgICAgIGN0eC5saW5lVG8ocmFkLCAwKTtcbiAgICAgICAgY3R4LmxpbmVUbygwLCByYWQpO1xuICAgICAgICBjdHgubGluZVRvKC1yYWQsIDApO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICAvLyBJbm5lciByb2NrIGFuY2hvciBkb3RcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYmFlNmZkJztcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKDAsIDAsIDIuNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbCgpO1xuXG4gICAgICAgIGlmIChjZWxsU2l6ZSA+PSA0NCkge1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMDYsIDI0MCwgMjU1LCAwLjgyKSc7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5tYXgoOCwgTWF0aC5mbG9vcihjZWxsU2l6ZSAqIDAuMTUpKX1weCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2VgO1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KCdST0NLJywgMCwgcmFkICsgMik7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gQmFuayBBYnV0bWVudCBzdG9uZSBtYXJrZXJzIChXIC8gRSlcbiAgICAgIGlmIChjZWxsLmlzQWJ1dG1lbnQpIHtcbiAgICAgICAgY29uc3QgY3ggPSB4ICsgY2VsbFNpemUgLyAyO1xuICAgICAgICBjb25zdCBjeSA9IHkgKyBjZWxsU2l6ZSAvIDI7XG4gICAgICAgIGNvbnN0IHMgPSBjZWxsU2l6ZSAqIDAuMzY7XG5cbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI0NSwgMTk4LCA5MiwgMC4yMiknO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZiYmYyNCc7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgICAgIGN0eC5maWxsUmVjdChjeCAtIHMsIGN5IC0gcywgcyAqIDIsIHMgKiAyKTtcbiAgICAgICAgY3R4LnN0cm9rZVJlY3QoY3ggLSBzLCBjeSAtIHMsIHMgKiAyLCBzICogMik7XG5cbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZmVmM2M3JztcbiAgICAgICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5tYXgoMTIsIE1hdGguZmxvb3IoY2VsbFNpemUgKiAwLjMpKX1weCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2VgO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICAgICAgY3R4LmZpbGxUZXh0KGNlbGwuaXNBYnV0bWVudCA9PT0gJ3dlc3QnID8gJ1cnIDogJ0UnLCBjeCwgY3kgKyAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBCYW5rIHNob3JlbGluZSBjcmlzcCBkb3VibGUgbGluZVxuICAgIGxldCBtaW5XYXRlckMgPSBzY2VuYXJpby5jb2xzO1xuICAgIGxldCBtYXhXYXRlckMgPSAtMTtcbiAgICBmb3IgKGNvbnN0IGNlbGwgb2Ygc2NlbmFyaW8uY2VsbHMpIHtcbiAgICAgIGlmIChjZWxsLnRlcnJhaW4gIT09ICdiYW5rX3dlc3QnICYmIGNlbGwudGVycmFpbiAhPT0gJ2JhbmtfZWFzdCcpIHtcbiAgICAgICAgaWYgKGNlbGwuYyA8IG1pbldhdGVyQykgbWluV2F0ZXJDID0gY2VsbC5jO1xuICAgICAgICBpZiAoY2VsbC5jID4gbWF4V2F0ZXJDKSBtYXhXYXRlckMgPSBjZWxsLmM7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChtaW5XYXRlckMgPD0gbWF4V2F0ZXJDKSB7XG4gICAgICBjb25zdCBsZWZ0RWRnZSA9IG9mZnNldFggKyBtaW5XYXRlckMgKiBjZWxsU2l6ZTtcbiAgICAgIGNvbnN0IHJpZ2h0RWRnZSA9IG9mZnNldFggKyAobWF4V2F0ZXJDICsgMSkgKiBjZWxsU2l6ZTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE4MCwgMjM0LCAyNTUsIDAuNjUpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGxlZnRFZGdlLCBvZmZzZXRZKTtcbiAgICAgIGN0eC5saW5lVG8obGVmdEVkZ2UsIG9mZnNldFkgKyBzY2VuYXJpby5yb3dzICogY2VsbFNpemUpO1xuICAgICAgY3R4Lm1vdmVUbyhyaWdodEVkZ2UsIG9mZnNldFkpO1xuICAgICAgY3R4LmxpbmVUbyhyaWdodEVkZ2UsIG9mZnNldFkgKyBzY2VuYXJpby5yb3dzICogY2VsbFNpemUpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIEZsYW5rLUZvcmQgZGFzaGVkIHRhY3RpY2FsIHBhdGggaW4gU2NlbmFyaW8gM1xuICAgIGlmIChzY2VuYXJpby5mb3JkUGF0aCAmJiBzY2VuYXJpby5mb3JkUGF0aC5sZW5ndGggPiAxKSB7XG4gICAgICBjb25zdCBhY3RpdmVGb3JkID0gc3RyYXRlZ3kgPT09ICdzcGxpdF9mb3JkJztcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBhY3RpdmVGb3JkID8gJ3JnYmEoOTQsIDI0MiwgMjE0LCAwLjg4KScgOiAncmdiYSgxMjAsIDIxMCwgMjMwLCAwLjQpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSBhY3RpdmVGb3JkID8gMyA6IDEuODtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNywgNV0pO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgc2NlbmFyaW8uZm9yZFBhdGguZm9yRWFjaCgocHQsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb0NlbnRlcihwdC5jLCBwdC5yKTtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgY3R4Lm1vdmVUbyhwb3MueCwgcG9zLnkpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8ocG9zLngsIHBvcy55KTtcbiAgICAgIH0pO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAgICAgLy8gTGFiZWxcbiAgICAgIGNvbnN0IG1pZFB0ID0gc2NlbmFyaW8uZm9yZFBhdGhbTWF0aC5mbG9vcihzY2VuYXJpby5mb3JkUGF0aC5sZW5ndGggLyAyKV07XG4gICAgICBjb25zdCBtUG9zID0gdGhpcy5ncmlkVG9DZW50ZXIobWlkUHQuYywgbWlkUHQucik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYWN0aXZlRm9yZCA/ICcjNWVlYWQ0JyA6ICdyZ2JhKDE2NSwgMjI0LCAyNDAsIDAuNzIpJztcbiAgICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDksIE1hdGguZmxvb3IoY2VsbFNpemUgKiAwLjE3KSl9cHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlYDtcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnYm90dG9tJztcbiAgICAgIGN0eC5maWxsVGV4dChhY3RpdmVGb3JkID8gJ0ZMQU5LLUZPUkQgQUNUSVZFJyA6ICdTSEFMTE9XIEZPUkQnLCBtUG9zLngsIG1Qb3MueSAtIGNlbGxTaXplICogMC4yNSk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0N1cnJlbnRWZWN0b3JzKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHNjZW5hcmlvOiBTY2VuYXJpb0NvbmZpZyxcbiAgICB0aW1lOiBudW1iZXIsXG4gICAgZmxvb2RBY3RpdmU6IGJvb2xlYW4sXG4gICAgc3RyZXNzVGVzdDogU3RyZXNzVGVzdFN0YXRlXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHsgb2Zmc2V0WCwgb2Zmc2V0WSwgY2VsbFNpemUsIGhlaWdodCB9ID0gdGhpcy5ncmlkVHJhbnNmb3JtO1xuICAgIGNvbnN0IGZsb29kTXVsdCA9IGZsb29kQWN0aXZlICYmIHNjZW5hcmlvLnN1cHBvcnRzRmxvb2RTdXJnZSA/IHNjZW5hcmlvLmZsb29kTXVsdGlwbGllciA6IDEuMDtcblxuICAgIC8vIEZpbmQgd2F0ZXIgaG9yaXpvbnRhbCBib3VuZHNcbiAgICBsZXQgbWluV2F0ZXJDID0gc2NlbmFyaW8uY29scztcbiAgICBsZXQgbWF4V2F0ZXJDID0gLTE7XG4gICAgZm9yIChjb25zdCBjZWxsIG9mIHNjZW5hcmlvLmNlbGxzKSB7XG4gICAgICBpZiAoY2VsbC50ZXJyYWluICE9PSAnYmFua193ZXN0JyAmJiBjZWxsLnRlcnJhaW4gIT09ICdiYW5rX2Vhc3QnKSB7XG4gICAgICAgIGlmIChjZWxsLmMgPCBtaW5XYXRlckMpIG1pbldhdGVyQyA9IGNlbGwuYztcbiAgICAgICAgaWYgKGNlbGwuYyA+IG1heFdhdGVyQykgbWF4V2F0ZXJDID0gY2VsbC5jO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCB3YXRlclggPSBvZmZzZXRYICsgbWluV2F0ZXJDICogY2VsbFNpemU7XG4gICAgY29uc3Qgd2F0ZXJXID0gKG1heFdhdGVyQyAtIG1pbldhdGVyQyArIDEpICogY2VsbFNpemU7XG5cbiAgICAvLyAxLiBBbmltYXRlZCBzdHJlYW1saW5lcyBmbG93aW5nIE5vcnRoIC0+IFNvdXRoXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LnJlY3Qod2F0ZXJYLCBvZmZzZXRZLCB3YXRlclcsIGhlaWdodCk7XG4gICAgY3R4LmNsaXAoKTtcblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhcnRpY2xlcykge1xuICAgICAgY29uc3QgcHggPSB3YXRlclggKyBwLmNvbE5vcm0gKiB3YXRlclc7XG4gICAgICBjb25zdCBzcGVlZFB4ID0gKDI2ICsgc2NlbmFyaW8uYmFzZUN1cnJlbnRTcGVlZCAqIDE4KSAqIGZsb29kTXVsdCAqIHAuc3BlZWRNdWx0O1xuICAgICAgY29uc3QgcHkgPSBvZmZzZXRZICsgKChwLnlOb3JtICogaGVpZ2h0ICsgdGltZSAqIHNwZWVkUHgpICUgKGhlaWdodCArIHAubGVuZ3RoKSkgLSBwLmxlbmd0aCAqIDAuNTtcbiAgICAgIGNvbnN0IGxlbiA9IHAubGVuZ3RoICogKGZsb29kQWN0aXZlID8gMS40NSA6IDEuMCk7XG5cbiAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQocHgsIHB5LCBweCwgcHkgKyBsZW4pO1xuICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoOTYsIDIxMCwgMjU1LCAwKScpO1xuICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC41LCBmbG9vZEFjdGl2ZSA/IGByZ2JhKDEyNSwgMjMyLCAyNTUsICR7cC5hbHBoYSAqIDEuNH0pYCA6IGByZ2JhKDExMCwgMjA1LCAyNTUsICR7cC5hbHBoYX0pYCk7XG4gICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSg5NiwgMjEwLCAyNTUsIDApJyk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBncmFkO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IGZsb29kQWN0aXZlID8gMi4xIDogMS40O1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhweCwgcHkpO1xuICAgICAgY3R4LmxpbmVUbyhweCwgcHkgKyBsZW4pO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIEZsb29kIHN1cmdlIHdhdmUgY3Jlc3Qgc3dlZXBpbmcgZG93biB0aGUgcml2ZXIgZHVyaW5nIHN0cmVzcyB0ZXN0XG4gICAgaWYgKHN0cmVzc1Rlc3QuYWN0aXZlICYmIHN0cmVzc1Rlc3QuZmxvb2RBY3RpdmUpIHtcbiAgICAgIGNvbnN0IHdhdmVZID0gb2Zmc2V0WSArIHN0cmVzc1Rlc3QuZmxvb2RXYXZlUHJvZ3Jlc3MgKiBoZWlnaHQ7XG4gICAgICBjb25zdCB3YXZlR3JhZCA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCB3YXZlWSAtIDM2LCAwLCB3YXZlWSArIDE4KTtcbiAgICAgIHdhdmVHcmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSg1NiwgMTg5LCAyNDgsIDApJyk7XG4gICAgICB3YXZlR3JhZC5hZGRDb2xvclN0b3AoMC42NSwgJ3JnYmEoMTI1LCAyMzUsIDI1NSwgMC4zNiknKTtcbiAgICAgIHdhdmVHcmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyMjQsIDI0NywgMjU1LCAwKScpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IHdhdmVHcmFkO1xuICAgICAgY3R4LmZpbGxSZWN0KHdhdGVyWCwgd2F2ZVkgLSAzNiwgd2F0ZXJXLCA1NCk7XG4gICAgfVxuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyAyLiBDcmlzcCB2ZWN0b3IgYXJyb3dzIG9uIGFsdGVybmF0aW5nIHJpdmVyIGNlbGxzIHNob3dpbmcgbG9jYWwgZmxvdyB2ZWxvY2l0eVxuICAgIGZvciAoY29uc3QgY2VsbCBvZiBzY2VuYXJpby5jZWxscykge1xuICAgICAgaWYgKGNlbGwuY3VycmVudFNwZWVkIDw9IDApIGNvbnRpbnVlO1xuICAgICAgaWYgKChjZWxsLmMgKyBjZWxsLnIpICUgMiAhPT0gMCkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGN4ID0gb2Zmc2V0WCArIChjZWxsLmMgKyAwLjUpICogY2VsbFNpemU7XG4gICAgICBjb25zdCBjeSA9IG9mZnNldFkgKyAoY2VsbC5yICsgMC41KSAqIGNlbGxTaXplO1xuICAgICAgY29uc3QgdiA9IGNlbGwuY3VycmVudFNwZWVkICogZmxvb2RNdWx0O1xuICAgICAgY29uc3QgYXJyb3dMZW4gPSBNYXRoLm1pbihjZWxsU2l6ZSAqIDAuNDIsICgxMCArIHYgKiA0LjIpICogKGNlbGxTaXplIC8gNTgpKTtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRpbWUgKiAoMi42ICsgdiAqIDAuNSkgLSBjZWxsLnIgKiAwLjcpICogMi41O1xuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gZmxvb2RBY3RpdmVcbiAgICAgICAgPyAncmdiYSgxNDcsIDIzNSwgMjU1LCAwLjYyKSdcbiAgICAgICAgOiAncmdiYSgxMTAsIDE5OCwgMjU1LCAwLjQyKSc7XG4gICAgICBjdHguZmlsbFN0eWxlID0gY3R4LnN0cm9rZVN0eWxlO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuNDtcblxuICAgICAgY29uc3QgeTAgPSBjeSAtIGFycm93TGVuICogMC41ICsgYm9iO1xuICAgICAgY29uc3QgeTEgPSBjeSArIGFycm93TGVuICogMC41ICsgYm9iO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhjeCwgeTApO1xuICAgICAgY3R4LmxpbmVUbyhjeCwgeTEpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBBcnJvd2hlYWRcbiAgICAgIGNvbnN0IGhlYWQgPSBNYXRoLm1heCgzLjUsIGNlbGxTaXplICogMC4wOCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGN4LCB5MSArIDEpO1xuICAgICAgY3R4LmxpbmVUbyhjeCAtIGhlYWQsIHkxIC0gaGVhZCk7XG4gICAgICBjdHgubGluZVRvKGN4ICsgaGVhZCwgeTEgLSBoZWFkKTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1R1dG9yaWFsSGlnaGxpZ2h0cyhcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICBjZWxsczogR3JpZENvb3JkW10sXG4gICAgdGltZTogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHsgb2Zmc2V0WCwgb2Zmc2V0WSwgY2VsbFNpemUgfSA9IHRoaXMuZ3JpZFRyYW5zZm9ybTtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRpbWUgKiA0LjIpO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBmb3IgKGNvbnN0IGNvb3JkIG9mIGNlbGxzKSB7XG4gICAgICBjb25zdCB4ID0gb2Zmc2V0WCArIGNvb3JkLmMgKiBjZWxsU2l6ZTtcbiAgICAgIGNvbnN0IHkgPSBvZmZzZXRZICsgY29vcmQuciAqIGNlbGxTaXplO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGByZ2JhKDU2LCAyMjQsIDI1NSwgJHswLjEyICsgMC4xNCAqIHB1bHNlfSlgO1xuICAgICAgY3R4LmZpbGxSZWN0KHggKyAyLCB5ICsgMiwgY2VsbFNpemUgLSA0LCBjZWxsU2l6ZSAtIDQpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gYHJnYmEoMTI1LCAyNDAsIDI1NSwgJHswLjU1ICsgMC40ICogcHVsc2V9KWA7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNSwgNF0pO1xuICAgICAgY3R4LnN0cm9rZVJlY3QoeCArIDMsIHkgKyAzLCBjZWxsU2l6ZSAtIDYsIGNlbGxTaXplIC0gNik7XG4gICAgfVxuICAgIGN0eC5zZXRMaW5lRGFzaChbXSk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RyZXNzQ29sb3Ioem9uZTogJ3NhZmUnIHwgJ21vZGVyYXRlJyB8ICdjcml0aWNhbCcpOiB7XG4gICAgc3Ryb2tlOiBzdHJpbmc7XG4gICAgZmlsbDogc3RyaW5nO1xuICAgIGdsb3c6IHN0cmluZztcbiAgfSB7XG4gICAgaWYgKHpvbmUgPT09ICdjcml0aWNhbCcpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0cm9rZTogJyNmZjVjNWMnLFxuICAgICAgICBmaWxsOiAncmdiYSgyNTUsIDc2LCA3NiwgMC4yOCknLFxuICAgICAgICBnbG93OiAncmdiYSgyNTUsIDY4LCA2OCwgMC41NSknLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKHpvbmUgPT09ICdtb2RlcmF0ZScpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0cm9rZTogJyNmYmJmMjQnLFxuICAgICAgICBmaWxsOiAncmdiYSgyNTEsIDE5MSwgMzYsIDAuMjQpJyxcbiAgICAgICAgZ2xvdzogJ3JnYmEoMjUxLCAxOTEsIDM2LCAwLjQ1KScsXG4gICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgc3Ryb2tlOiAnIzM0ZDM5OScsXG4gICAgICBmaWxsOiAncmdiYSg1MiwgMjExLCAxNTMsIDAuMjIpJyxcbiAgICAgIGdsb3c6ICdyZ2JhKDUyLCAyMTEsIDE1MywgMC4zNSknLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGRyYXdCcmlkZ2VQaWVjZXMoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgc2NlbmFyaW86IFNjZW5hcmlvQ29uZmlnLFxuICAgIHBpZWNlczogTWFwPHN0cmluZywgQnJpZGdlUGllY2U+LFxuICAgIG1ldHJpY3M6IEJyaWRnZU1ldHJpY3MsXG4gICAgdGltZTogbnVtYmVyLFxuICAgIHN0cmVzc1Rlc3Q6IFN0cmVzc1Rlc3RTdGF0ZVxuICApOiB2b2lkIHtcbiAgICBjb25zdCB7IG9mZnNldFgsIG9mZnNldFksIGNlbGxTaXplIH0gPSB0aGlzLmdyaWRUcmFuc2Zvcm07XG5cbiAgICAvLyBQYXNzIDE6IFVwc3RyZWFtIEFuY2hvciBDYWJsZXMgKHJlbmRlcmVkIHVuZGVybmVhdGggcG9udG9vbnMpXG4gICAgZm9yIChjb25zdCBba2V5LCBwaWVjZV0gb2YgcGllY2VzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFwaWVjZS5oYXNDYWJsZSkgY29udGludWU7XG4gICAgICBjb25zdCBjeCA9IG9mZnNldFggKyAocGllY2UuYyArIDAuNSkgKiBjZWxsU2l6ZTtcbiAgICAgIGNvbnN0IGN5ID0gb2Zmc2V0WSArIChwaWVjZS5yICsgMC41KSAqIGNlbGxTaXplO1xuICAgICAgY29uc3Qgc3QgPSBtZXRyaWNzLnN0cmVzc2VzLmdldChrZXkpO1xuICAgICAgY29uc3QgY29sb3JzID0gdGhpcy5zdHJlc3NDb2xvcihzdD8uem9uZSA/PyAnc2FmZScpO1xuXG4gICAgICBjb25zdCByYWQgPSAocGllY2UuY2FibGVBbmdsZSAqIE1hdGguUEkpIC8gMTgwO1xuICAgICAgY29uc3QgbGVuID0gY2VsbFNpemUgKiAxLjE1O1xuICAgICAgY29uc3QgZHggPSBNYXRoLnNpbihyYWQpICogbGVuO1xuICAgICAgY29uc3QgZHkgPSAtTWF0aC5jb3MocmFkKSAqIGxlbjsgLy8gdXBzdHJlYW0gKG5vcnRoKVxuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgLy8gRHVhbCBWLXNoYXBlZCB1cHN0cmVhbSBhbmNob3IgY2FibGVzIGZvciBjcmlzcCBlbmdpbmVlcmluZyBzeW1tZXRyeVxuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gY29sb3JzLnN0cm9rZTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGN4LCBjeSAtIGNlbGxTaXplICogMC4yMik7XG4gICAgICBjdHgubGluZVRvKGN4IC0gZHggKiAwLjU1LCBjeSArIGR5KTtcbiAgICAgIGN0eC5tb3ZlVG8oY3gsIGN5IC0gY2VsbFNpemUgKiAwLjIyKTtcbiAgICAgIGN0eC5saW5lVG8oY3ggKyBkeCAqIDAuNTUsIGN5ICsgZHkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBVcHN0cmVhbSBhbmNob3Igc3Rha2UgbWFya2Vyc1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZTBmMmZlJztcbiAgICAgIGZvciAoY29uc3Qgc3ggb2YgW2N4IC0gZHggKiAwLjU1LCBjeCArIGR4ICogMC41NV0pIHtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKHN4LCBjeSArIGR5LCAzLjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIH1cblxuICAgICAgLy8gQW5nbGUgYXJjIHJlYWRvdXRcbiAgICAgIGlmIChjZWxsU2l6ZSA+PSA0NCkge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjI0LCAyNDIsIDI1NCwgMC44NSknO1xuICAgICAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCg4LCBNYXRoLmZsb29yKGNlbGxTaXplICogMC4xNikpfXB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZWA7XG4gICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdib3R0b20nO1xuICAgICAgICBjdHguZmlsbFRleHQoYCR7cGllY2UuY2FibGVBbmdsZX1cdTAwQjBgLCBjeCwgY3kgKyBkeSAtIDQpO1xuICAgICAgfVxuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG5cbiAgICAvLyBQYXNzIDI6IFBvbnRvb24gU3VwcG9ydHNcbiAgICBmb3IgKGNvbnN0IFtrZXksIHBpZWNlXSBvZiBwaWVjZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIXBpZWNlLmhhc1BvbnRvb24pIGNvbnRpbnVlO1xuICAgICAgY29uc3QgY3ggPSBvZmZzZXRYICsgKHBpZWNlLmMgKyAwLjUpICogY2VsbFNpemU7XG4gICAgICBjb25zdCBjeSA9IG9mZnNldFkgKyAocGllY2UuciArIDAuNSkgKiBjZWxsU2l6ZTtcbiAgICAgIGNvbnN0IHN0ID0gbWV0cmljcy5zdHJlc3Nlcy5nZXQoa2V5KTtcbiAgICAgIGNvbnN0IGNvbG9ycyA9IHRoaXMuc3RyZXNzQ29sb3Ioc3Q/LnpvbmUgPz8gJ3NhZmUnKTtcblxuICAgICAgLy8gU3VidGxlIGRvd25zdHJlYW0gZHJpZnQgdmlzdWFsIG9mZnNldFxuICAgICAgY29uc3QgZHJpZnRQeCA9IHN0ID8gTWF0aC5taW4oNywgc3QuZHJpZnRTdHJlc3MgKiA0LjUpIDogMDtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRpbWUgKiAzLjEgKyBwaWVjZS5jKSAqIDEuMjtcblxuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC50cmFuc2xhdGUoY3gsIGN5ICsgZHJpZnRQeCArIGJvYik7XG5cbiAgICAgIC8vIEJvYXQvcG9udG9vbiBodWxsIG9yaWVudGVkIG5vcnRoLXNvdXRoIGludG8gdGhlIGN1cnJlbnRcbiAgICAgIGNvbnN0IGh3ID0gY2VsbFNpemUgKiAwLjI0O1xuICAgICAgY29uc3QgaGggPSBjZWxsU2l6ZSAqIDAuNDI7XG4gICAgICBjdHguZmlsbFN0eWxlID0gY29sb3JzLmZpbGw7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcnMuc3Ryb2tlO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuMjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMCwgLWhoKTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKGh3LCAtaGggKiAwLjQ1LCBodywgaGggKiAwLjU1KTtcbiAgICAgIGN0eC5saW5lVG8oaHcgKiAwLjY1LCBoaCk7XG4gICAgICBjdHgubGluZVRvKC1odyAqIDAuNjUsIGhoKTtcbiAgICAgIGN0eC5saW5lVG8oLWh3LCBoaCAqIDAuNTUpO1xuICAgICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oLWh3LCAtaGggKiAwLjQ1LCAwLCAtaGgpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgLy8gSW50ZXJuYWwgdGltYmVyIGNyb3NzLXJpYnNcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDIyNCwgMjQyLCAyNTQsIDAuNjUpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxLjI7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC1odyAqIDAuNzUsIC1oaCAqIDAuMTUpO1xuICAgICAgY3R4LmxpbmVUbyhodyAqIDAuNzUsIC1oaCAqIDAuMTUpO1xuICAgICAgY3R4Lm1vdmVUbygtaHcgKiAwLjc1LCBoaCAqIDAuMzUpO1xuICAgICAgY3R4LmxpbmVUbyhodyAqIDAuNzUsIGhoICogMC4zNSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gUGFzcyAzOiBUcnVzcyAmIFByZWZhYnJpY2F0ZWQgU3BhbiBTZWN0aW9uc1xuICAgIGZvciAoY29uc3QgW2tleSwgcGllY2VdIG9mIHBpZWNlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmIChwaWVjZS5zcGFuVHlwZSA9PT0gJ25vbmUnKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHggPSBvZmZzZXRYICsgcGllY2UuYyAqIGNlbGxTaXplO1xuICAgICAgY29uc3QgeSA9IG9mZnNldFkgKyBwaWVjZS5yICogY2VsbFNpemU7XG4gICAgICBjb25zdCBzdCA9IG1ldHJpY3Muc3RyZXNzZXMuZ2V0KGtleSk7XG4gICAgICBjb25zdCBjb2xvcnMgPSB0aGlzLnN0cmVzc0NvbG9yKHN0Py56b25lID8/ICdzYWZlJyk7XG4gICAgICBjb25zdCBpc1ByZWZhYiA9IHBpZWNlLnNwYW5UeXBlID09PSAncHJlZmFiJztcbiAgICAgIGNvbnN0IHBhZCA9IE1hdGgubWF4KDQsIGNlbGxTaXplICogMC4xMik7XG4gICAgICBjb25zdCBzdHJhaW5TaGFrZSA9XG4gICAgICAgIHN0cmVzc1Rlc3QuYWN0aXZlICYmIHN0ICYmIHN0LnpvbmUgPT09ICdjcml0aWNhbCdcbiAgICAgICAgICA/IE1hdGguc2luKHRpbWUgKiA0MiArIHBpZWNlLmMpICogMS42XG4gICAgICAgICAgOiAwO1xuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LnRyYW5zbGF0ZSgwLCBzdHJhaW5TaGFrZSk7XG5cbiAgICAgIC8vIFN0cmVzcy10aW50ZWQgZGVjayByZWN0YW5nbGVcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBjb2xvcnMuZmlsbDtcbiAgICAgIGN0eC5maWxsUmVjdCh4ICsgMiwgeSArIHBhZCwgY2VsbFNpemUgLSA0LCBjZWxsU2l6ZSAtIHBhZCAqIDIpO1xuXG4gICAgICAvLyBPdXRlciBzdHJ1Y3R1cmFsIHRydXNzIHJhaWxzXG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcnMuc3Ryb2tlO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IGlzUHJlZmFiID8gMy4yIDogMi4yO1xuICAgICAgY3R4LnN0cm9rZVJlY3QoeCArIDIsIHkgKyBwYWQsIGNlbGxTaXplIC0gNCwgY2VsbFNpemUgLSBwYWQgKiAyKTtcblxuICAgICAgLy8gR2VvbWV0cmljIFdhcnJlbiAvIFgtdHJ1c3MgdHJpYW5nbGVzIGluc2lkZSB0aGUgc3BhblxuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gaXNQcmVmYWIgPyAnI2UwZjJmZScgOiBjb2xvcnMuc3Ryb2tlO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IGlzUHJlZmFiID8gMS44IDogMS4zO1xuICAgICAgY29uc3QgdG9wWSA9IHkgKyBwYWQ7XG4gICAgICBjb25zdCBib3RZID0geSArIGNlbGxTaXplIC0gcGFkO1xuICAgICAgY29uc3QgbWlkWCA9IHggKyBjZWxsU2l6ZSAqIDAuNTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oeCArIDIsIGJvdFkpO1xuICAgICAgY3R4LmxpbmVUbyhtaWRYLCB0b3BZKTtcbiAgICAgIGN0eC5saW5lVG8oeCArIGNlbGxTaXplIC0gMiwgYm90WSk7XG4gICAgICBpZiAoaXNQcmVmYWIpIHtcbiAgICAgICAgLy8gRG91YmxlLXJlaW5mb3JjZWQgY3Jvc3MtYnJhY2luZyBmb3IgUHJlZmFiIFNwYW5zXG4gICAgICAgIGN0eC5tb3ZlVG8oeCArIDIsIHRvcFkpO1xuICAgICAgICBjdHgubGluZVRvKG1pZFgsIGJvdFkpO1xuICAgICAgICBjdHgubGluZVRvKHggKyBjZWxsU2l6ZSAtIDIsIHRvcFkpO1xuICAgICAgfVxuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBHdXNzZXQgam9pbnQgZG90c1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZjhmYWZjJztcbiAgICAgIGNvbnN0IGpvaW50cyA9IFtcbiAgICAgICAgW3ggKyA0LCB0b3BZXSxcbiAgICAgICAgW3ggKyBjZWxsU2l6ZSAtIDQsIHRvcFldLFxuICAgICAgICBbeCArIDQsIGJvdFldLFxuICAgICAgICBbeCArIGNlbGxTaXplIC0gNCwgYm90WV0sXG4gICAgICAgIFttaWRYLCB0b3BZXSxcbiAgICAgIF07XG4gICAgICBmb3IgKGNvbnN0IFtqeCwganldIG9mIGpvaW50cykge1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoangsIGp5LCBpc1ByZWZhYiA/IDIuNCA6IDEuOCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBWZXJ0aWNhbCBuZWlnaGJvciB0cnVzcyBjb25uZWN0b3JzIGlmIGJyaWRnZSB0dXJucyBOb3J0aC9Tb3V0aFxuICAgICAgY29uc3Qgbm9ydGggPSBwaWVjZXMuZ2V0KGNvb3JkS2V5KHBpZWNlLmMsIHBpZWNlLnIgLSAxKSk7XG4gICAgICBjb25zdCBzb3V0aCA9IHBpZWNlcy5nZXQoY29vcmRLZXkocGllY2UuYywgcGllY2UuciArIDEpKTtcbiAgICAgIGlmIChub3J0aCAmJiBub3J0aC5zcGFuVHlwZSAhPT0gJ25vbmUnKSB7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9ycy5zdHJva2U7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAyLjQ7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyh4ICsgcGFkLCB5KTtcbiAgICAgICAgY3R4LmxpbmVUbyh4ICsgcGFkLCB0b3BZKTtcbiAgICAgICAgY3R4Lm1vdmVUbyh4ICsgY2VsbFNpemUgLSBwYWQsIHkpO1xuICAgICAgICBjdHgubGluZVRvKHggKyBjZWxsU2l6ZSAtIHBhZCwgdG9wWSk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH1cbiAgICAgIGlmIChzb3V0aCAmJiBzb3V0aC5zcGFuVHlwZSAhPT0gJ25vbmUnKSB7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9ycy5zdHJva2U7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAyLjQ7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyh4ICsgcGFkLCBib3RZKTtcbiAgICAgICAgY3R4LmxpbmVUbyh4ICsgcGFkLCB5ICsgY2VsbFNpemUpO1xuICAgICAgICBjdHgubW92ZVRvKHggKyBjZWxsU2l6ZSAtIHBhZCwgYm90WSk7XG4gICAgICAgIGN0eC5saW5lVG8oeCArIGNlbGxTaXplIC0gcGFkLCB5ICsgY2VsbFNpemUpO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICB9XG5cbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q29udm95cyhjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgc3RyZXNzVGVzdDogU3RyZXNzVGVzdFN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgeyBjZWxsU2l6ZSB9ID0gdGhpcy5ncmlkVHJhbnNmb3JtO1xuICAgIGZvciAoY29uc3QgdW5pdCBvZiBzdHJlc3NUZXN0LmNvbnZveXMpIHtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvQ2VudGVyKHVuaXQueCwgdW5pdC55KTtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHgudHJhbnNsYXRlKHBvcy54LCBwb3MueSk7XG4gICAgICBjdHgucm90YXRlKHVuaXQuYW5nbGUpO1xuXG4gICAgICBpZiAodW5pdC5raW5kID09PSAnd2Fnb24nKSB7XG4gICAgICAgIGNvbnN0IHcgPSBjZWxsU2l6ZSAqIDAuNDQ7XG4gICAgICAgIGNvbnN0IGggPSBjZWxsU2l6ZSAqIDAuMjY7XG4gICAgICAgIC8vIEJsdWVwcmludCBzdXBwbHkgd2Fnb24gaWNvblxuICAgICAgICBjdHguZmlsbFN0eWxlID0gdW5pdC5zdGFsbGVkID8gJyNlZjQ0NDQnIDogJyNmZWYwOGEnO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzBmMTcyYSc7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAxLjY7XG4gICAgICAgIGN0eC5maWxsUmVjdCgtdyAvIDIsIC1oIC8gMiwgdywgaCk7XG4gICAgICAgIGN0eC5zdHJva2VSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoKTtcblxuICAgICAgICAvLyBXYWdvbiByaWJzXG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE1LCAyMywgNDIsIDAuNTUpJztcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHgubW92ZVRvKC13ICogMC4xNiwgLWggLyAyKTtcbiAgICAgICAgY3R4LmxpbmVUbygtdyAqIDAuMTYsIGggLyAyKTtcbiAgICAgICAgY3R4Lm1vdmVUbyh3ICogMC4xNiwgLWggLyAyKTtcbiAgICAgICAgY3R4LmxpbmVUbyh3ICogMC4xNiwgaCAvIDIpO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgICAgLy8gV2VpZ2h0IHRhZyBhYm92ZSB3YWdvblxuICAgICAgICBjdHgucm90YXRlKC11bml0LmFuZ2xlKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZmVmOWMzJztcbiAgICAgICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5tYXgoOSwgTWF0aC5mbG9vcihjZWxsU2l6ZSAqIDAuMTcpKX1weCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2VgO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnYm90dG9tJztcbiAgICAgICAgY3R4LmZpbGxUZXh0KGAke3VuaXQud2VpZ2h0VG9uc310YCwgMCwgLWggLyAyIC0gNCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBGbGFuay1mb3JkIHNjb3V0IGNoZXZyb25cbiAgICAgICAgY29uc3QgciA9IGNlbGxTaXplICogMC4xNjtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjNWVlYWQ0JztcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMwNDJmMmUnO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMS41O1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8ociwgMCk7XG4gICAgICAgIGN0eC5saW5lVG8oLXIgKiAwLjcsIC1yICogMC43KTtcbiAgICAgICAgY3R4LmxpbmVUbygtciAqIDAuMzUsIDApO1xuICAgICAgICBjdHgubGluZVRvKC1yICogMC43LCByICogMC43KTtcbiAgICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICB9XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0hvdmVyUHJldmlldyhcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICBzY2VuYXJpbzogU2NlbmFyaW9Db25maWcsXG4gICAgaG92ZXI6IEdyaWRDb29yZCxcbiAgICB0b29sOiBUb29sVHlwZSxcbiAgICBhbmNob3JBbmdsZTogbnVtYmVyLFxuICAgIHBpZWNlczogTWFwPHN0cmluZywgQnJpZGdlUGllY2U+LFxuICAgIHRpbWU6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBjZWxsID0gZ2V0Q2VsbChzY2VuYXJpbywgaG92ZXIuYywgaG92ZXIucik7XG4gICAgaWYgKCFjZWxsKSByZXR1cm47XG4gICAgY29uc3QgeyBvZmZzZXRYLCBvZmZzZXRZLCBjZWxsU2l6ZSB9ID0gdGhpcy5ncmlkVHJhbnNmb3JtO1xuICAgIGNvbnN0IHggPSBvZmZzZXRYICsgaG92ZXIuYyAqIGNlbGxTaXplO1xuICAgIGNvbnN0IHkgPSBvZmZzZXRZICsgaG92ZXIuciAqIGNlbGxTaXplO1xuICAgIGNvbnN0IGlzV2F0ZXIgPSBjZWxsLnRlcnJhaW4gIT09ICdiYW5rX3dlc3QnICYmIGNlbGwudGVycmFpbiAhPT0gJ2JhbmtfZWFzdCc7XG4gICAgY29uc3QgZXhpc3RpbmcgPSBwaWVjZXMuZ2V0KGNvb3JkS2V5KGhvdmVyLmMsIGhvdmVyLnIpKTtcblxuICAgIGxldCB2YWxpZCA9IGZhbHNlO1xuICAgIGlmICh0b29sID09PSAnZXJhc2UnKSB7XG4gICAgICB2YWxpZCA9IEJvb2xlYW4oZXhpc3RpbmcpO1xuICAgIH0gZWxzZSBpZiAodG9vbCA9PT0gJ3BvbnRvb24nKSB7XG4gICAgICB2YWxpZCA9IGlzV2F0ZXI7XG4gICAgfSBlbHNlIGlmICh0b29sID09PSAndHJ1c3MnIHx8IHRvb2wgPT09ICdwcmVmYWInKSB7XG4gICAgICB2YWxpZCA9IGlzV2F0ZXI7XG4gICAgfSBlbHNlIGlmICh0b29sID09PSAnY2FibGUnKSB7XG4gICAgICB2YWxpZCA9IEJvb2xlYW4oZXhpc3RpbmcgJiYgZXhpc3RpbmcuaGFzUG9udG9vbik7XG4gICAgfVxuXG4gICAgY29uc3QgcHVsc2UgPSAwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRpbWUgKiA2KTtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IHZhbGlkXG4gICAgICA/IGByZ2JhKDEyNSwgMjQwLCAyNTUsICR7MC44NSAqIHB1bHNlfSlgXG4gICAgICA6ICdyZ2JhKDI0OCwgMTEzLCAxMTMsIDAuNzUpJztcbiAgICBjdHguZmlsbFN0eWxlID0gdmFsaWQgPyAncmdiYSg1NiwgMTg5LCAyNDgsIDAuMTYpJyA6ICdyZ2JhKDI0OCwgMTEzLCAxMTMsIDAuMTIpJztcbiAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICBjdHguZmlsbFJlY3QoeCArIDEsIHkgKyAxLCBjZWxsU2l6ZSAtIDIsIGNlbGxTaXplIC0gMik7XG4gICAgY3R4LnN0cm9rZVJlY3QoeCArIDEsIHkgKyAxLCBjZWxsU2l6ZSAtIDIsIGNlbGxTaXplIC0gMik7XG5cbiAgICAvLyBQcm90cmFjdG9yIGFyYyBwcmV2aWV3IHdoZW4gcGxhY2luZyBBbmNob3IgQ2FibGVcbiAgICBpZiAodG9vbCA9PT0gJ2NhYmxlJyAmJiB2YWxpZCkge1xuICAgICAgY29uc3QgY3ggPSB4ICsgY2VsbFNpemUgLyAyO1xuICAgICAgY29uc3QgY3kgPSB5ICsgY2VsbFNpemUgLyAyO1xuICAgICAgY29uc3QgcmFkID0gKGFuY2hvckFuZ2xlICogTWF0aC5QSSkgLyAxODA7XG4gICAgICBjb25zdCBsZW4gPSBjZWxsU2l6ZSAqIDEuMTU7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMjUsIDI0MCwgMjU1LCAwLjc1KSc7XG4gICAgICBjdHguc2V0TGluZURhc2goWzQsIDRdKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oY3gsIGN5IC0gY2VsbFNpemUgKiAwLjIyKTtcbiAgICAgIGN0eC5saW5lVG8oY3ggLSBNYXRoLnNpbihyYWQpICogbGVuICogMC41NSwgY3kgLSBNYXRoLmNvcyhyYWQpICogbGVuKTtcbiAgICAgIGN0eC5tb3ZlVG8oY3gsIGN5IC0gY2VsbFNpemUgKiAwLjIyKTtcbiAgICAgIGN0eC5saW5lVG8oY3ggKyBNYXRoLnNpbihyYWQpICogbGVuICogMC41NSwgY3kgLSBNYXRoLmNvcyhyYWQpICogbGVuKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbXSk7XG4gICAgfVxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdGYWlsdXJlTWFya2VyKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBjb29yZDogR3JpZENvb3JkLCB0aW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb0NlbnRlcihjb29yZC5jLCBjb29yZC5yKTtcbiAgICBjb25zdCB7IGNlbGxTaXplIH0gPSB0aGlzLmdyaWRUcmFuc2Zvcm07XG4gICAgY29uc3QgcHVsc2UgPSAxICsgMC4xOCAqIE1hdGguc2luKHRpbWUgKiA4KTtcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyNmZjVjNWMnO1xuICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKHBvcy54LCBwb3MueSwgY2VsbFNpemUgKiAwLjQ1ICogcHVsc2UsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gJyNmZjVjNWMnO1xuICAgIGN0eC5mb250ID0gJzcwMCAxMXB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnYm90dG9tJztcbiAgICBjdHguZmlsbFRleHQoJ1dFQUsgUE9JTlQnLCBwb3MueCwgcG9zLnkgLSBjZWxsU2l6ZSAqIDAuNTIpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDb21wYXNzUm9zZShjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgdGltZTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgeyBvZmZzZXRYLCBvZmZzZXRZLCBoZWlnaHQgfSA9IHRoaXMuZ3JpZFRyYW5zZm9ybTtcbiAgICBpZiAob2Zmc2V0WCA8IDkyKSByZXR1cm47XG4gICAgY29uc3QgY3ggPSBvZmZzZXRYIC0gNTg7XG4gICAgY29uc3QgY3kgPSBvZmZzZXRZICsgaGVpZ2h0IC0gMjg7XG5cbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC50cmFuc2xhdGUoY3gsIGN5KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxNDgsIDIxNCwgMjU1LCAwLjQ4KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuMjtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYygwLCAwLCAxOCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIE5vcnRoIHBvaW50ZXJcbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTI1LCAyMjYsIDI1NSwgMC44NSknO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKDAsIC0xNik7XG4gICAgY3R4LmxpbmVUbyg0LCAtMik7XG4gICAgY3R4LmxpbmVUbygwLCAtNSk7XG4gICAgY3R4LmxpbmVUbygtNCwgLTIpO1xuICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICBjdHguZmlsbCgpO1xuXG4gICAgLy8gRmxvdyBpbmRpY2F0b3IgYXJyb3cgcG9pbnRpbmcgU291dGhcbiAgICBjdHguZmlsbFN0eWxlID0gYHJnYmEoNTYsIDE4OSwgMjQ4LCAkezAuNTUgKyAwLjI1ICogTWF0aC5zaW4odGltZSAqIDIuNSl9KWA7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDlweCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgY3R4LmZpbGxUZXh0KCdOJywgMCwgLTI4KTtcbiAgICBjdHguZmlsbFRleHQoJ0ZMT1cnLCAwLCAyMSk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENPTkNFUFRfV0laQVJEUywgR0xPU1NBUllfRU5UUklFUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7IFNDRU5BUklPUyB9IGZyb20gJy4vc2NlbmFyaW9zJztcbmltcG9ydCB7XG4gIEJyaWRnZU1ldHJpY3MsXG4gIENvbmNlcHRJZCxcbiAgQ3Jvc3NpbmdTdHJhdGVneSxcbiAgU2F2ZURhdGEsXG4gIFNjZW5hcmlvQ29uZmlnLFxuICBUb29sVHlwZSxcbiAgVHV0b3JpYWxTdGVwLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0U2NlbmFyaW86IChpbmRleDogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNlbGVjdFRvb2w6ICh0b29sOiBUb29sVHlwZSkgPT4gdm9pZDtcbiAgb25DaGFuZ2VBbmNob3JBbmdsZTogKGFuZ2xlOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlRmxvb2RTdXJnZTogKCkgPT4gdm9pZDtcbiAgb25DaGFuZ2VTdHJhdGVneTogKHN0cmF0ZWd5OiBDcm9zc2luZ1N0cmF0ZWd5KSA9PiB2b2lkO1xuICBvblJ1blRlc3Q6ICgpID0+IHZvaWQ7XG4gIG9uQ2xlYXJCcmlkZ2U6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbiAgb25Ta2lwVHV0b3JpYWw6ICgpID0+IHZvaWQ7XG4gIG9uQ2xvc2VDb25jZXB0OiAoKSA9PiB2b2lkO1xuICBvblJldHJ5UmVzdWx0OiAoKSA9PiB2b2lkO1xuICBvbk5leHRTY2VuYXJpbzogKCkgPT4gdm9pZDtcbiAgb25QbGF5Q2xpY2s6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBCbHVlcHJpbnRVSSB7XG4gIHByaXZhdGUgY2I6IFVJQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgdWlMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBzY2VuYXJpb1N0cmlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjZW5hcmlvLXN0cmlwJykhO1xuICBwcml2YXRlIHZhbExvYWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWxvYWQnKSE7XG4gIHByaXZhdGUgdmFsRHJpZnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRyaWZ0JykhO1xuICBwcml2YXRlIHZhbEFuZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1hbmdsZScpITtcbiAgcHJpdmF0ZSB2YWxTYWZldHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNhZmV0eScpITtcbiAgcHJpdmF0ZSB2YWxCdWRnZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWJ1ZGdldCcpITtcblxuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5UZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10ZXN0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3VyZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN1cmdlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY3RybEFuZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2N0cmwtYW5nbGUnKSE7XG4gIHByaXZhdGUgc2xpZGVyQW5nbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLWFuZ2xlJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxDYWJsZUFuZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1jYWJsZS1hbmdsZScpITtcbiAgcHJpdmF0ZSBjdHJsU3RyYXRlZ3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3RybC1zdHJhdGVneScpITtcbiAgcHJpdmF0ZSBzZWxTdHJhdGVneSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtc3RyYXRlZ3knKSBhcyBIVE1MU2VsZWN0RWxlbWVudDtcblxuICBwcml2YXRlIHR1dEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdHV0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRpdGxlJykhO1xuICBwcml2YXRlIHR1dEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWJvZHknKSE7XG4gIHByaXZhdGUgdHV0SGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtaGludCcpITtcblxuICBwcml2YXRlIG1vZGFsQ29uY2VwdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1jb25jZXB0JykhO1xuICBwcml2YXRlIGNvbmNlcHRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWJhZGdlJykhO1xuICBwcml2YXRlIGNvbmNlcHRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpdGxlJykhO1xuICBwcml2YXRlIGNvbmNlcHRQbGFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXBsYWluJykhO1xuICBwcml2YXRlIGNvbmNlcHRBcHBseSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWFwcGx5JykhO1xuICBwcml2YXRlIGNvbmNlcHRSZWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtcmVhbCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0Rm9ybXVsYSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWZvcm11bGEnKSE7XG5cbiAgcHJpdmF0ZSBtb2RhbFJlc3VsdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1yZXN1bHQnKSE7XG4gIHByaXZhdGUgcmVzdWx0QmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzdWx0LWJhZGdlJykhO1xuICBwcml2YXRlIHJlc3VsdFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC10aXRsZScpITtcbiAgcHJpdmF0ZSByZXN1bHRTdGFycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtc3RhcnMnKSE7XG4gIHByaXZhdGUgcmVzdWx0RGlhZ25vc2lzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1kaWFnbm9zaXMnKSE7XG4gIHByaXZhdGUgcmVzdWx0SGlzdG9yeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtaGlzdG9yeScpITtcbiAgcHJpdmF0ZSByZXN1bHRSZWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1yZWFsJykhO1xuICBwcml2YXRlIGJ0blJlc3VsdE5leHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3VsdC1uZXh0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBtb2RhbEdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWdsb3NzYXJ5JykhO1xuICBwcml2YXRlIGdsb3NzYXJ5TGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1saXN0JykhO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogVUlDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2FsbGJhY2tzO1xuICAgIHRoaXMucG9wdWxhdGVHbG9zc2FyeSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0h1ZFZpc2liaWxpdHkoKTogdm9pZCB7XG4gICAgY29uc3QgdGl0bGVWaXNpYmxlID0gIXRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gICAgY29uc3QgaGlkZGVuID0gdGl0bGVWaXNpYmxlIHx8IHRoaXMuaXNBbnlNb2RhbE9wZW4oKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnRvZ2dsZSgndWktaGlkZGVuJywgaGlkZGVuKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjZW5hcmlvU3RyaXAucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5wbGFuLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNiLm9uUGxheUNsaWNrKCk7XG4gICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihidG4uZGF0YXNldC5zY2VuYXJpbyA/PyAwKTtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdFNjZW5hcmlvKGlkeCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcudG9vbC1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYi5vblBsYXlDbGljaygpO1xuICAgICAgICBjb25zdCB0b29sID0gYnRuLmRhdGFzZXQudG9vbCBhcyBUb29sVHlwZTtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdFRvb2wodG9vbCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2xpZGVyQW5nbGUuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBkZWcgPSBOdW1iZXIodGhpcy5zbGlkZXJBbmdsZS52YWx1ZSk7XG4gICAgICB0aGlzLnZhbENhYmxlQW5nbGUudGV4dENvbnRlbnQgPSBgJHtkZWd9XHUwMEIwYDtcbiAgICAgIHRoaXMuY2Iub25DaGFuZ2VBbmNob3JBbmdsZShkZWcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TdXJnZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25QbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25Ub2dnbGVGbG9vZFN1cmdlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNlbFN0cmF0ZWd5LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25QbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25DaGFuZ2VTdHJhdGVneSh0aGlzLnNlbFN0cmF0ZWd5LnZhbHVlIGFzIENyb3NzaW5nU3RyYXRlZ3kpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UZXN0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblJ1blRlc3QoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xlYXInKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uUGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uQ2xlYXJCcmlkZ2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25Ub2dnbGVNdXRlKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNraXAtdHV0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblBsYXlDbGljaygpO1xuICAgICAgdGhpcy5jYi5vblNraXBUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb25jZXB0LW9rJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblBsYXlDbGljaygpO1xuICAgICAgdGhpcy5oaWRlQ29uY2VwdCgpO1xuICAgICAgdGhpcy5jYi5vbkNsb3NlQ29uY2VwdCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN1bHQtcmV0cnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uUGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmhpZGVSZXN1bHQoKTtcbiAgICAgIHRoaXMuY2Iub25SZXRyeVJlc3VsdCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN1bHROZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblBsYXlDbGljaygpO1xuICAgICAgdGhpcy5oaWRlUmVzdWx0KCk7XG4gICAgICB0aGlzLmNiLm9uTmV4dFNjZW5hcmlvKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblBsYXlDbGljaygpO1xuICAgICAgdGhpcy5tb2RhbEdsb3NzYXJ5LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uUGxheUNsaWNrKCk7XG4gICAgICB0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5zeW5jSHVkVmlzaWJpbGl0eSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgR0xPU1NBUllfRU5UUklFUykge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgZGl2LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWhlYWRcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImdsb3NzYXJ5LXRlcm1cIj4ke2VudHJ5LnRlcm19PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2xvc3NhcnktY2F0XCI+JHtlbnRyeS5jYXRlZ29yeX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cImdsb3NzYXJ5LWRlc2NcIj4ke2VudHJ5LnBsYWluTWVhbmluZ308L3A+XG4gICAgICAgIDxwIGNsYXNzPVwiZ2xvc3NhcnktdGlwXCI+PHN0cm9uZz5UaXA6PC9zdHJvbmc+ICR7ZW50cnkuaW5HYW1lVGlwfSA8ZW0+KFJlYWwgd29ybGQ6ICR7ZW50cnkucmVhbFdvcmxkRXhhbXBsZX0pPC9lbT48L3A+XG4gICAgICBgO1xuICAgICAgdGhpcy5nbG9zc2FyeUxpc3QuYXBwZW5kQ2hpbGQoZGl2KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0VGl0bGVWaXNpYmxlKHZpc2libGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhdmlzaWJsZSk7XG4gICAgdGhpcy5zeW5jSHVkVmlzaWJpbGl0eSgpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVNjZW5hcmlvVGFicyhhY3RpdmVJZHg6IG51bWJlciwgc2F2ZTogU2F2ZURhdGEpOiB2b2lkIHtcbiAgICB0aGlzLnNjZW5hcmlvU3RyaXAucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5wbGFuLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGJ0bi5kYXRhc2V0LnNjZW5hcmlvID8/IDApO1xuICAgICAgY29uc3Qgc2MgPSBTQ0VOQVJJT1NbaWR4XTtcbiAgICAgIGNvbnN0IHN0YXJzID0gc2F2ZS5iZXN0U3RhcnNbc2MuaWRdID8/IDA7XG4gICAgICBjb25zdCBzdGFyVGV4dCA9IHN0YXJzID4gMCA/IGA8c3BhbiBjbGFzcz1cInN0YXItYmFkZ2VcIj4keydcdTI2MDUnLnJlcGVhdChzdGFycyl9PC9zcGFuPmAgOiAnJztcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgJHtzYy5jb2RlfSR7c3RhclRleHR9YDtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpZHggPT09IGFjdGl2ZUlkeCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc3luY1NjZW5hcmlvQ29udHJvbHMoXG4gICAgc2NlbmFyaW86IFNjZW5hcmlvQ29uZmlnLFxuICAgIGFjdGl2ZVRvb2w6IFRvb2xUeXBlLFxuICAgIGFuY2hvckFuZ2xlOiBudW1iZXIsXG4gICAgZmxvb2RTdXJnZTogYm9vbGVhbixcbiAgICBzdHJhdGVneTogQ3Jvc3NpbmdTdHJhdGVneVxuICApOiB2b2lkIHtcbiAgICBjb25zdCB0b29sczogVG9vbFR5cGVbXSA9IFsncG9udG9vbicsICd0cnVzcycsICdwcmVmYWInLCAnY2FibGUnLCAnZXJhc2UnXTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdG9vbHMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGB0b29sLSR7dH1gKTtcbiAgICAgIGlmICghYnRuKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHVubG9ja2VkID0gc2NlbmFyaW8udW5sb2NrZWRUb29scy5pbmNsdWRlcyh0KTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhdW5sb2NrZWQpO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHQgPT09IGFjdGl2ZVRvb2wpO1xuICAgIH1cblxuICAgIGNvbnN0IGhhc0NhYmxlID0gc2NlbmFyaW8udW5sb2NrZWRUb29scy5pbmNsdWRlcygnY2FibGUnKTtcbiAgICB0aGlzLmN0cmxBbmdsZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaGFzQ2FibGUpO1xuICAgIHRoaXMuc2xpZGVyQW5nbGUudmFsdWUgPSBTdHJpbmcoYW5jaG9yQW5nbGUpO1xuICAgIHRoaXMudmFsQ2FibGVBbmdsZS50ZXh0Q29udGVudCA9IGAke2FuY2hvckFuZ2xlfVx1MDBCMGA7XG5cbiAgICB0aGlzLmJ0blN1cmdlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzY2VuYXJpby5zdXBwb3J0c0Zsb29kU3VyZ2UpO1xuICAgIHRoaXMuYnRuU3VyZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgZmxvb2RTdXJnZSk7XG4gICAgdGhpcy5idG5TdXJnZS50ZXh0Q29udGVudCA9IGZsb29kU3VyZ2UgPyAnRmxvb2QgU3VyZ2U6IE9OJyA6ICdGbG9vZCBTdXJnZTogT0ZGJztcblxuICAgIHRoaXMuY3RybFN0cmF0ZWd5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzY2VuYXJpby5zdXBwb3J0c1N0cmF0ZWd5KTtcbiAgICB0aGlzLnNlbFN0cmF0ZWd5LnZhbHVlID0gc3RyYXRlZ3k7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlTWV0cmljcyhtZXRyaWNzOiBCcmlkZ2VNZXRyaWNzLCB0ZXN0aW5nOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy52YWxMb2FkLnRleHRDb250ZW50ID0gYCR7bWV0cmljcy5sb2FkQ2FwYWNpdHlUb25zfSAvICR7bWV0cmljcy5yZXF1aXJlZExvYWRUb25zfXRgO1xuICAgIHRoaXMudmFsTG9hZC5jbGFzc05hbWUgPVxuICAgICAgJ21ldHJpYy12YWx1ZSAnICtcbiAgICAgIChtZXRyaWNzLmxvYWRDYXBhY2l0eVRvbnMgPj0gbWV0cmljcy5yZXF1aXJlZExvYWRUb25zICogMS4yXG4gICAgICAgID8gJ3NhZmUnXG4gICAgICAgIDogbWV0cmljcy5sb2FkQ2FwYWNpdHlUb25zID49IG1ldHJpY3MucmVxdWlyZWRMb2FkVG9uc1xuICAgICAgICAgID8gJ21vZGVyYXRlJ1xuICAgICAgICAgIDogJ2NyaXRpY2FsJyk7XG5cbiAgICB0aGlzLnZhbERyaWZ0LnRleHRDb250ZW50ID0gYCR7bWV0cmljcy5jdXJyZW50RHJpZnRQY3R9JSAvICR7bWV0cmljcy5tYXhEcmlmdFBjdH0lYDtcbiAgICB0aGlzLnZhbERyaWZ0LmNsYXNzTmFtZSA9XG4gICAgICAnbWV0cmljLXZhbHVlICcgK1xuICAgICAgKG1ldHJpY3MuY3VycmVudERyaWZ0UGN0IDw9IG1ldHJpY3MubWF4RHJpZnRQY3QgKiAwLjc4XG4gICAgICAgID8gJ3NhZmUnXG4gICAgICAgIDogbWV0cmljcy5jdXJyZW50RHJpZnRQY3QgPD0gbWV0cmljcy5tYXhEcmlmdFBjdFxuICAgICAgICAgID8gJ21vZGVyYXRlJ1xuICAgICAgICAgIDogJ2NyaXRpY2FsJyk7XG5cbiAgICB0aGlzLnZhbEFuZ2xlLnRleHRDb250ZW50ID0gYCR7bWV0cmljcy5hcHByb2FjaEFuZ2xlRGVnfVx1MDBCMGA7XG4gICAgdGhpcy52YWxBbmdsZS5jbGFzc05hbWUgPSAnbWV0cmljLXZhbHVlJztcblxuICAgIHRoaXMudmFsU2FmZXR5LnRleHRDb250ZW50ID0gYCR7bWV0cmljcy5zYWZldHlGYWN0b3IudG9GaXhlZCgyKX1cdTAwRDdgO1xuICAgIHRoaXMudmFsU2FmZXR5LmNsYXNzTmFtZSA9XG4gICAgICAnbWV0cmljLXZhbHVlICcgK1xuICAgICAgKG1ldHJpY3Muc2FmZXR5RmFjdG9yID49IG1ldHJpY3MucmVxdWlyZWRTYWZldHlGYWN0b3JcbiAgICAgICAgPyAnc2FmZSdcbiAgICAgICAgOiBtZXRyaWNzLnNhZmV0eUZhY3RvciA+PSAxLjBcbiAgICAgICAgICA/ICdtb2RlcmF0ZSdcbiAgICAgICAgICA6ICdjcml0aWNhbCcpO1xuXG4gICAgdGhpcy52YWxCdWRnZXQudGV4dENvbnRlbnQgPSBgJHttZXRyaWNzLmJ1ZGdldFVzZWR9IC8gJHttZXRyaWNzLmJ1ZGdldExpbWl0fWA7XG4gICAgdGhpcy52YWxCdWRnZXQuY2xhc3NMaXN0LnRvZ2dsZSgnb3ZlcicsIG1ldHJpY3MuYnVkZ2V0VXNlZCA+IG1ldHJpY3MuYnVkZ2V0TGltaXQpO1xuXG4gICAgdGhpcy5idG5UZXN0LnRleHRDb250ZW50ID0gdGVzdGluZyA/ICdUZXN0aW5nLi4uJyA6ICdSdW4gU3RyZXNzIFRlc3QnO1xuICAgIHRoaXMuYnRuVGVzdC5kaXNhYmxlZCA9IHRlc3Rpbmc7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlVHV0b3JpYWwoc3RlcDogVHV0b3JpYWxTdGVwIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICghc3RlcCkge1xuICAgICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5idG5UZXN0LmNsYXNzTGlzdC5yZW1vdmUoJ3B1bHNlLWd1aWRlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudHV0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnR1dFRpdGxlLnRleHRDb250ZW50ID0gc3RlcC50aXRsZTtcbiAgICB0aGlzLnR1dEJvZHkudGV4dENvbnRlbnQgPSBzdGVwLmJvZHk7XG4gICAgdGhpcy50dXRIaW50LnRleHRDb250ZW50ID0gc3RlcC5oaW50O1xuICAgIHRoaXMuYnRuVGVzdC5jbGFzc0xpc3QudG9nZ2xlKCdwdWxzZS1ndWlkZScsIHN0ZXAuaGlnaGxpZ2h0QWN0aW9uID09PSAndGVzdCcpO1xuICB9XG5cbiAgcHVibGljIHNob3dDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBjb25zdCBkYXRhID0gQ09OQ0VQVF9XSVpBUkRTW2lkXTtcbiAgICBpZiAoIWRhdGEpIHJldHVybjtcbiAgICB0aGlzLmNvbmNlcHRCYWRnZS50ZXh0Q29udGVudCA9IGRhdGEuYmFkZ2U7XG4gICAgdGhpcy5jb25jZXB0VGl0bGUudGV4dENvbnRlbnQgPSBkYXRhLnRpdGxlO1xuICAgIHRoaXMuY29uY2VwdFBsYWluLnRleHRDb250ZW50ID0gZGF0YS5wbGFpbkRlZmluaXRpb247XG4gICAgdGhpcy5jb25jZXB0QXBwbHkudGV4dENvbnRlbnQgPSBkYXRhLmhvd1RvQXBwbHk7XG4gICAgdGhpcy5jb25jZXB0UmVhbC50ZXh0Q29udGVudCA9IGRhdGEucmVhbFdvcmxkTGluaztcbiAgICB0aGlzLmNvbmNlcHRGb3JtdWxhLnRleHRDb250ZW50ID0gZGF0YS5rZXlGb3JtdWxhO1xuICAgIHRoaXMubW9kYWxDb25jZXB0LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnN5bmNIdWRWaXNpYmlsaXR5KCk7XG4gIH1cblxuICBwdWJsaWMgaGlkZUNvbmNlcHQoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbENvbmNlcHQuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc0FueU1vZGFsT3BlbigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5tb2RhbENvbmNlcHQuY2xhc3NMaXN0LmNvbnRhaW5zKCd2aXNpYmxlJykgfHxcbiAgICAgIHRoaXMubW9kYWxSZXN1bHQuY2xhc3NMaXN0LmNvbnRhaW5zKCd2aXNpYmxlJykgfHxcbiAgICAgIHRoaXMubW9kYWxHbG9zc2FyeS5jbGFzc0xpc3QuY29udGFpbnMoJ3Zpc2libGUnKVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1Jlc3VsdChwYXJhbXM6IHtcbiAgICBwYXNzZWQ6IGJvb2xlYW47XG4gICAgc3RhcnM6IG51bWJlcjtcbiAgICBkaWFnbm9zaXM6IHN0cmluZztcbiAgICBzY2VuYXJpbzogU2NlbmFyaW9Db25maWc7XG4gICAgc2NlbmFyaW9JbmRleDogbnVtYmVyO1xuICAgIG1ldHJpY3M6IEJyaWRnZU1ldHJpY3M7XG4gICAgc3RyYXRlZ3k6IENyb3NzaW5nU3RyYXRlZ3k7XG4gIH0pOiB2b2lkIHtcbiAgICBjb25zdCB7IHBhc3NlZCwgc3RhcnMsIGRpYWdub3Npcywgc2NlbmFyaW8sIHNjZW5hcmlvSW5kZXgsIG1ldHJpY3MsIHN0cmF0ZWd5IH0gPSBwYXJhbXM7XG4gICAgdGhpcy5yZXN1bHRCYWRnZS50ZXh0Q29udGVudCA9IHBhc3NlZCA/ICdCTFVFUFJJTlQgQ0VSVElGSUVEJyA6ICdTVFJVQ1RVUkFMIFdFQUsgUE9JTlQnO1xuICAgIHRoaXMucmVzdWx0VGl0bGUudGV4dENvbnRlbnQgPSBwYXNzZWRcbiAgICAgID8gYCR7c2NlbmFyaW8uY29kZX0gUGFzc2VkIWBcbiAgICAgIDogJ1N0cmVzcyBUZXN0IEZhaWxlZCBcdTIwMTQgSXRlcmF0ZSAmIEltcHJvdmUnO1xuICAgIHRoaXMucmVzdWx0U3RhcnMudGV4dENvbnRlbnQgPSBwYXNzZWQgPyAnXHUyNjA1Jy5yZXBlYXQoc3RhcnMpICsgJ1x1MjYwNicucmVwZWF0KDMgLSBzdGFycykgOiAnXHUyNkEwJztcbiAgICB0aGlzLnJlc3VsdERpYWdub3Npcy50ZXh0Q29udGVudCA9IGRpYWdub3NpcztcblxuICAgIGxldCBoaXN0b3J5VGV4dCA9IHNjZW5hcmlvLmhpc3RvcmljYWxOb3RlO1xuICAgIGlmIChzY2VuYXJpby5zdXBwb3J0c1N0cmF0ZWd5KSB7XG4gICAgICBjb25zdCBzdHJhdExhYmVsID1cbiAgICAgICAgc3RyYXRlZ3kgPT09ICdzcGxpdF9mb3JkJ1xuICAgICAgICAgID8gJ1NwbGl0IEJyaWRnZSArIEZsYW5rLUZvcmQnXG4gICAgICAgICAgOiBzdHJhdGVneSA9PT0gJ21haW5fYW5nbGVkJ1xuICAgICAgICAgICAgPyAnQW5nbGVkIFVwc3RyZWFtIEJyaWRnZSdcbiAgICAgICAgICAgIDogJ0RpcmVjdCBNYWluIEJyaWRnZSc7XG4gICAgICBoaXN0b3J5VGV4dCArPSBgIFlvdXIgY2hvc2VuIHN0cmF0ZWd5ICgke3N0cmF0TGFiZWx9KSBjcm9zc2VkIGluIH4ke21ldHJpY3MuY3Jvc3NpbmdUaW1lTWlufSBtaW51dGVzIGF0IGEgJHttZXRyaWNzLmFwcHJvYWNoQW5nbGVEZWd9XHUwMEIwIGFwcHJvYWNoIGFuZ2xlLmA7XG4gICAgfVxuICAgIHRoaXMucmVzdWx0SGlzdG9yeS50ZXh0Q29udGVudCA9IGhpc3RvcnlUZXh0O1xuICAgIHRoaXMucmVzdWx0UmVhbC50ZXh0Q29udGVudCA9IHNjZW5hcmlvLnJlYWxXb3JsZENvbm5lY3Rpb247XG5cbiAgICBjb25zdCBoYXNOZXh0ID0gc2NlbmFyaW9JbmRleCA8IFNDRU5BUklPUy5sZW5ndGggLSAxO1xuICAgIHRoaXMuYnRuUmVzdWx0TmV4dC5zdHlsZS5kaXNwbGF5ID0gcGFzc2VkID8gJ2lubGluZS1ibG9jaycgOiAnbm9uZSc7XG4gICAgdGhpcy5idG5SZXN1bHROZXh0LnRleHRDb250ZW50ID0gaGFzTmV4dCA/ICdOZXh0IFNjZW5hcmlvIFx1MjE5MicgOiAnUmVwbGF5IEFsbCBQbGFucyc7XG4gICAgdGhpcy5tb2RhbFJlc3VsdC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zeW5jSHVkVmlzaWJpbGl0eSgpO1xuICB9XG5cbiAgcHVibGljIGhpZGVSZXN1bHQoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbFJlc3VsdC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zeW5jSHVkVmlzaWJpbGl0eSgpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZU11dGVCdXR0b24obXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdBdWRpbzogT2ZmJyA6ICdBdWRpbzogT24nO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7IGNvb3JkS2V5LCBldmFsdWF0ZUJyaWRnZSwgZmluZEJyaWRnZVBhdGgsIGdldENlbGwgfSBmcm9tICcuL3BoeXNpY3MnO1xuaW1wb3J0IHsgQmx1ZXByaW50UmVuZGVyZXIgfSBmcm9tICcuL3JlbmRlcmVyJztcbmltcG9ydCB7IFNDRU5BUklPUyB9IGZyb20gJy4vc2NlbmFyaW9zJztcbmltcG9ydCB7XG4gIEJyaWRnZU1ldHJpY3MsXG4gIEJyaWRnZVBpZWNlLFxuICBDb25jZXB0SWQsXG4gIENvbnZveVVuaXQsXG4gIENyb3NzaW5nU3RyYXRlZ3ksXG4gIEdhbWVTY3JlZW4sXG4gIEdyaWRDb29yZCxcbiAgU2F2ZURhdGEsXG4gIFN0cmVzc1Rlc3RTdGF0ZSxcbiAgVG9vbFR5cGUsXG59IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgQmx1ZXByaW50VUkgfSBmcm9tICcuL3VpJztcblxuY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgY29tcGxldGVkU2NlbmFyaW9zOiBbXSxcbiAgYmVzdFN0YXJzOiB7fSxcbiAgc2VlbkNvbmNlcHRzOiBbXSxcbiAgdHV0b3JpYWxDb21wbGV0ZWQ6IGZhbHNlLFxuICBoaWdoU2NvcmU6IDAsXG59O1xuXG5jbGFzcyBTYWpvQnJpZGdlR2FtZSB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSByZW5kZXJlcjogQmx1ZXByaW50UmVuZGVyZXI7XG4gIHByaXZhdGUgdWk6IEJsdWVwcmludFVJO1xuICBwcml2YXRlIGF1ZGlvID0gY3JlYXRlQXVkaW8oeyBiZ21Wb2x1bWU6IDAuMjgsIHNmeFZvbHVtZTogMC42NSB9KTtcblxuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgc2F2ZTogU2F2ZURhdGEgPSBzdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKTtcbiAgcHJpdmF0ZSBzY2VuYXJpb0luZGV4ID0gMDtcbiAgcHJpdmF0ZSBwaWVjZXMgPSBuZXcgTWFwPHN0cmluZywgQnJpZGdlUGllY2U+KCk7XG4gIHByaXZhdGUgYWN0aXZlVG9vbDogVG9vbFR5cGUgPSAncG9udG9vbic7XG4gIHByaXZhdGUgYW5jaG9yQW5nbGUgPSA0NTtcbiAgcHJpdmF0ZSBmbG9vZFN1cmdlRW5hYmxlZCA9IGZhbHNlO1xuICBwcml2YXRlIHN0cmF0ZWd5OiBDcm9zc2luZ1N0cmF0ZWd5ID0gJ21haW5fZGlyZWN0JztcbiAgcHJpdmF0ZSBob3ZlckNlbGw6IEdyaWRDb29yZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0UGFpbnRlZEtleSA9ICcnO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXAgPSAwO1xuICBwcml2YXRlIGF1ZGlvVW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBsYXN0RnJhbWVNcyA9IDA7XG4gIHByaXZhdGUgc2NvcmUgPSAwO1xuXG4gIHByaXZhdGUgbWV0cmljczogQnJpZGdlTWV0cmljcztcbiAgcHJpdmF0ZSBzdHJlc3NUZXN0OiBTdHJlc3NUZXN0U3RhdGUgPSB0aGlzLmNyZWF0ZUlkbGVTdHJlc3NUZXN0KCk7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5jYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmx1ZXByaW50LWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICAgIHRoaXMucmVuZGVyZXIgPSBuZXcgQmx1ZXByaW50UmVuZGVyZXIodGhpcy5jYW52YXMpO1xuICAgIHRoaXMubWV0cmljcyA9IGV2YWx1YXRlQnJpZGdlKFxuICAgICAgdGhpcy5jdXJyZW50U2NlbmFyaW8sXG4gICAgICB0aGlzLnBpZWNlcyxcbiAgICAgIHRoaXMuZmxvb2RTdXJnZUVuYWJsZWQsXG4gICAgICB0aGlzLnN0cmF0ZWd5XG4gICAgKTtcblxuICAgIHRoaXMudWkgPSBuZXcgQmx1ZXByaW50VUkoe1xuICAgICAgb25TdGFydDogKCkgPT4gdGhpcy5zdGFydEdhbWUoKSxcbiAgICAgIG9uU2VsZWN0U2NlbmFyaW86IChpZHgpID0+IHRoaXMubG9hZFNjZW5hcmlvKGlkeCksXG4gICAgICBvblNlbGVjdFRvb2w6ICh0b29sKSA9PiB0aGlzLnNlbGVjdFRvb2wodG9vbCksXG4gICAgICBvbkNoYW5nZUFuY2hvckFuZ2xlOiAoYW5nbGUpID0+IHRoaXMuc2V0QW5jaG9yQW5nbGUoYW5nbGUpLFxuICAgICAgb25Ub2dnbGVGbG9vZFN1cmdlOiAoKSA9PiB0aGlzLnRvZ2dsZUZsb29kU3VyZ2UoKSxcbiAgICAgIG9uQ2hhbmdlU3RyYXRlZ3k6IChzdHJhdCkgPT4gdGhpcy5zZXRTdHJhdGVneShzdHJhdCksXG4gICAgICBvblJ1blRlc3Q6ICgpID0+IHRoaXMucnVuU3RyZXNzVGVzdCgpLFxuICAgICAgb25DbGVhckJyaWRnZTogKCkgPT4gdGhpcy5jbGVhckJyaWRnZSgpLFxuICAgICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB0aGlzLnRvZ2dsZU11dGUoKSxcbiAgICAgIG9uU2tpcFR1dG9yaWFsOiAoKSA9PiB0aGlzLmZpbmlzaFR1dG9yaWFsKCksXG4gICAgICBvbkNsb3NlQ29uY2VwdDogKCkgPT4ge30sXG4gICAgICBvblJldHJ5UmVzdWx0OiAoKSA9PiB7XG4gICAgICAgIHRoaXMuc3RyZXNzVGVzdCA9IHRoaXMuY3JlYXRlSWRsZVN0cmVzc1Rlc3QoKTtcbiAgICAgICAgdGhpcy5yZWNhbGN1bGF0ZSgpO1xuICAgICAgfSxcbiAgICAgIG9uTmV4dFNjZW5hcmlvOiAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG5leHQgPSAodGhpcy5zY2VuYXJpb0luZGV4ICsgMSkgJSBTQ0VOQVJJT1MubGVuZ3RoO1xuICAgICAgICB0aGlzLmxvYWRTY2VuYXJpbyhuZXh0KTtcbiAgICAgIH0sXG4gICAgICBvblBsYXlDbGljazogKCkgPT4gdGhpcy5wbGF5U2Z4KCdjbGljaycpLFxuICAgIH0pO1xuXG4gICAgdGhpcy5iaW5kSW5wdXQoKTtcbiAgICB0aGlzLmV4cG9zZUhhbmRsZSgpO1xuICAgIHRoaXMuaW5pdEFzeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGdldCBjdXJyZW50U2NlbmFyaW8oKSB7XG4gICAgcmV0dXJuIFNDRU5BUklPU1t0aGlzLnNjZW5hcmlvSW5kZXhdO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJZGxlU3RyZXNzVGVzdCgpOiBTdHJlc3NUZXN0U3RhdGUge1xuICAgIHJldHVybiB7XG4gICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgZWxhcHNlZDogMCxcbiAgICAgIGR1cmF0aW9uOiA0LjIsXG4gICAgICBmbG9vZEFjdGl2ZTogZmFsc2UsXG4gICAgICBmbG9vZFdhdmVQcm9ncmVzczogMCxcbiAgICAgIGNvbnZveXM6IFtdLFxuICAgICAgZmluaXNoZWQ6IGZhbHNlLFxuICAgICAgcGFzc2VkOiBmYWxzZSxcbiAgICAgIGZhaWx1cmVNZXNzYWdlOiAnJyxcbiAgICAgIGZhaWxlZENvb3JkOiBudWxsLFxuICAgICAgc3RhcnM6IDAsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgaW5pdEFzeW5jKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIC8vIExvYWQgcGVyc2lzdGVudCBwcm9ncmVzcyBzYWZlbHlcbiAgICB0cnkge1xuICAgICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVEYXRhPignc2Fqb19icmlkZ2Vfc2F2ZV92MScsIERFRkFVTFRfU0FWRSk7XG4gICAgICBpZiAobG9hZGVkICYmIHR5cGVvZiBsb2FkZWQgPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHRoaXMuc2F2ZSA9IHtcbiAgICAgICAgICAuLi5zdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKSxcbiAgICAgICAgICAuLi5sb2FkZWQsXG4gICAgICAgICAgY29tcGxldGVkU2NlbmFyaW9zOiBBcnJheS5pc0FycmF5KGxvYWRlZC5jb21wbGV0ZWRTY2VuYXJpb3MpXG4gICAgICAgICAgICA/IGxvYWRlZC5jb21wbGV0ZWRTY2VuYXJpb3NcbiAgICAgICAgICAgIDogW10sXG4gICAgICAgICAgYmVzdFN0YXJzOlxuICAgICAgICAgICAgbG9hZGVkLmJlc3RTdGFycyAmJiB0eXBlb2YgbG9hZGVkLmJlc3RTdGFycyA9PT0gJ29iamVjdCcgPyBsb2FkZWQuYmVzdFN0YXJzIDoge30sXG4gICAgICAgICAgc2VlbkNvbmNlcHRzOiBBcnJheS5pc0FycmF5KGxvYWRlZC5zZWVuQ29uY2VwdHMpID8gbG9hZGVkLnNlZW5Db25jZXB0cyA6IFtdLFxuICAgICAgICAgIGhpZ2hTY29yZTogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5oaWdoU2NvcmUpID8gbG9hZGVkLmhpZ2hTY29yZSA6IDAsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuc2NvcmUgPSB0aGlzLnNhdmUuaGlnaFNjb3JlO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5zYXZlID0gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gICAgfVxuXG4gICAgcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiAoeyBzYWpvX2JyaWRnZV9zYXZlX3YxOiB0aGlzLnNhdmUgfSksIHsgaW50ZXJ2YWxNczogMTIwMDAgfSk7XG5cbiAgICAvLyBQcmVsb2FkIGF1ZGlvIGFzc2V0cyBpbiBiYWNrZ3JvdW5kXG4gICAgdm9pZCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9kcmFmdGluZy5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICBwbGFjZTogJ2Fzc2V0cy9hdWRpby9zZnhfcGxhY2Uud2F2JyxcbiAgICAgIGNhYmxlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYWJsZS53YXYnLFxuICAgICAgcmVtb3ZlOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZW1vdmUud2F2JyxcbiAgICAgIGNyZWFrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jcmVhay53YXYnLFxuICAgICAgc3BsYXNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9zcGxhc2gud2F2JyxcbiAgICAgIHBhc3M6ICdhc3NldHMvYXVkaW8vc2Z4X3Bhc3Mud2F2JyxcbiAgICAgIGZhaWw6ICdhc3NldHMvYXVkaW8vc2Z4X2ZhaWwud2F2JyxcbiAgICB9KTtcblxuICAgIC8vIFdhaXQgZm9yIG9mZmxpbmUgZm9udHMgc28gY2FudmFzIGxhYmVscyByZW5kZXIgY3Jpc3BseVxuICAgIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5LmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG5cbiAgICAvLyBTZWVkIGFuIGF0dHJhY3RpdmUgYW5pbWF0ZWQgcHJldmlldyBicmlkZ2Ugb24gdGl0bGUgc2NyZWVuXG4gICAgdGhpcy5zZWVkVGl0bGVQcmV2aWV3QnJpZGdlKCk7XG4gICAgdGhpcy5oYW5kbGVSZXNpemUoKTtcbiAgICB0aGlzLnVpLnVwZGF0ZVNjZW5hcmlvVGFicyh0aGlzLnNjZW5hcmlvSW5kZXgsIHRoaXMuc2F2ZSk7XG4gICAgdGhpcy51aS5zeW5jU2NlbmFyaW9Db250cm9scyhcbiAgICAgIHRoaXMuY3VycmVudFNjZW5hcmlvLFxuICAgICAgdGhpcy5hY3RpdmVUb29sLFxuICAgICAgdGhpcy5hbmNob3JBbmdsZSxcbiAgICAgIHRoaXMuZmxvb2RTdXJnZUVuYWJsZWQsXG4gICAgICB0aGlzLnN0cmF0ZWd5XG4gICAgKTtcbiAgICB0aGlzLnJlY2FsY3VsYXRlKCk7XG5cbiAgICB0aGlzLmxhc3RGcmFtZU1zID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKChub3cpID0+IHRoaXMubG9vcChub3cpKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZFRpdGxlUHJldmlld0JyaWRnZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBpZWNlcy5jbGVhcigpO1xuICAgIGNvbnN0IHIgPSB0aGlzLmN1cnJlbnRTY2VuYXJpby53ZXN0QWJ1dG1lbnQucjtcbiAgICBmb3IgKGxldCBjID0gMjsgYyA8PSA5OyBjKyspIHtcbiAgICAgIGNvbnN0IGhhc1BvbnRvb24gPSBjID09PSA0IHx8IGMgPT09IDc7XG4gICAgICB0aGlzLnBpZWNlcy5zZXQoY29vcmRLZXkoYywgciksIHtcbiAgICAgICAgYyxcbiAgICAgICAgcixcbiAgICAgICAgaGFzUG9udG9vbixcbiAgICAgICAgc3BhblR5cGU6ICd0cnVzcycsXG4gICAgICAgIGhhc0NhYmxlOiBmYWxzZSxcbiAgICAgICAgY2FibGVBbmdsZTogNDUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVubG9ja0F1ZGlvKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmF1ZGlvVW5sb2NrZWQpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvVW5sb2NrZWQgPSB0cnVlO1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4yOCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgdGhpcy51aS51cGRhdGVNdXRlQnV0dG9uKHRoaXMuYXVkaW8uaXNNdXRlZCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVNmeChrZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hdWRpb1VubG9ja2VkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwcml2YXRlIHRvZ2dsZU11dGUoKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHRoaXMudWkudXBkYXRlTXV0ZUJ1dHRvbih0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICB0aGlzLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy51aS5zZXRUaXRsZVZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMubG9hZFNjZW5hcmlvKDAsIHRydWUpO1xuICB9XG5cbiAgcHVibGljIGxvYWRTY2VuYXJpbyhpbmRleDogbnVtYmVyLCBmcm9tU3RhcnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IHNhZmVJbmRleCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFNDRU5BUklPUy5sZW5ndGggLSAxLCBpbmRleCkpO1xuICAgIHRoaXMuc2NlbmFyaW9JbmRleCA9IHNhZmVJbmRleDtcbiAgICBjb25zdCBzYyA9IHRoaXMuY3VycmVudFNjZW5hcmlvO1xuXG4gICAgdGhpcy5waWVjZXMuY2xlYXIoKTtcbiAgICB0aGlzLnN0cmVzc1Rlc3QgPSB0aGlzLmNyZWF0ZUlkbGVTdHJlc3NUZXN0KCk7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gc2MudW5sb2NrZWRUb29sc1swXSA/PyAncG9udG9vbic7XG4gICAgdGhpcy5mbG9vZFN1cmdlRW5hYmxlZCA9IHNjLnN1cHBvcnRzRmxvb2RTdXJnZTtcbiAgICB0aGlzLnN0cmF0ZWd5ID0gc2Muc3VwcG9ydHNTdHJhdGVneSA/ICdzcGxpdF9mb3JkJyA6ICdtYWluX2RpcmVjdCc7XG4gICAgdGhpcy5hbmNob3JBbmdsZSA9IDQ1O1xuXG4gICAgdGhpcy5yZW5kZXJlci5jb21wdXRlR3JpZFRyYW5zZm9ybShzYyk7XG4gICAgdGhpcy51aS51cGRhdGVTY2VuYXJpb1RhYnModGhpcy5zY2VuYXJpb0luZGV4LCB0aGlzLnNhdmUpO1xuICAgIHRoaXMudWkuc3luY1NjZW5hcmlvQ29udHJvbHMoXG4gICAgICBzYyxcbiAgICAgIHRoaXMuYWN0aXZlVG9vbCxcbiAgICAgIHRoaXMuYW5jaG9yQW5nbGUsXG4gICAgICB0aGlzLmZsb29kU3VyZ2VFbmFibGVkLFxuICAgICAgdGhpcy5zdHJhdGVneVxuICAgICk7XG4gICAgdGhpcy5yZWNhbGN1bGF0ZSgpO1xuXG4gICAgLy8gTGF1bmNoIGludGVyYWN0aXZlIHR1dG9yaWFsIG9uIGZpcnN0IHZpc2l0IHRvIFNjZW5hcmlvIDFcbiAgICBpZiAoc2FmZUluZGV4ID09PSAwICYmICF0aGlzLnNhdmUudHV0b3JpYWxDb21wbGV0ZWQgJiYgZnJvbVN0YXJ0KSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcbiAgICAgIHRoaXMudWkudXBkYXRlVHV0b3JpYWwoVFVUT1JJQUxfU1RFUFNbMF0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLnVpLnVwZGF0ZVR1dG9yaWFsKG51bGwpO1xuICAgICAgLy8gQXV0b21hdGljYWxseSBzaG93IG5ldyBjb25jZXB0IHdpemFyZCB3aGVuIGVudGVyaW5nIGEgbmV3IHNjZW5hcmlvIGNvbmNlcHRcbiAgICAgIHRoaXMubWF5YmVUcmlnZ2VyQ29uY2VwdChzYy5pbnRyb0NvbmNlcHQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbWF5YmVUcmlnZ2VyQ29uY2VwdChpZDogQ29uY2VwdElkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2F2ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoaWQpKSByZXR1cm47XG4gICAgdGhpcy5zYXZlLnNlZW5Db25jZXB0cy5wdXNoKGlkKTtcbiAgICB2b2lkIHNhdmVTdGF0ZSgnc2Fqb19icmlkZ2Vfc2F2ZV92MScsIHRoaXMuc2F2ZSk7XG4gICAgdGhpcy51aS5zaG93Q29uY2VwdChpZCk7XG4gIH1cblxuICBwcml2YXRlIHNlbGVjdFRvb2wodG9vbDogVG9vbFR5cGUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3VycmVudFNjZW5hcmlvLnVubG9ja2VkVG9vbHMuaW5jbHVkZXModG9vbCkpIHJldHVybjtcbiAgICB0aGlzLmFjdGl2ZVRvb2wgPSB0b29sO1xuICAgIHRoaXMudWkuc3luY1NjZW5hcmlvQ29udHJvbHMoXG4gICAgICB0aGlzLmN1cnJlbnRTY2VuYXJpbyxcbiAgICAgIHRoaXMuYWN0aXZlVG9vbCxcbiAgICAgIHRoaXMuYW5jaG9yQW5nbGUsXG4gICAgICB0aGlzLmZsb29kU3VyZ2VFbmFibGVkLFxuICAgICAgdGhpcy5zdHJhdGVneVxuICAgICk7XG4gICAgaWYgKHRvb2wgPT09ICdjYWJsZScpIHtcbiAgICAgIHRoaXMubWF5YmVUcmlnZ2VyQ29uY2VwdCgnYW5jaG9yX2RyaWZ0Jyk7XG4gICAgfSBlbHNlIGlmICh0b29sID09PSAncHJlZmFiJykge1xuICAgICAgdGhpcy5tYXliZVRyaWdnZXJDb25jZXB0KCdwcmVmYWJfZm9yZCcpO1xuICAgIH1cbiAgICB0aGlzLmNoZWNrVHV0b3JpYWxQcm9ncmVzcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRBbmNob3JBbmdsZShhbmdsZTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hbmNob3JBbmdsZSA9IE1hdGgubWF4KDE1LCBNYXRoLm1pbig3NSwgYW5nbGUpKTtcbiAgICAvLyBVcGRhdGUgYWxsIGV4aXN0aW5nIGNhYmxlcyBzbyBzdHVkZW50cyBzZWUgbGl2ZSBnZW9tZXRyeSByZXNwb25zZSBpbW1lZGlhdGVseSFcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5waWVjZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChwLmhhc0NhYmxlKSB7XG4gICAgICAgIHAuY2FibGVBbmdsZSA9IHRoaXMuYW5jaG9yQW5nbGU7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucmVjYWxjdWxhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgdG9nZ2xlRmxvb2RTdXJnZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3VycmVudFNjZW5hcmlvLnN1cHBvcnRzRmxvb2RTdXJnZSkgcmV0dXJuO1xuICAgIHRoaXMuZmxvb2RTdXJnZUVuYWJsZWQgPSAhdGhpcy5mbG9vZFN1cmdlRW5hYmxlZDtcbiAgICBpZiAodGhpcy5mbG9vZFN1cmdlRW5hYmxlZCkge1xuICAgICAgdGhpcy5wbGF5U2Z4KCdzcGxhc2gnKTtcbiAgICAgIHRoaXMubWF5YmVUcmlnZ2VyQ29uY2VwdCgnZmxvb2Rfc3VyZ2UnKTtcbiAgICB9XG4gICAgdGhpcy51aS5zeW5jU2NlbmFyaW9Db250cm9scyhcbiAgICAgIHRoaXMuY3VycmVudFNjZW5hcmlvLFxuICAgICAgdGhpcy5hY3RpdmVUb29sLFxuICAgICAgdGhpcy5hbmNob3JBbmdsZSxcbiAgICAgIHRoaXMuZmxvb2RTdXJnZUVuYWJsZWQsXG4gICAgICB0aGlzLnN0cmF0ZWd5XG4gICAgKTtcbiAgICB0aGlzLnJlY2FsY3VsYXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHNldFN0cmF0ZWd5KHN0cmF0ZWd5OiBDcm9zc2luZ1N0cmF0ZWd5KTogdm9pZCB7XG4gICAgdGhpcy5zdHJhdGVneSA9IHN0cmF0ZWd5O1xuICAgIHRoaXMudWkuc3luY1NjZW5hcmlvQ29udHJvbHMoXG4gICAgICB0aGlzLmN1cnJlbnRTY2VuYXJpbyxcbiAgICAgIHRoaXMuYWN0aXZlVG9vbCxcbiAgICAgIHRoaXMuYW5jaG9yQW5nbGUsXG4gICAgICB0aGlzLmZsb29kU3VyZ2VFbmFibGVkLFxuICAgICAgdGhpcy5zdHJhdGVneVxuICAgICk7XG4gICAgdGhpcy5yZWNhbGN1bGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckJyaWRnZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdHJlc3NUZXN0LmFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMucGllY2VzLmNsZWFyKCk7XG4gICAgdGhpcy5zdHJlc3NUZXN0ID0gdGhpcy5jcmVhdGVJZGxlU3RyZXNzVGVzdCgpO1xuICAgIHRoaXMucGxheVNmeCgncmVtb3ZlJyk7XG4gICAgdGhpcy5yZWNhbGN1bGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zYXZlLnR1dG9yaWFsQ29tcGxldGVkID0gdHJ1ZTtcbiAgICB2b2lkIHNhdmVTdGF0ZSgnc2Fqb19icmlkZ2Vfc2F2ZV92MScsIHRoaXMuc2F2ZSk7XG4gICAgdGhpcy51aS51cGRhdGVUdXRvcmlhbChudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tUdXRvcmlhbFByb2dyZXNzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuXG4gICAgbGV0IHBvbnRvb25Db3VudCA9IDA7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGllY2VzLnZhbHVlcygpKSB7XG4gICAgICBpZiAocC5oYXNQb250b29uKSBwb250b29uQ291bnQrKztcbiAgICB9XG5cbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDAgJiYgcG9udG9vbkNvdW50ID49IDEpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxICYmIHBvbnRvb25Db3VudCA+PSAyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgICB0aGlzLmFjdGl2ZVRvb2wgPSAndHJ1c3MnO1xuICAgICAgdGhpcy51aS5zeW5jU2NlbmFyaW9Db250cm9scyhcbiAgICAgICAgdGhpcy5jdXJyZW50U2NlbmFyaW8sXG4gICAgICAgIHRoaXMuYWN0aXZlVG9vbCxcbiAgICAgICAgdGhpcy5hbmNob3JBbmdsZSxcbiAgICAgICAgdGhpcy5mbG9vZFN1cmdlRW5hYmxlZCxcbiAgICAgICAgdGhpcy5zdHJhdGVneVxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyICYmIHRoaXMubWV0cmljcy5jb25uZWN0ZWQpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICB9XG5cbiAgICB0aGlzLnVpLnVwZGF0ZVR1dG9yaWFsKFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwXSA/PyBudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlUb29sQXQoY29vcmQ6IEdyaWRDb29yZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RyZXNzVGVzdC5hY3RpdmUgfHwgdGhpcy51aS5pc0FueU1vZGFsT3BlbigpKSByZXR1cm47XG4gICAgY29uc3Qgc2MgPSB0aGlzLmN1cnJlbnRTY2VuYXJpbztcbiAgICBjb25zdCBjZWxsID0gZ2V0Q2VsbChzYywgY29vcmQuYywgY29vcmQucik7XG4gICAgaWYgKCFjZWxsKSByZXR1cm47XG5cbiAgICBjb25zdCBpc1dhdGVyID0gY2VsbC50ZXJyYWluICE9PSAnYmFua193ZXN0JyAmJiBjZWxsLnRlcnJhaW4gIT09ICdiYW5rX2Vhc3QnO1xuICAgIGNvbnN0IGtleSA9IGNvb3JkS2V5KGNvb3JkLmMsIGNvb3JkLnIpO1xuICAgIGNvbnN0IGV4aXN0aW5nID0gdGhpcy5waWVjZXMuZ2V0KGtleSk7XG5cbiAgICBpZiAodGhpcy5hY3RpdmVUb29sID09PSAnZXJhc2UnKSB7XG4gICAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgICAgdGhpcy5waWVjZXMuZGVsZXRlKGtleSk7XG4gICAgICAgIHRoaXMucGxheVNmeCgncmVtb3ZlJyk7XG4gICAgICAgIHRoaXMucmVjYWxjdWxhdGUoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIWlzV2F0ZXIpIHJldHVybjtcblxuICAgIGlmICh0aGlzLmFjdGl2ZVRvb2wgPT09ICdwb250b29uJykge1xuICAgICAgY29uc3QgcGllY2U6IEJyaWRnZVBpZWNlID0gZXhpc3RpbmcgPz8ge1xuICAgICAgICBjOiBjb29yZC5jLFxuICAgICAgICByOiBjb29yZC5yLFxuICAgICAgICBoYXNQb250b29uOiBmYWxzZSxcbiAgICAgICAgc3BhblR5cGU6ICdub25lJyxcbiAgICAgICAgaGFzQ2FibGU6IGZhbHNlLFxuICAgICAgICBjYWJsZUFuZ2xlOiB0aGlzLmFuY2hvckFuZ2xlLFxuICAgICAgfTtcbiAgICAgIGlmICghcGllY2UuaGFzUG9udG9vbikge1xuICAgICAgICBwaWVjZS5oYXNQb250b29uID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5waWVjZXMuc2V0KGtleSwgcGllY2UpO1xuICAgICAgICB0aGlzLnBsYXlTZngoJ3BsYWNlJyk7XG4gICAgICAgIHRoaXMucmVjYWxjdWxhdGUoKTtcbiAgICAgICAgdGhpcy5jaGVja1R1dG9yaWFsUHJvZ3Jlc3MoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5hY3RpdmVUb29sID09PSAndHJ1c3MnIHx8IHRoaXMuYWN0aXZlVG9vbCA9PT0gJ3ByZWZhYicpIHtcbiAgICAgIGNvbnN0IHBpZWNlOiBCcmlkZ2VQaWVjZSA9IGV4aXN0aW5nID8/IHtcbiAgICAgICAgYzogY29vcmQuYyxcbiAgICAgICAgcjogY29vcmQucixcbiAgICAgICAgaGFzUG9udG9vbjogZmFsc2UsXG4gICAgICAgIHNwYW5UeXBlOiAnbm9uZScsXG4gICAgICAgIGhhc0NhYmxlOiBmYWxzZSxcbiAgICAgICAgY2FibGVBbmdsZTogdGhpcy5hbmNob3JBbmdsZSxcbiAgICAgIH07XG4gICAgICBpZiAocGllY2Uuc3BhblR5cGUgIT09IHRoaXMuYWN0aXZlVG9vbCkge1xuICAgICAgICBwaWVjZS5zcGFuVHlwZSA9IHRoaXMuYWN0aXZlVG9vbDtcbiAgICAgICAgdGhpcy5waWVjZXMuc2V0KGtleSwgcGllY2UpO1xuICAgICAgICB0aGlzLnBsYXlTZngoJ3BsYWNlJyk7XG4gICAgICAgIHRoaXMucmVjYWxjdWxhdGUoKTtcbiAgICAgICAgdGhpcy5jaGVja1R1dG9yaWFsUHJvZ3Jlc3MoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5hY3RpdmVUb29sID09PSAnY2FibGUnKSB7XG4gICAgICBpZiAoZXhpc3RpbmcgJiYgZXhpc3RpbmcuaGFzUG9udG9vbikge1xuICAgICAgICBleGlzdGluZy5oYXNDYWJsZSA9ICFleGlzdGluZy5oYXNDYWJsZSB8fCBleGlzdGluZy5jYWJsZUFuZ2xlICE9PSB0aGlzLmFuY2hvckFuZ2xlO1xuICAgICAgICBleGlzdGluZy5jYWJsZUFuZ2xlID0gdGhpcy5hbmNob3JBbmdsZTtcbiAgICAgICAgdGhpcy5wbGF5U2Z4KCdjYWJsZScpO1xuICAgICAgICB0aGlzLnJlY2FsY3VsYXRlKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJ1blN0cmVzc1Rlc3QoKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgIGlmICh0aGlzLnN0cmVzc1Rlc3QuYWN0aXZlKSByZXR1cm47XG5cbiAgICBjb25zdCBzYyA9IHRoaXMuY3VycmVudFNjZW5hcmlvO1xuICAgIGNvbnN0IHBhdGggPSBmaW5kQnJpZGdlUGF0aChzYywgdGhpcy5waWVjZXMpO1xuICAgIHRoaXMucmVjYWxjdWxhdGUoKTtcblxuICAgIGlmICghcGF0aCkge1xuICAgICAgdGhpcy5wbGF5U2Z4KCdmYWlsJyk7XG4gICAgICB0aGlzLnVpLnNob3dSZXN1bHQoe1xuICAgICAgICBwYXNzZWQ6IGZhbHNlLFxuICAgICAgICBzdGFyczogMCxcbiAgICAgICAgZGlhZ25vc2lzOlxuICAgICAgICAgICdZb3VyIGJyaWRnZSBkb2VzIG5vdCByZWFjaCBmcm9tIHRoZSBXZXN0IEJhbmsgKFcpIHRvIHRoZSBFYXN0IEJhbmsgKEUpIHlldCEgUGxhY2UgY29udGludW91cyBUcnVzcyBvciBQcmVmYWIgU3BhbnMgYmV0d2VlbiBib3RoIGFidXRtZW50cy4nLFxuICAgICAgICBzY2VuYXJpbzogc2MsXG4gICAgICAgIHNjZW5hcmlvSW5kZXg6IHRoaXMuc2NlbmFyaW9JbmRleCxcbiAgICAgICAgbWV0cmljczogdGhpcy5tZXRyaWNzLFxuICAgICAgICBzdHJhdGVneTogdGhpcy5zdHJhdGVneSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAzKSB7XG4gICAgICB0aGlzLmZpbmlzaFR1dG9yaWFsKCk7XG4gICAgfVxuXG4gICAgLy8gQnVpbGQgY29udm95IHVuaXRzIChzdXBwbHkgd2Fnb25zIG9uIG1haW4gYnJpZGdlICsgZmxhbmstZm9yZCBzY291dHMgaW4gU2NlbmFyaW8gMylcbiAgICBjb25zdCBjb252b3lzOiBDb252b3lVbml0W10gPSBbXG4gICAgICB7XG4gICAgICAgIGlkOiAxLFxuICAgICAgICBraW5kOiAnd2Fnb24nLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgc3BlZWQ6IDAuMjUsXG4gICAgICAgIHdlaWdodFRvbnM6IE1hdGgucm91bmQodGhpcy5tZXRyaWNzLnJlcXVpcmVkTG9hZFRvbnMgKiAwLjUpLFxuICAgICAgICBwYXRoLFxuICAgICAgICB4OiBwYXRoWzBdLmMsXG4gICAgICAgIHk6IHBhdGhbMF0ucixcbiAgICAgICAgYW5nbGU6IDAsXG4gICAgICAgIHN0YWxsZWQ6IGZhbHNlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6IDIsXG4gICAgICAgIGtpbmQ6ICd3YWdvbicsXG4gICAgICAgIHByb2dyZXNzOiAtMC4yMixcbiAgICAgICAgc3BlZWQ6IDAuMjUsXG4gICAgICAgIHdlaWdodFRvbnM6IE1hdGgucm91bmQodGhpcy5tZXRyaWNzLnJlcXVpcmVkTG9hZFRvbnMpLFxuICAgICAgICBwYXRoLFxuICAgICAgICB4OiBwYXRoWzBdLmMsXG4gICAgICAgIHk6IHBhdGhbMF0ucixcbiAgICAgICAgYW5nbGU6IDAsXG4gICAgICAgIHN0YWxsZWQ6IGZhbHNlLFxuICAgICAgfSxcbiAgICBdO1xuXG4gICAgaWYgKHNjLnN1cHBvcnRzU3RyYXRlZ3kgJiYgdGhpcy5zdHJhdGVneSA9PT0gJ3NwbGl0X2ZvcmQnICYmIHNjLmZvcmRQYXRoKSB7XG4gICAgICBjb252b3lzLnB1c2goe1xuICAgICAgICBpZDogMyxcbiAgICAgICAga2luZDogJ3Njb3V0JyxcbiAgICAgICAgcHJvZ3Jlc3M6IC0wLjA1LFxuICAgICAgICBzcGVlZDogMC4zLFxuICAgICAgICB3ZWlnaHRUb25zOiAzLFxuICAgICAgICBwYXRoOiBzYy5mb3JkUGF0aCxcbiAgICAgICAgeDogc2MuZm9yZFBhdGhbMF0uYyxcbiAgICAgICAgeTogc2MuZm9yZFBhdGhbMF0ucixcbiAgICAgICAgYW5nbGU6IDAsXG4gICAgICAgIHN0YWxsZWQ6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgZmxvb2RBY3RpdmUgPSBzYy5zdXBwb3J0c0Zsb29kU3VyZ2UgJiYgdGhpcy5mbG9vZFN1cmdlRW5hYmxlZDtcbiAgICBpZiAoZmxvb2RBY3RpdmUpIHtcbiAgICAgIHRoaXMucGxheVNmeCgnc3BsYXNoJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGxheVNmeCgnY3JlYWsnKTtcbiAgICB9XG5cbiAgICB0aGlzLnN0cmVzc1Rlc3QgPSB7XG4gICAgICBhY3RpdmU6IHRydWUsXG4gICAgICBlbGFwc2VkOiAwLFxuICAgICAgZHVyYXRpb246IDQuMCxcbiAgICAgIGZsb29kQWN0aXZlLFxuICAgICAgZmxvb2RXYXZlUHJvZ3Jlc3M6IDAsXG4gICAgICBjb252b3lzLFxuICAgICAgZmluaXNoZWQ6IGZhbHNlLFxuICAgICAgcGFzc2VkOiB0aGlzLm1ldHJpY3MucGFzc2VkLFxuICAgICAgZmFpbHVyZU1lc3NhZ2U6IHRoaXMubWV0cmljcy5zdW1tYXJ5RGlhZ25vc2lzLFxuICAgICAgZmFpbGVkQ29vcmQ6XG4gICAgICAgICF0aGlzLm1ldHJpY3MucGFzc2VkICYmIHRoaXMubWV0cmljcy53ZWFrZXN0RWxlbWVudFxuICAgICAgICAgID8geyBjOiB0aGlzLm1ldHJpY3Mud2Vha2VzdEVsZW1lbnQuYywgcjogdGhpcy5tZXRyaWNzLndlYWtlc3RFbGVtZW50LnIgfVxuICAgICAgICAgIDogbnVsbCxcbiAgICAgIHN0YXJzOiB0aGlzLmNvbXB1dGVTdGFycyh0aGlzLm1ldHJpY3MpLFxuICAgIH07XG4gICAgdGhpcy51aS51cGRhdGVNZXRyaWNzKHRoaXMubWV0cmljcywgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVTdGFycyhtZXRyaWNzOiBCcmlkZ2VNZXRyaWNzKTogbnVtYmVyIHtcbiAgICBpZiAoIW1ldHJpY3MucGFzc2VkKSByZXR1cm4gMDtcbiAgICBsZXQgc3RhcnMgPSAxO1xuICAgIGlmIChtZXRyaWNzLnNhZmV0eUZhY3RvciA+PSBtZXRyaWNzLnJlcXVpcmVkU2FmZXR5RmFjdG9yICsgMC4xNSkgc3RhcnMrKztcbiAgICBpZiAobWV0cmljcy5idWRnZXRVc2VkIDw9IG1ldHJpY3MuYnVkZ2V0TGltaXQgKiAwLjg4KSBzdGFycysrO1xuICAgIHJldHVybiBNYXRoLm1pbigzLCBzdGFycyk7XG4gIH1cblxuICAvKiogSGVscGVyIGZvciBkZXRlcm1pbmlzdGljIHZlcmlmaWNhdGlvbiAvIHF1aWNrIHRlc3RpbmcgdmlhIHdpbmRvdy5nYW1lICovXG4gIHB1YmxpYyBhdXRvQnVpbGRTb2x1dGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBzYyA9IHRoaXMuY3VycmVudFNjZW5hcmlvO1xuICAgIHRoaXMucGllY2VzLmNsZWFyKCk7XG4gICAgY29uc3QgciA9IHNjLndlc3RBYnV0bWVudC5yO1xuICAgIGNvbnN0IHN0YXJ0QyA9IHNjLndlc3RBYnV0bWVudC5jICsgMTtcbiAgICBjb25zdCBlbmRDID0gc2MuZWFzdEFidXRtZW50LmMgLSAxO1xuICAgIGNvbnN0IHVzZVByZWZhYiA9IHNjLnVubG9ja2VkVG9vbHMuaW5jbHVkZXMoJ3ByZWZhYicpO1xuICAgIGNvbnN0IHVzZUNhYmxlID0gc2MudW5sb2NrZWRUb29scy5pbmNsdWRlcygnY2FibGUnKTtcblxuICAgIGZvciAobGV0IGMgPSBzdGFydEM7IGMgPD0gZW5kQzsgYysrKSB7XG4gICAgICBjb25zdCBjZWxsID0gZ2V0Q2VsbChzYywgYywgcik7XG4gICAgICBjb25zdCBpc1JvY2sgPSBjZWxsPy50ZXJyYWluID09PSAncm9jayc7XG4gICAgICBjb25zdCBoYXNQb250b29uID0gaXNSb2NrIHx8ICghdXNlUHJlZmFiICYmIChjIC0gc3RhcnRDKSA9PT0gMiAmJiBlbmRDIC0gc3RhcnRDID49IDYpO1xuICAgICAgdGhpcy5waWVjZXMuc2V0KGNvb3JkS2V5KGMsIHIpLCB7XG4gICAgICAgIGMsXG4gICAgICAgIHIsXG4gICAgICAgIGhhc1BvbnRvb24sXG4gICAgICAgIHNwYW5UeXBlOiB1c2VQcmVmYWIgPyAncHJlZmFiJyA6ICd0cnVzcycsXG4gICAgICAgIGhhc0NhYmxlOiB1c2VDYWJsZSAmJiBoYXNQb250b29uLFxuICAgICAgICBjYWJsZUFuZ2xlOiA0NSxcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLnJlY2FsY3VsYXRlKCk7XG4gICAgdGhpcy5jaGVja1R1dG9yaWFsUHJvZ3Jlc3MoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjYWxjdWxhdGUoYWN0aXZlV2Fnb25DZWxscz86IFNldDxzdHJpbmc+KTogdm9pZCB7XG4gICAgdGhpcy5tZXRyaWNzID0gZXZhbHVhdGVCcmlkZ2UoXG4gICAgICB0aGlzLmN1cnJlbnRTY2VuYXJpbyxcbiAgICAgIHRoaXMucGllY2VzLFxuICAgICAgdGhpcy5mbG9vZFN1cmdlRW5hYmxlZCxcbiAgICAgIHRoaXMuc3RyYXRlZ3ksXG4gICAgICBhY3RpdmVXYWdvbkNlbGxzXG4gICAgKTtcbiAgICB0aGlzLnVpLnVwZGF0ZU1ldHJpY3ModGhpcy5tZXRyaWNzLCB0aGlzLnN0cmVzc1Rlc3QuYWN0aXZlKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0O1xuXG4gICAgaWYgKCF0aGlzLnN0cmVzc1Rlc3QuYWN0aXZlKSByZXR1cm47XG5cbiAgICB0aGlzLnN0cmVzc1Rlc3QuZWxhcHNlZCArPSBkdDtcbiAgICB0aGlzLnN0cmVzc1Rlc3QuZmxvb2RXYXZlUHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCB0aGlzLnN0cmVzc1Rlc3QuZWxhcHNlZCAvIDMuMik7XG5cbiAgICBjb25zdCBhY3RpdmVDZWxscyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGxldCBhbGxBcnJpdmVkID0gdHJ1ZTtcbiAgICBsZXQgaGl0RmFpbHVyZSA9IGZhbHNlO1xuXG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMuc3RyZXNzVGVzdC5jb252b3lzKSB7XG4gICAgICBpZiAoIXUuc3RhbGxlZCkge1xuICAgICAgICB1LnByb2dyZXNzICs9IHUuc3BlZWQgKiBkdDtcbiAgICAgIH1cblxuICAgICAgaWYgKHUucHJvZ3Jlc3MgPCAxKSB7XG4gICAgICAgIGFsbEFycml2ZWQgPSBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHUucHJvZ3Jlc3MpKTtcbiAgICAgIGNvbnN0IHNlZ0Zsb2F0ID0gY2xhbXBlZCAqICh1LnBhdGgubGVuZ3RoIC0gMSk7XG4gICAgICBjb25zdCBpZHggPSBNYXRoLm1pbih1LnBhdGgubGVuZ3RoIC0gMiwgTWF0aC5mbG9vcihzZWdGbG9hdCkpO1xuICAgICAgY29uc3QgZnJhYyA9IHNlZ0Zsb2F0IC0gaWR4O1xuICAgICAgY29uc3QgcDAgPSB1LnBhdGhbaWR4XTtcbiAgICAgIGNvbnN0IHAxID0gdS5wYXRoW2lkeCArIDFdO1xuXG4gICAgICB1LnggPSBwMC5jICsgKHAxLmMgLSBwMC5jKSAqIGZyYWM7XG4gICAgICB1LnkgPSBwMC5yICsgKHAxLnIgLSBwMC5yKSAqIGZyYWM7XG4gICAgICB1LmFuZ2xlID0gTWF0aC5hdGFuMihwMS5yIC0gcDAuciwgcDEuYyAtIHAwLmMpO1xuXG4gICAgICBpZiAodS5wcm9ncmVzcyA+IDAgJiYgdS5wcm9ncmVzcyA8IDEgJiYgdS5raW5kID09PSAnd2Fnb24nKSB7XG4gICAgICAgIGFjdGl2ZUNlbGxzLmFkZChjb29yZEtleShNYXRoLnJvdW5kKHUueCksIE1hdGgucm91bmQodS55KSkpO1xuXG4gICAgICAgIC8vIEZhaWwgZHJhbWF0aWNhbGx5IHdoZW4gbGVhZCB3YWdvbiByZWFjaGVzIHdlYWsgcG9pbnQgb24gZmFpbGluZyBkZXNpZ25cbiAgICAgICAgaWYgKFxuICAgICAgICAgICF0aGlzLnN0cmVzc1Rlc3QucGFzc2VkICYmXG4gICAgICAgICAgdGhpcy5zdHJlc3NUZXN0LmZhaWxlZENvb3JkICYmXG4gICAgICAgICAgTWF0aC5hYnModS54IC0gdGhpcy5zdHJlc3NUZXN0LmZhaWxlZENvb3JkLmMpIDwgMC40NSAmJlxuICAgICAgICAgIE1hdGguYWJzKHUueSAtIHRoaXMuc3RyZXNzVGVzdC5mYWlsZWRDb29yZC5yKSA8IDAuNDVcbiAgICAgICAgKSB7XG4gICAgICAgICAgdS5zdGFsbGVkID0gdHJ1ZTtcbiAgICAgICAgICBoaXRGYWlsdXJlID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjYWxjdWxhdGUoYWN0aXZlQ2VsbHMpO1xuXG4gICAgaWYgKGhpdEZhaWx1cmUgfHwgKCF0aGlzLnN0cmVzc1Rlc3QucGFzc2VkICYmIHRoaXMuc3RyZXNzVGVzdC5lbGFwc2VkID49IDIuMikpIHtcbiAgICAgIHRoaXMuZmluaXNoU3RyZXNzVGVzdChmYWxzZSk7XG4gICAgfSBlbHNlIGlmIChhbGxBcnJpdmVkIHx8IHRoaXMuc3RyZXNzVGVzdC5lbGFwc2VkID49IHRoaXMuc3RyZXNzVGVzdC5kdXJhdGlvbikge1xuICAgICAgdGhpcy5maW5pc2hTdHJlc3NUZXN0KHRoaXMuc3RyZXNzVGVzdC5wYXNzZWQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoU3RyZXNzVGVzdChwYXNzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0cmVzc1Rlc3QuYWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zdHJlc3NUZXN0LmZpbmlzaGVkID0gdHJ1ZTtcbiAgICB0aGlzLnN0cmVzc1Rlc3QucGFzc2VkID0gcGFzc2VkO1xuICAgIHRoaXMucmVjYWxjdWxhdGUoKTtcblxuICAgIGNvbnN0IHNjID0gdGhpcy5jdXJyZW50U2NlbmFyaW87XG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgdGhpcy5wbGF5U2Z4KCdwYXNzJyk7XG4gICAgICBjb25zdCBzdGFycyA9IHRoaXMuc3RyZXNzVGVzdC5zdGFycztcbiAgICAgIGlmICghdGhpcy5zYXZlLmNvbXBsZXRlZFNjZW5hcmlvcy5pbmNsdWRlcyhzYy5pZCkpIHtcbiAgICAgICAgdGhpcy5zYXZlLmNvbXBsZXRlZFNjZW5hcmlvcy5wdXNoKHNjLmlkKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2F2ZS5iZXN0U3RhcnNbc2MuaWRdID0gTWF0aC5tYXgodGhpcy5zYXZlLmJlc3RTdGFyc1tzYy5pZF0gPz8gMCwgc3RhcnMpO1xuICAgICAgY29uc3Qgc2NlbmFyaW9Qb2ludHMgPSBzdGFycyAqIDEwMCArIE1hdGgucm91bmQodGhpcy5tZXRyaWNzLnNhZmV0eUZhY3RvciAqIDUwKTtcbiAgICAgIHRoaXMuc2NvcmUgPSBNYXRoLm1heCh0aGlzLnNjb3JlLCBzY2VuYXJpb1BvaW50cyAqIHRoaXMuc2F2ZS5jb21wbGV0ZWRTY2VuYXJpb3MubGVuZ3RoKTtcbiAgICAgIHRoaXMuc2F2ZS5oaWdoU2NvcmUgPSBNYXRoLm1heCh0aGlzLnNhdmUuaGlnaFNjb3JlLCB0aGlzLnNjb3JlKTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKCdzYWpvX2JyaWRnZV9zYXZlX3YxJywgdGhpcy5zYXZlKTtcbiAgICAgIHRoaXMudWkudXBkYXRlU2NlbmFyaW9UYWJzKHRoaXMuc2NlbmFyaW9JbmRleCwgdGhpcy5zYXZlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wbGF5U2Z4KCdmYWlsJyk7XG4gICAgfVxuXG4gICAgdGhpcy51aS5zaG93UmVzdWx0KHtcbiAgICAgIHBhc3NlZCxcbiAgICAgIHN0YXJzOiB0aGlzLnN0cmVzc1Rlc3Quc3RhcnMsXG4gICAgICBkaWFnbm9zaXM6IHRoaXMuc3RyZXNzVGVzdC5mYWlsdXJlTWVzc2FnZSxcbiAgICAgIHNjZW5hcmlvOiBzYyxcbiAgICAgIHNjZW5hcmlvSW5kZXg6IHRoaXMuc2NlbmFyaW9JbmRleCxcbiAgICAgIG1ldHJpY3M6IHRoaXMubWV0cmljcyxcbiAgICAgIHN0cmF0ZWd5OiB0aGlzLnN0cmF0ZWd5LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJGcmFtZSgpOiB2b2lkIHtcbiAgICBjb25zdCBoaWdobGlnaHRDZWxscyA9XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlICYmIFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwXVxuICAgICAgICA/IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwXS5oaWdobGlnaHRDZWxsc1xuICAgICAgICA6IHVuZGVmaW5lZDtcblxuICAgIHRoaXMucmVuZGVyZXIucmVuZGVyKHtcbiAgICAgIHRpbWU6IHRoaXMuc2ltVGltZSxcbiAgICAgIHNjZW5hcmlvOiB0aGlzLmN1cnJlbnRTY2VuYXJpbyxcbiAgICAgIHBpZWNlczogdGhpcy5waWVjZXMsXG4gICAgICBtZXRyaWNzOiB0aGlzLm1ldHJpY3MsXG4gICAgICBob3ZlckNlbGw6IHRoaXMuaG92ZXJDZWxsLFxuICAgICAgYWN0aXZlVG9vbDogdGhpcy5hY3RpdmVUb29sLFxuICAgICAgYW5jaG9yQW5nbGU6IHRoaXMuYW5jaG9yQW5nbGUsXG4gICAgICBmbG9vZFN1cmdlOiB0aGlzLmZsb29kU3VyZ2VFbmFibGVkLFxuICAgICAgc3RyYXRlZ3k6IHRoaXMuc3RyYXRlZ3ksXG4gICAgICBzdHJlc3NUZXN0OiB0aGlzLnN0cmVzc1Rlc3QsXG4gICAgICBoaWdobGlnaHRDZWxscyxcbiAgICAgIGlzVGl0bGVTY3JlZW46IHRoaXMuc2NyZWVuID09PSAndGl0bGUnLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsb29wKG5vd01zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAsIChub3dNcyAtIHRoaXMubGFzdEZyYW1lTXMpIC8gMTAwMCkpO1xuICAgIHRoaXMubGFzdEZyYW1lTXMgPSBub3dNcztcblxuICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgIHRoaXMudXBkYXRlU2ltdWxhdGlvbihkdCk7XG4gICAgfVxuICAgIHRoaXMucmVuZGVyRnJhbWUoKTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKG5leHQpID0+IHRoaXMubG9vcChuZXh0KSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlcmVyLnJlc2l6ZSh3aW5kb3cuaW5uZXJXaWR0aCwgd2luZG93LmlubmVySGVpZ2h0LCB0aGlzLmN1cnJlbnRTY2VuYXJpbyk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRJbnB1dCgpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4gdGhpcy5oYW5kbGVSZXNpemUoKSk7XG5cbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy5pc1BvaW50ZXJEb3duID0gdHJ1ZTtcbiAgICAgIGNvbnN0IGNvb3JkID0gdGhpcy5yZW5kZXJlci5zY3JlZW5Ub0dyaWQoZS5jbGllbnRYLCBlLmNsaWVudFksIHRoaXMuY3VycmVudFNjZW5hcmlvKTtcbiAgICAgIHRoaXMuaG92ZXJDZWxsID0gY29vcmQ7XG4gICAgICBpZiAoY29vcmQpIHtcbiAgICAgICAgdGhpcy5sYXN0UGFpbnRlZEtleSA9IGNvb3JkS2V5KGNvb3JkLmMsIGNvb3JkLnIpO1xuICAgICAgICB0aGlzLmFwcGx5VG9vbEF0KGNvb3JkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IGNvb3JkID0gdGhpcy5yZW5kZXJlci5zY3JlZW5Ub0dyaWQoZS5jbGllbnRYLCBlLmNsaWVudFksIHRoaXMuY3VycmVudFNjZW5hcmlvKTtcbiAgICAgIHRoaXMuaG92ZXJDZWxsID0gY29vcmQ7XG4gICAgICBpZiAodGhpcy5pc1BvaW50ZXJEb3duICYmIGNvb3JkICYmIHRoaXMuYWN0aXZlVG9vbCAhPT0gJ2NhYmxlJykge1xuICAgICAgICBjb25zdCBrZXkgPSBjb29yZEtleShjb29yZC5jLCBjb29yZC5yKTtcbiAgICAgICAgaWYgKGtleSAhPT0gdGhpcy5sYXN0UGFpbnRlZEtleSkge1xuICAgICAgICAgIHRoaXMubGFzdFBhaW50ZWRLZXkgPSBrZXk7XG4gICAgICAgICAgdGhpcy5hcHBseVRvb2xBdChjb29yZCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IGVuZERyYWcgPSAoKSA9PiB7XG4gICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICAgIHRoaXMubGFzdFBhaW50ZWRLZXkgPSAnJztcbiAgICB9O1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCBlbmREcmFnKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsIGVuZERyYWcpO1xuXG4gICAgLy8gS2V5Ym9hcmQgZHJhZnRpbmcgY3Vyc29yICYgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGFjY2Vzc2liaWxpdHlcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy51aS5pc0FueU1vZGFsT3BlbigpKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IHNjID0gdGhpcy5jdXJyZW50U2NlbmFyaW87XG4gICAgICBpZiAoIXRoaXMuaG92ZXJDZWxsKSB7XG4gICAgICAgIHRoaXMuaG92ZXJDZWxsID0geyBjOiBzYy53ZXN0QWJ1dG1lbnQuYyArIDEsIHI6IHNjLndlc3RBYnV0bWVudC5yIH07XG4gICAgICB9XG5cbiAgICAgIGlmIChlLmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUua2V5ID09PSAnZCcgfHwgZS5rZXkgPT09ICdEJykge1xuICAgICAgICB0aGlzLmhvdmVyQ2VsbCA9IHsgYzogTWF0aC5taW4oc2MuY29scyAtIDEsIHRoaXMuaG92ZXJDZWxsLmMgKyAxKSwgcjogdGhpcy5ob3ZlckNlbGwuciB9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZS5rZXkgPT09ICdBcnJvd0xlZnQnIHx8IGUua2V5ID09PSAnYScgfHwgZS5rZXkgPT09ICdBJykge1xuICAgICAgICB0aGlzLmhvdmVyQ2VsbCA9IHsgYzogTWF0aC5tYXgoMCwgdGhpcy5ob3ZlckNlbGwuYyAtIDEpLCByOiB0aGlzLmhvdmVyQ2VsbC5yIH07XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChlLmtleSA9PT0gJ0Fycm93RG93bicgfHwgZS5rZXkgPT09ICdzJyB8fCBlLmtleSA9PT0gJ1MnKSB7XG4gICAgICAgIHRoaXMuaG92ZXJDZWxsID0geyBjOiB0aGlzLmhvdmVyQ2VsbC5jLCByOiBNYXRoLm1pbihzYy5yb3dzIC0gMSwgdGhpcy5ob3ZlckNlbGwuciArIDEpIH07XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChlLmtleSA9PT0gJ0Fycm93VXAnIHx8IGUua2V5ID09PSAndycgfHwgZS5rZXkgPT09ICdXJykge1xuICAgICAgICB0aGlzLmhvdmVyQ2VsbCA9IHsgYzogdGhpcy5ob3ZlckNlbGwuYywgcjogTWF0aC5tYXgoMCwgdGhpcy5ob3ZlckNlbGwuciAtIDEpIH07XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChlLmtleSA9PT0gJyAnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5hcHBseVRvb2xBdCh0aGlzLmhvdmVyQ2VsbCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKGUua2V5ID09PSAnMScpIHRoaXMuc2VsZWN0VG9vbCgncG9udG9vbicpO1xuICAgICAgaWYgKGUua2V5ID09PSAnMicpIHRoaXMuc2VsZWN0VG9vbCgndHJ1c3MnKTtcbiAgICAgIGlmIChlLmtleSA9PT0gJzMnKSB0aGlzLnNlbGVjdFRvb2woJ3ByZWZhYicpO1xuICAgICAgaWYgKGUua2V5ID09PSAnNCcpIHRoaXMuc2VsZWN0VG9vbCgnY2FibGUnKTtcbiAgICAgIGlmIChlLmtleSA9PT0gJzUnIHx8IGUua2V5ID09PSAnQmFja3NwYWNlJykgdGhpcy5zZWxlY3RUb29sKCdlcmFzZScpO1xuICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInICYmIHRoaXMubWV0cmljcy5jb25uZWN0ZWQpIHRoaXMucnVuU3RyZXNzVGVzdCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBleHBvc2VIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc2VsZiA9IHRoaXM7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBnZXQgc3RhdGUoKSB7XG4gICAgICAgIGNvbnN0IGN1cnNvciA9IHNlbGYuaG92ZXJDZWxsID8/IHNlbGYuY3VycmVudFNjZW5hcmlvLndlc3RBYnV0bWVudDtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBzY3JlZW46IHNlbGYuc2NyZWVuLFxuICAgICAgICAgIHNjb3JlOiBzZWxmLnNjb3JlLFxuICAgICAgICAgIGxpdmVzOiAzLFxuICAgICAgICAgIHNjZW5hcmlvSW5kZXg6IHNlbGYuc2NlbmFyaW9JbmRleCxcbiAgICAgICAgICB0dXRvcmlhbEFjdGl2ZTogc2VsZi50dXRvcmlhbEFjdGl2ZSxcbiAgICAgICAgICB0dXRvcmlhbFN0ZXA6IHNlbGYudHV0b3JpYWxTdGVwLFxuICAgICAgICAgIGFjdGl2ZVRvb2w6IHNlbGYuYWN0aXZlVG9vbCxcbiAgICAgICAgICB0ZXN0aW5nOiBzZWxmLnN0cmVzc1Rlc3QuYWN0aXZlLFxuICAgICAgICAgIGZsb29kU3VyZ2VFbmFibGVkOiBzZWxmLmZsb29kU3VyZ2VFbmFibGVkLFxuICAgICAgICAgIHN0cmF0ZWd5OiBzZWxmLnN0cmF0ZWd5LFxuICAgICAgICAgIGNvbm5lY3RlZDogc2VsZi5tZXRyaWNzLmNvbm5lY3RlZCxcbiAgICAgICAgICBzYWZldHlGYWN0b3I6IHNlbGYubWV0cmljcy5zYWZldHlGYWN0b3IsXG4gICAgICAgICAgYnVkZ2V0VXNlZDogc2VsZi5tZXRyaWNzLmJ1ZGdldFVzZWQsXG4gICAgICAgICAgcGxheWVyOiB7IHg6IGN1cnNvci5jLCB5OiBjdXJzb3IuciB9LFxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDE2KSk7XG4gICAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzZWxmLnVwZGF0ZVNpbXVsYXRpb24oZHQpO1xuICAgICAgICB9XG4gICAgICAgIHNlbGYucmVuZGVyRnJhbWUoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgc2VsZi5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZSgpIHtcbiAgICAgICAgc2VsZi5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWUoKSB7XG4gICAgICAgIHNlbGYuc3RhcnRHYW1lKCk7XG4gICAgICB9LFxuICAgICAgbG9hZFNjZW5hcmlvKGluZGV4OiBudW1iZXIpIHtcbiAgICAgICAgc2VsZi5sb2FkU2NlbmFyaW8oaW5kZXgpO1xuICAgICAgfSxcbiAgICAgIHJ1blN0cmVzc1Rlc3QoKSB7XG4gICAgICAgIHNlbGYucnVuU3RyZXNzVGVzdCgpO1xuICAgICAgfSxcbiAgICAgIGF1dG9CdWlsZFNvbHV0aW9uKCkge1xuICAgICAgICBzZWxmLmF1dG9CdWlsZFNvbHV0aW9uKCk7XG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cblxubmV3IFNham9CcmlkZ2VHYW1lKCk7XG4iXSwKICAibWFwcGluZ3MiOiAiOztBQTREQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFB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LFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLGNBQ0U7QUFBQSxNQUNGLFdBQ0U7QUFBQSxNQUNGLGtCQUNFO0FBQUEsSUFDSjtBQUFBLEVBQ0Y7OztBQ3pNQSxXQUFTLFVBQ1AsTUFDQSxNQUNBLFdBQ0EsV0FDQSxPQUNBLE9BQ0EsY0FDQSxjQUNBLGlCQUEyQixDQUFDLEdBQ2hCO0FBQ1osVUFBTSxVQUFVLElBQUksSUFBSSxNQUFNLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDO0FBQzFELFVBQU0sVUFBVSxJQUFJLElBQUksTUFBTSxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsTUFBTSxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQztBQUMxRCxVQUFNLFdBQVcsSUFBSSxJQUFJLGNBQWM7QUFDdkMsVUFBTSxDQUFDLE1BQU0sSUFBSSxJQUFJO0FBQ3JCLFVBQU0sUUFBUSxPQUFPLFFBQVE7QUFDN0IsVUFBTSxXQUFXLEtBQUssSUFBSSxJQUFJLE9BQU8sUUFBUSxDQUFDO0FBRTlDLFVBQU0sUUFBb0IsQ0FBQztBQUMzQixhQUFTLElBQUksR0FBRyxJQUFJLE1BQU0sS0FBSztBQUM3QixlQUFTLElBQUksR0FBRyxJQUFJLE1BQU0sS0FBSztBQUM3QixZQUFJLFVBQXVCO0FBQzNCLFlBQUksZUFBZTtBQUNuQixZQUFJLFFBQVE7QUFFWixZQUFJLElBQUksTUFBTTtBQUNaLG9CQUFVO0FBQUEsUUFDWixXQUFXLElBQUksTUFBTTtBQUNuQixvQkFBVTtBQUFBLFFBQ1osT0FBTztBQUNMLGdCQUFNLE1BQU0sR0FBRyxDQUFDLElBQUksQ0FBQztBQUNyQixnQkFBTSxjQUFjLEtBQUssSUFBSSxJQUFJLElBQUksSUFBSTtBQUV6QyxnQkFBTSxVQUFVLElBQU0sT0FBTyxjQUFjO0FBQzNDLGdCQUFNLFFBQVEsU0FBUyxJQUFJLENBQUMsSUFBSSxPQUFPO0FBRXZDLGNBQUksUUFBUSxJQUFJLEdBQUcsR0FBRztBQUNwQixzQkFBVTtBQUNWLG9CQUFRO0FBQ1IsMkJBQWUsUUFBUSxZQUFZLFVBQVUsTUFBTSxPQUFPLFFBQVEsQ0FBQyxDQUFDO0FBQUEsVUFDdEUsV0FBVyxRQUFRLElBQUksR0FBRyxHQUFHO0FBQzNCLHNCQUFVO0FBQ1Ysb0JBQVE7QUFDUiwyQkFBZSxRQUFRLFlBQVksTUFBTSxRQUFRLENBQUMsQ0FBQztBQUFBLFVBQ3JELE9BQU87QUFDTCxzQkFBVTtBQUNWLG9CQUFRLFFBQVEsTUFBTSxNQUFNLGFBQWEsUUFBUSxDQUFDLENBQUM7QUFDbkQsMkJBQWUsUUFBUSxZQUFZLFVBQVUsT0FBTyxRQUFRLENBQUMsQ0FBQztBQUFBLFVBQ2hFO0FBQUEsUUFDRjtBQUVBLGNBQU0sT0FBaUIsRUFBRSxHQUFHLEdBQUcsU0FBUyxjQUFjLE1BQU07QUFDNUQsWUFBSSxNQUFNLGFBQWEsS0FBSyxNQUFNLGFBQWEsR0FBRztBQUNoRCxlQUFLLGFBQWE7QUFBQSxRQUNwQixXQUFXLE1BQU0sYUFBYSxLQUFLLE1BQU0sYUFBYSxHQUFHO0FBQ3ZELGVBQUssYUFBYTtBQUFBLFFBQ3BCO0FBQ0EsY0FBTSxLQUFLLElBQUk7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLE1BQU0sWUFBOEI7QUFBQSxJQUN6QztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsV0FBVztBQUFBLE1BQ1gsVUFDRTtBQUFBLE1BQ0YsTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1Isa0JBQWtCO0FBQUEsTUFDbEIsYUFBYTtBQUFBLE1BQ2Isc0JBQXNCO0FBQUEsTUFDdEIsa0JBQWtCO0FBQUEsTUFDbEIsaUJBQWlCO0FBQUEsTUFDakIsb0JBQW9CO0FBQUEsTUFDcEIsa0JBQWtCO0FBQUEsTUFDbEIsZUFBZSxDQUFDLFdBQVcsU0FBUyxPQUFPO0FBQUEsTUFDM0MsY0FBYyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxNQUMzQixjQUFjLEVBQUUsR0FBRyxJQUFJLEdBQUcsRUFBRTtBQUFBLE1BQzVCLE9BQU87QUFBQSxRQUNMO0FBQUEsUUFDQTtBQUFBLFFBQ0EsQ0FBQyxHQUFHLENBQUM7QUFBQSxRQUNMO0FBQUEsUUFDQTtBQUFBLFVBQ0UsQ0FBQyxHQUFHLENBQUM7QUFBQSxVQUNMLENBQUMsR0FBRyxDQUFDO0FBQUEsUUFDUDtBQUFBLFFBQ0EsQ0FBQztBQUFBLFFBQ0QsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsSUFBSSxHQUFHLEVBQUU7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsZ0JBQ0U7QUFBQSxNQUNGLHFCQUNFO0FBQUEsTUFDRixjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxVQUNFO0FBQUEsTUFDRixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixrQkFBa0I7QUFBQSxNQUNsQixhQUFhO0FBQUEsTUFDYixzQkFBc0I7QUFBQSxNQUN0QixrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixvQkFBb0I7QUFBQSxNQUNwQixrQkFBa0I7QUFBQSxNQUNsQixlQUFlLENBQUMsV0FBVyxTQUFTLFNBQVMsT0FBTztBQUFBLE1BQ3BELGNBQWMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDM0IsY0FBYyxFQUFFLEdBQUcsSUFBSSxHQUFHLEVBQUU7QUFBQSxNQUM1QixPQUFPO0FBQUEsUUFDTDtBQUFBLFFBQ0E7QUFBQSxRQUNBLENBQUMsR0FBRyxDQUFDO0FBQUEsUUFDTDtBQUFBLFFBQ0E7QUFBQSxVQUNFLENBQUMsR0FBRyxDQUFDO0FBQUEsVUFDTCxDQUFDLEdBQUcsQ0FBQztBQUFBLFVBQ0wsQ0FBQyxHQUFHLENBQUM7QUFBQSxVQUNMLENBQUMsR0FBRyxDQUFDO0FBQUEsUUFDUDtBQUFBLFFBQ0EsQ0FBQztBQUFBLFFBQ0QsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsSUFBSSxHQUFHLEVBQUU7QUFBQSxRQUNkLENBQUMsR0FBRyxDQUFDO0FBQUEsTUFDUDtBQUFBLE1BQ0EsZ0JBQ0U7QUFBQSxNQUNGLHFCQUNFO0FBQUEsTUFDRixjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixXQUFXO0FBQUEsTUFDWCxVQUNFO0FBQUEsTUFDRixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixrQkFBa0I7QUFBQSxNQUNsQixhQUFhO0FBQUEsTUFDYixzQkFBc0I7QUFBQSxNQUN0QixrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixvQkFBb0I7QUFBQSxNQUNwQixrQkFBa0I7QUFBQSxNQUNsQixlQUFlLENBQUMsV0FBVyxTQUFTLFVBQVUsU0FBUyxPQUFPO0FBQUEsTUFDOUQsY0FBYyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxNQUMzQixjQUFjLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLE1BQzNCLE9BQU87QUFBQSxRQUNMO0FBQUEsUUFDQTtBQUFBLFFBQ0EsQ0FBQyxHQUFHLENBQUM7QUFBQSxRQUNMO0FBQUEsUUFDQTtBQUFBLFVBQ0UsQ0FBQyxHQUFHLENBQUM7QUFBQSxVQUNMLENBQUMsR0FBRyxDQUFDO0FBQUEsVUFDTCxDQUFDLEdBQUcsQ0FBQztBQUFBLFFBQ1A7QUFBQSxRQUNBO0FBQUEsVUFDRSxDQUFDLEdBQUcsQ0FBQztBQUFBLFVBQ0wsQ0FBQyxHQUFHLENBQUM7QUFBQSxVQUNMLENBQUMsR0FBRyxDQUFDO0FBQUEsVUFDTCxDQUFDLEdBQUcsQ0FBQztBQUFBLFVBQ0wsQ0FBQyxHQUFHLENBQUM7QUFBQSxVQUNMLENBQUMsR0FBRyxDQUFDO0FBQUEsUUFDUDtBQUFBLFFBQ0EsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUNiLENBQUMsR0FBRyxDQUFDO0FBQUEsTUFDUDtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUNiLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLFFBQ2IsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUNiLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLFFBQ2IsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDYixFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxNQUNmO0FBQUEsTUFDQSxnQkFDRTtBQUFBLE1BQ0YscUJBQ0U7QUFBQSxNQUNGLGNBQWM7QUFBQSxJQUNoQjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGFBQXFDO0FBQUEsSUFDaEQsU0FBUztBQUFBLElBQ1QsT0FBTztBQUFBLElBQ1AsUUFBUTtBQUFBLElBQ1IsT0FBTztBQUFBLEVBQ1Q7OztBQzVNTyxXQUFTLFNBQVMsR0FBVyxHQUFtQjtBQUNyRCxXQUFPLEdBQUcsQ0FBQyxJQUFJLENBQUM7QUFBQSxFQUNsQjtBQUVPLFdBQVMsUUFBUSxVQUEwQixHQUFXLEdBQWlDO0FBQzVGLFFBQUksSUFBSSxLQUFLLEtBQUssU0FBUyxRQUFRLElBQUksS0FBSyxLQUFLLFNBQVMsS0FBTSxRQUFPO0FBQ3ZFLFdBQU8sU0FBUyxNQUFNLElBQUksU0FBUyxPQUFPLENBQUM7QUFBQSxFQUM3QztBQUtPLFdBQVMsZUFDZCxVQUNBLFFBQ29CO0FBQ3BCLFVBQU0sUUFBUSxTQUFTO0FBQ3ZCLFVBQU0sT0FBTyxTQUFTO0FBQ3RCLFVBQU0sV0FBVyxTQUFTLE1BQU0sR0FBRyxNQUFNLENBQUM7QUFDMUMsVUFBTSxVQUFVLFNBQVMsS0FBSyxHQUFHLEtBQUssQ0FBQztBQUV2QyxVQUFNLFFBQXFCLENBQUMsS0FBSztBQUNqQyxVQUFNLFNBQVMsb0JBQUksSUFBOEI7QUFDakQsV0FBTyxJQUFJLFVBQVUsSUFBSTtBQUV6QixVQUFNLE9BQU87QUFBQSxNQUNYLEVBQUUsSUFBSSxHQUFHLElBQUksRUFBRTtBQUFBLE1BQ2YsRUFBRSxJQUFJLElBQUksSUFBSSxFQUFFO0FBQUEsTUFDaEIsRUFBRSxJQUFJLEdBQUcsSUFBSSxHQUFHO0FBQUEsTUFDaEIsRUFBRSxJQUFJLEdBQUcsSUFBSSxFQUFFO0FBQUEsSUFDakI7QUFFQSxXQUFPLE1BQU0sU0FBUyxHQUFHO0FBQ3ZCLFlBQU0sTUFBTSxNQUFNLE1BQU07QUFDeEIsWUFBTSxTQUFTLFNBQVMsSUFBSSxHQUFHLElBQUksQ0FBQztBQUNwQyxVQUFJLFdBQVcsU0FBUztBQUN0QixjQUFNLE9BQW9CLENBQUM7QUFDM0IsWUFBSSxPQUF5QjtBQUM3QixlQUFPLE1BQU07QUFDWCxlQUFLLEtBQUssSUFBSTtBQUNkLGlCQUFPLE9BQU8sSUFBSSxTQUFTLEtBQUssR0FBRyxLQUFLLENBQUMsQ0FBQyxLQUFLO0FBQUEsUUFDakQ7QUFDQSxhQUFLLFFBQVE7QUFDYixlQUFPO0FBQUEsTUFDVDtBQUVBLGlCQUFXLEtBQUssTUFBTTtBQUNwQixjQUFNLEtBQUssSUFBSSxJQUFJLEVBQUU7QUFDckIsY0FBTSxLQUFLLElBQUksSUFBSSxFQUFFO0FBQ3JCLGNBQU0sT0FBTyxTQUFTLElBQUksRUFBRTtBQUM1QixZQUFJLE9BQU8sSUFBSSxJQUFJLEVBQUc7QUFFdEIsY0FBTSxPQUFPLFFBQVEsVUFBVSxJQUFJLEVBQUU7QUFDckMsWUFBSSxDQUFDLEtBQU07QUFFWCxjQUFNLFNBQVMsU0FBUztBQUN4QixjQUFNLFFBQVEsT0FBTyxJQUFJLElBQUk7QUFDN0IsY0FBTSxVQUFVLFNBQVMsTUFBTSxhQUFhO0FBRTVDLFlBQUksVUFBVSxTQUFTO0FBQ3JCLGlCQUFPLElBQUksTUFBTSxHQUFHO0FBQ3BCLGdCQUFNLEtBQUssRUFBRSxHQUFHLElBQUksR0FBRyxHQUFHLENBQUM7QUFBQSxRQUM3QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFFTyxXQUFTLGtCQUFrQixRQUEwQztBQUMxRSxRQUFJLFFBQVE7QUFDWixlQUFXLEtBQUssT0FBTyxPQUFPLEdBQUc7QUFDL0IsVUFBSSxFQUFFLFdBQVksVUFBUyxXQUFXO0FBQ3RDLFVBQUksRUFBRSxhQUFhLFFBQVMsVUFBUyxXQUFXO0FBQ2hELFVBQUksRUFBRSxhQUFhLFNBQVUsVUFBUyxXQUFXO0FBQ2pELFVBQUksRUFBRSxTQUFVLFVBQVMsV0FBVztBQUFBLElBQ3RDO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFLTyxXQUFTLGVBQ2QsVUFDQSxRQUNBLGtCQUNBLFVBQ0Esa0JBQ2U7QUFDZixVQUFNLGFBQWEsa0JBQWtCLE1BQU07QUFDM0MsVUFBTSxPQUFPLGVBQWUsVUFBVSxNQUFNO0FBQzVDLFVBQU0sWUFBWSxTQUFTO0FBRTNCLFVBQU0sWUFBWSxvQkFBb0IsU0FBUyxxQkFBcUIsU0FBUyxrQkFBa0I7QUFHL0YsVUFBTSx3QkFDSixTQUFTLG9CQUFvQixhQUFhLGVBQ3RDLEtBQUssTUFBTSxTQUFTLG1CQUFtQixPQUFPLEVBQUUsSUFBSSxLQUNwRCxTQUFTO0FBRWYsVUFBTSxzQkFDSixTQUFTLG9CQUFvQixhQUFhLGdCQUFnQixPQUFPO0FBR25FLFVBQU0sV0FBNkQ7QUFBQSxNQUNqRSxFQUFFLEdBQUcsU0FBUyxhQUFhLEdBQUcsR0FBRyxTQUFTLGFBQWEsR0FBRyxRQUFRLEtBQUs7QUFBQSxNQUN2RSxFQUFFLEdBQUcsU0FBUyxhQUFhLEdBQUcsR0FBRyxTQUFTLGFBQWEsR0FBRyxRQUFRLEtBQUs7QUFBQSxJQUN6RTtBQUNBLGVBQVcsS0FBSyxPQUFPLE9BQU8sR0FBRztBQUMvQixVQUFJLEVBQUUsWUFBWTtBQUNoQixjQUFNLE9BQU8sUUFBUSxVQUFVLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDdkMsaUJBQVMsS0FBSyxFQUFFLEdBQUcsRUFBRSxHQUFHLEdBQUcsRUFBRSxHQUFHLFFBQVEsTUFBTSxZQUFZLE9BQU8sQ0FBQztBQUFBLE1BQ3BFO0FBQUEsSUFDRjtBQUVBLFVBQU0sV0FBVyxvQkFBSSxJQUEyQjtBQUNoRCxRQUFJLGtCQUFrQjtBQUN0QixRQUFJLGtCQUFrQjtBQUN0QixRQUFJLGVBQWU7QUFDbkIsUUFBSSxtQkFBbUI7QUFDdkIsUUFBSSxZQUFZO0FBR2hCLGVBQVcsQ0FBQyxLQUFLLEtBQUssS0FBSyxPQUFPLFFBQVEsR0FBRztBQUMzQyxZQUFNLE9BQU8sUUFBUSxVQUFVLE1BQU0sR0FBRyxNQUFNLENBQUM7QUFDL0MsVUFBSSxDQUFDLEtBQU07QUFFWCxVQUFJLGFBQWE7QUFDakIsVUFBSSxjQUFjO0FBQ2xCLFVBQUksU0FBUztBQUdiLFVBQUksTUFBTSxhQUFhLFFBQVE7QUFDN0I7QUFDQSxZQUFJLFVBQVU7QUFDZCxZQUFJLGdCQUFnQjtBQUNwQixtQkFBVyxLQUFLLFVBQVU7QUFDeEIsZ0JBQU0sSUFBSSxLQUFLLElBQUksRUFBRSxJQUFJLE1BQU0sQ0FBQyxJQUFJLEtBQUssSUFBSSxFQUFFLElBQUksTUFBTSxDQUFDO0FBQzFELGNBQUksSUFBSSxTQUFTO0FBQ2Ysc0JBQVU7QUFDViw0QkFBZ0IsRUFBRTtBQUFBLFVBQ3BCO0FBQUEsUUFDRjtBQUVBLGNBQU0sV0FBVyxNQUFNLGFBQWE7QUFDcEMsWUFBSTtBQUNKLFlBQUksVUFBVTtBQUNaLG9CQUFVLFlBQVksSUFBSSxLQUFLLFlBQVksSUFBSSxLQUFLLFlBQVksSUFBSSxLQUFLLFlBQVksSUFBSSxLQUFLO0FBQUEsUUFDaEcsT0FBTztBQUNMLG9CQUFVLFlBQVksSUFBSSxLQUFLLFlBQVksSUFBSSxLQUFLLFlBQVksSUFBSSxPQUFPLFlBQVksSUFBSSxNQUFNO0FBQUEsUUFDbkc7QUFFQSxZQUFJLGlCQUFpQixXQUFXLEdBQUc7QUFDakMscUJBQVc7QUFBQSxRQUNiO0FBR0EsY0FBTSxhQUFhLG9CQUFvQixpQkFBaUIsSUFBSSxHQUFHLElBQUksT0FBTztBQUMxRSxjQUFNLGVBQWUsVUFBVTtBQUUvQixZQUFJLGVBQWUsaUJBQWlCO0FBQ2xDLDRCQUFrQjtBQUFBLFFBQ3BCO0FBRUEscUJBQWEsd0JBQXdCLEtBQUssSUFBSSxHQUFHLFlBQVk7QUFDN0QsWUFBSSxjQUFjLE1BQU07QUFDdEIsbUJBQVMsV0FDTCw0QkFBNEIsTUFBTSxDQUFDLEtBQUssTUFBTSxDQUFDLG9DQUMvQyw4QkFBOEIsTUFBTSxDQUFDLEtBQUssTUFBTSxDQUFDLHFCQUFxQixxQkFBcUI7QUFBQSxRQUNqRyxXQUFXLGNBQWMsTUFBTTtBQUM3QixtQkFBUyw2QkFBNkIsTUFBTSxDQUFDLEtBQUssTUFBTSxDQUFDLDBCQUEwQixPQUFPO0FBQUEsUUFDNUY7QUFFQSw0QkFBb0IsS0FBSyxJQUFJLE1BQU0sSUFBSSxTQUFTLGFBQWEsQ0FBQztBQUFBLE1BQ2hFO0FBR0EsVUFBSSxNQUFNLFlBQVk7QUFDcEI7QUFDQSxjQUFNLElBQUksS0FBSyxlQUFlO0FBRTlCLFlBQUksV0FBVyxJQUFJLElBQUksT0FBTztBQUc5QixZQUFJLEtBQUssWUFBWSxRQUFRO0FBQzNCLHNCQUFZO0FBQUEsUUFDZDtBQUdBLFlBQUksTUFBTSxVQUFVO0FBQ2xCLGdCQUFNLE1BQU8sTUFBTSxhQUFhLEtBQUssS0FBTTtBQUMzQyxnQkFBTSxrQkFBa0IsS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLElBQUksR0FBRyxDQUFDO0FBQ3hELGdCQUFNLFlBQVksT0FBTztBQUN6QixzQkFBWSxJQUFJO0FBQUEsUUFDbEI7QUFFQSwyQkFBbUI7QUFDbkIsc0JBQWMsV0FBVyxLQUFLLElBQUksR0FBRyxTQUFTLGNBQWMsSUFBSTtBQUVoRSxZQUFJLGVBQWUsUUFBUSxlQUFlLFlBQVk7QUFDcEQsY0FBSSxDQUFDLE1BQU0sWUFBWSxTQUFTLGNBQWMsU0FBUyxPQUFPLEdBQUc7QUFDL0QscUJBQVMsa0JBQWtCLEVBQUUsUUFBUSxDQUFDLENBQUMsMEJBQTBCLE1BQU0sQ0FBQyxLQUFLLE1BQU0sQ0FBQztBQUFBLFVBQ3RGLFdBQVcsTUFBTSxhQUFhLE1BQU0sYUFBYSxNQUFNLE1BQU0sYUFBYSxLQUFLO0FBQzdFLHFCQUFTLG9CQUFvQixNQUFNLENBQUMsS0FBSyxNQUFNLENBQUMsVUFBVSxNQUFNLFVBQVU7QUFBQSxVQUM1RSxPQUFPO0FBQ0wscUJBQVMsMEJBQTBCLE1BQU0sQ0FBQyxLQUFLLE1BQU0sQ0FBQztBQUFBLFVBQ3hEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLFdBQVcsS0FBSyxJQUFJLFlBQVksV0FBVztBQUNqRCxZQUFNLE9BQ0osWUFBWSxPQUFPLGFBQWEsWUFBWSxPQUFPLGFBQWE7QUFFbEUsZUFBUyxJQUFJLEtBQUs7QUFBQSxRQUNoQjtBQUFBLFFBQ0EsR0FBRyxNQUFNO0FBQUEsUUFDVCxHQUFHLE1BQU07QUFBQSxRQUNUO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFHQSxVQUFNLG1CQUNKLGNBQWMsS0FBSyxDQUFDLE9BQU8sU0FBUyxlQUFlLElBQy9DLElBQ0EsS0FBSyxNQUFNLGtCQUFrQixFQUFFLElBQUk7QUFHekMsUUFBSSxrQkFBa0I7QUFDdEIsUUFBSSxlQUFlLEdBQUc7QUFDcEIsd0JBQWtCLEtBQUssTUFBTyxrQkFBa0IsZUFBZ0IsRUFBRSxJQUFJO0FBQUEsSUFDeEUsV0FBVyxZQUFZLEdBQUc7QUFFeEIsd0JBQWtCLEtBQUssTUFBTSxTQUFTLG1CQUFtQixZQUFZLE1BQU0sRUFBRSxJQUFJO0FBQUEsSUFDbkY7QUFHQSxRQUFJLG1CQUFtQjtBQUN2QixRQUFJLFlBQVksR0FBRztBQUNqQixZQUFNLGVBQWUsbUJBQW1CO0FBQ3hDLHlCQUFtQixLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksSUFBSSxlQUFlLENBQUMsQ0FBQztBQUFBLElBQ25FO0FBQ0EsUUFBSSxTQUFTLG9CQUFvQixhQUFhLGVBQWU7QUFDM0QseUJBQW1CO0FBQUEsSUFDckIsV0FBVyxTQUFTLG9CQUFvQixhQUFhLGNBQWM7QUFDakUseUJBQW1CO0FBQUEsSUFDckI7QUFHQSxRQUFJLGVBQWU7QUFDbkIsUUFBSSxhQUFhLG1CQUFtQixHQUFHO0FBQ3JDLFlBQU0sU0FBUyxtQkFBbUIsS0FBSyxJQUFJLEdBQUcscUJBQXFCO0FBQ25FLFlBQU0sVUFBVSxTQUFTLGNBQWMsS0FBSyxJQUFJLEdBQUcsZUFBZTtBQUNsRSxxQkFBZSxLQUFLLE1BQU0sS0FBSyxJQUFJLFFBQVEsT0FBTyxJQUFJLEdBQUcsSUFBSTtBQUFBLElBQy9EO0FBR0EsUUFBSSxrQkFBa0I7QUFDdEIsUUFBSSxlQUFlO0FBQ25CLFFBQUksU0FBUyxrQkFBa0I7QUFDN0IsVUFBSSxhQUFhLGNBQWM7QUFDN0IsMEJBQWtCO0FBQ2xCLHVCQUFlO0FBQUEsTUFDakIsV0FBVyxhQUFhLGVBQWU7QUFDckMsMEJBQWtCO0FBQ2xCLHVCQUFlO0FBQUEsTUFDakIsT0FBTztBQUNMLDBCQUFrQjtBQUNsQix1QkFBZTtBQUFBLE1BQ2pCO0FBQUEsSUFDRixPQUFPO0FBQ0wsd0JBQWtCLEtBQUssSUFBSSxJQUFJLEtBQUssZUFBZSxDQUFDO0FBQUEsSUFDdEQ7QUFHQSxRQUFJLGlCQUF1QztBQUMzQyxlQUFXLE1BQU0sU0FBUyxPQUFPLEdBQUc7QUFDbEMsVUFBSSxDQUFDLGtCQUFrQixHQUFHLFdBQVcsZUFBZSxVQUFVO0FBQzVELHlCQUFpQjtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUVBLFVBQU0sV0FBVyxjQUFjLFNBQVM7QUFDeEMsVUFBTSxTQUNKLGFBQ0EsWUFDQSxvQkFBb0IseUJBQ3BCLG1CQUFtQixTQUFTLGVBQzVCLGdCQUFnQixTQUFTO0FBRTNCLFFBQUksbUJBQW1CO0FBQ3ZCLFFBQUksQ0FBQyxXQUFXO0FBQ2QseUJBQW1CO0FBQUEsSUFDckIsV0FBVyxDQUFDLFVBQVU7QUFDcEIseUJBQW1CLHlCQUF5QixVQUFVLElBQUksU0FBUyxNQUFNO0FBQUEsSUFDM0UsV0FBVyxrQkFBa0IsU0FBUyxhQUFhO0FBQ2pELHlCQUNFLGdCQUFnQixVQUNoQixrQkFBa0IsZUFBZSxrQkFBa0IsU0FBUyxXQUFXO0FBQUEsSUFDM0UsV0FBVyxtQkFBbUIseUJBQXlCLGVBQWUsU0FBUyxzQkFBc0I7QUFDbkcseUJBQ0UsZ0JBQWdCLFVBQ2hCLGtCQUFrQixhQUFhLFFBQVEsQ0FBQyxDQUFDLGNBQWMsU0FBUyxxQkFBcUIsUUFBUSxDQUFDLENBQUM7QUFBQSxJQUNuRyxPQUFPO0FBQ0wseUJBQW1CLHFDQUFxQyxhQUFhLFFBQVEsQ0FBQyxDQUFDLG9CQUFpQixTQUFTLHFCQUFxQixRQUFRLENBQUMsQ0FBQztBQUFBLElBQzFJO0FBRUEsV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBO0FBQUEsTUFDQSxrQkFBa0I7QUFBQSxNQUNsQjtBQUFBLE1BQ0EsYUFBYSxTQUFTO0FBQUEsTUFDdEI7QUFBQSxNQUNBO0FBQUEsTUFDQSxzQkFBc0IsU0FBUztBQUFBLE1BQy9CO0FBQUEsTUFDQSxhQUFhLFNBQVM7QUFBQSxNQUN0QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzNUTyxNQUFNLG9CQUFOLE1BQXdCO0FBQUEsSUFDckI7QUFBQSxJQUNBO0FBQUEsSUFDQSxhQUFzQztBQUFBLElBQ3RDLGVBQXFDO0FBQUEsSUFDckMsWUFBOEIsQ0FBQztBQUFBLElBQy9CLE1BQU07QUFBQSxJQUNOLFlBQVk7QUFBQSxJQUNaLGFBQWE7QUFBQSxJQUNkLGdCQUErQjtBQUFBLE1BQ3BDLFNBQVM7QUFBQSxNQUNULFNBQVM7QUFBQSxNQUNULFVBQVU7QUFBQSxNQUNWLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxJQUNWO0FBQUEsSUFFQSxZQUFZLFFBQTJCO0FBQ3JDLFdBQUssU0FBUztBQUNkLFlBQU0sTUFBTSxPQUFPLFdBQVcsSUFBSTtBQUNsQyxVQUFJLENBQUMsS0FBSztBQUNSLGNBQU0sSUFBSSxNQUFNLHdDQUF3QztBQUFBLE1BQzFEO0FBQ0EsV0FBSyxNQUFNO0FBR1gsZUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLEtBQUs7QUFDM0IsYUFBSyxVQUFVLEtBQUs7QUFBQSxVQUNsQixTQUFXLElBQUksS0FBTSxNQUFPO0FBQUEsVUFDNUIsT0FBUyxJQUFJLEtBQU0sTUFBTztBQUFBLFVBQzFCLFdBQVcsT0FBUyxJQUFJLEtBQU0sS0FBTTtBQUFBLFVBQ3BDLFFBQVEsS0FBTyxJQUFJLEtBQU07QUFBQSxVQUN6QixPQUFPLE9BQVMsSUFBSSxJQUFLLEtBQU07QUFBQSxRQUNqQyxDQUFDO0FBQUEsTUFDSDtBQUdBLFlBQU0sTUFBTSxJQUFJLE1BQU07QUFDdEIsVUFBSSxNQUFNO0FBQ1YsVUFBSSxTQUFTLE1BQU07QUFDakIsYUFBSyxhQUFhO0FBQ2xCLGFBQUssZUFBZSxLQUFLLElBQUksY0FBYyxLQUFLLFFBQVE7QUFBQSxNQUMxRDtBQUFBLElBQ0Y7QUFBQSxJQUVPLE9BQU8sT0FBZSxRQUFnQixVQUFnQztBQUMzRSxXQUFLLFlBQVksS0FBSyxJQUFJLEtBQUssS0FBSztBQUNwQyxXQUFLLGFBQWEsS0FBSyxJQUFJLEtBQUssTUFBTTtBQUN0QyxXQUFLLE1BQU0sS0FBSyxJQUFJLE9BQU8sb0JBQW9CLEdBQUcsQ0FBQztBQUVuRCxXQUFLLE9BQU8sUUFBUSxLQUFLLE1BQU0sS0FBSyxZQUFZLEtBQUssR0FBRztBQUN4RCxXQUFLLE9BQU8sU0FBUyxLQUFLLE1BQU0sS0FBSyxhQUFhLEtBQUssR0FBRztBQUMxRCxXQUFLLE9BQU8sTUFBTSxRQUFRLEdBQUcsS0FBSyxTQUFTO0FBQzNDLFdBQUssT0FBTyxNQUFNLFNBQVMsR0FBRyxLQUFLLFVBQVU7QUFFN0MsV0FBSyxxQkFBcUIsUUFBUTtBQUFBLElBQ3BDO0FBQUEsSUFFTyxxQkFBcUIsVUFBZ0M7QUFDMUQsWUFBTSxhQUFhLEtBQUssYUFBYSxLQUFLLFlBQVk7QUFDdEQsWUFBTSxVQUFVLGFBQWEsTUFBTTtBQUNuQyxZQUFNLGFBQWEsYUFBYSxNQUFNO0FBQ3RDLFlBQU0sV0FBVyxhQUFhLEtBQUs7QUFFbkMsWUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssWUFBWSxXQUFXLENBQUM7QUFDMUQsWUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssYUFBYSxVQUFVLFVBQVU7QUFFbkUsWUFBTSxXQUFXLEtBQUssTUFBTSxLQUFLLElBQUksU0FBUyxTQUFTLE1BQU0sU0FBUyxTQUFTLElBQUksQ0FBQztBQUNwRixZQUFNLFFBQVEsV0FBVyxTQUFTO0FBQ2xDLFlBQU0sUUFBUSxXQUFXLFNBQVM7QUFFbEMsV0FBSyxnQkFBZ0I7QUFBQSxRQUNuQixTQUFTLEtBQUssT0FBTyxLQUFLLFlBQVksU0FBUyxDQUFDO0FBQUEsUUFDaEQsU0FBUyxLQUFLLE1BQU0sV0FBVyxTQUFTLFNBQVMsQ0FBQztBQUFBLFFBQ2xEO0FBQUEsUUFDQSxPQUFPO0FBQUEsUUFDUCxRQUFRO0FBQUEsTUFDVjtBQUFBLElBQ0Y7QUFBQSxJQUVPLGFBQWEsU0FBaUIsU0FBaUIsVUFBNEM7QUFDaEcsWUFBTSxPQUFPLEtBQUssT0FBTyxzQkFBc0I7QUFDL0MsWUFBTSxJQUFJLFVBQVUsS0FBSztBQUN6QixZQUFNLElBQUksVUFBVSxLQUFLO0FBQ3pCLFlBQU0sRUFBRSxTQUFTLFNBQVMsU0FBUyxJQUFJLEtBQUs7QUFDNUMsWUFBTSxJQUFJLEtBQUssT0FBTyxJQUFJLFdBQVcsUUFBUTtBQUM3QyxZQUFNLElBQUksS0FBSyxPQUFPLElBQUksV0FBVyxRQUFRO0FBQzdDLFVBQUksSUFBSSxLQUFLLEtBQUssU0FBUyxRQUFRLElBQUksS0FBSyxLQUFLLFNBQVMsS0FBTSxRQUFPO0FBQ3ZFLGFBQU8sRUFBRSxHQUFHLEVBQUU7QUFBQSxJQUNoQjtBQUFBLElBRU8sYUFBYSxHQUFXLEdBQXFDO0FBQ2xFLFlBQU0sRUFBRSxTQUFTLFNBQVMsU0FBUyxJQUFJLEtBQUs7QUFDNUMsYUFBTztBQUFBLFFBQ0wsR0FBRyxXQUFXLElBQUksT0FBTztBQUFBLFFBQ3pCLEdBQUcsV0FBVyxJQUFJLE9BQU87QUFBQSxNQUMzQjtBQUFBLElBQ0Y7QUFBQSxJQUVPLE9BQU8sUUFhTDtBQUNQLFlBQU07QUFBQSxRQUNKO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUNGLElBQUk7QUFFSixZQUFNLE1BQU0sS0FBSztBQUNqQixVQUFJLEtBQUs7QUFDVCxVQUFJLE1BQU0sS0FBSyxLQUFLLEtBQUssR0FBRztBQUc1QixVQUFJLEtBQUssY0FBYztBQUNyQixZQUFJLFlBQVksS0FBSztBQUNyQixZQUFJLFNBQVMsR0FBRyxHQUFHLEtBQUssV0FBVyxLQUFLLFVBQVU7QUFFbEQsWUFBSSxZQUFZO0FBQ2hCLFlBQUksU0FBUyxHQUFHLEdBQUcsS0FBSyxXQUFXLEtBQUssVUFBVTtBQUFBLE1BQ3BELE9BQU87QUFDTCxjQUFNLEtBQUssSUFBSSxxQkFBcUIsR0FBRyxHQUFHLEdBQUcsS0FBSyxVQUFVO0FBQzVELFdBQUcsYUFBYSxHQUFHLFNBQVM7QUFDNUIsV0FBRyxhQUFhLEdBQUcsU0FBUztBQUM1QixZQUFJLFlBQVk7QUFDaEIsWUFBSSxTQUFTLEdBQUcsR0FBRyxLQUFLLFdBQVcsS0FBSyxVQUFVO0FBQUEsTUFDcEQ7QUFHQSxXQUFLLGlCQUFpQixLQUFLLElBQUk7QUFHL0IsV0FBSyxlQUFlLEtBQUssUUFBUTtBQUdqQyxZQUFNLGNBQWMsY0FBYyxXQUFXO0FBQzdDLFdBQUssWUFBWSxLQUFLLFVBQVUsTUFBTSxhQUFhLFFBQVE7QUFHM0QsV0FBSyxtQkFBbUIsS0FBSyxVQUFVLE1BQU0sYUFBYSxVQUFVO0FBR3BFLFVBQUksa0JBQWtCLGVBQWUsU0FBUyxLQUFLLENBQUMsZUFBZTtBQUNqRSxhQUFLLHVCQUF1QixLQUFLLGdCQUFnQixJQUFJO0FBQUEsTUFDdkQ7QUFHQSxXQUFLLGlCQUFpQixLQUFLLFVBQVUsUUFBUSxTQUFTLE1BQU0sVUFBVTtBQUd0RSxVQUFJLFdBQVcsVUFBVSxXQUFXLFVBQVU7QUFDNUMsYUFBSyxZQUFZLEtBQUssVUFBVTtBQUFBLE1BQ2xDO0FBR0EsVUFBSSxhQUFhLENBQUMsaUJBQWlCLENBQUMsV0FBVyxRQUFRO0FBQ3JELGFBQUssaUJBQWlCLEtBQUssVUFBVSxXQUFXLFlBQVksYUFBYSxRQUFRLElBQUk7QUFBQSxNQUN2RjtBQUdBLFVBQUksV0FBVyxZQUFZLENBQUMsV0FBVyxVQUFVLFdBQVcsYUFBYTtBQUN2RSxhQUFLLGtCQUFrQixLQUFLLFdBQVcsYUFBYSxJQUFJO0FBQUEsTUFDMUQ7QUFHQSxXQUFLLGdCQUFnQixLQUFLLElBQUk7QUFFOUIsVUFBSSxRQUFRO0FBQUEsSUFDZDtBQUFBLElBRVEsaUJBQWlCLEtBQStCLE1BQW9CO0FBQzFFLFlBQU0sT0FBTztBQUNiLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxVQUFVO0FBQ2QsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFdBQVcsS0FBSyxNQUFNO0FBQzdDLFlBQUksT0FBTyxJQUFJLEtBQUssQ0FBQztBQUNyQixZQUFJLE9BQU8sSUFBSSxLQUFLLEtBQUssVUFBVTtBQUFBLE1BQ3JDO0FBQ0EsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFlBQVksS0FBSyxNQUFNO0FBQzlDLFlBQUksT0FBTyxHQUFHLElBQUksR0FBRztBQUNyQixZQUFJLE9BQU8sS0FBSyxXQUFXLElBQUksR0FBRztBQUFBLE1BQ3BDO0FBQ0EsVUFBSSxPQUFPO0FBR1gsWUFBTSxRQUFVLE9BQU8sTUFBTyxLQUFLLGFBQWEsT0FBUTtBQUN4RCxZQUFNLE9BQU8sSUFBSSxxQkFBcUIsR0FBRyxRQUFRLElBQUksR0FBRyxRQUFRLEVBQUU7QUFDbEUsV0FBSyxhQUFhLEdBQUcsdUJBQXVCO0FBQzVDLFdBQUssYUFBYSxLQUFLLDJCQUEyQjtBQUNsRCxXQUFLLGFBQWEsR0FBRyx1QkFBdUI7QUFDNUMsVUFBSSxZQUFZO0FBQ2hCLFVBQUksU0FBUyxHQUFHLFFBQVEsSUFBSSxLQUFLLFdBQVcsRUFBRTtBQUFBLElBQ2hEO0FBQUEsSUFFUSxlQUFlLEtBQStCLFVBQWdDO0FBQ3BGLFlBQU0sRUFBRSxTQUFTLFNBQVMsT0FBTyxRQUFRLFNBQVMsSUFBSSxLQUFLO0FBQzNELFlBQU0sTUFBTTtBQUdaLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxXQUFXLFVBQVUsS0FBSyxVQUFVLEtBQUssUUFBUSxNQUFNLEdBQUcsU0FBUyxNQUFNLENBQUM7QUFHOUUsWUFBTSxPQUFPO0FBQ2IsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixZQUFNLFVBQVU7QUFBQSxRQUNkLENBQUMsVUFBVSxLQUFLLFVBQVUsS0FBSyxHQUFHLENBQUM7QUFBQSxRQUNuQyxDQUFDLFVBQVUsUUFBUSxLQUFLLFVBQVUsS0FBSyxJQUFJLENBQUM7QUFBQSxRQUM1QyxDQUFDLFVBQVUsS0FBSyxVQUFVLFNBQVMsS0FBSyxHQUFHLEVBQUU7QUFBQSxRQUM3QyxDQUFDLFVBQVUsUUFBUSxLQUFLLFVBQVUsU0FBUyxLQUFLLElBQUksRUFBRTtBQUFBLE1BQ3hEO0FBQ0EsaUJBQVcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEtBQUssU0FBUztBQUN0QyxZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sSUFBSSxLQUFLLEtBQUssSUFBSTtBQUM3QixZQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLFlBQUksT0FBTyxLQUFLLEtBQUssTUFBTSxFQUFFO0FBQzdCLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFHQSxVQUFJLFlBQVk7QUFDaEIsVUFBSSxPQUFPLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLElBQUksS0FBSyxNQUFNLFdBQVcsSUFBSSxDQUFDLENBQUMsQ0FBQztBQUN4RSxVQUFJLFlBQVk7QUFDaEIsVUFBSSxlQUFlO0FBQ25CLGVBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxNQUFNLEtBQUs7QUFDdEMsWUFBSSxTQUFTLElBQUksQ0FBQyxJQUFJLFdBQVcsSUFBSSxPQUFPLFVBQVUsVUFBVSxFQUFFO0FBQUEsTUFDcEU7QUFDQSxVQUFJLFlBQVk7QUFDaEIsVUFBSSxlQUFlO0FBQ25CLGVBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxNQUFNLEtBQUs7QUFDdEMsWUFBSSxTQUFTLElBQUksQ0FBQyxJQUFJLFVBQVUsSUFBSSxXQUFXLElBQUksT0FBTyxRQUFRO0FBQUEsTUFDcEU7QUFBQSxJQUNGO0FBQUEsSUFFUSxZQUNOLEtBQ0EsVUFDQSxNQUNBLGFBQ0EsVUFDTTtBQUNOLFlBQU0sRUFBRSxTQUFTLFNBQVMsU0FBUyxJQUFJLEtBQUs7QUFFNUMsaUJBQVcsUUFBUSxTQUFTLE9BQU87QUFDakMsY0FBTSxJQUFJLFVBQVUsS0FBSyxJQUFJO0FBQzdCLGNBQU0sSUFBSSxVQUFVLEtBQUssSUFBSTtBQUU3QixZQUFJLEtBQUssWUFBWSxlQUFlLEtBQUssWUFBWSxhQUFhO0FBRWhFLGNBQUksWUFBWTtBQUNoQixjQUFJLFNBQVMsR0FBRyxHQUFHLFVBQVUsUUFBUTtBQUdyQyxjQUFJLEtBQUs7QUFDVCxjQUFJLFVBQVU7QUFDZCxjQUFJLEtBQUssR0FBRyxHQUFHLFVBQVUsUUFBUTtBQUNqQyxjQUFJLEtBQUs7QUFDVCxjQUFJLGNBQWM7QUFDbEIsY0FBSSxZQUFZO0FBQ2hCLGdCQUFNLE9BQU8sS0FBSyxJQUFJLEdBQUcsV0FBVyxJQUFJO0FBQ3hDLGNBQUksVUFBVTtBQUNkLG1CQUFTLElBQUksQ0FBQyxVQUFVLElBQUksV0FBVyxHQUFHLEtBQUssTUFBTTtBQUNuRCxnQkFBSSxPQUFPLElBQUksR0FBRyxDQUFDO0FBQ25CLGdCQUFJLE9BQU8sSUFBSSxJQUFJLFVBQVUsSUFBSSxRQUFRO0FBQUEsVUFDM0M7QUFDQSxjQUFJLE9BQU87QUFDWCxjQUFJLFFBQVE7QUFBQSxRQUNkLFdBQVcsS0FBSyxZQUFZLFFBQVE7QUFFbEMsZ0JBQU0sZ0JBQWdCLFNBQVMsb0JBQW9CLGFBQWE7QUFDaEUsY0FBSSxZQUFZLGdCQUNaLDZCQUNBO0FBQ0osY0FBSSxTQUFTLEdBQUcsR0FBRyxVQUFVLFFBQVE7QUFHckMsY0FBSSxZQUFZLGdCQUNaLDhCQUNBO0FBQ0osbUJBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLGtCQUFNLEtBQUssS0FBTSxJQUFJLEtBQUssS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLEdBQUcsV0FBVyxFQUFFLElBQUs7QUFDdkUsa0JBQU0sS0FBSyxLQUFNLElBQUksS0FBSyxLQUFLLElBQUksTUFBTSxLQUFLLElBQUksR0FBRyxXQUFXLEVBQUUsSUFBSztBQUN2RSxnQkFBSSxVQUFVO0FBQ2QsZ0JBQUksSUFBSSxJQUFJLElBQUksS0FBSyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ25DLGdCQUFJLEtBQUs7QUFBQSxVQUNYO0FBQUEsUUFDRixPQUFPO0FBRUwsZ0JBQU0sWUFBWSxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVEsR0FBRztBQUM5QyxnQkFBTSxPQUFPLGNBQWMsS0FBSztBQUNoQyxnQkFBTSxPQUFPLEtBQUssT0FBTyxjQUFjLEtBQUssT0FBTyxJQUFJLGFBQWEsRUFBRTtBQUN0RSxnQkFBTSxPQUFPLEtBQUssT0FBTyxjQUFjLE1BQU0sT0FBTyxJQUFJLGFBQWEsRUFBRTtBQUN2RSxjQUFJLFlBQVksUUFBUSxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUk7QUFDOUMsY0FBSSxTQUFTLEdBQUcsR0FBRyxVQUFVLFFBQVE7QUFBQSxRQUN2QztBQUdBLFlBQUksY0FBYztBQUNsQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxXQUFXLElBQUksS0FBSyxJQUFJLEtBQUssV0FBVyxHQUFHLFdBQVcsQ0FBQztBQUczRCxZQUFJLEtBQUssWUFBWSxRQUFRO0FBQzNCLGdCQUFNLEtBQUssSUFBSSxXQUFXO0FBQzFCLGdCQUFNLEtBQUssSUFBSSxXQUFXO0FBQzFCLGdCQUFNLE1BQU0sV0FBVztBQUN2QixnQkFBTSxRQUFRLE9BQU8sT0FBTyxLQUFLLElBQUksT0FBTyxNQUFNLEtBQUssQ0FBQztBQUV4RCxjQUFJLEtBQUs7QUFDVCxjQUFJLFVBQVUsSUFBSSxFQUFFO0FBQ3BCLGNBQUksWUFBWTtBQUNoQixjQUFJLGNBQWMsdUJBQXVCLE9BQU8sS0FBSztBQUNyRCxjQUFJLFlBQVk7QUFDaEIsY0FBSSxVQUFVO0FBQ2QsY0FBSSxPQUFPLEdBQUcsQ0FBQyxHQUFHO0FBQ2xCLGNBQUksT0FBTyxLQUFLLENBQUM7QUFDakIsY0FBSSxPQUFPLEdBQUcsR0FBRztBQUNqQixjQUFJLE9BQU8sQ0FBQyxLQUFLLENBQUM7QUFDbEIsY0FBSSxVQUFVO0FBQ2QsY0FBSSxLQUFLO0FBQ1QsY0FBSSxPQUFPO0FBR1gsY0FBSSxZQUFZO0FBQ2hCLGNBQUksVUFBVTtBQUNkLGNBQUksSUFBSSxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ2pDLGNBQUksS0FBSztBQUVULGNBQUksWUFBWSxJQUFJO0FBQ2xCLGdCQUFJLFlBQVk7QUFDaEIsZ0JBQUksT0FBTyxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxXQUFXLElBQUksQ0FBQyxDQUFDO0FBQzFELGdCQUFJLFlBQVk7QUFDaEIsZ0JBQUksZUFBZTtBQUNuQixnQkFBSSxTQUFTLFFBQVEsR0FBRyxNQUFNLENBQUM7QUFBQSxVQUNqQztBQUNBLGNBQUksUUFBUTtBQUFBLFFBQ2Q7QUFHQSxZQUFJLEtBQUssWUFBWTtBQUNuQixnQkFBTSxLQUFLLElBQUksV0FBVztBQUMxQixnQkFBTSxLQUFLLElBQUksV0FBVztBQUMxQixnQkFBTSxJQUFJLFdBQVc7QUFFckIsY0FBSSxZQUFZO0FBQ2hCLGNBQUksY0FBYztBQUNsQixjQUFJLFlBQVk7QUFDaEIsY0FBSSxTQUFTLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLElBQUksQ0FBQztBQUN6QyxjQUFJLFdBQVcsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsSUFBSSxDQUFDO0FBRTNDLGNBQUksWUFBWTtBQUNoQixjQUFJLE9BQU8sT0FBTyxLQUFLLElBQUksSUFBSSxLQUFLLE1BQU0sV0FBVyxHQUFHLENBQUMsQ0FBQztBQUMxRCxjQUFJLFlBQVk7QUFDaEIsY0FBSSxlQUFlO0FBQ25CLGNBQUksU0FBUyxLQUFLLGVBQWUsU0FBUyxNQUFNLEtBQUssSUFBSSxLQUFLLENBQUM7QUFBQSxRQUNqRTtBQUFBLE1BQ0Y7QUFHQSxVQUFJLFlBQVksU0FBUztBQUN6QixVQUFJLFlBQVk7QUFDaEIsaUJBQVcsUUFBUSxTQUFTLE9BQU87QUFDakMsWUFBSSxLQUFLLFlBQVksZUFBZSxLQUFLLFlBQVksYUFBYTtBQUNoRSxjQUFJLEtBQUssSUFBSSxVQUFXLGFBQVksS0FBSztBQUN6QyxjQUFJLEtBQUssSUFBSSxVQUFXLGFBQVksS0FBSztBQUFBLFFBQzNDO0FBQUEsTUFDRjtBQUNBLFVBQUksYUFBYSxXQUFXO0FBQzFCLGNBQU0sV0FBVyxVQUFVLFlBQVk7QUFDdkMsY0FBTSxZQUFZLFdBQVcsWUFBWSxLQUFLO0FBQzlDLFlBQUksY0FBYztBQUNsQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLFVBQVUsT0FBTztBQUM1QixZQUFJLE9BQU8sVUFBVSxVQUFVLFNBQVMsT0FBTyxRQUFRO0FBQ3ZELFlBQUksT0FBTyxXQUFXLE9BQU87QUFDN0IsWUFBSSxPQUFPLFdBQVcsVUFBVSxTQUFTLE9BQU8sUUFBUTtBQUN4RCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBR0EsVUFBSSxTQUFTLFlBQVksU0FBUyxTQUFTLFNBQVMsR0FBRztBQUNyRCxjQUFNLGFBQWEsYUFBYTtBQUNoQyxZQUFJLEtBQUs7QUFDVCxZQUFJLGNBQWMsYUFBYSw2QkFBNkI7QUFDNUQsWUFBSSxZQUFZLGFBQWEsSUFBSTtBQUNqQyxZQUFJLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQztBQUN0QixZQUFJLFVBQVU7QUFDZCxpQkFBUyxTQUFTLFFBQVEsQ0FBQyxJQUFJLFFBQVE7QUFDckMsZ0JBQU0sTUFBTSxLQUFLLGFBQWEsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUN4QyxjQUFJLFFBQVEsRUFBRyxLQUFJLE9BQU8sSUFBSSxHQUFHLElBQUksQ0FBQztBQUFBLGNBQ2pDLEtBQUksT0FBTyxJQUFJLEdBQUcsSUFBSSxDQUFDO0FBQUEsUUFDOUIsQ0FBQztBQUNELFlBQUksT0FBTztBQUNYLFlBQUksWUFBWSxDQUFDLENBQUM7QUFHbEIsY0FBTSxRQUFRLFNBQVMsU0FBUyxLQUFLLE1BQU0sU0FBUyxTQUFTLFNBQVMsQ0FBQyxDQUFDO0FBQ3hFLGNBQU0sT0FBTyxLQUFLLGFBQWEsTUFBTSxHQUFHLE1BQU0sQ0FBQztBQUMvQyxZQUFJLFlBQVksYUFBYSxZQUFZO0FBQ3pDLFlBQUksT0FBTyxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxXQUFXLElBQUksQ0FBQyxDQUFDO0FBQzFELFlBQUksWUFBWTtBQUNoQixZQUFJLGVBQWU7QUFDbkIsWUFBSSxTQUFTLGFBQWEsc0JBQXNCLGdCQUFnQixLQUFLLEdBQUcsS0FBSyxJQUFJLFdBQVcsSUFBSTtBQUNoRyxZQUFJLFFBQVE7QUFBQSxNQUNkO0FBQUEsSUFDRjtBQUFBLElBRVEsbUJBQ04sS0FDQSxVQUNBLE1BQ0EsYUFDQSxZQUNNO0FBQ04sWUFBTSxFQUFFLFNBQVMsU0FBUyxVQUFVLE9BQU8sSUFBSSxLQUFLO0FBQ3BELFlBQU0sWUFBWSxlQUFlLFNBQVMscUJBQXFCLFNBQVMsa0JBQWtCO0FBRzFGLFVBQUksWUFBWSxTQUFTO0FBQ3pCLFVBQUksWUFBWTtBQUNoQixpQkFBVyxRQUFRLFNBQVMsT0FBTztBQUNqQyxZQUFJLEtBQUssWUFBWSxlQUFlLEtBQUssWUFBWSxhQUFhO0FBQ2hFLGNBQUksS0FBSyxJQUFJLFVBQVcsYUFBWSxLQUFLO0FBQ3pDLGNBQUksS0FBSyxJQUFJLFVBQVcsYUFBWSxLQUFLO0FBQUEsUUFDM0M7QUFBQSxNQUNGO0FBQ0EsWUFBTSxTQUFTLFVBQVUsWUFBWTtBQUNyQyxZQUFNLFVBQVUsWUFBWSxZQUFZLEtBQUs7QUFHN0MsVUFBSSxLQUFLO0FBQ1QsVUFBSSxVQUFVO0FBQ2QsVUFBSSxLQUFLLFFBQVEsU0FBUyxRQUFRLE1BQU07QUFDeEMsVUFBSSxLQUFLO0FBRVQsaUJBQVcsS0FBSyxLQUFLLFdBQVc7QUFDOUIsY0FBTSxLQUFLLFNBQVMsRUFBRSxVQUFVO0FBQ2hDLGNBQU0sV0FBVyxLQUFLLFNBQVMsbUJBQW1CLE1BQU0sWUFBWSxFQUFFO0FBQ3RFLGNBQU0sS0FBSyxXQUFZLEVBQUUsUUFBUSxTQUFTLE9BQU8sWUFBWSxTQUFTLEVBQUUsVUFBVyxFQUFFLFNBQVM7QUFDOUYsY0FBTSxNQUFNLEVBQUUsVUFBVSxjQUFjLE9BQU87QUFFN0MsY0FBTSxPQUFPLElBQUkscUJBQXFCLElBQUksSUFBSSxJQUFJLEtBQUssR0FBRztBQUMxRCxhQUFLLGFBQWEsR0FBRyx1QkFBdUI7QUFDNUMsYUFBSyxhQUFhLEtBQUssY0FBYyx1QkFBdUIsRUFBRSxRQUFRLEdBQUcsTUFBTSx1QkFBdUIsRUFBRSxLQUFLLEdBQUc7QUFDaEgsYUFBSyxhQUFhLEdBQUcsdUJBQXVCO0FBQzVDLFlBQUksY0FBYztBQUNsQixZQUFJLFlBQVksY0FBYyxNQUFNO0FBQ3BDLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxJQUFJLEVBQUU7QUFDakIsWUFBSSxPQUFPLElBQUksS0FBSyxHQUFHO0FBQ3ZCLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFHQSxVQUFJLFdBQVcsVUFBVSxXQUFXLGFBQWE7QUFDL0MsY0FBTSxRQUFRLFVBQVUsV0FBVyxvQkFBb0I7QUFDdkQsY0FBTSxXQUFXLElBQUkscUJBQXFCLEdBQUcsUUFBUSxJQUFJLEdBQUcsUUFBUSxFQUFFO0FBQ3RFLGlCQUFTLGFBQWEsR0FBRyx1QkFBdUI7QUFDaEQsaUJBQVMsYUFBYSxNQUFNLDJCQUEyQjtBQUN2RCxpQkFBUyxhQUFhLEdBQUcsd0JBQXdCO0FBQ2pELFlBQUksWUFBWTtBQUNoQixZQUFJLFNBQVMsUUFBUSxRQUFRLElBQUksUUFBUSxFQUFFO0FBQUEsTUFDN0M7QUFDQSxVQUFJLFFBQVE7QUFHWixpQkFBVyxRQUFRLFNBQVMsT0FBTztBQUNqQyxZQUFJLEtBQUssZ0JBQWdCLEVBQUc7QUFDNUIsYUFBSyxLQUFLLElBQUksS0FBSyxLQUFLLE1BQU0sRUFBRztBQUVqQyxjQUFNLEtBQUssV0FBVyxLQUFLLElBQUksT0FBTztBQUN0QyxjQUFNLEtBQUssV0FBVyxLQUFLLElBQUksT0FBTztBQUN0QyxjQUFNLElBQUksS0FBSyxlQUFlO0FBQzlCLGNBQU0sV0FBVyxLQUFLLElBQUksV0FBVyxPQUFPLEtBQUssSUFBSSxRQUFRLFdBQVcsR0FBRztBQUMzRSxjQUFNLE1BQU0sS0FBSyxJQUFJLFFBQVEsTUFBTSxJQUFJLE9BQU8sS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUU5RCxZQUFJLEtBQUs7QUFDVCxZQUFJLGNBQWMsY0FDZCw4QkFDQTtBQUNKLFlBQUksWUFBWSxJQUFJO0FBQ3BCLFlBQUksWUFBWTtBQUVoQixjQUFNLEtBQUssS0FBSyxXQUFXLE1BQU07QUFDakMsY0FBTSxLQUFLLEtBQUssV0FBVyxNQUFNO0FBQ2pDLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxJQUFJLEVBQUU7QUFDakIsWUFBSSxPQUFPLElBQUksRUFBRTtBQUNqQixZQUFJLE9BQU87QUFHWCxjQUFNLE9BQU8sS0FBSyxJQUFJLEtBQUssV0FBVyxJQUFJO0FBQzFDLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxJQUFJLEtBQUssQ0FBQztBQUNyQixZQUFJLE9BQU8sS0FBSyxNQUFNLEtBQUssSUFBSTtBQUMvQixZQUFJLE9BQU8sS0FBSyxNQUFNLEtBQUssSUFBSTtBQUMvQixZQUFJLFVBQVU7QUFDZCxZQUFJLEtBQUs7QUFDVCxZQUFJLFFBQVE7QUFBQSxNQUNkO0FBQUEsSUFDRjtBQUFBLElBRVEsdUJBQ04sS0FDQSxPQUNBLE1BQ007QUFDTixZQUFNLEVBQUUsU0FBUyxTQUFTLFNBQVMsSUFBSSxLQUFLO0FBQzVDLFlBQU0sUUFBUSxNQUFNLE1BQU0sS0FBSyxJQUFJLE9BQU8sR0FBRztBQUU3QyxVQUFJLEtBQUs7QUFDVCxpQkFBVyxTQUFTLE9BQU87QUFDekIsY0FBTSxJQUFJLFVBQVUsTUFBTSxJQUFJO0FBQzlCLGNBQU0sSUFBSSxVQUFVLE1BQU0sSUFBSTtBQUM5QixZQUFJLFlBQVksc0JBQXNCLE9BQU8sT0FBTyxLQUFLO0FBQ3pELFlBQUksU0FBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLFdBQVcsR0FBRyxXQUFXLENBQUM7QUFDckQsWUFBSSxjQUFjLHVCQUF1QixPQUFPLE1BQU0sS0FBSztBQUMzRCxZQUFJLFlBQVk7QUFDaEIsWUFBSSxZQUFZLENBQUMsR0FBRyxDQUFDLENBQUM7QUFDdEIsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLEdBQUcsV0FBVyxHQUFHLFdBQVcsQ0FBQztBQUFBLE1BQ3pEO0FBQ0EsVUFBSSxZQUFZLENBQUMsQ0FBQztBQUNsQixVQUFJLFFBQVE7QUFBQSxJQUNkO0FBQUEsSUFFUSxZQUFZLE1BSWxCO0FBQ0EsVUFBSSxTQUFTLFlBQVk7QUFDdkIsZUFBTztBQUFBLFVBQ0wsUUFBUTtBQUFBLFVBQ1IsTUFBTTtBQUFBLFVBQ04sTUFBTTtBQUFBLFFBQ1I7QUFBQSxNQUNGO0FBQ0EsVUFBSSxTQUFTLFlBQVk7QUFDdkIsZUFBTztBQUFBLFVBQ0wsUUFBUTtBQUFBLFVBQ1IsTUFBTTtBQUFBLFVBQ04sTUFBTTtBQUFBLFFBQ1I7QUFBQSxNQUNGO0FBQ0EsYUFBTztBQUFBLFFBQ0wsUUFBUTtBQUFBLFFBQ1IsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsSUFFUSxpQkFDTixLQUNBLFVBQ0EsUUFDQSxTQUNBLE1BQ0EsWUFDTTtBQUNOLFlBQU0sRUFBRSxTQUFTLFNBQVMsU0FBUyxJQUFJLEtBQUs7QUFHNUMsaUJBQVcsQ0FBQyxLQUFLLEtBQUssS0FBSyxPQUFPLFFBQVEsR0FBRztBQUMzQyxZQUFJLENBQUMsTUFBTSxTQUFVO0FBQ3JCLGNBQU0sS0FBSyxXQUFXLE1BQU0sSUFBSSxPQUFPO0FBQ3ZDLGNBQU0sS0FBSyxXQUFXLE1BQU0sSUFBSSxPQUFPO0FBQ3ZDLGNBQU0sS0FBSyxRQUFRLFNBQVMsSUFBSSxHQUFHO0FBQ25DLGNBQU0sU0FBUyxLQUFLLFlBQVksSUFBSSxRQUFRLE1BQU07QUFFbEQsY0FBTSxNQUFPLE1BQU0sYUFBYSxLQUFLLEtBQU07QUFDM0MsY0FBTSxNQUFNLFdBQVc7QUFDdkIsY0FBTSxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUk7QUFDM0IsY0FBTSxLQUFLLENBQUMsS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUU1QixZQUFJLEtBQUs7QUFFVCxZQUFJLGNBQWMsT0FBTztBQUN6QixZQUFJLFlBQVk7QUFDaEIsWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLElBQUksS0FBSyxXQUFXLElBQUk7QUFDbkMsWUFBSSxPQUFPLEtBQUssS0FBSyxNQUFNLEtBQUssRUFBRTtBQUNsQyxZQUFJLE9BQU8sSUFBSSxLQUFLLFdBQVcsSUFBSTtBQUNuQyxZQUFJLE9BQU8sS0FBSyxLQUFLLE1BQU0sS0FBSyxFQUFFO0FBQ2xDLFlBQUksT0FBTztBQUdYLFlBQUksWUFBWTtBQUNoQixtQkFBVyxNQUFNLENBQUMsS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksR0FBRztBQUNqRCxjQUFJLFVBQVU7QUFDZCxjQUFJLElBQUksSUFBSSxLQUFLLElBQUksS0FBSyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ3hDLGNBQUksS0FBSztBQUFBLFFBQ1g7QUFHQSxZQUFJLFlBQVksSUFBSTtBQUNsQixjQUFJLFlBQVk7QUFDaEIsY0FBSSxPQUFPLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFdBQVcsSUFBSSxDQUFDLENBQUM7QUFDMUQsY0FBSSxZQUFZO0FBQ2hCLGNBQUksZUFBZTtBQUNuQixjQUFJLFNBQVMsR0FBRyxNQUFNLFVBQVUsUUFBSyxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQUEsUUFDdEQ7QUFDQSxZQUFJLFFBQVE7QUFBQSxNQUNkO0FBR0EsaUJBQVcsQ0FBQyxLQUFLLEtBQUssS0FBSyxPQUFPLFFBQVEsR0FBRztBQUMzQyxZQUFJLENBQUMsTUFBTSxXQUFZO0FBQ3ZCLGNBQU0sS0FBSyxXQUFXLE1BQU0sSUFBSSxPQUFPO0FBQ3ZDLGNBQU0sS0FBSyxXQUFXLE1BQU0sSUFBSSxPQUFPO0FBQ3ZDLGNBQU0sS0FBSyxRQUFRLFNBQVMsSUFBSSxHQUFHO0FBQ25DLGNBQU0sU0FBUyxLQUFLLFlBQVksSUFBSSxRQUFRLE1BQU07QUFHbEQsY0FBTSxVQUFVLEtBQUssS0FBSyxJQUFJLEdBQUcsR0FBRyxjQUFjLEdBQUcsSUFBSTtBQUN6RCxjQUFNLE1BQU0sS0FBSyxJQUFJLE9BQU8sTUFBTSxNQUFNLENBQUMsSUFBSTtBQUU3QyxZQUFJLEtBQUs7QUFDVCxZQUFJLFVBQVUsSUFBSSxLQUFLLFVBQVUsR0FBRztBQUdwQyxjQUFNLEtBQUssV0FBVztBQUN0QixjQUFNLEtBQUssV0FBVztBQUN0QixZQUFJLFlBQVksT0FBTztBQUN2QixZQUFJLGNBQWMsT0FBTztBQUN6QixZQUFJLFlBQVk7QUFDaEIsWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLEdBQUcsQ0FBQyxFQUFFO0FBQ2pCLFlBQUksaUJBQWlCLElBQUksQ0FBQyxLQUFLLE1BQU0sSUFBSSxLQUFLLElBQUk7QUFDbEQsWUFBSSxPQUFPLEtBQUssTUFBTSxFQUFFO0FBQ3hCLFlBQUksT0FBTyxDQUFDLEtBQUssTUFBTSxFQUFFO0FBQ3pCLFlBQUksT0FBTyxDQUFDLElBQUksS0FBSyxJQUFJO0FBQ3pCLFlBQUksaUJBQWlCLENBQUMsSUFBSSxDQUFDLEtBQUssTUFBTSxHQUFHLENBQUMsRUFBRTtBQUM1QyxZQUFJLFVBQVU7QUFDZCxZQUFJLEtBQUs7QUFDVCxZQUFJLE9BQU87QUFHWCxZQUFJLGNBQWM7QUFDbEIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxDQUFDLEtBQUssTUFBTSxDQUFDLEtBQUssSUFBSTtBQUNqQyxZQUFJLE9BQU8sS0FBSyxNQUFNLENBQUMsS0FBSyxJQUFJO0FBQ2hDLFlBQUksT0FBTyxDQUFDLEtBQUssTUFBTSxLQUFLLElBQUk7QUFDaEMsWUFBSSxPQUFPLEtBQUssTUFBTSxLQUFLLElBQUk7QUFDL0IsWUFBSSxPQUFPO0FBRVgsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUdBLGlCQUFXLENBQUMsS0FBSyxLQUFLLEtBQUssT0FBTyxRQUFRLEdBQUc7QUFDM0MsWUFBSSxNQUFNLGFBQWEsT0FBUTtBQUMvQixjQUFNLElBQUksVUFBVSxNQUFNLElBQUk7QUFDOUIsY0FBTSxJQUFJLFVBQVUsTUFBTSxJQUFJO0FBQzlCLGNBQU0sS0FBSyxRQUFRLFNBQVMsSUFBSSxHQUFHO0FBQ25DLGNBQU0sU0FBUyxLQUFLLFlBQVksSUFBSSxRQUFRLE1BQU07QUFDbEQsY0FBTSxXQUFXLE1BQU0sYUFBYTtBQUNwQyxjQUFNLE1BQU0sS0FBSyxJQUFJLEdBQUcsV0FBVyxJQUFJO0FBQ3ZDLGNBQU0sY0FDSixXQUFXLFVBQVUsTUFBTSxHQUFHLFNBQVMsYUFDbkMsS0FBSyxJQUFJLE9BQU8sS0FBSyxNQUFNLENBQUMsSUFBSSxNQUNoQztBQUVOLFlBQUksS0FBSztBQUNULFlBQUksVUFBVSxHQUFHLFdBQVc7QUFHNUIsWUFBSSxZQUFZLE9BQU87QUFDdkIsWUFBSSxTQUFTLElBQUksR0FBRyxJQUFJLEtBQUssV0FBVyxHQUFHLFdBQVcsTUFBTSxDQUFDO0FBRzdELFlBQUksY0FBYyxPQUFPO0FBQ3pCLFlBQUksWUFBWSxXQUFXLE1BQU07QUFDakMsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLEtBQUssV0FBVyxHQUFHLFdBQVcsTUFBTSxDQUFDO0FBRy9ELFlBQUksY0FBYyxXQUFXLFlBQVksT0FBTztBQUNoRCxZQUFJLFlBQVksV0FBVyxNQUFNO0FBQ2pDLGNBQU0sT0FBTyxJQUFJO0FBQ2pCLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sSUFBSSxHQUFHLElBQUk7QUFDdEIsWUFBSSxPQUFPLE1BQU0sSUFBSTtBQUNyQixZQUFJLE9BQU8sSUFBSSxXQUFXLEdBQUcsSUFBSTtBQUNqQyxZQUFJLFVBQVU7QUFFWixjQUFJLE9BQU8sSUFBSSxHQUFHLElBQUk7QUFDdEIsY0FBSSxPQUFPLE1BQU0sSUFBSTtBQUNyQixjQUFJLE9BQU8sSUFBSSxXQUFXLEdBQUcsSUFBSTtBQUFBLFFBQ25DO0FBQ0EsWUFBSSxPQUFPO0FBR1gsWUFBSSxZQUFZO0FBQ2hCLGNBQU0sU0FBUztBQUFBLFVBQ2IsQ0FBQyxJQUFJLEdBQUcsSUFBSTtBQUFBLFVBQ1osQ0FBQyxJQUFJLFdBQVcsR0FBRyxJQUFJO0FBQUEsVUFDdkIsQ0FBQyxJQUFJLEdBQUcsSUFBSTtBQUFBLFVBQ1osQ0FBQyxJQUFJLFdBQVcsR0FBRyxJQUFJO0FBQUEsVUFDdkIsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUNiO0FBQ0EsbUJBQVcsQ0FBQyxJQUFJLEVBQUUsS0FBSyxRQUFRO0FBQzdCLGNBQUksVUFBVTtBQUNkLGNBQUksSUFBSSxJQUFJLElBQUksV0FBVyxNQUFNLEtBQUssR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNwRCxjQUFJLEtBQUs7QUFBQSxRQUNYO0FBR0EsY0FBTSxRQUFRLE9BQU8sSUFBSSxTQUFTLE1BQU0sR0FBRyxNQUFNLElBQUksQ0FBQyxDQUFDO0FBQ3ZELGNBQU0sUUFBUSxPQUFPLElBQUksU0FBUyxNQUFNLEdBQUcsTUFBTSxJQUFJLENBQUMsQ0FBQztBQUN2RCxZQUFJLFNBQVMsTUFBTSxhQUFhLFFBQVE7QUFDdEMsY0FBSSxjQUFjLE9BQU87QUFDekIsY0FBSSxZQUFZO0FBQ2hCLGNBQUksVUFBVTtBQUNkLGNBQUksT0FBTyxJQUFJLEtBQUssQ0FBQztBQUNyQixjQUFJLE9BQU8sSUFBSSxLQUFLLElBQUk7QUFDeEIsY0FBSSxPQUFPLElBQUksV0FBVyxLQUFLLENBQUM7QUFDaEMsY0FBSSxPQUFPLElBQUksV0FBVyxLQUFLLElBQUk7QUFDbkMsY0FBSSxPQUFPO0FBQUEsUUFDYjtBQUNBLFlBQUksU0FBUyxNQUFNLGFBQWEsUUFBUTtBQUN0QyxjQUFJLGNBQWMsT0FBTztBQUN6QixjQUFJLFlBQVk7QUFDaEIsY0FBSSxVQUFVO0FBQ2QsY0FBSSxPQUFPLElBQUksS0FBSyxJQUFJO0FBQ3hCLGNBQUksT0FBTyxJQUFJLEtBQUssSUFBSSxRQUFRO0FBQ2hDLGNBQUksT0FBTyxJQUFJLFdBQVcsS0FBSyxJQUFJO0FBQ25DLGNBQUksT0FBTyxJQUFJLFdBQVcsS0FBSyxJQUFJLFFBQVE7QUFDM0MsY0FBSSxPQUFPO0FBQUEsUUFDYjtBQUVBLFlBQUksUUFBUTtBQUFBLE1BQ2Q7QUFBQSxJQUNGO0FBQUEsSUFFUSxZQUFZLEtBQStCLFlBQW1DO0FBQ3BGLFlBQU0sRUFBRSxTQUFTLElBQUksS0FBSztBQUMxQixpQkFBVyxRQUFRLFdBQVcsU0FBUztBQUNyQyxjQUFNLE1BQU0sS0FBSyxhQUFhLEtBQUssR0FBRyxLQUFLLENBQUM7QUFDNUMsWUFBSSxLQUFLO0FBQ1QsWUFBSSxVQUFVLElBQUksR0FBRyxJQUFJLENBQUM7QUFDMUIsWUFBSSxPQUFPLEtBQUssS0FBSztBQUVyQixZQUFJLEtBQUssU0FBUyxTQUFTO0FBQ3pCLGdCQUFNLElBQUksV0FBVztBQUNyQixnQkFBTSxJQUFJLFdBQVc7QUFFckIsY0FBSSxZQUFZLEtBQUssVUFBVSxZQUFZO0FBQzNDLGNBQUksY0FBYztBQUNsQixjQUFJLFlBQVk7QUFDaEIsY0FBSSxTQUFTLENBQUMsSUFBSSxHQUFHLENBQUMsSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUNqQyxjQUFJLFdBQVcsQ0FBQyxJQUFJLEdBQUcsQ0FBQyxJQUFJLEdBQUcsR0FBRyxDQUFDO0FBR25DLGNBQUksY0FBYztBQUNsQixjQUFJLFVBQVU7QUFDZCxjQUFJLE9BQU8sQ0FBQyxJQUFJLE1BQU0sQ0FBQyxJQUFJLENBQUM7QUFDNUIsY0FBSSxPQUFPLENBQUMsSUFBSSxNQUFNLElBQUksQ0FBQztBQUMzQixjQUFJLE9BQU8sSUFBSSxNQUFNLENBQUMsSUFBSSxDQUFDO0FBQzNCLGNBQUksT0FBTyxJQUFJLE1BQU0sSUFBSSxDQUFDO0FBQzFCLGNBQUksT0FBTztBQUdYLGNBQUksT0FBTyxDQUFDLEtBQUssS0FBSztBQUN0QixjQUFJLFlBQVk7QUFDaEIsY0FBSSxPQUFPLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFdBQVcsSUFBSSxDQUFDLENBQUM7QUFDMUQsY0FBSSxZQUFZO0FBQ2hCLGNBQUksZUFBZTtBQUNuQixjQUFJLFNBQVMsR0FBRyxLQUFLLFVBQVUsS0FBSyxHQUFHLENBQUMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUNuRCxPQUFPO0FBRUwsZ0JBQU0sSUFBSSxXQUFXO0FBQ3JCLGNBQUksWUFBWTtBQUNoQixjQUFJLGNBQWM7QUFDbEIsY0FBSSxZQUFZO0FBQ2hCLGNBQUksVUFBVTtBQUNkLGNBQUksT0FBTyxHQUFHLENBQUM7QUFDZixjQUFJLE9BQU8sQ0FBQyxJQUFJLEtBQUssQ0FBQyxJQUFJLEdBQUc7QUFDN0IsY0FBSSxPQUFPLENBQUMsSUFBSSxNQUFNLENBQUM7QUFDdkIsY0FBSSxPQUFPLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRztBQUM1QixjQUFJLFVBQVU7QUFDZCxjQUFJLEtBQUs7QUFDVCxjQUFJLE9BQU87QUFBQSxRQUNiO0FBQ0EsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLElBQ0Y7QUFBQSxJQUVRLGlCQUNOLEtBQ0EsVUFDQSxPQUNBLE1BQ0EsYUFDQSxRQUNBLE1BQ007QUFDTixZQUFNLE9BQU8sUUFBUSxVQUFVLE1BQU0sR0FBRyxNQUFNLENBQUM7QUFDL0MsVUFBSSxDQUFDLEtBQU07QUFDWCxZQUFNLEVBQUUsU0FBUyxTQUFTLFNBQVMsSUFBSSxLQUFLO0FBQzVDLFlBQU0sSUFBSSxVQUFVLE1BQU0sSUFBSTtBQUM5QixZQUFNLElBQUksVUFBVSxNQUFNLElBQUk7QUFDOUIsWUFBTSxVQUFVLEtBQUssWUFBWSxlQUFlLEtBQUssWUFBWTtBQUNqRSxZQUFNLFdBQVcsT0FBTyxJQUFJLFNBQVMsTUFBTSxHQUFHLE1BQU0sQ0FBQyxDQUFDO0FBRXRELFVBQUksUUFBUTtBQUNaLFVBQUksU0FBUyxTQUFTO0FBQ3BCLGdCQUFRLFFBQVEsUUFBUTtBQUFBLE1BQzFCLFdBQVcsU0FBUyxXQUFXO0FBQzdCLGdCQUFRO0FBQUEsTUFDVixXQUFXLFNBQVMsV0FBVyxTQUFTLFVBQVU7QUFDaEQsZ0JBQVE7QUFBQSxNQUNWLFdBQVcsU0FBUyxTQUFTO0FBQzNCLGdCQUFRLFFBQVEsWUFBWSxTQUFTLFVBQVU7QUFBQSxNQUNqRDtBQUVBLFlBQU0sUUFBUSxPQUFPLE9BQU8sS0FBSyxJQUFJLE9BQU8sQ0FBQztBQUM3QyxVQUFJLEtBQUs7QUFDVCxVQUFJLGNBQWMsUUFDZCx1QkFBdUIsT0FBTyxLQUFLLE1BQ25DO0FBQ0osVUFBSSxZQUFZLFFBQVEsNkJBQTZCO0FBQ3JELFVBQUksWUFBWTtBQUNoQixVQUFJLFNBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxXQUFXLEdBQUcsV0FBVyxDQUFDO0FBQ3JELFVBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxHQUFHLFdBQVcsR0FBRyxXQUFXLENBQUM7QUFHdkQsVUFBSSxTQUFTLFdBQVcsT0FBTztBQUM3QixjQUFNLEtBQUssSUFBSSxXQUFXO0FBQzFCLGNBQU0sS0FBSyxJQUFJLFdBQVc7QUFDMUIsY0FBTSxNQUFPLGNBQWMsS0FBSyxLQUFNO0FBQ3RDLGNBQU0sTUFBTSxXQUFXO0FBQ3ZCLFlBQUksY0FBYztBQUNsQixZQUFJLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQztBQUN0QixZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sSUFBSSxLQUFLLFdBQVcsSUFBSTtBQUNuQyxZQUFJLE9BQU8sS0FBSyxLQUFLLElBQUksR0FBRyxJQUFJLE1BQU0sTUFBTSxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRztBQUNwRSxZQUFJLE9BQU8sSUFBSSxLQUFLLFdBQVcsSUFBSTtBQUNuQyxZQUFJLE9BQU8sS0FBSyxLQUFLLElBQUksR0FBRyxJQUFJLE1BQU0sTUFBTSxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRztBQUNwRSxZQUFJLE9BQU87QUFDWCxZQUFJLFlBQVksQ0FBQyxDQUFDO0FBQUEsTUFDcEI7QUFDQSxVQUFJLFFBQVE7QUFBQSxJQUNkO0FBQUEsSUFFUSxrQkFBa0IsS0FBK0IsT0FBa0IsTUFBb0I7QUFDN0YsWUFBTSxNQUFNLEtBQUssYUFBYSxNQUFNLEdBQUcsTUFBTSxDQUFDO0FBQzlDLFlBQU0sRUFBRSxTQUFTLElBQUksS0FBSztBQUMxQixZQUFNLFFBQVEsSUFBSSxPQUFPLEtBQUssSUFBSSxPQUFPLENBQUM7QUFFMUMsVUFBSSxLQUFLO0FBQ1QsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixVQUFJLFVBQVU7QUFDZCxVQUFJLElBQUksSUFBSSxHQUFHLElBQUksR0FBRyxXQUFXLE9BQU8sT0FBTyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQzdELFVBQUksT0FBTztBQUVYLFVBQUksWUFBWTtBQUNoQixVQUFJLE9BQU87QUFDWCxVQUFJLFlBQVk7QUFDaEIsVUFBSSxlQUFlO0FBQ25CLFVBQUksU0FBUyxjQUFjLElBQUksR0FBRyxJQUFJLElBQUksV0FBVyxJQUFJO0FBQ3pELFVBQUksUUFBUTtBQUFBLElBQ2Q7QUFBQSxJQUVRLGdCQUFnQixLQUErQixNQUFvQjtBQUN6RSxZQUFNLEVBQUUsU0FBUyxTQUFTLE9BQU8sSUFBSSxLQUFLO0FBQzFDLFVBQUksVUFBVSxHQUFJO0FBQ2xCLFlBQU0sS0FBSyxVQUFVO0FBQ3JCLFlBQU0sS0FBSyxVQUFVLFNBQVM7QUFFOUIsVUFBSSxLQUFLO0FBQ1QsVUFBSSxVQUFVLElBQUksRUFBRTtBQUNwQixVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksVUFBVTtBQUNkLFVBQUksSUFBSSxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ2hDLFVBQUksT0FBTztBQUdYLFVBQUksWUFBWTtBQUNoQixVQUFJLFVBQVU7QUFDZCxVQUFJLE9BQU8sR0FBRyxHQUFHO0FBQ2pCLFVBQUksT0FBTyxHQUFHLEVBQUU7QUFDaEIsVUFBSSxPQUFPLEdBQUcsRUFBRTtBQUNoQixVQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLFVBQUksVUFBVTtBQUNkLFVBQUksS0FBSztBQUdULFVBQUksWUFBWSxzQkFBc0IsT0FBTyxPQUFPLEtBQUssSUFBSSxPQUFPLEdBQUcsQ0FBQztBQUN4RSxVQUFJLE9BQU87QUFDWCxVQUFJLFlBQVk7QUFDaEIsVUFBSSxlQUFlO0FBQ25CLFVBQUksU0FBUyxLQUFLLEdBQUcsR0FBRztBQUN4QixVQUFJLFNBQVMsUUFBUSxHQUFHLEVBQUU7QUFDMUIsVUFBSSxRQUFRO0FBQUEsSUFDZDtBQUFBLEVBQ0Y7OztBQ3g1Qk8sTUFBTSxjQUFOLE1BQWtCO0FBQUEsSUFDZjtBQUFBLElBRUEsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3hELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFFaEQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQ3pELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFFcEQsWUFBWSxTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDckQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFFNUMsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsaUJBQWlCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUUxRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsa0JBQWtCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQSxJQUM1RCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3hELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBRXpELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBRTlELFlBQVksV0FBd0I7QUFDbEMsV0FBSyxLQUFLO0FBQ1YsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssa0JBQWtCO0FBQUEsSUFDekI7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxZQUFNLGVBQWUsQ0FBQyxLQUFLLGFBQWEsVUFBVSxTQUFTLFFBQVE7QUFDbkUsWUFBTSxTQUFTLGdCQUFnQixLQUFLLGVBQWU7QUFDbkQsV0FBSyxRQUFRLFVBQVUsT0FBTyxhQUFhLE1BQU07QUFBQSxJQUNuRDtBQUFBLElBRVEsYUFBbUI7QUFDekIsZUFBUyxlQUFlLFdBQVcsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3BFLGFBQUssR0FBRyxRQUFRO0FBQUEsTUFDbEIsQ0FBQztBQUVELFdBQUssY0FBYyxpQkFBb0MsV0FBVyxFQUFFLFFBQVEsQ0FBQyxRQUFRO0FBQ25GLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxlQUFLLEdBQUcsWUFBWTtBQUNwQixnQkFBTSxNQUFNLE9BQU8sSUFBSSxRQUFRLFlBQVksQ0FBQztBQUM1QyxlQUFLLEdBQUcsaUJBQWlCLEdBQUc7QUFBQSxRQUM5QixDQUFDO0FBQUEsTUFDSCxDQUFDO0FBRUQsZUFBUyxpQkFBb0MsV0FBVyxFQUFFLFFBQVEsQ0FBQyxRQUFRO0FBQ3pFLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxlQUFLLEdBQUcsWUFBWTtBQUNwQixnQkFBTSxPQUFPLElBQUksUUFBUTtBQUN6QixlQUFLLEdBQUcsYUFBYSxJQUFJO0FBQUEsUUFDM0IsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUVELFdBQUssWUFBWSxpQkFBaUIsU0FBUyxNQUFNO0FBQy9DLGNBQU0sTUFBTSxPQUFPLEtBQUssWUFBWSxLQUFLO0FBQ3pDLGFBQUssY0FBYyxjQUFjLEdBQUcsR0FBRztBQUN2QyxhQUFLLEdBQUcsb0JBQW9CLEdBQUc7QUFBQSxNQUNqQyxDQUFDO0FBRUQsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU07QUFDNUMsYUFBSyxHQUFHLFlBQVk7QUFDcEIsYUFBSyxHQUFHLG1CQUFtQjtBQUFBLE1BQzdCLENBQUM7QUFFRCxXQUFLLFlBQVksaUJBQWlCLFVBQVUsTUFBTTtBQUNoRCxhQUFLLEdBQUcsWUFBWTtBQUNwQixhQUFLLEdBQUcsaUJBQWlCLEtBQUssWUFBWSxLQUF5QjtBQUFBLE1BQ3JFLENBQUM7QUFFRCxXQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTTtBQUMzQyxhQUFLLEdBQUcsVUFBVTtBQUFBLE1BQ3BCLENBQUM7QUFFRCxlQUFTLGVBQWUsV0FBVyxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDcEUsYUFBSyxHQUFHLFlBQVk7QUFDcEIsYUFBSyxHQUFHLGNBQWM7QUFBQSxNQUN4QixDQUFDO0FBRUQsV0FBSyxRQUFRLGlCQUFpQixTQUFTLE1BQU07QUFDM0MsYUFBSyxHQUFHLGFBQWE7QUFBQSxNQUN2QixDQUFDO0FBRUQsZUFBUyxlQUFlLGNBQWMsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3ZFLGFBQUssR0FBRyxZQUFZO0FBQ3BCLGFBQUssR0FBRyxlQUFlO0FBQUEsTUFDekIsQ0FBQztBQUVELGVBQVMsZUFBZSxnQkFBZ0IsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3pFLGFBQUssR0FBRyxZQUFZO0FBQ3BCLGFBQUssWUFBWTtBQUNqQixhQUFLLEdBQUcsZUFBZTtBQUFBLE1BQ3pCLENBQUM7QUFFRCxlQUFTLGVBQWUsa0JBQWtCLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUMzRSxhQUFLLEdBQUcsWUFBWTtBQUNwQixhQUFLLFdBQVc7QUFDaEIsYUFBSyxHQUFHLGNBQWM7QUFBQSxNQUN4QixDQUFDO0FBRUQsV0FBSyxjQUFjLGlCQUFpQixTQUFTLE1BQU07QUFDakQsYUFBSyxHQUFHLFlBQVk7QUFDcEIsYUFBSyxXQUFXO0FBQ2hCLGFBQUssR0FBRyxlQUFlO0FBQUEsTUFDekIsQ0FBQztBQUVELGVBQVMsZUFBZSxjQUFjLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN2RSxhQUFLLEdBQUcsWUFBWTtBQUNwQixhQUFLLGNBQWMsVUFBVSxJQUFJLFNBQVM7QUFDMUMsYUFBSyxrQkFBa0I7QUFBQSxNQUN6QixDQUFDO0FBRUQsZUFBUyxlQUFlLG9CQUFvQixFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDN0UsYUFBSyxHQUFHLFlBQVk7QUFDcEIsYUFBSyxjQUFjLFVBQVUsT0FBTyxTQUFTO0FBQzdDLGFBQUssa0JBQWtCO0FBQUEsTUFDekIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixXQUFLLGFBQWEsWUFBWTtBQUM5QixpQkFBVyxTQUFTLGtCQUFrQjtBQUNwQyxjQUFNLE1BQU0sU0FBUyxjQUFjLEtBQUs7QUFDeEMsWUFBSSxZQUFZO0FBQ2hCLFlBQUksWUFBWTtBQUFBO0FBQUEsd0NBRWtCLE1BQU0sSUFBSTtBQUFBLHVDQUNYLE1BQU0sUUFBUTtBQUFBO0FBQUEsbUNBRWxCLE1BQU0sWUFBWTtBQUFBLHdEQUNHLE1BQU0sU0FBUyxxQkFBcUIsTUFBTSxnQkFBZ0I7QUFBQTtBQUU1RyxhQUFLLGFBQWEsWUFBWSxHQUFHO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsSUFFTyxnQkFBZ0IsU0FBd0I7QUFDN0MsV0FBSyxhQUFhLFVBQVUsT0FBTyxVQUFVLENBQUMsT0FBTztBQUNyRCxXQUFLLGtCQUFrQjtBQUFBLElBQ3pCO0FBQUEsSUFFTyxtQkFBbUIsV0FBbUIsTUFBc0I7QUFDakUsV0FBSyxjQUFjLGlCQUFvQyxXQUFXLEVBQUUsUUFBUSxDQUFDLFFBQVE7QUFDbkYsY0FBTSxNQUFNLE9BQU8sSUFBSSxRQUFRLFlBQVksQ0FBQztBQUM1QyxjQUFNLEtBQUssVUFBVSxHQUFHO0FBQ3hCLGNBQU0sUUFBUSxLQUFLLFVBQVUsR0FBRyxFQUFFLEtBQUs7QUFDdkMsY0FBTSxXQUFXLFFBQVEsSUFBSSw0QkFBNEIsU0FBSSxPQUFPLEtBQUssQ0FBQyxZQUFZO0FBQ3RGLFlBQUksWUFBWSxHQUFHLEdBQUcsSUFBSSxHQUFHLFFBQVE7QUFDckMsWUFBSSxVQUFVLE9BQU8sVUFBVSxRQUFRLFNBQVM7QUFBQSxNQUNsRCxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8scUJBQ0wsVUFDQSxZQUNBLGFBQ0EsWUFDQSxVQUNNO0FBQ04sWUFBTSxRQUFvQixDQUFDLFdBQVcsU0FBUyxVQUFVLFNBQVMsT0FBTztBQUN6RSxpQkFBVyxLQUFLLE9BQU87QUFDckIsY0FBTSxNQUFNLFNBQVMsZUFBZSxRQUFRLENBQUMsRUFBRTtBQUMvQyxZQUFJLENBQUMsSUFBSztBQUNWLGNBQU0sV0FBVyxTQUFTLGNBQWMsU0FBUyxDQUFDO0FBQ2xELFlBQUksVUFBVSxPQUFPLFVBQVUsQ0FBQyxRQUFRO0FBQ3hDLFlBQUksVUFBVSxPQUFPLFVBQVUsTUFBTSxVQUFVO0FBQUEsTUFDakQ7QUFFQSxZQUFNLFdBQVcsU0FBUyxjQUFjLFNBQVMsT0FBTztBQUN4RCxXQUFLLFVBQVUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxRQUFRO0FBQ25ELFdBQUssWUFBWSxRQUFRLE9BQU8sV0FBVztBQUMzQyxXQUFLLGNBQWMsY0FBYyxHQUFHLFdBQVc7QUFFL0MsV0FBSyxTQUFTLFVBQVUsT0FBTyxVQUFVLENBQUMsU0FBUyxrQkFBa0I7QUFDckUsV0FBSyxTQUFTLFVBQVUsT0FBTyxVQUFVLFVBQVU7QUFDbkQsV0FBSyxTQUFTLGNBQWMsYUFBYSxvQkFBb0I7QUFFN0QsV0FBSyxhQUFhLFVBQVUsT0FBTyxVQUFVLENBQUMsU0FBUyxnQkFBZ0I7QUFDdkUsV0FBSyxZQUFZLFFBQVE7QUFBQSxJQUMzQjtBQUFBLElBRU8sY0FBYyxTQUF3QixTQUF3QjtBQUNuRSxXQUFLLFFBQVEsY0FBYyxHQUFHLFFBQVEsZ0JBQWdCLE1BQU0sUUFBUSxnQkFBZ0I7QUFDcEYsV0FBSyxRQUFRLFlBQ1gsbUJBQ0MsUUFBUSxvQkFBb0IsUUFBUSxtQkFBbUIsTUFDcEQsU0FDQSxRQUFRLG9CQUFvQixRQUFRLG1CQUNsQyxhQUNBO0FBRVIsV0FBSyxTQUFTLGNBQWMsR0FBRyxRQUFRLGVBQWUsT0FBTyxRQUFRLFdBQVc7QUFDaEYsV0FBSyxTQUFTLFlBQ1osbUJBQ0MsUUFBUSxtQkFBbUIsUUFBUSxjQUFjLE9BQzlDLFNBQ0EsUUFBUSxtQkFBbUIsUUFBUSxjQUNqQyxhQUNBO0FBRVIsV0FBSyxTQUFTLGNBQWMsR0FBRyxRQUFRLGdCQUFnQjtBQUN2RCxXQUFLLFNBQVMsWUFBWTtBQUUxQixXQUFLLFVBQVUsY0FBYyxHQUFHLFFBQVEsYUFBYSxRQUFRLENBQUMsQ0FBQztBQUMvRCxXQUFLLFVBQVUsWUFDYixtQkFDQyxRQUFRLGdCQUFnQixRQUFRLHVCQUM3QixTQUNBLFFBQVEsZ0JBQWdCLElBQ3RCLGFBQ0E7QUFFUixXQUFLLFVBQVUsY0FBYyxHQUFHLFFBQVEsVUFBVSxNQUFNLFFBQVEsV0FBVztBQUMzRSxXQUFLLFVBQVUsVUFBVSxPQUFPLFFBQVEsUUFBUSxhQUFhLFFBQVEsV0FBVztBQUVoRixXQUFLLFFBQVEsY0FBYyxVQUFVLGVBQWU7QUFDcEQsV0FBSyxRQUFRLFdBQVc7QUFBQSxJQUMxQjtBQUFBLElBRU8sZUFBZSxNQUFpQztBQUNyRCxVQUFJLENBQUMsTUFBTTtBQUNULGFBQUssVUFBVSxVQUFVLE9BQU8sU0FBUztBQUN6QyxhQUFLLFFBQVEsVUFBVSxPQUFPLGFBQWE7QUFDM0M7QUFBQSxNQUNGO0FBQ0EsV0FBSyxVQUFVLFVBQVUsSUFBSSxTQUFTO0FBQ3RDLFdBQUssU0FBUyxjQUFjLEtBQUs7QUFDakMsV0FBSyxRQUFRLGNBQWMsS0FBSztBQUNoQyxXQUFLLFFBQVEsY0FBYyxLQUFLO0FBQ2hDLFdBQUssUUFBUSxVQUFVLE9BQU8sZUFBZSxLQUFLLG9CQUFvQixNQUFNO0FBQUEsSUFDOUU7QUFBQSxJQUVPLFlBQVksSUFBcUI7QUFDdEMsWUFBTSxPQUFPLGdCQUFnQixFQUFFO0FBQy9CLFVBQUksQ0FBQyxLQUFNO0FBQ1gsV0FBSyxhQUFhLGNBQWMsS0FBSztBQUNyQyxXQUFLLGFBQWEsY0FBYyxLQUFLO0FBQ3JDLFdBQUssYUFBYSxjQUFjLEtBQUs7QUFDckMsV0FBSyxhQUFhLGNBQWMsS0FBSztBQUNyQyxXQUFLLFlBQVksY0FBYyxLQUFLO0FBQ3BDLFdBQUssZUFBZSxjQUFjLEtBQUs7QUFDdkMsV0FBSyxhQUFhLFVBQVUsSUFBSSxTQUFTO0FBQ3pDLFdBQUssa0JBQWtCO0FBQUEsSUFDekI7QUFBQSxJQUVPLGNBQW9CO0FBQ3pCLFdBQUssYUFBYSxVQUFVLE9BQU8sU0FBUztBQUM1QyxXQUFLLGtCQUFrQjtBQUFBLElBQ3pCO0FBQUEsSUFFTyxpQkFBMEI7QUFDL0IsYUFDRSxLQUFLLGFBQWEsVUFBVSxTQUFTLFNBQVMsS0FDOUMsS0FBSyxZQUFZLFVBQVUsU0FBUyxTQUFTLEtBQzdDLEtBQUssY0FBYyxVQUFVLFNBQVMsU0FBUztBQUFBLElBRW5EO0FBQUEsSUFFTyxXQUFXLFFBUVQ7QUFDUCxZQUFNLEVBQUUsUUFBUSxPQUFPLFdBQVcsVUFBVSxlQUFlLFNBQVMsU0FBUyxJQUFJO0FBQ2pGLFdBQUssWUFBWSxjQUFjLFNBQVMsd0JBQXdCO0FBQ2hFLFdBQUssWUFBWSxjQUFjLFNBQzNCLEdBQUcsU0FBUyxJQUFJLGFBQ2hCO0FBQ0osV0FBSyxZQUFZLGNBQWMsU0FBUyxTQUFJLE9BQU8sS0FBSyxJQUFJLFNBQUksT0FBTyxJQUFJLEtBQUssSUFBSTtBQUNwRixXQUFLLGdCQUFnQixjQUFjO0FBRW5DLFVBQUksY0FBYyxTQUFTO0FBQzNCLFVBQUksU0FBUyxrQkFBa0I7QUFDN0IsY0FBTSxhQUNKLGFBQWEsZUFDVCw4QkFDQSxhQUFhLGdCQUNYLDJCQUNBO0FBQ1IsdUJBQWUsMEJBQTBCLFVBQVUsaUJBQWlCLFFBQVEsZUFBZSxpQkFBaUIsUUFBUSxnQkFBZ0I7QUFBQSxNQUN0STtBQUNBLFdBQUssY0FBYyxjQUFjO0FBQ2pDLFdBQUssV0FBVyxjQUFjLFNBQVM7QUFFdkMsWUFBTSxVQUFVLGdCQUFnQixVQUFVLFNBQVM7QUFDbkQsV0FBSyxjQUFjLE1BQU0sVUFBVSxTQUFTLGlCQUFpQjtBQUM3RCxXQUFLLGNBQWMsY0FBYyxVQUFVLHlCQUFvQjtBQUMvRCxXQUFLLFlBQVksVUFBVSxJQUFJLFNBQVM7QUFDeEMsV0FBSyxrQkFBa0I7QUFBQSxJQUN6QjtBQUFBLElBRU8sYUFBbUI7QUFDeEIsV0FBSyxZQUFZLFVBQVUsT0FBTyxTQUFTO0FBQzNDLFdBQUssa0JBQWtCO0FBQUEsSUFDekI7QUFBQSxJQUVPLGlCQUFpQixPQUFzQjtBQUM1QyxXQUFLLFFBQVEsY0FBYyxRQUFRLGVBQWU7QUFBQSxJQUNwRDtBQUFBLEVBQ0Y7OztBQ2xWQSxNQUFNLGVBQXlCO0FBQUEsSUFDN0IsZUFBZTtBQUFBLElBQ2Ysb0JBQW9CLENBQUM7QUFBQSxJQUNyQixXQUFXLENBQUM7QUFBQSxJQUNaLGNBQWMsQ0FBQztBQUFBLElBQ2YsbUJBQW1CO0FBQUEsSUFDbkIsV0FBVztBQUFBLEVBQ2I7QUFFQSxNQUFNLGlCQUFOLE1BQXFCO0FBQUEsSUFDWDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxRQUFRLFlBQVksRUFBRSxXQUFXLE1BQU0sV0FBVyxLQUFLLENBQUM7QUFBQSxJQUV4RCxTQUFxQjtBQUFBLElBQ3JCLE9BQWlCLGdCQUFnQixZQUFZO0FBQUEsSUFDN0MsZ0JBQWdCO0FBQUEsSUFDaEIsU0FBUyxvQkFBSSxJQUF5QjtBQUFBLElBQ3RDLGFBQXVCO0FBQUEsSUFDdkIsY0FBYztBQUFBLElBQ2Qsb0JBQW9CO0FBQUEsSUFDcEIsV0FBNkI7QUFBQSxJQUM3QixZQUE4QjtBQUFBLElBQzlCLGdCQUFnQjtBQUFBLElBQ2hCLGlCQUFpQjtBQUFBLElBRWpCLGlCQUFpQjtBQUFBLElBQ2pCLGVBQWU7QUFBQSxJQUNmLGdCQUFnQjtBQUFBLElBQ2hCLFNBQVM7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxJQUNkLFFBQVE7QUFBQSxJQUVSO0FBQUEsSUFDQSxhQUE4QixLQUFLLHFCQUFxQjtBQUFBLElBRWhFLGNBQWM7QUFDWixXQUFLLFNBQVMsU0FBUyxlQUFlLGtCQUFrQjtBQUN4RCxXQUFLLFdBQVcsSUFBSSxrQkFBa0IsS0FBSyxNQUFNO0FBQ2pELFdBQUssVUFBVTtBQUFBLFFBQ2IsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLE1BQ1A7QUFFQSxXQUFLLEtBQUssSUFBSSxZQUFZO0FBQUEsUUFDeEIsU0FBUyxNQUFNLEtBQUssVUFBVTtBQUFBLFFBQzlCLGtCQUFrQixDQUFDLFFBQVEsS0FBSyxhQUFhLEdBQUc7QUFBQSxRQUNoRCxjQUFjLENBQUMsU0FBUyxLQUFLLFdBQVcsSUFBSTtBQUFBLFFBQzVDLHFCQUFxQixDQUFDLFVBQVUsS0FBSyxlQUFlLEtBQUs7QUFBQSxRQUN6RCxvQkFBb0IsTUFBTSxLQUFLLGlCQUFpQjtBQUFBLFFBQ2hELGtCQUFrQixDQUFDLFVBQVUsS0FBSyxZQUFZLEtBQUs7QUFBQSxRQUNuRCxXQUFXLE1BQU0sS0FBSyxjQUFjO0FBQUEsUUFDcEMsZUFBZSxNQUFNLEtBQUssWUFBWTtBQUFBLFFBQ3RDLGNBQWMsTUFBTSxLQUFLLFdBQVc7QUFBQSxRQUNwQyxnQkFBZ0IsTUFBTSxLQUFLLGVBQWU7QUFBQSxRQUMxQyxnQkFBZ0IsTUFBTTtBQUFBLFFBQUM7QUFBQSxRQUN2QixlQUFlLE1BQU07QUFDbkIsZUFBSyxhQUFhLEtBQUsscUJBQXFCO0FBQzVDLGVBQUssWUFBWTtBQUFBLFFBQ25CO0FBQUEsUUFDQSxnQkFBZ0IsTUFBTTtBQUNwQixnQkFBTSxRQUFRLEtBQUssZ0JBQWdCLEtBQUssVUFBVTtBQUNsRCxlQUFLLGFBQWEsSUFBSTtBQUFBLFFBQ3hCO0FBQUEsUUFDQSxhQUFhLE1BQU0sS0FBSyxRQUFRLE9BQU87QUFBQSxNQUN6QyxDQUFDO0FBRUQsV0FBSyxVQUFVO0FBQ2YsV0FBSyxhQUFhO0FBQ2xCLFdBQUssVUFBVTtBQUFBLElBQ2pCO0FBQUEsSUFFQSxJQUFZLGtCQUFrQjtBQUM1QixhQUFPLFVBQVUsS0FBSyxhQUFhO0FBQUEsSUFDckM7QUFBQSxJQUVRLHVCQUF3QztBQUM5QyxhQUFPO0FBQUEsUUFDTCxRQUFRO0FBQUEsUUFDUixTQUFTO0FBQUEsUUFDVCxVQUFVO0FBQUEsUUFDVixhQUFhO0FBQUEsUUFDYixtQkFBbUI7QUFBQSxRQUNuQixTQUFTLENBQUM7QUFBQSxRQUNWLFVBQVU7QUFBQSxRQUNWLFFBQVE7QUFBQSxRQUNSLGdCQUFnQjtBQUFBLFFBQ2hCLGFBQWE7QUFBQSxRQUNiLE9BQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUFBLElBRUEsTUFBYyxZQUEyQjtBQUV2QyxVQUFJO0FBQ0YsY0FBTSxTQUFTLE1BQU0sVUFBb0IsdUJBQXVCLFlBQVk7QUFDNUUsWUFBSSxVQUFVLE9BQU8sV0FBVyxVQUFVO0FBQ3hDLGVBQUssT0FBTztBQUFBLFlBQ1YsR0FBRyxnQkFBZ0IsWUFBWTtBQUFBLFlBQy9CLEdBQUc7QUFBQSxZQUNILG9CQUFvQixNQUFNLFFBQVEsT0FBTyxrQkFBa0IsSUFDdkQsT0FBTyxxQkFDUCxDQUFDO0FBQUEsWUFDTCxXQUNFLE9BQU8sYUFBYSxPQUFPLE9BQU8sY0FBYyxXQUFXLE9BQU8sWUFBWSxDQUFDO0FBQUEsWUFDakYsY0FBYyxNQUFNLFFBQVEsT0FBTyxZQUFZLElBQUksT0FBTyxlQUFlLENBQUM7QUFBQSxZQUMxRSxXQUFXLE9BQU8sU0FBUyxPQUFPLFNBQVMsSUFBSSxPQUFPLFlBQVk7QUFBQSxVQUNwRTtBQUNBLGVBQUssUUFBUSxLQUFLLEtBQUs7QUFBQSxRQUN6QjtBQUFBLE1BQ0YsUUFBUTtBQUNOLGFBQUssT0FBTyxnQkFBZ0IsWUFBWTtBQUFBLE1BQzFDO0FBRUEsdUJBQWlCLE9BQU8sRUFBRSxxQkFBcUIsS0FBSyxLQUFLLElBQUksRUFBRSxZQUFZLEtBQU0sQ0FBQztBQUdsRixXQUFLLEtBQUssTUFBTSxLQUFLO0FBQUEsUUFDbkIsS0FBSztBQUFBLFFBQ0wsT0FBTztBQUFBLFFBQ1AsT0FBTztBQUFBLFFBQ1AsT0FBTztBQUFBLFFBQ1AsUUFBUTtBQUFBLFFBQ1IsT0FBTztBQUFBLFFBQ1AsUUFBUTtBQUFBLFFBQ1IsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLE1BQ1IsQ0FBQztBQUdELFVBQUksU0FBUyxPQUFPLE9BQU87QUFDekIsY0FBTSxTQUFTLE1BQU0sTUFBTSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUMzQztBQUdBLFdBQUssdUJBQXVCO0FBQzVCLFdBQUssYUFBYTtBQUNsQixXQUFLLEdBQUcsbUJBQW1CLEtBQUssZUFBZSxLQUFLLElBQUk7QUFDeEQsV0FBSyxHQUFHO0FBQUEsUUFDTixLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsTUFDUDtBQUNBLFdBQUssWUFBWTtBQUVqQixXQUFLLGNBQWMsWUFBWSxJQUFJO0FBQ25DLDRCQUFzQixDQUFDLFFBQVEsS0FBSyxLQUFLLEdBQUcsQ0FBQztBQUFBLElBQy9DO0FBQUEsSUFFUSx5QkFBK0I7QUFDckMsV0FBSyxPQUFPLE1BQU07QUFDbEIsWUFBTSxJQUFJLEtBQUssZ0JBQWdCLGFBQWE7QUFDNUMsZUFBUyxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDM0IsY0FBTSxhQUFhLE1BQU0sS0FBSyxNQUFNO0FBQ3BDLGFBQUssT0FBTyxJQUFJLFNBQVMsR0FBRyxDQUFDLEdBQUc7QUFBQSxVQUM5QjtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQSxVQUFVO0FBQUEsVUFDVixVQUFVO0FBQUEsVUFDVixZQUFZO0FBQUEsUUFDZCxDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLGNBQW9CO0FBQzFCLFVBQUksS0FBSyxjQUFlO0FBQ3hCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssTUFBTSxPQUFPO0FBQ2xCLFdBQUssTUFBTSxRQUFRLE9BQU8sRUFBRSxNQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQ25FLFdBQUssR0FBRyxpQkFBaUIsS0FBSyxNQUFNLFFBQVEsQ0FBQztBQUFBLElBQy9DO0FBQUEsSUFFUSxRQUFRLEtBQW1CO0FBQ2pDLFVBQUksQ0FBQyxLQUFLLGNBQWU7QUFDekIsV0FBSyxNQUFNLFFBQVEsS0FBSyxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQUEsSUFDMUM7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLFdBQUssWUFBWTtBQUNqQixXQUFLLE1BQU0sV0FBVztBQUN0QixXQUFLLEdBQUcsaUJBQWlCLEtBQUssTUFBTSxRQUFRLENBQUM7QUFBQSxJQUMvQztBQUFBLElBRU8sWUFBa0I7QUFDdkIsV0FBSyxZQUFZO0FBQ2pCLFdBQUssUUFBUSxPQUFPO0FBQ3BCLFdBQUssU0FBUztBQUNkLFdBQUssR0FBRyxnQkFBZ0IsS0FBSztBQUM3QixXQUFLLGFBQWEsR0FBRyxJQUFJO0FBQUEsSUFDM0I7QUFBQSxJQUVPLGFBQWEsT0FBZSxZQUFZLE9BQWE7QUFDMUQsWUFBTSxZQUFZLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxVQUFVLFNBQVMsR0FBRyxLQUFLLENBQUM7QUFDbkUsV0FBSyxnQkFBZ0I7QUFDckIsWUFBTSxLQUFLLEtBQUs7QUFFaEIsV0FBSyxPQUFPLE1BQU07QUFDbEIsV0FBSyxhQUFhLEtBQUsscUJBQXFCO0FBQzVDLFdBQUssYUFBYSxHQUFHLGNBQWMsQ0FBQyxLQUFLO0FBQ3pDLFdBQUssb0JBQW9CLEdBQUc7QUFDNUIsV0FBSyxXQUFXLEdBQUcsbUJBQW1CLGVBQWU7QUFDckQsV0FBSyxjQUFjO0FBRW5CLFdBQUssU0FBUyxxQkFBcUIsRUFBRTtBQUNyQyxXQUFLLEdBQUcsbUJBQW1CLEtBQUssZUFBZSxLQUFLLElBQUk7QUFDeEQsV0FBSyxHQUFHO0FBQUEsUUFDTjtBQUFBLFFBQ0EsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLE1BQ1A7QUFDQSxXQUFLLFlBQVk7QUFHakIsVUFBSSxjQUFjLEtBQUssQ0FBQyxLQUFLLEtBQUsscUJBQXFCLFdBQVc7QUFDaEUsYUFBSyxpQkFBaUI7QUFDdEIsYUFBSyxlQUFlO0FBQ3BCLGFBQUssR0FBRyxlQUFlLGVBQWUsQ0FBQyxDQUFDO0FBQUEsTUFDMUMsT0FBTztBQUNMLGFBQUssaUJBQWlCO0FBQ3RCLGFBQUssR0FBRyxlQUFlLElBQUk7QUFFM0IsYUFBSyxvQkFBb0IsR0FBRyxZQUFZO0FBQUEsTUFDMUM7QUFBQSxJQUNGO0FBQUEsSUFFUSxvQkFBb0IsSUFBcUI7QUFDL0MsVUFBSSxLQUFLLEtBQUssYUFBYSxTQUFTLEVBQUUsRUFBRztBQUN6QyxXQUFLLEtBQUssYUFBYSxLQUFLLEVBQUU7QUFDOUIsV0FBSyxVQUFVLHVCQUF1QixLQUFLLElBQUk7QUFDL0MsV0FBSyxHQUFHLFlBQVksRUFBRTtBQUFBLElBQ3hCO0FBQUEsSUFFUSxXQUFXLE1BQXNCO0FBQ3ZDLFVBQUksQ0FBQyxLQUFLLGdCQUFnQixjQUFjLFNBQVMsSUFBSSxFQUFHO0FBQ3hELFdBQUssYUFBYTtBQUNsQixXQUFLLEdBQUc7QUFBQSxRQUNOLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxNQUNQO0FBQ0EsVUFBSSxTQUFTLFNBQVM7QUFDcEIsYUFBSyxvQkFBb0IsY0FBYztBQUFBLE1BQ3pDLFdBQVcsU0FBUyxVQUFVO0FBQzVCLGFBQUssb0JBQW9CLGFBQWE7QUFBQSxNQUN4QztBQUNBLFdBQUssc0JBQXNCO0FBQUEsSUFDN0I7QUFBQSxJQUVRLGVBQWUsT0FBcUI7QUFDMUMsV0FBSyxjQUFjLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssQ0FBQztBQUVuRCxpQkFBVyxLQUFLLEtBQUssT0FBTyxPQUFPLEdBQUc7QUFDcEMsWUFBSSxFQUFFLFVBQVU7QUFDZCxZQUFFLGFBQWEsS0FBSztBQUFBLFFBQ3RCO0FBQUEsTUFDRjtBQUNBLFdBQUssWUFBWTtBQUFBLElBQ25CO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsVUFBSSxDQUFDLEtBQUssZ0JBQWdCLG1CQUFvQjtBQUM5QyxXQUFLLG9CQUFvQixDQUFDLEtBQUs7QUFDL0IsVUFBSSxLQUFLLG1CQUFtQjtBQUMxQixhQUFLLFFBQVEsUUFBUTtBQUNyQixhQUFLLG9CQUFvQixhQUFhO0FBQUEsTUFDeEM7QUFDQSxXQUFLLEdBQUc7QUFBQSxRQUNOLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxNQUNQO0FBQ0EsV0FBSyxZQUFZO0FBQUEsSUFDbkI7QUFBQSxJQUVRLFlBQVksVUFBa0M7QUFDcEQsV0FBSyxXQUFXO0FBQ2hCLFdBQUssR0FBRztBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLE1BQ1A7QUFDQSxXQUFLLFlBQVk7QUFBQSxJQUNuQjtBQUFBLElBRVEsY0FBb0I7QUFDMUIsVUFBSSxLQUFLLFdBQVcsT0FBUTtBQUM1QixXQUFLLE9BQU8sTUFBTTtBQUNsQixXQUFLLGFBQWEsS0FBSyxxQkFBcUI7QUFDNUMsV0FBSyxRQUFRLFFBQVE7QUFDckIsV0FBSyxZQUFZO0FBQUEsSUFDbkI7QUFBQSxJQUVRLGlCQUF1QjtBQUM3QixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLEtBQUssb0JBQW9CO0FBQzlCLFdBQUssVUFBVSx1QkFBdUIsS0FBSyxJQUFJO0FBQy9DLFdBQUssR0FBRyxlQUFlLElBQUk7QUFBQSxJQUM3QjtBQUFBLElBRVEsd0JBQThCO0FBQ3BDLFVBQUksQ0FBQyxLQUFLLGVBQWdCO0FBRTFCLFVBQUksZUFBZTtBQUNuQixpQkFBVyxLQUFLLEtBQUssT0FBTyxPQUFPLEdBQUc7QUFDcEMsWUFBSSxFQUFFLFdBQVk7QUFBQSxNQUNwQjtBQUVBLFVBQUksS0FBSyxpQkFBaUIsS0FBSyxnQkFBZ0IsR0FBRztBQUNoRCxhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQUNBLFVBQUksS0FBSyxpQkFBaUIsS0FBSyxnQkFBZ0IsR0FBRztBQUNoRCxhQUFLLGVBQWU7QUFDcEIsYUFBSyxhQUFhO0FBQ2xCLGFBQUssR0FBRztBQUFBLFVBQ04sS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFFBQ1A7QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLGlCQUFpQixLQUFLLEtBQUssUUFBUSxXQUFXO0FBQ3JELGFBQUssZUFBZTtBQUFBLE1BQ3RCO0FBRUEsV0FBSyxHQUFHLGVBQWUsZUFBZSxLQUFLLFlBQVksS0FBSyxJQUFJO0FBQUEsSUFDbEU7QUFBQSxJQUVRLFlBQVksT0FBd0I7QUFDMUMsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFdBQVcsVUFBVSxLQUFLLEdBQUcsZUFBZSxFQUFHO0FBQ3JGLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFlBQU0sT0FBTyxRQUFRLElBQUksTUFBTSxHQUFHLE1BQU0sQ0FBQztBQUN6QyxVQUFJLENBQUMsS0FBTTtBQUVYLFlBQU0sVUFBVSxLQUFLLFlBQVksZUFBZSxLQUFLLFlBQVk7QUFDakUsWUFBTSxNQUFNLFNBQVMsTUFBTSxHQUFHLE1BQU0sQ0FBQztBQUNyQyxZQUFNLFdBQVcsS0FBSyxPQUFPLElBQUksR0FBRztBQUVwQyxVQUFJLEtBQUssZUFBZSxTQUFTO0FBQy9CLFlBQUksVUFBVTtBQUNaLGVBQUssT0FBTyxPQUFPLEdBQUc7QUFDdEIsZUFBSyxRQUFRLFFBQVE7QUFDckIsZUFBSyxZQUFZO0FBQUEsUUFDbkI7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxVQUFJLENBQUMsUUFBUztBQUVkLFVBQUksS0FBSyxlQUFlLFdBQVc7QUFDakMsY0FBTSxRQUFxQixZQUFZO0FBQUEsVUFDckMsR0FBRyxNQUFNO0FBQUEsVUFDVCxHQUFHLE1BQU07QUFBQSxVQUNULFlBQVk7QUFBQSxVQUNaLFVBQVU7QUFBQSxVQUNWLFVBQVU7QUFBQSxVQUNWLFlBQVksS0FBSztBQUFBLFFBQ25CO0FBQ0EsWUFBSSxDQUFDLE1BQU0sWUFBWTtBQUNyQixnQkFBTSxhQUFhO0FBQ25CLGVBQUssT0FBTyxJQUFJLEtBQUssS0FBSztBQUMxQixlQUFLLFFBQVEsT0FBTztBQUNwQixlQUFLLFlBQVk7QUFDakIsZUFBSyxzQkFBc0I7QUFBQSxRQUM3QjtBQUNBO0FBQUEsTUFDRjtBQUVBLFVBQUksS0FBSyxlQUFlLFdBQVcsS0FBSyxlQUFlLFVBQVU7QUFDL0QsY0FBTSxRQUFxQixZQUFZO0FBQUEsVUFDckMsR0FBRyxNQUFNO0FBQUEsVUFDVCxHQUFHLE1BQU07QUFBQSxVQUNULFlBQVk7QUFBQSxVQUNaLFVBQVU7QUFBQSxVQUNWLFVBQVU7QUFBQSxVQUNWLFlBQVksS0FBSztBQUFBLFFBQ25CO0FBQ0EsWUFBSSxNQUFNLGFBQWEsS0FBSyxZQUFZO0FBQ3RDLGdCQUFNLFdBQVcsS0FBSztBQUN0QixlQUFLLE9BQU8sSUFBSSxLQUFLLEtBQUs7QUFDMUIsZUFBSyxRQUFRLE9BQU87QUFDcEIsZUFBSyxZQUFZO0FBQ2pCLGVBQUssc0JBQXNCO0FBQUEsUUFDN0I7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxVQUFJLEtBQUssZUFBZSxTQUFTO0FBQy9CLFlBQUksWUFBWSxTQUFTLFlBQVk7QUFDbkMsbUJBQVMsV0FBVyxDQUFDLFNBQVMsWUFBWSxTQUFTLGVBQWUsS0FBSztBQUN2RSxtQkFBUyxhQUFhLEtBQUs7QUFDM0IsZUFBSyxRQUFRLE9BQU87QUFDcEIsZUFBSyxZQUFZO0FBQUEsUUFDbkI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRU8sZ0JBQXNCO0FBQzNCLFdBQUssWUFBWTtBQUNqQixVQUFJLEtBQUssV0FBVyxPQUFRO0FBRTVCLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFlBQU0sT0FBTyxlQUFlLElBQUksS0FBSyxNQUFNO0FBQzNDLFdBQUssWUFBWTtBQUVqQixVQUFJLENBQUMsTUFBTTtBQUNULGFBQUssUUFBUSxNQUFNO0FBQ25CLGFBQUssR0FBRyxXQUFXO0FBQUEsVUFDakIsUUFBUTtBQUFBLFVBQ1IsT0FBTztBQUFBLFVBQ1AsV0FDRTtBQUFBLFVBQ0YsVUFBVTtBQUFBLFVBQ1YsZUFBZSxLQUFLO0FBQUEsVUFDcEIsU0FBUyxLQUFLO0FBQUEsVUFDZCxVQUFVLEtBQUs7QUFBQSxRQUNqQixDQUFDO0FBQ0Q7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLLGtCQUFrQixLQUFLLGlCQUFpQixHQUFHO0FBQ2xELGFBQUssZUFBZTtBQUFBLE1BQ3RCO0FBR0EsWUFBTSxVQUF3QjtBQUFBLFFBQzVCO0FBQUEsVUFDRSxJQUFJO0FBQUEsVUFDSixNQUFNO0FBQUEsVUFDTixVQUFVO0FBQUEsVUFDVixPQUFPO0FBQUEsVUFDUCxZQUFZLEtBQUssTUFBTSxLQUFLLFFBQVEsbUJBQW1CLEdBQUc7QUFBQSxVQUMxRDtBQUFBLFVBQ0EsR0FBRyxLQUFLLENBQUMsRUFBRTtBQUFBLFVBQ1gsR0FBRyxLQUFLLENBQUMsRUFBRTtBQUFBLFVBQ1gsT0FBTztBQUFBLFVBQ1AsU0FBUztBQUFBLFFBQ1g7QUFBQSxRQUNBO0FBQUEsVUFDRSxJQUFJO0FBQUEsVUFDSixNQUFNO0FBQUEsVUFDTixVQUFVO0FBQUEsVUFDVixPQUFPO0FBQUEsVUFDUCxZQUFZLEtBQUssTUFBTSxLQUFLLFFBQVEsZ0JBQWdCO0FBQUEsVUFDcEQ7QUFBQSxVQUNBLEdBQUcsS0FBSyxDQUFDLEVBQUU7QUFBQSxVQUNYLEdBQUcsS0FBSyxDQUFDLEVBQUU7QUFBQSxVQUNYLE9BQU87QUFBQSxVQUNQLFNBQVM7QUFBQSxRQUNYO0FBQUEsTUFDRjtBQUVBLFVBQUksR0FBRyxvQkFBb0IsS0FBSyxhQUFhLGdCQUFnQixHQUFHLFVBQVU7QUFDeEUsZ0JBQVEsS0FBSztBQUFBLFVBQ1gsSUFBSTtBQUFBLFVBQ0osTUFBTTtBQUFBLFVBQ04sVUFBVTtBQUFBLFVBQ1YsT0FBTztBQUFBLFVBQ1AsWUFBWTtBQUFBLFVBQ1osTUFBTSxHQUFHO0FBQUEsVUFDVCxHQUFHLEdBQUcsU0FBUyxDQUFDLEVBQUU7QUFBQSxVQUNsQixHQUFHLEdBQUcsU0FBUyxDQUFDLEVBQUU7QUFBQSxVQUNsQixPQUFPO0FBQUEsVUFDUCxTQUFTO0FBQUEsUUFDWCxDQUFDO0FBQUEsTUFDSDtBQUVBLFlBQU0sY0FBYyxHQUFHLHNCQUFzQixLQUFLO0FBQ2xELFVBQUksYUFBYTtBQUNmLGFBQUssUUFBUSxRQUFRO0FBQUEsTUFDdkIsT0FBTztBQUNMLGFBQUssUUFBUSxPQUFPO0FBQUEsTUFDdEI7QUFFQSxXQUFLLGFBQWE7QUFBQSxRQUNoQixRQUFRO0FBQUEsUUFDUixTQUFTO0FBQUEsUUFDVCxVQUFVO0FBQUEsUUFDVjtBQUFBLFFBQ0EsbUJBQW1CO0FBQUEsUUFDbkI7QUFBQSxRQUNBLFVBQVU7QUFBQSxRQUNWLFFBQVEsS0FBSyxRQUFRO0FBQUEsUUFDckIsZ0JBQWdCLEtBQUssUUFBUTtBQUFBLFFBQzdCLGFBQ0UsQ0FBQyxLQUFLLFFBQVEsVUFBVSxLQUFLLFFBQVEsaUJBQ2pDLEVBQUUsR0FBRyxLQUFLLFFBQVEsZUFBZSxHQUFHLEdBQUcsS0FBSyxRQUFRLGVBQWUsRUFBRSxJQUNyRTtBQUFBLFFBQ04sT0FBTyxLQUFLLGFBQWEsS0FBSyxPQUFPO0FBQUEsTUFDdkM7QUFDQSxXQUFLLEdBQUcsY0FBYyxLQUFLLFNBQVMsSUFBSTtBQUFBLElBQzFDO0FBQUEsSUFFUSxhQUFhLFNBQWdDO0FBQ25ELFVBQUksQ0FBQyxRQUFRLE9BQVEsUUFBTztBQUM1QixVQUFJLFFBQVE7QUFDWixVQUFJLFFBQVEsZ0JBQWdCLFFBQVEsdUJBQXVCLEtBQU07QUFDakUsVUFBSSxRQUFRLGNBQWMsUUFBUSxjQUFjLEtBQU07QUFDdEQsYUFBTyxLQUFLLElBQUksR0FBRyxLQUFLO0FBQUEsSUFDMUI7QUFBQTtBQUFBLElBR08sb0JBQTBCO0FBQy9CLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFdBQUssT0FBTyxNQUFNO0FBQ2xCLFlBQU0sSUFBSSxHQUFHLGFBQWE7QUFDMUIsWUFBTSxTQUFTLEdBQUcsYUFBYSxJQUFJO0FBQ25DLFlBQU0sT0FBTyxHQUFHLGFBQWEsSUFBSTtBQUNqQyxZQUFNLFlBQVksR0FBRyxjQUFjLFNBQVMsUUFBUTtBQUNwRCxZQUFNLFdBQVcsR0FBRyxjQUFjLFNBQVMsT0FBTztBQUVsRCxlQUFTLElBQUksUUFBUSxLQUFLLE1BQU0sS0FBSztBQUNuQyxjQUFNLE9BQU8sUUFBUSxJQUFJLEdBQUcsQ0FBQztBQUM3QixjQUFNLFNBQVMsTUFBTSxZQUFZO0FBQ2pDLGNBQU0sYUFBYSxVQUFXLENBQUMsYUFBYyxJQUFJLFdBQVksS0FBSyxPQUFPLFVBQVU7QUFDbkYsYUFBSyxPQUFPLElBQUksU0FBUyxHQUFHLENBQUMsR0FBRztBQUFBLFVBQzlCO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBLFVBQVUsWUFBWSxXQUFXO0FBQUEsVUFDakMsVUFBVSxZQUFZO0FBQUEsVUFDdEIsWUFBWTtBQUFBLFFBQ2QsQ0FBQztBQUFBLE1BQ0g7QUFDQSxXQUFLLFlBQVk7QUFDakIsV0FBSyxzQkFBc0I7QUFBQSxJQUM3QjtBQUFBLElBRVEsWUFBWSxrQkFBc0M7QUFDeEQsV0FBSyxVQUFVO0FBQUEsUUFDYixLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTDtBQUFBLE1BQ0Y7QUFDQSxXQUFLLEdBQUcsY0FBYyxLQUFLLFNBQVMsS0FBSyxXQUFXLE1BQU07QUFBQSxJQUM1RDtBQUFBLElBRVEsaUJBQWlCLElBQWtCO0FBQ3pDLFdBQUssV0FBVztBQUVoQixVQUFJLENBQUMsS0FBSyxXQUFXLE9BQVE7QUFFN0IsV0FBSyxXQUFXLFdBQVc7QUFDM0IsV0FBSyxXQUFXLG9CQUFvQixLQUFLLElBQUksR0FBRyxLQUFLLFdBQVcsVUFBVSxHQUFHO0FBRTdFLFlBQU0sY0FBYyxvQkFBSSxJQUFZO0FBQ3BDLFVBQUksYUFBYTtBQUNqQixVQUFJLGFBQWE7QUFFakIsaUJBQVcsS0FBSyxLQUFLLFdBQVcsU0FBUztBQUN2QyxZQUFJLENBQUMsRUFBRSxTQUFTO0FBQ2QsWUFBRSxZQUFZLEVBQUUsUUFBUTtBQUFBLFFBQzFCO0FBRUEsWUFBSSxFQUFFLFdBQVcsR0FBRztBQUNsQix1QkFBYTtBQUFBLFFBQ2Y7QUFFQSxjQUFNLFVBQVUsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsRUFBRSxRQUFRLENBQUM7QUFDbkQsY0FBTSxXQUFXLFdBQVcsRUFBRSxLQUFLLFNBQVM7QUFDNUMsY0FBTSxNQUFNLEtBQUssSUFBSSxFQUFFLEtBQUssU0FBUyxHQUFHLEtBQUssTUFBTSxRQUFRLENBQUM7QUFDNUQsY0FBTSxPQUFPLFdBQVc7QUFDeEIsY0FBTSxLQUFLLEVBQUUsS0FBSyxHQUFHO0FBQ3JCLGNBQU0sS0FBSyxFQUFFLEtBQUssTUFBTSxDQUFDO0FBRXpCLFVBQUUsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsS0FBSztBQUM3QixVQUFFLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDN0IsVUFBRSxRQUFRLEtBQUssTUFBTSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLENBQUM7QUFFN0MsWUFBSSxFQUFFLFdBQVcsS0FBSyxFQUFFLFdBQVcsS0FBSyxFQUFFLFNBQVMsU0FBUztBQUMxRCxzQkFBWSxJQUFJLFNBQVMsS0FBSyxNQUFNLEVBQUUsQ0FBQyxHQUFHLEtBQUssTUFBTSxFQUFFLENBQUMsQ0FBQyxDQUFDO0FBRzFELGNBQ0UsQ0FBQyxLQUFLLFdBQVcsVUFDakIsS0FBSyxXQUFXLGVBQ2hCLEtBQUssSUFBSSxFQUFFLElBQUksS0FBSyxXQUFXLFlBQVksQ0FBQyxJQUFJLFFBQ2hELEtBQUssSUFBSSxFQUFFLElBQUksS0FBSyxXQUFXLFlBQVksQ0FBQyxJQUFJLE1BQ2hEO0FBQ0EsY0FBRSxVQUFVO0FBQ1oseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxXQUFLLFlBQVksV0FBVztBQUU1QixVQUFJLGNBQWUsQ0FBQyxLQUFLLFdBQVcsVUFBVSxLQUFLLFdBQVcsV0FBVyxLQUFNO0FBQzdFLGFBQUssaUJBQWlCLEtBQUs7QUFBQSxNQUM3QixXQUFXLGNBQWMsS0FBSyxXQUFXLFdBQVcsS0FBSyxXQUFXLFVBQVU7QUFDNUUsYUFBSyxpQkFBaUIsS0FBSyxXQUFXLE1BQU07QUFBQSxNQUM5QztBQUFBLElBQ0Y7QUFBQSxJQUVRLGlCQUFpQixRQUF1QjtBQUM5QyxXQUFLLFdBQVcsU0FBUztBQUN6QixXQUFLLFdBQVcsV0FBVztBQUMzQixXQUFLLFdBQVcsU0FBUztBQUN6QixXQUFLLFlBQVk7QUFFakIsWUFBTSxLQUFLLEtBQUs7QUFDaEIsVUFBSSxRQUFRO0FBQ1YsYUFBSyxRQUFRLE1BQU07QUFDbkIsY0FBTSxRQUFRLEtBQUssV0FBVztBQUM5QixZQUFJLENBQUMsS0FBSyxLQUFLLG1CQUFtQixTQUFTLEdBQUcsRUFBRSxHQUFHO0FBQ2pELGVBQUssS0FBSyxtQkFBbUIsS0FBSyxHQUFHLEVBQUU7QUFBQSxRQUN6QztBQUNBLGFBQUssS0FBSyxVQUFVLEdBQUcsRUFBRSxJQUFJLEtBQUssSUFBSSxLQUFLLEtBQUssVUFBVSxHQUFHLEVBQUUsS0FBSyxHQUFHLEtBQUs7QUFDNUUsY0FBTSxpQkFBaUIsUUFBUSxNQUFNLEtBQUssTUFBTSxLQUFLLFFBQVEsZUFBZSxFQUFFO0FBQzlFLGFBQUssUUFBUSxLQUFLLElBQUksS0FBSyxPQUFPLGlCQUFpQixLQUFLLEtBQUssbUJBQW1CLE1BQU07QUFDdEYsYUFBSyxLQUFLLFlBQVksS0FBSyxJQUFJLEtBQUssS0FBSyxXQUFXLEtBQUssS0FBSztBQUM5RCxhQUFLLFVBQVUsdUJBQXVCLEtBQUssSUFBSTtBQUMvQyxhQUFLLEdBQUcsbUJBQW1CLEtBQUssZUFBZSxLQUFLLElBQUk7QUFBQSxNQUMxRCxPQUFPO0FBQ0wsYUFBSyxRQUFRLE1BQU07QUFBQSxNQUNyQjtBQUVBLFdBQUssR0FBRyxXQUFXO0FBQUEsUUFDakI7QUFBQSxRQUNBLE9BQU8sS0FBSyxXQUFXO0FBQUEsUUFDdkIsV0FBVyxLQUFLLFdBQVc7QUFBQSxRQUMzQixVQUFVO0FBQUEsUUFDVixlQUFlLEtBQUs7QUFBQSxRQUNwQixTQUFTLEtBQUs7QUFBQSxRQUNkLFVBQVUsS0FBSztBQUFBLE1BQ2pCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxjQUFvQjtBQUMxQixZQUFNLGlCQUNKLEtBQUssa0JBQWtCLGVBQWUsS0FBSyxZQUFZLElBQ25ELGVBQWUsS0FBSyxZQUFZLEVBQUUsaUJBQ2xDO0FBRU4sV0FBSyxTQUFTLE9BQU87QUFBQSxRQUNuQixNQUFNLEtBQUs7QUFBQSxRQUNYLFVBQVUsS0FBSztBQUFBLFFBQ2YsUUFBUSxLQUFLO0FBQUEsUUFDYixTQUFTLEtBQUs7QUFBQSxRQUNkLFdBQVcsS0FBSztBQUFBLFFBQ2hCLFlBQVksS0FBSztBQUFBLFFBQ2pCLGFBQWEsS0FBSztBQUFBLFFBQ2xCLFlBQVksS0FBSztBQUFBLFFBQ2pCLFVBQVUsS0FBSztBQUFBLFFBQ2YsWUFBWSxLQUFLO0FBQUEsUUFDakI7QUFBQSxRQUNBLGVBQWUsS0FBSyxXQUFXO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLEtBQUssT0FBcUI7QUFDaEMsWUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxJQUFJLFFBQVEsS0FBSyxlQUFlLEdBQUksQ0FBQztBQUN4RSxXQUFLLGNBQWM7QUFFbkIsVUFBSSxDQUFDLEtBQUssUUFBUTtBQUNoQixhQUFLLGlCQUFpQixFQUFFO0FBQUEsTUFDMUI7QUFDQSxXQUFLLFlBQVk7QUFDakIsNEJBQXNCLENBQUMsU0FBUyxLQUFLLEtBQUssSUFBSSxDQUFDO0FBQUEsSUFDakQ7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFdBQUssU0FBUyxPQUFPLE9BQU8sWUFBWSxPQUFPLGFBQWEsS0FBSyxlQUFlO0FBQUEsSUFDbEY7QUFBQSxJQUVRLFlBQWtCO0FBQ3hCLGFBQU8saUJBQWlCLFVBQVUsTUFBTSxLQUFLLGFBQWEsQ0FBQztBQUUzRCxXQUFLLE9BQU8saUJBQWlCLGVBQWUsQ0FBQyxNQUFNO0FBQ2pELGFBQUssWUFBWTtBQUNqQixZQUFJLEtBQUssV0FBVyxVQUFXO0FBQy9CLGFBQUssZ0JBQWdCO0FBQ3JCLGNBQU0sUUFBUSxLQUFLLFNBQVMsYUFBYSxFQUFFLFNBQVMsRUFBRSxTQUFTLEtBQUssZUFBZTtBQUNuRixhQUFLLFlBQVk7QUFDakIsWUFBSSxPQUFPO0FBQ1QsZUFBSyxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsTUFBTSxDQUFDO0FBQy9DLGVBQUssWUFBWSxLQUFLO0FBQUEsUUFDeEI7QUFBQSxNQUNGLENBQUM7QUFFRCxXQUFLLE9BQU8saUJBQWlCLGVBQWUsQ0FBQyxNQUFNO0FBQ2pELGNBQU0sUUFBUSxLQUFLLFNBQVMsYUFBYSxFQUFFLFNBQVMsRUFBRSxTQUFTLEtBQUssZUFBZTtBQUNuRixhQUFLLFlBQVk7QUFDakIsWUFBSSxLQUFLLGlCQUFpQixTQUFTLEtBQUssZUFBZSxTQUFTO0FBQzlELGdCQUFNLE1BQU0sU0FBUyxNQUFNLEdBQUcsTUFBTSxDQUFDO0FBQ3JDLGNBQUksUUFBUSxLQUFLLGdCQUFnQjtBQUMvQixpQkFBSyxpQkFBaUI7QUFDdEIsaUJBQUssWUFBWSxLQUFLO0FBQUEsVUFDeEI7QUFBQSxRQUNGO0FBQUEsTUFDRixDQUFDO0FBRUQsWUFBTSxVQUFVLE1BQU07QUFDcEIsYUFBSyxnQkFBZ0I7QUFDckIsYUFBSyxpQkFBaUI7QUFBQSxNQUN4QjtBQUNBLGFBQU8saUJBQWlCLGFBQWEsT0FBTztBQUM1QyxhQUFPLGlCQUFpQixpQkFBaUIsT0FBTztBQUdoRCxhQUFPLGlCQUFpQixXQUFXLENBQUMsTUFBTTtBQUN4QyxZQUFJLEtBQUssV0FBVyxZQUFZLEVBQUUsUUFBUSxXQUFXLEVBQUUsUUFBUSxNQUFNO0FBQ25FLFlBQUUsZUFBZTtBQUNqQixlQUFLLFVBQVU7QUFDZjtBQUFBLFFBQ0Y7QUFDQSxZQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssR0FBRyxlQUFlLEVBQUc7QUFFM0QsY0FBTSxLQUFLLEtBQUs7QUFDaEIsWUFBSSxDQUFDLEtBQUssV0FBVztBQUNuQixlQUFLLFlBQVksRUFBRSxHQUFHLEdBQUcsYUFBYSxJQUFJLEdBQUcsR0FBRyxHQUFHLGFBQWEsRUFBRTtBQUFBLFFBQ3BFO0FBRUEsWUFBSSxFQUFFLFFBQVEsZ0JBQWdCLEVBQUUsUUFBUSxPQUFPLEVBQUUsUUFBUSxLQUFLO0FBQzVELGVBQUssWUFBWSxFQUFFLEdBQUcsS0FBSyxJQUFJLEdBQUcsT0FBTyxHQUFHLEtBQUssVUFBVSxJQUFJLENBQUMsR0FBRyxHQUFHLEtBQUssVUFBVSxFQUFFO0FBQ3ZGO0FBQUEsUUFDRjtBQUNBLFlBQUksRUFBRSxRQUFRLGVBQWUsRUFBRSxRQUFRLE9BQU8sRUFBRSxRQUFRLEtBQUs7QUFDM0QsZUFBSyxZQUFZLEVBQUUsR0FBRyxLQUFLLElBQUksR0FBRyxLQUFLLFVBQVUsSUFBSSxDQUFDLEdBQUcsR0FBRyxLQUFLLFVBQVUsRUFBRTtBQUM3RTtBQUFBLFFBQ0Y7QUFDQSxZQUFJLEVBQUUsUUFBUSxlQUFlLEVBQUUsUUFBUSxPQUFPLEVBQUUsUUFBUSxLQUFLO0FBQzNELGVBQUssWUFBWSxFQUFFLEdBQUcsS0FBSyxVQUFVLEdBQUcsR0FBRyxLQUFLLElBQUksR0FBRyxPQUFPLEdBQUcsS0FBSyxVQUFVLElBQUksQ0FBQyxFQUFFO0FBQ3ZGO0FBQUEsUUFDRjtBQUNBLFlBQUksRUFBRSxRQUFRLGFBQWEsRUFBRSxRQUFRLE9BQU8sRUFBRSxRQUFRLEtBQUs7QUFDekQsZUFBSyxZQUFZLEVBQUUsR0FBRyxLQUFLLFVBQVUsR0FBRyxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxJQUFJLENBQUMsRUFBRTtBQUM3RTtBQUFBLFFBQ0Y7QUFDQSxZQUFJLEVBQUUsUUFBUSxLQUFLO0FBQ2pCLFlBQUUsZUFBZTtBQUNqQixlQUFLLFlBQVksS0FBSyxTQUFTO0FBQy9CO0FBQUEsUUFDRjtBQUVBLFlBQUksRUFBRSxRQUFRLElBQUssTUFBSyxXQUFXLFNBQVM7QUFDNUMsWUFBSSxFQUFFLFFBQVEsSUFBSyxNQUFLLFdBQVcsT0FBTztBQUMxQyxZQUFJLEVBQUUsUUFBUSxJQUFLLE1BQUssV0FBVyxRQUFRO0FBQzNDLFlBQUksRUFBRSxRQUFRLElBQUssTUFBSyxXQUFXLE9BQU87QUFDMUMsWUFBSSxFQUFFLFFBQVEsT0FBTyxFQUFFLFFBQVEsWUFBYSxNQUFLLFdBQVcsT0FBTztBQUNuRSxZQUFJLEVBQUUsUUFBUSxXQUFXLEtBQUssUUFBUSxVQUFXLE1BQUssY0FBYztBQUFBLE1BQ3RFLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixZQUFNLE9BQU87QUFDYixhQUFPLE9BQU87QUFBQSxRQUNaLElBQUksUUFBUTtBQUNWLGdCQUFNLFNBQVMsS0FBSyxhQUFhLEtBQUssZ0JBQWdCO0FBQ3RELGlCQUFPO0FBQUEsWUFDTCxRQUFRLEtBQUs7QUFBQSxZQUNiLE9BQU8sS0FBSztBQUFBLFlBQ1osT0FBTztBQUFBLFlBQ1AsZUFBZSxLQUFLO0FBQUEsWUFDcEIsZ0JBQWdCLEtBQUs7QUFBQSxZQUNyQixjQUFjLEtBQUs7QUFBQSxZQUNuQixZQUFZLEtBQUs7QUFBQSxZQUNqQixTQUFTLEtBQUssV0FBVztBQUFBLFlBQ3pCLG1CQUFtQixLQUFLO0FBQUEsWUFDeEIsVUFBVSxLQUFLO0FBQUEsWUFDZixXQUFXLEtBQUssUUFBUTtBQUFBLFlBQ3hCLGNBQWMsS0FBSyxRQUFRO0FBQUEsWUFDM0IsWUFBWSxLQUFLLFFBQVE7QUFBQSxZQUN6QixRQUFRLEVBQUUsR0FBRyxPQUFPLEdBQUcsR0FBRyxPQUFPLEVBQUU7QUFBQSxVQUNyQztBQUFBLFFBQ0Y7QUFBQSxRQUNBLElBQUksU0FBaUI7QUFDbkIsZ0JBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxLQUFLLENBQUM7QUFDcEQsZ0JBQU0sS0FBSyxVQUFVO0FBQ3JCLG1CQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixpQkFBSyxpQkFBaUIsRUFBRTtBQUFBLFVBQzFCO0FBQ0EsZUFBSyxZQUFZO0FBQUEsUUFDbkI7QUFBQSxRQUNBLFFBQVE7QUFDTixlQUFLLFNBQVM7QUFBQSxRQUNoQjtBQUFBLFFBQ0EsU0FBUztBQUNQLGVBQUssU0FBUztBQUFBLFFBQ2hCO0FBQUEsUUFDQSxZQUFZO0FBQ1YsZUFBSyxVQUFVO0FBQUEsUUFDakI7QUFBQSxRQUNBLGFBQWEsT0FBZTtBQUMxQixlQUFLLGFBQWEsS0FBSztBQUFBLFFBQ3pCO0FBQUEsUUFDQSxnQkFBZ0I7QUFDZCxlQUFLLGNBQWM7QUFBQSxRQUNyQjtBQUFBLFFBQ0Esb0JBQW9CO0FBQ2xCLGVBQUssa0JBQWtCO0FBQUEsUUFDekI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxNQUFJLGVBQWU7IiwKICAibmFtZXMiOiBbXQp9Cg==
