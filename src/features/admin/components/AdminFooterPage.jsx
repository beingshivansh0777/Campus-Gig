import { Link } from "react-router-dom";
import {
  CircleCheck,
  Headphones,
  ShieldCheck,
  FileText,
  HelpCircle,
  Mail,
} from "lucide-react";

function AdminFooter() {
  return (
    <footer className="border-t border-border bg-surface shrink-0">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand */}
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-lg bg-linear-to-br from-primary to-accent-pink shrink-0" />
            <div>
              <p className="font-display font-bold text-sm text-ink">
                Campus-GIG
              </p>
              <p className="text-xs font-body text-faint mt-1 max-w-55">
                Empowering campus talent, one gig at a time.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/admin/support"
              className="group inline-flex items-center gap-1.5 text-xs font-body font-medium text-muted hover:text-primary transition-colors"
            >
              <Headphones size={14} className="text-faint group-hover:text-primary transition-colors" />
              Support
            </Link>

            <Link
              to="/admin/privacy"
              className="group inline-flex items-center gap-1.5 text-xs font-body font-medium text-muted hover:text-primary transition-colors"
            >
              <ShieldCheck size={14} className="text-faint group-hover:text-primary transition-colors" />
              Privacy
            </Link>

            <Link
              to="/admin/terms"
              className="group inline-flex items-center gap-1.5 text-xs font-body font-medium text-muted hover:text-primary transition-colors"
            >
              <FileText size={14} className="text-faint group-hover:text-primary transition-colors" />
              Terms & Conditions
            </Link>

            <Link
              to="/admin/faqs"
              className="group inline-flex items-center gap-1.5 text-xs font-body font-medium text-muted hover:text-primary transition-colors"
            >
              <HelpCircle size={14} className="text-faint group-hover:text-primary transition-colors" />
              FAQs
            </Link>

            <a
              href="mailto:campusgig01@gmail.com"
              className="group inline-flex items-center gap-1.5 text-xs font-body font-medium text-muted hover:text-primary transition-colors"
            >
              <Mail size={14} className="text-faint group-hover:text-primary transition-colors" />
              campusgig01@gmail.com
            </a>
          </nav>

          {/* Status */}
          <div className="flex items-center gap-4 lg:shrink-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-body font-medium text-emerald-600">
              <CircleCheck size={13} />
              <span>System Operational</span>
            </div>

            <span className="text-xs font-body text-faint">v1.0.0</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs font-body text-faint">
            © {new Date().getFullYear()} Campus-GIG. All rights reserved.
          </p>
          <p className="text-xs font-body text-faint">
            Built for students, by students.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default AdminFooter;