import { Calculator } from "@/components/Calculator";
import { BookingSection } from "@/components/BookingSection";
import { FunnelProvider } from "@/components/FunnelContext";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import {
  Comparison,
  DemoNotice,
  Faq,
  Footer,
  Header,
  Hero,
  Pricing,
  Process,
  ProofBar,
  Testimonials,
} from "@/components/Sections";

export default function Home() {
  return (
    <FunnelProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <DemoNotice />
      <Header />
      <main id="main">
        <Hero />
        <ProofBar />
        <Calculator />
        <Comparison />
        <Process />
        <Testimonials />
        <Pricing />
        <BookingSection />
        <Faq />
      </main>
      <Footer />
      <MobileStickyCta />
    </FunnelProvider>
  );
}
