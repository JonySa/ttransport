
'use client';

import { useEffect, useState, type ReactNode } from 'react';

type ConsentGateProps = {
  children: ReactNode;
  fallback: ReactNode;
  category: 'googleMaps' | 'herold';
};

type ConsentChoice = {
  necessary?: true;
  googleMaps?: boolean;
  herold?: boolean;
  external?: boolean;
  date?: string;
};

export default function ConsentGate({
  children,
  fallback,
  category,
}: ConsentGateProps) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    function checkConsent() {
      const saved = localStorage.getItem('ttom-cookie-consent');

      if (!saved) {
        setAllowed(false);
        return;
      }

      try {
        const consent: ConsentChoice = JSON.parse(saved);

        // Compatibilitate cu vechea alegere salvată
        const hasOldConsent = consent.external === true;

        setAllowed(
          consent[category] === true ||
          (hasOldConsent &&
            consent.googleMaps === undefined &&
            consent.herold === undefined)
        );
      } catch {
        setAllowed(false);
      }
    }

    checkConsent();

    window.addEventListener('ttom-consent-updated', checkConsent);

    return () => {
      window.removeEventListener('ttom-consent-updated', checkConsent);
    };
  }, [category]);

  return <>{allowed ? children : fallback}</>;
}
