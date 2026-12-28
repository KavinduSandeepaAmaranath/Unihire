import { motion } from "motion/react";
import { staggerContainer } from "../utils/animations.js";


export default function StaggerGroup({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}