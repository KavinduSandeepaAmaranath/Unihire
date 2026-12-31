import { motion } from "motion/react";
import { fadeUp } from "../utils/animations.js";

export default function StaggerItem({
  children,
  className = "",
  variants = fadeUp,
  hover = { y: -5 },
}) {
  return (
    <motion.div
      className={`h-full ${className}`}
      variants={variants}
      whileHover={hover}
    >
      {children}
    </motion.div>
  );
}