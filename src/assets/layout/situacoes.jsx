import React from "react";
import CarrosselCards from "../components/carrosselCards.jsx";
import CtaButton from "../components/ctaButton";

import { motion } from "framer-motion";

const situacoes = () => {
  return (
    <section
      id="situacoess"
      className="py-36 md:py-46 px-4 sm:px-6 lg:px-8 items-center justify-center flex flex-col"
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-5xl md:text-5xl font-bold text-center mb-8"
      >
        Você está passando por alguma destas situações?
      </motion.h1>
      <CarrosselCards />
      <CtaButton Text="Falar com um advogado" />
    </section>
  );
};

export default situacoes;
