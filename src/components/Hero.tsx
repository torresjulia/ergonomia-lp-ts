import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="h-screen flex flex-col justify-center items-center bg-green-50 text-center px-6"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
        Cuidando da sua saúde no trabalho
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-24">
        Consultoria em ergonomia para empresas e profissionais. Ambiente de
        trabalho saudável é sinônimo de produtividade.
      </p>
      <a
        href="#contato"
        className="bg-green-700 text-white px-6 py-3 rounded-full hover:bg-green-800 transition"
      >
        Agende uma consulta
      </a>
    </section>
  );
}

