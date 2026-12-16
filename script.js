/**
 * ============================================================================
 * SITE_CONFIG — Edit ONLY this object to customize the template for any client
 * ============================================================================
 */
const SITE_CONFIG = {
  // Default language on first visit: 'uz' | 'ru' | 'en'
  defaultLang: 'en',

  // You can replace { uz, ru, en } with a single plain string, e.g. 'Apex Dental'
  brandName: {
    en: 'YOUR BRAND',
    ru: 'ВАШ БРЕНД',
    uz: 'SIZNING BREND'
  },

  // Displayed text vs. real dialable tel: URI (replace digits before publishing)
  phoneDisplay: '+998 (XX) XXX-XX-XX',
  phoneHref: 'tel:+998000000000',

  // Social usernames (without @)
  telegramUsername: 'your_business_username',
  instagramUsername: 'your_business_instagram',

  // Address & working hours (plain string or { uz, ru, en })
  address: {
    en: 'Your Street, District, Tashkent',
    ru: 'Ваша улица, район, Ташкент',
    uz: 'Ko‘changiz, tuman, Toshkent'
  },
  workingHours: {
    en: 'Mon–Sat, 09:00–20:00',
    ru: 'Пн–Сб, 09:00–20:00',
    uz: 'Dush–Shan, 09:00–20:00'
  },

  // Map links shown on the Location & Contact card
  maps: {
    googleUrl: 'https://maps.google.com/?q=Tashkent,+Uzbekistan',
    yandexUrl: 'https://yandex.uz/maps/?text=Tashkent'
  },

  year: 2026
};

/**
 * ============================================================================
 * TRANSLATIONS — Complete UZ / RU / EN placeholder copy
 * ============================================================================
 */
const TRANSLATIONS = {
  en: {
    pageTitle: '{brand} — Business Website Demo Preview',
    pageDescription:
      'Universal mobile-first business landing page demo preview for local businesses in Uzbekistan.',
    demoBadge: 'DEMO',
    demoBanner:
      'DEMO PREVIEW — All text, photos, colors & domain (.uz) will be customized for your business',
    logoTag: '[YOUR LOGO]',
    navAbout: 'About',
    navServices: 'Services',
    navReviews: 'Reviews',
    navContact: 'Contact',
    navCta: 'Contact Us',
    langSwitcherAria: 'Switch page language',
    menuToggleAria: 'Toggle navigation menu',

    heroEyebrow: 'Your Industry · Tashkent & Uzbekistan',
    heroTitle: 'A Clear, Strong Headline About What Your Business Does',
    heroSubtitle:
      'Short two-line value proposition explaining how you help customers, solve their problem, and deliver reliable results every day.',
    heroPrimaryCta: 'Book / Request Now',
    heroTelegramCta: 'Message on Telegram',
    statRatingValue: '5.0★',
    statRatingLabel: 'Rating',
    statClientsValue: '1,000+',
    statClientsLabel: 'Clients',
    statExpValue: 'X+ Years',
    statExpLabel: 'Experience',
    heroPhotoTitle: 'Your Hero Photo',
    heroPhotoHint: 'High-resolution photo of your space, specialist, or product',
    photoFormatTag: '16:10 · Photo Placeholder',

    aboutPhotoTitle: 'Your Business / Team Photo',
    aboutPhotoHint: 'Real photo of your team, interior, or workflow builds instant trust',
    aboutEyebrow: 'About Us',
    aboutTitle: 'About Your Company',
    aboutDesc:
      'A concise overview of your company story, mission, and standards. Explain why local clients trust your team and what makes your service experience comfortable, modern, and dependable.',
    aboutPoint1: 'Certified specialists with proven practical experience',
    aboutPoint2: 'Modern equipment, comfortable space, and clear standards',
    aboutPoint3: 'Personal attention and support in Uzbek, Russian, and English',

    servicesEyebrow: 'Services & Offers',
    servicesTitle: 'Your Main Services or Programs',
    servicesSubtitle:
      'Clear packages with upfront pricing so clients immediately understand what you offer.',
    service1Title: 'Service or Course 01',
    service1Desc:
      'Short two-line description explaining who this offer is for and what key result the client gets.',
    service1Price: 'From XXX,000 UZS',
    service2Title: 'Service or Course 02',
    service2Desc:
      'Short two-line description highlighting your signature package, duration, or main client benefit.',
    service2Price: 'From XXX,000 UZS',
    service3Title: 'Service or Course 03',
    service3Desc:
      'Short two-line description showing flexible scheduling, specialist support, or popular add-ons.',
    service3Price: 'From XXX,000 UZS',
    service4Title: 'Service or Course 04',
    service4Desc:
      'Short two-line description for your premium plan, full package, or custom corporate option.',
    service4Price: 'From XXX,000 UZS',
    serviceCta: 'Request Service',

    advantagesEyebrow: 'Why Choose Us',
    advantagesTitle: 'Key Advantages for Your Clients',
    advantagesSubtitle:
      'Four clear reasons visitors feel confident choosing your business over competitors.',
    adv1Title: 'Advantage 01 — Fast & Reliable',
    adv1Desc:
      'Quick booking response, zero unnecessary waiting, and consistent quality at every visit.',
    adv2Title: 'Advantage 02 — Experienced Team',
    adv2Desc:
      'Qualified specialists who explain everything clearly and tailor solutions to your goals.',
    adv3Title: 'Advantage 03 — Transparent Pricing',
    adv3Desc:
      'Clear cost agreed upfront in UZS with no hidden fees, plus convenient payment options.',
    adv4Title: 'Advantage 04 — Convenient Location',
    adv4Desc:
      'Easy to reach by metro or car with clear navigation landmarks and comfortable parking.',

    reviewsEyebrow: 'Client Reviews',
    reviewsTitle: 'What Happy Customers Say',
    reviewsSubtitle:
      'Real feedback from your clients builds immediate confidence before their first visit.',
    starsAria: '5 out of 5 stars',
    review1Quote:
      '“Short real review from one of your happy customers goes here. Polite staff, fast booking, and great results.”',
    review1Author: 'Client Name 01',
    review1Meta: 'Service or Course 01',
    review2Quote:
      '“Short real review from one of your happy customers goes here. Clear pricing, clean atmosphere, and punctual service.”',
    review2Author: 'Client Name 02',
    review2Meta: 'Service or Course 02',
    review3Quote:
      '“Short real review from one of your happy customers goes here. Convenient location and very attentive specialists.”',
    review3Author: 'Client Name 03',
    review3Meta: 'Service or Course 03',

    formEyebrow: 'Quick Request',
    formTitle: 'Book a Visit or Ask a Question',
    formSubtitle:
      'Leave your phone number for a quick callback, or send your request directly to Telegram in one tap.',
    formBullet1: 'Fast confirmation during working hours',
    formBullet2: 'Direct notifications to your manager’s Telegram',
    labelName: 'Your Name',
    placeholderName: 'Enter your name',
    labelPhone: 'Phone Number (+998 XX XXX XX XX)',
    placeholderPhone: '+998 90 000 00 00',
    labelMessage: 'Message / Service',
    placeholderMessage: 'Which service or time works best for you?',
    formSubmit: 'Submit Request',
    formTelegram: 'Send via Telegram',
    errorName: 'Please enter your name (at least 2 characters).',
    errorPhone: 'Please enter a valid Uzbekistan phone number (e.g. +998 90 123 45 67).',
    formSuccessTitle: 'Demo Request Received!',
    formSuccessText:
      'Thank you, {name}! In your live website, this request for {phone} is sent straight to your Telegram bot or CRM.',
    formReset: 'Send Another Request',
    telegramPrefillGreeting: 'Hello! I would like to leave a request via the website:',
    telegramPrefillName: 'Name',
    telegramPrefillPhone: 'Phone',
    telegramPrefillMessage: 'Service / Message',

    contactEyebrow: 'Location & Contact',
    contactTitle: 'Visit or Reach Out Anytime',
    contactSubtitle:
      'All phone numbers, working hours, social links, and map pins are updated in seconds from a single config.',
    contactAddressLabel: 'Address',
    contactPhoneLabel: 'Phone',
    contactHoursLabel: 'Working Hours',
    mapPlaceholderLabel: 'Your Google / Yandex Map Pin Goes Here',
    openGoogleMaps: 'Google Maps',
    openYandexMaps: 'Yandex Maps',

    mobileCallBtn: 'Call',
    mobileTelegramBtn: 'Telegram'
  },

  ru: {
    pageTitle: '{brand} — Демо-пример сайта для бизнеса',
    pageDescription:
      'Универсальный мобильный шаблон сайта для малого бизнеса в Узбекистане. Все тексты, фото и домен .uz настраиваются под вас.',
    demoBadge: 'ДЕМО',
    demoBanner:
      'ДЕМО-ПРЕВЬЮ — Все тексты, фото, цвета и домен (.uz) будут настроены под ваш бизнес',
    logoTag: '[ВАШ ЛОГОТИП]',
    navAbout: 'О нас',
    navServices: 'Услуги',
    navReviews: 'Отзывы',
    navContact: 'Контакты',
    navCta: 'Связаться',
    langSwitcherAria: 'Выбрать язык сайта',
    menuToggleAria: 'Открыть или закрыть меню',

    heroEyebrow: 'Ваша сфера · Ташкент и Узбекистан',
    heroTitle: 'Понятный и сильный заголовок о том, чем занимается ваш бизнес',
    heroSubtitle:
      'Короткое описание в две строки о том, какую ценность вы даёте клиентам и почему к вам обращаются снова.',
    heroPrimaryCta: 'Оставить заявку',
    heroTelegramCta: 'Написать в Telegram',
    statRatingValue: '5.0★',
    statRatingLabel: 'Рейтинг',
    statClientsValue: '1 000+',
    statClientsLabel: 'Клиентов',
    statExpValue: 'X+ лет',
    statExpLabel: 'Опыт работы',
    heroPhotoTitle: 'Ваше главное фото',
    heroPhotoHint: 'Качественное фото вашего пространства, специалиста или продукта',
    photoFormatTag: '16:10 · Место для фото',

    aboutPhotoTitle: 'Фото команды или офиса',
    aboutPhotoHint: 'Настоящее фото вашей команды или интерьера сразу вызывает доверие',
    aboutEyebrow: 'О компании',
    aboutTitle: 'О вашей компании',
    aboutDesc:
      'Короткий рассказ о вашей компании, подходе к работе и стандартах качества. Объясните, почему клиенты выбирают именно вас и какой сервис получают на каждом этапе.',
    aboutPoint1: 'Опытные специалисты с подтверждённой практикой',
    aboutPoint2: 'Современное оснащение, комфорт и чёткие стандарты',
    aboutPoint3: 'Внимательный подход на узбекском, русском и английском',

    servicesEyebrow: 'Услуги и предложения',
    servicesTitle: 'Ваши основные услуги или программы',
    servicesSubtitle:
      'Понятные тарифы и открытая стоимость помогают клиенту быстрее принять решение.',
    service1Title: 'Услуга или курс 01',
    service1Desc:
      'Короткое описание в две строки: кому подходит предложение и какой результат получает клиент.',
    service1Price: 'От XXX 000 сум',
    service2Title: 'Услуга или курс 02',
    service2Desc:
      'Короткое описание в две строки: особенности вашего популярного пакета, формат или длительность.',
    service2Price: 'От XXX 000 сум',
    service3Title: 'Услуга или курс 03',
    service3Desc:
      'Короткое описание в две строки: гибкий график, поддержка специалиста или удобные условия.',
    service3Price: 'От XXX 000 сум',
    service4Title: 'Услуга или курс 04',
    service4Desc:
      'Короткое описание в две строки для расширенного пакета, VIP-формата или корпоративных клиентов.',
    service4Price: 'От XXX 000 сум',
    serviceCta: 'Выбрать услугу',

    advantagesEyebrow: 'Почему выбирают нас',
    advantagesTitle: 'Ключевые преимущества для клиентов',
    advantagesSubtitle:
      'Четыре весомые причины выбрать ваш бизнес с первого просмотра страницы.',
    adv1Title: 'Преимущество 01 — Быстро и надёжно',
    adv1Desc:
      'Оперативный ответ на заявку, минимум ожидания и стабильное качество при каждом обращении.',
    adv2Title: 'Преимущество 02 — Опытная команда',
    adv2Desc:
      'Квалифицированные специалисты, которые всё подробно объясняют и подбирают лучшее решение.',
    adv3Title: 'Преимущество 03 — Прозрачные цены',
    adv3Desc:
      'Понятная стоимость в сумах заранее без скрытых доплат и удобные способы оплаты.',
    adv4Title: 'Преимущество 04 — Удобная локация',
    adv4Desc:
      'Легко добраться на метро или автомобиле, понятные ориентиры и удобная парковка рядом.',

    reviewsEyebrow: 'Отзывы клиентов',
    reviewsTitle: 'Что говорят довольные клиенты',
    reviewsSubtitle:
      'Короткие живые отзывы формируют доверие ещё до первого звонка или визита.',
    starsAria: 'Оценка 5 из 5 звёзд',
    review1Quote:
      '«Здесь размещается короткий реальный отзыв вашего довольного клиента. Вежливый персонал и отличный результат.»',
    review1Author: 'Имя клиента 01',
    review1Meta: 'Услуга или курс 01',
    review2Quote:
      '«Здесь размещается короткий реальный отзыв вашего довольного клиента. Прозрачные цены, чистота и точность по времени.»',
    review2Author: 'Имя клиента 02',
    review2Meta: 'Услуга или курс 02',
    review3Quote:
      '«Здесь размещается короткий реальный отзыв вашего довольного клиента. Удобное расположение и внимательные мастера.»',
    review3Author: 'Имя клиента 03',
    review3Meta: 'Услуга или курс 03',

    formEyebrow: 'Быстрая заявка',
    formTitle: 'Запишитесь или задайте вопрос',
    formSubtitle:
      'Оставьте номер телефона для быстрого звонка или отправьте заявку сразу в Telegram в один клик.',
    formBullet1: 'Быстрое подтверждение в рабочее время',
    formBullet2: 'Мгновенное уведомление в Telegram менеджера',
    labelName: 'Ваше имя',
    placeholderName: 'Введите ваше имя',
    labelPhone: 'Номер телефона (+998 XX XXX XX XX)',
    placeholderPhone: '+998 90 000 00 00',
    labelMessage: 'Сообщение / Услуга',
    placeholderMessage: 'Какая услуга или время вам удобнее?',
    formSubmit: 'Отправить заявку',
    formTelegram: 'Отправить в Telegram',
    errorName: 'Пожалуйста, укажите ваше имя (минимум 2 символа).',
    errorPhone: 'Введите корректный номер Узбекистана (например, +998 90 123 45 67).',
    formSuccessTitle: 'Демо-заявка принята!',
    formSuccessText:
      'Спасибо, {name}! На готовом сайте заявка с номером {phone} сразу отправляется в ваш Telegram-бот или CRM.',
    formReset: 'Отправить ещё раз',
    telegramPrefillGreeting: 'Здравствуйте! Хочу оставить заявку с сайта:',
    telegramPrefillName: 'Имя',
    telegramPrefillPhone: 'Телефон',
    telegramPrefillMessage: 'Услуга / Комментарий',

    contactEyebrow: 'Локация и контакты',
    contactTitle: 'Ждём вас и всегда на связи',
    contactSubtitle:
      'Все телефоны, график работы, ссылки на соцсети и метка на карте меняются за минуту в одном месте.',
    contactAddressLabel: 'Адрес',
    contactPhoneLabel: 'Телефон',
    contactHoursLabel: 'Режим работы',
    mapPlaceholderLabel: 'Здесь будет ваша метка Google / Яндекс Карт',
    openGoogleMaps: 'Google Карты',
    openYandexMaps: 'Яндекс Карты',

    mobileCallBtn: 'Позвонить',
    mobileTelegramBtn: 'Telegram'
  },

  uz: {
    pageTitle: '{brand} — Biznes sayt namunasi (Demo)',
    pageDescription:
      'O‘zbekistondagi kichik bizneslar uchun universal mobil sayt namunasi. Matnlar, rasmlar va .uz domen sizga moslab beriladi.',
    demoBadge: 'DEMO',
    demoBanner:
      'DEMO KO‘RINISH — Barcha matn, rasm, ranglar va domen (.uz) biznesingizga moslab beriladi',
    logoTag: '[LOGOTIPINGIZ]',
    navAbout: 'Biz haqimizda',
    navServices: 'Xizmatlar',
    navReviews: 'Sharhlar',
    navContact: 'Aloqa',
    navCta: 'Bog‘lanish',
    langSwitcherAria: 'Sayt tilini tanlash',
    menuToggleAria: 'Menyuni ochish yoki yopish',

    heroEyebrow: 'Sohangiz · Toshkent va O‘zbekiston',
    heroTitle: 'Biznesingiz nima bilan shug‘ullanishi haqida aniq va kuchli sarlavha',
    heroSubtitle:
      'Mijozlarga qanday foyda berishingiz, ularning muammosini qanday hal qilishingiz va ishonchli natija haqida 2 qatorli matn.',
    heroPrimaryCta: 'Ariza qoldirish',
    heroTelegramCta: 'Telegramdan yozish',
    statRatingValue: '5.0★',
    statRatingLabel: 'Reyting',
    statClientsValue: '1 000+',
    statClientsLabel: 'Mijozlar',
    statExpValue: 'X+ yil',
    statExpLabel: 'Tajriba',
    heroPhotoTitle: 'Asosiy rasmingiz',
    heroPhotoHint: 'Joyingiz, mutaxassisingiz yoki mahsulotingizning sifatli surati',
    photoFormatTag: '16:10 · Rasm o‘rni',

    aboutPhotoTitle: 'Jamoa yoki ofis rasmi',
    aboutPhotoHint: 'Jamoangiz yoki ichki muhitning haqiqiy rasmi darhol ishonch uyg‘otadi',
    aboutEyebrow: 'Kompaniya haqida',
    aboutTitle: 'Kompaniyangiz haqida',
    aboutDesc:
      'Kompaniyangiz tarixi, maqsadi va xizmat sifati haqida qisqacha ma’lumot. Mijozlar nima uchun aynan sizni tanlashini va qanday qulayliklar olishini yozing.',
    aboutPoint1: 'Amaliy tajribaga ega malakali mutaxassislar',
    aboutPoint2: 'Zamonaviy jihozlar, qulay muhit va aniq standartlar',
    aboutPoint3: 'O‘zbek, rus va ingliz tillarida individual yondashuv',

    servicesEyebrow: 'Xizmatlar va takliflar',
    servicesTitle: 'Asosiy xizmatlaringiz yoki kurslaringiz',
    servicesSubtitle:
      'Aniq narxlar va qisqa tavsif mijozga tezroq qaror qabul qilishga yordam beradi.',
    service1Title: 'Xizmat yoki kurs 01',
    service1Desc:
      'Ushbu taklif kimlar uchun ekanligi va mijoz qanday asosiy natija olishi haqida 2 qatorli tavsif.',
    service1Price: 'XXX 000 so‘mdan',
    service2Title: 'Xizmat yoki kurs 02',
    service2Desc:
      'Eng ommabop paketingiz, davomiyligi yoki asosiy afzalligi haqida qisqacha ma’lumot.',
    service2Price: 'XXX 000 so‘mdan',
    service3Title: 'Xizmat yoki kurs 03',
    service3Desc:
      'Moslashuvchan jadval, mutaxassis yordami yoki qo‘shimcha qulayliklar haqida 2 qatorli tavsif.',
    service3Price: 'XXX 000 so‘mdan',
    service4Title: 'Xizmat yoki kurs 04',
    service4Desc:
      'To‘liq paket, premium xizmat yoki korporativ mijozlar uchun maxsus taklif tavsifi.',
    service4Price: 'XXX 000 so‘mdan',
    serviceCta: 'Buyurtma berish',

    advantagesEyebrow: 'Nega aynan biz',
    advantagesTitle: 'Mijozlar uchun asosiy afzalliklar',
    advantagesSubtitle:
      'Tashrif buyuruvchilar raqobatchilardan ko‘ra sizni tanlashi uchun 4 ta aniq sabab.',
    adv1Title: 'Afzallik 01 — Tez va ishonchli',
    adv1Desc:
      'So‘rovlarga tezkor javob, ortiqcha kutishsiz xizmat va har safar barqaror sifat.',
    adv2Title: 'Afzallik 02 — Tajribali jamoa',
    adv2Desc:
      'Har bir detalni tushuntirib beradigan va sizga mos yechim tanlaydigan mutaxassislar.',
    adv3Title: 'Afzallik 03 — Shaffof narxlar',
    adv3Desc:
      'So‘mda oldindan kelishilgan aniq narxlar, yashirin to‘lovlarsiz va qulay to‘lov usullari.',
    adv4Title: 'Afzallik 04 — Qulay joylashuv',
    adv4Desc:
      'Metro yoki mashinada kelish oson, tushunarli mo‘ljallar va qulay avtoturargoh.',

    reviewsEyebrow: 'Mijozlar fikri',
    reviewsTitle: 'Mamnun mijozlar sharhlari',
    reviewsSubtitle:
      'Haqiqiy mijozlarning qisqa fikrlari birinchi tashrifdan oldin ishonch beradi.',
    starsAria: '5 balldan 5 yulduz',
    review1Quote:
      '“Bu yerda mamnun mijozingizning qisqa haqiqiy fikri turadi. Xushmuomala jamoa va a’lo natija.”',
    review1Author: 'Mijoz ismi 01',
    review1Meta: 'Xizmat yoki kurs 01',
    review2Quote:
      '“Bu yerda mamnun mijozingizning qisqa haqiqiy fikri turadi. Aniq narxlar, ozodalik va o‘z vaqtida xizmat.”',
    review2Author: 'Mijoz ismi 02',
    review2Meta: 'Xizmat yoki kurs 02',
    review3Quote:
      '“Bu yerda mamnun mijozingizning qisqa haqiqiy fikri turadi. Qulay manzil va e’tiborli mutaxassislar.”',
    review3Author: 'Mijoz ismi 03',
    review3Meta: 'Xizmat yoki kurs 03',

    formEyebrow: 'Tezkor ariza',
    formTitle: 'Qabulga yoziling yoki savol bering',
    formSubtitle:
      'Qayta qo‘ng‘iroq uchun raqamingizni qoldiring yoki bir bosishda Telegram orqali yuboring.',
    formBullet1: 'Ish vaqtida tezkor tasdiqlash',
    formBullet2: 'Menejeringiz Telegramiga darhol xabar boradi',
    labelName: 'Ismingiz',
    placeholderName: 'Ismingizni kiriting',
    labelPhone: 'Telefon raqami (+998 XX XXX XX XX)',
    placeholderPhone: '+998 90 000 00 00',
    labelMessage: 'Xabar / Xizmat',
    placeholderMessage: 'Qaysi xizmat yoki vaqt sizga qulay?',
    formSubmit: 'Ariza yuborish',
    formTelegram: 'Telegram orqali yuborish',
    errorName: 'Iltimos, ismingizni kiriting (kamida 2 ta harf).',
    errorPhone: 'Iltimos, to‘g‘ri O‘zbekiston telefon raqamini kiriting (masalan: +998 90 123 45 67).',
    formSuccessTitle: 'Demo ariza qabul qilindi!',
    formSuccessText:
      'Rahmat, {name}! Haqiqiy saytingizda {phone} raqamli bu ariza darhol Telegram botingizga yoki CRM tizimiga yuboriladi.',
    formReset: 'Yana ariza yuborish',
    telegramPrefillGreeting: 'Assalomu alaykum! Sayt orqali ariza qoldirmoqchiman:',
    telegramPrefillName: 'Ism',
    telegramPrefillPhone: 'Telefon',
    telegramPrefillMessage: 'Xizmat / Izoh',

    contactEyebrow: 'Manzil va aloqa',
    contactTitle: 'Bizga tashrif buyuring yoki bog‘laning',
    contactSubtitle:
      'Barcha telefonlar, ish vaqti, ijtimoiy tarmoqlar va xarita belgisi bitta sozlamadan tez yangilanadi.',
    contactAddressLabel: 'Manzil',
    contactPhoneLabel: 'Telefon',
    contactHoursLabel: 'Ish vaqti',
    mapPlaceholderLabel: 'Bu yerda Google / Yandex xarita belgingiz turadi',
    openGoogleMaps: 'Google Xarita',
    openYandexMaps: 'Yandex Xarita',

    mobileCallBtn: 'Qo‘ng‘iroq',
    mobileTelegramBtn: 'Telegram'
  }
};

/**
 * ============================================================================
 * Application Logic (No external dependencies)
 * ============================================================================
 */
(() => {
  const SUPPORTED_LANGS = ['uz', 'ru', 'en'];
  const STORAGE_KEY = 'universal_biz_demo_lang';

  let currentLang = SUPPORTED_LANGS.includes(SITE_CONFIG.defaultLang)
    ? SITE_CONFIG.defaultLang
    : 'en';
  let lastSubmittedLead = null;

  function resolveConfigValue(value, lang) {
    if (value && typeof value === 'object') {
      return value[lang] || value.en || value.ru || value.uz || '';
    }
    return value != null ? String(value) : '';
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramLang = params.get('lang');
      if (paramLang && SUPPORTED_LANGS.includes(paramLang.toLowerCase())) {
        return paramLang.toLowerCase();
      }
    } catch (_) {
      // Ignore URLSearchParams errors in restricted environments
    }

    try {
      const savedLang = window.localStorage.getItem(STORAGE_KEY);
      if (savedLang && SUPPORTED_LANGS.includes(savedLang)) {
        return savedLang;
      }
    } catch (_) {
      // Ignore storage errors (e.g. private browsing / sandboxed in-app webviews)
    }

    return currentLang;
  }

  function persistLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function getTelegramBaseUrl() {
    const cleanUser = String(SITE_CONFIG.telegramUsername || '').replace(/^@/, '').trim();
    return cleanUser ? `https://t.me/${cleanUser}` : 'https://t.me/';
  }

  function getInstagramUrl() {
    const cleanUser = String(SITE_CONFIG.instagramUsername || '').replace(/^@/, '').trim();
    return cleanUser ? `https://instagram.com/${cleanUser}` : 'https://instagram.com/';
  }

  function applyConfigValues(lang) {
    const brandName = resolveConfigValue(SITE_CONFIG.brandName, lang);
    const configMap = {
      brandName,
      phoneDisplay: SITE_CONFIG.phoneDisplay,
      address: resolveConfigValue(SITE_CONFIG.address, lang),
      workingHours: resolveConfigValue(SITE_CONFIG.workingHours, lang)
    };

    document.querySelectorAll('[data-config]').forEach((el) => {
      const key = el.getAttribute('data-config');
      if (key && Object.prototype.hasOwnProperty.call(configMap, key)) {
        el.textContent = configMap[key];
      }
    });

    const hrefMap = {
      phone: SITE_CONFIG.phoneHref,
      telegram: getTelegramBaseUrl(),
      instagram: getInstagramUrl(),
      googleMaps: SITE_CONFIG.maps && SITE_CONFIG.maps.googleUrl ? SITE_CONFIG.maps.googleUrl : 'https://maps.google.com/',
      yandexMaps: SITE_CONFIG.maps && SITE_CONFIG.maps.yandexUrl ? SITE_CONFIG.maps.yandexUrl : 'https://yandex.uz/maps/'
    };

    document.querySelectorAll('[data-config-href]').forEach((el) => {
      const key = el.getAttribute('data-config-href');
      if (key && hrefMap[key]) {
        el.setAttribute('href', hrefMap[key]);
      }
    });

    const footerCopyright = document.getElementById('footer-copyright');
    if (footerCopyright) {
      footerCopyright.textContent = `© ${SITE_CONFIG.year} ${brandName}`;
    }
  }

  function updateTelegramFormLink() {
    const telegramBtn = document.getElementById('form-telegram-btn');
    if (!telegramBtn) return;

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const nameEl = document.getElementById('field-name');
    const phoneEl = document.getElementById('field-phone');
    const msgEl = document.getElementById('field-message');

    const nameVal = nameEl ? nameEl.value.trim() : '';
    const phoneVal = phoneEl ? phoneEl.value.trim() : '';
    const msgVal = msgEl ? msgEl.value.trim() : '';

    const baseUrl = getTelegramBaseUrl();
    if (!nameVal && !phoneVal && !msgVal) {
      telegramBtn.setAttribute('href', baseUrl);
      return;
    }

    const lines = [dict.telegramPrefillGreeting];
    if (nameVal) lines.push(`${dict.telegramPrefillName}: ${nameVal}`);
    if (phoneVal) lines.push(`${dict.telegramPrefillPhone}: ${phoneVal}`);
    if (msgVal) lines.push(`${dict.telegramPrefillMessage}: ${msgVal}`);

    telegramBtn.setAttribute('href', `${baseUrl}?text=${encodeURIComponent(lines.join('\n'))}`);
  }

  function updateSuccessMessage() {
    const successTextEl = document.getElementById('form-success-text');
    if (!successTextEl || !lastSubmittedLead) return;

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    successTextEl.textContent = dict.formSuccessText
      .replace('{name}', lastSubmittedLead.name)
      .replace('{phone}', lastSubmittedLead.phone);
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const brandName = resolveConfigValue(SITE_CONFIG.brandName, currentLang);

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle.replace('{brand}', brandName);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.pageDescription);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    applyConfigValues(currentLang);
    updateTelegramFormLink();
    updateSuccessMessage();

    // Refresh any visible validation errors in the new language
    const errorName = document.getElementById('error-name');
    const errorPhone = document.getElementById('error-phone');
    if (errorName && errorName.textContent) errorName.textContent = dict.errorName;
    if (errorPhone && errorPhone.textContent) errorPhone.textContent = dict.errorPhone;

    persistLang(currentLang);
  }

  function setupLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang');
        if (nextLang && nextLang !== currentLang) {
          applyLanguage(nextLang);
        }
      });
    });
  }

  function setupStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function setupMobileDrawer() {
    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!header || !toggleBtn || !drawer) return;

    function setOpen(open) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.hidden = !open;
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (!drawer.hidden && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth >= 1024 && !drawer.hidden) {
          setOpen(false);
        }
      },
      { passive: true }
    );
  }

  function setupServiceButtons() {
    const formSection = document.getElementById('request-form');
    const leadForm = document.getElementById('lead-form');
    const formSuccess = document.getElementById('form-success');
    const messageField = document.getElementById('field-message');
    const nameField = document.getElementById('field-name');

    document.querySelectorAll('.service-cta[data-service-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = btn.getAttribute('data-service-index');
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const serviceTitle = dict[`service${index}Title`] || '';

        if (leadForm && formSuccess && leadForm.hidden) {
          formSuccess.hidden = true;
          leadForm.hidden = false;
        }

        if (messageField && serviceTitle) {
          messageField.value = serviceTitle;
          messageField.classList.add('is-highlighted');
          window.setTimeout(() => messageField.classList.remove('is-highlighted'), 1400);
          updateTelegramFormLink();
        }

        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        if (nameField) {
          window.setTimeout(() => nameField.focus({ preventScroll: true }), 380);
        }
      });
    });
  }

  function isValidUzbekPhone(rawValue) {
    const digits = String(rawValue || '').replace(/\D/g, '');
    if (digits.length === 9) {
      return true;
    }
    if (digits.length === 12 && digits.startsWith('998')) {
      return true;
    }
    return false;
  }

  function setupRequestForm() {
    const form = document.getElementById('lead-form');
    const successBox = document.getElementById('form-success');
    const resetBtn = document.getElementById('form-reset-btn');
    const nameInput = document.getElementById('field-name');
    const phoneInput = document.getElementById('field-phone');
    const messageInput = document.getElementById('field-message');
    const errorName = document.getElementById('error-name');
    const errorPhone = document.getElementById('error-phone');

    if (!form || !successBox || !nameInput || !phoneInput || !errorName || !errorPhone) {
      return;
    }

    function clearError(inputEl, errorEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }

    function setError(inputEl, errorEl, message) {
      inputEl.classList.add('is-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    }

    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length >= 2) {
        clearError(nameInput, errorName);
      }
      updateTelegramFormLink();
    });

    phoneInput.addEventListener('input', () => {
      if (isValidUzbekPhone(phoneInput.value)) {
        clearError(phoneInput, errorPhone);
      }
      updateTelegramFormLink();
    });

    if (messageInput) {
      messageInput.addEventListener('input', updateTelegramFormLink);
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      let firstInvalid = null;

      if (nameVal.length < 2) {
        setError(nameInput, errorName, dict.errorName);
        firstInvalid = nameInput;
      } else {
        clearError(nameInput, errorName);
      }

      if (!isValidUzbekPhone(phoneVal)) {
        setError(phoneInput, errorPhone, dict.errorPhone);
        if (!firstInvalid) firstInvalid = phoneInput;
      } else {
        clearError(phoneInput, errorPhone);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      lastSubmittedLead = { name: nameVal, phone: phoneVal };
      updateSuccessMessage();

      form.hidden = true;
      successBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        lastSubmittedLead = null;
        form.reset();
        clearError(nameInput, errorName);
        clearError(phoneInput, errorPhone);
        updateTelegramFormLink();
        successBox.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }

  function setupScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (!revealEls.length) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof window.IntersectionObserver !== 'function') {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(getInitialLang());
    setupLanguageSwitcher();
    setupStickyHeader();
    setupMobileDrawer();
    setupServiceButtons();
    setupRequestForm();
    setupScrollReveal();
  });
})();
