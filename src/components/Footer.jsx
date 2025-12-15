export default function Footer() {
  return (
    <footer className="relative bg-gray-50 text-gray-600 px-6 py-20 border-t border-gray-200">
      
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-3 gap-12">

        <div>
          <h3 className="text-2xl font-extrabold text-gray-900">
            Tech<span className="text-blue-600">Nova</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed max-w-sm">
            A US-based multinational IT company delivering digital products,
            SaaS solutions, and growth-driven services worldwide.
          </p>
          <p className="mt-4 text-sm font-medium">
            USA • UAE • India
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            {["About Us", "Services", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(" ", "")}`}
                  className="relative inline-block hover:text-blue-600 transition
                             after:absolute after:left-0 after:-bottom-1 after:h-0.5
                             after:w-0 after:bg-blue-600 after:transition-all
                             hover:after:w-full"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-5">
            Get in Touch
          </h4>
          <p className="text-sm">
            Email{" "}
            <a
              href="mailto:contact@technova.com"
              className="text-blue-600 hover:underline"
            >
              contact@technova.com
            </a>
          </p>
          <p className="mt-3 text-sm">
            Let’s build something great together.
          </p>
        </div>

      </div>
      <div className="mt-16 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} TechNova. All rights reserved.
      </div>

      <p className="mt-3 text-center text-xs text-gray-500">
        Video editing software animation by{" "}
        <a
          href="https://iconscout.com/contributors/faiyaz"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-blue-600"
        >
          Faiyaz Algur
        </a>{" "}
        on{" "}
        <a
          href="https://iconscout.com"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-blue-600"
        >
          IconScout
        </a>
      </p>

    </footer>
  );
}
