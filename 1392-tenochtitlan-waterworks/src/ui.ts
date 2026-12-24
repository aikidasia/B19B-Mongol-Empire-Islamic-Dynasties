import { CONCEPTS, TOOL_LABELS, TUTORIAL_STEPS } from './education';
import { GOAL_FOOD, GOAL_POP, GOAL_WATER, LakeSimulation } from './simulation';
import { ConceptId, GridCell, SeasonReport, ToolId } from './types';

export interface UICallbacks {
  onStartGame: () => void;
  onSelectTool: (tool: ToolId) => void;
  onAdvanceSeason: () => void;
  onToggleMute: () => void;
  onTutorialContinue: () => void;
  onTutorialSkip: () => void;
  onRestart: () => void;
  onContinueSandbox: () => void;
  onModalUiClick: () => void;
}

export class UIController {
  private titleOverlay = document.getElementById('title-overlay')!;
  private uiLayer = document.getElementById('ui-layer')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;

  private valFood = document.getElementById('val-food')!;
  private valWater = document.getElementById('val-water')!;
  private valFlood = document.getElementById('val-flood')!;
  private valPop = document.getElementById('val-pop')!;
  private valJade = document.getElementById('val-jade')!;
  private valSeason = document.getElementById('val-season')!;
  private seasonBadge = document.getElementById('season-badge')!;

  private goalPop = document.getElementById('goal-pop')!;
  private goalFood = document.getElementById('goal-food')!;
  private goalWater = document.getElementById('goal-water')!;
  private goalFlood = document.getElementById('goal-flood')!;

  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnNextSeason = document.getElementById('btn-next-season') as HTMLButtonElement;
  private nextSeasonSub = document.getElementById('next-season-sub')!;
  private toolButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.tool-btn'));
  private tileTooltip = document.getElementById('tile-tooltip')!;

  private tutorialCard = document.getElementById('tutorial-card')!;
  private tutStepTag = document.getElementById('tut-step-tag')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutHint = document.getElementById('tut-hint')!;
  private btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptTag = document.getElementById('concept-tag')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptPlain = document.getElementById('concept-plain')!;
  private conceptRealworld = document.getElementById('concept-realworld')!;
  private conceptRule = document.getElementById('concept-rule')!;
  private btnConceptClose = document.getElementById('btn-concept-close') as HTMLButtonElement;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;
  private btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;

  private endgameModal = document.getElementById('endgame-modal')!;
  private endgameTag = document.getElementById('endgame-tag')!;
  private endgameTitle = document.getElementById('endgame-title')!;
  private endgameBody = document.getElementById('endgame-body')!;
  private endgameStats = document.getElementById('endgame-stats')!;
  private btnContinueSandbox = document.getElementById('btn-continue-sandbox') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart-game') as HTMLButtonElement;

  private seasonToast = document.getElementById('season-toast')!;
  private toastTitle = document.getElementById('toast-title')!;
  private toastBody = document.getElementById('toast-body')!;
  private toastTimeout: number | null = null;

  private callbacks: UICallbacks;
  private conceptQueue: ConceptId[] = [];
  private activeConcept: ConceptId | null = null;

  constructor(callbacks: UICallbacks) {
    this.callbacks = callbacks;
    this.bindEvents();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.callbacks.onStartGame();
    });

    for (const btn of this.toolButtons) {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool as ToolId;
        this.callbacks.onSelectTool(tool);
      });
    }

    this.btnNextSeason.addEventListener('click', () => {
      this.callbacks.onAdvanceSeason();
    });

    this.btnMute.addEventListener('click', () => {
      this.callbacks.onToggleMute();
    });

    this.btnTutNext.addEventListener('click', () => {
      this.callbacks.onTutorialContinue();
    });

    this.btnTutSkip.addEventListener('click', () => {
      this.callbacks.onTutorialSkip();
    });

    this.btnConceptClose.addEventListener('click', () => {
      this.callbacks.onModalUiClick();
      this.closeConceptModal();
    });

    this.btnGlossary.addEventListener('click', () => {
      this.callbacks.onModalUiClick();
      this.glossaryModal.classList.remove('hidden');
    });

    this.btnGlossaryClose.addEventListener('click', () => {
      this.callbacks.onModalUiClick();
      this.glossaryModal.classList.add('hidden');
    });

    this.btnRestart.addEventListener('click', () => {
      this.callbacks.onRestart();
    });

    this.btnContinueSandbox.addEventListener('click', () => {
      this.endgameModal.classList.add('hidden');
      this.callbacks.onContinueSandbox();
    });
  }

  public showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.uiLayer.classList.add('hidden');
    this.endgameModal.classList.add('hidden');
    this.conceptModal.classList.add('hidden');
    this.glossaryModal.classList.add('hidden');
  }

  public showGameplay(): void {
    this.titleOverlay.classList.add('hidden');
    this.uiLayer.classList.remove('hidden');
    this.endgameModal.classList.add('hidden');
  }

  public setMutedLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  public setSelectedTool(tool: ToolId): void {
    for (const btn of this.toolButtons) {
      btn.classList.toggle('active', btn.dataset.tool === tool);
    }
  }

  public updateMetrics(sim: LakeSimulation): void {
    const m = sim.metrics;
    this.valFood.textContent = String(m.foodYield);
    this.valWater.textContent = `${m.freshwaterPct}%`;
    this.valFlood.textContent = `${m.floodProtectionPct}%`;
    this.valFlood.className = `metric-value ${m.floodProtectionPct >= 70 ? 'jade' : m.floodProtectionPct < 45 ? 'warn' : ''}`;
    this.valPop.textContent = String(m.population);
    this.valJade.textContent = String(m.jade);

    const seasonLabel =
      m.seasonType === 'major_flood'
        ? `Season ${m.seasonNumber} · MAJOR FLOOD`
        : m.seasonType === 'rainy'
          ? `Season ${m.seasonNumber} · Rainy Surge`
          : `Season ${m.seasonNumber} · Dry`;
    this.valSeason.textContent = seasonLabel;
    this.seasonBadge.classList.toggle('rainy', m.seasonType !== 'dry');
    this.nextSeasonSub.textContent =
      m.seasonType === 'dry' ? `+${m.jadeIncome} Jade` : 'Test Flood Guard!';

    // Goal strip
    this.goalPop.textContent = `Pop ${m.population}/${GOAL_POP}`;
    this.goalPop.classList.toggle('done', m.population >= GOAL_POP);
    this.goalFood.textContent = `Food ${m.foodYield}/${GOAL_FOOD}`;
    this.goalFood.classList.toggle('done', m.foodYield >= GOAL_FOOD);
    this.goalWater.textContent = `Freshwater ${m.freshwaterPct}%/${GOAL_WATER}%`;
    this.goalWater.classList.toggle('done', m.freshwaterPct >= GOAL_WATER);
    this.goalFlood.textContent = m.survivedFloodSurge
      ? 'Flood Surge Survived'
      : 'Survive Flood Surge';
    this.goalFlood.classList.toggle('done', m.survivedFloodSurge);

    this.refreshGlossary(sim.unlockedConcepts);
  }

  public updateTutorial(active: boolean, stepIndex: number): void {
    for (const btn of this.toolButtons) {
      btn.classList.remove('pulse-guide');
    }
    this.btnNextSeason.classList.remove('pulse-guide');

    if (!active || stepIndex >= TUTORIAL_STEPS.length) {
      this.tutorialCard.classList.add('hidden');
      return;
    }

    const step = TUTORIAL_STEPS[stepIndex];
    this.tutorialCard.classList.remove('hidden');
    this.tutStepTag.textContent = `Guide ${stepIndex + 1} of ${TUTORIAL_STEPS.length}`;
    this.tutTitle.textContent = step.title;
    this.tutBody.textContent = step.body;
    this.tutHint.textContent = step.hint;
    this.btnTutNext.classList.toggle('hidden', !step.manualContinue);

    if (step.highlightTool) {
      const target = this.toolButtons.find((b) => b.dataset.tool === step.highlightTool);
      target?.classList.add('pulse-guide');
    }
    if (step.highlightSeasonBtn) {
      this.btnNextSeason.classList.add('pulse-guide');
    }
  }

  public updateHoverTooltip(cell: GridCell | null, selectedTool: ToolId): void {
    if (!cell) {
      this.tileTooltip.classList.add('hidden');
      return;
    }
    this.tileTooltip.classList.remove('hidden');
    if (cell.kind === 'chinampa') {
      this.tileTooltip.textContent = cell.salinized
        ? 'Chinampa (SALINIZED! 0 Food) — Block eastern saltwater with Salt Dikes on the golden line!'
        : `Chinampa Garden · Yield: +${cell.foodYield} Food/season ${
            cell.freshwaterReach ? '· Freshwater Boosted' : ''
          }`;
    } else if (cell.kind === 'canal') {
      this.tileTooltip.textContent = cell.connectedCanal
        ? 'Canoe Canal (Connected to City) — Irrigates nearby Chinampas & carries trading canoes.'
        : 'Canoe Canal (Disconnected) — Connect this canal to the Central Plaza so canoes can reach it.';
    } else if (cell.kind === 'aqueduct') {
      this.tileTooltip.textContent = cell.freshwaterReach
        ? 'Freshwater Aqueduct (Flowing) — Carrying clean spring water from the western highlands.'
        : 'Freshwater Aqueduct (Dry) — Connect to the sparkling western Highland Springs (left edge).';
    } else if (cell.kind === 'dike') {
      this.tileTooltip.textContent =
        'Great Saltwater Dike — Blocks eastern brackish saltwater & boosts Flood Guard.';
    } else if (cell.kind === 'causeway') {
      this.tileTooltip.textContent = `Removable Causeway (Drawbridge ${
        cell.drawbridgeOpen ? 'OPEN for canoes & drainage' : 'CLOSED'
      }) — Tap again with Causeway tool to toggle.`;
    } else if (cell.kind === 'city') {
      this.tileTooltip.textContent =
        'Tenochtitlan Ceremonial Plaza — Connect Canals, Aqueducts, and Causeways here!';
    } else if (cell.baseKind === 'spring') {
      this.tileTooltip.textContent =
        'Chapultepec Highland Spring — Start an Aqueduct chain next to this spring to pipe fresh water.';
    } else if (cell.baseKind === 'saltwater') {
      this.tileTooltip.textContent =
        'Eastern Brackish Saltwater — Too salty for crops. Seal the golden dike line to keep it out!';
    } else if (cell.isDikeLine) {
      this.tileTooltip.textContent = `Golden Dike Boundary — Ideal spot for a Saltwater Dike! (Selected: ${TOOL_LABELS[selectedTool]})`;
    } else {
      this.tileTooltip.textContent = `Shallow Lake Texcoco${
        cell.salinized ? ' (Brackish Seepage!)' : ''
      } — Tap to build ${TOOL_LABELS[selectedTool]}.`;
    }
  }

  public enqueueConceptPopup(conceptId: ConceptId): void {
    if (this.activeConcept === conceptId || this.conceptQueue.includes(conceptId)) return;
    this.conceptQueue.push(conceptId);
    if (!this.activeConcept) {
      this.showNextConcept();
    }
  }

  private showNextConcept(): void {
    const next = this.conceptQueue.shift();
    if (!next) {
      this.activeConcept = null;
      this.conceptModal.classList.add('hidden');
      return;
    }
    this.activeConcept = next;
    const entry = CONCEPTS[next];
    this.conceptTag.textContent = entry.category;
    this.conceptTitle.textContent = entry.title;
    this.conceptPlain.textContent = entry.plainLanguage;
    this.conceptRealworld.textContent = entry.realWorldConnection;
    this.conceptRule.textContent = entry.gameRule;
    this.conceptModal.classList.remove('hidden');
  }

  public closeConceptModal(): void {
    this.showNextConcept();
  }

  private refreshGlossary(unlocked: Set<ConceptId>): void {
    const order: ConceptId[] = [
      'chinampa',
      'canal',
      'aqueduct',
      'dike',
      'causeway',
      'flood_surge',
      'salinization',
    ];
    this.glossaryList.innerHTML = '';
    for (const id of order) {
      const entry = CONCEPTS[id];
      const isUnlocked = unlocked.has(id);
      const div = document.createElement('div');
      div.className = 'glossary-entry';
      div.innerHTML = isUnlocked
        ? `<h3>${entry.title}</h3>
           <p>${entry.plainLanguage}</p>
           <p class="rw-note"><strong>Real-World Engineering:</strong> ${entry.realWorldConnection}</p>`
        : `<h3>${entry.title} <span style="font-size:12px; color:#c7bca1;">(Locked — discover in play)</span></h3>
           <p style="opacity:0.75;">Select or encounter this hydraulic system in Lake Texcoco to unlock its full field guide notes.</p>`;
      this.glossaryList.appendChild(div);
    }
  }

  public showSeasonToast(report: SeasonReport): void {
    this.toastTitle.textContent = report.title;
    this.toastBody.textContent = report.summary;
    this.seasonToast.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.seasonToast.classList.add('hidden');
    }, 3200);
  }

  public showEndgame(outcome: 'victory' | 'defeat', sim: LakeSimulation): void {
    const m = sim.metrics;
    if (outcome === 'victory') {
      this.endgameTag.textContent = 'Chief Hydraulic Planner Victory';
      this.endgameTitle.textContent = 'Tenochtitlan Flourishes!';
      this.endgameBody.textContent =
        'You engineered a resilient island capital in Lake Texcoco — feeding over 220 citizens with chinampa gardens, piping fresh spring water, and holding back the Rainy Season flood surge!';
      this.btnContinueSandbox.classList.remove('hidden');
    } else {
      this.endgameTag.textContent = 'Hydraulic Challenge';
      this.endgameTitle.textContent = 'Lake Texcoco Overwhelmed the City';
      this.endgameBody.textContent =
        'Brackish floodwaters or food shortages halted the capital. Try sealing the golden eastern dike line early and linking chinampas to the plaza with turquoise canoe canals!';
      this.btnContinueSandbox.classList.add('hidden');
    }
    this.endgameStats.innerHTML = `
      <strong>Final Engineering Report</strong>
      Population: ${m.population} · Food Yield: ${m.foodYield}/season · Freshwater: ${m.freshwaterPct}% · Flood Guard: ${m.floodProtectionPct}% · Score: ${m.score}
    `;
    this.endgameModal.classList.remove('hidden');
  }
}
