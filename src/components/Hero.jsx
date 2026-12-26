import { WHATSAPP_URL } from './Header.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-inner">
          <span className="eyebrow">Software · ERP · Cloud</span>
          <h1 className="hero-title">Software sob medida, ERP que não trava e cloud que aguenta a operação.</h1>
          <p className="hero-desc">
            Desenvolvimento, o ERP G3STOR e hospedagem cloud própria — construídos pelo mesmo
            time há mais de 25 anos, pra operações que não podem parar.
          </p>
          <div className="hero-actions">
            <a href={WHATSAPP_URL}><button className="btn-primary">Faça sua cotação</button></a>
            <a href="#modulos"><button className="btn-ghost">Ver o que o sistema faz</button></a>
          </div>
        </div>
        <div className="hero-shot-wrap">
          <img src="/assets/screens/fluxo-caixa.jpg" alt="Tela de fluxo de caixa do G3STOR" className="hero-shot" />
        </div>
      </div>
    </section>
  );
}
