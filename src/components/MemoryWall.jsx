import { motion } from "framer-motion";
import { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

const tilt = [-6, 4, -3, 6, -4, 3];
const lift = ["", "md:mt-10", "", "md:mt-8", "md:-mt-2"];

export default function MemoryWall() {
  return (
    <Section>
      <Reveal><H>{content.text.wallTitle}</H></Reveal>
      <div className="flex flex-wrap justify-center gap-x-2 gap-y-8">
        {content.ourPhotos.map((p, i) => (
          <motion.figure
            key={p.caption}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilt[i % tilt.length] }}
            whileHover={{ rotate: 0, scale: 1.06, zIndex: 10 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className={`w-40 bg-cream p-2 pb-8 shadow-[0_12px_30px_rgba(0,0,0,0.6)] md:w-56 ${lift[i % lift.length]}`}
          >
            <div className="aspect-square bg-ink/90">
              {p.src ? <img src={p.src} alt={p.caption} className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center bg-gradient-to-br from-zinc-800 to-zinc-900 text-gold/60">✦</div>}
            </div>
            <figcaption className="mt-3 font-serif text-lg italic text-ink">{p.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
