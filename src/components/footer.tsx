import React from "react";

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
    <footer className="bg-purple-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Seção Superior */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Coluna 1 - Escola e Áreas */}
          <div>
            <h2 className="text-xl font-bold mb-6">
              Escola britânica de artes criativas & tecnologia
            </h2>

            <h3 className="font-semibold mb-4">Áreas</h3>
            <div className="space-y-2">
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
            <div className="space-y-2">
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
            <div className="space-y-2">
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
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Versão */}
          <div>
            <h4 className="font-semibold mb-4">1.0.0</h4>
            <div className="space-y-1">
              {Array(5)
                .fill("C:\\ame")
                .map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleLegalClick(item)}
                    className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full py-1 text-sm cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
            </div>
          </div>

          {/* Política */}
          <div>
            <button
              onClick={() => handleLegalClick("Política de Privacidade")}
              className="block text-gray-300 hover:text-white transition-colors duration-200 text-left w-full mb-2 cursor-pointer"
            >
              Política de Privacidade e Contrato da Prestação de Serviço
            </button>
            <p className="text-gray-400 text-sm">Curso: on-line no México</p>
          </div>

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
            <p className="text-gray-400 text-sm">
              Boc: Ensino à Distância Ltda.
            </p>
            <p className="text-gray-400 text-sm">
              Rua Salem Bechara, I40, conj. 1601, centro, CEP 06018-180,
              Obrasco, SP, Brasil.
            </p>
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
        </div>
      </div>
    </footer>
  );
}
