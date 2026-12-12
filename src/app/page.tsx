import { DemoNotice, Footer } from "@/components/ui";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { MobileStickyCta } from "@/components/landing/MobileStickyCta";
import { DesktopStickyCta } from "@/components/landing/DesktopStickyCta";
import {
  Benefits,
  Faq,
  FinalCta,
  Guarantee,
  Hero,
  HowItWorks,
  OfferBar,
  Pricing,
  ProofBar,
  Testimonials,
} from "@/components/landing/Sections";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <DemoNotice />
      <OfferBar />
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProofBar />
        <Benefits />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Guarantee />
        <Faq />
        <FinalCta />
      </main>
      <Footer className="pb-20 md:pb-0" />
      <MobileStickyCta />
      <DesktopStickyCta />
    </>
  );
}
