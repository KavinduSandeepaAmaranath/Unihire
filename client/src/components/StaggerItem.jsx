import { motion } from "motion/react";
import { fadeUp } from "../utils/animations.js";

export default function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      className={`h-full ${className}`}
      variants={fadeUp}
      whileHover={{ y: -6 }}
    >
      {children}
    </motion.div>
  );
}