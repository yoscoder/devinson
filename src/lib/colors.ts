export const PALETTE = [
  '#a855f7',
  '#22d3ee',
  '#f472b6',
  '#34d399',
  '#facc15',
  '#fb7185',
  '#60a5fa',
]

export function colorFor(key: string): string {
  let hash = 0
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) % 997
  return PALETTE[hash % PALETTE.length]
}
