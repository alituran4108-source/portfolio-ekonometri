export type Lang = "tr" | "en";

export interface ExperienceItem {
  company: string;
  role: { tr: string; en: string };
  period: { tr: string; en: string };
  location: string;
  highlights: { tr: string[]; en: string[] };
}

export interface EducationItem {
  institution: string;
  degree: { tr: string; en: string };
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface BlogItem {
  slug: string;
  title: { tr: string; en: string };
  date: string;
  summary: { tr: string; en: string };
  content?: { tr: string; en: string };
}

export interface PortfolioData {
  brandName: string;
  fullName: string;
  role: { tr: string; en: string };
  summary: { tr: string; en: string };
  profileImage: string;
  cvUrl: string;
  contact: {
    location: string;
    linkedin: string;
    email?: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  blogs: BlogItem[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  brandName: "Ali Turan",
  fullName: "Ali Turan",
  role: {
    tr: "Endüstri Mühendisi & Ekonomi / Ekonometri Yüksek Lisans Öğrencisi",
    en: "Industrial Engineer & M.Sc. Economics / Econometrics Student",
  },
  summary: {
    tr: "Kalite sistemleri, süreç koordinasyonu ve uygulamalı ekonometri/zaman serisi analizi odağında çalışan endüstri mühendisi.",
    en: "Industrial engineer focused on quality systems, process coordination, and applied econometrics / time-series analysis.",
  },
  profileImage: "/assets/profile.jpg",
  cvUrl: "/assets/cv.pdf",
  contact: {
    location: "Kocaeli, Türkiye",
    linkedin: "https://www.linkedin.com/in/alituran-ie/",
  },
  experience: [
    {
      company: "Başaraneller Makina",
      role: {
        tr: "System Coordinator",
        en: "System Coordinator",
      },
      period: {
        tr: "Ekim 2022 – Ara 2025",
        en: "Oct 2022 – Dec 2025",
      },
      location: "Kocaeli, Türkiye",
      highlights: {
        tr: ["Sistem ve süreç koordinasyonu", "Kalite ve operasyon standartlarının takibi"],
        en: ["System and process coordination", "Quality and operational standards tracking"],
      },
    },
    {
      company: "Başaraneller Makina",
      role: {
        tr: "Quality Control Engineer",
        en: "Quality Control Engineer",
      },
      period: {
        tr: "May 2019 – Oca 2023",
        en: "May 2019 – Jan 2023",
      },
      location: "Kocaeli, Türkiye",
      highlights: {
        tr: ["Üretim kalite kontrol ve uygunsuzluk yönetimi"],
        en: ["Production quality control and non-conformance management"],
      },
    },
    {
      company: "Başaraneller Makina",
      role: {
        tr: "Quality System & Intern",
        en: "Quality System & Intern",
      },
      period: {
        tr: "Haz 2017 – Ağu 2017",
        en: "Jun 2017 – Aug 2017",
      },
      location: "Türkiye",
      highlights: {
        tr: ["Kalite yönetim sistemi dokümantasyon ve saha stajı"],
        en: ["Quality management system documentation and internship"],
      },
    },
    {
      company: "TÜPRAŞ",
      role: {
        tr: "Intern",
        en: "Intern",
      },
      period: {
        tr: "Tem 2016 – Ağu 2016",
        en: "Jul 2016 – Aug 2016",
      },
      location: "Türkiye",
      highlights: {
        tr: ["Endüstriyel tesis ve operasyon stajı"],
        en: ["Industrial facility and operations internship"],
      },
    },
    {
      company: "TRIGO",
      role: {
        tr: "Quality Control Operator",
        en: "Quality Control Operator",
      },
      period: {
        tr: "Tem 2015 – Ağu 2015",
        en: "Jul 2015 – Aug 2015",
      },
      location: "Kocaeli, Türkiye",
      highlights: {
        tr: ["Saha kalite kontrol operatörlüğü"],
        en: ["On-site quality control operations"],
      },
    },
  ],
  education: [
    {
      institution: "Sakarya Üniversitesi",
      degree: {
        tr: "Yüksek Lisans – İktisat / Ekonometri",
        en: "M.Sc. – Economics / Econometrics",
      },
      period: "Devam Ediyor",
    },
    {
      institution: "Karabük Üniversitesi",
      degree: {
        tr: "Lisans – Endüstri Mühendisliği",
        en: "B.Sc. – Industrial Engineering",
      },
      period: "2013 – 2018",
    },
  ],
  certifications: [
    {
      title: "Level 2 Visual Inspection (VT2)",
      issuer: "TSE",
      year: "2024",
    },
  ],
  blogs: [
    {
      slug: "r-ile-ekonometri-final-notlari",
      title: {
        tr: "R ile Ekonometri: Zaman Serisi ve Tanı Testleri",
        en: "Econometrics with R: Time Series & Diagnostics",
      },
      date: "2026",
      summary: {
        tr: "Durağanlık, otokorelasyon ve model değerlendirme adımlarının özeti.",
        en: "Summary of stationarity, autocorrelation, and model evaluation steps.",
      },
    },
  ],
};
