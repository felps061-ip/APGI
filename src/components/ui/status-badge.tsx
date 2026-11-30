import type { Status } from '../../data/apgi'

export function StatusBadge({ value }: { value: Status }) {
  return <span className={`status status-${value.kind}`}>{value.label}</span>
}
