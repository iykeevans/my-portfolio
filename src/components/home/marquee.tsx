import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MARQUEE } from "../../constants";

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <motion.div
      ref={ref}
      className="mx-auto w-[calc(100%-2px)] overflow-hidden border-y-2 border-ink bg-ink py-3.5 text-paper sm:-mx-5 sm:w-[calc(100%+40px)] sm:py-[18px]"
      style={{ y, rotate: -1.2 }}
    >
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <span className="font-mono text-[13px] tracking-[0.12em] sm:text-[15px] sm:tracking-[0.15em]">
          {MARQUEE}
        </span>
        <span className="font-mono text-[13px] tracking-[0.12em] sm:text-[15px] sm:tracking-[0.15em]">
          {MARQUEE}
        </span>
      </motion.div>
    </motion.div>
  );
}
