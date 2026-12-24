"use client";

import { useEffect, useState } from "react";

export function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (document.documentElement.dataset.motion === "off") return;
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <span>
      <span className="sr-only">{roles.join(", ")}</span>
      <span
        aria-hidden="true"
        className="inline-flex overflow-hidden rounded-xl bg-soft px-3.5 py-1.5 text-accent-strong"
      >
        <span key={index} className="role-in whitespace-nowrap">
          {roles[index]}
        </span>
      </span>
    </span>
  );
}
