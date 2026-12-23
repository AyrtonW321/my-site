import { Label } from '../../components/ui/Label'
import { cn } from '../../lib/cn'
import {
  STATUS_FILTER_OPTIONS,
  TYPE_FILTER_OPTIONS,
  type ProjectFilters as FilterState,
  type StatusFilter,
  type TypeFilter,
} from '../../lib/projects'

interface Props {
  filters: FilterState
  totalCount: number
  matchCount: number
  onStatusChange: (status: StatusFilter) => void
  onTypeChange: (type: TypeFilter) => void
}

const pill = (active: boolean) =>
  cn(
    'inline-flex min-h-11 items-center rounded-full border px-3.5 font-mono text-[11px] tracking-[0.06em] transition-colors md:min-h-9',
    active
      ? 'border-text bg-text text-bg'
      : 'bg-surface text-text-2 hover:border-accent hover:text-text',
  )

export function ProjectFilters({
  filters,
  totalCount,
  matchCount,
  onStatusChange,
  onTypeChange,
}: Props) {
  const isFiltered = filters.status !== 'all' || filters.type !== 'all'
  const countText = isFiltered
    ? `Showing ${matchCount} of ${totalCount} ${totalCount === 1 ? 'project' : 'projects'}`
    : `${totalCount} ${totalCount === 1 ? 'project' : 'projects'}`

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:gap-8">
        <fieldset>
          <legend>
            <Label>Status</Label>
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {STATUS_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={filters.status === opt.value}
                onClick={() => onStatusChange(opt.value)}
                className={pill(filters.status === opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <Label>Type</Label>
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TYPE_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={filters.type === opt.value}
                onClick={() => onTypeChange(opt.value)}
                className={pill(filters.type === opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" aria-atomic="true" className="font-mono text-xs text-text-3">
        {countText}
      </p>
    </div>
  )
}
