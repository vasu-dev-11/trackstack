import { addMonths, isAfter, parseISO } from 'date-fns'
import Papa from 'papaparse'
import { getSupabaseClient } from '../lib/supabaseClient'
import type {
  Budget,
  BudgetFormValues,
  Transaction,
  TransactionFormValues,
} from '../types/app'
import { uploadCsvExport } from './storageService'

function mapTransactionInput(values: TransactionFormValues) {
  const amount = Number(values.amount)
  const transactionDate = new Date(values.date).toISOString()

  return {
    title: values.title.trim(),
    amount,
    type: values.type,
    category: values.category.trim(),
    date: transactionDate,
    is_recurring: values.isRecurring,
    recurring_interval: values.isRecurring ? ('monthly' as const) : null,
    next_occurrence_at: values.isRecurring
      ? addMonths(new Date(values.date), 1).toISOString()
      : null,
  }
}

export async function fetchTransactions(userId: string) {
  const client = getSupabaseClient()
  const { data, error } = await client
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })

  if (error) {
    throw error
  }

  return (data ?? []) as Transaction[]
}

export async function fetchBudgets(userId: string) {
  const client = getSupabaseClient()
  const { data, error } = await client
    .from('budgets')
    .select('*')
    .eq('user_id', userId)
    .order('category', { ascending: true })

  if (error) {
    throw error
  }

  return (data ?? []) as Budget[]
}

export async function saveTransaction(
  userId: string,
  values: TransactionFormValues,
  transactionId?: string,
) {
  const client = getSupabaseClient()
  const payload = mapTransactionInput(values)

  if (transactionId) {
    const { error } = await client
      .from('transactions')
      .update(payload)
      .eq('id', transactionId)
      .eq('user_id', userId)

    if (error) {
      throw error
    }

    return
  }

  const { error } = await client.from('transactions').insert({
    ...payload,
    user_id: userId,
  })

  if (error) {
    throw error
  }
}

export async function removeTransaction(userId: string, transactionId: string) {
  const client = getSupabaseClient()
  const { error } = await client
    .from('transactions')
    .delete()
    .eq('id', transactionId)
    .eq('user_id', userId)

  if (error) {
    throw error
  }
}

export async function saveBudget(
  userId: string,
  values: BudgetFormValues,
  budgetId?: string,
) {
  const client = getSupabaseClient()
  const payload = {
    category: values.category.trim(),
    limit_amount: Number(values.limitAmount),
  }

  if (budgetId) {
    const { error } = await client
      .from('budgets')
      .update(payload)
      .eq('id', budgetId)
      .eq('user_id', userId)

    if (error) {
      throw error
    }

    return
  }

  const { error } = await client.from('budgets').insert({
    ...payload,
    user_id: userId,
  })

  if (error) {
    throw error
  }
}

export async function removeBudget(userId: string, budgetId: string) {
  const client = getSupabaseClient()
  const { error } = await client
    .from('budgets')
    .delete()
    .eq('id', budgetId)
    .eq('user_id', userId)

  if (error) {
    throw error
  }
}

export async function materializeRecurringTransactions(userId: string) {
  const client = getSupabaseClient()
  const now = new Date()
  const { data, error } = await client
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .eq('is_recurring', true)

  if (error) {
    throw error
  }

  const templates = (data ?? []) as Transaction[]

  for (const template of templates) {
    if (!template.next_occurrence_at) {
      continue
    }

    const originalNextOccurrence = parseISO(template.next_occurrence_at)
    let nextOccurrence = originalNextOccurrence

    while (!isAfter(nextOccurrence, now)) {
      const { error: insertError } = await client.from('transactions').insert({
        user_id: userId,
        title: template.title,
        amount: template.amount,
        type: template.type,
        category: template.category,
        date: nextOccurrence.toISOString(),
        is_recurring: false,
        recurring_interval: null,
        next_occurrence_at: null,
        source_transaction_id: template.id,
      })

      if (insertError) {
        throw insertError
      }

      nextOccurrence = addMonths(nextOccurrence, 1)
    }

    if (nextOccurrence.getTime() !== originalNextOccurrence.getTime()) {
      const { error: updateError } = await client
        .from('transactions')
        .update({ next_occurrence_at: nextOccurrence.toISOString() })
        .eq('id', template.id)
        .eq('user_id', userId)

      if (updateError) {
        throw updateError
      }
    }
  }
}

export async function exportTransactionsCsv(
  userId: string,
  transactions: Transaction[],
) {
  const csv = Papa.unparse(
    transactions.map((transaction) => ({
      Title: transaction.title,
      Amount: transaction.amount,
      Type: transaction.type,
      Category: transaction.category,
      Date: transaction.date,
      Recurring: transaction.is_recurring ? 'Yes' : 'No',
    })),
  )

  const storagePath = await uploadCsvExport(userId, csv)

  return { csv, storagePath }
}
