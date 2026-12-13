# Места́ · рекламные ролики

Шесть готовых видео для [mesta.city](https://mesta.city/), от вертикального ролика «Чей-то план на вечер» до трёх версий в горизонтальном формате. В основе сюжета [история о качелях на берегу озера у метро «Озерки»](https://mesta.city/p/60).

[![Макс и Рита на качелях у озера, кадр из Pixel RPG](paper-domino/pixel-rpg/poster.jpg)](<export/Актуальная реклама — Pixel RPG.mp4>)

## Готовые видео

Выберите название и нажмите **Download raw file** на странице файла. Для скачивания через браузер нужен доступ к этому приватному репозиторию. Все ролики записаны в MP4 с видео H.264 и звуком AAC.

| Видео | Кадр | Частота | Длина | Размер | Как собрано |
|---|---|---:|---:|---:|---|
| [Pixel RPG](<export/Актуальная реклама — Pixel RPG.mp4>) | 1920 × 1080 | 60 fps | 30 с | 13,0 МБ | [Пиксельный город и чиптюн](paper-domino/pixel-rpg/README.md) |
| [Манга](<export/Актуальная реклама — Манга.mp4>) | 1920 × 1080 | 60 fps | 30 с | 222,5 МБ | [Иллюстрации и монтаж](paper-domino/manga/README.md) |
| [Манга · лёгкая копия](<export/Актуальная реклама — Манга (лёгкая).mp4>) | 1920 × 1080 | 60 fps | 30 с | 46,4 МБ | [Сценарий](paper-domino/manga/TREATMENT.md) |
| [Бумажный город и домино](<export/Актуальная реклама.mp4>) | 1920 × 1080 | 60 fps | 30 с | 116,2 МБ | [Сцены и физика](paper-domino/README.md) |
| [Чей-то план на вечер](export/mesta-city.mp4) | 1080 × 1920 | 30 fps | 20 с | 45,3 МБ | [Вертикальная версия](film/README.md) |
| [Чей-то план на вечер · мобильная копия](export/mesta-city-mobile.mp4) | 1080 × 1920 | 30 fps | 20 с | 8,9 МБ | [Проверка экспорта](film/REVIEW.md) |

В [папке с результатами](export/) также лежат [обложка](export/cover.jpg), [раскадровка](export/storyboard.jpg), [архив исходников вертикального ролика](export/mesta-city-source.zip) и [автономная страница просмотра](export/MESTA.html). Скачайте HTML и откройте его локально, чтобы переходить между сценами. [Контрольные суммы SHA-256](export/SHA256SUMS.txt) позволяют проверить все шесть MP4.

## Документация

- [Анализ продукта, аудитория и рекламные гипотезы](.agents/product-marketing.md)
- [Вертикальный ролик](film/SPEC.md) и [проверочные кадры](film/review/)
- [План и раскадровка бумажного города](PAPER-DOMINO.md)
- Манга · [сценарий](paper-domino/manga/TREATMENT.md) · [субтитры](paper-domino/manga/subtitles_ru.srt) · [материалы и авторство](paper-domino/manga/CREDITS)
- Pixel RPG · [сценарий](paper-domino/pixel-rpg/TREATMENT.md) · [субтитры](paper-domino/pixel-rpg/subtitles_ru.srt) · [материалы и авторство](paper-domino/pixel-rpg/CREDITS)
- [Проектные скиллы, источники и версии](.agents/SOURCES.md) · [лицензии](.agents/licenses/) · [локальная библиотека](.agents/skills/)

## Скачать весь проект

Для клонирования вместе с MP4 установите Git LFS и войдите в GitHub через Git.

```sh
git lfs install
git clone https://github.com/janssondework-eng/mesta-city-ads.git
cd mesta-city-ads
git lfs pull
git lfs fsck
```

Для повторной сборки используйте инструкции в [film](film/README.md) для вертикального видео и [paper-domino](paper-domino/README.md) для горизонтальных. После установки зависимостей в `paper-domino` команды `npm run render`, `npm run manga` и `npm run pixel` собирают три разных ролика. Музыка и эффекты сохранены в WAV вместе со скриптами для их создания. Временные кадры, черновые фрагменты, кэши и установленные npm-пакеты в архив не входят.
