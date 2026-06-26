"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiMoon, FiStar } from "react-icons/fi";

const MoonScene = dynamic(() => import("@/components/shared/MoonScene"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative z-10 min-h-screen overflow-hidden px-5 pb-24 pt-10 sm:px-8">
      <div className="absolute right-[-7rem] top-10 h-[42vh] w-[42vh] opacity-90 sm:right-8 sm:h-[52vh] sm:w-[52vh]">
        <MoonScene />
      </div>
      <div className="mx-auto grid min-h-[86vh] max-w-7xl items-end gap-10 lg:grid-cols-[1.02fr_.98fr]">
        <div className="relative z-10 pb-8">
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1 }}
          >
            <FiMoon /> Tonight With Shraddha
          </motion.div>
          <motion.h1
            className="font-display max-w-4xl text-5xl leading-[0.96] text-white sm:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.25, duration: 1.1, ease: "easeOut" }}
          >
            A little universe for Shraddha Yadav.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-base leading-8 text-white/72 sm:text-lg"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.55, duration: 0.8 }}
          >
            Power cut outside. Main character energy inside. A night of stars, photos, dreams, and tiny reasons to smile.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.8 }}
          >
            <a className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black" href="#story">
              Begin the night <FiArrowRight />
            </a>
            <Link className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white" href="/influencer">
              Creator cards <FiStar />
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="relative mx-auto mb-5 aspect-[4/5] w-[min(84vw,430px)] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_36px_120px_rgba(0,0,0,.55)]"
          initial={{ opacity: 0, rotate: -4, y: 70 }}
          animate={{ opacity: 1, rotate: 2, y: 0 }}
          transition={{ delay: 3.45, duration: 1.1 }}
        >
          <Image src="/images/hero.jpg" alt="Shraddha smiling in the mountains" fill priority className="object-cover" sizes="(max-width: 768px) 84vw, 430px" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-black/30 p-4 backdrop-blur-md">
            <p className="text-sm uppercase text-[#ffd27a]">Tonight's headline</p>
            <p className="font-display text-2xl">She is still the brightest thing on screen.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
