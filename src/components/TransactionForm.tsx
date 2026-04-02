import { useEffect, useState } from 'react'
import { DEFAULT_CATEGORIES } from '../lib/constants'
import type { Transaction, TransactionFormValues } from '../types/app'

const initialValues: TransactionFormValues = {
  title: '',
  amount: '',
  type: 'expense',
  category: DEFAULT_CATEGORIES[0],
  date: new Date().toISOString().slice(0, 10),
  isRecurring: false,
}

interface TransactionFormProps {
  categories: string[]
  selectedTransaction?: Transaction | null
  onSubmit: (values: TransactionFormValues) => Promise<void>
  onCancelEdit: () => void
}

export function TransactionForm({
  categories,
  selectedTransaction,
  onSubmit,
  onCancelEdit,
}: TransactionFormProps) {
  const [values, setValues] = useState<TransactionFormValues>(initialValues)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!selectedTransaction) {
      setValues(initialValues)
      return
    }

    setValues({
      title: selectedTransaction.title,
      amount: String(selectedTransaction.amount),
      type: selectedTransaction.type,
      category: selectedTransaction.category,
      date: selectedTransaction.date.slice(0, 10),
      isRecurring: selectedTransaction.is_recurring,
    })
  }, [selectedTransaction])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    try {
      await onSubmit(values)
      setValues(initialValues)
    } finally {
      setSaving(false)
    }
  }

  const allCategories = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories])).sort((a, b) =>
    a.localeCompare(b),
  )

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl text-ink-950 dark:text-white">
            {selectedTransaction ? 'Edit transaction' : 'Add transaction'}
          </h2>
          <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">
            Log income and expenses with optional recurring automation.
          </p>
        </div>
        {selectedTransaction ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-2xl border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 dark:border-ink-700 dark:text-ink-200"
          >
            Cancel
          </button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Title
          </span>
          <input
            required
            value={values.title}
            onChange={(event) => setValues((current) => ({ ...current, title: event.target.value }))}
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
            placeholder="Groceries, salary, rent..."
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Amount
          </span>
          <input
            required
            min="0"
            step="0.01"
            type="number"
            value={values.amount}
            onChange={(event) => setValues((current) => ({ ...current, amount: event.target.value }))}
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Type
          </span>
          <select
            value={values.type}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                type: event.target.value as TransactionFormValues['type'],
              }))
            }
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Category
          </span>
          <input
            list="categories"
            value={values.category}
            onChange={(event) =>
              setValues((current) => ({ ...current, category: event.target.value }))
            }
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          />
          <datalist id="categories">
            {allCategories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Date
          </span>
          <input
            required
            type="date"
            value={values.date}
            onChange={(event) => setValues((current) => ({ ...current, date: event.target.value }))}
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
          />
        </label>
      </div>

      <label className="mt-4 flex items-center gap-3 rounded-2xl bg-sand-100 px-4 py-3 text-sm text-ink-800 dark:bg-ink-800 dark:text-ink-100">
        <input
          type="checkbox"
          checked={values.isRecurring}
          onChange={(event) =>
            setValues((current) => ({ ...current, isRecurring: event.target.checked }))
          }
          className="h-4 w-4 rounded border-ink-300 text-coral-500 focus:ring-coral-500"
        />
        Repeat this transaction monthly and auto-add the next occurrences.
      </label>

      <button
        type="submit"
        disabled={saving}
        className="mt-5 w-full rounded-2xl bg-coral-500 px-4 py-3 font-medium text-white transition hover:bg-coral-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? 'Saving...' : selectedTransaction ? 'Update transaction' : 'Add transaction'}
      </button>
    </form>
  )
}
