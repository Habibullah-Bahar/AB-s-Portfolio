import { useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// Full-screen image viewer.
// slides = list of images, index = which one is showing.
export default function ProjectLightbox({ slides, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const slide = slides[index]
  const hasMany = slides.length > 1

  const goNext = () => onChange((index + 1) % slides.length)
  const goPrev = () => onChange((index - 1 + slides.length) % slides.length)

  // Keyboard: Escape closes, arrows change image
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && hasMany) goNext()
      if (e.key === 'ArrowLeft' && hasMany) goPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Lock page scrolling and move focus into the dialog; restore focus on close
  useEffect(() => {
    const previouslyFocused = document.activeElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = oldOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${slide.title} image viewer`}
      className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
        <p className="text-sm text-mist">
          {index + 1} / {slides.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="grid h-11 w-11 place-items-center transition-colors hover:text-brass"
        >
          <X size={26} />
        </button>
      </div>

      {/* Image */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full object-contain"
        />

        {hasMany && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              aria-label="Previous image"
              className="absolute left-1 grid h-12 w-12 place-items-center bg-ink/70 text-white transition-colors hover:text-brass sm:left-5"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              aria-label="Next image"
              className="absolute right-1 grid h-12 w-12 place-items-center bg-ink/70 text-white transition-colors hover:text-brass sm:right-5"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}
      </div>

      {/* Caption */}
      <div className="px-5 py-5 text-center text-white sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-lg font-medium">{slide.title}</p>
        <p className="mt-1 text-sm text-brass">{slide.categoryLabel}</p>
      </div>
    </div>
  )
}
