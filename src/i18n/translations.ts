export type Language = 'pl' | 'ka' | 'en';

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    menu: string;
    close: string;
    home: string;
    photographer: string;
    videoCreator: string;
    irisProject: string;
    illustrator: string;
    graphicDesigner: string;
    bookSession: string;
    backToTop: string;
    subtitle: string;
    languageLabel: string;
  };
  home: {
    tagline: string;
    aboutTitleLine1: string;
    aboutTitleLine2: string;
    aboutP1: string;
    aboutP2: string;
    aboutP3Before: string;
    aboutP3Highlight: string;
    aboutP3After: string;
    aboutP4Before: string;
    aboutP4Highlight: string;
    aboutP4After: string;
    aboutP5Before: string;
    aboutP5Handle: string;
    aboutP5After: string;
    processTitle: string;
    processItems: {
      title: string;
      body: string;
    }[];
  };
  contact: {
    visitLabel: string;
    visitValue: string;
    callLabel: string;
    emailLabel: string;
    whatsappCta: string;
    callCta: string;
    bookCta: string;
    copyright: string;
  };
  booking: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    openModalBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    serviceLabel: string;
    services: {
      value: string;
      label: string;
    }[];
    cityLabel: string;
    cities: {
      value: string;
      label: string;
    }[];
    dateLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    whatsappDirectBtn: string;
    emailDirectBtn: string;
    successTitle: string;
    successBody: string;
    newBookingBtn: string;
    errors: {
      nameRequired: string;
      contactRequired: string;
      contactInvalid: string;
      messageShort: string;
    };
    whatsappPrefix: string;
  };
  photography: {
    pageTitle: string;
    tabs: {
      id: string;
      line1: string;
      line2: string;
    }[];
    descriptions: Record<string, string>;
    viewProject: string;
    backToCampaigns: string;
    clientWebsite: string;
    campaigns: Record<
      string,
      {
        title: string;
        typeLabel: string;
        description: string;
      }
    >;
    travelCaptions: string[];
  };
  video: {
    pageTitle: string;
    intro: string;
    watchBtn: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  iris: {
    pageTitle: string;
    subtitle: string;
    intro: string;
    decorTitle: string;
    decorBody: string;
    dateTitle: string;
    dateBody: string;
    seePricingBtn: string;
    highlightTitle: string;
    highlightBody: string;
    finishTitle: string;
    matteTitle: string;
    matteBody: string;
    glossTitle: string;
    glossBody: string;
    samePriceNote: string;
    pricingSingle: string;
    pricingTogether: string;
    netLabel: string;
    pricingRows: {
      label: string;
      single: string;
      together: string;
    }[];
    footnote1: string;
    footnote2: string;
    bookVoucherBtn: string;
    exhibitionTitle: string;
    exhibitionP1: string;
    exhibitionP2: string;
    exhibitionP3: string;
    ctaTitle: string;
  };
  illustrator: {
    pageTitle: string;
    intro: string;
  };
  graphicDesigner: {
    pageTitle: string;
    downloadLabel: string;
    downloadBtn: string;
    sectionTitle: string;
    skills: {
      title: string;
      items: string[];
    }[];
  };
  lightbox: {
    close: string;
    prev: string;
    next: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  pl: {
    meta: {
      title: 'studiopat.pl — Fotograf & Twórca wideo & Projektant graficzny',
      description:
        'Patrycja Guz — Fotograf, twórca wideo, projektant graficzny, ilustrator oraz autorski projekt Zdjęcie tęczówki oka. Tbilisi i Warszawa.',
    },
    nav: {
      menu: 'MENU',
      close: 'ZAMKNIJ',
      home: 'STRONA GŁÓWNA',
      photographer: 'FOTOGRAF',
      videoCreator: 'TWÓRCA WIDEO',
      irisProject: 'ZDJĘCIE TĘCZÓWKI OKA',
      illustrator: 'ILUSTRATOR',
      graphicDesigner: 'PROJEKTANT GRAFICZNY',
      bookSession: 'REZERWACJA',
      backToTop: 'DO GÓRY',
      subtitle: 'Fotograf & Twórca wideo\n& Projektant graficzny',
      languageLabel: 'Wybierz język',
    },
    home: {
      tagline: 'Producenci, menedżerowie, właściciele i przyjaciele – stwórzmy coś wyjątkowego!',
      aboutTitleLine1: 'FOTOGRAFIA,',
      aboutTitleLine2: 'TO MÓJ STYL ŻYCIA',
      aboutP1: 'Praca z ludźmi jest dla mnie źródłem nieustającej motywacji i inspiracji.',
      aboutP2:
        'Fotografia towarzyszyła mi od zawsze – stała się moją pasją, która otworzyła drzwi do świata grafiki. Dziś, łącząc te dwie dziedziny, tworzę na wielu płaszczyznach: projektuję graficznie, fotografuję, nagrywam i montuję treści wideo w pakiecie Adobe. Rysuję portrety oraz ilustracje w Procreate na iPad Pro.',
      aboutP3Before: 'Od 2023 roku realizuję projekt ',
      aboutP3Highlight: '"ZDJĘCIE TĘCZÓWKI OKA"',
      aboutP3After:
        ', który zyskuje coraz większe grono odbiorców. Oprócz fotografii oka, tworzę spersonalizowane tło, które podkreśla spojrzenie i przekształca je w niepowtarzalne dzieło sztuki.',
      aboutP4Before: 'Mam za sobą pierwszą ',
      aboutP4Highlight: 'wystawę "Sztuka spojrzenia" w Galerii Sztuki Współczesnej',
      aboutP4After:
        ' w Jastrzębiu Zdroju. Moje prace zostały docenione w świecie artystycznym i postrzegane są jako sztuka, która zdobi wnętrza domów.',
      aboutP5Before: 'Moje prace i projekty możesz śledzić na Instagramie ',
      aboutP5Handle: '@patka.studiopat',
      aboutP5After: ' Zapraszam!',
      processTitle: 'PROCES TWÓRCZY',
      processItems: [
        {
          title: 'KONCEPCJA',
          body: 'Każdy projekt zaczyna się od pomysłu. Nawet krótki opis Twoich oczekiwań pozwoli mi zrozumieć Twoją wizję i skierować działania na właściwe tory.',
        },
        {
          title: 'SPRZĘT',
          body: 'Pracuję na profesjonalnym sprzęcie fotograficznym Canon R5 oraz zestawie lamp błyskowych, co gwarantuje najwyższą jakość zdjęć i wideo. Obsługuję cały pakiet Adobe CC.',
        },
        {
          title: 'STUDIO',
          body: 'Sesję foto możemy zrealizować w wybranym przez Ciebie wnętrzu, studio lub w plenerze. Moje studio w Tbilisi jest obecnie w budowie. To będzie wyjątkowa przestrzeń przeznaczona na projekt "Zdjęcie tęczówki oka".',
        },
        {
          title: 'DOŚWIADCZENIE',
          body: 'Od lat łączę fotografię, grafikę i animację w spójne, estetyczne projekty. Tworzę treści dopasowane do stron www czy social mediów, co zwiększa ich skuteczność i atrakcyjność.',
        },
        {
          title: 'KREATYWNOŚĆ I WIELOZADANIOWOŚĆ',
          body: 'Moja artystyczna strona, to więcej niż fotografia. Rysuję portrety, projektuję logotypy, ikony i grafiki, a także wykonuję retusz zdjęć, edycję wideo i animacje.',
        },
        {
          title: 'PROJEKT "ZDJĘCIE TĘCZÓWKI OKA"',
          body: 'Autorski projekt, który tworzę w moim studio. Wydrukowane i pięknie oprawione obrazy połączenia tęczówki z personalizowanym tłem, które podkreśli kolor i strukturę Twojego oka. To oryginalny prezent i magiczna pamiątka, która pozwala zobaczyć siebie z niezwykłej perspektywy.',
        },
      ],
    },
    contact: {
      visitLabel: 'ODWIEDŹ MOJE STUDIO',
      visitValue: 'TBILISI LUB WARSZAWA',
      callLabel: 'ZADZWOŃ DO MNIE',
      emailLabel: 'NAPISZ DO MNIE',
      whatsappCta: 'WhatsApp',
      callCta: 'Zadzwoń',
      bookCta: 'Zarezerwuj sesję',
      copyright: 'Wspierając prywatny biznes, spełniasz marzenia © Copyright by Patrycja Guz',
    },
    booking: {
      sectionEyebrow: 'REZERWACJA TERMINU',
      title: 'ZAREZERWUJ SESJĘ LUB VOUCHER',
      subtitle:
        'Wypełnij krótki formularz — wrócę z propozycją terminu i szczegółami. Możesz też wysłać zgłoszenie bezpośrednio przez WhatsApp.',
      openModalBtn: 'Zarezerwuj sesję',
      nameLabel: 'Imię i nazwisko',
      namePlaceholder: 'np. Anna Kowalska',
      contactLabel: 'Telefon lub adres e-mail',
      contactPlaceholder: '+995 / +48 lub imie@domena.pl',
      serviceLabel: 'Rodzaj usługi',
      services: [
        { value: 'iris', label: 'Zdjęcie tęczówki oka (Single / Together / Voucher)' },
        { value: 'portrait', label: 'Fotografia — Portret w studio' },
        { value: 'lifestyle', label: 'Fotografia — Lifestyle / Biznes' },
        { value: 'product', label: 'Fotografia — Produkt / Kampania' },
        { value: 'reportage', label: 'Fotografia — Reportaż / Backstage' },
        { value: 'interior', label: 'Fotografia — Wnętrza' },
        { value: 'video', label: 'Twórca wideo / Reels / Montaż' },
        { value: 'design', label: 'Projektowanie graficzne / Ilustracja' },
      ],
      cityLabel: 'Lokalizacja',
      cities: [
        { value: 'Tbilisi', label: 'Tbilisi' },
        { value: 'Warszawa', label: 'Warszawa' },
        { value: 'Online / Inna', label: 'Online / Inna lokalizacja' },
      ],
      dateLabel: 'Preferowany termin',
      messageLabel: 'Krótki opis projektu lub pytania',
      messagePlaceholder: 'Opisz krótko swój pomysł, liczbę osób lub oczekiwany efekt...',
      submitBtn: 'Wyślij rezerwację',
      submittingBtn: 'Przygotowywanie...',
      whatsappDirectBtn: 'Wyślij przez WhatsApp',
      emailDirectBtn: 'Wyślij e-mailem',
      successTitle: 'Zgłoszenie gotowe do wysłania!',
      successBody:
        'Twoja rezerwacja została zapisana. Wybierz poniżej, jak chcesz błyskawicznie przesłać szczegóły do Patrycji (WhatsApp lub e-mail):',
      newBookingBtn: 'Nowa rezerwacja',
      errors: {
        nameRequired: 'Podaj swoje imię i nazwisko.',
        contactRequired: 'Podaj numer telefonu lub adres e-mail.',
        contactInvalid: 'Wpisz poprawny adres e-mail lub numer telefonu.',
        messageShort: 'Dodaj krótką informację o projekcie (min. 5 znaków).',
      },
      whatsappPrefix: 'Cześć Patrycja! Chcę zarezerwować termin w StudioPat:',
    },
    photography: {
      pageTitle: 'FOTOGRAF',
      tabs: [
        { id: 'portret', line1: 'portret', line2: 'w studio' },
        { id: 'reportaz', line1: 'reportaż', line2: 'backstage' },
        { id: 'lifestyle', line1: 'lifestyle', line2: 'biznes' },
        { id: 'produkt', line1: 'produkt', line2: 'kampania' },
        { id: 'wnetrza', line1: 'WNĘTRZA', line2: 'realizacje' },
        { id: 'podroze', line1: 'podróże', line2: 'widoki' },
      ],
      descriptions: {
        portret:
          'Czarno-białe sesje w studio, pełne emocji, sensualności i autentyczności, to moja ulubiona forma zatrzymania chwili.',
        reportaz:
          'Zatrzymuję kluczowe momenty wydarzeń, łącząc umiejętność obserwacji z wieloletnim doświadczeniem technicznym.',
        lifestyle:
          'Sesje biznesowe w plenerze lub wybranej lokalizacji. Praca ze światłem, porą dnia i atmosferą miejsca pozwala stworzyć zdjęcia oddające charakter marki i osoby.',
        produkt:
          'Od koncepcji i moodboardu po przygotowanie oraz opracowanie całej sesji zdjęciowej, która ma wyraźny cel sprzedażowy i wizerunkowy.',
        wnetrza:
          'Eleganckie, harmonijne zdjęcia wnętrz, dopracowane pod względem kompozycji, oświetlenia i detali. Idealne do promocji nieruchomości, aranżacji wnętrz i prezentacji wyjątkowych przestrzeni.',
        podroze: 'Autorskie zdjęcia z różnych zakątków świata.',
      },
      viewProject: 'zobacz',
      backToCampaigns: 'Wszystkie kampanie',
      clientWebsite: 'Strona klienta',
      campaigns: {
        md: {
          title: 'Mua Design',
          typeLabel: 'edytorial',
          description:
            'Edytorial, sesja foto biżuterii i retusz zdjęć dla marki Mua Design na stronę www zrealizowana w moim studio, która ukazała się w British Vogue.',
        },
        sm: {
          title: 'Santa Medicina',
          typeLabel: 'kampania',
          description:
            'Sesja szamponów do włosów marki Santa Medicina na stronę www przygotowana od koncepcji po realizację w wybranym miejscu i w moim studio.',
        },
        ad: {
          title: 'Adalbertus',
          typeLabel: 'kampania',
          description:
            'Sesja zdjęciowa męskich koszul i retusz zdjęć dla marki Adalbertus na stronę www zrealizowana przy współpracy z agencją w wybranych kilku lokacjach w Warszawie.',
        },
        af: {
          title: 'Atelier Fragrant',
          typeLabel: 'edytorial',
          description:
            'Edytorial dla marki Atelier Fragrant jako narracyjny koncept serii perfum razem z jej twórczynią. Sesja w studio i w ogrodzie. Zapach koktajlowo-cytrusowy.',
        },
        msn: {
          title: 'Meccij - Smaki Natury',
          typeLabel: 'sesja produkt',
          description:
            'Sesja suszonych owoców i orzechów dla marki Meccije - Smaki Natury na stronę www.',
        },
        an: {
          title: 'An Handmade',
          typeLabel: 'sesja produkt',
          description: 'Sesja produktów dla marki An Handmade na stronę www i social media.',
        },
        bb: {
          title: 'Agencja Ballaboom',
          typeLabel: 'sesja produkt',
          description:
            'Sesja mundurków szkolnych zaprojektowanych przez agencję Balaboom na potrzeby oferty dla prywatnych szkół podstawowych.',
        },
        dnl: {
          title: 'Denley',
          typeLabel: 'sesja produkt',
          description:
            'Sesja produktowa w stylu lifestyle dla marki Denley na stronę www, oferta promocyjna.',
        },
      },
      travelCaptions: [
        'Rzym, styczeń 2020',
        'Jamajka, 2017',
        'Mazury, 2020',
        'Sycylia, 2019',
        'Sycylia, 2019',
        'Sycylia, 2019',
        'Sycylia, 2019',
        'Rzym, styczeń 2020',
      ],
    },
    video: {
      pageTitle: 'TWÓRCA WIDEO',
      intro:
        'Uwielbiam opowiadać historie poprzez obraz. Tworzę krótkie filmy dokumentalne i promocyjne, łącząc emocje, autentyczność i starannie dobraną muzykę. Moje produkcje sprawdzają się w budowaniu wizerunku, storytellingu i promocji produktów.',
      watchBtn: 'ZOBACZ',
      items: [
        {
          title: 'DJ LuLu Malina',
          description: 'wideo reels na Instagram z eventu „Techno jest kobietą”',
        },
        {
          title: 'Medycyna Dźwięku',
          description: 'wideo reels na Instagram promujący warsztaty bębniarskie',
        },
        {
          title: 'Ola Birycka',
          description: 'wideo reels o artystce i jej twórczości, pełne autentycznej historii',
        },
        {
          title: 'Kamil Popławski',
          description: 'Kamil Popławski i jego spojrzenie na świat przez pryzmat coachingu',
        },
        {
          title: 'Oeaperol',
          description:
            'relacja z eventu dla influencerów. Poznaj nową ambasadorkę Magdalenę Boczarską',
        },
        {
          title: 'Nitya Meditation',
          description: '„Spotkanie z Satsangiem w Oddechowie” 2024 r.',
        },
      ],
    },
    iris: {
      pageTitle: 'ZDJĘCIE TĘCZÓWKI OKA',
      subtitle: 'To wyjątkowy prezent i dekoracja wnętrza.',
      intro:
        'Tęczówka oka to naturalne, unikalne dzieło natury. W połączeniu z tłem zaprojektowanym specjalnie dla Ciebie, powstaje obraz, który idealnie oddaje Twoją osobowość i indywidualność.',
      decorTitle: 'Artystyczna dekoracja Twojego wnętrza!',
      decorBody:
        'Odświeżone wnętrze zasługuje na wyjątkowy akcent. Zdjęcie tęczówki oka, wykonane na szkle lub bawełnianym papierze rag, podkreśli charakter Twojej przestrzeni. Idealne do salonu, sypialni czy biura – doda elegancji i unikalnego stylu.',
      dateTitle: 'Niezapomniana randka w moim studio!',
      dateBody:
        'Zatrzymaj magię Waszej miłości w wyjątkowym dziele sztuki. Podczas spotkania uwiecznię Wasze tęczówki, odkrywając ich unikalne piękno. Razem stworzymy personalizowaną kompozycję, która stanie się symbolem Waszej relacji.',
      seePricingBtn: 'Zobacz cennik',
      highlightTitle: 'Zdjęcie tęczówki oka w artystycznej oprawie będzie idealnym wyborem.',
      highlightBody:
        'Takie zdjęcie wykonane z pasją, to doskonały sposób na uchwycenie i zachowanie niepowtarzalnej chwili w niebanalny sposób.',
      finishTitle: 'Mat czy Błysk? Którą wersję wybrać do druku?',
      matteTitle: 'Papier - MAT',
      matteBody:
        'Wydruk na matowym, bawełnianym papierze, podklejonym na piance i oprawiony w aluminiową czarną ramę. Gotowy do powieszenia na ścianie.',
      glossTitle: 'Szkło - BŁYSK',
      glossBody: 'Wydruk na szkle z zawieszką. Gotowy do powieszenia na ścianie.',
      samePriceNote: 'MAT i BŁYSK w tej samej cenie!',
      pricingSingle: 'single',
      pricingTogether: 'together',
      netLabel: 'netto',
      pricingRows: [
        { label: 'wydruk 30x30 *', single: '500 zł', together: '760 zł' },
        { label: 'wydruk 50x50 *', single: '700 zł', together: '960 zł' },
        { label: 'wydruk 70x70 *', single: '900 zł', together: '1160 zł' },
        { label: 'wydruk 100x100 *', single: '1200 zł', together: '1460 zł' },
        { label: 'wersja digital, do druku **', single: '650 zł', together: '900 zł' },
      ],
      footnote1:
        '* Oferta obejmuje przygotowanie projektu i wydruk w wybranym formacie. Klient otrzymuje również plik w rozdzielczości do internetu (1080x1080 px, 72 dpi).',
      footnote2:
        '** Oferta obejmuje przygotowanie projektu i plik w wysokiej rozdzielczości do druku we własnym zakresie (5300x5300 px, 300 dpi, RGB + CMYK). Klient otrzymuje również plik w skompresowanej rozdzielczości w celu publikacji w internecie (1080x1080 px, 72 dpi).',
      bookVoucherBtn: 'Zarezerwuj voucher',
      exhibitionTitle:
        'Wystawa „Sztuka spojrzenia” w Galerii Sztuki Współczesnej w Jastrzębiu Zdroju.',
      exhibitionP1:
        'Jest to dla mnie wielkie wyróżnienie. Projekt został wyróżniony i pokazany szerszej publiczności podczas wyjątkowej wystawy „Sztuka spojrzenia”.',
      exhibitionP2:
        'Przygotowałam 30 unikalnych projektów, które pokazałam światu. Część z nich wydrukowana na szkle, co dodaje głębi i podkreśla detale, a część na papierze bawełnianym, matowym, elegancko oprawiona w ramy aluminiowe. Każda praca to wynik mojej pasji i zaangażowania.',
      exhibitionP3:
        'Wystawa odbyła się 25.10.2024 – 08.12.2024 r. w Galerii Sztuki Współczesnej, ul. Witczaka 3 w Jastrzębiu Zdroju. Obecnie szukam ciekawego miejsca w Warszawie, w którym mogłabym zaprezentować moją sztukę.',
      ctaTitle:
        'Napisz lub zadzwoń i zarezerwuj spotkanie w studio dla siebie lub voucher dla bliskiej osoby!',
    },
    illustrator: {
      pageTitle: 'ILUSTRATOR',
      intro:
        'Rysunek towarzyszy mi od zawsze. Zaczynałam od ołówka, teraz tworzę na tablecie graficznym, stale rozwijając swój styl. Moje konturowe ilustracje często znajdują zastosowanie w projektach logo, ikonach na strony internetowe oraz materiałach reklamowych. Precyzja, prostota i charakterystyczna linia to cechy, które wyróżniają moje prace.',
    },
    graphicDesigner: {
      pageTitle: 'PROJEKTANT GRAFICZNY',
      downloadLabel: 'Pobierz [PDF] z moim CV i portfolio graficznym.',
      downloadBtn: 'Pobierz',
      sectionTitle: 'Projektowanie graficzne i postprodukcja',
      skills: [
        { title: 'projektowanie', items: ['strony www', 'branding', 'key visual'] },
        { title: 'edycja foto', items: ['retusz', 'kolaż'] },
        { title: 'wideo montaż', items: ['relacja z eventu', 'reels', 'videocast'] },
        { title: 'animacja', items: ['tekstowa', 'instruktażowa'] },
      ],
    },
    lightbox: {
      close: 'Zamknij podgląd',
      prev: 'Poprzednie zdjęcie',
      next: 'Następne zdjęcie',
    },
  },

  ka: {
    meta: {
      title: 'studiopat.pl — ფოტოგრაფი, ვიდეოგრაფი და გრაფიკული დიზაინერი',
      description:
        'პატრიცია გუზი — ფოტოგრაფი, ვიდეოგრაფი, გრაფიკული დიზაინერი, ილუსტრატორი და საავტორო პროექტი „თვალის ფერადი გარსის ფოტო“. თბილისი და ვარშავა.',
    },
    nav: {
      menu: 'მენიუ',
      close: 'დახურვა',
      home: 'მთავარი',
      photographer: 'ფოტოგრაფი',
      videoCreator: 'ვიდეოგრაფი',
      irisProject: 'თვალის ფერადი გარსის ფოტო',
      illustrator: 'ილუსტრატორი',
      graphicDesigner: 'გრაფიკული დიზაინერი',
      bookSession: 'დაჯავშნა',
      backToTop: 'ზევით',
      subtitle: 'ფოტოგრაფი & ვიდეოგრაფი\n& გრაფიკული დიზაინერი',
      languageLabel: 'აირჩიეთ ენა',
    },
    home: {
      tagline:
        'პროდიუსერებო, მენეჯერებო, ბიზნესის მფლობელებო და მეგობრებო — შევქმნათ რაღაც განსაკუთრებული!',
      aboutTitleLine1: 'ფოტოგრაფია,',
      aboutTitleLine2: 'ჩემი ცხოვრების სტილია',
      aboutP1: 'ადამიანებთან მუშაობა ჩემთვის უწყვეტი მოტივაციისა და შთაგონების წყაროა.',
      aboutP2:
        'ფოტოგრაფია ყოველთვის ჩემი ცხოვრების ნაწილი იყო — ის ჩემს ვნებად იქცა, რომელმაც გრაფიკის სამყაროს კარი გამიღო. დღეს, ამ ორი მიმართულების გაერთიანებით, მრავალმხრივ ვქმნი: ვმუშაობ გრაფიკულ დიზაინზე, ფოტოგრაფიაზე, ვიდეო გადაღებასა და მონტაჟზე Adobe-ის პაკეტში, ასევე ვხატავ პორტრეტებსა და ილუსტრაციებს Procreate-ში iPad Pro-ზე.',
      aboutP3Before: '2023 წლიდან ვმუშაობ საავტორო პროექტზე ',
      aboutP3Highlight: '„თვალის ფერადი გარსის ფოტო“',
      aboutP3After:
        ', რომელიც სულ უფრო მეტ ადამიანს იზიდავს. თვალის მაკრო ფოტოგრაფიასთან ერთად ვქმნი პერსონალიზებულ ფონს, რომელიც ხაზს უსვამს მზერას და მას უნიკალურ ხელოვნების ნიმუშად აქცევს.',
      aboutP4Before: 'უკვე მქონდა პირველი პერსონალური ',
      aboutP4Highlight: 'გამოფენა „მზერის ხელოვნება“ თანამედროვე ხელოვნების გალერეაში',
      aboutP4After:
        ' (იასტშემბიე-ზდრუი, პოლონეთი). ჩემი ნამუშევრები დაფასდა არტ-სამყაროში და აღიქმება როგორც თანამედროვე ინტერიერის ხელოვნება.',
      aboutP5Before: 'ჩემს ნამუშევრებსა და პროექტებს შეგიძლიათ თვალი ადევნოთ Instagram-ზე ',
      aboutP5Handle: '@patka.studiopat',
      aboutP5After: ' — შემოგვიერთდით!',
      processTitle: 'შემოქმედებითი პროცესი',
      processItems: [
        {
          title: 'კონცეფცია',
          body: 'ყოველი პროექტი იდეით იწყება. თქვენი მოლოდინების მოკლე აღწერაც კი საკმარისია იმისთვის, რომ ზუსტად გავიგო თქვენი ხედვა და სამუშაო სწორ გზაზე დავაყენო.',
        },
        {
          title: 'ტექნიკა',
          body: 'ვმუშაობ პროფესიონალური ფოტოკამერით Canon R5 და სტუდიური განათების სისტემით, რაც ფოტოებისა და ვიდეოს უმაღლეს ხარისხს უზრუნველყოფს. სრულად ვფლობ Adobe CC-ის პაკეტს.',
        },
        {
          title: 'სტუდია',
          body: 'ფოტოსესია შეგვიძლია ჩავატაროთ თქვენ მიერ შერჩეულ ინტერიერში, სტუდიაში ან გარე ლოკაციაზე. ჩემი სტუდია თბილისში ამჟამად მზადების პროცესშია — ეს იქნება გამორჩეული სივრცე პროექტისთვის „თვალის ფერადი გარსის ფოტო“.',
        },
        {
          title: 'გამოცდილება',
          body: 'წლების განმავლობაში ვაერთიანებ ფოტოგრაფიას, გრაფიკასა და ანიმაციას ერთიან, ესთეტიკურ პროექტებში. ვქმნი ვებსაიტებისა და სოციალური მედიისთვის მორგებულ ვიზუალურ კონტენტს, რომელიც ზრდის ბრენდის მიმზიდველობას.',
        },
        {
          title: 'კრეატიულობა და მულტიფუნქციურობა',
          body: 'ჩემი შემოქმედებითი მხარე ფოტოგრაფიაზე ბევრად მეტია. ვხატავ პორტრეტებს, ვქმნი ლოგოებს, აიკონებსა და გრაფიკას, ასევე ვაკეთებ ფოტო რეტუშს, ვიდეო მონტაჟსა და ანიმაციას.',
        },
        {
          title: 'პროექტი „თვალის ფერადი გარსის ფოტო“',
          body: 'საავტორო პროექტი, რომელსაც ჩემს სტუდიაში ვქმნი. დაბეჭდილი და დახვეწილად ჩარჩოში ჩასმული ნამუშევრები აერთიანებს თქვენი თვალის ფერად გარსსა და პერსონალიზებულ ფონს. ეს არის ორიგინალური საჩუქარი და უნიკალური მოგონება.',
        },
      ],
    },
    contact: {
      visitLabel: 'ეწვიეთ ჩემს სტუდიას',
      visitValue: 'თბილისი ან ვარშავა',
      callLabel: 'დამირეკეთ',
      emailLabel: 'მომწერეთ',
      whatsappCta: 'WhatsApp',
      callCta: 'დარეკვა',
      bookCta: 'დაჯავშნე სესია',
      copyright: 'კერძო ბიზნესის მხარდაჭერით თქვენ ოცნებებს ახდენთ © Copyright by Patrycja Guz',
    },
    booking: {
      sectionEyebrow: 'ვიზიტის დაჯავშნა',
      title: 'დაჯავშნეთ სესია ან სასაჩუქრე ვაუჩერი',
      subtitle:
        'შეავსეთ მოკლე ფორმა და მალევე დაგიკავშირდებით თავისუფალი თარიღებით. ასევე შეგიძლიათ გაგზავნოთ მოთხოვნა პირდაპირ WhatsApp-ში.',
      openModalBtn: 'დაჯავშნე სესია',
      nameLabel: 'სახელი და გვარი',
      namePlaceholder: 'მაგ. ნინო ბერიძე',
      contactLabel: 'ტელეფონის ნომერი ან ელ-ფოსტა',
      contactPlaceholder: '+995 5XX XXX XXX ან email@domain.ge',
      serviceLabel: 'აირჩიეთ მომსახურება',
      services: [
        { value: 'iris', label: 'თვალის ფერადი გარსის ფოტო (Single / Together / ვაუჩერი)' },
        { value: 'portrait', label: 'ფოტოგრაფია — სტუდიური პორტრეტი' },
        { value: 'lifestyle', label: 'ფოტოგრაფია — ლაიფსტაილი / ბიზნესი' },
        { value: 'product', label: 'ფოტოგრაფია — პროდუქტი / კამპანია' },
        { value: 'reportage', label: 'ფოტოგრაფია — რეპორტაჟი / ბექსთეიჯი' },
        { value: 'interior', label: 'ფოტოგრაფია — ინტერიერი' },
        { value: 'video', label: 'ვიდეო გადაღება / Reels / მონტაჟი' },
        { value: 'design', label: 'გრაფიკული დიზაინი / ილუსტრაცია' },
      ],
      cityLabel: 'ლოკაცია',
      cities: [
        { value: 'თბილისი', label: 'თბილისი' },
        { value: 'ვარშავა', label: 'ვარშავა' },
        { value: 'ონლაინ / სხვა', label: 'ონლაინ / სხვა ლოკაცია' },
      ],
      dateLabel: 'სასურველი თარიღი',
      messageLabel: 'პროექტის მოკლე აღწერა ან კითხვა',
      messagePlaceholder: 'მოკლედ აღწერეთ თქვენი იდეა, ადამიანების რაოდენობა ან სასურველი ფორმატი...',
      submitBtn: 'ჯავშნის გაგზავნა',
      submittingBtn: 'მზადდება...',
      whatsappDirectBtn: 'გაგზავნა WhatsApp-ით',
      emailDirectBtn: 'გაგზავნა ელ-ფოსტით',
      successTitle: 'თქვენი მოთხოვნა მზადაა გასაგზავნად!',
      successBody:
        'მონაცემები შენახულია. აირჩიეთ სასურველი არხი და ერთი დაჭერით გაუგზავნეთ პატრიციას დეტალები (WhatsApp ან ელ-ფოსტა):',
      newBookingBtn: 'ახალი ჯავშანი',
      errors: {
        nameRequired: 'გთხოვთ მიუთითოთ თქვენი სახელი და გვარი.',
        contactRequired: 'გთხოვთ მიუთითოთ ტელეფონის ნომერი ან ელ-ფოსტა.',
        contactInvalid: 'შეიყვანეთ სწორი ტელეფონის ნომერი ან ელ-ფოსტა.',
        messageShort: 'გთხოვთ დაამატოთ მოკლე შეტყობინება (მინ. 5 სიმბოლო).',
      },
      whatsappPrefix: 'გამარჯობა პატრიცია! მინდა დავჯავშნო სესია StudioPat-ში:',
    },
    photography: {
      pageTitle: 'ფოტოგრაფი',
      tabs: [
        { id: 'portret', line1: 'პორტრეტი', line2: 'სტუდიაში' },
        { id: 'reportaz', line1: 'რეპორტაჟი', line2: 'ბექსთეიჯი' },
        { id: 'lifestyle', line1: 'ლაიფსტაილი', line2: 'ბიზნესი' },
        { id: 'produkt', line1: 'პროდუქტი', line2: 'კამპანია' },
        { id: 'wnetrza', line1: 'ინტერიერი', line2: 'პროექტები' },
        { id: 'podroze', line1: 'მოგზაურობა', line2: 'ხედები' },
      ],
      descriptions: {
        portret:
          'შავ-თეთრი სტუდიური სესიები, სავსე ემოციით, მგრძნობელობითა და ავთენტურობით — წამის შეჩერების ჩემი უსაყვარლესი ფორმა.',
        reportaz:
          'ვიჭერ ღონისძიებების ყველაზე მნიშვნელოვან მომენტებს, ვაერთიანებ დაკვირვების უნარსა და მრავალწლიან ტექნიკურ გამოცდილებას.',
        lifestyle:
          'ბიზნეს ფოტოსესიები ღია სივრცეში ან შერჩეულ ლოკაციაზე. სინათლესთან, დღის დროსთან და გარემოს ატმოსფეროსთან მუშაობა ქმნის კადრებს, რომლებიც ბრენდისა და პიროვნების ხასიათს გადმოსცემს.',
        produkt:
          'კონცეფციიდან და მუდბორდიდან სრულ ფოტოსესიამდე — ზუსტად დამუშავებული კადრები მკაფიო გაყიდვებისა და საიმიჯო მიზნით.',
        wnetrza:
          'ელეგანტური, ჰარმონიული ინტერიერის ფოტოები, დახვეწილი კომპოზიციით, განათებითა და დეტალებით. იდეალურია უძრავი ქონებისა და დიზაინ-პროექტების პრეზენტაციისთვის.',
        podroze: 'საავტორო ფოტოები მსოფლიოს სხვადასხვა კუთხიდან.',
      },
      viewProject: 'ნახვა',
      backToCampaigns: 'ყველა კამპანია',
      clientWebsite: 'კლიენტის ვებსაიტი',
      campaigns: {
        md: {
          title: 'Mua Design',
          typeLabel: 'ედიტორიალი',
          description:
            'სამკაულების ედიტორიალი, ფოტოსესია და რეტუში ბრენდ Mua Design-ის ვებსაიტისთვის, გადაღებული ჩემს სტუდიაში — ნამუშევარი გამოქვეყნდა British Vogue-ში.',
        },
        sm: {
          title: 'Santa Medicina',
          typeLabel: 'კამპანია',
          description:
            'ბრენდ Santa Medicina-ს თმის შამპუნების კამპანია ვებსაიტისთვის — მომზადებული კონცეფციიდან გადაღებამდე შერჩეულ ლოკაციასა და ჩემს სტუდიაში.',
        },
        ad: {
          title: 'Adalbertus',
          typeLabel: 'კამპანია',
          description:
            'მამაკაცის პერანგების ფოტოსესია და რეტუში ბრენდ Adalbertus-ის ვებსაიტისთვის, გადაღებული სააგენტოსთან თანამშრომლობით ვარშავის რამდენიმე ლოკაციაზე.',
        },
        af: {
          title: 'Atelier Fragrant',
          typeLabel: 'ედიტორიალი',
          description:
            'ბრენდ Atelier Fragrant-ის ედიტორიალი — სუნამოების სერიის ნარატიული კონცეფცია მის შემქმნელთან ერთად. სესია სტუდიასა და ბაღში, ციტრუსოვან-კოქტეილის არომატით.',
        },
        msn: {
          title: 'Meccij - Smaki Natury',
          typeLabel: 'პროდუქტის სესია',
          description:
            'ჩირისა და თხილეულის პროდუქტული ფოტოსესია ბრენდ Meccije - Smaki Natury-ს ვებსაიტისთვის.',
        },
        an: {
          title: 'An Handmade',
          typeLabel: 'პროდუქტის სესია',
          description:
            'პროდუქტების ფოტოსესია ბრენდ An Handmade-ის ვებსაიტისა და სოციალური მედიისთვის.',
        },
        bb: {
          title: 'Agencja Ballaboom',
          typeLabel: 'პროდუქტის სესია',
          description:
            'სააგენტო Balaboom-ის მიერ შექმნილი სასკოლო ფორმების ფოტოსესია კერძო დაწყებითი სკოლების შეთავაზებისთვის.',
        },
        dnl: {
          title: 'Denley',
          typeLabel: 'პროდუქტის სესია',
          description:
            'ლაიფსტაილ სტილის პროდუქტული ფოტოსესია ბრენდ Denley-ს ვებსაიტისა და სარეკლამო კამპანიისთვის.',
        },
      },
      travelCaptions: [
        'რომი, იანვარი 2020',
        'იამაიკა, 2017',
        'მაზურია, 2020',
        'სიცილია, 2019',
        'სიცილია, 2019',
        'სიცილია, 2019',
        'სიცილია, 2019',
        'რომი, იანვარი 2020',
      ],
    },
    video: {
      pageTitle: 'ვიდეოგრაფი',
      intro:
        'მიყვარს ისტორიების მოყოლა კადრებით. ვქმნი მოკლე დოკუმენტურ და სარეკლამო ვიდეოებს, სადაც ერთიანდება ემოცია, ავთენტურობა და ზუსტად შერჩეული მუსიკა. ჩემი ნამუშევრები ეფექტურია იმიჯის შექმნისთვის, სთორითელინგისა და პროდუქტის პოპულარიზაციისთვის.',
      watchBtn: 'ნახვა',
      items: [
        {
          title: 'DJ LuLu Malina',
          description: 'Instagram Reels ვიდეო ღონისძიებიდან „Techno jest kobietą“',
        },
        {
          title: 'Medycyna Dźwięku',
          description: 'Instagram Reels ვიდეო დრამერების ვორქშოპის პრომოუშენისთვის',
        },
        {
          title: 'Ola Birycka',
          description: 'Reels ვიდეო ხელოვანსა და მის შემოქმედებაზე, სავსე ავთენტური ისტორიით',
        },
        {
          title: 'Kamil Popławski',
          description: 'კამილ პოპლავსკი და მისი ხედვა სამყაროზე ქოუჩინგის პრიზმაში',
        },
        {
          title: 'Oeaperol',
          description:
            'რეპორტაჟი ინფლუენსერების ივენთიდან. გაიცანით ახალი ამბასადორი მაგდალენა ბოჩარსკა',
        },
        {
          title: 'Nitya Meditation',
          description: '„შეხვედრა სატსანგთან ოდეხოვოში“ 2024 წ.',
        },
      ],
    },
    iris: {
      pageTitle: 'თვალის ფერადი გარსის ფოტო',
      subtitle: 'გამორჩეული საჩუქარი და ინტერიერის ხელოვნება.',
      intro:
        'თვალის ფერადი გარსი ბუნების უნიკალური ქმნილებაა. სპეციალურად თქვენთვის შექმნილ ფონთან ერთად იბადება ნამუშევარი, რომელიც იდეალურად ასახავს თქვენს პიროვნებასა და ინდივიდუალობას.',
      decorTitle: 'თქვენი ინტერიერის არტისტული დეკორაცია!',
      decorBody:
        'განახლებული ინტერიერი განსაკუთრებულ აქცენტს იმსახურებს. მინაზე ან ბამბის არტ-ქაღალდზე დაბეჭდილი თვალის ფერადი გარსის ფოტო ხაზს უსვამს სივრცის ხასიათს — იდეალურია მისაღებისთვის, საძინებლისთვის ან ოფისისთვის.',
      dateTitle: 'დაუვიწყარი პაემანი ჩემს სტუდიაში!',
      dateBody:
        'შეაჩერეთ თქვენი სიყვარულის მაგია გამორჩეულ ხელოვნების ნიმუშში. შეხვედრისას გადავიღებ თქვენი თვალების ფერად გარსს და ერთად შევქმნით პერსონალიზებულ კომპოზიციას, რომელიც თქვენი ურთიერთობის სიმბოლო გახდება.',
      seePricingBtn: 'ფასების ნახვა',
      highlightTitle: 'არტისტულად გაფორმებული თვალის ფერადი გარსის ფოტო იდეალური არჩევანია.',
      highlightBody:
        'ვნებით შექმნილი ასეთი ფოტო საუკეთესო გზაა განსაკუთრებული წამის არაორდინარულად დასამახსოვრებლად.',
      finishTitle: 'მატი თუ პრიალა? რომელი ვერსია ავირჩიოთ ბეჭდვისთვის?',
      matteTitle: 'ქაღალდი — MAT',
      matteBody:
        'ბეჭდვა მატ, ბამბის არტ-ქაღალდზე, დაკრული მყარ ფუძეზე და ჩასმული შავ ალუმინის ჩარჩოში. მზადაა კედელზე დასაკიდად.',
      glossTitle: 'მინა — GLOSS',
      glossBody: 'ბეჭდვა მინაზე საკიდით. ღრმა ფერები და მკვეთრი დეტალები. მზადაა კედელზე დასაკიდად.',
      samePriceNote: 'MAT და GLOSS ერთსა და იმავე ფასში!',
      pricingSingle: 'single (1 თვალი)',
      pricingTogether: 'together (2 თვალი)',
      netLabel: 'ნეტო',
      pricingRows: [
        { label: 'ბეჭდვა 30x30 *', single: '500 zł', together: '760 zł' },
        { label: 'ბეჭდვა 50x50 *', single: '700 zł', together: '960 zł' },
        { label: 'ბეჭდვა 70x70 *', single: '900 zł', together: '1160 zł' },
        { label: 'ბეჭდვა 100x100 *', single: '1200 zł', together: '1460 zł' },
        { label: 'ციფრული ვერსია საბეჭდად **', single: '650 zł', together: '900 zł' },
      ],
      footnote1:
        '* შეთავაზება მოიცავს დიზაინის მომზადებას და ბეჭდვას არჩეულ ფორმატში. კლიენტი ასევე იღებს ვებ-ვერსიას (1080x1080 px, 72 dpi).',
      footnote2:
        '** შეთავაზება მოიცავს დიზაინის მომზადებას და მაღალი გარჩევადობის საბეჭდ ფაილს (5300x5300 px, 300 dpi, RGB + CMYK) + ვებ-ვერსიას სოციალური მედიისთვის (1080x1080 px, 72 dpi).',
      bookVoucherBtn: 'დაჯავშნე ვაუჩერი',
      exhibitionTitle:
        'გამოფენა „მზერის ხელოვნება“ თანამედროვე ხელოვნების გალერეაში (იასტშემბიე-ზდრუი).',
      exhibitionP1:
        'ეს ჩემთვის დიდი აღიარებაა. პროექტი გამორჩეულად წარადგინეს ფართო აუდიტორიის წინაშე გამოფენაზე „მზერის ხელოვნება“.',
      exhibitionP2:
        'მოვამზადე 30 უნიკალური ნამუშევარი. ნაწილი დაიბეჭდა მინაზე, რაც სიღრმესა და დეტალებს უსვამს ხაზს, ნაწილი კი მატ ბამბის ქაღალდზე ელეგანტურ ალუმინის ჩარჩოებში.',
      exhibitionP3:
        'გამოფენა გაიმართა 25.10.2024 – 08.12.2024 წწ. თანამედროვე ხელოვნების გალერეაში (ul. Witczaka 3, Jastrzębie-Zdrój). ამჟამად ვეძებ საინტერესო სივრცეს ვარშავასა და თბილისში ჩემი ხელოვნების წარსადგენად.',
      ctaTitle:
        'მომწერეთ ან დამირეკეთ და დაჯავშნეთ სტუდიური შეხვედრა თქვენთვის ან სასაჩუქრე ვაუჩერი საყვარელი ადამიანისთვის!',
    },
    illustrator: {
      pageTitle: 'ილუსტრატორი',
      intro:
        'ხატვა ყოველთვის ჩემი თანამგზავრი იყო. ფანქრით დავიწყე, ახლა კი გრაფიკულ პლანშეტზე ვქმნი და მუდმივად ვავითარებ ჩემს სტილს. ჩემი კონტურული ილუსტრაციები ხშირად გამოიყენება ლოგოებში, ვებ-აიკონებსა და სარეკლამო მასალებში. სიზუსტე, სიმარტივე და დამახასიათებელი ხაზი ჩემი ნამუშევრების მთავარი ნიშანია.',
    },
    graphicDesigner: {
      pageTitle: 'გრაფიკული დიზაინერი',
      downloadLabel: 'ჩამოტვირთეთ [PDF] ჩემი CV და გრაფიკული პორტფოლიო.',
      downloadBtn: 'ჩამოტვირთვა',
      sectionTitle: 'გრაფიკული დიზაინი და პოსტპროდაქშენი',
      skills: [
        { title: 'დიზაინი', items: ['ვებსაიტები', 'ბრენდინგი', 'key visual'] },
        { title: 'ფოტო ედითი', items: ['რეტუში', 'კოლაჟი'] },
        { title: 'ვიდეო მონტაჟი', items: ['ივენთის რეპორტაჟი', 'reels', 'ვიდეოკასტი'] },
        { title: 'ანიმაცია', items: ['ტექსტური', 'საინსტრუქციო'] },
      ],
    },
    lightbox: {
      close: 'დახურვა',
      prev: 'წინა ფოტო',
      next: 'შემდეგი ფოტო',
    },
  },

  en: {
    meta: {
      title: 'studiopat.pl — Photographer & Video Creator & Graphic Designer',
      description:
        'Patrycja Guz — Photographer, video creator, graphic designer, illustrator, and the Iris Photography art project. Tbilisi & Warsaw.',
    },
    nav: {
      menu: 'MENU',
      close: 'CLOSE',
      home: 'HOME',
      photographer: 'PHOTOGRAPHER',
      videoCreator: 'VIDEO CREATOR',
      irisProject: 'IRIS PHOTOGRAPHY',
      illustrator: 'ILLUSTRATOR',
      graphicDesigner: 'GRAPHIC DESIGNER',
      bookSession: 'BOOKING',
      backToTop: 'BACK TO TOP',
      subtitle: 'Photographer & Video Creator\n& Graphic Designer',
      languageLabel: 'Select language',
    },
    home: {
      tagline: "Producers, managers, owners, and friends — let's create something extraordinary!",
      aboutTitleLine1: 'PHOTOGRAPHY,',
      aboutTitleLine2: 'IS MY WAY OF LIFE',
      aboutP1: 'Working with people is my constant source of motivation and inspiration.',
      aboutP2:
        'Photography has always been with me — it became a passion that opened the door to the world of graphic design. Today, combining both fields, I create across multiple disciplines: graphic design, photography, and video shooting & editing in the Adobe suite. I also draw portraits and illustrations in Procreate on iPad Pro.',
      aboutP3Before: 'Since 2023, I have been developing the ',
      aboutP3Highlight: '"IRIS PHOTOGRAPHY"',
      aboutP3After:
        ' project, gaining a growing audience. Alongside macro eye photography, I design a bespoke background that elevates the gaze and transforms it into a one-of-a-kind artwork.',
      aboutP4Before: 'I have held my first solo ',
      aboutP4Highlight: 'exhibition "The Art of the Gaze" at the Gallery of Contemporary Art',
      aboutP4After:
        ' in Jastrzębie-Zdrój. My pieces have been recognized in the art world and are cherished as contemporary wall art for home interiors.',
      aboutP5Before: 'Follow my latest works and projects on Instagram ',
      aboutP5Handle: '@patka.studiopat',
      aboutP5After: ' Welcome!',
      processTitle: 'CREATIVE PROCESS',
      processItems: [
        {
          title: 'CONCEPT',
          body: 'Every project begins with an idea. Even a brief outline of your expectations lets me understand your vision and steer the production in the right direction.',
        },
        {
          title: 'EQUIPMENT',
          body: 'I shoot on professional Canon R5 camera gear paired with studio strobe lighting to guarantee the highest photo and video quality. I work across the full Adobe CC suite.',
        },
        {
          title: 'STUDIO',
          body: 'We can shoot in an interior of your choice, in the studio, or on location outdoors. My Tbilisi studio is currently under construction — a dedicated space crafted for the "Iris Photography" project.',
        },
        {
          title: 'EXPERIENCE',
          body: 'For years I have blended photography, graphic design, and motion into cohesive, refined projects. I craft visuals tailored for websites and social media that elevate brand impact.',
        },
        {
          title: 'CREATIVITY & VERSATILITY',
          body: 'My artistic practice goes beyond photography. I illustrate portraits, design logos, icons, and brand graphics, and deliver photo retouching, video editing, and animations.',
        },
        {
          title: 'PROJECT "IRIS PHOTOGRAPHY"',
          body: 'An original art project created in my studio. Printed and beautifully framed artworks combining your iris with a custom-designed background that highlights its color and texture — a memorable gift and timeless keepsake.',
        },
      ],
    },
    contact: {
      visitLabel: 'VISIT MY STUDIO',
      visitValue: 'TBILISI OR WARSAW',
      callLabel: 'CALL ME',
      emailLabel: 'WRITE TO ME',
      whatsappCta: 'WhatsApp',
      callCta: 'Call',
      bookCta: 'Book a session',
      copyright: 'By supporting a private business, you make dreams come true © Copyright by Patrycja Guz',
    },
    booking: {
      sectionEyebrow: 'BOOK A SESSION',
      title: 'RESERVE A SHOOT OR GIFT VOUCHER',
      subtitle:
        'Fill out the quick form below and I will get back to you with available dates. You can also send your booking request directly via WhatsApp.',
      openModalBtn: 'Book a session',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Anna Smith',
      contactLabel: 'Phone number or email',
      contactPlaceholder: '+995 / +48 or name@domain.com',
      serviceLabel: 'Service type',
      services: [
        { value: 'iris', label: 'Iris Photography (Single / Together / Gift Voucher)' },
        { value: 'portrait', label: 'Photography — Studio Portrait' },
        { value: 'lifestyle', label: 'Photography — Lifestyle / Business' },
        { value: 'product', label: 'Photography — Product / Campaign' },
        { value: 'reportage', label: 'Photography — Reportage / Backstage' },
        { value: 'interior', label: 'Photography — Interiors' },
        { value: 'video', label: 'Video Creator / Reels / Editing' },
        { value: 'design', label: 'Graphic Design / Illustration' },
      ],
      cityLabel: 'Location',
      cities: [
        { value: 'Tbilisi', label: 'Tbilisi' },
        { value: 'Warsaw', label: 'Warsaw' },
        { value: 'Online / Other', label: 'Online / Other location' },
      ],
      dateLabel: 'Preferred date',
      messageLabel: 'Project brief or questions',
      messagePlaceholder: 'Briefly describe your idea, number of people, or desired outcome...',
      submitBtn: 'Send booking request',
      submittingBtn: 'Preparing...',
      whatsappDirectBtn: 'Send via WhatsApp',
      emailDirectBtn: 'Send via Email',
      successTitle: 'Your booking request is ready!',
      successBody:
        'Your details are prepared. Choose below to send them instantly to Patrycja via WhatsApp or Email:',
      newBookingBtn: 'New booking',
      errors: {
        nameRequired: 'Please enter your name.',
        contactRequired: 'Please enter a phone number or email address.',
        contactInvalid: 'Please enter a valid phone number or email address.',
        messageShort: 'Please add a short note about your project (at least 5 characters).',
      },
      whatsappPrefix: 'Hi Patrycja! I would like to book a session at StudioPat:',
    },
    photography: {
      pageTitle: 'PHOTOGRAPHER',
      tabs: [
        { id: 'portret', line1: 'portrait', line2: 'in studio' },
        { id: 'reportaz', line1: 'reportage', line2: 'backstage' },
        { id: 'lifestyle', line1: 'lifestyle', line2: 'business' },
        { id: 'produkt', line1: 'product', line2: 'campaign' },
        { id: 'wnetrza', line1: 'INTERIORS', line2: 'spaces' },
        { id: 'podroze', line1: 'travel', line2: 'views' },
      ],
      descriptions: {
        portret:
          'Black-and-white studio sessions filled with emotion, sensuality, and authenticity — my favorite way of capturing a moment.',
        reportaz:
          'Capturing key event moments by combining a keen eye for observation with years of technical experience.',
        lifestyle:
          'Business sessions outdoors or on location. Working with natural light, time of day, and atmosphere to capture the true character of a brand and person.',
        produkt:
          'From concept and moodboard to full production and retouching — commercial and brand imagery crafted to convert and captivate.',
        wnetrza:
          'Elegant, harmonious interior photography refined in composition, lighting, and detail. Ideal for real estate, interior design, and unique architectural spaces.',
        podroze: 'Original travel photographs from different corners of the world.',
      },
      viewProject: 'view',
      backToCampaigns: 'All campaigns',
      clientWebsite: 'Client website',
      campaigns: {
        md: {
          title: 'Mua Design',
          typeLabel: 'editorial',
          description:
            'Jewelry editorial, studio photoshoot, and retouching for Mua Design’s website — featured in British Vogue.',
        },
        sm: {
          title: 'Santa Medicina',
          typeLabel: 'campaign',
          description:
            'Hair shampoo campaign for Santa Medicina’s website, crafted from concept to execution on location and in my studio.',
        },
        ad: {
          title: 'Adalbertus',
          typeLabel: 'campaign',
          description:
            'Men’s shirts photoshoot and retouching for Adalbertus’s website, produced in collaboration with an agency across selected locations in Warsaw.',
        },
        af: {
          title: 'Atelier Fragrant',
          typeLabel: 'editorial',
          description:
            'Editorial for Atelier Fragrant as a narrative concept for a perfume line featuring its founder. Shot in studio and garden — citrus cocktail notes.',
        },
        msn: {
          title: 'Meccij - Smaki Natury',
          typeLabel: 'product shoot',
          description:
            'Dried fruits and nuts product photography for Meccije - Smaki Natury’s website.',
        },
        an: {
          title: 'An Handmade',
          typeLabel: 'product shoot',
          description: 'Product photography for An Handmade for website and social media.',
        },
        bb: {
          title: 'Agencja Ballaboom',
          typeLabel: 'product shoot',
          description:
            'School uniforms photoshoot designed by Balaboom agency for private primary schools.',
        },
        dnl: {
          title: 'Denley',
          typeLabel: 'product shoot',
          description:
            'Lifestyle product photoshoot for Denley’s website and promotional campaign.',
        },
      },
      travelCaptions: [
        'Rome, January 2020',
        'Jamaica, 2017',
        'Masuria, 2020',
        'Sicily, 2019',
        'Sicily, 2019',
        'Sicily, 2019',
        'Sicily, 2019',
        'Rome, January 2020',
      ],
    },
    video: {
      pageTitle: 'VIDEO CREATOR',
      intro:
        'I love telling stories through moving images. I create short documentary and promotional films blending emotion, authenticity, and curated music. My productions excel at brand building, storytelling, and product promotion.',
      watchBtn: 'WATCH',
      items: [
        {
          title: 'DJ LuLu Malina',
          description: 'Instagram Reels video from the "Techno jest kobietą" event',
        },
        {
          title: 'Medycyna Dźwięku',
          description: 'Instagram Reels video promoting drumming workshops',
        },
        {
          title: 'Ola Birycka',
          description: 'Reels video about the artist and her craft, full of authentic story',
        },
        {
          title: 'Kamil Popławski',
          description: 'Kamil Popławski and his perspective on the world through coaching',
        },
        {
          title: 'Oeaperol',
          description:
            'Influencer event recap featuring the new brand ambassador Magdalena Boczarska',
        },
        {
          title: 'Nitya Meditation',
          description: '"Meeting with Satsang in Oddechowo" 2024',
        },
      ],
    },
    iris: {
      pageTitle: 'IRIS PHOTOGRAPHY',
      subtitle: 'A unique gift and statement wall art.',
      intro:
        'The human iris is a one-of-a-kind masterpiece of nature. Paired with a custom background designed exclusively for you, it becomes an artwork that reflects your personality and individuality.',
      decorTitle: 'Artistic decoration for your interior!',
      decorBody:
        'A refreshed interior deserves a distinctive centerpiece. Printed on glass or cotton rag paper, an iris artwork elevates your living room, bedroom, or office with elegance and character.',
      dateTitle: 'An unforgettable date in my studio!',
      dateBody:
        'Capture the magic of your love in an extraordinary piece of art. During the session I photograph both of your irises and craft a personalized composition that becomes a lasting symbol of your bond.',
      seePricingBtn: 'View pricing',
      highlightTitle: 'Artistically framed iris photography is the perfect choice.',
      highlightBody:
        'Crafted with passion, it is a truly original way to capture and preserve an unforgettable moment.',
      finishTitle: 'Matte or Gloss? Which print finish should you choose?',
      matteTitle: 'Paper — MATTE',
      matteBody:
        'Printed on matte cotton fine-art paper, foam-mounted, and framed in a sleek black aluminum frame. Ready to hang.',
      glossTitle: 'Glass — GLOSS',
      glossBody: 'Printed directly on glass with a wall mount. Deep brilliance and crisp detail. Ready to hang.',
      samePriceNote: 'MATTE and GLOSS at the exact same price!',
      pricingSingle: 'single',
      pricingTogether: 'together',
      netLabel: 'net',
      pricingRows: [
        { label: 'print 30x30 *', single: '500 PLN', together: '760 PLN' },
        { label: 'print 50x50 *', single: '700 PLN', together: '960 PLN' },
        { label: 'print 70x70 *', single: '900 PLN', together: '1160 PLN' },
        { label: 'print 100x100 *', single: '1200 PLN', together: '1460 PLN' },
        { label: 'digital version, print-ready **', single: '650 PLN', together: '900 PLN' },
      ],
      footnote1:
        '* Includes artwork design and print in the selected format, plus a web-resolution file (1080x1080 px, 72 dpi).',
      footnote2:
        '** Includes artwork design and a high-resolution print-ready file (5300x5300 px, 300 dpi, RGB + CMYK), plus a web-optimized file for online sharing (1080x1080 px, 72 dpi).',
      bookVoucherBtn: 'Reserve a voucher',
      exhibitionTitle:
        '"The Art of the Gaze" Exhibition at the Gallery of Contemporary Art in Jastrzębie-Zdrój.',
      exhibitionP1:
        'This was a huge honor for me. The project was featured and presented to a wider audience during the special exhibition "The Art of the Gaze".',
      exhibitionP2:
        'I prepared 30 unique pieces — some printed on glass to amplify depth and micro-detail, and others on matte cotton rag paper framed in black aluminum. Every artwork reflects my passion and dedication.',
      exhibitionP3:
        'The exhibition took place from 25.10.2024 to 08.12.2024 at the Gallery of Contemporary Art, ul. Witczaka 3 in Jastrzębie-Zdrój. I am currently looking for an inspiring venue in Warsaw to showcase my art.',
      ctaTitle:
        'Write or call to book a studio session for yourself or a gift voucher for someone special!',
    },
    illustrator: {
      pageTitle: 'ILLUSTRATOR',
      intro:
        'Drawing has always been part of my life. I started with pencil and now create on a graphics tablet, continually refining my style. My contour illustrations are frequently used in logo design, website icons, and brand campaigns. Precision, simplicity, and a signature line define my work.',
    },
    graphicDesigner: {
      pageTitle: 'GRAPHIC DESIGNER',
      downloadLabel: 'Download [PDF] with my CV and graphic design portfolio.',
      downloadBtn: 'Download',
      sectionTitle: 'Graphic design and post-production',
      skills: [
        { title: 'design', items: ['websites', 'branding', 'key visual'] },
        { title: 'photo editing', items: ['retouching', 'collage'] },
        { title: 'video editing', items: ['event recap', 'reels', 'videocast'] },
        { title: 'animation', items: ['kinetic text', 'explainer'] },
      ],
    },
    lightbox: {
      close: 'Close preview',
      prev: 'Previous photo',
      next: 'Next photo',
    },
  },
};
