import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { BOUTIQUE_CONFIG } from "@/config/boutique";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#641E36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BOUTIQUE_CONFIG.brand.siteUrl),
  title: "Madam Sa Boutique | Fashion Boutique in Old Panvel, Maharashtra",
  description:
    "Discover timeless fashion inspiration and elegant style at Madam Sa Boutique, located in MCCH Society, Old Panvel, Maharashtra. Explore our fashion gallery and find directions to our boutique.",
  keywords: [
    "Madam Sa Boutique",
    "Fashion boutique in Panvel",
    "Boutique in Old Panvel",
    "Fashion boutique Maharashtra",
    "Boutique in Raigad",
    "Indian fashion inspiration",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BOUTIQUE_CONFIG.brand.siteUrl,
    siteName: "Madam Sa Boutique",
    title: "Madam Sa Boutique | Fashion Boutique in Old Panvel, Maharashtra",
    description:
      "Discover timeless fashion inspiration and elegant style at Madam Sa Boutique, located in MCCH Society, Old Panvel, Maharashtra. Explore our fashion gallery and find directions to our boutique.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Madam Sa Boutique — Elegance in Every Detail, Old Panvel, Maharashtra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Madam Sa Boutique | Fashion Boutique in Old Panvel, Maharashtra",
    description:
      "Discover timeless fashion inspiration and elegant style at Madam Sa Boutique in Old Panvel, Maharashtra.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-ivory text-espresso font-sans selection:bg-wine selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
