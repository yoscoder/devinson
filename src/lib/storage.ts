import type { Expense } from '../types'

const KEY = 'gastos:v1'

function isExpense(value: unknown): value is Expense {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return (
    typeof record.id === 'string' &&
    typeof record.date === 'string' &&
    typeof record.amount === 'number' &&
    Number.isFinite(record.amount) &&
    typeof record.category === 'string' &&
    typeof record.note === 'string'
  )
}

export function parseExpenses(raw: string): Expense[] {
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) throw new Error('El archivo no contiene una lista de gastos')
  const expenses = parsed.filter(isExpense)
  if (expenses.length !== parsed.length) throw new Error('Algunos registros tienen un formato inválido')
  return expenses
}

export function loadExpenses(): Expense[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) return []
  try {
    return parseExpenses(raw)
  } catch {
    return []
  }
}

export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(KEY, JSON.stringify(expenses))
}
