export default function Home() {
  const projects = [
    {
      title: "NeuroDeck",
      description:
        "Aplikasi flashcard bertenaga AI dengan algoritma spaced repetition (SM-2). Soal dibuat otomatis lewat Gemini API.",
      tech: ["Kotlin Multiplatform", "Compose", "SQLDelight", "Gemini API"],
      link: "https://github.com/username/neurodeck",
    },
    {
      title: "TokoKita API",
      description:
        "REST API toko online berbasis Flask, diuji performanya dengan Locust di lima skenario hingga nol error.",
      tech: ["Python", "Flask", "Locust", "REST API"],
      link: "https://github.com/username/tokokita",
    },
    {
      title: "Health Risk Prediction",
      description:
        "Pipeline machine learning untuk prediksi risiko kesehatan dengan explainable AI (SHAP & LIME).",
      tech: ["Python", "scikit-learn", "XGBoost", "SHAP"],
      link: "https://github.com/username/health-risk",
    },
  ];

  return (
    <>
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Mobile and Web Developer
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
        Halo, saya Fajri
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Mahasiswa Teknik Informatika yang suka membangun aplikasi mobile dan web. tertarik di kotlin multiplatform, AI, dan data. 
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <a
          href="#projects"
          className="rounded-full bg-indigo-600 px-6 py-3 font-medium text-white transition-colors hover:bg-indigo-700"
        >
          lihat Project
        </a>
        <a
          href="#contact"
          className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Kontak
        </a>
      </div>

      <section id="About" className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Tentang Saya
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          <p>
            Saya mahasiswa semester 6 Teknik Informatika di Institut Teknologi Sumatera (ITERA). Saya senang membangun aplikasi dari nol, mulai 
            dari merancang arsitektur, menulis kode, sampai memastikan semuanya jalan mulus.
          </p>
          <p>
            Fokus utama saya di pengembangan aplikasi mobile dengan Kotlin
            Multiplatform dan Jetpack Compose. Di luar itu, saya tertarik pada
            Data Science, keamanan jaringan, dan Internet of Things.
          </p>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Proyek
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-zinc-200 p-6 transition-shadow hover:shadow-lg dark:border-zinc-800"
            >
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Mari Terhubung
          </h2>

          <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Punya proyek menarik, peluang kerja, atau sekadar mau ngobrol soal
            teknologi? Jangan ragu buat hubungi saya.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:fajri@example.com"
              className="rounded-full bg-indigo-600 px-6 py-3 font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Kirim Email
            </a>
            <a
              href="https://github.com/username"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/username"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              LinkedIn
            </a>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Mari Terhubung
          </h2>

          <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Punya proyek menarik, peluang kerja, atau sekadar mau ngobrol soal
            teknologi? Jangan ragu buat hubungi saya.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:fajri@example.com"
              className="rounded-full bg-indigo-600 px-6 py-3 font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Kirim Email
            </a>
            <a
              href="https://github.com/username"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/username"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              LinkedIn
            </a>
          </div>
        </section>

      </main>
      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        © 2026 Fajri. Dibuat dengan Next.js & Tailwind CSS.
      </footer>
    </>
  );
}