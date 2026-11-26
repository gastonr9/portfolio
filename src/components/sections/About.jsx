export const About = () => {
  const frontendSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Tailwind CSS",
    "Figma",
  ];
  const backendSkills = ["Node.js", "Java", "MySQL", "PHP", "REST APIs"];
  const designSkills = [
    "WordPress",
    "WooCommerce",
    "Elementor",
    "Adobe Illustrator",
    "Photoshop",
    "CorelDraw",
    "Blender",
    "3D",
  ];
  const officeSkills = [
    "Microsoft Excel",
    "Microsoft Word",
    "Windows",
    "Internet / Comunicaciones por internet",
  ];
  const softSkills = [
    "Gestión del tiempo",
    "Orientación al logro",
    "Resolución de problemas",
    "Trabajo en equipo",
    "Pensamiento positivo",
    "Capacidad de asesorar",
  ];

  return (
    <section
      id="sobre-mi"
      data-section="sobre-mi"
      aria-labelledby="about-title"
      className="flex  max-w-5xl  mx-auto 
        h-full relative pt-25 pb-60"
    >
      <div className=" mx-auto px-4">
        <h2 id="about-title" className="flex items-center mb-6 text-3xl font-semibold gap-x-1 text-black/80 dark:text-white ">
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
              d="M15 9h3m-3 3h3m-3 3h3m-6 1c-.306-.613-.933-1-1.618-1H7.618c-.685 0-1.312.387-1.618 1M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1m7 5a2 2 0 1 1-4 0a2 2 0 0 1 4 0"
            />
          </svg>
          Sobre mí
        </h2>
        <div className=" p-6 rounded-xl border border-black/10 hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition ">
          <p className=" mb-6">
            Soy un desarrollador con enfoque en frontend y diseño digital, con
            experiencia combinando desarrollo web, personalización de productos,
            soporte técnico y atención al cliente. Me interesa crear soluciones
            funcionales y visualmente claras, adaptadas a cada negocio y
            orientadas a mejorar la experiencia del usuario.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              "Adaptabilidad",
              "Aprendizaje continuo",
              "IA aplicada al diseño",
              "Trabajo en equipo",
            ].map((skill) => (
              <span
                key={skill}
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-3 py-1 rounded-full text-sm border border-black/5 dark:border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all h-full flex flex-col min-h-[260px]">
              <h3 className="text-xl font-bold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2 content-start">
                {frontendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all h-full flex flex-col min-h-[260px]">
              <h3 className="text-xl font-bold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2 content-start">
                {backendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all h-full flex flex-col min-h-[260px]">
              <h3 className="text-xl font-bold mb-4">Diseño & CMS</h3>
              <div className="flex flex-wrap gap-2 content-start">
                {designSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all h-full flex flex-col min-h-[260px]">
              <h3 className="text-xl font-bold mb-4">Ofimática & Soft skills</h3>
              <div className="flex flex-wrap gap-2 content-start">
                {[...officeSkills, ...softSkills].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-xl border border-black/10 hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
            <h3 className="flex  mb-6 text-xl font-semibold gap-x-3 text-black/80 dark:text-white ">
              <svg
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                width="27"
                height="27"
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="m3.786 9.5l9 4.5l9-4.5l-9-4.5zm0 0V17m3-6v6.222c0 .348 2 1.778 6 1.778s6-1.374 6-1.778V11"
                />
              </svg>
              Educación
            </h3>
            <div className=" space-y-2 text-gray-800 dark:text-white">
              <div>
                <h4 className="font-semibold">
                  Técnico Superior en Desarrollo de Software
                </h4>
                <p>Instituto de Estudios Superiores de Santa Fe (2021)</p>
              </div>
              <div>
                <h4 className="font-semibold">Bachiller en Economía y Administración</h4>
                <p>Escuela Superior de Comercio Domingo Guzmán Silva (2012)</p>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-xl border border-black/10 hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
            <h3 className="flex  mb-6 text-xl font-semibold gap-x-3 text-black/80 dark:text-white ">
              <svg
                aria-hidden="true"
                focusable="false"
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
                  d="M8 7H5a2 2 0 0 0-2 2v4m5-6h8M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m0 0h3a2 2 0 0 1 2 2v4m0 0v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6m18 0s-4 2-9 2s-9-2-9-2m9-2h.01"
                />
              </svg>
              Experiencia laboral
            </h3>
            <div className="space-y-4 text-gray-800 dark:text-white">
              <div>
                <h4 className="font-semibold">
                  Serfe | Desarrollador Fullstack WordPress (Octubre 2025 - Julio 2026)
                </h4>
                <p>
                  Desarrollo y mantenimiento de sitios y aplicaciones web sobre
                  WordPress, implementación y personalización de plugins, temas y
                  funcionalidades a medida, optimización de rendimiento, seguridad y
                  experiencia de usuario, y uso de IA para acelerar desarrollo y
                  resolución de problemas.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">
                  Sublimo y Krabi Drugstore | Editor y diseñador digital (2017 - actualidad)
                </h4>
                <p>
                  Gestión de proyectos de diseño digital y personalización de
                  productos, creación de contenido para redes sociales y digitalización
                  de ilustraciones, optimizando procesos creativos con IA.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">
                  Salas Inmobiliaria | Pasantía Soporte de Sistemas (2019)
                </h4>
                <p>
                  Migración de datos de contratos de COBOL a .NET, desarrollo de una
                  herramienta de digitalización de datos y apoyo en la transición
                  tecnológica para mejorar la accesibilidad y usabilidad de la
                  información inmobiliaria.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">
                  DevTeam | Desarrollador Web (práctica) (2018)
                </h4>
                <p>
                  Desarrollo y personalización de sitios web en WordPress,
                  optimización de interfaces y adaptación de diseño responsivo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
