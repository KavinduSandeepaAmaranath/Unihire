import SearchBar from "./SearchBar.jsx";
import heroImage from "../assets/heroStudents.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      {/* Photo */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-y-0 right-0 h-full w-full object-cover object-center md:w-3/5"
      />

      {/* Overlay so the text is readable */}
      <div className="absolute inset-0 bg-surface/80 md:bg-transparent md:bg-linear-to-r md:from-surface md:from-40% md:to-transparent" />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <h1 className="max-w-xl text-4xl font-semibold leading-tight md:text-5xl">
          Search for
          <span className="block font-bold text-primary">Part-Time Jobs</span>
          as a University Student
        </h1>

        <p className="mt-4 max-w-md text-ink/80">
          Find flexible jobs, build experience, and earn while you study.
        </p>

        <div className="mt-4 h-1 w-24 rounded-full bg-primary" />

        <div className="mt-10">
          <SearchBar />
        </div>
      </div>
    </section>
  );
}