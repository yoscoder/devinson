import type { Expense } from '../types'

function escape(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value
}

export function toCSV(expenses: Expense[]): string {
  const rows = expenses.map((e) =>
    [e.date, String(e.amount), escape(e.category), escape(e.note)].join(','),
  )
  return ['fecha,monto,categoria,nota', ...rows].join('\n')
}

export function download(filename: string, content: string, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
