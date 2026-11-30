import Media, { Reveal, Section } from "./Media";
import { content } from "../data/content";

export default function FinalSection({ onRestart }) {
  const t = content.text;
  return (
    <Section>
      <Reveal className="w-full max-w-lg"><Media src={content.finalPhoto} label="Final photo" className="aspect-[4/5] w-full" /></Reveal>
      <Reveal><p className="font-serif text-2xl text-cream/65 md:text-3xl">{t.finalLine1}</p></Reveal>
      <Reveal delay={0.8}><p className="max-w-xl font-serif text-2xl text-cream/90 md:text-3xl">{t.finalLine2}</p></Reveal>
      <Reveal delay={0.6}><h2 className="glow font-serif text-5xl font-medium leading-tight text-gold md:text-7xl">{t.finalTitle} {content.herName} ❤️</h2></Reveal>
      <Reveal><p className="text-lg leading-loose text-cream/70">{t.closing.map((l) => <span key={l}>{l}<br /></span>)}</p></Reveal>
      <Reveal><p className="text-sm text-blush/80">{content.psLine}</p></Reveal>
      <button onClick={onRestart} className="glass rounded-full px-7 py-3 text-cream/80 transition hover:bg-white/10 active:scale-95">{t.restart}</button>
    </Section>
  );
}
