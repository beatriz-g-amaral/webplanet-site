const POINTS = [
  {
    title: "Começamos no on-premise, hoje somos 100% cloud",
    desc: "sem pausar a operação dos clientes nessa transição, nem parar de evoluir o produto desde então",
  },
  {
    title: "Suporte técnico 24/7",
    desc: "direto com quem resolve — sem fila terceirizada de atendimento",
  },
  {
    title: "Segurança por usuário e por nível",
    desc: "controle de acesso granular, não é tudo ou nada",
  },
];

export default function TrustStrip() {
  return (
    <section className="trust-section">
      <div className="container history-block reveal">
        <div className="history-stat">
          <span className="history-stat-number">25+</span>
          <span className="history-stat-label">anos de operação contínua</span>
        </div>
        <div className="history-points">
          {POINTS.map((p) => (
            <div className="history-point" key={p.title}>
              <span className="history-point-title">{p.title}</span>
              <span className="history-point-desc">{p.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
