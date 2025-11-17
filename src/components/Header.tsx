import Image from "next/image";
import { useState, useEffect } from "react";

interface HeaderProps {
  onSubscribeClick: () => void;
}

const HorizontalLine = () => {
  return <div className="w-full max-w-6xl h-px bg-gray-400 mx-auto my-8"></div>;
};

export default function Header({ onSubscribeClick }: HeaderProps) {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("hero-section");
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        setIsSticky(rect.top < -100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Header Fixo */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isSticky
            ? "translate-y-0 bg-black/95 backdrop-blur-md"
            : "-translate-y-full"
        }`}
      >
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/images/teste.png"
                alt="teste"
                width={120}
                height={30}
                className="mr-4"
              />
              <span className="text-white text-lg font-semibold">
                Introdução ao Marketing Digital
              </span>
            </div>

            {/* Botão Inscreva-se */}
            <button
              onClick={onSubscribeClick}
              className="px-6 py-3 text-sm text-black bg-[hsl(106,100%,52%)] rounded-full cursor-pointer transition-all duration-300 hover:bg-[hsl(108,100%,75%)] hover:scale-105 whitespace-nowrap"
            >
              Inscreva-se gratuitamente
            </button>
          </div>
        </div>
      </header>

      {/* Seção Principal */}
      <section id="hero-section">
        <div className="p-8 bg-gradient-to-br from-black bg-[hsl(129,35%,18%)] pt-20">
          {/* Container Principal - Mesma largura para todos os elementos */}
          <div className="max-w-6xl mx-auto">
            {/* Header Principal */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-8">
              {/* Conteúdo Texto */}
              <div className="flex-1">
                <div className="mb-6">
                  <h5 className="text-white text-sm font-semibold tracking-wider mb-4">
                    PARCEIRO
                  </h5>
                  <Image
                    src="/images/teste.png"
                    alt="teste"
                    width={180}
                    height={40}
                    className="mb-6"
                  />
                </div>

                <h3 className="text-white text-2xl font-light mb-2">
                  Curso online de
                </h3>
                <h1 className="text-white text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  Introdução ao Marketing Digital
                </h1>

                <p className="text-gray-200 text-lg leading-relaxed mb-8">
                  Conheça as oportunidades do aquecido mercado de marketing
                  digital. Aprenda a criar conteúdos e campanhas impactantes, a
                  gerenciar anúncios, além de técnicas de CRM, SEO e Analytics.
                  Utilize Instagram, Facebook e Google Ads de forma profissional
                  e comece em uma das carreiras mais promissoras do momento.
                </p>

                <button
                  onClick={onSubscribeClick}
                  className="w-full lg:w-auto px-8 py-4 text-lg text-black bg-[hsl(106,100%,52%)] rounded-full cursor-pointer transition-all duration-300 hover:bg-[hsl(108,100%,75%)] hover:scale-105"
                >
                  Inscreva-se gratuitamente
                </button>
              </div>

              {/* Imagem */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <Image
                  src="/images/tild3761-3333-4062-b935-336263616338__hero-image_2.png"
                  alt="Marketing Digital"
                  width={500}
                  height={400}
                  className="rounded-lg border-none outline-none shadow-none m-0"
                />
              </div>
            </div>

            {/* Linha Divisória - Agora com a mesma largura máxima */}
            <HorizontalLine />

            {/* Seção de Benefícios */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {/* Benefício 1 */}
              <div className="text-center p-4">
                <h3 className="text-white text-xl font-bold mb-3 text-start">
                  Online
                </h3>
                <p className="text-gray-300 leading-relaxed text-start">
                  Mais de 5 horas de aulas
                </p>
              </div>

              {/* Benefício 2 */}
              <div className="text-center p-4">
                <h2 className="text-white text-xl font-extrabold mb-3 text-start">
                  Gratuito
                </h2>
                <p className="text-gray-300 leading-relaxed text-start">
                  Estude no seu tempo, onde e quando quiser sem pagar nada
                </p>
              </div>

              {/* Benefício 3 */}
              <div className="text-center p-4">
                <h3 className="text-white text-xl font-bold mb-3 text-start">
                  Para quem?
                </h3>
                <p className="text-gray-300 leading-relaxed text-start">
                  Para todos interessados na área de Marketing Digital
                </p>
              </div>

              {/* Benefício 4 */}
              <div className="text-center p-4">
                <h3 className="text-white text-xl font-bold mb-3 text-start">
                  Escolha certa
                </h3>
                <p className="text-gray-300 leading-relaxed text-start">
                  Primeiros passos em uma carreira promissora
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
