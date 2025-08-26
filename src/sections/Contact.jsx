export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center px-4">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Contacto</h3>
                <p className="text-lg text-gray-600 mb-6">
                    ¿Quieres trabajar conmigo o tienes alguna pregunta? ¡Hablemos!
                </p>
                <form className="space-y-4 max-w-md mx-auto">
                    <input type="text" placeholder="Nombre" className="w-full p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    <input type="email" placeholder="Correo" className="w-full p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    <textarea placeholder="Mensaje" rows="4" className="w-full p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
                    <button type="submit" className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition w-full">
                        Enviar mensaje
                    </button>
                </form>
            </div>
        </section>
    );
}