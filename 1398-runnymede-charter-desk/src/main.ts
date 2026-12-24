import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { initAudioOnGesture, isMuted, playSfx, toggleMute } from './audio';
import {
  ARCHIVIST_TOOLS,
  CHARTER_CLAUSES,
  CONCEPT_BRIEFS,
  ENFORCEMENT_OPTIONS,
  GLOSSARY_ENTRIES,
  GRIEVANCE_CASES,
} from './data/charterData';
import { DeskCanvas } from './deskCanvas';
import { ClueSegment, GameState, GrievanceCase, PersistentRecord } from './types';

const RECORD_KEY = 'runnymede_charter_record_v1';

const DEFAULT_RECORD: PersistentRecord = {
  bestScore: 0,
  shiftsCompleted: 0,
  bestRank: 'Apprentice Scribe',
};

function createInitialState(): GameState {
  return {
    screen: 'title',
    score: 0,
    lives: 3,
    integrity: 100,
    caseIndex: 0,
    totalCases: GRIEVANCE_CASES.length,
    selectedClauseId: null,
    inspectedClueIds: [],
    caseVerified: false,
    attemptsOnCase: 0,
    totalAttempts: 0,
    correctFirstTry: 0,
    tutorialActive: true,
    tutorialStep: 1,
    activeModal: 'none',
    activeBriefId: null,
    seenBriefIds: [],
    unlockedToolIds: [],
    enforcementVerifiedIds: [],
    enforcementFeedback: null,
    feedback: null,
    muted: isMuted(),
    player: {
      x: 0,
      y: 0,
      rank: 'Apprentice Scribe',
    },
  };
}

class RunnymedeCharterGame {
  public state: GameState;
  private record: PersistentRecord = { ...DEFAULT_RECORD };
  private uiRoot: HTMLElement;
  private deskCanvas: DeskCanvas;
  private paused = false;
  private rafId = 0;
  private lastTs = 0;

  constructor() {
    const canvas = document.getElementById('desk-canvas') as HTMLCanvasElement | null;
    const uiRoot = document.getElementById('ui-root');
    if (!canvas || !uiRoot) {
      throw new Error('Missing #desk-canvas or #ui-root');
    }
    this.uiRoot = uiRoot;
    this.deskCanvas = new DeskCanvas(canvas);
    this.state = createInitialState();

    this.bindGlobalEvents();
    this.loadPersistentRecord();
    this.renderUI();
    this.startLoop();
  }

  private async loadPersistentRecord(): Promise<void> {
    try {
      const saved = await loadState<PersistentRecord>(RECORD_KEY, DEFAULT_RECORD);
      if (saved && typeof saved.bestScore === 'number') {
        this.record = saved;
      }
    } catch {
      // Fallback to default record
    }
  }

  private savePersistentRecord(): void {
    const rank = this.computeRank();
    this.state.player.rank = rank;
    const nextRecord: PersistentRecord = {
      bestScore: Math.max(this.record.bestScore, this.state.score),
      shiftsCompleted: this.record.shiftsCompleted + 1,
      bestRank: this.state.score >= this.record.bestScore ? rank : this.record.bestRank,
    };
    this.record = nextRecord;
    saveState(RECORD_KEY, nextRecord).catch(() => {});
  }

  private bindGlobalEvents(): void {
    window.addEventListener('resize', () => {
      this.deskCanvas.resize();
    });

    window.addEventListener('keydown', (ev: KeyboardEvent) => {
      if (this.state.screen === 'title') {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          this.startShift();
        }
        return;
      }

      if (ev.key === 'Escape' && this.state.activeModal !== 'none' && this.state.activeModal !== 'summary') {
        this.closeModal();
        return;
      }

      if (ev.key.toLowerCase() === 'g' && this.state.screen === 'playing') {
        if (this.state.activeModal === 'glossary') {
          this.closeModal();
        } else if (this.state.activeModal === 'none') {
          this.openGlossary();
        }
        return;
      }

      if (ev.key.toLowerCase() === 'm') {
        this.handleToggleMute();
        return;
      }

      if (this.state.screen === 'playing' && this.state.activeModal === 'none') {
        const idx = Number.parseInt(ev.key, 10);
        if (idx >= 1 && idx <= CHARTER_CLAUSES.length && !this.state.caseVerified) {
          this.selectClause(CHARTER_CLAUSES[idx - 1].id);
        } else if (ev.key === 'Enter') {
          if (this.state.caseVerified) {
            this.advanceAfterVerified();
          } else if (this.state.selectedClauseId) {
            this.verifyAndStamp();
          }
        }
      }
    });
  }

  private startLoop(): void {
    this.lastTs = performance.now();
    const tick = (now: number) => {
      const dt = (now - this.lastTs) / 1000;
      this.lastTs = now;
      if (!this.paused) {
        this.deskCanvas.step(dt);
        this.deskCanvas.render();
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public sim(seconds: number): void {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) {
      this.deskCanvas.step(dt);
    }
    this.deskCanvas.render();
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
  }

  public getCurrentCase(): GrievanceCase {
    return GRIEVANCE_CASES[Math.min(this.state.caseIndex, GRIEVANCE_CASES.length - 1)];
  }

  public startShift(): void {
    initAudioOnGesture();
    playSfx('rustle');
    this.state = createInitialState();
    this.state.screen = 'playing';
    this.state.muted = isMuted();
    this.renderUI();
  }

  public openGlossary(): void {
    initAudioOnGesture();
    playSfx('popup');
    this.state.activeModal = 'glossary';
    this.renderUI();
  }

  public closeModal(): void {
    initAudioOnGesture();
    playSfx('quill');
    this.state.activeModal = 'none';
    this.state.activeBriefId = null;
    this.renderUI();
  }

  private handleToggleMute(): void {
    initAudioOnGesture();
    this.state.muted = toggleMute();
    this.renderUI();
  }

  private triggerConceptBriefIfNew(conceptId: string): void {
    if (this.state.seenBriefIds.includes(conceptId)) return;
    if (!CONCEPT_BRIEFS[conceptId]) return;
    this.state.seenBriefIds.push(conceptId);
    this.state.activeBriefId = conceptId;
    this.state.activeModal = 'brief';
    playSfx('popup');
  }

  private advanceTutorialStep(targetStep: number): void {
    if (!this.state.tutorialActive) return;
    if (targetStep > this.state.tutorialStep) {
      this.state.tutorialStep = targetStep;
    }
  }

  private inspectClue(clueId: string, ev?: MouseEvent): void {
    initAudioOnGesture();
    if (!this.state.inspectedClueIds.includes(clueId)) {
      this.state.inspectedClueIds.push(clueId);
      this.state.score += 25;
      playSfx('inspect');
      this.deskCanvas.spawnInspectSparkle(ev?.clientX, ev?.clientY);
    } else {
      playSfx('quill');
    }

    if (this.state.tutorialActive && this.state.tutorialStep <= 2) {
      this.advanceTutorialStep(3);
    }
    this.renderUI();
  }

  private selectClause(clauseId: string): void {
    if (this.state.caseVerified) return;
    initAudioOnGesture();
    playSfx('quill');
    this.state.selectedClauseId = clauseId;
    this.state.feedback = null;

    if (this.state.tutorialActive && this.state.tutorialStep === 3) {
      this.advanceTutorialStep(4);
    }
    this.renderUI();
  }

  private verifyAndStamp(ev?: MouseEvent): void {
    if (this.state.caseVerified || !this.state.selectedClauseId) return;
    initAudioOnGesture();
    const currentCase = this.getCurrentCase();
    this.state.attemptsOnCase += 1;
    this.state.totalAttempts += 1;

    if (this.state.selectedClauseId === currentCase.correctClauseId) {
      this.state.caseVerified = true;
      const firstTryBonus = this.state.attemptsOnCase === 1 ? 150 : 90;
      if (this.state.attemptsOnCase === 1) {
        this.state.correctFirstTry += 1;
      }
      this.state.score += firstTryBonus;
      this.state.player.rank = this.computeRank();

      if (currentCase.unlocksToolId && !this.state.unlockedToolIds.includes(currentCase.unlocksToolId)) {
        this.state.unlockedToolIds.push(currentCase.unlocksToolId);
      }

      if (this.state.tutorialActive) {
        this.state.tutorialActive = false;
        this.state.tutorialStep = 0;
      }

      this.state.feedback = {
        type: 'success',
        message: currentCase.successExplanation,
        modernNote: currentCase.modernConnection,
      };

      playSfx('stamp');
      setTimeout(() => playSfx('success'), 160);
      this.deskCanvas.spawnStampBurst(ev?.clientX, ev?.clientY);
      this.renderUI();
    } else {
      this.state.integrity = Math.max(25, this.state.integrity - 10);
      this.state.lives = Math.max(1, this.state.lives - (this.state.attemptsOnCase >= 3 ? 1 : 0));
      const picked = CHARTER_CLAUSES.find((c) => c.id === this.state.selectedClauseId);
      this.state.feedback = {
        type: 'error',
        message: `${picked?.numberLabel ?? 'That clause'} addresses "${picked?.shortTitle ?? 'a different right'}". Inspect the highlighted clues on the left scroll and match the exact grievance.`,
      };
      playSfx('error');
      this.renderUI();
    }
  }

  private advanceAfterVerified(): void {
    initAudioOnGesture();
    const currentCase = this.getCurrentCase();

    // Case 6 requires the Council of 25 Enforcement Verification Check before ratification!
    if (currentCase.requiresEnforcementCheck && this.state.enforcementVerifiedIds.length < 3) {
      this.state.activeModal = 'enforcement';
      this.state.enforcementFeedback = null;
      playSfx('popup');
      this.renderUI();
      return;
    }

    if (this.state.caseIndex + 1 < GRIEVANCE_CASES.length) {
      this.state.caseIndex += 1;
      this.state.selectedClauseId = null;
      this.state.inspectedClueIds = [];
      this.state.caseVerified = false;
      this.state.attemptsOnCase = 0;
      this.state.feedback = null;
      playSfx('rustle');

      const nextCase = this.getCurrentCase();
      this.triggerConceptBriefIfNew(nextCase.conceptId);
      this.renderUI();
    } else {
      this.finishShift();
    }
  }

  private handleEnforcementPick(optionId: string): void {
    initAudioOnGesture();
    const opt = ENFORCEMENT_OPTIONS.find((o) => o.id === optionId);
    if (!opt) return;

    if (opt.isLawful) {
      if (!this.state.enforcementVerifiedIds.includes(opt.id)) {
        this.state.enforcementVerifiedIds.push(opt.id);
        this.state.score += 60;
        playSfx('inspect');
      }
      this.state.enforcementFeedback = opt.feedback;
      if (this.state.enforcementVerifiedIds.length >= 3) {
        playSfx('success');
      }
    } else {
      this.state.integrity = Math.max(25, this.state.integrity - 5);
      this.state.enforcementFeedback = opt.feedback;
      playSfx('error');
    }
    this.renderUI();
  }

  private finishShift(): void {
    this.state.screen = 'gameover';
    this.state.activeModal = 'summary';
    this.savePersistentRecord();
    playSfx('success');
    this.deskCanvas.spawnStampBurst();
    this.renderUI();
  }

  private computeRank(): string {
    const accuracy = this.getAccuracyPercent();
    if (accuracy >= 90 && this.state.integrity >= 90) return 'Grand Keeper of the Rolls';
    if (accuracy >= 70) return 'Senior Charter Archivist';
    return 'Royal Scribe Apprentice';
  }

  private getAccuracyPercent(): number {
    if (this.state.totalAttempts === 0) return 100;
    const solved = this.state.caseIndex + (this.state.caseVerified ? 1 : 0);
    return Math.min(100, Math.round((solved / this.state.totalAttempts) * 100));
  }

  private getInspectedKeywords(): Set<string> {
    const currentCase = this.getCurrentCase();
    const kws = new Set<string>();
    for (const seg of currentCase.segments) {
      if (typeof seg !== 'string' && this.state.inspectedClueIds.includes(seg.id)) {
        kws.add(seg.keyword.toLowerCase());
      }
    }
    return kws;
  }

  private getCaseClues(c: GrievanceCase): ClueSegment[] {
    return c.segments.filter((s): s is ClueSegment => typeof s !== 'string');
  }

  private renderUI(): void {
    this.uiRoot.innerHTML = '';

    if (this.state.screen === 'title') {
      this.renderTitleScreen();
      return;
    }

    this.renderHudBar();

    if (this.state.tutorialActive && this.state.screen === 'playing') {
      this.renderTutorialStrip();
    }

    if (this.state.screen === 'playing') {
      this.renderToolsStrip();
      this.renderDeskWorkspace();
    }

    if (this.state.activeModal === 'brief') {
      this.renderConceptBriefModal();
    } else if (this.state.activeModal === 'glossary') {
      this.renderGlossaryModal();
    } else if (this.state.activeModal === 'enforcement') {
      this.renderEnforcementModal();
    } else if (this.state.activeModal === 'summary' || this.state.screen === 'gameover') {
      this.renderSummaryModal();
    }
  }

  private renderTitleScreen(): void {
    const wrap = document.createElement('div');
    wrap.className = 'title-screen';

    const bestNote =
      this.record.shiftsCompleted > 0
        ? `<div class="case-meta" style="margin-top:10px;">Best Record: <strong>${this.record.bestScore} pts</strong> • ${this.record.bestRank}</div>`
        : '';

    wrap.innerHTML = `
      <div class="title-banner">
        <div class="title-emblem-row">
          <img class="title-seal-img" src="assets/sprites/wax_seal_verified.png" alt="Royal Charter Seal" />
          <span class="title-year-pill">Runnymede • June 1215</span>
        </div>
        <h1 class="title-heading">Runnymede Charter Desk</h1>
        <p class="title-subtitle">
          Step into the role of a <strong>Medieval Constitutional Archivist</strong>. Audit real feudal grievances,
          inspect clues with your magnifying glass, match Magna Carta clauses, and verify the Council of 25.
        </p>
        <div class="title-pillars">
          <div class="pillar-card">
            <div class="pillar-title">1. Inspect Clues</div>
            <div class="pillar-text">Examine baronial scrolls to uncover hidden feudal abuses in plain English.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-title">2. Match Clauses</div>
            <div class="pillar-text">Pair each grievance with the right 1215 Magna Carta article and stamp the wax seal.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-title">3. Enforce the Law</div>
            <div class="pillar-text">Verify the Council of 25 enforcement rules and see how 1215 shapes modern rights.</div>
          </div>
        </div>
        <div class="title-actions">
          <button id="btn-start-shift" class="btn-primary" type="button">Begin Archivist Shift</button>
        </div>
        ${bestNote}
      </div>
    `;

    this.uiRoot.appendChild(wrap);
    const startBtn = wrap.querySelector('#btn-start-shift') as HTMLButtonElement | null;
    startBtn?.addEventListener('click', () => this.startShift());
  }

  private renderHudBar(): void {
    const hud = document.createElement('header');
    hud.className = 'hud-bar';

    const caseLabel = `${Math.min(this.state.caseIndex + 1, this.state.totalCases)}/${this.state.totalCases}`;
    const muteLabel = this.state.muted ? '🔇 Muted' : '🔊 Sound';

    hud.innerHTML = `
      <div class="hud-brand">
        <img class="hud-seal-mini" src="assets/sprites/wax_seal_verified.png" alt="" />
        <div class="hud-title-group">
          <div class="hud-title">Runnymede Charter Desk</div>
          <div class="hud-subtitle">1215 Constitutional Audit</div>
        </div>
      </div>
      <div class="hud-metrics">
        <div class="metric-pill">
          <span class="metric-label">Case</span>
          <span class="metric-value">${caseLabel}</span>
        </div>
        <div class="metric-pill">
          <span class="metric-label">Integrity</span>
          <div class="integrity-bar-wrap" aria-label="Charter Integrity ${this.state.integrity}%">
            <div class="integrity-bar-fill" style="width:${this.state.integrity}%"></div>
          </div>
          <span class="metric-value">${this.state.integrity}%</span>
        </div>
        <div class="metric-pill">
          <span class="metric-label">Score</span>
          <span class="metric-value">${this.state.score}</span>
        </div>
      </div>
      <div class="hud-controls">
        <button id="btn-glossary" class="btn-secondary hud-btn" type="button" title="Open Archivist's Glossary (G)">📖 Glossary</button>
        <button id="btn-mute" class="btn-secondary hud-btn" type="button" title="Toggle Audio (M)">${muteLabel}</button>
      </div>
    `;

    this.uiRoot.appendChild(hud);
    hud.querySelector('#btn-glossary')?.addEventListener('click', () => this.openGlossary());
    hud.querySelector('#btn-mute')?.addEventListener('click', () => this.handleToggleMute());
  }

  private renderTutorialStrip(): void {
    const strip = document.createElement('div');
    strip.className = 'tutorial-strip';

    const steps: Record<number, { tag: string; msg: string; btn?: string }> = {
      1: {
        tag: 'Tutorial • Step 1 of 4 — Welcome, Archivist!',
        msg: 'Barons have brought their grievances to Runnymede. First, let’s learn what "Scutage" means, then inspect your first scroll.',
        btn: 'Inspect First Clue →',
      },
      2: {
        tag: 'Tutorial • Step 2 of 4 — Magnifying Glass Inspection',
        msg: 'Tap or click any glowing golden clue phrase on the Baronial Grievance Scroll (left) to examine it with your lens.',
      },
      3: {
        tag: 'Tutorial • Step 3 of 4 — Match the Charter Clause',
        msg: 'Great catch! Now select the matching Magna Carta article from the Charter Tray on the right (look for Scutage & Common Counsel).',
      },
      4: {
        tag: 'Tutorial • Step 4 of 4 — Verify & Stamp',
        msg: 'You’ve selected a clause! Press the red "Verify & Stamp" button to seal your official ruling in crimson wax.',
      },
    };

    const current = steps[this.state.tutorialStep] ?? steps[2];
    const actionHtml = current.btn
      ? `<button id="btn-tut-next" class="btn-secondary btn-vellum" type="button" style="min-height:38px;padding:6px 12px;font-size:13px;">${current.btn}</button>`
      : '';

    strip.innerHTML = `
      <div class="tutorial-left">
        <img class="tutorial-avatar" src="assets/sprites/archivist_portrait.png" alt="Chief Archivist" />
        <div>
          <div class="tutorial-step-tag">${current.tag}</div>
          <div class="tutorial-text">${current.msg}</div>
        </div>
      </div>
      ${actionHtml}
    `;

    this.uiRoot.appendChild(strip);
    strip.querySelector('#btn-tut-next')?.addEventListener('click', () => {
      initAudioOnGesture();
      this.advanceTutorialStep(2);
      this.triggerConceptBriefIfNew('scutage');
      this.renderUI();
    });
  }

  private renderToolsStrip(): void {
    const strip = document.createElement('div');
    strip.className = 'tools-strip';

    for (const tool of ARCHIVIST_TOOLS) {
      const unlocked = this.state.unlockedToolIds.includes(tool.id);
      const chip = document.createElement('div');
      chip.className = `tool-chip ${unlocked ? 'active' : 'locked'}`;
      chip.title = tool.shortDesc;
      chip.textContent = unlocked ? `✓ ${tool.name}` : `🔒 ${tool.name}`;
      strip.appendChild(chip);
    }

    if (this.state.unlockedToolIds.includes('impact-meter')) {
      const impact = document.createElement('div');
      impact.className = 'tool-chip active';
      const pct = Math.round(((this.state.caseIndex + (this.state.caseVerified ? 1 : 0)) / this.state.totalCases) * 100);
      impact.textContent = `⚖ Rule of Law Progress: ${pct}%`;
      strip.appendChild(impact);
    }

    this.uiRoot.appendChild(strip);
  }

  private renderDeskWorkspace(): void {
    const workspace = document.createElement('main');
    workspace.className = 'desk-workspace';

    const currentCase = this.getCurrentCase();
    const caseClues = this.getCaseClues(currentCase);
    const inspectedCount = caseClues.filter((c) => this.state.inspectedClueIds.includes(c.id)).length;

    // LEFT: Baronial Grievance Scroll
    const scrollPanel = document.createElement('section');
    scrollPanel.className = 'grievance-scroll';

    const headerHtml = `
      <div class="scroll-header">
        <div>
          <div class="case-kicker">Baronial Grievance #${currentCase.caseNumber} • ${currentCase.date}</div>
          <h2 class="case-title">${currentCase.title}</h2>
          <div class="case-meta">Petitioner: <strong>${currentCase.petitioner}</strong> (${currentCase.shire})</div>
        </div>
        <div class="lens-status-badge" title="Click highlighted phrases to inspect with your magnifying glass">
          <img src="assets/sprites/magnifying_glass.png" alt="" />
          <span>${inspectedCount}/${caseClues.length} Clues</span>
        </div>
      </div>
    `;

    const bodyDiv = document.createElement('div');
    bodyDiv.className = 'grievance-body';

    for (const seg of currentCase.segments) {
      if (typeof seg === 'string') {
        bodyDiv.appendChild(document.createTextNode(seg));
      } else {
        const span = document.createElement('button');
        span.type = 'button';
        const isInspected = this.state.inspectedClueIds.includes(seg.id);
        const pulse = this.state.tutorialActive && this.state.tutorialStep === 2 && !isInspected;
        span.className = `clue-chip ${isInspected ? 'inspected' : ''} ${pulse ? 'tutorial-pulse' : ''}`;
        span.textContent = seg.text;
        span.style.border = 'none';
        span.style.font = 'inherit';
        span.style.fontWeight = '700';
        span.addEventListener('click', (ev) => this.inspectClue(seg.id, ev));
        bodyDiv.appendChild(span);
      }
    }

    const inspectorBox = document.createElement('div');
    inspectorBox.className = 'clue-inspector-box';
    const inspectedNotes = caseClues.filter((c) => this.state.inspectedClueIds.includes(c.id));
    inspectorBox.innerHTML = `
      <div class="inspector-header">
        <div class="inspector-title">
          <img src="assets/sprites/magnifying_glass.png" alt="" />
          <span>Magnifying Glass Analysis</span>
        </div>
        <span class="inspector-count">${inspectedNotes.length} of ${caseClues.length} inspected</span>
      </div>
      <div class="clue-notes-list">
        ${
          inspectedNotes.length > 0
            ? inspectedNotes.map((c) => `<div class="clue-note-item">${c.analysis}</div>`).join('')
            : `<div class="clue-note-placeholder">Click or tap any golden highlighted phrase above to examine it under the magnifying glass.</div>`
        }
      </div>
    `;

    scrollPanel.innerHTML = headerHtml;
    scrollPanel.appendChild(bodyDiv);
    scrollPanel.appendChild(inspectorBox);

    if (this.state.caseVerified) {
      const sealImg = document.createElement('img');
      sealImg.src = 'assets/sprites/wax_seal_verified.png';
      sealImg.alt = 'Verified Wax Seal';
      sealImg.className = 'stamped-seal-overlay';
      scrollPanel.appendChild(sealImg);
    }

    // RIGHT: Magna Carta Article Tray
    const trayPanel = document.createElement('section');
    trayPanel.className = 'charter-tray';

    const hasLedger = this.state.unlockedToolIds.includes('cross-ref-ledger');
    const hasPrecedent = this.state.unlockedToolIds.includes('precedent-tracker');
    const inspectedKeywords = this.getInspectedKeywords();

    trayPanel.innerHTML = `
      <div class="tray-header">
        <div class="tray-title">Magna Carta Articles (1215)</div>
        <div class="tray-hint">Select matching clause</div>
      </div>
    `;

    const clauseList = document.createElement('div');
    clauseList.className = 'clause-list';

    CHARTER_CLAUSES.forEach((clause, idx) => {
      const isSelected = this.state.selectedClauseId === clause.id;
      const ledgerMatches =
        hasLedger && clause.keywords.some((kw) => inspectedKeywords.has(kw.toLowerCase()));
      const pulse =
        this.state.tutorialActive &&
        this.state.tutorialStep === 3 &&
        clause.id === currentCase.correctClauseId;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `clause-card ${isSelected ? 'selected' : ''} ${ledgerMatches ? 'ledger-match' : ''} ${pulse ? 'tutorial-pulse' : ''}`;
      card.disabled = this.state.caseVerified;

      const badges: string[] = [];
      if (ledgerMatches) {
        badges.push(`<span class="ledger-tag">Ledger Match</span>`);
      }
      if (hasPrecedent) {
        badges.push(`<span class="precedent-tag">${clause.precedentBadge}</span>`);
      }

      card.innerHTML = `
        <div class="clause-top-row">
          <span class="clause-num">${idx + 1}. ${clause.numberLabel} — ${clause.shortTitle}</span>
          <span class="clause-badges">${badges.join('')}</span>
        </div>
        <div class="clause-summary">${clause.summary}</div>
      `;

      card.addEventListener('click', () => this.selectClause(clause.id));
      clauseList.appendChild(card);
    });

    trayPanel.appendChild(clauseList);

    const footer = document.createElement('div');
    footer.className = 'tray-footer';

    if (this.state.feedback) {
      const fb = document.createElement('div');
      fb.className = `feedback-banner ${this.state.feedback.type}`;
      fb.innerHTML = `
        <div>${this.state.feedback.message}</div>
        ${this.state.feedback.modernNote ? `<div class="modern-note">🌍 ${this.state.feedback.modernNote}</div>` : ''}
      `;
      footer.appendChild(fb);
    }

    const actionRow = document.createElement('div');
    actionRow.className = 'stamp-action-row';

    if (!this.state.caseVerified) {
      const stampBtn = document.createElement('button');
      stampBtn.type = 'button';
      stampBtn.id = 'btn-verify-stamp';
      const pulseStamp = this.state.tutorialActive && this.state.tutorialStep === 4;
      stampBtn.className = `btn-primary btn-stamp ${pulseStamp ? 'tutorial-pulse' : ''}`;
      stampBtn.disabled = !this.state.selectedClauseId;
      stampBtn.innerHTML = `
        <img src="assets/sprites/wax_seal_verified.png" alt="" />
        <span>${this.state.selectedClauseId ? 'Verify & Stamp Seal' : 'Select a Clause to Stamp'}</span>
      `;
      stampBtn.addEventListener('click', (ev) => this.verifyAndStamp(ev));
      actionRow.appendChild(stampBtn);
    } else {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.id = 'btn-next-case';
      nextBtn.className = 'btn-primary btn-stamp';
      const isLast = this.state.caseIndex + 1 >= GRIEVANCE_CASES.length;
      const label = currentCase.requiresEnforcementCheck
        ? 'Audit Council of 25 Enforcement →'
        : isLast
          ? 'Complete Ratification →'
          : 'Next Baronial Grievance →';
      nextBtn.textContent = label;
      nextBtn.addEventListener('click', () => this.advanceAfterVerified());
      actionRow.appendChild(nextBtn);
    }

    footer.appendChild(actionRow);
    trayPanel.appendChild(footer);

    workspace.appendChild(scrollPanel);
    workspace.appendChild(trayPanel);
    this.uiRoot.appendChild(workspace);
  }

  private renderConceptBriefModal(): void {
    const brief = this.state.activeBriefId ? CONCEPT_BRIEFS[this.state.activeBriefId] : null;
    if (!brief) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${brief.title}">
        <div class="modal-header">
          <h2 class="modal-title">${brief.title}</h2>
          <span class="title-year-pill">${brief.term}</span>
        </div>
        <div class="brief-layout">
          <img class="brief-portrait" src="assets/sprites/archivist_portrait.png" alt="Archivist Guide" />
          <div class="brief-body">
            <div>${brief.explanation}</div>
            <div class="brief-analogy">${brief.analogy}</div>
          </div>
        </div>
        <div class="modal-footer">
          <button id="btn-brief-ok" class="btn-primary" type="button">Got It — Return to Desk</button>
        </div>
      </div>
    `;

    this.uiRoot.appendChild(backdrop);
    backdrop.querySelector('#btn-brief-ok')?.addEventListener('click', () => this.closeModal());
  }

  private renderGlossaryModal(): void {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    const itemsHtml = GLOSSARY_ENTRIES.map(
      (entry) => `
      <div class="glossary-item">
        <div class="glossary-term-row">
          <span class="glossary-term">${entry.term}</span>
          <span class="glossary-tag">${entry.category}</span>
        </div>
        <div class="glossary-def">${entry.definition}</div>
        <div class="glossary-modern">${entry.modernExample}</div>
      </div>
    `
    ).join('');

    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Archivist's Glossary">
        <div class="modal-header">
          <h2 class="modal-title">📖 Archivist’s Glossary</h2>
          <button id="btn-close-glossary-top" class="btn-secondary btn-vellum" type="button" style="min-height:38px;">Close</button>
        </div>
        <div class="glossary-grid">${itemsHtml}</div>
        <div class="modal-footer">
          <button id="btn-close-glossary" class="btn-primary" type="button">Back to Desk</button>
        </div>
      </div>
    `;

    this.uiRoot.appendChild(backdrop);
    backdrop.querySelector('#btn-close-glossary-top')?.addEventListener('click', () => this.closeModal());
    backdrop.querySelector('#btn-close-glossary')?.addEventListener('click', () => this.closeModal());
  }

  private renderEnforcementModal(): void {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    const verifiedCount = this.state.enforcementVerifiedIds.length;
    const allVerified = verifiedCount >= 3;

    const modalCard = document.createElement('div');
    modalCard.className = 'modal-card';
    modalCard.setAttribute('role', 'dialog');
    modalCard.setAttribute('aria-modal', 'true');

    modalCard.innerHTML = `
      <div class="modal-header">
        <h2 class="modal-title">⚖ Council of 25 Enforcement Protocol</h2>
        <span class="title-year-pill">${verifiedCount}/3 Lawful Steps</span>
      </div>
      <div class="brief-body" style="font-size:15px;">
        Under <strong>Clause 61</strong>, how can the 25 elected barons lawfully enforce the Magna Carta if the Crown breaks its word?
        <strong>Select the 3 lawful constitutional steps</strong> below:
      </div>
    `;

    const list = document.createElement('div');
    list.className = 'enforcement-steps';

    for (const opt of ENFORCEMENT_OPTIONS) {
      const isVerified = this.state.enforcementVerifiedIds.includes(opt.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `enforcement-step-btn ${isVerified ? 'verified' : ''}`;
      btn.innerHTML = `
        <span class="step-check-circle">${isVerified ? '✓' : ''}</span>
        <span>${opt.text}</span>
      `;
      btn.addEventListener('click', () => this.handleEnforcementPick(opt.id));
      list.appendChild(btn);
    }

    modalCard.appendChild(list);

    if (this.state.enforcementFeedback) {
      const fb = document.createElement('div');
      fb.className = `feedback-banner ${allVerified ? 'success' : 'error'}`;
      fb.style.marginBottom = '14px';
      fb.style.color = '#251911';
      fb.style.background = allVerified ? 'rgba(43, 89, 58, 0.16)' : 'rgba(212, 166, 74, 0.24)';
      fb.textContent = this.state.enforcementFeedback;
      modalCard.appendChild(fb);
    }

    const footer = document.createElement('div');
    footer.className = 'modal-footer';

    if (allVerified) {
      const ratifyBtn = document.createElement('button');
      ratifyBtn.type = 'button';
      ratifyBtn.id = 'btn-ratify-charter';
      ratifyBtn.className = 'btn-primary';
      ratifyBtn.textContent = 'Seal & Ratify Magna Carta →';
      ratifyBtn.addEventListener('click', () => this.finishShift());
      footer.appendChild(ratifyBtn);
    }

    modalCard.appendChild(footer);
    backdrop.appendChild(modalCard);
    this.uiRoot.appendChild(backdrop);
  }

  private renderSummaryModal(): void {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    const accuracy = this.getAccuracyPercent();
    const rank = this.computeRank();

    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Charter Ratification Summary">
        <div class="modal-header">
          <h2 class="modal-title">Magna Carta Ratified!</h2>
          <span class="title-year-pill">${rank}</span>
        </div>
        <div class="brief-layout">
          <img class="title-seal-img" src="assets/sprites/wax_seal_verified.png" alt="Ratified Wax Seal" />
          <div class="brief-body">
            Well done, Archivist! All <strong>${this.state.totalCases}</strong> baronial grievances have been audited,
            sealed in crimson wax, and backed by the <strong>Council of 25</strong> at Runnymede.
          </div>
        </div>
        <div class="summary-stats">
          <div class="stat-box">
            <div class="stat-box-label">Archivist Score</div>
            <div class="stat-box-val">${this.state.score}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box-label">Audit Accuracy</div>
            <div class="stat-box-val">${accuracy}%</div>
          </div>
          <div class="stat-box">
            <div class="stat-box-label">Charter Integrity</div>
            <div class="stat-box-val">${this.state.integrity}%</div>
          </div>
        </div>
        <div style="font-family:var(--font-display);font-size:18px;color:#681111;">Key Constitutional Takeaways</div>
        <ul class="takeaways-list">
          <li><strong>No Arbitrary Taxes (Clause 12 & 14):</strong> Extraordinary taxes require Common Counsel consent.</li>
          <li><strong>Due Process & Fair Courts (Clause 39 & 40):</strong> No one may be jailed without lawful judgment, and justice cannot be bought or delayed.</li>
          <li><strong>Checks & Balances (Clause 61):</strong> The Council of 25 proved that even rulers must answer to written law.</li>
        </ul>
        <div class="modal-footer">
          <button id="btn-summary-glossary" class="btn-secondary btn-vellum" type="button">📖 Review Glossary</button>
          <button id="btn-new-shift" class="btn-primary" type="button">New Archivist Shift</button>
        </div>
      </div>
    `;

    this.uiRoot.appendChild(backdrop);
    backdrop.querySelector('#btn-summary-glossary')?.addEventListener('click', () => this.openGlossary());
    backdrop.querySelector('#btn-new-shift')?.addEventListener('click', () => this.startShift());
  }
}

async function bootstrap(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if fonts API is unavailable
  }
  const game = new RunnymedeCharterGame();
  window.game = {
    get state() {
      return game.state;
    },
    sim: (seconds: number) => game.sim(seconds),
    pause: () => game.pause(),
    resume: () => game.resume(),
    startShift: () => game.startShift(),
    openGlossary: () => game.openGlossary(),
    closeModal: () => game.closeModal(),
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    void bootstrap();
  });
} else {
  void bootstrap();
}
