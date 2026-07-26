const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "WhatsApp", href: "https://wa.me/5541999998888" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-2xl font-extrabold text-paper">
            APEX<span className="text-racing">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Estética automotiva de alta performance em Curitiba, PR.
          </p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wide text-paper">
              Navegação
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li><a href="#servicos" className="hover:text-racing">Serviços</a></li>
              <li><a href="#sobre" className="hover:text-racing">Sobre</a></li>
              <li><a href="#galeria" className="hover:text-racing">Galeria</a></li>
              <li><a href="#contato" className="hover:text-racing">Contato</a></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wide text-paper">
              Redes
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-racing">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} APEX Estética Automotiva. Todos os direitos reservados.
      </div>
    </footer>
  );
}
