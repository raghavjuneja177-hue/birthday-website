import { useRef, useState } from "react";
import { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

const bars = Array.from(
  { length: 32 },
  (_, i) => 22 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 3) * 6
);

export default function VoiceMessage() {
  const t = content.text;
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);

  const toggle = () => {
    if (!content.voiceSrc) return;

    if (playing) {
      ref.current.pause();
      return;
    }

    // Pause background music while voice message plays
    document.querySelector("audio[data-bg]")?.pause();

    ref.current.play().catch((err) => {
      console.error("Voice message could not be played:", err);
    });
  };

  const handleEnded = () => {
    setPlaying(false);
    setPct(0);

    // Resume background music automatically
    const bgMusic = document.querySelector("audio[data-bg]");

    if (bgMusic) {
      bgMusic.play().catch((err) => {
        console.error("Background music could not resume:", err);
      });
    }
  };

  return (
    <Section>
      <Reveal>
        <H>{t.voiceTitle}</H>
      </Reveal>

      <Reveal>
        <p className="font-serif text-2xl italic text-blush md:text-3xl">
          {t.voiceLine}
        </p>
      </Reveal>

      <Reveal className="w-full max-w-md">
        <div className="glass flex items-center gap-4 rounded-full p-3 pr-6">
          <audio
            ref={ref}
            src={content.voiceSrc || undefined}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={handleEnded}
            onTimeUpdate={(e) =>
              setPct(
                (e.target.currentTime / (e.target.duration || 1)) * 100
              )
            }
          />

          <button
            onClick={toggle}
            aria-label={
              playing ? "Pause voice message" : "Play voice message"
            }
            className="h-14 w-14 shrink-0 rounded-full bg-gold/90 text-ink shadow-[0_0_30px_rgba(217,178,111,0.4)] active:scale-95"
          >
            {playing ? "❚❚" : "▶"}
          </button>

          <div className="flex h-10 flex-1 items-center gap-[3px]">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`w-[3px] rounded-full ${
                  (i / bars.length) * 100 < pct
                    ? "bg-blush"
                    : "bg-white/20"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {!content.voiceSrc && (
          <p className="mt-4 text-xs text-cream/40">
            Your voice message will live here.
          </p>
        )}
      </Reveal>
    </Section>
  );
}