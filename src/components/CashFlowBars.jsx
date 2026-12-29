import React, { useMemo } from 'react';
import { Activity } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatINRCompact, formatMonthLabel } from '../utils/format';
import styles from './CashFlowBars.module.css';

export default function CashFlowBars() {
  const { transactions, setSelectedMonth, selectedMonth } = useBudget();

  const months = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (!t.date || t.date.length < 7) return;
      const key = t.date.slice(0, 7);
      if (!map[key]) map[key] = { key, income: 0, expense: 0 };
      if (t.type === 'income') map[key].income += Number(t.amount);
      else map[key].expense += Number(t.amount);
    });
    return Object.values(map)
      .sort((a, b) => a.key.localeCompare(b.key))
      .slice(-6);
  }, [transactions]);

  const maxVal = useMemo(() => {
    const highest = months.reduce((m, item) => Math.max(m, item.income, item.expense), 0);
    return highest > 0 ? highest : 1;
  }, [months]);

  return (
    <section className={styles.card} aria-label="Monthly cash flow comparison">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <span className={styles.iconWrap}>
            <Activity size={16} />
          </span>
          <div>
            <h2 className={styles.title}>Monthly Cash Flow</h2>
            <p className={styles.sub}>Income vs Expense across recent months</p>
          </div>
        </div>
        <div className={styles.keys}>
          <span className={styles.keyItem}>
            <span className={`${styles.dot} ${styles.incomeDot}`} /> Income
          </span>
          <span className={styles.keyItem}>
            <span className={`${styles.dot} ${styles.expenseDot}`} /> Expense
          </span>
        </div>
      </div>

      {months.length === 0 ? (
        <div className={styles.empty}>No monthly data yet.</div>
      ) : (
        <div className={styles.chart}>
          {months.map((m) => {
            const incH = Math.max(4, Math.round((m.income / maxVal) * 100));
            const expH = Math.max(4, Math.round((m.expense / maxVal) * 100));
            const active = selectedMonth === m.key;
            const shortLabel = formatMonthLabel(m.key).split(' ')[0].slice(0, 3);
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setSelectedMonth(m.key)}
                className={`${styles.col} ${active ? styles.colActive : ''}`}
                title={`View ${formatMonthLabel(m.key)}`}
              >
                <div className={styles.barGroup}>
                  <div className={styles.barSlot}>
                    <span className={`${styles.barVal} tabular`}>{formatINRCompact(m.income)}</span>
                    <div
                      className={`${styles.bar} ${styles.incomeBar}`}
                      style={{ height: `${m.income > 0 ? incH : 2}%` }}
                    />
                  </div>
                  <div className={styles.barSlot}>
                    <span className={`${styles.barVal} tabular`}>
                      {formatINRCompact(m.expense)}
                    </span>
                    <div
                      className={`${styles.bar} ${styles.expenseBar}`}
                      style={{ height: `${m.expense > 0 ? expH : 2}%` }}
                    />
                  </div>
                </div>
                <span className={styles.label}>{shortLabel}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
