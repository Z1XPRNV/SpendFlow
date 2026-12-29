import React from 'react';
import { Pencil, Trash2, Inbox, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { getCategoryMeta } from '../data/categories';
import { formatDateShort, formatINR } from '../utils/format';
import FilterBar from './FilterBar';
import styles from './TransactionTable.module.css';

export default function TransactionTable() {
  const {
    filteredTransactions,
    monthTransactions,
    setEditingTx,
    deleteTransaction,
    editingTx,
    resetFilters
  } = useBudget();

  const filteredNet = filteredTransactions.reduce(
    (sum, t) => sum + (t.type === 'income' ? Number(t.amount) : -Number(t.amount)),
    0
  );

  return (
    <section className={styles.card} aria-label="Transactions ledger">
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>Transactions</h2>
          <p className={styles.count}>
            Showing <strong className="tabular">{filteredTransactions.length}</strong> of{' '}
            <strong className="tabular">{monthTransactions.length}</strong> entries
          </p>
        </div>

        <div className={styles.netBadge}>
          <span className={styles.netLabel}>Filtered Net</span>
          <span
            className={`tabular ${filteredNet >= 0 ? styles.incomeText : styles.expenseText}`}
          >
            {filteredNet >= 0 ? '+' : ''}
            {formatINR(filteredNet)}
          </span>
        </div>
      </div>

      <FilterBar />

      {filteredTransactions.length === 0 ? (
        <div className={styles.empty} data-testid="empty-state">
          <span className={styles.emptyIcon}>
            <Inbox size={26} />
          </span>
          <p className={styles.emptyTitle}>No transactions found</p>
          <p className={styles.emptySub}>
            {monthTransactions.length === 0
              ? 'Add your first income or expense using the form.'
              : 'Try adjusting your search or filter settings.'}
          </p>
          {monthTransactions.length > 0 && (
            <button type="button" onClick={resetFilters} className={styles.emptyBtn}>
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table} data-testid="transactions-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th className={styles.rightCol}>Amount</th>
                <th className={styles.actionsCol}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx, idx) => {
                const cat = getCategoryMeta(tx.category, tx.type);
                const isEditing = editingTx?.id === tx.id;
                const isIncome = tx.type === 'income';
                return (
                  <tr
                    key={tx.id}
                    data-testid={`tx-row-${tx.id}`}
                    className={`${idx % 2 === 1 ? styles.rowAlt : ''} ${
                      isEditing ? styles.rowEditing : ''
                    }`}
                  >
                    <td>
                      <div className={styles.txCell}>
                        <span
                          className={`${styles.typeIcon} ${
                            isIncome ? styles.typeIncome : styles.typeExpense
                          }`}
                        >
                          {isIncome ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                        </span>
                        <div className={styles.txInfo}>
                          <span className={styles.txTitle}>{tx.title}</span>
                          {tx.note && <span className={styles.txNote}>{tx.note}</span>}
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={styles.catPill}
                        style={{
                          color: cat.color,
                          background: cat.bg,
                          borderColor: `${cat.color}33`
                        }}
                      >
                        <span className={styles.catDot} style={{ background: cat.color }} />
                        {tx.category}
                      </span>
                    </td>

                    <td className={`${styles.dateCell} tabular`}>{formatDateShort(tx.date)}</td>

                    <td
                      className={`${styles.amountCell} ${styles.rightCol} tabular ${
                        isIncome ? styles.incomeText : styles.expenseText
                      }`}
                    >
                      {isIncome ? '+' : '−'}
                      {formatINR(tx.amount)}
                    </td>

                    <td className={styles.actionsCol}>
                      <div className={styles.actionBtns}>
                        <button
                          type="button"
                          data-testid={`edit-tx-${tx.id}`}
                          onClick={() => setEditingTx(tx)}
                          className={styles.iconBtn}
                          title="Edit transaction"
                          aria-label={`Edit ${tx.title}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          data-testid={`delete-tx-${tx.id}`}
                          onClick={() => deleteTransaction(tx.id)}
                          className={`${styles.iconBtn} ${styles.deleteBtn}`}
                          title="Delete transaction"
                          aria-label={`Delete ${tx.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
