import type { CSSProperties } from 'react'
import type { Project } from '../../content/types'
import { cn } from '../../lib/cn'

interface Props {
  project: Project
  /** Alternates the empty-state tint so a grid without images still has rhythm. */
  tone?: 'accent' | 'neutral'
  /** Nested inside a 20px-radius card with 17px inset: uses 10px radius to match concentric geometry. */
  nested?: boolean
  /** Shared element name when participating in a View Transition. */
  viewTransitionName?: string
  /** Set true for above-the-fold cover on detail pages. */
  eager?: boolean
}

/** 16:10 box; the image when there is one, otherwise a tinted block. */
export function ProjectMedia({
  project,
  tone = 'accent',
  nested = false,
  viewTransitionName,
  eager = false,
}: Props) {
  const style: CSSProperties | undefined = viewTransitionName ? { viewTransitionName } : undefined
  return (
    <div
      style={style}
      className={cn(
        'project-cover aspect-[16/10] w-full overflow-hidden',
        nested ? 'rounded-[10px]' : 'rounded-xl',
        tone === 'accent' ? 'bg-accent-soft' : 'bg-surface-2',
      )}
    >
      {project.thumbnail && (
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          width={1280}
          height={800}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="project-media-img size-full object-cover"
        />
      )}
    </div>
  )
}
