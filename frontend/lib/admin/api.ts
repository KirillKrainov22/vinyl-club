import { isMockMode } from "@/mocks/enabled";
import type { Artist, Label, VinylWithRelations } from "@/types";

interface Resources {
  artists: Artist;
  labels: Label;
  vinyls: VinylWithRelations;
}

export type Resource = keyof Resources;

type RecordLists = { [T in Resource]: Resources[T][] };

async function request(path: string, options?: RequestInit) {
  const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api").replace(/\/$/, "");
  let response: Response;
  try {
    response = await fetch(`${base}/${path}`, { cache: "no-store", ...options });
  } catch {
    throw new Error("Сервер недоступен. Попробуйте ещё раз.");
  }

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || `Ошибка сервера (${response.status}).`);
  }

  return response;
}

export async function getRecords<T extends Resource>(resource: T): Promise<RecordLists[T]> {
  if (isMockMode()) {
    const { getMockData } = await import("@/mocks");
    const { artists, labels, vinylsWithRelations } = getMockData();
    const lists: RecordLists = { artists, labels, vinyls: vinylsWithRelations };
    return lists[resource];
  }

  const response = await request(resource);
  return response.json();
}

export async function saveRecord(
  resource: Resource,
  id: number | undefined,
  fields: Record<string, string | number | null>,
) {
  if (isMockMode()) throw new Error("Сохранение доступно при подключении к API.");

  await request(id === undefined ? resource : `${resource}/${id}`, {
    method: id === undefined ? "POST" : "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
}
