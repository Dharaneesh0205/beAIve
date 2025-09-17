"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Smartphone, Heart, Shield } from "lucide-react";

const Hero = () => (
    <section className="pt-8 sm:pt-10 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900 to-black text-white">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-4 sm:space-y-6"
                >
                    <div className="w-full max-w-xs sm:max-w-md mb-2">
                        <Image
                            src="/beAIve Logo/Full Logo/PNGs/logo_white_large.png"
                            alt="beAIve Logo"
                            width={400}
                            height={160}
                            className="w-full h-auto"
                            priority
                        />
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Predict. Promote. Prevent.
                    </h1>
                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                        beAIve is a mobile-first health technology that uses rPPG (remote photoplethysmography) to analyze vital signs through a smartphone camera. No needles. No wearables. Just a simple scan that provides insights into your health in seconds.
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 lg:gap-2 xl:gap-3">
                        <div className="flex items-center gap-2 bg-pink-500/10 border border-pink-500/30 rounded-lg px-2 sm:px-3 py-2">
                            <Heart className="w-4 h-4 text-pink-400" />
                            <span className="text-white font-medium text-xs sm:text-sm">Non-Invasive</span>
                        </div>
                        <div className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg px-2 sm:px-3 py-2">
                            <Shield className="w-4 h-4 text-indigo-400" />
                            <span className="text-white font-medium text-xs sm:text-sm">AI-Powered</span>
                        </div>
                        <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-2 sm:px-3 py-2">
                            <Smartphone className="w-4 h-4 text-purple-400" />
                            <span className="text-white font-medium text-xs sm:text-sm">Predictive</span>
                        </div>
                        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-lg px-2 sm:px-3 py-2">
                            <Heart className="w-4 h-4 text-green-400" />
                            <span className="text-white font-medium text-xs sm:text-sm">Preventive</span>
                        </div>
                    </div>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
                    >
                        Start your beAIve Journey
                    </motion.button>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="flex justify-center mt-8 lg:mt-0"
                >
                    <Image
                        src="/beAIve Logo/Icon Only/PNGs/icon_full-color_large.png"
                        alt="beAIve Product Icon"
                        width={400}
                        height={400}
                        className="object-contain w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] lg:w-[400px] lg:h-[400px]"
                        priority
                    />
                </motion.div>
            </div>
        </div>
    </section>
);

export default Hero;