import type { Expense } from '../types'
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
      <p className="rounded-2xl border border-dashed border-neutral-200 p-8 text-center text-sm text-neutral-400">
        No hay gastos registrados en este período
      </p>
    )
  }

  return (
    <ul className="divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white">
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {expense.category}
              {expense.note && <span className="text-neutral-400"> · {expense.note}</span>}
            </p>
            <p className="text-xs text-neutral-500">
              {parseISODate(expense.date).toLocaleDateString('es', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
              })}
            </p>
          </div>
          <span className="tabular-nums text-sm font-semibold">{money(expense.amount)}</span>
          <button
            onClick={() => onEdit(expense)}
            className="rounded-md px-2 py-1 text-xs text-neutral-500 hover:bg-neutral-100"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(expense.id)}
            className="rounded-md px-2 py-1 text-xs text-neutral-500 hover:bg-red-50 hover:text-red-600"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}
