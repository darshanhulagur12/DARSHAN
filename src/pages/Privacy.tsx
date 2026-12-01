import { ArrowLeft } from 'lucide-react'

export default function Privacy() {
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

        <h1 className="font-serif text-[2.5rem] leading-tight mb-4">Privacy Policy</h1>
        <p className="text-[13px] text-[#777777] mb-12">Last updated: 2025</p>

        <div className="flex flex-col gap-8 text-[14px] leading-loose text-[#171717]">
          <section>
            <h2 className="text-[16px] font-medium mb-3">Who this policy applies to</h2>
            <p>
              This website is the personal portfolio of Darshan Hulagur, a Computer Science Engineering
              student. It is a static informational website and does not operate as a business or collect
              personal data for commercial purposes.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Data collected via the contact form</h2>
            <p>
              If and when a contact form backend is configured, the form may collect your name, email
              address, and message. This data would be used solely to respond to your enquiry. It would
              not be sold, shared with third parties, or used for marketing.
            </p>
            <p className="mt-3">
              At present, the contact form does not submit data to any backend service. No form data is
              stored, processed, or transmitted.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Analytics and tracking</h2>
            <p>
              This website does not currently use any analytics, tracking scripts, or cookies. If analytics
              are added in the future, this policy will be updated and visitors will be informed.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Third-party links</h2>
            <p>
              This site links to external platforms including GitHub and LinkedIn. These platforms have
              their own privacy policies, and Darshan Hulagur has no control over their data practices.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Hosting and infrastructure</h2>
            <p>
              This website is hosted on a third-party hosting provider. The provider may collect server
              logs including IP addresses as part of standard infrastructure operation.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Your rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of any personal data
              you have submitted. To exercise these rights, contact{' '}
              <a href="mailto:darshanmhulagur@gmail.com" className="text-[#2448B8] link-underline">
                darshanmhulagur@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Changes to this policy</h2>
            <p>
              This policy may be updated as the website evolves. The last updated date at the top of
              this page will reflect any changes.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-medium mb-3">Contact</h2>
            <p>
              Questions about this policy can be directed to{' '}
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
