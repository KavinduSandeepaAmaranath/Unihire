import { useState } from "react";
import { motion } from "motion/react";
import {
  Briefcase,
  Building2,
  MapPin,
  Clock,
  Heart,
  ArrowRight,
} from "lucide-react";

export default function JobCard({
  jobTitle,
  companyName,
  location,
  pay,
  jobType,
  postedDaysAgo,
  imageUrl,
}) {
  const [isLiked, setIsLiked] = useState(false);
  const postedText =
    postedDaysAgo === 1 ? "1 day ago" : `${postedDaysAgo} days ago`;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-3 shadow-sm shadow-primary/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/15">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-primary-light">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={jobTitle}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary-light to-coral-light text-primary">
            <Briefcase size={36} />
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
          {jobType}
        </span>

        <motion.button
          type="button"
          onClick={() => setIsLiked(!isLiked)}
          aria-label={isLiked ? "Remove from saved jobs" : "Save job"}
          aria-pressed={isLiked}
          whileTap={{ scale: 0.85 }}
          animate={{ scale: isLiked ? [1, 1.3, 1] : 1 }}
          transition={{ duration: 0.3 }}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur"
        >
          <Heart
            size={18}
            className={isLiked ? "text-coral" : "text-muted"}
            fill={isLiked ? "currentColor" : "none"}
          />
        </motion.button>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="text-lg font-semibold leading-snug text-ink">
          {jobTitle}
        </h3>

        <ul className="mt-2 space-y-1.5 text-sm text-muted">
          <li className="flex items-center gap-2">
            <Building2 size={15} className="shrink-0 text-primary" />
            {companyName}
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0 text-primary" />
            {location}
          </li>
        </ul>

        <span className="mb-4 mt-3 inline-flex w-fit items-center rounded-full bg-coral-light px-3 py-1 text-sm font-semibold text-coral-dark">
          {pay}
        </span>

        <div className="mt-auto flex items-center justify-between border-t border-line py-3 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-primary" /> {postedText}
          </span>
          <button className="flex items-center gap-1 text-sm font-semibold text-primary">
            View Details
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </article>
  );
}