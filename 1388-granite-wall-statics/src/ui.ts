import type {
  CameraMode,
  ConceptDefinition,
  StageConfig,
  ToolMode,
  WallAnalysis,
} from './types';
import { CONCEPTS, STAGES, TUTORIAL_STEPS } from './stages';

export interface UICallbacks {
  onStartGame: () => void;
  onSelectStage: (stageId: number) => void;
  onSelectTool: (tool: ToolMode) => void;
  onToggleCamera: () => void;
  onTogglePlumb: () => void;
  onToggleVectors: () => void;
  onToggleMute: () => void;
  onLoadStarter: () => void;
  onClearWall: () => void;
  onRunRainTest: () => void;
  onSkipTutorial: () => void;
  onModalClosed: () => void;
}

export class GameUI {
  private titleOverlay = document.getElementById('title-overlay') as HTMLDivElement;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private uiRoot = document.getElementById('ui-root') as HTMLDivElement;

  private stageSelect = document.getElementById('stage-select') as HTMLSelectElement;
  private metricStability = document.getElementById('metric-stability') as HTMLSpanElement;
  private metricHeight = document.getElementById('metric-height') as HTMLSpanElement;
  private metricBatter = document.getElementById('metric-batter') as HTMLSpanElement;
  private metricDrains = document.getElementById('metric-drains') as HTMLSpanElement;
  private metricDrainWrap = document.getElementById('metric-drain-wrap') as HTMLDivElement;

  private btnCamera = document.getElementById('btn-camera') as HTMLButtonElement;
  private btnPlumb = document.getElementById('btn-plumb') as HTMLButtonElement;
  private btnVectors = document.getElementById('btn-vectors') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private tutorialBanner = document.getElementById('tutorial-banner') as HTMLDivElement;
  private tutorialStepTag = document.getElementById('tutorial-step-tag') as HTMLDivElement;
  private tutorialText = document.getElementById('tutorial-text') as HTMLDivElement;
  private btnSkipTutorial = document.getElementById('btn-skip-tutorial') as HTMLButtonElement;

  private advisorBar = document.getElementById('advisor-bar') as HTMLDivElement;
  private advisorText = document.getElementById('advisor-text') as HTMLDivElement;
  private vectorLegend = document.getElementById('vector-legend') as HTMLDivElement;

  private paletteBar = document.getElementById('palette-bar') as HTMLDivElement;
  private blockButtons: HTMLButtonElement[] = [];
  private btnGuideFill = document.getElementById('btn-guide-fill') as HTMLButtonElement;
  private btnClear = document.getElementById('btn-clear') as HTMLButtonElement;
  private btnRainTest = document.getElementById('btn-rain-test') as HTMLButtonElement;
  private rainProgressPill = document.getElementById('rain-progress-pill') as HTMLDivElement;
  private rainBarFill = document.getElementById('rain-bar-fill') as HTMLDivElement;
  private rainStatusLabel = document.getElementById('rain-status-label') as HTMLSpanElement;

  private modalBackdrop = document.getElementById('modal-backdrop') as HTMLDivElement;
  private modalKicker = document.getElementById('modal-kicker') as HTMLDivElement;
  private modalTitle = document.getElementById('modal-title') as HTMLHeadingElement;
  private modalBody = document.getElementById('modal-body') as HTMLDivElement;
  private modalPlainBox = document.getElementById('modal-plain-box') as HTMLDivElement;
  private modalPlainText = document.getElementById('modal-plain-text') as HTMLDivElement;
  private modalExtra = document.getElementById('modal-extra') as HTMLDivElement;
  private modalActions = document.getElementById('modal-actions') as HTMLDivElement;

  private callbacks: UICallbacks;
  private modalOpen = false;
  private isTouch = window.matchMedia('(pointer: coarse)').matches;

  constructor(callbacks: UICallbacks) {
    this.callbacks = callbacks;
    this.blockButtons = Array.from(this.paletteBar.querySelectorAll<HTMLButtonElement>('.block-btn'));

    // Populate stage selector
    for (const st of STAGES) {
      const opt = document.createElement('option');
      opt.value = String(st.id);
      opt.textContent = st.shortName;
      this.stageSelect.appendChild(opt);
    }

    // Wire events
    this.btnStart.addEventListener('click', () => this.callbacks.onStartGame());
    this.stageSelect.addEventListener('change', () => {
      this.callbacks.onSelectStage(Number(this.stageSelect.value));
    });

    for (const btn of this.blockButtons) {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool as ToolMode | undefined;
        if (tool && !btn.disabled) {
          this.callbacks.onSelectTool(tool);
        }
      });
    }

    this.btnCamera.addEventListener('click', () => this.callbacks.onToggleCamera());
    this.btnPlumb.addEventListener('click', () => this.callbacks.onTogglePlumb());
    this.btnVectors.addEventListener('click', () => this.callbacks.onToggleVectors());
    this.btnGlossary.addEventListener('click', () => this.showGlossaryModal());
    this.btnMute.addEventListener('click', () => this.callbacks.onToggleMute());
    this.btnGuideFill.addEventListener('click', () => this.callbacks.onLoadStarter());
    this.btnClear.addEventListener('click', () => this.callbacks.onClearWall());
    this.btnRainTest.addEventListener('click', () => this.callbacks.onRunRainTest());
    this.btnSkipTutorial.addEventListener('click', () => this.callbacks.onSkipTutorial());
  }

  setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.dataset.gate = 'ready';
    this.btnStart.textContent = 'Start Building';
  }

  showGameplay(): void {
    this.titleOverlay.classList.add('hidden');
    this.uiRoot.classList.remove('hidden');
  }

  isModalOpen(): boolean {
    return this.modalOpen;
  }

  closeModal(): void {
    if (!this.modalOpen) return;
    this.modalOpen = false;
    this.modalBackdrop.classList.add('hidden');
    this.uiRoot.classList.remove('hidden');
    this.callbacks.onModalClosed();
  }

  updateStage(stage: StageConfig, completedStages: number[]): void {
    this.stageSelect.value = String(stage.id);
    // Mark completed stages in dropdown
    for (let i = 0; i < this.stageSelect.options.length; i++) {
      const st = STAGES[i];
      const done = completedStages.includes(st.id);
      this.stageSelect.options[i].textContent = done ? `✓ ${st.shortName}` : st.shortName;
    }

    // Unlock/lock palette buttons
    for (const btn of this.blockButtons) {
      const tool = btn.dataset.tool as ToolMode;
      if (tool === 'erase') {
        btn.disabled = false;
      } else {
        btn.disabled = !stage.unlockedTools.includes(tool);
      }
    }

    this.metricDrainWrap.classList.toggle('hidden', !stage.unlockedTools.includes('drain'));
  }

  updateSelectedTool(tool: ToolMode): void {
    for (const btn of this.blockButtons) {
      btn.classList.toggle('selected', btn.dataset.tool === tool);
    }
  }

  updateCameraButton(mode: CameraMode): void {
    this.btnCamera.textContent = mode === 'side' ? 'Orbit 3D' : 'Side View';
    this.btnCamera.classList.toggle('active', mode === 'orbit');
  }

  updatePlumbButton(active: boolean): void {
    this.btnPlumb.classList.toggle('active', active);
  }

  updateVectorsButton(active: boolean): void {
    this.btnVectors.classList.toggle('active', active);
    this.vectorLegend.classList.toggle('hidden', !active);
  }

  updateMuteButton(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Muted' : 'Sound On';
  }

  updateAnalysis(analysis: WallAnalysis, stage: StageConfig): void {
    this.metricStability.textContent = `${analysis.stabilityScore}%`;
    this.metricStability.className = 'metric-val ' + (
      analysis.stabilityScore >= stage.minStability
        ? 'good'
        : analysis.stabilityScore >= 55
        ? 'warn'
        : 'bad'
    );

    this.metricHeight.textContent = `${analysis.maxCourseReached} / ${stage.targetCourses}`;
    this.metricHeight.className = 'metric-val ' + (
      analysis.maxCourseReached >= stage.targetCourses ? 'good' : ''
    );

    this.metricBatter.textContent = `${analysis.batterAngleDeg.toFixed(1)}°`;
    this.metricBatter.className = 'metric-val ' + (
      analysis.maxCourseReached < 2
        ? ''
        : analysis.batterAngleDeg >= 5 && analysis.batterAngleDeg <= 18
        ? 'good'
        : 'warn'
    );

    this.metricDrains.textContent = `${analysis.drainCount}`;
    this.metricDrains.className = 'metric-val ' + (
      analysis.drainCount >= stage.minDrainsRecommended ? 'good' : 'warn'
    );

    this.advisorText.textContent = analysis.advisorMessage;
    this.advisorBar.classList.remove('good', 'danger');
    if (analysis.advisorTone === 'good') this.advisorBar.classList.add('good');
    if (analysis.advisorTone === 'danger') this.advisorBar.classList.add('danger');
  }

  updateTutorialStep(stepIndex: number | null): void {
    if (stepIndex === null || stepIndex < 0 || stepIndex >= TUTORIAL_STEPS.length) {
      this.tutorialBanner.classList.add('hidden');
      return;
    }
    const step = TUTORIAL_STEPS[stepIndex];
    this.tutorialStepTag.textContent = step.tag;
    this.tutorialText.textContent = this.isTouch
      ? step.text.replace('Tap or click', 'Tap').replace('(or press V)', '').replace('(or press Space)', '')
      : step.text;
    this.tutorialBanner.classList.remove('hidden');
  }

  updateRainTesting(testing: boolean, progress: number): void {
    this.rainProgressPill.classList.toggle('hidden', !testing);
    this.btnRainTest.classList.toggle('testing', testing);
    this.btnRainTest.textContent = testing ? 'Stop Rain' : 'Run Rain Test';
    this.rainBarFill.style.width = `${Math.round(progress * 100)}%`;
    this.rainStatusLabel.textContent = progress < 0.5 ? 'Rain Rising…' : 'Peak Runoff!';
    this.btnClear.disabled = testing;
    this.btnGuideFill.disabled = testing;
  }

  showConceptModal(concept: ConceptDefinition, onContinue?: () => void): void {
    this.modalOpen = true;
    this.uiRoot.classList.add('hidden');
    this.modalKicker.textContent = concept.kicker;
    this.modalTitle.textContent = concept.title;
    this.modalBody.textContent = concept.body;
    this.modalPlainBox.classList.remove('hidden');
    this.modalPlainText.textContent = concept.plainWords;
    this.modalExtra.innerHTML = '';
    this.modalActions.innerHTML = '';

    const btn = document.createElement('button');
    btn.className = 'btn-primary';
    btn.textContent = 'Got It';
    btn.addEventListener('click', () => {
      this.closeModal();
      onContinue?.();
    });
    this.modalActions.appendChild(btn);
    this.modalBackdrop.classList.remove('hidden');
  }

  showGlossaryModal(): void {
    this.modalOpen = true;
    this.uiRoot.classList.add('hidden');
    this.modalKicker.textContent = 'Master Mason Field Guide';
    this.modalTitle.textContent = 'Engineering Terms in Plain Words';
    this.modalBody.textContent =
      'Quick reference for every dry-stone architectural concept used in Granite Wall Statics.';
    this.modalPlainBox.classList.add('hidden');

    const list = document.createElement('div');
    list.className = 'glossary-list';
    for (const key of Object.keys(CONCEPTS)) {
      const c = CONCEPTS[key];
      const entry = document.createElement('div');
      entry.className = 'glossary-entry';
      entry.innerHTML = `<div class="glossary-term">${c.title}</div><div class="glossary-def">${c.plainWords}</div>`;
      list.appendChild(entry);
    }
    this.modalExtra.innerHTML = '';
    this.modalExtra.appendChild(list);

    this.modalActions.innerHTML = '';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn-primary';
    closeBtn.textContent = 'Back to Blueprint';
    closeBtn.addEventListener('click', () => this.closeModal());
    this.modalActions.appendChild(closeBtn);
    this.modalBackdrop.classList.remove('hidden');
  }

  showRainResultModal(opts: {
    passed: boolean;
    stage: StageConfig;
    analysis: WallAnalysis;
    hasNextStage: boolean;
    onNextStage: () => void;
    onRevise: () => void;
  }): void {
    this.modalOpen = true;
    this.uiRoot.classList.add('hidden');
    this.modalKicker.textContent = opts.passed ? 'Weather Test Passed!' : 'Masonry Unstable';
    this.modalTitle.textContent = opts.passed
      ? `${opts.stage.shortName} Complete`
      : 'The Wall Needs Reinforcement';

    if (opts.passed) {
      this.modalBody.textContent =
        `Your dry-stone granite enclosure stood strong against the seasonal storm with ${opts.analysis.stabilityScore}% stability and a ${opts.analysis.batterAngleDeg.toFixed(1)}° battered slope!`;
      this.modalPlainBox.classList.remove('hidden');
      this.modalPlainText.textContent =
        opts.analysis.drainCount > 0
          ? `Your ${opts.analysis.drainCount} drainage channels vented rainwater safely while your wide base and staggered granite courses locked together through gravity and friction.`
          : 'Your wide foundation and gentle inward batter directed the granite’s weight safely down into the bedrock—no mortar required!';
    } else {
      const reasons: string[] = [];
      if (opts.analysis.maxCourseReached < opts.stage.targetCourses) {
        reasons.push(`Height reached ${opts.analysis.maxCourseReached} of ${opts.stage.targetCourses} courses.`);
      }
      if (opts.analysis.failedCount > 0) {
        reasons.push(`${opts.analysis.failedCount} glowing red stone band(s) slipped under water thrust.`);
      }
      if (opts.analysis.stabilityScore < opts.stage.minStability) {
        reasons.push(`Stability was ${opts.analysis.stabilityScore}% (goal: ${opts.stage.minStability}%).`);
      }
      this.modalBody.textContent = reasons.join(' ');
      this.modalPlainBox.classList.remove('hidden');
      this.modalPlainText.textContent = opts.analysis.advisorMessage;
    }

    this.modalExtra.innerHTML = '';
    this.modalActions.innerHTML = '';

    const reviseBtn = document.createElement('button');
    reviseBtn.className = opts.passed ? 'btn-secondary' : 'btn-primary';
    reviseBtn.textContent = opts.passed ? 'Keep Editing' : 'Revise Wall';
    reviseBtn.addEventListener('click', () => {
      this.closeModal();
      opts.onRevise();
    });
    this.modalActions.appendChild(reviseBtn);

    if (opts.passed && opts.hasNextStage) {
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn-primary';
      nextBtn.textContent = 'Next Stage →';
      nextBtn.addEventListener('click', () => {
        this.closeModal();
        opts.onNextStage();
      });
      this.modalActions.appendChild(nextBtn);
    }

    this.modalBackdrop.classList.remove('hidden');
  }
}
