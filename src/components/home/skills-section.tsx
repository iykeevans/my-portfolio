import { motion } from "motion/react";
import { SKILLS } from "../../constants";
import { SectionHeading } from "./section-heading";

const ease = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  return (
    <section
      className="mx-auto max-w-[1100px] px-5 pt-[72px] pb-10 sm:px-8 sm:pt-20 sm:pb-12 md:px-10 md:pt-[100px] md:pb-[60px]"
      id="skills"
    >
      <SectionHeading title="Stack" count={3} label="SKILLS" />
      <motion.div
        className="flex flex-wrap gap-3"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.7, ease }}
      >
        {SKILLS.map((skill) => (
          <motion.span
            className="cursor-default rounded-full border-2 border-ink bg-card px-[18px] py-2.5 font-mono text-[13px] sm:px-[22px] sm:py-3 sm:text-sm"
            data-interactive
            key={skill}
            whileHover={{ y: -3, backgroundColor: "#14110e", color: "#faf7f2" }}
            transition={{ duration: 0.2 }}
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
