import { useEffect, useRef } from "react";
import Media, { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

function AutoPlayVideo({ src, label, className }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.5,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <Media
      ref={videoRef}
      video
      src={src}
      label={label}
      className={className}
    />
  );
}

export default function Memories() {
  return (
    <Section>
      <Reveal>
        <H>{content.text.memoriesTitle}</H>
      </Reveal>

      <div className="relative w-full max-w-2xl border-l border-gold/30 pl-8 text-left">
        {content.memories.map((m, i) => (
          <Reveal key={m.title} className="relative mb-14 last:mb-0">
            <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full bg-gold shadow-[0_0_14px_#d9b26f]" />

            <h3 className="mb-3 font-serif text-3xl">
              {m.title}
            </h3>

            <AutoPlayVideo
              src={m.src}
              label={m.title}
              className="aspect-[9/16] w-full max-w-[15rem] md:max-w-xs"
            />

            <p className="mt-3 text-cream/60">
              {m.caption}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}