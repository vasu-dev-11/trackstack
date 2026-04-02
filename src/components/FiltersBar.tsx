import { SearchX } from 'lucide-react'
import type { TransactionFilters } from '../types/app'

interface FiltersBarProps {
  categories: string[]
  filters: TransactionFilters
  onChange: (nextFilters: Partial<TransactionFilters>) => void
}

export function FiltersBar({ categories, filters, onChange }: FiltersBarProps) {
  return (
    <section className="grid gap-4 rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur md:grid-cols-4 dark:border-white/10 dark:bg-ink-900/80">
      <label className="block">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-ink-700 dark:text-ink-200">
          From
        </span>
        <input
          type="date"
          value={filters.from}
          onChange={(event) => onChange({ from: event.target.value })}
          className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-ink-700 dark:text-ink-200">
          To
        </span>
        <input
          type="date"
          value={filters.to}
          onChange={(event) => onChange({ to: event.target.value })}
          className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-ink-700 dark:text-ink-200">
          Category
        </span>
        <select
          value={filters.category}
          onChange={(event) => onChange({ category: event.target.value })}
          className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col justify-between gap-3">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-ink-700 dark:text-ink-200">
            Type
          </span>
          <select
            value={filters.type}
            onChange={(event) =>
              onChange({ type: event.target.value as TransactionFilters['type'] })
            }
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <button
          type="button"
          onClick={() => onChange({ from: '', to: '', category: 'all', type: 'all' })}
          className="inline-flex items-center gap-2 rounded-2xl border border-ink-200 px-4 py-3 text-sm font-medium text-ink-700 transition hover:border-coral-500 hover:text-coral-600 dark:border-ink-700 dark:text-ink-200"
        >
          <SearchX className="h-4 w-4" />
          Reset filters
        </button>
      </div>
    </section>
  )
}
