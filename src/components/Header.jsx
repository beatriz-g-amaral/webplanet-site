const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=5511991067685&text=Ol%C3%A1%2C%20estava%20no%20site%20e%20gostaria%20de%20fazer%20uma%20cota%C3%A7%C3%A3o.";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a href="#top" className="logo-link">
          <img src="/assets/webplanet-logo-full.png" alt="Webplanet" className="logo-img" />
        </a>
        <nav className="nav-links">
          <a className="nav-link" href="#servicos">Serviços</a>
          <a className="nav-link" href="#modulos">O sistema</a>
          <a className="nav-link" href="#hospedagem">Hospedagem</a>
          <a className="nav-link" href="#contato">Contato</a>
        </nav>
        <a href={WHATSAPP_URL}><button className="btn-primary">Faça sua cotação</button></a>
      </div>
    </header>
  );
}

export { WHATSAPP_URL };
