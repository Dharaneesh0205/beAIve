import React from "react";

// This file has been moved to /disclaimer/page.tsx for Next.js App Router compatibility.
const Disclaimer = () => (
    <div className="max-w-3xl mx-auto py-16 px-4 text-purple-900">
        <h1 className="text-3xl font-bold mb-6 text-purple-700">Disclaimer</h1>
        <h2 className="text-xl font-bold mt-8 mb-2">General Disclaimer</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>beAIve is a wellness application, not a medical device.</li>
            <li>The information provided is for general wellness purposes only.</li>
            <li>We do not diagnose, treat, cure, or prevent any disease.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">Health Data Limitations</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Wellness insights are generated from AI algorithms and photoplethysmography (rPPG).</li>
            <li>Accuracy depends on device quality, user compliance, and environmental factors.</li>
            <li>Results are indicative only, not absolute.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">No Professional Advice</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Always seek professional advice from a qualified doctor for medical concerns.</li>
            <li>Do not delay or disregard medical consultation based on app readings.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">Liability Limitation</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>beAIve and its affiliates are not responsible for:</li>
            <ul className="list-disc ml-10 mb-4">
                <li>Misinterpretation of wellness data.</li>
                <li>Consequences of relying solely on app recommendations.</li>
                <li>Damages resulting from system errors, interruptions, or data loss.</li>
            </ul>
        </ul>
    </div>
);

export default Disclaimer;
