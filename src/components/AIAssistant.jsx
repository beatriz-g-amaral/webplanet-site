import { useState } from 'react';

const QUESTIONS = [
  {
    q: 'Quais produtos estão parados há mais tempo?',
    a: '8 produtos sem saída há mais de 30 dias — juntos, R$ 14.200 em estoque parado. O maior: Cadeira Office Plus, 46 dias sem giro.',
    stat: { label: 'Estoque parado', value: 'R$ 14.200', sub: '8 produtos · 30+ dias' },
  },
  {
    q: 'Como fechou o caixa esse mês?',
    a: 'Saldo positivo de R$ 8.430. Entradas 12% acima do mês anterior, puxadas pelo comercial; despesas fixas dentro do previsto.',
    stat: { label: 'Saldo do mês', value: 'R$ 8.430', sub: '+12% vs. mês anterior' },
  },
  {
    q: 'Tem risco de faltar algum produto essa semana?',
    a: '2 itens entram em ruptura até sexta no ritmo atual de venda — já com pedido de compra sugerido pra cobrir os dois.',
    stat: { label: 'Risco de ruptura', value: '2 itens', sub: 'até sexta-feira' },
  },
];

export default function AIAssistant() {
  const [activeIdx, setActiveIdx] = useState(null);
  const [typing, setTyping] = useState(false);

  function ask(idx) {
    if (typing) return;
    setActiveIdx(idx);
    setTyping(true);
    setTimeout(() => setTyping(false), 900);
  }

  const active = activeIdx !== null ? QUESTIONS[activeIdx] : null;

  return (
    <section id="assistente" className="ai-section">
      <div className="container ai-inner reveal">
        <div className="ai-copy">
          <span className="eyebrow">G3STOR + IA</span>
          <h2 className="section-heading">Pergunta em português, resposta na hora</h2>
          <p className="section-sub">
            O assistente do G3STOR já lê os dados da sua operação. Clique numa pergunta e veja
            o tipo de resposta que ele dá — direto, com o número que importa.
          </p>
          <div className="ai-chips">
            {QUESTIONS.map((item, idx) => (
              <button
                key={item.q}
                className={`ai-chip${activeIdx === idx ? ' is-active' : ''}`}
                onClick={() => ask(idx)}
                disabled={typing}
              >
                {item.q}
              </button>
            ))}
          </div>
        </div>

        <div className="ai-chat-wrap">
          <div className="ai-chat">
            <div className="ai-chat-header">
              <span className="ai-chat-dot" />
              Assistente G3STOR
            </div>
            <div className="ai-chat-body">
              {!active && (
                <div className="ai-msg ai-msg-bot">
                  Oi! Clique numa pergunta ao lado pra ver como funciona.
                </div>
              )}
              {active && (
                <>
                  <div className="ai-msg ai-msg-user">{active.q}</div>
                  {typing ? (
                    <div className="ai-msg ai-msg-bot ai-typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  ) : (
                    <div className="ai-msg ai-msg-bot">
                      {active.a}
                      <div className="ai-stat-card">
                        <span className="ai-stat-value">{active.stat.value}</span>
                        <span className="ai-stat-label">{active.stat.label}</span>
                        <span className="ai-stat-sub">{active.stat.sub}</span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
