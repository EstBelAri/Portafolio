export default function About() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4">
                {/* Texto */}
                <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-6">Sobre mí</h3>
                    <p className="text-lg text-gray-600 mb-4">
                        Soy <span className="font-semibold text-indigo-600">Ingeniero de Sistemas</span> con más de <span className="font-semibold">4 años de experiencia</span> en el desarrollo y gestión de proyectos de software. Me especializo en el <span className="font-semibold">diseño de soluciones tecnológicas</span>, análisis de requerimientos y aseguramiento de la calidad.
                    </p>
                    <p className="text-lg text-gray-600 mb-4">
                        En el ámbito <span className="font-semibold">Front-end</span>, tengo experiencia en la construcción de interfaces modernas y eficientes con <span className="font-semibold">React, JavaScript ES6+, HTML5 y CSS3</span>. En el <span className="font-semibold">Back-end</span>, he trabajado con <span className="font-semibold">Node.js (Express), Spring Boot y Django</span>, integrando aplicaciones con bases de datos <span className="font-semibold">relacionales (MySQL, PostgreSQL)</span> y <span className="font-semibold">NoSQL (MongoDB, DynamoDB)</span>.
                    </p>
                    <p className="text-lg text-gray-600 mb-6">
                        Aplico buenas prácticas de desarrollo como <span className="font-semibold">DRY</span> y <span className="font-semibold">SOLID</span>, gestionando versiones con <span className="font-semibold">Git</span> de forma colaborativa. Estoy comprometido con la excelencia técnica y con aportar valor a través de proyectos que impacten positivamente en las organizaciones y usuarios.
                    </p>
                    <a href="https://www.linkedin.com/in/esteban-beltr%C3%A1n-arias-016810171/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition">
                        Conectar en LinkedIn
                    </a>
                </div>


                {/* Imagen o avatar */}
                <div className="flex justify-center">
                    <img src="/assets/about-avatar.jpg" alt="Foto perfil" className="rounded-2xl shadow-lg max-w-xs" />
                </div>
            </div>
        </section>
    );
}

