# ErgoPro - Landing Page Profissional de Ergonomia

## Description

This project is a **landing page for an ergonomics professional**, built with **React**, **TypeScript**, **Tailwind CSS** and **React Router**.
All main sections are separated into individual pages with real routes.

---

## Funcionalidades

- Navigation via React Router between pages:
  - `/` → Landing (complete home page)
  - `/about` → About
  - `/services` → Services
  - `/reviews` → Reviews
  - `/contact` → Contact
- Hero section with main call-to-action
- About, Services, Testimonials, and Contact sections
- Consistent footer across all pages
- Responsive design (desktop and mobile)
- Reusable and modularized components

---

## Project Structure

src/
├── components/ # Reusable components (Header, Footer, Hero, etc.)
├── pages/ # Site pages (Landing, About, Services, Contact)
├── routes/ # React Router configuration
├── data/ # Mock data (e.g., services)
├── App.tsx
├── main.tsx
└── index.css