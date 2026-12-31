import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const variantStyles = {
  student: {
    panel:
      "border-primary/15 bg-linear-to-br from-primary-light via-white to-primary-light",
    iconTile: "bg-primary text-white shadow-primary/30",
    blob: "bg-primary/20",
    button: "bg-primary text-white hover:bg-primary-dark hover:shadow-primary/30",
  },
  employer: {
    panel:
      "border-coral/30 bg-linear-to-br from-coral-light via-white to-primary-light",
    iconTile: "bg-coral text-ink shadow-coral/40",
    blob: "bg-coral/30",
    button: "bg-coral text-ink hover:brightness-95 hover:shadow-coral/40",
  },
};

export default function CtaBanner({
  variant = "student",
  title,
  description,
  buttonText,
  linkTo,
  icon,
}) {
  const Icon = icon;
  const styles = variantStyles[variant];

  return (
    <div
      className={`group relative flex h-full flex-col items-center gap-6 overflow-hidden rounded-3xl border p-8 text-center sm:flex-row sm:text-left ${styles.panel}`}
    >
      <div
        aria-hidden="true"
        className={`absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl ${styles.blob}`}
      />

      {/* Illustration tile (swap for a real illustration later) */}
      <div className="relative shrink-0">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[2rem] bg-white/60"
        />
        <div
          className={`relative flex h-24 w-24 items-center justify-center rounded-3xl shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${styles.iconTile}`}
        >
          <Icon size={44} />
        </div>
      </div>

      <div className="relative flex-1">
        <h3 className="text-xl font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>

      <Link
        to={linkTo}
        className={`relative flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-95 ${styles.button}`}
      >
        {buttonText}
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}