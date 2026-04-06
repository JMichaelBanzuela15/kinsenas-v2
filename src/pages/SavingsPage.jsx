// pages/SavingsPage.jsx
// Savings goal tracker — set a goal, add savings, view history

import { useState } from 'react';
import { formatPeso } from '../utils/kinsenas';

export default function SavingsPage({ goal, onCreateGoal, onAddSavings, onDeleteGoal }) {
  const [goalName,   setGoalName]   = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [saveAmt,    setSaveAmt]    = useState('');
  const [formError,  setFormError]  = useState('');
  const [addError,   setAddError]   = useState('');

  const handleCreateGoal = () => {
    if (!goalName.trim())               { setFormError('Lagyan ng pangalan ang goal mo'); return; }
    if (!goalTarget || Number(goalTarget) <= 0) { setFormError('Maglagay ng valid na target amount'); return; }
    onCreateGoal({ name: goalName.trim(), target: Number(goalTarget) });
    setGoalName(''); setGoalTarget(''); setFormError('');
  };

  const handleAddSavings = () => {
    if (!saveAmt || Number(saveAmt) <= 0) { setAddError('Maglagay ng halaga'); return; }
    onAddSavings(Number(saveAmt));
    setSaveAmt(''); setAddError('');
  };

  // ── No goal yet — show setup form ────────────────────────────────────────
  if (!goal) {
    return (
      <div className="page">
        <h2 className="page-title">🎯 Savings Goal</h2>
        <p className="page-sub">I-set ang iyong pangarap na savings!</p>

        <div className="savings-form-card">
          <div className="form-group">
            <label>Pangalan ng Goal</label>
            <input
              type="text"
              placeholder="e.g. Bagong Laptop, Bakasyon, Emergency Fund"
              value={goalName}
              onChange={e => setGoalName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Target Amount (₱)</label>
            <input
              type="number"
              placeholder="e.g. 30000"
              value={goalTarget}
              onChange={e => setGoalTarget(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleCreateGoal()}
              min="1"
            />
          </div>
          {formError && <div className="error-msg">⚠️ {formError}</div>}
          <button className="btn-primary" onClick={handleCreateGoal}>🎯 I-set ang Goal</button>
        </div>

        <div className="savings-why-card">
          <p className="savings-why-title">💡 Bakit kailangan ng Savings Goal?</p>
          <p className="savings-why-body">
            Ang Filipinos ay madalas maubusan ng pera bago mag-sweldo kasi walang savings plan.
            I-set mo ang goal mo para mas motivated ka mag-tipid sa bawat kinsenas!
          </p>
        </div>
      </div>
    );
  }

  // ── Goal exists — show progress + add savings ────────────────────────────
  const pct       = Math.min((goal.saved / goal.target) * 100, 100);
  const remaining = Math.max(goal.target - goal.saved, 0);
  const achieved  = pct >= 100;

  return (
    <div className="page">
      <h2 className="page-title">🎯 Savings Goal</h2>
      <p className="page-sub">Kaya mo 'yan bro! 💪</p>

      {/* Progress card */}
      <div className="goal-card">
        <div className="goal-glow" />
        <div className="goal-glow2" />
        <div className="goal-card-header">
          <div>
            <p className="goal-label">Ang goal mo</p>
            <p className="goal-name">{goal.name}</p>
          </div>
          <span className="goal-pct">{pct.toFixed(0)}%</span>
        </div>
        <div className="goal-bar">
          <div className="goal-fill" style={{ width: pct + '%' }} />
        </div>
        <div className="goal-meta">
          <span>Naimpok: {formatPeso(goal.saved)}</span>
          <span>Target: {formatPeso(goal.target)}</span>
        </div>
      </div>

      {/* Achieved banner */}
      {achieved && (
        <div className="goal-achieved-banner">
          <div style={{ fontSize: '1.8rem' }}>🎉</div>
          <div>
            <p className="goal-achieved-title">Naabot mo na ang goal mo!</p>
            <p className="goal-achieved-sub">Congrats bro! Proud ka na!</p>
          </div>
        </div>
      )}

      {/* Add savings */}
      {!achieved && (
        <div className="savings-add-card">
          <p className="savings-add-label">Kulang pa: <strong>{formatPeso(remaining)}</strong></p>
          <p style={{ fontSize: '.76rem', color: 'var(--text2)', marginBottom: '10px' }}>
            Mag-add ng savings para maabot ang goal:
          </p>
          <div className="savings-add-row">
            <input
              type="number"
              placeholder="Halaga (₱)"
              value={saveAmt}
              onChange={e => setSaveAmt(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddSavings()}
              min="1"
            />
            <button className="btn-add-savings" onClick={handleAddSavings}>+ I-add</button>
          </div>
          {addError && <div className="error-msg" style={{ marginTop: '8px' }}>⚠️ {addError}</div>}
        </div>
      )}

      {/* Savings history */}
      {goal.history && goal.history.length > 0 && (
        <div className="savings-history-card">
          <p className="savings-history-title">📋 History</p>
          {goal.history.slice(-8).reverse().map((h, i) => (
            <div key={i} className="savings-history-row">
              <span className="savings-history-date">{h.date}</span>
              <span className="savings-history-amt">+{formatPeso(h.amount)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Reset goal */}
      <button
        className="btn-delete-goal"
        onClick={() => { if (window.confirm('Sure ka bang i-reset ang goal mo?')) onDeleteGoal(); }}
      >
        🗑️ I-reset ang Goal
      </button>
    </div>
  );
}
