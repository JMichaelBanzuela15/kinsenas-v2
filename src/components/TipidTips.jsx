// components/TipidTips.jsx
// Smart, context-aware tipid suggestions based on the user's actual spending

/**
 * To add a new tip rule:
 * 1. Add a condition block in genTips()
 * 2. Return an object: { icon, message, tag: 'ok' | 'warn' | 'danger', tagLabel }
 * 3. Push it into the tips array
 */

function genTips({ budget, totalKinsenas, categoryTotals, allowedToday, daysLeft }) {
  if (!budget) return [];

  const tips = [];
  const pct  = (totalKinsenas / budget) * 100;

  // ── Overall budget status ──────────────────────────────────────────────────
  if (pct > 85) {
    tips.push({
      icon: '🚨',
      message: `<strong>${pct.toFixed(0)}% ng budget mo nagastos na!</strong> Halos ubos na. Extreme tipid mode na bro.`,
      tag: 'danger', tagLabel: '🔴 Critical',
    });
  } else if (pct > 65) {
    tips.push({
      icon: '⚠️',
      message: `<strong>${pct.toFixed(0)}% nagastos na</strong> at ${daysLeft} araw pa natitira. Medyo maingat na.`,
      tag: 'warn', tagLabel: '🟡 Warning',
    });
  } else {
    tips.push({
      icon: '✅',
      message: `<strong>Ayos ka pa!</strong> ${(100 - pct).toFixed(0)}% ng budget nandoon pa. Keep it up!`,
      tag: 'ok', tagLabel: '🟢 On track',
    });
  }

  // ── Food spending ──────────────────────────────────────────────────────────
  const foodAmt = categoryTotals['food'] || 0;
  if (foodAmt / budget > 0.40) {
    tips.push({
      icon: '🍚',
      message: `<strong>${((foodAmt / budget) * 100).toFixed(0)}% ng budget sa pagkain.</strong> Subukan ang lutong bahay para makatipid!`,
      tag: 'warn', tagLabel: 'Malaki sa Food',
    });
  }

  // ── Leisure spending ───────────────────────────────────────────────────────
  const leisureAmt = categoryTotals['leisure'] || 0;
  if (leisureAmt > 0 && leisureAmt / budget > 0.20) {
    tips.push({
      icon: '🎮',
      message: `<strong>₱${leisureAmt.toLocaleString()} sa libangan</strong> ngayong kinsenas. Tama lang bro, pero bantayan mo.`,
      tag: 'warn', tagLabel: 'Check Leisure',
    });
  }

  // ── Daily allowance almost gone ────────────────────────────────────────────
  if (allowedToday < 200 && allowedToday > 0 && budget > 0) {
    tips.push({
      icon: '💸',
      message: `<strong>₱${allowedToday.toFixed(0)} na lang ang allowed today.</strong> Mag-pack na ng baon para hindi maubusan!`,
      tag: 'danger', tagLabel: 'Maingat na',
    });
  }

  // ── Doing great near end of period ────────────────────────────────────────
  if (pct < 40 && daysLeft <= 5) {
    tips.push({
      icon: '🎉',
      message: `<strong>Husay! ${(100 - pct).toFixed(0)}% ng budget natitira</strong> at ${daysLeft} araw na lang. I-save mo na ang sobra!`,
      tag: 'ok', tagLabel: '💪 Tipid King/Queen',
    });
  }

  // ── Shopping spike ─────────────────────────────────────────────────────────
  const shoppingAmt = categoryTotals['shopping'] || 0;
  if (shoppingAmt / budget > 0.30) {
    tips.push({
      icon: '🛒',
      message: `<strong>${((shoppingAmt / budget) * 100).toFixed(0)}% napunta sa shopping.</strong> Mag-isip muna bago bumili ng hindi kailangan!`,
      tag: 'warn', tagLabel: 'Shopping Check',
    });
  }

  return tips.slice(0, 3); // max 3 tips shown at a time
}

export default function TipidTips({ budget, totalKinsenas, categoryTotals, allowedToday, daysLeft }) {
  const tips = genTips({ budget, totalKinsenas, categoryTotals, allowedToday, daysLeft });
  if (tips.length === 0) return null;

  return (
    <div className="section">
      <h3 className="section-title" style={{ marginBottom: '10px' }}>💡 Tipid Tips</h3>
      <div className="tips-list">
        {tips.map((tip, i) => (
          <div key={i} className="tip-card">
            <span className="tip-icon">{tip.icon}</span>
            <div className="tip-body">
              <p
                className="tip-message"
                dangerouslySetInnerHTML={{ __html: tip.message }}
              />
              <span className={`tip-tag ${tip.tag}`}>{tip.tagLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
