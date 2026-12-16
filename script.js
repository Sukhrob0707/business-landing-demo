/* ==========================================================================
   ULTRA-PREMIUM BUSINESS LANDING DEMO — CONFIGURATION, TRANSLATIONS & LOGIC
   Zero frameworks · Safe DOM updates · Cross-device & in-app browser ready
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. QUICK BUSINESS CONFIGURATION
   Edit these values once to customize the entire website for any client.
   -------------------------------------------------------------------------- */
const SITE_CONFIG = {
  defaultLang: "en",
  defaultTheme: "dark",
  brandName: {
    en: "YOUR BRAND",
    ru: "ВАШ БРЕНД",
    uz: "SIZNING BREND"
  },
  phoneDisplay: "+998 (XX) XXX-XX-XX",
  phoneHref: "tel:+998000000000",
  telegramUsername: "your_business_username",
  instagramUsername: "your_business_instagram",
  address: {
    en: "Your Street, District, Tashkent",
    ru: "Ваша улица, район, Ташкент",
    uz: "Ko‘changiz, tuman, Toshkent"
  },
  workingHours: {
    en: "Mon–Sat, 09:00–20:00",
    ru: "Пн–Сб, 09:00–20:00",
    uz: "Dush–Shan, 09:00–20:00"
  },
  maps: {
    googleUrl: "https://maps.google.com/?q=Tashkent,+Uzbekistan",
    yandexUrl: "https://yandex.uz/maps/?text=Tashkent"
  },
  year: 2026
};

/* --------------------------------------------------------------------------
   2. FULL TRANSLATIONS (EN / RU / UZ)
   -------------------------------------------------------------------------- */
const TRANSLATIONS = {
  en: {
    pageTitle: "{brand} — Premium Business Website Demo",
    pageDescription:
      "Ultra-premium mobile-first business website demo for companies in Uzbekistan. Every text, photo, color and .uz domain is customized for your brand.",
    demoBadge: "DEMO",
    demoBanner:
      "DEMO PREVIEW — All text, photos, colors & domain (.uz) will be customized for your business",
    logoTag: "[YOUR LOGO]",

    navAbout: "About",
    navServices: "Services",
    navReviews: "Reviews",
    navFaq: "FAQ",
    navContact: "Contact",
    navCta: "Contact Us",
    langSwitcherAria: "Switch language",
    themeToggleAria: "Switch between Dark Gold and Ivory theme",
    menuToggleAria: "Open or close menu",
    drawerLanguage: "Language",
    drawerTheme: "Theme",
    themeDark: "Dark Gold",
    themeLight: "Ivory",

    heroEyebrow: "Premium Service · Tashkent, Uzbekistan",
    heroTitle: "A Clear, Strong Headline About <em>What Your Business</em> Does",
    heroSubtitle:
      "A short two-line promise explaining the main value you deliver — why clients choose you, trust you, and keep coming back.",
    heroPrimaryCta: "Book / Request Now",
    heroTelegramCta: "Message on Telegram",
    heroTrust: "Trusted by 1,000+ happy clients across Tashkent",
    heroPhotoTitle: "Your Hero Photo",
    heroPhotoHint: "Signature image of your space, team or product",
    photoTag: "Photo placeholder",
    badgeRated: "5.0★ Rated",
    badgeRatedSub: "Google & Yandex reviews",
    badgePremium: "Premium Service",
    badgePremiumSub: "Certified specialists",
    badgeCity: "Tashkent",
    badgeCitySub: "Central location",
    scrollLabel: "Scroll",

    metricRatingLabel: "Average Rating",
    metricClientsLabel: "Happy Clients",
    metricYearsLabel: "Years of Experience",
    metricSupportLabel: "Online Booking & Support",

    aboutEyebrow: "About Us",
    aboutTitle: "About <em>Your Company</em>",
    aboutDesc:
      "A concise overview of your story, mission, and standards. Explain why local clients trust your team and what makes every visit comfortable, modern, and memorable.",
    aboutPoint1: "Certified specialists with proven practical experience",
    aboutPoint2: "Modern equipment, refined interior, and clear standards",
    aboutPoint3: "Personal attention in Uzbek, Russian, and English",
    aboutPhotoTitle: "Your Flagship Space / Team Photo",
    aboutPhotoHint: "A real photo of your team or interior builds instant trust",
    aboutDetailTitle: "Interior Detail",
    founderName: "Founder Name",
    founderRole: "Founder & Director",

    servicesEyebrow: "Services & Offers",
    servicesTitle: "Your Signature <em>Services</em>",
    servicesSubtitle:
      "Clear packages with transparent pricing, so every visitor instantly understands what you offer and what it costs.",
    featuredTag: "Most Popular",
    servicePhotoTitle: "Your Signature Service Photo",
    service1Title: "Service or Course 01",
    service1Desc:
      "Short two-line description of your flagship offer — who it is for and the key result every client receives.",
    service1Feature1: "Personal consultation included",
    service1Feature2: "Premium materials & equipment",
    service1Feature3: "Flexible schedule, 7 days a week",
    service1Price: "From XXX,000 UZS",
    serviceCta: "Request This Service",
    serviceCtaShort: "Request",
    service2Title: "Service or Course 02",
    service2Desc:
      "Short two-line description highlighting your signature package, its duration, and the main client benefit.",
    service2Price: "From XXX,000 UZS",
    service3Title: "Service or Course 03",
    service3Desc:
      "Short description showing flexible scheduling, specialist support, or popular add-ons.",
    service3Price: "From XXX,000 UZS",
    service4Title: "Service or Course 04",
    service4Desc:
      "Short description for your premium plan, full package, or custom corporate option.",
    service4Price: "From XXX,000 UZS",

    advantagesEyebrow: "Why Choose Us",
    advantagesTitle: "Four Reasons Clients <em>Choose Us</em>",
    advantagesSubtitle:
      "Every detail is designed around comfort, speed, and trust — so clients feel confident from the very first visit.",
    adv1Label: "Advantage 01",
    adv1Title: "Fast & Reliable",
    adv1Desc:
      "Quick booking confirmation, no unnecessary waiting, and consistent quality at every visit.",
    adv2Label: "Advantage 02",
    adv2Title: "Experienced Team",
    adv2Desc:
      "Qualified specialists who explain every step clearly and tailor solutions to your goals.",
    adv3Label: "Advantage 03",
    adv3Title: "Transparent Pricing",
    adv3Desc:
      "Clear prices in UZS agreed upfront — no hidden fees and convenient payment options.",
    adv4Label: "Advantage 04",
    adv4Title: "Convenient Location",
    adv4Desc:
      "Easy to reach by metro or car, with clear landmarks and comfortable parking nearby.",

    reviewsEyebrow: "Client Reviews",
    reviewsTitle: "Words From <em>Happy Clients</em>",
    reviewsSubtitle:
      "Real feedback from your clients builds confidence long before their first visit.",
    starsAria: "5 out of 5 stars",
    review1Quote:
      "Short real review from one of your happy customers goes here. Polite staff, fast booking, and exceptional results.",
    review1Author: "Client Name 01",
    review1Meta: "Service or Course 01",
    review2Quote:
      "Short real review from one of your happy customers goes here. Clear pricing, beautiful atmosphere, and punctual service.",
    review2Author: "Client Name 02",
    review2Meta: "Service or Course 02",
    review3Quote:
      "Short real review from one of your happy customers goes here. Convenient location and truly attentive specialists.",
    review3Author: "Client Name 03",
    review3Meta: "Service or Course 03",

    faqEyebrow: "FAQ",
    faqTitle: "Questions, <em>Answered</em>",
    faqSubtitle: "Everything clients usually ask before their first visit.",
    faqCta: "Ask on Telegram",
    faq1Q: "How to Book",
    faq1A:
      "Leave a request using the form on this page, message us on Telegram, or call directly. We confirm your time within 15 minutes during working hours.",
    faq2Q: "Pricing & Packages",
    faq2A:
      "All prices are listed in UZS with no hidden fees. Ask us about package discounts, gift certificates, and corporate offers.",
    faq3Q: "Location & Parking",
    faq3A:
      "We are located at Your Street, District, Tashkent — a few minutes from the nearest metro station, with convenient parking nearby.",
    faq4Q: "Languages & Payment",
    faq4A:
      "We serve clients in Uzbek, Russian, and English. Pay by cash, bank card, or popular mobile payment apps.",

    contactEyebrow: "Contact & Booking",
    contactTitle: "Let’s Create Something <em>Exceptional</em>",
    contactSubtitle:
      "Leave a request in 30 seconds or message us directly — we reply quickly during working hours.",
    formTitle: "Quick Request",
    formSubtitle: "We reply within 15 minutes during working hours.",
    labelName: "Your Name",
    labelPhone: "Phone Number",
    phoneHint: "Format: +998 XX XXX XX XX",
    labelMessage: "Message / Service",
    formSubmit: "Submit Request",
    formTelegram: "Send via Telegram",
    formNote: "Your data is used only to contact you about this request.",
    errorName: "Please enter your name (at least 2 characters).",
    errorPhone: "Please enter a valid Uzbekistan phone number (+998 XX XXX XX XX).",
    formSuccessTitle: "Demo Request Received",
    formSuccessText:
      "Thank you, {name}. In your live website, this request and phone ({phone}) go straight to your Telegram or CRM.",
    formReset: "Send Another Request",
    telegramPrefillGreeting: "Hello! I would like to leave a request.",
    telegramPrefillName: "Name",
    telegramPrefillPhone: "Phone",
    telegramPrefillMessage: "Service / Message",

    mapPlaceholderLabel: "Your Google / Yandex Map Pin Goes Here",
    openGoogleMaps: "Google Maps",
    openYandexMaps: "Yandex Maps",
    contactAddressLabel: "Address",
    contactPhoneLabel: "Phone",
    contactHoursLabel: "Working Hours",

    footerTagline: "A premium website crafted to turn visitors into loyal clients.",
    footerNavTitle: "Navigate",
    footerContactTitle: "Contact",
    footerRights: "All rights reserved.",
    backToTop: "Back to top",
    mobileCallBtn: "Call",
    mobileTelegramBtn: "Telegram"
  },

  ru: {
    pageTitle: "{brand} — Премиальный демо-сайт для бизнеса",
    pageDescription:
      "Ультра-премиальный мобильный демо-сайт для компаний в Узбекистане. Все тексты, фото, цвета и домен .uz адаптируются под ваш бренд.",
    demoBadge: "ДЕМО",
    demoBanner:
      "ДЕМО-ВЕРСИЯ — Все тексты, фото, цвета и домен (.uz) будут настроены под ваш бизнес",
    logoTag: "[ВАШ ЛОГОТИП]",

    navAbout: "О нас",
    navServices: "Услуги",
    navReviews: "Отзывы",
    navFaq: "Вопросы",
    navContact: "Контакты",
    navCta: "Связаться",
    langSwitcherAria: "Выбор языка",
    themeToggleAria: "Переключить тему: Тёмное золото или Слоновая кость",
    menuToggleAria: "Открыть или закрыть меню",
    drawerLanguage: "Язык",
    drawerTheme: "Тема",
    themeDark: "Тёмное золото",
    themeLight: "Светлая",

    heroEyebrow: "Премиальный сервис · Ташкент, Узбекистан",
    heroTitle: "Яркий и точный заголовок о том, <em>что делает ваш бизнес</em>",
    heroSubtitle:
      "Короткое обещание в две строки о главной ценности для клиента — почему выбирают вас, доверяют и возвращаются снова.",
    heroPrimaryCta: "Записаться / Оставить заявку",
    heroTelegramCta: "Написать в Telegram",
    heroTrust: "Более 1 000 довольных клиентов в Ташкенте",
    heroPhotoTitle: "Ваше главное фото",
    heroPhotoHint: "Имиджевый снимок пространства, команды или продукта",
    photoTag: "Место для фото",
    badgeRated: "Рейтинг 5.0★",
    badgeRatedSub: "Отзывы Google и Яндекс",
    badgePremium: "Премиум-сервис",
    badgePremiumSub: "Опытные специалисты",
    badgeCity: "Ташкент",
    badgeCitySub: "Удобное расположение",
    scrollLabel: "Листайте",

    metricRatingLabel: "Средний рейтинг",
    metricClientsLabel: "Довольных клиентов",
    metricYearsLabel: "Лет опыта",
    metricSupportLabel: "Онлайн-запись и поддержка",

    aboutEyebrow: "О компании",
    aboutTitle: "О <em>вашей компании</em>",
    aboutDesc:
      "Лаконичный рассказ о вашем подходе, миссии и стандартах сервиса. Объясните, почему клиенты доверяют вашей команде и что делает каждый визит комфортным.",
    aboutPoint1: "Сертифицированные специалисты с подтверждённой практикой",
    aboutPoint2: "Современное оснащение, эстетика и высокие стандарты",
    aboutPoint3: "Персональное внимание на узбекском, русском и английском",
    aboutPhotoTitle: "Фото вашего пространства / команды",
    aboutPhotoHint: "Живое фото команды или интерьера сразу вызывает доверие",
    aboutDetailTitle: "Детали интерьера",
    founderName: "Имя основателя",
    founderRole: "Основатель и руководитель",

    servicesEyebrow: "Услуги и предложения",
    servicesTitle: "Ваши ключевые <em>услуги</em>",
    servicesSubtitle:
      "Понятные пакеты с прозрачными ценами — гость сразу видит, что вы предлагаете и сколько это стоит.",
    featuredTag: "Популярный выбор",
    servicePhotoTitle: "Фото вашей флагманской услуги",
    service1Title: "Услуга или курс 01",
    service1Desc:
      "Краткое описание флагманского предложения в две строки — для кого оно и какой результат получает клиент.",
    service1Feature1: "Персональная консультация включена",
    service1Feature2: "Премиальные материалы и оборудование",
    service1Feature3: "Гибкий график работы 7 дней в неделю",
    service1Price: "От XXX 000 сум",
    serviceCta: "Заказать эту услугу",
    serviceCtaShort: "Выбрать",
    service2Title: "Услуга или курс 02",
    service2Desc:
      "Короткое описание фирменного пакета, длительности и главной выгоды для клиента.",
    service2Price: "От XXX 000 сум",
    service3Title: "Услуга или курс 03",
    service3Desc:
      "Описание популярного направления, гибкого расписания или сопровождения специалиста.",
    service3Price: "От XXX 000 сум",
    service4Title: "Услуга или курс 04",
    service4Desc:
      "Описание расширенного тарифа, полного курса или корпоративного формата.",
    service4Price: "От XXX 000 сум",

    advantagesEyebrow: "Преимущества",
    advantagesTitle: "Почему клиенты <em>выбирают вас</em>",
    advantagesSubtitle:
      "Каждая деталь продумана ради скорости, комфорта и доверия с первого обращения.",
    adv1Label: "Преимущество 01",
    adv1Title: "Быстро и надёжно",
    adv1Desc:
      "Быстрое подтверждение записи, никаких очередей и стабильно высокий результат.",
    adv2Label: "Преимущество 02",
    adv2Title: "Опытная команда",
    adv2Desc:
      "Квалифицированные специалисты, которые подробно объясняют каждый этап работы.",
    adv3Label: "Преимущество 03",
    adv3Title: "Прозрачные цены",
    adv3Desc:
      "Понятная стоимость в сумах заранее — без скрытых доплат и с удобной оплатой.",
    adv4Label: "Преимущество 04",
    adv4Title: "Удобная локация",
    adv4Desc:
      "Легко добраться на метро или автомобиле, понятные ориентиры и парковка рядом.",

    reviewsEyebrow: "Отзывы клиентов",
    reviewsTitle: "Отзывы <em>довольных клиентов</em>",
    reviewsSubtitle:
      "Настоящие впечатления ваших клиентов формируют доверие ещё до первого визита.",
    starsAria: "Оценка 5 из 5 звёзд",
    review1Quote:
      "Здесь размещается короткий реальный отзыв вашего клиента. Вежливый персонал, быстрая запись и отличный результат.",
    review1Author: "Имя клиента 01",
    review1Meta: "Услуга или курс 01",
    review2Quote:
      "Здесь размещается короткий реальный отзыв вашего клиента. Прозрачные цены, приятная атмосфера и точность во всём.",
    review2Author: "Имя клиента 02",
    review2Meta: "Услуга или курс 02",
    review3Quote:
      "Здесь размещается короткий реальный отзыв вашего клиента. Удобное расположение и действительно внимательные специалисты.",
    review3Author: "Имя клиента 03",
    review3Meta: "Услуга или курс 03",

    faqEyebrow: "Частые вопросы",
    faqTitle: "Ответы на <em>частые вопросы</em>",
    faqSubtitle: "То, что клиенты обычно уточняют перед первым визитом.",
    faqCta: "Задать вопрос в Telegram",
    faq1Q: "Как записаться",
    faq1A:
      "Оставьте заявку в форме на сайте, напишите нам в Telegram или позвоните напрямую. В рабочее время подтверждаем запись за 15 минут.",
    faq2Q: "Цены и пакеты",
    faq2A:
      "Все цены указаны в сумах без скрытых комиссий. Уточняйте пакетные скидки, подарочные сертификаты и корпоративные условия.",
    faq3Q: "Локация и парковка",
    faq3A:
      "Мы находимся по адресу: Ваша улица, район, Ташкент — в нескольких минутах от ближайшей станции метро, рядом есть удобная парковка.",
    faq4Q: "Языки и оплата",
    faq4A:
      "Обслуживаем на узбекском, русском и английском языках. Оплата наличными, банковской картой или через популярные платёжные приложения.",

    contactEyebrow: "Контакты и запись",
    contactTitle: "Оставьте заявку <em>за 30 секунд</em>",
    contactSubtitle:
      "Заполните форму или напишите нам напрямую — быстро отвечаем в рабочее время.",
    formTitle: "Быстрая заявка",
    formSubtitle: "Ответим в течение 15 минут в рабочее время.",
    labelName: "Ваше имя",
    labelPhone: "Номер телефона",
    phoneHint: "Формат: +998 XX XXX XX XX",
    labelMessage: "Сообщение / Услуга",
    formSubmit: "Отправить заявку",
    formTelegram: "Отправить в Telegram",
    formNote: "Данные используются только для связи по вашей заявке.",
    errorName: "Пожалуйста, введите имя (минимум 2 символа).",
    errorPhone: "Введите корректный номер Узбекистана (+998 XX XXX XX XX).",
    formSuccessTitle: "Демо-заявка принята",
    formSuccessText:
      "Спасибо, {name}! На вашем реальном сайте эта заявка и номер ({phone}) сразу отправятся в Telegram или CRM.",
    formReset: "Отправить ещё одну заявку",
    telegramPrefillGreeting: "Здравствуйте! Хочу оставить заявку.",
    telegramPrefillName: "Имя",
    telegramPrefillPhone: "Телефон",
    telegramPrefillMessage: "Услуга / Сообщение",

    mapPlaceholderLabel: "Здесь будет метка Google / Яндекс Карт",
    openGoogleMaps: "Google Карты",
    openYandexMaps: "Яндекс Карты",
    contactAddressLabel: "Адрес",
    contactPhoneLabel: "Телефон",
    contactHoursLabel: "Режим работы",

    footerTagline: "Премиальный сайт, который превращает посетителей в постоянных клиентов.",
    footerNavTitle: "Навигация",
    footerContactTitle: "Контакты",
    footerRights: "Все права защищены.",
    backToTop: "Наверх",
    mobileCallBtn: "Позвонить",
    mobileTelegramBtn: "Telegram"
  },

  uz: {
    pageTitle: "{brand} — Biznes uchun premium demo sayt",
    pageDescription:
      "O‘zbekistondagi kompaniyalar uchun ultra-premium mobil demo sayt. Barcha matnlar, suratlar, ranglar va .uz domeni brendingizga moslashtiriladi.",
    demoBadge: "DEMO",
    demoBanner:
      "DEMO KO‘RINISH — Barcha matnlar, suratlar, ranglar va domen (.uz) biznesingizga moslashtiriladi",
    logoTag: "[LOGOTIPINGIZ]",

    navAbout: "Biz haqimizda",
    navServices: "Xizmatlar",
    navReviews: "Sharhlar",
    navFaq: "Savollar",
    navContact: "Aloqa",
    navCta: "Bog‘lanish",
    langSwitcherAria: "Tilni tanlash",
    themeToggleAria: "Mavzuni almashtirish: Qora oltin yoki Fil suyagi",
    menuToggleAria: "Menyuni ochish yoki yopish",
    drawerLanguage: "Til",
    drawerTheme: "Mavzu",
    themeDark: "Qora oltin",
    themeLight: "Yorug‘",

    heroEyebrow: "Premium xizmat · Toshkent, O‘zbekiston",
    heroTitle: "Biznesingiz <em>nima qilishini</em> aniq ko‘rsatuvchi sarlavha",
    heroSubtitle:
      "Mijozlarga beradigan asosiy qiymatingizni tushuntiruvchi 2 qatorli qisqa va’da — nega sizni tanlashadi va yana qaytishadi.",
    heroPrimaryCta: "Buyurtma / Qabulga yozilish",
    heroTelegramCta: "Telegramda yozish",
    heroTrust: "Toshkent bo‘ylab 1 000+ mamnun mijozlar ishonchi",
    heroPhotoTitle: "Asosiy suratingiz",
    heroPhotoHint: "Makon, jamoa yoki mahsulotingizning imij surati",
    photoTag: "Surat o‘rni",
    badgeRated: "5.0★ Reyting",
    badgeRatedSub: "Google va Yandex sharhlari",
    badgePremium: "Premium xizmat",
    badgePremiumSub: "Sertifikatlangan mutaxassislar",
    badgeCity: "Toshkent",
    badgeCitySub: "Qulay joylashuv",
    scrollLabel: "Pastga",

    metricRatingLabel: "O‘rtacha reyting",
    metricClientsLabel: "Mamnun mijozlar",
    metricYearsLabel: "Yillik tajriba",
    metricSupportLabel: "Onlayn yozilish va yordam",

    aboutEyebrow: "Biz haqimizda",
    aboutTitle: "Kompaniyangiz <em>haqida</em>",
    aboutDesc:
      "Tarixingiz, maqsadingiz va xizmat standartlaringiz haqida qisqacha ma’lumot. Mahalliy mijozlar jamoangizga nega ishonishini tushuntiring.",
    aboutPoint1: "Amaliy tajribaga ega sertifikatlangan mutaxassislar",
    aboutPoint2: "Zamonaviy jihozlar, nafis interyer va aniq standartlar",
    aboutPoint3: "O‘zbek, rus va ingliz tillarida shaxsiy e’tibor",
    aboutPhotoTitle: "Makoningiz / Jamoangiz surati",
    aboutPhotoHint: "Jamoa yoki interyerning haqiqiy surati darhol ishonch uyg‘otadi",
    aboutDetailTitle: "Interyer detali",
    founderName: "Asoschi ismi",
    founderRole: "Asoschi va direktor",

    servicesEyebrow: "Xizmatlar va takliflar",
    servicesTitle: "Asosiy <em>xizmatlaringiz</em>",
    servicesSubtitle:
      "Shaffof narxli aniq paketlar — har bir mehmon taklif va narxni bir qarashda tushunadi.",
    featuredTag: "Eng ommabop",
    servicePhotoTitle: "Flagman xizmatingiz surati",
    service1Title: "Xizmat yoki kurs 01",
    service1Desc:
      "Asosiy taklifingizning 2 qatorli qisqa tavsifi — u kimlar uchun va mijoz qanday natija oladi.",
    service1Feature1: "Shaxsiy konsultatsiya kiritilgan",
    service1Feature2: "Premium materiallar va jihozlar",
    service1Feature3: "Haftada 7 kun moslashuvchan jadval",
    service1Price: "XXX 000 so‘mdan",
    serviceCta: "Shu xizmatni tanlash",
    serviceCtaShort: "Tanlash",
    service2Title: "Xizmat yoki kurs 02",
    service2Desc:
      "Maxsus paket, davomiyligi va mijoz uchun asosiy foyda haqida qisqa tavsif.",
    service2Price: "XXX 000 so‘mdan",
    service3Title: "Xizmat yoki kurs 03",
    service3Desc:
      "Qulay jadval, mutaxassis yordami yoki qo‘shimcha imkoniyatlar haqida qisqa tavsif.",
    service3Price: "XXX 000 so‘mdan",
    service4Title: "Xizmat yoki kurs 04",
    service4Desc:
      "Premium tarif, to‘liq kurs yoki korporativ taklif uchun qisqa tavsif.",
    service4Price: "XXX 000 so‘mdan",

    advantagesEyebrow: "Afzalliklar",
    advantagesTitle: "Mijozlar <em>sizni tanlashining</em> 4 sababi",
    advantagesSubtitle:
      "Har bir detal qulaylik, tezkorlik va ilk tashrifdanoq ishonch uchun yaratilgan.",
    adv1Label: "Afzallik 01",
    adv1Title: "Tez va ishonchli",
    adv1Desc:
      "Navbatni tezkor tasdiqlash, ortiqcha kutishlarsiz va har safar barqaror sifat.",
    adv2Label: "Afzallik 02",
    adv2Title: "Tajribali jamoa",
    adv2Desc:
      "Har bir bosqichni aniq tushuntiradigan va maqsadingizga mos yechim beradigan mutaxassislar.",
    adv3Label: "Afzallik 03",
    adv3Title: "Shaffof narxlar",
    adv3Desc:
      "Oldindan kelishilgan aniq so‘m narxlari — yashirin to‘lovlarsiz va qulay to‘lov usullari.",
    adv4Label: "Afzallik 04",
    adv4Title: "Qulay joylashuv",
    adv4Desc:
      "Metro yoki avtomobilda kelish oson, aniq mo‘ljal va yonida qulay avtoturargoh mavjud.",

    reviewsEyebrow: "Mijozlar fikri",
    reviewsTitle: "Mamnun mijozlar <em>fikrlari</em>",
    reviewsSubtitle:
      "Mijozlaringizning samimiy fikrlari ilk tashrifdan oldinoq ishonch uyg‘otadi.",
    starsAria: "5 balldan 5 yulduz",
    review1Quote:
      "Bu yerda mamnun mijozingizning qisqa haqiqiy fikri turadi. Xushmuomala xodimlar, tezkor yozilish va a’lo natija.",
    review1Author: "Mijoz ismi 01",
    review1Meta: "Xizmat yoki kurs 01",
    review2Quote:
      "Bu yerda mamnun mijozingizning qisqa haqiqiy fikri turadi. Aniq narxlar, go‘zal muhit va o‘z vaqtida xizmat.",
    review2Author: "Mijoz ismi 02",
    review2Meta: "Xizmat yoki kurs 02",
    review3Quote:
      "Bu yerda mamnun mijozingizning qisqa haqiqiy fikri turadi. Qulay joylashuv va juda e’tiborli mutaxassislar.",
    review3Author: "Mijoz ismi 03",
    review3Meta: "Xizmat yoki kurs 03",

    faqEyebrow: "Savol-javob",
    faqTitle: "Ko‘p beriladigan <em>savollar</em>",
    faqSubtitle: "Mijozlar ilk tashrifdan oldin eng ko‘p so‘raydigan ma’lumotlar.",
    faqCta: "Telegramda so‘rash",
    faq1Q: "Qanday yozilish mumkin",
    faq1A:
      "Sahifadagi forma orqali so‘rov qoldiring, Telegramda yozing yoki qo‘ng‘iroq qiling. Ish vaqtida 15 daqiqa ichida tasdiqlaymiz.",
    faq2Q: "Narxlar va paketlar",
    faq2A:
      "Barcha narxlar so‘mda va yashirin to‘lovlarsiz ko‘rsatilgan. Paket chegirmalari, sovg‘a sertifikatlari va korporativ takliflar haqida so‘rang.",
    faq3Q: "Manzil va avtoturargoh",
    faq3A:
      "Manzilimiz: Ko‘changiz, tuman, Toshkent — eng yaqin metro bekatidan bir necha daqiqalik masofada, yonida qulay parkovka bor.",
    faq4Q: "Tillar va to‘lov",
    faq4A:
      "O‘zbek, rus va ingliz tillarida xizmat ko‘rsatamiz. Naqd pul, bank kartasi yoki ommabop to‘lov ilovalari orqali to‘lash mumkin.",

    contactEyebrow: "Aloqa va yozilish",
    contactTitle: "30 soniyada <em>so‘rov qoldiring</em>",
    contactSubtitle:
      "Qisqa formani to‘ldiring yoki to‘g‘ridan-to‘g‘ri yozing — ish vaqtida tez javob beramiz.",
    formTitle: "Tezkor so‘rov",
    formSubtitle: "Ish vaqtida 15 daqiqa ichida javob beramiz.",
    labelName: "Ismingiz",
    labelPhone: "Telefon raqamingiz",
    phoneHint: "Format: +998 XX XXX XX XX",
    labelMessage: "Xabar / Xizmat",
    formSubmit: "So‘rov yuborish",
    formTelegram: "Telegram orqali yuborish",
    formNote: "Ma’lumotlaringiz faqat ushbu so‘rov bo‘yicha bog‘lanish uchun ishlatiladi.",
    errorName: "Iltimos, ismingizni kiriting (kamida 2 ta harf).",
    errorPhone: "O‘zbekiston telefon raqamini to‘g‘ri kiriting (+998 XX XXX XX XX).",
    formSuccessTitle: "Demo so‘rov qabul qilindi",
    formSuccessText:
      "Rahmat, {name}! Haqiqiy saytingizda bu so‘rov va raqam ({phone}) to‘g‘ridan-to‘g‘ri Telegram yoki CRM ga tushadi.",
    formReset: "Yana so‘rov yuborish",
    telegramPrefillGreeting: "Assalomu alaykum! So‘rov qoldirmoqchi edim.",
    telegramPrefillName: "Ism",
    telegramPrefillPhone: "Telefon",
    telegramPrefillMessage: "Xizmat / Xabar",

    mapPlaceholderLabel: "Bu yerda Google / Yandex Xarita belgisi turadi",
    openGoogleMaps: "Google Xarita",
    openYandexMaps: "Yandex Xarita",
    contactAddressLabel: "Manzil",
    contactPhoneLabel: "Telefon",
    contactHoursLabel: "Ish vaqti",

    footerTagline: "Tashrif buyuruvchilarni doimiy mijozga aylantiruvchi premium veb-sayt.",
    footerNavTitle: "Bo‘limlar",
    footerContactTitle: "Aloqa",
    footerRights: "Barcha huquqlar himoyalangan.",
    backToTop: "Yuqoriga",
    mobileCallBtn: "Qo‘ng‘iroq",
    mobileTelegramBtn: "Telegram"
  }
};

/* --------------------------------------------------------------------------
   3. STATE & STORAGE HELPERS
   -------------------------------------------------------------------------- */
const LANG_KEY = "luxe_demo_lang";
const THEME_KEY = "luxe_demo_theme";
const SUPPORTED_LANGS = ["en", "ru", "uz"];

let currentLang = SITE_CONFIG.defaultLang;
let currentTheme = SITE_CONFIG.defaultTheme;
let lastSubmittedLead = null;
let themeTransitionTimer = null;

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (err) {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (err) {
    /* Storage disabled in private mode — fail silently */
  }
}

function resolveInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED_LANGS.includes(urlLang)) return urlLang;
  } catch (err) {
    /* Ignore URL parsing failures */
  }

  const savedLang = readStorage(LANG_KEY);
  if (savedLang && SUPPORTED_LANGS.includes(savedLang)) return savedLang;

  return SUPPORTED_LANGS.includes(SITE_CONFIG.defaultLang) ? SITE_CONFIG.defaultLang : "en";
}

function resolveInitialTheme() {
  const attrTheme = document.documentElement.getAttribute("data-theme");
  if (attrTheme === "light" || attrTheme === "dark") return attrTheme;

  const savedTheme = readStorage(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

  return SITE_CONFIG.defaultTheme === "light" ? "light" : "dark";
}

/* --------------------------------------------------------------------------
   4. THEME & LANGUAGE APPLICATION
   -------------------------------------------------------------------------- */
function applyTheme(theme, animate) {
  const nextTheme = theme === "light" ? "light" : "dark";
  currentTheme = nextTheme;

  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transition");
    if (themeTransitionTimer) window.clearTimeout(themeTransitionTimer);
    themeTransitionTimer = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 600);
  }

  root.setAttribute("data-theme", nextTheme);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", nextTheme === "light" ? "#F6F1E7" : "#09090B");
  }

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(nextTheme === "light"));
  }

  document.querySelectorAll(".theme-option[data-theme-set]").forEach((btn) => {
    const isActive = btn.getAttribute("data-theme-set") === nextTheme;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  writeStorage(THEME_KEY, nextTheme);
}

function getConfigLinks() {
  return {
    phone: SITE_CONFIG.phoneHref,
    telegram: `https://t.me/${SITE_CONFIG.telegramUsername}`,
    instagram: `https://instagram.com/${SITE_CONFIG.instagramUsername}`,
    googleMaps: SITE_CONFIG.maps.googleUrl,
    yandexMaps: SITE_CONFIG.maps.yandexUrl
  };
}

function applyConfig(lang) {
  const brand = SITE_CONFIG.brandName[lang] || SITE_CONFIG.brandName.en;
  const address = SITE_CONFIG.address[lang] || SITE_CONFIG.address.en;
  const workingHours = SITE_CONFIG.workingHours[lang] || SITE_CONFIG.workingHours.en;
  const links = getConfigLinks();

  const configTextMap = {
    brandName: brand,
    phoneDisplay: SITE_CONFIG.phoneDisplay,
    address,
    workingHours
  };

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key && Object.prototype.hasOwnProperty.call(configTextMap, key)) {
      el.textContent = configTextMap[key];
    }
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (key && Object.prototype.hasOwnProperty.call(links, key)) {
      el.setAttribute("href", links[key]);
    }
  });

  const copyrightEl = document.getElementById("footer-copyright");
  if (copyrightEl) {
    copyrightEl.textContent = `© ${SITE_CONFIG.year} ${brand}`;
  }
}

function formatMetricValue(num, decimals, lang) {
  if (decimals > 0) {
    return num.toFixed(decimals);
  }
  const rounded = Math.round(num);
  if (rounded >= 1000) {
    const str = String(rounded);
    const sep = lang === "en" ? "," : "\u00A0";
    return str.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }
  return String(rounded);
}

function refreshCountedMetrics(lang) {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".metric__num[data-count]").forEach((el) => {
    if (el.dataset.counted === "true" || prefersReduced) {
      const target = parseFloat(el.getAttribute("data-count") || "0");
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      el.textContent = formatMetricValue(target, decimals, lang);
    }
  });
}

function buildTelegramPrefillHref(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const nameInput = document.getElementById("field-name");
  const phoneInput = document.getElementById("field-phone");
  const msgInput = document.getElementById("field-message");

  const name = nameInput ? nameInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const msg = msgInput ? msgInput.value.trim() : "";

  const lines = [dict.telegramPrefillGreeting];
  if (name) lines.push(`${dict.telegramPrefillName}: ${name}`);
  if (phone) lines.push(`${dict.telegramPrefillPhone}: ${phone}`);
  if (msg) lines.push(`${dict.telegramPrefillMessage}: ${msg}`);

  return `https://t.me/${SITE_CONFIG.telegramUsername}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function updateTelegramFormLink() {
  const tgBtn = document.getElementById("form-telegram-btn");
  if (tgBtn) {
    tgBtn.setAttribute("href", buildTelegramPrefillHref(currentLang));
  }
}

function renderSuccessMessage(lang) {
  const successBox = document.getElementById("form-success");
  const successText = document.getElementById("form-success-text");
  if (!successBox || !successText || successBox.hidden || !lastSubmittedLead) return;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  successText.textContent = dict.formSuccessText
    .replace("{name}", lastSubmittedLead.name)
    .replace("{phone}", lastSubmittedLead.phone);
}

function applyLanguage(lang) {
  const nextLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  currentLang = nextLang;

  const dict = TRANSLATIONS[nextLang];
  const brand = SITE_CONFIG.brandName[nextLang] || SITE_CONFIG.brandName.en;

  document.documentElement.setAttribute("lang", nextLang);
  document.title = dict.pageTitle.replace("{brand}", brand);

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", dict.pageDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      // Static, trusted translation strings containing only <em> emphasis
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute("title", dict[key]);
    }
  });

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === nextLang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  applyConfig(nextLang);
  updateTelegramFormLink();
  renderSuccessMessage(nextLang);
  refreshCountedMetrics(nextLang);

  // Translate any visible validation errors in place
  const errName = document.getElementById("error-name");
  if (errName && errName.textContent.trim()) errName.textContent = dict.errorName;
  const errPhone = document.getElementById("error-phone");
  if (errPhone && errPhone.textContent.trim()) errPhone.textContent = dict.errorPhone;

  writeStorage(LANG_KEY, nextLang);
}

/* --------------------------------------------------------------------------
   5. HEADER SCROLL STATE & MOBILE DRAWER
   -------------------------------------------------------------------------- */
function initHeaderAndDrawer() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!header) return;

  let scrollTicking = false;
  const syncHeaderScroll = () => {
    scrollTicking = false;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(syncHeaderScroll);
      }
    },
    { passive: true }
  );
  syncHeaderScroll();

  if (!toggleBtn || !drawer) return;

  const setDrawerOpen = (open) => {
    toggleBtn.setAttribute("aria-expanded", String(open));
    header.classList.toggle("is-menu-open", open);
    drawer.hidden = !open;
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!isOpen);
  });

  drawer.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setDrawerOpen(false);
      toggleBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (drawer.hidden) return;
    if (!header.contains(event.target)) {
      setDrawerOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1200 && !drawer.hidden) {
      setDrawerOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   6. BENTO SPOTLIGHT (MOUSE-TRACKING RADIAL GLOW ON DESKTOP)
   -------------------------------------------------------------------------- */
function initBentoSpotlight() {
  if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  document.querySelectorAll(".spotlight").forEach((card) => {
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      lastX = event.clientX - rect.left;
      lastY = event.clientY - rect.top;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          card.style.setProperty("--mx", `${lastX}px`);
          card.style.setProperty("--my", `${lastY}px`);
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. ANIMATED METRICS BAR (INTERSECTION OBSERVER)
   -------------------------------------------------------------------------- */
function initMetricsCounter() {
  const numEls = Array.from(document.querySelectorAll(".metric__num[data-count]"));
  if (!numEls.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finishImmediate = (el) => {
    const target = parseFloat(el.getAttribute("data-count") || "0");
    const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    el.textContent = formatMetricValue(target, decimals, currentLang);
    el.dataset.counted = "true";
  };

  if (prefersReduced || !("IntersectionObserver" in window)) {
    numEls.forEach(finishImmediate);
    return;
  }

  const animateMetric = (el) => {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = parseFloat(el.getAttribute("data-count") || "0");
    const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
      el.textContent = formatMetricValue(target * eased, decimals, currentLang);
      if (elapsed < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = formatMetricValue(target, decimals, currentLang);
      }
    };

    window.requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateMetric(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  numEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   8. FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-item__btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isOpen));
      item.classList.toggle("is-open", !isOpen);
    });
  });
}

/* --------------------------------------------------------------------------
   9. SERVICE CTA -> PREFILL MESSAGE & SCROLL TO FORM
   -------------------------------------------------------------------------- */
function initServiceCtas() {
  const msgInput = document.getElementById("field-message");
  const nameInput = document.getElementById("field-name");
  const formCard = document.getElementById("request-form");
  const leadForm = document.getElementById("lead-form");
  const successBox = document.getElementById("form-success");

  document.querySelectorAll(".service-cta[data-service-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.getAttribute("data-service-index");
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      const serviceTitle = dict[`service${idx}Title`] || "";

      if (leadForm && leadForm.hidden && successBox) {
        successBox.hidden = true;
        leadForm.hidden = false;
      }

      if (msgInput && serviceTitle) {
        msgInput.value = serviceTitle;
        updateTelegramFormLink();
      }

      if (formCard) {
        formCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      if (nameInput) {
        window.setTimeout(() => {
          nameInput.focus({ preventScroll: true });
        }, 450);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. QUICK REQUEST FORM VALIDATION & DEMO SUBMISSION
   -------------------------------------------------------------------------- */
function isValidUzbekistanPhone(rawValue) {
  const digits = rawValue.replace(/\D/g, "");
  if (digits.length === 9) return true;
  if (digits.length === 12 && digits.startsWith("998")) return true;
  return false;
}

function initContactForm() {
  const form = document.getElementById("lead-form");
  const nameInput = document.getElementById("field-name");
  const phoneInput = document.getElementById("field-phone");
  const msgInput = document.getElementById("field-message");
  const errName = document.getElementById("error-name");
  const errPhone = document.getElementById("error-phone");
  const successBox = document.getElementById("form-success");
  const resetBtn = document.getElementById("form-reset-btn");

  if (!form || !nameInput || !phoneInput) return;

  const clearFieldError = (input, errorEl) => {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  };

  [nameInput, phoneInput, msgInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("input", () => {
      if (input === nameInput) clearFieldError(nameInput, errName);
      if (input === phoneInput) clearFieldError(phoneInput, errPhone);
      updateTelegramFormLink();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    const nameVal = nameInput.value.trim();
    const phoneVal = phoneInput.value.trim();

    let firstInvalid = null;

    if (nameVal.length < 2) {
      nameInput.classList.add("is-invalid");
      nameInput.setAttribute("aria-invalid", "true");
      if (errName) errName.textContent = dict.errorName;
      firstInvalid = nameInput;
    } else {
      clearFieldError(nameInput, errName);
    }

    if (!isValidUzbekistanPhone(phoneVal)) {
      phoneInput.classList.add("is-invalid");
      phoneInput.setAttribute("aria-invalid", "true");
      if (errPhone) errPhone.textContent = dict.errorPhone;
      if (!firstInvalid) firstInvalid = phoneInput;
    } else {
      clearFieldError(phoneInput, errPhone);
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    lastSubmittedLead = { name: nameVal, phone: phoneVal };
    form.hidden = true;
    if (successBox) {
      successBox.hidden = false;
      renderSuccessMessage(currentLang);
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      lastSubmittedLead = null;
      form.reset();
      clearFieldError(nameInput, errName);
      clearFieldError(phoneInput, errPhone);
      updateTelegramFormLink();
      if (successBox) successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
}

/* --------------------------------------------------------------------------
   11. STAGGERED SCROLL REVEALS & BACK TO TOP
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const root = document.documentElement;
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (!reveals.length) return;

  // Assign staggered delays inside [data-stagger] containers
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    const items = group.querySelectorAll(".reveal");
    items.forEach((el, index) => {
      el.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 85}ms`);
    });
  });

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  root.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   12. BOOTSTRAP
   -------------------------------------------------------------------------- */
function init() {
  const initialTheme = resolveInitialTheme();
  const initialLang = resolveInitialLang();

  applyTheme(initialTheme, false);
  applyLanguage(initialLang);

  // Language buttons (navbar + mobile drawer)
  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) applyLanguage(lang);
    });
  });

  // Theme toggle in navbar
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark", true);
    });
  }

  // Theme buttons in mobile drawer
  document.querySelectorAll(".theme-option[data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-theme-set");
      if (next) applyTheme(next, true);
    });
  });

  initHeaderAndDrawer();
  initBentoSpotlight();
  initMetricsCounter();
  initFaqAccordion();
  initServiceCtas();
  initContactForm();
  initScrollReveals();
  initBackToTop();

  window.requestAnimationFrame(() => {
    document.documentElement.classList.add("is-loaded");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
