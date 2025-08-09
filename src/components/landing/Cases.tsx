const cases = [
  {
    company: "E-commerce Moda",
    result: "+78% ROAS em 90 dias",
    details: "Estrutura de campanhas por intenção e testes criativos quinzenais.",
  },
  {
    company: "SaaS B2B",
    result: "-35% CAC e +42% MQLs",
    details: "LinkedIn ABM + Search com palavras-chave negativas inteligentes.",
  },
  {
    company: "Edtech",
    result: "+120% em matrículas",
    details: "PMAX otimizada por sinais 1st-party e funil de vídeos no YouTube.",
  },
];

const Cases = () => (
  <section className="py-14">
    <div className="container">
      <h2 className="text-2xl md:text-3xl font-bold">Casos de sucesso</h2>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {cases.map((c) => (
          <article key={c.company} className="rounded-lg border bg-card p-6 hover:shadow-brand transition-shadow">
            <h3 className="font-semibold">{c.company}</h3>
            <p className="mt-2 text-accent font-semibold">{c.result}</p>
            <p className="mt-2 text-sm text-muted-foreground">{c.details}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Cases;
