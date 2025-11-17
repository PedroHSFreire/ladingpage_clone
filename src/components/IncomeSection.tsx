import Image from "next/image";

export default function IncomeSection() {
  return (
    <section className="bg-[hsl(0,0%,8%)] py-8 md:py-12 lg:py-16">
      {/* Seção Principal - Largura aumentada */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Conteúdo Texto */}
          <div className="flex-1">
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 antialiased">
              Uma carreira com altos salários e muitas oportunidades
            </h1>

            <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-8">
              Do anúncio em um site ao conteúdo do seu influencer favorito, tudo
              é marketing digital! O profissional da área entende o perfil e os
              desejos de clientes para atraí-los com estratégias digitais. Um
              dos mercados de maior destaque no Brasil.
            </p>

            {/* Lista de Benefícios */}
            <div className="space-y-6 md:space-y-8">
              {[
                {
                  title: "+ 6 mil vagas/mês",
                  description:
                    "São anunciadas na área de marketing digital no LinkedIn Brasil.",
                },
                {
                  title: "103%",
                  description:
                    "De crescimento em Marketing Digital no Brasil no último ano.",
                },
                {
                  title: "97%",
                  description:
                    "Dos empreendimentos brasileiros atuam com marketing digital: uma movimentação de cerca de 25 bilhões/ano.",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Image
                      src="/icons/tild3663-3138-4365-b064-336264353338__bullit.svg"
                      alt="Marketing Digital"
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                  <div className="ml-4 md:ml-6">
                    <h4 className="text-white text-xl md:text-2xl font-bold">
                      {item.title}
                    </h4>
                    <p className="text-white mt-3 md:mt-4 text-sm md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Imagem Principal */}
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <Image
                src="/images/tild6436-3131-4334-b932-366566303330__image.png"
                alt="Marketing Digital"
                width={600}
                height={400}
                className="w-full h-auto object-contain rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Seção Versatilidade */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-12 md:mt-16">
        <div className="bg-[hsl(0,0%,16%)] rounded-lg p-6 md:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="flex-shrink-0">
              <Image
                src="/icons/tild3665-3262-4264-b465-353661313561__about_1.svg"
                alt="Marketing Digital"
                width={100}
                height={100}
                className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold">
                Uma carreira versátil
              </h2>
              <p className="text-white mt-4 md:mt-6 text-base md:text-lg max-w-2xl">
                Agências de marketing, multinacionais, startups e empresas de
                pequeno e médio porte no mundo todo precisam de profissionais
                especializados.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Seção Empresas */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 md:mt-20">
        <div className="text-center">
          <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-tight max-w-5xl mx-auto">
            As grandes empresas do país procuram por especialistas em Marketing
            Digital
          </h1>
        </div>

        {/* Grid de Logos */}
        <div className="mt-8 sm:mt-12 md:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap lg:flex-nowrap justify-center items-center gap-4 sm:gap-6 md:gap-8">
              {[
                { name: "Magalu", src: "/icons/magalu.svg" },
                { name: "Netflix", src: "/images/netflix-seeklogo.png" },
                { name: "Nubank", src: "/icons/nubank.svg" },
                { name: "iFood", src: "/images/ifood-seeklogo.png" },
                { name: "Jüssi", src: "/icons/jussi2.svg" },
                { name: "Ogilvy", src: "/images/ogilvy-seeklogo.png" },
                { name: "Africa", src: "/images/Africa.png" },
              ].map((company) => (
                <div
                  key={company.name}
                  className="bg-black p-3 sm:p-4 rounded-lg flex items-center justify-center 
                     w-[120px] h-[80px] sm:w-[140px] sm:h-[90px] transition-all duration-300"
                >
                  <Image
                    src={company.src}
                    alt={`Logo ${company.name}`}
                    width={80}
                    height={50}
                    className="object-contain max-w-full max-h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Título Salários */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 md:mt-20">
        <div className="text-center">
          <h1 className="text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight max-w-5xl mx-auto">
            Quanto ganham os especialistas na área
          </h1>
        </div>
      </div>

      {/* Grid de Salários */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 md:mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { salary: "8.166", role: "Gerente de E-commerce" },
            { salary: "11.000", role: "Coordenador de Mídias Sociais" },
            { salary: "9.900", role: "Gerente de Marketing de Conteúdo" },
            { salary: "12.000", role: "Gerente de Marketing de Influência" },
            {
              salary: "9.000",
              role: "Coordenador de Marketing de Performance",
            },
            { salary: "14.036", role: "Gerente de Marketing Digital" },
          ].map((job, index) => (
            <div
              key={index}
              className="bg-[hsl(0,0%,16%)] rounded-xl p-6 text-center"
            >
              <div className="flex justify-center items-baseline mb-4">
                <p className="text-[hsl(106,100%,52%)] text-4xl md:text-5xl font-bold">
                  R$ {job.salary}
                </p>
                <p className="text-gray-300 text-lg md:text-xl ml-2">/mês</p>
              </div>
              <p className="text-white text-lg md:text-xl font-medium">
                {job.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Fonte */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-8">
        <div className="text-center">
          <p className="text-white opacity-50">
            * Ref: glassdoor.com.br e Vagas.com.br para São Paulo
          </p>
        </div>
      </div>

      {/* Título Para Quem é Indicado */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 md:mt-20">
        <div className="text-center">
          <h1 className="text-white text-xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
            Para quem este curso é indicado
          </h1>
        </div>
      </div>

      {/* Seção Para Quem é Indicado */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-12 md:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {[
            {
              image: "/images/tild3964-3561-4861-b633-303832656364__who-01.png",
              title: "Para quem busca uma nova carreira",
              description:
                "Entenda os principais conceitos do marketing digital como planejamento estratégico, funil de vendas, público e audiência, além de utilizar as principais plataformas como Google, Facebook e Analitycs para começar uma nova e promissora jornada profissional.",
            },
            {
              image: "/images/tild3338-3332-4261-b339-373834646333__who-02.png",
              title: "Profissionais que desejam mudar para o Marketing Digital",
              description:
                "Aprenda as principais estratégias de comunicação digital utilizada pelas empresas, como SEO, CRM e técnicas de conteúdo. Domine o mundo do Marketing Digital, saiba criar campanhas e analisar seus resultados para mudar para uma carreira com altos salários e muita demanda.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="flex-shrink-0 mx-auto sm:mx-0">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={360}
                    height={260}
                  />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-white text-base sm:text-2xl font-bold mb-4">
                  {item.title}
                </h3>
                <p className="text-white text-xs md:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
