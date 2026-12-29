export const EXPENSE_CATEGORIES = [
  { name: 'Food', color: '#f97316', bg: 'rgba(249, 115, 22, 0.14)' },
  { name: 'Travel', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)' },
  { name: 'Bills', color: '#eab308', bg: 'rgba(234, 179, 8, 0.14)' },
  { name: 'Shopping', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.14)' },
  { name: 'Education', color: '#818cf8', bg: 'rgba(129, 140, 248, 0.15)' },
  { name: 'Entertainment', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.14)' },
  { name: 'Health', color: '#14b8a6', bg: 'rgba(20, 184, 166, 0.14)' },
  { name: 'Other', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.14)' }
];

export const INCOME_CATEGORIES = [
  { name: 'Allowance', color: '#10b981', bg: 'rgba(16, 185, 129, 0.14)' },
  { name: 'Salary', color: '#22c55e', bg: 'rgba(34, 197, 94, 0.14)' },
  { name: 'Freelance', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.14)' },
  { name: 'Scholarship', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.14)' },
  { name: 'Gift', color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.14)' },
  { name: 'Other', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.14)' }
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].filter(
  (item, idx, arr) => arr.findIndex((x) => x.name === item.name) === idx
);

export function getCategoryMeta(name, type) {
  const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return (
    list.find((c) => c.name === name) ||
    ALL_CATEGORIES.find((c) => c.name === name) || {
      name: name || 'Other',
      color: '#94a3b8',
      bg: 'rgba(148, 163, 184, 0.14)'
    }
  );
}

function monthOffsetDate(offsetMonths, day) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() + offsetMonths, 1);
  const maxDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const safeDay = Math.min(day, maxDay);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(safeDay).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

export function createSampleTransactions() {
  return [
    {
      id: 'sample-1',
      type: 'income',
      title: 'Monthly Allowance',
      amount: 12000,
      category: 'Allowance',
      date: monthOffsetDate(0, 1),
      note: 'Transferred at start of month'
    },
    {
      id: 'sample-2',
      type: 'income',
      title: 'UI Freelance Gig',
      amount: 5500,
      category: 'Freelance',
      date: monthOffsetDate(0, 6),
      note: 'Landing page redesign'
    },
    {
      id: 'sample-3',
      type: 'expense',
      title: 'Hostel & Wi-Fi Bill',
      amount: 3200,
      category: 'Bills',
      date: monthOffsetDate(0, 3),
      note: 'Shared fiber + electricity'
    },
    {
      id: 'sample-4',
      type: 'expense',
      title: 'Semester Books & Prints',
      amount: 1450,
      category: 'Education',
      date: monthOffsetDate(0, 5),
      note: 'Lab manuals & project binding'
    },
    {
      id: 'sample-5',
      type: 'expense',
      title: 'Bus Pass Recharge',
      amount: 750,
      category: 'Travel',
      date: monthOffsetDate(0, 7),
      note: 'Monthly student pass'
    },
    {
      id: 'sample-6',
      type: 'expense',
      title: 'College Canteen & Coffee',
      amount: 920,
      category: 'Food',
      date: monthOffsetDate(0, 9),
      note: 'Lunches across the week'
    },
    {
      id: 'sample-7',
      type: 'expense',
      title: 'Headphones Cable & Sleeve',
      amount: 1280,
      category: 'Shopping',
      date: monthOffsetDate(0, 12),
      note: 'Amazon order'
    },
    {
      id: 'sample-8',
      type: 'expense',
      title: 'Movie Night with Friends',
      amount: 640,
      category: 'Entertainment',
      date: monthOffsetDate(0, 14),
      note: 'Tickets & popcorn'
    },
    {
      id: 'sample-9',
      type: 'expense',
      title: 'Pharmacy & Checkup',
      amount: 420,
      category: 'Health',
      date: monthOffsetDate(0, 16),
      note: 'Routine vitamins'
    },
    // Previous month entries for rich month switcher & MoM comparisons
    {
      id: 'sample-10',
      type: 'income',
      title: 'Monthly Allowance',
      amount: 12000,
      category: 'Allowance',
      date: monthOffsetDate(-1, 1),
      note: 'Previous month allowance'
    },
    {
      id: 'sample-11',
      type: 'income',
      title: 'Coding Workshop Stipend',
      amount: 2500,
      category: 'Scholarship',
      date: monthOffsetDate(-1, 15),
      note: 'College tech fest'
    },
    {
      id: 'sample-12',
      type: 'expense',
      title: 'Hostel & Wi-Fi Bill',
      amount: 3100,
      category: 'Bills',
      date: monthOffsetDate(-1, 4),
      note: 'Monthly utilities'
    },
    {
      id: 'sample-13',
      type: 'expense',
      title: 'Groceries & Mess Fee',
      amount: 2650,
      category: 'Food',
      date: monthOffsetDate(-1, 10),
      note: 'Mess + snacks'
    },
    {
      id: 'sample-14',
      type: 'expense',
      title: 'Metro & Auto Rides',
      amount: 1180,
      category: 'Travel',
      date: monthOffsetDate(-1, 18),
      note: 'Project site visits'
    },
    {
      id: 'sample-15',
      type: 'expense',
      title: 'Keyboard Keycaps',
      amount: 1890,
      category: 'Shopping',
      date: monthOffsetDate(-1, 22),
      note: 'Desk setup upgrade'
    }
  ];
}

export function createSampleTemplates() {
  return [
    {
      id: 'tpl-1',
      type: 'expense',
      title: 'College Canteen',
      amount: 120,
      category: 'Food',
      note: 'Daily lunch'
    },
    {
      id: 'tpl-2',
      type: 'expense',
      title: 'Mobile Data Recharge',
      amount: 299,
      category: 'Bills',
      note: 'Monthly prepaid plan'
    },
    {
      id: 'tpl-3',
      type: 'expense',
      title: 'Bus / Metro Pass',
      amount: 750,
      category: 'Travel',
      note: 'Student commute'
    },
    {
      id: 'tpl-4',
      type: 'income',
      title: 'Monthly Allowance',
      amount: 12000,
      category: 'Allowance',
      note: 'Recurring allowance'
    }
  ];
}

export function createSampleGoals() {
  return [
    {
      id: 'goal-1',
      name: 'Mechanical Keyboard',
      target: 5500,
      saved: 3200,
      deadline: monthOffsetDate(2, 20),
      color: '#6366f1'
    },
    {
      id: 'goal-2',
      name: 'Emergency Fund',
      target: 15000,
      saved: 6500,
      deadline: monthOffsetDate(5, 1),
      color: '#10b981'
    },
    {
      id: 'goal-3',
      name: 'Post-Exam Trip',
      target: 8000,
      saved: 2100,
      deadline: monthOffsetDate(3, 15),
      color: '#06b6d4'
    }
  ];
}
