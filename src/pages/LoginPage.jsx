// pages/LoginPage.jsx
// Login and Register screen

import { useState } from 'react';
import { login, register } from '../context/AuthContext';

export default function LoginPage({ onLogin }) {
  const [mode, setMode]         = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [shake, setShake]       = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!username.trim() || !password.trim()) {
      setError('Please enter your password'); triggerShake(); return;
    }
    
    // Show modal and start loading
    setShowModal(true);
    setIsLoading(true);
    
    // Simulate a brief delay for better UX
    setTimeout(() => {
      const result = mode === 'login'
        ? login(username, password)
        : register(username, password);

      if (!result.ok) { 
        setError(result.error); 
        triggerShake();
        setShowModal(false);
        setIsLoading(false);
      }
      else { 
        // Keep modal open and transition to success for a moment
        setIsLoading(false);
        setTimeout(() => {
          setShowModal(false);
          onLogin(username);
        }, 600);
      }
    }, 800);
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const switchMode = (m) => { setMode(m); setError(''); };

  return (
    <div className="login-page">
      <div className={`login-card ${shake ? 'shake' : ''}`}>

        {/* Header */}
        <div className="login-header">
          <div className="logo-mark">₱</div>
          <h1>KinsenasPH</h1>
          <p>Track mo ang gastos mo</p>
        </div>

        {/* Mode switch */}
        <div className="tab-switch">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>
            Login
          </button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => switchMode('register')}>
            Register
          </button>
        </div>

        {/* Form */}
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="e.g. juan123"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            autoFocus
          />
        </div>
        <div className="form-group password-group">
          <label>Password</label>
          <div className="password-input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>

        {error && <div className="error-msg">⚠️ {error}</div>}

        <button className="btn-login-modern" onClick={handleSubmit}>
          {mode === 'login' ? ' Login' : ' Create Account'}
        </button>

        <p className="login-hint">
          {mode === 'login' ? 'Wala pa? ' : 'Meron na? '}
          <span onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Mag-register' : 'Mag-login'}
          </span>
        </p>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className={`modal-icon ${isLoading ? 'loading' : 'success'}`}>
              {isLoading ? '⏳' : '✓'}
            </div>
            <h2 className="modal-title">
              {mode === 'login' ? 'Nag-login ka na' : 'Account created'}
            </h2>
            <p className="modal-username">{username}</p>
            <p className="modal-message">
              {isLoading ? 'Sandali lang...' : 'Success! Welcome'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
