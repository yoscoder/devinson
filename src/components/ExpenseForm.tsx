import { useState } from 'react'
import { CATEGORIES, type Expense } from '../types'
import { today } from '../lib/dates'

type Props = {
  editing: Expense | null
  onSubmit: (expense: Omit<Expense, 'id'>) => void
  onCancelEdit: () => void
}

function initialForm(editing: Expense | null) {
  if (!editing) return { date: today(), amount: '', category: CATEGORIES[0] as string, note: '' }
  return {
    date: editing.date,
    amount: String(editing.amount),
    category: editing.category,
    note: editing.note,
  }
}

/** Se remonta (via `key`) cuando cambia el gasto en edición. */
export function ExpenseForm({ editing, onSubmit, onCancelEdit }: Props) {
  const [form, setForm] = useState(() => initialForm(editing))
  const [error, setError] = useState('')

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const amount = Number(form.amount.replace(',', '.'))
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Ingresa un monto mayor que cero')
      return
    }
    if (!form.date) {
      setError('Ingresa una fecha')
      return
    }
    setError('')
    onSubmit({ date: form.date, amount, category: form.category, note: form.note.trim() })
    setForm({ ...initialForm(null), date: form.date })
  }

  const field =
    'w-full rounded-lg border border-line bg-ink/60 px-3 py-2 text-sm text-neutral-100 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30'

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-2xl border border-line bg-surface/80 p-4 shadow-lg shadow-black/30 backdrop-blur sm:grid-cols-[8rem_8rem_1fr_auto] sm:items-end"
    >
      <label className="grid gap-1">
        <span className="text-xs text-neutral-400">Fecha</span>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className={field}
        />
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-neutral-400">Monto</span>
        <input
          inputMode="decimal"
          placeholder="0.00"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className={field}
        />
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-neutral-400">Categoría</span>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className={field}
        >
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 sm:col-span-3">
        <span className="text-xs text-neutral-400">Nota</span>
        <input
          placeholder="Opcional"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          className={field}
        />
      </label>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-ink shadow-lg shadow-accent/25 transition hover:brightness-110"
        >
          {editing ? 'Guardar' : 'Agregar'}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-line px-4 py-2 text-sm text-neutral-300 transition hover:bg-white/5"
          >
            Cancelar
          </button>
        )}
      </div>
      {error && <p className="text-sm text-rose-400 sm:col-span-4">{error}</p>}
    </form>
  )
}
