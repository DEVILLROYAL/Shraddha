"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(selector = "[data-reveal]") {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(selector).forEach((item) => {
        gsap.fromTo(
          item,
          { y: 90, opacity: 0, filter: "blur(18px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.25,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%"
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, [selector]);
}
