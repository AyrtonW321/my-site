import { Card } from '../../components/ui/Card'
import { Label } from '../../components/ui/Label'
import { profile } from '../../content/profile'

function ShuttlecockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shuttlecock size-4 shrink-0 text-accent-text"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Feathers */}
      <path d="M9.5 14.5 5 5.5l4.2 2.4L12 3.5l2.8 4.4L19 5.5l-4.5 9" />
      <path d="M9.5 14.5h5" />
      {/* Cork base */}
      <path d="M9.8 14.5v1.6a2.2 2.2 0 0 0 4.4 0v-1.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function OffTheClockCard() {
  return (
    <Card>
      <Label>Off the clock</Label>
      <ul className="mt-5 space-y-2.5">
        {profile.offTheClock.map(({ activity, cadence }) => {
          const isBadminton = activity.toLowerCase() === 'badminton'
          return (
            <li
              key={activity}
              className={
                isBadminton
                  ? 'group/shuttle flex items-baseline justify-between gap-4'
                  : 'flex items-baseline justify-between gap-4'
              }
            >
              <span className="inline-flex items-center gap-2 text-base font-medium">
                {activity}
                {isBadminton && <ShuttlecockIcon />}
              </span>
              <span className="font-mono text-[11px] text-text-3">{cadence}</span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
