import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Motion } from "@/components/Motion";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kenneth-funnel-demo.vercel.app"),
  title: "Alderway | Landing pages and booking funnels, live in 14 days",
  description:
    "Portfolio demo by Kenneth Sabangan: a landing page, revenue calculator and scheduling flow built for a fictional agency.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    title: "Landing page and booking funnel | Kenneth Sabangan",
    description: "A landing page, revenue calculator and scheduling flow, built with Next.js.",
    images: ["/photos/hero-team.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
