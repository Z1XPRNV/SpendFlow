import React, { useEffect, useState } from 'react';
import { PlusCircle, Save, XCircle, AlertCircle, Zap } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/categories';
import { getTodayISO } from '../utils/format';
import styles from './TransactionForm.module.css';

const EMPTY_FORM = {
  type: 'expense',
  title: '',
  amount: '',
  category: 'Food',
  date: getTodayISO(),
  note: ''
};

export default function TransactionForm({ titleInputRef }) {
  const { addTransaction, updateTransaction, editingTx, setEditingTx, addTemplate } = useBudget();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  useEffect(() => {
    if (editingTx) {
      setForm({
        type: editingTx.type,
        title: editingTx.title,
        amount: String(editingTx.amount),
        category: editingTx.category,
        date: editingTx.date,
        note: editingTx.note || ''
      });
      setErrors({});
      titleInputRef?.current?.focus();
    } else {
      setForm((prev) => ({
        ...EMPTY_FORM,
        date: prev.date || getTodayISO()
      }));
    }
  }, [editingTx, titleInputRef]);

  const handleTypeSwitch = (nextType) => {
    const nextCats = nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    const validCat = nextCats.some((c) => c.name === form.category)
      ? form.category
      : nextCats[0].name;
    setForm((prev) => ({ ...prev, type: nextType, category: validCat }));
    setErrors((prev) => ({ ...prev, category: undefined }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = 'Please enter a short title.';
    } else if (form.title.trim().length > 60) {
      nextErrors.title = 'Title must be 60 characters or fewer.';
    }
    const amt = Number(form.amount);
    if (form.amount === '' || Number.isNaN(amt)) {
      nextErrors.amount = 'Enter a valid amount.';
    } else if (amt <= 0) {
      nextErrors.amount = 'Amount must be greater than ₹0.';
    } else if (amt > 100000000) {
      nextErrors.amount = 'Amount seems too large.';
    }
    if (!form.category) {
      nextErrors.category = 'Choose a category.';
    }
    if (!form.date) {
      nextErrors.date = 'Select a date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingTx) {
      updateTransaction(editingTx.id, form);
    } else {
      addTransaction(form);
    }
    setForm({
      ...EMPTY_FORM,
      type: form.type,
      category: form.type === 'income' ? INCOME_CATEGORIES[0].name : EXPENSE_CATEGORIES[0].name,
      date: getTodayISO()
    });
    setErrors({});
  };

  const handleSaveTemplate = () => {
    if (!validate()) return;
    addTemplate({
      type: form.type,
      title: form.title,
      amount: form.amount,
      category: form.category,
      note: form.note
    });
  };

  const handleCancelEdit = () => {
    setEditingTx(null);
    setErrors({});
    setForm({ ...EMPTY_FORM, date: getTodayISO() });
  };

  return (
    <section
      className={`${styles.card} ${editingTx ? styles.cardEditing : ''}`}
      aria-label={editingTx ? 'Edit transaction form' : 'Add transaction form'}
    >
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{editingTx ? 'Edit Transaction' : 'New Transaction'}</h2>
          <p className={styles.subtitle}>
            {editingTx
              ? 'Modify details below and save changes.'
              : 'Press N anytime to jump here quickly.'}
          </p>
        </div>
        {editingTx && (
          <button
            type="button"
            onClick={handleCancelEdit}
            className={styles.cancelBtn}
            title="Cancel editing"
          >
            <XCircle size={15} />
            <span>Cancel</span>
          </button>
        )}
      </div>

      <div className={styles.segmented} role="tablist" aria-label="Transaction type">
        <button
          type="button"
          role="tab"
          data-testid="type-expense-btn"
          aria-selected={form.type === 'expense'}
          onClick={() => handleTypeSwitch('expense')}
          className={`${styles.segBtn} ${form.type === 'expense' ? styles.segExpense : ''}`}
        >
          Expense
        </button>
        <button
          type="button"
          role="tab"
          data-testid="type-income-btn"
          aria-selected={form.type === 'income'}
          onClick={() => handleTypeSwitch('income')}
          className={`${styles.segBtn} ${form.type === 'income' ? styles.segIncome : ''}`}
        >
          Income
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.field}>
          <label htmlFor="tx-title" className={styles.label}>
            Title
          </label>
          <input
            ref={titleInputRef}
            id="tx-title"
            data-testid="tx-title-input"
            type="text"
            placeholder={form.type === 'expense' ? 'e.g., College Canteen' : 'e.g., Freelance Project'}
            value={form.title}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, title: e.target.value }));
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
          />
          {errors.title && (
            <span className={styles.error} data-testid="error-title">
              <AlertCircle size={12} /> {errors.title}
            </span>
          )}
        </div>

        <div className={styles.row2}>
          <div className={styles.field}>
            <label htmlFor="tx-amount" className={styles.label}>
              Amount (₹)
            </label>
            <input
              id="tx-amount"
              data-testid="tx-amount-input"
              type="number"
              min="0"
              step="any"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, amount: e.target.value }));
                if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
              }}
              className={`${styles.input} tabular ${errors.amount ? styles.inputError : ''}`}
            />
            {errors.amount && (
              <span className={styles.error} data-testid="error-amount">
                <AlertCircle size={12} /> {errors.amount}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="tx-date" className={styles.label}>
              Date
            </label>
            <input
              id="tx-date"
              data-testid="tx-date-input"
              type="date"
              value={form.date}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, date: e.target.value }));
                if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
              }}
              className={`${styles.input} ${errors.date ? styles.inputError : ''}`}
            />
            {errors.date && (
              <span className={styles.error}>
                <AlertCircle size={12} /> {errors.date}
              </span>
            )}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-category" className={styles.label}>
            Category
          </label>
          <select
            id="tx-category"
            data-testid="tx-category-select"
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            className={styles.input}
          >
            {categories.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <div className={styles.chipWrap} aria-label="Quick category selection">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, category: cat.name }))}
                className={`${styles.chip} ${form.category === cat.name ? styles.chipActive : ''}`}
                style={
                  form.category === cat.name
                    ? { borderColor: cat.color, color: cat.color, background: cat.bg }
                    : undefined
                }
              >
                <span className={styles.chipDot} style={{ background: cat.color }} />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-note" className={styles.label}>
            Note <span className={styles.optional}>(optional)</span>
          </label>
          <input
            id="tx-note"
            data-testid="tx-note-input"
            type="text"
            placeholder="Add context, payment mode, etc."
            value={form.note}
            onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
            className={styles.input}
          />
        </div>

        <div className={styles.actions}>
          <button type="submit" data-testid="tx-submit-btn" className={styles.primaryBtn}>
            {editingTx ? <Save size={16} /> : <PlusCircle size={16} />}
            <span>{editingTx ? 'Save Changes' : `Add ${form.type === 'income' ? 'Income' : 'Expense'}`}</span>
          </button>

          {!editingTx && (
            <button
              type="button"
              data-testid="save-template-btn"
              onClick={handleSaveTemplate}
              className={styles.templateBtn}
              title="Save this entry as a 1-click quick template"
            >
              <Zap size={15} />
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
