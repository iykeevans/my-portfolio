import { motion } from "motion/react";
import { MagneticLink } from "./magnetic-link";

export function ContactSection() {
  return (
    <section
      className="relative mt-20 overflow-hidden bg-ink px-5 pt-24 pb-10 text-center text-paper sm:mt-24 sm:px-8 sm:pt-[110px] sm:pb-12 md:mt-[120px] md:px-10 md:pt-[140px] md:pb-[60px]"
      id="contact"
    >
      <div className="relative z-[1] flex flex-col items-center gap-2">
        <motion.img
          className="mb-6 size-24 rounded-full border-[3px] border-paper bg-white object-cover"
          src="/avatar.jpeg"
          alt="Ikenna avatar"
          animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="font-mono text-[13px] tracking-[0.15em] opacity-60">
          GOT A PROJECT IN MIND?
        </span>
        <h2 className="mt-4 mb-0 text-[clamp(40px,13vw,110px)] leading-[0.95] font-black tracking-[-0.04em] uppercase sm:text-[clamp(48px,8vw,110px)]">
          Let's build
          <br />
          something.
        </h2>
        <MagneticLink
          className="mt-9 inline-block max-w-full rounded-full bg-peach px-7 py-[18px] text-base font-extrabold text-ink no-underline sm:mt-11 sm:px-11 sm:py-5 sm:text-lg"
          href="mailto:elochi238@gmail.com"
          whileHover={{
            backgroundColor: "#faf7f2",
            boxShadow: "0 12px 30px rgba(232, 149, 109, 0.35)",
          }}
        >
          elochi238@gmail.com
        </MagneticLink>
        <div className="mt-10 flex gap-6 font-mono text-xs sm:mt-12 sm:gap-7 sm:text-[13px]">
          <motion.a
            className="text-paper no-underline opacity-70"
            href="https://github.com/iykeevans"
            target="_blank"
            rel="noopener"
            whileHover={{ opacity: 1, color: "#e8956d" }}
          >
            GITHUB ↗
          </motion.a>
          <motion.a
            className="text-paper no-underline opacity-70"
            href="https://linkedin.com/in/iykeevans"
            target="_blank"
            rel="noopener"
            whileHover={{ opacity: 1, color: "#e8956d" }}
          >
            LINKEDIN ↗
          </motion.a>
        </div>
      </div>
      <div className="relative z-[1] mt-20 flex flex-col items-center gap-3 border-t border-paper/15 pt-7 font-mono text-[11px] opacity-50 sm:mt-[120px] sm:flex-row sm:flex-wrap sm:justify-between sm:text-xs">
        <span>© 2026 IKENNA EZEANI</span>
        <span>LAGOS, NIGERIA — GMT+1</span>
      </div>
    </section>
  );
}
