import type { Expense } from '../types'
import { colorFor } from '../lib/colors'
import { parseISODate } from '../lib/dates'
import { money } from '../lib/format'

type Props = {
  expenses: Expense[]
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, onEdit, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-neutral-500">
        No hay gastos registrados en este período
      </p>
    )
  }

  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-lg shadow-black/30">
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center gap-3 px-4 py-3 transition hover:bg-white/5">
          <span
            className="size-2.5 shrink-0 rounded-full"
            style={{ background: colorFor(expense.category) }}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-neutral-100">
              {expense.category}
              {expense.note && <span className="text-neutral-500"> · {expense.note}</span>}
            </p>
            <p className="text-xs text-neutral-500">
              {parseISODate(expense.date).toLocaleDateString('es', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
              })}
            </p>
          </div>
          <span className="tabular-nums text-sm font-semibold text-white">{money(expense.amount)}</span>
          <button
            onClick={() => onEdit(expense)}
            className="rounded-md px-2 py-1 text-xs text-neutral-400 transition hover:bg-accent/15 hover:text-accent"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(expense.id)}
            className="rounded-md px-2 py-1 text-xs text-neutral-400 transition hover:bg-rose-500/15 hover:text-rose-400"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}
