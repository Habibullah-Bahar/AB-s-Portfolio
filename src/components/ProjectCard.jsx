import { ArrowUpRight } from 'lucide-react'

// One project in the grid. Clicking it opens the lightbox.
export default function ProjectCard({ project, categoryLabel, onOpen }) {
  const cover = project.images[0]

  return (
    <article className="group">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${project.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-slate text-left"
      >
        {cover && (
          <img
            src={cover.src}
            alt={cover.alt || project.title}
            loading="lazy"
            width="800"
            height="600"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-ink/80 text-brass opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <ArrowUpRight size={20} aria-hidden="true" />
        </span>
      </button>

      <div className="mt-5">
        <p className="text-sm font-medium text-muted">{categoryLabel}</p>
        <h3 className="mt-1 text-xl font-medium text-ink">{project.title}</h3>
        {project.description && (
          <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
        )}
      </div>
    </article>
  )
}
