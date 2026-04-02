import { useState } from 'react'
import { AlertTriangle, Pencil, Trash2 } from 'lucide-react'
import { DEFAULT_CATEGORIES } from '../lib/constants'
import { formatCurrency } from '../lib/utils'
import type { BudgetFormValues } from '../types/app'

interface BudgetPanelProps {
  budgets: Array<{
    id: string
    category: string
    limit_amount: number
    spent: number
    remaining: number
    exceeded: boolean
    percentUsed: number
  }>
  categories: string[]
  onSubmit: (values: BudgetFormValues, budgetId?: string) => Promise<void>
  onDelete: (budgetId: string) => Promise<void>
}

const initialValues: BudgetFormValues = {
  category: DEFAULT_CATEGORIES[0],
  limitAmount: '',
}

export function BudgetPanel({
  budgets,
  categories,
  onSubmit,
  onDelete,
}: BudgetPanelProps) {
  const [values, setValues] = useState<BudgetFormValues>(initialValues)
  const [editingId, setEditingId] = useState<string | undefined>()
  const [saving, setSaving] = useState(false)

  const allCategories = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories])).sort((a, b) =>
    a.localeCompare(b),
  )

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)

    try {
      await onSubmit(values, editingId)
      setValues(initialValues)
      setEditingId(undefined)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
      <div className="mb-5">
        <h2 className="font-display text-2xl text-ink-950 dark:text-white">Category budgets</h2>
        <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">
          Set monthly caps and surface overruns early.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
        <input
          list="budget-categories"
          value={values.category}
          onChange={(event) => setValues((current) => ({ ...current, category: event.target.value }))}
          className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          placeholder="Category"
        />
        <datalist id="budget-categories">
          {allCategories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>

        <input
          required
          min="0"
          step="0.01"
          type="number"
          value={values.limitAmount}
          onChange={(event) =>
            setValues((current) => ({ ...current, limitAmount: event.target.value }))
          }
          className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          placeholder="Limit amount"
        />

        <button
          type="submit"
          disabled={saving}
          className="rounded-2xl bg-ink-950 px-5 py-3 font-medium text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-coral-500 dark:text-ink-950 dark:hover:bg-coral-400"
        >
          {saving ? 'Saving...' : editingId ? 'Update' : 'Save budget'}
        </button>
      </form>

      <div className="mt-6 space-y-4">
        {budgets.map((budget) => (
          <article
            key={budget.id}
            className="rounded-2xl border border-sand-100 bg-sand-50 p-4 dark:border-ink-800 dark:bg-ink-800"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-ink-950 dark:text-white">{budget.category}</p>
                  {budget.exceeded ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-600 dark:text-red-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Limit exceeded
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm text-ink-700 dark:text-ink-200">
                  {formatCurrency(budget.spent)} spent of {formatCurrency(budget.limit_amount)}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(budget.id)
                    setValues({
                      category: budget.category,
                      limitAmount: String(budget.limit_amount),
                    })
                  }}
                  className="rounded-xl border border-ink-200 p-2 text-ink-700 transition hover:border-coral-500 hover:text-coral-600 dark:border-ink-700 dark:text-ink-200"
                  aria-label={`Edit ${budget.category} budget`}
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void onDelete(budget.id)}
                  className="rounded-xl border border-ink-200 p-2 text-ink-700 transition hover:border-red-500 hover:text-red-600 dark:border-ink-700 dark:text-ink-200"
                  aria-label={`Delete ${budget.category} budget`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-white dark:bg-ink-900">
              <div
                className={`h-full rounded-full ${
                  budget.exceeded ? 'bg-red-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(budget.percentUsed, 100)}%` }}
              />
            </div>

            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-ink-700/80 dark:text-ink-200/80">
              Remaining {formatCurrency(Math.max(budget.remaining, 0))}
            </p>
          </article>
        ))}

        {budgets.length === 0 ? (
          <p className="rounded-2xl bg-sand-50 px-4 py-5 text-sm text-ink-700 dark:bg-ink-800 dark:text-ink-200">
            No budgets yet. Create one to start watching category limits.
          </p>
        ) : null}
      </div>
    </section>
  )
}
