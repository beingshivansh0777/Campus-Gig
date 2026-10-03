import { useState } from "react";
import { LockKeyhole, Mail, UserCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { useAdminAuthStore } from "../../features/admin/adminAuthStore";
import PasswordInput from "../../components/ui/PasswordInput";
import { useAdminResetPassword } from "../../features/admin/hooks/useAdminAuth";

function AdminProfilePage() {
  const admin = useAdminAuthStore((state) => state.admin);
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
            <p className="text-xs font-body text-muted mb-1">Name</p>

            <p className="text-sm font-body font-medium text-ink">
              {admin?.name || "Admin"}
            </p>
          </div>

          {/* Email */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Mail size={14} className="text-muted" />

              <p className="text-xs font-body text-muted">Email</p>
            </div>

            <p className="text-sm font-body font-medium text-ink break-all">
              {admin?.email || "Not available"}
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
