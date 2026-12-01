import { useState } from 'react'
import { ArrowDown, Download } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons'
import { personal } from '../data/portfolio'
import GradientWave from './GradientWave'

// ─── Portrait component ───────────────────────────────────────────────────────
// Shows profile.jpg; falls back to a monogram placeholder if the file is absent.
function Portrait() {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className="relative"
      style={{
        width: '100%',
        maxWidth: '320px',
        // On desktop the photo is taller than wide — classic editorial portrait ratio
        aspectRatio: '3 / 4',
      }}
    >
      {/* ── Thin orange corner accent (top-right) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10px',
          right: '-10px',
          width: '48px',
          height: '48px',
          borderTop: '2px solid #D98236',
          borderRight: '2px solid #D98236',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* ── Thin orange corner accent (bottom-left) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-10px',
          left: '-10px',
          width: '48px',
          height: '48px',
          borderBottom: '2px solid #D98236',
          borderLeft: '2px solid #D98236',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* ── Portrait frame ── */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          // Subtle dark border — not glowing, just structural
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {imgError ? (
          /* ── Placeholder: shown when profile.jpg is not yet present ── */
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(160deg, #1E2026 0%, #252830 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            {/* DH monogram */}
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: '4rem',
                color: 'rgba(217,130,54,0.4)',
                lineHeight: 1,
                letterSpacing: '0.05em',
              }}
            >
              DH
            </span>
            {/* Instruction note */}
            <p
              style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.3)',
                textAlign: 'center',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '0 24px',
                lineHeight: 1.6,
              }}
            >
              Add photo to<br />
              <code style={{ color: 'rgba(217,130,54,0.6)', fontFamily: 'monospace' }}>
                public/images/profile.jpg
              </code>
            </p>
          </div>
        ) : (
          /* ── Actual photo ── */
          <img
            src="/images/profile.jpg"
            alt="Darshan Hulagur — profile photograph"
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              // Show from just above forehead to mid-torso — face always visible
              objectPosition: 'center 15%',
              display: 'block',
              // No filter — preserve original photograph exactly
              filter: 'none',
            }}
          />
        )}
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-16 overflow-hidden"
      aria-label="Introduction"
    >
      {/* ── Animated orange wave background ─────────────────────────────────── */}
      <GradientWave />

      {/* ── Bottom fade: orange wave → dark page body ───────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '140px',
          background: 'linear-gradient(to bottom, transparent, #17191D)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* ── Hero content — above canvas ─────────────────────────────────────── */}
      <div
        className="relative px-6 max-w-6xl mx-auto w-full"
        style={{ zIndex: 2 }}
      >
        <div
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 mt-8 md:mt-14"
        >
          {/* ── Left: identity block ──────────────────────────────────────── */}
          <div className="flex-1" style={{ maxWidth: '600px' }}>

            {/* Eyebrow */}
            <p
              className="text-[11px] font-medium tracking-[0.2em] uppercase mb-6 fade-up fade-up-delay-1"
              style={{ color: '#D98236' }}
            >
              {personal.title}
            </p>

            {/* Name */}
            <h1
              className="font-serif leading-[0.92] tracking-tight mb-8 fade-up fade-up-delay-2"
              style={{
                color: '#FFFFFF',
                fontSize: 'clamp(3rem, 8vw, 6rem)',
              }}
            >
              {personal.firstName}
              <br />
              <span className="italic">{personal.lastName}</span>
            </h1>

            {/* Location */}
            <p
              className="text-[13px] tracking-wide mb-10 fade-up fade-up-delay-3"
              style={{ color: '#D0D0D0' }}
            >
              {personal.location}
            </p>

            {/* Orange divider */}
            <div
              className="w-12 h-px mb-10 fade-up fade-up-delay-3"
              style={{ background: '#D98236' }}
            />

            {/* Headline */}
            <p
              className="font-light leading-relaxed mb-6 fade-up fade-up-delay-4"
              style={{
                color: '#F5F5F5',
                fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
                maxWidth: '520px',
              }}
            >
              {personal.heroHeadline}
            </p>

            {/* Subtext */}
            <p
              className="text-[14px] leading-loose mb-12 fade-up fade-up-delay-5"
              style={{ color: '#D0D0D0', maxWidth: '480px' }}
            >
              {personal.heroSubtext}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 fade-up fade-up-delay-5">
              <button
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-medium tracking-wide transition-colors duration-200"
                style={{ background: '#D98236', color: '#FFFFFF' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#FFFFFF'
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#17191D'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#D98236'
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#FFFFFF'
                }}
                aria-label="Scroll to projects"
              >
                Explore My Work
                <ArrowDown size={14} />
              </button>

              <a
                href={personal.resumeUrl}
                download="Darshan_Hulagur_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-medium tracking-wide transition-colors duration-200"
                style={{
                  border: '1px solid rgba(255,255,255,0.5)',
                  color: '#FFFFFF',
                  background: 'transparent',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.background = '#FFFFFF'
                  el.style.color = '#17191D'
                  el.style.borderColor = '#FFFFFF'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.background = 'transparent'
                  el.style.color = '#FFFFFF'
                  el.style.borderColor = 'rgba(255,255,255,0.5)'
                }}
                aria-label="Download resume PDF"
              >
                Download Resume
                <Download size={14} />
              </a>
            </div>
          </div>

          {/* ── Right: portrait + status card + social ────────────────────── */}
          <aside
            className="flex flex-col items-center lg:items-end gap-6 lg:pt-2 fade-up fade-up-delay-3"
            aria-label="Profile portrait and status"
          >
            {/* Portrait — visible on all screen sizes */}
            <Portrait />

            {/* Availability + social — sits under the photo */}
            <div className="flex flex-row lg:flex-col items-center lg:items-end gap-5 w-full lg:w-auto justify-between lg:justify-start">

              {/* Availability badge */}
              <div
                className="flex items-center gap-2 text-[12px] tracking-wide"
                style={{ color: '#D0D0D0' }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block flex-shrink-0"
                  style={{ background: '#D98236' }}
                  aria-hidden="true"
                />
                Available for opportunities
              </div>

              {/* Social links */}
              <div className="flex gap-4">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors"
                  style={{ color: '#B8B8B8' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#B8B8B8'
                  }}
                  aria-label="GitHub profile"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors"
                  style={{ color: '#B8B8B8' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#B8B8B8'
                  }}
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </div>

            {/* Compact info card — anchored beneath photo on desktop */}
            <div
              className="w-full lg:w-[320px]"
              style={{
                border: '1px solid rgba(217,130,54,0.3)',
                background: 'rgba(23,25,29,0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                padding: '20px 24px',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="text-[10px] font-medium tracking-[0.2em] uppercase mb-2"
                    style={{ color: '#D98236' }}
                  >
                    Currently
                  </p>
                  <p
                    className="text-[12px] leading-relaxed"
                    style={{ color: '#F5F5F5' }}
                  >
                    B.E. CSE · PES Institute of Technology<br />
                    and Management, Shimoga
                  </p>
                </div>
                <div
                  style={{
                    borderLeft: '1px solid rgba(217,130,54,0.25)',
                    paddingLeft: '16px',
                    flexShrink: 0,
                  }}
                >
                  <p
                    className="text-[10px] font-medium tracking-[0.2em] uppercase mb-2"
                    style={{ color: '#D98236' }}
                  >
                    Focus
                  </p>
                  <div className="flex flex-col gap-1">
                    {['AI', 'ML', 'SWE'].map(tag => (
                      <span
                        key={tag}
                        className="text-[11px]"
                        style={{ color: '#D0D0D0' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────────────────────── */}
      <div
        className="hidden md:flex items-center gap-3 mt-10 px-6 max-w-6xl mx-auto w-full relative"
        style={{ zIndex: 2, color: '#B8B8B8' }}
      >
        <div
          className="w-px h-10"
          style={{ background: '#D98236' }}
          aria-hidden="true"
        />
        <span className="text-[11px] tracking-[0.2em] uppercase">Scroll</span>
      </div>
    </section>
  )
}
