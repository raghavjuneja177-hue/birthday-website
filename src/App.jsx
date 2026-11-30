import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll } from "framer-motion";
import Intro from "./components/Intro";
import HerSection from "./components/HerSection";
import ThingsILove from "./components/ThingsILove";
import Memories from "./components/Memories";
import BikeRide from "./components/BikeRide";
import LittleThings from "./components/LittleThings";
import MemoryWall from "./components/MemoryWall";
import VoiceMessage from "./components/VoiceMessage";
import BirthdayWishes from "./components/BirthdayWishes";
import FinalSection from "./components/FinalSection";
import MusicPlayer from "./components/MusicPlayer";

const stars = Array.from({ length: 50 }, () => ({
  l: Math.random() * 100, t: Math.random() * 100, s: 1 + Math.random() * 2, d: Math.random() * 5,
}));

export default function App() {
  const [entered, setEntered] = useState(false);
  const audio = useRef(null);
  const { scrollYProgress } = useScroll();

  const enter = () => {
    setEntered(true);
    audio.current?.play().catch(() => {}); // only runs after her tap; does nothing if no music file
  };
  const restart = () => {
    audio.current?.pause();
    window.scrollTo(0, 0);
    setEntered(false);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative">
      <div className="vignette" />
      {entered && <motion.div style={{ scaleX: scrollYProgress }} className="fixed left-0 top-0 z-40 h-px w-full origin-left bg-gold/70" />}
      <div className="pointer-events-none fixed inset-0 z-0">
        {stars.map((s, i) => (
          <span key={i} className="star" style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
        ))}
      </div>
      <MusicPlayer audio={audio} show={entered} />
      <AnimatePresence mode="wait">
        {!entered ? (
          <Intro key="intro" onEnter={enter} />
        ) : (
          <motion.main key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4 }} className="relative z-10">
            <HerSection />
            <ThingsILove />
            <Memories />
            <BikeRide />
            <LittleThings />
            <MemoryWall />
            <VoiceMessage />
            <BirthdayWishes />
            <FinalSection onRestart={restart} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
