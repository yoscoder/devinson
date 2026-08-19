import type { Period } from '../types'

export function toISODate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseISODate(value: string): Date {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function today(): string {
  return toISODate(new Date())
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** Lunes de la semana a la que pertenece la fecha. */
export function startOfWeek(date: Date): Date {
  const day = (date.getDay() + 6) % 7
  return addDays(date, -day)
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

/** Rango [desde, hasta] inclusivo, en formato YYYY-MM-DD. */
export function rangeFor(period: Period, anchor: Date): { from: string; to: string } {
  if (period === 'day') {
    const iso = toISODate(anchor)
    return { from: iso, to: iso }
  }
  if (period === 'week') {
    const start = startOfWeek(anchor)
    return { from: toISODate(start), to: toISODate(addDays(start, 6)) }
  }
  const start = startOfMonth(anchor)
  const end = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0)
  return { from: toISODate(start), to: toISODate(end) }
}

export function shift(period: Period, anchor: Date, direction: number): Date {
  if (period === 'day') return addDays(anchor, direction)
  if (period === 'week') return addDays(anchor, direction * 7)
  return new Date(anchor.getFullYear(), anchor.getMonth() + direction, 1)
}

export function formatRange(period: Period, anchor: Date): string {
  const { from, to } = rangeFor(period, anchor)
  if (period === 'day') {
    return parseISODate(from).toLocaleDateString('es', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }
  if (period === 'month') {
    return parseISODate(from).toLocaleDateString('es', { month: 'long', year: 'numeric' })
  }
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }
  return `${parseISODate(from).toLocaleDateString('es', opts)} – ${parseISODate(to).toLocaleDateString('es', { ...opts, year: 'numeric' })}`
}
