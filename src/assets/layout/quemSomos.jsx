import React from "react";
import ImgQuemSomos from "../arts/img2.webp";

// import CtaButton from "../components/ctaButton";

const quemSomos = () => {
  return (
    <section id="quem-somos">
      <div className="flex flex-col px-6 md:flex-row md:px-26 justify-between items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold">Quem somos</h1>
          <div className="md:w-[70%]">
            <p className="mt-5 text-xl md:text-lg">
              Com mais de 10 anos de atuação em Direito Trabalhista, o
              <span className="font-bold"> Dr. Carlos Eduardo</span> fundou o
              <span className="font-bold"> Grupo SS Consultoria Jurídica</span>
              com um propósito claro: oferecer um atendimento estratégico,
              próximo e focado em soluções jurídicas que realmente façam
              diferença na vida das pessoas e das empresas.
            </p>
            <p className="mt-5 text-xl md:text-lg">
              Ao longo dessa trajetória, o escritório já atuou em mais de 1.000
              processos trabalhistas em defesa dos trabalhadores, acumulando
              experiência prática e profundo conhecimento da legislação.
            </p>
            <p className="mt-5 text-xl md:text-lg">
              Mais do que conduzir processos, nossa equipe busca compreender
              cada caso de forma individual, oferecendo orientação clara,
              atendimento humanizado e estratégias jurídicas que tragam
              segurança em cada decisão.
            </p>
            <p className="mt-5 text-xl md:text-lg">
              Seja para prevenir conflitos ou defender direitos, trabalhamos com
              comprometimento, transparência e a experiência de quem atua
              diariamente no Direito do Trabalho.
            </p>
          </div>

          {/* <CtaButton /> */}
        </div>

        <div>
          <img
            src={ImgQuemSomos}
            alt="Equipe do Grupo SS Consultoria Jurídica"
            loading="lazy"
            decoding="async"
            className="w-4xl md:w-6xl mt-20"
          ></img>
        </div>
      </div>
    </section>
  );
};

export default quemSomos;
