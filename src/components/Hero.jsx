import video from "../assets/videoEditing.mp4";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-blue-50 via-white to-white" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Building{" "}
            <span className="text-blue-600">Digital Products</span>
            <br />
            That Scale{" "}
            <span className="text-blue-600">Globally</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            A US-based multinational IT company delivering cutting-edge digital
            products and services with strong operations in the UAE and India.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center
                         px-8 py-3 bg-blue-600 text-white rounded-xl font-medium
                         hover:bg-blue-700 transition"
            >
              Explore Our Services
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center
                         px-8 py-3 border border-gray-300 rounded-xl font-medium
                         hover:border-blue-600 hover:text-blue-600 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
        <div className="hidden md:flex justify-center">
          <div className="w-full max-w-md h-80 bg-white rounded-2xl shadow-lg overflow-hidden">
            <video
              src={video}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
