import { Link } from "react-router-dom";
import { services } from "../data/services";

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
        {services.map((s) => {
          const slug = s.title.toLowerCase().replace(/\s+/g, "-");
          return (
            <Link key={s.title} to={`/servicos/${slug}`}>
              <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
                <h4 className="text-xl font-semibold text-green-700 mb-2">
                  {s.title}
                </h4>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
