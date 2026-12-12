import { services } from '../data/services'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Services() {
  return (
    <section id="services" className="bg-slate py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          title="What I Do"
          intro="Floor plan and layout services for homes and residential buildings."
        />

        <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 90} className="bg-slate">
              <article className="group relative h-full p-8 transition-colors duration-300 hover:bg-ink">
                {/* accent line that grows on hover */}
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brass transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <Icon name={service.icon} size={34} strokeWidth={1.25} className="text-brass" />
                <h3 className="mt-8 text-xl font-medium text-white">{service.title}</h3>
                <p className="mt-4 leading-relaxed text-mist">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
