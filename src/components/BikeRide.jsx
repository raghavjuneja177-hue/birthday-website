import Media, { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

export default function BikeRide() {
  const t = content.text;
  return (
    <Section>
      <Reveal><H>{t.bikeTitle}</H></Reveal>
      <Reveal className="w-full"><Media video src={content.bikeVideos[0]} label="Ride video" className="aspect-video w-full md:aspect-[21/9]" /></Reveal>
      <div className="space-y-4 font-serif text-2xl md:text-4xl">
        {t.bikeLines.map((line, i) => (
          <Reveal key={line} delay={i * 0.7}>
            <p className={i === t.bikeLines.length - 1 ? "glow text-gold" : "text-cream/60"}>{line}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="w-full max-w-md"><Media src={content.bikePhoto} label="Ride photo" className="aspect-[4/5] w-full" /></Reveal>
    </Section>
  );
}
