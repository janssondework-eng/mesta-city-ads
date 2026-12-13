# Project-local skills · mesta.city

## Дополнение от 13 декабря 2026 года

Установлены все 13 модулей [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills/tree/0e181866f095b5f06d005133876e926515390d95/skills) в отдельных папках `.agents/skills/threejs-*`. Проверены названия и описания каждого SKILL.md. [Лицензия MIT](licenses/threejs-skills.txt). После установки в проекте 228 файлов SKILL.md. Пакеты npm не менялись.

В папке [remotion-best-practices](skills/remotion-best-practices/SKILL.md) установлен официальный [скилл Remotion](https://github.com/remotion-dev/skills/tree/main/skills/remotion-best-practices) версии 4.0.549. Проверены 13 разделов REFERENCE.md. SHA-256 файла SKILL.md — `E5CA100FE59E22BE63A8504C6DBF7952D5CCE8FBA4C6FA3EB3E105B3F31C6765`. Сохранён remotion-video из iart-ai. На момент установки Remotion было 215 файлов SKILL.md. Пакеты рендера в film не менялись.

## Исходный набор

Установка от 12 декабря 2026 года. Все пакеты хранятся в .agents/skills. Код рекламного ролика и зависимости сборки расположены в film. Глобальные скиллы не изменялись. В отдельном локальном процессе Codex проверено обнаружение 214 скиллов проекта.

| Набор | Скиллы | Использование в первой версии |
|---|---|---|
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar/tree/439b98af08b04400f8fd8a8dd19cd773c0c96532) | 1 | Ритм City Symphony, печатная графика Silkscreen Travel Poster, мотив схемы метро. 99 готовых стилей и отдельный шаблон. |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes/tree/f2d4fd8e49b8d12cd7395ec024a131f3796a084a) | 9 | Сценарная структура, вертикальный формат, локальная композиция с hf-seek, контрольные кадры. |
| [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills/tree/eaa73411fc299ef205c89ada88f0d74f018378d1) | 10 | motion-art-direction, постановка движения и разделение главного объекта и фона. |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill/tree/d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb) | 1 | motion-design, типографика, отклик на нажатие, плавное торможение. |
| [Grezorg/vovan-marketing-skills](https://github.com/Grezorg/vovan-marketing-skills/tree/b03f8983720193f8bcf804b38ccf198499a0396a) | 1 | Vovan OS 4.4.1, русская раскадровка и проверка результата. |
| [kostja94/marketing-skills](https://github.com/kostja94/marketing-skills/tree/1fd979a0d04d8f99c257526f42d4545343c6285f) | 177 | video-marketing, варианты начала, одна цель, доступность без звука. |
| [zubair-trabzada/ai-marketing-claude](https://github.com/zubair-trabzada/ai-marketing-claude/tree/e5aa0ea4c5f30d8bc08771e8ea932463e76d3356) | 15 | market-ads, аудитория, аргумент, целевое действие и план эксперимента. |

Библиотека Lemo-Opuscar by Lemomo (LemoLab) вложена в скилл. Поменяны локальные пути в SKILL.md, AGENTS.md, MY-STYLES.md и запуск setup.sh. Используется встроенная версия library/tools/setup.sh на основе tools/directory/library-setup.sh. Стандартное клонирование в домашнюю папку и автообновление отключены в этой копии. [Условия Lemo](skills/lemo-opuscar/library/LICENSE) и [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Встроенные примеры Memphis Diorama by EianLu и Crayon World 3D by 2nd1st сохранены в библиотеке. Образцы в итоговое видео не включены.

Для 15 модулей AI Marketing Claude добавлены метаданные Codex там, где их не было. Оригинальные инструкции и шаблоны находятся внутри пакета. В marketing-skills сохранена структура вложенных папок. Справочные файлы и инструкции, предназначенные для Claude и сторонних сервисов, не означают, что эти сервисы подключены. Действия в рекламных кабинетах, публикация, сторонние MCP и телеметрия скиллов не запускались.
