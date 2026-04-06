// pages/ExpensesPage.jsx
// Full expenses list with category filter

import { useState } from 'react';
import { CATEGORIES, getCategoryMeta } from '../utils/storage';
import { formatPeso } from '../utils/kinsenas';
import { ExpenseRow } from './DashboardPage';

export default function ExpensesPage({ expenses, onDelete, onAdd }) {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? expenses : expenses.filter(e => e.category === filter);
  const sorted   = [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  const total    = sorted.reduce((s, e) => s + Number(e.amount), 0);

  return (
    <div className="page">
      <div className="section-header">
        <h2 className="page-title"> Lahat ng Gastos</h2>
        <button className="btn-add small" onClick={onAdd}>+ Add</button>
      </div>

      {/* Total count */}
      {expenses.length > 0 && (
        <p className="expenses-total">
          Total: <strong>{formatPeso(total)}</strong>
          <span className="expenses-count"> ({sorted.length} items)</span>
        </p>
      )}

      {/* Category filter chips */}
      <div className="filter-scroll">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Lahat
        </button>
        {CATEGORIES.map(c => (
          <button
            key={c.value}
            className={`filter-btn ${filter === c.value ? 'active' : ''}`}
            style={{ '--cat-color': c.color }}
            onClick={() => setFilter(c.value)}
          >
            {c.icon} {c.label.split(' ')[0]}
          </button>
        ))}
      </div>

      {sorted.length === 0
        ? <div className="empty-state">Wala pang gastos dito</div>
        : sorted.map(e => (
            <ExpenseRow key={e.id} expense={e} onDelete={() => onDelete(e.id)} />
          ))
      }
    </div>
  );
}
