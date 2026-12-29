const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0
});

const inrCompactFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 1
});

export function formatINR(value) {
  const num = Number(value) || 0;
  return inrFormatter.format(num);
}

export function formatINRCompact(value) {
  const num = Number(value) || 0;
  return inrCompactFormatter.format(num);
}

export function generateId(prefix = 'tx') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getCurrentMonthKey() {
  return getTodayISO().slice(0, 7);
}

export function getPreviousMonthKey(monthKey) {
  if (!monthKey || monthKey === 'all') return null;
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function formatMonthLabel(monthKey) {
  if (monthKey === 'all') return 'All Time';
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

export function formatDateShort(isoDate) {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function getDaysLeftInMonth(monthKey) {
  const now = new Date();
  if (!monthKey || monthKey === 'all') return null;
  const [y, m] = monthKey.split('-').map(Number);
  const totalDays = new Date(y, m, 0).getDate();
  if (y === now.getFullYear() && m === now.getMonth() + 1) {
    return Math.max(1, totalDays - now.getDate() + 1);
  }
  return totalDays;
}

export function exportTransactionsToCSV(transactions, label = 'spendflow-export') {
  const header = ['Date', 'Type', 'Title', 'Category', 'Amount (INR)', 'Note'];
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = transactions.map((t) =>
    [t.date, t.type, t.title, t.category, t.amount, t.note || ''].map(escape).join(',')
  );
  const csv = [header.join(','), ...rows].join('\n');
  triggerDownload(csv, `${label}.csv`, 'text/csv;charset=utf-8;');
}

export function exportBackupJSON(payload) {
  const json = JSON.stringify(payload, null, 2);
  triggerDownload(json, `spendflow-backup-${getTodayISO()}.json`, 'application/json');
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
