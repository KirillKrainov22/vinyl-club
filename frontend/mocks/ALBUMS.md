# Альбомы демонстрационного каталога

По запросу пользователя вымышленные альбомы заменены на Queen, Madonna и Kanye West.
Тестовые id остаются локальными идентификаторами. Длительности округлены до целых
минут по общему контракту; используются стандартные альбомные программы без бонусов.
Цвет диска и типографское оформление — оформление Vinyl Club, не характеристика
конкретного коллекционного прессинга. Обложки альбомов хранятся локально в `public/images/covers/`;
фотографии исполнителей предоставлены пользователем и хранятся локально
в `public/images/artists/`.

| Альбом | Исполнитель | Год | Треков | Минут | Источник |
| --- | --- | --- | --- | --- | --- |
| A Night at the Opera | Queen | 1975 | 12 | 43 | [Данные релиза](https://en.wikipedia.org/wiki/A_Night_at_the_Opera_(Queen_album)), [официальный трек-лист](https://store.queenonline.com/products/a-night-at-the-opera-cd) |
| Like a Virgin | Madonna | 1984 | 9 | 39 | [Официальная дискография](https://www.madonna.com/products/like-a-virgin), [длительность](https://en.wikipedia.org/wiki/Like_a_Virgin_(album)) |
| Graduation | Kanye West | 2007 | 13 | 51 | [Стандартный релиз](https://en.wikipedia.org/wiki/Graduation_(album)) |
| News of the World | Queen | 1977 | 11 | 39 | [Данные релиза](https://en.wikipedia.org/wiki/News_of_the_World_(album)) |
| True Blue | Madonna | 1986 | 9 | 40 | [Официальная дискография](https://www.madonna.com/products/true-blue), [длительность](https://en.wikipedia.org/wiki/True_Blue_(Madonna_album)) |
| The College Dropout | Kanye West | 2004 | 21 | 76 | [Данные релиза](https://en.wikipedia.org/wiki/The_College_Dropout) |
| The Game | Queen | 1980 | 10 | 36 | [Данные релиза](https://en.wikipedia.org/wiki/The_Game_(Queen_album)) |
| Ray of Light | Madonna | 1998 | 13 | 67 | [Официальная дискография](https://www.madonna.com/products/ray-of-light), [длительность](https://en.wikipedia.org/wiki/Ray_of_Light) |

Лейблы: [EMI Records](https://en.wikipedia.org/wiki/EMI_Records),
[Warner Bros. Records](https://en.wikipedia.org/wiki/Warner_Records),
[Def Jam Recordings](https://en.wikipedia.org/wiki/Def_Jam_Recordings).
В учебной модели у записи один лейбл, поэтому для совместных релизов выбран один
из указанных издателей. Descriptions написаны своими словами; тексты песен не используются.

Данные проверены 17 декабря 2026 года. Режим разработки, типы REST и логика запросов
не изменены. Перенос в настоящий seed базы — задача участника №4 после согласования.

## Обложки

Восемь JPEG 800×800 добавлены в `frontend/public/images/covers/`.
Локальные изображения выбираются по исполнителю и названию альбома только при
`cover: null`; HTTP(S)-адрес из API имеет приоритет. Значения моков и контракт
REST не изменены. В каталоге сохранены круглые диски и этикетки v4; настоящая
обложка показывается на конверте в VinylPlayer (модальное окно и отдельная страница).
Изображение вписывается целиком. При ошибке остаётся типографское оформление v4.

Источник каждого изображения (альбомное оформление принадлежит правообладателям):

| Локальный файл | Страница источника | Изображение |
| --- | --- | --- |
| `like-a-virgin.jpg` | [Страница альбома](https://www.madonna.com/products/like-a-virgin) | [Исходный JPEG](https://www.madonna.com/cdn/shop/files/02-LikeAVirgin_4d6f57ef-cf56-4224-8754-3ebf287188a5.jpg?width=800) |
| `true-blue.jpg` | [Страница альбома](https://www.madonna.com/products/true-blue) | [Исходный JPEG](https://www.madonna.com/cdn/shop/files/03-TrueBlue_2849605e-8f76-4f79-ad6c-1cb33943e984.jpg?width=800) |
| `ray-of-light.jpg` | [Страница альбома](https://www.madonna.com/products/ray-of-light) | [Исходный JPEG](https://www.madonna.com/cdn/shop/files/12-RayofLight_641a692f-4ade-4be0-824e-6d1f22a71d9b.jpg?width=800) |
| `a-night-at-the-opera.jpg` | [Страница альбома](https://music.apple.com/gb/album/a-night-at-the-opera/6781023399) | [Исходный JPEG](https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dd/86/92/dd86925d-484d-8ee7-3985-ef3264214269/602527644264.jpg/800x800bb.jpg) |
| `news-of-the-world.jpg` | [Страница альбома](https://music.apple.com/gb/album/news-of-the-world/6781074739) | [Исходный JPEG](https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ec/17/d8/ec17d8f4-09bb-282b-6e01-8b03c95bc318/602527717470.jpg/800x800bb.jpg) |
| `the-game.jpg` | [Страница альбома](https://music.apple.com/gb/album/the-game/6781074926) | [Исходный JPEG](https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0e/93/88/0e9388c0-c842-56dc-311c-417e9c07db85/602527717517.jpg/800x800bb.jpg) |
| `graduation.jpg` | [Страница альбома](https://music.apple.com/us/album/graduation/1451901307) | [Исходный JPEG](https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2f/db/2c/2fdb2c9d-171c-c6dc-57ee-4bae2b4bb11a/07UMGIM12671.rgb.jpg/800x800bb.jpg) |
| `the-college-dropout.jpg` | [Страница альбома](https://music.apple.com/us/album/the-college-dropout/1437467864) | [Исходный JPEG](https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/15/05/09/15050911-a2f1-9ebc-0d16-6e8faad1cf80/00602567924326.rgb.jpg/800x800bb.jpg) |

## Логотипы лейблов

Оригинальные SVG сохранены без перерисовки в `public/images/labels/`:

| Файл | Источник и сведения о файле |
| --- | --- |
| `emi-records.svg` | [EMI Records](https://commons.wikimedia.org/wiki/File:EMI_Records.svg) |
| `warner-bros-records.svg` | [Warner Bros. Records, версия 2002](https://commons.wikimedia.org/wiki/File:Warner_Bros._Records_Logo_2002.svg) |
| `def-jam-recordings.svg` | [Def Jam Recordings](https://commons.wikimedia.org/wiki/File:Def_Jam_Recordings.svg) |

На страницах источников указан статус PD-textlogo; знаки принадлежат соответствующим
лейблам. LabelMark использует локальный SVG при logo: null для этих трёх названий;
URL из API имеет приоритет. Значения моков и REST-контракт не изменяются.
