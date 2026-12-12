import { profile } from '../data/profile'

// Thin floor-plan drawing that "draws itself" once when the page loads.
// pathLength="1" lets the CSS animation (.draw) work on every line.
function FloorPlanDrawing() {
  return (
    <svg
      viewBox="0 0 600 480"
      fill="none"
      stroke="#C9A46A"
      strokeWidth="1.5"
      strokeOpacity="0.35"
      className="absolute right-0 top-20 hidden h-auto w-[760px] max-w-none lg:block"
      aria-hidden="true"
    >
      {/* outer walls */}
      <path className="draw" pathLength="1" d="M40 40H560V440H40Z" />
      {/* inner walls */}
      <path className="draw" pathLength="1" style={{ animationDelay: '0.4s' }} d="M260 40V250H40" />
      <path className="draw" pathLength="1" style={{ animationDelay: '0.7s' }} d="M260 330V440" />
      <path className="draw" pathLength="1" style={{ animationDelay: '1s' }} d="M260 330H420V440" />
      <path className="draw" pathLength="1" style={{ animationDelay: '1.2s' }} d="M420 330V200H560" />
      {/* door swings */}
      <path className="draw" pathLength="1" style={{ animationDelay: '1.6s' }} d="M260 250A50 50 0 0 1 260 300" />
      <path className="draw" pathLength="1" style={{ animationDelay: '1.8s' }} d="M150 250A40 40 0 0 0 110 290" />
      {/* dimension line along the top */}
      <path className="draw" pathLength="1" style={{ animationDelay: '2s' }} d="M40 14H560M40 6V22M560 6V22" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="grid-paper relative overflow-hidden bg-ink pt-[72px] text-white"
    >
      <FloorPlanDrawing />

      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
        {/* Text */}
        <div className="order-2 lg:order-1">
          <p className="text-sm text-brass sm:text-base">{profile.title}</p>

          <h1 className="mt-5 text-[2.6rem] font-light leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            Designing Spaces.
            <br />
            Visualizing Possibilities.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
            {profile.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center bg-brass px-7 py-4 text-sm font-semibold text-ink transition-colors hover:bg-white"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-brass hover:text-brass"
            >
              Let&apos;s Discuss Your Project
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="order-1 mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:order-2 lg:max-w-none">
          <div className="relative">
            {/* offset outline behind the photo */}
            <div
              className="absolute -bottom-4 -right-4 h-full w-full border border-brass/60"
              aria-hidden="true"
            />
            <img
              src={profile.photo}
              srcSet={`${profile.photoSmall} 480w, ${profile.photo} 720w`}
              sizes="(min-width: 1024px) 420px, 340px"
              width="720"
              height="871"
              alt={profile.photoAlt}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
