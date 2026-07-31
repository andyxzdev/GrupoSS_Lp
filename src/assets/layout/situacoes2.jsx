import React from "react";
import CarrosselCards2 from "../components/carrosselCards2.jsx";
import CtaButton from "../components/ctaButton.jsx";

const situacoes2 = () => {
  return (
    <section
      id="ajudar"
      className="py-16 mt-30 px-4 sm:px-6 lg:px-8 items-center justify-center flex flex-col"
    >
      <h1 className="text-5xl md:text-6xl font-bold text-center mb-8">
        Podemos ajudar em situações como:
      </h1>
      <CarrosselCards2 />
      <CtaButton Text="Converse com um advogado agora" />
    </section>
  );
};

export default situacoes2;
