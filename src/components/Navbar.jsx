import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("#proyectos, #sobre-mi")
    );
    let frame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        const current = sections
          .filter((section) => section.getBoundingClientRect().top <= 120)
          .at(-1)?.id ?? "";
        setActiveSection(current);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <header className="fixed top-0 z-10 flex items-center justify-center w-full mx-auto mt-2">
      <nav
        aria-label="Navegación principal"
        className={`flex px-3 text-sm font-medium rounded-full text-gray-600 dark:text-gray-200 justify-center items-center ${
          scrolled ? "shadow-lg backdrop-blur-sm" : ""
        }`}
      >
        <a
          href="#inicio"
          aria-label="Gastón Rodríguez, inicio"
          className="relative block px-2 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <span aria-hidden="true" className="hidden md:inline text-gray-600 dark:text-white">
            Gastón<span className="text-blue-700 dark:text-blue-300">.Rodriguez</span>
          </span>
          <span aria-hidden="true" className="md:hidden">
            G<span className="text-blue-700 dark:text-blue-300">.R</span>
          </span>
        </a>
        <span aria-hidden="true" className="md:w-30"></span>
        <a
          href="#proyectos"
          aria-current={activeSection === "proyectos" ? "location" : undefined}
          className={`relative block px-2 py-2 transition ${
            activeSection === "proyectos"
              ? "text-blue-700 dark:text-blue-300"
              : "hover:text-blue-700 dark:hover:text-blue-300"
          } focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700`}
        >
          Proyectos
        </a>
        <a
          href="#sobre-mi"
          aria-current={activeSection === "sobre-mi" ? "location" : undefined}
          className={`relative block px-2 py-2 transition ${
            activeSection === "sobre-mi"
              ? "text-blue-700 dark:text-blue-300"
              : "hover:text-blue-700 dark:hover:text-blue-300"
          } focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700`}
        >
          Sobre mí
        </a>
        <a
          href="mailto:gastonhr.contacto@gmail.com"
          className="relative block px-2 py-2 transition hover:text-blue-700 dark:hover:text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          Contacto
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
};
