"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { photos } from "@/data/photos";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ff8cc7]">Floating Gallery</p>
            <h2 className="font-display mt-3 text-4xl sm:text-6xl">Not a grid. A memory orbit.</h2>
          </div>
          <p className="max-w-md text-white/64">Tap a photo to open the cinematic viewer.</p>
        </div>
        <div className="grid min-h-[720px] gap-6 md:grid-cols-6 md:grid-rows-6">
          {photos.map((photo, index) => (
            <motion.button
              data-reveal
              key={photo.src}
              className={`glass relative overflow-hidden rounded-3xl p-3 text-left ${
                index === 0
                  ? "md:col-span-3 md:row-span-4"
                  : index === 1
                    ? "md:col-span-3 md:row-span-3"
                    : index === 2
                      ? "md:col-span-2 md:row-span-3"
                      : "md:col-span-2 md:row-span-2"
              }`}
              onClick={() => setActive(photo)}
              whileHover={{ scale: 1.025, rotate: index % 2 ? 1.2 : -1.2 }}
            >
              <div className="relative h-full min-h-72 overflow-hidden rounded-2xl">
                <Image src={photo.src} alt={photo.title} fill className="object-cover" sizes="(max-width: 768px) 92vw, 40vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-3xl">{photo.title}</h3>
                  <p className="mt-1 text-sm text-white/74">{photo.note}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      {active && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/86 p-4 backdrop-blur-xl" onClick={() => setActive(null)}>
          <button className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white text-black" aria-label="Close photo">
            <FiX />
          </button>
          <div className="relative aspect-[4/5] w-[min(92vw,560px)] overflow-hidden rounded-[2rem]">
            <Image src={active.src} alt={active.title} fill className="object-cover" sizes="92vw" />
          </div>
        </div>
      )}
    </section>
  );
}
