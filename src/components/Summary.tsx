import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { money } from '../lib/format'

type Props = {
  total: number
  count: number
  average: number
  averageLabel: string
  chart: { label: string; total: number }[]
}

export function Summary({ total, count, average, averageLabel, chart }: Props) {
  return (
    <section className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Total" value={money(total)} />
        <Stat label="Registros" value={String(count)} />
        <Stat label={averageLabel} value={money(average)} />
      </div>
      <div className="h-56 rounded-2xl border border-neutral-200 bg-white p-4">
        {chart.some((point) => point.total > 0) ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
              <CartesianGrid stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} width={56} />
              <Tooltip
                cursor={{ fill: '#fafafa' }}
                formatter={(value) => [money(Number(value)), 'Total']}
              />
              <Bar dataKey="total" fill="#171717" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="flex h-full items-center justify-center text-sm text-neutral-400">
            Sin gastos en este período
          </p>
        )}
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
    </div>
  )
}
