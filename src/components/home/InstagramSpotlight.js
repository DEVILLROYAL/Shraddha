"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { FiCamera, FiExternalLink, FiHeart, FiPlay, FiUsers } from "react-icons/fi";
import { instagramProfile } from "@/data/instagram";
import { photos } from "@/data/photos";

const statIcons = [FiUsers, FiCamera, FiHeart, FiPlay];

export default function InstagramSpotlight() {
  return (
    <section id="instagram" className="relative z-10 overflow-hidden px-5 py-24 sm:px-8">
      <div className="absolute inset-x-0 top-20 h-72 bg-[radial-gradient(circle_at_50%_0%,rgba(255,109,179,.22),transparent_62%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div data-reveal className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ffd27a]">Instagram Profile</p>
            <h2 className="font-display mt-3 text-4xl leading-tight sm:text-6xl">Her creator profile, inside the story.</h2>
          </div>
          <a
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black"
            href={instagramProfile.profileUrl}
            rel="noreferrer"
            target="_blank"
          >
            <FaInstagram /> Open live profile <FiExternalLink />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-[.92fr_1.08fr]">
          <motion.div data-reveal className="glass overflow-hidden rounded-[2rem] p-4" whileHover={{ y: -8 }}>
            <div className="rounded-[1.6rem] border border-white/10 bg-[#090914]/92 p-4 shadow-2xl">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xl font-semibold">
                  <FaInstagram className="text-[#ff6db3]" />
                  Shraddha
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">Creator Mode</span>
              </div>

              <div className="flex items-center gap-5">
                <div className="relative size-24 shrink-0 rounded-full bg-gradient-to-br from-[#ffd27a] via-[#ff6db3] to-[#8d69ff] p-1">
                  <div className="relative h-full overflow-hidden rounded-full bg-black">
                    <Image src={instagramProfile.avatar} alt="Shraddha profile avatar" fill className="object-cover" sizes="96px" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-3xl">{instagramProfile.name}</h3>
                  <p className="mt-1 text-sm font-semibold tracking-[.08em] text-[#ff8cc7]">{instagramProfile.handle}</p>
                  <p className="mt-2 text-sm font-semibold text-white/54">{instagramProfile.role}</p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/66">{instagramProfile.bio}</p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-4 gap-2 text-center">
                {instagramProfile.stats.map((stat) => (
                  <div className="rounded-2xl bg-white/[.07] px-2 py-4" key={stat.label}>
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[.16em] text-white/48">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none]">
                {instagramProfile.highlights.map((highlight) => (
                  <div className="w-20 shrink-0 text-center" key={highlight.title}>
                    <div className="relative mx-auto size-16 rounded-full bg-gradient-to-br from-[#ffd27a] via-[#ff6db3] to-[#8d69ff] p-[3px]">
                      <div className="relative h-full overflow-hidden rounded-full bg-black">
                        <Image src={highlight.image} alt={`${highlight.title} highlight`} fill className="object-cover" sizes="64px" />
                      </div>
                    </div>
                    <p className="mt-2 truncate text-xs text-white/70">{highlight.title}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-3 gap-2">
                {photos.map((photo, index) => (
                  <motion.div
                    className="relative aspect-square overflow-hidden rounded-2xl bg-white/5"
                    key={photo.src}
                    whileHover={{ scale: 1.04 }}
                  >
                    <Image src={photo.src} alt={photo.title} fill className="object-cover" sizes="(max-width: 768px) 30vw, 160px" />
                    {index === 0 && <div className="absolute inset-0 bg-gradient-to-tr from-black/45 to-transparent" />}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <div data-reveal className="grid gap-4 sm:grid-cols-2">
              {instagramProfile.stats.map((stat, index) => {
                const Icon = statIcons[index];

                return (
                  <motion.article className="glass rounded-3xl p-6" key={stat.label} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }}>
                    <Icon className="text-3xl text-[#ffd27a]" />
                    <p className="mt-8 text-sm font-semibold uppercase tracking-[.2em] text-white/48">{stat.label}</p>
                    <h3 className="mt-2 text-3xl font-bold">{stat.value}</h3>
                    <p className="mt-3 leading-7 text-white/64">{stat.tone}</p>
                  </motion.article>
                );
              })}
            </div>

            <div data-reveal className="glass rounded-[2rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[.24em] text-[#ff8cc7]">Story Ideas</p>
                  <h3 className="font-display mt-2 text-3xl">Tap-worthy highlights.</h3>
                </div>
                <FaInstagram className="text-4xl text-[#ff6db3]" />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {instagramProfile.highlights.map((highlight) => (
                  <article className="rounded-2xl border border-white/10 bg-white/[.06] p-4" key={highlight.title}>
                    <p className="font-semibold text-[#ffd27a]">{highlight.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/64">{highlight.caption}</p>
                  </article>
                ))}
              </div>
            </div>

            <div data-reveal className="glass rounded-[2rem] p-6">
              <p className="text-sm font-semibold uppercase tracking-[.24em] text-[#ffd27a]">Reel Bank</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {instagramProfile.reels.map((idea) => (
                  <span className="rounded-full border border-white/10 bg-white/[.07] px-4 py-2 text-sm font-semibold text-white/76" key={idea}>
                    {idea}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
