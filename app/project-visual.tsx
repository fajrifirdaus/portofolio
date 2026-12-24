import Image, { type StaticImageData } from "next/image";
import type { ProjectVisual as Visual } from "./data";
import { labels, matrix } from "./evaluation";
import angklung from "./images/angklunggesture.png";
import beranda from "./images/calopath-beranda.webp";
import lensa from "./images/calopath-lensa.webp";
import tantangan from "./images/calopath-tantangan.webp";
import tebu from "./images/daun-tebu.webp";
import diamond from "./images/greedy-diamond-bot.webp";
import belajar from "./images/neurodeck-belajar.webp";
import generate from "./images/neurodeck-generate.webp";
import statistik from "./images/neurodeck-statistik.webp";
import portal from "./images/portal-of-salvatior.webp";
import talentry from "./images/talentry-halaman-depan.webp";
import histori from "./images/titik-panas-histori.webp";
import prediksi from "./images/titik-panas-prediksi.webp";

export function Phone({
  src,
  alt,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
}) {
  return (
    <span
      className={`block overflow-hidden rounded-[1.35rem] border-[5px] border-[#10191a] bg-[#10191a] shadow-[0_20px_40px_-16px_rgb(0_0_0/0.55)] ${className}`}
    >
      <Image src={src} alt={alt} sizes="220px" placeholder="blur" className="w-full rounded-[1rem]" />
    </span>
  );
}

function Browser({
  src,
  alt,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
}) {
  return (
    <span
      className={`block overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_18px_36px_-16px_rgb(0_0_0/0.5)] ${className}`}
    >
      <span className="flex gap-1.5 bg-[#e6ecea] px-3 py-2" aria-hidden="true">
        <i className="size-2 rounded-full bg-[#b4441a]" />
        <i className="size-2 rounded-full bg-[#f4a53c]" />
        <i className="size-2 rounded-full bg-[#08746c]" />
      </span>
      <Image
        src={src}
        alt={alt}
        sizes="(min-width: 1024px) 540px, 90vw"
        placeholder="blur"
        className="w-full"
      />
    </span>
  );
}

function Fill({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 560px, 100vw"
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    />
  );
}

function Matrix() {
  return (
    <svg
      viewBox="0 0 420 268"
      className="absolute inset-0 m-auto h-[90%] w-[94%]"
      role="img"
      aria-label="Confusion matrix EVA-02 Small pada 413 foto validasi. Hampir semua angka berada di diagonal, tebakan yang benar."
    >
      {matrix.map((row, y) => (
        <g key={labels[y]}>
          <text
            x="118"
            y={y * 48 + 29}
            textAnchor="end"
            className="fill-deep-muted text-[13px] font-medium"
          >
            {labels[y]}
          </text>
          {row.map((value, x) => (
            <g key={x}>
              <rect
                x={130 + x * 58}
                y={y * 48 + 3}
                width="54"
                height="44"
                rx="9"
                className={
                  x === y
                    ? "fill-deep-accent"
                    : value
                      ? "fill-[#d9683a]"
                      : "fill-white/8"
                }
              />
              <text
                x={157 + x * 58}
                y={y * 48 + 31}
                textAnchor="middle"
                className={`text-[16px] font-bold ${
                  x === y || value ? "fill-[#0c2022]" : "fill-white/40"
                }`}
              >
                {value}
              </text>
            </g>
          ))}
        </g>
      ))}
      <text x="272" y="263" textAnchor="middle" className="fill-deep-muted text-[12px]">
        Baris: jenis sebenarnya. Kolom: tebakan model.
      </text>
    </svg>
  );
}

export function ProjectVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case "talentry":
      return (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0a3d3e,#0f5a57)]">
          <Browser
            src={talentry}
            alt="Halaman depan Talentry dengan judul Jembatan Karir Masa Depan Anda"
            className="phone-back absolute inset-0 m-auto h-fit w-[84%] group-hover:-translate-y-2 lg:w-[88%]"
          />
        </div>
      );
    case "neurodeck":
      return (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#d7cdfb,#8f7bea)]">
          <Phone
            src={generate}
            alt="Layar NeuroDeck untuk membuat kartu dari teks materi"
            className="phone-back absolute top-[16%] left-[9%] w-[27%] -rotate-8 group-hover:-translate-x-2"
          />
          <Phone
            src={statistik}
            alt="Layar statistik NeuroDeck dengan kurva lupa"
            className="phone-back absolute top-[16%] right-[9%] w-[27%] rotate-8 group-hover:translate-x-2"
          />
          <Phone
            src={belajar}
            alt="Sesi belajar NeuroDeck dengan pilihan Lupa, Sulit, Oke, dan Mudah"
            className="phone-back absolute top-[7%] left-[35.5%] w-[29%] group-hover:-translate-y-2"
          />
        </div>
      );
    case "sampah":
      return (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0a3d3e,#0f5a57)]">
          <Matrix />
        </div>
      );
    case "titik-panas":
      return (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#ffd9a8,#e9793a)]">
          <Browser
            src={histori}
            alt="Dasbor titik panas, grafik histori Kalimantan Barat"
            className="phone-back absolute top-[9%] right-[-12%] w-[72%] rotate-3 group-hover:translate-x-2"
          />
          <Browser
            src={prediksi}
            alt="Dasbor titik panas, prediksi per provinsi"
            className="phone-back absolute top-[20%] left-[6%] w-[70%] -rotate-2 group-hover:-translate-y-2"
          />
        </div>
      );
    case "angklung":
      return (
        <Fill
          src={angklung}
          alt="AngklungGesture: dua angklung virtual menempel di tangan pemain, berlabel nada Mi dan Si"
        />
      );
    case "daun-tebu":
      return (
        <Fill
          src={tebu}
          alt="Pratinjau augmentasi foto daun tebu: gambar asli di kolom pertama dan lima variasinya"
        />
      );
    case "calopath":
      return (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#d3f0c4,#4fae5b)]">
          <Phone
            src={lensa}
            alt="Rancangan layar Lensa Kalori dengan bingkai pindai untuk makanan, minuman, dan barcode"
            className="phone-back absolute top-[18%] left-[6%] w-[27%] group-hover:-translate-y-1"
          />
          <Phone
            src={tantangan}
            alt="Rancangan layar tantangan harian dengan grafik mingguan dan medali"
            className="phone-back absolute top-[18%] right-[6%] w-[27%] group-hover:-translate-y-1"
          />
          <Phone
            src={beranda}
            alt="Rancangan beranda Calopath dengan target kalori, aktivitas olahraga, dan tantangan harian"
            className="phone-back absolute top-[8%] left-[36.5%] w-[27%] group-hover:-translate-y-2"
          />
        </div>
      );
    case "portal":
      return <Fill src={portal} alt="Menu utama gim Portal of Salvatior" />;
    case "diamond":
      return (
        <Fill
          src={diamond}
          alt="Papan permainan Diamonds saat bot bernama bottot bermain"
        />
      );
  }
}
