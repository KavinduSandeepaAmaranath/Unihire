//this is tenplate for single card.
import { useState } from "react"; //import fromreact package 

import {
  Briefcase,
  Building2,
  MapPin,
  Wallet,
  Clock,
  Heart,
  ArrowRight,
} from "lucide-react"; //icon components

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

  return (
    <div className="flex h-full flex-col rounded-2xl border border-primary-light bg-white p-4 shadow-sm transition-shadow hover:shadow-lg">
      <div className="flex gap-4">
        {/* Image or placeholder */}
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={jobTitle}
            className="h-24 w-24 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
            <Briefcase size={28} />
          </div>
        )}

        {/* Details */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between">
            <span className="rounded-full bg-primary-light px-3 py-0.5 text-xs font-medium text-primary">
              {jobType}
            </span>
            <button
              onClick={() => setIsLiked(!isLiked)}
              aria-label="Save job"
              className="text-muted hover:text-primary"
            >
              <Heart
                size={18}
                fill={isLiked ? "currentColor" : "none"}
                className={isLiked ? "text-primary" : ""}
              />
            </button>
          </div>

          <h3 className="mt-2 text-lg font-semibold">{jobTitle}</h3>

          <ul className="mt-1 space-y-1 text-sm text-muted">
            <li className="flex items-center gap-1.5">
              <Building2 size={14} /> {companyName}
            </li>
            <li className="flex items-center gap-1.5">
              <MapPin size={14} /> {location}
            </li>
            <li className="flex items-center gap-1.5 font-medium text-primary">
              <Wallet size={14} /> {pay}
            </li>
          </ul>
        </div>
      </div>

      {/* Footer */}
     <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted">
        <span className="flex items-center gap-1">
          <Clock size={14} /> {postedDaysAgo} days ago
        </span>
        <button className="flex items-center gap-1 font-medium text-primary hover:underline">
          View Details <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}