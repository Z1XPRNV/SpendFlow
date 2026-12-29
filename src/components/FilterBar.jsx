import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { ALL_CATEGORIES } from '../data/categories';
import styles from './FilterBar.module.css';

export default function FilterBar() {
  const { filters, updateFilter, resetFilters } = useBudget();

  const isFiltered =
    filters.search.trim() !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.sortBy !== 'date-desc';

  return (
    <div className={styles.bar} aria-label="Search and filter transactions">
      <div className={styles.searchWrap}>
        <Search size={15} className={styles.searchIcon} />
        <input
          type="search"
          data-testid="search-input"
          placeholder="Search title, category, or note..."
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.selects}>
        <select
          data-testid="filter-type-select"
          value={filters.type}
          onChange={(e) => updateFilter('type', e.target.value)}
          className={styles.select}
          aria-label="Filter by type"
        >
          <option value="all">All Types</option>
          <option value="expense">Expenses</option>
          <option value="income">Income</option>
        </select>

        <select
          data-testid="filter-category-select"
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className={styles.select}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          data-testid="sort-select"
          value={filters.sortBy}
          onChange={(e) => updateFilter('sortBy', e.target.value)}
          className={styles.select}
          aria-label="Sort transactions"
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>

        {isFiltered && (
          <button
            type="button"
            data-testid="reset-filters-btn"
            onClick={resetFilters}
            className={styles.resetBtn}
            title="Reset filters"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
