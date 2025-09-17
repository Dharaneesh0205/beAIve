import React from "react";

const TermsAndConditions = () => (
    <div className="max-w-3xl mx-auto py-16 px-4 text-purple-900">
    // This file has been moved to /terms/page.tsx for Next.js App Router compatibility.
        <h1 className="text-3xl font-bold mb-6 text-purple-700">Terms & Conditions</h1>
        <p className="mb-2 font-semibold">Effective Date: [Insert Date]</p>
        <h2 className="text-xl font-bold mt-8 mb-2">1. Acceptance of Terms</h2>
        <p className="mb-4">By downloading, installing, or using beAIve, you agree to these Terms & Conditions and our Privacy Policy. If you do not agree, discontinue use immediately.</p>
        <h2 className="text-xl font-bold mt-8 mb-2">2. Eligibility</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Users must be 18 years or older, or have parental/guardian consent if younger.</li>
            <li>Users must provide accurate registration information.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">3. Use of Services</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Permitted only for personal, non-commercial wellness purposes.</li>
            <li>You must not:
                <ul className="list-disc ml-6">
                    <li>Copy, modify, or reverse engineer app functions.</li>
                    <li>Use the app for unlawful purposes.</li>
                    <li>Share login credentials.</li>
                </ul>
            </li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">4. Subscription & Payment</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Certain features may require paid subscription.</li>
            <li>Pricing is shown in local currency (subject to tax and fees).</li>
            <li>Payment is processed securely via authorized providers.</li>
            <li>Refunds follow local consumer protection regulations.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">5. Intellectual Property</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>All trademarks, logos, AI algorithms, and content belong to beAIve or its licensors.</li>
            <li>Unauthorized reproduction or distribution is prohibited.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">6. Termination</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>We may suspend or terminate accounts for violations of these Terms.</li>
            <li>Users may deactivate their account at any time.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">7. Governing Law & Dispute Resolution</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>These Terms are governed primarily by the laws of Malaysia, with recognition of ASEAN legal frameworks.</li>
            <li>Disputes shall be resolved through arbitration in Kuala Lumpur, Malaysia, unless local law requires otherwise.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">8. Amendments</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>We may update these Terms periodically. Updates will be communicated through the app or website.</li>
            <li>Continued use after changes means acceptance of the revised Terms.</li>
        </ul>
    </div>
);

export default TermsAndConditions;
