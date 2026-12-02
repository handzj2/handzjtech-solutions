import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact, contactLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How HandzJ Tech Solutions handles information in connection with this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How HandzJ Tech Solutions handles information in connection with this public website."
      updated="September 2026"
    >
      <div className="space-y-8 text-sm leading-relaxed text-ink/80">
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">1. Who we are</h2>
          <p>HandzJ Tech Solutions operates this website as a public information and marketing site about software and automation capabilities. Primary market: Uganda, with services able to extend beyond Uganda.</p>
          <p>Contact for privacy questions:{" "}
            <a className="text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.emailHref}>{contact.email}</a>.
            Phone:{" "}
            <a className="text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.phoneHref}>{contact.phone.display}</a>.
            WhatsApp:{" "}
            <a className="text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.whatsappHref} target="_blank" rel="noopener noreferrer">{contact.whatsapp.display}</a>.
          </p>
          <p>We do not publish a physical office address on this site at this time.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">2. What this website does — and does not do</h2>
          <p>This website currently:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Displays public information about HandzJ products, solutions, projects, and contact channels</li>
            <li>Provides links to call, email, or message us on WhatsApp</li>
            <li>May show display-only context on the contact page when you open a link with approved query parameters</li>
          </ul>
          <p>This website does <strong>not</strong> currently operate: user accounts, a form backend, newsletter signup, analytics tracking, or payment processing.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">3. Information you may share with us</h2>
          <p>If you contact us by phone, email, or WhatsApp, you choose what to send. That may include your name, phone number, email address, and the content of your message. Prefill text we generate is only a draft you can edit before sending.</p>
          <p>Messages sent through WhatsApp or email are processed by those providers under their own terms and privacy policies.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">4. Contact-page query parameters</h2>
          <p>Some links open <code className="text-xs">/contact</code> with optional parameters such as intent, product, capability, or project. Those values are used only to display short context on the page and to prepare optional message drafts. They are not stored in a database, not used for advertising, and unknown values are ignored.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">5. Technical data and cookies</h2>
          <p>Our hosting provider may process standard technical request data in server logs needed to operate the service. We do not run a separate analytics product on this site at present. We do not intentionally set advertising or analytics cookies.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">6. How we use information</h2>
          <p>When you contact us, we use the information you send to respond to your enquiry, understand which product or capability you asked about, and carry on a business conversation you initiated. We do not sell personal information.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">7. Retention</h2>
          <p>This website does not operate an enquiry database. Messages sent by email or WhatsApp remain in those channels. If we later introduce a form processor, we will update this policy with retention details before it goes live.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">8. Your rights and applicable law</h2>
          <p>HandzJ Tech Solutions is based in Uganda. Uganda&apos;s Data Protection and Privacy Act, 2019 sets out principles for fair and lawful handling of personal data and provides data-subject rights such as access and correction in defined circumstances.</p>
          <p>To ask about personal information you have sent us, contact <a className="text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.emailHref}>{contact.email}</a>.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-ink">9. Changes</h2>
          <p>We may update this policy when the website&apos;s behaviour changes. The updated text will be posted on this page.</p>
        </section>
      </div>
    </LegalPage>
  );
}
