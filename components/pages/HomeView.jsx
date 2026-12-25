import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Conviction from "@/components/sections/Conviction";
import { Invitation } from "@/components/sections/BentoHub";
import Noms99 from "@/components/sections/Noms99";
import Reveal from "@/components/ui/Reveal";

export default function HomeView() {
  return (
    <>
      <Navbar />
      <main className="w-full max-w-full overflow-x-clip">
        <Hero />
        <Reveal>
          <Conviction />
        </Reveal>
        <Noms99 />
        <Reveal>
          <Invitation />
        </Reveal>
      </main>
      <Reveal>
        <Footer />
      </Reveal>
    </>
  );
}
