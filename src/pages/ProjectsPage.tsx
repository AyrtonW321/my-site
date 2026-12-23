import { useSearchParams } from 'react-router'
import { Card } from '../components/ui/Card'
import { Container } from '../components/ui/Container'
import { PageHeader } from '../components/ui/PageHeader'
import { buttonClass } from '../components/ui/buttonStyles'
import { profile } from '../content/profile'
import { ProjectFilters } from '../features/projects/ProjectFilters'
import { ProjectGrid } from '../features/projects/ProjectGrid'
import { UpNextCard } from '../features/projects/UpNextCard'
import { usePageMeta } from '../hooks/usePageMeta'
import {
  filterProjects,
  getListed,
  getPlanned,
  parseProjectFilters,
  serializeProjectFilters,
  type StatusFilter,
  type TypeFilter,
} from '../lib/projects'

export default function ProjectsPage() {
  usePageMeta(
    `Projects — ${profile.first} ${profile.last}`,
    `Projects by ${profile.first} ${profile.last}.`,
  )
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = parseProjectFilters(searchParams)
  const listed = getListed()
  const visible = filterProjects(listed, filters)
  const planned = getPlanned()

  const updateFilters = (next: { status: StatusFilter; type: TypeFilter }) => {
    setSearchParams(serializeProjectFilters(next), {
      replace: true,
      preventScrollReset: true,
    })
  }

  return (
    <Container className="pt-24 pb-8 md:pt-36">
      <PageHeader label="Projects" title={profile.sections.projects} />

      <div className="mt-8 md:mt-10">
        <ProjectFilters
          filters={filters}
          totalCount={listed.length}
          matchCount={visible.length}
          onStatusChange={(status) => updateFilters({ ...filters, status })}
          onTypeChange={(type) => updateFilters({ ...filters, type })}
        />
      </div>

      <div className="mt-8">
        {visible.length > 0 ? (
          <ProjectGrid projects={visible} headingLevel={2} />
        ) : (
          <Card className="flex flex-col items-start gap-4 p-8">
            <p className="text-base text-text-2">No projects match those filters.</p>
            <button
              type="button"
              onClick={() => updateFilters({ status: 'all', type: 'all' })}
              className={buttonClass('outline')}
            >
              Clear filters
            </button>
          </Card>
        )}
      </div>

      {planned.length > 0 && (
        <section aria-labelledby="up-next" className="mt-16 md:mt-24">
          <h2 id="up-next" className="text-2xl font-semibold tracking-tight">
            Up next
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {planned.map((project) => (
              <li key={project.slug}>
                <UpNextCard project={project} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </Container>
  )
}
