import type { Metadata, Viewport } from "next";
import { Roboto, Roboto_Mono, Zen_Kaku_Gothic_New } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700", "900"],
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
  title: "Personal Portfolio Website",
  description: "Personal portfolio website. Built with Next.js, Tailwind CSS, and a playful desktop OS metaphor.",
};

export const viewport: Viewport = {
  themeColor: "#f5f0e8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${roboto.variable} ${robotoMono.variable} ${zenkaku.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-hidden">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}