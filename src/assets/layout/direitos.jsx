import React from "react";
import CtaButton from "../components/ctaButton";

import ImgDireitos from "../arts/img1.webp";

import { motion } from "framer-motion";

const direitos = () => {
  return (
    <section id="explicacoes">
      <div className="flex flex-col px-6 md:flex-row md:px-26 gap-18 justify-between items-center">
        <div>
          <img
            src={ImgDireitos}
            alt="Imagem direitos"
            width={400} //Informam a proporção da imagem ao navegador.
            height={500}
            loading="lazy" //Reduz o tempo de carregamento inicial
            decoding="async" // Permite que o navegador decodifique a imagem em segundo plano.
            className="md:w-md"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="md:w-[50%]"
        >
          <h1 className="text-[2.1rem] md:text-5xl font-bold leading-tight">
            Nem todo trabalhador sabe quando seus direitos estão sendo
            desrespeitados
          </h1>
          <p className="mt-5 text-xl md:text-lg">
            Muitos trabalhadores deixam de buscar orientação porque acreditam
            que "não têm direito" ou porque têm receio de entrar com uma ação.
          </p>
          <p className="mt-5 text-xl md:text-lg">
            Uma simples análise jurídica pode mostrar se houve descumprimento da
            legislação trabalhista.
          </p>
          <CtaButton Text="Solicitar atendimento jurídico" />
        </motion.div>
      </div>
    </section>
  );
};

export default direitos;
