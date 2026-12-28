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
      className="flex w-full max-w-3xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-lg md:flex-row md:items-center md:rounded-full md:pl-6"
    >
      {/* Job search */}
      <label className="flex flex-1 items-center gap-3">
        <Search size={20} className="shrink-0 text-primary" />
        <input
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="What job are you looking for?"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </label>

      <div className="hidden h-8 w-px bg-primary-light md:block" />

      {/* Location */}
      <label className="relative flex items-center gap-2 md:w-52">
        <MapPin size={18} className="shrink-0 text-primary" />
        <select
          value={selectedLocation}
          onChange={(event) => setSelectedLocation(event.target.value)}
          className="w-full appearance-none bg-transparent pr-6 text-sm outline-none"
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
          className="pointer-events-none absolute right-0 text-muted"
        />
      </label>

      {/* Filters */}
      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark"
      >
        <SlidersHorizontal size={16} /> Filters
      </button>
    </form>
  );
}