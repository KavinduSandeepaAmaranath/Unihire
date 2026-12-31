import { motion } from "motion/react";
import SectionHeading from "./SectionHeading.jsx";
import StepCard from "./StepCard.jsx";
import StaggerGroup from "./StaggerGroup.jsx";
import StaggerItem from "./StaggerItem.jsx";
import { steps } from "../data/steps.js";

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <SectionHeading
        title="How UniPartTime Works"
        subtitle="Get started in just a few simple steps."
      />

      <StaggerGroup className="relative mt-10 grid gap-8 lg:grid-cols-3 lg:gap-6">
        {/* Desktop line: draws left to right */}
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
          className="absolute left-[16.67%] right-[16.67%] top-9 hidden border-t-2 border-dashed border-primary/40 lg:block"
        />

        {/* Mobile line: vertical */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-9 top-6 border-l-2 border-dashed border-primary/30 lg:hidden"
        />

        {steps.map((step) => (
          <StaggerItem key={step.id} hover={{}}>
            <StepCard {...step} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}