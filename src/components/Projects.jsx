import { useMemo, useState } from 'react'
import { Layers } from 'lucide-react'
import { categories, projects } from '../data/projects'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import ProjectLightbox from './ProjectLightbox'

// Find the nice label of a category (for example '2d' -> '2D Floor Plans')
const labelOf = (id) => categories.find((c) => c.id === id)?.label || ''

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [openIndex, setOpenIndex] = useState(null) // null = lightbox closed

  // Projects that match the selected category
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)

  // Flat list of every image of the visible projects (used by the lightbox)
  const slides = useMemo(
    () =>
      visible.flatMap((project) =>
        project.images.map((image) => ({
          src: image.src,
          alt: image.alt || project.title,
          title: project.title,
          categoryLabel: labelOf(project.category),
          projectId: project.id,
        })),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter],
  )

  const openProject = (projectId) => {
    setOpenIndex(slides.findIndex((s) => s.projectId === projectId))
  }

  const countOf = (id) =>
    id === 'all' ? projects.length : projects.filter((p) => p.category === id).length

  return (
    <section id="projects" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Selected Projects"
          intro="2D and 3D floor plans and residential planning work."
        />

        {/* Category filter */}
        <Reveal className="mt-12">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const selected = filter === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(category.id)}
                  aria-pressed={selected}
                  className={`border px-5 py-3 text-sm font-medium transition-colors ${
                    selected
                      ? 'border-ink bg-ink text-white'
                      : 'border-ink/20 text-ink hover:border-ink'
                  }`}
                >
                  {category.label}
                  <span className={`ml-2 ${selected ? 'text-brass' : 'text-muted'}`}>
                    {countOf(category.id)}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid or empty state */}
        {visible.length > 0 ? (
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                categoryLabel={labelOf(project.category)}
                onOpen={() => openProject(project.id)}
              />
            ))}
          </div>
        ) : (
          <Reveal className="mt-12">
            <div className="relative overflow-hidden border border-dashed border-ink/25 bg-white px-6 py-20 text-center sm:py-28">
              {/* faint grid like drafting paper */}
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #101c2c0d 1px, transparent 1px), linear-gradient(to bottom, #101c2c0d 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
                aria-hidden="true"
              />
              <div className="relative">
                <Layers className="mx-auto text-brass" size={44} strokeWidth={1.25} aria-hidden="true" />
                <h3 className="mt-6 text-2xl font-light text-ink">
                  {projects.length === 0 ? 'Projects are coming soon' : 'No projects in this category yet'}
                </h3>
                <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
                  {projects.length === 0
                    ? '2D floor plans, 3D floor plans and residential projects will be added here.'
                    : 'Choose another category to see available work.'}
                </p>
                <a
                  href="#contact"
                  className="mt-8 inline-block bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate"
                >
                  Ask about a project
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {openIndex !== null && slides[openIndex] && (
        <ProjectLightbox
          slides={slides}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  )
}
