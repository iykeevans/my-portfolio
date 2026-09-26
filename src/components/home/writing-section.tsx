import { motion } from "motion/react";
import { POSTS } from "../../constants";
import { SectionHeading } from "./section-heading";

const ease = [0.22, 1, 0.36, 1] as const;

export function WritingSection() {
  return (
    <section
      className="mx-auto max-w-[1100px] px-5 pt-[72px] pb-10 sm:px-8 sm:pt-20 sm:pb-12 md:px-10 md:pt-[100px] md:pb-[60px]"
      id="writing"
    >
      <SectionHeading title="Writing" count={4} label="BLOG" />
      <div className="flex flex-col">
        {POSTS.map((post, index) => (
          <motion.a
            className="grid grid-cols-1 items-baseline gap-2 border-t border-ink/15 px-1 py-6 text-inherit no-underline sm:grid-cols-[1fr_auto] sm:gap-6 sm:px-2 sm:py-7"
            href={post.href}
            key={post.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              paddingLeft: "20px",
              backgroundColor: "#fffdf9",
              color: "#c96f3f",
            }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: (index % 3) * 0.07, ease }}
          >
            <span className="text-lg font-bold tracking-[-0.02em] sm:text-[22px]">
              {post.title}
            </span>
            <span className="font-mono text-xs opacity-55">{post.tag}</span>
          </motion.a>
        ))}
      </div>
      <motion.p
        className="mt-6 font-mono text-xs opacity-45"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 0.45, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.7, ease }}
      >
        // Placeholder titles — link these to your real posts when ready.
      </motion.p>
    </section>
  );
}
