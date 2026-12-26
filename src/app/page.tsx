"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA, type BlogItem, type Lang } from "@/data/portfolioData";

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("tr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeBlog, setActiveBlog] = useState<BlogItem | null>(null);
  const [sent, setSent] = useState(false);
  const [avatarOk, setAvatarOk] = useState(true);

  const t = (obj: { tr: string; en: string }) => obj[lang];

  const navItems = [
    { href: "#about", label: lang === "tr" ? "Hakkımda" : "About" },
    { href: "#resume", label: lang === "tr" ? "Özgeçmiş" : "Resume" },
    { href: "#projects", label: lang === "tr" ? "Projeler" : "Projects" },
    { href: "#certificates", label: lang === "tr" ? "Sertifikalar" : "Certificates" },
    { href: "#skills", label: lang === "tr" ? "Yetenekler" : "Skills" },
    { href: "#publications", label: lang === "tr" ? "Yayınlar" : "Publications" },
    { href: "#blog", label: "Blog" },
    { href: "#contact", label: lang === "tr" ? "İletişim" : "Contact" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#ecfdf5] text-slate-800">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#ecfdf5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-tight text-slate-900">
            {PORTFOLIO_DATA.brandName}
          </a>

          <nav className="hidden items-center gap-5 text-sm text-slate-600 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-blue-600 transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-slate-200 p-0.5 text-xs font-medium">
              {(["tr", "en"] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-md px-2.5 py-1 uppercase transition ${
                    lang === code ? "bg-blue-600 text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-lg border border-slate-200 p-2 md:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-slate-700 hover:text-blue-600"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid items-center gap-10 md:grid-cols-12"
        >
          <div className="space-y-5 md:col-span-7">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-medium text-blue-700">
              {t(PORTFOLIO_DATA.badge)}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {PORTFOLIO_DATA.fullName}
            </h1>
            <p className="text-lg font-medium text-blue-600">{t(PORTFOLIO_DATA.headline)}</p>
            <p className="max-w-2xl leading-relaxed text-slate-600">{t(PORTFOLIO_DATA.heroBio)}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PORTFOLIO_DATA.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Download className="h-4 w-4" />
                {lang === "tr" ? "CV İndir" : "Download CV"}
              </a>
              <a
                href="#projects"
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                {lang === "tr" ? "Projeleri Gör" : "View Projects"}
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                {lang === "tr" ? "İletişim" : "Contact"}
              </a>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5">
            {avatarOk ? (
              <img
                src={PORTFOLIO_DATA.profileImage}
                alt={PORTFOLIO_DATA.fullName}
                onError={() => setAvatarOk(false)}
                className="h-64 w-64 rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
            ) : (
              <div className="flex h-64 w-64 flex-col items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 text-center p-6">
                <span className="text-3xl font-bold text-blue-600">AT</span>
                <span className="mt-2 text-xs text-slate-500">public/assets/profile.jpg</span>
              </div>
            )}
          </div>
        </motion.section>

        <section id="about" className="space-y-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {lang === "tr" ? "Hakkımda" : "About Me"}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {PORTFOLIO_DATA.aboutCards.map((card, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900">{t(card.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(card.desc)}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="resume" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-slate-900">
              {lang === "tr" ? "Özgeçmiş" : "Resume / CV"}
            </h2>
            <a
              href={PORTFOLIO_DATA.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
            >
              <Download className="h-4 w-4" />
              {lang === "tr" ? "CV'yi PDF Olarak İndir" : "Download CV as PDF"}
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-4 rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-blue-700">
                {lang === "tr" ? "Eğitim" : "Education"}
              </h3>
              {PORTFOLIO_DATA.education.map((item, i) => (
                <div key={i} className="border-l-2 border-blue-200 pl-3">
                  <p className="text-xs text-slate-400">{t(item.period)}</p>
                  <p className="font-medium text-slate-900">{t(item.role)}</p>
                  <p className="text-sm text-slate-600">{t(item.org)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-blue-700">
                {lang === "tr" ? "Deneyim" : "Experience"}
              </h3>
              {PORTFOLIO_DATA.experience.map((item, i) => (
                <div key={i} className="border-l-2 border-blue-200 pl-3">
                  <p className="text-xs text-slate-400">{t(item.period)}</p>
                  <p className="font-medium text-slate-900">{t(item.role)}</p>
                  <p className="text-sm text-slate-600">{t(item.org)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-blue-700">
                {lang === "tr" ? "Diller" : "Languages"}
              </h3>
              {PORTFOLIO_DATA.languages.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="font-medium text-slate-800">{t(item.name)}</span>
                  <span className="text-slate-500">{t(item.level)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {lang === "tr" ? "Projeler" : "Projects"}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {PORTFOLIO_DATA.projects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-sm"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{t(proj.title)}</h3>
                  <p className="mt-2 text-sm text-slate-600">{t(proj.summary)}</p>
                  <p className="mt-2 text-xs text-slate-500">{t(proj.report)}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {proj.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex gap-3 pt-4 border-t border-slate-100">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-blue-600"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="space-y-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {lang === "tr" ? "Sertifikalar" : "Certificates"}
          </h2>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 } }}
            className="pb-12"
          >
            {PORTFOLIO_DATA.certificates.map((cert) => (
              <SwiperSlide key={cert.id}>
                <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-6">
                  <p className="text-xs font-medium text-blue-600">{cert.year}</p>
                  <h3 className="mt-1 font-semibold text-slate-900">{t(cert.title)}</h3>
                  <p className="mt-1 text-sm text-slate-600">{cert.issuer}</p>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
                  >
                    {lang === "tr" ? "Doğrula" : "Verify"} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section id="skills" className="space-y-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {lang === "tr" ? "Yetenekler" : "Skills"}
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {PORTFOLIO_DATA.skills.map((skill) => (
              <div key={skill.name} className="rounded-xl border border-slate-200 p-5">
                <div className="flex justify-between text-sm font-medium">
                  <span>{skill.name}</span>
                  <span className="text-blue-600">{skill.level}%</span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="publications" className="space-y-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {lang === "tr" ? "Yayınlar ve Çalışmalar" : "Publications"}
          </h2>
          <div className="space-y-4">
            {PORTFOLIO_DATA.publications.map((pub, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between text-xs text-blue-600">
                  <span>{t(pub.type)}</span>
                  <span>{pub.year}</span>
                </div>
                <h3 className="mt-1 font-semibold text-slate-900">{t(pub.title)}</h3>
                <p className="mt-2 text-sm text-slate-600">{t(pub.abstract)}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="blog" className="space-y-6">
          <h2 className="text-2xl font-semibold text-slate-900">Blog</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {PORTFOLIO_DATA.blogs.map((post) => (
              <div key={post.id} className="flex flex-col justify-between rounded-xl border border-slate-200 p-6">
                <div>
                  <span className="text-xs font-medium text-blue-600">{t(post.category)}</span>
                  <h3 className="mt-1 font-semibold text-slate-900">{t(post.title)}</h3>
                  <p className="mt-2 text-sm text-slate-600">{t(post.excerpt)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBlog(post)}
                  className="mt-4 text-left text-sm font-medium text-blue-600 hover:underline"
                >
                  {lang === "tr" ? "Devamını Oku" : "Read More"}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="grid gap-8 rounded-2xl border border-slate-200 p-8 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900">
              {lang === "tr" ? "İletişim" : "Contact"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "tr"
                ? "Akademik iş birlikleri ve proje değerlendirmeleri için ulaşabilirsiniz."
                : "Reach out for academic collaborations and project reviews."}
            </p>
            <div className="flex gap-4 text-slate-700">
              <a href={`mailto:${PORTFOLIO_DATA.email}`} aria-label="Email"><Mail className="h-5 w-5" /></a>
              <a href={PORTFOLIO_DATA.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              <a href={PORTFOLIO_DATA.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="h-5 w-5" /></a>
              <a href={PORTFOLIO_DATA.scholarUrl} target="_blank" rel="noreferrer" aria-label="Scholar"><GraduationCap className="h-5 w-5" /></a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              required
              placeholder={lang === "tr" ? "Adınız" : "Your Name"}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="email"
              required
              placeholder={lang === "tr" ? "E-posta Adresiniz" : "Your Email"}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder={lang === "tr" ? "Mesajınız" : "Your Message"}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              {lang === "tr" ? "Gönder" : "Send"}
            </button>
            {sent && (
              <p className="text-sm text-emerald-700">
                {lang === "tr" ? "Mesajınız kaydedildi." : "Your message has been recorded."}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        © 2026 {PORTFOLIO_DATA.fullName}
      </footer>

      {activeBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-w-lg rounded-xl bg-white p-6 shadow-lg">
            <span className="text-xs font-medium text-blue-600">{t(activeBlog.category)}</span>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">{t(activeBlog.title)}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(activeBlog.content)}</p>
            <button
              type="button"
              onClick={() => setActiveBlog(null)}
              className="mt-5 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
            >
              {lang === "tr" ? "Kapat" : "Close"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
