"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import MusicPlayer from "@/components/shared/MusicPlayer";
import Starfield from "@/components/shared/Starfield";
import { tips } from "@/data/photos";

export default function InfluencerPage() {
  return (
    <main className="min-h-screen overflow-hidden px-5 py-8 sm:px-8">
      <Starfield density={70} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/85">
          <FiArrowLeft /> Home
        </Link>
        <section className="grid min-h-[82vh] items-center gap-10 py-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ffd27a]">Creator Mode</p>
            <h1 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">Shraddha's influencer starter deck.</h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-white/70">Swipe, drag, or scroll through tiny reminders made for a future content creator.</p>
          </div>
          <div className="flex snap-x gap-5 overflow-x-auto pb-6 [scrollbar-width:none]">
            {tips.map((tip, index) => (
              <motion.article
                className="glass grid h-[460px] min-w-[82vw] snap-center place-items-center rounded-[2rem] p-8 text-center sm:min-w-[360px]"
                drag="x"
                dragConstraints={{ left: -80, right: 80 }}
                key={tip.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -12 }}
              >
                <div>
                  <div className="text-7xl">{tip.icon}</div>
                  <h2 className="font-display mt-8 text-4xl">{tip.title}</h2>
                  <p className="mt-4 text-2xl font-semibold text-[#ffd27a]">{tip.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
        <Link href="/night" className="mb-28 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black">
          Find the secret world <FiArrowRight />
        </Link>
      </div>
      <MusicPlayer />
    </main>
  );
}
