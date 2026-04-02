import type { SummaryCardData } from '../types/app'
import { formatCurrency } from '../lib/utils'

const toneStyles: Record<SummaryCardData['tone'], string> = {
  balance:
    'from-ink-950 to-ink-800 text-white dark:from-white dark:to-ink-200 dark:text-ink-950',
  income: 'from-emerald-500 to-teal-500 text-white',
  expense: 'from-coral-500 to-amber-400 text-white',
}

export function SummaryCard({ label, value, tone }: SummaryCardData) {
  return (
    <article
      className={`rounded-[1.75rem] bg-gradient-to-br p-5 shadow-lg ${toneStyles[tone]}`}
    >
      <p className="text-sm opacity-80">{label}</p>
      <p className="mt-5 font-display text-4xl">{formatCurrency(value)}</p>
    </article>
  )
}
