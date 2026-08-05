import "./index.css";

import Header from "./assets/layout/Header.jsx";
import Hero from "./assets/layout/hero.jsx";
import Situacoes from "./assets/layout/situacoes.jsx";
import Situacoes2 from "./assets/layout/situacoes2.jsx";
import Direitos from "./assets/layout/direitos.jsx";
import ComoFunciona from "./assets/layout/comoFunciona.jsx";
import QuemSomos from "./assets/layout/quemSomos.jsx";
import Feedbacks from "./assets/layout/feedbacks.jsx";
import Footer from "./assets/layout/footer.jsx";
import WhatsAppButton from "./assets/components/whatsappButton.jsx";

const App = () => {
  return (
    <main>
      <Header />
      <Hero />
      <Situacoes />
      <Direitos />
      <ComoFunciona />
      <QuemSomos />
      <Situacoes2 />
      <Feedbacks />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default App;
