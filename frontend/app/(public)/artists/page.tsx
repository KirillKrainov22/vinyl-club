import type { Metadata } from "next";
import Link from "next/link";
import { ArtistPortrait } from "@/components/public/ArtistPortrait";
import { getArtists } from "@/lib/public/api";
import "@/components/public/artists.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Исполнители — Vinyl Club" };

export default async function ArtistsPage() {
  const artists = await getArtists();
  const countForm = new Intl.PluralRules("ru").select(artists.length);
  const countWord =
    countForm === "one" ? "исполнитель" : countForm === "few" ? "исполнителя" : "исполнителей";

  return (
    <section className="artists-page">
      <nav className="artist-breadcrumbs" aria-label="Навигация по коллекции">
        <Link href="/">← Пластинки</Link>
        <span aria-current="page">Исполнители</span>
      </nav>
      <div className="artists-heading">
        <div className="catalog-heading">
          <h1>Исполнители</h1>
          <p className="catalog-count">{`${artists.length} ${countWord}`}</p>
        </div>
        <p>Люди и группы за пластинками коллекции.</p>
      </div>
      {artists.length ? (
        <ul className="artist-list">
          {artists.map((artist) => (
            <li key={artist.id}>
              <Link className="artist-card" href={`/artists/${artist.id}`}>
                <ArtistPortrait artist={artist} />
                <div className="artist-card-heading">
                  <h2>{artist.name}</h2>
                </div>
                <p>{`${artist.country} · С ${artist.startedYear} года`}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="artist-empty" role="status">
          Исполнителей пока нет. Они появятся здесь после добавления в коллекцию.
        </p>
      )}
    </section>
  );
}
