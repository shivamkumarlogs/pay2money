import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { LinksProvider } from "./context/LinksContext";
import WhatsAppButton from "./components/WhatsAppButton";

const manrope = localFont({
  src: "./fonts/Manrope-Variable.ttf",
  variable: "--font-primary",
  display: "swap",
  weight: "200 800",
});

export const metadata = {
  metadataBase: new URL("https://www.pay2money.com"),
  title: {
    default: "Pay2Money - Apply for Loans Online in India",
    template: "%s | Pay2Money",
  },
  description:
    "Get personal, instant, home, business, gold & car loans from trusted banks & NBFCs. Fast disbursal, free credit score check & EMI calculator.",
  keywords: [
    "Pay2Money",
    "online loan India",
    "instant loan online",
    "personal loan India",
    "business loan",
    "home loan",
    "gold loan",
    "car loan",
    "loan against property",
    "education loan",
    "commercial vehicle loan",
    "credit card",
    "free CIBIL score check",
    "EMI calculator",
  ],
  authors: [{ name: "Pay2Money", url: "https://www.pay2money.com" }],
  creator: "Pay2Money",
  publisher: "PM Finance Services Pvt Ltd",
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
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Pay2Money - Apply for Loans Online in India",
    description:
      "Get personal, instant, home, business, gold & car loans from trusted banks & NBFCs. Fast disbursal, free credit score check & EMI calculator.",
    url: "https://www.pay2money.com",
    siteName: "Pay2Money",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pay2Money - Apply for Loans Online in India",
    description:
      "Get personal, instant, home, business, gold & car loans from trusted banks & NBFCs. Fast disbursal, free credit score check & EMI calculator.",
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
      publisher: {
        "@id": "https://www.pay2money.com/#organization",
      },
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
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+91 8447444145",
        email: "info@pay2money.com",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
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
    <html lang="en-IN" className={manrope.variable}>
      <head>
        <meta name="theme-color" content="#081528" />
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
        <WhatsAppButton />
      </body>
    </html>
  );
}
