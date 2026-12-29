import type { CSSProperties } from "react";
import { MotionToggle } from "./controls";
import { orbit, skills } from "./data";
import { ToolLogo } from "./icons";
import { toolIcons, type ToolIcon } from "./tool-icons";

function Ring({ items, inner }: { items: ToolIcon[]; inner?: boolean }) {
  return items.map((name, i) => (
    <li
      key={name}
      title={toolIcons[name].label}
      className={`orbit-item grid place-items-center rounded-2xl border border-line bg-white text-[#0c2022] shadow-lift ${
        inner ? "orbit-inner size-11 md:size-14" : "size-12 md:size-16"
      }`}
      style={
        {
          "--at": `${(i / items.length) * 100 + (inner ? 8 : 0)}%`,
          "--turn": inner ? "-100%" : "100%",
          "--time": inner ? "60s" : "90s",
        } as CSSProperties
      }
    >
      <ToolLogo
        name={name}
        className={inner ? "size-6 md:size-7" : "size-6 md:size-8"}
      />
      <span className="sr-only">{toolIcons[name].label}</span>
    </li>
  ));
}

export function Toolkit() {
  return (
    <>
      <div className="reveal relative mt-10 overflow-hidden rounded-[20px] border border-line bg-surface shadow-lift">
        <div
          aria-hidden="true"
          className="absolute inset-0 dot-field [mask-image:radial-gradient(closest-side,transparent_35%,black)]"
        />
        <div className="orbit rest-offscreen relative h-[470px] md:h-[500px]">
          <svg
            className="absolute inset-0 size-full fill-none stroke-accent"
            aria-hidden="true"
          >
            <ellipse
              cx="50%"
              cy="50%"
              strokeOpacity="0.35"
              style={{ rx: "var(--rx)", ry: "var(--ry)" } as CSSProperties}
            />
            <ellipse
              cx="50%"
              cy="50%"
              className="orbit-inner"
              strokeOpacity="0.5"
              strokeDasharray="3 8"
              strokeLinecap="round"
              style={{ rx: "var(--rx)", ry: "var(--ry)" } as CSSProperties}
            />
          </svg>
          <ul>
            <Ring items={orbit.outer} />
            <Ring items={orbit.inner} inner />
          </ul>
          <p className="absolute top-1/2 left-1/2 grid size-28 -translate-1/2 place-content-center rounded-full bg-deep text-center text-deep-ink shadow-lift md:size-44">
            <span className="font-display text-[32px] leading-none text-deep-accent md:text-[48px]">
              {orbit.outer.length + orbit.inner.length}
            </span>
            <span className="mt-1 text-[13px] md:text-[15px]">alat di orbit</span>
          </p>
        </div>
        <div className="absolute right-4 bottom-4 hidden md:block">
          <MotionToggle />
        </div>
      </div>
      <div className="mt-4 flex justify-center md:hidden">
        <MotionToggle />
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <li
            key={skill.group}
            className="reveal rounded-2xl border border-line bg-surface p-5"
          >
            <h3 className="flex items-start justify-between gap-3 font-bold">
              {skill.group}
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-soft text-[13px] text-accent-strong tabular-nums">
                {skill.items.length}
              </span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <li
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-bg px-3 py-1.5 text-[13px] font-medium"
                >
                  {item.icon && (
                    <ToolLogo name={item.icon} mono className="size-3.5 text-accent" />
                  )}
                  {item.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
