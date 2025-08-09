import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Problems from "@/components/landing/Problems";
import Services from "@/components/landing/Services";
import Methodology from "@/components/landing/Methodology";
import Cases from "@/components/landing/Cases";
import Testimonials from "@/components/landing/Testimonials";
import CTASection from "@/components/landing/CTASection";
import FAQ, { faqItems } from "@/components/landing/FAQ";
import LeadForm from "@/components/landing/LeadForm";
import Footer from "@/components/landing/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Initialize dataLayer for GTM/GA4 events
    window.dataLayer = window.dataLayer || [];
    window.dataLayer = window.dataLayer || [];

    // Set page meta (in addition to index.html)
    document.title = "Lab Ads | Agência de Performance e Tráfego Pago";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", "Agência de performance em tráfego pago com ciência de dados e experimentação. Diagnóstico grátis de 30 minutos.");

    // JSON-LD structured data
    const orgJsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Lab Ads",
      url: window.location.origin,
      logo: window.location.origin + "/opengraph-image.png",
      sameAs: ["https://www.linkedin.com"],
    };

    const faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };

    const insertScript = (id: string, json: unknown) => {
      const el = document.getElementById(id) as HTMLScriptElement | null;
      if (el) el.remove();
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = id;
      s.text = JSON.stringify(json);
      document.head.appendChild(s);
    };

    insertScript("jsonld-org", orgJsonLd);
    insertScript("jsonld-faq", faqJsonLd);
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <section className="py-8">
        <div className="container">
          <p className="text-sm text-muted-foreground">+300 projetos gerenciados pela equipe Lab Ads</p>
        </div>
      </section>
      <Problems />
      <Services />
      <Methodology />
      <Cases />
      <Testimonials />
      <CTASection />
      <FAQ />
      <LeadForm />
      <Footer />
    </main>
  );
};

export default Index;
