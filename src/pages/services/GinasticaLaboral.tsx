
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function GinasticaLaboral() {
  return (
    <>
        <Header />
        <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-green-50">
          <h1 className="text-4xl font-bold text-green-700 mb-6">Ginástica Laboral</h1>
          <p className="text-lg text-gray-700 max-w-2xl">
            A ginástica laboral é uma prática essencial para promover a saúde e o bem-estar dos colaboradores no ambiente de trabalho. Consiste em uma série de exercícios físicos realizados durante o expediente, com o objetivo de prevenir lesões, reduzir o estresse e melhorar a postura. Nossa empresa oferece programas personalizados de ginástica laboral, adaptados às necessidades específicas de cada equipe, visando aumentar a produtividade e a satisfação dos funcionários.
          </p>
        </main>
        <Footer />
    </>
  )
}
