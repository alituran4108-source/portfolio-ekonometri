export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const PORTFOLIO_DATA = {
  brandName: "Ali Turan",
  fullName: "Ali Turan",
  role: {
    tr: "Endüstri Mühendisi & Ekonomi / Ekonometri Yüksek Lisans Öğrencisi",
    en: "Industrial Engineer & M.Sc. Economics / Econometrics Student",
  },
  profileImage: "/assets/profile.jpg",
  cvUrl: "/assets/cv.pdf",
  certifications: [
    {
      title: "Level 2 Visual Inspection (VT2)",
      issuer: "TSE / İlgili Kurum",
      year: "2024",
    },
  ] as CertificationItem[],
};
