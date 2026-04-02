import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../lib/utils'
import type { MonthlyChartPoint } from '../types/app'

export function MonthlyBarChart({ data }: { data: MonthlyChartPoint[] }) {
  const formatTooltip = (
    value: number | string | ReadonlyArray<number | string> | undefined,
  ) =>
    formatCurrency(Number(Array.isArray(value) ? value[0] : value ?? 0))

  return (
    <section className="rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
      <div className="mb-4">
        <h2 className="font-display text-2xl text-ink-950 dark:text-white">Monthly trend</h2>
        <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">
          Income versus expense across the last six months.
        </p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={formatTooltip} />
            <Bar dataKey="income" fill="#0f9f75" radius={[10, 10, 0, 0]} />
            <Bar dataKey="expense" fill="#f97360" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
