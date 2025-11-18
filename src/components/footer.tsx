import React from "react";
import Image from "next/image";
export default function Footer() {
  // Funções para os botões - você pode substituir por ações específicas
  const handleAreaClick = (area: string) => {
    console.log(`Área clicada: ${area}`);
    // Aqui você pode adicionar navegação ou outras ações
  };

  const handleSobreClick = (item: string) => {
    console.log(`Sobre clicado: ${item}`);
  };

  const handleProjetoClick = (projeto: string) => {
    console.log(`Projeto clicado: ${projeto}`);
  };

  const handleContactClick = (type: string, value: string) => {
    console.log(`${type} clicado: ${value}`);
    // Aqui você pode adicionar ações específicas para cada tipo de contato
  };

  const handleLegalClick = (item: string) => {
    console.log(`Item legal clicado: ${item}`);
  };

  return (
    <footer className="bg-purple-900 text-white py-12 px-4 ">
      <div className="max-w-7xl mx-auto ">
        {/* Seção Superior */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-30 mb-8">
          {/* Coluna 1 - Escola e Áreas */}
          <div>
            <div>
              <Image
                src="/icons/tild6231-3135-4837-b734-366435616333__ebac_logo_1.svg"
                alt=""
                width={200}
                height={100}
              />
            </div>
            <div className="flex mt-10 gap-5">
              <Image src="/images/latan100.png" alt="" width={64} height={64} />
              <Image
                src="/images/exame2022.png"
                alt=""
                width={64}
                height={64}
              />
              <Image src="/images/exame.png" alt="" width={64} height={64} />
            </div>
            {/* Política */}
            <div className="my-10 opacity-60">
              <button
                onClick={() => handleLegalClick("Política de Privacidade")}
                className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full mb-2 cursor-pointer"
              >
                Política de Privacidade e Contrato da Prestação de Serviço
              </button>
              <p className="text-gray-400 text-sm">Curso: on-line no México</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Áreas</h3>
            <div>
              {[
                "Design",
                "Programação & Data",
                "Audiovisual",
                "Games",
                "Marketing",
                "Software",
                "Negócios",
                "Fashion",
              ].map((area) => (
                <button
                  key={area}
                  onClick={() => handleAreaClick(area)}
                  className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full py-1 cursor-pointer"
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Coluna 2 - Sobre */}
          <div>
            <h3 className="font-semibold mb-4">Sobre</h3>
            <div>
              {[
                "A EBAC",
                "Centro de carreiras",
                "Trabalhe conosco",
                "Nossos estudantes",
                "EBAC na mídia",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => handleSobreClick(item)}
                  className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full py-1 cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Coluna 3 - Projetos */}
          <div>
            <h3 className="font-semibold mb-4">Projetos</h3>
            <div>
              {["Blog", "Eventos"].map((projeto) => (
                <button
                  key={projeto}
                  onClick={() => handleProjetoClick(projeto)}
                  className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full py-1 cursor-pointer"
                >
                  {projeto}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Linha Divisória */}
        <hr className="border-purple-700 my-8" />
        {/* Seção Inferior */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-20">
          {/* WhatsApp */}
          <div>
            <h4 className="font-semibold mb-2">WhatsApp</h4>
            <button
              onClick={() =>
                handleContactClick("WhatsApp", "+55 (11) 4200-2991")
              }
              className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full mb-2 cursor-pointer"
            >
              +55 (11) 4200-2991
            </button>
            <div className="w-200">
              <p className="text-gray-400 text-sm">
                Boc: Ensino à Distância Ltda.
              </p>
              <p className="text-gray-400 text-sm">
                Rua Salem Bechara, I40, conj. 1601, centro, CEP 06018-180,
                Obrasco, SP, Brasil.
              </p>
            </div>
          </div>

          {/* Telefone */}
          <div>
            <h4 className="font-semibold mb-2">Telefone</h4>
            <button
              onClick={() =>
                handleContactClick("Telefone", "+55 (11) 4200-2991")
              }
              className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full cursor-pointer"
            >
              +55 (11) 4200-2991
            </button>
          </div>

          {/* E-mail */}
          <div>
            <h4 className="font-semibold mb-2">E-mail</h4>
            <button
              onClick={() =>
                handleContactClick("E-mail", "suporte@ebaconline.com.br")
              }
              className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full cursor-pointer"
            >
              suporte@ebaconline.com.br
            </button>
          </div>
          {/* Icones */}
          <div className="flex gap-4 justify-end">
            {[
              {
                src: "/icons/instagram.svg",
              },
              {
                src: "/icons/facebook.svg",
              },
              {
                src: "/icons/youtube.svg",
              },
              {
                src: "/icons/linkedin.svg",
              },
            ].map((item, index) => (
              <div key={index}>
                <button>
                  <Image src={item.src} alt="" width={30} height={30} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
