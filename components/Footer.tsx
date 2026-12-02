import Link from "next/link";
import Container from "@/components/Container";
import BrandMark from "@/components/brand/BrandMark";
import HandzJStrike from "@/components/brand/HandzJStrike";
import { company, contact, contactLinks, legalNav } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <BrandMark variant="lockup" href="/" className="mb-1" />
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              {company.promise}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/45">
              {company.tagline}
            </p>
            <div className="mt-4 flex items-center gap-3">
              {/* Amber strike — standard brand motif */}
              <HandzJStrike tone="amber" className="w-10" />
              {/* Lime dot — single deliberate accent in the footer */}
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-brand-lime opacity-70"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-tight text-white">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li>
                <a
                  className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  href={contactLinks.phoneHref}
                >
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  href={contactLinks.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {contact.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  href={contactLinks.emailHref}
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-tight text-white">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link
                href="/diagnostic"
                className="text-sm font-medium text-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Operations Diagnostic →
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-white/45">
            © {year} {company.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
