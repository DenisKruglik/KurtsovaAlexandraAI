import type { Bilingual } from "./copy";
import { sitePath } from "../../lib/site-path";

export type CaseStudy = {
  slug: string;
  year: string;
  kicker: Bilingual;
  lead: Bilingual;
  brief: Bilingual;
  steps: { label: Bilingual; text: Bilingual }[];
  result: Bilingual;
  delivered: Bilingual[];
  facts: { k: Bilingual; v: Bilingual }[];
  gallery?: { src: string; caption: Bilingual }[];
  links?: { label: Bilingual; href: string }[];
};

export const caseCopy = {
  kicker: { en: "Case", ru: "Кейс" },
  briefLabel: { en: "The brief", ru: "Задача" },
  processLabel: { en: "The process", ru: "Процесс" },
  resultLabel: { en: "The result", ru: "Результат" },
  deliveredLabel: { en: "What shipped", ru: "Что отдано" },
  factsLabel: { en: "Details", ru: "Детали" },
  backLabel: { en: "All work", ru: "Все работы" },
  nextLabel: { en: "Next case", ru: "Следующий кейс" },
  openLabel: { en: "Open case", ru: "Открыть кейс" },
  notFound: { en: "This case does not exist.", ru: "Такого кейса нет." },
  notFoundCta: { en: "Back to the work", ru: "Вернуться к работам" },
};

export const cases: Record<string, CaseStudy> = {
  "paper-couture": {
    slug: "paper-couture",
    year: "2025",
    kicker: { en: "Editorial campaign", ru: "Редакционная кампания" },
    lead: {
      en: "A campaign cover made from folded paper pages: one hard light, three final frames, four days.",
      ru: "Обложка кампании из сложенных бумажных страниц: один жёсткий свет, три кадра, четыре дня.",
    },
    brief: {
      en: "Build the cover for a new collection without a shoot: a dress folded out of printed pages, dramatic light, a direct gaze. Three final frames, plus one crop for the product card.",
      ru: "Собрать обложку для новой коллекции без съёмки: платье из сложенных печатных страниц, драматический свет, прямой взгляд. Три кадра плюс кроп под карточку товара.",
    },
    steps: [
      {
        label: { en: "01 Light before the dress", ru: "01 Свет раньше платья" },
        text: {
          en: "The scheme was locked first: one source high on the right, deep falloff, grey cyc behind. Paper holds its folds only under that hardness.",
          ru: "Сначала зафиксировали схему: один источник сверху справа, глубокое падение, серая циклорама позади. Бумага держит сгибы только при такой жёсткости.",
        },
      },
      {
        label: { en: "02 Key frame", ru: "02 Ключевой кадр" },
        text: {
          en: "Forty passes, six kept. Silhouette and palette were approved before any retouching, so nothing was polished twice.",
          ru: "Сорок проходов, шесть в отбор. Силуэт и палитру утвердили до ретуши, чтобы не полировать кадр дважды.",
        },
      },
      {
        label: { en: "03 Finish", ru: "03 Финал" },
        text: {
          en: "Upscale to 4K, paper folds finished by hand, 4:5 and 1:1 crops exported at the same grade. The prompt list was kept for the next drop.",
          ru: "Апскейл до 4K, складки бумаги доработаны руками, кропы 4:5 и 1:1 выгружены в том же грейде. Промпт-лист сохранён под следующий дроп.",
        },
      },
    ],
    result: {
      en: "One frame covers the campaign cover and the product card, so the launch never needed a second shoot.",
      ru: "Один кадр закрыл обложку кампании и карточку товара: вторая съёмка под запуск не понадобилась.",
    },
    delivered: [
      { en: "3 final frames, 4K", ru: "3 финальных кадра, 4K" },
      { en: "2 crops per frame", ru: "2 кропа на кадр" },
      { en: "Palette and light sheet", ru: "Палитра и световая схема" },
      { en: "Prompt list for the next drop", ru: "Промпт-лист под следующий дроп" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "4:5 and 1:1", ru: "4:5 и 1:1" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "4 days", ru: "4 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "satin-motion": {
    slug: "satin-motion",
    year: "2025",
    kicker: { en: "Lookbook", ru: "Лукбук" },
    lead: {
      en: "Four frames on one light scheme: hem caught mid-turn, face sharp, sheen unbroken.",
      ru: "Четыре кадра на одной схеме света: подол в повороте, лицо резкое, блеск не рвётся.",
    },
    brief: {
      en: "Show the fabric moving: black satin, exaggerated sleeves, a hem caught in a turn. Four frames that read as one lookbook page.",
      ru: "Показать движение ткани: чёрный атлас, подчёркнутые рукава, подол, пойманный в повороте. Четыре кадра как одна страница лукбука.",
    },
    steps: [
      {
        label: { en: "01 Fabric study", ru: "01 Изучение ткани" },
        text: {
          en: "Satin is unforgiving. We mapped where the sheen breaks across the shoulder before choosing a single pose.",
          ru: "Атлас не прощает ошибок. Сначала разметили, где ломается блеск на плече, и только потом выбрали позу.",
        },
      },
      {
        label: { en: "02 Motion without blur", ru: "02 Движение без смаза" },
        text: {
          en: "The hem lives, the face stays sharp. Every pass was judged on that alone, and everything else left the selection.",
          ru: "Подол живёт, лицо остаётся резким. Каждый проход оценивали только по этому, остальное уходило из отбора.",
        },
      },
      {
        label: { en: "03 One light", ru: "03 Один свет" },
        text: {
          en: "A soft key plus a rim, so the silhouette never melts into the grey. The scheme was written down and repeated on all four frames.",
          ru: "Мягкий ключевой и контровой, чтобы силуэт не слипался с серым. Схему записали и повторили на всех четырёх кадрах.",
        },
      },
    ],
    result: {
      en: "The lookbook reads as a set: same light, same contrast, nothing drifting in tone.",
      ru: "Лукбук читается как сет: один свет, один контраст, ни одного кадра, который выпадает по тону.",
    },
    delivered: [
      { en: "4 frames at 3:4", ru: "4 кадра 3:4" },
      { en: "Cover crop at 1:1", ru: "Обложечный кроп 1:1" },
      { en: "Light scheme sheet", ru: "Лист световой схемы" },
      { en: "Selection board for the client", ru: "Доска отбора для заказчика" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "3:4", ru: "3:4" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "5 days", ru: "5 дней" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "pearl-skin": {
    slug: "pearl-skin",
    year: "2025",
    kicker: { en: "Beauty campaign", ru: "Бьюти-кампания" },
    lead: {
      en: "Skin as the product: macro texture, wet pearls, one pearl under the eye and no visible retouch.",
      ru: "Кожа как продукт: макро-текстура, влажный жемчуг, жемчужина под глазом и никакой видимой ретуши.",
    },
    brief: {
      en: "Build a beauty frame for a skincare campaign: skin close up, wet sheen, pearls as a layer. High key, white ground, retouch must not read.",
      ru: "Собрать бьюти-кадр для кампании ухода: кожа крупно, влажный блеск, жемчуг слоем. Высокий ключ, белый фон, ретушь не должна читаться.",
    },
    steps: [
      {
        label: { en: "01 Texture, not gloss", ru: "01 Текстура, а не глянец" },
        text: {
          en: "Pores stayed. Every pass that smoothed the skin into plastic was rejected, because in this category the buyer zooms in first.",
          ru: "Поры остались. Каждый проход, который сглаживал кожу до пластика, отбраковывался: в этой категории покупатель сначала приближает.",
        },
      },
      {
        label: { en: "02 Wet on wet", ru: "02 Влажное по влажному" },
        text: {
          en: "Pearls were built as their own layer and droplets added after the light was locked, otherwise highlights on skin and beads start fighting.",
          ru: "Жемчуг собрали отдельным слоем, капли добавили после фиксации света, иначе блики на коже и на бусинах начинают спорить.",
        },
      },
      {
        label: { en: "03 High key control", ru: "03 Контроль высокого ключа" },
        text: {
          en: "Background stayed pure white without blowing the highlight on the cheek. Two stops of difference and it stops being beauty.",
          ru: "Фон держали в чистом белом, не выжигая блик на скуле. Разница в две ступени, и это перестаёт быть бьюти.",
        },
      },
    ],
    result: {
      en: "The frame survives a 4K crop: at 200 percent the skin still reads as skin, not as a rendered surface.",
      ru: "Кадр выдерживает кроп в 4K: на 200 процентах кожа читается как кожа, а не как отрисованная поверхность.",
    },
    delivered: [
      { en: "2 hero frames at 4:5", ru: "2 хиро-кадра 4:5" },
      { en: "Macro detail at 1:1", ru: "Макро-деталь 1:1" },
      { en: "Retouch note for the brand team", ru: "Памятка по ретуши для команды бренда" },
      { en: "3 social crops", ru: "3 кропа под соцсети" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "4:5 and 1:1", ru: "4:5 и 1:1" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "3 days", ru: "3 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "coin-gown": {
    slug: "coin-gown",
    year: "2024",
    kicker: { en: "Concept", ru: "Концепт" },
    lead: {
      en: "A silver gown hung with coins, a braid to the floor, full figure on a white cyc.",
      ru: "Серебряное платье из висящих монет, коса до пола, полный рост на белой циклораме.",
    },
    brief: {
      en: "One image that can pitch a collection: rows of hanging coins, a long braid, the full figure on white. It also has to supply detail crops for the collection page.",
      ru: "Один кадр, которым можно показать коллекцию: ряды висящих монет, длинная коса, полная фигура на белом. Он же должен дать детали для страницы коллекции.",
    },
    steps: [
      {
        label: { en: "01 Weight", ru: "01 Вес" },
        text: {
          en: "Coins have to hang, not float. Rows were built in the order real fabric would fall, from the shoulder down, with the sag at the hip.",
          ru: "Монеты должны висеть, а не парить. Ряды строили в том порядке, в котором падала бы настоящая ткань: от плеча вниз, с провисом на бедре.",
        },
      },
      {
        label: { en: "02 Full figure", ru: "02 Полный рост" },
        text: {
          en: "Framing was set on the shoulders and the train from the start, so the most expensive part of the garment could never get cropped.",
          ru: "Кадрирование задали по плечам и шлейфу сразу, чтобы на финале не выяснилось, что обрезана самая дорогая часть платья.",
        },
      },
      {
        label: { en: "03 White on white", ru: "03 Белое на белом" },
        text: {
          en: "A rim light separates silver from the cyclorama without a grey outline. The edge sits on the metal, not on a drawn contour.",
          ru: "Контровой отделяет серебро от циклорамы без серой обводки. Граница держится на блеске металла, а не на нарисованном контуре.",
        },
      },
    ],
    result: {
      en: "The pitch frame and the details came from one take, which kept the collection page coherent in metal and light.",
      ru: "Питч-кадр и детали вышли из одного дубля: страница коллекции осталась цельной по металлу и свету.",
    },
    delivered: [
      { en: "Full figure at 3:4", ru: "Кадр в полный рост 3:4" },
      { en: "3 detail crops", ru: "3 детальных кропа" },
      { en: "Monochrome grade pass", ru: "Монохромный грейд-проход" },
      { en: "Layout for the collection page", ru: "Раскладка для страницы коллекции" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "3:4", ru: "3:4" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "4 days", ru: "4 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "street-walk": {
    slug: "street-walk",
    year: "2025",
    kicker: { en: "Lifestyle series", ru: "Lifestyle-серия" },
    lead: {
      en: "One block, warm light from shop windows, a fast walk. A series shot like a documentary.",
      ru: "Один квартал, тёплый свет из витрин, быстрый шаг. Серия в документальной манере.",
    },
    brief: {
      en: "A golden hour lifestyle series: the woman walks fast, coat open, warm light spilling from windows. Four frames, no staged poses.",
      ru: "Lifestyle-серия про золотой час: женщина идёт быстро, пальто распахнуто, тёплый свет из витрин. Четыре кадра, без постановочных поз.",
    },
    steps: [
      {
        label: { en: "01 One block", ru: "01 Один квартал" },
        text: {
          en: "The location logic stayed on a single street: same windows, same kerb, same perspective. Otherwise four frames read as four cities.",
          ru: "Логику локации зафиксировали на одной улице: одни витрины, один поребрик, одна перспектива. Иначе четыре кадра читаются как четыре города.",
        },
      },
      {
        label: { en: "02 Light at 18:40", ru: "02 Свет в 18:40" },
        text: {
          en: "Warm rim from behind, cool fill in front. That mix is what sells the hour, an even warm wash just looks like a filter.",
          ru: "Тёплый контровой сзади, холодный заполняющий спереди. Именно эта смесь продаёт час, ровный тёплый свет выглядит как фильтр.",
        },
      },
      {
        label: { en: "03 Motion", ru: "03 Движение" },
        text: {
          en: "A slight drag on the hem, sharp on the face, nothing blurred elsewhere. Motion should read as a step, not as a slow shutter.",
          ru: "Лёгкий смаз по подолу, резкость по лицу, без смаза в остальном кадре. Движение должно читаться как шаг, а не как ошибка выдержки.",
        },
      },
    ],
    result: {
      en: "The series works in the lookbook and in paid social without a second grade, because the vertical crops shipped with the set.",
      ru: "Серия работает и в лукбуке, и в платном трафике без второго грейда: вертикальные кропы ушли в наборе.",
    },
    delivered: [
      { en: "4 frames at 4:5", ru: "4 кадра 4:5" },
      { en: "2 vertical crops at 9:16", ru: "2 вертикальных кропа 9:16" },
      { en: "Grade reference", ru: "Референс грейда" },
      { en: "Caption set for posts", ru: "Набор подписей под посты" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "4:5 and 9:16", ru: "4:5 и 9:16" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "3 days", ru: "3 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "armchair-card": {
    slug: "armchair-card",
    year: "2025",
    kicker: { en: "Marketplace set", ru: "Сет для маркетплейса" },
    lead: {
      en: "A listing card that clears moderation: white ground, infographic, lifestyle inset, no promises.",
      ru: "Карточка, которая проходит модерацию: белый фон, инфографика, lifestyle-инсет, без обещаний.",
    },
    brief: {
      en: "Make the card for a boucle armchair: hero image on white, an infographic with specs, a lifestyle inset, and copy that passes review on the first submission.",
      ru: "Сделать карточку для кресла букле: главное изображение на белом, инфографика с характеристиками, lifestyle-инсет и текст, который проходит проверку с первой отправки.",
    },
    steps: [
      {
        label: { en: "01 Moderation first", ru: "01 Сначала модерация" },
        text: {
          en: "Platform rules were read before design: white ground, no badges, no claims on the main image. Everything worth saying moved to image two and three.",
          ru: "Правила площадки прочитали до дизайна: белый фон, без плашек и обещаний на главном изображении. Всё важное ушло на второе и третье.",
        },
      },
      {
        label: { en: "02 Inset", ru: "02 Инсет" },
        text: {
          en: "The living room was generated from the same camera height and the same light as the packshot, so the inset never looks pasted in.",
          ru: "Гостиную сгенерировали с той же высоты камеры и с тем же светом, что и пакшот: инсет не выглядит вклейкой.",
        },
      },
      {
        label: { en: "03 Type", ru: "03 Типографика" },
        text: {
          en: "Two lines of copy, one benefit, nothing else. Type sizes were locked so the next three SKUs assemble from this template.",
          ru: "Две строки текста, одна выгода, не больше. Размеры шрифта зафиксировали, чтобы следующие три SKU собрались по этому макету.",
        },
      },
    ],
    result: {
      en: "The card went live on the first submission and the layout was reused for three more SKUs without rebuilding.",
      ru: "Карточка прошла с первой отправки, макет переиспользовали для трёх SKU без пересборки.",
    },
    delivered: [
      { en: "Hero image at 3:4", ru: "Главное изображение 3:4" },
      { en: "Lifestyle inset", ru: "Lifestyle-инсет" },
      { en: "2 secondary banners", ru: "2 дополнительных баннера" },
      { en: "Text block ready for translation", ru: "Текстовый блок под перевод" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "3:4", ru: "3:4" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "2 days", ru: "2 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "perfume-noir": {
    slug: "perfume-noir",
    year: "2026",
    kicker: { en: "Packshot", ru: "Пакшот" },
    lead: {
      en: "One bottle, one light, one shadow. A launch hero that also works as the product card.",
      ru: "Один флакон, один свет, одна тень. Главный кадр для запуска, который работает и как карточка товара.",
    },
    brief: {
      en: "A still for a fragrance launch page: heavy bottle on travertine, hard sun, one long shadow. The same file has to serve the marketplace card.",
      ru: "Предметный кадр для страницы запуска аромата: тяжёлый флакон на травертине, жёсткое солнце, длинная тень. Тот же файл должен закрыть карточку на маркетплейсе.",
    },
    steps: [
      {
        label: { en: "01 Shadow as design", ru: "01 Тень как дизайн" },
        text: {
          en: "The shadow was drawn before the bottle. Its angle decides where copy can sit, and a frame without it leaves the page with no composition.",
          ru: "Тень нарисовали раньше флакона. Её угол задаёт место для текста, а кадр без неё оставляет страницу без композиции.",
        },
      },
      {
        label: { en: "02 Glass", ru: "02 Стекло" },
        text: {
          en: "Reflections were layered: one cobalt catch kept as the accent, the rest removed, otherwise thick glass reads as plastic.",
          ru: "Отражения собрали слоями: один кобальтовый блик оставили как акцент, остальные убрали, иначе толстое стекло читается как пластик.",
        },
      },
      {
        label: { en: "03 Two masters", ru: "03 Два мастера" },
        text: {
          en: "One file exported twice, 3:2 for the page and 1:1 for the card, with the same contrast and the same shadow.",
          ru: "Из одного файла сделали две выгрузки: 3:2 для страницы и 1:1 для карточки, с одинаковым контрастом и тенью.",
        },
      },
    ],
    result: {
      en: "The packshot carries art direction, not just documentation, so it can open the page instead of sitting in a catalogue grid.",
      ru: "Пакшот работает как арт-дирекшн, а не только как фиксация товара: его можно ставить первым экраном.",
    },
    delivered: [
      { en: "Master frame at 3:2", ru: "Мастер-кадр 3:2" },
      { en: "Square crop at 1:1", ru: "Квадратный кроп 1:1" },
      { en: "Light and shadow sheet", ru: "Лист света и тени" },
      { en: "Paper background variant", ru: "Вариант фона на бумаге" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "3:2 and 1:1", ru: "3:2 и 1:1" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "2 days", ru: "2 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "atelier-banner": {
    slug: "atelier-banner",
    year: "2026",
    kicker: { en: "Campaign banner", ru: "Рекламный баннер" },
    lead: {
      en: "Model in the right third, two thirds of clean space for the headline, three headline lengths in one frame.",
      ru: "Модель в правой трети, две трети чистого места под заголовок, три длины текста в одном кадре.",
    },
    brief: {
      en: "A wide campaign banner: the model on the right, empty space on the left. The headline has to fit at three lengths, from two words to two lines.",
      ru: "Широкий баннер для кампании: модель справа, пустое место слева. Заголовок должен влезать в трёх длинах, от двух слов до двух строк.",
    },
    steps: [
      {
        label: { en: "01 Space budget", ru: "01 Бюджет места" },
        text: {
          en: "The empty area was measured in percentages first, headline sizes came second. The composition bends to the copy, not the other way round.",
          ru: "Сначала измерили пустую зону в процентах, кегли подобрали потом. Композиция подстраивается под текст, а не наоборот.",
        },
      },
      {
        label: { en: "02 Falloff", ru: "02 Падение света" },
        text: {
          en: "The gradient stays smooth so type is legible on the left without a scrim. A scrim always shows up in screenshots and kills the frame.",
          ru: "Градиент держится ровно, текст слева читается без затемняющей плашки. Плашка всегда видна на скриншоте и убивает кадр.",
        },
      },
      {
        label: { en: "03 Adaptations", ru: "03 Адаптации" },
        text: {
          en: "16:9, 4:5 and 1:1 came from the same frame with the subject position kept, so the buyer runs one visual everywhere.",
          ru: "16:9, 4:5 и 1:1 вышли из одного кадра с сохранённой позицией модели: медиабайер ведёт один визуал везде.",
        },
      },
    ],
    result: {
      en: "One frame covered display, feed and stories, and the campaign did not split into three different visuals.",
      ru: "Один кадр закрыл дисплей, ленту и сторис: кампания не рассыпалась на три разных визуала.",
    },
    delivered: [
      { en: "Banner at 16:9", ru: "Баннер 16:9" },
      { en: "Adaptations at 4:5 and 1:1", ru: "Адаптации 4:5 и 1:1" },
      { en: "Safe zone guide", ru: "Гайд по безопасным зонам" },
      { en: "Layered file for the copywriter", ru: "Слоёный файл для копирайтера" },
    ],
    facts: [
      {
        k: { en: "Format", ru: "Формат" },
        v: { en: "16:9, 4:5, 1:1", ru: "16:9, 4:5, 1:1" },
      },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "2 days", ru: "2 дня" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "truck-branding": {
    slug: "truck-branding",
    year: "2025",
    kicker: { en: "Brand and wrap", ru: "Брендинг и оклейка" },
    lead: {
      en: "Two factory-blue tractor units turned into a livery the owner could see before the paint shop mixed anything.",
      ru: "Два заводских синих тягача перевели в ливрею, которую владелец увидел раньше, чем маляр смешал краску.",
    },
    brief: {
      en: "The owner was about to repaint two Mercedes tractor units and needed to know how the chosen colours would look in real life. The graphics had to survive the paint shop, read at speed, and sit on five surfaces: visor, front panel, door, side skirt and bumper.",
      ru: "Владелец собирался красить два тягача Mercedes и хотел заранее понять, как выбранные цвета будут выглядеть вживую. Графика должна была пережить малярный цех, читаться в движении и лечь на пять поверхностей: козырёк, переднюю панель, дверь, борт и бампер.",
    },
    steps: [
      {
        label: { en: "01 Mockup on the real photo", ru: "01 Макет на реальном фото" },
        text: {
          en: "The design was built on a photograph of the actual truck, not on a generic template: camouflage in turquoise, deep blue, black and white, with the logo placed on all five panels at once.",
          ru: "Макет собрали на фотографии конкретного тягача, а не на шаблоне: камуфляж в бирюзе, тёмно-синем, чёрном и белом, логотип сразу на всех пяти панелях.",
        },
      },
      {
        label: { en: "02 Film before paint", ru: "02 Видео до покраски" },
        text: {
          en: "The mockup was cut into a 15-second vertical film, so the owner and the painter were looking at the same thing: how the livery reads from the front, from the side and at an angle.",
          ru: "Из макета собрали вертикальный ролик на 15 секунд, чтобы владелец и маляр смотрели одно и то же: как ливрея читается спереди, сбоку и под углом.",
        },
      },
      {
        label: { en: "03 Handoff", ru: "03 Передача в работу" },
        text: {
          en: "The paint shop received a panel-by-panel layout and the logo files. The trucks were painted and wrapped on the first attempt, with no test sprays and no repaints.",
          ru: "Малярный цех получил раскладку по панелям и файлы логотипа. Тягачи покрасили и оклеили с первого раза, без проб и перекрасок.",
        },
      },
    ],
    result: {
      en: "Before and after in one frame: the same truck in factory blue, then in the livery. The owner showed the video to the painter from his phone and the job went through without a second attempt.",
      ru: "До и после в одном кадре: тот же тягач в заводском синем, затем в ливрее. Владелец показал видео маляру с телефона, и работа прошла без второго захода.",
    },
    delivered: [
      { en: "15 second film, 9:16", ru: "Ролик 15 секунд, 9:16" },
      { en: "Panel-by-panel layout", ru: "Раскладка по панелям" },
      { en: "Logo files in SVG", ru: "Файлы логотипа в SVG" },
      { en: "Before and after frame", ru: "Кадр до и после" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "9:16 and print", ru: "9:16 и печать" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "5 days", ru: "5 дней" } },
      { k: { en: "Revisions", ru: "Правки" }, v: { en: "2 rounds", ru: "2 круга" } },
    ],
  },
  "portfolio-site": {
    slug: "portfolio-site",
    year: "2026",
    kicker: { en: "Vibe coding", ru: "Вайб-кодинг" },
    lead: {
      en: "This site. Written, designed and deployed in the same working sessions, with the copy living next to the layout.",
      ru: "Этот сайт. Текст, дизайн и выкладка шли в одних рабочих сессиях, текст жил прямо в вёрстке.",
    },
    brief: {
      en: "A portfolio had to be online before the next outreach round: one page, separate case pages, two languages, a working contact channel and no monthly fee to a page builder. The look had to match the frames: paper, ink and one cobalt accent.",
      ru: "Портфолио нужно было выложить до следующего круга рассылок: одна страница, отдельные страницы кейсов, два языка, рабочий канал связи и без ежемесячной платы конструктору. Вид должен был совпадать с кадрами: бумага, чернила и один кобальтовый акцент.",
    },
    steps: [
      {
        label: { en: "01 Structure first", ru: "01 Сначала структура" },
        text: {
          en: "The reading path was written before any code: hero, selected work, services, archive, about, process, contact. Copy sat in the same file as the layout, so a new sentence never broke the grid.",
          ru: "Путь читателя написали до кода: первый экран, избранное, услуги, архив, о себе, процесс, контакты. Текст лежал в том же файле, что и вёрстка, поэтому новая фраза не ломала сетку.",
        },
      },
      {
        label: { en: "02 Tokens, not pages", ru: "02 Токены, а не страницы" },
        text: {
          en: "Six colours, three fonts and one radius scale live as variables. Changing the palette is a single edit, which is what makes the site cheap to keep alive.",
          ru: "Шесть цветов, три шрифта и одна шкала радиусов живут в переменных. Смена палитры это одна правка, поэтому сайт дёшево поддерживать.",
        },
      },
      {
        label: { en: "03 Ship and iterate", ru: "03 Выкладка и правки" },
        text: {
          en: "Every correction went live in minutes: a new film, a new case, a hidden block, a QR code in the footer. No plugin queue and no builder to negotiate with.",
          ru: "Каждая правка уходила в прод за минуты: новый ролик, новый кейс, скрытый блок, QR в подвале. Ни очереди плагинов, ни переговоров с конструктором.",
        },
      },
    ],
    result: {
      en: "One link holding the work, the cases, the feedback and the conversation about money, plus an archive of every frame. Three days from the first line to the live domain, no subscription.",
      ru: "Одна ссылка, где работы, кейсы, отзывы и разговор о деньгах, плюс архив всех кадров. Три дня от первой строки до живого домена, без подписки.",
    },
    delivered: [
      { en: "Live site on its own domain", ru: "Сайт на своём домене" },
      { en: "Source code handed over", ru: "Исходный код передан" },
      { en: "Brand kit: palette, fonts, QR", ru: "Брендкит: палитра, шрифты, QR" },
      { en: "Bilingual content, EN and RU", ru: "Двуязычный контент, EN и RU" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "Web, responsive", ru: "Веб, адаптив" } },
      { k: { en: "Timeline", ru: "Срок" }, v: { en: "3 days", ru: "3 дня" } },
      { k: { en: "Stack", ru: "Стек" }, v: { en: "React, edge hosting", ru: "React, edge-хостинг" } },
    ],
    gallery: [
      {
        src: sitePath("/assets/works/portfolio-mobile.jpg"),
        caption: {
          en: "Case page on a phone: title, lead, hero frame, brief, details and the next case in one column.",
          ru: "Страница кейса на телефоне: заголовок, лид, кадр, задача, детали и следующий кейс в одну колонку.",
        },
      },
    ],
  },
  "avatar-video": {
    slug: "avatar-video",
    year: "2026",
    kicker: { en: "AI avatars", ru: "AI-аватары" },
    lead: {
      en: "Two explainers where one AI presenter carries the whole piece: script, voice and delivery, no filming.",
      ru: "Два объясняющих ролика, где весь текст несёт один AI-ведущий: сценарий, голос и подача, без съёмки.",
    },
    brief: {
      en: "Two educational videos about neural networks had to look like a person talking to camera, without a studio or a shoot day. The client reviews by link, in the browser, and leaves comments there.",
      ru: "Два обучающих ролика про нейросети должны были выглядеть как человек, говорящий в камеру, без студии и съёмочного дня. Заказчик смотрит по ссылке в браузере и оставляет комментарии там же.",
    },
    steps: [
      {
        label: { en: "01 Script for speech", ru: "01 Сценарий под речь" },
        text: {
          en: "Rewrote the topic into short spoken sentences, one idea per line, so the presenter never rushes and nothing needs a second take.",
          ru: "Тему переписали в короткие произносимые фразы, одна мысль на строку, чтобы ведущий не торопился и не понадобился второй дубль.",
        },
      },
      {
        label: { en: "02 Presenter and voice", ru: "02 Ведущий и голос" },
        text: {
          en: "Picked the avatar and the voice, checked pacing and pauses on a test line, then rendered the full piece.",
          ru: "Подобрали аватара и голос, проверили темп и паузы на пробной фразе, потом собрали ролик целиком.",
        },
      },
      {
        label: { en: "03 Review by link", ru: "03 Ревью по ссылке" },
        text: {
          en: "The client watched in the browser and left comments on the timeline. The final cut was exported in the right format for social.",
          ru: "Заказчик смотрел в браузере и оставлял комментарии на таймлайне. Финальный монтаж выгрузили в нужном для соцсетей формате.",
        },
      },
    ],
    result: {
      en: "Two finished explainers with one consistent presenter, delivered as links with review comments instead of heavy files in a messenger.",
      ru: "Два готовых объясняющих ролика с одним ведущим, отданные ссылками с комментариями, а не тяжёлыми файлами в мессенджере.",
    },
    delivered: [
      { en: "2 explainer videos", ru: "2 объясняющих ролика" },
      { en: "Scripts", ru: "Сценарии" },
      { en: "Avatar and voice preset", ru: "Пресет аватара и голоса" },
      { en: "Review links", ru: "Ссылки на просмотр" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "16:9 and 9:16", ru: "16:9 и 9:16" } },
      { k: { en: "Tool", ru: "Инструмент" }, v: { en: "HeyGen", ru: "HeyGen" } },
      { k: { en: "Language", ru: "Язык" }, v: { en: "Russian", ru: "Русский" } },
    ],
    gallery: [
      {
        src: sitePath("/assets/works/avatar-video-2.jpg"),
        caption: {
          en: "Second explainer: a different topic, the same presenter and the same tone.",
          ru: "Второй ролик: другая тема, тот же ведущий и тот же тон.",
        },
      },
    ],
    links: [
      {
        label: { en: "Watch explainer 1", ru: "Смотреть ролик 1" },
        href: "https://app.heygen.com/videos/c004a8555a5a43c88a32d961dd711947",
      },
      {
        label: { en: "Watch explainer 2", ru: "Смотреть ролик 2" },
        href: "https://app.heygen.com/videos/9016c6b06b5942eb83b88c2f7f6e7c16",
      },
    ],
  },
  "gamma-deck": {
    slug: "gamma-deck",
    year: "2026",
    kicker: { en: "Presentations", ru: "Презентации" },
    lead: {
      en: "A ten-slide offer deck that opens by link, is edited by the owner, and updates without a designer.",
      ru: "Презентация услуг на десять слайдов, которая открывается по ссылке, правится владельцем и обновляется без дизайнера.",
    },
    brief: {
      en: "The offer had to live outside a PDF: a deck a client opens in the browser, where the structure is fixed and the owner can change services or numbers without breaking the layout.",
      ru: "Предложение должно было жить не в PDF: презентация, которую клиент открывает в браузере, где структура зафиксирована, а владелец меняет услуги и цифры, не ломая вёрстку.",
    },
    steps: [
      {
        label: { en: "01 Structure", ru: "01 Структура" },
        text: {
          en: "Ten slides in the order a client reads: what it is, why it matters, what is included, what happens next.",
          ru: "Десять слайдов в том порядке, в котором читает клиент: что это, почему важно, что входит, что дальше.",
        },
      },
      {
        label: { en: "02 Copy", ru: "02 Текст" },
        text: {
          en: "Short lines instead of paragraphs, one idea per slide, key figures always in the same corner so the eye finds them.",
          ru: "Короткие строки вместо абзацев, одна мысль на слайд, ключевые цифры всегда в одном и том же углу, чтобы глаз их находил.",
        },
      },
      {
        label: { en: "03 System", ru: "03 Система" },
        text: {
          en: "One layout, one type scale and one accent colour. A new service is a duplicated block, not a redesign.",
          ru: "Одна сетка, одна шкала кеглей и один акцентный цвет. Новая услуга это продублированный блок, а не редизайн.",
        },
      },
    ],
    result: {
      en: "The deck opens on any device without downloads, the owner edits the text herself, and adding a service takes minutes.",
      ru: "Презентация открывается на любом устройстве без скачивания, владелец сам правит текст, а новая услуга добавляется за минуты.",
    },
    delivered: [
      { en: "Deck in Gamma", ru: "Презентация в Gamma" },
      { en: "10 slides", ru: "10 слайдов" },
      { en: "Editable blocks", ru: "Редактируемые блоки" },
      { en: "Link for sending to clients", ru: "Ссылка для отправки клиентам" },
    ],
    facts: [
      { k: { en: "Format", ru: "Формат" }, v: { en: "16:9, browser", ru: "16:9, браузер" } },
      { k: { en: "Slides", ru: "Слайды" }, v: { en: "10", ru: "10" } },
      { k: { en: "Tool", ru: "Инструмент" }, v: { en: "Gamma", ru: "Gamma" } },
    ],
  },
  "health-bot": {
    slug: "health-bot",
    year: "2025",
    kicker: { en: "Automation", ru: "Автоматизация" },
    lead: {
      en: "Two bots on one method: one answers questions about products, prices and terms, the other holds a conversation about habits. Same rules in both: short answers, one question at a time, a clear handover to a person.",
      ru: "Два бота на одном методе: один отвечает на вопросы по товарам, ценам и срокам, второй ведёт разговор о привычках. Правила одни: короткие ответы, один вопрос за раз и понятная передача человеку.",
    },
    brief: {
      en: "Both bots replaced the same thing: a manager answering identical questions. One had to carry the FAQ about products and prices around the clock, the other had to keep a dialogue about habits and ask a follow-up after every answer.",
      ru: "Оба бота заменили одно и то же: менеджера, который отвечает на одинаковые вопросы. Один должен был забрать частые вопросы по товарам и ценам круглосуточно, второй должен был вести диалог о привычках и задавать уточняющий вопрос после каждого ответа.",
    },
    steps: [
      {
        label: { en: "01 Questions first", ru: "01 Сначала вопросы" },
        text: {
          en: "Collected the real questions from the chats, grouped them by topic and cut each answer to two or three sentences.",
          ru: "Собрали реальные вопросы из переписок, разложили по темам, каждый ответ сократили до двух или трёх предложений.",
        },
      },
      {
        label: { en: "02 Dialogue, not a leaflet", ru: "02 Диалог, а не справка" },
        text: {
          en: "The first message offers three starter topics as buttons, and after every answer the bot asks about the person, so the reply follows their words and not a script.",
          ru: "Первое сообщение предлагает три темы кнопками, а после каждого ответа бот спрашивает про человека, чтобы ответ шёл от его слов, а не от сценария.",
        },
      },
      {
        label: { en: "03 Handover", ru: "03 Передача" },
        text: {
          en: "Anything personal goes to a manager with the name and the topic. Menu and quick replies keep every next step one tap deep.",
          ru: "Всё личное уходит менеджеру вместе с именем и темой. Меню и быстрые ответы держат каждый следующий шаг в одном нажатии.",
        },
      },
    ],
    result: {
      en: "One bot answers product and price questions around the clock, the other keeps a conversation about habits and asks the follow-up a coach would ask. Both hand over to a person when the script ends.",
      ru: "Один бот отвечает на вопросы по товарам и ценам круглосуточно, второй ведёт разговор о привычках и задаёт тот уточняющий вопрос, который задал бы тренер. Оба передают человеку, когда сценарий заканчивается.",
    },
    delivered: [
      { en: "Two bots in Telegram", ru: "Два бота в Telegram" },
      { en: "FAQ base with short answers", ru: "База вопросов с короткими ответами" },
      { en: "Three starter topics and quick replies", ru: "Три стартовые темы и быстрые ответы" },
      { en: "Handover to a manager", ru: "Передача менеджеру" },
    ],
    facts: [
      { k: { en: "Channel", ru: "Канал" }, v: { en: "Telegram", ru: "Telegram" } },
      { k: { en: "Language", ru: "Язык" }, v: { en: "Russian", ru: "Русский" } },
      { k: { en: "Format", ru: "Формат" }, v: { en: "Chat assistants", ru: "Чат-ассистенты" } },
    ],
  },
  "secretary-bot": {
    slug: "secretary-bot",
    year: "2025",
    kicker: { en: "Automation", ru: "Автоматизация" },
    lead: {
      en: "A secretary bot that greets, asks the name and turns a vague request for a consultation into a concrete question before a person steps in.",
      ru: "Бот-секретарь, который здоровается, узнаёт имя и превращает размытое «хочу консультацию» в конкретный запрос до того, как подключится человек.",
    },
    brief: {
      en: "Requests arrived as one line with no context: I want a consultation. The bot had to open the conversation, learn the name, find out what the consultation is about, and pass a structured request to the team.",
      ru: "Заявки приходили одной строкой без контекста: хочу консультацию. Бот должен был открыть разговор, узнать имя, выяснить, о чём консультация, и передать команде понятный запрос.",
    },
    steps: [
      {
        label: { en: "01 A greeting with tone", ru: "01 Приветствие с тоном" },
        text: {
          en: "The first message sends a picture and a warm line, then asks how to address the person. It sounds like a secretary, not a form.",
          ru: "Первое сообщение отправляет картинку и тёплую фразу, потом спрашивает, как обращаться. Это звучит как секретарь, а не как форма.",
        },
      },
      {
        label: { en: "02 One question at a time", ru: "02 По одному вопросу" },
        text: {
          en: "After the name the bot asks what exactly the consultation is about, then narrows it down. No long forms, no list of ten fields.",
          ru: "После имени бот спрашивает, о чём именно консультация, и постепенно сужает тему. Без длинных форм и списка из десяти полей.",
        },
      },
      {
        label: { en: "03 Structured handover", ru: "03 Понятная передача" },
        text: {
          en: "The dialogue is numbered step by step, so the manager sees the name and the topic and starts from the substance, not from the first question.",
          ru: "Диалог пронумерован по шагам, поэтому менеджер видит имя и тему и начинает с сути, а не с первого вопроса.",
        },
      },
    ],
    result: {
      en: "An empty request becomes a named enquiry with a topic. The manager saves the first three messages of every conversation.",
      ru: "Пустая заявка превращается в запрос с именем и темой. Менеджер экономит первые три сообщения в каждом диалоге.",
    },
    delivered: [
      { en: "Bot in Telegram", ru: "Бот в Telegram" },
      { en: "Greeting with an image", ru: "Приветствие с картинкой" },
      { en: "Question chain", ru: "Цепочка вопросов" },
      { en: "Structured handover", ru: "Понятная передача менеджеру" },
    ],
    facts: [
      { k: { en: "Channel", ru: "Канал" }, v: { en: "Telegram", ru: "Telegram" } },
      { k: { en: "Language", ru: "Язык" }, v: { en: "Russian", ru: "Русский" } },
      { k: { en: "Role", ru: "Роль" }, v: { en: "Secretary", ru: "Секретарь" } },
    ],
  },
};

export const caseOrder: string[] = Object.keys(cases);

export function nextCase(slug: string): CaseStudy {
  const index = caseOrder.indexOf(slug);
  const nextSlug = caseOrder[(index + 1) % caseOrder.length] as string;
  return cases[nextSlug] as CaseStudy;
}
