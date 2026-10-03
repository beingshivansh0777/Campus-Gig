import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Mail, KeyRound } from "lucide-react";
import toast from "react-hot-toast";
import {
  useAdminSendForgotPasswordOTP,
  useAdminForgotPassword,
} from "../../features/admin/hooks/useAdminAuth";
import AdminAuthLayout from "../../features/admin/components/AdminAuthLayout";
import PasswordInput from "../../components/ui/PasswordInput";

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  // OTP validity timer - 5 minutes
  const [otpTimeLeft, setOtpTimeLeft] = useState(0);
  // Resend OTP timer - 100 seconds
  const [resendTimeLeft, setResendTimeLeft] = useState(0);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const sendOTP = useAdminSendForgotPasswordOTP();
  const forgotPassword = useAdminForgotPassword();
  const email = watch("email");
  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  // OTP validity timer
  useEffect(() => {
    if (otpTimeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setOtpTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [otpTimeLeft]);

  // Resend OTP timer
  useEffect(() => {
    if (resendTimeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setResendTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTimeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const sendOTPRequest = () => {
    if (!email) {
      toast.error("Please enter your admin email.");
      return;
    }

    sendOTP.mutate(email, {
      onSuccess: () => {
        setOtpSent(true);

        // OTP validity: 5 minutes
        setOtpTimeLeft(300);

        // Resend OTP enabled after 100 seconds
        setResendTimeLeft(100);
      },
    });
  };

  const handleSendOTP = (event) => {
    event.preventDefault();

    sendOTPRequest();
  };

  const handleResendOTP = () => {
    if (resendTimeLeft > 0 || sendOTP.isPending) {
      return;
    }

    sendOTPRequest();
  };

  const handleResetPassword = (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error("New and Confirm new password must be same.");

      return;
    }

    forgotPassword.mutate(
      {
        email: data.email,
        otp: data.otp,
        newPassword: data.newPassword,
      },
      {
        onSuccess: () => {
          navigate("/admin/login");
        },
      },
    );
  };

  return (
    <AdminAuthLayout
      title="Forgot Password?"
      subtitle={
        otpSent
          ? "Enter the OTP sent to your email."
          : "Reset your admin account password."
      }
    >
      {!otpSent ? (
        <form onSubmit={handleSendOTP} className="space-y-4">
          {/* Admin Email */}

          <div>
            <label className="block text-xs font-body font-medium text-ink mb-1.5">
              Admin Email
            </label>

            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="email"
                placeholder="admin@campusgig.com"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full border border-border bg-surface rounded-lg pl-9 pr-3 py-2.5 font-body text-sm text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>

            {errors.email && (
              <p className="text-xs text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Send OTP */}

          <button
            type="submit"
            disabled={sendOTP.isPending}
            className="w-full bg-ink text-white font-body font-semibold text-sm py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50 transition"
          >
            {sendOTP.isPending ? "Sending OTP..." : "Send OTP"}
          </button>

          {/* Back to Login */}

          <div className="text-center">
            <Link
              to="/admin/login"
              className="text-xs font-body text-muted hover:text-ink transition"
            >
              Back to Login
            </Link>
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleSubmit(handleResetPassword)}
          className="space-y-4"
        >
          {/* Admin Email */}

          <div>
            <label className="block text-xs font-body font-medium text-ink mb-1.5">
              Admin Email
            </label>

            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full border border-border bg-surface rounded-lg pl-9 pr-3 py-2.5 font-body text-sm text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>
          </div>

          {/* OTP */}

          <div>
            <label className="block text-xs font-body font-medium text-ink mb-1.5">
              OTP
            </label>

            <div className="relative">
              <KeyRound
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                {...register("otp", {
                  required: "OTP is required",
                  minLength: {
                    value: 6,
                    message: "OTP must be 6 digits",
                  },
                  maxLength: {
                    value: 6,
                    message: "OTP must be 6 digits",
                  },
                  pattern: {
                    value: /^[0-9]{6}$/,
                    message: "OTP must be 6 digits",
                  },
                })}
                className="w-full border border-border bg-surface rounded-lg pl-9 pr-3 py-2.5 font-body text-sm text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>

            {errors.otp && (
              <p className="text-xs text-red-500 mt-1">{errors.otp.message}</p>
            )}

            {/* OTP Timer + Resend */}

            <div className="flex items-center justify-between mt-2">
              <p className="text-xs font-body text-muted">
                {otpTimeLeft > 0
                  ? `OTP valid for ${formatTime(otpTimeLeft)}`
                  : "OTP has expired. Please resend OTP."}
              </p>

              <button
                type="button"
                onClick={handleResendOTP}
                disabled={resendTimeLeft > 0 || sendOTP.isPending}
                className="text-xs font-body font-medium text-primary hover:underline disabled:text-faint disabled:no-underline transition"
              >
                {sendOTP.isPending
                  ? "Sending..."
                  : resendTimeLeft > 0
                    ? `Resend OTP in ${resendTimeLeft}s`
                    : "Resend OTP"}
              </button>
            </div>
          </div>

          {/* New Password */}

          <div>
            <label className="block text-xs font-body font-medium text-ink mb-1.5">
              New Password
            </label>

            <PasswordInput register={register} name="newPassword" />
          </div>

          {/* Confirm New Password */}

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

          {/* Reset Password */}

          <button
            type="submit"
            disabled={
              forgotPassword.isPending ||
              !newPassword ||
              !confirmPassword ||
              newPassword !== confirmPassword
            }
            className="w-full bg-ink text-white font-body font-semibold text-sm py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50 transition"
          >
            {forgotPassword.isPending
              ? "Resetting Password..."
              : "Reset Password"}
          </button>

          {/* Back to Login */}

          <div className="text-center">
            <Link
              to="/admin/login"
              className="text-xs font-body text-muted hover:text-ink transition"
            >
              Back to Login
            </Link>
          </div>
        </form>
      )}
    </AdminAuthLayout>
  );
}

export default ForgotPasswordPage;
