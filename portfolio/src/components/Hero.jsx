function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gray-950 text-white px-6 pt-16">
            <h1 className="text-5xl font-bold mb-4">
                Salut, je suis <span className="text-blue-400">MBA MBA Frédéric</span>
            </h1>
            <p className="text-xl text-gray-400 maw-w-xl mb-8">
                Développeur web passioné par la création d'interfaces modernes et performantes
            </p>

            <a href="#projets" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                Voir mes projets
            </a>
        </section>
    )
}

export default Hero;