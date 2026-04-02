export type TransactionKind = 'income' | 'expense'
export type RecurringInterval = 'monthly'

export interface Transaction {
  id: string
  user_id: string
  title: string
  amount: number
  type: TransactionKind
  category: string
  date: string
  created_at: string
  is_recurring: boolean
  recurring_interval: RecurringInterval | null
  next_occurrence_at: string | null
  source_transaction_id: string | null
}

export interface Budget {
  id: string
  user_id: string
  category: string
  limit_amount: number
  created_at: string
}

export interface TransactionFormValues {
  title: string
  amount: string
  type: TransactionKind
  category: string
  date: string
  isRecurring: boolean
}

export interface BudgetFormValues {
  category: string
  limitAmount: string
}

export interface TransactionFilters {
  from: string
  to: string
  category: string
  type: 'all' | TransactionKind
}

export interface SummaryCardData {
  label: string
  value: number
  tone: 'balance' | 'income' | 'expense'
}

export interface MonthlyChartPoint {
  month: string
  income: number
  expense: number
}

export interface CategoryChartPoint {
  name: string
  value: number
}
