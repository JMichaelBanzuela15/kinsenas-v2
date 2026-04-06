// components/AllowedCard.jsx
// The star feature: "Pwede ka pa gumastos today?"

import { formatPeso } from '../utils/kinsenas';

export default function AllowedCard({ allowedToday, isSafe, budget, daysLeft, onSetBudget }) {
  // No budget set yet
  if (budget === 0) {
    return (
      <div className="allowed-card no-budget" onClick={onSetBudget} style={{ cursor: 'pointer' }}>
        <span className="allowed-icon">💰</span>
        <div className="allowed-content">
          <p className="allowed-title">Wala pang budget</p>
          <p className="allowed-amount" style={{ fontSize: '1rem' }}>I-set mo na →</p>
          <p className="allowed-sub">Para malaman kung pwede ka pa gumastos</p>
        </div>
        <div className="allowed-glow" />
        <div className="allowed-glow2" />
      </div>
    );
  }

  return (
    <div className={`allowed-card ${isSafe ? 'safe' : 'danger'}`}>
      <span className="allowed-icon">{isSafe ? '✅' : '🛑'}</span>
      <div className="allowed-content">
        <p className="allowed-title">Pwede ka pa gumastos?</p>
        {isSafe ? (
          <>
            <p className="allowed-amount">
              {formatPeso(allowedToday)} <span>ngayon</span>
            </p>
            <p className="allowed-sub">{daysLeft} araw na natitira</p>
          </>
        ) : (
          <>
            <p className="allowed-over">Tipid muna bro 😅</p>
            <p className="allowed-sub">Lumagpas ka na sa daily limit</p>
          </>
        )}
      </div>
      <div className="allowed-glow" />
      <div className="allowed-glow2" />
    </div>
  );
}
