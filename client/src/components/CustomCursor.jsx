import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isEnabled] = useState(
    () =>
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 250, damping: 25, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 250, damping: 25, mass: 0.5 });

  useEffect(() => {
    if (!isEnabled) return;

    document.documentElement.classList.add("hasCustomCursor");

    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setIsVisible(true);
      setIsHovering(
        Boolean(event.target.closest("a, button, select, label, [role='button']")),
      );
    };
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.classList.remove("hasCustomCursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isEnabled, mouseX, mouseY]);

  if (!isEnabled) return null;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isPressed ? 0.8 : isHovering ? 1.6 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className={`pointer-events-none fixed left-0 top-0 z-9999 -ml-[18px] -mt-[18px] h-9 w-9 rounded-full border-2 border-primary ${
          isHovering ? "bg-primary/15" : ""
        }`}
      />

      {/* Exact-position dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ opacity: isVisible ? 1 : 0, scale: isHovering ? 0.5 : 1 }}
        className="pointer-events-none fixed left-0 top-0 z-9999 -ml-1 -mt-1 h-2 w-2 rounded-full bg-primary"
      />
    </>
  );
}