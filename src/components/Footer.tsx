import { personal } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="py-10 px-6"
      style={{
        background: '#17191D',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-6">
          <span
            className="font-serif text-[14px] tracking-widest"
            style={{ color: '#FFFFFF' }}
          >
            DH
          </span>
          <span className="text-[12px]" style={{ color: '#B8B8B8' }}>
            &copy; {year} {personal.name}. All rights reserved.
          </span>
        </div>

        {/* Right: legal links */}
        <div className="flex gap-6 text-[12px]" style={{ color: '#B8B8B8' }}>
          <a
            href="/privacy"
            className="link-underline transition-colors"
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B8B8B8' }}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="link-underline transition-colors"
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B8B8B8' }}
          >
            Terms
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors"
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B8B8B8' }}
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
