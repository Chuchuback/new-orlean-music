Фотографии для карточек артистов

Список файлов и источников (Wikimedia Commons) хранится в photo_manifest.json.
Скрипт download_photos.py скачивает их в эту папку как photos/<id>.<расширение>:

    cd nola-music
    python3 download_photos.py
    git add photos
    git commit -m "Фото артистов"
    git push

Скрипт делает паузы, сам повторяет запросы, если Commons просит подождать,
и пропускает уже скачанные файлы — его можно запускать повторно, пока не
скачается всё. В конце он пишет, какие файлы не получились и почему.

Сайт сам находит фото в этой папке (.jpg, .png или .webp) и показывает их
в кружках карты, полароидах и предпоказе. Подпись с автором и лицензией
берётся из поля credit в photo_manifest.json.

Пока нет записей в photo_manifest.json для 11 музыкантов (у них остаётся рисунок):
  chawa — Cha Wa
  dorsey — Ли Дорси
  guitarslim — Guitar Slim
  huey — Хьюи «Пиано» Смит
  jolly — Биг Чиф Джолли
  katey — Katey Red
  kdoe — Эрни Кей-Доу
  kenner — Крис Кеннер
  matassa — Косимо Матасса
  nevilles — The Neville Brothers
  smiley — Смайли Льюис
Чтобы добавить фото, допишите запись в том же формате, что и остальные
(filename, extension, url, page, credit), и запустите скрипт ещё раз.
