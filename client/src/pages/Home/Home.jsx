import Navbar from "../../components/layout/Navbar";
import Hero from "./Hero";
import Stats from "./Stats";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import AIShowcase from "../../components/Home/AIShowcase";
import FAQ from "../../components/Home/FAQ";
import CTA from "./CTA";
import Footer from "../../components/layout/Footer";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <AIShowcase />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;