import React from "react";

export default function AboutSection() {
  return (
    <section id="sobre" className="min-h-screen py-20 flex flex-col justify-center items-center bg-white container mx-auto px-6">
      <h3 className="text-3xl font-bold text-center text-green-700 mb-8">
        Sobre mim
      </h3>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://via.placeholder.com/400x300"
          alt="Profissional"
          className="rounded-2xl shadow"
        />
        <p className="text-lg text-gray-600">
          Sou especialista em ergonomia com experiência em consultoria para
          empresas de diversos setores. Meu objetivo é promover ambientes de
          trabalho mais seguros e confortáveis, prevenindo lesões e aumentando a
          produtividade.
        </p>
      </div>
    </section>
  );
}
