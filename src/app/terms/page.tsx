import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const TermsAndConditions = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-pink-900">
        <div className="max-w-3xl mx-auto py-16 px-4 text-white">
            <Link
                href="/"
                className="inline-flex items-center gap-2 mb-8 text-purple-300 hover:text-pink-400 transition-colors duration-200"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Home
            </Link>
            <h1 className="text-3xl font-bold mb-6 text-white">Terms & Conditions</h1>
            <p className="mb-2 font-semibold text-purple-200">Effective Date: [Insert Date]</p>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">1. Acceptance of Terms</h2>
            <p className="mb-4 text-purple-100">By downloading, installing, or using beAIve, you agree to these Terms & Conditions and our Privacy Policy. If you do not agree, discontinue use immediately.</p>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">2. Eligibility</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>Users must be 18 years or older, or have parental/guardian consent if younger.</li>
                <li>Users must provide accurate registration information.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">3. Use of Services</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>Permitted only for personal, non-commercial wellness purposes.</li>
                <li>You must not:
                    <ul className="list-disc ml-6">
                        <li>Copy, modify, or reverse engineer app functions.</li>
                        <li>Use the app for unlawful purposes.</li>
                        <li>Share login credentials.</li>
                    </ul>
                </li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">4. Subscription & Payment</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>Certain features may require paid subscription.</li>
                <li>Pricing is shown in local currency (subject to tax and fees).</li>
                <li>Payment is processed securely via authorized providers.</li>
                <li>Refunds follow local consumer protection regulations.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">5. Intellectual Property</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>All trademarks, logos, AI algorithms, and content belong to beAIve or its licensors.</li>
                <li>Unauthorized reproduction or distribution is prohibited.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">6. Termination</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>We may suspend or terminate accounts for violations of these Terms.</li>
                <li>Users may deactivate their account at any time.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">7. Governing Law & Dispute Resolution</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>These Terms are governed primarily by the laws of Malaysia, with recognition of ASEAN legal frameworks.</li>
                <li>Disputes shall be resolved through arbitration in Kuala Lumpur, Malaysia, unless local law requires otherwise.</li>
            </ul>
            <h2 className="text-xl font-bold mt-8 mb-2 text-pink-300">8. Amendments</h2>
            <ul className="list-disc ml-6 mb-4 text-purple-100">
                <li>We may update these Terms periodically. Updates will be communicated through the app or website.</li>
                <li>Continued use after changes means acceptance of the revised Terms.</li>
            </ul>
        </div>
    </div>
);

export default TermsAndConditions;
