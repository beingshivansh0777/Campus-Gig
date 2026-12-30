
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useJobSearch } from "../features/jobs/hooks/useJobSearch";
import JobCard from "../features/jobs/components/JobCard";
import JobFilters from "../features/jobs/components/JobFilters";

function JobListingPage() {
  const [searchParams] = useSearchParams();

  const categoryGroup = searchParams.get("categoryGroup") || "";

  const [filters, setFilters] = useState({
    sortField: "budget",
    sortDirection: "DESC",
    minBudget: "",
    maxBudget: "",
    minDeadline: "",
    maxDeadline: "",
    jobCategory: "",
    experienceLevel: "",
    search: "",
    categoryGroup,
  });

  // Keep categoryGroup synchronized with the URL.
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      categoryGroup,
    }));
  }, [categoryGroup]);

  const { data: jobs, isLoading, isError } = useJobSearch(filters);

  const categoryTitles = {
    "software-web-development": "Software & Web Development",
    "design-creative": "Design & Creative",
    "digital-marketing": "Digital Marketing",
    "content-writing": "Content & Writing",
    "data-artificial-intelligence": "Data & Artificial Intelligence",
    "database-cloud": "Database & Cloud",
    "testing-quality-assurance": "Testing & Quality Assurance",
    "business-professional-services": "Business & Professional Services",
    "education-other-services": "Education & Other Services",
  };

  const pageTitle = categoryGroup
    ? categoryTitles[categoryGroup] || "Find Work"
    : "Find Work";

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* Back Button */}
      <Link
        to="/"
        className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary transition-colors mb-5"
      >
        <ArrowLeft
          size={17}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Back to Home
      </Link>

      {/* Page Heading */}
      <h1 className="font-display text-2xl font-bold text-ink mb-1">
        {pageTitle}
      </h1>

      <p className="font-body text-sm text-muted mb-6">
        {categoryGroup
          ? `Browse open projects in ${pageTitle}.`
          : "Browse open projects posted by students across campus."}
      </p>

      <JobFilters filters={filters} onChange={setFilters} />

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="animate-pulse h-40 bg-border/30 rounded-xl"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="bg-surface border border-border rounded-xl p-10 text-center">
          <p className="font-body text-sm text-muted">
            Couldn't load projects. Try again.
          </p>
        </div>
      ) : !jobs || jobs.length === 0 ? (
        <div className="bg-surface border border-border rounded-xl p-10 text-center">
          <p className="font-body text-sm text-muted">
            No open projects match your filters.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              linkTo={`/jobs/${job.id}`}
              showBookmark
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default JobListingPage;
