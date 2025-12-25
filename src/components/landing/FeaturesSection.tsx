"use client";

import { motion } from "framer-motion";
import { Briefcase, Layers, Zap } from "lucide-react";

const features = [
    {
        title: "Strategic Leadership",
        description: "Develop the vision to lead complex organizations through uncertainty and change.",
        icon: Layers,
        color: "bg-blue-500",
    },
    {
        title: "Global Network",
        description: "Connect with 50,000+ alumni leading major corporations worldwide.",
        icon: Briefcase,
        color: "bg-gold-500",
    },
    {
        title: "Innovation Lab",
        description: "Hands-on experience with emerging technologies in our state-of-the-art incubator.",
        icon: Zap,
        color: "bg-purple-500",
    },
];

export default function FeaturesSection() {
    return (
        <section className="relative py-24 bg-midnight-950 overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-gold-400 font-medium tracking-widest text-sm uppercase mb-3">
                            Program Pillars
                        </h2>
                        <h3 className="text-3xl font-serif font-bold text-white sm:text-4xl mb-6">
                            Master the Art of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Modern Management</span>
                        </h3>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            Our curriculum is rigorously designed to bridge the gap between academic theory and real-world application. We focus on three core pillars that define modern leadership.
                        </p>
                        
                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <motion.div 
                                    key={feature.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                                    className="flex gap-4"
                                >
                                    <div className="flex-shrink-0 mt-1">
                                        <div className="h-2 w-2 rounded-full bg-gold-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold text-lg">{feature.title}</h4>
                                        <p className="text-slate-400 text-sm mt-1">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visual / 3D Icons Representation */}
                    <div className="relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[100px]" />
                        
                        <div className="grid grid-cols-2 gap-6 relative z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="col-span-1 mt-12 space-y-6"
                            >
                                <div className="p-6 rounded-2xl bg-midnight-800 border border-white/5 shadow-2xl backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
                                    <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                                        <Layers className="h-6 w-6 text-blue-400" />
                                    </div>
                                    <h4 className="text-white font-bold mb-2">Structure</h4>
                                    <div className="h-1 w-12 bg-blue-500/50 rounded-full" />
                                </div>
                                <div className="p-6 rounded-2xl bg-midnight-800 border border-white/5 shadow-2xl backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
                                    <div className="h-12 w-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                                        <Briefcase className="h-6 w-6 text-purple-400" />
                                    </div>
                                    <h4 className="text-white font-bold mb-2">Strategy</h4>
                                    <div className="h-1 w-12 bg-purple-500/50 rounded-full" />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="col-span-1 space-y-6"
                            >
                                <div className="p-6 rounded-2xl bg-midnight-800 border border-white/5 shadow-2xl backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
                                    <div className="h-12 w-12 rounded-lg bg-gold-500/20 flex items-center justify-center mb-4">
                                        <Zap className="h-6 w-6 text-gold-400" />
                                    </div>
                                    <h4 className="text-white font-bold mb-2">Impact</h4>
                                    <div className="h-1 w-12 bg-gold-500/50 rounded-full" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
