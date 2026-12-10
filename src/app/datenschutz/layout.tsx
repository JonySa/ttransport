
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Informationen zum Datenschutz und zur Verarbeitung personenbezogener Daten auf der Website von TTOM Innsbruck.",

  alternates: {
  canonical: "https://ttransport.at/datenschutz",
},

  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
  title: "Datenschutzerklärung | TTOM Innsbruck",
  description:
    "Informationen zum Datenschutz und zur Verarbeitung personenbezogener Daten auf der Website von TTOM Innsbruck.",
  url: "https://ttransport.at/datenschutz",
  siteName: "TTOM Innsbruck",
  locale: "de_AT",
  type: "website",
},
};

export default function DatenschutzLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
