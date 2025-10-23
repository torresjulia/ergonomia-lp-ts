import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Services from "../pages/Services";
import About from "../pages/About";
import Contact from "../pages/Contact";
import DefaultLayout from "../components/DefaultLayout";
import Reviews from "../components/Reviews";
// import ServicePage from "../pages/services/ServicePage";
import GinasticaLaboral from "../pages/services/GinasticaLaboral";
import Ergonomia from "../pages/services/Ergonomia";
import QuickMassage from "../pages/services/QuickMassage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <DefaultLayout>
            <Landing />
          </DefaultLayout>
        }
      />
      <Route
        path="/services"
        element={
          <DefaultLayout>
            <Services />
          </DefaultLayout>
        }
      />
      <Route
        path="/about"
        element={
          <DefaultLayout>
            <About />
          </DefaultLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <DefaultLayout>
            <Contact />
          </DefaultLayout>
        }
      />

      <Route
        path="/reviews"
        element={
          <DefaultLayout>
            <Reviews />
          </DefaultLayout>
        }
      />

      <Route path="/services/ginastica-laboral" element={<GinasticaLaboral />} />
      <Route path="/services/ergonomia" element={<Ergonomia />} />
      <Route path="/services/quick-massage" element={<QuickMassage />} />
    </Routes>
  );
}
