import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import {
  products,
  buildContactPageHref,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from "@/lib/content";
import ProductWordmark, {
  wordmarkIdForProductSlug,
} from "@/components/brand/ProductWordmark";
import HandzJStrike from "@/components/brand/HandzJStrike";

export const metadata: Metadata = {
  title: "Products",
  description:
    "HandzJ products: Bingo Vintage, HZ SENTE, HZ Finance, HZ POS, and HandzJ Digital Receipts — lending, loan management, POS, and digital receipts software.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Products — HandzJ Tech Solutions",
    description:
      "Bingo Vintage, HZ SENTE, HZ Finance, HZ POS, and HandzJ Digital Receipts — lending, loan management, POS, and digital receipts software.",
    url: "/products",
    type: "website",
  },
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-mist bg-ivory">
        <Container className="py-16 sm:py-20">
          <div
            className="system-line mb-6 max-w-[10rem] text-brand"
            aria-hidden="true"
            data-hj-reveal="fade"
          >
            <span className="system-line-bar" />
          </div>
          <div data-hj-reveal>
            <SectionHeading
              as="h1"
              title="Products"
              description="Five systems, covering lending, loan management, point-of-sale/business management, and digital receipts. Detailed feature pages are published once each product's content is verified — for now, here's what each one is. Current inventory is not a permanent ceiling."
              strike="green"
            />
          </div>
        </Container>
      </section>

      {/* Product grid */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {products.map((product, i) => (
              <div
                key={product.slug}
                className="hj-card-dark flex flex-col justify-between p-6 sm:p-8"
                data-hj-reveal
                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
              >
                <div>
                  <p className="text-xs font-medium text-brand">{product.category}</p>
                  <div className="mt-3">
                    {wordmarkIdForProductSlug(product.slug) ? (
                      <ProductWordmark
                        id={wordmarkIdForProductSlug(product.slug)!}
                        size="md"
                        surface="dark"
                      />
                    ) : (
                      <p className="text-xl font-semibold text-white">{product.name}</p>
                    )}
                  </div>
                  <div className="mt-3">
                    <HandzJStrike tone="green" className="w-10" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">
                    {product.summary}
                  </p>
                </div>
                <div className="mt-8 space-y-4 border-t border-white/10 pt-4">
                  <p className="text-xs text-white/40">
                    {product.appUrl
                      ? "Live product — try it directly."
                      : "Detailed page pending verified content."}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {product.appUrl ? (
                      <Button href={product.appUrl} external>
                        Try Digital Receipts
                      </Button>
                    ) : (
                      <Button
                        href={buildContactPageHref({
                          intent: "demo",
                          productSlug: product.slug,
                        })}
                      >
                        Request a Demo
                      </Button>
                    )}
                    <Button
                      href={buildWhatsAppUrl({
                        intent: "product",
                        subjectLabel: product.name,
                      })}
                      external
                      variant="secondary"
                    >
                      Discuss on WhatsApp
                    </Button>
                    <Link
                      href={buildMailtoUrl({
                        intent: "product",
                        subjectLabel: product.name,
                      })}
                      className="inline-flex min-h-[44px] items-center text-sm font-medium text-brand transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      Email about this product
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-mist bg-ivory py-16 sm:py-20">
        <Container>
          <div
            className="flex flex-col items-start gap-8 rounded border border-mist bg-white p-8 shadow-hj-card sm:flex-row sm:items-center sm:justify-between sm:p-10"
            data-hj-reveal="scale"
          >
            <SectionHeading
              as="h2"
              title="Want a walkthrough?"
              description="Ask us for a demo of any of these systems, over a call or WhatsApp — with the product name included so we know where to start."
            />
            <div className="flex flex-shrink-0 flex-wrap gap-4">
              <Button href={buildContactPageHref({ intent: "demo" })}>
                Request a Demo
              </Button>
              <Button
                href={buildWhatsAppUrl({ intent: "demo" })}
                external
                variant="secondary"
              >
                WhatsApp us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
