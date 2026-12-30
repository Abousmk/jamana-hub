import HomeScroll from "@/components/HomeScroll";
import Invitation from "@/components/sections/Invitation";
import LogoStory from "@/components/sections/LogoStory";
import NamesTeaser from "@/components/sections/NamesTeaser";
import Opening from "@/components/sections/Opening";
import { getLiveNameKey } from "@/lib/namesCalendar";

export default function HomeView() {
  const initial = getLiveNameKey(new Date());

  return (
    <>
      <HomeScroll />
      <Opening />
      <LogoStory />
      <div className="cover">
        <NamesTeaser initial={initial} />
        <Invitation />
      </div>
    </>
  );
}
