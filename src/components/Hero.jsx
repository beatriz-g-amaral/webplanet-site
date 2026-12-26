import { WHATSAPP_URL } from './Header.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <img src="/assets/webplanet-logo-icon.png" alt="" className="hero-watermark" />
      <div className="container hero-inner">
        <span className="eyebrow">Software · ERP · Cloud</span>
        <h1 className="hero-title">Um ERP completo pra gerir cada parte do seu negócio.</h1>
        <p className="hero-desc">
          Financeiro, comercial, compras, produção e atendimento — tudo em um sistema só,
          hospedado na nossa própria nuvem e acessível também pelo celular.
        </p>
        <div className="hero-actions">
          <a href={WHATSAPP_URL}><button className="btn-primary">Faça sua cotação</button></a>
          <a href="#modulos"><button className="btn-ghost">Ver o que o sistema faz</button></a>
        </div>
      </div>
    </section>
  );
}
