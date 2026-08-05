import React from "react";

import WppIcon from "../logo/wpp.svg";

const CtaButton = ({ Text = "" }) => {
  const mensagem =
    "Olá, estive pelo site e gostaria de falar com um especialista.";
  const numero = "551199975-9203";

  const linkWhatsApp = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  return (
    <a
      href={linkWhatsApp}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#22A900] hover:bg-[#1e8c00] text-white font-semibold py-2 px-4 rounded-full mt-10 cursor-pointer inline-flex items-center"
    >
      <img src={WppIcon} alt="WhatsApp Icon" className="w-7 h-7 mr-2" />

      {Text}
    </a>
  );
};

export default CtaButton;
