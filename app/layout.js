import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://vets4pets.in"),
  title: {
    default: "Vets4Pets - Expert Veterinary Care | 24/7 Pet Hospital Hyderabad",
    template: "%s | Vets4Pets",
  },
  description:
    "Vets4Pets - Expert 24/7 veterinary care in Hyderabad by Dr. Mallikarjuna Rentala. Pet diagnostics, vaccinations, grooming, emergency services for dogs, cats, and all pets. Call +91 8500192734.",
  keywords: [
    "veterinary clinic Hyderabad",
    "pet doctor Kukatpally",
    "24 hour vet",
    "dog vaccination",
    "cat care",
    "pet hospital",
    "emergency vet",
    "pet diagnostics",
    "animal hospital Hyderabad",
    "Vets4Pets",
  ],
  authors: [{ name: "Dr. Mallikarjuna Rentala" }],
  creator: "Vets4Pets",
  publisher: "Vets4Pets",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vets4pets.in",
    siteName: "Vets4Pets",
    title: "Vets4Pets - Expert Veterinary Care in Hyderabad",
    description:
      "24/7 compassionate pet care by Dr. Mallikarjuna Rentala. Vaccinations, diagnostics, surgery & more.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vets4Pets - Veterinary Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vets4Pets - Expert Veterinary Care | 24/7 Pet Hospital",
    description:
      "24/7 compassionate pet care in Hyderabad. Vaccinations, diagnostics, surgery & more.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://vets4pets.in",
  },
};

// JSON-LD Structured Data for Local Business (SEO)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: "Vets4Pets",
  image: "https://vets4pets.in/og-image.jpg",
  "@id": "https://vets4pets.in",
  url: "https://vets4pets.in",
  telephone: "+918500192734",
  email: "malli.bds@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4-161, Monkey Junction, Pragati Nagar",
    addressLocality: "Kukatpally",
    addressRegion: "Hyderabad",
    postalCode: "500090",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.49,
    longitude: 78.39,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: [],
  priceRange: "$$",
  foundingDate: "2018-05",
  founder: {
    "@type": "Person",
    name: "Dr. Mallikarjuna Rentala",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${poppins.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
