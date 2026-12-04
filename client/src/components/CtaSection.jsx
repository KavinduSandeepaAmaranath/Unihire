import CtaBanner from "./CtaBanner.jsx";
import { ctaBanners } from "../data/ctaBanners.js";

export default function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid gap-6 lg:grid-cols-2">
        {ctaBanners.map((banner) => (
          <CtaBanner key={banner.id} {...banner} />
        ))}
      </div>
    </section>
  );
}