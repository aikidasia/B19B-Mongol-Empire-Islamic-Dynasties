import { AudioController } from '../audio/AudioController';
import { CONCEPT_POPUPS, GLOSSARY_ENTRIES, TUTORIAL_STEPS } from '../data/education';
import {
  GRAIN_PURCHASE_AMOUNT,
  GRAIN_PURCHASE_COST,
  ROTATION_COST,
  RumeliaSimulation,
  VICTORY_YEARS,
  getRoadRepairCost,
} from '../sim/simulation';
import { ConceptId, LedgerTab, RationLevel, SeasonReport, TaxLevel } from '../types';

export class LedgerUI {
  private sim: RumeliaSimulation;
  private audio: AudioController;
  private onRestartNew: () => void;

  private activeTab: LedgerTab = 'taxes';
  private highlightedId: string | null = null;
  private ledgerCollapsed = false;
  private tutorialStepIndex = 0;
  private tutorialOpen = false;
  private conceptQueue: ConceptId[] = [];
  private activeConcept: ConceptId | null = null;

  // DOM references
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue-game') as HTMLButtonElement;
  private btnTitleGlossary = document.getElementById('btn-title-glossary') as HTMLButtonElement;

  private topHud = document.getElementById('top-hud')!;
  private bottomArea = document.getElementById('bottom-area')!;
  private hudSeason = document.getElementById('hud-season')!;
  private hudTreasury = document.getElementById('hud-treasury')!;
  private hudGranary = document.getElementById('hud-granary')!;
  private hudMorale = document.getElementById('hud-morale')!;
  private hudSecurity = document.getElementById('hud-security')!;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private chronicleBanner = document.getElementById('chronicle-banner')!;
  private chronicleText = document.getElementById('chronicle-text')!;
  private btnDismissChronicle = document.getElementById('btn-dismiss-chronicle') as HTMLButtonElement;

  private ledgerPanel = document.getElementById('ledger-panel')!;
  private btnToggleLedger = document.getElementById('btn-toggle-ledger') as HTMLButtonElement;
  private ledgerBody = document.getElementById('ledger-body')!;
  private ledgerForecast = document.getElementById('ledger-forecast')!;
  private btnAdvanceSeason = document.getElementById('btn-advance-season') as HTMLButtonElement;
  private tabButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.ledger-tab'));

  private tutorialCard = document.getElementById('tutorial-card')!;
  private tutorialStepLabel = document.getElementById('tutorial-step-label')!;
  private tutorialTitle = document.getElementById('tutorial-title')!;
  private tutorialBody = document.getElementById('tutorial-body')!;
  private tutorialRealworld = document.getElementById('tutorial-realworld')!;
  private btnTutorialSkip = document.getElementById('btn-tutorial-skip') as HTMLButtonElement;
  private btnTutorialPrev = document.getElementById('btn-tutorial-prev') as HTMLButtonElement;
  private btnTutorialNext = document.getElementById('btn-tutorial-next') as HTMLButtonElement;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptRealworld = document.getElementById('concept-realworld')!;
  private btnConceptOk = document.getElementById('btn-concept-ok') as HTMLButtonElement;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryBody = document.getElementById('glossary-body')!;
  private btnCloseGlossary = document.getElementById('btn-close-glossary') as HTMLButtonElement;
  private btnCloseGlossaryBottom = document.getElementById('btn-close-glossary-bottom') as HTMLButtonElement;

  private endModal = document.getElementById('end-modal')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endStats = document.getElementById('end-stats')!;
  private btnEndEndless = document.getElementById('btn-end-endless') as HTMLButtonElement;
  private btnEndRestart = document.getElementById('btn-end-restart') as HTMLButtonElement;

  constructor(sim: RumeliaSimulation, audio: AudioController, onRestartNew: () => void) {
    this.sim = sim;
    this.audio = audio;
    this.onRestartNew = onRestartNew;

    this.populateGlossary();
    this.bindEvents();
    this.syncMuteButton();

    this.sim.on('stateChanged', () => this.render());
    this.sim.on('seasonAdvanced', (report: SeasonReport) => this.showChronicle(report));
    this.sim.on('conceptTriggered', (conceptId: ConceptId) => this.enqueueConcept(conceptId));

    this.render();
  }

  public setHasSavedRun(hasSave: boolean): void {
    this.btnContinue.classList.toggle('hidden', !hasSave);
  }

  public focusEntityFromMap(kind: 'village' | 'road' | 'garrison', id: string): void {
    if (this.sim.state.screen !== 'playing') return;
    this.audio.playQuill();
    this.highlightedId = id;
    this.activeTab = kind === 'village' ? 'taxes' : kind === 'road' ? 'roads' : 'garrisons';
    this.ledgerCollapsed = false;
    this.ledgerPanel.classList.remove('collapsed');
    this.btnToggleLedger.textContent = 'Hide';
    this.render();

    if (kind === 'road') this.sim.triggerConcept('roads_roi');
    if (kind === 'garrison') this.sim.triggerConcept('garrison_rotation');
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSeason();
      this.onRestartNew();
      this.sim.startNewGame();
      this.openTutorialIfNeeded();
    });

    this.btnContinue.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playQuill();
      this.sim.resumeSavedGame();
      this.openTutorialIfNeeded();
    });

    const openGlossary = () => {
      this.audio.playQuill();
      this.glossaryModal.classList.remove('hidden');
    };
    const closeGlossary = () => {
      this.audio.playQuill();
      this.glossaryModal.classList.add('hidden');
    };
    this.btnGlossary.addEventListener('click', openGlossary);
    this.btnTitleGlossary.addEventListener('click', openGlossary);
    this.btnCloseGlossary.addEventListener('click', closeGlossary);
    this.btnCloseGlossaryBottom.addEventListener('click', closeGlossary);

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.syncMuteButton();
    });

    this.btnDismissChronicle.addEventListener('click', () => {
      this.audio.playQuill();
      this.chronicleBanner.classList.add('hidden');
    });

    this.btnToggleLedger.addEventListener('click', () => {
      this.audio.playQuill();
      this.ledgerCollapsed = !this.ledgerCollapsed;
      this.ledgerPanel.classList.toggle('collapsed', this.ledgerCollapsed);
      this.btnToggleLedger.textContent = this.ledgerCollapsed ? 'Open' : 'Hide';
    });

    for (const tabBtn of this.tabButtons) {
      tabBtn.addEventListener('click', () => {
        const tab = tabBtn.dataset.tab as LedgerTab;
        if (!tab) return;
        this.audio.playQuill();
        this.activeTab = tab;
        this.highlightedId = null;
        this.render();
      });
    }

    this.btnAdvanceSeason.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const report = this.sim.advanceSeason();
      if (report) {
        if (report.blizzardActive) {
          this.audio.playBlizzard();
        } else {
          this.audio.playSeason();
        }
      }
    });

    // Tutorial navigation
    this.btnTutorialSkip.addEventListener('click', () => {
      this.audio.playQuill();
      this.closeTutorial();
    });
    this.btnTutorialPrev.addEventListener('click', () => {
      this.audio.playQuill();
      if (this.tutorialStepIndex > 0) {
        this.tutorialStepIndex -= 1;
        this.renderTutorial();
      }
    });
    this.btnTutorialNext.addEventListener('click', () => {
      this.audio.playQuill();
      if (this.tutorialStepIndex < TUTORIAL_STEPS.length - 1) {
        this.tutorialStepIndex += 1;
        this.renderTutorial();
      } else {
        this.closeTutorial();
      }
    });

    // Concept pop-up dismissal
    this.btnConceptOk.addEventListener('click', () => {
      this.audio.playQuill();
      this.activeConcept = null;
      this.conceptModal.classList.add('hidden');
      this.pumpConceptQueue();
    });

    // End-of-run buttons
    this.btnEndEndless.addEventListener('click', () => {
      this.audio.playSeason();
      this.sim.continueEndless();
    });
    this.btnEndRestart.addEventListener('click', () => {
      this.audio.playSeason();
      this.onRestartNew();
      this.sim.startNewGame();
    });
  }

  private syncMuteButton(): void {
    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  private openTutorialIfNeeded(): void {
    if (!this.sim.state.tutorialCompleted) {
      this.tutorialStepIndex = 0;
      this.tutorialOpen = true;
      this.renderTutorial();
    }
  }

  private closeTutorial(): void {
    this.tutorialOpen = false;
    this.tutorialCard.classList.add('hidden');
    this.sim.markTutorialCompleted();
    this.pumpConceptQueue();
  }

  private renderTutorial(): void {
    if (!this.tutorialOpen || this.sim.state.screen !== 'playing') {
      this.tutorialCard.classList.add('hidden');
      return;
    }
    const step = TUTORIAL_STEPS[this.tutorialStepIndex];
    this.tutorialCard.classList.remove('hidden');
    this.tutorialStepLabel.textContent = `Interactive Guide · Step ${this.tutorialStepIndex + 1} of ${TUTORIAL_STEPS.length}`;
    this.tutorialTitle.textContent = step.title;
    this.tutorialBody.textContent = step.body;
    this.tutorialRealworld.innerHTML = `<strong>Real-World Skill</strong>${step.realWorld}`;
    this.btnTutorialPrev.disabled = this.tutorialStepIndex === 0;
    this.btnTutorialNext.textContent =
      this.tutorialStepIndex === TUTORIAL_STEPS.length - 1 ? 'Start Governing' : 'Next Step';

    if (step.targetTab && this.activeTab !== step.targetTab) {
      this.activeTab = step.targetTab;
      this.renderLedgerContent();
    }
  }

  private enqueueConcept(conceptId: ConceptId): void {
    if (this.activeConcept === conceptId || this.conceptQueue.includes(conceptId)) return;
    this.conceptQueue.push(conceptId);
    this.pumpConceptQueue();
  }

  private pumpConceptQueue(): void {
    if (this.tutorialOpen || this.activeConcept || this.conceptQueue.length === 0) return;
    if (this.sim.state.screen !== 'playing') return;

    const nextId = this.conceptQueue.shift()!;
    const dialog = CONCEPT_POPUPS[nextId];
    if (!dialog) return;

    this.activeConcept = nextId;
    this.conceptTitle.textContent = dialog.title;
    this.conceptBody.textContent = dialog.body;
    this.conceptRealworld.innerHTML = `<strong>${dialog.realWorldTitle}</strong>${dialog.realWorldBody}`;
    this.conceptModal.classList.remove('hidden');
    this.audio.playAlert();
  }

  private showChronicle(report: SeasonReport): void {
    if (this.sim.state.screen !== 'playing') {
      this.chronicleBanner.classList.add('hidden');
      return;
    }
    this.chronicleBanner.classList.toggle('blizzard', report.blizzardActive);
    this.chronicleText.innerHTML = `<strong>${report.headline}</strong> ${report.details}`;
    this.chronicleBanner.classList.remove('hidden');
  }

  private populateGlossary(): void {
    this.glossaryBody.innerHTML = GLOSSARY_ENTRIES.map(
      (entry) => `
      <div class="glossary-item">
        <div class="glossary-term">${entry.term} <span style="font-weight:400; font-size:13px; color:#5C4636;">(${entry.pronunciation})</span></div>
        <div>${entry.definition}</div>
        <div class="glossary-link">${entry.realWorldParallel}</div>
      </div>
    `,
    ).join('');
  }

  public render(): void {
    const s = this.sim.state;
    const season = this.sim.getSeason();

    // Screen visibility
    const isTitle = s.screen === 'title';
    const isPlaying = s.screen === 'playing';
    const isEnded = s.screen === 'victory' || s.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', isTitle);
    this.bottomArea.classList.toggle('hidden', !isPlaying);

    if (isEnded) {
      this.tutorialCard.classList.add('hidden');
      this.conceptModal.classList.add('hidden');
      this.chronicleBanner.classList.add('hidden');
      this.endModal.classList.remove('hidden');
      this.endTitle.textContent =
        s.screen === 'victory' ? 'Imperial Commendation — Province Prosperous!' : 'Provincial Crisis — Ledger Closed';
      this.endSummary.textContent = s.endReason;
      this.endStats.innerHTML = `
        <strong>Administration Record (1380–${s.year})</strong>
        Years Completed: ${s.yearsCompleted} · Final Score: ${s.score} (Best: ${s.bestScore})<br/>
        Treasury: ${s.treasury} Akçe · Granary: ${s.granary} bu · Peasant Morale: ${s.peasantMorale}% · Frontier Security: ${s.frontierSecurity}%
      `;
      this.btnEndEndless.classList.toggle('hidden', s.screen !== 'victory');
    } else {
      this.endModal.classList.add('hidden');
    }

    // Top HUD values
    const goalTag = s.endlessMode ? 'Endless' : `Yr ${Math.min(s.yearsCompleted + 1, VICTORY_YEARS)}/${VICTORY_YEARS}`;
    this.hudSeason.textContent = `${season} · ${s.year} (${goalTag})`;
    this.hudSeason.classList.toggle('winter', s.blizzardActive);

    this.hudTreasury.textContent = `${s.treasury} Akçe`;
    this.hudTreasury.className = `hud-val ${s.treasury < 25 ? 'warn' : ''}`;

    this.hudGranary.textContent = `${s.granary} bu`;
    this.hudGranary.className = `hud-val ${s.granary < 60 ? 'warn' : s.granary > 150 ? 'good' : ''}`;

    this.hudMorale.textContent = `${s.peasantMorale}%`;
    this.hudMorale.className = `hud-val ${s.peasantMorale < 40 ? 'warn' : s.peasantMorale >= 75 ? 'good' : ''}`;

    this.hudSecurity.textContent = `${s.frontierSecurity}%`;
    this.hudSecurity.className = `hud-val ${s.frontierSecurity < 40 ? 'warn' : s.frontierSecurity >= 75 ? 'good' : ''}`;

    if (isPlaying) {
      this.renderLedgerContent();
    }
  }

  private renderLedgerContent(): void {
    const s = this.sim.state;
    const proj = this.sim.getProjectedTurnSummary();

    for (const btn of this.tabButtons) {
      btn.classList.toggle('active', btn.dataset.tab === this.activeTab);
    }

    // Footer forecast
    const netGrainSign = proj.netGrain >= 0 ? `+${proj.netGrain}` : `${proj.netGrain}`;
    this.ledgerForecast.innerHTML = `
      <strong>Next Season Forecast:</strong> +${proj.estTax} Akçe (${proj.roadEfficiencyPct}% roads) ·
      Grain ${netGrainSign} bu · Guilds: ${proj.blizzardStall ? 'Stalled (Blizzard)' : `${proj.guildDispatchesLeft}/2`}
    `;

    this.ledgerBody.innerHTML = '';

    if (this.activeTab === 'taxes') {
      for (const v of s.villages) {
        const eff = Math.round(this.sim.getVillageRoadEfficiency(v) * 100);
        const row = document.createElement('div');
        row.className = `ledger-row ${this.highlightedId === v.id ? 'highlighted' : ''}`;
        row.innerHTML = `
          <div class="row-top">
            <div>
              <div class="row-name">${v.name}</div>
              <div class="row-meta">${v.region} · Morale ${v.morale}% · Harvest ${Math.round(v.fertility * 100)}% · Roads ${eff}%</div>
            </div>
            <div class="seg-group">
              <button class="seg-btn ${v.taxLevel === 'low' ? 'active' : ''}" data-tax="low" type="button">Low</button>
              <button class="seg-btn ${v.taxLevel === 'balanced' ? 'active' : ''}" data-tax="balanced" type="button">Balanced</button>
              <button class="seg-btn ${v.taxLevel === 'high' ? 'active' : ''}" data-tax="high" type="button">High</button>
            </div>
          </div>
        `;
        row.querySelectorAll<HTMLButtonElement>('[data-tax]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const level = btn.dataset.tax as TaxLevel;
            if (this.sim.setVillageTax(v.id, level)) {
              this.audio.playCoin();
            }
          });
        });
        this.ledgerBody.appendChild(row);
      }
    } else if (this.activeTab === 'roads') {
      if (s.blizzardActive) {
        const alert = document.createElement('div');
        alert.className = 'ledger-row';
        alert.innerHTML = `<span class="badge badge-winter">Winter Blizzard</span> <span class="row-meta">Frozen rivers and snowdrifts stall all Bridge-Building Guild repairs until Spring.</span>`;
        this.ledgerBody.appendChild(alert);
      }
      for (const road of s.roads) {
        const cost = getRoadRepairCost(road.condition);
        const badgeClass =
          road.condition === 'intact'
            ? 'badge-intact'
            : road.condition === 'worn'
              ? 'badge-worn'
              : 'badge-washed';
        const condLabel =
          road.condition === 'intact' ? 'Intact (+15% Tax)' : road.condition === 'worn' ? 'Worn (-15%)' : 'Washed Out (-55%)';
        const canRepair =
          !s.blizzardActive && road.condition !== 'intact' && s.guildDispatchesLeft > 0 && s.treasury >= cost;

        const row = document.createElement('div');
        row.className = `ledger-row ${this.highlightedId === road.id ? 'highlighted' : ''}`;
        row.innerHTML = `
          <div class="row-top">
            <div>
              <span class="row-name">${road.name}</span>
              <div><span class="badge ${badgeClass}">${condLabel}</span></div>
            </div>
            <button class="btn btn-sm ${canRepair ? 'btn-primary' : ''}" ${canRepair ? '' : 'disabled'} type="button">
              ${road.condition === 'intact' ? 'Maintained' : s.blizzardActive ? 'Stalled' : `Repair (${cost} Akçe)`}
            </button>
          </div>
        `;
        const btn = row.querySelector('button')!;
        btn.addEventListener('click', () => {
          const res = this.sim.repairRoad(road.id);
          if (res.ok) {
            this.audio.playRepair();
          }
        });
        this.ledgerBody.appendChild(row);
      }
    } else if (this.activeTab === 'garrisons') {
      for (const g of s.garrisons) {
        const canRotate = !g.rotatedThisSeason && s.treasury >= ROTATION_COST;
        const row = document.createElement('div');
        row.className = `ledger-row ${this.highlightedId === g.id ? 'highlighted' : ''}`;
        row.innerHTML = `
          <div class="row-top">
            <div>
              <span class="row-name">${g.name}</span>
              <div class="row-meta">Sipahi Readiness: <strong>${g.readiness}%</strong> ${g.readiness < 50 ? '(Fatigued — Rotate!)' : ''}</div>
            </div>
            <button class="btn btn-sm ${canRotate ? 'btn-primary' : ''}" ${canRotate ? '' : 'disabled'} type="button">
              ${g.rotatedThisSeason ? 'Freshly Rotated' : `Rotate (${ROTATION_COST} Akçe)`}
            </button>
          </div>
        `;
        const btn = row.querySelector('button')!;
        btn.addEventListener('click', () => {
          const res = this.sim.rotateGarrison(g.id);
          if (res.ok) {
            this.audio.playHorn();
          }
        });
        this.ledgerBody.appendChild(row);
      }
    } else if (this.activeTab === 'granary') {
      const makeRationRow = (
        title: string,
        note: string,
        group: 'peasant' | 'soldier',
        current: RationLevel,
      ) => {
        const row = document.createElement('div');
        row.className = 'ledger-row';
        row.innerHTML = `
          <div class="row-top">
            <div>
              <span class="row-name">${title}</span>
              <div class="row-meta">${note}</div>
            </div>
            <div class="seg-group">
              <button class="seg-btn ${current === 'lean' ? 'active' : ''}" data-rat="lean" type="button">Lean</button>
              <button class="seg-btn ${current === 'standard' ? 'active' : ''}" data-rat="standard" type="button">Standard</button>
              <button class="seg-btn ${current === 'full' ? 'active' : ''}" data-rat="full" type="button">Full</button>
            </div>
          </div>
        `;
        row.querySelectorAll<HTMLButtonElement>('[data-rat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const level = btn.dataset.rat as RationLevel;
            if (this.sim.setRations(group, level)) {
              this.audio.playQuill();
            }
          });
        });
        return row;
      };

      this.ledgerBody.appendChild(
        makeRationRow(
          'Peasant Village Rations',
          'Peasants need Standard or Full rations to stay healthy and plant Spring crops.',
          'peasant',
          s.peasantRations,
        ),
      );
      this.ledgerBody.appendChild(
        makeRationRow(
          'Sipahi Cavalry Rations',
          'Disciplined sipahi accept Lean winter rations out of loyalty to the state.',
          'soldier',
          s.soldierRations,
        ),
      );

      const buyRow = document.createElement('div');
      buyRow.className = 'ledger-row';
      const canBuy = s.treasury >= GRAIN_PURCHASE_COST;
      buyRow.innerHTML = `
        <div class="row-top">
          <div>
            <span class="row-name">Emergency Grain Caravan</span>
            <div class="row-meta">Import +${GRAIN_PURCHASE_AMOUNT} bushels from Anatolian merchants.</div>
          </div>
          <button class="btn btn-sm ${canBuy ? 'btn-gold' : ''}" ${canBuy ? '' : 'disabled'} type="button">
            Buy (${GRAIN_PURCHASE_COST} Akçe)
          </button>
        </div>
      `;
      buyRow.querySelector('button')!.addEventListener('click', () => {
        if (this.sim.buyEmergencyGrain().ok) {
          this.audio.playCoin();
        }
      });
      this.ledgerBody.appendChild(buyRow);
    }
  }
}
