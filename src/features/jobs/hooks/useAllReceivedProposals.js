
import { useQuery, useQueries } from "@tanstack/react-query";
import { jobsApi } from "../api";

export const useAllReceivedProposals = () => {
  // Step 1: Fetch client's OPEN and CLOSED jobs
  const openJobsQuery = useQuery({
    queryKey: ["myJobs", "OPEN"],
    queryFn: () =>
      jobsApi
        .myJobs({ status: "OPEN", page: 1, size: 50 })
        .then((res) => res.data),
  });

  const closedJobsQuery = useQuery({
    queryKey: ["myJobs", "CLOSED"],
    queryFn: () =>
      jobsApi
        .myJobs({ status: "CLOSED", page: 1, size: 50 })
        .then((res) => res.data),
  });

  // Backend returns List<JobResponseDTO>, not Page
  const allJobs = [
    ...(Array.isArray(openJobsQuery.data) ? openJobsQuery.data : []),
    ...(Array.isArray(closedJobsQuery.data) ? closedJobsQuery.data : []),
  ];

  const jobsReady =
    openJobsQuery.isSuccess && closedJobsQuery.isSuccess;

  // Step 2: Fetch applicants for every posted job
  const applicantQueries = useQueries({
    queries: jobsReady
      ? allJobs.map((job) => ({
          queryKey: ["jobApplicants", job.id, "ALL"],
          queryFn: () =>
            jobsApi
              .getApplicants(job.id, {
                keyword: "APPLIED",
                page: 1,
                size: 50,
              })
              .then((res) =>
                res.data.map((applicant) => ({
                  ...applicant,
                  jobTitle: job.title,
                  jobId: job.id,
                }))
              ),
        }))
      : [],
  });

  const isLoading =
    !jobsReady || applicantQueries.some((q) => q.isLoading);

  const isError =
    openJobsQuery.isError ||
    closedJobsQuery.isError ||
    applicantQueries.some((q) => q.isError);

  // Step 3: Combine all proposals
  const allProposals = applicantQueries
    .filter((q) => q.isSuccess)
    .flatMap((q) => q.data || [])
    .sort(
      (a, b) =>
        new Date(b.applyAt).getTime() -
        new Date(a.applyAt).getTime()
    );

  return {
    data: allProposals,
    isLoading,
    isError,
  };
};
