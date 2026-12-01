import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 px-6 max-w-6xl mx-auto"
      aria-labelledby="cert-heading"
    >
      {/* Section label */}
      <div className="flex items-center gap-4 mb-16">
        <span
          className="text-[11px] font-medium tracking-[0.2em] uppercase"
          style={{ color: '#D98236' }}
        >
          Certifications
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          aria-hidden="true"
        />
      </div>

      <h2
        id="cert-heading"
        className="font-serif text-[2.25rem] md:text-[2.75rem] leading-tight mb-16"
        style={{ color: '#FFFFFF' }}
      >
        Credentials &amp;
        <br />
        <span className="italic">certifications.</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {certifications.map(cert => (
          <div
            key={cert.id}
            className="p-8 group transition-colors duration-200"
            style={{ border: '1px solid rgba(255,255,255,0.1)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(217,130,54,0.5)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.1)'
            }}
          >
            {/* Icon + issuer */}
            <div className="flex items-center gap-3 mb-6">
              <Award
                size={18}
                style={{ color: '#D98236' }}
                aria-hidden="true"
              />
              <span
                className="text-[11px] font-medium tracking-[0.2em] uppercase"
                style={{ color: '#D98236' }}
              >
                {cert.issuer}
              </span>
              <span
                className="ml-auto text-[12px]"
                style={{ color: '#B8B8B8' }}
              >
                {cert.year}
              </span>
            </div>

            {/* Cert name */}
            <h3
              className="text-[1.1rem] font-medium mb-4 leading-snug"
              style={{ color: '#FFFFFF' }}
            >
              {cert.name}
            </h3>

            {/* Certificate image — shown when certificateImage is set in portfolio.ts */}
            {'certificateImage' in cert && cert.certificateImage ? (
              <div
                className="mb-6 overflow-hidden"
                style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: '#fff',          // white mat — certificate background is white
                  borderRadius: '2px',
                }}
              >
                <img
                  src={cert.certificateImage as string}
                  alt={`${cert.name} certificate issued by ${cert.issuer}`}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    objectFit: 'contain',
                  }}
                  loading="lazy"
                />
              </div>
            ) : (
              <div
                className="mb-4 h-32 flex items-center justify-center"
                style={{ border: '1px dashed rgba(255,255,255,0.12)' }}
              >
                <p
                  className="text-[11px] tracking-wide text-center px-4"
                  style={{ color: '#B8B8B8' }}
                >
                  Add certificate image path in{' '}
                  <code
                    className="font-mono"
                    style={{ color: '#D98236' }}
                  >
                    src/data/portfolio.ts
                  </code>
                </p>
              </div>
            )}

            {'credentialUrl' in cert && cert.credentialUrl ? (
              <a
                href={cert.credentialUrl as string}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium link-underline"
                style={{ color: '#D98236' }}
                aria-label={`View ${cert.name} credential`}
              >
                View credential
                <ExternalLink size={12} />
              </a>
            ) : (
              <p className="text-[11px]" style={{ color: '#B8B8B8' }}>
                Credential URL — add in{' '}
                <code className="font-mono" style={{ color: '#D98236' }}>
                  src/data/portfolio.ts
                </code>
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
