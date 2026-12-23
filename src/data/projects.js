export const projects = [
  {
    slug: "hrms-attendance-management",
    title: "HRMS and Attendance Management",
    category: "Enterprise Operations",
    engagementType: "Client Solution",
    featured: true,
    summary:
      "A centralized workforce and attendance platform streamlining employee records, daily check-ins, leave approvals, and payroll-ready reporting.",
    introduction:
      "Growing teams often struggle when employee profiles, leave requests, and attendance logs live across disconnected spreadsheets. This platform was engineered to bring HR administration and daily attendance tracking into one structured system.",
    problem:
      "Manual attendance reconciliation and email-based leave approvals created administrative delays and inconsistent records across departments.",
    solution:
      "We designed a role-based web platform with structured employee directories, daily attendance logging, multi-step leave approval workflows, and exportable monthly summaries.",
    features: [
      "Role-based access for administrators, managers, and employees",
      "Daily attendance tracking with shift and holiday calendar rules",
      "Leave request submission, balance tracking, and approval routing",
      "Department-wise attendance summaries and CSV/report exports",
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "REST API"],
    image: "/projects/hrms.png",
    imageAlt: "HRMS and Attendance Management conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified production screenshots when cleared for publication.",
    results: null,
    liveUrl: null,
  },
  {
    slug: "recruitment-job-portal",
    title: "Recruitment / Job Portal",
    category: "Hiring & Talent Platform",
    engagementType: "Client Solution",
    featured: true,
    summary:
      "An end-to-end hiring portal connecting employers and candidates with structured job listings, application tracking, and candidate screening workflows.",
    introduction:
      "Managing inbound job applications through email attachments quickly breaks down as hiring volume grows. This portal provides a clean storefront for candidates and a structured pipeline for hiring teams.",
    problem:
      "Recruiters lacked a unified way to publish openings, filter applicants by role requirements, and track interview stages without losing context.",
    solution:
      "We built a two-sided web application featuring searchable job listings, streamlined candidate application forms, resume storage, and an internal pipeline board for hiring managers.",
    features: [
      "Searchable, filterable public job board with SEO-friendly role pages",
      "Candidate profile and resume upload workflow",
      "Application status pipeline (Applied, Shortlisted, Interview, Offer)",
      "Recruiter dashboard for managing postings and reviewing applicants",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Cloud Storage"],
    image: "/projects/job.png",
    imageAlt: "Recruitment and Job Portal conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified production screenshots when cleared for publication.",
    results: null,
    liveUrl: null,
  },
  {
    slug: "events-management",
    title: "Events Management",
    category: "Operations & Ticketing",
    engagementType: "Client Solution",
    featured: true,
    summary:
      "A comprehensive event planning and attendee coordination system covering schedule publishing, registration management, and check-in workflows.",
    introduction:
      "Coordinating multi-session events requires clear communication with attendees alongside reliable operational tools for organizers. This system unifies event publishing, registrations, and on-site coordination.",
    problem:
      "Organizers were juggling separate tools for event pages, attendee registration lists, and session updates, leading to manual sync errors.",
    solution:
      "We developed a unified event management platform where organizers configure event schedules, manage attendee registrations, and track check-ins from a single interface.",
    features: [
      "Public event landing pages with schedules and speaker details",
      "Structured attendee registration and confirmation workflow",
      "Organizer console for capacity management and attendee lists",
      "Fast check-in status tracking for event-day operations",
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "REST API"],
    image: "/projects/events.png",
    imageAlt: "Events Management conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified production screenshots when cleared for publication.",
    results: null,
    liveUrl: null,
  },
  {
    slug: "crosscurrencyfx",
    title: "CrossCurrencyFX",
    category: "Financial Utility",
    engagementType: "Independent Build",
    featured: true,
    summary:
      "An independently developed multi-currency conversion and exchange-rate tracking application built for fast, accurate international rate lookups.",
    introduction:
      "CrossCurrencyFX is an independent CodeThadam engineering build focused on clean financial data presentation, low-latency rate lookups, and intuitive multi-currency comparisons.",
    problem:
      "Many currency tools clutter simple conversion workflows with ads and slow reloads when users need quick, side-by-side rate comparisons.",
    solution:
      "We built a lightweight, responsive currency conversion interface backed by structured exchange-rate API integration, caching, and clear historical/pair views.",
    features: [
      "Instant multi-currency conversion across major global currencies",
      "Clean, distraction-free interface optimized for desktop and mobile",
      "API-driven exchange rate synchronization with resilient fallback caching",
      "Saved currency pairs for rapid repeat comparisons",
    ],
    techStack: ["Next.js", "React", "External FX APIs", "Tailwind CSS"],
    image: "/projects/currency.png",
    imageAlt: "CrossCurrencyFX conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified application screenshots.",
    results: null,
    liveUrl: null,
  },
  {
    slug: "task-management",
    title: "Task Management",
    category: "Productivity & Collaboration",
    engagementType: "Independent Build",
    featured: false,
    summary:
      "A structured task and project tracking application engineered for clear ownership, priority visibility, and distraction-free team execution.",
    introduction:
      "Built as an independent product engineering project, this Task Management system explores how minimal, fast interfaces can keep small teams aligned without the overhead of bloated project suites.",
    problem:
      "Overly complex project tools often slow down daily execution with excessive configuration and noisy notifications.",
    solution:
      "We engineered a focused workspace supporting project boards, task assignments, due dates, priority tags, and clean status transitions.",
    features: [
      "Project and task organization with clear status columns",
      "Assignee, priority, and due-date filtering",
      "Fast keyboard-friendly task creation and status updates",
      "Responsive layout for desktop and mobile check-ins",
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL"],
    image: "/projects/task.png",
    imageAlt: "Task Management conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified application screenshots.",
    results: null,
    liveUrl: null,
  },
  {
    slug: "automated-database-backup",
    title: "Automated Database Backup",
    category: "Infrastructure & Reliability",
    engagementType: "Independent Build",
    featured: false,
    summary:
      "An automated backup utility designed to schedule, compress, verify, and archive database snapshots reliably without manual intervention.",
    introduction:
      "Consistent database backups are foundational to production reliability. Automated Database Backup was developed as an independent engineering tool to standardize scheduled snapshots and retention hygiene.",
    problem:
      "Ad-hoc manual database dumps are error-prone, easily forgotten, and lack consistent retention policies or failure visibility.",
    solution:
      "We built a scheduled backup runner that automates database dumps, applies compression, enforces retention windows, and logs execution status clearly.",
    features: [
      "Configurable cron-based automated backup schedules",
      "Compressed snapshot archiving with retention rotation",
      "Execution logging and clear failure status reporting",
      "Modular storage target support for local and cloud archives",
    ],
    techStack: ["Node.js", "Shell Automation", "PostgreSQL / MySQL", "Scheduled Jobs"],
    image: "/projects/backup.png",
    imageAlt: "Automated Database Backup conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified CLI/dashboard screenshots.",
    results: null,
    liveUrl: null,
  },
  {
    slug: "finlab",
    title: "Finlab",
    category: "Financial Analytics",
    engagementType: "Independent Build",
    featured: false,
    summary:
      "An independent financial tracking and structured analysis application built to organize cashflow visibility, categorization, and reporting.",
    introduction:
      "Finlab is an independent software build exploring clean financial data modeling—turning raw transaction records into structured, understandable summaries.",
    problem:
      "Spreadsheet-based financial tracking becomes fragile as transaction categories, recurring entries, and reporting periods multiply.",
    solution:
      "We designed a structured web application with categorized ledger entries, period-based summaries, and clean visual breakdowns.",
    features: [
      "Structured income and expense categorization",
      "Period-over-period summary views and balance tracking",
      "Clean tabular and chart-ready data presentation",
      "Extensible architecture for future financial modules",
    ],
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS"],
    image: "/projects/finlab.png",
    imageAlt: "Finlab conceptual software illustration",
    screenshotNote: "Conceptual cover illustration — replace with verified application screenshots.",
    results: null,
    liveUrl: null,
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
