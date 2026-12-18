"use client";

import { useState, type CSSProperties } from "react";
import type { Label } from "@/types";

const colors = ["#702e2d", "#455970", "#171411"];
// Original logo files, used when the API has no image for these labels.
const localLogos: Record<string, string> = {
  "emi records": "/images/labels/emi-records.svg",
  "warner bros. records": "/images/labels/warner-bros-records.svg",
  "def jam recordings": "/images/labels/def-jam-recordings.svg",
};

export function LabelMark({ label, priority = false }: { label: Label; priority?: boolean }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const logo = label.logo ?? localLogos[label.name.trim().toLowerCase()] ?? null;
  const initials = label.name
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word[0])
    .join("");
  const style = { "--label-color": colors[(label.id - 1) % colors.length] } as CSSProperties;

  return (
    <div className="label-mark" style={style}>
      <span className="label-initials" aria-hidden="true">
        {initials}
      </span>
      <span className="label-mark-caption" aria-hidden="true">
        VINYL CLUB / {String(label.id).padStart(2, "0")}
      </span>
      {logo && failedUrl !== logo && (
        <img
          src={logo}
          alt={label.name}
          loading={priority ? "eager" : "lazy"}
          ref={(image) => {
            // A cached failure can finish before React attaches the error handler.
            if (image?.complete && image.naturalWidth === 0) setFailedUrl(logo);
          }}
          onError={() => setFailedUrl(logo)}
        />
      )}
    </div>
  );
}
