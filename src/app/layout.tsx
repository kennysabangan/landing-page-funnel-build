import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kenneth-funnel-demo.vercel.app"),
  title: "Lumenridge Solar | $0-Down Home Solar + Free Battery Upgrade",
  description:
    "Portfolio demo by Kenneth Sabangan: a conversion-focused landing page and booking funnel for a fictional premium solar installer.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    title: "Lumenridge Solar | Funnel demo by Kenneth Sabangan",
    description: "Landing page, qualification quiz, booking calendar and thank-you page built with Next.js.",
    images: ["/images/hero-installer.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
