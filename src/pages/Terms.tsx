import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#171717]">
      <div className="max-w-2xl mx-auto px-6 py-20">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[13px] text-[#777777] hover:text-[#171717] transition-colors mb-12 link-underline"
        >
          <ArrowLeft size={14} />
          Back to portfolio
        </a>

        <h1 className="font-serif text-[2.5rem] leading-tight mb-4">Terms and Conditions</h1>
        <p className="text-[13px] text-[#777777] mb-12">Last updated: 2025</p>

        <div className="flex flex-col gap-8 text-[14px] leading-loose text-[#171717]">
          <section>
            <h2 className="text-[16px] font-medium mb-3">Nature of this website</h2>
            <p>
              This is a personal portfolio website operated by Darshan Hulagur. It is intended to
              present information about Darshan's education, projects, skills, and background to
              potential collaborators, employers, and other interested visitors.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Use of content</h2>
            <p>
              All content on this website, including text, project descriptions, and design, is the
              intellectual property of Darshan Hulagur unless otherwise noted. You may not reproduce,
              republish, or redistribute content without explicit written permission.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Accuracy of information</h2>
            <p>
              Reasonable effort is made to ensure that all information on this website is accurate
              and current. However, no warranty is given as to the completeness or accuracy of
              information displayed. Project details and credentials reflect the state of knowledge
              and work at the time of publication.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">External links</h2>
            <p>
              This website contains links to external websites including GitHub and LinkedIn. These
              links are provided for reference only. Darshan Hulagur accepts no responsibility for
              the content, availability, or practices of external sites.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">No warranties</h2>
            <p>
              This website is provided on an "as is" basis. No warranties of any kind, express or
              implied, are made regarding the website's availability, accuracy, or fitness for a
              particular purpose.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Limitation of liability</h2>
            <p>
              Darshan Hulagur shall not be liable for any direct, indirect, incidental, or
              consequential damages arising from use of or reliance on this website or its content.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Changes to these terms</h2>
            <p>
              These terms may be updated at any time. The last updated date at the top of this page
              reflects any changes.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Contact</h2>
            <p>
              Questions about these terms can be directed to{' '}
              <a href="mailto:darshanmhulagur@gmail.com" className="text-[#2448B8] link-underline">
                darshanmhulagur@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
