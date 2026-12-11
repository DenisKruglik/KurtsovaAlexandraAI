import { sitePath } from "../../lib/site-path";

export type Lang = "en" | "ru";

export type Bilingual = { en: string; ru: string };

export type Work = {
  key: string;
  src: string;
  ratio: string;
  year: string;
  title: Bilingual;
  niche: Bilingual;
  kind?: "image" | "video";
  poster?: string;
  videoSrc?: string;
};

const W = sitePath("/assets/works");

export const selectedWork: Work[] = [
  {
    key: "paper-couture",
    src: `${W}/paper-couture.jpg`,
    ratio: "4 / 5",
    year: "2025",
    title: { en: "Paper Silhouette", ru: "Бумажный силуэт" },
    niche: { en: "Editorial campaign", ru: "Редакционная кампания" },
  },
  {
    key: "satin-motion",
    src: `${W}/satin-motion.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Black Satin", ru: "Чёрный атлас" },
    niche: { en: "Lookbook", ru: "Лукбук" },
  },
  {
    key: "pearl-skin",
    src: `${W}/pearl-skin.jpg`,
    ratio: "4 / 5",
    year: "2025",
    title: { en: "Pearl Skin", ru: "Жемчужная кожа" },
    niche: { en: "Beauty campaign", ru: "Бьюти-кампания" },
  },
  {
    key: "street-walk",
    src: `${W}/street-walk.jpg`,
    ratio: "4 / 5",
    year: "2025",
    title: { en: "Golden Hour City", ru: "Золотой час" },
    niche: { en: "Lifestyle series", ru: "Lifestyle-серия" },
  },
  {
    key: "armchair-card",
    src: `${W}/armchair-card.jpg`,
    ratio: "4 / 5",
    year: "2025",
    title: { en: "Boucle Armchair", ru: "Кресло букле" },
    niche: { en: "Marketplace set", ru: "Сет для маркетплейса" },
  },
  {
    key: "truck-branding",
    src: `${W}/truck-branding.jpg`,
    ratio: "7 / 10",
    year: "2025",
    title: { en: "VIA Rental Livery", ru: "Ливрея VIA Rental" },
    niche: { en: "Brand and wrap", ru: "Брендинг и оклейка" },
  },
  {
    key: "portfolio-site",
    src: sitePath("/assets/og.jpg"),
    ratio: "3 / 2",
    year: "2026",
    title: { en: "Portfolio Site", ru: "Сайт-портфолио" },
    niche: { en: "Vibe coding", ru: "Вайб-кодинг" },
  },
  {
    key: "secretary-bot",
    src: `${W}/secretary-bot.jpg`,
    ratio: "5 / 4",
    year: "2025",
    title: { en: "Secretary Bot", ru: "Бот-секретарь" },
    niche: { en: "Automation", ru: "Автоматизация" },
  },
  {
    key: "health-bot",
    src: `${W}/health-bot.jpg`,
    ratio: "5 / 4",
    year: "2025",
    title: { en: "Health Assistant Bot", ru: "Бот-ассистент" },
    niche: { en: "Automation", ru: "Автоматизация" },
  },
  {
    key: "avatar-video",
    src: `${W}/avatar-video.jpg`,
    ratio: "16 / 9",
    year: "2026",
    title: { en: "Avatar Explainers", ru: "Ролики с аватаром" },
    niche: { en: "AI avatars", ru: "AI-аватары" },
  },
];

// Cases that live on the all-cases page, grouped by direction.
export const moreWork: Work[] = [
  {
    key: "coin-gown",
    src: `${W}/coin-gown.jpg`,
    ratio: "3 / 4",
    year: "2024",
    title: { en: "Coin Gown", ru: "Платье из монет" },
    niche: { en: "Concept", ru: "Концепт" },
  },
  {
    key: "perfume-noir",
    src: `${W}/perfume-noir.jpg`,
    ratio: "3 / 2",
    year: "2026",
    title: { en: "Glass Study", ru: "Стекло" },
    niche: { en: "Packshot", ru: "Пакшот" },
  },
  {
    key: "atelier-banner",
    src: `${W}/atelier-banner.jpg`,
    ratio: "16 / 9",
    year: "2026",
    title: { en: "Atelier Banner", ru: "Баннер ателье" },
    niche: { en: "Campaign banner", ru: "Рекламный баннер" },
  },
  {
    key: "gamma-deck",
    src: `${W}/gamma-deck.jpg`,
    ratio: "16 / 9",
    year: "2026",
    title: { en: "Offer Deck", ru: "Презентация услуг" },
    niche: { en: "Presentations", ru: "Презентации" },
  },
];

export const archive: Work[] = [
  {
    key: "satin-close",
    src: `${W}/satin-close.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Satin Study", ru: "Атлас, этюд" },
    niche: { en: "Study", ru: "Этюд" },
  },
  {
    key: "satin-seated",
    src: `${W}/satin-seated.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Chair, Draped", ru: "Кресло и ткань" },
    niche: { en: "Lookbook", ru: "Лукбук" },
  },
  {
    key: "halo-beauty",
    src: `${W}/halo-beauty.jpg`,
    ratio: "3 / 4",
    year: "2024",
    title: { en: "Halo", ru: "Гало" },
    niche: { en: "Beauty", ru: "Бьюти" },
  },
  {
    key: "earring-close",
    src: `${W}/earring-close.jpg`,
    ratio: "3 / 4",
    year: "2024",
    title: { en: "Silver Earring", ru: "Серебро" },
    niche: { en: "Jewellery", ru: "Ювелирка" },
  },
  {
    key: "light-crown",
    src: `${W}/light-crown.jpg`,
    ratio: "3 / 4",
    year: "2024",
    title: { en: "Light Crown", ru: "Корона из света" },
    niche: { en: "Concept", ru: "Концепт" },
  },
  {
    key: "satin-portrait",
    src: `${W}/satin-portrait.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Satin Portrait", ru: "Портрет в атласе" },
    niche: { en: "Editorial", ru: "Редакционное" },
  },
  {
    key: "street-smile",
    src: `${W}/street-smile.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Sidewalk", ru: "Тротуар" },
    niche: { en: "Lifestyle", ru: "Lifestyle" },
  },
  {
    key: "street-close",
    src: `${W}/street-close.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Warm Rim", ru: "Тёплый контровой" },
    niche: { en: "Lifestyle", ru: "Lifestyle" },
  },
  {
    key: "cafe-hour",
    src: `${W}/cafe-hour.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Cafe Hour", ru: "Час в кафе" },
    niche: { en: "Lifestyle", ru: "Lifestyle" },
  },
  {
    key: "table-feast",
    src: `${W}/table-feast.jpg`,
    ratio: "1 / 1",
    year: "2025",
    title: { en: "Table Feast", ru: "Стол" },
    niche: { en: "Food", ru: "Еда" },
  },
  {
    key: "cat-house-card",
    src: `${W}/cat-house-card.jpg`,
    ratio: "3 / 4",
    year: "2025",
    title: { en: "Cat House", ru: "Домик для кошки" },
    niche: { en: "Marketplace", ru: "Маркетплейс" },
  },
  {
    key: "skincare-duo",
    src: `${W}/skincare-duo.jpg`,
    ratio: "1 / 1",
    year: "2026",
    title: { en: "Amber Duo", ru: "Янтарный дуэт" },
    niche: { en: "Skincare packshot", ru: "Пакшот косметики" },
  },
  {
    key: "sneaker-still",
    src: `${W}/sneaker-still.jpg`,
    ratio: "3 / 2",
    year: "2026",
    title: { en: "White Sneaker", ru: "Белый кроссовок" },
    niche: { en: "Product still life", ru: "Продуктовый натюрморт" },
  },
];

export const films: Work[] = [
  {
    key: "dior-homme",
    src: sitePath("/assets/film/dior-homme-poster.jpg"),
    poster: sitePath("/assets/film/dior-homme-poster.jpg"),
    videoSrc: sitePath("/assets/film/dior-homme.mp4"),
    ratio: "9 / 16",
    year: "2026",
    title: { en: "Dior Homme", ru: "Dior Homme" },
    niche: { en: "AI video, 28s", ru: "AI-видео, 28 сек" },
    kind: "video",
  },
  {
    key: "coffee-brand",
    src: sitePath("/assets/film/coffee-brand-poster.jpg"),
    poster: sitePath("/assets/film/coffee-brand-poster.jpg"),
    videoSrc: sitePath("/assets/film/coffee-brand.mp4"),
    ratio: "9 / 16",
    year: "2025",
    title: { en: "Cafe Brand Film", ru: "Ролик для кофейни" },
    niche: { en: "AI video, 15s", ru: "AI-видео, 15 сек" },
    kind: "video",
  },
  {
    key: "storm-twin",
    src: sitePath("/assets/film/storm-twin-poster.jpg"),
    poster: sitePath("/assets/film/storm-twin-poster.jpg"),
    videoSrc: sitePath("/assets/film/storm-twin.mp4"),
    ratio: "9 / 16",
    year: "2025",
    title: { en: "Twin from the Storm", ru: "Двойник из шторма" },
    niche: { en: "AI video, 14s", ru: "AI-видео, 14 сек" },
    kind: "video",
  },
];

export const allFrames: Work[] = [...selectedWork, ...archive, ...films];

export const copy = {
  meta: {
    title: {
      en: "Alexandra Kurtsova, full-cycle AI creator",
      ru: "Александра Курцова, AI-креатор полного цикла",
    },
    description: {
      en: "Full-cycle AI creator: content, automation and digital products for business. AI photo and video, chatbots, avatars and vibe coding from one person.",
      ru: "AI-креатор полного цикла: контент, автоматизация и цифровые решения для бизнеса. AI-фото и видео, чат-боты, аватары и вайб-кодинг от одного человека.",
    },
  },
  nav: {
    work: { en: "Work", ru: "Работы" },
    services: { en: "Services", ru: "Услуги" },
    about: { en: "About", ru: "Обо мне" },
    contact: { en: "Contact", ru: "Контакты" },
    start: { en: "Start a project", ru: "Обсудить проект" },
  },
  hero: {
    eyebrow: { en: "AI creator, Minsk", ru: "AI-креатор, Минск" },
    title: {
      en: "Full-cycle AI creator.",
      ru: "AI-креатор полного цикла.",
    },
    sub: {
      en: "Content, automation and digital products for business, built with AI. From the first idea to a result you can use.",
      ru: "Контент, автоматизация и цифровые решения для бизнеса с помощью AI. От идеи до результата, который можно использовать.",
    },
    primary: { en: "Start a project", ru: "Обсудить проект" },
    secondary: { en: "See the work", ru: "Смотреть работы" },
    caption: { en: "Alexandra Kurtsova, Minsk", ru: "Александра Курцова, Минск" },
    captionRight: { en: "Self portrait", ru: "Автопортрет" },
  },
  work: {
    title: { en: "Selected work", ru: "Избранные работы" },
    meta: { en: "10 of 14", ru: "10 из 14" },
    open: { en: "Open frame", ru: "Открыть кадр" },
  },
  statement: {
    line1: { en: "Another shoot rarely changes anything.", ru: "Ещё одна съёмка редко что-то меняет." },
    line2: {
      en: "A look that still holds on the fiftieth post does.",
      ru: "Меняет собранный образ, который держится и на пятидесятом посте.",
    },
    body: {
      en: "I build the look first, then the system that repeats it: the palette, the lens logic, the prompt library. After that the team works from it without me.",
      ru: "Сначала собираю образ, потом систему, которая его повторяет: палитру, логику оптики, библиотеку промптов. Дальше команда работает по ней сама.",
    },
  },
  services: {
    title: { en: "Services", ru: "Услуги" },
    ask: { en: "Ask about it", ru: "Заявка на услугу" },
    items: [
      {
        n: "01",
        title: { en: "AI content and visual design", ru: "AI-контент и визуальный дизайн" },
        desc: {
          en: "AI photo sessions, video and ad creatives, animation, characters, product cards and infographics for marketplaces.",
          ru: "AI-фотосессии, видео и рекламные креативы, анимация, персонажи, карточки товаров и инфографика для маркетплейсов.",
        },
        preview: `${W}/paper-couture.jpg`,
        cases: [],
        to: "paper-couture",
      },
      {
        n: "02",
        title: { en: "Automation and chatbots", ru: "Автоматизация и чат-боты" },
        desc: {
          en: "Telegram bots for requests, replies, product demos and every part of client contact that repeats.",
          ru: "Боты для Telegram: приём заявок, ответы на частые вопросы, презентация товаров и всё, что повторяется в общении с клиентами.",
        },
        preview: `${W}/health-bot.jpg`,
        to: "health-bot",
        cases: ["health-bot", "secretary-bot"],
      },
      {
        n: "03",
        title: { en: "AI avatars and characters", ru: "AI-аватары и персонажи" },
        desc: {
          en: "Digital presenters, models and characters that speak for the brand and keep its content going.",
          ru: "Цифровые ведущие, модели и персонажи, которые говорят от лица бренда и ведут его контент.",
        },
        preview: `${W}/avatar-video.jpg`,
        to: "avatar-video",
        cases: ["avatar-video"],
      },
      {
        n: "04",
        title: { en: "Vibe coding", ru: "Вайб-кодинг" },
        desc: {
          en: "Sites, landing pages, prototypes and small web apps, written and deployed with AI.",
          ru: "Сайты, лендинги, прототипы и небольшие веб-приложения: пишу и публикую с помощью AI.",
        },
        preview: `${W}/portfolio-mobile.jpg`,
        cases: [],
        to: "portfolio-site",
      },
      {
        n: "05",
        title: { en: "Full-cycle AI solutions", ru: "Комплексные AI-решения" },
        desc: {
          en: "Visual, content and automation assembled into one system around a business task.",
          ru: "Визуал, контент и автоматизация, собранные в одну систему под задачу бизнеса.",
        },
        preview: `${W}/truck-branding.jpg`,
        cases: [],
        to: "truck-branding",
      },
    ],
  },
  lead: {
    title: { en: "Want a project like this?", ru: "Хотите похожий проект?" },
    sub: {
      en: "Leave a name and a contact you actually read. I reply within one working day.",
      ru: "Оставьте имя и удобный контакт. Отвечу в течение рабочего дня.",
    },
    name: { en: "Name", ru: "Имя" },
    namePh: { en: "How to address you", ru: "Как к вам обращаться" },
    contact: { en: "Contact", ru: "Контакт" },
    contactPh: { en: "Telegram, email or phone", ru: "Telegram, почта или телефон" },
    message: { en: "The task", ru: "Задача" },
    messagePh: { en: "Optional: what you are launching and when", ru: "Необязательно: что запускаете и когда" },
    tg: { en: "Send in Telegram", ru: "Отправить в Telegram" },
    mail: { en: "Send by email", ru: "Отправить на почту" },
    note: {
      en: "The button opens a chat with your details already written, you only press send.",
      ru: "Кнопка откроет чат с уже заполненным текстом, останется нажать «отправить».",
    },
    error: {
      en: "Add a name and a contact, then the buttons turn on.",
      ru: "Укажите имя и контакт, тогда кнопки станут доступны.",
    },
  },
  films: {
    title: { en: "Films", ru: "Видео" },
    meta: { en: "3 films, click to play", ru: "3 ролика, клик, чтобы включить" },
  },
  capabilities: {
    items: [
      { en: "AI content", ru: "AI-контент" },
      { en: "Automation", ru: "Автоматизация" },
      { en: "Avatars", ru: "Аватары" },
      { en: "Vibe coding", ru: "Вайб-кодинг" },
      { en: "Digital products", ru: "Цифровые продукты" },
    ],
  },
  audience: {
    title: { en: "Who it is for", ru: "Кому подойдёт" },
    meta: { en: "6 groups", ru: "6 групп" },
    items: [
      {
        k: { en: "Business owners", ru: "Владельцам бизнеса" },
        v: {
          en: "Ad creative, product presentation and client acquisition, and less routine on your side.",
          ru: "Рекламный контент, презентация продукта и привлечение клиентов, а рутины на вашей стороне меньше.",
        },
      },
      {
        k: { en: "Marketplace sellers", ru: "Продавцам маркетплейсов" },
        v: {
          en: "Listing cards, infographics, ad photos and short videos that pass moderation.",
          ru: "Карточки товаров, инфографика, рекламные фото и короткие видео, которые проходят модерацию.",
        },
      },
      {
        k: { en: "Experts and personal brands", ru: "Экспертам и личным брендам" },
        v: {
          en: "A recognisable visual style, AI photo sessions, video, avatars and social content.",
          ru: "Узнаваемый визуальный стиль, AI-фотосессии, видео, аватары и контент для соцсетей.",
        },
      },
      {
        k: { en: "Marketers and SMM", ru: "Маркетологам и SMM" },
        v: {
          en: "More content output, faster creatives and automation of the repetitive parts.",
          ru: "Больше контента, быстрее креативы, автоматизация повторяющихся задач.",
        },
      },
      {
        k: { en: "Startups and small teams", ru: "Стартапам и небольшим командам" },
        v: {
          en: "Sites, prototypes, digital tools and chatbots without hiring a build team.",
          ru: "Сайты, прототипы, цифровые инструменты и чат-боты без команды разработки.",
        },
      },
      {
        k: { en: "Agencies", ru: "Агентствам" },
        v: {
          en: "Extra production capacity for unusual visual concepts and tight deadlines.",
          ru: "Дополнительные мощности под нестандартные визуальные концепции и короткие сроки.",
        },
      },
    ],
  },
  archive: {
    title: { en: "Archive", ru: "Архив" },
    meta: { en: "Scroll sideways, click to enlarge", ru: "Листайте вбок, кликните чтобы увеличить" },
  },
  about: {
    title: { en: "About", ru: "Обо мне" },
    lead: {
      en: "I am an AI creator: content and digital products built on artificial intelligence.",
      ru: "Я AI-креатор: делаю контент и цифровые продукты на основе искусственного интеллекта.",
    },
    p1: {
      en: "I run a project end to end: I come up with the concept, build the visuals, set up the automation and hand over a tool you can actually use. Creative direction sits next to the business task, so the result is usable, not just pretty.",
      ru: "Веду проект целиком: придумываю концепцию, собираю визуал, настраиваю автоматизацию и отдаю инструмент, которым действительно можно пользоваться. Креатив у меня всегда рядом с задачей бизнеса, поэтому на выходе получается не просто красиво, а применимо.",
    },
    p2: {
      en: "I came to AI content from ten years of management accounting: the numbers taught me that a brief is a contract, a deadline is a fact and files get human names. Fashion and beauty are where I experiment. Product, marketplaces and B2B are where clients come back.",
      ru: "В AI-контент я пришла из управленческого учёта: десять лет цифр научили меня, что бриф это договор, дедлайн это факт, а файлы называются по-человечески. Fashion и beauty мне интересны как поле для эксперимента. Продукт, маркетплейсы и B2B это направления, куда заказчики возвращаются.",
    },
    facts: [
      { k: { en: "Based in", ru: "Локация" }, v: { en: "Minsk, GMT+3", ru: "Минск, GMT+3" } },
      { k: { en: "Languages", ru: "Языки" }, v: { en: "English, Russian", ru: "Английский, русский" } },
      { k: { en: "Before content", ru: "До контента" }, v: { en: "10+ years in finance", ru: "10+ лет в финансах" } },
      { k: { en: "Pricing", ru: "Цена" }, v: { en: "Fixed per project", ru: "Фикс за проект" } },
    ],
  },
  process: {
    title: { en: "How a project runs", ru: "Как идёт проект" },
    steps: [
      {
        n: "01",
        title: { en: "Brief", ru: "Бриф" },
        text: {
          en: "One call, then a written brief: references, formats, counts, deadline.",
          ru: "Один звонок, потом письменный объём работ: референсы, форматы, количество, дедлайн.",
        },
      },
      {
        n: "02",
        title: { en: "Look", ru: "Лук" },
        text: {
          en: "Three style frames. We lock one before any final render.",
          ru: "Три стилевых кадра. Фиксируем один до первого финального рендера.",
        },
      },
      {
        n: "03",
        title: { en: "Production", ru: "Продакшн" },
        text: {
          en: "Batch generation, selection, retouch, upscale to print or 4K.",
          ru: "Пакетная генерация, отбор, ретушь, апскейл до печати или 4K.",
        },
      },
      {
        n: "04",
        title: { en: "Handoff", ru: "Передача" },
        text: {
          en: "Files, prompt library and a one-page guide. Two revision rounds included.",
          ru: "Файлы, библиотека промптов и гайд на одну страницу. Два круга правок включены.",
        },
      },
    ],
  },
  contact: {
    title: { en: "Tell me what you are launching.", ru: "Расскажите, что запускаете." },
    cta: { en: "Start a project", ru: "Обсудить проект" },
    qr: { en: "Scan to open this page", ru: "Сканируйте, чтобы открыть страницу" },
    tgLabel: { en: "Telegram", ru: "Телеграм" },
    igLabel: { en: "Instagram", ru: "Инстаграм" },
    emailLabel: { en: "Email", ru: "Почта" },
    note: {
      en: "Replies within one working day. Minsk, GMT+3.",
      ru: "Отвечаю в течение рабочего дня. Минск, GMT+3.",
    },
  },
  footer: {
    rights: { en: "All frames made by the author", ru: "Все кадры сделаны автором" },
    top: { en: "Top", ru: "Наверх" },
    brand: { en: "Brand assets", ru: "Бренд-материалы" },
    allCases: { en: "All cases", ru: "Все кейсы" },
    qr: { en: "kurtsova.higgsfield.app", ru: "kurtsova.higgsfield.app" },
  },
  lightbox: {
    close: { en: "Close", ru: "Закрыть" },
    prev: { en: "Previous", ru: "Предыдущий" },
    next: { en: "Next", ru: "Следующий" },
  },
};

export const contactLinks = {
  telegram: "https://t.me/Sash55_5",
  instagram: "https://instagram.com/sashakurtsova",
  telegramLabel: "@Sash55_5",
  instagramLabel: "@sashakurtsova",
  email: "mailto:sashak-70@mail.ru",
  emailLabel: "sashak-70@mail.ru",
};
import { sitePath } from "../../lib/site-path";
