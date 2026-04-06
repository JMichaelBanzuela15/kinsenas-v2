// pages/AddExpensePage.jsx
// Modal / bottom sheet for adding a new expense

import { useState } from 'react';
import { CATEGORIES } from '../utils/storage';
import { getTodayISO } from '../utils/kinsenas';

export default function AddExpensePage({ onAdd, onClose, remaining = Infinity }) {
  const [amount,   setAmount]   = useState('');
  const [category, setCategory] = useState('food');
  const [date,     setDate]     = useState(getTodayISO());
  const [note,     setNote]     = useState('');
  const [error,    setError]    = useState('');

  const handleSubmit = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError('Maglagay ng tamang halaga ha');
      return;
    }
    
    const expenseAmount = Number(amount);
    
    // Check if expense exceeds remaining balance (if remaining is available)
    if (remaining !== Infinity && remaining !== undefined && remaining !== null) {
      // If they're already overspent or will overspend
      if (expenseAmount > remaining && remaining >= 0) {
        setError(`❌ Lampas! Natitira mo lang ₱${Number(remaining).toLocaleString()}`);
        return;
      }
      // If already overspent, don't allow anymore
      if (remaining < 0) {
        setError(`❌ Budget mo na naubos na! Walang pwedeng i-add.`);
        return;
      }
    }
    
    onAdd({ amount: expenseAmount, category, date, note: note.trim() });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">

        {/* Header */}
        <div className="modal-header">
          <h2>💵 Mag-add ng Gastos</h2>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>

        {/* Amount */}
        <div className="form-group">
          <label>Halaga (₱) {remaining !== Infinity && remaining !== undefined && <span style={{color: '#666', fontSize: '0.85rem'}}>→ Natitira: ₱{Number(remaining).toLocaleString()}</span>}</label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            min="0"
            step="0.01"
            autoFocus
            style={amount && Number(amount) > remaining && remaining !== Infinity && remaining !== undefined && remaining >= 0 ? {borderColor: '#ef4444', borderWidth: '2px'} : {}}
          />
          {amount && Number(amount) > remaining && remaining !== Infinity && remaining !== undefined && remaining >= 0 && (
            <small style={{color: '#ef4444', display: 'block', marginTop: '4px'}}>⚠️ Lampas! Natitira lang ₱{Number(remaining).toLocaleString()}</small>
          )}
          {remaining !== Infinity && remaining !== undefined && remaining < 0 && (
            <small style={{color: '#ef4444', display: 'block', marginTop: '4px'}}>⚠️ Budget naubos na!</small>
          )}
        </div>

        {/* Category grid */}
        <div className="form-group">
          <label>Kategorya</label>
          <div className="category-grid">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                className={`cat-btn ${category === cat.value ? 'active' : ''}`}
                style={{ '--cat-color': cat.color }}
                onClick={() => setCategory(cat.value)}
              >
                {cat.icon} {cat.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div className="form-group">
          <label>Petsa</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>

        {/* Note */}
        <div className="form-group">
          <label>Note (optional)</label>
          <input
            type="text"
            placeholder="e.g. Jollibee lunch"
            value={note}
            onChange={e => setNote(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        {error && <div className="error-msg">⚠️ {error}</div>}

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>✅ I-save</button>
        </div>
      </div>
    </div>
  );
}
