import { Button } from "@/components/ui/button";

const CTASection = () => {
  const onClick = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta_location: "cta_section", cta_text: "Agendar Diagnóstico Grátis" });
    const el = document.getElementById("lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-16">
      <div className="container">
        <div className="rounded-2xl border bg-gradient-brand p-8 md:p-12 text-primary-foreground shadow-brand">
          <h2 className="text-2xl md:text-3xl font-extrabold">Pronto para descobrir onde está perdendo dinheiro?</h2>
          <p className="mt-2 text-primary-foreground/90">Agende seu diagnóstico gratuito de 30 minutos. Poucas vagas semanais.</p>
          <div className="mt-6">
            <Button variant="cta" size="xl" onClick={onClick}>Agendar Diagnóstico Grátis</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
