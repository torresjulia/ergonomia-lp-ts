import { Link } from "react-router-dom";
// import { services } from "../data/services";

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="min-h-screen flex flex-col justify-center items-center py-20 bg-green-50 px-6"
    >
      <h3 className="text-3xl font-bold text-center text-green-700 mb-12">
        Soluções
      </h3>
      <div className="grid md:grid-cols-3 gap-8 container mx-auto">
        <Link to="/services/ginastica-laboral">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
            <h4 className="text-xl font-semibold text-green-700 mb-2">
              Ginástica Laboral
            </h4>
            <p className="text-gray-600">
              Sessões de alongamento e exercícios no ambiente de trabalho para
              reduzir o estresse e prevenir lesões.
            </p>
          </div>
        </Link>

        <Link to="/services/ergonomia">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
            <h4 className="text-xl font-semibold text-green-700 mb-2">
              Ergonomia
            </h4>
            <p className="text-gray-600">
              Assessoria ergonômica que visa prevenir DORTs e acidentes de
              trabalho.
            </p>
          </div>
        </Link>

        <Link to="/services/quick-massage">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
            <h4 className="text-xl font-semibold text-green-700 mb-2">
              Quick Massage
            </h4>
            <p className="text-gray-600">
              Massagem rápida e relaxante para aliviar tensões e melhorar o
              bem-estar durante o expediente.
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
}
