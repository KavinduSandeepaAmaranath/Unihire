import CtaBanner from "./CtaBanner.jsx";
import { ctaBanners } from "../data/ctaBanners.js";
import StaggerGroup from "./StaggerGroup.jsx";
import StaggerItem from "./StaggerItem.jsx";

export default function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <StaggerGroup className="grid gap-6 lg:grid-cols-2">
        {ctaBanners.map((banner) => (
          <StaggerItem key={banner.id}>
              <CtaBanner {...banner} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}