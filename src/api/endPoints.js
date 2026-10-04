export const ENDPOINTS = {
  auth: {
    signup: "/auth/sign-up",
    login: "/auth/login",
    verifyOtp: "/auth/verification",
    forgotPasswordOtp: "/auth/forgot-password",
    forgotPassword: "/auth/forgot-password",
    profile: "/auth/profile",
    editProfile: "/auth/edit-profile",
    resetPassword: "/auth/reset-password",
    refreshToken: "/auth/refresh-token",
  },

  gig: {
    becomeGig: "/gig/become-gig",
    myProfile: "/gig/profile",
    addSkills: "/gig/add-skills",
    proposal: "/gig/proposal", // POST to apply
    proposals: "/gig/proposals", // POST (filter/list) — fixed from GET
    gigById: (gigId) => `/gig/${gigId}`,
    proposalById: (id) => `/gig/proposal/${id}`, // PATCH update
    withdrawProposal: (id) => `/gig/withdraw-proposal/${id}`,
  },

  jobs: {
    create: "/job/job",
    delete: "/job/job", // DELETE with ?jobId=*
    draft: "/job/draft",
    drafts: "/job/drafts",
    draftById: (id) => `/job/draft/${id}`,
    list: "/job/jobs",
    byId: (id) => `/job/job/${id}`,
    myJobs: "/job/my-jobs",
    applicants: (jobId) => `/job/applicants/${jobId}`,
    acceptProposal: "/job/accept-proposal",
    rejectProposal: "/job/reject-proposal",
    shortlistProposal: "/job/shortlist-proposal",
    withdrawProposalByJobId: (jobId) => `/job/withdraw-proposal/${jobId}`,
  },

  contracts: {
    list: "/contract/contracts",
    byId: (id) => `/contract/contract/${id}`,
    progress: "/contract/progress",
    complete: (id) => `/contract/complete-contract/${id}`,
    activate: (id) => `/contract/active-contract/${id}`,
    breakContract: (id) => `/contract/break-contract/${id}`,
  },

  chat: {
    messages: (conversationId) => `/conversations/${conversationId}/messages`,
    start: (jobApplicationId) => `/conversations/start/${jobApplicationId}`,
  },

  skills: {
    add: "/skills/add-skill",
    list: "/skills/skills",
    byId: (id) => `/skills/skill/${id}`,
    search: "/skills/search",
  },

  bookmarks: {
    save: "/bookmark/bookmark",
    remove: "/bookmark/bookmark", // DELETE with ?jobId=*
    list: "/bookmark/bookmarks",
  },

  reviews: {
    byContractId: (id) => `/review/review/${id}`, // POST/PATCH/DELETE
    list: "/review/reviews",
  },

  reports: {
    create: "/report/report",
  },

  technicalSupport: {
    create: "/technical-support/technical-support",
    list: "/technical-support/technical-supports",
    byId: (id) => `/technical-support/technical-support/${id}`,
  },

  admin: {
    register: "/admin/register",
    profile: "/admin/profile",
    profileById: (id) => `/admin/profile/${id}`,
    login: "/admin/login",
    resetPassword: "/admin/reset-password",
    forgotPassword: "/admin/forgot-password",
    stats: "/admin/stats",
    growthChart: "/admin/growth-chart",
    popularJob: "/admin/popular-job",
    reports: "/admin/reports",
    report: "/admin/report",
    updateReport: (id) => `/admin/${id}/update-report`,
    jobs: "/admin/jobs",
    job: "/admin/job",
    jobApplications: "/admin/job-applications",
    jobApplication: "/admin/job-application",
    gigs: "/admin/gigs",
    gig: "/admin/gig",
    clients: "/admin/clients",
    client: "/admin/client",

    // Admin Access
    admins: "/admin/admins",
    adminAccess: "/admin/admin-access",
    technicalSupports: "/admin/technical-supports",
    technicalSupport: "/admin/technical-support",
  },
};
