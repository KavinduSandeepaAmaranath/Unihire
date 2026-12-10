//this section heading used 3 times in this page (line + title + subtitle)

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp } from "../utils/animations.js";


export default function SectionHeading({ title, subtitle, linkText, linkTo }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="flex items-end justify-between gap-4"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="h-0.5 w-10 rounded-full bg-primary" />
          <h2 className="text-xl font-semibold md:text-2xl">{title}</h2>
        </div>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>

      {linkText && (
        <Link
          to={linkTo}
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {linkText} <ArrowRight size={16} />
        </Link>
      )}
    </motion.div>
  );
}