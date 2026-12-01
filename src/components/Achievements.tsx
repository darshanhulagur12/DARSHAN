import { achievements, personal } from '../data/portfolio'

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 px-6 max-w-6xl mx-auto"
      aria-labelledby="achieve-heading"
    >
      {/* Section label */}
      <div className="flex items-center gap-4 mb-16">
        <span
          className="text-[11px] font-medium tracking-[0.2em] uppercase"
          style={{ color: '#D98236' }}
        >
          Activity
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          aria-hidden="true"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Achievements */}
        <div>
          <h2
            id="achieve-heading"
            className="font-serif text-[2rem] leading-tight mb-10"
            style={{ color: '#FFFFFF' }}
          >
            Achievements &amp;
            <br />
            <span className="italic">activities.</span>
          </h2>

          <ul className="flex flex-col gap-5" aria-label="Achievements and activities">
            {achievements.map((item, i) => (
              <li key={i} className="flex gap-4 group">
                <span
                  className="mt-1.5 w-1 h-1 flex-shrink-0 rounded-full transition-colors duration-200 group-hover:bg-[#D98236]"
                  style={{ background: 'rgba(255,255,255,0.2)' }}
                  aria-hidden="true"
                />
                <p className="text-[14px] leading-relaxed" style={{ color: '#D0D0D0' }}>
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* GitHub — left border on md+ */}
        <div
          className="pt-10 md:pt-0 md:pl-16 border-t md:border-t-0 md:border-l"
          style={{ borderColor: 'rgba(255,255,255,0.1)' }}
        >
          <h3
            className="font-serif text-[2rem] leading-tight mb-10"
            style={{ color: '#FFFFFF' }}
          >
            GitHub
          </h3>

          <div className="mb-6">
            <p
              className="text-[10px] font-medium tracking-[0.2em] uppercase mb-2"
              style={{ color: '#D98236' }}
            >
              Handle
            </p>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] link-underline font-mono transition-colors"
              style={{ color: '#D98236' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F6BD83' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#D98236' }}
              aria-label="GitHub profile"
            >
              @{personal.githubHandle}
            </a>
          </div>

          <p
            className="text-[13px] leading-relaxed mb-8"
            style={{ color: '#B8B8B8' }}
          >
            Project repositories and contribution history are available on GitHub.
            Live contribution data is not embedded here to avoid fabricated charts.
          </p>

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium transition-colors duration-200"
            style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#FFFFFF' }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = '#D98236'
              el.style.borderColor = '#D98236'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = 'transparent'
              el.style.borderColor = 'rgba(255,255,255,0.3)'
            }}
            aria-label="Visit GitHub profile"
          >
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </section>
  )
}
