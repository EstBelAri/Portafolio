export default function Navbar() {
    return (
        <header className="sticky top-0 bg-white shadow z-50">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                <h1 className="text-xl font-bold text-indigo-600">Esteban Beltrán Arias</h1>
                <ul className="flex gap-6 text-sm font-medium">
                    <li><a href="#about" className="hover:text-indigo-600">Acerca de</a></li>
                    <li><a href="#projects" className="hover:text-indigo-600">Proyectos</a></li>
                    <li><a href="#skills" className="hover:text-indigo-600">Habilidades</a></li>
                    <li><a href="#contact" className="hover:text-indigo-600">Contacto</a></li>
                </ul>
            </nav>
        </header>
    );
}