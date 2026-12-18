import type {
  Artist,
  ArtistDetails,
  Label,
  LabelDetails,
  Vinyl,
  VinylWithRelations,
} from "@/types";
import { isMockMode } from "./enabled";

// Demonstration catalog with real albums; edition notes and sources are in README.md.
const artists: Artist[] = [
  {
    id: 1,
    name: "Queen",
    photo: null,
    country: "Великобритания",
    biography:
      "Британская рок-группа, основанная в Лондоне. В её музыке сочетаются многоголосие, гитарные аранжировки и театральная выразительность.",
    startedYear: 1970,
  },
  {
    id: 2,
    name: "Madonna",
    photo: null,
    country: "США",
    biography:
      "Американская певица, автор песен и продюсер. Её альбомы соединяют поп-музыку, танцевальные ритмы и электронное звучание.",
    startedYear: 1979,
  },
  {
    id: 3,
    name: "Kanye West",
    photo: null,
    country: "США",
    biography:
      "Американский рэпер и музыкальный продюсер из Чикаго. Его записи объединяют хип-хоп, соул-семплы и электронные аранжировки.",
    startedYear: 1993,
  },
];

const labels: Label[] = [
  {
    id: 1,
    name: "EMI Records",
    logo: null,
    country: "Великобритания",
    foundedYear: 1973,
    description: "Британский лейбл, выпускавший классические альбомы Queen в Великобритании.",
  },
  {
    id: 2,
    name: "Warner Bros. Records",
    logo: null,
    country: "США",
    foundedYear: 1958,
    description:
      "Американский лейбл, участвовавший в выпуске альбомов Madonna. Историческое название Warner Records.",
  },
  {
    id: 3,
    name: "Def Jam Recordings",
    logo: null,
    country: "США",
    foundedYear: 1984,
    description:
      "Американский лейбл, связанный с историей хип-хопа. Выпускал ранние альбомы Kanye West совместно с Roc-A-Fella.",
  },
];

const vinyls: Vinyl[] = [
  {
    id: 1,
    title: "A Night at the Opera",
    cover: null,
    year: 1975,
    genre: "Rock",
    description:
      "Театральный рок, многослойные вокальные партии и гитарные оркестровки. Альбом Queen с Bohemian Rhapsody, Love of My Life и You’re My Best Friend.",
    trackCount: 12,
    duration: 43,
    vinylColor: "#19191D",
    artistId: 1,
    labelId: 1,
  },
  {
    id: 2,
    title: "Like a Virgin",
    cover: null,
    year: 1984,
    genre: "Pop",
    description:
      "Второй студийный альбом Madonna, спродюсированный Найлом Роджерсом. Танцевальная поп-музыка с Material Girl, Dress You Up и заглавной песней.",
    trackCount: 9,
    duration: 39,
    vinylColor: "#692625",
    artistId: 2,
    labelId: 2,
  },
  {
    id: 3,
    title: "Graduation",
    cover: null,
    year: 2007,
    genre: "Hip-Hop",
    description:
      "Третий студийный альбом Kanye West. Синтезаторы и стадионный размах соединяются с хип-хопом в Stronger, Good Life и Flashing Lights.",
    trackCount: 13,
    duration: 51,
    vinylColor: "#405168",
    artistId: 3,
    labelId: 3,
  },
  {
    id: 4,
    title: "News of the World",
    cover: null,
    year: 1977,
    genre: "Rock",
    description:
      "Альбом Queen, открывающийся We Will Rock You и We Are the Champions. За концертными гимнами следуют гитарный рок и камерная My Melancholy Blues.",
    trackCount: 11,
    duration: 39,
    vinylColor: "#19191C",
    artistId: 1,
    labelId: 1,
  },
  {
    id: 5,
    title: "True Blue",
    cover: null,
    year: 1986,
    genre: "Pop",
    description:
      "Поп-альбом Madonna с Papa Don’t Preach, Open Your Heart и La Isla Bonita. Синтезаторы, танцевальные ритмы и мелодичные баллады середины восьмидесятых.",
    trackCount: 9,
    duration: 40,
    vinylColor: "#36251E",
    artistId: 2,
    labelId: 2,
  },
  {
    id: 6,
    title: "The College Dropout",
    cover: null,
    year: 2004,
    genre: "Hip-Hop",
    description:
      "Дебютный студийный альбом Kanye West. Соул-семплы, разговорные интерлюдии и истории о повседневной жизни; среди песен — Jesus Walks и Through the Wire.",
    trackCount: 21,
    duration: 76,
    vinylColor: "#1B2029",
    artistId: 3,
    labelId: 3,
  },
  {
    id: 7,
    title: "The Game",
    cover: null,
    year: 1980,
    genre: "Rock",
    description:
      "Альбом Queen на пересечении рока, поп-музыки и фанка. Включает Another One Bites the Dust, Crazy Little Thing Called Love и Save Me.",
    trackCount: 10,
    duration: 36,
    vinylColor: "#19191C",
    artistId: 1,
    labelId: 1,
  },
  {
    id: 8,
    title: "Ray of Light",
    cover: null,
    year: 1998,
    genre: "Electronic",
    description:
      "Электронный альбом Madonna, созданный в сотрудничестве с Уильямом Орбитом. Атмосферные синтезаторы и танцевальные ритмы в Frozen, Ray of Light и The Power of Good-Bye.",
    trackCount: 13,
    duration: 67,
    vinylColor: "#76372B",
    artistId: 2,
    labelId: 2,
  },
];

/** A fresh dataset for either interface; never used as an API error fallback. */
export function getMockData() {
  if (!isMockMode()) {
    throw new Error("Моки доступны только в npm run dev с NEXT_PUBLIC_USE_MOCKS=true.");
  }

  const vinylsWithRelations: VinylWithRelations[] = vinyls.map((vinyl) => {
    const artist = artists.find((item) => item.id === vinyl.artistId);
    const label = labels.find((item) => item.id === vinyl.labelId);
    if (!artist || !label) {
      throw new Error(`В моках пластинки ${vinyl.id} отсутствует исполнитель или лейбл.`);
    }
    return { ...vinyl, artist, label };
  });

  const artistDetails: ArtistDetails[] = artists.map((artist) => ({
    ...artist,
    vinyls: vinylsWithRelations.filter((vinyl) => vinyl.artistId === artist.id),
  }));
  const labelDetails: LabelDetails[] = labels.map((label) => ({
    ...label,
    vinyls: vinylsWithRelations.filter((vinyl) => vinyl.labelId === label.id),
  }));

  // Admin edits to a local copy must not change fixtures for the next consumer.
  return structuredClone({
    artists,
    labels,
    vinyls,
    vinylsWithRelations,
    artistDetails,
    labelDetails,
  });
}
