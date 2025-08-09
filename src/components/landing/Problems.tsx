import { BarChart3, CircleDollarSign, Rocket, Workflow } from "lucide-react";

const items = [
  {
    icon: CircleDollarSign,
    title: "Desperdício de verba",
    desc: "Campanhas sem foco drenam seu budget. Direcionamos investimento para o que realmente gera lucro.",
  },
  {
    icon: Workflow,
    title: "Sem estratégia clara",
    desc: "Planejamento de contas e testes estruturados para aprendizado contínuo.",
  },
  {
    icon: BarChart3,
    title: "Relatórios pouco acionáveis",
    desc: "Dashboards e insights claros para decisões rápidas e eficazes.",
  },
  {
    icon: Rocket,
    title: "Escala sem previsibilidade",
    desc: "Test → Scale: crescemos com segurança mantendo ROAS saudável.",
  },
];

const Problems = () => {
  return (
    <section id="problems" className="py-14">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-bold">Problemas que resolvemos</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it) => (
            <div key={it.title} className="rounded-lg border bg-card p-6 shadow-sm hover:shadow-brand transition-shadow">
              <it.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-4 font-semibold text-lg">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problems;
