import CTA from "@/components/application/landing/cta";
import Features from "@/components/application/landing/features";
import Hero from "@/components/application/landing/hero";
import HowItWorks from "@/components/application/landing/howitworks";
import Navbar from "@/components/application/landing/navbar";
import { Footer } from "react-day-picker";

const Page = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
};

export default Page;