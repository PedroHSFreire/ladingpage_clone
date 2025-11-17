"use client";
import Image from "next/image";
import { useState } from "react";

export default function SecondFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  function OfertaIngles({ imageUrl }: { imageUrl: string }) {
    return (
      <div
        className="w-full max-w-6xl h-[400px] rounded-xl shadow-lg bg-cover bg-center relative mx-auto"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      >
        <div className="flex items-center justify-between h-full p-8">
          <div className="flex-1 mx-10">
            <h1 className="text-3xl bg-[hsl(106,100%,52%)] text-white text-center rounded-full w-32 mb-6 py-2 ">
              Grátis
            </h1>
            <p className="text-5xl font-bold text-white text-start mb-6 leading-tight">
              1 mês de curso
              <br />
              de inglês
            </p>
            <div className="flex ">
              <Image
                src="/images/tild3533-3664-4532-b635-393431353562__englishlive-logo-whi.png"
                alt="English Live"
                width={200}
                height={100}
                className="mt-4"
              />
            </div>
          </div>

          <div className="flex-1 ">
            <p className="text-white font-semibold text-3xl mb-6 text-start">
              Os alunos da EBAC têm direito a
            </p>
            <div className="text-xl text-white space-y-8">
              <p>1 mês de acesso à plataforma online da EF</p>
              <p>
                Certificado reconhecido internacionalmente, ao final de cada
                nível
              </p>
              <p>Teste de nivelamento</p>
              <p>16 níveis de inglês, totalmente grátis</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const faqItems = [
    {
      title: "Introdução ao Marketing digital",
      content: (
        <div className="space-y-3">
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Conheça o ponto principal da evolução do marketing para o marketing
            digital, entenda tudo sobre esta área de atuação e a importância do
            planejamento.
          </p>
          <ul className="text-gray-300 space-y-2 list-disc list-inside text-base md:text-lg leading-relaxed">
            <li>A diferença entre Marketing e Marketing Digital</li>
            <li>A evolução do marketing digital</li>
            <li>Planejamento estratégico e quem é o planejador</li>
            <li>A importância de compreender o público e suas jornadas</li>
            <li>
              Resultado do planejamento estratégico: resumo estratégico e
              criativo
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Tráfego orgânico: conteúdo, CRM e SEO",
      content: (
        <div className="space-y-3">
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Aprenda o que é tráfego orgânico, como trabalhar com ele usando
            estratégias de conteúdo e SEO para melhorar a classificação do
            Google, além de dominar tudo o que você precisa saber sobre CRM.
          </p>
          <ul className="text-gray-300 space-y-2 list-disc list-inside text-base md:text-lg leading-relaxed">
            <li>
              Estratégia e aplicação de conteúdo dentro dos principais canais,
              considerando cada fase do funil
            </li>
            <li>Introdução, jornada, estratégias e melhores práticas de CRM</li>
            <li>
              A importância da estratégia do CRM durante a jornada do consumidor
            </li>
            <li>
              SEO: estratégias para uma boa classificação do site e como iniciar
              este processo
            </li>
            <li>
              Métodos de aquisição orgânica no Google (imagens, vídeos,
              notícias, mapas e buscas)
            </li>
            <li>Pilares SEO: técnica, conteúdo e experiência do usuário</li>
          </ul>
        </div>
      ),
    },
    {
      title: "Tráfego pago: Mídia digital, anúncios no Facebook e Google Ads",
      content: (
        <div className="space-y-3">
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Conheça o tráfego digital pago e suas possibilidades, especialmente
            utilizando o Facebook e Google Ads para criar campanhas de sucesso.
          </p>
          <ul className="text-gray-300 space-y-2 list-disc list-inside text-base md:text-lg leading-relaxed">
            <li>
              Mídia digital: identificação de objetivo, tipos de mídias, KPIs,
              jornada do usuário e funil de conversão
            </li>
            <li>
              Campanhas de anúncios no Facebook Ads com a devida segmentação e
              posicionamento
            </li>
            <li>
              Tipos de anúncios no Facebook: carrossel, imagem, vídeo e coleção
            </li>
            <li>Campanhas no Google Ads: Busca e exibição</li>
            <li>
              Google Search: Palavra-chave de correspondência ampla,
              correspondência de frase, correspondência exata
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Como medir resultados",
      content: (
        <div className="space-y-3">
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Entenda como medir o resultado de suas campanhas para tomada de
            decisões e a importância das métricas para otimizar resultados.
          </p>
          <ul className="text-gray-300 space-y-2 list-disc list-inside text-base md:text-lg leading-relaxed">
            <li>Métricas e KPIs</li>
            <li>TAGs para medir resultados</li>
            <li>
              Mensure resultados de cada campanha paga e não paga: Facebook,
              Google e CRM
            </li>
            <li>
              Páginas do Google Ads, Anúncios do Facebook e Google Analytics
            </li>
          </ul>
        </div>
      ),
    },
  ];
  const routine = [
    {
      title: "Aprenda sobre o time",
      description:
        "O curso é composto por videoaulas específicas e de fácil entendimento",
    },
    {
      title: "Avalie seu próprio conhecimento",
      description:
        "Realize as atividades no seu tempo, sem se preocupar com entregas ou notas de avaliação",
    },
    {
      title: "Troque conhecimento com outros alunos",
      description:
        "Colabore com outros alunos e tire suas dúvidas através do fórum colaborativo",
    },
    {
      title: "Compare seus projetos com cases reais",
      description:
        "Realize seus projetos com ajuda de exemplos reais e gabaritos feitos pelo professor",
    },
  ];
  const futureJobs = [
    {
      title: "Gerente de Mídia Sociais",
      description:
        "Planeje e organize diferentes ações de marketing utilizando as principais redes sociais do momento como Instagram, Facebook e LinkedIn.",
      image: "/icons/tild3663-3138-4365-b064-336264353338__bullit.svg",
    },
    {
      title: "Coordenador de Marketing Digital",
      description:
        "Gerencie a identidade de uma marca em ambientes digitais, ajude empresas a ganhar relevância e melhores resultados por meio de campanhas digitais.",
      image: "/icons/tild3663-3138-4365-b064-336264353338__bullit.svg",
    },
    {
      title: "Gerente de Marketing de Influência",
      description:
        "Crie ações, eventos e campanhas com influenciadores e fidelize o público de uma marca com ajuda dos criadores de conteúdo.",
      image: "/icons/tild3663-3138-4365-b064-336264353338__bullit.svg",
    },
    {
      title: "Gerente de Marketing de Conteúdo",
      description:
        "Coordene pesquisa de mercado e gerencie todo conteúdo de marketing digital, escreva artigos, posts e ações estratégicas para atrair público.",
      image: "/icons/tild3663-3138-4365-b064-336264353338__bullit.svg",
    },
    {
      title: "Especialista em E-commerce",
      description:
        "Planeje e elabore estratégias para plataformas de comércio online, aumente a visita de sites, melhore a experiência do usuário e venda mais.",
      image: "/icons/tild3663-3138-4365-b064-336264353338__bullit.svg",
    },
    {
      title: "Gerente de Marketing de Performance",
      description:
        "Analise métricas e acompanhe resultados para investir nos melhores canais de comunicação e otimizar os resultados de uma marca.",
      image: "/icons/tild3663-3138-4365-b064-336264353338__bullit.svg",
    },
  ];

  return (
    <section className="bg-[hsl(0,0%,8%)] py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho com descrição */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
            O que você vai aprender
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            As videoaulas são separadas em 4 módulos para facilitar o
            aprendizado. O aluno assiste quando e onde quiser pelo período de um
            mês.
          </p>
        </div>
        <div className="space-y-0 border-t border-b border-[hsl(106,100%,52%)] border-opacity-50">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="border-b border-[hsl(106,100%,52%)] border-opacity-20 last:border-b-0"
            >
              {/* Botão do FAQ */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full py-6 text-left flex justify-between items-start 
                         transition-all duration-300 group hover:bg-[hsl(0,0%,11%)] px-4 rounded-lg"
              >
                <div className="flex items-start space-x-4 md:space-x-6 flex-1 min-w-0">
                  <span className="text-[hsl(106,100%,52%)] text-xl md:text-2xl font-bold flex-shrink-0 mt-0.5">
                    {index + 1}.
                  </span>
                  <span className="text-white text-lg md:text-xl font-semibold text-left leading-tight break-words flex-1">
                    {item.title}
                  </span>
                </div>

                {/* Ícone com animação de rotação simplificada */}
                <div className="flex-shrink-0 ml-4">
                  <div
                    className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    transition-all duration-300 relative
                    group-hover:bg-[hsl(106,100%,52%)]
                  `}
                  >
                    {/* Container do ícone com rotação de 45° quando aberto */}
                    <div
                      className={`relative w-5 h-5 transition-transform duration-300 ${
                        openIndex === index ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      {/* Cruz simples - duas linhas que formam um + */}
                      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[hsl(106,100%,52%)] bg-opacity-50 transform -translate-y-1/2 group-hover:bg-[hsl(0,0%,8%)]"></div>
                      <div className="absolute left-1/2 top-0 h-full w-0.5 bg-[hsl(106,100%,52%)] bg-opacity-50 transform -translate-x-1/2 group-hover:bg-[hsl(0,0%,8%)]"></div>
                    </div>
                  </div>
                </div>
              </button>

              {/* Conteúdo do FAQ com animação mais fluida */}
              <div
                className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  openIndex === index
                    ? "max-h-[2000px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-6 pt-2 px-4">
                  <div className="flex items-start space-x-4 md:space-x-6">
                    {/* Espaço vazio para alinhar com o número */}
                    <div className="w-6 md:w-8 flex-shrink-0"></div>
                    <div className="flex-1">{item.content}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-30">
        <h3 className="text-white font-bold text-5xl max-w-2xl m-auto">
          Como é a rotina do curso
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 max-w-7xl mx-auto px-8 my-15">
          {routine.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-8"
            >
              <div className="text-white p-10 bg-[hsl(106,100%,52%)] rounded-full w-15 h-15 flex items-center justify-center text-xl font-bold shadow-xl">
                {index + 1}
              </div>
              <div className="text-white space-y-6">
                <h3 className="text-2xl font-bold leading-tight min-h-[60px] flex items-center justify-center">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-4xl m-auto ">
        <h3 className="text-white font-bold text-5xl max-w-2xl m-auto">
          Alerta de vagas no futuro
        </h3>
        <p className="text-white text-xl max-w-3xl m-auto my-5">
          Caminhos e oportunidades que você poderá seguir com este conhecimento
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {futureJobs.map((item, index) => (
          <div key={index} className=" p-6  transition-all duration-300 ">
            <div className="flex flex-col items-start text-center space-y-4">
              {/* Ícone/Imagem */}
              <div className="">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={20}
                  height={20}
                  className=""
                />
              </div>

              {/* Conteúdo */}
              <div className="text-white space-y-3">
                <h3 className="text-xl font-bold leading-tight text-start">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-base leading-relaxed text-start">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Componente OfertaIngles adicionado */}
      <div className="flex justify-center mt-16">
        <OfertaIngles imageUrl="/images/tild3138-3737-4233-b662-613566333137__eng-bg.png" />
      </div>
    </section>
  );
}
