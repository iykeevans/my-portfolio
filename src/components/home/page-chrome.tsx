import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { CustomCursor } from "./custom-cursor";

export function PageChrome() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });
  const [percentage, setPercentage] = useState("000%");

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercentage(`${String(Math.round(latest * 100)).padStart(3, "0")}%`);
  });

  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-ink"
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{
          duration: 0.7,
          delay: 1.15,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <motion.span
          className="font-mono text-xs tracking-[0.25em] text-paper uppercase sm:text-[15px] sm:tracking-[0.35em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -16] }}
          transition={{
            duration: 1.15,
            times: [0, 0.3, 0.75, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          IKENNA&nbsp;EZEANI
        </motion.span>
      </motion.div>

      <div className="fixed inset-x-0 top-0 z-[60] h-[3px]">
        <motion.div
          className="h-full origin-left bg-rust"
          style={{ scaleX: progress }}
        />
      </div>
      <div className="fixed right-6 bottom-6 z-[55] hidden font-mono text-xs tracking-[0.1em] text-white opacity-50 mix-blend-difference sm:block">
        {percentage}
      </div>
      <CustomCursor />
    </>
  );
}
