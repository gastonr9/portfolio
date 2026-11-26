import { useState, useEffect, useRef } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("theme");
    return savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : "system";
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const useDarkTheme =
      theme === "dark" || (theme === "system" && systemTheme.matches);
    document.documentElement.classList.toggle("dark", useDarkTheme);

    if (theme !== "system") {
      return;
    }

    const handleSystemThemeChange = (event) => {
      document.documentElement.classList.toggle("dark", event.matches);
    };

    systemTheme.addEventListener("change", handleSystemThemeChange);
    return () =>
      systemTheme.removeEventListener("change", handleSystemThemeChange);
  }, [theme]);

  const applyTheme = (selectedTheme) => {
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const useDarkTheme =
      selectedTheme === "dark" ||
      (selectedTheme === "system" && systemPrefersDark);
    document.documentElement.classList.toggle("dark", useDarkTheme);
    window.localStorage.setItem("theme", selectedTheme);
  };

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    setIsMenuOpen(false);
  };

  return (
    <div
      className="relative transition text-gray-600 dark:text-white py-2 pr-0.5"
      ref={menuRef}
    >
      <button
        ref={toggleButtonRef}
        type="button"
        aria-label="Cambiar tema"
        aria-expanded={isMenuOpen}
        aria-controls="theme-menu"
        className="flex min-h-11 min-w-11 items-center justify-center rounded-full transition hover:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 motion-reduce:transform-none"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        {theme === "light" && (
          <svg
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="transition-all"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 18a6 6 0 1 0 0-12a6 6 0 0 0 0 12m10-6h1M12 2V1m0 22v-1m8-2l-1-1m1-15l-1 1M4 20l1-1M4 4l1 1m-4 7h1"
            />
          </svg>
        )}

        {theme === "dark" && (
          <svg
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="transition-all"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 11.507a9.493 9.493 0 0 0 18 4.219c-8.507 0-12.726-4.22-12.726-12.726A9.49 9.49 0 0 0 3 11.507"
            />
          </svg>
        )}

        {theme === "system" && (
          <svg
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="transition-all"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2 21h15m4 0h1"
                strokeWidth="2"
              />
              <path d="M2 16.4V3.6a.6.6 0 0 1 .6-.6h18.8a.6.6 0 0 1 .6.6v12.8a.6.6 0 0 1-.6.6H2.6a.6.6 0 0 1-.6-.6Z" />
            </g>
          </svg>
        )}
      </button>

      <div
        id="theme-menu"
        role="group"
        aria-label="Tema de color"
        hidden={!isMenuOpen}
        className="absolute top-12 right-0 min-w-[8rem] rounded-md border border-gray-200 bg-white p-1 text-sm text-gray-800 shadow-lg dark:border-gray-500/20 dark:bg-gray-900 dark:text-white"
      >
        {[
          ["light", "Claro"],
          ["dark", "Oscuro"],
          ["system", "Sistema"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={theme === value}
            className="flex min-h-11 w-full items-center rounded-sm px-2 py-1.5 text-left hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 dark:hover:bg-gray-700"
            onClick={() => toggleTheme(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeToggle;
