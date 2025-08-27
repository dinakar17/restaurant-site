import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krishna Veg Restaurant | Pure Vegetarian Dining in Nigdi, Pune",
  description:
    "Experience authentic pure vegetarian cuisine at Krishna Veg Restaurant in Nigdi, Pune. Serving North Indian, South Indian & Chinese dishes since 2018. Famous for Krishna Special Ghee Biryani, dosas, and unlimited breakfast. Order online via Zomato & Swiggy.",
  keywords: [
    "Krishna Veg Restaurant",
    "Pure Vegetarian Restaurant Pune",
    "Vegetarian Food Nigdi",
    "North Indian Restaurant Pune",
    "South Indian Restaurant Pune",
    "Chinese Vegetarian Food",
    "Krishna Special Biryani",
    "Dosa Pune",
    "Unlimited Breakfast Pune",
    "Vegetarian Restaurant Pimpri Chinchwad",
    "Family Restaurant Nigdi",
    "Pure Veg Restaurant",
    "Zomato Restaurant Pune",
    "Swiggy Restaurant Pune",
    "Best Vegetarian Food Pune",
  ],
  authors: [{ name: "Krishna Veg Restaurant" }],
  creator: "Krishna Veg Restaurant",
  publisher: "Krishna Veg Restaurant",

  // Open Graph / Facebook
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://krishnavegrestaurant.com",
    siteName: "Krishna Veg Restaurant",
    title: "Krishna Veg Restaurant | Pure Vegetarian Dining in Nigdi, Pune",
    description:
      "Experience authentic pure vegetarian cuisine at Krishna Veg Restaurant in Nigdi, Pune. Famous for Krishna Special Ghee Biryani, dosas, and unlimited breakfast.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Krishna Veg Restaurant Logo",
      },
      {
        url: "/images/restaurant-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Krishna Veg Restaurant Interior",
      },
    ],
  },

  // Twitter
  twitter: {
    card: "summary_large_image",
    site: "@krishnavegpune",
    creator: "@krishnavegpune",
    title: "Krishna Veg Restaurant | Pure Vegetarian Dining in Nigdi, Pune",
    description:
      "Experience authentic pure vegetarian cuisine at Krishna Veg Restaurant in Nigdi, Pune. Famous for Krishna Special Ghee Biryani, dosas, and unlimited breakfast.",
    images: ["/images/logo.png"],
  },

  // Additional metadata
  category: "Restaurant",
  classification: "Pure Vegetarian Restaurant",

  // Robots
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

  // Verification
  verification: {
    google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },

  // App-specific
  applicationName: "Krishna Veg Restaurant",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fb923c" },
    { media: "(prefers-color-scheme: dark)", color: "#ea580c" },
  ],

  // Manifest
  manifest: "/manifest.json",

  // Icons
  icons: {
    icon: [
      { url: "/images/logo.png" },
      { url: "/images/logo.png", sizes: "16x16", type: "image/png" },
      { url: "/images/logo.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/images/logo.png",
    apple: [
      { url: "/images/logo.png" },
      { url: "/images/logo.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/images/logo.png",
      },
    ],
  },

  // Additional structured data can be added via JSON-LD in the component
  other: {
    "business:contact_data:street_address":
      "Plot No 166, Sector 25, Appu Ghar Road",
    "business:contact_data:locality": "Nigdi Pradhikaran",
    "business:contact_data:region": "Maharashtra",
    "business:contact_data:postal_code": "411044",
    "business:contact_data:country_name": "India",
    "business:contact_data:phone_number": "+91-9876543210",
    "business:contact_data:email": "info@krishnaveg.com",
    "place:location:latitude": "18.6298",
    "place:location:longitude": "73.7997",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
