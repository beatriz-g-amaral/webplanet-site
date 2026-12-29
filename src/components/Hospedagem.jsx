import { useState } from 'react';
import { WHATSAPP_URL } from './Header.jsx';

const PLANS = [
  {
    key: 'enxuta',
    name: 'Operação enxuta',
    price: 'R$ 24,90',
    recommended: false,
    negocio: [
      "Pro site institucional da empresa",
      "E-mail profissional com o domínio da empresa",
      "Certificado de segurança sempre renovado",
      "Suporte técnico disponível 24 horas",
    ],
    tecnica: [
      "Ambiente compartilhado",
      "Backup diário",
      "Monitoramento de disponibilidade",
      "Suporte técnico 24/7",
    ],
    ctaStyle: 'ghost',
  },
  {
    key: 'crescimento',
    name: 'Operação em crescimento',
    tag: '· recomendado',
    price: 'R$ 35,90',
    recommended: true,
    negocio: [
      "Espaço pra mais de um site ou subdomínio",
      "E-mail profissional com o domínio da empresa",
      "Certificado de segurança sempre renovado",
      "Suporte técnico disponível 24 horas",
    ],
    tecnica: [
      "Mais CPU e memória reservados",
      "Backup diário, retenção estendida",
      "Monitoramento proativo",
      "Suporte técnico 24/7",
    ],
    ctaStyle: 'primary',
  },
  {
    key: 'consolidada',
    name: 'Operação consolidada',
    price: 'R$ 59,90',
    recommended: false,
    negocio: [
      "Estrutura pra múltiplos sites e domínios",
      "E-mail profissional com o domínio da empresa",
      "Certificado de segurança sempre renovado",
      "Atendimento técnico prioritário, direto com quem resolve",
    ],
    tecnica: [
      "Recursos com prioridade dedicada",
      "Backup diário, retenção estendida",
      "Monitoramento proativo",
      "Suporte técnico prioritário",
    ],
    ctaStyle: 'ghost',
  },
];

const CheckIcon = () => (
  <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Hospedagem() {
  const [view, setView] = useState('negocio');

  return (
    <section id="hospedagem" className="hospedagem-section">
      <div className="container hospedagem-inner reveal">
        <h2 className="section-heading">Infraestrutura sob medida pro tamanho da sua operação</h2>
        <p className="section-sub">Hospedagem de site, e-mail e loja virtual. Veja o que muda na prática entre um plano e outro.</p>

        <div className="view-toggle" role="tablist">
          <button
            className={`view-btn${view === 'negocio' ? ' is-active' : ''}`}
            role="tab" aria-selected={view === 'negocio'}
            onClick={() => setView('negocio')}
          >
            Visão de negócio
          </button>
          <button
            className={`view-btn${view === 'tecnica' ? ' is-active' : ''}`}
            role="tab" aria-selected={view === 'tecnica'}
            onClick={() => setView('tecnica')}
          >
            Visão técnica
          </button>
        </div>

        <div className="pricing-table">
          {PLANS.map((plan) => (
            <div className={`plan-col${plan.recommended ? ' is-recommended' : ''}`} key={plan.key}>
              <h3 className="plan-name">
                {plan.name} {plan.tag && <span className="plan-tag">{plan.tag}</span>}
              </h3>
              <div className="plan-price-row">
                <span className="plan-price">{plan.price}</span>
                <span className="plan-period">/mês</span>
              </div>
              <ul className="check-list">
                {(view === 'negocio' ? plan.negocio : plan.tecnica).map((item) => (
                  <li key={item}><CheckIcon />{item}</li>
                ))}
              </ul>
              <a href={WHATSAPP_URL}>
                <button className={`${plan.ctaStyle === 'primary' ? 'btn-primary' : 'btn-ghost'} plan-cta-btn`}>
                  Assine hoje
                </button>
              </a>
              <span className="plan-note">Consulte condições*</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
