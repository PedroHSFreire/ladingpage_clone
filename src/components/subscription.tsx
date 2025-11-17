import Image from "next/image";
import { useState } from "react";

export default function Subscription() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [fieldValues, setFieldValues] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleFocus = (field: string) => {
    setFocusedField(field);
  };

  const handleBlur = (field: string) => {
    if (!fieldValues[field as keyof typeof fieldValues]) {
      setFocusedField(null);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFieldValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <section
      id="subscription-section"
      className="bg-gradient-to-br from-black to-[hsl(129,35%,18%)] py-24 md:py-28 relative scroll-mt-20"
    >
      {/* ... resto do código do componente Subscription permanece igual ... */}
      <div className="max-w-6xl mx-auto px-4 lg:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Coluna da Esquerda - Informações */}
          <div className="text-center lg:text-left flex flex-col justify-start">
            <div className="mb-8">
              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Investimento
              </h1>

              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <p className="text-white text-xl md:text-2xl font-semibold">
                  Início: 24 de Novembro
                </p>
              </div>

              <p className="text-white text-lg md:text-xl max-w-md mx-auto lg:mx-0">
                Faça sua inscrição e ganhe o curso completo sem pagar nada
              </p>
            </div>
          </div>

          {/* Coluna da Direita - Formulário mais largo */}
          <div className="bg-white rounded-xl p-8 max-w-md mx-auto lg:mx-0 w-full">
            <div className="text-start mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Gratuito
              </h2>
            </div>

            <form className="space-y-6">
              {/* Campo Nome */}
              <div className="relative">
                <input
                  type="text"
                  value={fieldValues.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onFocus={() => handleFocus("name")}
                  onBlur={() => handleBlur("name")}
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 text-gray-900 placeholder-transparent focus:outline-none focus:border-[hsl(106,100%,52%)] transition-colors"
                />
                <label
                  className={`absolute left-4 text-gray-500 transition-all duration-200 pointer-events-none ${
                    focusedField === "name" || fieldValues.name
                      ? "top-1 text-xs transform -translate-y-2 bg-white px-2"
                      : "top-4 text-base"
                  }`}
                >
                  Nome
                </label>
              </div>

              {/* Campo Telefone */}
              <div className="relative">
                <input
                  type="tel"
                  value={fieldValues.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  onFocus={() => handleFocus("phone")}
                  onBlur={() => handleBlur("phone")}
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 text-gray-900 placeholder-transparent focus:outline-none focus:border-[hsl(106,100%,52%)] transition-colors"
                />
                <label
                  className={`absolute left-4 text-gray-500 transition-all duration-200 pointer-events-none ${
                    focusedField === "phone" || fieldValues.phone
                      ? "top-1 text-xs transform -translate-y-2 bg-white px-2"
                      : "top-4 text-base"
                  }`}
                >
                  +55 (00) 00000-0000
                </label>
              </div>

              {/* Campo E-mail */}
              <div className="relative">
                <input
                  type="email"
                  value={fieldValues.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onFocus={() => handleFocus("email")}
                  onBlur={() => handleBlur("email")}
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 text-gray-900 placeholder-transparent focus:outline-none focus:border-[hsl(106,100%,52%)] transition-colors"
                />
                <label
                  className={`absolute left-4 text-gray-500 transition-all duration-200 pointer-events-none ${
                    focusedField === "email" || fieldValues.email
                      ? "top-1 text-xs transform -translate-y-2 bg-white px-2"
                      : "top-4 text-base"
                  }`}
                >
                  E-mail
                </label>
              </div>

              {/* Checkbox Termos */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1 w-4 h-4 text-[hsl(106,100%,52%)] bg-white border-gray-300 rounded focus:ring-[hsl(106,100%,52%)]"
                />
                <label htmlFor="terms" className="text-gray-700 text-sm">
                  Eu li e aceito os{" "}
                  <span className="text-[hsl(106,100%,52%)] underline cursor-pointer">
                    termos e condições
                  </span>{" "}
                  do Político de Privacidade e Contrato de Prestação de Serviço
                </label>
              </div>

              {/* Botão de Inscrição */}
              <button
                type="submit"
                className="w-full bg-[hsl(106,100%,52%)] text-black font-bold py-4 px-6 rounded-lg hover:bg-[hsl(106,100%,45%)] transition-colors text-lg"
              >
                Inscreva-se
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Imagem posicionada mais para baixo */}
      <div className="absolute bottom-0 left-1/3 transform -translate-x-1/2 z-0 max-w-3xl">
        <Image
          src="/images/tild6134-3436-4630-a533-376364653838__price.png"
          alt="Subscribe"
          width={550}
          height={380}
          className="w-full h-auto"
          style={{ objectFit: "contain" }}
        />
      </div>
    </section>
  );
}
