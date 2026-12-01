import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons'
import { personal } from '../data/portfolio'

interface FormState {
  name: string
  email: string
  message: string
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const validate = (): boolean => {
    const e: Partial<FormState> = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) {
      e.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email address.'
    }
    if (!form.message.trim()) e.message = 'Message is required.'
    else if (form.message.trim().length < 10) e.message = 'Message is too short.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    // Form not yet connected to a backend — see note in component
    await new Promise(resolve => setTimeout(resolve, 1000))
    setStatus('error')
  }

  return (
    <section
      id="contact"
      className="py-24"
      style={{ background: '#1E2026' }}
      aria-labelledby="contact-heading"
    >
      <div className="px-6 max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className="text-[11px] font-medium tracking-[0.2em] uppercase"
            style={{ color: '#D98236' }}
          >
            Contact
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'rgba(255,255,255,0.08)' }}
            aria-hidden="true"
          />
        </div>

        <div className="grid md:grid-cols-[1fr_1fr] gap-16 items-start">
          {/* Left: info */}
          <div>
            <h2
              id="contact-heading"
              className="font-serif text-[2.25rem] md:text-[2.75rem] leading-tight mb-6"
              style={{ color: '#FFFFFF' }}
            >
              Get in
              <br />
              <span className="italic">touch.</span>
            </h2>
            <p
              className="text-[14px] leading-relaxed mb-12 max-w-sm"
              style={{ color: '#B8B8B8' }}
            >
              I am open to opportunities, collaborations, and conversations about software development
              and AI. Feel free to reach out.
            </p>

            <ul className="flex flex-col gap-6">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-4 transition-colors group"
                  style={{ color: '#F5F5F5' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#D98236' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F5F5F5' }}
                  aria-label={`Email ${personal.email}`}
                >
                  <Mail
                    size={16}
                    style={{ color: '#D98236' }}
                    aria-hidden="true"
                  />
                  <span className="text-[14px]">{personal.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition-colors"
                  style={{ color: '#F5F5F5' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#D98236' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F5F5F5' }}
                  aria-label="GitHub profile"
                >
                  <span style={{ color: '#D98236' }}>
                    <GithubIcon size={16} />
                  </span>
                  <span className="text-[14px] font-mono">github.com/{personal.githubHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition-colors"
                  style={{ color: '#F5F5F5' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#D98236' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F5F5F5' }}
                  aria-label="LinkedIn profile"
                >
                  <span style={{ color: '#D98236' }}>
                    <LinkedinIcon size={16} />
                  </span>
                  <span className="text-[14px]">linkedin.com/in/darshan-hulagur-40405538</span>
                </a>
              </li>
              <li
                className="flex items-center gap-4"
                style={{ color: '#B8B8B8' }}
              >
                <MapPin size={16} style={{ color: '#D98236' }} aria-hidden="true" />
                <span className="text-[14px]">{personal.location}</span>
              </li>
            </ul>
          </div>

          {/* Right: form */}
          <div>
            {/* Backend notice */}
            <div
              className="mb-8 p-4"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <p className="text-[12px] leading-relaxed" style={{ color: '#B8B8B8' }}>
                <strong className="font-medium" style={{ color: '#FFFFFF' }}>Note:</strong>{' '}
                The contact form is not yet connected to a backend. Configure a service such as{' '}
                <a
                  href="https://formspree.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline transition-colors"
                  style={{ color: '#D98236' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F6BD83' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#D98236' }}
                >
                  Formspree
                </a>{' '}
                or EmailJS and update{' '}
                <code className="font-mono text-[11px]" style={{ color: '#D98236' }}>
                  src/components/Contact.tsx
                </code>
                .
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
              {/* Name */}
              <div className="mb-6">
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-2"
                  style={{ color: '#D98236' }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  aria-invalid={!!errors.name}
                  className="w-full bg-transparent px-4 py-3 text-[14px] outline-none transition-colors"
                  style={{
                    border: errors.name ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.15)',
                    color: '#FFFFFF',
                  }}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="mt-1.5 text-[12px] text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mb-6">
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-2"
                  style={{ color: '#D98236' }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  aria-invalid={!!errors.email}
                  className="w-full bg-transparent px-4 py-3 text-[14px] outline-none transition-colors"
                  style={{
                    border: errors.email ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.15)',
                    color: '#FFFFFF',
                  }}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-1.5 text-[12px] text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mb-8">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-2"
                  style={{ color: '#D98236' }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  aria-invalid={!!errors.message}
                  className="w-full bg-transparent px-4 py-3 text-[14px] outline-none transition-colors resize-none"
                  style={{
                    border: errors.message ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.15)',
                    color: '#FFFFFF',
                  }}
                  placeholder="What's on your mind?"
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-1.5 text-[12px] text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-medium tracking-wide transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: '#D98236', color: '#FFFFFF' }}
                onMouseEnter={e => {
                  if (status !== 'sending') {
                    (e.currentTarget as HTMLButtonElement).style.background = '#FFFFFF'
                    ;(e.currentTarget as HTMLButtonElement).style.color = '#17191D'
                  }
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#D98236'
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#FFFFFF'
                }}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                <Send size={13} />
              </button>

              {status === 'success' && (
                <p role="status" className="mt-4 text-[13px] text-green-400">
                  Message sent successfully.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="mt-4 text-[13px]" style={{ color: '#B8B8B8' }}>
                  Form submission is not yet configured. Please email directly at{' '}
                  <a
                    href={`mailto:${personal.email}`}
                    className="link-underline"
                    style={{ color: '#D98236' }}
                  >
                    {personal.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
