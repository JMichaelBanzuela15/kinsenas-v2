// components/NavBar.jsx
// Bottom navigation bar — add more tabs here if needed

const TABS = [
  { key: 'dashboard', icon: '🏠', label: 'Home'   },
  { key: 'expenses',  icon: '🧾', label: 'Gastos' },
  { key: 'budget',    icon: '💰', label: 'Budget' },
  { key: 'savings',   icon: '🎯', label: 'Goal'   },
];

export default function NavBar({ current, onNav }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={`nav-btn ${current === tab.key ? 'active' : ''}`}
          onClick={() => onNav(tab.key)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
