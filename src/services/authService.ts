import type { AuthError, Session } from '@supabase/supabase-js'
import { getSupabaseClient } from '../lib/supabaseClient'

export async function signInWithEmail(email: string, password: string) {
  const client = getSupabaseClient()
  const { error } = await client.auth.signInWithPassword({ email, password })
  if (error) {
    throw error
  }
}

export async function signUpWithEmail(email: string, password: string) {
  const client = getSupabaseClient()
  const { error } = await client.auth.signUp({ email, password })
  if (error) {
    throw error
  }
}

export async function signOutUser() {
  const client = getSupabaseClient()
  const { error } = await client.auth.signOut()
  if (error) {
    throw error
  }
}

export async function getCurrentSession() {
  const client = getSupabaseClient()
  const { data, error } = await client.auth.getSession()
  if (error) {
    throw error
  }

  return data.session
}

export function subscribeToAuthChanges(
  callback: (session: Session | null, error?: AuthError | null) => void,
) {
  const client = getSupabaseClient()
  return client.auth.onAuthStateChange((_event, session) => callback(session))
}
