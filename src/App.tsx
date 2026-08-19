import { useEffect, useMemo, useRef, useState } from 'react'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { Summary } from './components/Summary'
import { download, toCSV } from './lib/csv'
import { addDays, formatRange, parseISODate, rangeFor, shift, toISODate } from './lib/dates'
import { loadExpenses, parseExpenses, saveExpenses } from './lib/storage'
import type { Expense, Period } from './types'

const PERIODS: { value: Period; label: string }[] = [
  { value: 'day', label: 'Diario' },
  { value: 'week', label: 'Semanal' },
  { value: 'month', label: 'Mensual' },
]

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses)
  const [period, setPeriod] = useState<Period>('day')
  const [anchor, setAnchor] = useState(() => new Date())
  const [editing, setEditing] = useState<Expense | null>(null)
  const [message, setMessage] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  const { from, to } = rangeFor(period, anchor)

  const visible = useMemo(
    () =>
      expenses
        .filter((expense) => expense.date >= from && expense.date <= to)
        .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1)),
    [expenses, from, to],
  )

  const total = visible.reduce((sum, expense) => sum + expense.amount, 0)

  const chart = useMemo(() => buildChart(period, anchor, visible), [period, anchor, visible])
  const average = chart.length > 0 ? total / chart.length : 0
  const averageLabel = period === 'day' ? 'Promedio por categoría' : 'Promedio por día'

  function addExpense(input: Omit<Expense, 'id'>) {
    if (editing) {
      const id = editing.id
      setExpenses((current) =>
        current.map((expense) => (expense.id === id ? { ...input, id } : expense)),
      )
      setEditing(null)
    } else {
      setExpenses((current) => [...current, { ...input, id: crypto.randomUUID() }])
    }
  }

  function deleteExpense(id: string) {
    setExpenses((current) => current.filter((expense) => expense.id !== id))
    if (editing?.id === id) setEditing(null)
  }

  function exportJSON() {
    download(`gastos-${toISODate(new Date())}.json`, JSON.stringify(expenses, null, 2), 'application/json')
  }

  function exportCSV() {
    download(`gastos-${toISODate(new Date())}.csv`, toCSV(expenses), 'text/csv')
  }

  async function importJSON(file: File) {
    try {
      const imported = parseExpenses(await file.text())
      setExpenses(imported)
      setMessage(`Se importaron ${imported.length} gastos`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo leer el archivo')
    }
  }

  return (
    <main className="mx-auto grid max-w-3xl gap-6 px-4 py-10 text-neutral-900">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight">Gastos</h1>
        <div className="flex gap-2 text-xs">
          <button onClick={exportJSON} className="rounded-lg border border-neutral-200 px-3 py-1.5 hover:bg-neutral-50">
            Exportar JSON
          </button>
          <button onClick={exportCSV} className="rounded-lg border border-neutral-200 px-3 py-1.5 hover:bg-neutral-50">
            Exportar CSV
          </button>
          <button
            onClick={() => fileInput.current?.click()}
            className="rounded-lg border border-neutral-200 px-3 py-1.5 hover:bg-neutral-50"
          >
            Importar
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void importJSON(file)
              event.target.value = ''
            }}
          />
        </div>
      </header>

      {message && (
        <p className="rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-600">{message}</p>
      )}

      <ExpenseForm
        key={editing?.id ?? 'nuevo'}
        editing={editing}
        onSubmit={addExpense}
        onCancelEdit={() => setEditing(null)}
      />

      <section className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-lg border border-neutral-200 p-0.5 text-sm">
          {PERIODS.map((option) => (
            <button
              key={option.value}
              onClick={() => setPeriod(option.value)}
              className={`rounded-md px-3 py-1.5 ${
                period === option.value ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <button
            aria-label="Período anterior"
            onClick={() => setAnchor((current) => shift(period, current, -1))}
            className="rounded-md border border-neutral-200 px-2 py-1 hover:bg-neutral-50"
          >
            ‹
          </button>
          <span className="min-w-48 text-center text-neutral-600">{formatRange(period, anchor)}</span>
          <button
            aria-label="Período siguiente"
            onClick={() => setAnchor((current) => shift(period, current, 1))}
            className="rounded-md border border-neutral-200 px-2 py-1 hover:bg-neutral-50"
          >
            ›
          </button>
          <button
            onClick={() => setAnchor(new Date())}
            className="rounded-md border border-neutral-200 px-2 py-1 hover:bg-neutral-50"
          >
            Hoy
          </button>
        </div>
      </section>

      <Summary
        total={total}
        count={visible.length}
        average={average}
        averageLabel={averageLabel}
        chart={chart}
      />

      <ExpenseList expenses={visible} onEdit={setEditing} onDelete={deleteExpense} />
    </main>
  )
}

function buildChart(period: Period, anchor: Date, visible: Expense[]) {
  if (period === 'day') {
    const totals = new Map<string, number>()
    for (const expense of visible) {
      totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount)
    }
    return [...totals].map(([label, value]) => ({ label, total: value }))
  }

  const { from, to } = rangeFor(period, anchor)
  const start = parseISODate(from)
  const end = parseISODate(to)
  const days: { label: string; total: number }[] = []
  for (let date = start; date <= end; date = addDays(date, 1)) {
    const iso = toISODate(date)
    const total = visible
      .filter((expense) => expense.date === iso)
      .reduce((sum, expense) => sum + expense.amount, 0)
    const label =
      period === 'week'
        ? date.toLocaleDateString('es', { weekday: 'short' })
        : String(date.getDate())
    days.push({ label, total })
  }
  return days
}
