import Container from "@/components/Container";
import Button from "@/components/Button";
import MobileNav from "@/components/MobileNav";
import HeaderLockup from "@/components/brand/HeaderLockup";
import NavLinks from "@/components/NavLinks";
import { primaryNav, demoCta } from "@/lib/content";

export default function Header() {
  return (
    <header
      data-hj-header
      className="relative sticky top-0 z-50 border-b border-white/10 bg-ink text-white shadow-hj-depth"
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        {/* Full brand lockup: official symbol + signature wordmark + TECH SOLUTIONS */}
        <HeaderLockup />

        {/* Desktop nav — lime active/hover underline per header spec */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-7">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <NavLinks href={item.href}>{item.label}</NavLinks>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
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
