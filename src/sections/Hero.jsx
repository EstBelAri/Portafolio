export default function Hero() {
    return (
        <section
      className="min-h-screen flex flex-col justify-center items-center text-center px-4 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <div className="relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
          Hola, soy <span className="text-indigo-400">Esteban Beltrán</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-6">
          Desarrollador de Software especializado en Frontend y Backend. Actualmente, estoy enfocado en la creación de proyectos usando tecnologías modernas.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition"
          >
            Ver proyectos
          </a>
          <a
            href="/cv.pdf"
            className="px-6 py-3 rounded-2xl border border-indigo-400 text-indigo-400 font-medium hover:bg-indigo-50 transition"
          >
            Descargar CV
          </a>
        </div>
      </div>
    </section>
    );
}