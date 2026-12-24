import { scores } from "./evaluation";

const MIN = 0.93;
const MAX = 0.98;
const format = (n: number, digits: number) =>
  n.toFixed(digits).replace(".", ",");

const row =
  "grid grid-cols-[7.75rem_1fr_2.75rem] items-center gap-3 sm:grid-cols-[9rem_1fr_3rem]";

export function ModelScores() {
  return (
    <figure className="text-[13px] sm:text-sm">
      <figcaption className="text-base font-bold">
        Delapan model pada foto yang sama
      </figcaption>
      <ul className="mt-3">
        {scores.map((score, i) => (
          <li
            key={score.name}
            className={`${row} min-h-8 ${i === 0 ? "font-bold" : "text-muted"}`}
          >
            <span>{score.name}</span>
            <span className="relative h-px bg-line" aria-hidden="true">
              <span
                className={`absolute top-1/2 -translate-1/2 rounded-full ${
                  i === 0 ? "size-4 bg-sun" : "size-2.5 bg-accent"
                }`}
                style={{ left: `${((score.value - MIN) / (MAX - MIN)) * 100}%` }}
              />
            </span>
            <span className="text-right tabular-nums">
              {format(score.value, 3)}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-muted">
        Macro-F1 di epoch terbaik. Sumbu {format(MIN, 2)} sampai{" "}
        {format(MAX, 2)}, tidak dari nol.
      </p>
    </figure>
  );
}
