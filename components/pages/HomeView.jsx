import HomeScroll from "@/components/HomeScroll";
import Hero from "@/components/sections/Hero";
import Invitation from "@/components/sections/Invitation";
import LogoStory from "@/components/sections/LogoStory";
import NamesTeaser from "@/components/sections/NamesTeaser";
import { getLiveNameKey } from "@/lib/namesCalendar";

export default function HomeView() {
  const initial = getLiveNameKey(new Date());

  return (
    <>
      <HomeScroll />
      <Hero />
      <LogoStory />
      <div className="cover">
        <NamesTeaser initial={initial} />
        <Invitation />
      </div>
    </>
  );
}
