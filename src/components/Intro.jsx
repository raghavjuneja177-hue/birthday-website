import { motion } from "framer-motion";
import { content } from "../data/content";

export default function Intro({ onEnter }) {
  const t = content.text;
  const fade = (delay) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.6, delay } });
  return (
    <motion.div className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-6 px-6 text-center" exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 1 }}>
      <motion.div className="absolute h-72 w-72 rounded-full bg-gold/10 blur-3xl" animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 7, repeat: Infinity }} />
      <motion.h1 {...fade(0.6)} className="glow relative font-serif text-5xl font-medium leading-tight md:text-7xl">{t.introLine1}</motion.h1>
      <motion.p {...fade(2.4)} className="relative text-lg text-cream/70 md:text-xl">{t.introLine2}</motion.p>
      <motion.button {...fade(4)} onClick={onEnter} className="glass relative mt-6 rounded-full px-8 py-3 text-blush transition hover:bg-white/10 active:scale-95">{t.introButton}</motion.button>
    </motion.div>
  );
}
