import { CONCEPTS, GLOSSARY_ENTRIES, NODE_METADATA, TUTORIAL_STEPS } from '../data/education';
import { GameSim, ToastEvent } from '../sim/GameSim';
import { NodeId, SimSnapshot } from '../types';

export interface HudCallbacks {
  onStartGame: () => void;
  onToggleMute: () => boolean;
}

interface ActionDef {
  title: string;
  sub: string;
  variant?: 'primary' | 'warn';
  disabled: boolean;
  onClick: () => void;
}

export class HudController {
  private sim: GameSim;
  private callbacks: HudCallbacks;
  private toastTimeout: number | null = null;
  private lastActionSignature = '';
  private lastSelectedNode: NodeId | null = null;
  private glossaryOpen = false;
  private pausedBeforeGlossary = false;

  // DOM elements
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private titleModal = document.getElementById('title-modal')!;
  private conceptModal = document.getElementById('concept-modal')!;
  private glossaryModal = document.getElementById('glossary-modal')!;
  private endModal = document.getElementById('end-modal')!;
  private alertBanner = document.getElementById('alert-banner')!;

  private statFood = document.getElementById('stat-food')!;
  private statUnrest = document.getElementById('stat-unrest')!;
  private valFood = document.getElementById('val-food')!;
  private barFood = document.getElementById('bar-food')!;
  private valSilver = document.getElementById('val-silver')!;
  private valUnrest = document.getElementById('val-unrest')!;
  private barUnrest = document.getElementById('bar-unrest')!;
  private valArchive = document.getElementById('val-archive')!;
  private barArchive = document.getElementById('bar-archive')!;

  private weatherPill = document.getElementById('weather-pill')!;
  private valSeason = document.getElementById('val-season')!;
  private valWeather = document.getElementById('val-weather')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private tutorialCard = document.getElementById('tutorial-card')!;
  private tutStepLabel = document.getElementById('tut-step-label')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutHint = document.getElementById('tut-hint')!;
  private btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

  private nodePanel = document.getElementById('node-panel')!;
  private nodeTitle = document.getElementById('node-title')!;
  private nodeDesc = document.getElementById('node-desc')!;
  private nodeStatus = document.getElementById('node-status')!;
  private nodeActions = document.getElementById('node-actions')!;
  private btnNodeClose = document.getElementById('btn-node-close') as HTMLButtonElement;

  private conceptBadge = document.getElementById('concept-badge')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptRealworld = document.getElementById('concept-realworld')!;
  private btnConceptOk = document.getElementById('btn-concept-ok') as HTMLButtonElement;

  private glossaryList = document.getElementById('glossary-list')!;
  private btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;
  private btnGlossaryDone = document.getElementById('btn-glossary-done') as HTMLButtonElement;

  private endBadge = document.getElementById('end-badge')!;
  private endTitle = document.getElementById('end-title')!;
  private endBody = document.getElementById('end-body')!;
  private endStats = document.getElementById('end-stats')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;
  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;

  constructor(sim: GameSim, callbacks: HudCallbacks) {
    this.sim = sim;
    this.callbacks = callbacks;

    this.populateGlossary();
    this.bindEvents();

    this.sim.on('stateChanged', (snap: SimSnapshot) => this.render(snap));
    this.sim.on('toast', (ev: ToastEvent) => this.showToast(ev.text, !!ev.danger));

    this.render(this.sim.getSnapshot());
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const item of GLOSSARY_ENTRIES) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.innerHTML = `<div class="glossary-term">${item.term}</div><div class="glossary-def">${item.definition}</div>`;
      this.glossaryList.appendChild(div);
    }
  }

  private bindEvents(): void {
    this.btnStartGame.addEventListener('click', () => this.callbacks.onStartGame());
    this.btnPlayAgain.addEventListener('click', () => this.callbacks.onStartGame());

    this.btnPause.addEventListener('click', () => this.sim.togglePause());
    this.btnMute.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnGlossary.addEventListener('click', () => this.openGlossary());
    this.btnGlossaryClose.addEventListener('click', () => this.closeGlossary());
    this.btnGlossaryDone.addEventListener('click', () => this.closeGlossary());

    this.btnTutNext.addEventListener('click', () => this.sim.advanceTutorial());
    this.btnTutSkip.addEventListener('click', () => this.sim.skipTutorial());
    this.btnNodeClose.addEventListener('click', () => this.sim.selectNode(null));
    this.btnConceptOk.addEventListener('click', () => this.sim.dismissConcept());
  }

  private openGlossary(): void {
    if (this.glossaryOpen) return;
    this.glossaryOpen = true;
    this.pausedBeforeGlossary = this.sim.paused;
    this.sim.setPaused(true);
    this.glossaryModal.classList.remove('hidden');
  }

  private closeGlossary(): void {
    if (!this.glossaryOpen) return;
    this.glossaryOpen = false;
    this.glossaryModal.classList.add('hidden');
    if (!this.pausedBeforeGlossary) {
      this.sim.setPaused(false);
    }
  }

  private showToast(text: string, danger: boolean): void {
    this.alertBanner.textContent = text;
    this.alertBanner.classList.toggle('danger', danger);
    this.alertBanner.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.alertBanner.classList.add('hidden');
    }, 4400);
  }

  private render(snap: SimSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    const isTitle = snap.screen === 'title';
    const isEnd = snap.screen === 'victory' || snap.screen === 'gameover';

    this.titleModal.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    this.endModal.classList.toggle('hidden', !isEnd);

    // Top HUD stats
    const foodPct = Math.round(snap.food);
    const unrestPct = Math.round(snap.unrest);
    const archivePct = Math.floor(snap.archive);
    const silverAmt = Math.floor(snap.silver);

    this.valFood.textContent = `${foodPct}%`;
    this.barFood.style.width = `${foodPct}%`;
    this.barFood.style.backgroundColor = foodPct < 30 ? '#B54A35' : foodPct < 55 ? '#B88635' : '#4A6B57';
    this.statFood.classList.toggle('danger', foodPct < 30);

    this.valSilver.textContent = `${silverAmt}`;

    this.valUnrest.textContent = `${unrestPct}%`;
    this.barUnrest.style.width = `${unrestPct}%`;
    this.barUnrest.style.backgroundColor = unrestPct >= 65 ? '#B54A35' : unrestPct >= 35 ? '#B88635' : '#7A9E87';
    this.statUnrest.classList.toggle('danger', unrestPct >= 65);

    this.valArchive.textContent = `${archivePct}%`;
    this.barArchive.style.width = `${archivePct}%`;

    // Weather & Season pill
    this.valSeason.textContent = `Day ${snap.day} · ${snap.season}`;
    if (snap.weatherWarningTimer > 0 && snap.upcomingWeather) {
      this.valWeather.textContent = `⚠ ${this.sim.getWeatherLabel(snap.upcomingWeather)} (${Math.ceil(snap.weatherWarningTimer)}s)`;
      this.weatherPill.className = 'weather-pill warning';
    } else if (snap.weather !== 'clear') {
      this.valWeather.textContent = `${this.sim.getWeatherLabel(snap.weather)} (${Math.ceil(snap.weatherDurationLeft)}s)`;
      this.weatherPill.className = 'weather-pill hazard';
    } else {
      this.valWeather.textContent = 'Clear Seas';
      this.weatherPill.className = 'weather-pill';
    }

    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);

    // Tutorial Card
    if (isPlaying && snap.tutorialActive && !snap.activeConcept) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      this.tutorialCard.classList.remove('hidden');
      this.tutStepLabel.textContent = `Step ${snap.tutorialStep + 1} of ${TUTORIAL_STEPS.length} · Interactive Onboarding`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutHint.textContent = step.hint;
      this.btnTutNext.textContent = snap.tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Finish' : 'Next';
    } else {
      this.tutorialCard.classList.add('hidden');
    }

    // Concept Explanation Modal
    if (isPlaying && snap.activeConcept) {
      const entry = CONCEPTS[snap.activeConcept];
      this.conceptBadge.textContent = entry.badge;
      this.conceptTitle.textContent = entry.title;
      this.conceptBody.textContent = entry.body;
      this.conceptRealworld.textContent = entry.realWorld;
      this.conceptModal.classList.remove('hidden');
    } else {
      this.conceptModal.classList.add('hidden');
    }

    // Node Action Drawer
    if (isPlaying && snap.selectedNode && !snap.activeConcept) {
      this.renderNodePanel(snap, snap.selectedNode);
      this.nodePanel.classList.remove('hidden');
    } else {
      this.nodePanel.classList.add('hidden');
      this.lastSelectedNode = null;
      this.lastActionSignature = '';
    }

    // Victory / Game Over Modal
    if (isEnd) {
      const won = snap.screen === 'victory';
      this.endBadge.textContent = won ? 'Archive Preserved · Victory' : 'Administration Collapsed';
      this.endTitle.textContent = won ? 'Tripitaka Koreana Safeguarded!' : 'Ganghwa Court Overwhelmed';
      this.endBody.textContent = snap.endReason;
      this.endStats.innerHTML = `
        <div class="summary-stat"><span>Archive Preserved</span><strong>${Math.floor(snap.archive)}%</strong></div>
        <div class="summary-stat"><span>Days Governed</span><strong>Day ${snap.day}</strong></div>
        <div class="summary-stat"><span>Ferries Completed</span><strong>${snap.ferriesCompleted}</strong></div>
        <div class="summary-stat"><span>Printing Tech</span><strong>${snap.metalTypeUnlocked ? 'Metal Type' : 'Woodblocks'}</strong></div>
      `;
    }
  }

  private renderNodePanel(snap: SimSnapshot, nodeId: NodeId): void {
    const meta = NODE_METADATA[nodeId];
    this.nodeTitle.textContent = meta.name;
    this.nodeDesc.textContent = meta.description;

    const actions: ActionDef[] = [];
    let status = '';

    if (nodeId === 'dock') {
      const northRisk = Math.round(this.sim.getFerryFailChance('north', snap.weather) * 100);
      const southRisk = Math.round(this.sim.getFerryFailChance('south', snap.weather) * 100);
      status = `${snap.ferries.length}/3 Ferries Sailing`;
      actions.push({
        title: 'Dispatch Northern Strait Ferry',
        sub: `12 Silver → +22% Food · Fast (${northRisk}% weather risk)`,
        variant: 'primary',
        disabled: snap.silver < 12 || snap.ferries.length >= 3,
        onClick: () => this.sim.dispatchFerry('north')
      });
      actions.push({
        title: 'Dispatch Southern Tide Ferry',
        sub: `18 Silver → +34% Food · Larger haul (${southRisk}% weather risk)`,
        disabled: snap.silver < 18 || snap.ferries.length >= 3,
        onClick: () => this.sim.dispatchFerry('south')
      });
    } else if (nodeId === 'saltpan') {
      const readyPct = Math.floor(snap.saltCharge);
      const gain = Math.round((snap.saltLevel === 1 ? 20 : 30) * (snap.saltCharge / 100));
      status = `Salt Crust: ${readyPct}%`;
      actions.push({
        title: `Harvest Salt (+${gain} Silver)`,
        sub: readyPct >= 40 ? 'Collect evaporated coastal salt now' : 'Wait for brine to reach 40%',
        variant: 'primary',
        disabled: readyPct < 40,
        onClick: () => this.sim.harvestSalt()
      });
      if (snap.saltLevel < 2) {
        actions.push({
          title: 'Expand Salt Pans',
          sub: '35 Silver → Permanently boost passive & harvest Silver',
          disabled: snap.silver < 35,
          onClick: () => this.sim.upgradeSaltPans()
        });
      }
    } else if (nodeId === 'workshop') {
      const supPct = Math.round(snap.supplies);
      status = supPct <= 0 ? 'HALTED · 0% Supplies' : `Supplies: ${supPct}% · ${snap.metalTypeUnlocked ? 'Metal Type' : 'Woodblocks'}`;
      actions.push({
        title: 'Restock Ink & Paper Supplies',
        sub: '18 Silver → +48% Supplies (keeps archive carving active)',
        variant: 'primary',
        disabled: snap.silver < 18 || supPct >= 98,
        onClick: () => this.sim.restockWorkshop()
      });
      if (!snap.metalTypeUnlocked) {
        const unlockedReq = snap.archive >= 25;
        actions.push({
          title: 'Cast Movable Metal Type',
          sub: unlockedReq
            ? '45 Silver → 2× Archive Speed & lower supply burn!'
            : 'Requires 25% Archive Preservation & 45 Silver',
          variant: 'warn',
          disabled: !unlockedReq || snap.silver < 45,
          onClick: () => this.sim.upgradeMetalType()
        });
      }
    } else if (nodeId === 'granary') {
      status = `Food: ${Math.round(snap.food)}% · ${snap.granaryReinforced ? 'Reinforced' : 'Standard'}`;
      actions.push({
        title: 'Distribute Emergency Relief',
        sub:
          snap.reliefCooldown > 0
            ? `Cooldown: ${Math.ceil(snap.reliefCooldown)}s`
            : '16 Silver, 6% Food → -24% Public Unrest',
        variant: 'primary',
        disabled: snap.reliefCooldown > 0 || snap.silver < 16 || snap.food < 10,
        onClick: () => this.sim.distributeRelief()
      });
      if (!snap.granaryReinforced) {
        actions.push({
          title: 'Reinforce Royal Granary',
          sub: '30 Silver → Cuts spoilage & raid food loss in half',
          disabled: snap.silver < 30,
          onClick: () => this.sim.reinforceGranary()
        });
      }
    } else if (nodeId === 'court') {
      status = `Unrest: ${Math.round(snap.unrest)}%`;
      actions.push({
        title: 'Send Mainland Court Appeal',
        sub:
          snap.appealCooldown > 0
            ? `Cooldown: ${Math.ceil(snap.appealCooldown)}s`
            : '22 Silver → -18% Unrest + Emergency Royal Grain Convoy',
        variant: 'primary',
        disabled: snap.appealCooldown > 0 || snap.silver < 22,
        onClick: () => this.sim.sendCourtAppeal()
      });
      actions.push({
        title: 'Issue Scholarly Decree',
        sub:
          snap.decreeTimer > 0
            ? `Active: ${Math.ceil(snap.decreeTimer)}s remaining`
            : '16 Silver → +45% Archive Speed for 16s',
        disabled: snap.decreeTimer > 0 || snap.silver < 16,
        onClick: () => this.sim.issueDecree()
      });
    } else if (nodeId === 'mainland') {
      status = `Strait: ${this.sim.getWeatherLabel(snap.weather)}`;
      actions.push({
        title: 'Open Ferry Dock Dispatch',
        sub: 'Jump to Ganghwa Ferry Dock to launch a grain ferry',
        variant: 'primary',
        disabled: false,
        onClick: () => this.sim.selectNode('dock')
      });
    }

    this.nodeStatus.textContent = status;

    // Avoid rebuilding DOM buttons every frame unless node or button states changed
    const sig =
      nodeId +
      '|' +
      actions.map((a) => `${a.title}:${a.sub}:${a.disabled}`).join('|');
    if (sig !== this.lastActionSignature || this.lastSelectedNode !== nodeId) {
      this.lastActionSignature = sig;
      this.lastSelectedNode = nodeId;
      this.nodeActions.innerHTML = '';
      for (const act of actions) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `action-btn ${act.variant ?? ''}`.trim();
        btn.disabled = act.disabled;
        btn.innerHTML = `<span class="action-btn-title">${act.title}</span><span class="action-btn-sub">${act.sub}</span>`;
        btn.addEventListener('click', act.onClick);
        this.nodeActions.appendChild(btn);
      }
    }
  }
}
