import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const faqItems = [
  { q: "O diagnóstico é realmente gratuito?", a: "Sim. Sem compromisso. Vamos analisar sua conta e apontar oportunidades." },
  { q: "Qual o perfil ideal para o diagnóstico?", a: "PMEs e startups que já investem em tráfego pago e buscam melhorar ROAS e escala." },
  { q: "Vocês implementam as recomendações?", a: "Sim. Podemos operar contas no dia a dia ou apoiar seu time com consultoria hands-on." },
  { q: "Quais canais trabalham?", a: "Google (Search/PMAX/YouTube), Meta, LinkedIn Ads e integrações com analytics." },
  { q: "Como medem resultados?", a: "Definimos KPIs claros, eventos de tracking (GA4/GTM) e relatórios acionáveis." },
  { q: "Existe limite de vagas?", a: "Mantemos poucas vagas semanais para garantir qualidade do diagnóstico." },
];

const FAQ = () => (
  <section className="py-14">
    <div className="container">
      <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>
      <Accordion type="single" collapsible className="mt-6 divide-y rounded-lg border bg-card">
        {faqItems.map((item, idx) => (
          <AccordionItem key={item.q} value={`item-${idx}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
