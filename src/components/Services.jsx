const SCOPES = [
  {
    key: 'dev',
    label: "Desenvolvimento",
    desc: "Construímos software e integrações sob o mesmo padrão de código que sustenta o G3STOR — o mesmo time, não um squad terceirizado isolado.",
    items: ["APIs e integrações com sistemas de terceiros", "Automações internas sob medida", "Manutenção contínua, não projeto fechado de uma vez só"],
  },
  {
    key: 'cloud',
    label: "Cloud Hosting",
    desc: "Seu sistema, site ou arquivos rodando na nossa infraestrutura — dimensionada pro que você roda, não um plano genérico de prateleira.",
    items: ["Servidores próprios, sem intermediário", "Backup e monitoramento contínuo", "Suporte técnico direto com quem administra o servidor"],
  },
  {
    key: 'bpo',
    label: "BPO",
    desc: "Processos do dia a dia operados pelo nosso time, com rotina definida e rastreabilidade — não é terceirização às cegas.",
    items: ["Contas a pagar e a receber", "Conciliação e fechamento mensal", "Relatórios de acompanhamento periódicos"],
  },
];

const EXTRAS = [
  {
    key: 'hospedagem-web',
    label: "Hospedagem Web",
    desc: "Site, e-mail e loja virtual num só lugar.",
    icon: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" /></>,
  },
  {
    key: 'criacao-sites',
    label: "Criação de Sites",
    desc: "Projeto e construção do site institucional ou comercial.",
    icon: <><rect x="2" y="4" width="20" height="14" rx="2" /><line x1="8" y1="22" x2="16" y2="22" /><line x1="12" y1="18" x2="12" y2="22" /></>,
  },
];

const CheckIcon = () => (
  <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Services() {
  return (
    <section id="servicos" className="services-section">
      <div className="container services-inner reveal">
        <h2 className="section-heading">O que fazemos além do ERP</h2>
        <p className="section-sub">O escopo de cada frente, direto ao ponto.</p>

        <div className="services-bento">
          {SCOPES.map((s) => (
            <div className="service-card" key={s.key}>
              <h3 className="service-card-title">{s.label}</h3>
              <p className="service-card-desc">{s.desc}</p>
              <ul className="check-list">
                {s.items.map((item) => (
                  <li key={item}><CheckIcon />{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services-extra-row">
          {EXTRAS.map((e) => (
            <div className="service-card service-card-compact" key={e.key}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {e.icon}
              </svg>
              <div className="service-card-compact-text">
                <span className="service-card-compact-title">{e.label}</span>
                <span className="service-card-compact-desc">{e.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
