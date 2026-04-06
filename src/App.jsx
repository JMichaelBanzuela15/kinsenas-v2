// App.jsx
// Root component — wires auth, routing, and dark mode together

import { useState, useEffect } from 'react';
import { useAppState } from './hooks/useAppState';
import LoginPage        from './pages/LoginPage';
import DashboardPage    from './pages/DashboardPage';
import AddExpensePage   from './pages/AddExpensePage';
import BudgetPage       from './pages/BudgetPage';
import ExpensesPage     from './pages/ExpensesPage';
import SavingsPage      from './pages/SavingsPage';
import NavBar           from './components/NavBar';
import Chatbot          from './components/Chatbot';
import './styles.css';

export default function App() {
  const state = useAppState();
  const [tab, setTab]         = useState('dashboard');
  const [showAdd, setShowAdd] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [editingName, setEditingName] = useState(false);
  const [editedName, setEditedName] = useState(state.user?.name || '');

  // Prevent body scroll when profile menu is open
  useEffect(() => {
    if (showProfile || activeMenu) {
      document.body.classList.add('profile-open');
    } else {
      document.body.classList.remove('profile-open');
    }
    return () => document.body.classList.remove('profile-open');
  }, [showProfile, activeMenu]);

  // Not logged in → show login/register screen
  if (!state.user) {
    return <LoginPage onLogin={(u) => state.login(u)} />;
  }

  return (
    <div className="app-root">
      {/* ── Top bar ── */}
      <header className="top-bar">
        <div className="top-bar-inner">
          <span className="app-logo">
            <span className="logo-dot" />
            KinsenasPH
          </span>
          <div className="top-bar-right">
            <button
              className="icon-btn"
              onClick={() => state.setDark(!state.dark)}
              title={state.dark ? 'Light mode' : 'Dark mode'}
            >
              {state.dark ? '☀️' : '🌙'}
            </button>
            <button
              className="profile-btn"
              onClick={() => setShowProfile(!showProfile)}
              title="Profile"
            >
              <span className="profile-avatar">{state.user?.name?.[0]?.toUpperCase() || '👤'}</span>
            </button>
          </div>

          {showProfile && (
            <div className="profile-menu-overlay" onClick={() => setShowProfile(false)}>
              <div className="profile-menu" onClick={(e) => e.stopPropagation()}>
                <div className="profile-header">
                  <div className="profile-avatar-large">{state.user?.name?.[0]?.toUpperCase() || '👤'}</div>
                  <div className="profile-info">
                    {editingName ? (
                      <input
                        type="text"
                        className="profile-name-input"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        onBlur={() => {
                          setEditingName(false);
                          if (editedName.trim() && editedName !== state.user?.name) {
                            localStorage.setItem('userName', editedName.trim());
                            window.location.reload();
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.currentTarget.blur();
                          }
                        }}
                        autoFocus
                      />
                    ) : (
                      <h3 className="profile-name" onClick={() => setEditingName(true)}>
                        {editedName || 'User'} ✏️
                      </h3>
                    )}
                    <p className="profile-email">{state.user?.email || 'user@example.com'}</p>
                  </div>
                </div>

                <div className="profile-menu-items">
                  <button className="profile-menu-item" onClick={() => setActiveMenu('settings')}>
                    <span className="menu-icon">⚙️</span>
                    <span className="menu-label">Settings</span>
                    <span className="menu-arrow">›</span>
                  </button>
                  <button className="profile-menu-item" onClick={() => setActiveMenu('security')}>
                    <span className="menu-icon">🔒</span>
                    <span className="menu-label">Security</span>
                    <span className="menu-arrow">›</span>
                  </button>
                  <button className="profile-menu-item" onClick={() => setActiveMenu('help')}>
                    <span className="menu-icon">❓</span>
                    <span className="menu-label">Help & Support</span>
                    <span className="menu-arrow">›</span>
                  </button>
                  <button className="profile-menu-item" onClick={() => setActiveMenu('about')}>
                    <span className="menu-icon">ℹ️</span>
                    <span className="menu-label">About KinsenasPH</span>
                    <span className="menu-arrow">›</span>
                  </button>
                  
                  <button
                    className="profile-menu-logout"
                    onClick={() => {
                      setShowProfile(false);
                      setConfirmLogout(true);
                    }}
                  >
                    <span className="logout-menu-icon">🚪</span>
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Page content ── */}
      <main className="main-content">
        {tab === 'dashboard' && (
          <DashboardPage
            state={state}
            onAddExpense={() => setShowAdd(true)}
            onNav={setTab}
          />
        )}
        {tab === 'expenses' && (
          <ExpensesPage
            expenses={state.expenses}
            onDelete={state.deleteExpense}
            onAdd={() => setShowAdd(true)}
          />
        )}
        {tab === 'budget' && (
          <BudgetPage
            budget={state.budget}
            onSave={state.setBudget}
            kinsenas={state.kinsenas}
          />
        )}
        {tab === 'savings' && (
          <SavingsPage
            goal={state.goal}
            onCreateGoal={state.createGoal}
            onAddSavings={state.addSavings}
            onDeleteGoal={state.deleteGoal}
          />
        )}
      </main>

      {/* ── Add expense modal ── */}
      {showAdd && (
        <AddExpensePage
          onAdd={state.addExpense}
          onClose={() => setShowAdd(false)}
          remaining={state.remaining}
        />
      )}

      {/* ── Bottom navigation ── */}
      <NavBar current={tab} onNav={setTab} />

      {/* ── Chatbot assistant ── */}
      <Chatbot />

      {/* ── Menu Content Panels ── */}
      {activeMenu === 'settings' && (
        <div className="menu-panel-overlay" onClick={() => setActiveMenu(null)}>
          <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
            <button className="menu-panel-back" onClick={() => setActiveMenu(null)}>← Back</button>
            <h2>⚙️ Settings</h2>
            <div className="menu-panel-content">
              <div className="settings-item">
                <label>Theme</label>
                <button 
                  className="settings-toggle"
                  onClick={() => state.setDark(!state.dark)}
                >
                  {state.dark ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
              </div>
              <div className="settings-item">
                <label>App Language</label>
                <select className="settings-select">
                  <option>English</option>
                  <option>Filipino</option>
                </select>
              </div>
              <div className="settings-item">
                <label>Notifications</label>
                <button className="settings-toggle">🔔 Enabled</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMenu === 'security' && (
        <div className="menu-panel-overlay" onClick={() => setActiveMenu(null)}>
          <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
            <button className="menu-panel-back" onClick={() => setActiveMenu(null)}>← Back</button>
            <h2>🔒 Security</h2>
            <div className="menu-panel-content">
              <div className="settings-item">
                <label>Password</label>
                <p style={{color: 'var(--text2)', fontSize: '0.85rem', marginBottom: '10px'}}>Last changed 3 months ago</p>
                <button className="btn-settings">Change Password</button>
              </div>
              <div className="settings-item">
                <label>Account Status</label>
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', background: 'var(--bg3)', borderRadius: '10px'}}>
                  <span style={{fontSize: '1.2rem'}}>✅</span>
                  <span style={{fontSize: '0.9rem', fontWeight: '600'}}>Account Secure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMenu === 'help' && (
        <div className="menu-panel-overlay" onClick={() => setActiveMenu(null)}>
          <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
            <button className="menu-panel-back" onClick={() => setActiveMenu(null)}>← Back</button>
            <h2>❓ Help & Support</h2>
            <div className="menu-panel-content">
              <div className="settings-item">
                <label>FAQ</label>
                <p style={{fontSize: '0.85rem', color: 'var(--text2)'}}>How do I track expenses? • Managing budgets • Savings tips</p>
              </div>
              <div className="settings-item">
                <label>Contact Support</label>
                <button className="btn-settings">💬 Chat with us</button>
              </div>
              <div className="settings-item">
                <label>Report Issues</label>
                <button className="btn-settings">🐛 Report Bug</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMenu === 'about' && (
        <div className="menu-panel-overlay" onClick={() => setActiveMenu(null)}>
          <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
            <button className="menu-panel-back" onClick={() => setActiveMenu(null)}>← Back</button>
            <h2>ℹ️ About KinsenasPH</h2>
            <div className="menu-panel-content">
              <div style={{textAlign: 'center', marginBottom: '20px'}}>
                <div style={{fontSize: '3rem', marginBottom: '10px'}}>₱</div>
                <h3 style={{fontSize: '1.2rem', fontWeight: '800', margin: '0 0 4px 0'}}>KinsenasPH v1.0</h3>
                <p style={{fontSize: '0.85rem', color: 'var(--text2)'}}>Your personal finance companion</p>
              </div>
              <div className="settings-item">
                <label>About Us</label>
                <p style={{fontSize: '0.85rem', color: 'var(--text2)', lineHeight: '1.5'}}>Track your expenses, manage your budget, and achieve your savings goals with KinsenasPH. Designed for Filipinos, by Filipinos.</p>
              </div>
              <div className="settings-item">
                <label>Version</label>
                <p style={{fontSize: '0.9rem'}}>1.0.0</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Logout Confirmation Modal ── */}
      {confirmLogout && (
        <div className="logout-modal-overlay">
          <div className="logout-modal">
            <div className="logout-modal-icon">🚪</div>
            <h2 className="logout-modal-title">Logout?</h2>
            <p className="logout-modal-message">Are you sure you want to logout? You'll need to sign in again to access your account.</p>
            <div className="logout-modal-actions">
              <button
                className="btn-secondary logout-modal-cancel"
                onClick={() => setConfirmLogout(false)}
              >
                Cancel
              </button>
              <button
                className="btn-logout-confirm"
                onClick={() => {
                  state.logout();
                  setConfirmLogout(false);
                }}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
