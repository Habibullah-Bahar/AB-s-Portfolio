import Reveal from './Reveal'

// Section title with a thin "dimension line" (like a measurement on a drawing).
export default function SectionHeading({ title, intro, dark = false }) {
  return (
    <Reveal className="max-w-2xl">
      <h2
        className={`text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      {/* dimension line: a line with a small tick at each end */}
      <div className="mt-6 flex items-center" aria-hidden="true">
        <span className="h-3 w-px bg-brass" />
        <span className="h-px w-16 bg-brass" />
        <span className="h-3 w-px bg-brass" />
      </div>

      {intro && (
        <p className={`mt-6 max-w-xl leading-relaxed ${dark ? 'text-mist' : 'text-muted'}`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
