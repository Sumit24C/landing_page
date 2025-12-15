import { motion } from "framer-motion";

const serviceVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.12,
            duration: 0.5,
            ease: "easeOut",
        },
    }),
};

export default function Services() {

    const services = [
        {
            title: "Creative & Design",
            description:
                "Engaging visuals and experiences that connect brands with audiences.",
            items: [
                "Video Editing",
                "Video Animation",
                "3D Design",
                "Animation",
                "Web Design",
            ],
        },
        {
            title: "Development & Engineering",
            description:
                "Scalable, secure, and high-performance digital solutions.",
            items: [
                "Web Development",
                "SaaS Development",
                "Android Development",
            ],
        },
        {
            title: "Marketing & Growth",
            description:
                "Data-driven strategies to increase reach, visibility, and conversions.",
            items: [
                "Email Marketing",
                "Search Engine Optimization (SEO)",
            ],
        },
    ];

    return (
        <section
            id="services"
            className="py-24 px-6 bg-linear-to-b from-white to-gray-50"
        >
            <div className="max-w-7xl mx-auto">

                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl font-extrabold tracking-tight">
                        Our <span className="text-blue-600">Services</span>
                    </h2>
                    <p className="mt-6 text-lg text-gray-600">
                        End-to-end digital services designed to help businesses grow,
                        innovate, and scale globally.
                    </p>
                </div>

                <div className="mt-16 grid md:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            custom={index}
                            variants={serviceVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.01,
                                transition: { duration: 0.1 },
                            }}
                            className="relative p-8 bg-white rounded-2xl border border-gray-200
                         hover:border-blue-600 hover:shadow-md transition-all"
                        >
                            <h3 className="text-xl font-semibold mb-2">
                                {service.title}
                            </h3>

                            <p className="text-sm text-gray-500 mb-6">
                                {service.description}
                            </p>

                            <ul className="space-y-3 text-gray-700 text-sm">
                                {service.items.map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <span className="text-blue-600">●</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
