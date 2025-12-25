"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar({ isLoggedIn = false, userRole = "" }: { isLoggedIn?: boolean; userRole?: string }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Programs", href: "#programs" },
        { name: "Admissions", href: "#admissions" },
        { name: "Experience", href: "#experience" },
        { name: "Career Impact", href: "#career" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
                isScrolled ? "bg-midnight-900/90 backdrop-blur-md shadow-lg py-4" : "bg-transparent py-6"
            }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="font-serif text-2xl font-bold text-white tracking-tight">
                        GLOBAL <span className="text-gold-500">MBA</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* CTA / Login */}
                <div className="hidden md:flex items-center gap-4">
                     {isLoggedIn ? (
                        <Link
                            href={userRole === "ADMIN" ? "/admin" : userRole === "OFFICE_STAFF" ? "/office_staff" : userRole === "CONSULTANT" ? "/consultant" : "/student"}
                            className="rounded-full bg-gold-500 px-6 py-2.5 text-sm font-semibold text-midnight-900 transition-all hover:bg-gold-400 hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]"
                        >
                            Go to Dashboard
                        </Link>
                    ) : (
                         <Link
                            href="/login"
                            className="rounded-full bg-white/10 border border-white/20 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white/40"
                        >
                            Portal Login
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="flex md:hidden text-white"
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
             <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-midnight-900/95 backdrop-blur-xl border-t border-white/10"
                    >
                        <div className="flex flex-col gap-4 p-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-medium text-slate-200 hover:text-gold-400"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                             {isLoggedIn ? (
                                <Link
                                    href={userRole === "ADMIN" ? "/admin" : "/student"}
                                    className="block w-full rounded-md bg-gold-500 py-3 text-center font-bold text-midnight-900"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="block w-full rounded-md bg-white/10 border border-white/20 py-3 text-center font-bold text-white hover:bg-white/20"
                                >
                                    Portal Login
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
