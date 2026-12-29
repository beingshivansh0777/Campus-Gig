import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  SlidersHorizontal,
  Search,
  X,
  RotateCcw,
  Check,
} from "lucide-react";

const SORT_OPTIONS = [
  {
    field: "budget",
    direction: "DESC",
    label: "Budget: High to Low",
  },
];

// These are frontend representations of the backend JobCategory enum.
// The selected enum value is sent to the backend.
const JOB_CATEGORIES = [
  "WEB_DEVELOPMENT",
  "FRONTEND_DEVELOPMENT",
  "BACKEND_DEVELOPMENT",
  "FULL_STACK_DEVELOPMENT",
  "APP_DEVELOPMENT",
  "ANDROID_DEVELOPMENT",
  "IOS_DEVELOPMENT",
  "JAVA_DEVELOPMENT",
  "PYTHON_DEVELOPMENT",
  "REACT_DEVELOPMENT",
  "ANGULAR_DEVELOPMENT",
  "NODE_JS_DEVELOPMENT",
  "PHP_DEVELOPMENT",
  "DOT_NET_DEVELOPMENT",
  "WORDPRESS_DEVELOPMENT",
  "SOFTWARE_DEVELOPMENT",
  "GAME_DEVELOPMENT",
  "API_DEVELOPMENT",

  "UI_UX_DESIGN",
  "GRAPHIC_DESIGN",
  "LOGO_DESIGN",
  "WEB_DESIGN",
  "MOBILE_APP_DESIGN",
  "PRODUCT_DESIGN",
  "INTERIOR_DESIGN",
  "FASHION_DESIGN",
  "ANIMATION",
  "MOTION_GRAPHICS",
  "VIDEO_EDITING",
  "PHOTO_EDITING",
  "PHOTOGRAPHY",
  "ILLUSTRATION",

  "DIGITAL_MARKETING",
  "SEO",
  "SOCIAL_MEDIA_MARKETING",
  "CONTENT_MARKETING",
  "EMAIL_MARKETING",
  "GOOGLE_ADS",
  "FACEBOOK_ADS",
  "INFLUENCER_MARKETING",
  "LEAD_GENERATION",
  "MARKETING_STRATEGY",

  "CONTENT_WRITING",
  "COPYWRITING",
  "BLOG_WRITING",
  "ARTICLE_WRITING",
  "TECHNICAL_WRITING",
  "SCRIPT_WRITING",
  "PROOFREADING",
  "TRANSLATION",
  "DOCUMENTATION",

  "DATA_ENTRY",
  "DATA_ANALYSIS",
  "DATA_SCIENCE",
  "DATA_VISUALIZATION",
  "MACHINE_LEARNING",
  "DEEP_LEARNING",
  "ARTIFICIAL_INTELLIGENCE",
  "CHATBOT_DEVELOPMENT",
  "BUSINESS_INTELLIGENCE",
  "POWER_BI",
  "EXCEL_WORK",

  "DATABASE_DEVELOPMENT",
  "DATABASE_ADMINISTRATION",
  "CLOUD_COMPUTING",
  "DEVOPS",
  "AWS_SERVICES",
  "AZURE_SERVICES",
  "CYBER_SECURITY",
  "NETWORK_ADMINISTRATION",
  "IT_SUPPORT",

  "SOFTWARE_TESTING",
  "QA_TESTING",
  "AUTOMATION_TESTING",
  "MANUAL_TESTING",
  "PERFORMANCE_TESTING",

  "BUSINESS_ANALYSIS",
  "BUSINESS_CONSULTING",
  "PROJECT_MANAGEMENT",
  "VIRTUAL_ASSISTANT",
  "CUSTOMER_SUPPORT",
  "ACCOUNTING",
  "BOOKKEEPING",
  "HUMAN_RESOURCE_MANAGEMENT",
  "MARKET_RESEARCH",

  "TUTORING",
  "ONLINE_TEACHING",
  "COURSE_CREATION",
  "VIDEO_PRODUCTION",
  "AUDIO_EDITING",
  "MUSIC_PRODUCTION",
  "EVENT_MANAGEMENT",
  "ADMINISTRATIVE_SUPPORT",
  "OTHER",
];

const formatCategory = (category) =>
  category
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");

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
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [categoryQuery, setCategoryQuery] = useState("");

  const [draftFilters, setDraftFilters] = useState({
    ...DEFAULT_FILTERS,
    ...filters,
  });

  const dropdownRef = useRef(null);
  const categoryRef = useRef(null);

  // Keep local filters synchronized with parent state.
  useEffect(() => {
    const updated = {
      ...DEFAULT_FILTERS,
      ...filters,
    };

    setDraftFilters(updated);
    setCategoryQuery(
      updated.jobCategory ? formatCategory(updated.jobCategory) : "",
    );
  }, [filters]);

  // Close dropdowns on outside click and Escape.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }

      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setCategoryOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setCategoryOpen(false);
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

  // Search categories by enum name or display name.
  const filteredCategories = useMemo(() => {
    const query = categoryQuery.trim().toLowerCase();

    if (!query) return JOB_CATEGORIES;

    return JOB_CATEGORIES.filter((category) => {
      const displayName = formatCategory(category).toLowerCase();

      return (
        displayName.includes(query) || category.toLowerCase().includes(query)
      );
    });
  }, [categoryQuery]);

  const activeFilterCount = [
    draftFilters.minBudget !== "" && draftFilters.minBudget !== undefined,
    draftFilters.maxBudget !== "" && draftFilters.maxBudget !== undefined,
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
    setCategoryOpen(false);
  };

  const handleClear = () => {
    const clearedFilters = { ...DEFAULT_FILTERS };

    setDraftFilters(clearedFilters);
    setCategoryQuery("");
    setCategoryOpen(false);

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

  const handleCategorySelect = (category) => {
    updateDraft("jobCategory", category);
    setCategoryQuery(formatCategory(category));
    setCategoryOpen(false);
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
            onChange={(event) => handleSearchChange(event.target.value)}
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
              className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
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

      {/* Filter panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Project filters"
          className="absolute inset-x-0 top-full z-30 mt-3 overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/8 sm:left-auto sm:right-0 sm:w-[min(100%,520px)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-5">
            <div>
              <h3 className="text-sm font-bold text-ink">Filter projects</h3>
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

          {/* Filter fields */}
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

            {/* Searchable Job Category */}
            <div className="relative" ref={categoryRef}>
              <label className={labelClass}>JOB CATEGORY</label>

              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  type="text"
                  placeholder="Search category..."
                  value={categoryQuery}
                  autoComplete="off"
                  onFocus={() => setCategoryOpen(true)}
                  onChange={(event) => {
                    setCategoryQuery(event.target.value);
                    setCategoryOpen(true);

                    // Require a valid selection before applying.
                    updateDraft("jobCategory", "");
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      filteredCategories.length > 0
                    ) {
                      event.preventDefault();
                      handleCategorySelect(filteredCategories[0]);
                    }
                  }}
                  className={`${inputClass} pl-9 pr-9`}
                  aria-label="Search job category"
                  aria-expanded={categoryOpen}
                  aria-autocomplete="list"
                />

                {categoryQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryQuery("");
                      updateDraft("jobCategory", "");
                      setCategoryOpen(true);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                    aria-label="Clear category"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {categoryOpen && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-56 overflow-y-auto rounded-xl border border-border bg-surface p-1.5 shadow-xl">
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleCategorySelect(category)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-primary/5 hover:text-primary ${
                          draftFilters.jobCategory === category
                            ? "bg-primary/5 font-semibold text-primary"
                            : "text-ink"
                        }`}
                      >
                        <span>{formatCategory(category)}</span>

                        {draftFilters.jobCategory === category && (
                          <Check size={16} />
                        )}
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-center text-sm text-muted">
                      No matching categories found.
                    </p>
                  )}
                </div>
              )}

              {draftFilters.jobCategory && (
                <p className="mt-1 text-xs text-primary">
                  Selected: {formatCategory(draftFilters.jobCategory)}
                </p>
              )}
            </div>

            {/* Experience */}
            <div>
              <label className={labelClass}>EXPERIENCE LEVEL</label>

              <select
                value={draftFilters.experienceLevel || ""}
                onChange={(event) =>
                  updateDraft("experienceLevel", event.target.value)
                }
                className={`${inputClass} cursor-pointer`}
              >
                <option value="">All Experience Levels</option>
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
                <option value="EXPERT">Expert</option>
              </select>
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

          {/* Footer */}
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
