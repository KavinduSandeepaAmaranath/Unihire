import JobCard from "../components/JobCard.jsx";
import { jobs } from "../data/jobs.js";

export default function Test() {
  return (
    <div className="grid gap-4 p-10 sm:grid-cols-2 lg:grid-cols-4">
      {jobs.map((job) => (
        <JobCard key={job.id} {...job} />
      ))}
    </div>
  );
}