"use client";

import { useState } from "react";

// Port dari CalculateNextReviewUseCase.kt di repo NeuroDeck (SM‑2).
const ratings = [
  { label: "Lupa", quality: 0 },
  { label: "Sulit", quality: 3 },
  { label: "Oke", quality: 4 },
  { label: "Mudah", quality: 5 },
];

function schedule(quality: number, reviews = 5) {
  const days: number[] = [];
  let ease = 2.5;
  let repetitions = 0;
  let interval = 0;
  for (let i = 0; i < reviews; i++) {
    const miss = 5 - quality;
    ease = Math.max(1.3, ease + 0.1 - miss * (0.08 + miss * 0.02));
    repetitions = quality >= 3 ? repetitions + 1 : 0;
    if (repetitions <= 1) interval = 1;
    else if (repetitions === 2) interval = 6;
    else interval = Math.max(1, Math.round(interval * ease));
    days.push(interval);
  }
  return days;
}

const longest = Math.max(...schedule(5));

export function ReviewSchedule() {
  const [quality, setQuality] = useState(4);

  return (
    <figure>
      <fieldset>
        <legend className="text-lg font-semibold">
          Pilih penilaian di setiap ulasan
        </legend>
        <div className="mt-3 grid grid-cols-4 rounded-xl border border-deep-line p-1">
          {ratings.map((rating) => (
            <label
              key={rating.label}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg font-semibold text-deep-muted transition-colors duration-150 hover:text-deep-ink has-checked:bg-deep-ink has-checked:text-[#0a3d3e] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-deep-ink"
            >
              <input
                type="radio"
                name="penilaian"
                className="sr-only"
                checked={quality === rating.quality}
                onChange={() => setQuality(rating.quality)}
              />
              {rating.label}
            </label>
          ))}
        </div>
      </fieldset>
      <ol className="mt-7 space-y-3" aria-live="polite">
        {schedule(quality).map((days, i) => (
          <li
            key={i}
            className="grid grid-cols-[4.5rem_1fr_4rem] items-center gap-3"
          >
            <span className="text-[15px] text-deep-muted">Ulasan {i + 1}</span>
            <span className="block h-6 overflow-hidden rounded-md bg-white/6" aria-hidden="true">
              <span
                className="block h-full rounded-md bg-deep-accent transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(calc(max(${(days / longest) * 100}%, 4px) - 100%))`,
                }}
              />
            </span>
            <span className="text-right font-medium tabular-nums">
              {days} hari
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-6 text-[15px] leading-relaxed text-deep-muted">
        Jarak ke ulasan berikutnya, dihitung dengan rumus SM‑2 yang sama seperti
        di aplikasi.
      </figcaption>
    </figure>
  );
}
