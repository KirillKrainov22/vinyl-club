export interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "url" | "color" | "select";
  min?: number;
  max?: number;
}

const year = new Date().getFullYear();

export const artistFields: Field[] = [
  { name: "name", label: "Имя", type: "text", min: 1, max: 160 },
  { name: "country", label: "Страна", type: "text", min: 1, max: 80 },
  { name: "startedYear", label: "Год начала", type: "number", min: 1900, max: year },
  { name: "biography", label: "Биография", type: "textarea", min: 5, max: 5000 },
  { name: "photo", label: "Ссылка на фото", type: "url" },
];

export const labelFields: Field[] = [
  { name: "name", label: "Название", type: "text", min: 1, max: 160 },
  { name: "country", label: "Страна", type: "text", min: 1, max: 80 },
  { name: "foundedYear", label: "Год основания", type: "number", min: 1800, max: year },
  { name: "description", label: "Описание", type: "textarea", min: 5, max: 5000 },
  { name: "logo", label: "Ссылка на логотип", type: "url" },
];

export const vinylFields: Field[] = [
  { name: "title", label: "Название", type: "text", min: 1, max: 160 },
  { name: "artistId", label: "Исполнитель", type: "select" },
  { name: "labelId", label: "Лейбл", type: "select" },
  { name: "year", label: "Год выпуска", type: "number", min: 1900, max: year + 1 },
  { name: "genre", label: "Жанр", type: "text", min: 1, max: 80 },
  { name: "trackCount", label: "Количество треков", type: "number", min: 1, max: 1000 },
  { name: "duration", label: "Длительность (мин)", type: "number", min: 1, max: 1000 },
  { name: "description", label: "Описание", type: "textarea", min: 5, max: 5000 },
  { name: "vinylColor", label: "Цвет винила", type: "color" },
  { name: "cover", label: "Ссылка на обложку", type: "url" },
];
