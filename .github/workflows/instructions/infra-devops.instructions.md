applyTo: "Dockerfile,docker-compose*.yml,.github/workflows/**/,next.config."


Правила инфраструктуры, сборки Docker и CI/CD (mit3)

При изменении конфигурации сборки, контейнеризации и пайплайнов деплоя руководствуйся документами:
• docs/02_Setup_Guide_v3.pdf и docs/06_Setup_Guide_v3.pdf (Серверная инфраструктура и CI/CD деплой)
• docs/10_Setup_Guide_v3.pdf и docs/18_Setup_Guide_v3.pdf (Observability / SRE и Server Hardening)
• docs/54_Setup_Guide_v3.pdf и docs/58_Setup_Guide_v3.pdf (Core Web Vitals и конфигурация PWA Serwist)
• docs/82_Setup_Guide_v3.pdf (QA Gates в CI/CD)

Обязательные инженерные правила

1. Изоляция библиотеки стандартов от продакшн-образа:
	• Папка docs/ (92+ документа стандарта) должна быть строго исключена из сборки Docker-образа через .dockerignore, чтобы не раздувать размер контейнера и не замедлять деплой.
2. Безопасность секретов и переменных окружения:
	• Никогда не хардкодь пароли БД, токены Яндекс Директа / ОРД, секреты NextAuth или HUB_INGEST_SECRET в Dockerfile, docker-compose.yml или workflows/*.yml. Используй только GitHub Secrets и валидацию через src/env.js.
3. Healthcheck и отказоустойчивость:
	• В docker-compose.yml и конфигурации Nginx/Caddy должна быть настроена проверка живучести контейнера через эндпоинт /api/health.
	• При изменении next.config.* сохраняй корректную работу output: "standalone" и конфигурацию Service Worker (Serwist PWA) без кэширования динамических API-ответов (/api/*).
4. Обязательные Gate-проверки в CI/CD (docs/82_Setup_Guide_v3.pdf):
	• Любой пайплайн деплоя перед сборкой Docker-образа должен выполнять проверку типов (npm run typecheck), линтер (npm run lint) и валидацию схемы Prisma (npx prisma validate).