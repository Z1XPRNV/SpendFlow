import React from 'react';
import { Zap, Play, Trash2 } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { getCategoryMeta } from '../data/categories';
import { formatINR } from '../utils/format';
import styles from './QuickTemplates.module.css';

export default function QuickTemplates() {
  const { templates, applyTemplate, deleteTemplate } = useBudget();

  return (
    <section className={styles.card} aria-label="Quick recurring templates">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <span className={styles.iconWrap}>
            <Zap size={16} />
          </span>
          <div>
            <h2 className={styles.title}>Quick Templates</h2>
            <p className={styles.sub}>1-click log recurring expenses or income with today&rsquo;s date</p>
          </div>
        </div>
      </div>

      {templates.length === 0 ? (
        <p className={styles.empty}>
          No templates saved yet. Click the lightning button on the transaction form to save one.
        </p>
      ) : (
        <div className={styles.grid}>
          {templates.map((tpl) => {
            const cat = getCategoryMeta(tpl.category, tpl.type);
            const isIncome = tpl.type === 'income';
            return (
              <div key={tpl.id} className={styles.item}>
                <div className={styles.info}>
                  <div className={styles.itemTop}>
                    <span className={styles.dot} style={{ background: cat.color }} />
                    <span className={styles.name}>{tpl.title}</span>
                  </div>
                  <div className={styles.meta}>
                    <span>{tpl.category}</span>
                    <span>•</span>
                    <span
                      className={`tabular ${isIncome ? styles.incomeText : styles.expenseText}`}
                    >
                      {isIncome ? '+' : '−'}
                      {formatINR(tpl.amount)}
                    </span>
                  </div>
                </div>

                <div className={styles.actions}>
                  <button
                    type="button"
                    data-testid={`apply-tpl-${tpl.id}`}
                    onClick={() => applyTemplate(tpl)}
                    className={styles.logBtn}
                    title="Log this transaction today"
                  >
                    <Play size={12} fill="currentColor" />
                    <span>Log</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTemplate(tpl.id)}
                    className={styles.delBtn}
                    title="Delete template"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
