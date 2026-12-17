import { isMockMode } from "@/mocks/enabled";
import type { VinylWithRelations } from "@/types";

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
