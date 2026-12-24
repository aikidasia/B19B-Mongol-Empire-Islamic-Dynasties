import { HISTORICAL_CASES } from '../data/cases';
import { CONCEPT_WIZARDS, GLOSSARY_TERMS } from '../data/glossary';
import { DeskAmbient } from '../canvas/DeskAmbient';
import { SoundManager } from '../audio/SoundManager';
import { GameState } from '../game/GameState';
import { CaseData, Claim, SealVerdict, ToolTab } from '../types';

const SEAL_META: Record<SealVerdict, { label: string; img: string; color: string; shortDesc: string }> = {
  credible: {
    label: 'Credible',
    img: 'assets/sprites/seal_credible.png',
    color: '#2e7d4f',
    shortDesc: 'Supported by logistics, terrain, or independent records'
  },
  exaggerated: {
    label: 'Exaggerated',
    img: 'assets/sprites/seal_exaggerated.png',
    color: '#b02a24',
    shortDesc: 'Disproved by food math, physical space, or rhetoric'
  },
  disputed: {
    label: 'Disputed',
    img: 'assets/sprites/seal_disputed.png',
    color: '#c28520',
    shortDesc: 'Secondhand rumor or lacks independent verification'
  }
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderGlossaryMarkup(text: string): string {
  const escaped = escapeHtml(text);
  return escaped.replace(/\[\[([a-z0-9_]+)\|([^\]]+)\]\]/gi, (_m, id: string, label: string) => {
    return `<button type="button" class="glossary-term-btn" data-glossary-id="${id}" title="Click for definition">${label}</button>`;
  });
}

function formatNum(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

export class ScriptoriumUI {
  private root: HTMLElement;
  private state: GameState;
  private sound: SoundManager;
  private desk: DeskAmbient;

  private activeGlossaryId: string | null = null;
  private glossaryDrawerOpen = false;
  private casePickerOpen = false;
  private shownHintClaimId: string | null = null;
  private lastSealFeedback: { text: string; tone: 'good' | 'info' } | null = null;

  constructor(root: HTMLElement, state: GameState, sound: SoundManager, desk: DeskAmbient) {
    this.root = root;
    this.state = state;
    this.sound = sound;
    this.desk = desk;

    this.root.addEventListener('click', (e) => this.handleClick(e));
    this.root.addEventListener('input', (e) => this.handleInput(e));
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    this.render();
  }

  public render(): void {
    if (this.state.screen === 'title') {
      this.root.innerHTML = this.renderTitleScreen();
      return;
    }

    const c = this.state.getCurrentCase();
    const allClaims = this.state.getAllClaims(c);
    const sealedCount = Object.keys(this.state.seals).length;

    const modalHtml =
      this.state.screen === 'verdict' && this.state.lastResult
        ? this.renderVerdictModal(c)
        : this.state.screen === 'complete'
        ? this.renderCompleteModal()
        : this.state.wizardQueue.length > 0
        ? this.renderConceptWizardModal(this.state.wizardQueue[0])
        : this.glossaryDrawerOpen
        ? this.renderGlossaryDrawer()
        : this.casePickerOpen
        ? this.renderCasePickerModal()
        : this.activeGlossaryId && GLOSSARY_TERMS[this.activeGlossaryId]
        ? this.renderGlossaryPopover(this.activeGlossaryId)
        : '';

    const modalOpen = modalHtml.length > 0;

    let html = `
      <div class="desk-shell ${modalOpen ? 'modal-hidden' : ''}" ${modalOpen ? 'aria-hidden="true"' : ''}>
        ${this.renderTopHud(c, sealedCount, allClaims.length)}
        ${this.renderTutorialBanner()}
        <div class="mobile-switcher" role="tablist" aria-label="Desk sections">
          <button type="button" class="mobile-tab ${this.state.mobileView === 'manuscripts' ? 'active' : ''}" data-action="mobile-view" data-view="manuscripts">
            Manuscripts (${sealedCount}/${allClaims.length})
          </button>
          <button type="button" class="mobile-tab ${this.state.mobileView === 'tools' ? 'active' : ''}" data-action="mobile-view" data-view="tools">
            Evidence Tools
          </button>
          <button type="button" class="mobile-tab ${this.state.mobileView === 'verdict' ? 'active' : ''}" data-action="mobile-view" data-view="verdict">
            Final Verdict
          </button>
        </div>

        <main class="desk-workspace view-${this.state.mobileView}">
          <section class="manuscripts-pane" aria-label="Primary Source Manuscripts">
            <div class="pane-header">
              <div class="pane-title-wrap">
                <h2 class="pane-title">Primary Source Manuscripts</h2>
                <p class="pane-sub">${escapeHtml(c.briefing)}</p>
              </div>
            </div>
            <div class="manuscript-grid count-${c.sources.length}">
              ${c.sources.map((src) => this.renderManuscriptStrip(src)).join('')}
            </div>
          </section>

          <section class="workbench-pane" aria-label="Evidence Workbench">
            <div class="tool-tabs" role="tablist">
              ${this.renderToolTabBtn(c, 'rations', 'Grain Math')}
              ${this.renderToolTabBtn(c, 'terrain', 'Terrain & Map')}
              ${this.renderToolTabBtn(c, 'matrix', 'Cross-Check')}
              ${this.renderToolTabBtn(c, 'verdict', 'Final Verdict', sealedCount === allClaims.length)}
            </div>
            <div class="tool-body">
              ${this.renderActiveTool(c, sealedCount, allClaims.length)}
            </div>
          </section>
        </main>
      </div>
      ${modalHtml}
    `;

    this.root.innerHTML = html;
  }

  private renderTitleScreen(): string {
    const completedCount = Object.keys(this.state.save.completedCases).length;
    const ctaLabel = completedCount > 0 ? 'Continue Ledger' : 'Begin Investigation';
    return `
      <div class="title-overlay">
        <div class="title-card">
          <div class="title-crest-row">
            <img src="assets/sprites/seal_credible.png" alt="" class="title-seal" />
            <img src="assets/sprites/historian_portrait.png" alt="Lead Historian" class="title-portrait" />
            <img src="assets/sprites/seal_exaggerated.png" alt="" class="title-seal" />
          </div>
          <div class="title-eyebrow">Historiography &amp; Primary Source Desk</div>
          <h1 class="game-title">The Chronicler’s Ledger</h1>
          <p class="title-tagline">
            Step into the medieval scriptorium as Lead Historian. Compare conflicting chronicles against grain-ration math, battlefield terrain, and archaeology to separate fact from exaggeration.
          </p>

          <div class="title-actions">
            <button type="button" class="btn-primary btn-hero" data-action="start-game" id="start-game-btn">
              ${ctaLabel}
            </button>
          </div>

          <div class="title-cases-strip">
            ${HISTORICAL_CASES.map((c, idx) => {
              const res = this.state.save.completedCases[c.id];
              return `
                <button type="button" class="title-case-pill ${res ? 'done' : ''}" data-action="pick-case" data-case-index="${idx}">
                  <span class="case-pill-roman">${c.roman} · ${c.year}</span>
                  <span class="case-pill-name">${escapeHtml(c.title)}</span>
                  <span class="case-pill-status">${res ? `✓ ${res.rankTitle}` : idx === 0 ? 'Tutorial Case' : 'Ready'}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  private renderTopHud(c: CaseData, sealed: number, total: number): string {
    const muted = this.sound.isMuted();
    return `
      <header class="top-hud">
        <div class="hud-left">
          <button type="button" class="hud-btn hud-cases-btn" data-action="open-cases" title="Switch Case">
            Cases
          </button>
          <div class="hud-case-meta">
            <span class="hud-case-roman">${c.roman} · ${c.year}</span>
            <h1 class="hud-case-title">${escapeHtml(c.title)}</h1>
          </div>
        </div>
        <div class="hud-right">
          <div class="hud-stat" title="Claims fact-checked with wax seals">
            <span class="hud-stat-label">Seals</span>
            <span class="hud-stat-val">${sealed}/${total}</span>
          </div>
          <div class="hud-stat" title="Total Historian Score">
            <span class="hud-stat-label">Score</span>
            <span class="hud-stat-val">${formatNum(this.state.save.totalScore)}</span>
          </div>
          <button type="button" class="hud-btn" data-action="open-glossary">Glossary</button>
          <button type="button" class="hud-btn" data-action="toggle-mute" aria-label="Toggle Sound">
            ${muted ? 'Sound: Off' : 'Sound: On'}
          </button>
        </div>
      </header>
    `;
  }

  private renderTutorialBanner(): string {
    if (this.state.currentCaseIndex !== 0 || this.state.tutorialStep >= 4) return '';
    const steps = [
      'Step 1 of 4 — Read the Manuscripts: Tap any underlined glossary word or click a highlighted claim below to inspect it.',
      'Step 2 of 4 — Check the Grain Math: In the Grain Math tool, press "Test Aldwin (60,000)" and "Test Tamsin (3,800)" to see who the food supply supports!',
      'Step 3 of 4 — Stamp Wax Seals: Press Credible, Exaggerated, or Disputed wax seals onto each claim on the parchment strips.',
      'Step 4 of 4 — Submit Verdict: Open the Final Verdict tab, dial in your realistic army count, and click Submit Historian’s Report!'
    ];
    const text = steps[this.state.tutorialStep] ?? steps[0];
    return `
      <div class="tutorial-banner" role="status">
        <img src="assets/sprites/historian_portrait.png" alt="" class="tutorial-avatar" />
        <div class="tutorial-text">${escapeHtml(text)}</div>
        <button type="button" class="btn-subtle btn-xs" data-action="skip-tutorial">Skip Guide</button>
      </div>
    `;
  }

  private renderManuscriptStrip(src: CaseData['sources'][number]): string {
    return `
      <article class="manuscript-card">
        <div class="manuscript-header">
          <div>
            <h3 class="manuscript-author">${escapeHtml(src.author)}</h3>
            <div class="manuscript-role">${escapeHtml(src.role)} · <span>${escapeHtml(src.origin)}</span></div>
          </div>
        </div>
        <div class="manuscript-bias">
          <strong>Source Context:</strong> ${escapeHtml(src.perspectiveNote)}
        </div>
        <p class="manuscript-excerpt">${renderGlossaryMarkup(src.excerpt)}</p>
        <div class="claims-list">
          ${src.claims.map((cl) => this.renderClaimCard(cl)).join('')}
        </div>
      </article>
    `;
  }

  private renderClaimCard(cl: Claim): string {
    const isSelected = this.state.selectedClaimId === cl.id;
    const currentSeal = this.state.seals[cl.id];
    const hintOpen = this.shownHintClaimId === cl.id;
    const sealBadge = currentSeal
      ? `<span class="stamped-pill seal-${currentSeal}">
           <img src="${SEAL_META[currentSeal].img}" alt="" class="mini-seal-img" />
           ${SEAL_META[currentSeal].label}
         </span>`
      : `<span class="stamped-pill unstamped">Unchecked</span>`;

    return `
      <div class="claim-card ${isSelected ? 'selected' : ''} ${currentSeal ? 'sealed' : ''}" data-action="select-claim" data-claim-id="${cl.id}">
        <div class="claim-top">
          <span class="claim-metric">${escapeHtml(cl.metricLabel)}: <strong>${escapeHtml(cl.claimedValue)}</strong></span>
          ${sealBadge}
        </div>
        <div class="claim-quote">${escapeHtml(cl.quote)}</div>
        <div class="claim-actions-row">
          <div class="seal-btn-group" role="group" aria-label="Stamp wax seal">
            ${(['credible', 'exaggerated', 'disputed'] as SealVerdict[])
              .map(
                (v) => `
              <button type="button"
                class="seal-stamp-btn ${currentSeal === v ? 'active' : ''} seal-type-${v}"
                data-action="stamp-seal"
                data-claim-id="${cl.id}"
                data-verdict="${v}"
                title="${SEAL_META[v].shortDesc}">
                <img src="${SEAL_META[v].img}" alt="" class="btn-seal-icon" />
                <span>${SEAL_META[v].label}</span>
              </button>
            `
              )
              .join('')}
          </div>
          <button type="button" class="hint-toggle-btn" data-action="toggle-hint" data-claim-id="${cl.id}">
            ${hintOpen ? 'Hide Hint' : 'Hint'}
          </button>
        </div>
        ${hintOpen ? `<div class="claim-hint-box"><strong>Scholar’s Hint:</strong> ${escapeHtml(cl.hint)}</div>` : ''}
      </div>
    `;
  }

  private renderToolTabBtn(c: CaseData, tab: ToolTab, label: string, pulse = false): string {
    const unlocked = c.unlockedTools.includes(tab);
    const active = this.state.activeTab === tab;
    if (!unlocked) {
      return `<button type="button" class="tool-tab locked" disabled title="Unlocks in a later case">🔒 ${label}</button>`;
    }
    return `
      <button type="button" class="tool-tab ${active ? 'active' : ''} ${pulse ? 'pulse-ready' : ''}" data-action="select-tab" data-tab="${tab}">
        ${label}
      </button>
    `;
  }

  private renderActiveTool(c: CaseData, sealed: number, total: number): string {
    if (this.state.activeTab === 'rations') {
      return this.renderRationsTool(c);
    }
    if (this.state.activeTab === 'terrain') {
      return this.renderTerrainTool(c);
    }
    if (this.state.activeTab === 'matrix') {
      return this.renderMatrixTool(c);
    }
    return this.renderVerdictTool(c, sealed, total);
  }

  private renderRationsTool(c: CaseData): string {
    const cfg = c.rationConfig;
    const soldierLbs = this.state.rationSoldiers * cfg.lbsPerSoldierDay * this.state.rationDays;
    const horseLbs = this.state.rationHorses * cfg.lbsPerHorseDay * this.state.rationDays;
    const totalNeeded = soldierLbs + horseLbs;
    const available = cfg.availableSupplyLbs;
    const ratio = totalNeeded / Math.max(1, available);
    const feasible = totalNeeded <= available * 1.12;
    const barPct = Math.min(100, Math.round(ratio * 100));

    return `
      <div class="tool-panel">
        <div class="tool-intro-box">
          <div class="tool-heading">Grain-Ration Logistics Calculator</div>
          <p class="tool-desc">${escapeHtml(cfg.supplySourceDesc)}</p>
        </div>

        <div class="preset-row">
          ${cfg.presets
            .map(
              (p, idx) => `
            <button type="button" class="btn-brass-sm" data-action="apply-preset" data-preset-index="${idx}">
              ${escapeHtml(p.label)}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="calc-sliders">
          <label class="calc-field">
            <div class="calc-label-row">
              <span>Soldiers (2 lbs grain/day)</span>
              <strong>${formatNum(this.state.rationSoldiers)}</strong>
            </div>
            <input type="range" min="500" max="100000" step="100" value="${this.state.rationSoldiers}" data-input="ration-soldiers" />
          </label>

          <label class="calc-field">
            <div class="calc-label-row">
              <span>Horses Fed from Carts (20 lbs/day)</span>
              <strong>${formatNum(this.state.rationHorses)}</strong>
            </div>
            <input type="range" min="0" max="40000" step="50" value="${this.state.rationHorses}" data-input="ration-horses" />
          </label>

          <label class="calc-field">
            <div class="calc-label-row">
              <span>Campaign Duration (Days)</span>
              <strong>${this.state.rationDays} days</strong>
            </div>
            <input type="range" min="1" max="14" step="1" value="${this.state.rationDays}" data-input="ration-days" />
          </label>
        </div>

        <div class="calc-readout ${feasible ? 'feasible' : 'impossible'}">
          <div class="readout-status">
            ${feasible ? '✓ LOGISTICALLY FEASIBLE' : '✕ IMPOSSIBLE SUPPLY DEFICIT'}
          </div>
          <div class="readout-math">
            <div>Soldiers Need: <strong>${formatNum(soldierLbs)} lbs</strong></div>
            <div>Horses Need: <strong>${formatNum(horseLbs)} lbs</strong></div>
            <div>Total Required: <strong>${formatNum(totalNeeded)} lbs</strong> vs. Available <strong>${formatNum(available)} lbs</strong></div>
          </div>
          <div class="meter-track">
            <div class="meter-fill ${feasible ? 'ok' : 'over'}" style="width: ${barPct}%"></div>
          </div>
          <div class="readout-summary">
            ${
              feasible
                ? `Available supplies cover this force (${Math.round(ratio * 100)}% of stock used).`
                : `Requires ${ratio.toFixed(1)}× more food than the supply train can carry!`
            }
          </div>
        </div>

        ${
          this.lastSealFeedback
            ? `<div class="micro-feedback tone-${this.lastSealFeedback.tone}">${escapeHtml(this.lastSealFeedback.text)}</div>`
            : ''
        }
      </div>
    `;
  }

  private renderTerrainTool(c: CaseData): string {
    const t = c.terrainConfig;
    const minCamp = t.campAcres && t.soldiersPerAcreMin ? t.campAcres * t.soldiersPerAcreMin : 0;
    const maxCamp = t.campAcres && t.soldiersPerAcreMax ? t.campAcres * t.soldiersPerAcreMax : 0;

    return `
      <div class="tool-panel">
        <div class="terrain-top">
          <img src="${t.mapImage}" alt="${escapeHtml(t.mapTitle)}" class="battle-map-img" />
          <div>
            <div class="tool-heading">${escapeHtml(t.mapTitle)}</div>
            <p class="tool-desc">${escapeHtml(t.terrainSummary)}</p>
          </div>
        </div>

        ${
          t.passWidthYards
            ? `
          <div class="evidence-card">
            <div class="evidence-card-title">Terrain Carrying Capacity Math</div>
            <ul class="evidence-list">
              <li><strong>Measured Gorge Width:</strong> ${t.passWidthYards} yards between sheer rock walls</li>
              <li><strong>Combat Frontage:</strong> ~10–12 soldiers abreast max</li>
              <li><strong>Physical Deployment Ceiling:</strong> ~${formatNum(t.maxDeploymentEstimate ?? 2800)} soldiers in ambush positions</li>
            </ul>
          </div>
        `
            : ''
        }

        ${
          t.archaeologyEnabled && t.campAcres
            ? `
          <div class="evidence-card arch-card">
            <div class="evidence-card-title">Archaeological Camp Survey</div>
            <div class="arch-formula">
              <strong>${t.campAcres} excavated acres</strong> × (${t.soldiersPerAcreMin}–${t.soldiersPerAcreMax} troops/acre)
              = <span class="arch-result">${formatNum(minCamp)} – ${formatNum(maxCamp)} soldiers</span>
            </div>
            <ul class="evidence-list">
              ${(t.archaeologyFindings ?? []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  private renderMatrixTool(c: CaseData): string {
    return `
      <div class="tool-panel">
        <div class="tool-intro-box">
          <div class="tool-heading">Cross-Reference Matrix</div>
          <p class="tool-desc">Compare every chronicler’s claim side-by-side against physical &amp; logistical evidence to spot contradictions.</p>
        </div>
        <div class="matrix-scroll">
          <table class="xref-table">
            <thead>
              <tr>
                <th>Topic</th>
                ${c.sources.map((s) => `<th>${escapeHtml(s.author.split(' ')[0] + ' ' + (s.author.split(' ')[1] ?? ''))}</th>`).join('')}
                <th>Physical Proof</th>
              </tr>
            </thead>
            <tbody>
              ${c.crossRefRows
                .map(
                  (row) => `
                <tr class="xref-row status-${row.status}">
                  <td><strong>${escapeHtml(row.topic)}</strong></td>
                  ${c.sources.map((s) => `<td>${escapeHtml(row.sourceValues[s.id] ?? '—')}</td>`).join('')}
                  <td class="proof-cell">${escapeHtml(row.physicalEvidence)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  private renderVerdictTool(c: CaseData, sealed: number, total: number): string {
    const v = c.verdictConfig;
    const allSealed = sealed >= total;

    return `
      <div class="tool-panel verdict-panel">
        <div class="tool-intro-box">
          <div class="tool-heading">Lead Historian’s Verdict Ledger</div>
          <p class="tool-desc">${escapeHtml(c.targetQuestion)}</p>
        </div>

        <div class="checklist-pill ${allSealed ? 'ready' : 'pending'}">
          ${
            allSealed
              ? `✓ All ${total} manuscript claims stamped with wax seals!`
              : `⚠ ${sealed} of ${total} manuscript claims sealed (stamp all claims for full credit)`
          }
        </div>

        <div class="estimate-box">
          <div class="estimate-number">${formatNum(this.state.estimateValue)} <span>${escapeHtml(v.unitLabel)}</span></div>
          <input
            type="range"
            min="${v.minEstimate}"
            max="${v.maxEstimate}"
            step="${v.step}"
            value="${this.state.estimateValue}"
            data-input="verdict-estimate"
            class="verdict-slider"
          />
          <div class="estimate-bounds">
            <span>${formatNum(v.minEstimate)}</span>
            <div class="fine-tune-row">
              <button type="button" class="btn-brass-xs" data-action="nudge-estimate" data-delta="${-v.step}">−${v.step}</button>
              <button type="button" class="btn-brass-xs" data-action="nudge-estimate" data-delta="${v.step}">+${v.step}</button>
            </div>
            <span>${formatNum(v.maxEstimate)}</span>
          </div>
        </div>

        <button type="button" class="btn-primary btn-submit-verdict" data-action="submit-verdict">
          Seal &amp; Submit Historian’s Report
        </button>
      </div>
    `;
  }

  private renderConceptWizardModal(conceptId: string): string {
    const w = CONCEPT_WIZARDS[conceptId];
    if (!w) return '';
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="wizard-title">
        <div class="parchment-modal wizard-modal">
          <div class="wizard-top">
            <img src="assets/sprites/historian_portrait.png" alt="Lead Historian" class="wizard-portrait" />
            <div>
              <span class="wizard-badge">${escapeHtml(w.badge)}</span>
              <h2 id="wizard-title" class="modal-title">${escapeHtml(w.title)}</h2>
            </div>
          </div>
          <p class="modal-lead">${escapeHtml(w.intro)}</p>
          <div class="wizard-rule-box">
            <strong>How It Works:</strong> ${escapeHtml(w.keyRule)}
          </div>
          <div class="wizard-example">
            <strong>Example:</strong> ${escapeHtml(w.example)}
          </div>
          <div class="wizard-realworld">
            <strong>Real-Life Connection:</strong> ${escapeHtml(w.realWorldLink)}
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-primary" data-action="dismiss-wizard">
              Understood — Open Desk
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private renderVerdictModal(c: CaseData): string {
    const r = this.state.lastResult;
    if (!r) return '';
    const allClaims = this.state.getAllClaims(c);
    const hasNext = this.state.currentCaseIndex + 1 < HISTORICAL_CASES.length;

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="verdict-title">
        <div class="parchment-modal verdict-modal">
          <div class="verdict-banner">
            <img src="assets/sprites/historian_portrait.png" alt="" class="wizard-portrait" />
            <div>
              <div class="wizard-badge">${c.roman} Complete · Rank Earned</div>
              <h2 id="verdict-title" class="modal-title">${escapeHtml(r.rankTitle)} (${formatNum(r.totalPoints)} pts)</h2>
            </div>
          </div>

          <div class="verdict-stats-grid">
            <div class="vstat-card">
              <div class="vstat-label">Wax Seals Accurate</div>
              <div class="vstat-val">${r.sealScore} / ${r.sealTotal}</div>
            </div>
            <div class="vstat-card">
              <div class="vstat-label">Your Estimate</div>
              <div class="vstat-val">${formatNum(r.estimateSubmitted)}</div>
            </div>
            <div class="vstat-card">
              <div class="vstat-label">Reconciled Range</div>
              <div class="vstat-val">${formatNum(c.verdictConfig.closeRange[0])}–${formatNum(c.verdictConfig.closeRange[1])}</div>
            </div>
          </div>

          <div class="verdict-claims-review">
            <div class="review-heading">Claim-by-Claim Audit</div>
            ${allClaims
              .map((cl) => {
                const chosen = this.state.seals[cl.id];
                const ok = chosen === cl.correctSeal;
                return `
                <div class="review-row ${ok ? 'ok' : 'miss'}">
                  <div class="review-row-top">
                    <strong>${ok ? '✓' : '✕'} ${escapeHtml(cl.metricLabel)}:</strong>
                    <span>Correct Seal: <em>${SEAL_META[cl.correctSeal].label}</em></span>
                  </div>
                  <div class="review-exp">${escapeHtml(cl.explanation)}</div>
                </div>
              `;
              })
              .join('')}
          </div>

          <div class="historian-note-box">
            <div class="note-title">${escapeHtml(c.historianNoteTitle)}</div>
            <p>${escapeHtml(c.historianNoteBody)}</p>
            <div class="note-skill"><strong>Everyday Skill:</strong> ${escapeHtml(c.realWorldSkill)}</div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-subtle" data-action="retry-case">Re-Examine Case</button>
            ${
              hasNext
                ? `<button type="button" class="btn-primary" data-action="next-case">Next Investigation →</button>`
                : `<button type="button" class="btn-primary" data-action="finish-ledger">View Master Diploma</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderCompleteModal(): string {
    const overallRank = this.state.getOverallRank();
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true">
        <div class="parchment-modal complete-modal">
          <div class="title-crest-row">
            <img src="assets/sprites/seal_credible.png" alt="" class="title-seal" />
            <img src="assets/sprites/historian_portrait.png" alt="" class="title-portrait" />
            <img src="assets/sprites/seal_disputed.png" alt="" class="title-seal" />
          </div>
          <div class="wizard-badge">All Four Historical Audits Completed</div>
          <h2 class="modal-title">${escapeHtml(overallRank)}</h2>
          <p class="modal-lead">
            Final Ledger Score: <strong>${formatNum(this.state.save.totalScore)} / 4,000</strong>.
            You reconciled medieval chronicles using grain-ration math, terrain carrying capacity, archaeological camp surveys, and cross-reference matrices!
          </p>
          <div class="modal-footer">
            <button type="button" class="btn-subtle" data-action="open-cases">Replay Any Case</button>
            <button type="button" class="btn-primary" data-action="return-title">Return to Title Desk</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderGlossaryPopover(termId: string): string {
    const t = GLOSSARY_TERMS[termId];
    return `
      <div class="modal-backdrop light" data-action="close-popover" role="dialog" aria-modal="true">
        <div class="parchment-modal glossary-pop" onclick="event.stopPropagation()">
          <div class="wizard-badge">Scholar’s Glossary</div>
          <h2 class="modal-title">${escapeHtml(t.term)}</h2>
          <p class="modal-lead">${escapeHtml(t.shortDef)}</p>
          <div class="wizard-rule-box"><strong>Why Historians Care:</strong> ${escapeHtml(t.whyItMatters)}</div>
          <div class="wizard-realworld"><strong>Real-Life Connection:</strong> ${escapeHtml(t.realLifeConnection)}</div>
          <div class="modal-footer">
            <button type="button" class="btn-primary" data-action="close-popover">Close Definition</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderGlossaryDrawer(): string {
    const terms = Object.values(GLOSSARY_TERMS);
    return `
      <div class="modal-backdrop" data-action="close-glossary" role="dialog" aria-modal="true">
        <div class="parchment-modal glossary-drawer" onclick="event.stopPropagation()">
          <div class="drawer-header">
            <div>
              <div class="wizard-badge">K–12 Reference Guide</div>
              <h2 class="modal-title">Scholar’s Glossary</h2>
            </div>
            <button type="button" class="btn-subtle" data-action="close-glossary">Close</button>
          </div>
          <div class="glossary-list">
            ${terms
              .map(
                (t) => `
              <div class="glossary-entry">
                <div class="glossary-entry-term">${escapeHtml(t.term)}</div>
                <p class="glossary-entry-def">${escapeHtml(t.shortDef)}</p>
                <div class="glossary-entry-link"><strong>Real life:</strong> ${escapeHtml(t.realLifeConnection)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  private renderCasePickerModal(): string {
    return `
      <div class="modal-backdrop" data-action="close-cases" role="dialog" aria-modal="true">
        <div class="parchment-modal case-picker-modal" onclick="event.stopPropagation()">
          <div class="drawer-header">
            <div>
              <div class="wizard-badge">Scriptorium Case Archive</div>
              <h2 class="modal-title">Select Historical Case</h2>
            </div>
            <button type="button" class="btn-subtle" data-action="close-cases">Close</button>
          </div>
          <div class="case-picker-grid">
            ${HISTORICAL_CASES.map((c, idx) => {
              const res = this.state.save.completedCases[c.id];
              return `
                <button type="button" class="case-picker-card ${idx === this.state.currentCaseIndex ? 'current' : ''}" data-action="pick-case" data-case-index="${idx}">
                  <img src="${c.mapImage}" alt="" class="case-picker-map" />
                  <div class="case-picker-info">
                    <div class="case-pill-roman">${c.roman} · ${c.year}</div>
                    <div class="case-picker-title">${escapeHtml(c.title)}</div>
                    <div class="case-picker-sub">${escapeHtml(c.subtitle)}</div>
                    <div class="case-pill-status">${res ? `✓ ${res.rankTitle} (${res.totalPoints} pts)` : 'Open Investigation'}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  private handleClick(e: MouseEvent): void {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-action], [data-glossary-id]');
    if (!target) return;

    // Unlock audio on any first interaction
    void this.sound.unlockAndStart();

    const glossaryId = target.dataset.glossaryId;
    if (glossaryId && GLOSSARY_TERMS[glossaryId]) {
      e.stopPropagation();
      this.sound.play('parchment');
      this.activeGlossaryId = glossaryId;
      if (this.state.tutorialStep === 0) {
        this.state.tutorialStep = 1;
      }
      this.render();
      return;
    }

    const action = target.dataset.action;
    switch (action) {
      case 'start-game': {
        this.sound.play('parchment');
        this.state.startCase(this.state.save.unlockedCaseIndex);
        this.render();
        break;
      }
      case 'pick-case': {
        const idx = Number(target.dataset.caseIndex ?? 0);
        this.sound.play('parchment');
        this.casePickerOpen = false;
        this.state.startCase(idx);
        this.render();
        break;
      }
      case 'select-claim': {
        const claimId = target.dataset.claimId;
        if (claimId && claimId !== this.state.selectedClaimId) {
          this.sound.play('quill');
          this.state.markClaimInspected(claimId);
          this.render();
        } else if (claimId && this.state.tutorialStep === 0) {
          this.state.markClaimInspected(claimId);
          this.render();
        }
        break;
      }
      case 'stamp-seal': {
        e.stopPropagation();
        const claimId = target.dataset.claimId;
        const verdict = target.dataset.verdict as SealVerdict | undefined;
        if (claimId && verdict) {
          const { allSealed, isCorrect } = this.state.applySeal(claimId, verdict);
          this.sound.play('seal_stamp');
          const rect = target.getBoundingClientRect();
          this.desk.spawnBurst(
            rect.left + rect.width * 0.5,
            rect.top + rect.height * 0.5,
            SEAL_META[verdict].color,
            16
          );
          if (this.state.currentCaseIndex === 0) {
            this.lastSealFeedback = {
              text: isCorrect
                ? `Nice deduction! That seal matches the evidence.`
                : `Tip: Double-check the Grain Math or Source Context — you can re-stamp any seal before submitting!`,
              tone: isCorrect ? 'good' : 'info'
            };
          } else {
            this.lastSealFeedback = null;
          }
          if (allSealed) {
            this.sound.play('chime_good');
          }
          this.render();
        }
        break;
      }
      case 'toggle-hint': {
        e.stopPropagation();
        const claimId = target.dataset.claimId ?? null;
        this.sound.play('click');
        this.shownHintClaimId = this.shownHintClaimId === claimId ? null : claimId;
        this.render();
        break;
      }
      case 'select-tab': {
        const tab = target.dataset.tab as ToolTab | undefined;
        if (tab) {
          this.sound.play('parchment');
          this.state.activeTab = tab;
          this.render();
        }
        break;
      }
      case 'mobile-view': {
        const view = target.dataset.view as 'manuscripts' | 'tools' | 'verdict' | undefined;
        if (view) {
          this.sound.play('click');
          this.state.mobileView = view;
          if (view === 'verdict') {
            this.state.activeTab = 'verdict';
          } else if (view === 'tools' && this.state.activeTab === 'verdict') {
            this.state.activeTab = 'rations';
          }
          this.render();
        }
        break;
      }
      case 'apply-preset': {
        const idx = Number(target.dataset.presetIndex ?? 0);
        const preset = this.state.getCurrentCase().rationConfig.presets[idx];
        if (preset) {
          this.sound.play('click');
          this.state.rationSoldiers = preset.soldiers;
          this.state.rationHorses = preset.horses;
          this.state.rationDays = preset.days;
          this.state.markRationsTested();
          if (this.state.currentCaseIndex === 0) {
            this.state.triggerConceptIfUnseen('grain_ration_math');
          }
          this.render();
        }
        break;
      }
      case 'nudge-estimate': {
        const delta = Number(target.dataset.delta ?? 0);
        const v = this.state.getCurrentCase().verdictConfig;
        this.sound.play('click');
        this.state.estimateValue = Math.max(
          v.minEstimate,
          Math.min(v.maxEstimate, this.state.estimateValue + delta)
        );
        this.render();
        break;
      }
      case 'submit-verdict': {
        const res = this.state.submitVerdict();
        this.sound.play(res.passed ? 'chime_good' : 'chime_warn');
        this.desk.spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, '#e8be63', 28);
        this.render();
        break;
      }
      case 'dismiss-wizard': {
        this.sound.play('parchment');
        this.state.dismissCurrentWizard();
        this.render();
        break;
      }
      case 'skip-tutorial': {
        this.sound.play('click');
        this.state.tutorialStep = 4;
        this.state.save.tutorialDone = true;
        void this.state.persist();
        this.render();
        break;
      }
      case 'retry-case': {
        this.sound.play('parchment');
        this.state.startCase(this.state.currentCaseIndex);
        this.render();
        break;
      }
      case 'next-case': {
        this.sound.play('parchment');
        this.state.startCase(this.state.currentCaseIndex + 1);
        this.render();
        break;
      }
      case 'finish-ledger': {
        this.sound.play('chime_good');
        this.state.screen = 'complete';
        this.render();
        break;
      }
      case 'return-title': {
        this.sound.play('parchment');
        this.state.screen = 'title';
        this.render();
        break;
      }
      case 'open-glossary': {
        this.sound.play('parchment');
        this.glossaryDrawerOpen = true;
        this.activeGlossaryId = null;
        this.render();
        break;
      }
      case 'close-glossary': {
        this.sound.play('click');
        this.glossaryDrawerOpen = false;
        this.render();
        break;
      }
      case 'close-popover': {
        this.sound.play('click');
        this.activeGlossaryId = null;
        this.render();
        break;
      }
      case 'open-cases': {
        this.sound.play('parchment');
        this.casePickerOpen = true;
        this.render();
        break;
      }
      case 'close-cases': {
        this.sound.play('click');
        this.casePickerOpen = false;
        this.render();
        break;
      }
      case 'toggle-mute': {
        const muted = this.sound.toggleMute();
        this.state.save.muted = muted;
        void this.state.persist();
        this.render();
        break;
      }
    }
  }

  private handleInput(e: Event): void {
    const input = e.target as HTMLInputElement | null;
    if (!input || !input.dataset.input) return;
    const val = Number(input.value);
    if (!Number.isFinite(val)) return;

    switch (input.dataset.input) {
      case 'ration-soldiers':
        this.state.rationSoldiers = val;
        this.state.markRationsTested();
        this.render();
        break;
      case 'ration-horses':
        this.state.rationHorses = val;
        this.state.markRationsTested();
        this.render();
        break;
      case 'ration-days':
        this.state.rationDays = val;
        this.state.markRationsTested();
        this.render();
        break;
      case 'verdict-estimate':
        this.state.estimateValue = val;
        this.render();
        break;
    }
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      if (this.state.wizardQueue.length > 0) {
        this.state.dismissCurrentWizard();
        this.render();
        return;
      }
      if (this.glossaryDrawerOpen || this.casePickerOpen || this.activeGlossaryId) {
        this.glossaryDrawerOpen = false;
        this.casePickerOpen = false;
        this.activeGlossaryId = null;
        this.render();
        return;
      }
    }

    if (this.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      void this.sound.unlockAndStart();
      this.state.startCase(this.state.save.unlockedCaseIndex);
      this.render();
      return;
    }

    if (this.state.screen !== 'playing') return;
    if (this.state.wizardQueue.length > 0 || this.glossaryDrawerOpen || this.casePickerOpen) return;

    const claims = this.state.getAllClaims();
    if (claims.length === 0) return;

    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      const idx = claims.findIndex((cl) => cl.id === this.state.selectedClaimId);
      const next = claims[(idx + 1) % claims.length];
      this.state.markClaimInspected(next.id);
      this.sound.play('quill');
      this.render();
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      const idx = claims.findIndex((cl) => cl.id === this.state.selectedClaimId);
      const prev = claims[(idx - 1 + claims.length) % claims.length];
      this.state.markClaimInspected(prev.id);
      this.sound.play('quill');
      this.render();
    } else if (e.key === '1' || e.key === '2' || e.key === '3') {
      const claimId = this.state.selectedClaimId ?? claims[0].id;
      const map: Record<string, SealVerdict> = { '1': 'credible', '2': 'exaggerated', '3': 'disputed' };
      const verdict = map[e.key];
      if (verdict) {
        this.state.applySeal(claimId, verdict);
        this.sound.play('seal_stamp');
        this.desk.spawnBurst(window.innerWidth * 0.35, window.innerHeight * 0.55, SEAL_META[verdict].color, 14);
        this.render();
      }
    } else if (e.key === ' ' || e.key === 'Enter') {
      // Quick-toggle ration preset to compare claims
      const presets = this.state.getCurrentCase().rationConfig.presets;
      if (presets.length > 1) {
        const nextPreset = this.state.rationSoldiers === presets[0].soldiers ? presets[1] : presets[0];
        this.state.rationSoldiers = nextPreset.soldiers;
        this.state.rationHorses = nextPreset.horses;
        this.state.rationDays = nextPreset.days;
        this.state.markRationsTested();
        this.sound.play('click');
        this.render();
      }
    }
  }
}
