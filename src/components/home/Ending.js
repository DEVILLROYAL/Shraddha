import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function Ending() {
  return (
    <section className="relative z-10 min-h-screen overflow-hidden px-5 py-28 sm:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3a2035]/70 to-[#ffe0a4]/45" />
      <div className="relative mx-auto grid min-h-[70vh] max-w-5xl place-items-center text-center">
        <div data-reveal>
          <p className="text-sm font-semibold uppercase tracking-[.28em] text-[#ffd27a]">Sunrise</p>
          <h2 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">Tomorrow is already saving a golden scene for her.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/76">
            Until then, this little night-sky website says: keep smiling, keep filming, keep becoming.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/night" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black">
              Open secret night <FiArrowRight />
            </Link>
            <Link href="/influencer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white">
              Influencer cards
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
