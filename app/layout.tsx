import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
});

const SITE_URL = "https://woodlandflooring.com.my";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Woodland Flooring — SPC & Rigid Core Vinyl Flooring Kuching, Sarawak",
    template: "%s | Woodland Flooring",
  },
  description:
    "Woodland Flooring Company supplies and installs SPC click-lock and luxury rigid core vinyl flooring in Kuching, Sarawak. Waterproof, termite proof, scratch resistant — visit our Batu Kitang showroom.",
  keywords: [
    "SPC flooring Kuching",
    "vinyl flooring Sarawak",
    "rigid core flooring Kuching",
    "waterproof flooring Kuching",
    "flooring installer Kuching",
    "SPC click lock Sarawak",
    "RCF flooring",
    "lantai SPC Kuching",
    "Woodland Flooring Company",
    "Batu Kitang flooring",
  ],
  authors: [{ name: "Woodland Flooring Company" }],
  creator: "Woodland Flooring Company",
  publisher: "Woodland Flooring Company",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: SITE_URL,
    siteName: "Woodland Flooring Company",
    title:
      "Woodland Flooring — SPC & Rigid Core Vinyl Flooring Kuching, Sarawak",
    description:
      "Supplier and installer of SPC click-lock and luxury rigid core vinyl flooring in Kuching, Sarawak. Waterproof, termite proof, scratch resistant. Visit our Batu Kitang showroom.",
    images: [
      {
        url: "https://woodlandflooring.com.my/woodlandflooring.jpg",
        width: 800,
        height: 800,
        alt: "Woodland Flooring Company — SPC & Rigid Core Flooring Kuching",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Woodland Flooring — SPC & Rigid Core Vinyl Flooring Kuching",
    description:
      "Waterproof SPC and rigid core vinyl flooring supplier and installer in Kuching, Sarawak.",
    images: ["https://woodlandflooring.com.my/woodlandflooring.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-MY"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-parchment text-espresso">
        {children}
      </body>
    </html>
  );
}
