// components/CategoryBreakdown.jsx
// "Sa saan napupunta?" horizontal bar breakdown by category

import { formatPeso } from '../utils/kinsenas';
import { CATEGORIES, getCategoryMeta } from '../utils/storage';

export default function CategoryBreakdown({ totals }) {
  if (!totals || Object.keys(totals).length === 0) return null;

  const sorted = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // show top 5

  const max = sorted[0][1];

  return (
    <div className="category-breakdown-wrap">
      <h3 className="section-title" style={{ marginBottom: '12px' }}>📊 Sa saan napupunta?</h3>
      <div className="cat-breakdown-list">
        {sorted.map(([value, amount]) => {
          const meta = getCategoryMeta(value);
          const pct  = (amount / max) * 100;
          return (
            <div key={value} className="cat-breakdown-row">
              <span className="cat-bd-icon">{meta.icon}</span>
              <span className="cat-bd-label">{meta.label.split(' ')[0]}</span>
              <div className="cat-bd-bar-wrap">
                <div
                  className="cat-bd-bar-fill"
                  style={{ width: pct + '%', background: meta.color }}
                />
              </div>
              <span className="cat-bd-amount">{formatPeso(amount)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
