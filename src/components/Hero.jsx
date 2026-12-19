export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="pill">
              <span className="dot"></span> Web Design &amp; Sistemas
            </span>
            <h1>
              Transformamos ideias em marcas e{" "}
              <span className="accent">sistemas únicos</span>
            </h1>
            <p className="lead">
              Criamos <strong>sites e sistemas sob medida</strong> para
              clínicas, academias, barbearias e negócios locais — e você vê tudo
              funcionando, com a cara do seu negócio,{" "}
              <strong>antes de decidir qualquer coisa</strong>.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Unique%20e%20quero%20pedir%20uma%20demonstra%C3%A7%C3%A3o%20gratuita."
                target="_blank"
                rel="noopener"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.38-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z" />
                </svg>
                Pedir demonstração gratuita
              </a>
              <a className="btn btn-ghost" href="#portfolio">
                Ver o portfólio
              </a>
            </div>
            <p className="hero-note">
              <b>Demonstração gratuita e sem compromisso</b> · Atendimento em
              todo o Brasil
            </p>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="panel">
              <div className="panel-head">
                <span className="avatar">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="3" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </span>
                <div>
                  <h3>Agenda do dia</h3>
                  <p>Agendamentos pelo site</p>
                </div>
              </div>
              <div className="panel-rows">
                <div className="panel-row">
                  <span className="time">09:00</span>
                  <span>
                    <span className="who">Corte + barba</span>
                    <span className="what">Cliente agendou pelo celular</span>
                  </span>
                </div>
                <div className="panel-row">
                  <span className="time">10:30</span>
                  <span>
                    <span className="who">Ficha de exames</span>
                    <span className="what">Pré-implante · A4</span>
                  </span>
                </div>
                <div className="panel-row">
                  <span className="time">11:15</span>
                  <span>
                    <span className="who">Acesso à academia</span>
                    <span className="what">Aluno em dia · liberado</span>
                  </span>
                </div>
                <div className="panel-row">
                  <span className="time">13:00</span>
                  <span>
                    <span className="who">Novo pedido</span>
                    <span className="what">Loja online · pago</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="float-card float-2">
              <span className="ic">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>
                <b>Demonstração pronta</b>
                <span>com a identidade do seu negócio</span>
              </span>
            </div>
            <div className="phone">
              <div className="phone-screen">
                <div className="notch"></div>
                <p className="shop">
                  Dom Corte <span>Barbearia</span>
                </p>
                <p className="sub">Agende seu horário em segundos</p>
                <h4>Escolha o serviço</h4>
                <div className="chips">
                  <span className="chip sel">Corte</span>
                  <span className="chip">Barba</span>
                  <span className="chip">Corte + barba</span>
                </div>
                <h4>Horários de hoje</h4>
                <div className="chips">
                  <span className="chip off">09:00</span>
                  <span className="chip">10:00</span>
                  <span className="chip sel">11:30</span>
                  <span className="chip">14:00</span>
                  <span className="chip">15:30</span>
                  <span className="chip off">17:00</span>
                </div>
                <div className="phone-cta">Confirmar agendamento</div>
              </div>
            </div>
            <div className="float-card float-1">
              <span className="ic">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
              </span>
              <span>
                <b>Horário reservado</b>
                <span>sem precisar ligar</span>
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="trust">
        <div className="wrap trust-in">
          <div className="trust-item">
            <span className="ic">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </span>
            <div>
              <b>Atendimento em todo o Brasil</b>
              <p>
                Tudo online, do primeiro contato à entrega — você acompanha de
                onde estiver.
              </p>
            </div>
          </div>
          <div className="trust-item">
            <span className="ic">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <div>
              <b>Você vê antes de decidir</b>
              <p>
                Montamos uma demonstração com a cara do seu negócio para você
                testar funcionando.
              </p>
            </div>
          </div>
          <div className="trust-item">
            <span className="ic">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </span>
            <div>
              <b>Conversa direta, sem robô</b>
              <p>
                Você fala com quem desenvolve o sistema, pelo WhatsApp, sem
                intermediários.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
