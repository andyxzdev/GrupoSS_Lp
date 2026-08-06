import React, { useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

import Stars from "../star/stars.svg";

const pessoas = [
  {
    name: "lago Oliveira",
    text: "Adv excelente acompanhou o processo do início ao fim, sempre respondendo de forma prestativa, super recomendo.🚀🚀🚀 ...",
  },
  {
    name: "Daniele Faveri",
    text: "Excelente! Profissionais competentes e com muito comprometimento. Tivemos uma ação muito bem sucedida no meu caso.",
  },
  {
    name: "joyce karolina",
    text: "Gente, não dá pra não deixar um feedback top pra essa equipe de advocacia! 🤝 Resolveram meu caso com maestria, super atenciosos e profissionais.",
  },
  {
    name: "Roger suzuki",
    text: "O melhor que conheço, falando do Dr Carlos Eduardo, um profissional extremamente dedicado que realmente trabalha na causa, não tem preguiça, muito pelo contrário se dedica ao máximo e entrega ótimos resultados, indico demais ! Ótimo escritório!",
  },
  {
    name: "Daniele Faveri",
    text: "Excelente! Profissionais competentes e com muito comprometimento. Tivemos uma ação muito bem sucedida no meu caso.",
  },
  {
    name: "Deco Seixas",
    text: "Meu advogado. Ambiente muito profissional, muito sincero com as palavras e coerência. Indico o profissionalismo e empenho de toda equipe.",
  },
  {
    name: "Vinicius marcos Oliveira",
    text: "Excelente trabalho , do início ao fim , resultado positivo!",
  },
  {
    name: "Ana Paula Makhoul",
    text: "Simplesmente a melhor empresa, tentei por anos registrar minha marca, somente eles conseguiram, tenho só gratidão.",
  },
  {
    name: "Cleonice Souza",
    text: "Amei o atendimento,Sr Carillo muito simpático e me explicou tudo direitinho!",
  },
  {
    name: "Fagner Almeida",
    text: "Agilidade , qualidade , ótimo valor e atendimento,",
  },
];

const Feedbacks = () => {
  const controls = useAnimation();
  const firstGroupRef = useRef(null);

  useEffect(() => {
    if (!firstGroupRef.current) return;

    const groupWidth = firstGroupRef.current.offsetWidth;

    const SPEED = 30;
    const duration = groupWidth / SPEED;

    controls.start({
      x: [0, -groupWidth],
      transition: {
        x: {
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      },
    });
  }, [controls]);

  const renderFeedbacks = (prefix) =>
    pessoas.map((pessoa, index) => (
      <motion.div
        key={`${prefix}-${index}`}
        className="flex flex-col md:flex-row items-center shrink-0"
      >
        <div className="w-80">
          <div className="flex items-center gap-6">
            <div className="w-15 h-15 shrink-0 rounded-full bg-[#1A1F42] text-white flex items-center justify-center text-3xl font-bold">
              {pessoa.name.charAt(0).toUpperCase()}
            </div>

            <h3 className="text-4xl font-bold">{pessoa.name}</h3>
          </div>

          <p className="mt-6">{pessoa.text}</p>

          <div>
            <img src={Stars} alt="5 estrelas" className="mt-6 w-30 h-auto" />
          </div>
        </div>
      </motion.div>
    ));

  return (
    <section id="depoimentos" className="relative my-25 overflow-hidden">
      {/* Gradientes */}
      <div className="absolute left-0 top-0 h-full w-10 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />

      <div className="absolute right-0 top-0 h-full w-10 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center text-5xl md:text-6xl font-bold"
      >
        A confiança dos nossos clientes é o nosso maior patrimônio
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        className="text-center text-black text-2xl md:text-xl xl:text-2xl mt-10"
      >
        Atendimento humanizado, transparência
        <br />e resultados que geram recomendações espontâneas.
      </motion.p>

      {/* Janela do carrossel */}
      <div className="mt-20 overflow-hidden">
        <motion.div animate={controls} className="flex w-max">
          {/* Primeira sequência */}
          <div ref={firstGroupRef} className="flex gap-30 pr-30">
            {renderFeedbacks("first")}
          </div>

          {/* Cópia para criar o loop infinito */}
          <div className="flex gap-30 pr-30">{renderFeedbacks("second")}</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Feedbacks;
