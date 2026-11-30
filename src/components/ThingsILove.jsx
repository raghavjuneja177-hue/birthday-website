import { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

export default function ThingsILove() {
  return (
    <Section>
      <Reveal><H>{content.text.thingsTitle}</H></Reveal>
      <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
        {content.things.map((t, i) => (
          <Reveal key={t.title} delay={(i % 3) * 0.1}>
            <div className="glass h-full rounded-3xl p-7 text-left transition hover:border-gold/40">
              <h3 className="font-serif text-2xl text-gold">{t.title}</h3>
              <p className="mt-3 text-cream/70">{t.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
