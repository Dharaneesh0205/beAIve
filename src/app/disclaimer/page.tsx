import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const Disclaimer = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-pink-900">
        <div className="max-w-3xl mx-auto py-16 px-4 text-white">
            <Link
                href="/"
                className="inline-flex items-center gap-2 mb-8 text-purple-300 hover:text-pink-400 transition-colors duration-200"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Home
            </Link>
            <h1 className="text-3xl font-bold mb-6 text-white">Disclaimer</h1>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">General Disclaimer</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>beAIve is a wellness application, not a medical device.</li>
                <li>The information provided is for general wellness purposes only.</li>
                <li>We do not diagnose, treat, cure, or prevent any disease.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">Health Data Limitations</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>Wellness insights are generated from AI algorithms and photoplethysmography (rPPG).</li>
                <li>Accuracy depends on device quality, user compliance, and environmental factors.</li>
                <li>Results are indicative only, not absolute.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">No Professional Advice</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>Always seek professional advice from a qualified doctor for medical concerns.</li>
                <li>Do not delay or disregard medical consultation based on app readings.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">Liability Limitation</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>beAIve and its affiliates are not responsible for:</li>
                <ul className="list-disc ml-10 mb-4 text-purple-100">
                    <li>Misinterpretation of wellness data.</li>
                    <li>Consequences of relying solely on app recommendations.</li>
                    <li>Damages resulting from system errors, interruptions, or data loss.</li>
                </ul>
            </ul>
        </div>
    </div>
);

export default Disclaimer;
