import type { Metadata } from "next";
import "./globals.css";
import SkipLink from "@/components/SkipLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HandzJMotion from "@/components/HandzJMotion";
import NeedHelp from "@/components/NeedHelp";
import TabFX from "@/components/TabFX";
import { company, contact } from "@/lib/content";
import { siteOrigin, googleSiteVerification } from "@/lib/site";

const defaultDescription =
  "HandzJ Tech Solutions makes business operations work better — process improvement, systems, integration and automation for businesses in Uganda and East Africa.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: `${company.name} — ${company.tagline}`,
    template: `%s — ${company.name}`,
  },
  description: defaultDescription,
  applicationName: company.name,
  keywords: [
    "HandzJ Tech Solutions",
    "lending software",
    "business management software",
    "process automation",
    "Uganda",
    "microfinance software",
    "digital receipts",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.name,
  formatDetection: {
    telephone: true,
    email: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: siteOrigin,
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description: defaultDescription,
    images: [
      {
        url: "/brand/handzj-app-icon-1024.png",
        width: 1024,
        height: 1024,
        alt: `${company.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${company.name} — ${company.tagline}`,
    description: defaultDescription,
    images: ["/brand/handzj-app-icon-1024.png"],
  },
  icons: {
    icon: [
      // SVG favicon — primary, used by TabFX for the animated sequence
      { url: "/favicon.svg", type: "image/svg+xml" },
      // New logo app icon — 256px PNG
      { url: "/brand/handzj-app-icon-256.png", sizes: "256x256", type: "image/png" },
      // Legacy PNG fallbacks
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png",   sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png",   sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/handzj-app-icon-256.png", sizes: "256x256", type: "image/png" }],
  },
  // Google Search Console HTML-tag verification.
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION or edit lib/site.ts, then redeploy.
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

/** Organization + WebSite structured data — verified facts only. */
function StructuredData() {
  const organizationId = `${siteOrigin}/#organization`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: company.name,
        description:
          "Business software, websites and workflow automation for organisations in Uganda.",
        url: siteOrigin,
        logo: {
          "@type": "ImageObject",
          url: `${siteOrigin}/brand/handzj-app-icon-1024.png`,
          width: 1024,
          height: 1024,
        },
        email: contact.email,
        telephone: contact.phone.raw,
        sameAs: [
          "https://www.linkedin.com/in/handz-j-452164436/",
          "https://www.facebook.com/profile.php?id=61585221091857",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: contact.phone.raw,
            contactType: "customer service",
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            url: `https://wa.me/${contact.whatsapp.raw}`,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        name: company.name,
        description: company.tagline,
        url: siteOrigin,
        publisher: {
          "@id": organizationId,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        {/* Scroll progress bar — driven by HandzJMotion */}
        <div data-hj-progress aria-hidden="true" />
        <StructuredData />
        <SkipLink />
        <Header />
        <HandzJMotion />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Need Help — floating CTA, closed by default, present on every page */}
        <NeedHelp />
        <TabFX />
      </body>
    </html>
  );
}
