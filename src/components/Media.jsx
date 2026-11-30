import { useState } from "react";
import { motion } from "framer-motion";

// Soft blur-in on scroll
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ children, className = "" }) {
  return (
    <section className={`mx-auto flex min-h-[85svh] w-full max-w-5xl flex-col items-center justify-center gap-10 px-6 py-20 text-center md:gap-14 md:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function H({ children }) {
  return <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl">{children}</h2>;
}

// Shows your photo/video if `src` is set, otherwise an intentional placeholder.
// `ambient` = silent looping autoplay clip (for short "little things" videos).
export default function Media({ src, label = "photo", video = false, ambient = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  const isVideo = video || /\.(mp4|webm|mov)$/i.test(src || "");
  return (
    <div className={`relative overflow-hidden rounded-3xl glass ${className}`}>
      {src && !failed ? (
        isVideo ? (
          <video src={src} onError={() => setFailed(true)} playsInline loop autoPlay muted className="h-full w-full object-cover"/>
        ) : (
          <img src={src} alt={label} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
        )
      ) : (
        <div className="relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-[#18141a] via-[#110e11] to-[#1e1618] p-4">
          <div className="absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute inset-2 rounded-[1.25rem] border border-white/10" />
          <div className="relative text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-sm text-gold/80">{isVideo ? "▶" : "✦"}</div>
            <p className="mt-3 font-serif text-sm italic text-cream/50">{label}</p>
          </div>
        </div>
      )}
    </div>
  );
}
