// hooks/useAppState.js
// Central state manager — all computed values + actions in one place

import { useState, useEffect, useCallback } from 'react';
import { getCurrentUser, logout as authLogout } from '../context/AuthContext';
import {
  getUserData, saveBudget, addExpense as storeAdd,
  deleteExpense as storeDel, saveGoal as storeGoal,
  addSavings as storeAddSavings, deleteGoal as storeDelGoal,
} from '../utils/storage';
import {
  getKinsenas, isInCurrentKinsenas, isToday,
  getAllowedToday, getDaysLeft,
} from '../utils/kinsenas';

export function useAppState() {
  const [user, setUser]     = useState(() => getCurrentUser());
  const [data, setData]     = useState(null);
  const [dark, setDark]     = useState(() => localStorage.getItem('kinsenas_dark') === 'true');

  // Sync data from localStorage whenever user changes
  const refresh = useCallback(() => {
    if (!user) return;
    setData(getUserData(user));
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  // Auto-refresh data every 1 second to catch changes from chatbot or other sources
  useEffect(() => {
    const interval = setInterval(() => {
      refresh();
    }, 1000);
    return () => clearInterval(interval);
  }, [refresh]);

  // Persist dark mode preference + apply to DOM
  useEffect(() => {
    localStorage.setItem('kinsenas_dark', dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  // ── Auth ──────────────────────────────────────────────────────────────────
  const login  = (username) => { setUser(username); };
  const logout = () => { authLogout(); setUser(null); setData(null); };

  // ── Budget ────────────────────────────────────────────────────────────────
  const setBudget = (amount) => { saveBudget(user, amount); refresh(); };

  // ── Expenses ──────────────────────────────────────────────────────────────
  const addExpense    = (expense) => { storeAdd(user, expense); refresh(); };
  const deleteExpense = (id)      => { storeDel(user, id); refresh(); };

  // ── Savings Goal ──────────────────────────────────────────────────────────
  const createGoal  = (goal)   => { storeGoal(user, { ...goal, saved: 0, history: [] }); refresh(); };
  const addSavings  = (amount) => { storeAddSavings(user, amount); refresh(); };
  const deleteGoal  = ()       => { storeDelGoal(user); refresh(); };

  // ── Computed values ───────────────────────────────────────────────────────
  const kinsenas       = getKinsenas();
  const expenses       = data?.expenses || [];
  const budget         = data?.budget   || 0;
  const goal           = data?.goal     || null;

  const kinsenaExpenses = expenses.filter(e => isInCurrentKinsenas(e.date, kinsenas));
  const todayExpenses   = expenses.filter(e => isToday(e.date));

  const totalKinsenas = kinsenaExpenses.reduce((s, e) => s + Number(e.amount), 0);
  const totalToday    = todayExpenses.reduce((s, e)   => s + Number(e.amount), 0);
  const remaining     = budget - totalKinsenas;
  const daysLeft      = getDaysLeft(kinsenas);
  const allowedToday  = getAllowedToday(budget, totalKinsenas, daysLeft);
  const isSafe        = budget > 0 && allowedToday > 0;

  // Category totals for the current kinsenas (used in breakdown + tips)
  const categoryTotals = kinsenaExpenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
    return acc;
  }, {});

  return {
    // Auth
    user, login, logout,
    // UI
    dark, setDark,
    // Budget
    budget, setBudget,
    // Expenses
    expenses, kinsenaExpenses, todayExpenses,
    addExpense, deleteExpense,
    // Computed
    totalKinsenas, totalToday, remaining,
    daysLeft, allowedToday, isSafe,
    kinsenas, categoryTotals,
    // Savings
    goal, createGoal, addSavings, deleteGoal,
    // Misc
    refresh,
  };
}
