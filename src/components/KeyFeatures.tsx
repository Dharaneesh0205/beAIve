"use client";

import { motion } from "framer-motion";
import { Smartphone, Brain, Users, AlertTriangle, Scale, Gamepad2 } from "lucide-react";
import Image from "next/image";

const features = [
    {
        icon: Smartphone,
        title: "Non-Invasive Scans",
        description: "No devices, wearables, or lab visits required."
    },
    {
        icon: Brain,
        title: "AI-Powered Analytics",
        description: "Built on CocoonMed, our proprietary medical AI model."
    },
    {
        icon: Users,
        title: "Workforce Wellness",
        description: "Corporate dashboards for HR, insurance, and healthcare providers."
    },
    {
        icon: AlertTriangle,
        title: "Preventive Insights",
        description: "Early warnings on cardiovascular, stress, and fatigue indicators."
    },
    {
        icon: Scale,
        title: "Scalable Licensing",
        description: "Designed for enterprises, hospitals, and government programs."
    },
    {
        icon: Gamepad2,
        title: "Gamified Engagement",
        description: "Badges, streaks, and progress tracking to encourage healthy habits."
    }
];

export default function KeyFeatures() {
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
                        Key Features
                    </h2>
                    <p className="text-base sm:text-lg text-gray-200 max-w-3xl mx-auto px-4">
                        Comprehensive health monitoring capabilities powered by cutting-edge AI technology.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-4 sm:p-6 hover:border-purple-400/50 transition-all duration-300 group"
                        >
                            <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#1e1538] to-[#0f0a1f] border border-[#a259ff] rounded-lg mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto">
                                <Image
                                    src="/beAIve Logo/Icon Only/PNGs/icon_white_medium.png"
                                    alt="beAIve"
                                    width={32}
                                    height={32}
                                    className="w-6 h-6 sm:w-8 sm:h-8"
                                />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3 text-center">{feature.title}</h3>
                            <p className="text-sm sm:text-base text-gray-200 text-center leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}