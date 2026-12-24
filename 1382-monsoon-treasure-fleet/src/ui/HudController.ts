import { GLOSSARY_TERMS, SCHOLARS, TUTORIAL_STEPS } from '../data/education';
import { PORT_MAP } from '../data/ports';
import { ChartScene } from '../scenes/ChartScene';
import { GameAudio } from '../systems/audio';
import {
  GameSimulation,
  getMonsoonInfo,
  MONTH_NAMES,
  VICTORY_SEALS_REQUIRED,
} from '../systems/simulation';
import { FleetState, PortData } from '../types';

export class HudController {
  private root: HTMLElement;
  private sim: GameSimulation;
  private audio: GameAudio;
  private scene: ChartScene;

  private openModal: 'none' | 'scholars' | 'glossary' = 'none';
  private toastTimer: number | null = null;
  private toastMessage = '';
  private isTouchDevice: boolean;

  constructor(
    root: HTMLElement,
    sim: GameSimulation,
    audio: GameAudio,
    scene: ChartScene,
  ) {
    this.root = root;
    this.sim = sim;
    this.audio = audio;
    this.scene = scene;
    this.isTouchDevice =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches === true;

    this.sim.on('stateChanged', () => this.render());
    this.sim.on('toast', (msg: string) => this.showToast(msg));
    this.sim.on('sfx', (key: Parameters<GameAudio['play']>[0]) => {
      this.audio.play(key);
    });

    this.render();
  }

  private showToast(msg: string): void {
    this.toastMessage = msg;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastMessage = '';
      this.render();
    }, 3400);
    this.render();
  }

  public render(): void {
    const st = this.sim.state;

    if (st.screen === 'title') {
      this.root.innerHTML = this.renderTitleOverlay();
      this.bindTitleEvents();
      return;
    }

    const parts: string[] = [];
    parts.push(this.renderTopHud(st));

    if (st.activeVoyage) {
      parts.push(this.renderVoyageBanner(st));
    }

    if (this.toastMessage) {
      parts.push(`<div class="toast">${this.escapeHtml(this.toastMessage)}</div>`);
    }

    parts.push(this.renderBottomHud(st));

    // Modals priority: Victory/GameOver > Pending Educational Concept > Active Event > Scholars/Glossary
    if (st.screen === 'victory') {
      parts.push(this.renderVictoryModal(st));
    } else if (st.screen === 'gameover') {
      parts.push(this.renderGameOverModal(st));
    } else if (st.pendingConcept) {
      parts.push(this.renderConceptModal(st));
    } else if (st.activeEvent) {
      parts.push(this.renderEventModal(st));
    } else if (this.openModal === 'scholars') {
      parts.push(this.renderScholarsModal(st));
    } else if (this.openModal === 'glossary') {
      parts.push(this.renderGlossaryModal());
    }

    this.root.innerHTML = parts.join('');
    this.bindHudEvents(st);
  }

  private renderTitleOverlay(): string {
    const controlsHint = this.isTouchDevice
      ? 'Drag to pan the silk chart • Tap ports to plot voyages'
      : 'Drag to pan • Scroll to zoom • Click ports to plot voyages';

    return `
      <div class="title-backdrop" data-testid="title-overlay">
        <div class="title-scroll">
          <div class="title-seal-row">
            <img class="title-seal-img" src="assets/sprites/vermilion_seal.png" alt="Imperial Seal" />
            <img class="title-seal-img" src="assets/sprites/compass_rose.png" alt="Compass Rose" />
          </div>
          <div class="modal-kicker">Ming Dynasty Silk Scroll Nautical Logistics</div>
          <h1 class="title-main">Monsoon Treasure Fleet</h1>
          <p class="title-sub">
            Command the Grand Fleet Quartermaster's chart across <strong>32 Indian Ocean ports</strong>—from Nanjing through Malacca, Calicut, and Hormuz to East Africa.
          </p>
          <div class="title-pillars">
            <div class="pillar">
              <strong>Monsoon Calendar</strong>
              Sail West with the NE Monsoon (Nov–Mar) and return East with the SW Monsoon (May–Sep).
            </div>
            <div class="pillar">
              <strong>Freshwater Tankers</strong>
              Sync water resupply stops and upgrade tanker ships before crossing dry Arabian coasts.
            </div>
            <div class="pillar">
              <strong>Diplomacy & Scholars</strong>
              Exchange porcelain for spices, stamp 5+ Tribute Seals, and parley safely across hostile straits.
            </div>
          </div>
          <button id="btn-start-expedition" class="start-cta" type="button">
            Begin Expedition
          </button>
          <div style="margin-top:10px; font-size:13px; color:var(--ink-soft);">
            ${controlsHint}
          </div>
        </div>
      </div>
    `;
  }

  private renderTopHud(st: FleetState): string {
    const monsoon = getMonsoonInfo(st.month);
    const pillClass =
      monsoon.type === 'NE_MONSOON'
        ? 'monsoon-pill'
        : monsoon.type === 'SW_MONSOON'
          ? 'monsoon-pill sw'
          : 'monsoon-pill calm';
    const waterWarn = st.water <= 28 ? 'warn' : 'good';
    const moraleWarn = st.morale <= 35 ? 'warn' : '';
    const scholar = SCHOLARS.find((s) => s.id === st.activeScholar);

    return `
      <div class="hud-top">
        <div class="hud-cluster pointer-auto">
          <button id="btn-monsoon-info" class="${pillClass}" type="button" title="Click for Monsoon guide">
            <span class="wind-arrow" style="transform: rotate(${monsoon.arrowDeg}deg);">➔</span>
            <span><strong>${MONTH_NAMES[st.month - 1]} Yr ${st.year}</strong> • ${monsoon.shortLabel}</span>
          </button>
          <div class="hud-stat ${waterWarn}" title="Freshwater Tankers (Tier ${st.tankerLevel})">
            💧 <strong>${Math.ceil(st.water)}/${st.maxWater}</strong>
          </div>
          <div class="hud-stat" title="Emergency Rations for storms">
            🌾 <strong>${st.rations}</strong>
          </div>
          <div class="hud-stat ${moraleWarn}" title="Fleet Morale">
            ⚓ <strong>${st.morale}%</strong>
          </div>
        </div>

        <div class="hud-cluster pointer-auto">
          <div class="hud-stat" title="Imperial Porcelain">🏺 <strong>${st.porcelain}</strong></div>
          <div class="hud-stat" title="Woven Silk">🧵 <strong>${st.silk}</strong></div>
          <div class="hud-stat" title="Regional Spices & Tribute Goods">🌿 <strong>${st.spices}</strong></div>
          <div class="hud-stat ${st.tributeSeals.length >= VICTORY_SEALS_REQUIRED ? 'good' : ''}" title="Collect 5+ Tribute Seals and reach East Africa, then return to Nanjing">
            🏮 Seals <strong>${st.tributeSeals.length}/${VICTORY_SEALS_REQUIRED}</strong>${st.reachedEastAfrica ? ' • Africa ✓' : ''}
          </div>
        </div>

        <div class="hud-cluster pointer-auto">
          <button id="btn-scholars" class="hud-btn" type="button">
            📜 ${scholar ? scholar.name : 'Scholars'}
          </button>
          <button id="btn-glossary" class="hud-btn" type="button">
            📖 Glossary
          </button>
          <button id="btn-mute" class="hud-btn" type="button" aria-label="Toggle Audio">
            ${st.muted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    `;
  }

  private renderVoyageBanner(st: FleetState): string {
    const v = st.activeVoyage!;
    const dest = PORT_MAP[v.toId];
    const pct = Math.round(v.progress * 100);
    return `
      <div class="voyage-banner">
        <span>⛵ Sailing to <strong>${dest.name}</strong></span>
        <span>Day ${v.elapsedDays}/${v.totalDays} (${pct}%)</span>
      </div>
    `;
  }

  private renderBottomHud(st: FleetState): string {
    const showTutorial = st.tutorialStep < 4 && !st.activeEvent && !st.pendingConcept;
    const tutStep = TUTORIAL_STEPS[st.tutorialStep];
    const selectedPort = PORT_MAP[st.selectedPortId] ?? PORT_MAP[st.currentPortId];

    return `
      <div class="hud-bottom">
        <div class="left-stack">
          ${
            showTutorial && tutStep
              ? `
                <div class="tutorial-card pointer-auto">
                  <div class="tutorial-head">
                    <span class="tutorial-badge">Quartermaster Guide • Step ${st.tutorialStep + 1}/4</span>
                    <button id="btn-tut-skip" class="hud-btn" style="min-height:28px; padding:2px 8px; font-size:12px;" type="button">Skip</button>
                  </div>
                  <h3 class="tutorial-title">${tutStep.title}</h3>
                  <p class="tutorial-body">${tutStep.body}</p>
                  <div class="tutorial-actions">
                    <span style="font-size:12.5px; color:var(--vermilion-dark); margin-right:auto; align-self:center;">
                      ${tutStep.actionHint}
                    </span>
                    ${
                      st.tutorialStep === 0 || st.tutorialStep === 3
                        ? `<button id="btn-tut-next" class="hud-btn primary" type="button">${st.tutorialStep === 3 ? 'Finish' : 'Next'}</button>`
                        : ''
                    }
                  </div>
                </div>
              `
              : ''
          }
          <div class="map-controls pointer-auto">
            <button id="btn-zoom-in" class="icon-btn" type="button" title="Zoom In">+</button>
            <button id="btn-zoom-out" class="icon-btn" type="button" title="Zoom Out">−</button>
            <button id="btn-center-fleet" class="hud-btn" type="button" title="Center on Treasure Fleet">
              🧭 Fleet
            </button>
          </div>
        </div>

        ${this.renderPortDrawer(st, selectedPort)}
      </div>
    `;
  }

  private renderPortDrawer(st: FleetState, port: PortData): string {
    const isHere = port.id === st.currentPortId;
    const plan = !isHere ? this.sim.computeVoyagePlan(port.id) : null;
    const isSealed = st.tributeSeals.includes(port.id);
    const waterLabel =
      port.water === 'abundant'
        ? '💧 Abundant Water'
        : port.water === 'moderate'
          ? '💧 Moderate Water'
          : '⚠️ Scarce Water';

    let bodyHtml = '';

    if (isHere) {
      const canUpgrade = port.isMajorHub && st.tankerLevel < 3;
      const upgradeCost = st.tankerLevel === 1 ? 10 : 18;
      const sealCost = port.tributeCost
        ? st.activeScholar === 'diplomat'
          ? Math.max(3, port.tributeCost.amount - 2)
          : port.tributeCost.amount
        : 0;

      bodyHtml = `
        <div class="action-list">
          <div class="action-row">
            <div class="action-row-info">
              <strong>Refill Freshwater Tankers</strong>
              <span class="action-row-sub">${
                port.water === 'scarce'
                  ? `Costs ${port.waterCostRations ?? 3} Rations for desert cistern water`
                  : port.water === 'moderate'
                    ? 'Takes 1 day to fill from coastal wells'
                    : 'Free river resupply to full capacity'
              }</span>
            </div>
            <button id="btn-refill-water" class="hud-btn jade" type="button" ${
              st.water >= st.maxWater || st.activeVoyage ? 'disabled' : ''
            }>Refill</button>
          </div>

          ${
            port.hasTributeSeal && port.tributeCost && !isSealed
              ? `
                <div class="action-row" style="border-color: var(--vermilion); background: #fff5f2;">
                  <div class="action-row-info">
                    <strong>🏮 Stamp Imperial Tribute Seal</strong>
                    <span class="action-row-sub">Gift ${sealCost} ${port.tributeCost.resource} → +${port.tributeRewardSpices ?? 10} Spices & Seal</span>
                  </div>
                  <button id="btn-tribute-seal" class="hud-btn primary" type="button" ${
                    st.activeVoyage ? 'disabled' : ''
                  }>Stamp Seal</button>
                </div>
              `
              : ''
          }

          ${
            canUpgrade
              ? `
                <div class="action-row">
                  <div class="action-row-info">
                    <strong>Upgrade Water Tankers (Tier ${st.tankerLevel + 1})</strong>
                    <span class="action-row-sub">Cost: ${upgradeCost} Spices → +35 Max Freshwater</span>
                  </div>
                  <button id="btn-upgrade-tanker" class="hud-btn" type="button" ${
                    st.spices < upgradeCost || st.activeVoyage ? 'disabled' : ''
                  }>Upgrade</button>
                </div>
              `
              : ''
          }

          ${port.trades
            .map(
              (t) => `
              <div class="action-row">
                <div class="action-row-info">
                  <strong>${this.escapeHtml(t.label)}</strong>
                  <span class="action-row-sub">Give ${t.giveAmount} ${t.giveResource} → Gain ${t.receiveAmount}${
                    st.activeScholar === 'diplomat' ? '+' : ''
                  } ${t.receiveResource}</span>
                </div>
                <button class="hud-btn btn-trade" data-offer="${t.id}" type="button" ${
                  st[t.giveResource] < t.giveAmount || st.activeVoyage ? 'disabled' : ''
                }>Trade</button>
              </div>
            `,
            )
            .join('')}

          <div class="action-row">
            <div class="action-row-info">
              <strong>Wait 1 Month in Harbor</strong>
              <span class="action-row-sub">Advance calendar to catch a better Monsoon window</span>
            </div>
            <button id="btn-wait-month" class="hud-btn" type="button" ${
              st.activeVoyage ? 'disabled' : ''
            }>Wait 30d</button>
          </div>
        </div>
      `;
    } else if (plan) {
      const windBadge =
        plan.alignment === 'tailwind'
          ? '🟢 Tailwind (+35% speed)'
          : plan.alignment === 'headwind'
            ? '🔴 Headwind (slow, high water)'
            : plan.alignment === 'calm'
              ? '🟡 Shifting Winds'
              : '🔵 Crosswind';

      bodyHtml = `
        <div class="voyage-box">
          <div class="voyage-grid">
            <div><strong>Distance:</strong> ${plan.distanceNm} nm</div>
            <div><strong>Est. Time:</strong> ${plan.estimatedDays} days</div>
            <div><strong>Freshwater:</strong> ${plan.waterCost} units</div>
            <div><strong>Wind:</strong> ${windBadge}</div>
          </div>
          <button id="btn-set-sail" class="hud-btn primary" style="width:100%; justify-content:center;" type="button" ${
            st.activeVoyage ? 'disabled' : ''
          }>
            ⛵ Set Sail to ${this.escapeHtml(port.name)}
          </button>
          ${
            !plan.canAffordWater
              ? `<div style="margin-top:6px; font-size:12.5px; color:var(--vermilion-dark);">
                  ⚠️ Warning: Projected water (${plan.waterCost}) exceeds current reserves (${Math.ceil(st.water)}). Refill or upgrade tankers first!
                </div>`
              : ''
          }
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="voyage-box">
          <div style="font-size:13.5px; color:var(--ink-soft);">
            Not directly connected to <strong>${PORT_MAP[st.currentPortId].name}</strong>. Follow the highlighted green sea lanes to sail here port-by-port!
          </div>
        </div>
      `;
    }

    return `
      <aside class="port-drawer pointer-auto">
        <div class="port-header">
          <div>
            <h2 class="port-title">${this.escapeHtml(port.name)} ${isHere ? '⚓' : ''}</h2>
            <div class="port-region">${this.escapeHtml(port.regionLabel)} • ${this.escapeHtml(port.specialty)}</div>
          </div>
          ${isSealed ? '<span class="tag seal">Sealed ✓</span>' : ''}
        </div>
        <div class="port-tags">
          <span class="tag water-${port.water}">${waterLabel}</span>
          ${port.hasTributeSeal ? '<span class="tag seal">🏮 Tribute Hub</span>' : ''}
          ${port.isEastAfricaGoal ? '<span class="tag">🌍 East Africa Goal</span>' : ''}
          ${port.isHome ? '<span class="tag">🏯 Home Shipyard</span>' : ''}
        </div>
        <p class="port-note">${this.escapeHtml(port.historicalNote)}</p>
        ${bodyHtml}
      </aside>
    `;
  }

  private renderConceptModal(st: FleetState): string {
    const c = st.pendingConcept!;
    return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">${this.escapeHtml(c.kicker)}</div>
          <h2 class="modal-title">${this.escapeHtml(c.title)}</h2>
          <p class="modal-body">${this.escapeHtml(c.body)}</p>
          <div class="realworld-box">
            <strong>Real-World Logistics Connection:</strong> ${this.escapeHtml(c.realWorldConnection)}
          </div>
          <button id="btn-dismiss-concept" class="hud-btn primary" style="width:100%; justify-content:center;" type="button">
            Understood — Return to Chart
          </button>
        </div>
      </div>
    `;
  }

  private renderEventModal(st: FleetState): string {
    const ev = st.activeEvent!;
    const kicker =
      ev.type === 'weather'
        ? '⛈️ Maritime Weather Event'
        : '🏴‍☠️ Sea Lane Encounter • Parley';

    return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">${kicker}</div>
          <h2 class="modal-title">${this.escapeHtml(ev.title)}</h2>
          <p class="modal-body">${this.escapeHtml(ev.description)}</p>
          ${
            ev.scholarTip
              ? `<div class="realworld-box">${this.escapeHtml(ev.scholarTip)}</div>`
              : ''
          }
          <div class="modal-choices">
            ${ev.choices
              .map(
                (ch) => `
                <button class="choice-btn btn-event-choice" data-choice="${ch.id}" type="button" ${
                  ch.disabled ? 'disabled' : ''
                }>
                  <strong>${this.escapeHtml(ch.label)}</strong>
                  <span>${this.escapeHtml(ch.detail)}</span>
                </button>
              `,
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  private renderScholarsModal(st: FleetState): string {
    return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">Fleet Command • Specialized Scholars</div>
          <h2 class="modal-title">Assign Lead Scholar</h2>
          <p class="modal-body">
            Switch your Lead Scholar anytime to match the challenge ahead—navigation against headwinds, water conservation across long seas, or diplomacy at trade hubs.
          </p>
          <div class="scholar-grid">
            ${SCHOLARS.map((sc) => {
              const active = st.activeScholar === sc.id;
              return `
                <div class="scholar-card ${active ? 'active' : ''}">
                  <div>
                    <strong>${this.escapeHtml(sc.name)}</strong> — <span style="color:var(--ink-soft); font-size:13.5px;">${this.escapeHtml(sc.title)}</span>
                    <div style="font-size:13.5px; margin-top:4px;">${this.escapeHtml(sc.summary)}</div>
                    <div style="font-size:12.5px; color:var(--jade); margin-top:4px;">• ${sc.perks.join(' • ')}</div>
                  </div>
                  <button class="hud-btn ${active ? 'jade' : 'primary'} btn-assign-scholar" data-scholar="${sc.id}" type="button">
                    ${active ? 'Active ✓' : 'Assign'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
          <button id="btn-close-modal" class="hud-btn" style="width:100%; justify-content:center;" type="button">
            Close
          </button>
        </div>
      </div>
    `;
  }

  private renderGlossaryModal(): string {
    return `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="modal-kicker">K–12 Maritime & Logistics Reference</div>
          <h2 class="modal-title">Quartermaster's Glossary</h2>
          <div class="glossary-list">
            ${GLOSSARY_TERMS.map(
              (g) => `
              <div class="glossary-item">
                <strong>${this.escapeHtml(g.term)}</strong>
                <p>${this.escapeHtml(g.plainDefinition)}</p>
                <p style="color:var(--jade); margin-top:3px;"><em>In this game:</em> ${this.escapeHtml(g.inGameUse)}</p>
              </div>
            `,
            ).join('')}
          </div>
          <button id="btn-close-modal" class="hud-btn primary" style="width:100%; justify-content:center;" type="button">
            Close Glossary
          </button>
        </div>
      </div>
    `;
  }

  private renderVictoryModal(st: FleetState): string {
    return `
      <div class="modal-backdrop">
        <div class="scroll-modal" style="text-align:center;">
          <img class="title-seal-img" src="assets/sprites/vermilion_seal.png" alt="Imperial Seal" style="width:64px; height:64px; margin-bottom:6px;" />
          <div class="modal-kicker">Imperial Expedition Complete!</div>
          <h2 class="modal-title">Returned Triumphant to Nanjing</h2>
          <p class="modal-body">
            Grand Fleet Quartermaster, you mastered the Indian Ocean monsoons, synced your freshwater tankers, reached East Africa, and returned home with diplomatic tribute!
          </p>
          <div class="voyage-box" style="text-align:left;">
            <div class="voyage-grid">
              <div><strong>Expedition Score:</strong> ${st.score}</div>
              <div><strong>Voyage Length:</strong> ${st.year} yr, ${st.totalDays} days</div>
              <div><strong>Tribute Seals:</strong> ${st.tributeSeals.length}</div>
              <div><strong>Ports Visited:</strong> ${st.visitedPorts.length} / 32</div>
              <div><strong>Spices Brought Home:</strong> ${st.spices}</div>
              <div><strong>Final Morale:</strong> ${st.morale}%</div>
            </div>
          </div>
          <button id="btn-restart" class="start-cta" type="button">Sail Another Expedition</button>
        </div>
      </div>
    `;
  }

  private renderGameOverModal(st: FleetState): string {
    return `
      <div class="modal-backdrop">
        <div class="scroll-modal" style="text-align:center;">
          <div class="modal-kicker">Expedition Halted</div>
          <h2 class="modal-title">Fleet Unable to Continue</h2>
          <p class="modal-body">${this.escapeHtml(st.gameOverReason)}</p>
          <div class="realworld-box" style="text-align:left;">
            <strong>Quartermaster Tip:</strong> Refill Freshwater at every Abundant port, upgrade your Tankers at Nanjing/Malacca/Calicut, and wait for the Northeast or Southwest Monsoon tailwind before crossing open ocean!
          </div>
          <button id="btn-restart" class="start-cta" type="button">Restart Expedition</button>
        </div>
      </div>
    `;
  }

  private bindTitleEvents(): void {
    const startBtn = this.root.querySelector('#btn-start-expedition');
    startBtn?.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.startNewExpedition();
      this.scene.centerOnPort('fuzhou', false);
    });
  }

  private bindHudEvents(st: FleetState): void {
    const unlockAudio = () => {
      void this.audio.unlockAndStart();
    };

    this.root.querySelector('#btn-monsoon-info')?.addEventListener('click', () => {
      unlockAudio();
      if (!st.seenConcepts.includes('monsoon_calendar')) {
        this.sim.triggerConcept('monsoon_calendar');
      } else {
        this.openModal = 'glossary';
        this.render();
      }
    });

    this.root.querySelector('#btn-scholars')?.addEventListener('click', () => {
      unlockAudio();
      this.openModal = 'scholars';
      this.render();
    });

    this.root.querySelector('#btn-glossary')?.addEventListener('click', () => {
      unlockAudio();
      this.openModal = 'glossary';
      this.render();
    });

    this.root.querySelector('#btn-mute')?.addEventListener('click', () => {
      unlockAudio();
      const muted = this.audio.toggleMute();
      this.sim.setMuted(muted);
    });

    this.root.querySelector('#btn-zoom-in')?.addEventListener('click', () => {
      this.scene.zoomBy(0.18);
    });
    this.root.querySelector('#btn-zoom-out')?.addEventListener('click', () => {
      this.scene.zoomBy(-0.18);
    });
    this.root.querySelector('#btn-center-fleet')?.addEventListener('click', () => {
      this.scene.centerOnFleet();
    });

    this.root.querySelector('#btn-tut-next')?.addEventListener('click', () => {
      unlockAudio();
      this.sim.advanceTutorial();
    });
    this.root.querySelector('#btn-tut-skip')?.addEventListener('click', () => {
      this.sim.skipTutorial();
    });

    this.root.querySelector('#btn-refill-water')?.addEventListener('click', () => {
      unlockAudio();
      this.sim.refillFreshwater();
    });

    this.root.querySelector('#btn-tribute-seal')?.addEventListener('click', () => {
      unlockAudio();
      this.sim.collectTributeSeal();
    });

    this.root.querySelector('#btn-upgrade-tanker')?.addEventListener('click', () => {
      unlockAudio();
      this.sim.upgradeTankers();
    });

    this.root.querySelector('#btn-wait-month')?.addEventListener('click', () => {
      unlockAudio();
      this.sim.waitForMonsoon();
    });

    this.root.querySelector('#btn-set-sail')?.addEventListener('click', () => {
      unlockAudio();
      this.sim.startVoyage(st.selectedPortId);
    });

    this.root.querySelectorAll('.btn-trade').forEach((btn) => {
      btn.addEventListener('click', () => {
        unlockAudio();
        const offerId = btn.getAttribute('data-offer');
        if (offerId) this.sim.executeTrade(offerId);
      });
    });

    this.root.querySelector('#btn-dismiss-concept')?.addEventListener('click', () => {
      this.sim.dismissConcept();
    });

    this.root.querySelectorAll('.btn-event-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choiceId = btn.getAttribute('data-choice');
        if (choiceId) this.sim.resolveEventChoice(choiceId);
      });
    });

    this.root.querySelectorAll('.btn-assign-scholar').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scId = btn.getAttribute('data-scholar') as FleetState['activeScholar'];
        if (scId) {
          this.sim.setScholar(scId);
          this.openModal = 'none';
          this.render();
        }
      });
    });

    this.root.querySelector('#btn-close-modal')?.addEventListener('click', () => {
      this.openModal = 'none';
      this.render();
    });

    this.root.querySelector('#btn-restart')?.addEventListener('click', () => {
      unlockAudio();
      this.openModal = 'none';
      this.sim.startNewExpedition();
      this.scene.centerOnPort('nanjing', false);
    });
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
