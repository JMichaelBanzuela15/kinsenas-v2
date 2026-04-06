// pages/DashboardPage.jsx
// Main dashboard screen

import { formatPeso } from '../utils/kinsenas';
import { getCategoryMeta } from '../utils/storage';
import AllowedCard        from '../components/AllowedCard';
import BarChart           from '../components/BarChart';
import CategoryBreakdown  from '../components/CategoryBreakdown';
import TipidTips          from '../components/TipidTips';

export default function DashboardPage({ state, onAddExpense, onNav }) {
  const {
    user, budget, totalToday, totalKinsenas, remaining,
    daysLeft, allowedToday, isSafe, kinsenas,
    kinsenaExpenses, categoryTotals,
  } = state;

  const pct = budget > 0 ? Math.min((totalKinsenas / budget) * 100, 100) : 0;
  const pctClass = pct > 80 ? 'danger' : pct > 60 ? 'warn' : '';
  const isFirstVisit = state.expenses.length === 0 && budget === 0;

  // Build chart data — daily totals for last 7 days in current kinsenas
  const dailyMap = {};
  kinsenaExpenses.forEach(e => {
    dailyMap[e.date] = (dailyMap[e.date] || 0) + Number(e.amount);
  });
  const chartData = Object.entries(dailyMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-7)
    .map(([date, amount]) => ({ date, amount }));

  return (
    <div className="page">
      {/* Header */}
      <div className="dash-header">
        <div>
          <p className="greeting">Kamusta, {user}! 👋</p>
          <h2 className="period-label">{kinsenas.label}</h2>
          <span className="days-badge">⏳ {daysLeft} araw na natitira</span>
        </div>
        <button className="btn-add" onClick={onAddExpense}>+ Gastos</button>
      </div>

      {/* Onboarding prompt for new users */}
      {isFirstVisit && (
        <div className="onboard-card">
          <h3>Quick start guide 🚀</h3>
          <p>3 steps lang para maayos ang finances mo:</p>
          <div className="steps-row">
            <div className="step"><div className="step-num">1</div><span>I-set ang Budget</span></div>
            <div className="step-divider" />
            <div className="step"><div className="step-num">2</div><span>Mag-add ng Gastos</span></div>
            <div className="step-divider" />
            <div className="step"><div className="step-num">3</div><span>I-check Dashboard</span></div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card accent">
          <span className="stat-label">Gastos mo ngayon</span>
          <span className="stat-value">{formatPeso(totalToday)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Kinsenas</span>
          <span className="stat-value">{formatPeso(totalKinsenas)}</span>
        </div>
        <div className="stat-card green">
          <span className="stat-label">Natitira</span>
          <span className="stat-value">{formatPeso(Math.max(remaining, 0))}</span>
        </div>
      </div>

      {/* Budget progress bar */}
      {budget > 0 && (
        <div className="budget-progress-wrap">
          <div className="budget-progress-label">
            <span>Budget: {formatPeso(budget)}</span>
            <span style={{ color: pct > 80 ? 'var(--red)' : pct > 60 ? 'var(--yellow)' : 'var(--green)' }}>
              {pct.toFixed(0)}% nagastos
            </span>
          </div>
          <div className="budget-bar">
            <div className={`budget-fill ${pctClass}`} style={{ width: pct + '%' }} />
          </div>
        </div>
      )}

      {/* "Pwede ka pa gumastos?" card */}
      <AllowedCard
        allowedToday={allowedToday}
        isSafe={isSafe}
        budget={budget}
        daysLeft={daysLeft}
        onSetBudget={() => onNav('budget')}
      />

      {/* Category breakdown */}
      <CategoryBreakdown totals={categoryTotals} />

      {/* Daily bar chart */}
      {chartData.length > 0 && (
        <div className="section">
          <div className="section-header">
            <h3 className="section-title">📈 Daily Expenses</h3>
            <span className="section-sub">last {chartData.length} days</span>
          </div>
          <BarChart data={chartData} />
        </div>
      )}

      {/* Tipid suggestions */}
      <TipidTips
        budget={budget}
        totalKinsenas={totalKinsenas}
        categoryTotals={categoryTotals}
        allowedToday={allowedToday}
        daysLeft={daysLeft}
      />
    </div>
  );
}

// ─── Expense row (also used inside ExpensesPage) ──────────────────────────────
export function ExpenseRow({ expense, onDelete }) {
  const meta = getCategoryMeta(expense.category);
  return (
    <div className="expense-row" style={{ borderLeftColor: meta.color }}>
      <span className="exp-icon">{meta.icon}</span>
      <div className="exp-info">
        <span className="exp-label">{expense.note || meta.label.split(' ')[0]}</span>
        <span className="exp-date">{expense.date}</span>
      </div>
      <span className="exp-amount">{formatPeso(expense.amount)}</span>
      <button className="btn-del" onClick={onDelete} title="I-delete">×</button>
    </div>
  );
}
