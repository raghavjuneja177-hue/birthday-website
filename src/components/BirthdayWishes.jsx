import { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

export default function BirthdayWishes() {
  const last = content.wishes.length - 1;
  return (
    <Section>
      <Reveal><H>{content.text.wishesTitle}</H></Reveal>
      <div className="max-w-2xl space-y-14 md:space-y-20">
        {content.wishes.map((w, i) => (
          <Reveal key={i}>
            <p className={`font-serif text-2xl leading-snug md:text-4xl ${i === last ? "text-gold" : "text-cream/90"}`}>{w}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
