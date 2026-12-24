import { CONCEPTS, HUB_META, SEASON_META, TUTORIAL_STEPS } from '../data/education';
import type { SettlementSim } from '../sim/SettlementSim';
import type { SoundController } from '../audio/SoundController';
import type { HubId, SimSnapshot } from '../types';

export class HudController {
  private sim: SettlementSim;
  private sound: SoundController;
  private root: HTMLElement;
  private ledgerOpen = false;
  private ledgerTab: 'forecast' | 'glossary' = 'forecast';
  private activeConceptId: string | null = null;
  private lastSnap: SimSnapshot;

  // Cached containers
  private titleEl!: HTMLElement;
  private topBarEl!: HTMLElement;
  private bannerEl!: HTMLElement;
  private hubDrawerEl!: HTMLElement;
  private dockEl!: HTMLElement;
  private tutorialEl!: HTMLElement;
  private conceptModalEl!: HTMLElement;
  private ledgerModalEl!: HTMLElement;
  private summaryModalEl!: HTMLElement;

  constructor(root: HTMLElement, sim: SettlementSim, sound: SoundController) {
    this.root = root;
    this.sim = sim;
    this.sound = sound;
    this.lastSnap = sim.getSnapshot();

    this.buildShell();
    this.bindSimEvents();
    this.render(this.lastSnap);
  }

  private buildShell(): void {
    this.root.innerHTML = `
      <div id="title-overlay" class="overlay-screen">
        <div class="title-card">
          <div class="eyebrow">1386 · TIMBUKTU · NIGER RIVER BEND</div>
          <h1 class="game-title">Sankore Supply Steward</h1>
          <p class="title-subtitle">
            Balance Niger grain barges, Saharan paper caravans, oasis wells, and scribe patronage to grow Timbuktu’s legendary libraries across 12 seasons.
          </p>
          <div class="title-pillars">
            <div class="pillar"><strong>Feed &amp; Water</strong><span>Grain Barges &amp; Oasis Wells</span></div>
            <div class="pillar"><strong>Copy Folios</strong><span>Paper Caravans &amp; Scribes</span></div>
            <div class="pillar"><strong>Inspire Renown</strong><span>Archives &amp; Festivals</span></div>
          </div>
          <div class="title-actions">
            <button id="btn-start-game" class="btn btn-primary btn-lg" type="button">Begin Stewardship</button>
            <button id="btn-start-skip" class="btn btn-secondary" type="button">Quick Start (Skip Tutorial)</button>
          </div>
          <div id="title-best-score" class="best-badge"></div>
        </div>
      </div>

      <header id="top-hud" class="hud-top hidden">
        <div class="hud-row hud-row-meta">
          <div class="season-pill" id="hud-season-pill">
            <span id="hud-season-num">Season 1/12</span>
            <span class="dot">·</span>
            <span id="hud-season-name">Flood Season</span>
          </div>
          <div class="goal-pill" id="hud-goal-pill">
            Goal: <strong>120 Renown</strong> &amp; <strong>Tier 3</strong>
          </div>
          <div class="hud-controls">
            <button id="btn-ledger" class="btn btn-chip" type="button" aria-label="Open Supply Ledger">Ledger</button>
            <button id="btn-mute" class="btn btn-chip" type="button" aria-label="Toggle Audio">Sound On</button>
            <button id="btn-next-season" class="btn btn-primary btn-chip" type="button">Next Season</button>
          </div>
        </div>
        <div class="hud-row hud-resources" id="hud-resources"></div>
      </header>

      <div id="event-banner" class="event-banner hidden"></div>

      <aside id="tutorial-card" class="tutorial-card hidden" role="dialog" aria-label="Interactive Tutorial"></aside>

      <section id="hub-drawer" class="hub-drawer hidden" aria-label="Hub Actions"></section>

      <nav id="hub-dock" class="hub-dock hidden" aria-label="Timbuktu Hubs"></nav>

      <div id="concept-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true"></div>
      <div id="ledger-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true"></div>
      <div id="summary-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true"></div>
    `;

    this.titleEl = this.root.querySelector('#title-overlay')!;
    this.topBarEl = this.root.querySelector('#top-hud')!;
    this.bannerEl = this.root.querySelector('#event-banner')!;
    this.hubDrawerEl = this.root.querySelector('#hub-drawer')!;
    this.dockEl = this.root.querySelector('#hub-dock')!;
    this.tutorialEl = this.root.querySelector('#tutorial-card')!;
    this.conceptModalEl = this.root.querySelector('#concept-modal')!;
    this.ledgerModalEl = this.root.querySelector('#ledger-modal')!;
    this.summaryModalEl = this.root.querySelector('#summary-modal')!;

    this.root.querySelector('#btn-start-game')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('festival', 1.0);
      this.sim.startNewGame(false);
    });

    this.root.querySelector('#btn-start-skip')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click', 1.0);
      this.sim.startNewGame(true);
    });

    this.root.querySelector('#btn-ledger')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('page', 1.0);
      this.ledgerOpen = !this.ledgerOpen;
      this.renderLedger(this.lastSnap);
    });

    this.root.querySelector('#btn-mute')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.toggleMute();
      this.updateMuteButton();
    });

    this.root.querySelector('#btn-next-season')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click', 0.92);
      this.sim.advanceSeason();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', (snap) => {
      this.lastSnap = snap;
      this.render(snap);
    });

    this.sim.on('conceptUnlocked', (conceptId) => {
      this.activeConceptId = conceptId;
      this.renderConceptModal();
    });

    this.sim.on('gameOver', (snap) => {
      this.activeConceptId = null;
      this.ledgerOpen = false;
      this.sound.setSandstormActive(false);
      this.sound.playSfx(snap.outcome === 'victory' ? 'victory' : 'alert');
      this.render(snap);
    });
  }

  dismissConcept(): void {
    if (!this.activeConceptId) return;
    this.activeConceptId = null;
    this.renderConceptModal();
  }

  private updateMuteButton(): void {
    const btn = this.root.querySelector('#btn-mute');
    if (btn) {
      btn.textContent = this.sound.isMuted() ? 'Muted' : 'Sound On';
    }
  }

  private render(snap: SimSnapshot): void {
    const isTitle = snap.screen === 'title';
    const isPlaying = snap.screen === 'playing';
    const isGameOver = snap.screen === 'gameover';

    this.titleEl.classList.toggle('hidden', !isTitle);
    this.topBarEl.classList.toggle('hidden', !isPlaying);
    this.bannerEl.classList.toggle('hidden', !isPlaying);
    this.dockEl.classList.toggle('hidden', !isPlaying);
    this.summaryModalEl.classList.toggle('hidden', !isGameOver);

    const bestEl = this.root.querySelector('#title-best-score');
    if (bestEl) {
      bestEl.textContent =
        snap.bestRenown > 0 ? `Best Steward Renown: ${snap.bestRenown}` : '';
    }

    this.updateMuteButton();

    if (isPlaying) {
      this.renderTopBar(snap);
      this.renderBanner(snap);
      this.renderHubDock(snap);
      this.renderHubDrawer(snap);
      this.renderTutorial(snap);
      this.renderLedger(snap);
      this.renderConceptModal();
    } else {
      this.hubDrawerEl.classList.add('hidden');
      this.tutorialEl.classList.add('hidden');
      this.conceptModalEl.classList.add('hidden');
      this.ledgerModalEl.classList.add('hidden');
    }

    if (isGameOver) {
      this.renderSummary(snap);
    }
  }

  private renderTopBar(snap: SimSnapshot): void {
    const sMeta = SEASON_META[snap.seasonType];
    const seasonPill = this.root.querySelector('#hud-season-pill') as HTMLElement;
    const seasonNum = this.root.querySelector('#hud-season-num')!;
    const seasonName = this.root.querySelector('#hud-season-name')!;
    const goalPill = this.root.querySelector('#hud-goal-pill')!;
    const nextBtn = this.root.querySelector('#btn-next-season') as HTMLButtonElement;

    seasonNum.textContent = `Season ${snap.season}/${snap.maxSeasons}`;
    seasonName.textContent = sMeta.shortLabel;
    if (seasonPill) {
      seasonPill.style.background = sMeta.badgeColor;
    }

    goalPill.innerHTML = `Orders: <strong>${snap.actionsLeft}/${snap.maxActions}</strong> · Tier <strong>${snap.archiveTier}/${snap.targetArchiveTier}</strong>`;
    if (nextBtn) {
      nextBtn.textContent = snap.actionsLeft === 0 ? 'Next Season →' : 'End Season';
      nextBtn.classList.toggle('pulse-cta', snap.actionsLeft === 0);
    }

    const r = snap.resources;
    const f = snap.forecast;
    const fmtDelta = (v: number) => (v > 0 ? `+${v}` : `${v}`);
    const clsDelta = (v: number) => (v > 0 ? 'pos' : v < 0 ? 'neg' : 'neu');

    const resEl = this.root.querySelector('#hud-resources')!;
    resEl.innerHTML = `
      <div class="res-pill ${r.grain < 14 ? 'warn' : ''}">
        <span class="res-label">Grain</span>
        <span class="res-val">${r.grain}</span>
        <span class="res-delta ${clsDelta(f.grain)}">${fmtDelta(f.grain)}</span>
      </div>
      <div class="res-pill ${r.paper < 8 ? 'warn' : ''}">
        <span class="res-label">Paper</span>
        <span class="res-val">${r.paper}</span>
        <span class="res-delta ${clsDelta(f.paper)}">${fmtDelta(f.paper)}</span>
      </div>
      <div class="res-pill ${r.water < 15 ? 'warn' : ''}">
        <span class="res-label">Water</span>
        <span class="res-val">${r.water}</span>
        <span class="res-delta ${clsDelta(f.water)}">${fmtDelta(f.water)}</span>
      </div>
      <div class="res-pill">
        <span class="res-label">Folios</span>
        <span class="res-val">${r.manuscripts}/${snap.archiveCapacity}</span>
        <span class="res-delta ${clsDelta(f.manuscripts)}">${fmtDelta(f.manuscripts)}</span>
      </div>
      <div class="res-pill">
        <span class="res-label">Cowries</span>
        <span class="res-val">${r.cowries}</span>
        <span class="res-delta ${clsDelta(f.cowries)}">${fmtDelta(f.cowries)}</span>
      </div>
      <div class="res-pill renown-pill">
        <span class="res-label">Renown</span>
        <span class="res-val">${r.renown}/${snap.targetRenown}</span>
      </div>
    `;
  }

  private renderBanner(snap: SimSnapshot): void {
    const isWarn = snap.crisisStrikes > 0 || snap.duneBlocked;
    this.bannerEl.classList.toggle('banner-warn', isWarn);
    this.bannerEl.textContent = snap.lastEventBanner;
  }

  private renderHubDock(snap: SimSnapshot): void {
    const hubIds: HubId[] = [
      'river_port',
      'caravan_gate',
      'sankore',
      'oasis_wells',
      'festival_plaza',
    ];
    this.dockEl.innerHTML = hubIds
      .map((id) => {
        const meta = HUB_META[id];
        const active = snap.selectedHub === id ? 'active' : '';
        const alert =
          (id === 'river_port' && snap.resources.grain < 14) ||
          (id === 'caravan_gate' && (snap.duneBlocked || snap.resources.paper < 8)) ||
          (id === 'oasis_wells' && (snap.resources.water < 15 || snap.wellIntegrity < 65));
        return `<button class="dock-btn ${active}" data-hub="${id}" type="button">
          ${alert ? '<span class="dock-dot"></span>' : ''}
          <span>${meta.shortName}</span>
        </button>`;
      })
      .join('');

    this.dockEl.querySelectorAll<HTMLButtonElement>('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.hub as HubId;
        this.sound.unlockAndStartBgm();
        this.sound.playSfx('click', 1.05);
        this.sim.selectHub(this.lastSnap.selectedHub === id ? null : id);
      });
    });
  }

  private renderHubDrawer(snap: SimSnapshot): void {
    if (!snap.selectedHub) {
      this.hubDrawerEl.classList.add('hidden');
      return;
    }
    this.hubDrawerEl.classList.remove('hidden');
    const hub = snap.selectedHub;
    const meta = HUB_META[hub];
    const actions = this.sim.getHubActions(hub);

    let statusBadge = '';
    if (hub === 'sankore') {
      statusBadge = `Scribes: ${snap.scribes}/${snap.maxScribes} · Archive Tier ${snap.archiveTier}`;
    } else if (hub === 'oasis_wells') {
      statusBadge = `Well Integrity: ${snap.wellIntegrity}% · Irrigation Lv.${snap.irrigationLevel}`;
    } else if (hub === 'caravan_gate') {
      statusBadge = snap.duneBlocked ? 'Shifting Dunes Blocking Trail!' : 'Caravan Route Clear';
    } else if (hub === 'river_port') {
      statusBadge =
        snap.seasonType === 'flood' ? 'Flood Season: Barge Discount!' : 'Niger Pinasse Port Open';
    } else if (hub === 'festival_plaza') {
      statusBadge = `Festivals Hosted: ${snap.festivalsHosted}`;
    }

    this.hubDrawerEl.innerHTML = `
      <div class="drawer-header">
        <div>
          <div class="drawer-title">${meta.name}</div>
          <div class="drawer-sub">${statusBadge}</div>
        </div>
        <button id="btn-close-drawer" class="btn-icon" type="button" aria-label="Close Hub Panel">✕</button>
      </div>
      <p class="drawer-desc">${meta.description}</p>
      <div class="action-list">
        ${actions
          .map(
            (a) => `
          <button class="action-card ${a.highlight && a.canAfford ? 'action-highlight' : ''}" data-action="${a.id}" ${
            a.canAfford ? '' : 'disabled'
          } type="button">
            <div class="action-top">
              <span class="action-name">${a.label}</span>
              <span class="action-effect">${a.effectText}</span>
            </div>
            <div class="action-summary">${a.summary}</div>
            <div class="action-meta">
              <span class="action-cost">${a.costText}</span>
              ${a.disabledReason ? `<span class="action-disabled">${a.disabledReason}</span>` : ''}
            </div>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    this.hubDrawerEl.querySelector('#btn-close-drawer')?.addEventListener('click', () => {
      this.sound.playSfx('click', 0.9);
      this.sim.selectHub(null);
    });

    this.hubDrawerEl.querySelectorAll<HTMLButtonElement>('.action-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const actionId = btn.dataset.action!;
        this.sound.unlockAndStartBgm();
        this.sim.performAction(actionId);
      });
    });
  }

  private renderTutorial(snap: SimSnapshot): void {
    if (!snap.tutorialActive || this.activeConceptId || this.ledgerOpen) {
      this.tutorialEl.classList.add('hidden');
      return;
    }
    const step = TUTORIAL_STEPS[snap.tutorialStepIndex];
    if (!step) {
      this.tutorialEl.classList.add('hidden');
      return;
    }
    this.tutorialEl.classList.remove('hidden');
    const isLast = snap.tutorialStepIndex === TUTORIAL_STEPS.length - 1;
    this.tutorialEl.innerHTML = `
      <div class="tut-step">Steward Guide · Step ${snap.tutorialStepIndex + 1} of ${TUTORIAL_STEPS.length}</div>
      <div class="tut-title">${step.title}</div>
      <p class="tut-body">${step.body}</p>
      <div class="tut-tip">${step.tip}</div>
      <div class="tut-actions">
        <button id="btn-tut-skip" class="btn btn-secondary btn-sm" type="button">Skip Guide</button>
        <button id="btn-tut-next" class="btn btn-primary btn-sm" type="button">${isLast ? 'Start Stewarding' : 'Next Tip →'}</button>
      </div>
    `;

    this.tutorialEl.querySelector('#btn-tut-skip')?.addEventListener('click', () => {
      this.sound.playSfx('click', 0.95);
      this.sim.skipTutorial();
    });
    this.tutorialEl.querySelector('#btn-tut-next')?.addEventListener('click', () => {
      this.sound.playSfx('click', 1.05);
      this.sim.nextTutorialStep();
    });
  }

  private renderConceptModal(): void {
    if (!this.activeConceptId || !CONCEPTS[this.activeConceptId]) {
      this.conceptModalEl.classList.add('hidden');
      return;
    }
    const c = CONCEPTS[this.activeConceptId];
    this.conceptModalEl.classList.remove('hidden');
    this.conceptModalEl.innerHTML = `
      <div class="modal-card concept-card">
        <div class="eyebrow">NEW STEWARDSHIP CONCEPT</div>
        <h2 class="modal-title">${c.term}</h2>
        <div class="concept-sub">${c.subtitle}</div>
        <div class="concept-block">
          <strong>What It Means</strong>
          <p>${c.plainDefinition}</p>
        </div>
        <div class="concept-block">
          <strong>In Timbuktu</strong>
          <p>${c.inGameTip}</p>
        </div>
        <div class="concept-block concept-realworld">
          <strong>Real-World Connection</strong>
          <p>${c.realWorldLink}</p>
        </div>
        <div class="modal-footer">
          <button id="btn-concept-ok" class="btn btn-primary" type="button">Got It!</button>
        </div>
      </div>
    `;

    this.conceptModalEl.querySelector('#btn-concept-ok')?.addEventListener('click', () => {
      this.sound.playSfx('click', 1.02);
      this.dismissConcept();
    });
  }

  private renderLedger(snap: SimSnapshot): void {
    if (!this.ledgerOpen) {
      this.ledgerModalEl.classList.add('hidden');
      return;
    }
    this.ledgerModalEl.classList.remove('hidden');
    const r = snap.resources;
    const f = snap.forecast;

    const rows = [
      { name: 'Grain (Food)', cur: r.grain, delta: f.grain, end: Math.max(0, r.grain + f.grain) },
      { name: 'Paper (Imports)', cur: r.paper, delta: f.paper, end: Math.max(0, r.paper + f.paper) },
      { name: 'Water (Wells)', cur: r.water, delta: f.water, end: Math.max(0, r.water + f.water) },
      {
        name: 'Manuscripts',
        cur: r.manuscripts,
        delta: f.manuscripts,
        end: Math.min(snap.archiveCapacity, r.manuscripts + f.manuscripts),
      },
      { name: 'Cowries (Treasury)', cur: r.cowries, delta: f.cowries, end: r.cowries + f.cowries },
    ];

    const forecastHtml = `
      <p class="ledger-intro">
        <strong>Next Weather:</strong> ${f.nextSeasonName}. Review projected supply &amp; demand before ending Season ${snap.season}.
      </p>
      <table class="ledger-table">
        <thead>
          <tr><th>Resource</th><th>Now</th><th>Season Net</th><th>Projected</th></tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
            <tr>
              <td>${row.name}</td>
              <td>${row.cur}</td>
              <td class="${row.delta >= 0 ? 'pos' : 'neg'}">${row.delta >= 0 ? '+' : ''}${row.delta}</td>
              <td class="${row.end <= 4 && (row.name.startsWith('Grain') || row.name.startsWith('Water')) ? 'neg' : ''}"><strong>${row.end}</strong></td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      ${
        f.warnings.length > 0
          ? `<div class="ledger-warnings"><strong>Steward Advisories</strong><ul>${f.warnings
              .map((w) => `<li>${w}</li>`)
              .join('')}</ul></div>`
          : `<div class="ledger-ok">Supplies look balanced for this season!</div>`
      }
      <div class="ledger-logs">
        <strong>Recent Chronicle</strong>
        <ul>
          ${this.sim
            .getLogs()
            .slice(0, 4)
            .map((l) => `<li><em>S${l.season} (${l.headline}):</em> ${l.details}</li>`)
            .join('')}
        </ul>
      </div>
    `;

    const glossaryHtml = `
      <div class="glossary-list">
        ${Object.values(CONCEPTS)
          .map(
            (c) => `
          <div class="glossary-item">
            <div class="glossary-term">${c.term}</div>
            <p>${c.plainDefinition}</p>
            <div class="glossary-rw"><strong>Real-World:</strong> ${c.realWorldLink}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    this.ledgerModalEl.innerHTML = `
      <div class="modal-card ledger-card">
        <div class="drawer-header">
          <div>
            <div class="eyebrow">STEWARD'S TOOLKIT</div>
            <h2 class="modal-title">Supply &amp; Demand Ledger</h2>
          </div>
          <button id="btn-close-ledger" class="btn-icon" type="button" aria-label="Close Ledger">✕</button>
        </div>
        <div class="tab-bar">
          <button class="tab-btn ${this.ledgerTab === 'forecast' ? 'active' : ''}" data-tab="forecast" type="button">Forecast &amp; Budget</button>
          <button class="tab-btn ${this.ledgerTab === 'glossary' ? 'active' : ''}" data-tab="glossary" type="button">K–12 Glossary</button>
        </div>
        <div class="ledger-body">
          ${this.ledgerTab === 'forecast' ? forecastHtml : glossaryHtml}
        </div>
      </div>
    `;

    this.ledgerModalEl.querySelector('#btn-close-ledger')?.addEventListener('click', () => {
      this.sound.playSfx('click', 0.9);
      this.ledgerOpen = false;
      this.renderLedger(this.lastSnap);
      this.renderTutorial(this.lastSnap);
    });

    this.ledgerModalEl.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.playSfx('click', 1.0);
        this.ledgerTab = btn.dataset.tab as 'forecast' | 'glossary';
        this.renderLedger(this.lastSnap);
      });
    });
  }

  private renderSummary(snap: SimSnapshot): void {
    const isWin = snap.outcome === 'victory';
    this.summaryModalEl.innerHTML = `
      <div class="modal-card summary-card ${isWin ? 'summary-win' : 'summary-loss'}">
        <div class="eyebrow">${isWin ? 'STEWARDSHIP TRIUMPH' : 'CHRONICLE CONCLUDED'}</div>
        <h2 class="modal-title">${snap.outcomeTitle}</h2>
        <p class="summary-reason">${snap.outcomeReason}</p>
        <div class="summary-grid">
          <div class="stat-box"><span>Civic Renown</span><strong>${snap.resources.renown}</strong></div>
          <div class="stat-box"><span>Archive Tier</span><strong>Tier ${snap.archiveTier}</strong></div>
          <div class="stat-box"><span>Manuscripts Copied</span><strong>${snap.manuscriptsCreatedTotal}</strong></div>
          <div class="stat-box"><span>Festivals Hosted</span><strong>${snap.festivalsHosted}</strong></div>
          <div class="stat-box"><span>Seasons Guided</span><strong>${snap.season}/${snap.maxSeasons}</strong></div>
          <div class="stat-box"><span>Best Renown</span><strong>${snap.bestRenown}</strong></div>
        </div>
        <div class="modal-footer">
          <button id="btn-play-again" class="btn btn-primary btn-lg" type="button">Play Again</button>
        </div>
      </div>
    `;

    this.summaryModalEl.querySelector('#btn-play-again')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('festival', 1.0);
      this.sim.startNewGame(true);
    });
  }
}
