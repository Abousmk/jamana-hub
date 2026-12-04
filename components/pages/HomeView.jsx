import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import BentoHub from "@/components/sections/BentoHub";
import NomsSeries from "@/components/sections/NomsSeries";
import Testimonials from "@/components/sections/Testimonials";

export default function HomeView() {
  return (
    <>
      <Navbar />
      <main className="w-full max-w-full overflow-x-clip">
        <Hero />
        <BentoHub />
        <NomsSeries />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
