import React, { useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import  Hamburguer  from "../assets/icons/Hamburguer";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Início", to: "hero" },
    { name: "Sobre", to: "about" },
    { name: "Soluções", to: "services" },
    { name: "Depoimentos", to: "reviews" },
    { name: "Contato", to: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-xl font-bold text-green-700">ErgoPro</h1>

        <button
          className="md:hidden focus:outline-none text-green-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Hamburguer/>
        </button>

        <div
          className={`
            flex-col md:flex-row md:flex gap-6 
            absolute md:static top-full left-0 w-full md:w-auto bg-white shadow-md md:shadow-none
            transition-all duration-300 ease-in-out
            ${isMenuOpen ? "flex justify-center" : "hidden md:flex"}
          `}
        >

          {navItems.map((item) => {
            const path = item.to === "hero" ? "/" : `/${item.to}`;
            const isActive = location.pathname === path;

            return (
              <RouterLink
                key={item.to}
                to={path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-6 py-3 md:px-0 md:py-0 hover:text-green-700 transition-colors duration-200 ${
                  isActive ? "text-green-700 font-bold" : "text-gray-700"
                }`}
              >
                {item.name}
              </RouterLink>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
