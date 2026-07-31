import React from "react";

import LogoFooter from "../logo/GRUPO SS 2.png";
import IG from "../logo/insta.svg";
import FB from "../logo/fb.svg";

const footer = () => {
  return (
    <footer className="bg-[#1A1F42]">
      <div className="container mx-auto flex flex-col items-center gap-6 py-20 ">
        <img src={LogoFooter} alt="Logo Grupo SS" className="w-90" />

        <div className="flex gap-4">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <img src={IG} alt="Instagram" className="w-8 h-8" />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <img src={FB} alt="Facebook" className="w-8 h-8" />
          </a>
        </div>
      </div>
      <div className="bg-[#222851] text-center py-3">
        <p className="text-white">
          Todos os direitos reservados. Políticas de privacidade
        </p>
      </div>
    </footer>
  );
};

export default footer;
