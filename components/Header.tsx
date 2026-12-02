import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import MobileNav from "@/components/MobileNav";
import BrandMark from "@/components/brand/BrandMark";
import { primaryNav, demoCta } from "@/lib/content";

export default function Header() {
  return (
    <header
      data-hj-header
      className="relative sticky top-0 z-50 border-b border-white/10 bg-ink text-white shadow-hj-depth"
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
        {/* Approved logo lockup — official artwork */}
        <BrandMark variant="lockup" priority className="min-w-0 shrink" />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-7">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hj-nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA — orange is the decisive action colour in the DNA */}
        <div className="hidden items-center gap-3 md:flex">
          <Button href={demoCta.href} variant="cta" className="!min-h-[40px] !px-4 !text-xs">
            {demoCta.label}
          </Button>
        </div>

        <MobileNav items={primaryNav} cta={demoCta} />
      </Container>
    </header>
  );
}
