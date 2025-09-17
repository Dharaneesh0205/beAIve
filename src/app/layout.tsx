import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "beAIve - Predict. Promote. Prevent.",
    description: "beAIve is a mobile-first health technology that uses rPPG to analyze vital signs through a smartphone camera. No needles. No wearables. Just a simple scan.",
    keywords: "health technology, rPPG, remote photoplethysmography, vital signs, smartphone health monitoring, AI healthcare, preventive medicine",
    authors: [{ name: "ReAInmaker" }],
    creator: "ReAInmaker",
    publisher: "ReAInmaker",
    openGraph: {
        title: "beAIve - Predict. Promote. Prevent.",
        description: "beAIve is a mobile-first health technology that uses rPPG to analyze vital signs through a smartphone camera.",
        siteName: "beAIve",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "beAIve - Predict. Promote. Prevent.",
        description: "beAIve is a mobile-first health technology that uses rPPG to analyze vital signs through a smartphone camera.",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="antialiased bg-gradient-to-br from-purple-900 to-black text-white min-h-screen">
                {children}
            </body>
        </html>
    );
}