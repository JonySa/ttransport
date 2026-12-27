

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import CookieConsent from "./components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ttransport.at"),

  title: {
   default: "TTOM Innsbruck | Umzüge, Transporte & Entrümpelung",
    template: "%s | TTOM Innsbruck",
  },

description:
  "TTOM Innsbruck – Ihr zuverlässiger Partner für Privatumzüge, Firmenumzüge, Möbeltransporte, Gütertransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",

  alternates: {
    canonical: "https://ttransport.at/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
   title: "TTOM Innsbruck | Umzüge, Transporte & Entrümpelungen",
description:
  "Professionelle Privatumzüge, Firmenumzüge, Möbeltransporte, Gütertransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",
    url: "https://ttransport.at/",
    siteName: "TTOM Innsbruck",
    locale: "de_AT",
    type: "website",
    images: [
  {
    url: "/TTOM%20Innsbruck%20Moving%20Transport%20Logo%20(1).png",
    width: 1672,
    height: 941,
    type: "image/png",
    alt: "TTOM Innsbruck – Umzüge und Transporte",
  },
],
    
  },

  twitter: {
    card: "summary_large_image",
  title: "TTOM Innsbruck | Umzüge & Transporte",
description:
  "Professionelle Umzüge, Möbeltransporte, Gütertransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",
    images: [
  "/TTOM%20Innsbruck%20Moving%20Transport%20Logo%20(1).png",
],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {

  
return (
  <html lang="de">
    <body className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "MovingCompany",

  "@id": "https://ttransport.at/#organization",
  name: "TTOM Innsbruck",
  legalName: "Zaharia Cristian-Tom",
  url: "https://ttransport.at",

  description:
    "TTOM Innsbruck – Ihr zuverlässiger Partner für Privatumzüge, Firmenumzüge, Möbeltransporte, Spedition, Gütertransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",

  logo: "https://ttransport.at/TTOM%20Innsbruck%20Moving%20Transport%20Logo%20(1).png",
  image: "https://ttransport.at/TTOM%20Innsbruck%20Moving%20Transport%20Logo%20(1).png",

  telephone: "+43 660 5056709",
  email: "ttransport.austria@gmail.com",

  address: {
    "@type": "PostalAddress",
    streetAddress: "Dörferstraße 20, Tür 1",
    postalCode: "6063",
    addressLocality: "Rum",
    addressCountry: "AT",
  },

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+43 660 5056709",
    email: "ttransport.austria@gmail.com",
    contactType: "customer service",
    availableLanguage: ["German", "Romanian"],
  },

  areaServed: [
    {
      "@type": "City",
      name: "Innsbruck",
    },
    {
      "@type": "AdministrativeArea",
      name: "Tirol",
    },
    {
      "@type": "Country",
      name: "Austria",
    },
  ],

  knowsAbout: [
    "Umzüge",
    "Privatumzüge",
    "Möbeltransporte",
    "Spedition",
    "Gütertransporte",
    "Entrümpelungen",
    "Kellerentrümpelungen",
    "Wohnungsräumungen",
    "Transport gebrauchter Haushaltsgeräte",
  ],
}),
        }}
      />

     {children}

<CookieConsent />

<Analytics />
<SpeedInsights />
    </body>
  </html>
);

}
