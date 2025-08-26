const projects = [
    {
        title: "Desarrollos CNC",
        description:
            "Aplicativos internos del Centro Nacional de Consultoría que incluyen gestor de personal, módulo de legalizaciones, gestor de estudios, agenda de proyectos entre otros. Desarrollados con backend en Django Rest Framework (DRF) y frontend en React con Material UI, desplegados en Google Cloud.",
        image: "/assets/projects/cnc.png",
        link: "https://legalizaciones.desarrolloscnc.com/coord-administrativo",
        tech: ["React", "MaterialUI", "Django Rest Framework"],
    },
    {
        title: "Sector Financiero",
        description:
            "Desarrollo de dashboards y aplicativos de inteligencia de negocios para la gestión de cobranzas de más de 50 entidades del sector financiero y real.",
        image: "/assets/projects/grafana.png",
        link: "#",
        tech: ["Javascript + JQuery", "ChartJS", "Java + Spring Boot", "Grafana", "Metabase"],
    },
    {
        title: "Proyectos Personales",
        description:
            "Creación de páginas web, landing pages y formularios personalizados para distintos negocios y ocasiones. Enfocados en diseño moderno, usabilidad y optimización para dispositivos móviles.",
        image: "/assets/projects/babyshower.png",
        link: "https://babyshowerjuliana-b3f23.web.app/?id=VjIPCjL6SepF5FcsBaLA",
        tech: ["React", "Firebase", "Django Rest Framework"],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-16 px-6 bg-gray-50">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Mis Proyectos
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition transform duration-300"
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-gray-600 mb-4">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="px-3 py-1 text-sm rounded-full bg-indigo-100 text-indigo-600">{t}</span>
                                ))}
                            </div>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
                            >
                                Ver
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
