"use client";

import { useState } from "react";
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
      className="grid size-11 cursor-pointer place-items-center rounded-[10px] border border-line bg-surface transition-colors duration-150 hover:border-accent hover:text-accent"
    >
      <Icon name="moon" className="theme-moon size-5" />
      <Icon name="sun" className="theme-sun size-5" />
    </button>
  );
}

/** Menghentikan semua gerak yang berulang di halaman. */
export function MotionToggle() {
  const [off, setOff] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.motion = off ? "on" : "off";
        setOff(!off);
      }}
      className="motion-control inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-line bg-surface px-4 text-[15px] font-semibold transition-colors duration-150 hover:border-accent hover:text-accent"
    >
      <Icon name={off ? "play" : "pause"} className="size-4" />
      {off ? "Jalankan gerak" : "Jeda gerak"}
    </button>
  );
}
