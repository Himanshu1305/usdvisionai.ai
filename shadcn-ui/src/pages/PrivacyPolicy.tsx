import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { CONTACT_EMAIL } from '@/config/site';

const LAST_UPDATED = 'December 14, 2026';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Privacy Policy | USD Vision AI"
        description="How USD Vision AI LLP collects, uses, and protects your personal data, and your rights under India's DPDP Act, the GDPR, and other privacy laws."
        keywords="USD Vision AI privacy policy, data protection, DPDP Act, GDPR, data deletion request"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-12 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-gray-400">Last updated: {LAST_UPDATED}</p>
          </FadeInSection>
        </div>
      </section>

      {/* Body */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-3xl space-y-10 text-gray-200 leading-relaxed">
          <FadeInSection>
            <p>
              This Privacy Policy explains how <strong>USD Vision AI LLP</strong> (“USD Vision AI”, “we”,
              “us”, or “our”), based in Hyderabad, Telangana, India, handles personal data in connection with
              our website <strong>usdvisionai.com</strong> and the tools offered on it. We aim to describe our
              actual practices honestly and in plain language.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">1. Information We Collect</h2>
            <p className="mb-3">We only collect what you choose to provide or what is technically necessary to run the site:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Contact form.</strong> When you use our contact form, it opens a message in your own
                email application, pre-filled with the name, email address, company, and message you enter, and
                addressed to us. The information reaches us as an ordinary email that you send from your account.
              </li>
              <li>
                <strong>Website Audit tool.</strong> If you submit a website URL to our free audit tool, that URL
                is sent to our server, which fetches the page and uses an AI model to generate an analysis. We do
                not require you to create an account to use it.
              </li>
              <li>
                <strong>Demo / interactive AI tools.</strong> If you use an on-site AI demo or chat, the messages
                you type are processed to generate a response. Please do not submit sensitive personal or
                confidential information into these free tools.
              </li>
              <li>
                <strong>Technical data.</strong> Like virtually all websites, our hosting and security provider
                processes limited technical information (such as your IP address and basic request details) to
                deliver the site and protect it against abuse.
              </li>
            </ul>
            <p className="mt-3">
              <strong>Cookies &amp; tracking.</strong> We do not currently use analytics, advertising, or tracking
              cookies. The site uses only functional browser storage necessary for features to work (for example,
              temporarily caching content in your browser). If we introduce analytics in the future, we will update
              this policy and, where required, ask for your consent first.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To respond to your enquiries and provide the services or information you request.</li>
              <li>To operate the interactive tools you choose to use (such as the website audit and demos).</li>
              <li>To maintain the security, integrity, and reliability of our website.</li>
              <li>To comply with legal obligations that apply to us.</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal data, and we do not use the contact details you share with us for
              unrelated marketing without your consent.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">3. Service Providers</h2>
            <p className="mb-3">
              We rely on a small number of reputable third parties to run the site and its tools. These providers
              process data only as needed to provide their service to us:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Hosting &amp; security</strong> — our website is hosted and protected via Cloudflare.</li>
              <li>
                <strong>AI provider</strong> — when you use the AI-powered tools on this site (such as the website
                audit tool or the live demo chat), the text or URL you submit is transmitted to a third-party AI
                provider to generate the response. We currently use Anthropic's Claude for this purpose. As our
                services evolve, we may use other established AI providers such as Google (Gemini). In all cases,
                the data you submit is processed subject to that provider's own privacy terms, and we do not use
                your submissions to train AI models ourselves.
              </li>
            </ul>
            <p className="mt-3">
              Because these providers and our infrastructure may operate outside India, your information may be
              processed in other countries. Where required, we take steps to ensure such transfers are protected by
              appropriate safeguards.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">4. Data Retention</h2>
            <p>
              We keep enquiry emails for as long as necessary to respond to you and to maintain reasonable business
              records, after which they are deleted or archived. Inputs to the free AI tools are processed to produce
              a result and are not used to build a profile of you.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">5. Your Rights</h2>
            <p className="mb-3">
              Depending on where you live, you may have rights under laws such as India's
              <strong> Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>, the EU/UK
              <strong> General Data Protection Regulation (GDPR)</strong>, and the
              <strong> California Consumer Privacy Act (CCPA/CPRA)</strong>. These may include the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate or incomplete data.</li>
              <li>Request deletion of your personal data.</li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>Lodge a complaint with the relevant data protection authority.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights — including a <strong>data deletion request</strong> — email us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#c9a961] hover:underline">{CONTACT_EMAIL}</a>.
              We will respond within the timeframes required by applicable law.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">6. Grievance / Contact Officer</h2>
            <p>
              For any questions, concerns, or grievances about how your personal data is handled, you can contact
              the <strong>Grievance Officer, USD Vision AI LLP</strong> at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#c9a961] hover:underline">{CONTACT_EMAIL}</a>.
              We take privacy concerns seriously and will work with you to resolve them.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">7. Children's Privacy</h2>
            <p>
              Our website and services are intended for businesses and adults. They are not directed to children,
              and we do not knowingly collect personal data from children.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">8. USD Vision AI Academy</h2>
            <p className="mb-3">
              The free Academy at usdvisionai.com/academy (and its Hindi pages) is run by the same company. It
              can be used without an account or API keys, and its labs run in your browser using fixed, built-in
              examples. A free account is optional and is used to save your progress and issue your certificate.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Free account (optional).</strong> If you create an account, we store your name, email
                address, country and, if you are in India, your state; your password in hashed form, which we
                cannot read; your course enrolment and lesson progress; any course results you submit; the time
                you accepted these terms; and any Academy Notes opt-in you choose. We use this to run your
                account, save your progress across devices, put your name on your certificate and, if paid
                courses are introduced, to prepare invoices. Our account and database provider (Supabase) holds
                this data on our behalf, and sign-in and confirmation emails are sent through our email provider.
                You can download your learning record or request deletion of your account and data from your
                account page, or by emailing academy@usdvisionai.com.
              </li>
              <li>
                <strong>Without an account: progress and lab inputs.</strong> Anything you type into a lab, and
                any progress the Academy remembers, stays in your own browser. You can clear it any time by
                clearing your browser data for this site.
              </li>
              <li>
                <strong>Certificates.</strong> If you generate a certificate, the name you enter is encoded in
                the certificate and its public verification link, so anyone with the link can see that name and
                the course. We do not keep a list of certificates.
              </li>
              <li>
                <strong>Feedback, expert-review and contact forms.</strong> What you submit is sent to us by email
                through our email provider so that we can read and reply. Please do not include sensitive or
                confidential information.
              </li>
              <li>
                <strong>Tracking.</strong> The Academy uses no advertising or analytics cookies. As on the rest of
                the site, our hosting provider processes basic technical data to deliver the pages and prevent abuse.
              </li>
            </ul>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices or the law.
              When we do, we will revise the “Last updated” date above. Significant changes will be highlighted on
              this page.
            </p>
          </FadeInSection>

          <FadeInSection>
            <h2 className="text-2xl font-bold text-[#c9a961] mb-3 font-serif">10. Contact Us</h2>
            <p>
              USD Vision AI LLP · Hyderabad, Telangana, India ·{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#c9a961] hover:underline">{CONTACT_EMAIL}</a>.
              See also our{' '}
              <Link to="/terms" className="text-[#c9a961] hover:underline">Terms of Service</Link>.
            </p>
            <p className="mt-3 text-sm text-gray-400">
              USD Vision AI LLP is a registered Limited Liability Partnership in India. Full registered office
              details are available via the Ministry of Corporate Affairs (MCA) portal or on request.
            </p>
          </FadeInSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
