import { motion } from "motion/react";
import CtaBanner from "./CtaBanner.jsx";
import { ctaBanners } from "../data/ctaBanners.js";

export default function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid gap-6 lg:grid-cols-2">
        {ctaBanners.map((banner, index) => (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="h-full"
          >
            <CtaBanner {...banner} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}