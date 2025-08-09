const Footer = () => (
  <footer className="border-t py-10">
    <div className="container grid md:grid-cols-3 gap-6 text-sm">
      <div>
        <div className="flex items-center gap-2 font-extrabold text-lg">
          <span className="inline-block h-6 w-6 rounded-md bg-gradient-brand" aria-hidden />
          Lab Ads
        </div>
        <p className="mt-2 text-muted-foreground">Agência de performance em tráfego pago.</p>
      </div>
      <div>
        <h4 className="font-semibold">Contato</h4>
        <ul className="mt-2 space-y-1 text-muted-foreground">
          <li><a href="mailto:contato@labads.com.br" className="hover:text-foreground">contato@labads.com.br</a></li>
          <li><a href="tel:+5511999999999" className="hover:text-foreground">+55 11 99999-9999</a></li>
          <li><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Privacidade</h4>
        <p className="mt-2 text-muted-foreground">Utilizamos dados apenas para o contato. Nenhum dado é compartilhado com terceiros.</p>
      </div>
    </div>
    <div className="container mt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Lab Ads. Todos os direitos reservados.</div>
  </footer>
);

export default Footer;
