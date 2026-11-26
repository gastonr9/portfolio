import sublimo from "../../assets/images/sublimo-project.webp";
import sublimoMobile from "../../assets/images/sublimo-project-mobile.webp";
import promarket from "../../assets/images/promarket-project.webp";
import promarketMobile from "../../assets/images/promarket-project-mobile.webp";
export const Projects = () => {
  return (
    <section
      id="proyectos"
      aria-labelledby="projects-title"
      className="items-center justify-center pt-25"
    >
      <div className=" max-w-5xl  mx-auto px-4">
        <h2 id="projects-title" className="flex items-center mb-6 text-3xl font-semibold gap-x-1 text-black/80 dark:text-white ">
          <svg
            aria-hidden="true"
            focusable="false"
            className="size-6"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m8 8l-4 4l4 4m8 0l4-4l-4-4m-2-3l-4 14"
            />
          </svg>
          Proyectos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex h-full flex-col p-6 rounded-xl border border-black/10 hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
            <h3 className="text-xl font-bold mb-2">Sublimo App</h3>
            <p className="mb-4 md:min-h-[10.5rem]">
              Sublimo es una plataforma web interactiva pensada para visualizar
              diseños personalizados sobre productos como remeras, buzos, gorras
              y llaveros. El proyecto permite previsualizar en tiempo real los
              cambios de color, fondo, texto e imágenes, y ofrece una experiencia
              más clara para clientes y marcas que quieren ver una muestra de su
              producto antes de producirlo.
            </p>
            <div className="flex min-h-16 flex-wrap content-start gap-2 mb-4">
              {["ReactJs", "Vite", "TailwindCSS", "TypeScript", "PostgreSQL"].map(
                (tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-700 dark:text-blue-300 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                    "
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
            <div className="mt-auto flex justify-between items-end gap-4">
              <a
                href="https://sublimo-app.vercel.app/"
                className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 transition-colors my-4"
              >
                Ver Proyecto →
              </a>

              <a href="https://sublimo-app.vercel.app/">
                <img
                  src={sublimo}
                  srcSet={`${sublimoMobile} 360w, ${sublimo} 416w`}
                  sizes="(min-width: 768px) 208px, 179px"
                  alt="Vista previa de la aplicación Sublimo"
                  width="416"
                  height="260"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[8/5] w-52 rounded-xl object-cover"
                />
              </a>
            </div>
          </div>
          <div className="flex h-full flex-col p-6 rounded-xl border border-black/10 hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
            <h3 className="text-xl font-bold mb-2">Promarket Logística</h3>
            <p className="mb-4 md:min-h-[10.5rem]">
              Plataforma web de logística mayorista para kioscos, almacenes y
              comercios. Incluye un catálogo con búsqueda y filtros, un panel
              administrativo para gestionar productos y categorías, importación
              y exportación de Excel, y pedidos directos por WhatsApp.
            </p>
            <div className="flex min-h-16 flex-wrap content-start gap-2 mb-4">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "Tailwind CSS",
                "NextAuth.js",
                "Zod",
                "SheetJS",
              ].map((tech, key) => (
                <span
                  key={key}
                  className="bg-blue-500/10 text-blue-700 dark:text-blue-300 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                    "
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-auto flex justify-between items-end gap-4">
              <a
                href="https://promarket-logistica.vercel.app/"
                className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 transition-colors my-4"
              >
                Ver Proyecto →
              </a>

              <a href="https://promarket-logistica.vercel.app/">
                <img
                  src={promarket}
                  srcSet={`${promarketMobile} 360w, ${promarket} 416w`}
                  sizes="(min-width: 768px) 208px, 179px"
                  alt="Vista previa del sitio web de Promarket Logística"
                  width="416"
                  height="260"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[8/5] w-52 rounded-xl object-cover"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
