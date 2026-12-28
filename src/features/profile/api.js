import axiosInstance from "../../api/axiosInstance";
import { ENDPOINTS } from "../../api/endpoints";

export const authApi = {
  resetPassword: (payload) =>
    axiosInstance.patch(ENDPOINTS.auth.resetPassword, payload),
};

export const profileApi = {
  getProfile: () => axiosInstance.get(ENDPOINTS.auth.profile),
  editProfile: (payload) =>
    axiosInstance.patch(ENDPOINTS.auth.editProfile, payload),
  uploadImage: (formData) =>
    axiosInstance.post("/auth/profile/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};


export const skillsApi = {
  search: (params = {}) =>
    axiosInstance.get(ENDPOINTS.skills.search, {
      params: {
        pageNumber: 1,
        pageSize: 20,
        sortBy: 'skill',
        sortDirection: 'ASC',
        ...params,
      },
    }),

  create: (skillName) =>
    axiosInstance.post(ENDPOINTS.skills.add, null, {
      params: { skill: skillName },
    }),
};
