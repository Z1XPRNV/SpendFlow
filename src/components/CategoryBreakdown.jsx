import React from 'react';
import { BarChart3 } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { getCategoryMeta } from '../data/categories';
import { formatINR } from '../utils/format';
import styles from './CategoryBreakdown.module.css';

export default function CategoryBreakdown({ compact = false }) {
  const { summary, filters, updateFilter, setActiveTab } = useBudget();
  const total = summary.expense;

  const handleSelectCategory = (name) => {
    const next = filters.category === name ? 'all' : name;
    updateFilter('category', next);
    updateFilter('type', next === 'all' ? 'all' : 'expense');
    if (!compact) setActiveTab('overview');
  };

  return (
    <section className={styles.card} aria-label="Category spending breakdown">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <span className={styles.iconWrap}>
            <BarChart3 size={16} />
          </span>
          <div>
            <h2 className={styles.title}>Spending Breakdown</h2>
            <p className={styles.sub}>Click a category to filter ledger</p>
          </div>
        </div>
        {filters.category !== 'all' && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => {
              updateFilter('category', 'all');
              updateFilter('type', 'all');
            }}
          >
            Clear
          </button>
        )}
      </div>

      {summary.categoryTotals.length === 0 ? (
        <p className={styles.empty}>No expenses recorded for this period yet.</p>
      ) : (
        <ul className={styles.list}>
          {(compact ? summary.categoryTotals.slice(0, 5) : summary.categoryTotals).map((item) => {
            const meta = getCategoryMeta(item.name, 'expense');
            const pct = total > 0 ? Math.round((item.amount / total) * 100) : 0;
            const isSelected = filters.category === item.name;
            return (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => handleSelectCategory(item.name)}
                  className={`${styles.rowBtn} ${isSelected ? styles.rowSelected : ''}`}
                >
                  <div className={styles.rowTop}>
                    <span className={styles.catName}>
                      <span className={styles.dot} style={{ background: meta.color }} />
                      {item.name}
                    </span>
                    <span className={`${styles.rowStats} tabular`}>
                      <span className={styles.amount}>{formatINR(item.amount)}</span>
                      <span className={styles.pct}>{pct}%</span>
                    </span>
                  </div>
                  <div className={styles.track}>
                    <div
                      className={styles.fill}
                      style={{
                        width: `${Math.max(4, pct)}%`,
                        background: meta.color
                      }}
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
