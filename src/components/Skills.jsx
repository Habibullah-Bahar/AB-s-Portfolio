import { skillGroups } from '../data/skills'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Skills() {
  return (
    <section id="skills" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          title="Professional Skills"
          intro="The areas of design and drawing Abdullah works in."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 80}>
              <div className="h-full border border-white/10 p-8">
                <div className="flex items-center gap-4">
                  <Icon name={group.icon} size={28} strokeWidth={1.25} className="text-brass" />
                  <h3 className="text-xl font-medium text-white">{group.title}</h3>
                </div>
                <p className="mt-4 text-mist">{group.description}</p>

                {group.items.length > 0 ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="border border-white/20 px-3 py-1.5 text-sm text-white">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 border border-dashed border-white/20 p-3 text-sm text-mist">
                    Skills will be listed here soon.
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
