import React, { useEffect, useRef } from 'react';
import { useBudget } from './context/BudgetContext';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BudgetProgress from './components/BudgetProgress';
import TransactionForm from './components/TransactionForm';
import TransactionTable from './components/TransactionTable';
import CategoryBreakdown from './components/CategoryBreakdown';
import SpendingDonut from './components/SpendingDonut';
import CashFlowBars from './components/CashFlowBars';
import SavingsGoals from './components/SavingsGoals';
import QuickTemplates from './components/QuickTemplates';
import Toast from './components/Toast';

export default function App() {
  const { activeTab, setActiveTab, setEditingTx, editingTx } = useBudget();
  const titleInputRef = useRef(null);

  // Global keyboard shortcuts: N jumps to form, Esc cancels edit mode
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape' && editingTx) {
        setEditingTx(null);
        return;
      }

      if (!isTyping && (e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setActiveTab('overview');
        setTimeout(() => {
          titleInputRef.current?.focus();
          titleInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingTx, setActiveTab, setEditingTx]);

  return (
    <div className="appShell">
      <Header />
      <SummaryCards />
      <BudgetProgress />

      {activeTab === 'overview' && (
        <main className="mainGrid">
          <div className="stackCol">
            <TransactionForm titleInputRef={titleInputRef} />
            <CategoryBreakdown compact />
          </div>
          <TransactionTable />
        </main>
      )}

      {activeTab === 'analytics' && (
        <main className="stackCol" style={{ marginTop: '1.25rem' }}>
          <div className="analyticsGrid" style={{ marginTop: 0 }}>
            <SpendingDonut />
            <CashFlowBars />
          </div>
          <CategoryBreakdown />
        </main>
      )}

      {activeTab === 'goals' && (
        <main className="stackCol" style={{ marginTop: '1.25rem' }}>
          <QuickTemplates />
          <SavingsGoals />
        </main>
      )}

      <Toast />
    </div>
  );
}
