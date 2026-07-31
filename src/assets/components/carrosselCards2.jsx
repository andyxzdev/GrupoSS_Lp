import React from "react";
import { useRef, useEffect, lazy } from "react";
import {
  Landmark,
  Clock3,
  ShieldAlert,
  TriangleAlert,
  FileText,
  Cross,
  IdCard,
  Handshake,
  BriefcaseBusiness,
  Baby,
  Ban,
  Building2,
  Truck,
  PiggyBank,
} from "lucide-react";
import { motion, useAnimation } from "framer-motion";

const cards = [
  {
    icon: Landmark,
    text: "FGTS",
  },
  {
    icon: Clock3,
    text: "Horas extras",
  },
  {
    icon: ShieldAlert,
    text: "Insalubridade",
  },
  {
    icon: TriangleAlert,
    text: "Periculosidade",
  },
  {
    icon: FileText,
    text: "Rescisão indireta",
  },
  {
    icon: Cross,
    text: "Acidente de trabalho",
  },
  {
    icon: IdCard,
    text: "Trabalho sem registro",
  },
  {
    icon: Handshake,
    text: "Reconhecimento de vínculo",
  },
  {
    icon: BriefcaseBusiness,
    text: "PJ",
  },
  {
    icon: Baby,
    text: "Gestantes",
  },
  {
    icon: ShieldAlert,
    text: "Assédio",
  },
  {
    icon: Ban,
    text: "Demissão por justa causa",
  },
  {
    icon: Building2,
    text: "Servidor público",
  },
  {
    icon: Truck,
    text: "Motoristas",
  },
  {
    icon: PiggyBank,
    text: "Aposentadoria",
  },
];

const carrosselCards2 = () => {
  const controls = useAnimation();
  const trackRef = useRef(null);

  useEffect(() => {
    if (!trackRef.current) return;

    const trackWidth = trackRef.current.scrollWidth / 2;
    const SPEED = 50; // pixels per second
    const duration = trackWidth / SPEED;

    controls.start({
      x: [0, -trackWidth],
      transition: {
        x: { repeat: Infinity, repeatType: "loop", ease: "linear", duration },
      },
    });
  }, [controls]);

  return (
    <div className="object-contain relative overflow-hidden justify-center items-center flex w-full h-72">
      <div className="absolute left-0 top-0 h-full w-10 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />

      <div className="absolute right-0 top-0 h-full w-10 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
      <motion.div
        ref={trackRef}
        animate={controls}
        className="flex gap-6 md:gap-10 xl:gap-16 text-center"
      >
        {[...cards, ...cards, ...cards].map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center flex-shrink-0 w-50 md:w-72 rounded-2xl bg-[#23295C] p-6 text-center"
            >
              <Icon className="w-10 h-10 text-[#FFCE41]" />
              <p className="mt-4 text-lg font-medium text-white">{card.text}</p>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default carrosselCards2;
