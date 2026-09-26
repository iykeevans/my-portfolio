import { motion } from "motion/react";
import { JOBS } from "../../constants";
import { SectionHeading } from "./section-heading";

const ease = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection() {
  return (
    <section
      className="mx-auto max-w-[1100px] px-5 pt-[72px] pb-10 sm:px-8 sm:pt-20 sm:pb-12 md:px-10 md:pt-[100px] md:pb-[60px]"
      id="experience"
    >
      <SectionHeading title="Experience" count={2} label="CAREER" />
      <div className="flex flex-col">
        {JOBS.map((job, index) => (
          <motion.div
            className="grid grid-cols-1 items-start gap-2 border-t border-ink/15 px-1 py-6 sm:grid-cols-[140px_1fr_auto] sm:items-baseline sm:gap-5 sm:px-2 sm:py-[30px] md:grid-cols-[180px_1fr_auto] md:gap-6"
            data-interactive
            key={`${job.company}-${job.period}`}
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: { opacity: 1, y: 0 },
              hover: {
                backgroundColor: "#fffdf9",
                paddingLeft: "20px",
                paddingRight: "20px",
              },
            }}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: (index % 3) * 0.07, ease }}
          >
            <span className="font-mono text-[13px] opacity-60">
              {job.period}
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="relative hidden h-[1.5em] overflow-hidden sm:block">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: 0 },
                    visible: { y: 0 },
                    hover: { y: "-50%" },
                  }}
                  transition={{ duration: 0.4, ease }}
                >
                  <span className="block text-2xl leading-[1.5em] font-extrabold tracking-[-0.02em]">
                    {job.company}
                  </span>
                  <span className="block text-2xl leading-[1.5em] font-extrabold tracking-[-0.02em] text-rust">
                    {job.role}
                  </span>
                </motion.span>
              </span>
              <div className="flex flex-col sm:hidden">
                <span className="text-[22px] leading-tight font-extrabold tracking-[-0.02em]">
                  {job.company}
                </span>
                <span className="text-base font-bold text-rust">
                  {job.role}
                </span>
              </div>
              <motion.span
                className="hidden overflow-hidden text-sm text-ink/70 sm:block"
                variants={{
                  hidden: { opacity: 0, maxHeight: 0 },
                  visible: { opacity: 0, maxHeight: 0 },
                  hover: { opacity: 1, maxHeight: 40 },
                }}
                transition={{ duration: 0.3 }}
              >
                {job.highlight}
              </motion.span>
              <span className="text-sm leading-relaxed text-ink/70 sm:hidden">
                {job.highlight}
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.08em] opacity-55 sm:text-xs">
              {job.tech}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
