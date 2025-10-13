import React from "react";

export default function Footer() {
  return (
    <footer className="bg-green-700 text-white py-6 text-center">
      <p>
        © {new Date().getFullYear()} ErgoPro - Todos os direitos reservados.
      </p>
    </footer>
  );
}
