import { GraduationCap } from 'lucide-react'
import { about } from '../data/profile'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="About Me" intro={about.intro} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Education */}
          <Reveal>
            <h3 className="text-lg font-semibold text-ink">Educational Background</h3>
            <ul className="mt-6 space-y-6">
              {about.education.map((item) => (
                <li key={item.degree} className="flex gap-4 border-l-2 border-brass pl-5">
                  <GraduationCap className="mt-1 shrink-0 text-ink" size={22} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">{item.degree}</p>
                    <p className="mt-1 text-muted">
                      {item.school}, {item.country}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Editable text blocks */}
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {about.blocks.map((block, index) => (
              <Reveal key={block.id} delay={index * 80}>
                <h3 className="text-lg font-semibold text-ink">{block.title}</h3>
                {block.text ? (
                  <p className="mt-3 leading-relaxed text-muted">{block.text}</p>
                ) : (
                  <p className="mt-3 border border-dashed border-ink/20 p-4 text-sm leading-relaxed text-muted">
                    This section will be updated soon.
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
