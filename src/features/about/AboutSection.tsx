import { Section } from '../../components/ui/Section'
import { profile } from '../../content/profile'
import { NowCard } from './NowCard'
import { OffTheClockCard } from './OffTheClockCard'
import { ToolboxCard } from './ToolboxCard'

export function AboutSection() {
  const { from, to } = profile.basedIn
  return (
    <Section id="about" index="02" label="About" title={profile.sections.about}>
      <p className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-text-3 uppercase">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span>Based in {from}</span>
        <span aria-hidden="true" className="text-text-decor">
          /
        </span>
        <span>{to}</span>
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <NowCard />
        <ToolboxCard />
        <OffTheClockCard />
      </div>
    </Section>
  )
}
