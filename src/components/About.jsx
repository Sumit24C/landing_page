export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight">
            Who <span className="text-blue-600">We Are</span>
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            A global technology partner focused on building reliable, scalable,
            and performance-driven digital solutions.
          </p>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          
          <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold mb-3">Global Presence</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We are a US-based multinational IT company with strong operational
              teams across the UAE and India, delivering solutions worldwide.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold mb-3">What We Do</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our expertise spans digital product development, SaaS platforms,
              web and mobile solutions, and creative digital experiences.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold mb-3">Our Approach</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We combine design thinking, modern engineering, and data-driven
              marketing to help businesses scale with confidence.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
