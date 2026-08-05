import React from "react";

import Stars from "../star/stars.svg";

// import ImagemPessoa1 from "../arts/test.png";

import { motion } from "framer-motion";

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
];

const feedbacks = () => {
  return (
    <section id="depoimentos" className="my-25 px-5">
      <h1 className="text-center text-5xl md:text-6xl font-bold">
        A confiança dos nossos clientes é o nosso maior patrimônio
      </h1>
      <p className="text-center text-black text-2xl md:text-xl xl:text-2xl mt-13">
        Atendimento humanizado, transparência
        <br />e resultados que geram recomendações espontâneas.
      </p>
      <div className="p-12 flex flex-col md:flex-row justify-between gap-30 mt-13">
        {pessoas.map((pessoas, index) => (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.4 }}
            key={index}
            className="flex flex-col md:flex-row items-center"
          >
            <div className="w-80">
              <div className="flex items-center gap-6">
                <div className="w-15 h-15 rounded-full bg-[#1A1F42] text-white flex items-center justify-center text-3xl font-bold">
                  {pessoas.name.charAt(0).toUpperCase()}
                </div>
                <h3 className="text-4xl font-bold">{pessoas.name}</h3>
              </div>

              <p className="mt-6">{pessoas.text}</p>
              <div>
                <img src={Stars} className="mt-6 w-30 h-auto"></img>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default feedbacks;
