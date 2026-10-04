import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, HelpCircle } from "lucide-react";
const FAQS = [
  {
    question: "What is the Campus-GIG admin panel?",
    answer:
      "The Campus-GIG admin panel provides authorized administrators with tools to manage users, gigs, jobs, applications, reports, support requests, and other platform operations.",
  },
  {
    question: "Who can access the admin panel?",
    answer:
      "Only authorized administrators can access the Campus-GIG admin panel. Admin accounts are subject to the platform's access and approval process.",
  },
  {
    question: "What should I do if I forget my admin password?",
    answer:
      "Use the Forgot Password option on the admin login page. You can request a password reset using your registered email address and follow the verification process.",
  },
  {
    question: "How can I report a technical issue?",
    answer:
      "You can open the Technical Support section from the admin panel and submit details about the issue. You can also contact the Campus-GIG support team through email.",
  },
  {
    question: "How can I contact Campus-GIG support?",
    answer:
      "You can contact the Campus-GIG support team at campusgig01@gmail.com for assistance with account, technical, or platform-related issues.",
  },
  {
    question: "How is admin access managed?",
    answer:
      "Admin access is managed through the Campus-GIG administrative access workflow. Authorized administrators can review and manage access requests according to their permissions.",
  },
];
function AdminFaqPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFaq = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };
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
          <HelpCircle size={24} className="text-primary" />{" "}
        </div>{" "}
        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
          {" "}
          Frequently Asked Questions{" "}
        </h1>{" "}
        <p className="text-sm font-body text-muted mt-2 max-w-2xl">
          {" "}
          Find quick answers to common questions about the Campus-GIG admin
          panel and support process.{" "}
        </p>{" "}
      </div>{" "}
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        {" "}
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className="border-b border-border last:border-b-0"
            >
              {" "}
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left hover:bg-background/50 transition"
                aria-expanded={isOpen}
              >
                {" "}
                <span className="text-sm font-body font-semibold text-ink">
                  {" "}
                  {faq.question}{" "}
                </span>{" "}
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />{" "}
              </button>{" "}
              <div
                className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                {" "}
                <div className="overflow-hidden">
                  {" "}
                  <p className="px-5 pb-5 text-sm leading-6 font-body text-muted">
                    {" "}
                    {faq.answer}{" "}
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>
          );
        })}{" "}
      </div>{" "}
      <div className="mt-6 rounded-xl border border-border bg-surface p-5">
        {" "}
        <p className="text-sm font-body text-muted">
          {" "}
          Didn't find what you're looking for?{" "}
        </p>{" "}
        <a
          href="mailto:campusgig01@gmail.com"
          className="inline-block mt-2 text-sm font-body font-medium text-primary hover:underline"
        >
          {" "}
          Contact campusgig01@gmail.com{" "}
        </a>{" "}
      </div>{" "}
    </div>
  );
}
export default AdminFaqPage;
