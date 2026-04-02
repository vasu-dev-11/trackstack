import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORY_COLORS } from '../lib/constants'
import { formatCurrency } from '../lib/utils'
import type { CategoryChartPoint } from '../types/app'

export function CategoryPieChart({ data }: { data: CategoryChartPoint[] }) {
  const formatTooltip = (
    value: number | string | ReadonlyArray<number | string> | undefined,
  ) =>
    formatCurrency(Number(Array.isArray(value) ? value[0] : value ?? 0))

  return (
    <section className="rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
      <div className="mb-4">
        <h2 className="font-display text-2xl text-ink-950 dark:text-white">Expense mix</h2>
        <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">
          Category-wise expense distribution for the current filter set.
        </p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={formatTooltip} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
