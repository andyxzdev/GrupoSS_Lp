import bannerDesktop from "../banners/banner.webp";
import bannerMobile from "../banners/banner2.webp";
import CtaButton from "../components/ctaButton.jsx";

import { TypeAnimation } from "react-type-animation";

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
          <h1 className="max-w-xl leading-tight text-4xl font-semibold sm:text-5xl lg:text-5xl">
            <TypeAnimation
              sequence={[
                "Seu empregador pode estar deixando de pagar direitos que são seus por lei.",
              ]}
              speed={50}
            />
          </h1>

          <p className="mt-5 max-w-xl text-white/82 sm:text-lg">
            Descubra se você tem valores a receber.
          </p>
          <CtaButton Text="quero ver meus direitos agora" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
