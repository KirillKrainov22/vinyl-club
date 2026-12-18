import Link from "next/link";

export default function PublicNotFound() {
  return (
    <section className="scaffold-page">
      <h1>Пластинка не найдена</h1>
      <p>Возможно, этой записи ещё нет в коллекции.</p>
      <Link className="pill" href="/">
        Вернуться в каталог
      </Link>
    </section>
  );
}
