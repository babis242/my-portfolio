function Contact() {
    return (
        <section id="contact" className="bg-gray-950 text-white py-20 px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Me contacter</h2>
            <p className="text-gray-400 max-w-md mx-auto mb-10">
                Tu as un projet en tête ou tu veux juste échanger? n'hésite pas à me contacter.
            </p>
            <div className="flex justify-center gap-6 flex-wrap">
                <a href="mailto:fredericmbamba@gmail.com" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    Email
                </a>
                <a href="https://github.com/babis242" target="_blank" rel="noreferrer" className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    GitHub
                </a>
                <a href="https://linkedin.com/in/babis242" target="_blank" rel="noreferrer" className="bg-hray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    LinkedIn
                </a>
            </div>
        </section>
    )
}

export default Contact;