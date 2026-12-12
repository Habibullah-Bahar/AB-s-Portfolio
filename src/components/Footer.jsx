import { ArrowUp } from 'lucide-react'
import { navLinks } from '../data/navigation'
import { profile, socials } from '../data/profile'
import FacebookIcon from './FacebookIcon'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        {/* Identity */}
        <div>
          <p className="text-lg font-semibold tracking-[0.3em]">{profile.name.toUpperCase()}</p>
          <p className="mt-4 max-w-sm leading-relaxed text-mist">{profile.title}</p>
        </div>

        {/* Quick navigation */}
        <nav aria-label="Footer navigation">
          <p className="font-semibold">Quick links</p>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-mist transition-colors hover:text-brass">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social */}
        <div>
          <p className="font-semibold">Follow</p>
          <div className="mt-4">
            {socials.facebook ? (
              <a
                href={socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center border border-white/20 transition-colors hover:border-brass hover:text-brass"
              >
                <FacebookIcon size={20} />
              </a>
            ) : (
              <p className="text-sm text-mist">Social links will be added soon.</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
          <p className="text-sm text-mist">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-brass"
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
