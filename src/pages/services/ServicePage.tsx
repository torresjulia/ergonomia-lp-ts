import { useParams } from "react-router-dom";
import { services } from "../../data/services";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();

  const service = services.find(
    (s) => s.title.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!service) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <h2>Serviço não encontrado</h2>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-green-50">
        <h1 className="text-4xl font-bold text-green-700 mb-6">{service.title}</h1>
        <p className="text-lg text-gray-700 max-w-2xl">{service.desc}</p>
      </main>
      <Footer />
    </>
  );
}
