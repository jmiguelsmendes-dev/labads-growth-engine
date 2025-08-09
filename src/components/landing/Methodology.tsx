import { ArrowRight, ClipboardList, FlaskConical, LineChart } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Audit", desc: "Diagnóstico profundo de conta, tracking e funil." },
  { icon: FlaskConical, title: "Test", desc: "Hipóteses priorizadas e testes controlados." },
  { icon: LineChart, title: "Scale", desc: "Alocação eficiente e expansão de canais." },
  { icon: ClipboardList, title: "Report", desc: "Insights acionáveis e próximos passos." },
];

const Methodology = () => (
  <section className="py-14">
    <div className="container">
      <h2 className="text-2xl md:text-3xl font-bold">Metodologia</h2>
      <div className="mt-8 grid md:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="relative rounded-lg border bg-card p-6">
            <s.icon className="h-6 w-6 text-accent" />
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            {i < steps.length - 1 && (
              <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Methodology;
