import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import Downloads from "@/components/sections/Downloads";
import Features from "@/components/sections/Features";
import Showcase from "@/components/sections/Showcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Downloads />
        <Features />
        <Showcase />
      </main>
      <Footer />
    </>
  );
}
