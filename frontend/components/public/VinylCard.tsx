"use client";

import type { MouseEventHandler } from "react";
import type { VinylWithRelations } from "@/types";
import { VinylDisc } from "./VinylArtwork";

type Props = {
  vinyl: VinylWithRelations;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function VinylCard({ vinyl, onClick }: Props) {
  return (
    <a className="item" href={`/vinyls/${vinyl.id}`} onClick={onClick}>
      <VinylDisc vinyl={vinyl} />
      <strong>{vinyl.title}</strong>
      <span className="by">{vinyl.artist.name}</span>
      <small>{`${vinyl.year} · ${vinyl.genre}`}</small>
    </a>
  );
}
