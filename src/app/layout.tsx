import type { Metadata } from "next";
import {
  Noto_Sans_KR,
  Noto_Serif_KR,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/site";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.englishName}`,
    template: `%s | ${siteConfig.name} ${siteConfig.englishName}`,
  },
  description: siteConfig.description,
  keywords: [
    "리프 건축사사무소",
    "REAF Architects",
    "건축설계",
    "리모델링",
    "재생건축",
    "공공건축",
    "공공건축 공사감독",
    "CM 전문가",
    "건설사업관리",
    "건축시공기술사",
    "문화공간",
    "근린생활시설",
    "인테리어",
    "건축감리",
  ],
  openGraph: {
    title: `${siteConfig.name} (${siteConfig.englishName})`,
    description: siteConfig.slogan,
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${notoSerifKr.variable} ${cormorantGaramond.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EE] text-[#1C1B18] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
