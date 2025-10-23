import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Ergonomia() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-green-50">
        <h1 className="text-4xl font-bold text-green-700 mb-6">Ergonomia</h1>
        <p className="text-lg text-gray-700 max-w-2xl mb-8">
          Assessoria ergonômica que visa prevenir DORTs e acidentes de trabalho, avaliando postos, projetos e equipamentos, conforme a NR-17.
        </p>
      </main>
      <Footer />
    </>
  );
}
