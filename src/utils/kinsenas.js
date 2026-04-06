// utils/kinsenas.js
// Core kinsenas date logic and budget math

/**
 * Returns the current kinsenas period based on the date.
 * Day 1–15  → first half (Una)
 * Day 16–end → second half (Ikalawa)
 */
export function getKinsenas(date = new Date()) {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const lastDay = new Date(year, month + 1, 0).getDate();

  if (day <= 15) {
    return {
      half: 'first',
      label: 'Una (1–15)',
      start: new Date(year, month, 1),
      end: new Date(year, month, 15),
      days: 15,
    };
  } else {
    return {
      half: 'second',
      label: `Ikalawa (16–${lastDay})`,
      start: new Date(year, month, 16),
      end: new Date(year, month, lastDay),
      days: lastDay - 15,
    };
  }
}

/** How many days are left in the kinsenas period (inclusive of today) */
export function getDaysLeft(kinsenas, today = new Date()) {
  const end = kinsenas.end;
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const endMid = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.max(Math.ceil((endMid - todayMid) / (1000 * 60 * 60 * 24)) + 1, 1);
}

/** Check if an expense date falls within the given kinsenas period */
export function isInCurrentKinsenas(expenseDate, kinsenas) {
  // Parse the expense date (should be YYYY-MM-DD format)
  const [year, month, day] = expenseDate.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  
  // Also normalize the kinsenas dates to just the date part (no time)
  const start = new Date(kinsenas.start.getFullYear(), kinsenas.start.getMonth(), kinsenas.start.getDate());
  const end = new Date(kinsenas.end.getFullYear(), kinsenas.end.getMonth(), kinsenas.end.getDate());
  
  return d >= start && d <= end;
}

/** Check if a date string is today */
export function isToday(expenseDate) {
  const d = new Date(expenseDate);
  const today = new Date();
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
}

/**
 * Core kinsenas budget formula:
 * allowed_today = (budget - totalSpent) / daysLeft
 */
export function getAllowedToday(budget, totalSpent, daysLeft) {
  const remaining = budget - totalSpent;
  if (daysLeft <= 0) return 0;
  return Math.max(remaining / daysLeft, 0);
}

/** Format number as Philippine Peso */
export function formatPeso(amount) {
  return '₱' + Number(amount).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Returns today's date as YYYY-MM-DD string */
export function getTodayISO() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}
