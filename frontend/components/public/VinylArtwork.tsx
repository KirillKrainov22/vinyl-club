"use client";

import { useState, type CSSProperties, type Ref } from "react";
import type { VinylWithRelations } from "@/types";

// Presentation only: these colors and fonts reproduce the eight v4 labels.
const colors = [
  ["#782d2e", "#fffaf6"],
  ["#fffdf9", "#752628"],
  ["#e3ebf2", "#182c40"],
  ["#fcfaf6", "#211d1a"],
  ["#b7c8d1", "#19283a"],
  ["#435871", "#fff"],
  ["#f5f4ed", "#7b2c2d"],
  ["#241e1e", "#fff"],
];

// Local album artwork is a presentation fallback; API cover URLs take priority.
const localCovers: Record<string, string> = {
  "queen/a night at the opera": "/images/covers/a-night-at-the-opera.jpg",
  "madonna/like a virgin": "/images/covers/like-a-virgin.jpg",
  "kanye west/graduation": "/images/covers/graduation.jpg",
  "queen/news of the world": "/images/covers/news-of-the-world.jpg",
  "madonna/true blue": "/images/covers/true-blue.jpg",
  "kanye west/the college dropout": "/images/covers/the-college-dropout.jpg",
  "queen/the game": "/images/covers/the-game.jpg",
  "madonna/ray of light": "/images/covers/ray-of-light.jpg",
};

export function artworkStyle(vinyl: VinylWithRelations): CSSProperties {
  const [paper, ink] = colors[(vinyl.id - 1) % colors.length];
  return { "--v": vinyl.vinylColor, "--art": paper, "--print": ink } as CSSProperties;
}

export function PrintedLabel({
  vinyl,
  sleeve = false,
}: {
  vinyl: VinylWithRelations;
  sleeve?: boolean;
}) {
  const heading = vinyl.title.toUpperCase();
  // Keep longer album names inside the sleeve's two horizontal rules.
  const sleeveLines: string[] = [];
  for (const word of heading.split(" ")) {
    const last = sleeveLines.length - 1;
    if (last >= 0 && `${sleeveLines[last]} ${word}`.length <= 10) sleeveLines[last] += ` ${word}`;
    else sleeveLines.push(word);
  }
  const serial = `VC–${String(vinyl.id).padStart(3, "0")}`;
  const type = (vinyl.id - 1) % 3 === 0 ? "Georgia,serif" : "Helvetica Neue,Arial,sans-serif";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      width="100%"
      height="100%"
      fill="currentColor"
      textAnchor="middle"
      fontFamily="Helvetica Neue,Arial,sans-serif"
    >
      {sleeve ? (
        <>
          <text x="39" y="19" fontSize="9" fontWeight="700">
            VINYL CLUB
          </text>
          <text x="169" y="19" fontSize="9" fontWeight="500">
            {serial}
          </text>
          <path d="M10 26H190M10 171H190" stroke="currentColor" />
          {sleeveLines.map((line, index) => (
            <text
              key={index}
              x="100"
              y={
                (sleeveLines.length === 1 ? 116 : sleeveLines.length === 2 ? 94 : 78) +
                index * Math.min(38, 100 / sleeveLines.length)
              }
              fontSize={Math.min(49, 275 / line.length, 100 / sleeveLines.length)}
              fontWeight="700"
              fontFamily={type}
              letterSpacing="-1.7"
            >
              {line}
            </text>
          ))}
          <text x="100" y="189" fontSize="13" fontWeight="600">
            {vinyl.artist.name}
          </text>
        </>
      ) : (
        <>
          <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" opacity=".65" />
          <path d="M42 80H158M42 119H158" stroke="currentColor" opacity=".6" />
          <text x="100" y="36" fontSize="11" fontWeight="700" letterSpacing="1.6">
            VINYL CLUB
          </text>
          <text
            x="100"
            y="69"
            fontSize={Math.min(32, 242 / heading.length)}
            fontWeight="700"
            fontFamily={type}
            letterSpacing="-.8"
          >
            {heading}
          </text>
          <text x="36" y="104" fontSize="12" fontWeight="700">
            A
          </text>
          <text x="163" y="104" fontSize="10" fontWeight="600">
            33 ⅓
          </text>
          <text x="100" y="140" fontSize="16" fontWeight="600">
            {vinyl.artist.name}
          </text>
          <text x="100" y="162" fontSize="10" fontWeight="500">{`${serial} / ${vinyl.year}`}</text>
        </>
      )}
    </svg>
  );
}

export function VinylDisc({
  vinyl,
  ref,
}: {
  vinyl: VinylWithRelations;
  ref?: Ref<HTMLSpanElement>;
}) {
  return (
    <span ref={ref} className="disc" style={artworkStyle(vinyl)} aria-hidden="true">
      <span className="wax">
        <span className="label">
          <PrintedLabel vinyl={vinyl} />
        </span>
      </span>
    </span>
  );
}

export function Sleeve({ vinyl, ref }: { vinyl: VinylWithRelations; ref?: Ref<HTMLDivElement> }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const albumKey = `${vinyl.artist.name.trim().toLowerCase()}/${vinyl.title.trim().toLowerCase()}`;
  const cover = vinyl.cover ?? localCovers[albumKey] ?? null;
  return (
    <div ref={ref} className="cover" style={artworkStyle(vinyl)}>
      <PrintedLabel vinyl={vinyl} sleeve />
      {cover && failedUrl !== cover && (
        // Plain img preserves arbitrary cover URLs from the shared API contract.
        <img
          src={cover}
          alt={`Обложка ${vinyl.artist.name} — ${vinyl.title}`}
          ref={(image) => {
            if (image?.complete && image.naturalWidth === 0) setFailedUrl(cover);
          }}
          onError={() => setFailedUrl(cover)}
        />
      )}
    </div>
  );
}
