# SpendFlow — Modern Dark Budget Tracker

A sleek, offline-ready personal budget and expense tracker built with **React + Vite**, **CSS Stylesheets & CSS Modules**, and browser `localStorage` for the **MSBTE K-Scheme Semester 6 Client Side Scripting (`316005`) Microproject** (Practical No. 23).

## Features

### Core Budget Tracking
- **Live Summary Cards:** Net Balance, Total Income, Total Expenses, and Savings Rate with month-over-month percentage deltas.
- **Monthly Budget Limit:** Editable target with an animated threshold progress bar (`On track` / `Approaching limit` / `Over budget`), remaining allowance, daily safe-spend estimate, and top spending category insight.
- **Add & Edit Transactions:** Segmented Income/Expense switch, quick category chips, inline validation (no browser `alert()` popups), and optional notes.
- **Transactions Ledger:** Alternating-row dark table with color-coded amounts, category pills, edit & delete controls, and filtered net subtotal.
- **Search, Filter & Sort:** Live search across title/category/note, filter by type & category, sort by date or amount, and month selector (`All Time` or any month with data).

### Extra Modern Features
- **Interactive SVG Donut Chart:** Expense distribution chart with hover highlight and dynamic center readout (built with zero external chart dependencies).
- **Monthly Cash Flow Bar Chart:** Side-by-side Income vs. Expense bars across recent months; click any month bar to jump to it.
- **Clickable Spending Breakdown:** Horizontal category bars; click a bar to filter the transactions ledger immediately.
- **Quick Templates (1-Click Logging):** Save recurring entries (via the lightning button on the form) and log them with today's date in one click.
- **Savings Goals Tracker:** Create custom goals with target dates & colors, track progress bars, and top up with `+₹500`, `+₹1,000`, or custom amounts.
- **Undo Delete Toast & Safety Confirmations:** Transient floating toast notifications with Undo restore on delete, plus two-click confirmation for clearing all transactions.
- **Data Portability:** Download **CSV** reports (respecting selected month), **Backup JSON** (full app state), and **Restore JSON Backup**.
- **Keyboard Shortcuts:** Press `N` to focus the new transaction form; press `Esc` to cancel edit mode.

## Run Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Syllabus Mapping (`316005` — Client Side Scripting)

| Outcome / Topic | Implementation |
| :--- | :--- |
| **CO2 / Forms & Validation** | Controlled React inputs + inline validation in `TransactionForm.jsx` |
| **CO3 / Tables & Filters** | Alternating-row table, search, filter, sort in `TransactionTable.jsx` & `FilterBar.jsx` |
| **CO4 / React Hooks & Context** | `useState`, `useEffect` (`localStorage`), `useContext`, `useMemo`, `useRef` |
| **CO5 / Events, Lists & Styling** | `.map()` with unique `id` keys, keyboard shortcuts, global CSS + CSS Modules |

### Testing-Friendly (`316314` — Software Testing)
Key inputs, tabs, filters, summary values, buttons, and table rows include deterministic `data-testid` attributes and semantic HTML labels for easy manual test cases and **Selenium WebDriver** automation.
