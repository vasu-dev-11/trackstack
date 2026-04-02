import { Pencil, Trash2 } from 'lucide-react'
import type { Transaction } from '../types/app'
import { formatCurrency, formatShortDate } from '../lib/utils'

interface TransactionTableProps {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onDelete: (transactionId: string) => Promise<void>
}

export function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/80 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand-100/90 text-ink-800 dark:bg-ink-800 dark:text-ink-100">
            <tr>
              <th className="px-5 py-4 font-semibold">Title</th>
              <th className="px-5 py-4 font-semibold">Category</th>
              <th className="px-5 py-4 font-semibold">Date</th>
              <th className="px-5 py-4 font-semibold">Type</th>
              <th className="px-5 py-4 font-semibold">Amount</th>
              <th className="px-5 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-t border-ink-100 text-ink-800 dark:border-ink-800 dark:text-ink-100"
              >
                <td className="px-5 py-4">
                  <div>
                    <p className="font-medium">{transaction.title}</p>
                    {transaction.is_recurring ? (
                      <p className="mt-1 text-xs text-coral-600 dark:text-coral-400">
                        Recurs monthly
                      </p>
                    ) : null}
                  </div>
                </td>
                <td className="px-5 py-4">{transaction.category}</td>
                <td className="px-5 py-4">{formatShortDate(transaction.date)}</td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      transaction.type === 'income'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'bg-coral-500/10 text-coral-700 dark:text-coral-300'
                    }`}
                  >
                    {transaction.type}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold">{formatCurrency(transaction.amount)}</td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(transaction)}
                      className="rounded-xl border border-ink-200 p-2 text-ink-700 transition hover:border-coral-500 hover:text-coral-600 dark:border-ink-700 dark:text-ink-200"
                      aria-label={`Edit ${transaction.title}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void onDelete(transaction.id)}
                      className="rounded-xl border border-ink-200 p-2 text-ink-700 transition hover:border-red-500 hover:text-red-600 dark:border-ink-700 dark:text-ink-200"
                      aria-label={`Delete ${transaction.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-ink-700 dark:text-ink-200"
                >
                  No transactions match your current filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}
