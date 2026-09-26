import { motion, useMotionValue, useSpring } from "motion/react";
import { NAME_LINES } from "../../constants";
import { MagneticLink } from "./magnetic-link";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const avatarX = useSpring(useMotionValue(0), { stiffness: 220, damping: 24 });
  const avatarY = useSpring(useMotionValue(0), { stiffness: 220, damping: 24 });
  const avatarRotate = useSpring(useMotionValue(0), {
    stiffness: 220,
    damping: 24,
  });
  let letterIndex = 0;

  return (
    <header
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-[112px] pb-16 text-center sm:px-8 sm:pt-[128px] md:px-10 md:pt-[140px] md:pb-20"
      id="top"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
        const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
        avatarX.set(dx * 22);
        avatarY.set(dy * 18);
        avatarRotate.set(dx * 4);
      }}
      onPointerLeave={() => {
        avatarX.set(0);
        avatarY.set(0);
        avatarRotate.set(0);
      }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-10 z-0 opacity-50 [background-image:radial-gradient(rgba(20,17,14,0.14)_1.4px,transparent_1.4px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,#000_30%,transparent_78%)] [-webkit-mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,#000_30%,transparent_78%)]"
        animate={{ backgroundPosition: ["0px 0px", "44px 44px"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative z-[1] flex flex-col items-center">
        <motion.div
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-2 font-mono text-[10px] tracking-[0.09em] sm:mb-9 sm:px-4 sm:text-xs sm:tracking-[0.12em]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease }}
        >
          <motion.i
            className="size-2 rounded-full bg-green"
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          AVAILABLE FOR WORK — LAGOS, NG
        </motion.div>
        <motion.div
          className="relative -mb-2 will-change-transform"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 1.25,
            type: "spring",
            bounce: 0.4,
          }}
          style={{ x: avatarX, y: avatarY, rotate: avatarRotate }}
        >
          <motion.img
            className="size-40 rounded-full border-[3px] border-ink bg-white object-cover shadow-[7px_7px_0_#e8956d] sm:size-[180px] md:size-[200px] md:shadow-[8px_8px_0_#e8956d]"
            src="/avatar.jpeg"
            alt="Cartoon portrait of Ikenna Ezeani"
            animate={{ y: [0, -16, 0] }}
            transition={{
              duration: 4,
              delay: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
        <h1 className="mt-6 mb-0 text-[clamp(54px,16vw,180px)] leading-[0.92] font-black tracking-[-0.045em] uppercase sm:text-[clamp(64px,12vw,180px)]">
          {NAME_LINES.map((line) => (
            <span className="block overflow-hidden px-[0.04em]" key={line}>
              {line.split("").map((character, index) => {
                const delay = 1.3 + letterIndex * 0.04;
                letterIndex += 1;
                return (
                  <motion.b
                    className="inline-block font-inherit"
                    key={`${character}-${index}`}
                    initial={{ opacity: 0, y: "115%", rotate: 8 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ duration: 0.75, delay, ease }}
                  >
                    {character}
                  </motion.b>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-7 mb-0 max-w-[560px] font-mono text-sm leading-[1.7] opacity-75 sm:mt-8 sm:text-[clamp(14px,1.6vw,18px)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ duration: 0.8, delay: 1.78, ease }}
        >
          Software engineer with nearly a decade of experience building banking
          systems, design tooling &amp; products used across Africa.
        </motion.p>
        <motion.div
          className="mt-8 flex w-full max-w-[320px] gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:gap-3.5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9, ease }}
        >
          <MagneticLink
            className="flex-1 rounded-full bg-ink px-5 py-4 text-sm font-bold text-paper no-underline sm:flex-none sm:px-8 sm:text-[15px]"
            href="#work"
            whileHover={{
              backgroundColor: "#c96f3f",
              boxShadow: "0 8px 20px rgba(201, 111, 63, 0.35)",
            }}
          >
            See my work ↓
          </MagneticLink>
          <MagneticLink
            className="flex-1 rounded-full border-2 border-ink px-5 py-3.5 text-sm font-bold text-ink no-underline sm:flex-none sm:px-8 sm:text-[15px]"
            href="https://github.com/iykeevans"
            target="_blank"
            rel="noopener"
            whileHover={{ backgroundColor: "#14110e", color: "#faf7f2" }}
          >
            GitHub ↗
          </MagneticLink>
        </motion.div>
      </div>
    </header>
  );
}
