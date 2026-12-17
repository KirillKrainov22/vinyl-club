import Link from "next/link";
import type { ReactNode } from "react";
import styles from "@/components/admin/admin.module.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.admin}>
      <nav className={styles.nav} aria-label="Разделы бэкофиса">
        <Link href="/admin/vinyls">Пластинки</Link>
        <Link href="/admin/artists">Исполнители</Link>
        <Link href="/admin/labels">Лейблы</Link>
        <Link href="/">На сайт</Link>
      </nav>
      <main id="main-content">{children}</main>
    </div>
  );
}
