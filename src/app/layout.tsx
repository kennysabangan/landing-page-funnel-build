import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"], display: "swap" });
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kenneth-funnel-demo.vercel.app"),
  title: "Alderway | Landing pages and booking funnels, live in 14 days",
  description:
    "Portfolio demo by Kenneth Sabangan: a custom-coded landing page with a live ROI calculator and a 3-step booking funnel, built for a fictional studio.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    title: "High-converting landing page and booking funnel | Kenneth Sabangan",
    description: "Live ROI calculator, 3-step qualification and booking flow, built with Next.js.",
    images: ["/images/hero-owner.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${schibsted.variable} ${newsreader.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
