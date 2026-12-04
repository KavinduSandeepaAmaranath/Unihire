import SearchBar from "./SearchBar.jsx";

export default function Hero() {
  return (
    <section className="bg-linear-to-r from-primary-light via-surface to-primary-light">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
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