import React, { useState } from 'react';
import { Target, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatDateShort, formatINR } from '../utils/format';
import styles from './SavingsGoals.module.css';

const GOAL_COLORS = ['#6366f1', '#10b981', '#06b6d4', '#f59e0b', '#ec4899'];

export default function SavingsGoals() {
  const { goals, addGoal, contributeToGoal, deleteGoal } = useBudget();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    target: '',
    saved: '',
    deadline: '',
    color: GOAL_COLORS[0]
  });
  const [customAdd, setCustomAdd] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || Number(form.target) <= 0) return;
    addGoal(form);
    setForm({ name: '', target: '', saved: '', deadline: '', color: GOAL_COLORS[0] });
    setShowForm(false);
  };

  return (
    <section className={styles.card} aria-label="Savings goals">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <span className={styles.iconWrap}>
            <Target size={17} />
          </span>
          <div>
            <h2 className={styles.title}>Savings Goals</h2>
            <p className={styles.sub}>Track progress toward upcoming milestones</p>
          </div>
        </div>
        <button
          type="button"
          data-testid="toggle-goal-form-btn"
          onClick={() => setShowForm((s) => !s)}
          className={styles.addBtn}
        >
          <Plus size={14} />
          <span>{showForm ? 'Close' : 'New Goal'}</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            data-testid="goal-name-input"
            placeholder="Goal name (e.g., New Laptop)"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className={styles.input}
            required
          />
          <div className={styles.row2}>
            <input
              type="number"
              data-testid="goal-target-input"
              min="1"
              placeholder="Target (₹)"
              value={form.target}
              onChange={(e) => setForm((p) => ({ ...p, target: e.target.value }))}
              className={`${styles.input} tabular`}
              required
            />
            <input
              type="number"
              min="0"
              placeholder="Saved so far (₹)"
              value={form.saved}
              onChange={(e) => setForm((p) => ({ ...p, saved: e.target.value }))}
              className={`${styles.input} tabular`}
            />
          </div>
          <div className={styles.row2}>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm((p) => ({ ...p, deadline: e.target.value }))}
              className={styles.input}
              aria-label="Target date"
            />
            <div className={styles.colors}>
              {GOAL_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, color: c }))}
                  className={`${styles.colorDot} ${form.color === c ? styles.colorActive : ''}`}
                  style={{ background: c }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </div>
          <button type="submit" data-testid="goal-submit-btn" className={styles.saveBtn}>
            Create Goal
          </button>
        </form>
      )}

      {goals.length === 0 ? (
        <p className={styles.empty}>No savings goals yet. Click &ldquo;New Goal&rdquo; to start.</p>
      ) : (
        <div className={styles.grid}>
          {goals.map((g) => {
            const pct = g.target > 0 ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
            const reached = g.saved >= g.target;
            const remain = Math.max(0, g.target - g.saved);
            return (
              <article key={g.id} className={styles.goalCard}>
                <div className={styles.goalHead}>
                  <div>
                    <h3 className={styles.goalName}>
                      {reached && <CheckCircle2 size={14} className={styles.doneIcon} />}
                      {g.name}
                    </h3>
                    {g.deadline && (
                      <span className={styles.deadline}>Target: {formatDateShort(g.deadline)}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGoal(g.id)}
                    className={styles.delBtn}
                    title="Delete goal"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className={styles.goalStats}>
                  <span className="tabular">
                    <strong>{formatINR(g.saved)}</strong> / {formatINR(g.target)}
                  </span>
                  <span className={`${styles.goalPct} tabular`} style={{ color: g.color }}>
                    {pct}%
                  </span>
                </div>

                <div className={styles.track}>
                  <div
                    className={styles.fill}
                    style={{
                      width: `${pct}%`,
                      background: g.color,
                      boxShadow: `0 0 12px ${g.color}66`
                    }}
                  />
                </div>

                <p className={styles.remainText}>
                  {reached ? 'Goal reached!' : `${formatINR(remain)} left to go`}
                </p>

                <div className={styles.quickAdd}>
                  <button
                    type="button"
                    className={styles.bumpBtn}
                    onClick={() => contributeToGoal(g.id, 500)}
                  >
                    +₹500
                  </button>
                  <button
                    type="button"
                    className={styles.bumpBtn}
                    onClick={() => contributeToGoal(g.id, 1000)}
                  >
                    +₹1,000
                  </button>
                  <form
                    className={styles.customForm}
                    onSubmit={(e) => {
                      e.preventDefault();
                      const val = Number(customAdd[g.id]);
                      if (!val) return;
                      contributeToGoal(g.id, val);
                      setCustomAdd((p) => ({ ...p, [g.id]: '' }));
                    }}
                  >
                    <input
                      type="number"
                      placeholder="Custom"
                      value={customAdd[g.id] || ''}
                      onChange={(e) => setCustomAdd((p) => ({ ...p, [g.id]: e.target.value }))}
                      className={styles.customInput}
                    />
                    <button type="submit" className={styles.bumpBtn}>
                      Add
                    </button>
                  </form>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
