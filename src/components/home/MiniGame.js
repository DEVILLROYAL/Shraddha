"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const stars = Array.from({ length: 9 }, (_, index) => ({
  id: index,
  left: 8 + ((index * 29) % 82),
  top: 12 + ((index * 37) % 70)
}));

export default function MiniGame() {
  const [caught, setCaught] = useState([]);
  const won = caught.length === stars.length;

  return (
    <section className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ffd27a]">Mini Game</p>
          <h2 className="font-display mt-3 text-4xl sm:text-6xl">Catch stars for Shraddha.</h2>
        </div>
        <div data-reveal className="glass relative h-[520px] overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,210,122,.18),transparent_38%)]" />
          {stars.map((star) => (
            <motion.button
              aria-label="Catch star"
              className="absolute text-3xl"
              key={star.id}
              style={{ left: `${star.left}%`, top: `${star.top}%` }}
              animate={caught.includes(star.id) ? { scale: 0, opacity: 0 } : { y: [0, -16, 0], rotate: [0, 18, 0] }}
              transition={{ duration: 2.2, repeat: caught.includes(star.id) ? 0 : Infinity, ease: "easeInOut" }}
              onClick={() => setCaught((items) => (items.includes(star.id) ? items : [...items, star.id]))}
            >
              ✨
            </motion.button>
          ))}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-black/35 p-5 backdrop-blur">
            <p className="text-xl font-semibold">{won ? "Achievement unlocked: Smile restored." : `${caught.length}/${stars.length} stars caught`}</p>
            <button className="rounded-full bg-white px-5 py-3 font-semibold text-black" onClick={() => setCaught([])}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
