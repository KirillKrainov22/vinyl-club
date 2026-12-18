"use client";

import { useState, type CSSProperties } from "react";
import type { Artist } from "@/types";

const colors = ["#702e2d", "#455970", "#171411"];
// User-provided photos; an image URL from the API takes priority.
const localPhotos: Record<string, string> = {
  madonna: "/images/artists/madonna.jpg",
  queen: "/images/artists/queen.jpg",
  "kanye west": "/images/artists/kanye-west.jpg",
};

export function ArtistPortrait({
  artist,
  priority = false,
}: {
  artist: Artist;
  priority?: boolean;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const photo = artist.photo ?? localPhotos[artist.name.trim().toLowerCase()] ?? null;
  const initials = artist.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  const style = { "--portrait-color": colors[(artist.id - 1) % colors.length] } as CSSProperties;

  return (
    <div className="artist-portrait" style={style}>
      <span className="artist-monogram" aria-hidden="true">
        {initials}
      </span>
      <span className="artist-portrait-caption" aria-hidden="true">
        VINYL CLUB / {String(artist.id).padStart(2, "0")}
      </span>
      {photo && failedUrl !== photo && (
        <img
          src={photo}
          alt={artist.name}
          loading={priority ? "eager" : "lazy"}
          ref={(image) => {
            // A cached failure can finish before React attaches the error handler.
            if (image?.complete && image.naturalWidth === 0) setFailedUrl(photo);
          }}
          onError={() => setFailedUrl(photo)}
        />
      )}
    </div>
  );
}
