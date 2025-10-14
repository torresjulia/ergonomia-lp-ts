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
          {navItems.map((item) => {
            const path = item.to === "hero" ? "/" : `/${item.to}`;
            const isActive = location.pathname === path;

            return (
              <RouterLink
                key={item.to}
                to={path}
                className={`hover:text-green-700 transition-colors duration-200 ${
                  isActive
                    ? "text-green-700 font-bold"
                    : "text-gray-700"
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
