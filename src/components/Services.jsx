import { useState } from 'react';

const SCOPES = {
  dev: {
    label: "Desenvolvimento",
    title: "Desenvolvimento sob medida",
    desc: "Construímos software e integrações sob o mesmo padrão de código que sustenta o G3STOR — o mesmo time, não um squad terceirizado isolado.",
    items: ["APIs e integrações com sistemas de terceiros", "Automações internas sob medida", "Manutenção contínua, não projeto fechado de uma vez só"],
  },
  cloud: {
    label: "Cloud Hosting",
    title: "Infraestrutura cloud própria",
    desc: "Seu sistema, site ou arquivos rodando na nossa infraestrutura — dimensionada pro que você roda, não um plano genérico de prateleira.",
    items: ["Servidores próprios, sem intermediário", "Backup e monitoramento contínuo", "Suporte técnico direto com quem administra o servidor"],
  },
  bpo: {
    label: "BPO",
    title: "Operação administrativa e financeira",
    desc: "Processos do dia a dia operados pelo nosso time, com rotina definida e rastreabilidade — não é terceirização às cegas.",
    items: ["Contas a pagar e a receber", "Conciliação e fechamento mensal", "Relatórios de acompanhamento periódicos"],
  },
};

const CheckIcon = () => (
  <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Services() {
  const [active, setActive] = useState('dev');
  const scope = SCOPES[active];

  return (
    <section id="servicos" className="services-section">
      <div className="container services-inner">
        <h2 className="section-heading">O que fazemos além do ERP</h2>
        <p className="section-sub">Clique numa frente pra ver o que entra no escopo de verdade.</p>

        <div className="scope">
          <div className="scope-tabs">
            {Object.entries(SCOPES).map(([key, s]) => (
              <button
                key={key}
                className={`scope-tab${active === key ? ' is-active' : ''}`}
                onClick={() => setActive(key)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="scope-panel">
            <h3 className="scope-title">{scope.title}</h3>
            <p className="scope-desc">{scope.desc}</p>
            <ul className="check-list">
              {scope.items.map((item) => (
                <li key={item}><CheckIcon />{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="scope-extra">
          <div className="scope-extra-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
            </svg>
            <div className="scope-extra-item-text">
              <span className="scope-extra-title">Hospedagem Web</span>
              <span className="scope-extra-desc">Site, e-mail e loja virtual num só lugar.</span>
            </div>
          </div>
          <div className="scope-extra-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="14" rx="2" /><line x1="8" y1="22" x2="16" y2="22" /><line x1="12" y1="18" x2="12" y2="22" />
            </svg>
            <div className="scope-extra-item-text">
              <span className="scope-extra-title">Criação de Sites</span>
              <span className="scope-extra-desc">Projeto e construção do site institucional ou comercial.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
