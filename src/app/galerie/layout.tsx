
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Umzüge & Möbeltransporte – Galerie",
  description:
    "Sehen Sie echte Bilder und Videos unserer Umzüge, Möbeltransporte, Gütertransporte und Entrümpelungen. Einblicke in die Arbeit von TTOM Innsbruck in Tirol und österreichweit auf Anfrage.",

  alternates: {
    canonical: "https://ttransport.at/galerie",
  },

  openGraph: {
    title: "Umzüge & Möbeltransporte – Galerie | TTOM Innsbruck",
    description:
      "Bilder und Videos unserer Umzüge, Möbeltransporte, Gütertransporte und Entrümpelungen in Innsbruck, Tirol und österreichweit auf Anfrage.",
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
