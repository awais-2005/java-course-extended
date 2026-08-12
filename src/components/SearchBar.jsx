import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative mb-5">
      <Search
        size={16}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder="Search all 441 days — e.g. 'consistent hashing', 'Kafka', 'CAP theorem'"
        className="w-full rounded-md border border-line bg-panel pl-10 pr-9 py-2.5 text-[13.5px] text-ink-700 placeholder:text-ink-400 focus:bg-paper transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
