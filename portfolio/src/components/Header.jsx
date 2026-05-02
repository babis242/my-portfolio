function Header() {
    return (
        <header className="fixed top-0 left-0 w-full bg-gray-900 text-white px-8 py-4 flex justify-between items-center z-50">
            <span className="text-xl font-bold">Mon portfolio</span>
            <nav className="flex gap-6">
                <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
                <a href="#contact" className="hover:text-blue-400">Contact</a>
            </nav>
        </header>
    )
}

export default Header;