import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const HEADLINES = [
  "Pare de desperdiçar seu investimento em anúncios — aumente seu ROAS com ciência de dados.",
  "Transforme anúncios em lucro previsível.",
  "Menos achismo, mais performance: tráfego pago com metodologia científica.",
];

const CTAS = [
  "Agendar Diagnóstico Grátis",
  "Quero minha Auditoria Agora",
  "Descobrir Onde Estou Perdendo Dinheiro",
];

function pickVariant(paramKey: string, fallbackIndex = 0) {
  const search = new URLSearchParams(window.location.search);
  const v = search.get(paramKey);
  const idx = v ? Number(v) : NaN;
  if (!Number.isNaN(idx) && idx >= 0 && idx < 3) return idx;
  return fallbackIndex;
}

const Hero = () => {
  const [spot, setSpot] = useState({ x: "50%", y: "50%" });
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setSpot({ x: `${x}%`, y: `${y}%` });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  const headlineIndex = useMemo(() => pickVariant("hl", 0), []);
  const ctaIndex = useMemo(() => pickVariant("cta", 0), []);

  const handlePrimaryCTA = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta_location: "hero", cta_text: CTAS[0] });
    const el = document.getElementById("lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSecondaryCTA = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta_location: "hero_secondary", cta_text: CTAS[2] });
    const el = document.getElementById("problems");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={containerRef} className="relative pt-28 md:pt-32 pb-12 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 hero-spotlight" style={{ ["--spot-x" as any]: spot.x, ["--spot-y" as any]: spot.y }} />
      <div className="container relative">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">Nova agência, time sênior</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            {HEADLINES[headlineIndex]}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl">
            Crescimento previsível com metodologia baseada em dados e experimentação contínua. Planejamento, execução e relatório acionável — sem achismo.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button variant="cta" size="xl" onClick={handlePrimaryCTA} aria-label={CTAS[ctaIndex]}>
              {CTAS[ctaIndex]}
            </Button>
            <Button variant="outline" size="xl" onClick={handleSecondaryCTA}>
              {CTAS[2]}
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Sem compromisso</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> 100% online</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Poucas vagas semanais</span>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="uppercase tracking-wide">Selos e parcerias</span>
            <div className="flex items-center gap-3">
              <span className="h-8 w-24 rounded bg-secondary/80 border flex items-center justify-center">Google</span>
              <span className="h-8 w-24 rounded bg-secondary/80 border flex items-center justify-center">Meta</span>
              <span className="h-8 w-24 rounded bg-secondary/80 border flex items-center justify-center">LinkedIn</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Apenas 8 diagnósticos gratuitos por semana.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
