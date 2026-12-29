import { Fragment, useState } from 'react';

const FLOWS = {
  comercial: {
    label: "Comercial",
    detail: "Um orçamento aprovado vira pedido automaticamente, sem redigitar nada — e já dispara o que for preciso comprar ou produzir pra entregar.",
    icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  },
  producao: {
    label: "Compras & Produção",
    detail: "Cada pedido aciona a produção e as compras necessárias direto, com o estoque atualizado em tempo real — sem planilha paralela.",
    icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>,
  },
  financeiro: {
    label: "Financeiro",
    detail: "Toda venda gera o lançamento financeiro correspondente: contas a receber, fluxo de caixa e conciliação, sem digitar de novo o que o comercial já lançou.",
    icon: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
  },
  atendimento: {
    label: "Atendimento",
    detail: "Depois da entrega, o histórico completo do pedido já está disponível pro atendimento — o cliente não precisa repetir a história pra ninguém.",
    icon: <><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></>,
  },
};

const ORDER = ['comercial', 'producao', 'financeiro', 'atendimento'];

export default function SystemFlow() {
  const [active, setActive] = useState('comercial');

  return (
    <section id="modulos" className="modulos-section">
      <div className="container modulos-grid reveal">
        <div className="modulos-text">
          <span className="eyebrow" style={{ color: 'var(--accent)' }}>G3STOR</span>
          <h2 className="modulos-heading">Um sistema só — veja onde a informação entra e pra onde ela vai</h2>
          <p className="modulos-sub">Clique numa área da operação pra ver como ela se conecta com o resto do sistema, sem retrabalho manual entre departamentos.</p>

          <div className="flow-tabs" role="tablist">
            {ORDER.map((key) => (
              <button
                key={key}
                className={`flow-tab${active === key ? ' is-active' : ''}`}
                role="tab"
                aria-selected={active === key}
                onClick={() => setActive(key)}
              >
                {FLOWS[key].label}
              </button>
            ))}
          </div>

          <div className="flow-nodes">
            {ORDER.map((key, i) => (
              <Fragment key={key}>
                <div className={`flow-node${active === key ? ' is-active' : ''}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {FLOWS[key].icon}
                  </svg>
                  <span>{FLOWS[key].label}</span>
                </div>
                {i < ORDER.length - 1 && (
                  <svg className="flow-arrow" width="20" height="14" viewBox="0 0 20 14" fill="none">
                    <path d="M0 7h17M11 1l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </Fragment>
            ))}
          </div>

          <div className="flow-detail">
            <p>{FLOWS[active].detail}</p>
          </div>
        </div>

        <div className="modulos-shot-wrap">
          <img src="/assets/screens/pipeline-pedidos.jpg" alt="Tela de pipeline de pedidos do G3STOR" className="modulos-shot" />
        </div>
      </div>
    </section>
  );
}
