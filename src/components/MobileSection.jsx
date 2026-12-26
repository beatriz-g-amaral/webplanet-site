import { useState } from 'react';
import { WHATSAPP_URL } from './Header.jsx';

const TABS = {
  pedidos: {
    label: "Pedidos",
    rows: [
      ["Pedido #4821", "Em produção", "pending"],
      ["Pedido #4819", "Faturado", "done"],
      ["Pedido #4815", "Aguardando retirada", "pending"],
    ],
  },
  faturamento: {
    label: "Faturamento",
    rows: [
      ["NF-e #10432", "Emitida", "done"],
      ["Boleto #88211", "Pago", "done"],
      ["Boleto #88209", "Vencido", "pending"],
    ],
  },
  aprovacao: {
    label: "Aprovação",
    rows: [
      ["Orçamento #118", "Aguardando aprovação", "pending"],
      ["Orçamento #116", "Aprovado", "done"],
      ["Orçamento #114", "Reprovado", "pending"],
    ],
  },
  estoque: {
    label: "Estoque",
    rows: [
      ["Perfil de alumínio 6m", "12 unidades", "done"],
      ["Vidro temperado 8mm", "Repor estoque", "pending"],
      ["Kit de fixação", "48 unidades", "done"],
    ],
  },
};

export default function MobileSection() {
  const [active, setActive] = useState('pedidos');

  return (
    <section id="mobile" className="mobile-section">
      <div className="container mobile-inner">
        <div className="mobile-device-wrap">
          <div className="field-device">
            <div className="field-header"><span>G3STOR Mobile</span></div>
            <div className="field-tabs">
              {Object.entries(TABS).map(([key, tab]) => (
                <button
                  key={key}
                  className={`field-tab${active === key ? ' is-active' : ''}`}
                  onClick={() => setActive(key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="field-rows">
              {TABS[active].rows.map(([label, status, state]) => (
                <div className="field-row" key={label}>
                  <span>{label}</span>
                  <span className={`field-status is-${state}`}>{status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mobile-copy">
          <h2 className="mobile-title"><span style={{ color: 'var(--accent)' }}>Consulta o que importa,</span> de onde estiver</h2>
          <p className="mobile-desc">
            Status de pedido, nota fiscal emitida, orçamento aguardando aprovação, nível de estoque —
            direto do celular, em campo, sem precisar ligar pra alguém no escritório conferir.
          </p>
          <a href={WHATSAPP_URL}><button className="btn-primary">Faça sua cotação</button></a>
        </div>
      </div>
    </section>
  );
}
