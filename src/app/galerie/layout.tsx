
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Entdecken Sie Bilder und Videos unserer Umzüge, Möbeltransporte und Transportdienstleistungen von TTOM Innsbruck.",

  alternates: {
    canonical: "https://ttransport.at/galerie",
  },

  openGraph: {
    title: "Galerie | TTOM Innsbruck",
    description:
      "Einblicke in unsere Umzüge, Möbeltransporte und Transportdienstleistungen in Innsbruck und Tirol.",
    url: "https://ttransport.at/galerie",
  },
};

export default function GalerieLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
