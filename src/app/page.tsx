import { Estimator } from "@/components/Estimator";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Benefits, FinalCta, Footer, Pricing, Results } from "@/components/Sections";
import { Steps } from "@/components/Steps";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Benefits />
        <Estimator />
        <Steps />
        <Results />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
