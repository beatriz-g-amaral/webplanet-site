const ITEMS = [
  {
    title: "+25 anos",
    desc: "de mercado",
    icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  },
  {
    title: "Inovação",
    desc: "constante no produto",
    icon: <><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.9V17h8v-2.1A7 7 0 0 0 12 2z" /></>,
  },
  {
    title: "Suporte 24/7",
    desc: "sempre disponível",
    icon: <><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></>,
  },
  {
    title: "Segurança",
    desc: "por usuário e nível",
    icon: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  },
];

export default function TrustStrip() {
  return (
    <section className="trust-section">
      <div className="container trust-inner">
        <p className="trust-intro">
          Há mais de 25 anos ajudando empresas a organizar a operação. Começamos com sistemas locais
          e hoje somos 100% cloud — sempre evoluindo o G3STOR pra acompanhar o jeito que nossos clientes trabalham.
        </p>
        <div className="trust-strip">
          {ITEMS.map((item) => (
            <div className="trust-item" key={item.title}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {item.icon}
              </svg>
              <div>
                <div className="trust-item-title">{item.title}</div>
                <div className="trust-item-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
