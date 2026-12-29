import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { CSSProperties } from "react";
import { heroBadges, profile } from "./data";
import { Icon } from "./icons";

// Taruh satu berkas di public/ dengan salah satu nama ini dan foto langsung
// menggantikan ilustrasi. Potret tegak 4:5, minimal 900 x 1125 px.
const photoNames = [
  "foto-fajri.jpg",
  "foto-fajri.jpeg",
  "foto-fajri.png",
  "foto-fajri.webp",
];

const findPhoto = () =>
  photoNames.find((name) => existsSync(join(process.cwd(), "public", name)));

// Huruf F dari titik, sementara foto belum ada.
const letter = [
  "111111111",
  "111111111",
  "111111111",
  "111000000",
  "111000000",
  "111111100",
  "111111100",
  "111111100",
  "111000000",
  "111000000",
  "111000000",
  "111000000",
];
const COLUMNS = 17;
const ROWS = 21;
const PITCH = 24;
const RING = 2;

// Titik yang jaraknya dari pusat berdekatan digambar sebagai satu path. Tiap
// titik adalah garis sepanjang nol berujung bulat, jadi mengubah tebal garis
// membesarkan semua titik di tempatnya dengan satu animasi per cincin.
const rings = (() => {
  const found = new Map<
    string,
    { on: boolean; distance: number; dots: string }
  >();
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLUMNS; x++) {
      const on = letter[y - 5]?.[x - 4] === "1";
      const distance = Math.round(Math.hypot(x - 8, y - 10) / RING) * RING;
      const key = `${on}-${distance}`;
      const ring = found.get(key) ?? { on, distance, dots: "" };
      ring.dots += `M${(x + 0.5) * PITCH} ${(y + 0.5) * PITCH}h0`;
      found.set(key, ring);
    }
  }
  return [...found.values()];
})();

export function InitialArt() {
  return (
    <svg
      viewBox={`0 0 ${COLUMNS * PITCH} ${ROWS * PITCH}`}
      preserveAspectRatio="xMidYMid slice"
      className="rest-offscreen size-full fill-none"
      role="img"
      aria-label="Ilustrasi huruf F yang tersusun dari titik"
    >
      {rings.map(({ on, distance, dots }) => (
        <path
          key={`${on}-${distance}`}
          d={dots}
          className={`pulse-ring ${on ? "stroke-sun" : "stroke-deep-line"}`}
          style={
            {
              "--size": `${on ? 18.8 : Math.max(3.2, 10.8 - distance * 0.6)}px`,
              "--d": `${-distance * 0.32}s`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}

const badgePlace = [
  "-left-7 top-[4%] sm:-left-16",
  "-right-7 bottom-[21%] sm:-right-14 sm:bottom-[24%]",
  "-left-7 -bottom-[4%] sm:-left-12 sm:bottom-[4%]",
];

export function HeroPortrait() {
  const photo = findPhoto();

  return (
    <div className="relative mx-auto w-[82%] max-w-[420px]">
      <div
        aria-hidden="true"
        className="absolute -inset-x-10 -inset-y-8 -z-10 rounded-[4rem] dot-field [mask-image:radial-gradient(closest-side,black_55%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rotate-3 rounded-[20px] bg-sun"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border-[10px] border-surface bg-deep shadow-lift">
        {photo ? (
          <Image
            src={`/${photo}`}
            alt={`Potret ${profile.name}`}
            fill
            preload
            sizes="(min-width: 1024px) 420px, 82vw"
            className="object-cover"
          />
        ) : (
          <InitialArt />
        )}
      </div>
      <ul>
        {heroBadges.map((badge, i) => (
          <li
            key={badge.title}
            className={`float absolute flex items-center gap-3 rounded-2xl border border-line bg-surface py-2.5 pr-4 pl-2.5 shadow-lift ${badgePlace[i]}`}
            style={{ "--d": `${i * -2}s` } as CSSProperties}
          >
            <span className="grid size-10 place-items-center rounded-lg bg-soft text-accent-strong">
              <Icon name={badge.icon} />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-bold">{badge.title}</span>
              <span className="mt-0.5 hidden text-[13px] text-muted sm:block">
                {badge.note}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
