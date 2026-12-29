import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X, Undo2 } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import styles from './Toast.module.css';

export default function Toast() {
  const { toast, dismissToast } = useBudget();
  if (!toast) return null;

  const Icon =
    toast.variant === 'success'
      ? CheckCircle2
      : toast.variant === 'warning' || toast.variant === 'error'
        ? AlertTriangle
        : Info;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      data-testid="toast-notification"
      className={`${styles.toast} ${styles[toast.variant] || ''}`}
    >
      <Icon size={17} className={styles.icon} />
      <span className={styles.msg}>{toast.message}</span>

      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          data-testid="toast-action-btn"
          onClick={() => {
            toast.onAction();
            dismissToast();
          }}
          className={styles.actionBtn}
        >
          <Undo2 size={13} />
          {toast.actionLabel}
        </button>
      )}

      <button type="button" onClick={dismissToast} className={styles.closeBtn} aria-label="Dismiss">
        <X size={14} />
      </button>
    </div>
  );
}
