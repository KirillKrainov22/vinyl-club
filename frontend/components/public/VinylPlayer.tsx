"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { VinylWithRelations } from "@/types";
import { Sleeve, VinylDisc } from "./VinylArtwork";

export type DiscOrigin = { x: number; y: number; width: number };

type Props = {
  vinyl: VinylWithRelations;
  origin?: DiscOrigin;
  onClose?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
};

export function VinylPlayer({ vinyl, origin, onClose, onPrevious, onNext }: Props) {
  const targetRef = useRef<HTMLDivElement>(null);
  const sleeveRef = useRef<HTMLDivElement>(null);
  const flightRef = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const target = targetRef.current;
    const sleeve = sleeveRef.current;
    const flight = flightRef.current;
    if (!target || !sleeve || !flight) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setLanded(false);
    setSpinning(false);
    let animation: Animation | undefined;
    const land = () => {
      setLanded(true);
      setSpinning(!motion.matches);
    };
    const onMotionChange = () => {
      setReducedMotion(motion.matches);
      if (motion.matches) {
        animation?.cancel();
        setLanded(true);
        setSpinning(false);
      }
    };
    setReducedMotion(motion.matches);
    motion.addEventListener("change", onMotionChange);

    if (motion.matches) {
      land();
    } else {
      const end = target.getBoundingClientRect();
      const start = origin ?? sleeve.getBoundingClientRect();
      const x = start.x - end.x + (start.width - end.width) / 2;
      const y = start.y - end.y + (start.width - end.width) / 2;
      Object.assign(flight.style, {
        left: `${end.x}px`,
        top: `${end.y}px`,
        width: `${end.width}px`,
        visibility: "visible",
      });
      animation = flight.animate(
        [
          {
            transform: `translate(${x}px,${y}px) scale(${start.width / end.width}) rotate(-90deg)`,
          },
          { transform: `translate(${x * 0.45}px,${y * 0.45 - 35}px) scale(1.05) rotate(-35deg)` },
          { transform: "none" },
        ],
        { duration: 790, easing: "cubic-bezier(.25,.55,.3,1)" },
      );
      animation.onfinish = land;
    }
    return () => {
      animation?.cancel();
      motion.removeEventListener("change", onMotionChange);
    };
  }, [origin, vinyl.id]);

  return (
    <>
      <div className="top">
        <small>{`VC — ${String(vinyl.id).padStart(3, "0")} / Пластинка`}</small>
        {onClose ? (
          <button className="close" aria-label="Закрыть" onClick={onClose}>
            ×
          </button>
        ) : (
          <Link className="close" href="/" aria-label="Вернуться в каталог">
            ×
          </Link>
        )}
      </div>
      <div className="detail">
        <div className="info">
          <Sleeve vinyl={vinyl} ref={sleeveRef} />
          <h2 id="album">{vinyl.title}</h2>
          <div className="artist">
            <Link href={`/artists/${vinyl.artistId}`}>{vinyl.artist.name}</Link>
          </div>
          <div className="facts">{`${vinyl.year} · ${vinyl.genre} · ${vinyl.trackCount} тр. · ${vinyl.duration} мин`}</div>
          <p>{vinyl.description}</p>
          <small>
            <Link href={`/labels/${vinyl.labelId}`}>{vinyl.label.name}</Link>
          </small>
        </div>
        <div className={`deck${spinning ? " spin" : ""}`} aria-label="Проигрыватель винила">
          <div className="platter">
            <div
              className="target"
              ref={targetRef}
              style={{ visibility: landed ? "visible" : "hidden" }}
            >
              <VinylDisc vinyl={vinyl} />
            </div>
          </div>
          <div className="arm" aria-hidden="true">
            <i />
          </div>
          <button
            className="switch"
            aria-label="Остановить или запустить вращение"
            aria-pressed={spinning}
            disabled={!landed}
            hidden={reducedMotion}
            onClick={() => setSpinning(!spinning)}
          >
            {spinning ? "STOP" : "START"}
          </button>
        </div>
      </div>
      <div className="bottom">
        {onPrevious ? (
          <button onClick={onPrevious}>← Назад</button>
        ) : (
          <Link className="pill" href="/">
            ← Каталог
          </Link>
        )}
        <small>Vinyl Club / 33 ⅓</small>
        {onNext && <button onClick={onNext}>Дальше →</button>}
      </div>
      <div
        className="fly"
        ref={flightRef}
        hidden={landed}
        style={{ visibility: "hidden" }}
        aria-hidden="true"
      >
        <VinylDisc vinyl={vinyl} />
      </div>
    </>
  );
}
