"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  ReactIcon,
  NextIcon,
  PythonIcon,
  CiscoIcon,
  Gns3Icon,
  ExcelIcon,
} from "./components/SkillIcons";
import {
  HeroIllustration,
  AboutIllustration,
  SkillsIllustration,
  ProjectsIllustration,
  ContactIllustration,
} from "./components/Illustrations";
import ParticleField from "./components/ParticleField";
import { SplitText, TypeWriter } from "./components/TextAnimations";
import { Reveal, RevealGroup, RevealItem } from "./components/ScrollReveal";
import { RotatingText } from "./components/RotatingText";
import { LanyardCard } from "./components/LanyardCard";
import { BrowserMockup } from "./components/BrowserMockup";
import { WindowMockup } from "./components/WindowMockup";
import { ScrollToTop } from "./components/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050607] text-white font-sans overflow-x-hidden">

      {/* ─── NAVBAR ─── */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050607]/80 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4">
          <span className="text-sm font-bold tracking-wide text-white">
            Mutiara<span className="text-teal-400">.</span>
          </span>
          <div className="hidden gap-8 md:flex">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
          <a
            href="mailto:mutiaramawar06@gmail.com"
            className="hidden rounded-full border border-white/10 px-4 py-1.5 text-sm text-slate-300 transition hover:border-teal-400/40 hover:text-teal-300 md:block"
          >
            Kontak Saya
          </a>
        </div>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section className="relative flex min-h-screen items-center overflow-hidden navy-corner spotlight-beam grid-bg">
        <ParticleField density={45} />
        <HeroIllustration />

        <div className="relative mx-auto max-w-6xl w-full px-8 py-32">
          <div className="grid gap-16 md:grid-cols-2 items-center">

            {/* Left */}
            <div>
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-4 text-sm tracking-[0.2em] text-slate-500 uppercase"
              >
                Halo, saya
              </motion.p>

              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                <SplitText text="Mutiara Mawar" className="block text-white" delay={0.1} />
                <SplitText text="Tsalasah" className="block text-white" delay={0.5} />
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xl text-slate-400 font-semibold">
                <span>Seorang</span>
                <RotatingText
                  words={["Web Developer", "Network Enthusiast", "Data Analyst"]}
                  className="text-lg"
                />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                className="mt-7 max-w-md text-base leading-relaxed text-slate-400 min-h-[4.5em]"
              >
                <TypeWriter
                  text={"Mahasiswa Teknik Informatika yang membantu mengubah ide\nmenjadi solusi digital yang rapi dan berfungsi."}
                  delay={1.5}
                  speed={0.018}
                />
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.1 }}
                className="mt-9 flex flex-wrap gap-4"
              >
                <a
                  href="#projects"
                  className="group flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-[#04332b] transition-all hover:bg-teal-300 pulse-glow"
                >
                  Lihat Proyek
                  <span className="group-hover:translate-x-1 transition-transform">↗</span>
                </a>
              </motion.div>

              {/* Socials */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.3 }}
                className="mt-9 flex items-center gap-5 text-slate-500"
              >
                <a href="https://github.com/mutiaramawar06-dot" className="hover:text-white transition-colors text-sm">GitHub</a>
                <span className="text-white/10">|</span>
                <a href="https://www.linkedin.com/in/mutiara-tsalasah/" className="hover:text-white transition-colors text-sm">LinkedIn</a>
                <span className="text-white/10">|</span>
                <a href="https://instagram.com/mtiaramwr_" className="hover:text-white transition-colors text-sm">Instagram</a>
              </motion.div>
            </div>

            {/* Right — profile card, like reference */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex justify-center md:justify-end"
            >
              <div className="relative float-anim flex flex-col items-center gap-4">
                <div className="relative h-[420px] w-[320px] overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
                  {/* Gentle overlay — photo's natural misty teal/gray tones already match the theme */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 z-10 pointer-events-none" />

                  <Image
                    src="/images/profile.jpg"
                    alt="Mutiara Mawar Tsalasah"
                    fill
                    className="object-cover object-top"
                    priority
                  />

                  {/* Name overlay — small gradient patch behind it for legibility */}
                  <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/70 via-black/30 to-transparent z-10 pointer-events-none" />
                  <div className="absolute top-6 left-6 z-20">
                    <p className="text-lg font-bold text-white drop-shadow-lg">Mutiara M.T.</p>
                    <p className="text-xs text-white/80 drop-shadow-lg">Mahasiswa Informatika</p>
                  </div>
                </div>

                {/* Kontak Saya — sits clearly below the card, not overlapping it */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-400 px-5 py-3 text-[#04332b] shadow-xl shadow-teal-400/20 pulse-glow"
                >
                  <span className="text-sm font-bold">Kontak Saya</span>
                  <span className="text-base">↗</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="relative mx-auto max-w-6xl px-8 py-28 overflow-hidden">
        <AboutIllustration />
        <Reveal>
          <p className="mb-3 text-sm tracking-[0.2em] text-teal-400/80 uppercase">Tentang Saya</p>
        </Reveal>

        {/* Bordered box wrapping the whole About content, like the reference */}
        <div className="rounded-3xl border border-teal-400/30 bg-white/[0.015] p-8 md:p-12">
          <div className="grid gap-12 md:grid-cols-[auto_1fr] items-start">
            {/* Lanyard hanging photo card — like reference image 1 */}
            <Reveal direction="left" className="flex justify-center md:justify-start pt-4">
              <LanyardCard src="/images/lanyard.jpg" alt="Mutiara Mawar Tsalasah" />
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <h2 className="text-4xl font-bold leading-snug text-white mb-6">
                Membangun solusi digital yang{" "}
                <span className="text-teal-400">modern</span> dan bermanfaat.
              </h2>

              <div className="space-y-5 text-slate-400 text-base leading-relaxed">
                <p>
                  Saya adalah mahasiswa Teknik Informatika yang memiliki minat pada
                  pengembangan website, keamanan jaringan, dan analisis data.
                </p>
                <p>
                  Saya senang mempelajari teknologi baru dan mengerjakan berbagai
                  proyek yang berkaitan dengan dunia IT, dari front-end hingga
                  konfigurasi jaringan.
                </p>
                <RevealGroup className="grid grid-cols-2 gap-3 pt-4" staggerDelay={0.08}>
                  {[
                    ["Jurusan", "Teknik Informatika"],
                    ["Fokus", "Web & Network"],
                    ["Status", "Mahasiswa Aktif"],
                    ["Lokasi", "Indonesia"],
                  ].map(([label, value]) => (
                    <RevealItem key={label}>
                      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 hover:border-teal-400/20 transition-colors">
                        <p className="text-xs text-slate-500 mb-1">{label}</p>
                        <p className="text-sm font-semibold text-slate-200">{value}</p>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── SKILLS ─── */}
      <section id="skills" className="relative mx-auto max-w-6xl px-8 py-16 overflow-hidden">
        <SkillsIllustration />

        <Reveal>
          <p className="mb-3 text-sm tracking-[0.2em] text-teal-400/80 uppercase">Skills</p>
          <h2 className="mb-12 text-4xl font-bold text-white">Teknologi yang Dikuasai</h2>
        </Reveal>

        <RevealGroup className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4" staggerDelay={0.06}>
          {[
            { name: "HTML", category: "Frontend", Icon: HtmlIcon },
            { name: "CSS", category: "Frontend", Icon: CssIcon },
            { name: "JavaScript", category: "Frontend", Icon: JsIcon },
            { name: "React", category: "Frontend", Icon: ReactIcon },
            { name: "Next.js", category: "Frontend", Icon: NextIcon },
            { name: "Python", category: "Backend", Icon: PythonIcon },
            { name: "Cisco", category: "Network", Icon: CiscoIcon },
            { name: "GNS3", category: "Network", Icon: Gns3Icon },
            { name: "Excel", category: "Data", Icon: ExcelIcon },
          ].map((skill) => (
            <RevealItem key={skill.name}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-all hover:border-teal-400/25 hover:bg-teal-400/[0.03]"
              >
                <div className="mb-3 text-slate-500 group-hover:text-teal-300 transition-colors">
                  <skill.Icon />
                </div>
                <p className="text-xs mb-1 text-slate-600 group-hover:text-teal-400/60 transition-colors">
                  {skill.category}
                </p>
                <p className="font-semibold text-slate-300 group-hover:text-white transition-colors">
                  {skill.name}
                </p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ─── PROJECTS ─── */}
      <section id="projects" className="relative mx-auto max-w-6xl px-8 py-28 overflow-hidden">
        <ProjectsIllustration />

        <Reveal>
          <p className="mb-3 text-sm tracking-[0.2em] text-teal-400/80 uppercase text-center">Projects</p>
          <h2 className="mb-2 text-4xl font-bold text-white text-center">
            Proyek <span className="text-teal-400">Terpilih</span>
          </h2>
          <p className="mb-12 text-slate-500 text-center">Beberapa karya yang menyoroti keahlian saya.</p>
        </Reveal>

        {(() => {
          // ── EDIT DI SINI ──
          // Ganti nilai `link` dengan URL live/demo project kamu.
          // Selama masih "#", klik card tidak akan pindah ke mana-mana.
          // `platform: "web"` -> tampil sebagai browser mockup (alamat URL).
          // `platform: "desktop"` -> tampil sebagai window aplikasi desktop.
          // `image` -> path screenshot di /public/images/projects/, kosongkan "" untuk pakai gradient placeholder.
          // `team` -> isi nama rekan kalau ini proyek kelompok, atau null kalau individu.
          const projects = [
            {
              title: "Mawarstrip",
              desc: "Photobooth online langsung dari browser — pilih tema & jumlah pose, jepret dengan countdown otomatis, lalu unduh hasil strip foto. Tanpa daftar, tanpa install.",
              tags: ["JavaScript", "Webcam API", "Canvas"],
              platform: "web" as const,
              url: "mawarstrip.vercel.app",
              link: "https://mawarstrip.vercel.app",
              image: "/images/projects/mawarstrip.jpg",
              gradient: "from-pink-500/40 via-pink-900/30 to-zinc-900",
              team: null as string | null,
            },
            {
              title: "Turunan Numerik",
              desc: "Kalkulator metode hampiran selisih mundur untuk menghitung turunan numerik, lengkap dengan langkah perhitungan dan visualisasi grafik.",
              tags: ["Python", "GUI", "Math"],
              platform: "desktop" as const,
              url: "Kalkulator Turunan Numerik",
              link: "https://github.com/mutiaramawar06-dot/kalkulator-turunan-numerik",
              image: "/images/projects/turunan-numerik-crop.jpg",
              gradient: "from-slate-500/40 via-slate-800/30 to-zinc-900",
              team: "Anisa Salsa Faradila",
            },
            {
              title: "Smart Inventory Dashboard",
              desc: "Dashboard analitik desktop untuk prediksi kebutuhan stok ritel — moving average, regresi linear, dan scoring matrix untuk prioritas restocking.",
              tags: ["Python", "Pandas", "scikit-learn"],
              platform: "desktop" as const,
              url: "Smart Inventory Dashboard",
              link: "#", // TODO: ganti dengan link GitHub setelah di-push
              image: "/images/projects/smart-inventory-crop.jpg",
              gradient: "from-teal-500/40 via-teal-900/30 to-zinc-900",
              team: null as string | null,
            },
            {
              title: "Keamanan Jaringan",
              desc: "Implementasi dan konfigurasi keamanan jaringan menggunakan Cisco dan GNS3.",
              tags: ["Cisco", "GNS3"],
              platform: "web" as const,
              url: "network-security.vercel.app",
              link: "#", // TODO: ganti dengan link live project ini
              image: "",
              gradient: "from-emerald-500/40 via-emerald-900/30 to-zinc-900",
              team: null as string | null,
            },
          ];
          const [main, ...rest] = projects;
          const hasLink = (link: string) => link && link !== "#";

          return (
            <RevealGroup className="grid gap-5 md:grid-cols-2" staggerDelay={0.12}>
              {/* Large featured card — first project */}
              <RevealItem>
                <motion.a
                  href={main.link}
                  target={hasLink(main.link) ? "_blank" : undefined}
                  rel={hasLink(main.link) ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className={`group block h-full ${hasLink(main.link) ? "cursor-pointer" : "cursor-default"}`}
                  onClick={(e) => { if (!hasLink(main.link)) e.preventDefault(); }}
                >
                  <div className="brightness-90 transition-all duration-300 group-hover:brightness-100 h-full">
                    {main.platform === "desktop" ? (
                      <WindowMockup title={main.url} className="h-[420px] md:h-full">
                        {main.image ? (
                          <Image src={main.image} alt={main.title} fill className="object-cover object-top" />
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${main.gradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          {main.team && (
                            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                              👥 Proyek Kelompok
                            </span>
                          )}
                          <h3 className="mb-2 text-2xl font-bold text-white">{main.title}</h3>
                          <p className="mb-1 text-sm leading-relaxed text-slate-300 max-w-md">{main.desc}</p>
                          {main.team && (
                            <p className="mb-3 text-xs text-slate-400">
                              Dibuat bersama <span className="text-slate-300 font-medium">{main.team}</span>
                            </p>
                          )}
                          <div className="mb-4 mt-3 flex flex-wrap gap-2">
                            {main.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-teal-400/30 bg-teal-400/10 px-2.5 py-1 text-xs font-medium text-teal-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 group-hover:gap-2.5 transition-all">
                            {hasLink(main.link) ? "Lihat" : "Segera hadir"} <span>↗</span>
                          </span>
                        </div>
                      </WindowMockup>
                    ) : (
                      <BrowserMockup url={main.url} className="h-[420px] md:h-full">
                        {main.image ? (
                          <Image src={main.image} alt={main.title} fill className="object-cover object-top" />
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${main.gradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          {main.team && (
                            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                              👥 Proyek Kelompok
                            </span>
                          )}
                          <h3 className="mb-2 text-2xl font-bold text-white">{main.title}</h3>
                          <p className="mb-1 text-sm leading-relaxed text-slate-300 max-w-md">{main.desc}</p>
                          {main.team && (
                            <p className="mb-3 text-xs text-slate-400">
                              Dibuat bersama <span className="text-slate-300 font-medium">{main.team}</span>
                            </p>
                          )}
                          <div className="mb-4 mt-3 flex flex-wrap gap-2">
                            {main.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-teal-400/30 bg-teal-400/10 px-2.5 py-1 text-xs font-medium text-teal-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 group-hover:gap-2.5 transition-all">
                            {hasLink(main.link) ? "Lihat" : "Segera hadir"} <span>↗</span>
                          </span>
                        </div>
                      </BrowserMockup>
                    )}
                  </div>
                </motion.a>
              </RevealItem>

              {/* Smaller cards grid — remaining projects.
                  Default: dim + grayscale (like the reference when cursor is elsewhere).
                  On hover: full color + brightness (like the reference's highlighted card). */}
              <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
                {rest.map((project) => (
                  <RevealItem key={project.title}>
                    <motion.a
                      href={project.link}
                      target={hasLink(project.link) ? "_blank" : undefined}
                      rel={hasLink(project.link) ? "noopener noreferrer" : undefined}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25 }}
                      className={`group block h-full ${hasLink(project.link) ? "cursor-pointer" : "cursor-default"}`}
                      onClick={(e) => { if (!hasLink(project.link)) e.preventDefault(); }}
                    >
                      <div className="h-full grayscale-[60%] opacity-80 brightness-90 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:brightness-100">
                        {project.platform === "desktop" ? (
                          <WindowMockup title={project.url} className="h-[195px]">
                            {project.image ? (
                              <Image src={project.image} alt={project.title} fill className="object-cover object-center" />
                            ) : (
                              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4">
                              {project.team && (
                                <span className="mb-1.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                                  👥 Kelompok
                                </span>
                              )}
                              <h3 className="mb-1 text-base font-bold text-white">{project.title}</h3>
                              <div className="flex flex-wrap gap-1.5 mb-2">
                                {project.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-md border border-teal-400/30 bg-teal-400/10 px-2 py-0.5 text-[11px] font-medium text-teal-300"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300 group-hover:gap-2 transition-all">
                                {hasLink(project.link) ? "Lihat" : "Segera hadir"} <span>↗</span>
                              </span>
                            </div>
                          </WindowMockup>
                        ) : (
                          <BrowserMockup url={project.url} className="h-[195px]">
                            {project.image ? (
                              <Image src={project.image} alt={project.title} fill className="object-cover object-center" />
                            ) : (
                              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4">
                              {project.team && (
                                <span className="mb-1.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                                  👥 Kelompok
                                </span>
                              )}
                              <h3 className="mb-1 text-base font-bold text-white">{project.title}</h3>
                              <div className="flex flex-wrap gap-1.5 mb-2">
                                {project.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-md border border-teal-400/30 bg-teal-400/10 px-2 py-0.5 text-[11px] font-medium text-teal-300"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300 group-hover:gap-2 transition-all">
                                {hasLink(project.link) ? "Lihat" : "Segera hadir"} <span>↗</span>
                              </span>
                            </div>
                          </BrowserMockup>
                        )}
                      </div>
                    </motion.a>
                  </RevealItem>
                ))}
              </div>
            </RevealGroup>
          );
        })()}

        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-slate-300 transition hover:border-teal-400/40 hover:text-teal-300"
            >
              Lihat Semua Proyek
            </a>
          </div>
        </Reveal>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="relative mx-auto max-w-6xl px-8 py-28">
        <Reveal>
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center overflow-hidden">
            <ContactIllustration />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent border-glow-anim" />

            <p className="mb-4 text-sm tracking-[0.2em] text-teal-400/80 uppercase">Contact</p>
            <h2 className="mb-4 text-4xl font-bold text-white">
              Mari <span className="text-teal-400">Berkolaborasi</span>
            </h2>
            <p className="mx-auto mb-10 max-w-md text-slate-400 text-sm leading-relaxed">
              Tertarik untuk bekerja sama atau punya pertanyaan? Jangan ragu untuk
              menghubungi saya.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="mailto:mutiaramawar06@gmail.com"
                className="group flex items-center gap-2 rounded-full bg-teal-400 px-8 py-3 text-sm font-semibold text-[#04332b] transition-all hover:bg-teal-300 pulse-glow"
              >
                Kirim Email
                <span className="group-hover:translate-x-1 transition-transform">↗</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="https://www.linkedin.com/in/mutiara-tsalasah/"
                className="rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                LinkedIn
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="https://github.com/mutiaramawar06-dot"
                className="rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                GitHub
              </motion.a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto max-w-6xl px-8 flex justify-between items-center">
          <p className="text-xs text-slate-600">© 2025 Mutiara Mawar Tsalasah</p>
          <p className="text-xs text-slate-700">Built with Next.js + Tailwind</p>
        </div>
      </footer>

      <ScrollToTop />

    </main>
  );
}
