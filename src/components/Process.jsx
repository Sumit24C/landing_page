import { motion } from "framer-motion";

const stepVariants = {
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

export default function Process() {
    const steps = [
        {
            title: "Discover & Plan",
            desc: "Understand goals, requirements, and define the project roadmap.",
        },
        {
            title: "Design & Prototype",
            desc: "Create intuitive designs and interactive prototypes.",
        },
        {
            title: "Develop & Test",
            desc: "Build scalable solutions and ensure quality through testing.",
        },
        {
            title: "Launch & Scale",
            desc: "Deploy, monitor, and scale the product for growth.",
        },
    ];

    return (
        <section className="py-24 bg-gray-50 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl font-extrabold tracking-tight">
                        How <span className="text-blue-600">We Work</span>
                    </h2>
                    <p className="mt-6 text-lg text-gray-600">
                        A simple, transparent process that ensures quality and consistency
                        at every stage.
                    </p>
                </div>

                <div className="mt-16 grid md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            custom={index}
                            variants={stepVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.2 },
                            }}
                            className="bg-white p-8 rounded-2xl border border-gray-200
                         hover:border-blue-600 hover:shadow-md transition-all"
                        >
                            <span className="inline-flex items-center justify-center w-10 h-10
                               rounded-full bg-blue-600 text-white font-semibold">
                                {index + 1}
                            </span>

                            <h3 className="mt-4 font-semibold text-lg">
                                {step.title}
                            </h3>

                            <p className="mt-2 text-sm text-gray-600">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
