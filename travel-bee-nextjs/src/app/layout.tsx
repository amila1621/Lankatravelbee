import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Lanka Travel Bee - Discover the Beauty of Sri Lanka",
  description: "Discover Sri Lanka with Lanka Travel Bee! We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.",
  keywords: "Sri Lanka tours, Sri Lanka travel, Lanka Travel Bee, travel packages, Sri Lanka vacation, Sri Lanka tourism, driver hire, Sri Lanka driver hire, Colombo tours, cultural tours, adventure tours, honeymoon packages",
  
  // Open Graph
  openGraph: {
    title: "Lanka Travel Bee - Discover the Beauty of Sri Lanka",
    description: "Discover Sri Lanka with Lanka Travel Bee! We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.",
    url: "https://lankatravelbee.com",
    siteName: "Lanka Travel Bee",
    images: [
      {
        url: "https://lankatravelbee.com/assets/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lanka Travel Bee - Sri Lanka Tours",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter
  twitter: {
    card: "summary_large_image",
    title: "Lanka Travel Bee - Discover the Beauty of Sri Lanka",
    description: "Discover Sri Lanka with Lanka Travel Bee! We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.",
    images: ["https://lankatravelbee.com/assets/images/og-image.jpg"],
    site: "@lankatravelbee",
    creator: "@lankatravelbee",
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

  // Icons and manifest
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",

  // Additional SEO metadata
  category: "Travel & Tourism",
  classification: "Travel Agency",
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Lanka Travel Bee",
    "mobile-web-app-capable": "yes",
    "theme-color": "#2563eb",
    "msapplication-TileColor": "#2563eb",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-head" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-TLB8N8FN');
        `}</Script>
        {/* Matomo */}
        <Script id="matomo" strategy="afterInteractive">{`
          var _paq = window._paq = window._paq || [];
          _paq.push(['trackPageView']);
          _paq.push(['enableLinkTracking']);
          (function() {
            var u="//localhost:3004/";
            _paq.push(['setTrackerUrl', u+'matomo.php']);
            _paq.push(['setSiteId', '1']);
            var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
            g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
          })();
        `}</Script>
      </head>
      <body className="antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TLB8N8FN"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
