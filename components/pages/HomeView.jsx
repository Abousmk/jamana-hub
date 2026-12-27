import HomeScroll from "@/components/HomeScroll";
import Hero from "@/components/sections/Hero";
import Invitation from "@/components/sections/Invitation";
import LogoStory from "@/components/sections/LogoStory";
import NamesTeaser from "@/components/sections/NamesTeaser";
import { getLiveNameState } from "@/lib/namesCalendar";

export default function HomeView() {
  const { status, j } = getLiveNameState(new Date());

  return (
    <>
      <HomeScroll />
      <Hero />
      <LogoStory />
      <div className="cover">
        <NamesTeaser initial={status === "completed" ? "completed" : j} />
        <Invitation />
      </div>
    </>
  );
}
