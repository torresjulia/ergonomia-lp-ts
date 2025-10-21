import React from "react";
import logo from "../assets/logo.png";

export default function AboutSection() {
  return (
    <section id="sobre" className="min-h-screen py-20 flex flex-col justify-center items-center bg-white container mx-auto px-6">
      <h3 className="text-3xl font-bold text-center text-green-700 mb-8">
        Sobre nós
      </h3>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <img
          src={logo}
          alt="Profissional"
          className="w-64 mx-auto mb-6 md:mb-0"
        />
        <p className="text-lg text-gray-600">
          Somos uma consultoria especializada em ergonomia para
          empresas de diversos setores. Nosso objetivo é promover ambientes de
          trabalho mais seguros e confortáveis, prevenindo lesões e aumentando a
          produtividade.
        </p>
      </div>
    </section>
  );
}
