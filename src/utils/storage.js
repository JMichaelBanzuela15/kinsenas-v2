// utils/storage.js
// Data access layer — read/write expenses, budget, and savings goal per user

import { getUsers, saveUsers } from '../context/AuthContext';

export function getUserData(username) {
  const users = getUsers();
  return users[username] || { expenses: [], budget: 0, goal: null };
}

export function saveBudget(username, budget) {
  const users = getUsers();
  users[username].budget = Number(budget);
  saveUsers(users);
}

export function addExpense(username, expense) {
  const users = getUsers();
  const id = Date.now().toString();
  users[username].expenses.push({ ...expense, id });
  saveUsers(users);
  return id;
}

export function deleteExpense(username, id) {
  const users = getUsers();
  users[username].expenses = users[username].expenses.filter(e => e.id !== id);
  saveUsers(users);
}

export function saveGoal(username, goal) {
  const users = getUsers();
  users[username].goal = goal;
  saveUsers(users);
}

export function addSavings(username, amount) {
  const users = getUsers();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  users[username].goal.saved = (users[username].goal.saved || 0) + Number(amount);
  users[username].goal.history = users[username].goal.history || [];
  users[username].goal.history.push({ date: dateStr, amount: Number(amount) });
  saveUsers(users);
}

export function deleteGoal(username) {
  const users = getUsers();
  users[username].goal = null;
  saveUsers(users);
}

// ─── Categories ───────────────────────────────────────────────────────────────
// To add a new category, just push a new object here!
export const CATEGORIES = [
  { label: 'Pagkain 🍚',          value: 'food',      color: '#f59e0b', icon: '🍚' },
  { label: 'Transpo 🚌',          value: 'transpo',   color: '#3b82f6', icon: '🚌' },
  { label: 'Bills 💡',            value: 'bills',     color: '#ef4444', icon: '💡' },
  { label: 'Utilities 🚿',        value: 'utilities', color: '#8b5cf6', icon: '🚿' },
  { label: 'Gamit 🛒',            value: 'shopping',  color: '#ec4899', icon: '🛒' },
  { label: 'Libangan 🎮',         value: 'leisure',   color: '#10b981', icon: '🎮' },
  { label: 'Health 💊',           value: 'health',    color: '#06b6d4', icon: '💊' },
  { label: 'Iba Pa ✨',           value: 'other',     color: '#6b7280', icon: '✨' },
];

export function getCategoryMeta(value) {
  return CATEGORIES.find(c => c.value === value) || CATEGORIES[CATEGORIES.length - 1];
}
