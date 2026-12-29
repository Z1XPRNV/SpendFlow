import React, { useState } from 'react';
import { PieChart } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { getCategoryMeta } from '../data/categories';
import { formatINR } from '../utils/format';
import styles from './SpendingDonut.module.css';

const SIZE = 210;
const STROKE = 24;
const RADIUS = (SIZE - STROKE) / 2;
const CIRC = 2 * Math.PI * RADIUS;

export default function SpendingDonut() {
  const { summary } = useBudget();
  const [hovered, setHovered] = useState(null);

  const total = summary.expense;
  let cumulative = 0;

  const segments = summary.categoryTotals.map((item) => {
    const meta = getCategoryMeta(item.name, 'expense');
    const ratio = total > 0 ? item.amount / total : 0;
    const length = ratio * CIRC;
    const offset = -cumulative;
    cumulative += length;
    return {
      ...item,
      color: meta.color,
      pct: Math.round(ratio * 100),
      length,
      offset
    };
  });

  const active = hovered ? segments.find((s) => s.name === hovered) : null;

  return (
    <section className={styles.card} aria-label="Expense distribution chart">
      <div className={styles.head}>
        <span className={styles.iconWrap}>
          <PieChart size={16} />
        </span>
        <div>
          <h2 className={styles.title}>Expense Distribution</h2>
          <p className={styles.sub}>Hover segments to inspect category totals</p>
        </div>
      </div>

      {segments.length === 0 ? (
        <div className={styles.empty}>Add expenses to visualize your spending chart.</div>
      ) : (
        <div className={styles.body}>
          <div className={styles.chartWrap}>
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className={styles.svg}>
              <circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={STROKE}
              />
              <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
                {segments.map((seg) => {
                  const isDimmed = hovered && hovered !== seg.name;
                  return (
                    <circle
                      key={seg.name}
                      cx={SIZE / 2}
                      cy={SIZE / 2}
                      r={RADIUS}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={hovered === seg.name ? STROKE + 5 : STROKE}
                      strokeDasharray={`${Math.max(0, seg.length - 2)} ${CIRC}`}
                      strokeDashoffset={seg.offset}
                      strokeLinecap="butt"
                      className={styles.segment}
                      style={{ opacity: isDimmed ? 0.35 : 1 }}
                      onMouseEnter={() => setHovered(seg.name)}
                      onMouseLeave={() => setHovered(null)}
                    />
                  );
                })}
              </g>
            </svg>

            <div className={styles.center}>
              <span className={styles.centerLabel}>{active ? active.name : 'Total Spent'}</span>
              <span className={`${styles.centerValue} tabular`}>
                {formatINR(active ? active.amount : total)}
              </span>
              <span className={styles.centerSub}>
                {active ? `${active.pct}% of total` : `${segments.length} categories`}
              </span>
            </div>
          </div>

          <ul className={styles.legend}>
            {segments.map((seg) => (
              <li
                key={seg.name}
                className={`${styles.legendItem} ${hovered === seg.name ? styles.legendActive : ''}`}
                onMouseEnter={() => setHovered(seg.name)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className={styles.swatch} style={{ background: seg.color }} />
                <span className={styles.legendName}>{seg.name}</span>
                <span className={`${styles.legendPct} tabular`}>{seg.pct}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
