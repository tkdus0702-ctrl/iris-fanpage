import IrisBgmProvider from "./components/IrisBgm";
import IrisInquiryLink from "./components/IrisInquiryLink";
import IrisVisitTracker from "./components/IrisVisitTracker";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://iris-fanpage.vercel.app"
  ),

  title: {
    default: "IRIS | 이리스 팬페이지",
    template: "%s | IRIS",
  },

  description:
    "무지개처럼 다양한 색을 가진 버튜버 커버팀 이리스(IRIS)의 비공식 팬페이지입니다.",

  keywords: [
    "IRIS",
    "이리스",
    "이라",
    "유상츄",
    "세온",
    "루빗",
    "류새백",
    "버튜버",
    "커버팀",
    "팬페이지",
    "SOOP",
  ],

  applicationName: "IRIS FANPAGE",
  verification: {
    google: "N_EJ6xXzVtNlDh7q9PjHPbTFAn3ZHuLgkofcpYfEy0s",
    other: {
      "naver-site-verification":
        "e4153a1af83ed6e853abdead0d5bfa06e8a44d75",
    },
  },
  icons: {
    icon: "/Iris_logo.png",
    apple: "/Iris_logo.png",
  },

  openGraph: {
    title: "IRIS | 이리스 팬페이지",
    description:
      "이리스의 멤버 정보, 커버곡, 쇼츠, 공지사항 및 방송 통계를 한눈에 만나보세요.",
    url: "https://iris-fanpage.vercel.app",
    siteName: "IRIS FANPAGE",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/IRIS.png",
        alt: "이리스 IRIS 단체 이미지",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "IRIS | 이리스 팬페이지",
    description:
      "무지개처럼 다양한 색을 가진 버튜버 커버팀, 이리스.",
    images: ["/IRIS.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <IrisBgmProvider>{children}</IrisBgmProvider>
        <IrisInquiryLink />
        <IrisVisitTracker />
      </body>
    </html>
  );
}