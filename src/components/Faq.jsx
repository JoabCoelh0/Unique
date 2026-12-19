import { useState } from "react";
export default function Faq() {
  const [aberta, setAberta] = useState(null);
  return (
    <section className="section" id="duvidas">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Dúvidas frequentes</p>
          <h2>Perguntas de quem está conhecendo a Unique</h2>
        </div>
        <div className="faq reveal">
          <details
            open={aberta === 0}
            onToggle={(e) => e.currentTarget.open && setAberta(0)}
          >
            <summary>
              A demonstração é gratuita mesmo?
              <span className="plus">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="answer">
              É. Você pede, a gente monta a demonstração com a identidade do seu
              negócio e envia um link para você testar funcionando no celular.
              Se não gostar ou não for o momento, você não paga nada e não fica
              devendo nada.
            </p>
          </details>
          <details
            open={aberta === 1}
            onToggle={(e) => e.currentTarget.open && setAberta(1)}
          >
            <summary>
              Quanto custa um sistema ou site?
              <span className="plus">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="answer">
              Depende do que o seu negócio precisa: uma landing page, um site
              com agendamento e um sistema de gestão são projetos diferentes.
              Por isso a proposta só vem depois da demonstração aprovada — você
              sabe exatamente o que está contratando antes de ver o valor, sem
              surpresa.
            </p>
          </details>
          <details
            open={aberta === 2}
            onToggle={(e) => e.currentTarget.open && setAberta(2)}
          >
            <summary>
              Vocês atendem a minha cidade?
              <span className="plus">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="answer">
              Atendemos em todo o Brasil. Todo o processo é online: conversa
              pelo WhatsApp, demonstração por link, ajustes acompanhados à
              distância e entrega com orientação para a sua equipe usar. Você
              não precisa instalar nada para testar.
            </p>
          </details>
          <details
            open={aberta === 3}
            onToggle={(e) => e.currentTarget.open && setAberta(3)}
          >
            <summary>
              Já tenho Instagram. Preciso de um site?
              <span className="plus">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="answer">
              O Instagram mostra seu trabalho; o site e o sistema fazem o
              trabalho andar. É no site que o cliente agenda sozinho fora do
              horário comercial, encontra seus serviços organizados e confia o
              suficiente para chamar. Um complementa o outro — o link do site
              vai direto na bio.
            </p>
          </details>
          <details
            open={aberta === 4}
            onToggle={(e) => e.currentTarget.open && setAberta(4)}
          >
            <summary>
              Meu negócio é pequeno. Faz sentido para mim?
              <span className="plus">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="answer">
              Faz, e é justamente para negócios enxutos que a automação mais
              pesa: cada ficha preenchida à mão e cada agendamento perdido por
              demora custa tempo de quem já faz tudo. A demonstração gratuita
              serve para você medir esse ganho na sua rotina antes de investir.
            </p>
          </details>
          <details
            open={aberta === 5}
            onToggle={(e) => e.currentTarget.open && setAberta(5)}
          >
            <summary>
              E depois da entrega, fico sozinho com o sistema?
              <span className="plus">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="answer">
              Não. A entrega inclui orientação de uso para você e sua equipe, e
              o suporte continua pelo mesmo WhatsApp da conversa inicial —
              direto com quem desenvolveu, sem fila de atendimento.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
