
'use client';

import { useEffect, useState } from 'react';

export default function GaleriePage() {
  const [language, setLanguage] = useState<'de' | 'ro'>('de');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('ttom-language');

    if (savedLanguage === 'ro' || savedLanguage === 'de') {
      setLanguage(savedLanguage);
    }

    const handleLanguageChange = (event: Event) => {
      const customEvent = event as CustomEvent<'de' | 'ro'>;
      setLanguage(customEvent.detail);
    };

    window.addEventListener('ttom-language-change', handleLanguageChange);

    return () => {
      window.removeEventListener('ttom-language-change', handleLanguageChange);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#071b18] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-green-500/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

          <a href="/" className="text-lg sm:text-2xl font-bold font-serif">
            TTOM <span className="text-green-500">INNSBRUCK</span>
          </a>

          <a
            href="/"
            className="text-sm sm:text-base text-green-400 hover:text-green-300 transition"
          >
            {language === 'de' ? '← Zurück' : '← Înapoi'}
          </a>

        </div>
      </header>

      {/* INTRO GALERIE */}
      <section className="px-4 sm:px-6 pt-16 sm:pt-24 pb-12 text-center">

        <p className="text-green-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold mb-4">
          TTOM INNSBRUCK
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          {language === 'de' ? 'Unsere Galerie' : 'Galeria noastră'}
        </h1>

        <div className="w-24 h-1 bg-green-500 rounded-full mx-auto mb-6" />

        <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
          {language === 'de'
            ? 'Einblicke in unsere tägliche Arbeit – Umzüge, Möbeltransporte und Entrümpelungen. Zuverlässig, sorgfältig und professionell.'
            : 'Imagini din activitatea noastră zilnică – mutări, transporturi de mobilier și debarasări. Cu seriozitate, grijă și profesionalism.'}
        </p>

      </section>

      

{/* CATEGORII GALERIE */}
<section className="px-4 sm:px-6 pb-20">
  <div className="max-w-6xl mx-auto">

    {/* TITLU CATEGORII */}
    <div className="text-center mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-3">
        {language === 'de'
          ? 'Einblicke in unsere Arbeit'
          : 'Imagini din activitatea noastră'}
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto">
        {language === 'de'
          ? 'Entdecken Sie unsere Arbeit und erhalten Sie einen Einblick in unsere täglichen Leistungen.'
          : 'Descoperiți activitatea noastră și vedeți o parte din serviciile pe care le realizăm zi de zi.'}
      </p>
    </div>
</div>
    
{/* CARDURI CATEGORII */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

  {/* UMZÜGE */}
  <div className="group overflow-hidden rounded-2xl border border-green-500/20 bg-linear-to-br from-[#12352b] to-[#071b18] hover:border-green-500/60 transition-all duration-300">

    <div className="aspect-16/10 overflow-hidden bg-black/30">
      <img
        src="/galerie/IMG-20261207-WA0005.jpg"
        alt="Montierter Kleiderschrank – TTOM Innsbruck"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    <div className="p-7 sm:p-9">
      <h3 className="text-xl sm:text-2xl font-bold mb-3">
        {language === 'de' ? 'Umzüge' : 'Mutări'}
      </h3>

      <p className="text-gray-300 leading-relaxed">
        {language === 'de'
          ? 'Professionelle Umzüge mit Sorgfalt, Aufmerksamkeit und zuverlässiger Organisation.'
          : 'Mutări realizate cu grijă, atenție și organizare profesională.'}
      </p>
    </div>
  </div>

  {/* MÖBELTRANSPORTE */}
  <div className="group overflow-hidden rounded-2xl border border-green-500/20 bg-linear-to-br from-[#12352b] to-[#071b18] hover:border-green-500/60 transition-all duration-300">

    <div className="grid grid-cols-2 aspect-16/10 bg-black/30">
      <img
        src="/galerie/IMG-20261207-WA0006.jpg"
        alt="Sorgfältig verpackte Möbel – TTOM Innsbruck"
        className="w-full h-full object-cover"
      />
      <img
        src="/galerie/IMG-20261207-WA0007.jpg"
        alt="Verpackte Möbel für den Transport – TTOM Innsbruck"
        className="w-full h-full object-cover border-l border-green-500/20"
      />
    </div>

    <div className="p-7 sm:p-9">
      <h3 className="text-xl sm:text-2xl font-bold mb-3">
        {language === 'de' ? 'Möbeltransporte' : 'Transport mobilier'}
      </h3>

      <p className="text-gray-300 leading-relaxed">
        {language === 'de'
          ? 'Sicherer Transport von Möbeln. Sorgfältig verpackt und zuverlässig transportiert.'
          : 'Transport sigur de mobilier, ambalat cu grijă și pregătit pentru deplasare.'}
      </p>
    </div>
  </div>

  {/* ENTRÜMPELUNGEN */}
  <div className="group overflow-hidden rounded-2xl border border-green-500/20 bg-linear-to-br from-[#12352b] to-[#071b18] hover:border-green-500/60 transition-all duration-300">

    <div className="relative aspect-16/10 overflow-hidden bg-black">
      <video
        controls
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      >
        <source
          src="/galerie/VID-20261205-WA0002.mp4"
          type="video/mp4"
        />
        {language === 'de'
          ? 'Ihr Browser unterstützt dieses Video nicht.'
          : 'Browserul nu acceptă acest videoclip.'}
      </video>
    </div>

    <div className="p-7 sm:p-9">
      <h3 className="text-xl sm:text-2xl font-bold mb-3">
        {language === 'de' ? 'Entrümpelungen' : 'Debarasări'}
      </h3>

      <p className="text-gray-300 leading-relaxed">
        {language === 'de'
          ? 'Einblicke in unsere Räumungsarbeiten – sorgfältig und zuverlässig durchgeführt.'
          : 'Imagini din lucrările noastre de debarasare, realizate cu grijă și seriozitate.'}
      </p>
    </div>
  </div>

  {/* UNSER TRANSPORT */}
  <div className="group overflow-hidden rounded-2xl border border-green-500/20 bg-linear-to-br from-[#12352b] to-[#071b18] hover:border-green-500/60 transition-all duration-300">

    <div className="aspect-16/10 flex items-center justify-center bg-black/30">
      <div className="text-center">
        <span className="text-5xl text-[#d5b36b]">▣</span>
        <p className="text-gray-500 text-sm mt-3">
          {language === 'de'
            ? 'Weitere Fotos folgen'
            : 'Urmează fotografii noi'}
        </p>
      </div>
    </div>

    <div className="p-7 sm:p-9">
      <h3 className="text-xl sm:text-2xl font-bold mb-3">
        {language === 'de' ? 'Unser Transport' : 'Transportul nostru'}
      </h3>

      <p className="text-gray-300 leading-relaxed">
        {language === 'de'
          ? 'Einblicke in unsere Fahrzeuge, Transporte und tägliche Arbeit.'
          : 'Imagini cu autovehiculele, transporturile și activitatea noastră zilnică.'}
      </p>
    </div>
  </div>

</div>

</section>

      <footer className="border-t border-green-500/20 py-8 px-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} TTOM Innsbruck. All rights reserved.
      </footer>

    </main>
  );
}
