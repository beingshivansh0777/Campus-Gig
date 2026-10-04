import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
function AdminPrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto">
      {" "}
      <div className="mb-8">
        {" "}
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 text-sm font-body text-muted hover:text-primary transition"
        >
          {" "}
          <ArrowLeft size={16} /> Back to Dashboard{" "}
        </Link>{" "}
      </div>{" "}
      <div className="mb-8">
        {" "}
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          {" "}
          <ShieldCheck size={24} className="text-primary" />{" "}
        </div>{" "}
        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
          {" "}
          Privacy Policy{" "}
        </h1>{" "}
        <p className="text-sm font-body text-muted mt-2">
          {" "}
          Last updated: October 2026{" "}
        </p>{" "}
      </div>{" "}
      <div className="rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-7">
        {" "}
        <section>
          {" "}
          <h2 className="font-display text-lg font-semibold text-ink">
            {" "}
            1. Information We Collect{" "}
          </h2>{" "}
          <p className="text-sm leading-6 font-body text-muted mt-2">
            {" "}
            Campus-GIG may collect information required to provide and manage
            platform services. This may include account details, contact
            information, profile information, activity on the platform, and
            information submitted while using Campus-GIG services.{" "}
          </p>{" "}
        </section>{" "}
        <section>
          {" "}
          <h2 className="font-display text-lg font-semibold text-ink">
            {" "}
            2. How We Use Information{" "}
          </h2>{" "}
          <p className="text-sm leading-6 font-body text-muted mt-2">
            {" "}
            Information may be used to operate Campus-GIG, authenticate users,
            provide platform functionality, communicate important updates,
            improve our services, maintain security, and respond to support
            requests.{" "}
          </p>{" "}
        </section>{" "}
        <section>
          {" "}
          <h2 className="font-display text-lg font-semibold text-ink">
            {" "}
            3. Data Security{" "}
          </h2>{" "}
          <p className="text-sm leading-6 font-body text-muted mt-2">
            {" "}
            We take reasonable technical and organizational measures to protect
            information from unauthorized access, misuse, alteration, or
            disclosure.{" "}
          </p>{" "}
        </section>{" "}
        <section>
          {" "}
          <h2 className="font-display text-lg font-semibold text-ink">
            {" "}
            4. Third-Party Services{" "}
          </h2>{" "}
          <p className="text-sm leading-6 font-body text-muted mt-2">
            {" "}
            Campus-GIG may use trusted third-party services for infrastructure,
            authentication, communication, analytics, payments, or other
            platform functionality. These services may process information as
            necessary to provide their respective services.{" "}
          </p>{" "}
        </section>{" "}
        <section>
          {" "}
          <h2 className="font-display text-lg font-semibold text-ink">
            {" "}
            5. Contact Us{" "}
          </h2>{" "}
          <p className="text-sm leading-6 font-body text-muted mt-2">
            {" "}
            If you have questions about this Privacy Policy or how your
            information is handled, contact us at{" "}
            <a
              href="mailto:campusgig01@gmail.com"
              className="text-primary hover:underline"
            >
              {" "}
              campusgig01@gmail.com{" "}
            </a>{" "}
            .{" "}
          </p>{" "}
        </section>{" "}
      </div>{" "}
    </div>
  );
}
export default AdminPrivacyPage;
