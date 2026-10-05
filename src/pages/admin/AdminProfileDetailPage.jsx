import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Mail,
  UserCircle,
  Phone,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import {
  useAdminProfileById,
  useAdminAccess,
} from "../../features/admin/hooks/useAdminAuth";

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

function AdminProfileDetailPage() {
  const navigate = useNavigate();

  const { id } = useParams();

  const {
    data: admin,
    isLoading,
    isError,
  } = useAdminProfileById(id);

  const adminAccessMutation = useAdminAccess();

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    if (status === "ACTIVE") {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }

    if (status === "INACTIVE") {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }

    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  };

  const getAccessStatusStyle = (status) => {
    if (status === "ALLOWED") {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }

    if (status === "DENIED") {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }

    if (status === "BLOCKED") {
      return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    }

    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  };

  const handleStatusChange = (status) => {
    adminAccessMutation.mutate({
      id,
      status,
    });
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <div className="h-7 w-48 animate-pulse rounded bg-border/50" />

          <div className="mt-2 h-4 w-80 max-w-full animate-pulse rounded bg-border/50" />
        </div>

        <section className="rounded-xl border border-border bg-surface p-5 md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-lg bg-border/50" />

            <div className="space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-border/50" />

              <div className="h-3 w-48 animate-pulse rounded bg-border/50" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-lg bg-border/30"
              />
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (isError || !admin) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={20}
              className="mt-0.5 shrink-0 text-red-400"
            />

            <div>
              <p className="text-sm font-semibold text-red-400">
                Failed to load administrator profile
              </p>

              <p className="mt-1 text-xs text-red-300/80">
                We couldn't load this administrator's profile. Please go back
                and try again.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/access")}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <ArrowLeft size={16} />
            Back to Admin Access
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/admin/access")}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to Admin Access
        </button>

        <h1 className="text-2xl font-display font-bold text-ink">
          Administrator Profile
        </h1>

        <p className="mt-1 text-sm font-body text-muted">
          View administrator account details and access status.
        </p>
      </div>

      {/* Admin Information */}
      <section className="rounded-xl border border-border bg-surface p-5 md:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <UserCircle
              size={20}
              className="text-primary"
            />
          </div>

          <div>
            <h2 className="text-base font-body font-semibold text-ink">
              Admin Information
            </h2>

            <p className="text-xs font-body text-muted">
              Administrator account details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Full Name */}
          <div className="rounded-lg border border-border p-4">
            <p className="mb-1 text-xs font-body text-muted">
              Full Name
            </p>

            <p className="text-sm font-body font-medium text-ink">
              {admin.fullName || "Not available"}
            </p>
          </div>

          {/* Email */}
          <div className="rounded-lg border border-border p-4">
            <div className="mb-1 flex items-center gap-2">
              <Mail
                size={14}
                className="text-muted"
              />

              <p className="text-xs font-body text-muted">
                Email
              </p>
            </div>

            <p className="break-all text-sm font-body font-medium text-ink">
              {admin.email || "Not available"}
            </p>
          </div>

          {/* Contact Number */}
          <div className="rounded-lg border border-border p-4">
            <div className="mb-1 flex items-center gap-2">
              <Phone
                size={14}
                className="text-muted"
              />

              <p className="text-xs font-body text-muted">
                Contact Number
              </p>
            </div>

            <p className="text-sm font-body font-medium text-ink">
              {admin.contactNumber || "Not available"}
            </p>
          </div>

          {/* Account Status */}
          <div className="rounded-lg border border-border p-4">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck
                size={14}
                className="text-muted"
              />

              <p className="text-xs font-body text-muted">
                Account Status
              </p>
            </div>

            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                admin.status,
              )}`}
            >
              {admin.status || "UNKNOWN"}
            </span>
          </div>

          {/* Access Status */}
          <div className="rounded-lg border border-border p-4">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck
                size={14}
                className="text-muted"
              />

              <p className="text-xs font-body text-muted">
                Admin Status
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
            

              <StatusDropdown
                status={admin.accessStatus}
                onChange={handleStatusChange}
                disabled={adminAccessMutation.isPending}
              />
            </div>
          </div>

          {/* Joined On */}
          <div className="rounded-lg border border-border p-4">
            <div className="mb-1 flex items-center gap-2">
              <CalendarDays
                size={14}
                className="text-muted"
              />

              <p className="text-xs font-body text-muted">
                Joined On
              </p>
            </div>

            <p className="text-sm font-body font-medium text-ink">
              {formatDate(admin.createdAt)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminProfileDetailPage;