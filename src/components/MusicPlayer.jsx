import { useState } from "react";
import { content } from "../data/content";

// Never autoplays. App.jsx starts it only after the "Tap to enter" click.
// The ♪ button only appears once you've set musicSrc in content.js.
export default function MusicPlayer({ audio, show }) {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <audio data-bg ref={audio} src={content.musicSrc || undefined} loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {show && content.musicSrc && (
        <button onClick={() => (playing ? audio.current.pause() : audio.current.play())} aria-label={playing ? "Pause music" : "Play music"} className="glass fixed bottom-5 right-5 z-30 h-11 w-11 rounded-full text-gold">
          {playing ? "❚❚" : "♪"}
        </button>
      )}
    </>
  );
}
