import { create } from 'zustand'
import type {
  Budget,
  BudgetFormValues,
  Transaction,
  TransactionFilters,
  TransactionFormValues,
} from '../types/app'
import {
  fetchBudgets,
  fetchTransactions,
  materializeRecurringTransactions,
  removeBudget,
  removeTransaction,
  saveBudget,
  saveTransaction,
} from '../services/financeService'

interface FinanceState {
  transactions: Transaction[]
  budgets: Budget[]
  filters: TransactionFilters
  loading: boolean
  syncMessage: string
  error: string
  setFilters: (filters: Partial<TransactionFilters>) => void
  refresh: (userId: string) => Promise<void>
  applyRecurring: (userId: string) => Promise<void>
  upsertTransaction: (
    userId: string,
    values: TransactionFormValues,
    transactionId?: string,
  ) => Promise<void>
  deleteTransaction: (userId: string, transactionId: string) => Promise<void>
  upsertBudget: (
    userId: string,
    values: BudgetFormValues,
    budgetId?: string,
  ) => Promise<void>
  deleteBudget: (userId: string, budgetId: string) => Promise<void>
  clear: () => void
}

const initialFilters: TransactionFilters = {
  from: '',
  to: '',
  category: 'all',
  type: 'all',
}

export const useFinanceStore = create<FinanceState>((set, get) => ({
  transactions: [],
  budgets: [],
  filters: initialFilters,
  loading: false,
  syncMessage: 'Realtime disconnected',
  error: '',
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  refresh: async (userId) => {
    set({ loading: true, error: '' })
    try {
      const [transactions, budgets] = await Promise.all([
        fetchTransactions(userId),
        fetchBudgets(userId),
      ])

      set({ transactions, budgets, loading: false })
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load dashboard data.',
      })
    }
  },
  applyRecurring: async (userId) => {
    try {
      await materializeRecurringTransactions(userId)
      await get().refresh(userId)
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to materialize recurring transactions.',
      })
    }
  },
  upsertTransaction: async (userId, values, transactionId) => {
    await saveTransaction(userId, values, transactionId)
    await get().refresh(userId)
  },
  deleteTransaction: async (userId, transactionId) => {
    await removeTransaction(userId, transactionId)
    await get().refresh(userId)
  },
  upsertBudget: async (userId, values, budgetId) => {
    await saveBudget(userId, values, budgetId)
    await get().refresh(userId)
  },
  deleteBudget: async (userId, budgetId) => {
    await removeBudget(userId, budgetId)
    await get().refresh(userId)
  },
  clear: () =>
    set({
      transactions: [],
      budgets: [],
      filters: initialFilters,
      loading: false,
      syncMessage: 'Realtime disconnected',
      error: '',
    }),
}))
