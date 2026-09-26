import { motion } from "motion/react";
import { PROJECTS } from "../../constants";
import { ProjectCard } from "./project-card";
import { SectionHeading } from "./section-heading";

const ease = [0.22, 1, 0.36, 1] as const;

export function WorkSection() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 pt-[72px] pb-10 sm:px-8 sm:pt-20 sm:pb-12 md:px-10 md:pt-[100px] md:pb-[60px]" id="work">
      <SectionHeading title="Selected Work" count={1} label="PROJECTS" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] sm:gap-7">
        {PROJECTS.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.num} />
        ))}
      </div>
      <motion.div
        className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[20px] border-2 border-dashed border-ink/25 px-5 py-6 sm:mt-12 sm:gap-x-7 sm:px-8 sm:py-7"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.7, ease }}
      >
        <span className="font-mono text-xs tracking-[0.12em] opacity-55">
          THE LAB / SIDE PROJECTS —
        </span>
        <span className="text-[15px] font-semibold">Digital Journal</span>
        <span className="text-[15px] font-semibold">SendIT API</span>
        <span className="text-[15px] font-semibold">Humanar</span>
        <span className="text-[15px] font-semibold">Banka API</span>
      </motion.div>
    </section>
  );
}
