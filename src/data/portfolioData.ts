export type Lang = "tr" | "en";

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  report: LocalizedText;
  tools: string[];
  githubUrl: string;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  year: string;
  url: string;
}

export interface SkillItem {
  name: string;
  category: LocalizedText;
  level: number;
}

export interface PublicationItem {
  title: LocalizedText;
  type: LocalizedText;
  year: string;
  abstract: LocalizedText;
  link: string;
}

export interface BlogItem {
  id: string;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
}

export interface TimelineItem {
  period: LocalizedText;
  role: LocalizedText;
  org: LocalizedText;
  detail: LocalizedText;
}

export interface PortfolioData {
  brandName: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  scholarUrl: string;
  cvPath: string;
  profileImage: string;
  badge: LocalizedText;
  fullName: string;
  headline: LocalizedText;
  heroBio: LocalizedText;
  aboutCards: { title: LocalizedText; desc: LocalizedText }[];
  education: TimelineItem[];
  experience: TimelineItem[];
  languages: { name: LocalizedText; level: LocalizedText }[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  skills: SkillItem[];
  publications: PublicationItem[];
  blogs: BlogItem[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  brandName: "Ali Turan",
  email: "alituran4108@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/alituran-ie",
  githubUrl: "https://github.com/alaturan4108-source",
  scholarUrl: "https://scholar.google.com",
  cvPath: "/assets/cv.pdf",
  profileImage: "/assets/profile.jpg",
  badge: {
    tr: "Uygulamalı Ekonometri & Veri Analizi",
    en: "Applied Econometrics & Data Analytics",
  },
  fullName: "Ali Turan",
  headline: {
    tr: "Finans Ekonomisi YL Öğrencisi · Endüstri Mühendisi",
    en: "M.A. Student in Finance & Economics · Industrial Engineer",
  },
  heroBio: {
    tr: "Zaman serisi ekonometrisi, R/Shiny analitiği ve çok kanallı perakende operasyonlarını birleştiren uygulamalı araştırmacı ve girişimci.",
    en: "Applied researcher and entrepreneur combining time-series econometrics, R/Shiny analytics, and multi-channel retail operations.",
  },
  aboutCards: [
    {
      title: { tr: "Eğitim Vizyonu", en: "Academic Vision" },
      desc: {
        tr: "Endüstri mühendisliği optimizasyon yaklaşımını finansal iktisat ve ekonometrik modelleme ile bütünleştirmek.",
        en: "Integrating industrial engineering optimization with financial economics and econometric modeling.",
      },
    },
    {
      title: { tr: "Araştırma Odakları", en: "Research Focus" },
      desc: {
        tr: "Enflasyon-kur etkileşimi, ARIMA/GARCH oynaklık modelleri, birim kök testleri ve karar destek sistemleri.",
        en: "Inflation-exchange rate dynamics, ARIMA/GARCH volatility models, unit root tests, and decision support.",
      },
    },
    {
      title: { tr: "Sektörel Perspektif", en: "Industry Lens" },
      desc: {
        tr: "Lazım Olur Home çatısı altında fiziksel mağaza ve Trendyol/PttAVM kârlılık-stok süreçlerini sahada yönetmek.",
        en: "Managing brick-and-mortar and Trendyol/PttAVM margin and inventory operations under Lazım Olur Home.",
      },
    },
  ],
  education: [
    {
      period: { tr: "2026 – Devam", en: "2026 – Present" },
      role: { tr: "Yüksek Lisans – Finans Ekonomisi", en: "M.A. in Finance & Economics" },
      org: { tr: "Sakarya Üniversitesi", en: "Sakarya University" },
      detail: {
        tr: "Zaman serisi analizi, ekonometri ve finansal piyasalar üzerine lisansüstü çalışmalar.",
        en: "Graduate coursework in time-series analysis, econometrics, and financial markets.",
      },
    },
    {
      period: { tr: "2013 – 2018", en: "2013 – 2018" },
      role: { tr: "Lisans – Endüstri Mühendisliği", en: "B.Sc. in Industrial Engineering" },
      org: { tr: "Karabük Üniversitesi", en: "Karabük University" },
      detail: {
        tr: "Sistem analizi, süreç iyileştirme ve nicel karar verme temelleri.",
        en: "Foundations in systems analysis, process improvement, and quantitative decision-making.",
      },
    },
  ],
 experience: [
    {
      period: { tr: "2026 – Devam", en: "2026 – Present" },
      role: { tr: "Kurucu / İşletmeci", en: "Founder / Operator" },
      org: {
        tr: "Lazım Olur Home (Gölcük, Kocaeli)",
        en: "Lazım Olur Home (Gölcük, Türkiye)",
      },
      detail: {
        tr: "4 katlı perakende mağaza ile Trendyol/PttAVM operasyonlarında stok, marj ve fiyatlama analitiği.",
        en: "Inventory, margin, and pricing analytics across a 4-story store and Trendyol/PttAVM channels.",
      },
    },
    {
      period: { tr: "2019 - 2025", en: "2019 - 2025" },
      role: { tr: "Sistem Koordinatörü", en: "System Coordinator" },
      org: {
        tr: "Başaraneller Makina (İzmit, Kocaeli)",
        en: "Basaraneller Machine (Izmit, Kocaeli)",
      },
      detail: {
        tr: "Sistem ve süreç koordinasyonu ile kalite ve operasyon standartlarının takibi.",
        en: "System and process coordination and tracking of quality and operational standards.",
      },
    },
  ],
  languages: [
    { name: { tr: "Türkçe", en: "Turkish" }, level: { tr: "Anadil", en: "Native" } },
    { name: { tr: "İngilizce", en: "English" }, level: { tr: "Akademik Okuma / Orta", en: "Academic Reading / Intermediate" } },
  ],
  projects: [
    {
      id: "kkht-model",
      title: {
        tr: "KKHT, TGE ve TÜFE Ekonometrik Modeli",
        en: "Econometric Model of KKHT, TGE & CPI",
      },
      summary: {
        tr: "ADF, PP, KPSS durağanlık sınamaları, otokorelasyon teşhisleri ve ARIMA/ARCH-GARCH volatilite analizi.",
        en: "ADF, PP, KPSS stationarity tests, autocorrelation diagnostics, and ARIMA/ARCH-GARCH volatility analysis.",
      },
      report: {
        tr: "Çalışmada serilerin bütünleşme dereceleri karşılaştırılmış, artık varyansı için koşullu değişen varyans yapıları değerlendirilmiştir.",
        en: "Compares integration orders across series and evaluates conditional heteroskedasticity in residuals.",
      },
      tools: ["R", "EViews", "ARIMA", "GARCH"],
      githubUrl: "https://github.com/alaturan4108-source",
    },
    {
      id: "shiny-pricing",
      title: {
        tr: "R Shiny Kârlılık ve Fiyatlama Aracı",
        en: "R Shiny Profitability & Pricing App",
      },
      summary: {
        tr: "Komisyon, desi/kargo ve vergi kalemlerini net kâr marjı hedefiyle birlikte simüle eden karar paneli.",
        en: "Decision dashboard simulating commissions, shipping tiers, and taxes against net margin targets.",
      },
      report: {
        tr: "Ürün bazlı başabaş fiyatları ve kampanya marj hassasiyetini tek ekranda raporlar.",
        en: "Reports SKU-level break-even prices and promotion margin sensitivity.",
      },
      tools: ["R", "Shiny", "SQL"],
      githubUrl: "https://github.com/alaturan4108-source",
    },
    {
      id: "scraper-analytics",
      title: {
        tr: "Çoklu Tedarikçi Fiyat Karşılaştırma",
        en: "Multi-Supplier Price Comparison",
      },
      summary: {
        tr: "Tedarikçi kataloglarından düzenli veri çekip birim maliyet sapmalarını görselleştiren iş akışı.",
        en: "Automated pipeline collecting supplier catalogs and visualizing unit-cost dispersion.",
      },
      report: {
        tr: "Envanter yenileme öncesi tedarikçi bazlı iskonto ve maliyet farklarını öne çıkarır.",
        en: "Highlights supplier discounts and cost variances prior to restocking.",
      },
      tools: ["R", "Web Scraping", "Excel"],
      githubUrl: "https://github.com/alaturan4108-source",
    },
    {
      id: "pos-inventory",
      title: {
        tr: "Perakende Stok ve Devir Hızı Analizi",
        en: "Retail Inventory & Turnover Study",
      },
      summary: {
        tr: "Mağaza satış fişleri ve barkod hareketlerinden yavaş dönen kalemleri tespit eden analiz.",
        en: "Analysis identifying slow-moving SKUs from POS receipts and barcode movements.",
      },
      report: {
        tr: "Çalışma sermayesi kilitlenmesini azaltmaya yönelik raf ve sipariş önceliklendirmesi sunar.",
        en: "Provides shelf and order prioritization to reduce working-capital lockup.",
      },
      tools: ["Stata", "R", "POS Data"],
      githubUrl: "https://github.com/alaturan4108-source",
    },
  ],
  certificates: [
    {
      id: "cert-1",
      title: { tr: "Görsel Muayene Seviye 2 (VT2)", en: "Visual Testing Level 2 (VT2)" },
      issuer: "TSE / Teknik Sertifikasyon",
      year: "2024",
      url: "https://github.com/alaturan4108-source",
    },
    {
      id: "cert-2",
      title: { tr: "Uygulamalı Zaman Serisi Ekonometrisi", en: "Applied Time-Series Econometrics" },
      issuer: "Akademik Atölye",
      year: "2026",
      url: "https://github.com/alaturan4108-source",
    },
    {
      id: "cert-3",
      title: { tr: "R ile Veri Analitiği ve Görselleştirme", en: "Data Analytics & Visualization in R" },
      issuer: "R Ecosystem",
      year: "2026",
      url: "https://github.com/alaturan4108-source",
    },
    {
      id: "cert-4",
      title: { tr: "Finansal Veri ve Modelleme", en: "Financial Data & Modeling" },
      issuer: "Lisansüstü Seminer",
      year: "2026",
      url: "https://github.com/alaturan4108-source",
    },
  ],
  skills: [
    { name: "Ekonometri / Zaman Serisi", category: { tr: "Analiz", en: "Analytics" }, level: 88 },
    { name: "R / RStudio / Shiny", category: { tr: "Programlama", en: "Programming" }, level: 85 },
    { name: "EViews & Stata", category: { tr: "Paketler", en: "Software" }, level: 82 },
    { name: "SQL & Excel Modelleme", category: { tr: "Veri", en: "Data" }, level: 86 },
  ],
  publications: [
    {
      title: {
        tr: "KKHT = B0 + B1·TGE + B2·TUFE Modelinde Oynaklık ve Durağanlık Notları",
        en: "Notes on Volatility and Stationarity in KKHT = B0 + B1·TGE + B2·CPI",
      },
      type: { tr: "Ders Çalışma Kağıdı", en: "Course Working Paper" },
      year: "2026",
      abstract: {
        tr: "R ile Ekonometri finali kapsamında hazırlanan tanısal test ve model karşılaştırma özeti.",
        en: "Diagnostic test and model comparison summary prepared for Econometrics with R.",
      },
      link: "https://github.com/alaturan4108-source",
    },
  ],
  blogs: [
    {
      id: "blog-1",
      category: { tr: "Ekonometri", en: "Econometrics" },
      title: { tr: "Birim Kök Öncesi Otokorelasyon Kontrolü", en: "Checking Autocorrelation Before Unit Roots" },
      excerpt: {
        tr: "Gecikme seçimi ve kalıntı sınamalarının yorumu neden değiştirir?",
        en: "Why lag selection and residual diagnostics shift inference.",
      },
      content: {
        tr: "Durağanlık sınamalarında yanlış gecikme uzunluğu sahte sonuç üretebilir; ADF, PP ve KPSS bulgularını birlikte okumak gerekir.",
        en: "Incorrect lag lengths in stationarity tests can distort inference; reading ADF, PP, and KPSS together prevents over-reliance on a single statistic.",
      },
    },
    {
      id: "blog-2",
      category: { tr: "R & Shiny", en: "R & Shiny" },
      title: { tr: "Perakendede Net Marj Simülasyonu", en: "Net Margin Simulation in Retail" },
      excerpt: {
        tr: "Brüt kâr yerine komisyon ve kargo sonrası net katkıyı izlemek.",
        en: "Tracking net contribution after commissions and shipping rather than gross markup.",
      },
      content: {
        tr: "Pazaryeri fiyatlamasında sabit yüzde kuralı yerine kesinti bileşenlerini parametrik tutmak kampanya zararlarını önler.",
        en: "Parametric deduction modeling prevents hidden campaign losses in marketplace pricing.",
      },
    },
    {
      id: "blog-3",
      category: { tr: "Veri Mühendisliği", en: "Data Engineering" },
      title: { tr: "Tek Kaynaklı Veri Dosyasıyla Portfolyo", en: "Single-Source Data Portfolios" },
      excerpt: {
        tr: "İçerik güncellemelerini bileşenlere dokunmadan yönetme.",
        en: "Updating content without touching layout components.",
      },
      content: {
        tr: "Tüm metinleri portfolioData.ts içinde toplamak hem TR/EN tutarlılığını korur hem de teslim öncesi hataları azaltır.",
        en: "Centralizing copy in portfolioData.ts preserves TR/EN parity and reduces pre-submission errors.",
      },
    },
  ],
};
