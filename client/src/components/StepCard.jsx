export default function StepCard({ stepNumber, title, description, icon }) {
  const Icon = icon;

  return (
    <div className="flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
      <div className="relative z-10 flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border-4 border-white bg-primary-light text-primary shadow-lg shadow-primary/15">
        <Icon size={28} />
        <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
          {stepNumber}
        </span>
      </div>

      <div className="flex-1 rounded-2xl border border-line bg-white p-5 shadow-sm lg:w-full">
        <h3 className="font-semibold text-ink">{title}</h3>
        <span className="mt-2 block h-1 w-8 rounded-full bg-coral lg:mx-auto" />
        <p className="mt-3 text-sm text-muted">{description}</p>
      </div>
    </div>
  );
}