// components/BarChart.jsx
// SVG-free bar chart using CSS for daily expense visualization

import { formatPeso, isToday } from '../utils/kinsenas';

const BAR_HEIGHT = 100; // max bar height in px

export default function BarChart({ data }) {
  if (!data || data.length === 0) return null;

  const max = Math.max(...data.map(d => d.amount), 1);

  return (
    <div className="bar-chart-wrap">
      <div className="bar-chart">
        {data.map(({ date, amount }, i) => {
          const h     = Math.max((amount / max) * BAR_HEIGHT, 3);
          const today = isToday(date);
          return (
            <div key={i} className="bar-col">
              <div className="bar-tooltip">{formatPeso(amount)}</div>
              <div className="bar-outer" style={{ height: BAR_HEIGHT }}>
                <div
                  className={`bar-fill ${today ? 'today' : ''}`}
                  style={{ height: h }}
                />
              </div>
              <span className="bar-label">{date.slice(5)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
