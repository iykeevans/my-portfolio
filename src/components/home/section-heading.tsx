import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -8% 0px",
  });
  const [displayValue, setDisplayValue] = useState("00");

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 0.6,
      onUpdate: (latest) =>
        setDisplayValue(String(Math.round(latest)).padStart(2, "0")),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} data-count={value}>
      {displayValue}
    </span>
  );
}

export function SectionHeading({
  title,
  count,
  label,
}: {
  title: string;
  count: number;
  label: string;
}) {
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, {
    once: true,
    margin: "0px 0px -8% 0px",
  });

  return (
    <div className="mb-10 flex flex-col items-start gap-2 sm:mb-12 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-5 md:mb-16">
      <div ref={headingRef} className="overflow-hidden pb-[0.08em]">
        <motion.h2
          className="m-0 text-[clamp(34px,10vw,72px)] leading-none font-black tracking-[-0.04em] uppercase sm:text-[clamp(40px,6vw,72px)]"
          initial={{ y: "115%" }}
          animate={{ y: isInView ? "0%" : "115%" }}
          transition={{ duration: 0.8, ease }}
        >
          {title}
        </motion.h2>
      </div>
      <motion.span
        className="font-mono text-[13px] opacity-55"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.7, ease }}
      >
        <CountUp value={count} /> — {label}
      </motion.span>
    </div>
  );
}
