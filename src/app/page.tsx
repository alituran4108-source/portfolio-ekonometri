"use client";

import React, { useState } from "react";
import {
  PORTFOLIO_DATA,
  type BlogItem,
  type Lang,
} from "@/data/portfolioData";

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("tr");
  const [selectedBlog, setSelectedBlog] = useState<BlogItem | null>(null);

  return (
    <div className="min-h-screen bg-[#ecfdf5] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-emerald-200/80 bg-[#ecfdf5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a
            href="#"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            {PORTFOLIO_DATA.brandName}
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <a href="#experience" className="hover:text-emerald-800">
              {lang === "tr" ? "Deneyim" : "Experience"}
            </a>
            <a href="#education" className="hover:text-emerald-800">
              {lang === "tr" ? "Eğitim" : "Education"}
            </a>
            <a href="#certifications" className="hover:text-emerald-800">
              {lang === "tr" ? "Sertifikalar" : "Certifications"}
            </a>
            <a href="#notes" className="hover:text-emerald-800">
              {lang === "tr" ? "Notlar" : "Notes"}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-emerald-50"
          >
            {lang === "tr" ? "EN" : "TR"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10">
        {/* Profil & CV */}
        <section className="flex flex-col items-start gap-6 rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <img
            src={PORTFOLIO_DATA.profileImage}
            alt={PORTFOLIO_DATA.fullName}
            className="h-28 w-28 shrink-0 rounded-full border border-emerald-200 object-cover"
          />
          <div className="space-y-2.5">
            <h1 className="text-2xl font-bold text-slate-900">
              {PORTFOLIO_DATA.fullName}
            </h1>
            <p className="text-sm font-medium text-emerald-900">
              {PORTFOLIO_DATA.role[lang]}
            </p>
            <p className="max-w-2xl text-sm text-slate-600">
              {PORTFOLIO_DATA.summary[lang]}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PORTFOLIO_DATA.cvUrl}
                download="cv.pdf"
                className="inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
              >
                {lang === "tr" ? "Özgeçmiş İndir (PDF)" : "Download CV (PDF)"}
              </a>
              <a
                href={PORTFOLIO_DATA.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-emerald-300 bg-emerald-50/70 px-4 py-2 text-sm font-medium text-emerald-900 hover:bg-emerald-100"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* Deneyim */}
        <section id="experience" className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">
            {lang === "tr" ? "Deneyim" : "Experience"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {PORTFOLIO_DATA.experience.map((item, idx) => (
              <article
                key={`${item.company}-${item.period.tr}-${idx}`}
                className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.role[lang]}
                    </h3>
                    <p className="text-sm font-medium text-emerald-800">
                      {item.company} · {item.location}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-slate-500">
                    {item.period[lang]}
                  </span>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-600">
                  {item.highlights[lang].map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Eğitim */}
        <section id="education" className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">
            {lang === "tr" ? "Eğitim" : "Education"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {PORTFOLIO_DATA.education.map((edu) => (
              <article
                key={edu.institution}
                className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-semibold text-slate-900">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  {edu.degree[lang]}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  {edu.period}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Sertifikalar (Doğrulama linki yok) */}
        <section id="certifications" className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">
            {lang === "tr" ? "Sertifikalar" : "Certifications"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.certifications.map((cert, index) => (
              <div
                key={`${cert.title}-${index}`}
                className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-semibold text-slate-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{cert.issuer}</p>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  {cert.year}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Notlar / Blog */}
        <section id="notes" className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">
            {lang === "tr" ? "Notlar" : "Notes"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {PORTFOLIO_DATA.blogs.map((blog) => (
              <button
                key={blog.slug}
                type="button"
                onClick={() => setSelectedBlog(blog)}
                className="rounded-xl border border-emerald-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-400"
              >
                <p className="text-xs font-medium text-slate-500">{blog.date}</p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  {blog.title[lang]}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {blog.summary[lang]}
                </p>
              </button>
            ))}
          </div>

          {selectedBlog && (
            <div className="rounded-xl border border-emerald-300 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {selectedBlog.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700">
                    {selectedBlog.content?.[lang] ?? selectedBlog.summary[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBlog(null)}
                  className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {lang === "tr" ? "Kapat" : "Close"}
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
