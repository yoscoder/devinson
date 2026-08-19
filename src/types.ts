export type Expense = {
  id: string
  /** Fecha local en formato YYYY-MM-DD */
  date: string
  amount: number
  category: string
  note: string
}

export type Period = 'day' | 'week' | 'month'

export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Hogar',
  'Salud',
  'Ocio',
  'Educación',
  'Otros',
] as const
