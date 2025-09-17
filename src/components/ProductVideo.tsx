"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";

export default function ProductVideo() {
    return (
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900 to-black">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center mb-6 sm:mb-8"
                >

                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="aspect-video bg-gradient-to-br from-[#1e1538] to-[#0f0a1f] rounded-xl sm:rounded-2xl overflow-hidden relative border border-[#a259ff]/30 hover:border-[#a259ff] transition-colors duration-300 shadow-xl">
                        <Image
                            src="/Products/beAIve.png"
                            alt="beAIve Product demo"
                            width={400}
                            height={225}
                            className="w-full h-full object-cover absolute inset-0 z-0 opacity-70"
                            priority
                        />
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                            <div className="text-center space-y-3 sm:space-y-4 px-4">
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#a259ff]/80 to-[#a259ff]/40 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto shadow-xl border border-[#a259ff] cursor-pointer transition-all duration-300"
                                >
                                    <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-0.5 sm:ml-1" />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}