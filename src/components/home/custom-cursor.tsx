import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const INTERACTIVE_SELECTOR = "a, article, [data-interactive]";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [active, setActive] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const ringX = useSpring(pointerX, { stiffness: 500, damping: 42 });
  const ringY = useSpring(pointerY, { stiffness: 500, damping: 42 });
  const dotX = useTransform(pointerX, (value) => value - 3.5);
  const dotY = useTransform(pointerY, (value) => value - 3.5);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const syncPointer = () => setFinePointer(media.matches);
    const handleMove = (event: MouseEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setActive(
        event.target instanceof Element &&
          Boolean(event.target.closest(INTERACTIVE_SELECTOR)),
      );
    };

    syncPointer();
    media.addEventListener("change", syncPointer);
    window.addEventListener("mousemove", handleMove, { passive: true });

    return () => {
      media.removeEventListener("change", syncPointer);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [pointerX, pointerY]);

  if (!finePointer || reduceMotion) return null;

  const ringSize = active ? 56 : 34;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[300] size-[7px] rounded-full mix-blend-difference"
        animate={{ backgroundColor: active ? "#c96f3f" : "#14110e" }}
        style={{ x: dotX, y: dotY }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[300] rounded-full border-[1.5px]"
        animate={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          borderColor: active ? "#c96f3f" : "rgba(20, 17, 14, 0.4)",
        }}
        style={{ x: ringX, y: ringY }}
        transition={{ duration: 0.25 }}
      />
    </>
  );
}
