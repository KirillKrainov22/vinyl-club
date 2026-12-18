"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PublicNavigation() {
  const pathname = usePathname();
  const inCatalog = pathname === "/" || pathname.startsWith("/vinyls/");
  const inArtists = pathname === "/artists" || pathname.startsWith("/artists/");

  const inLabels = pathname === "/labels" || pathname.startsWith("/labels/");

  return (
    <nav className="public-nav mono" aria-label="Основная навигация">
      <Link href="/" aria-current={inCatalog ? "page" : undefined}>
        Пластинки
      </Link>
      <span aria-hidden="true">/</span>
      <Link href="/artists" aria-current={inArtists ? "page" : undefined}>
        Исполнители
      </Link>
      <span aria-hidden="true">/</span>
      <Link href="/labels" aria-current={inLabels ? "page" : undefined}>
        Лейблы
      </Link>
      <span aria-hidden="true">/</span>
      <Link href="/admin/vinyls">Админка</Link>
    </nav>
  );
}
