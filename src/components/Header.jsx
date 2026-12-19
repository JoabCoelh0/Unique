import { useEffect, useState } from "react";
import logoUnique from "../assets/logo-unique.png";
export default function Header() {
  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);
  return (
    <header id="topo" className={rolou ? "scrolled" : ""}>
      <div className="wrap header-in">
        <a className="logo" href="#topo" aria-label="Unique — início">
          <img src={logoUnique} alt="Unique" width="124" height="46" />
        </a>
        <nav className="main" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#sobre">Sobre</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a
          className="btn btn-primary btn-sm header-cta"
          href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Unique%20e%20quero%20pedir%20uma%20demonstra%C3%A7%C3%A3o%20gratuita."
          target="_blank"
          rel="noopener"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.38-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z" />
          </svg>
          Pedir demonstração
        </a>
        <button
          className="menu-btn"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="mobileNav"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
      <nav
        className={menuAberto ? "mobile-nav open" : "mobile-nav"}
        id="mobileNav"
        aria-label="Menu"
      >
        <a onClick={() => setMenuAberto(false)} href="#servicos">
          Serviços
        </a>
        <a onClick={() => setMenuAberto(false)} href="#portfolio">
          Portfólio
        </a>
        <a onClick={() => setMenuAberto(false)} href="#como-funciona">
          Como funciona
        </a>
        <a onClick={() => setMenuAberto(false)} href="#sobre">
          Sobre
        </a>
        <a onClick={() => setMenuAberto(false)} href="#duvidas">
          Dúvidas
        </a>
        <a
          className="btn btn-primary"
          href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Unique%20e%20quero%20pedir%20uma%20demonstra%C3%A7%C3%A3o%20gratuita."
          target="_blank"
          rel="noopener"
        >
          Pedir demonstração gratuita
        </a>
      </nav>
    </header>
  );
}
