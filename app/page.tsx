import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import Hero from "@/components/sections/Hero";
import Versions from "@/components/sections/Versions";
import Downloads from "@/components/sections/Downloads";
import Features from "@/components/sections/Features";
import Library from "@/components/sections/Library";
import ImportMusic from "@/components/sections/ImportMusic";
import Playback from "@/components/sections/Playback";
import Themes from "@/components/sections/Themes";
import Privacy from "@/components/sections/Privacy";
import Limitations from "@/components/sections/Limitations";
import GettingStarted from "@/components/sections/GettingStarted";
import CallToAction from "@/components/sections/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Versions />
        <Downloads />
        <Features />
        <Library />
        <ImportMusic />
        <Playback />
        <Themes />
        <Privacy />
        <Limitations />
        <GettingStarted />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
