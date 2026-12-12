import { Phone, MessageCircle, Mail } from 'lucide-react'
import { contact } from '../data/profile'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import FacebookIcon from './FacebookIcon'

// Keep only digits (needed for tel: and wa.me links)
const digits = (value) => value.replace(/\D/g, '')

export default function Contact() {
  const whatsappLink = contact.whatsapp
    ? `https://wa.me/${digits(contact.whatsapp)}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : ''

  // Each card: link is '' when the detail has not been added yet
  const cards = [
    {
      id: 'phone',
      label: 'Phone',
      Icon: Phone,
      value: contact.phone,
      link: contact.phone ? `tel:+${digits(contact.phone)}` : '',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      Icon: MessageCircle,
      value: contact.whatsapp,
      link: whatsappLink,
    },
    {
      id: 'email',
      label: 'Email',
      Icon: Mail,
      value: contact.email,
      link: contact.email ? `mailto:${contact.email}` : '',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      Icon: FacebookIcon,
      value: contact.facebook ? 'Visit profile' : '',
      link: contact.facebook,
    },
  ]

  return (
    <section id="contact" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Let's Work Together"
          intro="Have a project in mind? Let's discuss how I can help bring your ideas to life."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ id, label, Icon, value, link }, index) => {
            const inner = (
              <>
                <Icon size={28} strokeWidth={1.25} className="text-ink" />
                <p className="mt-6 text-sm text-muted">{label}</p>
                <p className="mt-1 break-words font-medium text-ink">
                  {value || 'Not added yet'}
                </p>
              </>
            )

            return (
              <Reveal key={id} delay={index * 80}>
                {link ? (
                  <a
                    href={link}
                    target={id === 'facebook' || id === 'whatsapp' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="block h-full border border-ink/15 bg-white p-7 transition-colors duration-300 hover:border-brass"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="h-full border border-dashed border-ink/20 bg-white/60 p-7 opacity-80">
                    {inner}
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>

        {/* WhatsApp button */}
        <Reveal className="mt-10">
          {whatsappLink ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-ink px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-slate"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-3 bg-ink/40 px-8 py-4 text-sm font-semibold text-white"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Chat on WhatsApp (number coming soon)
            </span>
          )}
        </Reveal>
      </div>
    </section>
  )
}
