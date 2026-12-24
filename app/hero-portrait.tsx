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

export function InitialArt() {
  return (
    <svg
      viewBox={`0 0 ${COLUMNS * PITCH} ${ROWS * PITCH}`}
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      role="img"
      aria-label="Ilustrasi huruf F yang tersusun dari titik"
    >
      {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
        const x = i % COLUMNS;
        const y = Math.floor(i / COLUMNS);
        const on = letter[y - 5]?.[x - 4] === "1";
        const distance = Math.round(Math.hypot(x - 8, y - 10) * 10) / 10;
        return (
          <circle
            key={i}
            cx={(x + 0.5) * PITCH}
            cy={(y + 0.5) * PITCH}
            r={on ? 9.4 : Math.max(1.6, Math.round((5.4 - distance * 0.3) * 10) / 10)}
            className={`pulse-dot ${on ? "fill-sun" : "fill-deep-line"}`}
            style={{ "--d": `${-distance * 0.32}s` } as CSSProperties}
          />
        );
      })}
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
        className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rotate-3 rounded-[2.25rem] bg-sun"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border-[10px] border-surface bg-deep shadow-lift">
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
            <span className="grid size-10 place-items-center rounded-xl bg-soft text-accent-strong">
              <Icon name={badge.icon} />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-bold">{badge.title}</span>
              <span className="mt-0.5 hidden text-xs text-muted sm:block">
                {badge.note}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
