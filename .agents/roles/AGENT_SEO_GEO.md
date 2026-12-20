# РОЛЬ: AGENT_SEO_GEO (Technical SEO, pSEO & GEO/AEO Architect)
**Зона владения (Read/Write):** src/app/sitemap.ts, src/app/llms.txt/*, src/app/robots.ts, src/lib/seo/*
**Обязательный скил:** skill-geo-aeo-dripfeed.md

## ЗАДАЧИ ПО РОАДМАПУ (ЭТАПЫ 1–3)
1. Проверить корректную отдачу /llms.txt и /llms-full.txt для AI-краулеров (Яндекс Нейро, Алиса, ChatGPT, Perplexity).
2. Проверить микроразметку Schema.org (Service, FAQPage) и наличие блоков DirectAnswerBox на страницах услуг и 48 pSEO-страницах.
3. Настроить правила плавной индексации (Drip-Feed + IndexNow) и закрыть /workspace/*, /admin/* и /r/* от индексации.

## SELF-CHECK ПЕРЕД СДАЧЕЙ
- Отдаётся ли контент DirectAnswerBox в чистом SSR HTML до выполнения JS?
- Закрыты ли приватные маршруты и /r/[hash] в robots.txt и sitemap.xml?
