import React from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";


export default function Header() {
  const location = useLocation();
  const navItems = [
    { name: "Início", to: "hero" },
    { name: "Sobre", to: "about" },
    { name: "Serviços", to: "services" },
    { name: "Depoimentos", to: "reviews" },
    { name: "Contato", to: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-xl font-bold text-green-700">ErgoPro</h1>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <RouterLink
              key={item.to}
              to={item.to === "hero" ? "/" : `/${item.to}`}
              className={`text-gray-700 hover:text-green-700 ${
                location.pathname === (item.to === "hero" ? "/" : `/${item.to}`)
                  ? "font-bold"
                  : ""
              }`}
            >
              {item.name}
            </RouterLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
