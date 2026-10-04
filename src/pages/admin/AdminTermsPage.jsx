import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";

function AdminTermsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 text-sm font-body text-muted hover:text-primary transition"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
      </div>

      <div className="mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <FileText size={24} className="text-primary" />
        </div>

        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
          Terms & Conditions
        </h1>

        <p className="text-sm font-body text-muted mt-2">
          Last updated: October 2026
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-7">
        <section>
          <h2 className="font-display text-lg font-semibold text-ink">
            1. Acceptance of Terms
          </h2>
          <p className="text-sm leading-6 font-body text-muted mt-2">
            By accessing or using Campus-GIG, you agree to comply with these
            Terms & Conditions and all applicable laws and regulations. If you
            do not agree with these terms, you should not use the platform.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink">
            2. Admin Responsibilities
          </h2>
          <p className="text-sm leading-6 font-body text-muted mt-2">
            Administrators are responsible for maintaining the confidentiality
            of their credentials and for all activities performed through their
            administrative account. Admin access must only be used for
            authorized Campus-GIG activities.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink">
            3. Acceptable Use
          </h2>
          <p className="text-sm leading-6 font-body text-muted mt-2">
            Users and administrators must not misuse the platform, attempt
            unauthorized access, interfere with platform functionality, or use
            Campus-GIG for unlawful activities.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink">
            4. Account Security
          </h2>
          <p className="text-sm leading-6 font-body text-muted mt-2">
            If you believe your account credentials have been compromised,
            notify the Campus-GIG support team as soon as possible so
            appropriate action can be taken.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink">
            5. Changes to These Terms
          </h2>
          <p className="text-sm leading-6 font-body text-muted mt-2">
            Campus-GIG may update these Terms & Conditions when necessary.
            Updated terms will be reflected on this page.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-ink">
            6. Contact
          </h2>
          <p className="text-sm leading-6 font-body text-muted mt-2">
            For questions regarding these terms, contact{" "}
            <a
              href="mailto:campusgig01@gmail.com"
              className="text-primary hover:underline"
            >
              campusgig01@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

export default AdminTermsPage;
