import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";

export function MagneticLink(props: HTMLMotionProps<"a">) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 24 });
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 24 });

  return (
    <motion.a
      {...props}
      style={{ ...props.style, x, y }}
      onPointerMove={(event) => {
        props.onPointerMove?.(event);
        if (reduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) * 0.3);
        y.set((event.clientY - (rect.top + rect.height / 2)) * 0.4);
      }}
      onPointerLeave={(event) => {
        props.onPointerLeave?.(event);
        x.set(0);
        y.set(0);
      }}
    />
  );
}
