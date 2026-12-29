"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { labels, matrix } from "./evaluation";
import { Icon } from "./icons";

const PER_ROW = 6;
const PITCH = 13;
const GAP = 16;
const COLUMN = PER_ROW * PITCH;
const WIDTH = 5 * COLUMN + 4 * GAP;
const ROWS = 18;
const HEIGHT = ROWS * PITCH;

// Acak yang tetap, supaya hasil server dan browser sama.
const noise = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

const dots = labels.flatMap((_, guess) => {
  const correct = Array.from({ length: matrix[guess][guess] }, () => guess);
  const wrong = matrix.flatMap((row, truth) =>
    truth === guess ? [] : Array.from({ length: row[guess] }, () => truth),
  );
  return [...correct, ...wrong].map((truth, i) => ({
    guess,
    truth,
    x: guess * (COLUMN + GAP) + (i % PER_ROW) * PITCH + PITCH / 2,
    y: HEIGHT - Math.floor(i / PER_ROW) * PITCH - PITCH / 2,
  }));
});
const wrongCount = dots.filter((d) => d.guess !== d.truth).length;

export function SortedPhotos() {
  const ref = useRef<HTMLElement>(null);
  // Tanpa JavaScript atau dengan reduced motion, titik tampil sudah rapi.
  const [state, setState] = useState<"done" | "wait" | "run">("done");
  const [round, setRound] = useState(0);

  useEffect(() => {
    const figure = ref.current;
    if (!figure) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          setState("run");
          observer.disconnect();
        } else if (!entry.isIntersecting) {
          setState("wait");
        }
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} data-sort={state}>
      <svg
        key={round}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block w-full overflow-visible"
        role="img"
        aria-label={`${dots.length} titik mewakili foto sampah yang dikelompokkan model ke lima jenis. ${wrongCount} di antaranya salah tebak.`}
      >
        {dots.map((dot, i) => {
          const wrong = dot.guess !== dot.truth;
          const seed = i + round * 1000;
          const style = {
            "--x": `${Math.round(noise(seed) * WIDTH - dot.x)}px`,
            "--y": `${Math.round(noise(seed + 500) * HEIGHT - dot.y)}px`,
            "--d": `${200 + Math.round(noise(seed + 900) * 500)}ms`,
          } as CSSProperties;
          return (
            <circle
              key={i}
              cx={dot.x}
              cy={dot.y}
              r={wrong ? 4.1 : 4.7}
              className={`sort-dot ${
                wrong ? "fill-surface stroke-mark stroke-[2.2]" : "fill-accent"
              }`}
              style={style}
            />
          );
        })}
      </svg>
      <div
        className="mt-3 grid grid-cols-5 gap-x-[3.5%] border-t border-line pt-2 text-xs leading-snug text-muted sm:text-[13px]"
        aria-hidden="true"
      >
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <span className="max-w-[46ch] text-[15px] leading-relaxed text-muted">
          Satu titik adalah satu foto sampah. Model mengelompokkan {dots.length}{" "}
          foto validasi, dan{" "}
          <span className="whitespace-nowrap font-semibold text-mark">
            <svg
              viewBox="0 0 12 12"
              className="mr-1 inline size-3 -translate-y-px"
              aria-hidden="true"
            >
              <circle
                cx="6"
                cy="6"
                r="4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              />
            </svg>
            {wrongCount} salah tebak
          </span>
          .
        </span>
        <button
          type="button"
          onClick={() => {
            setRound((r) => r + 1);
            setState("run");
          }}
          className="motion-control inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-line bg-surface px-4 text-[15px] font-semibold transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          <Icon name="shuffle" className="size-4" />
          Acak, lalu susun lagi
        </button>
      </figcaption>
    </figure>
  );
}
