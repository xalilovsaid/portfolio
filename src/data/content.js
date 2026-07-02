// ============================================================
//  PORTFOLIO MA'LUMOTLARI  (4 tilli: UZ / EN / TR / RU)
//
//  • Tilga BOG'LIQ BO'LMAGAN ma'lumotlar (ism, email, linklar,
//    loyiha havolalari, rasmlar, teglar) pastda alohida turadi.
//  • Tilga BOG'LIQ matnlar `i18n` obyektida har til uchun alohida.
//  Matnni o'zgartirsangiz sayt avtomatik yangilanadi.
// ============================================================

// Mavjud tillar (switcher shu ro'yxatdan chiqadi)
export const LANGUAGES = [
  { code: 'uz', label: "O'zbek", short: 'UZ', flag: '🇺🇿' },
  { code: 'en', label: 'English', short: 'EN', flag: '🇬🇧' },
  { code: 'tr', label: 'Türkçe', short: 'TR', flag: '🇹🇷' },
  { code: 'ru', label: 'Русский', short: 'RU', flag: '🇷🇺' },
]
export const DEFAULT_LANG = 'uz'

// Rasm yo'llarini GitHub Pages'ning base yo'liga moslaydi (masalan: /portfolio/profile.jpg)
const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

// ------------------------------------------------------------
//  TILGA BOG'LIQ BO'LMAGAN MA'LUMOTLAR
// ------------------------------------------------------------
export const profile = {
  name: 'Said Xalilov',
  // Profil rasmi: o'z rasmingizni public/ papkaga "profile.jpg" nomi bilan tashlang
  photo: asset('/profile.jpg'),
}

export const contact = {
  email: 'saidxalilov2006@gmail.com',
  phone: '',                              // masalan: '+998 90 123 45 67'
  github: 'https://github.com/xalilovsaid',
  linkedin: 'https://www.linkedin.com/in/said-khalilov-115b962b2/',
  telegram: 'https://t.me/caiid_1',
}

// Loyihalarning tilga bog'liq bo'lmagan qismi (havola, rasm, teg)
const projectsMeta = [
  {
    id: 'campus-apply',
    tags: ['Flutter', 'Firebase', 'Algolia', 'Cloud Functions'],
    link: 'https://apps.apple.com/tr/app/campus-apply/id6763385843?l=tr',
    image: asset('/campus-apply.png'),
  },
  {
    id: 'campus-turkey',
    tags: ['Wix', 'Web', 'Multi-page'],
    link: 'https://campustr.com',
    preview: 'https://campustr.com',   // kartada jonli bosh sahifa
    image: asset('/campustr.png'),
  },
  {
    id: 'newmath',
    tags: ['Wix Studio', 'Landing'],
    link: 'https://uniway.wixstudio.com/newmathuz',
    preview: 'https://uniway.wixstudio.com/newmathuz',
    image: asset('/newmath.png'),
  },
]

// ------------------------------------------------------------
//  TILGA BOG'LIQ MATNLAR
// ------------------------------------------------------------
const i18n = {
  // ===================== O'ZBEK =====================
  uz: {
    role: 'Mobil ilovalar dasturchisi',
    location: "O'zbekiston",
    ui: {
      tabs: { about: 'Men haqimda', resume: 'Rezyume', portfolio: 'Portfolio', contact: 'Aloqa' },
      contacts: 'Kontaktlar', close: 'Yopish', showContacts: "Kontaktlarni ko'rsatish",
      email: 'Email', phone: 'Telefon', location: 'Manzil',
      aboutTitle: 'Men haqimda', servicesTitle: 'Nima qila olaman',
      resumeTitle: 'Rezyume', experienceTitle: 'Tajriba', educationTitle: "Ta'lim",
      skillsTitle: "Asosiy ko'nikmalar",
      portfolioTitle: 'Portfolio', technologiesTitle: 'Texnologiyalar',
      contactTitle: "Bog'lanish",
      contactLead:
        "Loyiha yoki hamkorlik bo'yicha taklifingiz bormi? Formani to'ldiring yoki to'g'ridan-to'g'ri yozing.",
      formName: 'Ismingiz', formEmail: 'Email manzilingiz', formMessage: 'Xabaringiz',
      formSubmit: 'Xabar yuborish ✉️',
      mailSubject: (n) => `Portfolio xabari — ${n}`,
    },
    about: {
      intro: [
        "Men Flutter va Firebase yo'nalishida ishlovchi mobil ilovalar dasturchisiman. " +
          "Real foydalanuvchilar uchun App Store'da jonli ishlaydigan ilovalar ishlab chiqaman.",
        "OTP autentifikatsiya, push-bildirishnomalar, AI integratsiyalari va REST API'lar bilan " +
          "to'liq funksional mahsulotlar qurish — mening kuchli tomonim. Toza kod va sodda, " +
          "qulay interfeyslarga e'tibor beraman.",
      ],
    },
    services: [
      { icon: '📱', title: 'Mobil ilovalar', text: "Flutter bilan iOS va Android uchun tez, chiroyli va barqaror ilovalar." },
      { icon: '🔥', title: 'Backend (Firebase)', text: "Firestore, Cloud Functions, Authentication va FCM asosida backend qurish." },
      { icon: '🤖', title: 'AI integratsiya', text: "Vertex AI / Gemini va Algolia qidiruvini ilovaga ulash." },
      { icon: '🔌', title: 'API integratsiya', text: "REST API, Resend (email) va uchinchi tomon servislari bilan ishlash." },
      { icon: '🌐', title: 'Web & Landing', text: "Wix / Wix Studio bilan saytlar va konversiyaga yo'naltirilgan landing page'lar." },
      { icon: '⚙️', title: 'Bot & Avtomatlashtirish', text: "Telegram botlar va n8n yordamida jarayonlarni avtomatlashtirish." },
    ],
    experience: [
      {
        title: 'Campus Apply — Mobil ilova dasturchisi',
        period: '',
        text:
          "O'zbekistondan Turkiyaga universitetga hujjat topshirish platformasini boshidan oxirigacha " +
          "Flutter va Firebase'da ishlab chiqdim va App Store'ga chiqardim.",
      },
    ],
    education: [],
    skillBars: [
      { name: 'Flutter / Dart', value: 90 },
      { name: 'Firebase', value: 88 },
      { name: 'JavaScript / Node.js', value: 75 },
      { name: 'REST API & integratsiyalar', value: 80 },
      { name: 'Git / CI-CD (Codemagic)', value: 78 },
    ],
    skillGroups: [
      { title: 'Dasturlash tillari & Freymvorklar', items: ['Dart', 'Flutter', 'JavaScript (Node.js)', 'HTML / CSS (WebView)'] },
      { title: 'Firebase', items: ['Firestore (database)', 'Authentication', 'Cloud Functions (Node.js)', 'Cloud Messaging (FCM / push)', 'Storage', 'Analytics'] },
      { title: 'Integratsiyalar / API', items: ['Algolia (qidiruv)', 'Vertex AI / Gemini (AI)', 'Resend (email)', 'Google Apps Script + Firestore REST API', 'REST API (HTTP)'] },
      { title: 'Autentifikatsiya', items: ['Phone OTP (SMS)', 'Google Sign-In', 'Apple Sign-In'] },
      { title: 'Asboblar & Workflow', items: ['Git / GitHub', 'Codemagic (CI/CD)', 'FlutterFlow', 'App Store / TestFlight'] },
      { title: 'Media', items: ['Video player', 'Image picker / cropper', 'WebView', 'Share'] },
      { title: 'No-code & Avtomatlashtirish', items: ['Wix / Wix Studio', 'Base44 (AI app builder)', 'Landing page', 'Telegram bot', 'n8n (avtomatlashtirish)', 'AI integratsiya'] },
    ],
    projects: {
      'campus-apply': {
        name: 'Campus Apply', category: 'Mobil ilova', status: "App Store'da jonli",
        description:
          "O'zbekistondan Turkiyaga universitetga hujjat topshirish platformasi. " +
          "Talabalar ilova orqali hujjatlarini yuklaydi, ariza beradi va jarayonni kuzatadi.",
        highlights: [
          'Phone OTP, Google & Apple Sign-In autentifikatsiya',
          'Firebase Firestore + Cloud Functions backend',
          'Push-bildirishnomalar (FCM)',
          'Algolia bilan tezkor qidiruv',
          'Hujjat yuklash va WebView integratsiyasi',
        ],
      },
      'campus-turkey': {
        name: 'Campus Turkey', category: 'Web sayt', status: 'Jonli',
        description:
          "Turkiyada o'qishni rejalashtirgan talabalar uchun ta'lim konsultatsiya platformasi. " +
          "Qabul, stipendiya, turar joy, viza va diplom tasdiqlash bo'yicha to'liq yordam.",
        highlights: ["Ko'p sahifali sayt: xizmatlar, universitetlar va boshqa bo'limlar", 'Talabalar uchun ariza/aloqa oqimi', 'Mobil-moslashuvchan dizayn'],
      },
      newmath: {
        name: 'NEWMATH.UZ', category: 'Landing page', status: 'Jonli',
        description:
          "Ta'lim brendi uchun Wix Studio'da qurilgan zamonaviy landing page. " +
          "Tezkor yuklanish va konversiyaga yo'naltirilgan tuzilma.",
        highlights: ['Wix Studio bilan zamonaviy dizayn', "Konversiyaga yo'naltirilgan tuzilish", "To'liq responsive"],
      },
    },
  },

  // ===================== ENGLISH =====================
  en: {
    role: 'Mobile App Developer',
    location: 'Uzbekistan',
    ui: {
      tabs: { about: 'About', resume: 'Resume', portfolio: 'Portfolio', contact: 'Contact' },
      contacts: 'Contacts', close: 'Close', showContacts: 'Show contacts',
      email: 'Email', phone: 'Phone', location: 'Location',
      aboutTitle: 'About me', servicesTitle: "What I'm doing",
      resumeTitle: 'Resume', experienceTitle: 'Experience', educationTitle: 'Education',
      skillsTitle: 'Core skills',
      portfolioTitle: 'Portfolio', technologiesTitle: 'Technologies',
      contactTitle: 'Get in touch',
      contactLead:
        'Have a project or partnership in mind? Fill out the form or write to me directly.',
      formName: 'Your name', formEmail: 'Your email', formMessage: 'Your message',
      formSubmit: 'Send message ✉️',
      mailSubject: (n) => `Portfolio message — ${n}`,
    },
    about: {
      intro: [
        "I'm a mobile app developer working with Flutter and Firebase. " +
          'I build apps that run live on the App Store for real users.',
        'Building fully functional products with OTP authentication, push notifications, ' +
          'AI integrations and REST APIs is my strength. I care about clean code and simple, ' +
          'user-friendly interfaces.',
      ],
    },
    services: [
      { icon: '📱', title: 'Mobile apps', text: 'Fast, beautiful and stable apps for iOS and Android with Flutter.' },
      { icon: '🔥', title: 'Backend (Firebase)', text: 'Building backends with Firestore, Cloud Functions, Authentication and FCM.' },
      { icon: '🤖', title: 'AI integration', text: 'Connecting Vertex AI / Gemini and Algolia search to your app.' },
      { icon: '🔌', title: 'API integration', text: 'Working with REST APIs, Resend (email) and third-party services.' },
      { icon: '🌐', title: 'Web & Landing', text: 'Websites and conversion-focused landing pages with Wix / Wix Studio.' },
      { icon: '⚙️', title: 'Bots & Automation', text: 'Automating processes with Telegram bots and n8n.' },
    ],
    experience: [
      {
        title: 'Campus Apply — Mobile App Developer',
        period: '',
        text:
          'I built a platform for applying to universities in Turkey from Uzbekistan ' +
          'end-to-end with Flutter and Firebase, and shipped it to the App Store.',
      },
    ],
    education: [],
    skillBars: [
      { name: 'Flutter / Dart', value: 90 },
      { name: 'Firebase', value: 88 },
      { name: 'JavaScript / Node.js', value: 75 },
      { name: 'REST API & integrations', value: 80 },
      { name: 'Git / CI-CD (Codemagic)', value: 78 },
    ],
    skillGroups: [
      { title: 'Languages & Frameworks', items: ['Dart', 'Flutter', 'JavaScript (Node.js)', 'HTML / CSS (WebView)'] },
      { title: 'Firebase', items: ['Firestore (database)', 'Authentication', 'Cloud Functions (Node.js)', 'Cloud Messaging (FCM / push)', 'Storage', 'Analytics'] },
      { title: 'Integrations / API', items: ['Algolia (search)', 'Vertex AI / Gemini (AI)', 'Resend (email)', 'Google Apps Script + Firestore REST API', 'REST API (HTTP)'] },
      { title: 'Authentication', items: ['Phone OTP (SMS)', 'Google Sign-In', 'Apple Sign-In'] },
      { title: 'Tools & Workflow', items: ['Git / GitHub', 'Codemagic (CI/CD)', 'FlutterFlow', 'App Store / TestFlight'] },
      { title: 'Media', items: ['Video player', 'Image picker / cropper', 'WebView', 'Share'] },
      { title: 'No-code & Automation', items: ['Wix / Wix Studio', 'Base44 (AI app builder)', 'Landing page', 'Telegram bot', 'n8n (automation)', 'AI integration'] },
    ],
    projects: {
      'campus-apply': {
        name: 'Campus Apply', category: 'Mobile app', status: 'Live on the App Store',
        description:
          'A platform for applying to universities in Turkey from Uzbekistan. ' +
          'Students upload their documents, submit applications and track the process in the app.',
        highlights: [
          'Phone OTP, Google & Apple Sign-In authentication',
          'Firebase Firestore + Cloud Functions backend',
          'Push notifications (FCM)',
          'Fast search with Algolia',
          'Document upload & WebView integration',
        ],
      },
      'campus-turkey': {
        name: 'Campus Turkey', category: 'Website', status: 'Live',
        description:
          'An education consulting platform for students planning to study in Turkey. ' +
          'Full support with admissions, scholarships, accommodation, visas and diploma recognition.',
        highlights: ['Multi-page website: services, universities and more', 'Application/contact flow for students', 'Mobile-responsive design'],
      },
      newmath: {
        name: 'NEWMATH.UZ', category: 'Landing page', status: 'Live',
        description:
          'A modern landing page built with Wix Studio for an education brand. ' +
          'Fast loading and a conversion-focused structure.',
        highlights: ['Modern design with Wix Studio', 'Conversion-focused structure', 'Fully responsive'],
      },
    },
  },

  // ===================== TÜRKÇE =====================
  tr: {
    role: 'Mobil Uygulama Geliştiricisi',
    location: 'Özbekistan',
    ui: {
      tabs: { about: 'Hakkımda', resume: 'Özgeçmiş', portfolio: 'Portföy', contact: 'İletişim' },
      contacts: 'İletişim', close: 'Kapat', showContacts: 'İletişim bilgilerini göster',
      email: 'E-posta', phone: 'Telefon', location: 'Konum',
      aboutTitle: 'Hakkımda', servicesTitle: 'Neler yapıyorum',
      resumeTitle: 'Özgeçmiş', experienceTitle: 'Deneyim', educationTitle: 'Eğitim',
      skillsTitle: 'Temel yetenekler',
      portfolioTitle: 'Portföy', technologiesTitle: 'Teknolojiler',
      contactTitle: 'İletişim',
      contactLead:
        'Bir proje veya iş birliği teklifiniz mi var? Formu doldurun ya da doğrudan yazın.',
      formName: 'Adınız', formEmail: 'E-posta adresiniz', formMessage: 'Mesajınız',
      formSubmit: 'Mesaj gönder ✉️',
      mailSubject: (n) => `Portföy mesajı — ${n}`,
    },
    about: {
      intro: [
        'Flutter ve Firebase ile çalışan bir mobil uygulama geliştiricisiyim. ' +
          "Gerçek kullanıcılar için App Store'da canlı çalışan uygulamalar geliştiriyorum.",
        'OTP kimlik doğrulama, anlık bildirimler, yapay zekâ entegrasyonları ve REST ' +
          "API'ler ile tam işlevsel ürünler oluşturmak güçlü yönüm. Temiz kod ve sade, " +
          'kullanıcı dostu arayüzlere önem veriyorum.',
      ],
    },
    services: [
      { icon: '📱', title: 'Mobil uygulamalar', text: 'Flutter ile iOS ve Android için hızlı, şık ve kararlı uygulamalar.' },
      { icon: '🔥', title: 'Backend (Firebase)', text: 'Firestore, Cloud Functions, Authentication ve FCM ile arka uç geliştirme.' },
      { icon: '🤖', title: 'Yapay zekâ entegrasyonu', text: 'Vertex AI / Gemini ve Algolia aramasını uygulamaya bağlama.' },
      { icon: '🔌', title: 'API entegrasyonu', text: 'REST API, Resend (e-posta) ve üçüncü taraf servislerle çalışma.' },
      { icon: '🌐', title: 'Web & Açılış sayfası', text: 'Wix / Wix Studio ile web siteleri ve dönüşüm odaklı açılış sayfaları.' },
      { icon: '⚙️', title: 'Bot & Otomasyon', text: 'Telegram botları ve n8n ile süreç otomasyonu.' },
    ],
    experience: [
      {
        title: 'Campus Apply — Mobil Uygulama Geliştiricisi',
        period: '',
        text:
          "Özbekistan'dan Türkiye'deki üniversitelere başvuru platformunu baştan sona " +
          "Flutter ve Firebase ile geliştirdim ve App Store'da yayınladım.",
      },
    ],
    education: [],
    skillBars: [
      { name: 'Flutter / Dart', value: 90 },
      { name: 'Firebase', value: 88 },
      { name: 'JavaScript / Node.js', value: 75 },
      { name: 'REST API & entegrasyonlar', value: 80 },
      { name: 'Git / CI-CD (Codemagic)', value: 78 },
    ],
    skillGroups: [
      { title: 'Diller & Çerçeveler', items: ['Dart', 'Flutter', 'JavaScript (Node.js)', 'HTML / CSS (WebView)'] },
      { title: 'Firebase', items: ['Firestore (veritabanı)', 'Authentication', 'Cloud Functions (Node.js)', 'Cloud Messaging (FCM / push)', 'Storage', 'Analytics'] },
      { title: 'Entegrasyonlar / API', items: ['Algolia (arama)', 'Vertex AI / Gemini (AI)', 'Resend (e-posta)', 'Google Apps Script + Firestore REST API', 'REST API (HTTP)'] },
      { title: 'Kimlik doğrulama', items: ['Phone OTP (SMS)', 'Google Sign-In', 'Apple Sign-In'] },
      { title: 'Araçlar & İş akışı', items: ['Git / GitHub', 'Codemagic (CI/CD)', 'FlutterFlow', 'App Store / TestFlight'] },
      { title: 'Medya', items: ['Video player', 'Image picker / cropper', 'WebView', 'Share'] },
      { title: 'No-code & Otomasyon', items: ['Wix / Wix Studio', 'Base44 (AI app builder)', 'Açılış sayfası', 'Telegram bot', 'n8n (otomasyon)', 'Yapay zekâ entegrasyonu'] },
    ],
    projects: {
      'campus-apply': {
        name: 'Campus Apply', category: 'Mobil uygulama', status: "App Store'da yayında",
        description:
          "Özbekistan'dan Türkiye'deki üniversitelere başvuru platformu. " +
          'Öğrenciler belgelerini uygulama üzerinden yükler, başvuru yapar ve süreci takip eder.',
        highlights: [
          'Telefon OTP, Google ve Apple ile giriş kimlik doğrulama',
          'Firebase Firestore + Cloud Functions arka uç',
          'Anlık bildirimler (FCM)',
          'Algolia ile hızlı arama',
          'Belge yükleme ve WebView entegrasyonu',
        ],
      },
      'campus-turkey': {
        name: 'Campus Turkey', category: 'Web sitesi', status: 'Yayında',
        description:
          "Türkiye'de okumayı planlayan öğrenciler için eğitim danışmanlık platformu. " +
          'Kabul, burs, konaklama, vize ve diploma denkliği konularında tam destek.',
        highlights: ['Çok sayfalı site: hizmetler, üniversiteler ve daha fazlası', 'Öğrenciler için başvuru/iletişim akışı', 'Mobil uyumlu tasarım'],
      },
      newmath: {
        name: 'NEWMATH.UZ', category: 'Açılış sayfası', status: 'Yayında',
        description:
          'Bir eğitim markası için Wix Studio ile oluşturulmuş modern açılış sayfası. ' +
          'Hızlı yükleme ve dönüşüm odaklı yapı.',
        highlights: ['Wix Studio ile modern tasarım', 'Dönüşüm odaklı yapı', 'Tam responsive'],
      },
    },
  },

  // ===================== РУССКИЙ =====================
  ru: {
    role: 'Разработчик мобильных приложений',
    location: 'Узбекистан',
    ui: {
      tabs: { about: 'Обо мне', resume: 'Резюме', portfolio: 'Портфолио', contact: 'Контакты' },
      contacts: 'Контакты', close: 'Закрыть', showContacts: 'Показать контакты',
      email: 'Email', phone: 'Телефон', location: 'Адрес',
      aboutTitle: 'Обо мне', servicesTitle: 'Чем я занимаюсь',
      resumeTitle: 'Резюме', experienceTitle: 'Опыт', educationTitle: 'Образование',
      skillsTitle: 'Ключевые навыки',
      portfolioTitle: 'Портфолио', technologiesTitle: 'Технологии',
      contactTitle: 'Связаться',
      contactLead:
        'Есть проект или предложение о сотрудничестве? Заполните форму или напишите мне напрямую.',
      formName: 'Ваше имя', formEmail: 'Ваш email', formMessage: 'Ваше сообщение',
      formSubmit: 'Отправить сообщение ✉️',
      mailSubject: (n) => `Сообщение с портфолио — ${n}`,
    },
    about: {
      intro: [
        'Я разработчик мобильных приложений, работаю с Flutter и Firebase. ' +
          'Создаю приложения, которые работают вживую в App Store для реальных пользователей.',
        'Создание полнофункциональных продуктов с OTP-аутентификацией, push-уведомлениями, ' +
          'интеграциями ИИ и REST API — моя сильная сторона. Уделяю внимание чистому коду ' +
          'и простым, удобным интерфейсам.',
      ],
    },
    services: [
      { icon: '📱', title: 'Мобильные приложения', text: 'Быстрые, красивые и стабильные приложения для iOS и Android на Flutter.' },
      { icon: '🔥', title: 'Бэкенд (Firebase)', text: 'Создание бэкенда на Firestore, Cloud Functions, Authentication и FCM.' },
      { icon: '🤖', title: 'Интеграция ИИ', text: 'Подключение Vertex AI / Gemini и поиска Algolia к приложению.' },
      { icon: '🔌', title: 'Интеграция API', text: 'Работа с REST API, Resend (email) и сторонними сервисами.' },
      { icon: '🌐', title: 'Веб и лендинги', text: 'Сайты и лендинги с фокусом на конверсию на Wix / Wix Studio.' },
      { icon: '⚙️', title: 'Боты и автоматизация', text: 'Автоматизация процессов с помощью Telegram-ботов и n8n.' },
    ],
    experience: [
      {
        title: 'Campus Apply — Разработчик мобильных приложений',
        period: '',
        text:
          'Я с нуля разработал платформу для подачи документов в университеты Турции ' +
          'из Узбекистана на Flutter и Firebase и выпустил её в App Store.',
      },
    ],
    education: [],
    skillBars: [
      { name: 'Flutter / Dart', value: 90 },
      { name: 'Firebase', value: 88 },
      { name: 'JavaScript / Node.js', value: 75 },
      { name: 'REST API и интеграции', value: 80 },
      { name: 'Git / CI-CD (Codemagic)', value: 78 },
    ],
    skillGroups: [
      { title: 'Языки и фреймворки', items: ['Dart', 'Flutter', 'JavaScript (Node.js)', 'HTML / CSS (WebView)'] },
      { title: 'Firebase', items: ['Firestore (база данных)', 'Authentication', 'Cloud Functions (Node.js)', 'Cloud Messaging (FCM / push)', 'Storage', 'Analytics'] },
      { title: 'Интеграции / API', items: ['Algolia (поиск)', 'Vertex AI / Gemini (ИИ)', 'Resend (email)', 'Google Apps Script + Firestore REST API', 'REST API (HTTP)'] },
      { title: 'Аутентификация', items: ['Phone OTP (SMS)', 'Google Sign-In', 'Apple Sign-In'] },
      { title: 'Инструменты и рабочий процесс', items: ['Git / GitHub', 'Codemagic (CI/CD)', 'FlutterFlow', 'App Store / TestFlight'] },
      { title: 'Медиа', items: ['Video player', 'Image picker / cropper', 'WebView', 'Share'] },
      { title: 'No-code и автоматизация', items: ['Wix / Wix Studio', 'Base44 (AI app builder)', 'Лендинг', 'Telegram-бот', 'n8n (автоматизация)', 'Интеграция ИИ'] },
    ],
    projects: {
      'campus-apply': {
        name: 'Campus Apply', category: 'Мобильное приложение', status: 'Доступно в App Store',
        description:
          'Платформа для подачи документов в университеты Турции из Узбекистана. ' +
          'Студенты загружают документы, подают заявки и отслеживают процесс в приложении.',
        highlights: [
          'Аутентификация Phone OTP, Google и Apple Sign-In',
          'Бэкенд на Firebase Firestore + Cloud Functions',
          'Push-уведомления (FCM)',
          'Быстрый поиск через Algolia',
          'Загрузка документов и интеграция WebView',
        ],
      },
      'campus-turkey': {
        name: 'Campus Turkey', category: 'Веб-сайт', status: 'В сети',
        description:
          'Платформа образовательного консалтинга для студентов, планирующих учёбу в Турции. ' +
          'Полная поддержка по поступлению, стипендиям, проживанию, визам и признанию дипломов.',
        highlights: ['Многостраничный сайт: услуги, университеты и другие разделы', 'Поток заявок/контактов для студентов', 'Адаптивный мобильный дизайн'],
      },
      newmath: {
        name: 'NEWMATH.UZ', category: 'Лендинг', status: 'В сети',
        description:
          'Современный лендинг, созданный на Wix Studio для образовательного бренда. ' +
          'Быстрая загрузка и структура, ориентированная на конверсию.',
        highlights: ['Современный дизайн на Wix Studio', 'Структура, ориентированная на конверсию', 'Полностью адаптивный'],
      },
    },
  },
}

// ------------------------------------------------------------
//  SELEKTOR — tanlangan til uchun to'liq kontentni yig'ib beradi
// ------------------------------------------------------------
export function getContent(lang) {
  const t = i18n[lang] || i18n[DEFAULT_LANG]
  const projects = projectsMeta.map((meta) => ({ ...meta, ...t.projects[meta.id] }))
  return {
    profile: { ...profile, role: t.role, location: t.location },
    contact,
    ui: t.ui,
    about: t.about,
    services: t.services,
    experience: t.experience,
    education: t.education,
    skillBars: t.skillBars,
    skillGroups: t.skillGroups,
    projects,
  }
}
