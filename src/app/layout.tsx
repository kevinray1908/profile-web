import type { Metadata, Viewport } from "next";
import { Roboto_Mono, Zen_Kaku_Gothic_New, Merriweather } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

const zenkaku = Zen_Kaku_Gothic_New({
  variable: "--font-zenkaku",
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kevin Rayhan Suxmono — Web & App Developer",
  description: "Portofolio pribadi Kevin Rayhan Suxmono. Web & App Developer, Computer Vision, dan Embedded Systems. Tergajar di Surabaya.",
};

export const viewport: Viewport = {
  themeColor: "#FFFDF6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${robotoMono.variable} ${zenkaku.variable} ${merriweather.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden selection:bg-accent selection:text-background">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
