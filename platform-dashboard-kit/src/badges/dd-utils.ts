export function formatDdValue(value: string | null | undefined): string {
  if (!value) return "Not set"
  return value.replace(/_/g, " ").replace(/\b\w/g, (character) => character.toUpperCase())
}
