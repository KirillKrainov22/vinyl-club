import Link from "next/link";

export default function LabelNotFound() {
  return (
    <section className="scaffold-page">
      <h1>Лейбл не найден</h1>
      <p>Возможно, этой записи ещё нет в коллекции.</p>
      <Link className="pill" href="/labels">
        Все лейблы
      </Link>
    </section>
  );
}
