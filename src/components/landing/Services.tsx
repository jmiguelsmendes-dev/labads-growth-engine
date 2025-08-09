import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone, Search, Youtube, Briefcase, Layers } from "lucide-react";

const services = [
  { icon: Search, title: "Search Ads", desc: "Google Search com estrutura SKAG/intent clusters e negativações inteligentes." },
  { icon: Layers, title: "PMAX", desc: "Performance Max orientada por sinais de dados e criativos testados." },
  { icon: Megaphone, title: "Meta & YouTube", desc: "Aquisição full-funnel com testes criativos sistemáticos." },
  { icon: Briefcase, title: "LinkedIn Ads", desc: "ABM e segmentações avançadas para B2B de alto ticket." },
  { icon: Layers, title: "Growth & Experimentation", desc: "Roadmap de hipóteses, testes A/B e CRO integrado." },
];

const Services = () => (
  <section className="py-14">
    <div className="container">
      <h2 className="text-2xl md:text-3xl font-bold">Serviços</h2>
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <Card key={s.title} className="hover:shadow-brand transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <s.icon className="h-5 w-5 text-accent" /> {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
