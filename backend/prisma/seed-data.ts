import type { Prisma } from '../src/generated/prisma/client';

// Первые записи повторяют общие моки frontend. Дополнительные записи — вымышленные.
export const seedArtists: Prisma.ArtistCreateManyInput[] = [
  {
    "name": "Queen",
    "photo": null,
    "country": "Великобритания",
    "biography": "Британская рок-группа, основанная в Лондоне. В её музыке сочетаются многоголосие, гитарные аранжировки и театральная выразительность.",
    "startedYear": 1970
  },
  {
    "name": "Madonna",
    "photo": null,
    "country": "США",
    "biography": "Американская певица, автор песен и продюсер. Её альбомы соединяют поп-музыку, танцевальные ритмы и электронное звучание.",
    "startedYear": 1979
  },
  {
    "name": "Kanye West",
    "photo": null,
    "country": "США",
    "biography": "Американский рэпер и музыкальный продюсер из Чикаго. Его записи объединяют хип-хоп, соул-семплы и электронные аранжировки.",
    "startedYear": 1993
  },
  {
    "name": "Northern Lights Ensemble",
    "photo": null,
    "country": "Россия",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2000
  },
  {
    "name": "Paper Satellites",
    "photo": null,
    "country": "Франция",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2001
  },
  {
    "name": "Mira Vale",
    "photo": null,
    "country": "Германия",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2002
  },
  {
    "name": "Amber Trio",
    "photo": null,
    "country": "Россия",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2003
  },
  {
    "name": "Quiet Current",
    "photo": null,
    "country": "Франция",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2004
  },
  {
    "name": "Evening Rooms",
    "photo": null,
    "country": "Германия",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2005
  },
  {
    "name": "Blue Lantern",
    "photo": null,
    "country": "Россия",
    "biography": "Вымышленный исполнитель для учебной коллекции Vinyl Club.",
    "startedYear": 2006
  }
];

export const seedLabels: Prisma.LabelCreateManyInput[] = [
  {
    "name": "EMI Records",
    "logo": null,
    "country": "Великобритания",
    "foundedYear": 1973,
    "description": "Британский лейбл, выпускавший классические альбомы Queen в Великобритании."
  },
  {
    "name": "Warner Bros. Records",
    "logo": null,
    "country": "США",
    "foundedYear": 1958,
    "description": "Американский лейбл, участвовавший в выпуске альбомов Madonna. Историческое название Warner Records."
  },
  {
    "name": "Def Jam Recordings",
    "logo": null,
    "country": "США",
    "foundedYear": 1984,
    "description": "Американский лейбл, связанный с историей хип-хопа. Выпускал ранние альбомы Kanye West совместно с Roc-A-Fella."
  },
  {
    "name": "Demo Groove",
    "logo": null,
    "country": "Россия",
    "foundedYear": 2000,
    "description": "Вымышленный лейбл для учебной коллекции Vinyl Club."
  },
  {
    "name": "Paper Moon Records",
    "logo": null,
    "country": "Россия",
    "foundedYear": 2000,
    "description": "Вымышленный лейбл для учебной коллекции Vinyl Club."
  },
  {
    "name": "Blue Lantern Press",
    "logo": null,
    "country": "Россия",
    "foundedYear": 2000,
    "description": "Вымышленный лейбл для учебной коллекции Vinyl Club."
  }
];

export const seedVinyls: Prisma.VinylCreateManyInput[] = [
  {
    "title": "A Night at the Opera",
    "cover": null,
    "year": 1975,
    "genre": "Rock",
    "description": "Театральный рок, многослойные вокальные партии и гитарные оркестровки. Альбом Queen с Bohemian Rhapsody, Love of My Life и You’re My Best Friend.",
    "trackCount": 12,
    "duration": 43,
    "vinylColor": "#19191D",
    "artistId": 1,
    "labelId": 1
  },
  {
    "title": "Like a Virgin",
    "cover": null,
    "year": 1984,
    "genre": "Pop",
    "description": "Второй студийный альбом Madonna, спродюсированный Найлом Роджерсом. Танцевальная поп-музыка с Material Girl, Dress You Up и заглавной песней.",
    "trackCount": 9,
    "duration": 39,
    "vinylColor": "#692625",
    "artistId": 2,
    "labelId": 2
  },
  {
    "title": "Graduation",
    "cover": null,
    "year": 2007,
    "genre": "Hip-Hop",
    "description": "Третий студийный альбом Kanye West. Синтезаторы и стадионный размах соединяются с хип-хопом в Stronger, Good Life и Flashing Lights.",
    "trackCount": 13,
    "duration": 51,
    "vinylColor": "#405168",
    "artistId": 3,
    "labelId": 3
  },
  {
    "title": "News of the World",
    "cover": null,
    "year": 1977,
    "genre": "Rock",
    "description": "Альбом Queen, открывающийся We Will Rock You и We Are the Champions. За концертными гимнами следуют гитарный рок и камерная My Melancholy Blues.",
    "trackCount": 11,
    "duration": 39,
    "vinylColor": "#19191C",
    "artistId": 1,
    "labelId": 1
  },
  {
    "title": "True Blue",
    "cover": null,
    "year": 1986,
    "genre": "Pop",
    "description": "Поп-альбом Madonna с Papa Don’t Preach, Open Your Heart и La Isla Bonita. Синтезаторы, танцевальные ритмы и мелодичные баллады середины восьмидесятых.",
    "trackCount": 9,
    "duration": 40,
    "vinylColor": "#36251E",
    "artistId": 2,
    "labelId": 2
  },
  {
    "title": "The College Dropout",
    "cover": null,
    "year": 2004,
    "genre": "Hip-Hop",
    "description": "Дебютный студийный альбом Kanye West. Соул-семплы, разговорные интерлюдии и истории о повседневной жизни; среди песен — Jesus Walks и Through the Wire.",
    "trackCount": 21,
    "duration": 76,
    "vinylColor": "#1B2029",
    "artistId": 3,
    "labelId": 3
  },
  {
    "title": "The Game",
    "cover": null,
    "year": 1980,
    "genre": "Rock",
    "description": "Альбом Queen на пересечении рока, поп-музыки и фанка. Включает Another One Bites the Dust, Crazy Little Thing Called Love и Save Me.",
    "trackCount": 10,
    "duration": 36,
    "vinylColor": "#19191C",
    "artistId": 1,
    "labelId": 1
  },
  {
    "title": "Ray of Light",
    "cover": null,
    "year": 1998,
    "genre": "Electronic",
    "description": "Электронный альбом Madonna, созданный в сотрудничестве с Уильямом Орбитом. Атмосферные синтезаторы и танцевальные ритмы в Frozen, Ray of Light и The Power of Good-Bye.",
    "trackCount": 13,
    "duration": 67,
    "vinylColor": "#76372B",
    "artistId": 2,
    "labelId": 2
  },
  {
    "title": "Morning Windows",
    "cover": null,
    "year": 2000,
    "genre": "Jazz",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 8,
    "duration": 32,
    "vinylColor": "#202020",
    "artistId": 4,
    "labelId": 4
  },
  {
    "title": "Paper Sky",
    "cover": null,
    "year": 2001,
    "genre": "Electronic",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 9,
    "duration": 33,
    "vinylColor": "#DC6B35",
    "artistId": 5,
    "labelId": 5
  },
  {
    "title": "Slow River",
    "cover": null,
    "year": 2002,
    "genre": "Rock",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 10,
    "duration": 34,
    "vinylColor": "#455970",
    "artistId": 6,
    "labelId": 6
  },
  {
    "title": "Amber Light",
    "cover": null,
    "year": 2003,
    "genre": "Pop",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 11,
    "duration": 35,
    "vinylColor": "#287A60",
    "artistId": 7,
    "labelId": 4
  },
  {
    "title": "Quiet Streets",
    "cover": null,
    "year": 2004,
    "genre": "Jazz",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 12,
    "duration": 36,
    "vinylColor": "#202020",
    "artistId": 8,
    "labelId": 5
  },
  {
    "title": "Evening Echoes",
    "cover": null,
    "year": 2005,
    "genre": "Electronic",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 13,
    "duration": 37,
    "vinylColor": "#DC6B35",
    "artistId": 9,
    "labelId": 6
  },
  {
    "title": "Blue Garden",
    "cover": null,
    "year": 2006,
    "genre": "Rock",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 8,
    "duration": 38,
    "vinylColor": "#455970",
    "artistId": 10,
    "labelId": 4
  },
  {
    "title": "Northern Rooms",
    "cover": null,
    "year": 2007,
    "genre": "Pop",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 9,
    "duration": 39,
    "vinylColor": "#287A60",
    "artistId": 4,
    "labelId": 5
  },
  {
    "title": "Soft Rain",
    "cover": null,
    "year": 2008,
    "genre": "Jazz",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 10,
    "duration": 40,
    "vinylColor": "#202020",
    "artistId": 5,
    "labelId": 6
  },
  {
    "title": "City Letters",
    "cover": null,
    "year": 2009,
    "genre": "Electronic",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 11,
    "duration": 41,
    "vinylColor": "#DC6B35",
    "artistId": 6,
    "labelId": 4
  },
  {
    "title": "Distant Shore",
    "cover": null,
    "year": 2010,
    "genre": "Rock",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 12,
    "duration": 42,
    "vinylColor": "#455970",
    "artistId": 7,
    "labelId": 5
  },
  {
    "title": "Sunday Walk",
    "cover": null,
    "year": 2011,
    "genre": "Pop",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 13,
    "duration": 43,
    "vinylColor": "#287A60",
    "artistId": 8,
    "labelId": 6
  },
  {
    "title": "Golden Hour",
    "cover": null,
    "year": 2012,
    "genre": "Jazz",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 8,
    "duration": 44,
    "vinylColor": "#202020",
    "artistId": 9,
    "labelId": 4
  },
  {
    "title": "Night Train",
    "cover": null,
    "year": 2013,
    "genre": "Electronic",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 9,
    "duration": 45,
    "vinylColor": "#DC6B35",
    "artistId": 10,
    "labelId": 5
  },
  {
    "title": "Warm Signals",
    "cover": null,
    "year": 2014,
    "genre": "Rock",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 10,
    "duration": 46,
    "vinylColor": "#455970",
    "artistId": 4,
    "labelId": 6
  },
  {
    "title": "Last Summer",
    "cover": null,
    "year": 2015,
    "genre": "Pop",
    "description": "Вымышленная учебная пластинка для проверки каталога, фильтров и редактирования.",
    "trackCount": 11,
    "duration": 47,
    "vinylColor": "#287A60",
    "artistId": 5,
    "labelId": 4
  }
];
