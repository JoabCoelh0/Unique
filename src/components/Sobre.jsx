import logoUnique from "../assets/logo-unique.png";
export default function Sobre() {
  return (
    <section className="section alt" id="sobre">
      <div className="wrap about-grid">
        <div className="txt reveal">
          <p
            className="kicker"
            style={{
              fontWeight: "800",
              color: "var(--purple)",
              fontSize: "15px",
              marginBottom: "12px",
            }}
          >
            Sobre a Unique
          </p>
          <h2>Tecnologia com nome, rosto e responsabilidade</h2>
          <p>
            A Unique é a marca de <b>Joab Coelho</b>, desenvolvedor focado em
            criar sites e sistemas para negócios que vivem da rotina: clínicas
            que preenchem ficha o dia todo, academias que cobram mensalidade na
            recepção, barbearias que perdem horário por falta de resposta no
            direct.
          </p>
          <p>
            Aqui não tem pacote fechado nem modelo repetido. Cada projeto é
            desenhado a partir da operação de quem vai usar — e você fala direto
            com quem desenvolve, do primeiro contato ao suporte depois da
            entrega.
          </p>
          <p>
            Atendemos <b>em todo o Brasil</b>, de forma online, com a mesma
            proximidade de quem está na mesma cidade.
          </p>
        </div>
        <div className="about-card reveal">
          <img src={logoUnique} alt="Unique" width="124" height="46" />
          <p className="slogan">
            Transformamos ideias em marcas e sistemas únicos.
          </p>
          <ul className="about-list">
            <li>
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
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Web design e sistemas sob medida, sem modelo genérico
            </li>
            <li>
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
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Demonstração personalizada antes de qualquer decisão
            </li>
            <li>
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
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Atendimento direto com o desenvolvedor, pelo WhatsApp
            </li>
            <li>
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
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Atendimento em todo o Brasil, 100% online
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
