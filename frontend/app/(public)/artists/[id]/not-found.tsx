import Link from "next/link";

export default function ArtistNotFound() {
  return (
    <section className="scaffold-page">
      <h1>Исполнитель не найден</h1>
      <p>Возможно, этой записи ещё нет в коллекции.</p>
      <Link className="pill" href="/artists">
        Все исполнители
      </Link>
    </section>
  );
}
