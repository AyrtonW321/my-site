import { Card } from '../../components/ui/Card'
import { Label } from '../../components/ui/Label'
import { experience } from '../../content/experience'
import { profile } from '../../content/profile'

export function NowCard() {
  const { label, title, previousRole } = profile.now
  const previous = experience.find((e) => e.id === previousRole)
  return (
    <Card className="flex flex-col justify-between gap-8">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-accent-soft px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-accent-text">
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        NOW
      </span>
      <div>
        <Label>{label}</Label>
        <h3 className="mt-2 text-xl leading-snug font-medium tracking-tight">{title}</h3>
        {previous && (
          <p className="mt-3 text-sm leading-relaxed text-text-2">
            Previously {previous.role} at {previous.company}.
          </p>
        )}
      </div>
    </Card>
  )
}
