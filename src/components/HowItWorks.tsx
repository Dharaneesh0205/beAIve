"use client";

import { motion } from "framer-motion";
import { Camera, Brain, TrendingUp, Target } from "lucide-react";

const steps = [
    {
        icon: Camera,
        title: "Scan",
        description: "Use your phone's front camera for a short video capture.",
        step: "1"
    },
    {
        icon: Brain,
        title: "Analyze",
        description: "AI-driven rPPG algorithms detect key signals from facial blood flow.",
        step: "2"
    },
    {
        icon: TrendingUp,
        title: "Predict",
        description: "Get real-time results on heart rate, HRV, stress, fatigue, and other key metrics.",
        step: "3"
    },
    {
        icon: Target,
        title: "Engage",
        description: "Track trends, receive personalized insights, and take action before problems escalate.",
        step: "4"
    }
];

export default function HowItWorks() {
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
                        How It Works
                    </h2>
                    <p className="text-base sm:text-lg text-gray-200 max-w-3xl mx-auto px-4">
                        Four simple steps to transform your smartphone into a powerful health monitoring device.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-4 sm:p-6 hover:border-purple-400/50 transition-all duration-300 group h-full">
                                <div className="flex items-center justify-between mb-3 sm:mb-4">
                                    <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg group-hover:scale-110 transition-transform duration-300">
                                        <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                    </div>
                                    <span className="text-2xl sm:text-3xl font-bold text-[#a259ff]/50">{step.step}</span>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">{step.title}</h3>
                                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">{step.description}</p>
                            </div>

                            {/* Connecting line for desktop */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#a259ff] to-purple-400 transform -translate-y-1/2 z-10" />
                            )}

                            {/* Mobile downward arrow */}
                            {index < steps.length - 1 && (
                                <div className="lg:hidden flex justify-center mt-4 mb-2">
                                    <div className="w-0.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400">
                                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-t-4 border-t-purple-400 border-l-2 border-l-transparent border-r-2 border-r-transparent"></div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}