import React from "react";

import Stars from "../star/stars.svg";

import ImagemPessoa1 from "../arts/test.png";

import { motion } from "framer-motion";

const pessoas = [
  {
    image: ImagemPessoa1,
    name: "Lorem ipsum",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley,",
  },
  {
    image: ImagemPessoa1,
    name: "Lorem ipsum",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley,",
  },
  {
    image: ImagemPessoa1,
    name: "Lorem ipsum",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley,",
  },
];

const feedbacks = () => {
  return (
    <section id="depoimentos" className="my-25">
      <div className="p-12 flex flex-col md:flex-row justify-between gap-30">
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
                <img
                  src={pessoas.image}
                  className="rounded-full h-auto w-20"
                ></img>
                <h3 className="text-4xl font-bold">{pessoas.name}</h3>
              </div>

              <p className="mt-6">{pessoas.text}</p>
              <div>
                <img src={Stars} className="mt-6"></img>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default feedbacks;
