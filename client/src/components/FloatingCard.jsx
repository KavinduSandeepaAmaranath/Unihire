import { motion } from "motion/react";

export default function FloatingCard({
  text,
  icon,
  accent = "violet",
  positionClass = "",
  delay = 0,
}) {
  const Icon = icon;
  const isCoral = accent === "coral";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2 + delay, duration: 0.5, ease: "easeOut" }}
      className={`absolute hidden md:block ${positionClass}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-lg shadow-primary/10 backdrop-blur-md"
      >
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
            isCoral ? "bg-coral-light text-coral" : "bg-primary-light text-primary"
          }`}
        >
          <Icon size={18} />
        </span>
        <span className="whitespace-nowrap text-sm font-medium text-ink">
          {text}
        </span>
        <span
          className={`h-2 w-2 rounded-full ${isCoral ? "bg-coral" : "bg-primary"}`}
        />
      </motion.div>
    </motion.div>
  );
}