import axiosInstance from "../../api/axiosInstance";
import { ENDPOINTS } from "../../api/endpoints";

export const proposalsApi = {
  myProposals: (filters = {}, params = {}) =>
    axiosInstance.get(ENDPOINTS.gig.proposals, {
      params: {
        ...params,
        ...filters,
      },
    }),
  withdraw: (jobApplicationId) =>
    axiosInstance.patch(ENDPOINTS.gig.withdrawProposal(jobApplicationId)),
  update: (jobApplicationId, payload) =>
    axiosInstance.patch(ENDPOINTS.gig.proposalById(jobApplicationId), payload),
};
