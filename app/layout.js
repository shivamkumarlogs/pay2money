import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { LinksProvider } from "./context/LinksContext";

// ============================================================================
// SELF-HOSTED ENTERPRISE FONT (next/font/local)
// Zero layout shifts (CLS = 0), zero external network calls, 100% offline-ready
// ============================================================================
const manrope = localFont({
  src: "./fonts/Manrope-Variable.ttf",
  variable: "--font-primary",
  display: "swap",
  weight: "200 800",
});

export const metadata = {
  metadataBase: new URL("https://www.pay2money.com"),
  title: {
    default: "Pay2Money - Get Loans Online | Best Rates in India",
    template: "%s | Pay2Money",
  },
  description:
    "Get personal, home, business, car, gold & education loans through trusted partner banks and NBFCs. Calculate EMI and get fast loan disbursals on Pay2Money.",
  keywords: [
    "loan",
    "personal loan",
    "instant loan",
    "home loan",
    "business loan",
    "gold loan",
    "car loan",
    "loan against property",
    "education loan",
    "credit cards",
    "CIBIL score",
    "EMI calculator",
    "loan aggregator India",
    "Pay2Money",
  ],
  authors: [{ name: "Pay2Money", url: "https://www.pay2money.com" }],
  creator: "Pay2Money",
  publisher: "PM Finance Services Pvt Ltd",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Pay2Money - Get Loans Online | Best Rates in India",
    description:
      "Get personal, home, business, car, gold & education loans from 40+ banks and NBFCs. Apply online for free on Pay2Money.",
    url: "https://www.pay2money.com",
    siteName: "Pay2Money",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pay2Money - Digital Loan Facilitation Platform in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pay2Money - Get Loans Online | Best Rates in India",
    description:
      "Get personal, home, business, car, gold & education loans from 40+ banks and NBFCs. Apply online for free on Pay2Money.",
    images: ["/opengraph-image.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.pay2money.com/#website",
      url: "https://www.pay2money.com",
      name: "Pay2Money",
      description: "Digital Loan Facilitation and Financial Services in India",
      inLanguage: "en-IN",
    },
    {
      "@type": "FinancialService",
      "@id": "https://www.pay2money.com/#organization",
      name: "Pay2Money",
      legalName: "PM Finance Services Pvt Ltd",
      url: "https://www.pay2money.com",
      logo: "https://www.pay2money.com/icon-512.png",
      image: "https://www.pay2money.com/opengraph-image.jpg",
      description:
        "Online loan facilitation platform connecting borrowers across India with scheduled commercial banks and RBI-registered NBFCs for personal, business, home, and gold loans.",
      telephone: "+91 8447444145",
      email: "info@pay2money.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Shop No. 3049, First Floor, Block E-II, Faridabad Bypass Road, Molar Band Extension",
        addressLocality: "New Delhi",
        postalCode: "110044",
        addressRegion: "Delhi",
        addressCountry: "IN",
      },
      priceRange: "Free",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      founder: {
        "@type": "Person",
        name: "Deepak Kumar",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <meta name="theme-color" content="#081528" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/icon.png" sizes="48x48" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="antialiased min-h-screen text-brand-text bg-brand-surface font-sans">
        <LinksProvider>{children}</LinksProvider>
      </body>
    </html>
  );
}
