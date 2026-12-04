
'use client';

import { useEffect, useState } from 'react';


type ConsentChoice = {
  necessary: true;
  googleMaps: boolean;
  herold: boolean;
  date: string;
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [language, setLanguage] = useState<'de' | 'ro'>('de');
  const [showSettings, setShowSettings] = useState(false);
const [googleMaps, setGoogleMaps] = useState(false);
const [herold, setHerold] = useState(false);

 useEffect(() => {
  const saved = localStorage.getItem('ttom-cookie-consent');

  if (!saved) {
    setVisible(true);
  }

  function handleLanguageChange(event: Event) {
    const customEvent = event as CustomEvent<'de' | 'ro'>;
    setLanguage(customEvent.detail);
  }

  window.addEventListener('ttom-language-change', handleLanguageChange);
  function handleOpenCookieSettings() {
  setVisible(true);
}

window.addEventListener(
  'ttom-open-cookie-settings',
  handleOpenCookieSettings
);

  return () => {
  window.removeEventListener('ttom-language-change', handleLanguageChange);

  window.removeEventListener(
    'ttom-open-cookie-settings',
    handleOpenCookieSettings
  );
};
}, []);
  function saveConsent(
  maps: boolean,
  heroldReviews: boolean
) {
  const consent: ConsentChoice = {
    necessary: true,
    googleMaps: maps,
    herold: heroldReviews,
    date: new Date().toISOString(),
  };

  localStorage.setItem(
    'ttom-cookie-consent',
    JSON.stringify(consent)
  );

  window.dispatchEvent(new Event('ttom-consent-updated'));
  setVisible(false);
  setShowSettings(false);
}

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-9999 p-3 sm:p-5">
      <div className="max-w-4xl mx-auto bg-gray-950 border border-gray-700 rounded-2xl shadow-2xl p-5 sm:p-6">

        <h2 className="text-white text-lg sm:text-xl font-bold mb-2">
          {language === 'de' ? 'Cookie-Einstellungen' : 'Setări cookie-uri'}
        </h2>

       <p className="text-gray-300 text-sm leading-relaxed mb-5">
  {language === 'de'
    ? 'Wir verwenden notwendige Speicherfunktionen für den Betrieb unserer Website. Externe Inhalte wie Google Maps und Herold-Bewertungen werden erst nach Ihrer Zustimmung geladen. Sie können Ihre Auswahl jederzeit ändern.'
    : 'Folosim funcții de stocare strict necesare pentru funcționarea site-ului. Conținutul extern, precum Google Maps și recenziile Herold, va fi încărcat numai după acordul dumneavoastră. Vă puteți modifica oricând opțiunea.'}
</p>

        <div className="flex flex-col sm:flex-row gap-3">

          <button
            onClick={() => saveConsent(true, true)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl transition-colors"
          >
          {language === 'de' ? 'Alle akzeptieren' : 'Acceptă toate'}
          </button>

          <button
           onClick={() => saveConsent(false, false)}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-xl transition-colors"
          >
            {language === 'de' ? 'Nur notwendige' : 'Doar cele necesare'}
          </button>

        </div>

      </div>
    </div>
  );
}
