import { useState } from "react";
import { Search, MapPin, ChevronDown, SlidersHorizontal } from "lucide-react";
import { locations } from "../data/locations.js";

export default function SearchBar() {
  const [searchText, setSearchText] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ searchText, selectedLocation });
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="mx-auto flex w-full max-w-4xl flex-col gap-2 rounded-3xl border border-line bg-white p-2 shadow-xl shadow-primary/10 transition-all focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/15 md:flex-row md:items-center md:rounded-full"
    >
      {/* Job search */}
      <label className="flex flex-1 items-center gap-3 rounded-full px-4 py-2">
        <Search size={20} className="shrink-0 text-primary" />
        <input
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="What job are you looking for?"
          aria-label="Job title or keyword"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
        />
      </label>

      <div className="hidden h-8 w-px bg-line md:block" />

      {/* Location */}
      <label className="relative flex items-center gap-2 rounded-full px-4 py-2 md:w-56">
        <MapPin size={18} className="shrink-0 text-primary" />
        <select
          value={selectedLocation}
          onChange={(event) => setSelectedLocation(event.target.value)}
          aria-label="Location"
          className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm text-ink outline-none"
        >
          <option value="">Where?</option>
          {locations.map((place) => (
            <option key={place} value={place}>
              {place}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-4 text-muted"
        />
      </label>

      {/* Filters */}
      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-full bg-primary-light px-5 py-3 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-white active:scale-95"
      >
        <SlidersHorizontal size={16} /> Filters
      </button>

      {/* Search */}
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-coral/40 active:scale-95"
      >
        <Search size={16} /> Search
      </button>
    </form>
  );
}