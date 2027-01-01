
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Umzüge & Möbeltransporte – Galerie",
  description:
    "Entdecken Sie Bilder und Videos unserer Umzüge, Möbeltransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",

  alternates: {
    canonical: "https://ttransport.at/galerie",
  },

  openGraph: {
    title: "Umzüge & Möbeltransporte – Galerie | TTOM Innsbruck",
    description:
      "Bilder und Videos unserer Umzüge, Möbeltransporte, Gütertransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",
    url: "https://ttransport.at/galerie",
    siteName: "TTOM Innsbruck",
    locale: "de_AT",
    type: "website",
    images: [
      {
        url: "/TTOM Innsbruck Moving Transport Logo (1).png",
        width: 1672,
        height: 941,
        alt: "TTOM Innsbruck – Umzüge und Transporte",
      },
    ],
  },
};

export default function GalerieLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
