import Link from "next/link";
import Container from "@/components/Container";
import BrandMark from "@/components/brand/BrandMark";
import HandzJStrike from "@/components/brand/HandzJStrike";
import { company, contact, contactLinks, legalNav } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-deep text-white">
      {/* Green top accent bar */}
      <div className="h-1 w-full bg-hj-green" aria-hidden="true" />

      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          {/* Brand column */}
          <div>
            <BrandMark variant="lockup" href="/" className="mb-1" />
            <p className="mt-4 text-sm leading-relaxed text-white/65">{company.promise}</p>
            {/* Tagline in amber — warmth against deep black */}
            <p className="mt-2 text-xs font-medium text-brand-amber">{company.tagline}</p>
            <div className="mt-4 flex items-center gap-3">
              <HandzJStrike tone="amber" className="w-10" />
              {/* Lime dot — single deliberate accent */}
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-lime opacity-75" aria-hidden="true" />
            </div>
          </div>

          {/* Contact column */}
          <div>
            <p className="text-sm font-semibold tracking-tight text-white">Contact</p>
            {/* Green underline on heading */}
            <div className="mt-1 h-px w-6 bg-brand" aria-hidden="true" />
            <ul className="mt-4 space-y-2 text-sm text-white/65">
              <li>
                <a className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.phoneHref}>
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {contact.whatsapp.display}
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={contactLinks.emailHref}>
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <p className="text-sm font-semibold tracking-tight text-white">Legal</p>
            <div className="mt-1 h-px w-6 bg-brand" aria-hidden="true" />
            <ul className="mt-4 space-y-2 text-sm text-white/65">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link href="/diagnostic" className="text-sm font-medium text-brand-orange transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                Operations Diagnostic →
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-xs text-white/40">© {year} {company.name}. All rights reserved.</p>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-1 rounded-full bg-brand opacity-60" />
            <span className="h-1 w-1 rounded-full bg-brand-amber opacity-60" />
            <span className="h-1 w-1 rounded-full bg-brand-orange opacity-60" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
