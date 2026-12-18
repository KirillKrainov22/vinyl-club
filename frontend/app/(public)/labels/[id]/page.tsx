import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LabelMark } from "@/components/public/LabelMark";
import { VinylCard } from "@/components/public/VinylCard";
import { getLabel } from "@/lib/public/api";
import "@/components/public/labels.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Лейбл — Vinyl Club" };

export default async function LabelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();
  const label = await getLabel(Number(id));
  if (!label) notFound();
  const countForm = new Intl.PluralRules("ru").select(label.vinyls.length);
  const countWord =
    countForm === "one" ? "пластинка" : countForm === "few" ? "пластинки" : "пластинок";

  return (
    <section className="labels-page">
      <nav className="label-breadcrumbs" aria-label="Навигация по коллекции">
        <Link href="/">Пластинки</Link>
        <span aria-hidden="true">/</span>
        <Link href="/labels">Лейблы</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{label.name}</span>
      </nav>
      <div className="label-profile-intro">
        <div className="label-profile-copy">
          <p className="label-eyebrow">Лейбл / {String(label.id).padStart(2, "0")}</p>
          <h1>{label.name}</h1>
          <p className="label-origin">{`${label.country} · Основан в ${label.foundedYear} году`}</p>
          <p className="label-description">{label.description}</p>
          <a className="pill" href="#label-vinyls">
            Пластинки лейбла ↓
          </a>
        </div>
        <div className="label-profile-art">
          <LabelMark label={label} priority />
        </div>
      </div>
      <section id="label-vinyls" aria-labelledby="label-vinyls-title">
        <div className="label-records-heading catalog-heading">
          <h2 id="label-vinyls-title">Пластинки</h2>
          <p className="catalog-count">{`${label.vinyls.length} ${countWord}`}</p>
        </div>
        {label.vinyls.length ? (
          <div className="grid">
            {label.vinyls.map((vinyl) => (
              <VinylCard key={vinyl.id} vinyl={vinyl} />
            ))}
          </div>
        ) : (
          <p className="label-empty" role="status">
            Пластинок этого лейбла пока нет в коллекции.
          </p>
        )}
      </section>
    </section>
  );
}
