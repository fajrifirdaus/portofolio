"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("tema", next);
    } catch {
      // Penyimpanan diblokir: tema tetap berganti untuk kunjungan ini.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ganti tema terang atau gelap"
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface transition-colors duration-150 hover:border-accent hover:text-accent"
    >
      <Icon name="moon" className="theme-moon size-5" />
      <Icon name="sun" className="theme-sun size-5" />
    </button>
  );
}

// Keadaan disimpan di <html data-motion>, jadi semua tombol jeda selalu sama.
const watchMotion = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-motion"],
  });
  return () => observer.disconnect();
};
const motionIsOff = () => document.documentElement.dataset.motion === "off";

/** Menghentikan semua gerak yang berulang di halaman. */
export function MotionToggle({ compact }: { compact?: boolean }) {
  const off = useSyncExternalStore(watchMotion, motionIsOff, () => false);
  const label = off ? "Jalankan gerak" : "Jeda gerak";

  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.motion = off ? "on" : "off";
      }}
      aria-label={compact ? label : undefined}
      className={`motion-control cursor-pointer items-center transition-colors duration-150 hover:text-accent ${
        compact
          ? "grid size-11 shrink-0 place-items-center rounded-full text-muted"
          : "inline-flex min-h-11 gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold hover:border-accent"
      }`}
    >
      <Icon name={off ? "play" : "pause"} className="size-4" />
      {!compact && label}
    </button>
  );
}
