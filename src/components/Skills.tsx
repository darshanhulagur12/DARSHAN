import { skills } from '../data/portfolio'

interface SkillGroupProps {
  label: string
  items: readonly string[]
  accent?: boolean
}

function SkillGroup({ label, items, accent = false }: SkillGroupProps) {
  return (
    <div>
      <p
        className="text-[10px] font-medium tracking-[0.2em] uppercase mb-4"
        style={{ color: '#D98236' }}
      >
        {label}
      </p>
      <ul className="flex flex-col gap-2.5" aria-label={label}>
        {items.map(item => (
          <li
            key={item}
            className="flex items-center gap-2 text-[14px]"
            style={{ color: accent ? '#F6BD83' : '#F5F5F5' }}
          >
            <span
              className="w-1 h-1 rounded-full flex-shrink-0"
              style={{ background: accent ? '#D98236' : 'rgba(255,255,255,0.2)' }}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24"
      style={{ background: '#1E2026' }}
      aria-labelledby="skills-heading"
    >
      <div className="px-6 max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className="text-[11px] font-medium tracking-[0.2em] uppercase"
            style={{ color: '#D98236' }}
          >
            Technical Skills
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'rgba(255,255,255,0.08)' }}
            aria-hidden="true"
          />
        </div>

        <h2
          id="skills-heading"
          className="font-serif text-[2.25rem] md:text-[2.75rem] leading-tight mb-16"
          style={{ color: '#FFFFFF' }}
        >
          What I know
          <br />
          <span className="italic">and am learning.</span>
        </h2>

        {/* Skills grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          <SkillGroup label="Programming" items={skills.programming} />
          <SkillGroup label="Computer Science" items={skills.computerScience} />
          <SkillGroup label="Tools" items={skills.tools} />
          <SkillGroup label="Areas of Interest" items={skills.areasOfInterest} accent />
        </div>

        {/* Note */}
        <p
          className="mt-14 pt-10 text-[13px]"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            color: '#B8B8B8',
          }}
        >
          Skills listed reflect languages and concepts I have studied or am actively learning.
          No experience ratings are shown — that would misrepresent an ongoing learning process.
        </p>
      </div>
    </section>
  )
}
