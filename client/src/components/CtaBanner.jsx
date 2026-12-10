import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";


export default function CtaBanner({
  title,
  description,
  buttonText,
  linkTo,
  icon,
}) {
  const Icon = icon;

  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl border border-primary-light bg-linear-to-r from-primary-light to-white p-6 text-center sm:flex-row sm:text-left">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm">
        <Icon size={44} />
      </div>

      <div className="flex-1">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-ink/80">{description}</p>
      </div>

      <Link
        to={linkTo}
        className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
      >
        {buttonText} <ArrowRight size={16} />
      </Link>
    </div>
  );
}