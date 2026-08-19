const formatter = new Intl.NumberFormat('es', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function money(amount: number): string {
  return `$${formatter.format(amount)}`
}
