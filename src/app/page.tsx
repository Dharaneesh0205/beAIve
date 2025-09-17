import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import WhatIsBeAIve from "@/components/WhatIsBeAIve";
import HowItWorks from "@/components/HowItWorks";
import KeyFeatures from "@/components/KeyFeatures";
import ProductVideo from "@/components/ProductVideo";
import Vision from "@/components/Vision";

export default function Home() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-16 sm:pt-20 lg:pt-24">
                <section id="hero">
                    <Hero />
                </section>
                <section id="about">
                    <WhatIsBeAIve />
                </section>
                <section id="how-it-works">
                    <HowItWorks />
                </section>
                <section id="features">
                    <KeyFeatures />
                </section>
                <ProductVideo />
                <section id="contact">
                    <Vision />
                </section>
            </main>
            <Footer />
        </>
    );
}