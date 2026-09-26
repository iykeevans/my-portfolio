import { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { PROJECTS } from "../../constants";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 24 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(200px circle at ${glowX}% ${glowY}%, rgba(232, 149, 109, 0.28), transparent 65%)`;

  return (
    <motion.article
      className="relative flex cursor-default flex-col gap-4 overflow-hidden rounded-[20px] border-2 border-ink bg-card px-6 py-7 [transform-style:preserve-3d] sm:gap-[18px] sm:px-8 sm:py-9"
      data-interactive
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: "6px 8px 0 #e8956d" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.07, ease }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => {
        setHovered(false);
        rotateX.set(0);
        rotateY.set(0);
      }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        rotateY.set((x - 0.5) * 7);
        rotateX.set((0.5 - y) * 7);
        glowX.set(x * 100);
        glowY.set(y * 100);
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[18px]"
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{ background: glow }}
      />
      <div className="relative flex items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-[0.12em] opacity-55">
          {project.num}
        </span>
        <span className="rounded-full border border-ink/25 px-3 py-[5px] font-mono text-[11px] tracking-[0.1em]">
          {project.stack}
        </span>
      </div>
      <h3 className="relative m-0 text-[28px] font-extrabold tracking-[-0.03em] sm:text-[32px]">
        {project.name}
      </h3>
      <p className="relative m-0 text-base leading-[1.65] opacity-75">
        {project.desc}
      </p>
      <motion.span
        className="relative font-mono text-xs tracking-[0.1em] text-rust"
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -8 }}
        transition={{ duration: 0.3 }}
      >
        VIEW CASE →
      </motion.span>
    </motion.article>
  );
}
