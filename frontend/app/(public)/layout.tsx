import Link from "next/link";
import type { ReactNode } from "react";
import "@/components/public/vinyl.css";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="public-site">
      <main id="main-content" tabIndex={-1}>
        <header>
          <Link className="logo" href="/" aria-label="Vinyl Club — главная"><i aria-hidden="true" />Vinyl Club</Link>
          <span className="mono">Архив пластинок &nbsp; / &nbsp; Vol. 01</span>
        </header>
        {children}
      </main>
    </div>
  );
}
