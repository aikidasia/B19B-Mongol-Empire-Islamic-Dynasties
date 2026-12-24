import { CONCEPT_WIZARDS, GLOSSARY_ENTRIES } from './education';
import { SCENARIOS } from './scenarios';
import {
  BridgeMetrics,
  ConceptId,
  CrossingStrategy,
  SaveData,
  ScenarioConfig,
  ToolType,
  TutorialStep,
} from './types';

export interface UICallbacks {
  onStart: () => void;
  onSelectScenario: (index: number) => void;
  onSelectTool: (tool: ToolType) => void;
  onChangeAnchorAngle: (angle: number) => void;
  onToggleFloodSurge: () => void;
  onChangeStrategy: (strategy: CrossingStrategy) => void;
  onRunTest: () => void;
  onClearBridge: () => void;
  onToggleMute: () => void;
  onSkipTutorial: () => void;
  onCloseConcept: () => void;
  onRetryResult: () => void;
  onNextScenario: () => void;
  onPlayClick: () => void;
}

export class BlueprintUI {
  private cb: UICallbacks;

  private uiLayer = document.getElementById('ui-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private scenarioStrip = document.getElementById('scenario-strip')!;
  private valLoad = document.getElementById('val-load')!;
  private valDrift = document.getElementById('val-drift')!;
  private valAngle = document.getElementById('val-angle')!;
  private valSafety = document.getElementById('val-safety')!;
  private valBudget = document.getElementById('val-budget')!;

  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnTest = document.getElementById('btn-test') as HTMLButtonElement;
  private btnSurge = document.getElementById('btn-surge') as HTMLButtonElement;
  private ctrlAngle = document.getElementById('ctrl-angle')!;
  private sliderAngle = document.getElementById('slider-angle') as HTMLInputElement;
  private valCableAngle = document.getElementById('val-cable-angle')!;
  private ctrlStrategy = document.getElementById('ctrl-strategy')!;
  private selStrategy = document.getElementById('sel-strategy') as HTMLSelectElement;

  private tutBanner = document.getElementById('tutorial-banner')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutHint = document.getElementById('tut-hint')!;

  private modalConcept = document.getElementById('modal-concept')!;
  private conceptBadge = document.getElementById('concept-badge')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptPlain = document.getElementById('concept-plain')!;
  private conceptApply = document.getElementById('concept-apply')!;
  private conceptReal = document.getElementById('concept-real')!;
  private conceptFormula = document.getElementById('concept-formula')!;

  private modalResult = document.getElementById('modal-result')!;
  private resultBadge = document.getElementById('result-badge')!;
  private resultTitle = document.getElementById('result-title')!;
  private resultStars = document.getElementById('result-stars')!;
  private resultDiagnosis = document.getElementById('result-diagnosis')!;
  private resultHistory = document.getElementById('result-history')!;
  private resultReal = document.getElementById('result-real')!;
  private btnResultNext = document.getElementById('btn-result-next') as HTMLButtonElement;

  private modalGlossary = document.getElementById('modal-glossary')!;
  private glossaryList = document.getElementById('glossary-list')!;

  constructor(callbacks: UICallbacks) {
    this.cb = callbacks;
    this.populateGlossary();
    this.bindEvents();
    this.syncHudVisibility();
  }

  private syncHudVisibility(): void {
    const titleVisible = !this.titleOverlay.classList.contains('hidden');
    const hidden = titleVisible || this.isAnyModalOpen();
    this.uiLayer.classList.toggle('ui-hidden', hidden);
  }

  private bindEvents(): void {
    document.getElementById('btn-start')!.addEventListener('click', () => {
      this.cb.onStart();
    });

    this.scenarioStrip.querySelectorAll<HTMLButtonElement>('.plan-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onPlayClick();
        const idx = Number(btn.dataset.scenario ?? 0);
        this.cb.onSelectScenario(idx);
      });
    });

    document.querySelectorAll<HTMLButtonElement>('.tool-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onPlayClick();
        const tool = btn.dataset.tool as ToolType;
        this.cb.onSelectTool(tool);
      });
    });

    this.sliderAngle.addEventListener('input', () => {
      const deg = Number(this.sliderAngle.value);
      this.valCableAngle.textContent = `${deg}°`;
      this.cb.onChangeAnchorAngle(deg);
    });

    this.btnSurge.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.cb.onToggleFloodSurge();
    });

    this.selStrategy.addEventListener('change', () => {
      this.cb.onPlayClick();
      this.cb.onChangeStrategy(this.selStrategy.value as CrossingStrategy);
    });

    this.btnTest.addEventListener('click', () => {
      this.cb.onRunTest();
    });

    document.getElementById('btn-clear')!.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.cb.onClearBridge();
    });

    this.btnMute.addEventListener('click', () => {
      this.cb.onToggleMute();
    });

    document.getElementById('btn-skip-tut')!.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.cb.onSkipTutorial();
    });

    document.getElementById('btn-concept-ok')!.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.hideConcept();
      this.cb.onCloseConcept();
    });

    document.getElementById('btn-result-retry')!.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.hideResult();
      this.cb.onRetryResult();
    });

    this.btnResultNext.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.hideResult();
      this.cb.onNextScenario();
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.modalGlossary.classList.add('visible');
      this.syncHudVisibility();
    });

    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.cb.onPlayClick();
      this.modalGlossary.classList.remove('visible');
      this.syncHudVisibility();
    });
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const entry of GLOSSARY_ENTRIES) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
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

  public setTitleVisible(visible: boolean): void {
    this.titleOverlay.classList.toggle('hidden', !visible);
    this.syncHudVisibility();
  }

  public updateScenarioTabs(activeIdx: number, save: SaveData): void {
    this.scenarioStrip.querySelectorAll<HTMLButtonElement>('.plan-btn').forEach((btn) => {
      const idx = Number(btn.dataset.scenario ?? 0);
      const sc = SCENARIOS[idx];
      const stars = save.bestStars[sc.id] ?? 0;
      const starText = stars > 0 ? `<span class="star-badge">${'★'.repeat(stars)}</span>` : '';
      btn.innerHTML = `${sc.code}${starText}`;
      btn.classList.toggle('active', idx === activeIdx);
    });
  }

  public syncScenarioControls(
    scenario: ScenarioConfig,
    activeTool: ToolType,
    anchorAngle: number,
    floodSurge: boolean,
    strategy: CrossingStrategy
  ): void {
    const tools: ToolType[] = ['pontoon', 'truss', 'prefab', 'cable', 'erase'];
    for (const t of tools) {
      const btn = document.getElementById(`tool-${t}`);
      if (!btn) continue;
      const unlocked = scenario.unlockedTools.includes(t);
      btn.classList.toggle('hidden', !unlocked);
      btn.classList.toggle('active', t === activeTool);
    }

    const hasCable = scenario.unlockedTools.includes('cable');
    this.ctrlAngle.classList.toggle('hidden', !hasCable);
    this.sliderAngle.value = String(anchorAngle);
    this.valCableAngle.textContent = `${anchorAngle}°`;

    this.btnSurge.classList.toggle('hidden', !scenario.supportsFloodSurge);
    this.btnSurge.classList.toggle('active', floodSurge);
    this.btnSurge.textContent = floodSurge ? 'Flood Surge: ON' : 'Flood Surge: OFF';

    this.ctrlStrategy.classList.toggle('hidden', !scenario.supportsStrategy);
    this.selStrategy.value = strategy;
  }

  public updateMetrics(metrics: BridgeMetrics, testing: boolean): void {
    this.valLoad.textContent = `${metrics.loadCapacityTons} / ${metrics.requiredLoadTons}t`;
    this.valLoad.className =
      'metric-value ' +
      (metrics.loadCapacityTons >= metrics.requiredLoadTons * 1.2
        ? 'safe'
        : metrics.loadCapacityTons >= metrics.requiredLoadTons
          ? 'moderate'
          : 'critical');

    this.valDrift.textContent = `${metrics.currentDriftPct}% / ${metrics.maxDriftPct}%`;
    this.valDrift.className =
      'metric-value ' +
      (metrics.currentDriftPct <= metrics.maxDriftPct * 0.78
        ? 'safe'
        : metrics.currentDriftPct <= metrics.maxDriftPct
          ? 'moderate'
          : 'critical');

    this.valAngle.textContent = `${metrics.approachAngleDeg}°`;
    this.valAngle.className = 'metric-value';

    this.valSafety.textContent = `${metrics.safetyFactor.toFixed(2)}×`;
    this.valSafety.className =
      'metric-value ' +
      (metrics.safetyFactor >= metrics.requiredSafetyFactor
        ? 'safe'
        : metrics.safetyFactor >= 1.0
          ? 'moderate'
          : 'critical');

    this.valBudget.textContent = `${metrics.budgetUsed} / ${metrics.budgetLimit}`;
    this.valBudget.classList.toggle('over', metrics.budgetUsed > metrics.budgetLimit);

    this.btnTest.textContent = testing ? 'Testing...' : 'Run Stress Test';
    this.btnTest.disabled = testing;
  }

  public updateTutorial(step: TutorialStep | null): void {
    if (!step) {
      this.tutBanner.classList.remove('visible');
      this.btnTest.classList.remove('pulse-guide');
      return;
    }
    this.tutBanner.classList.add('visible');
    this.tutTitle.textContent = step.title;
    this.tutBody.textContent = step.body;
    this.tutHint.textContent = step.hint;
    this.btnTest.classList.toggle('pulse-guide', step.highlightAction === 'test');
  }

  public showConcept(id: ConceptId): void {
    const data = CONCEPT_WIZARDS[id];
    if (!data) return;
    this.conceptBadge.textContent = data.badge;
    this.conceptTitle.textContent = data.title;
    this.conceptPlain.textContent = data.plainDefinition;
    this.conceptApply.textContent = data.howToApply;
    this.conceptReal.textContent = data.realWorldLink;
    this.conceptFormula.textContent = data.keyFormula;
    this.modalConcept.classList.add('visible');
    this.syncHudVisibility();
  }

  public hideConcept(): void {
    this.modalConcept.classList.remove('visible');
    this.syncHudVisibility();
  }

  public isAnyModalOpen(): boolean {
    return (
      this.modalConcept.classList.contains('visible') ||
      this.modalResult.classList.contains('visible') ||
      this.modalGlossary.classList.contains('visible')
    );
  }

  public showResult(params: {
    passed: boolean;
    stars: number;
    diagnosis: string;
    scenario: ScenarioConfig;
    scenarioIndex: number;
    metrics: BridgeMetrics;
    strategy: CrossingStrategy;
  }): void {
    const { passed, stars, diagnosis, scenario, scenarioIndex, metrics, strategy } = params;
    this.resultBadge.textContent = passed ? 'BLUEPRINT CERTIFIED' : 'STRUCTURAL WEAK POINT';
    this.resultTitle.textContent = passed
      ? `${scenario.code} Passed!`
      : 'Stress Test Failed — Iterate & Improve';
    this.resultStars.textContent = passed ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '⚠';
    this.resultDiagnosis.textContent = diagnosis;

    let historyText = scenario.historicalNote;
    if (scenario.supportsStrategy) {
      const stratLabel =
        strategy === 'split_ford'
          ? 'Split Bridge + Flank-Ford'
          : strategy === 'main_angled'
            ? 'Angled Upstream Bridge'
            : 'Direct Main Bridge';
      historyText += ` Your chosen strategy (${stratLabel}) crossed in ~${metrics.crossingTimeMin} minutes at a ${metrics.approachAngleDeg}° approach angle.`;
    }
    this.resultHistory.textContent = historyText;
    this.resultReal.textContent = scenario.realWorldConnection;

    const hasNext = scenarioIndex < SCENARIOS.length - 1;
    this.btnResultNext.style.display = passed ? 'inline-block' : 'none';
    this.btnResultNext.textContent = hasNext ? 'Next Scenario →' : 'Replay All Plans';
    this.modalResult.classList.add('visible');
    this.syncHudVisibility();
  }

  public hideResult(): void {
    this.modalResult.classList.remove('visible');
    this.syncHudVisibility();
  }

  public updateMuteButton(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Audio: Off' : 'Audio: On';
  }
}
