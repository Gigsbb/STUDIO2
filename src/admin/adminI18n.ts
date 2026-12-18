import type { Language } from '../i18n/translations';

export interface AdminUiCopy {
  login: {
    title: string;
    subtitle: string;
    passwordLabel: string;
    submit: string;
    checking: string;
    invalidPassword: string;
    backToSite: string;
  };
  topbar: {
    cmsTitle: string;
    unsaved: string;
    lastUpdated: string;
    defaultContent: string;
    uiLangLabel: string;
    contentLangLabel: string;
    save: string;
    saving: string;
    viewSite: string;
    logout: string;
  };
  toasts: {
    saved: string;
    saveError: string;
    restored: string;
    restoreError: string;
    resetDone: string;
    importOk: string;
    importErr: string;
    passChanged: string;
    passErr: string;
  };
  confirms: {
    restoreBackup: string;
    resetAll: string;
    deleteMedia: string;
  };
  tabs: {
    home: string;
    galleries: string;
    posts: string;
    campaigns: string;
    videoIris: string;
    media: string;
    settings: string;
  };
  galleriesList: Record<string, string>;
  home: {
    textsHeading: string;
    tagline: string;
    subtitle: string;
    aboutLine1: string;
    aboutLine2: string;
    bioParagraphs: string;
    processHeading: string;
    addBlock: string;
    newBlockTitle: string;
    imagesHeading: string;
    heroStripTitle: string;
    bioPortrait: string;
    studioPhoto1: string;
    studioPhoto2: string;
  };
  gallery: {
    categoryIntro: string;
    illustratorIntro: string;
    totalHint: (count: number) => string;
    addPhotos: string;
    uploading: (count: number) => string;
    uploadErr: string;
    empty: string;
    moveLeft: string;
    moveRight: string;
    makeNormal: string;
    makeWide: string;
    delete: string;
    captionPlaceholder: string;
    change: string;
    uploadingSingle: string;
    noImage: string;
    urlPlaceholder: string;
  };
  posts: {
    bannerTitle: string;
    bannerDesc: string;
    showPostsInMenu: string;
    addBtn: string;
    emptyList: string;
    emptySelect: string;
    active: string;
    hidden: string;
    published: string;
    inMenu: string;
    hiddenFromMenu: string;
    untitled: string;
    delete: string;
    slugLabel: string;
    categoryLabel: string;
    titleLabel: string;
    excerptLabel: string;
    bodyLabel: string;
    coverLabel: string;
    galleryTitle: string;
  };
  campaigns: {
    addBtn: string;
    photosCount: (n: number) => string;
    delete: string;
    nameLabel: string;
    typeLabel: string;
    websiteLabel: string;
    descLabel: string;
    coverLabel: string;
    photosHeading: string;
  };
  videoIris: {
    videoHeading: string;
    addVideo: string;
    videoPoster: (n: number) => string;
    titlePlaceholder: string;
    descPlaceholder: string;
    delete: string;
    irisPricingHeading: string;
    addPriceRow: string;
    newFormat: string;
    decorBanner: string;
    dateBanner: string;
    matteImg: string;
    glossImg: string;
    voucherImg: string;
    graphicHeading: string;
    cvUrlLabel: string;
    pdfTextLabel: string;
    showcaseImg: string;
  };
  media: {
    heading: string;
    subtitle: string;
    uploadBtn: string;
    uploading: string;
    loading: string;
    empty: string;
    copied: string;
    copyUrl: string;
  };
  settings: {
    contactsHeading: string;
    phoneGE: string;
    phonePL: string;
    email: string;
    location: string;
    copyright: string;
    passwordHeading: string;
    currentPass: string;
    newPass: string;
    updatePassBtn: string;
    backupHeading: string;
    restorePrev: string;
    exportJson: string;
    importJson: string;
    resetDefaults: string;
  };
}

export const adminCopy: Record<Language, AdminUiCopy> = {
  pl: {
    login: {
      title: 'Logowanie do panelu',
      subtitle: 'Wpisz hasło administratora, aby zarządzać stroną',
      passwordLabel: 'Hasło',
      submit: 'Zaloguj się',
      checking: 'Sprawdzanie...',
      invalidPassword: 'Nieprawidłowe hasło',
      backToSite: '← Wróć na stronę',
    },
    topbar: {
      cmsTitle: 'StudioPat Admin CMS',
      unsaved: '● Masz niezapisane zmiany',
      lastUpdated: 'Ostatnia aktualizacja:',
      defaultContent: 'Domyślna zawartość',
      uiLangLabel: 'Panel',
      contentLangLabel: 'Treść',
      save: 'Zapisz i opublikuj',
      saving: 'Zapisywanie...',
      viewSite: 'Zobacz stronę',
      logout: 'Wyloguj',
    },
    toasts: {
      saved: 'Zmiany zapisane i opublikowane na żywo!',
      saveError: 'Nie udało się zapisać zmian',
      restored: 'Poprzednia wersja została przywrócona!',
      restoreError: 'Nie znaleziono poprzedniej kopii zapasowej',
      resetDone: 'Przywrócono domyślną zawartość strony.',
      importOk: 'Zaimportowano JSON! Kliknij „Zapisz i opublikuj”.',
      importErr: 'Nieprawidłowy plik JSON.',
      passChanged: 'Hasło zostało zmienione!',
      passErr: 'Nie udało się zmienić hasła',
    },
    confirms: {
      restoreBackup: 'Przywrócić poprzednią zapisaną wersję?',
      resetAll: 'Czy na pewno chcesz przywrócić wszystkie teksty i zdjęcia do stanu początkowego?',
      deleteMedia: 'Czy na pewno chcesz trwale usunąć ten obraz z serwera?',
    },
    tabs: {
      home: 'Strona główna & Teksty',
      galleries: 'Galerie & Układ',
      posts: 'Posty & Strony',
      campaigns: 'Kampanie',
      videoIris: 'Wideo / Iris / Grafika',
      media: 'Biblioteka mediów',
      settings: 'Kontakt & Ustawienia',
    },
    galleriesList: {
      portret: 'Fotograf — Portret w studio',
      reportaz: 'Fotograf — Reportaż backstage',
      lifestyle: 'Fotograf — Lifestyle biznes',
      wnetrza: 'Fotograf — Wnętrza realizacje',
      podroze: 'Fotograf — Podróże widoki',
      illustrator: 'Ilustrator',
      iris_art: 'Iris — Obrazy tęczówki',
      iris_exhibition: 'Iris — Wystawa „Sztuka spojrzenia”',
    },
    home: {
      textsHeading: 'Teksty strony głównej',
      tagline: 'Hasło główne (Hero Tagline)',
      subtitle: 'Podtytuł zawodowy',
      aboutLine1: 'O mnie — Nagłówek linia 1',
      aboutLine2: 'O mnie — Nagłówek linia 2',
      bioParagraphs: 'Akapity biografii',
      processHeading: 'Proces twórczy',
      addBlock: 'Dodaj blok',
      newBlockTitle: 'NOWY BLOK',
      imagesHeading: 'Zdjęcia strony głównej',
      heroStripTitle: 'Pasek 6 kwadratowych zdjęć (Hero Strip)',
      bioPortrait: 'Portret biograficzny (czarno-biały)',
      studioPhoto1: 'Zdjęcie studia 1 (lewe)',
      studioPhoto2: 'Zdjęcie studia 2 (prawe)',
    },
    gallery: {
      categoryIntro: 'Opis kategorii',
      illustratorIntro: 'Opis strony Ilustrator',
      totalHint: (count) => `Razem: ${count} zdjęć — użyj ← / → aby zmienić kolejność`,
      addPhotos: '+ Dodaj zdjęcia',
      uploading: (count) => `Wysyłanie (${count})...`,
      uploadErr: 'Nie udało się wysłać części zdjęć',
      empty: 'Brak zdjęć w tej galerii',
      moveLeft: 'Przesuń w lewo / wcześniej',
      moveRight: 'Przesuń w prawo / później',
      makeNormal: 'Ustaw normalny rozmiar (1×)',
      makeWide: 'Ustaw szeroki układ (2×)',
      delete: 'Usuń',
      captionPlaceholder: 'Podpis',
      change: 'Zmień',
      uploadingSingle: 'Wysyłanie...',
      noImage: 'Brak zdjęcia',
      urlPlaceholder: '/api/media/... lub ID zdjęcia',
    },
    posts: {
      bannerTitle: 'Własne strony i posty',
      bannerDesc:
        'Twórz własne strony lub posty (np. /p/nazwa-strony) i zdecyduj, czy mają być widoczne w menu.',
      showPostsInMenu: 'Pokaż zbiorczą stronę „Aktualności” (/posts) w menu',
      addBtn: 'Dodaj nową stronę / post',
      emptyList: 'Nie masz jeszcze dodatkowych stron — w menu widoczne są wyłącznie oryginalne sekcje.',
      emptySelect: 'Kliknij „Dodaj nową stronę / post”, aby utworzyć nową treść.',
      active: '● Aktywny',
      hidden: '○ Ukryty',
      published: 'Opublikowany',
      inMenu: 'Widoczny w menu',
      hiddenFromMenu: 'Ukryty w menu',
      untitled: 'Bez tytułu',
      delete: 'Usuń',
      slugLabel: 'Adres URL (slug)',
      categoryLabel: 'Kategoria',
      titleLabel: 'Tytuł',
      excerptLabel: 'Krótki opis',
      bodyLabel: 'Treść strony / posta',
      coverLabel: 'Zdjęcie główne (Cover)',
      galleryTitle: 'Galeria zdjęć strony / posta',
    },
    campaigns: {
      addBtn: 'Dodaj nową kampanię',
      photosCount: (n) => `${n} zdjęć`,
      delete: 'Usuń',
      nameLabel: 'Nazwa kampanii',
      typeLabel: 'Rodzaj (np. kampania, edytorial)',
      websiteLabel: 'Strona klienta (URL)',
      descLabel: 'Opis kampanii',
      coverLabel: 'Okładka kampanii (Cover)',
      photosHeading: 'Zdjęcia kampanii',
    },
    videoIris: {
      videoHeading: 'Projekty wideo / Reels',
      addVideo: 'Dodaj wideo',
      videoPoster: (n) => `Wideo #${n} — okładka`,
      titlePlaceholder: 'Tytuł',
      descPlaceholder: 'Opis',
      delete: 'Usuń',
      irisPricingHeading: 'Projekt Iris — Cennik',
      addPriceRow: 'Dodaj wiersz cennika',
      newFormat: 'nowy format',
      decorBanner: 'Baner wnętrza',
      dateBanner: 'Baner randka w studio',
      matteImg: 'Papier MAT',
      glossImg: 'Szkło BŁYSK',
      voucherImg: 'Grafika vouchera',
      graphicHeading: 'Projektant graficzny',
      cvUrlLabel: 'Link do CV / portfolio (PDF)',
      pdfTextLabel: 'Tekst przycisku PDF',
      showcaseImg: 'Grafika prezentacyjna',
    },
    media: {
      heading: 'Biblioteka przesłanych zdjęć (Cloudflare KV)',
      subtitle: 'Wszystkie zdjęcia są automatycznie kompresowane do szybkiego formatu WebP',
      uploadBtn: '+ Prześlij nowe zdjęcia',
      uploading: 'Wysyłanie...',
      loading: 'Ładowanie...',
      empty: 'Nie przesłano jeszcze żadnych nowych zdjęć.',
      copied: 'Skopiowano',
      copyUrl: 'Kopiuj URL',
    },
    settings: {
      contactsHeading: 'Dane kontaktowe i social media',
      phoneGE: 'Telefon (GE / WhatsApp)',
      phonePL: 'Telefon (PL)',
      email: 'Adres e-mail',
      location: 'Lokalizacja studia',
      copyright: 'Stopka Copyright',
      passwordHeading: 'Zmiana hasła administratora',
      currentPass: 'Aktualne hasło',
      newPass: 'Nowe hasło (min. 6 znaków)',
      updatePassBtn: 'Zmień hasło',
      backupHeading: 'Kopia zapasowa i przywracanie',
      restorePrev: 'Przywróć poprzednią wersję',
      exportJson: 'Eksport JSON',
      importJson: 'Import JSON',
      resetDefaults: 'Przywróć ustawienia domyślne',
    },
  },

  ka: {
    login: {
      title: 'ადმინ პანელში შესვლა',
      subtitle: 'შეიყვანეთ ადმინისტრატორის პაროლი საიტის სამართავად',
      passwordLabel: 'პაროლი',
      submit: 'შესვლა',
      checking: 'შემოწმება...',
      invalidPassword: 'არასწორი პაროლი',
      backToSite: '← საიტზე დაბრუნება',
    },
    topbar: {
      cmsTitle: 'StudioPat Admin CMS',
      unsaved: '● გაქვთ შეუნახავი ცვლილებები',
      lastUpdated: 'ბოლო განახლება:',
      defaultContent: 'საწყისი კონტენტი',
      uiLangLabel: 'პანელი',
      contentLangLabel: 'ტექსტი',
      save: 'შენახვა და გამოქვეყნება',
      saving: 'ინახება...',
      viewSite: 'საიტის ნახვა',
      logout: 'გამოსვლა',
    },
    toasts: {
      saved: 'ცვლილებები შენახულია და ცოცხლად გამოქვეყნდა საიტზე!',
      saveError: 'შენახვა ვერ მოხერხდა',
      restored: 'წინა ვერსია წარმატებით აღდგა!',
      restoreError: 'წინა ბექაფი ვერ მოიძებნა',
      resetDone: 'საიტი დაუბრუნდა საწყის მდგომარეობას.',
      importOk: 'JSON ჩაიტვირთა! დააჭირეთ „შენახვა და გამოქვეყნება“-ს.',
      importErr: 'არასწორი JSON ფაილი.',
      passChanged: 'პაროლი წარმატებით შეიცვალა!',
      passErr: 'პაროლის შეცვლა ვერ მოხერხდა',
    },
    confirms: {
      restoreBackup: 'დავაბრუნოთ წინა შენახული ვერსია?',
      resetAll: 'ნამდვილად გსურთ საიტის საწყის ტექსტებსა და ფოტოებზე დაბრუნება?',
      deleteMedia: 'ნამდვილად გსურთ ამ სურათის სამუდამოდ წაშლა სერვერიდან?',
    },
    tabs: {
      home: 'მთავარი & ტექსტები',
      galleries: 'გალერეები & განლაგება',
      posts: 'პოსტები & გვერდები',
      campaigns: 'კამპანიები',
      videoIris: 'ვიდეო / Iris / დიზაინი',
      media: 'მედია ბიბლიოთეკა',
      settings: 'კონტაქტი & პარამეტრები',
    },
    galleriesList: {
      portret: 'ფოტოგრაფი — სტუდიური პორტრეტი',
      reportaz: 'ფოტოგრაფი — რეპორტაჟი / ბექსთეიჯი',
      lifestyle: 'ფოტოგრაფი — ლაიფსტაილი / ბიზნესი',
      wnetrza: 'ფოტოგრაფი — ინტერიერი',
      podroze: 'ფოტოგრაფი — მოგზაურობა',
      illustrator: 'ილუსტრატორი',
      iris_art: 'Iris — თვალის ნამუშევრები',
      iris_exhibition: 'Iris — გამოფენის ფოტოები',
    },
    home: {
      textsHeading: 'მთავარი გვერდის ტექსტები',
      tagline: 'ჰერო სლოგანი (Tagline)',
      subtitle: 'პროფესიული სუბტიტრი',
      aboutLine1: 'ჩემ შესახებ — სათაური ხაზი 1',
      aboutLine2: 'ჩემ შესახებ — სათაური ხაზი 2',
      bioParagraphs: 'ბიოგრაფიის პარაგრაფები',
      processHeading: 'შემოქმედებითი პროცესი',
      addBlock: 'ბლოკის დამატება',
      newBlockTitle: 'ახალი ბლოკი',
      imagesHeading: 'მთავარი გვერდის სურათები',
      heroStripTitle: 'ჰეროს 6 კვადრატული ფოტოს ზოლი (Hero Strip)',
      bioPortrait: 'ბიოგრაფიის პორტრეტი (შავ-თეთრი)',
      studioPhoto1: 'სტუდიის ფოტო 1 (მარცხენა)',
      studioPhoto2: 'სტუდიის ფოტო 2 (მარჯვენა)',
    },
    gallery: {
      categoryIntro: 'კატეგორიის შესავალი ტექსტი',
      illustratorIntro: 'ილუსტრატორის შესავალი ტექსტი',
      totalHint: (count) => `სულ: ${count} ფოტო — გამოიყენეთ ← / → განლაგების შესაცვლელად`,
      addPhotos: '+ ფოტოების დამატება',
      uploading: (count) => `იტვირთება (${count})...`,
      uploadErr: 'ზოგიერთი სურათი ვერ აიტვირთა',
      empty: 'ფოტოები ჯერ არ არის დამატებული',
      moveLeft: 'მარცხნივ / წინ გადატანა',
      moveRight: 'მარჯვნივ / უკან გადატანა',
      makeNormal: 'გახადე სტანდარტული (1×)',
      makeWide: 'გახადე განიერი (2×)',
      delete: 'წაშლა',
      captionPlaceholder: 'წარწერა',
      change: 'შეცვლა',
      uploadingSingle: 'იტვირთება...',
      noImage: 'ფოტო არ არის',
      urlPlaceholder: '/api/media/... ან სურათის ID',
    },
    posts: {
      bannerTitle: 'საკუთარი გვერდები და პოსტები',
      bannerDesc:
        'აქ შეგიძლიათ თავად დაამატოთ ნებისმიერი ახალი გვერდი ან პოსტი (მაგ. /p/my-page) და აირჩიოთ, გამოჩნდეს თუ არა მენიუში.',
      showPostsInMenu: '„პოსტები“ (/posts) საერთო გვერდის ჩვენება მენიუში',
      addBtn: 'ახალი გვერდის / პოსტის დამატება',
      emptyList: 'ჯერ დამატებითი გვერდი ან პოსტი არ გაქვთ — საიტზე მხოლოდ ორიგინალი გვერდები ჩანს.',
      emptySelect: 'დააჭირეთ „ახალი გვერდის / პოსტის დამატება“ ახალი გვერდის შესაქმნელად.',
      active: '● აქტიური',
      hidden: '○ დამალული',
      published: 'გამოქვეყნებულია',
      inMenu: 'მენიუში ჩანს',
      hiddenFromMenu: 'მენიუში დამალულია',
      untitled: 'უსათაურო',
      delete: 'წაშლა',
      slugLabel: 'ბმული (URL slug)',
      categoryLabel: 'კატეგორია',
      titleLabel: 'სათაური',
      excerptLabel: 'მოკლე აღწერა',
      bodyLabel: 'გვერდის / პოსტის ტექსტი',
      coverLabel: 'მთავარი ფოტო (Cover)',
      galleryTitle: 'გვერდის / პოსტის ფოტოგალერეა',
    },
    campaigns: {
      addBtn: 'ახალი კამპანიის დამატება',
      photosCount: (n) => `${n} ფოტო`,
      delete: 'წაშლა',
      nameLabel: 'კამპანიის სახელი',
      typeLabel: 'ტიპი',
      websiteLabel: 'კლიენტის ვებსაიტი (URL)',
      descLabel: 'აღწერა',
      coverLabel: 'კამპანიის გარეკანი (Cover)',
      photosHeading: 'ფოტოები',
    },
    videoIris: {
      videoHeading: 'ვიდეო პროექტები / Reels',
      addVideo: 'ვიდეოს დამატება',
      videoPoster: (n) => `ვიდეო #${n} პოსტერი`,
      titlePlaceholder: 'სათაური',
      descPlaceholder: 'აღწერა',
      delete: 'წაშლა',
      irisPricingHeading: 'Iris პროექტი — ფასების ცხრილი',
      addPriceRow: 'ფასის რიგის დამატება',
      newFormat: 'ახალი ფორმატი',
      decorBanner: 'ინტერიერის ბანერი',
      dateBanner: 'პაემნის ბანერი',
      matteImg: 'ქაღალდი MAT',
      glossImg: 'მინა GLOSS',
      voucherImg: 'ვაუჩერის ბანერი',
      graphicHeading: 'გრაფიკული დიზაინერი',
      cvUrlLabel: 'CV / პორტფოლიოს PDF ბმული',
      pdfTextLabel: 'PDF ტექსტი',
      showcaseImg: 'რეზიუმეს / პორტფოლიოს სურათი',
    },
    media: {
      heading: 'ატვირთული ფოტოების ბიბლიოთეკა (Cloudflare KV)',
      subtitle: 'ყველა ატვირთული სურათი ავტომატურად კონვერტირდება სწრაფ WebP ფორმატში',
      uploadBtn: '+ ახალი სურათის ატვირთვა',
      uploading: 'იტვირთება...',
      loading: 'იტვირთება...',
      empty: 'ჯერ ახალი სურათები არ აგიტვირთავთ.',
      copied: 'დაკოპირდა',
      copyUrl: 'URL კოპირება',
    },
    settings: {
      contactsHeading: 'კონტაქტები და სოციალური ქსელები',
      phoneGE: 'ტელეფონი (GE / WhatsApp)',
      phonePL: 'ტელეფონი (PL)',
      email: 'ელ-ფოსტა',
      location: 'სტუდიის ლოკაცია',
      copyright: 'Copyright',
      passwordHeading: 'ადმინ პაროლის შეცვლა',
      currentPass: 'მიმდინარე პაროლი',
      newPass: 'ახალი პაროლი (მინ. 6 სიმბოლო)',
      updatePassBtn: 'პაროლის განახლება',
      backupHeading: 'ბექაფი და აღდგენა',
      restorePrev: 'წინა ვერსიის აღდგენა',
      exportJson: 'JSON ექსპორტი',
      importJson: 'JSON იმპორტი',
      resetDefaults: 'საწყისზე დაბრუნება',
    },
  },

  en: {
    login: {
      title: 'Admin Panel Sign In',
      subtitle: 'Enter the administrator password to manage the website',
      passwordLabel: 'Password',
      submit: 'Sign In',
      checking: 'Checking...',
      invalidPassword: 'Invalid password',
      backToSite: '← Back to website',
    },
    topbar: {
      cmsTitle: 'StudioPat Admin CMS',
      unsaved: '● You have unsaved changes',
      lastUpdated: 'Last updated:',
      defaultContent: 'Default content',
      uiLangLabel: 'Panel',
      contentLangLabel: 'Content',
      save: 'Save & Publish',
      saving: 'Saving...',
      viewSite: 'View Site',
      logout: 'Sign Out',
    },
    toasts: {
      saved: 'Changes saved and published live!',
      saveError: 'Failed to save changes',
      restored: 'Previous backup restored!',
      restoreError: 'No previous backup found',
      resetDone: 'Site content reset to factory defaults.',
      importOk: 'JSON imported! Click "Save & Publish".',
      importErr: 'Invalid JSON file.',
      passChanged: 'Password updated successfully!',
      passErr: 'Failed to change password',
    },
    confirms: {
      restoreBackup: 'Restore the previous saved version?',
      resetAll: 'Are you sure you want to reset all texts and photos to defaults?',
      deleteMedia: 'Permanently delete this image from the server?',
    },
    tabs: {
      home: 'Home & Texts',
      galleries: 'Galleries & Layout',
      posts: 'Posts & Pages',
      campaigns: 'Campaigns',
      videoIris: 'Video / Iris / Design',
      media: 'Media Library',
      settings: 'Contacts & Settings',
    },
    galleriesList: {
      portret: 'Photographer — Studio Portrait',
      reportaz: 'Photographer — Reportage Backstage',
      lifestyle: 'Photographer — Lifestyle Business',
      wnetrza: 'Photographer — Interiors',
      podroze: 'Photographer — Travel Views',
      illustrator: 'Illustrator',
      iris_art: 'Iris — Eye Artworks',
      iris_exhibition: 'Iris — Exhibition Gallery',
    },
    home: {
      textsHeading: 'Homepage Texts',
      tagline: 'Hero Tagline',
      subtitle: 'Role Subtitle',
      aboutLine1: 'About — Heading Line 1',
      aboutLine2: 'About — Heading Line 2',
      bioParagraphs: 'Biography Paragraphs',
      processHeading: 'Creative Process',
      addBlock: 'Add block',
      newBlockTitle: 'NEW BLOCK',
      imagesHeading: 'Homepage Images',
      heroStripTitle: 'Hero 6-Square Photo Strip',
      bioPortrait: 'Bio Portrait (B&W)',
      studioPhoto1: 'Studio Photo 1 (Left)',
      studioPhoto2: 'Studio Photo 2 (Right)',
    },
    gallery: {
      categoryIntro: 'Category Intro Text',
      illustratorIntro: 'Illustrator Intro Text',
      totalHint: (count) => `Total: ${count} photos — use ← / → to reorder layout`,
      addPhotos: '+ Add photos',
      uploading: (count) => `Uploading (${count})...`,
      uploadErr: 'Some images failed to upload',
      empty: 'No photos in this gallery yet',
      moveLeft: 'Move left / earlier',
      moveRight: 'Move right / later',
      makeNormal: 'Switch to standard (1×)',
      makeWide: 'Switch to wide (2×)',
      delete: 'Delete',
      captionPlaceholder: 'Caption',
      change: 'Change',
      uploadingSingle: 'Uploading...',
      noImage: 'No image',
      urlPlaceholder: '/api/media/... or image ID',
    },
    posts: {
      bannerTitle: 'Custom Pages & Posts',
      bannerDesc:
        'Create custom pages or posts anytime (e.g. /p/my-page) and choose whether they appear in the site menu.',
      showPostsInMenu: 'Show combined "Posts" (/posts) page in the menu',
      addBtn: 'Add New Page / Post',
      emptyList: 'No custom pages or posts yet — the menu shows only the original sections.',
      emptySelect: 'Click "Add New Page / Post" to create new content.',
      active: '● Active',
      hidden: '○ Hidden',
      published: 'Published',
      inMenu: 'Shown in Menu',
      hiddenFromMenu: 'Hidden from Menu',
      untitled: 'Untitled',
      delete: 'Delete',
      slugLabel: 'URL Slug',
      categoryLabel: 'Category',
      titleLabel: 'Title',
      excerptLabel: 'Short Excerpt',
      bodyLabel: 'Page / Post Content',
      coverLabel: 'Cover Image',
      galleryTitle: 'Page / Post Photo Gallery',
    },
    campaigns: {
      addBtn: 'Add New Campaign',
      photosCount: (n) => `${n} photos`,
      delete: 'Delete',
      nameLabel: 'Campaign Name',
      typeLabel: 'Type (e.g. campaign, editorial)',
      websiteLabel: 'Client Website (URL)',
      descLabel: 'Description',
      coverLabel: 'Campaign Cover',
      photosHeading: 'Photos',
    },
    videoIris: {
      videoHeading: 'Video Projects / Reels',
      addVideo: 'Add Video',
      videoPoster: (n) => `Video #${n} Poster`,
      titlePlaceholder: 'Title',
      descPlaceholder: 'Description',
      delete: 'Delete',
      irisPricingHeading: 'Iris Project — Pricing Table',
      addPriceRow: 'Add price row',
      newFormat: 'new format',
      decorBanner: 'Interior Decor Banner',
      dateBanner: 'Studio Date Banner',
      matteImg: 'Paper MATTE',
      glossImg: 'Glass GLOSS',
      voucherImg: 'Voucher Graphic',
      graphicHeading: 'Graphic Designer',
      cvUrlLabel: 'CV / Portfolio PDF Link',
      pdfTextLabel: 'PDF Label Text',
      showcaseImg: 'Showcase Image',
    },
    media: {
      heading: 'Uploaded Media Library (Cloudflare KV)',
      subtitle: 'All uploaded images are automatically optimized to fast WebP format',
      uploadBtn: '+ Upload New Images',
      uploading: 'Uploading...',
      loading: 'Loading...',
      empty: 'No images uploaded yet.',
      copied: 'Copied',
      copyUrl: 'Copy URL',
    },
    settings: {
      contactsHeading: 'Contacts & Social Links',
      phoneGE: 'Phone (GE / WhatsApp)',
      phonePL: 'Phone (PL)',
      email: 'Email Address',
      location: 'Studio Location',
      copyright: 'Copyright Footer',
      passwordHeading: 'Change Admin Password',
      currentPass: 'Current password',
      newPass: 'New password (min. 6 characters)',
      updatePassBtn: 'Update Password',
      backupHeading: 'Backup & Restore',
      restorePrev: 'Restore Previous Version',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      resetDefaults: 'Reset to Defaults',
    },
  },
};
