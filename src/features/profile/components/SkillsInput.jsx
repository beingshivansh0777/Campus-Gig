
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { X, Loader2, Check } from 'lucide-react';
import { skillsApi } from '../api';

function SkillsInput({ value = [], onChange }) {
  const [input, setInput] = useState('');

  const {
    data: skills = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['approvedSkills', input.trim()],
    queryFn: async () => {
      const res = await skillsApi.search({
        keyword: input.trim(),
        pageNumber: 1,
        pageSize: 20,
        sortBy: 'skill',
        sortDirection: 'ASC',
      });

      return Array.isArray(res.data) ? res.data : [];
    },
    enabled: input.trim().length >= 2,
    staleTime: 5 * 60 * 1000,
  });

 const approvedSkills = skills.filter(
  (skill) =>
    skill.skillStatus === 'APPROVED' &&
    skill.skill.toLowerCase().includes(input.trim().toLowerCase())
);

  const addSkill = (skill) => {
    if (value.some((s) => s.id === skill.id)) return;

    onChange([...value, skill]);
    setInput('');
  };

  const removeSkill = (skillId) => {
    onChange(value.filter((s) => s.id !== skillId));
  };

  return (
    <div>
      {/* Selected skills */}
      <div className="flex flex-wrap gap-2 mb-2">
        {value.map((skill) => (
          <span
            key={skill.id}
            className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-body font-medium px-2.5 py-1.5 rounded-full"
          >
            {skill.skill}
            <button
              type="button"
              onClick={() => removeSkill(skill.id)}
              className="hover:text-error transition"
              aria-label={`Remove ${skill.skill}`}
            >
              <X size={13} />
            </button>
          </span>
        ))}
      </div>

      {/* Search input */}
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search skills (e.g. React, Java, Python)"
          autoComplete="off"
          className="w-full border border-border bg-surface rounded-lg px-3 py-2.5 pr-9 font-body text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
        />

        {isLoading && (
          <Loader2
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted animate-spin"
          />
        )}

        {/* Search dropdown */}
        {input.trim().length >= 2 && (
          <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-surface border border-border rounded-lg shadow-lg max-h-52 overflow-y-auto">
            {isLoading ? (
              <p className="px-3 py-3 text-sm text-muted">
                Searching skills...
              </p>
            ) : isError ? (
              <p className="px-3 py-3 text-sm text-error">
                Failed to load skills. Please try again.
              </p>
            ) : approvedSkills.length === 0 ? (
              <p className="px-3 py-3 text-sm text-muted">
                No approved skills found.
              </p>
            ) : (
              approvedSkills.map((skill) => {
                const selected = value.some(
                  (s) => s.id === skill.id
                );

                return (
                  <button
                    key={skill.id}
                    type="button"
                    disabled={selected}
                    onClick={() => addSkill(skill)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm font-body text-ink hover:bg-primary/5 disabled:opacity-50 transition"
                  >
                    <span>{skill.skill}</span>
                    {selected && (
                      <Check size={15} className="text-primary" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      <p className="text-xs font-body text-muted mt-1.5">
        Search and select your skills. You can select multiple skills.
      </p>
    </div>
  );
}

export default SkillsInput;
