import { useEffect, useRef, useState } from "react";
import { ChevronDown, SlidersHorizontal, Search, X, RotateCcw } from "lucide-react";

const SORT_OPTIONS = [
  {
    field: "budget",
    direction: "DESC",
    label: "Budget: High to Low",
  },
];

const DEFAULT_FILTERS = {
  sortField: "budget",
  sortDirection: "DESC",
  minBudget: "",
  maxBudget: "",
  minDeadline: "",
  maxDeadline: "",
  jobCategory: "",
  experienceLevel: "",
  search: "",
};

function JobFilters({ filters = {}, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState({
    ...DEFAULT_FILTERS,
    ...filters,
  });

  const dropdownRef = useRef(null);

  // Keep the local filter form in sync with parent state.
  useEffect(() => {
    setDraftFilters({
      ...DEFAULT_FILTERS,
      ...filters,
    });
  }, [filters]);

  // Close the dropdown when clicking outside.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const updateDraft = (field, value) => {
    setDraftFilters((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const activeFilterCount = [
    draftFilters.minBudget !== "" &&
      draftFilters.minBudget !== undefined,
    draftFilters.maxBudget !== "" &&
      draftFilters.maxBudget !== undefined,
    Boolean(draftFilters.minDeadline),
    Boolean(draftFilters.maxDeadline),
    Boolean(draftFilters.jobCategory),
    Boolean(draftFilters.experienceLevel),
  ].filter(Boolean).length;

  const handleApply = () => {
    onChange({
      ...draftFilters,
      sortField: "budget",
      sortDirection: "DESC",
    });
    setIsOpen(false);
  };

  const handleClear = () => {
    const clearedFilters = { ...DEFAULT_FILTERS };

    setDraftFilters(clearedFilters);
    onChange(clearedFilters);
    setIsOpen(false);
  };

  const handleSearchChange = (value) => {
    const updated = {
      ...draftFilters,
      search: value,
    };

    setDraftFilters(updated);
    onChange(updated);
  };

  const selectedSort = `${draftFilters.sortField || "budget"}|${
    draftFilters.sortDirection || "DESC"
  }`;

  const inputClass =
    "w-full min-w-0 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10";

  const labelClass =
    "mb-1.5 block text-xs font-semibold tracking-wide text-muted";

  return (
    <div className="relative mb-6" ref={dropdownRef}>
      {/* Filter toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            placeholder="Search projects..."
            value={draftFilters.search || ""}
            onChange={(event) =>
              handleSearchChange(event.target.value)
            }
            className={`${inputClass} pl-10 pr-10`}
            aria-label="Search projects"
          />

          {draftFilters.search && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition hover:bg-border/40 hover:text-ink"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Dropdown trigger */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition sm:flex-none ${
              isOpen
                ? "border-primary bg-primary/5 text-primary"
                : "border-border bg-surface text-ink hover:border-primary/50 hover:bg-primary/3"
            }`}
          >
            <SlidersHorizontal size={17} />
            <span>Filters</span>

            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}

            <ChevronDown
              size={16}
              className={`transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Sort dropdown */}
          <div className="relative min-w-0 flex-1 sm:flex-none">
            <select
              value={selectedSort}
              onChange={(event) => {
                const [sortField, sortDirection] =
                  event.target.value.split("|");

                const updated = {
                  ...draftFilters,
                  sortField,
                  sortDirection,
                };

                setDraftFilters(updated);
                onChange(updated);
              }}
              aria-label="Sort projects"
              className={`${inputClass} min-h-11 cursor-pointer pr-8 sm:w-auto sm:min-w-48`}
            >
              {SORT_OPTIONS.map((option) => (
                <option
                  key={`${option.field}|${option.direction}`}
                  value={`${option.field}|${option.direction}`}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Responsive filter dropdown panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Project filters"
          className="absolute inset-x-0 top-full z-30 mt-3 overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/8 sm:left-auto sm:right-0 sm:w-[min(100%,520px)]"
        >
          {/* Panel header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-5">
            <div>
              <h3 className="text-sm font-bold text-ink">
                Filter projects
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                Narrow down projects to match your preferences.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close filters"
              className="rounded-lg p-2 text-muted transition hover:bg-border/40 hover:text-ink"
            >
              <X size={17} />
            </button>
          </div>

          {/* Panel fields */}
          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-5">
            {/* Budget */}
            <div className="sm:col-span-2">
              <label className={labelClass}>BUDGET RANGE</label>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  min="0"
                  placeholder="Min budget"
                  value={draftFilters.minBudget ?? ""}
                  onChange={(event) =>
                    updateDraft("minBudget", event.target.value)
                  }
                  className={inputClass}
                  aria-label="Minimum budget"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Max budget"
                  value={draftFilters.maxBudget ?? ""}
                  onChange={(event) =>
                    updateDraft("maxBudget", event.target.value)
                  }
                  className={inputClass}
                  aria-label="Maximum budget"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className={labelClass}>JOB CATEGORY</label>

              <input
                type="text"
                placeholder="e.g. Web Development"
                value={draftFilters.jobCategory || ""}
                onChange={(event) =>
                  updateDraft("jobCategory", event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* Experience */}
            <div>
              <label className={labelClass}>EXPERIENCE LEVEL</label>

              <input
                type="text"
                placeholder="e.g. BEGINNER"
                value={draftFilters.experienceLevel || ""}
                onChange={(event) =>
                  updateDraft("experienceLevel", event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* Deadline */}
            <div>
              <label className={labelClass}>DEADLINE FROM</label>

              <input
                type="date"
                value={draftFilters.minDeadline || ""}
                onChange={(event) =>
                  updateDraft("minDeadline", event.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>DEADLINE UNTIL</label>

              <input
                type="date"
                min={draftFilters.minDeadline || undefined}
                value={draftFilters.maxDeadline || ""}
                onChange={(event) =>
                  updateDraft("maxDeadline", event.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>

          {/* Panel footer */}
          <div className="flex flex-col-reverse gap-2 border-t border-border bg-background/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-muted transition hover:bg-border/30 hover:text-ink"
            >
              <RotateCcw size={15} />
              Clear all
            </button>

            <button
              type="button"
              onClick={handleApply}
              className="inline-flex min-h-10 items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
            >
              Apply filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobFilters;
