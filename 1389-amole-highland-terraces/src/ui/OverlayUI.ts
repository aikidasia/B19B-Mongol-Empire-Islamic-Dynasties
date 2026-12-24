import {
  ARCHIVE_TIERS,
  CROPS,
  GLOSSARY_TERMS,
  SEASONS,
  TOLL_CONFIG,
  TUTORIAL_STEPS,
  ZONE_INFO,
} from '../data/education';
import type { HighlandAudio } from '../systems/audio';
import type { HighlandSim } from '../systems/simulation';
import type { ConceptWizard, CropType, TollLevel } from '../types';

type SelectedTarget =
  | { type: 'plot'; id: number }
  | { type: 'granary' }
  | { type: 'pass' }
  | { type: 'archive' }
  | null;

type ModalType = 'none' | 'market' | 'granary' | 'ledger' | 'glossary' | 'concept' | 'end';

export class OverlayUI {
  private sim: HighlandSim;
  private audio: HighlandAudio;
  private selected: SelectedTarget = null;
  private activeModal: ModalType = 'none';
  private activeWizard: ConceptWizard | null = null;
  private hudThrottle = 0;

  // Cached DOM references
  private titleOverlay = document.getElementById('title-overlay')!;
  private uiLayer = document.getElementById('ui-layer')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue-game') as HTMLButtonElement;

  private valAmole = document.getElementById('val-amole')!;
  private valGranary = document.getElementById('val-granary')!;
  private statGranary = document.getElementById('stat-granary')!;
  private valStability = document.getElementById('val-stability')!;
  private valSurplus = document.getElementById('val-surplus')!;
  private valYear = document.getElementById('val-year')!;
  private valSeason = document.getElementById('val-season')!;
  private valForecast = document.getElementById('val-forecast')!;
  private valScore = document.getElementById('val-score')!;
  private valReadyCount = document.getElementById('val-ready-count')!;

  private eventBanner = document.getElementById('event-banner')!;
  private inspectorCard = document.getElementById('inspector-card')!;
  private tutorialCard = document.getElementById('tutorial-card')!;

  private btnHarvestAll = document.getElementById('btn-harvest-all') as HTMLButtonElement;
  private btnMarket = document.getElementById('btn-market') as HTMLButtonElement;
  private btnGranary = document.getElementById('btn-granary') as HTMLButtonElement;
  private btnLedger = document.getElementById('btn-ledger') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private modalBackdrop = document.getElementById('modal-backdrop')!;
  private modalTitle = document.getElementById('modal-title')!;
  private modalBody = document.getElementById('modal-body')!;
  private modalFooter = document.getElementById('modal-footer')!;
  private modalClose = document.getElementById('modal-close') as HTMLButtonElement;

  constructor(sim: HighlandSim, audio: HighlandAudio) {
    this.sim = sim;
    this.audio = audio;

    this.bindEvents();
    this.sim.on('stateChanged', () => this.renderAll());
    this.sim.on('tick', () => {
      this.hudThrottle++;
      if (this.hudThrottle % 8 === 0) {
        this.renderHud();
        if (this.selected?.type === 'plot') {
          this.renderInspector();
        }
      }
    });
    this.sim.on('conceptWizard', (wizard: ConceptWizard) => {
      this.openConceptWizard(wizard);
    });
  }

  markSceneReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Start Stewardship';
    if (this.sim.hasSavedRun) {
      this.btnContinue.classList.remove('hidden');
    }
    this.updateMuteButton();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.sim.startNewGame(false);
    });

    this.btnContinue.addEventListener('click', async () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      const ok = await this.sim.continueSavedGame();
      if (!ok) {
        this.sim.startNewGame(false);
      }
    });

    this.btnHarvestAll.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const count = this.sim.harvestAll();
      if (count === 0) this.audio.play('click');
    });

    this.btnMarket.addEventListener('click', () => {
      this.audio.play('click');
      this.openModal('market');
    });

    this.btnGranary.addEventListener('click', () => {
      this.audio.play('click');
      if (this.sim.state.tutorialActive && this.sim.state.tutorialStep === 1) {
        this.sim.advanceTutorial();
      }
      this.openModal('granary');
    });

    this.btnLedger.addEventListener('click', () => {
      this.audio.play('click');
      this.openModal('ledger');
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.play('click');
      this.openModal('glossary');
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.toggleSpeed();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.togglePause();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.updateMuteButton();
    });

    this.modalClose.addEventListener('click', () => {
      this.audio.play('click');
      this.closeModal();
    });

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop && this.activeModal !== 'end') {
        this.closeModal();
      }
    });
  }

  private updateMuteButton(): void {
    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  selectTarget(target: { type: 'plot' | 'granary' | 'pass' | 'archive'; id?: number }): void {
    this.audio.unlockAndStartBgm();
    this.audio.play('click');
    if (target.type === 'plot' && typeof target.id === 'number') {
      this.selected = { type: 'plot', id: target.id };
      this.renderInspector();
    } else if (target.type === 'granary') {
      if (this.sim.state.tutorialActive && this.sim.state.tutorialStep === 1) {
        this.sim.advanceTutorial();
      }
      this.openModal('granary');
    } else if (target.type === 'pass') {
      if (this.sim.state.tutorialActive && this.sim.state.tutorialStep === 2) {
        this.sim.advanceTutorial();
      }
      this.openModal('market');
    } else if (target.type === 'archive') {
      this.selected = { type: 'archive' };
      this.renderInspector();
    }
  }

  private openConceptWizard(wizard: ConceptWizard): void {
    if (this.activeModal === 'end') return;
    this.activeWizard = wizard;
    this.openModal('concept');
  }

  private openModal(type: ModalType): void {
    const wasOpen = this.activeModal !== 'none';
    this.activeModal = type;
    if (!wasOpen) {
      this.sim.setModalPaused(true);
    }
    this.modalBackdrop.classList.remove('hidden');
    this.renderModal();
  }

  closeModal(): void {
    if (this.activeModal === 'none') return;
    if (this.activeModal === 'end') return;
    this.activeModal = 'none';
    this.activeWizard = null;
    this.modalBackdrop.classList.add('hidden');
    this.sim.setModalPaused(false);
    this.renderAll();
  }

  renderAll(): void {
    const s = this.sim.state;

    if (s.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.uiLayer.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.uiLayer.classList.remove('hidden');

    this.renderHud();
    this.renderTutorial();
    this.renderInspector();

    if (s.screen === 'victory' || s.screen === 'gameover') {
      this.activeModal = 'end';
      this.modalBackdrop.classList.remove('hidden');
      this.renderModal();
    } else if (this.activeModal !== 'none') {
      this.renderModal();
    }
  }

  private renderHud(): void {
    const s = this.sim.state;
    const seasonInfo = SEASONS[s.seasonIndex];
    const nextSeason = SEASONS[(s.seasonIndex + 1) % SEASONS.length];

    this.valAmole.textContent = `${Math.floor(s.amole)}`;
    this.valGranary.textContent = `${Math.floor(s.granary)}/${s.granaryCapacity}`;
    const ratio = s.granary / s.granaryCapacity;
    this.statGranary.classList.toggle('warn', ratio < s.reserveRatioTarget);

    this.valStability.textContent = `${Math.round(s.stability)}%`;
    const totalSurplus = s.stockpile.coffee + s.stockpile.teff + s.stockpile.barley;
    this.valSurplus.textContent = `${totalSurplus}`;

    this.valYear.textContent = `Yr ${s.year}/${s.maxYears}`;
    this.valSeason.textContent = seasonInfo.shortName;

    if (s.archiveTier >= 1) {
      this.valForecast.textContent = `Next: ${nextSeason.shortName}`;
    } else {
      this.valForecast.textContent = 'Need Archive Lv.1';
    }

    this.valScore.textContent = `${Math.floor(s.score)}`;

    const readyCount = s.plots.filter((p) => p.ready).length;
    this.valReadyCount.textContent = `${readyCount}`;
    this.btnHarvestAll.disabled = readyCount === 0;

    this.btnSpeed.textContent = `${s.speedMultiplier}x`;
    this.btnPause.textContent = s.paused ? 'Resume' : 'Pause';

    if (s.activeEvent !== 'none' && s.eventLabel) {
      this.eventBanner.textContent = s.eventLabel;
      this.eventBanner.className = `interactive ${s.activeEvent}`;
    } else {
      this.eventBanner.className = 'hidden interactive';
    }
  }

  private renderTutorial(): void {
    const s = this.sim.state;
    if (!s.tutorialActive || s.screen !== 'playing') {
      this.tutorialCard.classList.add('hidden');
      return;
    }

    const step = TUTORIAL_STEPS[s.tutorialStep] || TUTORIAL_STEPS[0];
    this.tutorialCard.classList.remove('hidden');
    const isLast = s.tutorialStep >= TUTORIAL_STEPS.length - 1;

    this.tutorialCard.innerHTML = `
      <div class="tut-step">Steward Guide • Step ${step.index + 1} of ${TUTORIAL_STEPS.length}</div>
      <h4>${step.title}</h4>
      <p>${step.body}</p>
      <div class="tut-footer">
        <button class="btn" id="tut-skip">Skip Guide</button>
        <button class="btn btn-primary" id="tut-next">${isLast ? 'Finish Guide' : 'Next Tip'}</button>
      </div>
    `;

    this.tutorialCard.querySelector('#tut-skip')?.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.skipTutorial();
    });

    this.tutorialCard.querySelector('#tut-next')?.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.advanceTutorial();
    });
  }

  private renderInspector(): void {
    if (!this.selected || this.sim.state.screen !== 'playing') {
      this.inspectorCard.classList.add('hidden');
      return;
    }

    const s = this.sim.state;

    if (this.selected.type === 'plot') {
      const selectedPlotId = this.selected.id;
      const plot = s.plots.find((p) => p.id === selectedPlotId);
      if (!plot) {
        this.inspectorCard.classList.add('hidden');
        return;
      }

      const zone = ZONE_INFO[plot.zone];
      this.inspectorCard.classList.remove('hidden');

      if (plot.crop) {
        const info = CROPS[plot.crop];
        const pct = Math.round(plot.progress * 100);
        this.inspectorCard.innerHTML = `
          <h3>${plot.name} <button class="btn" id="insp-close" style="min-height:32px;padding:4px 9px;">✕</button></h3>
          <div class="inspector-meta"><strong>${zone.name}</strong> (${zone.altitude}) • Growing ${info.name}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="margin-top:8px;font-size:13px;color:var(--ink-muted);">
            ${plot.ready ? 'Ready for harvest!' : `Growth: ${pct}%${plot.waterStress ? ' (Slowed by Kiremt flood)' : ''}`}
          </div>
          ${plot.ready ? `<button class="btn btn-primary" id="insp-harvest" style="margin-top:10px;width:100%;">Harvest ${info.name}</button>` : ''}
        `;

        this.inspectorCard.querySelector('#insp-close')?.addEventListener('click', () => {
          this.selected = null;
          this.inspectorCard.classList.add('hidden');
        });
        this.inspectorCard.querySelector('#insp-harvest')?.addEventListener('click', () => {
          this.sim.harvestPlot(plot.id);
        });
      } else {
        const cropOrder: CropType[] = ['coffee', 'teff', 'barley'];
        const buttonsHtml = cropOrder
          .map((c) => {
            const info = CROPS[c];
            const isIdeal = info.idealZone === plot.zone;
            const affordable = s.amole >= info.seedCost;
            return `
              <button class="crop-choice ${isIdeal ? 'ideal' : ''}" data-plant="${c}" ${affordable ? '' : 'disabled'}>
                <div>
                  <div class="crop-name">${info.name} ${isIdeal ? '<span class="badge">Ideal +40%</span>' : ''}</div>
                  <div class="crop-desc">${info.granaryValue > 0 ? `+${info.granaryValue} Granary • ` : ''}Sells ~${this.sim.getCropMarketPrice(c)} Amole</div>
                </div>
                <strong>${info.seedCost} Amole</strong>
              </button>
            `;
          })
          .join('');

        this.inspectorCard.innerHTML = `
          <h3>${plot.name} <button class="btn" id="insp-close" style="min-height:32px;padding:4px 9px;">✕</button></h3>
          <div class="inspector-meta"><strong>${zone.name}</strong> (${zone.altitude}) — ${zone.climate}</div>
          <div class="inspector-actions">${buttonsHtml}</div>
        `;

        this.inspectorCard.querySelector('#insp-close')?.addEventListener('click', () => {
          this.selected = null;
          this.inspectorCard.classList.add('hidden');
        });
        this.inspectorCard.querySelectorAll('[data-plant]').forEach((el) => {
          el.addEventListener('click', () => {
            const crop = el.getAttribute('data-plant') as CropType;
            this.sim.plantPlot(plot.id, crop);
          });
        });
      }
      return;
    }

    if (this.selected.type === 'archive') {
      const current = ARCHIVE_TIERS[s.archiveTier];
      const next = ARCHIVE_TIERS[s.archiveTier + 1];
      this.inspectorCard.classList.remove('hidden');

      this.inspectorCard.innerHTML = `
        <h3>Rock-Hewn Archive <button class="btn" id="insp-close" style="min-height:32px;padding:4px 9px;">✕</button></h3>
        <div class="inspector-meta">
          <strong>Tier ${s.archiveTier}/3: ${current.name}</strong><br/>
          ${current.benefit}
        </div>
        ${
          next
            ? `<div class="vocab-callout" style="margin-bottom:10px;">
                 <strong>Next Upgrade: ${next.name} (${next.cost} Amole)</strong><br/>
                 ${next.benefit}
               </div>
               <button class="btn btn-primary" id="insp-upgrade" style="width:100%;" ${s.amole >= next.cost ? '' : 'disabled'}>
                 Preserve Manuscripts (${next.cost} Amole)
               </button>`
            : `<div class="vocab-callout">All Royal Highland Almanac manuscripts are preserved!</div>`
        }
      `;

      this.inspectorCard.querySelector('#insp-close')?.addEventListener('click', () => {
        this.selected = null;
        this.inspectorCard.classList.add('hidden');
      });
      this.inspectorCard.querySelector('#insp-upgrade')?.addEventListener('click', () => {
        this.sim.upgradeArchive();
      });
    }
  }

  private renderModal(): void {
    const s = this.sim.state;
    this.modalClose.classList.toggle('hidden', this.activeModal === 'end');

    if (this.activeModal === 'concept' && this.activeWizard) {
      const w = this.activeWizard;
      this.modalTitle.textContent = w.title;
      this.modalBody.innerHTML = `
        <div class="title-eyebrow" style="margin-bottom:8px;">${w.eyebrow}</div>
        <p style="margin-top:0;">${w.body}</p>
        <div class="vocab-callout">
          <strong>Key Term — ${w.vocabTerm}:</strong> ${w.vocabDef}
        </div>
        <p style="margin-top:12px;font-size:13.5px;color:var(--ink-muted);"><em>${w.realWorldTip}</em></p>
      `;
      this.modalFooter.innerHTML = `<button class="btn btn-primary" id="wiz-ok">Got It — Continue</button>`;
      this.modalFooter.querySelector('#wiz-ok')?.addEventListener('click', () => {
        this.audio.play('click');
        this.closeModal();
      });
      return;
    }

    if (this.activeModal === 'market') {
      const nextSeason = SEASONS[(s.seasonIndex + 1) % SEASONS.length];
      const tollBtns = (['low', 'fair', 'high'] as TollLevel[])
        .map((lvl) => {
          const cfg = TOLL_CONFIG[lvl];
          const active = s.tollLevel === lvl;
          return `
            <button class="btn ${active ? 'btn-primary' : ''}" data-toll="${lvl}" style="flex:1;flex-direction:column;height:auto;padding:8px;">
              <span>${cfg.label}</span>
              <span style="font-size:11px;font-weight:400;opacity:0.9;">${lvl === 'low' ? 'More caravans' : lvl === 'fair' ? 'Balanced' : 'Fewer caravans'}</span>
            </button>
          `;
        })
        .join('');

      const cropRows = (['coffee', 'teff', 'barley'] as CropType[])
        .map((c) => {
          const info = CROPS[c];
          const qty = s.stockpile[c];
          const price = this.sim.getCropMarketPrice(c);
          const nextPrice = Math.round(info.basePrice * nextSeason.priceMultiplier[c]);
          const trendHtml =
            s.archiveTier >= 2
              ? `<span style="font-size:12px;color:var(--emerald-dark);">Next season: ~${nextPrice} Amole</span>`
              : `<span style="font-size:12px;color:var(--ink-muted);">Archive Lv.2 unlocks trend</span>`;
          return `
            <div class="glossary-item" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div>
                <strong>${info.name} (Stock: ${qty})</strong>
                <div>Current Price: <strong>${price} Amole</strong> ${s.activeEvent === 'jubilee' ? '<span class="badge">Jubilee +50%</span>' : ''}</div>
                ${trendHtml}
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-gold" data-sell="${c}" data-qty="1" ${qty >= 1 ? '' : 'disabled'}>Sell 1</button>
                <button class="btn btn-primary" data-sell="${c}" data-qty="${qty}" ${qty >= 1 ? '' : 'disabled'}>Sell All</button>
              </div>
            </div>
          `;
        })
        .join('');

      this.modalTitle.textContent = 'Caravan Trade & Pass Tolls';
      this.modalBody.innerHTML = `
        ${
          s.passBlocked
            ? `<div class="vocab-callout" style="border-left-color:var(--crimson);background:#fde8e4;margin-bottom:12px;">
                 <strong>Pass Rockslide Active!</strong> Caravans are slowed by 55%.
                 <div style="margin-top:8px;">
                   <button class="btn btn-danger" id="btn-clear-pass" ${s.amole >= 15 ? '' : 'disabled'}>Clear Pass (15 Amole)</button>
                 </div>
               </div>`
            : ''
        }
        <h3 style="font-family:var(--font-display);margin:0 0 6px 0;">Stone-Arch Pass Toll Rate</h3>
        <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">${tollBtns}</div>
        <h3 style="font-family:var(--font-display);margin:0 0 8px 0;">Sell Surplus Crops for Amole</h3>
        ${cropRows}
      `;
      this.modalFooter.innerHTML = `<button class="btn" id="m-done">Done</button>`;

      this.modalBody.querySelector('#btn-clear-pass')?.addEventListener('click', () => {
        this.sim.clearPassDisruption();
      });
      this.modalBody.querySelectorAll('[data-toll]').forEach((el) => {
        el.addEventListener('click', () => {
          this.sim.setTollLevel(el.getAttribute('data-toll') as TollLevel);
        });
      });
      this.modalBody.querySelectorAll('[data-sell]').forEach((el) => {
        el.addEventListener('click', () => {
          const crop = el.getAttribute('data-sell') as CropType;
          const qty = Number(el.getAttribute('data-qty') || 1);
          this.sim.sellCrop(crop, qty);
        });
      });
      this.modalFooter.querySelector('#m-done')?.addEventListener('click', () => this.closeModal());
      return;
    }

    if (this.activeModal === 'granary') {
      const pct = Math.round((s.granary / s.granaryCapacity) * 100);
      const isLow = pct < Math.round(s.reserveRatioTarget * 100);

      this.modalTitle.textContent = 'Granary Reserve Planner';
      this.modalBody.innerHTML = `
        <p style="margin-top:0;">
          Keep your <strong>Reserve Ratio</strong> at or above <strong>30%</strong> to protect highland families during monsoons and caravan delays.
        </p>
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-weight:700;">
            <span>Current Grain Reserve: ${Math.floor(s.granary)} / ${s.granaryCapacity}</span>
            <span style="color:${isLow ? 'var(--crimson)' : 'var(--emerald-dark)'}">${pct}% (${isLow ? 'Below Safe Ratio!' : 'Healthy'})</span>
          </div>
          <div class="progress-bar"><div class="progress-fill ${isLow ? 'warn' : ''}" style="width:${pct}%"></div></div>
        </div>

        <div class="glossary-item">
          <strong>Store Harvested Grain</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <button class="btn btn-primary" id="gr-store-teff" ${s.stockpile.teff > 0 && s.granary < s.granaryCapacity ? '' : 'disabled'}>
              Store 1 Teff (+18 Food) • Have ${s.stockpile.teff}
            </button>
            <button class="btn btn-primary" id="gr-store-barley" ${s.stockpile.barley > 0 && s.granary < s.granaryCapacity ? '' : 'disabled'}>
              Store 1 Barley (+16 Food) • Have ${s.stockpile.barley}
            </button>
          </div>
        </div>

        <div class="glossary-item">
          <strong>Emergency Workflows</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <button class="btn btn-gold" id="gr-buy-relief" ${s.amole >= 18 && s.granary < s.granaryCapacity ? '' : 'disabled'}>
              Buy Relief Grain (+28 Food for 18 Amole)
            </button>
            <button class="btn" id="gr-distribute" ${s.granary >= 15 ? '' : 'disabled'}>
              Distribute Emergency Rations (-15 Food, +14% Stability)
            </button>
          </div>
        </div>
      `;
      this.modalFooter.innerHTML = `<button class="btn" id="m-done">Done</button>`;

      this.modalBody.querySelector('#gr-store-teff')?.addEventListener('click', () => {
        this.sim.storeGrainInGranary('teff');
      });
      this.modalBody.querySelector('#gr-store-barley')?.addEventListener('click', () => {
        this.sim.storeGrainInGranary('barley');
      });
      this.modalBody.querySelector('#gr-buy-relief')?.addEventListener('click', () => {
        this.sim.buyEmergencyGrain();
      });
      this.modalBody.querySelector('#gr-distribute')?.addEventListener('click', () => {
        this.sim.distributeEmergencyRations();
      });
      this.modalFooter.querySelector('#m-done')?.addEventListener('click', () => this.closeModal());
      return;
    }

    if (this.activeModal === 'ledger') {
      const net = s.totalIncome - s.totalExpense;
      const rows = s.ledger
        .slice(0, 14)
        .map(
          (e) => `
          <tr>
            <td>Yr ${e.year} ${e.season.toUpperCase()}</td>
            <td>${e.label}</td>
            <td class="${e.amount >= 0 ? 'ledger-pos' : 'ledger-neg'}">${e.amount >= 0 ? '+' : ''}${e.amount} Amole</td>
          </tr>
        `,
        )
        .join('');

      this.modalTitle.textContent = 'Provincial Amole Ledger';
      this.modalBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">
          <div class="glossary-item" style="margin:0;text-align:center;">
            <div style="font-size:12px;color:var(--ink-muted);">Total Income</div>
            <div class="ledger-pos" style="font-size:18px;">+${s.totalIncome}</div>
          </div>
          <div class="glossary-item" style="margin:0;text-align:center;">
            <div style="font-size:12px;color:var(--ink-muted);">Total Expenses</div>
            <div class="ledger-neg" style="font-size:18px;">-${s.totalExpense}</div>
          </div>
          <div class="glossary-item" style="margin:0;text-align:center;">
            <div style="font-size:12px;color:var(--ink-muted);">Net Treasury</div>
            <div style="font-size:18px;font-weight:700;">${net} Amole</div>
          </div>
        </div>
        <table class="ledger-table">
          <thead><tr><th>Date</th><th>Transaction</th><th>Amole</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      this.modalFooter.innerHTML = `<button class="btn" id="m-done">Done</button>`;
      this.modalFooter.querySelector('#m-done')?.addEventListener('click', () => this.closeModal());
      return;
    }

    if (this.activeModal === 'glossary') {
      const items = GLOSSARY_TERMS.map(
        (g) => `
        <div class="glossary-item">
          <strong>${g.term}</strong>
          <div>${g.plainDefinition}</div>
          <div class="real-world"><em>Real-world connection:</em> ${g.realWorldLink}</div>
        </div>
      `,
      ).join('');

      this.modalTitle.textContent = 'Highland Steward Glossary (K–12 Guide)';
      this.modalBody.innerHTML = items;
      this.modalFooter.innerHTML = `<button class="btn btn-primary" id="m-done">Close Glossary</button>`;
      this.modalFooter.querySelector('#m-done')?.addEventListener('click', () => this.closeModal());
      return;
    }

    if (this.activeModal === 'end') {
      const won = s.screen === 'victory';
      const seal = s.score >= 1200 ? 'Gold Royal Seal' : s.score >= 750 ? 'Silver Steward Seal' : 'Bronze Highland Seal';
      this.modalTitle.textContent = won ? 'Highland Province Thrived!' : 'Granary Depleted — Recovery Needed';
      this.modalBody.innerHTML = won
        ? `
          <div class="title-eyebrow" style="margin-bottom:8px;">3 Years Completed • ${seal}</div>
          <p>Congratulations, Steward! You guided your Ethiopian highland province across three full years of monsoons, harvests, and caravan trade.</p>
          <div class="vocab-callout">
            <strong>Final Score:</strong> ${Math.floor(s.score)} (Best: ${Math.floor(this.sim.highScore)})<br/>
            <strong>Amole Treasury:</strong> ${Math.floor(s.amole)} • <strong>Archive Tier:</strong> ${s.archiveTier}/3 • <strong>Caravans Hosted:</strong> ${s.caravansPassed}
          </div>
        `
        : `
          <div class="title-eyebrow" style="margin-bottom:8px;color:var(--crimson);">Famine Crisis</div>
          <p>Your Granary ran empty and families faced a food shortage. Real highland stewards prevent this by planting hardy <strong>Teff</strong> and <strong>Barley</strong> on Mid-Terraces and High Plateaus, keeping the <strong>Reserve Ratio</strong> above 30%, and buying emergency grain with amole.</p>
          <div class="vocab-callout">
            <strong>Progress Reached:</strong> Year ${s.year}, ${SEASONS[s.seasonIndex].name} • <strong>Score:</strong> ${Math.floor(s.score)}
          </div>
        `;
      this.modalFooter.innerHTML = `<button class="btn btn-primary" id="end-restart">Play New Province</button>`;
      this.modalFooter.querySelector('#end-restart')?.addEventListener('click', () => {
        this.audio.play('click');
        this.activeModal = 'none';
        this.modalBackdrop.classList.add('hidden');
        this.sim.startNewGame(true);
      });
    }
  }
}
