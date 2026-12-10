import { motion } from "motion/react";
import SearchBar from "./SearchBar.jsx";
import heroImage from "../assets/heroStudents.png";
import { fadeUp, staggerContainer } from "../utils/animations.js";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      {/* Photo zooms in slowly */}
      <motion.img
        src={heroImage}
        alt=""
        aria-hidden="true"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-y-0 right-0 h-full w-full object-cover object-center md:w-3/5"
      />

      <div className="absolute inset-0 bg-surface/80 md:bg-transparent md:bg-linear-to-r md:from-surface md:from-40% md:to-transparent" />

      {/* Text staggers in */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-7xl px-6 py-20 md:py-28"
      >
        <motion.h1
          variants={fadeUp}
          className="max-w-xl text-4xl font-semibold leading-tight md:text-5xl"
        >
          Search for
          <span className="block font-bold text-primary">Part-Time Jobs</span>
          as a University Student
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-4 max-w-md text-ink/80">
          Find flexible jobs, build experience, and earn while you study.
        </motion.p>

        <motion.div
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
          className="mt-4 h-1 w-24 origin-left rounded-full bg-primary"
        />

        <motion.div variants={fadeUp} className="mt-10">
          <SearchBar />
        </motion.div>
      </motion.div>
    </section>
  );
}