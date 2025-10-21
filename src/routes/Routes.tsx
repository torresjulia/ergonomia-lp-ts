import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Services from "../pages/Services";
import About from "../pages/About";
import Contact from "../pages/Contact";
import DefaultLayout from "../components/DefaultLayout";
import Reviews from "../components/Reviews";
import ServicePage from "../pages/services/ServicePage";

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

      <Route path="/services/:slug" element={<ServicePage />} />
      <Route path="/services/:slug" element={<ServicePage />} />
      <Route path="/services/:slug" element={<ServicePage />} />
    </Routes>
  );
}
