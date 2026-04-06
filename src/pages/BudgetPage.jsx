// pages/BudgetPage.jsx
// Set the kinsenas budget

import { useState } from 'react';
import { formatPeso } from '../utils/kinsenas';

// Add or remove preset values here freely
const BUDGET_PRESETS = [3000, 5000, 7500, 10000, 15000, 20000];

export default function BudgetPage({ budget, onSave, kinsenas }) {
  const [value, setValue]   = useState(budget > 0 ? String(budget) : '');
  const [saved, setSaved]   = useState(false);

  const handleSave = () => {
    const n = Number(value);
    if (!value || isNaN(n) || n <= 0) return;
    onSave(n);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="page">
      <h2 className="page-title">💰 Budget Setting</h2>
      <p className="page-sub">Kinsenas: <strong>{kinsenas.label}</strong></p>

      <div className="budget-page-card">
        <p className="current-budget">
          {budget > 0
            ? <>Kasalukuyang budget: <strong>{formatPeso(budget)}</strong></>
            : <span style={{ color: 'var(--red)' }}>Wala ka pang naset na budget!</span>
          }
        </p>

        <div className="form-group">
          <label>Bagong Budget (₱)</label>
          <input
            type="number"
            placeholder="Hal. 7500"
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            min="1"
            autoFocus
          />
        </div>

        {/* Quick-select presets */}
        <div className="preset-row">
          {BUDGET_PRESETS.map(p => (
            <button key={p} className="preset-btn" onClick={() => setValue(String(p))}>
              {formatPeso(p)}
            </button>
          ))}
        </div>

        <button
          className="btn-primary"
          onClick={handleSave}
          style={saved ? { background: 'var(--green)' } : {}}
        >
          {saved ? '✅ Na-save na!' : '💾 I-save ang Budget'}
        </button>
      </div>

      {/* How kinsenas logic works */}
      <div className="budget-tip">
        <h4>💡 Paano gumagana ang Kinsenas logic?</h4>
        <p>
          Ang petsa <strong>1–15</strong> = first half (Una).<br />
          Ang petsa <strong>16–30/31</strong> = second half (Ikalawa).<br /><br />
          Formula para sa daily allowance:
        </p>
        <code className="formula">
          allowed_today = (budget − totalSpent) ÷ daysLeft
        </code>
      </div>
    </div>
  );
}
