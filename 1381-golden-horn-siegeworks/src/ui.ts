import type { MentorSlide, ScenarioDef, ScenarioId, SimulationEval } from './types';
import { GLOSSARY, SCENARIOS, TUTORIAL_SLIDES, getScenarioById } from './scenarios';
import { gameAudio } from './audio';

export interface UICallbacks {
  onStartGame: () => void;
  onSelectScenario: (id: ScenarioId) => void;
  onSliderChange: (values: Record<string, number>) => void;
  onFormulaChange: (isComplete: boolean) => void;
  onRunTest: () => void;
}

export class UIController {
  private cb: UICallbacks;
  private currentScenario: ScenarioDef = SCENARIOS[0];
  private completedSet: Set<ScenarioId> = new Set();
  private seenIntroSet: Set<ScenarioId> = new Set();

  // Per-scenario state
  private slotAssignments: Record<string, string | null> = {};
  private sliderValues: Record<string, number> = {};
  private formulaComplete = false;
  private lastEval: SimulationEval | null = null;
  private draggedBlockId: string | null = null;

  // Mentor modal queue
  private mentorSlides: MentorSlide[] = [];
  private mentorIndex = 0;

  // DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private topHud = document.getElementById('top-hud')!;
  private workspaceLayer = document.getElementById('workspace-layer')!;
  private scenarioTabs = document.getElementById('scenario-tabs')!;
  private hudScore = document.getElementById('hud-score')!;
  private btnMute = document.getElementById('btn-mute')!;
  private checklistItems = document.getElementById('checklist-items')!;
  private checklistProgress = document.getElementById('checklist-progress')!;

  private workbenchPanel = document.getElementById('workbench-panel')!;
  private mobileToggleBtn = document.getElementById('mobile-toggle-btn')!;
  private wbKicker = document.getElementById('wb-kicker')!;
  private wbTitle = document.getElementById('wb-title')!;
  private formulaEquation = document.getElementById('formula-equation')!;
  private blockTray = document.getElementById('block-tray')!;
  private formulaStatus = document.getElementById('formula-status')!;
  private sliderList = document.getElementById('slider-list')!;
  private strainPct = document.getElementById('strain-pct')!;
  private strainFill = document.getElementById('strain-fill')!;
  private telemetryMetrics = document.getElementById('telemetry-metrics')!;
  private btnRunTest = document.getElementById('btn-run-test') as HTMLButtonElement;

  private mentorModal = document.getElementById('mentor-modal')!;
  private mentorRole = document.getElementById('mentor-role')!;
  private mentorTitle = document.getElementById('mentor-title')!;
  private mentorBody = document.getElementById('mentor-body')!;
  private mentorTip = document.getElementById('mentor-tip')!;
  private mentorStepDots = document.getElementById('mentor-step-dots')!;
  private btnMentorNext = document.getElementById('btn-mentor-next')!;

  private tooltipModal = document.getElementById('tooltip-modal')!;
  private tooltipTitle = document.getElementById('tooltip-title')!;
  private tooltipDesc = document.getElementById('tooltip-desc')!;
  private tooltipAnalogy = document.getElementById('tooltip-analogy')!;

  private resultBanner = document.getElementById('result-banner')!;
  private resultTitle = document.getElementById('result-title')!;
  private resultDesc = document.getElementById('result-desc')!;
  private btnResultAction = document.getElementById('btn-result-action')!;

  constructor(callbacks: UICallbacks) {
    this.cb = callbacks;
    this.bindStaticEvents();
  }

  private bindStaticEvents(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.play('click');
      this.cb.onStartGame();
    });

    document.getElementById('btn-reset')!.addEventListener('click', () => {
      gameAudio.play('click');
      this.loadScenario(this.currentScenario.id, false);
    });

    this.btnRunTest.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      this.hideResultBanner();
      this.cb.onRunTest();
    });

    document.getElementById('btn-mentor')!.addEventListener('click', () => {
      gameAudio.play('click');
      this.showMentorSlides(this.currentScenario.introSlides);
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      gameAudio.play('click');
      // Show a key term for the current scenario
      const firstTerm = this.currentScenario.sliders[0]?.termKey ?? 'tension';
      this.showTooltip(firstTerm);
    });

    this.btnMute.addEventListener('click', () => {
      const muted = gameAudio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'SFX On';
    });

    this.mobileToggleBtn.addEventListener('click', () => {
      gameAudio.play('click');
      const collapsed = this.workbenchPanel.classList.toggle('collapsed');
      this.mobileToggleBtn.textContent = collapsed ? 'Open Panel' : 'Hide Panel';
    });

    document.getElementById('btn-mentor-skip')!.addEventListener('click', () => {
      gameAudio.play('click');
      this.closeMentorModal();
    });

    this.btnMentorNext.addEventListener('click', () => {
      gameAudio.play('click');
      if (this.mentorIndex < this.mentorSlides.length - 1) {
        this.mentorIndex++;
        this.renderMentorSlide();
      } else {
        this.closeMentorModal();
      }
    });

    document.getElementById('btn-tooltip-close')!.addEventListener('click', () => {
      gameAudio.play('click');
      this.tooltipModal.classList.add('hidden');
    });

    this.tooltipModal.addEventListener('click', (e) => {
      if (e.target === this.tooltipModal) {
        this.tooltipModal.classList.add('hidden');
      }
    });

    this.btnResultAction.addEventListener('click', () => {
      gameAudio.play('click');
      this.hideResultBanner();
      if (this.btnResultAction.dataset.action === 'next') {
        const nextIdx = (this.currentScenario.index + 1) % SCENARIOS.length;
        this.cb.onSelectScenario(SCENARIOS[nextIdx].id);
      }
    });
  }

  public setCompletedScenarios(ids: ScenarioId[]): void {
    this.completedSet = new Set(ids);
    this.renderScenarioTabs();
    this.hudScore.textContent = `STAMPS: ${this.completedSet.size} / ${SCENARIOS.length}`;
  }

  public showGameplay(showTutorial: boolean): void {
    this.titleOverlay.classList.add('hidden');
    this.topHud.style.display = 'flex';
    this.workspaceLayer.style.display = 'flex';
    this.btnMute.textContent = gameAudio.isMuted() ? 'Muted' : 'SFX On';
    this.renderScenarioTabs();
    if (showTutorial) {
      this.showMentorSlides([...TUTORIAL_SLIDES, ...this.currentScenario.introSlides]);
      this.seenIntroSet.add(this.currentScenario.id);
    }
  }

  public loadScenario(id: ScenarioId, showIntroIfNew = true): void {
    this.currentScenario = getScenarioById(id);
    this.slotAssignments = {};
    for (const s of this.currentScenario.slots) {
      this.slotAssignments[s.id] = null;
    }
    this.sliderValues = {};
    for (const sl of this.currentScenario.sliders) {
      this.sliderValues[sl.id] = sl.defaultValue;
    }
    this.formulaComplete = false;
    this.hideResultBanner();

    this.wbKicker.textContent = this.currentScenario.kicker;
    this.wbTitle.textContent = this.currentScenario.title;

    this.renderScenarioTabs();
    this.renderFormulaBuilder();
    this.renderSliders();
    this.evaluateAndRefresh();
    this.cb.onFormulaChange(false);
    this.cb.onSliderChange({ ...this.sliderValues });

    if (showIntroIfNew && !this.seenIntroSet.has(id)) {
      this.seenIntroSet.add(id);
      this.showMentorSlides(this.currentScenario.introSlides);
    }
  }

  public getSliderValues(): Record<string, number> {
    return { ...this.sliderValues };
  }

  public isFormulaComplete(): boolean {
    return this.formulaComplete;
  }

  public isDesignSafe(): boolean {
    return Boolean(this.lastEval?.isSafe);
  }

  public showTestResult(passed: boolean, reason: string | null): void {
    this.resultBanner.classList.remove('hidden', 'fail');
    if (passed) {
      this.completedSet.add(this.currentScenario.id);
      this.renderScenarioTabs();
      this.hudScore.textContent = `STAMPS: ${this.completedSet.size} / ${SCENARIOS.length}`;
      this.renderChecklist();

      const allDone = this.completedSet.size >= SCENARIOS.length;
      this.resultTitle.textContent = allDone
        ? 'Master Siege Engineer! All 3 Schematics Approved!'
        : 'Schematic Approved!';
      this.resultDesc.textContent = this.currentScenario.successSummary;
      this.btnResultAction.textContent = allDone ? 'Explore Again' : 'Next Challenge →';
      this.btnResultAction.dataset.action = allDone ? 'close' : 'next';
    } else {
      this.resultBanner.classList.add('fail');
      this.resultTitle.textContent = 'Structural Warning — Adjust & Retry';
      this.resultDesc.textContent = reason ?? 'Your design strained beyond safe limits. Tune the sliders and try again!';
      this.btnResultAction.textContent = 'Adjust Design';
      this.btnResultAction.dataset.action = 'close';
    }
  }

  public hideResultBanner(): void {
    this.resultBanner.classList.add('hidden');
  }

  private renderScenarioTabs(): void {
    this.scenarioTabs.innerHTML = '';
    for (const sc of SCENARIOS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scenario-tab';
      if (sc.id === this.currentScenario.id) btn.classList.add('active');
      const done = this.completedSet.has(sc.id);
      if (done) btn.classList.add('completed');
      btn.innerHTML = `<span>${sc.shortTitle}</span>${done ? '<span class="tab-badge">✓</span>' : ''}`;
      btn.addEventListener('click', () => {
        gameAudio.play('click');
        this.cb.onSelectScenario(sc.id);
      });
      this.scenarioTabs.appendChild(btn);
    }
  }

  private renderFormulaBuilder(): void {
    this.formulaEquation.innerHTML = '';
    const lhs = document.createElement('span');
    lhs.textContent = this.currentScenario.equationLHS;
    this.formulaEquation.appendChild(lhs);

    for (const slot of this.currentScenario.slots) {
      if (slot.prefix) {
        const pre = document.createElement('span');
        pre.textContent = slot.prefix;
        this.formulaEquation.appendChild(pre);
      }

      const assignedId = this.slotAssignments[slot.id];
      const assignedBlock = this.currentScenario.blocks.find((b) => b.id === assignedId);

      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'formula-slot';
      el.dataset.slotId = slot.id;
      el.textContent = assignedBlock ? assignedBlock.label : 'Drop ?';

      if (assignedBlock) {
        el.classList.add('filled');
        if (assignedBlock.id === slot.expectedBlockId) {
          el.classList.add('correct');
        } else {
          el.classList.add('wrong');
        }
      }

      // Click filled slot to remove block
      el.addEventListener('click', () => {
        if (this.slotAssignments[slot.id]) {
          this.slotAssignments[slot.id] = null;
          gameAudio.play('click');
          this.afterFormulaUpdate();
        }
      });

      // Drag-and-drop listeners
      el.addEventListener('dragover', (e) => {
        e.preventDefault();
        el.classList.add('drag-over');
      });
      el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
      el.addEventListener('drop', (e) => {
        e.preventDefault();
        el.classList.remove('drag-over');
        const blockId = e.dataTransfer?.getData('text/plain') || this.draggedBlockId;
        if (blockId) {
          this.assignBlockToSlot(slot.id, blockId);
        }
      });

      this.formulaEquation.appendChild(el);

      if (slot.suffix) {
        const suf = document.createElement('span');
        suf.textContent = slot.suffix;
        this.formulaEquation.appendChild(suf);
      }
    }

    // Render draggable + tappable math blocks tray
    this.blockTray.innerHTML = '';
    const usedSet = new Set(Object.values(this.slotAssignments).filter(Boolean));
    for (const block of this.currentScenario.blocks) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'math-block';
      btn.textContent = block.label;
      btn.draggable = true;
      const isUsed = usedSet.has(block.id);
      if (isUsed) btn.classList.add('used');

      btn.addEventListener('dragstart', (e) => {
        this.draggedBlockId = block.id;
        e.dataTransfer?.setData('text/plain', block.id);
      });
      btn.addEventListener('dragend', () => {
        this.draggedBlockId = null;
      });

      // Tap / Click places block into the first empty or incorrect slot (great for mobile + desktop!)
      btn.addEventListener('click', () => {
        const targetSlot =
          this.currentScenario.slots.find((s) => !this.slotAssignments[s.id]) ??
          this.currentScenario.slots.find((s) => this.slotAssignments[s.id] !== s.expectedBlockId);
        if (targetSlot) {
          this.assignBlockToSlot(targetSlot.id, block.id);
        }
      });

      this.blockTray.appendChild(btn);
    }

    // Validate formula
    const allFilled = this.currentScenario.slots.every((s) => Boolean(this.slotAssignments[s.id]));
    const allCorrect = this.currentScenario.slots.every(
      (s) => this.slotAssignments[s.id] === s.expectedBlockId,
    );
    this.formulaComplete = allCorrect;

    if (allCorrect) {
      this.formulaStatus.className = 'formula-status ok';
      this.formulaStatus.textContent = '✓ Formula Verified! Now tune the sliders below.';
    } else if (allFilled) {
      this.formulaStatus.className = 'formula-status hint';
      this.formulaStatus.textContent = 'Check red slots — tap a red slot to swap blocks, or ask Mentor!';
    } else {
      this.formulaStatus.className = 'formula-status';
      this.formulaStatus.textContent = '';
    }
  }

  private assignBlockToSlot(slotId: string, blockId: string): void {
    // Clear block if already used in another slot
    for (const key of Object.keys(this.slotAssignments)) {
      if (this.slotAssignments[key] === blockId) {
        this.slotAssignments[key] = null;
      }
    }
    this.slotAssignments[slotId] = blockId;
    gameAudio.play('snap');
    this.afterFormulaUpdate();
  }

  private afterFormulaUpdate(): void {
    this.renderFormulaBuilder();
    this.renderChecklist();
    this.cb.onFormulaChange(this.formulaComplete);
  }

  private renderSliders(): void {
    this.sliderList.innerHTML = '';
    for (const sl of this.currentScenario.sliders) {
      const row = document.createElement('div');
      row.className = 'slider-row';

      const top = document.createElement('div');
      top.className = 'slider-top';

      const termBtn = document.createElement('span');
      termBtn.className = 'term-link';
      termBtn.innerHTML = `${sl.label} <span class="term-q">?</span>`;
      termBtn.addEventListener('click', () => {
        gameAudio.play('click');
        this.showTooltip(sl.termKey);
      });

      const valBadge = document.createElement('span');
      valBadge.className = 'slider-val';
      const curVal = this.sliderValues[sl.id];
      valBadge.textContent = `${sl.format ? sl.format(curVal) : curVal}${sl.unit}`;

      top.appendChild(termBtn);
      top.appendChild(valBadge);

      const input = document.createElement('input');
      input.type = 'range';
      input.className = 'slider-input';
      input.min = String(sl.min);
      input.max = String(sl.max);
      input.step = String(sl.step);
      input.value = String(curVal);

      input.addEventListener('input', () => {
        const num = parseFloat(input.value);
        this.sliderValues[sl.id] = num;
        valBadge.textContent = `${sl.format ? sl.format(num) : num}${sl.unit}`;
        gameAudio.play('tick', { volume: 0.32 });
        this.evaluateAndRefresh();
        this.cb.onSliderChange({ ...this.sliderValues });
      });

      row.appendChild(top);
      row.appendChild(input);
      this.sliderList.appendChild(row);
    }
  }

  private evaluateAndRefresh(): void {
    this.lastEval = this.currentScenario.evaluate(this.sliderValues);
    const pct = Math.round(this.lastEval.strainRatio * 100);
    this.strainPct.textContent = `${pct}%`;
    this.strainFill.style.width = `${Math.min(100, Math.max(4, pct))}%`;

    if (this.lastEval.strainRatio <= 0.75) {
      this.strainFill.style.background = '#22c58b';
    } else if (this.lastEval.strainRatio <= 0.88) {
      this.strainFill.style.background = '#f59e0b';
    } else {
      this.strainFill.style.background = '#ef4444';
    }

    this.telemetryMetrics.innerHTML = '';
    for (const m of this.lastEval.metrics) {
      const cell = document.createElement('div');
      cell.className = 'metric-cell';
      const color =
        m.status === 'danger' ? '#ff9388' : m.status === 'warn' ? '#ffd075' : '#8ef0c8';
      cell.innerHTML = `<span>${m.label}</span><strong style="color:${color}">${m.value}</strong>`;
      this.telemetryMetrics.appendChild(cell);
    }

    this.renderChecklist();
  }

  private renderChecklist(): void {
    const step1Done = this.formulaComplete;
    const step2Done = Boolean(this.lastEval?.isSafe);
    const step3Done = this.completedSet.has(this.currentScenario.id);
    const doneCount = (step1Done ? 1 : 0) + (step2Done ? 1 : 0) + (step3Done ? 1 : 0);

    this.checklistProgress.textContent = `${doneCount}/3`;
    const items = [
      { label: 'Assemble physics formula blocks', done: step1Done },
      { label: 'Balance sliders into safe strain zone', done: step2Done },
      { label: 'Pass Load Test & earn Blue Stamp', done: step3Done },
    ];

    this.checklistItems.innerHTML = '';
    for (const it of items) {
      const li = document.createElement('li');
      li.className = `checklist-item${it.done ? ' done' : ''}`;
      li.innerHTML = `<span class="check-box">${it.done ? '✓' : ''}</span><span>${it.label}</span>`;
      this.checklistItems.appendChild(li);
    }
  }

  private showMentorSlides(slides: MentorSlide[]): void {
    if (!slides.length) return;
    this.mentorSlides = slides;
    this.mentorIndex = 0;
    this.renderMentorSlide();
    document.getElementById('ui-root')!.style.display = 'none';
    this.mentorModal.classList.remove('hidden');
  }

  private closeMentorModal(): void {
    this.mentorModal.classList.add('hidden');
    document.getElementById('ui-root')!.style.display = 'flex';
  }

  private renderMentorSlide(): void {
    const slide = this.mentorSlides[this.mentorIndex];
    this.mentorRole.textContent = slide.role;
    this.mentorTitle.textContent = slide.title;
    this.mentorBody.textContent = slide.body;
    this.mentorTip.textContent = slide.tip;
    this.mentorStepDots.textContent =
      this.mentorSlides.length > 1
        ? `Step ${this.mentorIndex + 1} of ${this.mentorSlides.length}`
        : 'Engineering Brief';
    this.btnMentorNext.textContent =
      this.mentorIndex < this.mentorSlides.length - 1 ? 'Next →' : "Let's Build!";
  }

  private showTooltip(termKey: string): void {
    const entry = GLOSSARY[termKey] ?? GLOSSARY.tension;
    this.tooltipTitle.textContent = entry.title;
    this.tooltipDesc.textContent = entry.definition;
    this.tooltipAnalogy.textContent = entry.analogy;
    this.tooltipModal.classList.remove('hidden');
  }
}
