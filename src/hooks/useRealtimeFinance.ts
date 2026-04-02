import { useEffect } from 'react'
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabaseClient'
import { useFinanceStore } from '../store/useFinanceStore'

export function useRealtimeFinance(userId?: string) {
  const refresh = useFinanceStore((state) => state.refresh)

  useEffect(() => {
    if (!userId || !isSupabaseConfigured) {
      return undefined
    }

    const client = getSupabaseClient()
    useFinanceStore.setState({ syncMessage: 'Realtime connected' })

    const channel = client
      .channel(`finance-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'transactions',
          filter: `user_id=eq.${userId}`,
        },
        async () => {
          await refresh(userId)
        },
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'budgets',
          filter: `user_id=eq.${userId}`,
        },
        async () => {
          await refresh(userId)
        },
      )
      .subscribe()

    return () => {
      useFinanceStore.setState({ syncMessage: 'Realtime disconnected' })
      void client.removeChannel(channel)
    }
  }, [refresh, userId])
}
