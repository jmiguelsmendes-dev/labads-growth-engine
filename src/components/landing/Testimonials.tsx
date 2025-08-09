const testimonials = [
  {
    name: "Mariana S.",
    role: "CMO, HealthTech",
    quote:
      "Time extremamente técnico e parceiro. Em poucas semanas tínhamos clareza do que funcionava e do que cortar.",
  },
  {
    name: "Rafael T.",
    role: "Head de Growth, SaaS",
    quote:
      "Finalmente relatórios que dá para usar. Reduzimos CAC mantendo volume de MQLs.",
  },
  {
    name: "Ana P.",
    role: "Founder, E-commerce",
    quote: "Metodologia de testes trouxe previsibilidade ao nosso calendário de vendas.",
  },
];

const Testimonials = () => (
  <section className="py-14">
    <div className="container">
      <h2 className="text-2xl md:text-3xl font-bold">Depoimentos</h2>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <blockquote key={t.name} className="rounded-lg border bg-card p-6 shadow-sm">
            <p className="text-sm">“{t.quote}”</p>
            <footer className="mt-4 text-sm text-muted-foreground">{t.name} — {t.role}</footer>
          </blockquote>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
