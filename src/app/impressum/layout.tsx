
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Impressum und Unternehmensinformationen von TTOM Innsbruck, Ihrem Transportdienstleister in Tirol.",

 alternates: {
  canonical: "https://ttransport.at/impressum",
},

  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
  title: "Impressum | TTOM Innsbruck",
  description:
    "Impressum und Unternehmensinformationen von TTOM Innsbruck, Ihrem Transportdienstleister in Tirol.",
  url: "https://ttransport.at/impressum",
  siteName: "TTOM Innsbruck",
  locale: "de_AT",
  type: "website",
},
};

export default function ImpressumLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
