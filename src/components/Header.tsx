"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Mail, Phone, Heart, Shield } from "lucide-react";
import Image from "next/image";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 w-full z-50 border-b border-purple-500/20 bg-purple-900"
        >
            <div className="container mx-auto px-6 sm:px-8 lg:px-10 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/beAIve Logo/Full Logo/PNGs/logo_white_large.png"
                        alt="beAIve - Predict. Promote. Prevent."
                        width={200}
                        height={0}
                        className="h-8 sm:h-10 w-auto"
                        priority
                    />
                </Link>

                {/* Mobile menu button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden text-white p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Desktop navigation */}
                <nav className="hidden md:flex space-x-2 lg:space-x-6 items-center">
                    <Link
                        href="#hero"
                        className="text-white hover:text-purple-400 transition-colors duration-300 text-sm lg:text-base px-3 py-2 rounded-lg hover:bg-purple-500/10"
                    >
                        HOME
                    </Link>
                    <Link
                        href="#about"
                        className="text-white hover:text-purple-400 transition-colors duration-300 text-sm lg:text-base px-3 py-2 rounded-lg hover:bg-purple-500/10"
                    >
                        ABOUT
                    </Link>
                    <Link
                        href="#features"
                        className="text-white hover:text-purple-400 transition-colors duration-300 text-sm lg:text-base px-3 py-2 rounded-lg hover:bg-purple-500/10"
                    >
                        FEATURES
                    </Link>
                    <Link
                        href="#how-it-works"
                        className="text-white hover:text-purple-400 transition-colors duration-300 text-sm lg:text-base px-3 py-2 rounded-lg hover:bg-purple-500/10"
                    >
                        HOW IT WORKS
                    </Link>
                    <Link
                        href="#contact"
                        className="text-white hover:text-purple-400 transition-colors duration-300 text-sm lg:text-base px-3 py-2 rounded-lg hover:bg-purple-500/10"
                    >
                        CONTACT
                    </Link>
                </nav>
            </div>

            {/* Mobile navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 bg-black/50 z-40 md:hidden"
                            onClick={() => setIsMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.3 }}
                            className="fixed top-0 right-0 h-full w-80 bg-purple-900 z-50 md:hidden"
                        >
                            <div className="flex justify-end p-4">
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-white p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="px-6 space-y-2">
                                <Link
                                    href="#hero"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-white hover:text-purple-400 transition-colors duration-300 py-3 px-4 rounded-lg hover:bg-purple-500/10"
                                >
                                    HOME
                                </Link>
                                <Link
                                    href="#about"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-white hover:text-purple-400 transition-colors duration-300 py-3 px-4 rounded-lg hover:bg-purple-500/10"
                                >
                                    ABOUT
                                </Link>
                                <Link
                                    href="#features"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-white hover:text-purple-400 transition-colors duration-300 py-3 px-4 rounded-lg hover:bg-purple-500/10"
                                >
                                    FEATURES
                                </Link>
                                <Link
                                    href="#how-it-works"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-white hover:text-purple-400 transition-colors duration-300 py-3 px-4 rounded-lg hover:bg-purple-500/10"
                                >
                                    HOW IT WORKS
                                </Link>
                                <Link
                                    href="#contact"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-white hover:text-purple-400 transition-colors duration-300 py-3 px-4 rounded-lg hover:bg-purple-500/10"
                                >
                                    CONTACT
                                </Link>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;