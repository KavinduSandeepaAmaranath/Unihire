import { Link } from "react-router-dom";

export default function CategoryCard({ label, slug, icon }) {
  const Icon = icon;

  return (
    <Link
      to={`/jobs?category=${slug}`}
      className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-white px-4 py-6 text-sm font-semibold text-ink shadow-sm transition-all duration-300 hover:border-primary/30 hover:bg-primary-light hover:shadow-lg hover:shadow-primary/10"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:bg-white">
        <Icon size={26} />
      </span>
      {label}
      <span className="h-1 w-0 rounded-full bg-coral transition-all duration-300 group-hover:w-8" />
    </Link>
  );
}