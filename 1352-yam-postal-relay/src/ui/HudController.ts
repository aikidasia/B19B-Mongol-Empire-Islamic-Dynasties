import { COSTS, UPGRADES, VOCAB_TERMS, WIZARD_TOPICS } from '../data/networkData';
import type { MapNodeState, MapRouteState, WizardTopic } from '../types';
import type { RelayAudio } from '../game/audio';
import type { MapScene } from '../game/MapScene';
import type { YamSimulation } from '../game/simulation';

export class HudController {
  private sim: YamSimulation;
  private audio: RelayAudio;
  private getScene: () => MapScene | null;

  private topHud = document.getElementById('top-hud')!;
  private favorEl = document.getElementById('hud-favor')!;
  private honorEl = document.getElementById('hud-honor')!;
  private sealsEl = document.getElementById('hud-seals')!;
  private eraEl = document.getElementById('hud-era')!;

  private btnPause = document.getElementById('btn-pause')!;
  private btnSpeed1 = document.getElementById('btn-speed-1')!;
  private btnSpeed2 = document.getElementById('btn-speed-2')!;
  private btnUpgrades = document.getElementById('btn-upgrades')!;
  private btnGlossary = document.getElementById('btn-glossary')!;
  private btnResetCam = document.getElementById('btn-reset-cam')!;
  private btnMute = document.getElementById('btn-mute')!;

  private tutBanner = document.getElementById('tutorial-banner')!;
  private tutStepTag = document.getElementById('tut-step-tag')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private btnTutSkip = document.getElementById('btn-tut-skip')!;

  private inspPanel = document.getElementById('inspector-panel')!;
  private inspTitle = document.getElementById('insp-title')!;
  private inspSub = document.getElementById('insp-sub')!;
  private inspMetrics = document.getElementById('insp-metrics')!;
  private inspActions = document.getElementById('insp-actions')!;
  private inspTip = document.getElementById('insp-tip')!;

  private decreesPanel = document.getElementById('decrees-panel')!;
  private decreesCount = document.getElementById('decrees-count')!;
  private decreesList = document.getElementById('decrees-list')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private titleHighscore = document.getElementById('title-highscore')!;
  private wizardModal = document.getElementById('wizard-modal')!;
  private wizKicker = document.getElementById('wiz-kicker')!;
  private wizTitle = document.getElementById('wiz-title')!;
  private wizBody = document.getElementById('wiz-body')!;
  private wizRealworld = document.getElementById('wiz-realworld')!;

  private upgradesModal = document.getElementById('upgrades-modal')!;
  private upgradesList = document.getElementById('upgrades-list')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;

  private gameoverModal = document.getElementById('gameover-modal')!;
  private goSummary = document.getElementById('go-summary')!;
  private goStats = document.getElementById('go-stats')!;

  private toastContainer = document.getElementById('toast-container')!;
  private vocabTooltip = document.getElementById('vocab-tooltip')!;
  private vtipTitle = document.getElementById('vtip-title')!;
  private vtipBody = document.getElementById('vtip-body')!;

  private lastUiRenderMs = 0;

  constructor(sim: YamSimulation, audio: RelayAudio, getScene: () => MapScene | null) {
    this.sim = sim;
    this.audio = audio;
    this.getScene = getScene;

    this.populateGlossary();
    this.bindControls();
    this.bindSimEvents();
    this.render();
  }

  private bindControls(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.sim.startNewGame(true);
      this.render(true);
    });

    document.getElementById('btn-start-freeplay')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.sim.startNewGame(false);
      this.render(true);
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.togglePause();
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.setSpeed(1);
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.setSpeed(2);
    });

    this.btnUpgrades.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openUpgradesModal();
    });

    document.getElementById('btn-upgrades-close')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.upgradesModal.classList.remove('visible');
      this.sim.setWizardPaused(false);
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.setWizardPaused(true);
      this.glossaryModal.classList.add('visible');
    });

    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.glossaryModal.classList.remove('visible');
      this.sim.setWizardPaused(false);
    });

    document.getElementById('btn-replay-tutorial')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.glossaryModal.classList.remove('visible');
      this.sim.restartTutorial();
      this.render(true);
    });

    this.btnResetCam.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.getScene()?.resetCameraView();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnTutSkip.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.skipTutorial();
    });

    document.getElementById('btn-insp-close')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.selectNode(null);
    });

    document.getElementById('btn-wiz-continue')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.wizardModal.classList.remove('visible');
      this.sim.setWizardPaused(false);
    });

    document.getElementById('btn-play-again')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.gameoverModal.classList.remove('visible');
      this.sim.startNewGame(false);
      this.render(true);
    });

    // Global delegated vocabulary tooltip handler
    document.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null;
      const chip = target?.closest('.vocab-term') as HTMLElement | null;
      if (chip) {
        ev.stopPropagation();
        this.showVocabTooltip(chip.dataset.term ?? '', chip);
        return;
      }
      if (!target?.closest('#vocab-tooltip')) {
        this.vocabTooltip.classList.remove('visible');
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (ev) => {
      if (this.sim.screen !== 'playing') return;
      if (ev.code === 'Space') {
        ev.preventDefault();
        this.sim.togglePause();
      } else if (ev.key === '1') {
        this.sim.setSpeed(1);
      } else if (ev.key === '2') {
        this.sim.setSpeed(2);
      } else if (ev.key === 'Escape') {
        this.sim.selectNode(null);
        this.vocabTooltip.classList.remove('visible');
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => this.render());

    this.sim.on('toast', (msg, kind) => {
      const el = document.createElement('div');
      el.className = `toast ${kind}`;
      el.textContent = msg;
      this.toastContainer.appendChild(el);
      window.setTimeout(() => el.remove(), 3200);
    });

    this.sim.on('courierArrived', () => {
      this.audio.playSfx('bell_arrival', 0.85);
    });

    this.sim.on('courierDispatched', () => {
      this.audio.playSfx('dispatch', 0.72);
    });

    this.sim.on('stationBuilt', () => {
      this.audio.playSfx('build', 0.75);
    });

    this.sim.on('stationRestocked', () => {
      this.audio.playSfx('restock', 0.7);
    });

    this.sim.on('upgradeBought', () => {
      this.audio.playSfx('upgrade', 0.8);
    });

    this.sim.on('hazardTriggered', () => {
      this.audio.playSfx('alert', 0.65);
    });

    this.sim.on('wizardPrompt', (topic: WizardTopic) => {
      this.showWizard(topic);
    });

    this.sim.on('gameOver', (reason: string) => {
      this.goSummary.textContent = reason;
      this.goStats.innerHTML = `
        <div class="metric-box"><div class="metric-label">Final Honor</div><div class="metric-val">${this.sim.honor}</div></div>
        <div class="metric-box"><div class="metric-label">Best Honor</div><div class="metric-val">${this.sim.highScore}</div></div>
        <div class="metric-box"><div class="metric-label">Deliveries</div><div class="metric-val">${this.sim.deliveries}</div></div>
        <div class="metric-box"><div class="metric-label">Network Era</div><div class="metric-val">Era ${this.sim.era}</div></div>
      `;
      this.gameoverModal.classList.add('visible');
    });
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = VOCAB_TERMS.map(
      (t) => `
      <div class="glossary-item">
        <div class="glossary-term-name">${t.term}</div>
        <p class="glossary-term-def">${t.definition}</p>
      </div>
    `
    ).join('');
  }

  private showVocabTooltip(termId: string, anchor: HTMLElement): void {
    const entry = VOCAB_TERMS.find((t) => t.id === termId);
    if (!entry) return;
    this.vtipTitle.textContent = entry.term;
    this.vtipBody.textContent = entry.definition;
    this.vocabTooltip.classList.add('visible');

    const rect = anchor.getBoundingClientRect();
    const tipRect = this.vocabTooltip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    let top = rect.bottom + 8;
    left = Math.max(10, Math.min(window.innerWidth - tipRect.width - 10, left));
    if (top + tipRect.height > window.innerHeight - 10) {
      top = Math.max(10, rect.top - tipRect.height - 8);
    }
    this.vocabTooltip.style.left = `${left}px`;
    this.vocabTooltip.style.top = `${top}px`;
  }

  private showWizard(topic: WizardTopic): void {
    const data = WIZARD_TOPICS[topic];
    if (!data) return;
    this.wizKicker.textContent = data.kicker;
    this.wizTitle.textContent = data.title;
    this.wizBody.innerHTML = data.bodyHtml;
    this.wizRealworld.textContent = data.realWorld;
    this.wizardModal.classList.add('visible');
  }

  private openUpgradesModal(): void {
    this.sim.setWizardPaused(true);
    this.upgradesList.innerHTML = '';

    for (const u of UPGRADES) {
      const owned = this.sim.unlockedUpgrades.has(u.id);
      const canHonor = this.sim.honor >= u.honorReq;
      const canFavor = this.sim.favor >= u.favorCost;

      const item = document.createElement('div');
      item.className = 'upgrade-item';
      item.innerHTML = `
        <div class="upgrade-top">
          <span class="upgrade-name">${u.name}</span>
          <span style="font-family: SpaceMono, monospace; font-size: 12px; color: ${owned ? '#69d884' : '#f0c25b'}">
            ${owned ? 'UNLOCKED' : `${u.favorCost} Favor • ${u.honorReq} Honor`}
          </span>
        </div>
        <p class="upgrade-desc">${u.description}<br/><span style="color:#57e0d2">Real-world link:</span> ${u.realWorldNote}</p>
      `;

      if (!owned) {
        const btn = document.createElement('button');
        btn.className = 'btn primary';
        btn.style.width = '100%';
        btn.disabled = !(canHonor && canFavor);
        btn.textContent = !canHonor
          ? `Requires ${u.honorReq} Honor`
          : !canFavor
            ? `Need ${u.favorCost} Favor`
            : `Unlock (${u.favorCost} Favor)`;
        btn.addEventListener('click', () => {
          if (this.sim.buyUpgrade(u.id)) {
            this.openUpgradesModal();
          }
        });
        item.appendChild(btn);
      }

      this.upgradesList.appendChild(item);
    }

    this.upgradesModal.classList.add('visible');
  }

  public render(force = false): void {
    const now = performance.now();
    if (!force && now - this.lastUiRenderMs < 110) return;
    this.lastUiRenderMs = now;

    // Title overlay visibility
    const isTitle = this.sim.screen === 'title';
    this.titleOverlay.classList.toggle('visible', isTitle);
    this.topHud.style.display = isTitle ? 'none' : 'flex';
    this.topHud.style.opacity = isTitle ? '0' : '1';
    this.topHud.style.pointerEvents = isTitle ? 'none' : '';
    this.decreesPanel.style.display = isTitle ? 'none' : 'flex';

    if (this.sim.highScore > 0) {
      this.titleHighscore.textContent = `Best Imperial Honor Record: ${this.sim.highScore}`;
    }

    // Top HUD counters
    this.favorEl.textContent = String(this.sim.favor);
    this.honorEl.textContent = String(this.sim.honor);
    this.sealsEl.textContent = '♦'.repeat(Math.max(0, this.sim.lives)) + '♢'.repeat(Math.max(0, 3 - this.sim.lives));
    this.eraEl.textContent = String(this.sim.era);

    this.btnPause.textContent = this.sim.paused ? '▶ Play' : '⏸ Pause';
    this.btnPause.classList.toggle('active-toggle', this.sim.paused);
    this.btnSpeed1.classList.toggle('active-toggle', !this.sim.paused && this.sim.speedMultiplier === 1);
    this.btnSpeed2.classList.toggle('active-toggle', !this.sim.paused && this.sim.speedMultiplier === 2);
    this.btnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';

    // Upgrade available dot indicator
    const hasAffordableUpgrade = UPGRADES.some(
      (u) =>
        !this.sim.unlockedUpgrades.has(u.id) &&
        this.sim.honor >= u.honorReq &&
        this.sim.favor >= u.favorCost
    );
    this.btnUpgrades.innerHTML = hasAffordableUpgrade
      ? '<span class="badge-dot"></span> ★ Upgrades'
      : '★ Upgrades';

    // Tutorial Banner
    const tut = this.sim.getCurrentTutorialStep();
    if (tut && this.sim.screen === 'playing') {
      this.tutBanner.classList.add('visible');
      this.tutStepTag.textContent = tut.tag;
      this.tutTitle.textContent = tut.title;
      if (this.tutBody.innerHTML !== tut.bodyHtml) {
        this.tutBody.innerHTML = tut.bodyHtml;
      }
    } else {
      this.tutBanner.classList.remove('visible');
    }

    this.renderInspector();
    this.renderDecrees();
  }

  private renderInspector(): void {
    if (this.sim.screen !== 'playing') {
      this.inspPanel.classList.remove('visible');
      return;
    }

    if (this.sim.selectedNodeId) {
      const node = this.sim.nodes.get(this.sim.selectedNodeId);
      if (node) {
        this.renderNodeInspector(node);
        return;
      }
    }

    if (this.sim.selectedRouteId) {
      const route = this.sim.routes.get(this.sim.selectedRouteId);
      if (route) {
        this.renderRouteInspector(route);
        return;
      }
    }

    this.inspPanel.classList.remove('visible');
  }

  private renderNodeInspector(node: MapNodeState): void {
    this.inspPanel.classList.add('visible');
    this.inspTitle.textContent = node.name;
    this.inspSub.textContent =
      node.kind === 'hub'
        ? `${node.region} • Imperial Capital Hub`
        : node.built
          ? `${node.region} • ${node.reinforced ? 'Reinforced Stable' : 'Örtöö Remount Station'}`
          : `${node.region} • Empty ${node.terrain.toUpperCase()} Build Site`;

    this.inspMetrics.innerHTML = '';
    this.inspActions.innerHTML = '';

    if (node.kind === 'hub') {
      this.inspMetrics.innerHTML = `
        <div class="metric-box"><div class="metric-label">Fresh Horses</div><div class="metric-val">Unlimited</div></div>
        <div class="metric-box"><div class="metric-label">Role</div><div class="metric-val">Decree Hub</div></div>
      `;
      this.inspTip.textContent = node.description;
      return;
    }

    if (!node.built) {
      this.inspMetrics.innerHTML = `
        <div class="metric-box"><div class="metric-label">Terrain</div><div class="metric-val">${node.terrain}</div></div>
        <div class="metric-box"><div class="metric-label">Build Cost</div><div class="metric-val">${COSTS.buildStation} Favor</div></div>
      `;
      const buildBtn = document.createElement('button');
      buildBtn.className = 'btn primary';
      buildBtn.disabled = this.sim.favor < COSTS.buildStation;
      buildBtn.innerHTML = `<span>Build Remount Station</span><span>${COSTS.buildStation} Favor</span>`;
      buildBtn.addEventListener('click', () => this.sim.buildStation(node.id));
      this.inspActions.appendChild(buildBtn);
      this.inspTip.textContent =
        'Placing a station here lets couriers swap to fresh horses for a 2× speed boost.';
      return;
    }

    // Built Station
    const stockPct = Math.round((node.horses / node.maxHorses) * 100);
    const durPct = Math.round(node.durability);
    this.inspMetrics.innerHTML = `
      <div class="metric-box">
        <div class="metric-label">Horses &amp; Fodder</div>
        <div class="metric-val">${node.horses} / ${node.maxHorses}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${stockPct}%;background:${stockPct > 35 ? '#69d884' : '#e45858'}"></div></div>
      </div>
      <div class="metric-box">
        <div class="metric-label">Station Durability</div>
        <div class="metric-val">${durPct}%</div>
        <div class="bar-track"><div class="bar-fill" style="width:${durPct}%;background:${durPct > 50 ? '#57e0d2' : '#f0c25b'}"></div></div>
      </div>
    `;

    const restockBtn = document.createElement('button');
    restockBtn.className = 'btn primary';
    restockBtn.disabled = node.horses >= node.maxHorses || this.sim.favor < COSTS.restockHorses;
    restockBtn.innerHTML = `<span>Restock Horses &amp; Fodder (+5)</span><span>${COSTS.restockHorses} Favor</span>`;
    restockBtn.addEventListener('click', () => this.sim.restockStation(node.id));
    this.inspActions.appendChild(restockBtn);

    if (node.durability < 98) {
      const repBtn = document.createElement('button');
      repBtn.className = 'btn';
      repBtn.disabled = this.sim.favor < COSTS.repairStation;
      repBtn.innerHTML = `<span>Repair Station &amp; Trails</span><span>${COSTS.repairStation} Favor</span>`;
      repBtn.addEventListener('click', () => this.sim.repairStation(node.id));
      this.inspActions.appendChild(repBtn);
    }

    if (!node.reinforced) {
      const reinfBtn = document.createElement('button');
      reinfBtn.className = 'btn';
      reinfBtn.disabled = this.sim.favor < COSTS.reinforceStable;
      reinfBtn.innerHTML = `<span>Upgrade: Reinforced Stable</span><span>${COSTS.reinforceStable} Favor</span>`;
      reinfBtn.addEventListener('click', () => this.sim.reinforceStation(node.id));
      this.inspActions.appendChild(reinfBtn);
    }

    this.inspTip.textContent = node.reinforced
      ? 'Fortified with watchtower guards! Adjacent routes are protected from bandit raids and wear 50% slower.'
      : 'Keep horses stocked so passing couriers never fatigue. Upgrade to a Reinforced Stable to repel bandits.';
  }

  private renderRouteInspector(route: MapRouteState): void {
    const a = this.sim.nodes.get(route.from)!;
    const b = this.sim.nodes.get(route.to)!;
    this.inspPanel.classList.add('visible');
    this.inspTitle.textContent = `${a.name} ↔ ${b.name}`;
    this.inspSub.textContent = `${route.terrain.toUpperCase()} Trail • ${route.distance} li`;

    const hazardLabel = route.blizzard
      ? 'BLIZZARD'
      : route.bandits
        ? 'BANDIT RAID'
        : route.closed
          ? 'CLOSED'
          : 'CLEAR';

    this.inspMetrics.innerHTML = `
      <div class="metric-box"><div class="metric-label">Status</div><div class="metric-val" style="color:${route.blizzard ? '#7cc7ff' : route.bandits ? '#e45858' : '#69d884'}">${hazardLabel}</div></div>
      <div class="metric-box"><div class="metric-label">Terrain Wear</div><div class="metric-val">${Math.round(route.wear)}%</div></div>
    `;

    this.inspActions.innerHTML = '';
    const toggleBtn = document.createElement('button');
    toggleBtn.className = route.closed ? 'btn primary' : 'btn danger';
    toggleBtn.innerHTML = route.closed
      ? '<span>Reopen Pass for Couriers</span><span>FREE</span>'
      : '<span>Close Pass (Force Reroute)</span><span>FREE</span>';
    toggleBtn.addEventListener('click', () => this.sim.toggleRouteClosed(route.id));
    this.inspActions.appendChild(toggleBtn);

    if (route.wear >= 15) {
      const repBtn = document.createElement('button');
      repBtn.className = 'btn';
      repBtn.disabled = this.sim.favor < COSTS.repairRoute;
      repBtn.innerHTML = `<span>Repair Trail Wear</span><span>${COSTS.repairRoute} Favor</span>`;
      repBtn.addEventListener('click', () => this.sim.repairRoute(route.id));
      this.inspActions.appendChild(repBtn);
    }

    this.inspTip.textContent = route.blizzard
      ? 'Winter blizzard cuts speed severely. Close this pass to route couriers through southern oases!'
      : route.bandits
        ? 'Bandits patrol this stretch. Reinforce either endpoint station to drive them away.'
        : 'Close hazardous passes anytime to redirect couriers onto safer alternate routes.';
  }

  private renderDecrees(): void {
    const active = this.sim.decrees.filter(
      (d) => d.status === 'pending' || d.status === 'dispatched'
    );
    this.decreesCount.textContent = `${active.length} Active`;
    this.decreesList.innerHTML = '';

    if (active.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'decree-card';
      empty.innerHTML =
        '<div class="decree-route" style="color:var(--parchment-muted)">Awaiting next Imperial Decree...</div>';
      this.decreesList.appendChild(empty);
      return;
    }

    for (const d of active) {
      const orig = this.sim.nodes.get(d.originId)!;
      const dest = this.sim.nodes.get(d.destinationId)!;
      const pct = Math.max(0, Math.min(100, (d.remainingSec / d.deadlineSec) * 100));
      const urgent = d.remainingSec < 16;

      const card = document.createElement('div');
      card.className = `decree-card${urgent ? ' urgent' : ''}`;
      card.addEventListener('mouseenter', () => this.sim.setPreviewDecree(d.id));
      card.addEventListener('mouseleave', () => this.sim.setPreviewDecree(null));

      const pathInfo = this.sim.getPathForDecree(d);
      const warnTag = pathInfo?.hasBlizzard
        ? ' ❄ Blizzard'
        : pathInfo?.hasBandits
          ? ' ⚔ Bandits'
          : '';

      card.innerHTML = `
        <div class="decree-top">
          <span class="decree-title">${d.title}</span>
          <span class="decree-timer${urgent ? ' urgent' : ''}">${Math.ceil(d.remainingSec)}s</span>
        </div>
        <div class="decree-route">${orig.name} → ${dest.name}<span style="color:#7cc7ff;font-size:12px">${warnTag}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${urgent ? '#e45858' : '#f0c25b'}"></div></div>
      `;

      const meta = document.createElement('div');
      meta.className = 'decree-meta';
      meta.innerHTML = `<span class="decree-reward">+${d.favorReward} Favor • +${d.honorReward} Honor</span>`;

      if (d.status === 'pending') {
        const btn = document.createElement('button');
        btn.className = 'btn primary';
        btn.style.minHeight = '34px';
        btn.style.padding = '5px 12px';
        btn.style.fontSize = '13px';
        btn.textContent = 'Dispatch Courier';
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.sim.dispatchDecree(d.id);
        });
        meta.appendChild(btn);
      } else {
        const pill = document.createElement('span');
        pill.className = 'decree-status-pill';
        pill.textContent = 'IN TRANSIT';
        meta.appendChild(pill);
      }

      card.appendChild(meta);
      this.decreesList.appendChild(card);
    }
  }
}
