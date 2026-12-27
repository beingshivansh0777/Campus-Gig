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
    search,
  } = filters;

  const queryParams = {
    pageNumber: 1,
    pageSize: 20,
    byField: sortField || "budget",
    direction: sortDirection || "DESC",
    ...(search?.trim() ? { search: search.trim() } : {}),
  };

  const filterBody = {
    ...(minBudget !== "" &&
    minBudget !== undefined &&
    minBudget !== null
      ? { minBudget: Number(minBudget) }
      : {}),
    ...(maxBudget !== "" &&
    maxBudget !== undefined &&
    maxBudget !== null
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
      const response = await jobsApi.list(queryParams, filterBody);

      // Support a plain array or a common wrapped response.
      const data = response.data;

      if (Array.isArray(data)) {
        return data;
      }

      if (Array.isArray(data?.content)) {
        return data.content;
      }

      if (Array.isArray(data?.data)) {
        return data.data;
      }

      return [];
    },

    placeholderData: (previousData) => previousData,
  });
};
