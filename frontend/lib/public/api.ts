import { isMockMode } from "@/mocks/enabled";
import type { Artist, ArtistDetails, Label, LabelDetails, VinylWithRelations } from "@/types";

function request(path: string) {
  const base = (process.env.API_URL || "http://localhost:3001/api").replace(/\/$/, "");
  return fetch(`${base}${path}`, { cache: "no-store" });
}

export async function getVinyls(): Promise<VinylWithRelations[]> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    return getMockData().vinylsWithRelations;
  }
  const response = await request("/vinyls");
  if (!response.ok) throw new Error(`API: не удалось получить каталог (${response.status}).`);
  const vinyls: VinylWithRelations[] = await response.json();
  if (!Array.isArray(vinyls)) throw new Error("API: ожидался массив пластинок.");
  return vinyls;
}

export async function getVinyl(id: number): Promise<VinylWithRelations | null> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    return getMockData().vinylsWithRelations.find((vinyl) => vinyl.id === id) ?? null;
  }
  const response = await request(`/vinyls/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API: не удалось получить пластинку (${response.status}).`);
  return response.json();
}

export async function getArtists(): Promise<Artist[]> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    return getMockData().artists;
  }
  const response = await request("/artists");
  if (!response.ok) throw new Error(`API: не удалось получить исполнителей (${response.status}).`);
  const artists: Artist[] = await response.json();
  if (!Array.isArray(artists)) throw new Error("API: ожидался массив исполнителей.");
  return artists;
}

export async function getArtist(id: number): Promise<ArtistDetails | null> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    return getMockData().artistDetails.find((artist) => artist.id === id) ?? null;
  }
  const response = await request(`/artists/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API: не удалось получить исполнителя (${response.status}).`);
  return response.json();
}

export async function getLabels(): Promise<Label[]> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    return getMockData().labels;
  }
  const response = await request("/labels");
  if (!response.ok) throw new Error(`API: не удалось получить лейблы (${response.status}).`);
  const labels: Label[] = await response.json();
  if (!Array.isArray(labels)) throw new Error("API: ожидался массив лейблов.");
  return labels;
}

export async function getLabel(id: number): Promise<LabelDetails | null> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    return getMockData().labelDetails.find((label) => label.id === id) ?? null;
  }
  const response = await request(`/labels/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API: не удалось получить лейбл (${response.status}).`);
  return response.json();
}
