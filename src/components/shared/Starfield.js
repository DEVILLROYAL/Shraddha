"use client";

import { useMemo } from "react";

function seededValue(index, salt) {
  let value = (index + 1) * 2654435761 + salt * 1597334677;
  value ^= value << 13;
  value ^= value >>> 17;
  value ^= value << 5;

  return ((value >>> 0) % 10000) / 10000;
}

function range(index, salt, min, max) {
  return Number((min + seededValue(index, salt) * (max - min)).toFixed(3));
}

export default function Starfield({ density = 92 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: density }, (_, i) => ({
        id: i,
        x: range(i, 1, 0, 100),
        y: range(i, 2, 0, 100),
        size: range(i, 3, 0.8, 3.4),
        delay: range(i, 4, 0, 4),
        duration: range(i, 5, 2, 4.5)
      })),
    [density]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="aurora absolute inset-x-[-10%] top-[-8%] h-[54vh] opacity-80" />
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            boxShadow: "0 0 16px rgba(255,255,255,.8)",
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`
          }}
        />
      ))}
      <span className="absolute left-0 top-12 h-px w-28 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 shadow-[0_0_18px_white] [animation:shooting_8s_linear_infinite]" />
    </div>
  );
}
