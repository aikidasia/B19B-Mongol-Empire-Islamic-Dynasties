import { CONCEPTS, GLOSSARY, TUTORIAL_STEPS } from './education';
import { coordToLabel, getTerrain, terrainLabel } from './mapData';
import type { CartographyRenderer } from './renderer';
import type { SteppeSimulation } from './simulation';
import type { InteractionMode } from './types';

export class UIController {
  private sim: SteppeSimulation;
  private renderer: CartographyRenderer;
  private onToggleMute: () => boolean;
  private onSfx: (key: string) => void;
  private onStartCampaign: (withTutorial: boolean) => void;
  private onRestartCampaign: () => void;

  private tutorialActive = false;
  private tutorialIndex = 0;
  private isCoarse = window.matchMedia('(pointer: coarse)').matches;

  // DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private topHud = document.getElementById('top-hud')!;
  private commandPanel = document.getElementById('command-panel')!;
  private unitTabs = document.getElementById('unit-tabs')!;
  private analystLog = document.getElementById('analyst-log')!;

  private hudDay = document.getElementById('hud-day')!;
  private hudCohesion = document.getElementById('hud-cohesion')!;
  private hudIntel = document.getElementById('hud-intel')!;
  private hudWeather = document.getElementById('hud-weather')!;
  private hudScore = document.getElementById('hud-score')!;
  private hudModeHint = document.getElementById('hud-mode-hint')!;

  private selName = document.getElementById('sel-name')!;
  private selLag = document.getElementById('sel-lag')!;
  private selStrBar = document.getElementById('sel-str-bar')!;
  private selStrVal = document.getElementById('sel-str-val')!;
  private selSupBar = document.getElementById('sel-sup-bar')!;
  private selSupVal = document.getElementById('sel-sup-val')!;
  private selOrder = document.getElementById('sel-order')!;

  private tutCard = document.getElementById('tutorial-card')!;
  private tutStepLabel = document.getElementById('tut-step-label')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutTip = document.getElementById('tut-tip')!;
  private tutProgressHint = document.getElementById('tut-progress-hint')!;
  private btnTutNext = document.getElementById('btn-tut-next')!;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptTag = document.getElementById('concept-tag')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptRw = document.getElementById('concept-rw')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;

  private debriefModal = document.getElementById('debrief-modal')!;
  private debriefTag = document.getElementById('debrief-tag')!;
  private debriefTitle = document.getElementById('debrief-title')!;
  private debriefSummary = document.getElementById('debrief-summary')!;
  private debriefStats = document.getElementById('debrief-stats')!;
  private debriefTakeaway = document.getElementById('debrief-takeaway')!;

  private btnMute = document.getElementById('btn-mute')!;
  private chkTutorial = document.getElementById('chk-tutorial') as HTMLInputElement;

  constructor(opts: {
    sim: SteppeSimulation;
    renderer: CartographyRenderer;
    onToggleMute: () => boolean;
    onSfx: (key: string) => void;
    onStartCampaign: (withTutorial: boolean) => void;
    onRestartCampaign: () => void;
  }) {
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

  private buildGlossary(): void {
    this.glossaryList.innerHTML = GLOSSARY.map(
      (g) => `
      <div class="glossary-item">
        <h4>${g.term}</h4>
        <p>${g.definition}</p>
        <div class="rw">${g.realWorld}</div>
      </div>`,
    ).join('');
  }

  private bindEvents(): void {
    document.getElementById('btn-start')!.addEventListener('click', () => {
      this.onStartCampaign(this.chkTutorial.checked);
    });

    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.debriefModal.classList.add('hidden');
      this.onRestartCampaign();
    });

    document.getElementById('btn-advance')!.addEventListener('click', () => {
      this.sim.advanceDay();
      this.sync();
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.onSfx('rustle');
      this.glossaryModal.classList.remove('hidden');
    });

    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.onSfx('rustle');
      this.glossaryModal.classList.add('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.onToggleMute();
      this.btnMute.textContent = muted ? 'Audio: Off' : 'Audio: On';
    });

    document.getElementById('btn-tut-skip')!.addEventListener('click', () => {
      this.onSfx('rustle');
      this.tutorialActive = false;
      this.tutCard.classList.add('hidden');
    });

    this.btnTutNext.addEventListener('click', () => {
      this.onSfx('rustle');
      if (this.tutorialIndex < TUTORIAL_STEPS.length - 1) {
        this.tutorialIndex++;
        this.renderTutorial();
      } else {
        this.tutorialActive = false;
        this.tutCard.classList.add('hidden');
      }
    });

    document.getElementById('btn-concept-close')!.addEventListener('click', () => {
      this.onSfx('rustle');
      this.conceptModal.classList.add('hidden');
      if (this.sim.conceptQueue.length > 0) {
        this.sim.conceptQueue.shift();
      }
      if (this.sim.conceptQueue.length > 0) {
        this.showConcept(this.sim.conceptQueue[0]);
      }
    });

    // Action buttons
    const actionButtons = document.querySelectorAll<HTMLButtonElement>('#action-grid .action-btn');
    actionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.action as InteractionMode;
        this.handleActionClick(mode);
      });
    });
  }

  public startTutorial(show: boolean): void {
    this.tutorialActive = show;
    this.tutorialIndex = 0;
    if (show) {
      this.renderTutorial();
      this.tutCard.classList.remove('hidden');
    } else {
      this.tutCard.classList.add('hidden');
    }
  }

  private renderTutorial(): void {
    const step = TUTORIAL_STEPS[this.tutorialIndex];
    this.tutStepLabel.textContent = `Tutorial ${this.tutorialIndex + 1} / ${TUTORIAL_STEPS.length}`;
    this.tutTitle.textContent = step.title;
    this.tutBody.textContent = step.body;
    this.tutTip.textContent = step.tip;
    this.tutProgressHint.textContent =
      this.tutorialIndex === TUTORIAL_STEPS.length - 1 ? 'Ready to command!' : 'Interactive Guide';
    this.btnTutNext.textContent =
      this.tutorialIndex === TUTORIAL_STEPS.length - 1 ? 'Begin Plotting' : 'Next Step';
  }

  public showConcept(conceptId: string): void {
    const entry = CONCEPTS[conceptId];
    if (!entry) return;
    if (!this.conceptModal.classList.contains('hidden')) return;
    this.onSfx('rustle');
    this.conceptTag.textContent = entry.tag;
    this.conceptTitle.textContent = entry.title;
    this.conceptBody.textContent = entry.body;
    this.conceptRw.textContent = entry.realWorld;
    this.conceptModal.classList.remove('hidden');
  }

  public setInteractionMode(mode: InteractionMode): void {
    this.renderer.interactionMode = mode;
    const buttons = document.querySelectorAll<HTMLButtonElement>('#action-grid .action-btn');
    buttons.forEach((b) => {
      b.classList.toggle('active', b.dataset.action === mode);
    });
    const verb = this.isCoarse ? 'Tap' : 'Click';
    if (mode === 'march') {
      this.hudModeHint.textContent = `${verb} green tile to march`;
    } else if (mode === 'recon') {
      this.hudModeHint.textContent = `${verb} map to aim cone`;
    } else {
      this.hudModeHint.textContent = `${verb} unit or tile`;
    }
  }

  private handleActionClick(mode: InteractionMode): void {
    const u = this.sim.getUnit(this.sim.selectedUnitId);
    if (!u || u.side !== 'ally') return;

    if (mode === 'march' || mode === 'recon') {
      this.setInteractionMode(mode);
      this.onSfx('rustle');
      return;
    }

    if (mode === 'forage') {
      this.sim.plotOrder(u.id, 'forage');
      this.setInteractionMode('march');
    } else if (mode === 'shelter') {
      this.sim.plotOrder(u.id, 'shelter');
      this.setInteractionMode('march');
    } else if (mode === 'counter') {
      this.sim.plotOrder(u.id, 'counter');
      this.setInteractionMode('march');
    } else if (mode === 'courier') {
      this.sim.dispatchCourier(u.id);
    }
    this.sync();
  }

  public sync(): void {
    const snap = this.sim.getSnapshot();

    // Screen visibility
    const isTitle = snap.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', isTitle);
    this.commandPanel.classList.toggle('hidden', isTitle);

    if (snap.screen === 'gameover') {
      this.tutCard.classList.add('hidden');
      this.renderDebrief();
      this.debriefModal.classList.remove('hidden');
    } else {
      this.debriefModal.classList.add('hidden');
    }

    // Top HUD values
    this.hudDay.textContent = `${snap.day}/${snap.maxDays}`;
    this.hudCohesion.textContent = `${snap.cohesion}%`;
    this.hudCohesion.className = `val ${snap.cohesion >= 65 ? 'good' : snap.cohesion >= 45 ? 'warn' : 'danger'}`;
    this.hudIntel.textContent = String(snap.intelCount);
    const wLabel = snap.weather === 'storm' ? 'Squall!' : snap.weather === 'wind' ? 'Windy' : 'Clear';
    const nextW = snap.nextWeather === 'storm' ? '→Squall' : '';
    this.hudWeather.textContent = `${wLabel}${nextW}`;
    this.hudWeather.className = `val ${snap.weather === 'storm' ? 'danger' : snap.nextWeather === 'storm' ? 'warn' : ''}`;
    this.hudScore.textContent = String(snap.score);

    // Unit tabs
    this.unitTabs.innerHTML = '';
    for (const ally of this.sim.getAllies()) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `unit-tab${ally.id === this.sim.selectedUnitId ? ' active' : ''}`;
      btn.innerHTML = `<span>${ally.name.split(' ')[0]}</span><span class="coord">${coordToLabel(ally.col, ally.row)}</span>`;
      btn.addEventListener('click', () => {
        this.sim.selectedUnitId = ally.id;
        this.onSfx('rustle');
        this.sync();
      });
      this.unitTabs.appendChild(btn);
    }

    // Selected unit details
    const sel = this.sim.getUnit(this.sim.selectedUnitId) ?? this.sim.getCenterHQ();
    const lag = this.sim.getCommLagDays(sel);
    this.selName.textContent = `${sel.name} (${coordToLabel(sel.col, sel.row)})`;
    this.selLag.textContent = lag === 0 ? '0d Sync' : `${lag}d Lag`;
    this.selLag.className = `lag-badge${lag === 1 ? ' lag-1' : lag >= 2 ? ' lag-2' : ''}`;

    this.selStrBar.style.width = `${sel.strength}%`;
    this.selStrBar.className = `bar-fill ${sel.strength < 40 ? 'low' : 'str'}`;
    this.selStrVal.textContent = `${sel.strength}%`;

    this.selSupBar.style.width = `${sel.supply}%`;
    this.selSupBar.className = `bar-fill ${sel.supply < 30 ? 'low' : 'sup'}`;
    this.selSupVal.textContent = `${sel.supply}%`;

    const terrainName = terrainLabel(getTerrain(sel.col, sel.row));
    let orderTxt = `Terrain: ${terrainName} · Order: Hold`;
    if (sel.plannedOrder) {
      const o = sel.plannedOrder;
      const delayTxt = o.deliverOnDay > this.sim.day ? ` (Day ${o.deliverOnDay})` : '';
      if (o.type === 'march' && o.target) {
        orderTxt = `Order: March → ${coordToLabel(o.target.col, o.target.row)}${delayTxt}`;
      } else {
        orderTxt = `Order: ${o.type.toUpperCase()}${delayTxt}`;
      }
    }
    this.selOrder.textContent = orderTxt;

    // Enable/disable contextual actions
    const courierBtn = document.querySelector<HTMLButtonElement>('[data-action="courier"]');
    if (courierBtn) {
      courierBtn.disabled = sel.id === 'center' || (lag === 0 && sel.pendingOrders.length === 0);
    }
    const counterBtn = document.querySelector<HTMLButtonElement>('[data-action="counter"]');
    if (counterBtn) {
      counterBtn.disabled = !this.sim.canCounterAttack(sel);
    }

    // Analyst log
    this.analystLog.innerHTML = this.sim.logs
      .slice(0, 4)
      .map((l) => `<div class="log-entry"><strong>D${l.day}:</strong> ${l.text}</div>`)
      .join('');
  }

  private renderDebrief(): void {
    const snap = this.sim.getSnapshot();
    const won = snap.outcome === 'victory';
    this.debriefTag.textContent = won ? 'Campaign Complete · Victory' : 'Campaign Complete · Coalition Split';
    this.debriefTitle.textContent = won ? 'Feint Outmaneuvered!' : 'Formation Stretched Too Thin';
    this.debriefSummary.textContent = snap.outcomeReason;

    this.debriefStats.innerHTML = `
      <div class="debrief-stat"><div class="k">Analyst Score</div><div class="v">${snap.score}</div></div>
      <div class="debrief-stat"><div class="k">Best Score</div><div class="v">${snap.highScore}</div></div>
      <div class="debrief-stat"><div class="k">Final Cohesion</div><div class="v">${snap.cohesion}%</div></div>
      <div class="debrief-stat"><div class="k">Verified Intel</div><div class="v">${snap.intelCount}</div></div>
    `;

    this.debriefTakeaway.textContent = won
      ? 'By coordinating march spacing, watching visibility cones, and managing communication lag, you avoided the 1223 screen-and-draw trap — the same systems thinking used in real-world cartography, logistics, and crisis coordination.'
      : 'Historically in 1223, rival coalition columns were drawn days apart across the steppe until couriers could no longer coordinate them. Next run, keep detachments within 2–3 tiles of Center HQ and use High Ridges to verify enemy intent!';
  }
}
