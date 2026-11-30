import type { Metadata } from "next";
import "./globals.css";
import SkipLink from "@/components/SkipLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
        url: "/brand/logo-handzj-approved.png",
        width: 512,
        height: 512,
        alt: `${company.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${company.name} — ${company.tagline}`,
    description: defaultDescription,
    images: ["/brand/logo-handzj-approved.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.tagline,
    url: siteOrigin,
    logo: `${siteOrigin}/brand/logo-handzj-approved.png`,
    email: contact.email,
    telephone: contact.phone.raw,
    sameAs: [],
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
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    description: company.tagline,
    url: siteOrigin,
    publisher: {
      "@type": "Organization",
      name: company.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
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
        <StructuredData />
        <SkipLink />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
