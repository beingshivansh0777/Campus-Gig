import { useState } from "react";
import {
  LockKeyhole,
  Mail,
  UserCircle,
  Phone,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import PasswordInput from "../../components/ui/PasswordInput";
import {
  useAdminProfile,
  useAdminResetPassword,
} from "../../features/admin/hooks/useAdminAuth";

function AdminProfilePage() {
  const { data: admin, isLoading, isError } = useAdminProfile();
  const [showResetPassword, setShowResetPassword] = useState(false);
  const resetPassword = useAdminResetPassword();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  const handleResetPassword = (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error("New and Confirm new password must be same.");
      return;
    }

    resetPassword.mutate(
      {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      },
      {
        onSuccess: () => {
          reset();
          setShowResetPassword(false);
        },

        onError: (error) => {
          const message = error?.response?.data?.message;

          if (message === "Old password is incorrect") {
            toast.error("Current Password is Incorrect.");
          }
        },
      },
    );
  };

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

    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <div className="h-7 w-36 animate-pulse rounded bg-border/50" />
          <div className="mt-2 h-4 w-80 max-w-full animate-pulse rounded bg-border/50" />
        </div>

        <section className="bg-surface border border-border rounded-xl p-5 md:p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-border/50 animate-pulse" />

            <div className="space-y-2">
              <div className="h-4 w-32 rounded bg-border/50 animate-pulse" />
              <div className="h-3 w-48 rounded bg-border/50 animate-pulse" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-20 rounded-lg bg-border/30 animate-pulse"
              />
            ))}
          </div>
        </section>

        <section className="bg-surface border border-border rounded-xl p-5 md:p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-border/50 animate-pulse" />

            <div className="space-y-2">
              <div className="h-4 w-20 rounded bg-border/50 animate-pulse" />
              <div className="h-3 w-48 rounded bg-border/50 animate-pulse" />
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (isError || !admin) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-red-400" />

            <div>
              <p className="text-sm font-semibold text-red-400">
                Failed to load profile
              </p>

              <p className="mt-1 text-xs text-red-300/80">
                We couldn't load your administrator profile. Please refresh the
                page and try again.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-ink">My Profile</h1>

        <p className="text-sm font-body text-muted mt-1">
          Manage your admin account and security settings.
        </p>
      </div>

      {/* Admin Information */}
      <section className="bg-surface border border-border rounded-xl p-5 md:p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <UserCircle size={20} className="text-primary" />
          </div>

          <div>
            <h2 className="text-base font-body font-semibold text-ink">
              Admin Information
            </h2>

            <p className="text-xs font-body text-muted">
              Your administrator account details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div className="border border-border rounded-lg p-4">
            <p className="text-xs font-body text-muted mb-1">Full Name</p>

            <p className="text-sm font-body font-medium text-ink">
              {admin.fullName || "Not available"}
            </p>
          </div>

          {/* Email */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Mail size={14} className="text-muted" />

              <p className="text-xs font-body text-muted">Email</p>
            </div>

            <p className="text-sm font-body font-medium text-ink break-all">
              {admin.email || "Not available"}
            </p>
          </div>

          {/* Contact Number */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Phone size={14} className="text-muted" />

              <p className="text-xs font-body text-muted">Contact Number</p>
            </div>

            <p className="text-sm font-body font-medium text-ink">
              {admin.contactNumber || "Not available"}
            </p>
          </div>

          {/* Account Status */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={14} className="text-muted" />

              <p className="text-xs font-body text-muted">Account Status</p>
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
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={14} className="text-muted" />

              <p className="text-xs font-body text-muted">Admin Status</p>
            </div>

            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${getAccessStatusStyle(
                admin.accessStatus,
              )}`}
            >
              {admin.accessStatus || "UNKNOWN"}
            </span>
          </div>

          {/* Created At */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <CalendarDays size={14} className="text-muted" />

              <p className="text-xs font-body text-muted">Joined On</p>
            </div>

            <p className="text-sm font-body font-medium text-ink">
              {formatDate(admin.createdAt)}
            </p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="bg-surface border border-border rounded-xl p-5 md:p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <LockKeyhole size={20} className="text-primary" />
          </div>

          <div>
            <h2 className="text-base font-body font-semibold text-ink">
              Security
            </h2>

            <p className="text-xs font-body text-muted">
              Manage your account password.
            </p>
          </div>
        </div>

        {!showResetPassword ? (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-border rounded-lg p-4">
            <div>
              <p className="text-sm font-body font-medium text-ink">
                Reset Password
              </p>

              <p className="text-xs font-body text-muted mt-1">
                Update your password using your current password.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowResetPassword(true)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-ink text-white text-sm font-body font-semibold hover:opacity-90 transition"
            >
              Reset Password
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(handleResetPassword)}
            className="space-y-4"
          >
            {/* Current Password */}
            <div>
              <label className="block text-xs font-body font-medium text-ink mb-1.5">
                Current Password
              </label>

              <PasswordInput register={register} name="oldPassword" />

              {errors.oldPassword && (
                <p className="text-xs text-red-500 mt-1">
                  Current password is required.
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-body font-medium text-ink mb-1.5">
                New Password
              </label>

              <PasswordInput register={register} name="newPassword" />

              {errors.newPassword && (
                <p className="text-xs text-red-500 mt-1">
                  New password is required.
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-body font-medium text-ink mb-1.5">
                Confirm New Password
              </label>

              <PasswordInput register={register} name="confirmPassword" />

              {confirmPassword && confirmPassword !== newPassword && (
                <p className="text-xs text-red-500 mt-1">
                  New and Confirm new password must be same.
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  reset();
                  setShowResetPassword(false);
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-border text-sm font-body font-medium text-muted hover:text-ink hover:bg-background transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  resetPassword.isPending ||
                  !newPassword ||
                  !confirmPassword ||
                  newPassword !== confirmPassword
                }
                className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-ink text-white text-sm font-body font-semibold hover:opacity-90 disabled:opacity-50 transition"
              >
                {resetPassword.isPending ? "Updating..." : "Update Password"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

export default AdminProfilePage;
