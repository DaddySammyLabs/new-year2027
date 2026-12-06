import { useState } from "react";

import Hero from "../components/Hero/Hero";
import Program from "../components/Program/Program";
import About from "@/components/About/About";
import Location from "@/components/Location/Location";
import Booking from "@/components/Booking/Booking";
import VideoSection from "@/components/VideoSection/VideoSection";

import Navigation from "../components/Navigation/Navigation";
import LanguageModal from "../components/LanguageModal/LanguageModal";

const Home = ({ t, language, changeLanguage }) => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  return (
    <>
      <main>
        <Hero t={t} />
        <Program t={t} />
        <About t={t} />
        <Location t={t} />
        <VideoSection t={t} />
        <Booking t={t} />
      </main>

      <Navigation
        t={t}
        language={language}
        onOpenLanguage={() => setIsLanguageOpen(true)}
      />

      <LanguageModal
        isOpen={isLanguageOpen}
        language={language}
        onClose={() => setIsLanguageOpen(false)}
        onChange={(lang) => {
          changeLanguage(lang);
          setIsLanguageOpen(false);
        }}
      />
    </>
  );
};

export default Home;
