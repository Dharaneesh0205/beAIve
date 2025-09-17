import React from "react";

const PrivacyPolicy = () => (
    <div className="max-w-3xl mx-auto py-16 px-4 text-purple-900">
    // This file has been moved to /privacy/page.tsx for Next.js App Router compatibility.
        <h1 className="text-3xl font-bold mb-6 text-purple-700">Privacy Policy</h1>
        <p className="mb-2 font-semibold">Effective Date: [Insert Date]</p>
        <p className="mb-4">Region of Operation: ASEAN (Malaysia, Singapore, Indonesia, Philippines, Thailand, Vietnam, Brunei, Cambodia, Laos, Myanmar)</p>
        <h2 className="text-xl font-bold mt-8 mb-2">1. Introduction</h2>
        <p className="mb-4">Welcome to beAIve, a wellness application designed to promote healthy living through predictive, promotive, and preventive technologies. Your privacy is important to us, and this Privacy Policy explains how we collect, use, store, disclose, and safeguard your personal information when you use our mobile application and website. By accessing or using beAIve, you agree to this Privacy Policy. If you do not agree, please do not use the application.</p>
        <h2 className="text-xl font-bold mt-8 mb-2">2. Information We Collect</h2>
        <ul className="list-disc ml-6 mb-4">
            <li><strong>Personal Data:</strong> Name, email, phone number, date of birth, gender. Registration and login details.</li>
            <li><strong>Health & Wellness Data:</strong> Heart rate, heart rate variability (HRV), stress indicators, activity inputs, and other biometrics captured through rPPG and self-reporting.</li>
            <li><strong>Device & Technical Data:</strong> IP address, device identifiers, app usage logs, browser type, and operating system.</li>
            <li><strong>Location Data (optional):</strong> GPS or network-based location, if you enable location services.</li>
            <li><strong>Cookies & Tracking:</strong> To improve personalization and analytics.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">3. How We Use Your Information</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>To provide and personalize wellness services.</li>
            <li>To generate insights and trends (individual and aggregate).</li>
            <li>To send notifications, health tips, and service updates.</li>
            <li>To process payments and subscriptions.</li>
            <li>To comply with applicable local laws.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">4. Sharing of Information</h2>
        <p className="mb-2">We do not sell your personal data. We may share data with:</p>
        <ul className="list-disc ml-6 mb-4">
            <li>Authorized service providers (cloud hosting, analytics, payment gateways).</li>
            <li>Research & development partners (only in aggregated/anonymized form).</li>
            <li>Government regulators when legally required under:
                <ul className="list-disc ml-6">
                    <li>Malaysia PDPA 2010</li>
                    <li>Singapore PDPA 2012</li>
                    <li>Philippines Data Privacy Act 2012</li>
                    <li>Indonesia PDP Law 2022</li>
                    <li>Thailand PDPA 2019</li>
                </ul>
            </li>
            <li>Business transfers (mergers, acquisitions, restructuring).</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">5. Data Retention</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>We retain personal information as long as your account is active or required by law.</li>
            <li>Anonymized or aggregated data may be retained indefinitely for analytics.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">6. Data Security</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Encryption (in transit and at rest).</li>
            <li>Multi-factor authentication for internal access.</li>
            <li>Regular penetration testing and compliance audits.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">7. International Transfers</h2>
        <p className="mb-4">Your data may be processed in multiple ASEAN jurisdictions. We apply contractual safeguards and align with regional data protection frameworks (ASEAN Data Management Framework, Cross-Border Privacy Rules).</p>
        <h2 className="text-xl font-bold mt-8 mb-2">8. Your Rights</h2>
        <ul className="list-disc ml-6 mb-4">
            <li>Access, correct, or delete personal data.</li>
            <li>Withdraw consent at any time.</li>
            <li>Restrict or object to certain data processing.</li>
            <li>File complaints with your local Data Protection Authority.</li>
        </ul>
        <h2 className="text-xl font-bold mt-8 mb-2">9. Contact Information</h2>
        <p className="mb-2">For privacy concerns, contact us at:</p>
        <p className="mb-2">Email: <a href="mailto:support@beAIve.com" className="underline text-pink-500">support@beAIve.com</a></p>
        <p>Mailing Address: [Insert ASEAN HQ address]</p>
    </div>
);

export default PrivacyPolicy;
