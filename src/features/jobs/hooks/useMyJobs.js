import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { jobsApi } from "../api";

const PAGE_SIZE = 8;

export const useMyJobs = (status = "OPEN", page = 1) => {
  return useQuery({
    queryKey: ["myJobs", status, page],
    queryFn: () =>
      jobsApi
        .myJobs({
          status,
          pageNumber: page,
          pageSize: PAGE_SIZE,
          direction: "DESC",
          byField: "publishAt",
        })
        .then((res) => res.data),
    placeholderData: keepPreviousData,
  });
};

export { PAGE_SIZE };
