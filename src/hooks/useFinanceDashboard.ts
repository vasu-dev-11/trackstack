import { endOfMonth, format, isWithinInterval, parseISO, startOfMonth, subMonths } from 'date-fns'
import { useFinanceStore } from '../store/useFinanceStore'
import type { CategoryChartPoint, MonthlyChartPoint, SummaryCardData } from '../types/app'

export function useFinanceDashboard() {
  const transactions = useFinanceStore((state) => state.transactions)
  const budgets = useFinanceStore((state) => state.budgets)
  const filters = useFinanceStore((state) => state.filters)

  const filteredTransactions = transactions.filter((transaction) => {
    const transactionDate = parseISO(transaction.date)
    const isWithinStart = filters.from ? transactionDate >= parseISO(filters.from) : true
    const isWithinEnd = filters.to ? transactionDate <= endOfMonth(parseISO(filters.to)) : true
    const matchesCategory =
      filters.category === 'all' ? true : transaction.category === filters.category
    const matchesType = filters.type === 'all' ? true : transaction.type === filters.type

    return isWithinStart && isWithinEnd && matchesCategory && matchesType
  })

  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  const totalExpense = filteredTransactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  const summaryCards: SummaryCardData[] = [
    { label: 'Total Balance', value: totalIncome - totalExpense, tone: 'balance' },
    { label: 'Total Income', value: totalIncome, tone: 'income' },
    { label: 'Total Expense', value: totalExpense, tone: 'expense' },
  ]

  const currentMonth = new Date()
  const monthlyTransactions = transactions.filter((transaction) =>
    isWithinInterval(parseISO(transaction.date), {
      start: startOfMonth(currentMonth),
      end: endOfMonth(currentMonth),
    }),
  )

  const monthlySummary = {
    income: monthlyTransactions
      .filter((transaction) => transaction.type === 'income')
      .reduce((sum, transaction) => sum + transaction.amount, 0),
    expense: monthlyTransactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0),
  }

  const categoryTotals = filteredTransactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce<Record<string, number>>((totals, transaction) => {
      totals[transaction.category] = (totals[transaction.category] ?? 0) + transaction.amount
      return totals
    }, {})

  const categoryChartData: CategoryChartPoint[] = Object.entries(categoryTotals).map(
    ([name, value]) => ({ name, value }),
  )

  const monthlyChartData: MonthlyChartPoint[] = Array.from({ length: 6 }, (_, index) => {
    const monthDate = subMonths(new Date(), 5 - index)
    const monthTransactions = transactions.filter((transaction) =>
      format(parseISO(transaction.date), 'yyyy-MM') === format(monthDate, 'yyyy-MM'),
    )

    return {
      month: format(monthDate, 'MMM'),
      income: monthTransactions
        .filter((transaction) => transaction.type === 'income')
        .reduce((sum, transaction) => sum + transaction.amount, 0),
      expense: monthTransactions
        .filter((transaction) => transaction.type === 'expense')
        .reduce((sum, transaction) => sum + transaction.amount, 0),
    }
  })

  const categories = Array.from(
    new Set([
      ...transactions.map((transaction) => transaction.category),
      ...budgets.map((budget) => budget.category),
    ]),
  ).sort((left, right) => left.localeCompare(right))

  const budgetStatus = budgets.map((budget) => {
    const spent = monthlyTransactions
      .filter(
        (transaction) =>
          transaction.type === 'expense' && transaction.category === budget.category,
      )
      .reduce((sum, transaction) => sum + transaction.amount, 0)

    return {
      ...budget,
      spent,
      remaining: budget.limit_amount - spent,
      exceeded: spent > budget.limit_amount,
      percentUsed:
        budget.limit_amount === 0 ? 0 : Math.min((spent / budget.limit_amount) * 100, 100),
    }
  })

  return {
    transactions,
    budgets,
    filters,
    categories,
    filteredTransactions,
    summaryCards,
    monthlySummary,
    categoryChartData,
    monthlyChartData,
    budgetStatus,
  }
}
