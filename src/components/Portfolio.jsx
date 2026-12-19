import { useState } from "react";
export default function Portfolio() {
  const [filtro, setFiltro] = useState("todos");
  const mostrar = (segmento) => filtro === "todos" || filtro === segmento;
  const [barbeiro, setBarbeiro] = useState("Rafael");
  const [horario, setHorario] = useState("11:00");
  const [resultadoDomCorte, setResultadoDomCorte] = useState("");
  const confirmarDomCorte = () =>
    setResultadoDomCorte(
      `✓ Horário reservado: ${horario} com ${barbeiro}. Sem precisar ligar.`,
    );
  const [exames, setExames] = useState([
    "Hemograma",
    "Glicemia",
    "Coagulograma",
    "Tomografia",
  ]);
  const [resultadoFicha, setResultadoFicha] = useState(
    "Marque os exames e gere a ficha",
  );
  const alternarExame = (nome) => {
    setExames(
      exames.includes(nome)
        ? exames.filter((e) => e !== nome)
        : [...exames, nome],
    );
    setResultadoFicha("Marque os exames e gere a ficha");
  };
  const gerarFicha = () =>
    setResultadoFicha(
      exames.length === 0
        ? "Selecione ao menos um exame"
        : `✓ Ficha gerada com ${exames.length} ${exames.length === 1 ? "exame" : "exames"} · pronta para imprimir`,
    );
  const [resultadoCatraca, setResultadoCatraca] = useState({
    tipo: "",
    texto: "Teste a catraca nos botões acima",
  });
  const [sacola, setSacola] = useState(0);
  const [resultadoLoja, setResultadoLoja] = useState(
    "Adicione um produto à sacola",
  );
  const adicionarNaSacola = (produto) => {
    setSacola(sacola + 1);
    setResultadoLoja(`✓ ${produto} na sacola. Pronto para finalizar o pedido.`);
  };
  const [consultaAgendada, setConsultaAgendada] = useState(false);
  return (
    <section className="section alt" id="portfolio">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Portfólio</p>
          <h2>Veja os sistemas que já construímos</h2>
          <p>
            Estes são projetos e demonstrações que mostram, na prática, o que
            cada sistema faz. A versão do seu negócio é montada do zero, com a
            sua identidade, seus serviços e a sua rotina.
          </p>
        </div>
        <div
          className="filters reveal"
          role="group"
          aria-label="Filtrar portfólio por segmento"
        >
          <button
            className={filtro === "todos" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFiltro("todos")}
          >
            Todos
          </button>
          <button
            className={
              filtro === "barbearias" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFiltro("barbearias")}
          >
            Barbearias
          </button>
          <button
            className={
              filtro === "clinicas" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFiltro("clinicas")}
          >
            Clínicas
          </button>
          <button
            className={
              filtro === "academias" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFiltro("academias")}
          >
            Academias
          </button>
          <button
            className={filtro === "lojas" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFiltro("lojas")}
          >
            Lojas e sites
          </button>
        </div>
        <div className="cases" id="cases">
          <article
            className={
              mostrar("barbearias")
                ? "case featured reveal"
                : "case featured reveal hidden"
            }
          >
            <div className="case-visual">
              <span className="try-hint">Toque para testar</span>
              <div className="mock-phone">
                <div className="phone-screen">
                  <div className="notch"></div>
                  <p className="shop">
                    Dom Corte <span>Barbearia</span>
                  </p>
                  <p className="sub">Serviços, barbeiros e agendamento</p>
                  <h4>Escolha o barbeiro</h4>
                  <div className="chips">
                    <button
                      type="button"
                      className={barbeiro === "Rafael" ? "chip sel" : "chip"}
                      onClick={() => {
                        setBarbeiro("Rafael");
                        setResultadoDomCorte("");
                      }}
                    >
                      Rafael
                    </button>
                    <button
                      type="button"
                      className={barbeiro === "Diego" ? "chip sel" : "chip"}
                      onClick={() => {
                        setBarbeiro("Diego");
                        setResultadoDomCorte("");
                      }}
                    >
                      Diego
                    </button>
                    <button
                      type="button"
                      className={
                        barbeiro === "Qualquer um" ? "chip sel" : "chip"
                      }
                      onClick={() => {
                        setBarbeiro("Qualquer um");
                        setResultadoDomCorte("");
                      }}
                    >
                      Qualquer um
                    </button>
                  </div>
                  <h4>Horários livres</h4>
                  <div className="chips">
                    <button
                      type="button"
                      className={horario === "09:30" ? "chip sel" : "chip"}
                      onClick={() => {
                        setHorario("09:30");
                        setResultadoDomCorte("");
                      }}
                    >
                      09:30
                    </button>
                    <button
                      type="button"
                      className={horario === "11:00" ? "chip sel" : "chip"}
                      onClick={() => {
                        setHorario("11:00");
                        setResultadoDomCorte("");
                      }}
                    >
                      11:00
                    </button>
                    <button type="button" className="chip off" disabled>
                      13:30
                    </button>
                    <button
                      type="button"
                      className={horario === "15:00" ? "chip sel" : "chip"}
                      onClick={() => {
                        setHorario("15:00");
                        setResultadoDomCorte("");
                      }}
                    >
                      15:00
                    </button>
                    <button
                      type="button"
                      className={horario === "16:30" ? "chip sel" : "chip"}
                      onClick={() => {
                        setHorario("16:30");
                        setResultadoDomCorte("");
                      }}
                    >
                      16:30
                    </button>
                  </div>
                  <button
                    type="button"
                    className="phone-cta"
                    onClick={confirmarDomCorte}
                  >
                    Agendar agora
                  </button>
                  <p className="phone-result" aria-live="polite">
                    {resultadoDomCorte}
                  </p>
                </div>
              </div>
            </div>
            <div className="case-body">
              <span className="case-tag">Demonstração · Barbearias</span>
              <h3>Dom Corte Barbearia</h3>
              <p className="desc">
                Site completo de barbearia com agendamento funcionando: o
                cliente escolhe serviço, barbeiro, dia e horário em quatro
                etapas, e o horário reservado sai da agenda na hora. Experimente
                na tela ao lado — é assim que o cliente da barbearia agenda.
              </p>
              <ul>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Agendamento em 4 etapas, com bloqueio de horário ocupado
                </li>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Área “Meus agendamentos” para o cliente ver e cancelar
                </li>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Serviços, equipe, galeria e depoimentos da casa
                </li>
              </ul>
              <a
                className="case-link"
                href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vi%20a%20demonstra%C3%A7%C3%A3o%20da%20Dom%20Corte%20Barbearia%20no%20site%20da%20Unique%20e%20quero%20um%20site%20com%20agendamento%20para%20a%20minha%20barbearia."
                target="_blank"
                rel="noopener"
              >
                Quero um site assim para minha barbearia
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
          <article
            className={
              mostrar("clinicas") ? "case reveal" : "case reveal hidden"
            }
          >
            <div className="case-visual">
              <span className="try-hint">Toque para testar</span>
              <div className="mock-doc">
                <div className="doc-head">
                  <span className="cross">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                  <span>
                    <b>Solicitação de exames</b>
                    <span>Nome e identidade da sua clínica</span>
                  </span>
                </div>
                <h5>Exames pré-implante</h5>
                <div className="checks" id="fichaChecks">
                  <button
                    type="button"
                    className="check-item"
                    aria-pressed={exames.includes("Hemograma")}
                    onClick={() => alternarExame("Hemograma")}
                  >
                    <span
                      className={
                        exames.includes("Hemograma") ? "box on" : "box"
                      }
                    >
                      {exames.includes("Hemograma") ? "✓" : ""}
                    </span>
                    Hemograma
                  </button>
                  <button
                    type="button"
                    className="check-item"
                    aria-pressed={exames.includes("Glicemia")}
                    onClick={() => alternarExame("Glicemia")}
                  >
                    <span
                      className={exames.includes("Glicemia") ? "box on" : "box"}
                    >
                      {exames.includes("Glicemia") ? "✓" : ""}
                    </span>
                    Glicemia
                  </button>
                  <button
                    type="button"
                    className="check-item"
                    aria-pressed={exames.includes("Coagulograma")}
                    onClick={() => alternarExame("Coagulograma")}
                  >
                    <span
                      className={
                        exames.includes("Coagulograma") ? "box on" : "box"
                      }
                    >
                      {exames.includes("Coagulograma") ? "✓" : ""}
                    </span>
                    Coagulograma
                  </button>
                  <button
                    type="button"
                    className="check-item"
                    aria-pressed={exames.includes("Vitamina D")}
                    onClick={() => alternarExame("Vitamina D")}
                  >
                    <span
                      className={
                        exames.includes("Vitamina D") ? "box on" : "box"
                      }
                    >
                      {exames.includes("Vitamina D") ? "✓" : ""}
                    </span>
                    Vitamina D
                  </button>
                  <button
                    type="button"
                    className="check-item"
                    aria-pressed={exames.includes("Tomografia")}
                    onClick={() => alternarExame("Tomografia")}
                  >
                    <span
                      className={
                        exames.includes("Tomografia") ? "box on" : "box"
                      }
                    >
                      {exames.includes("Tomografia") ? "✓" : ""}
                    </span>
                    Tomografia
                  </button>
                  <button
                    type="button"
                    className="check-item"
                    aria-pressed={exames.includes("ECG")}
                    onClick={() => alternarExame("ECG")}
                  >
                    <span className={exames.includes("ECG") ? "box on" : "box"}>
                      {exames.includes("ECG") ? "✓" : ""}
                    </span>
                    ECG
                  </button>
                </div>
                <div className="doc-actions">
                  <span className="count">
                    {exames.length}{" "}
                    {exames.length === 1
                      ? "exame selecionado"
                      : "exames selecionados"}
                  </span>
                  <button
                    type="button"
                    className="doc-btn"
                    onClick={gerarFicha}
                  >
                    Gerar ficha
                  </button>
                </div>
                <div className="doc-foot">
                  <span className="stamp">{resultadoFicha}</span>
                  <span className="line"></span>
                </div>
              </div>
            </div>
            <div className="case-body">
              <span className="case-tag">Demonstração · Clínicas</span>
              <h3>Sistema de ficha de exames</h3>
              <p className="desc">
                A recepção seleciona os exames numa tela simples e o sistema
                gera a ficha completa, padronizada e pronta para imprimir — em
                segundos, sem preencher nada à mão.
              </p>
              <ul>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Catálogo montado com os exames da sua clínica
                </li>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Ficha A4 com a identidade visual da clínica
                </li>
              </ul>
              <a
                className="case-link"
                href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vi%20a%20demonstra%C3%A7%C3%A3o%20do%20sistema%20de%20ficha%20de%20exames%20no%20site%20da%20Unique%20e%20quero%20ver%20como%20ficaria%20na%20minha%20cl%C3%ADnica."
                target="_blank"
                rel="noopener"
              >
                Quero ver na minha clínica
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
          <article
            className={
              mostrar("academias") ? "case reveal" : "case reveal hidden"
            }
          >
            <div className="case-visual">
              <span className="try-hint">Toque para testar</span>
              <div className="mock-panel">
                <div className="mp-head">
                  <b>Controle de acesso</b>
                  <span>HOJE</span>
                </div>
                <div className="gate-row">
                  <span className="gate-ic ok">
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>
                    <span className="who">Aluno em dia</span>
                    <span className="plan">
                      Plano mensal · vence em 12 dias
                    </span>
                  </span>
                  <span className="badge badge-ok">Liberado</span>
                </div>
                <div className="gate-row">
                  <span className="gate-ic no">
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <span>
                    <span className="who">Mensalidade vencida</span>
                    <span className="plan">
                      Venceu há 5 dias · renovar no balcão
                    </span>
                  </span>
                  <span className="badge badge-no">Bloqueado</span>
                </div>
                <div className="gate-row">
                  <span className="gate-ic ok">
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>
                    <span className="who">Aluno em dia</span>
                    <span className="plan">
                      Plano trimestral · vence em 40 dias
                    </span>
                  </span>
                  <span className="badge badge-ok">Liberado</span>
                </div>
                <div className="gate-test">
                  <button
                    type="button"
                    onClick={() =>
                      setResultadoCatraca({
                        tipo: "ok",
                        texto: "✓ Catraca liberada — bom treino!",
                      })
                    }
                  >
                    Aluno em dia tenta entrar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setResultadoCatraca({
                        tipo: "no",
                        texto:
                          "✕ Acesso bloqueado — mensalidade vencida. Renove na recepção.",
                      })
                    }
                  >
                    Mensalidade vencida
                  </button>
                </div>
                <p
                  className={`gate-result ${resultadoCatraca.tipo}`}
                  aria-live="polite"
                >
                  {resultadoCatraca.texto}
                </p>
              </div>
            </div>
            <div className="case-body">
              <span className="case-tag">Demonstração · Academias</span>
              <h3>Sistema de catraca</h3>
              <p className="desc">
                Controle de acesso que cruza a entrada do aluno com a situação
                da mensalidade: quem está em dia passa, quem está vencido é
                bloqueado e orientado a renovar.
              </p>
              <ul>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Liberação e bloqueio automáticos na catraca
                </li>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Histórico de frequência para acompanhar a retenção
                </li>
              </ul>
              <a
                className="case-link"
                href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vi%20a%20demonstra%C3%A7%C3%A3o%20do%20sistema%20de%20catraca%20no%20site%20da%20Unique%20e%20quero%20ver%20como%20funcionaria%20na%20minha%20academia."
                target="_blank"
                rel="noopener"
              >
                Quero ver na minha academia
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
          <article
            className={mostrar("lojas") ? "case reveal" : "case reveal hidden"}
          >
            <div className="case-visual">
              <span className="try-hint">Toque para testar</span>
              <div className="mock-shop">
                <div className="shop-head">
                  <b>
                    BLACK <span>STORE</span>
                  </b>
                  <span className="cart">
                    Sacola · {sacola} {sacola === 1 ? "item" : "itens"}
                  </span>
                </div>
                <div className="products">
                  <div className="product">
                    <div className="thumb" style={{ background: "#2b2135" }}>
                      <svg
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                      </svg>
                    </div>
                    <p>Camiseta premium</p>
                    <button
                      className="add-btn"
                      onClick={() => adicionarNaSacola("Camiseta premium")}
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="product">
                    <div className="thumb" style={{ background: "#33241f" }}>
                      <svg
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </div>
                    <p>Bolsa de couro</p>
                    <button
                      className="add-btn"
                      onClick={() => adicionarNaSacola("Bolsa de couro")}
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="product">
                    <div className="thumb" style={{ background: "#1f2a33" }}>
                      <svg
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 3" />
                      </svg>
                    </div>
                    <p>Relógio clássico</p>
                    <button
                      className="add-btn"
                      onClick={() => adicionarNaSacola("Relógio clássico")}
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
                <p className="shop-result" aria-live="polite">
                  {resultadoLoja}
                </p>
              </div>
            </div>
            <div className="case-body">
              <span className="case-tag">
                Projeto demonstrativo · Loja virtual
              </span>
              <h3>Black Store</h3>
              <p className="desc">
                E-commerce completo, do catálogo ao fechamento do pedido, com
                área administrativa para cadastrar produtos e acompanhar as
                vendas.
              </p>
              <ul>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Vitrine de produtos com sacola de compras
                </li>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Dados salvos em nuvem, acessíveis de qualquer lugar
                </li>
              </ul>
              <a
                className="case-link"
                href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vi%20a%20Black%20Store%20no%20portf%C3%B3lio%20da%20Unique%20e%20quero%20uma%20loja%20virtual%20para%20o%20meu%20neg%C3%B3cio."
                target="_blank"
                rel="noopener"
              >
                Quero uma loja assim
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
          <article
            className={
              mostrar("clinicas") ? "case reveal" : "case reveal hidden"
            }
          >
            <div className="case-visual">
              <span className="try-hint">Toque para testar</span>
              <div className="mock-agenda">
                <div className="mp-head">
                  <b>Agenda da clínica</b>
                  <span>Hoje</span>
                </div>
                <div className="slot">
                  <span className="h">08:00</span>
                  <span className="ev">
                    <b>Consulta de rotina</b>
                    <span>Paciente confirmado</span>
                  </span>
                </div>
                <div className="slot">
                  <span className="h">09:30</span>
                  <span className="ev">
                    <b>Retorno</b>
                    <span>Aguardando confirmação</span>
                  </span>
                </div>
                <div className="slot">
                  <span className="h">11:00</span>
                  <button
                    type="button"
                    className={
                      consultaAgendada ? "slot-btn booked" : "slot-btn"
                    }
                    onClick={() => setConsultaAgendada(!consultaAgendada)}
                  >
                    {consultaAgendada
                      ? "✓ Consulta agendada às 11:00"
                      : "Horário livre — tocar para agendar"}
                  </button>
                </div>
              </div>
            </div>
            <div className="case-body">
              <span className="case-tag">Projeto demonstrativo · Clínicas</span>
              <h3>Sistema Vitallis</h3>
              <p className="desc">
                Sistema de gestão pensado para a rotina de uma clínica:
                organização de pacientes, agenda e atendimentos num só lugar,
                substituindo planilhas e cadernos.
              </p>
              <ul>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Agenda e cadastro de pacientes organizados
                </li>
                <li>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Fluxos desenhados a partir da rotina de atendimento
                </li>
              </ul>
              <a
                className="case-link"
                href="https://wa.me/5585991287359?text=Ol%C3%A1!%20Vi%20o%20Sistema%20Vitallis%20no%20portf%C3%B3lio%20da%20Unique%20e%20quero%20organizar%20a%20gest%C3%A3o%20da%20minha%20cl%C3%ADnica."
                target="_blank"
                rel="noopener"
              >
                Quero organizar minha clínica
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
        </div>
        <div className="portfolio-note reveal">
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
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <p>
            <b>Como ler este portfólio:</b> são projetos e demonstrações com
            nomes fictícios — nenhum deles é apresentado como cliente. Nas telas
            marcadas “Toque para testar”, você experimenta o funcionamento aqui
            mesmo. Quando você pede a sua, montamos a versão personalizada com o
            nome, as cores, as fotos e os serviços do seu negócio — é essa
            versão que você aprova antes de decidir.
          </p>
        </div>
      </div>
    </section>
  );
}
