import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";

import { jobSchema } from "../../../lib/validators/jobSchemas";
import { JOB_CATEGORIES, EXPERIENCE_LEVELS } from "../../../lib/constants";
import { skillsApi } from "../api";

const fieldClass =
  "w-full border border-border bg-surface rounded-lg px-3 py-2.5 font-body text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition";

function JobForm({
  defaultValues,
  onSubmit,
  onSaveDraft,
  submitLabel = "Publish Job",
  isSubmitting,
  isSavingDraft,
}) {
  const [skillSearch, setSkillSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);

  const {
    register,
    handleSubmit,
    getValues,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(jobSchema),
    mode: "onBlur",
    defaultValues: {
      requiredSkillId: [],
      ...defaultValues,
    },
  });

  const { data: skillResults = [], isFetching: skillsLoading } = useQuery({
    queryKey: ["skills", "search", skillSearch],
    queryFn: () =>
      skillsApi
        .search({
          keyword: skillSearch.trim(),
          pageNumber: 1,
          pageSize: 20,
          sortBy: "skill",
          sortDirection: "ASC",
        })
        .then((res) => res.data),
    enabled: skillSearch.trim().length >= 2,
    staleTime: 5 * 60 * 1000,
  });

  const approvedSkills = skillResults.filter(
    (skill) => skill.skillStatus === "APPROVED",
  );

  const handleDraftClick = () => {
    onSaveDraft(getValues());
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Project Title */}
      <div>
        <label className="block text-xs font-body font-medium text-ink mb-1.5">
          Project Title
        </label>

        <input
          {...register("title")}
          placeholder="e.g. Build a React admin dashboard"
          className={fieldClass}
        />

        {errors.title && (
          <p className="text-error text-xs mt-1.5">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-body font-medium text-ink mb-1.5">
          Description
        </label>

        <textarea
          {...register("description")}
          rows={6}
          placeholder="Describe the project scope, requirements, and expectations..."
          className={fieldClass}
        />

        {errors.description && (
          <p className="text-error text-xs mt-1.5">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Skills Required */}
      <div>
        <label className="block text-xs font-body font-medium text-ink mb-1.5">
          Skills Required
          <span className="text-muted font-normal ml-1">(Optional)</span>
        </label>

        <Controller
          name="requiredSkillId"
          control={control}
          render={({ field }) => {
            const selectedIds = field.value || [];

            const addSkill = (skill) => {
              if (selectedIds.includes(skill.id)) return;

              field.onChange([...selectedIds, skill.id]);

              setSelectedSkills((previous) => [...previous, skill]);

              setSkillSearch("");
            };

            const removeSkill = (skillId) => {
              field.onChange(selectedIds.filter((id) => id !== skillId));

              setSelectedSkills((previous) =>
                previous.filter((skill) => skill.id !== skillId),
              );
            };

            return (
              <div className="space-y-3">
                {/* Search input */}
                <div className="relative">
                  <div className="relative">
                    <input
                      type="text"
                      value={skillSearch}
                      onChange={(e) => setSkillSearch(e.target.value)}
                      placeholder="Search skills (e.g. React, Java, MongoDB)"
                      className={fieldClass}
                    />

                    {skillsLoading && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted">
                        Searching...
                      </span>
                    )}
                  </div>

                  {/* Search results */}
                  {skillSearch.trim().length >= 2 && (
                    <div className="absolute z-20 mt-1 w-full max-h-52 overflow-y-auto rounded-lg border border-border bg-surface shadow-lg">
                      {skillsLoading ? (
                        <p className="px-3 py-3 text-sm text-muted">
                          Searching skills...
                        </p>
                      ) : approvedSkills.length > 0 ? (
                        approvedSkills.map((skill) => {
                          const alreadySelected = selectedIds.includes(
                            skill.id,
                          );

                          return (
                            <button
                              key={skill.id}
                              type="button"
                              disabled={alreadySelected}
                              onClick={() => addSkill(skill)}
                              className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm hover:bg-primary/5 disabled:opacity-50 transition"
                            >
                              <span className="text-ink">
                                {skill.skill.replace(/-/g, " ")}
                              </span>

                              {alreadySelected ? (
                                <span className="text-xs text-muted">
                                  Added
                                </span>
                              ) : (
                                <span className="text-primary text-xs">
                                  + Add
                                </span>
                              )}
                            </button>
                          );
                        })
                      ) : (
                        <p className="px-3 py-3 text-sm text-muted">
                          No approved skills found.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Selected skill chips */}
                {selectedSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedSkills.map((skill) => (
                      <span
                        key={skill.id}
                        className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1.5 text-xs font-medium"
                      >
                        {skill.skill.replace(/-/g, " ")}

                        <button
                          type="button"
                          onClick={() => removeSkill(skill.id)}
                          className="hover:text-error font-bold"
                          aria-label={`Remove ${skill.skill}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-xs text-muted">
                  Search and select all skills required to complete this
                  project.
                </p>
              </div>
            );
          }}
        />
      </div>

      {/* Category and Experience */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-body font-medium text-ink mb-1.5">
            Category
          </label>

          <select {...register("jobCategory")} className={fieldClass}>
            <option value="">Select category</option>

            {JOB_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat.replace(/_/g, " ")}
              </option>
            ))}
          </select>

          {errors.jobCategory && (
            <p className="text-error text-xs mt-1.5">
              {errors.jobCategory.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-body font-medium text-ink mb-1.5">
            Experience Level
          </label>

          <select {...register("experienceLevel")} className={fieldClass}>
            <option value="">Select level</option>

            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level.charAt(0) + level.slice(1).toLowerCase()}
              </option>
            ))}
          </select>

          {errors.experienceLevel && (
            <p className="text-error text-xs mt-1.5">
              {errors.experienceLevel.message}
            </p>
          )}
        </div>
      </div>

      {/* Budget and Deadline */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-body font-medium text-ink mb-1.5">
            Budget (₹)
          </label>

          <input
            type="number"
            step="1"
            {...register("budget")}
            placeholder="e.g. 5000"
            className={fieldClass}
          />

          {errors.budget && (
            <p className="text-error text-xs mt-1.5">{errors.budget.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-body font-medium text-ink mb-1.5">
            Deadline
          </label>

          <input type="date" {...register("deadline")} className={fieldClass} />

          {errors.deadline && (
            <p className="text-error text-xs mt-1.5">
              {errors.deadline.message}
            </p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-white font-body font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-primary-hover disabled:opacity-50 transition"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>

        {onSaveDraft && (
          <button
            type="button"
            onClick={handleDraftClick}
            disabled={isSavingDraft}
            className="bg-surface text-ink font-body font-semibold text-sm px-5 py-2.5 rounded-lg border border-border hover:border-ink/30 disabled:opacity-50 transition"
          >
            {isSavingDraft ? "Saving draft..." : "Save as Draft"}
          </button>
        )}
      </div>
    </form>
  );
}

export default JobForm;
