import { WHATSAPP_URL } from './Header.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="footer-brand">
          <img src="/assets/webplanet-logo-full.png" alt="Webplanet" className="footer-logo-img" />
          <span className="footer-copyright">© 2026 Webplanet LTDA.</span>
        </div>
        <nav className="footer-nav">
          <a href="#servicos">Serviços</a>
          <a href="#modulos">O sistema</a>
          <a href="#hospedagem">Hospedagem</a>
          <a href="mailto:contato@webplanet.com.br">contato@webplanet.com.br</a>
          <a href={WHATSAPP_URL}>(11) 99106-7685</a>
        </nav>
      </div>
    </footer>
  );
}
