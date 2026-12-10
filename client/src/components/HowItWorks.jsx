import { Fragment } from "react";
import SectionHeading from "./SectionHeading.jsx";
import StepCard from "./StepCard.jsx";
import { steps } from "../data/steps.js";


export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <SectionHeading
        title="How UniPartTime Works"
        subtitle="Get started in just a few simple steps."
      />

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        {steps.map((step, index) => (
          <Fragment key={step.id}>
            <StepCard {...step} />
            {index < steps.length - 1 && (
              <div className="hidden flex-1 border-t-2 border-dashed border-primary/30 lg:block" />
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}