# SKILL: Метрики пилота baltexx.ru и Unified MetricSnapshot

1. Использовать существующую модель `MetricSnapshot`; не создавать отдельную таблицу или миграцию для dashboard Этапа 2.
2. Для ручного ввода в `/workspace/cp` разрешён только `sourceTag: "manual_cp"`.
3. Для импорта через `/api/webhooks/metrics` разрешён только `sourceTag: "n8n_webhook"`.
4. Пилотные ключи метрик:
   - `visits` — визиты Яндекс Метрики;
   - `applications` — заявки/конверсии;
   - `yandex_position` — средняя позиция в Яндекс;
   - `google_position` — средняя позиция в Google;
   - `geo_visibility` — индикатор GEO-цитирования, `0..100`.
5. Сохранить backward compatibility с существующими seed-ключами:
   `geo_index`, `qualified_leads`, `cpl_rub`, `dialogs_count`, `avg_response_sec`.
6. `metricValue` не может быть отрицательным. Позиции Яндекс/Google ограничены `1..100`, GEO-метрики — `0..100`.
7. Запись датируется сервером либо явно валидированным `recordedAt`, который не может быть более чем на 5 минут в будущем.
8. Dashboard читает snapshots только внутри выбранного `workspaceId` и привязку tenant проверяет на сервере.
9. 4 KPI dashboard:
   - визиты;
   - заявки;
   - средняя позиция Яндекс;
   - средняя позиция Google/GEO по одному принятию команды пилота.
10. График строится только по временным рядам `visits` и `applications`, позиции выводятся отдельной таблицей по Яндекс/Google/GEO.
11. Для отсутствующих данных использовать Empty-состояние, а не ноль без пояснения; для ошибки запроса — Error-состояние.
12. Для UI использовать только замороженные Ultramarine-токены, `tabular-nums` и touch-target ≥44px.
