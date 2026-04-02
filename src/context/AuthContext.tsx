import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { getCurrentSession, signOutUser, subscribeToAuthChanges } from '../services/authService'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import { useFinanceStore } from '../store/useFinanceStore'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const clearFinance = useFinanceStore((state) => state.clear)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return
    }

    let mounted = true

    void getCurrentSession()
      .then((currentSession) => {
        if (mounted) {
          setSession(currentSession)
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false)
        }
      })

    const { data } = subscribeToAuthChanges((nextSession) => {
      setSession(nextSession)
      setLoading(false)
      if (!nextSession) {
        clearFinance()
      }
    })

    return () => {
      mounted = false
      data.subscription.unsubscribe()
    }
  }, [clearFinance])

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        session,
        loading,
        signOut: async () => {
          await signOutUser()
          clearFinance()
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
