
export default function StepCard({ stepNumber, title, description, icon }) {
  const Icon = icon;

  return (
    <div className="flex items-center gap-4 rounded-xl border border-primary-light bg-white p-4 shadow-sm lg:w-72 lg:shrink-0">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
        <Icon size={26} />
      </div>

      <div>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-white">
            {stepNumber}
          </span>
          {title}
        </p>
        <p className="mt-1 text-xs text-muted">{description}</p>
      </div>
    </div>
  );
}