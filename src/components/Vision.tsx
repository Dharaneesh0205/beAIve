"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle, Mail } from "lucide-react";

const benefits = [
    "Backed by ReAInmaker's Cocoon AI ecosystem",
    "Built in collaboration with healthcare partners and global research institutes",
    "Affordable, accessible, and ready for large-scale adoption",
    "Designed for Predictive, Promotive, and Preventive healthcare"
];

export default function Vision() {
    return (
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900 to-black text-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6 sm:space-y-8"
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Why Choose beAIve?
                        </h2>

                        <div className="space-y-3 sm:space-y-4">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-0.5 flex-shrink-0" />
                                    <p className="text-base sm:text-lg text-gray-200">{benefit}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-4 sm:p-6"
                        >
                            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">Get Started</h3>
                            <p className="text-sm sm:text-base text-gray-200 mb-4 sm:mb-6">
                                beAIve is available for pilot programs, enterprise licensing, and health initiatives worldwide.
                            </p>

                            <motion.a
                                href="mailto:Pakjoe@reainmaker.ai"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
                            >
                                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                <span className="text-white">
                                    Pakjoe@reainmaker.ai
                                </span>
                            </motion.a>

                            <p className="text-xs sm:text-sm text-gray-200 mt-3 sm:mt-4">
                                Explore how beAIve can fit into your organization&apos;s wellness and healthcare strategy.
                            </p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="flex justify-center mt-8 lg:mt-0"
                    >
                        <div className="relative">
                            <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full flex items-center justify-center">
                                <Image
                                    src="/beAIve Logo/Icon Only/PNGs/icon_full-color_large.png"
                                    alt="beAIve Logo"
                                    width={400}
                                    height={400}
                                    className="w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] lg:w-[400px] lg:h-[400px] object-contain rounded-full"
                                    priority
                                />
                            </div>
                            <div className="absolute inset-0 rounded-full animate-pulse" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}