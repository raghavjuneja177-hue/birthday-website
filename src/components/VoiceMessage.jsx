import { useRef, useState } from "react";
import { Reveal, Section, H } from "./Media";
import { content } from "../data/content";

const bars = Array.from(
  { length: 32 },
  (_, i) =>
    22 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 3) * 6
);

export default function VoiceMessage() {
  const t = content.text;

  const ref = useRef(null);
  const waveformRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const [dragging, setDragging] = useState(false);

  // Pause background music
  const pauseBackgroundMusic = () => {
    const bgMusic = document.querySelector("audio[data-bg]");

    if (bgMusic) {
      bgMusic.pause();
    }
  };

  // Resume background music
  const resumeBackgroundMusic = () => {
    const bgMusic = document.querySelector("audio[data-bg]");

    if (bgMusic) {
      bgMusic.play().catch(() => {});
    }
  };

  // Play / Pause voice
  const toggle = async () => {
    if (!ref.current) return;

    if (playing) {
      ref.current.pause();
      return;
    }

    pauseBackgroundMusic();

    try {
      await ref.current.play();
    } catch (error) {
      console.error("VOICE PLAY ERROR:", error);
    }
  };

  // Voice finished
  const handleEnded = () => {
    setPlaying(false);
    setPct(0);

    // Music starts again
    resumeBackgroundMusic();
  };

  // Seek to mouse/touch position
  const seekToPosition = (clientX) => {
    if (
      !ref.current ||
      !waveformRef.current ||
      !ref.current.duration
    ) {
      return;
    }

    const rect =
      waveformRef.current.getBoundingClientRect();

    const percentage = Math.max(
      0,
      Math.min(
        1,
        (clientX - rect.left) / rect.width
      )
    );

    ref.current.currentTime =
      percentage * ref.current.duration;

    setPct(percentage * 100);
  };

  // Start drag
  const handlePointerDown = (e) => {
    if (!ref.current?.duration) return;

    setDragging(true);

    e.currentTarget.setPointerCapture(e.pointerId);

    seekToPosition(e.clientX);
  };

  // While dragging
  const handlePointerMove = (e) => {
    if (!dragging) return;

    seekToPosition(e.clientX);
  };

  // Stop drag
  const handlePointerUp = (e) => {
    if (!dragging) return;

    seekToPosition(e.clientX);

    setDragging(false);

    try {
      e.currentTarget.releasePointerCapture(
        e.pointerId
      );
    } catch {}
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

          {/* Hidden audio element */}
          <audio
            ref={ref}
            src="/assets/voice.mpeg"
            preload="metadata"
            onPlay={() => {
              setPlaying(true);
              pauseBackgroundMusic();
            }}
            onPause={() => {
              setPlaying(false);
            }}
            onEnded={handleEnded}
            onTimeUpdate={(e) => {
              if (!dragging) {
                const duration =
                  e.target.duration || 1;

                setPct(
                  (e.target.currentTime /
                    duration) *
                    100
                );
              }
            }}
            onError={(e) => {
              console.error(
                "AUDIO ERROR:",
                e.currentTarget.error
              );
            }}
          />

          {/* Play button */}
          <button
            onClick={toggle}
            aria-label={
              playing
                ? "Pause voice message"
                : "Play voice message"
            }
            className="h-14 w-14 shrink-0 rounded-full bg-gold/90 text-ink shadow-[0_0_30px_rgba(217,178,111,0.4)] active:scale-95"
          >
            {playing ? "❚❚" : "▶"}
          </button>

          {/* Draggable waveform */}
          <div
            ref={waveformRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => setDragging(false)}
            className={`flex h-10 flex-1 items-center gap-[3px] select-none touch-none ${
              dragging
                ? "cursor-grabbing"
                : "cursor-grab"
            }`}
          >
            {bars.map((h, i) => (
              <span
                key={i}
                className={`w-[3px] rounded-full ${
                  (i / bars.length) * 100 < pct
                    ? "bg-blush"
                    : "bg-white/20"
                }`}
                style={{
                  height: `${h}%`,
                }}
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