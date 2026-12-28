//view all jobs page

import SectionHeading from "./SectionHeading.jsx";
import JobCard from "./JobCard.jsx";
import { jobs } from "../data/jobs.js";
import StaggerGroup from "./StaggerGroup.jsx";
import StaggerItem from "./StaggerItem.jsx";

export default function FeaturedJobs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <SectionHeading
        title="Featured Job Opportunities"
        subtitle="Explore some of the latest part-time jobs available on UniPartTime."
        linkText="View All Jobs"
        linkTo="/jobs"
      />

      <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {jobs.map((job) => (
          <StaggerItem key={job.id}>
            <JobCard {...job} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}