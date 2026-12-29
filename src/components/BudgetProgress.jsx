import React, { useState } from 'react';
import { Gauge, Pencil, Check, X, AlertTriangle, Flame } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatINR, getDaysLeftInMonth } from '../utils/format';
import styles from './BudgetProgress.module.css';

export default function BudgetProgress() {
  const { summary, monthlyBudget, updateMonthlyBudget, selectedMonth } = useBudget();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(monthlyBudget));

  const pct = monthlyBudget > 0 ? Math.round((summary.expense / monthlyBudget) * 100) : 0;
  const clamped = Math.min(100, Math.max(0, pct));
  const remaining = monthlyBudget - summary.expense;
  const daysLeft = getDaysLeftInMonth(selectedMonth);
  const dailyAllowance = daysLeft && remaining > 0 ? remaining / daysLeft : 0;

  let status = 'safe';
  let statusText = 'On track';
  if (pct >= 100) {
    status = 'danger';
    statusText = 'Over budget';
  } else if (pct >= 75) {
    status = 'warning';
    statusText = 'Approaching limit';
  }

  const handleSave = (e) => {
    e.preventDefault();
    const num = Number(draft);
    if (!num || num <= 0) return;
    updateMonthlyBudget(num);
    setEditing(false);
  };

  const handleStartEdit = () => {
    setDraft(String(monthlyBudget));
    setEditing(true);
  };

  return (
    <section className={styles.card} aria-label="Monthly budget progress">
      <div className={styles.top}>
        <div className={styles.titleRow}>
          <span className={styles.iconWrap}>
            <Gauge size={17} />
          </span>
          <div>
            <h2 className={styles.title}>Monthly Budget Limit</h2>
            <p className={styles.sub}>
              {formatINR(summary.expense)} spent of{' '}
              <strong className="tabular">{formatINR(monthlyBudget)}</strong>
            </p>
          </div>
        </div>

        <div className={styles.right}>
          <span className={`${styles.pill} ${styles[status]}`}>
            {status === 'danger' && <AlertTriangle size={12} />}
            {statusText} · {pct}%
          </span>

          {!editing ? (
            <button
              type="button"
              data-testid="edit-budget-btn"
              onClick={handleStartEdit}
              className={styles.editBtn}
              title="Edit monthly budget limit"
            >
              <Pencil size={13} />
              <span>Edit</span>
            </button>
          ) : (
            <form onSubmit={handleSave} className={styles.inlineForm}>
              <input
                type="number"
                data-testid="budget-limit-input"
                min="1"
                step="any"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className={styles.inlineInput}
                aria-label="Monthly budget limit"
                autoFocus
              />
              <button
                type="submit"
                data-testid="save-budget-btn"
                className={styles.iconAction}
                title="Save limit"
              >
                <Check size={14} />
              </button>
              <button
                type="button"
                className={styles.iconAction}
                onClick={() => setEditing(false)}
                title="Cancel"
              >
                <X size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={`${styles.fill} ${styles[status]}`} style={{ width: `${clamped}%` }} />
      </div>

      <div className={styles.insights}>
        <div className={styles.insightItem}>
          <span className={styles.insightLabel}>
            {remaining >= 0 ? 'Remaining' : 'Exceeded by'}
          </span>
          <span
            className={`${styles.insightVal} tabular ${
              remaining < 0 ? styles.textDanger : styles.textGood
            }`}
          >
            {formatINR(Math.abs(remaining))}
          </span>
        </div>

        {selectedMonth !== 'all' && (
          <div className={styles.insightItem}>
            <span className={styles.insightLabel}>Daily Safe Spend ({daysLeft}d left)</span>
            <span className={`${styles.insightVal} tabular`}>
              {remaining > 0 ? formatINR(dailyAllowance) : '₹0'}
            </span>
          </div>
        )}

        <div className={styles.insightItem}>
          <span className={styles.insightLabel}>Top Spending Category</span>
          <span className={styles.insightVal}>
            {summary.topCategory ? (
              <span className={styles.topCat}>
                <Flame size={13} className={styles.flameIcon} />
                {summary.topCategory.name} ({formatINR(summary.topCategory.amount)})
              </span>
            ) : (
              'No expenses yet'
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
