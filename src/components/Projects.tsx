import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './icons/SocialIcons'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section
      id="work"
      className="py-24 px-6 max-w-6xl mx-auto"
      aria-labelledby="work-heading"
    >
      {/* Section label */}
      <div className="flex items-center gap-4 mb-16">
        <span
          className="text-[11px] font-medium tracking-[0.2em] uppercase"
          style={{ color: '#D98236' }}
        >
          Selected Work
        </span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} aria-hidden="true" />
      </div>

      <h2
        id="work-heading"
        className="font-serif text-[2.25rem] md:text-[2.75rem] leading-tight mb-16"
        style={{ color: '#FFFFFF' }}
      >
        Projects &amp;
        <br />
        <span className="italic">case studies.</span>
      </h2>

      {/* Project list */}
      <div className="flex flex-col" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {projects.map((project) => (
          <article
            key={project.id}
            className="py-14 grid md:grid-cols-[160px_1fr] gap-10"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
            aria-labelledby={`proj-${project.id}-title`}
          >
            {/* Number */}
            <div className="flex flex-col gap-3">
              <span
                className="font-serif text-[3rem] leading-none select-none"
                style={{ color: 'rgba(255,255,255,0.08)' }}
                aria-hidden="true"
              >
                {project.number}
              </span>
            </div>

            {/* Content */}
            <div>
              {/* Title row */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <h3
                  id={`proj-${project.id}-title`}
                  className="font-serif text-[1.75rem] md:text-[2rem] leading-tight"
                  style={{ color: '#FFFFFF' }}
                >
                  {project.name}
                </h3>
                <div className="flex gap-3 mt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] transition-colors px-3 py-1.5"
                    style={{ color: '#B8B8B8', border: '1px solid rgba(255,255,255,0.15)' }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLAnchorElement
                      el.style.color = '#FFFFFF'
                      el.style.borderColor = 'rgba(255,255,255,0.4)'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLAnchorElement
                      el.style.color = '#B8B8B8'
                      el.style.borderColor = 'rgba(255,255,255,0.15)'
                    }}
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <GithubIcon size={13} />
                    GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] transition-colors px-3 py-1.5"
                      style={{ color: '#D98236', border: '1px solid rgba(217,130,54,0.5)' }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLAnchorElement
                        el.style.color = '#FFFFFF'
                        el.style.borderColor = '#D98236'
                        el.style.background = '#D98236'
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLAnchorElement
                        el.style.color = '#D98236'
                        el.style.borderColor = 'rgba(217,130,54,0.5)'
                        el.style.background = 'transparent'
                      }}
                      aria-label={`View ${project.name} live demo`}
                    >
                      <ExternalLink size={13} />
                      Live
                    </a>
                  )}
                </div>
              </div>

              {/* Tagline */}
              <p
                className="text-[15px] mb-8 leading-relaxed max-w-2xl"
                style={{ color: '#B8B8B8' }}
              >
                {project.tagline}
              </p>

              {/* Case study grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <p
                    className="text-[10px] font-medium tracking-[0.2em] uppercase mb-3"
                    style={{ color: '#D98236' }}
                  >
                    Problem
                  </p>
                  <p className="text-[14px] leading-relaxed" style={{ color: '#D0D0D0' }}>
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p
                    className="text-[10px] font-medium tracking-[0.2em] uppercase mb-3"
                    style={{ color: '#D98236' }}
                  >
                    Approach
                  </p>
                  <p className="text-[14px] leading-relaxed" style={{ color: '#D0D0D0' }}>
                    {project.approach}
                  </p>
                </div>
              </div>

              {/* Stack + contribution */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p
                    className="text-[10px] font-medium tracking-[0.2em] uppercase mb-3"
                    style={{ color: '#B8B8B8' }}
                  >
                    Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <span
                        key={tech}
                        className="text-[12px] px-2.5 py-1"
                        style={{
                          border: '1px solid rgba(255,255,255,0.15)',
                          color: '#D0D0D0',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p
                    className="text-[10px] font-medium tracking-[0.2em] uppercase mb-3"
                    style={{ color: '#B8B8B8' }}
                  >
                    My Contribution
                  </p>
                  <p className="text-[13px] leading-relaxed" style={{ color: '#B8B8B8' }}>
                    {project.contribution}
                  </p>
                </div>
              </div>

              {/* Screenshot */}
              {project.screenshot ? (
                <div
                  className="mt-8 overflow-hidden"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <img
                    src={project.screenshot}
                    alt={`${project.name} screenshot`}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div
                  className="mt-8 h-48 flex items-center justify-center"
                  style={{ border: '1px dashed rgba(255,255,255,0.12)' }}
                >
                  <p className="text-[12px] tracking-wide" style={{ color: '#B8B8B8' }}>
                    Screenshot — add path in{' '}
                    <code className="font-mono text-[11px]" style={{ color: '#D98236' }}>
                      src/data/portfolio.ts
                    </code>
                  </p>
                </div>
              )}

              {/* Repo link */}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-[13px] font-medium link-underline transition-colors"
                style={{ color: '#FFFFFF' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#D98236' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF' }}
                aria-label={`View ${project.name} repository`}
              >
                View repository
                <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
