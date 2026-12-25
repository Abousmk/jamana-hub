import Hero from "@/components/sections/Hero";
import Invitation from "@/components/sections/Invitation";
import Ledger from "@/components/sections/Ledger";
import Manifesto from "@/components/sections/Manifesto";
import NamesTeaser from "@/components/sections/NamesTeaser";

export default function HomeView() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Ledger />
      <NamesTeaser />
      <Invitation />
    </>
  );
}
