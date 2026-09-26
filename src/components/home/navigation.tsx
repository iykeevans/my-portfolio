import { motion } from "motion/react";
import { MagneticLink } from "./magnetic-link";

const linkHover = { opacity: 1, color: "#c96f3f" };

export function Navigation() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-ink/8 bg-paper/85 px-4 py-4 backdrop-blur-[12px] sm:px-6 md:px-10 md:py-5">
      <motion.a
        className="flex items-center gap-3 no-underline"
        href="#top"
        whileHover={{ color: "#c96f3f" }}
      >
        <img
          className="size-9 rounded-full border-2 border-ink bg-white object-cover"
          src="/avatar.jpeg"
          alt="Ikenna"
        />
        <span className="text-sm font-extrabold tracking-[-0.02em] sm:text-base">
          IKENNA.E
        </span>
      </motion.a>
      <div className="flex items-center gap-3 font-mono text-[11px] sm:gap-5 sm:text-xs md:gap-7 md:text-[13px]">
        <motion.a className="no-underline opacity-70" href="#work" whileHover={linkHover}>
          WORK
        </motion.a>
        <motion.a
          className="hidden no-underline opacity-70 sm:block"
          href="#experience"
          whileHover={linkHover}
        >
          EXPERIENCE
        </motion.a>
        <motion.a
          className="hidden no-underline opacity-70 md:block"
          href="#writing"
          whileHover={linkHover}
        >
          WRITING
        </motion.a>
        <MagneticLink
          className="rounded-full bg-ink px-3.5 py-2.5 text-paper no-underline sm:px-[18px]"
          href="#contact"
          whileHover={{ backgroundColor: "#c96f3f" }}
        >
          CONTACT
        </MagneticLink>
      </div>
    </nav>
  );
}
