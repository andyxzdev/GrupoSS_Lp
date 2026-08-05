import React from "react";

import { motion } from "framer-motion";

const textos = [
  {
    title: "I",
    text: "Você entra em contato",
  },
  {
    title: "II",
    text: "Nossa equipe entende sua situação",
  },
  {
    title: "III",
    text: "Analisamos a documentação",
  },
  {
    title: "IV",
    text: "Explicamos quais são seus direitos",
  },
  {
    title: "V",
    text: "Se houver possibilidade jurídica, damos início ao processo",
  },
];

const ComoFunciona = () => {
  return (
    <section id="como-funciona" className="py-36 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-center mb-12"
        >
          Como funciona:
        </motion.h1>

        <div className="flex flex-col md:flex-row gap-6">
          {textos.map((item, index) => (
            <div key={index} className="flex-1 p-8 text-center">
              <h3 className="mb-6 flex items-center justify-center text-[#CA9F0C] text-6xl font-bold">
                {item.title}
              </h3>

              <p className="text-lg">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComoFunciona;
