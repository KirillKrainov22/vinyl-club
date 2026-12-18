import type { Metadata } from "next";
import Link from "next/link";
import { LabelMark } from "@/components/public/LabelMark";
import { getLabels } from "@/lib/public/api";
import "@/components/public/labels.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Лейблы — Vinyl Club" };

export default async function LabelsPage() {
  const labels = await getLabels();
  const countForm = new Intl.PluralRules("ru").select(labels.length);
  const countWord = countForm === "one" ? "лейбл" : countForm === "few" ? "лейбла" : "лейблов";

  return (
    <section className="labels-page">
      <nav className="label-breadcrumbs" aria-label="Навигация по коллекции">
        <Link href="/">← Пластинки</Link>
        <span aria-current="page">Лейблы</span>
      </nav>
      <div className="labels-heading">
        <div className="catalog-heading">
          <h1>Лейблы</h1>
          <p className="catalog-count">{`${labels.length} ${countWord}`}</p>
        </div>
        <p>Музыкальные издательства и их пластинки в коллекции.</p>
      </div>
      {labels.length ? (
        <ul className="label-list">
          {labels.map((label) => (
            <li key={label.id}>
              <Link className="label-card" href={`/labels/${label.id}`}>
                <LabelMark label={label} />
                <div className="label-card-heading">
                  <h2>{label.name}</h2>
                </div>
                <p>{`${label.country} · С ${label.foundedYear} года`}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="label-empty" role="status">
          Лейблов пока нет. Они появятся здесь после добавления в коллекцию.
        </p>
      )}
    </section>
  );
}
