
'use client';

import { useEffect, useState } from 'react';

export default function ImpressumPage() {
  const [language, setLanguage] = useState<'de' | 'ro'>('de');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('ttom-language');

    if (savedLanguage === 'ro' || savedLanguage === 'de') {
      setLanguage(savedLanguage);
    }

    function handleLanguageChange(event: Event) {
      const customEvent = event as CustomEvent<'de' | 'ro'>;
      setLanguage(customEvent.detail);
    }

    window.addEventListener('ttom-language-change', handleLanguageChange);

    return () => {
      window.removeEventListener('ttom-language-change', handleLanguageChange);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#071b18] text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <a
          href="/"
          className="text-green-400 hover:text-green-300 transition"
        >
          {language === 'de'
            ? '← Zurück zur Startseite'
            : '← Înapoi la pagina principală'}
        </a>

        <h1 className="text-4xl md:text-5xl font-bold mt-10 mb-4">
          {language === 'de' ? 'Impressum' : 'Informații legale'}
        </h1>

        <div className="w-24 h-1 bg-green-500 rounded-full mb-10" />

        <section className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-green-400 mb-2">
              {language === 'de' ? 'Unternehmensangaben' : 'Datele companiei'}
            </h2>
            <p>TTOM Innsbruck</p>
            <p>{language === 'de' ? 'Inhaber:' : 'Administrator:'} Zaharia Cristian-Tom</p>
            <p>Dörferstraße 20, Tür 1</p>
            <p>6063 Rum, Österreich</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-green-400 mb-2">
              {language === 'de' ? 'Kontakt' : 'Contact'}
            </h2>
            <p>
              {language === 'de' ? 'Telefon:' : 'Telefon:'}{' '}
              <a href="tel:+436605056709" className="hover:text-green-400">
                +43 660 5056709
              </a>
            </p>
            <p>
              E-Mail:{' '}
              <a
                href="mailto:ttransport.austria@gmail.com"
                className="hover:text-green-400"
              >
                ttransport.austria@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-green-400 mb-2">
              {language === 'de' ? 'Gewerbeangaben' : 'Datele autorizației comerciale'}
            </h2>
            <p>GISA-Zahl: 40356525</p>
            <p>
              {language === 'de' ? 'Gewerbestandort:' : 'Sediul activității:'}{' '}
              6063 Rum, Österreich
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-green-400 mb-2">
              {language === 'de' ? 'Unternehmensgegenstand' : 'Obiectul de activitate'}
            </h2>
            <p>
              {language === 'de'
                ? 'Güterbeförderung mit Kraftfahrzeugen oder Kraftfahrzeugen mit Anhängern im Rahmen der eingetragenen Gewerbeberechtigung.'
                : 'Transportul de mărfuri cu autovehicule sau cu autovehicule cu remorci, în limitele autorizației comerciale înregistrate.'}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-green-400 mb-2">
              {language === 'de'
                ? 'Verantwortlich für den Inhalt'
                : 'Responsabil pentru conținut'}
            </h2>
            <p>Zaharia Cristian-Tom</p>
            <p>Dörferstraße 20, Tür 1, 6063 Rum, Österreich</p>
          </div>
        </section>

        <p className="text-gray-400 text-sm mt-8">
          © {new Date().getFullYear()} TTOM Innsbruck.{' '}
          {language === 'de'
            ? 'Alle Rechte vorbehalten.'
            : 'Toate drepturile rezervate.'}
        </p>
      </div>
    </main>
  );
}

