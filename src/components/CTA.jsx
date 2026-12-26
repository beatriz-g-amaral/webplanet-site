import { WHATSAPP_URL } from './Header.jsx';

export default function CTA() {
  return (
    <section id="contato" className="cta-section">
      <div className="container cta-inner">
        <h2 className="cta-heading">Quer ver esse sistema rodando na sua empresa?</h2>
        <a href={WHATSAPP_URL}><button className="cta-button">Falar no WhatsApp</button></a>
      </div>
    </section>
  );
}
