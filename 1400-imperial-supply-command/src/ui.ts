import { ERAS, SEASON_INFO, TREATY_CONFIG, TUTORIAL_STEPS, VOCABULARY } from './data';
import type { SoundEngine } from './audio';
import type { ImperialSimulation } from './simulation';
import type { PanelId, SavedRecords, TreatyType } from './types';

export class CommandDeskUI {
  private sim: ImperialSimulation;
  private sound: SoundEngine;
  private onRecordsSave: () => void;
  private toastTimer: number | null = null;

  constructor(sim: ImperialSimulation, sound: SoundEngine, onRecordsSave: () => void) {
    this.sim = sim;
    this.sound = sound;
    this.onRecordsSave = onRecordsSave;
    this.bindEvents();
    this.buildGlossaryList();
    this.populateShipmentSelectors();
  }

  private el<T extends HTMLElement>(id: string): T {
    const node = document.getElementById(id);
    if (!node) throw new Error(`Missing element #${id}`);
    return node as T;
  }

  private bindEvents(): void {
    // Title screen start buttons
    this.el('btn-start-game').addEventListener('click', () => {
      this.sound.initOnGesture();
      this.sound.playWaxSeal();
      this.sim.startNewCampaign(true);
      this.renderAll();
    });

    this.el('btn-start-skip-tut').addEventListener('click', () => {
      this.sound.initOnGesture();
      this.sound.playWaxSeal();
      this.sim.startNewCampaign(false);
      this.renderAll();
    });

    // Panel tabs
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = btn.dataset.panel as PanelId;
        if (!panel) return;
        this.switchPanel(panel);
      });
    });

    // Advance Season
    this.el('btn-advance-season').addEventListener('click', () => {
      this.handleAdvanceSeason();
    });

    // Mute toggle
    this.el('btn-mute').addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.el('btn-mute').textContent = muted ? '🔇' : '🔊';
    });

    // Glossary modal
    this.el('btn-glossary').addEventListener('click', () => {
      this.sound.playTabSwitch();
      this.el('glossary-modal').classList.remove('hidden');
    });
    this.el('btn-glossary-close').addEventListener('click', () => {
      this.sound.playTabSwitch();
      this.el('glossary-modal').classList.add('hidden');
    });

    // Tutorial wizard buttons
    this.el('btn-tut-skip').addEventListener('click', () => {
      this.sound.playTabSwitch();
      this.sim.state.tutorialActive = false;
      this.renderTutorial();
    });
    this.el('btn-tut-next').addEventListener('click', () => {
      this.sound.playTabSwitch();
      if (this.sim.state.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.sim.state.tutorialStep += 1;
        const step = TUTORIAL_STEPS[this.sim.state.tutorialStep];
        this.sim.switchPanel(step.targetPanel);
      } else {
        this.sim.state.tutorialActive = false;
        this.sim.switchPanel('map');
      }
      this.renderAll();
    });

    // Concept popup dismiss
    this.el('btn-concept-ok').addEventListener('click', () => {
      this.sound.playTabSwitch();
      this.sim.state.pendingPopups.shift();
      this.renderConceptModal();
    });

    // Play again
    this.el('btn-play-again').addEventListener('click', () => {
      this.sound.playWaxSeal();
      this.sim.startNewCampaign(false);
      this.el('gameover-modal').classList.add('hidden');
      this.renderAll();
    });

    // Shipment controls
    const shipFrom = this.el<HTMLSelectElement>('ship-from');
    const shipTo = this.el<HTMLSelectElement>('ship-to');
    const shipAmt = this.el<HTMLSelectElement>('ship-amount');
    const updatePreview = () => this.renderDispatchPreview();
    shipFrom.addEventListener('change', updatePreview);
    shipTo.addEventListener('change', updatePreview);
    shipAmt.addEventListener('change', updatePreview);

    this.el('btn-send-shipment').addEventListener('click', () => {
      const res = this.sim.sendGrainShipment(shipFrom.value, shipTo.value, Number(shipAmt.value));
      if (res.ok) {
        this.sound.playGrainPour();
      } else {
        this.sound.playError();
      }
      this.showToast(res.message);
      this.renderAll();
    });

    // Global vocabulary term click handler (event delegation)
    document.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null;
      const vocabBtn = target?.closest<HTMLElement>('.vocab-term');
      if (vocabBtn && vocabBtn.dataset.term) {
        ev.stopPropagation();
        this.openVocabPopover(vocabBtn.dataset.term, vocabBtn);
        return;
      }
      const popover = this.el('vocab-popover');
      if (!popover.classList.contains('hidden') && !popover.contains(target)) {
        popover.classList.add('hidden');
      }
    });

    this.el('vocab-pop-close').addEventListener('click', () => {
      this.el('vocab-popover').classList.add('hidden');
    });
  }

  switchPanel(panel: PanelId): void {
    this.sound.playTabSwitch();
    this.sim.switchPanel(panel);
    this.renderPanels();
    this.renderAll();
  }

  handleAdvanceSeason(): void {
    if (this.sim.state.screen !== 'playing') return;
    if (this.sim.state.tutorialActive) {
      this.sim.state.tutorialActive = false;
    }
    const result = this.sim.advanceSeason();
    if (result.gameEnded) {
      this.sound.playEraHorn();
      this.onRecordsSave();
    } else if (result.eraChanged) {
      this.sound.playEraHorn();
    } else if (this.sim.state.season !== 'dry') {
      this.sound.playWeatherAlert();
    } else {
      this.sound.playWaxSeal();
    }
    this.showToast(this.sim.state.lastTurnSummary);
    this.renderAll();
  }

  showBestRecord(records: SavedRecords): void {
    const node = this.el('best-record');
    if (records.bestScore > 0) {
      node.textContent = `Best Score: ${records.bestScore} • Victories: ${records.victories} • Peak Cohesion: ${records.bestCohesion}%`;
      node.classList.remove('hidden');
    }
  }

  showToast(msg: string): void {
    const bar = this.el('toast-bar');
    bar.textContent = msg;
    bar.classList.remove('hidden');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      bar.classList.add('hidden');
    }, 3400);
  }

  private openVocabPopover(termKey: string, anchor: HTMLElement): void {
    const entry = VOCABULARY[termKey];
    if (!entry) return;
    this.sound.playTabSwitch();
    this.el('vocab-pop-term').textContent = entry.term;
    this.el('vocab-pop-def').textContent = entry.definition;
    this.el('vocab-pop-example').textContent = entry.example;

    const pop = this.el('vocab-popover');
    pop.classList.remove('hidden');
    const rect = anchor.getBoundingClientRect();
    const popW = 290;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    const top = rect.bottom + 8 + 130 > window.innerHeight ? Math.max(12, rect.top - 135) : rect.bottom + 8;
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  private buildGlossaryList(): void {
    const list = this.el('glossary-list');
    list.innerHTML = Object.values(VOCABULARY)
      .map(
        (v) => `
      <div class="glossary-item">
        <strong>${v.term}:</strong> ${v.definition}
        <div style="font-size:12.5px;color:#5c4632;margin-top:3px;"><em>${v.example}</em></div>
      </div>`
      )
      .join('');
  }

  private populateShipmentSelectors(): void {
    const fromSel = this.el<HTMLSelectElement>('ship-from');
    const toSel = this.el<HTMLSelectElement>('ship-to');
    const opts = this.sim.state.regions.map((r) => `<option value="${r.id}">${r.name}</option>`).join('');
    fromSel.innerHTML = opts;
    toSel.innerHTML = opts;
    fromSel.value = 'delta';
    toSel.value = 'highpass';
  }

  renderAll(): void {
    const st = this.sim.state;
    const isPlaying = st.screen === 'playing';

    this.el('title-overlay').classList.toggle('hidden', st.screen !== 'title');
    this.el('top-bar').classList.toggle('hidden', st.screen === 'title');
    this.el('panel-tabs').classList.toggle('hidden', st.screen === 'title');
    this.el('map-weather-banner').classList.toggle('hidden', !isPlaying);
    this.el('map-legend').classList.toggle('hidden', !isPlaying);
    this.el('map-inspector').classList.toggle('hidden', !isPlaying);

    if (st.screen === 'title') return;

    this.renderTopBar();
    this.renderPanels();
    this.renderInspector();
    this.renderLedger();
    this.renderDiplomacy();
    this.renderTutorial();
    this.renderConceptModal();
    this.renderGameOverModal();
  }

  private renderTopBar(): void {
    const st = this.sim.state;
    const era = this.sim.getCurrentEra();
    const season = SEASON_INFO[st.season];

    this.el('era-subtitle').textContent = era.name;
    this.el('val-cohesion').textContent = `${st.cohesion}%`;
    this.el('val-gold').textContent = `${st.gold}g`;
    this.el('val-grain').textContent = `${this.sim.getTotalGrain()}`;
    this.el('val-turn').textContent = `Turn ${st.turn}/${st.maxTurns}`;
    this.el('val-season').textContent = `${season.icon} ${season.name}`;

    const cohPill = this.el('stat-cohesion');
    cohPill.classList.remove('good', 'warn', 'crit');
    cohPill.classList.add(st.cohesion >= 65 ? 'good' : st.cohesion >= 35 ? 'warn' : 'crit');

    // Weather banner on Map
    this.el('weather-icon').textContent = season.icon;
    this.el('weather-title').textContent = `${season.name} (Era ${era.roman})`;
    this.el('weather-desc').textContent = season.desc;

    // Five Eras Track
    const track = this.el('era-track');
    track.innerHTML = ERAS.map((e) => {
      const cls = e.index < st.era ? 'done' : e.index === st.era ? 'current' : '';
      return `<div class="era-pip ${cls}" role="listitem" title="${e.name}">Era ${e.roman}</div>`;
    }).join('');

    // Alert badges on tabs
    const hasBottleneck = st.routes.some((r) => r.status === 'crit');
    const hasHungry = st.regions.some((r) => r.grain < 24);
    const hasUntreated = st.factions.some((f) => !f.activeTreaty && f.trust < 55);
    this.el('badge-map').classList.toggle('hidden', !hasBottleneck);
    this.el('badge-ledger').classList.toggle('hidden', !hasHungry);
    this.el('badge-diplomacy').classList.toggle('hidden', !hasUntreated);

    // Advance button text on final turn
    const advBtn = this.el('btn-advance-season');
    advBtn.innerHTML =
      st.turn >= st.maxTurns
        ? '<span class="wax-dot"></span><span>Complete Era V →</span>'
        : '<span class="wax-dot"></span><span>Advance Season →</span>';
  }

  private renderPanels(): void {
    const active = this.sim.state.activePanel;
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      const match = btn.dataset.panel === active;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    (['map', 'ledger', 'diplomacy'] as PanelId[]).forEach((pid) => {
      this.el(`panel-${pid}`).classList.toggle('active', pid === active);
    });
  }

  renderInspector(): void {
    const box = this.el('inspector-content');
    const st = this.sim.state;

    if (st.selectedRouteId) {
      const route = this.sim.getRoute(st.selectedRouteId);
      if (route) {
        const fromR = this.sim.getRegion(route.from);
        const toR = this.sim.getRegion(route.to);
        const upgradeCost = route.upgradeLevel === 0 ? 60 : 90;
        const canUpgrade = route.upgradeLevel < 2;
        const statusText =
          route.status === 'crit'
            ? 'Bottleneck (High Attrition)'
            : route.status === 'warn'
              ? 'Strained Corridor'
              : 'Healthy Flow';
        const statusCls = route.status === 'crit' ? 'status-crit' : route.status === 'warn' ? 'status-warn' : 'status-ok';

        box.innerHTML = `
          <span class="inspector-tag">${route.terrain} Supply Route</span>
          <h3>${route.name}</h3>
          <p class="inspector-desc">Connects <strong>${fromR?.name}</strong> and <strong>${toR?.name}</strong>.</p>
          <div class="inspector-grid">
            <div class="metric-box">
              <span class="m-label"><button class="vocab-term" data-term="throughput" type="button">Throughput</button></span>
              <span class="m-val">${route.currentLoad} / ${route.effectiveCapacity}</span>
            </div>
            <div class="metric-box">
              <span class="m-label"><button class="vocab-term" data-term="attrition" type="button">Attrition</button></span>
              <span class="m-val">${Math.round(route.attritionRate * 100)}%</span>
            </div>
            <div class="metric-box">
              <span class="m-label">Road Tier</span>
              <span class="m-val">Tier ${route.upgradeLevel} / 2</span>
            </div>
            <div class="metric-box">
              <span class="m-label">Flow Status</span>
              <span class="status-pill ${statusCls}">${statusText}</span>
            </div>
          </div>
          <div class="inspector-actions">
            <button id="btn-insp-upgrade-route" class="brass-btn" type="button" ${!canUpgrade || st.gold < upgradeCost ? 'disabled' : ''}>
              ${canUpgrade ? `Upgrade Route (${upgradeCost}g)` : 'Max Engineering Reached'}
            </button>
          </div>
          <div class="inspector-tip">
            <strong>Terrain Tip:</strong> ${
              route.terrain === 'mountain'
                ? 'Mountain passes lose 45% capacity in Winter Freeze unless reinforced.'
                : route.terrain === 'river'
                  ? 'Stone bridges prevent Monsoon Floods from slowing river barges.'
                  : route.terrain === 'coastal'
                    ? 'Coastal sea-lanes stay reliable in winter and boost trade tariffs.'
                    : 'Paved plains highways carry heavy convoys at zero attrition.'
            }
          </div>
        `;

        const upBtn = document.getElementById('btn-insp-upgrade-route');
        upBtn?.addEventListener('click', () => {
          const res = this.sim.upgradeRoute(route.id);
          if (res.ok) this.sound.playCoinClink();
          else this.sound.playError();
          this.showToast(res.message);
          this.renderAll();
        });
        return;
      }
    }

    const region = this.sim.getRegion(st.selectedRegionId ?? 'valeria') ?? st.regions[0];
    const delta = this.sim.getRegionSeasonDelta(region);
    const granaryCost = 55 + region.granaryLevel * 30;
    const canGranary = region.granaryLevel < 3;

    box.innerHTML = `
      <span class="inspector-tag">${region.title} • ${region.terrain}</span>
      <h3>${region.name}</h3>
      <p class="inspector-desc">${region.description}</p>
      <div class="inspector-grid">
        <div class="metric-box">
          <span class="m-label"><button class="vocab-term" data-term="granary" type="button">Grain Stock</button></span>
          <span class="m-val">${Math.round(region.grain)} / ${region.maxGrain}</span>
        </div>
        <div class="metric-box">
          <span class="m-label">Season Net</span>
          <span class="m-val" style="color:${delta.net < 0 ? '#a82824' : '#266442'}">${delta.net >= 0 ? '+' : ''}${delta.net}</span>
        </div>
        <div class="metric-box">
          <span class="m-label">Gold / <button class="vocab-term" data-term="upkeep" type="button">Upkeep</button></span>
          <span class="m-val">+${region.goldIncome}g / -${region.upkeep}g</span>
        </div>
        <div class="metric-box">
          <span class="m-label">Stability</span>
          <span class="m-val">${Math.round(region.stability)}%</span>
        </div>
      </div>
      <div class="inspector-actions">
        <button id="btn-insp-granary" class="brass-btn" type="button" ${!canGranary || st.gold < granaryCost ? 'disabled' : ''}>
          ${canGranary ? `Expand Granary (${granaryCost}g)` : 'Grand Granary Complete'}
        </button>
        <button id="btn-insp-goto-ledger" class="ghost-btn small-btn" type="button">
          Send Grain Shipment →
        </button>
      </div>
      <div class="inspector-tip">
        <strong>Logistics Note:</strong> Tap any dashed route line on the map to inspect its <button class="vocab-term" data-term="bottleneck" type="button">bottleneck</button> load and upgrade roads or bridges.
      </div>
    `;

    document.getElementById('btn-insp-granary')?.addEventListener('click', () => {
      const res = this.sim.upgradeGranary(region.id);
      if (res.ok) this.sound.playCoinClink();
      else this.sound.playError();
      this.showToast(res.message);
      this.renderAll();
    });

    document.getElementById('btn-insp-goto-ledger')?.addEventListener('click', () => {
      const toSel = this.el<HTMLSelectElement>('ship-to');
      if (region.id !== 'delta') {
        this.el<HTMLSelectElement>('ship-from').value = 'delta';
        toSel.value = region.id;
      }
      this.switchPanel('ledger');
    });
  }

  private renderLedger(): void {
    const era = this.sim.getCurrentEra();
    const netGold = this.sim.getProjectedNetGold();
    const totalGrain = this.sim.getTotalGrain();

    this.el('ledger-summary-pills').innerHTML = `
      <span class="summary-chip">Net Treasury: ${netGold >= 0 ? '+' : ''}${netGold}g / season</span>
      <span class="summary-chip">Empire Reserves: ${totalGrain} Grain</span>
    `;

    this.el('real-world-box').innerHTML = `
      <strong>🌍 ${era.realWorldTitle}:</strong> ${era.realWorldText}
    `;

    this.renderDispatchPreview();

    const tbody = this.el('ledger-tbody');
    tbody.innerHTML = this.sim.state.regions
      .map((r) => {
        const d = this.sim.getRegionSeasonDelta(r);
        const statusCls = r.grain < 24 ? 'status-crit' : d.net < 0 ? 'status-warn' : 'status-ok';
        const statusLabel = r.grain < 24 ? 'Low Reserves' : d.net < 0 ? 'Deficit' : 'Surplus';
        const cost = 55 + r.granaryLevel * 30;
        const canUp = r.granaryLevel < 3;
        return `
          <tr>
            <td><strong>${r.name}</strong><div style="font-size:12px;color:#6f5841;">${r.title}</div></td>
            <td><strong>${Math.round(r.grain)}</strong> / ${r.maxGrain}</td>
            <td style="color:${d.net < 0 ? '#a82824' : '#266442'};font-weight:700;">${d.net >= 0 ? '+' : ''}${d.net} (${d.prod} - ${d.demand})</td>
            <td>+${r.goldIncome}g / -${r.upkeep}g</td>
            <td><span class="status-pill ${statusCls}">${statusLabel}</span></td>
            <td>
              <button class="brass-btn small-btn ledger-up-btn" data-region="${r.id}" type="button" ${!canUp || this.sim.state.gold < cost ? 'disabled' : ''}>
                ${canUp ? `Granary T${r.granaryLevel + 1} (${cost}g)` : 'Max Tier'}
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll<HTMLButtonElement>('.ledger-up-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.region;
        if (!id) return;
        const res = this.sim.upgradeGranary(id);
        if (res.ok) this.sound.playCoinClink();
        else this.sound.playError();
        this.showToast(res.message);
        this.renderAll();
      });
    });
  }

  private renderDispatchPreview(): void {
    const fromId = this.el<HTMLSelectElement>('ship-from').value;
    const toId = this.el<HTMLSelectElement>('ship-to').value;
    const amt = Number(this.el<HTMLSelectElement>('ship-amount').value);
    const preview = this.el('dispatch-preview');
    if (fromId === toId) {
      preview.textContent = 'Select two different provinces to preview convoy delivery.';
      return;
    }
    const est = this.sim.estimateShipment(fromId, toId, amt);
    preview.innerHTML = `Route: <strong>${est.routeName}</strong> • Cost: <strong>${est.costGold}g</strong> • Expected Arrival: <strong>${est.delivered} grain</strong> (${est.attritionLost} lost to attrition).`;
  }

  private renderDiplomacy(): void {
    const st = this.sim.state;
    const activeCount = st.factions.filter((f) => f.activeTreaty !== null).length;
    this.el('diplomacy-summary').innerHTML = `
      <span class="summary-chip">Active Treaties: ${activeCount} / ${st.factions.length}</span>
      <span class="summary-chip">Treasury: ${st.gold}g</span>
    `;

    const grid = this.el('faction-grid');
    grid.innerHTML = st.factions
      .map((f) => {
        const borderR = this.sim.getRegion(f.borderRegionId);
        const activeHtml = f.activeTreaty
          ? `<div class="treaty-active-banner">
               <div><strong>Active: ${TREATY_CONFIG[f.activeTreaty.type].name}</strong> (${f.activeTreaty.turnsRemaining} seasons left)</div>
               <button class="ghost-btn small-btn cancel-treaty-btn" data-faction="${f.id}" type="button">End</button>
             </div>`
          : `<div style="font-size:13px;color:#8e2323;font-weight:700;">No Active Treaty — border trust fades each season.</div>`;

        const optionsHtml = (Object.keys(TREATY_CONFIG) as TreatyType[])
          .map((tKey) => {
            const cfg = TREATY_CONFIG[tKey];
            const costLabel = cfg.costGold > 0 ? `${cfg.costGold}g` : `${cfg.costGrain} grain`;
            const disabled = f.activeTreaty?.type === tKey || st.gold < cfg.costGold;
            return `
              <button class="treaty-btn sign-treaty-btn" data-faction="${f.id}" data-type="${tKey}" type="button" ${disabled ? 'disabled' : ''}>
                <strong>${cfg.name} (${costLabel})</strong>
                <span>${cfg.shortEffect}</span>
              </button>
            `;
          })
          .join('');

        return `
          <article class="faction-card">
            <div class="faction-head">
              <div>
                <h3 class="faction-name">${f.name}</h3>
                <div class="faction-region">Borders ${borderR?.name ?? 'Frontier'}</div>
              </div>
              <span class="status-pill ${f.trust >= 65 ? 'status-ok' : f.trust >= 45 ? 'status-warn' : 'status-crit'}">
                Trust ${f.trust}%
              </span>
            </div>
            <div class="trust-bar-wrap"><div class="trust-bar-fill" style="width:${f.trust}%"></div></div>
            <p style="margin:0;font-size:13.5px;color:#4e3b28;">${f.description}</p>
            ${activeHtml}
            <div class="treaty-options">${optionsHtml}</div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll<HTMLButtonElement>('.sign-treaty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.faction;
        const tType = btn.dataset.type as TreatyType;
        if (!fid || !tType) return;
        const res = this.sim.signTreaty(fid, tType);
        if (res.ok) this.sound.playWaxSeal();
        else this.sound.playError();
        this.showToast(res.message);
        this.renderAll();
      });
    });

    grid.querySelectorAll<HTMLButtonElement>('.cancel-treaty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.faction;
        if (!fid) return;
        const res = this.sim.cancelTreaty(fid);
        this.sound.playTabSwitch();
        this.showToast(res.message);
        this.renderAll();
      });
    });
  }

  private renderTutorial(): void {
    const banner = this.el('tutorial-overlay');
    const st = this.sim.state;
    if (!st.tutorialActive || st.screen !== 'playing') {
      banner.classList.add('hidden');
      return;
    }
    const step = TUTORIAL_STEPS[st.tutorialStep];
    if (!step) {
      banner.classList.add('hidden');
      return;
    }
    this.el('tut-step-badge').textContent = `Interactive Guide • ${step.step} / ${TUTORIAL_STEPS.length}`;
    this.el('tut-title').textContent = step.title;
    this.el('tut-body').textContent = step.body;
    this.el('btn-tut-next').textContent =
      st.tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Start Commanding ✓' : 'Next Step →';
    banner.classList.remove('hidden');
  }

  private renderConceptModal(): void {
    const modal = this.el('concept-modal');
    const popup = this.sim.state.pendingPopups[0];
    if (!popup || this.sim.state.screen !== 'playing') {
      modal.classList.add('hidden');
      return;
    }
    this.el('concept-ribbon').textContent = popup.ribbon;
    this.el('concept-title').textContent = popup.title;
    this.el('concept-body').innerHTML = popup.bodyHtml;
    const rw = this.el('concept-realworld');
    if (popup.realWorldHtml) {
      rw.innerHTML = popup.realWorldHtml;
      rw.classList.remove('hidden');
    } else {
      rw.classList.add('hidden');
    }
    modal.classList.remove('hidden');
  }

  private renderGameOverModal(): void {
    const modal = this.el('gameover-modal');
    const st = this.sim.state;
    if (st.screen !== 'gameover') {
      modal.classList.add('hidden');
      return;
    }
    this.el('gameover-ribbon').textContent = st.victory ? 'Five Eras Completed' : 'Empire Fractured';
    this.el('gameover-title').textContent = st.victory
      ? 'Grand Imperial Victory!'
      : 'Imperial Cohesion Collapsed';
    this.el('gameover-body').textContent = st.victory
      ? `You guided the empire across all five eras, mastering terrain throughput, seasonal weather, granary budgets, and diplomacy with ${st.cohesion}% Cohesion remaining!`
      : `Imperial Cohesion fell to 0% in Era ${st.era} (Turn ${st.turn}). Watch for winter mountain bottlenecks and dispatch grain early from Saffron Delta to keep every frontier fed!`;

    this.el('gameover-stats').innerHTML = `
      <div class="metric-box"><span class="m-label">Final Score</span><span class="m-val">${st.score}</span></div>
      <div class="metric-box"><span class="m-label">Final Cohesion</span><span class="m-val">${st.cohesion}%</span></div>
      <div class="metric-box"><span class="m-label">Logistics Actions</span><span class="m-val">${st.shipmentsSent + st.upgradesBuilt + st.treatiesSigned}</span></div>
    `;
    modal.classList.remove('hidden');
  }
}
