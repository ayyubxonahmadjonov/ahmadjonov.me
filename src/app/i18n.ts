export type Lang = 'en' | 'ru' | 'uz';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
];

type ProjectText = { category: string; description: string };
type CardText = { title: string; desc: string };
type JobText = { title: string; period: string; place: string; bullets: string[] };
type EduText = { name: string; sub: string; period: string; extra?: string };

export interface Translation {
  nav: { about: string; resume: string; portfolio: string; travel: string; contact: string };
  role: string;
  available: string;
  atCompany: string;
  info: { email: string; location: string };
  locationValue: string;
  copy: string;
  about: { title: string; intro: string };
  founder: { section: string; badge: string; desc: string; points: string[]; website: string };
  travel: {
    title: string; teaserTitle: string; text: string; placesTitle: string; galleryTitle: string; seeAll: string; follow: string;
    record: string;
    kinds: { peak: string; waterfall: string; lake: string; forest: string; gorge: string; hike: string };
  };
  stats: { years: string; apps: string; downloads: string; projects: string };
  doing: { title: string; cards: CardText[] };
  techStackTitle: string;
  skillsTitle: string;
  skillCategories: string[];
  resume: { downloadCv: string; workExp: string; education: string; skillsTitle: string; jobs: JobText[]; edu: EduText[] };
  portfolio: { title: string; subtitle: (n: number) => string; details: string };
  projects: ProjectText[];
  contact: { openToWork: string; title: string; subtitle: string; locationLabel: string };
  modal: { builtWith: string; visit: string; internal: string };
}

export const translations: Record<Lang, Translation> = {
  en: {
    nav: { about: 'About', resume: 'Resume', portfolio: 'Portfolio', travel: 'Travel', contact: 'Contact' },
    role: 'Founder · Flutter Developer',
    available: 'Available',
    atCompany: '@ CarInfo Pro · Invan Soft',
    info: { email: 'EMAIL', location: 'LOCATION' },
    locationValue: 'Fergana, Uzbekistan',
    copy: 'Copy',
    about: {
      title: 'About Me',
      intro: "I'm the founder of CarInfo Pro — a QR-based contact system for car owners in Uzbekistan — and a Flutter developer at Invan Soft, where I build retail and fintech products used every day: a POS system on 100+ terminals in 20+ stores and a loyalty app with 40,000+ downloads. I ship one codebase to Android, iOS and Windows with Clean Architecture and BLoC, and 10+ of my apps are live on Google Play and the App Store. Outside of work you'll find me in the mountains — hiking, chasing peaks and filming every trip.",
    },
    founder: {
      section: 'My Startup',
      badge: 'Founder',
      desc: "CarInfo Pro lets anyone reach a car's owner without swapping phone numbers. The owner puts a QR sticker on the car; whoever scans it can call, write on Telegram or chat in real time — the number stays private. I run the product end to end: the Flutter app for Android and iOS, the Django backend with real-time chat and push notifications, and the web page that opens on scan.",
      points: ['QR sticker → private contact with the owner', 'Real-time chat & push notifications', 'Anti-radar speed-camera alerts & fines check', 'Stickers sold on Uzum Market'],
      website: 'Website',
    },
    travel: {
      title: 'Mountains & Travel',
      teaserTitle: 'Beyond Code',
      text: "Hiking is how I recharge. Early starts, snowy trails, waterfalls and the silence at the top — I love exploring the mountains of Uzbekistan, and I film every trip to share it on Instagram.",
      placesTitle: "Places I've hiked",
      galleryTitle: 'From the trail',
      seeAll: 'See all photos',
      follow: 'Follow my trips',
      record: 'Personal record',
      kinds: { peak: 'Peak', waterfall: 'Waterfall', lake: 'Lake', forest: 'Forest', gorge: 'Gorge', hike: 'Hike' },
    },
    stats: { years: 'Years Exp.', apps: 'Apps Published', downloads: 'Downloads', projects: 'Projects' },
    doing: {
      title: "What I'm Doing",
      cards: [
        { title: 'Mobile & Desktop Apps', desc: 'One Flutter codebase shipped to Android, iOS and Windows desktop, with responsive and tablet-optimized layouts.' },
        { title: 'Payments & Fiscal', desc: 'Payme, Click and Uzum payment gateways, the tasnif.soliq.uz tax API and OFD fiscal receipts with correct VAT.' },
        { title: 'Clean Architecture', desc: 'Clean Architecture with BLoC/Cubit, repository pattern, Hive/SQLite local storage and real-time WebSocket updates.' },
        { title: 'CI/CD & Releases', desc: 'GitHub Actions pipelines for Windows builds, Inno Setup installers, Google Play Console and App Store Connect releases.' },
      ],
    },
    techStackTitle: 'Tech Stack',
    skillsTitle: 'My Skills',
    skillCategories: ['Mobile Development', 'State Management', 'Architecture', 'Backend & APIs', 'Integrations', 'Databases', 'DevOps & Tools', 'UI/UX', 'Languages'],
    resume: {
      downloadCv: 'Download CV',
      workExp: 'Work Experience',
      education: 'Education',
      skillsTitle: 'Skills',
      jobs: [
        {
          title: 'Flutter Developer',
          period: 'Jun 2025 – Present',
          place: 'Invan Soft · Mobile & desktop products for retail business',
          bullets: [
            'Invan POS — POS system in daily use on 100+ cash terminals across 20+ retail stores',
            'Integrated Payme, Click and Uzum payments and the tasnif.soliq.uz tax API; implemented OFD fiscal receipt reporting with correct VAT calculation',
            'Shipped the POS to Android, iOS and Windows desktop from a single Flutter codebase; packaged the desktop build as an Inno Setup installer',
            'Built a GitHub Actions CI/CD pipeline that produces Windows release builds automatically and publishes versioned releases',
            'Invan Mobile — sales tracking, revenue analytics, product and order management, invoices, write-offs and supplier management',
            'Tiin Loyalty — cashback and loyalty-card app for supermarket chains; 40,000+ downloads',
            'Redesigned the POS analytics dashboard for mobile and tablet (Figma → Flutter)',
            'Introduced a Git workflow for the team — main/develop/feature branching, Conventional Commits and release tagging',
          ],
        },
      ],
      edu: [
        { name: 'Vocational School No.1, Fergana', sub: 'IT Specialization', period: '2024 – 2026', extra: '2nd year student' },
        { name: 'Everest Language Learning Center', sub: 'English / IELTS preparation', period: '2023 – 2024', extra: 'IELTS 6.0 (B2)' },
      ],
    },
    portfolio: {
      title: 'Portfolio',
      subtitle: (n) => `${n} apps — published on Google Play & App Store`,
      details: 'View details',
    },
    projects: [
      { category: 'Retail / POS', description: 'A store-automation system (POS) for retail shops & supermarkets — it runs the whole checkout counter: scanning products, taking cash & Payme/Click/Uzum payments, printing fiscal receipts, and managing discounts, returns and sales reports. A Windows desktop app (Flutter) with real-time sync, live on 100+ terminals.' },
      { category: 'Loyalty / E-commerce', description: 'A cashback, loyalty and e-commerce app for supermarkets — customers collect cashback, keep their loyalty cards in one place, and shop online through the in-app store. Users can place online orders for delivery; the e-commerce section is integrated via a WebView. 40,000+ downloads across Google Play and the App Store.' },
      { category: 'Business / Management', description: 'A business-management app for shop owners. Its dashboard shows total sales, how much is owed on credit and net profit at a glance, along with your top-selling products. Manage several stores at once — each store’s data stays separate — browse and edit every product in your database, and place purchase orders with your suppliers.' },
      { category: 'Lifestyle / Islamic', description: 'A complete Islamic companion app. Accurate prayer times, a Qibla-direction compass and Azan alerts based on your location, plus a collection of duas and hadiths, a digital tasbih counter, and a nearest-mosques finder. Its prayer challenge lets you take on a 30-day tracker — mark each prayer you complete and watch your completion percentage grow.' },
      { category: 'Marketplace', description: 'Construction-materials marketplace — browse products, prices and suppliers of building materials in one app.' },
      { category: 'Auto / Utility', description: 'An all-in-one app for drivers in Uzbekistan. Scan a car’s QR sticker to reach the owner without sharing a phone number, check your traffic fines, and use the built-in anti-radar — it warns you about speed cameras and, if you go over the limit, shows exactly how much you’d be fined (in UZS) and how many penalty points you’d get.' },
      { category: 'Education', description: 'A smart Uzbek–English dictionary with fast offline search and a clean, distraction-free interface.' },
      { category: 'Game', description: 'A modern twist on Tic Tac Toe with an infinite board, local multiplayer and an AI opponent.' },
      { category: 'Education', description: 'Learn English vocabulary efficiently with a spaced-repetition system that shows words right before you forget them.' },
    ],
    contact: {
      openToWork: 'Open to work',
      title: "Let's Work Together",
      subtitle: "Have a project in mind? I'd love to hear about it. Reach out via any channel below.",
      locationLabel: 'LOCATION',
    },
    modal: { builtWith: 'Built with', visit: 'Visit website', internal: 'Internal Product' },
  },

  ru: {
    nav: { about: 'Обо мне', resume: 'Резюме', portfolio: 'Портфолио', travel: 'Путешествия', contact: 'Контакты' },
    role: 'Основатель · Flutter-разработчик',
    available: 'Доступен',
    atCompany: '@ CarInfo Pro · Invan Soft',
    info: { email: 'ПОЧТА', location: 'ЛОКАЦИЯ' },
    locationValue: 'Фергана, Узбекистан',
    copy: 'Копировать',
    about: {
      title: 'Обо мне',
      intro: 'Я основатель CarInfo Pro — системы QR-контактов для автовладельцев Узбекистана — и Flutter-разработчик в Invan Soft, где создаю retail- и финтех-продукты, которыми пользуются каждый день: POS-система на 100+ терминалах в 20+ магазинах и приложение лояльности с 40 000+ загрузок. Одна кодовая база на Android, iOS и Windows, Clean Architecture и BLoC; 10+ моих приложений опубликованы в Google Play и App Store. Вне работы я в горах — хожу в походы, покоряю вершины и снимаю каждую поездку.',
    },
    founder: {
      section: 'Мой стартап',
      badge: 'Основатель',
      desc: 'CarInfo Pro позволяет связаться с владельцем автомобиля без обмена номерами. Владелец клеит QR-наклейку на авто; любой, кто её отсканирует, может позвонить, написать в Telegram или в чат в реальном времени — номер остаётся скрытым. Я веду продукт целиком: Flutter-приложение для Android и iOS, бэкенд на Django с чатом и push-уведомлениями и веб-страницу, которая открывается при сканировании.',
      points: ['QR-наклейка → приватная связь с владельцем', 'Чат в реальном времени и push-уведомления', 'Антирадар и проверка штрафов', 'Наклейки продаются на Uzum Market'],
      website: 'Сайт',
    },
    travel: {
      title: 'Горы и путешествия',
      teaserTitle: 'Вне кода',
      text: 'Походы — мой способ перезагрузиться. Ранние подъёмы, снежные тропы, водопады и тишина на вершине — я люблю открывать горы Узбекистана и снимаю каждую поездку, чтобы поделиться ею в Instagram.',
      placesTitle: 'Где я был',
      galleryTitle: 'С тропы',
      seeAll: 'Все фото',
      follow: 'Мои походы в Instagram',
      record: 'Личный рекорд',
      kinds: { peak: 'Вершина', waterfall: 'Водопад', lake: 'Озеро', forest: 'Лес', gorge: 'Ущелье', hike: 'Поход' },
    },
    stats: { years: 'Лет опыта', apps: 'Приложений', downloads: 'Загрузок', projects: 'Проектов' },
    doing: {
      title: 'Чем я занимаюсь',
      cards: [
        { title: 'Мобильные и десктоп приложения', desc: 'Одна кодовая база Flutter для Android, iOS и Windows desktop, адаптивные и планшетные макеты.' },
        { title: 'Платежи и фискализация', desc: 'Платёжные шлюзы Payme, Click и Uzum, налоговый API tasnif.soliq.uz и фискальные чеки OFD с корректным НДС.' },
        { title: 'Чистая архитектура', desc: 'Clean Architecture с BLoC/Cubit, паттерн репозитория, локальное хранение Hive/SQLite и обновления в реальном времени по WebSocket.' },
        { title: 'CI/CD и релизы', desc: 'Пайплайны GitHub Actions для Windows-сборок, установщики Inno Setup, релизы в Google Play Console и App Store Connect.' },
      ],
    },
    techStackTitle: 'Технологии',
    skillsTitle: 'Навыки',
    skillCategories: ['Мобильная разработка', 'Управление состоянием', 'Архитектура', 'Бэкенд и API', 'Интеграции', 'Базы данных', 'DevOps и инструменты', 'UI/UX', 'Языки'],
    resume: {
      downloadCv: 'Скачать резюме',
      workExp: 'Опыт работы',
      education: 'Образование',
      skillsTitle: 'Навыки',
      jobs: [
        {
          title: 'Flutter-разработчик',
          period: 'Июнь 2025 – наст. время',
          place: 'Invan Soft · Мобильные и десктоп продукты для розницы',
          bullets: [
            'Invan POS — POS-система, ежедневно работающая на 100+ кассовых терминалах в 20+ магазинах',
            'Интегрировал платежи Payme, Click и Uzum и налоговый API tasnif.soliq.uz; реализовал фискальные чеки OFD с корректным расчётом НДС',
            'Выпустил POS на Android, iOS и Windows desktop из одной кодовой базы Flutter; десктоп-сборку упаковал в установщик Inno Setup',
            'Построил CI/CD на GitHub Actions: автоматические Windows-сборки и публикация версионированных релизов',
            'Invan Mobile — продажи, аналитика выручки, товары и заказы, накладные, списания и поставщики',
            'Tiin Loyalty — приложение кэшбэка и карт лояльности для сетей супермаркетов; 40 000+ загрузок',
            'Переработал аналитический дашборд POS для мобильных и планшетов (Figma → Flutter)',
            'Внедрил в команде Git-процесс — ветки main/develop/feature, Conventional Commits и теги релизов',
          ],
        },
      ],
      edu: [
        { name: 'Профессиональная школа №1, Фергана', sub: 'IT-направление', period: '2024 – 2026', extra: 'Студент 2 курса' },
        { name: 'Учебный центр Everest', sub: 'Английский / подготовка к IELTS', period: '2023 – 2024', extra: 'IELTS 6.0 (B2)' },
      ],
    },
    portfolio: {
      title: 'Портфолио',
      subtitle: (n) => `${n} приложений — опубликованы в Google Play и App Store`,
      details: 'Подробнее',
    },
    projects: [
      { category: 'Ритейл / POS', description: 'Система автоматизации магазинов (POS) для розницы и супермаркетов — управляет всей кассовой зоной: сканирование товаров, приём наличных и оплат Payme/Click/Uzum, печать фискальных чеков, скидки, возвраты и отчёты о продажах. Десктоп-приложение для Windows (Flutter) с синхронизацией в реальном времени, работает на 100+ терминалах.' },
      { category: 'Лояльность / E-commerce', description: 'Приложение кэшбэка, лояльности и электронной коммерции для супермаркетов — клиенты копят кэшбэк, хранят карты лояльности в одном месте и делают покупки онлайн во встроенном магазине. Можно оформлять онлайн-заказы с доставкой; раздел e-commerce интегрирован через WebView. 40 000+ загрузок в Google Play и App Store.' },
      { category: 'Бизнес / Управление', description: 'Приложение для управления бизнесом для владельцев магазинов. Дашборд с одного взгляда показывает общие продажи, сумму задолженности в кредит и чистую прибыль, а также самые продаваемые товары. Управляйте сразу несколькими магазинами — данные каждого хранятся отдельно, — просматривайте и редактируйте все товары в базе и оформляйте заказы поставщикам.' },
      { category: 'Образ жизни / Ислам', description: 'Полноценное исламское приложение-компаньон. Точное время намаза, компас направления Киблы и уведомления азана по геолокации, а также сборник дуа и хадисов, цифровой счётчик тасбих и поиск ближайших мечетей. Функция намаз-челленджа предлагает 30-дневный трекер — отмечайте каждый совершённый намаз и следите за ростом процента выполнения.' },
      { category: 'Маркетплейс', description: 'Маркетплейс стройматериалов — товары, цены и поставщики строительных материалов в одном приложении.' },
      { category: 'Авто / Утилита', description: 'Многофункциональное приложение для водителей Узбекистана. Отсканируйте QR-наклейку авто, чтобы связаться с владельцем без обмена номером телефона, проверяйте свои штрафы и пользуйтесь встроенным антирадаром — он предупреждает о камерах скорости и, если вы превышаете лимит, показывает, на какую сумму (в сумах) будет штраф и сколько штрафных баллов вы получите.' },
      { category: 'Образование', description: 'Умный узбекско-английский словарь с быстрым офлайн-поиском и чистым интерфейсом без отвлекающих элементов.' },
      { category: 'Игра', description: 'Современная версия крестиков-ноликов с бесконечным полем, локальным мультиплеером и ИИ-соперником.' },
      { category: 'Образование', description: 'Учите английские слова эффективно с системой интервального повторения, которая показывает слова прямо перед тем, как вы их забудете.' },
    ],
    contact: {
      openToWork: 'Открыт к работе',
      title: 'Давайте работать вместе',
      subtitle: 'Есть проект на примете? Буду рад услышать о нём. Свяжитесь любым удобным способом ниже.',
      locationLabel: 'ЛОКАЦИЯ',
    },
    modal: { builtWith: 'Технологии', visit: 'Открыть сайт', internal: 'Внутренний продукт' },
  },

  uz: {
    nav: { about: 'Men haqimda', resume: 'Rezyume', portfolio: 'Portfolio', travel: 'Sayohat', contact: 'Aloqa' },
    role: 'Asoschi · Flutter dasturchi',
    available: 'Bandmasman',
    atCompany: '@ CarInfo Pro · Invan Soft',
    info: { email: 'EMAIL', location: 'MANZIL' },
    locationValue: "Farg'ona, O'zbekiston",
    copy: 'Nusxalash',
    about: {
      title: 'Men haqimda',
      intro: "Men CarInfo Pro asoschisiman — O'zbekistondagi avtomobil egalari uchun QR orqali aloqa tizimi. Shu bilan birga Invan Soft'da Flutter dasturchiman: har kuni ishlatiladigan riteyl va fintex mahsulotlar yarataman — 20+ do'konda 100+ terminalda ishlaydigan POS tizimi va 40 000+ marta yuklab olingan sodiqlik ilovasi. Bitta kod bazasidan Android, iOS va Windows'ga chiqaraman (Clean Architecture, BLoC); Google Play va App Store'da 10+ ilovam bor. Ishdan tashqari vaqtimni tog'larda o'tkazaman — piyoda sayohat, cho'qqilar va har bir safarni videoga olish.",
    },
    founder: {
      section: 'Mening startapim',
      badge: 'Asoschi',
      desc: "CarInfo Pro telefon raqam almashmasdan mashina egasi bilan bog'lanish imkonini beradi. Ega mashinasiga QR stiker yopishtiradi; uni skanerlagan har kim qo'ng'iroq qilishi, Telegram'da yozishi yoki real vaqtdagi chatda gaplashishi mumkin — raqam yashirin qoladi. Mahsulotni boshidan oxirigacha o'zim olib boraman: Android va iOS uchun Flutter ilova, real vaqtdagi chat va push-bildirishnomali Django backend hamda skanerlanganda ochiladigan veb-sahifa.",
      points: ['QR stiker → ega bilan maxfiy aloqa', 'Real vaqtdagi chat va push-bildirishnomalar', 'Antiradar va jarimalarni tekshirish', "Stikerlar Uzum Market'da sotiladi"],
      website: 'Sayt',
    },
    travel: {
      title: "Tog'lar va sayohat",
      teaserTitle: 'Koddan tashqari',
      text: "Piyoda sayohat — mening dam olish usulim. Erta tong, qorli so'qmoqlar, sharsharalar va cho'qqidagi sukunat — O'zbekiston tog'larini kashf qilishni yaxshi ko'raman va har bir safarni videoga olib, Instagram'da ulashaman.",
      placesTitle: 'Borgan joylarim',
      galleryTitle: 'Safarlardan lavhalar',
      seeAll: 'Barcha rasmlar',
      follow: 'Safarlarimni kuzating',
      record: 'Shaxsiy rekord',
      kinds: { peak: "Cho'qqi", waterfall: 'Sharshara', lake: "Ko'l", forest: "O'rmon", gorge: 'Dara', hike: 'Piyoda yurish' },
    },
    stats: { years: 'Yil tajriba', apps: 'Ilovalar', downloads: 'Yuklab olishlar', projects: 'Loyihalar' },
    doing: {
      title: 'Nima bilan shug‘ullanaman',
      cards: [
        { title: 'Mobil va desktop ilovalar', desc: "Bitta Flutter kod bazasidan Android, iOS va Windows desktop'ga chiqarish, adaptiv va planshetga moslashgan dizayn." },
        { title: "To'lov va fiskal integratsiya", desc: "Payme, Click va Uzum to'lov shlyuzlari, tasnif.soliq.uz soliq API'si va QQS to'g'ri hisoblanadigan OFD fiskal cheklari." },
        { title: 'Clean Architecture', desc: "BLoC/Cubit bilan Clean Architecture, repository pattern, Hive/SQLite lokal saqlash va WebSocket orqali real vaqtdagi yangilanishlar." },
        { title: 'CI/CD va relizlar', desc: "Windows build'lari uchun GitHub Actions pipeline, Inno Setup o'rnatuvchisi, Google Play Console va App Store Connect relizlari." },
      ],
    },
    techStackTitle: 'Texnologiyalar',
    skillsTitle: 'Ko‘nikmalar',
    skillCategories: ['Mobil dasturlash', 'State Management', 'Arxitektura', 'Backend va API', 'Integratsiyalar', "Ma'lumotlar bazasi", 'DevOps va vositalar', 'UI/UX', 'Tillar'],
    resume: {
      downloadCv: 'CV yuklab olish',
      workExp: 'Ish tajribasi',
      education: "Ta'lim",
      skillsTitle: 'Ko‘nikmalar',
      jobs: [
        {
          title: 'Flutter Dasturchi',
          period: '2025 Iyun – Hozirgacha',
          place: "Invan Soft · Riteyl uchun mobil va desktop mahsulotlar",
          bullets: [
            "Invan POS — 20+ do'konda 100+ kassa terminalida har kuni ishlaydigan POS tizimi",
            "Payme, Click va Uzum to'lovlarini hamda tasnif.soliq.uz soliq API'sini integratsiya qildim; QQS to'g'ri hisoblanadigan OFD fiskal cheklarini joriy qildim",
            "POS'ni bitta Flutter kod bazasidan Android, iOS va Windows desktop'ga chiqardim; desktop build Inno Setup o'rnatuvchisi sifatida paketlandi",
            "GitHub Actions'da CI/CD qurdim — Windows reliz build'lari avtomatik yig'iladi va versiyalanib chiqariladi",
            "Invan Mobile — savdo, daromad tahlili, mahsulot va buyurtmalarni boshqarish, hisob-fakturalar, hisobdan chiqarish va ta'minotchilar",
            "Tiin Loyalty — supermarket tarmoqlari uchun cashback va sodiqlik kartasi ilovasi; 40 000+ yuklab olish",
            "POS analitika dashboardini mobil va planshet uchun qayta dizayn qildim (Figma → Flutter)",
            "Jamoada Git jarayonini yo'lga qo'ydim — main/develop/feature branchlar, Conventional Commits va reliz teglari",
          ],
        },
      ],
      edu: [
        { name: "1-son kasb-hunar maktabi, Farg'ona", sub: 'IT yo‘nalishi', period: '2024 – 2026', extra: '2-kurs talabasi' },
        { name: "Everest til o'rganish markazi", sub: "Ingliz tili / IELTS tayyorgarligi", period: '2023 – 2024', extra: 'IELTS 6.0 (B2)' },
      ],
    },
    portfolio: {
      title: 'Portfolio',
      subtitle: (n) => `${n} ta ilova — Google Play va App Store'da chop etilgan`,
      details: 'Batafsil',
    },
    projects: [
      { category: 'Savdo / POS', description: "Do'kon va supermarketlar uchun avtomatlashtirish (POS) tizimi — butun kassa jarayonini boshqaradi: mahsulot skanerlash, naqd va Payme/Click/Uzum to'lovlari, fiskal chek chop etish, chegirmalar, qaytarishlar va savdo hisobotlari. Windows desktop ilovasi (Flutter), real vaqtda sinxronizatsiya bilan, 100+ terminalda ishlaydi." },
      { category: 'Loyalty / E-commerce', description: "Supermarketlar uchun cashback, sodiqlik va e-commerce ilovasi — mijozlar cashback yig'adi, sodiqlik kartalarini bir joyda saqlaydi va ilova ichidagi do'kondan onlayn xarid qiladi. Foydalanuvchilar yetkazib berish uchun onlayn zakaz berishlari mumkin; e-commerce qismi WebView orqali ulangan. Google Play va App Store'da 40 000+ yuklab olish." },
      { category: 'Biznes / Boshqaruv', description: "Do'kon egalari uchun biznes boshqaruv ilovasi. Dashboard bir qarashda umumiy savdo, qarzga berilgan summa va sof foydani, shuningdek eng ko'p sotilgan mahsulotlarni ko'rsatadi. Bir nechta do'konni bir vaqtda boshqaring — har birining ma'lumotlari alohida turadi — bazangizdagi barcha mahsulotlarni ko'ring va tahrirlang hamda ta'minotchilarga zakaz bering." },
      { category: 'Turmush / Islomiy', description: "To'liq islomiy hamroh ilova. Joylashuvingizga qarab aniq namoz vaqtlari, Qibla yo'nalishi kompasi va azon eslatmalari, shuningdek duo va hadislar to'plami, raqamli tasbeh sanagichi va eng yaqin masjidlarni topish. Namoz challenji orqali 30 kunlik trekerni boshlaysiz — o'qigan har bir namozingizni belgilab borasiz va bajarilish foizi oshib borishini kuzatasiz." },
      { category: 'Marketplace', description: "Qurilish materiallari bozori — bitta ilovada qurilish materiallari mahsulotlari, narxlari va yetkazib beruvchilari." },
      { category: 'Auto / Utility', description: "O'zbekiston haydovchilari uchun ko'p vazifali ilova. Mashinaning QR stikerini skanerlab, telefon raqamini ulashmasdan egasi bilan bog'laning, jarimalaringizni ko'ring va o'rnatilgan antiradardan foydalaning — u tezlik kameralari haqida ogohlantiradi va agar tezlikni oshirsangiz, qancha (so'mda) jarima to'lashingiz va nechta jarima ball olishingizni aniq ko'rsatadi." },
      { category: "Ta'lim", description: "Tez oflayn qidiruvli va toza, chalg'itmaydigan interfeysli aqlli o'zbekcha-inglizcha lug'at." },
      { category: 'O‘yin', description: "Cheksiz maydon, lokal multiplayer va AI raqib bilan Tic Tac Toe o'yinining zamonaviy ko'rinishi." },
      { category: "Ta'lim", description: "Ingliz tili so'zlarini samarali o'rganing — so'zlarni unutishingizdan oldin ko'rsatadigan interval takrorlash tizimi bilan." },
    ],
    contact: {
      openToWork: 'Ishga tayyor',
      title: 'Keling, birga ishlaymiz',
      subtitle: "Loyihangiz bormi? Uni eshitishdan mamnun bo'laman. Quyidagi istalgan kanal orqali bog'laning.",
      locationLabel: 'MANZIL',
    },
    modal: { builtWith: 'Texnologiyalar', visit: 'Saytga o‘tish', internal: 'Ichki mahsulot' },
  },
};
