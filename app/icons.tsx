import { toolIcons, type ToolIcon } from "./tool-icons";

const shapes = {
  arrow: "M2.5 12h18M14 5.5 20.5 12 14 18.5",
  external: "M7 17 17 7M8.5 7H17v8.5",
  down: "M12 4v15M6 13.5 12 19.5l6-6",
  mail: "M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5",
  server: "M4 4.5h16v6H4zM4 13.5h16v6H4zM7.5 7.5h.01M7.5 16.5h.01M11 7.5h5.5M11 16.5h5.5",
  chart: "M4 4v16h16M8 15.5l3.5-4.5 3 2.5L19.5 7",
  network:
    "M5 6.5a1.8 1.8 0 1 0 0-.01M5 17.5a1.8 1.8 0 1 0 0-.01M19 12a1.8 1.8 0 1 0 0-.01M12 4.5a1.8 1.8 0 1 0 0-.01M12 19.5a1.8 1.8 0 1 0 0-.01M6.7 7 17.4 11.4M6.7 17 17.4 12.6M6.6 6.2l3.8-1.3M6.6 17.8l3.8 1.3M13.4 5.6l4.4 5M13.4 18.4l4.4-5",
  teach: "M3.5 4.5h17v11h-17zM12 15.5v4M8 20.5l4-2 4 2M7.5 8.5h6M7.5 11.5h9",
  school: "M12 4 2.5 8.8 12 13.5l9.5-4.7zM6 10.8v5.4c1.6 1.7 3.6 2.5 6 2.5s4.4-.8 6-2.5v-5.4M21.5 8.8v5.7",
  book: "M12 6.5C10 5 7.3 4.5 4 4.5v13.5c3.3 0 6 .5 8 2 2-1.5 4.7-2 8-2V4.5c-3.3 0-6 .5-8 2zM12 6.5V20",
  spark: "M12 3.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2z",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4",
  shuffle: "M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c1.7 0 2.9-1.2 3.9-2.8M13.6 9.8C14.6 8.2 15.8 7 17.5 7H21M18 4l3 3-3 3M18 14l3 3-3 3",
  pause: "M8 5v14M16 5v14",
  play: "M7.5 5v14l11-7z",
} as const;

export type IconName = keyof typeof shapes;

export function Icon({
  name,
  className = "size-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={shapes[name]} />
    </svg>
  );
}

export function ToolLogo({
  name,
  className = "size-5",
  mono,
}: {
  name: ToolIcon | "linkedin";
  className?: string;
  mono?: boolean;
}) {
  const icon = toolIcons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill={mono || !icon.color ? "currentColor" : icon.color}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Tanda pengenal situs: huruf F dari titik. */
export function Monogram({ className = "size-9" }: { className?: string }) {
  const cells = ["111", "100", "110", "100"];
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="11" className="fill-deep" />
      {cells.flatMap((row, y) =>
        [...row].map((on, x) => (
          <circle
            key={`${x}-${y}`}
            cx={10.5 + x * 7.5}
            cy={7.5 + y * 7}
            r={on === "1" ? 2.9 : 1.1}
            className={on === "1" ? "fill-sun" : "fill-deep-line"}
          />
        )),
      )}
    </svg>
  );
}
