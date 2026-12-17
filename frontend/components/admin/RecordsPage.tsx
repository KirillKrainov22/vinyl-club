"use client";

import { useEffect, useState } from "react";
import type { Artist, Label, VinylWithRelations } from "@/types";
import { getRecords } from "@/lib/admin/api";
import type { Resource } from "@/lib/admin/api";
import { isMockMode } from "@/mocks/enabled";
import { artistFields, labelFields, vinylFields } from "./fields";
import ImagePreview from "./ImagePreview";
import RecordForm from "./RecordForm";
import styles from "./admin.module.css";

type RecordItem = Artist | Label | VinylWithRelations;

const sections = {
  artists: { title: "Исполнители", fields: artistFields },
  labels: { title: "Лейблы", fields: labelFields },
  vinyls: { title: "Пластинки", fields: vinylFields },
};

export default function RecordsPage({ resource }: { resource: Resource }) {
  const { title, fields } = sections[resource];
  const mockMode = isMockMode();
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [labels, setLabels] = useState<Label[]>([]);
  const [editing, setEditing] = useState<RecordItem | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const relations = resource === "vinyls"
      ? Promise.all([getRecords("artists"), getRecords("labels")])
      : Promise.resolve([[], []] as [Artist[], Label[]]);

    Promise.all([getRecords(resource), relations])
      .then(([items, [artists, labels]]) => {
        if (!active) return;
        setRecords(items);
        setArtists(artists);
        setLabels(labels);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setError(error instanceof Error ? error.message : "Не удалось загрузить список.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [resource, attempt]);

  function reload() {
    setLoading(true);
    setError("");
    setAttempt((previous) => previous + 1);
  }

  function handleSaved() {
    setEditing(undefined);
    setNotice("Запись сохранена.");
    reload();
  }

  function openForm(record: RecordItem | null) {
    setNotice("");
    setEditing(record);
  }

  return (
    <>
      <h1>{title}</h1>
      {mockMode && <p>Тестовые данные. Сохранение доступно при подключении к API.</p>}
      <p role="status">{notice}</p>

      {loading ? <p role="status">Загружаем записи…</p> : error ? (
        <div>
          <p role="alert" className={styles.error}>{error}</p>
          <button type="button" onClick={reload}>Повторить загрузку</button>
        </div>
      ) : (
        <>
          <button type="button" disabled={editing !== undefined} onClick={() => openForm(null)}>Добавить</button>
          {records.length === 0 ? <p>Записей пока нет.</p> : (
            <table className={styles.table}>
              <thead>
                <tr>
                  {resource === "vinyls" && <th scope="col">Обложка</th>}
                  <th scope="col">Название</th>
                  <th scope="col">{resource === "vinyls" ? "Исполнитель и год" : "Страна"}</th>
                  <th scope="col">Действие</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    {"title" in record && (
                      <td><ImagePreview key={record.cover} src={record.cover ?? ""} /></td>
                    )}
                    <td>{"title" in record ? record.title : record.name}</td>
                    <td>{"title" in record ? `${record.artist.name}, ${record.year}` : record.country}</td>
                    <td>
                      <button type="button" disabled={editing !== undefined} onClick={() => openForm(record)}>
                        Изменить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {editing !== undefined && (
            <RecordForm
              resource={resource} record={editing} fields={fields} artists={artists} labels={labels}
              mockMode={mockMode} onSaved={handleSaved} onCancel={() => setEditing(undefined)}
            />
          )}
        </>
      )}
    </>
  );
}
