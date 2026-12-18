import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtistPortrait } from "@/components/public/ArtistPortrait";
import { VinylCard } from "@/components/public/VinylCard";
import { getArtist } from "@/lib/public/api";
import "@/components/public/artists.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Исполнитель — Vinyl Club" };

export default async function ArtistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();
  const artist = await getArtist(Number(id));
  if (!artist) notFound();
  const countForm = new Intl.PluralRules("ru").select(artist.vinyls.length);
  const countWord =
    countForm === "one" ? "пластинка" : countForm === "few" ? "пластинки" : "пластинок";

  return (
    <section className="artists-page">
      <nav className="artist-breadcrumbs" aria-label="Навигация по коллекции">
        <Link href="/">Пластинки</Link>
        <span aria-hidden="true">/</span>
        <Link href="/artists">Исполнители</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{artist.name}</span>
      </nav>
      <div className="artist-profile-intro">
        <div className="artist-profile-copy">
          <p className="artist-eyebrow">Исполнитель / {String(artist.id).padStart(2, "0")}</p>
          <h1>{artist.name}</h1>
          <p className="artist-origin">{`${artist.country} · С ${artist.startedYear} года`}</p>
          <p className="artist-biography">{artist.biography}</p>
          <a className="pill" href="#artist-vinyls">
            Пластинки исполнителя ↓
          </a>
        </div>
        <div className="artist-profile-art">
          <ArtistPortrait artist={artist} priority />
        </div>
      </div>
      <section id="artist-vinyls" aria-labelledby="artist-vinyls-title">
        <div className="artist-records-heading catalog-heading">
          <h2 id="artist-vinyls-title">Пластинки</h2>
          <p className="catalog-count">{`${artist.vinyls.length} ${countWord}`}</p>
        </div>
        {artist.vinyls.length ? (
          <div className="grid">
            {artist.vinyls.map((vinyl) => (
              <VinylCard key={vinyl.id} vinyl={vinyl} />
            ))}
          </div>
        ) : (
          <p className="artist-empty" role="status">
            Пластинок этого исполнителя пока нет в коллекции.
          </p>
        )}
      </section>
    </section>
  );
}
