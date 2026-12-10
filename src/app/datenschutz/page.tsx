'use client';


import { useEffect, useState } from 'react';
export default function Datenschutz() {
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
    <main className="min-h-screen bg-[#071b16] text-white px-5 py-16">
      <div className="max-w-4xl mx-auto">

        <a
  href="/"
  className="text-green-400 hover:text-green-300 transition"
>
  {language === 'de' ? '← Zurück zur Startseite' : '← Înapoi la pagina principală'}
</a>

        <h1 className="text-4xl md:text-5xl font-bold mt-8 mb-4">
         {language === 'de' ? 'Datenschutzerklärung' : 'Politica de confidențialitate'}
        </h1>

        <div className="w-24 h-1 bg-green-500 rounded-full mb-10" />

        <div className="space-y-10 text-gray-200 leading-7">

         <section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '1. Verantwortlicher' : '1. Operatorul de date'}
  </h2>

  <p>
    {language === 'de'
      ? 'Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:'
      : 'Responsabil pentru prelucrarea datelor cu caracter personal pe acest site este:'}
  </p>

  <p className="mt-3">
    <strong>TTOM Innsbruck</strong><br />
    {language === 'de' ? 'Inhaber:' : 'Administrator:'} Zaharia Cristian-Tom<br />
    Dörferstraße 20, Tür 1<br />
    6063 Rum, Österreich<br />
    {language === 'de' ? 'Telefon:' : 'Telefon:'} +43 660 5056709<br />
    E-Mail: ttransport.austria@gmail.com
  </p>
</section>

          
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '2. Allgemeine Hinweise' : '2. Informații generale'}
  </h2>
  <p>
    {language === 'de'
      ? 'Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir verarbeiten Ihre personenbezogenen Daten ausschließlich im Rahmen der geltenden Datenschutzbestimmungen, insbesondere der Datenschutz-Grundverordnung (DSGVO).'
      : 'Protecția datelor dumneavoastră personale este importantă pentru noi. Prelucrăm datele dumneavoastră cu caracter personal exclusiv în conformitate cu dispozițiile legale aplicabile privind protecția datelor, în special Regulamentul general privind protecția datelor (GDPR).'}
  </p>
</section>


         
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '3. Kontaktformular' : '3. Formular de contact'}
  </h2>
  <p>
    {language === 'de'
      ? 'Wenn Sie unser Kontaktformular verwenden, werden die von Ihnen eingegebenen Daten verarbeitet. Dazu gehören insbesondere:'
      : 'Atunci când utilizați formularul nostru de contact, datele introduse de dumneavoastră sunt prelucrate. Acestea includ în special:'}
  </p>
  <ul className="list-disc pl-6 mt-3 space-y-1">
    <li>{language === 'de' ? 'Name' : 'Nume'}</li>
    <li>{language === 'de' ? 'Telefonnummer' : 'Număr de telefon'}</li>
    <li>{language === 'de' ? 'E-Mail-Adresse' : 'Adresă de e-mail'}</li>
    <li>{language === 'de' ? 'Gewünschte Dienstleistung' : 'Serviciul dorit'}</li>
    <li>{language === 'de' ? 'Abholadresse und Zieladresse' : 'Adresa de preluare și adresa de destinație'}</li>
    <li>{language === 'de' ? 'Gewünschter Termin' : 'Data dorită'}</li>
    <li>{language === 'de' ? 'Ihre Nachricht' : 'Mesajul dumneavoastră'}</li>
  </ul>
  <p className="mt-3">
    {language === 'de'
      ? 'Diese Daten werden zur Bearbeitung Ihrer Anfrage und zur Kontaktaufnahme verwendet.'
      : 'Aceste date sunt utilizate pentru procesarea solicitării dumneavoastră și pentru a vă contacta.'}
  </p>
  <p className="mt-3">
    {language === 'de'
      ? 'Die Übermittlung erfolgt über unsere Website an unseren E-Mail-Dienst Gmail von Google. Die Anfrage wird an unsere geschäftliche E-Mail-Adresse weitergeleitet. Eine Speicherung der Formularanfragen in einer eigenen Website-Datenbank erfolgt nach der derzeitigen technischen Umsetzung nicht.'
      : 'Transmiterea datelor se realizează prin intermediul site-ului nostru către serviciul de e-mail Gmail oferit de Google. Solicitarea este redirecționată către adresa noastră de e-mail profesională. Conform implementării tehnice actuale, solicitările trimise prin formular nu sunt stocate într-o bază de date proprie a site-ului.'}
  </p>
  <p className="mt-3">
    {language === 'de'
      ? 'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie gegebenenfalls Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Bearbeitung von Anfragen).'
      : 'Temeiul juridic îl constituie art. 6 alin. (1) lit. b din GDPR (demersuri precontractuale) și, după caz, art. 6 alin. (1) lit. f din GDPR (interesul legitim de a procesa solicitările).'}
  </p>
 <p className="mt-3">
  {language === 'de'
    ? 'Die Anfragen werden nur so lange aufbewahrt, wie dies für die Bearbeitung und Nachverfolgung erforderlich ist. Sobald die Daten nicht mehr benötigt werden, werden sie gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.'
    : 'Solicitările sunt păstrate numai atât timp cât este necesar pentru procesarea și urmărirea acestora. După ce datele nu mai sunt necesare, acestea sunt șterse, cu excepția cazurilor în care există obligații legale de păstrare.'}
</p>
</section>


         
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '4. E-Mail-Dienst Gmail' : '4. Serviciul de e-mail Gmail'}
  </h2>
 <p>
  {language === 'de'
    ? 'Wir verwenden Gmail, einen Dienst von Google, ausschließlich zum Empfang und Lesen der über unser Kontaktformular übermittelten Anfragen. Dabei können die Nachrichten und die darin enthaltenen personenbezogenen Daten durch Google verarbeitet werden.'
    : 'Utilizăm Gmail, un serviciu oferit de Google, exclusiv pentru primirea și citirea solicitărilor transmise prin formularul nostru de contact. În acest proces, mesajele și datele cu caracter personal incluse în acestea pot fi prelucrate de Google.'}
</p>
  <p className="mt-3">
    {language === 'de'
      ? 'Weitere Informationen finden Sie in der'
      : 'Puteți găsi informații suplimentare în'}
    <a
      href="https://policies.google.com/privacy"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline ml-1"
    >
      {language === 'de'
        ? 'Datenschutzerklärung von Google'
        : 'Politica de confidențialitate Google'}
    </a>.
  </p>
</section>


  
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '5. Google Maps' : '5. Google Maps'}
  </h2>

  <p>
    {language === 'de'
      ? 'Auf unserer Website bieten wir eine Einbindung von Google Maps an, um unseren Standort auf einer interaktiven Karte darzustellen. Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.'
      : 'Pe site-ul nostru este integrat serviciul Google Maps pentru a afișa locația noastră pe o hartă interactivă. Furnizorul serviciului este Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlanda.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Google Maps wird erst geladen, nachdem Sie über unsere Cookie-Einstellungen Ihre Einwilligung erteilt haben. Ohne Ihre Einwilligung wird keine Verbindung zu Google über die eingebundene Karte hergestellt.'
      : 'Google Maps este încărcat numai după ce vă exprimați acordul prin intermediul setărilor noastre pentru cookie-uri. Fără acordul dumneavoastră, harta integrată nu stabilește nicio conexiune cu Google.'}
  </p>

  <p className="mt-3">
  {language === 'de'
    ? 'Nach Ihrer Einwilligung können insbesondere Ihre IP-Adresse und technische Informationen über Ihren Browser an Google übermittelt werden. Eine Verarbeitung oder Übermittlung von Daten in Länder außerhalb des Europäischen Wirtschaftsraums kann nicht ausgeschlossen werden. Informationen zu den Datenschutz- und Datenübertragungsregelungen von Google finden Sie hier:'
    : 'După acordarea consimțământului, adresa dumneavoastră IP și informații tehnice despre browser pot fi transmise către Google. Nu poate fi exclusă prelucrarea sau transferarea datelor în țări din afara Spațiului Economic European. Informații despre măsurile Google privind protecția și transferul datelor găsiți aici:'}
  <a
    href="https://policies.google.com/privacy/frameworks"
    target="_blank"
    rel="noopener noreferrer"
    className="text-green-400 hover:underline ml-1"
  >
    {language === 'de'
      ? 'Google – Datenschutz und Datenübertragungen'
      : 'Google – Protecția și transferul datelor'}
  </a>.
</p>

  <p className="mt-3">
    {language === 'de'
      ? 'Sie können Ihre Einwilligung jederzeit über die Cookie-Einstellungen unserer Website ändern oder widerrufen.'
      : 'Vă puteți modifica sau retrage consimțământul în orice moment, prin intermediul setărilor pentru cookie-uri de pe site-ul nostru.'}
  </p>
<p className="mt-3">
  {language === 'de'
    ? 'Die Rechtsgrundlage für das Laden von Google Maps und die damit verbundene Verarbeitung personenbezogener Daten ist Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO sowie § 165 Abs. 3 TKG 2021.'
    : 'Temeiul juridic pentru încărcarea Google Maps și prelucrarea asociată a datelor cu caracter personal este consimțământul dumneavoastră, conform art. 6 alin. (1) lit. a din GDPR și § 165 alin. (3) din TKG 2021.'}
</p>
  <p className="mt-3">
    {language === 'de'
      ? 'Weitere Informationen finden Sie in der'
      : 'Puteți găsi informații suplimentare în'}
    <a
      href="https://policies.google.com/privacy"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline ml-1"
    >
      {language === 'de'
        ? 'Datenschutzerklärung von Google'
        : 'Politica de confidențialitate Google'}
    </a>.
  </p>
</section>

<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '6. HEROLD-Bewertungen' : '6. Recenzii HEROLD'}
  </h2>

  <p>
    {language === 'de'
      ? 'Auf unserer Website binden wir ein Bewertungs-Widget von HEROLD ein, um Kundenbewertungen zu unserem Unternehmen anzuzeigen. Anbieter ist die HEROLD Business Data GmbH, Österreich.'
      : 'Pe site-ul nostru integrăm un widget de recenzii de la HEROLD pentru a afișa evaluările clienților despre compania noastră. Furnizorul serviciului este HEROLD Business Data GmbH, Austria.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Das HEROLD-Bewertungs-Widget wird erst geladen, nachdem Sie über unsere Cookie-Einstellungen Ihre Einwilligung erteilt haben. Ohne Ihre Einwilligung wird keine Verbindung zum Anbieter über dieses Widget hergestellt.'
      : 'Widgetul de recenzii HEROLD este încărcat numai după ce vă exprimați acordul prin intermediul setărilor noastre pentru cookie-uri. Fără acordul dumneavoastră, acest widget nu stabilește nicio conexiune cu furnizorul.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Nach Ihrer Einwilligung können technische Informationen, insbesondere Ihre IP-Adresse und Browserdaten, an HEROLD übermittelt werden.'
      : 'După acordarea consimțământului, informații tehnice, în special adresa dumneavoastră IP și date despre browser, pot fi transmise către HEROLD.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Sie können Ihre Einwilligung jederzeit über die Cookie-Einstellungen unserer Website ändern oder widerrufen.'
      : 'Vă puteți modifica sau retrage consimțământul în orice moment, prin intermediul setărilor pentru cookie-uri de pe site-ul nostru.'}
  </p>
<p className="mt-3">
  {language === 'de'
    ? 'Die Rechtsgrundlage für das Laden des HEROLD-Bewertungs-Widgets und die damit verbundene Verarbeitung personenbezogener Daten ist Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO sowie § 165 Abs. 3 TKG 2021.'
    : 'Temeiul juridic pentru încărcarea widgetului de recenzii HEROLD și prelucrarea asociată a datelor cu caracter personal este consimțământul dumneavoastră, conform art. 6 alin. (1) lit. a din GDPR și § 165 alin. (3) din TKG 2021.'}
</p>
  <p className="mt-3">
    {language === 'de'
      ? 'Weitere Informationen finden Sie auf der'
      : 'Puteți găsi informații suplimentare pe'}
    <a
     href="https://www.herold.at/datenschutzerklaerung/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline ml-1"
    >
     {language === 'de'
  ? 'Datenschutzerklärung von HEROLD'
  : 'Politica de confidențialitate HEROLD'}
    </a>.
  </p>
</section>

         
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    7. Vercel Analytics
  </h2>
 <p>
  {language === 'de'
    ? 'Wir verwenden Vercel Web Analytics, um aggregierte Statistiken über die Nutzung unserer Website zu erhalten und deren Nutzung besser zu verstehen.'
    : 'Utilizăm Vercel Web Analytics pentru a obține statistici agregate despre utilizarea site-ului și pentru a înțelege mai bine modul în care acesta este folosit.'}
</p>

<p className="mt-3">
  {language === 'de'
    ? 'Laut Vercel werden keine Drittanbieter-Cookies verwendet. Zur Ermittlung der Besucherstatistiken wird ein Hash aus der eingehenden Anfrage erstellt, der nach 24 Stunden automatisch verworfen wird. Die erfassten Daten umfassen beispielsweise aufgerufene Seiten, Referrer, Browser- und Geräteinformationen sowie ungefähre Standortinformationen.'
    : 'Potrivit Vercel, nu sunt utilizate cookie-uri ale terților. Pentru calcularea statisticilor vizitatorilor se generează un hash pe baza solicitării primite, care este eliminat automat după 24 de ore. Datele colectate pot include paginile accesate, sursa vizitei, informații despre browser și dispozitiv, precum și informații aproximative despre locație.'}
</p>
  <p className="mt-3">
    {language === 'de' ? 'Weitere Informationen:' : 'Informații suplimentare:'}
    <a
      href="https://vercel.com/docs/analytics/privacy-policy"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline ml-1"
    >
      Vercel Analytics – Privacy
    </a>.
  </p>
</section>

          
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    8. Vercel Speed Insights
  </h2>
  <p>
  {language === 'de'
    ? 'Wir verwenden Vercel Speed Insights, um die technische Leistung unserer Website anhand von Kennzahlen wie den Core Web Vitals zu messen und zu verbessern.'
    : 'Utilizăm Vercel Speed Insights pentru a măsura și îmbunătăți performanța tehnică a site-ului nostru, folosind indicatori precum Core Web Vitals.'}
</p>

<p className="mt-3">
  {language === 'de'
    ? 'Laut Vercel erfolgt die Erfassung der Messwerte anonym. Die Daten werden nicht mit einzelnen Besuchern oder deren IP-Adressen verknüpft. Erfasst werden können beispielsweise aufgerufene Seiten, Browser, Gerätetyp, Betriebssystem, Land und technische Leistungskennzahlen.'
    : 'Potrivit Vercel, măsurătorile sunt colectate în mod anonim. Datele nu sunt asociate vizitatorilor individuali sau adreselor lor IP. Pot fi înregistrate, de exemplu, paginile accesate, browserul, tipul dispozitivului, sistemul de operare, țara și indicatorii tehnici de performanță.'}
</p>
  <p className="mt-3">
    {language === 'de' ? 'Weitere Informationen:' : 'Informații suplimentare:'}
    <a
      href="https://vercel.com/docs/speed-insights/privacy-policy"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline ml-1"
    >
      Vercel Speed Insights – Privacy
    </a>.
  </p>
</section>


         
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    9. Hosting
  </h2>
  
<p>
  {language === 'de'
    ? 'Beim Besuch unserer Website verarbeitet Vercel als Hosting-Anbieter technische Informationen, die für die Bereitstellung und Sicherheit der Website erforderlich sein können. Dazu gehören insbesondere IP-Adresse, Zugriffszeitpunkt, aufgerufene URL, Browser- und Geräteinformationen, technische Diagnosedaten sowie Server- und Zugriffsprotokolle. Aus der IP-Adresse können außerdem ungefähre Standortinformationen wie Stadt oder Land abgeleitet werden.'
    : 'La vizitarea site-ului nostru, Vercel, în calitate de furnizor de găzduire, poate prelucra informații tehnice necesare furnizării și securității site-ului. Acestea pot include adresa IP, momentul accesării, adresa URL accesată, informații despre browser și dispozitiv, date tehnice de diagnosticare, precum și jurnale de server și de acces. De asemenea, din adresa IP pot fi deduse informații aproximative despre locație, precum orașul sau țara.'}
</p>

<p className="mt-3">
  {language === 'de'
    ? 'Die Verarbeitung dient der sicheren, stabilen und zuverlässigen Bereitstellung unserer Website sowie dem Schutz vor Missbrauch und Sicherheitsrisiken. Die Rechtsgrundlage ist unser berechtigtes Interesse gemäß Art. 6 Abs. 1 lit. f DSGVO.'
    : 'Prelucrarea are scopul de a asigura furnizarea sigură, stabilă și fiabilă a site-ului nostru, precum și protecția împotriva utilizării abuzive și a riscurilor de securitate. Temeiul juridic este interesul nostru legitim, conform art. 6 alin. (1) lit. f din GDPR.'}
</p>

  <p className="mt-3">
    {language === 'de'
      ? 'Weitere Informationen finden Sie in der'
      : 'Puteți găsi informații suplimentare în'}
    <a
      href="https://vercel.com/legal/privacy-policy"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline ml-1"
    >
      {language === 'de'
        ? 'Datenschutzerklärung von Vercel'
        : 'Politica de confidențialitate Vercel'}
    </a>.
  </p>
</section>


 
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de'
      ? '10. Cookies und Einwilligungsverwaltung'
      : '10. Cookie-uri și gestionarea consimțământului'}
  </h2>

  <p>
    {language === 'de'
      ? 'Unsere Website verwendet keine eigenen Werbe- oder Marketing-Cookies.'
      : 'Site-ul nostru nu utilizează cookie-uri proprii în scopuri publicitare sau de marketing.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Zur Speicherung Ihrer Cookie-Einstellungen verwenden wir den lokalen Speicher Ihres Browsers (localStorage). Dabei wird gespeichert, ob Sie der Nutzung von Google Maps und dem HEROLD-Bewertungs-Widget zugestimmt oder diese abgelehnt haben.'
      : 'Pentru salvarea setărilor dumneavoastră privind cookie-urile, utilizăm spațiul de stocare local al browserului (localStorage). Acolo se salvează dacă ați acceptat sau ați refuzat utilizarea Google Maps și a widgetului de recenzii HEROLD.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Diese Speicherung ist erforderlich, damit Ihre Auswahl bei einem erneuten Besuch unserer Website berücksichtigt werden kann.'
      : 'Această stocare este necesară pentru ca opțiunea dumneavoastră să fie luată în considerare la o vizită ulterioară pe site-ul nostru.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Google Maps und das HEROLD-Bewertungs-Widget werden erst nach Ihrer jeweiligen Einwilligung geladen. Ohne Einwilligung bleiben diese externen Inhalte blockiert.'
      : 'Google Maps și widgetul de recenzii HEROLD sunt încărcate numai după acordarea consimțământului corespunzător. Fără consimțământ, aceste conținuturi externe rămân blocate.'}
  </p>

  <p className="mt-3">
    {language === 'de'
      ? 'Sie können Ihre Einstellungen jederzeit über den Link „Cookie-Einstellungen“ auf unserer Website ändern oder Ihre Einwilligung widerrufen.'
      : 'Vă puteți modifica oricând setările sau retrage consimțământul prin intermediul linkului „Setări cookie-uri” de pe site-ul nostru.'}
  </p>

<p className="mt-3">
  {language === 'de'
    ? 'Vercel Web Analytics und Vercel Speed Insights werden unabhängig von den oben genannten Cookie-Einstellungen verwendet. Laut Vercel verwenden diese Dienste keine Cookies. Sie erfassen anonymisierte Nutzungsstatistiken beziehungsweise technische Leistungsdaten, wie in den jeweiligen Abschnitten dieser Datenschutzerklärung beschrieben.'
    : 'Vercel Web Analytics și Vercel Speed Insights sunt utilizate independent de setările de cookie menționate mai sus. Potrivit Vercel, aceste servicii nu utilizează cookie-uri. Ele colectează statistici anonimizate privind utilizarea site-ului, respectiv date tehnice despre performanță, așa cum este descris în secțiunile corespunzătoare ale acestei politici de confidențialitate.'}
</p>

</section>


<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '11. Ihre Rechte' : '11. Drepturile dumneavoastră'}
  </h2>
  <p>
    {language === 'de'
      ? 'Im Rahmen der gesetzlichen Voraussetzungen haben Sie insbesondere folgende Rechte:'
      : 'În condițiile prevăzute de lege, beneficiați în special de următoarele drepturi:'}
  </p>
  <ul className="list-disc pl-6 mt-3 space-y-1">
    <li>{language === 'de' ? 'Recht auf Auskunft' : 'Dreptul de acces la date'}</li>
    <li>{language === 'de' ? 'Recht auf Berichtigung' : 'Dreptul la rectificarea datelor'}</li>
    <li>{language === 'de' ? 'Recht auf Löschung' : 'Dreptul la ștergerea datelor'}</li>
    <li>{language === 'de' ? 'Recht auf Einschränkung der Verarbeitung' : 'Dreptul la restricționarea prelucrării'}</li>
    <li>{language === 'de' ? 'Recht auf Datenübertragbarkeit' : 'Dreptul la portabilitatea datelor'}</li>
    <li>{language === 'de' ? 'Recht auf Widerspruch' : 'Dreptul de opoziție'}</li>
    <li>{language === 'de' ? 'Recht auf Widerruf einer erteilten Einwilligung' : 'Dreptul de a retrage consimțământul acordat'}</li>
  </ul>

<p className="mt-3">
  {language === 'de'
    ? 'Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der Verarbeitung bis zum Widerruf bleibt davon unberührt.'
    : 'Consimțământul acordat poate fi retras oricând, cu efect pentru viitor. Retragerea nu afectează legalitatea prelucrării efectuate înainte de aceasta.'}
</p>

  <p className="mt-3">
    {language === 'de'
      ? 'Zur Ausübung Ihrer Rechte können Sie uns jederzeit unter folgender E-Mail-Adresse kontaktieren:'
      : 'Pentru exercitarea drepturilor dumneavoastră, ne puteți contacta oricând la următoarea adresă de e-mail:'}
  </p>
  <p className="mt-2 text-green-400">
    ttransport.austria@gmail.com
  </p>
</section>


          
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '12. Beschwerderecht' : '12. Dreptul de a depune o plângere'}
  </h2>
  <p>
    {language === 'de'
      ? 'Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen Datenschutzrecht verstößt, haben Sie das Recht, Beschwerde bei der österreichischen Datenschutzbehörde einzulegen.'
      : 'Dacă considerați că prelucrarea datelor dumneavoastră cu caracter personal încalcă legislația privind protecția datelor, aveți dreptul de a depune o plângere la Autoritatea Austriacă pentru Protecția Datelor.'}
  </p>
  <p className="mt-3">
    {language === 'de'
      ? 'Österreichische Datenschutzbehörde'
      : 'Autoritatea Austriacă pentru Protecția Datelor'}<br />
    Barichgasse 40–42<br />
    1030 Wien, Österreich<br />
    <a
      href="https://www.dsb.gv.at/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline"
    >
      www.dsb.gv.at
    </a>
  </p>
</section>

         
<section>
  <h2 className="text-2xl font-bold text-green-400 mb-3">
    {language === 'de' ? '13. Aktualität' : '13. Actualizarea politicii'}
  </h2>
  <p>
    {language === 'de'
      ? 'Diese Datenschutzerklärung kann bei Änderungen unserer Website oder der eingesetzten Dienste angepasst werden.'
      : 'Această politică de confidențialitate poate fi actualizată în cazul unor modificări ale site-ului nostru sau ale serviciilor utilizate.'}
  </p>
</section>


        </div>

        <div className="border-t border-white/10 mt-14 pt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} TTOM Innsbruck
        </div>

      </div>
    </main>
  )
}