import bannerDesktop from "../banners/banner.jpg";
import bannerMobile from "../banners/banner2.jpg";
import CtaButton from "../components/ctaButton.jsx";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="situacoes" className="relative overflow-hidden text-white">
      <picture className="absolute inset-0">
        <source media="(max-width: 767px)" srcSet={bannerMobile} />
        <img
          src={bannerDesktop}
          alt=""
          className="h-full w-full object-cover"
        />
      </picture>

      <div className="absolute inset-0" />

      <div className="relative mx-auto flex min-h-[60vh] md:min-h-[90vh] max-w-7xl items-center text-center md:text-left px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mt-55 md:mt-0">
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-xl text-4xl font-semibold sm:text-5xl lg:text-6xl"
          >
            Seu empregador pode estar deixando de pagar direitos que são seus
            por lei.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 max-w-xl text-white/82 sm:text-lg"
          >
            Descubra se você tem valores a receber.
          </motion.p>
          <CtaButton Text="quero ver meus direitos agora" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
