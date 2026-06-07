import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const SITE_URL = 'https://lucidopremium.az'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'LUCIDO Premium | Bakıda Lüks Kişi Geyimi',
    template: '%s | LUCIDO Premium',
  },
  description:
    'Bakının mərkəzində lüks kişi geyim butiqi. Loro Piana, Hermès, Emporio Armani, Billionaire, Brioni. Orijinal məhsullar.',
  keywords: [
    'lüks geyim baku',
    'loro piana azerbaycan',
    'hermes baku',
    'kişi geyimi bakı',
    'LUCIDO Premium',
    'lüks butik Bakı',
    'Brioni Bakı',
    'Billionaire Bakı',
    'Emporio Armani Bakı',
    'kişi moda Azərbaycan',
  ],

  authors: [{ name: 'LUCIDO Premium', url: SITE_URL }],
  creator: 'LUCIDO Premium',
  publisher: 'LUCIDO Premium',

  alternates: {
    canonical: SITE_URL,
    languages: { 'az-AZ': SITE_URL },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'LUCIDO Premium',
    locale: 'az_AZ',
    title: 'LUCIDO Premium | Bakıda Lüks Kişi Geyimi',
    description:
      'Bakının mərkəzində lüks kişi geyim butiqi. Loro Piana, Hermès, Emporio Armani, Billionaire, Brioni. Orijinal məhsullar.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LUCIDO Premium — Bakıda Lüks Kişi Geyimi',
        type: 'image/jpeg',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'LUCIDO Premium | Bakıda Lüks Kişi Geyimi',
    description:
      'Bakının mərkəzində lüks kişi geyim butiqi. Loro Piana, Hermès, Emporio Armani, Billionaire, Brioni.',
    images: ['/og-image.jpg'],
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },

  verification: {
    google: 'REPLACE_WITH_GOOGLE_SITE_VERIFICATION',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: 'LUCIDO Premium',
  description:
    'Bakının mərkəzində lüks kişi geyim butiqi. Loro Piana, Hermès, Emporio Armani, Billionaire, Brioni brendlərinin orijinal məhsulları.',
  url: SITE_URL,
  telephone: '+994501234567',
  priceRange: '$$$',
  currenciesAccepted: 'AZN',
  paymentAccepted: 'Cash, Credit Card',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Neftçilər prospekti',
    addressLocality: 'Bakı',
    addressCountry: 'AZ',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 40.4093,
    longitude: 49.8671,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '11:00',
      closes: '19:00',
    },
  ],
  sameAs: ['https://www.instagram.com/lucido.premium'],
  hasMap: 'https://maps.google.com/?q=Baku,Azerbaijan',
  image: `${SITE_URL}/og-image.jpg`,
  brand: [
    { '@type': 'Brand', name: 'Loro Piana' },
    { '@type': 'Brand', name: 'Hermès' },
    { '@type': 'Brand', name: 'Emporio Armani' },
    { '@type': 'Brand', name: 'Billionaire' },
    { '@type': 'Brand', name: 'Brioni' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans bg-dark text-white antialiased">
        {children}
        <Script
          id="json-ld-localbusiness"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
