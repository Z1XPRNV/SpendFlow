import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createSampleGoals,
  createSampleTemplates,
  createSampleTransactions
} from '../data/categories';
import {
  exportBackupJSON,
  exportTransactionsToCSV,
  generateId,
  getCurrentMonthKey,
  getPreviousMonthKey,
  getTodayISO
} from '../utils/format';

const STORAGE_KEY = 'spendflow_budget_tracker_v1';

const DEFAULT_FILTERS = {
  search: '',
  type: 'all',
  category: 'all',
  sortBy: 'date-desc'
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        monthlyBudget:
          typeof parsed.monthlyBudget === 'number' && parsed.monthlyBudget > 0
            ? parsed.monthlyBudget
            : 12000,
        goals: Array.isArray(parsed.goals) ? parsed.goals : [],
        templates: Array.isArray(parsed.templates) ? parsed.templates : []
      };
    }
  } catch {
    // Fallback to initial demo state if localStorage is unavailable or corrupted
  }
  return {
    transactions: createSampleTransactions(),
    monthlyBudget: 12000,
    goals: createSampleGoals(),
    templates: createSampleTemplates()
  };
}

const BudgetContext = createContext(null);

export function BudgetProvider({ children }) {
  const initial = useMemo(() => loadInitialState(), []);

  const [transactions, setTransactions] = useState(initial.transactions);
  const [monthlyBudget, setMonthlyBudget] = useState(initial.monthlyBudget);
  const [goals, setGoals] = useState(initial.goals);
  const [templates, setTemplates] = useState(initial.templates);

  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthKey());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [editingTx, setEditingTx] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);
  const deletedRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ transactions, monthlyBudget, goals, templates })
      );
    } catch {
      // Ignore quota errors gracefully
    }
  }, [transactions, monthlyBudget, goals, templates]);

  const showToast = useCallback((message, options = {}) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({
      id: Date.now(),
      message,
      variant: options.variant || 'info',
      actionLabel: options.actionLabel || null,
      onAction: options.onAction || null
    });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, options.duration || 4000);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  // Transaction CRUD
  const addTransaction = useCallback(
    (data) => {
      const tx = {
        id: generateId('tx'),
        type: data.type === 'income' ? 'income' : 'expense',
        title: data.title.trim(),
        amount: Number(data.amount),
        category: data.category,
        date: data.date || getTodayISO(),
        note: (data.note || '').trim()
      };
      setTransactions((prev) => [tx, ...prev]);
      showToast(`Added ${tx.type}: ${tx.title}`, { variant: 'success' });
      return tx;
    },
    [showToast]
  );

  const updateTransaction = useCallback(
    (id, data) => {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                type: data.type === 'income' ? 'income' : 'expense',
                title: data.title.trim(),
                amount: Number(data.amount),
                category: data.category,
                date: data.date,
                note: (data.note || '').trim()
              }
            : t
        )
      );
      setEditingTx(null);
      showToast('Transaction updated', { variant: 'success' });
    },
    [showToast]
  );

  const deleteTransaction = useCallback(
    (id) => {
      setTransactions((prev) => {
        const index = prev.findIndex((t) => t.id === id);
        if (index === -1) return prev;
        deletedRef.current = { item: prev[index], index };
        const next = prev.filter((t) => t.id !== id);
        return next;
      });
      setEditingTx((curr) => (curr && curr.id === id ? null : curr));

      showToast('Transaction deleted', {
        variant: 'warning',
        actionLabel: 'Undo',
        duration: 5500,
        onAction: () => {
          const snapshot = deletedRef.current;
          if (!snapshot) return;
          setTransactions((prev) => {
            if (prev.some((t) => t.id === snapshot.item.id)) return prev;
            const copy = [...prev];
            copy.splice(Math.min(snapshot.index, copy.length), 0, snapshot.item);
            return copy;
          });
          deletedRef.current = null;
        }
      });
    },
    [showToast]
  );

  const clearAllTransactions = useCallback(() => {
    setTransactions([]);
    setEditingTx(null);
    showToast('All transactions cleared', { variant: 'info' });
  }, [showToast]);

  // Goals CRUD
  const addGoal = useCallback(
    (goal) => {
      const next = {
        id: generateId('goal'),
        name: goal.name.trim(),
        target: Number(goal.target),
        saved: Math.max(0, Number(goal.saved) || 0),
        deadline: goal.deadline || '',
        color: goal.color || '#6366f1'
      };
      setGoals((prev) => [next, ...prev]);
      showToast(`Goal created: ${next.name}`, { variant: 'success' });
    },
    [showToast]
  );

  const contributeToGoal = useCallback(
    (id, amount) => {
      const delta = Number(amount);
      if (!delta || Number.isNaN(delta)) return;
      setGoals((prev) =>
        prev.map((g) => {
          if (g.id !== id) return g;
          const updated = Math.max(0, g.saved + delta);
          return { ...g, saved: updated };
        })
      );
      showToast(delta >= 0 ? 'Goal progress updated' : 'Goal adjusted', { variant: 'success' });
    },
    [showToast]
  );

  const deleteGoal = useCallback(
    (id) => {
      setGoals((prev) => prev.filter((g) => g.id !== id));
      showToast('Savings goal removed', { variant: 'info' });
    },
    [showToast]
  );

  // Templates CRUD
  const addTemplate = useCallback(
    (tpl) => {
      const next = {
        id: generateId('tpl'),
        type: tpl.type === 'income' ? 'income' : 'expense',
        title: tpl.title.trim(),
        amount: Number(tpl.amount),
        category: tpl.category,
        note: (tpl.note || '').trim()
      };
      setTemplates((prev) => [next, ...prev]);
      showToast(`Template saved: ${next.title}`, { variant: 'success' });
    },
    [showToast]
  );

  const deleteTemplate = useCallback(
    (id) => {
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      showToast('Template removed', { variant: 'info' });
    },
    [showToast]
  );

  const applyTemplate = useCallback(
    (tpl) => {
      const tx = {
        id: generateId('tx'),
        type: tpl.type,
        title: tpl.title,
        amount: Number(tpl.amount),
        category: tpl.category,
        date: getTodayISO(),
        note: tpl.note || 'Logged via quick template'
      };
      setTransactions((prev) => [tx, ...prev]);
      showToast(`Quick-logged: ${tx.title}`, { variant: 'success' });
    },
    [showToast]
  );

  // Budget limit
  const updateMonthlyBudget = useCallback(
    (limit) => {
      const num = Number(limit);
      if (Number.isNaN(num) || num <= 0) return;
      setMonthlyBudget(num);
      showToast('Monthly budget updated', { variant: 'success' });
    },
    [showToast]
  );

  // Filters
  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  // Data management
  const loadSampleData = useCallback(() => {
    setTransactions(createSampleTransactions());
    setGoals(createSampleGoals());
    setTemplates(createSampleTemplates());
    setMonthlyBudget(12000);
    setSelectedMonth(getCurrentMonthKey());
    setFilters(DEFAULT_FILTERS);
    setEditingTx(null);
    showToast('Sample data loaded', { variant: 'success' });
  }, [showToast]);

  const handleExportCSV = useCallback(() => {
    if (transactions.length === 0) {
      showToast('No transactions to export', { variant: 'warning' });
      return;
    }
    const label = selectedMonth === 'all' ? 'spendflow-all-time' : `spendflow-${selectedMonth}`;
    exportTransactionsToCSV(
      selectedMonth === 'all'
        ? transactions
        : transactions.filter((t) => (t.date || '').startsWith(selectedMonth)),
      label
    );
    showToast('CSV exported successfully', { variant: 'success' });
  }, [transactions, selectedMonth, showToast]);

  const handleExportBackup = useCallback(() => {
    exportBackupJSON({
      exportedAt: new Date().toISOString(),
      version: 1,
      monthlyBudget,
      transactions,
      goals,
      templates
    });
    showToast('JSON backup downloaded', { variant: 'success' });
  }, [monthlyBudget, transactions, goals, templates, showToast]);

  const handleImportBackup = useCallback(
    (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.transactions)) {
            throw new Error('Invalid backup format');
          }
          setTransactions(parsed.transactions);
          if (typeof parsed.monthlyBudget === 'number' && parsed.monthlyBudget > 0) {
            setMonthlyBudget(parsed.monthlyBudget);
          }
          if (Array.isArray(parsed.goals)) setGoals(parsed.goals);
          if (Array.isArray(parsed.templates)) setTemplates(parsed.templates);
          setEditingTx(null);
          showToast(`Imported ${parsed.transactions.length} transactions`, { variant: 'success' });
        } catch {
          showToast('Invalid JSON backup file', { variant: 'error' });
        }
      };
      reader.readAsText(file);
    },
    [showToast]
  );

  // Derived data
  const availableMonths = useMemo(() => {
    const set = new Set([getCurrentMonthKey()]);
    transactions.forEach((t) => {
      if (t.date && t.date.length >= 7) set.add(t.date.slice(0, 7));
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [transactions]);

  const monthTransactions = useMemo(() => {
    if (selectedMonth === 'all') return transactions;
    return transactions.filter((t) => (t.date || '').startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  const previousMonthSummary = useMemo(() => {
    const prevKey = getPreviousMonthKey(selectedMonth);
    if (!prevKey) return null;
    const list = transactions.filter((t) => (t.date || '').startsWith(prevKey));
    if (list.length === 0) return null;
    const income = list.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
    const expense = list.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
    return { month: prevKey, income, expense, balance: income - expense };
  }, [transactions, selectedMonth]);

  const summary = useMemo(() => {
    const income = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const expense = monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

    // Top expense category
    const catMap = {};
    monthTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount);
      });
    const categoryTotals = Object.entries(catMap)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);

    const topCategory = categoryTotals[0] || null;
    return {
      income,
      expense,
      balance,
      savingsRate,
      count: monthTransactions.length,
      categoryTotals,
      topCategory
    };
  }, [monthTransactions]);

  const filteredTransactions = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = monthTransactions.filter((t) => {
      if (filters.type !== 'all' && t.type !== filters.type) return false;
      if (filters.category !== 'all' && t.category !== filters.category) return false;
      if (q) {
        const match =
          t.title.toLowerCase().includes(q) ||
          (t.note || '').toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
      case 'date-asc':
        sorted.sort((a, b) => a.date.localeCompare(b.date));
        break;
      case 'amount-desc':
        sorted.sort((a, b) => Number(b.amount) - Number(a.amount));
        break;
      case 'amount-asc':
        sorted.sort((a, b) => Number(a.amount) - Number(b.amount));
        break;
      case 'date-desc':
      default:
        sorted.sort((a, b) => b.date.localeCompare(a.date));
        break;
    }
    return sorted;
  }, [monthTransactions, filters]);

  const value = {
    transactions,
    monthTransactions,
    filteredTransactions,
    summary,
    previousMonthSummary,
    monthlyBudget,
    selectedMonth,
    availableMonths,
    filters,
    editingTx,
    activeTab,
    goals,
    templates,
    toast,
    setSelectedMonth,
    setEditingTx,
    setActiveTab,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAllTransactions,
    addGoal,
    contributeToGoal,
    deleteGoal,
    addTemplate,
    deleteTemplate,
    applyTemplate,
    updateMonthlyBudget,
    updateFilter,
    resetFilters,
    loadSampleData,
    handleExportCSV,
    handleExportBackup,
    handleImportBackup,
    dismissToast
  };

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}

export function useBudget() {
  const ctx = useContext(BudgetContext);
  if (!ctx) throw new Error('useBudget must be used inside BudgetProvider');
  return ctx;
}
