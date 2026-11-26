import { Navbar } from "./components/Navbar";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-blue-800 focus:shadow-lg dark:focus:bg-gray-900 dark:focus:text-white"
      >
        Saltar al contenido principal
      </a>
      <div
        aria-hidden="true"
        className="absolute bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(217,216,255,0.5),rgba(255,255,255,0.9))] bg-gray-50 bottom-0 dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] dark:bg-gray-950 min-h-screen top-0 w-full z-[-2]"
      ></div>
      <Navbar />
      <main id="main-content" tabIndex="-1" className="px-4">
        <Home />
        <Projects />
        <About />
      </main>
    </>
  );
}

export default App;
