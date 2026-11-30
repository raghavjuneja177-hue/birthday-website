import Media, { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

// The emotional highlight: clips first, a long pause, then the line.
export default function LittleThings() {
  const t = content.text;
  return (
    <Section className="gap-12">
      <Reveal><H>{t.littleTitle}</H></Reveal>
      <div className="-mx-6 flex w-screen snap-x gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:w-full md:justify-center">
        {content.littleThings.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.1} className="shrink-0 snap-center">
            <Media ambient src={c.src} label={c.label} video className="aspect-[9/16] w-36 md:w-44" />
          </Reveal>
        ))}
      </div>
      <Reveal><p className="font-serif text-2xl text-cream/55 md:text-3xl">{t.littleLine1}</p></Reveal>
      <Reveal delay={2.6}><p className="glow font-serif text-5xl italic text-blush md:text-7xl">{t.littleLine2}</p></Reveal>
    </Section>
  );
}
