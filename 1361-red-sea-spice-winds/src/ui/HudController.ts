import {
  CONCEPT_EXPLANATIONS,
  GLOSSARY_TERMS,
  LOGISTICS_TOOLS,
  TUTORIAL_STEPS,
} from '../data/education';
import { COSTS, PORT_CAPACITY, totalUnits, type TradeSim } from '../sim/TradeSim';
import type { ConceptId, SaveData, SeasonLedger, StormEvent, ToolId } from '../types';

export interface AudioBridge {
  unlock(): void;
  playClick(): void;
  playDhow(): void;
  playCaravan(): void;
  playRiverboat(): void;
  playCoins(): void;
  playStorm(): void;
  playStamp(): void;
  toggleMute(): boolean;
  isMuted(): boolean;
}

export class HudController {
  private sim: TradeSim;
  private audio: AudioBridge;
  private onSaveNeeded: () => void;
  private toastTimer: number | null = null;
  private activeModalCount = 0;

  // DOM elements
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private windDialCard = document.getElementById('wind-dial-card')!;
  private toolsStrip = document.getElementById('tools-strip')!;
  private tutorialBanner = document.getElementById('tutorial-banner')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private explainModal = document.getElementById('explain-modal')!;
  private stormModal = document.getElementById('storm-modal')!;
  private ledgerModal = document.getElementById('ledger-modal')!;
  private glossaryModal = document.getElementById('glossary-modal')!;
  private toastBox = document.getElementById('toast-box')!;

  private valTreasury = document.getElementById('val-treasury')!;
  private valSeason = document.getElementById('val-season')!;
  private valMonth = document.getElementById('val-month')!;
  private monthFill = document.getElementById('month-fill')!;
  private valEfficiency = document.getElementById('val-efficiency')!;

  private windNeedle = document.getElementById('wind-needle')!;
  private windPhase = document.getElementById('wind-phase')!;
  private windEffect = document.getElementById('wind-effect')!;
  private windForecast = document.getElementById('wind-forecast')!;

  private stockAydhab = document.getElementById('stock-aydhab')!;
  private stockQus = document.getElementById('stock-qus')!;
  private stockAlexandria = document.getElementById('stock-alexandria')!;
  private cardAydhab = document.getElementById('card-aydhab')!;
  private cardQus = document.getElementById('card-qus')!;
  private cardAlexandria = document.getElementById('card-alexandria')!;

  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnContinueGame = document.getElementById('btn-continue-game') as HTMLButtonElement;
  private titleBestRecord = document.getElementById('title-best-record')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed1 = document.getElementById('btn-speed-1') as HTMLButtonElement;
  private btnSpeed2 = document.getElementById('btn-speed-2') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private btnDhow = document.getElementById('btn-dispatch-dhow') as HTMLButtonElement;
  private btnCaravan = document.getElementById('btn-dispatch-caravan') as HTMLButtonElement;
  private btnRiverboat = document.getElementById('btn-dispatch-riverboat') as HTMLButtonElement;

  private savedSnapshot: SaveData | null = null;

  constructor(sim: TradeSim, audio: AudioBridge, onSaveNeeded: () => void) {
    this.sim = sim;
    this.audio = audio;
    this.onSaveNeeded = onSaveNeeded;
    this.populateGlossary();
    this.bindControls();
    this.bindSimEvents();
    this.renderAll();
  }

  setSavedSnapshot(save: SaveData | null): void {
    this.savedSnapshot = save;
    if (this.sim.hasSavedRun(save)) {
      this.btnContinueGame.classList.remove('hidden');
    } else {
      this.btnContinueGame.classList.add('hidden');
    }
    if (save && save.seasonsCompleted > 0) {
      this.titleBestRecord.textContent = `Best Treasury: ${save.bestTreasury}d · Best Efficiency: ${save.bestEfficiency}% · Seasons: ${save.seasonsCompleted}`;
      this.titleBestRecord.classList.remove('hidden');
    }
  }

  private populateGlossary(): void {
    const list = document.getElementById('glossary-list')!;
    list.innerHTML = '';
    for (const entry of GLOSSARY_TERMS) {
      const dl = document.createElement('dl');
      dl.className = 'glossary-item';
      const dt = document.createElement('dt');
      dt.textContent = entry.term;
      const dd = document.createElement('dd');
      dd.textContent = entry.definition;
      dl.append(dt, dd);
      list.append(dl);
    }
  }

  private bindControls(): void {
    this.btnStartGame.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.sim.startNewCharter(false);
    });

    this.btnContinueGame.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      if (this.savedSnapshot) {
        this.sim.continueSavedCharter(this.savedSnapshot);
      } else {
        this.sim.startNewCharter(false);
      }
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.sim.setSpeed(this.sim.speed === 0 ? 1 : 0);
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.sim.setSpeed(1);
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.sim.setSpeed(2);
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.openModal(this.glossaryModal);
    });

    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeModal(this.glossaryModal);
    });

    const onWindClick = () => {
      this.audio.unlock();
      this.audio.playClick();
      this.sim.inspectWindDial();
    };
    this.windDialCard.addEventListener('click', onWindClick);
    this.windDialCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onWindClick();
      }
    });

    document.getElementById('btn-skip-tutorial')!.addEventListener('click', () => {
      this.audio.playClick();
      this.sim.skipTutorial();
    });

    this.btnDhow.addEventListener('click', () => {
      this.audio.unlock();
      if (this.sim.dispatchDhow()) this.audio.playDhow();
    });

    this.btnCaravan.addEventListener('click', () => {
      this.audio.unlock();
      if (this.sim.dispatchCaravan()) this.audio.playCaravan();
    });

    this.btnRiverboat.addEventListener('click', () => {
      this.audio.unlock();
      if (this.sim.dispatchRiverboat()) this.audio.playRiverboat();
    });

    document.getElementById('btn-explain-ok')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeModal(this.explainModal);
    });

    document.getElementById('btn-storm-jettison')!.addEventListener('click', () => {
      this.audio.playDhow();
      this.closeModal(this.stormModal);
      this.sim.resolveStorm('jettison');
    });

    document.getElementById('btn-storm-weather')!.addEventListener('click', () => {
      this.audio.playStorm();
      this.closeModal(this.stormModal);
      this.sim.resolveStorm('weather');
    });

    document.getElementById('btn-next-season')!.addEventListener('click', () => {
      this.audio.playStamp();
      this.closeModal(this.ledgerModal);
      this.sim.beginNextSeason();
      this.onSaveNeeded();
    });

    document.getElementById('btn-restart-charter')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeModal(this.ledgerModal);
      this.sim.startNewCharter(true);
      this.onSaveNeeded();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => this.renderAll());
    this.sim.on('tick', () => this.renderDynamicCounters());

    this.sim.on('toast', (msg: string) => this.showToast(msg));

    this.sim.on('conceptExplain', (id: ConceptId) => {
      this.showConceptModal(id);
    });

    this.sim.on('stormTriggered', (storm: StormEvent) => {
      this.audio.playStorm();
      this.showStormModal(storm);
    });

    this.sim.on('vesselArrived', (payload: { port: string; netDucats: number }) => {
      if (payload.port === 'alexandria' && payload.netDucats > 0) {
        this.audio.playCoins();
      }
    });

    this.sim.on('seasonConcluded', (ledger: SeasonLedger) => {
      this.audio.playStamp();
      this.showLedgerModal(ledger);
      this.onSaveNeeded();
    });
  }

  private openModal(el: HTMLElement): void {
    if (!el.classList.contains('hidden')) return;
    el.classList.remove('hidden');
    this.activeModalCount++;
    this.sim.pushModalPause();
  }

  private closeModal(el: HTMLElement): void {
    if (el.classList.contains('hidden')) return;
    el.classList.add('hidden');
    this.activeModalCount = Math.max(0, this.activeModalCount - 1);
    this.sim.popModalPause();
  }

  private showConceptModal(id: ConceptId): void {
    const info = CONCEPT_EXPLANATIONS[id];
    if (!info) return;
    document.getElementById('explain-kicker')!.textContent = info.kicker;
    document.getElementById('explain-title')!.textContent = info.title;
    document.getElementById('explain-body')!.textContent = info.body;
    const vocabEl = document.getElementById('explain-vocab')!;
    vocabEl.textContent = info.vocab;
    vocabEl.classList.remove('hidden');
    this.openModal(this.explainModal);
  }

  private showStormModal(storm: StormEvent): void {
    const summary = document.getElementById('storm-cargo-summary')!;
    summary.innerHTML = `<strong>Cargo Aboard Dhow:</strong> ${storm.highValueUnits} units Cloves &amp; Silk (high value) · ${storm.lowValueUnits} units Black Pepper &amp; Cotton (bulk).`;
    this.openModal(this.stormModal);
  }

  private showLedgerModal(ledger: SeasonLedger): void {
    document.getElementById('ledger-title')!.textContent = `Season ${ledger.season} Annual Ledger`;
    document.getElementById('ledger-grade')!.textContent = ledger.grade;

    const rows = document.getElementById('ledger-rows')!;
    const fmt = (n: number, sign = '') => `${sign}${Math.round(n)} Ducats`;
    rows.innerHTML = `
      <tr><td>Gross Spice &amp; Textile Sales (${ledger.unitsCleared} crates cleared)</td><td class="num pos">${fmt(ledger.grossRevenue, '+')}</td></tr>
      <tr><td>Monsoon Dhow Charter Fees</td><td class="num neg">${fmt(ledger.dhowCharters, '-')}</td></tr>
      <tr><td>Eastern Desert Caravan Wages</td><td class="num neg">${fmt(ledger.caravanWages, '-')}</td></tr>
      <tr><td>Nile Riverboat Barge Tolls</td><td class="num neg">${fmt(ledger.riverboatTolls, '-')}</td></tr>
      <tr><td>Alexandria Customhouse Duties (${Math.round(this.sim.tariffRate * 100)}%)</td><td class="num neg">${fmt(ledger.customsDuties, '-')}</td></tr>
      <tr><td>Storm Jettison &amp; Spoilage Losses</td><td class="num neg">${fmt(ledger.stormAndSpoilageLosses, '-')}</td></tr>
      <tr class="total-row"><td>Net Annual Profit (Efficiency ${ledger.efficiencyScore}%)</td><td class="num ${ledger.netProfit >= 0 ? 'pos' : 'neg'}">${ledger.netProfit >= 0 ? '+' : ''}${ledger.netProfit} Ducats</td></tr>
    `;

    const unlockBox = document.getElementById('ledger-unlock-box')!;
    if (ledger.unlockedToolId) {
      const tool = LOGISTICS_TOOLS[ledger.unlockedToolId];
      document.getElementById('ledger-unlock-title')!.textContent = tool.name;
      document.getElementById('ledger-unlock-desc')!.textContent = tool.description;
      unlockBox.classList.remove('hidden');
    } else {
      document.getElementById('ledger-unlock-title')!.textContent = 'Master Factor Charter';
      document.getElementById('ledger-unlock-desc')!.textContent =
        'All logistics tools unlocked! Continue optimizing monsoon timing to beat your personal efficiency record.';
      unlockBox.classList.remove('hidden');
    }

    this.openModal(this.ledgerModal);
  }

  showToast(message: string): void {
    this.toastBox.textContent = message;
    this.toastBox.classList.remove('hidden');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBox.classList.add('hidden');
      this.toastTimer = null;
    }, 3200);
  }

  renderAll(): void {
    const isTitle = this.sim.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', isTitle);
    this.windDialCard.classList.toggle('hidden', isTitle);

    if (isTitle) {
      this.tutorialBanner.classList.add('hidden');
      this.toolsStrip.classList.add('hidden');
      return;
    }

    this.renderDynamicCounters();
    this.renderSpeedButtons();
    this.renderToolsStrip();
    this.renderTutorial();
  }

  renderDynamicCounters(): void {
    this.valTreasury.textContent = String(Math.round(this.sim.treasury));
    this.valSeason.textContent = `Season ${this.sim.season}`;
    this.valMonth.textContent = this.sim.monthName;
    const pct = ((this.sim.monthIndex + this.sim.monthElapsed / 5.5) / 12) * 100;
    this.monthFill.style.width = `${Math.min(100, Math.max(4, pct))}%`;
    this.valEfficiency.textContent = `${this.sim.efficiency}%`;

    // Wind dial
    const m = this.sim.monsoon;
    this.windNeedle.setAttribute('transform', `rotate(${m.directionDeg} 70 70)`);
    this.windPhase.textContent = m.label;
    this.windEffect.textContent = `Dhow ${m.speedMultiplier.toFixed(2)}×`;
    this.windEffect.classList.toggle('headwind', m.speedMultiplier < 1.0);

    if (this.sim.unlocks.almanac) {
      this.windForecast.textContent = m.nextMonthForecast;
      this.windForecast.classList.remove('hidden');
    } else {
      this.windForecast.classList.add('hidden');
    }

    // Port stocks
    const aydhabTot = totalUnits(this.sim.stock.aydhab);
    const qusTot = totalUnits(this.sim.stock.qus);
    this.stockAydhab.textContent = `${aydhabTot} / ${PORT_CAPACITY}`;
    this.stockAydhab.classList.toggle('warn', aydhabTot > PORT_CAPACITY * 0.8);

    this.stockQus.textContent = `${qusTot} / ${PORT_CAPACITY}`;
    this.stockQus.classList.toggle('warn', qusTot > PORT_CAPACITY * 0.8);

    this.stockAlexandria.textContent = `${this.sim.stock.alexandriaClearedSeason} cleared`;

    // Dispatch buttons
    this.btnDhow.disabled = !this.sim.canDispatchDhow();
    this.btnCaravan.disabled = !this.sim.canDispatchCaravan();
    this.btnRiverboat.disabled = !this.sim.canDispatchRiverboat();

    document.getElementById('cost-dhow')!.textContent = `${COSTS.dhow}d`;
    document.getElementById('cost-caravan')!.textContent = `${COSTS.caravan}d`;
    document.getElementById('cost-riverboat')!.textContent = `${COSTS.riverboat}d`;
  }

  private renderSpeedButtons(): void {
    this.btnPause.classList.toggle('active', this.sim.speed === 0);
    this.btnSpeed1.classList.toggle('active', this.sim.speed === 1);
    this.btnSpeed2.classList.toggle('active', this.sim.speed === 2);
  }

  private renderToolsStrip(): void {
    const unlocked: ToolId[] = [];
    if (this.sim.unlocks.manifest) unlocked.push('manifest');
    if (this.sim.unlocks.customs_seal) unlocked.push('customs_seal');
    if (this.sim.unlocks.almanac) unlocked.push('almanac');

    if (unlocked.length === 0) {
      this.toolsStrip.classList.add('hidden');
      return;
    }

    this.toolsStrip.classList.remove('hidden');
    this.toolsStrip.innerHTML = unlocked
      .map((id) => {
        const info = LOGISTICS_TOOLS[id];
        return `<div class="tool-chip"><strong>${info.name}</strong><span>${info.shortBenefit}</span></div>`;
      })
      .join('');
  }

  private renderTutorial(): void {
    this.windDialCard.classList.remove('tutorial-pulse');
    this.cardAydhab.classList.remove('tutorial-pulse');
    this.cardQus.classList.remove('tutorial-pulse');
    this.cardAlexandria.classList.remove('tutorial-pulse');

    if (this.sim.tutorialDone || this.sim.screen !== 'playing') {
      this.tutorialBanner.classList.add('hidden');
      return;
    }

    const stepInfo = TUTORIAL_STEPS[Math.min(this.sim.tutorialStep, TUTORIAL_STEPS.length - 1)];
    if (!stepInfo) {
      this.tutorialBanner.classList.add('hidden');
      return;
    }

    this.tutorialBanner.classList.remove('hidden');
    document.getElementById('tut-step-badge')!.textContent = `Tutorial · Step ${stepInfo.step + 1} of ${TUTORIAL_STEPS.length}`;
    document.getElementById('tut-title')!.textContent = stepInfo.title;
    document.getElementById('tut-body')!.textContent = stepInfo.body;

    if (stepInfo.target === 'wind') this.windDialCard.classList.add('tutorial-pulse');
    else if (stepInfo.target === 'dhow') this.cardAydhab.classList.add('tutorial-pulse');
    else if (stepInfo.target === 'caravan') this.cardQus.classList.add('tutorial-pulse');
    else if (stepInfo.target === 'riverboat') this.cardAlexandria.classList.add('tutorial-pulse');
  }
}
