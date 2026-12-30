import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  Code2,
  Palette,
  PenTool,
  Video,
  Briefcase,
  FileEdit,
  Inbox,
  ListChecks,
  Handshake,
  PartyPopper,
  Globe,
  Smartphone,
  Pencil,
  ShieldCheck,
  MessageCircle,
  Wallet,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Zap,
  Users,
  Search,
  Star,
  ChevronRight,
} from "lucide-react";

import { useAuthStore } from "../features/auth/authStore";
import { sl } from "zod/v4/locales";

const rotatingWords = [
  "developers.",
  "designers.",
  "writers.",
  "editors.",
  "creators.",
];

const previewCards = [
  {
    icon: Code2,
    title: "React Developer Needed",
    budget: "₹8k – ₹15k",
    tag: "Web Development",
    tint: "bg-[#F3EEFB] text-[#7C3AED]",
  },
  {
    icon: Palette,
    title: "UI/UX for Mobile App",
    budget: "₹5k – ₹9k",
    tag: "Design",
    tint: "bg-[#FCE9F3] text-[#EC4899]",
  },
  {
    icon: PenTool,
    title: "Content for Startup Blog",
    budget: "₹2k – ₹4k",
    tag: "Writing",
    tint: "bg-[#FEF3E0] text-[#B45309]",
  },
  {
    icon: Video,
    title: "Edit YouTube Series",
    budget: "₹3k – ₹6k",
    tag: "Video Editing",
    tint: "bg-[#E6FBF8] text-[#0F766E]",
  },
];

const categoryGroups = [
  {
    slug: "software-web-development",
    icon: Code2,
    title: "Software & Web Development",
    description: "Build websites, apps, APIs and software solutions.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    items: [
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
      ".NET Development",
      "WordPress Development",
      "Software Development",
      "Game Development",
      "API Development",
    ],
  },
  {
    slug: "design-creative",
    icon: Palette,
    title: "Design & Creative",
    description: "Create designs, visuals and engaging experiences.",
    color: "text-pink-600",
    bg: "bg-pink-50",
    items: [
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
  {
    slug: "digital-marketing",
    icon: Globe,
    title: "Digital Marketing",
    description: "Grow brands, reach audiences and generate leads.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    items: [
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
  {
    slug: "content-writing",
    icon: PenTool,
    title: "Content & Writing",
    description: "Turn ideas into compelling written content.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    items: [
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
  {
    slug: "data-artificial-intelligence",
    icon: Sparkles,
    title: "Data & Artificial Intelligence",
    description: "Work with data, automation and intelligent systems.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    items: [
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
  {
    slug: "database-cloud",
    icon: Zap,
    title: "Database & Cloud",
    description: "Manage infrastructure, cloud and digital systems.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    items: [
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
  {
    slug: "testing-quality-assurance",
    icon: ShieldCheck,
    title: "Testing & Quality Assurance",
    description: "Improve product quality, reliability and performance.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    items: [
      "Software Testing",
      "QA Testing",
      "Automation Testing",
      "Manual Testing",
      "Performance Testing",
    ],
  },
  {
    sllug: "business-professional-services",
    icon: Briefcase,
    title: "Business & Professional Services",
    description: "Support businesses with professional services.",
    color: "text-orange-600",
    bg: "bg-orange-50",
    items: [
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
  {
    slug: "education-other-services",
    icon: GraduationCap,
    title: "Education & Other Services",
    description: "Share knowledge and provide specialized services.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    items: [
      "Tutoring",
      "Online Teaching",
      "Course Creation",
      "Video Production",
      "Audio Editing",
      "Music Production",
      "Event Management",
      "Administrative Support",
      "Other",
    ],
  },
];

const benefits = [
  {
    icon: GraduationCap,
    title: "Built for Campus Talent",
    description:
      "Connect with talented students and professionals in a campus-focused environment.",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description:
      "A structured payment process helps make project transactions more reliable.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: MessageCircle,
    title: "Real-time Collaboration",
    description:
      "Discuss requirements, share files and stay connected through live chat.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Wallet,
    title: "Transparent Hiring",
    description:
      "Compare proposals, review talent and make informed hiring decisions.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
];

const howItWorks = [
  {
    icon: FileEdit,
    title: "Post Project",
    desc: "Describe what you need and set a budget.",
  },
  {
    icon: Inbox,
    title: "Receive Proposals",
    desc: "Students on your campus send you bids.",
  },
  {
    icon: ListChecks,
    title: "Compare Talent",
    desc: "Review profiles, skills, and past work.",
  },
  {
    icon: Handshake,
    title: "Hire",
    desc: "Pick your favorite and lock it in.",
  },
  {
    icon: PartyPopper,
    title: "Get It Done",
    desc: "Work gets delivered, right on campus.",
  },
];

const stats = [
  {
    label: "Peer-to-peer",
    caption: "campus-focused network",
    accent: "from-[#7C3AED] to-[#A855F7]",
  },
  {
    label: "Verified",
    caption: "talent profiles",
    accent: "from-[#EC4899] to-[#F472B6]",
  },
  {
    label: "Collaborative",
    caption: "project experience",
    accent: "from-[#14B8A6] to-[#2DD4BF]",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-2xl mx-auto mb-12"
    >
      <span className="text-xs font-body font-bold tracking-[0.18em] text-primary uppercase">
        {eyebrow}
      </span>

      <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-3 leading-tight">
        {title}
      </h2>

      {description && (
        <p className="font-body text-sm sm:text-base text-muted mt-4 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function HomePage() {
  const token = useAuthStore((state) => state.token);
  const isGig = useAuthStore((state) => state.isGig);

  const [wordIndex, setWordIndex] = useState(0);
  const [mobileCardIndex, setMobileCardIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMobileCardIndex((i) => (i + 1) % previewCards.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getRoleBasedRoute = () => {
    if (!token) return "/signup";
    return isGig ? "/jobs" : "/jobs/my-jobs";
  };

  const primaryRoute = !token ? "/signup" : isGig ? "/jobs" : "/jobs/create";

  const primaryLabel = !token
    ? "Get Started"
    : isGig
      ? "Find Work"
      : "Post a Project";

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div
        className="absolute inset-0 -z-10 opacity-50 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #E4D9F7 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom, black, transparent 75%)",
        }}
      />

      {/* ================= HERO SECTION ================= */}

      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 lg:pt-24 pb-20 lg:pb-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Decorative gradient */}
        <div className="absolute -top-20 -left-32 w-72 h-72 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute top-20 right-0 w-64 h-64 bg-accent-pink/10 blur-[100px] rounded-full pointer-events-none" />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-body font-semibold tracking-wider text-white uppercase bg-linear-to-r from-primary to-accent-pink px-4 py-2 rounded-full mb-7 shadow-lg shadow-primary/15">
            <Sparkles size={13} />
            Campus-only talent network
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.3rem] font-bold text-ink leading-[1.12] tracking-tight mb-6">
            Find campus
            <span className="block relative h-[1.15em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 bg-linear-to-r from-primary to-accent-pink bg-clip-text text-transparent"
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            Get work done.
          </h1>

          <p className="font-body text-base sm:text-lg text-muted max-w-lg mb-8 leading-relaxed">
            Turn your skills into opportunities. Find talented campus creators,
            collaborate on exciting projects and bring your ideas to life — all
            in one place.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={primaryRoute}
              className="group flex items-center gap-2 text-white font-body font-semibold text-sm px-6 py-3.5 rounded-xl bg-linear-to-r from-primary to-accent-pink hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-1 active:scale-95 transition-all"
            >
              <Briefcase size={17} />
              {primaryLabel}
              <ArrowRight
                size={17}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <a
              href="#categories"
              className="flex items-center gap-2 text-ink font-body font-semibold text-sm px-6 py-3.5 rounded-xl border border-border bg-white hover:border-primary/40 hover:text-primary transition-all"
            >
              Explore Categories
              <ChevronRight size={17} />
            </a>
          </div>

          {/* Hero trust points */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-9">
            {[
              "Campus-focused",
              "Skill-based opportunities",
              "Easy collaboration",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-teal-500" />
                <span className="text-xs font-body text-muted">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Desktop Preview Cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-8 bg-linear-to-br from-primary/10 via-transparent to-accent-pink/10 blur-2xl rounded-full" />

          <div className="relative bg-white/70 backdrop-blur-sm border border-white rounded-3xl p-5 shadow-xl shadow-primary/5">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-xs font-body font-semibold text-primary uppercase tracking-widest">
                  Opportunities
                </span>
                <h3 className="font-display text-xl font-bold text-ink mt-1">
                  Find your next project
                </h3>
              </div>

              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Search size={19} />
              </div>
            </div>

            <div className="space-y-3">
              {previewCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                >
                  <Link
                    to={getRoleBasedRoute()}
                    className="border border-border/70 bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.tint}`}
                    >
                      <card.icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-body font-semibold text-sm text-ink truncate">
                        {card.title}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-xs font-mono text-muted">
                          {card.budget}
                        </span>
                        <span className="text-xs text-faint">·</span>
                        <span className="text-xs font-body text-primary font-medium">
                          {card.tag}
                        </span>
                      </div>
                    </div>

                    <ArrowRight size={16} className="text-muted shrink-0" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/70">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["S", "A", "R"].map((letter, i) => (
                    <div
                      key={letter}
                      className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white ${
                        i === 0
                          ? "bg-violet-500"
                          : i === 1
                            ? "bg-pink-500"
                            : "bg-teal-500"
                      }`}
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <span className="text-xs font-body text-muted">
                  Talent meets opportunity
                </span>
              </div>

              <span className="flex items-center gap-1 text-xs font-semibold text-teal-600">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                Explore
              </span>
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -right-5 -bottom-6 bg-white border border-border shadow-lg rounded-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-xs font-body text-muted">Your skills</p>
              <p className="text-sm font-body font-bold text-ink">
                Create opportunities
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Mobile Preview */}
        <div className="lg:hidden">
          <div className="relative h-28 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileCardIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Link
                  to={getRoleBasedRoute()}
                  className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4 shadow-md h-full"
                >
                  {(() => {
                    const Icon = previewCards[mobileCardIndex].icon;
                    return (
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${previewCards[mobileCardIndex].tint}`}
                      >
                        <Icon size={20} />
                      </div>
                    );
                  })()}

                  <div className="min-w-0">
                    <p className="font-body font-semibold text-sm text-ink truncate">
                      {previewCards[mobileCardIndex].title}
                    </p>
                    <p className="text-xs font-mono text-muted mt-1">
                      {previewCards[mobileCardIndex].budget}
                    </p>
                    <p className="text-xs font-body text-primary mt-1">
                      {previewCards[mobileCardIndex].tag}
                    </p>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-1.5 mt-3">
            {previewCards.map((card, i) => (
              <span
                key={card.title}
                className={`h-1.5 rounded-full transition-all ${
                  i === mobileCardIndex ? "w-5 bg-primary" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= PLATFORM HIGHLIGHTS ================= */}

      <section className="border-y border-border bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-border">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center px-4"
            >
              <p
                className={`font-display text-2xl sm:text-3xl font-bold bg-linear-to-r ${stat.accent} bg-clip-text text-transparent`}
              >
                {stat.label}
              </p>
              <p className="text-xs sm:text-sm font-body text-muted mt-1">
                {stat.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}

      {/* ================= CATEGORIES ================= */}

      <section
        id="categories"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24"
      >
        <SectionHeading
          eyebrow={
            token && !isGig ? "Explore services" : "Explore opportunities"
          }
          title="One platform. Endless possibilities."
          description="Explore opportunities across technology, design, marketing, business, education and many more fields."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoryGroups.map((group, i) => {
            const categoryRoute = !token
              ? "/signup"
              : isGig
                ? `/jobs?categoryGroup=${group.slug}`
                : `/categories/${group.slug}`;

            const actionLabel = !token
              ? "Get Started"
              : isGig
                ? "Explore Opportunities"
                : "See More";

            return (
              <motion.div
                key={group.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                whileHover={{ y: -5 }}
                className="group bg-white border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all"
              >
                <Link to={categoryRoute} className="block">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${group.bg} ${group.color}`}
                    >
                      <group.icon size={23} />
                    </div>

                    <span className="text-xs font-body font-semibold text-muted bg-surface px-3 py-1.5 rounded-full">
                      {group.items.length} skills
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-ink mt-5">
                    {group.title}
                  </h3>

                  <p className="font-body text-sm text-muted mt-2 leading-relaxed">
                    {group.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] sm:text-xs font-body text-muted bg-[#F8F6FC] border border-border/70 rounded-lg px-2.5 py-1.5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-2 text-primary font-body font-semibold text-xs mt-6 group-hover:gap-3 transition-all">
                    {actionLabel}
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= WHY CAMPUS GIG ================= */}

      <section className="relative bg-[#F9F7FC] border-y border-border py-20 sm:py-24 overflow-hidden">
        <div className="absolute -top-24 -right-20 w-72 h-72 bg-primary/10 blur-[100px] rounded-full" />
        <div className="absolute -bottom-24 -left-20 w-72 h-72 bg-accent-pink/10 blur-[100px] rounded-full" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="The Campus-GIG advantage"
            title="More than just finding work."
            description="A space where campus talent and project opportunities come together to make collaboration easier."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${benefit.bg} ${benefit.color}`}
                >
                  <benefit.icon size={23} />
                </div>

                <h3 className="font-display font-bold text-lg text-ink mt-5">
                  {benefit.title}
                </h3>

                <p className="font-body text-sm text-muted leading-relaxed mt-3">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Simple process"
          title="Five steps. Zero hassle."
          description="Whether you're hiring or looking for your next opportunity, getting started is simple."
        />

        <div className="relative grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-10">
          <div className="hidden sm:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-linear-to-r from-primary via-accent-pink to-teal opacity-30" />

          {howItWorks.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border border-primary/20 flex items-center justify-center mb-4 shadow-lg shadow-primary/5">
                <step.icon size={22} className="text-primary" />

                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-linear-to-br from-primary to-accent-pink text-white text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>

              <h3 className="font-body font-bold text-sm text-ink">
                {step.title}
              </h3>

              <p className="text-xs font-body text-muted mt-2 leading-relaxed max-w-36">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= WHO IS CAMPUS-GIG FOR ================= */}

      <section className="px-4 sm:px-6 pb-20 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Made for both sides"
            title="What brings you to Campus-GIG?"
            description="Whether you have a project to complete or skills to showcase, there's a place for you here."
          />

          <div
            className={`grid gap-6 ${
              !token ? "md:grid-cols-2" : "max-w-2xl mx-auto grid-cols-1"
            }`}
          >
            {/* Client Card */}
            {(!token || !isGig) && (
              <motion.div
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-3xl bg-[#171329] p-8 sm:p-10 text-white"
              >
                <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-violet-500/20 blur-3xl" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                    <Briefcase size={27} />
                  </div>

                  <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
                    For clients
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold mt-3">
                    Have a project in mind?
                  </h3>

                  <p className="text-sm text-white/65 mt-4 leading-relaxed max-w-md">
                    Share your requirements, receive proposals from talented
                    campus professionals and find the right person for your
                    project.
                  </p>

                  <ul className="space-y-3 mt-6 text-sm text-white/80">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-violet-300" />
                      Post your project requirements
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-violet-300" />
                      Compare proposals and talent
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-violet-300" />
                      Collaborate and get work done
                    </li>
                  </ul>

                  <Link
                    to={!token ? "/signup" : isGig ? "/jobs" : "/jobs/create"}
                    className="inline-flex items-center gap-2 mt-8 bg-white text-[#171329] font-semibold text-sm px-5 py-3 rounded-xl hover:bg-violet-100 transition"
                  >
                    Post a Project
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            )}

            {/* Campus-Gigger Card */}
            {(!token || isGig) && (
              <motion.div
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary via-[#9333EA] to-[#DB2777] p-8 sm:p-10 text-white"
              >
                <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-pink-300/20 blur-3xl" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                    <GraduationCap size={27} />
                  </div>

                  <span className="text-xs uppercase tracking-widest text-white/75 font-semibold">
                    For campus-giggers
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold mt-3">
                    Turn your skills into opportunities.
                  </h3>

                  <p className="text-sm text-white/75 mt-4 leading-relaxed max-w-md">
                    Showcase your abilities, discover projects that match your
                    skills, submit proposals and build your professional
                    experience.
                  </p>

                  <ul className="space-y-3 mt-6 text-sm text-white/90">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      Discover relevant projects
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      Showcase your skills and portfolio
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      Earn through your expertise
                    </li>
                  </ul>

                  <Link
                    to={!token ? "/signup" : isGig ? "/jobs" : "/jobs/my-jobs"}
                    className="inline-flex items-center gap-2 mt-8 bg-white text-primary font-semibold text-sm px-5 py-3 rounded-xl hover:bg-white/90 transition"
                  >
                    Explore Work
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
