import {
  BEACON_LINES,
  GLOSSARY_ENTRIES,
  GRANARY_MAP,
  GRAPH_NODE_MAP,
} from '../data/mapData';
import { AudioSystem } from '../systems/audioSystem';
import { GameController } from '../systems/gameController';
import { EduPopup, GameSnapshot, RationPolicy } from '../types';

export class HudController {
  private controller: GameController;
  private audio: AudioSystem;
  private toastTimeout: number | null = null;

  // DOM refs
  private topHud = document.getElementById('top-hud')!;
  private bottomHud = document.getElementById('bottom-hud')!;
  private titleModal = document.getElementById('title-modal')!;
  private eduModal = document.getElementById('edu-modal')!;
  private glossaryModal = document.getElementById('glossary-modal')!;
  private endModal = document.getElementById('end-modal')!;
  private sideDrawer = document.getElementById('side-drawer')!;
  private tutorialBanner = document.getElementById('tutorial-banner')!;
  private toastEl = document.getElementById('toast')!;

  private seasonLabel = document.getElementById('hud-season-label')!;
  private monthVal = document.getElementById('hud-month-val')!;
  private chainsVal = document.getElementById('hud-chains-val')!;
  private beadsWrap = document.getElementById('hud-beads')!;
  private stabilityVal = document.getElementById('hud-stability-val')!;
  private grainVal = document.getElementById('hud-grain-val')!;
  private timerLabel = document.getElementById('hud-timer-label')!;
  private timerFill = document.getElementById('hud-timer-fill')!;
  private btnMute = document.getElementById('btn-mute')!;
  private btnTrade = document.getElementById('btn-trade-offer')!;
  private btnAdvance = document.getElementById('btn-advance-month')!;
  private tutStepLabel = document.getElementById('tut-step-label')!;
  private tutStepMsg = document.getElementById('tut-step-msg')!;
  private controlHint = document.getElementById('control-hint')!;

  constructor(controller: GameController, audio: AudioSystem) {
    this.controller = controller;
    this.audio = audio;

    this.initBeads();
    this.initGlossary();
    this.bindEvents();

    // Update control copy for touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      this.controlHint.textContent = 'Tap relays to rotate signals • Tap granaries to move grain';
    }

    this.controller.on('stateChanged', (snap: GameSnapshot) => this.render(snap));
    this.controller.on('tick', () => this.renderTimerOnly());
    this.controller.on('popupChanged', (popup: EduPopup | null) => this.renderPopup(popup));
    this.controller.on('toast', (msg: string) => this.showToast(msg));
    this.controller.on('gameOver', (snap: GameSnapshot) => this.renderEndModal(snap));

    this.render(this.controller.getSnapshot());
  }

  private initBeads(): void {
    this.beadsWrap.innerHTML = '';
    for (const line of BEACON_LINES) {
      const span = document.createElement('span');
      span.className = 'bead';
      span.dataset.line = line.id;
      span.title = `${line.name} (${line.region})`;
      this.beadsWrap.appendChild(span);
    }
  }

  private initGlossary(): void {
    const list = document.getElementById('glossary-list')!;
    list.innerHTML = '';
    for (const entry of GLOSSARY_ENTRIES) {
      const div = document.createElement('div');
      div.className = 'callout-box callout-vocab';
      div.innerHTML = `
        <span class="callout-label">${entry.term}</span>
        <div>${entry.def}</div>
        <div style="margin-top:4px;font-size:13px;color:#1e624c;font-weight:700;">${entry.link}</div>
      `;
      list.appendChild(div);
    }
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.controller.startGame();
    });

    document.getElementById('btn-restart-game')!.addEventListener('click', () => {
      this.endModal.classList.add('hidden');
      this.controller.startGame();
    });

    document.getElementById('btn-edu-ok')!.addEventListener('click', () => {
      this.controller.closePopup();
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.audio.playUi();
      this.glossaryModal.classList.remove('hidden');
      this.updateModalHudVisibility();
    });

    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.audio.playUi();
      this.glossaryModal.classList.add('hidden');
      this.updateModalHudVisibility();
    });

    // Keyboard shortcuts for desktop & accessibility
    window.addEventListener('keydown', (e) => {
      const snap = this.controller.getSnapshot();
      if (snap.screen !== 'playing') return;
      if (snap.activePopupId) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          this.controller.closePopup();
        }
        return;
      }
      if (!this.glossaryModal.classList.contains('hidden')) {
        if (e.key === 'Escape' || e.key === 'Enter') {
          this.glossaryModal.classList.add('hidden');
          this.updateModalHudVisibility();
        }
        return;
      }
      if (e.key === '1') this.controller.setRationPolicy('strict');
      else if (e.key === '2') this.controller.setRationPolicy('balanced');
      else if (e.key === '3') this.controller.setRationPolicy('generous');
      else if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        // Rotate the tutorial target or first unlit primary relay
        const target =
          snap.tutorialStep === 1
            ? 'r_ne1'
            : !snap.litLines.includes('crimson')
            ? 'r_ne1'
            : !snap.litLines.includes('azure')
            ? 'r_se1'
            : !snap.litLines.includes('violet')
            ? 'r_sw1'
            : 'r_n1';
        this.controller.rotateNode(target);
      }
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    document.getElementById('btn-skip-tutorial')!.addEventListener('click', () => {
      this.controller.skipTutorial();
    });

    document.querySelectorAll<HTMLButtonElement>('.policy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const policy = btn.dataset.policy as RationPolicy;
        this.controller.setRationPolicy(policy);
      });
    });

    this.btnTrade.addEventListener('click', () => {
      const offer = this.controller.activeTrade;
      if (!offer || offer.accepted) return;
      this.controller.acceptTradeOffer();
    });

    this.btnAdvance.addEventListener('click', () => {
      this.controller.advanceMonth();
    });
  }

  private renderTimerOnly(): void {
    const snap = this.controller.getSnapshot();
    const pct = Math.max(0, Math.min(100, (snap.timeRemaining / snap.nightDuration) * 100));
    this.timerLabel.textContent = `Nightfall ${snap.timeRemaining}s`;
    this.timerFill.style.width = `${pct}%`;
  }

  private updateModalHudVisibility(): void {
    const snap = this.controller.getSnapshot();
    const isPlaying = snap.screen === 'playing';
    const anyModalOpen =
      !this.eduModal.classList.contains('hidden') ||
      !this.glossaryModal.classList.contains('hidden') ||
      !this.endModal.classList.contains('hidden') ||
      !this.titleModal.classList.contains('hidden');

    const showHud = isPlaying && !anyModalOpen;
    this.topHud.classList.toggle('hidden', !showHud);
    this.bottomHud.classList.toggle('hidden', !showHud);
    if (!showHud) {
      this.sideDrawer.classList.add('hidden');
      this.tutorialBanner.classList.add('hidden');
    } else if (snap.tutorialStep > 0 && !snap.activePopupId) {
      this.tutorialBanner.classList.remove('hidden');
    }
  }

  private render(snap: GameSnapshot): void {
    // Screen visibility
    const isTitle = snap.screen === 'title';
    const isPlaying = snap.screen === 'playing';
    this.titleModal.classList.toggle('hidden', !isTitle);
    const modalBlocking =
      Boolean(snap.activePopupId) ||
      !this.glossaryModal.classList.contains('hidden') ||
      !this.endModal.classList.contains('hidden');

    this.topHud.classList.toggle('hidden', !isPlaying || modalBlocking);
    this.bottomHud.classList.toggle('hidden', !isPlaying || modalBlocking);
    if (!isPlaying || modalBlocking) {
      this.sideDrawer.classList.add('hidden');
      this.tutorialBanner.classList.add('hidden');
      return;
    }

    // Top HUD stats
    this.seasonLabel.textContent = snap.seasonName;
    this.monthVal.textContent = `Month ${snap.month} / ${snap.maxMonths}`;
    this.chainsVal.textContent = `${snap.litChainsCount}/5`;
    this.stabilityVal.textContent = `${snap.stability}%`;
    this.stabilityVal.style.color =
      snap.stability < 35 ? '#b8362e' : snap.stability < 60 ? '#b37412' : '#241d17';
    this.grainVal.textContent = `${snap.totalGrain}`;
    this.btnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';

    // 5 Beacon beads
    this.beadsWrap.querySelectorAll<HTMLElement>('.bead').forEach((el) => {
      const id = el.dataset.line!;
      const lit = snap.litLines.includes(id as any);
      const lineDef = BEACON_LINES.find((l) => l.id === id);
      el.classList.toggle('lit', lit);
      el.style.background = lit && lineDef ? lineDef.colorHex : 'rgba(120, 105, 90, 0.25)';
      el.style.boxShadow = lit && lineDef ? `0 0 8px ${lineDef.colorHex}` : 'none';
    });

    this.renderTimerOnly();

    // Policy buttons
    document.querySelectorAll<HTMLButtonElement>('.policy-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.policy === snap.rationPolicy);
    });

    // Trade offer button
    const offer = this.controller.activeTrade;
    if (offer && !offer.accepted) {
      this.btnTrade.classList.remove('hidden');
      const destName = GRANARY_MAP[offer.toGranaryId]?.province.split(' ')[0] ?? 'North';
      this.btnTrade.textContent = `⚓ Trade: +${offer.grainGain} Grain → ${destName} (${offer.costLabel})`;
    } else {
      this.btnTrade.classList.add('hidden');
    }

    // Advance month button
    if (snap.litChainsCount === 5) {
      this.btnAdvance.textContent =
        snap.month === snap.maxMonths ? '✓ Complete Harvest Watch!' : '✓ Verify Night & Next Month';
      this.btnAdvance.className = 'btn btn-jade';
    } else {
      this.btnAdvance.textContent = `Verify Night (${snap.litChainsCount}/5)`;
      this.btnAdvance.className = 'btn btn-primary';
    }

    // Interactive Tutorial Banner
    if (snap.tutorialStep > 0 && !snap.activePopupId) {
      this.tutorialBanner.classList.remove('hidden');
      this.tutStepLabel.textContent = `Interactive Tutorial • Step ${snap.tutorialStep} of 3`;
      if (snap.tutorialStep === 1) {
        this.tutStepMsg.textContent =
          'Click the flashing stone relay tower (Hamheung Ridge) to rotate its signal arm and link the Crimson Beacon Line to Namsan!';
      } else if (snap.tutorialStep === 2) {
        this.tutStepMsg.textContent =
          'Hamgyeong’s grain is low! Click the glowing Hamgyeong Uichang granary (or Hanyang Central) and transfer 20 sacks of grain.';
      } else {
        this.tutStepMsg.textContent =
          'Rotate the remaining unlit relay towers until all 5 beacon chains glow (5/5), then click "Verify Night & Next Month"!';
      }
    } else {
      this.tutorialBanner.classList.add('hidden');
    }

    // Side drawer (Granary or Raided Relay)
    this.renderSideDrawer(snap);
  }

  private renderSideDrawer(snap: GameSnapshot): void {
    if (snap.selectedGranaryId) {
      const def = GRANARY_MAP[snap.selectedGranaryId];
      const st = this.controller.granaries[snap.selectedGranaryId];
      if (!def || !st) {
        this.sideDrawer.classList.add('hidden');
        return;
      }

      const pct = Math.round((st.grain / def.maxGrain) * 100);
      const mult =
        snap.rationPolicy === 'strict' ? 0.7 : snap.rationPolicy === 'generous' ? 1.3 : 1.0;
      const monthlyNeed = Math.round(def.baseDemand * mult);

      let transferHtml = '';
      for (const connId of def.connectedGranaries) {
        const nbDef = GRANARY_MAP[connId];
        const nbSt = this.controller.granaries[connId];
        if (!nbDef || !nbSt) continue;
        transferHtml += `
          <div class="transfer-row">
            <div>
              <strong>${nbDef.province.split(' ')[0]}</strong>
              <div style="font-size:12px;color:#5a4a3c;">Stock: ${Math.round(nbSt.grain)} / ${nbDef.maxGrain}</div>
            </div>
            <div style="display:flex;gap:5px;">
              <button class="btn" data-send="${connId}" ${st.grain < 5 ? 'disabled' : ''}>Send 20</button>
              <button class="btn" data-pull="${connId}" ${nbSt.grain < 5 ? 'disabled' : ''}>Pull 20</button>
            </div>
          </div>
        `;
      }

      this.sideDrawer.innerHTML = `
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title">${def.name}</h3>
            <div class="drawer-sub">${def.province} • Uichang Relief Storehouse</div>
          </div>
          <button class="btn btn-icon" id="btn-close-drawer">✕</button>
        </div>
        <div class="grain-meter-box">
          <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;">
            <span>Grain Reserves: ${Math.round(st.grain)} / ${def.maxGrain}</span>
            <span>Need: ${monthlyNeed}/mo</span>
          </div>
          <div class="grain-bar-track">
            <div class="grain-bar-fill" style="width:${pct}%"></div>
          </div>
          <div style="font-size:12.5px;color:${st.grain < monthlyNeed ? '#b8362e' : '#24785d'};font-weight:700;">
            ${st.grain < monthlyNeed ? '⚠ Warning: Not enough grain for this month!' : '✓ Sufficient reserves for this month.'}
          </div>
        </div>
        <div class="drawer-section">
          <span class="drawer-section-title">Pre-Position Grain (Connected Provinces)</span>
          ${transferHtml}
        </div>
        <div class="drawer-section">
          <span class="drawer-section-title">Emergency Relief</span>
          <button class="btn btn-gold" id="btn-emergency-ration" ${st.emergencyUsedThisMonth || st.grain < 15 ? 'disabled' : ''}>
            ${st.emergencyUsedThisMonth ? 'Emergency Rations Already Issued' : 'Release Emergency Rations (-15 Grain, +12% Stability)'}
          </button>
        </div>
      `;

      this.sideDrawer.classList.remove('hidden');

      this.sideDrawer.querySelector('#btn-close-drawer')?.addEventListener('click', () => {
        this.controller.closeDrawer();
      });
      this.sideDrawer.querySelector('#btn-emergency-ration')?.addEventListener('click', () => {
        this.controller.releaseEmergencyRations(def.id);
      });
      this.sideDrawer.querySelectorAll<HTMLButtonElement>('[data-send]').forEach((b) => {
        b.addEventListener('click', () => {
          this.controller.transferGrain(def.id, b.dataset.send!, 20);
        });
      });
      this.sideDrawer.querySelectorAll<HTMLButtonElement>('[data-pull]').forEach((b) => {
        b.addEventListener('click', () => {
          this.controller.transferGrain(b.dataset.pull!, def.id, 20);
        });
      });
      return;
    }

    if (snap.selectedRaidNodeId) {
      const def = GRAPH_NODE_MAP[snap.selectedRaidNodeId];
      const provId = def?.provinceId ?? 'g_hanyang';
      const provDef = GRANARY_MAP[provId];
      const provSt = this.controller.granaries[provId];
      if (!def || !provDef || !provSt) {
        this.sideDrawer.classList.add('hidden');
        return;
      }

      this.sideDrawer.innerHTML = `
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title">⚔ ${def.name}</h3>
            <div class="drawer-sub">Under Mountain Bandit Raid!</div>
          </div>
          <button class="btn btn-icon" id="btn-close-drawer">✕</button>
        </div>
        <p style="margin:0;font-size:15px;line-height:1.45;">
          Bandits are blocking beacon signals here and will raid <strong>12 grain</strong> from ${provDef.name} if left unchecked at month's end.
        </p>
        <button class="btn btn-primary" id="btn-dispatch-guards" ${provSt.grain < 10 ? 'disabled' : ''}>
          Dispatch Royal Guards (-10 Grain from ${provDef.province.split(' ')[0]})
        </button>
        <div style="font-size:13px;color:#4e4237;">
          Or close this panel and rotate nearby relay towers to reroute the signal around this peak.
        </div>
      `;
      this.sideDrawer.classList.remove('hidden');

      this.sideDrawer.querySelector('#btn-close-drawer')?.addEventListener('click', () => {
        this.controller.closeDrawer();
      });
      this.sideDrawer.querySelector('#btn-dispatch-guards')?.addEventListener('click', () => {
        this.controller.dispatchGuardsToRaid(def.id);
      });
      return;
    }

    this.sideDrawer.classList.add('hidden');
  }

  private renderPopup(popup: EduPopup | null): void {
    if (!popup) {
      this.eduModal.classList.add('hidden');
      this.updateModalHudVisibility();
      return;
    }
    document.getElementById('edu-tag')!.textContent = popup.tag;
    document.getElementById('edu-title')!.textContent = popup.title;
    document.getElementById('edu-body')!.textContent = popup.body;
    document.getElementById('edu-vocab')!.textContent = popup.vocab;
    document.getElementById('edu-realworld')!.textContent = popup.realWorld;
    this.eduModal.classList.remove('hidden');
    this.updateModalHudVisibility();
  }

  private renderEndModal(snap: GameSnapshot): void {
    document.getElementById('end-seal')!.textContent = snap.won
      ? 'Royal Commendation • Harvest Secured'
      : 'Secretariat Report • Lean Spring Crisis';
    document.getElementById('end-title')!.textContent = snap.won
      ? 'The Five Beacons Shine Over Harvest!'
      : 'The Watch Has Fallen';
    document.getElementById('end-summary')!.textContent = snap.won
      ? 'You guided Joseon through the lean spring months, keeping all five Bongsu signal lines lit and every province fed until the summer harvest!'
      : snap.lossReason;

    document.getElementById('end-stats')!.innerHTML = `
      <div class="pillar"><strong>Score</strong>${snap.score} pts</div>
      <div class="pillar"><strong>Final Stability</strong>${snap.stability}%</div>
      <div class="pillar"><strong>Grain Left</strong>${snap.totalGrain} sacks</div>
    `;
    this.endModal.classList.remove('hidden');
  }

  private showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
    this.toastTimeout = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
    }, 3200);
  }
}
