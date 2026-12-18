import Link from "next/link";
import type { ReactNode } from "react";
import { PublicNavigation } from "@/components/public/PublicNavigation";
import "@/components/public/vinyl.css";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="public-site">
      <main id="main-content" tabIndex={-1}>
        <header>
          <Link className="logo" href="/" aria-label="Vinyl Club — главная">
            <i aria-hidden="true" />
            Vinyl Club
          </Link>
          <PublicNavigation />
        </header>
        {children}
      </main>
    </div>
  );
}
