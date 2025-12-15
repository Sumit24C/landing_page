import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gray-50 text-center"
    >
      <div className="max-w-4xl mx-auto">
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900"
        >
          Let’s Build Something Exceptional Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          viewport={{ once: true }}
          className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Get a free consultation for your next digital product, SaaS platform,
          or growth-focused solution.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.2 }}
          className="mt-10 px-10 py-4 bg-blue-600 text-white font-semibold
                     rounded-xl hover:bg-blue-700 transition"
        >
          Contact Us
        </motion.button>

      </div>
    </section>
  );
}
