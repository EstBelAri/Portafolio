export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 text-sm py-6 mt-10">
            <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
                <p>© {new Date().getFullYear()} Esteban Beltrán Arias. Todos los derechos reservados.</p>
                <div className="flex gap-4">
                    <a href="https://github.com/EstBelAri" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
                    <a href="https://www.linkedin.com/in/esteban-beltr%C3%A1n-arias-016810171/" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
                </div>
            </div>
        </footer>
    );
}