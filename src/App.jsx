import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Servicos from "./components/Servicos.jsx";
import Portfolio from "./components/Portfolio.jsx";
import ComoFunciona from "./components/ComoFunciona.jsx";
import Sobre from "./components/Sobre.jsx";
import Faq from "./components/Faq.jsx";
import CtaFinal from "./components/CtaFinal.jsx";
import Footer from "./components/Footer.jsx";
import BotaoFlutuante from "./components/BotaoFlutuante.jsx";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Portfolio />
        <ComoFunciona />
        <Sobre />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <BotaoFlutuante />
    </>
  );
}
