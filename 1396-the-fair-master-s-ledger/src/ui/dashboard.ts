import {
  CONCEPT_EXPLANATIONS,
  CURRENCIES,
  GLOSSARY_ENTRIES,
  TUTORIAL_STEPS,
} from '../data/education';
import { FAIRS } from '../data/fairs';
import type { FeedbackToast, FairSimulation } from '../systems/simulation';
import type { FairAudio } from '../systems/audio';
import { renderCurrencyDialHtml } from './currencyDial';
import type { CurrencyCode, TabId } from '../types';

export class DashboardUI {
  private root: HTMLElement;
  private sim: FairSimulation;
  private audio: FairAudio;
  private toast: FeedbackToast | null = null;
  private toastTimer: number | null = null;
  private glossaryFilter: string = 'All';

  constructor(root: HTMLElement, sim: FairSimulation, audio: FairAudio) {
    this.root = root;
    this.sim = sim;
    this.audio = audio;

    this.sim.on('change', () => this.render());
    this.sim.on('sfx', (name: Parameters<FairAudio['play']>[0]) => {
      this.audio.play(name);
    });
    this.sim.on('toast', (t: FeedbackToast) => this.showToast(t));

    this.root.addEventListener('click', (e) => this.handleClick(e));
    this.root.addEventListener('input', (e) => this.handleInput(e));
  }

  private showToast(toast: FeedbackToast): void {
    this.toast = toast;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.renderToastOnly();
    this.toastTimer = window.setTimeout(() => {
      this.toast = null;
      this.renderToastOnly();
    }, 4200);
  }

  private renderToastOnly(): void {
    const slot = this.root.querySelector('#toast-slot');
    if (!slot) return;
    if (!this.toast) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="toast-banner toast-${this.toast.tone}" role="status" aria-live="polite">
        <strong>${this.toast.title}</strong>
        <span>${this.toast.detail}</span>
      </div>`;
  }

  private handleInput(e: Event): void {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.id === 'dial-range-input') {
      this.audio.unlockAndStartBgm();
      const val = Number((target as HTMLInputElement).value);
      if (Number.isFinite(val)) {
        this.sim.setDialAmount(val);
      }
    }
  }

  private handleClick(e: Event): void {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-action]');
    if (!target) return;

    this.audio.unlockAndStartBgm();
    const action = target.dataset.action;

    switch (action) {
      case 'start-game':
        this.sim.startNewGame(true);
        this.audio.play('chime');
        break;
      case 'start-quick':
        this.sim.startNewGame(false);
        this.audio.play('chime');
        break;
      case 'switch-tab': {
        const tab = target.dataset.tab as TabId | undefined;
        if (tab) this.sim.setTab(tab);
        break;
      }
      case 'select-bill': {
        const id = target.dataset.id;
        if (id) this.sim.selectBill(id);
        break;
      }
      case 'load-selected-bill': {
        const id = this.sim.state.selectedBillId;
        if (id) this.sim.selectBill(id);
        break;
      }
      case 'dial-currency': {
        const cur = target.dataset.currency as Exclude<CurrencyCode, 'LT'> | undefined;
        if (cur) this.sim.setDialCurrency(cur);
        break;
      }
      case 'dial-step': {
        const delta = Number(target.dataset.delta || 0);
        this.sim.setDialAmount(this.sim.state.dialAmount + delta);
        break;
      }
      case 'clear-bill': {
        const id = target.dataset.id;
        if (id) this.sim.decideBill(id, 'clear');
        break;
      }
      case 'flag-bill': {
        const id = target.dataset.id;
        if (id) this.sim.decideBill(id, 'flag');
        break;
      }
      case 'approve-contract': {
        const id = target.dataset.id;
        if (id) this.sim.decideContract(id, 'approve');
        break;
      }
      case 'enforce-contract': {
        const id = target.dataset.id;
        if (id) this.sim.decideContract(id, 'enforce');
        break;
      }
      case 'apply-netting': {
        const id = target.dataset.id;
        if (id) this.sim.applyNetting(id);
        break;
      }
      case 'close-fair':
        this.sim.closeCurrentFair();
        break;
      case 'next-fair':
        this.sim.advanceToNextFair();
        break;
      case 'tutorial-next':
        this.sim.nextTutorialStep();
        break;
      case 'tutorial-prev':
        this.sim.prevTutorialStep();
        break;
      case 'tutorial-skip':
        this.sim.finishTutorial();
        break;
      case 'dismiss-concept':
        this.sim.dismissConcept();
        break;
      case 'open-glossary':
        this.sim.toggleGlossary(true);
        break;
      case 'close-glossary':
        this.sim.toggleGlossary(false);
        break;
      case 'filter-glossary': {
        this.glossaryFilter = target.dataset.cat || 'All';
        this.audio.play('parchment');
        this.render();
        break;
      }
      case 'toggle-mute':
        this.audio.toggleMute();
        this.render();
        break;
      case 'replay-tutorial':
        this.sim.state.glossaryOpen = false;
        this.sim.state.tutorialActive = true;
        this.sim.state.tutorialStep = 0;
        this.sim.state.activeTab = 'bills';
        this.audio.play('parchment');
        this.render();
        break;
    }
  }

  render(): void {
    const s = this.sim.state;
    const fair = this.sim.getCurrentFair();

    if (s.screen === 'title') {
      this.root.innerHTML = this.renderTitleScreen();
      return;
    }

    if (s.screen === 'fair_summary') {
      this.root.innerHTML = this.renderFairSummaryModal();
      return;
    }

    if (s.screen === 'gameover') {
      this.root.innerHTML = this.renderVictoryModal();
      return;
    }

    if (s.glossaryOpen) {
      this.root.innerHTML = this.renderGlossaryModal();
      return;
    }

    if (!s.tutorialActive && s.activeConcept) {
      this.root.innerHTML = this.renderConceptModal();
      return;
    }

    const pending = this.sim.getPendingCounts();
    const muted = this.audio.isMuted();

    this.root.innerHTML = `
      <div class="dashboard-shell">
        <header class="top-bar">
          <div class="fair-identity">
            <img class="mini-emblem" src="assets/images/fair_banner_emblem.png" alt="Champagne Fair Crest" />
            <div class="fair-title-block">
              <div class="fair-cycle-pill">Fair ${fair.index + 1} of ${FAIRS.length} · ${fair.month}</div>
              <h1 class="fair-name">${fair.name}</h1>
            </div>
          </div>

          <div class="hud-metrics" aria-label="Account Metrics">
            <div class="metric-chip" title="Your Clearinghouse Treasury in Livre Tournois">
              <span class="metric-label">Treasury</span>
              <span class="metric-value gold-text">${s.treasuryLT} LT</span>
            </div>
            <div class="metric-chip" title="Reputation with European Merchant Guilds">
              <span class="metric-label">Guild Trust</span>
              <div class="trust-row">
                <div class="trust-track"><div class="trust-fill" style="width:${s.trust}%"></div></div>
                <span class="metric-value">${s.trust}%</span>
              </div>
            </div>
            <div class="metric-chip" title="Heavy silver coin chests kept off the roads through netting">
              <span class="metric-label">Chests Saved</span>
              <span class="metric-value crimson-text">${s.coinChestsSaved}</span>
            </div>
          </div>

          <div class="top-actions">
            <button type="button" class="icon-btn" data-action="open-glossary" aria-label="Open Fair Master's Guide Glossary">
              Fair Guide
            </button>
            <button type="button" class="icon-btn" data-action="toggle-mute" aria-label="${muted ? 'Unmute audio' : 'Mute audio'}">
              ${muted ? 'Muted' : 'Audio On'}
            </button>
          </div>
        </header>

        <section class="fair-notice-strip">
          <div class="notice-badge">${fair.twistTitle}</div>
          <p class="notice-text">${fair.twistDescription}</p>
        </section>

        <nav class="ledger-tabs" role="tablist" aria-label="Ledger Sections">
          <button
            id="tab-btn-bills"
            type="button"
            role="tab"
            aria-selected="${s.activeTab === 'bills'}"
            class="ledger-tab ${s.activeTab === 'bills' ? 'active' : ''}"
            data-action="switch-tab"
            data-tab="bills"
          >
            <span>1. Bills of Exchange</span>
            ${pending.bills > 0 ? `<span class="tab-badge">${pending.bills}</span>` : `<span class="tab-badge done">✓</span>`}
          </button>

          <button
            id="tab-btn-contracts"
            type="button"
            role="tab"
            aria-selected="${s.activeTab === 'contracts'}"
            class="ledger-tab ${s.activeTab === 'contracts' ? 'active' : ''}"
            data-action="switch-tab"
            data-tab="contracts"
          >
            <span>2. Contracts &amp; Shipments</span>
            ${pending.contracts > 0 ? `<span class="tab-badge">${pending.contracts}</span>` : `<span class="tab-badge done">✓</span>`}
          </button>

          <button
            id="tab-btn-settlement"
            type="button"
            role="tab"
            aria-selected="${s.activeTab === 'settlement'}"
            class="ledger-tab ${s.activeTab === 'settlement' ? 'active' : ''}"
            data-action="switch-tab"
            data-tab="settlement"
          >
            <span>3. Settlement &amp; Clearing</span>
            ${pending.netting > 0 ? `<span class="tab-badge gold">${pending.netting}</span>` : `<span class="tab-badge done">✓</span>`}
          </button>
        </nav>

        <main class="ledger-main">
          ${s.tutorialActive ? this.renderTutorialBanner() : ''}
          ${this.renderActiveTab()}
        </main>

        <div id="toast-slot"></div>
      </div>
    `;

    this.renderToastOnly();
  }

  private renderTitleScreen(): string {
    const best = this.sim.state.bestScore;
    return `
      <div class="title-overlay">
        <div class="title-charter parchment-card">
          <img class="title-emblem" src="assets/images/fair_banner_emblem.png" alt="The Fair Master's Ledger Guild Crest" />
          <div class="title-eyebrow">Anno Domini 1396 · County of Champagne</div>
          <h1 class="title-heading">The Fair Master's Ledger</h1>
          <p class="title-lead">
            Step into the shoes of the <strong>Champagne Fair Master of Accounts</strong>.
            Reconcile silver currencies across six rotating fairs, enforce guild wool &amp; spice contracts,
            and net European balances without hauling heavy coin chests!
          </p>

          <div class="title-pillars">
            <div class="pillar-item">
              <strong>6 Rotating Fairs</strong>
              <span>Lagny to Troyes Cold</span>
            </div>
            <div class="pillar-item">
              <strong>Silver Conversion Dial</strong>
              <span>Groot, Grosso &amp; Denier</span>
            </div>
            <div class="pillar-item">
              <strong>Clearinghouse Netting</strong>
              <span>Cancel overlapping debts</span>
            </div>
          </div>

          <div class="title-cta-row">
            <button id="btn-start-game" type="button" class="primary-btn large-btn" data-action="start-game">
              Start the 1396 Ledger
            </button>
            ${
              best > 0
                ? `<button type="button" class="secondary-btn" data-action="start-quick">Quick Start (Skip Tutorial)</button>`
                : ''
            }
          </div>

          ${best > 0 ? `<div class="best-score-note">Highest Master's Score: <strong>${best}</strong></div>` : ''}
        </div>
      </div>
    `;
  }

  private renderActiveTab(): string {
    const tab = this.sim.state.activeTab;
    if (tab === 'bills') return this.renderBillsTab();
    if (tab === 'contracts') return this.renderContractsTab();
    return this.renderSettlementTab();
  }

  private renderBillsTab(): string {
    const s = this.sim.state;
    const fair = this.sim.getCurrentFair();
    const selectedBill = s.bills.find((b) => b.id === s.selectedBillId) ?? null;
    const convertedLT = this.sim.convertToLivres(s.dialCurrency, s.dialAmount);

    const billsHtml = s.bills
      .map((bill) => {
        const cur = CURRENCIES[bill.foreignCurrency];
        const isSelected = bill.id === s.selectedBillId;
        const statusClass =
          bill.status === 'pending'
            ? isSelected
              ? 'selected'
              : ''
            : bill.outcomeCorrect
              ? 'resolved-good'
              : 'resolved-bad';

        return `
          <article class="ledger-card bill-card ${statusClass}" data-bill-id="${bill.id}">
            <div class="card-top-row">
              <div>
                <div class="card-kicker">${bill.originCity} → ${bill.drawee}</div>
                <h3 class="card-title">${bill.drawer}</h3>
              </div>
              <div class="seal-pill ${bill.sealIntact ? 'seal-ok' : 'seal-broken'}">
                ${
                  bill.sealIntact
                    ? `<img class="seal-tiny" src="assets/images/wax_seal.png" alt="Intact Wax Seal" /><span>Seal Intact</span>`
                    : `<span>✕ Seal Broken</span>`
                }
              </div>
            </div>

            <p class="card-note">${bill.note}</p>

            <div class="bill-figures">
              <div class="figure-box">
                <span class="fig-label">Draft Amount</span>
                <strong class="fig-value" style="color:${cur.accentColor}">${bill.foreignAmount} ${bill.foreignCurrency}</strong>
              </div>
              <div class="figure-arrow">→</div>
              <div class="figure-box">
                <span class="fig-label">Claimed Value</span>
                <strong class="fig-value">${bill.claimedLivres} LT</strong>
              </div>
            </div>

            ${
              bill.status === 'pending'
                ? `
                  <div class="card-actions">
                    <button type="button" class="ghost-btn" data-action="select-bill" data-id="${bill.id}">
                      Check in Dial
                    </button>
                    <button type="button" class="approve-btn" data-action="clear-bill" data-id="${bill.id}">
                      Clear Bill
                    </button>
                    <button type="button" class="flag-btn" data-action="flag-bill" data-id="${bill.id}">
                      Flag Error
                    </button>
                  </div>`
                : `
                  <div class="card-feedback ${bill.outcomeCorrect ? 'good' : 'bad'}">
                    <strong>${bill.status === 'cleared' ? 'Cleared' : 'Flagged'}:</strong> ${bill.feedbackText}
                  </div>`
            }
          </article>
        `;
      })
      .join('');

    const allBillsDone = s.bills.every((b) => b.status !== 'pending');

    return `
      <div class="bills-layout">
        <div class="bills-column">
          <div class="column-header">
            <h2 class="section-title">Incoming Bills of Exchange</h2>
            <p class="section-sub">Check each draft's wax seal and verify the silver conversion on the brass dial.</p>
          </div>
          <div class="card-stack">
            ${billsHtml}
          </div>
          ${
            allBillsDone
              ? `
                <div class="next-step-banner">
                  <span>All Bills of Exchange reviewed for ${fair.name}!</span>
                  <button type="button" class="primary-btn" data-action="switch-tab" data-tab="contracts">
                    Proceed to Contracts →
                  </button>
                </div>`
              : ''
          }
        </div>

        ${renderCurrencyDialHtml({
          rates: fair.rates,
          currency: s.dialCurrency,
          amount: s.dialAmount,
          convertedLT,
          selectedBill,
        })}
      </div>
    `;
  }

  private renderContractsTab(): string {
    const s = this.sim.state;
    const fair = this.sim.getCurrentFair();

    const cardsHtml = s.contracts
      .map((c) => {
        const iconSrc =
          c.commodity === 'wool'
            ? 'assets/images/wool_bale_icon.png'
            : 'assets/images/spice_crate_icon.png';
        const late = c.arrivedDay > c.promisedDay;
        const gradeBad =
          c.deliveredGrade === 'Damaged' ||
          (c.requiredGrade === 'First-Grade' && c.deliveredGrade !== 'First-Grade');

        const statusClass =
          c.status === 'pending' ? '' : c.outcomeCorrect ? 'resolved-good' : 'resolved-bad';

        return `
          <article class="ledger-card contract-card ${statusClass}">
            <div class="contract-head">
              <img class="cargo-icon" src="${iconSrc}" alt="${c.commodity === 'wool' ? 'Flemish Wool Bale' : 'Italian Spice Chest'}" />
              <div class="contract-head-text">
                <div class="card-kicker">${c.originCity} → ${c.buyerCity} · ${c.quantityLabel}</div>
                <h3 class="card-title">${c.title}</h3>
                <div class="contract-guild">${c.merchantGuild} · Value: <strong>${c.valueLivres} LT</strong></div>
              </div>
            </div>

            <div class="inspection-grid">
              <div class="inspect-cell ${late ? 'cell-alert' : 'cell-ok'}">
                <span class="fig-label">Delivery Schedule</span>
                <strong>Day ${c.arrivedDay} / Due Day ${c.promisedDay}</strong>
                <span class="inspect-tag">${late ? 'Late Arrival' : 'On Time'}</span>
              </div>
              <div class="inspect-cell ${gradeBad ? 'cell-alert' : 'cell-ok'}">
                <span class="fig-label">Cargo Quality</span>
                <strong>${c.deliveredGrade}</strong>
                <span class="inspect-tag">Required: ${c.requiredGrade}</span>
              </div>
              <div class="inspect-cell ${c.sealIntact ? 'cell-ok' : 'cell-alert'}">
                <span class="fig-label">Guild Wax Seal</span>
                <strong>${c.sealIntact ? 'Intact' : 'Broken'}</strong>
                <span class="inspect-tag">${c.sealIntact ? 'Verified' : 'Tampered!'}</span>
              </div>
            </div>

            ${
              c.status === 'pending'
                ? `
                  <div class="card-actions">
                    <button type="button" class="approve-btn" data-action="approve-contract" data-id="${c.id}">
                      Approve Shipment
                    </button>
                    <button type="button" class="flag-btn" data-action="enforce-contract" data-id="${c.id}">
                      Enforce in Court
                    </button>
                  </div>`
                : `
                  <div class="card-feedback ${c.outcomeCorrect ? 'good' : 'bad'}">
                    <strong>${c.status === 'approved' ? 'Approved' : 'Court Enforced'}:</strong> ${c.feedbackText}
                  </div>`
            }
          </article>
        `;
      })
      .join('');

    const allDone = s.contracts.every((c) => c.status !== 'pending');

    return `
      <div class="contracts-layout">
        <div class="column-header">
          <h2 class="section-title">Flemish Wool &amp; Italian Spice Contracts</h2>
          <p class="section-sub">Compare delivery day, cargo quality, and guild seal against contract terms. Enforce breaches in the Merchant Court.</p>
        </div>

        <div class="contracts-grid">
          ${cardsHtml}
        </div>

        ${
          allDone
            ? `
              <div class="next-step-banner">
                <span>All ${fair.name} guild contracts adjudicated!</span>
                <button type="button" class="primary-btn" data-action="switch-tab" data-tab="settlement">
                  Proceed to Settlement &amp; Clearing →
                </button>
              </div>`
            : ''
        }
      </div>
    `;
  }

  private renderSettlementTab(): string {
    const s = this.sim.state;
    const fair = this.sim.getCurrentFair();
    const pending = this.sim.getPendingCounts();
    const canClose = this.sim.canCloseFair();

    const grossTotal = s.debts.reduce((acc, d) => acc + d.originalAmountLT, 0);
    const remainingTotal = s.debts.reduce((acc, d) => acc + d.amountLT, 0);
    const clearedByNetting = grossTotal - remainingTotal;
    const pctCleared = grossTotal > 0 ? Math.round((clearedByNetting / grossTotal) * 100) : 0;

    const debtsHtml = s.debts
      .map((d) => {
        const reduced = d.amountLT < d.originalAmountLT;
        const zeroed = d.amountLT === 0;
        return `
          <div class="debt-row ${zeroed ? 'debt-zero' : reduced ? 'debt-reduced' : ''}">
            <div class="debt-route">
              <strong>${d.fromCity}</strong>
              <span class="debt-arrow">owes →</span>
              <strong>${d.toCity}</strong>
              <span class="debt-goods">(${d.goodsNote})</span>
            </div>
            <div class="debt-amounts">
              ${reduced ? `<span class="debt-old">${d.originalAmountLT} LT</span>` : ''}
              <strong class="debt-now">${zeroed ? '0 LT (Cleared!)' : `${d.amountLT} LT`}</strong>
            </div>
          </div>
        `;
      })
      .join('');

    const oppsHtml = s.nettingOpportunities
      .map((opp) => {
        return `
          <div class="netting-card ${opp.applied ? 'netting-done' : ''}">
            <div class="netting-info">
              <div class="netting-title">${opp.title}</div>
              <p class="netting-desc">${opp.description}</p>
              <div class="netting-reward">Saves <strong>${opp.chestsSaved} Coin Chests</strong> · Cancels ${opp.offsetAmountLT} LT per leg</div>
            </div>
            <div class="netting-cta">
              ${
                opp.applied
                  ? `<span class="stamped-badge">✓ Netted</span>`
                  : `<button type="button" class="primary-btn" data-action="apply-netting" data-id="${opp.id}">Net Balances</button>`
              }
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="settlement-layout">
        <div class="settlement-summary-bar parchment-card">
          <div class="settle-stat">
            <span class="fig-label">Gross Debts</span>
            <strong>${grossTotal} LT</strong>
          </div>
          <div class="settle-stat">
            <span class="fig-label">Canceled by Netting</span>
            <strong class="good-text">${clearedByNetting} LT (${pctCleared}%)</strong>
          </div>
          <div class="settle-stat">
            <span class="fig-label">Physical Silver Left</span>
            <strong class="crimson-text">${remainingTotal} LT</strong>
          </div>
        </div>

        <div class="settlement-columns">
          <section class="parchment-card settlement-box">
            <h2 class="section-title">Clearinghouse Netting Offsets</h2>
            <p class="section-sub">Cancel overlapping debts between cities so merchants keep heavy silver chests off the roads.</p>
            <div class="netting-list">
              ${oppsHtml}
            </div>
          </section>

          <section class="parchment-card settlement-box">
            <h2 class="section-title">Inter-City Debt Ledger</h2>
            <p class="section-sub">Watch bilateral balances shrink as you net opposing claims.</p>
            <div class="debt-list">
              ${debtsHtml}
            </div>
          </section>
        </div>

        <div class="close-fair-bar parchment-card">
          <div class="close-fair-status">
            ${
              canClose
                ? `<strong>Ready to Seal ${fair.name}!</strong> ${
                    pending.netting > 0
                      ? `Tip: You still have ${pending.netting} netting offset(s) available for bonus Coin Chests Saved.`
                      : 'All bills, contracts, and netting offsets are complete!'
                  }`
                : `<strong>Before closing ${fair.name}:</strong> Finish ${pending.bills} pending bill(s) and ${pending.contracts} pending contract(s).`
            }
          </div>
          <button
            type="button"
            class="primary-btn large-btn"
            data-action="close-fair"
            ${canClose ? '' : 'aria-disabled="true"'}
          >
            ${fair.index >= FAIRS.length - 1 ? 'Seal Final 1396 Charter' : 'Close Fair & Advance →'}
          </button>
        </div>
      </div>
    `;
  }

  private renderTutorialBanner(): string {
    const idx = this.sim.state.tutorialStep;
    const step = TUTORIAL_STEPS[idx];
    if (!step) return '';
    const isLast = idx >= TUTORIAL_STEPS.length - 1;

    return `
      <section class="tutorial-dock parchment-card" aria-label="Guided Tutorial">
        <div class="tutorial-dock-head">
          <div>
            <div class="modal-eyebrow">Interactive Tutorial · Step ${idx + 1} of ${TUTORIAL_STEPS.length}</div>
            <h2 class="tutorial-dock-title">${step.title}</h2>
          </div>
          <div class="tutorial-dock-actions">
            <button type="button" class="ghost-btn" data-action="tutorial-skip">Skip</button>
            ${idx > 0 ? `<button type="button" class="secondary-btn" data-action="tutorial-prev">Back</button>` : ''}
            <button type="button" class="primary-btn" data-action="tutorial-next">
              ${isLast ? 'Finish Guide' : 'Next Step →'}
            </button>
          </div>
        </div>
        <p class="tutorial-dock-body">${step.body}</p>
        <div class="tutorial-dock-tip"><strong>Real-World Link:</strong> ${step.realWorldTip}</div>
      </section>
    `;
  }

  private renderConceptModal(): string {
    const key = this.sim.state.activeConcept;
    if (!key) return '';
    const info = CONCEPT_EXPLANATIONS[key];

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="concept-title">
        <div class="modal-card parchment-card concept-card">
          <div class="modal-eyebrow">${info.badge}</div>
          <h2 id="concept-title" class="modal-title">${info.title}</h2>
          <p class="modal-body">${info.summary}</p>
          <div class="how-to-box">
            <strong>At Your Desk:</strong> ${info.howToPlay}
          </div>
          <div class="real-world-box">
            ${info.realWorldLink}
          </div>
          <div class="modal-footer end">
            <button type="button" class="primary-btn" data-action="dismiss-concept">Got It, Master!</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderGlossaryModal(): string {
    const categories = ['All', 'Currency', 'Clearinghouse', 'Law & Guilds', 'History'];
    const filtered =
      this.glossaryFilter === 'All'
        ? GLOSSARY_ENTRIES
        : GLOSSARY_ENTRIES.filter((g) => g.category === this.glossaryFilter);

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="glossary-title">
        <div class="modal-card parchment-card glossary-card">
          <div class="glossary-head">
            <div>
              <div class="modal-eyebrow">Fair Master's Guide · Plain-English Glossary</div>
              <h2 id="glossary-title" class="modal-title">1396 Trade &amp; Accounting Terms</h2>
            </div>
            <button type="button" class="ghost-btn" data-action="close-glossary" aria-label="Close Glossary">✕ Close</button>
          </div>

          <div class="glossary-filters">
            ${categories
              .map(
                (cat) => `
                  <button
                    type="button"
                    class="filter-chip ${this.glossaryFilter === cat ? 'active' : ''}"
                    data-action="filter-glossary"
                    data-cat="${cat}"
                  >${cat}</button>`,
              )
              .join('')}
          </div>

          <div class="glossary-list">
            ${filtered
              .map(
                (item) => `
                  <div class="glossary-item">
                    <div class="glossary-term-row">
                      <strong>${item.term}</strong>
                      <span class="glossary-cat">${item.category}</span>
                    </div>
                    <p>${item.plainDefinition}</p>
                    <div class="glossary-ex"><em>Example:</em> ${item.example}</div>
                  </div>`,
              )
              .join('')}
          </div>

          <div class="modal-footer">
            <button type="button" class="secondary-btn" data-action="replay-tutorial">Replay Guided Tutorial</button>
            <button type="button" class="primary-btn" data-action="close-glossary">Return to Ledger</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderFairSummaryModal(): string {
    const sum = this.sim.state.lastSummary;
    if (!sum) return '';
    const nextFair = FAIRS[sum.fairIndex + 1];

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="summary-title">
        <div class="modal-card parchment-card summary-card">
          <div class="summary-seal-row">
            <img class="summary-seal" src="assets/images/wax_seal.png" alt="Fair Sealed" />
            <div>
              <div class="modal-eyebrow">Fair ${sum.fairIndex + 1} of 6 Closed</div>
              <h2 id="summary-title" class="modal-title">${sum.fairName} Tallied!</h2>
            </div>
            <div class="grade-badge">${sum.grade}</div>
          </div>

          <div class="summary-grid">
            <div class="summary-stat">
              <span>Bills Verified</span>
              <strong>${sum.billsCorrect} / ${sum.billsTotal}</strong>
            </div>
            <div class="summary-stat">
              <span>Contracts Judged</span>
              <strong>${sum.contractsCorrect} / ${sum.contractsTotal}</strong>
            </div>
            <div class="summary-stat">
              <span>Netting Applied</span>
              <strong>${sum.nettingDone} / ${sum.nettingTotal}</strong>
            </div>
            <div class="summary-stat">
              <span>Chests Saved</span>
              <strong class="crimson-text">+${sum.chestsSavedThisFair}</strong>
            </div>
          </div>

          ${
            nextFair
              ? `
                <div class="next-fair-preview">
                  <strong>Next Stop: Fair ${nextFair.index + 1} — ${nextFair.name} (${nextFair.month})</strong>
                  <p>${nextFair.twistDescription}</p>
                </div>`
              : ''
          }

          <div class="modal-footer end">
            <button type="button" class="primary-btn large-btn" data-action="next-fair">
              Travel to ${nextFair ? nextFair.name : 'Final Charter'} →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private renderVictoryModal(): string {
    const s = this.sim.state;
    const accuracy =
      s.totalDecisions > 0 ? Math.round((s.totalCorrect / s.totalDecisions) * 100) : 100;

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="victory-title">
        <div class="modal-card parchment-card victory-card">
          <img class="title-emblem small" src="assets/images/fair_banner_emblem.png" alt="Grand Charter Seal" />
          <div class="modal-eyebrow">1396 Champagne Cycle Complete!</div>
          <h2 id="victory-title" class="modal-title">Master of Accounts Charter</h2>
          <p class="modal-body">
            You guided merchants across all six Champagne Fairs—from Lagny in January to Troyes Cold in November—keeping
            currencies balanced, contracts honored, and silver chests safely off the roads!
          </p>

          <div class="summary-grid">
            <div class="summary-stat">
              <span>Final Treasury</span>
              <strong class="gold-text">${s.treasuryLT} LT</strong>
            </div>
            <div class="summary-stat">
              <span>Guild Trust</span>
              <strong>${s.trust}%</strong>
            </div>
            <div class="summary-stat">
              <span>Coin Chests Saved</span>
              <strong class="crimson-text">${s.coinChestsSaved}</strong>
            </div>
            <div class="summary-stat">
              <span>Audit Accuracy</span>
              <strong>${accuracy}%</strong>
            </div>
          </div>

          <div class="final-score-line">
            Master's Score: <strong>${s.score}</strong> · Best: <strong>${Math.max(s.score, s.bestScore)}</strong>
          </div>

          <div class="modal-footer end">
            <button type="button" class="secondary-btn" data-action="open-glossary">Review Glossary</button>
            <button type="button" class="primary-btn large-btn" data-action="start-quick">
              Begin New 1396 Cycle
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
