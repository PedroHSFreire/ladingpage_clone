import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Importe os estilos CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Estrutura de dados 'experts' (mantida como fornecida)
const experts = [
  {
    id: 1,
    name: "Mônica Araújo",
    role: "Gerente de projetos de capacitação na Jüssi",
    description: (
      <>
        Atuando há 12 anos no mercado de Marketing Digital, já trabalhou com
        Growth Marketing, Mídias Digitais e Marketing de Performance. Possui
        experiências no <strong>Banco Itaú, FIAP, Z515 Propaganda, ZOLY</strong>{" "}
        e atualmente elabora ações estratégicas para desenvolvimento de pessoas
        na área digital.
      </>
    ),
    companies: [
      { name: "Jussi", url: "/icons/jussi.svg" },
      { name: "Itaú", url: "/icons/Itau.svg" },
      { name: "FIAP", url: "/images/FIAP.png" },
      { name: "Zoly", url: "/images/Zoly.png" },
      { name: "Zoly", url: "/images/Z515.png" },
    ],
    imageUrl: "/images/monica.png",
  },
  {
    id: 2,
    name: "Rosana Tabarim",
    role: "Gerente de Planejamento Estratégico na Jüssi",
    description: (
      <>
        om mais de 15 anos de experiência no mercado digital, Rosana é
        especialista em comunicação e mídias digitais, passou por agências como
        <strong>E.life, CDN e Jüssi</strong>, atendendo importantes clientes
        como{" "}
        <strong>
          Unilever, Johnson & Johnson, Whiskas, Ducati Brasil, Motorola,
          Philips, Mary Kay
        </strong>{" "}
        e muitas outras.
      </>
    ),
    companies: [
      { name: "Ellife", url: "/images/elife.png" },
      { name: "CDN", url: "/images/cdn.png" },
      { name: "Jussi", url: "/icons/jussi.svg" },
      { name: "Unilever", url: "/icons/Unilever.svg" },
      { name: "Whiskas", url: "/icons/Whiskas.svg" },
      { name: "Unilever", url: "/icons/Ducati.svg" },
      { name: "Philips", url: "/icons/philips.svg" },
      { name: "Mary Kay", url: "/icons/MaryKay.svg" },
    ],
    imageUrl: "/images/Rosana.png",
  },
  {
    id: 3,
    name: "Matheus Mello",
    role: "Gerente de CRM na Jüssi",
    description: (
      <>
        Publicitário há mais de 10 anos, trabalha com gestão de clientes e
        equipes com foco em estratégia e CRM. Já atendeu grandes clientes como
        <strong>
          Nestlé, Localiza, Ambev, Citibank, Aurora, Ultragas, Tim, Brastemp,
          Mapfre, Kitchen Aid
        </strong>
        e tantas outras.
      </>
    ),
    companies: [
      { name: "Nestlé", url: "/icons/Nestle.svg" },
      { name: "Localiza", url: "/icons/Localiza.svg" },
      { name: "Ambev", url: "/icons/ambev.svg" },
      { name: "Citibank", url: "/icons/citibank.svg" },
      { name: "Mapfre", url: "/icons/Mapfre.svg" },
      { name: "ultragaz", url: "/icons/ultragaz.svg" },
      { name: "Tim", url: "/icons/Tim.svg" },
      { name: "Brastemp", url: "/icons/brastemp.svg" },
    ],
    imageUrl: "/images/Matheus.png",
  },
  {
    id: 4,
    name: "Lucas Amaral Münzel",
    role: "Gerente de SEO na Jüssi",
    description: (
      <>
        Especialista em estratégia de Marketing Digital com foco em SEO, já
        passou pelo <strong>Quioto</strong> e pelo <strong>ScoreMedia</strong>{" "}
        antes de chega à<strong>ScoreMedia</strong>, onde trabalha há 5 anos e
        hoje é o gerente da área de SEO da empresa. Lucas se especializou em
        ferramentas como Analytics, Semrush, Ahrefs e buscadores como Google,
        Bing e Yahoo.
      </>
    ),

    companies: [
      { name: "Jussi", url: "/icons/jussi.svg" },
      { name: "Quioto", url: "/images/Quioto.png" },
      { name: "ScoreMedia", url: "/images/Scoremedia.png" },
    ],
    imageUrl: "/images/Lucas.png",
  },

  {
    id: 5,
    name: "Ana Carvalho",
    role: "Gerente de mídia na Jüssi",
    description: (
      <>
        Como especialista em marketing digital, Ana começou há 10 anos com o
        Google Ads, dentro do próprio Google. De lá pra cá, trabalhou com
        empresas como: <strong>Yoki</strong>, <strong>Haagen Dazs</strong>,{" "}
        <strong>Hospital Albert Einstein</strong>, e muito mais
      </>
    ),
    companies: [
      { name: "Jussi", url: "/icons/jussi.svg" },
      { name: "Vokki", url: "/icons/Yoki.svg" },
      { name: "Haagen Dazs", url: "/icons/hagenDazs.svg" },
      { name: "Albert Einstein", url: "/icons/Albert_Einstein.svg" },
    ],
    imageUrl: "/images/Ana.png",
  },
  {
    id: 6,
    name: "Danilo Carvalho",
    role: "Coordenador de Mídia Híbrido na Jússi",
    description: (
      <>
        Especialista em mídias digitais, Danilo já atuou pela{" "}
        <strong>iFood</strong> e coordena o departamento de mídia híbrido da{" "}
        <strong>Jüssi</strong>, onde já atendeu contas de marcas como{" "}
        <strong>
          Honda, Impala, Motorola, Allianz, Mondial Travel, Uber Brasil, Leroy
          Merlin, Whirlpool, Embratel, PUC-SP, Instituto Ayrton Senna
        </strong>{" "}
        e tantas outras.
      </>
    ),
    companies: [
      { name: "JÚSSI", url: "/icons/jussi.svg" },
      { name: "HONDA", url: "/icons/Honda.svg" },
      { name: "PUC-SP", url: "/images/puc.png" },
      { name: "ALLIANZ", url: "/icons/Allianz.svg" },
      { name: "MONDIAL", url: "/images/Mondial.png" },
      { name: "UBER", url: "/icons/Uber.svg" },
      { name: "LoroyMErlin", url: "/icons/LeroyMerlin.svg" },
      { name: "WHIRLPOOL", url: "/icons/Whirlpool.svg" },
    ],
    imageUrl: "/images/Danilo.png",
  },
  {
    id: 7,
    name: "Juliana Diniz",
    role: "Content Manager e Social Media na Jússi",
    description: (
      <>
        Jornalista com 13 anos de experiência em planejamento, edição e
        estratégia de conteúdo com ênfase em bem-estar e comportamento, com
        passagem por algumas das maiores revistas femininas do país, como
        <strong>Cláudia, Nova/Cosmopolitan e Boa Forma</strong>.
      </>
    ),
    companies: [
      { name: "JÚSSI", url: "/icons/jussi.svg" },
      { name: "CLÁUDIA", url: "/icons/claudia.svg" },
      { name: "COSMOPOLITAN", url: "/icons/cosmopolitan.svg" },
      { name: "BOA FORMA", url: "/icons/BoaForma.svg" },
    ],
    imageUrl: "/images/Juliana.png",
  },
];

export default function FirstFAQ() {
  return (
    <section className="bg-gradient-to-br bg-[hsl(129,35%,18%)] from-black ">
      <div className="text-center pt-20">
        <h1 className="text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold max-w-5xl mx-auto">
          Para quem este curso é indicado
        </h1>
      </div>

      {/*opções*/}
      <div className="max-w-6xl mx-auto mt-8 sm:mt-12 md:mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
          {[
            {
              title: "Princípios do Marketing Digital",
              mensage:
                "Aprenda os principais conceitos do marketing, como funil de vendas, pensamento estratégico, jornada do usuário, conversão e muito mais.",
            },
            {
              title: "Trabalhe com as redes sociais",
              mensage:
                "Entenda como criar campanhas e utilizar de forma profissional as principais redes do momento como Facebook e Instagram.",
            },
            {
              title: "Por dentro de uma campanha",
              mensage:
                "Conheça todo o processo de criação de uma campanha, desde o briefing até análise de resultados, utilizando ferramentas como Google Analytics.",
            },
            {
              title: "Escreva conteúdos estratégicos",
              mensage:
                "Entenda como desenvolver conteúdos atrativos nas mídias digitais usando SEO, CRM e escrita estratégica.",
            },
            {
              title: "Anuncie no mundo digital",
              mensage:
                "Aprenda sobre a criação de anúncios pagos de maneira efetiva usando Google Ads e o gerenciador do Facebook.",
            },
            {
              title: "Por dentro do mercado de Marketing Digital",
              mensage:
                "Entenda as principais oportunidades e possibilidades da área, assim como o mercado do Marketing Digital e suas diversas atuações.",
            },
          ].map((item, index) => (
            <div key={index} className="p-4 rounded-lg">
              <Image
                src="/icons/tild3663-3138-4365-b064-336264353338__bullit.svg"
                alt="Marketing Digital"
                width={20}
                height={20}
              />
              <h3 className="mt-4 text-white text-2xl font-bold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-md ">{item.mensage}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-transparent lg:bg-[hsl(0,0%,11%)] rounded-3xl p-4 md:p-6 lg:p-8 max-w-5xl mx-auto ">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 z-0">
          {/* Left Content - Ícone visível apenas no desktop */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left w-full">
            <div className="hidden lg:block flex-shrink-0 mr-6 md:mr-8">
              <Image
                src="/icons/tild3838-3363-4630-a431-396137343732__globe.svg"
                alt=""
                width={80}
                height={80}
              />
            </div>

            <div className="flex-1">
              <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
                Certificado da EBAC
              </h3>
              <p className="text-white text-base md:text-lg max-w-md mx-auto lg:mx-0">
                No final de curso, você receberá a declaração de participação da
                EBAC
              </p>
            </div>
          </div>

          {/* Right Image - visível em todos os dispositivos */}
          <div className="flex justify-center lg:justify-end w-full lg:w-auto">
            <div className="">
              <Image
                src="/icons/tild3665-3931-4766-a339-393766386335__course_brazil.svg"
                alt="Certificado EBAC"
                width={240}
                height={170}
                className="md:w-[280px] md:h-[200px] rounded-xl relative z-10 ml-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SEÇÃO ESPECIALISTAS - AJUSTADA PARA FICAR IDÊNTICA À EBAC */}
      <div className=" py-16 lg:py-24  overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Cabeçalho com navegação - EXATAMENTE como na EBAC */}
          <div className="flex justify-between items-start mb-12 lg:mb-16">
            <h2 className="text-white text-3xl lg:text-4xl xl:text-[40px] font-bold leading-tight max-w-2xl">
              Nossos especialistas
            </h2>

            {/* Navegação - Posição e estilo idênticos */}
            <div className="flex items-center gap-3 mt-2">
              <button
                aria-label="Anterior"
                className="custom-prev bg-[#2D453C] hover:bg-[#3A5549] text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 border border-[#3A5549]"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                aria-label="Próximo"
                className="custom-next bg-[#2D453C] hover:bg-[#3A5549] text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 border border-[#3A5549]"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Carrossel - Dimensões e espaçamentos idênticos */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              pagination={{
                clickable: true,
                el: ".custom-pagination",
                bulletClass: "swiper-pagination-bullet bg-white/30",
                bulletActiveClass: "swiper-pagination-bullet-active bg-white",
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 24,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
                1280: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="!overflow-visible"
            >
              {experts.map((expert) => (
                <SwiperSlide key={expert.id}>
                  {/* Card - Dimensões exatas da EBAC */}
                  <div className="bg-transparent rounded-none h-full flex flex-col group">
                    {/* Imagem - Proporção e tamanho idênticos */}
                    <div className="relative w-full aspect-[4/3]  overflow-hidden  mb-6">
                      <Image
                        src={expert.imageUrl}
                        alt={expert.name}
                        width={320}
                        height={220}
                        className="object-cover group-hover:scale-105 transition-transform duration-300 rounded-2xl"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      />
                    </div>

                    {/* Conteúdo - Tipografia e espaçamento idênticos */}
                    <div className="flex flex-col flex-1">
                      {/* Nome e Cargo */}
                      <h3 className="text-white text-xl font-bold mb-1 leading-tight">
                        {expert.name}
                      </h3>
                      <p className="text-[#94A3B8] text-sm mb-4 leading-relaxed">
                        {expert.role}
                      </p>

                      {/* Logos - Alinhamento e tamanho exatos */}
                      <div className="flex flex-wrap gap-2 mb-4 min-h-[32px] items-center">
                        {expert.companies.map((company, index) => (
                          <div
                            key={index}
                            className="inline-flex items-center justify-center"
                          >
                            <div className="relative w-auto max-w-[80px]">
                              <Image
                                src={company.url}
                                alt={company.name}
                                width={65}
                                height={44}
                                className="object-contain object-left"
                                sizes="80px"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Descrição - Texto idêntico ao da EBAC */}
                      <div className="flex-1">
                        <p className="text-[#CBD5E1] text-[15px] leading-relaxed font-light">
                          {expert.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Estilos customizados para replicar exatamente a EBAC */}
        <style jsx global>{`
          .custom-pagination {
            display: flex !important;
            justify-content: center;
            gap: 8px;
          }
          .custom-pagination .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            background: rgba(255, 255, 255, 0.3);
            opacity: 1;
            transition: all 0.3s ease;
            border-radius: 4px;
          }
          .custom-pagination .swiper-pagination-bullet-active {
            background: #ffffff;
            width: 24px;
          }

          /* Navegação desabilitada - igual EBAC */
          .swiper-button-disabled {
            opacity: 0.4;
            cursor: not-allowed;
            background: #1a2a23 !important;
            border-color: #1a2a23 !important;
          }

          /* Ajustes finos do Swiper */
          .swiper-wrapper {
            padding-bottom: 8px;
          }

          .swiper-slide {
            height: auto;
          }
        `}</style>
      </div>
    </section>
  );
}
