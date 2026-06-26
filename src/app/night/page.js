"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import MusicPlayer from "@/components/shared/MusicPlayer";
import Starfield from "@/components/shared/Starfield";
import { photos } from "@/data/photos";

const MoonScene = dynamic(() => import("@/components/shared/MoonScene"), { ssr: false });

export default function NightPage() {
  return (
    <main className="min-h-screen overflow-hidden px-5 py-8 sm:px-8">
      <Starfield density={120} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/85">
          <FiArrowLeft /> Home
        </Link>
        <section className="grid min-h-[86vh] items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ff8cc7]">Secret Page</p>
            <h1 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">A hidden sky for one very bored star.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/72">
              Shraddha, this night is not empty. It is just quietly making space for your next bright thing.
            </p>
          </div>
          <div className="h-[420px]">
            <MoonScene />
          </div>
        </section>
        <section className="grid gap-5 pb-32 md:grid-cols-5">
          {photos.map((photo, index) => (
            <motion.div
              className="glass relative aspect-[3/4] overflow-hidden rounded-3xl"
              key={photo.src}
              animate={{ y: [0, index % 2 ? 18 : -18, 0] }}
              transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src={photo.src} alt={photo.title} fill className="object-cover" sizes="20vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-2xl">{photo.title}</p>
            </motion.div>
          ))}
        </section>
      </div>
      <MusicPlayer />
    </main>
  );
}
