import WhatsappIcon from "../logo/wpp.svg";

export default function WhatsAppButton() {
  const phoneNumber = "5524993215864";

  // aqui fica a msg personalizada que vai aparecer no chat do whatsapp, pode ser alterada conforme necessidade
  const message =
    "Olá, vim pelo site e gostaria de falar com um advogado e entender melhor meu caso.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8">
      <div className="group relative">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Tire sua dúvida"
          className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_16px_rgba(0,0,0,0.3)] md:h-[70px] md:w-[70px]"
        >
          <img
            src={WhatsappIcon}
            alt="WhatsApp"
            className="h-8 w-8 md:h-10 md:w-10"
          />
        </a>

        <div className="pointer-events-none absolute right-[85px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-2 text-sm text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
          Tire sua dúvida
        </div>
      </div>
    </div>

    // aqui é o texto que aparece quando passa o mouse em cima do botao, pode ser alterado conforme necessidade
  );
}
