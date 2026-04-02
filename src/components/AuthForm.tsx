import { useState } from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { signInWithEmail, signUpWithEmail } from '../services/authService'

export function AuthForm() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')

    try {
      if (mode === 'signin') {
        await signInWithEmail(email, password)
        setMessage('Signed in successfully.')
      } else {
        await signUpWithEmail(email, password)
        setMessage('Account created. Check your inbox if email confirmation is enabled.')
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : 'Authentication failed.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/60 bg-white/85 p-8 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-ink-900/85">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-coral-500/15 p-3 text-coral-600 dark:text-coral-500">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <p className="font-display text-3xl text-ink-950 dark:text-white">TrackStack</p>
          <p className="text-sm text-ink-700 dark:text-ink-200">
            Secure sign-in for your finance workspace
          </p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 rounded-2xl bg-sand-100 p-1 dark:bg-ink-800">
        <button
          type="button"
          onClick={() => setMode('signin')}
          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
            mode === 'signin'
              ? 'bg-white text-ink-950 shadow-sm dark:bg-ink-900 dark:text-white'
              : 'text-ink-700 dark:text-ink-200'
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
            mode === 'signup'
              ? 'bg-white text-ink-950 shadow-sm dark:bg-ink-900 dark:text-white'
              : 'text-ink-700 dark:text-ink-200'
          }`}
        >
          Sign up
        </button>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Email
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
            placeholder="you@example.com"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100">
            Password
          </span>
          <input
            required
            minLength={6}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 outline-none transition focus:border-coral-500 dark:border-ink-700 dark:bg-ink-800 dark:text-white"
            placeholder="Minimum 6 characters"
          />
        </label>

        {error ? (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-200">
            {error}
          </p>
        ) : null}

        {message ? (
          <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">
            {message}
          </p>
        ) : null}

        <button
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink-950 px-4 py-3 font-medium text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-coral-500 dark:text-ink-950 dark:hover:bg-coral-400"
          type="submit"
        >
          {busy ? 'Please wait...' : mode === 'signin' ? 'Access dashboard' : 'Create account'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}
