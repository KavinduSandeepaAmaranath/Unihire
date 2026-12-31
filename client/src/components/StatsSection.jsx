import StaggerGroup from "./StaggerGroup.jsx";
import StaggerItem from "./StaggerItem.jsx";
import CountUp from "./CountUp.jsx";
import { platformStats } from "../data/platformStats.js";

export default function StatsSection() {
  const visibleStats = platformStats.filter((stat) => stat.value !== null);

  if (visibleStats.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-4 pt-10">
      <StaggerGroup className="grid gap-6 rounded-3xl border border-line bg-white p-6 shadow-xl shadow-primary/10 sm:grid-cols-2 md:p-8 lg:grid-cols-3">
        {visibleStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <StaggerItem key={stat.id} hover={{}}>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary">
                  <Icon size={26} />
                </span>
                <div>
                  <p className="text-3xl font-extrabold text-primary md:text-4xl">
                    <CountUp value={stat.value} />
                    <span className="text-coral">{stat.suffix}</span>
                  </p>
                  <p className="text-sm font-semibold text-ink">{stat.label}</p>
                  <p className="text-xs text-muted">{stat.description}</p>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}