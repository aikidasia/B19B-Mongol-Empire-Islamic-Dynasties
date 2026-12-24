import {
  GLOSSARY_ENTRIES,
  getColumnPosition,
  MAX_CAMPAIGN_DAYS,
  TARGET_WINDOW_END,
  TARGET_WINDOW_START,
  TUTORIAL_STEPS,
} from '../data/campaignData';
import { SoundController } from '../audio/SoundController';
import { CampaignEngine } from '../simulation/CampaignEngine';
import { CampaignSnapshot, ColumnId, PaceMode } from '../types';

export class HudController {
  private root: HTMLElement;
  private engine: CampaignEngine;
  private sound: SoundController;
  private drawerCollapsed = false;
  private lastSnapshot: CampaignSnapshot;

  constructor(root: HTMLElement, engine: CampaignEngine, sound: SoundController) {
    this.root = root;
    this.engine = engine;
    this.sound = sound;
    this.drawerCollapsed = window.innerWidth < 640 || window.innerHeight < 500;
    this.lastSnapshot = engine.getSnapshot();

    this.engine.on('change', (snap) => {
      this.lastSnapshot = snap;
      this.render(snap);
    });

    this.engine.on('sfx', (key) => {
      this.sound.playSfx(key);
    });

    window.addEventListener('keydown', this.handleKeyDown);
    this.render(this.lastSnapshot);
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    const snap = this.lastSnapshot;
    if (snap.screen === 'title') {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.sound.unlockAndStartBgm();
        this.engine.startNewCampaign(true);
      }
      return;
    }

    if (snap.screen !== 'playing') return;

    if (snap.tutorialStep !== null) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.engine.advanceTutorial();
      } else if (e.key === 'Escape') {
        this.engine.skipTutorial();
      }
      return;
    }

    if (snap.activePopup) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        this.engine.dismissPopup();
      }
      return;
    }

    if (snap.ledgerOpen) {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'l') {
        this.engine.setLedgerOpen(false);
      }
      return;
    }

    if (e.key === '1') this.engine.selectColumn('north');
    else if (e.key === '2') this.engine.selectColumn('center');
    else if (e.key === '3') this.engine.selectColumn('south');
    else if (e.key.toLowerCase() === 'l') this.engine.setLedgerOpen(true);
    else if (e.key.toLowerCase() === 'm') {
      this.sound.toggleMute();
      this.render(this.lastSnapshot);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.engine.advanceDay();
    }
  };

  private render(snap: CampaignSnapshot): void {
    if (snap.screen === 'title') {
      this.root.innerHTML = this.renderTitleOverlay();
      const startBtn = this.root.querySelector<HTMLButtonElement>('#btn-start-campaign');
      startBtn?.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.engine.startNewCampaign(true);
      });
      return;
    }

    const modalOpen =
      snap.tutorialStep !== null ||
      snap.activePopup !== null ||
      snap.ledgerOpen ||
      snap.screen === 'victory' ||
      snap.screen === 'defeat';

    const selectedCol =
      snap.columns.find((c) => c.id === snap.selectedColumnId) ?? snap.columns[0];
    const latestLog = snap.recentLog[0];

    const syncClass =
      snap.syncStatus === 'aligned'
        ? 'sync-ok'
        : snap.syncStatus === 'drifting'
        ? 'sync-warn'
        : 'sync-danger';
    const syncLabel =
      snap.syncStatus === 'aligned'
        ? `SYNCED (±${snap.syncSpread}d)`
        : snap.syncStatus === 'drifting'
        ? `DRIFTING (${snap.syncSpread}d gap)`
        : `AT RISK (${snap.syncSpread}d gap)`;

    const muted = this.sound.isMuted();
    const hudHiddenClass = modalOpen ? 'hidden' : '';

    this.root.innerHTML = `
      <div id="top-bar" class="${hudHiddenClass}">
        <div class="hud-group">
          <div class="hud-pill interactive">
            <span class="hud-label">Day</span>
            <span class="hud-value">${snap.day} / ${snap.maxDays}</span>
          </div>
          <div class="hud-pill interactive">
            <span class="hud-label">Target Window</span>
            <span class="hud-value">Days ${snap.targetWindowStart}–${snap.targetWindowEnd}</span>
          </div>
          <div class="sync-badge ${syncClass} interactive" id="btn-sync-pill" title="Open Operational Logistics Ledger">
            ${syncLabel}
          </div>
        </div>
        <div class="hud-group">
          <button class="icon-btn interactive" id="btn-ledger">Ledger</button>
          <button class="icon-btn interactive" id="btn-tutorial">Guide</button>
          <button class="icon-btn interactive" id="btn-mute">${muted ? 'Sound: Off' : 'Sound: On'}</button>
        </div>
      </div>

      <div id="middle-layer" class="${hudHiddenClass}">
        ${
          latestLog
            ? `<div id="event-banner" class="interactive">
                <strong>Day ${latestLog.day} — ${latestLog.title}:</strong> ${latestLog.detail}
              </div>`
            : '<div></div>'
        }
        ${this.renderColumnDrawer(snap, selectedCol)}
      </div>

      <div class="${hudHiddenClass}">${this.renderTimelinePanel(snap)}</div>
      ${snap.tutorialStep !== null ? this.renderTutorialModal(snap.tutorialStep) : ''}
      ${snap.activePopup ? this.renderConceptModal(snap) : ''}
      ${snap.ledgerOpen ? this.renderLedgerModal(snap) : ''}
      ${snap.screen === 'victory' || snap.screen === 'defeat' ? this.renderEndModal(snap) : ''}
    `;

    this.bindEvents(snap);
  }

  private renderTitleOverlay(): string {
    return `
      <div id="title-overlay">
        <div class="title-card">
          <div class="title-eyebrow">Crisis Timeline Map • Operational Logistics Simulation</div>
          <h1 class="title-heading">Kyzylkum Oasis Convergence</h1>
          <div class="title-divider"></div>
          <p class="title-desc">
            Step into the role of an <strong>Operational Logistics Historian</strong>. Iron river booms and fortified citadels block the eastern river—coordinate three independent desert columns so they cross the Kyzylkum Desert and arrive together inside the target window.
          </p>
          <div class="title-pillars">
            <div class="pillar-chip">
              <strong>3 COLUMNS</strong>
              Synchronize arrival inside Days 14–16
            </div>
            <div class="pillar-chip">
              <strong>OASIS WATER</strong>
              Balance water budgets &amp; rationing
            </div>
            <div class="pillar-chip">
              <strong>RELAY SCOUTS</strong>
              Outsmart sandstorms &amp; border patrols
            </div>
          </div>
          <button id="btn-start-campaign" class="btn-primary">Begin Campaign</button>
        </div>
      </div>
    `;
  }

  private renderColumnDrawer(snap: CampaignSnapshot, col: CampaignSnapshot['columns'][number]): string {
    if (this.drawerCollapsed) {
      return `
        <button id="btn-expand-drawer" class="icon-btn interactive" style="margin-left:auto;">
          Orders: ${col.shortName}
        </button>
      `;
    }

    const daysOfWater = col.dailyWaterUse > 0 ? Math.floor(col.water / col.dailyWaterUse) : 99;
    const nextOasis = this.engine.getNextUnscoutedOasis(col.id);
    const colPos = getColumnPosition(col);
    const scoutRisk = nextOasis
      ? this.engine.estimateInterceptRisk(colPos, nextOasis.pos)
      : 'low';
    const canDispatch = snap.dispatchesAvailableToday > 0 && col.arrivedDay === null;

    const statusTags: string[] = [];
    if (col.arrivedDay !== null) statusTags.push(`Arrived Day ${col.arrivedDay}`);
    if (col.inSandstorm) statusTags.push('In Sandstorm!');
    if (col.delayedByPatrol) statusTags.push('Patrol Delay');
    if (col.syncBonusDays > 0) statusTags.push('Synced Boost');

    return `
      <div id="column-drawer" class="interactive">
        <div class="drawer-header">
          <div class="drawer-title">
            <span class="col-dot" style="background:${col.color};"></span>
            ${col.name}
          </div>
          <button class="drawer-close" id="btn-collapse-drawer" title="Minimize Orders">−</button>
        </div>

        <div class="stat-grid">
          <div class="stat-box">
            <span class="lbl">Water Reserve</span>
            <span class="val" style="color:${col.water < 30 ? '#FF8E82' : '#9EE8FF'};">${Math.round(col.water)}% (${daysOfWater}d left)</span>
          </div>
          <div class="stat-box">
            <span class="lbl">Projected Arrival</span>
            <span class="val" style="color:${
              col.projectedArrivalDay >= TARGET_WINDOW_START && col.projectedArrivalDay <= TARGET_WINDOW_END
                ? '#7CF2C2'
                : '#FFD17A'
            };">Day ${col.projectedArrivalDay}</span>
          </div>
          <div class="stat-box">
            <span class="lbl">Daily Water Use</span>
            <span class="val">-${col.dailyWaterUse} / day</span>
          </div>
          <div class="stat-box">
            <span class="lbl">Morale</span>
            <span class="val">${Math.round(col.morale)}%</span>
          </div>
        </div>

        <div class="control-section">
          <div class="control-label">
            <span>March Pace</span>
            <span>${statusTags.length ? statusTags.join(' • ') : `Speed ${col.dailySpeed.toFixed(2)}`}</span>
          </div>
          <div class="seg-group">
            <button class="seg-btn ${col.pace === 'hold' ? 'active' : ''}" data-pace="hold" ${col.arrivedDay !== null ? 'disabled' : ''}>Hold</button>
            <button class="seg-btn ${col.pace === 'normal' ? 'active' : ''}" data-pace="normal" ${col.arrivedDay !== null ? 'disabled' : ''}>March</button>
            <button class="seg-btn ${col.pace === 'forced' ? 'active' : ''}" data-pace="forced" ${col.arrivedDay !== null ? 'disabled' : ''}>Forced</button>
          </div>
        </div>

        <div class="control-section">
          <button id="btn-rationing" class="ration-toggle ${col.rationing ? 'active' : ''}" ${col.arrivedDay !== null ? 'disabled' : ''}>
            <span>Water Rationing (-35% use)</span>
            <span>${col.rationing ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <div class="control-section" style="margin-bottom:0;">
          <div class="control-label">
            <span>Scout Dispatches (${snap.dispatchesAvailableToday} left today)</span>
            <span>Risk: ${scoutRisk.toUpperCase()}</span>
          </div>
          <div class="dispatch-row">
            <button id="btn-scout-oasis" class="dispatch-btn" ${!canDispatch || !nextOasis ? 'disabled' : ''}>
              Scout Oasis
            </button>
            <button id="btn-sync-relay" class="dispatch-btn" ${!canDispatch ? 'disabled' : ''}>
              Sync Relay
            </button>
          </div>
          <div class="drawer-hint">
            ${
              col.inSandstorm
                ? 'Sandstorm active! Switch to Hold to shelter and prevent extra water loss.'
                : nextOasis
                ? `Next oasis ahead: ${nextOasis.name} (${nextOasis.scouted ? `${Math.round(nextOasis.remainingWater)} water` : 'unscouted'}).`
                : 'All oases on this route surveyed.'
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderTimelinePanel(snap: CampaignSnapshot): string {
    const winLeftPct = ((TARGET_WINDOW_START - 1) / (MAX_CAMPAIGN_DAYS - 1)) * 100;
    const winWidthPct = ((TARGET_WINDOW_END - TARGET_WINDOW_START + 1) / (MAX_CAMPAIGN_DAYS - 1)) * 100;

    const rowsHtml = snap.columns
      .map((col) => {
        const isSelected = col.id === snap.selectedColumnId;
        const progressPct = Math.min(100, Math.max(2, col.progress * 100));
        const clampedEta = Math.min(MAX_CAMPAIGN_DAYS, Math.max(1, col.projectedArrivalDay));
        const etaPct = ((clampedEta - 1) / (MAX_CAMPAIGN_DAYS - 1)) * 100;
        const etaInWindow =
          col.projectedArrivalDay >= TARGET_WINDOW_START &&
          col.projectedArrivalDay <= TARGET_WINDOW_END;
        const waterPct = Math.max(0, Math.min(100, col.water));
        const waterBg = waterPct < 30 ? '#FF6B5E' : waterPct < 55 ? '#F2C94C' : '#47B5FF';

        return `
          <div class="track-row ${isSelected ? 'selected' : ''}" data-col="${col.id}">
            <div class="track-name">
              <span class="col-dot" style="background:${col.color};"></span>
              <span>${col.shortName}</span>
            </div>
            <div class="track-bar-outer" title="Progress ${Math.round(col.progress * 100)}% • Projected Arrival Day ${col.projectedArrivalDay}">
              <div class="target-window-band" style="left:${winLeftPct}%;width:${winWidthPct}%;"></div>
              <div class="track-progress-fill" style="width:${progressPct}%;background:${col.color};"></div>
              <div class="eta-marker" style="left:${etaPct}%;background:${etaInWindow ? '#7CF2C2' : '#FF8E82'};"></div>
            </div>
            <div class="track-meta">
              <span style="color:${etaInWindow ? '#7CF2C2' : '#FFD17A'};">${
          col.arrivedDay !== null ? `Arr D${col.arrivedDay}` : `ETA D${col.projectedArrivalDay}`
        }</span>
              <div class="water-mini"><div class="water-mini-fill" style="width:${waterPct}%;background:${waterBg};"></div></div>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div id="timeline-panel" class="interactive">
        <div class="tracks-wrap">
          <div class="tracks-header">
            <span class="tracks-title">Synchronized Date Tracks (Click a column to issue orders)</span>
            <div class="tracks-legend">
              <span>Gold Band = Days ${TARGET_WINDOW_START}–${TARGET_WINDOW_END} Target</span>
              <span>Bright Pin = Projected Arrival</span>
            </div>
          </div>
          ${rowsHtml}
          <div class="day-ruler">
            <div></div>
            <div class="ruler-ticks" style="position:relative;height:14px;display:block;">
              ${[1, 4, 7, 10, 14, 16, 18]
                .map((d) => {
                  const pct = ((d - 1) / (MAX_CAMPAIGN_DAYS - 1)) * 100;
                  const transform = d === 1 ? 'none' : d === MAX_CAMPAIGN_DAYS ? 'translateX(-100%)' : 'translateX(-50%)';
                  const color = d === 14 || d === 16 ? '#F2C94C' : '#B9CBE0';
                  return `<span style="position:absolute;left:${pct}%;transform:${transform};color:${color};">D${d}</span>`;
                })
                .join('')}
            </div>
            <div></div>
          </div>
        </div>
        <div class="advance-col">
          <button id="btn-advance-day">Advance Day &rarr;</button>
          <div class="advance-sub">Day ${snap.day} &rarr; Day ${Math.min(snap.maxDays, snap.day + 1)}</div>
        </div>
      </div>
    `;
  }

  private renderTutorialModal(stepIndex: number): string {
    const step = TUTORIAL_STEPS[stepIndex] ?? TUTORIAL_STEPS[0];
    const isLast = stepIndex >= TUTORIAL_STEPS.length - 1;
    return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-kicker">Interactive Tutorial • Step ${step.step} of ${step.total}</div>
          <h2 class="modal-title">${step.title}</h2>
          <div class="modal-body">${step.body}</div>
          <div class="realworld-box">
            <strong>Historian Tip</strong>
            ${step.tip}
          </div>
          <div class="modal-actions">
            <button id="btn-tut-skip" class="btn-modal-ghost">Skip Tutorial</button>
            <button id="btn-tut-next" class="btn-modal-primary">${isLast ? 'Start Planning' : 'Next Step'}</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderConceptModal(snap: CampaignSnapshot): string {
    const p = snap.activePopup;
    if (!p) return '';
    return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-kicker">${p.kicker}</div>
          <h2 class="modal-title">${p.title}</h2>
          <div class="modal-body">${p.body}</div>
          <div class="realworld-box">
            <strong>Real-World Logistics Connection</strong>
            ${p.realWorld.replace(/^Real-World Connection:\s*/i, '')}
          </div>
          <div class="modal-actions">
            <button id="btn-popup-close" class="btn-modal-primary">Got It</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderLedgerModal(snap: CampaignSnapshot): string {
    const rows = snap.columns
      .map((col) => {
        const reserveDays = col.dailyWaterUse > 0 ? Math.floor(col.water / col.dailyWaterUse) : 99;
        const nextOasis = snap.oases.find((o) => o.columnId === col.id && !o.visited);
        return `
          <tr>
            <td><strong>${col.name}</strong></td>
            <td>${Math.round(col.water)}% (${reserveDays}d)</td>
            <td>-${col.dailyWaterUse}/d ${col.rationing ? '(Rationed)' : ''}</td>
            <td>${nextOasis ? `${nextOasis.name} (${nextOasis.scouted ? `${Math.round(nextOasis.remainingWater)}w` : '?'})` : 'None left'}</td>
            <td><strong>Day ${col.projectedArrivalDay}</strong></td>
          </tr>
        `;
      })
      .join('');

    const glossary = GLOSSARY_ENTRIES.map(
      (g) => `<div class="glossary-item"><strong>${g.term}</strong>${g.definition}</div>`
    ).join('');

    return `
      <div class="modal-backdrop">
        <div class="modal-card wide">
          <div class="modal-kicker">Operational Logistics Workflow • Day ${snap.day} Sync Check</div>
          <h2 class="modal-title">Logistics Ledger &amp; Historian Glossary</h2>
          <div class="modal-body" style="margin-bottom:10px;">
            Current Arrival Spread: <strong>${snap.syncSpread} day${snap.syncSpread === 1 ? '' : 's'}</strong> (Target: ≤ 2 days inside Days ${snap.targetWindowStart}–${snap.targetWindowEnd}).
          </div>
          <table class="ledger-table">
            <thead>
              <tr>
                <th>Column</th>
                <th>Water Reserve</th>
                <th>Burn Rate</th>
                <th>Next Oasis</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="modal-kicker" style="margin-top:10px;">Plain-Language Logistics Glossary</div>
          <div class="glossary-grid">${glossary}</div>
          <div class="modal-actions" style="margin-top:14px;">
            <button id="btn-ledger-close" class="btn-modal-primary">Return to Map</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderEndModal(snap: CampaignSnapshot): string {
    const isWin = snap.screen === 'victory';
    const avgWater = Math.round(snap.columns.reduce((s, c) => s + c.water, 0) / 3);
    return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-kicker">${isWin ? 'Campaign Complete • Historical Analysis' : 'Campaign Halted • Logistics Review'}</div>
          <h2 class="modal-title">${snap.endReason}</h2>
          <div class="modal-body">${snap.endSummary}</div>
          <div class="realworld-box">
            <strong>Historian Report • Score: ${snap.score}</strong>
            Final Sync Spread: ${snap.syncSpread} days • Avg Water Remaining: ${avgWater}% • Completed on Day ${snap.day}.
            <br/>In real-world operations—from emergency relief convoys to global supply chains—synchronizing independent teams around shared resource limits is what turns an impossible barrier into a coordinated success.
          </div>
          <div class="modal-actions">
            <button id="btn-replay" class="btn-modal-primary">Replay Campaign</button>
          </div>
        </div>
      </div>
    `;
  }

  private bindEvents(snap: CampaignSnapshot): void {
    this.root.querySelector('#btn-ledger')?.addEventListener('click', () => {
      this.engine.setLedgerOpen(true);
    });
    this.root.querySelector('#btn-sync-pill')?.addEventListener('click', () => {
      this.engine.setLedgerOpen(true);
    });
    this.root.querySelector('#btn-tutorial')?.addEventListener('click', () => {
      this.engine.openTutorial();
    });
    this.root.querySelector('#btn-mute')?.addEventListener('click', () => {
      this.sound.toggleMute();
      this.render(this.lastSnapshot);
    });

    this.root.querySelector('#btn-collapse-drawer')?.addEventListener('click', () => {
      this.drawerCollapsed = true;
      this.render(this.lastSnapshot);
    });
    this.root.querySelector('#btn-expand-drawer')?.addEventListener('click', () => {
      this.drawerCollapsed = false;
      this.render(this.lastSnapshot);
    });

    // Pace buttons
    this.root.querySelectorAll<HTMLButtonElement>('[data-pace]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pace = btn.dataset.pace as PaceMode;
        this.engine.setColumnPace(snap.selectedColumnId, pace);
      });
    });

    // Water rationing toggle
    this.root.querySelector('#btn-rationing')?.addEventListener('click', () => {
      this.engine.toggleRationing(snap.selectedColumnId);
    });

    // Scout dispatches
    this.root.querySelector('#btn-scout-oasis')?.addEventListener('click', () => {
      this.engine.sendScoutDispatch(snap.selectedColumnId, 'scout_oasis');
    });
    this.root.querySelector('#btn-sync-relay')?.addEventListener('click', () => {
      this.engine.sendScoutDispatch(snap.selectedColumnId, 'sync_relay');
    });

    // Timeline row selection
    this.root.querySelectorAll<HTMLElement>('.track-row[data-col]').forEach((row) => {
      row.addEventListener('click', () => {
        const colId = row.dataset.col as ColumnId;
        this.drawerCollapsed = false;
        this.engine.selectColumn(colId);
      });
    });

    // Advance Day
    this.root.querySelector('#btn-advance-day')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.engine.advanceDay();
    });

    // Tutorial modal buttons
    this.root.querySelector('#btn-tut-next')?.addEventListener('click', () => {
      this.engine.advanceTutorial();
    });
    this.root.querySelector('#btn-tut-skip')?.addEventListener('click', () => {
      this.engine.skipTutorial();
    });

    // Concept popup close
    this.root.querySelector('#btn-popup-close')?.addEventListener('click', () => {
      this.engine.dismissPopup();
    });

    // Ledger close
    this.root.querySelector('#btn-ledger-close')?.addEventListener('click', () => {
      this.engine.setLedgerOpen(false);
    });

    // Replay
    this.root.querySelector('#btn-replay')?.addEventListener('click', () => {
      this.engine.replayCampaign();
    });
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
  }
}
