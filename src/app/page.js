"use client";

import Loader from "@/components/home/Loader";
import Hero from "@/components/home/Hero";
import StorySection from "@/components/home/StorySection";
import Gallery from "@/components/home/Gallery";
import InstagramSpotlight from "@/components/home/InstagramSpotlight";
import MiniGame from "@/components/home/MiniGame";
import Ending from "@/components/home/Ending";
import MusicPlayer from "@/components/shared/MusicPlayer";
import Starfield from "@/components/shared/Starfield";
import { useLenis } from "@/hooks/useLenis";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Home() {
  useLenis();
  useScrollReveal();

  return (
    <main>
      <Loader />
      <Starfield />
      <Hero />
      <StorySection />
      <Gallery />
      <InstagramSpotlight />
      <MiniGame />
      <Ending />
      <MusicPlayer />
    </main>
  );
}
