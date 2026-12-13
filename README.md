# Места́ · рекламные ролики

Шесть готовых видео для [mesta.city](https://mesta.city/), от вертикального ролика «Чей-то план на вечер» до трёх версий в горизонтальном формате. В основе сюжета [история о качелях на берегу озера у метро «Озерки»](https://mesta.city/p/60).

[![Смотреть Pixel RPG на Google Диске — Макс и Рита на качелях у озера](paper-domino/pixel-rpg/poster.jpg)](https://drive.google.com/file/d/178aARrFA6Y9rAQC3iaRpwOVt94aDBwsc/view?usp=drivesdk)

## Готовые видео

Нажмите на название, чтобы посмотреть ролик в Google Диске. Войдите в Google с аккаунтом, у которого есть доступ к [папке с видео](https://drive.google.com/drive/folders/1-GIFMnWzIbvxfXRtPRRTqsbAy5nedmmd). Доступ к приватному репозиторию и к Диску выдаётся отдельно.

| Смотреть на Google Диске | Скачать с GitHub | Формат | Длина | Материалы |
|---|---|---|---:|---|
| [▶ Pixel RPG](https://drive.google.com/file/d/178aARrFA6Y9rAQC3iaRpwOVt94aDBwsc/view?usp=drivesdk) | [MP4 · 13,0 МБ](export/Актуальная%20реклама%20—%20Pixel%20RPG.mp4?raw=true) | 1920 × 1080 · 60 fps | 30 с | [Графика и музыка](paper-domino/pixel-rpg/README.md) |
| [▶ Манга](https://drive.google.com/file/d/1IXdxrJvx52_WJ6dqFt5NS8YCjwbVuqWL/view?usp=drivesdk) | [MP4 · 222,5 МБ](export/Актуальная%20реклама%20—%20Манга.mp4?raw=true) | 1920 × 1080 · 60 fps | 30 с | [Иллюстрации и монтаж](paper-domino/manga/README.md) |
| [▶ Манга · лёгкая копия](https://drive.google.com/file/d/15sQlZa938rbUTfWjAE5hsGyIT8d7CHTf/view?usp=drivesdk) | [MP4 · 46,4 МБ](export/Актуальная%20реклама%20—%20Манга%20%28лёгкая%29.mp4?raw=true) | 1920 × 1080 · 60 fps | 30 с | [Сценарий](paper-domino/manga/TREATMENT.md) |
| [▶ Бумажный город и домино](https://drive.google.com/file/d/1rsUubUBKYGVxZJVkZzAVT4Bc1nYeffO_/view?usp=drivesdk) | [MP4 · 116,2 МБ](export/Актуальная%20реклама.mp4?raw=true) | 1920 × 1080 · 60 fps | 30 с | [Сцены и физика](paper-domino/README.md) |
| [▶ Чей-то план на вечер](https://drive.google.com/file/d/1E_TjEdSG9XoFroiLBILGMVMR4hWv-PqE/view?usp=drivesdk) | [MP4 · 45,3 МБ](export/mesta-city.mp4?raw=true) | 1080 × 1920 · 30 fps | 20 с | [Вертикальная версия](film/README.md) |
| [▶ Чей-то план на вечер · мобильная копия](https://drive.google.com/file/d/1db1kptOdUrrmdrif9kDgpEwz75B0P0ZM/view?usp=drivesdk) | [MP4 · 8,9 МБ](export/mesta-city-mobile.mp4?raw=true) | 1080 × 1920 · 30 fps | 20 с | [Проверка экспорта](film/REVIEW.md) |

Для просмотра «Манги» и «Бумажного города» на Диске подготовлены более компактные копии с исходным звуком, 1920 × 1080 и 60 кадрами/с. В столбце «Скачать с GitHub» лежат оригинальные MP4.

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
