import { Link } from "react-router-dom";


export default function CategoryCard({ label, slug, icon }) {
  const Icon = icon;

  return (
    <Link
      to={`/jobs?category=${slug}`}
      className="flex flex-col items-center gap-2 rounded-xl bg-primary-light px-4 py-5 text-sm font-semibold text-ink transition-colors hover:bg-primary hover:text-white"
    >
      <Icon size={26} />
      {label}
    </Link>
  );
}