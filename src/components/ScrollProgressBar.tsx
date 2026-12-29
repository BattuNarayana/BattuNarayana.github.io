import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgressBar() {
  const progress = useScrollProgress();
  const spring = useSpring(0, { stiffness: 220, damping: 30, mass: 0.4 });

  useEffect(() => {
    spring.set(progress);
  }, [progress, spring]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60] origin-left"
      style={{ scaleX: spring }}
    />
  );
}
