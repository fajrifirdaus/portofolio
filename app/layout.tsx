import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { profile } from "./data";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const title = `${profile.name} | Backend, Data, dan Machine Learning`;

export const metadata: Metadata = {
  title,
  description: profile.focus,
  openGraph: {
    title,
    description: profile.focus,
    type: "website",
    locale: "id_ID",
  },
};

// Berjalan sebelum halaman digambar supaya tema tidak berkedip. Pilihan
// pengunjung diutamakan, selain itu mengikuti sistem.
const themeScript = `(function(){var d=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)"),s=null;try{s=localStorage.getItem("tema")}catch(e){}
function set(){d.dataset.theme=m.matches?"dark":"light"}
if(s==="dark"||s==="light"){d.dataset.theme=s}else{set();m.addEventListener("change",function(){var t=null;try{t=localStorage.getItem("tema")}catch(e){}if(!t)set()})}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${bricolage.variable} antialiased`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
