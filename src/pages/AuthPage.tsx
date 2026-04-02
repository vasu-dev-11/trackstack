import { SetupNotice } from '../components/SetupNotice'
import { AuthForm } from '../components/AuthForm'
import { isSupabaseConfigured } from '../lib/supabaseClient'

export function AuthPage() {
  return (
    <main className="min-h-screen px-6 py-10 md:px-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <p className="mb-4 inline-flex rounded-full border border-coral-500/20 bg-coral-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-coral-700 dark:text-coral-300">
            Advanced Expense Tracker
          </p>
          <h1 className="max-w-xl font-display text-5xl leading-tight text-ink-950 md:text-7xl dark:text-white">
            Keep spending sharp, visible, and under control.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-700 dark:text-ink-200">
            Track income and expenses, enforce category budgets, sync changes in realtime,
            and export clean CSV snapshots to Supabase Storage.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['Protected auth', 'Email/password flows with persistent Supabase sessions'],
              ['Realtime finance', 'Live transaction and budget updates across sessions'],
              ['Budget guardrails', 'Monthly warnings when category limits are crossed'],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-[1.75rem] border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/70"
              >
                <p className="font-semibold text-ink-950 dark:text-white">{title}</p>
                <p className="mt-2 text-sm text-ink-700 dark:text-ink-200">{description}</p>
              </div>
            ))}
          </div>

          {!isSupabaseConfigured ? (
            <div className="mt-6 max-w-xl">
              <SetupNotice />
            </div>
          ) : null}
        </section>

        <div className="justify-self-center lg:justify-self-end">
          <AuthForm />
        </div>
      </div>
    </main>
  )
}
