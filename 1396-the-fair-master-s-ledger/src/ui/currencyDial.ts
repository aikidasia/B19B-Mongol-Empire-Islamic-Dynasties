import { CURRENCIES } from '../data/education';
import type { BillOfExchange, CurrencyCode, ExchangeRates } from '../types';

export interface DialRenderProps {
  rates: ExchangeRates;
  currency: Exclude<CurrencyCode, 'LT'>;
  amount: number;
  convertedLT: number;
  selectedBill: BillOfExchange | null;
}

export function renderCurrencyDialHtml(props: DialRenderProps): string {
  const { rates, currency, amount, convertedLT, selectedBill } = props;
  const info = CURRENCIES[currency];
  const rate = rates[currency];

  // Map 0..1200 to -135deg..+135deg on the brass dial
  const clamped = Math.max(0, Math.min(1200, amount));
  const needleAngle = -135 + (clamped / 1200) * 270;

  let comparisonHtml = '';
  if (selectedBill && selectedBill.status === 'pending') {
    const sameCurrency = selectedBill.foreignCurrency === currency;
    const sameAmount = selectedBill.foreignAmount === amount;
    if (sameCurrency && sameAmount) {
      const mathMatches = Math.abs(convertedLT - selectedBill.claimedLivres) < 0.05;
      if (!selectedBill.sealIntact) {
        comparisonHtml = `
          <div class="dial-compare warn">
            <strong>Seal Alert:</strong> Math is ${mathMatches ? 'correct' : 'off'}, but this bill's guild wax seal is <b>BROKEN</b>!
          </div>`;
      } else if (mathMatches) {
        comparisonHtml = `
          <div class="dial-compare match">
            <strong>Matches Selected Bill:</strong> Claimed ${selectedBill.claimedLivres} LT equals ${convertedLT} LT &amp; seal is intact.
          </div>`;
      } else {
        comparisonHtml = `
          <div class="dial-compare warn">
            <strong>Math Mismatch!</strong> Bill claims <b>${selectedBill.claimedLivres} LT</b>, but Dial shows <b>${convertedLT} LT</b>.
          </div>`;
      }
    } else {
      comparisonHtml = `
        <div class="dial-compare neutral">
          Comparing manually. <button type="button" class="link-btn" data-action="load-selected-bill">Sync to Selected Bill (${selectedBill.foreignAmount} ${selectedBill.foreignCurrency})</button>
        </div>`;
    }
  }

  const currencyCodes: Exclude<CurrencyCode, 'LT'>[] = ['GR', 'VG', 'PD'];

  return `
    <aside id="currency-dial-panel" class="dial-panel parchment-card" aria-label="Silver Currency Conversion Dial">
      <div class="dial-header">
        <div>
          <h3 class="section-title">Silver Conversion Dial</h3>
          <p class="section-sub">Convert foreign silver into Fair Livre Tournois (LT)</p>
        </div>
      </div>

      <div class="rate-board" aria-label="Current Fair Exchange Rates">
        ${currencyCodes
          .map((code) => {
            const c = CURRENCIES[code];
            const active = code === currency ? 'active' : '';
            return `
              <button type="button" class="rate-chip ${active}" data-action="dial-currency" data-currency="${code}">
                <span class="rate-code" style="color:${c.accentColor}">${code}</span>
                <span class="rate-val">${rates[code]} = 1 LT</span>
                <span class="rate-region">${c.name}</span>
              </button>`;
          })
          .join('')}
      </div>

      <div class="dial-wheel-wrap">
        <svg class="brass-dial-svg" viewBox="0 0 220 170" role="img" aria-label="Interactive Brass Conversion Wheel">
          <defs>
            <radialGradient id="brassRim" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stop-color="#f3d893"/>
              <stop offset="68%" stop-color="#c8943a"/>
              <stop offset="100%" stop-color="#7c5218"/>
            </radialGradient>
            <radialGradient id="dialFace" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stop-color="#fbf3df"/>
              <stop offset="100%" stop-color="#e3cfa4"/>
            </radialGradient>
          </defs>
          <!-- Outer brass ring -->
          <circle cx="110" cy="96" r="72" fill="url(#brassRim)" stroke="#5b3a10" stroke-width="2.5"/>
          <circle cx="110" cy="96" r="61" fill="url(#dialFace)" stroke="#8b6224" stroke-width="1.5"/>
          <!-- Engraved tick arc -->
          <path d="M 65 138 A 62 62 0 1 1 155 138" fill="none" stroke="#9e7430" stroke-width="1.5" stroke-dasharray="3 5"/>
          <!-- Scale labels -->
          <text x="58" y="147" font-size="10" fill="#5e4321" font-family="Spectral, serif" text-anchor="middle">0</text>
          <text x="110" y="47" font-size="10" fill="#5e4321" font-family="Spectral, serif" text-anchor="middle">600</text>
          <text x="162" y="147" font-size="10" fill="#5e4321" font-family="Spectral, serif" text-anchor="middle">1200</text>
          <!-- Rotating brass pointer -->
          <g transform="translate(110,96) rotate(${needleAngle})">
            <polygon points="0,-52 5,8 0,15 -5,8" fill="#8e2323" stroke="#471111" stroke-width="1"/>
            <circle cx="0" cy="0" r="7" fill="url(#brassRim)" stroke="#5b3a10" stroke-width="1.5"/>
          </g>
          <!-- Digital-style parchment plaque -->
          <rect x="44" y="128" width="132" height="34" rx="6" fill="#2a1c11" stroke="#c29238" stroke-width="1.5"/>
          <text x="110" y="149" font-size="16" font-weight="bold" fill="#f7e2a8" font-family="Spectral, serif" text-anchor="middle">
            ${convertedLT} LT
          </text>
        </svg>
      </div>

      <div class="dial-formula">
        <span class="formula-pill">${amount} ${info.code}</span>
        <span class="formula-op">÷</span>
        <span class="formula-pill">${rate} (${info.code}/LT)</span>
        <span class="formula-op">=</span>
        <span class="formula-result">${convertedLT} LT</span>
      </div>

      <div class="dial-controls">
        <div class="dial-slider-row">
          <button type="button" class="step-btn" data-action="dial-step" data-delta="-20" aria-label="Decrease by 20">−20</button>
          <input
            id="dial-range-input"
            type="range"
            min="0"
            max="1200"
            step="10"
            value="${amount}"
            aria-label="Foreign coin amount"
          />
          <button type="button" class="step-btn" data-action="dial-step" data-delta="20" aria-label="Increase by 20">+20</button>
        </div>
      </div>

      ${comparisonHtml}
    </aside>
  `;
}
