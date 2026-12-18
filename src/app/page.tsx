
'use client';

import { useEffect, useState, useRef } from 'react';
import type { FormEvent } from 'react';
import Image from 'next/image';
import ConsentGate from "./components/ConsentGate";

function HeroldReviews() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const iframe = document.createElement('iframe');


    iframe.srcdoc = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <style>
        html, body {
          margin: 0;
          padding: 0;
          background: transparent;
          overflow: auto;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div id="herold-ratings"></div>

      <script src="https://www.herold.at/meinherold/getReviewsWidget.do?sid=2122682&type=XS"><\/script>

      <script>
        const colorHerold = () => {
          const elements = [...document.querySelectorAll('body *')];

          const matches = elements
            .filter(el => el.children.length === 0 &&
              el.textContent.trim().startsWith('TTOM Innsbruck'));

          if (matches.length > 0) {
            const band = matches[0].parentElement;

            band.style.backgroundColor = '#FFD500';
            band.style.color = '#30383b';
            band.style.width = '100%';
            band.style.boxSizing = 'border-box';
            band.style.padding = '4px 6px';
band.style.fontSize = '13px';
band.style.lineHeight = '1.2';
band.style.fontWeight = 'bold';

            return true;
          }

          return false;
        };

        const observer = new MutationObserver(() => {
          if (colorHerold()) observer.disconnect();
        });

        observer.observe(document.body, {
          childList: true,
          subtree: true
        });

        setTimeout(colorHerold, 500);
        setTimeout(colorHerold, 1500);
        setTimeout(() => observer.disconnect(), 8000);
      <\/script>
    </body>
  </html>
`;


    iframe.style.width = '100%';
    iframe.style.height = '260px';
    iframe.style.border = '0';
    iframe.style.background = 'transparent';

    container.appendChild(iframe);

    return () => {
      iframe.remove();
    };
  }, []);

  return <div ref={containerRef} className="w-full" />;
}

type Language = 'de' | 'ro';

const translations = {
  de: {
    nav: {
      home: 'Startseite',
      services: 'Dienstleistungen',
      about: 'Über uns',
      gallery: 'Galerie',
      contact: 'Kontakt',
    },
    hero: {
      title: 'TTOM Innsbruck – Umzüge, Spedition & Entrümpelungen',
      subtitle:
        'Zuverlässige Umzüge, Möbeltransporte, Gütertransporte und professionelle Entrümpelungen. Wir sind in Innsbruck, Tirol und nach Vereinbarung in ganz Österreich für Sie da.',
      call: 'Jetzt anrufen',
      services: 'Unsere Dienstleistungen',
    },
   about: {
  title: 'Über TTOM Innsbruck – Ihr Umzugspartner',
      text:
        'Wir sind ein zuverlässiges und pünktliches Team in Innsbruck. Unsere Leistungen umfassen Umzüge, Spedition, Güter- und Möbeltransporte sowie den sicheren Transport schwerer und sperriger Gegenstände. Außerdem übernehmen wir Entrümpelungen von Kellern, Untergeschossen, Dachböden und Wohnungen. Auf Wunsch bieten wir auch geprüfte gebrauchte Elektrogeräte an. Kontaktieren Sie uns für ein unverbindliches Angebot.',
    },

    services: {
      title: 'Umzüge, Transporte & Entrümpelungen in Innsbruck',
      moving: 'Umzugsunternehmen & Möbeltransporte',
      movingItems: [
        'Privatumzüge und Wohnungsumzüge in Innsbruck und Tirol',
        'Hausumzüge und Möbeltransporte',
        'Transport von Elektrogeräten und Haushaltsgeräten',
        'Haushaltstransporte und Möbeltransporte',
        'Möbelabholung und Möbellieferung',
      ],
      freight: 'Gütertransporte & Transportservice',
      freightItems: [
        'Gütertransporte in Innsbruck und ganz Tirol',
        'Waren- und Stückguttransporte',
        'Transport von Haushaltsgegenständen',
        'Abholung und Zustellung von Waren',
        'Österreichweite Transporte nach Vereinbarung',
      ],
      clearing: 'Entrümpelung & Haushaltsauflösung',
      clearingItems: [
        'Kellerentrümpelung in Innsbruck und Umgebung',
        'Räumung von Untergeschossen',
        'Dachbodenentrümpelung und Dachbodenräumung',
        'Wohnungsräumungen und Haushaltsauflösungen',
        'Abtransport nicht mehr benötigter Gegenstände',
      ],
      heavy: 'Schwere Möbel & sperrige Gegenstände',
      heavyItems: [
        'Transport von Kühlschränken',
        'Transport von Waschmaschinen',
        'Transport von Sofas und Schränken',
        'Transport schwerer Möbel',
        'Transport sperriger Haushaltsgeräte',
      ],
      appliances: 'Gebrauchte Elektro- und Haushaltsgeräte',
      applianceItems: [
        'Geprüfte gebrauchte Kühlschränke',
        'Gebrauchte Waschmaschinen',
        'Gebrauchte Herde und Öfen',
        'Weitere gebrauchte Haushaltsgeräte',
        'Lieferung nach Vereinbarung',


      ],
      why: 'Warum TTOM Innsbruck wählen?',
      whyItems: [
        'Faire und transparente Preise',
        'Zuverlässigkeit und Pünktlichkeit',
        'Schneller und sicherer Transport',
        'Sorgfältiger Umgang mit Gegenständen',
        'Flexible Terminvereinbarung',
      ],
      whyDescriptions: [
        'Transparente und faire Angebote.',
        'Wir legen Wert auf Pünktlichkeit.',
        'Sorgfältiger Umgang mit Ihren Gegenständen.',
        'Termine nach Vereinbarung.',
        'Wir nehmen uns Zeit für Ihre Wünsche.',
      ],
    },
    quote: {
      title: 'Angebot anfordern',
      subtitle: 'Füllen Sie das Formular aus. Wir melden uns bei Ihnen.',
      email: 'E-Mail',
      service: 'Gewünschte Dienstleistung',
      choose: 'Bitte auswählen',
      services: [
        'Umzüge & Möbeltransporte',
        'Spedition & Gütertransporte',
        'Entrümpelungen & Räumungen',
        'Schwertransporte',
        'Gebrauchte Elektrogeräte',
      ],
      pickup: 'Abholort',
      destination: 'Zielort',
      date: 'Wunschtermin',
      details: 'Weitere Informationen',
      placeholder: 'Beschreiben Sie Ihren Transport...',
      submit: 'Angebot anfordern',
    },
    gallery: 'Galerie',
    currentImage: 'Aktuelles Bild',
    previous: 'Zurück',
    next: 'Weiter',
    reviews: 'Kundenbewertungen',
    contact: 'Kontaktieren Sie uns',
    address: 'Adresse',
    hours: 'Öffnungszeiten',
    days: 'Montag – Samstag: 08:00 – 17:00',
    formTitle: 'Nachricht senden',
    name: 'Name',
    phone: 'Telefon',
    message: 'Nachricht',
    send: 'Nachricht senden',
    sent: 'Nachricht gesendet!',
    error: 'Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',
    footer: 'Schneller und sicherer Transport. Umzüge ohne Stress.',
    links: 'Links',
    rights: 'Alle Rechte vorbehalten.',
  },

  ro: {
    nav: {
      home: 'Acasă',
      services: 'Servicii',
      about: 'Despre noi',
      gallery: 'Galerie',
      contact: 'Contact',
    },
    hero: {
      title: 'TTOM Innsbruck – Mutări, Transport și Debarasări',
      subtitle:
        'Mutări, transport de mobilă și marfă, servicii de expediție și debarasări profesionale. Suntem disponibili în Innsbruck, Tirol și, la cerere, în toată Austria.',
      call: 'Sună acum',
      services: 'Serviciile noastre',
    },
    about: {
      title: 'Despre TTOM Innsbruck – Partenerul tău pentru mutări',
      text:
        'Suntem o echipă serioasă și punctuală din Innsbruck. Oferim servicii de mutări, expediții, transport de marfă și mobilier, precum și transportul obiectelor grele și voluminoase. Ne ocupăm și de debarasarea pivnițelor, subsolurilor, podurilor și locuințelor. De asemenea, oferim electrocasnice second-hand verificate, la cerere. Contactează-ne pentru o ofertă fără obligații.',
    },
    services: {
      title: 'Mutări, transport și debarasări în Innsbruck',
      moving: 'Mutări și transport mobilier',
      movingItems: [
        'Mutări de apartamente și case',
        'Transport mobilier',
        'Transport electrocasnice',
        'Transport obiecte casnice',
        'Ridicare și livrare mobilier',
      ],
      freight: 'Spediție și transport marfă',
      freightItems: [
        'Transport de marfă',
        'Transport de bunuri și colete',
        'Transport obiecte casnice',
        'Ridicare și livrare',
        'Transport la cerere',
      ],
      clearing: 'Debarasări și evacuări',
      clearingItems: [
        'Debarasare pivnițe',
        'Debarasare subsoluri',
        'Debarasare poduri',
        'Debarasare apartamente și locuințe',
        'Evacuarea obiectelor de care nu mai ai nevoie',
      ],
      heavy: 'Transport obiecte grele',
      heavyItems: [
        'Frigidere',
        'Mașini de spălat',
        'Canapele și dulapuri',
        'Mobilier greu',
        'Electrocasnice voluminoase',
      ],
      appliances: 'Electrocasnice second-hand',
      applianceItems: [
        'Frigidere verificate',
        'Mașini de spălat',
        'Aragazuri și cuptoare',
        'Alte aparate electrocasnice',
        'Livrare la cerere',
      ],
      why: 'De ce să alegi TTOM Innsbruck?',
      whyItems: [
        'Prețuri corecte și transparente',
        'Seriozitate și punctualitate',
        'Transport rapid și sigur',
        'Manipularea atentă a obiectelor',
        'Programări flexibile',
      ],
      whyDescriptions: [
        'Oferte transparente și prețuri corecte.',
        'Punem accent pe punctualitate și seriozitate.',
        'Manipulăm cu grijă bunurile dumneavoastră.',
        'Programări flexibile, la înțelegere.',
        'Acordăm atenție dorințelor și nevoilor dumneavoastră.',
      ],
    },
    quote: {
      title: 'Solicită o ofertă',
      subtitle: 'Completează formularul și te vom contacta.',
      email: 'E-mail',
      service: 'Serviciul dorit',
      choose: 'Alege serviciul',
      services: [
        'Mutări și transport mobilier',
        'Expediții și transport marfă',
        'Debarasări și evacuări',
        'Transport obiecte grele',
        'Electrocasnice second-hand',
      ],
      pickup: 'Locul de preluare',
      destination: 'Destinația',
      date: 'Data dorită',
      details: 'Informații suplimentare',
      placeholder: 'Descrie transportul de care ai nevoie...',
      submit: 'Solicită o oferta',
    },
    gallery: 'Galerie',
    currentImage: 'Imaginea curentă',
    previous: 'Anterior',
    next: 'Următor',
    reviews: 'Recenzii clienți',
    contact: 'Contactează-ne',
    address: 'Adresă',
    hours: 'Program',
    days: 'Luni – Sâmbătă: 08:00 – 17:00',
    formTitle: 'Trimite un mesaj',
    name: 'Nume',
    phone: 'Telefon',
    message: 'Mesaj',
    send: 'Trimite mesaj',
    sent: 'Mesaj trimis!',
    error: 'Mesajul nu a putut fi trimis. Încearcă din nou.',
    footer: 'Transport rapid și sigur. Mutări fără stres.',
    links: 'Link-uri',
    rights: 'Toate drepturile rezervate.',
  },
};

const galleryImages = [
  '/poza1.webp',
  '/poza2.webp',
  '/poza3.webp',
  '/poza7.webp',
];


const serviceCards = [
  {
    key: 'moving',
    image: '/duba.webp',
    alt: 'Umzugsunternehmen in Innsbruck – Umzüge und Möbeltransporte mit TTOM Innsbruck',
  },
  {
    key: 'freight',
    image: '/poza04.jpeg',
    alt: 'Gütertransporte und Warenlieferungen in Innsbruck und Tirol',
  },
  {
    key: 'clearing',
    image: '/debarasari-beci.jpg',
    alt: 'Kellerentrümpelung und Haushaltsräumung in Innsbruck und Umgebung',
  },
  {
    key: 'heavy',
    image: '/mobilier-greu.jpg',
    alt: 'Transport schwerer Möbel und sperriger Gegenstände in Tirol',
  },
  {
    key: 'appliances',
    image: '/masina de spalat.png',
    alt: 'Gebrauchte Waschmaschinen und Elektrogeräte mit Lieferung nach Vereinbarung',
  },
];



function WhyUsCard({
  icon,
  title,
  description,
  index,
}: {
  icon: string;
  title: string;
  description: string;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      style={{

        opacity: 1,
        transform: 'translateX(0)',
        transition: 'none',

      }}
      className="bg-linear-to-br from-[#12352b] to-[#071b18] border border-green-500/20 rounded-2xl p-7 text-center shadow-xl hover:border-green-500/60 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-green-600/20 border border-green-500 flex items-center justify-center">
        <span className="text-4xl font-bold text-green-400">
          {icon}
        </span>
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
        {title}
      </h3>

      <p className="text-gray-300 leading-relaxed">
        {description}
      </p>
    </article>
  );
}



export default function Home() {
  const [currentLang, setCurrentLang] = useState<Language>('de');
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [sending, setSending] = useState(false);
  const [showGoogleMap, setShowGoogleMap] = useState(false);

  const t = translations[currentLang];

  // Referința caruselului de servicii
  const servicesTrackRef = useRef<HTMLDivElement>(null);

  // Funcția pentru butoanele caruselului
  const scrollServices = (direction: number) => {
    const track = servicesTrackRef.current;
    if (!track) return;

    const card = track.querySelector('article');
    if (!card) return;

    const gap = 24;
    const distance = card.getBoundingClientRect().width + gap;

    if (
      direction === 1 &&
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 10
    ) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({
        left: direction * distance,
        behavior: 'smooth',
      });
    }
  };

  // Galerie: schimbarea automată a imaginilor
  useEffect(() => {
    const interval = setInterval(() => {
      setGalleryIndex((prev) => (prev + 1) % galleryImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Servicii: derularea automată a caruselului
  useEffect(() => {
    const interval = setInterval(() => {
      scrollServices(1);
    }, 4500);

    return () => clearInterval(interval);
  }, []);


  async function handleContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      service: (form.elements.namedItem('service') as HTMLSelectElement).value,
      pickup: (form.elements.namedItem('pickup') as HTMLInputElement).value,
      destination: (form.elements.namedItem('destination') as HTMLInputElement).value,
      date: (form.elements.namedItem('date') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    setSending(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Contact request failed');
      }

      alert(t.sent);
      form.reset();

    } catch (error) {
      console.error('Contact form error:', error);
      alert(t.error);

    } finally {
      setSending(false);
    }
  }





  return (
    <main className="min-h-screen text-black">

      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-green-500/30 shadow-lg">

        <div className="relative w-full px-4 sm:px-6">

          
<div className="min-h-[64px] flex items-center justify-between gap-3">

  {/* LOGO TTOM */}
  <a href="#home" className="flex flex-col justify-center whitespace-nowrap group">
    <span className="text-lg sm:text-xl font-extrabold tracking-[0.12em] text-white leading-none">
      TTOM
    </span>
    <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.35em] text-green-500 mt-0.5">
      INNSBRUCK
    </span>
    <span className="w-10 h-[2px] bg-green-500 mt-1 group-hover:w-full transition-all duration-300" />
  </a>

  {/* TELEFON ȘI PROGRAM – DESKTOP */}
  <div className="hidden sm:flex items-center gap-6 ml-auto mr-4">

    <a
      href="tel:+436605056709"
      className="flex items-center gap-2 text-white hover:text-green-400 transition"
    >
      <span className="text-xl text-green-500">☎</span>
      <span className="text-sm font-semibold">+43 660 5056709</span>
    </a>

    <div className="flex items-center gap-2 text-white">
      <span className="text-xl text-green-500">◷</span>
      <div className="flex flex-col">
        <span className="text-xs text-gray-400">
          {currentLang === 'de' ? 'Öffnungszeiten' : 'Program'}
        </span>
        <span className="text-sm font-semibold">
          {currentLang === 'de' ? 'Mo–Sa' : 'Lu–Sâ'} · 08:00–17:00
        </span>
      </div>
    </div>

  </div>

  {/* BUTOANE ÎN DREAPTA */}
  <div className="flex items-center gap-2">

    <button
      onClick={() => {
        setCurrentLang('ro');
        localStorage.setItem('ttom-language', 'ro');
        window.dispatchEvent(
          new CustomEvent('ttom-language-change', { detail: 'ro' })
        );
      }}
      aria-pressed={currentLang === 'ro'}
      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        currentLang === 'ro'
          ? 'bg-green-500 text-black'
          : 'border border-green-500 text-white'
      }`}
    >
      RO
    </button>

    <button
      onClick={() => {
        setCurrentLang('de');
        localStorage.setItem('ttom-language', 'de');
        window.dispatchEvent(
          new CustomEvent('ttom-language-change', { detail: 'de' })
        );
      }}
      aria-pressed={currentLang === 'de'}
      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        currentLang === 'de'
          ? 'bg-green-500 text-black'
          : 'border border-green-500 text-white'
      }`}
    >
      DE
    </button>

    <button
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label="Menü öffnen"
      aria-expanded={menuOpen}
      className="text-green-400 text-3xl px-2"
    >
      {menuOpen ? '×' : '☰'}
    </button>

  </div>
</div>


          {/* MENIU SUB BUTOANELE DIN DREAPTA */}
          {menuOpen && (
            <div className="absolute right-4 sm:right-6 top-full z-[100] w-52 bg-[#080d09]/95 backdrop-blur-xl rounded-xl shadow-2xl max-h-[70vh] overflow-y-auto">
              <nav className="flex flex-col p-2 gap-2 text-white text-sm font-semibold">
                {[
                  [t.nav.home, '#home'],
                  [t.nav.services, '#services'],
                  [t.nav.about, '#about'],
                  [t.nav.gallery, '/galerie'],
                  [t.nav.contact, '#contact'],

                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="px-3 py-2 rounded-lg hover:bg-green-900/40 hover:text-green-400 transition"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          )}

        </div>
      </header>

      <div className="ttom-page-background">


     
{/* POZA PRINCIPALĂ */}
<section id="home" className="text-white overflow-visible">

  <div className="relative w-full max-w-7xl mx-auto">

    <Image
  src="/TTOM Innsbruck Moving Transport Logo (1).png"
  alt="TTOM Innsbruck – Umzüge und Transporte"
  width={1672}
  height={941}
  priority
  fetchPriority="high"
  sizes="(max-width: 1280px) 100vw, 1280px"
  className="block w-full h-auto"
/>

    {/* TEXT ȘI BUTOANE PESTE POZĂ */}
    <div className="absolute bottom-[-125px] sm:bottom-[-55px] left-0 w-full px-3 pb-3 sm:px-6 sm:pb-6 pt-16 text-center bg-gradient-to-t from-black/95 via-black/70 to-transparent">
<h1 className="text-xl sm:text-2xl md:text-4xl font-extrabold leading-tight text-white mb-3 max-w-5xl mx-auto drop-shadow-lg">
  {t.hero.title}
</h1>
      <p
        className="text-[11px] sm:text-base md:text-lg font-bold leading-relaxed mb-3 sm:mb-5 max-w-6xl mx-auto"
        style={{
          color: "white",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {t.hero.subtitle}
      </p>

      {/* BUTOANE */}
      <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-4">
        <a
          href="tel:+436605056709"
          className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-base py-2 sm:py-3 px-3 sm:px-6 rounded-lg shadow-lg transition"
        >
          ☎ {t.hero.call}
        </a>

        <a
          href="#services"
          className="bg-green-800 hover:bg-green-900 text-white font-bold text-xs sm:text-base py-2 sm:py-3 px-3 sm:px-6 rounded-lg shadow-lg transition"
        >
          ➜ {t.hero.services}
        </a>
      </div>

      </div>
</div>

</section>




    
<section id="about" className="max-w-6xl mx-auto pt-40 sm:pt-24 pb-12 px-4">

  <div className="flex flex-col items-center text-center mb-8">

    {/* IDENTITATE TTOM */}
    <p className="text-green-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold mb-4">
      TTOM INNSBRUCK
    </p>

    {/* TITLU */}
    <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
      {t.about.title}
    </h2>

    {/* LINIE DECORATIVĂ */}
    <div className="w-24 h-1 bg-green-500 rounded-full mb-6" />

    {/* TELEFON ȘI PROGRAM – NUMAI MOBIL */}
    <div className="sm:hidden flex flex-nowrap items-center justify-center gap-3 text-white">

      <a
        href="tel:+436605056709"
        className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap hover:text-green-400 transition"
      >
        <span className="text-green-500">☎</span>
        +43 660 5056709
      </a>

      <span className="text-gray-500">|</span>

      <div className="flex items-center gap-2 text-sm whitespace-nowrap">
        <span className="text-green-500">◷</span>
        {currentLang === 'de' ? 'Mo–Sa' : 'Lu–Sâ'} · 08:00–17:00
      </div>

    </div>

  </div>

  {/* DESCRIERE */}
  <p className="text-sm sm:text-xl md:text-2xl font-semibold leading-relaxed text-center text-white">
    {t.about.text}
  </p>

</section>



        <section id="services" className="py-8 sm:py-20 px-6">
          <div className="max-w-7xl mx-auto">

            <div className="flex flex-col items-center mb-6 sm:mb-12 text-center">

              <p className="text-green-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold mb-4">
                TTOM INNSBRUCK
              </p>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
                {t.services.title}
              </h2>

              <div className="w-24 h-1 bg-green-500 rounded-full mx-auto mb-6" />

              <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
                {currentLang === 'de'
                  ? 'Entdecken Sie unsere Transportlösungen – zuverlässig, flexibel und professionell.'
                  : 'Descoperiți soluțiile noastre de transport – de încredere, flexibile și profesionale.'}
              </p>


            </div>


            {/* CONTROALE CARUSEL */}
            <div className="flex justify-end gap-3 mb-6">
              <button
                type="button"
                onClick={() => scrollServices(-1)}
                aria-label="Serviciul anterior"
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#071b18]/80 border border-emerald-500/40 text-white text-xl sm:text-2xl shadow-lg shadow-black/30 hover:bg-emerald-500 hover:border-emerald-400 hover:text-white hover:shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => scrollServices(1)}
                aria-label="Serviciul următor"
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#071b18]/80 border border-emerald-500/40 text-white text-xl sm:text-2xl shadow-lg shadow-black/30 hover:bg-emerald-500 hover:border-emerald-400 hover:text-white hover:shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                ›
              </button>
            </div>

            {/* CARUSEL */}
            <div
              ref={servicesTrackRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {serviceCards.map((card) => {
                const title = t.services[card.key as keyof typeof t.services] as string;

                const itemsKey =
                  card.key === 'appliances'
                    ? 'applianceItems'
                    : `${card.key}Items`;

                const items = t.services[
                  itemsKey as keyof typeof t.services
                ] as string[];

                return (
                  <article
                    key={card.key}
                    className="group flex-shrink-0 w-full md:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] snap-start bg-linear-to-br from-[#12352b] to-[#071b18] rounded-2xl overflow-hidden border border-green-500/20 hover:border-green-500/60 shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="w-full h-[130px] sm:h-[250px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>

                    <div className="p-7 flex flex-col flex-grow">
                      <div className="min-h-[75px] flex items-center justify-center mb-6">
                        <h3 className="text-2xl md:text-3xl font-extrabold text-white text-center">
                          <span className="inline-block">
                            {title}
                            <span className="block w-full h-1 bg-white rounded-full mt-3" />
                          </span>
                        </h3>
                      </div>

                      <ul className="text-white/90 font-medium space-y-4 w-full flex-grow">
                        {items.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="text-white font-bold">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </section>

        <section id="why-us" className="py-8 sm:py-16 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            {/* TITLU SECTIUNE */}
            <div className="flex flex-col items-center mb-8 sm:mb-12 text-center">

              <p className="text-green-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold mb-4">
                TTOM INNSBRUCK
              </p>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
                {t.services.why}
              </h2>

              <div className="w-24 h-1 bg-green-500 rounded-full mx-auto mb-6" />

              <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
                {currentLang === 'de'
                  ? 'Vertrauen Sie auf Erfahrung, Zuverlässigkeit und persönlichen Service – bei jedem Transport.'
                  : 'Alegeți experiența, seriozitatea și serviciile personalizate – la fiecare transport.'}
              </p>




            </div>
            {/* CARUSEL AUTOMAT - MOBIL */}
            <div className="sm:hidden overflow-hidden">
              <div className="flex w-max animate-why-us-marquee">

                {[0, 1].map((group) => (
                  <div
                    key={group}
                    className="flex flex-shrink-0 gap-4 pr-4"
                  >
                    {[
                      { icon: '€', index: 0 },
                      { icon: '✓', index: 1 },
                      { icon: '↗', index: 2 },
                      { icon: '◷', index: 3 },
                      { icon: '♡', index: 4 },
                    ].map((item) => (
                      <div
                        key={`${group}-${item.index}`}
                        className="flex-shrink-0 w-[85vw] max-w-[340px]"
                      >
                        <WhyUsCard
                          icon={item.icon}
                          title={t.services.whyItems[item.index]}
                          description={t.services.whyDescriptions[item.index]}
                          index={item.index}
                        />
                      </div>
                    ))}
                  </div>
                ))}

              </div>
            </div>

            {/* GRILĂ - DESKTOP */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '€', index: 0 },
                { icon: '✓', index: 1 },
                { icon: '↗', index: 2 },
                { icon: '◷', index: 3 },
                { icon: '♡', index: 4 },
              ].map((item) => (
                <WhyUsCard
                  key={item.index}
                  icon={item.icon}
                  title={t.services.whyItems[item.index]}
                  description={t.services.whyDescriptions[item.index]}
                  index={item.index}
                />
              ))}



            </div>
          </div>
        </section>

      </div>


{/* GALERIE TTOM */}
<section className="px-4 sm:px-6 py-10 sm:py-16 bg-[#071b18]">
  <div className="max-w-5xl mx-auto text-center bg-linear-to-br from-[#12352b] to-[#071b18] border border-green-500/20 rounded-3xl px-6 py-10 sm:py-14 shadow-xl">

    <p className="text-green-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold mb-4">
      TTOM INNSBRUCK
    </p>

    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
      {currentLang === 'de'
        ? 'Einblicke in unsere Arbeit'
        : 'Descoperiți activitatea noastră'}
    </h2>

    <div className="w-24 h-1 bg-green-500 rounded-full mx-auto mb-6" />

    <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
      {currentLang === 'de'
        ? 'Entdecken Sie unsere Galerie mit Bildern und Videos unserer Transport-, Umzugs- und Räumungsarbeiten.'
        : 'Descoperiți galeria noastră cu fotografii și videoclipuri din activitatea de transport, mutări și debarasări.'}
    </p>

    <a
      href="/galerie"
      className="inline-flex items-center gap-3 px-7 py-3 rounded-full bg-green-800 hover:bg-green-900 text-white font-semibold shadow-lg shadow-green-900/30 transition-all duration-300 hover:-translate-y-1"
    >
      {currentLang === 'de'
        ? 'Unsere Galerie entdecken'
        : 'Descoperă galeria noastră'}
      <span>→</span>
    </a>

  </div>
</section>



      {/* GOOGLE & HEROLD REVIEWS SECTION */}
      <section
        id="reviews"
        className="py-10 px-4 sm:px-6 bg-[#071b18]"
      >
        <div className="max-w-5xl mx-auto">

          {/* TITLU */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-center text-white mb-2">
            {currentLang === 'de'
              ? 'Kundenbewertungen'
              : 'Recenzii clienți'}
          </h2>

          <p className="text-center text-gray-400 text-sm sm:text-base mb-8">
            {currentLang === 'de'
              ? 'Ihre Meinung ist uns wichtig!'
              : 'Părerea dumneavoastră contează pentru noi!'}
          </p>

          {/* DOUA CARDURI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* GOOGLE CARD */}
            <div className="bg-gray-800/80 border border-gray-700 rounded-3xl shadow-2xl p-5 sm:p-7 text-center">

              <div className="flex items-center justify-center mb-5">
                <span className="text-3xl font-bold tracking-tight text-white">
                  Google
                </span>
              </div>

              <div className="text-5xl sm:text-6xl font-extrabold text-white mb-3">
                5,0
                <span className="text-2xl text-gray-400"> / 5,0</span>
              </div>

              <div className="text-yellow-400 text-4xl tracking-widest mb-3">
                ★★★★★
              </div>

              <p className="text-gray-300 text-base sm:text-lg mb-8">
                {currentLang === 'de'
                  ? '4 Rezensionen auf Google'
                  : '4 recenzii pe Google'}
              </p>
              <p className="text-gray-300 text-xs mb-4">
  Stand: 4. Dezember 2026
</p>
              <a
                href="https://www.google.com/maps/place/TTOM+Innsbruck+%7C+Umzugsunternehmen+%26+Transporte/@47.2686631,11.4111764,17z/data=!4m8!3m7!1s0x479d69005da55cf1:0x286aec45be586d7e!8m2!3d47.2686595!4d11.4137567!9m1!1b1!16s%2Fg%2F11_1qcqpbp?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full bg-green-800 hover:bg-green-900 text-white font-bold text-base px-5 py-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >
                {currentLang === 'de'
                  ? 'Alle Google-Bewertungen ansehen'
                  : 'Vezi toate recenziile Google'}
                <span className="text-xl">↗</span>
              </a>

            </div>

            {/* HEROLD CARD */}
            <div className="bg-gray-800/80 border border-gray-700 rounded-3xl shadow-2xl p-5 sm:p-7 text-center">

              <div className="text-3xl font-extrabold text-white mb-5">
                herold<span className="text-green-500">.at</span>
              </div>

              <p className="text-gray-300 text-base sm:text-lg mb-6">
                {currentLang === 'de'
                  ? 'Bewertungen auf Herold'
                  : 'Recenzii pe Herold'}
              </p>

              <div className="min-h-[90px] flex items-center justify-center overflow-hidden">
                <ConsentGate
                  category="herold"
                  fallback={
                    <div className="flex flex-col items-center gap-3">
                      <p className="text-gray-400 text-sm">
                        {currentLang === 'de'
                          ? 'Herold-Bewertungen werden erst nach Ihrer Zustimmung geladen.'
                          : 'Recenziile Herold se încarcă numai după acordul dumneavoastră.'}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          window.dispatchEvent(new Event('ttom-open-cookie-settings'));
                        }}
                        className="text-green-400 hover:text-green-300 text-sm font-bold underline"
                      >
                        {currentLang === 'de' ? 'Cookie-Einstellungen' : 'Setări cookie-uri'}
                      </button>
                    </div>
                  }
                >
                  <HeroldReviews />
                </ConsentGate>
              </div>

            </div>

          </div>

          {/* MESAJ FINAL */}
          <p className="text-center text-gray-300 text-sm mt-7">
            {currentLang === 'de'
              ? 'Vielen Dank für Ihr Vertrauen in TTOM Innsbruck!'
              : 'Vă mulțumim pentru încrederea acordată TTOM Innsbruck!'}
          </p>

        </div>
      </section>



      <section
        id="contact"
        className="bg-cover bg-center py-10 px-6"
        style={{ backgroundImage: 'url(/poza8.png)' }}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-10 text-center text-black">
            {t.contact}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">





            {/* SPALTE 1 - KARTE UND FIRMENDATEN */}
            <div className="lg:col-span-1 bg-white/95 rounded-2xl shadow-xl border border-white/50 overflow-hidden flex flex-col">

              {/* GOOGLE MAPS KARTE */}

              <div className="w-full h-[280px]">
                <ConsentGate
                  category="googleMaps"
                  fallback={
                    <div className="w-full h-full bg-gray-200 flex flex-col items-center justify-center gap-4 p-5 text-center">
                      <p className="text-gray-700 text-sm">
                        Google Maps wird erst nach Ihrer Zustimmung geladen.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          localStorage.setItem(
                            'ttom-cookie-consent',
                            JSON.stringify({
                              necessary: true,
                              external: true,
                              date: new Date().toISOString(),
                            })
                          );
                          window.dispatchEvent(new Event('ttom-consent-updated'));
                        }}
                        className="bg-green-800 hover:bg-green-900 text-white font-bold px-5 py-3 rounded-xl"
                      >
                        Google Maps laden
                      </button>
                    </div>
                  }
                >
                  <iframe
                    title="TTOM Innsbruck - Standort"
                    src="https://maps.google.com/maps?q=47.2686595,11.4137567&z=17&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, display: 'block' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </ConsentGate>
              </div>


              {/* FIRMENDATEN */}
              <div className="p-6 flex flex-col flex-grow">

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  TTOM Innsbruck
                </h3>

                <div className="flex items-start gap-3 mb-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-600 flex-shrink-0 mt-1"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>

                  <p className="text-gray-700 leading-relaxed">
                    Egerdachstraße 34, 6020 Innsbruck, Österreich
                  </p>
                </div>

                <p className="text-sm text-gray-500 mb-5">
  {currentLang === 'de'
    ? 'Lagerstandort – Besuche nur nach Vereinbarung.'
    : 'Locația depozitului – vizite numai cu programare.'}
</p>

                {/* GOOGLE MAPS BUTTON */}
                <a
                  href="https://www.google.com/maps/place/TTOM+Innsbruck+%7C+Umzugsunternehmen+%26+Transporte/@47.2686595,11.4137567,17z/data=!4m14!1m7!3m6!1s0x479d69005da55cf1:0x286aec45be586d7e!2sTTOM+Innsbruck+%7C+Umzugsunternehmen+%26+Transporte!8m2!3d47.2686595!4d11.4137567!16s%2Fg%2F11_1qcqpbp!3m5!1s0x479d69005da55cf1:0x286aec45be586d7e!8m2!3d47.2686595!4d11.4137567!16s%2Fg%2F11_1qcqpbp?entry=ttu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full min-h-[58px] flex items-center justify-center gap-2 bg-green-800 hover:bg-green-900 text-white font-bold text-base transition-colors duration-300 rounded-xl"
                >
                  In Google Maps öffnen
                </a>

                <p className="text-xs text-gray-500 text-center mt-3">
                  {currentLang === 'de'
                    ? 'Öffnen Sie unseren Standort in Google Maps und lassen Sie sich bequem eine Route anzeigen.'
                    : 'Deschide locația noastră în Google Maps și lasă-ne să-ți arătăm o rută comodă.'}
                </p>

              </div>
            </div>



            {/* COLOANA 2 - INFORMATII CONTACT */}
            <div className="lg:col-span-1 bg-white/90 rounded-2xl shadow-xl border border-white/50 p-5 flex flex-col justify-center gap-7">
              <h3 className="text-2xl font-extrabold text-gray-900 text-center border-b border-green-600 pb-3">
                {currentLang === 'de' ? 'Kontaktinformationen' : 'Informații de contact'}
              </h3>
              <div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">
                  📞 {t.phone}
                </h3>
                <a href="tel:+436605056709" className="text-green-800 font-bold text-lg">
                  +43 660 5056709
                </a>
                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                  {currentLang === 'de'
                    ? 'Rufen Sie uns an für ein Angebot oder weitere Informationen.'
                    : 'Sună-ne pentru o ofertă sau informații suplimentare.'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">
                  📍 {t.address}
                </h3>
                <p className="text-gray-800 font-semibold text-base">
                  Egerdachstraße 34, 6020 Innsbruck
                </p>
               <p className="text-gray-600 text-sm mt-2 leading-relaxed">
  {currentLang === 'de'
    ? 'Unser Lagerstandort in Innsbruck. Besuche bitte nur nach vorheriger Vereinbarung.'
    : 'Locația depozitului nostru din Innsbruck. Vizitele se fac numai cu programare prealabilă.'}
</p>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">
                  ⏰ {t.hours}
                </h3>
                <p className="text-gray-800 font-semibold text-base">
                  {t.days}
                </p>
                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                  {currentLang === 'de'
                    ? 'Wir sind für Ihre Anfragen und Terminvereinbarungen erreichbar.'
                    : 'Suntem disponibili pentru solicitările și programările tale.'}
                </p>
              </div>

            </div>

            {/* COLOANA 3 - FORMULAR OFERTA */}
            <div className="lg:col-span-2 bg-white/95 p-5 md:p-6 rounded-2xl shadow-xl border border-gray-200">
              <form onSubmit={handleContact} className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1">

                <h3 className="md:col-span-2 text-2xl font-bold mb-1 text-gray-900 text-center">
                  {t.quote.title}
                </h3>

                <p className="md:col-span-2 text-gray-600 text-sm mb-4 text-center">
                  {t.quote.subtitle}
                </p>

                <div className="mb-2">
                  <label htmlFor="contact-name" className="block text-black mb-1 font-bold">
                    {t.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-phone" className="block text-black mb-1 font-bold">
                    {t.phone}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-email" className="block text-black mb-1 font-bold">
                    {t.quote.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-service" className="block text-black mb-1 font-bold">
                    {t.quote.service}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  >
                    <option value="" disabled>{t.quote.choose}</option>
                    {t.quote.services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-pickup" className="block text-black mb-1 font-bold">
                    {t.quote.pickup}
                  </label>
                  <input
                    id="contact-pickup"
                    name="pickup"
                    type="text"
                    required
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-destination" className="block text-black mb-1 font-bold">
                    {t.quote.destination}
                  </label>
                  <input
                    id="contact-destination"
                    name="destination"
                    type="text"
                    required
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-date" className="block text-black mb-1 font-bold">
                    {t.quote.date}
                  </label>
                  <input
                    id="contact-date"
                    name="date"
                    type="date"
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="contact-message" className="block text-black mb-1 font-bold">
                    {t.quote.details}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    placeholder={t.quote.placeholder}
                    className="w-full rounded-lg border border-gray-400 px-3 py-2 text-black"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="md:col-span-2 w-full mt-3 rounded-lg bg-green-700 hover:bg-green-800 px-5 py-2.5 text-white font-semibold text-base transition disabled:opacity-60"
                >
                  {sending ? '...' : t.quote.submit}
                </button>

              </form>
            </div>

          </div>

        </div>
      </section>

      <a
        href="https://wa.me/436605056709?text=Hallo%2C%20ich%20interessiere%20mich%20f%C3%BCr%20Ihre%20Dienstleistungen."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Kontaktieren Sie TTOM über WhatsApp"
      >
        💬
      </a>


      <footer className="text-white bg-[#071b18] border-t border-green-500/30 py-4 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

            <div>
              <h3 className="font-bold text-lg mb-1">
                TTOM Innsbruck
              </h3>
              <p className="text-gray-300 text-sm">
                🚐 {t.footer}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-2">
                {t.links}
              </h3>
              <ul className="text-gray-300 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                <li><a href="#home" className="hover:text-white transition">{t.nav.home}</a></li>
                <li><a href="#services" className="hover:text-white transition">{t.nav.services}</a></li>
                <li><a href="#about" className="hover:text-white transition">{t.nav.about}</a></li>
               <li>
  <a href="/galerie" className="hover:text-green-400 transition">
    {t.nav.gallery}
  </a>
</li>
                <li><a href="#contact" className="hover:text-white transition">{t.nav.contact}</a></li>
                <li>
                  <a href="/impressum" className="hover:text-green-400 transition">
                    {currentLang === 'de' ? 'Impressum' : 'Informații legale'}
                  </a>
                </li>
                <li>
                  <a href="/datenschutz" className="hover:text-green-400 transition">
                    {currentLang === 'de' ? 'Datenschutz' : 'Protecția datelor'}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      window.dispatchEvent(new Event('ttom-open-cookie-settings'));
                    }}
                    className="hover:text-green-400 transition"
                  >
                    {currentLang === 'de' ? 'Cookie-Einstellungen' : 'Setări cookie-uri'}
                  </button>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-gray-700 pt-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-400">

            <p>
              © {new Date().getFullYear()} TTOM Innsbruck – {t.rights}
            </p>

           
<p className="font-medium">
  Made with ❤️ by{" "}
  <a
    href="https://monarch-digital-delta.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gold font-bold hover:text-white transition-colors"
  >
    Monarch Digital
  </a>
</p>


          </div>
        </div>
      </footer>

    </main>
  );
}
