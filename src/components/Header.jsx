import React, { useRef, useState } from 'react';
import {
  Wallet,
  Calendar,
  Download,
  Upload,
  Sparkles,
  Trash2,
  LayoutDashboard,
  PieChart,
  Target,
  ChevronDown,
  FileSpreadsheet,
  FileJson
} from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatMonthLabel } from '../utils/format';
import styles from './Header.module.css';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
  { id: 'goals', label: 'Goals & Quick Add', icon: Target }
];

export default function Header() {
  const {
    selectedMonth,
    availableMonths,
    setSelectedMonth,
    activeTab,
    setActiveTab,
    loadSampleData,
    clearAllTransactions,
    handleExportCSV,
    handleExportBackup,
    handleImportBackup,
    transactions
  } = useBudget();

  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef(null);

  const handleClearClick = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3500);
      return;
    }
    clearAllTransactions();
    setConfirmClear(false);
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <div className={styles.brand}>
          <div className={styles.logoMark}>
            <Wallet size={20} strokeWidth={2.2} />
          </div>
          <div>
            <h1 className={styles.title}>
              SpendFlow <span className={styles.badge}>PRO</span>
            </h1>
            <p className={styles.subtitle}>Personal Budget &amp; Expense Tracker</p>
          </div>
        </div>

        <div className={styles.controls}>
          <label className={styles.monthPicker} aria-label="Select month">
            <Calendar size={15} className={styles.monthIcon} />
            <select
              data-testid="month-selector"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className={styles.monthSelect}
            >
              <option value="all">All Time</option>
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {formatMonthLabel(m)}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            data-testid="export-csv-btn"
            onClick={handleExportCSV}
            className={styles.secondaryBtn}
            title="Export visible transactions to CSV"
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>

          <div className={styles.menuWrap}>
            <button
              type="button"
              data-testid="data-menu-btn"
              onClick={() => {
                setMenuOpen((o) => !o);
                setConfirmClear(false);
              }}
              className={styles.secondaryBtn}
              aria-expanded={menuOpen}
            >
              <span>Data</span>
              <ChevronDown size={14} className={menuOpen ? styles.chevronOpen : ''} />
            </button>

            {menuOpen && (
              <>
                <div className={styles.backdrop} onClick={() => setMenuOpen(false)} />
                <div className={styles.dropdown} role="menu">
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      loadSampleData();
                      setMenuOpen(false);
                    }}
                  >
                    <Sparkles size={15} />
                    <span>Load Sample Data</span>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      handleExportCSV();
                      setMenuOpen(false);
                    }}
                  >
                    <FileSpreadsheet size={15} />
                    <span>Download CSV</span>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      handleExportBackup();
                      setMenuOpen(false);
                    }}
                  >
                    <FileJson size={15} />
                    <span>Backup JSON</span>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      fileInputRef.current?.click();
                      setMenuOpen(false);
                    }}
                  >
                    <Upload size={15} />
                    <span>Restore JSON Backup</span>
                  </button>
                  <div className={styles.divider} />
                  <button
                    type="button"
                    data-testid="clear-all-btn"
                    className={`${styles.menuItem} ${styles.dangerItem}`}
                    disabled={transactions.length === 0}
                    onClick={handleClearClick}
                  >
                    <Trash2 size={15} />
                    <span>{confirmClear ? 'Click again to confirm!' : 'Clear All Transactions'}</span>
                  </button>
                </div>
              </>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="srOnly"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImportBackup(file);
              e.target.value = '';
            }}
          />
        </div>
      </div>

      <nav className={styles.tabBar} aria-label="Dashboard sections">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.tab} ${active ? styles.tabActive : ''}`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
