import { WHATSAPP_URL } from './Header.jsx';

export default function MobileSection() {
  return (
    <section id="mobile" className="mobile-section">
      <div className="container mobile-inner reveal">
        <div className="mobile-device-wrap">
          <div className="field-device">
            <img src="/assets/screens/dashboard-mobile.jpg" alt="G3STOR rodando no navegador do celular" className="field-device-shot" />
          </div>
        </div>
        <div className="mobile-copy">
          <h2 className="mobile-title"><span style={{ color: 'var(--accent)' }}>O mesmo sistema,</span> direto do navegador do celular</h2>
          <p className="mobile-desc">
            Sem aplicativo pra instalar: o G3STOR roda no navegador do celular do jeito que é,
            com os mesmos painéis e relatórios que você acessa no computador.
          </p>
          <a href={WHATSAPP_URL}><button className="btn-primary">Faça sua cotação</button></a>
        </div>
      </div>
    </section>
  );
}
