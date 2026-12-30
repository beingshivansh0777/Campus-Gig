
import { useQuery } from "@tanstack/react-query";
import { jobsApi } from "../api";

export const useJobSearch = (filters = {}) => {
  const {
    sortField = "budget",
    sortDirection = "DESC",
    minBudget,
    maxBudget,
    minDeadline,
    maxDeadline,
    jobCategory,
    experienceLevel,
    categoryGroup,
    search,
  } = filters;

  const queryParams = {
    pageNumber: 1,
    pageSize: 20,
    byField: sortField || "budget",
    direction: sortDirection || "DESC",

    ...(search?.trim() ? { search: search.trim() } : {}),
    ...(categoryGroup ? { categoryGroup } : {}),
  };

  const filterBody = {
    ...(minBudget !== "" && minBudget !== undefined && minBudget !== null
      ? { minBudget: Number(minBudget) }
      : {}),
    ...(maxBudget !== "" && maxBudget !== undefined && maxBudget !== null
      ? { maxBudget: Number(maxBudget) }
      : {}),
    ...(minDeadline ? { minDeadline } : {}),
    ...(maxDeadline ? { maxDeadline } : {}),
    ...(jobCategory ? { jobCategory } : {}),
    ...(experienceLevel ? { experienceLevel } : {}),
  };

  return useQuery({
    queryKey: ["jobSearch", queryParams, filterBody],

    queryFn: async () => {
      const response = await jobsApi.list(queryParams);
      const data = response.data;

      const allJobs = Array.isArray(data)
        ? data
        : Array.isArray(data?.content)
          ? data.content
          : Array.isArray(data?.data)
            ? data.data
            : [];

      return allJobs.filter((job) => {
        const categoryMatch =
          !jobCategory ||
          job.category?.toUpperCase() === jobCategory.toUpperCase();

        const experienceMatch =
          !experienceLevel ||
          job.experience?.toUpperCase() === experienceLevel.toUpperCase();

        return categoryMatch && experienceMatch;
      });
    },

    placeholderData: (previousData) => previousData,
  });
};
