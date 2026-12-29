import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet2,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatINR } from '../utils/format';
import styles from './SummaryCards.module.css';

function calcDelta(current, prev) {
  if (prev === null || prev === undefined || prev === 0) return null;
  return Math.round(((current - prev) / Math.abs(prev)) * 100);
}

export default function SummaryCards() {
  const { summary, previousMonthSummary } = useBudget();

  const incomeDelta = previousMonthSummary
    ? calcDelta(summary.income, previousMonthSummary.income)
    : null;
  const expenseDelta = previousMonthSummary
    ? calcDelta(summary.expense, previousMonthSummary.expense)
    : null;

  const cards = [
    {
      id: 'balance',
      label: 'Net Balance',
      value: formatINR(summary.balance),
      icon: Wallet2,
      tone: summary.balance >= 0 ? 'indigo' : 'rose',
      meta: `${summary.count} ${summary.count === 1 ? 'entry' : 'entries'} recorded`,
      delta: null
    },
    {
      id: 'income',
      label: 'Total Income',
      value: formatINR(summary.income),
      icon: TrendingUp,
      tone: 'emerald',
      meta: incomeDelta !== null ? 'vs last month' : 'Active inflows',
      delta: incomeDelta,
      goodWhenUp: true
    },
    {
      id: 'expense',
      label: 'Total Expenses',
      value: formatINR(summary.expense),
      icon: TrendingDown,
      tone: 'rose',
      meta: expenseDelta !== null ? 'vs last month' : 'Active outflows',
      delta: expenseDelta,
      goodWhenUp: false
    },
    {
      id: 'savings',
      label: 'Savings Rate',
      value: `${summary.savingsRate}%`,
      icon: PiggyBank,
      tone: summary.savingsRate >= 20 ? 'cyan' : summary.savingsRate >= 0 ? 'amber' : 'rose',
      meta:
        summary.income === 0
          ? 'Add income to track'
          : summary.savingsRate >= 25
            ? 'Healthy surplus'
            : summary.savingsRate >= 0
              ? 'Room to save more'
              : 'Spending exceeds income',
      delta: null
    }
  ];

  return (
    <section className={styles.grid} aria-label="Financial summary">
      {cards.map((card) => {
        const Icon = card.icon;
        const isPositiveDelta = card.delta !== null && card.delta >= 0;
        const isGood =
          card.delta !== null ? (card.goodWhenUp ? isPositiveDelta : !isPositiveDelta) : true;

        return (
          <article
            key={card.id}
            data-testid={`summary-card-${card.id}`}
            className={`${styles.card} ${styles[card.tone]}`}
          >
            <div className={styles.head}>
              <span className={styles.label}>{card.label}</span>
              <span className={styles.iconWrap}>
                <Icon size={17} strokeWidth={2.2} />
              </span>
            </div>

            <p className={`${styles.value} tabular`} data-testid={`summary-value-${card.id}`}>
              {card.value}
            </p>

            <div className={styles.foot}>
              {card.delta !== null && (
                <span className={`${styles.delta} ${isGood ? styles.deltaGood : styles.deltaBad}`}>
                  {isPositiveDelta ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {Math.abs(card.delta)}%
                </span>
              )}
              <span className={styles.meta}>{card.meta}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
