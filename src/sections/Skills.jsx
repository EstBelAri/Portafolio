export default function Skills() {
    const skills = {
        Frontend: ["HTML5", "CSS3", "JavaScript ES6+", "React"],
        Backend: ["Node.js", "Express", "Java", "Spring Boot", "Django Rest Framework", "Fast API", "Flask"],
        Herramientas: ["AWS (EC2, Lambda, S3)", "Git", "Vite", "Docker", "Kubernetes", "Google Cloud"],
        "Bases de Datos": ["PostgreSQL", "MySQL", "DynamoDB", "MongoDB"]

    };


    return (
        <section id="skills" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-3">
                <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Habilidades</h3>
                <div className="grid md:grid-cols-4 gap-8 text-center">
                    {Object.entries(skills).map(([category, items], idx) => (
                        <div key={idx} className="bg-gray-50 shadow rounded-2xl p-6">
                            <h4 className="text-xl font-semibold text-gray-800 mb-4">{category}</h4>
                            <ul className="space-y-2">
                                {items.map((skill, i) => (
                                    <li key={i} className="text-gray-600">{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}