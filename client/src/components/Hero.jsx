import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import SearchBar from "./SearchBar.jsx";
import FloatingCard from "./FloatingCard.jsx";
import heroImage from "../assets/heroStudents.png";
import { heroCards } from "../data/heroCards.js";

const parallaxSpring = { stiffness: 80, damping: 20, mass: 0.6 };

export default function Hero() {
  // Parallax only for mouse users who haven't asked for reduced motion
  const [isParallaxEnabled] = useState(
    () =>
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isHovering, setIsHovering] = useState(false);

  // Mouse position inside the hero: -0.5 (left/top) to 0.5 (right/bottom)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  // Mouse position in pixels, for the glow
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const smoothX = useSpring(mouseX, parallaxSpring);
  const smoothY = useSpring(mouseY, parallaxSpring);
  const smoothGlowX = useSpring(glowX, { stiffness: 120, damping: 22 });
  const smoothGlowY = useSpring(glowY, { stiffness: 120, damping: 22 });

  // Each layer moves a different amount (5 to 15 px) for depth
  const slowX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const slowY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const fastX = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);
  const fastY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const imageX = useTransform(smoothX, [-0.5, 0.5], [8, -8]); // opposite way
  const imageY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (event) => {
    if (!isParallaxEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = event.clientX - rect.left;
    const relativeY = event.clientY - rect.top;
    mouseX.set(relativeX / rect.width - 0.5);
    mouseY.set(relativeY / rect.height - 0.5);
    glowX.set(relativeX);
    glowY.set(relativeY);
  };

  const handleMouseEnter = () => setIsHovering(isParallaxEnabled);

  const handleMouseLeave = () => {
    setIsHovering(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-surface pb-16 pt-32 md:pb-24 md:pt-40"
    >
      {/* Mesh gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 15% 10%, rgba(99,54,184,0.14), transparent), radial-gradient(50% 45% at 90% 85%, rgba(255,128,110,0.14), transparent)",
        }}
      />

      {/* Decorative layers (parallax) */}
      <motion.div
        aria-hidden="true"
        style={{ x: slowX, y: slowY }}
        className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-primary/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: slowX, y: slowY }}
        className="absolute left-1/2 top-0 h-72 w-72 rounded-full bg-primary-light blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: fastX, y: fastY }}
        className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-coral/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: fastX, y: fastY }}
        className="absolute right-[12%] top-28 h-16 w-16 rounded-full border-4 border-coral/40"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: fastX, y: fastY }}
        className="absolute bottom-24 left-[8%] h-5 w-5 rounded-full bg-primary/50"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: slowX, y: slowY }}
        className="absolute left-[45%] top-24 h-3 w-3 rounded-full bg-coral"
      />

      {/* Cursor-following glow */}
      {isParallaxEnabled && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothGlowX,
            y: smoothGlowY,
            background:
              "radial-gradient(circle, rgba(99,54,184,0.22) 0%, rgba(255,128,110,0.14) 45%, transparent 70%)",
          }}
          animate={{ opacity: isHovering ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute left-0 top-0 -ml-[225px] -mt-[225px] h-[450px] w-[450px] rounded-full"
        />
      )}

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left: text */}
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="block"
              >
                Search for
              </motion.span>

              <span className="flex flex-wrap items-baseline gap-x-3">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="text-primary"
                >
                  Part-Time
                </motion.span>

                <span className="relative inline-block">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 14,
                      delay: 0.6,
                    }}
                    className="inline-block text-coral"
                  >
                    Jobs
                  </motion.span>

                  {/* Hand-drawn underline */}
                  <svg
                    viewBox="0 0 120 12"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-3 w-full text-coral"
                  >
                    <motion.path
                      d="M2 8 C 25 2, 45 12, 65 6 S 105 2, 118 7"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </span>

              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-1 block"
              >
                as a University Student
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-6 max-w-md text-lg text-muted"
            >
              Find flexible jobs, build experience, and earn while you study.
            </motion.p>
          </div>

          {/* Right: photo + floating cards */}
          <div className="relative isolate mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[2rem] bg-linear-to-br from-primary/30 to-coral/30"
            />

            <motion.div
              style={{ x: imageX, y: imageY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
              className="overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-primary/20"
            >
              <img
                src={heroImage}
                alt="University students looking at a laptop together"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </motion.div>

            <motion.div
              style={{ x: fastX, y: fastY }}
              className="pointer-events-none absolute inset-0"
            >
              {heroCards.map((card) => (
                <FloatingCard key={card.id} {...card} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-14 lg:mt-16"
        >
          <SearchBar />
        </motion.div>
      </div>
    </section>
  );
}