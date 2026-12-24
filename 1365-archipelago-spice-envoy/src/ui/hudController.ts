import { GLOSSARY_TERMS, SEASON_LABELS, TUTORIAL_STEPS } from '../data/gameData';
import type { SimulationEngine } from '../simulation/engine';
import type { SoundManager } from '../audio/soundManager';
import type { ExplanationDialog, PortState, TariffLevel, TributeLevel } from '../types';

export class HudController {
  private engine: SimulationEngine;
  private soundMgr: SoundManager;

  // Draft values while editing a port's treaty scroll
  private draftPortId: string | null = null;
  private draftTribute: TributeLevel = 'balanced';
  private draftRice = 10;
  private draftTariff: TariffLevel = 'standard';

  // Tutorial state
  private tutorialIndex = 0;
  private wizardMode: 'tutorial' | 'explanation' | null = null;
  private toastTimer: number | null = null;

  // Cached DOM references
  private elTopHud!: HTMLElement;
  private elBottomHud!: HTMLElement;
  private elCrisisBanner!: HTMLElement;
  private elTitleOverlay!: HTMLElement;
  private elBtnStart!: HTMLButtonElement;
  private elBtnContinue!: HTMLButtonElement;
  private elSeason!: HTMLElement;
  private elStabilityBar!: HTMLElement;
  private elStabilityVal!: HTMLElement;
  private elRice!: HTMLElement;
  private elCloves!: HTMLElement;
  private elNutmeg!: HTMLElement;
  private elGold!: HTMLElement;
  private elDiplomats!: HTMLElement;
  private elObjective!: HTMLElement;
  private elBtnNextSeason!: HTMLButtonElement;
  private elBtnMute!: HTMLButtonElement;

  private elTreatyPanel!: HTMLElement;
  private elTreatyPortName!: HTMLElement;
  private elTreatyPortSub!: HTMLElement;
  private elTreatyBody!: HTMLElement;
  private elTreatyFooter!: HTMLElement;

  private elWizardModal!: HTMLElement;
  private elWizardTitle!: HTMLElement;
  private elWizardStepLabel!: HTMLElement;
  private elWizardContent!: HTMLElement;
  private elWizardFooter!: HTMLElement;

  private elLedgerModal!: HTMLElement;
  private elLedgerBody!: HTMLElement;

  private elGlossaryModal!: HTMLElement;
  private elGlossaryBody!: HTMLElement;

  private elEndModal!: HTMLElement;
  private elEndTitle!: HTMLElement;
  private elEndSubtitle!: HTMLElement;
  private elEndBody!: HTMLElement;

  private elToast!: HTMLElement;

  constructor(engine: SimulationEngine, soundMgr: SoundManager) {
    this.engine = engine;
    this.soundMgr = soundMgr;
    this.cacheDom();
    this.bindEvents();
    this.renderGlossary();
    this.syncAll();
  }

  private q<T extends HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing required UI element #${id}`);
    return el as T;
  }

  private cacheDom(): void {
    this.elTopHud = this.q('top-hud');
    this.elBottomHud = this.q('bottom-hud');
    this.elCrisisBanner = this.q('crisis-banner');
    this.elTitleOverlay = this.q('title-overlay');
    this.elBtnStart = this.q('btn-start-game');
    this.elBtnContinue = this.q('btn-continue-game');

    this.elSeason = this.q('hud-season');
    this.elStabilityBar = this.q('hud-stability-bar');
    this.elStabilityVal = this.q('hud-stability-val');
    this.elRice = this.q('res-rice');
    this.elCloves = this.q('res-cloves');
    this.elNutmeg = this.q('res-nutmeg');
    this.elGold = this.q('res-gold');
    this.elDiplomats = this.q('res-diplomats');
    this.elObjective = this.q('objective-text');
    this.elBtnNextSeason = this.q('btn-next-season');
    this.elBtnMute = this.q('btn-mute');

    this.elTreatyPanel = this.q('treaty-panel');
    this.elTreatyPortName = this.q('treaty-port-name');
    this.elTreatyPortSub = this.q('treaty-port-sub');
    this.elTreatyBody = this.q('treaty-body');
    this.elTreatyFooter = this.q('treaty-footer');

    this.elWizardModal = this.q('wizard-modal');
    this.elWizardTitle = this.q('wizard-title');
    this.elWizardStepLabel = this.q('wizard-step-label');
    this.elWizardContent = this.q('wizard-content');
    this.elWizardFooter = this.q('wizard-footer');

    this.elLedgerModal = this.q('ledger-modal');
    this.elLedgerBody = this.q('ledger-body');

    this.elGlossaryModal = this.q('glossary-modal');
    this.elGlossaryBody = this.q('glossary-body');

    this.elEndModal = this.q('end-modal');
    this.elEndTitle = this.q('end-title');
    this.elEndSubtitle = this.q('end-subtitle');
    this.elEndBody = this.q('end-body');

    this.elToast = this.q('toast-box');
  }

  private bindEvents(): void {
    this.elBtnStart.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.play('gong');
      this.engine.startNewGame();
    });

    this.elBtnContinue.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.play('scroll');
      this.engine.continueSavedGame();
    });

    this.elBtnNextSeason.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.play('gong');
      this.engine.selectPort(null);
      this.engine.advanceSeason();
    });

    this.q('btn-ledger').addEventListener('click', () => {
      this.soundMgr.play('scroll');
      this.renderLedger();
      this.elLedgerModal.classList.remove('hidden');
      this.syncModalClass();
    });

    this.q('btn-close-ledger').addEventListener('click', () => this.closeLedger());
    this.q('btn-ledger-done').addEventListener('click', () => this.closeLedger());

    this.q('btn-glossary').addEventListener('click', () => {
      this.soundMgr.play('scroll');
      this.openGlossary();
    });

    this.q('btn-close-glossary').addEventListener('click', () => this.closeGlossary());
    this.q('btn-glossary-done').addEventListener('click', () => this.closeGlossary());

    this.elBtnMute.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      const muted = this.soundMgr.toggleMute();
      this.elBtnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.q('btn-close-treaty').addEventListener('click', () => {
      this.soundMgr.play('click');
      this.engine.selectPort(null);
    });

    this.q('btn-wizard-close').addEventListener('click', () => this.closeWizard());

    this.elCrisisBanner.addEventListener('click', () => {
      this.soundMgr.play('scroll');
      const festivalPort = Object.values(this.engine.state.ports).find((p) => p.festivalDemand);
      if (festivalPort) {
        this.engine.selectPort(festivalPort.id);
      }
    });

    this.q('btn-play-again').addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.play('gong');
      this.elEndModal.classList.add('hidden');
      this.syncModalClass();
      this.engine.startNewGame();
    });

    // Engine listeners
    this.engine.on('storage-ready', ({ hasSavedRun }: { hasSavedRun: boolean }) => {
      this.elBtnContinue.classList.toggle('hidden', !hasSavedRun);
    });

    this.engine.on('state-changed', () => this.syncAll());

    this.engine.on('port-selected', (portId: string | null) => {
      if (portId) {
        const port = this.engine.state.ports[portId];
        if (port) {
          this.draftPortId = port.id;
          this.draftTribute = port.tributeRate;
          this.draftRice = port.riceShipment;
          this.draftTariff = port.tariffLevel;
        }
      } else {
        this.draftPortId = null;
      }
      this.renderTreatyPanel();
    });

    this.engine.on('show-tutorial', () => {
      this.tutorialIndex = 0;
      this.wizardMode = 'tutorial';
      this.renderTutorialStep();
    });

    this.engine.on('show-explanation', (dialog: ExplanationDialog) => {
      this.soundMgr.play('gong');
      this.wizardMode = 'explanation';
      this.renderExplanation(dialog);
    });

    this.engine.on('season-advanced', ({ season }: { season: number }) => {
      this.showToast(`Entered Season ${season}: ${SEASON_LABELS[season - 1] ?? ''}`);
    });

    this.engine.on('game-over', () => {
      this.soundMgr.play('gong');
      this.renderEndModal();
    });
  }

  private syncModalClass(): void {
    const anyModalOpen =
      !this.elWizardModal.classList.contains('hidden') ||
      !this.elLedgerModal.classList.contains('hidden') ||
      !this.elGlossaryModal.classList.contains('hidden') ||
      !this.elEndModal.classList.contains('hidden');
    document.body.classList.toggle('modal-open', anyModalOpen);
  }

  private syncAll(): void {
    const s = this.engine.state;
    const isPlaying = s.screen === 'playing';
    const isTitle = s.screen === 'title';

    this.elTitleOverlay.classList.toggle('hidden', !isTitle);
    this.elTopHud.classList.toggle('hidden', !isPlaying);
    this.elBottomHud.classList.toggle('hidden', !isPlaying);
    this.elBtnMute.textContent = this.soundMgr.isMuted() ? 'Sound: Off' : 'Sound: On';

    if (!isPlaying) {
      this.elTreatyPanel.classList.add('hidden');
      this.elCrisisBanner.classList.add('hidden');
      this.elWizardModal.classList.add('hidden');
      this.syncModalClass();
      return;
    }

    this.syncModalClass();

    // Top HUD values
    const seasonLabel = SEASON_LABELS[s.season - 1] ?? `Season ${s.season}`;
    this.elSeason.textContent = `S${s.season}/${s.maxSeasons} · ${seasonLabel}`;
    this.elStabilityVal.textContent = `${s.stability}%`;
    this.elStabilityBar.style.width = `${Math.max(4, Math.min(100, s.stability))}%`;
    this.elStabilityBar.style.background =
      s.stability >= 60
        ? 'linear-gradient(90deg, #d9a441 0%, #58b878 100%)'
        : s.stability >= 38
          ? 'linear-gradient(90deg, #c77b1e 0%, #f2ca6b 100%)'
          : 'linear-gradient(90deg, #8f1d18 0%, #e05a4f 100%)';

    this.elRice.textContent = String(s.rice);
    this.elCloves.textContent = String(s.cloves);
    this.elNutmeg.textContent = String(s.nutmeg);
    this.elGold.textContent = String(s.gold);
    this.elDiplomats.textContent = `${s.diplomats}/${s.maxDiplomats}`;

    // Crisis Banner
    const festivalPorts = Object.values(s.ports).filter((p) => p.festivalDemand);
    if (s.crisisActive && festivalPorts.length > 0) {
      this.elCrisisBanner.textContent = `FESTIVAL CRISIS: ${festivalPorts.map((p) => p.name).join(' & ')} demand Royal Spice Gifts! Tap here to respond.`;
      this.elCrisisBanner.classList.remove('hidden');
    } else {
      this.elCrisisBanner.classList.add('hidden');
    }

    // Objective Strip
    this.elObjective.innerHTML = this.engine.getCurrentObjectiveText();
    this.elBtnNextSeason.textContent =
      s.season >= s.maxSeasons ? 'Complete Mandate →' : `Advance to Season ${s.season + 1} →`;

    // Keep treaty panel fresh if open
    this.renderTreatyPanel();
  }

  private renderTreatyPanel(): void {
    const portId = this.engine.state.selectedPortId;
    if (!portId || this.engine.state.screen !== 'playing') {
      this.elTreatyPanel.classList.add('hidden');
      return;
    }

    const port = this.engine.state.ports[portId];
    if (!port) {
      this.elTreatyPanel.classList.add('hidden');
      return;
    }

    this.elTreatyPanel.classList.remove('hidden');
    this.elTreatyPortName.textContent = port.name;
    this.elTreatyPortSub.textContent = `${port.rulerTitle} · ${port.region}`;

    if (port.isCapital) {
      const committedRice = this.engine.getTotalCommittedRice();
      this.elTreatyBody.innerHTML = `
        <div class="section-box">
          <p style="margin:0 0 8px;font-size:14px;line-height:1.45;">${port.description}</p>
          <div class="preview-strip">
            <strong>Java Seasonal Harvest:</strong> +68 Rice per season.<br>
            <strong>Currently Committed Shipments:</strong> ${committedRice} Rice across outer islands.<br>
            <strong>Royal Diplomats Ready:</strong> ${this.engine.state.diplomats} / ${this.engine.state.maxDiplomats}
          </div>
        </div>
        <div class="section-box">
          <div class="section-title">Mahapatih Strategy Tip</div>
          <p style="margin:0;font-size:13.5px;line-height:1.4;">
            Tap outer-island ports (<strong>Maluku</strong>, <strong>Banda</strong>, <strong>Makassar</strong>, <strong>Palembang</strong>, <strong>Pasai</strong>) to sign spice exchange pacts, raise tariffs on rival fleets, and dispatch Royal Diplomats.
          </p>
        </div>
      `;
      this.elTreatyFooter.innerHTML = `<button class="btn-secondary" id="btn-capital-close" type="button">Return to Chart</button>`;
      this.elTreatyFooter.querySelector('#btn-capital-close')?.addEventListener('click', () => {
        this.soundMgr.play('click');
        this.engine.selectPort(null);
      });
      return;
    }

    if (port.rebelled) {
      this.elTreatyBody.innerHTML = `
        <div class="section-box">
          <span class="alert-pill rival">Port Rebelled</span>
          <p style="margin:6px 0 0;font-size:14px;line-height:1.45;">
            ${port.name} has broken away from the Majapahit Mandala due to low loyalty. Focus your treaties and Royal Diplomats on keeping the remaining ports united!
          </p>
        </div>
      `;
      this.elTreatyFooter.innerHTML = `<button class="btn-secondary" id="btn-rebel-close" type="button">Close Scroll</button>`;
      this.elTreatyFooter.querySelector('#btn-rebel-close')?.addEventListener('click', () => {
        this.soundMgr.play('click');
        this.engine.selectPort(null);
      });
      return;
    }

    // Build draft port preview
    const previewPort: PortState = {
      ...port,
      tributeRate: this.draftTribute,
      riceShipment: this.draftRice,
      tariffLevel: this.draftTariff,
    };
    const proj = this.engine.projectPort(previewPort);

    // Status pills
    let statusPills = '';
    if (port.festivalDemand) {
      statusPills += `<span class="alert-pill festival">Festival Crisis: Demands ${port.festivalSpiceCost} ${port.festivalSpiceType === 'cloves' ? 'Cloves' : 'Nutmeg'}</span>`;
    }
    if (port.hasRivalPost) {
      statusPills += `<span class="alert-pill rival">Rival Fleet Post Active</span>`;
    }
    if (port.compromiseActive) {
      statusPills += `<span class="alert-pill compromise">Compromise Rate Active</span>`;
    }

    const loyaltyColor = port.loyalty >= 60 ? '#2f7d4f' : port.loyalty >= 35 ? '#c77b1e' : '#b6322b';
    const autonomyColor = port.autonomy >= 60 ? '#25608a' : '#8a5d26';

    const spiceOutLabel =
      proj.clovesDelta > 0 && proj.nutmegDelta > 0
        ? `+${proj.clovesDelta} Cloves, +${proj.nutmegDelta} Nutmeg`
        : proj.clovesDelta > 0
          ? `+${proj.clovesDelta} Cloves`
          : proj.nutmegDelta > 0
            ? `+${proj.nutmegDelta} Nutmeg`
            : 'Gold & Maritime Trade';

    const loyaltySign = proj.loyaltyDelta >= 0 ? '+' : '';
    const autonomySign = proj.autonomyDelta >= 0 ? '+' : '';

    this.elTreatyBody.innerHTML = `
      <div>${statusPills}</div>
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-label"><span>Port Loyalty</span><span class="stat-card-val">${port.loyalty}%</span></div>
          <div class="meter-track"><div class="meter-fill" style="width:${port.loyalty}%;background:${loyaltyColor};"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label"><span class="vocab-link" data-vocab="autonomy">Autonomy ?</span><span class="stat-card-val">${port.autonomy}%</span></div>
          <div class="meter-track"><div class="meter-fill" style="width:${port.autonomy}%;background:${autonomyColor};"></div></div>
        </div>
      </div>

      <div class="section-box">
        <div class="section-title">
          <span>1. <span class="vocab-link" data-vocab="tribute">Tribute</span> Obligation</span>
          <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">Specialty: ${port.specialty.toUpperCase()}</span>
        </div>
        <div class="option-row" id="opt-tribute">
          <button type="button" class="opt-btn ${this.draftTribute === 'light' ? 'active' : ''}" data-val="light">Light<span class="sub">+Loyalty</span></button>
          <button type="button" class="opt-btn ${this.draftTribute === 'balanced' ? 'active' : ''}" data-val="balanced">Balanced<span class="sub">Steady</span></button>
          <button type="button" class="opt-btn ${this.draftTribute === 'heavy' ? 'active' : ''}" data-val="heavy">Heavy<span class="sub">+Spice, -Trust</span></button>
        </div>
      </div>

      <div class="section-box">
        <div class="section-title">
          <span>2. Javanese Rice Shipment</span>
          <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">Feeds island farmers</span>
        </div>
        <div class="option-row four-col" id="opt-rice">
          <button type="button" class="opt-btn ${this.draftRice === 0 ? 'active' : ''}" data-val="0">0<span class="sub">None</span></button>
          <button type="button" class="opt-btn ${this.draftRice === 10 ? 'active' : ''}" data-val="10">10<span class="sub">Fair</span></button>
          <button type="button" class="opt-btn ${this.draftRice === 20 ? 'active' : ''}" data-val="20">20<span class="sub">Generous</span></button>
          <button type="button" class="opt-btn ${this.draftRice === 30 ? 'active' : ''}" data-val="30">30<span class="sub">Abundant</span></button>
        </div>
      </div>

      <div class="section-box">
        <div class="section-title">
          <span>3. <span class="vocab-link" data-vocab="tariff">Port Fee</span> &amp; <span class="vocab-link" data-vocab="embargo">Embargo</span></span>
        </div>
        <div class="option-row" id="opt-tariff">
          <button type="button" class="opt-btn ${this.draftTariff === 'standard' ? 'active' : ''}" data-val="standard">Standard<span class="sub">5% Fee</span></button>
          <button type="button" class="opt-btn ${this.draftTariff === 'protective' ? 'active' : ''}" data-val="protective">Protective<span class="sub">20% Fee</span></button>
          <button type="button" class="opt-btn danger ${this.draftTariff === 'embargo' ? 'active' : ''}" data-val="embargo">Embargo<span class="sub">50% Fee</span></button>
        </div>
      </div>

      <div class="preview-strip">
        <strong>Projected Next Season:</strong> ${spiceOutLabel}, +${proj.goldDelta} Gold, -${proj.riceCost} Rice<br>
        <strong>Mood:</strong> Loyalty ${loyaltySign}${proj.loyaltyDelta}, Autonomy ${autonomySign}${proj.autonomyDelta}
        ${proj.willExpelRival ? '<br><strong style="color:#1f663c;">&check; Heavy Port Fees will price the Rival Fleet out!</strong>' : ''}
        ${proj.hasEmbargoPushback ? '<br><strong style="color:#9e241e;">&excl; Embargo causes merchant pushback — send a Royal Diplomat!</strong>' : ''}
      </div>

      <div class="section-box action-card">
        <div class="section-title">4. Diplomatic Envoy Actions</div>
        ${
          port.festivalDemand
            ? `<button type="button" class="action-btn-full festival-btn" id="btn-pay-festival" ${this.engine.state[port.festivalSpiceType] < port.festivalSpiceCost ? 'disabled' : ''}>
                <span>Pay Festival Leaders (${port.festivalSpiceCost} ${port.festivalSpiceType === 'cloves' ? 'Cloves' : 'Nutmeg'})</span>
                <span>+18 Loyalty</span>
              </button>`
            : ''
        }
        <button type="button" class="action-btn-full" id="btn-send-diplomat" ${port.compromiseActive || this.engine.state.diplomats <= 0 ? 'disabled' : ''}>
          <span>${port.compromiseActive ? 'Compromise Rate Active' : 'Send Royal Diplomat (Compromise Rate)'}</span>
          <span>${port.compromiseActive ? 'Done' : '1 Diplomat'}</span>
        </button>
      </div>
    `;

    this.elTreatyFooter.innerHTML = `
      <button class="btn-secondary" id="btn-cancel-treaty" type="button">Close</button>
      <button class="btn-primary" id="btn-seal-treaty" type="button">Stamp Treaty Seal</button>
    `;

    // Bind interactive controls inside treaty scroll
    this.elTreatyBody.querySelectorAll('#opt-tribute .opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.soundMgr.play('click');
        this.draftTribute = (btn as HTMLElement).dataset.val as TributeLevel;
        this.renderTreatyPanel();
      });
    });

    this.elTreatyBody.querySelectorAll('#opt-rice .opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.soundMgr.play('click');
        this.draftRice = Number((btn as HTMLElement).dataset.val || 10);
        this.renderTreatyPanel();
      });
    });

    this.elTreatyBody.querySelectorAll('#opt-tariff .opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.soundMgr.play('click');
        this.draftTariff = (btn as HTMLElement).dataset.val as TariffLevel;
        this.renderTreatyPanel();
      });
    });

    this.elTreatyBody.querySelectorAll('.vocab-link').forEach((el) => {
      el.addEventListener('click', () => {
        this.soundMgr.play('scroll');
        this.openGlossary((el as HTMLElement).dataset.vocab);
      });
    });

    this.elTreatyBody.querySelector('#btn-send-diplomat')?.addEventListener('click', () => {
      const res = this.engine.sendRoyalDiplomat(port.id);
      if (res.ok) {
        this.soundMgr.play('diplomat');
      } else {
        this.soundMgr.play('click');
      }
      this.showToast(res.message);
    });

    this.elTreatyBody.querySelector('#btn-pay-festival')?.addEventListener('click', () => {
      const res = this.engine.payFestivalGift(port.id);
      if (res.ok) {
        this.soundMgr.play('coin');
      } else {
        this.soundMgr.play('click');
      }
      this.showToast(res.message);
    });

    this.elTreatyFooter.querySelector('#btn-cancel-treaty')?.addEventListener('click', () => {
      this.soundMgr.play('click');
      this.engine.selectPort(null);
    });

    this.elTreatyFooter.querySelector('#btn-seal-treaty')?.addEventListener('click', () => {
      this.soundMgr.play('seal');
      this.engine.updatePortTreaty(port.id, {
        tributeRate: this.draftTribute,
        riceShipment: this.draftRice,
        tariffLevel: this.draftTariff,
      });
      this.showToast(`Royal Treaty sealed for ${port.name}!`);
      this.engine.selectPort(null);
    });
  }

  private renderTutorialStep(): void {
    const step = TUTORIAL_STEPS[this.tutorialIndex];
    if (!step) {
      this.closeWizard();
      return;
    }

    this.elWizardTitle.textContent = step.title;
    this.elWizardStepLabel.textContent = step.subtitle;

    const vocab = step.vocabKey ? GLOSSARY_TERMS.find((g) => g.id === step.vocabKey) : null;
    this.elWizardContent.innerHTML =
      step.paragraphs.map((p) => `<p>${p}</p>`).join('') +
      (vocab
        ? `<div class="vocab-callout"><strong>Key Term — ${vocab.term}:</strong> ${vocab.definition}</div>`
        : '');

    const isLast = this.tutorialIndex >= TUTORIAL_STEPS.length - 1;
    this.elWizardFooter.innerHTML = `
      <button class="btn-secondary" id="btn-tut-skip" type="button">Skip Briefing</button>
      <button class="btn-primary" id="btn-tut-next" type="button">${isLast ? 'Begin Diplomacy' : 'Next Step →'}</button>
    `;

    this.elWizardFooter.querySelector('#btn-tut-skip')?.addEventListener('click', () => {
      this.soundMgr.play('click');
      this.engine.completeTutorial();
      this.closeWizard();
    });

    this.elWizardFooter.querySelector('#btn-tut-next')?.addEventListener('click', () => {
      this.soundMgr.play('click');
      if (isLast) {
        this.engine.completeTutorial();
        this.closeWizard();
      } else {
        this.tutorialIndex += 1;
        this.renderTutorialStep();
      }
    });

    this.elWizardModal.classList.remove('hidden');
    this.syncModalClass();
  }

  private renderExplanation(dialog: ExplanationDialog): void {
    this.elWizardTitle.textContent = dialog.title;
    this.elWizardStepLabel.textContent = dialog.subtitle;

    const vocab = dialog.vocabKey ? GLOSSARY_TERMS.find((g) => g.id === dialog.vocabKey) : null;
    this.elWizardContent.innerHTML =
      dialog.paragraphs.map((p) => `<p>${p}</p>`).join('') +
      (vocab
        ? `<div class="vocab-callout"><strong>Key Term — ${vocab.term}:</strong> ${vocab.definition}</div>`
        : '');

    this.elWizardFooter.innerHTML = `
      <button class="btn-primary" id="btn-exp-ok" type="button">Understood, Envoy</button>
    `;

    this.elWizardFooter.querySelector('#btn-exp-ok')?.addEventListener('click', () => {
      this.soundMgr.play('click');
      this.closeWizard();
    });

    this.elWizardModal.classList.remove('hidden');
    this.syncModalClass();
  }

  private closeWizard(): void {
    this.wizardMode = null;
    this.elWizardModal.classList.add('hidden');
    this.syncModalClass();
  }

  private renderLedger(): void {
    const s = this.engine.state;
    let projCloves = 0;
    let projNutmeg = 0;
    let projGold = 0;
    let projRice = 0;

    for (const p of Object.values(s.ports)) {
      const pr = this.engine.projectPort(p);
      projCloves += pr.clovesDelta;
      projNutmeg += pr.nutmegDelta;
      projGold += pr.goldDelta;
      projRice += pr.riceCost;
    }

    const rowsHtml =
      s.ledger.length === 0
        ? `<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);">No completed seasons yet. Seal treaties and advance Season 1!</td></tr>`
        : s.ledger
            .map(
              (entry) => `
          <tr>
            <td><strong>S${entry.season}</strong></td>
            <td>${entry.riceNet >= 0 ? '+' : ''}${entry.riceNet}</td>
            <td>+${entry.clovesNet}</td>
            <td>+${entry.nutmegNet}</td>
            <td>+${entry.goldNet}</td>
            <td>${entry.stabilityEnd}%</td>
          </tr>
          <tr>
            <td colspan="6" style="font-size:12px;color:var(--ink-muted);padding-top:2px;">${entry.summary}</td>
          </tr>
        `
            )
            .join('');

    this.elLedgerBody.innerHTML = `
      <div class="section-box">
        <div class="section-title">Current Season Projected Balance Sheet</div>
        <div class="preview-strip">
          <strong>Java Rice Harvest:</strong> +68 &nbsp;|&nbsp; <strong>Committed Exports:</strong> -${projRice} &nbsp;|&nbsp; <strong>Net Rice:</strong> ${68 - projRice >= 0 ? '+' : ''}${68 - projRice}<br>
          <strong>Expected Imports:</strong> +${projCloves} Cloves, +${projNutmeg} Nutmeg, +${projGold} Gold Dinars
        </div>
      </div>
      <div class="section-box">
        <div class="section-title">Historical Season Log</div>
        <table class="ledger-table">
          <thead>
            <tr>
              <th>Season</th>
              <th>Rice</th>
              <th>Cloves</th>
              <th>Nutmeg</th>
              <th>Gold</th>
              <th>Mandala</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  private closeLedger(): void {
    this.soundMgr.play('click');
    this.elLedgerModal.classList.add('hidden');
    this.syncModalClass();
  }

  private renderGlossary(): void {
    this.elGlossaryBody.innerHTML = GLOSSARY_TERMS.map(
      (item) => `
      <div class="glossary-item" id="glossary-term-${item.id}">
        <h4>${item.term}</h4>
        <p>${item.definition}</p>
        <div class="example">${item.example}</div>
      </div>
    `
    ).join('');
  }

  private openGlossary(focusTermId?: string): void {
    this.elGlossaryModal.classList.remove('hidden');
    this.syncModalClass();
    if (focusTermId) {
      const target = document.getElementById(`glossary-term-${focusTermId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.style.borderColor = '#b6322b';
        window.setTimeout(() => {
          target.style.borderColor = '';
        }, 1600);
      }
    }
  }

  private closeGlossary(): void {
    this.soundMgr.play('click');
    this.elGlossaryModal.classList.add('hidden');
    this.syncModalClass();
  }

  private renderEndModal(): void {
    const s = this.engine.state;
    const unitedPorts = Object.values(s.ports).filter((p) => !p.isCapital && !p.rebelled).length;
    this.elEndTitle.textContent = s.victory ? 'Mandala United — Victory!' : 'Mandala Fractured — Try Again';
    this.elEndSubtitle.textContent = `Final Score: ${s.score} (Best: ${s.highScore})`;

    this.elEndBody.innerHTML = `
      <p>${s.endReason}</p>
      <div class="preview-strip" style="margin:10px 0;">
        <strong>Mandala Stability:</strong> ${s.stability}%<br>
        <strong>United Outer Ports:</strong> ${unitedPorts} / 5<br>
        <strong>Festival Demands Fulfilled:</strong> ${s.crisisResolvedCount} / ${Math.max(1, s.crisisTotalDemands)}<br>
        <strong>Rival Fleet Posts Priced Out:</strong> ${s.rivalsExpelledCount}<br>
        <strong>Compromise Rates Negotiated:</strong> ${s.compromisesNegotiatedCount}
      </div>
      <div class="vocab-callout">
        <strong>Real-World Takeaway:</strong> Successful maritime networks like 14th-century Majapahit relied on mutually beneficial trade (rice for spices), targeted tariffs against unfair rivals, and diplomatic compromise to respect local autonomy.
      </div>
    `;
    this.elEndModal.classList.remove('hidden');
    this.syncModalClass();
  }

  private showToast(msg: string): void {
    this.elToast.textContent = msg;
    this.elToast.classList.add('show');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.elToast.classList.remove('show');
      this.toastTimer = null;
    }, 3200);
  }
}
