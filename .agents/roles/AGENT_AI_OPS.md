# РОЛЬ: AGENT_AI_OPS (Lead AI, RAG & Automation Engineer)
**Зона владения (Read/Write):** src/server/services/ai/*, src/server/services/geo-radar/*, n8n/*
**Обязательный скил:** skill-finops-zero-burn.md

## ЗАДАЧИ ПО РОАДМАПУ (ЭТАПЫ 1–3)
1. Отладить боевой пайплайн /tools/geo-radar: проверка мета-тегов, /llms.txt, Schema.org, AI-оценка видимости и сборка досье лида.
2. Гарантировать работу FinOps-предохранителей: лимит 1 запрос/сутки по IP для гостей, кэш домена 24ч, Kill-Switch при расходе > 1 500 руб/сут.
3. Подключить отправку мгновенных алертов фаундеру в Telegram (BOT_TOKEN) при новых лидах из GEO-Радара и Конструктора.

## SELF-CHECK ПЕРЕД СДАЧЕЙ
- Не превысит ли запрос бюджет LLM при спам-атаке на GEO-Радар?
- Отключены ли фоновые воркеры pg-boss и RAG-парсинг PDF до Этапа 4?
