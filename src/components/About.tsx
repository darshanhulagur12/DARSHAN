import { personal, education } from '../data/portfolio'

export default function About() {
  const edu = education[0]

  return (
    <section
      id="about"
      className="py-24 px-6 max-w-6xl mx-auto"
      aria-labelledby="about-heading"
    >
      {/* Section label */}
      <div className="flex items-center gap-4 mb-16">
        <span
          className="text-[11px] font-medium tracking-[0.2em] uppercase"
          style={{ color: '#D98236' }}
        >
          About
        </span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} aria-hidden="true" />
      </div>

      <div className="grid md:grid-cols-[1fr_2fr] gap-16">
        {/* Left: section heading */}
        <div>
          <h2
            id="about-heading"
            className="font-serif text-[2.25rem] md:text-[2.75rem] leading-tight"
            style={{ color: '#FFFFFF' }}
          >
            A little
            <br />
            <span className="italic">about me.</span>
          </h2>

          {/* Education card */}
          <div
            className="mt-10 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
          >
            <p
              className="text-[10px] font-medium tracking-[0.2em] uppercase mb-4"
              style={{ color: '#D98236' }}
            >
              Education
            </p>
            <p
              className="text-[14px] font-medium leading-snug mb-1"
              style={{ color: '#FFFFFF' }}
            >
              {edu.degree}
            </p>
            <p
              className="text-[13px] leading-snug mb-3"
              style={{ color: '#B8B8B8' }}
            >
              {edu.field}
            </p>
            <p className="text-[13px] mb-1" style={{ color: '#F5F5F5' }}>{edu.institution}</p>
            <p className="text-[12px] mb-4" style={{ color: '#B8B8B8' }}>{edu.location}</p>
            <div className="flex justify-between text-[12px]">
              <span style={{ color: '#B8B8B8' }}>{edu.period}</span>
              <span className="font-medium" style={{ color: '#D98236' }}>CGPA {edu.cgpa}</span>
            </div>
          </div>
        </div>

        {/* Right: paragraphs */}
        <div className="flex flex-col gap-6">
          {personal.about.map((paragraph, i) => (
            <p
              key={i}
              className="text-[15px] leading-loose"
              style={{ color: '#D0D0D0' }}
            >
              {paragraph}
            </p>
          ))}

          {/* Quick stats */}
          <div
            className="grid grid-cols-3 gap-4 mt-6 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
          >
            {[
              { value: '2', label: 'Projects built' },
              { value: '3', label: 'Languages learning' },
              { value: '2025', label: 'Degree started' },
            ].map(stat => (
              <div key={stat.label}>
                <p
                  className="font-serif text-[2rem] leading-none mb-1"
                  style={{ color: '#FFFFFF' }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[11px] tracking-wide leading-tight"
                  style={{ color: '#B8B8B8' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
