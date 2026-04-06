// context/AuthContext.js
// Handles login, register, and session using localStorage

export const AUTH_KEY = 'kinsenas_users';
export const SESSION_KEY = 'kinsenas_session';

export function getUsers() {
  return JSON.parse(localStorage.getItem(AUTH_KEY) || '{}');
}

export function saveUsers(users) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
  return localStorage.getItem(SESSION_KEY) || null;
}

export function login(username, password) {
  const users = getUsers();
  if (!users[username]) return { ok: false, error: 'User not found' };
  if (users[username].password !== password) return { ok: false, error: 'Mali ang password' };
  localStorage.setItem(SESSION_KEY, username);
  return { ok: true };
}

export function register(username, password) {
  const users = getUsers();
  if (users[username]) return { ok: false, error: 'Username already taken' };
  users[username] = { password, expenses: [], budget: 0, goal: null };
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, username);
  return { ok: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
