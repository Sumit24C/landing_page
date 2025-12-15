import { motion } from "framer-motion";

const cardVariants = {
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

export default function WhyUs() {

    const points = [
        {
            title: "Global Delivery Model",
            desc: "Operations across the USA, UAE, and India for reliable global support.",
        },
        {
            title: "End-to-End Services",
            desc: "From design to development and marketing under one roof.",
        },
        {
            title: "Scalable & Secure",
            desc: "Solutions built to grow with your business securely.",
        },
        {
            title: "Performance Driven",
            desc: "Focused on speed, quality, and measurable outcomes.",
        },
        {
            title: "Expert Team",
            desc: "Experienced designers, developers, and strategists.",
        },
    ];

    return (
        <section className="py-24 px-6 bg-white">
            <div className="max-w-6xl mx-auto">

                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl font-extrabold tracking-tight">
                        Why <span className="text-blue-600">Choose Us</span>
                    </h2>
                    <p className="mt-6 text-lg text-gray-600">
                        What sets us apart as a trusted digital technology partner.
                    </p>
                </div>

                <div className="mt-16 grid md:grid-cols-3 gap-8">

                    {points.slice(0, 3).map((point, index) => (
                        <motion.div
                            key={point.title}
                            custom={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            className="p-8 bg-gray-50 rounded-2xl border border-gray-200
                         hover:border-blue-600 hover:shadow-md transition-all"
                        >
                            <h3 className="font-semibold text-lg mb-2">
                                {point.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {point.desc}
                            </p>
                        </motion.div>
                    ))}

                    <div className="md:col-span-3 flex justify-center">
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
                            {points.slice(3).map((point, index) => (
                                <motion.div
                                    key={point.title}
                                    custom={index + 3}
                                    variants={cardVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                                    className="p-8 bg-gray-50 rounded-2xl border border-gray-200
                             hover:border-blue-600 hover:shadow-md transition-all"
                                >
                                    <h3 className="font-semibold text-lg mb-2">
                                        {point.title}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {point.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
