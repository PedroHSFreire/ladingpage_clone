import React, { useState } from "react";
import Image from "next/image";

interface Stat {
  number: string;
  description: string;
}

const colorMap: string[] = [
  "bg-[hsl(45,86%,62%)]",
  "bg-[hsl(209,67%,72%)]",
  "bg-[hsl(91,71%,82%)]",
  "bg-[hsl(3,78%,77%)]",
];

const stats: Stat[] = [
  {
    number: "+150",
    description:
      "cursos livres e ensino superior nas áreas de TI, design, marketing, audiovisual, fashion e negócios",
  },
  {
    number: "+50 000",
    description: "alunos matriculados nos cursos online da instituição",
  },
  {
    number: "100%",
    description:
      "dos professores e coordenadores são profissionais atuantes no mercado",
  },
  {
    number: "+40",
    description:
      "empresas colaboram no desenvolvimento dos cursos, projetos reais e programas de estágio",
  },
];
const faqItems = [
  {
    title:
      "Eu não sei nada sobre marketing digital, vou conseguir acompanhar o curso?",
    mensage:
      "Claro, esse curso foi desenvolvido justamente para você conhecer os principais conceitos e estratégias do marketing digital. Tudo para dar seus primeiros passos em uma das carreiras mais promissoras do momento. Você vai aprender a utilizar a criar e gerenciar campanhas para as principais plataformas como Facebook, Instagram e LinkedIn, além de ferramentas como Google Ads e Analytics para começar de vez no marketing digital.",
  },
  {
    title:
      "Eu não tenho nenhuma habilidade com redes sociais, há alguma restrição para fazer o curso?",
    mensage:
      "Não há nenhuma restrição, pelo contrário, esse curso é justamente para você descobrir se o marketing digital é a sua área. Você não precisa ter nenhum conhecimento prévio, não precisa dominar nenhuma rede social ou plataforma, nem mesmo ter atuado em alguma área correlata. Basta estar interessado em conhecer um novo conhecimento, que pode dar uma guinada na sua carreira. Qualquer um pode começar no Marketing Digital, e vai perceber que redes sociais é só uma parte dessa área, basta vontade de aprender para se tornar um profissional deste mercado promissor.",
  },
  {
    title: "Existe alguma atividade em grupo?",
    mensage:
      "Pensando em seu aprendizado e evolução, nossa equipe de tutoria é formada por profissionais da área que irão responder suas dúvidas sobre o conteúdo do curso e dar feedbacks sobre as atividades realizadas, de forma individual. Além disso, temos o fórum abaixo de algumas aulas para compartilhamento de opiniões e também contato com outros alunos.",
  },
  {
    title: "Quanto tempo dura o curso?Consigo conciliar com outra atividades?",
    mensage:
      "Este curso tem duração de mais de 5 horas de aulas, que deverá ser concluído em um mês. As aulas estarão disponíveis na plataforma dentro desse período e podem ser acessadas de qualquer lugar, a qualquer hora do dia, sem atrapalhar seu trabalho ou vida pessoal. Se você precisar, poderá assistir as aulas novamente e revisar o conteúdo durante o seu mês de aprendizado, além de tirar dúvidas com outros alunos em nosso fórum. Lembrando que o curso é auto avaliativo e você não precisa entregar suas tarefas e atividades.",
  },
  {
    title: "Quantas horas por semana precisarei dedicar aos estudos?",
    mensage:
      "Nós recomendamos a finalização de um módulo por semana, o que levará por volta de duas horas (entre assistir às aulas e iniciar suas atividades - e o tempo dedicado à execução da tarefa é variável). Você poderá avançar em seu próprio ritmo nos módulos já publicados, anotando o que achar importante e assistindo novamente quantas vezes desejar, até absorver o conteúdo.",
  },
  {
    title: "Como o curso é classificado?",
    mensage:
      "Por se tratar de aulas 100% online, todos os cursos da EBAC Online são classificados como livres e profissionalizantes, preparando o aluno para atuar no mercado de trabalho. Cursos livres não necessitam de reconhecimento do Ministério da Educação e Ciência, tendo em vista sua curta/média duração.",
  },
  {
    title: "Como posso assistir às aulas?",
    mensage:
      "A partir do momento da publicação do módulo, você poderá assistir às videoaulas pelo computador, celular ou outro dispositivo conectado à Internet. Recomendamos que o acesso aos materiais e às tarefas seja realizado por meio de um computador/notebook, visto que alguns formatos de arquivos de apoio não são suportáveis em dispositivos móveis, por precisarem de softwares específicos.",
  },
];
export default function ThirdFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[hsl(0,0%,8%)] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="flex flex-col justify-start">
            <div className="text-white mb-10 flex items-start">
              <Image
                src="/icons/tild6231-3135-4837-b734-366435616333__ebac_logo_1.svg"
                alt="EBAC Logo"
                width={200}
                height={80}
              />
            </div>

            <p className="text-white text-lg md:text-xl leading-relaxed max-w-2xl">
              A EBAC é uma instituição inovadora de ensino superior em Artes
              Criativas e Tecnologia que oferece cursos online, além de
              programas presenciais e híbridos de especialização e graduação,
              validados internacionalmente.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const bgColor = colorMap[index];
              const isShortDescription = index === 1 || index === 3;
              const marginTopClass = isShortDescription ? "mt-0" : "mt-16";
              const marginBottomClass =
                index === 0 || index === 1 ? "-mb-10" : "";

              return (
                <div
                  key={index}
                  className={`${bgColor} rounded-xl p-10 h-[380px] ${marginTopClass} ${marginBottomClass} flex flex-col justify-between relative z-${
                    index === 1 || index === 3 ? 10 : 0
                  }`}
                >
                  <div className="text-black text-4xl md:text-5xl lg:text-5xl font-bold mb-6 whitespace-nowrap">
                    {stat.number}
                  </div>

                  <p className="text-black text-base md:text-lg leading-tight tracking-tight">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-60 px-4 my-20">
        {/* Título */}
        <div className="lg:w-1/6">
          <h1 className="text-5xl font-medium text-white">
            Perguntas Frequentes
          </h1>
        </div>

        {/* Lista de FAQs */}
        <div className="lg:w-3/5">
          <div className="space-y-0 border-t border-b border-[hsl(106,100%,52%)] border-opacity-50">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="border-b border-[hsl(106,100%,52%)] border-opacity-50 last:border-b-0"
              >
                {/* Botão do FAQ */}
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full py-6 text-left flex justify-between items-start 
                       transition-all duration-300 group hover:bg-[hsl(0,0%,11%)] px-4 rounded-lg "
                >
                  <div className="flex items-start space-x-4 md:space-x-6 flex-1 min-w-0">
                    <span className="text-white text-lg md:text-xl font-semibold text-left leading-tight break-words flex-1 ">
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
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[hsl(106,100%,52%)] transform -translate-y-1/2 group-hover:bg-[hsl(0,0%,8%)]"></div>
                        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-[hsl(106,100%,52%)] transform -translate-x-1/2 group-hover:bg-[hsl(0,0%,8%)]"></div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Conteúdo do FAQ */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "max-h-[2000px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 pt-2 px-4 ">
                    <div className="flex items-start space-x-4 md:space-x-6">
                      {/* Espaço vazio para alinhar com o número */}

                      <div className="flex-1 text-white ">{item.mensage}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
