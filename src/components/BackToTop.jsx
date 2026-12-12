import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// Floating button that appears after scrolling down
export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center bg-brass text-ink shadow-lg transition-all duration-300 hover:bg-white ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={22} aria-hidden="true" />
    </a>
  )
}
