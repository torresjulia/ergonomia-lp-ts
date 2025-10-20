import React from "react";

export default function ContactSection() {
  return (
    <section id="contato" className="min-h-screen flex flex-col justify-center items-cente py-20 bg-green-50 px-6 text-center">
      <h3 className="text-3xl font-bold text-green-700 mb-8">Contato</h3>
      <p className="mb-6 text-lg text-gray-600">
        Entre em contato para agendar sua consulta ou solicitar uma proposta.
      </p>
      <form className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow space-y-4">
        <input
          type="text"
          placeholder="Seu nome"
          className="w-full border border-gray-300 p-3 rounded"
        />
        <input
          type="email"
          placeholder="Seu e-mail"
          className="w-full border border-gray-300 p-3 rounded"
        />
        <textarea
          placeholder="Mensagem"
          className="w-full border border-gray-300 p-3 rounded"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-green-700 text-white py-3 rounded hover:bg-green-800 transition"
        >
          Enviar mensagem
        </button>
      </form>
    </section>
  );
}
