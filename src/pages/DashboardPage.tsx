import { useEffect, useState } from 'react'
import { Download, RefreshCw, Wallet } from 'lucide-react'
import { Sidebar } from '../components/Sidebar'
import { SummaryCard } from '../components/SummaryCard'
import { FiltersBar } from '../components/FiltersBar'
import { TransactionForm } from '../components/TransactionForm'
import { TransactionTable } from '../components/TransactionTable'
import { BudgetPanel } from '../components/BudgetPanel'
import { CategoryPieChart } from '../components/CategoryPieChart'
import { MonthlyBarChart } from '../components/MonthlyBarChart'
import { SetupNotice } from '../components/SetupNotice'
import { useAuth } from '../hooks/useAuth'
import { useFinanceDashboard } from '../hooks/useFinanceDashboard'
import { useRealtimeFinance } from '../hooks/useRealtimeFinance'
import { useRecurringTransactions } from '../hooks/useRecurringTransactions'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import { formatCurrency } from '../lib/utils'
import { exportTransactionsCsv } from '../services/financeService'
import { useFinanceStore } from '../store/useFinanceStore'
import type { Transaction, TransactionFormValues } from '../types/app'

export function DashboardPage() {
  const { user, signOut } = useAuth()
  const refresh = useFinanceStore((state) => state.refresh)
  const setFilters = useFinanceStore((state) => state.setFilters)
  const upsertTransaction = useFinanceStore((state) => state.upsertTransaction)
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction)
  const upsertBudget = useFinanceStore((state) => state.upsertBudget)
  const deleteBudget = useFinanceStore((state) => state.deleteBudget)
  const loading = useFinanceStore((state) => state.loading)
  const error = useFinanceStore((state) => state.error)
  const filters = useFinanceStore((state) => state.filters)
  const syncMessage = useFinanceStore((state) => state.syncMessage)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [exportMessage, setExportMessage] = useState('')
  const [exporting, setExporting] = useState(false)

  const {
    categories,
    filteredTransactions,
    summaryCards,
    monthlySummary,
    categoryChartData,
    monthlyChartData,
    budgetStatus,
  } = useFinanceDashboard()

  useRealtimeFinance(user?.id)
  useRecurringTransactions(user?.id)

  useEffect(() => {
    if (!user?.id) {
      return
    }

    void refresh(user.id)
  }, [refresh, user?.id])

  async function handleTransactionSubmit(values: TransactionFormValues) {
    if (!user?.id) {
      return
    }

    await upsertTransaction(user.id, values, selectedTransaction?.id)
    setSelectedTransaction(null)
  }

  async function handleExport() {
    if (!user?.id) {
      return
    }

    setExporting(true)
    setExportMessage('')

    try {
      const { csv, storagePath } = await exportTransactionsCsv(user.id, filteredTransactions)
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
      const downloadUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = 'transactions.csv'
      link.click()
      URL.revokeObjectURL(downloadUrl)
      setExportMessage(`CSV exported and uploaded to storage at ${storagePath}.`)
    } catch (exportError) {
      setExportMessage(
        exportError instanceof Error ? exportError.message : 'CSV export failed.',
      )
    } finally {
      setExporting(false)
    }
  }

  return (
    <main className="min-h-screen px-4 py-4 md:px-6 md:py-6">
      <div className="mx-auto grid max-w-[1600px] gap-6 xl:grid-cols-[300px_1fr]">
        <Sidebar email={user?.email ?? 'Unknown user'} onSignOut={signOut} />

        <div className="space-y-6">
          <section
            id="overview"
            className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-ink-900/70"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-ink-700/80 dark:text-ink-200/80">
                  Financial cockpit
                </p>
                <h1 className="mt-3 font-display text-4xl text-ink-950 md:text-5xl dark:text-white">
                  Balance clarity at a glance
                </h1>
                <p className="mt-3 max-w-2xl text-sm text-ink-700 dark:text-ink-200">
                  Review monthly cash flow, track category pressure, and collaborate in realtime
                  across signed-in sessions.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => user?.id && void refresh(user.id)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-800 transition hover:border-coral-500 hover:text-coral-600 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-100"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => void handleExport()}
                  disabled={exporting || !filteredTransactions.length}
                  className="inline-flex items-center gap-2 rounded-2xl bg-coral-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-coral-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  {exporting ? 'Exporting...' : 'Export CSV'}
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {summaryCards.map((card) => (
                <SummaryCard key={card.label} {...card} />
              ))}
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
                    <Wallet className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-950 dark:text-white">
                      Monthly summary
                    </p>
                    <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">
                      This month: {formatCurrency(monthlySummary.income)} income and{' '}
                      {formatCurrency(monthlySummary.expense)} expense.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.75rem] border border-white/60 bg-white/80 p-5 text-sm text-ink-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80 dark:text-ink-200">
                <p className="font-semibold text-ink-950 dark:text-white">Realtime status</p>
                <p className="mt-2">{syncMessage}</p>
                {loading ? <p className="mt-2">Syncing dashboard data...</p> : null}
                {exportMessage ? <p className="mt-2">{exportMessage}</p> : null}
                {error ? <p className="mt-2 text-red-600 dark:text-red-300">{error}</p> : null}
              </div>
            </div>

            {!isSupabaseConfigured ? (
              <div className="mt-6">
                <SetupNotice />
              </div>
            ) : null}
          </section>

          <FiltersBar categories={categories} filters={filters} onChange={setFilters} />

          <section id="transactions" className="grid gap-6 2xl:grid-cols-[430px_1fr]">
            <TransactionForm
              categories={categories}
              selectedTransaction={selectedTransaction}
              onSubmit={handleTransactionSubmit}
              onCancelEdit={() => setSelectedTransaction(null)}
            />
            <TransactionTable
              transactions={filteredTransactions}
              onEdit={setSelectedTransaction}
              onDelete={async (transactionId) => {
                if (!user?.id) {
                  return
                }

                await deleteTransaction(user.id, transactionId)
                if (selectedTransaction?.id === transactionId) {
                  setSelectedTransaction(null)
                }
              }}
            />
          </section>

          <section id="insights" className="grid gap-6 xl:grid-cols-2">
            <CategoryPieChart data={categoryChartData} />
            <MonthlyBarChart data={monthlyChartData} />
          </section>

          <section id="budgets">
            <BudgetPanel
              budgets={budgetStatus}
              categories={categories}
              onSubmit={async (values, budgetId) => {
                if (!user?.id) {
                  return
                }

                await upsertBudget(user.id, values, budgetId)
              }}
              onDelete={async (budgetId) => {
                if (!user?.id) {
                  return
                }

                await deleteBudget(user.id, budgetId)
              }}
            />
          </section>
        </div>
      </div>
    </main>
  )
}
