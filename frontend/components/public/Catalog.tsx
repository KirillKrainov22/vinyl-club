"use client";

import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import type { VinylWithRelations } from "@/types";
import { VinylCard } from "./VinylCard";
import { VinylPlayer, type DiscOrigin } from "./VinylPlayer";

type Props = { vinyls: VinylWithRelations[] };

export function Catalog({ vinyls }: Props) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [artist, setArtist] = useState("");
  const [sort, setSort] = useState("0");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DiscOrigin>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const heroDiscRef = useRef<HTMLDivElement>(null);

  const selected = vinyls.find((vinyl) => vinyl.id === selectedId);
  const isOpen = Boolean(selected);
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && dialog && !dialog.open) dialog.showModal();
    if (!isOpen && dialog?.open) dialog.close();
  }, [isOpen]);

  const genres = [...new Set(vinyls.map((vinyl) => vinyl.genre))].sort();
  const years = [...new Set(vinyls.map((vinyl) => vinyl.year))].sort((a, b) => a - b);
  const artists = [...new Set(vinyls.map((vinyl) => vinyl.artist.name))].sort();
  const search = query.toLowerCase().trim();
  const shown = vinyls
    .filter(
      (vinyl) =>
        `${vinyl.title} ${vinyl.artist.name}`.toLowerCase().includes(search) &&
        (!genre || vinyl.genre === genre) &&
        (!year || vinyl.year === Number(year)) &&
        (!artist || vinyl.artist.name === artist),
    )
    .sort((a, b) => Number(sort) * (a.year - b.year));
  const countForm = new Intl.PluralRules("ru").select(shown.length);
  const countWord =
    countForm === "one" ? "пластинка" : countForm === "few" ? "пластинки" : "пластинок";

  function open(vinyl: VinylWithRelations, rect?: DOMRect) {
    setOrigin(rect ? { x: rect.x, y: rect.y, width: rect.width } : undefined);
    setSelectedId(vinyl.id);
  }
  function openCard(event: MouseEvent<HTMLAnchorElement>, vinyl: VinylWithRelations) {
    // Modified clicks keep the ordinary URL, including opening in a new tab.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    open(vinyl, event.currentTarget.querySelector(".disc")?.getBoundingClientRect());
  }
  function close() {
    setSelectedId(null);
  }
  function step(direction: number) {
    const index = vinyls.findIndex((vinyl) => vinyl.id === selectedId);
    open(vinyls[(index + direction + vinyls.length) % vinyls.length]);
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  }
  function reset() {
    setQuery("");
    setGenre("");
    setYear("");
    setArtist("");
    setSort("0");
  }

  return (
    <>
      <section className="hero">
        <h1>
          Vinyl
          <br />
          <span>Club</span>
        </h1>
        <button
          className="random"
          disabled={!vinyls.length}
          onClick={() =>
            open(
              vinyls[Math.floor(Math.random() * vinyls.length)],
              heroDiscRef.current?.getBoundingClientRect(),
            )
          }
        >
          Случайная пластинка
        </button>
        <div className="disc" ref={heroDiscRef} aria-hidden="true">
          <div className="wax">
            <div className="label">
              <b>VC</b>
              <small>33 ⅓ RPM</small>
            </div>
          </div>
        </div>
      </section>
      <div className="tools">
        <div className="catalog-heading">
          <h2>Пластинки</h2>
          <p className="catalog-count" role="status">{`${shown.length} ${countWord}`}</p>
        </div>
        <label className="search">
          <svg
            aria-hidden="true"
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="10" cy="10" r="7.5" />
            <path d="m16 16 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Поиск по исполнителю или названию альбома"
            placeholder="Исполнитель или название альбома"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="controls">
        <select aria-label="Жанр" value={genre} onChange={(event) => setGenre(event.target.value)}>
          <option value="">Жанр</option>
          {genres.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <select aria-label="Год" value={year} onChange={(event) => setYear(event.target.value)}>
          <option value="">Год</option>
          {years.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <select
          aria-label="Исполнитель"
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
        >
          <option value="">Исполнитель</option>
          {artists.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <button className="reset" onClick={reset}>
          Сбросить
        </button>
        <select
          className="sort"
          aria-label="Сортировка"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="0">По умолчанию</option>
          <option value="-1">Сначала новые</option>
          <option value="1">Сначала старые</option>
        </select>
      </div>
      <div className="grid">
        {shown.map((vinyl) => (
          <VinylCard key={vinyl.id} vinyl={vinyl} onClick={(event) => openCard(event, vinyl)} />
        ))}
        {!shown.length && (
          <div className="empty" role="status">
            {vinyls.length
              ? "Ничего не найдено. Измените запрос или сбросьте фильтры."
              : "Пластинок пока нет"}
          </div>
        )}
      </div>
      <dialog ref={dialogRef} aria-labelledby="album" onClose={close}>
        {selected && (
          <VinylPlayer
            vinyl={selected}
            origin={origin}
            onClose={close}
            onPrevious={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </dialog>
    </>
  );
}
