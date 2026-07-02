import { useState } from "react";
import RainGate from "./sections/RainGate/raingate";
import Hero from "./sections/hero/hero";
import HerMajesty from "./sections/HerMajesty/HerMajesty";
import HotelStory from "./sections/HotelStory/HotelStory";
import TextingRealization from "./sections/TextingRealization/TextingRealization";
import WeddingMemory from "./sections/WeddingMemory/WeddingMemory";
import ComfortRoom from "./sections/ComfortRoom/ComfortRoom";
import Apartment from "./sections/Apartment/Apartment";
import MemoryVault from "./sections/MemoryVault/MemoryVault";
import MusicRoom from "./sections/MusicRoom/MusicRoom";
import FinalScene from "./sections/FinalScene/FinalScene";
import useWeather from "../hooks/useWeather";
import RainMode from "./components/RainMode";
import SecretLetter from "./components/SecretLetter";
import OpenWhenYouNeedMe from "./sections/OpenWhenYouNeedMe/OpenWhenYouNeedMe";
import MemoryWall from "./sections/MemoryWall/MemoryWall";
import ReunionClock from "./sections/ReunionClock/ReunionClock";
import CustomCursor from "./components/CustomCursor";
import Constellation from "./sections/Constellation/Constellation";
import OurWorld from "./sections/OurWorld/OurWorld";

export default function App() {

  const { isRaining } = useWeather();
  const [entered, setEntered] = useState(false);

  return (
    <div className="relative overflow-hidden">

      {isRaining && <RainMode />}

      <CustomCursor />

      {/* Gate: locks scroll and hides everything until Welcome is clicked */}
      {!entered && (
        <div className="fixed inset-0 z-50">
          <RainGate onEnter={() => setEntered(true)} />
        </div>
      )}

      {/* Rest of the site — only mounted after entering */}
      {entered && (
        <>
          <Hero />
          <HerMajesty />
          <HotelStory />
          <TextingRealization />
          <WeddingMemory />
          <OurWorld />
          <ComfortRoom />
          <Apartment />
          <MemoryVault />
          <MemoryWall />
          <Constellation />
          <ReunionClock />
          <MusicRoom />
          <OpenWhenYouNeedMe />
          <FinalScene />
          <SecretLetter />
        </>
      )}

    </div>
  );
}