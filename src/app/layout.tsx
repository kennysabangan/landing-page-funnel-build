import type { Metadata, Viewport } from "next";
import { Motion } from "@/components/Motion";
import { inter } from "./fonts";
import "./globals.css";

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
      className={`${inter.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
