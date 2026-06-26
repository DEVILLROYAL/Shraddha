"use client";

import { Howl } from "howler";
import { useEffect, useMemo, useState } from "react";
import { FiPause, FiPlay, FiVolume2 } from "react-icons/fi";

const tracks = [
  { name: "Night Lo-fi", src: "/audio/night.mp3" },
  { name: "Hope", src: "/audio/night.mp3" },
  { name: "Calm", src: "/audio/night.mp3" }
];

export default function MusicPlayer() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.42);

  const sound = useMemo(
    () =>
      new Howl({
        src: [tracks[active].src],
        html5: true,
        loop: true,
        volume
      }),
    [active]
  );

  useEffect(() => {
    sound.volume(volume);
  }, [sound, volume]);

  useEffect(() => {
    if (playing) sound.play();
    return () => sound.stop();
  }, [sound, playing]);

  return (
    <div className="glass fixed bottom-4 left-1/2 z-50 flex w-[min(92vw,560px)] -translate-x-1/2 items-center gap-3 rounded-full px-3 py-2 text-sm text-white">
      <button
        aria-label={playing ? "Pause music" : "Play music"}
        className="grid size-10 place-items-center rounded-full bg-white text-black"
        onClick={() => setPlaying((value) => !value)}
      >
        {playing ? <FiPause /> : <FiPlay />}
      </button>
      <select
        aria-label="Playlist"
        className="min-w-0 flex-1 rounded-full bg-white/10 px-3 py-2 outline-none"
        value={active}
        onChange={(event) => {
          setActive(Number(event.target.value));
          setPlaying(true);
        }}
      >
        {tracks.map((track, index) => (
          <option className="bg-[#151222]" key={track.name} value={index}>
            {track.name}
          </option>
        ))}
      </select>
      <FiVolume2 className="hidden text-white/75 sm:block" />
      <input
        aria-label="Volume"
        className="w-20 accent-[#ff6db3] sm:w-28"
        max="1"
        min="0"
        step="0.01"
        type="range"
        value={volume}
        onChange={(event) => setVolume(Number(event.target.value))}
      />
    </div>
  );
}
