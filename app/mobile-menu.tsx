"use client";

import { useEffect, useRef } from "react";
import type { Link } from "./data";

// <details> tetap bisa dibuka tanpa JavaScript. Skrip hanya menutupnya
// setelah tautan dipilih, Escape ditekan, atau area lain disentuh.
export function MobileMenu({ items }: { items: Link[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (returnFocus: boolean) => {
      if (!ref.current?.open) return;
      ref.current.open = false;
      if (returnFocus) ref.current.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onPointer = (e: PointerEvent) =>
      !ref.current?.contains(e.target as Node) && close(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <details ref={ref} className="lg:hidden">
      <summary className="-mr-2 flex min-h-11 cursor-pointer list-none items-center gap-2 px-2 font-medium [&::-webkit-details-marker]:hidden">
        Menu
        <svg
          viewBox="0 0 20 20"
          className="menu-icon size-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 6h14" />
          <path d="M3 14h14" />
        </svg>
      </summary>
      <ul className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-bg px-5 pb-4 shadow-[0_16px_24px_-16px_rgb(0_0_0/0.25)] sm:px-8">
        {items.map((item) => (
          <li key={item.href} className="border-t border-line">
            <a
              href={item.href}
              onClick={() => {
                if (ref.current) ref.current.open = false;
              }}
              className="flex min-h-13 items-center text-lg hover:text-accent"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
