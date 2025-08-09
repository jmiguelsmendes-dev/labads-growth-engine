import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const phoneNumber = "+55 11 99999-9999";

const Header = () => {
  const handleCTAClick = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "cta_click",
      cta_location: "header",
      cta_text: "Agendar Diagnóstico Grátis",
    });
    const el = document.getElementById("lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
      <nav className="container mx-auto flex items-center justify-between h-16">
        <a href="#" aria-label="Lab Ads" className="flex items-center gap-2 font-extrabold text-lg tracking-tight">
          <span className="inline-block h-6 w-6 rounded-md bg-gradient-brand shadow-brand" aria-hidden />
          <span>Lab Ads</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          <a href={`tel:${phoneNumber.replace(/\s|\+/g, "")}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <Phone className="h-4 w-4" /> {phoneNumber}
          </a>
          <Button variant="cta" size="lg" onClick={handleCTAClick} aria-label="Agendar Diagnóstico Grátis">
            Agendar Diagnóstico Grátis
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
