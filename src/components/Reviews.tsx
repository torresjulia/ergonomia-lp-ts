import React from "react";

export default function Reviews() {
  return (
    <section id="depoimentos" className="min-h-screen flex flex-col justify-center items-cente py-20 bg-white px-6">
      <h3 className="text-3xl font-bold text-center text-green-700 mb-12">
        Depoimentos
      </h3>
      <div className="grid md:grid-cols-2 gap-8 container mx-auto">
        <blockquote className="p-6 bg-green-50 rounded-2xl shadow">
          "Graças à consultoria de ergonomia, reduzimos em 40% os afastamentos
          por dores musculares." — Empresa X
        </blockquote>
        <blockquote className="p-6 bg-green-50 rounded-2xl shadow">
          "Excelente profissional, atencioso e com soluções práticas." — Cliente
          Y
        </blockquote>
      </div>
    </section>
  );
}
