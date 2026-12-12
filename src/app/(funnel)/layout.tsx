import Link from "next/link";
import { DemoNotice, Footer, Logo } from "@/components/ui";
import { BRAND } from "@/lib/funnel";

export default function FunnelLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <DemoNotice />
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
          <Link href="/" aria-label="Back to Lumenridge Solar home">
            <Logo />
          </Link>
          <p className="flex items-center gap-2 text-sm text-ink-soft">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 text-leaf" fill="currentColor">
              <path d="M10 1.5 3.5 4v5c0 4.1 2.8 7.9 6.5 9 3.7-1.1 6.5-4.9 6.5-9V4L10 1.5z" />
            </svg>
            <span className="hidden sm:inline">Secure · No spam, ever ·</span>
            <a href={BRAND.phoneHref} className="font-semibold text-ink">{BRAND.phone}</a>
          </p>
        </div>
      </header>
      <main id="main" className="flex-1 bg-paper">{children}</main>
      <Footer />
    </>
  );
}
