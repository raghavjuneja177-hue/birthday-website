import Media, { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

export default function HerSection() {
  const t = content.text;
  return (
    <Section>
      <Reveal><H>{t.herTitle}</H></Reveal>
      <Reveal className="w-full"><Media video src={content.herVideos[0]} label="Your main video" className="aspect-video w-full md:aspect-[21/9]" /></Reveal>
      <Reveal><p className="max-w-xl font-serif text-2xl italic leading-snug text-blush md:text-4xl">{t.herCaption}</p></Reveal>
      <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4">
        {content.herCardLabels.map((label, i) => (
          <Reveal key={label} delay={i * 0.12}><Media src={content.herPhotos[i]} label={label} className="aspect-[3/4]" /></Reveal>
        ))}
      </div>
    </Section>
  );
}
