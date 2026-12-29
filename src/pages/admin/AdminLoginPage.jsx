import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Loader2, Mail } from "lucide-react";
import { useAdminLogin } from "../../features/admin/hooks/useAdminAuth";
import AdminAuthLayout from "../../features/admin/components/AdminAuthLayout";
import PasswordInput from "../../components/ui/PasswordInput";

function AdminLoginPage() {
  const adminLogin = useAdminLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <>
      {/* Sibling of the layout, so it sits outside the card and the form */}
      <Link
        to="/login"
        className="group fixed top-20 left-3 sm:top-24 sm:left-6 z-50 inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-transparent px-2 py-2 text-xs sm:text-sm font-body font-medium text-muted hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 transition"
      >
        <ArrowLeft
          size={16}
          aria-hidden="true"
          className="transition-transform group-hover:-translate-x-0.5"
        />
        <span className="sm:hidden">Back</span>
        <span className="hidden sm:inline">Back to user login</span>
      </Link>

      <AdminAuthLayout title="Admin Login" subtitle="Restricted access.">
        <form
          onSubmit={handleSubmit((data) => adminLogin.mutate(data))}
          noValidate
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-body font-medium text-ink mb-1.5"
            >
              Admin email
            </label>

            <div className="group relative">
              <Mail
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-primary transition"
              />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="admin@campusgig.com"
                aria-invalid={errors.email ? "true" : "false"}
                {...register("email", {
                  required: "Enter your admin email.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address.",
                  },
                })}
                className={`w-full rounded-lg border bg-surface pl-9 pr-3 py-2.5 font-body text-sm text-ink placeholder:text-faint focus:outline-none focus:ring-2 transition ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500/30"
                    : "border-border focus:border-primary focus:ring-primary/30"
                }`}
              />
            </div>

            {errors.email && (
              <p role="alert" className="mt-1.5 text-xs font-body text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-body font-medium text-ink">
                Password
              </span>
              <Link
                to="/admin/forgot-password"
                className="text-xs font-body text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <PasswordInput register={register} name="password" />
          </div>

          <button
            type="submit"
            disabled={adminLogin.isPending}
            className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-ink py-2.5 font-body font-semibold text-sm text-white hover:opacity-90 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {adminLogin.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                Logging in...
              </>
            ) : (
              <>
                Log in
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 border-t border-border pt-4 text-center text-xs font-body text-faint">
          Don’t have an admin account?{" "}
          <Link
            to="/admin/register"
            className="font-medium text-primary hover:underline"
          >
            Register here
          </Link>
        </p>
      </AdminAuthLayout>
    </>
  );
}

export default AdminLoginPage;