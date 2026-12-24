import {
  CONCEPT_WIZARDS,
  GLOSSARY_TERMS,
  GOODS,
  GOOD_LIST,
  PORTS,
  PORT_LIST,
  TUTORIAL_STEPS,
  UPGRADES,
} from '../data/worldData';
import type { SoundManager } from '../audio/SoundManager';
import type { OceanChartScene } from '../scenes/OceanChartScene';
import type { TradeSim } from '../sim/TradeSim';
import type {
  ActiveStormEvent,
  ConceptId,
  Dhow,
  FairSummary,
  GoodId,
  PortId,
  RationLevel,
  SimSnapshot,
} from '../types';

export class HudController {
  private sim: TradeSim;
  private sound: SoundManager;
  private sceneGetter: () => OceanChartScene | null;
  private onRequestContinue?: () => void;
  private onRequestFreshRun?: () => void;

  // Dispatch drawer state
  private selectedDhowId: string | null = null;
  private draftDestId: PortId = 'aden';
  private draftGoodId: GoodId = 'gold';
  private draftRation: RationLevel = 'standard';

  // DOM elements
  private titleOverlay = document.getElementById('title-overlay')!;
  private uiRoot = document.getElementById('ui-root')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue-game') as HTMLButtonElement;

  private hudCoins = document.getElementById('hud-coins')!;
  private hudRep = document.getElementById('hud-rep')!;
  private hudYear = document.getElementById('hud-year')!;

  private dialCard = document.getElementById('monsoon-dial')!;
  private dialArrow = document.getElementById('dial-arrow-group')!;
  private dialSeason = document.getElementById('dial-season-name')!;
  private dialWindDir = document.getElementById('dial-wind-dir')!;
  private dialProgress = document.getElementById('dial-progress')!;

  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnUpgrades = document.getElementById('btn-upgrades') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnRelightAll = document.getElementById('btn-relight-all') as HTMLButtonElement;

  private fleetBar = document.getElementById('fleet-bar')!;
  private toastStack = document.getElementById('toast-stack')!;

  private tutBanner = document.getElementById('tutorial-banner')!;
  private tutStepBadge = document.getElementById('tut-step-badge')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutHint = document.getElementById('tut-hint')!;
  private btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

  private dispatchDrawer = document.getElementById('dispatch-drawer')!;
  private drawerTitle = document.getElementById('drawer-title')!;
  private drawerContent = document.getElementById('drawer-content')!;
  private btnCloseDrawer = document.getElementById('btn-close-drawer') as HTMLButtonElement;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptBadge = document.getElementById('concept-badge')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptRealWorld = document.getElementById('concept-realworld')!;
  private btnConceptOk = document.getElementById('btn-concept-ok') as HTMLButtonElement;

  private stormModal = document.getElementById('storm-modal')!;
  private stormTitle = document.getElementById('storm-title')!;
  private stormBody = document.getElementById('storm-body')!;
  private stormOptions = document.getElementById('storm-options')!;

  private upgradesModal = document.getElementById('upgrades-modal')!;
  private upgradesList = document.getElementById('upgrades-list')!;
  private btnCloseUpgrades = document.getElementById('btn-close-upgrades') as HTMLButtonElement;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;
  private btnCloseGlossary = document.getElementById('btn-close-glossary') as HTMLButtonElement;

  private fairModal = document.getElementById('fair-modal')!;
  private fairTitle = document.getElementById('fair-title')!;
  private fairSubtitle = document.getElementById('fair-subtitle')!;
  private fairStats = document.getElementById('fair-stats')!;
  private fairInsight = document.getElementById('fair-insight')!;
  private btnFairContinue = document.getElementById('btn-fair-continue') as HTMLButtonElement;
  private btnFairNewRun = document.getElementById('btn-fair-newrun') as HTMLButtonElement;

  constructor(opts: {
    sim: TradeSim;
    sound: SoundManager;
    getScene: () => OceanChartScene | null;
    onRequestContinue: () => void;
    onRequestFreshRun: () => void;
  }) {
    this.sim = opts.sim;
    this.sound = opts.sound;
    this.sceneGetter = opts.getScene;
    this.onRequestContinue = opts.onRequestContinue;
    this.onRequestFreshRun = opts.onRequestFreshRun;

    this.bindEvents();
    this.populateGlossary();
    this.syncMuteButton();
  }

  setHasSave(hasSave: boolean): void {
    this.btnContinue.style.display = hasSave ? 'inline-flex' : 'none';
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.startNewGame();
    });

    this.btnContinue.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.onRequestContinue?.();
    });

    this.dialCard.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click');
      this.openConceptModal('wind_reversal');
    });

    this.btnSpeed.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.toggleSpeed();
    });

    this.btnUpgrades.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click');
      this.openUpgradesModal();
    });

    this.btnCloseUpgrades.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.upgradesModal.classList.remove('visible');
      this.sim.setPaused(false);
    });

    this.btnGlossary.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click');
      this.sim.setPaused(true);
      this.glossaryModal.classList.add('visible');
    });

    this.btnCloseGlossary.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.glossaryModal.classList.remove('visible');
      this.sim.setPaused(false);
    });

    this.btnMute.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.toggleMute();
      this.syncMuteButton();
    });

    this.btnRelightAll.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.relightAllDimBeacons();
    });

    this.btnTutNext.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.advanceTutorial();
    });

    this.btnTutSkip.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.skipTutorial();
    });

    this.btnCloseDrawer.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.closeDispatchDrawer();
    });

    this.btnConceptOk.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.conceptModal.classList.remove('visible');
      this.sim.setPaused(false);
    });

    this.btnFairContinue.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.fairModal.classList.remove('visible');
      this.sim.setPaused(false);
    });

    this.btnFairNewRun.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.fairModal.classList.remove('visible');
      this.onRequestFreshRun?.();
    });

    // Listen to simulation events
    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('sfx', (key) => this.sound.playSfx(key));
    this.sim.on('conceptTrigger', (id) => this.openConceptModal(id));
    this.sim.on('stormScramble', (evt) => this.openStormModal(evt));
    this.sim.on('annualFair', (summary) => this.openFairModal(summary));
  }

  private syncMuteButton(): void {
    this.btnMute.textContent = this.sound.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  showToast(msg: string): void {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    this.toastStack.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 3600);
  }

  handlePortClick(portId: PortId): void {
    if (this.sim.screen !== 'playing') return;
    this.sound.unlockAndStartBgm();
    this.sound.playSfx('click');

    // Find a docked dhow at this port
    const dockedHere = this.sim.dhows.find(
      (d) => d.status === 'docked' && d.portId === portId
    );
    if (dockedHere) {
      this.openDispatchForDhow(dockedHere.id);
      return;
    }

    // If dispatch drawer is already open for a docked dhow at another port, select this port as destination!
    if (this.selectedDhowId) {
      const dhow = this.sim.dhows.find((d) => d.id === this.selectedDhowId);
      if (dhow && dhow.status === 'docked' && dhow.portId !== portId) {
        this.draftDestId = portId;
        this.renderDispatchDrawer();
        return;
      }
    }

    // Otherwise inform player about the port
    const p = PORTS[portId];
    const exportsStr = p.exports.map((g) => GOODS[g].name).join(', ');
    const demandsStr = p.demands.map((g) => GOODS[g].name).join(', ');
    this.showToast(`${p.name}: Exports ${exportsStr} · Wants ${demandsStr}`);
  }

  handleDhowClick(dhowId: string): void {
    if (this.sim.screen !== 'playing') return;
    this.sound.unlockAndStartBgm();
    this.sound.playSfx('click');
    const dhow = this.sim.dhows.find((d) => d.id === dhowId);
    if (!dhow) return;

    if (dhow.status === 'storm' && this.sim.activeStorm) {
      this.openStormModal(this.sim.activeStorm);
      return;
    }
    this.openDispatchForDhow(dhowId);
  }

  handleBeaconClick(portId: PortId): void {
    if (this.sim.screen !== 'playing') return;
    this.sound.unlockAndStartBgm();
    if (!this.sim.relightBeacon(portId)) {
      const fuel = Math.round(this.sim.beacons[portId]);
      this.showToast(`${PORTS[portId].name} Coral-Stone Beacon is burning bright (${fuel}%).`);
    }
  }

  private openDispatchForDhow(dhowId: string): void {
    const dhow = this.sim.dhows.find((d) => d.id === dhowId);
    if (!dhow) return;
    this.selectedDhowId = dhowId;

    if (dhow.status === 'docked') {
      const origin = PORTS[dhow.portId];
      // Smart default destination matching current monsoon wind!
      const candidates = PORT_LIST.filter((p) => p !== dhow.portId);
      const bestTailwind = candidates.find(
        (dest) =>
          PORTS[dest].region !== origin.region &&
          this.sim.getWindAlignment(dhow.portId, dest) === 'tailwind'
      );
      this.draftDestId = bestTailwind ?? candidates[0];
      this.draftGoodId = origin.exports[0] ?? 'gold';
      this.draftRation = 'standard';
    }

    this.dispatchDrawer.classList.add('visible');
    document.body.classList.add('drawer-open');
    this.renderDispatchDrawer();
  }

  closeDispatchDrawer(): void {
    this.selectedDhowId = null;
    this.dispatchDrawer.classList.remove('visible');
    document.body.classList.remove('drawer-open');
    this.sceneGetter()?.setPreviewRoute(null);
  }

  private renderDispatchDrawer(): void {
    if (!this.selectedDhowId) return;
    const dhow = this.sim.dhows.find((d) => d.id === this.selectedDhowId);
    if (!dhow) {
      this.closeDispatchDrawer();
      return;
    }

    if (dhow.status !== 'docked') {
      this.sceneGetter()?.setPreviewRoute(null);
      this.drawerTitle.textContent = `${dhow.name} (At Sea)`;
      const pct = Math.round(dhow.progress * 100);
      const cargoName = dhow.cargo ? GOODS[dhow.cargo].name : 'Cargo';
      this.drawerContent.innerHTML = `
        <div class="voyage-summary-box" style="margin-bottom:10px;">
          <div><strong>Route</strong><br/>${PORTS[dhow.originId].name} → ${PORTS[dhow.destId].name}</div>
          <div><strong>Progress</strong><br/>${pct}% complete</div>
          <div><strong>Cargo</strong><br/>${cargoName}</div>
          <div><strong>Est. Sale</strong><br/>${dhow.expectedRevenue} Dinars</div>
          <div><strong>Fresh Water</strong><br/>${Math.round(dhow.water)}%</div>
          <div><strong>Crew Morale</strong><br/>${Math.round(dhow.morale)}%</div>
          <div><strong>Lateen Sail</strong><br/>${Math.round(dhow.sailDurability)}%</div>
          <div><strong>Wind</strong><br/>${this.windBadgeHtml(dhow.windAlignment)}</div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);margin:0;">
          Your dhow is crossing the Indian Ocean. Watch the Monsoon Clock Dial and keep Swahili Coast beacons lit!
        </p>
      `;
      return;
    }

    const origin = PORTS[dhow.portId];
    if (this.draftDestId === dhow.portId) {
      this.draftDestId = PORT_LIST.find((p) => p !== dhow.portId) ?? 'aden';
    }

    const preview = this.sim.previewVoyage(
      dhow.portId,
      this.draftDestId,
      this.draftGoodId,
      this.draftRation,
      dhow.sailDurability
    );

    this.sceneGetter()?.setPreviewRoute({
      originId: dhow.portId,
      destId: this.draftDestId,
      alignment: preview.windAlignment,
    });

    this.drawerTitle.textContent = `${dhow.name} · ${origin.name}`;

    const repairCost =
      dhow.sailDurability >= 100
        ? 0
        : this.sim.upgrades.shipwright >= 3
          ? 0
          : Math.max(10, Math.round((100 - dhow.sailDurability) * 0.45));

    const destCards = PORT_LIST.filter((pid) => pid !== dhow.portId)
      .map((pid) => {
        const align = this.sim.getWindAlignment(dhow.portId, pid);
        const sel = pid === this.draftDestId ? 'selected' : '';
        return `
          <button class="choice-card ${sel}" data-dest="${pid}">
            <div class="choice-title">${PORTS[pid].name}</div>
            <div class="choice-sub">${this.windBadgeHtml(align)}</div>
          </button>
        `;
      })
      .join('');

    const goodCards = GOOD_LIST.map((gid) => {
      const g = GOODS[gid];
      const pTest = this.sim.previewVoyage(
        dhow.portId,
        this.draftDestId,
        gid,
        this.draftRation,
        dhow.sailDurability
      );
      const sel = gid === this.draftGoodId ? 'selected' : '';
      const profColor = pTest.estimatedProfit >= 0 ? 'var(--emerald)' : 'var(--danger)';
      return `
        <button class="choice-card ${sel}" data-good="${gid}">
          <div class="choice-title">${g.icon} ${g.name.split(' ').slice(-1)[0]}</div>
          <div class="choice-sub">Buy ${pTest.buyCost}d → <strong style="color:${profColor}">${pTest.estimatedProfit >= 0 ? '+' : ''}${pTest.estimatedProfit}d</strong></div>
        </button>
      `;
    }).join('');

    this.drawerContent.innerHTML = `
      <div class="drawer-scroll">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:13px;">
          <span>Sail: <strong>${Math.round(dhow.sailDurability)}%</strong> · Morale: <strong>${Math.round(dhow.morale)}%</strong></span>
          ${
            dhow.sailDurability < 100
              ? `<button id="btn-repair-dhow" class="btn btn-parchment btn-sm">Repair (${repairCost === 0 ? 'Free' : repairCost + 'd'})</button>`
              : ''
          }
        </div>

        <div class="section-label">1. Destination Port</div>
        <div class="option-grid" style="margin-bottom:8px;">${destCards}</div>

        <div class="section-label">2. Cargo to Load</div>
        <div class="option-grid" style="margin-bottom:8px;">${goodCards}</div>

        <div class="section-label">3. Fresh Water Rations</div>
        <div class="option-grid" style="margin-bottom:8px;">
          <button class="choice-card ${this.draftRation === 'standard' ? 'selected' : ''}" data-ration="standard">
            <div class="choice-title">Standard (6d)</div>
            <div class="choice-sub">Normal barrels · Tailwinds</div>
          </button>
          <button class="choice-card ${this.draftRation === 'generous' ? 'selected' : ''}" data-ration="generous">
            <div class="choice-title">Extra Barrels (18d)</div>
            <div class="choice-sub">+10 Morale · Squall safety</div>
          </button>
        </div>

        <div class="voyage-summary-box">
          <div><strong>Wind</strong><br/>${this.windBadgeHtml(preview.windAlignment)}</div>
          <div><strong>Crossing</strong><br/>${preview.durationSec}s · Risk ${preview.stormRiskPct}%</div>
          <div><strong>Total Cost</strong><br/>${preview.buyCost + preview.rationCost} Dinars</div>
          <div><strong>Est. Profit</strong><br/><strong style="color:${preview.estimatedProfit >= 0 ? 'var(--emerald)' : 'var(--danger)'}">${preview.estimatedProfit >= 0 ? '+' : ''}${preview.estimatedProfit} Dinars</strong></div>
        </div>
      </div>

      <button id="btn-set-sail" class="btn btn-coral" style="width:100%;flex-shrink:0;" ${preview.canAfford ? '' : 'disabled'}>
        ${preview.canAfford ? `Set Sail to ${PORTS[this.draftDestId].name}!` : `Need ${preview.buyCost + preview.rationCost} Dinars`}
      </button>
    `;

    // Bind dynamic drawer buttons
    this.drawerContent.querySelectorAll('[data-dest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.playSfx('click');
        this.draftDestId = (btn as HTMLElement).dataset.dest as PortId;
        this.renderDispatchDrawer();
      });
    });

    this.drawerContent.querySelectorAll('[data-good]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.playSfx('click');
        this.draftGoodId = (btn as HTMLElement).dataset.good as GoodId;
        this.renderDispatchDrawer();
      });
    });

    this.drawerContent.querySelectorAll('[data-ration]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.playSfx('click');
        this.draftRation = (btn as HTMLElement).dataset.ration as RationLevel;
        this.renderDispatchDrawer();
      });
    });

    const repairBtn = document.getElementById('btn-repair-dhow');
    if (repairBtn) {
      repairBtn.addEventListener('click', () => {
        this.sim.repairDhow(dhow.id);
        this.renderDispatchDrawer();
      });
    }

    const sailBtn = document.getElementById('btn-set-sail');
    if (sailBtn) {
      sailBtn.addEventListener('click', () => {
        const ok = this.sim.dispatchDhow(
          dhow.id,
          this.draftDestId,
          this.draftGoodId,
          this.draftRation
        );
        if (ok) {
          this.closeDispatchDrawer();
        }
      });
    }
  }

  private windBadgeHtml(align: string): string {
    if (align === 'tailwind') {
      return '<span class="wind-pill wind-tailwind">Tailwind (Fast)</span>';
    }
    if (align === 'headwind') {
      return '<span class="wind-pill wind-headwind">Headwind (Risky)</span>';
    }
    return '<span class="wind-pill wind-crosswind">Crosswind</span>';
  }

  private openConceptModal(id: ConceptId): void {
    const def = CONCEPT_WIZARDS[id];
    if (!def) return;
    this.sim.setPaused(true);
    this.conceptBadge.textContent = def.badge;
    this.conceptTitle.textContent = def.title;
    this.conceptBody.textContent = def.body;
    this.conceptRealWorld.textContent = def.realWorld;
    this.conceptModal.classList.add('visible');
  }

  private openStormModal(evt: ActiveStormEvent): void {
    const pilotCost = this.sim.upgrades.lighthouse >= 3 ? 15 : 30;
    this.stormTitle.textContent = `${evt.dhowName} Caught in a Squall!`;
    this.stormBody.textContent = `Heavy monsoon winds and towering swells threaten ${evt.dhowName}'s shipment of ${evt.cargoName}. Water: ${evt.waterAvailable}% · Lateen Sail: ${evt.sailDurability}%. Choose how your crew responds:`;

    this.stormOptions.innerHTML = `
      <button class="storm-option" data-storm="reef">
        <div class="choice-title">1. Reef the Lateen Sail (Safe & Steady)</div>
        <div class="choice-sub">Lower part of the triangular sail to protect rigging & cargo. Adds a short delay (+4.5s) and uses 10% water.</div>
      </button>
      <button class="storm-option" data-storm="rally">
        <div class="choice-title">2. Issue Extra Water & Rally Crew (Keep Speed)</div>
        <div class="choice-sub">Uses 26% fresh water and wears sails (-16%), but keeps the dhow on schedule with high morale.</div>
      </button>
      <button class="storm-option" data-storm="pilot" ${evt.canSendPilot ? '' : 'disabled'}>
        <div class="choice-title">3. Dispatch Harbor Pilot & Beacon Flares (${pilotCost} Dinars)</div>
        <div class="choice-sub">${evt.canSendPilot ? 'Guides the dhow cleanly around reefs with zero cargo loss and +5 Reputation!' : `Requires ${pilotCost} Dinars.`}</div>
      </button>
    `;

    this.stormOptions.querySelectorAll('[data-storm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = (btn as HTMLElement).dataset.storm as 'reef' | 'rally' | 'pilot';
        this.stormModal.classList.remove('visible');
        this.sim.resolveStormChoice(choice);
      });
    });

    this.stormModal.classList.add('visible');
  }

  private openUpgradesModal(): void {
    this.sim.setPaused(true);
    this.renderUpgradesList();
    this.upgradesModal.classList.add('visible');
  }

  private renderUpgradesList(): void {
    this.upgradesList.innerHTML = UPGRADES.map((u) => {
      const lv = this.sim.upgrades[u.key];
      const isMax = lv >= u.maxLevel;
      const nextCost = isMax ? 0 : u.costs[lv - 1];
      const canBuy = !isMax && this.sim.coins >= nextCost;
      return `
        <div class="upgrade-row">
          <div class="upgrade-top">
            <span class="upgrade-name">${u.name} · Lv ${lv}/${u.maxLevel}</span>
            ${
              isMax
                ? '<span class="wind-pill wind-tailwind">Max Level</span>'
                : `<button class="btn btn-coral btn-sm" data-upg="${u.key}" ${canBuy ? '' : 'disabled'}>Upgrade (${nextCost}d)</button>`
            }
          </div>
          <div style="font-size:13.5px;margin-bottom:4px;"><strong>Current:</strong> ${u.benefitByLevel[lv - 1]}</div>
          ${
            !isMax
              ? `<div style="font-size:13.5px;color:var(--teal-mid);margin-bottom:4px;"><strong>Next:</strong> ${u.benefitByLevel[lv]}</div>`
              : ''
          }
          <div style="font-size:12.5px;color:var(--ink-soft);"><em>Real-World Logistics:</em> ${u.realWorldNote}</div>
        </div>
      `;
    }).join('');

    this.upgradesList.querySelectorAll('[data-upg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = (btn as HTMLElement).dataset.upg as
          | 'warehouse'
          | 'lighthouse'
          | 'shipwright';
        if (this.sim.buyUpgrade(key)) {
          this.renderUpgradesList();
        }
      });
    });
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = GLOSSARY_TERMS.map(
      (item) => `
        <div class="glossary-row">
          <div style="font-family:var(--font-display);font-size:17px;color:var(--teal-deep);margin-bottom:3px;">${item.term}</div>
          <div style="font-size:14px;line-height:1.45;">${item.definition}</div>
        </div>
      `
    ).join('');
  }

  private openFairModal(summary: FairSummary): void {
    this.fairTitle.textContent = summary.milestoneReached
      ? `${summary.year} Grand Monsoon Fair — Master Navigator!`
      : `${summary.year} Monsoon Arrival Fair`;
    this.fairSubtitle.textContent = `Merchants from Kilwa, Mombasa, Aden, and Calicut gather at the coral-stone quays! Logistics Grade: ${summary.grade}`;
    this.fairStats.innerHTML = `
      <div><strong>Voyages Completed</strong><br/>${summary.voyagesCompleted}</div>
      <div><strong>Trade Profit</strong><br/>+${summary.profitEarned} Dinars</div>
      <div><strong>Beacons Relit</strong><br/>${summary.beaconsLitCount}</div>
      <div><strong>Storms Survived</strong><br/>${summary.stormsSurvived}</div>
      <div><strong>Fair Bonus</strong><br/>+${summary.bonusCoins} Dinars</div>
      <div><strong>Reputation Earned</strong><br/>+${summary.bonusRep}</div>
    `;
    this.fairInsight.textContent = summary.insight;
    this.btnFairContinue.textContent = summary.milestoneReached
      ? 'Keep Sailing (Endless)'
      : `Begin Year ${summary.year + 1}`;
    this.btnFairNewRun.style.display = summary.milestoneReached ? 'inline-flex' : 'none';
    this.fairModal.classList.add('visible');
  }

  render(snap: SimSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', isPlaying);
    this.uiRoot.style.display = isPlaying ? 'flex' : 'none';
    if (!isPlaying) return;

    this.hudCoins.textContent = String(snap.coins);
    this.hudRep.textContent = String(snap.reputation);
    this.hudYear.textContent = String(snap.year);

    // Monsoon Clock Dial
    const isKusi = snap.season === 'kusi';
    this.dialSeason.textContent = isKusi ? 'Kusi Monsoon' : 'Kaskazi Monsoon';
    this.dialWindDir.textContent = isKusi
      ? 'Blowing NE → Arabia/India'
      : 'Blowing SW → Swahili Coast';
    this.dialArrow.setAttribute('transform', isKusi ? 'rotate(45 32 32)' : 'rotate(225 32 32)');
    const pct = Math.min(100, Math.max(0, (snap.seasonTimer / snap.seasonLength) * 100));
    this.dialProgress.style.width = `${pct.toFixed(1)}%`;

    this.btnSpeed.textContent = `${snap.speedMultiplier}× Speed`;

    // Relight beacons quick button
    const dimCount = (['kilwa', 'mombasa', 'sofala'] as PortId[]).filter(
      (p) => snap.beacons[p] < 65
    ).length;
    if (dimCount > 0) {
      this.btnRelightAll.style.display = 'inline-flex';
      this.btnRelightAll.textContent = `Relight ${dimCount} Beacon${dimCount > 1 ? 's' : ''} (${dimCount * 15}d)`;
    } else {
      this.btnRelightAll.style.display = 'none';
    }

    // Fleet status chips at bottom
    this.renderFleetBar(snap.dhows);

    // Interactive Tutorial Banner
    if (snap.tutorialStep >= 0 && snap.tutorialStep < TUTORIAL_STEPS.length) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      this.tutBanner.classList.add('visible');
      this.tutStepBadge.textContent = `Step ${snap.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutHint.textContent = step.hint;
      this.btnTutNext.textContent =
        snap.tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Finish Guide' : 'Next →';
    } else {
      this.tutBanner.classList.remove('visible');
    }

    // Keep live at-sea drawer stats refreshed
    if (this.selectedDhowId) {
      const d = snap.dhows.find((x) => x.id === this.selectedDhowId);
      if (d && d.status !== 'docked') {
        this.renderDispatchDrawer();
      }
    }
  }

  private renderFleetBar(dhows: Dhow[]): void {
    // Rebuild only when count or concise signature changes to avoid breaking clicks
    const sig = dhows
      .map(
        (d) =>
          `${d.id}:${d.status}:${d.portId}:${d.destId}:${Math.round(d.progress * 20)}:${d.id === this.selectedDhowId}`
      )
      .join('|');
    if (this.fleetBar.dataset.sig === sig) return;
    this.fleetBar.dataset.sig = sig;

    this.fleetBar.innerHTML = dhows
      .map((d) => {
        const active = d.id === this.selectedDhowId ? 'active' : '';
        const alert = d.status === 'storm' ? 'alert' : '';
        const sub =
          d.status === 'docked'
            ? `Docked · ${PORTS[d.portId].name}`
            : d.status === 'storm'
              ? 'SQUALL ALERT!'
              : `→ ${PORTS[d.destId].name} (${Math.round(d.progress * 100)}%)`;
        return `
          <button class="dhow-chip ${active} ${alert}" data-dhow="${d.id}">
            <div>
              <div class="dhow-chip-title">⛵ ${d.name}</div>
              <div class="dhow-chip-sub">${sub}</div>
            </div>
          </button>
        `;
      })
      .join('');

    this.fleetBar.querySelectorAll('[data-dhow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.dhow!;
        this.handleDhowClick(id);
      });
    });
  }
}
