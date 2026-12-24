import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { LedgerAudio } from './audio';
import { CONCEPT_POPUPS, GLOSSARY_TERMS, TUTORIAL_STEPS } from './education';
import { SilkRoadMapRenderer } from './mapRenderer';
import {
  MONTH_NAMES,
  advanceSimulationMonth,
  buildAnnualAudit,
  createInitialState,
  forecastNextMonth,
  getNextRedemptionInfo,
} from './simulation';
import type {
  ConceptModalData,
  GameHandle,
  GameStateSnapshot,
  MonthlyRecord,
  PolicySettings,
  SavedProfile,
} from './types';

const DEFAULT_PROFILE: SavedProfile = {
  bestScore: 0,
  bestGrade: null,
  yearsCompleted: 0,
  tutorialCompleted: false,
};

class SilkRoadLedgerApp {
  private state: GameStateSnapshot = createInitialState();
  private profile: SavedProfile = { ...DEFAULT_PROFILE };
  private map: SilkRoadMapRenderer;
  private audio = new LedgerAudio();

  private rafId = 0;
  private lastTimestamp = 0;

  // Tutorial & concept queue state
  private tutorialIndex = -1;
  private conceptQueue: ConceptModalData[] = [];
  private activeConcept: ConceptModalData | null = null;

  // DOM References
  private elTitle = mustEl('title-screen');
  private elAppRoot = mustEl('app-root');
  private elTitleRecord = mustEl('title-best-record');
  private elDate = mustEl('hud-date');

  private elKpiSilver = mustEl('kpi-silver');
  private elKpiChao = mustEl('kpi-chao');
  private elKpiInflation = mustEl('kpi-inflation');
  private elKpiRep = mustEl('kpi-reputation');

  private elValSilver = mustEl('val-silver');
  private elValChao = mustEl('val-chao');
  private elValInflation = mustEl('val-inflation');
  private elValRep = mustEl('val-reputation');

  private elRedemptionBanner = mustEl('redemption-banner');
  private elEventTicker = mustEl('event-ticker');
  private elCityInspector = mustEl('city-inspector');
  private elCityName = mustEl('city-name');
  private elCityDesc = mustEl('city-desc');

  private elBackingPct = mustEl('backing-pct');
  private elScalesImg = mustEl('scales-img') as HTMLImageElement;
  private elScalesStatus = mustEl('scales-status');
  private elBackingFill = mustEl('backing-fill');
  private elValSilk = mustEl('val-silk');
  private elValSpice = mustEl('val-spice');
  private elValPorcelain = mustEl('val-porcelain');
  private elSparkline = mustEl('sparkline-canvas') as HTMLCanvasElement;

  private slProtection = mustEl('slider-protection') as HTMLInputElement;
  private slToll = mustEl('slider-toll') as HTMLInputElement;
  private slOrtoq = mustEl('slider-ortoq') as HTMLInputElement;
  private lblProtection = mustEl('lbl-protection');
  private lblToll = mustEl('lbl-toll');
  private lblOrtoq = mustEl('lbl-ortoq');
  private hintProtection = mustEl('hint-protection');
  private hintToll = mustEl('hint-toll');
  private hintOrtoq = mustEl('hint-ortoq');
  private elForecast = mustEl('forecast-box');
  private btnAdvance = mustEl('btn-advance') as HTMLButtonElement;
  private btnMute = mustEl('btn-mute') as HTMLButtonElement;

  private modalConcept = mustEl('modal-concept');
  private elConceptTag = mustEl('concept-tag');
  private elConceptTitle = mustEl('concept-title');
  private elConceptBody = mustEl('concept-body');
  private elConceptCallout = mustEl('concept-callout');
  private elConceptDots = mustEl('concept-dots');
  private btnConceptPrimary = mustEl('btn-concept-primary') as HTMLButtonElement;
  private btnConceptSecondary = mustEl('btn-concept-secondary') as HTMLButtonElement;

  private modalGlossary = mustEl('modal-glossary');
  private elGlossaryList = mustEl('glossary-list');

  private modalAudit = mustEl('modal-audit');
  private elAuditHeadline = mustEl('audit-headline');
  private elAuditScoreLine = mustEl('audit-score-line');
  private elAuditOverall = mustEl('audit-overall-letter');
  private elAuditGrid = mustEl('audit-grid');
  private elAuditLessons = mustEl('audit-lessons');

  constructor() {
    const canvas = mustEl('map-canvas') as HTMLCanvasElement;
    this.map = new SilkRoadMapRenderer(canvas);
    this.bindEvents();
    this.renderGlossary(null);
    this.registerWindowHandle();
    void this.initAsync();
    this.startLoop();
  }

  private async initAsync(): Promise<void> {
    await Promise.all([
      this.audio.preload().catch(() => undefined),
      this.hydrateProfile(),
      document.fonts?.ready.catch(() => undefined),
    ]);
    this.updateMuteLabel();
    this.renderTitleRecord();
  }

  private async hydrateProfile(): Promise<void> {
    const raw = await loadState<SavedProfile>('silk_road_profile', DEFAULT_PROFILE);
    if (raw && typeof raw === 'object') {
      this.profile = {
        bestScore: Number.isFinite(raw.bestScore) ? raw.bestScore : 0,
        bestGrade: raw.bestGrade ?? null,
        yearsCompleted: Number.isFinite(raw.yearsCompleted) ? raw.yearsCompleted : 0,
        tutorialCompleted: Boolean(raw.tutorialCompleted),
      };
    }
  }

  private renderTitleRecord(): void {
    if (this.profile.bestGrade) {
      this.elTitleRecord.textContent = `Best Annual Audit: Grade ${this.profile.bestGrade} (${this.profile.bestScore}/1000) · Years Completed: ${this.profile.yearsCompleted}`;
    } else {
      this.elTitleRecord.textContent = '12-Month Interactive K-12 Economics Simulation';
    }
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      this.map.resize();
      this.drawSparkline();
    });

    // Title actions
    mustEl('btn-start-game').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('stamp');
      this.startGame(true);
    });
    mustEl('btn-title-glossary').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('tick');
      this.openGlossary(null);
    });

    // Top bar actions
    mustEl('btn-glossary').addEventListener('click', () => {
      this.audio.playSfx('tick');
      this.openGlossary(null);
    });
    mustEl('btn-tutorial').addEventListener('click', () => {
      this.audio.playSfx('tick');
      this.openTutorial();
    });
    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.updateMuteLabel();
    });

    // Map click for city hub inspection
    const canvas = mustEl('map-canvas');
    canvas.addEventListener('pointerdown', (ev) => {
      if (this.state.screen !== 'playing') return;
      const city = this.map.pickCity(ev.clientX, ev.clientY);
      if (city) {
        this.audio.playSfx('tick');
        this.map.setSelectedCity(city.id);
        this.elCityName.textContent = `${city.name} · ${city.region}`;
        this.elCityDesc.innerHTML = `<strong>Specialty:</strong> ${city.specialty}<br/>${city.description}`;
        this.elCityInspector.classList.remove('hidden');
      } else {
        this.map.setSelectedCity(null);
        this.elCityInspector.classList.add('hidden');
      }
    });
    mustEl('btn-close-city').addEventListener('click', () => {
      this.map.setSelectedCity(null);
      this.elCityInspector.classList.add('hidden');
    });

    // Policy sliders
    const onSliderChange = () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('tick', 0.08);
      this.state.policy.protectionFee = Number(this.slProtection.value);
      this.state.policy.relayToll = Number(this.slToll.value);
      this.state.policy.ortoqLoans = Number(this.slOrtoq.value);
      this.syncHud();
    };
    this.slProtection.addEventListener('input', onSliderChange);
    this.slToll.addEventListener('input', onSliderChange);
    this.slOrtoq.addEventListener('input', onSliderChange);

    // Advance month button
    this.btnAdvance.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.handleAdvanceMonth();
    });

    // Concept / Tutorial modal buttons
    this.btnConceptPrimary.addEventListener('click', () => {
      this.audio.playSfx('tick');
      this.advanceConceptOrTutorial();
    });
    this.btnConceptSecondary.addEventListener('click', () => {
      this.audio.playSfx('tick');
      this.skipTutorialOrDismiss();
    });

    // Glossary close & term deep-links
    mustEl('btn-close-glossary').addEventListener('click', () => {
      this.audio.playSfx('tick');
      this.modalGlossary.classList.add('hidden');
      this.syncModalVisibility();
    });
    document.querySelectorAll<HTMLElement>('[data-term]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playSfx('tick');
        this.openGlossary(el.dataset.term ?? null);
      });
    });

    // Audit modal buttons
    mustEl('btn-audit-glossary').addEventListener('click', () => {
      this.audio.playSfx('tick');
      this.openGlossary(null);
    });
    mustEl('btn-restart').addEventListener('click', () => {
      this.audio.playSfx('stamp');
      this.restartGame();
    });

    // Keyboard shortcuts (Enter/Space to advance when no modal is open, Escape to close glossary)
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (!this.modalGlossary.classList.contains('hidden')) {
          this.modalGlossary.classList.add('hidden');
          this.syncModalVisibility();
        }
      } else if (ev.key === 'Enter' && this.state.screen === 'title') {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('stamp');
        this.startGame(true);
      }
    });
  }

  private startGame(showTutorialIfNew: boolean): void {
    this.state = createInitialState();
    this.state.screen = 'playing';
    this.elTitle.classList.add('hidden');
    this.modalAudit.classList.add('hidden');
    this.elAppRoot.style.display = 'flex';
    this.syncSlidersFromState();
    this.syncHud();

    if (showTutorialIfNew && !this.profile.tutorialCompleted) {
      this.openTutorial();
    }
  }

  private restartGame(): void {
    this.conceptQueue = [];
    this.activeConcept = null;
    this.tutorialIndex = -1;
    this.modalConcept.classList.add('hidden');
    this.startGame(false);
  }

  private syncSlidersFromState(): void {
    this.slProtection.value = String(this.state.policy.protectionFee);
    this.slToll.value = String(this.state.policy.relayToll);
    this.slOrtoq.value = String(this.state.policy.ortoqLoans);
  }

  private handleAdvanceMonth(): MonthlyRecord | null {
    if (this.state.screen !== 'playing') return null;

    const record = advanceSimulationMonth(this.state);

    // Audio & map feedback
    if (record.raidOccurred && !record.raidRepelled) {
      this.audio.playSfx('alert');
    } else if (record.redemptionOccurred && !record.redemptionHonored) {
      this.audio.playSfx('alert');
    } else if (record.redemptionOccurred && record.redemptionHonored) {
      this.audio.playSfx('silver');
    } else {
      this.audio.playSfx('caravan');
    }

    this.map.triggerMonthFeedback(
      record.raidOccurred,
      record.raidRepelled,
      record.tollRevenueSilver,
      record.redemptionOccurred,
      record.redemptionHonored
    );

    // Update ticker
    this.elEventTicker.innerHTML = `<strong>${record.monthLabel}:</strong> ${record.summary}`;
    if ((record.raidOccurred && !record.raidRepelled) || (record.redemptionOccurred && !record.redemptionHonored)) {
      this.elEventTicker.classList.add('urgent');
    } else {
      this.elEventTicker.classList.remove('urgent');
    }

    this.syncHud();

    // Queue automatic K-12 first-encounter educational popups
    this.checkEducationalTriggers(record);

    if (record.month >= this.state.maxMonths) {
      this.showAnnualAudit();
    } else {
      this.flushConceptQueue();
    }

    return record;
  }

  private checkEducationalTriggers(record: MonthlyRecord): void {
    const queueIfUnseen = (key: string) => {
      if (!this.state.seenConcepts.includes(key) && CONCEPT_POPUPS[key]) {
        this.state.seenConcepts.push(key);
        this.conceptQueue.push(CONCEPT_POPUPS[key]);
      }
    };

    if (record.month === 1 && record.ortoqIssued > 0) {
      queueIfUnseen('first_ortoq');
    }
    if (record.raidOccurred) {
      queueIfUnseen(record.raidRepelled ? 'first_raid_repelled' : 'first_raid_suffered');
    }
    if (record.redemptionOccurred) {
      queueIfUnseen(record.redemptionHonored ? 'first_redemption_honored' : 'first_redemption_missed');
    }
    if (record.inflationRate >= 6.5) {
      queueIfUnseen('first_inflation_warning');
    }
  }

  private openTutorial(): void {
    this.tutorialIndex = 0;
    this.renderConceptModal(TUTORIAL_STEPS[0], true);
  }

  private flushConceptQueue(): void {
    if (this.tutorialIndex >= 0 || this.activeConcept) return;
    const next = this.conceptQueue.shift();
    if (!next) return;
    this.activeConcept = next;
    this.renderConceptModal(next, false);
  }

  private syncModalVisibility(): void {
    const anyModalOpen =
      !this.modalConcept.classList.contains('hidden') ||
      !this.modalGlossary.classList.contains('hidden') ||
      !this.modalAudit.classList.contains('hidden');
    if (this.state.screen === 'playing' || this.state.screen === 'gameover') {
      this.elAppRoot.style.display = anyModalOpen ? 'none' : 'flex';
    }
  }

  private renderConceptModal(data: ConceptModalData, isTutorial: boolean): void {
    this.elConceptTag.textContent = data.tag;
    this.elConceptTag.className = data.isAlert ? 'modal-tag alert' : 'modal-tag';
    this.elConceptTitle.textContent = data.title;
    this.elConceptBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
    this.elConceptCallout.innerHTML = data.callout;
    this.btnConceptPrimary.textContent = data.primaryLabel;

    if (data.secondaryLabel) {
      this.btnConceptSecondary.style.display = 'inline-flex';
      this.btnConceptSecondary.textContent = data.secondaryLabel;
    } else {
      this.btnConceptSecondary.style.display = 'none';
    }

    this.elConceptDots.innerHTML = '';
    if (isTutorial) {
      TUTORIAL_STEPS.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = i === this.tutorialIndex ? 'step-dot active' : 'step-dot';
        this.elConceptDots.appendChild(dot);
      });
    }

    this.modalConcept.classList.remove('hidden');
    this.syncModalVisibility();
  }

  private advanceConceptOrTutorial(): void {
    if (this.tutorialIndex >= 0) {
      this.tutorialIndex += 1;
      if (this.tutorialIndex < TUTORIAL_STEPS.length) {
        this.renderConceptModal(TUTORIAL_STEPS[this.tutorialIndex], true);
      } else {
        this.tutorialIndex = -1;
        this.modalConcept.classList.add('hidden');
        this.syncModalVisibility();
        this.profile.tutorialCompleted = true;
        void saveState('silk_road_profile', this.profile);
        this.flushConceptQueue();
      }
      return;
    }

    this.activeConcept = null;
    this.modalConcept.classList.add('hidden');
    this.syncModalVisibility();
    this.flushConceptQueue();
  }

  private skipTutorialOrDismiss(): void {
    this.tutorialIndex = -1;
    this.activeConcept = null;
    this.modalConcept.classList.add('hidden');
    this.syncModalVisibility();
    this.profile.tutorialCompleted = true;
    void saveState('silk_road_profile', this.profile);
    this.flushConceptQueue();
  }

  private openGlossary(highlightId: string | null): void {
    this.renderGlossary(highlightId);
    this.modalGlossary.classList.remove('hidden');
    this.syncModalVisibility();
    if (highlightId) {
      const target = this.elGlossaryList.querySelector<HTMLElement>(`[data-glossary-id="${highlightId}"]`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  private renderGlossary(highlightId: string | null): void {
    this.elGlossaryList.innerHTML = GLOSSARY_TERMS.map(
      (item) => `
      <div class="glossary-item ${item.id === highlightId ? 'highlighted' : ''}" data-glossary-id="${item.id}">
        <div class="glossary-term">${item.term} <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">· ${item.shortTag}</span></div>
        <div class="glossary-def">${item.definition}</div>
        <div class="glossary-real"><strong>Real-World Connection:</strong> ${item.realWorldLink}</div>
      </div>`
    ).join('');
  }

  private showAnnualAudit(): void {
    this.audio.playSfx('fanfare');
    this.modalConcept.classList.add('hidden');
    const report = buildAnnualAudit(this.state);

    this.elAuditHeadline.textContent =
      report.overallGrade === 'S' || report.overallGrade === 'A'
        ? 'Master of the Silk Road Treasury'
        : report.overallGrade === 'B'
          ? 'Steady Pax Mongolica Steward'
          : 'Turbulent Year on the Steppe';
    this.elAuditScoreLine.textContent = `Final Treasury Score: ${report.score} / 1000 · Total Cargo: ${this.state.totalVolume.toLocaleString()} units`;
    this.elAuditOverall.textContent = report.overallGrade;

    this.elAuditGrid.innerHTML = report.pillars
      .map((p) => {
        const cls = p.grade === 'S' || p.grade === 'A' ? '' : p.grade === 'B' ? 'mid' : 'low';
        return `
        <div class="audit-pillar">
          <div>
            <div style="font-weight:700;font-size:15px;">${p.name}</div>
            <div style="font-size:13px;color:var(--jade-dark);font-weight:700;">${p.metric}</div>
            <div style="font-size:12px;color:var(--ink-muted);">${p.detail}</div>
          </div>
          <div class="pillar-grade ${cls}">${p.grade}</div>
        </div>`;
      })
      .join('');

    this.elAuditLessons.innerHTML = report.lessons.map((l) => `<li>${l}</li>`).join('');
    this.modalAudit.classList.remove('hidden');
    this.syncModalVisibility();

    // Persist lifetime record
    this.profile.yearsCompleted += 1;
    if (report.score > this.profile.bestScore) {
      this.profile.bestScore = report.score;
      this.profile.bestGrade = report.overallGrade;
    }
    this.renderTitleRecord();
    void saveState('silk_road_profile', this.profile);
  }

  private syncHud(): void {
    const s = this.state;
    const monthLabel = MONTH_NAMES[s.month - 1] ?? `Month ${s.month}`;
    this.elDate.textContent = `Month ${s.month} of ${s.maxMonths} · ${monthLabel}`;

    this.elValSilver.textContent = `${s.silver} taels`;
    this.elValChao.textContent = `${s.chao} notes`;
    this.elValInflation.textContent = `${s.inflation.toFixed(1)}%`;
    this.elValRep.textContent = `${s.reputation} / 100`;

    // KPI status coloring
    const backing = Math.round((s.silver / Math.max(1, s.chao)) * 100);
    this.elKpiSilver.className = `kpi-chip ${backing >= 90 ? 'good' : backing >= 65 ? 'warn' : 'danger'}`;
    this.elKpiChao.className = 'kpi-chip';
    this.elKpiInflation.className = `kpi-chip ${s.inflation <= 3.5 ? 'good' : s.inflation <= 6.5 ? 'warn' : 'danger'}`;
    this.elKpiRep.className = `kpi-chip ${s.reputation >= 65 ? 'good' : s.reputation >= 45 ? 'warn' : 'danger'}`;

    // Silver Scales visual
    this.elBackingPct.textContent = `${backing}% Backed`;
    const fillW = Math.max(8, Math.min(100, Math.round((backing / 130) * 100)));
    this.elBackingFill.style.width = `${fillW}%`;
    this.elBackingFill.style.background =
      backing >= 90 ? 'var(--jade)' : backing >= 65 ? 'var(--gold)' : 'var(--vermilion)';

    // Subtle physical scale tilt based on Silver vs Chao balance
    const tiltDeg = Math.max(-10, Math.min(10, (100 - backing) * 0.16));
    this.elScalesImg.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
    this.elScalesStatus.textContent =
      backing >= 95 ? 'Sound Silver Backing' : backing >= 72 ? 'Slight Chao Pressure' : 'Inflation Risk!';
    this.elScalesStatus.style.color =
      backing >= 95 ? 'var(--jade-dark)' : backing >= 72 ? '#9c6514' : 'var(--vermilion)';

    // Cargo goods display
    this.elValSilk.textContent = String(s.lastGoods.silk);
    this.elValSpice.textContent = String(s.lastGoods.spice);
    this.elValPorcelain.textContent = String(s.lastGoods.porcelain);

    // Redemption countdown banner
    const red = getNextRedemptionInfo(s);
    if (red.isThisMonth) {
      this.elRedemptionBanner.classList.add('urgent');
      this.elRedemptionBanner.innerHTML = `<strong>Chao Redemption THIS Month!</strong> Need ~<strong>${red.estimatedSilver}</strong> silver (Vault: ${s.silver})`;
    } else {
      this.elRedemptionBanner.classList.remove('urgent');
      this.elRedemptionBanner.innerHTML = `<strong>Next Chao Redemption:</strong> Month ${red.month} (~${red.estimatedSilver} silver needed)`;
    }

    // Policy sliders & live forecast
    const fc = forecastNextMonth(s);
    this.lblProtection.textContent = `${s.policy.protectionFee}%`;
    this.lblToll.textContent = `${s.policy.relayToll}%`;
    this.lblOrtoq.textContent = `${s.policy.ortoqLoans} silver`;

    this.hintProtection.innerHTML = `Escort Readiness: <strong>${fc.escortLevel}</strong> · ${
      fc.escortLevel === 'Strong' ? 'Repels bandits' : fc.escortLevel === 'Moderate' ? 'Partial cover' : 'High raid risk'
    }`;
    this.hintToll.innerHTML = `Tariff Pace: <strong>${fc.tollBalance}</strong> · Duties collect Silver &amp; Chao`;
    this.hintOrtoq.innerHTML =
      s.policy.ortoqLoans > 0
        ? `Boosts cargo · Repays ~<strong>${fc.estOrtoqReturn}</strong> silver if safe`
        : 'No merchant credit issued this month';

    const sign = fc.estSilverNet >= 0 ? '+' : '';
    this.elForecast.innerHTML = `Est. Volume: <strong>${fc.estVolume}</strong> · Net Silver: <strong>${sign}${fc.estSilverNet}</strong>`;
    this.btnAdvance.innerHTML =
      s.month === s.maxMonths ? 'Final Audit (Month 12) &rarr;' : `Stamp Month ${s.month} &rarr;`;

    this.drawSparkline();
  }

  private drawSparkline(): void {
    const canvas = this.elSparkline;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const hist = this.state.history;
    if (hist.length === 0) {
      ctx.fillStyle = '#7c6850';
      ctx.font = '11px Spectral, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Trade & Inflation trend appears here', rect.width * 0.5, rect.height * 0.5);
      return;
    }

    const padX = 8;
    const padY = 6;
    const w = rect.width - padX * 2;
    const h = rect.height - padY * 2;

    const drawSeries = (vals: number[], maxVal: number, color: string) => {
      ctx.beginPath();
      vals.forEach((v, idx) => {
        const x = padX + (hist.length === 1 ? w * 0.5 : (idx / (hist.length - 1)) * w);
        const y = padY + h - Math.min(1, v / maxVal) * h;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    drawSeries(
      hist.map((r) => r.volume.total),
      220,
      '#1b6b57'
    );
    drawSeries(
      hist.map((r) => r.inflationRate),
      15,
      '#b03a28'
    );
  }

  private updateMuteLabel(): void {
    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  private startLoop(): void {
    this.lastTimestamp = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTimestamp) / 1000));
      this.lastTimestamp = now;
      if (!this.state.paused) {
        this.map.update(dt, this.state);
      }
      this.map.render(this.state);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private registerWindowHandle(): void {
    const handle: GameHandle = {
      get state() {
        return appStateRef.state;
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.map.update(dt, this.state);
        }
        this.map.render(this.state);
      },
      advanceMonth: () => this.handleAdvanceMonth(),
      setPolicy: (partial: Partial<PolicySettings>) => {
        this.state.policy = { ...this.state.policy, ...partial };
        this.syncSlidersFromState();
        this.syncHud();
      },
      start: () => this.startGame(false),
      restart: () => this.restartGame(),
      pause: () => {
        this.state.paused = true;
      },
      resume: () => {
        this.state.paused = false;
      },
    };
    const appStateRef = this;
    window.game = handle;
  }
}

function mustEl(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required DOM element #${id}`);
  }
  return el;
}

new SilkRoadLedgerApp();
