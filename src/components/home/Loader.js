"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-black text-center"
          exit={{ opacity: 0, scale: 1.08, filter: "blur(18px)" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          <div className="px-6">
            <motion.div
              className="mx-auto mb-8 size-3 rounded-full bg-[#ffd27a] shadow-[0_0_42px_18px_rgba(255,210,122,.55)]"
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.3, 1], opacity: 1 }}
              transition={{ duration: 1.1 }}
            />
            <motion.p className="text-lg text-white/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              The lights may be gone...
            </motion.p>
            <motion.h1
              className="font-display mt-3 text-3xl text-white sm:text-5xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.55, duration: 0.9 }}
            >
              but tonight does not have to be boring.
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
