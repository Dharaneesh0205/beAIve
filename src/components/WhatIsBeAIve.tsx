"use client";

import { motion } from "framer-motion";
import { Users, Building, Shield, Heart } from "lucide-react";

const targetGroups = [
    {
        icon: Building,
        title: "Enterprises",
        description: "Improve workforce productivity and reduce healthcare costs."
    },
    {
        icon: Heart,
        title: "Healthcare Providers",
        description: "Expand preventive care and remote monitoring services."
    },
    {
        icon: Shield,
        title: "Insurance Companies",
        description: "Better risk profiling and wellness-linked incentives."
    },
    {
        icon: Users,
        title: "Individuals",
        description: "Stay in control of your own health, anytime, anywhere."
    }
];

export default function WhatIsBeAIve() {
    return (
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900 to-black text-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 sm:mb-6 px-4">
                        What is beAIve?
                    </h2>
                    <div className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg text-gray-200 max-w-4xl mx-auto px-4">
                        <p>
                            beAIve is built for people and organizations who want to stay ahead of health risks. By turning everyday smartphones into non-invasive health scanners, beAIve empowers employees, citizens, and patients to track and improve their wellness with ease.
                        </p>
                        <p>
                            Whether it&apos;s for corporate wellness, insurance risk assessment, or early detection of lifestyle-related diseases, beAIve provides a reliable, accessible, and scalable solution.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mb-12 sm:mb-16"
                >
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8 sm:mb-12 px-4">
                        Who is it for?
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {targetGroups.map((group, index) => (
                            <motion.div
                                key={group.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-4 sm:p-6 hover:border-purple-400/50 transition-all duration-300 group text-center"
                            >
                                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto">
                                    <group.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </div>
                                <h4 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">{group.title}</h4>
                                <p className="text-sm sm:text-base text-gray-200">{group.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}