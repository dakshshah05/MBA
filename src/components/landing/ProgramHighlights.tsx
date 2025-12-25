"use client";

import { motion } from "framer-motion";
import { Lightbulb, Users, Rocket, Globe } from "lucide-react";

const highlights = [
    {
        title: "Global Immersion",
        description: "Experience business across 3 continents with our rotational campus program.",
        icon: Globe,
    },
    {
        title: "Tech-First Curriculum",
        description: "Master AI, Data Analytics, and Fintech integrated into core management modules.",
        icon: Lightbulb,
    },
    {
        title: "Executive Network",
        description: "Direct mentorship from Fortune 500 C-suite executives and industry disruptors.",
        icon: Users,
    },
    {
        title: "Career Acceleration",
        description: "Personalized career coaching ensuring 95% placement in top-tier leadership roles.",
        icon: Rocket,
    },
];

export default function ProgramHighlights() {
    return (
        <section id="programs" className="relative py-24 bg-midnight-900 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-gold-400 font-medium tracking-widest text-sm uppercase mb-3">
                        Why Choose Global MBA
                    </h2>
                    <h3 className="text-3xl font-serif font-bold text-white sm:text-4xl">
                        Designed for the <span className="italic text-slate-400">Future</span> of Business
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-gold-500/30 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                                
                                <div className="mb-6 inline-flex items-center justify-center h-12 w-12 rounded-lg bg-midnight-800 border border-white/10 group-hover:border-gold-500/50 group-hover:text-gold-400 transition-colors">
                                    <Icon className="h-6 w-6 text-slate-300 group-hover:text-gold-400 transition-colors" />
                                </div>
                                
                                <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-200 transition-colors">
                                    {item.title}
                                </h4>
                                <p className="text-slate-400 leading-relaxed text-sm">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
