import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "./Services";

export default function Landing() {
    return (
        <div className="font-sans text-gray-800 gap-6">
            <Header />
            <Hero />
            <Services />
        </div>
    );
}