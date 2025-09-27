import { useEffect } from "react";
import { Link } from "react-scroll";
import { services } from "./data/services";

export default function App() {
  useEffect(() => {
    document.title = "Ergonomia Profissional";
  }, []);

  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
        <nav className="container mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-xl font-bold text-green-700">ErgoPro</h1>
          <div className="flex gap-6">
            {[
              { name: "Início", to: "hero" },
              { name: "Sobre", to: "sobre" },
              { name: "Serviços", to: "servicos" },
              { name: "Depoimentos", to: "depoimentos" },
              { name: "Contato", to: "contato" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                duration={600}
                offset={-70}
                className="cursor-pointer hover:text-green-700"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="hero"
        className="h-screen flex flex-col justify-center items-center bg-green-50 text-center px-6"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
          Cuidando da sua saúde no trabalho
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-6">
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

      {/* Sobre */}
      <section id="sobre" className="py-20 bg-white container mx-auto px-6">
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
            trabalho mais seguros e confortáveis, prevenindo lesões e aumentando
            a produtividade.
          </p>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 bg-green-50 px-6">
        <h3 className="text-3xl font-bold text-center text-green-700 mb-12">
          Serviços
        </h3>
        <div className="grid md:grid-cols-3 gap-8 container mx-auto">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h4 className="text-xl font-semibold text-green-700 mb-2">
                {s.title}
              </h4>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-white px-6">
        <h3 className="text-3xl font-bold text-center text-green-700 mb-12">
          Depoimentos
        </h3>
        <div className="grid md:grid-cols-2 gap-8 container mx-auto">
          <blockquote className="p-6 bg-green-50 rounded-2xl shadow">
            "Graças à consultoria de ergonomia, reduzimos em 40% os afastamentos
            por dores musculares." — Empresa X
          </blockquote>
          <blockquote className="p-6 bg-green-50 rounded-2xl shadow">
            "Excelente profissional, atencioso e com soluções práticas." —
            Cliente Y
          </blockquote>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-green-50 px-6 text-center">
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

      {/* Footer */}
      <footer className="bg-green-700 text-white py-6 text-center">
        <p>
          © {new Date().getFullYear()} ErgoPro - Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
