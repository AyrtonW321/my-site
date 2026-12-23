import { fireEvent, render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { expect, it, vi } from 'vitest'
import type { Project } from '../../content/types'
import { FeaturedProjects } from './FeaturedProjects'
import { ProjectDetail } from './ProjectDetail'
import { ProjectFilters } from './ProjectFilters'
import { UpNextCard } from './UpNextCard'

const base: Project = {
  slug: 'demo',
  title: 'Demo Project',
  year: 2026,
  status: 'done',
  kind: 'web',
  summary: 'A demo summary.',
  tags: ['React'],
  links: {},
}

function renderWithRouter(element: React.ReactElement) {
  const router = createMemoryRouter([{ path: '/', element }], { initialEntries: ['/'] })
  return render(<RouterProvider router={router} />)
}

it('planned projects render as plain cards, not links', () => {
  render(<UpNextCard project={{ ...base, status: 'planned' }} />)
  expect(screen.getByRole('heading', { name: 'Demo Project' })).toBeInTheDocument()
  expect(screen.getByText('Planned')).toBeInTheDocument()
  expect(screen.queryByRole('link')).toBeNull()
})

it('shows link buttons only for links that exist', () => {
  renderWithRouter(
    <ProjectDetail project={{ ...base, links: { github: 'https://github.com/x/y' } }} />,
  )
  const github = screen.getByRole('link', { name: /GitHub/ })
  expect(github).toHaveAttribute('href', 'https://github.com/x/y')
  expect(github).toHaveAttribute('rel', 'noopener noreferrer')
  expect(screen.queryByRole('link', { name: /Live site/ })).toBeNull()
})

it('renders write-up sections and collaborators when provided', () => {
  renderWithRouter(
    <ProjectDetail
      project={{
        ...base,
        body: [{ heading: 'Why', paragraphs: ['Because.'] }],
        collaborators: ['Pat'],
      }}
    />,
  )
  expect(screen.getByRole('heading', { level: 2, name: 'Why' })).toBeInTheDocument()
  expect(screen.getByText('Because.')).toBeInTheDocument()
  expect(screen.getByText('Pat')).toBeInTheDocument()
})

it('omits optional sections when data is absent', () => {
  renderWithRouter(<ProjectDetail project={base} />)
  expect(screen.queryByText('With')).toBeNull()
  expect(screen.queryByRole('heading', { level: 2 })).toBeNull()
})

it('renders filter groups with aria-pressed and invokes callbacks', () => {
  const onStatus = vi.fn()
  const onType = vi.fn()
  render(
    <ProjectFilters
      filters={{ status: 'finished', type: 'all' }}
      totalCount={9}
      matchCount={5}
      onStatusChange={onStatus}
      onTypeChange={onType}
    />,
  )
  expect(screen.getByRole('button', { name: 'Finished' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: 'In progress' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  expect(screen.getByText('Showing 5 of 9 projects')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'AI tools' }))
  expect(onType).toHaveBeenCalledWith('ai-tools')
})

it('carousel opens with a card on each side and steps with previous/next buttons', () => {
  renderWithRouter(<FeaturedProjects />)
  expect(screen.getByText('Project 2 of 4')).toBeInTheDocument()
  const prev = screen.getByRole('button', { name: 'Previous project' })
  const next = screen.getByRole('button', { name: 'Next project' })
  expect(prev).not.toBeDisabled()
  expect(next).not.toBeDisabled()

  fireEvent.click(prev)
  expect(screen.getByText('Project 1 of 4')).toBeInTheDocument()
  expect(prev).toBeDisabled()

  for (let i = 0; i < 3; i++) fireEvent.click(next)
  expect(screen.getByText('Project 4 of 4')).toBeInTheDocument()
  expect(next).toBeDisabled()
})
