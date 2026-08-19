import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PALETTE } from '../lib/colors'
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
        <Stat label="Total" value={money(total)} accent="from-accent to-fuchsia-400" />
        <Stat label="Registros" value={String(count)} accent="from-accent-2 to-emerald-400" />
        <Stat label={averageLabel} value={money(average)} accent="from-amber-400 to-rose-400" />
      </div>
      <div className="h-56 rounded-2xl border border-line bg-surface/80 p-4 shadow-lg shadow-black/30">
        {chart.some((point) => point.total > 0) ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
              <CartesianGrid stroke="#262637" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} stroke="#8b8ba7" />
              <YAxis tickLine={false} axisLine={false} fontSize={12} width={56} stroke="#8b8ba7" />
              <Tooltip
                cursor={{ fill: 'rgba(168, 85, 247, 0.08)' }}
                contentStyle={{
                  background: '#14141f',
                  border: '1px solid #262637',
                  borderRadius: 12,
                  color: '#e8e8f0',
                }}
                formatter={(value) => [money(Number(value)), 'Total']}
              />
              <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                {chart.map((point, index) => (
                  <Cell key={point.label} fill={PALETTE[index % PALETTE.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="flex h-full items-center justify-center text-sm text-neutral-500">
            Sin gastos en este período
          </p>
        )}
      </div>
    </section>
  )
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/80 p-4 shadow-lg shadow-black/30">
      <span className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${accent}`} />
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{value}</p>
    </div>
  )
}
