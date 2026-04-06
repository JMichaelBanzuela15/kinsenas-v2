# KinsenasPH 💰

Filipino expense tracker na may kinsenas logic, savings goals, at tipid suggestions.

## Features
- 🔐 User login / register (per-user data)
- 💵 Add expenses with category, date, and note
- 📊 Dashboard — today, kinsenas total, remaining budget
- 🧮 Auto kinsenas detection (1–15 / 16–30/31)
- 💡 "Pwede ka pa gumastos?" daily allowance logic
- 📈 Daily bar chart
- 📊 Category breakdown
- 💡 Tipid suggestions (smart, context-aware)
- 🎯 Savings goal tracker with history
- 🌙 Dark mode

## File Structure

```
src/
├── index.jsx                  # Entry point
├── App.jsx                    # Root component + routing
├── styles.css                 # Full design system
│
├── context/
│   └── AuthContext.js         # Login, register, session (localStorage)
│
├── utils/
│   ├── kinsenas.js            # Core date + budget math
│   └── storage.js             # Data layer, CATEGORIES constant
│
├── hooks/
│   └── useAppState.js         # Central state + computed values
│
├── pages/
│   ├── LoginPage.jsx          # Register / Login screen
│   ├── DashboardPage.jsx      # Main dashboard
│   ├── AddExpensePage.jsx     # Add expense modal
│   ├── BudgetPage.jsx         # Set kinsenas budget
│   ├── ExpensesPage.jsx       # Full expenses list with filter
│   └── SavingsPage.jsx        # Savings goal tracker
│
└── components/
    ├── AllowedCard.jsx        # "Pwede ka pa gumastos?" card
    ├── BarChart.jsx           # Daily expenses bar chart
    ├── CategoryBreakdown.jsx  # "Sa saan napupunta?" bars
    ├── TipidTips.jsx          # Smart tipid suggestions
    └── NavBar.jsx             # Bottom navigation
```

## Kinsenas Logic

```
daily_limit = kinsenas_budget / days_in_period
remaining_days = days_left_in_kinsenas
remaining_money = budget - total_spent_this_kinsenas

allowed_today = remaining_money / remaining_days
```

- Day 1–15  → First half (Una)
- Day 16–30/31 → Second half (Ikalawa)

## Setup

```bash
npm install
npm run dev
```

Then buksan mo ang http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Customization Tips (VSCode)

- **Dagdag ng bagong category** → `src/utils/storage.js` → CATEGORIES array
- **Baguhin ang color scheme** → `src/styles.css` → :root variables
- **Dark mode colors** → `src/styles.css` → [data-theme="dark"] block
- **Budget presets** → `src/pages/BudgetPage.jsx` → presets array
- **Tipid tip logic** → `src/components/TipidTips.jsx` → genTips()
