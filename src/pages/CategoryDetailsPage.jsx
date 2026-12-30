import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Palette,
  Globe,
  PenTool,
  Sparkles,
  Zap,
  ShieldCheck,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

import { useAuthStore } from "../features/auth/authStore";

const categoryGroups = {
  "software-web-development": {
    title: "Software & Web Development",
    description:
      "Find skilled developers to build websites, applications, software solutions and powerful digital products.",
    icon: Code2,
    skills: [
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "Full Stack Development",
      "App Development",
      "Android Development",
      "iOS Development",
      "Java Development",
      "Python Development",
      "React Development",
      "Angular Development",
      "Node.js Development",
      "PHP Development",
      "WordPress Development",
      "API Development",
      "Software Development",
      "Game Development",
    ],
  },

  "design-creative": {
    title: "Design & Creative",
    description:
      "Connect with creative professionals for branding, graphic design, UI/UX, animation and visual experiences.",
    icon: Palette,
    skills: [
      "UI/UX Design",
      "Graphic Design",
      "Logo Design",
      "Web Design",
      "Mobile App Design",
      "Product Design",
      "Interior Design",
      "Fashion Design",
      "Animation",
      "Motion Graphics",
      "Video Editing",
      "Photo Editing",
      "Photography",
      "Illustration",
    ],
  },

  "digital-marketing": {
    title: "Digital Marketing",
    description:
      "Grow your business with digital marketing experts specialising in SEO, social media, advertising and lead generation.",
    icon: Globe,
    skills: [
      "Digital Marketing",
      "SEO",
      "Social Media Marketing",
      "Content Marketing",
      "Email Marketing",
      "Google Ads",
      "Facebook Ads",
      "Influencer Marketing",
      "Lead Generation",
      "Marketing Strategy",
    ],
  },

  "content-writing": {
    title: "Content & Writing",
    description:
      "Find talented writers for blogs, articles, copywriting, technical documentation and content creation.",
    icon: PenTool,
    skills: [
      "Content Writing",
      "Copywriting",
      "Blog Writing",
      "Article Writing",
      "Technical Writing",
      "Script Writing",
      "Proofreading",
      "Translation",
      "Documentation",
    ],
  },

  "data-artificial-intelligence": {
    title: "Data & Artificial Intelligence",
    description:
      "Work with data specialists and AI professionals to turn information into intelligent business solutions.",
    icon: Sparkles,
    skills: [
      "Data Entry",
      "Data Analysis",
      "Data Science",
      "Data Visualization",
      "Machine Learning",
      "Deep Learning",
      "Artificial Intelligence",
      "Chatbot Development",
      "Business Intelligence",
      "Power BI",
      "Excel Work",
    ],
  },

  "database-cloud": {
    title: "Database & Cloud",
    description:
      "Find experts in database management, cloud infrastructure, DevOps, cybersecurity and IT support.",
    icon: Zap,
    skills: [
      "Database Development",
      "Database Administration",
      "Cloud Computing",
      "DevOps",
      "AWS Services",
      "Azure Services",
      "Cyber Security",
      "Network Administration",
      "IT Support",
    ],
  },

  "testing-quality-assurance": {
    title: "Testing & Quality Assurance",
    description:
      "Make your products reliable with professional software testers and quality assurance specialists.",
    icon: ShieldCheck,
    skills: [
      "Software Testing",
      "QA Testing",
      "Automation Testing",
      "Manual Testing",
      "Performance Testing",
    ],
  },

  "business-professional-services": {
    title: "Business & Professional Services",
    description:
      "Get professional support for business operations, consulting, project management and administration.",
    icon: BriefcaseBusiness,
    skills: [
      "Business Analysis",
      "Business Consulting",
      "Project Management",
      "Virtual Assistant",
      "Customer Support",
      "Accounting",
      "Bookkeeping",
      "Human Resource Management",
      "Market Research",
    ],
  },

  "education-other-services": {
    title: "Education & Other Services",
    description:
      "Discover professionals for tutoring, online teaching, course creation, media production and other services.",
    icon: GraduationCap,
    skills: [
      "Tutoring",
      "Online Teaching",
      "Course Creation",
      "Video Production",
      "Audio Editing",
      "Music Production",
      "Event Management",
      "Administrative Support",
      "Other Services",
    ],
  },
};

function CategoryDetailsPage() {
  const { slug } = useParams();
  const isGig = useAuthStore((state) => state.isGig);

  const category = categoryGroups[slug];

  // GIG users should explore jobs, not the client category details page.
  if (isGig) {
    return <Navigate to={`/jobs?categoryGroup=${slug}`} replace />;
  }

  if (!category) {
    return <Navigate to="/" replace />;
  }

  const CategoryIcon = category.icon;

  return (
    <div className="min-h-screen bg-[#FAF9FC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Back Button */}
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft
            size={17}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Home
        </Link>

        {/* Category Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-7 bg-white border border-border rounded-3xl p-7 sm:p-10 shadow-sm"
        >
          {/* Enhanced Category Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-16 h-16 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center ring-8 ring-primary/4">
              <CategoryIcon size={30} strokeWidth={1.8} />
            </div>

            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                <Sparkles size={14} />
                Explore Category
              </div>

              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-display font-extrabold text-ink tracking-tight leading-tight">
                {category.title}
              </h1>

              <p className="mt-2 text-sm sm:text-base text-muted">
                Explore services, discover talent and bring your ideas to life.
              </p>
            </div>
          </div>

          <div className="h-px bg-border/70 my-7" />

          <p className="max-w-3xl text-sm sm:text-base text-muted leading-relaxed">
            {category.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <Link
              to="/jobs/create"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-90 hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              Post a Job
              <ArrowRight size={17} />
            </Link>

            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted bg-[#F8F6FC] border border-border/70 rounded-xl px-4 py-3">
              <CheckCircle2 size={16} className="text-primary" />
              {category.skills.length} Available Skills
            </span>
          </div>
        </motion.div>

        {/* Skills Section */}
        <section className="mt-12">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              What are you looking for?
            </p>

            <h2 className="mt-2 text-2xl sm:text-3xl font-display font-bold text-ink">
              Explore Services & Skills
            </h2>

            <p className="mt-2 text-sm text-muted">
              Explore the different services available in this category.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.035, 0.3) }}
                className="flex items-center gap-3 bg-white border border-border rounded-xl p-4 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <CheckCircle2 size={19} className="text-primary shrink-0" />

                <span className="text-sm font-medium text-ink">{skill}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-14 bg-primary rounded-2xl p-7 sm:p-9 text-white">
          <h2 className="text-2xl font-display font-bold">
            Ready to get started?
          </h2>

          <p className="mt-2 text-sm text-white/80">
            Post your project and connect with talented professionals.
          </p>

          <Link
            to="/jobs/create"
            className="inline-flex items-center gap-2 mt-6 bg-white text-primary px-5 py-3 rounded-xl text-sm font-bold hover:bg-white/90 transition"
          >
            Post Your Job
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CategoryDetailsPage;
