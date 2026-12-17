import Link from "next/link";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Artist, Label, Vinyl } from "@/types";
import { saveRecord } from "@/lib/admin/api";
import type { Resource } from "@/lib/admin/api";
import type { Field } from "./fields";
import ImagePreview from "./ImagePreview";
import styles from "./admin.module.css";

interface Props {
  resource: Resource;
  fields: Field[];
  record: Artist | Label | Vinyl | null;
  artists: Artist[];
  labels: Label[];
  mockMode: boolean;
  onSaved: () => void;
  onCancel: () => void;
}

export default function RecordForm({
  resource, fields, record, artists, labels, mockMode, onSaved, onCancel,
}: Props) {
  const initialValues = new Map(Object.entries(record ?? {}));
  const [cover, setCover] = useState(String(initialValues.get("cover") ?? ""));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);
  const missingRelations = resource === "vinyls" && (!artists.length || !labels.length);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || mockMode || missingRelations) return;

    const data = new FormData(event.currentTarget);
    const values: Record<string, string | number | null> = {};
    setError("");

    for (const field of fields) {
      const value = String(data.get(field.name) ?? "").trim();

      if (field.type === "url") {
        const url = URL.canParse(value) ? new URL(value) : null;
        if (value && (!url || !["http:", "https:"].includes(url.protocol))) {
          setError(`«${field.label}» должна начинаться с http:// или https://.`);
          return;
        }
        values[field.name] = value || null;
      } else if (field.type === "number" || field.type === "select") {
        values[field.name] = Number(value);
      } else {
        if (field.min !== undefined && value.length < field.min) {
          setError(`«${field.label}» — минимум ${field.min} симв. без пробелов по краям.`);
          return;
        }
        values[field.name] = value;
      }
    }

    submitting.current = true;
    setSaving(true);
    try {
      await saveRecord(resource, record?.id, values);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Не удалось сохранить запись.");
      return;
    } finally {
      submitting.current = false;
      setSaving(false);
    }
    onSaved();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>{record ? "Редактирование записи" : "Новая запись"}</h2>
      {missingRelations && (
        <p>Перед сохранением добавьте <Link href="/admin/artists">исполнителя</Link> и{" "}
          <Link href="/admin/labels">лейбл</Link>.</p>
      )}
      <fieldset disabled={saving} className={styles.fields}>
        {fields.map((field) => {
          const value = String(initialValues.get(field.name) ?? "");
          return (
            <label key={field.name}>
              {field.label}
              {field.type === "select" ? (
                <select name={field.name} defaultValue={value} required>
                  <option value="" disabled>Выберите запись</option>
                  {(field.name === "artistId" ? artists : labels).map((option) => (
                    <option key={option.id} value={option.id}>{option.name}</option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea name={field.name} defaultValue={value} minLength={field.min}
                  maxLength={field.max} rows={4} required />
              ) : (
                <input name={field.name} type={field.type}
                  defaultValue={field.type === "color" ? value || "#202020" : value}
                  min={field.type === "number" ? field.min : undefined}
                  max={field.type === "number" ? field.max : undefined}
                  step={field.type === "number" ? 1 : undefined}
                  minLength={field.type === "text" ? field.min : undefined}
                  maxLength={field.type === "text" ? field.max : undefined}
                  required={field.type !== "url"}
                  onChange={field.name === "cover" ? (event) => setCover(event.target.value) : undefined} />
              )}
            </label>
          );
        })}
        {resource === "vinyls" && <ImagePreview key={cover} src={cover.trim()} />}
      </fieldset>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.actions}>
        <button type="submit" disabled={saving || missingRelations || mockMode}>
          {saving ? "Сохраняем…" : "Сохранить"}
        </button>
        <button type="button" disabled={saving} onClick={onCancel}>Отмена</button>
      </div>
    </form>
  );
}
