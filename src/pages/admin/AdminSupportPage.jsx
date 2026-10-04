import { Link } from "react-router-dom";
import { ArrowLeft, Headphones, Mail, MessageSquare } from "lucide-react";

function AdminSupportPage() {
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
          <Headphones size={24} className="text-primary" />
        </div>

        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
          Support
        </h1>

        <p className="text-sm font-body text-muted mt-2 max-w-2xl">
          Need help with the Campus-GIG admin panel? Our support team is here
          to help you with technical issues, account problems, or platform
          related queries.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <a
          href="mailto:campusgig01@gmail.com"
          className="group rounded-2xl border border-border bg-surface p-6 hover:border-primary/30 hover:shadow-sm transition"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
            <Mail size={20} className="text-primary" />
          </div>

          <h2 className="font-display font-semibold text-ink">
            Email Support
          </h2>

          <p className="text-sm font-body text-muted mt-2">
            Contact us directly for support and technical assistance.
          </p>

          <p className="text-sm font-body font-medium text-primary mt-4">
            campusgig01@gmail.com
          </p>
        </a>

        <Link
          to="/admin/technical-support"
          className="group rounded-2xl border border-border bg-surface p-6 hover:border-primary/30 hover:shadow-sm transition"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
            <MessageSquare size={20} className="text-primary" />
          </div>

          <h2 className="font-display font-semibold text-ink">
            Technical Support
          </h2>

          <p className="text-sm font-body text-muted mt-2">
            Report a technical issue directly through Campus-GIG.
          </p>

          <p className="text-sm font-body font-medium text-primary mt-4">
            Report an issue →
          </p>
        </Link>
      </div>
    </div>
  );
}

export default AdminSupportPage;