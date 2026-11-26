import { useState, useEffect } from "react";

import RainGate from "./sections/RainGate/raingate";
import BirthdayGate from "./components/BirthdayGate";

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

function isBirthdayInUK(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "numeric",
  }).formatToParts(date);

  const day = Number(parts.find((part) => part.type === "day")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);

  return day === 1 && month === 12;
}

function isBirthdayTestEnabled() {
  if (typeof window === "undefined") {
    return false;
  }

  const param = new URLSearchParams(window.location.search).get("birthdayTest");
  return param === "1" || param === "true";
}

function shouldShowBirthdayGate() {
  return isBirthdayInUK() || isBirthdayTestEnabled();
}

export default function App() {
  const { isRaining } = useWeather();

  const [entered, setEntered] = useState(false);
  const [isBirthday, setIsBirthday] = useState(shouldShowBirthdayGate);

  useEffect(() => {
    const checkBirthday = () => {
      setIsBirthday(shouldShowBirthdayGate());
    };

    checkBirthday();
    const interval = window.setInterval(checkBirthday, 60000);

    return () => window.clearInterval(interval);
  }, []);

  const handleEnter = () => setEntered(true);

  return (
    <div className="relative overflow-hidden">
      {isRaining && <RainMode />}
      <CustomCursor />

      {!entered && isBirthday && (
        <div className="fixed inset-0 z-[99999]">
          <BirthdayGate onEnter={handleEnter} />
        </div>
      )}

      {!entered && !isBirthday && (
        <div className="fixed inset-0 z-[99999]">
          <RainGate onEnter={handleEnter} />
        </div>
      )}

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