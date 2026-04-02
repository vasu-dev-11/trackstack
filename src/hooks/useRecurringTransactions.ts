import { useEffect } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'

export function useRecurringTransactions(userId?: string) {
  const applyRecurring = useFinanceStore((state) => state.applyRecurring)

  useEffect(() => {
    if (!userId) {
      return
    }

    void applyRecurring(userId)
  }, [applyRecurring, userId])
}
