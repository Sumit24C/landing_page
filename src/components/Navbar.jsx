export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-lg border-b border-gray-200 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#home" className="text-2xl font-extrabold tracking-tight">
                    Tech<span className="text-blue-600">Nova</span>
                </a>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {["Services", "About", "Contact"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="relative text-gray-700 hover:text-blue-600 transition
              after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5
              after:bg-blue-600 after:transition-all hover:after:w-full"
                        >
                            {item}
                        </a>
                    ))}
                    <button className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        Get Quote
                    </button>
                </div>
            </div>
        </nav>
    );
}
