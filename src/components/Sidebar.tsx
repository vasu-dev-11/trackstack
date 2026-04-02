import { BarChart3, CreditCard, LayoutDashboard, PiggyBank } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { href: '#overview', label: 'Overview', icon: LayoutDashboard },
  { href: '#transactions', label: 'Transactions', icon: CreditCard },
  { href: '#insights', label: 'Insights', icon: BarChart3 },
  { href: '#budgets', label: 'Budgets', icon: PiggyBank },
]

export function Sidebar({
  email,
  onSignOut,
}: {
  email: string
  onSignOut: () => Promise<void>
}) {
  return (
    <aside className="flex flex-col justify-between rounded-[2rem] border border-white/60 bg-white/75 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
      <div>
        <div className="mb-10">
          <p className="font-display text-3xl text-ink-950 dark:text-white">TrackStack</p>
          <p className="mt-2 text-sm text-ink-700 dark:text-ink-200">
            Cash flow with guardrails, charts, and realtime sync.
          </p>
        </div>

        <nav className="space-y-2">
          {navItems.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-ink-700 transition hover:bg-sand-100 hover:text-ink-950 dark:text-ink-200 dark:hover:bg-ink-800 dark:hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-sand-100 p-4 dark:bg-ink-800">
          <p className="text-xs uppercase tracking-[0.24em] text-ink-700/80 dark:text-ink-200/80">
            Signed in as
          </p>
          <p className="mt-2 break-all text-sm font-medium text-ink-950 dark:text-white">
            {email}
          </p>
        </div>
        <ThemeToggle />
        <button
          type="button"
          onClick={() => void onSignOut()}
          className="w-full rounded-2xl border border-ink-200 px-4 py-3 text-sm font-medium text-ink-800 transition hover:border-coral-500 hover:text-coral-600 dark:border-ink-700 dark:text-ink-100 dark:hover:border-coral-500 dark:hover:text-coral-400"
        >
          Sign out
        </button>
      </div>
    </aside>
  )
}
