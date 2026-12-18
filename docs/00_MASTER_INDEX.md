
Мастер-индекс библиотеки стандартов mit3 (версия v3 — 92+ документа)

Системное правило для AI-агента (GitHub Copilot):
Запрещено загружать все файлы стандарта в контекст одновременно. Перед изменением кода, схемы БД или конфигурации агент обязан найти свой домен в таблице ниже, открыть только профильный Setup_Guide_v3.pdf или Runbook_Guide_v3.pdf (файлы .xlsx используются человеком для аудита, для агента приоритетны .pdf и .md) и строго следовать их спецификациям.

Сводные архитектурные документы платформы (Серия 00_* и Маркетинг)

Базовые документы экосистемы mit3 — читать при проектировании архитектуры, распределении ролей и работе с витриной услуг.

Направление	Файлы в docs/	Триггер чтения для агента
Матрица ролей команды
	00_Team_Roles_Responsibility_Matrix.pdf (аудит: .xlsx)	Распределение зон ответственности, RBAC-роли, регламенты
Архитектура Ядра и 6 Пресетов
	00_Core_vs_Modules_Architecture_v3.pdf
00_File_Architecture_v3.pdf
00_6_Presets_Architecture_and_Runbook_v3.pdf	Любое изменение структуры файлов, базового ядра или логики 6 пресетов (landing, services, corporate, portal, store, ecommerce)
Витрина услуг и каталог маркетинга
	mit3-services-showcase-architecture.pdf	Разработка 4-уровневого дерева услуг /services/marketing, витрины Solutions и карточек подуслуг
Реестр маркетингового стандарта и телеметрия
	mit3-marketing-standard-v3-registry.pdf	Внедрение чек-листов маркетинга v3, /api/hub/ingest, стоп-кранов бюджета и Runbook P1–P4


Раздел I. Инфраструктура, Надёжность и DevOps (Файлы 01–16)

Применять при работе с Dockerfile, docker-compose, CI/CD-пайплайнами, мониторингом /api/health и резервным копированием.

№	Направление	Комплект файлов (Аудит / Гайд / Runbook)	Триггер чтения для агента
1
	Серверная инфраструктура и ресурсы	01_Server_Infra_Resources_Audit_Checklist_v3.xlsx
02_Setup_Guide_v3.pdf
03_Runbook_Table_v3.xlsx
04_Runbook_Guide_v3.pdf	Настройка Docker-контейнеров, лимитов памяти/CPU, Nginx/Caddy
2
	CI/CD и автоматизация деплоя	05_CICD_Deploy_Audit_Checklist_v3.xlsx
06_Setup_Guide_v3.pdf
07_Runbook_Table_v3.xlsx
08_Runbook_Guide_v3.pdf	Изменение .github/workflows/*, скриптов сборки и деплоя
3
	Наблюдаемость системы (Observability & SRE)	09_Observability_SRE_Audit_Checklist_v3.xlsx
10_Setup_Guide_v3.pdf
11_Runbook_Table_v3.xlsx
12_Runbook_Guide_v3.pdf	Реализация /api/health, логирования, алертов и метрик
4
	Резервное копирование и Disaster Recovery	13_Backup_Disaster_Recovery_Audit_Checklist_v3.xlsx
14_Setup_Guide_v3.pdf
15_Runbook_Table_v3.xlsx
16_Runbook_Guide_v3.pdf	Скрипты бэкапа PostgreSQL и восстановления после сбоев


Раздел II. Безопасность, Данные и Правовое соответствие (Файлы 17–32)

Обязательно читать при настройке защиты сервера, OWASP, авторизации, ролей RBAC, а также форм и рассылок по законам РФ (152-ФЗ, 38-ФЗ).

№	Направление	Комплект файлов (Аудит / Гайд / Runbook)	Триггер чтения для агента
5
	Защита контура сервера (Server Hardening)	17_Server_Hardening_Audit_Checklist_v3.xlsx
18_Setup_Guide_v3.pdf
19_Runbook_Table_v3.xlsx
20_Runbook_Guide_v3.pdf	Настройка сетевой безопасности, портов, SSL/TLS, заголовков
6
	Безопасность приложения (AppSec / OWASP)	21_AppSec_OWASP_Audit_Checklist_v3.xlsx
22_Setup_Guide_v3.pdf
23_Runbook_Table_v3.xlsx
24_Runbook_Guide_v3.pdf	Защита API-роутов, rate-limiting, CSP, защита от XSS/CSRF/SQLi
7
	Аутентификация, сессии и права (IAM / RBAC)	25_IAM_RBAC_Auth_Audit_Checklist_v3.xlsx
26_Setup_Guide_v3.pdf
27_Runbook_Table_v3.xlsx
28_Runbook_Guide_v3.pdf	Изменение Auth.js / NextAuth, сессий, middleware и ролей доступа
8
	Комплаенс РФ (152-ФЗ, 38-ФЗ, Роскомнадзор)	29_Compliance_RF_152FZ_Audit_Checklist_v3.xlsx
30_Setup_Guide_v3.pdf
31_Runbook_Table_v3.xlsx
32_Runbook_Guide_v3.pdf	Любые формы ввода ПДн, чекбоксы согласий, локализация БД в РФ, маркировка рекламы erid


Раздел III. Архитектура, База данных и Продуктовые модули (Файлы 33–68)

Применять при разработке схемы БД, админки, квизов, локализации, S3-хранилища, оптимизации скорости, PWA и Личного кабинета.

№	Направление	Комплект файлов (Аудит / Гайд / Runbook)	Триггер чтения для агента
9
	Архитектура БД и миграции PostgreSQL	33_Database_Migrations_Audit_Checklist_v3.xlsx
34_Setup_Guide_v3.pdf
35_Runbook_Table_v3.xlsx
36_Runbook_Guide_v3.pdf	Любое редактирование prisma/schema.prisma, миграции, seed*.ts
10
	Админ-панель и управление контентом (/admin)	37_Admin_CMS_Control_Audit_Checklist_v3.xlsx
38_Setup_Guide_v3.pdf
39_Runbook_Table_v3.xlsx
40_Runbook_Guide_v3.pdf	Разработка разделов /admin, CRUD-интерфейсов управления контентом
11
	Калькуляторы, квизы и конверсионные формы	41_Calculators_Quizzes_Forms_Audit_Checklist_v3.xlsx
42_Setup_Guide_v3.pdf
43_Runbook_Table_v3.xlsx
44_Runbook_Guide_v3.pdf	Вёрстка и логика многошаговых квизов, калькуляторов сметы и форм захвата
12
	Локализация и мультиязычность (i18n)	45_Localization_i18n_Audit_Checklist_v3.xlsx
46_Setup_Guide_v3.pdf
47_Runbook_Table_v3.xlsx
48_Runbook_Guide_v3.pdf	Работа со словарями, форматированием дат/валют (₽) и локалями
13
	Файловое хранилище и медиа-конвейер (S3 РФ)	49_S3_Storage_Media_Audit_Checklist_v3.xlsx
50_Setup_Guide_v3.pdf
51_Runbook_Table_v3.xlsx
52_Runbook_Guide_v3.pdf	Загрузка изображений/видео/PDF, интеграция с российским S3
14
	Скорость загрузки и Core Web Vitals	53_Performance_WebVitals_Audit_Checklist_v3.xlsx
54_Setup_Guide_v3.pdf
55_Runbook_Table_v3.xlsx
56_Runbook_Guide_v3.pdf	Оптимизация next/image, шрифтов, бандла, кэширования и LCP/CLS
15
	PWA, Offline-режим и мобильный опыт	57_PWA_Offline_Mobile_Audit_Checklist_v3.xlsx
58_Setup_Guide_v3.pdf
59_Runbook_Table_v3.xlsx
60_Runbook_Guide_v3.pdf	Конфигурация Service Worker / Serwist, манифест, нижнее меню (5 вкладок)
16
	Личный кабинет клиента (ЛК)	61_Client_Cabinet_Audit_Checklist_v3.xlsx
62_Setup_Guide_v3.pdf
63_Runbook_Table_v3.xlsx
64_Runbook_Guide_v3.pdf	Разработка модулей Личного кабинета клиента, статусов заказов и документов
17
	UI/UX полировка и Доступность (A11y)	65_UI_UX_A11y_Audit_Checklist_v3.xlsx
66_Setup_Guide_v3.pdf
67_Runbook_Table_v3.xlsx
68_Runbook_Guide_v3.pdf	Создание UI-компонентов, адаптивность, клавиатурная навигация, контраст


Раздел IV. Маркетинг, Связь, Платежи и Аналитика (Файлы 69–80, 85–92)

Применять при настройке интеграции с CRM, SEO/GEO-разметки, Яндекс Метрики, рассылок и приёма онлайн-оплат по 54-ФЗ.

№	Направление	Комплект файлов (Аудит / Гайд / Runbook)	Триггер чтения для агента
18
	Маршрутизация лидов и CRM	69_Lead_Routing_CRM_Audit_Checklist_v3.xlsx
70_Setup_Guide_v3.pdf
71_Runbook_Table_v3.xlsx
72_Runbook_Guide_v3.pdf	Отправка заявок в CRM, вебхуки, статусы MQL/SQL/CLOSED, SLA 15 мин
19
	Техническое SEO, Schema.org и /llms.txt	73_SEO_GEO_Schema_Audit_Checklist_v3.xlsx
74_Setup_Guide_v3.pdf
75_Runbook_Table_v3.xlsx
76_Runbook_Guide_v3.pdf	generateMetadata, JSON-LD (Service, FAQPage, BreadcrumbList), /llms.txt, Answer-First
20
	Веб-аналитика и сквозная атрибуция	77_Web_Analytics_Attribution_Audit_Checklist_v3.xlsx
78_Setup_Guide_v3.pdf
79_Runbook_Table_v3.xlsx
80_Runbook_Guide_v3.pdf	Проброс _ym_uid, yclid, UTM, трекинг Telegram/WhatsApp, оффлайн-конверсии
21
	Транзакционная почта и шлюзы связи	85_Mail_Gateways_Audit_Checklist_v3.xlsx
86_Setup_Guide_v3.pdf
87_Runbook_Table_v3.xlsx
88_Runbook_Guide_v3.pdf	Настройка SMTP, Telegram-уведомлений, List-Unsubscribe, автовыдача лид-магнитов
22
	Платёжный контур и 54-ФЗ	89_Payment_54FZ_Audit_Checklist_v3.xlsx
90_Setup_Guide_v3.pdf
91_Runbook_Table_v3.xlsx
92_Runbook_Guide_v3.pdf	Интеграция эквайринга (ЮKassa / Т-Банк / СБП), онлайн-чеки 54-ФЗ, валидация ИНН


Раздел V. Обеспечение качества (Файлы 81–84)

Применять при написании тестов и настройке проверок качества перед слиянием Pull Request.

№	Направление	Комплект файлов (Аудит / Гайд / Runbook)	Триггер чтения для агента
23
	Автоматизированное тестирование и QA	81_QA_CICD_Gates_Audit_Checklist_v3.xlsx
82_Setup_Guide_v3.pdf
83_Runbook_Table_v3.xlsx
84_Runbook_Guide_v3.pdf	Написание unit/e2e-тестов (Vitest / Playwright), проверки typecheck и линтеров


Протокол работы агента (Обязательный чек-лист перед завершением задачи)

1. Точечное чтение: Прочитаны только профильные Setup_Guide_v3.pdf / Runbook_Guide_v3.pdf (не более 2–3 файлов за задачу) по таблице выше.
2. Строгая типизация: В коде отсутствуют any, @ts-ignore и утечки серверных модулей (prisma, env) в клиентские компоненты.
3. Комплаенс РФ (Направление 8): Все формы содержат раздельные неактивные чекбоксы (152-ФЗ и 38-ФЗ), логирование согласий и проброс _ym_uid / UTM (Направление 20).
4. Безопасность БД (Направление 9): Миграции не удаляют данные, а seed-скрипты используют идемпотентный upsert.
5. Отказоустойчивость (Направления 1, 3): Эндпоинт /api/health отвечает со статусом 200, а папка docs/ исключена из продакшн-образа в .dockerignore.