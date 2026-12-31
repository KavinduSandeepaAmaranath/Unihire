import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

export default function CountUp({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [prefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReducedMotion ? value : 0,
  );

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value]);

  return <span ref={ref}>{displayValue.toLocaleString()}</span>;
}