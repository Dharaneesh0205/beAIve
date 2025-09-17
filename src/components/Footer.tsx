"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Heart, Shield, Smartphone } from "lucide-react";
import Image from "next/image";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-purple-950 via-purple-900 to-pink-900 text-white py-16 border-t border-purple-500/30 shadow-2xl">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="col-span-2 md:col-span-1"
                    >
                        <Image
                            src="/beAIve Logo/Full Logo/PNGs/logo_white_large.png"
                            alt="beAIve"
                            width={200}
                            height={50}
                            className="mb-4 w-auto h-14 sm:h-20 md:h-24 lg:h-28 xl:h-32 drop-shadow-lg"
                            priority
                            sizes="(max-width: 640px) 120px, (max-width: 1024px) 160px, 200px"
                        />
                        <p className="text-purple-100 mb-4 text-sm leading-relaxed">
                            Transforming healthcare through AI-powered rPPG technology. Predict. Promote. Prevent.</p>
                        <div className="flex items-center justify-start mb-4 gap-3">
                            <p className="text-purple-200 mb-0 text-sm">Find us on</p>
                            <a href="https://www.linkedin.com/company/reainmaker" target="_blank" rel="noopener noreferrer">
                                <Linkedin className="w-5 h-5 text-purple-400 hover:text-pink-400 transition-colors cursor-pointer" />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Contact Info</h4>
                        <div className="space-y-3">
                            <a
                                href="mailto:Pakjoe@reainmaker.ai"
                                className="flex items-center gap-2 text-purple-200 hover:text-pink-400 transition-colors text-sm"
                            >
                                <Mail className="w-4 h-4 text-pink-400" />
                                Pakjoe@reainmaker.ai
                            </a>
                            <a
                                href="https://wa.me/60172403080"
                                className="flex items-center gap-2 text-purple-200 hover:text-pink-400 transition-colors text-sm"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Phone className="w-4 h-4 text-pink-400" />
                                +60172403080
                            </a>
                        </div>

                        <h4 className="text-lg font-semibold mb-3 mt-6 text-pink-300">Target Audiences</h4>
                        <ul className="space-y-2 text-sm text-purple-100">
                            <li>• Enterprises & Corporates</li>
                            <li>• Healthcare Providers</li>
                            <li>• Insurance Companies</li>
                            <li>• Government Programs</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Global Headquarters</h4>
                        <p className="text-purple-100 text-sm leading-relaxed mb-4">
                            Lot 2.01A Level 2, Nu Sentral<br />
                            Jalan Tun Sambanthan<br />
                            Kuala Lumpur Sentral, 50470<br />
                            Wilayah Persekutuan Kuala Lumpur<br />
                            Malaysia
                        </p>

                        <h4 className="text-lg font-semibold mb-3 text-pink-300">USA Office</h4>
                        <p className="text-purple-100 text-sm leading-relaxed">
                            8215 Mier Manor Ct.<br />
                            Richmond TX 77406<br />
                            USA
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Key Features</h4>
                        <ul className="space-y-2 text-sm text-purple-100 mb-6">
                            <li>• Non-Invasive Health Scans</li>
                            <li>• AI-Powered Analytics</li>
                            <li>• Workforce Wellness</li>
                            <li>• Preventive Insights</li>
                            <li>• Scalable Licensing</li>
                            <li>• Gamified Engagement</li>
                        </ul>

                        <h4 className="text-lg font-semibold mb-3 text-pink-300">AI Research Center</h4>
                        <p className="text-purple-100 text-sm leading-relaxed">
                            Krishna Rajendra Rd, 7th Block<br />
                            Jayanagar, Bengaluru<br />
                            Karnataka 560070, India
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-12 pt-8 border-t border-pink-400/30"
                >
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-4">
                        <Image
                            src="/beAIve Logo/Icon Only/PNGs/icon_full-color_large.png"
                            alt="beAIve Icon"
                            width={32}
                            height={32}
                            className="w-8 h-8 drop-shadow-md"
                        />
                        <p className="text-pink-200 text-sm">
                            beAIve - Powered by <span className="text-purple-400">ReAInmaker</span>
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-2">
                        <a
                            href="/terms"
                            className="text-xs text-purple-300 hover:text-pink-400 underline transition-colors duration-200"
                        >
                            Terms & Conditions
                        </a>
                        <a
                            href="/privacy"
                            className="text-xs text-purple-300 hover:text-pink-400 underline transition-colors duration-200"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="/disclaimer"
                            className="text-xs text-purple-300 hover:text-pink-400 underline transition-colors duration-200"
                        >
                            Disclaimer
                        </a>
                    </div>
                    <p className="text-purple-300 text-xs">
                        © 2025 beAIve. All rights reserved. | Mobile-first health technology using rPPG for vital signs monitoring.
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
