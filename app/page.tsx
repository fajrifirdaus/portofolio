import type { CSSProperties, ReactNode } from "react";
import { ThemeToggle } from "./controls";
import {
  about,
  education,
  experience,
  facts,
  focusAreas,
  numbers,
  profile,
  projects,
  spotlight,
  type Project,
} from "./data";
import { ModelScores } from "./figures";
import { HeroPortrait, InitialArt } from "./hero-portrait";
import { Icon, Monogram, ToolLogo } from "./icons";
import belajar from "./images/neurodeck-belajar.webp";
import { MobileMenu } from "./mobile-menu";
import { Phone, ProjectVisual } from "./project-visual";
import { ReviewSchedule } from "./review-schedule";
import { RoleRotator } from "./role-rotator";
import { SortedPhotos } from "./sorted-photos";
import { Toolkit } from "./toolkit";

const container = "mx-auto w-full max-w-[1180px] px-5 sm:px-8";
const button =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-6 font-semibold transition-colors duration-150";
const primaryButton = `${button} border-accent bg-accent text-on-accent hover:border-accent-strong hover:bg-accent-strong`;
const secondaryButton = `${button} border-line bg-surface hover:border-accent hover:text-accent`;
const nudge =
  "transition-transform duration-200 ease-out group-hover/btn:translate-x-1";
const sectionTitle =
  "font-display text-[34px] leading-[1.08] md:text-[52px]";
const tag =
  "rounded-full border border-line px-2.5 py-1 text-[13px] font-medium text-muted";

const nav = [
  { label: "Tentang", href: "#tentang" },
  { label: "Alat", href: "#alat" },
  { label: "Proyek", href: "#proyek" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Kontak", href: "#kontak" },
];

const external = { target: "_blank", rel: "noopener noreferrer" };
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Section({
  id,
  title,
  intro,
  alt,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  alt?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-judul`}
      className={`py-16 md:py-24 ${alt ? "border-y border-line bg-alt" : ""}`}
    >
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id={`${id}-judul`} className={`max-w-[17ch] ${sectionTitle}`}>
            {title}
          </h2>
          {intro && (
            <p className="max-w-[44ch] leading-relaxed text-muted md:pb-1.5">
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function Socials({ dark }: { dark?: boolean }) {
  const style = `grid size-12 place-items-center rounded-full border transition-colors duration-150 ${
    dark
      ? "border-white/20 hover:border-deep-accent hover:text-deep-accent"
      : "border-line bg-surface hover:border-accent hover:text-accent"
  }`;
  return (
    <ul className="flex gap-3">
      <li>
        <a href={profile.github} {...external} aria-label="GitHub" className={style}>
          <ToolLogo name="github" mono />
        </a>
      </li>
      <li>
        <a href={profile.linkedin} {...external} aria-label="LinkedIn" className={style}>
          <ToolLogo name="linkedin" mono className="size-[18px]" />
        </a>
      </li>
      <li>
        <a href={`mailto:${profile.email}`} aria-label="Kirim email" className={style}>
          <Icon name="mail" />
        </a>
      </li>
    </ul>
  );
}

function ProjectCard({
  item,
  size,
}: {
  item: Project;
  size: "lead" | "wide" | "small";
}) {
  const lead = size === "lead";
  return (
    <li
      id={lead ? item.id : undefined}
      className={`reveal group flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent hover:shadow-lift ${
        {
          lead: "md:col-span-2 lg:col-span-6 lg:grid lg:grid-cols-[1.1fr_1fr]",
          wide: "lg:col-span-3",
          small: "lg:col-span-2",
        }[size]
      }`}
    >
      {item.visual && (
        <div
          className={`relative overflow-hidden bg-deep ${
            {
              lead: "aspect-[16/10] lg:aspect-auto lg:min-h-[380px]",
              wide: "aspect-[16/10] lg:aspect-[16/9]",
              small: "aspect-[16/10]",
            }[size]
          }`}
        >
          <ProjectVisual kind={item.visual} />
        </div>
      )}
      <div className={`flex grow flex-col p-5 md:p-6 ${lead ? "lg:p-9" : ""}`}>
        <p className="flex items-center justify-between gap-4 text-[13px]">
          <span className="rounded-full bg-soft px-3 py-1 font-bold text-accent-strong">
            {item.category}
          </span>
          <span className="font-medium text-muted tabular-nums">{item.year}</span>
        </p>
        <h3
          className={`mt-4 font-display leading-tight ${
            { lead: "text-[32px] md:text-[40px]", wide: "text-[28px]", small: "text-2xl" }[size]
          }`}
        >
          {item.title}
        </h3>
        <p className="mt-1 text-[15px] font-semibold text-accent">{item.role}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          {item.description}
        </p>
        <ul className="mt-4 mb-5 flex flex-wrap gap-1.5">
          {item.tech.map((name) => (
            <li key={name} className={tag}>
              {name}
            </li>
          ))}
        </ul>
        <ul className="mt-auto flex flex-wrap gap-x-5 border-t border-line pt-3 text-[15px] font-bold">
          {item.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...external}
                aria-label={`${link.label}: ${item.title}`}
                className="group/btn inline-flex min-h-11 items-center gap-1.5 text-accent hover:text-accent-strong"
              >
                {link.label}
                <Icon
                  name="external"
                  className="size-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </a>
            </li>
          ))}
          {item.demo && (
            <li>
              <a
                href={item.demo.href}
                className="group/btn inline-flex min-h-11 items-center gap-1.5 hover:text-accent"
              >
                {item.demo.label}
                <Icon
                  name="down"
                  className="size-4 transition-transform duration-200 ease-out group-hover/btn:translate-y-0.5"
                />
              </a>
            </li>
          )}
        </ul>
      </div>
    </li>
  );
}

const pictured = projects.filter((item) => item.visual);
const compact = projects.filter((item) => !item.visual);

export default function Home() {
  const { neurodeck, sampah } = spotlight;

  return (
    <>
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-30 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Lewati ke isi
      </a>

      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className={`${container} flex min-h-[72px] items-center justify-between gap-4`}>
          <a href="#isi" className="inline-flex min-h-11 items-center gap-3">
            <Monogram />
            <span className="font-display text-lg">{profile.shortName}</span>
          </a>
          <nav aria-label="Navigasi utama" className="flex items-center gap-3">
            <ul className="mr-3 hidden items-center gap-1 text-[15px] font-medium lg:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-full px-4 text-muted transition-colors duration-150 hover:bg-soft hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeToggle />
            {profile.cv && (
              <a
                href={profile.cv}
                download
                className="hidden min-h-11 items-center rounded-full border border-accent px-5 font-semibold text-accent transition-colors duration-150 hover:bg-soft sm:inline-flex"
              >
                CV
              </a>
            )}
            <MobileMenu items={nav} />
          </nav>
        </div>
      </header>

      <main id="isi" tabIndex={-1} className="outline-none">
        <section aria-label="Perkenalan" className="relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-[radial-gradient(48rem_36rem_at_88%_10%,var(--soft),transparent_70%),radial-gradient(34rem_26rem_at_2%_100%,color-mix(in_srgb,var(--sun)_16%,transparent),transparent_70%)]"
          />
          <div
            className={`${container} grid items-center gap-x-20 gap-y-16 pt-12 pb-20 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.12fr_1fr] lg:py-16 lg:max-xl:gap-x-24`}
          >
            <div>
              <h1 className="hero-in font-display" style={order(0)}>
                <span className="block text-[28px] leading-tight md:text-4xl">
                  Halo, saya
                </span>{" "}
                <span className="mt-2 block text-[46px] leading-[0.98] tracking-[-0.04em] text-accent sm:text-[64px] xl:text-[80px]">
                  {profile.firstName}{" "}
                  <span className="whitespace-nowrap">{profile.shortName}</span>
                </span>
              </h1>
              <p
                className="hero-in mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg font-bold sm:text-2xl"
                style={order(1)}
              >
                seorang <RoleRotator roles={profile.roles} />
              </p>
              <p
                className="hero-in mt-6 max-w-[46ch] text-[17px] leading-relaxed text-muted"
                style={order(2)}
              >
                {profile.focus} {profile.status}.
              </p>
              <div
                className="hero-in mt-8 grid gap-3 sm:flex sm:flex-wrap"
                style={order(3)}
              >
                <a href="#proyek" className={primaryButton}>
                  Lihat proyek
                  <Icon name="arrow" className={`size-5 ${nudge}`} />
                </a>
                {profile.cv ? (
                  <a href={profile.cv} download className={secondaryButton}>
                    Unduh CV
                  </a>
                ) : (
                  <a href="#kontak" className={secondaryButton}>
                    Hubungi saya
                  </a>
                )}
              </div>
              <div className="hero-in mt-8" style={order(4)}>
                <Socials />
              </div>
            </div>
            <div className="hero-in" style={order(2)}>
              <HeroPortrait />
            </div>
          </div>
        </section>

        <Section id="tentang" title="Tentang saya" alt>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.35fr]">
            <div className="on-deep reveal relative isolate flex flex-col justify-between gap-12 overflow-hidden rounded-[2rem] bg-deep p-7 text-deep-ink md:p-9">
              <svg
                viewBox="0 0 200 200"
                aria-hidden="true"
                className="absolute -right-20 -bottom-20 -z-10 size-52 md:-right-16 md:-bottom-16 md:size-72 fill-none stroke-deep-line"
              >
                {[30, 50, 70, 90].map((r) => (
                  <circle key={r} cx="100" cy="100" r={r} />
                ))}
                <circle cx="100" cy="30" r="6" className="fill-sun stroke-none" />
                <circle cx="36" cy="37" r="4" className="fill-deep-ink stroke-none" />
                <circle cx="57" cy="125" r="4" className="fill-deep-accent stroke-none" />
              </svg>
              <p className="font-display text-[27px] leading-[1.2] md:text-[34px]">
                {about[0]}
              </p>
              <a
                href="#pengalaman"
                className="group/btn inline-flex min-h-11 items-center gap-2 self-start font-bold text-deep-accent"
              >
                Lihat pengalaman
                <Icon name="arrow" className={`size-5 ${nudge}`} />
              </a>
            </div>
            <div className="flex flex-col gap-6">
              <p className="reveal text-[17px] leading-relaxed text-muted">
                {about[1]}
              </p>
              <dl className="reveal grid grid-cols-3 gap-3 md:gap-4">
                {numbers.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col-reverse justify-end rounded-3xl border border-line bg-surface p-4 md:p-5"
                  >
                    <dt className="mt-1.5 text-[13px] leading-snug text-muted md:text-[15px]">
                      {item.label}
                    </dt>
                    <dd className="font-display text-[34px] leading-none text-accent md:text-[52px]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <dl className="reveal grid gap-x-6 gap-y-5 rounded-3xl border border-line bg-surface p-5 sm:grid-cols-2 md:p-6">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-accent-strong">
                      <Icon name={fact.icon} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[13px] text-muted">{fact.label}</dt>
                      <dd className="font-semibold break-words">
                        {fact.label === "Email" ? (
                          <a href={`mailto:${fact.value}`} className="hover:text-accent">
                            {fact.value}
                          </a>
                        ) : (
                          fact.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area) => (
              <li
                key={area.title}
                className="reveal flex gap-4 rounded-3xl border border-line bg-surface p-5 sm:block sm:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-[#0c2022]">
                  <Icon name={area.icon} className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold sm:mt-5">{area.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted sm:mt-2">
                    {area.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="alat"
          title="Alat yang saya pakai"
          intro="Logo yang mengorbit berasal dari daftar di bawahnya, yang dikelompokkan menurut kegunaan."
        >
          <Toolkit />
        </Section>

        <Section
          id="proyek"
          title="Proyek pilihan"
          intro="Gambar Talentry adalah halaman depan situsnya. Gambar lainnya dari aplikasi, rancangan, atau hasil di repo masing-masing."
          alt
        >
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {pictured.map((item, i) => (
              <ProjectCard
                key={item.id}
                item={item}
                size={i === 0 ? "lead" : i < 3 ? "wide" : "small"}
              />
            ))}
          </ul>
          <h3 className="mt-14 font-display text-[26px]">Proyek lain</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {compact.map((item) => (
              <li
                key={item.id}
                className="reveal flex flex-col rounded-3xl border border-line bg-surface p-5"
              >
                <p className="flex justify-between gap-4 text-[13px]">
                  <span className="font-bold text-accent">{item.category}</span>
                  <span className="text-muted tabular-nums">{item.year}</span>
                </p>
                <h4 className="mt-2 text-lg leading-snug font-bold">{item.title}</h4>
                <p className="text-[15px] font-medium text-muted">{item.role}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {item.description}
                </p>
                {item.tech.length > 0 && (
                  <ul className="mt-auto flex gap-1.5 pt-3">
                    {item.tech.map((name) => (
                      <li key={name} className={tag}>
                        {name}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <section aria-labelledby="dekat-judul" className="py-16 md:py-24">
          <div className={container}>
            <h2 id="dekat-judul" className={`max-w-[20ch] ${sectionTitle}`}>
              Dua proyek yang bisa dicoba di sini
            </h2>

            <article
              id="neurodeck"
              className="on-deep reveal relative isolate mt-10 grid gap-x-12 gap-y-12 overflow-hidden rounded-[2rem] bg-deep p-6 text-deep-ink md:p-12 lg:grid-cols-[1fr_1.45fr]"
            >
              <div className="flex flex-col">
                <h3 className="font-display text-[30px] leading-[1.1] md:text-[40px]">
                  {neurodeck.title}
                </h3>
                <p className="mt-5 leading-relaxed text-deep-muted">
                  {neurodeck.text}
                </p>
                <p className="mt-4 leading-relaxed text-deep-muted">
                  {neurodeck.role}
                </p>
                <p className="mt-8 flex items-end gap-4 lg:mt-auto lg:pt-8">
                  <span className="font-display text-7xl leading-[0.8] text-deep-accent md:text-[88px]">
                    {neurodeck.stat.value}
                  </span>
                  <span className="max-w-[12ch] leading-snug text-deep-muted">
                    {neurodeck.stat.label}
                  </span>
                </p>
              </div>
              <div className="grid items-center gap-8 sm:grid-cols-[1fr_168px]">
                <ReviewSchedule />
                <Phone
                  src={belajar}
                  alt="Tombol penilaian yang sama di layar belajar NeuroDeck"
                  className="mx-auto hidden w-[168px] rotate-3 sm:block"
                />
              </div>
            </article>

            <article
              id="sampah"
              className="reveal mt-6 rounded-[2rem] border border-line bg-surface p-6 md:p-12"
            >
              <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
                <h3 className="max-w-[18ch] font-display text-[30px] leading-[1.1] md:text-[40px]">
                  {sampah.title}
                </h3>
                <p className="flex items-end gap-4">
                  <span className="font-display text-[64px] leading-[0.8] text-accent md:text-[80px]">
                    {sampah.stat.value}
                  </span>
                  <span className="max-w-[22ch] text-[15px] leading-snug text-muted">
                    {sampah.stat.label}
                  </span>
                </p>
              </div>
              <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
                <div>
                  <SortedPhotos />
                  <p className="mt-8 border-t border-line pt-6 leading-relaxed text-muted">
                    {sampah.role}
                  </p>
                </div>
                <div className="space-y-6">
                  <ModelScores />
                  <p className="border-t border-line pt-6 leading-relaxed text-muted">
                    {sampah.result}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          id="pengalaman"
          aria-labelledby="pengalaman-judul"
          className="border-y border-line bg-alt py-16 md:py-24"
        >
          <div className={`${container} grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]`}>
            <div className="self-start lg:sticky lg:top-28">
              <h2 id="pengalaman-judul" className={sectionTitle}>
                Pengalaman dan pendidikan
              </h2>
              <ul className="mt-8 space-y-4">
                {education.map((item) => (
                  <li
                    key={item.school}
                    className="flex gap-4 rounded-3xl border border-line bg-surface p-5"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-[#0c2022]">
                      <Icon name="school" className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-bold">{item.school}</h3>
                      <p className="mt-0.5 text-[15px] text-muted">{item.program}</p>
                      <p className="mt-0.5 text-[15px] text-muted tabular-nums">
                        {item.period}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <ol className="relative space-y-5 pl-9 md:pl-14">
              <span
                aria-hidden="true"
                className="grow-line absolute top-8 bottom-8 left-[9px] w-0.5 rounded bg-accent md:left-[15px]"
              />
              {experience.map((item) => (
                <li
                  key={`${item.role}-${item.period}`}
                  className="relative rounded-3xl border border-line bg-surface p-5 md:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-9 size-5 rounded-full border-[5px] border-accent bg-alt md:top-9 md:-left-[50px] md:size-5"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 md:flex-nowrap">
                    <h3 className="max-w-[22ch] font-display text-[22px] leading-tight md:text-[26px]">
                      {item.role}
                    </h3>
                    <p className="shrink-0 rounded-full bg-soft px-3 py-1 text-sm font-bold text-accent-strong tabular-nums">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-2 font-semibold text-accent">{item.place}</p>
                  {item.detail && (
                    <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  )}
                  {item.tags && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((name) => (
                        <li key={name} className={tag}>
                          {name}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.link && (
                    <a
                      href={item.link.href}
                      {...external}
                      aria-label={`${item.link.label}: ${item.link.about}`}
                      className="group/btn mt-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold text-accent hover:text-accent-strong"
                    >
                      {item.link.label}
                      <Icon
                        name="external"
                        className="size-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer
        id="kontak"
        aria-labelledby="kontak-judul"
        className="on-deep relative isolate overflow-hidden bg-night text-deep-ink"
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 -z-10 w-2/3 dot-field opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <div className={`${container} relative pt-16 pb-10 md:pt-24`}>
          <div
            aria-hidden="true"
            className="absolute top-20 right-8 hidden aspect-square w-[340px] overflow-hidden rounded-[2.25rem] bg-deep lg:block"
          >
            <InitialArt />
          </div>
          <h2
            id="kontak-judul"
            className="max-w-[14ch] font-display text-[40px] leading-[1.05] md:text-[68px]"
          >
            Ada proyek atau posisi yang cocok?
          </h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-deep-muted">
            Saya terbuka untuk peluang kerja, magang, dan kolaborasi. Kirim email,
            nanti saya balas.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="group/btn inline-flex min-h-14 items-center gap-3 rounded-full bg-deep-accent px-6 font-bold text-[#0c2022] transition-colors duration-150 hover:bg-deep-ink sm:px-8 sm:text-lg"
            >
              {profile.email}
              <Icon name="arrow" className={`size-5 ${nudge}`} />
            </a>
            <Socials dark />
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-white/15 pt-8 text-[15px] text-deep-muted">
            <p className="flex items-center gap-3">
              <Monogram className="size-9" />© 2026 {profile.name}
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {nav.slice(0, -1).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center hover:text-deep-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
