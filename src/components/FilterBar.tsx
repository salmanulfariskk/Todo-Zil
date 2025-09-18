import React from "react";

type Filter = "all" | "active" | "completed";

type FilterBarProps = {
  filter: Filter;
  setFilter: (f: Filter) => void;
};

const FilterBar: React.FC<FilterBarProps> = ({ filter, setFilter }) => {
  return (
    <div className="flex justify-center gap-4 mt-6">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f as Filter)}
          className={`px-3 py-1 rounded-md text-sm ${
            filter === f ? "bg-blue-500 text-white" : "bg-gray-300"
          }`}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
