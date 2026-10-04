import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  CalendarDays,
  Filter,
  Users,
  Eye,
  Search,
} from "lucide-react";
import AdminTable from "../../features/admin/components/AdminTable";
import {
  useAdminAccess,
  useAdminAdmins,
} from "../../features/admin/hooks/useAdminAuth";
import { useAdminAuthStore } from "../../features/admin/adminAuthStore";


const FILTER_OPTIONS = [
  { label: "All Administrators", value: "" },
  { label: "Allowed", value: "ALLOWED" },
  { label: "Pending", value: "PENDING" },
  { label: "Denied", value: "DENIED" },
  { label: "Blocked", value: "BLOCKED" },
];

const STATUS_DOT = {
  ALLOWED: "bg-emerald-400",
  PENDING: "bg-amber-400",
  DENIED: "bg-red-400",
  BLOCKED: "bg-orange-400",
};

const STATUS_STYLES = {
  ALLOWED:
    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",

  PENDING:
    "bg-amber-500/10 text-amber-400 border-amber-500/20",

  DENIED:
    "bg-red-500/10 text-red-400 border-red-500/20",

  BLOCKED:
    "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

const STATUS_LABELS = {
  ALLOWED: "Allowed",
  PENDING: "Pending",
  DENIED: "Denied",
  BLOCKED: "Blocked",
};

const StatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
        STATUS_STYLES[status] ||
        "border-border bg-border/40 text-muted"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          STATUS_DOT[status] || "bg-muted"
        }`}
      />

      {STATUS_LABELS[status] || status || "Unknown"}
    </span>
  );
};

const StatusDropdown = ({
  status,
  onChange,
  disabled,
}) => {
  return (
    <div className="relative inline-flex">
      <select
        value={status}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`cursor-pointer appearance-none rounded-lg border bg-background py-1.5 pl-3 pr-8 text-xs font-medium outline-none transition focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 ${
          STATUS_STYLES[status] ||
          "border-border text-muted"
        }`}
      >
        <option value="PENDING">Pending</option>
        <option value="ALLOWED">Allowed</option>
        <option value="DENIED">Denied</option>
        <option value="BLOCKED">Blocked</option>
      </select>

      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted">
        ▼
      </span>
    </div>
  );
};

const AdminControls = ({
  statusFilter,
  keyword,
  onStatusFilterChange,
  onKeywordChange,
  resultCount,
}) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <Filter size={16} className="shrink-0 text-muted" />

          <select
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value)
            }
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-body text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {FILTER_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Keyword Search */}
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="text"
            value={keyword}
            onChange={(e) =>
              onKeywordChange(e.target.value)
            }
            placeholder="Search administrators..."
            className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm font-body text-ink outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {typeof resultCount === "number" && (
        <div className="flex justify-end">
          <span className="text-xs font-medium text-muted">
            {resultCount}{" "}
            {resultCount === 1 ? "result" : "results"} on this
            page
          </span>
        </div>
      )}
    </div>
  );
};

const AdminMobileCard = ({
  admin,
  serialNumber,
  onStatusChange,
  onViewProfile,
  isUpdating,
}) => {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 transition hover:border-primary/30">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {/* Serial Number */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {serialNumber}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-ink">
              {admin.fullName || "Unnamed Admin"}
            </h3>

            <div className="mt-1">
              <StatusBadge status={admin.accessStatus} />
            </div>
          </div>
        </div>
      </div>

      {/* Created On */}
      <div className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-sm text-muted">
        <CalendarDays size={15} />

        <span>
          {admin.createdAt
            ? new Date(
                admin.createdAt,
              ).toLocaleDateString()
            : "N/A"}
        </span>
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onViewProfile(admin.id)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/20"
        >
          <Eye size={16} />
          View Profile
        </button>

        <StatusDropdown
          status={admin.accessStatus}
          onChange={(status) =>
            onStatusChange(admin.id, status)
          }
          disabled={isUpdating}
        />
      </div>
    </div>
  );
};

const AdminAccessPage = () => {
  const navigate = useNavigate();

  const { email } = useAdminAuthStore();

  const mainAdminEmail =
    import.meta.env.VITE_MAIN_ADMIN_EMAIL;

  const isMainAdmin =
    email && mainAdminEmail
      ? email.toLowerCase() ===
        mainAdminEmail.toLowerCase()
      : false;

  const [statusFilter, setStatusFilter] = useState("");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  const {
    data: allAdmins = [],
    isLoading,
    isError,
  } = useAdminAdmins(
    {
      page,
      size: pageSize,
      status: statusFilter,
      keyword: keyword.trim(),
    },
    isMainAdmin,
  );

  /*
   * Main Admin should not appear in the Admin Access list.
   */
  const admins = allAdmins.filter(
    (admin) =>
      admin.email?.toLowerCase() !==
      email?.toLowerCase(),
  );

  const adminAccessMutation = useAdminAccess();

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handleKeywordChange = (value) => {
    setKeyword(value);
    setPage(1);
  };

  const handleStatusChange = (id, status) => {
    adminAccessMutation.mutate({
      id,
      status,
    });
  };

  const handleViewProfile = (id) => {
    navigate(`/admin/profile/${id}`);
  };

  const canGoPrevious = page > 1;
  const canGoNext = allAdmins.length === pageSize;

  const handlePrevious = () => {
    if (canGoPrevious) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      setPage((prev) => prev + 1);
    }
  };

  if (!isMainAdmin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10">
            <ShieldCheck
              size={28}
              className="text-red-400"
            />
          </div>

          <h2 className="mt-4 text-lg font-semibold text-ink">
            Access Restricted
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted">
            Only the Main Administrator can manage
            administrator access.
          </p>
        </div>
      </div>
    );
  }

  const columns = [
    {
      key: "serialNumber",
      label: "S.No.",
      render: (_, index) => (
        <span className="text-sm font-medium text-muted">
          {(page - 1) * pageSize + index + 1}
        </span>
      ),
    },

    {
      key: "admin",
      label: "Name",
      render: (admin) => (
        <div className="flex items-center gap-3">
          <span className="font-medium text-ink">
            {admin.fullName || "Unnamed Admin"}
          </span>
        </div>
      ),
    },

    {
      key: "status",
      label: "Status",
      render: (admin) => (
        <StatusBadge status={admin.accessStatus} />
      ),
    },

    {
      key: "createdAt",
      label: "Created On",
      render: (admin) =>
        admin.createdAt
          ? new Date(
              admin.createdAt,
            ).toLocaleDateString()
          : "N/A",
    },

    {
      key: "actions",
      label: "Actions",
      render: (admin) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleViewProfile(admin.id);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/20"
          >
            <Eye size={14} />
            View Profile
          </button>

          <StatusDropdown
            status={admin.accessStatus}
            onChange={(status) =>
              handleStatusChange(admin.id, status)
            }
            disabled={adminAccessMutation.isPending}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 space-y-6 pb-20">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <ShieldCheck
                  size={18}
                  className="text-primary"
                />
              </span>

              <h1 className="text-2xl font-semibold text-ink">
                Admin Access
              </h1>
            </div>

            <p className="mt-1.5 text-sm text-muted">
              Manage administrator access and permissions.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
            <Users
              size={16}
              className="text-primary"
            />

            <span className="text-sm font-medium text-ink">
              Administrators
            </span>
          </div>
        </div>

        {/* Filters */}
        <AdminControls
          statusFilter={statusFilter}
          keyword={keyword}
          onStatusFilterChange={
            handleStatusFilterChange
          }
          onKeywordChange={handleKeywordChange}
          resultCount={
            !isLoading ? admins.length : undefined
          }
        />

        {/* Error */}
        {isError && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-sm text-red-400">
              Failed to load administrators. Please try
              again.
            </p>
          </div>
        )}

        {/* Desktop Table */}
        <div className="hidden md:block">
          <AdminTable
            columns={columns}
            data={admins}
            isLoading={isLoading}
            emptyMessage="No administrators found."
          />
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {isLoading ? (
            [1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-xl bg-border/30"
              />
            ))
          ) : admins.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-10 text-center">
              <p className="text-sm text-muted">
                No administrators found.
              </p>
            </div>
          ) : (
            admins.map((admin, index) => (
              <AdminMobileCard
                key={admin.id}
                admin={admin}
                serialNumber={
                  (page - 1) * pageSize + index + 1
                }
                onStatusChange={handleStatusChange}
                onViewProfile={handleViewProfile}
                isUpdating={
                  adminAccessMutation.isPending
                }
              />
            ))
          )}
        </div>
      </div>

      {/* Pagination */}
      {!isLoading && admins.length > 0 && (
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-body text-muted">
            Page {page}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={!canGoPrevious}
              onClick={handlePrevious}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-body text-ink transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              disabled={!canGoNext}
              onClick={handleNext}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-body text-ink transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAccessPage;
