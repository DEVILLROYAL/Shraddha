"use client";

import { motion } from "framer-motion";
import { floatingMessages, letters } from "@/data/photos";

const chapters = [
  ["Power cut", "The room gets dark, the phone battery matters, and boredom starts acting dramatic."],
  ["Moonrise", "Then the night quietly switches on a softer light."],
  ["Dream mode", "Somewhere between heat, silence, and scrolling, a creator era starts loading."],
  ["Sunrise", "Tomorrow brings fresh light. Tonight brings proof that she is loved."]
];

export default function StorySection() {
  return (
    <section id="story" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ffd27a]">Interactive Story</p>
          <h2 className="font-display mt-3 text-4xl sm:text-6xl">From blackout to glow-up.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-4">
          {chapters.map(([title, text], index) => (
            <motion.article
              data-reveal
              className="glass min-h-64 rounded-3xl p-6"
              key={title}
              whileHover={{ y: -10, rotate: index % 2 ? 1.5 : -1.5 }}
            >
              <span className="text-4xl">{["🌑", "🌙", "🎬", "🌅"][index]}</span>
              <h3 className="font-display mt-8 text-3xl">{title}</h3>
              <p className="mt-4 leading-7 text-white/68">{text}</p>
            </motion.article>
          ))}
        </div>
        <div className="mt-20 grid gap-5 md:grid-cols-5">
          {floatingMessages.map((message, index) => (
            <motion.div
              data-reveal
              className="rounded-3xl border border-white/10 bg-white/[.06] p-5 text-center text-lg font-semibold text-white"
              key={message}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
            >
              {message}
            </motion.div>
          ))}
        </div>
        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {letters.map((letter) => (
            <blockquote data-reveal className="glass rounded-3xl p-6 text-lg leading-8 text-white/82" key={letter}>
              “{letter}”
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
