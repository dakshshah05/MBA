"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Award, TrendingUp } from "lucide-react";

export default function HeroSection() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
    const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

    return (
        <section ref={targetRef} className="relative h-screen w-full overflow-hidden bg-midnight-900 text-white">
            {/* Background Gradient */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-midnight-900 via-midnight-800 to-midnight-700 opacity-90" />
            
            {/* Animated Background Shapes */}
             <div className="absolute inset-0 z-0 overflow-hidden">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ duration: 2 }}
                    className="absolute -top-[10%] -left-[10%] h-[50vw] w-[50vw] rounded-full bg-gold-500 blur-3xl filter"
                />
                 <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="absolute top-[20%] -right-[10%] h-[40vw] w-[40vw] rounded-full bg-blue-500 blur-3xl filter"
                />
            </div>

            {/* Content Container */}
            <motion.div 
                style={{ opacity, scale, y }}
                className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-gold-400 backdrop-blur-md border border-white/20">
                        Top 1% Global Business School
                    </span>
                    <h1 className="mb-6 font-serif text-5xl font-bold tracking-tight text-white sm:text-7xl md:leading-tight">
                        Lead the Future of <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-200">Global Business</span>
                    </h1>
                    <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl font-light leading-relaxed">
                        Join an elite network of visionaries. Our Global MBA program empowers you with the leadership skills, strategic insight, and global perspective to redefine industries.
                    </p>
                    
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link
                            href="/apply"
                            className="group relative inline-flex items-center justify-center overflow-hidden rounded-md bg-gold-500 px-8 py-4 text-base font-semibold text-midnight-900 shadow-lg transition-all duration-300 hover:bg-gold-400 hover:scale-105 active:scale-95"
                        >
                            <span className="mr-2">Apply Now</span>
                            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                            <div className="absolute inset-0 -z-10 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </Link>
                        <Link
                            href="/brochure"
                            className="group inline-flex items-center justify-center rounded-md border border-white/20 bg-white/5 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-gold-500/50"
                        >
                            Download Brochure
                        </Link>
                    </div>
                </motion.div>

                {/* Stats / Trust Indicators */}
                <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                     className="absolute bottom-12 left-0 right-0 hidden w-full justify-center gap-12 sm:flex text-slate-300/80"
                >
                    <div className="flex flex-col items-center gap-1">
                         <Globe className="h-6 w-6 text-gold-400 mb-2" />
                         <span className="text-2xl font-bold text-white">50+</span>
                         <span className="text-xs uppercase tracking-wider">Countries Represented</span>
                    </div>
                    <div className="h-12 w-px bg-white/10"></div>
                     <div className="flex flex-col items-center gap-1">
                         <Award className="h-6 w-6 text-gold-400 mb-2" />
                         <span className="text-2xl font-bold text-white text-center">#1</span>
                         <span className="text-xs uppercase tracking-wider">Ranked for Innovation</span>
                    </div>
                     <div className="h-12 w-px bg-white/10"></div>
                     <div className="flex flex-col items-center gap-1">
                         <TrendingUp className="h-6 w-6 text-gold-400 mb-2" />
                         <span className="text-2xl font-bold text-white">$180k</span>
                         <span className="text-xs uppercase tracking-wider">Avg. Post-MBA Salary</span>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
