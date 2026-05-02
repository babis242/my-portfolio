const projects = [
    {
        id: 1,
        title: "Portfolio",
        desccritpion: "Mon portfolio personnel construit avec Vite, React et Tailwind CSS",
        technologies: ["React", "Tailwind", "Vite"],
        github: "https://github.com/babis242/portfolio"
    },
    {
        id: 2,
        title: "Projet 2",
        description: "Description courte de ce que fait ce projet.",
        technologies: ["React", "Node.js"],
        github: "https://github.com/tonusername/projet2"
    },
    {
        id: 3,
        title: "Projet 3",
        description: "Description courte de ce que fait ce projet.",
        technologies: ["JavaScript", "CSS"],
        github: "https://github.com/tonusername/projet3"
    }
]



function Projects() {
    return (
        <section id="projects" className="bg-gray-900 text-white py-20 px-6">
            <h2 className="text-3xl font-bold text-center lb-12">Mes projets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {projects.map((projects) => (
                    <div key={projects.id} className="bg-gray-800 rounded-xl p-6 flex flex-col gap-4 hover:bg-gray-700 transition-colors">
                        <h3 className="text-xl font-semibold">{projects.title}</h3>
                        <p className="text-gray-400 flex-1">{projects.desccritpion}</p>
                        <div className="flex flex-wrap gap-2">
                            {projects.technologies.map((tech) => (
                                <span key={tech} className="bg-blue-500/20 text-blue-400 text-sm px-3 py-1 rounded-full">
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <a href={projects.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                            Voir sur GitHub →
                        </a>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects;