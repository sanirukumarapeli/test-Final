import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Leaderboard from "@/components/Leaderboard";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full bg-white">
        <Hero />
        <HowItWorks />
        <Leaderboard />
        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
