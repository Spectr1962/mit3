import { type PrismaClient } from "../generated/prisma";

interface RawTaxonomyItem {
  uid: string;
  parent: string;
  path: string;
  level: number;
  type: "category" | "class" | "atom";
  slug: string;
  title: string;
  price: number;
}

export const TAXONOMY_ITEMS_PART_1: RawTaxonomyItem[] = [
  // Домен 1: Стратегия и аналитика
  { uid: "cat_001", parent: "dom_01", path: "1.1", level: 2, type: "category", slug: "issledovaniya-rynka-i-konkurentov", title: "Исследования рынка, спроса и конкурентов", price: 30000 },
  { uid: "cls_0001", parent: "cat_001", path: "1.1.1", level: 3, type: "class", slug: "analiz-emkosti-rynka-tam-sam-som", title: "Анализ ёмкости рынка и спроса (TAM / SAM / SOM)", price: 30000 },
  { uid: "cls_0002", parent: "cat_001", path: "1.1.2", level: 3, type: "class", slug: "konkurentnyy-razbor-voronok", title: "Конкурентный разбор офферов, трафика и воронок продаж", price: 28000 },
  { uid: "cat_002", parent: "dom_01", path: "1.2", level: 2, type: "category", slug: "pozicionirovanie-i-custdev", title: "Целевая аудитория, CustDev и позиционирование (УТП)", price: 35000 },
  { uid: "cls_0003", parent: "cat_002", path: "1.2.1", level: 3, type: "class", slug: "segmentaciya-ca-i-glubinnye-intervyu", title: "Сегментация ЦА и глубинные интервью (CustDev / JTBD)", price: 35000 },
  { uid: "cls_0004", parent: "cat_002", path: "1.2.2", level: 3, type: "class", slug: "razrabotka-utp-i-platformy-brenda", title: "Разработка УТП, матрицы смыслов и платформы бренда", price: 32000 },
  { uid: "cat_003", parent: "dom_01", path: "1.3", level: 2, type: "category", slug: "yunit-ekonomika-i-strategiya", title: "Юнит-экономика и комплексная маркетинговая стратегия", price: 45000 },
  { uid: "cls_0007", parent: "cat_003", path: "1.3.1", level: 3, type: "class", slug: "raschet-yunit-ekonomiki-cac-ltv", title: "Расчёт юнит-экономики и предельной цены лида (CAC / LTV / ROMI)", price: 25000 },
  { uid: "cls_0008", parent: "cat_003", path: "1.3.2", level: 3, type: "class", slug: "go-to-market-strategiya-6-12-mes", title: "Комплексная Go-to-Market стратегия и медиаплан на 6–12 мес.", price: 55000 },

  // Домен 2: Разработка сайтов, PWA и интеграции
  { uid: "cat_005", parent: "dom_02", path: "2.1", level: 2, type: "category", slug: "lendingi-i-kviz-sayty", title: "Продающие лендинги и квиз-сайты высокой конверсии", price: 45000 },
  { uid: "itm_00001", parent: "cat_005", path: "2.1.1", level: 4, type: "atom", slug: "razrabotka-konversionnogo-lendinga", title: "Разработка конверсионного лендинга на Next.js / Tilda", price: 45000 },
  { uid: "itm_00003", parent: "cat_005", path: "2.1.2", level: 4, type: "atom", slug: "razrabotka-kviz-sayta-kalkulyatora", title: "Разработка интерактивного квиз-сайта с расчётом сметы", price: 35000 },
  { uid: "cat_006", parent: "dom_02", path: "2.2", level: 2, type: "category", slug: "korporativnye-sayty-i-pwa", title: "Корпоративные сайты, порталы и PWA-приложения", price: 85000 },
  { uid: "itm_00002", parent: "cat_006", path: "2.2.1", level: 4, type: "atom", slug: "mnogostranichnyy-korporativnyy-sayt-pwa", title: "Многостраничный корпоративный сайт + PWA-оболочка под ключ", price: 95000 },
  { uid: "itm_00004", parent: "cat_006", path: "2.2.2", level: 4, type: "atom", slug: "internet-magazin-b2b-katalog", title: "Интернет-магазин или B2B-каталог с фильтрацией и онлайн-оплатой", price: 120000 },
  { uid: "cat_007", parent: "dom_02", path: "2.3", level: 2, type: "category", slug: "crm-telefoniya-i-analitika", title: "Внедрение CRM (amoCRM / Битрикс24) и веб-аналитика", price: 35000 },
  { uid: "itm_00007", parent: "cat_007", path: "2.3.1", level: 4, type: "atom", slug: "vnedrenie-i-nastroyka-crm", title: "Базовое внедрение и настройка CRM (воронки, поля, IP-телефония)", price: 35000 },
  { uid: "itm_00008", parent: "cat_007", path: "2.3.2", level: 4, type: "atom", slug: "nastroyka-yandeks-metriki-i-celey", title: "Настройка Яндекс Метрики, целей, Вебвизора и коллтрекинга", price: 25000 },

  // Домен 3: Трафик, SEO и AI-видимость (GEO)
  { uid: "cat_009", parent: "dom_03", path: "3.1", level: 2, type: "category", slug: "seo-prodvizhenie-saytov", title: "Поисковое SEO-продвижение и техническая оптимизация", price: 45000 },
  { uid: "itm_00014", parent: "cat_009", path: "3.1.1", level: 4, type: "atom", slug: "tekhnicheskiy-seo-audit-i-core-web-vitals", title: "Технический SEO-аудит и ускорение Core Web Vitals", price: 30000 },
  { uid: "itm_00015", parent: "cat_009", path: "3.1.2", level: 4, type: "atom", slug: "kompleksnoe-seo-soprovozhdenie", title: "Комплексное SEO-продвижение (семантика, кластеры, рост органики)", price: 50000 },
  { uid: "cat_010", parent: "dom_03", path: "3.2", level: 2, type: "category", slug: "geo-optimizaciya-pod-neyroseti", title: "GEO-оптимизация под ответы нейросетей (Алиса, Нейро, ChatGPT)", price: 30000 },
  { uid: "itm_00017", parent: "cat_010", path: "3.2.1", level: 4, type: "atom", slug: "vnedrenie-json-ld-schema-org", title: "Внедрение семантической микроразметки JSON-LD (@graph + Speakable)", price: 25000 },
  { uid: "itm_00019", parent: "cat_010", path: "3.2.2", level: 4, type: "atom", slug: "audit-vidimosti-brenda-v-llm", title: "Аудит упоминаний бренда в нейропоиске (Share of Model) и устранение галлюцинаций", price: 28000 },
  { uid: "cat_011", parent: "dom_03", path: "3.3", level: 2, type: "category", slug: "kontekstnaya-reklama-yandeks-direkt", title: "Контекстная реклама в Яндекс Директ и РСЯ", price: 35000 },
  { uid: "itm_00020", parent: "cat_011", path: "3.3.1", level: 4, type: "atom", slug: "zapusk-i-vedenie-yandeks-direkt", title: "Настройка и ведение поисковых кампаний и РСЯ в Яндекс Директ", price: 35000 },
  { uid: "itm_00021", parent: "cat_011", path: "3.3.2", level: 4, type: "atom", slug: "tovarnaya-galereya-i-master-kampaniy", title: "Товарная галерея, фиды YML и ретаргетинг в Яндекс Директ", price: 30000 },
  { uid: "cat_012", parent: "dom_03", path: "3.4", level: 2, type: "category", slug: "targetirovannaya-reklama-vk-tg", title: "Таргетированная реклама в VK Реклама и Telegram Ads", price: 35000 },
  { uid: "itm_00023", parent: "cat_012", path: "3.4.1", level: 4, type: "atom", slug: "targetirovannaya-reklama-vk-reklama", title: "Запуск и оптимизация таргетированной рекламы в VK Реклама", price: 35000 },
  { uid: "itm_00024", parent: "cat_012", path: "3.4.2", level: 4, type: "atom", slug: "zapusk-reklamy-telegram-ads", title: "Настройка и ведение официальной рекламы в Telegram Ads", price: 40000 },
  { uid: "itm_00025", parent: "cat_012", path: "3.4.3", level: 4, type: "atom", slug: "audit-reklamnyh-kabinetov", title: "Глубокий аудит действующих рекламных кабинетов (Директ / VK / TG)", price: 25000 },
];

export const TAXONOMY_ITEMS_PART_2: RawTaxonomyItem[] = [
  // Домен 4: Контент-продакшн и дизайн
  { uid: "cat_016", parent: "dom_04", path: "4.1", level: 2, type: "category", slug: "brend-dizayn-i-prezentacii", title: "Фирменный стиль, дизайн презентаций КП и рекламных креативов", price: 30000 },
  { uid: "itm_00038", parent: "cat_016", path: "4.1.1", level: 4, type: "atom", slug: "dizayn-prezentacii-kp-i-marketing-kita", title: "Дизайн продающей презентации КП и маркетинг-кита (PDF + Figma)", price: 30000 },
  { uid: "itm_00039", parent: "cat_016", path: "4.1.2", level: 4, type: "atom", slug: "komplekt-reklamnyh-kreativov", title: "Разработка комплекта рекламных баннеров и мастер-шаблонов", price: 25000 },
  { uid: "cat_017", parent: "dom_04", path: "4.2", level: 2, type: "category", slug: "kopirayting-keysy-i-tone-of-voice", title: "Экспертный копирайтинг, продающие кейсы и Tone of Voice", price: 25000 },
  { uid: "itm_00042", parent: "cat_017", path: "4.2.1", level: 4, type: "atom", slug: "prototip-lendinga-i-prodavayushchie-teksty", title: "Смысловой прототип лендинга и продающие тексты по методу JTBD", price: 28000 },
  { uid: "itm_00043", parent: "cat_017", path: "4.2.2", level: 4, type: "atom", slug: "razrabotka-tone-of-voice-redpolitiki", title: "Разработка Tone of Voice и редполитики бренда для команды и ИИ", price: 25000 },
  { uid: "cat_018", parent: "dom_04", path: "4.3", level: 2, type: "category", slug: "foto-i-videoprodakshn-reels", title: "Коммерческий видеопродакшн, Reels/Shorts и предметная съёмка", price: 45000 },
  { uid: "itm_00040", parent: "cat_018", path: "4.3.1", level: 4, type: "atom", slug: "paketnyy-prodakshn-reels-shorts", title: "Пакетный продакшн экспертных Reels / Shorts (сценарии + съёмка + монтаж)", price: 45000 },

  // Домен 5: SMM, репутация (SERM) и PR
  { uid: "cat_019", parent: "dom_05", path: "5.1", level: 2, type: "category", slug: "smm-vedenie-telegram-i-vk", title: "Комплексное SMM-ведение Telegram-каналов и сообществ ВКонтакте", price: 35000 },
  { uid: "itm_00044", parent: "cat_019", path: "5.1.1", level: 4, type: "atom", slug: "upakovka-i-vedenie-telegram-kanala", title: "Упаковка и ежемесячное ведение экспертного Telegram-канала под ключ", price: 35000 },
  { uid: "itm_00045", parent: "cat_019", path: "5.1.2", level: 4, type: "atom", slug: "vedenie-soobshchestva-vkontakte", title: "Контент-маркетинг и ведение бизнес-сообщества ВКонтакте", price: 35000 },
  { uid: "cat_020", parent: "dom_05", path: "5.2", level: 2, type: "category", slug: "serm-geoservisy-i-reputaciya", title: "Управление репутацией (SERM) и продвижение на Яндекс Картах / 2ГИС", price: 25000 },
  { uid: "itm_00052", parent: "cat_020", path: "5.2.1", level: 4, type: "atom", slug: "prodvizhenie-na-yandeks-kartah-i-2gis", title: "Оптимизация карточек и вывод в ТОП на Яндекс Картах, 2ГИС и ПроДокторов", price: 25000 },

  // Домен 6: Конверсия (CRO) и CRM-маркетинг
  { uid: "cat_021", parent: "dom_06", path: "6.1", level: 2, type: "category", slug: "crm-marketing-i-voronki-messendzherov", title: "CRM-маркетинг, автоворонки в Telegram/WhatsApp и реанимация базы", price: 30000 },
  { uid: "itm_00056", parent: "cat_021", path: "6.1.1", level: 4, type: "atom", slug: "avtovoronka-progreva-v-telegram", title: "Сборка чат-бота и автоворонки прогрева с лид-магнитом в Telegram", price: 30000 },
  { uid: "cat_022", parent: "dom_06", path: "6.2", level: 2, type: "category", slug: "cro-ux-audit-i-ab-testirovanie", title: "Оптимизация конверсии сайта (CRO), UX-аудит и A/B-тестирование", price: 28000 },
  { uid: "itm_00057", parent: "cat_022", path: "6.2.1", level: 4, type: "atom", slug: "glubokiy-ux-cro-audit-sayta", title: "Глубокий UX/CRO-аудит сайта по Вебвизору с прототипом правок", price: 28000 },
  { uid: "itm_00058", parent: "cat_022", path: "6.2.2", level: 4, type: "atom", slug: "ab-testirovanie-i-rost-konversii", title: "Спринт A/B-тестирования офферов и форм захвата для роста конверсии", price: 35000 },

  // Домен 7: AI-агенты (RAG), n8n и BI-аналитика
  { uid: "cat_024", parent: "dom_07", path: "7.1", level: 2, type: "category", slug: "skvoznaya-bi-analitika-i-roistat", title: "Сквозная BI-аналитика и дашборды окупаемости (ROMI)", price: 45000 },
  { uid: "itm_00064", parent: "cat_024", path: "7.1.1", level: 4, type: "atom", slug: "nastroyka-skvoznoy-analitiki-i-bi", title: "Внедрение сквозной аналитики (Реклама → CRM → Оплаты) и дашборда в DataLens", price: 45000 },
  { uid: "cat_025", parent: "dom_07", path: "7.2", level: 2, type: "category", slug: "ai-agenty-rag-i-avtomatizaciya-n8n", title: "AI-консультанты (RAG), нейропродавцы и автоматизация n8n", price: 45000 },
  { uid: "itm_00067", parent: "cat_025", path: "7.2.1", level: 4, type: "atom", slug: "razrabotka-rag-ai-konsultanta", title: "Разработка и обучение RAG AI-консультанта по базе знаний компании 24/7", price: 50000 },
  { uid: "itm_00068", parent: "cat_025", path: "7.2.2", level: 4, type: "atom", slug: "avtomatizaciya-processov-v-n8n", title: "Связка CRM, мессенджеров и AI-агентов через воркфлоу в n8n", price: 35000 },
  { uid: "itm_00069", parent: "cat_025", path: "7.2.3", level: 4, type: "atom", slug: "ai-kontrol-kachestva-zvonkov-otdela-prodazh", title: "AI-аналитика звонков и переписок отдела продаж по чек-листу в CRM", price: 40000 },
  { uid: "itm_00070", parent: "cat_025", path: "7.2.4", level: 4, type: "atom", slug: "multiagentnyy-ai-kontent-payplayn", title: "Мультиагентный AI-пайплайн генерации статей и постов по Tone of Voice", price: 35000 },
];

export async function seedFullTaxonomy(prisma: PrismaClient) {
  const all = [...TAXONOMY_ITEMS_PART_1, ...TAXONOMY_ITEMS_PART_2];
  for (const item of all) {
    await prisma.taxonomyNode.upsert({
      where: { uid: item.uid },
      update: {
        title: item.title,
        slug: item.slug,
        startPriceRub: item.price,
        treePath: item.path,
        primaryParentUid: item.parent,
      },
      create: {
        uid: item.uid,
        primaryParentUid: item.parent,
        treePath: item.path,
        level: item.level,
        nodeType: item.type,
        slug: item.slug,
        title: item.title,
        semanticSummary: `${item.title}. Внедрение по стандарту MIT3 с фиксацией артефакта и KPI.`,
        startPriceRub: item.price,
      },
    });
  }
  console.log(`Seeded ${all.length} taxonomy categories & services.`);
}
